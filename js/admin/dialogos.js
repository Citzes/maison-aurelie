import { el } from "../ui/dom.js";
import { sacudir } from "../ui/sacudir.js";
import { construirCampos, leerCampos } from "./formulario.js";

const dialogo = document.getElementById("adminDialog");
const form = document.getElementById("adminForm");
const titulo = document.getElementById("adminDialogTitle");
const cuerpo = document.getElementById("adminFormBody");
const errorBox = document.getElementById("adminFormError");
const botonGuardar = document.getElementById("adminSave");

const confirmacion = document.getElementById("confirmDialog");
const confirmTitulo = document.getElementById("confirmTitle");
const confirmMensaje = document.getElementById("confirmMessage");
const confirmAceptar = document.getElementById("confirmAccept");

let actual = null;

export function devolverFoco(origen) {
  if (origen?.isConnected) { origen.focus(); return; }
  const clave = origen?.dataset?.foco;
  const equivalente = clave && document.querySelector(`[data-foco="${CSS.escape(clave)}"]`);
  (equivalente ?? document.querySelector("#adminPanel [data-panel-heading]"))?.focus();
}

function pintar() {
  cuerpo.replaceChildren(...construirCampos(actual.campos, actual.valores));
}

function mostrarErrores(error) {
  const detalles = error.detalles?.length ? error.detalles.slice(0, 6) : [];
  errorBox.replaceChildren(el("strong", { text: error.message }), ...(detalles.length ? [el("ul", {}, detalles.map((d) => el("li", { text: d })))] : []));
  errorBox.hidden = false;
  errorBox.focus();
  sacudir(errorBox);
}

export function abrirFormulario({ titulo: textoTitulo, campos, valores = {}, alGuardar, textoGuardar = "Guardar" }) {
  actual = { campos, valores: { ...valores }, alGuardar, origen: document.activeElement };
  titulo.textContent = textoTitulo;
  botonGuardar.textContent = textoGuardar;
  errorBox.hidden = true;
  errorBox.replaceChildren();
  pintar();
  dialogo.showModal();
  cuerpo.querySelector("input:not([readonly]), select:not([disabled]), textarea")?.focus();
}

export function cerrarFormulario() {
  if (dialogo.open) dialogo.close();
}

export function initDialogos() {

  form.addEventListener("change", (event) => {
    const campo = actual?.campos.find((item) => item.name === event.target.name);
    if (!campo?.recarga) return;
    const nuevos = leerCampos(form, actual.campos, actual.valores);
    actual.valores = campo.alCambiar ? campo.alCambiar(nuevos, actual.valores) : nuevos;
    pintar();
    cuerpo.querySelector(`[name="${campo.name}"]`)?.focus();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    actual.valores = leerCampos(form, actual.campos, actual.valores);
    try {
      actual.alGuardar(actual.valores);
      dialogo.close();
    } catch (error) {
      mostrarErrores(error);
    }
  });

  document.getElementById("adminCancel").addEventListener("click", () => dialogo.close());
  document.getElementById("adminDialogClose").addEventListener("click", () => dialogo.close());
  dialogo.addEventListener("close", () => devolverFoco(actual?.origen));
}

export function confirmar({ titulo: textoTitulo, mensaje, aceptar = "Confirmar" }) {
  const origen = document.activeElement;
  confirmTitulo.textContent = textoTitulo;
  confirmMensaje.textContent = mensaje;
  confirmAceptar.textContent = aceptar;
  confirmacion.returnValue = "";
  confirmacion.showModal();
  document.getElementById("confirmCancel").focus();
  return new Promise((resolve) => {
    confirmacion.addEventListener("close", () => {
      devolverFoco(origen);
      resolve(confirmacion.returnValue === "aceptar");
    }, { once: true });
  });
}
