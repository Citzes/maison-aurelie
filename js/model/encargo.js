import {
  ErrorValidacion, requerirTexto, requerirPatron, requerirNumero, requerirFecha, requerirArreglo, requerirFechaHora,
} from "./validacion.js";

export const ETAPAS_ENCARGO = [
  "Consulta",
  "Diseño y boceto",
  "Selección de tejidos",
  "Patronaje",
  "Confección",
  "Primera prueba",
  "Ajustes finales",
  "Entrega",
];

export class Encargo {
  #id; #cotizacionId; #clienteId; #fechaInicio; #fechaEstimada; #etapasCompletadas; #historial;

  constructor(datos) {
    this.#id = requerirPatron(datos.id, /^ENC-\d{4,}$/, "identificador de encargo");
    this.#cotizacionId = requerirTexto(datos.cotizacionId, "cotización");
    this.#clienteId = requerirTexto(datos.clienteId, "cliente");
    this.#fechaInicio = requerirFecha(datos.fechaInicio, "fecha de inicio");
    this.#fechaEstimada = requerirFecha(datos.fechaEstimada, "fecha estimada");
    if (this.#fechaEstimada < this.#fechaInicio) throw new ErrorValidacion("La fecha estimada no puede ser anterior al inicio.");
    this.#etapasCompletadas = requerirNumero(datos.etapasCompletadas ?? 0, "etapas completadas", { min: 0, max: ETAPAS_ENCARGO.length, entero: true });
    this.#historial = requerirArreglo(datos.historial ?? [], "historial").map((paso) => ({
      etapa: requerirTexto(paso.etapa, "etapa"),
      fecha: requerirFechaHora(paso.fecha, "fecha de etapa"),
    }));
    if (this.#historial.length !== this.#etapasCompletadas) {
      throw new ErrorValidacion(`El historial del encargo ${this.#id} no coincide con sus etapas completadas.`);
    }
  }

  get id() { return this.#id; }
  get cotizacionId() { return this.#cotizacionId; }
  get clienteId() { return this.#clienteId; }
  get fechaInicio() { return this.#fechaInicio; }
  get fechaEstimada() { return this.#fechaEstimada; }
  get etapasCompletadas() { return this.#etapasCompletadas; }
  get historial() { return this.#historial.map((paso) => ({ ...paso })); }
  get progreso() { return Math.round((this.#etapasCompletadas / ETAPAS_ENCARGO.length) * 100); }
  get entregado() { return this.#etapasCompletadas === ETAPAS_ENCARGO.length; }
  get etapaActual() { return this.entregado ? "Entregado" : ETAPAS_ENCARGO[this.#etapasCompletadas]; }

  avanzar(ahora = new Date()) {
    if (this.entregado) throw new ErrorValidacion("El encargo ya fue entregado; no admite más cambios.");
    this.#historial.push({ etapa: ETAPAS_ENCARGO[this.#etapasCompletadas], fecha: ahora.toISOString() });
    this.#etapasCompletadas += 1;
  }

  toJSON() {
    return {
      id: this.#id, cotizacionId: this.#cotizacionId, clienteId: this.#clienteId, fechaInicio: this.#fechaInicio,
      fechaEstimada: this.#fechaEstimada, etapasCompletadas: this.#etapasCompletadas, historial: this.historial,
    };
  }
}
