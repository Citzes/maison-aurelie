import { CasaDeModas } from "../model/casa-de-modas.js";
import { ErrorValidacion } from "../model/validacion.js";
import { VERSION_ESTADO } from "./persistencia.js";

const TAMANO_MAXIMO = 2 * 1024 * 1024;

export function exportarRespaldo(casa, ahora = new Date()) {
  const paquete = { version: VERSION_ESTADO, guardadoEn: ahora.toISOString(), datos: casa.toJSON() };
  const blob = new Blob([JSON.stringify(paquete, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = `maison-aurelie-respaldo-${ahora.toISOString().slice(0, 10)}.json`;
  document.body.append(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return enlace.download;
}

export function validarRespaldo(texto) {
  let paquete;
  try {
    paquete = JSON.parse(texto);
  } catch {
    throw new ErrorValidacion("El archivo no es un JSON válido.");
  }
  if (!paquete || typeof paquete !== "object" || Array.isArray(paquete) || !paquete.datos || typeof paquete.datos !== "object") {
    throw new ErrorValidacion("El archivo no tiene el formato de respaldo { version, guardadoEn, datos }.");
  }
  if (paquete.version !== VERSION_ESTADO) {
    throw new ErrorValidacion(`El respaldo es de la versión ${paquete.version ?? "desconocida"}; esta aplicación usa la versión ${VERSION_ESTADO}.`);
  }
  const casa = CasaDeModas.fromJSON(paquete.datos);
  return { casa, guardadoEn: paquete.guardadoEn ?? null };
}

export async function leerArchivoRespaldo(archivo) {
  if (!archivo) throw new ErrorValidacion("No se eligió ningún archivo.");
  if (!/\.json$/i.test(archivo.name) && archivo.type !== "application/json") throw new ErrorValidacion("Elige un archivo .json.");
  if (archivo.size > TAMANO_MAXIMO) throw new ErrorValidacion("El archivo supera 2 MB; no parece un respaldo de la maison.");
  return validarRespaldo(await archivo.text());
}
