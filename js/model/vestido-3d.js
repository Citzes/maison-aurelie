import { MEDIDAS, tonoDe } from "./tarifario.js";

export const MEDIDAS_BASE = { busto: 88, cintura: 68, cadera: 94, estatura: 165 };

export const RESOLUCION = { lados: 144, filasFalda: 84, filasCorpino: 26, filasManiqui: 60, filasBanda: 6, filasVelo: 48 };

const limitar = (valor, min, max) => Math.min(max, Math.max(min, valor));
const mezcla = (a, b, t) => a + (b - a) * t;
const suave = (a, b, x) => { const t = limitar((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

export function medidasDe(medidas = {}) {
  return Object.fromEntries(MEDIDAS.map(({ id, min, max }) => {
    const valor = Number(medidas?.[id]);
    return [id, Number.isFinite(valor) && valor >= min && valor <= max ? valor : MEDIDAS_BASE[id]];
  }));
}

export function semiejeDe(perimetro, k) {
  const h = ((1 - k) / (1 + k)) ** 2;
  return perimetro / (Math.PI * (1 + k) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h))));
}

export function cuerpoDe(medidasCrudas) {
  const m = medidasDe(medidasCrudas);
  const H = m.estatura;
  const alto = {
    rodilla: 0.28 * H, finTorso: 0.455 * H, cadera: 0.52 * H, cintura: 0.615 * H, bajoBusto: 0.675 * H,
    busto: 0.72 * H, hombro: 0.815 * H, hombroAlto: 0.832 * H, cuelloBase: 0.848 * H, cuelloAlto: 0.878 * H,
  };
  const radio = { busto: semiejeDe(m.busto, 0.78), cintura: semiejeDe(m.cintura, 0.72), cadera: semiejeDe(m.cadera, 0.74) };
  radio.bajoBusto = mezcla(radio.cintura, radio.busto, 0.78) * 0.95;

  const claves = [
    [alto.finTorso, radio.cadera * 0.93, 0.78],
    [alto.cadera, radio.cadera, 0.74],
    [alto.cintura, radio.cintura, 0.72],
    [alto.bajoBusto, radio.bajoBusto, 0.74],
    [alto.busto, radio.busto, 0.78],
    [alto.hombro - 0.025 * H, radio.busto * 1.04, 0.64],
    [alto.hombro, radio.busto * 1.08, 0.52],
    [alto.hombroAlto, radio.busto * 0.72, 0.56],
    [alto.cuelloBase, radio.busto * 0.36, 0.95],
    [alto.cuelloAlto, radio.busto * 0.3, 1],
  ];
  return { medidas: m, H, alto, radio, claves };
}

export function cuerpoEn(cuerpo, y) {
  const c = cuerpo.claves;
  if (y <= c[0][0]) return { a: c[0][1], k: c[0][2] };
  if (y >= c[c.length - 1][0]) return { a: c[c.length - 1][1], k: c[c.length - 1][2] };
  let i = 0;
  while (y > c[i + 1][0]) i += 1;
  const p0 = c[Math.max(0, i - 1)], p1 = c[i], p2 = c[i + 1], p3 = c[Math.min(c.length - 1, i + 2)];
  const t = (y - p1[0]) / (p2[0] - p1[0]);
  const cr = (a, b, cc, d) => 0.5 * (2 * b + (-a + cc) * t + (2 * a - 5 * b + 4 * cc - d) * t * t + (-a + 3 * b - 3 * cc + d) * t * t * t);
  const a = cr(p0[1], p1[1], p2[1], p3[1]);
  return { a: limitar(a, Math.min(p1[1], p2[1]) * 0.94, Math.max(p1[1], p2[1]) * 1.04), k: mezcla(p1[2], p2[2], t * t * (3 - 2 * t)) };
}

export function piernasEn(cuerpo, y) {
  const { alto, radio, H } = cuerpo;
  if (y >= alto.finTorso) return cuerpoEn(cuerpo, y).a;
  const tobillo = 0.05 * H;
  if (y >= alto.rodilla) return mezcla(radio.cadera * 0.62, radio.cadera * 0.93, (y - alto.rodilla) / (alto.finTorso - alto.rodilla));
  return mezcla(radio.cadera * 0.44, radio.cadera * 0.62, limitar((y - tobillo) / (alto.rodilla - tobillo), 0, 1));
}

export const SILUETAS_3D = {
  "Ball gown": { vuelo: 3.3, forma: (s) => 1 - (1 - s) ** 2.6, pliegues: 15, hondo: 0.055, cola: 40, fondo: 0.93, escote: "corazon", mangas: true, basque: 0.05, volantes: "gradas" },
  "Princesa": { vuelo: 2.6, forma: (s) => 1 - (1 - s) ** 1.6, pliegues: 13, hondo: 0.05, cola: 48, fondo: 0.88, escote: "corazon", mangas: true },
  "Línea A": { vuelo: 2.0, forma: (s) => s, pliegues: 11, hondo: 0.04, cola: 16, fondo: 0.86, escote: "v" },
  "Sirena": { vuelo: 2.2, forma: null, pliegues: 12, hondo: 0.05, cola: 36, fondo: 0.86, escote: "corazon", volantes: "sirena" },
  "Columna": { vuelo: 1.14, forma: null, pliegues: 7, hondo: 0.014, cola: 0, fondo: 0.76, escote: "barco" },
  "Imperio": { vuelo: 1.85, forma: (s) => s ** 1.05, pliegues: 22, hondo: 0.028, cola: 12, fondo: 0.86, talleAlto: true, escote: "vHondo" },
};

