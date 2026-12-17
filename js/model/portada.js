const ESTACIONES = { primavera: 1, verano: 2, otono: 3, otoño: 3 };

export function valorTemporada(temporada = "") {
  const [estacion = "", anio] = String(temporada).trim().toLowerCase().split(/\s+/);
  const n = Number(anio);
  if (!Number.isInteger(n)) return -Infinity;
  const orden = estacion === "invierno" ? 4 : (ESTACIONES[estacion] ?? 0);
  return n * 10 + orden;
}

export function coleccionNueva(colecciones) {
  let mejor = null;
  for (const coleccion of colecciones) {
    if (coleccion.activa === false) continue;
    if (!mejor || valorTemporada(coleccion.temporada) > valorTemporada(mejor.temporada)) mejor = coleccion;
  }
  return mejor;
}

export function emblematicas(prendas, cantidad = 4) {
  const elegidas = prendas.filter((prenda) => prenda.destacada).slice(0, cantidad);
  const resto = prendas.filter((prenda) => !elegidas.includes(prenda)).sort((a, b) => b.precio - a.precio);
  for (const prenda of resto) {
    if (elegidas.length >= cantidad) break;
    if (!elegidas.some((elegida) => elegida.division === prenda.division)) elegidas.push(prenda);
  }
  for (const prenda of resto) {
    if (elegidas.length >= cantidad) break;
    if (!elegidas.includes(prenda)) elegidas.push(prenda);
  }
  return elegidas;
}

export function portadaDeColeccion(casa, coleccionId) {
  if (!casa.coleccion(coleccionId)) return null;
  const activas = casa.prendasDeColeccion(coleccionId).filter((prenda) => prenda.activa);
  return activas.find((prenda) => prenda.destacada) ?? activas[0] ?? null;
}
