import { getCasa, modificar } from "../core/store.js";
import { router } from "../core/router.js";
import { ETAPAS_ENCARGO } from "../model/encargo.js";
import { etiquetaDivision } from "../model/prenda.js";
import { el, plural } from "../ui/dom.js";
import { formatoFecha, formatoFechaHora } from "../ui/formato.js";
import { precio } from "../ui/moneda.js";
import { showToast, announce } from "../ui/status.js";
import { iniciarSesion, cerrarSesion, generarCodigo } from "../ui/profile.js";
import { ErrorValidacion } from "../model/validacion.js";
import { createTarjeta } from "../ui/tarjeta.js";
import { syncFavoriteButtons } from "../ui/favoritos.js";
import { confirmar } from "../admin/dialogos.js";
import { pintarCubo } from "../ui/cubo.js";
import { sacudir } from "../ui/sacudir.js";
import { crearFichaPerfil, crearLateralPerfil } from "../ui/ficha-perfil.js";

const root = document.getElementById("accountBody");
const tabsRoot = document.getElementById("accountTabs");
const heading = document.getElementById("accountTitle");
const intro = document.getElementById("accountIntro");
const barra = document.getElementById("accountBar");
const ficha = document.getElementById("accountProfile");
const lateral = document.getElementById("accountAside");
const pagina = ficha.closest(".cuenta");

const SECCIONES = [
  { id: "citas", etiqueta: "Citas" },
  { id: "cotizaciones", etiqueta: "Cotizaciones" },
  { id: "encargos", etiqueta: "Encargos" },
  { id: "favoritos", etiqueta: "Favoritos" },
];
const ESTADO_CITA = { pendiente: "Pendiente de confirmar", confirmada: "Confirmada", cancelada: "Cancelada", realizada: "Realizada" };

let seccionActual = "citas";
let ultimaSeccion = "";

const badge = (texto, tono) => el("span", { className: `status-badge status-badge--${tono}`, text: texto });
const vacio = (titulo, texto, enlace) => el("div", { className: "empty-state account-empty" }, [
  el("p", { className: "account-empty__title", text: titulo }),
  el("p", { text: texto }),
  enlace ? el("a", { className: "button", text: enlace.texto, attrs: { href: enlace.href } }) : null,
]);

function ejecutar(mutacion, mensaje) {
  try {
    const { guardado } = modificar(mutacion);
    showToast(guardado.ok ? mensaje : `${mensaje} (no se pudo guardar en el navegador)`, guardado.ok ? "success" : "error");
    announce(mensaje);
    return true;
  } catch (error) {
    showToast(error.message, "error");
    return false;
  }
}

function referenciaDeCita(cita, casa) {
  if (!cita.referencia) return null;
  if (cita.referencia.tipo === "prenda") {
    const prenda = casa.prenda(cita.referencia.id);
    return prenda?.activa
      ? el("a", { className: "enlace", text: `Diseño ${prenda.nombre}`, attrs: { href: `#/catalogo/${encodeURIComponent(prenda.codigo)}` } })
      : el("span", { text: `Diseño ${cita.referencia.id}` });
  }
  return el("a", { className: "enlace", text: `Cotización ${cita.referencia.id}`, attrs: { href: "#/mi-espacio?seccion=cotizaciones" } });
}

