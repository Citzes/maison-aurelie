import { getCasa, modificar } from "../core/store.js";
import { router } from "../core/router.js";
import { sacudir } from "../ui/sacudir.js";
import { recomendarParaBorrador } from "../model/afinidad.js";
import { DIVISIONES, etiquetaDivision } from "../model/prenda.js";
import { CasaDeModas } from "../model/casa-de-modas.js";
import { SILUETAS, COLORES, CONFECCIONES, MEDIDAS, PRECIO_BASE, requiereMedidas, tonoDe } from "../model/tarifario.js";
import { leerBorrador, guardarBorrador, borrarBorrador } from "../services/borrador.js";
import { el } from "../ui/dom.js";
import { formatoMXN, formatoFechaHora } from "../ui/formato.js";
import { crearBoceto, cambiosBoceto } from "../ui/boceto.js";
import { crearVisor3D } from "../ui/visor-3d.js";
import { showToast, announce } from "../ui/status.js";
import { setProfileOpen } from "../ui/profile.js";
import { confirmar } from "../admin/dialogos.js";
import { precio as enMoneda, enOtraMoneda, monedaActual } from "../ui/moneda.js";
import { loadImage } from "../ui/images.js";
import { resizeImage } from "../data/site-images.js";
import { montarFranja } from "../ui/franja.js";

const cotizador = CasaDeModas.cotizador;
const form = document.getElementById("cfgForm");
const ui = {
  sketch: document.getElementById("cfgSketch"),
  dibujo: document.getElementById("cfgDibujo"),
  modo: document.getElementById("cfgModo"),
  caption: document.getElementById("cfgCaption"),
  tabs: document.getElementById("cfgTabs"),
  rail: document.getElementById("cfgRail"),
  next: document.getElementById("cfgNext"),
  look: document.getElementById("cfgLook"),
  checks: document.getElementById("cfgChecks"),
  recs: document.getElementById("cfgRecs"),
  total: document.getElementById("cfgTotal"),
  draft: document.getElementById("cfgDraftState"),
  errors: document.getElementById("cfgErrors"),
  save: document.getElementById("cfgSave"),
  appointment: document.getElementById("cfgAppointment"),
  reset: document.getElementById("cfgReset"),
  mobileTotal: document.getElementById("cfgMobileTotal"),
};

let borrador = null;

const totalOficial = el("p", { className: "nota medida__oficial", attrs: { hidden: "" } });
ui.total.closest(".medida__total").after(totalOficial);
let estructura = "";

