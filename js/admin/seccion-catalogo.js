import { getCasa } from "../core/store.js";
import { DIVISIONES, DISPONIBILIDADES, ETIQUETA_DISPONIBILIDAD, COLAS, VOLUMENES, LARGOS, etiquetaDivision } from "../model/prenda.js";
import { el } from "../ui/dom.js";
import { formatoMXN } from "../ui/formato.js";
import { abrirFormulario, confirmar } from "./dialogos.js";
import { ejecutar, guardarDesdeFormulario, boton, insignia, encabezado, barraFiltros, coincide, tabla, acciones } from "./comun.js";

const OPCIONES_DIVISION = DIVISIONES.map((division) => [division.id, division.etiqueta]);
const es = (division) => (valores) => valores.division === division;

function camposPrenda(casa, edicion) {
  return [
    { name: "division", label: "División", type: "select", options: OPCIONES_DIVISION, required: true, disabled: edicion, recarga: true,
      help: edicion ? "La división no cambia: define el tipo de vestido y el prefijo del código." : "Define el tipo de vestido y sus atributos propios.",
      alCambiar: (nuevos, previos) => ({
        ...nuevos,

        codigo: casa.siguienteCodigoPrenda(nuevos.division),
        coleccionId: previos.division === nuevos.division ? nuevos.coleccionId : "",
        complementosCompatibles: previos.division === nuevos.division ? nuevos.complementosCompatibles : [],
        detallesIncluidos: previos.division === nuevos.division ? nuevos.detallesIncluidos : [],
      }) },
    { name: "codigo", label: "Código", required: true, readonly: edicion, maxlength: 7, help: "Único. Formato NOV-00, XV-00 o GAL-00." },
    { name: "nombre", label: "Nombre", required: true, maxlength: 60 },
    { name: "coleccionId", label: "Colección", type: "select", required: true, placeholder: "Elige una colección",
      options: (valores) => casa.coleccionesDe(valores.division).map((coleccion) => [coleccion.id, `${coleccion.nombre}${coleccion.activa ? "" : " (inactiva)"}`]) },
    { name: "precio", label: "Precio (MXN)", type: "number", min: 1, max: 2000000, step: 100, required: true },
    { name: "disponibilidad", label: "Disponibilidad", type: "select", options: DISPONIBILIDADES.map((id) => [id, ETIQUETA_DISPONIBILIDAD[id]]) },
    { name: "silueta", label: "Silueta", required: true, maxlength: 40 },
    { name: "material", label: "Material", required: true, maxlength: 60 },
    { name: "color", label: "Color", required: true, maxlength: 40 },
    { name: "cola", label: "Cola", type: "select", options: COLAS.map((cola) => [cola, cola]), showIf: es("novias") },
    { name: "veloIncluido", label: "Velo incluido", type: "checkbox", showIf: es("novias") },
    { name: "volumen", label: "Volumen", type: "select", options: VOLUMENES.map((v) => [v, v]), showIf: es("quinceaneras") },
    { name: "capasCrinolina", label: "Capas de crinolina", type: "number", min: 0, max: 8, step: 1, showIf: es("quinceaneras") },
    { name: "faldaDesmontable", label: "Falda desmontable", type: "checkbox", showIf: es("quinceaneras") },
    { name: "largo", label: "Largo", type: "select", options: LARGOS.map((l) => [l, l]), showIf: es("alta-costura") },
    { name: "escote", label: "Escote", maxlength: 40, showIf: es("alta-costura") },
    { name: "ocasion", label: "Ocasión", maxlength: 40, showIf: es("alta-costura") },
    { name: "descripcion", label: "Descripción", type: "textarea", required: true, maxlength: 600, wide: true },
    { name: "imagenes", label: "Imágenes (una URL por línea)", type: "lines", rows: 3, wide: true, help: "La primera es la principal; la ficha muestra al menos dos." },
    { name: "complementosCompatibles", label: "Complementos compatibles", type: "checks", wide: true, vacio: "Elige primero una división.",
      options: (valores) => casa.complementos.filter((c) => c.esCompatibleCon(valores.division)).map((c) => [c.id, `${c.nombre}, ${formatoMXN(c.precio)}`]) },
    { name: "detallesIncluidos", label: "Detalles incluidos en el precio", type: "checks", wide: true, vacio: "Elige primero una división.",
      help: "No se cobran otra vez al personalizar esta prenda en el configurador.",
      options: (valores) => casa.complementos.filter((c) => c.esCompatibleCon(valores.division)).map((c) => [c.id, c.nombre]) },
    { name: "activa", label: "Visible en el catálogo público", type: "checkbox" },
    { name: "destacada", label: "Destacada en inicio", type: "checkbox" },
  ];
}

