# Matriz de cumplimiento

Cada requisito del Proyecto Integrador V4.0 con **dónde se ve** (ruta de la app), **dónde está** (código) y **cómo se comprueba** (prueba de Node o recorrido de [PRUEBAS.md](PRUEBAS.md), indicado como «P» y su número).

## Navegación e identidad

| ID | Requisito | Dónde se ve | Código | Comprobación |
|---|---|---|---|---|
| M01 | SPA sin recarga; vista activa identificada; volver de una ficha conservando el contexto | Todas las rutas `#/…`; `aria-current` en el menú; píldora de navegación con el menú completo | `js/core/router.js`, `js/app.js`, `js/ui/menu.js`, `js/views/catalogo.js` | P1, P14 |
| M02 | Experiencia pública separada de la administración simulada, con regreso | `#/backstage` (aviso «simulada») y enlace «Volver a la tienda» | `js/views/backstage.js`, `js/admin/*` | P3 |
| M03 | Identidad propia, destacados y conteos derivados de los datos | `#/` (inicio), `#/colecciones`, `#/maison` | `js/views/inicio.js`, `js/views/colecciones.js`, `js/views/maison.js`, `js/model/portada.js`; README «Identidad» | «28 prendas activas 8/12/8», «editorial 6/4/6» |
| M04 | Responsive, teclado, foco visible, etiquetas, `alt`, contraste, mensajes de estado | Toda la app | `css/*.css`, `js/ui/status.js`, `js/ui/panels.js` | P12, P13 |

## Catálogos y experiencia pública

| ID | Requisito | Dónde se ve | Código | Comprobación |
|---|---|---|---|---|
| M05 | 6 colecciones (2 por división); 28 prendas: 8 gala, 8 novia, 12 XV, cada una en una colección compatible | `#/catalogo` | `data/colecciones.json`, `data/prendas.json`, `js/model/casa-de-modas.js` | «28 prendas activas 8/12/8», «colección de otra división rechazada» |
| M06 | Catálogo desde datos; búsqueda por nombre o código; 3 o más filtros; orden; estado vacío | `#/catalogo` | `js/model/consulta-catalogo.js`, `js/views/catalogo.js` | P1, P2; pruebas de la etapa 3 |
| M07 | Ficha con descripción, 2 o más imágenes, favorito, personalizar y cita con contexto; atributos de novia y XV; complementos | `#/catalogo/<código>` | `js/views/catalogo.js`, `js/model/prenda.js` (`especificaciones()`), `data/complementos.json` | P5; «especificaciones() difiere por subclase» |
| M08 | 6 técnicas, 4 eventos (2 pasados y 2 futuros), 6 artículos; búsqueda, detalle y vínculos al catálogo | `#/editorial` | `data/editorial.json`, `js/model/editorial.js`, `js/model/consulta-editorial.js`, `js/views/editorial.js` | Pruebas de la etapa 6 |

## Personalización y cotizaciones

| ID | Requisito | Dónde se ve | Código | Comprobación |
|---|---|---|---|---|
| M09 | Configurar desde cero o desde una prenda; borrador conservado; validar antes de guardar | `#/a-medida`, `#/a-medida?base=XV-01` | `js/views/a-medida.js`, `js/services/borrador.js` | «prenda base: tejido y detalle incluidos no se cobran», «a medida exige medidas» |
| M10 | Boceto que cambia con color, silueta y complementos; desglose y total dinámicos | `#/a-medida` | `js/ui/boceto.js`, `js/model/tarifario.js` | P4 |
| M11 | Cotización con ID, fecha, cliente, copia independiente, desglose y total; reiniciar con confirmación; duplicar; pedir cita | `#/a-medida`, `#/mi-espacio?seccion=cotizaciones` | `js/model/cotizacion.js`, `js/views/mi-espacio.js` | «ejemplo del enunciado = 33,800», «la cotización guarda una copia independiente» |

## Clientes, citas y encargos

