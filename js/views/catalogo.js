import { getCasa } from "../core/store.js";
import { router } from "../core/router.js";
import { session } from "../core/storage.js";
import { DIVISIONES, DISPONIBILIDADES, ETIQUETA_DISPONIBILIDAD, etiquetaDivision } from "../model/prenda.js";
import { ConsultaCatalogo, RANGOS_PRECIO, ORDENES } from "../model/consulta-catalogo.js";
import { compararTexto } from "../model/texto.js";
import { resizeImage } from "../data/site-images.js";
import { el, plural } from "../ui/dom.js";
import { loadImage } from "../ui/images.js";
import { createCardCache } from "../ui/tarjeta.js";
import { createFavoriteButton, syncFavoriteButtons } from "../ui/favoritos.js";
import { precio, monedaActual, partesPrecio, datosPrecio } from "../ui/moneda.js";
import { crearPanelFlotante } from "../ui/filtros.js";
import { showToast } from "../ui/status.js";
import { portadaColeccionDe, portadaCatalogoDe, escenaDe } from "../data/fotos-prendas.js";

export const ULTIMA_LISTA = "maison:ultimaLista";
const RETRASO_BUSQUEDA = 250;

const esDivision = (id) => DIVISIONES.some((division) => division.id === id);
const tarjetaDe = createCardCache();

export function enlaceVolver(href, texto = "Volver") {
  return el("a", { className: "volver", attrs: { href } }, [
    el("span", { className: "volver__flecha", attrs: { "aria-hidden": "true" } }, [el("span", { text: "←" })]),
    el("span", { className: "volver__texto", text: texto }),
  ]);
}

const ui = {};
let consulta = new ConsultaCatalogo();
let modoDivision = false;
let ultimaLista = "";
let temporizadorBusqueda = null;
let panel = null;
let portadaActual = "";

function opcionesDeDatos(casa) {
  const siluetas = [...new Set(casa.prendasActivas().map((prenda) => prenda.silueta))].sort(compararTexto);
  return { colecciones: casa.colecciones.filter((coleccion) => coleccion.activa), siluetas };
}

function campo(etiqueta, control) {
  return el("label", { className: "filtros__campo" }, [el("span", { className: "filtros__etiqueta", text: etiqueta }), control]);
}

function llenarSelect(select, primera, opciones, valor) {
  select.replaceChildren(
    el("option", { text: primera, attrs: { value: "" } }),
    ...opciones.map(([valorOpcion, texto]) => el("option", { text: texto, attrs: { value: valorOpcion } })),
  );
  select.value = valor;
}

