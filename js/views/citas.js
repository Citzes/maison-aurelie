import { getCasa, modificar } from "../core/store.js";
import { router } from "../core/router.js";
import { HORARIO, SERVICIOS_CITA, horariosDeFecha, primeraFechaDisponible, esDiaDeAtencion } from "../model/agenda.js";
import { hoyISO } from "../model/validacion.js";
import { monedaParaPais, MONEDAS, MONEDAS_TIENDA } from "../model/divisas.js";
import { obtenerPaises, ORIGENES } from "../services/servicios.js";
import { showToast, announce } from "../ui/status.js";
import { formatoFechaHora } from "../ui/formato.js";
import { precio, elegirMoneda, monedaActual } from "../ui/moneda.js";
import { sacudir } from "../ui/sacudir.js";
import { el } from "../ui/dom.js";
import { crearMuro, activarMuro } from "../ui/muro.js";
import { setProfileOpen, cerrarSesion } from "../ui/profile.js";

const form = document.getElementById("appointmentForm");
const profileBox = document.getElementById("appointmentProfile");
const profileName = document.getElementById("appointmentProfileName");
const contactFieldset = document.getElementById("appointmentContact");
const serviceSelect = document.getElementById("appointmentService");
const divisionSelect = document.getElementById("dressType");
const referenceBox = document.getElementById("appointmentReference");
const dateInput = document.getElementById("appointmentDate");
const rulesHint = document.getElementById("scheduleRules");
const slotGrid = document.getElementById("slotGrid");
const slotError = document.getElementById("slotError");
const eventDateInput = document.getElementById("eventDate");
const messageInput = document.getElementById("clientMessage");
const countrySelect = document.getElementById("clientCountry");
const countryStatus = document.getElementById("countryStatus");

const OTRO_PAIS = "OTRO";
const PAIS_DESCONOCIDO = "ZZ";
let referencia = null;
let ultimaRuta = "";
let solicitudPaises = 0;
let paisesCargados = false;

const validationRules = {
  clientName:  (value) => value.trim().length >= 3 || "Por favor, escribe tu nombre completo.",
  clientEmail: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) || "Introduce un correo electrónico válido.",
  clientPhone: (value) => value.replace(/\D/g, "").length >= 10 || "Introduce un teléfono de al menos 10 dígitos.",
  clientCountry: (value) => value !== "" || "Selecciona tu país de residencia.",
  appointmentService: (value) => SERVICIOS_CITA.includes(value) || "Elige el servicio.",
  dressType:   (value) => value !== "" || "Selecciona la división.",
  appointmentDate: (value) => {
    if (!value) return "Elige la fecha de la cita.";
    if (value < hoyISO()) return "La fecha no puede estar en el pasado.";
    return esDiaDeAtencion(value) || "El atelier no atiende los domingos.";
  },
  eventDate: (value) => !value || value >= hoyISO() || "La fecha del evento no puede estar en el pasado.",
  clientMessage: (value) => value.length <= 800 || "El mensaje no puede superar los 800 caracteres.",
};

function mostrarError(field, mensaje) {
  const wrapper = field.closest(".form-field");
  wrapper.classList.toggle("has-error", Boolean(mensaje));
  wrapper.querySelector(".form-error").textContent = mensaje ?? "";
  field.setAttribute("aria-invalid", String(Boolean(mensaje)));
}

function validateField(field) {
  const rule = validationRules[field.name];

  if (!rule || field.matches(":disabled")) return true;
  const result = rule(field.value);
  mostrarError(field, result === true ? null : result);
  return result === true;
}

const horarioElegido = () => slotGrid.querySelector("input:checked")?.value ?? "";