function tarjetaCita(cita, casa) {
  const tono = { pendiente: "warn", confirmada: "ok", cancelada: "muted", realizada: "info" }[cita.estado];
  const cancelar = cita.estaActiva && !cita.yaInicio()
    ? el("button", {
      className: "button button--claro", text: "Cancelar cita",
      attrs: { type: "button", "aria-label": `Cancelar la cita ${cita.id}`, "data-foco": `cancelar-${cita.id}` },
      on: { click: async () => {
        const ok = await confirmar({ titulo: `¿Cancelar la cita ${cita.id}?`, mensaje: `${cita.servicio}, ${formatoFecha(cita.fecha)} a las ${cita.hora} h. El horario quedará libre para otra persona; el historial se conserva.`, aceptar: "Cancelar cita" });
        if (ok) ejecutar((c) => c.cancelarCitaDeCliente(cita.id, c.perfilActivo?.id), `Cita ${cita.id} cancelada.`);
      } },
    })
    : null;
  return el("article", { className: `account-card account-card--${cita.estado}` }, [
    el("div", { className: "account-card__date", attrs: { "aria-hidden": "true" } }, [
      el("span", { text: String(new Date(`${cita.fecha}T00:00:00`).getDate()) }),
      el("span", { text: new Intl.DateTimeFormat("es-MX", { month: "short" }).format(new Date(`${cita.fecha}T00:00:00`)).replace(".", "") }),
      el("span", { text: cita.hora }),
    ]),
    el("div", { className: "account-card__body" }, [
      el("div", { className: "account-card__head" }, [
        el("h3", { className: "account-card__title", text: `${cita.servicio}, ${etiquetaDivision(cita.division).toLowerCase()}` }),
        badge(ESTADO_CITA[cita.estado], tono),
      ]),
      el("p", { className: "account-card__meta", text: `${cita.id}, ${formatoFecha(cita.fecha)}, ${cita.hora} h${cita.fechaEvento ? `. Evento: ${formatoFecha(cita.fechaEvento)}` : ""}` }),
      referenciaDeCita(cita, casa) ? el("p", { className: "account-card__ref" }, [el("span", { text: "Referencia: " }), referenciaDeCita(cita, casa)]) : null,
      cita.nota ? el("p", { className: "account-card__note", text: `«${cita.nota}»` }) : null,
      el("details", { className: "account-card__history" }, [
        el("summary", { text: `Historial (${plural(cita.historial.length, "cambio", "cambios")})` }),
        el("ol", {}, cita.historial.map((paso) => el("li", { text: `${ESTADO_CITA[paso.estado]}, ${formatoFechaHora(paso.fecha)}` }))),
      ]),
      cancelar ? el("div", { className: "account-card__actions" }, [cancelar]) : null,
    ]),
  ]);
}

function seccionCitas(casa, perfil) {
  const citas = casa.citasDe(perfil.id);
  const ahora = new Date();
  const proximas = citas.filter((cita) => cita.estaActiva && !cita.yaInicio(ahora)).sort((a, b) => a.inicio - b.inicio);
  const historial = citas.filter((cita) => !proximas.includes(cita)).sort((a, b) => b.inicio - a.inicio);
  if (!citas.length) return [vacio("Aún no tienes citas", "Agenda una consulta o una prueba en el atelier.", { texto: "Agendar una cita", href: "#/citas" })];
  return [
    el("h2", { className: "account-block__title", text: "Próximas citas" }),
    proximas.length ? el("div", { className: "account-list" }, proximas.map((cita) => tarjetaCita(cita, casa)))
      : el("p", { className: "account-muted", text: "No tienes citas próximas." }),
    historial.length ? el("h2", { className: "account-block__title", text: "Historial" }) : null,
    historial.length ? el("div", { className: "account-list" }, historial.map((cita) => tarjetaCita(cita, casa))) : null,
  ];
}

