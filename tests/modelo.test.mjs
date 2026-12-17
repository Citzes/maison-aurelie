import { readFileSync } from "node:fs";
const root = process.argv[2];
const { CasaDeModas } = await import(`${root}/js/model/casa-de-modas.js`);
const { Prenda, VestidoNovia } = await import(`${root}/js/model/prenda.js`);
const { Cotizacion, Configuracion } = await import(`${root}/js/model/cotizacion.js`);
const read = (n) => JSON.parse(readFileSync(`${root}/data/${n}.json`, "utf8"));
const seeds = { colecciones: read("colecciones"), prendas: read("prendas"), complementos: read("complementos"), clientes: read("clientes"), citas: read("citas"), cotizaciones: read("cotizaciones"), encargos: read("encargos"), contenidos: read("editorial") };
const ok = (c, m) => console.log((c ? "PASS " : "FAIL ") + m);

const casa = CasaDeModas.fromJSON(seeds);
const r = casa.resumen();
ok(r.prendasActivas === 28 && r.porDivision.novias === 8 && r.porDivision.quinceaneras === 12 && r.porDivision["alta-costura"] === 8, "28 prendas activas 8/12/8");
ok(r.colecciones === 6 && casa.colecciones.every(c => casa.prendasDeColeccion(c.id).length > 0), "6 colecciones con prendas");
ok(r.tecnicas === 6 && r.eventos === 4 && r.articulos === 6, "editorial 6/4/6");
ok(casa.cotizaciones[0].total === 33800, "cotización de ejemplo = 33,800");
ok(casa.encargoDeCotizacion("COT-0001")?.progreso === 25, "encargo vinculado con progreso 25%");
// polimorfismo
const specs = ["NOV-01","XV-01","GAL-01"].map(c => casa.prenda(c).especificaciones().map(s => s[0]).join(","));
console.log("  especificaciones:", specs);
ok(new Set(specs).size === 3, "especificaciones() difiere por subclase");
// round trip
const json = JSON.parse(JSON.stringify(casa));
const casa2 = CasaDeModas.fromJSON(json);
ok(JSON.stringify(casa2) === JSON.stringify(casa), "serialización ida y vuelta idéntica");
// clase base abstracta
try { new Prenda(seeds.prendas[0]); ok(false, "Prenda abstracta"); } catch { ok(true, "Prenda abstracta rechazada"); }
// código con prefijo equivocado
try { new VestidoNovia({ ...seeds.prendas[0], codigo: "XV-99" }); ok(false, "prefijo"); } catch (e) { ok(true, "prefijo inválido: " + e.message); }
// colección incompatible
try { casa.prenda("NOV-01").asignarColeccion(casa.coleccion("COL-XV-ETO")); ok(false, "col"); } catch (e) { ok(true, "colección incompatible rechazada"); }
// favoritos sin duplicados
const cli = casa.cliente("CLI-001"); cli.agregarFavorito("NOV-01"); ok(cli.agregarFavorito("NOV-01") === false && cli.favoritos.length === 1, "favorito sin duplicar");
// copia independiente de configuración
const conf = new Configuracion(seeds.cotizaciones[0].configuracion);
const cot = new Cotizacion({ ...seeds.cotizaciones[0], id: "COT-0099", configuracion: conf });
ok(cot.configuracion !== cot.configuracion && cot.configuracion.toJSON().tejido === "Satín de seda", "configuración copiada");
// datos incoherentes
const bad = structuredClone(seeds); bad.prendas[0].coleccionId = "COL-XV-ETO"; bad.prendas[1].codigo = bad.prendas[0].codigo; bad.encargos.push({ ...bad.encargos[0], id: "ENC-0002" });
try { CasaDeModas.fromJSON(bad); ok(false, "integridad"); } catch (e) { ok(e.detalles.length >= 3, `integridad detecta ${e.detalles.length} problemas`); e.detalles.forEach(d => console.log("   -", d)); }
// array vacío válido se respeta
const empty = structuredClone(json); empty.citas = []; empty.encargos = []; empty.cotizaciones = [];
empty.citas = [];
ok(CasaDeModas.fromJSON(empty).citas.length === 0, "arreglo vacío válido se conserva");
// transiciones de cita
const cita = casa.citas.find(c => c.estado === "pendiente");
try { cita.cambiarEstado("realizada"); ok(false, "trans"); } catch { ok(true, "pendiente → realizada rechazada"); }
// encargo terminal
const enc = casa.encargos[0]; while (!enc.entregado) enc.avanzar(); try { enc.avanzar(); ok(false,"t"); } catch { ok(enc.progreso === 100, "encargo terminal al 100%"); }

/* ---------- Etapa 3 · consulta del catálogo y favoritos ---------- */
const { ConsultaCatalogo } = await import(`${root}/js/model/consulta-catalogo.js`);
const fresh = CasaDeModas.fromJSON(seeds);
const activas = fresh.prendasActivas();
const opciones = { colecciones: fresh.colecciones, siluetas: [...new Set(activas.map(p => p.silueta))] };
// búsqueda sin acentos ni mayúsculas
ok(new ConsultaCatalogo({ texto: "ESMERALDA" }).aplicar(activas).some(p => p.codigo === "XV-03"), "búsqueda sin distinguir mayúsculas");
ok(new ConsultaCatalogo({ texto: "satin" }).aplicar(activas).every(p => /sat[ií]n/i.test(p.textoBusqueda())), "búsqueda ignora acentos (satin → satín)");
// 3 filtros combinados
const combo = new ConsultaCatalogo({ division: "quinceaneras", disponibilidad: "disponible", precio: "hasta-35" }).aplicar(activas);
ok(combo.length > 0 && combo.every(p => p.division === "quinceaneras" && p.disponibilidad === "disponible" && p.precio < 35000), `3 filtros combinados (${combo.length} resultados)`);
// orden
const asc = new ConsultaCatalogo({ orden: "precio-asc" }).aplicar(activas).map(p => p.precio);
ok(asc.every((v, i) => i === 0 || asc[i - 1] <= v), "orden por precio ascendente");
const desc = new ConsultaCatalogo({ orden: "precio-desc" }).aplicar(activas).map(p => p.precio);
ok(desc.every((v, i) => i === 0 || desc[i - 1] >= v), "orden por precio descendente");
ok(new ConsultaCatalogo().aplicar(activas)[0].destacada, "orden por defecto: destacados primero");
// URL ida y vuelta y valores inválidos
const q = new ConsultaCatalogo({ texto: "tul", division: "novias", coleccion: "COL-NOV-LUM", orden: "nombre", soloFavoritos: true });
ok(JSON.stringify(ConsultaCatalogo.desdeQuery(q.toQuery(), opciones)) === JSON.stringify(q), "consulta ↔ URL ida y vuelta");
const rara = ConsultaCatalogo.desdeQuery({ division: "zzz", coleccion: "COL-XV-ETO", precio: "gratis", orden: "x" }, opciones);
ok(!rara.division && rara.coleccion === "COL-XV-ETO" && !rara.precio && rara.orden === "destacados", "valores desconocidos de la URL se descartan");
ok(!ConsultaCatalogo.desdeQuery({ division: "novias", coleccion: "COL-XV-ETO" }, opciones).coleccion, "colección de otra división se descarta");
// favoritos del perfil activo
try { fresh.alternarFavorito("NOV-01"); ok(false, "fav sin perfil"); } catch { ok(true, "favorito sin perfil rechazado"); }
fresh.seleccionarPerfil("CLI-002");
ok(fresh.alternarFavorito("NOV-01") === true && fresh.alternarFavorito("XV-02") === true && fresh.favoritosActivos.length === 2, "favoritos agregados al perfil activo");
ok(new ConsultaCatalogo({ soloFavoritos: true }).aplicar(activas, { favoritos: fresh.favoritosActivos }).length === 2, "filtro «sólo favoritos»");
ok(fresh.alternarFavorito("NOV-01") === false && !fresh.esFavorita("NOV-01"), "segundo clic quita el favorito");
ok(CasaDeModas.fromJSON(JSON.parse(JSON.stringify(fresh))).cliente("CLI-002").favoritos.join() === "XV-02", "favoritos persisten en la serialización");

