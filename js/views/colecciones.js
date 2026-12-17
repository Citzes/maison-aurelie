import { getCasa } from "../core/store.js";
import { session } from "../core/storage.js";
import { DIVISIONES } from "../model/prenda.js";
import { portadaDeColeccion } from "../model/portada.js";
import { resizeImage } from "../data/site-images.js";
import { el, plural } from "../ui/dom.js";
import { loadImage } from "../ui/images.js";
import { router } from "../core/router.js";
import { createFavoriteButton, syncFavoriteButtons } from "../ui/favoritos.js";
import { monedaActual, precio, datosPrecio } from "../ui/moneda.js";
import { ULTIMA_LISTA, enlaceVolver } from "./catalogo.js";
import { capasDe } from "../data/vitrina-capas.js";
import { portadaColeccionDe } from "../data/fotos-prendas.js";

const ordenDivision = (coleccion) => DIVISIONES.findIndex((division) => division.id === coleccion.division);

const carrusel = { colecciones: [], tarjetas: [], activo: -1, seccion: null, info: {}, pendiente: false };

function pose(d) {
  const ad = Math.min(Math.abs(d), 3);
  const signo = Math.sign(d);
  const desplazamiento = [0, 0.69, 1.12, 1.45][ad];
  return {
    y: signo * desplazamiento,
    rx: signo * [0, 46, 56, 64][ad],
    z: -[0, 150, 300, 450][ad],
    blur: [0, 1.6, 3.2, 5][ad],
    op: ad > 2 ? 0 : 1,
    luz: [1, .72, .55, .4][ad],
  };
}

function voltear(nodo, texto, dir) {
  if (nodo.textContent === texto) return;
  nodo.classList.remove("is-volteando");
  nodo.dataset.dir = dir > 0 ? "abajo" : "arriba";
  void nodo.offsetWidth;
  nodo.textContent = texto;
  nodo.classList.add("is-volteando");
}

const CARRUSEL_ACTIVO = "maison:carruselActivo";

function activar(indice) {
  if (indice === carrusel.activo) return;
  const dir = indice > carrusel.activo ? 1 : -1;
  carrusel.activo = indice;
  session.set(CARRUSEL_ACTIVO, String(indice));
  carrusel.tarjetas.forEach((tarjeta, i) => {
    const d = i - indice;
    const p = pose(d);
    tarjeta.style.setProperty("--y", p.y);
    tarjeta.style.setProperty("--rx", `${p.rx}deg`);
    tarjeta.style.setProperty("--z", `${p.z}px`);
    tarjeta.style.setProperty("--blur", `${p.blur}px`);
    tarjeta.style.setProperty("--op", p.op);
    tarjeta.style.setProperty("--luz", p.luz);
    tarjeta.style.zIndex = String(10 - Math.abs(d));
    tarjeta.classList.toggle("is-activa", d === 0);
    tarjeta.classList.toggle("is-lejana", Math.abs(d) > 1);
    tarjeta.setAttribute("tabindex", d === 0 ? "0" : "-1");
  });
  const coleccion = carrusel.colecciones[indice];
  const casa = getCasa();
  const [estacion = "", anio = ""] = coleccion.temporada.split(/\s+/);
  const diseños = casa.prendasDeColeccion(coleccion.id).filter((prenda) => prenda.activa).length;
  const { info } = carrusel;
  voltear(info.numero, String(indice + 1).padStart(2, "0"), dir);
  voltear(info.nombre, coleccion.nombre, dir);
  voltear(info.division, coleccion.etiquetaDivision, dir);
  voltear(info.estacion, estacion, dir);
  voltear(info.anio, anio, dir);
  voltear(info.cantidad, plural(diseños, "diseño", "diseños"), dir);
  info.anterior.disabled = indice === 0;
  info.siguiente.disabled = indice === carrusel.colecciones.length - 1;
}

function recorrido() {
  const { seccion } = carrusel;
  const total = seccion.offsetHeight - window.innerHeight;
  return { inicio: seccion.getBoundingClientRect().top + window.scrollY, total: Math.max(1, total) };
}

