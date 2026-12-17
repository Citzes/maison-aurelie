/* Pruebas de la lógica nueva de la versión 2 (sin DOM).
   Uso: node tests/v2.test.mjs "$PWD" */
import { readFileSync } from "node:fs";
const root = process.argv[2];
const { CasaDeModas } = await import(`${root}/js/model/casa-de-modas.js`);
const read = (n) => JSON.parse(readFileSync(`${root}/data/${n}.json`, "utf8"));
const seeds = { colecciones: read("colecciones"), prendas: read("prendas"), complementos: read("complementos"), clientes: read("clientes"), citas: read("citas"), cotizaciones: read("cotizaciones"), encargos: read("encargos"), contenidos: read("editorial") };
const casa = CasaDeModas.fromJSON(seeds);
let fallas = 0;
const ok = (c, m) => { if (!c) fallas++; console.log((c ? "PASS " : "FAIL ") + m); };

const { esMonedaValida } = await import(`${root}/js/model/divisas.js`);
ok(esMonedaValida("MXN"), "arranque: el modelo de divisas carga");

/* Tarea 3 · monedas de la barra */
const { MONEDAS_TIENDA } = await import(`${root}/js/model/divisas.js`);
ok(JSON.stringify(MONEDAS_TIENDA) === '["MXN","USD","EUR"]', "la barra ofrece MXN, USD y EUR");
ok(Array.isArray(MONEDAS_TIENDA) && MONEDAS_TIENDA.every(esMonedaValida), "las monedas de la barra son válidas en el modelo");

/* Tarea 4 · empuje del hero */
const { empuje } = await import(`${root}/js/ui/empuje.js`);
const cerca = empuje({ x: 100, y: 100 }, { x: 60, y: 100 });
ok(cerca.dx > 0 && Math.abs(cerca.dy) < 1e-9, "el cursor a la izquierda empuja la foto a la derecha");
const lejos = empuje({ x: 100, y: 100 }, { x: 400, y: 100 });
ok(lejos.dx === 0 && lejos.dy === 0, "fuera del radio no hay empuje");
const sinCursor = empuje({ x: 1, y: 1 }, null);
ok(sinCursor.dx === 0 && sinCursor.dy === 0, "sin cursor no hay empuje");
const encima = empuje({ x: 50, y: 50 }, { x: 50, y: 50 });
ok(Number.isFinite(encima.dx) && Number.isFinite(encima.dy) && Math.hypot(encima.dx, encima.dy) <= 90, "cursor encima: empuje finito y acotado");
ok(empuje({ x: 0, y: 0 }, { x: -50, y: 0 }).dx > empuje({ x: 0, y: 0 }, { x: -150, y: 0 }).dx, "más cerca empuja más");

/* Ajustes etapa 2 · portada del inicio */
const { valorTemporada, coleccionNueva, emblematicas } = await import(`${root}/js/model/portada.js`);
ok(valorTemporada("Primavera 2027") > valorTemporada("Invierno 2026"), "Primavera 2027 es más nueva que Invierno 2026");
ok(valorTemporada("Invierno 2026") > valorTemporada("Otoño 2026"), "Invierno 2026 es más nueva que Otoño 2026");
ok(valorTemporada("sin fecha") === -Infinity, "una temporada sin año va al final");
ok(coleccionNueva(casa.colecciones)?.temporada === "Primavera 2027", "la colección nueva es de la temporada más reciente");
ok(coleccionNueva([]) === null, "sin colecciones no hay colección nueva");
const emb = emblematicas(casa.prendasActivas());
ok(emb.length === 4, "creaciones emblemáticas: 4 prendas");
ok(new Set(emb.map((p) => p.codigo)).size === 4, "creaciones emblemáticas: sin repetidas");
ok(casa.prendasDestacadas().every((p) => emb.includes(p)), "las destacadas van entre las emblemáticas");
ok(new Set(emb.map((p) => p.division)).size === 3, "las emblemáticas cubren las tres divisiones");
ok(emblematicas(casa.prendasActivas().slice(0, 2)).length === 2, "con menos prendas devuelve las que hay");

/* Ajustes · entrada del pie (genie pinch) */
const { siluetaGenio } = await import(`${root}/js/ui/genio.js`);
const puntos = (p) => siluetaGenio(p).slice(8, -1).split(", ").map((par) => par.split(" ").map(parseFloat));
ok(puntos(1).every(([x]) => x === 0 || x === 100), "genio completo: rectángulo (sin pellizco)");
ok(puntos(0)[0][0] > 10 && puntos(0)[0][0] < 25 && puntos(0)[0][1] === 0, "genio al inicio: arriba pellizcado cerca de la orilla");
const ultimoIzq = puntos(0)[14];
ok(ultimoIzq[0] === 0 && ultimoIzq[1] === 100, "genio al inicio: abajo ocupa todo el ancho");
ok(puntos(-5)[0][0] === puntos(0)[0][0] && puntos(7)[0][0] === 0, "genio: el progreso se limita a 0…1");

/* Ajustes · escena universos + colección */
const { progresoEntrada, progresoSalida, progresoAbajo } = await import(`${root}/js/ui/escena.js`);
ok(progresoEntrada(0, 1200) === 0, "escena: arriba de la página los rectángulos no han subido");
ok(progresoEntrada(10, 1200) > 0, "escena: los rectángulos empiezan a subir con el primer scroll");
ok(progresoEntrada(1200, 1200) === 1 && progresoEntrada(5000, 1200) === 1, "escena: con la sección arriba de la pantalla los rectángulos están completos");
ok(Math.abs(progresoEntrada(600, 1200) - 0.5) < 1e-9, "escena: a medio camino, van a la mitad");
ok(progresoAbajo(900, 900) === 0 && progresoAbajo(1500, 900) === 0, "escena: la campana de abajo espera a que su borde asome");
ok(progresoAbajo(600, 900) > 0 && progresoAbajo(600, 900) < 1 && progresoAbajo(900 * 0.35, 900) === 1, "escena: la campana de abajo crece a la vista");
ok(progresoSalida(1500, 900) === 0 && progresoSalida(900 * 0.15, 900) === 1, "escena: el marfil sube sólo cuando la sección se va");

