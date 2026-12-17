import { CasaDeModas } from "../model/casa-de-modas.js";
import { cargarSemillas } from "../services/semillas.js";
import { migrarFotos } from "../data/fotos-prendas.js";
import { leerEstado, guardarEstado, apartarEstadoDanado, VERSION_ESTADO } from "../services/persistencia.js";

let casa = null;
const oyentes = new Set();

export const estadoDatos = {
  fuente: null,
  guardadoEn: null,
  guardado: "pendiente",
  error: null,
  version: VERSION_ESTADO,
};

export const getCasa = () => casa;

export function alCambiar(oyente) {
  oyentes.add(oyente);
  return () => oyentes.delete(oyente);
}

function notificar() {
  oyentes.forEach((oyente) => oyente(casa));
}

export function guardar() {
  const resultado = guardarEstado(casa);
  if (resultado.ok) Object.assign(estadoDatos, { guardado: "guardado", guardadoEn: resultado.guardadoEn, error: null });
  else Object.assign(estadoDatos, { guardado: "error", error: resultado.error });
  return resultado;
}

export function modificar(mutacion) {
  const resultado = mutacion(casa);
  const guardadoResultado = guardar();
  notificar();
  return { resultado, guardado: guardadoResultado };
}

export function reemplazarCasa(nueva) {
  casa = nueva;
  estadoDatos.fuente = "respaldo";
  const resultado = guardar();
  notificar();
  return resultado;
}

export async function cargarCasa({ forzarSemillas = false } = {}) {
  const avisos = [];

  if (!forzarSemillas) {
    const local = leerEstado();
    if (local.estado === "ok") {
      try {
        casa = CasaDeModas.fromJSON(migrarFotos(local.datos));
        Object.assign(estadoDatos, { fuente: "local", guardadoEn: local.guardadoEn, guardado: "guardado", error: null });
        notificar();
        return { avisos };
      } catch (error) {
        apartarEstadoDanado(JSON.stringify(local.datos));
        console.warn("Estado guardado inválido:", error.detalles ?? error.message);
        avisos.push("Los datos guardados no pasaron la validación; se restauraron los datos de ejemplo.");
      }
    } else if (local.estado === "corrupto") {
      apartarEstadoDanado(local.crudo);
      avisos.push("Los datos guardados estaban dañados; se restauraron los datos de ejemplo.");
    } else if (local.estado === "incompatible") {
      apartarEstadoDanado(local.crudo);
      avisos.push(`Los datos guardados eran de otra versión (v${local.version}); se cargaron los de ejemplo.`);
    } else if (local.estado === "no-disponible") {
      avisos.push("El navegador no permite guardar: los cambios se perderán al cerrar.");
    }
  }

  const semillas = await cargarSemillas();
  casa = CasaDeModas.fromJSON(semillas);
  estadoDatos.fuente = "semillas";
  const resultado = guardar();
  if (!resultado.ok && !avisos.length) avisos.push(`No se pudo guardar: ${resultado.error}`);
  notificar();
  return { avisos };
}
