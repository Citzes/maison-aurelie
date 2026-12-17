import { CasaDeModas } from "../model/casa-de-modas.js";
import { getCasa } from "../core/store.js";
import { etiquetaDivision } from "../model/prenda.js";
import { ETAPAS_ENCARGO } from "../model/encargo.js";
import { el } from "../ui/dom.js";
import { formatoMXN, formatoFecha, formatoFechaHora } from "../ui/formato.js";
import { abrirFormulario, confirmar } from "./dialogos.js";
import { ejecutar, guardarDesdeFormulario, boton, insignia, encabezado, barraFiltros, coincide, tabla, acciones } from "./comun.js";

function formularioCliente(cliente = null) {
  const edicion = Boolean(cliente);
  abrirFormulario({
    titulo: edicion ? `Editar ${cliente.nombre}` : "Nuevo cliente",
    campos: [
      { name: "nombre", label: "Nombre completo", required: true, maxlength: 80, autocomplete: "off" },
      { name: "correo", label: "Correo", type: "email", required: true, maxlength: 120, autocomplete: "off", help: "Único; no distingue mayúsculas." },
      { name: "telefono", label: "Teléfono", type: "tel", required: true, maxlength: 30, autocomplete: "off" },
      { name: "pais", label: "País (ISO, 2 letras)", required: true, maxlength: 2, help: "Por ejemplo MX, ES, CO." },
      { name: "perfil", label: "Nota de perfil", type: "textarea", maxlength: 200, wide: true, help: "Sólo personas adultas." },
    ],
    valores: edicion ? cliente.toJSON() : { pais: "MX" },
    alGuardar: (datos) => guardarDesdeFormulario(
      (c) => c.guardarCliente({ ...datos, pais: datos.pais.toUpperCase() }, { idOriginal: edicion ? cliente.id : null }),
      edicion ? `Cliente ${datos.nombre} actualizado.` : `Cliente ${datos.nombre} registrado.`,
    ),
  });
}

async function eliminarCliente(cliente) {
  if (getCasa().historialDeCliente(cliente.id).length) {
    ejecutar((c) => c.eliminarCliente(cliente.id), "");
    return;
  }
  const ok = await confirmar({ titulo: `¿Eliminar a ${cliente.nombre}?`, mensaje: "No tiene citas, cotizaciones ni encargos. Se borrarán su perfil y sus favoritos de forma permanente.", aceptar: "Eliminar cliente" });
  if (ok) ejecutar((c) => c.eliminarCliente(cliente.id), `Cliente ${cliente.nombre} eliminado.`);
}

const filtrosClientes = { q: "" };

export function seccionClientes(panel, repintar) {
  const casa = getCasa();
  const filas = casa.clientes.filter((c) => coincide(filtrosClientes.q, c.id, c.nombre, c.correo, c.telefono));
  panel.replaceChildren(
    encabezado("Clientes", "No se elimina un cliente con historial.", [
      boton("Nuevo cliente", () => formularioCliente(), { variante: "primary", foco: "nuevo-cliente" }),
    ]),
    barraFiltros(filtrosClientes, [{ name: "q", label: "Buscar", placeholder: "Nombre, correo, teléfono…" }], repintar),
    tabla({
      titulo: "Clientes",
      filas,
      columnas: [
        { titulo: "ID", valor: (c) => c.id },
        { titulo: "Nombre", valor: (c) => c.nombre },
        { titulo: "Correo", valor: (c) => c.correo },
        { titulo: "Teléfono", valor: (c) => c.telefono },
        { titulo: "Favoritos", valor: (c) => String(c.favoritos.length), clase: "is-number" },
        { titulo: "Historial", valor: (c) => `${casa.citasDe(c.id).length} citas, ${casa.cotizacionesDe(c.id).length} cot., ${casa.encargosDe(c.id).length} enc.` },
        { titulo: "Acciones", valor: (c) => acciones(
          boton("Editar", () => formularioCliente(c), { foco: `editar-${c.id}`, etiqueta: `Editar ${c.nombre}` }),
          boton("Eliminar", () => eliminarCliente(c), { variante: "danger", foco: `eliminar-${c.id}`, etiqueta: `Eliminar ${c.nombre}` }),
        ) },
      ],
    }),
  );
}

