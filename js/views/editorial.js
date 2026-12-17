import { getCasa } from "../core/store.js";
import { router } from "../core/router.js";
import { session } from "../core/storage.js";
import { Tecnica, Evento, Articulo } from "../model/editorial.js";
import { ConsultaEditorial, CATEGORIAS_EDITORIALES, MOMENTOS, categoriaDe, ordenarContenidos } from "../model/consulta-editorial.js";
import { el, plural } from "../ui/dom.js";
import { createTarjeta } from "../ui/tarjeta.js";
import { createEditorialCard as tarjeta, editorialTags as etiquetas } from "../ui/editorial-card.js";
import { formatoFecha } from "../ui/formato.js";
import { createRevistaFila, grupoDe } from "../ui/revista-fila.js";
import { crearCuaderno } from "../ui/cuaderno.js";
import { crearPasarela } from "../ui/pasarela.js";
import { loadImage } from "../ui/images.js";
import { fotoRevistaDe } from "../data/fotos-prendas.js";
import { resizeImage } from "../data/site-images.js";

const LAST_EDITORIAL_KEY = "maison:ultimaRevista";
const HOJA_KEY = "maison:hojaRevista";

const NOMBRES = { "savoir-faire": "Savoir-faire", runway: "Desfiles", journal: "Journal" };
const nombreDe = (categoria) => NOMBRES[categoria.id] ?? categoria.etiqueta;
const SEARCH_DELAY = 250;

const statusLine = document.getElementById("editorialStatus");
const searchInput = document.getElementById("editorialSearch");
const searchForm = document.getElementById("editorialTools");
const titulo = document.getElementById("editorialTitle");
const categoryNav = document.getElementById("editorialCategories");
const momentGroup = document.getElementById("editorialMoments");
const visor = document.getElementById("editorialBook");
const detailBody = document.getElementById("articleBody");
const detailRelated = document.getElementById("articleRelated");
const detailBack = document.getElementById("articleBack");

let consulta = new ConsultaEditorial();
let searchTimer = null;

const mesActual = new Intl.DateTimeFormat("es-MX", { month: "long", year: "numeric" }).format(new Date());
const SECCIONES = CATEGORIAS_EDITORIALES.map((categoria) => categoria.id);

let momentoDesfiles = "";
let inicioDe = {};
let hojaDe = {};
let seccionDe = [];
let pendiente = null;
let anchoMedido = 0;
let conteo = {};
let seccionBuscada = "";
const textoDe = (seccion) => (seccion === seccionBuscada ? consulta.texto : "");

function renglon(seccion, numero) {
  return el("p", { className: "cuaderno__renglon", attrs: { "aria-hidden": "true" } }, [
    el("span", { text: mesActual }),
    el("span", { text: seccion }),
    el("span", { className: "cuaderno__numero", text: numero }),
  ]);
}

const nuevaPagina = (lisa) => el("article", { className: `cuaderno__pagina cuaderno__pagina--${lisa ? "lisa" : "cuadricula"}` });

visor.before(el("div", { className: "revista__barra" }, [searchForm, categoryNav]), statusLine);

function conservarFoco(armar) {
  const foco = document.activeElement === searchInput ? [searchInput.selectionStart, searchInput.selectionEnd] : null;
  armar();
  if (foco && document.activeElement !== searchInput) { searchInput.focus({ preventScroll: true }); searchInput.setSelectionRange(...foco); }
}

const portada = nuevaPagina(true);
const portadaCuerpo = el("div", { className: "cuaderno__cuerpo" });
portada.append(renglon("La revista", "Índice"), titulo, portadaCuerpo);

const medidor = el("div", { className: "cuaderno__medidor", attrs: { "aria-hidden": "true" } });
visor.append(medidor);

const desborda = (pagina) => pagina.scrollHeight > pagina.clientHeight + 1;

function repartir(bloques, primera, nueva) {
  const hojas = [primera];
  let { pagina, cuerpo } = primera;
  let vacia = true;
  for (const bloque of bloques) {
    cuerpo.append(...bloque);
    if (desborda(pagina) && !vacia) {
      bloque.forEach((nodo) => nodo.remove());
      ({ pagina, cuerpo } = nueva());
      hojas.push({ pagina, cuerpo });
      cuerpo.append(...bloque);
    }
    vacia = false;
  }
  return hojas;
}

function hojaEnMedidor(seccion, lisa) {
  const pagina = nuevaPagina(lisa);
  const cuerpo = el("div", { className: "cuaderno__cuerpo" });
  pagina.append(renglon(seccion, ""), cuerpo);
  medidor.append(pagina);
  return { pagina, cuerpo };
}

function emptyState(mensaje, accion) {
  return el("div", { className: "empty-state" }, [
    el("p", { className: "gallery-empty__title", text: "No encontramos contenidos" }),
    el("p", { text: mensaje }),
    accion,
  ]);
}

