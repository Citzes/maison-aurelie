export const normalizar = (texto) =>
  String(texto ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

export const compararTexto = (a, b) => String(a).localeCompare(String(b), "es", { sensitivity: "base" });
