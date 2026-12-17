import { getCasa } from "../core/store.js";
import { local } from "../core/storage.js";
import { recomendar, EVENTOS, FAMILIAS_COLOR, familiaDeColor } from "../model/asesor.js";
import { primeraFechaDisponible, horariosDeFecha } from "../model/agenda.js";
import { hoyISO } from "../model/validacion.js";
import { el, plural } from "../ui/dom.js";
import { createTarjeta } from "../ui/tarjeta.js";
import { syncFavoriteButtons } from "../ui/favoritos.js";
import { formatoFecha } from "../ui/formato.js";
import { precio } from "../ui/moneda.js";
import { announce, showToast } from "../ui/status.js";
import { montarArchivo } from "../ui/archivo.js";
import { crearTunel } from "../ui/tunel.js";

const CLAVE = "maison:asesor";
const form = document.getElementById("advisorForm");
const siluetasBox = document.getElementById("advisorSiluetas");
const coloresBox = document.getElementById("advisorColores");
const presupuesto = document.getElementById("advisorBudget");
const presupuestoRango = document.getElementById("advisorBudgetRange");
const fechaEvento = document.getElementById("advisorDate");
const favoritosCheck = document.getElementById("advisorFavorites");
const errores = document.getElementById("advisorError");
const LIMITE_RESULTADOS = 5;
const resultados = document.getElementById("advisorResults");

montarArchivo({ lista: resultados, selector: ".advisor-result" });
const resumen = document.getElementById("advisorSummary");

let temporizador = null;
let eventoActual = null;
let ultimoAnuncio = "";

const FUNDIDO = 380;
const FUNDIDO_FILTRO = 220;
const ESPERA_FOTOS = 600;
let eventoPintado = null;
let turno = 0;
let saliendo = null;
let oculto = null;

async function desvanecer(nodo, duracion = FUNDIDO) {
  if (!nodo || !nodo.offsetParent || oculto === nodo) return;
  if (!saliendo) {
    saliendo = nodo.animate([{ opacity: getComputedStyle(nodo).opacity }, { opacity: 0 }], { duration: duracion, easing: "ease", fill: "forwards" }).finished.catch(() => {});
  }
  await saliendo;
  saliendo = null;
  oculto = nodo;
}

function fotosListas(nodos) {
  const imagenes = nodos.flatMap((nodo) => [...nodo.querySelectorAll("img")]);
  imagenes.forEach((img) => { img.loading = "eager"; });
  const decodificar = Promise.all(imagenes.map((img) => img.decode().catch(() => {})));
  return Promise.race([decodificar, new Promise((listo) => setTimeout(listo, ESPERA_FOTOS))]);
}

function revelar(nodo, duracion) {
  nodo.getAnimations().forEach((animacion) => animacion.cancel());
  if (oculto === nodo) oculto = null;
  nodo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: duracion, easing: "ease" });
}

async function mostrar(nodos, evento) {
  const mio = ++turno;
  const fondo = resultados.parentElement.querySelector(".tunel");

  if (evento && evento === eventoPintado && resultados.firstElementChild) {
    await Promise.all([desvanecer(resultados, FUNDIDO_FILTRO), fotosListas(nodos)]);
    if (mio !== turno) return;
    resultados.replaceChildren(...nodos);
    syncFavoriteButtons(resultados);
    revelar(resultados, 320);
    return;
  }

  await desvanecer(resultados.firstElementChild ? resultados : nodos.length ? fondo : null);
  if (mio !== turno) return;
  resultados.getAnimations().forEach((animacion) => animacion.cancel());
  if (oculto === resultados) oculto = null;
  if (fondo) { fondo.getAnimations().filter((animacion) => !animacion.animationName).forEach((animacion) => animacion.cancel()); if (oculto === fondo) oculto = null; }
  resultados.replaceChildren(...nodos);
  eventoPintado = nodos.length ? evento : null;
  if (nodos.length) {
    syncFavoriteButtons(resultados);
    [...resultados.children].forEach((nodo, i) => nodo.animate(
      [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }],
      { duration: 650, delay: i * 80, easing: "cubic-bezier(.2, .8, .2, 1)", fill: "backwards" },
    ));
  } else {
    fondo?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 650, easing: "ease" });
  }
}

