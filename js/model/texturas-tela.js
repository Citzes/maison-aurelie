export const TEXTURAS_TELA = {
  saten: { lado: 256, escala: 7, relieve: 0.18 },
  mikado: { lado: 256, escala: 2.4, relieve: 0.45 },
  crepe: { lado: 256, escala: 3.5, relieve: 0.55 },
  terciopelo: { lado: 256, escala: 9, relieve: 0.3 },
  tul: { lado: 256, escala: 4, relieve: 0.35 },
  encaje: { lado: 512, escala: 15, relieve: 0.9 },
  bordado: { lado: 512, escala: 17, relieve: 0.8 },
  lino: { lado: 256, escala: 4, relieve: 0.5 },
  marmol: { lado: 256, escala: 70, relieve: 0.05 },
  plumas: { lado: 512, escala: 24, relieve: 0.8 },
};

function azarCon(semilla) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash(i, j, s) {
  let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
const suave = (t) => t * t * (3 - 2 * t);

function ruido(x, y, cx, cy, s) {
  const fx = x * cx, fy = y * cy;
  const i = Math.floor(fx), j = Math.floor(fy);
  const tx = suave(fx - i), ty = suave(fy - j);
  const ix = ((i % cx) + cx) % cx, jx = ((j % cy) + cy) % cy;
  const i2 = (ix + 1) % cx, j2 = (jx + 1) % cy;
  const a = hash(ix, jx, s), b = hash(i2, jx, s), c = hash(ix, j2, s), d = hash(i2, j2, s);
  return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
}
function fbm(x, y, cx, cy, octavas, s) {
  let total = 0, peso = 0.5, suma = 0;
  for (let o = 0; o < octavas; o += 1) {
    total += peso * ruido(x, y, cx << o, cy << o, s + o * 17);
    suma += peso; peso *= 0.5;
  }
  return total / suma;
}

function lienzo(lado) {
  return { lado, alto: new Float32Array(lado * lado), mascara: new Float32Array(lado * lado), tono: new Float32Array(lado * lado).fill(0.5) };
}

function sellar(l, cx, cy, radio, fn) {
  const { lado } = l, r = Math.ceil(radio) + 1, x0 = Math.round(cx), y0 = Math.round(cy);
  for (let y = -r; y <= r; y += 1) {
    for (let x = -r; x <= r; x += 1) {
      const v = fn(x0 + x - cx, y0 + y - cy);
      if (!v) continue;
      const px = (((x0 + x) % lado) + lado) % lado, py = (((y0 + y) % lado) + lado) % lado;
      const i = py * lado + px;
      if (v[1] >= l.mascara[i]) { l.alto[i] = Math.max(l.alto[i], v[0]); l.mascara[i] = v[1]; if (v[2] !== undefined) l.tono[i] = v[2]; }
    }
  }
}

const CORDON = 1.7;
function florEncaje(l, cx, cy, R, petalos, giro) {
  sellar(l, cx, cy, R + 3, (dx, dy) => {
    const r = Math.hypot(dx, dy), a = Math.atan2(dy, dx) + giro;
    const lobulo = Math.abs(Math.cos((a * petalos) / 2));
    const borde = R * (0.58 + 0.42 * lobulo ** 0.6);
    const centro = R * 0.24;
    if (Math.abs(r - borde) < CORDON) return [1, 1, 0.66];
    if (Math.abs(r - centro) < CORDON * 0.9) return [1, 1, 0.66];
    if (r < centro) return [0.7, 0.95, 0.6];
    if (r < borde && lobulo < 0.07) return [0.9, 1, 0.62];
    if (r < borde) return [0.45 + 0.2 * (Math.abs(Math.sin(a * petalos * 2.5)) < 0.1), 0.86, 0.56];
    return null;
  });
}
function hojaEncaje(l, cx, cy, largo, ancho, angulo, relleno = 0.86) {
  const c = Math.cos(angulo), s = Math.sin(angulo);
  sellar(l, cx, cy, largo + 3, (dx, dy) => {
    const u = dx * c + dy * s, v = -dx * s + dy * c;
    const media = ancho * Math.sqrt(Math.max(0, 1 - (u / largo) ** 2)) * (1 - 0.35 * (u / largo));
    if (Math.abs(u) > largo + 1.5) return null;
    const fuera = Math.abs(v) - media;
    if (Math.abs(fuera) < CORDON) return [1, 1, 0.66];
    if (fuera < 0) return Math.abs(v) < 0.9 ? [0.85, 1, 0.62] : [0.5, relleno, 0.56];
    return null;
  });
}
function tallo(l, x0, y0, largo, angulo, curva, grosor = 1.4) {
  let x = x0, y = y0, a = angulo;
  for (let t = 0; t < largo; t += 0.8) {
    a += curva / largo * 0.8;
    x += Math.cos(a) * 0.8; y += Math.sin(a) * 0.8;
    sellar(l, x, y, grosor + 1, (dx, dy) => (Math.hypot(dx, dy) < grosor ? [0.95, 1, 0.64] : null));
  }
  return [x, y, a];
}
function punto(l, x, y, r) { sellar(l, x, y, r + 1, (dx, dy) => (Math.hypot(dx, dy) < r ? [0.8, 1, 0.64] : null)); }

function encaje(lado) {
  const l = lienzo(lado), azar = azarCon(31);
  const k = lado / 512;
  const flores = [[0.18, 0.2], [0.68, 0.12], [0.42, 0.55], [0.9, 0.62], [0.12, 0.82], [0.62, 0.9]];
  for (const [fx, fy] of flores) {
    const cx = (fx + (azar() - 0.5) * 0.06) * lado, cy = (fy + (azar() - 0.5) * 0.06) * lado;
    const R = (30 + azar() * 16) * k;

    for (let t = 0; t < 5; t += 1) {
      const ang = (t / 5) * Math.PI * 2 + azar() * 0.9;
      const largo = (40 + azar() * 40) * k;
      const [x, y, a] = tallo(l, cx + Math.cos(ang) * R * 0.9, cy + Math.sin(ang) * R * 0.9, largo, ang, (azar() - 0.5) * 3);

      const medio = largo * 0.5;
      const [mx, my, ma] = [cx + Math.cos(ang) * (R + medio * 0.9), cy + Math.sin(ang) * (R + medio * 0.9), ang];
      hojaEncaje(l, mx + Math.cos(ma + 1.2) * 9 * k, my + Math.sin(ma + 1.2) * 9 * k, (10 + azar() * 4) * k, (4.5 + azar() * 1.5) * k, ma + 0.9);
      hojaEncaje(l, x + Math.cos(a) * 12 * k, y + Math.sin(a) * 12 * k, (14 + azar() * 7) * k, (6 + azar() * 2) * k, a);
      if (t % 2 === 0) florEncaje(l, x + Math.cos(a + 1.6) * 16 * k, y + Math.sin(a + 1.6) * 16 * k, (9 + azar() * 5) * k, 5, azar() * 6.28);
      for (let p = 0; p < 5; p += 1) punto(l, x + (azar() - 0.5) * 34 * k, y + (azar() - 0.5) * 34 * k, (1.4 + azar()) * k);
    }
    florEncaje(l, cx, cy, R, 5 + Math.floor(azar() * 3), azar() * 6.28);
  }

  const P = 8;
  for (let y = 0; y < lado; y += 1) {
    for (let x = 0; x < lado; x += 1) {
      const i = y * lado + x;
      if (l.mascara[i] > 0) continue;
      const a = (x + y) % P, b = (((x - y) % P) + P) % P;
      const hilo = Math.min(a, P - a) < 0.9 || Math.min(b, P - b) < 0.9;
      l.alto[i] = hilo ? 0.2 : 0; l.mascara[i] = hilo ? 0.4 : 0; l.tono[i] = 0.46;
    }
  }
  return l;
}

function bordado(lado) {
  const l = lienzo(lado), azar = azarCon(57), k = lado / 512;
  const ramos = 16;
  for (let n = 0; n < ramos; n += 1) {
    const cx = ((n % 4) + 0.5 + (Math.floor(n / 4) % 2) * 0.5 + (azar() - 0.5) * 0.3) / 4 * lado;
    const cy = (Math.floor(n / 4) + 0.5 + (azar() - 0.5) * 0.3) / 4 * lado;
    const R = (15 + azar() * 9) * k, petalos = 5 + Math.floor(azar() * 2), giro = azar() * 6.28;
    for (let t = 0; t < 2; t += 1) {
      const ang = giro + t * Math.PI + (azar() - 0.5);
      const [x, y, a] = tallo(l, cx, cy, (26 + azar() * 16) * k, ang, (azar() - 0.5) * 2, 1.1 * k + 0.4);
      hojaEncaje(l, x, y, (9 + azar() * 4) * k, (4 + azar() * 1.5) * k, a, 1);
    }

    sellar(l, cx, cy, R * 1.2 + 2, (dx, dy) => {
      const r = Math.hypot(dx, dy), a = Math.atan2(dy, dx) + giro;
      const borde = R * (0.45 + 0.55 * Math.abs(Math.cos((a * petalos) / 2)) ** 0.8);
      if (r > borde) return null;
      const centroP = Math.round((a * petalos) / (2 * Math.PI)) * (2 * Math.PI) / petalos;
      const puntada = 0.5 + 0.5 * Math.sin((-dx * Math.sin(centroP - giro) + dy * Math.cos(centroP - giro)) * 2.2);
      return r < R * 0.2 ? [0.9, 1, 0.7] : [0.55 + 0.4 * puntada, 1, 0.6 + 0.08 * puntada];
    });
    for (let p = 0; p < 5; p += 1) punto(l, cx + (azar() - 0.5) * 70 * k, cy + (azar() - 0.5) * 70 * k, (1.6 + azar()) * k);
  }

  for (let i = 0; i < l.mascara.length; i += 1) if (l.mascara[i] > 0) l.mascara[i] = 1;
  return l;
}

function plumas(lado) {
  const l = lienzo(lado), azar = azarCon(83), k = lado / 512;

  for (let y = 0; y < lado; y += 1) {
    for (let x = 0; x < lado; x += 1) {
      const P = 8, fila = Math.floor(y / (P / 2));
      const xx = (x + (fila % 2) * (P / 2)) % P, yy = y % (P / 2);
      if (Math.min(xx, P - xx) < 1 || yy < 0.9) { const i = y * lado + x; l.alto[i] = 0.3; l.mascara[i] = 0.6; }
    }
  }
  const cantidad = 34;
  for (let n = 0; n < cantidad; n += 1) {
    const cx = ((n % 6) + 0.5 + (Math.floor(n / 6) % 2) * 0.5 + (azar() - 0.5) * 0.6) / 6 * lado;
    const cy = (Math.floor(n / 6) + 0.5 + (azar() - 0.5) * 0.5) / 6 * lado;
    const largo = (62 + azar() * 34) * k, ancho = (12 + azar() * 7) * k;
    const angulo = -Math.PI / 2 + (azar() - 0.5) * 0.9, curva = (azar() - 0.5) * 0.5;
    const c = Math.cos(angulo), s = Math.sin(angulo), fase = azar() * 6.28;
    sellar(l, cx, cy, largo + ancho, (dx, dy) => {
      const u = dx * c + dy * s, w0 = -dx * s + dy * c;
      const t = u / largo;
      if (t < -0.05 || t > 1) return null;
      const w = w0 - curva * largo * t * t;
      const media = ancho * Math.max(0, Math.sin(Math.PI * Math.min(1, t * 1.05 + 0.02))) ** 0.7 * (1 - 0.25 * t);
      const deshilache = 0.78 + 0.22 * Math.sin(u * 0.9 + w * 0.3 + fase) * Math.sin(u * 0.37 + fase);
      if (Math.abs(w) < 0.85 * k + 0.35 && t < 0.97) return [1, 1, 0.66];
      if (Math.abs(w) > media * deshilache) return null;
      const barba = 0.5 + 0.5 * Math.sin((u + Math.abs(w) * 1.5) * 1.35 / k);
      const borde = 1 - Math.abs(w) / (media + 1e-3);
      return [0.35 + 0.45 * barba * borde, 0.72 + 0.28 * barba * borde ** 0.5, 0.58 + 0.08 * barba];
    });
  }
  return l;
}

function porPixel(lado, fn) {
  const l = lienzo(lado);
  for (let y = 0; y < lado; y += 1) {
    for (let x = 0; x < lado; x += 1) {
      const [alto, mascara, tono] = fn(x / lado, y / lado, x, y);
      const i = y * lado + x;
      l.alto[i] = alto; l.mascara[i] = mascara; l.tono[i] = tono;
    }
  }
  return l;
}
const TAU = Math.PI * 2;
const GENERADORES = {

  saten: (lado) => porPixel(lado, (u, v) => {
    const onda = fbm(u, v, 2, 6, 3, 3);
    return [0.6 * onda + 0.08 * Math.sin(TAU * u * 48), 1, 0.5 + 0.05 * (onda - 0.5)];
  }),

  mikado: (lado) => porPixel(lado, (u, v) => {
    const sarga = 0.5 + 0.5 * Math.sin(TAU * (u + v) * 20);
    const nudo = fbm(u, v, 3, 12, 2, 5);
    return [0.7 * sarga + 0.5 * nudo, 1, 0.5 + 0.1 * (sarga - 0.5) + 0.08 * (nudo - 0.5)];
  }),

  crepe: (lado) => porPixel(lado, (u, v) => {
    const g = fbm(u, v, 14, 14, 3, 9), arruga = Math.abs(fbm(u, v, 6, 6, 2, 13) - 0.5) * 2;
    return [0.6 * g + 0.4 * (1 - arruga), 1, 0.5 + 0.06 * (g - 0.5)];
  }),

  terciopelo: (lado) => porPixel(lado, (u, v) => {
    const pelo = fbm(u, v, 4, 4, 4, 21);
    return [0.5 * pelo + 0.1 * hash(Math.floor(u * lado), Math.floor(v * lado), 2), 1, 0.5 + 0.3 * (pelo - 0.5)];
  }),

  tul: (lado) => porPixel(lado, (u, v, x, y) => {
    const P = 8, fila = Math.floor(y / (P / 2));
    const xx = (x + (fila % 2) * (P / 2)) % P, yy = y % (P / 2);
    const hilo = Math.min(xx, P - xx) < 1 || yy < 0.9;
    return [hilo ? 0.8 : 0, hilo ? 1 : 0, 0.5];
  }),

  lino: (lado) => porPixel(lado, (u, v, x, y) => {
    const n = 32, cx = Math.floor(u * n), cy = Math.floor(v * n);
    const fx = u * n - cx, fy = v * n - cy;
    const trama = (cx + cy) % 2 === 0 ? Math.sin(Math.PI * fy) : Math.sin(Math.PI * fx);
    const slub = fbm(u, v, 2, 16, 2, 41);
    return [0.75 * trama + 0.25 * slub, 1, 0.5 + 0.12 * (slub - 0.5) + 0.04 * trama];
  }),

  marmol: (lado) => porPixel(lado, (u, v) => {
    const t = fbm(u, v, 3, 3, 5, 61);
    const veta = Math.abs(Math.sin(TAU * (u * 2 + v) + t * 9)) ** 0.25;
    return [0.2 * t, 1, 0.5 - 0.28 * (1 - veta) + 0.06 * (t - 0.5)];
  }),
  encaje,
  bordado,
  plumas,
};

export function generarTextura(tipo) {
  const info = TEXTURAS_TELA[tipo];
  if (!info) throw new Error(`Textura desconocida: ${tipo}`);
  const { lado } = info;
  const l = GENERADORES[tipo](lado);
  const { alto } = l;
  const leer = (x, y) => alto[(((y % lado) + lado) % lado) * lado + (((x % lado) + lado) % lado)];

  const gx = new Float32Array(lado * lado), gy = new Float32Array(lado * lado);
  let maximo = 1e-6;
  for (let y = 0; y < lado; y += 1) {
    for (let x = 0; x < lado; x += 1) {
      const i = y * lado + x;
      gx[i] = (leer(x + 1, y) - leer(x - 1, y)) / 2;
      gy[i] = (leer(x, y + 1) - leer(x, y - 1)) / 2;
      maximo = Math.max(maximo, Math.abs(gx[i]), Math.abs(gy[i]));
    }
  }
  const datos = new Uint8Array(lado * lado * 4);
  const byte = (v) => Math.max(0, Math.min(255, Math.round(v)));
  for (let i = 0; i < lado * lado; i += 1) {
    datos[i * 4] = byte(128 + (gx[i] / maximo) * 127);
    datos[i * 4 + 1] = byte(128 + (gy[i] / maximo) * 127);
    datos[i * 4 + 2] = byte(l.tono[i] * 255);
    datos[i * 4 + 3] = byte(l.mascara[i] * 255);
  }
  return { lado, datos, escala: info.escala, relieve: info.relieve };
}
