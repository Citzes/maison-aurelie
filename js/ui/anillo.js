import { el } from "./dom.js";
import { loadImage } from "./images.js";
import { resizeImage } from "../data/site-images.js";
import { prendasConEscena, fotoCarrusel } from "../data/fotos-prendas.js";

const VELOCIDAD = 0.045;
const VISIBLE = 1.15;

export function crearAnillo(prendas) {
  const fotos = prendasConEscena(prendas).map(fotoCarrusel);
  const escena = el("div", { className: "anillo__escena" });
  const anillo = el("div", { className: "anillo", attrs: { "aria-hidden": "true" } }, [escena]);
  if (!fotos.length) return anillo;

  let piezas = [];
  let radio = 0, empuje = 0, paso = 0;
  let giro = 0, previo = 0, cuadro = 0, visible = false;

  function medir() {
    const ancho = anillo.clientWidth || window.innerWidth;
    const angosto = ancho < 720;
    const w = Math.round(angosto ? ancho * 0.36 : Math.min(ancho * 0.17, 260));
    const h = Math.round(w * 1.32);
    radio = ancho * (angosto ? 0.75 : 0.52);
    empuje = radio * 0.86;
    paso = (w + (angosto ? 8 : 12)) / radio;
    anillo.style.setProperty("--anillo-w", `${w}px`);
    anillo.style.setProperty("--anillo-h", `${h}px`);
    const perspectiva = Math.round(ancho * (angosto ? 0.7 : 0.55));
    anillo.style.setProperty("--anillo-p", `${perspectiva}px`);

    const escala = (a) => perspectiva / (perspectiva - (empuje - radio * Math.cos(a)));

    const medioCentro = (h * escala(0)) / 2;
    const alto = Math.round(medioCentro + (h * escala(Math.min(VISIBLE, 0.95))) / 2);
    const centroY = Math.round(alto - medioCentro);
    anillo.style.setProperty("--anillo-cy", `${centroY}px`);
    anillo.style.setProperty("--anillo-alto", `${alto}px`);
    const total = Math.ceil((Math.PI * 2) / paso);
    if (total !== piezas.length) {
      piezas = Array.from({ length: total }, (_, i) => {
        const img = el("img", { attrs: { alt: "", decoding: "async", loading: "lazy" } });
        loadImage(img, resizeImage(fotos[i % fotos.length], 420));
        return el("div", { className: "anillo__foto" }, [img]);
      });
      escena.replaceChildren(...piezas);
    }
    paso = (Math.PI * 2) / piezas.length;
    pintar();
  }

  function pintar() {
    piezas.forEach((pieza, i) => {

      let a = (i * paso + giro) % (Math.PI * 2);
      if (a > Math.PI) a -= Math.PI * 2;
      if (Math.abs(a) > VISIBLE) { pieza.style.visibility = "hidden"; return; }
      pieza.style.visibility = "visible";
      pieza.style.transform = `translateZ(${empuje}px) rotateY(${a}rad) translateZ(${-radio}px)`;
    });
  }

  function animar(t) {
    if (previo) giro = (giro + ((t - previo) / 1000) * VELOCIDAD) % (Math.PI * 2);
    previo = t;
    pintar();
    cuadro = visible ? requestAnimationFrame(animar) : 0;
  }

  new IntersectionObserver(([entrada]) => {
    visible = entrada.isIntersecting;
    if (visible && !cuadro) { previo = 0; cuadro = requestAnimationFrame(animar); }
  }).observe(anillo);
  new ResizeObserver(() => medir()).observe(anillo);
  requestAnimationFrame(medir);
  return anillo;
}
