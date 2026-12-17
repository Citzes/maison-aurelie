import { ErrorValidacion, hoyISO } from "./validacion.js";
import { normalizar } from "./texto.js";

export const SEMANAS_PREPARACION = Object.freeze({ disponible: 4, "bajo-pedido": 12 });

export const TOLERANCIA_PRESUPUESTO = 0.15;

export const EVENTOS = Object.freeze([
  { id: "boda", etiqueta: "Boda", division: "novias" },
  { id: "xv", etiqueta: "XV años", division: "quinceaneras" },
  { id: "gala", etiqueta: "Gala o alfombra roja", division: "alta-costura" },
]);

export const FAMILIAS_COLOR = Object.freeze([
  { id: "blancos", etiqueta: "Blancos y marfil", palabras: ["blanco", "marfil", "perla", "nude", "champagne"] },
  { id: "rosas", etiqueta: "Rosas y lilas", palabras: ["rosa", "lila", "coral", "fucsia"] },
  { id: "intensos", etiqueta: "Rojos y joya", palabras: ["rojo", "burdeos", "carmin", "rubi", "esmeralda", "verde"] },
  { id: "oscuros", etiqueta: "Noche y metálicos", palabras: ["negro", "azul", "noche", "plata", "oro"] },
]);

export const PESOS = Object.freeze({ presupuesto: 30, tiempo: 20, silueta: 20, color: 15, afinidad: 10, destacada: 5 });

export function familiaDeColor(color) {
  const texto = normalizar(color);
  return FAMILIAS_COLOR.find((familia) => familia.palabras.some((palabra) => texto.includes(palabra)))?.id ?? null;
}

const semanasEntre = (desdeISO, hastaISO) => (new Date(`${hastaISO}T12:00:00`) - new Date(`${desdeISO}T12:00:00`)) / (7 * 86400000);
const restarSemanas = (fechaISO, semanas) => hoyISO(new Date(new Date(`${fechaISO}T12:00:00`).getTime() - semanas * 7 * 86400000));

export function validarPreferencias(preferencias, hoy = hoyISO()) {
  const evento = EVENTOS.find((item) => item.id === preferencias.evento);
  if (!evento) throw new ErrorValidacion("Elige el tipo de evento.");
  const presupuesto = Number(preferencias.presupuesto);
  if (!Number.isFinite(presupuesto) || presupuesto <= 0) throw new ErrorValidacion("Indica un presupuesto mayor que cero.");
  if (presupuesto > 1_000_000) throw new ErrorValidacion("El presupuesto parece demasiado alto; revisa la cifra.");
  const fechaEvento = preferencias.fechaEvento || null;
  if (fechaEvento && (!/^\d{4}-\d{2}-\d{2}$/.test(fechaEvento) || Number.isNaN(Date.parse(fechaEvento)))) throw new ErrorValidacion("La fecha del evento no es válida.");
  if (fechaEvento && fechaEvento <= hoy) throw new ErrorValidacion("La fecha del evento debe ser posterior a hoy.");
  return {
    evento,
    presupuesto,
    fechaEvento,
    siluetas: [...new Set(preferencias.siluetas ?? [])],
    colores: [...new Set(preferencias.colores ?? [])].filter((id) => FAMILIAS_COLOR.some((familia) => familia.id === id)),
    usarFavoritos: preferencias.usarFavoritos !== false,
  };
}

