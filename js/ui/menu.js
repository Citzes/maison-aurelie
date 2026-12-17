import { router } from "../core/router.js";

const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menuPanel");
const menuClose = document.getElementById("menuClose");
const DURACION = 1150;
let temporizador = null;

const estaAbierto = () => menu.classList.contains("is-open");

export function setMenuOpen(abrir) {
  if (abrir === estaAbierto()) return;
  clearTimeout(temporizador);
  menuToggle.setAttribute("aria-expanded", String(abrir));
  document.body.classList.toggle("menu-open", abrir);
  if (abrir) {
    menu.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add("is-open")));
    setTimeout(() => menu.querySelector("[data-menu-link]")?.focus({ preventScroll: true }), 450);
  } else {
    const teniaFoco = menu.contains(document.activeElement);
    menu.classList.remove("is-open");
    temporizador = setTimeout(() => { menu.hidden = true; }, DURACION);
    if (teniaFoco) menuToggle.focus({ preventScroll: true });
  }
}

function atraparFoco(event) {
  if (!estaAbierto()) return;
  if (event.key === "Escape") { setMenuOpen(false); menuToggle.focus({ preventScroll: true }); return; }
  if (event.key !== "Tab") return;
  const enfocables = [...menu.querySelectorAll(".menu__panel button, .menu__panel a[href]")];
  const primero = enfocables[0];
  const ultimo = enfocables[enfocables.length - 1];
  if (event.shiftKey && document.activeElement === primero) { event.preventDefault(); ultimo.focus(); }
  else if (!event.shiftKey && document.activeElement === ultimo) { event.preventDefault(); primero.focus(); }
}

function coincide(href, route) {
  const destino = router.parse(href);
  if (route.name === "ficha") return destino.name === "catalogo" && !destino.query.division;
  if (route.name === "coleccion") return destino.name === "colecciones";

  if (route.name === "editorial" || route.name === "articulo") return destino.name === "editorial";
  return destino.name === route.name
    && (destino.query.division ?? "") === (route.query.division ?? "")
    && (destino.query.categoria ?? "") === (route.query.categoria ?? "");
}

export function markActiveLinks(route) {
  menu.querySelectorAll("[data-menu-link]").forEach((enlace) => {
    if (coincide(enlace.getAttribute("href"), route)) enlace.setAttribute("aria-current", "page");
    else enlace.removeAttribute("aria-current");
  });
}

export function initNav() {

  menu.querySelectorAll(".menu__list li").forEach((item, indice) => item.style.setProperty("--i", String(indice)));
  menuToggle.addEventListener("click", () => setMenuOpen(!estaAbierto()));
  menuClose.addEventListener("click", () => setMenuOpen(false));
  menu.querySelector("[data-menu-close]").addEventListener("click", () => setMenuOpen(false));
  menu.querySelectorAll("a").forEach((enlace) => enlace.addEventListener("click", () => setMenuOpen(false)));
  document.addEventListener("keydown", atraparFoco);
}
