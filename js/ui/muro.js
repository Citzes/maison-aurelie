import { el } from "./dom.js";
import { loadImage } from "./images.js";
import { resizeImage } from "../data/site-images.js";
import { vistasDe } from "../data/fotos-prendas.js";

const POR_COLUMNA = 8;
const COLUMNAS = 3;

export const VISTAS_MURO = ["frontal", "perfil", "3-4", "espalda"];

export function fotosDelMuro(prendas, cantidad = POR_COLUMNA * COLUMNAS) {
  const completas = prendas.filter((prenda) => VISTAS_MURO.every((vista) => vistasDe(prenda.codigo).includes(vista)));
  if (!completas.length) return [];
  return Array.from({ length: cantidad }, (_, lugar) => {
    const prenda = completas[lugar % completas.length];
    return `img/prendas/${prenda.codigo}/${VISTAS_MURO[lugar % VISTAS_MURO.length]}.jpg`;
  });
}

const foto = (url) => {
  const img = el("img", { attrs: { alt: "", decoding: "async" } });
  loadImage(img, resizeImage(url, 420));
  return el("div", { className: "muro__foto" }, [img]);
};

export function crearMuro(prendas) {
  const fotos = fotosDelMuro(prendas);
  if (!fotos.length) return [];
  return Array.from({ length: COLUMNAS }, (_, columna) => {

    const propias = Array.from({ length: POR_COLUMNA }, (_, i) => fotos[columna + i * COLUMNAS]);
    const pista = el("div", { className: "muro__pista" }, [...propias, ...propias].map(foto));
    return el("div", { className: `muro__columna${columna === 1 ? "" : " muro__columna--baja"}` }, [pista]);
  });
}

const UMBRAL = 110;
const DURACION = 700;

export function activarMuro(contenedor) {
  if (!contenedor || contenedor.dataset.muroActivo) return;
  contenedor.dataset.muroActivo = "1";
  const pistas = [...contenedor.querySelectorAll(".muro__pista")];

  const indices = pistas.map(() => POR_COLUMNA / 2);
  const paso = (pista) => {
    const [a, b] = pista.children;
    return b ? b.offsetTop - a.offsetTop : 0;
  };
  const colocar = (pista, i, animar) => {
    pista.style.transition = animar ? `transform ${DURACION}ms cubic-bezier(.7, 0, .25, 1)` : "none";
    pista.style.transform = `translateY(${-i * paso(pista)}px)`;
  };
  pistas.forEach((pista, n) => colocar(pista, indices[n], false));

  let ultimoY = window.scrollY;
  let acumulado = 0;
  let ocupado = false;
  let pendiente = 0;

  const avanzar = (sentido) => {
    ocupado = true;
    pistas.forEach((pista, n) => {
      const sube = !pista.parentElement.classList.contains("muro__columna--baja");
      let i = indices[n];
      i = ((i - 1) % POR_COLUMNA + POR_COLUMNA) % POR_COLUMNA + 1;
      colocar(pista, i, false);
      void pista.offsetHeight;
      i += sube ? sentido : -sentido;
      indices[n] = i;
      colocar(pista, i, true);
    });
    setTimeout(() => {
      ocupado = false;
      if (pendiente) { const s = pendiente; pendiente = 0; avanzar(s); }
    }, DURACION + 40);
  };

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    const delta = y - ultimoY;
    ultimoY = y;
    if (!contenedor.isConnected || !contenedor.offsetParent) return;
    if (Math.sign(delta) !== Math.sign(acumulado)) acumulado = 0;
    acumulado += delta;
    if (Math.abs(acumulado) < UMBRAL) return;
    const sentido = Math.sign(acumulado);
    acumulado = 0;
    if (ocupado) pendiente = sentido;
    else avanzar(sentido);
  }, { passive: true });

  window.addEventListener("resize", () => pistas.forEach((pista, n) => colocar(pista, indices[n], false)));
}