| ID | Requisito | Dónde se ve | Código | Comprobación |
|---|---|---|---|---|
| M12 | 3 perfiles adultos ficticios; perfil activo persistido; cada perfil ve sólo lo suyo | Icono de cuenta → `#/mi-espacio` (inicio de sesión simulado con correo + código, en dos piezas que giran) | `data/clientes.json`, `js/ui/profile.js`, `js/ui/cubo.js`, `js/views/mi-espacio.js` | P7 |
| M13 | Cita con cliente, servicio, fecha, hora, división y referencia; validaciones; estado inicial pendiente | `#/citas` | `js/views/citas.js`, `js/model/agenda.js`, `js/model/cita.js` | P6; pruebas de la etapa 8 |
| M14 | Consultar y cancelar; el administrador confirma, cancela o marca realizada; historial | `#/mi-espacio?seccion=citas`, Backstage → Personas | `js/model/cita.js` (`accionesDisponibles`), `js/admin/seccion-personas.js` | «pendiente vencida: no se confirma», «confirmada iniciada: realizada», «historial conservado» |
| M15 | Encargo desde una cotización válida (uno por cotización); fecha estimada, historial, progreso; sin saltos; entrega terminal | `#/mi-espacio?seccion=encargos`, Backstage | `js/model/encargo.js`, `crearEncargo` en `casa-de-modas.js` | P8; «máximo un encargo por cotización» |
| M16 | Favoritos sin duplicados; cotización eliminable sólo si no está referenciada; estados vacíos | `#/mi-espacio` | `js/model/cliente.js` (`Set`), `js/views/mi-espacio.js` | P5; «no se elimina una cotización con encargo» |

## Administración e integridad

| ID | Requisito | Dónde se ve | Código | Comprobación |
|---|---|---|---|---|
| M17 | CRUD de prendas, colecciones, clientes, técnicas, eventos y artículos; eliminación segura o desactivación | Backstage → Catálogo, Personas, Editorial | `js/admin/seccion-catalogo.js`, `js/admin/seccion-personas.js`, `js/admin/formulario.js` | P3 |
| M18 | Citas, cotizaciones y encargos según su estado; indicadores calculados | Backstage → General y Personas | `js/admin/seccion-general.js`, `js/admin/seccion-personas.js` | P3, P8 |
| M19 | Validar antes de mutar (IDs, correo único, precio, colección, referencias); confirmar lo destructivo | Formularios de Backstage | `js/model/validacion.js`, `#transaccion` en `casa-de-modas.js`, `js/admin/dialogos.js` | «código duplicado rechazado», «correo repetido», «los rechazos no dejan cambios» |
| M20 | Conteos, estado de guardado, exportar, importar con validación y restablecer, con confirmación | Backstage → Datos | `js/services/respaldo.js`, `js/admin/seccion-general.js` | P9 |

## Competencias de programación

| ID | Evidencia | Dónde está | Comprobación |
|---|---|---|---|
| T01 | HTML semántico, CSS responsive, JS nativo con módulos ES | `index.html` (`header`, `nav`, `main`, `section`, `dialog`), `css/*.css`, `js/**` con `import`/`export` | P13; «css: llaves balanceadas» (12 hojas) |
| T02 | DOM dinámico, eventos, arrays (búsqueda, filtro, orden, agregación), componentes reutilizables | `js/ui/dom.js` (`el()`), `js/ui/tarjeta.js`, `js/model/consulta-catalogo.js`, `js/model/asesor.js` | Pruebas de las etapas 3 y 9 |
| T03 | Clases con constructores, campos privados, getters y métodos de modificación validados; IDs estables | `js/model/*.js` | «prefijo inválido», «precio inválido rechazado» |
| T04 | Herencia es-un, `super`, sobrescritura y polimorfismo observable | `Prenda` → `VestidoNovia` / `VestidoQuinceanera` / `VestidoGala`; `ContenidoEditorial` → `Tecnica` / `Evento` / `Articulo` | «Prenda abstracta rechazada», «especificaciones() difiere por subclase» |
| T05 | Colaboración entre objetos; reglas fuera del DOM | `js/model/casa-de-modas.js` (agregado raíz) | Las 151 pruebas del modelo corren en Node, sin DOM |
| T06 | Promesas, `fetch`, `async`/`await` con `try`/`catch`/`finally`; estados de carga, éxito, error y recuperación | `js/services/semillas.js`, `js/services/http.js`, `js/services/servicios.js`, `js/ui/moneda.js` | P10 |

