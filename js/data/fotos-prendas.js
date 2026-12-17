export const VISTAS = ["frontal", "3-4", "perfil", "espalda", "detalle", "escena"];

const PARCIALES = { "XV-01": ["frontal", "espalda"] };

export const CON_FOTOS = new Set([
  "NOV-01", "NOV-02", "NOV-03", "NOV-04", "NOV-05", "NOV-06", "NOV-07", "NOV-08",
  "XV-01", "XV-02", "XV-03", "XV-04", "XV-05", "XV-06", "XV-07", "XV-08", "XV-09", "XV-10", "XV-11", "XV-12",
  "GAL-01", "GAL-02", "GAL-03", "GAL-04", "GAL-05", "GAL-06", "GAL-07", "GAL-08",
]);

export const vistasDe = (codigo) => (CON_FOTOS.has(codigo) ? PARCIALES[codigo] ?? VISTAS : []);

export const fotosDe = (codigo) => vistasDe(codigo).map((vista) => `img/prendas/${codigo}/${vista}.jpg`);

export const recorteDe = (codigo, vista = "3-4") =>
  (["frontal", "3-4"].includes(vista) && vistasDe(codigo).includes(vista) ? `img/prendas/${codigo}/${vista}.png` : null);

export const ENCUADRE_RECORTE = {
  "NOV-01": [0.0275, 0.9512, 0.4981], "NOV-02": [0.025, 0.9537, 0.6262], "NOV-03": [0.03, 0.9375, 0.5031], "NOV-04": [0.0387, 0.935, 0.5012], "NOV-05": [0.0663, 0.8662, 0.5029], "NOV-06": [0.025, 0.9562, 0.5078], "NOV-07": [0.0287, 0.9425, 0.5047], "NOV-08": [0.0338, 0.935, 0.5012],
  "XV-01": [0.0462, 0.9063, 0.5012], "XV-02": [0.0288, 0.9475, 0.5016], "XV-03": [0.0262, 0.9512, 0.4984], "XV-04": [0.0325, 0.935, 0.5016], "XV-05": [0.0362, 0.92, 0.5], "XV-06": [0.025, 0.9487, 0.5029], "XV-07": [0.0325, 0.94, 0.5062], "XV-08": [0.03, 0.9337, 0.5], "XV-09": [0.045, 0.91, 0.495], "XV-10": [0.0325, 0.9263, 0.5031], "XV-11": [0.055, 0.8912, 0.5016], "XV-12": [0.0425, 0.9288, 0.5],
  "GAL-01": [0.035, 0.9363, 0.5004], "GAL-02": [0.0225, 0.955, 0.5391], "GAL-03": [0.0213, 0.9625, 0.4906], "GAL-04": [0.025, 0.9537, 0.4966], "GAL-05": [0.0238, 0.96, 0.5], "GAL-06": [0.0262, 0.9475, 0.5391], "GAL-07": [0.03, 0.9425, 0.4919], "GAL-08": [0.02, 0.965, 0.4972],
};

export function encuadrarRecorte({ ancho, alto, fotoAncho, fotoAlto }, [arriba, altura, centro]) {
  const escala = Math.max(ancho / fotoAncho, alto / fotoAlto);
  const verAncho = fotoAncho * escala, verAlto = fotoAlto * escala;
  const x0 = (ancho - verAncho) / 2, y0 = (alto - verAlto) / 2;
  const pct = (valor, total) => `${((valor / total) * 100).toFixed(3)}%`;
  return {
    top: pct(y0 + arriba * verAlto, alto),
    height: pct(altura * verAlto, alto),
    left: pct(x0 + centro * verAncho, ancho),
    origen: `${pct(x0 + centro * verAncho, ancho)} ${pct(y0 + (arriba + altura) * verAlto, alto)}`,
  };
}

export const escenaDe = (prenda) => (vistasDe(prenda?.codigo).includes("escena") ? `img/prendas/${prenda.codigo}/escena.jpg` : null);

export const fotoCarrusel = (prenda) => escenaDe(prenda) ?? prenda?.imagenPrincipal ?? null;

export function prendasConEscena(prendas) {
  const conEscena = prendas.filter((prenda) => escenaDe(prenda));
  return conEscena.length ? conEscena : prendas.filter((prenda) => prenda.imagenPrincipal);
}

const CON_PORTADA = new Set(["COL-NOV-LUM", "COL-NOV-JAR", "COL-XV-ETO", "COL-XV-ROS", "COL-GAL-NUI", "COL-GAL-ROU"]);
export const portadaColeccionDe = (id) => (CON_PORTADA.has(id) ? `img/vitrina/${id}.jpg` : null);

const PORTADAS_CATALOGO = { "": "catalogo", novias: "novias", quinceaneras: "quinceaneras", "alta-costura": "alta-costura" };
export const portadaCatalogoDe = (division = "") => (division in PORTADAS_CATALOGO ? `img/catalogo/${PORTADAS_CATALOGO[division]}.jpg` : null);

const CON_FOTO_REVISTA = new Set([
  "TEC-01", "TEC-02", "TEC-03", "TEC-04", "TEC-05", "TEC-06",
  "EVT-01", "EVT-02", "EVT-03", "EVT-04",
  "ART-01", "ART-02", "ART-03", "ART-04", "ART-05", "ART-06",
]);
export const fotoRevistaDe = (id) => (CON_FOTO_REVISTA.has(id) ? `img/revista/${id}.jpg` : null);

const RESPALDO = {};

const esDeEjemplo = (url) => typeof url === "string" && url.startsWith("https://images.unsplash.com/");
const esPropiaAnterior = (codigo) => (url) => typeof url === "string" && url.startsWith(`img/prendas/${codigo}/`);

export function migrarFotos(datos) {
  for (const prenda of datos?.prendas ?? []) {
    const respaldo = RESPALDO[prenda?.codigo];
    if (respaldo && Array.isArray(prenda.imagenes) && prenda.imagenes.length && prenda.imagenes.every(esPropiaAnterior(prenda.codigo))) {
      prenda.imagenes = [...respaldo];
      continue;
    }
    if (!CON_FOTOS.has(prenda?.codigo) || !Array.isArray(prenda.imagenes) || !prenda.imagenes.length) continue;
    const anterior = esPropiaAnterior(prenda.codigo);
    if (prenda.imagenes.every((url) => esDeEjemplo(url) || anterior(url))) prenda.imagenes = fotosDe(prenda.codigo);
  }
  return datos;
}
