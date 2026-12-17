import { el } from "./dom.js";
import { loadImage } from "./images.js";
import { resizeImage } from "../data/site-images.js";

const DURACION = 900;

const IMAGENES = { a: "img/acceso/ropero.jpg", b: "img/acceso/probador.jpg" };

const cacheImagenes = {};
const imagen = (lado) => {
  if (!cacheImagenes[lado]) {
    const img = el("img", { attrs: { alt: "", decoding: "async" } });
    loadImage(img, resizeImage(IMAGENES[lado], 1100));
    cacheImagenes[lado] = el("div", { className: "cubo__imagen", attrs: { "aria-hidden": "true" } }, [img]);
  }
  return cacheImagenes[lado];
};

export const precargarCubo = () => { imagen("a"); imagen("b"); };
const cara = (contenido) => el("div", { className: "cubo__cara" }, [contenido]);

export function pintarCubo(raiz, lado, formulario) {
  let cubo = raiz.querySelector(":scope > .cubo");
  const contenidos = lado === "a" ? [imagen("a"), formulario] : [formulario, imagen("b")];

  if (!cubo) {
    precargarCubo();
    cubo = el("div", { className: "cubo", dataset: { lado } }, ["izq", "der"].map((col, i) =>
      el("div", { className: `cubo__col cubo__col--${col}` }, [el("div", { className: "cubo__giro" }, [cara(contenidos[i])])])));
    raiz.replaceChildren(cubo);
    return Promise.resolve();
  }

  if (cubo.dataset.lado === lado) {
    const col = cubo.querySelector(lado === "a" ? ".cubo__col--der" : ".cubo__col--izq");
    col.querySelector(".cubo__cara").replaceChildren(formulario);
    return Promise.resolve();
  }

  const vaAB = lado === "b";
  cubo.dataset.lado = lado;
  const giros = [...cubo.querySelectorAll(".cubo__col")].map((col, i) => {
    const giro = col.querySelector(".cubo__giro");
    const vieja = giro.querySelector(".cubo__cara");
    const nueva = cara(contenidos[i]);

    const sube = (i === 0) === vaAB;
    const h = col.clientHeight;
    nueva.classList.add("cubo__cara--entra");
    nueva.style.transform = `rotateX(${sube ? -90 : 90}deg) translateZ(${h / 2}px)`;
    vieja.style.transform = `translateZ(${h / 2}px)`;
    giro.append(nueva);

    const animacion = giro.animate(
      [{ transform: `translateZ(${-h / 2}px) rotateX(0deg)` }, { transform: `translateZ(${-h / 2}px) rotateX(${sube ? 90 : -90}deg)` }],
      { duration: DURACION, easing: "cubic-bezier(.76, 0, .24, 1)" },
    );
    return animacion.finished.catch(() => {}).then(() => {
      vieja.remove();
      nueva.classList.remove("cubo__cara--entra");
      nueva.style.transform = "";
    });
  });
  return Promise.all(giros);
}