function prendaDeFila(contenido, casa, conFoto) {
  const propia = prendasDe(contenido, casa).find((prenda) => prenda.imagenPrincipal);
  if (propia || !conFoto.length) return propia ?? null;
  const semilla = [...contenido.id].reduce((suma, letra) => suma + letra.charCodeAt(0), 0);
  return conFoto[semilla % conFoto.length];
}

const datoIndice = (contenido) => (contenido instanceof Tecnica ? `Dificultad ${contenido.dificultad.toLowerCase()}` : formatoFecha(contenido.fecha));

function bloquesDeSeccion(categoria, casa, conFoto) {
  const texto = textoDe(categoria.id);
  const filtro = new ConsultaEditorial({ categoria: categoria.id, texto, momento: categoria.id === "runway" ? momentoDesfiles : "" });
  let items = filtro.aplicar(casa.contenidos());
  conteo[categoria.id] = items.length;
  if (categoria.id === "savoir-faire") items = [...items].sort((a, b) => (a.dificultad === b.dificultad ? 0 : a.dificultad === "Alta" ? -1 : 1));
  const cabeza = [
    el("h2", { className: "cuaderno__titulo", text: nombreDe(categoria), attrs: { id: `seccion-${categoria.id}` } }),
    categoria.id === "runway" ? momentGroup : null,
  ].filter(Boolean);
  if (!items.length) {
    const quitar = texto
      ? el("button", { className: "button", text: "Quitar la búsqueda", attrs: { type: "button" }, on: { click: limpiarBusqueda } })
      : el("button", { className: "button", text: "Ver todos los desfiles", attrs: { type: "button" }, on: { click: () => cambiarMomento("") } });
    return [[...cabeza, emptyState(texto ? `No hay contenidos de ${nombreDe(categoria)} para «${texto}».` : "No hay desfiles en ese momento.", quitar)]];
  }
  const bloques = [];
  let banda = null;
  items.forEach((contenido, i) => {
    const fila = createRevistaFila(contenido, prendaDeFila(contenido, casa, conFoto), fotoRevistaDe(contenido.id));
    fila.dataset.contenido = contenido.id;
    const etiqueta = grupoDe(contenido);
    const bloque = [];
    if (i === 0) bloque.push(...cabeza);
    if (etiqueta !== banda) { bloque.push(el("h3", { className: "revista-grupo__banda" }, [el("span", { text: etiqueta })])); banda = etiqueta; }
    bloque.push(fila);
    bloques.push(bloque);
  });
  return bloques;
}

function bloquesDelIndice(casa) {
  const resultados = new ConsultaEditorial({ texto: textoDe("") }).aplicar(casa.contenidos());
  conteo[""] = resultados.length;
  if (!resultados.length) {
    const quitar = el("button", { className: "button", text: "Quitar la búsqueda", attrs: { type: "button" }, on: { click: limpiarBusqueda } });
    return [[emptyState("Prueba con otra palabra.", quitar)]];
  }
  const bloques = [];
  CATEGORIAS_EDITORIALES.forEach((categoria) => {
    const items = resultados.filter((contenido) => contenido instanceof categoria.Clase);
    items.forEach((contenido, i) => {
      const renglonIndice = el("p", { className: "indice__item" }, [
        el("a", {
          className: "indice__enlace", text: contenido.titulo,
          attrs: { href: `#/editorial?categoria=${categoria.id}` },
          on: { click: (event) => { event.preventDefault(); irAContenido(contenido.id); } },
        }),
        el("span", { className: "indice__dato", text: datoIndice(contenido) }),
      ]);
      const bloque = i === 0 ? [el("h2", { className: "indice__categoria" }, [
        el("button", {
          className: "indice__ir", attrs: { type: "button" }, dataset: { seccion: categoria.id },
          on: { click: () => cuaderno.ir(inicioDe[categoria.id]) },
        }, [el("span", { text: nombreDe(categoria) }), el("span", { className: "indice__hoja" })]),
      ]), renglonIndice] : [renglonIndice];
      bloques.push(bloque);
    });
  });
  return bloques;
}

