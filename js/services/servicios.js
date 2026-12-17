import { obtenerJSON, serviciosSimulados } from "./http.js";
import { leerCache, guardarCache } from "./cache.js";
import { TablaDeTasas, MONEDAS, MONEDA_BASE } from "../model/divisas.js";
import { normalizarPaisesBancoMundial, normalizarPaisesRespaldo, normalizarPaisesGuardados } from "../model/paises.js";

const HORA = 60 * 60 * 1000;
const simbolos = MONEDAS.map((moneda) => moneda.codigo).filter((codigo) => codigo !== MONEDA_BASE).join(",");

export const SERVICIOS = Object.freeze({
  divisas: {
    id: "divisas",
    nombre: "Frankfurter: conversión de monedas",
    url: `https://api.frankfurter.dev/v1/latest?base=${MONEDA_BASE}&symbols=${simbolos}`,
    uso: "Precio de referencia en otra moneda (ficha y configurador).",
    vigencia: 6 * HORA,
  },
  paises: {
    id: "paises",
    nombre: "Banco Mundial: catálogo de países",
    url: "https://api.worldbank.org/v2/es/country?format=json&per_page=400",
    uso: "País de residencia en la solicitud de cita (y moneda sugerida).",
    vigencia: 7 * 24 * HORA,
  },
});

const estado = Object.fromEntries(Object.keys(SERVICIOS).map((id) => [id, { resultado: null, mensaje: "Sin consultar en esta sesión", origen: null, momento: null }]));
const oyentes = new Set();

function registrar(id, cambios) {
  Object.assign(estado[id], cambios, { momento: new Date().toISOString() });
  oyentes.forEach((oyente) => oyente(id));
}
export const estadoServicio = (id) => ({ ...estado[id] });
export function alCambiarServicio(oyente) { oyentes.add(oyente); return () => oyentes.delete(oyente); }

export const ORIGENES = Object.freeze({
  red: "Servicio en línea",
  cache: "Caché reciente",
  "cache-vencida": "Respaldo: última consulta guardada",
  "respaldo-local": "Respaldo: lista local",
});

const enCurso = new Map();

function consultar(id, { forzar, pedir, desdeCache, respaldo }) {
  const servicio = SERVICIOS[id];
  const cache = leerCache(id, servicio.vigencia);

  const usarCache = !forzar && cache?.vigente && !serviciosSimulados().includes(id);
  if (usarCache) {
    try {
      const datos = desdeCache(cache.datos);
      registrar(id, { resultado: "ok", mensaje: "Datos tomados de la caché", origen: "cache" });
      return Promise.resolve({ datos, origen: "cache", consultadoEn: cache.guardadoEn });
    } catch { }
  }
  if (enCurso.has(id)) return enCurso.get(id);

  const promesa = (async () => {
    try {
      const datos = await pedir();
      guardarCache(id, datos.toJSON ? datos.toJSON() : datos);
      registrar(id, { resultado: "ok", mensaje: "Respuesta válida", origen: "red" });
      return { datos, origen: "red", consultadoEn: new Date().toISOString() };
    } catch (error) {
      if (cache) {
        try {
          const datos = desdeCache(cache.datos);
          registrar(id, { resultado: "error", mensaje: `${error.message} Se usa la última consulta guardada.`, origen: "cache-vencida" });
          return { datos, origen: "cache-vencida", consultadoEn: cache.guardadoEn, error };
        } catch { }
      }
      if (respaldo) {
        try {
          const datos = await respaldo();
          registrar(id, { resultado: "error", mensaje: `${error.message} Se usa la lista local.`, origen: "respaldo-local" });
          return { datos, origen: "respaldo-local", consultadoEn: null, error };
        } catch { }
      }
      registrar(id, { resultado: "error", mensaje: error.message, origen: null });
      throw error;
    } finally {
      enCurso.delete(id);
    }
  })();
  enCurso.set(id, promesa);
  return promesa;
}

export function obtenerTasas({ forzar = false } = {}) {
  return consultar("divisas", {
    forzar,
    pedir: () => obtenerJSON(SERVICIOS.divisas.url, { servicio: "divisas", validar: TablaDeTasas.desdeFrankfurter }),
    desdeCache: (datos) => TablaDeTasas.fromJSON(datos),
  });
}

export function obtenerPaises({ forzar = false } = {}) {
  return consultar("paises", {
    forzar,
    pedir: () => obtenerJSON(SERVICIOS.paises.url, { servicio: "paises", validar: normalizarPaisesBancoMundial, timeout: 10000 }),
    desdeCache: normalizarPaisesGuardados,
    respaldo: async () => {
      const respuesta = await fetch("data/paises-respaldo.json", { cache: "no-cache" });
      if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
      return normalizarPaisesRespaldo(await respuesta.json());
    },
  });
}
