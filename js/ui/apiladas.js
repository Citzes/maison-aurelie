const limitar = (v) => Math.min(1, Math.max(0, v));

export function initApiladas() {
  const lista = document.getElementById("apiladas");
  if (!lista) return;
  const items = [...lista.querySelectorAll(".apilada")];
  let pendiente = false;
  let visible = false;

  function pintar() {
    pendiente = false;
    const alto = window.innerHeight;
    const progresos = items.map((item) => {
      const tope = parseFloat(getComputedStyle(item).top) || 0;
      const arriba = item.getBoundingClientRect().top;

      return limitar((alto - arriba) / Math.max(1, alto - tope));
    });
    items.forEach((item, indice) => {
      item.style.setProperty("--p", progresos[indice].toFixed(3));
      item.style.setProperty("--c", (progresos[indice + 1] ?? 0).toFixed(3));
    });
  }

  const pedir = () => { if (visible && !pendiente) { pendiente = true; requestAnimationFrame(pintar); } };
  new IntersectionObserver(([entrada]) => { visible = entrada.isIntersecting; pedir(); }, { rootMargin: "100px 0px" }).observe(lista);
  window.addEventListener("scroll", pedir, { passive: true });
  window.addEventListener("resize", pedir);
  pintar();
}
