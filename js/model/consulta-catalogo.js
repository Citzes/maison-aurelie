import { ID_DIVISIONES, DISPONIBILIDADES } from "./prenda.js";
import { normalizar, compararTexto } from "./texto.js";

export const RANGOS_PRECIO = [
  { id: "hasta-35", etiqueta: "Hasta $35,000", min: 0, max: 35000 },
  { id: "35-60", etiqueta: "$35,000 – $60,000", min: 35000, max: 60000 },
  { id: "mas-60", etiqueta: "Más de $60,000", min: 60000, max: Infinity },
];

export const ORDENES = [
  { id: "destacados", etiqueta: "Destacados primero" },
  { id: "precio-asc", etiqueta: "Precio: menor a mayor" },
  { id: "precio-desc", etiqueta: "Precio: mayor a menor" },
  { id: "nombre", etiqueta: "Nombre (A–Z)" },
  { id: "codigo", etiqueta: "Código" },
];

const ORDEN_POR_DEFECTO = "destacados";

const COMPARADORES = {
  destacados: (a, b) => Number(b.destacada) - Number(a.destacada) || compararTexto(a.codigo, b.codigo),
  "precio-asc": (a, b) => a.precio - b.precio || compararTexto(a.codigo, b.codigo),
  "precio-desc": (a, b) => b.precio - a.precio || compararTexto(a.codigo, b.codigo),
  nombre: (a, b) => compararTexto(a.nombre, b.nombre) || compararTexto(a.codigo, b.codigo),
  codigo: (a, b) => compararTexto(a.codigo, b.codigo),
};

const PARAMETROS = { texto: "q", division: "division", coleccion: "coleccion", silueta: "silueta", disponibilidad: "disponibilidad", precio: "precio", orden: "orden", soloFavoritos: "favoritos" };

export class ConsultaCatalogo {
  #texto; #division; #coleccion; #silueta; #disponibilidad; #precio; #orden; #soloFavoritos;

  constructor({ texto = "", division = "", coleccion = "", silueta = "", disponibilidad = "", precio = "", orden = ORDEN_POR_DEFECTO, soloFavoritos = false } = {}) {

    this.#texto = String(texto).slice(0, 80);
    this.#division = ID_DIVISIONES.includes(division) ? division : "";
    this.#coleccion = String(coleccion);
    this.#silueta = String(silueta);
    this.#disponibilidad = DISPONIBILIDADES.includes(disponibilidad) ? disponibilidad : "";
    this.#precio = RANGOS_PRECIO.some((rango) => rango.id === precio) ? precio : "";
    this.#orden = COMPARADORES[orden] ? orden : ORDEN_POR_DEFECTO;
    this.#soloFavoritos = soloFavoritos === true || soloFavoritos === "1";
    Object.freeze(this);
  }

  static desdeQuery(query = {}, { colecciones = [], siluetas = [] } = {}) {
    const valores = Object.fromEntries(Object.entries(PARAMETROS).map(([campo, parametro]) => [campo, query[parametro] ?? undefined]));
    if (!ID_DIVISIONES.includes(valores.division)) valores.division = "";
    const coleccion = colecciones.find((item) => item.id === valores.coleccion);

    if (!coleccion || (valores.division && coleccion.division !== valores.division)) valores.coleccion = "";
    if (!siluetas.includes(valores.silueta)) valores.silueta = "";
    return new ConsultaCatalogo(Object.fromEntries(Object.entries(valores).filter(([, valor]) => valor !== undefined)));
  }

  get texto() { return this.#texto; }
  get division() { return this.#division; }
  get coleccion() { return this.#coleccion; }
  get silueta() { return this.#silueta; }
  get disponibilidad() { return this.#disponibilidad; }
  get precio() { return this.#precio; }
  get orden() { return this.#orden; }
  get soloFavoritos() { return this.#soloFavoritos; }

  con(cambios) {
    return new ConsultaCatalogo({ ...this.toJSON(), ...cambios });
  }

  get filtrosActivos() {
    return [this.#texto.trim(), this.#coleccion, this.#silueta, this.#disponibilidad, this.#precio, this.#soloFavoritos].filter(Boolean).length;
  }

  get estaVacia() { return !this.#division && this.filtrosActivos === 0; }

  aplicar(prendas, { favoritos = [] } = {}) {
    const terminos = normalizar(this.#texto).split(/\s+/).filter(Boolean);
    const rango = RANGOS_PRECIO.find((item) => item.id === this.#precio);
    const favoritas = new Set(favoritos);

    return prendas
      .filter((prenda) => !this.#division || prenda.division === this.#division)
      .filter((prenda) => !this.#coleccion || prenda.coleccionId === this.#coleccion)
      .filter((prenda) => !this.#silueta || prenda.silueta === this.#silueta)
      .filter((prenda) => !this.#disponibilidad || prenda.disponibilidad === this.#disponibilidad)
      .filter((prenda) => !rango || (prenda.precio >= rango.min && prenda.precio < rango.max))
      .filter((prenda) => !this.#soloFavoritos || favoritas.has(prenda.codigo))
      .filter((prenda) => {
        if (!terminos.length) return true;
        const texto = normalizar(prenda.textoBusqueda());
        return terminos.every((termino) => texto.includes(termino));
      })
      .sort(COMPARADORES[this.#orden]);
  }

  toQuery() {
    const query = {};
    if (this.#texto.trim()) query.q = this.#texto.trim();
    if (this.#division) query.division = this.#division;
    if (this.#coleccion) query.coleccion = this.#coleccion;
    if (this.#silueta) query.silueta = this.#silueta;
    if (this.#disponibilidad) query.disponibilidad = this.#disponibilidad;
    if (this.#precio) query.precio = this.#precio;
    if (this.#orden !== ORDEN_POR_DEFECTO) query.orden = this.#orden;
    if (this.#soloFavoritos) query.favoritos = "1";
    return query;
  }

  toHash() {
    const parametros = new URLSearchParams(this.toQuery()).toString();
    return parametros ? `#/catalogo?${parametros}` : "#/catalogo";
  }

  toJSON() {
    return { texto: this.#texto, division: this.#division, coleccion: this.#coleccion, silueta: this.#silueta, disponibilidad: this.#disponibilidad, precio: this.#precio, orden: this.#orden, soloFavoritos: this.#soloFavoritos };
  }
}
