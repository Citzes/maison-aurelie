import { ErrorValidacion, requerirTexto, requerirPatron, requerirNumero, requerirEnLista, requerirFecha, requerirArreglo, hoyISO } from "./validacion.js";

export class ContenidoEditorial {
  #id; #titulo; #resumen; #prendasRelacionadas;

  constructor(datos) {
    if (new.target === ContenidoEditorial) throw new ErrorValidacion("ContenidoEditorial es una clase base.");
    this.#id = requerirTexto(datos.id, "identificador");
    this.#titulo = requerirTexto(datos.titulo, "título", { max: 120 });
    this.#resumen = requerirTexto(datos.resumen, "resumen", { max: 300 });
    this.#prendasRelacionadas = requerirArreglo(datos.prendasRelacionadas ?? [], "prendas relacionadas");
  }

  get id() { return this.#id; }
  get titulo() { return this.#titulo; }
  get resumen() { return this.#resumen; }
  get prendasRelacionadas() { return [...this.#prendasRelacionadas]; }

  get categoria() { throw new Error("Las subclases deben definir categoria"); }

  metadatos() { return [this.categoria]; }

  toJSON() {
    return { id: this.#id, titulo: this.#titulo, resumen: this.#resumen, prendasRelacionadas: this.prendasRelacionadas };
  }
}

export class Tecnica extends ContenidoEditorial {
  #cuerpo; #horas; #dificultad;

  constructor(datos) {
    super(datos);
    requerirPatron(datos.id, /^TEC-\d{2,}$/, "identificador de técnica");
    this.#cuerpo = requerirTexto(datos.cuerpo, "descripción", { max: 2000 });
    this.#horas = requerirNumero(datos.horas, "horas", { min: 1, max: 2000, entero: true });
    this.#dificultad = requerirEnLista(datos.dificultad, ["Media", "Alta"], "dificultad");
  }

  get categoria() { return "Savoir-faire"; }
  get cuerpo() { return this.#cuerpo; }
  get horas() { return this.#horas; }
  get dificultad() { return this.#dificultad; }
  metadatos() { return [...super.metadatos(), `${this.#horas} h de trabajo`, `Dificultad ${this.#dificultad.toLowerCase()}`]; }
  toJSON() { return { ...super.toJSON(), cuerpo: this.#cuerpo, horas: this.#horas, dificultad: this.#dificultad }; }
}

export class Evento extends ContenidoEditorial {
  #fecha; #lugar; #coleccionId;

  constructor(datos) {
    super(datos);
    requerirPatron(datos.id, /^EVT-\d{2,}$/, "identificador de evento");
    this.#fecha = requerirFecha(datos.fecha, "fecha del evento");
    this.#lugar = requerirTexto(datos.lugar, "lugar", { max: 120 });
    this.#coleccionId = datos.coleccionId ? requerirTexto(datos.coleccionId, "colección") : null;
  }

  get categoria() { return "Runway"; }
  get fecha() { return this.#fecha; }
  get lugar() { return this.#lugar; }
  get coleccionId() { return this.#coleccionId; }

  esFuturo(hoy = hoyISO()) { return this.#fecha >= hoy; }
  metadatos() { return [...super.metadatos(), this.esFuturo() ? "Próximo" : "Realizado", this.#lugar]; }
  toJSON() { return { ...super.toJSON(), fecha: this.#fecha, lugar: this.#lugar, coleccionId: this.#coleccionId }; }
}

export class Articulo extends ContenidoEditorial {
  #cuerpo; #fecha; #autor; #etiquetas;

  constructor(datos) {
    super(datos);
    requerirPatron(datos.id, /^ART-\d{2,}$/, "identificador de artículo");
    this.#cuerpo = requerirTexto(datos.cuerpo, "cuerpo", { max: 5000 });
    this.#fecha = requerirFecha(datos.fecha, "fecha del artículo");
    this.#autor = requerirTexto(datos.autor, "autor", { max: 80 });
    this.#etiquetas = requerirArreglo(datos.etiquetas ?? [], "etiquetas");
  }

  get categoria() { return "Journal"; }
  get cuerpo() { return this.#cuerpo; }
  get fecha() { return this.#fecha; }
  get autor() { return this.#autor; }
  get etiquetas() { return [...this.#etiquetas]; }
  metadatos() { return [...super.metadatos(), this.#fecha, this.#autor]; }
  toJSON() { return { ...super.toJSON(), cuerpo: this.#cuerpo, fecha: this.#fecha, autor: this.#autor, etiquetas: this.etiquetas }; }
}