const PLANTILLA_PRENDA = { disponibilidad: "disponible", activa: true, destacada: false, imagenes: [], complementosCompatibles: [], detallesIncluidos: [],
  cola: COLAS[1], veloIncluido: false, volumen: VOLUMENES[1], capasCrinolina: 2, faldaDesmontable: false, largo: "Largo", escote: "", ocasion: "" };

function formularioPrenda(prenda = null) {
  const casa = getCasa();
  const edicion = Boolean(prenda);
  const valores = edicion
    ? { ...PLANTILLA_PRENDA, ...prenda.toJSON() }
    : { ...PLANTILLA_PRENDA, division: "novias", codigo: casa.siguienteCodigoPrenda("novias") };
  abrirFormulario({
    titulo: edicion ? `Editar ${prenda.codigo}, ${prenda.nombre}` : "Nueva prenda",
    campos: camposPrenda(casa, edicion),
    valores,
    alGuardar: (datos) => guardarDesdeFormulario(
      (c) => c.guardarPrenda({ ...datos, codigo: datos.codigo.toUpperCase() }, { codigoOriginal: edicion ? prenda.codigo : null }),
      edicion ? `Prenda ${prenda.codigo} actualizada.` : `Prenda ${datos.codigo.toUpperCase()} creada.`,
    ),
  });
}

async function eliminarPrenda(prenda) {
  const usos = getCasa().referenciasDePrenda(prenda.codigo);
  if (usos.length) {

    ejecutar((c) => c.eliminarPrenda(prenda.codigo), "");
    return;
  }
  const ok = await confirmar({ titulo: `¿Eliminar ${prenda.codigo}?`, mensaje: `«${prenda.nombre}» se borrará de forma permanente y se quitará de los favoritos de los clientes. Si sólo quieres ocultarla, desactívala.`, aceptar: "Eliminar prenda" });
  if (ok) ejecutar((c) => c.eliminarPrenda(prenda.codigo), `Prenda ${prenda.codigo} eliminada.`);
}

const filtrosPrendas = { q: "", division: "", estado: "" };

export function seccionPrendas(panel, repintar) {
  const casa = getCasa();
  const filas = casa.todasLasPrendas()
    .filter((p) => !filtrosPrendas.division || p.division === filtrosPrendas.division)
    .filter((p) => !filtrosPrendas.estado || (filtrosPrendas.estado === "activas" ? p.activa : !p.activa))
    .filter((p) => coincide(filtrosPrendas.q, p.codigo, p.nombre, p.material, p.color, p.silueta))
    .sort((a, b) => a.codigo.localeCompare(b.codigo, "es", { numeric: true }));

  panel.replaceChildren(
    encabezado("Prendas", "Crear, editar, desactivar (oculta del catálogo sin romper cotizaciones) o eliminar si nada la usa.", [
      boton("Nueva prenda", () => formularioPrenda(), { variante: "primary", foco: "nueva-prenda" }),
    ]),
    barraFiltros(filtrosPrendas, [
      { name: "q", label: "Buscar", placeholder: "Código, nombre, material…" },
      { name: "division", label: "División", type: "select", options: [["", "Todas"], ...OPCIONES_DIVISION] },
      { name: "estado", label: "Estado", type: "select", options: [["", "Todas"], ["activas", "Activas"], ["inactivas", "Inactivas"]] },
    ], repintar),
    tabla({
      titulo: "Prendas",
      filas,
      columnas: [
        { titulo: "Código", valor: (p) => p.codigo },
        { titulo: "Nombre", valor: (p) => p.nombre },
        { titulo: "División", valor: (p) => p.etiquetaDivision },
        { titulo: "Colección", valor: (p) => casa.coleccionDe(p)?.nombre },
        { titulo: "Precio", valor: (p) => formatoMXN(p.precio), clase: "is-number" },
        { titulo: "Disponibilidad", valor: (p) => p.etiquetaDisponibilidad },
        { titulo: "Estado", valor: (p) => insignia(p.activa ? "Activa" : "Inactiva", p.activa ? "ok" : "muted") },
        { titulo: "Acciones", valor: (p) => acciones(
          boton("Editar", () => formularioPrenda(p), { foco: `editar-${p.codigo}`, etiqueta: `Editar ${p.codigo}` }),
          boton(p.activa ? "Desactivar" : "Activar", () => ejecutar((c) => c.cambiarActivacionPrenda(p.codigo, !p.activa), p.activa ? `${p.codigo} ya no aparece en el catálogo.` : `${p.codigo} vuelve al catálogo.`),
            { foco: `activar-${p.codigo}`, etiqueta: `${p.activa ? "Desactivar" : "Activar"} ${p.codigo}` }),
          boton("Eliminar", () => eliminarPrenda(p), { variante: "danger", foco: `eliminar-${p.codigo}`, etiqueta: `Eliminar ${p.codigo}` }),
        ) },
      ],
    }),
  );
}