/* ---------- Etapa 4 · administración e integridad ---------- */
const adm = CasaDeModas.fromJSON(seeds);
const snap = () => JSON.stringify(adm);
const rechaza = (fn, msg) => { const antes = snap(); try { fn(); ok(false, msg); } catch (e) { ok(snap() === antes, `${msg} (sin cambios parciales) · ${e.message}`); } };
const base = { ...adm.prenda("NOV-01").toJSON() };
// crear, editar y desactivar una prenda
const nuevoCodigo = adm.siguienteCodigoPrenda("novias");
adm.guardarPrenda({ ...base, codigo: nuevoCodigo, nombre: "Prueba Admin", destacada: false });
ok(nuevoCodigo === "NOV-09" && adm.prendaPublica("NOV-09")?.nombre === "Prueba Admin", "crear prenda con código sugerido");
adm.guardarPrenda({ ...adm.prenda("NOV-09").toJSON(), precio: 41000 }, { codigoOriginal: "NOV-09" });
ok(adm.prenda("NOV-09").precio === 41000, "editar prenda");
adm.cambiarActivacionPrenda("NOV-09", false);
ok(!adm.prendaPublica("NOV-09") && adm.prenda("NOV-09"), "desactivar oculta del catálogo público");
// rechazos sin cambios parciales
rechaza(() => adm.guardarPrenda({ ...base, nombre: "Copia" }), "código duplicado rechazado");
rechaza(() => adm.eliminarColeccion("COL-NOV-LUM"), "colección referenciada no se elimina");
rechaza(() => adm.guardarPrenda({ ...base, codigo: "NOV-10", coleccionId: "COL-XV-ETO" }), "colección de otra división rechazada");
rechaza(() => adm.guardarPrenda({ ...base, codigo: "NOV-10", precio: -5 }), "precio inválido rechazado");
rechaza(() => adm.guardarColeccion({ ...adm.coleccion("COL-NOV-LUM").toJSON(), activa: false }, { idOriginal: "COL-NOV-LUM" }), "no desactivar colección con prendas activas");
rechaza(() => adm.eliminarPrenda("NOV-01"), "prenda referenciada por cotización no se elimina");
rechaza(() => adm.eliminarCliente("CLI-001"), "cliente con historial no se elimina");
rechaza(() => adm.guardarCliente({ nombre: "Otra Persona", correo: adm.cliente("CLI-001").correo.toUpperCase(), telefono: "5500000000", pais: "MX" }), "correo repetido (sin distinguir mayúsculas)");
rechaza(() => adm.eliminarCotizacion("COT-0001"), "cotización con encargo no se elimina");
// eliminar prenda libre limpia favoritos
adm.seleccionarPerfil("CLI-003"); adm.alternarFavorito("XV-12");
const libre = adm.referenciasDePrenda("XV-12").length === 0;
if (libre) { adm.eliminarPrenda("XV-12"); ok(!adm.prenda("XV-12") && !adm.cliente("CLI-003").esFavorito("XV-12"), "eliminar prenda libre limpia favoritos"); }
// clientes y contenidos
const cli4 = adm.guardarCliente({ nombre: "Cliente Prueba", correo: "prueba@correo.ejemplo", telefono: "5511111111", pais: "MX" });
ok(cli4.id === "CLI-004", "cliente nuevo con id consecutivo");
adm.eliminarCliente("CLI-004"); ok(!adm.cliente("CLI-004"), "cliente sin historial se elimina");
const art = adm.guardarContenido("articulo", { titulo: "Nota", resumen: "Resumen", cuerpo: "Texto", fecha: "2026-12-01", autor: "Atelier", prendasRelacionadas: ["NOV-02"] });
ok(art.id === "ART-07", "artículo nuevo ART-07");
rechaza(() => adm.guardarContenido("articulo", { titulo: "Mala", resumen: "R", cuerpo: "T", fecha: "2026-12-01", autor: "A", prendasRelacionadas: ["NOV-99"] }), "contenido con prenda inexistente rechazado");
// estados
const enc0 = adm.encargos[0]; const antesEtapas = enc0.etapasCompletadas; adm.avanzarEncargo(enc0.id);
ok(adm.encargos[0].etapasCompletadas === antesEtapas + 1, "avanzar encargo una etapa");
const pend = adm.citas.find(c => c.estado === "pendiente");
rechaza(() => adm.cambiarEstadoCita(pend.id, "realizada"), "cita pendiente no pasa a realizada");
ok(CasaDeModas.fromJSON(JSON.parse(snap())) instanceof CasaDeModas, "estado final sigue siendo válido");

