export class ErrorValidacion extends Error {
  constructor(mensaje, detalles = []) {
    super(mensaje);
    this.name = "ErrorValidacion";
    this.detalles = detalles;
  }
}

export function requerirTexto(valor, campo, { min = 1, max = 2000 } = {}) {
  if (typeof valor !== "string") throw new ErrorValidacion(`El campo «${campo}» debe ser texto.`);
  const limpio = valor.trim();
  if (limpio.length < min) throw new ErrorValidacion(`El campo «${campo}» es obligatorio.`);
  if (limpio.length > max) throw new ErrorValidacion(`El campo «${campo}» supera ${max} caracteres.`);
  return limpio;
}

export function requerirPatron(valor, patron, campo) {
  const texto = requerirTexto(valor, campo);
  if (!patron.test(texto)) throw new ErrorValidacion(`El ${campo} «${texto}» no tiene un formato válido.`);
  return texto;
}

export function requerirNumero(valor, campo, { min = -Infinity, max = Infinity, entero = false } = {}) {
  if (typeof valor !== "number" || !Number.isFinite(valor)) throw new ErrorValidacion(`El campo «${campo}» debe ser un número.`);
  if (entero && !Number.isInteger(valor)) throw new ErrorValidacion(`El campo «${campo}» debe ser un número entero.`);
  if (valor < min || valor > max) throw new ErrorValidacion(`El campo «${campo}» debe estar entre ${min} y ${max}.`);
  return valor;
}

export function requerirEnLista(valor, opciones, campo) {
  if (!opciones.includes(valor)) throw new ErrorValidacion(`«${valor}» no es un valor válido para ${campo}. Opciones: ${opciones.join(", ")}.`);
  return valor;
}

export function requerirFecha(valor, campo) {
  const texto = requerirPatron(valor, /^\d{4}-\d{2}-\d{2}$/, `${campo} (AAAA-MM-DD)`);
  const [anio, mes, dia] = texto.split("-").map(Number);
  const fecha = new Date(Date.UTC(anio, mes - 1, dia));

  if (fecha.getUTCFullYear() !== anio || fecha.getUTCMonth() !== mes - 1 || fecha.getUTCDate() !== dia) {
    throw new ErrorValidacion(`La fecha «${texto}» no existe.`);
  }
  return texto;
}

export function requerirFechaHora(valor, campo) {
  const texto = requerirTexto(valor, campo);
  if (Number.isNaN(new Date(texto).getTime())) throw new ErrorValidacion(`«${texto}» no es una fecha y hora válida para ${campo}.`);
  return texto;
}

export function requerirHora(valor, campo) {
  return requerirPatron(valor, /^([01]\d|2[0-3]):[0-5]\d$/, `${campo} (HH:MM)`);
}

export function requerirCorreo(valor) {
  return requerirPatron(valor, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "correo").toLowerCase();
}

export function requerirArreglo(valor, campo) {
  if (!Array.isArray(valor)) throw new ErrorValidacion(`El campo «${campo}» debe ser una lista.`);
  return valor;
}

export function hoyISO(referencia = new Date()) {
  const fecha = new Date(referencia.getTime() - referencia.getTimezoneOffset() * 60000);
  return fecha.toISOString().slice(0, 10);
}
