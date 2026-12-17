import { el } from "./dom.js";
import { loadImage } from "./images.js";

export function montarFranja(raiz, fotos) {
  const n = fotos.length;
  const pista = el("div", { className: "franja__pista" });
  raiz.style.setProperty("--n", n);
  fotos.forEach(({ src, alt }, i) => {
    const img = el("img", { attrs: { alt, loading: "lazy", draggable: "false" } });
    loadImage(img, src);
    pista.append(el("figure", { className: "franja__tarjeta media-frame", attrs: { style: `--angulo:${(360 / n) * i}deg` } }, [img]));
  });
  raiz.replaceChildren(pista);

  let giro = 0, velocidad = 0, arrastre = null, visible = false, ultimo = 0, cuadro = 0;
  const BASE = -0.0025;

  function paso(t) {
    const dt = Math.min(50, t - (ultimo || t));
    ultimo = t;
    if (!arrastre) {
      velocidad += (BASE - velocidad) * Math.min(1, dt / 700);
      giro += velocidad * dt;
    }
    pista.style.transform = `translateZ(calc(var(--radio) * -1)) rotateY(${giro}deg)`;
    cuadro = visible ? requestAnimationFrame(paso) : 0;
  }
  new IntersectionObserver(([entrada]) => {
    visible = entrada.isIntersecting;
    if (visible && !cuadro) { ultimo = 0; cuadro = requestAnimationFrame(paso); }
  }).observe(raiz);

  const gradosPorPx = () => {
    const ancho = pista.firstElementChild?.offsetWidth || 300;
    const radio = (ancho / 2 + 10) / Math.tan(Math.PI / n);
    return 180 / (Math.PI * radio);
  };
  raiz.addEventListener("pointerdown", (evento) => {
    arrastre = { x: evento.clientX, t: performance.now(), k: gradosPorPx() };
    raiz.setPointerCapture(evento.pointerId);
    raiz.classList.add("is-arrastrando");
  });
  raiz.addEventListener("pointermove", (evento) => {
    if (!arrastre) return;
    const ahora = performance.now();
    const delta = (evento.clientX - arrastre.x) * arrastre.k;
    giro += delta;
    velocidad = delta / Math.max(16, ahora - arrastre.t);
    arrastre = { ...arrastre, x: evento.clientX, t: ahora };
  });
  const soltar = () => { arrastre = null; raiz.classList.remove("is-arrastrando"); };
  raiz.addEventListener("pointerup", soltar);
  raiz.addEventListener("pointercancel", soltar);
  raiz.addEventListener("keydown", (evento) => {
    if (evento.key === "ArrowLeft") velocidad = 0.12;
    if (evento.key === "ArrowRight") velocidad = -0.12;
  });
}
