import { el } from "./dom.js";
import { loadImage } from "./images.js";
import { resizeImage } from "../data/site-images.js";
import { precio, monedaActual, datosPrecio } from "./moneda.js";
import { createFavoriteButton } from "./favoritos.js";
import { recorteDe, ENCUADRE_RECORTE, encuadrarRecorte } from "../data/fotos-prendas.js";

export function recorteDeTarjeta(prenda) {
  const recorte = recorteDe(prenda?.codigo, "frontal");
  return recorte && ENCUADRE_RECORTE[prenda.codigo] && prenda.imagenPrincipal === `img/prendas/${prenda.codigo}/frontal.jpg` ? recorte : null;
}

function prepararRecorte(tarjeta, foto, url, encuadre) {
  const img = el("img", { className: "tarjeta__recorte", attrs: { alt: "", "aria-hidden": "true", decoding: "async" } });
  const colocar = () => {
    const caja = tarjeta.querySelector(".tarjeta__media").getBoundingClientRect();
    if (!caja.width || !foto.naturalWidth) return;
    const lugar = encuadrarRecorte({ ancho: caja.width, alto: caja.height, fotoAncho: foto.naturalWidth, fotoAlto: foto.naturalHeight }, encuadre);
    Object.assign(img.style, { top: lugar.top, height: lugar.height, left: lugar.left });
    tarjeta.style.setProperty("--origen-recorte", lugar.origen);
  };
  const preparar = () => {
    colocar();
    if (img.src) return;
    img.addEventListener("load", () => img.decode().catch(() => {}).then(() => tarjeta.classList.add("tiene-recorte")), { once: true });
    img.src = url;
  };
  tarjeta.addEventListener("pointerenter", preparar);
  tarjeta.addEventListener("focusin", preparar);
  return img;
}

export function createTarjeta(prenda) {
  const href = `#/catalogo/${encodeURIComponent(prenda.codigo)}`;
  const imagen = el("img", { attrs: { alt: `Vestido ${prenda.nombre}, ${prenda.etiquetaDivision}, ${prenda.color.toLowerCase()}`, loading: "lazy" } });

  const tarjeta = el("article", { className: "tarjeta", dataset: { category: prenda.division, code: prenda.codigo } }, [
    el("div", { className: "tarjeta__media media-frame" }, [
      imagen,
      prenda.disponibilidad !== "disponible"
        ? el("span", { className: `tarjeta__badge tarjeta__badge--${prenda.disponibilidad}`, text: prenda.etiquetaDisponibilidad })
        : null,
    ]),

    el("div", { className: "tarjeta__caption" }, [
      el("div", { className: "tarjeta__texto" }, [
        el("h3", { className: "tarjeta__name" }, [
          el("a", { className: "tarjeta__link", text: prenda.nombre, attrs: { href } }),
        ]),
        el("p", { className: "tarjeta__price", text: precio(prenda.precio), dataset: datosPrecio(prenda.precio) }),
      ]),
      el("span", { className: "tarjeta__ir", attrs: { "aria-hidden": "true" } }, [el("span", { text: "→" })]),
    ]),
    createFavoriteButton(prenda),
  ]);

  const recorte = recorteDeTarjeta(prenda);
  if (recorte) {
    tarjeta.classList.add("tarjeta--recorte");
    tarjeta.querySelector(".tarjeta__media").after(prepararRecorte(tarjeta, imagen, recorte, ENCUADRE_RECORTE[prenda.codigo]));
  }

  loadImage(imagen, resizeImage(prenda.imagenPrincipal, 900));
  return tarjeta;
}

export function createCardCache() {
  const cache = new WeakMap();
  return (prenda) => {
    const guardada = cache.get(prenda);
    if (guardada?.moneda === monedaActual()) return guardada.tarjeta;
    const tarjeta = createTarjeta(prenda);
    cache.set(prenda, { tarjeta, moneda: monedaActual() });
    return tarjeta;
  };
}
