import { ErrorValidacion } from "./validacion.js";
import { compararTexto } from "./texto.js";

function validarRegistro(pais) {
  if (!pais || typeof pais !== "object") return null;
  const codigo = String(pais.codigo ?? "").trim().toUpperCase();
  const nombre = String(pais.nombre ?? "").replace(/\s+/g, " ").trim();
  if (!/^[A-Z]{2}$/.test(codigo) || !nombre) return null;
  return Object.freeze({
    codigo,
    nombre,
    region: String(pais.region ?? "").replace(/\s+/g, " ").trim() || "Otras regiones",
    capital: String(pais.capital ?? "").trim(),
  });
}

function finalizar(lista, minimo) {
  const porCodigo = new Map();
  lista.map(validarRegistro).filter(Boolean).forEach((pais) => { if (!porCodigo.has(pais.codigo)) porCodigo.set(pais.codigo, pais); });
  const paises = [...porCodigo.values()].sort((a, b) => compararTexto(a.nombre, b.nombre));
  if (paises.length < minimo) throw new ErrorValidacion(`La lista de países es demasiado corta (${paises.length}).`);
  return paises;
}

export function normalizarPaisesBancoMundial(json) {
  if (!Array.isArray(json) || json.length < 2 || !Array.isArray(json[1])) {
    const mensaje = Array.isArray(json) && json[0]?.message ? json[0].message[0]?.value : null;
    throw new ErrorValidacion(mensaje ? `El servicio de países respondió: ${mensaje}` : "La respuesta de países no tiene la estructura esperada.");
  }
  const registros = json[1]
    .filter((fila) => fila && fila.region && fila.region.id !== "NA" && fila.iso2Code)
    .map((fila) => ({ codigo: fila.iso2Code, nombre: fila.name, region: fila.region.value, capital: fila.capitalCity }));
  return finalizar(registros, 150);
}

export function normalizarPaisesRespaldo(json) {
  if (!json || !Array.isArray(json.paises)) throw new ErrorValidacion("La lista local de países no tiene la estructura esperada.");
  return finalizar(json.paises, 5);
}

export const normalizarPaisesGuardados = (lista) => finalizar(Array.isArray(lista) ? lista : [], 5);