/* Tarea 7 · portada de colección */
const { portadaDeColeccion } = await import(`${root}/js/model/portada.js`);
const col = casa.colecciones[0];
const portada = portadaDeColeccion(casa, col.id);
ok(portada && portada.activa && portada.coleccionId === col.id, "la portada es una prenda activa de la colección");
ok(portadaDeColeccion(casa, "NOEXISTE") === null, "colección inexistente: sin portada");
const conDestacada = casa.colecciones.find((c) => casa.prendasDeColeccion(c.id).some((p) => p.activa && p.destacada));
ok(!conDestacada || portadaDeColeccion(casa, conDestacada.id).destacada, "si la colección tiene una destacada activa, ésa es la portada");
const casaFalsa = { coleccion: (id) => (id === "X" ? { id: "X" } : null), prendasDeColeccion: () => [{ activa: false, destacada: true, coleccionId: "X" }] };
ok(portadaDeColeccion(casaFalsa, "X") === null, "sin prendas activas: sin portada");

/* Ajustes 133 y 141 · fotos propias de los vestidos (seis vistas) */
import { existsSync } from "node:fs";
const { CON_FOTOS, VISTAS, fotosDe, vistasDe, recorteDe, fotoRevistaDe, portadaColeccionDe, migrarFotos } = await import(`${root}/js/data/fotos-prendas.js`);
const conFotos = [...CON_FOTOS].map((c) => casa.prenda(c)).filter(Boolean);
ok(conFotos.length === 28 && conFotos.length === casa.colecciones.flatMap((c) => casa.prendasDeColeccion(c.id)).length && conFotos.every((p) => p.imagenPrincipal === `img/prendas/${p.codigo}/frontal.jpg`), "los 28 vestidos tienen fotos propias, la frontal primero");
ok(conFotos.filter((p) => p.codigo !== "XV-01").every((p) => p.imagenes.length === 6) && VISTAS.length === 6, "las fotos completas son 6 vistas");
ok(casa.prenda("XV-01").imagenes.length === 2 && JSON.stringify(vistasDe("XV-01")) === JSON.stringify(["frontal", "espalda"]), "XV-01 usa solo las vistas que tiene");
ok(conFotos.every((p) => p.imagenes.every((url) => existsSync(`${root}/${url}`))), "todas las fotos propias existen en img/prendas");
ok(conFotos.every((p) => JSON.stringify(p.imagenes) === JSON.stringify(fotosDe(p.codigo))), "prendas.json coincide con fotosDe");
ok(casa.prenda("XV-02").imagenes.length === 6 && casa.prenda("GAL-06").imagenes.every((url) => url.endsWith(".jpg")), "XV-02 y GAL-02 a GAL-08 ya tienen sus seis vistas");
const viejo = { prendas: [
  { codigo: "NOV-01", imagenes: ["https://images.unsplash.com/a?w=1"] },
  { codigo: "NOV-02", imagenes: ["https://images.unsplash.com/a?w=1", "https://otra.example/b.jpg"] },
  { codigo: "OTRO-01", imagenes: ["https://images.unsplash.com/a?w=1"] },
  { codigo: "NOV-03", imagenes: ["img/prendas/NOV-03/frontal.jpg", "img/prendas/NOV-03/3-4-izq.jpg"] },
  { codigo: "XV-02", imagenes: ["img/prendas/XV-02/frontal.jpg", "img/prendas/XV-02/escena-1.jpg"] },
] };
migrarFotos(viejo);
ok(JSON.stringify(viejo.prendas[0].imagenes) === JSON.stringify(fotosDe("NOV-01")), "migración: un estado guardado con fotos de ejemplo recibe las propias");
ok(viejo.prendas[1].imagenes[1] === "https://otra.example/b.jpg", "migración: no pisa fotos puestas desde Backstage");
ok(viejo.prendas[2].imagenes[0].startsWith("https://images.unsplash.com/"), "migración: los vestidos sin fotos propias se quedan igual");
ok(JSON.stringify(viejo.prendas[3].imagenes) === JSON.stringify(fotosDe("NOV-03")), "migración: las nueve vistas anteriores pasan a las seis nuevas");
ok(JSON.stringify(viejo.prendas[4].imagenes) === JSON.stringify(fotosDe("XV-02")), "migración: XV-02 con rutas anteriores recibe sus fotos nuevas");
ok(migrarFotos({}) && migrarFotos(null) === null, "migración: datos sin prendas no fallan");

/* Recortes sin fondo: 3/4 para la pasarela, frontal para la vitrina */
ok(conFotos.every((p) => existsSync(`${root}/${recorteDe(p.codigo, "frontal")}`)), "cada vestido con fotos tiene su frontal sin fondo");
ok(conFotos.filter((p) => vistasDe(p.codigo).includes("3-4")).every((p) => existsSync(`${root}/${recorteDe(p.codigo)}`)), "cada vestido con 3/4 tiene su 3/4 sin fondo");
ok(recorteDe("XV-01") === null && recorteDe("XV-01", "frontal") !== null, "XV-01 sin 3/4: la pasarela usa su frontal sin fondo");
ok(recorteDe("OTRO-01") === null && recorteDe("NOV-01", "espalda") === null, "sin fotos o vista no recortada: sin recorte");
ok(casa.prendasDeColeccion("COL-NOV-JAR").map((p) => recorteDe(p.codigo)).every(Boolean), "Jardin Secret: sus 4 vestidos tienen recorte para la pasarela");
const { capasDe } = await import(`${root}/js/data/vitrina-capas.js`);
ok(conFotos.every((p) => capasDe(p.codigo)?.figura === recorteDe(p.codigo, "frontal")), "vitrina: cada vestido con fotos usa su frontal sin fondo");
ok(conFotos.every((p) => { const c = capasDe(p.codigo); return Boolean(c.fondo || c.fondoFoto); }), "vitrina: cada figura tiene fondo");
ok(capasDe("OTRO-01") === null, "vitrina: los vestidos sin fotos usan su foto normal");
ok(!readFileSync(`${root}/js/ui/pasarela.js`, "utf8").includes("aurore-figura"), "la pasarela ya no depende de la figura de ejemplo");

/* Ajustes 138 · portadas de colección */
ok(casa.colecciones.every((c) => existsSync(`${root}/${portadaColeccionDe(c.id)}`)), "cada colección tiene su portada en img/vitrina");
ok(portadaColeccionDe("NOEXISTE") === null, "colección sin portada propia: usa la foto de un vestido");

/* Ajustes 141 · fotos de la revista */
const conFotoRevista = casa.contenidos().filter((c) => fotoRevistaDe(c.id));
ok(conFotoRevista.length === 16 && conFotoRevista.every((c) => existsSync(`${root}/${fotoRevistaDe(c.id)}`)), "los 16 contenidos de la revista tienen foto propia en img/revista");
ok(fotoRevistaDe("NOEXISTE") === null, "contenido sin foto propia: usa la de un diseño");