function construirCatalogo(vista) {
  ui.titulo = el("h1", { className: "page-title", attrs: { tabindex: "-1", "data-view-heading": "" } });
  ui.busqueda = el("input", { className: "catalogo__buscar", attrs: { type: "search", id: "catalogoBuscar", placeholder: "Buscar por nombre o código", autocomplete: "off", "aria-label": "Buscar en el catálogo" } });
  ui.estado = el("p", { className: "catalogo__estado", attrs: { role: "status", "aria-live": "polite" } });
  ui.rejilla = el("div", { className: "tarjetas tarjetas--escalonada catalogo__rejilla" });

  ui.division = el("select", { attrs: { id: "filtroDivision" } });
  ui.coleccion = el("select", { attrs: { id: "filtroColeccion" } });
  ui.silueta = el("select", { attrs: { id: "filtroSilueta" } });
  ui.disponibilidad = el("select", { attrs: { id: "filtroDisponibilidad" } });
  ui.precio = el("select", { attrs: { id: "filtroPrecio" } });
  ui.orden = el("select", { attrs: { id: "filtroOrden" } });
  ui.favoritos = el("input", { attrs: { type: "checkbox", id: "filtroFavoritos" } });
  ui.campoDivision = campo("División", ui.division);
  ui.limpiar = el("button", { className: "filtros__limpiar", text: "Limpiar filtros", attrs: { type: "button" } });
  ui.ver = el("button", { className: "button button--dark filtros__ver", attrs: { type: "button", "data-cerrar-panel": "" } });

  ui.panel = el("div", { className: "filtros__panel", attrs: { role: "dialog", "aria-modal": "true", "aria-labelledby": "filtrosTitulo", id: "filtrosPanel" } }, [
    el("div", { className: "filtros__cabecera" }, [
      el("h2", { className: "filtros__titulo", text: "Filtros", attrs: { id: "filtrosTitulo" } }),
      el("button", { className: "filtros__cerrar", attrs: { type: "button", "data-cerrar-panel": "" } }, [el("span", { text: "Cerrar" }), el("i", { className: "filtros__x", attrs: { "aria-hidden": "true" } })]),
    ]),
    el("div", { className: "filtros__campos" }, [
      ui.campoDivision,
      campo("Colección", ui.coleccion),
      campo("Silueta", ui.silueta),
      campo("Disponibilidad", ui.disponibilidad),
      campo("Precio", ui.precio),
      campo("Ordenar por", ui.orden),
      el("label", { className: "filtros__casilla" }, [ui.favoritos, el("span", { text: "Sólo mis favoritos" })]),
    ]),
    el("div", { className: "filtros__pie" }, [ui.limpiar, ui.ver]),
  ]);
  ui.capa = el("div", { className: "filtros", attrs: { hidden: true } }, [
    el("button", { className: "filtros__fondo", attrs: { type: "button", "aria-label": "Cerrar filtros", tabindex: "-1", "data-cerrar": "" } }),
    ui.panel,
  ]);
  ui.contador = el("span", { className: "filtros-boton__contador", attrs: { hidden: true } });
  ui.boton = el("button", { className: "filtros-boton", attrs: { type: "button", "aria-expanded": "false", "aria-controls": "filtrosPanel" } }, [
    el("span", { className: "filtros-boton__icono", attrs: { "aria-hidden": "true" } }),
    el("span", { text: "Filtros" }),
    ui.contador,
  ]);

  ui.portadaImg = el("img", { attrs: { alt: "", decoding: "async" } });

  ui.ceja = el("p", { className: "cat-portada__ceja" });
  ui.portada = el("section", { className: "cat-portada" }, [
    el("div", { className: "cat-portada__ventana" }, [
      el("div", { className: "cat-portada__imagen media-frame", attrs: { "aria-hidden": "true" } }, [ui.portadaImg]),
      el("div", { className: "cat-portada__texto" }, [
        ui.ceja,
        ui.titulo,
        el("span", { className: "cat-portada__filete", attrs: { "aria-hidden": "true" } }),
      ]),
    ]),
  ]);
  vista.replaceChildren(ui.portada, el("section", { className: "page-top catalogo" }, [
    el("div", { className: "catalogo__barra" }, [ui.busqueda, ui.estado]),
    ui.rejilla,
  ]), ui.boton, ui.capa);

  panel = crearPanelFlotante({ capa: ui.capa, panel: ui.panel, boton: ui.boton });

  ui.busqueda.addEventListener("input", () => {
    clearTimeout(temporizadorBusqueda);
    temporizadorBusqueda = setTimeout(() => aplicar(consulta.con({ texto: ui.busqueda.value })), RETRASO_BUSQUEDA);
  });
  ui.busqueda.addEventListener("search", () => aplicar(consulta.con({ texto: ui.busqueda.value })));
  for (const nombre of ["division", "coleccion", "silueta", "disponibilidad", "precio", "orden"]) {
    ui[nombre].addEventListener("change", () => aplicar(consulta.con({ [nombre]: ui[nombre].value })));
  }
  ui.favoritos.addEventListener("change", () => aplicar(consulta.con({ soloFavoritos: ui.favoritos.checked })));
  ui.limpiar.addEventListener("click", limpiarFiltros);
  ui.ver.addEventListener("click", () => ui.rejilla.scrollIntoView({ behavior: "smooth", block: "start" }));

}

function filtrosEnUso() {
  return consulta.filtrosActivos - (consulta.texto.trim() ? 1 : 0) + (!modoDivision && consulta.division ? 1 : 0);
}

function limpiarFiltros() {
  aplicar(new ConsultaCatalogo({ division: modoDivision ? consulta.division : "", texto: consulta.texto }));
}

