# Servicios externos · Maison Aurélie (prototipo académico)

Fecha de prueba de ambos servicios: **15 de diciembre de 2026** (versión 2). Ninguno requiere clave; no hay secretos en el cliente.

| | Frankfurter (conversión de monedas) | Banco Mundial (catálogo de países) |
|---|---|---|
| Utilidad | Moneda de la tienda: se elige en la barra de navegación (sólo MXN, USD y EUR) y convierte todos los precios públicos (catálogo, ficha, buscador, configurador, asesor, Mi cuenta). La burbuja de la moneda y Backstage → Datos muestran tasa, fecha y fuente; las cotizaciones se guardan en MXN. | País de residencia en la solicitud de cita: ofrece ver los precios en la moneda de ese país y sugiere la modalidad (videollamada fuera de México). |
| URL | `https://api.frankfurter.dev/v1/latest` | `https://api.worldbank.org/v2/es/country` |
| Parámetros | `base=MXN`, `symbols=USD,EUR,CAD,GBP,BRL,CHF,JPY` | `format=json`, `per_page=400` (`/es/` da nombres en español) |
| Respuesta | `{ amount: 1, base: "MXN", date: "2026-12-04", rates: { USD: 0.050496, … } }` | `[ { page, pages, total }, [ { iso2Code, name, region: { id, value }, capitalCity, … } ] ]` |
| Validación | `TablaDeTasas.desdeFrankfurter` (`js/model/divisas.js`): base MXN, fecha ISO, tasas numéricas > 0. | `normalizarPaisesBancoMundial` (`js/model/paises.js`): estructura, quita agregados (`region.id === "NA"`), ISO-2 válido, sin duplicados, orden alfabético, mínimo 150 países. |
| Caché | `maison:cache:divisas`, 6 h | `maison:cache:paises`, 7 días |
| Respaldo | Última consulta guardada, **identificada** como respaldo con su fecha. Si no hay, los precios vuelven a MXN y el menú muestra el error con «Reintentar»: nunca se inventan tasas. | Última consulta guardada o, si no hay, `data/paises-respaldo.json` (30 países), identificada como «lista local». Siempre queda la opción «Otro país». |

**¿Por qué Banco Mundial y no REST Countries?** El enunciado sugiere un catálogo de países. REST Countries v3.1 fue retirada (responde `countries.version_deprecated`) y su versión nueva pide clave de API, que no puede ir en código cliente. La API del Banco Mundial es pública, sin clave, permite CORS y entrega los nombres en español.

## Manejo de errores (`js/services/http.js`)

- `fetch` + `async/await`, con tiempo límite por `AbortController` (8 s; 10 s para países).
- Se valida el estado HTTP, el `content-type` JSON, que el JSON se pueda leer y su estructura.
- Reintento con espera creciente (0.5 s, 1 s) **sólo** para fallos transitorios: tiempo agotado, red, 5xx y 429. Un 404 o una respuesta mal formada no se reintentan.
- Tipos de error legibles: `tiempo`, `red`, `http`, `formato`, `sin-conexion`, `simulado`.
- Las peticiones simultáneas a un mismo servicio se comparten.
- Las respuestas obsoletas se ignoran: el selector de moneda (`js/ui/moneda.js`) y la lista de países sólo aplican su última solicitud.

## Demostrar un servicio no disponible

Backstage → Datos y respaldo → *Servicios externos* → «Simular servicio no disponible». La tarjeta de Frankfurter muestra además las tasas MXN→USD y MXN→EUR, su fecha y su fuente. Con la simulación activa, la caché vigente se ignora para que el fallo se vea. «Probar ahora» fuerza una consulta y «Vaciar caché» quita el respaldo guardado.

## Pruebas

`node maison-v2/tests/modelo.test.mjs "$PWD/maison-v2"` (desde la carpeta que contiene `maison-v2`) cubre:

- conversión, redondeo y monedas sin tasa;
- respuestas inválidas;
- normalización con `tests/fixtures/banco-mundial-paises.json` (respuesta real guardada);
- reintento tras 503, 404 sin reintento, JSON dañado, estructura inesperada, tiempo límite y simulación.