const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const PASOS = [
  { id: "partida", etiqueta: "Partida", icono: "M12 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm-6 16c0-3.3 2.7-6 6-6s6 2.7 6 6" },
  { id: "silueta", etiqueta: "Silueta", icono: "M9 3h6l-1 5 4 13H6l4-13-1-5Zm1 5h4" },
  { id: "tejido", etiqueta: "Tejido", icono: "M4 7c3-2 5 2 8 0s5 2 8 0M4 12c3-2 5 2 8 0s5 2 8 0M4 17c3-2 5 2 8 0s5 2 8 0" },
  { id: "color", etiqueta: "Color", icono: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" },
  { id: "detalles", etiqueta: "Detalles", icono: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm6 12 .8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8L18 15Z" },
  { id: "confeccion", etiqueta: "Confección", icono: "M3 17 17 3l4 4L7 21H3v-4Zm3-3 2 2m1-5 2 2m1-5 2 2" },
];
let pasoActivo = "partida";
let anilloListo = false;

function prepararAnillo(casa) {
  if (anilloListo || !casa) return;
  const conFoto = casa.prendasActivas().filter((p) => p.imagenPrincipal);
  if (!conFoto.length) return;
  anilloListo = true;

  const TARJETAS = 26;
  montarFranja(document.getElementById("processRing"), Array.from({ length: TARJETAS }, (_, i) => conFoto[i % conFoto.length])
    .map((p) => ({ src: resizeImage(p.imagenPrincipal, 640), alt: `Vestido ${p.nombre}` })));
}

function mostrarPaso(id, { foco = false } = {}) {
  pasoActivo = PASOS.some((paso) => paso.id === id) ? id : "partida";
  form.querySelectorAll("[data-paso]").forEach((grupo) => { grupo.hidden = grupo.dataset.paso !== pasoActivo; });
  [...ui.tabs.querySelectorAll("button"), ...ui.rail.querySelectorAll("button")].forEach((boton) => {
    boton.setAttribute("aria-pressed", String(boton.dataset.paso === pasoActivo));
  });
  const indice = PASOS.findIndex((paso) => paso.id === pasoActivo);
  const siguiente = PASOS[indice + 1];
  ui.next.replaceChildren(document.createTextNode(siguiente ? `Siguiente: ${siguiente.etiqueta}` : "Revisar mi look"), el("span", { text: "→", attrs: { "aria-hidden": "true" } }));
  ui.next.dataset.destino = siguiente ? siguiente.id : "";
  if (foco) form.querySelector(`[data-paso="${pasoActivo}"] input, [data-paso="${pasoActivo}"] select`)?.focus({ preventScroll: true });
}

function construirPasos() {
  const boton = (paso, conTexto) => {
    const nodo = el("button", { className: conTexto ? "estudio__pestana" : "estudio__icono", attrs: { type: "button", "aria-pressed": "false", ...(conTexto ? {} : { "aria-label": paso.etiqueta, title: paso.etiqueta }) }, dataset: { paso: paso.id }, on: { click: () => mostrarPaso(paso.id, { foco: !conTexto }) } }, conTexto ? [el("span", { text: paso.etiqueta })] : []);
    if (!conTexto) nodo.insertAdjacentHTML("afterbegin", svg(paso.icono));
    return nodo;
  };
  ui.tabs.replaceChildren(...PASOS.map((paso) => boton(paso, true)));
  ui.rail.replaceChildren(...PASOS.map((paso) => boton(paso, false)));
}

const borradorDesdeCero = (division = "novias") => ({
  origen: "cero", division, prendaBase: null,
  silueta: division === "quinceaneras" ? "Ball gown" : division === "alta-costura" ? "Columna" : "Princesa",
  tejido: "Satín de seda", color: division === "alta-costura" ? "Negro" : "Marfil", detalles: [], confeccion: "Estándar", medidas: {},
});

const borradorDesdePrenda = (prenda) => ({
  origen: "prenda", division: prenda.division, prendaBase: prenda.codigo, silueta: prenda.silueta, tejido: prenda.material,
  color: prenda.color, detalles: prenda.detallesIncluidos, confeccion: "Estándar", medidas: {},
});

function persistir() {
  const resultado = guardarBorrador(borrador);
  ui.draft.textContent = resultado.ok
    ? `Borrador guardado en este navegador el ${formatoFechaHora(resultado.guardadoEn)}`
    : "No se pudo guardar el borrador en este navegador.";
}

const opcion = (tipo, name, value, checked, contenido, extra = {}) => {
  const input = el("input", { attrs: { type: tipo, name, value, ...extra } });
  input.checked = checked;
  return el("label", { className: `cfg-option cfg-option--${name}` }, [input, el("span", { className: "cfg-option__body" }, contenido)]);
};
const precio = (texto) => el("span", { className: "cfg-option__price", text: texto });
const fieldset = (paso, leyenda, hijos, ayuda = null) => el("fieldset", { className: "cfg-step", dataset: { paso } }, [
  el("legend", { text: leyenda }),
  ayuda ? el("p", { className: "cfg-step__help", text: ayuda }) : null,
  ...hijos,
]);

function pintarFormulario(casa) {
  const prenda = borrador.prendaBase ? casa.prenda(borrador.prendaBase) : null;
  const tejidos = cotizador.tejidosPara(prenda);
  const siluetas = prenda && !SILUETAS.includes(prenda.silueta) ? [prenda.silueta, ...SILUETAS] : SILUETAS;
  const colores = prenda && !COLORES.some((c) => c.nombre === prenda.color) ? [{ nombre: prenda.color, hex: tonoDe(prenda.color) }, ...COLORES] : COLORES;
  const incluidos = new Set(prenda?.detallesIncluidos ?? []);
  const compatibles = casa.complementos.filter((c) => c.esCompatibleCon(borrador.division));

  const selectPrenda = el("select", { attrs: { name: "prendaBase", id: "cfgPrendaBase", "aria-label": "Diseño de partida" } },
    DIVISIONES.map((division) => el("optgroup", { attrs: { label: division.etiqueta } },
      casa.prendasActivas().filter((p) => p.division === division.id).map((p) => el("option", { text: `${p.nombre} (${p.codigo}), ${enMoneda(p.precio)}`, attrs: { value: p.codigo } })))));
  selectPrenda.value = borrador.prendaBase ?? "";

  form.replaceChildren(
    fieldset("partida", "Punto de partida", [
      el("div", { className: "cfg-options cfg-options--row" }, [
        opcion("radio", "origen", "cero", borrador.origen === "cero", [el("strong", { text: "Desde cero" }), el("span", { text: "Diseño original con precio base por tipo" })]),
        opcion("radio", "origen", "prenda", borrador.origen === "prenda", [el("strong", { text: "Desde un diseño" }), el("span", { text: "Personaliza una pieza del catálogo" })]),
      ]),
      borrador.origen === "cero"
        ? el("div", { className: "cfg-options cfg-options--row", attrs: { role: "radiogroup", "aria-label": "Tipo de vestido" } }, DIVISIONES.map((division) =>
          opcion("radio", "division", division.id, borrador.division === division.id, [el("strong", { text: division.etiqueta }), precio(`desde ${enMoneda(PRECIO_BASE[division.id])}`)])))
        : el("div", { className: "cfg-select" }, [el("label", { text: "Diseño de partida", attrs: { for: "cfgPrendaBase" } }), selectPrenda]),
    ]),
    fieldset("silueta", "Silueta", [el("div", { className: "cfg-options cfg-options--chips" }, siluetas.map((nombre) =>
      opcion("radio", "silueta", nombre, borrador.silueta === nombre, [el("span", { text: nombre }), prenda?.silueta === nombre ? precio("del diseño") : null])))]),
    fieldset("tejido", "Tejido", [el("div", { className: "cfg-options" }, tejidos.map((tejido) =>
      opcion("radio", "tejido", tejido.nombre, borrador.tejido === tejido.nombre, [el("span", { text: tejido.nombre }), precio(tejido.incluido ? "incluido" : `+ ${enMoneda(tejido.suplemento)}`)])))],
    prenda ? "El tejido original ya está en el precio; un tejido distinto cobra su suplemento completo." : null),
    fieldset("color", "Color", [el("div", { className: "cfg-options cfg-options--swatches" }, colores.map((color) =>
      opcion("radio", "color", color.nombre, borrador.color === color.nombre, [el("span", { className: "cfg-swatch", attrs: { style: `--swatch:${color.hex}`, "aria-hidden": "true" } }), el("span", { className: "cfg-swatch__name", text: color.nombre })])))]),
    fieldset("detalles", "Detalles y complementos", [compatibles.length
      ? el("div", { className: "cfg-options" }, compatibles.map((c) =>
        opcion("checkbox", "detalles", c.id, borrador.detalles.includes(c.id), [el("span", { text: c.nombre }), precio(incluidos.has(c.id) ? "incluido" : `+ ${enMoneda(c.precio)}`)])))
      : el("p", { className: "cfg-step__help", text: "No hay complementos para este tipo de vestido." })],
    `Sólo se muestran los compatibles con ${etiquetaDivision(borrador.division).toLowerCase()}.${incluidos.size ? " Retirar un detalle incluido no reduce el precio." : ""}`),
    fieldset("confeccion", "Confección", [
      el("div", { className: "cfg-options" }, CONFECCIONES.map((c) =>
        opcion("radio", "confeccion", c.nombre, borrador.confeccion === c.nombre, [el("span", {}, [el("strong", { text: c.nombre }), el("small", { text: c.descripcion })]), precio(c.precio ? `+ ${enMoneda(c.precio)}` : "sin costo")]))),
      requiereMedidas(borrador.confeccion)
        ? el("div", { className: "cfg-measures" }, MEDIDAS.map((medida) => {
          const id = `cfg-medida-${medida.id}`;
          const input = el("input", { attrs: { id, type: "number", name: `medida-${medida.id}`, min: medida.min, max: medida.max, step: 0.5, inputmode: "decimal", "aria-describedby": `${id}-rango` } });
          input.value = borrador.medidas?.[medida.id] ?? "";
          return el("div", { className: "cfg-measure" }, [
            el("label", { text: `${medida.etiqueta} (cm)`, attrs: { for: id } }), input,
            el("small", { text: `${medida.min}–${medida.max} cm`, attrs: { id: `${id}-rango` } }),
          ]);
        }))
        : null,
    ]),
  );
  estructura = claveEstructura();
  mostrarPaso(pasoActivo);
}

const claveEstructura = () => [borrador.origen, borrador.division, borrador.prendaBase, requiereMedidas(borrador.confeccion), monedaActual()].join("|");

function filaLook({ paso, etiqueta, titulo, monto = null, nota = null, muestra = null }) {
  return el("li", {}, [
    el("button", { className: "look__fila", attrs: { type: "button", "aria-label": `${etiqueta}: ${titulo}. Cambiar` }, on: { click: () => mostrarPaso(paso, { foco: true }) } }, [
      el("span", { className: `look__muestra look__muestra--${paso}`, attrs: { "aria-hidden": "true", ...(muestra ? { style: `--muestra:${muestra}` } : {}) } }),
      el("span", { className: "look__texto" }, [
        el("span", { className: "look__etiqueta", text: etiqueta }),
        el("span", { className: "look__titulo", text: titulo }),
        el("span", { className: "look__precio", text: nota ?? enMoneda(monto) }),
      ]),
      el("span", { className: "look__ir", attrs: { "aria-hidden": "true" } }),
    ]),
  ]);
}

function pintarLook(casa, lineas) {
  const nombreComp = (id) => casa.complementos.find((c) => c.id === id)?.nombre ?? id;
  const linea = (prueba) => lineas.find((l) => prueba(l.concepto));
  const base = linea((c) => c.startsWith("Precio base"));
  const tejido = linea((c) => c.startsWith("Tejido"));
  const confeccion = linea((c) => /^Confecci/.test(c));
  const prenda = borrador.prendaBase ? casa.prenda(borrador.prendaBase) : null;
  const filas = [
    filaLook({ paso: "partida", etiqueta: prenda ? "Diseño de partida" : etiquetaDivision(borrador.division), titulo: prenda ? prenda.nombre : "Desde cero", monto: base?.monto ?? 0 }),
    filaLook({ paso: "silueta", etiqueta: "Silueta", titulo: borrador.silueta, nota: "Incluida" }),
    filaLook({ paso: "tejido", etiqueta: "Tejido", titulo: borrador.tejido, monto: tejido?.monto ?? 0, nota: tejido?.nota ? "Incluido" : tejido ? null : "Incluido" }),
    filaLook({ paso: "color", etiqueta: "Color", titulo: borrador.color, nota: "Sin costo", muestra: tonoDe(borrador.color) }),
    ...(borrador.detalles.length ? [(() => {
      const extras = borrador.detalles.map((id) => lineas.find((x) => x.concepto === nombreComp(id))).filter(Boolean);
      const suma = extras.reduce((total, l) => total + (l.nota ? 0 : l.monto), 0);
      return filaLook({ paso: "detalles", etiqueta: "Detalles extras", titulo: borrador.detalles.map(nombreComp).join(", "), monto: suma, nota: suma ? null : "Incluidos" });
    })()] : []),
    filaLook({ paso: "confeccion", etiqueta: "Confección", titulo: borrador.confeccion, monto: confeccion?.monto ?? 0, nota: confeccion ? null : "Sin costo" }),
  ];
  ui.look.replaceChildren(...filas);
}

function pintarChecks(casa) {
  const prenda = borrador.prendaBase ? casa.prenda(borrador.prendaBase) : null;
  const medidas = !requiereMedidas(borrador.confeccion) || MEDIDAS.every(({ id }) => Number.isFinite(borrador.medidas?.[id]));
  const items = [
    [true, `Detalles compatibles con ${etiquetaDivision(borrador.division).toLowerCase()}`],
    [medidas, requiereMedidas(borrador.confeccion) ? (medidas ? "Medidas completas" : "Faltan tus medidas") : "Confección estándar, sin medidas"],
    [Boolean(prenda) || borrador.origen === "cero", prenda ? `Basado en ${prenda.nombre}` : "Diseño original"],
  ];
  ui.checks.replaceChildren(...items.map(([ok, texto]) => el("li", { className: ok ? "is-ok" : "is-pendiente", text: texto })));
}

function pintarRecomendados(casa, total = 0) {
  const elegidas = recomendarParaBorrador(casa.prendasActivas(), borrador, { total });
  ui.recs.replaceChildren(...elegidas.map(({ prenda, motivo }) => {
    const img = el("img", { attrs: { alt: "", loading: "lazy" } });
    loadImage(img, resizeImage(prenda.imagenPrincipal, 400));
    return el("li", {}, [el("a", { className: "recomendado", attrs: { href: `#/a-medida?base=${encodeURIComponent(prenda.codigo)}`, "aria-label": `Partir de ${prenda.nombre}, ${enMoneda(prenda.precio)}` } }, [
      el("span", { className: "recomendado__foto media-frame" }, [img]),
      el("span", { className: "recomendado__codigo", text: motivo ?? prenda.silueta }),
      el("span", { className: "recomendado__nombre", text: prenda.nombre }),
      el("span", { className: "recomendado__precio", text: enMoneda(prenda.precio) }),
    ])]);
  }));
}

let visor;
function prepararVisor() {
  if (visor !== undefined) return visor;
  try {
    visor = crearVisor3D(ui.sketch, { alFallar: () => { visor = null; bocetoAnterior = null; pintarResumen(getCasa()); } });
  } catch (error) {
    console.warn("Sin modelo 3D:", error);
    visor = null;
  }
  ui.sketch.closest(".estudio__figura")?.classList.toggle("con-3d", Boolean(visor));
  return visor;
}

const CLAVE_VISTA = "maison:vistaEstudio";
let modoVista = sessionStorage.getItem(CLAVE_VISTA) === "boceto" ? "boceto" : "3d";
let bocetoAnterior = null;
function dibujarBoceto(descripcion) {
  if (ui.dibujo.firstElementChild && !cambiosBoceto(borrador, bocetoAnterior).size) {
    const titulo = ui.dibujo.querySelector("title");
    if (titulo) titulo.textContent = descripcion;
    return;
  }
  ui.dibujo.replaceChildren(crearBoceto(borrador, descripcion, bocetoAnterior));
  bocetoAnterior = structuredClone(borrador);
}
function aplicarModo() {
  const con3d = Boolean(visor);
  const enBoceto = !con3d || modoVista === "boceto";
  ui.sketch.hidden = enBoceto;
  ui.dibujo.hidden = !enBoceto;
  ui.modo.hidden = !con3d;
  ui.modo.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.modo === (enBoceto ? "boceto" : "3d"))));
  ui.sketch.closest(".estudio__figura")?.classList.toggle("con-3d", con3d && !enBoceto);
}
ui.modo?.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button[data-modo]");
  if (!boton || boton.dataset.modo === modoVista) return;
  modoVista = boton.dataset.modo;
  sessionStorage.setItem(CLAVE_VISTA, modoVista);
  if (modoVista === "boceto") bocetoAnterior = null;
  const casa = getCasa();
  if (casa) pintarResumen(casa);
});