function seccionCotizaciones(casa, perfil) {
  const cotizaciones = casa.cotizacionesDe(perfil.id).sort((a, b) => b.fecha.localeCompare(a.fecha));
  if (!cotizaciones.length) return [vacio("Aún no tienes cotizaciones", "Diseña un vestido en el configurador y guarda tu cotización.", { texto: "Diseñar a medida", href: "#/a-medida" })];
  return [el("div", { className: "account-list" }, cotizaciones.map((cotizacion) => {
    const config = cotizacion.configuracion;
    const encargo = casa.encargoDeCotizacion(cotizacion.id);
    const usos = casa.referenciasDeCotizacion(cotizacion.id);
    const base = config.prendaBase ? casa.prenda(config.prendaBase) : null;
    const eliminar = el("button", {
      className: "button button--claro", text: "Eliminar",
      attrs: { type: "button", "aria-label": `Eliminar la cotización ${cotizacion.id}`, "data-foco": `eliminar-${cotizacion.id}`, disabled: usos.length > 0, ...(usos.length ? { "aria-describedby": `uso-${cotizacion.id}` } : {}) },
      on: { click: async () => {
        const ok = await confirmar({ titulo: `¿Eliminar la cotización ${cotizacion.id}?`, mensaje: "Esta acción no se puede deshacer.", aceptar: "Eliminar" });
        if (ok) ejecutar((c) => c.eliminarCotizacion(cotizacion.id), `Cotización ${cotizacion.id} eliminada.`);
      } },
    });
    return el("article", { className: "account-card" }, [
      el("div", { className: "account-card__body" }, [
        el("div", { className: "account-card__head" }, [
          el("h3", { className: "account-card__title", text: `${cotizacion.id}, ${etiquetaDivision(config.division).toLowerCase()}` }),
          el("strong", { className: "account-card__total", text: precio(cotizacion.total) }),
        ]),
        el("p", { className: "account-card__meta", text: `${formatoFechaHora(cotizacion.fecha)}. ${base ? `A partir de ${base.nombre}` : "Desde cero"}: ${config.silueta}, ${config.tejido.toLowerCase()}, ${config.color.toLowerCase()}, confección ${config.confeccion.toLowerCase()}.` }),
        el("details", { className: "account-card__history" }, [
          el("summary", { text: "Desglose" }),
          el("dl", { className: "account-breakdown" }, cotizacion.desglose.map((linea) => el("div", {}, [el("dt", { text: linea.concepto }), el("dd", { text: linea.nota ?? precio(linea.monto) })]))),
        ]),
        encargo
          ? el("p", { className: "account-card__ref" }, [el("span", { text: "Encargo: " }), el("a", { className: "enlace", text: `${encargo.id}, ${encargo.progreso}%`, attrs: { href: "#/mi-espacio?seccion=encargos" } })])
          : el("p", { className: "account-muted", text: "Una cotización no es un pago ni un pedido: la maison crea el encargo al confirmarla contigo." }),
        usos.length ? el("p", { className: "account-muted", text: `No se puede eliminar: la usan ${usos.join(", ")}.`, attrs: { id: `uso-${cotizacion.id}` } }) : null,
        el("div", { className: "account-card__actions" }, [
          el("a", { className: "button", text: "Solicitar cita", attrs: { href: `#/citas?cotizacion=${encodeURIComponent(cotizacion.id)}` } }),
          el("a", { className: "button button--claro", text: "Ver en el configurador", attrs: { href: "#/a-medida" } }),
          eliminar,
        ]),
      ]),
    ]);
  }))];
}

function seccionEncargos(casa, perfil) {
  const encargos = casa.encargosDe(perfil.id);
  if (!encargos.length) return [vacio("Aún no tienes encargos", "Cuando la maison confirma una de tus cotizaciones, aquí verás su confección etapa por etapa.", { texto: "Ver mis cotizaciones", href: "#/mi-espacio?seccion=cotizaciones" })];
  return [el("div", { className: "account-list" }, encargos.map((encargo) => {
    const historial = encargo.historial;
    return el("article", { className: "account-card account-card--order" }, [
      el("div", { className: "account-card__body" }, [
        el("div", { className: "account-card__head" }, [
          el("h3", { className: "account-card__title", text: `${encargo.id}, cotización ${encargo.cotizacionId}` }),
          badge(encargo.entregado ? "Entregado" : "En confección", encargo.entregado ? "ok" : "info"),
        ]),
        el("p", { className: "account-card__meta", text: `Inicio ${formatoFecha(encargo.fechaInicio)}. Entrega estimada ${formatoFecha(encargo.fechaEstimada)}.` }),
        el("div", { className: "order-progress", attrs: { role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(encargo.progreso), "aria-label": `Progreso del encargo ${encargo.id}` } }, [
          el("span", { className: "order-progress__bar", attrs: { style: `width:${encargo.progreso}%` } }),
        ]),
        el("p", { className: "order-progress__text", text: `${encargo.progreso}%, ${encargo.etapasCompletadas} de ${ETAPAS_ENCARGO.length} etapas. ${encargo.entregado ? "Entregado" : `Ahora: ${encargo.etapaActual.toLowerCase()}`}.` }),
        el("ol", { className: "order-steps" }, ETAPAS_ENCARGO.map((etapa, indice) => {
          const hecho = historial[indice];
          const estado = hecho ? "done" : indice === encargo.etapasCompletadas ? "current" : "pending";
          return el("li", { className: `order-step order-step--${estado}`, attrs: estado === "current" ? { "aria-current": "step" } : {} }, [
            el("span", { className: "order-step__name", text: etapa }),
            el("span", { className: "order-step__date", text: hecho ? formatoFecha(hecho.fecha.slice(0, 10)) : estado === "current" ? "En curso" : "Pendiente" }),
          ]);
        })),
      ]),
    ]);
  }))];
}

