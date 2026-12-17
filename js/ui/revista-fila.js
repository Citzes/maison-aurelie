import { Tecnica, Evento, Articulo } from "../model/editorial.js";
import { categoriaDe } from "../model/consulta-editorial.js";
import { el } from "./dom.js";
import { loadImage } from "./images.js";
import { resizeImage } from "../data/site-images.js";

const NOMBRES = { "savoir-faire": "Savoir-faire", runway: "Desfiles", journal: "Journal" };
const diaSemana = new Intl.DateTimeFormat("es-MX", { weekday: "short" });
const mesCorto = new Intl.DateTimeFormat("es-MX", { month: "short" });
const mesLargo = new Intl.DateTimeFormat("es-MX", { month: "long", year: "numeric" });
const limpiar = (texto) => texto.replace(".", "").toUpperCase();
const SVG = "http://www.w3.org/2000/svg";

function icono(d) {
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "revista-fila__icono");
  const path = document.createElementNS(SVG, "path");
  path.setAttribute("d", d);
  svg.append(path);
  return svg;
}
const PIN = "M8 14.5s4.5-4.2 4.5-7.8A4.5 4.5 0 0 0 3.5 6.7c0 3.6 4.5 7.8 4.5 7.8Zm0-6.3a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Z";
const RELOJ = "M8 14.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM8 4.5V8l2.4 1.6";
const PLUMA = "M3 13l1-3.5L10.5 3a1.4 1.4 0 0 1 2 2L6 11.5 3 13Zm6.2-8.7 2 2";

export function grupoDe(contenido) {
  if (contenido instanceof Tecnica) return `Dificultad ${contenido.dificultad.toLowerCase()}`;
  const texto = mesLargo.format(new Date(`${contenido.fecha}T00:00:00`));
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function columnaFecha(contenido) {
  if (contenido instanceof Tecnica) {
    return el("p", { className: "revista-fila__fecha" }, [
      el("span", { className: "revista-fila__dia-semana", text: "Horas" }),
      el("span", { className: "revista-fila__numero", text: String(contenido.horas) }),
      el("span", { className: "revista-fila__mes", text: "de taller" }),
    ]);
  }
  const fecha = new Date(`${contenido.fecha}T00:00:00`);
  return el("p", { className: "revista-fila__fecha" }, [
    el("span", { className: "revista-fila__dia-semana", text: limpiar(diaSemana.format(fecha)) }),
    el("span", { className: "revista-fila__numero", text: String(fecha.getDate()).padStart(2, "0") }),
    el("span", { className: "revista-fila__mes", text: `${limpiar(mesCorto.format(fecha))} ${fecha.getFullYear()}` }),
  ]);
}

function lineaDatos(contenido) {
  if (contenido instanceof Evento) return [icono(PIN), el("span", { text: contenido.lugar })];
  if (contenido instanceof Tecnica) return [icono(RELOJ), el("span", { text: `${contenido.horas} h de trabajo artesanal` })];
  return [icono(PLUMA), el("span", { text: `Por ${contenido.autor}` })];
}

function etiquetas(contenido) {
  const categoria = categoriaDe(contenido);
  const lista = [NOMBRES[categoria.id] ?? categoria.etiqueta];
  if (contenido instanceof Evento) lista.push(contenido.esFuturo() ? "Próximo" : "Realizado");
  if (contenido instanceof Tecnica) lista.push(`Dificultad ${contenido.dificultad.toLowerCase()}`);
  if (contenido instanceof Articulo) lista.push(...contenido.etiquetas.slice(0, 2));
  return el("ul", { className: "revista-fila__etiquetas", attrs: { "aria-label": "Etiquetas" } }, lista.map((texto) => el("li", { text: texto })));
}

export function createRevistaFila(contenido, prenda, foto = null) {
  const href = `#/editorial/${encodeURIComponent(contenido.id)}`;
  const img = el("img", { attrs: { alt: "", loading: "lazy", decoding: "async" } });
  if (foto) loadImage(img, foto);
  else if (prenda?.imagenPrincipal) loadImage(img, resizeImage(prenda.imagenPrincipal, 640));

  return el("article", { className: `revista-fila revista-fila--${categoriaDe(contenido).id}` }, [
    columnaFecha(contenido),
    el("div", { className: "revista-fila__foto" }, [img]),
    el("div", { className: "revista-fila__cuerpo" }, [
      el("h3", { className: "revista-fila__titulo" }, [
        el("a", { className: "revista-fila__enlace", text: contenido.titulo, attrs: { href } }),
      ]),
      el("p", { className: "revista-fila__datos" }, lineaDatos(contenido)),
      el("p", { className: "revista-fila__resumen", text: contenido.resumen }),
      etiquetas(contenido),
    ]),
    el("span", { className: "revista-fila__flecha", attrs: { "aria-hidden": "true" } }, [el("span", { text: "↗" })]),
  ]);
}
