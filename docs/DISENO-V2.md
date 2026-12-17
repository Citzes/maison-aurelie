# Maison Aurélie · Versión 2 — Documento de diseño

Fecha: 13 de diciembre de 2026 · Estado: **borrador para aprobación**

## 1. Intención

El profesor revisó la versión 1 y pidió que el menú conserve **todas** las secciones, incluidas las tres divisiones (Alta costura, Novias, Quinceañeras), que en la v1 se habían quitado. Aprovechamos para rehacer la cara del sitio desde cero con una dirección más minimalista y elegante basada en vidrio esmerilado (glassmorphism).

Los requisitos del PDF (Proyecto Integrador V4.0, M01–M20 y T01–T10) no cambian: la v1 ya los cumple. El éxito de la v2 es **un sitio visualmente nuevo que sigue cumpliendo todo**, sin perder puntos de POO, persistencia ni APIs.

## 2. Metas, no-metas y anti-metas

**Metas**
- Menú con todas las entradas, agrupadas sólo con espacio en blanco (sin títulos de grupo).
- Barra de navegación nueva: píldora pequeña, centrada y despegada del borde superior.
- Hero nuevo: fotos tipo Polaroid con grano alrededor del título; el cursor las empuja.
- Lenguaje visual coherente de vidrio esmerilado en todas las vistas.
- Mantener la animación de entrada (el nombre aparece al centro y sube a la barra).

**No-metas**
- Reescribir el modelo de dominio, los JSON, las APIs, la persistencia o las pruebas.
- Agregar funciones de negocio nuevas.
- Publicar en HTTPS (paso aparte, con permiso explícito).

**Anti-metas** (sería un fracaso aunque “funcione”)
- Romper algún requisito M/T que la v1 cumplía, o que fallen las 150 pruebas.
- Copiar la aplicación de referencia (nombres en francés, logotipo, estructura idéntica): el PDF pide una solución propia.
- Perder accesibilidad: teclado, foco visible, contraste, textos alternativos, mensajes de estado.
- Insertar HTML no confiable (sólo `textContent`), guardar secretos o usar datos reales.

## 3. Restricciones

- HTML, CSS y JavaScript nativos con módulos ES; sin frameworks (React, Vue, Angular, jQuery).
- Se sirve por HTTP (servidor local) y luego HTTPS estático.
- Datos ficticios de adultos; imágenes con licencia (Unsplash, ya usadas en la v1); fuentes SIL OFL.
- Pie de página: sólo «Prototipo académico».
- Las animaciones se reproducen siempre, también con «reducir movimiento» (decisión de la clienta en la v1).
- Responsive verificado en 1440×900, 1024×768 y 390×844.

## 4. Enfoques considerados

| Enfoque | Qué implica | Pros | Contras |
|---|---|---|---|
| **A. Reutilizar la lógica, rehacer lo visual** *(elegido)* | Copiar modelo, JSON, APIs, persistencia, router, store y pruebas; escribir de cero HTML, CSS, vistas y componentes de interfaz | El rediseño no arriesga 30 pts de POO/persistencia/APIs; todo el esfuerzo va al diseño; el código que se defiende es el mismo | La lógica interna es la de la v1 |
| B. Reescribir todo | Modelo y vistas nuevos | Código nuevo de punta a punta | Mucho más trabajo, volver a probar reglas que ya funcionan, sin ganar puntos |
| C. Copiar la v1 y cambiarle el estilo | Reestilizar la v1 completa | Lo más rápido | Arrastra la estructura vieja; no es «desde cero» |

**Elegido: A**, por la clienta.

## 5. Estructura de carpetas

```
maison/
├── maison/        ← v1, intacta (respaldo y comparación)
└── maison-v2/     ← nueva
    ├── index.html, css/, js/, data/, tests/, docs/
```

**Se copian sin cambios** de la v1: `data/*.json`, `js/model/*`, `js/services/*`, `js/core/*` (router, store, storage), `tests/*`, `js/data/site-images.js`, `js/admin/*` (lógica de Backstage) y los módulos de interfaz sin aspecto visual propio (`dom.js`, `formato.js`, `moneda.js`, `profile.js`, `favoritos.js`, `boceto.js`, `status.js`, `images.js`). Los documentos (`README`, `MATRIZ`, `PRUEBAS`, `APIS`, `INNOVACION`) se copian y se actualizan al final con las rutas nuevas.