function seccionFavoritos(casa, perfil) {
  const codigos = perfil.favoritos;
  const activas = codigos.map((codigo) => casa.prendaPublica(codigo)).filter(Boolean);
  const retiradas = codigos.length - activas.length;
  if (!codigos.length) return [vacio("Aún no tienes favoritos", "Marca el corazón de un diseño para guardarlo aquí.", { texto: "Explorar el catálogo", href: "#/catalogo" })];
  return [
    el("div", { className: "account-block__head" }, [
      el("h2", { className: "account-block__title", text: plural(activas.length, "diseño guardado", "diseños guardados") }),
      el("a", { className: "enlace", text: "Filtrar en el catálogo", attrs: { href: "#/catalogo?favoritos=1" } }),
    ]),
    retiradas ? el("p", { className: "account-muted", text: `${plural(retiradas, "favorito ya no está", "favoritos ya no están")} en el catálogo público.` }) : null,
    el("div", { className: "rejilla-tarjetas" }, activas.map((prenda) => createTarjeta(prenda))),
  ];
}

const PINTAR = { citas: seccionCitas, cotizaciones: seccionCotizaciones, encargos: seccionEncargos, favoritos: seccionFavoritos };

function contar(casa, perfil) {
  return {
    citas: casa.citasDe(perfil.id).filter((cita) => cita.estaActiva).length,
    cotizaciones: casa.cotizacionesDe(perfil.id).length,
    encargos: casa.encargosDe(perfil.id).filter((encargo) => !encargo.entregado).length,
    favoritos: perfil.favoritos.length,
  };
}

const PAISES_CUENTA = [["MX", "México"], ["US", "Estados Unidos"], ["CA", "Canadá"], ["ES", "España"], ["FR", "Francia"], ["CO", "Colombia"], ["AR", "Argentina"], ["ZZ", "Otro país"]];
const MAX_INTENTOS = 5;
const acceso = { paso: "correo", correo: "", codigo: "", intentos: 0, clienteId: null, nuevo: null, error: "", campoError: "" };
let claveAcceso = "";

const reiniciarAcceso = () => Object.assign(acceso, { paso: "correo", codigo: "", intentos: 0, clienteId: null, nuevo: null, error: "", campoError: "" });

function enviarCodigo() {
  acceso.codigo = generarCodigo();
  acceso.intentos = 0;
  acceso.paso = "codigo";
  acceso.error = "";
}

const campo = (id, etiqueta, control, ayuda) => el("div", { className: "form-field" }, [
  el("label", { text: etiqueta, attrs: { for: id } }), control, ayuda ? el("p", { className: "nota", text: ayuda }) : null,
]);
const errorAcceso = () => el("p", { className: "login__error", text: acceso.error, attrs: { role: "alert", ...(acceso.error ? {} : { hidden: "" }) } });

function pasoCorreo(casa) {
  const input = el("input", { attrs: { id: "loginEmail", type: "email", name: "correo", autocomplete: "email", required: "", placeholder: "tu@correo.com" } });
  input.value = acceso.correo;
  const form = el("form", { className: "login__form", attrs: { novalidate: "" }, on: { submit: (event) => {
    event.preventDefault();
    acceso.correo = input.value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(acceso.correo)) { acceso.error = "Escribe un correo válido."; acceso.campoError = "loginEmail"; return pintarAcceso(getCasa(), true); }
    const cliente = getCasa().clientePorCorreo(acceso.correo);
    if (cliente) { acceso.clienteId = cliente.id; acceso.nuevo = null; enviarCodigo(); }
    else { acceso.paso = "registro"; acceso.error = ""; }
    pintarAcceso(getCasa(), true);
  } } }, [
    campo("loginEmail", "Correo electrónico", input),
    errorAcceso(),
    el("button", { className: "button button--completo", text: "Continuar", attrs: { type: "submit" } }),
  ]);
  const demo = el("div", { className: "login__demo" }, [
    el("p", { className: "login__demo-title", text: "Cuentas de prueba" }),
    el("div", { className: "login__demo-list" }, casa.clientes.slice(0, 3).map((cliente) => el("button", {
      className: "login__chip", text: cliente.correo, attrs: { type: "button" },
      on: { click: () => { input.value = cliente.correo; input.focus(); } },
    }))),
  ]);
  return [el("h2", { className: "login__title", text: "Inicia sesión" }), el("p", { className: "login__text", text: "Te enviaremos un código para entrar. Si es tu primera vez, crearemos tu cuenta." }), form, demo];
}