function sincronizarControles(casa, siluetas) {
  ui.campoDivision.hidden = modoDivision;
  llenarSelect(ui.division, "Todas", DIVISIONES.map((division) => [division.id, division.etiqueta]), consulta.division);
  const colecciones = opcionesDeDatos(casa).colecciones.filter((coleccion) => !consulta.division || coleccion.division === consulta.division);
  llenarSelect(ui.coleccion, "Todas", colecciones.map((coleccion) => [coleccion.id, consulta.division ? coleccion.nombre : `${coleccion.nombre}, ${coleccion.etiquetaDivision.toLowerCase()}`]), consulta.coleccion);

  const deLaDivision = new Set(casa.prendasActivas().filter((prenda) => !consulta.division || prenda.division === consulta.division).map((prenda) => prenda.silueta));
  llenarSelect(ui.silueta, "Todas", siluetas.filter((silueta) => deLaDivision.has(silueta) || silueta === consulta.silueta).map((silueta) => [silueta, silueta]), consulta.silueta);
  llenarSelect(ui.disponibilidad, "Cualquiera", DISPONIBILIDADES.map((id) => [id, ETIQUETA_DISPONIBILIDAD[id]]), consulta.disponibilidad);
  llenarSelect(ui.precio, "Cualquier precio", RANGOS_PRECIO.map((rango) => [rango.id, rango.etiqueta]), consulta.precio);
  ui.orden.replaceChildren(...ORDENES.map((orden) => el("option", { text: orden.etiqueta, attrs: { value: orden.id } })));
  ui.orden.value = consulta.orden;
  ui.favoritos.checked = consulta.soloFavoritos;
  if (document.activeElement !== ui.busqueda) ui.busqueda.value = consulta.texto;

  const activos = filtrosEnUso();
  ui.contador.hidden = activos === 0;
  ui.contador.textContent = String(activos);
  ui.boton.setAttribute("aria-label", activos ? `Filtros, ${plural(activos, "activo", "activos")}` : "Filtros");
  ui.limpiar.hidden = activos === 0;
}

function estadoVacio(casa) {
  const sinSesion = consulta.soloFavoritos && !casa.perfilActivo;
  return el("div", { className: "catalogo__vacio" }, [
    el("p", { className: "catalogo__vacio-titulo", text: sinSesion ? "Inicia sesión para ver tus favoritos" : "Ningún diseño coincide" }),
    sinSesion
      ? el("a", { className: "button button--dark", text: "Iniciar sesión", attrs: { href: "#/mi-espacio" } })
      : el("button", { className: "button button--dark", text: "Limpiar filtros", attrs: { type: "button" }, on: { click: () => aplicar(new ConsultaCatalogo({ division: modoDivision ? consulta.division : "" })) } }),
  ]);
}

function tituloDelCatalogo() {
  if (consulta.soloFavoritos && !consulta.division) return "Mis favoritos";
  return modoDivision ? etiquetaDivision(consulta.division) : "Catálogo";
}

export function portadaDelCatalogo(casa, division) {

  const propia = portadaCatalogoDe(division);
  if (propia) return propia;
  const colecciones = casa.colecciones.filter((coleccion) => coleccion.activa && (!division || coleccion.division === division));
  const conPortada = colecciones.map((coleccion) => portadaColeccionDe(coleccion.id)).find(Boolean);
  if (conPortada) return conPortada;
  const prenda = casa.prendasActivas().find((p) => (!division || p.division === division) && escenaDe(p));
  return prenda ? escenaDe(prenda) : null;
}

function pintarPortada(casa) {
  const url = portadaDelCatalogo(casa, modoDivision ? consulta.division : "");
  ui.portada.classList.toggle("cat-portada--sin-imagen", !url);
  if (url && url !== portadaActual) {
    portadaActual = url;
    loadImage(ui.portadaImg, url);
  }
}