function armarCuaderno(indice = null, lado = null) {
  const casa = getCasa();
  const conFoto = casa.prendasActivas().filter((prenda) => prenda.imagenPrincipal);
  medidor.replaceChildren();
  anchoMedido = visor.clientWidth;

  if (!portada.isConnected) medidor.append(portada);
  portadaCuerpo.replaceChildren();
  let lisa = false;
  const indices = repartir(bloquesDelIndice(casa), { pagina: portada, cuerpo: portadaCuerpo }, () => { const h = hojaEnMedidor("Índice", lisa); lisa = !lisa; return h; });

  const hojas = indices.map((h) => h.pagina);
  seccionDe = indices.map(() => "");
  inicioDe = {};
  hojaDe = {};
  CATEGORIAS_EDITORIALES.forEach((categoria) => {
    const nombre = nombreDe(categoria);
    const crear = () => hojaEnMedidor(nombre, hojas.length % 2 === 0);
    const primera = crear();
    const propias = repartir(bloquesDeSeccion(categoria, casa, conFoto), primera, () => crear());
    inicioDe[categoria.id] = hojas.length;
    propias.forEach(({ pagina }) => {
      pagina.querySelectorAll("[data-contenido]").forEach((fila) => { hojaDe[fila.dataset.contenido] = hojas.length; });
      hojas.push(pagina);
      seccionDe.push(categoria.id);
    });
  });

  const llegada = indice ?? inicioDe[consulta.categoria] ?? 0;
  if (lado !== null && llegada > 0 && llegada % 2 !== lado) {
    const seccion = seccionDe[llegada];
    const inicio = inicioDe[seccion] ?? llegada;
    const blanca = el("article", { className: "cuaderno__pagina cuaderno__pagina--blanca" }, [renglon(seccionDe[inicio - 1] ? nombreDe(CATEGORIAS_EDITORIALES.find((c) => c.id === seccionDe[inicio - 1])) : "Índice", "")]);
    hojas.splice(inicio, 0, blanca);
    seccionDe.splice(inicio, 0, seccionDe[inicio - 1] ?? "");
    Object.keys(inicioDe).forEach((id) => { if (inicioDe[id] >= inicio) inicioDe[id] += 1; });
    Object.keys(hojaDe).forEach((id) => { if (hojaDe[id] >= inicio) hojaDe[id] += 1; });
    if (indice !== null) indice += 1;
  }

  hojas.forEach((pagina, i) => {
    pagina.classList.toggle("cuaderno__pagina--lisa", i % 2 === 0);
    pagina.classList.toggle("cuaderno__pagina--cuadricula", i % 2 === 1);
    pagina.querySelector(".cuaderno__numero").textContent = i === 0 ? "Índice" : `Hoja ${i + 1}`;
    pagina.dataset.hoja = String(i);
  });
  hojas.forEach((pagina) => pagina.querySelectorAll(".indice__ir").forEach((boton) => { boton.querySelector(".indice__hoja").textContent = `Hoja ${inicioDe[boton.dataset.seccion] + 1}`; }));

  medidor.replaceChildren();
  cuaderno.usar(hojas, indice ?? inicioDe[consulta.categoria] ?? 0);
  pintarPaso(cuaderno.actual);
  pintarEstado(cuaderno.actual);
  recordarHoja();
}

function buscar(texto) {
  const limpio = texto.trim();
  if (limpio === consulta.texto) return;

  const categoria = seccionDe[cuaderno.destino] ?? consulta.categoria;
  seccionBuscada = categoria;
  anotar(consulta.con({ texto: limpio, categoria, momento: categoria === "runway" ? momentoDesfiles : "" }));
  conservarFoco(() => armarCuaderno(null, cuaderno.destino % 2));
}

function limpiarBusqueda() {
  searchInput.value = "";
  buscar("");
}

function pintarEstado() {
  if (!consulta.texto) { statusLine.textContent = ""; return; }
  const seccion = seccionBuscada;
  const categoria = CATEGORIAS_EDITORIALES.find((c) => c.id === seccion);
  const cuantos = conteo[seccion] ?? 0;
  statusLine.textContent = cuantos
    ? `${plural(cuantos, "resultado", "resultados")}${categoria ? ` en ${nombreDe(categoria)}` : ""} para «${consulta.texto}»`
    : `Sin resultados${categoria ? ` en ${nombreDe(categoria)}` : ""} para «${consulta.texto}»`;
}

function rearmar() {
  conservarFoco(() => armarCuaderno());
}

function recordarHoja() {
  session.set(HOJA_KEY, JSON.stringify({ hash: consulta.toHash(), hoja: cuaderno.actual, ancho: Math.round(visor.clientWidth) }));
}
function hojaRecordada() {
  try {
    const dato = JSON.parse(session.get(HOJA_KEY) ?? "null");
    return dato && dato.hash === consulta.toHash() && Math.abs(dato.ancho - visor.clientWidth) < 2 ? dato.hoja : null;
  } catch { return null; }
}

function syncControls() {
  if (searchInput.value !== consulta.texto && document.activeElement !== searchInput) searchInput.value = consulta.texto;
  categoryNav.querySelectorAll("a").forEach((link) => {
    const activo = (link.dataset.categoria ?? "") === consulta.categoria;
    link.classList.toggle("is-active", activo);
    if (activo) link.setAttribute("aria-current", "true"); else link.removeAttribute("aria-current");
  });
  momentGroup.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-pressed", String((button.dataset.momento ?? "") === momentoDesfiles));
  });
}

