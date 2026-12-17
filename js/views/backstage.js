import { getCasa } from "../core/store.js";
import { el } from "../ui/dom.js";
import { initDialogos } from "../admin/dialogos.js";
import { seccionResumen, seccionEditorial, seccionDatos } from "../admin/seccion-general.js";
import { seccionPrendas, seccionColecciones } from "../admin/seccion-catalogo.js";
import { seccionClientes, seccionCitas, seccionCotizaciones } from "../admin/seccion-personas.js";

const SECCIONES = [
  { id: "resumen", etiqueta: "Resumen", pintar: seccionResumen },
  { id: "prendas", etiqueta: "Prendas", pintar: seccionPrendas },
  { id: "colecciones", etiqueta: "Colecciones", pintar: seccionColecciones },
  { id: "clientes", etiqueta: "Clientes", pintar: seccionClientes },
  { id: "editorial", etiqueta: "Editorial", pintar: seccionEditorial },
  { id: "citas", etiqueta: "Citas", pintar: seccionCitas },
  { id: "cotizaciones", etiqueta: "Cotizaciones y encargos", pintar: seccionCotizaciones },
  { id: "datos", etiqueta: "Datos y respaldo", pintar: seccionDatos },
];

const tabs = document.getElementById("adminTabs");
const panel = document.getElementById("adminPanel");
let seccionActual = SECCIONES[0];
let ultimaSeccion = null;

const seccionDe = (route) => SECCIONES.find((seccion) => seccion.id === route.query.seccion) ?? SECCIONES[0];

function pintarSeccion() {
  if (!getCasa()) return;

  const enfocado = document.activeElement;
  const idEnfocado = panel.contains(enfocado) && enfocado.id ? enfocado.id : null;
  seccionActual.pintar(panel, pintarSeccion);
  if (idEnfocado) document.getElementById(idEnfocado)?.focus();
}

export const backstageView = {
  name: "backstage",
  area: "admin",
  title: (route) => `Backstage: ${seccionDe(route).etiqueta}`,

  init() {
    initDialogos();
    tabs.replaceChildren(...SECCIONES.map((seccion) => el("li", {}, [
      el("a", { className: "pestana admin-tab", text: seccion.etiqueta, attrs: { href: `#/backstage?seccion=${seccion.id}` }, dataset: { seccion: seccion.id } }),
    ])));
  },

  render(route) {
    seccionActual = seccionDe(route);
    tabs.querySelectorAll(".admin-tab").forEach((tab) => {
      if (tab.dataset.seccion === seccionActual.id) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });
    pintarSeccion();

    if (ultimaSeccion && ultimaSeccion !== seccionActual.id) {
      requestAnimationFrame(() => panel.querySelector("[data-panel-heading]")?.focus({ preventScroll: true }));
    }
    ultimaSeccion = seccionActual.id;
  },
};
