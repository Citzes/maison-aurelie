import { el } from "./dom.js";

const FRANJAS = 6;
export const CUBRIR = 500 + (FRANJAS - 1) * 50;
export const DESCUBRIR = 550 + (FRANJAS - 1) * 50;

let capa = null;
let fase = "quieta";
let cambioPendiente = null;
let reloj = 0;

function crear() {
  capa = el("div", { className: "cortina", attrs: { "aria-hidden": "true" } },
    Array.from({ length: FRANJAS }, (_, i) => el("span", { className: "cortina__franja", attrs: { style: `--i: ${i}` } })));
  document.body.append(capa);
}

function terminar() {

  capa.classList.add("is-reinicio");
  capa.classList.remove("is-cubriendo", "is-saliendo");
  void capa.offsetWidth;
  capa.classList.remove("is-reinicio");
  fase = "quieta";
}

export function conCortina(cambiar) {
  if (!capa) crear();
  cambioPendiente = cambiar;
  if (fase === "cubriendo") return;
  clearTimeout(reloj);
  fase = "cubriendo";
  capa.classList.remove("is-saliendo");
  void capa.offsetWidth;
  capa.classList.add("is-cubriendo");
  reloj = setTimeout(() => {
    const ejecutar = cambioPendiente;
    cambioPendiente = null;
    ejecutar?.();
    fase = "descubriendo";
    requestAnimationFrame(() => {
      capa.classList.add("is-saliendo");
      reloj = setTimeout(terminar, DESCUBRIR);
    });
  }, CUBRIR);
}