## Datos, persistencia y APIs

| ID | Evidencia | Dónde está | Comprobación |
|---|---|---|---|
| T07 | Semillas JSON por `fetch` desde HTTP; todas las entidades; 2 o más citas; una cotización ligada a un encargo | `data/*.json`, `js/services/semillas.js` | «encargo vinculado con progreso 25%»; COT-0001 → ENC-0001 |
| T08 | Estado versionado en `localStorage`; reconstrucción con constructores y fábricas; los arreglos vacíos válidos no se repueblan | `js/services/persistencia.js`, `fromJSON` en `js/model/*` | P9; «serialización ida y vuelta idéntica», «arreglo vacío válido se conserva» |
| T09 | JSON dañado y fallos de almacenamiento; importar validando antes de reemplazar; exportar y restablecer con confirmación | `js/core/storage.js`, `js/services/respaldo.js` | P9; «respaldo con cita huérfana rechazado» |
| T10 | Dos API REST: Frankfurter (moneda de la tienda en la barra, MXN, USD o EUR: convierte todos los precios; tasa, fecha y fuente en la burbuja y en Backstage → Datos) y Banco Mundial (países, moneda y modalidad de la cita); HTTP, estructura, tiempo límite, reintento, respaldo identificado, cachés separadas, respuestas obsoletas ignoradas | `js/services/*`, `js/model/divisas.js`, `js/model/paises.js`, `js/ui/moneda.js`, `js/admin/seccion-servicios.js`; [APIS.md](APIS.md) | P10; pruebas de la etapa 7; «la barra ofrece MXN, USD y EUR» |

## Versión 2: archivos nuevos por requisito

| Requisito | Qué cambia en la v2 | Código | Comprobación |
|---|---|---|---|
| M01, M04 | Píldora de navegación, menú completo agrupado con espacio, entrada animada | `js/ui/menu.js`, `js/ui/intro.js`, `css/nav.css` | P12, P14 |
| M03 | Hero Polaroid con empuje del cursor; colecciones con portada y «colección nueva» por temporada | `js/ui/hero.js`, `js/ui/empuje.js`, `js/views/colecciones.js`, `js/model/portada.js` | Pruebas de `v2.test.mjs` (empuje, temporadas, portada, emblemáticas) |
| M06, M07 | Catálogo y ficha rediseñados con tarjetas de vidrio | `js/ui/tarjeta.js`, `css/catalogo.css`, `css/tarjeta.css` | P1, P2, P5 |
| M12–M16 | Citas con muro de fotos por pasos; Mi cuenta con carrusel curvo y acceso en cubo | `js/ui/muro.js`, `js/ui/anillo.js`, `js/ui/cubo.js`, `css/cuenta.css` | P6, P7, P13 |
| Innovación | Túnel de fotos en el Asesor mientras no hay evento; los controles se habilitan al elegirlo | `js/ui/tunel.js`, `js/ui/archivo.js`, `js/views/asesor.js` | P11 |
| T10 | Moneda en la barra (MXN, USD, EUR); tasa, fecha y fuente en Backstage | `js/ui/moneda.js`, `js/admin/seccion-servicios.js` | P10 |

## Innovación

| Aportación | Dónde | Comprobación |
|---|---|---|
| Asesor de estilo: recomendación explicada y plan de citas con el próximo horario libre real | `#/asesor`; `js/model/asesor.js`, `js/views/asesor.js`; [INNOVACION.md](INNOVACION.md) | P11; 16 pruebas de la etapa 9 |

## Restricciones generales

| Restricción | Cumplimiento |
|---|---|
| Sin React, Vue, Angular ni jQuery | Sólo módulos ES nativos; no hay dependencias |
| Sin HTML no confiable | Todo con `el()` y `textContent` |
| Sin secretos ni claves en el cliente | Las dos API son públicas y sin clave |
| Sin datos reales ni de adolescentes | Perfiles adultos ficticios; las quinceañeras sólo aparecen como categoría de producto |
| Servir por HTTP y publicar en HTTPS | Local: `python3 -m http.server`. HTTPS: **pendiente** (ver README) |
| Recursos con licencia | Ver README → Licencias: fotos con licencia Unsplash y tipografías OFL; no hay recursos sin licencia |
