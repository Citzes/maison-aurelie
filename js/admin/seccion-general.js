import { getCasa, estadoDatos, cargarCasa, reemplazarCasa } from "../core/store.js";
import { DIVISIONES } from "../model/prenda.js";
import { Tecnica, Evento, Articulo } from "../model/editorial.js";
import { hoyISO } from "../model/validacion.js";
import { exportarRespaldo, leerArchivoRespaldo } from "../services/respaldo.js";
import { el, plural } from "../ui/dom.js";
import { formatoMXN, formatoFecha, formatoFechaHora } from "../ui/formato.js";
import { showToast, announce } from "../ui/status.js";
import { abrirFormulario, confirmar } from "./dialogos.js";
import { bloqueServicios } from "./seccion-servicios.js";
import { ejecutar, guardarDesdeFormulario, boton, insignia, encabezado, barraFiltros, coincide, tabla, acciones } from "./comun.js";

const stat = (label, value, nota = "") => el("div", { className: "admin-stat" }, [
  el("dt", { text: label }),
  el("dd", { text: String(value) }),
  nota ? el("p", { className: "admin-stat__note", text: nota }) : null,
]);

export function seccionResumen(panel) {
  const casa = getCasa();
  const r = casa.resumen();
  const problemas = casa.verificarIntegridad();
  panel.replaceChildren(
    encabezado("Resumen", "Indicadores calculados en vivo a partir de los registros guardados."),
    el("dl", { className: "admin-stats" }, [
      stat("Prendas activas", r.prendasActivas, `${r.prendasInactivas} inactivas`),
      ...DIVISIONES.map((division) => stat(division.etiqueta, r.porDivision[division.id], "prendas activas")),
      stat("Valor del catálogo", formatoMXN(r.valorCatalogo), "suma de precios activos"),
      stat("Colecciones", r.colecciones, `${r.complementos} complementos`),
      stat("Clientes", r.clientes, casa.perfilActivo ? `perfil activo: ${casa.perfilActivo.nombre}` : "sin perfil activo"),
      stat("Citas activas", `${r.citasActivas} de ${r.citas}`, `${r.citasPorEstado.pendiente} pendientes, ${r.citasPorEstado.confirmada} confirmadas`),
      stat("Cotizaciones", r.cotizaciones, `${formatoMXN(r.valorCotizado)} cotizados`),
      stat("Encargos en curso", `${r.encargosEnCurso} de ${r.encargos}`, `progreso medio ${r.progresoPromedio}%`),
      stat("Editorial", `${r.tecnicas}, ${r.eventos}, ${r.articulos}`, "técnicas, eventos, artículos"),
    ]),
    el("div", { className: `admin-integrity${problemas.length ? " has-problems" : ""}`, attrs: { role: "status" } }, [
      el("strong", { text: problemas.length ? `${problemas.length} problemas de integridad` : "Integridad verificada" }),
      el("span", { text: problemas.length ? problemas.slice(0, 3).join(", ") : " IDs únicos, referencias existentes y colecciones compatibles." }),
    ]),
  );
}

const TIPOS = [
  { id: "tecnica", Clase: Tecnica, etiqueta: "Técnica", plural: "Técnicas", nuevo: "Nueva técnica" },
  { id: "evento", Clase: Evento, etiqueta: "Evento", plural: "Eventos", nuevo: "Nuevo evento" },
  { id: "articulo", Clase: Articulo, etiqueta: "Artículo", plural: "Artículos", nuevo: "Nuevo artículo" },
];
const filtrosEditorial = { q: "", tipo: "tecnica" };

function camposContenido(tipo, casa) {
  const comunes = [
    { name: "titulo", label: "Título", required: true, maxlength: 120, wide: true },
    { name: "resumen", label: "Resumen", type: "textarea", required: true, maxlength: 300, rows: 2, wide: true },
  ];
  const relacionadas = { name: "prendasRelacionadas", label: "Prendas relacionadas", type: "checks", wide: true,
    options: () => casa.todasLasPrendas().map((p) => [p.codigo, `${p.codigo}, ${p.nombre}`]) };
  if (tipo === "tecnica") return [...comunes,
    { name: "cuerpo", label: "Descripción", type: "textarea", required: true, maxlength: 2000, rows: 4, wide: true },
    { name: "horas", label: "Horas de trabajo", type: "number", min: 1, max: 2000, step: 1, required: true },
    { name: "dificultad", label: "Dificultad", type: "select", options: [["Media", "Media"], ["Alta", "Alta"]] },
    relacionadas];
  if (tipo === "evento") return [...comunes,
    { name: "fecha", label: "Fecha", type: "date", required: true },
    { name: "lugar", label: "Lugar", required: true, maxlength: 120 },
    { name: "coleccionId", label: "Colección presentada", type: "select", placeholder: "Ninguna", options: () => casa.colecciones.map((c) => [c.id, c.nombre]) },
    relacionadas];
  return [...comunes,
    { name: "cuerpo", label: "Cuerpo", type: "textarea", required: true, maxlength: 5000, rows: 5, wide: true },
    { name: "fecha", label: "Fecha", type: "date", required: true },
    { name: "autor", label: "Autor", required: true, maxlength: 80 },
    { name: "etiquetas", label: "Etiquetas (separadas por coma)", type: "list" },
    relacionadas];
}