{ // bloque propio: evita choques de nombres
/* ---------- Etapa 5 · configurador y cotizaciones ---------- */
const { Cotizador, requiereMedidas } = await import(`${root}/js/model/tarifario.js`);
const cz = new Cotizador();
const casa5 = CasaDeModas.fromJSON(seeds);
const comps = casa5.complementos;
const xv = { division: "quinceaneras", prendaBase: null, silueta: "Ball gown", tejido: "Satín de seda", color: "Rosa empolvado", detalles: ["COMP-CRISTALES", "COMP-TIARA"], confeccion: "A medida" };
ok(cz.calcular(xv, { complementos: comps }).total === 33800, "ejemplo del enunciado = 33,800");
ok(cz.calcular({ ...xv, detalles: ["COMP-CRISTALES"] }, { complementos: comps }).total === 32000, "sin tiara = 32,000");
const dep = cz.depurarDetalles("novias", ["COMP-GUANTES", "COMP-TIARA", "COMP-CRINOLINA"], comps);
ok(dep.detalles.join() === "COMP-TIARA" && dep.retirados.length === 2, "extras incompatibles se retiran con aviso");
// desde prenda existente
const xv01 = casa5.prenda("XV-01");
const desde = { division: "quinceaneras", prendaBase: "XV-01", silueta: xv01.silueta, tejido: xv01.material, color: xv01.color, detalles: ["COMP-TIARA"], confeccion: "Estándar" };
ok(cz.calcular(desde, { prenda: xv01, complementos: comps }).total === xv01.precio, "prenda base: tejido y detalle incluidos no se cobran");
ok(cz.calcular({ ...desde, detalles: [] }, { prenda: xv01, complementos: comps }).total === xv01.precio, "retirar un incluido no descuenta");
ok(cz.calcular({ ...desde, tejido: "Mikado" }, { prenda: xv01, complementos: comps }).total === xv01.precio + 4000, "tejido nuevo cobra suplemento completo");
// medidas
try { cz.validarParaGuardar({ ...xv, medidas: { busto: -3, cintura: 70, cadera: 95, estatura: 165 } }); ok(false, "medidas"); } catch (e) { ok(/razonable/.test(e.message), "medidas negativas rechazadas"); }
try { cz.validarParaGuardar({ ...xv }); ok(false, "faltan medidas"); } catch { ok(requiereMedidas("A medida"), "a medida exige medidas"); }
// guardar cotización
casa5.seleccionarPerfil("CLI-003");
const medidas = { busto: 88, cintura: 70, cadera: 96, estatura: 168 };
const borrador = { ...xv, detalles: [...xv.detalles, "COMP-VELO-CAT"], medidas };
const cot = casa5.guardarCotizacion(borrador, "CLI-003", new Date("2026-12-06T12:00:00"));
ok(cot.id === "COT-0003" && cot.total === 33800 && !cot.configuracion.detalles.includes("COMP-VELO-CAT"), "cotización guardada con ID, total y sin incompatibles");
borrador.detalles.push("COMP-GUANTES"); borrador.medidas.busto = 100;
ok(casa5.cotizaciones.find(c => c.id === "COT-0003").configuracion.medidas.busto === 88, "la cotización guarda una copia independiente");
try { casa5.guardarCotizacion(xv, "CLI-003"); ok(false, "sin medidas"); } catch { ok(casa5.cotizaciones.length === 3, "no se guarda sin medidas válidas (sin cambios)"); }
ok(CasaDeModas.fromJSON(JSON.parse(JSON.stringify(casa5))).cotizaciones.length === 3, "cotización persiste en la serialización");
}

// ---------- Etapa 6 · Revista ----------
{
const { ConsultaEditorial, categoriaDe } = await import(`${root}/js/model/consulta-editorial.js`);
const { Evento } = await import(`${root}/js/model/editorial.js`);
const casa6 = CasaDeModas.fromJSON(seeds);
const hoy = "2026-12-06";
const todos = casa6.contenidos();
ok(new ConsultaEditorial().aplicar(todos, { hoy }).length === 16, "la revista lista los 16 registros");
ok(new Set(todos.map(c => categoriaDe(c).id)).size === 3, "tres categorías distinguibles");
const eventos = casa6.contenidos(Evento);
ok(eventos.filter(e => e.esFuturo(hoy)).length === 2 && eventos.filter(e => !e.esFuturo(hoy)).length === 2, "2 eventos próximos y 2 realizados");
const prox = ConsultaEditorial.desdeQuery({ momento: "proximos" });
const lista = prox.aplicar(todos, { hoy });
ok(prox.categoria === "runway" && lista.map(e => e.id).join() === "EVT-03,EVT-04", "próximos: sólo eventos futuros, del más cercano");
ok(ConsultaEditorial.desdeQuery({ momento: "realizados" }).aplicar(todos, { hoy }).map(e => e.id).join() === "EVT-02,EVT-01", "realizados: del más reciente");
ok(ConsultaEditorial.desdeQuery({ categoria: "journal", momento: "proximos" }).momento === "", "momento se ignora fuera de Runway");
ok(ConsultaEditorial.desdeQuery({ categoria: "xx", q: "seda" }).categoria === "" , "categoría inválida se descarta");
ok(ConsultaEditorial.desdeQuery({ q: "SEDA" }).aplicar(todos, { hoy }).some(c => c.id === "ART-04"), "búsqueda sin mayúsculas ni acentos");
ok(ConsultaEditorial.desdeQuery({ q: "polanco" }).aplicar(todos, { hoy }).every(c => c instanceof Evento), "busca también en el lugar del evento");
ok(new ConsultaEditorial({ categoria: "runway", momento: "proximos", texto: "show" }).toHash() === "#/editorial?categoria=runway&momento=proximos&q=show", "la consulta vive en la URL");
ok(casa6.contenidosDePrenda("NOV-06").map(c => c.id).sort().join() === "ART-06,TEC-01", "contenidos que mencionan una prenda");
ok(casa6.eventosDeColeccion("COL-XV-ETO")[0]?.id === "EVT-03", "eventos de una colección");
// un contenido nuevo aparece en la revista sin tocar la vista
casa6.guardarContenido("evento", { titulo: "Cóctel de invierno", resumen: "Brindis de fin de año en el atelier.", fecha: "2027-01-15", lugar: "Atelier Polanco", coleccionId: "" });
ok(ConsultaEditorial.desdeQuery({ momento: "proximos" }).aplicar(casa6.contenidos(), { hoy })[0].titulo === "Cóctel de invierno", "un evento nuevo se ordena como el próximo");
}

