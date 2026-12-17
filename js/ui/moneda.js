import { local } from "../core/storage.js";
import { MONEDA_BASE, MONEDAS_TIENDA } from "../model/divisas.js";
import { obtenerTasas, ORIGENES } from "../services/servicios.js";
import { el } from "./dom.js";
import { formatoMXN } from "./formato.js";

const CLAVE = "maison:moneda";
const selector = document.getElementById("currencySwitch");
const lista = document.getElementById("currencyMenu");
const nav = document.getElementById("nav");
let boton = null;
const estado = document.getElementById("currencyBubble");
const esDeLaTienda = (moneda) => MONEDAS_TIENDA.includes(moneda);
let ocultarBurbuja = null;
let ultimaTasa = null;

export const tasaActual = () => (codigo === MONEDA_BASE ? null : ultimaTasa);

let codigo = MONEDA_BASE;
let tabla = null;
let solicitud = 0;
const oyentes = [];

export const alCambiarMoneda = (oyente) => oyentes.push(oyente);
export const monedaActual = () => codigo;

const formatoMoneda = (monto, moneda) => new Intl.NumberFormat("es-MX", {
  style: "currency", currency: moneda, currencyDisplay: "code", maximumFractionDigits: 0,
}).format(monto);

export function precio(montoMXN) {
  if (codigo === MONEDA_BASE || !tabla) return formatoMXN(montoMXN);
  const conversion = tabla.convertir(montoMXN, codigo);
  return conversion ? formatoMoneda(conversion.monto, codigo) : formatoMXN(montoMXN);
}

export function partesPrecio(montoMXN) {
  const texto = precio(montoMXN);
  const codigoTexto = texto.match(/[A-Z]{3}/)?.[0] ?? "";
  return { texto, codigo: codigoTexto, monto: texto.replace(codigoTexto, "").trim() };
}

export const datosPrecio = (montoMXN, parte = "texto", prefijo = "") =>
  ({ precio: String(montoMXN), precioParte: parte, precioPrefijo: prefijo });

export function actualizarPrecios(raiz = document) {
  raiz.querySelectorAll("[data-precio]").forEach((elemento) => {
    const partes = partesPrecio(Number(elemento.dataset.precio));
    const parte = elemento.dataset.precioParte ?? "texto";
    if (parte === "aria") elemento.setAttribute("aria-label", partes.texto);
    else elemento.textContent = (elemento.dataset.precioPrefijo ?? "") + (parte === "monto" ? partes.monto : parte === "codigo" ? partes.codigo : partes.texto);
  });
}

export const enOtraMoneda = () => codigo !== MONEDA_BASE && tabla !== null;

function pintarEstado(texto, tono = "", reintentar = null) {
  estado.dataset.tono = tono;
  if (!texto) estado.replaceChildren();
  else estado.replaceChildren(...[el("span", { text: texto }), reintentar ? el("button", { text: "Reintentar", attrs: { type: "button" }, on: { click: reintentar } }) : null].filter(Boolean));

  clearTimeout(ocultarBurbuja);
  estado.classList.toggle("is-visible", Boolean(texto));
  if (texto && tono !== "error") ocultarBurbuja = setTimeout(() => estado.classList.remove("is-visible"), 5000);
}

const submenuAbierto = () => !lista.hidden;

function setSubmenu(abrir, { devolverFoco = false } = {}) {
  if (abrir === submenuAbierto()) return;
  lista.hidden = !abrir;
  boton.setAttribute("aria-expanded", String(abrir));
  nav.classList.toggle("is-choosing", abrir);
  if (abrir) {

    const cuadro = boton.getBoundingClientRect();
    const cuadroNav = nav.getBoundingClientRect();
    lista.style.left = `${cuadro.left - cuadroNav.left + cuadro.width / 2}px`;
    lista.style.top = `${cuadro.bottom - cuadroNav.top + 8}px`;
    requestAnimationFrame(() => lista.classList.add("is-open"));
    lista.querySelector("button")?.focus({ preventScroll: true });
  } else {
    lista.classList.remove("is-open");
    if (devolverFoco) boton.focus({ preventScroll: true });
  }
}

let soltarNav = null;
function sostenerNav() {
  clearTimeout(soltarNav);
  nav.classList.add("is-holding");
  soltarNav = setTimeout(() => nav.classList.remove("is-holding"), 1400);
}

function marcarSeleccion(moneda) {
  boton.querySelector(".currency-switch__code").textContent = moneda;
  boton.setAttribute("aria-label", `Moneda de los precios: ${moneda}. Cambiar moneda`);
  lista.replaceChildren(...MONEDAS_TIENDA.filter((otra) => otra !== moneda).map((otra) => el("li", {}, [
    el("button", {
      className: "currency-menu__option", text: otra,
      attrs: { type: "button", "data-moneda": otra, "aria-label": `Ver precios en ${otra}` },
      on: { click: () => { setSubmenu(false, { devolverFoco: true }); sostenerNav(); elegirMoneda(otra); } },
    }),
  ])));
}

function avisar() { oyentes.forEach((oyente) => oyente(codigo)); }

export async function elegirMoneda(nuevo, { forzar = false } = {}) {
  if (!esDeLaTienda(nuevo)) return;
  const numero = ++solicitud;
  marcarSeleccion(nuevo);
  local.set(CLAVE, nuevo);
  if (nuevo === MONEDA_BASE) {
    codigo = MONEDA_BASE;
    pintarEstado("");
    avisar();
    return;
  }
  pintarEstado("");
  try {
    const { datos, origen, consultadoEn } = await obtenerTasas({ forzar });
    if (numero !== solicitud) return;
    const prueba = datos.convertir(1, nuevo);
    if (!prueba) throw new Error(`El servicio no publicó una tasa para ${nuevo}.`);
    tabla = datos;
    codigo = nuevo;

    ultimaTasa = { moneda: nuevo, tasa: prueba.tasa, fecha: prueba.fecha, fuente: "Frankfurter (BCE)", origen: ORIGENES[origen] ?? origen, consultadoEn };
    pintarEstado("");
  } catch (error) {
    if (numero !== solicitud) return;
    codigo = MONEDA_BASE;
    marcarSeleccion(MONEDA_BASE);
    pintarEstado(`Sin tasa de cambio disponible: mostramos MXN. ${error.message}`, "error", () => elegirMoneda(nuevo, { forzar: true }));
  }
  avisar();
}

export function initMoneda() {
  boton = el("button", {
    className: "currency-switch__toggle",
    attrs: { type: "button", id: "currencyToggle", "aria-haspopup": "true", "aria-expanded": "false", "aria-controls": "currencyMenu" },
    on: { click: () => setSubmenu(!submenuAbierto()) },
  }, [el("span", { className: "currency-switch__code", text: MONEDA_BASE }), el("span", { className: "currency-switch__chevron", attrs: { "aria-hidden": "true" } })]);
  selector.replaceChildren(boton);

  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && submenuAbierto()) setSubmenu(false, { devolverFoco: true }); });
  document.addEventListener("pointerdown", (event) => { if (submenuAbierto() && !lista.contains(event.target) && !boton.contains(event.target)) setSubmenu(false); });
  lista.addEventListener("focusout", (event) => { if (!lista.contains(event.relatedTarget) && event.relatedTarget !== boton) setSubmenu(false); });
  const guardada = local.get(CLAVE);
  elegirMoneda(esDeLaTienda(guardada) ? guardada : MONEDA_BASE);
}