function pintarCatalogo(casa) {
  const { siluetas } = opcionesDeDatos(casa);
  sincronizarControles(casa, siluetas);
  ui.titulo.textContent = tituloDelCatalogo();
  ui.ceja.textContent = modoDivision || consulta.soloFavoritos ? "Catálogo" : "Maison Aurélie";

  const prendas = consulta.aplicar(casa.prendasActivas(), { favoritos: casa.favoritosActivos });
  const clave = `${monedaActual()}|${prendas.map((prenda) => prenda.codigo).join(",")}`;
  const tarjetas = prendas.map(tarjetaDe);

  if (clave !== ultimaLista) {
    tarjetas.forEach((tarjeta, indice) => {
      tarjeta.style.setProperty("--n", String(Math.min(indice, 8)));
      tarjeta.classList.add("is-entrando");
      requestAnimationFrame(() => requestAnimationFrame(() => tarjeta.classList.remove("is-entrando")));
    });
  }
  ultimaLista = clave;
  ui.rejilla.replaceChildren(...(tarjetas.length ? tarjetas : [estadoVacio(casa)]));
  pintarPortada(casa);
  syncFavoriteButtons(ui.rejilla);

  ui.estado.textContent = prendas.length ? plural(prendas.length, "diseño", "diseños") : "Sin resultados";
  ui.ver.textContent = prendas.length ? `Ver ${plural(prendas.length, "diseño", "diseños")}` : "Sin resultados";
  session.set(ULTIMA_LISTA, consulta.toHash());
}

function aplicar(nueva) {
  const casa = getCasa();
  consulta = ConsultaCatalogo.desdeQuery(nueva.toQuery(), opcionesDeDatos(casa));
  router.replace(consulta.toHash());
  pintarCatalogo(casa);
}

export const catalogoView = {
  name: "catalogo",
  title: (route) => (route.query.favoritos === "1" && !esDivision(route.query.division) ? "Mis favoritos"
    : esDivision(route.query.division) ? etiquetaDivision(route.query.division) : "Catálogo"),

  init() { construirCatalogo(document.querySelector('[data-view="catalogo"]')); },

  render(route) {
    const casa = getCasa();

    consulta = ConsultaCatalogo.desdeQuery(route.query, opcionesDeDatos(casa));
    modoDivision = Boolean(consulta.division);
    if (consulta.toHash() !== route.hash) router.replace(consulta.toHash());
    pintarCatalogo(casa);
  },

  leave() { panel?.cerrar({ devolverFoco: false }); },
};

let fichaPintada = "";

const ICONOS = {
  compartir: "M18 16a3 3 0 0 0-2.4 1.2l-6.7-3.4a3 3 0 0 0 0-1.6l6.7-3.4A3 3 0 1 0 15 7l-6.7 3.4a3 3 0 1 0 0 3.2L15 17a3 3 0 1 0 3-1Z",
  galeria: "M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM10 10h4v4h-4zM16 10h4v4h-4zM4 16h4v4H4zM10 16h4v4h-4zM16 16h4v4h-4z",
  ampliar: "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M4 4l6 6M20 4l-6 6M20 20l-6-6M4 20l6-6",
};
function icono(nombre, relleno = true) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("aria-hidden", "true");
  const trazo = document.createElementNS("http://www.w3.org/2000/svg", "path");
  trazo.setAttribute("d", ICONOS[nombre]);
  svg.classList.add(relleno ? "is-relleno" : "is-trazo");
  svg.append(trazo);
  return svg;
}

const altDe = (prenda, indice) => (indice === 0
  ? `Vestido ${prenda.nombre}, ${prenda.etiquetaDivision}, ${prenda.color.toLowerCase()}`
  : `Otra vista del vestido ${prenda.nombre}`);

function abrirVisor(prenda, modo, indice, alElegir) {
  const cerrar = () => { visor.close(); };
  const contenido = modo === "rejilla"
    ? el("div", { className: "visor__rejilla" }, prenda.imagenes.map((url, i) => {
      const img = el("img", { attrs: { alt: altDe(prenda, i), loading: "lazy" } });
      loadImage(img, resizeImage(url, 900));
      return el("button", {
        className: "visor__miniatura media-frame", attrs: { type: "button", "aria-label": `Ver foto ${i + 1}` },
        on: { click: () => { alElegir(i); cerrar(); } },
      }, [img]);
    }))
    : (() => {
      const img = el("img", { attrs: { alt: altDe(prenda, indice) } });
      loadImage(img, resizeImage(prenda.imagenes[indice], 2000));
      return el("figure", { className: "visor__foto media-frame" }, [img]);
    })();
  const visor = el("dialog", {
    className: `visor visor--${modo}`, attrs: { "aria-label": modo === "rejilla" ? `Fotos de ${prenda.nombre}` : `Foto ampliada de ${prenda.nombre}` },
    on: { click: (event) => { if (event.target === visor) cerrar(); }, close: () => visor.remove() },
  }, [
    el("button", { className: "visor__cerrar", text: "Cerrar", attrs: { type: "button" }, on: { click: cerrar } }),
    contenido,
  ]);
  document.body.append(visor);
  visor.showModal();
}

