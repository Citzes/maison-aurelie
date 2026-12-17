import { construirVestido } from "../model/vestido-3d.js";
import { generarTextura } from "../model/texturas-tela.js";

const TRANSICION = 750;
const GIRO_SOLO = 0.32;
const PAUSA_GIRO = 2600;
const ALTO_REFERENCIA = 185;

const VERTICES = `
attribute vec3 aPos; attribute vec3 aNor; attribute vec2 aUv; attribute float aSombra;
uniform mat4 uModelo; uniform mat4 uVista; uniform mat4 uProy;
varying vec3 vPos; varying vec3 vPosM; varying vec3 vNorM; varying vec2 vUv; varying float vSombra;
void main() {
  vec4 p = uVista * uModelo * vec4(aPos, 1.0);
  vPos = p.xyz; vPosM = aPos; vNorM = aNor; vUv = aUv; vSombra = aSombra;
  gl_Position = uProy * p;
}`;

const FRAGMENTOS = `
precision highp float;
varying vec3 vPos; varying vec3 vPosM; varying vec3 vNorM; varying vec2 vUv; varying float vSombra;
uniform mat3 uNormal;
uniform vec3 uColor; uniform vec4 uTela; uniform vec4 uTela2; uniform float uTipo; uniform float uTiempo;
uniform sampler2D uTex; uniform vec3 uTexInfo;
float azar(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 tonos(vec3 c) { c = (c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14); return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2)); }
vec3 estudio(vec3 R) {
  vec3 c = mix(vec3(0.16, 0.14, 0.13), vec3(0.85, 0.82, 0.78), smoothstep(-0.35, 0.45, R.y));
  c += vec3(2.4, 2.25, 2.0) * smoothstep(0.82, 0.93, dot(R, normalize(vec3(-0.55, 0.6, 0.62))));
  c += vec3(1.3, 1.25, 1.2) * smoothstep(0.86, 0.95, dot(R, normalize(vec3(0.85, 0.25, 0.4))));
  return c;
}
vec4 textura(vec3 p, vec3 n, out vec3 grad) {
  vec3 w = pow(abs(n), vec3(8.0)); w /= (w.x + w.y + w.z + 1e-5);
  vec4 tx = texture2D(uTex, p.zy / uTexInfo.x), ty = texture2D(uTex, p.xz / uTexInfo.x), tz = texture2D(uTex, p.xy / uTexInfo.x);
  vec2 gx = tx.rg * 2.0 - 1.0, gy = ty.rg * 2.0 - 1.0, gz = tz.rg * 2.0 - 1.0;
  grad = w.x * vec3(0.0, gx.y, gx.x) + w.y * vec3(gy.x, 0.0, gy.y) + w.z * vec3(gz.x, gz.y, 0.0);
  return tx * w.x + ty * w.y + tz * w.z;
}
void main() {
  if (uTipo > 5.5 && uTipo < 6.5) {
    float a = pow(1.0 - smoothstep(0.0, 1.0, length(vUv)), 1.6) * 0.42;
    gl_FragColor = vec4(0.0, 0.0, 0.0, a); return;
  }
  vec3 Nm = normalize(vNorM); if (!gl_FrontFacing) Nm = -Nm;
  vec4 tex = vec4(0.5, 0.5, 0.5, 1.0);
  if (uTexInfo.z > 0.5) {
    vec3 grad; tex = textura(vPosM, Nm, grad);
    Nm = normalize(Nm - uTexInfo.y * (grad - Nm * dot(grad, Nm)));
  }
  vec3 N = normalize(uNormal * Nm);
  vec3 V = normalize(-vPos);
  vec3 Tm = cross(vec3(0.0, 1.0, 0.0), Nm); Tm = length(Tm) > 1e-3 ? normalize(Tm) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(uNormal * Tm);
  vec3 L1 = normalize(vec3(-0.55, 0.6, 0.62)); vec3 C1 = vec3(1.0, 0.95, 0.88) * 1.15;
  vec3 L2 = normalize(vec3(0.8, 0.2, 0.45));  vec3 C2 = vec3(0.78, 0.84, 0.95) * 0.42;
  vec3 L3 = normalize(vec3(0.25, 0.45, -0.85)); vec3 C3 = vec3(1.0, 0.94, 0.84) * 0.75;
  float d1 = max((dot(N, L1) + 0.12) / 1.12, 0.0), d2 = max((dot(N, L2) + 0.2) / 1.2, 0.0), d3 = max((dot(N, L3) + 0.1) / 1.1, 0.0);
  vec3 luz = C1 * d1 + C2 * d2 + C3 * d3 * 0.6;
  vec3 ambiente = mix(vec3(0.22, 0.2, 0.2), vec3(0.6, 0.58, 0.56), N.y * 0.5 + 0.5) * 0.36;
  float nv = max(dot(N, V), 0.0);
  float fresnel = pow(1.0 - nv, 5.0);
  vec3 H1 = normalize(L1 + V), H3 = normalize(L3 + V);
  vec3 R = reflect(-V, N);
  vec3 base = uColor; vec3 color; float alfa = 1.0;
  float tono = (tex.b - 0.5) * 2.0;
  if (uTipo < 0.5) {
    float brillo = uTela.x, dureza = uTela.y, seda = uTela.z, terciopelo = uTela.w;
    float transparencia = uTela2.x, patron = uTela2.y, destellos = uTela2.z;
    float motivo = tex.a;
    base *= 1.0 + 0.5 * tono;
    if (patron > 0.5 && patron < 1.5 && transparencia > 0.99) base *= mix(0.72, 1.08, motivo);
    if (patron > 1.5 && patron < 2.5) base = mix(base, base * 1.12 + 0.02, motivo);
    float pluma = patron > 3.5 ? smoothstep(0.68, 0.95, motivo) : 0.0;
    base = mix(base, base * 1.1 + 0.025, pluma);
    float ao = vSombra;
    color = base * (ambiente + luz) * ao;
    float t1 = dot(T, H1), t3 = dot(T, H3);
    float fibra1 = pow(sqrt(max(1.0 - t1 * t1, 0.0)), dureza * 0.7) * smoothstep(-0.1, 0.4, dot(N, L1));
    float fibra3 = pow(sqrt(max(1.0 - t3 * t3, 0.0)), dureza * 0.7) * smoothstep(-0.1, 0.4, dot(N, L3));
    float blinn1 = pow(max(dot(N, H1), 0.0), dureza), blinn3 = pow(max(dot(N, H3), 0.0), dureza);
    float aniso = seda / (seda + 0.15);
    vec3 tinte = mix(vec3(1.0), base / max(max(base.r, base.g), max(base.b, 0.05)), 0.35);
    color += tinte * (C1 * mix(blinn1, fibra1, aniso) + C3 * mix(blinn3, fibra3, aniso) * 0.7) * brillo * ao;
    color += mix(base, vec3(1.0), 0.45) * pow(max(dot(N, H1), 0.0), max(dureza * 0.16, 2.0)) * seda * 0.5 * ao;
    color += estudio(R) * tinte * (0.07 + 0.55 * fresnel) * (brillo * 0.7 + seda * 0.3) * ao;
    if (terciopelo > 0.0) {
      float borde = pow(1.0 - nv, 2.2);
      vec3 pelo = base * (ambiente + luz) * 0.58 * ao + mix(base, vec3(1.0), 0.3) * borde * 1.05 * (d1 + d3 * 0.8);
      color = mix(color, pelo, terciopelo);
    }
    if (destellos > 0.0) {
      vec2 celda = floor(vec2(vUv.x * 820.0, vUv.y * 1.7));
      float h = azar(celda);
      float chispa = step(1.0 - 0.035 * destellos, h) * pow(max(dot(N, H1), 0.0), 4.0) * (0.45 + 0.55 * sin(uTiempo * 2.6 + h * 70.0));
      color += vec3(1.0, 0.97, 0.9) * chispa * 2.2;
    }
    if (transparencia < 0.999) {
      if (patron > 0.5 && patron < 1.5) alfa = mix(0.05, 0.97, motivo);
      else if (patron > 1.5 && patron < 2.5) alfa = mix(transparencia, 1.0, motivo);
      else if (patron > 3.5) alfa = max(transparencia * (0.7 + 0.6 * min(motivo / 0.6, 1.0)), pluma * 0.96);
      else alfa = transparencia * (0.7 + 0.6 * motivo);
      alfa = alfa + (1.0 - alfa) * pow(1.0 - nv, 3.0) * 0.55;
      float paso = pow(max(dot(-V, L3), 0.0), 2.0) * 0.5 + max(dot(-N, L3), 0.0) * 0.35;
      color += base * C3 * paso * (1.0 - alfa) * 0.9;
    }
  } else if (uTipo < 1.5) {
    base *= 1.0 + 0.45 * tono;
    color = base * (ambiente + luz) * vSombra + C1 * pow(max(dot(N, H1), 0.0), 8.0) * 0.04;
  } else if (uTipo < 2.5) {
    color = base * (ambiente + luz) + estudio(R) * (0.02 + 0.3 * fresnel) * 0.4 + C1 * pow(max(dot(N, H1), 0.0), 40.0) * 0.25;
  } else if (uTipo < 3.5 || (uTipo > 4.5 && uTipo < 5.5)) {
    color = base * (ambiente * 0.3 + luz * 0.3) + base * estudio(R) * 0.7 + C1 * pow(max(dot(N, H1), 0.0), 80.0) * 1.2;
    if (uTipo > 4.5) {
      float h = azar(floor(vec2(vUv.x * 520.0, vUv.y * 2.4)));
      color += vec3(1.0, 0.98, 0.92) * step(0.8, h) * (0.5 + 0.5 * sin(uTiempo * 3.0 + h * 50.0)) * 1.6;
    }
  } else if (uTipo < 4.5) {
    base *= 1.0 + 0.6 * tono;
    color = base * (ambiente + luz) + estudio(R) * (0.04 + 0.6 * fresnel) * 0.35 + C1 * pow(max(dot(N, H1), 0.0), 90.0) * 0.4;
  } else if (uTipo < 7.5) {
    color = base * (ambiente + luz) * vSombra + estudio(R) * (0.05 + 0.7 * fresnel) * 0.5
          + C1 * pow(max(dot(N, H1), 0.0), 160.0) * 1.4 + C3 * pow(max(dot(N, H3), 0.0), 120.0) * 0.7;
  } else {
    float canto = 1.0 - smoothstep(0.5, 0.85, abs(Nm.y));
    vec3 vidrio = vec3(0.3, 0.32, 0.33) * (ambiente + luz) * 0.55 + estudio(R) * (0.06 + 0.8 * fresnel) * 0.4 + C1 * pow(max(dot(N, H1), 0.0), 220.0) * 1.6;
    vec3 acero = vec3(0.52, 0.53, 0.56) * (estudio(R) * 0.6 + luz * 0.2) + C1 * pow(max(dot(N, H1), 0.0), 50.0) * 0.8;
    color = mix(vidrio, acero, canto);
  }
  gl_FragColor = vec4(tonos(color * 0.8) * alfa, alfa);
}`;