const leerGuardado = () => { try { return JSON.parse(local.get(CLAVE) ?? "null") ?? {}; } catch { return {}; } };

function preferencias() {
  return {
    evento: form.querySelector('input[name="evento"]:checked')?.value ?? "",
    fechaEvento: fechaEvento.value,
    presupuesto: presupuesto.value,
    siluetas: [...siluetasBox.querySelectorAll("input:checked")].map((input) => input.value),
    colores: [...coloresBox.querySelectorAll("input:checked")].map((input) => input.value),
    usarFavoritos: favoritosCheck.checked,
  };
}

const chip = (tipo, name, value, texto, marcado) => {
  const id = `asesor-${name}-${value}`.replace(/\s+/g, "-");
  const input = el("input", { attrs: { type: tipo, name, value, id } });
  input.checked = marcado;
  return el("label", { className: "advisor-chip", attrs: { for: id } }, [input, el("span", { text: texto })]);
};

function pintarSiluetas(casa, elegidas) {
  const evento = EVENTOS.find((item) => item.id === form.querySelector('input[name="evento"]:checked')?.value);
  const siluetas = [...new Set(casa.prendasActivas().filter((prenda) => !evento || prenda.division === evento.division).map((prenda) => prenda.silueta))].sort((a, b) => a.localeCompare(b, "es"));
  siluetasBox.replaceChildren(...siluetas.map((silueta) => chip("checkbox", "silueta", silueta, silueta, elegidas.includes(silueta))));
}

function aplicarFavoritos() {
  const casa = getCasa();
  const perfil = casa.perfilActivo;
  if (!perfil) { showToast("Inicia sesión para usar tus favoritos.", "error"); return; }
  const favoritas = perfil.favoritos.map((codigo) => casa.prendaPublica(codigo)).filter(Boolean);
  if (!favoritas.length) { showToast(`${perfil.nombre} aún no tiene favoritos.`, "info"); return; }
  const siluetas = new Set(favoritas.map((prenda) => prenda.silueta));
  const colores = new Set(favoritas.map((prenda) => familiaDeColor(prenda.color)).filter(Boolean));
  siluetasBox.querySelectorAll("input").forEach((input) => { if (siluetas.has(input.value)) input.checked = true; });
  coloresBox.querySelectorAll("input").forEach((input) => { if (colores.has(input.value)) input.checked = true; });
}

function proximoHorario(casa, desde) {
  const fecha = primeraFechaDisponible(casa.citas);
  if (!fecha) return null;
  const hora = horariosDeFecha(fecha, casa.citas).find((horario) => horario.disponible)?.hora;
  return { fecha, hora, aTiempo: !desde || fecha <= desde };
}

function tarjeta(resultado, casa, indice, siguiente) {
  const { prenda, puntos, motivos, avisos, alternativa } = resultado;
  const citaHref = `#/citas?diseno=${encodeURIComponent(prenda.codigo)}${siguiente ? `&fecha=${siguiente.fecha}` : ""}`;
  const rango = alternativa ? "Alternativa cercana" : (indice === 0 ? "La más afín" : "También para ti");
  return el("article", { className: `advisor-result${alternativa ? " advisor-result--alt" : ""}`, attrs: { tabindex: "0", "aria-label": `${prenda.nombre}, ${puntos}% de coincidencia` } }, [

    el("div", { className: "advisor-result__pestana", attrs: { "aria-hidden": "true" } }, [
      el("span", { className: "advisor-result__numero", text: String(indice + 1).padStart(2, "0") }),
      el("span", { className: "advisor-result__nombre", text: prenda.nombre }),
      el("span", { className: "advisor-result__tipo", text: rango }),
      el("span", { className: "advisor-result__puntos", text: `${puntos}%` }),
    ]),
    el("div", { className: "advisor-result__contenido" }, [
    el("div", { className: "advisor-result__card" }, [createTarjeta(prenda)]),
    el("div", { className: "advisor-result__body" }, [
      el("p", { className: "advisor-result__rank", text: rango }),
      el("div", { className: "advisor-score" }, [
        el("span", { className: "advisor-score__value", text: `${puntos}%` }),
        el("span", { className: "advisor-score__label", text: "de coincidencia" }),
      ]),
      el("div", { className: "advisor-meter", attrs: { role: "meter", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(puntos), "aria-label": `Coincidencia con ${prenda.nombre}` } }, [
        el("span", { attrs: { style: `width:${puntos}%` } }),
      ]),
      el("p", { className: "advisor-result__price", text: `${precio(prenda.precio)}, ${prenda.etiquetaDisponibilidad.toLowerCase()}` }),
      el("ul", { className: "advisor-reasons", attrs: { "aria-label": "Por qué lo recomendamos" } }, [
        ...motivos.map((motivo) => el("li", { className: "advisor-reasons__ok", text: motivo })),
        ...avisos.map((aviso) => el("li", { className: "advisor-reasons__warn", text: aviso })),
      ]),
      el("div", { className: "advisor-result__actions" }, [
        el("a", { className: "button", text: "Agendar cita", attrs: { href: citaHref } }),
        el("a", { className: "button button--claro", text: "Personalizar", attrs: { href: `#/a-medida?base=${encodeURIComponent(prenda.codigo)}` } }),
      ]),
    ]),
    ]),
  ]);
}

