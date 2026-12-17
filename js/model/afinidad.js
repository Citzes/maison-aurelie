import { normalizar } from "./texto.js";

const FAMILIAS_SILUETA = [
  ["princesa", "ball gown", "princesa moderna", "clasico"],
  ["linea a", "coctel", "imperio"],
  ["sirena", "columna", "slip dress"],
];

const FAMILIAS_COLOR = {
  blancos: ["marfil", "blanco", "perla"],
  dorados: ["champagne", "oro", "nude"],
  rosas: ["rosa", "rosado", "coral", "fucsia"],
  rojos: ["rojo", "burdeos", "carmin", "rubi"],
  morados: ["lila", "lavanda", "morado"],
  azules: ["azul"],
  verdes: ["verde", "esmeralda"],
  negros: ["negro"],
  platas: ["plata", "plateado"],
};

const VECINAS = [["blancos", "dorados"], ["blancos", "platas"], ["dorados", "rosas"]];

const PALABRAS_VACIAS = new Set(["de", "y", "con"]);
const palabras = (texto) => normalizar(texto ?? "").split(/\s+/).filter((p) => p && !PALABRAS_VACIAS.has(p));

export function familiasDeColor(nombre) {
  const texto = normalizar(nombre ?? "");
  return Object.keys(FAMILIAS_COLOR).filter((familia) => FAMILIAS_COLOR[familia].some((clave) => texto.includes(clave)));
}

const familiaSilueta = (silueta) => FAMILIAS_SILUETA.findIndex((grupo) => grupo.includes(normalizar(silueta ?? "")));

export function puntosSilueta(elegida, prenda) {
  if (normalizar(elegida) === normalizar(prenda)) return 4;
  const familia = familiaSilueta(elegida);
  return familia >= 0 && familia === familiaSilueta(prenda) ? 2 : 0;
}

export function puntosColor(elegido, prenda) {
  if (normalizar(elegido) === normalizar(prenda)) return 3;
  const a = familiasDeColor(elegido);
  const b = familiasDeColor(prenda);
  if (a.some((familia) => b.includes(familia))) return 2;
  return VECINAS.some(([x, y]) => (a.includes(x) && b.includes(y)) || (a.includes(y) && b.includes(x))) ? 0.5 : 0;
}

export function puntosTela(tejido, material) {
  const elegida = palabras(tejido);
  const delVestido = palabras(material);
  const comunes = elegida.filter((p) => delVestido.includes(p)).length;
  if (!comunes) return 0;
  return comunes === elegida.length ? 3 : 2;
}

export function recomendarParaBorrador(prendas, borrador, { total = 0, limite = 3 } = {}) {
  const detalles = new Set(borrador.detalles ?? []);
  return prendas
    .filter((prenda) => prenda.activa !== false && prenda.division === borrador.division && prenda.codigo !== borrador.prendaBase)
    .map((prenda) => {
      const silueta = puntosSilueta(borrador.silueta, prenda.silueta);
      const color = puntosColor(borrador.color, prenda.color);
      const tela = puntosTela(borrador.tejido, prenda.material);
      const compatibles = (prenda.complementosCompatibles ?? []).filter((id) => detalles.has(id)).length;
      const extras = Math.min(2, compatibles * 0.75);
      const precio = total > 0 ? -Math.min(1, Math.abs(prenda.precio - total) / total) : 0;

      const motivos = [
        [silueta, silueta === 4 ? "Misma silueta" : "Silueta parecida"],
        [color, color === 3 ? "Mismo color" : "Tono parecido"],
        [tela, tela === 3 ? "Misma tela" : "Tela parecida"],
      ].filter(([valor]) => valor >= 2).sort((a, b) => b[0] - a[0]);
      return { prenda, puntos: silueta + color + tela + extras + precio, motivo: motivos[0]?.[1] ?? null };
    })
    .sort((a, b) => b.puntos - a.puntos || a.prenda.precio - b.prenda.precio)
    .slice(0, limite);
}