export function siluetaDe(nombre = "") {
  if (SILUETAS_3D[nombre]) return nombre;
  const texto = String(nombre).toLowerCase();
  if (/ball/.test(texto)) return "Ball gown";
  if (/princesa|clásico|clasico/.test(texto)) return "Princesa";
  if (/sirena/.test(texto)) return "Sirena";
  if (/columna|slip|cóctel|coctel|recto/.test(texto)) return "Columna";
  if (/imperio/.test(texto)) return "Imperio";
  return "Línea A";
}

export const TELAS_3D = {
  "Satín de seda": { brillo: 0.55, dureza: 70, seda: 0.4, terciopelo: 0, transparencia: 1, patron: 0, destellos: 0, textura: "saten" },
  "Tul de seda": { brillo: 0.06, dureza: 12, seda: 0.05, terciopelo: 0, transparencia: 0.3, patron: 0, destellos: 0, textura: "tul" },
  "Encaje Chantilly": { brillo: 0.1, dureza: 16, seda: 0.05, terciopelo: 0, transparencia: 0.9, patron: 1, destellos: 0, textura: "encaje" },
  "Organza bordada": { brillo: 0.3, dureza: 40, seda: 0.12, terciopelo: 0, transparencia: 0.58, patron: 2, destellos: 0.1, textura: "bordado" },
  "Mikado": { brillo: 0.36, dureza: 28, seda: 0.2, terciopelo: 0, transparencia: 1, patron: 3, destellos: 0, textura: "mikado" },
  "Crepé de seda": { brillo: 0.07, dureza: 9, seda: 0.1, terciopelo: 0, transparencia: 1, patron: 0, destellos: 0, textura: "crepe" },
  "Terciopelo": { brillo: 0.03, dureza: 8, seda: 0, terciopelo: 1, transparencia: 1, patron: 0, destellos: 0, textura: "terciopelo" },
  "Tul brillante": { brillo: 0.12, dureza: 30, seda: 0.05, terciopelo: 0, transparencia: 0.36, patron: 0, destellos: 1, textura: "tul" },
  "Plumas y tul": { brillo: 0.05, dureza: 10, seda: 0.05, terciopelo: 0.3, transparencia: 0.42, patron: 4, destellos: 0, textura: "plumas" },
};

export function telaDe(nombre = "") {
  if (TELAS_3D[nombre]) return nombre;
  const texto = String(nombre).toLowerCase();
  if (/pluma/.test(texto)) return "Plumas y tul";
  if (/brillante|lentejuela|pedrer|plateado|perlas/.test(texto)) return "Tul brillante";
  if (/encaje/.test(texto)) return "Encaje Chantilly";
  if (/organza/.test(texto)) return "Organza bordada";
  if (/terciopelo/.test(texto)) return "Terciopelo";
  if (/mikado|tafet/.test(texto)) return "Mikado";
  if (/crep/.test(texto)) return "Crepé de seda";
  if (/tul/.test(texto)) return "Tul de seda";
  return "Satín de seda";
}