function formularioContenido(tipo, contenido = null) {
  const casa = getCasa();
  const definicion = TIPOS.find((item) => item.id === tipo);
  const edicion = Boolean(contenido);
  abrirFormulario({
    titulo: edicion ? `Editar ${contenido.id}, ${contenido.titulo}` : definicion.nuevo,
    campos: camposContenido(tipo, casa),
    valores: edicion ? contenido.toJSON() : { fecha: hoyISO(), dificultad: "Media", horas: 10, prendasRelacionadas: [] },
    alGuardar: (datos) => guardarDesdeFormulario(
      (c) => c.guardarContenido(tipo, { ...datos, coleccionId: datos.coleccionId || null }, { idOriginal: edicion ? contenido.id : null }),
      edicion ? `${contenido.id} actualizado.` : `${definicion.nuevo.replace("Nueva", "Se creó la").replace("Nuevo", "Se creó el")}.`,
    ),
  });
}

async function eliminarContenido(contenido) {
  const ok = await confirmar({ titulo: `¿Eliminar ${contenido.id}?`, mensaje: `«${contenido.titulo}» se borrará de forma permanente.`, aceptar: "Eliminar" });
  if (ok) ejecutar((c) => c.eliminarContenido(contenido.id), `${contenido.id} eliminado.`);
}

export function seccionEditorial(panel, repintar) {
  const casa = getCasa();
  const tipo = TIPOS.find((item) => item.id === filtrosEditorial.tipo) ?? TIPOS[0];
  const filas = casa.contenidos(tipo.Clase).filter((c) => coincide(filtrosEditorial.q, c.id, c.titulo, c.resumen));
  const columnaExtra = tipo.id === "tecnica"
    ? { titulo: "Detalle", valor: (c) => `${c.horas} h, dificultad ${c.dificultad.toLowerCase()}` }
    : tipo.id === "evento"
      ? { titulo: "Fecha", valor: (c) => el("span", {}, [document.createTextNode(`${formatoFecha(c.fecha)} `), insignia(c.esFuturo() ? "Próximo" : "Realizado", c.esFuturo() ? "info" : "muted")]) }
      : { titulo: "Publicación", valor: (c) => `${formatoFecha(c.fecha)}, ${c.autor}` };
  panel.replaceChildren(
    encabezado("Contenido editorial", "Técnicas (savoir-faire), eventos (runway) y artículos (journal).", [
      boton(tipo.nuevo, () => formularioContenido(tipo.id), { variante: "primary", foco: `nuevo-${tipo.id}` }),
    ]),
    barraFiltros(filtrosEditorial, [
      { name: "tipo", label: "Tipo", type: "select", options: TIPOS.map((t) => [t.id, t.plural]) },
      { name: "q", label: "Buscar", placeholder: "Título, resumen…" },
    ], repintar),
    tabla({
      titulo: tipo.plural,
      filas,
      columnas: [
        { titulo: "ID", valor: (c) => c.id },
        { titulo: "Título", valor: (c) => c.titulo },
        columnaExtra,
        { titulo: "Prendas", valor: (c) => c.prendasRelacionadas.join(", ") || "—" },
        { titulo: "Acciones", valor: (c) => acciones(
          boton("Editar", () => formularioContenido(tipo.id, c), { foco: `editar-${c.id}`, etiqueta: `Editar ${c.id}` }),
          boton("Eliminar", () => eliminarContenido(c), { variante: "danger", foco: `eliminar-${c.id}`, etiqueta: `Eliminar ${c.id}` }),
        ) },
      ],
    }),
  );
}

const ORIGEN = { local: "Almacenamiento local del navegador", semillas: "Semillas JSON (data/)", respaldo: "Respaldo importado" };