// ---------- Etapa 7 · APIs y errores ----------
{
const { TablaDeTasas, monedaParaPais } = await import(`${root}/js/model/divisas.js`);
const { normalizarPaisesBancoMundial, normalizarPaisesRespaldo } = await import(`${root}/js/model/paises.js`);
const frank = { amount: 1, base: "MXN", date: "2026-12-04", rates: { USD: 0.050496, EUR: 0.046751, JPY: 7.8312 } };
const tabla = TablaDeTasas.desdeFrankfurter(frank);
const usd = tabla.convertir(33800, "USD");
ok(usd.monto === 1706.76 && usd.tasa === 0.050496 && usd.fecha === "2026-12-04", "33,800 MXN → 1,706.76 USD con tasa y fecha");
ok(tabla.convertir(33800, "JPY").monto === 264695, "JPY sin decimales");
ok(tabla.convertir(1000, "CAD") === null, "moneda sin tasa: no se inventa");
for (const [caso, json] of [["base distinta", { ...frank, base: "EUR" }], ["sin fecha", { ...frank, date: "ayer" }], ["tasa negativa", { ...frank, rates: { USD: -1 } }], ["sin tasas", { ...frank, rates: {} }], ["no objeto", "hola"]]) {
  try { TablaDeTasas.desdeFrankfurter(json); ok(false, `rechaza ${caso}`); } catch { ok(true, `tasas: rechaza ${caso}`); }
}
ok(JSON.stringify(TablaDeTasas.fromJSON(tabla.toJSON())) === JSON.stringify(tabla), "tabla de tasas: ida y vuelta (caché)");
ok(monedaParaPais("ES") === "EUR" && monedaParaPais("US") === "USD" && monedaParaPais("GT") === null, "moneda sugerida por país");
const wb = JSON.parse(readFileSync(`${root}/tests/fixtures/banco-mundial-paises.json`, "utf8"));
const paises = normalizarPaisesBancoMundial(wb);
ok(paises.length > 200 && !paises.some(p => p.nombre === "Mundo") && paises.some(p => p.codigo === "MX" && p.nombre === "México"), `Banco Mundial: ${paises.length} países, sin agregados`);
ok(paises.every((p, i) => i === 0 || p.nombre.localeCompare(paises[i - 1].nombre, "es") >= 0), "países ordenados alfabéticamente");
try { normalizarPaisesBancoMundial([{ message: [{ value: "Invalid format" }] }]); ok(false, "wb error"); } catch (e) { ok(/Invalid format/.test(e.message), "error del servicio de países se identifica"); }
ok(normalizarPaisesRespaldo(read("paises-respaldo")).length === 30, "lista local de respaldo: 30 países");

// Cliente HTTP con fetch simulado
globalThis.localStorage = { d: {}, getItem(k) { return this.d[k] ?? null; }, setItem(k, v) { this.d[k] = String(v); }, removeItem(k) { delete this.d[k]; } };
globalThis.window = globalThis;
const { obtenerJSON, simularFallo } = await import(`${root}/js/services/http.js`);
const respuesta = (status, cuerpo, tipo = "application/json") => ({ ok: status >= 200 && status < 300, status, headers: { get: () => tipo }, json: async () => (typeof cuerpo === "string" ? JSON.parse(cuerpo) : cuerpo) });
let llamadas = 0;
globalThis.fetch = async () => { llamadas++; return llamadas < 2 ? respuesta(503, {}) : respuesta(200, frank); };
const t = await obtenerJSON("x", { servicio: "t", validar: TablaDeTasas.desdeFrankfurter, reintentos: 2 });
ok(llamadas === 2 && t.fecha === "2026-12-04", "reintenta tras un 503 y valida la respuesta");
llamadas = 0; globalThis.fetch = async () => { llamadas++; return respuesta(404, {}); };
try { await obtenerJSON("x", { servicio: "t" }); ok(false, "404"); } catch (e) { ok(e.tipo === "http" && e.estado === 404 && llamadas === 1, "un 404 no se reintenta"); }
globalThis.fetch = async () => respuesta(200, "{dañado");
try { await obtenerJSON("x", { servicio: "t", reintentos: 0 }); ok(false, "json"); } catch (e) { ok(e.tipo === "formato", "JSON dañado → error de formato"); }
globalThis.fetch = async () => respuesta(200, { base: "USD" });
try { await obtenerJSON("x", { servicio: "t", validar: TablaDeTasas.desdeFrankfurter }); ok(false, "estructura"); } catch (e) { ok(e.tipo === "formato", "estructura inesperada → error de formato"); }
globalThis.fetch = (url, { signal }) => new Promise((_, reject) => signal.addEventListener("abort", () => reject(new DOMException("abort", "AbortError"))));
try { await obtenerJSON("x", { servicio: "t", timeout: 50, reintentos: 0 }); ok(false, "timeout"); } catch (e) { ok(e.tipo === "tiempo", "tiempo límite → error de tiempo"); }
simularFallo("t", true);
try { await obtenerJSON("x", { servicio: "t" }); ok(false, "sim"); } catch (e) { ok(e.tipo === "simulado", "simulación de servicio no disponible"); }
simularFallo("t", false);
}

