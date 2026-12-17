import { ErrorValidacion } from "./validacion.js";

export const MONEDA_BASE = "MXN";

export const MONEDAS = Object.freeze([
  { codigo: "MXN", nombre: "Peso mexicano" },
  { codigo: "USD", nombre: "Dólar estadounidense" },
  { codigo: "EUR", nombre: "Euro" },
  { codigo: "CAD", nombre: "Dólar canadiense" },
  { codigo: "GBP", nombre: "Libra esterlina" },
  { codigo: "BRL", nombre: "Real brasileño" },
  { codigo: "CHF", nombre: "Franco suizo" },
  { codigo: "JPY", nombre: "Yen japonés" },
]);

export const MONEDAS_TIENDA = Object.freeze(["MXN", "USD", "EUR"]);

export const esMonedaValida = (codigo) => MONEDAS.some((moneda) => moneda.codigo === codigo);

const EUROZONA = ["AT", "BE", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK"];
export function monedaParaPais(codigoPais) {
  const directas = { MX: "MXN", US: "USD", CA: "CAD", GB: "GBP", BR: "BRL", CH: "CHF", JP: "JPY" };
  if (directas[codigoPais]) return directas[codigoPais];
  return EUROZONA.includes(codigoPais) ? "EUR" : null;
}

export class TablaDeTasas {
  #fecha; #tasas; #fuente;

  constructor({ fecha, tasas, fuente = "Frankfurter, tasas de referencia del Banco Central Europeo" }) {
    if (typeof fecha !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(fecha) || Number.isNaN(Date.parse(fecha))) {
      throw new ErrorValidacion("La respuesta de tasas no trae una fecha válida.");
    }
    if (!tasas || typeof tasas !== "object" || Array.isArray(tasas)) throw new ErrorValidacion("La respuesta no trae tasas.");
    const limpias = {};
    for (const [codigo, valor] of Object.entries(tasas)) {
      if (!/^[A-Z]{3}$/.test(codigo)) continue;
      if (typeof valor !== "number" || !Number.isFinite(valor) || valor <= 0) throw new ErrorValidacion(`Tasa inválida para ${codigo}.`);
      limpias[codigo] = valor;
    }
    if (!Object.keys(limpias).length) throw new ErrorValidacion("La respuesta no trae ninguna tasa utilizable.");
    this.#fecha = fecha;
    this.#tasas = Object.freeze(limpias);
    this.#fuente = fuente;
    Object.freeze(this);
  }

  static desdeFrankfurter(json) {
    if (!json || typeof json !== "object") throw new ErrorValidacion("La respuesta de Frankfurter no es un objeto.");
    if (json.base !== MONEDA_BASE) throw new ErrorValidacion(`Se esperaba base ${MONEDA_BASE} y llegó ${json.base ?? "ninguna"}.`);
    if (json.amount !== undefined && json.amount !== 1) throw new ErrorValidacion("La respuesta no corresponde a 1 MXN.");
    return new TablaDeTasas({ fecha: json.date, tasas: json.rates });
  }

  static fromJSON(datos) { return new TablaDeTasas(datos); }

  get fecha() { return this.#fecha; }
  get fuente() { return this.#fuente; }
  get monedas() { return Object.keys(this.#tasas); }
  tasa(codigo) { return codigo === MONEDA_BASE ? 1 : this.#tasas[codigo] ?? null; }

  convertir(montoMXN, codigo) {
    if (typeof montoMXN !== "number" || !Number.isFinite(montoMXN) || montoMXN < 0) throw new ErrorValidacion("Monto inválido para convertir.");
    const tasa = this.tasa(codigo);
    if (tasa === null) return null;
    const decimales = codigo === "JPY" ? 0 : 2;
    const factor = 10 ** decimales;
    return { moneda: codigo, tasa, monto: Math.round(montoMXN * tasa * factor) / factor, fecha: this.#fecha, fuente: this.#fuente };
  }

  toJSON() { return { fecha: this.#fecha, tasas: { ...this.#tasas }, fuente: this.#fuente }; }
}
