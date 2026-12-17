import { tonoDe } from "../model/tarifario.js";
import { figurin } from "../model/figurin.js";

const NS = "http://www.w3.org/2000/svg";
let contador = 0;

function nodo(tag, atributos = {}) {
  const elemento = document.createElementNS(NS, tag);
  Object.entries(atributos).forEach(([clave, valor]) => { if (valor !== undefined && valor !== null) elemento.setAttribute(clave, valor); });
  return elemento;
}

const rgb = (hex) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
const hexDe = (c) => `#${c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("")}`;
const mezclar = (a, b, t) => hexDe(rgb(a).map((v, i) => v + (rgb(b)[i] - v) * t));
const luz = (hex) => { const [r, g, b] = rgb(hex); return (r * 299 + g * 587 + b * 114) / 1000; };

export function cambiosBoceto(config, anterior) {
  const todas = new Set(["figura", "vestido", "tela", "detalles"]);
  if (!anterior) return todas;
  if (JSON.stringify(config.medidas ?? {}) !== JSON.stringify(anterior.medidas ?? {})) return todas;
  const cambios = new Set();
  const crin = (c) => (c.detalles ?? []).includes("COMP-CRINOLINA");
  if (config.silueta !== anterior.silueta || crin(config) !== crin(anterior)) ["vestido", "tela", "detalles"].forEach((c) => cambios.add(c));
  if (config.tejido !== anterior.tejido || config.color !== anterior.color) ["tela", "detalles"].forEach((c) => cambios.add(c));
  const det = (c) => [...(c.detalles ?? [])].filter((d) => d !== "COMP-CRINOLINA").sort().join();
  if (det(config) !== det(anterior)) cambios.add("detalles");
  return cambios;
}

