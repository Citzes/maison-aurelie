import { requerirTexto, requerirPatron, requerirCorreo, requerirArreglo } from "./validacion.js";

export class Cliente {
  #id; #nombre; #correo; #telefono; #pais; #perfil; #favoritos;

  constructor(datos) {
    this.#id = requerirPatron(datos.id, /^CLI-\d{3,}$/, "identificador de cliente");
    this.#nombre = requerirTexto(datos.nombre, "nombre", { min: 3, max: 80 });
    this.#correo = requerirCorreo(datos.correo);
    this.#telefono = requerirTexto(datos.telefono, "teléfono", { max: 30 });
    this.#pais = requerirPatron(datos.pais, /^[A-Z]{2}$/, "país (código ISO de 2 letras)");
    this.#perfil = typeof datos.perfil === "string" ? datos.perfil.trim() : "";

    this.#favoritos = new Set(requerirArreglo(datos.favoritos ?? [], "favoritos"));
  }

  get id() { return this.#id; }
  get nombre() { return this.#nombre; }
  get correo() { return this.#correo; }
  get telefono() { return this.#telefono; }
  get pais() { return this.#pais; }
  get perfil() { return this.#perfil; }
  get iniciales() { return this.#nombre.split(/\s+/).map((parte) => parte[0]).join("").slice(0, 2).toUpperCase(); }
  get favoritos() { return [...this.#favoritos]; }

  esFavorito(codigo) { return this.#favoritos.has(codigo); }

  agregarFavorito(codigo) {
    if (this.#favoritos.has(codigo)) return false;
    this.#favoritos.add(codigo);
    return true;
  }

  quitarFavorito(codigo) { return this.#favoritos.delete(codigo); }

  toJSON() {
    return { id: this.#id, nombre: this.#nombre, correo: this.#correo, telefono: this.#telefono, pais: this.#pais, perfil: this.#perfil, favoritos: this.favoritos };
  }
}