// ---------- Etapa 8 · Perfiles, citas, encargos y respaldos ----------
{
const { horasDelDia, horariosDeFecha, validarHorario } = await import(`${root}/js/model/agenda.js`);
const casa8 = CasaDeModas.fromJSON(structuredClone(seeds));
const ahora = new Date("2026-12-06T12:00:00"); // domingo
ok(horasDelDia().join() === "10:00,11:00,12:00,13:00,14:00,15:00,16:00,17:00", "horario: 8 citas de 60 min (10–18 h)");
const rechaza = (fn, patron, nombre) => { try { fn(); ok(false, nombre); } catch (e) { ok(patron.test(e.message), `${nombre}: ${e.message}`); } };
rechaza(() => validarHorario("2026-12-13", "11:00", ahora), /domingo/, "domingo rechazado");
rechaza(() => validarHorario("2026-12-07", "18:00", ahora), /horario de atención/, "18:00 fuera de horario");
rechaza(() => validarHorario("2026-12-07", "10:30", ahora), /horario de atención/, "10:30 no es un intervalo");
rechaza(() => validarHorario("2026-12-05", "11:00", ahora), /pasadas/, "fecha pasada");
const base = { clienteId: "CLI-001", servicio: "Consulta de diseño", division: "novias", fecha: "2026-12-15", hora: "11:00" };
const cita = casa8.registrarCita(base, ahora);
ok(cita.id === "CIT-0004" && cita.estado === "pendiente" && cita.historial.length === 1, "cita registrada: CIT-0004 pendiente");
rechaza(() => casa8.registrarCita({ ...base, clienteId: "CLI-003" }, ahora), /ocupado/, "dos citas activas en el mismo horario");
rechaza(() => casa8.registrarCita({ ...base, hora: "15:00" }, ahora), /Ya tienes una cita/, "misma clienta, mismo día");
rechaza(() => casa8.registrarCita({ ...base, clienteId: "CLI-999" }, ahora), /perfil/, "cliente inexistente");
rechaza(() => casa8.registrarCita({ ...base, fecha: "2026-12-16", servicio: "Masaje" }, ahora), /servicio/, "servicio inválido");
rechaza(() => casa8.registrarCita({ ...base, fecha: "2026-12-16", referencia: { tipo: "cotizacion", id: "COT-0001" } }, ahora), /no pertenece/, "cotización de otro perfil");
ok(casa8.citas.length === 4, "los rechazos no dejan cambios");
ok(horariosDeFecha("2026-12-15", casa8.citas, ahora).find(h => h.hora === "11:00").motivo === "ocupado", "el horario aparece ocupado");
rechaza(() => casa8.cancelarCitaDeCliente("CIT-0004", "CLI-002", ahora), /no pertenece/, "no se cancela la cita de otro perfil");
casa8.cancelarCitaDeCliente("CIT-0004", "CLI-001", ahora);
ok(casa8.cita?.("CIT-0004")?.estado ?? casa8.citas.find(c => c.id === "CIT-0004").estado === "cancelada", "cancelar cita propia");
ok(horariosDeFecha("2026-12-15", casa8.citas, ahora).find(h => h.hora === "11:00").disponible, "cancelar libera el horario");
ok(casa8.registrarCita({ ...base, clienteId: "CLI-003" }, ahora).id === "CIT-0005", "otro perfil toma el horario liberado");
const cancelada = casa8.citas.find(c => c.id === "CIT-0004");
ok(cancelada.historial.map(h => h.estado).join() === "pendiente,cancelada", "historial conservado");
// acciones según el momento
const pend = casa8.citas.find(c => c.id === "CIT-0002"); // 15 dic 10:00
ok(pend.accionesDisponibles(ahora).join() === "confirmada,cancelada", "pendiente futura: confirmar o cancelar");
ok(pend.accionesDisponibles(new Date("2026-12-15T11:00:00")).join() === "cancelada", "pendiente vencida: no se confirma");
const conf = casa8.citas.find(c => c.id === "CIT-0003"); // 18 dic 13:00
ok(conf.accionesDisponibles(ahora).join() === "cancelada", "confirmada futura: no se marca realizada");
ok(conf.accionesDisponibles(new Date("2026-12-18T14:00:00")).join() === "cancelada,realizada", "confirmada iniciada: realizada");
// perfil nuevo + cita, todo o nada
const antes = casa8.clientes.length;
rechaza(() => casa8.registrarCitaConPerfilNuevo({ nombre: "Ana Prueba", correo: "ana@correo.ejemplo", telefono: "5500000000", pais: "MX" }, { ...base, fecha: "2026-12-13" }, ahora), /domingo/, "perfil nuevo con cita inválida");
ok(casa8.clientes.length === antes, "no se crea el perfil si la cita falla");
const { cliente: nueva, cita: suya } = casa8.registrarCitaConPerfilNuevo({ nombre: "Ana Prueba", correo: "Ana@Correo.ejemplo", telefono: "5500000000", pais: "ES" }, { ...base, fecha: "2026-12-16" }, ahora);
ok(nueva.id === "CLI-004" && casa8.perfilActivo.id === "CLI-004" && suya.clienteId === "CLI-004", "perfil nuevo activo con su cita");
rechaza(() => casa8.guardarCliente({ nombre: "Otra", correo: "ANA@correo.ejemplo", telefono: "1", pais: "MX" }), /ya pertenece/, "correo único sin distinguir mayúsculas");
ok(casa8.citasDe("CLI-004").length === 1 && casa8.citasDe("CLI-001").every(c => c.clienteId === "CLI-001"), "cada perfil ve sólo sus citas");
// encargos
rechaza(() => casa8.crearEncargo("COT-0001", ahora), /ya tiene el encargo/, "máximo un encargo por cotización");
const enc = casa8.crearEncargo("COT-0002", ahora);
ok(enc.id === "ENC-0002" && enc.progreso === 0 && enc.fechaEstimada === "2027-01-31", "encargo desde cotización: estándar = 8 semanas");
rechaza(() => casa8.eliminarCotizacion("COT-0002"), /encargo/, "no se elimina una cotización con encargo");
for (let i = 0; i < 8; i++) casa8.avanzarEncargo("ENC-0002", ahora);
ok(casa8.encargos.find(e => e.id === "ENC-0002").progreso === 100 && enc.historial.length === 8, "8 etapas completadas → 100 %");
rechaza(() => casa8.avanzarEncargo("ENC-0002", ahora), /entregado/, "la entrega es terminal");
// persistencia y respaldo
const json8 = JSON.parse(JSON.stringify(casa8));
const casa8b = CasaDeModas.fromJSON(json8);
ok(casa8b.perfilActivo.id === "CLI-004" && casa8b.citas.length === 6 && casa8b.encargos.length === 2, "perfil activo, citas y encargos persisten");
const roto = structuredClone(json8); roto.citas.push({ ...roto.citas[4], id: "CIT-0099", clienteId: "CLI-777" });
try { CasaDeModas.fromJSON(roto); ok(false, "respaldo roto"); } catch (e) { ok(/inexistente/.test(e.message + (e.detalles ?? []).join()), "respaldo con cita huérfana rechazado"); }
}

