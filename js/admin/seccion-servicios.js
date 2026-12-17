import { SERVICIOS, ORIGENES, estadoServicio, alCambiarServicio, obtenerTasas, obtenerPaises } from "../services/servicios.js";
import { serviciosSimulados, simularFallo } from "../services/http.js";
import { leerCache, borrarCache } from "../services/cache.js";
import { el } from "../ui/dom.js";
import { formatoFecha, formatoFechaHora } from "../ui/formato.js";
import { TablaDeTasas, MONEDAS_TIENDA, MONEDA_BASE } from "../model/divisas.js";
import { showToast, announce } from "../ui/status.js";
import { boton, insignia } from "./comun.js";

const PROBAR = { divisas: obtenerTasas, paises: obtenerPaises };
let liberar = null;

function filasTasas(cache) {
  if (!cache) return [["Tasas", "Sin consultar todavía"]];
  let tabla;
  try { tabla = TablaDeTasas.fromJSON(cache.datos); } catch { return [["Tasas", "La caché guardada no es válida"]]; }
  const tasas = MONEDAS_TIENDA.filter((codigo) => codigo !== MONEDA_BASE)
    .map((codigo) => tabla.tasa(codigo) === null ? `${codigo} sin tasa` : `1 ${MONEDA_BASE} = ${tabla.tasa(codigo)} ${codigo}`).join("; ");
  return [["Tasas", tasas], ["Fecha de las tasas", formatoFecha(tabla.fecha)], ["Fuente", tabla.fuente]];
}

function tarjeta(servicio) {
  const estado = estadoServicio(servicio.id);
  const cache = leerCache(servicio.id, servicio.vigencia);
  const simulado = serviciosSimulados().includes(servicio.id);
  const resultado = estado.resultado === "ok" ? insignia("Disponible", "ok")
    : estado.resultado === "error" ? insignia(estado.origen ? "Con respaldo" : "No disponible", "warn")
    : insignia("Sin consultar", "muted");

  const casilla = el("input", { attrs: { type: "checkbox", id: `simular-${servicio.id}` } });
  casilla.checked = simulado;
  casilla.addEventListener("change", () => {
    simularFallo(servicio.id, casilla.checked);
    announce(casilla.checked ? `Simulación de caída activada para ${servicio.nombre}.` : `Simulación desactivada para ${servicio.nombre}.`);
    pintar();
  });

  const probar = boton("Probar ahora", async () => {
    probar.disabled = true;
    probar.textContent = "Consultando…";
    try {
      const { origen } = await PROBAR[servicio.id]({ forzar: true });
      showToast(origen === "red" ? `${servicio.nombre}: respuesta válida.` : `${servicio.nombre}: sin servicio, se usó ${ORIGENES[origen].toLowerCase()}.`, origen === "red" ? "success" : "error");
    } catch (error) {
      showToast(`${servicio.nombre}: ${error.message}`, "error");
    }
    pintar();
  }, { variante: "primary", foco: `probar-${servicio.id}` });

  return el("article", { className: "admin-service" }, [
    el("header", { className: "admin-service__head" }, [
      el("h3", { className: "admin-service__title", text: servicio.nombre }),
      resultado,
    ]),
    el("p", { className: "admin-section__text", text: servicio.uso }),
    el("dl", { className: "admin-data__list" }, [
      ["URL", el("code", { text: servicio.url })],
      ["Último resultado", estado.momento ? `${estado.mensaje}, ${formatoFechaHora(estado.momento)}` : estado.mensaje],
      ["Origen de los datos", estado.origen ? ORIGENES[estado.origen] : "—"],
      ["Caché", cache ? `${cache.vigente ? "Vigente" : "Vencida"}, guardada el ${formatoFechaHora(cache.guardadoEn)}` : "Vacía"],
      ...(servicio.id === "divisas" ? filasTasas(cache) : []),
    ].map(([dt, dd]) => el("div", {}, [el("dt", { text: dt }), el("dd", {}, [dd])]))),
    el("div", { className: "admin-data__actions" }, [
      probar,
      boton("Vaciar caché", () => { borrarCache(servicio.id); showToast("Caché vaciada.", "success"); pintar(); }, { foco: `cache-${servicio.id}` }),
      el("label", { className: "admin-check", attrs: { for: casilla.id } }, [casilla, el("span", { text: "Simular servicio no disponible" })]),
    ]),
  ]);
}

let contenedor = null;

function pintar() {
  if (!contenedor?.isConnected) { liberar?.(); liberar = null; return; }
  const foco = document.activeElement?.dataset?.foco ?? document.activeElement?.id;
  contenedor.replaceChildren(
    el("h3", { className: "admin-section__subtitle", text: "Servicios externos" }),
    el("p", { className: "admin-section__text", text: "Cada servicio tiene su propia caché (maison:cache:…), separada de los datos de negocio. Con la simulación activa, la app muestra el error y usa el respaldo identificado." }),
    el("div", { className: "admin-services" }, Object.values(SERVICIOS).map(tarjeta)),
  );
  if (foco) (contenedor.querySelector(`[data-foco="${foco}"]`) ?? document.getElementById(foco))?.focus();
}

export function bloqueServicios() {
  contenedor = el("section", { className: "admin-services-block", attrs: { "aria-label": "Servicios externos" } });
  liberar?.();
  liberar = alCambiarServicio(pintar);
  queueMicrotask(pintar);
  return contenedor;
}