function alDesplazar() {
  carrusel.pendiente = false;
  const { seccion, colecciones } = carrusel;
  if (!seccion?.isConnected || seccion.closest("[hidden]")) return;
  const { inicio, total } = recorrido();
  const progreso = Math.min(1, Math.max(0, (window.scrollY - inicio) / total));
  activar(Math.round(progreso * (colecciones.length - 1)));
}

function irA(indice, suave = true) {
  const n = carrusel.colecciones.length;
  const i = Math.min(n - 1, Math.max(0, indice));
  const { inicio, total } = recorrido();
  window.scrollTo({ top: inicio + (n > 1 ? (i / (n - 1)) * total : 0), behavior: suave ? "smooth" : "instant" });
}

function tarjetaCarrusel(coleccion, casa, indice) {
  const portada = portadaDeColeccion(casa, coleccion.id);
  const imagen = el("img", { attrs: { alt: "", loading: indice < 3 ? "eager" : "lazy" } });
  const propia = portadaColeccionDe(coleccion.id);
  if (propia || portada) loadImage(imagen, propia ?? resizeImage(portada.imagenPrincipal, 1200));
  return el("a", {
    className: "carrusel__tarjeta",
    attrs: { href: `#/colecciones/${encodeURIComponent(coleccion.id)}`, "aria-label": `${coleccion.nombre}, ${coleccion.etiquetaDivision}` },
    on: {
      click: (event) => { if (indice !== carrusel.activo) { event.preventDefault(); irA(indice); } },
    },
  }, [el("span", { className: "carrusel__foto media-frame" }, [imagen])]);
}

const lineaInfo = (clase) => el("span", { className: `voltea ${clase}` });

export const coleccionesView = {
  name: "colecciones",
  title: () => "Colecciones",

  alMostrar() {
    const guardado = carrusel.recordado;
    if (!Number.isInteger(guardado) || guardado <= 0 || guardado === carrusel.activo) return;
    carrusel.seccion?.classList.add("is-quieto");
    irA(guardado, false);
    alDesplazar();
    requestAnimationFrame(() => requestAnimationFrame(() => carrusel.seccion?.classList.remove("is-quieto")));
  },

  init() {
    const programar = () => { if (!carrusel.pendiente) { carrusel.pendiente = true; requestAnimationFrame(alDesplazar); } };
    window.addEventListener("scroll", programar, { passive: true });
    window.addEventListener("resize", programar);
  },

  render() {
    const casa = getCasa();

    carrusel.recordado = Number(session.get(CARRUSEL_ACTIVO));
    carrusel.colecciones = casa.colecciones.filter((coleccion) => coleccion.activa)
      .sort((a, b) => ordenDivision(a) - ordenDivision(b));
    carrusel.tarjetas = carrusel.colecciones.map((coleccion, indice) => tarjetaCarrusel(coleccion, casa, indice));
    carrusel.activo = -1;

    const info = carrusel.info = {
      numero: lineaInfo("carrusel__numero"),
      nombre: lineaInfo("carrusel__nombre"),
      division: lineaInfo(""),
      estacion: lineaInfo(""),
      anio: lineaInfo(""),
      cantidad: lineaInfo(""),
      anterior: el("button", { className: "carrusel__paso", attrs: { type: "button", "aria-label": "Colección anterior" }, on: { click: () => irA(carrusel.activo - 1) } }, [el("span", { text: "↑", attrs: { "aria-hidden": "true" } })]),
      siguiente: el("button", { className: "carrusel__paso", attrs: { type: "button", "aria-label": "Colección siguiente" }, on: { click: () => irA(carrusel.activo + 1) } }, [el("span", { text: "↓", attrs: { "aria-hidden": "true" } })]),
    };

    const escenario = el("div", {
      className: "carrusel__escenario",
      on: {
        keydown: (event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowRight") { event.preventDefault(); irA(carrusel.activo + 1); }
          if (event.key === "ArrowUp" || event.key === "ArrowLeft") { event.preventDefault(); irA(carrusel.activo - 1); }
        },
      },
    }, [
      el("div", { className: "carrusel__izquierda" }, [
        el("div", { className: "carrusel__marca" }, [
          el("span", { className: "carrusel__linea", attrs: { "aria-hidden": "true" } }),
          el("h1", { className: "carrusel__titulo", text: "Colecciones", attrs: { tabindex: "-1", "data-view-heading": "" } }),
        ]),
        el("div", { className: "carrusel__datos", attrs: { "aria-hidden": "true" } }, [
          el("p", { className: "carrusel__cifra" }, [info.numero]),
          el("span", { className: "carrusel__linea" }),
          el("p", { className: "carrusel__grande" }, [info.nombre]),
          el("p", { className: "carrusel__espaciado" }, [info.division, info.cantidad]),
        ]),
      ]),
      el("div", { className: "carrusel__pila", attrs: { role: "list" } }, carrusel.tarjetas.map((tarjeta) => el("div", { attrs: { role: "listitem" } }, [tarjeta]))),
      el("div", { className: "carrusel__derecha" }, [
        el("p", { className: "carrusel__espaciado carrusel__temporada", attrs: { "aria-hidden": "true" } }, [info.estacion, info.anio, el("span", { className: "carrusel__linea" })]),

        el("div", { className: "carrusel__accion" }, [el("div", { className: "carrusel__pasos" }, [info.anterior, info.siguiente])]),
      ]),
    ]);

    carrusel.seccion = el("section", { className: "carrusel", attrs: { style: `--total: ${carrusel.colecciones.length}` } }, [escenario]);
    document.querySelector('[data-view="colecciones"]').replaceChildren(carrusel.seccion);

    carrusel.seccion.classList.add("is-quieto");
    alDesplazar();
    requestAnimationFrame(() => requestAnimationFrame(() => carrusel.seccion.classList.remove("is-quieto")));
  },
};