function anotar(nueva) {
  consulta = nueva;
  router.replace(consulta.toHash());
  syncControls();
  session.set(LAST_EDITORIAL_KEY, consulta.toHash());

  document.title = document.title.replace(/^[^·]+·/, `${editorialView.title({ query: { categoria: consulta.categoria } })} ·`);
}

function cambiarMomento(momento) {
  momentoDesfiles = momento;
  anotar(consulta.con({ categoria: "runway", momento }));
  conservarFoco(() => armarCuaderno(inicioDe.runway ?? 0));
}

function irAContenido(id) {
  const hoja = hojaDe[id];
  if (hoja === undefined) return;
  pendiente = id;
  if (cuaderno.actual === hoja) resaltar(); else cuaderno.ir(hoja);
}

function resaltar() {
  const fila = pendiente && visor.querySelector(`.cuaderno__lado [data-contenido="${CSS.escape(pendiente)}"]`);
  pendiente = null;
  if (!fila) return;
  fila.classList.remove("is-resaltada");
  void fila.offsetWidth;
  fila.classList.add("is-resaltada");
  fila.querySelector(".revista-fila__enlace")?.focus({ preventScroll: true });

  const caja = fila.getBoundingClientRect();
  const arriba = 110;
  const abajo = window.innerHeight - 100;
  if (caja.top < arriba || caja.bottom > abajo) {
    window.scrollTo({ top: window.scrollY + caja.top - Math.max(arriba, (window.innerHeight - caja.height) / 2), behavior: "smooth" });
  }
}

const flecha = (texto, etiqueta, paso) => el("button", {
  className: "vitrina__flecha", attrs: { type: "button", "aria-label": etiqueta },
  on: { click: () => pasar(paso) },
}, [el("span", { text: texto, attrs: { "aria-hidden": "true" } })]);
const pasoAnterior = flecha("←", "Hoja anterior", -1);
const pasoSiguiente = flecha("→", "Hoja siguiente", 1);
const pasoContador = el("p", { className: "cuaderno__contador", attrs: { "aria-live": "polite" } });
visor.after(el("div", { className: "cuaderno__pasos" }, [pasoAnterior, pasoContador, pasoSiguiente]));

function pasar(paso) {
  const destino = cuaderno.destino + paso;
  if (destino < 0 || destino >= cuaderno.total) return;
  cuaderno.ir(destino);
  pintarPaso(destino);
}
function pintarPaso(indice) {
  pasoContador.textContent = `Hoja ${indice + 1} de ${cuaderno.total}`;
  pasoAnterior.disabled = indice <= 0;
  pasoSiguiente.disabled = indice >= cuaderno.total - 1;
}

const cuaderno = crearCuaderno({
  visor,
  alPasar: (indice) => {
    const categoria = seccionDe[indice] ?? "";
    anotar(consulta.con({ categoria, momento: categoria === "runway" ? momentoDesfiles : "" }));

    if (consulta.texto && categoria !== seccionBuscada) {
      seccionBuscada = categoria;
      conservarFoco(() => armarCuaderno(null, indice % 2));
      if (pendiente && hojaDe[pendiente] !== undefined && hojaDe[pendiente] !== cuaderno.actual) cuaderno.fijar(hojaDe[pendiente]);
    }
    pintarPaso(cuaderno.destino);
    pintarEstado();
    recordarHoja();
    resaltar();
  },
});

new ResizeObserver(() => {
  if (!visor.offsetParent || Math.abs(visor.clientWidth - anchoMedido) < 2) return;
  clearTimeout(visor.temporizador);
  visor.temporizador = setTimeout(rearmar, 180);
}).observe(visor);