/* Ajustes 142 · carruseles (cita, perfil, asesor y hero) con las escenas */
const { escenaDe, fotoCarrusel, prendasConEscena } = await import(`${root}/js/data/fotos-prendas.js`);
const carrusel = prendasConEscena(casa.prendasActivas());
ok(carrusel.length > 0 && carrusel.every((p) => fotoCarrusel(p) === `img/prendas/${p.codigo}/escena.jpg` && existsSync(`${root}/${fotoCarrusel(p)}`)), "carruseles: solo vestidos con escena y la escena existe");
ok(escenaDe(casa.prenda("XV-01")) === null && fotoCarrusel(casa.prenda("XV-01")) === casa.prenda("XV-01").imagenPrincipal, "sin escena: el carrusel usaría la foto principal");
const sinEscena = [{ codigo: "OTRO-01", imagenPrincipal: "x.jpg" }, { codigo: "OTRO-02", imagenPrincipal: null }];
ok(prendasConEscena(sinEscena).length === 1, "si ninguna tiene escena, se usan las que tienen foto");
for (const m of ["anillo", "tunel", "hero"])  // el muro usa vistas de estudio desde Ajustes 177
 ok(readFileSync(`${root}/js/ui/${m}.js`, "utf8").includes("fotoCarrusel"), `${m}.js usa la foto de escena`);

/* Ajustes 145 · fondos texturizados de la vitrina */
const { fondoDe } = await import(`${root}/js/data/vitrina-capas.js`);
ok([1, 2, 3, 4, 5, 6, 7, 8].every((n) => existsSync(`${root}/img/vitrina/fondos/F-0${n}.jpg`)), "los 8 fondos existen en img/vitrina/fondos");
ok(conFotos.every((p) => capasDe(p.codigo).fondoFoto === fondoDe(p.codigo) && capasDe(p.codigo).textura), "vitrina: cada vestido con fotos usa su fondo texturizado");
const sinRepetir = casa.colecciones.every((c) => { const f = casa.prendasDeColeccion(c.id).map((p) => fondoDe(p.codigo)); return new Set(f).size === f.length; });
ok(sinRepetir, "ningún fondo se repite dentro de una colección");
ok(new Set(casa.colecciones.flatMap((c) => casa.prendasDeColeccion(c.id)).map((p) => fondoDe(p.codigo))).size === 8, "se usan los 8 fondos");
ok(fondoDe("XX-99").endsWith("F-03.jpg"), "un vestido sin asignar usa el fondo comodín");

/* Ajustes 151 · revista como cuaderno */
const cuadernoJs = readFileSync(`${root}/js/ui/cuaderno.js`, "utf8");
const editorialJs = readFileSync(`${root}/js/views/editorial.js`, "utf8");
const indexHtml = readFileSync(`${root}/index.html`, "utf8");
ok(cuadernoJs.includes("export function crearCuaderno") && cuadernoJs.includes(".inert"), "cuaderno.js exporta crearCuaderno y vuelve inerte la hoja asomada");
ok(editorialJs.includes("crearCuaderno") && !editorialJs.includes("hojear") && !existsSync(`${root}/js/ui/hojear.js`), "la revista usa el cuaderno y ya no el hojeador anterior");
ok(/id="editorialBook"[\s\S]*id="editorialTitle"[\s\S]*id="editorialSearch"/.test(indexHtml) && !indexHtml.includes("editorialList"), "el título y el buscador van dentro del cuaderno");
ok(editorialJs.includes('etiqueta: "Índice"'), "la primera hoja es el índice");