const vitrina = { clave: "", coleccion: null, prendas: [], indice: -1, ui: {} };
const DURACION = 1100;

function pintarVacia(vista, id) {
  vista.replaceChildren(el("section", { className: "page-top catalogo__vacio catalogo__vacio--pagina" }, [
    el("h1", { className: "page-title", text: "Colección no encontrada", attrs: { tabindex: "-1", "data-view-heading": "" } }),
    el("p", { text: `No hay una colección disponible con el identificador «${id}».` }),
    el("a", { className: "button button--dark", attrs: { href: "#/colecciones" } }, [el("span", { text: "Ver colecciones" }), el("span", { text: "→", attrs: { "aria-hidden": "true" } })]),
  ]));
}

const hashDe = (coleccion, prenda) => `#/colecciones/${encodeURIComponent(coleccion.id)}?diseno=${encodeURIComponent(prenda.codigo)}`;

function diapositiva(prenda) {
  const capas = capasDe(prenda.codigo);
  if (capas && !capas.fondoFoto) {
    const fondo = el("div", { className: "vitrina__imagen vitrina__imagen--estudio" });
    fondo.style.background = capas.fondo;
    return el("div", { className: "vitrina__diapositiva" }, [fondo]);
  }
  const imagen = el("img", { attrs: { alt: capas ? "" : `Vestido ${prenda.nombre}, ${prenda.color.toLowerCase()}` } });
  loadImage(imagen, resizeImage(capas?.fondoFoto ?? prenda.imagenPrincipal, 1400));
  return el("div", { className: "vitrina__diapositiva" }, [
    el("div", { className: `vitrina__imagen media-frame${capas ? ` vitrina__imagen--fondo${capas.textura ? " vitrina__imagen--textura" : ""}` : ""}` }, [imagen]),
  ]);
}