export const editorialView = {
  name: "editorial",
  title: (route) => { const c = CATEGORIAS_EDITORIALES.find((categoria) => categoria.id === route.query.categoria); return c ? nombreDe(c) : "Revista"; },

  init() {
    categoryNav.replaceChildren(el("ul", {}, [
      { id: "", etiqueta: "Índice" },
      ...CATEGORIAS_EDITORIALES,
    ].map((categoria) => el("li", {}, [
      el("a", {
        className: "pestana",
        text: categoria.id ? nombreDe(categoria) : categoria.etiqueta,
        attrs: { href: categoria.id ? `#/editorial?categoria=${categoria.id}` : "#/editorial" },
        dataset: { categoria: categoria.id },
        on: { click: (event) => {
          event.preventDefault();
          cuaderno.ir(categoria.id ? inicioDe[categoria.id] : 0);
        } },
      }),
    ]))));

    momentGroup.replaceChildren(...[{ id: "", etiqueta: "Todos" }, ...MOMENTOS].map((momento) => el("button", {
      className: "chip-boton",
      text: momento.etiqueta,
      attrs: { type: "button", "aria-pressed": "false" },
      dataset: { momento: momento.id },
      on: { click: () => cambiarMomento(momento.id) },
    })));

    searchForm.addEventListener("submit", (event) => event.preventDefault());
    searchInput.addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => buscar(searchInput.value), SEARCH_DELAY);
    });

    document.fonts?.ready.then(() => { if (visor.offsetParent) rearmar(); });
  },

  render(route) {
    clearTimeout(searchTimer);
    consulta = ConsultaEditorial.desdeQuery(route.query);
    if (consulta.toQuery() !== new URLSearchParams(route.query).toString()) router.replace(consulta.toHash());
    momentoDesfiles = consulta.momento;
    syncControls();
    if (document.activeElement !== searchInput) searchInput.value = consulta.texto;
    seccionBuscada = consulta.categoria;
    conservarFoco(() => armarCuaderno(hojaRecordada()));
    session.set(LAST_EDITORIAL_KEY, consulta.toHash());
  },
};

function parrafos(texto) {
  return texto.split(/\n{2,}/).map((parrafo) => parrafo.trim()).filter(Boolean).map((parrafo) => el("p", { text: parrafo }));
}

function ficha(datos) {
  return el("dl", { className: "article-detail__facts" }, datos.filter(([, valor]) => valor).map(([etiqueta, valor]) =>
    el("div", {}, [el("dt", { text: etiqueta }), el("dd", {}, [valor])])));
}

function hechos(contenido, casa) {
  if (contenido instanceof Tecnica) {
    return ficha([["Horas de trabajo", `${contenido.horas} h`], ["Dificultad", contenido.dificultad]]);
  }
  if (contenido instanceof Evento) {
    const coleccion = contenido.coleccionId ? casa.coleccion(contenido.coleccionId) : null;
    return ficha([
      ["Fecha", formatoFecha(contenido.fecha)],
      ["Lugar", contenido.lugar],
      ["Estado", contenido.esFuturo() ? "Próximo, con invitación" : "Realizado"],
      ["Colección", coleccion?.activa
        ? el("a", { className: "enlace", text: coleccion.nombre, attrs: { href: `#/catalogo?coleccion=${encodeURIComponent(coleccion.id)}` } })
        : coleccion?.nombre],
    ]);
  }
  return ficha([["Publicado", formatoFecha(contenido.fecha)], ["Autoría", contenido.autor], ["Etiquetas", contenido.etiquetas.join(", ")]]);
}

function acciones(contenido, casa) {
  const botones = [];
  if (contenido instanceof Evento) {
    const coleccion = contenido.coleccionId ? casa.coleccion(contenido.coleccionId) : null;
    if (contenido.esFuturo()) {
      const destino = coleccion ? `#/citas?division=${encodeURIComponent(coleccion.division)}` : "#/citas";
      botones.push(el("a", { className: "button", text: "Solicitar invitación", attrs: { href: destino } }));
    }
  } else {
    botones.push(el("a", { className: "button", text: "Diseña el tuyo", attrs: { href: "#/a-medida" } }));
  }
  return botones.length ? el("div", { className: "article-detail__actions" }, botones) : null;
}

function prendasDe(contenido, casa) {
  const codigos = contenido instanceof Evento && contenido.coleccionId
    ? casa.prendasDeColeccion(contenido.coleccionId).map((prenda) => prenda.codigo)
    : contenido.prendasRelacionadas;
  return codigos.map((codigo) => casa.prendaPublica(codigo)).filter(Boolean).slice(0, 4);
}

function textoEvento(evento, casa) {
  const coleccion = evento.coleccionId ? casa.coleccion(evento.coleccionId) : null;
  const disenos = coleccion ? casa.prendasDeColeccion(coleccion.id).filter((prenda) => prenda.activa).length : 0;
  const cuando = `${formatoFecha(evento.fecha)} en ${evento.lugar}`;
  const parrafos = [evento.esFuturo()
    ? `La cita es el ${cuando}. El acceso es con invitación: solicítala agendando una cita con la maison.`
    : `Se celebró el ${cuando}.`];
  if (coleccion) {
    parrafos.push(`${evento.esFuturo() ? "Se presentará" : "Se presentó"} la colección ${coleccion.nombre} (${coleccion.temporada}), con ${plural(disenos, "diseño disponible", "diseños disponibles")} en el catálogo. ${coleccion.descripcion}`);
  }
  return parrafos.join("\n\n");
}

