const limitar = (v) => Math.min(1, Math.max(0, v));

export function progresoEntrada(desplazado, inicio) {
  return limitar(desplazado / Math.max(1, inicio));
}

export function progresoAbajo(abajo, pantalla) {
  return limitar((pantalla - abajo) / (pantalla * 0.65));
}

export function progresoSalida(abajo, pantalla) {
  return limitar((pantalla - abajo) / (pantalla * 0.85));
}

export function initEscena() {
  const escena = document.getElementById("escena");
  if (!escena) return;
  let pendiente = false;
  let visible = false;
  const hero = document.querySelector(".hero");

  function pintar() {
    pendiente = false;
    const caja = escena.getBoundingClientRect();
    const pantalla = window.innerHeight;
    const entra = progresoEntrada(window.scrollY, caja.top + window.scrollY);
    const sale = progresoSalida(caja.bottom, pantalla);

    escena.style.setProperty("--arriba", entra.toFixed(4));

    hero?.classList.toggle("is-tapado", entra >= 1);
    escena.style.setProperty("--abajo", progresoAbajo(caja.bottom, pantalla).toFixed(4));
    const listo = entra > 0.7;
    if (listo && sale < 0.3) escena.classList.add("is-lista");
    else if (!listo || sale > 0.6) escena.classList.remove("is-lista");
  }

  const pedir = () => { if (visible && !pendiente) { pendiente = true; requestAnimationFrame(pintar); } };
  new IntersectionObserver(([entrada]) => { visible = entrada.isIntersecting; pedir(); }, { rootMargin: "100px 0px" }).observe(escena);
  window.addEventListener("scroll", pedir, { passive: true });
  window.addEventListener("resize", pedir);
  pintar();
}