**Se escriben de cero**: `index.html`, `css/` y `js/views/*`. Los componentes visuales (tarjetas, buscador, filtros, carrusel, intro, menú) se rehacen; si conviene, se toma la lógica de la v1 como punto de partida, pero el marcado y los estilos son nuevos.

## 6. Diseño

### 6.1 Lenguaje visual
- **Paleta:** se conserva la de la v1 (Graphite Slate `#2B2E34`, Soft Gold `#C6A75E`, marfil `#F8F4EE`; dorado de texto `#856A2C` para contraste 4.5:1). *Decisión mía:* la clienta la eligió hace poco y combina con el vidrio esmerilado.
- **Tipografía:** Oranienbaum (títulos), Antonio (cifras), Jost (texto). Todas OFL, como en la v1.
- **Vidrio esmerilado:** superficies `backdrop-filter: blur() saturate()` sobre marfil translúcido, borde de 1 px blanco o dorado suave, sombras largas y suaves, radios generosos. Los bordes que tocan una imagen se difuminan con `mask-image` para que no haya línea divisora.
- **Minimalismo:** sin etiquetas separadas por punto, sin numeración de encabezados y sin subtextos bajo los títulos (decisiones de la v1 que se mantienen).

### 6.2 Animación de entrada
Igual que en la v1: el nombre «Maison Aurélie» aparece al centro sobre un telón marfil y sube. En la v2 termina **dentro de la píldora de navegación**. No se muestra al entrar directo a Backstage.

### 6.3 Barra de navegación (píldora)
```
 reposo:                       ( MAISON AURÉLIE )
 hover/foco:   ( ☰ Menú   MXN ⌄   MAISON AURÉLIE   🔍  👤 )
                    └ USD / EUR (submenú)
```
- Fija, centrada horizontalmente, a unos 16 px del borde superior; bordes redondos completos; vidrio esmerilado claro.
- En reposo sólo muestra el logo, que lleva al inicio.
- Al pasar el cursor **o al recibir foco con teclado** (`:focus-within`) se expande hacia ambos lados y aparecen los mismos botones de la v1: Menú a la izquierda; Buscar y Mi cuenta (con iniciales si hay sesión) a la derecha.
- **Cambio de moneda en la barra** (pedido por la clienta): sólo se ve la moneda activa; al tocarla se abre un submenú pequeño de vidrio con las otras dos (MXN · USD · EUR). Cambia todos los precios públicos al instante, usando `moneda.js` (Frankfurter).
  - La tasa, la fecha y la fuente **no se muestran en la barra** (pedido por la clienta); `tasaActual()` las conserva para mostrarlas en Backstage, como exige el PDF («mostrar tasa, fecha, fuente y resultado»).
  - Si el servicio falla, los precios vuelven a MXN y aparece bajo la píldora un aviso con «Reintentar».
  - El modelo admite 8 monedas, pero la interfaz sólo ofrece estas 3. La sugerencia de moneda por país en Citas sólo propone USD o EUR.
  - La elección se guarda en el navegador.
- *Decisión mía:* en pantallas táctiles (sin hover) la píldora aparece siempre expandida en versión compacta; si no, los botones serían inalcanzables.

### 6.4 Menú
Panel de vidrio esmerilado. Grupos separados por espacio, sin títulos:

```
Inicio

Colecciones
Alta costura
Novias
Quinceañeras

Diseño a medida
Asesor de estilo
Savoir-faire
Desfiles
Journal

Citas
Mi cuenta

La maison · Backstage
```
- La entrada activa se marca (M01).
- **Colecciones** abre la página de las 6 colecciones; **Alta costura / Novias / Quinceañeras** abren el catálogo sólo con los vestidos de esa división.
- **Savoir-faire / Desfiles / Journal** abren la revista ya filtrada en esa categoría (técnicas / eventos / artículos).
- *Decisión mía:* nombres propios de Maison Aurélie en español, no los de la referencia.

### 6.5 Hero
Inspirado en la imagen de referencia (fotos sueltas alrededor del titular):