function pintarHorarios() {
  const fecha = dateInput.value;
  const previo = horarioElegido();
  slotError.textContent = "";
  if (!fecha || !esDiaDeAtencion(fecha) || fecha < hoyISO()) {
    slotGrid.replaceChildren(el("p", { className: "nota", text: fecha && !esDiaDeAtencion(fecha) ? "Domingo: el atelier está cerrado." : "Elige una fecha para ver los horarios." }));
    return;
  }
  const horarios = horariosDeFecha(fecha, getCasa().citas);
  slotGrid.replaceChildren(...horarios.map(({ hora, disponible, motivo }) => {
    const id = `slot-${hora.replace(":", "")}`;
    const input = el("input", { attrs: { type: "radio", name: "appointmentSlot", id, value: hora, disabled: !disponible } });
    input.checked = disponible && hora === previo;
    return el("label", { className: `slot${disponible ? "" : " is-unavailable"}`, attrs: { for: id } }, [
      input,
      el("span", { className: "slot__time", text: hora }),
      el("span", { className: "slot__state", text: disponible ? "Libre" : motivo === "ocupado" ? "Ocupado" : "Pasado" }),
    ]);
  }));
  const libres = horarios.filter((horario) => horario.disponible).length;
  if (!libres) slotGrid.append(el("p", { className: "nota slot-picker__full", text: "No quedan horarios libres este día; prueba con otra fecha." }));
  if (previo && !horarioElegido()) slotError.textContent = "El horario que elegiste ya no está disponible.";
}

function opcionesDePaises(paises) {

  const mexico = paises.find((pais) => pais.codigo === "MX");
  const regiones = new Map();
  paises.filter((pais) => pais !== mexico).forEach((pais) => {
    if (!regiones.has(pais.region)) regiones.set(pais.region, []);
    regiones.get(pais.region).push(pais);
  });
  const opcion = (pais) => el("option", { text: pais.nombre, attrs: { value: pais.codigo } });
  return [
    el("option", { text: "Selecciona tu país", attrs: { value: "" } }),
    mexico ? opcion(mexico) : null,
    ...[...regiones.entries()].sort(([a], [b]) => a.localeCompare(b, "es")).map(([region, lista]) => el("optgroup", { attrs: { label: region } }, lista.map(opcion))),
    el("option", { text: "Otro país (lo indicaré en el mensaje)", attrs: { value: OTRO_PAIS } }),
  ].filter(Boolean);
}

function botonReintentar() {
  return el("button", { className: "enlace country-status__retry", text: "Reintentar", attrs: { type: "button" }, on: { click: () => cargarPaises({ forzar: true }) } });
}

async function cargarPaises({ forzar = false } = {}) {
  const numero = ++solicitudPaises;
  const anterior = countrySelect.value;
  countrySelect.disabled = true;
  countryStatus.dataset.state = "loading";
  countryStatus.replaceChildren(el("span", { text: "Consultando el catálogo de países…" }));
  try {
    const { datos: paises, origen, consultadoEn } = await obtenerPaises({ forzar });
    if (numero !== solicitudPaises) return;
    countrySelect.replaceChildren(...opcionesDePaises(paises));
    if ([...countrySelect.options].some((opcion) => opcion.value === anterior)) countrySelect.value = anterior;
    paisesCargados = true;
    const enLinea = origen === "red" || origen === "cache";
    countryStatus.dataset.state = enLinea ? "ok" : "fallback";
    countryStatus.replaceChildren(
      el("span", { text: enLinea
        ? `${paises.length} países del Banco Mundial${origen === "cache" && consultadoEn ? ` (consultado el ${formatoFechaHora(consultadoEn)})` : ""}`
        : `${ORIGENES[origen]} (${paises.length} países). El servicio de países no está disponible.` }),
      ...(enLinea ? [] : [botonReintentar()]),
    );
  } catch (error) {
    if (numero !== solicitudPaises) return;
    countrySelect.replaceChildren(...opcionesDePaises([]));
    countryStatus.dataset.state = "error";
    countryStatus.replaceChildren(el("span", { text: `No pudimos cargar la lista de países. ${error.message} Puedes elegir «Otro país».` }), botonReintentar());
  } finally {
    if (numero === solicitudPaises) countrySelect.disabled = contactFieldset.disabled;
  }
  actualizarSugerencia();
}

