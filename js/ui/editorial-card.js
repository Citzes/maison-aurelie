import { Tecnica, Evento, Articulo } from "../model/editorial.js";
import { categoriaDe } from "../model/consulta-editorial.js";
import { el } from "./dom.js";
import { formatoFecha } from "./formato.js";

const mesCorto = new Intl.DateTimeFormat("es-MX", { month: "short" });
const detalleHash = (contenido) => `#/editorial/${encodeURIComponent(contenido.id)}`;

export function editorialTags(contenido) {
  const categoria = categoriaDe(contenido);
  const NOMBRES = { runway: "Desfiles" };
  const items = [el("span", { className: `editorial-tag editorial-tag--${categoria.id}`, text: NOMBRES[categoria.id] ?? categoria.etiqueta })];
  if (contenido instanceof Evento) {
    const futuro = contenido.esFuturo();
    items.push(el("span", { className: `editorial-moment editorial-moment--${futuro ? "proximo" : "realizado"}`, text: futuro ? "Próximo" : "Realizado" }));
  }
  return el("p", { className: "editorial-tags" }, items);
}

export function editorialLine(contenido) {
  if (contenido instanceof Tecnica) return `${contenido.horas} h de trabajo, dificultad ${contenido.dificultad.toLowerCase()}`;
  if (contenido instanceof Evento) return `${formatoFecha(contenido.fecha)}, ${contenido.lugar}`;
  if (contenido instanceof Articulo) return `${formatoFecha(contenido.fecha)}, ${contenido.autor}`;
  return "";
}

function fechaEvento(evento) {
  const fecha = new Date(`${evento.fecha}T00:00:00`);
  return el("p", { className: "editorial-card__date", attrs: { "aria-hidden": "true" } }, [
    el("span", { text: String(fecha.getDate()) }),
    el("span", { text: mesCorto.format(fecha).replace(".", "") }),
    el("span", { text: String(fecha.getFullYear()) }),
  ]);
}

export function createEditorialCard(contenido, { nivel = "h3" } = {}) {
  const categoria = categoriaDe(contenido);
  return el("article", { className: `editorial-card editorial-card--${categoria.id}` }, [
    contenido instanceof Evento ? fechaEvento(contenido) : null,
    el("div", { className: "editorial-card__body" }, [
      editorialTags(contenido),
      el(nivel, { className: "editorial-card__title" }, [
        el("a", { text: contenido.titulo, attrs: { href: detalleHash(contenido) } }),
      ]),
      el("p", { className: "editorial-card__meta", text: editorialLine(contenido) }),
      el("p", { className: "editorial-card__summary", text: contenido.resumen }),
      contenido instanceof Articulo && contenido.etiquetas.length
        ? el("ul", { className: "editorial-card__keywords", attrs: { "aria-label": "Etiquetas" } }, contenido.etiquetas.map((etiqueta) => el("li", { text: etiqueta })))
        : null,
    ]),
  ]);
}
