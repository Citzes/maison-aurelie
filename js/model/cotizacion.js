import {
  ErrorValidacion, requerirTexto, requerirPatron, requerirNumero, requerirEnLista, requerirArreglo, requerirFechaHora,
} from "./validacion.js";
import { ID_DIVISIONES } from "./prenda.js";
import { MEDIDAS } from "./tarifario.js";

export class Configuracion {
  #division; #prendaBase; #silueta; #tejido; #color; #detalles; #confeccion; #medidas;

  constructor(datos) {
    this.#division = requerirEnLista(datos.division, ID_DIVISIONES, "tipo de prenda");
    this.#prendaBase = datos.prendaBase ? requerirTexto(datos.prendaBase, "prenda base") : null;
    this.#silueta = requerirTexto(datos.silueta, "silueta", { max: 40 });
    this.#tejido = requerirTexto(datos.tejido, "tejido", { max: 60 });
    this.#color = requerirTexto(datos.color, "color", { max: 40 });
    this.#detalles = [...new Set(requerirArreglo(datos.detalles ?? [], "detalles"))];
    this.#confeccion = requerirTexto(datos.confeccion, "confección", { max: 40 });

    this.#medidas = null;
    if (datos.medidas) {
      this.#medidas = Object.fromEntries(MEDIDAS.map(({ id, etiqueta, min, max }) => [id, requerirNumero(datos.medidas[id], etiqueta.toLowerCase(), { min, max })]));
    }
  }

  get division() { return this.#division; }
  get prendaBase() { return this.#prendaBase; }
  get silueta() { return this.#silueta; }
  get tejido() { return this.#tejido; }
  get color() { return this.#color; }
  get detalles() { return [...this.#detalles]; }
  get confeccion() { return this.#confeccion; }
  get medidas() { return this.#medidas ? { ...this.#medidas } : null; }

  clonar() { return new Configuracion(this.toJSON()); }

  toJSON() {
    return {
      division: this.#division, prendaBase: this.#prendaBase, silueta: this.#silueta, tejido: this.#tejido,
      color: this.#color, detalles: [...this.#detalles], confeccion: this.#confeccion, medidas: this.medidas,
    };
  }
}

export class Cotizacion {
  #id; #fecha; #clienteId; #configuracion; #desglose;

  constructor(datos) {
    this.#id = requerirPatron(datos.id, /^COT-\d{4,}$/, "identificador de cotización");
    this.#fecha = requerirFechaHora(datos.fecha, "fecha de cotización");
    this.#clienteId = requerirTexto(datos.clienteId, "cliente");
    const configuracion = datos.configuracion instanceof Configuracion ? datos.configuracion : new Configuracion(datos.configuracion ?? {});
    this.#configuracion = configuracion.clonar();
    this.#desglose = requerirArreglo(datos.desglose, "desglose").map((linea) => ({
      concepto: requerirTexto(linea.concepto, "concepto", { max: 80 }),
      monto: requerirNumero(linea.monto, "monto", { min: 0, max: 2_000_000 }),
    }));
    if (!this.#desglose.length) throw new ErrorValidacion(`La cotización ${this.#id} no tiene conceptos.`);
  }

  get id() { return this.#id; }
  get fecha() { return this.#fecha; }
  get clienteId() { return this.#clienteId; }
  get configuracion() { return this.#configuracion.clonar(); }
  get desglose() { return this.#desglose.map((linea) => ({ ...linea })); }
  get total() { return this.#desglose.reduce((suma, linea) => suma + linea.monto, 0); }

  toJSON() {
    return { id: this.#id, fecha: this.#fecha, clienteId: this.#clienteId, configuracion: this.#configuracion.toJSON(), desglose: this.desglose };
  }
}
