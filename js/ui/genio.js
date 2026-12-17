const PASOS = 14;
const PELLIZCO = 0.16;
const limitar = (v) => Math.min(1, Math.max(0, v));

export function siluetaGenio(p) {
  const cierre = PELLIZCO * (1 - limitar(p)) ** 1.4;
  const izquierda = [];
  const derecha = [];
  for (let i = 0; i <= PASOS; i++) {
    const v = i / PASOS;
    const x = cierre * (1 - v) ** 2.2 * 100;
    izquierda.push(`${x.toFixed(2)}% ${(v * 100).toFixed(2)}%`);
    derecha.unshift(`${(100 - x).toFixed(2)}% ${(v * 100).toFixed(2)}%`);
  }
  return `polygon(${[...izquierda, ...derecha].join(", ")})`;
}

export function initGenio() {
  const pie = document.getElementById("pie");
  if (!pie) return;
  let pendiente = false;

  function pintar() {
    pendiente = false;
    const alto = window.innerHeight;
    const arriba = pie.getBoundingClientRect().top;

    const p = limitar((alto - arriba) / (alto * 0.85));
    pie.style.clipPath = p >= 1 ? "" : siluetaGenio(p);
  }

  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } };
  window.addEventListener("scroll", pedir, { passive: true });
  window.addEventListener("resize", pedir);
  pintar();
}