function looksDe(evento, casa) {
  const prendas = evento.coleccionId
    ? casa.prendasDeColeccion(evento.coleccionId).map((prenda) => casa.prendaPublica(prenda.codigo)).filter(Boolean)
    : evento.prendasRelacionadas.map((codigo) => casa.prendaPublica(codigo)).filter(Boolean);
  const looks = prendas.slice(0, 8).map((prenda) => ({ prenda }));
  while (looks.length < 3) looks.push({ prenda: null });
  return looks;
}

function renderDesfile(evento, casa) {
  const { escena, contador } = crearPasarela(looksDe(evento, casa));
  detailBody.replaceChildren(el("div", { className: "desfile" }, [
    el("div", { className: "desfile__texto panel-vidrio" }, [
      etiquetas(evento),
      el("h1", { className: "desfile__titulo", text: evento.titulo, attrs: { id: "articleTitle", tabindex: "-1", "data-view-heading": true } }),
      el("p", { className: "desfile__entrada", text: evento.resumen }),
      el("div", { className: "desfile__parrafos" }, parrafos(textoEvento(evento, casa))),
      contador,
    ]),
    escena,
    el("aside", { className: "desfile__info", attrs: { "aria-label": "Datos del desfile" } }, [
      hechos(evento, casa),
      acciones(evento, casa),
    ]),
  ]));
  const otros = ordenarContenidos(casa.contenidos(Evento).filter((otro) => otro !== evento)).slice(0, 3);
  detailRelated.replaceChildren(...(otros.length ? [
    el("section", { className: "article-detail__related", attrs: { "aria-labelledby": "articleMore" } }, [
      el("h2", { className: "dress-detail__subtitle", text: "Más en Desfiles", attrs: { id: "articleMore" } }),
      el("div", { className: "editorial-grid editorial-grid--compact" }, otros.map((otro) => tarjeta(otro))),
    ]),
  ] : []));
}

function renderProximo(evento, casa) {
  const coleccion = evento.coleccionId ? casa.coleccion(evento.coleccionId) : null;
  const [anio, mes, dia] = evento.fecha.split("-").map(Number);
  const fecha = new Date(anio, mes - 1, dia);
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const faltan = Math.max(0, Math.round((fecha - hoy) / 86400000));
  const mesTexto = fecha.toLocaleDateString("es-MX", { month: "long" });
  const diaSemana = fecha.toLocaleDateString("es-MX", { weekday: "long" });
  const disenos = coleccion ? casa.prendasDeColeccion(coleccion.id).filter((prenda) => prenda.activa).length : 0;
  const destino = coleccion ? `#/citas?division=${encodeURIComponent(coleccion.division)}` : "#/citas";
  const celda = (clase, hijos) => el("div", { className: `bento__celda ${clase}` }, hijos);
  const rotulo = (texto) => el("span", { className: "bento__rotulo", text: texto });

  detailBody.replaceChildren(el("div", { className: "bento" }, [
    celda("bento__portada", [
      etiquetas(evento),
      el("h1", { className: "bento__titulo", text: evento.titulo, attrs: { id: "articleTitle", tabindex: "-1", "data-view-heading": true } }),
      el("p", { className: "bento__entrada", text: evento.resumen }),
    ]),
    celda("bento__fecha", [
      rotulo("Fecha"),
      el("strong", { className: "bento__dia", text: String(dia).padStart(2, "0") }),
      el("span", { className: "bento__mes", text: `${mesTexto} ${anio}` }),
      el("span", { className: "bento__nota", text: diaSemana }),
    ]),
    celda("bento__cuenta", [
      rotulo("Faltan"),
      el("strong", { className: "bento__cifra", text: String(faltan) }),
      el("span", { className: "bento__nota", text: faltan === 1 ? "día" : "días" }),
    ]),
    celda("bento__descripcion", [rotulo("El desfile"), el("div", { className: "bento__texto" }, parrafos(textoEvento(evento, casa)))]),
    celda("bento__lugar", [
      rotulo("Lugar"),
      el("p", { className: "bento__valor", text: evento.lugar }),
    ]),
    coleccion ? celda("bento__coleccion", [
      rotulo("Colección"),
      coleccion.activa
        ? el("a", { className: "bento__valor bento__enlace", text: coleccion.nombre, attrs: { href: `#/catalogo?coleccion=${encodeURIComponent(coleccion.id)}` } })
        : el("p", { className: "bento__valor", text: coleccion.nombre }),
      el("span", { className: "bento__nota", text: `${coleccion.temporada}, ${plural(disenos, "diseño", "diseños")}` }),
    ]) : null,
    celda("bento__invitacion", [
      rotulo("Acceso"),
      el("p", { className: "bento__valor", text: "Con invitación" }),
      el("a", { className: "button", text: "Solicitar invitación", attrs: { href: destino } }),
    ]),
  ]));
  const otros = ordenarContenidos(casa.contenidos(Evento).filter((otro) => otro !== evento)).slice(0, 3);
  detailRelated.replaceChildren(...(otros.length ? [
    el("section", { className: "article-detail__related", attrs: { "aria-labelledby": "articleMore" } }, [
      el("h2", { className: "dress-detail__subtitle", text: "Más en Desfiles", attrs: { id: "articleMore" } }),
      el("div", { className: "editorial-grid editorial-grid--compact" }, otros.map((otro) => tarjeta(otro))),
    ]),
  ] : []));
}