function actualizarSugerencia() {
  contactFieldset.querySelector(".country-hint")?.remove();
  if (contactFieldset.disabled) return;
  const codigo = countrySelect.value;
  if (!codigo) return;
  const moneda = monedaParaPais(codigo);

  const ofrecerMoneda = moneda && MONEDAS_TIENDA.includes(moneda) && moneda !== monedaActual();
  const videollamada = codigo !== "MX" ? "Te ofreceremos una primera cita por videollamada." : "";
  if (!ofrecerMoneda && !videollamada) return;

  const nombre = ofrecerMoneda ? MONEDAS.find((item) => item.codigo === moneda).nombre.toLowerCase() : "";
  countryStatus.after(el("p", { className: "nota country-hint" }, [
    videollamada ? el("span", { text: `${videollamada} ` }) : null,
    ofrecerMoneda ? el("button", {
      className: "enlace country-hint__currency", text: `Ver precios en ${nombre} (${moneda})`,
      attrs: { type: "button" }, on: { click: (event) => { event.currentTarget.remove(); elegirMoneda(moneda); } },
    }) : null,
  ]));
}

function pintarPerfil(casa) {
  const perfil = casa.perfilActivo;
  profileBox.hidden = !perfil;
  contactFieldset.hidden = Boolean(perfil);
  contactFieldset.disabled = Boolean(perfil);
  if (perfil) {
    profileName.replaceChildren(
      el("strong", { text: perfil.nombre }),
      el("span", { text: `${perfil.correo}${perfil.pais !== "MX" ? ". Primera cita por videollamada" : ""}` }),
    );
  } else if (!paisesCargados) {
    cargarPaises();
  }
}

function pintarReferencia(casa) {
  let texto = null;
  if (referencia?.tipo === "prenda") {
    const prenda = casa.prendaPublica(referencia.id);
    if (prenda) texto = `Diseño ${prenda.nombre} (${prenda.codigo})`;
  } else if (referencia?.tipo === "cotizacion") {
    const cotizacion = casa.cotizaciones.find((item) => item.id === referencia.id);

    if (cotizacion && cotizacion.clienteId === casa.perfilActivo?.id) texto = `Cotización ${cotizacion.id}, ${precio(cotizacion.total)}`;
  }
  if (!texto) { referencia = null; referenceBox.hidden = true; referenceBox.replaceChildren(); return; }
  referenceBox.hidden = false;
  referenceBox.replaceChildren(
    el("span", { className: "appointment-reference__label", text: "Referencia" }),
    el("span", { text: texto }),
    el("button", { className: "enlace", text: "Quitar", attrs: { type: "button", "aria-label": `Quitar la referencia ${texto}` }, on: { click: () => { referencia = null; pintarReferencia(getCasa()); } } }),
  );
}

function handleSubmit(event) {
  event.preventDefault();
  const fields = [...form.querySelectorAll("input:not([type=radio]), select, textarea")];
  const invalidFields = fields.filter((field) => !validateField(field));
  const hora = horarioElegido();
  if (!hora) slotError.textContent = "Elige un horario libre.";
  if (invalidFields.length || !hora) {
    (invalidFields[0] ?? slotGrid.querySelector("input:not(:disabled)") ?? dateInput).focus();
    sacudir(invalidFields, hora ? null : slotGrid);
    showToast("Revisa los campos marcados para continuar.", "error");
    return;
  }

  const casa = getCasa();
  const datosCita = {
    servicio: serviceSelect.value,
    division: divisionSelect.value,
    fecha: dateInput.value,
    hora,
    referencia,
    fechaEvento: eventDateInput.value || null,
    nota: messageInput.value,
  };

  let resultado;
  try {
    if (casa.perfilActivo) {
      const perfilId = casa.perfilActivo.id;
      ({ resultado } = modificar((c) => ({ cita: c.registrarCita({ ...datosCita, clienteId: perfilId }), cliente: c.perfilActivo })));
    } else {
      const correo = document.getElementById("clientEmail");
      const existente = casa.clientes.find((cliente) => cliente.correo === correo.value.trim().toLowerCase());
      if (existente) {
        mostrarError(correo, "Ese correo ya pertenece a un perfil. Selecciónalo desde el icono de perfil.");
        correo.focus();
        sacudir(correo);
        return;
      }
      const pais = countrySelect.value === OTRO_PAIS ? PAIS_DESCONOCIDO : countrySelect.value;
      ({ resultado } = modificar((c) => c.registrarCitaConPerfilNuevo({
        nombre: document.getElementById("clientName").value.trim(),
        correo: correo.value.trim(),
        telefono: document.getElementById("clientPhone").value.trim(),
        pais,
        perfil: "Registrada desde la solicitud de cita",
      }, datosCita)));
    }
  } catch (error) {

    showToast(error.message, "error");
    pintarHorarios();
    slotError.textContent = error.message;
    sacudir(slotGrid);
    return;
  }

  const { cita } = resultado;
  announce(`Cita ${cita.id} registrada, pendiente de confirmación.`);
  showToast(`Cita ${cita.id} registrada, pendiente de confirmación. La verás en Mi cuenta.`, "success");

  referencia = null;
  eventDateInput.value = "";
  messageInput.value = "";
  pintarReferencia(getCasa());
  pintarHorarios();
  if (Object.keys(router.current?.query ?? {}).length) { router.replace("#/citas"); ultimaRuta = "#/citas"; }
}

