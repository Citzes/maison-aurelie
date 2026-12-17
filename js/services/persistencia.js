export const CLAVE_ESTADO = "maison:estado";
export const CLAVE_DANADO = "maison:estado:danado";
export const VERSION_ESTADO = 1;

export function leerEstado() {
  let crudo;
  try {
    crudo = localStorage.getItem(CLAVE_ESTADO);
  } catch {
    return { estado: "no-disponible" };
  }
  if (crudo === null) return { estado: "vacio" };

  let paquete;
  try {
    paquete = JSON.parse(crudo);
  } catch {
    return { estado: "corrupto", crudo };
  }
  if (!paquete || typeof paquete !== "object" || !paquete.datos || typeof paquete.datos !== "object") {
    return { estado: "corrupto", crudo };
  }
  if (paquete.version !== VERSION_ESTADO) return { estado: "incompatible", crudo, version: paquete.version };
  return { estado: "ok", datos: paquete.datos, guardadoEn: paquete.guardadoEn ?? null };
}

export function guardarEstado(casa) {
  const guardadoEn = new Date().toISOString();
  const paquete = { version: VERSION_ESTADO, guardadoEn, datos: casa.toJSON() };
  try {
    localStorage.setItem(CLAVE_ESTADO, JSON.stringify(paquete));
    return { ok: true, guardadoEn };
  } catch (error) {
    const sinEspacio = error?.name === "QuotaExceededError";
    return { ok: false, error: sinEspacio ? "El almacenamiento del navegador está lleno." : "El navegador no permite guardar datos." };
  }
}

export function apartarEstadoDanado(crudo) {
  try { localStorage.setItem(CLAVE_DANADO, String(crudo)); } catch { }
}

export function borrarEstado() {
  try { localStorage.removeItem(CLAVE_ESTADO); return true; } catch { return false; }
}