const perspectiva = (fov, aspecto, cerca, lejos) => {
  const f = 1 / Math.tan(fov / 2), nf = 1 / (cerca - lejos);
  return new Float32Array([f / aspecto, 0, 0, 0, 0, f, 0, 0, 0, 0, (lejos + cerca) * nf, -1, 0, 0, 2 * lejos * cerca * nf, 0]);
};
function mirar(ojo, centro) {
  const z = normalizar([ojo[0] - centro[0], ojo[1] - centro[1], ojo[2] - centro[2]]);
  const x = normalizar([z[2], 0, -z[0]]);
  const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
  const punto = (v) => -(v[0] * ojo[0] + v[1] * ojo[1] + v[2] * ojo[2]);
  return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, punto(x), punto(y), punto(z), 1]);
}
const normalizar = (v) => { const l = Math.hypot(...v) || 1; return v.map((c) => c / l); };
const giroY = (a) => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };
const normalDe = (vista, a) => {

  const c = Math.cos(a), s = Math.sin(a), m = [];
  for (let col = 0; col < 3; col += 1) {
    const g = col === 0 ? [c, 0, -s] : col === 1 ? [0, 1, 0] : [s, 0, c];
    for (let fila = 0; fila < 3; fila += 1) m.push(vista[fila] * g[0] + vista[4 + fila] * g[1] + vista[8 + fila] * g[2]);
  }
  return new Float32Array(m);
};