const ETIQUETA_ESTADO = { pendiente: "Pendiente", confirmada: "Confirmada", cancelada: "Cancelada", realizada: "Realizada" };
const TONO_ESTADO = { pendiente: "warn", confirmada: "ok", cancelada: "muted", realizada: "info" };
const ACCION_ESTADO = { confirmada: "Confirmar", cancelada: "Cancelar", realizada: "Marcar realizada" };

async function cambiarEstadoCita(cita, estado) {
  if (estado === "cancelada") {
    const ok = await confirmar({ titulo: `¿Cancelar la cita ${cita.id}?`, mensaje: "La cancelación libera el horario y queda en el historial. No se puede revertir.", aceptar: "Cancelar cita" });
    if (!ok) return;
  }
  ejecutar((c) => c.cambiarEstadoCita(cita.id, estado), `Cita ${cita.id}: ${ETIQUETA_ESTADO[estado].toLowerCase()}.`);
}

const filtrosCitas = { q: "", estado: "" };

export function seccionCitas(panel, repintar) {
  const casa = getCasa();
  const filas = casa.citas
    .filter((c) => !filtrosCitas.estado || c.estado === filtrosCitas.estado)
    .filter((c) => coincide(filtrosCitas.q, c.id, c.servicio, casa.cliente(c.clienteId)?.nombre ?? ""))
    .sort((a, b) => `${a.fecha}${a.hora}`.localeCompare(`${b.fecha}${b.hora}`));
  panel.replaceChildren(
    encabezado("Citas", "Horario de atención: lunes a sábado, 10:00–18:00, citas de 60 minutos. Una cita vencida no se confirma; sólo se marca realizada después de su inicio."),
    barraFiltros(filtrosCitas, [
      { name: "q", label: "Buscar", placeholder: "Cliente, servicio, ID…" },
      { name: "estado", label: "Estado", type: "select", options: [["", "Todos"], ...Object.entries(ETIQUETA_ESTADO)] },
    ], repintar),
    tabla({
      titulo: "Citas",
      filas,
      columnas: [
        { titulo: "ID", valor: (c) => c.id },
        { titulo: "Cliente", valor: (c) => casa.cliente(c.clienteId)?.nombre },
        { titulo: "Servicio", valor: (c) => `${c.servicio}, ${etiquetaDivision(c.division)}` },
        { titulo: "Fecha y hora", valor: (c) => `${formatoFecha(c.fecha)}, ${c.hora} h` },
        { titulo: "Referencia", valor: (c) => (c.referencia ? `${c.referencia.tipo === "prenda" ? "Diseño" : "Cotización"} ${c.referencia.id}` : "—") },
        { titulo: "Estado", valor: (c) => insignia(ETIQUETA_ESTADO[c.estado], TONO_ESTADO[c.estado]) },

        { titulo: "Acciones", valor: (c) => (c.accionesDisponibles().length
          ? acciones(...c.accionesDisponibles().map((estado) => boton(ACCION_ESTADO[estado], () => cambiarEstadoCita(c, estado), {
            variante: estado === "cancelada" ? "danger" : "", foco: `${estado}-${c.id}`, etiqueta: `${ACCION_ESTADO[estado]} ${c.id}`,
          })))
          : el("span", { className: "admin-muted", text: `Historial: ${c.historial.length} cambios` })) },
      ],
    }),
  );
}

async function eliminarCotizacion(cotizacion) {
  if (getCasa().referenciasDeCotizacion(cotizacion.id).length) {
    ejecutar((c) => c.eliminarCotizacion(cotizacion.id), "");
    return;
  }
  const ok = await confirmar({ titulo: `¿Eliminar ${cotizacion.id}?`, mensaje: "La cotización no tiene encargo ni citas asociadas. Se borrará de forma permanente.", aceptar: "Eliminar cotización" });
  if (ok) ejecutar((c) => c.eliminarCotizacion(cotizacion.id), `Cotización ${cotizacion.id} eliminada.`);
}

