const RECORRIDO = 620;
const VOLTEO = 980;
const FRANJAS = 18;
const CURVA = 70;
const ONDA = 7;

const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms));
const rad = (grados) => (grados * Math.PI) / 180;
const suavizar = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

function copia(pagina, ancho, alto, x, radio) {
  const nodo = pagina.cloneNode(true);
  nodo.removeAttribute("id");
  nodo.removeAttribute("inert");
  nodo.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
  nodo.querySelectorAll("a, button, input").forEach((n) => n.setAttribute("tabindex", "-1"));
  nodo.querySelectorAll("img[loading]").forEach((n) => n.removeAttribute("loading"));
  Object.assign(nodo.style, { position: "absolute", top: "0", left: "0", width: `${ancho}px`, height: `${alto}px`, transform: `translateX(${-x}px)`, borderRadius: radio });
  return nodo;
}

function angulos(progreso, adelante, franjas) {
  const e = suavizar(progreso);
  const base = adelante ? -180 * e : -180 * (1 - e);
  const arco = Math.sin(Math.PI * progreso);
  const direccion = adelante ? -1 : 1;
  return Array.from({ length: franjas }, (_, i) => {
    const t = franjas > 1 ? i / (franjas - 1) : 0;
    const curva = direccion * CURVA * arco * t ** 1.6;
    const onda = ONDA * arco * Math.sin(Math.PI * 2 * t + progreso * 5);
    return base + curva + onda;
  });
}

function crearHoja(frente, dorso, ancho, alto) {
  const paso = ancho / FRANJAS;
  const radio = getComputedStyle(document.documentElement).getPropertyValue("--cuaderno-radio").trim() || "22px";
  const hoja = document.createElement("div");
  hoja.className = "cuaderno__hoja";
  hoja.setAttribute("aria-hidden", "true");
  hoja.style.height = `${alto}px`;
  const tiras = [];
  const sombras = [];
  let padre = hoja;
  for (let i = 0; i < FRANJAS; i += 1) {
    const tira = document.createElement("div");
    tira.className = "cuaderno__franja";
    tira.style.width = `${paso + (i < FRANJAS - 1 ? 2 : 0)}px`;
    tira.style.left = i === 0 ? "0px" : `${paso}px`;
    const caras = [
      ["cuaderno__cara cuaderno__frente", frente, i * paso, `0 ${radio} ${radio} 0`],
      ["cuaderno__cara cuaderno__dorso", dorso, ancho - (i + 1) * paso, `${radio} 0 0 ${radio}`],
    ].map(([clase, pagina, x, borde]) => {
      const cara = document.createElement("div");
      cara.className = clase;
      const sombra = document.createElement("div");
      sombra.className = "cuaderno__sombra";
      cara.append(copia(pagina, ancho, alto, x, borde), sombra);
      return [cara, sombra];
    });
    tira.append(caras[0][0], caras[1][0]);
    padre.append(tira);
    padre = tira;
    tiras.push(tira);
    sombras.push([caras[0][1], caras[1][1]]);
  }
  hoja.tiras = tiras;
  hoja.sombras = sombras;
  return hoja;
}

function girar(hoja, adelante) {
  const { tiras, sombras } = hoja;
  return new Promise((resolver) => {
    let inicio = null;
    function cuadro(ahora) {
      inicio ??= ahora;
      const progreso = Math.min(1, (ahora - inicio) / VOLTEO);
      const lista = angulos(progreso, adelante, tiras.length);

      const tono = lista.map((angulo) => Math.abs(Math.sin(rad(angulo))) ** 1.6);
      let previo = 0;
      lista.forEach((angulo, i) => {
        tiras[i].style.transform = `rotateY(${(angulo - previo).toFixed(2)}deg)`;
        previo = angulo;
        const desde = tono[Math.max(0, i - 1)];
        const hasta = tono[i];
        const frente = (t) => `rgba(43, 46, 52, ${(0.02 + 0.22 * t).toFixed(3)})`;
        const dorso = (t) => `rgba(90, 74, 42, ${(0.02 + 0.18 * t).toFixed(3)})`;
        sombras[i][0].style.background = `linear-gradient(90deg, ${frente(desde)}, ${frente(hasta)})`;
        sombras[i][1].style.background = `linear-gradient(90deg, ${dorso(hasta)}, ${dorso(desde)})`;
      });
      if (progreso < 1) requestAnimationFrame(cuadro); else resolver();
    }
    cuadro(performance.now());
  });
}