function figura(prenda) {
  const capas = capasDe(prenda.codigo);
  if (!capas) return null;
  return el("div", { className: "vitrina__figura" }, [
    el("img", { attrs: { src: capas.figura, alt: `Vestido ${prenda.nombre}, ${prenda.color.toLowerCase()}`, decoding: "async" } }),
  ]);
}

function pintarDetalle(prenda) {
  const { ui, coleccion, prendas, indice } = vitrina;
  ui.detalle.replaceChildren(
    el("p", { className: "vitrina__ruta" }, [
      el("span", { text: coleccion.etiquetaDivision }),
      el("span", { className: "vitrina__ruta-sep", text: "/", attrs: { "aria-hidden": "true" } }),
      el("span", { text: coleccion.nombre }),
    ]),
    el("h2", { className: "vitrina__nombre", text: prenda.nombre }),
    el("p", { className: "vitrina__precio", text: precio(prenda.precio), dataset: datosPrecio(prenda.precio) }),
    el("p", { className: "vitrina__descripcion", text: prenda.descripcion }),
    el("dl", { className: "vitrina__datos" }, prenda.especificaciones().slice(0, 3).map(([etiqueta, valor]) =>
      el("div", {}, [el("dt", { text: etiqueta }), el("dd", { text: valor })]))),
    el("div", { className: "vitrina__acciones" }, [
      el("a", { className: "button button--dark", attrs: { href: `#/catalogo/${encodeURIComponent(prenda.codigo)}` } }, [el("span", { text: "Ver detalle" }), el("span", { text: "→", attrs: { "aria-hidden": "true" } })]),
      createFavoriteButton(prenda),
    ]),
  );
  ui.detalle.classList.remove("is-entrando");
  void ui.detalle.offsetWidth;
  ui.detalle.classList.add("is-entrando");
  ui.contador.textContent = `${String(indice + 1).padStart(2, "0")} / ${String(prendas.length).padStart(2, "0")}`;
  ui.anterior.disabled = prendas.length < 2;
  ui.siguiente.disabled = prendas.length < 2;
  ui.lista.querySelectorAll("button").forEach((boton, i) => {
    boton.classList.toggle("is-activo", i === indice);
    boton.setAttribute("aria-current", i === indice ? "true" : "false");
  });
}

function mostrar(i, dir = 1, { animar = true } = {}) {
  const { prendas, ui } = vitrina;
  const n = prendas.length;
  const nuevo = ((i % n) + n) % n;
  if (nuevo === vitrina.indice) return;
  const anterior = ui.escena.querySelector(".vitrina__diapositiva.is-activa");
  vitrina.indice = nuevo;
  const entra = diapositiva(prendas[nuevo]);
  entra.classList.add("is-activa");
  ui.escena.append(entra);

  const figuraVieja = ui.figuras.querySelector(".vitrina__figura.is-activa");
  const figuraNueva = figura(prendas[nuevo]);
  if (figuraNueva) { figuraNueva.classList.add("is-activa"); ui.figuras.append(figuraNueva); }
  figuraVieja?.classList.remove("is-activa");

  if (anterior && animar) {
    const desde = dir > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
    const opciones = { duration: DURACION, easing: "cubic-bezier(.76, 0, .24, 1)", fill: "both" };

    entra.animate([{ clipPath: desde }, { clipPath: "inset(0 0 0 0)" }], opciones);
    entra.firstChild.animate([{ transform: `translateX(${dir * 28}%) scale(1.15)` }, { transform: "none" }], opciones);
    anterior.firstChild.animate([{ transform: "none" }, { transform: `translateX(${dir * -18}%) scale(1.05)` }], opciones);
    anterior.classList.remove("is-activa");
    setTimeout(() => anterior.remove(), DURACION + 50);

    if (figuraVieja) {
      figuraVieja.animate([
        { transform: "none", opacity: 1 },
        { transform: `translateX(${dir * -125}%) rotate(${dir * -4}deg)`, opacity: 1, offset: .85 },
        { transform: `translateX(${dir * -140}%) rotate(${dir * -5}deg)`, opacity: 0 },
      ], { duration: DURACION * 0.8, easing: "cubic-bezier(.6, 0, .3, 1)", fill: "both" });
      setTimeout(() => figuraVieja.remove(), DURACION);
    }
    figuraNueva?.animate([
      { transform: `translateX(${dir * 130}%) rotate(${dir * 4}deg)`, opacity: 0 },
      { transform: `translateX(${dir * 20}%) rotate(${dir * .5}deg)`, opacity: 1, offset: .6 },
      { transform: "none", opacity: 1 },
    ], { duration: DURACION, delay: DURACION * 0.28, easing: "cubic-bezier(.22, .61, .36, 1)", fill: "backwards" });
  } else {
    anterior?.remove();
    figuraVieja?.remove();
  }
  pintarDetalle(prendas[nuevo]);
  syncFavoriteButtons(ui.detalle);
  const hash = hashDe(vitrina.coleccion, prendas[nuevo]);
  if (router.ruta !== hash) router.replace(hash);
  session.set(ULTIMA_LISTA, hash);
}