```
   [foto]         [foto]            [foto]
          [foto]                        [foto]
                 Maison Aurélie
       Momentos extraordinarios merecen…
        ( Descubrir catálogo → ) ( Encuentra tu vestido )
   [foto]                     [foto]        [foto]
```
- Fondo marfil liso; titular y lema al centro; dos botones (oscuro y fantasma).
- Entre 8 y 9 fotos con formato Polaroid: marco blanco, pie con el **nombre del vestido** tomado de los datos, ligera rotación aleatoria fija y sombra suave. Al hacer clic se abre la ficha del vestido.
- **Grano:** capa de ruido (SVG `feTurbulence`) sobre cada foto con mezcla `overlay` u `multiply`, y un tono ligeramente cálido.
- **Empuje:** cada foto calcula su distancia al cursor; dentro de un radio (≈220 px) se aparta en dirección opuesta con fuerza decreciente y vuelve a su sitio con resorte suave (`requestAnimationFrame`, sin librerías). Con el dedo funciona igual mientras se arrastra.
- Entrada escalonada de las fotos después de la intro.
- *Decisión mía para móvil:* 5–6 fotos más pequeñas, arriba y abajo del texto para no taparlo.

### 6.6 Resto del inicio (M03)
Mismo contenido que en la v1, con el estilo nuevo: accesos a las tres divisiones con conteos desde los datos, destacados, historia y filosofía (o acceso a «La maison»), carrusel de reseñas y los tres recuadros «Descubre la maison».

### 6.7 Páginas

| Ruta | Contenido |
|---|---|
| `#/` | Inicio (6.5 y 6.6) |
| `#/colecciones` | **Nueva:** las 6 colecciones como recuadros con imagen, nombre y división |
| `#/colecciones/:id` | **Nueva:** los vestidos de esa colección |
| `#/catalogo` · `?division=` | Catálogo con búsqueda, filtros flotantes y orden; con `division` muestra sólo esa división (el filtro de división se oculta) |
| `#/catalogo/:codigo` | Ficha: galería, datos, favorito, personalizar, agendar cita; volver conserva los filtros |
| `#/a-medida` | Configurador con boceto, desglose y cotizaciones |
| `#/asesor` | Asesor de estilo (innovación); Boda por defecto |
| `#/editorial` · `?categoria=` | Revista con sus tres categorías y filtros (`savoir-faire`, `runway`, `journal`, ya soportados por el modelo de la v1); detalle de cada contenido |
| `#/maison` | Historia y filosofía |
| `#/citas` | Formulario de cita con la API de países |
| `#/mi-espacio` | Mi cuenta: acceso con correo + código, favoritos, citas, cotizaciones, encargos |
| `#/backstage` | Administración simulada (CRUD, indicadores, respaldo) |

### 6.8 Componentes que se conservan de la v1 (rediseñados)
Ya aprobados por la clienta; se mantienen como comportamiento con estilo nuevo:
- Tarjeta de vestido: nombre y precio dentro de la imagen sobre vidrio difuminado; toda la tarjeta es enlace; corazón de favorito aparte.
- Buscador a pantalla completa: sin texto muestra los destacados en 3 columnas; el campo y el botón de cerrar flotan.
- Filtros: botón flotante abajo al centro que abre un panel flotante.
- Carrusel de reseñas con capas translúcidas.
- Botón «volver» con la flecha que cruza el texto.
- Moneda aplicada a todos los precios (ahora en la barra, ver 6.3); inicio de sesión con correo + código de 6 dígitos.

## 7. Cómo se comprueba
- Las 150 pruebas del modelo pasan sin cambios (`node tests/modelo.test.mjs`).
- Recorrido en el navegador en 1440×900, 1024×768 y 390×844: sin errores de consola ni desbordamiento horizontal.
- Recorridos del PDF: ficha y volver conservando filtros; filtros con resultado vacío; ficha → cita y → configurador; CRUD en Backstage; API sin servicio.
- Teclado: la píldora se expande con Tab; foco visible en todas partes; el menú y el buscador atrapan el foco y Escape los cierra.
- `MATRIZ.md` y `PRUEBAS.md` actualizados con las rutas y archivos de la v2.

## 8. Lo que queda a criterio del constructor
- Cantidad exacta, posición y rotación de las fotos del hero; parámetros del resorte y del grano.
- Composición visual de cada página secundaria dentro del lenguaje de 6.1.
- Nombres de clases CSS y división del CSS en archivos.
- Orden de trabajo, empezando por: estructura y copia → intro, píldora y menú → hero → resto del inicio → catálogo y colecciones → demás vistas → verificación y documentos.