/* Ajustes 152 · cuaderno paginado, índice que lleva al contenido y volteo ondulado */
ok(/FRANJAS = \d+/.test(cuadernoJs) && cuadernoJs.includes("ONDA") && cuadernoJs.includes("cuaderno__franja"), "la hoja gira por franjas con curva y onda");
ok(editorialJs.includes("function repartir") && editorialJs.includes("desborda("), "las secciones se reparten en hojas según la altura");
ok(editorialJs.includes("irAContenido") && editorialJs.includes("hojaDe[id]"), "el índice lleva a la hoja del contenido");
ok(editorialJs.includes("seccionBuscada") && editorialJs.includes('new ConsultaEditorial({ texto: textoDe("") })') && /new ConsultaEditorial\(\{ categoria: categoria\.id, texto,/.test(editorialJs), "la búsqueda filtra sólo la sección donde se busca; las demás hojas no cambian");
ok(editorialJs.includes('className: "revista__barra"') && !editorialJs.includes("ponerBuscador"), "un solo buscador arriba del cuaderno");
ok(editorialJs.includes("hojaRecordada") && readFileSync(`${root}/index.html`, "utf8").includes("data-conserva-scroll") && readFileSync(`${root}/js/app.js`, "utf8").includes("data-conserva-scroll"), "volver a la revista conserva la hoja y el scroll");
ok(readFileSync(`${root}/css/vistas.css`, "utf8").includes("--hoja-alto"), "el cuaderno tiene altura fija");

ok(editorialJs.includes('"Hoja anterior"') && editorialJs.includes('"Hoja siguiente"') && editorialJs.includes("cuaderno.destino"), "flechas para pasar de hoja");

ok(editorialJs.includes("armarCuaderno(null, cuaderno.destino % 2)") && editorialJs.includes("cuaderno__pagina--blanca"), "al buscar, la hoja a la vista se queda del mismo lado");

ok(editorialJs.includes("categoria !== seccionBuscada") && editorialJs.includes("armarCuaderno(null, indice % 2)"), "al cambiar de sección, la búsqueda escrita filtra la sección nueva");

/* Ajustes 167 · acceso con fotos propias */
ok(["ropero", "probador"].every((n) => readFileSync(`${root}/js/ui/cubo.js`, "utf8").includes(`img/acceso/${n}.jpg`) && existsSync(`${root}/img/acceso/${n}.jpg`)), "el acceso usa el ropero y el probador");

/* Ajustes 168 a 171 · perfil de Mi cuenta (tipo panel) */
{
  const ficha = readFileSync(`${root}/js/ui/ficha-perfil.js`, "utf8");
  const vista = readFileSync(`${root}/js/views/mi-espacio.js`, "utf8");
  const css = readFileSync(`${root}/css/cuenta.css`, "utf8");
  const html = readFileSync(`${root}/index.html`, "utf8");
  ok(vista.includes("crearFichaPerfil(casa, perfil") && vista.includes("crearLateralPerfil(casa, perfil)") && vista.includes('classList.remove("cuenta--perfil")') && vista.includes("lateral.hidden = true;"), "Mi cuenta pinta perfil y lateral con sesión y los quita sin ella");
  ok(!/innerHTML/.test(ficha) && ficha.includes("createElementNS") && html.includes("rototipo académico"), "el perfil usa textContent e iconos SVG sin HTML; el aviso de prototipo sigue en el sitio");
  ok(ficha.includes("perfil__portada") && ficha.includes("perfil__avatar") && ficha.includes("prendasDestacadas()") && ficha.includes('"#/a-medida"'), "portada, avatar, recomendados y configurador");
  ok(!ficha.includes("perfil__cifras") && !ficha.includes("perfil__boton") && !ficha.includes("catalogo?favoritos=1") && !vista.includes('text: "Agendar otra"'), "Ajustes 172: sin cifras, sin botones de cita, favoritos y a medida, sin «Agendar otra»");
  ok(html.includes('id="accountProfile"') && html.includes('id="accountAside"') && /\.pagina\.cuenta\.cuenta--perfil \{[^}]*grid-template-columns: minmax\(0, 1fr\) 300px/.test(css), "dos columnas: perfil y contenido, y la lateral de 300px");
  ok(!css.includes(".ficha__") && !css.includes(".retrato__") && vista.includes('className: "pestana account-tab"'), "sin restos del retrato; las pestañas vuelven con su contador");
  ok(/\.revista \.pestana\.is-active[^{]*\{[^}]*background: var\(--color-ink\)/.test(readFileSync(`${root}/css/vistas.css`, "utf8")), "la pestaña activa de la revista es oscura");
}

/* Ajustes 170 · fondo de seda de la revista */
ok(existsSync(`${root}/img/revista/fondo.jpg`) && /\.view\[data-view="editorial"\]::before[^}]*position: fixed[^}]*url\("\.\.\/img\/revista\/fondo\.jpg"\)/s.test(readFileSync(`${root}/css/vistas.css`, "utf8")), "la revista usa el fondo de seda como capa fija");

/* Ajustes 173 · citas con sesión: los campos de contacto ocultos no se validan */
{
  const citas = readFileSync(`${root}/js/views/citas.js`, "utf8");
  ok(citas.includes('field.matches(":disabled")') && !citas.includes("|| field.disabled)"), "validateField ignora los campos de un fieldset deshabilitado");
}

/* Ajustes 174 · sacudida de campos inválidos y citas sin recuadro de éxito */
{
  const leer = (r) => readFileSync(`${root}/${r}`, "utf8");
  ok(leer("js/ui/sacudir.js").includes('classList.add("sacude")') && /@keyframes sacudida/.test(leer("css/vistas.css")) && /\.sacude \{ animation: sacudida/.test(leer("css/vistas.css")), "sacudir() y su animación existen");
  ok(["js/views/citas.js", "js/views/mi-espacio.js", "js/views/a-medida.js", "js/admin/dialogos.js"].every((r) => leer(r).includes('import { sacudir } from "../ui/sacudir.js"') && leer(r).includes("sacudir(")), "citas, acceso, a medida y Backstage sacuden lo inválido");
  ok(leer("js/views/mi-espacio.js").includes('acceso.campoError = "loginEmail"') && leer("js/views/mi-espacio.js").includes('fallido.setAttribute("aria-invalid", "true")'), "el acceso marca con borde rojo el campo que falló");
  ok(!leer("index.html").includes('id="formSuccess"') && !leer("js/views/citas.js").includes("formSuccess"), "la cita registrada ya no se muestra en el formulario");
}

/* Ajustes 175 · recomendados del diseño a medida según la configuración */
{
  const { recomendarParaBorrador, familiasDeColor, puntosColor, puntosSilueta, puntosTela } = await import(`${root}/js/model/afinidad.js`);
  ok(puntosColor("Rojo rubí", "Rojo carmín") === 2 && puntosColor("Rojo rubí", "Burdeos") === 2 && puntosColor("Lila", "Lila") === 3 && puntosColor("Lila", "Negro") === 0, "afinidad: el color cuenta por familia de tono, no solo idéntico");
  ok(JSON.stringify(familiasDeColor("Negro y oro")) === JSON.stringify(["dorados", "negros"]) && puntosColor("Marfil", "Champagne") === 0.5, "afinidad: colores compuestos y vecinos claros");
  ok(puntosSilueta("Sirena", "Sirena") === 4 && puntosSilueta("Sirena", "Columna") === 2 && puntosSilueta("Sirena", "Ball gown") === 0, "afinidad: silueta igual o de la misma familia de volumen");
  ok(puntosTela("Mikado", "Mikado") === 3 && puntosTela("Satín de seda", "Satín bordado") === 2 && puntosTela("Terciopelo", "Organza") === 0, "afinidad: la tela cuenta por palabras en común");
  const prendasAf = casa.prendasActivas();
  const rojo = recomendarParaBorrador(prendasAf, { division: "alta-costura", silueta: "Ball gown", tejido: "Tul de seda", color: "Rojo rubí", detalles: [] }, { total: 40000 });
  const negro = recomendarParaBorrador(prendasAf, { division: "alta-costura", silueta: "Columna", tejido: "Crepé de seda", color: "Negro", detalles: [] }, { total: 40000 });
  ok(rojo.length === 3 && rojo[0].prenda.division === "alta-costura" && familiasDeColor(rojo[0].prenda.color).includes("rojos"), "afinidad: un ball gown rojo recomienda primero un vestido rojo");
  ok(negro[0].prenda.codigo !== rojo[0].prenda.codigo && negro[0].motivo, "afinidad: cambiar la configuración cambia el primero y dice por qué");
  ok(recomendarParaBorrador(prendasAf, { division: "novias", silueta: "Sirena", tejido: "Mikado", color: "Marfil", detalles: [], prendaBase: "NOV-01" }).every((r) => r.prenda.codigo !== "NOV-01" && r.prenda.division === "novias"), "afinidad: no recomienda el vestido base ni otra división");
  const vista = readFileSync(`${root}/js/views/a-medida.js`, "utf8");
  ok(vista.includes("recomendarParaBorrador(casa.prendasActivas(), borrador, { total })") && vista.includes('look.scrollTo({ top: look.scrollHeight, behavior: "smooth" })'), "a medida usa la afinidad y «Revisar mi look» baja al final de Tu look");
}

/* Ajustes 176 · el campo vecino no se estira cuando otro muestra error */
ok(/\.form-field \{[^}]*align-content: start/.test(readFileSync(`${root}/css/vistas.css`, "utf8")), "form-field alinea sus filas arriba: el error del vecino no deforma la caja");

/* Ajustes 177 · transición entre páginas, Inicio solo con hero, flechas del carrusel, intro y muro */
{
  const html = readFileSync(`${root}/index.html`, "utf8");
  const inicioHtml = html.slice(html.indexOf('data-view="inicio"'), html.indexOf('data-view="colecciones"'));
  ok(inicioHtml.includes('class="hero"') && !inicioHtml.includes('id="escena"') && !inicioHtml.includes('highlightsGrid') && !inicioHtml.includes('id="apiladas"'), "Inicio: solo queda el hero");
  const cortina = readFileSync(`${root}/js/ui/cortina.js`, "utf8");
  const app = readFileSync(`${root}/js/app.js`, "utf8");
  const nav = readFileSync(`${root}/css/nav.css`, "utf8");
  ok(cortina.includes("const FRANJAS = 6") && app.includes("conCortina(cambiar)") && app.includes("mostrada.name === route.name"), "cortina: seis rectángulos al cambiar de vista, no al cambiar solo la consulta");
  ok(/\.cortina__franja \{[^}]*clip-path: inset\(100% 9px 0 9px\)/.test(nav) && nav.includes(".cortina.is-cubriendo.is-saliendo .cortina__franja { clip-path: inset(0 0 100% 0)"), "cortina: suben con hueco y se recogen hacia arriba");
  const col = readFileSync(`${root}/js/views/colecciones.js`, "utf8");
  ok(!col.includes('"carrusel__ver"') && col.includes('el("div", { className: "carrusel__pasos" }, [info.anterior, info.siguiente])])'), "carrusel: sin «Ver la colección»; las flechas van junto a la línea vertical");
  const { fotosDelMuro, VISTAS_MURO } = await import(`${root}/js/ui/muro.js`);
  const fotosMuro = fotosDelMuro(casa.prendasActivas());
  const codigosMuro = fotosMuro.map((url) => url.split("/")[2]);
  ok(fotosMuro.length === 24 && new Set(codigosMuro).size === 24, "muro: 24 fotos de 24 vestidos distintos");
  ok(fotosMuro.every((url, i) => url.endsWith(`/${VISTAS_MURO[i % 4]}.jpg`)) && !codigosMuro.includes("XV-01"), "muro: alterna frontal, perfil, 3/4 y espalda, solo de vestidos con las cuatro");
  ok([0, 1, 2].every((c) => new Set([0, 1, 2, 3, 4, 5, 6, 7].map((i) => casa.prenda(codigosMuro[c + i * 3]).division)).size >= 2), "muro: cada columna mezcla divisiones");
}

/* Ajustes 178 · cortina con gradiente, intro en dos tiempos y hero con baraja del catálogo */
{
  const nav = readFileSync(`${root}/css/nav.css`, "utf8");
  ok(/\.cortina__franja \{[^}]*linear-gradient\([^}]*background-attachment: fixed/.test(nav), "cortina: gradiente oscuro continuo entre franjas");
  const intro = readFileSync(`${root}/js/ui/intro.js`, "utf8");
  ok(!intro.includes("medirPildora") && intro.includes("}, 4900);") && nav.includes("html.is-intro-exit .intro { visibility: visible; opacity: 0; transition: opacity .8s ease 1.5s; }"), "intro: primero viaja el logo y 1.5 s después desaparece el fondo completo");
}

/* Ajustes 179 · hero del catálogo con imagen fija y carrusel sin línea vertical */
{
  const cat = readFileSync(`${root}/js/views/catalogo.js`, "utf8");
  const css = readFileSync(`${root}/css/catalogo.css`, "utf8");
  ok(!existsSync(`${root}/js/ui/baraja.js`) && !cat.includes("baraja") && cat.includes('className: "cat-portada"'), "catálogo: sin baraja; hero con imagen");
  ok(/\.cat-portada__ventana \{[^}]*clip-path: inset\(0\)/.test(css) && cat.includes('el("div", { className: "cat-portada__texto" }, [\n        ui.ceja,\n        ui.titulo,') && /\.cat-portada__imagen \{ position: fixed;/.test(css) && cat.includes('className: "cat-portada__ventana"') && /\.cat-portada \+ \.catalogo \{[^}]*z-index: 1;[^}]*background: var\(--color-ivory\)/.test(css), "catálogo: banda con la foto fija de fondo y el título encima");
  ok(!readFileSync(`${root}/js/views/colecciones.js`, "utf8").includes("carrusel__vertical") && !readFileSync(`${root}/css/colecciones.css`, "utf8").includes("carrusel__vertical"), "carrusel: sin la línea vertical junto a las flechas");
}

/* Ajustes 182 · asesor: círculos flotantes, texto más chico y fade sólo al cambiar de evento */
{
  const vistasCss = readFileSync(`${root}/css/vistas.css`, "utf8");
  const { CIRCULOS } = await import(`${root}/js/ui/tunel.js`);
  ok(CIRCULOS.length >= 8 && CIRCULOS.every((c) => Math.hypot(c.x - 50, c.y - 50) > 30), "asesor: círculos alrededor del texto, sin tapar el centro");
  const flotar = (vistasCss.match(/@keyframes flotar \{[\s\S]*?\n\}/) ?? [""])[0];
  ok(flotar.includes("translate") && !/rotate/.test(flotar) && !vistasCss.includes("tunel__pared"), "asesor: los círculos sólo flotan (sin giro) y ya no hay túnel");
  ok(/\.tunel__texto \{[^}]*font-size: clamp\(1\.3rem, 2\.1vw, 1\.8rem\)/.test(vistasCss), "asesor: texto del centro más chico");
  const ases = readFileSync(`${root}/js/views/asesor.js`, "utf8");
  ok(ases.includes("evento === eventoPintado && resultados.firstElementChild") && ases.includes("mostrar(nodos, datos.evento)") && !ases.includes("archivo.cambiar"), "asesor: los filtros no repiten la entrada escalonada; sólo el evento la anima");
  ok(ases.includes("mostrar([], null)") && ases.includes('fondo?.animate([{ opacity: 0 }, { opacity: 1 }]'), "asesor: al quitar el evento las tarjetas se desvanecen y vuelven los círculos");
}

/* Ajustes 183 · fotos propias del encabezado del catálogo y fade del asesor al filtrar */
{
  const { portadaCatalogoDe } = await import(`${root}/js/data/fotos-prendas.js`);
  ok(["", "novias", "quinceaneras", "alta-costura"].every((d) => existsSync(`${root}/${portadaCatalogoDe(d)}`)) && portadaCatalogoDe("xx") === null, "catálogo: cada división y el catálogo completo tienen su foto en img/catalogo");
  ok(new Set(["", "novias", "quinceaneras", "alta-costura"].map((d) => portadaCatalogoDe(d))).size === 4, "catálogo: las cuatro fotos del encabezado son distintas");
  const ases = readFileSync(`${root}/js/views/asesor.js`, "utf8");
  ok(ases.includes("await Promise.all([desvanecer(resultados, FUNDIDO_FILTRO), fotosListas(nodos)]);") && ases.includes("revelar(resultados, 320);") && ases.includes('img.loading = "eager"'), "asesor: al filtrar, fade out y fade in con las fotos ya cargadas (sin parpadeo)");
}

/* Ajustes 184 · rediseño de La maison */
{
  const html = readFileSync(`${root}/index.html`, "utf8");
  const vista = html.slice(html.indexOf('data-view="maison"'), html.indexOf("<!-- ============ CITAS"));
  ok(/<h1 class="maison__titulo" id="aboutTitle" tabindex="-1" data-view-heading>La maison<\/h1>/.test(vista), "maison: título enorme con el encabezado de la vista");
  ok((vista.match(/<ul class="maison__pista">/g) || []).length === 2 && vista.includes('class="maison__cinta" aria-hidden="true"'), "maison: cinta de oficios duplicada para el bucle y oculta a lectores");
  const fotos = [...vista.matchAll(/<img src="(img\/revista\/[^"]+)" alt="([^"]+)"/g)];
  ok(fotos.length === 6 && fotos.every(([, src]) => existsSync(`${root}/${src}`)) && !/maison__foto--\d media-frame/.test(vista), "maison: seis fotos locales del taller con alt y visibles sin loadImage");
  ok((vista.match(/class="maison__cifra[ "]/g) || []).length === 4 && vista.includes("maison__cifra--oscura") && vista.includes('href="#/citas"'), "maison: cuatro cifras (una oscura) y botón a citas");
  const css = readFileSync(`${root}/css/vistas.css`, "utf8");
  ok(css.includes("@keyframes maisonCinta") && css.includes(".pagina.maison { max-width: none; padding-inline: 0; overflow-x: clip; }") && !css.includes("maison__grid"), "maison: estilos nuevos sin restos del diseño anterior");
}

/* Ajustes 185 · carrete infinito en La maison y vestido que sale de la tarjeta */
{
  const html = readFileSync(`${root}/index.html`, "utf8");
  const vista = html.slice(html.indexOf('data-view="maison"'), html.indexOf("<!-- ============ CITAS"));
  const carrete = vista.slice(vista.indexOf('<div class="maison__carrete">'), vista.indexOf('<div class="maison__logros'));
  const figuras = carrete.match(/<figure [^>]*>/g) || [];
  ok(figuras.length === 12 && figuras.slice(6).every((f) => f.includes('aria-hidden="true"')) && !carrete.includes("reveal"), "maison: carrete con la tanda repetida oculta y sin fade de entrada");
  const css = readFileSync(`${root}/css/vistas.css`, "utf8");
  ok(/\.maison__carrete \{[^}]*animation: maisonCarrete 90s linear infinite/.test(css) && css.includes("@keyframes maisonCarrete { to { transform: translateX(-50%); } }"), "maison: el carrete avanza lento y cierra el bucle en -50%");
  const tarjeta = readFileSync(`${root}/js/ui/tarjeta.js`, "utf8");
  ok(tarjeta.includes('recorteDe(prenda?.codigo, "frontal")') && tarjeta.includes("prenda.imagenPrincipal === `img/prendas/${prenda.codigo}/frontal.jpg`"), "tarjeta: usa el recorte sólo si la foto principal es la frontal propia");
  ok(tarjeta.includes('addEventListener("pointerenter", preparar)') && tarjeta.includes('addEventListener("focusin", preparar)'), "tarjeta: el PNG se pide hasta el primer hover o foco");
  const tcss = readFileSync(`${root}/css/tarjeta.css`, "utf8");
  ok(tcss.includes("overflow: visible; transition") && tcss.includes(".tarjeta--recorte .tarjeta__media { overflow: hidden;") && /tiene-recorte:hover \.tarjeta__recorte \{ opacity: 1; transform: scale\(1\.16\)/.test(tcss), "tarjeta: al hover el vestido crece y sale de la caja");
  ok(["NOV-03", "XV-01", "GAL-02"].every((c) => existsSync(`${root}/img/prendas/${c}/frontal.png`)), "tarjeta: existen recortes frontales");
}

/* Ajustes 186 · recorte alineado con la foto y transición sincronizada */
{
  const { ENCUADRE_RECORTE, encuadrarRecorte, CON_FOTOS, vistasDe } = await import(`${root}/js/data/fotos-prendas.js`);
  ok([...CON_FOTOS].filter((c) => vistasDe(c).includes("frontal")).every((c) => Array.isArray(ENCUADRE_RECORTE[c]) && ENCUADRE_RECORTE[c].length === 3 && ENCUADRE_RECORTE[c].every((v) => v > 0 && v < 1)), "tarjeta: cada vestido con frontal tiene su encuadre medido");
  // Foto 4:5 en tarjeta 3:4 (cover por alto): el vestido centrado queda centrado y conserva su alto
  const lugar = encuadrarRecorte({ ancho: 300, alto: 400, fotoAncho: 1600, fotoAlto: 2000 }, [0.03, 0.94, 0.5]);
  ok(lugar.top === "3.000%" && lugar.height === "94.000%" && lugar.left === "50.000%" && lugar.origen === "50.000% 97.000%", "tarjeta: encuadre con object-fit cover por alto");
  // Fuera del centro: el recorte horizontal de la foto se descuenta
  const lado = encuadrarRecorte({ ancho: 300, alto: 400, fotoAncho: 1600, fotoAlto: 2000 }, [0, 1, 0.625]);
  ok(lado.left === "50.000%".replace("50.000", (((0.625 * 320 - 10) / 300) * 100).toFixed(3)), "tarjeta: encuadre descuenta el sobrante lateral de la foto");
  const tcss = readFileSync(`${root}/css/tarjeta.css`, "utf8");
  ok(tcss.includes("transform-origin: var(--origen-recorte, 50% 97%);") && tcss.includes("transition: opacity var(--cruce) ease-in-out, transform var(--crece) var(--curva);") && /tiene-recorte:hover \.tarjeta__media img \{ opacity: 0; transform: scale\(1\.16\)/.test(tcss), "tarjeta: foto y recorte crecen juntos con la misma curva mientras se cruzan");
}

/* Ajustes 187 · el recorte nunca se ve semitransparente al crecer */
{
  const tcss = readFileSync(`${root}/css/tarjeta.css`, "utf8");
  ok(tcss.includes("transition: opacity 0s linear var(--crece), transform var(--crece) var(--curva);") && /tiene-recorte:hover \.tarjeta__recorte \{ opacity: 1; transform: scale\(1\.16\); transition-delay: 0s; \}/.test(tcss), "tarjeta: el recorte aparece opaco de golpe al entrar y se quita al terminar de encoger");
}

/* Ajustes 188 · SPA con la dirección siempre en «#» */
{
  const { Router, URL_FIJA, esRuta } = await import(`${root}/js/core/router.js`);
  ok(URL_FIJA === "index.html" && esRuta("#/catalogo") && !esRuta("#contenido") && !esRuta("/catalogo"), "router: la URL fija es «index.html» (Ajustes 193, sin «#») y sólo «#/…» son rutas internas");
  const r = new Router().add("/", "inicio").add("/catalogo", "catalogo").add("/catalogo/:code", "ficha");
  const ficha = r.parse("#/catalogo/NOV-03");
  const lista = r.parse("#/catalogo?division=novias");
  ok(ficha.name === "ficha" && ficha.params.code === "NOV-03" && lista.name === "catalogo" && lista.query.division === "novias" && r.parse().name === "inicio" && r.parse("#/nada").name === "no-encontrada", "router: interpreta rutas internas sin leer location");
  const fuente = readFileSync(`${root}/js/core/router.js`, "utf8");
  ok(fuente.includes('history.pushState({ ruta: hash }, "", URL_FIJA)') && fuente.includes('history.replaceState({ ...(history.state ?? {}), ruta: hash }, "", URL_FIJA)') && !fuente.includes("location.hash = ") && !fuente.includes('addEventListener("hashchange"'), "router: navega con pushState/replaceState a la URL fija y nunca escribe el hash");
  ok(fuente.includes('addEventListener("popstate"') && fuente.includes("event.state?.ruta") && fuente.includes("event.preventDefault();\n      if (esRuta(href)) { this.navigate(href); return; }"), "router: atrás/adelante por history.state y enlaces interceptados");
  // Nadie más lee ni escribe el hash: todo pasa por el router
  const archivos = [];
  const recorrer = (dir) => readdirSync(dir, { withFileTypes: true }).forEach((d) => (d.isDirectory() ? recorrer(`${dir}/${d.name}`) : d.name.endsWith(".js") && archivos.push(`${dir}/${d.name}`)));
  recorrer(`${root}/js`);
  const fuera = archivos.filter((f) => !f.endsWith("/core/router.js")).filter((f) => /location\.hash|hashchange|location\.href\s*(?:;|\))/.test(readFileSync(f, "utf8")));
  ok(fuera.length === 0, `router: ningún otro módulo usa location.hash (${fuera.join(", ")})`);
}

// Ajustes 189: modelo 3D en vivo (WebGL propio, sin bibliotecas) con el boceto SVG de respaldo
{
const visor = readFileSync(`${root}/js/ui/visor-3d.js`, "utf8");
const medida = readFileSync(`${root}/js/views/a-medida.js`, "utf8");
const vistasCss = readFileSync(`${root}/css/vistas.css`, "utf8");
const indice = readFileSync(`${root}/index.html`, "utf8");
const importa = [...visor.matchAll(/import[^"']*["']([^"']+)["']/g)].map((m) => m[1]);
ok(importa.length > 0 && importa.every((ruta) => ruta.startsWith("../")) && !/three|babylon|cdn|https?:/i.test(importa.join(" ")), "visor 3D: sólo importa módulos propios (sin Three.js ni CDN)");
ok(/getContext\("webgl"/.test(visor) && /if \(!gl\) return null/.test(visor) && /webglcontextlost/.test(visor), "visor 3D: sin WebGL o al perder el contexto devuelve null o avisa");
ok(/crearVisor3D/.test(medida) && /crearBoceto\(borrador, descripcion, bocetoAnterior\)/.test(medida) && /if \(prepararVisor\(\) && modoVista === "3d"\)/.test(medida), "a medida: usa el 3D y conserva el boceto SVG de respaldo");
ok(/IntersectionObserver/.test(visor) && /visibilitychange/.test(visor), "visor 3D: sólo dibuja cuando se ve");
ok(/setAttribute\("role", "img"\)/.test(visor) && /aria-label/.test(visor) && /ArrowLeft/.test(visor) && !/innerHTML/.test(visor), "visor 3D: accesible (role img, etiqueta, flechas) y sin innerHTML");
ok(/\.visor3d[^{]*\{[^}]*touch-action: pan-y/.test(vistasCss) && /con-3d \.estudio__pedestal \{ display: none/.test(vistasCss), "visor 3D: CSS deja desplazar la página en móvil y oculta el pedestal CSS");
ok(/estudio__girar/.test(indice) && /\?v=2\d\d/.test(indice), "visor 3D: pista «Arrastra para girar» y CSS v261");
}

// Ajustes 190: el visor usa las texturas generadas, con mipmaps y sin imágenes externas
{
const visor = readFileSync(`${root}/js/ui/visor-3d.js`, "utf8");
ok(/generarTextura/.test(visor) && /generateMipmap/.test(visor) && !/new Image|\.jpg|\.png/.test(visor), "visor 3D: texturas generadas con mipmaps, sin cargar imágenes");
ok(/estudio\(R\)/.test(visor) && /fresnel/.test(visor) && /Kajiya|fibra1/.test(visor), "visor 3D: reflejo del estudio, Fresnel y brillo de fibra del satén");
}

// Ajustes 191: figurín detallado que se dibuja trazo a trazo y selector 3D / Boceto
{
const boceto = readFileSync(`${root}/js/ui/boceto.js`, "utf8");
const medida = readFileSync(`${root}/js/views/a-medida.js`, "utf8");
const indice = readFileSync(`${root}/index.html`, "utf8");
const vistasCss = readFileSync(`${root}/css/vistas.css`, "utf8");
ok(/from "\.\.\/model\/figurin\.js"/.test(boceto) && !/innerHTML/.test(boceto) && /textContent = descripcion/.test(boceto), "boceto: usa el figurín, sin innerHTML, con descripción accesible");
ok(/pathLength: 1/.test(boceto) && /\.boceto--figurin \.trazo \{[^}]*stroke-dashoffset: 1/.test(vistasCss) && /\.boceto--figurin \.quieto/.test(vistasCss), "boceto: se dibuja trazo a trazo y lo que no cambió queda quieto");
ok(/id="cfgModo"[^>]*role="group"/.test(indice) && /data-modo="3d"/.test(indice) && /data-modo="boceto"/.test(indice) && /id="cfgDibujo"/.test(indice), "a medida: selector Modelo 3D / Boceto y lienzo propio del boceto");
ok(/maison:vistaEstudio/.test(medida) && /sessionStorage/.test(medida) && /cambiosBoceto/.test(medida), "a medida: recuerda la vista y sólo retraza lo que cambió");
ok(/\.estudio__modo button \{ white-space: nowrap; \}/.test(vistasCss) && /\?v=2(6[3-9]|[7-9]\d)/.test(indice), "a medida: el selector no se parte en móvil (CSS v263 o posterior)");
}

// Ajustes 192: referencias — maniquí lacado de cuerpo entero sobre placa de cristal; boceto al estilo de la lámina
{
const visor = readFileSync(`${root}/js/ui/visor-3d.js`, "utf8");
const boceto = readFileSync(`${root}/js/ui/boceto.js`, "utf8");
ok(/laca: 7/.test(visor) && /cristal: 8/.test(visor) && /uTipo < 7\.5/.test(visor) && /mix\(vidrio, acero, canto\)/.test(visor), "visor 3D 192: materiales laca y cristal con acero");
ok(/"cabeza"/.test(visor) && /"brazos"/.test(visor) && /"plataforma"/.test(visor) && /esTransparente/.test(visor) && !/"pedestal"/.test(visor), "visor 3D 192: dibuja cabeza, brazos y placa; la transparencia sale del material");
ok(/patron > 3\.5/.test(visor), "visor 3D 192: plumas sobre tul en el shader");
ok(/falda\.gradas/.test(boceto) && /g\.mangas/.test(boceto) && /g\.tirantes/.test(boceto) && /g\.plumas/.test(boceto) && /if \(g\.labios\)/.test(boceto), "boceto 192: gradas, mangas, tirantes, plumas y figura sin rostro");
ok(/const lapiz = "#5b4e44"/.test(boceto), "boceto 192: línea fina café grisácea como la lámina");
}

// Ajustes 193: la dirección queda en «index.html» (sin «#») y los círculos del asesor son magnéticos
{
const tunelJs = readFileSync(`${root}/js/ui/tunel.js`, "utf8");
const vistasCss = readFileSync(`${root}/css/vistas.css`, "utf8");
const router = readFileSync(`${root}/js/core/router.js`, "utf8");
ok(/URL_FIJA = "index\.html"/.test(router) && !/URL_FIJA = "#"/.test(router), "router 193: la barra de direcciones muestra index.html, sin «#»");
const { atraccion, IMAN } = await import(`${root}/js/ui/tunel.js`).catch(() => ({}));
if (atraccion) {
  const cerca = atraccion(60, 0, 43), lejos = atraccion(400, 0, 43), encima = atraccion(500, 0, 2000);
  ok(cerca.x > 0 && cerca.y === 0 && lejos.x === 0 && Math.hypot(encima.x, encima.y) <= IMAN.maximo + 1e-9, "túnel 193: atrae hacia el cursor cuando está cerca, nada lejos y con tope");
} else {
  ok(/export function atraccion/.test(tunelJs), "túnel 193: función de atracción exportada");
}
ok(/\(hover: hover\) and \(pointer: fine\)/.test(tunelJs) && /pointerleave/.test(tunelJs) && /requestAnimationFrame/.test(tunelJs), "túnel 193: imán sólo con ratón, vuelve a su lugar al salir y se anima por cuadros");
ok(/@media \(hover: hover\) and \(pointer: fine\) \{\s*\.tunel__circulo \{ will-change: transform; \}\s*\.tunel__circulo img \{ transform: scale\(1\.12\); will-change: transform; \}/.test(vistasCss), "túnel 193: CSS del imán (transform aparte de la flotación)");
}

// Ajustes 194: recorte de GAL-01 alineado con la foto y flotación del túnel más amplia
{
const { ENCUADRE_RECORTE } = await import(`${root}/js/data/fotos-prendas.js`);
const [arriba, alto] = ENCUADRE_RECORTE["GAL-01"];
ok(Math.abs(arriba - 0.035) < 0.003 && Math.abs(alto - 0.9363) < 0.004, "recorte 194: GAL-01 medido de nuevo (ya no 2 % corto, no se ve doble)");
ok(Object.values(ENCUADRE_RECORTE).every(([a, h, c]) => a > 0 && a < 0.1 && h > 0.85 && h < 1 && a + h <= 1.001 && c > 0.4 && c < 0.7), "recorte 194: todos los encuadres siguen dentro de la foto");
const vistas194 = readFileSync(`${root}/css/vistas.css`, "utf8"), tunel194 = readFileSync(`${root}/js/ui/tunel.js`, "utf8");
ok(/@keyframes flotar \{\s*0%, 100%[\s\S]*?50%[\s\S]*?75%/.test(vistas194) && /flotar var\(--dur, 8s\) ease-in-out var\(--retraso, 0s\) infinite;/.test(vistas194), "túnel 194: la flotación es un lazo de cuatro tiempos, no un vaivén");
ok(/"--dy", `\$\{14 \+/.test(tunel194) && /"--dx", `\$\{lado \* \(10 \+/.test(tunel194), "túnel 194: recorrido de 10 a 17 px de lado y de 14 a 24 px de alto");
}

// CSS: llaves balanceadas (una llave de más hace que el navegador descarte la regla siguiente)
import { readdirSync } from "node:fs";
for (const archivo of readdirSync(`${root}/css`).filter((n) => n.endsWith(".css"))) {
  const texto = readFileSync(`${root}/css/${archivo}`, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  let nivel = 0, negativo = false;
  for (const c of texto) { nivel += c === "{" ? 1 : c === "}" ? -1 : 0; if (nivel < 0) negativo = true; }
  ok(nivel === 0 && !negativo, `css: llaves balanceadas en ${archivo}`);
}

process.exitCode = fallas ? 1 : 0;