// ---------- Etapa 9 · Innovación: asesor de estilo ----------
{
const { recomendar, familiaDeColor, PESOS } = await import(`${root}/js/model/asesor.js`);
const casa9 = CasaDeModas.fromJSON(structuredClone(seeds));
const prendas = casa9.prendasActivas();
const hoy = "2026-12-06";
ok(Object.values(PESOS).reduce((a, b) => a + b, 0) === 100, "los pesos suman 100");
ok(familiaDeColor("Rosa empolvado") === "rosas" && familiaDeColor("Rojo rubí") === "intensos" && familiaDeColor("Marfil") === "blancos", "familias de color desde nombres libres");
// caso normal
const normal = recomendar(prendas, { evento: "xv", presupuesto: 40000, fechaEvento: "2027-06-12", siluetas: ["Ball gown"], colores: ["rosas"] }, { hoy });
ok(normal.recomendaciones.length === 3 && normal.recomendaciones.every(r => r.prenda.division === "quinceaneras" && r.prenda.precio <= 40000 && !r.alternativa), "caso normal: 3 XV dentro del presupuesto");
const cinco = recomendar(prendas, { evento: "boda", presupuesto: 40000 }, { hoy, limite: 5 });
ok(cinco.recomendaciones.length === 5 && new Set(cinco.recomendaciones.map(r => r.prenda.codigo)).size === 5, "límite 5: cinco diseños distintos");
ok(normal.recomendaciones[0].prenda.codigo === "XV-01" && normal.recomendaciones[0].puntos >= normal.recomendaciones[1].puntos, "ordenadas por coincidencia (XV-01 primero)");
ok(normal.recomendaciones[0].motivos.some(m => /Silueta Ball gown/.test(m)) && normal.recomendaciones[0].motivos.some(m => /presupuesto/.test(m)), "cada recomendación explica sus motivos");
ok(normal.plan.tipo === "a-tiempo" && normal.plan.fechaLimite === "2027-03-20", "plan: cita antes del 20 mar 2027 (12 semanas por un bajo pedido)");
ok(recomendar(prendas, { evento: "xv", presupuesto: 40000 }, { hoy }).recomendaciones.every(r => r.prenda.disponibilidad !== "agotado"), "nunca recomienda agotados");
// favoritos influyen
const sinFav = recomendar(prendas, { evento: "gala", presupuesto: 100000 }, { hoy }).recomendaciones.map(r => r.prenda.codigo);
const fav = casa9.prenda("GAL-05");
const conFav = recomendar(prendas, { evento: "gala", presupuesto: 100000 }, { hoy, favoritas: [fav] });
ok(conFav.recomendaciones[0].motivos.some(m => /favorit/.test(m)) && JSON.stringify(conFav.recomendaciones.map(r => r.prenda.codigo)) !== JSON.stringify(sinFav), "los favoritos cambian el orden y se explican");
// casos límite
const caro = recomendar(prendas, { evento: "boda", presupuesto: 20000 }, { hoy });
ok(caro.relajado.includes("presupuesto") && caro.recomendaciones.every(r => r.alternativa) && caro.recomendaciones[0].prenda.precio === Math.min(...prendas.filter(p => p.division === "novias" && p.disponibilidad !== "agotado").map(p => p.precio)), "presupuesto bajo: alternativas más cercanas, señaladas");
const pronto = recomendar(prendas, { evento: "gala", presupuesto: 100000, fechaEvento: "2026-12-20" }, { hoy });
ok(pronto.recomendaciones.length === 0 && pronto.plan.tipo === "imposible" && pronto.descartadasPorTiempo > 0, "evento en 2 semanas: nada llega a tiempo y lo dice");
const justo = recomendar(prendas, { evento: "boda", presupuesto: 100000, fechaEvento: "2027-01-10" }, { hoy });
ok(justo.recomendaciones.length > 0 && justo.recomendaciones.every(r => r.prenda.disponibilidad === "disponible"), "evento en 5 semanas: sólo disponibles (bajo pedido no llega)");
for (const [caso, datos] of [["sin evento", { presupuesto: 1000 }], ["presupuesto 0", { evento: "xv", presupuesto: 0 }], ["fecha pasada", { evento: "xv", presupuesto: 30000, fechaEvento: "2026-01-01" }], ["presupuesto texto", { evento: "xv", presupuesto: "mucho" }]]) {
  try { recomendar(prendas, datos, { hoy }); ok(false, caso); } catch { ok(true, `asesor rechaza ${caso}`); }
}
ok(recomendar([], { evento: "xv", presupuesto: 30000 }, { hoy }).recomendaciones.length === 0, "catálogo vacío: sin errores");
}

// ---------- Mi cuenta · sesión simulada (correo + código, sin contraseñas) ----------
{
const casaS = CasaDeModas.fromJSON(structuredClone(seeds));
ok(casaS.clientePorCorreo("  VALERIA.ORTIZ@correo.ejemplo ")?.id === "CLI-001" && casaS.clientePorCorreo("nadie@correo.ejemplo") === null, "cuenta por correo sin distinguir mayúsculas");
casaS.seleccionarPerfil("CLI-002"); casaS.cerrarSesion();
ok(casaS.perfilActivo === null && casaS.favoritosActivos.length === 0, "cerrar sesión deja sin perfil activo");
const nueva = casaS.crearCuenta({ nombre: "Lucía Nueva", correo: "Lucia@Correo.Ejemplo", telefono: "+52 55 1111 2222", pais: "MX" });
ok(casaS.perfilActivo?.id === nueva.id && nueva.correo === "lucia@correo.ejemplo", "crear cuenta inicia la sesión");
const antes = casaS.clientes.length;
try { casaS.crearCuenta({ nombre: "Otra", correo: "valeria.ortiz@correo.ejemplo", telefono: "+52 55 1111 3333", pais: "MX" }); ok(false, "correo repetido"); }
catch { ok(casaS.clientes.length === antes && casaS.perfilActivo?.id === nueva.id, "cuenta con correo repetido rechazada sin cambios"); }
const tras = CasaDeModas.fromJSON(JSON.parse(JSON.stringify(casaS)));
ok(tras.perfilActivo?.id === nueva.id, "la sesión persiste al recargar");
}