async function compartir(prenda) {
  const url = router.enlace();
  try {
    if (navigator.share) { await navigator.share({ title: `${prenda.nombre} · Maison Aurélie`, url }); return; }
    await navigator.clipboard.writeText(url);
    showToast("Enlace copiado.", "success");
  } catch (error) {
    if (error?.name !== "AbortError") showToast("No se pudo compartir el enlace.", "error");
  }
}

function escaparate(prenda, estado) {
  const imagen = el("img", { attrs: { alt: altDe(prenda, 0), loading: "eager" } });
  loadImage(imagen, resizeImage(prenda.imagenes[0], 1600));
  const boton = (nombre, etiqueta, accion, relleno) => el("button", {
    className: "ficha__accion", attrs: { type: "button", "aria-label": etiqueta, title: etiqueta }, on: { click: accion },
  }, [icono(nombre, relleno)]);
  estado.imagen = imagen;
  return el("div", { className: "ficha__escaparate" }, [
    el("figure", { className: "ficha__principal media-frame" }, [imagen]),
    el("div", { className: "ficha__botones" }, [
      boton("compartir", "Compartir", () => compartir(prenda), true),
      boton("galeria", "Ver todas las fotos", () => abrirVisor(prenda, "rejilla", estado.indice, estado.elegir), true),
      boton("ampliar", "Ampliar foto", () => abrirVisor(prenda, "ampliar", estado.indice), false),
    ]),
  ]);
}

function miniaturas(prenda, estado) {
  const botones = prenda.imagenes.map((url, indice) => {
    const img = el("img", { attrs: { alt: "", loading: "lazy" } });
    loadImage(img, resizeImage(url, 400));
    return el("button", {
      className: `ficha__miniatura media-frame${indice === 0 ? " is-activa" : ""}`,
      attrs: { type: "button", "aria-label": `Ver foto ${indice + 1} de ${prenda.imagenes.length}`, "aria-pressed": String(indice === 0) },
      on: { click: () => estado.elegir(indice) },
    }, [img]);
  });
  estado.elegir = (indice) => {
    if (indice === estado.indice) return;
    estado.indice = indice;
    botones.forEach((b, i) => { b.classList.toggle("is-activa", i === indice); b.setAttribute("aria-pressed", String(i === indice)); });
    const imagen = estado.imagen;
    imagen.classList.remove("is-loaded");
    imagen.alt = altDe(prenda, indice);
    setTimeout(() => loadImage(imagen, resizeImage(prenda.imagenes[indice], 1600)), 180);
  };
  return el("div", { className: "ficha__mas" }, [
    el("h2", { className: "ficha__rotulo", text: "Más imágenes" }),
    el("div", { className: "ficha__miniaturas" }, botones),
  ]);
}

function precioPartido(montoMXN) {
  const { texto, monto, codigo } = partesPrecio(montoMXN);
  return el("p", { className: "ficha__precio", attrs: { "aria-label": texto }, dataset: datosPrecio(montoMXN, "aria") }, [
    el("span", { className: "ficha__monto", text: monto, attrs: { "aria-hidden": "true" }, dataset: datosPrecio(montoMXN, "monto") }),
    el("span", { className: "ficha__moneda", text: codigo, attrs: { "aria-hidden": "true" }, dataset: datosPrecio(montoMXN, "codigo") }),
  ]);
}

function tambienEn(prenda, casa) {
  const coleccion = casa.coleccionDe(prenda);
  const otras = casa.prendasDeColeccion(prenda.coleccionId).filter((otra) => otra.activa && otra !== prenda).slice(0, 3);
  if (!otras.length) return null;
  return el("section", { className: "ficha__relacionadas", attrs: { "aria-labelledby": "fichaRelacionadas" } }, [
    el("h2", { className: "ficha__subtitulo", text: `También en ${coleccion?.nombre ?? "la colección"}`, attrs: { id: "fichaRelacionadas" } }),
    el("div", { className: "tarjetas" }, otras.map(tarjetaDe)),
  ]);
}

