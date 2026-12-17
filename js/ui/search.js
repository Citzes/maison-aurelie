import { getCasa } from "../core/store.js";
import { router } from "../core/router.js";
import { resizeImage } from "../data/site-images.js";
import { ConsultaCatalogo } from "../model/consulta-catalogo.js";
import { el, plural } from "./dom.js";
import { loadImage } from "./images.js";
import { precio, datosPrecio } from "./moneda.js";

const searchToggle = document.getElementById("searchToggle");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const searchStatus = document.getElementById("searchStatus");
const searchClose = document.getElementById("searchClose");
const DURACION = 800;
let temporizador = null;

const openListeners = [];
export const onSearchOpen = (listener) => openListeners.push(listener);

export const buscarPrendas = (prendas, consulta) => new ConsultaCatalogo({ texto: consulta }).aplicar(prendas);

function createSearchResult(prenda) {
  const image = el("img", { attrs: { alt: "", loading: "lazy" } });
  loadImage(image, resizeImage(prenda.imagenPrincipal, 700));
  const link = el("a", { className: "search-result", attrs: { href: `#/catalogo/${encodeURIComponent(prenda.codigo)}` }, on: { click: () => setSearchOpen(false) } }, [
    el("span", { className: "search-result__thumb media-frame" }, [image]),
    el("span", { className: "search-result__name", text: prenda.nombre }),
    el("span", { className: "search-result__price", text: precio(prenda.precio), dataset: datosPrecio(prenda.precio) }),
  ]);
  return el("li", {}, [link]);
}

function renderSearchResults() {
  const casa = getCasa();
  if (!casa) {
    searchResults.replaceChildren();
    searchStatus.textContent = "Cargando el catálogo…";
    return;
  }
  const query = searchInput.value.trim();

  const matches = query ? buscarPrendas(casa.prendasActivas(), query) : casa.prendasDestacadas();
  searchResults.replaceChildren(...matches.map(createSearchResult));
  if (!query) searchStatus.textContent = "Destacados";
  else if (!matches.length) searchStatus.textContent = `Sin resultados para «${query}»`;
  else searchStatus.textContent = plural(matches.length, "diseño encontrado", "diseños encontrados");
}

const estaAbierto = () => !searchPanel.hidden && searchPanel.classList.contains("is-open");

export function setSearchOpen(isOpen) {
  clearTimeout(temporizador);
  if (isOpen) {
    openListeners.forEach((listener) => listener());
    renderSearchResults();
    searchPanel.hidden = false;
    searchToggle.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      searchPanel.classList.add("is-open");
      document.body.classList.add("search-open");
    }));
    setTimeout(() => searchInput.focus({ preventScroll: true }), 120);
  } else {
    if (searchPanel.hidden) return;
    searchPanel.classList.remove("is-open");
    document.body.classList.remove("search-open");
    searchToggle.setAttribute("aria-expanded", "false");
    temporizador = setTimeout(() => { if (!searchPanel.classList.contains("is-open")) searchPanel.hidden = true; }, DURACION);
  }
}

function atraparFoco(event) {
  if (searchPanel.hidden) return;
  if (event.key === "Escape") { setSearchOpen(false); searchToggle.focus(); return; }
  if (event.key !== "Tab") return;
  const enfocables = [...searchPanel.querySelectorAll("button, input, a[href]")];
  const primero = enfocables[0];
  const ultimo = enfocables[enfocables.length - 1];
  if (event.shiftKey && document.activeElement === primero) { event.preventDefault(); ultimo.focus(); }
  else if (!event.shiftKey && document.activeElement === ultimo) { event.preventDefault(); primero.focus(); }
}

export function initSearch() {
  searchToggle.addEventListener("click", () => setSearchOpen(!estaAbierto()));
  searchClose.addEventListener("click", () => { setSearchOpen(false); searchToggle.focus(); });
  searchInput.addEventListener("input", renderSearchResults);
  searchInput.addEventListener("keydown", (event) => {

    if (event.key !== "Enter" || !getCasa()) return;
    const first = buscarPrendas(getCasa().prendasActivas(), searchInput.value)[0];
    if (first) { setSearchOpen(false); router.navigate(`#/catalogo/${encodeURIComponent(first.codigo)}`); }
  });
  document.addEventListener("keydown", atraparFoco);
}
