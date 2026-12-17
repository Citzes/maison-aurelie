import { ErrorValidacion, hoyISO } from "./validacion.js";

export const HORARIO = Object.freeze({
  dias: [1, 2, 3, 4, 5, 6],
  apertura: 10,
  cierre: 18,
  duracionMinutos: 60,
  anticipacionMaximaDias: 365,
  descripcion: "Lunes a sábado, de 10:00 a 18:00; citas de 60 minutos",
});

export const SERVICIOS_CITA = Object.freeze([
  "Consulta de diseño",
  "Prueba de vestido",
  "Primera prueba",
  "Ajustes",
  "Entrega",
]);

const dosDigitos = (numero) => String(numero).padStart(2, "0");

export function horasDelDia() {
  const horas = [];
  for (let minutos = HORARIO.apertura * 60; minutos + HORARIO.duracionMinutos <= HORARIO.cierre * 60; minutos += HORARIO.duracionMinutos) {
    horas.push(`${dosDigitos(Math.floor(minutos / 60))}:${dosDigitos(minutos % 60)}`);
  }
  return horas;
}

const fechaLocal = (fecha) => new Date(`${fecha}T00:00:00`);
export const esDiaDeAtencion = (fecha) => HORARIO.dias.includes(fechaLocal(fecha).getDay());

export function validarHorario(fecha, hora, ahora = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha ?? "") || Number.isNaN(fechaLocal(fecha).getTime())) throw new ErrorValidacion("Elige una fecha válida.");
  if (!esDiaDeAtencion(fecha)) throw new ErrorValidacion("El atelier no atiende los domingos.");
  if (!horasDelDia().includes(hora)) throw new ErrorValidacion(`Elige un horario de atención (${HORARIO.descripcion}).`);
  if (new Date(`${fecha}T${hora}:00`) <= ahora) throw new ErrorValidacion("No se aceptan citas en fechas u horas pasadas.");
  const limite = new Date(ahora.getTime() + HORARIO.anticipacionMaximaDias * 86400000);
  if (fechaLocal(fecha) > limite) throw new ErrorValidacion("Sólo se agendan citas con hasta un año de anticipación.");
}

export function horariosDeFecha(fecha, citas, ahora = new Date()) {
  if (!esDiaDeAtencion(fecha)) return [];
  const ocupadas = new Set(citas.filter((cita) => cita.estaActiva && cita.fecha === fecha).map((cita) => cita.hora));
  return horasDelDia().map((hora) => {
    const pasado = new Date(`${fecha}T${hora}:00`) <= ahora;
    const ocupado = ocupadas.has(hora);
    return { hora, disponible: !pasado && !ocupado, motivo: pasado ? "pasado" : ocupado ? "ocupado" : null };
  });
}

export function primeraFechaDisponible(citas, ahora = new Date()) {
  const inicio = new Date(`${hoyISO(ahora)}T00:00:00`);
  for (let dia = 0; dia < 60; dia += 1) {
    const fecha = hoyISO(new Date(inicio.getTime() + dia * 86400000));
    if (horariosDeFecha(fecha, citas, ahora).some((horario) => horario.disponible)) return fecha;
  }
  return null;
}