const iniciales = (texto) => texto.split(/\s+/).filter((palabra) => /^[A-ZÁÉÍÓÚÑ]/.test(palabra)).slice(0, 2).map((palabra) => palabra[0]).join("") || "MA";

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function tarjetaSuscripcion() {
  const nombre = el("input", { className: "campo", attrs: { type: "text", name: "nombre", placeholder: "Nombre", autocomplete: "given-name", maxlength: "60", "aria-label": "Nombre" } });
  const correo = el("input", { className: "campo", attrs: { type: "email", name: "correo", placeholder: "Correo", autocomplete: "email", maxlength: "120", "aria-label": "Correo" } });
  const mensaje = el("p", { className: "hoja-lateral__mensaje", attrs: { role: "status", "aria-live": "polite" } });
  const form = el("form", {
    className: "hoja-lateral__form",
    attrs: { novalidate: true },
    on: {
      submit: (evento) => {
        evento.preventDefault();
        const quien = nombre.value.trim();
        if (!quien) { mensaje.textContent = "Escribe tu nombre."; nombre.focus(); return; }
        if (!CORREO.test(correo.value.trim())) { mensaje.textContent = "Escribe un correo válido."; correo.focus(); return; }
        form.reset();
        mensaje.textContent = `Gracias, ${quien}. Es un prototipo académico: no se envía ni se guarda ningún dato.`;
      },
    },
  }, [
    nombre,
    correo,
    el("button", { className: "button hoja-lateral__boton", attrs: { type: "submit" } }, [el("span", { text: "Suscribirme" }), el("span", { text: "→", attrs: { "aria-hidden": "true" } })]),
  ]);
  return el("section", { className: "hoja-lateral__tarjeta", attrs: { "aria-labelledby": "suscripcionTitulo" } }, [
    el("h2", { className: "hoja-lateral__titulo", text: "No te pierdas nada", attrs: { id: "suscripcionTitulo" } }),
    el("p", { className: "hoja-lateral__texto", text: "Recibe la revista de la maison: técnicas, desfiles y notas del atelier." }),
    form,
    mensaje,
  ]);
}

function compartir(titulo) {
  const aviso = el("span", { className: "hoja-lateral__aviso", attrs: { role: "status", "aria-live": "polite" } });
  const boton = (etiqueta, icono, accion) => el("button", { className: "hoja-lateral__icono", attrs: { type: "button", "aria-label": etiqueta, title: etiqueta }, on: { click: accion } }, [el("span", { text: icono, attrs: { "aria-hidden": "true" } })]);
  const enlace = () => router.enlace();
  const botones = [
    boton("Copiar enlace", "⧉", async () => {
      try { await navigator.clipboard.writeText(enlace()); aviso.textContent = "Enlace copiado"; }
      catch { aviso.textContent = "No se pudo copiar el enlace"; }
    }),
  ];
  if (navigator.share) {
    botones.push(boton("Compartir", "↗", () => navigator.share({ title: titulo, url: enlace() }).catch(() => {})));
  }
  botones.push(boton("Enviar por correo", "✉", () => { location.href = `mailto:?subject=${encodeURIComponent(titulo)}&body=${encodeURIComponent(enlace())}`; }));
  return el("div", { className: "hoja-lateral__compartir" }, [
    el("p", { className: "hoja-lateral__subtitulo", text: "Comparte este artículo" }),
    el("div", { className: "hoja-lateral__iconos" }, botones),
    aviso,
  ]);
}