// ---------- Ajustes 189 · modelo 3D del vestido (geometría pura, sin WebGL) ----------
{
const v3d = await import(`${root}/js/model/vestido-3d.js`);
const base = { silueta: "Ball gown", tejido: "Satín de seda", color: "Marfil", detalles: [], medidas: {} };
const sinNaN = (escena) => escena.piezas.every(({ malla }) => [malla.posiciones, malla.normales, malla.uvs, malla.sombras].every((a) => a.every(Number.isFinite)) && malla.vertices < 65536 && Math.max(...malla.indices) < malla.vertices);
let todas = true;
for (const silueta of ["Princesa", "Ball gown", "Línea A", "Sirena", "Columna", "Imperio"]) for (const tejido of ["Satín de seda", "Tul de seda", "Encaje Chantilly", "Terciopelo"]) todas &&= sinNaN(v3d.construirVestido({ ...base, silueta, tejido }));
ok(todas, "3D: las 24 combinaciones de silueta y tela generan mallas válidas (sin NaN, índices de 16 bits)");
const cuerpo = v3d.cuerpoDe({});
const bajo = (s) => v3d.radioFalda(cuerpo, v3d.SILUETAS_3D[s], 2);
const rodilla = (s) => v3d.radioFalda(cuerpo, v3d.SILUETAS_3D[s], cuerpo.H * 0.29);
ok(bajo("Ball gown") > bajo("Princesa") && bajo("Princesa") > bajo("Línea A") && bajo("Línea A") > bajo("Columna"), "3D: el vuelo del bajo sigue Ball gown > Princesa > Línea A > Columna");
ok(rodilla("Sirena") < rodilla("Línea A") && bajo("Sirena") > rodilla("Sirena") * 2, "3D: la sirena se ciñe en la rodilla y se abre abajo");
ok(v3d.cuerpoDe({ cadera: 120 }).radio.cadera > v3d.cuerpoDe({ cadera: 90 }).radio.cadera && v3d.cuerpoDe({ estatura: 185 }).H > v3d.cuerpoDe({ estatura: 155 }).H, "3D: la cadera y la estatura cambian el cuerpo");
ok(v3d.cuerpoDe({ busto: "x", cintura: -5 }).radio.busto === v3d.cuerpoDe({}).radio.busto, "3D: medidas inválidas usan las de base");
const ids = (b) => v3d.construirVestido({ ...base, ...b }).piezas.map((p) => p.id);
ok(ids({}).includes("falda") && !ids({}).includes("capa1"), "3D: tela opaca = una falda");
ok(["forro", "capa1", "capa2"].every((id) => ids({ tejido: "Tul de seda" }).includes(id)), "3D: el tul se arma en capas sobre un forro");
const conDetalles = ids({ detalles: ["COMP-VELO-CAT", "COMP-CINTURON", "COMP-CAPA"] });
ok(["velo", "cinturon", "capa"].every((id) => conDetalles.includes(id)) && ids({ detalles: ["COMP-TIARA"] }).includes("tiara"), "3D: velo, cinturón y capa se ven; la tiara también (Ajustes 192: el maniquí ya tiene cabeza)");
ok(v3d.construirVestido({ ...base, detalles: ["COMP-VELO-CAT"] }).ancho > v3d.construirVestido(base).ancho, "3D: el velo catedral ensancha la escena (el pedestal crece)");
ok(v3d.TELAS_3D.Terciopelo.terciopelo > 0 && v3d.TELAS_3D["Encaje Chantilly"].patron === 1 && v3d.telaDe("Encaje de Alençon") === "Encaje Chantilly" && v3d.telaDe("Tela inventada") === "Satín de seda", "3D: cada tejido tiene su material (y uno desconocido cae a satén opaco)");
ok(v3d.siluetaDe("Inexistente") === "Línea A" && v3d.siluetaDe("Vestido sirena") === "Sirena", "3D: silueta desconocida cae a Línea A");
const [r, g, b] = v3d.colorLineal("#C6A75E");
ok(r > g && g > b && r < 1 && b > 0, "3D: color hex a lineal");
}

// ---------- Ajustes 190 · texturas de tela generadas (sin imágenes) ----------
{
const { generarTextura, TEXTURAS_TELA } = await import(`${root}/js/model/texturas-tela.js`);
const nombres = Object.keys(TEXTURAS_TELA);
let validas = true, sinCostura = true;
for (const nombre of nombres) {
  const { lado, datos } = generarTextura(nombre);
  validas &&= (lado & (lado - 1)) === 0 && datos.length === lado * lado * 4;
  // costura: el salto entre la última y la primera columna no es mayor que el de dos columnas vecinas cualquiera
  const b = (x, y) => datos[(y * lado + x) * 4 + 2];
  let borde = 0, mayor = 0;
  for (let y = 0; y < lado; y += 1) borde += Math.abs(b(lado - 1, y) - b(0, y));
  for (let x = 0; x < lado - 1; x += 1) { let s = 0; for (let y = 0; y < lado; y += 1) s += Math.abs(b(x + 1, y) - b(x, y)); mayor = Math.max(mayor, s); }
  sinCostura &&= borde <= mayor + 1;
}
ok(validas, "texturas: las 9 son RGBA de lado potencia de 2 (para mipmaps)");
ok(sinCostura, "texturas: se repiten sin costura visible");
const a = generarTextura("encaje"), b2 = generarTextura("encaje");
ok(a.datos.every((v, i) => v === b2.datos[i]), "texturas: son deterministas (misma semilla, mismo dibujo)");
const alfa = (t) => { let s = 0; for (let i = 3; i < t.datos.length; i += 4) s += t.datos[i]; return s / (t.datos.length / 4) / 255; };
const huecos = (t) => { let h = 0; for (let i = 3; i < t.datos.length; i += 4) h += t.datos[i] === 0; return h / (t.datos.length / 4); };
ok(alfa(a) > 0.15 && alfa(a) < 0.6 && huecos(a) > 0.2, "texturas: el encaje tiene motivo, red y huecos calados");
ok(alfa(generarTextura("saten")) === 1, "texturas: el satén es opaco");
let lanza = false; try { generarTextura("papel"); } catch { lanza = true; }
ok(lanza, "texturas: un tipo desconocido se rechaza");
const v3d = await import(`${root}/js/model/vestido-3d.js`);
const piezas = v3d.construirVestido({ silueta: "Línea A", tejido: "Encaje Chantilly", color: "Negro", detalles: ["COMP-VELO-CAT"] }).piezas;
const por = Object.fromEntries(piezas.map((p) => [p.id, p.material]));
ok(por.capa1.textura === "encaje" && por.forro.textura === "saten" && por.velo.textura === "tul" && Object.values(v3d.TELAS_3D).every((t) => TEXTURAS_TELA[t.textura]), "texturas: cada tela y pieza apunta a una textura existente");
ok(por.forro.color[0] > por.capa1.color[0] + 0.1, "texturas: el encaje oscuro va sobre forro ilusión más claro");
}

// ---------- Ajustes 191 · figurín SVG detallado (geometría pura) ----------
{
const { figurin, curva } = await import(`${root}/js/model/figurin.js`);
const todos = ["Princesa", "Ball gown", "Línea A", "Sirena", "Columna", "Imperio"].map((silueta) => figurin({ silueta, tejido: "Satín de seda", color: "Marfil", detalles: ["COMP-VELO-CAT", "COMP-CAPA", "COMP-CINTURON", "COMP-TIARA", "COMP-GUANTES", "COMP-CRISTALES"] }));
ok(todos.every((g) => !/NaN|undefined|Infinity/.test(JSON.stringify(g))), "figurín: las 6 siluetas con todos los detalles dan trazos válidos");
const por = Object.fromEntries(todos.map((g) => [g.silueta, g]));
ok(por["Ball gown"].falda.radioBajo > por["Princesa"].falda.radioBajo && por["Princesa"].falda.radioBajo > por["Línea A"].falda.radioBajo && por["Línea A"].falda.radioBajo > por["Columna"].falda.radioBajo, "figurín: el vuelo del bajo sigue la silueta (igual que el 3D)");
ok(por["Ball gown"].ancho > 300 && por["Columna"].ancho === 300, "figurín: el lienzo se ensancha para que quepa la falda");
const base = figurin({ silueta: "Línea A" }), alta = figurin({ silueta: "Línea A", medidas: { estatura: 190 } });
ok(base.escala > alta.escala, "figurín: la estatura cambia la proporción");
const sinDetalles = figurin({ silueta: "Línea A" });
ok(sinDetalles.velo === null && sinDetalles.cinturon === null && sinDetalles.tiara === null && sinDetalles.brazos.every((b) => b.guante === null), "figurín: sin detalles no dibuja velo, cinturón, tiara ni guantes");
ok(todos.every((g) => g.velo && g.cinturon && g.tiara && g.capa && g.brazos.every((b) => b.guante)), "figurín: cada detalle elegido aparece");
ok(JSON.stringify(figurin({ silueta: "Sirena", tejido: "Mikado" })) === JSON.stringify(figurin({ silueta: "Sirena", tejido: "Mikado" })), "figurín: es determinista (mismo diseño, mismo dibujo)");
ok(curva([[0, 0], [10, 0], [10, 10]]).startsWith("M0 0 C") && curva([[0, 0], [1, 1]], { seguir: true }).startsWith("L0 0"), "figurín: curvas suaves para SVG");
}