async function importar(input) {
  const archivo = input.files?.[0];
  input.value = "";
  if (!archivo) return;
  let resultado;
  try {
    resultado = await leerArchivoRespaldo(archivo);
  } catch (error) {
    const detalles = error.detalles?.length ? ` Primeros problemas: ${error.detalles.slice(0, 3).join(", ")}` : "";
    showToast(`Respaldo rechazado: ${error.message}${detalles}`, "error");
    announce(`Respaldo rechazado: ${error.message}`);
    return;
  }
  const r = resultado.casa.resumen();
  const ok = await confirmar({
    titulo: "¿Reemplazar los datos actuales?",
    mensaje: `El respaldo «${archivo.name}»${resultado.guardadoEn ? ` (${formatoFechaHora(resultado.guardadoEn)})` : ""} es válido: ${plural(r.prendasTotales, "prenda", "prendas")}, ${plural(r.colecciones, "colección", "colecciones")}, ${plural(r.clientes, "cliente", "clientes")}, ${plural(r.citas, "cita", "citas")}, ${plural(r.cotizaciones, "cotización", "cotizaciones")} y ${plural(r.encargos, "encargo", "encargos")}. Los datos actuales se sustituirán.`,
    aceptar: "Importar respaldo",
  });
  if (!ok) return;
  const guardado = reemplazarCasa(resultado.casa);
  showToast(guardado.ok ? "Respaldo importado y guardado." : `Respaldo importado, pero no se pudo guardar: ${guardado.error}`, guardado.ok ? "success" : "error");
}

async function restablecer(botonNodo) {
  const ok = await confirmar({ titulo: "¿Restablecer los datos de ejemplo?", mensaje: "Se perderán todos los cambios guardados en este navegador (prendas, clientes, favoritos, citas…). Exporta un respaldo antes si quieres conservarlos.", aceptar: "Restablecer" });
  if (!ok) return;
  botonNodo.disabled = true;
  try {
    await cargarCasa({ forzarSemillas: true });
    showToast("Datos de ejemplo restablecidos.", "success");
  } catch (error) {
    showToast(`No se pudo restablecer: ${error.message}`, "error");
  } finally {
    if (botonNodo.isConnected) botonNodo.disabled = false;
  }
}

export function seccionDatos(panel) {
  const casa = getCasa();
  const r = casa.resumen();
  const estado = estadoDatos.guardado === "guardado" ? "Guardado" : estadoDatos.guardado === "error" ? `Sin guardar, ${estadoDatos.error}` : "Pendiente";
  const inputArchivo = el("input", { className: "visually-hidden", attrs: { type: "file", accept: ".json,application/json", id: "importFile" } });
  inputArchivo.addEventListener("change", () => importar(inputArchivo));
  const filas = [
    ["Origen", ORIGEN[estadoDatos.fuente] ?? "—"],
    ["Estado", estado],
    ["Último guardado", estadoDatos.guardadoEn ? formatoFechaHora(estadoDatos.guardadoEn) : "—"],
    ["Versión de datos", `v${estadoDatos.version}`],
    ["Registros", [plural(r.prendasTotales, "prenda", "prendas"), plural(r.colecciones, "colección", "colecciones"), plural(r.clientes, "cliente", "clientes"), plural(r.citas, "cita", "citas"), plural(r.cotizaciones, "cotización", "cotizaciones"), plural(r.encargos, "encargo", "encargos"), plural(r.tecnicas + r.eventos + r.articulos, "contenido", "contenidos")].join(", ")],
  ];
  const botonReset = boton("Restablecer datos de ejemplo", () => restablecer(botonReset), { variante: "danger", foco: "restablecer" });
  botonReset.id = "resetSeeds";
  panel.replaceChildren(
    encabezado("Datos y respaldo", "Exporta un respaldo JSON, impórtalo (se valida por completo antes de reemplazar nada) o vuelve a las semillas."),
    el("dl", { className: "admin-data__list", attrs: { id: "dataStatus" } }, filas.map(([dt, dd]) => el("div", {}, [el("dt", { text: dt }), el("dd", { text: dd })]))),
    el("div", { className: "admin-data__actions" }, [
      boton("Exportar respaldo JSON", () => {
        const nombre = exportarRespaldo(getCasa());
        showToast(`Respaldo descargado: ${nombre}`, "success");
      }, { variante: "primary", foco: "exportar" }),
      el("label", { className: "admin-action", text: "Importar respaldo…", attrs: { for: "importFile", tabindex: "0", role: "button" },
        on: { keydown: (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); inputArchivo.click(); } } } }),
      inputArchivo,
      botonReset,
    ]),
    bloqueServicios(),
  );
}