function pintarResumen(casa) {
  const prenda = borrador.prendaBase ? casa.prenda(borrador.prendaBase) : null;
  const descripcion = `Boceto: vestido de ${etiquetaDivision(borrador.division).toLowerCase()}, silueta ${borrador.silueta}, color ${borrador.color.toLowerCase()}${borrador.detalles.length ? `, con ${borrador.detalles.map((id) => casa.complementos.find((c) => c.id === id)?.nombre.toLowerCase()).filter(Boolean).join(", ")}` : ""}.`;
  if (prepararVisor() && modoVista === "3d") visor.actualizar(borrador, descripcion.replace(/^Boceto: /, "Vestido 3D: "));
  else dibujarBoceto(descripcion);
  aplicarModo();
  ui.caption.textContent = `${prenda ? `A partir de ${prenda.nombre}: ` : ""}${borrador.silueta}, ${borrador.tejido.toLowerCase()}, ${borrador.color.toLowerCase()}`;
  pintarChecks(casa);
  try {
    const { lineas, total } = casa.cotizar(borrador);
    pintarRecomendados(casa, total);
    pintarLook(casa, lineas);
    ui.total.textContent = enMoneda(total);
    ui.mobileTotal.textContent = `Total ${enMoneda(total)}`;
    totalOficial.hidden = !enOtraMoneda();
    totalOficial.textContent = `Cotización en pesos: ${formatoMXN(total)}`;
  } catch (error) {
    pintarRecomendados(casa);
    totalOficial.hidden = true;
    ui.look.replaceChildren(el("li", { className: "nota", text: error.message }));
    ui.total.textContent = "—";
  }
  ui.appointment.href = `#/citas?division=${borrador.division}${borrador.prendaBase ? `&diseno=${encodeURIComponent(borrador.prendaBase)}` : ""}`;
}