// ---------- Ajustes 192 · referencias: maniquí de cuerpo entero, escotes, mangas, volantes y plumas ----------
{
const v3d = await import(`${root}/js/model/vestido-3d.js`);
const { generarTextura } = await import(`${root}/js/model/texturas-tela.js`);
const { figurin } = await import(`${root}/js/model/figurin.js`);
const esc = (b) => v3d.construirVestido({ silueta: "Línea A", tejido: "Satín de seda", color: "Marfil", detalles: [], medidas: {}, ...b });
const ids = (b) => esc(b).piezas.map((p) => p.id);
const base = esc({});
ok(["maniqui", "cabeza", "brazos", "piernas", "plataforma"].every((id) => ids({}).includes(id)) && !ids({}).some((id) => ["poste", "pedestal", "cuello"].includes(id)) && base.alto === base.cuerpo.H, "3D 192: maniquí de cuerpo entero (cabeza, brazos, piernas) sobre placa, sin poste ni pedestal");
ok(base.piezas.filter((p) => ["maniqui", "cabeza", "brazos", "piernas"].includes(p.id)).every((p) => p.material.tipo === "laca") && base.piezas.find((p) => p.id === "plataforma").material.tipo === "cristal", "3D 192: maniquí lacado y placa de cristal");
const c = v3d.cuerpoDe({});
ok(v3d.escote(c, 0, "barco") > v3d.escote(c, 0, "corazon") && v3d.escote(c, 0, "vHondo") < v3d.escote(c, 0, "v") && v3d.escote(c, v3d.TIRANTES[0], "v") > v3d.escote(c, 0, "v") + 5, "3D 192: escote barco alto, V con pico en los tirantes, la del imperio más honda");
ok(ids({ silueta: "Línea A" }).includes("tirantes") && ids({ silueta: "Imperio" }).includes("tirantes") && !ids({ silueta: "Columna" }).includes("tirantes") && !ids({ silueta: "Sirena" }).includes("tirantes"), "3D 192: tirantes sólo en los escotes en V");
ok(ids({ silueta: "Princesa" }).includes("mangas") && ids({ silueta: "Ball gown" }).includes("mangas") && !ids({ silueta: "Columna" }).includes("mangas"), "3D 192: mangas casquillo en princesa y ball gown");
const bg = v3d.SILUETAS_3D["Ball gown"];
ok(v3d.picoTalle(c, bg, 0) > 5 && v3d.picoTalle(c, bg, Math.PI) === 0 && v3d.picoTalle(c, v3d.SILUETAS_3D.Columna, 0) === 0, "3D 192: talle en pico (basque) sólo al frente del ball gown");
ok(ids({ silueta: "Sirena" }).includes("volante1") && ids({ silueta: "Ball gown", tejido: "Tul de seda" }).includes("volante2") && !ids({ silueta: "Ball gown" }).includes("volante1"), "3D 192: olanes en la sirena; gradas en el ball gown sólo con tela vaporosa");
const brazo = v3d.brazoDe(c, bg, { transparente: true });
let libre = true;
for (let v = 0.5; v <= 1; v += 0.05) { const { p } = brazo(v); if (p[1] < c.alto.cintura) libre &&= p[0] > v3d.radioFalda(c, bg, p[1]); }
ok(libre && brazo(1).p[0] > v3d.brazoDe(c, v3d.SILUETAS_3D.Columna)(1).p[0] + 10, "3D 192: los brazos se abren lo justo para no atravesar la falda");
ok(ids({ detalles: ["COMP-TIARA", "COMP-GUANTES"] }).includes("tiara") && ids({ detalles: ["COMP-GUANTES"] }).includes("guantes"), "3D 192: tiara y guantes de ópera en el maniquí");
const plumas = generarTextura("plumas");
let pluma = 0, red = 0;
for (let i = 3; i < plumas.datos.length; i += 4) { pluma += plumas.datos[i] > 175; red += plumas.datos[i] > 100 && plumas.datos[i] < 175; }
ok(v3d.telaDe("Plumas y tul de seda") === "Plumas y tul" && v3d.TELAS_3D["Plumas y tul"].patron === 4 && pluma > 0.15 * (plumas.lado ** 2) && red > 0, "3D 192: plumas y tul con su textura (plumas sobre la red)");
let validas = true;
for (const silueta of Object.keys(v3d.SILUETAS_3D)) for (const tejido of ["Plumas y tul", "Encaje Chantilly", "Mikado"]) {
  const e = v3d.construirVestido({ silueta, tejido, detalles: ["COMP-TIARA", "COMP-GUANTES", "COMP-VELO-CAT", "COMP-CAPA"] });
  validas &&= e.piezas.every(({ malla }) => malla.posiciones.every(Number.isFinite) && malla.normales.every(Number.isFinite) && malla.vertices < 65536);
}
ok(validas, "3D 192: todas las siluetas con plumas, encaje y mikado (con detalles) dan mallas válidas");
const fig = (silueta, tejido = "Satín de seda") => figurin({ silueta, tejido });
ok(fig("Línea A").cara.length === 0 && fig("Línea A").labios === null && fig("Línea A").mono.length > 0, "figurín 192: sin rostro y con chongo, como la lámina");
ok(fig("Línea A").tirantes && fig("Imperio").tirantes && !fig("Sirena").tirantes && fig("Princesa").mangas && !fig("Columna").mangas, "figurín 192: tirantes y mangas según la silueta");
ok(fig("Sirena").falda.gradas.length === 2 && fig("Ball gown", "Tul de seda").falda.gradas.length === 2 && fig("Ball gown").falda.gradas.length === 0 && fig("Imperio").falda.frunces.length > 10, "figurín 192: olanes, gradas de tul y frunces del imperio");
}