export function crearBoceto(config, descripcion, anterior = null) {
  const g = figurin(config);
  const id = `fg${(contador += 1)}`;
  const cambios = cambiosBoceto(config, anterior);
  const tono = tonoDe(config.color ?? "Marfil");
  const oscuro = luz(tono) < 95;
  const claro = mezclar(tono, "#fffdf9", oscuro ? 0.28 : 0.5);
  const sombra = mezclar(tono, "#1c1917", oscuro ? 0.45 : 0.3);
  const media = mezclar(tono, "#1c1917", oscuro ? 0.2 : 0.12);
  const lapiz = "#5b4e44";
  const lineaTela = oscuro ? "rgba(255,248,236,.5)" : "rgba(91,78,68,.5)";
  const pielTono = "#f1e3d4", pielSombra = "#e0c8b2";
  const tela = g.tela;
  const transparente = ["Tul de seda", "Tul brillante", "Encaje Chantilly", "Organza bordada", "Plumas y tul"].includes(tela);
  const detalles = new Set(config.detalles ?? []);

  const svg = nodo("svg", { viewBox: `0 0 ${g.ancho} ${g.alto}`, role: "img", class: "boceto boceto--figurin" });
  const titulo = nodo("title");
  titulo.textContent = descripcion;
  svg.append(titulo);

  const defs = nodo("defs");
  const filtro = (nombre, hijos, extra = {}) => {
    const f = nodo("filter", { id: `${id}-${nombre}`, x: "-10%", y: "-10%", width: "120%", height: "120%", ...extra });
    hijos.forEach(([tag, attrs]) => f.append(nodo(tag, attrs)));
    defs.append(f);
  };
  filtro("lapiz", [["feTurbulence", { type: "fractalNoise", baseFrequency: "0.8", numOctaves: 1, seed: 3, result: "grano" }], ["feDisplacementMap", { in: "SourceGraphic", in2: "grano", scale: "1.3" }]]);
  filtro("aguada", [["feTurbulence", { type: "fractalNoise", baseFrequency: "0.018 0.03", numOctaves: 3, seed: 8, result: "olas" }], ["feDisplacementMap", { in: "SourceGraphic", in2: "olas", scale: "5", result: "borde" }], ["feGaussianBlur", { in: "borde", stdDeviation: "0.5" }]]);
  filtro("brillo", [["feGaussianBlur", { stdDeviation: "2.2" }]], { x: "-30%", y: "-30%", width: "160%", height: "160%" });
  const degradado = (nombre, paradas, attrs = { x1: "0", y1: "0", x2: "1", y2: "0" }) => {
    const l = nodo("linearGradient", { id: `${id}-${nombre}`, ...attrs });
    paradas.forEach(([o, c, a = 1]) => l.append(nodo("stop", { offset: o, "stop-color": c, "stop-opacity": a })));
    defs.append(l);
  };
  degradado("volumen", [[0, claro], [0.32, tono], [0.72, media], [1, sombra]]);
  degradado("forro", [[0, mezclar(claro, "#fffdf9", 0.4)], [0.5, claro], [1, mezclar(tono, "#fffdf9", 0.15)]]);
  degradado("piel", [[0, "#f6e8db"], [0.55, pielTono], [1, pielSombra]]);
  degradado("pelo", [[0, "#8a6a50"], [1, "#4e3a2c"]], { x1: "0", y1: "0", x2: "1", y2: "1" });
  degradado("velo", [[0, "#ffffff", 0.55], [1, "#ffffff", 0.18]], { x1: "0", y1: "0", x2: "0", y2: "1" });
  const suelo = nodo("radialGradient", { id: `${id}-suelo` });
  suelo.append(nodo("stop", { offset: 0, "stop-color": "#2B2E34", "stop-opacity": 0.22 }), nodo("stop", { offset: 1, "stop-color": "#2B2E34", "stop-opacity": 0 }));
  defs.append(suelo);
  const patron = (nombre, w, h, hijos, transform) => {
    const p = nodo("pattern", { id: `${id}-${nombre}`, width: w, height: h, patternUnits: "userSpaceOnUse", patternTransform: transform });
    hijos.forEach(([tag, attrs]) => p.append(nodo(tag, attrs)));
    defs.append(p);
  };
  const motivo = oscuro ? "rgba(20,18,16,.85)" : mezclar(tono, "#2B2E34", 0.45);

  const flor = (x, y, r, giro) => [0, 72, 144, 216, 288].map((a) => ["ellipse", { cx: x, cy: y - r, rx: r * 0.5, ry: r * 0.95, transform: `rotate(${a + giro} ${x} ${y})`, fill: "none", stroke: motivo, "stroke-width": 0.4 }]);
  patron("encaje", 34, 30, [
    ["path", { d: "M0 0 L34 30 M34 0 L0 30 M17 0 L34 15 M0 15 L17 30", stroke: motivo, "stroke-width": 0.18, opacity: 0.45 }],
    ...flor(10, 10, 3.2, 10), ["circle", { cx: 10, cy: 10, r: 1, fill: motivo }],
    ...flor(25, 22, 2.1, 40), ["circle", { cx: 25, cy: 22, r: 0.7, fill: motivo }],
    ["path", { d: "M13 13 q5 6 10 7 M7 13 q-3 5 -1 10 M27 19 q3 -6 6 -7", fill: "none", stroke: motivo, "stroke-width": 0.4 }],
    ["ellipse", { cx: 6, cy: 24, rx: 1.8, ry: 0.7, transform: "rotate(-60 6 24)", fill: motivo, opacity: 0.7 }],
    ["ellipse", { cx: 31, cy: 12, rx: 1.6, ry: 0.6, transform: "rotate(-30 31 12)", fill: motivo, opacity: 0.7 }],
    ["circle", { cx: 18, cy: 5, r: 0.5, fill: motivo }], ["circle", { cx: 3, cy: 17, r: 0.5, fill: motivo }],
  ], "rotate(14)");

  patron("sarga", 5, 5, [["path", { d: "M0 5 L5 0", stroke: oscuro ? "rgba(255,255,255,.12)" : "rgba(43,46,52,.12)", "stroke-width": 0.6 }]]);

  patron("tul", 4, 4, [["circle", { cx: 2, cy: 2, r: 0.45, fill: oscuro ? "rgba(255,255,255,.25)" : "rgba(43,46,52,.18)" }]]);

  patron("crepe", 7, 7, [["path", { d: "M1 2 l1.5 .6 M4 5 l1 -.8 M5.5 1.5 l.6 1.2 M1.8 5.8 l1.2 .2", stroke: oscuro ? "rgba(255,255,255,.14)" : "rgba(43,46,52,.14)", "stroke-width": 0.5 }]]);
  svg.append(defs);

  const animados = [];
  const raiz = nodo("g");
  svg.append(raiz);
  const filtroLapiz = `url(#${id}-lapiz)`, filtroAguada = `url(#${id}-aguada)`;

  const agregar = (capa, tag, attrs, tipo = "trazo", duracion = 0.9) => {
    const e = nodo(tag, tipo === "trazo" ? { fill: "none", stroke: lapiz, "stroke-width": 0.85, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, ...attrs } : attrs);
    e.classList.add(tipo === "fijo" ? "fijo" : tipo);
    if (!cambios.has(capa)) e.classList.add("quieto");
    else animados.push([e, duracion]);
    e.dataset.capa = capa;
    raiz.append(e);
    return e;
  };

  agregar("vestido", "ellipse", { cx: g.sombraSuelo.cx, cy: g.sombraSuelo.cy, rx: g.sombraSuelo.rx, ry: g.sombraSuelo.ry, fill: `url(#${id}-suelo)` }, "aguada");
  if (g.velo) {
    agregar("detalles", "path", { d: g.velo.d, fill: `url(#${id}-velo)`, filter: filtroAguada }, "aguada");
    agregar("detalles", "path", { d: g.velo.borde, stroke: "rgba(176,141,87,.55)", "stroke-width": 0.8 }, "trazo", 1.4);
    g.velo.lineas.forEach((d) => agregar("detalles", "path", { d, stroke: "rgba(43,46,52,.22)", "stroke-width": 0.6 }, "trazo", 1.1));
  }
  if (g.capa) {
    agregar("detalles", "path", { d: g.capa.d, fill: mezclar(claro, "#ffffff", 0.5), "fill-opacity": 0.45, filter: filtroAguada }, "aguada");
    agregar("detalles", "path", { d: g.capa.d, stroke: "rgba(43,46,52,.45)", "stroke-width": 0.8 }, "trazo", 1.3);
    g.capa.lineas.forEach((d) => agregar("detalles", "path", { d, stroke: "rgba(43,46,52,.2)", "stroke-width": 0.6 }, "trazo"));
  }
  if (g.falda.cola) {
    agregar("tela", "path", { d: g.falda.cola, fill: transparente ? `url(#${id}-forro)` : sombra, "fill-opacity": transparente ? 0.75 : 0.9, filter: filtroAguada }, "aguada");
    agregar("vestido", "path", { d: g.falda.cola, "stroke-opacity": 0.6, filter: filtroLapiz }, "trazo", 1);
  }
  g.zapatos.forEach((d) => { agregar("vestido", "path", { d, fill: "#c9a96a", "fill-opacity": 0.9 }, "aguada"); agregar("vestido", "path", { d, "stroke-width": 0.7 }, "trazo", 0.4); });

  agregar("figura", "path", { d: g.piel, fill: `url(#${id}-piel)`, filter: filtroAguada }, "aguada");
  agregar("figura", "path", { d: g.cabeza, fill: `url(#${id}-piel)`, filter: filtroAguada }, "aguada");
  agregar("figura", "path", { d: g.mono, fill: `url(#${id}-pelo)`, filter: filtroAguada }, "aguada");
  agregar("figura", "path", { d: g.pelo, fill: `url(#${id}-pelo)`, filter: filtroAguada }, "aguada");
  agregar("figura", "path", { d: g.cabeza, filter: filtroLapiz }, "trazo", 0.9);
  agregar("figura", "path", { d: g.mono, filter: filtroLapiz, "stroke-width": 0.8 }, "trazo", 0.6);
  agregar("figura", "path", { d: g.pelo, filter: filtroLapiz, "stroke-width": 0.8 }, "trazo", 0.8);
  g.mechones.forEach((d) => agregar("figura", "path", { d, stroke: "rgba(255,240,220,.4)", "stroke-width": 0.55 }, "trazo", 0.4));

  g.cara.forEach((d) => agregar("figura", "path", { d, "stroke-width": 0.7, "stroke-opacity": 0.65 }, "trazo", 0.3));
  if (g.labios) agregar("figura", "path", { d: g.labios, fill: "#b9746c", "fill-opacity": 0.8 }, "aguada");
  g.lineasCuello.forEach((d) => agregar("figura", "path", { d, filter: filtroLapiz }, "trazo", 0.7));
  g.claviculas.forEach((d) => agregar("figura", "path", { d, "stroke-width": 0.6, "stroke-opacity": 0.45 }, "trazo", 0.4));

  const falda = g.falda;
  if (transparente) {
    agregar("tela", "path", { d: falda.d, fill: `url(#${id}-forro)`, filter: filtroAguada }, "aguada");
    agregar("tela", "path", { d: falda.capaTul, fill: tono, "fill-opacity": tela === "Encaje Chantilly" ? 0.18 : 0.42, filter: filtroAguada }, "aguada");
    agregar("tela", "path", { d: falda.d, fill: `url(#${id}-volumen)`, "fill-opacity": 0.35 }, "aguada");
  } else {
    agregar("tela", "path", { d: falda.d, fill: `url(#${id}-volumen)`, filter: filtroAguada }, "aguada");
  }
  const texturas = { "Encaje Chantilly": "encaje", Mikado: "sarga", "Tul de seda": "tul", "Tul brillante": "tul", "Crepé de seda": "crepe", "Plumas y tul": "tul" };
  if (texturas[tela]) agregar("tela", "path", { d: falda.d, fill: `url(#${id}-${texturas[tela]})`, opacity: tela === "Encaje Chantilly" ? 0.75 : 1 }, "aguada");
  if (tela === "Satín de seda" || tela === "Mikado") {
    falda.crestas.forEach((d) => agregar("tela", "path", { d, stroke: "#ffffff", "stroke-opacity": tela === "Mikado" ? 0.4 : 0.6, "stroke-width": tela === "Mikado" ? 3 : 5, filter: `url(#${id}-brillo)` }, "trazo", 0.8));
  }
  if (tela === "Terciopelo") {
    agregar("tela", "path", { d: falda.bordeIzq, stroke: mezclar(tono, "#ffffff", 0.55), "stroke-opacity": 0.8, "stroke-width": 6, filter: `url(#${id}-brillo)` }, "trazo", 1);
    falda.crestas.forEach((d) => agregar("tela", "path", { d, stroke: mezclar(tono, "#ffffff", 0.35), "stroke-opacity": 0.35, "stroke-width": 4, filter: `url(#${id}-brillo)` }, "trazo", 0.8));
  }
  if (tela === "Organza bordada") {
    g.ramitos.forEach(([x, y, a]) => {
      const giro = Math.round(a * 360);
      agregar("tela", "path", {
        d: `M${x} ${y} q-3 -4 -1 -8 M${x} ${y} q3 -3 6 -2 M${x - 1} ${y - 8} a1.6 1.6 0 1 0 0.1 0 M${x + 6} ${y - 2} a1.3 1.3 0 1 0 0.1 0`,
        transform: `rotate(${giro} ${x} ${y})`, stroke: oscuro ? "rgba(255,248,236,.75)" : mezclar(tono, "#ffffff", 0.75), "stroke-width": 1.1, fill: "none",
      }, "aguada");
    });
  }
  if (tela === "Tul brillante") g.destellos.forEach(([x, y, a]) => agregar("tela", "circle", { cx: x, cy: y, r: 0.5 + a * 0.9, fill: "#fffaf0", "fill-opacity": 0.55 + a * 0.4 }, "aguada"));

  if (tela === "Encaje Chantilly") {
    let d = "";
    falda.bajo.forEach(([x, y], i) => { if (i % 2 === 0) d += `M${x - 3} ${y} a3 3 0 0 0 6 0 `; });
    agregar("tela", "path", { d, stroke: motivo, "stroke-width": 0.7 }, "trazo", 0.8);
  }

  agregar("vestido", "path", { d: falda.d, filter: filtroLapiz, "stroke-width": 1 }, "trazo", 1.5);
  if (transparente) agregar("vestido", "path", { d: falda.capaTul, "stroke-opacity": 0.35, "stroke-width": 0.6 }, "trazo", 1.3);
  falda.pliegues.forEach((d, i) => agregar("vestido", "path", { d, stroke: lineaTela, "stroke-width": i % 2 ? 0.55 : 0.8, "stroke-opacity": i % 3 === 1 ? 0.55 : 0.9, filter: filtroLapiz }, "trazo", 1.1));
  falda.sombras.forEach((d) => agregar("vestido", "path", { d, stroke: lineaTela, "stroke-width": 0.5, "stroke-opacity": 0.8 }, "trazo", 0.25));
  falda.frunces.forEach((d) => agregar("vestido", "path", { d, stroke: lineaTela, "stroke-width": 0.5 }, "trazo", 0.3));

  [...falda.gradas].reverse().forEach((grada) => {
    agregar("tela", "path", { d: grada.d, fill: transparente ? tono : `url(#${id}-volumen)`, "fill-opacity": transparente ? 0.4 : 1, filter: filtroAguada }, "aguada");
    if (transparente) agregar("tela", "path", { d: grada.d, fill: `url(#${id}-volumen)`, "fill-opacity": 0.3 }, "aguada");
    if (texturas[tela]) agregar("tela", "path", { d: grada.d, fill: `url(#${id}-${texturas[tela]})`, opacity: 0.8 }, "aguada");
    agregar("vestido", "path", { d: grada.d, filter: filtroLapiz, "stroke-width": 0.8, "stroke-opacity": 0.85 }, "trazo", 1.2);
    grada.pliegues.forEach((d) => agregar("vestido", "path", { d, stroke: lineaTela, "stroke-width": 0.55 }, "trazo", 0.5));
  });

  if (tela === "Plumas y tul") {
    const pluma = oscuro ? "rgba(255,248,236,.7)" : mezclar(tono, "#ffffff", 0.7);
    const filo = oscuro ? "rgba(255,248,236,.35)" : mezclar(tono, "#5b4e44", 0.35);
    g.plumas.forEach(([x, y, a]) => {
      const largo = 7 + a * 6, giro = Math.round((a - 0.5) * 50);
      let d = `M${x} ${y} q${(a - 0.5) * 3} ${largo * 0.5} 0 ${largo}`;
      for (let k = 1; k <= 4; k += 1) { const yy = y + (largo * k) / 5, w = 2.6 * Math.sin((Math.PI * k) / 5); d += ` M${x} ${yy} l${-w} ${w * 0.9} M${x} ${yy} l${w} ${w * 0.9}`; }
      agregar("tela", "path", { d, transform: `rotate(${giro} ${x} ${y})`, stroke: pluma, "stroke-width": 1.4, "stroke-linecap": "round", fill: "none" }, "aguada");
      agregar("tela", "path", { d: `M${x} ${y} q${(a - 0.5) * 3} ${largo * 0.5} 0 ${largo}`, transform: `rotate(${giro} ${x} ${y})`, stroke: filo, "stroke-width": 0.4, fill: "none" }, "aguada");
    });
  }

  const c = g.corpino;
  agregar("tela", "path", { d: c.d, fill: `url(#${id}-volumen)`, filter: filtroAguada }, "aguada");
  if (texturas[tela] && tela !== "Tul de seda" && tela !== "Tul brillante") agregar("tela", "path", { d: c.d, fill: `url(#${id}-${texturas[tela]})` }, "aguada");
  if (tela === "Satín de seda") agregar("tela", "path", { d: c.ballenas[1], stroke: "#ffffff", "stroke-opacity": 0.5, "stroke-width": 4, filter: `url(#${id}-brillo)` }, "trazo", 0.6);
  if (tela === "Encaje Chantilly") {
    let d = "";
    c.escote.forEach(([x, y], i) => { if (i % 2 === 0) d += `M${x - 2.4} ${y} a2.4 2.4 0 0 1 4.8 0 `; });
    agregar("tela", "path", { d, stroke: motivo, "stroke-width": 0.6 }, "trazo", 0.6);
  }
  if (tela === "Crepé de seda") c.drapeado.forEach((d) => agregar("vestido", "path", { d, stroke: lineaTela, "stroke-width": 0.6 }, "trazo", 0.5));
  if (g.tirantes) g.tirantes.forEach((d) => { agregar("tela", "path", { d, fill: tono }, "aguada"); agregar("vestido", "path", { d, "stroke-width": 0.5 }, "trazo", 0.4); });
  agregar("vestido", "path", { d: c.d, filter: filtroLapiz, "stroke-width": 0.95 }, "trazo", 1.1);
  c.costuras.forEach((d) => agregar("vestido", "path", { d, stroke: lineaTela, "stroke-width": 0.7 }, "trazo", 0.6));
  c.ballenas.forEach((d) => agregar("vestido", "path", { d, stroke: lineaTela, "stroke-width": 0.5, "stroke-opacity": 0.6 }, "trazo", 0.5));
  c.bajoBusto.forEach((d) => agregar("vestido", "path", { d, stroke: lineaTela, "stroke-width": 0.6 }, "trazo", 0.4));
  c.sombras.forEach((d) => agregar("vestido", "path", { d, stroke: lineaTela, "stroke-width": 0.55 }, "trazo", 0.2));

  if (g.cinturon) {
    agregar("detalles", "path", { d: g.cinturon.d, fill: "#d8c08f", "fill-opacity": 0.9 }, "aguada");
    agregar("detalles", "path", { d: g.cinturon.d, stroke: "#8a6a32", "stroke-width": 0.7 }, "trazo", 0.7);
    g.cinturon.cuentas.forEach(([x, y, r]) => agregar("detalles", "circle", { cx: x, cy: y, r: r * g.escala * 0.55, fill: "#fff8e6", stroke: "#b08d57", "stroke-width": 0.4 }, "aguada"));
    const [bx, by] = g.cinturon.broche;
    agregar("detalles", "path", { d: [0, 60, 120, 180, 240, 300].map((a) => { const r = (a * Math.PI) / 180; return `M${bx} ${by} L${bx + Math.cos(r) * 5} ${by + Math.sin(r) * 5}`; }).join(" "), stroke: "#fff8e6", "stroke-width": 2.2 }, "trazo", 0.4);
    agregar("detalles", "circle", { cx: bx, cy: by, r: 2.2, fill: "#e8d29a", stroke: "#8a6a32", "stroke-width": 0.5 }, "aguada");
  }
  if (detalles.has("COMP-CRISTALES")) {
    g.brillos.forEach(([x, y, a]) => {
      const t = 2.2 + a * 2.6;
      agregar("detalles", "path", { d: `M${x} ${y - t} L${x + t * 0.28} ${y} L${x} ${y + t} L${x - t * 0.28} ${y} Z M${x - t} ${y} L${x} ${y + t * 0.28} L${x + t} ${y} L${x} ${y - t * 0.28} Z`, fill: "#fffaf0", stroke: "#b08d57", "stroke-width": 0.35 }, "aguada");
    });
  }
  if (g.tiara) {
    agregar("detalles", "path", { d: g.tiara.d, stroke: "#b08d57", "stroke-width": 1.1 }, "trazo", 0.7);
    g.tiara.joyas.forEach(([x, y]) => agregar("detalles", "circle", { cx: x, cy: y, r: 1.3, fill: "#fff8e6", stroke: "#b08d57", "stroke-width": 0.4 }, "aguada"));
  }

  g.brazos.forEach((b) => {
    agregar("figura", "path", { d: b.d, fill: `url(#${id}-piel)`, filter: filtroAguada }, "aguada");
    if (b.guante) agregar("detalles", "path", { d: b.guante, fill: mezclar(tono, "#ffffff", oscuro ? 0.12 : 0.25), filter: filtroAguada }, "aguada");
    agregar("figura", "path", { d: b.d, filter: filtroLapiz }, "trazo", 1);
    if (b.guante) agregar("detalles", "path", { d: b.guante, "stroke-width": 0.7, "stroke-opacity": 0.6 }, "trazo", 0.8);
  });

  if (g.mangas) g.mangas.forEach((d) => {
    agregar("tela", "path", { d, fill: transparente ? `url(#${id}-forro)` : `url(#${id}-volumen)`, filter: filtroAguada }, "aguada");
    if (transparente) agregar("tela", "path", { d, fill: tono, "fill-opacity": 0.4 }, "aguada");
    agregar("vestido", "path", { d, filter: filtroLapiz, "stroke-width": 0.8 }, "trazo", 0.6);
  });

  const paso = animados.length ? Math.min(0.06, 2.6 / animados.length) : 0;
  animados.forEach(([e, duracion], i) => {
    e.style.setProperty("--t", `${(i * paso).toFixed(3)}s`);
    e.style.setProperty("--d", `${duracion}s`);
  });
  return svg;
}
