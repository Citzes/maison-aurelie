import { el } from "./dom.js";
import { loadImage } from "./images.js";
import { formatoFecha } from "./formato.js";
import { etiquetaDivision } from "../model/prenda.js";
import { escenaDe, recorteDe } from "../data/fotos-prendas.js";

const foto = (url, clase) => {
  const imagen = el("img", { className: clase, attrs: { alt: "", decoding: "async" } });
  if (url) loadImage(imagen, url);
  return imagen;
};

const favoritasDe = (casa, perfil) => perfil.favoritos.map((codigo) => casa.prendaPublica(codigo)).filter(Boolean);

function protagonista(casa, perfil) {
  return favoritasDe(casa, perfil).find((prenda) => escenaDe(prenda))
    ?? casa.prendasDestacadas().find((prenda) => escenaDe(prenda)) ?? casa.prendasActivas()[0] ?? null;
}

const proximaCita = (casa, perfil) => casa.citasDe(perfil.id)
  .filter((cita) => cita.estaActiva && !cita.yaInicio()).sort((a, b) => a.inicio - b.inicio)[0] ?? null;

const SVG = "http://www.w3.org/2000/svg";
function icono(trazos) {
  const svg = document.createElementNS(SVG, "svg");
  for (const [atributo, valor] of Object.entries({ viewBox: "0 0 24 24", width: "18", height: "18", fill: "none", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })) svg.setAttribute(atributo, valor);
  for (const d of trazos) { const path = document.createElementNS(SVG, "path"); path.setAttribute("d", d); svg.append(path); }
  return svg;
}
const ICONOS = {
  salir: ["M15 4h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-3", "M10 16l-4-4 4-4M6 12h10"],
  mas: ["M12 5v14M5 12h14"],
  palomita: ["M5 12.5l4.5 4.5L19 7.5"],
};

export function crearFichaPerfil(casa, perfil, { alCerrarSesion }) {
  const portada = protagonista(casa, perfil);

  return el("section", { className: "perfil", attrs: { "aria-label": `Perfil de ${perfil.nombre}` } }, [
    el("div", { className: "perfil__portada" }, [
      foto(portada ? escenaDe(portada) ?? portada.imagenPrincipal : null, "perfil__portada-img"),
    ]),
    el("span", { className: "perfil__avatar", attrs: { "aria-hidden": "true" } }, [el("span", { text: perfil.iniciales })]),
    el("div", { className: "perfil__fila" }, [
      el("span", { attrs: { "aria-hidden": "true" } }),
      el("p", { className: "perfil__nombre", text: perfil.nombre }),
      el("div", { className: "perfil__acciones perfil__acciones--der" }, [
        el("button", { className: "perfil__redondo", attrs: { type: "button", "aria-label": "Cerrar sesión", title: "Cerrar sesión" }, on: { click: alCerrarSesion } }, [icono(ICONOS.salir)]),
      ]),
    ]),
  ]);
}

export function crearLateralPerfil(casa, perfil) {
  const favoritos = new Set(perfil.favoritos);
  const sugeridas = casa.prendasDestacadas().filter((prenda) => !favoritos.has(prenda.codigo)).slice(0, 3);
  const cita = proximaCita(casa, perfil);

  return [
    el("section", { className: "lateral__tarjeta", attrs: { "aria-labelledby": "lateralRecomendados" } }, [
      el("div", { className: "lateral__cabeza" }, [
        el("h2", { className: "lateral__titulo", attrs: { id: "lateralRecomendados" } }, [el("span", { text: "Recomendados" }), el("span", { className: "lateral__insignia", text: String(sugeridas.length) })]),
        el("a", { className: "lateral__ver", text: "Ver todo", attrs: { href: "#/catalogo" } }),
      ]),
      el("ul", { className: "lateral__lista" }, sugeridas.map((prenda) => el("li", { className: "lateral__item" }, [
        el("span", { className: "lateral__mini" }, [foto(recorteDe(prenda.codigo, "frontal") ?? prenda.imagenPrincipal, "lateral__mini-img")]),
        el("span", { className: "lateral__texto" }, [
          el("span", { className: "lateral__nombre", text: prenda.nombre }),
          el("span", { className: "lateral__detalle", text: etiquetaDivision(prenda.division) }),
        ]),
        el("a", { className: "lateral__mas", attrs: { href: `#/catalogo/${encodeURIComponent(prenda.codigo)}`, "aria-label": `Ver ${prenda.nombre}` } }, [icono(ICONOS.mas)]),
      ]))),
    ]),

    el("section", { className: "lateral__tarjeta", attrs: { "aria-labelledby": "lateralCita" } }, [
      el("h2", { className: "lateral__titulo", text: "Próxima cita", attrs: { id: "lateralCita" } }),
      el("p", { className: "lateral__cita" }, cita
        ? [el("strong", { text: cita.servicio }), el("span", { text: `${formatoFecha(cita.fecha)}, ${cita.hora} h` })]
        : [el("span", { text: "No tienes citas próximas." })]),
      el("a", { className: "lateral__accion", text: cita ? "Ver mis citas" : "Agendar una cita", attrs: { href: cita ? "#/mi-espacio?seccion=citas" : "#/citas" } }),
    ]),

    el("section", { className: "lateral__tarjeta lateral__tarjeta--oscura", attrs: { "aria-labelledby": "lateralMedida" } }, [
      el("h2", { className: "lateral__titulo", text: "Diseña a medida", attrs: { id: "lateralMedida" } }),
      el("ul", { className: "lateral__incluye" }, ["Silueta, tela y color a tu elección", "Cotización al instante"].map((texto) => el("li", {}, [icono(ICONOS.palomita), el("span", { text: texto })]))),
      el("a", { className: "lateral__accion lateral__accion--clara", text: "Abrir el configurador", attrs: { href: "#/a-medida" } }),
    ]),
  ];
}
