import { ErrorValidacion, requerirTexto, requerirPatron, requerirNumero, requerirEnLista, requerirArreglo } from "./validacion.js";
import { ID_DIVISIONES, etiquetaDivision } from "./prenda.js";

export class Coleccion {
  #id; #nombre; #division; #temporada; #descripcion; #activa;

  constructor(datos) {
    this.#id = requerirPatron(datos.id, /^COL-[A-Z]+-[A-Z0-9]+$/, "identificador de colección");
    this.#nombre = requerirTexto(datos.nombre, "nombre de colección", { max: 60 });
    this.#division = requerirEnLista(datos.division, ID_DIVISIONES, "división");
    this.#temporada = requerirTexto(datos.temporada, "temporada", { max: 40 });
    this.#descripcion = requerirTexto(datos.descripcion, "descripción", { max: 400 });
    this.#activa = datos.activa !== false;
  }

  get id() { return this.#id; }
  get nombre() { return this.#nombre; }
  get division() { return this.#division; }
  get etiquetaDivision() { return etiquetaDivision(this.#division); }
  get temporada() { return this.#temporada; }
  get descripcion() { return this.#descripcion; }
  get activa() { return this.#activa; }

  renombrar(nombre) { this.#nombre = requerirTexto(nombre, "nombre de colección", { max: 60 }); }
  activar() { this.#activa = true; }

  desactivar() { this.#activa = false; }

  toJSON() {
    return { id: this.#id, nombre: this.#nombre, division: this.#division, temporada: this.#temporada, descripcion: this.#descripcion, activa: this.#activa };
  }
}

export class Complemento {
  #id; #nombre; #precio; #divisiones;

  constructor(datos) {
    this.#id = requerirPatron(datos.id, /^COMP-[A-Z0-9-]+$/, "identificador de complemento");
    this.#nombre = requerirTexto(datos.nombre, "nombre de complemento", { max: 60 });
    this.#precio = requerirNumero(datos.precio, "precio del complemento", { min: 0, max: 500_000 });
    this.#divisiones = requerirArreglo(datos.divisiones, "divisiones").map((division) => requerirEnLista(division, ID_DIVISIONES, "división"));
    if (!this.#divisiones.length) throw new ErrorValidacion(`El complemento ${this.#id} debe ser compatible con al menos una división.`);
  }

  get id() { return this.#id; }
  get nombre() { return this.#nombre; }
  get precio() { return this.#precio; }
  get divisiones() { return [...this.#divisiones]; }

  esCompatibleCon(division) { return this.#divisiones.includes(division); }

  toJSON() {
    return { id: this.#id, nombre: this.#nombre, precio: this.#precio, divisiones: [...this.#divisiones] };
  }
}