const paso = (dir) => mostrar(vitrina.indice + dir, dir);

const rueda = { acumulado: 0, bloqueado: false, temporizador: null };
function alRodar(event) {
  const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
  const delta = horizontal ? event.deltaX : event.deltaY;

  if (rueda.bloqueado) {
    event.preventDefault();
    clearTimeout(rueda.temporizador);
    rueda.temporizador = setTimeout(() => { rueda.bloqueado = false; rueda.acumulado = 0; }, 260);
    return;
  }
  if (!horizontal) {

    if (window.scrollY > 8 || window.matchMedia("(max-width: 1100px)").matches) return;
  }
  event.preventDefault();
  clearTimeout(rueda.temporizador);
  rueda.temporizador = setTimeout(() => { rueda.bloqueado = false; rueda.acumulado = 0; }, 260);
  rueda.acumulado += delta;
  if (Math.abs(rueda.acumulado) < 40) return;
  const dir = Math.sign(rueda.acumulado);
  rueda.bloqueado = true;
  rueda.acumulado = 0;
  if (horizontal) paso(dir);
  else mostrar(vitrina.indice + dir, dir);
}

function construir(vista, coleccion, prendas) {
  const ui = vitrina.ui = {};
  ui.escena = el("div", { className: "vitrina__escena" });
  ui.figuras = el("div", { className: "vitrina__figuras" });
  ui.detalle = el("div", { className: "vitrina__detalle", attrs: { "aria-live": "polite" } });
  ui.contador = el("span", { className: "vitrina__contador" });
  ui.anterior = el("button", { className: "vitrina__flecha", attrs: { type: "button", "aria-label": "Vestido anterior" }, on: { click: () => paso(-1) } }, [el("span", { text: "←", attrs: { "aria-hidden": "true" } })]);
  ui.siguiente = el("button", { className: "vitrina__flecha", attrs: { type: "button", "aria-label": "Vestido siguiente" }, on: { click: () => paso(1) } }, [el("span", { text: "→", attrs: { "aria-hidden": "true" } })]);
  ui.lista = el("ol", { className: "vitrina__lista" }, prendas.map((prenda, i) => el("li", {}, [
    el("button", { text: prenda.nombre, attrs: { type: "button" }, on: { click: () => { if (i !== vitrina.indice) mostrar(i, i > vitrina.indice ? 1 : -1); } } }),
  ])));

  const foto = el("div", {
    className: "vitrina__foto",
    on: {
      pointermove: (event) => {
        const caja = foto.getBoundingClientRect();
        foto.style.setProperty("--px", ((event.clientX - caja.left) / caja.width - 0.5).toFixed(3));
        foto.style.setProperty("--py", ((event.clientY - caja.top) / caja.height - 0.5).toFixed(3));
      },
      pointerleave: () => { foto.style.setProperty("--px", 0); foto.style.setProperty("--py", 0); },
    },
  }, [ui.escena, ui.figuras]);

  let inicioX = null;
  foto.addEventListener("touchstart", (event) => { inicioX = event.touches[0].clientX; }, { passive: true });
  foto.addEventListener("touchend", (event) => {
    if (inicioX === null) return;
    const dx = event.changedTouches[0].clientX - inicioX;
    inicioX = null;
    if (Math.abs(dx) > 40) paso(dx < 0 ? 1 : -1);
  });

  vista.replaceChildren(el("section", {
    className: "vitrina",
    on: {
      wheel: alRodar,
      keydown: (event) => {
        if (event.target.closest("input, select, textarea")) return;
        if (event.key === "ArrowRight") { event.preventDefault(); paso(1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); paso(-1); }
      },
    },
  }, [
    el("aside", { className: "vitrina__panel vitrina__panel--izq" }, [
      enlaceVolver("#/colecciones", "Colecciones"),
      el("div", { className: "vitrina__marca" }, [
        el("p", { className: "eyebrow", text: coleccion.etiquetaDivision }),
        el("h1", { className: "vitrina__titulo", text: coleccion.nombre, attrs: { tabindex: "-1", "data-view-heading": "" } }),
        el("p", { className: "vitrina__resumen", text: coleccion.descripcion }),
      ]),
      el("nav", { className: "vitrina__indice", attrs: { "aria-label": `Vestidos de ${coleccion.nombre}` } }, [ui.lista]),
      el("p", { className: "vitrina__temporada", text: coleccion.temporada }),
    ]),
    foto,
    el("div", { className: "vitrina__panel vitrina__panel--der" }, [
      ui.detalle,
      el("div", { className: "vitrina__navegacion" }, [
        el("div", { className: "vitrina__flechas" }, [ui.anterior, ui.siguiente]),
        ui.contador,
      ]),
    ]),
  ]));
}