export const appointmentView = {
  name: "citas",
  title: () => "Agenda tu cita",

  init() {
    serviceSelect.replaceChildren(
      el("option", { text: "Selecciona un servicio", attrs: { value: "" } }),
      ...SERVICIOS_CITA.map((servicio) => el("option", { text: servicio, attrs: { value: servicio } })),
    );
    rulesHint.textContent = `${HORARIO.descripcion}. No se aceptan fechas pasadas ni dos citas en el mismo horario.`;
    form.querySelectorAll("input:not([type=radio]), select, textarea").forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => { if (field.closest(".has-error")) validateField(field); });
    });
    dateInput.addEventListener("change", () => { validateField(dateInput); pintarHorarios(); });
    slotGrid.addEventListener("change", () => { slotError.textContent = ""; });
    form.addEventListener("submit", handleSubmit);
    countrySelect.addEventListener("change", actualizarSugerencia);
    document.getElementById("appointmentChangeProfile").addEventListener("click", cerrarSesion);
    document.getElementById("appointmentLogin").addEventListener("click", () => setProfileOpen(true));
  },

  render(route) {

    const muro = document.getElementById("citasMuro");
    if (!muro.firstChild) muro.replaceChildren(...crearMuro(getCasa().prendasActivas()));
    activarMuro(muro);
    const casa = getCasa();
    const hoy = hoyISO();
    dateInput.min = hoy;
    eventDateInput.min = hoy;
    if (!dateInput.value || dateInput.value < hoy) dateInput.value = primeraFechaDisponible(casa.citas) ?? hoy;
    pintarPerfil(casa);
    pintarHorarios();

    if (route.hash !== ultimaRuta) {
      ultimaRuta = route.hash;
      const prenda = casa.prendaPublica(route.query.diseno ?? "");
      const cotizacion = casa.cotizaciones.find((item) => item.id === route.query.cotizacion);
      if (cotizacion && cotizacion.clienteId === casa.perfilActivo?.id) {
        const config = cotizacion.configuracion;
        referencia = { tipo: "cotizacion", id: cotizacion.id };
        divisionSelect.value = config.division;
        serviceSelect.value = "Consulta de diseño";
        messageInput.value = `Me gustaría revisar la cotización ${cotizacion.id} (${config.silueta}, ${config.tejido.toLowerCase()}, ${config.color.toLowerCase()}; total ${precio(cotizacion.total)}).`;
      } else if (prenda) {
        referencia = { tipo: "prenda", id: prenda.codigo };
        divisionSelect.value = prenda.division;
        serviceSelect.value = "Prueba de vestido";
        messageInput.value = `Me gustaría probarme el diseño «${prenda.nombre}» (${prenda.codigo}).`;
      } else if (route.query.division) {
        divisionSelect.value = route.query.division;
      }

      if (/^\d{4}-\d{2}-\d{2}$/.test(route.query.fecha ?? "") && route.query.fecha >= hoy && esDiaDeAtencion(route.query.fecha)) {
        dateInput.value = route.query.fecha;
        pintarHorarios();
      }
    }
    pintarReferencia(casa);
    actualizarSugerencia();
  },
};
