import { local } from "../core/storage.js";

const CLAVE_SIMULACION = "maison:simularFallo";

export class ErrorServicio extends Error {
  constructor(tipo, mensaje, { estado = null, causa = null } = {}) {
    super(mensaje);
    this.name = "ErrorServicio";
    this.tipo = tipo;
    this.estado = estado;
    this.causa = causa;
  }

  get transitorio() {
    return this.tipo === "tiempo" || this.tipo === "red" || (this.tipo === "http" && (this.estado >= 500 || this.estado === 429));
  }
}

export function serviciosSimulados() {
  try { const lista = JSON.parse(local.get(CLAVE_SIMULACION) ?? "[]"); return Array.isArray(lista) ? lista : []; } catch { return []; }
}
export function simularFallo(servicio, activo) {
  const lista = new Set(serviciosSimulados());
  if (activo) lista.add(servicio); else lista.delete(servicio);
  local.set(CLAVE_SIMULACION, JSON.stringify([...lista]));
}

const esperar = (ms, signal) => new Promise((resolve, reject) => {
  const id = setTimeout(resolve, ms);
  signal?.addEventListener("abort", () => { clearTimeout(id); reject(signal.reason); }, { once: true });
});

async function intento(url, { timeout, signal }) {
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(new ErrorServicio("tiempo", `El servicio no respondió en ${timeout / 1000} s.`)), timeout);
  const alCancelar = () => controlador.abort(signal.reason);
  signal?.addEventListener("abort", alCancelar, { once: true });
  try {
    let respuesta;
    try {
      respuesta = await fetch(url, { signal: controlador.signal, headers: { Accept: "application/json" } });
    } catch (error) {
      if (controlador.signal.reason instanceof ErrorServicio) throw controlador.signal.reason;
      if (signal?.aborted) throw error;
      throw new ErrorServicio("red", "No se pudo contactar al servicio.", { causa: error });
    }
    if (!respuesta.ok) throw new ErrorServicio("http", `El servicio respondió con el código ${respuesta.status}.`, { estado: respuesta.status });
    const tipo = respuesta.headers.get("content-type") ?? "";
    if (!tipo.includes("json")) throw new ErrorServicio("formato", "El servicio no devolvió JSON.");
    try {
      return await respuesta.json();
    } catch (error) {
      throw new ErrorServicio("formato", "El servicio devolvió JSON dañado.", { causa: error });
    }
  } finally {
    clearTimeout(temporizador);
    signal?.removeEventListener("abort", alCancelar);
  }
}

export async function obtenerJSON(url, { servicio, validar = (json) => json, timeout = 8000, reintentos = 2, signal } = {}) {
  if (serviciosSimulados().includes(servicio)) {
    await esperar(400, signal);
    throw new ErrorServicio("simulado", "Servicio no disponible (simulación activada en Backstage).");
  }
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new ErrorServicio("sin-conexion", "Sin conexión a internet.");
  }
  let ultimoError;
  for (let numero = 0; numero <= reintentos; numero += 1) {
    try {
      const json = await intento(url, { timeout, signal });
      try {
        return validar(json);
      } catch (error) {
        throw new ErrorServicio("formato", `Respuesta con estructura inesperada: ${error.message}`, { causa: error });
      }
    } catch (error) {
      if (signal?.aborted) throw error;
      ultimoError = error instanceof ErrorServicio ? error : new ErrorServicio("red", error.message, { causa: error });
      if (!ultimoError.transitorio || numero === reintentos) break;
      await esperar(500 * 2 ** numero, signal);
    }
  }
  throw ultimoError;
}