function pasoRegistro() {
  const nombre = el("input", { attrs: { id: "signupName", name: "nombre", autocomplete: "name", required: "" } });
  const telefono = el("input", { attrs: { id: "signupPhone", name: "telefono", type: "tel", autocomplete: "tel", required: "" } });
  const pais = el("select", { attrs: { id: "signupCountry", name: "pais" } }, PAISES_CUENTA.map(([codigo, nombrePais]) => el("option", { text: nombrePais, attrs: { value: codigo } })));
  if (acceso.nuevo) { nombre.value = acceso.nuevo.nombre; telefono.value = acceso.nuevo.telefono; pais.value = acceso.nuevo.pais; }
  const form = el("form", { className: "login__form", attrs: { novalidate: "" }, on: { submit: (event) => {
    event.preventDefault();
    acceso.nuevo = { nombre: nombre.value.trim(), correo: acceso.correo, telefono: telefono.value.trim(), pais: pais.value };
    if (acceso.nuevo.nombre.length < 3) { acceso.error = "Escribe tu nombre completo."; acceso.campoError = "signupName"; }
    else if (acceso.nuevo.telefono.replace(/\D/g, "").length < 8) { acceso.error = "Escribe un teléfono de al menos 8 dígitos."; acceso.campoError = "signupPhone"; }
    else { acceso.clienteId = null; enviarCodigo(); }
    pintarAcceso(getCasa(), true);
  } } }, [
    campo("signupName", "Nombre completo", nombre),
    campo("signupPhone", "Teléfono", telefono),
    campo("signupCountry", "País", pais),
    errorAcceso(),
    el("button", { className: "button button--completo", text: "Crear cuenta", attrs: { type: "submit" } }),
    el("button", { className: "enlace login__back", text: "Usar otro correo", attrs: { type: "button" }, on: { click: () => { reiniciarAcceso(); pintarAcceso(getCasa(), true); } } }),
  ]);
  return [el("h2", { className: "login__title", text: "Crea tu cuenta" }), el("p", { className: "login__text", text: `No hay una cuenta con ${acceso.correo}.` }), form];
}

function pasoCodigo() {
  const input = el("input", { attrs: { id: "loginCode", name: "codigo", inputmode: "numeric", autocomplete: "one-time-code", maxlength: "6", pattern: "[0-9]{6}", required: "" } });
  const form = el("form", { className: "login__form", attrs: { novalidate: "" }, on: { submit: (event) => {
    event.preventDefault();
    if (input.value.trim() !== acceso.codigo) {
      acceso.intentos += 1;
      acceso.campoError = "loginCode";
      if (acceso.intentos >= MAX_INTENTOS) { enviarCodigo(); acceso.error = "Demasiados intentos: te enviamos un código nuevo."; }
      else acceso.error = `Código incorrecto. Te quedan ${MAX_INTENTOS - acceso.intentos} intentos.`;
      return pintarAcceso(getCasa(), true);
    }
    try {
      const { nuevo, clienteId } = acceso;
      iniciarSesion(clienteId, { crear: nuevo });
      reiniciarAcceso();
      acceso.correo = "";
    } catch (error) {
      acceso.paso = "registro";
      acceso.error = error instanceof ErrorValidacion ? error.message : "No pudimos crear la cuenta.";
      acceso.campoError = "";
      pintarAcceso(getCasa(), true);
    }
  } } }, [
    campo("loginCode", "Código de 6 dígitos", input),
    el("p", { className: "login__code", attrs: { role: "status" } }, [el("span", { text: "Código de demostración: " }), el("strong", { text: acceso.codigo })]),
    errorAcceso(),
    el("button", { className: "button button--completo", text: "Entrar", attrs: { type: "submit" } }),
    el("div", { className: "login__links" }, [
      el("button", { className: "enlace", text: "Reenviar código", attrs: { type: "button" }, on: { click: () => { enviarCodigo(); pintarAcceso(getCasa(), true); announce("Código nuevo enviado."); } } }),
      el("button", { className: "enlace", text: "Usar otro correo", attrs: { type: "button" }, on: { click: () => { reiniciarAcceso(); pintarAcceso(getCasa(), true); } } }),
    ]),
  ]);
  return [el("h2", { className: "login__title", text: "Revisa tu correo" }), el("p", { className: "login__text", text: `Enviamos un código a ${acceso.correo}.` }), form];
}