function evaluar(prenda, pref, contexto) {
  const motivos = [];
  const avisos = [];
  let puntos = 0;

  const exceso = prenda.precio / pref.presupuesto - 1;
  if (exceso <= 0) { puntos += PESOS.presupuesto; motivos.push("Dentro de tu presupuesto"); }
  else if (exceso <= TOLERANCIA_PRESUPUESTO || contexto.relajarPresupuesto) {
    puntos += exceso <= TOLERANCIA_PRESUPUESTO ? PESOS.presupuesto / 2 : 0;
    avisos.push(`${Math.round(exceso * 100)} % por encima de tu presupuesto`);
  } else return { prenda, descartada: "presupuesto" };

  if (pref.fechaEvento) {
    const necesarias = SEMANAS_PREPARACION[prenda.disponibilidad];
    const disponibles = semanasEntre(contexto.hoy, pref.fechaEvento);
    if (disponibles < necesarias) return { prenda, descartada: "tiempo" };
    const holgura = disponibles - necesarias;
    if (holgura >= 4) { puntos += PESOS.tiempo; motivos.push(`Llega a tiempo con ${Math.floor(holgura)} semanas de margen`); }
    else { puntos += PESOS.tiempo / 2; avisos.push("Llega a tiempo, pero con poco margen: agenda pronto"); }
  } else {
    puntos += PESOS.tiempo / 2;
  }

  if (pref.siluetas.length) {
    if (pref.siluetas.includes(prenda.silueta)) { puntos += PESOS.silueta; motivos.push(`Silueta ${prenda.silueta}, como pediste`); }
  } else puntos += PESOS.silueta / 2;

  if (pref.colores.length) {
    const familia = familiaDeColor(prenda.color);
    if (pref.colores.includes(familia)) { puntos += PESOS.color; motivos.push(`Color ${prenda.color.toLowerCase()}, en la gama que elegiste`); }
  } else puntos += PESOS.color / 2;

  if (pref.usarFavoritos && contexto.favoritas.length) {
    if (contexto.favoritas.includes(prenda)) { puntos += PESOS.afinidad; motivos.push("Ya está en tus favoritos"); }
    else {
      const parecidas = contexto.favoritas.filter((fav) => fav.silueta === prenda.silueta || fav.coleccionId === prenda.coleccionId || familiaDeColor(fav.color) === familiaDeColor(prenda.color));
      if (parecidas.length) { puntos += PESOS.afinidad * 0.7; motivos.push(`Se parece a tu favorito ${parecidas[0].nombre}`); }
    }
  }

  if (prenda.destacada) { puntos += PESOS.destacada; motivos.push("Destacado de la maison"); }

  return { prenda, puntos: Math.round(puntos), motivos, avisos };
}

export function recomendar(prendas, preferencias, { favoritas = [], hoy = hoyISO(), limite = 3 } = {}) {
  const pref = validarPreferencias(preferencias, hoy);
  const candidatas = prendas.filter((prenda) => prenda.activa && prenda.division === pref.evento.division && prenda.disponibilidad !== "agotado");
  const contexto = { hoy, favoritas, relajarPresupuesto: false };

  const ordenar = (lista) => lista
    .filter((resultado) => !resultado.descartada)
    .sort((a, b) => b.puntos - a.puntos || a.prenda.precio - b.prenda.precio);

  const evaluaciones = candidatas.map((prenda) => evaluar(prenda, pref, contexto));
  let resultados = ordenar(evaluaciones);
  const relajado = [];
  const porTiempo = evaluaciones.filter((resultado) => resultado.descartada === "tiempo").length;

  if (resultados.length < limite) {
    contexto.relajarPresupuesto = true;
    const extra = ordenar(candidatas.map((prenda) => evaluar(prenda, pref, contexto)))
      .filter((resultado) => !resultados.some((r) => r.prenda === resultado.prenda))
      .sort((a, b) => a.prenda.precio - b.prenda.precio);
    if (extra.length) relajado.push("presupuesto");
    resultados = [...resultados, ...extra.map((resultado) => ({ ...resultado, alternativa: true }))];
  }

  const top = resultados.slice(0, limite);
  return {
    preferencias: pref,
    recomendaciones: top,
    relajado: top.some((resultado) => resultado.alternativa) ? relajado : [],
    descartadasPorTiempo: porTiempo,
    candidatas: candidatas.length,
    plan: planificar(pref, top, hoy),
  };
}

export function planificar(pref, recomendaciones, hoy = hoyISO()) {
  if (!pref.fechaEvento) return { tipo: "sin-fecha", mensaje: "Sin fecha de evento: agenda cuando quieras; recomendamos de 6 a 9 meses antes." };
  if (!recomendaciones.length) {
    return { tipo: "imposible", mensaje: "No hay diseños que lleguen a tiempo para esa fecha. Agenda una consulta para valorar un vestido disponible con ajustes rápidos." };
  }
  const semanas = Math.max(...recomendaciones.map((resultado) => SEMANAS_PREPARACION[resultado.prenda.disponibilidad]));
  const limite = restarSemanas(pref.fechaEvento, semanas);
  const disponibles = semanasEntre(hoy, pref.fechaEvento);
  const aMedida = disponibles >= 16 && pref.presupuesto >= 24000;
  return {
    tipo: limite <= hoy ? "urgente" : "a-tiempo",
    fechaLimite: limite < hoy ? hoy : limite,
    semanasRestantes: Math.floor(disponibles),
    aMedida,
    mensaje: limite <= hoy
      ? "Tu evento está cerca: agenda esta misma semana."
      : `Agenda tu primera cita antes del ${limite} para tener margen de pruebas y ajustes.`,
  };
}
