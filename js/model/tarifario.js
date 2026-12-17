import { ErrorValidacion } from "./validacion.js";
import { etiquetaDivision } from "./prenda.js";

export const PRECIO_BASE = { novias: 24000, quinceaneras: 18000, "alta-costura": 20000 };

export const SILUETAS = ["Princesa", "Ball gown", "Línea A", "Sirena", "Columna", "Imperio"];

export const TEJIDOS = [
  { nombre: "Satín de seda", suplemento: 4500 },
  { nombre: "Tul de seda", suplemento: 3800 },
  { nombre: "Encaje Chantilly", suplemento: 6500 },
  { nombre: "Organza bordada", suplemento: 5200 },
  { nombre: "Mikado", suplemento: 4000 },
  { nombre: "Crepé de seda", suplemento: 3500 },
  { nombre: "Terciopelo", suplemento: 3900 },
  { nombre: "Tul brillante", suplemento: 3000 },
];

export const COLORES = [
  { nombre: "Marfil", hex: "#f3ead9" },
  { nombre: "Blanco perla", hex: "#f7f4ee" },
  { nombre: "Champagne", hex: "#e8d5b5" },
  { nombre: "Rosa empolvado", hex: "#e9c4c0" },
  { nombre: "Lila", hex: "#c9b6dc" },
  { nombre: "Azul noche", hex: "#26324f" },
  { nombre: "Verde esmeralda", hex: "#1f6b55" },
  { nombre: "Rojo rubí", hex: "#9b1b30" },
  { nombre: "Negro", hex: "#1f1c1a" },
  { nombre: "Plata", hex: "#c9c9cf" },
];

export const CONFECCIONES = [
  { nombre: "Estándar", precio: 0, descripcion: "Tallaje de la maison con ajustes menores." },
  { nombre: "A medida", precio: 5000, descripcion: "Patrón propio a partir de tus medidas." },
  { nombre: "Alta costura a mano", precio: 9500, descripcion: "Patrón propio y acabados cosidos a mano." },
];

export const MEDIDAS = [
  { id: "busto", etiqueta: "Busto", min: 60, max: 160 },
  { id: "cintura", etiqueta: "Cintura", min: 45, max: 150 },
  { id: "cadera", etiqueta: "Cadera", min: 60, max: 170 },
  { id: "estatura", etiqueta: "Estatura", min: 130, max: 210 },
];

const CONFECCION_CON_MEDIDAS = new Set(["A medida", "Alta costura a mano"]);
export const requiereMedidas = (confeccion) => CONFECCION_CON_MEDIDAS.has(confeccion);

export function tonoDe(nombreColor) {
  const exacto = COLORES.find((color) => color.nombre === nombreColor);
  if (exacto) return exacto.hex;
  const texto = String(nombreColor).toLowerCase();
  const aproximado = [
    ["negro", "#1f1c1a"], ["rojo", "#9b1b30"], ["burdeos", "#6d1a2a"], ["verde", "#1f6b55"], ["azul", "#26324f"],
    ["lila", "#c9b6dc"], ["fucsia", "#b0306b"], ["coral", "#e48a74"], ["rosa", "#e9c4c0"], ["plata", "#c9c9cf"],
    ["nude", "#dcbfa6"], ["champagne", "#e8d5b5"], ["blanco", "#f7f4ee"], ["marfil", "#f3ead9"],
  ].find(([clave]) => texto.includes(clave));
  return aproximado?.[1] ?? "#e8d5b5";
}

export class Cotizador {
  #tarifas;

  constructor({ precioBase = PRECIO_BASE, tejidos = TEJIDOS, confecciones = CONFECCIONES } = {}) {
    this.#tarifas = { precioBase, tejidos, confecciones };
  }

  tejidosPara(prenda = null) {
    const lista = this.#tarifas.tejidos.map((tejido) => ({ ...tejido, incluido: prenda?.material === tejido.nombre }));
    if (prenda && !lista.some((tejido) => tejido.incluido)) lista.unshift({ nombre: prenda.material, suplemento: 0, incluido: true });
    return lista;
  }

  suplementoTejido(nombre, prenda = null) {
    if (prenda && prenda.material === nombre) return 0;
    const tejido = this.#tarifas.tejidos.find((item) => item.nombre === nombre);
    if (!tejido) throw new ErrorValidacion(`El tejido «${nombre}» no está en el tarifario.`);
    return tejido.suplemento;
  }

  precioConfeccion(nombre) {
    const confeccion = this.#tarifas.confecciones.find((item) => item.nombre === nombre);
    if (!confeccion) throw new ErrorValidacion(`El tipo de confección «${nombre}» no existe.`);
    return confeccion.precio;
  }

  depurarDetalles(division, detalles, complementos) {
    const porId = new Map(complementos.map((complemento) => [complemento.id, complemento]));
    const retirados = [];
    const validos = [...new Set(detalles)].filter((id) => {
      const complemento = porId.get(id);
      if (complemento?.esCompatibleCon(division)) return true;
      if (complemento) retirados.push(complemento);
      return false;
    });
    return { detalles: validos, retirados };
  }

  calcular(config, { prenda = null, complementos = [] } = {}) {
    if (prenda && prenda.division !== config.division) throw new ErrorValidacion("La prenda base no corresponde al tipo de vestido elegido.");
    const lineas = [];
    lineas.push(prenda
      ? { concepto: `Precio base: ${prenda.nombre} (${prenda.codigo})`, monto: prenda.precio }
      : { concepto: `Precio base: ${etiquetaDivision(config.division).toLowerCase()}`, monto: this.#tarifas.precioBase[config.division] });

    const suplemento = this.suplementoTejido(config.tejido, prenda);
    if (suplemento > 0) lineas.push({ concepto: `Tejido: ${config.tejido}`, monto: suplemento });
    else if (prenda) lineas.push({ concepto: `Tejido: ${config.tejido}`, monto: 0, nota: "incluido" });

    const incluidos = new Set(prenda?.detallesIncluidos ?? []);
    const { detalles } = this.depurarDetalles(config.division, config.detalles ?? [], complementos);
    detalles.forEach((id) => {
      const complemento = complementos.find((item) => item.id === id);
      lineas.push(incluidos.has(id)
        ? { concepto: complemento.nombre, monto: 0, nota: "incluido" }
        : { concepto: complemento.nombre, monto: complemento.precio });
    });

    const confeccion = this.precioConfeccion(config.confeccion);
    if (confeccion > 0) lineas.push({ concepto: `Confección ${config.confeccion.toLowerCase()}`, monto: confeccion });

    return { lineas, total: lineas.reduce((suma, linea) => suma + linea.monto, 0) };
  }

  validarParaGuardar(config) {
    const problemas = [];
    if (!config.division) problemas.push("Elige el tipo de vestido.");
    if (!config.silueta) problemas.push("Elige una silueta.");
    if (!config.tejido) problemas.push("Elige un tejido.");
    if (!config.color) problemas.push("Elige un color.");
    if (!config.confeccion) problemas.push("Elige el tipo de confección.");
    if (requiereMedidas(config.confeccion)) {
      MEDIDAS.forEach(({ id, etiqueta, min, max }) => {
        const valor = config.medidas?.[id];
        if (!Number.isFinite(valor)) problemas.push(`Indica ${etiqueta.toLowerCase()} en centímetros.`);
        else if (valor < min || valor > max) problemas.push(`${etiqueta}: ${valor} cm no es una medida razonable (${min}–${max} cm).`);
      });
    }
    if (problemas.length) throw new ErrorValidacion(problemas[0], problemas);
  }
}
