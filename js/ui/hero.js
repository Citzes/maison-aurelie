import { el } from "./dom.js";
import { loadImage } from "./images.js";
import { resizeImage } from "../data/site-images.js";
import { prendasConEscena, fotoCarrusel } from "../data/fotos-prendas.js";
import { empuje } from "./empuje.js";
import { alTerminarIntro } from "./intro.js";

const LUGARES_ESCRITORIO = [
  { x: 11, y: 25, r: -7, w: 1 },
  { x: 30, y: 17, r: 4, w: .8 },
  { x: 67, y: 19, r: 3, w: .9 },
  { x: 89, y: 26, r: 6, w: .95 },
  { x: 88, y: 69, r: -4, w: .88 },
  { x: 68, y: 82, r: 5, w: .8 },
  { x: 32, y: 82, r: -3, w: .84 },
  { x: 12, y: 70, r: 4, w: .94 },
];
const LUGARES_MOVIL = [
  { x: 17, y: 16, r: -6, w: 1 },
  { x: 50, y: 20, r: 3, w: .85 },
  { x: 83, y: 15, r: 6, w: 1 },
  { x: 17, y: 86, r: 5, w: .95 },
  { x: 50, y: 92, r: -3, w: .9 },
  { x: 83, y: 85, r: -5, w: 1 },
];
const RIGIDEZ = 0.12;
const AMORTIGUACION = 0.78;

let estado = null;

const esMovil = () => window.matchMedia("(max-width: 760px)").matches;

function elegirPrendas(casa, cantidad) {
  const usables = new Set(prendasConEscena(casa.prendasActivas()));
  const destacadas = casa.prendasDestacadas().filter((prenda) => usables.has(prenda));
  const resto = [...usables].filter((prenda) => !prenda.destacada);
  const porDivision = Map.groupBy ? Map.groupBy(resto, (prenda) => prenda.division) : resto.reduce((mapa, prenda) => mapa.set(prenda.division, [...(mapa.get(prenda.division) ?? []), prenda]), new Map());
  const colas = [...porDivision.values()];
  const alternadas = [];
  for (let i = 0; alternadas.length < resto.length; i++) colas.forEach((cola) => { if (cola[i]) alternadas.push(cola[i]); });
  return [...destacadas, ...alternadas].slice(0, cantidad);
}

function crearFoto(prenda, lugar, indice) {
  const imagen = el("img", { attrs: { alt: `Vestido ${prenda.nombre}`, loading: indice < 4 ? "eager" : "lazy", draggable: "false" } });
  loadImage(imagen, resizeImage(fotoCarrusel(prenda), 520));
  const item = el("li", { className: "polaroid" }, [
    el("a", { className: "polaroid__card", attrs: { href: `#/catalogo/${encodeURIComponent(prenda.codigo)}`, draggable: "false" } }, [
      el("span", { className: "polaroid__media media-frame" }, [imagen]),
      el("span", { className: "polaroid__caption", text: prenda.nombre }),
    ]),
  ]);
  item.style.left = `${lugar.x}%`;
  item.style.top = `${lugar.y}%`;
  item.style.setProperty("--r", `${lugar.r}deg`);
  item.style.setProperty("--w", String(lugar.w));
  item.style.setProperty("--i", String(indice));
  return item;
}

function medir() {
  const { hero, fotos } = estado;
  estado.cuadro = hero.getBoundingClientRect();
  fotos.forEach((foto) => {
    foto.centro = { x: (foto.lugar.x / 100) * estado.cuadro.width, y: (foto.lugar.y / 100) * estado.cuadro.height };
  });
}

function paso() {
  const { fotos, cursor } = estado;
  let enMovimiento = false;
  fotos.forEach((foto) => {
    const meta = empuje(foto.centro, cursor);
    foto.vx = (foto.vx + (meta.dx - foto.x) * RIGIDEZ) * AMORTIGUACION;
    foto.vy = (foto.vy + (meta.dy - foto.y) * RIGIDEZ) * AMORTIGUACION;
    foto.x += foto.vx;
    foto.y += foto.vy;
    if (Math.abs(foto.vx) > 0.02 || Math.abs(foto.vy) > 0.02 || Math.abs(meta.dx - foto.x) > 0.1 || Math.abs(meta.dy - foto.y) > 0.1) enMovimiento = true;
    foto.nodo.style.translate = `${foto.x.toFixed(2)}px ${foto.y.toFixed(2)}px`;
  });
  estado.raf = enMovimiento || cursor ? requestAnimationFrame(paso) : null;
}

function animar() {
  if (estado && estado.activo && !estado.raf) estado.raf = requestAnimationFrame(paso);
}

function alMover(event) {
  if (!estado) return;
  const cuadro = estado.hero.getBoundingClientRect();
  estado.cuadro = cuadro;
  estado.cursor = { x: event.clientX - cuadro.left, y: event.clientY - cuadro.top };
  animar();
}
function alSalir() {
  if (!estado) return;
  estado.cursor = null;
  animar();
}
function alRedimensionar() {
  if (!estado) return;
  pintar(estado.casa, estado.hero, estado.lista);
}

function pintar(casa, hero, lista) {
  const lugares = esMovil() ? LUGARES_MOVIL : LUGARES_ESCRITORIO;
  if (estado?.lugares === lugares && estado.casa === casa) { medir(); return; }
  const prendas = elegirPrendas(casa, lugares.length);
  const nodos = prendas.map((prenda, indice) => crearFoto(prenda, lugares[indice], indice));
  lista.replaceChildren(...nodos);
  const anterior = estado;
  estado = {
    ...anterior, casa, hero, lista, lugares, cursor: null, raf: anterior?.raf ?? null, activo: anterior?.activo ?? true,
    fotos: nodos.map((nodo, indice) => ({ nodo, lugar: lugares[indice], x: 0, y: 0, vx: 0, vy: 0, centro: { x: 0, y: 0 } })),
  };
  medir();

  alTerminarIntro(() => requestAnimationFrame(() => { hero.classList.add("is-in"); lista.classList.add("is-in"); }));
}

export function initHero(casa) {
  const hero = document.querySelector(".hero");
  const lista = document.getElementById("heroPhotos");
  const primeraVez = !estado;
  pintar(casa, hero, lista);
  if (!primeraVez) { estado.activo = true; return; }
  hero.addEventListener("pointermove", alMover);
  hero.addEventListener("pointerleave", alSalir);
  window.addEventListener("resize", alRedimensionar);

  estado.observador = new IntersectionObserver(([entrada]) => {
    estado.activo = entrada.isIntersecting;
    if (!estado.activo && estado.raf) { cancelAnimationFrame(estado.raf); estado.raf = null; }
  });
  estado.observador.observe(hero);
}

export function detenerHero() {
  if (!estado) return;
  if (estado.raf) cancelAnimationFrame(estado.raf);
  estado.raf = null;
  estado.cursor = null;
  estado.activo = false;
  estado.fotos.forEach((foto) => { foto.x = foto.y = foto.vx = foto.vy = 0; foto.nodo.style.translate = ""; });
}