function pintarTodo() {
  const casa = getCasa();
  if (!casa) return;
  if (claveEstructura() !== estructura) pintarFormulario(casa);
  pintarResumen(casa);
}

function leerMedidas() {
  return Object.fromEntries(MEDIDAS.map(({ id }) => {
    const valor = form.querySelector(`[name="medida-${id}"]`)?.value;
    return [id, valor === "" || valor === undefined ? null : Number(valor)];
  }));
}

function avisarRetirados(retirados) {
  if (!retirados.length) return;
  const mensaje = `Se ${retirados.length === 1 ? "retiró" : "retiraron"} ${retirados.map((c) => `«${c.nombre}»`).join(", ")}: no ${retirados.length === 1 ? "es compatible" : "son compatibles"} con ${etiquetaDivision(borrador.division).toLowerCase()}.`;
  showToast(mensaje, "error");
  announce(mensaje);
}

function alCambiar(event) {
  const casa = getCasa();
  const { name, value } = event.target;
  ui.errors.hidden = true;
  if (name === "origen") {
    if (value === "prenda") {
      const primera = casa.prendasActivas().find((p) => p.division === borrador.division) ?? casa.prendasActivas()[0];
      borrador = borradorDesdePrenda(primera);
    } else {
      borrador = { ...borradorDesdeCero(borrador.division), detalles: borrador.detalles };
      const { detalles } = cotizador.depurarDetalles(borrador.division, borrador.detalles, casa.complementos);
      borrador.detalles = detalles;
    }
  } else if (name === "division") {
    const { detalles, retirados } = cotizador.depurarDetalles(value, borrador.detalles, casa.complementos);
    borrador = { ...borrador, division: value, detalles };
    avisarRetirados(retirados);
  } else if (name === "prendaBase") {
    borrador = borradorDesdePrenda(casa.prenda(value));
  } else if (name === "detalles") {
    borrador.detalles = [...form.querySelectorAll('[name="detalles"]:checked')].map((input) => input.value);
  } else if (name.startsWith("medida-")) {
    borrador.medidas = leerMedidas();
  } else if (["silueta", "tejido", "color", "confeccion"].includes(name)) {
    borrador[name] = value;
  }
  persistir();
  const estructuraAntes = estructura;
  pintarTodo();

  if (estructura !== estructuraAntes || !event.target.isConnected) {
    const selector = event.target.type === "radio" || event.target.type === "checkbox"
      ? `[name="${name}"][value="${CSS.escape(value)}"]` : `[name="${name}"]`;
    form.querySelector(selector)?.focus();
  }
}

