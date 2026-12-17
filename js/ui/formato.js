const moneda = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });
const fechaLarga = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "long", year: "numeric" });
const fechaHora = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export const formatoMXN = (monto) => `${moneda.format(monto)} MXN`;
export const formatoFecha = (iso) => fechaLarga.format(new Date(iso.length === 10 ? `${iso}T00:00:00` : iso));
export const formatoFechaHora = (iso) => fechaHora.format(new Date(iso));