export const coleccionView = {
  name: "coleccion",
  title: (route) => {
    const coleccion = getCasa()?.coleccion(route.params.id);
    return coleccion?.activa ? coleccion.nombre : "Colección no encontrada";
  },

  render(route) {
    const vista = document.querySelector('[data-view="coleccion"]');
    const casa = getCasa();
    const coleccion = casa.coleccion(route.params.id);
    if (!coleccion || !coleccion.activa) { vitrina.clave = ""; pintarVacia(vista, route.params.id); return; }

    const prendas = casa.prendasDeColeccion(coleccion.id).filter((prenda) => prenda.activa);
    if (!prendas.length) {
      vitrina.clave = "";
      session.set(ULTIMA_LISTA, `#/colecciones/${encodeURIComponent(coleccion.id)}`);
      vista.replaceChildren(el("section", { className: "page-top catalogo__vacio catalogo__vacio--pagina" }, [
        enlaceVolver("#/colecciones", "Colecciones"),
        el("h1", { className: "page-title", text: coleccion.nombre, attrs: { tabindex: "-1", "data-view-heading": "" } }),
        el("p", { className: "catalogo__vacio-titulo", text: "Esta colección aún no tiene diseños disponibles" }),
        el("a", { className: "button button--dark", attrs: { href: "#/colecciones" } }, [el("span", { text: "Ver colecciones" }), el("span", { text: "→", attrs: { "aria-hidden": "true" } })]),
      ]));
      return;
    }

    const pedido = Math.max(0, prendas.findIndex((prenda) => prenda.codigo === route.query.diseno));
    const clave = `${monedaActual()}|${coleccion.id}|${prendas.map((prenda) => prenda.codigo).join(",")}`;
    if (clave !== vitrina.clave) {

      vitrina.clave = clave;
      vitrina.coleccion = coleccion;
      vitrina.prendas = prendas;
      vitrina.indice = -1;
      construir(vista, coleccion, prendas);
      mostrar(pedido, 1, { animar: false });
      return;
    }
    if (pedido !== vitrina.indice) mostrar(pedido, pedido > vitrina.indice ? 1 : -1);
    else syncFavoriteButtons(vista);
  },
};