function mostrarErrores(error) {
  const detalles = error.detalles?.length > 1 ? error.detalles : [];
  const titulo = detalles.length ? `Revisa ${detalles.length} datos antes de guardar:` : error.message;
  ui.errors.replaceChildren(el("strong", { text: titulo }), ...(detalles.length ? [el("ul", {}, detalles.map((d) => el("li", { text: d })))] : []));
  ui.errors.hidden = false;
  sacudir(ui.errors);
  if (/medida/i.test(`${error.message} ${detalles.join(" ")}`)) mostrarPaso("confeccion");
  ui.errors.focus();
}

function guardarCotizacion() {
  const casa = getCasa();
  if (!casa.perfilActivo) {
    showToast("Inicia sesión para guardar la cotización.", "error");
    setProfileOpen(true);
    return;
  }
  try {
    const { resultado: cotizacion, guardado } = modificar((c) => c.guardarCotizacion(borrador, c.perfilActivo.id));
    ui.errors.hidden = true;
    const mensaje = `Cotización ${cotizacion.id} guardada: ${formatoMXN(cotizacion.total)}. La encuentras en Mi cuenta.`;
    showToast(guardado.ok ? mensaje : `${mensaje} No se pudo guardar en el navegador.`, guardado.ok ? "success" : "error");
    announce(mensaje);
  } catch (error) {
    mostrarErrores(error);
  }
}

