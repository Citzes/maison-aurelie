import {
  ErrorValidacion, requerirTexto, requerirPatron, requerirEnLista, requerirFecha, requerirHora, requerirArreglo, requerirFechaHora,
} from "./validacion.js";
import { ID_DIVISIONES } from "./prenda.js";

export const ESTADOS_CITA = ["pendiente", "confirmada", "cancelada", "realizada"];
const TRANSICIONES = {
  pendiente: ["confirmada", "cancelada"],
  confirmada: ["cancelada", "realizada"],
  cancelada: [],
  realizada: [],
};

export class Cita {
  #id; #clienteId; #servicio; #division; #fecha; #hora; #estado; #referencia; #historial; #fechaEvento; #nota;

  constructor(datos) {
    this.#id = requerirPatron(datos.id, /^CIT-\d{4,}$/, "identificador de cita");
    this.#clienteId = requerirTexto(datos.clienteId, "cliente");
    this.#servicio = requerirTexto(datos.servicio, "servicio", { max: 60 });
    this.#division = requerirEnLista(datos.division, ID_DIVISIONES, "división");
    this.#fecha = requerirFecha(datos.fecha, "fecha");
    this.#hora = requerirHora(datos.hora, "hora");
    this.#estado = requerirEnLista(datos.estado ?? "pendiente", ESTADOS_CITA, "estado");
    this.#referencia = Cita.#validarReferencia(datos.referencia ?? null);
    this.#fechaEvento = datos.fechaEvento ? requerirFecha(datos.fechaEvento, "fecha del evento") : null;
    const nota = typeof datos.nota === "string" ? datos.nota.trim() : "";
    if (nota.length > 800) throw new ErrorValidacion("El mensaje no puede superar los 800 caracteres.");
    this.#nota = nota;
    this.#historial = requerirArreglo(datos.historial ?? [], "historial").map((paso) => ({
      estado: requerirEnLista(paso.estado, ESTADOS_CITA, "estado del historial"),
      fecha: requerirFechaHora(paso.fecha, "fecha del historial"),
    }));
    if (!this.#historial.length) this.#historial.push({ estado: this.#estado, fecha: new Date().toISOString() });
  }

  static #validarReferencia(referencia) {
    if (referencia === null) return null;
    return {
      tipo: requerirEnLista(referencia.tipo, ["prenda", "cotizacion"], "tipo de referencia"),
      id: requerirTexto(referencia.id, "referencia"),
    };
  }

  get id() { return this.#id; }
  get clienteId() { return this.#clienteId; }
  get servicio() { return this.#servicio; }
  get division() { return this.#division; }
  get fecha() { return this.#fecha; }
  get hora() { return this.#hora; }
  get estado() { return this.#estado; }
  get referencia() { return this.#referencia ? { ...this.#referencia } : null; }
  get historial() { return this.#historial.map((paso) => ({ ...paso })); }
  get fechaEvento() { return this.#fechaEvento; }
  get nota() { return this.#nota; }
  get inicio() { return new Date(`${this.#fecha}T${this.#hora}:00`); }

  get transicionesPosibles() { return [...TRANSICIONES[this.#estado]]; }
  get estaActiva() { return this.#estado === "pendiente" || this.#estado === "confirmada"; }

  yaInicio(ahora = new Date()) { return this.inicio <= ahora; }

  accionesDisponibles(ahora = new Date()) {
    return this.transicionesPosibles.filter((estado) => {
      if (estado === "confirmada") return !this.yaInicio(ahora);
      if (estado === "realizada") return this.yaInicio(ahora);
      return true;
    });
  }

  cambiarEstado(nuevoEstado, ahora = new Date()) {
    requerirEnLista(nuevoEstado, ESTADOS_CITA, "estado");
    if (!TRANSICIONES[this.#estado].includes(nuevoEstado)) {
      throw new ErrorValidacion(`Una cita ${this.#estado} no puede pasar a ${nuevoEstado}.`);
    }
    if (nuevoEstado === "confirmada" && this.inicio < ahora) {
      throw new ErrorValidacion("No se puede confirmar una cita cuya fecha ya pasó.");
    }
    if (nuevoEstado === "realizada" && this.inicio > ahora) {
      throw new ErrorValidacion("Sólo se marca como realizada una cita cuyo inicio ya pasó.");
    }
    this.#estado = nuevoEstado;
    this.#historial.push({ estado: nuevoEstado, fecha: ahora.toISOString() });
  }

  toJSON() {
    return {
      id: this.#id, clienteId: this.#clienteId, servicio: this.#servicio, division: this.#division,
      fecha: this.#fecha, hora: this.#hora, estado: this.#estado, referencia: this.referencia, historial: this.historial,
      ...(this.#fechaEvento ? { fechaEvento: this.#fechaEvento } : {}),
      ...(this.#nota ? { nota: this.#nota } : {}),
    };
  }
}
