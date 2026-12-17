import { getCasa, modificar } from "../core/store.js";
import { el } from "./dom.js";
import { showToast, announce } from "./status.js";
import { setProfileOpen, onProfileSelected } from "./profile.js";

let pendiente = null;

const HEART = "M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z";

function heartIcon() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", HEART);
  svg.append(path);
  return svg;
}

function syncButton(button) {
  const casa = getCasa();
  const codigo = button.dataset.favorito;
  const nombre = button.dataset.nombre;
  const activa = casa?.esFavorita(codigo) ?? false;
  button.setAttribute("aria-pressed", String(activa));
  button.setAttribute("aria-label", activa ? `Quitar ${nombre} de favoritos` : `Guardar ${nombre} en favoritos`);
  const label = button.querySelector(".favorite-button__text");
  if (label) label.textContent = activa ? "En tus favoritos" : "Guardar en favoritos";
}

export function syncFavoriteButtons(root = document) {
  root.querySelectorAll("[data-favorito]").forEach(syncButton);
}

export function createFavoriteButton(prenda, { variant = "icon" } = {}) {
  const button = el("button", {
    className: `favorite-button favorite-button--${variant}`,
    attrs: { type: "button" },
    dataset: { favorito: prenda.codigo, nombre: prenda.nombre },
    on: { click: (event) => { event.preventDefault(); toggleFavorite(prenda.codigo); } },
  }, [heartIcon(), variant === "full" ? el("span", { className: "favorite-button__text" }) : null]);
  syncButton(button);
  return button;
}

function guardarFavorito(codigo) {
  const casa = getCasa();
  const prenda = casa.prenda(codigo);
  const hadFocus = document.activeElement?.dataset?.favorito === codigo;
  try {
    const { resultado: agregada, guardado } = modificar((c) => c.alternarFavorito(codigo));
    const mensaje = agregada ? `«${prenda.nombre}» se guardó en favoritos.` : `«${prenda.nombre}» se quitó de favoritos.`;
    showToast(guardado.ok ? mensaje : `${mensaje} No se pudo guardar en este navegador.`, guardado.ok ? "success" : "error");
    announce(mensaje);
  } catch (error) {
    showToast(error.message, "error");
  }

  if (hadFocus && !document.activeElement?.dataset?.favorito) {
    document.querySelector(`.view:not([hidden]) [data-favorito="${CSS.escape(codigo)}"]`)?.focus();
  }
}

export function toggleFavorite(codigo) {
  if (!getCasa()?.perfilActivo) {
    pendiente = codigo;
    showToast("Inicia sesión para guardar tus favoritos.", "error");
    setProfileOpen(true);
    return;
  }
  guardarFavorito(codigo);
}

export function initFavorites() {

  onProfileSelected(() => {
    if (!pendiente) return;
    const codigo = pendiente;
    pendiente = null;
    if (!getCasa().esFavorita(codigo)) guardarFavorito(codigo);
  });
}