function pintarAcceso(casa, forzar = false) {
  const clave = `${acceso.paso}|${acceso.codigo}|${acceso.error}|${acceso.intentos}`;
  if (!forzar && clave === claveAcceso && root.querySelector(".login")) return;
  claveAcceso = clave;
  const PASOS = { correo: pasoCorreo, registro: pasoRegistro, codigo: pasoCodigo };

  const formulario = el("div", { className: "login" }, PASOS[acceso.paso](casa));

  const fallido = acceso.error && acceso.campoError ? formulario.querySelector(`#${acceso.campoError}`) : null;
  if (fallido) {
    fallido.closest(".form-field")?.classList.add("has-error");
    fallido.setAttribute("aria-invalid", "true");
    fallido.addEventListener("input", () => { fallido.closest(".form-field")?.classList.remove("has-error"); fallido.removeAttribute("aria-invalid"); }, { once: true });
  }
  pintarCubo(root, acceso.paso === "correo" ? "a" : "b", formulario).then(() => {
    if (!forzar || !formulario.isConnected) return;
    (fallido ?? formulario.querySelector("input"))?.focus({ preventScroll: true });
    if (fallido) sacudir(fallido);
    else if (acceso.error) sacudir(formulario.querySelector(".login__error"));
  });
}

export const accountView = {
  name: "mi-espacio",
  title: () => (getCasa().perfilActivo ? "Mi cuenta" : "Iniciar sesión"),

  render(route) {
    const casa = getCasa();
    const perfil = casa.perfilActivo;
    seccionActual = SECCIONES.some((seccion) => seccion.id === route.query.seccion) ? route.query.seccion : "citas";
    if (route.query.seccion && route.query.seccion !== seccionActual) router.replace("#/mi-espacio");

    if (!perfil) {
      heading.textContent = "Mi cuenta";
      intro.replaceChildren();
      ficha.replaceChildren();
      lateral.replaceChildren();
      lateral.hidden = true;
      pagina.classList.remove("cuenta--perfil");
      barra.hidden = true;
      pintarAcceso(casa);
      return;
    }
    claveAcceso = "";

    heading.textContent = `Hola, ${perfil.nombre.split(" ")[0]}`;

    intro.replaceChildren();
    const cuentas = contar(casa, perfil);
    ficha.replaceChildren(crearFichaPerfil(casa, perfil, { alCerrarSesion: () => { cerrarSesion(); heading.focus(); } }));
    lateral.replaceChildren(...crearLateralPerfil(casa, perfil));
    lateral.hidden = false;
    pagina.classList.add("cuenta--perfil");
    barra.hidden = false;
    tabsRoot.replaceChildren(el("ul", {}, SECCIONES.map((seccion) => el("li", {}, [
      el("a", {
        className: "pestana account-tab",
        attrs: { href: `#/mi-espacio?seccion=${seccion.id}`, ...(seccion.id === seccionActual ? { "aria-current": "page" } : {}) },
      }, [el("span", { text: seccion.etiqueta }), el("span", { className: "account-tab__count", text: String(cuentas[seccion.id]) })]),
    ]))));

    const foco = document.activeElement?.dataset?.foco;
    root.replaceChildren(el("section", { className: "account-block", attrs: { "aria-label": SECCIONES.find((s) => s.id === seccionActual).etiqueta } }, PINTAR[seccionActual](casa, perfil).filter(Boolean)));
    syncFavoriteButtons(root);
    if (foco) root.querySelector(`[data-foco="${foco}"]`)?.focus();
    else if (ultimaSeccion && ultimaSeccion !== seccionActual) tabsRoot.querySelector('[aria-current="page"]')?.focus({ preventScroll: true });
    ultimaSeccion = seccionActual;
  },
};
