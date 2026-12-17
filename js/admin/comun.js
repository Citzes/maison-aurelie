import { modificar } from "../core/store.js";
import { el, normalizeText } from "../ui/dom.js";
import { showToast, announce } from "../ui/status.js";
import { devolverFoco } from "./dialogos.js";

export function ejecutar(mutacion, mensajeExito) {
  const origen = document.activeElement;
  try {
    const { guardado } = modificar(mutacion);
    showToast(guardado.ok ? mensajeExito : `${mensajeExito} No se pudo guardar en el navegador.`, guardado.ok ? "success" : "error");
    announce(mensajeExito);
    devolverFoco(origen);
    return true;
  } catch (error) {
    showToast(error.message, "error");
    announce(error.message);
    return false;
  }
}

export function guardarDesdeFormulario(mutacion, mensajeExito) {
  const { guardado } = modificar(mutacion);
  showToast(guardado.ok ? mensajeExito : `${mensajeExito} No se pudo guardar en el navegador.`, guardado.ok ? "success" : "error");
  announce(mensajeExito);
}

export const boton = (texto, alHacerClic, { variante = "", foco = null, etiqueta = null, deshabilitado = false } = {}) => {
  const nodo = el("button", {
    className: `admin-action${variante ? ` admin-action--${variante}` : ""}`,
    text: texto,
    attrs: { type: "button", ...(etiqueta ? { "aria-label": etiqueta } : {}) },
    dataset: foco ? { foco } : {},
    on: { click: alHacerClic },
  });
  nodo.disabled = deshabilitado;
  return nodo;
};

export const insignia = (texto, tono = "") => el("span", { className: `admin-badge${tono ? ` admin-badge--${tono}` : ""}`, text: texto });

export function encabezado(titulo, descripcion, acciones = []) {
  return el("div", { className: "admin-section__head" }, [
    el("div", {}, [
      el("h2", { className: "admin-section__title", text: titulo, attrs: { tabindex: "-1", "data-panel-heading": "" } }),
      descripcion ? el("p", { className: "admin-section__text", text: descripcion }) : null,
    ]),
    acciones.length ? el("div", { className: "admin-section__actions" }, acciones) : null,
  ]);
}

export function barraFiltros(estado, controles, alCambiar) {
  return el("div", { className: "admin-filters", attrs: { role: "search" } }, controles.map((control) => {
    const id = `flt-${control.name}`;
    let nodo;
    if (control.type === "select") {
      nodo = el("select", { attrs: { id } }, control.options.map(([valor, texto]) => el("option", { text: texto, attrs: { value: valor } })));
      nodo.value = estado[control.name] ?? "";
      nodo.addEventListener("change", () => { estado[control.name] = nodo.value; alCambiar(); });
    } else {
      nodo = el("input", { attrs: { id, type: "search", placeholder: control.placeholder ?? "Buscar…", autocomplete: "off" } });
      nodo.value = estado[control.name] ?? "";
      nodo.addEventListener("input", () => {
        estado[control.name] = nodo.value;
        clearTimeout(estado._timer);
        estado._timer = setTimeout(() => { alCambiar(); document.getElementById(id)?.focus(); }, 200);
      });
    }
    return el("div", { className: "admin-filters__field" }, [el("label", { text: control.label, attrs: { for: id } }), nodo]);
  }));
}

export const coincide = (consulta, ...textos) => {
  const terminos = normalizeText(consulta ?? "").split(/\s+/).filter(Boolean);
  const texto = normalizeText(textos.join(" "));
  return terminos.every((termino) => texto.includes(termino));
};

export function tabla({ titulo, columnas, filas, vacio = "No hay registros que coincidan." }) {
  const resumen = el("p", { className: "admin-table__count", text: `${filas.length} ${filas.length === 1 ? "registro" : "registros"}` });
  if (!filas.length) return el("div", {}, [resumen, el("p", { className: "admin-empty", text: vacio })]);
  return el("div", {}, [
    resumen,
    el("div", { className: "admin-table__scroll", attrs: { tabindex: "0", role: "region", "aria-label": `${titulo} (desplazable)` } }, [
      el("table", { className: "admin-table" }, [
        el("caption", { className: "visually-hidden", text: titulo }),
        el("thead", {}, [el("tr", {}, columnas.map((columna) => el("th", { text: columna.titulo, attrs: { scope: "col" }, className: columna.clase ?? "" })))]),
        el("tbody", {}, filas.map((fila) => el("tr", {}, columnas.map((columna, indice) => {
          const valor = columna.valor(fila);
          const celda = el(indice === 0 ? "th" : "td", { className: columna.clase ?? "", attrs: indice === 0 ? { scope: "row" } : {} });
          if (valor instanceof Node) celda.append(valor); else celda.textContent = valor ?? "—";
          return celda;
        })))),
      ]),
    ]),
  ]);
}

export const acciones = (...botones) => el("div", { className: "admin-row-actions" }, botones.filter(Boolean));