const TIPOS = { tela: 0, lino: 1, madera: 2, laton: 3, marmol: 4, pedreria: 5, sombra: 6, laca: 7, cristal: 8 };
const COLORES_FIJOS = { lino: [0.5, 0.4, 0.28], madera: [0.12, 0.07, 0.04], laton: [0.57, 0.39, 0.12], marmol: [0.62, 0.58, 0.52], pedreria: [0.62, 0.45, 0.16], laca: [0.8, 0.79, 0.77], cristal: [0.03, 0.03, 0.035] };
const TEXTURAS_FIJAS = { lino: "lino", marmol: "marmol" };
const TRANSPARENTES = new Set(["capa1", "capa2", "velo", "capa"]);
const esTransparente = (id, material) => TRANSPARENTES.has(id) || (material.transparencia ?? 1) < 1;
const ORDEN = ["plataforma", "piernas", "maniqui", "cabeza", "brazos", "forro", "falda", "corpino", "mangas", "tirantes", "cinturon", "guantes", "tiara",
  "capa1", "capa2", "volante2", "volante1", "capa", "velo"];
const suavizar = (t) => 1 - (1 - t) ** 3;

function compilar(gl, tipo, fuente) {
  const shader = gl.createShader(tipo);
  gl.shaderSource(shader, fuente);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "shader");
  return shader;
}

