const DURACION = 450;

export function crearPanelFlotante({ capa, panel, boton, alAbrir = () => {} }) {
  let temporizador = null;
  const estaAbierto = () => !capa.hidden && capa.classList.contains("is-open");

  function abrir() {
    clearTimeout(temporizador);
    alAbrir();
    capa.hidden = false;
    boton.setAttribute("aria-expanded", "true");
    document.body.classList.add("filtros-abiertos");
    requestAnimationFrame(() => requestAnimationFrame(() => capa.classList.add("is-open")));
    setTimeout(() => panel.querySelector("select, input, button")?.focus({ preventScroll: true }), 80);
  }

  function cerrar({ devolverFoco = true } = {}) {
    clearTimeout(temporizador);
    if (capa.hidden) return;
    capa.classList.remove("is-open");
    boton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("filtros-abiertos");
    if (devolverFoco && capa.contains(document.activeElement)) boton.focus({ preventScroll: true });
    temporizador = setTimeout(() => { if (!capa.classList.contains("is-open")) capa.hidden = true; }, DURACION);
  }

  function atraparFoco(event) {
    if (!estaAbierto()) return;
    if (event.key === "Escape") { cerrar(); return; }
    if (event.key !== "Tab") return;
    const enfocables = [...panel.querySelectorAll("button, input, select, a[href]")].filter((nodo) => !nodo.closest("[hidden]") && !nodo.disabled);
    const primero = enfocables[0];
    const ultimo = enfocables[enfocables.length - 1];
    if (event.shiftKey && document.activeElement === primero) { event.preventDefault(); ultimo.focus(); }
    else if (!event.shiftKey && document.activeElement === ultimo) { event.preventDefault(); primero.focus(); }
  }

  boton.addEventListener("click", () => (estaAbierto() ? cerrar() : abrir()));
  capa.querySelector("[data-cerrar]")?.addEventListener("click", () => cerrar());
  panel.querySelectorAll("[data-cerrar-panel]").forEach((nodo) => nodo.addEventListener("click", () => cerrar()));
  document.addEventListener("keydown", atraparFoco);
  return { abrir, cerrar, estaAbierto };
}