function pintarFicha(vista, prenda, casa) {
  const coleccion = casa.coleccionDe(prenda);
  const complementos = casa.complementosDe(prenda);
  const estado = { indice: 0, imagen: null, elegir: () => {} };
  const izquierda = escaparate(prenda, estado);
  const mas = prenda.imagenes.length > 1 ? miniaturas(prenda, estado) : null;

  const info = el("div", { className: "ficha__info" }, [
    el("span", { className: `ficha__etiqueta ficha__etiqueta--${prenda.disponibilidad}`, text: prenda.etiquetaDisponibilidad }),
    enlaceVolver(session.get(ULTIMA_LISTA) ?? "#/catalogo"),
    coleccion
      ? el("a", { className: "eyebrow ficha__coleccion", text: coleccion.nombre, attrs: { href: `#/colecciones/${encodeURIComponent(coleccion.id)}` } })
      : el("p", { className: "eyebrow ficha__coleccion", text: prenda.etiquetaDivision }),
    el("h1", { className: "ficha__titulo", text: prenda.nombre, attrs: { tabindex: "-1", "data-view-heading": "" } }),
    precioPartido(prenda.precio),
    el("p", { className: "ficha__descripcion", text: prenda.descripcion }),

    el("dl", { className: "ficha__datos" }, prenda.especificaciones().map(([etiqueta, valor]) =>
      el("div", {}, [el("dt", { text: etiqueta }), el("dd", { text: valor })]))),
    el("div", { className: "ficha__fila" }, [
      createFavoriteButton(prenda),
      el("a", { className: "ficha__caja", attrs: { href: `#/a-medida?base=${encodeURIComponent(prenda.codigo)}` } }, [
        el("span", { text: "Personalizar" }), el("span", { text: "→", attrs: { "aria-hidden": "true" } }),
      ]),
    ]),
    prenda.sePuedeEncargar
      ? el("a", { className: "ficha__cita", attrs: { href: `#/citas?diseno=${encodeURIComponent(prenda.codigo)}` } }, [el("span", { text: "Agendar cita" }), el("span", { text: "→", attrs: { "aria-hidden": "true" } })])
      : el("p", { className: "ficha__agotado", text: "Este diseño está agotado. Agenda una cita para crear uno similar a medida." }),
    complementos.length
      ? el("div", { className: "ficha__complementos" }, [
        el("h2", { className: "ficha__rotulo", text: "Complementos" }),
        el("ul", {}, complementos.map((complemento) => el("li", {}, [
          el("span", { text: complemento.nombre }),
          el("span", { className: "ficha__extra", text: `+ ${precio(complemento.precio)}`, dataset: datosPrecio(complemento.precio, "texto", "+ ") }),
        ]))),
      ])
      : null,
    mas,
    el("p", { className: "ficha__codigo", text: `Código ${prenda.codigo}` }),
  ]);

  vista.replaceChildren(el("article", { className: "ficha" }, [
    el("div", { className: "ficha__cuerpo" }, [izquierda, info]),
    tambienEn(prenda, casa),
  ]));
}

function pintarNoEncontrada(vista, codigo) {
  vista.replaceChildren(el("section", { className: "page-top catalogo__vacio catalogo__vacio--pagina" }, [
    el("h1", { className: "page-title", text: "Diseño no encontrado", attrs: { tabindex: "-1", "data-view-heading": "" } }),
    el("p", { text: `No hay un diseño disponible con el código «${codigo}».` }),
    el("a", { className: "button button--dark", attrs: { href: "#/catalogo" } }, [el("span", { text: "Ir al catálogo" }), el("span", { text: "→", attrs: { "aria-hidden": "true" } })]),
  ]));
}

export const fichaView = {
  name: "ficha",
  title: (route) => getCasa()?.prendaPublica(route.params.code)?.nombre ?? "Diseño no encontrado",

  render(route) {
    const vista = document.querySelector('[data-view="ficha"]');
    const casa = getCasa();
    const prenda = casa.prendaPublica(route.params.code);

    const clave = prenda ? `${monedaActual()}|${session.get(ULTIMA_LISTA)}|${JSON.stringify(prenda)}` : "";
    if (prenda && clave === fichaPintada) { syncFavoriteButtons(vista); return; }
    fichaPintada = clave;
    if (prenda) pintarFicha(vista, prenda, casa);
    else pintarNoEncontrada(vista, route.params.code);
  },
};