export function crearCuaderno({ visor, alPasar = () => {} }) {
  const izquierda = document.createElement("div");
  izquierda.className = "cuaderno__lado cuaderno__lado--izq";
  const derecha = document.createElement("div");
  derecha.className = "cuaderno__lado cuaderno__lado--der";
  const pliego = document.createElement("div");
  pliego.className = "cuaderno__pliego";
  pliego.append(izquierda, derecha);
  visor.append(pliego);

  let paginas = [];
  let actual = 0;
  let objetivo = 0;
  let corriendo = false;
  const vacia = () => {
    const nodo = document.createElement("div");
    nodo.className = "cuaderno__pagina cuaderno__pagina--vacia cuaderno__pagina--cuadricula";
    nodo.inert = true;
    nodo.setAttribute("aria-hidden", "true");
    return nodo;
  };
  const blanca = vacia();

  function marcar(indice) {
    paginas.forEach((pagina, i) => {
      const activa = i === indice;
      pagina.inert = !activa;
      pagina.classList.toggle("is-asomada", !activa);
      if (activa) pagina.removeAttribute("aria-hidden"); else pagina.setAttribute("aria-hidden", "true");
    });
    visor.classList.toggle("is-derecha", indice % 2 === 1);
  }

  function poner(lado, pagina) {
    const nodo = pagina ?? blanca;
    if (lado.firstElementChild !== nodo) lado.replaceChildren(nodo);
  }

  function colocar(indice) {
    const base = indice - (indice % 2);
    poner(izquierda, paginas[base]);
    poner(derecha, paginas[base + 1] ?? null);
    pliego.classList.add("sin-transicion");
    pliego.classList.toggle("is-final", indice % 2 === 1);
    void pliego.offsetWidth;
    pliego.classList.remove("sin-transicion");
    marcar(indice);
  }

  async function recorrer(final) {
    if (pliego.classList.contains("is-final") === final) return;
    pliego.classList.toggle("is-final", final);
    await esperar(RECORRIDO);
  }

  async function voltear(desde, hasta) {
    const adelante = hasta > desde;
    const baseDesde = desde - (desde % 2);
    const baseHasta = hasta - (hasta % 2);
    const ancho = izquierda.offsetWidth;
    const alto = izquierda.offsetHeight;
    const juego = paginas;
    await recorrer(true);
    if (paginas !== juego) return;
    const [frente, dorso] = adelante
      ? [paginas[baseDesde + 1] ?? vacia(), paginas[baseHasta] ?? vacia()]
      : [paginas[baseHasta + 1] ?? vacia(), paginas[baseDesde] ?? vacia()];
    const hoja = crearHoja(frente, dorso, ancho, alto);
    if (adelante) {
      poner(derecha, paginas[baseHasta + 1] ?? null);
    } else {
      poner(izquierda, paginas[baseHasta]);
    }
    pliego.append(hoja);
    marcar(hasta);
    await girar(hoja, adelante);
    hoja.remove();
    if (paginas !== juego) return;
    poner(izquierda, paginas[baseHasta]);
    poner(derecha, paginas[baseHasta + 1] ?? null);
    if (hasta % 2 === 0) await recorrer(false);
  }

  async function correr() {
    corriendo = true;
    visor.classList.add("is-moviendo");
    while (actual !== objetivo) {
      const destino = objetivo;
      const mismoPliego = actual - (actual % 2) === destino - (destino % 2);
      const juego = paginas;
      if (mismoPliego) { marcar(destino); await recorrer(destino % 2 === 1); }
      else await voltear(actual, destino);
      if (paginas !== juego) { colocar(actual); break; }
      actual = destino;
      alPasar(actual);
    }
    visor.classList.remove("is-moviendo");
    corriendo = false;
  }

  return {
    get actual() { return actual; },
    get total() { return paginas.length; },

    get destino() { return objetivo; },

    usar(nuevas, indice = 0) {
      paginas = nuevas;
      actual = objetivo = Math.max(0, Math.min(paginas.length - 1, indice));
      colocar(actual);
    },

    fijar(indice) {
      actual = objetivo = Math.max(0, Math.min(paginas.length - 1, indice));
      if (!corriendo) colocar(actual);
    },

    ir(indice) {
      objetivo = Math.max(0, Math.min(paginas.length - 1, indice));
      if (!corriendo && actual !== objetivo) return correr();
      return Promise.resolve();
    },
  };
}
