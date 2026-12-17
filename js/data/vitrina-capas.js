import { recorteDe } from "./fotos-prendas.js";

const fondo = (n) => `img/vitrina/fondos/F-0${n}.jpg`;

const FONDOS = {

  "NOV-01": 8, "NOV-02": 2, "NOV-03": 4, "NOV-04": 1,

  "NOV-05": 5, "NOV-06": 1, "NOV-07": 2, "NOV-08": 8,

  "XV-01": 4, "XV-02": 3, "XV-03": 6, "XV-04": 5, "XV-05": 2, "XV-06": 8,

  "XV-07": 7, "XV-08": 5, "XV-09": 1, "XV-10": 2, "XV-11": 3, "XV-12": 4,

  "GAL-01": 6, "GAL-02": 7, "GAL-03": 5, "GAL-04": 3,

  "GAL-05": 7, "GAL-06": 3, "GAL-07": 1, "GAL-08": 6,
};
const COMODIN = 3;

export const fondoDe = (codigo) => fondo(FONDOS[codigo] ?? COMODIN);

export function capasDe(codigo) {
  const figura = recorteDe(codigo, "frontal");
  return figura ? { figura, fondoFoto: fondoDe(codigo), textura: true } : null;
}
