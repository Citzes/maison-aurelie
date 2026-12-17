import { cuerpoDe, cuerpoEn, radioFalda, escote, picoTalle, TIRANTES, SILUETAS_3D, siluetaDe, telaDe, DETALLES_3D } from "./vestido-3d.js";

export const ALTO_LIENZO = 560;
const SUELO = 538;
const TIARA = "COMP-TIARA";
const TELAS_TRANSPARENTES = new Set(["Tul de seda", "Tul brillante", "Encaje Chantilly", "Organza bordada", "Plumas y tul"]);
const GUANTES = "COMP-GUANTES";

const f = (n) => (Math.round(n * 10) / 10).toString();
const mezcla = (a, b, t) => a + (b - a) * t;

export function curva(p, { cerrada = false, seguir = false } = {}) {
  if (p.length < 2) return "";
  const n = p.length;
  let d = `${seguir ? "L" : "M"}${f(p[0][0])} ${f(p[0][1])}`;
  const tramos = cerrada ? n : n - 1;
  for (let i = 0; i < tramos; i += 1) {
    const p0 = p[cerrada ? (i - 1 + n) % n : Math.max(i - 1, 0)], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[cerrada ? (i + 2) % n : Math.min(i + 2, n - 1)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return cerrada ? `${d} Z` : d;
}
const unir = (...tramos) => tramos.map((p, i) => curva(p, { seguir: i > 0 })).join(" ") + " Z";
const linea = (a, b) => `M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])}`;

function azarCon(semilla) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function extremidad(centro, anchos) {
  const izq = [], der = [];
  centro.forEach((p, i) => {
    const a = centro[Math.max(i - 1, 0)], b = centro[Math.min(i + 1, centro.length - 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    const nx = -dy / l, ny = dx / l;
    izq.push([p[0] + nx * anchos[i], p[1] + ny * anchos[i]]);
    der.push([p[0] - nx * anchos[i], p[1] - ny * anchos[i]]);
  });
  return { d: curva([...izq, ...der.reverse()], { cerrada: true }), izq, der: der.reverse() };
}

export function figurin(config = {}) {
  const cuerpo = cuerpoDe(config.medidas);
  const { alto, H, radio } = cuerpo;
  const nombreSilueta = siluetaDe(config.silueta);
  const forma = SILUETAS_3D[nombreSilueta];
  const detalles = new Set(config.detalles ?? []);
  const crinolina = detalles.has(DETALLES_3D.crinolina);
  const veloLargo = detalles.has(DETALLES_3D.veloLargo), veloCorto = detalles.has(DETALLES_3D.veloCorto);
  const talle = forma.talleAlto ? alto.bajoBusto : alto.cintura;
  const arriba = talle + 1;
  const cola = forma.cola * (H / 165);
  const rFalda = (y) => radioFalda(cuerpo, forma, Math.max(y, 0.3), { crinolina }) * (1 + forma.hondo * 0.5);
  const rBajo = rFalda(0.3);
  const anchoTorso = (y) => cuerpoEn(cuerpo, y).a + 0.45;

  const cabezaAlto = 0.118 * H;
  const tope = alto.cuelloAlto + cabezaAlto + (detalles.has(TIARA) ? 0.025 * H : 0.006 * H);
  const s = (SUELO - 22) / tope;
  const anchoMax = Math.max(rBajo * 1.06 + cola * 0.3, radio.busto * 1.1 + 12, veloLargo ? rBajo * 0.98 + cola * 0.4 + 4 : 0, detalles.has(DETALLES_3D.capa) ? rBajo * 1.0 + cola * 0.22 + 3 : 0);
  const ancho = Math.max(300, Math.ceil((anchoMax * s + 16) * 2));
  const cx = ancho / 2;
  const X = (x) => cx + x * s, Y = (y) => SUELO - y * s;

  const hRx = 0.041 * H, hRy = 0.057 * H;
  const hY = alto.cuelloAlto + hRy * 0.82;
  const cabezaPts = [];
  for (let i = 0; i < 28; i += 1) {
    const t = (i / 28) * Math.PI * 2;
    const abajo = Math.cos(t) < 0 ? 1 : 0;
    const angosta = abajo ? 1 - 0.24 * (-Math.cos(t)) ** 1.6 : 1;
    cabezaPts.push([X(Math.sin(t) * hRx * angosta), Y(hY + Math.cos(t) * hRy)]);
  }
  const cabeza = curva(cabezaPts, { cerrada: true });
  const peloPts = [];
  for (let i = 0; i <= 16; i += 1) {
    const t = -Math.PI * 0.56 + (i / 16) * Math.PI * 1.12;
    peloPts.push([X(Math.sin(t) * (hRx + 0.7)), Y(hY + 0.12 * hRy + Math.cos(t) * (hRy * 0.98 + 0.7))]);
  }
  const frente = [[X(hRx * 0.62), Y(hY + hRy * 0.42)], [X(hRx * 0.1), Y(hY + hRy * 0.62)], [X(-hRx * 0.5), Y(hY + hRy * 0.5)]];
  const pelo = unir(peloPts, frente);

  const monoC = [X(-hRx * 0.78), Y(hY - hRy * 0.5)];
  const mono = curva(Array.from({ length: 18 }, (_, i) => {
    const t = (i / 18) * Math.PI * 2;
    return [monoC[0] + Math.cos(t) * hRx * 0.5 * s, monoC[1] + Math.sin(t) * hRy * 0.34 * s];
  }), { cerrada: true });

  const mechones = [0.75, 0.35, -0.05, -0.45].map((k) => curva([
    [X(hRx * k), Y(hY + hRy * 0.45)], [X(hRx * (k * 0.6 - 0.25)), Y(hY + hRy * 0.62)], [X(-hRx * 0.72 + k * 0.6), Y(hY + hRy * 0.05)], [X(-hRx * 0.8), Y(hY - hRy * 0.35)],
  ]));

  const cara = [];
  const labios = null;

  const cuelloR = cuerpoEn(cuerpo, alto.cuelloAlto).a * 0.92;
  const hombroX = radio.busto * 1.06, hombroY = alto.hombro - 0.6;
  const tipoEscote = forma.escote;
  const escoteEn = (t) => escote(cuerpo, t, tipoEscote);
  const escoteLado = escoteEn(Math.PI / 2);
  const piel = unir(
    [[X(-cuelloR), Y(hY - hRy * 0.55)], [X(-cuelloR), Y(alto.cuelloBase + 1)], [X(-cuelloR * 1.9), Y(alto.hombroAlto - 0.6)], [X(-hombroX * 0.9), Y(hombroY + 0.4)], [X(-hombroX), Y(hombroY - 2)], [X(-anchoTorso(escoteLado) - 0.3), Y(escoteLado - 3)], [X(0), Y(Math.min(escoteLado, escoteEn(0)) - 3)]],
    [[X(anchoTorso(escoteLado) + 0.3), Y(escoteLado - 3)], [X(hombroX), Y(hombroY - 2)], [X(hombroX * 0.9), Y(hombroY + 0.4)], [X(cuelloR * 1.9), Y(alto.hombroAlto - 0.6)], [X(cuelloR), Y(alto.cuelloBase + 1)], [X(cuelloR), Y(hY - hRy * 0.55)]],
  );
  const lineasCuello = [-1, 1].map((l) => curva([[X(l * cuelloR), Y(hY - hRy * 0.62)], [X(l * cuelloR * 0.98), Y(alto.cuelloBase + 2)], [X(l * cuelloR * 1.6), Y(alto.hombroAlto - 0.2)], [X(l * hombroX * 0.82), Y(hombroY + 0.5)], [X(l * hombroX * 1.02), Y(hombroY - 1.6)]]));
  const claviculas = [-1, 1].map((l) => curva([[X(l * cuelloR * 0.5), Y(alto.cuelloBase - 2.4)], [X(l * cuelloR * 1.5), Y(alto.cuelloBase - 2)], [X(l * hombroX * 0.66), Y(alto.hombro - 0.6)]]));

  const conGuantes = detalles.has(GUANTES);
  const largoBrazo = 0.186 * H, largoAnte = 0.146 * H, largoMano = 0.1 * H;
  const brazos = [-1, 1].map((l) => {
    const hombro = [l * (hombroX - 3.2), hombroY - 2.2];
    const codo = [l * (hombroX + 3.6), hombro[1] - largoBrazo];
    const muneca = [l * (hombroX + 3.2), codo[1] - largoAnte];
    const punta = [l * (hombroX + 2.2), muneca[1] - largoMano];
    const centro = [hombro, [mezcla(hombro[0], codo[0], 0.5), mezcla(hombro[1], codo[1], 0.5)], codo, [mezcla(codo[0], muneca[0], 0.5), mezcla(codo[1], muneca[1], 0.5)], muneca,
      [mezcla(muneca[0], punta[0], 0.45), mezcla(muneca[1], punta[1], 0.45)], punta].map(([x, y]) => [X(x), Y(y)]);
    const anchos = [3.5, 2.9, 2.2, 2.1, 1.55, 1.95, 0.6].map((w) => w * s);
    const forma2 = extremidad(centro, anchos);
    let guante = null;
    if (conGuantes) {

      const desde = 1.5;
      const tramo = centro.slice(desde | 0), tramosAnchos = anchos.slice(desde | 0).map((w) => w + 0.35 * s);
      tramo[0] = [mezcla(centro[1][0], centro[2][0], 0.3), mezcla(centro[1][1], centro[2][1], 0.3)];
      guante = extremidad(tramo, tramosAnchos).d;
    }
    return { d: forma2.d, guante, mano: [X(muneca[0]), Y(muneca[1])] };
  });

  const desdeCorpino = talle - 1.2;
  const profundidad = (a) => a * 0.72 * s * 0.14;
  const cinturaPts = (y, a, conPico = false) => Array.from({ length: 13 }, (_, i) => {
    const t = Math.PI / 2 - (i / 12) * Math.PI;
    return [X(a * Math.sin(t)), Y(y) + profundidad(a) * Math.cos(t) + (conPico ? picoTalle(cuerpo, forma, t) * s : 0)];
  });
  const escotePts = Array.from({ length: 41 }, (_, i) => {
    const t = -Math.PI / 2 + (i / 40) * Math.PI;
    const y = escoteEn(t);
    return [X(anchoTorso(y) * Math.sin(t)), Y(y) + profundidad(anchoTorso(y)) * Math.cos(t) * 0.6];
  });
  const lado = (l) => Array.from({ length: 7 }, (_, i) => {
    const y = mezcla(desdeCorpino, escoteLado, l < 0 ? 1 - i / 6 : i / 6);
    return [X(l * anchoTorso(y)), Y(y)];
  });
  const aCint = anchoTorso(desdeCorpino);

  const ladoIzq = lado(-1).reverse();
  const corpino = {
    d: unir(ladoIzq, escotePts, lado(1).reverse(), cinturaPts(desdeCorpino, aCint, true)),
    escote: escotePts,
    costuras: [-1, 1].map((l) => {
      const yPico = escoteEn(l * 0.42);
      return curva([[X(l * anchoTorso(yPico) * Math.sin(0.42)), Y(yPico) + 2], [X(l * anchoTorso(alto.bajoBusto) * 0.42), Y(alto.bajoBusto)], [X(l * aCint * 0.4), Y(desdeCorpino) + profundidad(aCint) * 0.9]]);
    }),
    ballenas: [0, -0.72, 0.72].map((k) => {
      const yTop = escoteEn(k * 0.2) - (k === 0 ? 3.5 : 6);
      return curva([[X(k * anchoTorso(yTop) * 0.9), Y(yTop)], [X(k * aCint * 0.86), Y(desdeCorpino) + profundidad(aCint) * Math.cos(k) + picoTalle(cuerpo, forma, k * 0.6) * s * 0.9]]);
    }),
    sombras: Array.from({ length: 7 }, (_, i) => {
      const y = mezcla(desdeCorpino + 1.5, alto.busto - 1, i / 6);
      const a = anchoTorso(y);
      return linea([X(a * 0.66), Y(y)], [X(a * 0.92), Y(y) + 5]);
    }),
    bajoBusto: [-1, 1].map((l) => curva([[X(l * anchoTorso(alto.bajoBusto) * 0.2), Y(alto.bajoBusto + 1.2)], [X(l * anchoTorso(alto.bajoBusto) * 0.5), Y(alto.bajoBusto - 0.4)], [X(l * anchoTorso(alto.bajoBusto) * 0.8), Y(alto.bajoBusto + 1.4)]])),

    drapeado: [1, 2, 3].map((k) => {
      const y = escoteEn(0) - 1 - k * 2.1, w = anchoTorso(y) * (0.62 - k * 0.09);
      return curva([[X(-w), Y(y + 1.2)], [X(-w * 0.45), Y(y - 0.6 - k * 0.3)], [X(0), Y(y - 1 - k * 0.45)], [X(w * 0.45), Y(y - 0.6 - k * 0.3)], [X(w), Y(y + 1.2)]]);
    }),
  };

  const tirantes = tipoEscote === "v" || tipoEscote === "vHondo" ? [-1, 1].map((l) => {
    const yb = escoteEn(l * TIRANTES[0]), xb = anchoTorso(yb) * Math.sin(TIRANTES[0]) * l;
    const xt = l * radio.busto * 0.57, yt = alto.hombroAlto - 1.2, w = 0.75;
    return curva([[X(xb - w), Y(yb - 2)], [X(xt - w), Y(yt)], [X(xt + w), Y(yt + 0.2)], [X(xb + w), Y(yb - 2)]], { cerrada: true });
  }) : null;

  const mangas = forma.mangas ? [-1, 1].map((l) => curva([
    [X(l * (hombroX - 5.2)), Y(hombroY - 0.4)], [X(l * (hombroX - 0.6)), Y(hombroY + 1.3)], [X(l * (hombroX + 3.2)), Y(hombroY - 1.8)],
    [X(l * (hombroX + 4.4)), Y(hombroY - 6.2)], [X(l * (hombroX + 3.2)), Y(hombroY - 8.4)], [X(l * (hombroX + 1.2)), Y(hombroY - 7.5)],
    [X(l * (hombroX - 0.8)), Y(hombroY - 8.6)], [X(l * (hombroX - 2.8)), Y(hombroY - 6.8)], [X(l * (hombroX - 4.8)), Y(hombroY - 3.6)],
  ], { cerrada: true })) : null;

  const dBajo = rBajo * s * 0.15;
  const levante = 2.2 * s;
  const yPx = (y) => Y(y) - dBajo * (1 - y / arriba) ** 2;
  const bajoY = (x) => SUELO - dBajo + dBajo * Math.sqrt(Math.max(0, 1 - (x / (rBajo * s)) ** 2)) - levante * Math.exp(-((x / (0.28 * rBajo * s)) ** 2));
  const muestras = 34;
  const ladoFalda = (l) => Array.from({ length: muestras + 1 }, (_, i) => {
    const y = mezcla(arriba, 0.3, i / muestras);
    return [X(l * rFalda(y)), yPx(y)];
  });
  const nValles = Math.max(3, Math.round(forma.pliegues / 2));
  const angulos = Array.from({ length: nValles }, (_, i) => -Math.PI / 2 + ((i + 0.5) / nValles) * Math.PI);
  const valles = angulos.map((a) => { const x = rBajo * s * Math.sin(a); return [cx + x, bajoY(x)]; });

  const bajo = [];
  const extremoDer = [cx + rBajo * s, bajoY(rBajo * s)], extremoIzq = [cx - rBajo * s, bajoY(-rBajo * s)];
  const puntosBajo = [extremoDer, ...[...valles].reverse(), extremoIzq];
  for (let i = 0; i < puntosBajo.length - 1; i += 1) {
    const [a, b] = [puntosBajo[i], puntosBajo[i + 1]];
    const abomba = Math.abs(a[0] - b[0]) * 0.2 + 1.5;
    for (let k = 0; k < 6; k += 1) {
      const t = k / 6;
      bajo.push([mezcla(a[0], b[0], t), mezcla(a[1], b[1], t) + Math.sin(t * Math.PI) * abomba]);
    }
  }
  bajo.push(extremoIzq);
  const aTalle = anchoTorso(talle) + 0.6;
  const faldaD = unir(ladoFalda(1), bajo, ladoFalda(-1).reverse(), cinturaPts(arriba + 0.4, aTalle).reverse());

  const inicioPliegue = nombreSilueta === "Sirena" ? alto.rodilla + 6 : nombreSilueta === "Columna" ? alto.cadera - 6 : arriba - 0.12 * arriba;
  const azarPliegue = azarCon(nValles * 7 + Math.round(arriba));
  const pliegues = angulos.map((a, i) => {
    const fr = Math.sin(a) * 0.98;
    const pts = [];
    const desde = inicioPliegue - (azarPliegue() * 0.22) * inicioPliegue * (nombreSilueta === "Columna" ? 0 : 1) * (i % 2 ? 1 : 0.4);
    for (let k = 0; k <= 10; k += 1) {
      const y = mezcla(desde, 1.5, k / 10);
      pts.push([X(fr * rFalda(y)) + Math.sin(k * 0.7 + i) * 0.8, yPx(y)]);
    }
    pts.push(valles[i]);
    return curva(pts);
  });
  const crestas = angulos.slice(0, -1).map((a, i) => {
    const fr = Math.sin((a + angulos[i + 1]) / 2) * 0.96;
    return curva(Array.from({ length: 8 }, (_, k) => {
      const y = mezcla(mezcla(inicioPliegue, 1, 0.22), 4, k / 7);
      return [X(fr * rFalda(y)), yPx(y)];
    }));
  });

  const grada = (desde, hasta, escala, ondas, abre) => {
    const rG = (y) => rFalda(y) * escala;
    const ladoG = (l) => Array.from({ length: 13 }, (_, i) => {
      const t = i / 12, y = mezcla(desde, hasta, t);
      return [X(l * (rG(y) + abre * t ** 1.5)), yPx(y)];
    });
    const rH = (rG(hasta) + abre) * s, dE = rH * 0.15, yH = yPx(hasta);
    const n = ondas * 6;
    const orilla = Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n, x = mezcla(rH, -rH, t), u = x / rH;
      return [cx + x, yH + dE * Math.sqrt(Math.max(0, 1 - u * u)) + 3.2 * Math.abs(Math.sin(t * Math.PI * ondas)) ** 0.7];
    });
    const pliegues = Array.from({ length: ondas - 1 }, (_, k) => {
      const t = (k + 1) / ondas, x = mezcla(rH, -rH, t), u = x / rH;
      const yb = yH + dE * Math.sqrt(Math.max(0, 1 - u * u));
      const alto2 = (yb - Y(desde)) * (0.35 + 0.25 * ((k * 7) % 3) / 2);
      return curva([[cx + x * 0.94, yb - alto2], [cx + x * 0.98, yb - alto2 * 0.45], [cx + x, yb + 0.5]]);
    });
    return { d: unir(ladoG(1), orilla, ladoG(-1).reverse(), cinturaPts(desde, rG(desde)).reverse()), orilla: curva(orilla), pliegues };
  };
  let gradas = [];
  if (forma.volantes === "gradas" && TELAS_TRANSPARENTES.has(telaDe(config.tejido))) {
    gradas = [grada(talle + 0.6, 0.47 * H, 1.05, 9, 3.5), grada(0.5 * H, 0.24 * H, 1.07, 12, 4)];
  } else if (forma.volantes === "sirena") {
    gradas = [grada(alto.rodilla - 0.01 * H, 0.15 * H, 1.04, 14, 4), grada(0.165 * H, 1.2, 1.05, 17, 4.5)];
  }

  const azarFrunce = azarCon(17);
  const frunces = nombreSilueta === "Imperio" ? Array.from({ length: 15 }, (_, i) => {
    const t = -0.86 + (i / 14) * 1.72, y0 = arriba + 0.2, a = rFalda(y0) * 0.96;
    const largo = 5 + azarFrunce() * 6;
    return curva([[X(a * Math.sin(t)), Y(y0) + profundidad(a) * Math.cos(t)], [X(rFalda(y0 - largo) * 0.96 * Math.sin(t)), yPx(y0 - largo)]]);
  }) : [];

  const azarSombra = azarCon(Math.round(rBajo * 10) + nValles);
  const sombrasFalda = [];
  for (let grupoS = 0; grupoS < 3; grupoS += 1) {
    const centro = mezcla(inicioPliegue - 4, 10, 0.2 + grupoS * 0.32 + (azarSombra() - 0.5) * 0.1);
    const cuantos = 3 + Math.floor(azarSombra() * 3);
    for (let k = 0; k < cuantos; k += 1) {
      const y = centro - k * (2.2 + azarSombra() * 1.2);
      if (y < 2 || y > arriba - 4) continue;
      const r = rFalda(y), x0 = r * (0.8 + azarSombra() * 0.06);
      sombrasFalda.push(curva([[X(x0), yPx(y)], [X(mezcla(x0, r * 0.97, 0.6)), yPx(y) + 3], [X(r * 0.97), yPx(y) + 6 + azarSombra() * 3]]));
    }
  }
  angulos.forEach((a, i) => {
    if (Math.sin(a) < 0.1 || i % 2) return;
    for (let k = 0; k < 2; k += 1) {
      const y = 10 - k * 3.5, fr = Math.sin(a) * 0.98;
      const x = X(fr * rFalda(y)) + 2.5;
      sombrasFalda.push(linea([x, yPx(y)], [x + 3.5, yPx(y) + 7]));
    }
  });
  const capaTul = curva([...ladoFalda(1).map(([x, y]) => [cx + (x - cx) * 1.035, y + 1]), ...bajo.map(([x, y]) => [cx + (x - cx) * 1.035, y + 2.5]), ...ladoFalda(-1).reverse().map(([x, y]) => [cx + (x - cx) * 1.035, y + 1])], { cerrada: true });
  const bordeIzq = curva(ladoFalda(-1).slice(2));

  const colaD = cola > 20 ? curva([
    [cx - rBajo * s * 0.92, SUELO - dBajo * 1.3], [cx - (rBajo + cola * 0.16) * s, SUELO - dBajo * 0.35], [cx - (rBajo + cola * 0.1) * s, SUELO + 3], [cx, SUELO + 5],
    [cx + (rBajo + cola * 0.1) * s, SUELO + 3], [cx + (rBajo + cola * 0.16) * s, SUELO - dBajo * 0.35], [cx + rBajo * s * 0.92, SUELO - dBajo * 1.3],
  ], { cerrada: true }) : null;
  const zapatos = [-1, 1].map((l) => curva([[cx + l * 2.2 * s, SUELO - levante * 0.4], [cx + l * 3.4 * s, SUELO + 2], [cx + l * 4.4 * s, SUELO + 4.5], [cx + l * 1.6 * s, SUELO + 3]], { cerrada: true }));

  let cinturon = null;
  if (detalles.has(DETALLES_3D.cinturon)) {
    const a = anchoTorso(talle) + 0.7, alto2 = 1.7;
    const arribaB = cinturaPts(talle + alto2, a), abajoB = cinturaPts(talle - alto2, a).reverse();
    const cuentas = Array.from({ length: 21 }, (_, i) => {
      const t = Math.PI / 2 - (i / 20) * Math.PI;
      return [X(a * Math.sin(t)), Y(talle) + profundidad(a) * Math.cos(t), 0.75 + 0.35 * Math.cos(t)];
    });
    cinturon = { d: unir(arribaB, abajoB), cuentas, broche: [X(0), Y(talle) + profundidad(a)] };
  }
  let tiara = null;
  if (detalles.has(TIARA)) {
    const puntos = [];
    const picos = 9;
    for (let i = 0; i <= picos * 2; i += 1) {
      const t = -0.95 + (i / (picos * 2)) * 1.9;
      const base = [X(Math.sin(t) * (hRx + 0.9)), Y(hY + hRy * 0.55 + Math.cos(t) * hRy * 0.48)];
      const alto3 = i % 2 === 1 ? (1.2 + 1.6 * Math.cos(t * 1.6) ** 2) * s : 0;
      puntos.push([base[0], base[1] - alto3]);
    }
    tiara = { d: curva(puntos), joyas: puntos.filter((_, i) => i % 2 === 1) };
  }
  let velo = null;
  if (veloLargo || veloCorto) {
    const corona = hY + hRy * 0.55;
    const hasta = veloLargo ? -1.5 : talle - 3;
    const anchoV = veloLargo ? rBajo * 0.98 + cola * 0.4 : radio.busto * 1.75;
    const lados2 = (l) => Array.from({ length: 9 }, (_, i) => {
      const t = i / 8;
      return [X(l * mezcla(hRx * 0.9, anchoV, t ** (veloLargo ? 1.25 : 0.9))), Y(mezcla(corona, hasta, t))];
    });
    const fondoV = Array.from({ length: 9 }, (_, i) => {
      const t = i / 8;
      const x = mezcla(anchoV, -anchoV, t);
      return [X(x), Y(hasta) + Math.sin(t * Math.PI) * (veloLargo ? 10 : 5) + Math.sin(t * Math.PI * 7) * 1.5];
    });
    velo = {
      d: unir(lados2(-1), fondoV.reverse(), lados2(1).reverse()),
      lineas: [-0.7, -0.35, 0.35, 0.7].map((k) => curva(Array.from({ length: 6 }, (_, i) => {
        const t = i / 5;
        return [X(k * mezcla(hRx * 0.6, anchoV * 0.95, t ** 1.2) + Math.sin(t * 4 + k) * 0.6), Y(mezcla(corona - 2, hasta + 2, t))];
      }))),
      borde: curva([...lados2(-1)].concat(fondoV.slice().reverse().map(([x, y]) => [x, y - 3]), lados2(1).reverse())),
    };
  }
  let capa = null;
  if (detalles.has(DETALLES_3D.capa)) {
    const anchoC = rBajo * 1.0 + cola * 0.22;
    const lados3 = (l) => Array.from({ length: 9 }, (_, i) => {
      const t = i / 8;
      return [X(l * mezcla(hombroX * 0.95, anchoC, t ** 1.35)), Y(mezcla(hombroY, -1.5, t))];
    });
    capa = {
      d: unir(lados3(-1), lados3(1).reverse()),
      lineas: [-0.82, -0.6, 0.6, 0.82].map((k) => curva(Array.from({ length: 6 }, (_, i) => {
        const t = i / 5;
        return [X(k * mezcla(hombroX * 0.9, anchoC * 0.98, t ** 1.35)), Y(mezcla(hombroY - 6, 0, t))];
      }))),
    };
  }

  const semilla = [...`${nombreSilueta}${config.tejido ?? ""}`].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const dentro = (n, azar, { desde = 1, hasta = arriba, conCorpino = true } = {}) => {
    const puntos = [];
    for (let i = 0; i < n; i += 1) {
      const enCorpino = conCorpino && azar() < 0.22;
      const y = enCorpino ? mezcla(desdeCorpino + 1, alto.busto, azar()) : mezcla(desde, hasta, azar() ** 0.8);
      const r = enCorpino ? anchoTorso(y) : rFalda(y);
      const x = (azar() * 2 - 1) * r * 0.9;
      puntos.push([X(x), enCorpino ? Y(y) : yPx(y) - 2, azar()]);
    }
    return puntos;
  };
  const brillos = dentro(30, azarCon(semilla));
  const destellos = dentro(140, azarCon(semilla + 1));
  const ramitos = dentro(26, azarCon(semilla + 2), { desde: 5 });

  const plumas = dentro(90, azarCon(semilla + 3), { desde: arriba * 0.3 });

  return {
    ancho, alto: ALTO_LIENZO, cx, suelo: SUELO, escala: s,
    silueta: nombreSilueta, tela: telaDe(config.tejido),
    cabeza, pelo, mono, mechones, cara, labios, piel, lineasCuello, claviculas, brazos,
    corpino, tirantes, mangas, escote: tipoEscote,
    falda: { d: faldaD, capaTul, bajo, pliegues, crestas, sombras: sombrasFalda, bordeIzq, cola: colaD, radioBajo: rBajo * s, gradas, frunces },
    sombraSuelo: { cx, cy: SUELO + 2, rx: (rBajo * 1.12 + cola * 0.25) * s, ry: Math.max(8, dBajo * 0.9) },
    zapatos, cinturon, tiara, velo, capa, brillos, destellos, ramitos, plumas,
  };
}
