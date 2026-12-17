# SDD ledger — plan: maison-v2/docs/superpowers/plans/2026-12-13-maison-v2.md

Ruling: no hay repositorio git — los pasos de commit y los scripts task-start/task-done no aplican; avance registrado aquí con pruebas de Node — sin historial para revertir si algo sale mal.
Pre-flight: T5 consume initHero/detenerHero (T4), T6 consume createTarjeta/createCardCache (T5), T7 usa createTarjeta (T5); sin conflictos.
Task 1: complete (tests: modelo.test.mjs 150 PASS / 0 FAIL; v2.test.mjs PASS)
Task 2: complete (index.html, css/base.css, js/app.js, js/ui/intro.js con alTerminarIntro; rutas nuevas colecciones/coleccion; vistas provisionales en js/views/pendientes.js)
Task 2: Ruling: el buscador (search.js + css/search.css) se trajo en la etapa 1 en vez de la Tarea 6 — el botón Buscar de la píldora no podía quedar muerto en la revisión — sin costo: la Tarea 6 sólo lo ajusta.
Task 3: complete (MONEDAS_TIENDA RED→GREEN; píldora, menú agrupado, moneda segmentada + burbuja; verificado: teclado expande la píldora, aria-current en las 14 entradas, USD muestra tasa/fecha/fuente)
Task 3: Ruling: en pantallas ≤600 px el selector de moneda aparece bajo la píldora sólo con el menú abierto — no cabe junto al logo en 390 px — si la clienta lo quiere siempre visible, hay que rediseñar la píldora móvil.
Task 3: Ruling: la burbuja de moneda se oculta mientras el menú está abierto — tapaba el panel — costo nulo.
Task 4: complete (empuje RED→GREEN 5 pruebas; hero con 8/6 fotos, grano feTurbulence, resorte; verificado empuje 52 px y regreso a 0, 1440/1024/390 sin desbordamiento ni errores)
Etapa 1: tests modelo 150 PASS / 0 FAIL; v2.test.mjs 8 PASS. Pendiente revisión de la clienta.
Ajustes etapa 1 (clienta): moneda muestra sólo la activa y abre un submenú con las otras dos (Escape/clic fuera lo cierran, foco vuelve al botón); menú ahora es panel de vidrio desde la izquierda con dos capas translúcidas escalonadas (dorada y marfil), cubre la píldora y atrapa el foco. Verificado 1440 y 375, sin errores de consola. Ruling: se quitó el selector de moneda flotante en móvil — ya cabe en la píldora con el nuevo formato.
Ajustes 2 (clienta): fotos del hero más grandes (16vw, máx. 260 px; móvil 30vw) y grano más visible (textura SVG incrustada, opacidad .7). La barra ya no muestra la tasa; tasaActual() la guarda para Backstage. Ruling: se conserva el aviso de error con «Reintentar» — sin él, la clienta vería pesos sin saber por qué — costo: una burbuja ocasional. PENDIENTE: mostrar tasa, fecha y fuente en Backstage (requisito del PDF, T10).
Task 5: complete (etapa 2) — inicio con divisiones (conteos 8/8/12 de resumen()), destacados (3) con createTarjeta, historia + 3 principios → #/maison, carrusel de 5 reseñas, Descubre la maison. Verificado: clic en la tarjeta abre #/catalogo/NOV-01; el corazón no abre la ficha (sin sesión abre el perfil, como en la v1); USD actualiza precios (USD 3,415); 1440/1024/375 sin desbordamiento ni errores. Tests 150 + 8.
Task 5: Ruling: destacados en carril deslizable en ≤900 px — con 3 destacados la rejilla de 2 columnas dejaba una tarjeta huérfana — costo: el catálogo usa la rejilla normal (.tarjetas sin --carril).
Task 5: Ruling: alt de la imagen de Novias corregido a «Anillos de boda sobre flores blancas» — la foto son anillos, el alt de la v1 describía otra cosa — costo: ninguno.
Ajustes etapa 2 (clienta): Tres universos en rejilla (Alta costura grande a la izquierda; Novias y Quinceañeras apiladas a la derecha), sin vidrio: sólo nombre + círculo con flecha, centrado en vertical y a la izquierda; nueva tarjeta «Nueva colección de temporada» (coleccionNueva → Lumière, Primavera 2027 → #/colecciones/COL-NOV-LUM); «Creaciones emblemáticas» con 4 tarjetas (emblematicas: destacadas + relleno por división y precio); se quitó el encabezado «Palabras de nuestras clientas». Nuevo js/model/portada.js con 10 pruebas (v2.test.mjs 18 PASS). Verificado 1440/1024/375.
Ruling: los conteos por división salen del inicio (la clienta pidió sólo nombre y flecha) — costo: el conteo aún se ve en el catálogo (etapa 3).
Ruling: sombra degradada a la izquierda en universos y temporada — sin ella el texto blanco no se lee sobre fotos claras; no es vidrio — costo: fotos un poco más oscuras a la izquierda.
Ruling: en ≤900 px los universos se apilan en una columna — «Quinceañeras» no cabía en media columna — costo: la rejilla 1+2 sólo se ve en escritorio.
Ruling: la foto de la colección de temporada evita repetir una prenda de las tarjetas emblemáticas — costo: ninguno.
Ajustes 3 (clienta): hero ya no se corta — las fotos de abajo sobresalían del hero (939 px en un hero de 900) y overflow:hidden las recortaba; se subieron los lugares y el hero usa overflow-x: clip (el empuje vertical ya no se recorta). Se quitaron las secciones de historia y reseñas (y js/ui/resenas.js). «Descubre la maison» ahora son tarjetas apiladas (position: sticky) con js/ui/apiladas.js: el contenido se revela al entrar (--p) y la tarjeta cubierta se aleja (--c). Verificado 1440/1024/375, sin errores. Tests 150 + 18.
Ruling: servidor de desarrollo sin caché (tools/servidor.py, launch.json) — el navegador guardaba los módulos JS viejos y los cambios no se veían al recargar — costo: ninguno en producción.
Ruling: la animación de apiladas corre aunque haya movimiento reducido — instrucción de la clienta (las animaciones siempre se reproducen).
Ajustes 4 (clienta): esquinas de todas las tarjetas = las de las fotos del hero (token --radius-card: 3px en base.css; tarjetas, universos, temporada, apiladas, buscador y polaroid). Animaciones al hacer scroll (js/ui/scroll-fx.js + inicio.css): títulos palabra por palabra desde una máscara, eyebrow que se cierra, cortinilla de abajo hacia arriba en universos y temporada con la imagen que se asienta, texto de temporada escalonado, tarjetas que suben escalonadas con un leve giro, paralaje suave ([data-parallax]). Verificado 1440 y 375, sin errores. Tests 150 + 18.
Ruling: el recorte de la cortinilla va en la imagen, no en el elemento observado — un elemento con clip-path completo nunca contaba como visible para IntersectionObserver — costo: ninguno.
Ruling: en el carril del teléfono, las tarjetas fuera de pantalla aparecen al deslizarlas — es el mismo observador — costo: ninguno.
Ajustes 5 (clienta): blur in en todas las apariciones al hacer scroll (.reveal pasa a base.css; también palabras de títulos, cortinillas, texto de temporada, nombres de universos y apiladas); tarjetas sin vidrio, con nombre y precio debajo de la imagen; pie de página nuevo en grafito (frase + «Agendar una cita», 4 columnas de enlaces, dirección ficticia, marca grande, aviso de prototipo académico). Verificado 1440 y 375, sin errores. Tests 150 + 18.
Ruling: al terminar la aparición se usa filter: none (no blur(0)) — un filtro activo rompe el vidrio (backdrop-filter) de los hijos, como el corazón — costo: ninguno.
Ruling: el pie no copia los datos de la v1 (dirección real de Polanco, teléfono, redes reales); usa Calle de la Seda 27 y un correo .example — el PDF prohíbe datos reales y marcas sin autorización — costo: ninguno.
Ajustes 6 (clienta): las apariciones se repiten al bajar y al subir (reveal.js ya no deja de observar: añade .is-visible al entrar y la quita al salir por completo). Cada sección del inicio entra con blur in (.reveal--seccion) y después se revela el texto palabra por palabra (títulos de sección, universos, Lumière, apiladas y frase del pie, vía .texto-revela). Cada texto espera a su propio bloque: se oculta mientras cualquier .reveal que lo contiene no esté visible. Verificado bajando y subiendo en 1440 y 375, sin errores. Tests 150 + 18.
Ajustes 7 (clienta): universos y temporada ya no usan cortinilla (image reveal); entran con blur in (opacidad, desenfoque 20px → nada, leve escala) y la imagen se asienta. Verificado en el panel.
Ajustes 8 (clienta): imagen al final (foto «hero» de la v1, antes sin usar) fija con position: sticky dentro de .cierre; el pie es de vidrio oscuro (blur 28px), despegado 16 px de las orillas y sube encima de la foto. Sin blur in en el pie; en su lugar entrada «genie pinch» (js/ui/genio.js): la silueta empieza pellizcada arriba y se abre a rectángulo según el scroll (funciona al bajar y al subir). 4 pruebas nuevas de siluetaGenio (v2.test.mjs 22 PASS). Verificado 1440 y 375, sin errores.
Ruling: el hueco bajo el pie es un ::after dentro de .cierre, no margen/padding — la foto sticky se detenía en el borde del contenido y dejaba ver una franja marfil — costo: ninguno.
Ruling: la foto final y el pie aparecen en todas las páginas — el pie es global — costo: si la clienta lo quiere sólo en inicio, se oculta por vista.
Ajustes 9 (clienta): se quitó todo blur in (secciones, fotos, tarjetas, textos, etiquetas, apiladas). Las apariciones ahora son un revelado con gradiente: máscara linear-gradient con borde degradado de 45 % que baja y descubre el bloque (@property --revela, -45 % → 100 %), con leve subida de 24 px; la máscara de palabras del texto se conserva. Verificado 1440 y 375.
Ruling: la máscara se anima con @property (Chrome/Edge, Safari 16.4+, Firefox 128+) — en navegadores sin soporte el bloque aparece de golpe, sin romperse — costo: bajo.
Ajustes 10 (clienta, referencia: reel de «section reveal transition»): universos y nueva colección son una sola sección (#escena, 300svh) con escenario fijo de 100svh. Los universos se quedan en pantalla (se oscurecen y se alejan un poco) y la colección sube encima con una campana degradada: máscara radial-gradient anclada abajo al centro que crece con --t (js/ui/escena.js, progresoEscena). El texto de Lumière se revela al final. Se quitó el paralaje dentro de la escena. 4 pruebas nuevas (v2.test.mjs 26 PASS). Verificado 1440 y 375, sin errores.
Ruling: la colección no se puede enfocar ni pulsar hasta que la campana la descubre (tabIndex -1, pointer-events none) — así los universos de abajo siguen funcionando — costo: ninguno.
Ajustes 11 (clienta): la campana ya no descubre la colección; es un velo del color del fondo (marfil) que sube y cubre los universos (#escena 220svh, el velo termina justo cuando se suelta el escenario; tamaño con t² para que crezca gradual). Lumière vuelve a ser la tarjeta ancha de antes, en su propia sección, y entra con el revelado con gradiente. Verificado 1440 y 375.
Ajustes 12 (clienta, aclaró la referencia): universos + nueva colección son UNA sección (#escena) con fondo grafito propio. Al entrar, el fondo sube como campana degradada anclada al borde inferior de la pantalla (--f, --ancla); cuando cubrió (.is-lista) se revela el texto (máscara de palabras) y aparecen las cuatro tarjetas escalonadas (tres universos + Lumière), sin blur ni máscara. Al salir, la campana se encoge hacia abajo y el contenido se esconde (--f = entrada × (1 − salida)). Sin escenario fijo. 4 pruebas (progresoEntrada/progresoSalida). Verificado 1440 y 375.
Ruling: fondo grafito (--color-ink, el mismo del pie) con títulos marfil y acentos oro claro — es el color oscuro de la marca y da contraste con el marfil — costo: si la clienta quiere otro tono, es una variable.
Ajustes 13 (clienta): la sección #escena ya no entra con campana de máscara; su fondo grafito tiene bordes degradados (--banda) y al hacer scroll se deforma como si la jalaran del centro hacia arriba: .escena__cima estira el borde superior en campana (--arriba) y .escena__valle sube el marfil por el centro del borde inferior (--abajo). Al regresar, los bordes vuelven al degradado recto. Texto y cuatro tarjetas siguen apareciendo después. Verificado 1440 y 375.
Ajustes 14 (clienta): bordes de #escena rectos (sin degradado). Las dos campanas van de orilla a orilla (elipse 70 % de ancho) con degradado sutil (sólido hasta 80 %): la de arriba sube (--arriba) y la de abajo ya no está invertida, cuelga hacia abajo (--abajo). Traslape de 1px para que no se vea costura. La campana inferior cuelga como máximo 0.75 × --space-section y la sección siguiente se pinta encima, para no tapar su título. Verificado 1440 y 375.
Ajustes 15 (clienta): las campanas de #escena ahora tienen forma de curva normal (gaussiana, σ = 15 % del ancho) con máscara SVG; alto 18vh que escala con --arriba/--abajo; desenfoque de 3px aplicado después de la máscara (filtro en la capa, máscara en ::before). El hero queda encima (z-index 1, fondo transparente; el brillo radial pasó a .hero::before), así la campana sube por detrás de fotos y titular. Verificado 1440 y 375.
Ajustes 16 (clienta): campanas más anchas, llegan a la orilla (σ de 15 % a 24 % del ancho). Verificado 1440.
Ajustes 17 (clienta): la punta de las campanas cambia de color — degradado vertical grafito en la base (15 %) → taupe #6b6259 (55 %) → champán en la punta; así se funde con el marfil del hero. El hero sigue encima de la campana (z-index 1). Verificado 1440.
Ajustes 18 (clienta): campana grafito sólida; el color va sólo en la orilla como sombra dorada (drop-shadow rgba(198,167,94,.75)); campanas detrás del fondo (z -2) para que la sombra sólo se vea en la curva, y 16px más anchas que la pantalla para que el desenfoque no deje orillas. Campana más ancha (σ 34 %). El hero se queda fijo (sticky) dentro de .telon (hero + escena) y la sección grafito sube encima como telón; .telon con overflow-x: clip. Verificado 1440 y 375.
Ruling: el hero es sticky sólo dentro de .telon — si fuera sticky en toda la vista se vería detrás de las secciones de fondo transparente — costo: ninguno.
Ajustes 19 (clienta): sombra dorada más intensa y fundida (blur 10px de la orilla antes de dos drop-shadow doradas, sin línea divisoria). Campana más alta (32vh; 20vh en ≤900px para que no quede angosta). --arriba empieza con el primer scroll (progresoEntrada(scrollY, inicio de la sección, pantalla)). v2.test.mjs 27 PASS. Verificado 1440 y 375.
Ajustes 20 (clienta): las campanas nunca se ven rectas (parten de 35 % de su alto). La de arriba queda completa cuando la sección llega a media pantalla; la de abajo empieza a 1/4 de la sección (progresoAbajo) y ya está completa cuando asoma el borde inferior, con su alto entero (32vh). Creaciones con más relleno (arriba: tirón + ½ sección; abajo: 1.4 × sección). Pie: pellizco del genie cerca de la orilla (PELLIZCO 0.44 → 0.16). v2.test.mjs 29 PASS. Verificado 1440 y 375.
Ajustes 21 (clienta): campana de abajo vuelve a crecer a la vista (desde que su borde asoma hasta el 35 % superior). Al subir, las campanas no se aplanan mientras su borde está en pantalla (siguiente(): conserva la forma y se reinicia fuera de vista). Campana de arriba más alta (46vh; 30vh en móvil). Creaciones sólo con relleno superior. v2.test.mjs 31 PASS. Verificado 1440 y 375.
Ajustes 22 (clienta, con grabación de referencia "scroll gradient reveal"): la orilla de cada campana ahora es una banda de luz que sigue la curva (4 capas con la misma forma gaussiana, cada una más baja y menos desenfocada: champán → dorado → bronce → grafito), en lugar de drop-shadows. Campanas 90px más anchas que la pantalla para que el desenfoque no deje orillas; traslape 40px. CSS ?v=53. Verificado 1440 y 375.
Ajustes 23 (clienta): se revierte la orilla en capas; vuelve la campana con sombra (blur + drop-shadow), ahora saturada: cuatro sombras (bronce #8a5c1c, dorado #d6a53c, dorado claro, champán) con más alcance. CSS ?v=55. Verificado 1440 y 375.
Ajustes 24 (clienta): sombra de la campana más sutil (3 sombras, opacidad .45–.6). Texto y tarjetas aparecen antes: is-lista con entra > 0.35 (antes 0.85) y retrasos recortados (tarjetas .1–.4s, palabras +.4/.6s, cuerpo de temporada .5–.8s). Menos espacio entre la campana superior y el contenido: padding-top de .escena = 0.35 × space-section. CSS ?v=56. Verificado 1440 y 375.
Ajustes 25 (clienta): el contenido de la escena (texto y 4 tarjetas) aparece cuando el scroll llega a la mitad del hero (mitadDelHero(scrollY, altoHero)); se oculta al volver arriba de esa mitad o al salir de la sección. v2.test.mjs 32 PASS. Verificado 1440 (aparece a 450 de 900) y 375 (420 de 812).
Ajustes 26 (clienta): el hero ya no es sticky; sube con el scroll y la campana lo empuja (--empuje = --arriba, translateY hasta -14vh). La campana se forma desde casi plana (12 % → 100 %) y su sombra dorada crece con ella (--g escala desplazamiento, desenfoque y opacidad de las 3 drop-shadows). CSS ?v=57. Verificado 1440 y 375.
Ajustes 27 (clienta): se quitan las campanas y su gradiente (y el empuje del hero, que queda con scroll normal). Fondo grafito en 6 rectángulos verticales (.escena__franja) que suben escalonados de izquierda a derecha con --arriba (clip-path, hasta 50vh) y al salir recogen su margen inferior escalonado con --abajo (hasta space-section, sin destapar tarjetas). Creaciones vuelve a su relleno normal. CSS ?v=59. Verificado 1440 y 375.
Ajustes 28 (clienta): hero sticky otra vez. Los 6 rectángulos suben de abajo hasta arriba de la pantalla sobre el hero fijo (progresoEntrada = scroll / inicio de la sección; clip superior hasta 70vh, escalonado .08). El contenido se descubre detrás del último rectángulo (clip-path en .escena__contenido) y se revela con entra > 0.6; se quita mitadDelHero. v2.test.mjs 31 PASS. CSS ?v=61. Verificado 1440 y 375.
Ajustes 29 (clienta): rectángulos más escalonados (×1.75, paso .15, suben hasta 90vh) y separados por un hueco de 9px por lado mientras se mueven; al llegar arriba se unen. Sin retención (se quita siguiente()): la transición se ve también al regresar. Al salir se separan y se recogen escalonados hasta 55vh; el contenido se oculta tras el primero. El hero fijo se oculta (.is-tapado) cuando ya está cubierto, para que no se asome al salir. v2.test.mjs 29 PASS. CSS ?v=63. Verificado en el panel y 375.
Ajustes 30 (clienta): menos espacio vacío arriba de Creaciones. El recogido de salida de los rectángulos baja de 55vh a 12vh y Creaciones tiene padding-top de 0.45 × space-section. Se restaura .telon { overflow-x: clip } (se había perdido al quitar las campanas). CSS ?v=66. Verificado en el panel y 375.
Ajustes 31 (clienta): al terminar la sección los rectángulos quedan unidos; el hueco sólo existe mientras suben (--hueco = (1 - p) × 9px). Al salir se recogen escalonados pero juntos. CSS ?v=67. Verificado en el panel y 375.
Ajustes 32 (clienta, antes de la etapa 3): (1) La barra se quedaba abierta tras elegir moneda: el foco regresaba al botón y .nav:focus-within la mantenía; ahora se abre con :has(:focus-visible) (teclado), no tras un clic. (2) Al recargar no se veía el telón marfil de la intro: una llave } de más al final del @media (max-width: 600px) de nav.css hacía que el navegador descartara la regla .intro. Se quitó y se agregó prueba de llaves balanceadas en todos los CSS (v2.test.mjs 35 PASS; probada contra el error). (3) Fotos del hero flotan y se mecen sutilmente (animación flotar en .polaroid__card, ritmo distinto por foto). CSS ?v=68. Verificado en el panel y 375.
Ajustes 33 (clienta): tras elegir moneda la píldora sigue abierta 1.4 s (.nav.is-holding) para dar tiempo de regresar el cursor. Al salir la intro, la píldora se forma detrás del logo (::before de vidrio que se abre desde el centro, formarPildora .8s con retraso .5s; is-intro-fin la sostiene 700 ms mientras aparece la píldora real). CSS ?v=69. Verificado en el panel y 375.

## Etapa 3 (tareas 6 y 7)
- Tarea 7: `portadaDeColeccion(casa, id)` en `js/model/portada.js`. Pruebas escritas antes (fallaron con «is not a function») y luego en verde: v2.test.mjs 41 PASS, modelo.test.mjs 150 PASS.
- Tarea 6: `js/views/catalogo.js` (catálogo + ficha), `js/ui/filtros.js` (panel flotante con trampa de foco), `css/catalogo.css`. Tarea 7: `js/views/colecciones.js`, `css/colecciones.css`. Vistas registradas en `app.js`; quitadas de `pendientes.js`; CSS `?v=71`.
- Verificado en navegador: búsqueda + división + silueta + precio → URL con filtros, estado vacío con «Limpiar filtros»; ficha con 2 fotos, datos de novia/XV, complementos, favorito; ficha → `#/citas?diseno=` y `#/a-medida?base=`; «Volver» regresa al catálogo con sus filtros o a la colección de origen; `?division=xx` muestra los 28 y normaliza la URL; colección inexistente y ficha inexistente con estado vacío. Sin desbordes en 1440, 1024 y 390.
- Ruling: el buscador ya cumplía la tarea 6 desde la etapa 1 (`js/ui/search.js`, `buscarPrendas`); no se creó `js/ui/buscador.js` — duplicaría el módulo — costo si es incorrecto: renombrar un archivo.
- Ruling: la silueta del panel se limita a las de la división elegida (con todas, «Ball gown» en Novias daba 0) — costo: ninguno, la URL sigue aceptando cualquier silueta válida.
- Ruling: la página de colección muestra su descripción bajo el título porque la tarea 7 lo pide; la regla «sin subtextos bajo títulos» se aplica a encabezados de sección — costo si es incorrecto: quitar un párrafo.
- Ruling: la ficha recuerda la última lista (catálogo filtrado o colección) en sessionStorage `maison:ultimaLista` para el «Volver».

## Ajustes 34 — Colecciones en carrusel vertical 3D
- Pedido: recuadros de colecciones con el diseño de la imagen de referencia (pila vertical en perspectiva) y animación flip al cambiar.
- `#/colecciones`: fondo grafito, escenario sticky; el scroll elige la colección activa (sección = n × 62vh + 100vh). Tarjeta activa al frente; vecinas inclinadas (rotateX ±46°/56°), más atrás y desenfocadas. Al cambiar, transición de 1 s que las hace girar; cifra, nombre, división, temporada y diseños se voltean (rotateX) hacia arriba o abajo según la dirección.
- Controles: flechas ↑/↓, teclas de flecha, clic en una vecina la trae al frente, clic en la activa abre la colección, enlace «Ver la colección».
- Móvil (≤900): textos arriba y abajo, sólo una vecina por lado.
- Ruling: la cifra grande (01–06) de la referencia se muestra como contador decorativo (aria-hidden), no como encabezado numerado — costo si es incorrecto: quitar un elemento.
- Verificado en 1440, 1024 y 390 sin desbordes ni errores nuevos; pruebas 150 + 41 PASS.

## Ajustes 35 — Tarjetas de producto y rejilla bento
- Tarjeta (`js/ui/tarjeta.js`, `css/tarjeta.css`): foto a sangre con esquinas redondas; píldora de vidrio abajo con nombre arriba, precio pequeño y botón oscuro con flecha (la flecha cruza al pasar el cursor y el botón se vuelve dorado). Corazón arriba a la derecha.
- `.tarjetas--bento` en catálogo y en cada colección: 4 columnas, bloques de 8 (altas de 4 filas, medianas de 3, bajas de 2) con `grid-auto-flow: row dense` para que no queden huecos; en ≤900 px, 2 columnas con bloques de 4. La altura de fila sigue al ancho de la rejilla (`cqi`).
- Ruling: el inicio y «También en…» de la ficha usan la tarjeta nueva en proporción 3:4 fija (sin bento), porque son filas cortas — costo si es incorrecto: añadir la clase.
- Verificado en 1440, 1024 y 390 sin desbordes; pruebas 150 + 41 PASS.

## Ajustes 36 — Rejilla escalonada en lugar de bento
- Pedido: rejilla de 4 columnas sin alinear: una tarjeta un poco arriba y la siguiente un poco abajo.
- `.tarjetas--escalonada` (sustituye a `.tarjetas--bento`) en catálogo y colección: tarjetas iguales 3:4; las pares bajan `--desfase` (clamp 2.5–5.5rem) con `translate`, y la rejilla suma ese espacio abajo. En ≤900 px, 2 columnas con el mismo vaivén.
- Verificado en 1440, 1024 y 390 sin desbordes; v2.test.mjs 41 PASS.

## Ajustes 37 — Canto único de tarjetas
- `--radius-card: 10px` en `base.css` y todas las tarjetas lo usan: producto, carrusel de colecciones, fotos de la ficha, universos, temporada, «Descubre la maison», resultados del buscador y pie. Se quitaron los radios propios (30px de la tarjeta, 14px del carrusel).
- Ruling: las polaroids del hero conservan 3px (son fotos impresas, no tarjetas) — costo si es incorrecto: cambiar un valor.
- Verificado: radio calculado 10px en tarjeta, universo, temporada y pie.

## Ajustes 38 — Vitrina con paralaje en cada colección
- Referencia: pin de Pinterest «Parallax Effect Website Design» (video; se vio el primer cuadro: tres paneles, lista a la izquierda, foto grande al centro, nombre/precio/descripción/botón y flechas con contador a la derecha).
- `#/colecciones/:id` deja la rejilla y pasa a vitrina: izquierda Volver, división, nombre, descripción, lista de vestidos (activo con filete dorado) y temporada; centro la foto; derecha ruta «División / Colección», nombre grande, precio pequeño, descripción, 3 datos, «Ver detalle» y corazón; abajo flechas y «01 / 04».
- Cambio de vestido: la foto nueva entra recortando (clip-path) desde el lado del avance mientras su imagen se desliza más lento y se reduce (paralaje); la anterior se aleja un poco. Los textos suben escalonados. La foto también se mueve sutil con el cursor. Flechas, teclas ←/→, deslizar con el dedo y clic en la lista.
- El vestido elegido vive en la URL (`?diseno=`); «Volver» desde la ficha regresa al mismo vestido.
- ≤1100 px: lista en fila arriba, foto y datos lado a lado; ≤700 px: una columna.
- Verificado en 1440, 1024 y 390 sin desbordes; pruebas 150 + 41 PASS.

## Ajustes 39 — Vitrina en dos capas y trackpad
- Imagen generada por la clienta recortada con Vision de macOS (VNGenerateForegroundInstanceMaskRequest, script Swift en el scratchpad; sin descargas) → `img/vitrina/aurore-figura.png` (878×1300, con alfa, 1.5 MB).
- `js/data/vitrina-capas.js` (PRUEBA): los 4 vestidos de Lumière usan esa figura con fondos distintos (estudio marfil, foto del hero desenfocada, estudio grafito, foto del atelier). Los vestidos sin capas siguen con su foto.
- Cambio: el fondo entra recortando con paralaje lento; la figura vieja sale por el lado contrario (más rápida, con leve giro) y la nueva entra después. Con el cursor la figura se mueve más que el fondo.
- Trackpad/rueda: un gesto = un vestido; horizontal siempre; vertical sólo con la vitrina arriba, en escritorio y sin pasar del primero/último (así la página baja al pie). La inercia del gesto queda capturada para no mover la página.
- Ruling: la figura de prueba se repite en los 4 vestidos de Lumière para poder ver la transición figura→figura; la ficha y el catálogo siguen con sus fotos — costo si es incorrecto: borrar entradas del mapa.
- Verificado en 1440, 1024 y 390 sin desbordes; pruebas 150 + 41 PASS.

## Ajustes 40 — La figura no sale del marco
- La figura que sale por la izquierda se veía encima del panel izquierdo: `overflow: hidden` del marco no recortaba la capa animada. Ahora `.vitrina__escena` y `.vitrina__figuras` llevan `clip-path: inset(0 round var(--radius-card))`.
- Verificado a mitad de la transición: la figura está en x=38 (el marco empieza en 418) y se ve cortada en el borde del marco.

## Ajustes 41 — Sin pie de página
- Se quitó el bloque `.cierre` (foto fija + pie de vidrio) de `index.html`, sus estilos en `base.css`/`search.css`, `initGenio()` en `app.js` y el observador del botón de filtros en `catalogo.js`. `js/ui/genio.js` se queda porque sus pruebas (`siluetaGenio`) siguen en v2.test.mjs. `?v=83`.
- Ruling: el aviso «Prototipo académico» pasa al final del menú (`.menu__nota`) — el PDF exige identificar el sitio como prototipo académico y el pie era el único lugar donde aparecía — costo si es incorrecto: borrar una línea.
- Verificado en 1440 y 390 sin desbordes; pruebas 150 + 41 PASS.

## Ajustes 42 — Ficha en dos mitades (referencia de la clienta)
- Izquierda: foto a todo el alto, fija al bajar, con tres botones dorados redondos: compartir (navigator.share o copia el enlace), ver todas las fotos (visor en rejilla) y ampliar (visor de una foto). El visor es un `<dialog>` modal; Escape o clic fuera lo cierran.
- Derecha (fondo blanco): etiqueta de disponibilidad pegada al borde de la foto, Volver, colección, nombre en mayúsculas con filete corto, monto grande con el código de moneda pequeño, descripción, datos, fila de cajas con borde (corazón + Personalizar), botón oscuro «Agendar cita», complementos, «Más imágenes» (miniaturas que cambian la foto grande), código. «También en…» queda abajo a todo el ancho.
- Ruling: la referencia trae estrellas de calificación y cantidad/talla; se omiten porque el modelo no tiene reseñas (inventarlas sería falso) y los vestidos se encargan por cita, no por cantidad — su lugar lo ocupan el corazón y «Personalizar» — costo si es incorrecto: añadir datos de reseñas al modelo.
- Ruling: la etiqueta usa el dorado de texto #856A2C en vez del #C6A75E de la referencia, porque el texto blanco sobre #C6A75E no da contraste suficiente — costo: un color.
- Verificado en 1440, 1024 y 390 sin desbordes; miniaturas y visor probados; pruebas 150 + 41 PASS. `?v=86`.

## Ajustes 43 — Botones «perla» en todo el sitio
- Nueva hoja `css/botones.css` (cargada al final, `?v=87`) con tokens `--perla-*`: superficie marfil casi blanca con brillo arriba a la izquierda, aro interior fino, halo champaña/rosa y sombra suave; al pasar se eleva, al presionar se hunde.
- Se aplica a: `.button` (dark/glass), flecha de tarjeta, corazón, botón de Filtros, Cerrar/Limpiar del panel, Volver, flechas de universos, botones dorados de la ficha (ahora perla), cajas Personalizar/Agendar cita, flechas de la vitrina y del carrusel, Cerrar del menú, buscador y visor, selector de moneda. La píldora del navbar usa la misma superficie y sombra; sus iconos se vuelven perlas pequeñas al pasar.
- Ruling: el halo de la referencia es azul/rosa; se usa champaña #E7D9C4 y rosa #ECD5CF (ya en la paleta) para respetar grafito/dorado/marfil — costo si es incorrecto: dos colores en `--perla-halo`.
- Ruling: la acción principal («Agendar cita», «Descubrir catálogo») deja de ser grafito y pasa a perla con texto grafito, porque la clienta pidió un solo estilo para todos los botones — costo: se distingue menos de la secundaria.
- Verificado en 1440, 1024 y 390 sin desbordes (inicio, catálogo, filtros, buscador, ficha, colecciones, vitrina); pruebas 150 + 42 PASS, sin fallos.

## Ajustes 44 — Perla de vidrio esmerilado, claro/oscuro y animación de flecha
- `css/botones.css` reescrita (`?v=89`): la perla conserva aro, halo y sombra pero es translúcida con `backdrop-filter`. Dos vidrios: claro (`--vidrio-claro`) y oscuro (`--vidrio-oscuro`). Navbar y panel del menú usan el vidrio claro; los iconos del navbar se vuelven vidrio oscuro al pasar.
- Regla de la clienta: fondo claro detrás → botón oscuro; si hay dos juntos, uno oscuro y otro claro. Asignación: inicio «Descubrir catálogo» oscuro / «Encuentra tu vestido» claro; tarjeta: flecha oscura (sobre la píldora clara) / corazón claro (sobre la foto); vitrina «Ver detalle» oscuro / corazón claro, flechas ← claro / → oscuro; carrusel ↑ claro / ↓ oscuro; ficha: botones de la foto claro-oscuro-claro, corazón oscuro / «Personalizar» claro, «Agendar cita» oscuro; filtros «Cerrar» oscuro / «Limpiar» claro; Volver, Filtros, Cerrar del menú y del buscador, moneda: oscuros (fondo claro); universos y Cerrar del visor: claros (foto o fondo oscuro).
- Animación (pin de la clienta, GIF «Click me»): en reposo el vidrio es un círculo a la izquierda y el texto con flecha va al lado; al pasar, el círculo se estira hasta envolver texto y flecha y la flecha avanza; al presionar, el dorado llena la píldora desde la izquierda. Se añadió flecha a «Encuentra tu vestido», «Ver detalle», «Ver colecciones», «Ir al catálogo» y «Agendar cita» para que todos los botones de texto sigan el mismo patrón.
- Ruling: en la referencia el texto empieza encima del círculo; aquí empieza justo después, porque con el vidrio oscuro las primeras letras grafito quedarían ilegibles — costo: el reposo se ve como «punto + texto».
- Ruling: el relleno al presionar es dorado #856A2C (la referencia usa naranja), para seguir en la paleta.
- Verificado en 1440, 1024 y 390 sin desbordes ni errores; pruebas 150 + 42 PASS, sin fallos.

## Ajustes 45 — Un solo vidrio «glassy», sin oscuro ni animación de flecha
- A pedido de la clienta se quitan el vidrio oscuro (y la regla claro/oscuro de Ajustes 44) y la animación del círculo que se estiraba. `css/botones.css` reescrita (`?v=90`) con su referencia «Glassy Button»: píldora translúcida con degradado marfil → champaña → rosa, `backdrop-filter` (blur + saturación), canto biselado (luz arriba/izquierda, sombra abajo/derecha, filete exterior fino) y sombra suave; al pasar se eleva y se aclara, al presionar se hunde. Todos los botones, la píldora del navbar y el panel del menú comparten el estilo.
- Las flechas añadidas en Ajustes 44 a los botones de texto se conservan, pero quietas.
- Ruling: el degradado de fondo usa marfil/champaña/rosa de la paleta (la referencia es gris neutro) — costo si es incorrecto: cambiar dos colores en `--vidrio-fondo`.
- Verificado en 1440, 1024 y 390 sin desbordes ni errores; pruebas 150 + 42 PASS, sin fallos.

## Ajustes 46 — Botones dorados simples; el navbar se queda en vidrio
- El navbar (píldora, iconos, moneda) y el panel del menú conservan el vidrio «glassy» de Ajustes 45; la clienta dijo que ya está bien.
- Botones: sin brillos ni canto biselado. Fondo translúcido con degradado dorado de acento (#D8BE80 → #C6A75E → #B0914C), desenfoque, sombra dorada suave y texto grafito. Al pasar se eleva y se aclara; al presionar se hunde. Tokens `--boton-*` en `css/botones.css` (`?v=91`).
- Corazón marcado: blanco sobre dorado (antes dorado, se perdería). Contador de filtros: grafito con texto marfil.
- Ruling: el color de acento es el dorado de la paleta (no se añade un color nuevo) porque la paleta obligatoria es grafito, dorado y marfil — costo si es incorrecto: cambiar tres colores en `--boton-fondo`.
- Verificado en 1440, 1024 y 390 sin desbordes ni errores; pruebas 150 + 42 PASS, sin fallos.

## Ajustes 47 — Botones claros, flechas quietas, moneda sin repintar y carrusel que recuerda
- Corazón (todos), compartir / fotos / ampliar de la ficha y «Personalizar» pasan al vidrio claro del navbar (sin brillos); el corazón marcado vuelve a dorado. El resto de botones sigue dorado.
- Flechas quietas: se anulan `cruzar` (Volver, vitrina), `tarjetaFlecha` y el desplazamiento de las flechas de universos, temporada y apiladas; sólo queda la elevación de 2px del botón.
- Moneda: ya no vuelve a pintar la vista. Los precios llevan `data-precio` (+ parte/prefijo) vía `datosPrecio()` y `actualizarPrecios()` cambia sólo su texto (tarjetas, buscador, ficha —monto, código, aria-label y complementos— y vitrina). Las cachés con clave de moneda siguen igual: si una vista se repinta por otra causa, se reconstruye con la moneda nueva.
- Carrusel de colecciones: guarda en sesión la colección al frente (`maison:carruselActivo`); al volver (desde la colección, el menú o el inicio) se coloca ahí sin animar. Nuevo gancho opcional `view.alMostrar()` en `showView`, llamado después del scroll a 0.
- Verificado: EUR cambia `$46,000` → `2,146 EUR` sin reemplazar la ficha; carrusel 03 → colección → Volver → 03; 1440, 1024 y 390 sin desbordes ni errores; pruebas 150 + 42 PASS, sin fallos. `?v=93`.

## Ajustes 48 — Filtros claro, X de cerrar, flecha fantasma
- Botón «Filtros» pasa al vidrio claro, como corazón, compartir y Personalizar.
- «Volver»: se quita la línea dorada que tachaba la palabra al pasar y su desplazamiento.
- «Cerrar» del panel de filtros lleva una X (dos trazos CSS, `.filtros__x`) que gira 180° y crece al pasar; al pulsar se encoge.
- Flecha nueva según la referencia «Phantom Arrow Zoom»: todas las flechas son un chevrón fino (máscara SVG en CSS; el glifo de texto queda oculto con font-size 0, así no se toca el HTML). Al pasar, el chevrón sale disparado hacia adelante con dos fantasmas (40 % y 15 %), reaparece por el lado opuesto y se asienta con un pequeño rebote (.75 s). La dirección se toma de `--giro` (Volver y anterior a 180°, carrusel ±90°).
- Ruling: se usa máscara con tres capas en vez de duplicar elementos — un solo nodo por flecha, sin JS — coste si falla: navegadores sin `mask-image` muestran un cuadro de color (todos los objetivo lo soportan).
- Verificado: 1440, 1024, 390 sin desbordes; consola sin errores nuevos; 150 + 42 PASS. `?v=94`.

## Ajustes 49 — Flecha hasta la orilla, hero claro, vitrina infinita
- Botones con texto (píldoras): el cuadro de la flecha se alarga 48px sobre el relleno derecho (padding + margen negativo, sin cambiar el diseño) y el botón recorta con `overflow: hidden`; el chevrón corre 66px y sale por la orilla. Los keyframes usan `--x0` (50 % en los círculos, 3px en las píldoras).
- Hero: «Encuentra tu vestido» pasa al vidrio claro; «Descubrir catálogo» sigue dorado.
- Vitrina: flechas, teclado y gesto táctil ya daban la vuelta; ahora también la rueda/trackpad vertical (04 → 01 y 01 → 04). Ruling: se quita el tope de los bordes porque desde Ajustes 41 no hay pie debajo de la vitrina — coste si falla: si se añade contenido debajo, la rueda arriba del todo nunca baja la página en escritorio.
- Verificado: 1440, 1024, 390 sin desbordes ni errores; 150 + 42 PASS. `?v=95`.

## Etapa 4 — Tareas 8 y 9: Diseño a medida, Asesor, Revista, La maison, Citas, Mi cuenta y Backstage
- Vistas nuevas: `js/views/a-medida.js`, `asesor.js`, `editorial.js` (lista y artículo), `maison.js`, `citas.js`, `mi-espacio.js`, `backstage.js`; `js/ui/editorial-card.js`. Estilos: `css/vistas.css`, `css/cuenta.css`, `css/backstage.css`; variante `.button--claro` en `botones.css`. Se retira `views/pendientes.js`.
- Ruling: la lógica se porta casi literal de la v1 (mismas llamadas al modelo, `boceto.js`, borrador, validaciones, `js/admin/*`) y su marcado vive en `index.html` con clases nuevas — el plan pedía «rehacer con la lógica de la v1»; reescribirla habría arriesgado reglas ya probadas — coste si falla: el marcado conserva ids de la v1.
- Ruling: se quitan los «·» de etiquetas también en el modelo y los datos («Precio base: …», «Tejido: …», horario de la agenda, fuente de Frankfurter, perfiles y cotizaciones de ejemplo, nombres de servicios) y en las secciones de Backstage — regla global «sin etiquetas con ·» — coste si falla: respaldos antiguos traen el texto viejo en sus desgloses guardados.
- Ruling: Revista usa los nombres del menú (Savoir-faire, Desfiles, Journal) en pestañas, ceja, título e insignias; el modelo conserva «Runway» (las pruebas lo usan).
- Ruling: se omite el botón de WhatsApp de la v1 (marca de terceros) y el correo de contacto pasa a `citas@maisonaurelie.example` (dominio reservado).
- Ruling: a medida, asesor, citas, mi cuenta y backstage se repintan al cambiar de moneda (sus precios van dentro de textos y opciones); se repintan en su lugar, sin mover el scroll. El resto sigue cambiando sólo el texto de los precios.
- Citas: la sugerencia de moneda por país sólo ofrece MXN, USD y EUR (`MONEDAS_TIENDA`).
- Verificado en el navegador: cotización del PDF XV $18,000 + satín $4,500 + cristales $4,500 + tiara $1,800 + confección a medida $5,000 = $33,800 y sin tiara $32,000; asesor con Boda por defecto; Desfiles desde el menú filtra Runway, marca el menú y separa Próximo/Realizado; España sugiere EUR, EE. UU. USD, Japón ninguna; cita nueva registrada y su horario queda ocupado; cita ocupada y pasada rechazadas; cancelar desde Mi cuenta libera el horario; Backstage pinta las 8 secciones; prenda con código duplicado rechazada, prenda nueva aparece en el catálogo y se elimina; colección con prendas no se elimina (sin cambios); respaldo inválido rechazado sin cambios; encargo avanza una etapa y la entrega es terminal (pruebas del modelo). 1440, 1024 y 390 sin desbordes ni errores; 150 + 45 PASS. `?v=98`.
- Datos de prueba que quedan en el navegador: clienta «Prueba Etapa Cuatro» con la cita CIT-0004 cancelada (sesión cerrada); se limpian desde Backstage › Datos y respaldo.

## Ajustes 50 — Diseño a medida como estudio en tres columnas (referencia «Her Fashion»)
- Izquierda: «Configura tu vestido» con pestañas de texto por paso (Partida, Silueta, Tejido, Color, Detalles, Confección); sólo se ve el paso activo y «Siguiente: …» avanza. Centro: escenario fijo (sticky) con el boceto sobre un pedestal, riel de iconos por paso, conmutador Boceto/Foto (Foto sólo al partir de un diseño) y miniaturas de color, tejido y detalles. Derecha: «Tu look» con una fila por elección (icono o muestra, etiqueta, valor y precio; clic abre su paso), total, comprobaciones «Tu diseño», acciones, y «Recomendados para ti» (3 prendas de la misma división, primero la misma silueta y color; enlazan a `?base=`).
- Ruling: el desglose `dl` pasa a ser la lista «Tu look»; los montos salen de las mismas líneas de `casa.cotizar` — el total y las reglas no cambian (cotización del PDF sigue en 33,800/32,000) — coste si falla: un concepto nuevo del tarifario no tendría fila propia, aunque sí sumaría al total.
- Ruling: sin marcas ni tiendas reales de la referencia; el «AR/3D» se traduce en Boceto/Foto y el «360°» se omite (no hay modelo 3D).
- Si guardar falla por medidas, se abre el paso Confección. 1440 (3 columnas), 1024 (look abajo en 2 columnas) y 390 (escenario arriba) sin desbordes ni errores; 150 + 45 PASS. `?v=102`.

## Ajustes 51 — Estudio más limpio
- Se quitan el conmutador Boceto/Foto y las miniaturas de color y tejido del escenario.
- Los detalles se agrupan en una sola fila «Detalles extras» de «Tu look» (aparece al agregar el primero): nombres y suma de sus precios; los incluidos no suman. El total ya los contaba.
- Las tres columnas tienen la misma altura (clamp 600–860 px según la ventana); opciones y «Tu look» se desplazan por dentro. En 1024 opciones y escenario comparten alto y el look baja; en 390 todo apila. `?v=104`.

## Ajustes 52 — Diseño a medida con fondo oscuro
- Mientras la vista está abierta, `body:has(.view[data-view="a-medida"]:not([hidden]))` pinta un fondo grafito (#2B2E34 a #1A1C20) con un brillo dorado tenue; al salir vuelve el marfil (comprobado en el catálogo).
- Títulos y textos sueltos en marfil y dorado brillante; los paneles siguen marfil casi opacos. El vidrio claro (barra y botones claros) se vuelve marfil sólido en esta página, porque sobre el grafito se veía gris. 1440, 1024 y 390 sin desbordes. `?v=107`.

## Ajustes 53 — Bordes de la tercera columna y carrusel en anillo
- La tercera columna ya no se desplaza completa (sus esquinas se cortaban); ahora se desplaza el contenido de «Tu look» dentro de su panel y «Recomendados» queda fijo debajo. Las tres columnas siguen con la misma altura.
- «El proceso»: las dos fotos se cambian por `js/ui/anillo.js`, un carrusel en anillo 3D (referencia «Carousel 3D 01» de Rotion, vista sin sesión): 10 tarjetas verticales del catálogo en un cilindro inclinado en diagonal (rotateZ −14°, rotateX −12°) que gira solo (una vuelta cada 30 s). Se puede arrastrar con inercia y girar con las flechas; las tarjetas de atrás se oscurecen y sólo anima cuando está a la vista.
- Ruling: el anillo se arma en el primer `render` y no en `init`, porque en `init` los datos aún no están cargados (el primer intento dejó la página en blanco). `?v=112`; 150 + 45 PASS.

## Ajustes 54 — El proceso con franja curva (sustituye al anillo)
- A la usuaria no le gustó el anillo inclinado; se cambia por `js/ui/franja.js` (se borra `anillo.js`): 20 fotos del catálogo sobre un cilindro visto desde fuera, con las caras traseras ocultas, de modo que sólo se ve el arco del frente curvándose hacia las orillas, a todo lo ancho. Avanza solo hacia la izquierda (una vuelta por minuto); se arrastra con inercia (la foto sigue al dedo) y con flechas; sólo anima a la vista.
- Nuevo orden de la sección: ceja y título centrados arriba, franja, los tres pasos en tres columnas (una en celular) y el botón centrado.
- El radio sale de CSS con `tan()` (`--radio`), así funciona aunque la vista esté oculta al montarse. `?v=115`; 150 + 45 PASS.

## Ajustes 55 — Curva marcada en la franja y sin «Mis cotizaciones»
- La franja curva ahora se ve como la referencia: perspectiva igual al radio (`calc(var(--radio) * .95)`), así el centro queda alto y las orillas bajan en diagonal; 26 fotos para seguir cubriendo todo el ancho.
- Se quita la sección «Mis cotizaciones» de Diseño a medida (`pintarCotizaciones` y `#cfgQuotes`); las cotizaciones siguen en Mi cuenta y el aviso de guardado dice «La encuentras en Mi cuenta». `?v=117`.

## Ajustes 56 — Franja en diagonal
- La franja curva se inclina (`--inclinacion: -10deg`, −12° en celular, aplicada como `rotateZ` antes del giro): las fotos entran por la esquina inferior izquierda y salen por la superior derecha. Se da alto extra a la franja (`+20vw`, `+30vw` en celular) para que quepa la diagonal. 1440, 1024 y 390 sin desbordes. `?v=118`.

## Ajustes 57 — Franja a 5° y vuelta fuera de vista
- Inclinación suave de 5° (alto extra `+10vw`, `+14vw` en celular).
- 34 tarjetas (las fotos del catálogo se repiten en ciclo): el cilindro crece hasta que las fotos rebasan las orillas de la pantalla (de −323 a 1763 px en 1440) y dan la vuelta fuera de vista. 1440, 1024 y 390 sin desbordes. `?v=119`; 150 + 45 PASS.

## Ajustes 58 — Franja con escala progresiva hacia el centro
- `js/ui/franja.js` se reescribe: en lugar de un cilindro (cuya perspectiva casi no cambiaba el tamaño con un radio tan grande), cada foto se coloca según su distancia al centro `t`: escala `0.45 + 0.55 / (1 + 0.3·t²)` (100% al centro, 45% lejos) y posición = integral de la escala, para que siempre queden juntas sin huecos. Cada foto gira `9°·t` (tope 55°) hacia las orillas, con perspectiva en la pista, y sigue la inclinación de 5°. Las lejanas quedan fuera de la pantalla (de −1646 a 2923 px en 1440), donde dan la vuelta.
- En 1440 las alturas visibles van 280, 353, 409, 359 y 284 px. 22 fotos. `?v=120`; 150 + 45 PASS.

## Ajustes 59 — Franja sin cambio de tamaño
- `MINIMO = 1` en `js/ui/franja.js`: todas las fotos a escala 1 (posición lineal). Siguen el giro hacia las orillas, la inclinación de 5° y la vuelta fuera de vista. 1440, 1024 y 390 sin desbordes. `?v=121`.

## Ajustes 60 — Regreso a la primera franja (cilindro), de orilla a orilla
- A petición de la usuaria se revierten los Ajustes 55 a 59: `js/ui/franja.js` vuelve al cilindro visto desde fuera (caras traseras ocultas, sin inclinación ni escala), con 20 fotos y perspectiva de 2200 px (900 px en celular), la variante que ya cubría todo el ancho. Se borran del CSS las reglas de curva marcada, inclinación y franja 2D.
- Las fotos rebasan las orillas en los tres tamaños: −65 a 1507 px en 1440, −104 a 1131 en 1024 y −249 a 640 en 390. Sin desbordes. «Mis cotizaciones» sigue fuera de la página. `?v=122`; 150 + 45 PASS.

## Ajustes 61 — La franja sale de la página en cualquier ancho
- Causa: el ancho de foto tenía tope (340 px) y la perspectiva era fija, así que en pantallas más anchas que 1440 la franja terminaba antes de la orilla y se veía la vuelta.
- Ahora `--ancho: max(190px, 24vw)` sin tope y `perspective: calc(var(--radio) * 1.9)` (×1.3 en celular): radio y cámara crecen con la pantalla. 26 fotos para que el cilindro sea mayor y la vuelta quede bien fuera de vista.
- Las fotos rebasan las orillas: −385 a 2063 px en 1678 (ancho real del panel), −338 a 1779 en 1440, −256 a 1278 en 1024 y −420 a 815 en 390; también en 1920 y 2560. Sin desbordes. `?v=123`; 150 + 45 PASS.

## Ajustes 62 — Palomitas de «Tu diseño» alineadas
- Cada fila de «Tu diseño» es un flex con el círculo centrado verticalmente con el texto; la palomita pasa de dos bordes posicionados a mano a un SVG en máscara centrado dentro del círculo. Revisado con la lista ampliada 3.5×. `?v=124`.

## Ajustes 63 — Resultados de «Encuentra tu vestido» apilados
- En Asesor de estilo, cada tarjeta de resultado es `sticky` con desfase escalonado (1.1rem por puesto, 0.8rem en celular) y fondo marfil sólido: al hacer scroll se apilan como las tarjetas «Descubre la maison» de inicio. Las alternativas dejan de ser semitransparentes.
- Un espacio de 38vh al final de la lista (sólo si hay 2 o más resultados) deja subir también a la última. Posiciones finales en 1440: 110, 127 y 145 px.
- Ruling: en celular la tarjeta medía 761 px y, fija arriba, sus botones quedaban tapados; ahora va en horizontal (foto a un lado, botones apilados) y mide 329 px; en la foto sólo se ve el nombre del vestido (sin precio ni flecha, que ya están en el texto). `?v=128`; 150 + 45 PASS.

## Ajustes 64 — Panel izquierdo del asesor fijo
- El formulario ya era `sticky`, pero medía más que la pantalla y se movía con la página. En pantallas de más de 1100 px ahora tiene alto máximo `100vh − nav − 1.5rem`, desplaza su contenido por dentro (`overscroll-behavior: contain`) y la página del asesor pierde su margen inferior grande para que el panel no suba al final. Medido en 1440: el panel se queda en y=92 del principio al final; las tarjetas se apilan a la derecha. En tableta y celular el panel sigue en el flujo normal (no cabe al lado). `?v=130`.

## Ajustes 65 — «Encuentra tu vestido» fija; las tarjetas suben con el scroll
- Nuevo `js/ui/pila.js` (`montarPila`), conectado en `asesor.js` (al iniciar y en cada `render`; un `MutationObserver` vuelve a medir cuando cambian los resultados). En pantallas de más de 1100 px agrega `.is-pila` a `.asesor__layout`, alarga su alto (55% de pantalla de recorrido por tarjeta) y deja `sticky` las dos columnas: el formulario y `.asesor__salida` (alto de pantalla, `overflow: hidden`). Cada tramo de scroll sube la siguiente tarjeta con `transform` desde su lugar natural hasta quedar 18 px debajo de la anterior (curva suave).
- Medido en 1440: desde y=250 ambas columnas quedan en y=92 hasta el final; la segunda tarjeta sube entre y=250 y 700, la tercera entre 700 y 1221 (pila final en 366, 384 y 403). En 1024 y 390 no se activa (sigue el apilado `sticky` de Ajustes 63). Al salir y volver a la vista se reactiva. `?v=131`; 150 + 45 PASS.

## Ajustes 66 — Tarjeta del asesor más alta en modo fijo
- `pila.js` da a cada tarjeta `min-height` igual al alto libre del escenario (del borde superior de la primera al fondo de `.asesor__salida`, menos los escalones) y separa las siguientes con margen extra, para que la segunda arranque bajo el borde y no se vea hasta que sube. Se limpia al salir del modo fijo. Medido: 1440 → tarjetas de 465 px, la segunda empieza en 909 con el fondo en 876; 1920 → 1066 contra 1056. La pila final no cambia (366, 384, 403).

## Ajustes 67 — Contenido proporcional a la tarjeta alta y sombra completa
- En modo fijo (`.is-pila`) la foto ocupa todo el alto de la tarjeta (44% del ancho), el texto se centra en vertical y crecen el porcentaje (hasta 4.4rem), la barra, el precio, las razones y el espacio entre botones.
- La sombra se cortaba porque `.asesor__salida` (con `overflow: hidden`) dejaba sólo 0.6rem a los lados y 8 px abajo. Ahora deja 1.6rem a los lados y la tarjeta termina 52 px antes del fondo; las siguientes se separan 80 px extra para seguir ocultas. Medido en 1440: la segunda empieza en 922 con el fondo en 876 (1920: 1078 contra 1056); pila final 373, 390, 408 y el fondo de la última en 823. `?v=132`; 150 + 45 PASS.

## Ajustes 68 — El asesor muestra hasta 5 recomendaciones
- `asesor.js` llama `recomendar(..., { limite: LIMITE_RESULTADOS })` con `LIMITE_RESULTADOS = 5`.
- Ruling: el valor por defecto del modelo sigue en 3 — las pruebas existentes del caso normal (todas dentro del presupuesto, plan del 20 mar 2027) dependen de él — y se agregó la prueba «límite 5: cinco diseños distintos» (modelo 151/0, v2 45/0). Si se quisiera 5 en todo el modelo, habría que revisar esas aserciones.
- Verificado en 1440 con XV y 120 000 MXN: 5 tarjetas, cada una sube en su tramo (pila final 351, 370, 387, 405, 423), formulario fijo en y=92. En 390 las 5 se apilan con `sticky` (101–152). Sin desbordes ni errores nuevos.

## Ajustes 69 — Pila más separada, según el espacio disponible
- `pila.js`: el escalón ya no es fijo (18 px). Los escalones juntos usan ~1/4 del alto libre de la columna, entre 28 y 56 px cada uno; si el contenido de la tarjeta no cabe con ese escalón, se reduce hasta un mínimo de 14 px, para que la sombra (52 px abajo) nunca se corte.
- CSS: en modo fijo el contenido se ajusta al alto de pantalla (porcentaje `min(4.4vw, 6.2vh)`, espacios en vh), la foto ocupa 40% y los botones van en un renglón. En tableta y celular el desfase `sticky` pasa de 1.1/0.8rem a 1.9/1.4rem.
- Medido con 5 tarjetas: 1920×1080 escalón 41 px (pila final 347–511, fondo 1003 contra 1055); 1440×900 escalón 24 px (346–443, fondo 824 contra 875); 1280×800 escalón 14 px (poco alto disponible; fondo 731 contra 775); 390 escalón ~22 px. `?v=135`; 151 + 45 PASS.

## Ajustes 70 — La pila llega a la base del panel izquierdo
- `pila.js` mide el espacio hasta el borde inferior de `#advisorForm` (antes dejaba 52 px libres), así que la última tarjeta de la pila termina alineada con el panel. El recorrido usa `100vh − nav` (antes restaba 1.5rem).
- CSS: `.asesor__salida` baja hasta el borde de la pantalla con `padding-bottom: 1.5rem`, y esa franja queda para la sombra, que se acortó (`0 14px 24px -16px`, ~22 px hacia abajo) para caber completa. El formulario lleva `margin-bottom: 1.5rem` para que las dos columnas se suelten juntas al final de la página.
- Medido con 5 tarjetas: base de la pila contra base del panel → 1440: 876/876; 1920: 989/990; 1280×800: 775/775. Sin desbordes. `?v=137`; 151 + 45 PASS.

## Ajustes 71 — Menú: «Revista» en lugar de Savoir-faire, Desfiles y Journal
- `index.html`: las tres entradas del menú se reemplazan por una sola, «Revista» → `#/editorial` (las secciones siguen como filtros dentro de la revista).
- `menu.js` (`coincide`): «Revista» queda marcada como página actual en `#/editorial` con o sin `categoria` y en los artículos. Verificado: `?categoria=runway` → Revista activa; `#/catalogo` → ninguna. 151 + 45 PASS.

## Ajustes 72 — Revista estilo agenda editorial y hojear entre categorías
- Diseño (referencia de agenda de eventos): título grande condensado «La revista» (Antonio) con la sección activa a la derecha; búsqueda entre dos líneas con lupa; bandas oscuras con línea por grupo; filas con columna de fecha grande (día de la semana, número, mes y año; en técnicas, horas de taller), foto con filete dorado, título condensado en mayúsculas (una línea con elipsis), línea de datos con icono (lugar, horas o autoría), resumen a dos líneas, etiquetas con borde y flecha ↗ dorada. Toda la fila es el enlace a la ficha.
- Grupos: en «Todo», una banda por categoría; en Desfiles y Journal, por mes; en Savoir-faire, por dificultad (alta primero).
- Ruling: los registros editoriales no tienen foto; cada fila usa la de un diseño relacionado (o de su colección en eventos) y, si no hay, una estable del catálogo elegida por el id. No se tocó `data/editorial.json` ni el modelo.
- Nuevos `js/ui/revista-fila.js` y `js/ui/hojear.js`. Cambiar de categoría voltea una hoja por cada categoría de distancia (orden Todo, Savoir-faire, Desfiles, Journal): hacia adelante la página visible gira sobre su lomo izquierdo y deja ver la siguiente; hacia atrás la anterior regresa desde la izquierda. Primera y última hoja 640 ms, intermedias 430 ms; si se elige otra categoría a mitad, cambia el destino. Búsqueda, «Próximos/Realizados» y «Limpiar» no hojean. Siempre se anima.
- Verificado: Todo→Journal = 3 hojas en 1.8 s; Desfiles→Todo = 2 hojas hacia atrás; 1440, 1024 y 390 sin desbordes ni errores. La tarjeta de inicio y las fichas siguen con `editorial-card`. `?v=139`; 151 + 45 PASS.

## Ajustes 73 — Hoja curva y ondulada al hojear
- Referencia del usuario (pin «3D Book Portfolio Website Hero»; Pinterest pide sesión, sólo se leyó el título): hojas que se curvan como papel.
- `hojear.js`: la hoja se arma con 14 franjas verticales anidadas; cada una gira sobre el borde de la anterior. Ángulo de cada franja = giro base (0→−180°, curva suave) + curva que adelanta el borde libre hasta 72° a medio giro (t^1.6) + una ondulación leve de 6°. Cada franja se sombrea según qué tan de canto está (frente y dorso). Se anima con `requestAnimationFrame`; la primera posición se aplica antes de pintar (sin destello plano). 820 ms la primera y la última hoja, 520 ms las intermedias. La copia fija de debajo (al regresar) usa una sola franja.
- Se quitó el recorte horizontal del libro durante el hojeo para que se vea el dorso del lado izquierdo; medido sin scroll horizontal en 1440 y 390.
- El nombre de la pestaña del navegador sigue a la categoría al hojear. `?v=141`; 151 + 45 PASS.

## Ajustes 74 — Filtros de Desfiles bajo el buscador; dorso de la hoja liso
- `index.html`: `#editorialMoments` (Todos, Próximos, Realizados) sale del formulario y queda debajo de la línea inferior del buscador, alineado a la izquierda (`.revista__momentos`).
- Dorso de la hoja: las líneas venían del degradado repetido en cada franja y del sombreado distinto por franja. Ahora el dorso es de un color liso (#f3ede3) y su sombra es pareja en toda la hoja (según el giro base). Verificado a media animación, adelante y atrás. `?v=142`; 151 + 45 PASS.

## Ajustes 75 — Filtros de Desfiles arriba del buscador, a la derecha
- `index.html`: `.revista__filtros` envuelve las pestañas de categoría (izquierda) y `#editorialMoments` (derecha), en el renglón arriba del buscador. En celular los filtros bajan a su propio renglón, alineados a la derecha. Verificado en 1440, 1024 y 390 sin desbordes. `?v=143`.

## Ajustes 76 — Detalle de desfile estilo «runway experience»
- Referencia del usuario (pin «Runway Experience - Marc Jacobs»; se vio la miniatura): modelos recortados en fila, la elegida al frente y nítida, las demás detrás desenfocadas; número de look grande abajo a la izquierda.
- Nuevo `js/ui/pasarela.js` (`crearPasarela`). En `editorial.js`, los eventos usan `renderDesfile`: izquierda, etiquetas, título condensado, entrada, texto y contador «Look 01 de 06» con nombre y precio del diseño (enlazado a su ficha); derecha, la pasarela y debajo la sección de información (fecha, lugar, estado, colección y botones), en cuatro columnas. Técnicas y artículos no cambian.
- Looks = diseños públicos de la colección del evento (máximo 8; mínimo 3 figuras). Los anteriores quedan a la izquierda y los siguientes a la derecha (distancia circular), más pequeños, desenfocados y tenues. Cambian con las flechas, con ← → del teclado o con clic en una figura; clic en la figura del frente abre su ficha.
- Ruling: por ahora todas las figuras usan `img/vitrina/aurore-figura.png` (indicación del usuario); el nombre y el precio sí son los del diseño de cada look. Se quitó la rejilla «Diseños de la colección» del desfile porque los diseños ya están en la pasarela; queda «Más en Desfiles».
- Verificado en 1440, 1024 y 390 sin desbordes ni errores. `?v=146`; 151 + 45 PASS.

## Ajustes 77 — Pasarela en línea (no circular)
- `pasarela.js`: la fila es una línea que se aleja hacia el fondo (a la izquierda, cada look 17% más pequeño, más arriba, desenfocado y tenue); el look del frente queda a la derecha (64% del ancho). Al avanzar, el look del frente sale hacia el espectador (crece a 1.45, baja y se desvanece) y la fila da un paso al frente; al regresar, el look anterior reaparece al frente y la fila retrocede. Ya no da la vuelta: «←» se desactiva en el primer look y «→» en el último.
- Verificado en 1440 (01→02→01 y hasta 06 con «→» desactivada) y 390 sin desbordes ni errores. `?v=147`; 151 + 45 PASS.

## Ajustes 78 — Pasarela con más espacio, parallax y panel de vidrio
- Más espacio entre looks: cada paso hacia el fondo se desplaza 50% del ancho de la figura (antes 34%).
- Parallax por figura: cada imagen va dentro de `.desfile-figura__capa`, que se mueve según su profundidad (`--prof`, la del frente más, las del fondo menos) con el puntero sobre la escena (`--px`, `--py`) y con el scroll de la página. El oyente de scroll se quita solo cuando la escena sale del DOM.
- La columna izquierda es un panel de vidrio semitransparente (fondo blanco 62→34%, blur 18px, borde claro) con un halo dorado detrás para que el vidrio se note; se estira a la misma altura que la columna derecha (922 = 922 px en 1440). Título más chico dentro del panel.
- Verificado en 1440, 1024 y 390 sin desbordes ni errores. `?v=149`; 151 + 45 PASS.

## Ajustes 79 — La escena de la pasarela ocupa las dos columnas
- En escritorio (>1100) la escena va a todo lo ancho; el panel de vidrio (38% del ancho) flota encima a la izquierda, con la misma altura que la escena, y los looks del fondo se ven desenfocados a través del vidrio. El look del frente queda al 70% del ancho. La información del desfile pasa abajo, a todo lo ancho.
- En tableta y celular se apila: panel, escena e información.
- Verificado en 1440 (escena 90–846 y panel 113–824 px), 1024 y 390 sin desbordes ni errores. `?v=151`; 151 + 45 PASS.

## Ajustes 80 — Pasarela solo para desfiles realizados; bento para los próximos
- `renderArticle`: si el evento ya pasó usa la pasarela (`renderDesfile`); si es próximo usa `renderProximo`, un bento grid sin imágenes con: portada grafito (etiquetas, título, entrada), fecha (día grande, mes y año, día de la semana), cuenta regresiva «Faltan N días» (dorada), lugar, colección (enlace, temporada y número de diseños), descripción del desfile y acceso con el botón «Solicitar invitación». 4 columnas en escritorio, 2 en tableta y celular.
- Se quitó el botón «Ver la colección» de los eventos (la colección sigue enlazada en la información).
- Verificado: EVT-03 (próximo) muestra el bento; EVT-01 (realizado) la pasarela sin botones. 1440, 1024 y 390 sin desbordes ni errores. `?v=154`; 151 + 45 PASS.

## Ajustes 81 — La fila trasera de la pasarela queda visible
- Causa: los looks del fondo se iban a la izquierda y quedaban tapados por el panel de vidrio (y en celular se salían de la escena); además se desvanecían demasiado.
- `pasarela.js`: la fila se comprime hacia el fondo con una serie geométrica (`--f = -(1 - 0.6^d)`), multiplicada en CSS por `--alcance` (84% en escritorio, 135% en tableta, 80% en celular). Opacidad mínima 0.6 y desenfoque máximo 4.5px. Solo el look que sale por delante se desvanece.
- Escritorio: el look del frente al 76% y alto `min(76%, 600px)`; el más lejano empieza en 600 px y el panel termina en 580 px (1440). Celular: frente al 64% con 62% de alto.
- Verificado en 1440, 1024 y 390 sin desbordes ni errores. `?v=158`; 151 + 45 PASS.

## Ajustes 82 — Se revierte Ajustes 81; dorso visible al hojear la revista
- El usuario aclaró que «la parte trasera» era la de la hoja de la revista, no la pasarela. Se revirtió Ajustes 81 completo (pasarela como en Ajustes 78–80; se quitó su CSS).
- Causa: la hoja giraba sobre su borde izquierdo, así que al voltearse el dorso quedaba fuera de la pantalla (una franja medida en x = −235 px).
- `hojear.js`: ahora el lomo está al centro, como una revista abierta. Hacia adelante, la mitad derecha de la página actual gira sobre el lomo y cae a la izquierda; su dorso muestra la mitad izquierda de la página nueva, así que siempre se ve. Debajo, un recorte fijo conserva la mitad izquierda anterior hasta que la hoja la cubre. Hacia atrás es al revés: el dorso (mitad izquierda actual) se levanta y el frente (mitad derecha nueva) cae sobre la derecha. Se mantienen las franjas curvas, la onda y el sombreado; el dorso ya no se oculta la lista.
- Verificado con cuadros congelados a medio giro en 1440 (adelante y atrás); en 390, Journal → Todo sin desborde (máx. 0 px) ni errores. `?v=160`; 151 + 45 PASS.

## Ajustes 83 — «Limpiar» solo borra el texto del buscador
- `editorial.js`: el botón aplica `consulta.con({ texto: "" })` en lugar de una consulta vacía, así la categoría y el filtro de fecha se quedan; cancela la búsqueda pendiente. El botón solo aparece cuando hay texto.
- Verificado: en Desfiles › Realizados, buscar «jardin» y limpiar regresa a `#/editorial?categoria=runway&momento=realizados` con «Realizados» activo; sin errores. 151 + 45 PASS.

## Ajustes 84 — Sin botón «Limpiar» en la revista
- Se quitó `#editorialClear` (HTML y `editorial.js`): la X nativa del campo de búsqueda hace lo mismo, porque vaciar el campo dispara `input` y aplica `consulta.con({ texto: "" })`, conservando categoría y fecha.
- Verificado en Desfiles › Realizados: con «jardin» y luego vacío, regresa a `categoria=runway&momento=realizados` sin errores. 151 + 45 PASS.

## Ajustes 85 — Asesor: al cambiar un filtro, la pila se desapila y entra sólo la primera
- `pila.js` exporta `cambiar(actualizar)`: con Web Animations, las tarjetas actuales bajan a su lugar y se desvanecen (de la de arriba a la primera, 70 ms entre cada una); luego se actualiza la lista, se vuelve a medir, el scroll regresa al inicio de la pila si estaba adentro, y sólo la nueva primera tarjeta cae a su lugar (56 px, escala .97 → 1). Las demás esperan su turno en el scroll. En tableta y celular (sin pila) todas salen y entran escalonadas. Mientras anima, `pintar()` no toca los transform; si llega otro cambio, se aplica el último al terminar.
- `asesor.js`: `calcular()` pinta los resultados dentro de `pila.cambiar(...)`.
- Verificado en 1440: con la pila a la mitad (3 tarjetas arriba), cambiar el evento desapila, regresa el scroll a 232 (inicio) y muestra sólo «Bianca»; al bajar, la pila se vuelve a armar. En 390 sin desborde ni errores. 151 + 45 PASS.

## Ajustes 86 — Sin salto de página al reapilar en el asesor
- Causa del parpadeo: `cambiar()` regresaba el scroll al inicio de la pila, y la página subía de golpe (el título aparecía bajo el menú).
- `pila.js`: ya no se mueve el scroll. Se guarda un `desfase` = scroll actual − inicio de la pila (sólo si la sección está fija en ese momento); la pila cuenta su avance desde ahí y su alto crece lo mismo, así la primera tarjeta queda sola y las demás suben al seguir bajando. Si el usuario sube por encima de la sección, el desfase vuelve a 0.
- Verificado en 1440: durante todo el cambio el formulario se queda en y = 92 px en cada cuadro; al bajar 1.5 tramos se apilan 2 tarjetas desde el nuevo inicio; tras subir al tope y bajar 1.2 tramos la pila se comporta como al principio. Sin errores. 151 + 45 PASS.

## Ajustes 87 — Al reapilar sólo queda la primera tarjeta (también en la pila CSS)
- Causa: el panel del navegador mide 893 px, así que ahí no corre la pila JS (>1100) sino la pila CSS (sticky, Ajustes 63). Si el usuario estaba dentro de la lista, al cambiar los resultados todas las tarjetas nuevas quedaban apiladas al instante, y además entraban todas escalonadas.
- `pila.js`: sólo la primera tarjeta anima su entrada en ambos modos. En la pila CSS, `separarFlujo` empuja la segunda tarjeta (con margin-top) hasta 24 px debajo del borde inferior de la pantalla, midiendo su posición natural con `position: static`; las demás suben a la pila con el scroll. El empuje se quita cuando la lista sale de la vista por abajo, y `medir()` lo respeta.
- Ruling: la vista del asesor lleva `overflow-anchor: none` (vistas.css). Con el anclaje de scroll de Chrome, el empuje bajaba la página lo mismo (+1996 px) y todo seguía apilado; ponerlo en `html` o en la lista no bastaba. Costo si está mal: perder el anclaje automático en esa vista cuando cambian contenidos arriba del viewport (no ocurre en esta vista).
- Verificado: en 893 px la segunda queda en 991 px (pantalla de 967) y al bajar suben de una en una; en 1440 las demás quedan bajo el recorte (914 > 900); en 390, en 868 (pantalla de 844). Sin saltos de scroll ni errores. `?v=162`; 151 + 45 PASS.

## Ajustes 88 — Técnicas y artículos con diseño de hoja sobre foto desenfocada
- Referencia del usuario (artículo tipo blog): hoja clara con esquinas redondeadas sobre la foto desenfocada; «volver» arriba a la izquierda, título grande a la derecha, fila de datos (autoría con distintivo, categoría y fecha), línea, foto grande redondeada y el texto en una columna angosta y centrada con subtítulos.
- `editorial.js`: `renderHoja` para `Tecnica` y `Articulo` (los eventos siguen con pasarela o bento). La foto es la de su diseño relacionado o, si no tiene, una del catálogo elegida de forma estable por id (`prendaDeFila`). Datos: autoría (técnicas: «Atelier Maison Aurélie»; distintivo con iniciales, sin fotos de personas), categoría y fecha (técnicas: horas y dificultad). Texto: entrada, cuerpo, un subtítulo («En el taller» con horas y dificultad, o «Temas» con las etiquetas) y el botón «Diseña el tuyo». «Diseños relacionados» y «Más en …» quedan dentro de la hoja.
- La hoja es el propio `article.articulo` con la clase `articulo--hoja` (se oculta el «volver» de siempre). Ruling: el fondo desenfocado es un `div` fijo al inicio de la vista y no va dentro de la hoja, porque el backdrop-filter de la hoja volvería relativo a ella cualquier `position: fixed`.
- Verificado con TEC-02 y ART-06 en 1440, 1024 y 390 sin desbordes ni errores; EVT-01 sigue con su diseño y sin fondo. `?v=164`; 151 + 45 PASS.

## Ajustes 89 — Técnicas y artículos con la segunda referencia (estilo blog)
- El usuario prefirió otra referencia. Se quitó el fondo desenfocado y la hoja de vidrio de Ajustes 88 (JS y CSS).
- `renderHoja`: foto grande redondeada arriba (2:1; 4:3 en celular). Debajo, dos columnas: a la izquierda el contenido (categoría en una píldora, título, «Por …» con distintivo de iniciales y la fecha a la derecha, entrada, línea y el cuerpo con subtítulo); a la derecha una columna fija al hacer scroll con la tarjeta «No te pierdas nada» y «Comparte este artículo». En pantallas de 900 px o menos todo va en una sola columna.
- Ruling: la suscripción es un prototipo. Valida nombre y correo y agradece con `textContent`, pero no envía ni guarda nada (lo dice el mensaje), por la regla del PDF de no almacenar datos. Compartir usa «Copiar enlace», el menú del dispositivo (si existe `navigator.share`) y «Enviar por correo»; no lleva íconos de X, LinkedIn ni Instagram, por la regla de no usar marcas sin autorización. Los subtítulos no van numerados (regla del proyecto).
- Verificado: ART-06 y TEC-02 en 1440, 1024 (600 + 260 px) y 390 sin desbordes ni errores; la validación muestra «Escribe tu nombre.», «Escribe un correo válido.» y el agradecimiento, y no hay claves nuevas en localStorage. `?v=166`; 151 + 45 PASS.

## Ajustes 90 — Asesor: fichas de archivero en lugar de pila por scroll
- Pedido: quitar el apilado de las tarjetas al hacer scroll; las tarjetas empiezan colapsadas y la que tiene el cursor se abre «como archivos»; la columna mide lo mismo que el formulario; al cambiar un filtro todas se apilan con animación, no sólo la primera.
- Se borró `js/ui/pila.js` y su CSS dejó de aplicar (ya no se agrega `.is-pila`). Nuevo `js/ui/archivo.js` con `montarArchivo({lista, selector})` y `cambiar(actualizar)`: las fichas viejas salen de abajo hacia arriba (bajan 24 px y se desvanecen, 360 ms, 50 ms entre cada una); luego las nuevas caen una sobre otra (−46 px a 0, 560 ms, 110 ms entre cada una). Si llega otro cambio durante la animación, se aplica al terminar.
- `asesor.js`: cada ficha lleva una pestaña (número, nombre, «La más afín» o «También para ti» y el % de coincidencia) y debajo el contenido de antes (tarjeta, puntaje, precio, razones y acciones). Las fichas son enfocables (`tabindex=0`), así que con teclado o con un toque también se abren.
- CSS (Ajustes 90): el formulario ya no es sticky y la columna se estira a su altura. Las fichas reparten el alto entre sí con flex; al pasar el cursor, la ficha se abre (`flex-grow: 1`) y las demás quedan en su pestaña de 59 px. El contenido de las cerradas está oculto (opacidad 0). En una columna (≤1100 px) las fichas miden 3.7rem y la abierta `min(30rem, 72vh)` (en celular, `min(34rem, 76vh)`).
- Ruling: «inicialmente colapsadas» con «misma altura que el formulario» se resolvió así: sin cursor encima, las fichas se reparten el alto en franjas iguales que sólo muestran su pestaña; con el cursor, una ficha se abre y las demás se cierran. Si se prefiere que una quede abierta de inicio, es una regla de CSS.
- Corregido: la regla que cerraba las fichas ganaba en especificidad a la que abría la ficha con el cursor; se agregó `:not(:hover, :focus-within)`. En celular la pestaña no ocupaba todo el ancho por un `align-items: start` viejo. Se mantiene `overflow-anchor: none` en la vista.
- Verificado: a 1440 el formulario y la columna miden lo mismo (322 a 1106 px); al pasar el cursor, las alturas son 59/340/59/59/59. La animación al cambiar a «Boda» se ve (las viejas en 0 a los 800 ms, las nuevas entrando escalonadas). A 1024 la abierta mide 480 px y a 390, 544 px. Sin desbordes ni errores. `?v=171`; 151 + 45 PASS.

## Ajustes 91 — Fichas cerradas con las esquinas de abajo rectas
- Pedido: que las fichas colapsadas no tengan redondeadas las esquinas de abajo. Las cerradas usan `border-radius: 18px 18px 0 0`; la abierta (con el cursor o el foco) vuelve a `18px`, con una transición de .4 s. Verificado a 1440: la abierta tiene 18px y las cuatro cerradas «18px 18px 0 0»; sin errores. `?v=172`. Es sólo CSS; las pruebas no cambian.

## Ajustes 92 — Asesor sin botón «Ver recomendaciones»; la última ficha abierta por defecto
- Se quitó el botón «Ver recomendaciones» de `index.html`, porque los resultados ya se actualizan solos con cada cambio. El manejador `submit` del formulario se queda.
- Cuando ninguna ficha tiene el cursor ni el foco, la última (la que el usuario marcó, «Margaux») queda abierta con su información y sus esquinas redondeadas, también justo después de cambiar un filtro. Las demás muestran sólo su pestaña. Con el cursor sobre otra ficha, esa se abre y la última se cierra.
- Verificado: alturas 59/59/59/59/340 a 1440 (formulario y columna de 784 px), 59…/480 a 1024 y 59…/544 a 390. No queda botón submit, sin desbordes ni errores. `?v=173`; 151 + 45 PASS.

## Ajustes 93 — Formulario del asesor más limpio
- Se quitaron del formulario: la nota de favoritos («… aún no tiene favoritos»), los tres «(opcional)» (fecha, siluetas, color) y el texto de pesos. Se quitaron también `favoritosNota`, la línea que escribía los pesos y el import de `PESOS`. `aria-describedby` del formulario ya no apunta al texto de pesos. Los «(opcional)» de la cita no se tocaron.
- «No se recargan las tarjetas» al marcar «Aprender de mis favoritos»: se probó con clic real y por script. El evento `change` sí recalcula y las 5 fichas se animan (salen y entran). El resultado sale igual porque el perfil activo (Valeria Ortiz) no tiene favoritos. Queda pendiente que el usuario aclare qué esperaba.
- Verificado a 1440: 0 «opcional», sin nota ni pesos, formulario y columna de 739 px, sin errores. `?v=174`; 151 + 45 PASS.

## Ajustes 94 — «Aprender de mis favoritos» marca los filtros; aire bajo el asesor
- Al marcar la casilla, `aplicarFavoritos()` marca las siluetas y las gamas de color (`familiaDeColor`) de los diseños favoritos públicos del perfil activo. Sólo marca las que existen como filtro y no desmarca nada. Después recalcula como cualquier otro cambio. Sin perfil, muestra el aviso «Inicia sesión para usar tus favoritos.»; sin favoritos, «<nombre> aún no tiene favoritos.». Al desmarcar la casilla no se tocan los filtros.
- `.asesor__layout` lleva `padding-bottom: clamp(2.5rem, 5vw, 4rem)` para que no se corten las sombras del formulario ni del fichero.
- Verificado a 1440 con un favorito temporal (NOV-06, Margaux): quedaron marcados «Clásico» y «blancos». El favorito se quitó al terminar y Valeria vuelve a tener 0 favoritos. El relleno es de 64 px (formulario a 811, contenedor a 875) y no hay errores. `?v=175`; 151 + 45 PASS.

## Ajustes 95 — Fichero más alto y formulario con la misma línea base
- En escritorio (≥1101 px) `.asesor__salida` tiene `min-height: 980px`. La ficha abierta mide 536 px y su contenido ya no se corta (`scrollHeight` igual a `clientHeight`).
- El formulario no se estiraba porque Ajustes 64 le ponía `position: sticky` y `max-height` con desplazamiento interno. Ahora es `position: static; max-height: none; overflow: visible`, se estira con la fila y el contenido queda arriba (`align-content: start`).
- Verificado a 1440: formulario y fichero terminan los dos en y = 860. A 1024 y 390 no hay desbordes ni errores. Es sólo CSS (`?v=177`).

## Ajustes 96 — Se deshace Ajustes 95; el contenido de la ficha se escala a su alto
- A pedido del usuario se quitó el bloque de Ajustes 95: ya no hay `min-height: 980px` y el formulario vuelve a como estaba en Ajustes 64. Los dos miden otra vez 739 px a 1440.
- `.advisor-result__contenido` es un contenedor de tamaño (`container-type: size`). El puntaje, el precio, las razones, los espacios y los botones usan `clamp(…, N cqh, …)`, así que se achican o crecen con el alto de la ficha abierta y caben sin cortarse.
- Verificado: el cuerpo termina 19 px antes del borde inferior del contenido a 1440, 1024 y 390, sin desplazamiento interno, sin desbordes y sin errores. Es sólo CSS (`?v=178`).

## Ajustes 97 — Fichero un poco más alto
- En escritorio (≥1101 px), `.asesor__salida` tiene `min-height: 860px` (antes ~739; en Ajustes 95 era 980). El formulario se estira hasta la misma línea base (`position: static; max-height: none`). El contenido sigue escalado con cqh (Ajustes 96).
- Verificado a 1440: formulario y fichero terminan los dos en y = 931; la ficha abierta mide 417 px (antes 297) y su cuerpo queda 19 px dentro. A 1024 y 390 no hay desbordes ni errores. Es sólo CSS (`?v=179`).

## Ajustes 98 — Espiral de vestidos junto al formulario de citas
- Referencia del usuario (video de 5.7 s): tarjetas en una hélice 3D que gira sobre su eje vertical. Se aplicó en «Agenda tu cita», la vista con el formulario y una columna libre al lado. Los fotogramas se sacaron con un script Swift/AVFoundation en el scratchpad, porque no hay ffmpeg.
- Nuevo `js/ui/espiral.js`: `crearEspiral(prendas)` arma 22 tarjetas (9 por vuelta) con las fotos del catálogo activo (`resizeImage` a 320). Cada tarjeta lleva `--angulo` y `--altura`. CSS: `perspective` en `.espiral`, el `.espiral__eje` con `preserve-3d` gira con `rotateY` (26 s, infinito, siempre corre) y cada tarjeta lleva `translateY(altura·paso) rotateY(ángulo) translateZ(radio)`. Es decorativa (`aria-hidden`).
- `index.html`: la ceja y el h1 quedaron dentro de `.citas__escena > .citas__titulo`, encima del centro de la espiral, con un velo de vidrio ligero; los datos del atelier siguen debajo. `citas.js` arma la espiral en el primer `render`, porque en `init` todavía no existe la casa (`getCasa()` es null). Ese primer intento dejó la página en blanco y se corrigió.
- Verificado en 1440, 1024 y 390: 22 tarjetas girando, título centrado sobre la espiral, datos debajo, sin desbordes ni errores. `?v=181`; 151 + 45 PASS.

## Ajustes 99 — Citas: muro de 3 columnas en movimiento en lugar de la espiral
- A pedido del usuario se deshizo la espiral de Ajustes 98 (se borró `js/ui/espiral.js` y su CSS). En su lugar: tres columnas de fotos como las del catálogo, que se mueven solas y sin fin; las de las orillas bajan y la del centro sube.
- Nuevo `js/ui/muro.js`: `crearMuro(prendas)` devuelve 3 columnas con 5 fotos distintas cada una, repetidas dos veces en la pista. La animación (48 s, lineal, infinita, siempre corre) recorre `-(50% + medio espacio)`, que es exactamente un ciclo, así que no hay salto.
- `index.html`: `.citas__info` lleva `#citasMuro` (decorativo) y encima `.citas__vidrio` con la ceja, el h1 y los datos del atelier, con fondo de vidrio esmerilado (blur 18 px). El vidrio mide `min(78%, 440px)`, así que las orillas del muro se ven.
- El muro ocupa toda la columna izquierda: en escritorio se extiende hasta la orilla izquierda de la ventana (`margin-left` negativo igual al margen de la página) y hasta donde empieza el espacio antes del formulario; es sticky y mide el alto de la ventana menos la barra. En una columna (≤1100 px) ocupa todo el ancho.
- Verificado: las pistas se mueven ±37.6 px en 1.5 s en sentidos opuestos (orillas abajo, centro arriba). Muro de 0 a 570 px a 1440. Sin desbordes ni errores en 1440, 1024 y 390. `?v=182`; 151 + 45 PASS.

## Ajustes 100 — Muro de borde a borde, más lento; vidrio a la altura del formulario
- En escritorio, `.citas__info` cancela con márgenes negativos el relleno superior e inferior de `.pagina` y lo vuelve a poner como padding. Así el muro va de la orilla de arriba de la página a la de abajo (0 a 1412 a 1440) y ya no es sticky.
- Las pistas tardan 110 s por ciclo (antes 48). Cada columna lleva 8 fotos repetidas dos veces, para que media pista (1918 px) cubra todo el alto de la columna.
- `.citas__vidrio` ocupa el alto de la fila, que es el del formulario (156 a 1300, igual que el formulario). Mide `min(86%, 520px)` de ancho y es más traslúcido (fondo .34, blur 9 px). Su contenido va en `.citas__vidrio-contenido`, sticky, para que acompañe el scroll. La ceja y los rótulos usan el dorado de texto #856A2C para que se lean sobre el vidrio. En una columna (≤1100 px) el vidrio mide `min(90%, 540px)`.
- Verificado en 1440, 1024 y 390 sin desbordes ni errores. `?v=185`; 151 + 45 PASS.

## Ajustes 101 — Vidrio de citas con alto fijo y posición fija
- En escritorio el vidrio es sticky (`top: nav + 1.5rem`) y mide `min(640px, 100vh − nav − 3rem)`, con el contenido centrado en vertical. Su orilla izquierda está a `--sangrado` de la ventana, la misma distancia que hay entre la orilla derecha del formulario y la ventana (112 px a 1440), y llega hasta el borde de su columna (ancho `calc(100% − --sangrado)`).
- Corregido: el sticky no funcionaba porque `.citas__info` tenía `overflow: hidden`, que lo vuelve contenedor de scroll; se cambió a `overflow: clip`. Además, el `width: min(86%, 520px)` de Ajustes 100 seguía aplicando y centraba el vidrio; ahora el ancho es explícito.
- Verificado a 1440: el vidrio va de 112 a 570 px, empieza en y = 156 igual que el formulario y se queda en y = 116 mientras haces scroll hasta el final. En 1024 y 390 sigue como antes (sin sticky), sin desbordes ni errores. Es sólo CSS (`?v=188`).

## Ajustes 102 — Muro hasta el centro; vidrio a la altura del formulario con texto que acompaña el scroll
- `.citas__muro` mide `50vw` desde la orilla izquierda (0 a 720 a 1440) con `overflow: hidden`, así que pasa por detrás del borde izquierdo del formulario. `.citas__info` vuelve a `overflow: visible` y `.citas__form` va encima (`z-index: 2`).
- `.citas__vidrio` deja de ser sticky: ocupa el alto de la fila, igual que el formulario (156 a 1300). Lo que es sticky ahora es su contenido (`top: nav + 2.5rem`), que baja con el scroll para que el vidrio no se vea vacío. Se mantiene el margen izquierdo `--sangrado` (112 px), igual al margen derecho del formulario.
- Verificado a 1440: el texto pasa de y = 191 a y = 632 al hacer scroll de 500 px. Sin desbordes ni errores en 1440, 1024 y 390. Es sólo CSS (`?v=189`).

## Ajustes 103 — Vidrio de citas sin fondo; texto legible
- `.citas__vidrio` ya no tiene fondo, desenfoque ni sombra; sigue midiendo lo mismo que el formulario y su texto sigue siendo sticky.
- Para que se lea sobre las fotos en movimiento: `.citas__vidrio-contenido::before` es un rectángulo marfil (.9) muy desenfocado (blur 26 px) detrás del texto, sin bordes visibles, y los textos llevan un halo marfil (`text-shadow`). `isolation: isolate` mantiene el resplandor detrás del texto; en una columna el contenido es `position: relative`.
- Corregido durante la verificación: el primer `position: relative` anulaba el sticky del texto; ahora sólo aplica en ≤1100 px. El primer resplandor (degradado radial) era muy débil y se reforzó.
- Verificado a 1440 (también con scroll) y a 390: el texto se lee, las fotos se ven alrededor, sin desbordes ni errores. Es sólo CSS (`?v=191`).

## Ajustes 104 — Texto de citas sin fondo
- Se quitó el resplandor marfil (`::before { content: none }`); el texto va directo sobre el muro y sólo conserva el halo marfil de las letras (`text-shadow`).
- Nota: sobre fotos oscuras o con mucho detalle (p. ej., la de la novia con globos) el texto pierde contraste. Se le avisó al usuario y queda a su decisión. Es sólo CSS (`?v=192`). El error de la consola era de una carga vieja (Ajustes 98).

## Ajustes 105 — Citas: formulario a la izquierda, muro y texto a la derecha
- En escritorio (≥1101 px): columnas `1.2fr .8fr`, el formulario con `order: -1` y el sangrado reflejado (`.citas__info` con margen derecho negativo, el muro anclado a la derecha con `50vw` y el texto con margen derecho `--sangrado`). En 1024 y 390 el orden no cambió (datos arriba, formulario abajo).
- Verificado a 1440: formulario de 112 a 798, muro de 720 a 1440 (pasa por detrás de la orilla derecha del formulario), texto de 870 a 1328, con 112 px a la orilla igual que el formulario; alturas iguales (156 a 1300). Sin desbordes. Es sólo CSS (`?v=193`).

## Ajustes 106 — Citas: muro a la izquierda detrás del formulario, texto a la derecha
- Corrige el 105 según el usuario: el muro no acompaña al texto, sino que se queda del lado izquierdo detrás del formulario. En escritorio, `.citas__muro` se ancla a `.pagina.citas` (`.citas__info` es `static`) y va de la orilla izquierda de la ventana al centro (`50vw`), de arriba abajo de la página. El formulario queda encima (`z-index: 2`).
- El texto sigue a la derecha sobre el fondo marfil, a 112 px de la orilla y con el sticky que acompaña el scroll.
- Verificado: a 1440 el muro va de 0 a 720 y de 0 a 1412, el formulario de 112 a 798 y el texto de 906 a 1293 (y = 191 → 632 con 500 px de scroll); a 1280 el muro va de 0 a 640. Sin desbordes en 1440, 1280 y 390. Es sólo CSS (`?v=194`).

## Ajustes 107 — Muro de citas: de animación automática a pasos con el scroll
- Se quitó la animación automática (`.muro__pista` y `.muro__columna--baja .muro__pista` con `animation: none`; la segunda regla hacía falta porque `animation-name: muro-baja` tenía más especificidad).
- Nuevo `activarMuro(contenedor)` en `js/ui/muro.js`, llamado desde `citas.render` y protegido por `data-muro-activo` para no registrarse dos veces. Cada 110 px de scroll, cada columna avanza una foto con efecto snap (transición de 700 ms, `cubic-bezier(.7,0,.25,1)`): al bajar, las orillas bajan y el centro sube; al subir, al revés. Pasos seguidos se encolan (uno pendiente como máximo). La posición se reacomoda sin transición dentro de [1, 8], así que el muro no se acaba. Al cambiar el tamaño de la ventana se recoloca, y no reacciona si la vista está oculta.
- Verificado: a 1440 cada foto mide 308 px; quieto sin scroll; con 130 px de scroll las orillas pasan de −1232 a −924 y el centro a −1540; al regresar se invierte; tras una ráfaga quedan en múltiplos exactos de 308. A 390 también da un paso (166 px) y no desborda. Sin errores. Pruebas: modelo 151/0, v2 45/0. CSS `?v=196`.

## Ajustes 108 — Formulario de citas en grafito; muro detrás del formulario en pantallas chicas
- `.citas__form.panel-vidrio` con fondo `rgba(43,46,52,.9)`, desenfoque y `color-scheme: dark` en todas las medidas. Etiquetas, notas, campos, flecha del select, opciones, horarios (el elegido conserva el dorado con texto grafito), errores, referencia y aviso se pasaron a tonos claros; el enlace y la ceja van en dorado #C6A75E.
- En ≤1100 px: `.citas__info { display: contents }`, así el texto ocupa el área "texto" sobre marfil y el muro comparte el área "form" con el formulario (`contain: size` para que no estire la fila, y márgenes negativos para llegar de orilla a orilla y sobresalir abajo). El formulario va encima (`z-index: 1`). El primer margen superior del muro tapaba la última línea del texto en 1024; se redujo a `clamp(.75rem,2vw,1.25rem)`.
- Verificado: a 390 el texto va de 112 a 489, el muro de 501 a 2055 de orilla a orilla y el formulario encima; a 1024 el texto termina en 473 y el muro empieza en 493; a 1440 no cambió el acomodo. Sin desbordes ni errores. Es sólo CSS (`?v=198`).

## Ajustes 109 — Túnel de fotos en el asesor vacío
- Nuevo `js/ui/tunel.js` con `crearTunel(prendas, texto)`: cuatro paredes 3D (`perspective: 520px`, 380 px en ≤720) con cuadrícula fina grafito al 9 % y el fondo que se desvanece con `mask-image`. Tres fotos del catálogo por pared viajan del fondo hacia quien mira (15 s, en bucle, con retrasos repartidos). El texto del centro, «Elige el tipo de evento para empezar.», va en Oranienbaum con halo marfil. Las paredes llevan `aria-hidden`.
- `asesor.render` agrega el túnel una sola vez como hermano de `#advisorResults` (`getCasa()` sólo existe en render). Cuando no hay evento, el resumen queda vacío para no repetir el texto. CSS: el túnel sólo se muestra con `.asesor__salida:has(> #advisorResults:empty)`, y la lista y el resumen vacíos se ocultan.
- Verificado: a 1440 el túnel mide 788×860 con 12 fotos cargadas; al elegir un evento salen las 5 fichas y el túnel se oculta, y al quitarlo vuelve. Sin desbordes en 1440, 1024 y 390 (a 390 mide 416 px de alto). Sin errores. Pruebas: modelo 151/0, v2 45/0. CSS `?v=199`.

## Ajustes 110 — El archivero llega desde el fondo del túnel
- `montarArchivo` acepta `fondo: () => elemento`; el asesor le pasa el `.tunel`. Si la lista está vacía y el túnel se ve, `cambiar` usa `emerger` en lugar de la caída de fichas: la salida toma `.is-emergiendo`, el túnel queda absoluto detrás y la lista crece desde su centro (`scale(.16)` con desenfoque → `scale(1)`, 1150 ms, `cubic-bezier(.55,0,.25,1)`) mientras el túnel se acerca (`scale(1.25)`) y se desvanece. Los cambios posteriores conservan la animación de fichas de siempre.
- Verificado a 1440: ancho de la lista 0 → 129 (350 ms) → 290 (650 ms) → 716 (1050 ms) → 772; el túnel está visible durante el crecimiento y al final se oculta y se quita la clase. Pruebas: modelo 151/0, v2 45/0. CSS `?v=200`.

## Ajustes 111 — Asesor: sin «Empezar de nuevo»; volver a tocar el evento reinicia; controles bloqueados sin evento
- Se quitó `#advisorReset` (y su `.asesor__acciones`) del HTML y su listener.
- `empezarDeNuevo()`: un clic en el chip del evento que ya está marcado (se detecta en `click`, que llega antes de `change`; con un radio ya marcado no hay `change`) desmarca el evento y los colores, limpia la fecha, deja el presupuesto en 40 000 y apaga los favoritos. Vuelven el túnel y el formulario bloqueado.
- `actualizarBloqueo()` (al inicio de `calcular`): sin evento, todos los campos salvo los chips de evento quedan `disabled`; el formulario toma `.is-sin-evento` (grupos al 45 % y cursor `not-allowed`).
- Ruling: se quitó el valor por defecto «Boda» en `init`. Sin evento guardado, el asesor empieza vacío con el túnel. Cuesta que la primera visita no muestre fichas hasta elegir un evento, que es lo que se pidió.
- Verificado a 1440: al cargar sin evento, fecha, rango, chips y favoritos quedan deshabilitados y no hay fichas; al elegir XV se habilitan y salen 6 elementos (plan y 5 fichas); al cambiar a Gala siguen habilitados; al volver a tocar Gala todo se reinicia. Sin errores. Pruebas: modelo 151/0, v2 45/0. CSS `?v=201`.

## Ajustes 112 — Galería bento al pie de Mi cuenta
- `crearGaleria(prendas)` en `js/views/mi-espacio.js`: 7 fotos distintas (colección de novia, prendas del catálogo, taller y tela) sin texto, con `aria-hidden` y `alt=""`, cargadas con `loadImage` y `loading="lazy"`. Se agrega una sola vez en `render`, al final de `.pagina.cuenta`, y se ve con o sin sesión.
- CSS: cuadrícula de 4 columnas con filas de `clamp(150px,15vw,220px)` y `grid-auto-flow: dense`; pieza 1 de 2×2, pieza 3 de 1×2, pieza 6 de 2×1; esquinas de 18 px, sombra suave y acercamiento lento al pasar el cursor. En ≤720, 2 columnas con filas de 140 px.
- Verificado: a 1440 mide 976×680 con las 7 imágenes cargadas; sin desbordes en 1440, 1024 y 390; sin errores. Pruebas: modelo 151/0, v2 45/0. CSS `?v=202`.

## Ajustes 113 — Se quitó la galería bento de Mi cuenta
- A petición del usuario se revirtió por completo el Ajustes 112: `crearGaleria`, sus imports (`loadImage`, `siteImages`, `resizeImage`), la llamada en `render` y el bloque CSS. Verificado: Mi cuenta carga sin galería y sin errores. Pruebas: modelo 151/0, v2 45/0. CSS `?v=203`.

## Ajustes 114 — Pie con marquesina infinita «Maison Aurélie»
- El sitio no tenía pie. Se agregó `<footer class="pie">` después de `</main>`, con un texto oculto «Maison Aurélie» para lectores de pantalla y una marquesina `aria-hidden`: la pista lleva dos veces un grupo de 4 nombres separados por rombos dorados y se anima de `translateX(0)` a `-50%` en 42 s, lineal e infinita; se pausa al pasar el cursor.
- Estilo: fondo grafito #2B2E34; nombre en Oranienbaum, en mayúsculas, `clamp(3rem,9vw,8rem)`; uno de cada dos nombres va sólo en contorno marfil. En Backstage el pie se oculta (`body:has(.view--admin:not([hidden]))`).
- Ruling: se escribe «Aurélie» con acento, como el resto de la marca, aunque el usuario lo escribió sin él. Si lo quería sin acento, es cambiar un texto.
- Verificado: a 1440 el pie mide 224 px, la pista avanza unos 103 px/s y el grupo mide 4321 px (cubre de sobra la pantalla); a 390 el grupo mide 1665 px; se oculta en Backstage y se ve en el catálogo. Sin desbordes en 1440, 1024 y 390; el único error de la consola es de una carga vieja. CSS `?v=204`.

## Ajustes 115 — La marquesina del pie sólo en Mi cuenta
- `.pie { display: none }` en general y `body:has([data-view="mi-espacio"]:not([hidden])) .pie { display: block }`; sustituye la regla que la ocultaba en Backstage. Verificado: se ve en `#/mi-espacio` y se oculta en inicio, catálogo, citas y Backstage. Es sólo CSS (`?v=205`).

## Ajustes 116 — El pie de Mi cuenta siempre pegado abajo (y pestañas de la cuenta en celular)
- `.pie { position: sticky; bottom: 0; z-index: 5 }`: mientras se hace scroll, la marquesina se queda en la orilla inferior de la ventana. En Mi cuenta, `main` mide al menos `100dvh - --pie-alto` (`--pie-alto = 2·clamp(1.6rem,4vw,3rem) + clamp(3rem,9vw,8rem)`), así que en páginas cortas el pie no flota a media pantalla.
- Hallazgo al verificar en celular: las 4 pestañas de la cuenta medían 610 px (el `ul` con `overflow-x: auto` no limitaba al `nav`, que se estiraba a su contenido) y el navegador móvil dibujaba toda la página a 630 px de ancho. Se corrigió en `cuenta.css` (≤720): `nav` y `ul` con `min-width: 0; max-width: 100%; width: 100%`, y la barra de desplazamiento oculta. Ahora las pestañas se desplazan dentro de 335 px.
- Verificado: a 1440 el pie queda en 676–900 arriba y en 675–899 a mitad de la página y al final; a 1024 en 594–768; en el celular (375×812) la página mide 375 de ancho y el pie queda en 713–812. Sin desbordes. Pruebas: modelo 151/0, v2 45/0. CSS `?v=209`.

## Ajustes 117 — Marquesina del pie más sutil
- Pie mucho más bajo: padding `clamp(.65rem,1.4vw,1rem)`; nombre en `clamp(1.15rem,2.2vw,1.75rem)` con `letter-spacing: .22em`; rombos de 5 a 7 px; contorno de .6 px; `--pie-alto` recalculado. Cada grupo lleva ahora 8 nombres en lugar de 4, para que siga cubriendo pantallas anchas sin hueco, y la vuelta dura 110 s (unos 25 px/s, tranquilo).
- Verificado: a 1440 el pie mide 60 px (antes 224) y queda pegado abajo (840–900), con un grupo de 2787 px; en el celular (375×812) mide 39 px (773–812). v2 45/0. CSS `?v=210`.

## Ajustes 118 — El pie de Mi cuenta pasa a ser un carrusel curvo de fotos
- Sustituye la marquesina de texto (114–117): se quitaron su HTML y su CSS. Ahora `<footer class="pie" id="pieCuenta">` queda vacío y `mi-espacio.render` lo llena una vez con `crearAnillo(prendasActivas)`.
- Nuevo `js/ui/anillo.js`: las fotos van sobre la cara interior de un cilindro (`translateZ(empuje) rotateY(a) translateZ(-radio)` con `empuje = 0.8·radio`), así que las del centro se ven lejos y chicas y las de las orillas cerca y grandes, como en la referencia. Gira despacio (0.045 rad/s) con `requestAnimationFrame`, sólo mientras el pie se ve (`IntersectionObserver`). Se ocultan las fotos a más de 1.25 rad del centro. Radio, ancho de foto, perspectiva y alto se recalculan con `ResizeObserver` (en <720 px las fotos son más anchas en proporción). Las orillas se desvanecen con `mask-image`. Decorativo (`aria-hidden`).
- Ruling: el pie ya no es sticky. Un carrusel de 330 a 470 px fijo abajo taparía el contenido; se queda al final de la página y `main` mide al menos `100dvh - alto del carrusel`, así que en páginas cortas sigue pegado abajo. Si se quería fijo encima del contenido, es volver a poner `position: sticky`.
- Verificado: a 1440 hay 30 fotos en la vuelta y las visibles van de 158 px de ancho al centro a más de 450 px en las orillas; a 1024 mide 334 px de alto; en el celular (375) hay 18 fotos y mide 283 px. Sin desbordes ni errores. Pruebas: modelo 151/0, v2 45/0. CSS `?v=211`.

## Ajustes 119 — Carrusel curvo: fotos más grandes, más juntas y más curva
- `anillo.js`: ancho de foto `min(17 % del ancho, 260)` (36 % en <720); separación de 12 px (8 px en <720); radio de 0.52× el ancho (0.75× en <720) y empuje de 0.86× el radio; perspectiva de 0.55× el ancho (0.7× en <720); rango visible de 1.15 rad.
- Verificado a 1440: 19 fotos en la vuelta; las visibles van de 217 px de ancho al centro a 598 px en las orillas (antes 158 y 531) y el carrusel mide 614 px de alto; en el celular (375) mide 338 px; sin desbordes en 1440, 1024 y 375; v2 45/0.

## Ajustes 120 — El carrusel curvo va detrás del título de Mi cuenta
- Se quitó el `<footer id="pieCuenta">` y sus reglas (`.pie`, el `min-height` de `main`). `mi-espacio.render` agrega el anillo una sola vez al inicio de `.pagina__cabeza`.
- CSS: la cabecera de la cuenta es una cuadrícula centrada con `min-height: var(--anillo-alto)` e `isolation: isolate`; el anillo va en posición absoluta detrás (`z-index: -1`), mide `100vw` de orilla a orilla y está centrado en vertical; la vista lleva `overflow-x: clip`. El título y la ceja tienen un halo marfil.
- Verificado: a 1440 el anillo va de 0 a 1440 y de y = 156 a 770, y el título queda centrado en 441–518; ya no hay pie; sin desbordes en 1440, 1024 y 375; sin errores. Nota para el usuario: sobre fotos oscuras el título pierde algo de contraste. Pruebas: modelo 151/0, v2 45/0. CSS `?v=212`.

## Ajustes 121 — El carrusel sube hasta arriba de Mi cuenta; las fotos del centro tocan la orilla superior
- El anillo ya no va detrás del título: `mi-espacio.render` lo agrega al inicio de `.pagina.cuenta`, con margen superior negativo igual al padding de la página y `100vw` de orilla a orilla (`margin-left: calc(50% - 50vw)`). Después vienen la ceja, el título y las pestañas, como antes. Se quitaron las reglas del 120 (cabecera en cuadrícula y halo del título).
- `anillo.js` calcula la escala proyectada `P / (P - z)` y coloca el centro de la escena (y el `perspective-origin`) a la mitad del alto proyectado de la foto del centro: esa foto toca la orilla superior, las de las orillas, más grandes, salen por arriba y su base dibuja la curva. El alto llega hasta la base de las fotos a 0.95 rad.
- Corregido durante la verificación: quedaba una regla del 120 (`.anillo { position: absolute; transform: translate(-50%, -50%) }`) que desplazaba el carrusel; se borró.
- Verificado: a 1440 el anillo va de 0 a 1440 y de y = 0 a 362, la foto del centro va de y = −1 a 287 y la de la orilla baja hasta 450 (recortada); el título queda en 443. A 375 mide 204 px; a 1024 empieza en y = 0. Sin desbordes ni errores. Pruebas: modelo 151/0, v2 45/0. CSS `?v=214`.

## Ajustes 123 — El título de Mi cuenta sube dentro de la curva
- `.cuenta > .anillo { margin-bottom: calc(-1 * clamp(1.5rem,4.5vw,4rem)) }`: la ceja y el título suben y quedan en el hueco que deja la curva, entre las fotos de las orillas, sin tocar la foto del centro.
- Verificado: a 1440 el título pasó de y = 443 a 331, con la ceja en 298, 11 px debajo de la foto del centro (287); a 375 la ceja queda en 180, 24 px debajo de la foto del centro (156). Sin desbordes. Es sólo CSS (`?v=215`).

## Ajustes 124 — El título de Mi cuenta baja un poco
- Margen inferior del anillo de `calc(-1 * clamp(.5rem,2.5vw,2.25rem))`, antes `clamp(1.5rem,4.5vw,4rem)`. A 1440 la ceja pasó de y = 298 a 326 (39 px debajo de la foto del centro) y el título de 331 a 359; a 375 la ceja pasó de 180 a 195. Es sólo CSS (`?v=216`).

## Ajustes 125 — El carrusel baja al pie de Mi cuenta, con las fotos del centro pegadas a la orilla inferior
- `mi-espacio.render` agrega el anillo al final de `.pagina.cuenta` en lugar de al principio. `anillo.js` calcula `centroY = alto - (alto proyectado de la foto del centro)/2`: esa foto toca la orilla inferior y las de los lados, más grandes, suben, así que la curva queda arriba.
- CSS: `.pagina.cuenta` es una columna flex con `min-height: 100dvh`; el anillo lleva `margin-top: auto` (en páginas cortas queda al fondo de la ventana) y un `margin-bottom` negativo igual al padding inferior de la página, así que toca la orilla de abajo. El título volvió a su lugar normal arriba; las reglas del 121 al 124 que lo subían quedan anuladas por este bloque.
- Verificado: a 1440 el anillo va de y = 537 a 899 en la ventana al final del scroll y la foto del centro termina en 900, la orilla inferior; a 1024 el anillo termina en 767 de 768; en el celular (375×812) la foto del centro termina en la orilla (812, con 5 px recortados). Sin desbordes ni errores. Pruebas: modelo 151/0, v2 45/0. CSS `?v=217`.

## Ajustes 126 — Acceso en dos piezas que giran como un cubo; sin carrusel
- Sin sesión, el carrusel de Mi cuenta se oculta (`.cuenta:has(.cubo) > .anillo { display: none }`).
- Nuevo `js/ui/cubo.js`, con `pintarCubo(raiz, lado, formulario)`. Son dos columnas y cada una es un cubo que gira sobre el eje X. En el lado «a» (paso del correo) va la imagen a la izquierda y el formulario a la derecha. En el lado «b» (código o registro) va el formulario a la izquierda y la imagen a la derecha.
- Al cambiar de lado, la columna izquierda gira hacia arriba y la derecha hacia abajo; al volver giran al revés. El giro dura 950 ms, con 70 ms de desfase entre piezas. Al terminar se quita la cara vieja y el foco va al primer campo.
- Si el lado no cambia (por ejemplo, con un error en el mismo paso), sólo se reemplaza el formulario.
- `mi-espacio.pintarAcceso` ahora usa `pintarCubo`.
- Imágenes: `siteImages.collectionBridal` en el lado «a» y `aboutAtelier` en el «b».
- Hasta 720 px va en una sola columna: la imagen arriba, de 180 px de alto, y el formulario debajo, en los dos lados.
- Verificado a 1440:
  - Columnas 232–710 y 730–1208. El correo pasa al código con dos caras a mitad del giro, una por columna, y al final el lado «b» queda con el formulario a la izquierda.
  - El foco queda en `#loginCode`. Con «Usar otro correo» se vuelve al lado «a».
- A 375 y 1024 no hay desbordes ni errores. Pruebas: modelo 151/0, v2 45/0. CSS `?v=218`.

## Ajustes 127 — Piezas del acceso juntas, esquinas exteriores redondas y giro sin "pulso"
- `.cubo` ahora tiene `gap: 0`, `border-radius: 24px` con `overflow: hidden` y una sombra. Las caras ya no llevan radio ni sombra, así que sólo las cuatro esquinas exteriores son redondas; en el celular, las del bloque completo.
- `cubo.js`: a medio giro la arista del cubo salía hacia el frente y la pieza crecía y se encogía (el "efecto pulsante"). Se agregó un fotograma intermedio, a 45°, que empuja la pieza hacia atrás `(√2 − 1)·h/2` para que la arista quede en el plano.
- Verificado a 1440: las columnas van de 232 a 720 y de 720 a 1208, sin hueco. El ancho proyectado de la cara de la derecha durante el giro se mantiene entre 488 y 495 px.
- Sin desbordes a 375 y sin errores. Pruebas: modelo 151/0, v2 45/0. CSS `?v=219`.

## Ajustes 128 — Giro del acceso como cubo real, según el video de referencia del usuario
- Del video (0.75 s) se sacaron 24 fotogramas con AVFoundation. A medio giro cada pieza muestra dos caras en 3D: la arista sale al frente y no hay recorte.
- `cubo.js`:
  - Se quitó la compensación del 127; ahora es una rotación de cubo pura de 900 ms, con `cubic-bezier(.76,0,.24,1)` y las dos piezas a la vez, sin desfase.
  - Las imágenes de los dos lados se crean y cargan una sola vez (`precargarCubo`) y se reutilizan.
  - Corrige el "pulso" que reportó el usuario: la cara que entraba aparecía vacía (beige) mientras cargaba su imagen a medio giro.
- CSS:
  - `.cubo` ya no recorta (`overflow: visible`); la perspectiva de cada pieza es de 1400px.
  - Los radios van en las caras: 24 px a la izquierda en la pieza izquierda y a la derecha en la derecha. En el celular, arriba para la imagen y abajo para el formulario.
- Verificado a 1440: a 520 ms se ven las dos caras de cada pieza con sus imágenes ya cargadas; al final se ve el lado «b». Sin desbordes a 375 y sin errores.
- Pruebas: modelo 151/0, v2 45/0. CSS `?v=220`.

## Etapa 5 (tarea 10) — Verificación final y documentos
- **Backstage → Datos y respaldo → Frankfurter**: nuevas filas «Tasas», «Fecha de las tasas» y «Fuente», leídas de la caché validada con `TablaDeTasas.fromJSON` (`js/admin/seccion-servicios.js`). Sin caché dice «Sin consultar todavía»; si la caché está dañada lo avisa. Con «Probar ahora» se vio: «1 MXN = 0.050551 USD; 1 MXN = 0.047099 EUR», 15 de diciembre de 2026, Frankfurter, tasas de referencia del Banco Central Europeo.
- **Documentos**:
  - README: título v2, ejecución con `tools/servidor.py` 8124, pruebas 151 + 45, «Dirección visual de la versión 2», «Estructura de archivos» y moneda en la barra.
  - MATRIZ: rutas de archivo de la v1 corregidas (`catalog.js` → `catalogo.js`, `home.js` → `inicio.js`, `configurator.js` → `a-medida.js`, `appointment.js` → `citas.js`, `simple.js` → `maison.js`, `dress-card.js` → `tarjeta.js`, `styles.css` → `css/*.css`, `#/revista` → `#/editorial`), más la tabla «Versión 2: archivos nuevos por requisito».
  - PRUEBAS: fecha, entorno, conteos, recorridos 14 a 17 (píldora, rutas inválidas, acceso en cubo, tasa en Backstage) y tabla de `v2.test.mjs`.
  - APIS: fecha, moneda en la barra, Backstage y comando de pruebas.
  - Se comprobó que cada ruta `js/…` y `css/…` citada en los documentos existe.
- **Limpieza**: no hay `.playwright-mcp` ni `shot-*.png` (0 encontrados).
- **Recorrido final**:
  - 13 rutas (`#/`, colecciones, `NOEXISTE`, catálogo, `division=xx`, ficha XV-01, a medida, asesor, editorial, maison, citas, mi cuenta, backstage) a 1440×900, 1024×768 y 390×844: todas con contenido, sin desbordamiento horizontal y sin errores de consola.
  - Review Focus 5: `#/colecciones/NOEXISTE` → «Colección no encontrada» con «Ver colecciones»; `#/catalogo?division=xx` → catálogo completo.
  - Review Focus 1: con Tab real, el lado de la píldora se abre de 0 a 200 px y el foco visible tiene contorno sólido.
- **Pruebas**: modelo 151/0, v2 45/0.
- **Pendiente**: publicar en HTTPS sólo con permiso explícito; después, revisar consola y recursos en la URL publicada (sección «Pendiente tras publicar» de PRUEBAS).

## Ajustes 129 — Prompts para generar las imágenes (antes de publicar)
- Nuevo `docs/PROMPTS-IMAGENES.md`, generado con `tools/prompts-imagenes.py` desde `data/prendas.json` y `data/colecciones.json`. Los prompts están en inglés y cada uno toma color, silueta, tejido, cola, volumen, largo, escote y descripción de la ficha de la prenda.
- Por cada una de las 28 prendas hay 9 prompts (252 en total):
  - seis vistas de estudio con fondo blanco: frente, lateral izquierda y derecha, tres cuartos izquierda y derecha, y espalda;
  - un acercamiento al detalle propio de cada prenda;
  - dos escenarios según la división: ceremonia y recepción para novias, salón y escalinata para XV, pasarela y alfombra roja para gala.
- Hay además 6 portadas de colección en 3:2, con espacio para el título y las prendas reales de cada colección.
- Respeta el PDF: siempre una modelo adulta (también en XV), sin marcas ni personas reales y con la paleta del sitio. Incluye una variante con maniquí invisible.
- Ruling: los prompts van en inglés porque los generadores responden mejor en ese idioma; las instrucciones del documento van en español. Si fuera un error, sólo habría que traducir las plantillas del script.

## Ajustes 130 — Un solo prompt por prenda
- `PROMPTS-IMAGENES.md` empieza ahora con la sección «Un solo prompt por prenda»: 28 prompts, uno por vestido, que piden una sola imagen cuadrada 1:1 con una cuadrícula de 3×3 del mismo vestido y la misma modelo.
  - Fila 1: frente, tres cuartos izquierda y lateral izquierda.
  - Fila 2: espalda, tres cuartos derecha y lateral derecha.
  - Fila 3: detalle y los dos escenarios.
- Los prompts por vista se conservan debajo, en «Un prompt por vista». Se generan con `tools/prompts-imagenes.py`.

## Ajustes 131 — El prompt único pide imágenes separadas, no una cuadrícula
- Los 28 prompts de «Un solo prompt por prenda» ya no piden una hoja de 3×3: piden nueve imágenes separadas, cada una a cuadro completo en vertical 4:5.
- Cada prompt prohíbe expresamente cuadrícula, collage, hoja de contactos y pantalla dividida, y pide el mismo vestido y la misma modelo en todas las imágenes.
- Orden de las imágenes: frente, tres cuartos izquierda, lateral izquierda, espalda, tres cuartos derecha, lateral derecha, detalle, escenario 1 y escenario 2.
- La nota del documento aclara qué hacer en herramientas que generan una sola imagen por petición. Se generan con `tools/prompts-imagenes.py`.

## Ajustes 132 — Poses distintas en los dos escenarios
- `tools/prompts-imagenes.py` tiene ahora un diccionario `POSE` con una pose por escenario:
  - **Ceremonia:** camina por el pasillo levantando la falda.
  - **Recepción:** gira y mira por encima del hombro.
  - **Salón:** a media vuelta, con la falda abierta en círculo.
  - **Escalinata:** baja la escalera con la mano en el barandal.
  - **Pasarela:** camina hacia la cámara.
  - **Alfombra roja:** mano en la cadera y cuerpo en tres cuartos.
- En el prompt único, las imágenes 8 y 9 llevan cada una su pose. El prompt pide que sean dinámicas y distintas entre sí y de las de estudio. Los prompts por vista de escenario usan la misma pose.

## Ajustes 133 · Fotos propias de los vestidos

- El usuario entregó `~/Downloads/Maison Aurélie/vestidos/`: 16 vestidos (NOV-01 a NOV-08, XV-01 a XV-08) con 9 fotos cada uno. Las carpetas GAL-01 a GAL-08, XV-09 a XV-12 y `colecciones/` venían vacías; esos vestidos y portadas siguen con Unsplash.
- Copiadas a `img/prendas/<código>/` con nombres uniformes: `frontal, 3-4-izq, perfil-izq, espalda, 3-4-der, perfil-der, detalle, escena-1, escena-2` (.jpg, 33 MB en total). Los nombres `3:4_*` se normalizaron.
- Ruling: XV-04 traía 4 fotos sin nombre (PHOTO-…) y XV-08 traía las 9 sin nombre. Se clasificaron a ojo con la convención de los demás (`izq` = la modelo mira a la izquierda de la foto). XV-08 sigue el orden del prompt. — Si alguna quedó cruzada, sólo cambia el orden en la galería.
- `data/prendas.json`: esos 16 vestidos tienen ahora las 9 rutas, con la frontal como imagen principal (tarjeta, carrusel, muro, túnel).
- Nuevo `js/data/fotos-prendas.js` con `migrarFotos`; `js/core/store.js` lo aplica al estado guardado en localStorage. Cambia las fotos sólo si todas eran de Unsplash, para no pisar las puestas desde Backstage.
- README: la tabla de licencias registra las fotos propias.
- Pruebas: modelo 151/0; v2 51/0 (6 nuevas: 16 vestidos con 9 fotos, archivos existentes, migración y sus casos límite).
- Navegador a 1440: el catálogo muestra las fotos nuevas. La ficha de XV-08 cargó 13/13 imágenes, sin respaldos, sin desbordamiento y sin errores en consola.

## Ajustes 134 · Pasarela con los vestidos de la colección

- Causa: `looksDe` ya armaba los looks con los vestidos de la colección del evento, pero `crearPasarela` dibujaba la misma figura de ejemplo (`img/vitrina/aurore-figura.png`) en todos.
- Fondo quitado a la vista 3/4 derecha de los 16 vestidos con fotos propias. Se usó Vision de macOS (`VNGenerateForegroundInstanceMaskRequest`) con un script Swift en el scratchpad. Resultado: `img/prendas/<código>/3-4-der.png`, PNG transparente recortado al sujeto, de 1300 px de alto como máximo (13 MB en total). La galería de la ficha sigue usando el `.jpg`.
- `js/data/fotos-prendas.js`: nuevo `recorteDe(codigo)`. `js/ui/pasarela.js` usa ese recorte en cada figura; los vestidos sin foto propia (XV-09 a XV-12, gala) siguen con la figura de ejemplo.
- Pruebas: modelo 151/0; v2 54/0 (3 nuevas: hay recorte por cada vestido con fotos, sin fotos no hay recorte, y los 4 de Jardin Secret tienen el suyo).
- Navegador: en `#/editorial/EVT-01` (Pasarela Jardin Secret) se ven NOV-05 a NOV-08, 4/4 cargadas, con el contador en «Isadora». Sin desbordamiento a 1440 ni a 375 y sin errores en consola.

## Ajustes 135 · Prompts con seis vistas

- Pedido: «nomas va ser frontal, espalda, 3/4 lateral derecho, detalle, perfil derecho y escenario».
- `tools/prompts-imagenes.py`: `VISTAS` tiene ahora 4 vistas de estudio (frontal, espalda, 3-4-der, perfil-der). Cada vestido lleva además el detalle y un solo escenario. Los nombres coinciden con los archivos del sitio.
- Prompt único por vestido: «Generate 6 separate images», en orden frontal, espalda, 3/4 derecho, perfil derecho, detalle y escenario.
- Ruling: el escenario se alterna por vestido entre los dos de su división, cada uno con su pose (Ajustes 132), para que los vestidos de una misma colección no salgan todos en la misma escena. — Si prefieres uno fijo por división, se cambia en `escena_de`.
- Las notas de uso listan los 12 vestidos que aún no tienen fotos (XV-09 a XV-12, GAL-01 a GAL-08), y sus encabezados llevan «(pendiente)». También se aclara que la vista 3/4 derecha es la que se recorta para la pasarela.
- Documento regenerado y revisado: 28 prompts de 6 imágenes, 0 de 9, 0 vistas izquierdas, 28 de cada vista por separado.
- Al integrar esas fotos, `js/data/fotos-prendas.js` tendrá que aceptar 6 vistas además de 9.

## Ajustes 136 · Perfil izquierdo en vez de derecho

- Corrección del usuario: «me confundi es perfil izquierdo». En los prompts de 6 vistas, la cuarta pasa a ser el perfil izquierdo (la modelo mira a la izquierda de la foto). El archivo se llama `perfil-izq`, como en los 16 vestidos que ya tienen fotos. Las demás vistas no cambian.
- Documento regenerado: 28 prompts únicos con «image 4 left side profile», 28 `perfil-izq` por vista y 0 menciones de perfil derecho.

## Ajustes 137 · Sin portadas de colección en los prompts

- El usuario indicó: «las imagenes de las colecciones ya estan en vetrinas». La carpeta `colecciones/` de Descargas sigue vacía. En el código se confirmó que `colecciones.js` toma la portada y la vitrina de la foto principal de un vestido de la colección (`portadaDeColeccion`).
- Se quitó la sección «Portadas de las colecciones» de `tools/prompts-imagenes.py` y del documento. Las notas de uso aclaran que las colecciones no necesitan portada aparte y que el formato es siempre 4:5.
- Documento regenerado: 0 menciones de portadas o de 3:2; siguen los 28 prompts de 6 imágenes.

## Ajustes 138 · Portadas de colección en las tarjetas

- El usuario agregó 6 imágenes a `img/vitrina/` (`COL-*.png`, 1536×1024, 2–3 MB cada una) para las tarjetas del carrusel de colecciones.
- Convertidas a JPG con calidad 82 (`img/vitrina/COL-*.jpg`, 330–580 KB). El sitio usa los JPG; los PNG originales siguen en la carpeta, sin tocar.
- `fotos-prendas.js`: nuevo `portadaColeccionDe(id)`. `colecciones.js › tarjetaCarrusel` usa esa portada; si una colección no la tiene, usa la foto de su vestido de portada, como antes.
- `img/vitrina/aurore-figura.png` ya no existe (lo quitó el usuario) y lo usaban dos lugares:
  - La vitrina de Lumière (`vitrina-capas.js`): NOV-01 a NOV-04 usan ahora su recorte `3-4-der.png`.
  - La pasarela: sin recorte usa la foto principal del vestido; los looks vacíos no llevan imagen.
- Pruebas: modelo 151/0. v2: 56 PASS y 2 FAIL. Los dos fallos son porque `img/prendas/NOV-06/` está vacía; la vació alguien desde Finder a las 21:46 y no fue este cambio. No se restauró sin preguntar; los originales siguen en Descargas.
- Navegador a 1440: el carrusel cargó las 6 portadas (6/6) y la vitrina de Lumière muestra el recorte de NOV-01. Sin desbordamiento y sin errores en consola.

## Ajustes 139 · Prompts de la revista

- Pedido: «en un documento aparte dame los prompts para las imagenes de la revista, savorir-faire desfiles y jounal».
- Nuevo `tools/prompts-revista.py`. Genera `docs/PROMPTS-REVISTA.md` desde `data/editorial.json` y reutiliza los diccionarios y `ficha()` de `prompts-imagenes.py`: ejecuta la parte del script anterior a `o = []`, sin escribir su documento.
- Savoir-faire, 6 técnicas, 2 imágenes cada una:
  - `principal`: el proceso, con las manos del atelier y sin caras.
  - `detalle`: macro del resultado, ligado al detalle de un vestido relacionado.
- Desfiles, 4 eventos, 2 imágenes cada uno:
  - `principal`: la escena, con hasta 3 vestidos de la colección descritos con su ficha.
  - `backstage`: un momento antes del desfile.
- Journal: 6 artículos, 1 imagen `principal` cada uno.
- Formato 3:2 (2400×1600) con el sujeto al centro, para que aguante los recortes del sitio: 16:10.5 en la fila, 2:1 en la portada del artículo y 4:3 en móvil.
- Ruling: los lugares reales de los eventos (Casa Lamm, Polanco, Masaryk) se describen de forma genérica, por la regla del PDF de no usar marcas ni lugares reconocibles; solo modelos adultas. — Si se quiere el lugar real, se cambia en `LUGAR`.
- Revisión: 16 piezas (10 de 2 imágenes y 6 de 1), 32 cercos de código balanceados, 0 lugares reales y 0 restos de código. Se corrigió la redacción («models», «an ivory», «princess gown»). `prompts-imagenes.py` se sigue generando igual.

## Ajustes 140 · Vista 3/4 como en la imagen de referencia

- Problema: el generador entregaba la vista 3/4 con la modelo mirando hacia la izquierda. El usuario mandó como referencia NOV-02 de frente a cámara, con el costado y el moño de la espalda visibles.
- Causa: el prompt decía «body turned toward the right side of the frame, looking slightly away»; «derecha» es ambiguo y «looking slightly away» hace que gire la cabeza.
- Cambio en `tools/prompts-imagenes.py`: nueva constante `VISTA_34`, usada en el prompt único y en el prompt por vista. Describe la pose física sin hablar de «derecha»: cuerpo girado unos 30°, hombro derecho más cerca de la cámara, se ve parte del costado izquierdo y de la espalda, y cabeza y mirada directo a la lente, sin voltear la cabeza.
- Documento regenerado: 56 menciones de la nueva vista (28 en prompts únicos y 28 por vista), 0 de «looking slightly away» y 0 de «toward the right side of the frame».

## Ajustes 141 — fotos de seis vistas, recortes frontal y 3/4, fotos de la revista

- Pedido: «todavia me faltan 8 prendas pero ya pon las imagenes en sus lugares correspondientes. las imagenes de la revista estan sultas dentro de la capeta de imagenes del proyecto. quitale el fondo para las imagenes (3-4 y frontal) para la pasarela de desfiles y para la seccion de colecciones».
- Hallazgo: el usuario ya había reemplazado el contenido de `img/prendas/`. Ahora hay seis vistas por vestido (`frontal, 3-4, perfil, espalda, detalle, escena`). Las nueve vistas anteriores y los `3-4-der.png` ya no existen, por eso la ficha y la pasarela apuntaban a archivos que no estaban. NOV-06 volvió a tener fotos.
- Fotos de los vestidos:
  - Completos: NOV-01 a NOV-08, XV-03 a XV-12 y GAL-01 (19 vestidos).
  - XV-01: solo frontal y espalda.
  - Sin fotos: XV-02 y GAL-02 a GAL-08 (las 8 que faltan).
- Recortes: con Vision (`VNGenerateForegroundInstanceMaskRequest`) se generaron `frontal.png` y `3-4.png` sin fondo junto a cada foto. Son 39 PNG de 1300 px de alto, 32 MB en total; XV-01 solo tiene frontal.
- Revista: los 13 PNG sueltos en `img/` se movieron a `img/revista/` y se creó una copia JPG de cada uno (calidad 82, 260 a 600 KB): TEC-01 a TEC-06, EVT-01 a EVT-04 y ART-01 a ART-03. Faltan ART-04 a ART-06.
- Código:
  - `js/data/fotos-prendas.js`:
    - `VISTAS` ahora tiene 6 entradas.
    - `PARCIALES` cubre XV-01.
    - Nuevas funciones `vistasDe` y `fotoRevistaDe`.
    - `recorteDe(codigo, vista = "3-4")` acepta "frontal" o "3-4".
    - `migrarFotos` también convierte las rutas de la versión de nueve vistas, y regresa XV-02 a sus fotos de ejemplo de la v1 (constante `RESPALDO`).
  - `data/prendas.json`: rutas de seis vistas para los 20 vestidos con fotos; XV-02 vuelve a sus dos fotos de Unsplash.
  - `js/ui/pasarela.js`: usa el 3/4 sin fondo y, si no existe, el frontal sin fondo.
  - `js/data/vitrina-capas.js`: ahora exporta `capasDe(codigo)`. Todos los vestidos con frontal sin fondo se muestran en capas. Los cuatro de Lumière conservan sus fondos; los demás alternan un estudio claro (número impar) y uno oscuro (número par). Se quitó `CAPAS_VITRINA`.
  - `js/ui/revista-fila.js` y `js/views/editorial.js`: la fila y la foto grande de técnicas y artículos usan `img/revista/<ID>.jpg`. Si no existe, usan la foto de un diseño, como antes.
- Ruling: la pasarela usa el 3/4 y la vitrina de colecciones usa el frontal. Se eligió así porque el 3/4 se ve como un paso de desfile y el frontal muestra el vestido completo en la vitrina. Si era al revés, basta cambiar la vista en `capasDe` o en `pasarela.js`.
- Ruling: la foto propia de un desfile (EVT) se ve en la lista de la revista. La página del desfile sigue mostrando la pasarela con los vestidos, porque así se pidió antes. Si se quería la foto ahí, falta definir dónde va.
- Tests: en `v2.test.mjs` se reescribieron los bloques de fotos para las seis vistas, XV-01 parcial, XV-02 de respaldo, migración desde las nueve vistas, recortes frontal y 3/4, `capasDe` para los 20 vestidos y las 13 fotos de la revista. Resultado: modelo 151/0 y v2 70/0.
- Navegador:
  - `#/editorial/EVT-01`: 4/4 recortes 3/4 de NOV-05 a NOV-08.
  - Quinze Étoiles: XV-01 (estudio claro) y XV-04 (estudio oscuro) con su frontal sin fondo.
  - Revista: 13 filas con foto propia; TEC-03 con su foto grande.
  - Ficha de XV-12: 7/7 imágenes.
  - Sin desbordamiento a 1440 ni a 375. Tras recargar, ningún recurso devolvió error.
- README: la fila de licencias incluye los nuevos vestidos, las portadas y la revista.

## Ajustes 142 — carruseles con las fotos de escena

- Pedido: «para los imagenes de los caruseles (cita, perfil, asesor y hero) usa las escenas».
- `js/data/fotos-prendas.js` tiene tres funciones nuevas:
  - `escenaDe(prenda)`: devuelve `img/prendas/<código>/escena.jpg`, o null si el vestido no tiene escena.
  - `fotoCarrusel(prenda)`: devuelve la escena o, si no hay, la foto principal.
  - `prendasConEscena(prendas)`: devuelve solo los vestidos con escena; si ninguno la tiene, los que tienen foto.
- Módulos que ahora usan la escena:
  - `muro.js` (citas) y `tunel.js` (asesor).
  - `anillo.js` (Mi cuenta).
  - `hero.js` (inicio): `elegirPrendas` filtra a los vestidos con escena y mantiene los destacados primero y la alternancia por división.
- Ruling: los vestidos sin escena (XV-01, XV-02 y GAL-02 a GAL-08) quedan fuera de los carruseles. Así no se mezclan fotos de estudio o de ejemplo con las escenas. Cuando tengan escena y se agreguen a `CON_FOTOS`, entran solos.
- Tests: en `v2.test.mjs`, 7 casos nuevos. Resultado: modelo 151/0 y v2 77/0.
- Navegador a 1440:
  - Hero: 8 de 8 escenas.
  - Muro de citas: 48 de 48.
  - Túnel del asesor: 12 de 12.
  - Anillo de Mi cuenta: 19 de 19.
  - Todas cargaron. A 375 no hubo desbordamiento en las cuatro vistas, y ningún recurso devolvió error.

## Ajustes 143 — prompts de fondos texturizados para la vitrina

- Pedido: «dame los prompts para los 8 fondos texturizados para la seccion de colecciones que vayan bien con los vestidos».
- Nuevo `docs/PROMPTS-FONDOS.md` con 8 prompts en inglés. Todos piden formato vertical 4:5 de 1600 × 2000, centro despejado y más luminoso, piso en el 15 % inferior, enfoque suave y ninguna persona, objeto ni texto.
- Fondos:
  - F-01: yeso marfil (Lumière).
  - F-02: lino greige (Lumière, blancos ópticos).
  - F-03: toile de jardín desvanecida (Jardin Secret).
  - F-04: lavanda gris con destellos dorados (Quinze Étoiles, por sus colores variados).
  - F-05: muaré malva rosado (Rose Poudrée).
  - F-06: terciopelo grafito con luz cálida al centro (Nuit de Velours).
  - F-07: travertino cálido, para que el rojo sea el único color saturado (Rouge Atelier).
  - F-08: microcemento marfil y dorado (comodín).
- Ruling: se repartieron 2 fondos para Lumière, 1 por cada otra colección y 1 comodín, para llegar a los 8 pedidos. Si era otro reparto, basta reasignar en la tabla.
- Sin cambios de código. Los fondos se conectarán en `capasDe` cuando estén en `img/vitrina/fondos/`.

## Ajustes 144 — fondos de la vitrina con colores y texturas distintos

- Pedido: «que sean de diferentes colores y texturas. por que se parecean entre si».
- Problema: cinco de los 8 fondos de Ajustes 143 eran neutros crema o arena (yeso, lino, toile, travertino y microcemento), y por eso se parecían entre sí.
- `docs/PROMPTS-FONDOS.md` se rehízo. Cada fondo tiene un color y un material propios:
  - F-01: ocre en cal.
  - F-02: azul empolvado en boiserie.
  - F-03: verde botella en damasco.
  - F-04: azul noche en estuco con pan de oro.
  - F-05: chocolate en ante.
  - F-06: oro viejo craquelado.
  - F-07: gris perla en mármol de Carrara.
  - F-08: terracota en barro crudo.
- La tabla explica por qué cada fondo contrasta con los vestidos de su colección. Se agregó una nota para cuando el color salga apagado.
- Ruling: los fondos son de colores más intensos que antes, a cambio de que el vestido siga contrastando. Los blancos van sobre fondos de color o oscuros, los vestidos oscuros sobre oro y el rojo sobre gris.
- Sin cambios de código.

## Ajustes 145 — fondos texturizados conectados a la vitrina

- Pedido: «ya agregue los fondos en vitrina/fondos».
- Archivos: `img/vitrina/fondos/F-01.jpg` a `F-08.jpg`, de 1024×1280 y entre 70 y 200 KB. No hizo falta optimizarlos.
- Hallazgo: al revisar las imágenes, los tres primeros números no coinciden con los prompts.
  - F-01 es la boiserie azul (prompt F-02).
  - F-02 es el damasco verde (prompt F-03).
  - F-03 salió como piedra beige o travertino, en lugar de cal ocre.
  - F-04 a F-08 sí coinciden con sus prompts.
- Ruling: los fondos se asignan según lo que muestra cada archivo, no según el número del prompt. Céleste y Élodie (NOV-01 y NOV-03, marfil y champagne) van sobre terracota (F-08), porque el beige no contrasta con el marfil. El beige (F-03) queda como comodín. Si se quería el ocre, falta regenerar F-03 con su prompt y reasignar.
- Asignación:
  - Lumière: NOV-01 y NOV-03 sobre F-08; NOV-02 y NOV-04 sobre F-01.
  - Jardin Secret sobre F-02.
  - Quinze Étoiles sobre F-04.
  - Rose Poudrée sobre F-05.
  - Nuit de Velours sobre F-06.
  - Rouge Atelier sobre F-07.
  - Cualquier otro vestido sobre F-03.
- Código:
  - `js/data/vitrina-capas.js` se rehízo con la tabla `FONDOS` por vestido, `fondoDe(codigo)` y `capasDe`, que ahora devuelve `{ figura, fondoFoto, textura: true }`. Se quitaron los degradados de estudio.
  - `js/views/colecciones.js` agrega la clase `vitrina__imagen--textura`.
  - `css/colecciones.css`: esa clase quita el desenfoque de 3 px para que se vea la textura. La versión de caché pasa a `?v=221`.
- Tests: 5 casos nuevos en `v2.test.mjs`. Resultado: modelo 151/0 y v2 82/0.
- Navegador: NOV-01 (F-08), NOV-02 (F-01), NOV-05 (F-02), XV-03 (F-04), XV-07 (F-05) y GAL-01 (F-06) cargan fondo y figura. Sin desbordamiento a 1440 ni a 375, ningún recurso con error y consola limpia.

## Ajustes 146 — fondos variados, sin repetir dentro de la colección

- Pedido: «no mi importa que el fondo pertenesca a una coleccion, quiero variedad en los fondos que no se repitan en la coleccion».
- `js/data/vitrina-capas.js`: la tabla `FONDOS` ya no asigna un fondo por colección. Cada vestido tiene el suyo, sin repetir dentro de su colección, y se usan los 8 fondos. Los blancos y marfiles van sobre fondos de color u oscuros (F-01, F-02, F-04, F-05, F-08), nunca sobre beige ni mármol.
- Asignación:
  - Lumière: 8, 2, 4, 1.
  - Jardin Secret: 5, 1, 2, 8.
  - Quinze Étoiles: 4, 3, 6, 5, 2, 8.
  - Rose Poudrée: 7, 5, 1, 2, 3, 4.
  - Nuit de Velours: 6, 7, 5, 3.
  - Rouge Atelier: 7, 3, 1, 6.
- Tests: se cambiaron los casos de «un fondo por colección» por «ningún fondo se repite dentro de una colección» y «se usan los 8 fondos». Resultado: modelo 151/0 y v2 82/0.
- Navegador: en Rose Poudrée, los 6 vestidos cargan 6 fondos distintos (F-07, F-05, F-01, F-02, F-03 y F-04). Sin desbordamiento y consola limpia.

## Ajustes 147 — prompts de portadas de colección variadas

- Pedido: «regenaera las imagenes de las portadas de la colecciones por que se parecen mucho entre si, mismas poses nomas cambia los vestidos, que haya varidead».
- Hallazgo: las 6 portadas de `img/vitrina/COL-*.png` siguen la misma fórmula: tres modelos (dos de pie y una sentada al centro) en un salón claro con flores, candelabros y luz de ventana.
- Nuevo `docs/PROMPTS-PORTADAS.md` con 6 prompts en formato 3:2 de 1536×1024. Cada uno cambia el número de modelos, la pose, el lugar, la luz y el encuadre:
  - Lumière: una modelo caminando en un prado a contraluz, en plano general.
  - Jardin Secret: dos modelos en un pasillo de setos a la hora azul.
  - Quinze Étoiles: una modelo girando bajo un cielo estrellado, en ángulo bajo.
  - Rose Poudrée: vista cenital de una modelo acostada con la falda en círculo.
  - Nuit de Velours: una modelo bajando de un auto antiguo en una calle mojada, con flash.
  - Rouge Atelier: una modelo de perfil sobre un pedestal en una galería blanca, con sombra dura.
- Ruling: «regenera» se interpretó como entregar los prompts, porque las imágenes las genera el usuario. Cuando reemplace los PNG, falta volver a crear los JPG (calidad 82).
- Sin cambios de código.

## Ajustes 148 — portadas con el vestido como foco

- Pedido: «peo que los vestidos sean el enfoque de antencion».
- `docs/PROMPTS-PORTADAS.md` reescrito. Los 6 prompts dicen «The gown is the hero of the image». Además:
  - El vestido ocupa al menos dos tercios del alto del cuadro.
  - La tela está en foco nítido (encaje, bordado, pedrería, iridiscencia, terciopelo, plumas).
  - El fondo va desenfocado y más apagado que el vestido.
  - La expresión de la modelo es serena, para que no robe atención.
- Cambios de encuadre respecto a Ajustes 147:
  - Lumière: deja de ser un plano general con la figura pequeña; ahora es cuerpo entero de cerca.
  - Jardin Secret: pasa de dos modelos a una sola, en vista 3/4 desde atrás para lucir el bordado y la cola.
  - Todas las portadas llevan una sola modelo.
- Se quitó la indicación de dejar un lado libre para texto, porque en el carrusel el nombre va fuera de la imagen. Se agregó una nota para cuando el vestido salga pequeño.
- Sin cambios de código.

## Ajustes 149 — portadas con varios vestidos de la colección

- Pedido: «que se muestren varios vestidos de la coleccion».
- `docs/PROMPTS-PORTADAS.md` reescrito. Cada portada muestra varios vestidos de su colección, descritos con la silueta, la tela y el color del catálogo:
  - 4 en Lumière, Jardin Secret, Nuit de Velours y Rouge Atelier.
  - 4 de los 6 en Quinze Étoiles. Sin XV-02 (azul noche, se perdería contra el cielo) ni XV-06.
  - Los 6 en Rose Poudrée.
- Cada portada acomoda a las modelos de forma distinta:
  - Lumière: fila escalonada caminando en un prado.
  - Jardin Secret: de espaldas en un pasillo de setos, para mostrar colas y espaldas.
  - Quinze Étoiles: en círculo girando, en ángulo bajo.
  - Rose Poudrée: vista desde arriba, con las faldas formando seis pétalos.
  - Nuit de Velours: en distintos escalones de una escalinata de noche, con flash.
  - Rouge Atelier: sobre pedestales de distinta altura, en poses de escultura.
- Reglas: los vestidos ocupan dos tercios del alto del cuadro, la tela sale nítida y el fondo desenfocado, las modelos no se tapan entre sí y nunca se repite la fórmula de dos de pie y una sentada.
- Ruling: Quinze Étoiles muestra 4 de sus 6 vestidos, porque 6 faldas de gala girando saturarían la imagen; Rose Poudrée sí muestra los 6, porque la vista desde arriba lo permite. Si se querían todos en Quinze Étoiles, basta agregar los otros dos al prompt.
- Sin cambios de código.

## Ajustes 150 — portadas nuevas de las colecciones

- Pedido: «ya agregue las portadas nuevas en vitrina».
- El usuario reemplazó `img/vitrina/COL-*.jpg` con las portadas hechas con `PROMPTS-PORTADAS.md` y quitó los PNG anteriores.
  - Medidas: 1280×853 (Lumière y Jardin Secret) y 1600×1067 (las otras cuatro).
  - Peso: de 120 a 330 KB cada una. No hizo falta convertirlas ni optimizarlas.
- Sin cambios de código: `portadaColeccionDe` ya apunta a esas rutas.
- Navegador: después de recargar la caché, el carrusel de `#/colecciones` carga las 6 portadas (6/6). Sin desbordamiento a 1440 ni a 375, ningún recurso con error y consola limpia.
- Tests: modelo 151/0 y v2 82/0.

## Ajustes 151 — la revista como cuaderno de hojas

- Pedido, con una imagen de referencia de un diario abierto sobre una foto de calle: «arreglemos la revista para que se vea algo asi, dame el promt aqui en el chat para la imagen de fondo de la pagina. entoces se muestra parte de la sigiente hoka pero no puede dar click al contenido, al cambiar se recorre hacia la izquierda para mostar toda la pagina. al dar vuelta a la hoja se da vuelta a la hoja y se recorre a la derecha y asi se va. la primera hoja "todo" sea un como indice que. el titulo buscador va dentro del contenedor y tambien siguen la animacion de volteado y recorrimeinto de las hojas».

### Código
- Nuevo `js/ui/cuaderno.js` con `crearCuaderno({ visor, paginas, alPasar })`, que devuelve `fijar(i)` e `ir(i)`.
  - Las hojas van en pliegos de dos: Índice y Savoir-faire, luego Desfiles y Journal.
  - Se ve una hoja completa y se asoma parte de la otra, que queda inerte (`inert` y `aria-hidden`).
  - De la hoja izquierda a la derecha, el pliego se recorre a la izquierda (`.is-final`, 620 ms).
  - De la derecha a la siguiente, la hoja gira 180° sobre el lomo (860 ms, con sombra según la inclinación) y el pliego se recorre a la derecha.
  - Hacia atrás es el mismo camino al revés. Las hojas intermedias se pasan una por una.
  - Las hojas son nodos reales que se mueven entre lados y caras, no copias.
- `js/views/editorial.js`:
  - Crea las 4 hojas. Cada una tiene un renglón superior con el mes, Maison Aurélie y el número de hoja.
  - Índice: título «La revista», buscador, estado y, por categoría, un botón «Hoja N» que pasa a esa hoja, más la lista de contenidos con su fecha o dificultad.
  - Hojas de categoría: su título, los filtros de fecha (solo en Desfiles), una línea de filtro cuando hay búsqueda y las filas agrupadas como antes.
  - Se quitaron `listRoot`, `eyebrow` y el hojeador. La pestaña «Todo» ahora se llama «Índice».
- `index.html`: el título, el buscador, el estado y los filtros van dentro de `#editorialBook`, y el JS los reparte en las hojas. Se quitaron la cabecera, `#editorialEyebrow` y `#editorialList`.
- `css/vistas.css`:
  - Se quitaron las reglas de `.hoja`, `.revista__cabeza` y `.revista__filtros`.
  - Nuevas reglas del cuaderno:
    - Ancho de hoja: 66cqw en escritorio y 86cqw en móvil.
    - Papel punteado en las hojas lisas y cuadriculado en las de número par.
    - Esquinas redondeadas solo por fuera y un lomo entre las dos hojas.
  - Container queries para que las filas y el índice se acomoden al ancho de la hoja.
  - Títulos de fila en dos renglones.
  - Versión de caché: `?v=224`.
- Se borró `js/ui/hojear.js`, que ya nadie usaba.

### Rulings
- Ruling: las pestañas de categoría se quedan arriba, fuera del cuaderno, como navegación. El título, el buscador y los filtros van dentro de las hojas. Si también se querían dentro, faltaría pasarlas al renglón de cada hoja.
- Ruling: el buscador vive en el índice y filtra todas las hojas; las hojas de categoría muestran «N contenidos para "texto"». Si se quería un buscador en cada hoja, falta decidir cómo se sincronizan.
- Ruling: la imagen de fondo de la página no se conecta hasta que exista `img/revista/fondo.jpg`, para no provocar un 404 en la consola. El prompt se dio en el chat.

### Errores corregidos durante la prueba
- «nullnull»: `replaceChildren` recibía `null`. Se filtran los hijos.
- El buscador perdía el foco al escribir, porque `colocar` reinsertaba la hoja del índice. Ahora solo se mueve una hoja si no está ya en su lado.
- En móvil, el renglón superior se partía. Con menos de 420 px de hoja se oculta el nombre de la casa.

### Verificación
- Tests: 4 casos nuevos en `v2.test.mjs`. Resultado: modelo 151/0 y v2 86/0.
- Navegador a 1440:
  - De Índice a Savoir-faire, el pliego se recorre a la izquierda.
  - A Desfiles, la hoja se voltea (captura a medio giro) y se recorre a la derecha; Journal queda asomado.
  - De Journal al Índice pasa por Desfiles y Savoir-faire.
  - Buscar «seda» da 3 resultados en el índice y 2 en Savoir-faire, conservando el foco.
  - El botón «Hoja 4» del índice lleva a Journal.
  - La hoja asomada queda inerte.
- A 375: sin desbordamiento y con la hoja asomada a la derecha. Consola limpia.

## Ajustes 152 — cuaderno pegado a la orilla, paginado y con volteo ondulado

- Pedido: «pega la revista a la orilla derecha o izquierda de la pagina dependiendo de la posicion. revista con altura fija, si el contenido no cabe en una hoja pasa el contenido restante a otra, cada seccion/ titulo de la revista empieza en otra hoja. el indice lleva a donde esta el elmento en la revista. el buscador nomas filtra el contenido del indice, no afecta a las demas hojas. falto el efecto ondulado al voltear la hoja.»

### `js/ui/cuaderno.js` (reescrito)
- API: `crearCuaderno({ visor, alPasar })` devuelve `usar(paginas, i)`, `fijar(i)`, `ir(i)`, `actual` y `total`.
- Volteo por franjas: 12 franjas anidadas con curva del borde libre (70°) y onda (7°), 980 ms, con sombra según la inclinación. Las caras son copias visuales de las hojas, sin ids ni foco.
- Dentro del pliego, el cuaderno se recorre.
- Para ir a otro pliego:
  - Se recorre hasta la hoja derecha.
  - La hoja da un solo giro, aunque el destino esté lejos.
  - Si el destino es una hoja izquierda, se recorre a la derecha.
- Hacia atrás, la hoja regresa desde la izquierda.
- Si el último pliego no tiene hoja derecha, se muestra papel en blanco inerte.
- `poner()` solo mueve una hoja si no está ya en su lado, para conservar el foco del buscador.

### `js/views/editorial.js`
- Paginación con `repartir(bloques, primera, nueva)`: llena cada hoja (medida en `.cuaderno__medidor`, del mismo tamaño) hasta que `desborda()`, y pasa el bloque a una hoja nueva.
- Bloques que van juntos: el título de la sección (con los filtros en Desfiles) con su primera fila, y cada banda con su primera fila.
- Cada sección empieza en hoja nueva.
- El índice ocupa las primeras hojas. La portada (renglón, título, buscador y estado) es fija y se mide en su lugar cuando está visible.
- Cada renglón del índice llama a `irAContenido(id)`: pasa a la hoja donde está ese contenido (`hojaDe`), lo resalta en dorado y le da el foco. Los encabezados de sección muestran el número real de su primera hoja.
- El buscador solo filtra el índice: `bloquesDelIndice` usa `{ texto }` y las secciones usan todo el contenido. Desfiles conserva su filtro de fecha (`momentoDesfiles`).
- `alPasar` solo actualiza la dirección y las pestañas, sin rearmar las hojas.
- Se vuelve a paginar al cambiar el ancho (ResizeObserver) y cuando cargan las fuentes.

### `css/vistas.css`
- Cuaderno a todo lo ancho (100vw). La hoja visible se alinea con el contenido (`--orilla`) y la asomada llega hasta la orilla de la pantalla, del lado que corresponda.
- Altura fija `--hoja-alto`: clamp(540px, 100svh − nav − 150px, 880px) en escritorio y 480 a 760 px en móvil.
- Estilos del medidor, de las franjas y del resaltado.

### Rulings
- Ruling: un salto lejano voltea una sola hoja, en lugar de pasar por todas las intermedias. Ahora hay unas 12 hojas (6 en un pliego móvil por sección), y pasarlas una por una tardaba demasiado. Si se quería ver cada hoja, basta volver a pasar de pliego en pliego.
- Ruling: las secciones conservan el ordenamiento y las bandas de antes (dificultad, mes); la banda no se repite al continuar en otra hoja.

### Verificación
- Tests: 5 casos nuevos en `v2.test.mjs`. Resultado: modelo 151/0 y v2 91/0.
- Navegador a 1440:
  - Hojas de 658 px de alto y 12 hojas en total. Ninguna hoja visible se desborda.
  - La hoja izquierda empieza en x=172 y la asomada llega hasta el borde.
  - Desde el índice, «Rojo: el color de la alfombra» voltea con ondulación (captura a medio giro) hasta la hoja 12, con ART-05 resaltado y enfocado.
  - La pestaña Índice regresa.
  - Buscar «seda» deja 3 renglones en el índice, conserva el foco y no cambia las demás hojas.
  - El encabezado Desfiles lleva a su primera hoja, y «Próximos» deja solo EVT-03.
- A 375: una fila por hoja, sin desbordamiento. Consola limpia.

## Ajustes 153 — hojas del cuaderno con proporción de hoja carta

- Pedido: «haz la revista mas alta, que se vea como una hoja normal».
- `css/vistas.css`:
  - Escritorio: `--hoja-alto: calc(var(--hoja-ancho) * 1.294)`, la proporción de una hoja carta (21.6 × 27.9 cm), en lugar del alto limitado por la ventana.
  - Móvil: se usa la mayor entre esa proporción y el alto de la pantalla menos el menú, para no reducir la hoja.
  - Versión de caché: `?v=226`.
- Navegador:
  - A 1440 las hojas miden 880 × 1139 px (proporción 1.294) y ninguna se desborda.
  - A 375 miden 315 × 554 px.
  - Sin desbordamiento horizontal y con la consola limpia.
- Tests: v2 91/0. No se tocó JS.

## Ajustes 154 — flechas para pasar de hoja en la revista

- Pedido: «agrega dos boones con flechas para moverme entre hojas por que no puedo alcanzar el resto del contenido de una seccion».
- `js/views/editorial.js`: barra `.cuaderno__pasos` debajo del cuaderno, con los botones «Hoja anterior» y «Hoja siguiente» (que usan el estilo de `vitrina__flecha`) y el contador «Hoja N de M» con aria-live.
  - Las flechas avanzan desde `cuaderno.destino` (getter nuevo en `cuaderno.js`), así que varios clics seguidos se acumulan.
  - En la primera y en la última hoja la flecha correspondiente se desactiva.
- `css/vistas.css`: la barra es `position: sticky; bottom: 1.2rem`, así se queda al pie de la pantalla mientras el cuaderno está a la vista.
- Corrección: al cambiar el ancho o al cargar las fuentes, el cuaderno se vuelve a armar en el inicio de la sección actual. Antes conservaba el número de hoja viejo y en móvil caía en el índice.
- Navegador:
  - A 1440: «Hoja 1 de 8», con la flecha anterior desactivada. Dos clics llevan a la hoja 3 (Savoir-faire), y la barra queda a 19 px del pie de la pantalla.
  - A 375: «Hoja 3 de 20», centrada y sin desbordamiento.
  - Al pasar de 1440 a 375 en Journal, el cuaderno va de la hoja 7 de 8 a la 15 de 20, que sigue siendo Journal. Consola limpia.
- Tests: modelo 151/0, v2 92/0.

## Ajustes 155 — el índice lleva la pantalla hasta el contenido; sombras completas

- Pedido: «al dar click en el enlace del indice y contenido se encuentra en la parte infeiror de la seccion hace scroll para que se vea. las sombras estan recortadas».
- `js/views/editorial.js` (`resaltar`): después de resaltar la fila, si queda por encima de 110 px (debajo del menú) o a menos de 100 px del pie de la pantalla (donde están las flechas), la página se desplaza con suavidad hasta centrarla.
- `css/vistas.css`: `.cuaderno` pasa de `overflow: clip` a `overflow-x: clip; overflow-y: visible`. Así sólo se recortan los lados (la hoja asomada) y la sombra de abajo del cuaderno se ve completa.
- Navegador:
  - A 1440, «Plisado soleil» (hoja 4, abajo) queda en y=337 a 563 de 900.
  - A 375, «Drapeado sobre maniquí» queda en y=260 a 642 de 812.
  - La sombra inferior se desvanece sin corte. Sin desbordamiento y con la consola limpia.
- Tests: v2 92/0.

## Ajustes 156 — hojas de la revista en papel liso

- Pedido: «quita el fondo de lass paginas de la revista, que se simple y elegante», con una referencia de un portafolio editorial en tonos arena.
- `css/vistas.css`: se quitan el punteado y la cuadrícula.
  - Hoja izquierda: #f6f2eb.
  - Hoja derecha: #f8f5ef.
  - Las dos llevan una sombra suave junto al lomo (un degradado de 40 a 46 px) y el lomo se ve como una línea más tenue.
  - Las clases `--lisa` y `--cuadricula` siguen en el HTML, pero ya no cambian el fondo.
- Navegador a 1440: hojas lisas, sin errores en la consola. Tests: v2 92/0.

## Ajustes 157 — hoja más ancha y centrada, con márgenes iguales

- Pedido: «haz la hoja un poco mas ancha, el lobo del libro alineado de la distancia de la orilla de la revista y la orilla de la pagina, que se vea que tiene ese mismo espacio entre las orillas, mantenido el diseño».
- `css/vistas.css`:
  - `--hoja-ancho: min(100cqw − 2·gutter, 1000px)` (antes `min(64cqw, 880px)`).
  - `--orilla: (100cqw − hoja) / 2`. La hoja a la vista queda centrada: el margen de un lado es igual al pedazo de la otra hoja que se asoma por el lomo.
  - En móvil la hoja mide `100cqw − 2rem`.
  - Se conserva la proporción carta (alto = ancho × 1.294) y el resto del diseño.
- Navegador:
  - A 1440 la hoja va de 220 a 1220 px, con 220 px a cada lado, tanto en la hoja izquierda como en la derecha. Mide 1294 px de alto y ninguna hoja se desborda.
  - A 375 la hoja va de 16 a 359 px, con 16 px a cada lado.
  - Sin desbordamiento horizontal y con la consola limpia.
- Ruling: el ancho máximo es de 1000 px para que el alto (proporción carta) no pase de unos 1300 px. Si se quiere más ancho, basta subir ese tope. Las pestañas siguen alineadas con el contenido del sitio, no con la hoja.
- Tests: v2 92/0.

## Ajustes 158 — pestañas de la revista alineadas con la orilla de la hoja

- Pedido (con el botón «Índice» seleccionado): «los botones de navegacion. alinealo a la linea de la hoja de la revista».
- `css/vistas.css`: `.revista .pestanas` toma el mismo ancho y centro que la hoja, `min(100%, 1000px)` con `margin: 0 auto`. En móvil mide `100vw − 2rem` y empieza a 1rem de la orilla, igual que la hoja.
- Navegador: la pestaña y la hoja empiezan en la misma x a todos los anchos (1440: 220 = 220; 1024: 51 = 51; 375: 16 = 16). Sin desbordamiento y con la consola limpia. Sólo cambió CSS.

## Ajustes 159 — volteo sin rectángulos visibles

- Pedido: «al hacer el efecto de hojeado se ve los rectangulos para llevar acado esta animacion».
- Causa: a medio giro (captura con la animación a 1/15 de velocidad), cada franja tenía un solo tono de sombra, así que se veían bandas verticales con cortes entre franjas.
- `js/ui/cuaderno.js`:
  - 18 franjas en lugar de 12, con 2 px de traslape (antes 1).
  - La sombra de cada franja es un degradado del tono de la franja anterior al suyo. Así el sombreado es continuo y no tiene escalones. En el dorso el degradado va al revés porque la cara está girada.
- `css/vistas.css`: `.cuaderno__sombra` ya no tiene opacidad ni color fijo, porque el degradado lo pone el JS.
- Navegador a 1440: la captura a medio giro muestra la hoja curvada sin bandas. Consola limpia.
- Tests: v2 92/0.

## Ajustes 160 — buscador en todas las hojas, resultados en la hoja actual y regreso a la misma hoja

- Pedido: «que le buscador este en todoas las hojas de la revista, al buscar, los resutados se fitren en la hoja en la que esta, la otra se queda en blanco. al dar click en volver a la revista, el scroll se sube hasta arriba que quede en donde estaba».

### `js/views/editorial.js`
- **Buscador en todas las hojas:**
  - Cada hoja lleva una ranura `.cuaderno__buscador` bajo el renglón.
  - El formulario real va en la hoja a la vista (`ponerBuscador`). Las demás llevan una copia visual inerte, sin ids ni foco.
  - `conservarFoco()` rearma las hojas y devuelve el foco y la posición del cursor.
- **Búsqueda:**
  - `buscar(texto)` recuerda la hoja donde se estaba (`volverA`) y arma las hojas con `armarBusqueda(lado)`.
  - Los resultados (renglones de índice por sección, más la línea de estado) aparecen del mismo lado donde se estaba, y la hoja de al lado queda en blanco.
  - Si los resultados no caben, cada hoja de resultados lleva su hoja en blanco al lado.
  - Las flechas se saltan las hojas en blanco, y el contador dice «Resultados N de M».
- **Salir de la búsqueda:**
  - Al borrar el texto, se regresa a la hoja donde se estaba y la dirección recupera su sección.
  - Un resultado o el encabezado de una sección quitan la búsqueda y llevan a esa hoja, con el contenido resaltado.
  - Las pestañas también quitan la búsqueda.
- **Índice:** ya no se filtra. Ya no existe `applyQuery`.
- **Dirección con `?q=`:** abre los resultados en la primera hoja.
- **Regreso desde una ficha:** `recordarHoja()` guarda en sessionStorage la hoja, la dirección y el ancho. `render` vuelve a esa hoja si la dirección y el ancho coinciden.

### Otros archivos
- `js/app.js`: los enlaces con `data-conserva-scroll` no reinician el scroll, así que el router recupera la posición guardada.
- `index.html`: `#articleBack` lleva `data-conserva-scroll`.
- `css/vistas.css`:
  - Margen de la ranura del buscador; las hojas en blanco no muestran renglón.
  - En móvil, la hoja tiene 40 px más de alto (100svh − menú − 130px). Con el buscador encima, el título, la banda y la primera fila se pasaban 16 px.

### Verificación
- Navegador a 1440:
  - En la hoja 3 (izquierda), «seda» muestra 3 resultados a la izquierda y la derecha queda en blanco e inerte, con el foco intacto.
  - Al borrar se vuelve a la hoja 3 con `?categoria=savoir-faire`.
  - En la hoja 4 (derecha), «novia» muestra los resultados a la derecha y la izquierda queda en blanco.
  - Clic en «Défilé Lumière» lleva a la hoja 5 con EVT-04 resaltado y el buscador vacío.
  - Hoja 4 con scroll en 469: ficha TEC-05 y «Volver» regresan a la hoja 4 con scroll en 477.
- A 375: ninguna hoja se desborda (alto 594) y no hay desbordamiento horizontal. Consola limpia.
- Tests: modelo 151/0, v2 94/0.

## Ajustes 161 — un solo buscador arriba del cuaderno que filtra cada sección

- Pedido: «quita el buscador de cada pagina y ponlo arriba de la revista, y que busque en klaseccion en la que esta como estaba la busqueda originalmente, no nomas en el indice».
- Esto revierte la parte de búsqueda de Ajustes 160. Se conserva el regreso a la misma hoja y al mismo scroll.

### `js/views/editorial.js`
- La barra `.revista__barra` va antes del cuaderno, con las pestañas y el buscador en una línea. Debajo va `#editorialStatus`.
- Se quitan las ranuras, las copias del buscador, el modo de resultados y las hojas en blanco.
- `buscar(texto)` anota `?q=` y rearma el cuaderno con `armarCuaderno()`:
  - Cada sección se filtra con `{ categoria, texto, momento }`, como en la búsqueda original de la revista.
  - El índice también se filtra.
  - Las hojas se vuelven a repartir y el cuaderno se queda en la primera hoja de la sección donde se estaba.
  - Si una hoja se está volteando, cuenta la sección de destino (`seccionDe[cuaderno.destino]`).
- Una sección sin coincidencias muestra su título y un mensaje con el botón «Quitar la búsqueda».
- El estado bajo el buscador dice cuántos resultados hay en la sección a la vista (por ejemplo «2 resultados en Savoir-faire para «seda»»). Se actualiza en `alPasar`.

### `js/ui/cuaderno.js`
- Si `usar()` rearma las hojas a medio volteo, el volteo termina sin tocar las hojas nuevas y `correr` se detiene en la hoja donde `usar()` lo dejó. Antes daba un TypeError por `cloneNode` de una hoja que ya no existía.

### `css/vistas.css`
- Estilos de la barra: ancho y centro iguales a los de la hoja. En móvil, el buscador ocupa todo el ancho.
- Estado alineado a la derecha en escritorio y a la izquierda en móvil.
- Más espacio bajo el título del índice.

### Verificación
- Navegador a 1440, búsqueda «seda»:
  - Savoir-faire muestra TEC-02 y TEC-01 («2 resultados en Savoir-faire») y pasa de 7 a 4 hojas en total.
  - Journal muestra ART-04 y el índice muestra 3 renglones.
  - «zzz» muestra «No encontramos contenidos» con «Quitar la búsqueda».
  - Al borrar vuelve el índice completo (16 renglones) en la hoja 1 de 7.
  - Buscar mientras voltea hacia Journal deja en Journal y al borrar se queda ahí. El foco se conserva y no hay errores nuevos.
- A 375 no hay desbordamiento.
- Tests: modelo 151/0, v2 94/0.

## Ajustes 162 — buscador arriba de las pestañas

- Pedido: «que el buscador quede arriba de las pestañas».
- `js/views/editorial.js`: la barra lleva primero `searchForm` y después `categoryNav`.
- `css/vistas.css`:
  - `.revista__barra` pasa a ser una columna: el buscador ocupa todo el ancho de la hoja (1000 px) y las pestañas van debajo, alineadas a la orilla.
  - Se quita el límite de 360 px del buscador.
- Navegador:
  - A 1440 el buscador va de x=220 a 1220 (igual que la hoja) en y=156, y las pestañas empiezan en x=220, y=245.
  - A 375 no hay desbordamiento.
  - El único error en la consola viene de una carga anterior a Ajustes 161.
- Tests: v2 94/0.

## Ajustes 163 — al buscar, el cuaderno ya no se recorre

- Pedido: «encontre un error, al no encontrar nada en desfiles la pagina se mueve no se queda donde esta».
- Causa:
  - Al filtrar, el índice ocupa menos hojas, así que Desfiles empezaba una hoja antes y pasaba del lado derecho (hoja 4) al izquierdo (hoja 3). El cuaderno se recorría a la otra orilla.
  - Además, el renglón de resultados aparecía (antes tenía `display: none` cuando estaba vacío) y empujaba la página unos 28 px.
- `js/views/editorial.js`:
  - `armarCuaderno(indice, lado)` acepta el lado deseado. Si la hoja de llegada cambiaría de lado, se inserta una hoja en blanco (`.cuaderno__pagina--blanca`, con su renglón) antes del inicio de esa sección, y se corren `inicioDe`, `hojaDe` y `seccionDe`.
  - `buscar()` pasa `cuaderno.destino % 2`.
- `css/vistas.css`: `#editorialStatus` guarda su lugar aunque esté vacío (min-height 1.6em, sin `:empty { display: none }`).
- Navegador a 1440:
  - En Desfiles (hoja 4, derecha), con «z», «zzz», «seda» y al borrar, la hoja sigue a la derecha (`is-final`) y su borde superior no se mueve (y=32).
  - En Savoir-faire (hoja 2, derecha) con «seda», se queda igual.
  - «zzz» en Desfiles muestra el aviso con «Quitar la búsqueda» y la hoja en blanco a la izquierda.
- Tests: modelo 151/0, v2 95/0.

## Ajustes 164 — la búsqueda sólo cambia la sección donde se busca

- Pedido: «al buscar algo el contenido de la pagina que esta aldo mantiene su contenido».
- Ruling: lo leí como un pedido de que la hoja de al lado conserve su contenido al buscar. Antes la búsqueda filtraba todas las secciones, así que la hoja asomada también cambiaba.
- `js/views/editorial.js`:
  - `seccionBuscada` guarda la sección a la vista (o la de destino si una hoja se está volteando) al momento de buscar.
  - `textoDe(seccion)` sólo da el texto a esa sección. Las demás secciones y el índice se arman completos.
  - El renglón de estado habla siempre de la sección donde se buscó.
  - Una dirección con `?q=` filtra la sección de su `categoria`.
- Navegador a 1440:
  - En Desfiles (hoja 4) con «zzz», la hoja 3 (Savoir-faire, asomada) sigue igual, con el mismo texto (357 caracteres). Desfiles muestra el aviso «Sin resultados en Desfiles para «zzz»».
  - Mientras tanto, el índice sigue con 16 renglones y Journal con sus 6 filas.
  - Al borrar se restauran todas las hojas. No hay errores nuevos.
- Tests: modelo 151/0, v2 95/0.

## Ajustes 165 — la búsqueda sigue a la sección al cambiar de categoría

- Pedido: «pero hay un nuevo problema al cambiar la categoria no respeta el buscador».
- `js/views/editorial.js` (`alPasar`):
  - Si hay texto en el buscador y la hoja de llegada es de otra sección, la búsqueda pasa a esa sección (`seccionBuscada`).
  - El cuaderno se rearma con `armarCuaderno(null, indice % 2)`: la sección nueva se filtra, la anterior vuelve completa y la hoja se queda del mismo lado.
  - Si se llegó desde un renglón del índice, se coloca en la hoja de ese contenido (`hojaDe[pendiente]`) y lo resalta.
  - Mientras tanto, la hoja de al lado sigue sin filtrar, como pidió Ajustes 164.
- Navegador a 1440, con «seda»:
  - Savoir-faire muestra TEC-02 y TEC-01.
  - La pestaña Journal lleva a ART-04 («1 resultado en Journal», `?categoria=journal&q=seda`).
  - Desfiles muestra «Sin resultados en Desfiles».
  - El índice muestra 3 renglones.
  - Clic en «Bordado de pedrería» lleva a Savoir-faire filtrado, con TEC-02 resaltado.
  - No hay errores nuevos.
- Tests: modelo 151/0, v2 96/0.

## Ajustes 166 — franja más lenta, túnel sin cuadrícula, Mi cuenta sin carrusel y prompts del acceso

- Pedido (con tres elementos seleccionados): «1. va muy rapido, mas lento 2. nomas quita el grid y el borde 3. quita este carusel». Aparte: «dame el prompt para las 2 imagenes de inicio de sesion, un un ropero de vestidos y la otra recomiendala».
- **Franja de vestidos de la portada:** en `js/ui/franja.js`, `BASE` pasa de −0.006 a −0.0025 °/ms, así que da una vuelta cada 2.4 minutos en lugar de cada minuto. El arrastre y el teclado no cambian.
- **Túnel del asesor:** en `css/vistas.css` se quitan la sombra interior de 1 px de `.tunel` (el borde) y las líneas de las cuatro `.tunel__pared` (la cuadrícula). Las fotos siguen en movimiento.
- **Mi cuenta:** en `js/views/mi-espacio.js` ya no se agrega `crearAnillo(...)` ni se importa. `js/ui/anillo.js` se queda en el proyecto sin uso.
- **Prompts:** nuevo `docs/PROMPTS-ACCESO.md`.
  - A: ropero de vestidos.
  - B, recomendada: probador privado con el vestido en el maniquí.
  - Formato 4:5, con lo importante al centro para el recorte de 180 px en móvil.
  - Rutas sugeridas: `img/acceso/ropero.jpg` y `img/acceso/probador.jpg`. Aún no se conectan para no pedir archivos que no existen. El cubo sigue usando `siteImages.collectionBridal` y `aboutAtelier`.
- Navegador a 1440: Mi cuenta no tiene `.anillo`; el túnel tiene `box-shadow: none` y las paredes `background-image: none`.
- Tests: modelo 151/0, v2 96/0.

## Ajustes 167 — fotos faltantes conectadas, acceso con ropero y probador, y túnel con desenfoque progresivo

- Pedido: «ya agrege las imagenes flatantes [...] 1. las imagenes al llegar a la orilla que desvanescan con un blur progresivo». También pidió el prompt de un fondo «gradient grainy como si fuera seda» para la página de la revista; se dio en el chat.

### Fotos de vestidos
- XV-02 y GAL-02 a GAL-08 tienen ya sus 6 vistas.
- En GAL-06, `frontal.jpeg` y `espalda.jpeg` se renombraron a `.jpg` (ya eran JPEG).
- Se hicieron 16 recortes sin fondo (frontal y 3/4) con el binario de Vision (`recortar`). XV-02 y GAL-05 son faldas amplias y quedan casi del ancho de la foto, que es lo correcto.
- `js/data/fotos-prendas.js`:
  - `CON_FOTOS` tiene los 28 vestidos.
  - `RESPALDO` queda vacío (XV-02 ya no regresa a Unsplash).
  - `CON_FOTO_REVISTA` suma ART-04, ART-05 y ART-06, así que los 16 contenidos tienen foto propia. EVT-03 se reemplazó en disco con la misma ruta.
- `data/prendas.json`: los 8 vestidos usan sus 6 vistas.
- `migrarFotos`: un estado guardado con fotos de Unsplash o rutas anteriores recibe las nuevas.

### Acceso
- `js/ui/cubo.js`: el paso del correo usa `img/acceso/ropero.jpg` y el del código o registro usa `img/acceso/probador.jpg` (las dos de 1024 × 1280). Se quitó la dependencia de `siteImages`.

### Túnel del asesor
- `css/vistas.css`: cada foto aparece al fondo y se ve nítida. Del 62 % al 100 % de su recorrido se desenfoca de forma progresiva (0 → 4 px → 14 px) y se desvanece (1 → 0.75 → 0) al llegar a la orilla.

### Tests (`v2.test.mjs`)
- 28 vestidos con fotos.
- XV-02 con 6 vistas.
- La migración de XV-02 recibe sus fotos nuevas.
- 16 fotos de la revista.
- Los ejemplos «sin fotos» usan códigos que no existen (OTRO-01).
- Nueva prueba: el acceso usa el ropero y el probador.

### Verificación
- Navegador a 1440:
  - Los filtros del túnel van de blur(0) a blur(13px) según la posición.
  - `img/acceso/*.jpg` responden 200.
  - La vitrina de Nuit de Velours muestra GAL-02 sin fondo sobre su fondo de mármol, y ninguna foto viene de Unsplash.
  - El error de la consola es de una carga anterior a Ajustes 161.
- Tests: modelo 151/0, v2 97/0.

## Ajustes 168 — ficha de perfil editorial en Mi cuenta

- Pedido: «me gustaria este diseño de perfil de usuario». La referencia es una ficha «about-me» con una franja de datos, una foto grande en círculo, dos círculos pequeños con botoncito, cifras entre llaves y una palabra grande abajo.

### Implementación
- Módulo nuevo `js/ui/ficha-perfil.js`: `crearFichaPerfil(casa, perfil, { alCerrarSesion })`.
  - Franja: país, ID, perfil, correo y «Cerrar sesión».
  - Círculo grande con aro desplazado: la escena del primer favorito o, si no hay, de una destacada.
  - Círculo del favorito: su frontal sin fondo con nombre, tela y precio, y enlaza a la ficha del vestido.
  - Círculo grafito con las iniciales en dorado.
  - «{ 20**26** }»: el año del evento de la próxima cita o, si no hay, el actual.
  - «{ dd.**mm** }»: la próxima cita, o «{ sin cita }».
  - Marcas ■ con favoritos y encargos en confección; también citas activas y cotizaciones.
  - «( + ) **nueva**cita» enlaza a `#/citas`.
  - Abajo, «prototipo académico / datos ficticios» y la palabra «mi-**cuenta**» con «cuenta» en #856A2C.
- `index.html`: se agregó `#accountProfile` antes de la barra.
- `mi-espacio.js`: con sesión pinta la ficha y añade `.cuenta--perfil`, que oculta visualmente la cabecera (el h1 «Hola, …» sigue disponible para lectores de pantalla). El saludo y el correo de `#accountIntro` se quitan porque ya están en la ficha. Sin sesión se vacía la ficha.
- `css/cuenta.css`:
  - El lienzo usa `container-type: size` y una altura de `clamp(540px, min(52vw, 100svh − 210px), 700px)`; todo se posiciona en cqw y cqh.
  - Una línea horizontal cruza el lienzo al 44 %.
  - Por debajo de 760 px el lienzo pasa a una rejilla de dos columnas en flujo, sin la línea ni las marcas.
- La versión del CSS pasa a `?v=242`.

### Ruling
- Se usa la escena de un vestido en vez de una foto de la clienta: no hay fotos de clientas y no deben usarse datos reales. Si se quisiera otra foto, se cambia `protagonista()`.

### Verificación
- 1440 × 900, 1024 × 768 y 375 × 812: sin desborde horizontal y sin errores nuevos en la consola.
- Tests: modelo 151/0, v2 101/0.

## Ajustes 169 — retrato limpio: solo foto centrada y cuatro pestañas en círculo

- Pedido: la usuaria seleccionó 26 elementos de la ficha y comentó solo dos. «la que no tiene comentario quitalo, para que quede limpio. 25. que quede centrado al circulo exterior. 26. en vez de imagenes que sean las pestañas entonces seria 4 circulos alrededor del principal».

### Lo que se quitó
- País, ID y perfil de la franja.
- Nombre, tela y precio del favorito.
- «{ 2026 }», «Clienta de la maison», nombre, marcas ■ y cifras sueltas.
- «( + ) nuevacita», «{ sin cita }», el aviso y «mi-cuenta».
- La burbuja de iniciales: el pedido pide 4 círculos y esa burbuja tenía la misma forma.

### Lo que queda
- La franja tiene el correo y «Cerrar sesión», alineados a la derecha.
- La línea horizontal ahora va al 50 %.
- La foto queda centrada en su aro (`inset: -7%` parejo). Se comprobó que el centro de la foto y el del aro coinciden en (720, 485).
- Las cuatro pestañas son círculos en diagonal (`--dx`/`--dy` ±1, `--r` 40cqh) dentro de un `<nav aria-label="Secciones de mi cuenta">`. Cada una muestra la cifra (Antonio) y la etiqueta, y la sección abierta va en grafito con dorado.
- La barra `#accountBar` queda oculta con sesión. El foco tras cambiar de sección va al círculo activo.

### Ruling
- La clase `.ficha` chocaba con la ficha de los vestidos (`catalogo.css` y `botones.css`: `.ficha__etiqueta`, `.ficha__precio`, `.ficha__mas`, `.ficha__cita`). El bloque se renombró a `retrato`. También el diseño de Ajustes 168 heredaba, sin querer, estilos del catálogo.

### Verificación
- A 1440 y a 375 px se ven los 4 círculos alrededor de la foto, sin desborde.
- El clic en «Favoritos» cambia a `?seccion=favoritos` y lo marca como actual.
- La versión del CSS pasa a `?v=243`.
- Tests: modelo 151/0, v2 103/0.

## Ajustes 170 — fondo de seda en la revista

- Pedido: «ya agregué el fondo de seda en img/revista». El archivo es `img/revista/fondo.jpg`, de 1280 × 800: seda marfil con pliegues suaves, hecha con el prompt de Ajustes 167.
- `css/vistas.css`: la regla `.view[data-view="editorial"]::before` crea una capa fija (`position: fixed; inset: 0; z-index: -1`) con la foto en `cover` y un velo marfil arriba (de .55 a 0 en el 45 %) para que el buscador y las pestañas se lean bien. No se usa `background-attachment: fixed` porque falla en iOS. La capa solo existe mientras la vista de la revista está visible.
- La versión del CSS pasa a `?v=244`.
- Verificación: se revisó a 1440 y a 375 px. El fondo responde 200, las hojas de papel resaltan sobre la seda y no hay desborde. El error de la consola es de una carga anterior.
- Tests: modelo 151/0, v2 104/0.

## Ajustes 171 — pestaña activa oscura en la revista y perfil tipo panel en Mi cuenta

- Pedido: «cambiamos el diseño del perfil de usuario» (referencia de un panel con portada, avatar, cifras, pestañas con contador y una columna de recomendados, donación y premium) y «1. haz el color del boton activo oscuro» (pestaña «Índice» de la revista).

### Revista
- La pestaña activa (`.revista .pestana.is-active` y `[aria-current]`) va en grafito con letras marfil y sombra. Las pestañas del resto del sitio siguen doradas.

### Mi cuenta
- `js/ui/ficha-perfil.js` se reescribió con dos funciones.
- `crearFichaPerfil` arma la tarjeta principal:
  - Portada con la escena del favorito (o de una destacada).
  - Cifras en vidrio: favoritos, citas y encargos.
  - Avatar grafito con las iniciales en dorado, montado sobre la portada.
  - Nombre al centro. No lleva subtítulo, por la regla de no poner subtítulos bajo los títulos.
  - Acciones: «Agendar cita», un corazón que lleva a los favoritos del catálogo, unas tijeras que llevan a «a medida» y un botón para cerrar sesión.
  - Los iconos SVG se arman con createElementNS.
- `crearLateralPerfil` arma la columna lateral:
  - Recomendados: 3 destacadas que no son favoritas, con su recorte, la división y un botón «+» que abre el diseño.
  - Próxima cita: la cita o «No tienes citas próximas», con un botón oscuro.
  - Tarjeta oscura «Diseña a medida», que ocupa el lugar del «Unlock Premium» de la referencia.
- Equivalencias con la referencia: la donación pasó a «Próxima cita» y el color naranja pasó a grafito y dorado.
- `index.html`: se agregó `<aside id="accountAside">`.
- `mi-espacio.js`: vuelve la barra de pestañas con su contador (`account-tab`). Pestañas y contenido forman una sola tarjeta, y la pestaña activa va en grafito con el contador dorado.
- `css/cuenta.css`:
  - Se quitó el bloque del retrato (Ajustes 168 y 169).
  - `.pagina.cuenta.cuenta--perfil` es una rejilla `1fr 300px` con `align-content: start`. Hacía falta esa especificidad para ganarle a `.pagina.cuenta { display: flex }` de vistas.css.
  - La lateral es sticky.
  - Por debajo de 980 px queda una sola columna con la lateral al final.
  - Por debajo de 640 px las cifras suben al borde superior de la portada (antes las tapaba el avatar) y el botón «Agendar cita» queda solo con el icono.
- La versión del CSS pasa a `?v=245`.

### Verificación
- 1440 px: dos columnas como en la referencia.
- 375 px: una columna, las cifras se ven completas, la lateral queda al final, las miniaturas cargan y no hay desborde.
- La pestaña de la revista se ve en rgb(43, 46, 52) con letras rgb(248, 244, 238).
- Tests: modelo 151/0, v2 104/0 (las pruebas del perfil se reemplazaron por 6 nuevas).

## Ajustes 172 — perfil más limpio

- Pedido: «todo lo que marque quitalo». Lo marcado fue la caja de cifras de la portada, «Agendar cita», el corazón de favoritos, las tijeras de «a medida» y el enlace «Agendar otra» de Citas.
- `js/ui/ficha-perfil.js`: se quitaron las cifras (`perfil__cifras`), los tres botones y sus iconos (calendario, corazón y tijeras). `crearFichaPerfil` ya no recibe `cuentas`. La fila queda con un hueco a la izquierda, el nombre al centro y «Cerrar sesión» a la derecha.
- `mi-espacio.js`: «Próximas citas» queda como título solo, sin «Agendar otra». Para agendar siguen el enlace del estado vacío y la tarjeta «Próxima cita» de la lateral.
- `css/cuenta.css`:
  - Se quitaron las reglas de las cifras y de `.perfil__boton`.
  - Un regex se llevó el bloque `@media (max-width: 640px)`; la prueba de llaves balanceadas lo detectó y se reconstruyó con el avatar de 88 px y la fila `42px 1fr 42px`.
- La versión del CSS pasa a `?v=246`.
- Verificación a 1440 y a 375 px: sin cifras, un solo botón en la fila, sin «Agendar otra» y sin desborde.
- Tests: modelo 151/0, v2 105/0.

## Ajustes 173 — no se podía solicitar una cita con la sesión iniciada

- Reporte: «porque no se puede solicitar una cita, marca que revise los campos pero no marca, dejo los opcinales en blanco».
- Causa: con la sesión iniciada, `pintarPerfil` oculta y deshabilita el fieldset `#appointmentContact` (nombre, correo, teléfono y país). Pero `validateField` revisaba `field.disabled`, y esa propiedad es `false` en los campos de un fieldset deshabilitado (solo `:disabled` lo refleja). Por eso validaba esos cuatro campos vacíos y ocultos, los daba por inválidos, mostraba «Revisa los campos marcados» y mandaba el foco a un campo oculto, así que no se veía ninguna marca. Los campos opcionales no tenían que ver.
- Arreglo: `validateField` usa `field.matches(":disabled")`.
- Verificación en el navegador (con sesión):
  - Antes: `clientName.disabled === false` pero `matches(":disabled") === true`.
  - Después, con fecha del día siguiente, el horario de las 10:00, sin fecha de evento y sin mensaje: «Cita CIT-0004 registrada» sin campos inválidos.
  - Si faltan el servicio y el tipo de vestido, se marcan en pantalla.
  - Se respaldó `localStorage` antes de la prueba y se restauró después (verificado como idéntico), así que la cita de prueba no quedó guardada.
- Tests: modelo 151/0, v2 106/0.

## Ajustes 174 — sacudida en campos inválidos y citas sin recuadro de éxito

- Pedido: «si un campo falta por llenar, ya se pone el borde rojo pero agrega una animacion de sacudida horizontal, esto aplica para los campos de inicio de secion o para cualquier campo verificado. 1. que no se muestren la citas aqui» (el recuadro `#formSuccess` bajo «Solicitar cita»).

### Sacudida
- Módulo nuevo `js/ui/sacudir.js`: `sacudir(...elementos)` agrega `.sacude`, reinicia la animación si ya estaba y la quita en `animationend`.
- `css/vistas.css`: `@keyframes sacudida` (de −9 px a 0 en .5 s). Se anima siempre, igual que el resto del sitio.
- Dónde se usa:
  - **Citas:** los campos inválidos y la rejilla de horarios cuando no hay hora, al enviar. También el correo ya registrado y un horario rechazado por la agenda.
  - **Inicio de sesión:** antes solo mostraba un mensaje general. Ahora `acceso.campoError` («loginEmail», «signupName», «signupPhone» o «loginCode») marca ese campo con `has-error` y `aria-invalid`, le da borde rojo y foco, y lo sacude. La marca se quita al escribir. Si el error no corresponde a un campo, se sacude el mensaje.
  - **A medida y Backstage:** como sus errores salen en una caja de resumen, se sacude esa caja.
- La clave de repintado del acceso suma `intentos`.

### Citas
- Se quitaron `#formSuccess` (del HTML y del JS) y los imports que ya no se usaban. El aviso ahora dice «Cita CIT-… registrada, pendiente de confirmación. La verás en Mi cuenta.» y se anuncia a lectores de pantalla.

### Verificación en el navegador
- Citas con el servicio vacío: se sacuden appointmentService, dressType y slotGrid, con borde rojo, y la clase se quita al terminar.
- Inicio de sesión con «nocorreo»: borde rojo, foco y sacudida en loginEmail.
- Se respaldaron localStorage y sessionStorage, se cerró sesión para probar y se restauraron (verificados idénticos). El perfil volvió.

### Tests
- modelo 151/0, v2 110/0.

## Ajustes 175 — recomendados que siguen la configuración y «Revisar mi look» hasta el final

- Pedido: «1. como que no se ajusta muy bien las recomendaciones que se hacen dependiendo de como lo va configurando 2. a dar click que la seccion de tu look haga scroll hasta abajo». También preguntó qué recomendamos para un vestido 3D realista que cambie en vivo; se respondió en el chat, sin implementar.

### Recomendados
- Causa: solo contaban la silueta idéntica (1) y el color idéntico como texto (0.5). Los colores del configurador casi nunca coinciden letra por letra con los del catálogo («Rojo rubí» contra «Rojo carmín»), y la tela, los detalles y el precio no contaban.
- Módulo nuevo `js/model/afinidad.js`, con funciones puras:
  - **Silueta:** igual vale 4, misma familia de volumen vale 2 (amplias, en A y ceñidas).
  - **Color:** igual vale 3, misma familia de tono vale 2 (blancos, dorados, rosas, rojos, morados, azules, verdes, negros y platas; un color puede tener varias, como «Negro y oro»). Tonos claros vecinos valen 0.5.
  - **Tela:** todas las palabras en común valen 3, alguna vale 2.
  - **Detalles:** 0.75 por cada complemento compatible, con tope de 2.
  - **Precio:** penaliza la distancia al total actual, hasta −1.
  - `recomendarParaBorrador` excluye el vestido base y las otras divisiones, y devuelve `motivo` («Misma silueta», «Tono parecido», «Tela parecida»…).
- `a-medida.js`: `pintarRecomendados(casa, total)` usa la afinidad, y la etiqueta de cada tarjeta muestra el motivo en lugar de la silueta. Se repinta con el total ya cotizado.
- Verificación: Alta costura con columna negra recomienda Noir Étoile, Nocturne y Carmen («Misma silueta»). Con ball gown rojo rubí recomienda Séraphine («Mismo color»), Inès y Carmen («Tono parecido»).

### «Revisar mi look»
- Causa: llevaba el título al centro de la ventana, pero la tarjeta `.estudio__look` tiene su propio scroll (1008 px de contenido en 497 visibles), así que el total y los botones seguían ocultos.
- Arreglo: `scrollIntoView({ block: "nearest" })` y además `look.scrollTo({ top: scrollHeight })`. El foco pasa a «Guardar cotización».
- Verificación a 1440: el scroll interno queda en 490 de 491 y los botones son visibles.

### Tests
- modelo 151/0, v2 118/0 (8 pruebas nuevas de afinidad y del desplazamiento).

## Ajustes 176: el campo de al lado ya no se deforma cuando aparece un error

- Pedido: «cuando aparece el texto rojo, no mantiene su altura, se deforma» (Servicio y División en Citas).
- Causa:
  - `.form-field` es una cuadrícula de tres filas: etiqueta, campo y mensaje.
  - Al aparecer el mensaje de error, la fila `.fila` crece de 79 a 108 px.
  - El campo vecino, sin error, se estiraba y repartía el espacio extra entre sus filas. La caja de Servicio pasaba de 53 a 67 px y bajaba 14 px.
- Arreglo: se añadió `align-content: start` a `.form-field` en vistas.css. Aplica en todos los formularios. CSS ?v=248.
- Verificación a 1440: con error en División, las dos cajas miden 53 px a la misma altura. No hay desbordamiento horizontal.
- Tests: modelo 151/0 (sin cambios de JS), v2 119/0 (1 prueba nueva).

## Ajustes 177: transición entre páginas, Inicio solo con hero, intro que se vuelve píldora, flechas del carrusel y muro de Citas

- Pedido: «al cambiar pagina haz una transicion, usa el efecto que tiene la segunda seccion en inicio (el de los rectangulos). quita todas las secciones despues del hero. la entrada del logo al recargar la pagina, no me convence, el contenedor tiene que ir formando la pildora al hacerse pequeño… 1. para el muro usa imagenes; frontal, perfil, 3-4 y espalda de diferentes vestidos que no se repita. 2. quita este boton y mueve los botones de las flechas aqui».
- Ruling: «quita todas las secciones después del hero» se aplicó a Inicio. El efecto de rectángulos de su segunda sección pasa a ser la transición, así que Tres universos, Creaciones emblemáticas y Descubre la maison ya no hacen falta. Si se refería a otra página, Inicio se puede restaurar desde esta entrada.

### Transición entre páginas
- Archivo nuevo `js/ui/cortina.js`, con la función `conCortina(cambiar)`:
  - Seis franjas grafito suben escalonadas, 50 ms cada una, con un hueco de 9 px que se cierra al llegar arriba.
  - Con la pantalla cubierta se ejecuta `showView`. Después las franjas se recogen hacia arriba en el mismo orden.
  - Cubrir tarda 750 ms y descubrir 800 ms.
  - Si llega otra navegación mientras cubre, solo se muestra la última.
- `app.js`:
  - `router.onChange` usa la cortina solo cuando cambia el nombre de la vista. Los filtros y `?diseno=` siguen sin transición.
  - El menú y la búsqueda se cierran al empezar.
  - `mostrada` guarda la vista realmente visible para su `leave()`.
- CSS en nav.css: `.cortina` tiene z-index 145, debajo de la barra (150) y del menú (170).

### Inicio
- Se quitaron `.telon`, `#escena`, Creaciones emblemáticas y Descubre la maison. `inicio.js` solo pinta el hero.
- `escena.js` y `apiladas.js` ya no se importan. Se conservan porque los tests usan las funciones puras de `escena.js`. El CSS de esas secciones en inicio.css queda sin uso.

### Intro
- Antes, el telón marfil subía y la píldora se abría aparte.
- Ahora `.intro::before`, el marfil de pantalla completa, se encoge con `clip-path: inset(... round radio)` hasta la caja de la píldora, medida en `medirPildora()` con las variables `--pildora-t/r/b/l/radio`. Las esquinas se redondean mientras se achica.
- Al llegar, el marfil se desvanece (1.1 s) mientras aparece el vidrio de la píldora real (1.05 s).
- La sombra va en el padre, con `filter: drop-shadow`, porque clip-path recortaría la del marfil.
- Se quitó `@keyframes formarPildora`.

### Colecciones
- Se quitó el enlace «Ver la colección»: la colección se abre tocando la tarjeta del frente, que ya era un enlace.
- `.carrusel__pasos` (↑↓) quedó en columna junto a la línea vertical de `.carrusel__accion`.
- Móvil (≤900): `.carrusel__derecha` y `.carrusel__accion` usan `display: contents`. La temporada va en la columna 2, fila 1, y las flechas en la columna 2, fila 3, como antes.

### Muro de Citas
- `fotosDelMuro(prendas)`:
  - Toma 24 lugares, cada uno con un vestido distinto entre los que tienen las cuatro vistas. XV-01 queda fuera.
  - La vista alterna frontal, perfil, 3/4 y espalda.
  - Cada columna toma los lugares 0, 3, 6…, así que mezcla divisiones.
- Se descartó intercalar por división: con el reparto por columnas, cada columna quedaba de una sola división.
- La pista sigue duplicada para el bucle sin fin, que es inherente al efecto.

### Verificación
- 1440:
  - La intro muestra el marfil encogiéndose a un rectángulo redondeado con sombra camino a la píldora.
  - La cortina se vio a mitad del recorrido al ir de Inicio a Colecciones.
  - Las flechas quedan junto a la línea y `.carrusel__ver` ya no existe.
  - El muro tiene 24 fotos únicas de 24 vestidos.
- 375:
  - Colecciones muestra las flechas abajo a la derecha.
  - Inicio solo tiene el hero (825 px de alto).
- Sin desbordamiento horizontal. La consola solo muestra el error viejo de cuaderno.
- CSS ?v=249.

### Tests
- modelo 151/0, v2 126/0.
- Se quitó «muro» de la prueba de fotoCarrusel y hay 7 pruebas nuevas.

## Ajustes 178: transición con gradiente oscuro, intro en dos tiempos y hero con baraja en el catálogo

- Pedido: «que el fondo de transcicion de pagina sea un gradiante oscuro. en la transicion de entrada que desaparezca el fondo por completo y nomas se mueva el logo a su posicion, primero se mueve el logo y luego desparece el fondo, 1-2s entre efecto. para cada categoria y catalogo crea un hero, aprecen unas cartas apiladas, al hacer scroll se se muestran como baraja se vuelve apilar luego bajan a la posicion de la primera carta y se van desapilando revelando el grid de los vestidos.»

### Cortina
- `.cortina__franja` ahora usa un gradiente oscuro de 155°, de #3a3d45 a #2b2e34 y #16171b, con un leve brillo dorado radial.
- Lleva `background-attachment: fixed`, así el gradiente es continuo de una franja a otra.

### Intro
- Se quitó el encogimiento a la píldora de Ajustes 177 (clip-path, `medirPildora`, sombra).
- Nueva secuencia:
  - A los 2.6 s el logo viaja a la barra en 1.3 s, con el fondo marfil completo y quieto.
  - 1.5 s después de empezar el viaje, el fondo desaparece por completo con un fundido de .8 s. A la vez aparece el vidrio de la píldora.
  - El contenido entra a los 4.9 s (antes 3.9 s).

### Hero con baraja (catálogo, Novias, Quinceañeras, Alta costura y Mis favoritos)
- Archivo nuevo `js/ui/baraja.js` con `crearBaraja({ vista, rejilla })`. El hero es una sección de 230vh con escena sticky y el título de la vista, que dejó la cabecera del catálogo.
- Las primeras 7 cartas del resultado viven en una capa fija (`.baraja__mazo`, z-index 4).
- El recorrido t va de 0 a 1: desde el tope del hero hasta que la primera tarjeta del grid llega al 18 % superior. Tramos:
  - **Abanico** (.06–.32): arco de ±40° con radio de hasta 46vw.
  - **Junta** (.32–.5): vuelve a apilarse, con un leve desorden por carta.
  - **Baja** (.5–.72): el mazo viaja a la posición viva (`getBoundingClientRect`) de la primera tarjeta y escala a su tamaño.
  - **Reparte** (.72–1): las cartas 1…6 salen escalonadas, .1 cada una, hacia su tarjeta. La 0 se queda en su lugar.
- Al aterrizar cada carta aparece su tarjeta real (`.is-en-baraja` → `visibility: hidden` mientras viaja). El resto del grid aparece con `--baraja-revela`.
- Con t ≥ 1 se apaga la capa y el grid queda normal.
- Todo depende del scroll, así que en reversa se ve al revés.
- `catalogo.js` llama `baraja.actualizar(prendas, tarjetas)` solo cuando cambia el resultado (filtros); si no, `baraja.pintar()`.
- Se corrigió que la última carta llegara en 0.9999 por redondeo: ahora llega en 0.98.

### Verificación
- 1440:
  - Novias: apilado, abanico amplio, junta, baja y se reparte en el grid; al final la capa está oculta y no queda ninguna tarjeta escondida.
  - Catálogo también muestra su hero.
  - La intro a los 3.9 s tiene el logo en la píldora con el fondo completo; a los 5.1 s el fondo se está desvaneciendo.
  - La cortina se ve oscura.
- 375: el abanico llena la pantalla, el mazo aterriza en la primera tarjeta de la rejilla de 2 columnas y no hay desbordamiento horizontal.
- La consola solo muestra el error viejo de cuaderno.
- CSS ?v=250.

### Tests
- modelo 151/0, v2 133/0.
- Se quitó la prueba de la intro de Ajustes 177 y hay 8 pruebas nuevas.

## Ajustes 179: el catálogo usa una imagen fija en lugar de la baraja, y el carrusel pierde la línea vertical

- Pedido: «mejor quita la animacion de tarjetas de los headers, en vez que sea una imagen fija, que al hacer scroll el contenido pasa sobre ella. 1. quitalo» (la línea vertical junto a las flechas de Colecciones).

### Hero del catálogo y de cada división
- Se quitó la baraja de Ajustes 178: se borró `js/ui/baraja.js`, junto con su CSS y sus pruebas.
- Ahora `.cat-portada` es una sección de 100svh con `clip-path: inset(0)`. Su imagen (`.cat-portada__imagen`) es `position: fixed`, así que queda quieta y recortada a la sección.
- Lleva un velo oscuro abajo y el título grande en marfil.
- La sección `.catalogo` siguiente sube sobre la foto: fondo marfil, z-index 1, esquinas superiores de 2rem, `margin-top: -2rem` y una sombra hacia arriba.
- Imagen elegida con `portadaDelCatalogo(casa, division)`:
  - Usa la portada propia de la primera colección activa de la división (img/vitrina).
  - En el catálogo completo usa la de cualquier colección.
  - Si no hay portada, usa la escena de un vestido. Si tampoco hay, `.cat-portada--sin-imagen` deja el título en grafito.
- Verificación:
  - Novias usa COL-NOV-LUM y Quinceañeras COL-XV-ETO.
  - Catálogo a 375 usa COL-NOV-LUM.
  - Al hacer scroll la imagen sigue en `top: 0` mientras el contenido sube.
  - No hay desbordamiento horizontal.
- La función no se prueba en Node porque `catalogo.js` necesita el DOM; se comprobó en el navegador.

### Colecciones
- Se quitó `.carrusel__vertical`, tanto del JS como del CSS. En `.carrusel__accion` solo quedan las flechas.

### Tests
- CSS ?v=251.
- modelo 151/0, v2 130/0: se quitaron las 5 pruebas de la baraja y hay 3 nuevas.

## Ajustes 180: la foto del catálogo se ve solo por una ventana arriba del título

- Pedido: «pon un recuadro arriba del titulo para que sea como una ventana nomas».
- El hero `.cat-portada` ahora es marfil:
  - Un recuadro `.cat-portada__ventana` de hasta 68rem de ancho y 52vh de alto, con esquinas redondeadas, va arriba del título.
  - El título de la división va abajo, en grafito.
  - Se quitaron el velo oscuro de pantalla completa y el título en marfil.
- La foto sigue con `position: fixed` y la recorta el `clip-path: inset(0 round radio)` del recuadro. Al hacer scroll la ventana se mueve y la foto se queda quieta.
- El contenido del catálogo sigue subiendo sobre todo, igual que en Ajustes 179.
- Verificación:
  - A 1440, Alta costura muestra la ventana con COL-GAL arriba del título.
  - Con scroll de 0.35vh, la ventana queda en −169 px y la foto sigue en 0.
  - A 375, la ventana ocupa el ancho con márgenes y el título queda debajo.
  - No hay desbordamiento horizontal.
- CSS ?v=252.
- Tests: modelo 151/0, v2 130/0 (se actualizó la prueba del hero).

## Ajustes 181: la foto del catálogo pasa a ser el fondo del título, en una banda a todo el ancho

- Pedido: «como en la imagen, el fondo del titulo sea la imagen». La referencia es una banda a todo el ancho con foto de fondo, velo oscuro y, encima, ceja, título y filete corto.
- `.cat-portada__ventana` ahora es una banda a todo el ancho:
  - Alto mínimo `clamp(24rem, 70vh, 44rem)`, `clip-path: inset(0)` y sin esquinas redondeadas.
  - La foto sigue con `position: fixed` y la banda la recorta, así que sigue funcionando como ventana.
- Velo oscuro horizontal, de .62 a .3.
- Encima, alineado a la izquierda dentro de `--max-width`:
  - Ceja: «Catálogo» en divisiones y en favoritos, «Maison Aurélie» en el catálogo completo.
  - Título en marfil.
  - Filete dorado de 4.5rem.
- `.catalogo` sigue después con fondo marfil, sin la superposición de esquinas redondeadas de Ajustes 179.
- Verificación:
  - A 1440, Novias se ve como la referencia.
  - Con scroll de 0.4vh, la banda queda en −260 px y la foto sigue en 0.
  - A 375, la banda es alta, con la ceja, el título y el filete.
  - No hay desbordamiento horizontal.
- CSS ?v=253.
- Tests: modelo 151/0, v2 130/0.

## Ajustes 182: asesor con círculos flotantes, texto más chico y tarjetas que solo se animan al cambiar de evento

- Pedido: «que sean circulos con imagenes flotando con un movimiento sutil, no giran (referencia O/M). 2. letra un poco mas pequeña 3. las tarjetas nomas se recargan al escojer un evento nuevo. al aplicar un filtro se actualizan automaticamente sin recarga. agrega un efecto fade al aparecer las tarjetas asi como cuando se deselecciona el evento».

### Estado vacío
- `js/ui/tunel.js` se reescribió; conserva el nombre, la clase `.tunel` y `crearTunel`, que usan el asesor y la regla `:has`.
- Ahora son 9 círculos (`CIRCULOS`) con fotos de escena alrededor del texto:
  - Miden de 54 a 104 px y en móvil se escalan a .7.
  - Entran con fade y escala, escalonados.
  - Luego flotan con `@keyframes flotar`, que solo usa `translate`: cada uno con su amplitud, duración (5.5–8.2 s) y desfase. No giran.
- Se quitaron del CSS las paredes 3D, los keyframes `tunel-*` y las reglas `is-emergiendo`.

### Texto
- `.tunel__texto` pasa de `clamp(1.9rem, 3.4vw, 3rem)` a `clamp(1.3rem, 2.1vw, 1.8rem)`.

### Tarjetas
- `asesor.js` deja de usar `archivo.cambiar()`, que hacía salir y entrar todas las fichas en cada cálculo. `montarArchivo` sigue para el toque táctil.
- Nueva función `mostrar(nodos, evento)`:
  - Con el mismo evento y tarjetas a la vista, `replaceChildren` sin animación.
  - Al elegir o cambiar el evento, se desvanece lo que esté a la vista (tarjetas o círculos, 380 ms). Después las tarjetas entran con fade y una subida de 14 px, escalonadas 80 ms.
  - Al quitar el evento, las tarjetas se desvanecen y los círculos vuelven con fade (650 ms).
  - `turno` descarta las pinturas viejas y `saliendo` evita repetir el fundido.
- Verificación a 1440:
  - Al elegir Boda, los círculos se desvanecen y las 6 tarjetas hacen fade.
  - Al marcar o desmarcar un color, hay 0 animaciones y siguen 6 tarjetas.
  - Al quitar Boda, la lista se desvanece, queda vacía y los círculos vuelven con fade.
- A 375, los círculos quedan alrededor del texto y no hay desbordamiento horizontal.
- Las preferencias del asesor (`maison:asesor`) se respaldaron y se restauraron idénticas.

### Tests
- CSS ?v=254.
- modelo 151/0, v2 135/0 (5 pruebas nuevas).

## Ajustes 183: fotos propias en los encabezados del catálogo y fade del asesor al aplicar un filtro

- Pedido: «ya agregué las imágenes en img/catalogo. 1. hace un flick al aplicar un filtro, agrega un fade out y fade in» (tarjeta del asesor).

### Encabezados
- `img/catalogo/` tiene `catalogo.jpg`, `novias.jpg`, `quinceaneras.jpg` y `alta-costura.jpg`, de 1280×720.
- Ruling: el archivo llegó como `quinceaaneras.jpg`, con doble «a». Se renombró a `quinceaneras.jpg` para que coincida con el id de la división. Costo si estaba mal: ninguno, porque es el mismo archivo.
- Nueva función `portadaCatalogoDe(division)` en fotos-prendas.js. `portadaDelCatalogo` la usa primero; las portadas de colección y las escenas quedan de respaldo.
- Verificación a 1440: Quinceañeras muestra el ramo en la hacienda, Alta costura la gala con fotógrafos, Novias su foto y Catálogo el atelier.

### Asesor
- Causa del parpadeo: al filtrar, las tarjetas se reemplazaban sin animación. Las fotos nuevas, `loading="lazy"`, tardaban en cargar y se veían en blanco un instante.
- Arreglo en `mostrar()`, cuando se filtra con el mismo evento:
  - Fade out de la lista (220 ms) en paralelo con `fotosListas(nodos)`. Esa función pone las fotos en `eager` y espera `img.decode()`, con un tope de 600 ms.
  - Después se reemplazan las tarjetas y la lista vuelve con un fade in de 320 ms.
- `oculto` evita repetir el fade out si llegan filtros seguidos. La ruta de error limpia ese estado.
- Verificación: con dos filtros seguidos se midieron 101 cuadros. En ninguno se vio la lista con fotos sin cargar; la opacidad bajó a 0 y terminó en 1 con 6 tarjetas.
- Las preferencias del asesor se respaldaron y se restauraron idénticas.

### Tests
- modelo 151/0, v2 138/0 (3 pruebas nuevas).

## Ajustes 184: rediseño de La maison

- Pedido: «cambia el diseño de acerca de la mansion», con la referencia de una página "About us" de agencia: título enorme, cinta de servicios, intro en dos columnas, fila de fotos y cifras en tarjetas.

### Estructura nueva (index.html, vista `maison`)
- Título enorme `h1.maison__titulo`, «LA MAISON» en mayúsculas. Conserva `id="aboutTitle"`, `tabindex` y `data-view-heading`.
- Cinta `.maison__cinta`: lista de oficios repetida dos veces para un bucle continuo de 38 s. Es `aria-hidden` y separa con puntos dorados dibujados en CSS, no con «·».
- Intro en dos columnas:
  - Izquierda: ceja «Sobre Maison Aurélie» con punto dorado.
  - Derecha: frase grande con «inolvidables» en dorado texto #856A2C y los tres párrafos de antes.
- Fila de cuatro fotos del taller (TEC-02, TEC-04, TEC-01, TEC-05 de img/revista):
  - Tienen alturas y desfases distintos y salen por las orillas (−5vw), como en la referencia.
  - En móvil quedan en 2×2 escalonadas.
- Logros:
  - A la izquierda, la frase «Guiadas por el detalle, medidas por los vestidos que perduran» y el botón «Agenda tu cita», que lleva a #/citas.
  - A la derecha, cuatro cifras en tarjetas 2×2; la primera es oscura (grafito).
  - Cifras: +1,800 vestidos, 27 años, 100% a mano y 3 pruebas privadas por vestido. La última es nueva y ficticia.
- «Tres principios» se queda, pero sin paneles de vidrio: tres columnas con filete superior.

### Rulings
- Ruling: se usaron fotos locales de la revista en lugar de las de Unsplash (aboutAtelier, aboutFabric) — muestran el oficio del atelier y no dependen de la red — costo si estaba mal: cambiar cuatro `src`.
- Ruling: las figuras no llevan `media-frame` — esa clase oculta la imagen hasta que `loadImage` añade `is-loaded`, y estas fotos son estáticas. En la primera prueba salieron en blanco por eso — costo si estaba mal: ninguno.
- Ruling: se mantuvo la sección «Tres principios», que la referencia no tiene — es contenido del proyecto y no estorba — costo si estaba mal: borrar una sección.

### CSS y verificación
- CSS ?v=255. Se quitaron `.maison__grid`, `.maison__entrada` y las variantes `--alta` y `--chica`, también de las reglas de tableta y móvil.
- Verificación a 1440, 1024 y 375:
  - Las cuatro fotos cargan.
  - No hay desbordamiento horizontal.
  - El título mide 208.8 px a 1440.
  - El único error de consola es el viejo del cuaderno.

### Tests
- modelo 151/0, v2 143/0 (5 pruebas nuevas).

## Ajustes 185: carrete infinito en La maison y vestido que sale de la tarjeta al hacer hover

- Pedido: «1. quitales ese efecto de fade in. mejor un carusel infinito sin controles, no tan rapido 2. al hacer hover el vestido crezca y se salga de la caja usando la imagen sin fondo con una transicion suave».

### Carrete de La maison
- `.maison__fotos` ahora contiene `.maison__carrete`: las seis fotos TEC de la revista más una segunda tanda idéntica con `aria-hidden`, para cerrar el bucle.
- Avanza con `@keyframes maisonCarrete` (translateX −50%): 90 s en escritorio y 70 s en móvil. Es lineal e infinito, sin controles.
- Las figuras ya no llevan `.reveal`, así que no hay fade de entrada.
- Cada foto tiene un ancho, una proporción y un desfase vertical propios. El espacio entre fotos es `margin-right` para que el −50% sea exacto.

### Tarjeta de vestido (`js/ui/tarjeta.js`, `css/tarjeta.css`)
- `recorteDeTarjeta(prenda)` devuelve `frontal.png` solo si la foto principal es la frontal propia. Si Backstage cambió la foto, la tarjeta conserva el zoom de antes.
- La tarjeta con recorte lleva `.tarjeta--recorte`:
  - La tarjeta tiene `overflow: visible` y solo la media recorta, con el mismo radio.
  - El PNG `img.tarjeta__recorte` va anclado abajo y al centro, con altura del 97% y sombra suave.
- El PNG (~0.9 MB) se pide en el primer `pointerenter` o `focusin`. Al cargar, la tarjeta recibe `.tiene-recorte`.
- En hover (solo con `@media (hover: hover)`):
  - La foto se desvanece sobre un fondo #fbfaf8.
  - El recorte aparece y crece a `scale(1.16)` desde la base (0.9 s, `--ease-luxe`), así que la cabeza y la falda salen de la caja.
  - La tarjeta sube a z-index 6 para quedar sobre sus vecinas.
- La píldora, el corazón y la etiqueta quedan encima del vestido.

### Verificación
- 1440, Novias: las 8 tarjetas tienen recorte. En hover, Céleste sale por arriba y por los lados con la píldora encima.
- La maison: el carrete se anima, hay 12 figuras, 0 `.reveal` y no hay desbordamiento a 1440 ni a 375.

### Tests
- CSS ?v=256.
- modelo 151/0, v2 149/0. Hay 6 pruebas nuevas, y la de Ajustes 184 ahora espera 6 fotos con alt.

## Ajustes 186: hover del vestido sin desdoble (recorte alineado y transición sincronizada)

- Pedido: «mas suave la transicion, se nota, la imagen crece mucho mas rapido de lo que desaparece la imagen».

### Causa
- `frontal.png` está recortado al contorno del vestido, pero se colocaba con un alto fijo del 97%, así que no coincidía con el vestido de la foto.
- Además, el recorte crecía con su propia curva (0.9 s) mientras la foto se desvanecía con otra (0.7 s) y no crecía. Durante el cruce se veían dos vestidos de distinto tamaño.

### Arreglo
- `ENCUADRE_RECORTE` en `fotos-prendas.js` guarda, para los 28 vestidos, `[arriba, alto, centro]` del vestido dentro de `frontal.jpg`.
  - Se midió en el navegador comparando la silueta del PNG con la foto, a varias escalas y posiciones: primero a 160 px y luego afinado a 320 px.
  - El error cuadrático medio de luminancia quedó entre 2 y 242. Los de alta costura son los más altos porque tienen colores oscuros.
- `encuadrarRecorte({ancho, alto, fotoAncho, fotoAlto}, encuadre)` se movió a `fotos-prendas.js` porque es pura y así se prueba en Node.
  - Aplica la geometría de `object-fit: cover`: escala, sobrante centrado y vestido.
  - Devuelve `top`, `height` y `left` en porcentaje de la tarjeta, más el punto de crecimiento: la base del vestido.
- `tarjeta.js` coloca el recorte en cada `pointerenter` o `focusin`, con el tamaño real de la tarjeta, y fija `--origen-recorte`. Antes de mostrarlo espera a que el PNG se decodifique (`img.decode()`).
- CSS:
  - La foto y el recorte usan el mismo `transform-origin` y la misma transición: `opacity .7s ease-in-out` y `transform 1.2s cubic-bezier(.33,0,.2,1)`.
  - En hover los dos van a `scale(1.16)` juntos, así que crecen como uno solo mientras se cruzan.
  - El recorte se centra con `translate: -50% 0`, separado de `transform`.

### Verificación
- Prueba de diferencia (`mix-blend-mode: difference`) en las 4 primeras tarjetas de Novias: las siluetas salen negras, sin bordes dobles.
- En los cuadros a mitad del hover de Élodie se ve un solo vestido que crece. Al terminar, el vestido sale de la caja y la píldora queda encima.
- El único error de consola es el viejo del cuaderno.

### Tests
- CSS ?v=257.
- modelo 151/0, v2 153/0. Hay 4 pruebas nuevas. Se ajustaron dos de Ajustes 185 por el nombre del listener y el `transform` sin `translateX`.

## Ajustes 187: el vestido no se vuelve transparente al crecer

- Pedido: «pero que no se haga transparente la imagen al crecer, se ve la linea de la caja cuando sale».
- Causa: el recorte y la foto se cruzaban en opacidad durante 0.7 s. Mientras el recorte estaba a medias, la orilla de la caja se veía a través del vestido al salir.
- Arreglo en `.tarjeta__recorte`:
  - La transición es `opacity 0s linear var(--crece)`. En hover, `transition-delay: 0s` hace que el recorte aparezca opaco al instante y que se oculte también de golpe, pero solo cuando terminó de encoger (1.2 s).
  - Como está alineado con la foto (Ajustes 186), el cambio no se nota.
  - La foto sigue desvanecida debajo, así que solo su fondo de estudio cambia al marfil de la caja.
- Verificación a 1440 (Céleste): a mitad del hover el recorte tiene opacidad 1 y la foto 0.0096. El vestido se ve sólido al salir de la caja y al soltar regresa sin desdoble.
- Lo que se ve a través del velo de tul es la transparencia propia del PNG, no un cruce.

### Tests
- CSS ?v=258.
- modelo 151/0, v2 154/0. Hay 1 prueba nueva y se ajustó la de Ajustes 186.

## Ajustes 188: SPA con la dirección siempre en «#»

- Pedido: «me dijo el profe que tenía que ser una single page application, que siempre se tiene que quedar en #, no debe de cambiar ej. #/catalogo. dijo que era poner y quitar páginas en una sola página con js».

### Router (`js/core/router.js`)
- La ruta actual vive en memoria (`router.current`, `router.ruta`) y en `history.state.ruta`. La barra de direcciones queda siempre en `URL_FIJA = "#"`.
- `navigate(ruta)` hace `history.pushState({ruta}, "", "#")` y resuelve la vista. Así hay entrada de historial con la misma URL, y atrás y adelante funcionan.
- `replace(ruta)` hace `history.replaceState` también a «#». Lo usan los filtros y el cambio de vestido en Colecciones.
- `popstate` resuelve con `event.state.ruta`. Si se pega «#/…» en la barra con la página abierta, toma esa ruta y vuelve a dejar «#».
- Un solo listener en `document` intercepta los clics en `a[href^="#"]`:
  - Si es «#/…», navega con JS.
  - Si es un ancla interna (#contenido, #cfgSummaryTitle), da foco y hace scroll sin tocar la URL.
  - Respeta Ctrl, Cmd, Shift, clic medio y `target=_blank`.
- Al arrancar toma la ruta de un enlace compartido («…/#/catalogo/NOV-01») o de `history.state` al recargar, y normaliza la dirección a «#».
- Se quitó `hashchange`. `parse()` ya no lee `location`.
- `enlace(ruta)` arma la URL completa para compartir, ya que `location.href` ahora siempre es «…/#».

### Módulos que leían o escribían el hash
- app.js: la posición de scroll se guarda por `router.ruta` y se compara con `history.state.ruta`.
- pasarela.js: `router.navigate` en lugar de `location.hash =`.
- profile.js: la ruta de regreso tras iniciar sesión usa `router.ruta`.
- colecciones.js: compara con `router.ruta`.
- catalogo.js y editorial.js: compartir usa `router.enlace()`.
- index.html: el script del intro toma la ruta de `location.hash` o de `history.state` para saltarse la animación en Backstage.
- README: se describe la SPA con URL fija.

### Verificación
- Inicio → Catálogo → ficha → La maison: la vista correcta en cada paso, con `location.href` siempre en `http://localhost:8124/#`.
- Atrás, atrás y adelante devuelven ficha, catálogo y ficha.
- Novias desde el menú muestra el encabezado de novias. Colecciones funciona.
- Recargar en Colecciones y en La maison se queda en la misma vista.
- Pegar `/#/catalogo/NOV-03` con la página abierta abre Élodie y la dirección vuelve a «#».
- Abrir `/#/maison` en limpio también normaliza a «#».
- El único error de consola es el viejo del cuaderno.

### Rulings
- Ruling: los enlaces internos se dejaron como `href="#/…"` y se interceptan con un listener — así el HTML sigue siendo semántico y el teclado y el lector de pantalla funcionan igual — costo si el profesor pide quitar también los href: cambiarlos a `data-ruta` en HTML y JS.
- Ruling: un enlace compartido con «#/…» se acepta al abrir y se normaliza a «#» — conserva el compartir de fichas y artículos sin que la barra muestre la ruta al navegar — costo si estaba mal: quitar esa rama en `start()`.

### Incidente
- Para simular una pestaña nueva se ejecutó `sessionStorage.clear()` en la pestaña de vista previa sin respaldarlo antes.
- Solo se perdió memoria de navegación de esa pestaña: `maison:scroll`, `maison:ultimaLista`, `maison:volver`, el carrusel activo y la hoja y la última página de la revista.
- `localStorage` (cuentas, favoritos, citas, preferencias) no se tocó.

### Tests
- CSS ?v=259.
- modelo 151/0, v2 159/0. Hay 5 pruebas nuevas; una verifica que ningún otro módulo use `location.hash`.

## Ajustes 189 — Modelo 3D del vestido en vivo (diseño a medida)
- Petición: «como hacemos para el modelo 3d del vestido en vivo» → opción A (vestido paramétrico sobre maniquí).
- `js/model/vestido-3d.js` (nuevo, puro, sin DOM): arma la geometría desde el borrador.
  - Cuerpo según busto, cintura, cadera y estatura (elipses de Ramanujan, Catmull-Rom).
  - Seis siluetas con vuelo, pliegues y cola.
  - Ocho telas con brillo, seda, terciopelo, transparencia, patrón (encaje, bordado, mikado) y destellos.
  - Tules en tres capas sobre forro.
  - Velo catedral y corto, capa, cinturón y crinolina.
  - Maniquí de lino, cuello de madera, poste de latón y pedestal de mármol.
- `js/ui/visor-3d.js` (nuevo): WebGL del navegador sin bibliotecas.
  - Un solo shader con luz de estudio (principal cálida, relleno frío, contraluz) y tonos ACES.
  - Sombra de contacto; las transparencias se dibujan de atrás hacia adelante.
  - Transición de 750 ms al cambiar forma, color o tela.
  - Giro con inercia (ratón, dedo o flechas); a los 2.6 s quieto vuelve a girar solo.
  - Sólo dibuja cuando se ve (IntersectionObserver + visibilitychange); DPR ≤ 2.
  - Expone `role="img"` y una `aria-label` con la descripción.
- `a-medida.js`: el visor se crea una vez y `pintarResumen` lo actualiza en vivo.
  - Sin WebGL, si falla el shader o si se pierde el contexto, se usa el boceto SVG de siempre.
- `index.html` y `vistas.css`: pista «Arrastra para girar», que se oculta al primer giro.
  - `.con-3d` oculta el pedestal CSS.
  - `touch-action: pan-y` para que en móvil la página siga desplazándose.
- Verificado en 1440 y 375:
  - Ball gown de mikado rubí con cristales; Princesa de tul marfil; Sirena de satén champagne; Columna de terciopelo azul noche y esmeralda; Línea A de encaje rosa.
  - Tul brillante con cinturón y capa; organza bordada con velo catedral; medidas de 150/120 frente a 190/88.
  - El arrastre gira el modelo. Sin desbordamiento y sin errores nuevos en consola.
  - El borrador del usuario (`maison:borrador`) se respaldó antes de probar y se restauró al final.

### Rulings
- Ruling: WebGL propio en lugar de Three.js — no se descarga nada y el proyecto sigue sin frameworks, como pide el PDF — costo si estaba mal: más código propio (≈350 líneas) que mantener; migrar a Three.js sería reescribir `visor-3d.js`, pero `vestido-3d.js` (la geometría) se reutiliza.
- Ruling: la tiara y los guantes no se dibujan en 3D — el maniquí no tiene cabeza ni brazos — costo si estaba mal: siguen en el resumen y en el precio, sólo no se ven en el modelo.
- Ruling: la cola del velo y de la capa se acortaron (+22 y +8 cm sobre la cola del vestido) — así el pedestal no sale de cuadro — costo si estaba mal: el velo catedral se ve más corto que uno real.

### Tests
- CSS ?v=261.
- modelo 163/0 (12 nuevas: mallas válidas en 24 combinaciones, orden de vuelos, sirena, medidas, piezas por tela y detalles, materiales).
- v2 166/0 (7 nuevas: sin bibliotecas externas, respaldo SVG, accesibilidad, sólo dibuja visible, CSS).

## Ajustes 190 — Texturas y luz más reales en el vestido 3D
- Petición: «se puede textutrizar, hacerlo ver mas real».
- `js/model/texturas-tela.js` (nuevo, puro): genera con matemáticas 9 texturas que se repiten sin costura. No hay imágenes descargadas.
  - Satén, mikado (sarga), crepé (grano), terciopelo (pelo aplastado), tul (red hexagonal) y lino del maniquí.
  - Encaje Chantilly: flores con cordón, hojas, tallos y puntos sobre red de rombos calada.
  - Organza bordada: ramitos con puntada de satén.
  - Mármol con vetas.
  - Cada una se empaca en RGBA: pendiente del relieve, tono y máscara (calado o hilo).
- `js/ui/visor-3d.js`, shader nuevo:
  - Textura proyectada en tres planos (cm reales, sin estirarse en el bajo), con mipmaps y filtro anisotrópico.
  - Relieve por pendiente y brillo de fibra (Kajiya-Kay) en el satén, que corre a lo largo de los pliegues.
  - Reflejo de un estudio con dos cajas de luz y Fresnel; el tul deja pasar la contraluz.
  - Latón, madera y mármol pulidos.
  - La textura cambia a mitad de la transición.
- `vestido-3d.js`:
  - Pliegues de distinto tamaño, de cresta redonda, abiertos en abanico, con arrugas finas arriba.
  - El bajo ondula con los pliegues; la resolución pasa de 112 a 144 lados.
  - El encaje va sobre un forro «ilusión» (tono piel mezclado con el color).
- Verificado en 1440 (copia del lienzo ampliada a resolución real) y en 375:
  - Ball gown de satén champagne y azul noche; Sirena de encaje negro; Princesa de organza bordada blanco perla.
  - Columna de terciopelo rubí; Ball gown de tul rosa.
  - Sin desbordamiento y sin errores nuevos en consola.
  - El borrador del usuario se respaldó antes de probar y se restauró al final.

### Rulings
- Ruling: texturas generadas en código en vez de fotos de tela — no hay material sin licencia ni descargas, y se repiten sin costura — costo si estaba mal: se ven más «ilustradas» que una foto escaneada; se pueden cambiar por imágenes propias en `texturaDe`.
- Ruling: forro ilusión bajo el encaje — así se lee el dibujo aunque el encaje sea negro u oscuro — costo si estaba mal: un encaje sobre forro del mismo color se ve distinto al de la vista previa.
- Ruling: en la organza bordada el fondo del corpiño no se oscurece (sólo en el encaje) — el bordado va sobre tela, no sobre red — sin costo.

### Tests
- CSS sin cambios (?v=261).
- modelo 171/0 (8 nuevas: formato y potencia de 2, sin costura, deterministas, encaje calado, satén opaco, tipo desconocido, texturas por pieza, forro ilusión).
- v2 168/0 (2 nuevas: mipmaps sin imágenes externas; reflejo, Fresnel y brillo de fibra).

## Ajustes 191 — Boceto SVG detallado que se dibuja en vivo
- Petición: «quiero el svg mas detallado». Antes había preguntado por el plugin anidoodle: no está instalado (es de la comunidad). Se le dejó la tarjeta para instalarlo y el boceto se hizo sin plugin.
- `js/model/figurin.js` (nuevo, puro): geometría del figurín de frente con el mismo cuerpo y las mismas faldas que el 3D (`cuerpoDe`, `radioFalda`, `escote`).
  - Respeta silueta, medidas, crinolina y cola.
  - Figura: cabeza con chongo, mechones y cara apenas insinuada; cuello, hombros, clavículas y brazos.
  - Corpiño corazón con costuras princesa, ballenas y sombra.
  - Falda con bajo en perspectiva y ondas por pliegue, pliegues que siguen la silueta, crestas de brillo, achurado irregular, cola y zapatos.
  - Detalles: velo catedral o corto, capa, cinturón con cuentas y broche, tiara, guantes de ópera, cristales.
  - Puntos para destellos y bordado con semilla, para que el mismo diseño dé el mismo dibujo.
  - `crearBoceto` usa `curva`, una Catmull-Rom convertida en bézier.
- `js/ui/boceto.js` (reescrito):
  - Trazo a lápiz con grano (feTurbulence + desplazamiento) y aguada de acuarela con borde irregular.
  - Degradado de volumen del claro a la sombra del color.
  - Tela: encaje (patrón de flores girado, orilla festoneada en bajo y escote), sarga del mikado, red del tul, grano del crepé, ramitos de la organza, brillo del satén y borde del terciopelo, destellos del tul brillante.
  - Se dibuja línea por línea (pathLength=1 + stroke-dashoffset) y luego entra el color, en unos 3 s.
  - `cambiosBoceto` decide qué partes cambiaron (figura, vestido, tela, detalles); el resto queda `quieto`.
- `index.html` + `a-medida.js`:
  - Selector «Modelo 3D / Boceto» en el escenario, con la elección guardada en `sessionStorage` (`maison:vistaEstudio`).
  - El boceto tiene su propio lienzo (`#cfgDibujo`), así que el 3D no se destruye. Al entrar al boceto se dibuja completo.
  - Sin WebGL el boceto es la única vista y el selector se oculta.
- CSS ?v=263: el pedestal CSS se oculta porque las dos vistas dibujan su propio piso. El selector no se parte en móvil.
- Verificado en 1440, con el SVG clonado y ampliado para ver el detalle:
  - Línea A de plumas y tul carmín; Ball gown de encaje marfil con velo, cinturón y tiara; Sirena de satén azul noche con guantes y cristales.
  - Al ponerle guantes sólo se volvieron a trazar los detalles (100 elementos quietos y 34 animados).
  - Al volver a 3D, el modelo trae los cambios hechos en el boceto.
- Verificado en 375: sin desbordamiento, selector en una línea. Sin errores en consola.
- Se respaldaron el borrador y la vista del estudio antes de probar y se restauraron al final.

### Rulings
- Ruling: boceto hecho a mano en código en lugar del plugin anidoodle — no está instalado, sería un plugin de terceros y el resultado tiene que reaccionar al configurador en vivo — costo si estaba mal: si se instala, puede servir para piezas animadas aparte (intro, video), no para esta vista.
- Ruling: la vista inicial sigue siendo el 3D; el boceto se elige con el selector y se recuerda en la sesión — costo si estaba mal: poner `"boceto"` como valor por defecto en `modoVista`.
- Ruling: la cola sólo asoma en el boceto si mide más de 20 cm — con colas cortas parecía un tapete — costo si estaba mal: la Línea A (16 cm) no muestra cola en el boceto, sí en el 3D.

### Tests
- CSS ?v=263.
- modelo 179/0 (8 nuevas: trazos válidos, vuelo por silueta, lienzo que se ensancha, estatura, detalles que aparecen o no, determinismo, curvas).
- v2 173/0 (5 nuevas; se ajustó la del respaldo SVG por la nueva firma de `crearBoceto`).

## Ajustes 192 — Modelo 3D y boceto según las láminas de referencia

Pedido: «como referencia para el boceto y modelo 3D». Llegaron tres imágenes: un maniquí blanco lacado de cuerpo entero sobre una placa cuadrada, la lámina «Siluetas de Vestidos» y la lámina «Bocetos de Tipos de Tejido».

- `js/model/vestido-3d.js`:
  - Maniquí de cuerpo entero lacado en blanco, en lugar del torso de lino con poste y pedestal:
    - cabeza ovalada sin rostro;
    - brazos con manos, que se abren desde el hombro lo justo para no atravesar la falda (`brazoDe`);
    - piernas con pies;
    - placa rectangular de cristal con canto de acero, más larga atrás para la cola.
  - Escote por silueta (`escote(cuerpo, θ, tipo)`):
    - corazón: Princesa, Ball gown, Sirena;
    - V con tirantes: Línea A;
    - V honda: Imperio;
    - barco: Columna.
  - Mangas casquillo en Princesa y Ball gown.
  - Talle en pico (basque) al frente del Ball gown (`picoTalle`). La falda arranca más abajo al frente y se abre después.
  - Volantes:
    - gradas de tul en el Ball gown, sólo con telas vaporosas;
    - dos olanes que se abren bajo la rodilla en la Sirena.
  - Imperio fruncido: 22 pliegues menos hondos.
  - Tiara y guantes de ópera ya se ven en 3D.
  - Tela «Plumas y tul» (patrón 4).
- `js/model/texturas-tela.js`: textura `plumas` (cañón y barbas que se deshilachan, sobre la red del tul).
- `js/ui/visor-3d.js`:
  - Materiales laca (reflejos nítidos del estudio) y cristal/acero.
  - La transparencia de cada pieza sale de su material, para que los volantes de tul se mezclen bien.
  - El encuadre cuenta la cabeza, el borde de enfrente de la placa y su giro.
- `js/model/figurin.js` + `js/ui/boceto.js`, al estilo de la lámina:
  - figura sin rostro con chongo bajo;
  - línea fina café grisácea y aguada más suave;
  - el mismo escote, tirantes, mangas, talle en pico, gradas, olanes y frunces que el 3D;
  - plumas dibujadas una por una; drapeado de cuello en el crepé; guantes del color del vestido.
- Verificado:
  - En el panel (~800 px), con el lienzo copiado y ampliado:
    - Ball gown satín marfil y tul rosa palo;
    - Línea A de plumas y tul carmín con guantes;
    - Sirena de encaje marfil con velo y tiara;
    - Columna de terciopelo azul noche;
    - bocetos de Ball gown de tul, Línea A de plumas, Sirena de encaje e Imperio de crepé.
  - En 1440: sin desbordamiento, el borrador del usuario se dibuja.
  - En 375: 3D y boceto sin desbordamiento, el boceto no choca con el riel.
  - Sin errores en consola.
- Se respaldaron el borrador y la vista del estudio (en `window.name`) y se restauraron al final.

### Rulings
- Ruling: las gradas del Ball gown sólo salen con telas vaporosas (tul, plumas, encaje, organza). En satén parecían un pastel de capas — costo si estaba mal: quitar la condición `transparente` en `construirVestido` y en `figurin`.
- Ruling: el maniquí abre los brazos lo justo para no atravesar la falda, en lugar de dejar que las manos se hundan en el vuelo. En el Ball gown quedan a unos 30°, apoyadas sobre la falda — costo si estaba mal: brazos rectos que atraviesan las faldas anchas.
- Ruling: la placa es rectangular y más larga atrás, para que la cola quede encima. El encuadre toma en cuenta parte del giro de las esquinas (factor 0.7), así que al girar una esquina puede asomar fuera del cuadro un instante — costo si estaba mal: con 0.82 la placa nunca se corta, pero el vestido se ve más chico en móvil.
- Ruling: el boceto sigue siendo SVG. El NPR en WebGL que se propuso antes queda pendiente de confirmación.
- Se cambió una prueba de Ajustes 189: «la tiara no (el maniquí no tiene cabeza)» ahora dice que la tiara sí se ve.

### Tests
- modelo 193/0 (14 nuevas: maniquí y materiales, escotes, tirantes, mangas, talle en pico, volantes, brazos que libran la falda, tiara y guantes, textura de plumas, mallas válidas con plumas/encaje/mikado, figurín sin rostro, tirantes y mangas del figurín, gradas/olanes/frunces).
- v2 178/0 (5 nuevas).
- CSS sin cambios (?v=263).

## Ajustes 193 — Dirección «index.html» sin «#» y círculos magnéticos en el asesor

Pedido: «quita el # y que sea index.html en el buscador del navegador» y «que las imagenes sean magneticas al cursor» (señaló un círculo del estado vacío del asesor).

- `js/core/router.js`:
  - `URL_FIJA` pasa de `"#"` a `"index.html"`. La barra muestra `…/index.html` en todo momento y la ruta sigue viviendo en `history.state`.
  - Atrás, adelante y recargar funcionan igual. Un enlace pegado `index.html#/…` se sigue abriendo.
  - `enlace()` arma `…/index.html#/ruta` para compartir.
  - Esto cambia la regla SPA de Ajustes 188 (antes siempre «#») por pedido del usuario.
- `js/ui/tunel.js`:
  - Magnetismo con ratón (`(hover: hover) and (pointer: fine)`): cada círculo cercano se deja atraer hacia el cursor y crece un poco (hasta 8 %), y la foto se desplaza un poco por dentro.
  - Al salir del recuadro todos vuelven a su lugar.
  - `atraccion(dx, dy, radio)`: el alcance es 2.4 radios + 60 px, se apaga suave hacia el borde y el tope es de 34 px.
  - Se anima con `requestAnimationFrame` y se detiene cuando todo queda quieto. En pantallas táctiles no se activa.
- `css/vistas.css` ?v=264: el imán usa `transform`, aparte del `translate` de la flotación, así que las dos se suman. La foto va a `scale(1.12)` para que al moverse no se vea el borde.
- Verificado:
  - La URL queda en `http://localhost:8124/index.html` al navegar al catálogo, al volver atrás y al recargar (la ruta se conserva).
  - Un círculo a 70 px del cursor se movió unos 18 px hacia él.
  - En 375 no hay desbordamiento y el imán está apagado. Sin errores en consola.

### Rulings
- Ruling: el imán sólo funciona con ratón o lápiz; en táctil no hay cursor que seguir — costo si estaba mal: quitar la condición de `matchMedia` en `magnetismo`.
- Se relajó la prueba fija «CSS v263» para aceptar versiones posteriores.

### Tests
- modelo 193/0.
- v2 182/0 (4 nuevas; se actualizó la de la URL fija del router).

## Ajustes 194 — Noir Étoile ya no se ve doble y flotación más visible

Pedido: «esta imagen en especifico se ven las dos imagenes una sobre puesta de la otra» (tarjeta GAL-01 Noir Étoile) y «que se vea mas el movimiento flotante, esta muy sutil».

- Causa del doble: al pasar el cursor la tarjeta cruza la foto (`frontal.jpg`) con el recorte (`frontal.png`). El encuadre medido de GAL-01 era 2 % más corto que el vestido real, así que durante el cruce se veían dos siluetas a la altura de la cadera.
- `js/data/fotos-prendas.js`: los 28 `ENCUADRE_RECORTE` se volvieron a medir en el navegador, buscando la menor diferencia de luminancia píxel a píxel entre el recorte y la foto.
  - GAL-01 pasó de [0.0375, 0.915, 0.5016] a [0.035, 0.9363, 0.5004]; el error bajó de 6.1 a 2.9.
  - Los demás sólo cambian de 0 a 1 %.
- Verificado: con el recorte al 50 % sobre la foto, GAL-01 se ve como una sola silueta.
- Flotación del asesor (`css/vistas.css` ?v=265, `js/ui/tunel.js`):
  - El vaivén ida y vuelta de ±3 px por 6–12 px pasa a ser un lazo de cuatro tiempos.
  - Cada círculo va de lado de 10 a 17 px (alternando el sentido) y sube de 21 a 36 px.
  - Duración de 7 a 10 s, con desfases distintos.
- Verificado:
  - Recorridos medidos de x ±10…17 px y de y 0…−36 px.
  - Sin desbordamiento en 375 y sin errores en consola.

### Rulings
- Ruling: se aplicaron las medidas nuevas a los 28 vestidos, no sólo a GAL-01 — cada una baja o iguala el error — costo si estaba mal: volver a los valores anteriores en `ENCUADRE_RECORTE`.
- La prueba antigua de `flotar` buscaba `to {`; ahora lee el bloque completo de keyframes.

### Tests
- modelo 193/0.
- v2 186/0 (4 nuevas).

## Ajustes 195 — Modelo 3D con Blender (probado y revertido)

Pedido: «puedes usar blender para que este mas detallado el modelo?», luego «Las 6 siluetas juntas», y al final «regresalo a la version anterior».

- Se probó un proceso con Blender 5.3.1 sin ventana:
  - Node exportaba la forma base de cada silueta.
  - Blender dejaba caer la falda con simulación de tela sobre una enagua, las piernas y el piso, y horneaba sombras de contacto.
  - El visor leía un `.bin` por silueta y tela, de unos 235 KB.
- Se vio funcionando con Princesa en satén y en tul: pliegues naturales y cola tendida en el piso.
- A pedido del usuario se regresó todo a la versión de Ajustes 194:
  - Se detuvo la simulación del lote completo.
  - Se restauraron `js/model/vestido-3d.js` (`RESOLUCION` 144×84, `falda` y `construirVestido` sin modelo) y `js/ui/visor-3d.js`.
  - Se borraron `js/model/modelo-blender.js`, `tools/blender/` y `modelos/`.
  - Se quitaron las pruebas de 195 y se regresó el ayudante `sinNaN` a `Math.max(...)`.
- El borrador del usuario (Columna, Tul brillante, Negro, GAL-05, vista 3D) se restauró y `window.name` quedó limpio.

### Tests
- modelo 193/0.
- v2 186/0 (iguales a Ajustes 194).

## Ajustes 196 — Código sin comentarios

Pedido: «quita los comentarios del codigo».

- Respaldo previo, fuera de la carpeta publicada: `maison/respaldos/2026-12-17-antes-de-quitar-comentarios/` (js, css, index.html, tools y tests como estaban).
- Se quitaron todos los comentarios de:
  - los 89 archivos de `js/` (incluidos los `//` de los shaders GLSL dentro de las plantillas);
  - los 12 de `css/`;
  - `index.html` (los `<!-- -->` y los del script en línea);
  - `tools/*.py` (comentarios y docstrings).
  - En total, 912 107 → 788 074 caracteres.
- Método: un separador propio que reconoce cadenas, plantillas con `${}` y expresiones regulares.
  - Cada archivo JS se volvió a analizar como módulo (`vm.SourceTextModule`) y la limpieza es idempotente.
  - Se comprobó que cada línea que queda es el inicio de su línea original: sólo se quitó texto de comentarios.
  - Los Python se validaron con `ast.parse`.
- Las pruebas `tests/` conservan sus comentarios, porque marcan dónde insertar pruebas nuevas.
  - Dos pruebas que buscaban texto de comentarios ahora revisan el código: el material laca y cristal del visor, y el CSS del imán del túnel.
- CSS ?v=266.
- Verificado:
  - Inicio, catálogo, a medida (visor 3D dibuja), asesor, revista, la maison, colecciones, citas, mi espacio y backstage cargan.
  - Sin errores en consola y sin desbordamiento.

### Rulings
- Ruling: las pruebas quedan con comentarios — no son código del sitio y guían dónde van las pruebas nuevas — costo si estaba mal: pasar el mismo separador a `tests/*.mjs`.

### Tests
- modelo 193/0.
- v2 186/0.