export function colorLineal(hex) {
  return [1, 3, 5].map((i) => (Number.parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2);
}

export function rejilla(filas, lados, punto, { cerrada = true } = {}) {
  const columnas = lados + 1;
  const cantidad = filas * columnas;
  const posiciones = new Float32Array(cantidad * 3);
  const sombras = new Float32Array(cantidad);
  const uvs = new Float32Array(cantidad * 2);
  for (let f = 0; f < filas; f += 1) {
    const v = filas === 1 ? 0 : f / (filas - 1);
    for (let c = 0; c < columnas; c += 1) {
      const u = c / lados;
      const [x, y, z, sombra = 1] = punto(v, cerrada && c === lados ? 0 : u, u);
      const i = f * columnas + c;
      posiciones.set([x, y, z], i * 3);
      sombras[i] = sombra;
      uvs.set([u, y], i * 2);
    }
  }
  const { normales, volteadas } = normalesDe(posiciones, filas, columnas, cerrada);

  const indices = new Uint16Array((filas - 1) * lados * 6);
  let n = 0;
  for (let f = 0; f < filas - 1; f += 1) {
    for (let c = 0; c < lados; c += 1) {
      const a = f * columnas + c, b = a + 1, d = a + columnas, e = d + 1;
      indices.set(volteadas ? [a, d, b, b, d, e] : [a, b, d, b, e, d], n);
      n += 6;
    }
  }
  return { posiciones, normales, sombras, uvs, indices, vertices: cantidad };
}

function normalesDe(p, filas, columnas, cerrada) {
  const normales = new Float32Array(p.length);
  const leer = (f, c) => {
    if (cerrada) c = ((c % (columnas - 1)) + (columnas - 1)) % (columnas - 1);
    else c = limitar(c, 0, columnas - 1);
    f = limitar(f, 0, filas - 1);
    const i = (f * columnas + c) * 3;
    return [p[i], p[i + 1], p[i + 2]];
  };
  let afuera = 0;
  for (let f = 0; f < filas; f += 1) {
    for (let c = 0; c < columnas; c += 1) {
      const [ax, ay, az] = leer(f, c + 1), [bx, by, bz] = leer(f, c - 1);
      const [cx, cy, cz] = leer(f + 1, c), [dx, dy, dz] = leer(f - 1, c);
      const du = [ax - bx, ay - by, az - bz], dv = [cx - dx, cy - dy, cz - dz];
      let nx = du[1] * dv[2] - du[2] * dv[1], ny = du[2] * dv[0] - du[0] * dv[2], nz = du[0] * dv[1] - du[1] * dv[0];
      const largo = Math.hypot(nx, ny, nz) || 1;
      nx /= largo; ny /= largo; nz /= largo;
      const i = (f * columnas + c) * 3;
      normales.set([nx, ny, nz], i);
      afuera += nx * p[i] + nz * p[i + 2];
    }
  }

  const volteadas = afuera < 0;
  if (volteadas) for (let i = 0; i < normales.length; i += 1) normales[i] = -normales[i];
  return { normales, volteadas };
}

const elipse = (a, k, theta) => [a * Math.sin(theta), a * k * Math.cos(theta)];

function unir(mallas) {
  const vertices = mallas.reduce((n, m) => n + m.vertices, 0);
  const posiciones = new Float32Array(vertices * 3), normales = new Float32Array(vertices * 3), uvs = new Float32Array(vertices * 2), sombras = new Float32Array(vertices);
  const indices = new Uint16Array(mallas.reduce((n, m) => n + m.indices.length, 0));
  let v = 0, i = 0;
  mallas.forEach((m) => {
    posiciones.set(m.posiciones, v * 3); normales.set(m.normales, v * 3); uvs.set(m.uvs, v * 2); sombras.set(m.sombras, v);
    for (let k = 0; k < m.indices.length; k += 1) indices[i + k] = m.indices[k] + v;
    v += m.vertices; i += m.indices.length;
  });
  return { posiciones, normales, sombras, uvs, indices, vertices };
}

function maniqui(cuerpo) {
  const { alto } = cuerpo;
  return rejilla(RESOLUCION.filasManiqui, RESOLUCION.lados, (v, u) => {
    const theta = u * Math.PI * 2;
    const y = mezcla(alto.finTorso, alto.cuelloAlto, v);
    const { a, k } = cuerpoEn(cuerpo, y);
    const [x, z] = elipse(a, k, theta);
    return [x, y, z, 1];
  });
}

export function cabezaEn(cuerpo, t) {
  const { H } = cuerpo;
  const abajo = 0.858 * H, arriba = H;
  const perfil = Math.max(0.03, Math.sin(Math.PI * t) ** 0.85 * (0.84 + 0.2 * t));
  return { y: abajo + (arriba - abajo) * (0.5 - 0.5 * Math.cos(Math.PI * t)), a: 0.046 * H * perfil, k: 1.26, dz: 0.008 * H * (1 - t) };
}
function cabeza(cuerpo) {
  return rejilla(26, 48, (v, u) => {
    const { y, a, k, dz } = cabezaEn(cuerpo, v);
    const [x, z] = elipse(a, k, u * Math.PI * 2);
    return [x, y, z + dz, 1];
  });
}

function tubo(camino, filas, lados, { desde = 0, hasta = 1, extra = 0, sombra = () => 1 } = {}) {
  return rejilla(filas, lados, (v, u) => {
    const w = mezcla(desde, hasta, v);
    const { p, rx, rz } = camino(w);
    const q = camino(Math.min(1, w + 0.01)).p, o = camino(Math.max(0, w - 0.01)).p;
    const T = normalizarV([q[0] - o[0], q[1] - o[1], q[2] - o[2]]);
    const S = normalizarV([T[1], -T[0], 0]);
    const B = [S[1] * T[2] - S[2] * T[1], S[2] * T[0] - S[0] * T[2], S[0] * T[1] - S[1] * T[0]];
    const f = u * Math.PI * 2, c = Math.cos(f) * (rx + extra), s = Math.sin(f) * (rz + extra);
    return [p[0] + S[0] * c + B[0] * s, p[1] + S[1] * c + B[1] * s, p[2] + S[2] * c + B[2] * s, sombra(w)];
  });
}
const normalizarV = (v) => { const l = Math.hypot(...v) || 1; return v.map((c) => c / l); };

function porNodos(nodos) {
  return (v) => {
    const n = nodos.length - 1, f = limitar(v, 0, 1) * n, i = Math.min(n - 1, Math.floor(f)), t = f - i;
    const p0 = nodos[Math.max(0, i - 1)], p1 = nodos[i], p2 = nodos[i + 1], p3 = nodos[Math.min(n, i + 2)];
    const cr = (j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t * t * t);
    return { p: [cr(0), cr(1), cr(2)], rx: Math.max(0.15, mezcla(p1[3], p2[3], t)), rz: Math.max(0.15, mezcla(p1[4], p2[4], t)) };
  };
}

export function brazoDe(cuerpo, forma, { crinolina = false, transparente = false } = {}) {
  const { alto, radio, H } = cuerpo;
  const e = H / 165, rb = radio.busto;
  const nodos = [
    [rb * 0.8, alto.hombro - 0.008 * H, -0.5, 0.6 * e, 0.6 * e],
    [rb * 0.93, alto.hombro - 0.006 * H, -0.5, 3.9 * e, 3.9 * e],
    [rb * 1.04, alto.hombro - 0.04 * H, -0.6, 4.1 * e, 4.3 * e],
    [rb * 1.06, 0.7 * H, -0.8, 3.4 * e, 3.6 * e],
    [rb * 1.07, alto.cintura + 0.004 * H, -1, 2.9 * e, 3.1 * e],
    [rb * 1.07, 0.56 * H, -0.2, 3.1 * e, 3.4 * e],
    [rb * 1.06, 0.492 * H, 0.9, 1.9 * e, 2.5 * e],
    [rb * 1.06, 0.458 * H, 1.3, 1.5 * e, 3.9 * e],
    [rb * 1.06, 0.412 * H, 1.6, 1.15 * e, 3.1 * e],
    [rb * 1.05, 0.386 * H, 1.6, 0.3 * e, 0.8 * e],
  ];
  const [px, py] = [nodos[1][0], nodos[1][1]];
  const girar = (a) => nodos.map(([x, y, z, rx, rz]) => {
    const dx = x - px, dy = y - py;
    return [px + dx * Math.cos(a) - dy * Math.sin(a), py + dx * Math.sin(a) + dy * Math.cos(a), z, rx, rz];
  });

  const talle = forma.talleAlto ? alto.bajoBusto : alto.cintura;
  const holgura = (1 + forma.hondo * 1.6) * (transparente ? 1.08 : 1.03);
  const gradas = forma.volantes === "gradas" && transparente ? 5 : 0;
  const libre = (y) => Math.max(y >= alto.finTorso ? cuerpoEn(cuerpo, y).a * 0.97 : 0, y < talle ? radioFalda(cuerpo, forma, y, { crinolina }) * holgura + gradas : 0) + 0.4;
  let angulo = 0.07;
  for (; angulo < 1.1; angulo += 0.01) {
    const camino = porNodos(girar(angulo));
    let cabe = true;
    for (let v = 0.3; v <= 1 && cabe; v += 0.02) { const { p, rx } = camino(v); cabe = p[0] - rx * 0.9 >= libre(p[1]); }
    if (cabe) break;
  }
  return porNodos(girar(angulo));
}
const espejo = (camino) => (v) => { const r = camino(v); return { ...r, p: [-r.p[0], r.p[1], r.p[2]] }; };
const ambos = (camino, hacer) => unir([hacer(camino), hacer(espejo(camino))]);

function piernas(cuerpo) {
  const { alto, radio, H } = cuerpo;
  const e = H / 165, rc = radio.cadera;
  const pierna = porNodos([
    [rc * 0.42, alto.finTorso + 0.03 * H, -0.5, 6 * e, 6.4 * e],
    [rc * 0.44, alto.finTorso - 0.02 * H, -0.3, 7 * e, 7.4 * e],
    [rc * 0.4, 0.37 * H, 0, 5.6 * e, 6 * e],
    [rc * 0.37, alto.rodilla, 0.3, 4.3 * e, 4.6 * e],
    [rc * 0.36, 0.19 * H, -0.4, 4.4 * e, 4.9 * e],
    [rc * 0.35, 0.1 * H, 0, 3 * e, 3.2 * e],
    [rc * 0.35, 0.05 * H, 0, 2.6 * e, 2.9 * e],
  ]);
  const pie = porNodos([
    [rc * 0.35, 0.045 * H, -4 * e, 0.5 * e, 0.5 * e],
    [rc * 0.35, 0.03 * H, -3.2 * e, 2.6 * e, 2.6 * e],
    [rc * 0.36, 0.022 * H, 2 * e, 3.4 * e, 2.4 * e],
    [rc * 0.37, 0.012 * H, 8 * e, 3.3 * e, 1.6 * e],
    [rc * 0.38, 0.006 * H, 11 * e, 0.4 * e, 0.3 * e],
  ]);
  const uno = (c) => tubo(c, 30, 20);
  return unir([ambos(pierna, uno), ambos(pie, (c) => tubo(c, 14, 16))]);
}

function plataforma(ancho, frente, atras) {
  const fondo = (frente + atras) / 2, centro = (frente - atras) / 2;
  return rejilla(10, 160, (v, u) => {
    const theta = u * Math.PI * 2;
    const c = Math.cos(theta), s = Math.sin(theta);
    const r = 1 / ((Math.abs(s) / ancho) ** 5 + (Math.abs(c) / fondo) ** 5) ** (1 / 5);
    const borde = v < 0.45;
    const radio = borde ? r : mezcla(r - 0.6, 0, ((v - 0.45) / 0.55) ** 1.5);
    const y = borde ? mezcla(-3.6, -0.6, v / 0.45) + 0.6 * Math.sin((v / 0.45) * Math.PI * 0.5) : 0;
    return [radio * s, y, centro + radio * c, 1];
  });
}

export function escote(cuerpo, theta, tipo = "corazon") {
  const { alto, H } = cuerpo;
  const phi = Math.atan2(Math.sin(theta), Math.cos(theta));
  const a = Math.abs(phi);
  if (tipo === "v" || tipo === "vHondo") {
    const fondoV = tipo === "vHondo" ? alto.busto - 0.006 * H : alto.busto + 0.012 * H;
    const tirante = alto.hombro - 0.028 * H, sisa = alto.busto + 0.042 * H, espalda = alto.busto + 0.022 * H;
    if (a < TIRANTES[0]) return mezcla(fondoV, tirante, (a / TIRANTES[0]) ** 1.15);
    if (a < Math.PI / 2) return mezcla(tirante, sisa, suave(TIRANTES[0], Math.PI / 2, a));
    if (a < TIRANTES[1]) return mezcla(sisa, tirante, suave(Math.PI / 2, TIRANTES[1], a));
    return mezcla(tirante, espalda, (a - TIRANTES[1]) / (Math.PI - TIRANTES[1]));
  }
  if (tipo === "barco") {
    const arriba = alto.hombro + 0.006 * H, sisa = alto.busto + 0.045 * H;
    const hombros = 1 - suave(0.92, 1.22, a) * (1 - suave(1.92, 2.22, a));
    return mezcla(sisa, arriba - 0.004 * H * Math.exp(-((phi / 0.5) ** 2)) - 0.006 * H * suave(2.2, 3, a), hombros);
  }
  const base = alto.busto + 0.03 * H;
  const corazon = 0.013 * H * Math.exp(-(((a - 0.42) / 0.22) ** 2)) - 0.03 * H * Math.exp(-((phi / 0.13) ** 2));
  const espalda = -0.038 * H * suave(1.2, 2.6, a);
  return base + corazon + espalda;
}

export const TIRANTES = [0.6, 2.55];

export function picoTalle(cuerpo, forma, theta) {
  if (!forma.basque) return 0;
  const phi = Math.abs(Math.atan2(Math.sin(theta), Math.cos(theta)));
  return forma.basque * cuerpo.H * Math.max(0, 1 - phi / 1.05) ** 1.5;
}

const LADOS_CORPINO = 240;
function corpino(cuerpo, forma) {
  const { alto } = cuerpo;
  const talle = (forma.talleAlto ? alto.bajoBusto : alto.cintura) - 1.2;
  return rejilla(RESOLUCION.filasCorpino, LADOS_CORPINO, (v, u) => {
    const theta = u * Math.PI * 2;
    const y = mezcla(talle - picoTalle(cuerpo, forma, theta), escote(cuerpo, theta, forma.escote), v);
    const { a, k } = cuerpoEn(cuerpo, y);
    const costura = 1 - 0.008 * Math.abs(Math.sin(theta * 4)) ** 10;
    const [x, z] = elipse((a + 0.45) * costura, k, theta);
    return [x, y, z, mezcla(0.82, 1, v)];
  });
}

function tirante(cuerpo, lado) {
  const { alto, radio, H } = cuerpo;
  const xs = lado * radio.busto * 0.57, y0 = alto.busto + 0.02 * H;
  const dentro = (y, z) => {
    const { a, k } = cuerpoEn(cuerpo, y);
    if (Math.abs(xs) >= a) return false;
    return Math.abs(z) < k * a * Math.sqrt(1 - (xs / a) ** 2);
  };
  const sobre = (beta) => {
    const dy = Math.sin(beta), dz = Math.cos(beta);
    let t0 = 0, t1 = 40;
    for (let i = 0; i < 26; i += 1) { const t = (t0 + t1) / 2; if (dentro(y0 + t * dy, t * dz)) t0 = t; else t1 = t; }
    return { c: [xs, y0 + (t0 + 0.75) * dy, (t0 + 0.75) * dz], n: [0, dy, dz] };
  };
  return rejilla(40, 12, (v, u) => {
    const { c, n } = sobre(mezcla(0.3, Math.PI - 0.3, v));
    const f = u * Math.PI * 2, ancho = 1.1 * Math.cos(f), grueso = 0.28 * Math.sin(f);
    return [c[0] + ancho, c[1] + n[1] * grueso, c[2] + n[2] * grueso, 1];
  });
}

export function radioFalda(cuerpo, forma, y, { crinolina = false, pico = 0 } = {}) {
  const { alto, radio } = cuerpo;

  const arriba = (forma.talleAlto ? alto.bajoBusto : alto.cintura) - pico;
  const s = limitar((arriba - y) / arriba, 0, 1);
  const inicio = (pico ? cuerpoEn(cuerpo, arriba).a : forma.talleAlto ? radio.bajoBusto : radio.cintura) + 0.6;
  const minimo = (y >= alto.finTorso ? cuerpoEn(cuerpo, y).a : piernasEn(cuerpo, y)) + 1;
  const vuelo = forma.vuelo * (crinolina && forma.vuelo > 1.5 ? 1.15 : 1);
  let r;
  if (forma === SILUETAS_3D.Sirena) {
    const rodilla = (arriba - alto.rodilla) / arriba;
    const abre = suave(rodilla - 0.1, 1, s) ** 1.35;
    r = mezcla(minimo + 0.4, vuelo * radio.cadera, abre);
    if (s < rodilla - 0.1) r = minimo + 0.4;
  } else if (forma === SILUETAS_3D.Columna) {

    r = y > alto.cadera ? minimo + 0.5 : (radio.cadera + 1.5) * (1 + (vuelo - 1.04) * (1 - y / alto.cadera));
  } else {
    r = inicio + (vuelo * radio.cadera - inicio) * forma.forma(s);
  }
  return Math.max(r, minimo);
}

function pliegueEn(pliegues, theta, s) {
  const fase = 0.6 * Math.sin(theta * 3) + s * 0.8 + 0.35 * Math.sin(theta * 2 + s * 2.2);
  const ola = Math.sin(pliegues * theta + fase);
  const cresta = Math.sign(ola) * Math.abs(ola) ** 0.7;
  const tamano = 0.72 + 0.28 * Math.sin(theta * 2 + 0.7) * Math.sin(theta * 5 + 2.1 + s);
  const fina = 0.12 * Math.sin((pliegues * 3 + 1) * theta + s * 5) * (1 - s) * suave(0.02, 0.25, s);
  return tamano * (0.76 * cresta + 0.2 * Math.sin((pliegues * 2 + 3) * theta + 1.7 + s * 1.3)) + fina;
}

function falda(cuerpo, forma, { crinolina = false, escala = 1, fondoExtra = 0, vaporosa = false } = {}) {
  const { alto, H } = cuerpo;
  const arriba = (forma.talleAlto ? alto.bajoBusto : alto.cintura) + 1;
  const cola = forma.cola * (H / 165);
  const fondoTalle = cuerpoEn(cuerpo, arriba).k;
  return rejilla(RESOLUCION.filasFalda, RESOLUCION.lados, (v, u) => {
    const theta = u * Math.PI * 2;
    const s = v;
    const frente = Math.max(0, Math.cos(theta));
    const pico = picoTalle(cuerpo, forma, theta);
    let y = mezcla(arriba - pico, 0.3, s);
    if (s > 0.9) y += 2.5 * frente ** 2 * suave(0.9, 1, s);
    const r = radioFalda(cuerpo, forma, y, { crinolina, pico }) * escala;
    const hondo = forma.hondo * (vaporosa ? 1.45 : 1) * suave(0.04, 1, s) ** 1.2;

    const pliegue = pliegueEn(forma.pliegues, theta, s);
    y = Math.max(0.15, y + 0.9 * pliegue * suave(0.93, 1, s));
    const k = mezcla(fondoTalle, forma.fondo, suave(0, 0.5, s)) + fondoExtra;
    let [x, z] = elipse(r * (1 + hondo * pliegue), k, theta);
    const espalda = Math.max(0, -Math.cos(theta)) ** 1.5;
    z -= cola * espalda * suave(0.5, 1, s) ** 2;
    const sombra = (1 - 0.32 * (hondo / Math.max(forma.hondo, 0.001)) * Math.max(0, -pliegue)) * mezcla(0.78, 1, suave(0, 6, y)) * mezcla(0.85, 1, suave(0, 0.12, s));
    return [x, y, z, sombra];
  });
}

function volante(cuerpo, forma, { desde, hasta, escala, ondas, abre, crinolina = false, filas = 22 }) {
  const { alto, H } = cuerpo;
  const talle = (forma.talleAlto ? alto.bajoBusto : alto.cintura) + 1;
  const cola = forma.cola * (H / 165);
  const fondoTalle = cuerpoEn(cuerpo, talle).k;
  return rejilla(filas, RESOLUCION.lados, (v, u) => {
    const theta = u * Math.PI * 2;
    const pico = picoTalle(cuerpo, forma, theta);
    const arriba = typeof desde === "function" ? desde(theta) : desde;
    let y = mezcla(arriba, hasta, v);
    const sG = limitar((talle - y) / (talle - 0.3), 0, 1);

    const pliegue = pliegueEn(ondas, theta + 0.4, 0.3 + 0.7 * v);
    const orilla = v ** 1.5;
    const r = radioFalda(cuerpo, forma, Math.max(y, 0.5), { crinolina, pico }) * escala * (1 + forma.hondo * 0.6 * pliegue * (0.4 + 0.6 * v)) + abre * orilla * (0.8 + 0.35 * pliegue) + 0.4;
    y += (0.7 + abre * 0.32) * pliegue * orilla;
    const ola = pliegue;
    const k = mezcla(fondoTalle, forma.fondo, suave(0, 0.5, sG));
    let [x, z] = elipse(r, k, theta);
    const espalda = Math.max(0, -Math.cos(theta)) ** 1.5;
    z -= cola * espalda * suave(0.5, 1, sG) ** 2;
    return [x, Math.max(0.4, y), z, mezcla(0.72, 1, suave(0, 0.4, v)) * (1 - 0.18 * Math.max(0, -ola) * orilla)];
  });
}

function banda(cuerpo, forma) {
  const { alto } = cuerpo;
  const centro = forma.talleAlto ? alto.bajoBusto : alto.cintura;
  return rejilla(RESOLUCION.filasBanda, RESOLUCION.lados, (v, u) => {
    const theta = u * Math.PI * 2;
    const y = centro - 2 + 4 * v;
    const { a, k } = cuerpoEn(cuerpo, y);
    const [x, z] = elipse(a + 1.5 + 0.35 * Math.sin(v * Math.PI), k, theta);
    return [x, y, z, 1];
  });
}

function caida(cuerpo, forma, { desde, hasta, ancho, abre, cola }) {
  const { H } = cuerpo;
  const colaCm = cola * (H / 165);
  return rejilla(RESOLUCION.filasVelo, 64, (v, u) => {
    const theta = Math.PI * (1 - abre) + u * Math.PI * 2 * abre;
    const y = mezcla(desde, hasta, v);
    const base = Math.max(radioFalda(cuerpo, forma, Math.max(y, 0.5)) * 1.06, cuerpoEn(cuerpo, Math.max(y, cuerpo.alto.finTorso)).a + 2);
    const r = mezcla(ancho, base, suave(0, 0.35, v)) + 1.5 * Math.sin(theta * 9 + v * 2) * v;
    let [x, z] = elipse(r, 0.92, theta);
    z -= colaCm * suave(0.45, 1, v) ** 2;
    return [x, y, z, mezcla(0.9, 1, v)];
  }, { cerrada: false });
}

function tiara(cuerpo) {
  return rejilla(5, 72, (v, u) => {
    const theta = mezcla(-1.45, 1.45, u);
    const t = 0.7 - 0.05 * Math.cos(theta);
    const { y, a, k, dz } = cabezaEn(cuerpo, t);
    const picos = 0.7 + 2.6 * Math.exp(-((theta / 0.24) ** 2)) + 1.3 * Math.abs(Math.sin(theta * 4.5)) ** 3 * Math.exp(-((theta / 1.1) ** 2));
    const alto = v * (0.9 + picos) * (cuerpo.H / 165);
    const r = (a + 0.35) * (1 - 0.06 * v);
    const [x, z] = elipse(r, k, theta);
    return [x, y + alto, z + dz - 0.4 * v, 1];
  }, { cerrada: false });
}

export const DETALLES_3D = {
  cinturon: "COMP-CINTURON", capa: "COMP-CAPA", veloLargo: "COMP-VELO-CAT", veloCorto: "COMP-VELO-COR",
  crinolina: "COMP-CRINOLINA", cristales: "COMP-CRISTALES", tiara: "COMP-TIARA", guantes: "COMP-GUANTES",
};

export function construirVestido(borrador = {}) {
  const cuerpo = cuerpoDe(borrador.medidas);
  const { alto, H } = cuerpo;
  const nombreSilueta = siluetaDe(borrador.silueta);
  const forma = SILUETAS_3D[nombreSilueta];
  const nombreTela = telaDe(borrador.tejido);
  const tela = TELAS_3D[nombreTela];
  const detalles = new Set(borrador.detalles ?? []);
  const crinolina = detalles.has(DETALLES_3D.crinolina);
  const transparente = tela.transparencia < 1;
  const tono = colorLineal(tonoDe(borrador.color ?? "Marfil"));
  const claro = tono.map((c) => mezcla(c, 1, 0.12));
  const destellos = Math.min(1, tela.destellos + (detalles.has(DETALLES_3D.cristales) ? 0.75 : 0));
  const opaca = { ...tela, transparencia: 1, color: tono, destellos };
  const deCorpino = { ...opaca, textura: tela.textura === "tul" ? "saten" : tela.textura };
  const laca = { tipo: "laca" };
  const piezas = [];

  piezas.push({ id: "maniqui", malla: maniqui(cuerpo), material: laca });
  piezas.push({ id: "cabeza", malla: cabeza(cuerpo), material: laca });
  piezas.push({ id: "piernas", malla: piernas(cuerpo), material: laca });
  const brazo = brazoDe(cuerpo, forma, { crinolina, transparente });
  piezas.push({ id: "brazos", malla: ambos(brazo, (c) => tubo(c, 64, 20)), material: laca });
  piezas.push({ id: "corpino", malla: corpino(cuerpo, forma), material: deCorpino });
  if (forma.mangas) {

    const manga = (c) => tubo((v) => {
      const r = c(v);
      const bulto = (0.3 + 0.7 * suave(0.02, 0.09, v)) * (1.14 + 0.2 * Math.sin(Math.PI * Math.min(1, v / 0.23)));
      return { ...r, rx: r.rx * bulto + 0.45, rz: r.rz * bulto + 0.45 };
    }, 14, 28, { desde: 0.02, hasta: 0.25, sombra: (v) => mezcla(1, 0.86, v / 0.25) });
    piezas.push({ id: "mangas", malla: ambos(brazo, manga), material: deCorpino });
  }
  if (forma.escote === "v" || forma.escote === "vHondo") piezas.push({ id: "tirantes", malla: unir([tirante(cuerpo, 1), tirante(cuerpo, -1)]), material: deCorpino });

  const nude = colorLineal("#d8b9a2");
  const forro = tela.patron === 1 ? tono.map((c, i) => mezcla(c, nude[i], 0.5)) : claro;
  if (transparente) {

    piezas.push({ id: "forro", malla: falda(cuerpo, forma, { crinolina, escala: 0.975, vaporosa: true }), material: { ...TELAS_3D["Satín de seda"], brillo: 0.18, dureza: 30, color: forro, transparencia: 1, destellos: 0, patron: 0, textura: "saten" } });
    piezas.push({ id: "capa1", malla: falda(cuerpo, forma, { crinolina, escala: 1.0, vaporosa: true }), material: { ...tela, color: tono, destellos } });
    piezas.push({ id: "capa2", malla: falda(cuerpo, forma, { crinolina, escala: 1.035, fondoExtra: 0.01, vaporosa: true }), material: { ...tela, color: tono, destellos } });
  } else {
    piezas.push({ id: "falda", malla: falda(cuerpo, forma, { crinolina }), material: opaca });
  }

  const deVolante = transparente ? { ...tela, color: tono, destellos } : opaca;
  const escalaVolante = (1 + forma.hondo * (transparente ? 1.6 : 1.05)) * (transparente ? 1.05 : 1.02);
  const talle = forma.talleAlto ? alto.bajoBusto : alto.cintura;
  if (forma.volantes === "gradas" && transparente) {

    piezas.push({ id: "volante1", malla: volante(cuerpo, forma, { desde: (theta) => talle + 0.6 - picoTalle(cuerpo, forma, theta), hasta: 0.47 * H, escala: escalaVolante, ondas: 11, abre: 3.5, crinolina }), material: deVolante });
    piezas.push({ id: "volante2", malla: volante(cuerpo, forma, { desde: 0.5 * H, hasta: 0.24 * H, escala: escalaVolante * 1.012, ondas: 15, abre: 4, crinolina }), material: deVolante });
  } else if (forma.volantes === "sirena") {
    piezas.push({ id: "volante1", malla: volante(cuerpo, forma, { desde: alto.rodilla - 0.01 * H, hasta: 0.15 * H, escala: escalaVolante, ondas: 19, abre: 4 }), material: deVolante });
    piezas.push({ id: "volante2", malla: volante(cuerpo, forma, { desde: 0.165 * H, hasta: 2.2, escala: escalaVolante * 1.01, ondas: 23, abre: 4.5 }), material: deVolante });
  }

  if (detalles.has(DETALLES_3D.cinturon)) piezas.push({ id: "cinturon", malla: banda(cuerpo, forma), material: { tipo: "pedreria" } });
  if (detalles.has(DETALLES_3D.guantes)) {

    piezas.push({ id: "guantes", malla: ambos(brazo, (c) => tubo(c, 46, 20, { desde: 0.3, hasta: 1, extra: 0.22 })), material: { ...TELAS_3D["Satín de seda"], color: tono, transparencia: 1, destellos: 0 } });
  }
  if (detalles.has(DETALLES_3D.tiara)) piezas.push({ id: "tiara", malla: tiara(cuerpo), material: { tipo: "pedreria" } });
  if (detalles.has(DETALLES_3D.capa)) {
    piezas.push({ id: "capa", malla: caida(cuerpo, forma, { desde: alto.hombro, hasta: 0.4, ancho: cuerpo.radio.busto * 1.12, abre: 0.56, cola: forma.cola + 8 }), material: { ...TELAS_3D["Tul de seda"], color: claro, transparencia: 0.5, destellos: 0 } });
  }
  const blanco = colorLineal("#fbf8f2");
  const nuca = 0.95 * H, anchoVelo = 0.064 * H;
  if (detalles.has(DETALLES_3D.veloLargo)) {
    piezas.push({ id: "velo", malla: caida(cuerpo, forma, { desde: nuca, hasta: 0.3, ancho: anchoVelo, abre: 0.5, cola: forma.cola + 22 }), material: { ...TELAS_3D["Tul de seda"], color: blanco, transparencia: 0.3, destellos: 0 } });
  } else if (detalles.has(DETALLES_3D.veloCorto)) {
    piezas.push({ id: "velo", malla: caida(cuerpo, forma, { desde: nuca, hasta: alto.cintura - 4, ancho: anchoVelo, abre: 0.5, cola: 0 }), material: { ...TELAS_3D["Tul de seda"], color: blanco, transparencia: 0.34, destellos: 0 } });
  }

  let ancho = 0, lados = 0, frente = 0, atras = 0;
  piezas.forEach(({ malla }) => {
    for (let i = 0; i < malla.posiciones.length; i += 3) {
      ancho = Math.max(ancho, Math.hypot(malla.posiciones[i], malla.posiciones[i + 2]));
      lados = Math.max(lados, Math.abs(malla.posiciones[i]));
      if (malla.posiciones[i + 1] < 12) { frente = Math.max(frente, malla.posiciones[i + 2]); atras = Math.max(atras, -malla.posiciones[i + 2]); }
    }
  });
  const placa = { ancho: Math.max(lados * 0.86 + 5, 34), frente: Math.max(frente + 5, 30), atras: Math.max(atras + 5, 30) };
  piezas.push({ id: "plataforma", malla: plataforma(placa.ancho, placa.frente, placa.atras), material: { tipo: "cristal" } });

  const barrido = Math.hypot(placa.ancho, Math.max(placa.frente, placa.atras)) * 0.86;
  return { piezas, alto: H, ancho, lados: Math.max(lados, barrido * 0.7), frente: placa.frente, silueta: nombreSilueta, tela: nombreTela, cuerpo, forma };
}
