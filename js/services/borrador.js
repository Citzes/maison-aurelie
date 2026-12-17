import { ID_DIVISIONES } from "../model/prenda.js";

const CLAVE = "maison:borrador";
const VERSION = 1;

export function leerBorrador() {
  try {
    const paquete = JSON.parse(localStorage.getItem(CLAVE) ?? "null");
    const borrador = paquete?.version === VERSION ? paquete.borrador : null;
    if (!borrador || typeof borrador !== "object" || !ID_DIVISIONES.includes(borrador.division)) return null;
    return { borrador, guardadoEn: paquete.guardadoEn ?? null };
  } catch {
    return null;
  }
}

export function guardarBorrador(borrador) {
  const guardadoEn = new Date().toISOString();
  try {
    localStorage.setItem(CLAVE, JSON.stringify({ version: VERSION, guardadoEn, borrador }));
    return { ok: true, guardadoEn };
  } catch {
    return { ok: false };
  }
}

export function borrarBorrador() {
  try { localStorage.removeItem(CLAVE); } catch { }
}