async function reiniciar() {
  const ok = await confirmar({ titulo: "¿Reiniciar la configuración?", mensaje: "Se borrará el borrador actual. Las cotizaciones ya guardadas no cambian.", aceptar: "Reiniciar" });
  if (!ok) return;
  borrador = borradorDesdeCero(borrador.division);
  borrarBorrador();
  persistir();
  pintarTodo();
  showToast("Configuración reiniciada.", "success");
}

async function duplicar(cotizacion) {
  const ok = await confirmar({ titulo: `¿Duplicar ${cotizacion.id} como borrador?`, mensaje: "La configuración de esa cotización sustituirá al borrador actual. La cotización original no cambia.", aceptar: "Duplicar" });
  if (!ok) return;
  const casa = getCasa();
  const config = cotizacion.configuracion.toJSON();
  const prenda = config.prendaBase ? casa.prendaPublica(config.prendaBase) : null;
  borrador = { ...config, origen: prenda ? "prenda" : "cero", prendaBase: prenda ? prenda.codigo : null, medidas: config.medidas ?? {} };
  const { detalles, retirados } = cotizador.depurarDetalles(borrador.division, borrador.detalles, casa.complementos);
  borrador.detalles = detalles;
  if (config.prendaBase && !prenda) showToast(`El diseño ${config.prendaBase} ya no está disponible; el borrador parte de cero.`, "error");
  avisarRetirados(retirados);
  persistir();
  pintarTodo();
  form.querySelector("input, select")?.focus();
  showToast(`Borrador creado a partir de ${cotizacion.id}.`, "success");
}

