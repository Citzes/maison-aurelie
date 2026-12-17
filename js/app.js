import { router } from "./core/router.js";
import { session } from "./core/storage.js";
import { cargarCasa, alCambiar } from "./core/store.js";
import { loadSiteImages } from "./ui/images.js";
import { observeReveal } from "./ui/reveal.js";
import { initScrollFx } from "./ui/scroll-fx.js";
import { announce, showToast } from "./ui/status.js";
import { initNav, markActiveLinks, setMenuOpen } from "./ui/menu.js";
import { initSearch, setSearchOpen, onSearchOpen } from "./ui/search.js";
import { initProfile, renderProfiles } from "./ui/profile.js";
import { initMoneda, alCambiarMoneda, actualizarPrecios } from "./ui/moneda.js";
import { playIntro } from "./ui/intro.js";
import { conCortina } from "./ui/cortina.js";
import { initFavorites } from "./ui/favoritos.js";
import { inicioView } from "./views/inicio.js";
import { catalogoView, fichaView } from "./views/catalogo.js";
import { coleccionesView, coleccionView } from "./views/colecciones.js";
import { configuratorView } from "./views/a-medida.js";
import { advisorView } from "./views/asesor.js";
import { editorialView, articleView } from "./views/editorial.js";
import { maisonView } from "./views/maison.js";
import { appointmentView } from "./views/citas.js";
import { accountView } from "./views/mi-espacio.js";
import { backstageView } from "./views/backstage.js";

const SITE_NAME = "Maison Aurélie";
const VISTAS_CON_MONEDA = new Set(["a-medida", "asesor", "citas", "mi-espacio", "backstage"]);
const SCROLL_KEY = "maison:scroll";

router
  .add("/", "inicio")
  .add("/colecciones", "colecciones")
  .add("/colecciones/:id", "coleccion")
  .add("/catalogo", "catalogo")
  .add("/catalogo/:code", "ficha")
  .add("/a-medida", "a-medida")
  .add("/asesor", "asesor")
  .add("/editorial", "editorial")
  .add("/editorial/:id", "articulo")
  .add("/maison", "maison")
  .add("/citas", "citas")
  .add("/mi-espacio", "mi-espacio")
  .add("/backstage", "backstage");

const views = Object.fromEntries([inicioView, coleccionesView, coleccionView, catalogoView, fichaView, configuratorView, advisorView, editorialView, articleView, maisonView, appointmentView, accountView, backstageView].map((view) => [view.name, view]));
const viewElements = [...document.querySelectorAll("[data-view]")];

const scrollPositions = new Map();
let navigatedByLink = false;
let isFirstRender = true;

document.addEventListener("click", (event) => {

  const enlace = event.target.closest('a[href^="#/"]');
  if (enlace && !enlace.hasAttribute("data-conserva-scroll")) navigatedByLink = true;
});
window.addEventListener("pagehide", () => {
  session.set(SCROLL_KEY, JSON.stringify({ hash: router.ruta, y: Math.round(window.scrollY) }));
});

function initialScrollPosition() {
  const navigation = performance.getEntriesByType("navigation")[0];
  if (navigation?.type !== "reload" && navigation?.type !== "back_forward") return 0;
  try {
    const saved = JSON.parse(session.get(SCROLL_KEY) ?? "null");
    return saved && saved.hash === (history.state?.ruta ?? "#/") ? saved.y : 0;
  } catch {
    return 0;
  }
}

function showView(route, previous) {
  if (previous) scrollPositions.set(previous.hash, window.scrollY);
  if (route.name === "no-encontrada") {
    showToast("Esa página no existe; te llevamos al inicio.", "error");
    router.navigate("#/");
    return;
  }

  const view = views[route.name];
  if (previous && previous.name !== route.name) views[previous.name]?.leave?.();
  viewElements.forEach((element) => { element.hidden = element.dataset.view !== route.name; });
  document.body.dataset.area = view.area ?? "public";

  view.render?.(route);
  document.title = `${view.title(route)} · ${SITE_NAME}`;
  markActiveLinks(route);
  setMenuOpen(false);
  setSearchOpen(false);

  const targetY = isFirstRender ? initialScrollPosition() : navigatedByLink ? 0 : scrollPositions.get(route.hash) ?? 0;
  window.scrollTo({ top: targetY, behavior: "instant" });

  if (targetY === 0) view.alMostrar?.(route);
  navigatedByLink = false;
  observeReveal(document.querySelector(`[data-view="${route.name}"]`));

  if (!isFirstRender) {

    document.querySelector(`[data-view="${route.name}"] [data-view-heading]`)?.focus({ preventScroll: true });
    announce(`Vista: ${view.title(route)}`);
  }
  isFirstRender = false;
}

const loadState = document.getElementById("loadState");
const loadStateText = document.getElementById("loadStateText");
const loadRetry = document.getElementById("loadRetry");
let routerStarted = false;

function setLoadState(state, message = "") {
  loadState.dataset.state = state;
  loadState.hidden = state === "ready";
  loadStateText.textContent = message;
  loadRetry.hidden = state !== "error";
}

async function loadData() {
  setLoadState("loading", "Preparando el atelier…");
  loadRetry.disabled = true;
  try {
    const { avisos } = await cargarCasa();
    setLoadState("ready");
    avisos.forEach((aviso) => showToast(aviso, "error"));
    if (!routerStarted) { routerStarted = true; router.start(); }
  } catch (error) {
    console.error("No se pudieron cargar los datos:", error.detalles ?? error);
    setLoadState("error", `No pudimos cargar el catálogo. ${error.message} Revisa tu conexión e inténtalo de nuevo.`);
    viewElements.forEach((element) => { element.hidden = true; });
  } finally {
    loadRetry.disabled = false;
  }
}

function refreshCurrentView() {
  renderProfiles();
  const route = router.current;
  if (!routerStarted || !route || !views[route.name]) return;
  views[route.name].render?.(route);
  document.title = `${views[route.name].title(route)} · ${SITE_NAME}`;
}

function init() {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  initNav();
  initSearch();
  initProfile();
  initFavorites();
  initMoneda();
  onSearchOpen(() => setMenuOpen(false));
  document.getElementById("profileToggle").addEventListener("click", () => setSearchOpen(false));
  Object.values(views).forEach((view) => view.init?.());

  document.getElementById("skipLink").addEventListener("click", (event) => {
    event.preventDefault();
    (document.querySelector(".view:not([hidden]) [data-view-heading]") ?? document.getElementById("contenido")).focus();
  });

  loadSiteImages();
  initScrollFx();

  let mostrada = null;
  router.onChange((route) => {
    const cambiar = () => { const anterior = mostrada; mostrada = route; showView(route, anterior); };
    if (!mostrada || mostrada.name === route.name) { cambiar(); return; }
    setMenuOpen(false);
    setSearchOpen(false);
    conCortina(cambiar);
  });
  alCambiar(refreshCurrentView);

  alCambiarMoneda(() => {
    actualizarPrecios();
    if (VISTAS_CON_MONEDA.has(router.current?.name)) refreshCurrentView();
  });
  loadRetry.addEventListener("click", loadData);
  loadData();
  playIntro({ onStart: () => { if (routerStarted) window.scrollTo({ top: initialScrollPosition(), behavior: "instant" }); } });
}

init();
