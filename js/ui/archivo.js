export function montarArchivo({ lista, selector, fondo = () => null }) {
  lista.classList.add("archivo");
  let animando = false;
  let enEspera = null;

  lista.addEventListener("click", (evento) => {
    const ficha = evento.target.closest(selector);
    if (ficha && !evento.target.closest("a, button, input")) ficha.focus({ preventScroll: true });
  });

  async function cambiar(actualizar) {
    if (animando) { enEspera = actualizar; return; }
    animando = true;
    lista.classList.add("is-cambiando");

    const tunel = fondo();
    if (!lista.firstElementChild && tunel?.offsetParent) {
      await emerger(actualizar, tunel);
      lista.classList.remove("is-cambiando");
      animando = false;
      if (enEspera) { const siguiente = enEspera; enEspera = null; cambiar(siguiente); }
      return;
    }

    const viejas = [...lista.querySelectorAll(selector)];
    await Promise.all(viejas.map((ficha, i) => ficha.animate(
      [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(24px)", opacity: 0 }],
      { duration: 360, delay: (viejas.length - 1 - i) * 50, easing: "cubic-bezier(.4, 0, .2, 1)", fill: "forwards" },
    ).finished.catch(() => {})));

    actualizar();

    const nuevas = [...lista.querySelectorAll(selector)];
    await Promise.all(nuevas.map((ficha, i) => ficha.animate(
      [
        { transform: "translateY(-46px) scale(.97)", opacity: 0 },
        { transform: "translateY(4px) scale(1)", opacity: 1, offset: 0.75 },
        { transform: "translateY(0) scale(1)", opacity: 1 },
      ],
      { duration: 560, delay: 60 + i * 110, easing: "cubic-bezier(.2, .8, .2, 1)", fill: "backwards" },
    ).finished.catch(() => {})));

    lista.classList.remove("is-cambiando");
    animando = false;
    if (enEspera) { const siguiente = enEspera; enEspera = null; cambiar(siguiente); }
  }

  async function emerger(actualizar, tunel) {
    const salida = tunel.parentElement;
    salida.classList.add("is-emergiendo");
    actualizar();
    const duracion = 1150;
    await Promise.all([
      lista.animate(
        [
          { transform: "scale(.16)", opacity: 0, filter: "blur(6px)" },
          { transform: "scale(.5)", opacity: 1, filter: "blur(1px)", offset: 0.45 },
          { transform: "scale(1)", opacity: 1, filter: "blur(0)" },
        ],
        { duration: duracion, easing: "cubic-bezier(.55, 0, .25, 1)" },
      ).finished.catch(() => {}),
      tunel.animate(
        [{ opacity: 1, transform: "scale(1)" }, { opacity: 1, offset: 0.4 }, { opacity: 0, transform: "scale(1.25)" }],
        { duration: duracion, easing: "ease-in" },
      ).finished.catch(() => {}),
    ]);
    salida.classList.remove("is-emergiendo");
  }

  return { cambiar };
}