export const configuratorView = {
  name: "a-medida",
  title: () => "Diseño a medida",

  init() {
    construirPasos();
    ui.next.addEventListener("click", () => {
      if (ui.next.dataset.destino) mostrarPaso(ui.next.dataset.destino, { foco: true });
      else {

        const look = document.querySelector(".estudio__look");
        look.scrollIntoView({ behavior: "smooth", block: "nearest" });
        look.scrollTo({ top: look.scrollHeight, behavior: "smooth" });
        ui.save.focus({ preventScroll: true });
      }
    });
    form.addEventListener("change", alCambiar);
    form.addEventListener("submit", (event) => event.preventDefault());
    ui.save.addEventListener("click", guardarCotizacion);
    ui.reset.addEventListener("click", reiniciar);

    ui.mobileTotal.addEventListener("click", (event) => {
      event.preventDefault();
      document.getElementById("cfgSummaryTitle").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  },

  render(route) {
    const casa = getCasa();
    prepararAnillo(casa);
    const base = route.query.base ? casa.prendaPublica(route.query.base) : null;
    if (route.query.base && !base) showToast(`El diseño ${route.query.base} no está disponible; continúa tu borrador.`, "error");

    if (!borrador) {
      const guardado = leerBorrador();
      borrador = guardado?.borrador ?? borradorDesdeCero();
      borrador.detalles = Array.isArray(borrador.detalles) ? borrador.detalles : [];
      borrador.medidas = borrador.medidas ?? {};
      if (guardado) ui.draft.textContent = `Borrador recuperado${guardado.guardadoEn ? ` del ${formatoFechaHora(guardado.guardadoEn)}` : ""}`;
    }
    if (base && borrador.prendaBase !== base.codigo) {
      borrador = borradorDesdePrenda(base);
      persistir();
      showToast(`Nuevo borrador a partir de ${base.nombre}.`, "success");
    }

    if (route.query.base) router.replace("#/a-medida");

    if (borrador.prendaBase && !casa.prendaPublica(borrador.prendaBase)) {
      borrador = { ...borrador, origen: "cero", prendaBase: null };
    }
    estructura = "";
    pintarTodo();
  },
};
