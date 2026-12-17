import { getCasa, modificar } from "../core/store.js";
import { router } from "../core/router.js";
import { session } from "../core/storage.js";
import { showToast } from "./status.js";

const profileToggle = document.getElementById("profileToggle");
const profileBadge = document.getElementById("profileBadge");
const CLAVE_VOLVER = "maison:volver";

const selectedListeners = [];
export const onProfileSelected = (listener) => selectedListeners.push(listener);

export function generarCodigo() {
  const numero = crypto.getRandomValues(new Uint32Array(1))[0] % 1_000_000;
  return String(numero).padStart(6, "0");
}

export function iniciarSesion(clienteId, { crear = null } = {}) {
  const { resultado, guardado } = modificar((casa) => (crear ? casa.crearCuenta(crear) : (casa.seleccionarPerfil(clienteId), casa.perfilActivo)));
  showToast(guardado.ok ? `Hola, ${resultado.nombre.split(" ")[0]}` : "Sesión iniciada (no se pudo guardar en este navegador)", guardado.ok ? "success" : "error");
  selectedListeners.forEach((listener) => listener(resultado));
  const volver = session.get(CLAVE_VOLVER);
  session.remove(CLAVE_VOLVER);
  if (volver && volver !== router.ruta) router.navigate(volver);
  return resultado;
}

export function cerrarSesion() {
  modificar((casa) => casa.cerrarSesion());
  showToast("Sesión cerrada", "success");
}

export function setProfileOpen(isOpen) {
  if (!isOpen || getCasa()?.perfilActivo) return;
  if (!router.ruta.startsWith("#/mi-espacio")) session.set(CLAVE_VOLVER, router.ruta);
  router.navigate("#/mi-espacio");
}

export function renderProfiles() {
  const active = getCasa()?.perfilActivo;
  profileBadge.hidden = !active;
  profileBadge.textContent = active?.iniciales ?? "";
  profileToggle.setAttribute("aria-label", active ? `Mi cuenta: ${active.nombre}` : "Mi cuenta: iniciar sesión");
}

export function initProfile() {

  profileToggle.addEventListener("click", () => session.remove(CLAVE_VOLVER));
}