function pintarPlan(plan, casa, pref) {
  const siguiente = proximoHorario(casa, plan.fechaLimite);
  const lineas = [];
  if (plan.tipo === "a-tiempo") lineas.push(`Agenda tu primera cita antes del ${formatoFecha(plan.fechaLimite)} (faltan ${plural(plan.semanasRestantes, "semana", "semanas")} para tu evento).`);
  else lineas.push(plan.mensaje);
  if (siguiente && plan.tipo !== "imposible") lineas.push(`Próximo horario libre: ${formatoFecha(siguiente.fecha)}, ${siguiente.hora} h.`);
  if (plan.aMedida) lineas.push(`Con tu fecha y presupuesto también puedes crear un diseño a medida (desde ${precio(24000)}).`);
  return el("aside", { className: `advisor-plan advisor-plan--${plan.tipo}`, attrs: { "aria-label": "Plan sugerido" } }, [
    el("p", { className: "advisor-plan__title", text: "Plan sugerido" }),
    ...lineas.map((linea) => el("p", { text: linea })),
    el("div", { className: "advisor-result__actions" }, [
      el("a", { className: "button", text: "Agendar consulta", attrs: { href: `#/citas?division=${pref.evento.division}${siguiente ? `&fecha=${siguiente.fecha}` : ""}` } }),
      plan.aMedida ? el("a", { className: "button button--claro", text: "Diseñar a medida", attrs: { href: "#/a-medida" } }) : null,
    ]),
  ]);
}

function actualizarBloqueo() {
  const sinEvento = !form.querySelector('input[name="evento"]:checked');
  [...form.elements].forEach((campo) => {
    if (campo.name !== "evento" && campo.tagName !== "FIELDSET") campo.disabled = sinEvento;
  });
  form.classList.toggle("is-sin-evento", sinEvento);
}

function empezarDeNuevo() {
  form.reset();
  form.querySelectorAll('input[name="evento"], input[name="color"]').forEach((input) => { input.checked = false; });
  fechaEvento.value = "";
  presupuesto.value = 40000; presupuestoRango.value = 40000;
  favoritosCheck.checked = false;
  eventoActual = null;
  pintarSiluetas(getCasa(), []);
  calcular();
}

