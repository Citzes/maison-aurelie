const ARCHIVOS = ["colecciones", "prendas", "complementos", "clientes", "citas", "cotizaciones", "encargos", "editorial"];
const TIEMPO_MAXIMO_MS = 8000;

async function leerArchivo(nombre, signal) {
  const url = `data/${nombre}.json`;
  const respuesta = await fetch(url, { signal, cache: "no-cache" });
  if (!respuesta.ok) throw new Error(`No se pudo cargar ${url} (HTTP ${respuesta.status}).`);
  try {
    return await respuesta.json();
  } catch {
    throw new Error(`${url} no contiene JSON válido.`);
  }
}

export async function cargarSemillas({ tiempoMaximo = TIEMPO_MAXIMO_MS } = {}) {
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), tiempoMaximo);
  try {
    const contenidos = await Promise.all(ARCHIVOS.map((nombre) => leerArchivo(nombre, controlador.signal)));
    const datos = Object.fromEntries(ARCHIVOS.map((nombre, indice) => [nombre, contenidos[indice]]));
    const { editorial, ...resto } = datos;
    if (!editorial || typeof editorial !== "object" || Array.isArray(editorial)) {
      throw new Error("data/editorial.json debe contener { tecnicas, eventos, articulos }.");
    }
    return { ...resto, contenidos: editorial };
  } catch (error) {
    if (error.name === "AbortError") throw new Error("El servidor tardó demasiado en responder.");
    if (error instanceof TypeError) throw new Error("No hay conexión con el servidor de datos.");
    throw error;
  } finally {
    clearTimeout(temporizador);
  }
}