function formularioColeccion(coleccion = null) {
  const edicion = Boolean(coleccion);
  abrirFormulario({
    titulo: edicion ? `Editar colección ${coleccion.nombre}` : "Nueva colección",
    campos: [
      { name: "id", label: "Identificador", required: true, readonly: edicion, maxlength: 20, help: "Único. Formato COL-DIV-NOMBRE, p. ej. COL-NOV-AUR." },
      { name: "nombre", label: "Nombre", required: true, maxlength: 60 },
      { name: "division", label: "División", type: "select", options: OPCIONES_DIVISION, help: "No cambia si la colección ya tiene prendas." },
      { name: "temporada", label: "Temporada", required: true, maxlength: 40 },
      { name: "descripcion", label: "Descripción", type: "textarea", required: true, maxlength: 400, wide: true },
      { name: "activa", label: "Activa", type: "checkbox", help: "Sólo se puede desactivar si no tiene prendas activas." },
    ],
    valores: edicion ? coleccion.toJSON() : { id: "COL-", division: "novias", activa: true },
    alGuardar: (datos) => guardarDesdeFormulario(
      (c) => c.guardarColeccion({ ...datos, id: datos.id.toUpperCase() }, { idOriginal: edicion ? coleccion.id : null }),
      edicion ? `Colección ${coleccion.nombre} actualizada.` : `Colección ${datos.nombre} creada.`,
    ),
  });
}

async function eliminarColeccion(coleccion) {
  if (getCasa().referenciasDeColeccion(coleccion.id).length) {
    ejecutar((c) => c.eliminarColeccion(coleccion.id), "");
    return;
  }
  const ok = await confirmar({ titulo: `¿Eliminar ${coleccion.nombre}?`, mensaje: "La colección no tiene prendas ni eventos asociados. Esta acción no se puede deshacer.", aceptar: "Eliminar colección" });
  if (ok) ejecutar((c) => c.eliminarColeccion(coleccion.id), `Colección ${coleccion.nombre} eliminada.`);
}

const filtrosColecciones = { q: "", division: "" };

export function seccionColecciones(panel, repintar) {
  const casa = getCasa();
  const filas = casa.colecciones
    .filter((c) => !filtrosColecciones.division || c.division === filtrosColecciones.division)
    .filter((c) => coincide(filtrosColecciones.q, c.id, c.nombre, c.temporada));
  panel.replaceChildren(
    encabezado("Colecciones", "Una colección inactiva no puede tener prendas activas; sólo se elimina si nada la usa.", [
      boton("Nueva colección", () => formularioColeccion(), { variante: "primary", foco: "nueva-coleccion" }),
    ]),
    barraFiltros(filtrosColecciones, [
      { name: "q", label: "Buscar", placeholder: "Nombre, temporada…" },
      { name: "division", label: "División", type: "select", options: [["", "Todas"], ...OPCIONES_DIVISION] },
    ], repintar),
    tabla({
      titulo: "Colecciones",
      filas,
      columnas: [
        { titulo: "Identificador", valor: (c) => c.id },
        { titulo: "Nombre", valor: (c) => c.nombre },
        { titulo: "División", valor: (c) => etiquetaDivision(c.division) },
        { titulo: "Temporada", valor: (c) => c.temporada },
        { titulo: "Prendas", valor: (c) => { const todas = casa.prendasDeColeccion(c.id); return `${todas.filter((p) => p.activa).length} activas / ${todas.length}`; } },
        { titulo: "Estado", valor: (c) => insignia(c.activa ? "Activa" : "Inactiva", c.activa ? "ok" : "muted") },
        { titulo: "Acciones", valor: (c) => acciones(
          boton("Editar", () => formularioColeccion(c), { foco: `editar-${c.id}`, etiqueta: `Editar ${c.nombre}` }),
          boton("Eliminar", () => eliminarColeccion(c), { variante: "danger", foco: `eliminar-${c.id}`, etiqueta: `Eliminar ${c.nombre}` }),
        ) },
      ],
    }),
    el("p", { className: "admin-section__text", text: `Complementos registrados: ${casa.complementos.map((c) => c.nombre).join(", ")}.` }),
  );
}