function calcular() {
  const casa = getCasa();
  actualizarBloqueo();
  const datos = preferencias();
  local.set(CLAVE, JSON.stringify(datos));
  const perfil = casa.perfilActivo;

  if (!datos.evento) {
    errores.hidden = true;

    resumen.textContent = "";
    mostrar([], null);
    return;
  }
  let respuesta;
  try {
    const favoritas = perfil ? perfil.favoritos.map((codigo) => casa.prendaPublica(codigo)).filter(Boolean) : [];
    respuesta = recomendar(casa.prendasActivas(), datos, { favoritas, limite: LIMITE_RESULTADOS });
  } catch (error) {
    errores.textContent = error.message;
    errores.hidden = false;
    turno++;
    resultados.getAnimations().forEach((animacion) => animacion.cancel());
    oculto = null;
    resultados.replaceChildren();
    eventoPintado = null;
    resumen.textContent = "";
    return;
  }
  errores.hidden = true;
  const { recomendaciones, relajado, descartadasPorTiempo, candidatas, plan, preferencias: pref } = respuesta;
  const partes = [`${plural(candidatas, "diseño evaluado", "diseños evaluados")} de ${pref.evento.id === "xv" ? pref.evento.etiqueta : pref.evento.etiqueta.toLowerCase()}`];
  if (descartadasPorTiempo) partes.push(`${plural(descartadasPorTiempo, "no llega", "no llegan")} a tiempo`);
  if (relajado.includes("presupuesto")) partes.push("ninguno cabe en tu presupuesto: te mostramos los más cercanos");
  resumen.textContent = `${partes.join(", ")}.`;

  const siguiente = proximoHorario(casa, plan.fechaLimite);
  const nodos = [pintarPlan(plan, casa, pref), ...recomendaciones.map((resultado, indice) => tarjeta(resultado, casa, indice, siguiente))];
  mostrar(nodos, datos.evento);
  const anuncio = recomendaciones.length ? `${plural(recomendaciones.length, "recomendación", "recomendaciones")}; la primera es ${recomendaciones[0].prenda.nombre}.` : "Sin recomendaciones para esos datos.";
  if (anuncio !== ultimoAnuncio) { announce(anuncio); ultimoAnuncio = anuncio; }
}

const programar = () => { clearTimeout(temporizador); temporizador = setTimeout(calcular, 200); };

export const advisorView = {
  name: "asesor",
  title: () => "Asesor de estilo",

  init() {
    const guardado = leerGuardado();

    const eventoInicial = EVENTOS.some((evento) => evento.id === guardado.evento) ? guardado.evento : null;
    eventoActual = eventoInicial;
    document.getElementById("advisorEventos").replaceChildren(...EVENTOS.map((evento) => chip("radio", "evento", evento.id, evento.etiqueta, eventoInicial === evento.id)));
    coloresBox.replaceChildren(...FAMILIAS_COLOR.map((familia) => chip("checkbox", "color", familia.id, familia.etiqueta, (guardado.colores ?? []).includes(familia.id))));
    presupuesto.value = guardado.presupuesto ?? 40000;
    presupuestoRango.value = Math.min(Number(presupuesto.value) || 40000, Number(presupuestoRango.max));
    fechaEvento.value = guardado.fechaEvento && guardado.fechaEvento > hoyISO() ? guardado.fechaEvento : "";
    favoritosCheck.checked = guardado.usarFavoritos !== false;
    siluetasBox.dataset.inicial = JSON.stringify(guardado.siluetas ?? []);

    presupuestoRango.addEventListener("input", () => { presupuesto.value = presupuestoRango.value; programar(); });
    presupuesto.addEventListener("input", () => { if (Number(presupuesto.value)) presupuestoRango.value = presupuesto.value; programar(); });

    document.getElementById("advisorEventos").addEventListener("click", (event) => {
      const input = event.target.closest('input[name="evento"]');
      if (input && input.value === eventoActual) empezarDeNuevo();
    });
    form.addEventListener("change", (event) => {
      if (event.target.name === "evento") { eventoActual = event.target.value; pintarSiluetas(getCasa(), []); }
      if (event.target === favoritosCheck && favoritosCheck.checked) aplicarFavoritos();
      programar();
    });
    form.addEventListener("submit", (event) => { event.preventDefault(); calcular(); resultados.querySelector("a, button")?.focus(); });
  },

  render() {
    fechaEvento.min = hoyISO();
    const salida = resultados.parentElement;
    if (!salida.querySelector(".tunel")) salida.append(crearTunel(getCasa().prendasActivas(), "Elige el tipo de evento para empezar."));
    if (siluetasBox.dataset.inicial) {
      pintarSiluetas(getCasa(), JSON.parse(siluetasBox.dataset.inicial));
      delete siluetasBox.dataset.inicial;
    }
    calcular();
  },
};
