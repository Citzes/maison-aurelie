import { el } from "./dom.js";
import { loadImage } from "./images.js";
import { resizeImage } from "../data/site-images.js";
import { prendasConEscena, fotoCarrusel } from "../data/fotos-prendas.js";

export const CIRCULOS = [
  { x: 50, y: 11, d: 62 },
  { x: 71, y: 19, d: 86 },
  { x: 86, y: 41, d: 56 },
  { x: 81, y: 69, d: 98 },
  { x: 62, y: 87, d: 58 },
  { x: 37, y: 85, d: 90 },
  { x: 17, y: 68, d: 54 },
  { x: 13, y: 39, d: 104 },
  { x: 29, y: 17, d: 70 },
];

const circulo = (prenda, lugar, indice) => {
  const img = el("img", { attrs: { alt: "", decoding: "async" } });
  loadImage(img, resizeImage(fotoCarrusel(prenda), 240));
  const nodo = el("div", { className: "tunel__circulo" }, [img]);
  nodo.style.setProperty("--x", `${lugar.x}%`);
  nodo.style.setProperty("--y", `${lugar.y}%`);
  nodo.style.setProperty("--d", `${lugar.d}px`);

  const lado = indice % 2 ? 1 : -1;
  nodo.style.setProperty("--dx", `${lado * (10 + ((indice * 5) % 4) * 2.5)}px`);
  nodo.style.setProperty("--dy", `${14 + (indice % 3) * 5}px`);
  nodo.style.setProperty("--dur", `${7 + (indice % 4) * 1.1}s`);
  nodo.style.setProperty("--retraso", `${-indice * 1.7}s`);
  nodo.style.setProperty("--i", String(indice));
  return nodo;
};

export function crearTunel(prendas, texto) {
  const conFoto = prendasConEscena(prendas);
  const circulos = conFoto.length ? CIRCULOS.map((lugar, i) => circulo(conFoto[i % conFoto.length], lugar, i)) : [];
  const tunel = el("div", { className: "tunel" }, [
    el("div", { className: "tunel__caja", attrs: { "aria-hidden": "true" } }, circulos),
    el("p", { className: "tunel__texto", text: texto }),
  ]);
  if (circulos.length) magnetismo(tunel, circulos);
  return tunel;
}

export const IMAN = { alcance: 2.4, fuerza: 0.42, maximo: 34, suavidad: 0.14 };

export function atraccion(dx, dy, radio) {
  const distancia = Math.hypot(dx, dy), alcance = radio * IMAN.alcance + 60;
  if (distancia >= alcance) return { x: 0, y: 0, cerca: 0 };
  const t = 1 - distancia / alcance, cerca = t * t * (3 - 2 * t);
  const largo = distancia * IMAN.fuerza * cerca, tope = largo > IMAN.maximo ? IMAN.maximo / largo : 1;
  return { x: dx * IMAN.fuerza * cerca * tope, y: dy * IMAN.fuerza * cerca * tope, cerca };
}

function magnetismo(tunel, circulos) {
  if (!window.matchMedia?.("(hover: hover) and (pointer: fine)").matches) return;
  const estado = circulos.map((nodo) => ({ nodo, img: nodo.firstElementChild, x: 0, y: 0, s: 1, meta: { x: 0, y: 0, s: 1 } }));
  let cuadro = 0;
  const animar = () => {
    let quietos = true;
    estado.forEach((c) => {
      c.x += (c.meta.x - c.x) * IMAN.suavidad;
      c.y += (c.meta.y - c.y) * IMAN.suavidad;
      c.s += (c.meta.s - c.s) * IMAN.suavidad;
      if (Math.abs(c.meta.x - c.x) > 0.05 || Math.abs(c.meta.y - c.y) > 0.05 || Math.abs(c.meta.s - c.s) > 0.001) quietos = false;
      c.nodo.style.transform = `translate(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px) scale(${c.s.toFixed(3)})`;
      if (c.img) c.img.style.transform = `translate(${(c.x * 0.28).toFixed(2)}px, ${(c.y * 0.28).toFixed(2)}px) scale(1.12)`;
    });
    cuadro = quietos ? 0 : requestAnimationFrame(animar);
  };
  const arrancar = () => { if (!cuadro) cuadro = requestAnimationFrame(animar); };
  tunel.addEventListener("pointermove", (evento) => {
    if (evento.pointerType !== "mouse" && evento.pointerType !== "pen") return;
    estado.forEach((c) => {

      const caja = c.nodo.getBoundingClientRect();
      const cx = caja.left + caja.width / 2 - c.x, cy = caja.top + caja.height / 2 - c.y;
      const { x, y, cerca } = atraccion(evento.clientX - cx, evento.clientY - cy, caja.width / 2 / c.s);
      c.meta = { x, y, s: 1 + 0.08 * cerca };
    });
    arrancar();
  });
  tunel.addEventListener("pointerleave", () => { estado.forEach((c) => { c.meta = { x: 0, y: 0, s: 1 }; }); arrancar(); });
}