function numerosDe(material) {
  const tipo = TIPOS[material.tipo ?? "tela"];
  const color = material.color ?? COLORES_FIJOS[material.tipo] ?? [1, 1, 1];
  return { tipo, valores: [...color, material.brillo ?? 0, material.dureza ?? 10, material.seda ?? 0, material.terciopelo ?? 0, material.transparencia ?? 1, material.patron ?? 0, material.destellos ?? 0] };
}

export function crearVisor3D(contenedor, { alFallar } = {}) {
  const lienzo = document.createElement("canvas");
  lienzo.className = "visor3d";
  lienzo.tabIndex = 0;
  lienzo.setAttribute("role", "img");
  const gl = lienzo.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;

  let programa;
  try {
    programa = gl.createProgram();
    gl.attachShader(programa, compilar(gl, gl.VERTEX_SHADER, VERTICES));
    gl.attachShader(programa, compilar(gl, gl.FRAGMENT_SHADER, FRAGMENTOS));
    gl.linkProgram(programa);
    if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(programa) ?? "programa");
  } catch (error) {
    console.warn("Visor 3D no disponible:", error);
    return null;
  }
  gl.useProgram(programa);
  const atrib = Object.fromEntries(["aPos", "aNor", "aUv", "aSombra"].map((n) => [n, gl.getAttribLocation(programa, n)]));
  const unif = Object.fromEntries(["uModelo", "uVista", "uProy", "uNormal", "uColor", "uTela", "uTela2", "uTipo", "uTiempo", "uTex", "uTexInfo"].map((n) => [n, gl.getUniformLocation(programa, n)]));
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);

  const anisotropia = gl.getExtension("EXT_texture_filter_anisotropic") || gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
  const texturas = new Map();
  const neutra = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, neutra);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([128, 128, 128, 255]));
  function texturaDe(nombre) {
    if (!nombre) return null;
    if (texturas.has(nombre)) return texturas.get(nombre);
    const { lado, datos, escala, relieve } = generarTextura(nombre);
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, lado, lado, 0, gl.RGBA, gl.UNSIGNED_BYTE, datos);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    if (anisotropia) gl.texParameterf(gl.TEXTURE_2D, anisotropia.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(anisotropia.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    const info = { tex, escala, relieve };
    texturas.set(nombre, info);
    return info;
  }

  const piezas = new Map();
  const subir = (buffer, datos, uso = gl.STATIC_DRAW) => { gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, datos, uso); };

  function crearPieza(id, malla, material) {
    const buffers = { pos: gl.createBuffer(), nor: gl.createBuffer(), uv: gl.createBuffer(), sombra: gl.createBuffer(), indices: gl.createBuffer() };
    subir(buffers.pos, malla.posiciones, gl.DYNAMIC_DRAW);
    subir(buffers.nor, malla.normales, gl.DYNAMIC_DRAW);
    subir(buffers.uv, malla.uvs, gl.DYNAMIC_DRAW);
    subir(buffers.sombra, malla.sombras, gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffers.indices);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, malla.indices, gl.STATIC_DRAW);
    const numeros = numerosDe(material);
    piezas.set(id, {
      buffers, cuenta: malla.indices.length, vertices: malla.vertices,
      actual: { posiciones: malla.posiciones.slice(), normales: malla.normales.slice(), uvs: malla.uvs.slice(), sombras: malla.sombras.slice() },
      desde: null, hacia: malla, tipo: numeros.tipo, textura: texturaDe(material.textura ?? TEXTURAS_FIJAS[material.tipo]), texturaHacia: null, valores: numeros.valores.slice(), valoresDesde: numeros.valores.slice(), valoresHacia: numeros.valores,
      aparece: 0, transparente: esTransparente(id, material),
    });
  }

  function borrarPieza(id) {
    const pieza = piezas.get(id);
    Object.values(pieza.buffers).forEach((b) => gl.deleteBuffer(b));
    piezas.delete(id);
  }

  let sombra = null;
  function prepararSombra(radio) {
    const r = radio;
    const malla = {
      posiciones: new Float32Array([-r, 0.08, -r, r, 0.08, -r, -r, 0.08, r, r, 0.08, r]),
      normales: new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]),
      uvs: new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), sombras: new Float32Array([1, 1, 1, 1]),
      indices: new Uint16Array([0, 2, 1, 1, 2, 3]), vertices: 4,
    };
    if (!sombra) {
      sombra = { pos: gl.createBuffer(), nor: gl.createBuffer(), uv: gl.createBuffer(), som: gl.createBuffer(), ind: gl.createBuffer() };
      subir(sombra.nor, malla.normales); subir(sombra.uv, malla.uvs); subir(sombra.som, malla.sombras);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, sombra.ind); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, malla.indices, gl.STATIC_DRAW);
    }
    subir(sombra.pos, malla.posiciones);
  }

  let inicioTransicion = 0;
  let enTransicion = false;
  let anchoObjetivo = 60, anchoActual = 60, radioSombra = 40, frenteObjetivo = 30, frenteActual = 30;
  let pendiente = null;

  function aplicar(borrador) {
    const escena = construirVestido(borrador);
    const nuevos = new Set(escena.piezas.map((p) => p.id));
    [...piezas.keys()].filter((id) => !nuevos.has(id)).forEach(borrarPieza);
    escena.piezas.forEach(({ id, malla, material }) => {
      const pieza = piezas.get(id);
      if (!pieza || pieza.vertices !== malla.vertices) {
        if (pieza) borrarPieza(id);
        crearPieza(id, malla, material);
        piezas.get(id).aparece = piezas.size > 1 && enMarcha ? 0.001 : 1;
        return;
      }
      pieza.desde = { posiciones: pieza.actual.posiciones.slice(), normales: pieza.actual.normales.slice(), sombras: pieza.actual.sombras.slice(), uvs: pieza.actual.uvs.slice() };
      pieza.hacia = malla;
      const numeros = numerosDe(material);
      pieza.tipo = numeros.tipo;
      pieza.transparente = esTransparente(id, material);
      pieza.texturaHacia = texturaDe(material.textura ?? TEXTURAS_FIJAS[material.tipo]);
      pieza.valoresDesde = pieza.valores.slice();
      pieza.valoresHacia = numeros.valores;
    });
    anchoObjetivo = escena.lados;
    frenteObjetivo = escena.frente ?? 30;
    radioSombra = Math.max(escena.ancho * 0.8, 30);
    prepararSombra(radioSombra);
    inicioTransicion = performance.now();
    enTransicion = true;
  }

  function avanzarTransicion(ahora) {
    if (!enTransicion) return;
    const t = suavizar(Math.min(1, (ahora - inicioTransicion) / TRANSICION));
    piezas.forEach((pieza) => {
      if (pieza.aparece < 1) pieza.aparece = Math.max(pieza.aparece, t);
      if (pieza.texturaHacia !== null && t >= 0.5) { pieza.textura = pieza.texturaHacia; pieza.texturaHacia = null; }
      for (let i = 0; i < pieza.valores.length; i += 1) pieza.valores[i] = pieza.valoresDesde[i] + (pieza.valoresHacia[i] - pieza.valoresDesde[i]) * t;
      if (!pieza.desde) return;
      for (const clave of ["posiciones", "normales", "sombras", "uvs"]) {
        const a = pieza.desde[clave], b = pieza.hacia[clave], c = pieza.actual[clave];
        for (let i = 0; i < c.length; i += 1) c[i] = a[i] + (b[i] - a[i]) * t;
      }
      subir(pieza.buffers.pos, pieza.actual.posiciones, gl.DYNAMIC_DRAW);
      subir(pieza.buffers.nor, pieza.actual.normales, gl.DYNAMIC_DRAW);
      subir(pieza.buffers.sombra, pieza.actual.sombras, gl.DYNAMIC_DRAW);
      subir(pieza.buffers.uv, pieza.actual.uvs, gl.DYNAMIC_DRAW);
      if (t >= 1) pieza.desde = null;
    });
    if (t >= 1) enTransicion = false;
  }

  let giro = 0.35, velocidad = 0, arrastrando = false, ultimoX = 0, ultimoToque = -Infinity;
  lienzo.addEventListener("pointerdown", (evento) => {
    arrastrando = true; ultimoX = evento.clientX; velocidad = 0; ultimoToque = performance.now();
    lienzo.setPointerCapture(evento.pointerId);
    lienzo.classList.add("is-arrastrando");
    contenedor.closest(".estudio__figura")?.classList.add("ya-giro");
  });
  lienzo.addEventListener("pointermove", (evento) => {
    if (!arrastrando) return;
    const dx = evento.clientX - ultimoX; ultimoX = evento.clientX;
    giro += dx * 0.009; velocidad = dx * 0.009 * 60; ultimoToque = performance.now();
  });
  const soltar = () => { arrastrando = false; ultimoToque = performance.now(); lienzo.classList.remove("is-arrastrando"); };
  lienzo.addEventListener("pointerup", soltar);
  lienzo.addEventListener("pointercancel", soltar);
  lienzo.addEventListener("keydown", (evento) => {
    if (evento.key !== "ArrowLeft" && evento.key !== "ArrowRight") return;
    evento.preventDefault();
    velocidad = (evento.key === "ArrowLeft" ? -1 : 1) * 4.5; ultimoToque = performance.now();
  });

  let ancho = 0, alto = 0;
  const medir = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(contenedor.clientWidth * dpr)), h = Math.max(1, Math.round(contenedor.clientHeight * dpr));
    if (w === ancho && h === alto) return;
    ancho = w; alto = h; lienzo.width = w; lienzo.height = h;
  };
  const observadorTamano = new ResizeObserver(medir);
  observadorTamano.observe(contenedor);

  function atar(buffer, lugar, tamano) {
    if (lugar < 0) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(lugar);
    gl.vertexAttribPointer(lugar, tamano, gl.FLOAT, false, 0, 0);
  }
  function dibujarPieza(pieza, transparente) {
    atar(pieza.buffers.pos, atrib.aPos, 3); atar(pieza.buffers.nor, atrib.aNor, 3); atar(pieza.buffers.uv, atrib.aUv, 2); atar(pieza.buffers.sombra, atrib.aSombra, 1);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, pieza.buffers.indices);
    const v = pieza.valores;
    gl.uniform3f(unif.uColor, v[0], v[1], v[2]);
    gl.uniform4f(unif.uTela, v[3], v[4], v[5], v[6]);
    gl.uniform4f(unif.uTela2, Math.min(1, v[7] + (1 - pieza.aparece) * 0), v[8], v[9], 0);
    gl.uniform1f(unif.uTipo, pieza.tipo);
    gl.bindTexture(gl.TEXTURE_2D, pieza.textura?.tex ?? neutra);
    gl.uniform3f(unif.uTexInfo, pieza.textura?.escala ?? 1, pieza.textura?.relieve ?? 0, pieza.textura ? 1 : 0);
    if (transparente) {

      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.FRONT); gl.drawElements(gl.TRIANGLES, pieza.cuenta, gl.UNSIGNED_SHORT, 0);
      gl.cullFace(gl.BACK); gl.drawElements(gl.TRIANGLES, pieza.cuenta, gl.UNSIGNED_SHORT, 0);
      gl.disable(gl.CULL_FACE);
    } else {
      gl.drawElements(gl.TRIANGLES, pieza.cuenta, gl.UNSIGNED_SHORT, 0);
    }
  }

  let anterior = performance.now();
  function cuadro(ahora) {
    const dt = Math.min(0.05, (ahora - anterior) / 1000); anterior = ahora;
    if (pendiente) { aplicar(pendiente); pendiente = null; }
    avanzarTransicion(ahora);
    medir();

    if (!arrastrando) {
      giro += velocidad * dt; velocidad *= Math.exp(-dt * 3.2);
      if (ahora - ultimoToque > PAUSA_GIRO) giro += GIRO_SOLO * dt * Math.min(1, (ahora - ultimoToque - PAUSA_GIRO) / 1500);
    }
    anchoActual += (anchoObjetivo - anchoActual) * Math.min(1, dt * 4);
    frenteActual += (frenteObjetivo - frenteActual) * Math.min(1, dt * 4);

    gl.viewport(0, 0, ancho, alto);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const aspecto = ancho / alto;
    const fov = (26 * Math.PI) / 180, mitad = Math.tan(fov / 2);
    const altoVisible = ALTO_REFERENCIA + 10;
    const anchoVisible = (anchoActual * 1.12 + 6) * 2;
    const distancia = Math.max(altoVisible / 2 / mitad, anchoVisible / 2 / (mitad * aspecto)) + anchoActual * 0.35;

    const altoCuadro = 2 * (distancia - anchoActual * 0.35) * mitad;

    const centroY = Math.min(altoCuadro / 2 - 8 - frenteActual * 0.2, altoVisible * 0.6);
    const vista = mirar([0, centroY + distancia * 0.1, distancia], [0, centroY, 0]);
    gl.uniformMatrix4fv(unif.uProy, false, perspectiva(fov, aspecto, 10, distancia * 4));
    gl.uniformMatrix4fv(unif.uVista, false, vista);
    gl.uniformMatrix4fv(unif.uModelo, false, giroY(giro));
    gl.uniformMatrix3fv(unif.uNormal, false, normalDe(vista, giro));
    gl.uniform1f(unif.uTiempo, ahora / 1000);

    gl.disable(gl.BLEND); gl.depthMask(true);
    ORDEN.forEach((id) => { const p = piezas.get(id); if (p && !p.transparente && p.aparece > 0) dibujarPieza(p, false); });

    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    if (sombra) {
      atar(sombra.pos, atrib.aPos, 3); atar(sombra.nor, atrib.aNor, 3); atar(sombra.uv, atrib.aUv, 2); atar(sombra.som, atrib.aSombra, 1);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, sombra.ind);
      gl.uniform1f(unif.uTipo, 6);
      gl.uniform3f(unif.uTexInfo, 1, 0, 0);
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    }
    ORDEN.forEach((id) => { const p = piezas.get(id); if (p && p.transparente) dibujarPieza(p, true); });
    gl.depthMask(true);
    if (enMarcha) cuadroId = requestAnimationFrame(cuadro);
  }

  let enMarcha = false, cuadroId = 0, visible = false;
  const arrancar = () => { if (enMarcha || !visible || document.hidden) return; enMarcha = true; anterior = performance.now(); cuadroId = requestAnimationFrame(cuadro); };
  const parar = () => { enMarcha = false; cancelAnimationFrame(cuadroId); };
  const observadorVista = new IntersectionObserver(([entrada]) => { visible = entrada.isIntersecting; visible ? arrancar() : parar(); });
  observadorVista.observe(lienzo);
  document.addEventListener("visibilitychange", () => (document.hidden ? parar() : arrancar()));

  lienzo.addEventListener("webglcontextlost", (evento) => { evento.preventDefault(); parar(); alFallar?.(); });

  contenedor.replaceChildren(lienzo);
  return {
    lienzo,

    actualizar(borrador, descripcion) {
      lienzo.setAttribute("aria-label", `${descripcion} Modelo 3D: arrastra o usa las flechas para girarlo.`);
      if (!piezas.size) { aplicar(borrador); enTransicion = false; piezas.forEach((p) => { p.aparece = 1; }); anchoActual = anchoObjetivo; frenteActual = frenteObjetivo; return; }
      pendiente = borrador;
      if (!enMarcha) arrancar();
    },
    detener() { parar(); observadorTamano.disconnect(); observadorVista.disconnect(); },
  };
}
