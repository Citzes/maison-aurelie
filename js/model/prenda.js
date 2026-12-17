import {
  ErrorValidacion, requerirTexto, requerirPatron, requerirNumero, requerirEnLista, requerirArreglo,
} from "./validacion.js";

export const DIVISIONES = [
  { id: "novias",       etiqueta: "Novias",       prefijo: "NOV" },
  { id: "quinceaneras", etiqueta: "Quinceañeras", prefijo: "XV" },
  { id: "alta-costura", etiqueta: "Alta costura", prefijo: "GAL" },
];
export const ID_DIVISIONES = DIVISIONES.map((division) => division.id);
export const etiquetaDivision = (id) => DIVISIONES.find((division) => division.id === id)?.etiqueta ?? id;

export const DISPONIBILIDADES = ["disponible", "bajo-pedido", "agotado"];
export const ETIQUETA_DISPONIBILIDAD = { disponible: "Disponible", "bajo-pedido": "Bajo pedido", agotado: "Agotado" };

export class Prenda {
  #codigo; #nombre; #coleccionId; #material; #color; #silueta; #precio;
  #disponibilidad; #activa; #destacada; #descripcion; #imagenes; #complementos; #incluidos;

  static division = "";
  static prefijo = "";

  constructor(datos) {
    if (new.target === Prenda) {
      throw new ErrorValidacion("Prenda es una clase base: usa VestidoNovia, VestidoQuinceanera o VestidoGala.");
    }
    const { prefijo } = this.constructor;
    this.#codigo = requerirPatron(datos.codigo, new RegExp(`^${prefijo}-\\d{2,3}$`), `código (${prefijo}-00)`);
    this.#nombre = requerirTexto(datos.nombre, "nombre", { max: 60 });
    this.#coleccionId = requerirTexto(datos.coleccionId, "colección");
    this.#material = requerirTexto(datos.material, "material", { max: 60 });
    this.#color = requerirTexto(datos.color, "color", { max: 40 });
    this.#silueta = requerirTexto(datos.silueta, "silueta", { max: 40 });
    this.#precio = requerirNumero(datos.precio, "precio", { min: 1, max: 2_000_000 });
    this.#disponibilidad = requerirEnLista(datos.disponibilidad, DISPONIBILIDADES, "disponibilidad");
    this.#activa = datos.activa !== false;
    this.#destacada = Boolean(datos.destacada);
    this.#descripcion = requerirTexto(datos.descripcion, "descripción", { max: 600 });
    this.#imagenes = requerirArreglo(datos.imagenes, "imágenes").map((url) => requerirTexto(url, "imagen"));
    if (!this.#imagenes.length) throw new ErrorValidacion(`La prenda ${this.#codigo} necesita al menos una imagen.`);
    this.#complementos = requerirArreglo(datos.complementosCompatibles ?? [], "complementos").map((id) => requerirTexto(id, "complemento"));

    this.#incluidos = [...new Set(requerirArreglo(datos.detallesIncluidos ?? [], "detalles incluidos").map((id) => requerirTexto(id, "detalle incluido")))];
  }

  get codigo() { return this.#codigo; }
  get nombre() { return this.#nombre; }
  get division() { return this.constructor.division; }
  get etiquetaDivision() { return etiquetaDivision(this.division); }
  get coleccionId() { return this.#coleccionId; }
  get material() { return this.#material; }
  get color() { return this.#color; }
  get silueta() { return this.#silueta; }
  get precio() { return this.#precio; }
  get disponibilidad() { return this.#disponibilidad; }
  get etiquetaDisponibilidad() { return ETIQUETA_DISPONIBILIDAD[this.#disponibilidad]; }
  get activa() { return this.#activa; }
  get destacada() { return this.#destacada; }
  get descripcion() { return this.#descripcion; }
  get imagenes() { return [...this.#imagenes]; }
  get imagenPrincipal() { return this.#imagenes[0]; }
  get complementosCompatibles() { return [...this.#complementos]; }
  get detallesIncluidos() { return [...this.#incluidos]; }
  get sePuedeEncargar() { return this.#activa && this.#disponibilidad !== "agotado"; }

  actualizarPrecio(precio) {
    this.#precio = requerirNumero(precio, "precio", { min: 1, max: 2_000_000 });
  }

  cambiarDisponibilidad(disponibilidad) {
    this.#disponibilidad = requerirEnLista(disponibilidad, DISPONIBILIDADES, "disponibilidad");
  }

  asignarColeccion(coleccion) {
    if (coleccion.division !== this.division) {
      throw new ErrorValidacion(`La colección «${coleccion.nombre}» es de ${etiquetaDivision(coleccion.division)}; no admite prendas de ${this.etiquetaDivision}.`);
    }
    this.#coleccionId = coleccion.id;
  }

  activar() { this.#activa = true; }
  desactivar() { this.#activa = false; }

  admiteComplemento(complemento) {
    return this.#complementos.includes(complemento.id) && complemento.esCompatibleCon(this.division);
  }

  especificaciones() {
    return [
      ["Silueta", this.#silueta],
      ["Material", this.#material],
      ["Color", this.#color],
    ];
  }

  datosEspecificos() {
    return {};
  }

  textoBusqueda() {
    return [this.#codigo, this.#nombre, this.#material, this.#color, this.#silueta, this.etiquetaDivision, this.#descripcion].join(" ");
  }

  toJSON() {
    return {
      codigo: this.#codigo,
      nombre: this.#nombre,
      division: this.division,
      coleccionId: this.#coleccionId,
      material: this.#material,
      color: this.#color,
      silueta: this.#silueta,
      precio: this.#precio,
      disponibilidad: this.#disponibilidad,
      activa: this.#activa,
      destacada: this.#destacada,
      descripcion: this.#descripcion,
      imagenes: [...this.#imagenes],
      detallesIncluidos: [...this.#incluidos],
      complementosCompatibles: [...this.#complementos],
      ...this.datosEspecificos(),
    };
  }
}

export const COLAS = ["Sin cola", "Corte", "Capilla", "Catedral", "Real"];

export class VestidoNovia extends Prenda {
  static division = "novias";
  static prefijo = "NOV";
  #cola; #veloIncluido;

  constructor(datos) {
    super(datos);
    this.#cola = requerirEnLista(datos.cola, COLAS, "cola");
    this.#veloIncluido = Boolean(datos.veloIncluido);
  }

  get cola() { return this.#cola; }
  get veloIncluido() { return this.#veloIncluido; }

  especificaciones() {
    return [...super.especificaciones(), ["Cola", this.#cola], ["Velo", this.#veloIncluido ? "Incluido" : "Opcional"]];
  }

  datosEspecificos() {
    return { cola: this.#cola, veloIncluido: this.#veloIncluido };
  }
}

export const VOLUMENES = ["Ligero", "Medio", "Amplio"];

export class VestidoQuinceanera extends Prenda {
  static division = "quinceaneras";
  static prefijo = "XV";
  #volumen; #capasCrinolina; #faldaDesmontable;

  constructor(datos) {
    super(datos);
    this.#volumen = requerirEnLista(datos.volumen, VOLUMENES, "volumen");
    this.#capasCrinolina = requerirNumero(datos.capasCrinolina, "capas de crinolina", { min: 0, max: 8, entero: true });
    this.#faldaDesmontable = Boolean(datos.faldaDesmontable);
  }

  get volumen() { return this.#volumen; }
  get capasCrinolina() { return this.#capasCrinolina; }
  get faldaDesmontable() { return this.#faldaDesmontable; }

  especificaciones() {
    return [
      ...super.especificaciones(),
      ["Volumen", this.#volumen],
      ["Crinolina", `${this.#capasCrinolina} ${this.#capasCrinolina === 1 ? "capa" : "capas"}`],
      ["Falda desmontable", this.#faldaDesmontable ? "Sí, para el baile" : "No"],
    ];
  }

  datosEspecificos() {
    return { volumen: this.#volumen, capasCrinolina: this.#capasCrinolina, faldaDesmontable: this.#faldaDesmontable };
  }
}

export const LARGOS = ["Cóctel", "Midi", "Largo"];

export class VestidoGala extends Prenda {
  static division = "alta-costura";
  static prefijo = "GAL";
  #largo; #escote; #ocasion;

  constructor(datos) {
    super(datos);
    this.#largo = requerirEnLista(datos.largo, LARGOS, "largo");
    this.#escote = requerirTexto(datos.escote, "escote", { max: 40 });
    this.#ocasion = requerirTexto(datos.ocasion, "ocasión", { max: 40 });
  }

  get largo() { return this.#largo; }
  get escote() { return this.#escote; }
  get ocasion() { return this.#ocasion; }

  especificaciones() {
    return [...super.especificaciones(), ["Largo", this.#largo], ["Escote", this.#escote], ["Ocasión", this.#ocasion]];
  }

  datosEspecificos() {
    return { largo: this.#largo, escote: this.#escote, ocasion: this.#ocasion };
  }
}

const CLASES_POR_DIVISION = {
  novias: VestidoNovia,
  quinceaneras: VestidoQuinceanera,
  "alta-costura": VestidoGala,
};

export function crearPrenda(datos) {
  const Clase = CLASES_POR_DIVISION[datos?.division];
  if (!Clase) throw new ErrorValidacion(`División desconocida «${datos?.division}» en la prenda ${datos?.codigo ?? "(sin código)"}.`);
  return new Clase(datos);
}