function renderHoja(contenido, casa) {
  const categoria = categoriaDe(contenido);
  const conFoto = casa.prendasActivas().filter((prenda) => prenda.imagenPrincipal);
  const prenda = prendaDeFila(contenido, casa, conFoto);
  const esTecnica = contenido instanceof Tecnica;
  const autor = esTecnica ? "Atelier Maison Aurélie" : contenido.autor;

  let figura = null;
  const propia = fotoRevistaDe(contenido.id);
  if (propia || prenda) {
    const alt = propia ? contenido.titulo : `${prenda.nombre}, diseño de la maison`;
    const foto = el("img", { className: "hoja-articulo__foto", attrs: { alt, decoding: "async" } });
    loadImage(foto, propia ?? resizeImage(prenda.imagenPrincipal, 1600));
    figura = el("figure", { className: "hoja-articulo__figura" }, [foto]);
  }

  const texto = [...parrafos(contenido.cuerpo)];
  if (esTecnica) {
    texto.push(
      el("h2", { text: "En el taller" }),
      el("p", { text: `Cada pieza con esta técnica lleva alrededor de ${plural(contenido.horas, "hora", "horas")} de trabajo a mano. Su dificultad es ${contenido.dificultad.toLowerCase()}, por eso la realizan las artesanas con más oficio del atelier.` }),
    );
  } else if (contenido.etiquetas.length) {
    texto.push(
      el("h2", { text: "Temas" }),
      el("ul", { className: "hoja-articulo__temas", attrs: { "aria-label": "Etiquetas" } }, contenido.etiquetas.map((etiqueta) => el("li", { text: etiqueta }))),
    );
  }
  const accion = acciones(contenido, casa);
  if (accion) texto.push(accion);

  detailBody.replaceChildren(
    figura,
    el("div", { className: "hoja-articulo" }, [
      el("div", { className: "hoja-articulo__principal" }, [
        el("span", { className: "hoja-articulo__categoria", text: nombreDe(categoria) }),
        el("h1", { className: "hoja-articulo__titulo", text: contenido.titulo, attrs: { id: "articleTitle", tabindex: "-1", "data-view-heading": true } }),
        el("div", { className: "hoja-articulo__datos" }, [
          el("span", { className: "hoja-articulo__autor" }, [
            el("span", { className: "hoja-articulo__avatar", text: iniciales(autor), attrs: { "aria-hidden": "true" } }),
            el("span", { text: `Por ${autor}` }),
          ]),
          el("span", { className: "hoja-articulo__fecha", text: esTecnica ? `${contenido.horas} h, dificultad ${contenido.dificultad.toLowerCase()}` : formatoFecha(contenido.fecha) }),
        ]),
        el("p", { className: "hoja-articulo__entrada", text: contenido.resumen }),
        el("div", { className: "hoja-articulo__texto" }, texto),
      ]),
      el("aside", { className: "hoja-lateral", attrs: { "aria-label": "Suscripción y compartir" } }, [
        tarjetaSuscripcion(),
        compartir(contenido.titulo),
      ]),
    ]),
  );
}

function renderArticle(contenido, casa) {
  const pagina = detailBody.closest(".articulo");
  pagina.classList.toggle("articulo--hoja", !(contenido instanceof Evento));
  if (contenido instanceof Evento) {
    if (contenido.esFuturo()) renderProximo(contenido, casa); else renderDesfile(contenido, casa);
    return;
  }
  const categoria = categoriaDe(contenido);
  renderHoja(contenido, casa);

  const prendas = prendasDe(contenido, casa);
  const otros = ordenarContenidos(casa.contenidos(categoria.Clase).filter((otro) => otro !== contenido)).slice(0, 3);
  detailRelated.replaceChildren(...[
    prendas.length
      ? el("section", { className: "article-detail__related", attrs: { "aria-labelledby": "articleDesigns" } }, [
        el("h2", { className: "dress-detail__subtitle", text: contenido instanceof Evento ? "Diseños de la colección" : "Diseños relacionados", attrs: { id: "articleDesigns" } }),
        el("div", { className: "rejilla-tarjetas" }, prendas.map((prenda) => createTarjeta(prenda))),
      ])
      : null,
    otros.length
      ? el("section", { className: "article-detail__related", attrs: { "aria-labelledby": "articleMore" } }, [
        el("h2", { className: "dress-detail__subtitle", text: `Más en ${nombreDe(categoria)}`, attrs: { id: "articleMore" } }),
        el("div", { className: "editorial-grid editorial-grid--compact" }, otros.map((otro) => tarjeta(otro))),
      ])
      : null,
  ].filter(Boolean));
}

function renderNotFound(id) {
  detailBody.closest(".articulo").classList.remove("articulo--hoja");
  detailRelated.replaceChildren();
  detailBody.replaceChildren(el("div", { className: "empty-state" }, [
    el("h1", { className: "section-title", text: "Contenido no encontrado", attrs: { id: "articleTitle", tabindex: "-1", "data-view-heading": true } }),
    el("p", { text: `No hay ningún contenido con el identificador «${id}». Puede que se haya retirado de la revista.` }),
    el("a", { className: "button", text: "Ir a la revista", attrs: { href: "#/editorial" } }),
  ]));
}

export const articleView = {
  name: "articulo",
  title: (route) => getCasa().contenido(route.params.id)?.titulo ?? "Contenido no encontrado",

  render(route) {
    detailBack.href = session.get(LAST_EDITORIAL_KEY) ?? "#/editorial";
    const casa = getCasa();
    const contenido = casa.contenido(route.params.id);
    if (contenido) renderArticle(contenido, casa); else renderNotFound(route.params.id);
  },
};