async function crearEncargo(cotizacion) {
  const semanas = CasaDeModas.SEMANAS_CONFECCION[cotizacion.configuracion.confeccion] ?? 12;
  const ok = await confirmar({ titulo: `¿Crear el encargo de ${cotizacion.id}?`, mensaje: `Se inicia la confección (${cotizacion.configuracion.confeccion.toLowerCase()}, unas ${semanas} semanas). Cada cotización admite un solo encargo.`, aceptar: "Crear encargo" });
  if (ok) ejecutar((c) => c.crearEncargo(cotizacion.id), `Encargo creado para ${cotizacion.id}.`);
}

async function avanzarEncargo(encargo) {
  const siguiente = ETAPAS_ENCARGO[encargo.etapasCompletadas];
  const ok = await confirmar({ titulo: `¿Completar «${siguiente}»?`, mensaje: `El encargo ${encargo.id} avanzará una etapa. Las etapas no se saltan ni retroceden${siguiente === "Entrega" ? "; la entrega es definitiva" : ""}.`, aceptar: "Completar etapa" });
  if (ok) ejecutar((c) => c.avanzarEncargo(encargo.id), `Encargo ${encargo.id}: «${siguiente}» completada.`);
}

function barraProgreso(encargo) {
  return el("div", { className: "admin-progress", attrs: { role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(encargo.progreso), "aria-label": `Progreso de ${encargo.id}` } }, [
    el("span", { className: "admin-progress__bar", attrs: { style: `width:${encargo.progreso}%` } }),
    el("span", { className: "admin-progress__text", text: `${encargo.progreso}%, ${encargo.etapaActual}` }),
  ]);
}

export function seccionCotizaciones(panel) {
  const casa = getCasa();
  panel.replaceChildren(
    encabezado("Cotizaciones y encargos", "Una cotización sólo se elimina si ningún encargo ni cita la usa. Los encargos avanzan etapa por etapa hasta la entrega."),
    el("h3", { className: "admin-subtitle", text: "Cotizaciones" }),
    tabla({
      titulo: "Cotizaciones",
      filas: casa.cotizaciones,
      vacio: "Aún no hay cotizaciones. Se generan desde el configurador.",
      columnas: [
        { titulo: "ID", valor: (c) => c.id },
        { titulo: "Cliente", valor: (c) => casa.cliente(c.clienteId)?.nombre },
        { titulo: "Fecha", valor: (c) => formatoFechaHora(c.fecha) },
        { titulo: "Base", valor: (c) => { const base = c.configuracion.prendaBase; return base ? `${base}${casa.prendaPublica(base) ? "" : " (inactiva)"}` : "Desde cero"; } },
        { titulo: "Total", valor: (c) => formatoMXN(c.total), clase: "is-number" },
        { titulo: "Encargo", valor: (c) => casa.encargoDeCotizacion(c.id)?.id ?? "—" },
        { titulo: "Acciones", valor: (c) => acciones(
          casa.encargoDeCotizacion(c.id) ? null : boton("Crear encargo", () => crearEncargo(c), { variante: "primary", foco: `encargo-${c.id}`, etiqueta: `Crear encargo de ${c.id}` }),
          boton("Eliminar", () => eliminarCotizacion(c), { variante: "danger", foco: `eliminar-${c.id}`, etiqueta: `Eliminar ${c.id}` }),
        ) },
      ],
    }),
    el("h3", { className: "admin-subtitle", text: "Encargos" }),
    tabla({
      titulo: "Encargos",
      filas: casa.encargos,
      vacio: "Aún no hay encargos.",
      columnas: [
        { titulo: "ID", valor: (e) => e.id },
        { titulo: "Cliente", valor: (e) => casa.cliente(e.clienteId)?.nombre },
        { titulo: "Cotización", valor: (e) => e.cotizacionId },
        { titulo: "Entrega estimada", valor: (e) => formatoFecha(e.fechaEstimada) },
        { titulo: "Progreso", valor: barraProgreso },
        { titulo: "Acciones", valor: (e) => (e.entregado
          ? insignia("Entregado", "ok")
          : acciones(boton("Avanzar etapa", () => avanzarEncargo(e), { foco: `avanzar-${e.id}`, etiqueta: `Avanzar etapa de ${e.id}` }))) },
      ],
    }),
  );
}
