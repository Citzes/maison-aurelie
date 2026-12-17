import { Tecnica, Evento, Articulo } from "./editorial.js";
import { normalizar, compararTexto } from "./texto.js";
import { hoyISO } from "./validacion.js";

export const CATEGORIAS_EDITORIALES = Object.freeze([
  { id: "savoir-faire", Clase: Tecnica, etiqueta: "Savoir-faire", titulo: "Técnicas del atelier", descripcion: "Oficios que convierten la tela en alta costura." },
  { id: "runway", Clase: Evento, etiqueta: "Runway", titulo: "Pasarelas y eventos", descripcion: "Desfiles, presentaciones y trunk shows de la maison." },
  { id: "journal", Clase: Articulo, etiqueta: "Journal", titulo: "Fashion journal", descripcion: "Guías, tendencias y cuidados escritos por el atelier." },
]);

export const MOMENTOS = Object.freeze([
  { id: "proximos", etiqueta: "Próximos" },
  { id: "realizados", etiqueta: "Realizados" },
]);

export function categoriaDe(contenido) {
  return CATEGORIAS_EDITORIALES.find((categoria) => contenido instanceof categoria.Clase) ?? null;
}

function textoBuscable(contenido) {
  const partes = [contenido.id, contenido.titulo, contenido.resumen, contenido.categoria];
  if (contenido instanceof Tecnica) partes.push(contenido.cuerpo, contenido.dificultad);
  if (contenido instanceof Evento) partes.push(contenido.lugar);
  if (contenido instanceof Articulo) partes.push(contenido.cuerpo, contenido.autor, ...contenido.etiquetas);
  return normalizar(partes.join(" "));
}

export function ordenarContenidos(contenidos, hoy = hoyISO()) {
  const rango = (contenido) => CATEGORIAS_EDITORIALES.indexOf(categoriaDe(contenido));
  return [...contenidos].sort((a, b) => {
    if (rango(a) !== rango(b)) return rango(a) - rango(b);
    if (a instanceof Evento) {
      const futuroA = a.esFuturo(hoy), futuroB = b.esFuturo(hoy);
      if (futuroA !== futuroB) return futuroA ? -1 : 1;
      return futuroA ? a.fecha.localeCompare(b.fecha) : b.fecha.localeCompare(a.fecha);
    }
    if (a instanceof Articulo) return b.fecha.localeCompare(a.fecha);
    return compararTexto(a.titulo, b.titulo);
  });
}

export class ConsultaEditorial {
  #texto; #categoria; #momento;

  constructor({ texto = "", categoria = "", momento = "" } = {}) {
    this.#texto = String(texto).trim().slice(0, 80);
    this.#categoria = CATEGORIAS_EDITORIALES.some((item) => item.id === categoria) ? categoria : "";

    const admiteMomento = this.#categoria === "" || this.#categoria === "runway";
    this.#momento = admiteMomento && MOMENTOS.some((item) => item.id === momento) ? momento : "";
    if (this.#momento) this.#categoria = "runway";
    Object.freeze(this);
  }

  static desdeQuery(query = {}) {
    return new ConsultaEditorial({ texto: query.q ?? "", categoria: query.categoria ?? "", momento: query.momento ?? "" });
  }

  get texto() { return this.#texto; }
  get categoria() { return this.#categoria; }
  get momento() { return this.#momento; }
  get estaVacia() { return !this.#texto && !this.#categoria && !this.#momento; }

  con(cambios) { return new ConsultaEditorial({ ...this.toJSON(), ...cambios }); }

  aplicar(contenidos, { hoy = hoyISO() } = {}) {
    const palabras = normalizar(this.#texto).split(/\s+/).filter(Boolean);
    const categoria = CATEGORIAS_EDITORIALES.find((item) => item.id === this.#categoria);
    const filtrados = contenidos.filter((contenido) => {
      if (categoria && !(contenido instanceof categoria.Clase)) return false;
      if (this.#momento === "proximos" && !contenido.esFuturo(hoy)) return false;
      if (this.#momento === "realizados" && contenido.esFuturo(hoy)) return false;
      if (palabras.length) {
        const texto = textoBuscable(contenido);
        return palabras.every((palabra) => texto.includes(palabra));
      }
      return true;
    });
    return ordenarContenidos(filtrados, hoy);
  }

  toQuery() {
    const params = new URLSearchParams();
    if (this.#categoria) params.set("categoria", this.#categoria);
    if (this.#momento) params.set("momento", this.#momento);
    if (this.#texto) params.set("q", this.#texto);
    return params.toString();
  }

  toHash() {
    const query = this.toQuery();
    return query ? `#/editorial?${query}` : "#/editorial";
  }

  toJSON() { return { texto: this.#texto, categoria: this.#categoria, momento: this.#momento }; }
}
