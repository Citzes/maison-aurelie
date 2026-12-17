import { local } from "../core/storage.js";

const PREFIJO = "maison:cache:";

export function leerCache(servicio, vigenciaMs) {
  try {
    const entrada = JSON.parse(local.get(PREFIJO + servicio) ?? "null");
    if (!entrada || entrada.version !== 1 || typeof entrada.guardadoEn !== "string" || !("datos" in entrada)) return null;
    const edad = Date.now() - Date.parse(entrada.guardadoEn);
    if (Number.isNaN(edad)) return null;
    return { datos: entrada.datos, guardadoEn: entrada.guardadoEn, vigente: edad >= 0 && edad < vigenciaMs };
  } catch {
    return null;
  }
}

export function guardarCache(servicio, datos) {
  return local.set(PREFIJO + servicio, JSON.stringify({ version: 1, guardadoEn: new Date().toISOString(), datos }));
}

export function borrarCache(servicio) {
  local.remove(PREFIJO + servicio);
}
