import { el } from "./dom.js";
import { router } from "../core/router.js";
import { precio, datosPrecio } from "./moneda.js";
import { recorteDe } from "../data/fotos-prendas.js";

const dos = (n) => String(n).padStart(2, "0");

function colocar(figura, distancia) {
  let x, y, escala, desenfoque, opacidad;
  if (distancia < 0) {
    x = 38; y = 6; escala = 1.45; desenfoque = 3; opacidad = 0;
  } else {
    const d = distancia;
    x = -d * 50;
    y = -d * 2.2;
    escala = Math.max(0.32, 1 - d * 0.16);
    desenfoque = d === 0 ? 0 : Math.min(9, 1.6 + (d - 1) * 1.7);
    opacidad = d === 0 ? 1 : Math.max(0, 0.9 - (d - 1) * 0.16);
  }
  const profundidad = distancia < 0 ? 1.4 : 1 / (1 + distancia * 0.7);
  figura.style.setProperty("--prof", profundidad.toFixed(3));
  figura.style.setProperty("--x", `${x}%`);
  figura.style.setProperty("--y", `${y}%`);
  figura.style.setProperty("--s", escala.toFixed(3));
  figura.style.setProperty("--b", `${desenfoque.toFixed(1)}px`);
  figura.style.opacity = opacidad.toFixed(2);
  figura.style.zIndex = String(distancia < 0 ? 40 : 30 - distancia);
  figura.style.pointerEvents = distancia < 0 ? "none" : "";
  figura.classList.toggle("is-activa", distancia === 0);
  figura.tabIndex = distancia === 0 ? 0 : -1;
  figura.setAttribute("aria-current", distancia === 0 ? "true" : "false");
  figura.setAttribute("aria-hidden", distancia < 0 ? "true" : "false");
}

export function crearPasarela(looks) {
  let activo = 0;
  const total = looks.length;

  const numero = el("strong", { className: "desfile-contador__numero", text: "01" });
  const nombre = el("a", { className: "desfile-contador__nombre" });
  const monto = el("span", { className: "desfile-contador__precio" });
  const contador = el("div", { className: "desfile-contador", attrs: { "aria-live": "polite" } }, [
    el("span", { className: "desfile-contador__etiqueta", text: "Look" }),
    el("p", { className: "desfile-contador__cifra" }, [numero, el("span", { className: "desfile-contador__total", text: `de ${dos(total)}` })]),
    el("p", { className: "desfile-contador__prenda" }, [nombre, monto]),
  ]);

  const figuras = looks.map((look, indice) => {
    const etiqueta = look.prenda ? `Look ${dos(indice + 1)}: ${look.prenda.nombre}` : `Look ${dos(indice + 1)}`;
    return el("button", {
      className: "desfile-figura",
      attrs: { type: "button", "aria-label": etiqueta },
      on: { click: () => (indice === activo && look.prenda ? router.navigate(`#/catalogo/${encodeURIComponent(look.prenda.codigo)}`) : ir(indice)) },
    }, [
      el("span", { className: "desfile-figura__capa" }, [look.prenda ? el("img", { attrs: { src: recorteDe(look.prenda.codigo, "3-4") ?? recorteDe(look.prenda.codigo, "frontal") ?? look.prenda.imagenPrincipal, alt: "", draggable: "false", decoding: "async" } }) : null]),
      el("span", { className: "desfile-figura__piso", attrs: { "aria-hidden": "true" } }),
    ]);
  });

  function ir(indice) {
    activo = Math.min(total - 1, Math.max(0, indice));
    figuras.forEach((figura, i) => colocar(figura, i - activo));
    if (flechas) {
      flechas[0].disabled = activo === 0;
      flechas[1].disabled = activo === total - 1;
    }
    numero.textContent = dos(activo + 1);
    const { prenda } = looks[activo];
    if (prenda) {
      nombre.textContent = prenda.nombre;
      nombre.href = `#/catalogo/${encodeURIComponent(prenda.codigo)}`;
      nombre.hidden = false;
      monto.textContent = precio(prenda.precio);
      Object.assign(monto.dataset, datosPrecio(prenda.precio));
    } else {
      nombre.hidden = true;
      monto.textContent = "";
    }
  }

  const flecha = (texto, etiqueta, delta) => el("button", {
    className: "desfile-flecha",
    attrs: { type: "button", "aria-label": etiqueta },
    on: { click: () => ir(activo + delta) },
  }, [el("span", { text: texto, attrs: { "aria-hidden": "true" } })]);

  const flechas = total > 1 ? [flecha("←", "Look anterior", -1), flecha("→", "Look siguiente", 1)] : null;

  const pasarela = el("div", {
    className: "desfile-pasarela",
    attrs: { role: "group", "aria-roledescription": "pasarela", "aria-label": "Looks del desfile; usa las flechas para cambiar" },
    on: {
      keydown: (evento) => {
        if (evento.key === "ArrowRight") { evento.preventDefault(); ir(activo + 1); figuras[activo].focus(); }
        if (evento.key === "ArrowLeft") { evento.preventDefault(); ir(activo - 1); figuras[activo].focus(); }
      },
    },
  }, figuras);

  const escena = el("div", { className: "desfile-escena" }, [
    pasarela,
    flechas ? el("div", { className: "desfile-flechas" }, flechas) : null,
  ]);

  let px = 0, py = 0, sy = 0, pendiente = false;
  const aplicar = () => {
    pendiente = false;
    escena.style.setProperty("--px", px.toFixed(3));
    escena.style.setProperty("--py", (py + sy).toFixed(3));
  };
  const programar = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(aplicar); } };
  escena.addEventListener("pointermove", (evento) => {
    const caja = escena.getBoundingClientRect();
    px = ((evento.clientX - caja.left) / caja.width - 0.5) * 2;
    py = ((evento.clientY - caja.top) / caja.height - 0.5) * 2;
    programar();
  });
  escena.addEventListener("pointerleave", () => { px = 0; py = 0; programar(); });
  const alScroll = () => {
    if (!escena.isConnected) { window.removeEventListener("scroll", alScroll); return; }
    const caja = escena.getBoundingClientRect();
    sy = Math.max(-1, Math.min(1, ((caja.top + caja.height / 2) / innerHeight - 0.5) * 2)) * 0.8;
    programar();
  };
  window.addEventListener("scroll", alScroll, { passive: true });
  requestAnimationFrame(alScroll);

  ir(0);
  return { escena, contador };
}
