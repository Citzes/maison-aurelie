# Maison Aurélie, versión 2 · Proyecto Integrador V4.0

> **Prototipo académico.** Marca, personas y datos son ficticios. No es un servicio comercial: no hay pagos ni datos reales, y el inicio de sesión es simulado (correo + código mostrado en pantalla, sin contraseñas). Backstage es una administración **simulada** y accesible, no un panel protegido. `localStorage` no comparte datos entre dispositivos.

Aplicación SPA (una sola página) para un atelier ficticio de alta costura con tres divisiones: **Novias**, **Quinceañeras** y **Alta costura / Gala**. Está hecha con HTML, CSS y JavaScript nativo (módulos ES), sin frameworks.

- **Demo HTTPS:** _pendiente de publicar_
- **Documentos:**
  - [Matriz de cumplimiento](docs/MATRIZ.md)
  - [Registro de pruebas](docs/PRUEBAS.md)
  - [Ficha de innovación](docs/INNOVACION.md)
  - [Servicios externos](docs/APIS.md)

## Ejecución local

La app carga sus semillas JSON con `fetch`, así que **debe servirse por HTTP**; abrir `index.html` como archivo no funciona.

```bash
cd maison-v2
python3 tools/servidor.py 8124
```

Abrir <http://localhost:8124>. `tools/servidor.py` es un servidor local sin caché; `python3 -m http.server` también sirve.

Pruebas (Node 18 o superior, sin dependencias), desde la carpeta que contiene `maison-v2`:

```bash
node maison-v2/tests/modelo.test.mjs "$PWD/maison-v2"
node maison-v2/tests/v2.test.mjs "$PWD/maison-v2"
```

Cada una imprime una línea `PASS` o `FAIL` por caso. Hoy son 151 `PASS` en el modelo y 45 `PASS` en las pruebas de la v2, sin `FAIL`.

## Identidad

- **Nombre:** Maison Aurélie.
- **Lema:** «Atelier de alta costura · Novias · Quinceañeras».
- **Historia ficticia:** un atelier fundado en 1998 en Polanco, Ciudad de México. Se cuenta en la vista *La maison*.
- **Filosofía:** prendas hechas a mano, a medida y sin prisas.
- **Logotipo:** sólo el nombre en tipografía de exhibición (sin isotipo). La animación de entrada del logo siempre se reproduce.
- **Paleta:** Graphite Slate `#2B2E34` (texto, barra, menú, buscador y pie) y Soft Gold `#C6A75E` (acentos) sobre marfil. Para texto pequeño sobre fondo claro se usa el mismo oro más profundo (`#856A2C`, contraste 4.7:1).
- **Tipografías:**
  - Oranienbaum, para los títulos.
  - Antonio, para las cifras.
  - Jost, para el texto.

## Dirección visual de la versión 2

La versión 2 rehace la cara del sitio sin tocar el modelo, los datos, las APIs ni la persistencia. Todos los requisitos M01–M20 y T01–T10 se siguen cumpliendo. El diseño completo está en [docs/DISENO-V2.md](docs/DISENO-V2.md).

- **Vidrio esmerilado** sobre marfil: paneles translúcidos con desenfoque y bordes suaves.
- **Entrada:** el nombre aparece al centro y sube a la barra.
- **Barra en píldora:** pequeña, centrada y despegada del borde. Al pasar el cursor o tabular se expande con Menú, moneda (MXN, USD, EUR), Buscar y Mi cuenta.
- **Menú completo:** Inicio; Colecciones, Alta costura, Novias y Quinceañeras; Diseño a medida, Asesor de estilo, Savoir-faire, Desfiles y Journal; Citas y Mi cuenta; La maison y Backstage. Los grupos se separan sólo con espacio.
- **Hero:** fotos tipo Polaroid con grano alrededor del título, que el cursor empuja (`js/ui/empuje.js`).
- **Páginas con movimiento propio:**
  - Colecciones con portada derivada de los datos.
  - Muro de fotos que avanza por pasos con el scroll, en Citas.
  - Túnel de fotos en el Asesor mientras no hay evento elegido.
  - Carrusel curvo al pie de Mi cuenta.
  - Acceso en dos piezas que giran como un cubo al pasar del correo al código.
- **Animaciones siempre activas,** también con `prefers-reduced-motion`.

## Estructura de archivos

```
maison-v2/
├── index.html            una sola página; las vistas se pintan en <main>
├── css/                  base, nav, hero, inicio, catalogo, colecciones, tarjeta,
│                         botones, search, cuenta, vistas, backstage
├── data/                 semillas JSON (prendas, colecciones, clientes, citas, …)
├── js/
│   ├── app.js            rutas y arranque
│   ├── core/             router, store, almacenamiento
│   ├── model/            dominio sin DOM (POO, reglas, divisas, países)
│   ├── services/         HTTP, caché, persistencia, respaldo, semillas
│   ├── ui/               componentes (dom, tarjeta, moneda, hero, muro, túnel, anillo, cubo, …)
│   ├── views/            una vista por pantalla (inicio, colecciones, catalogo, a-medida,
│   │                     asesor, editorial, maison, citas, mi-espacio, backstage)
│   └── admin/            secciones de Backstage
├── tests/                modelo.test.mjs, v2.test.mjs y fixtures
├── tools/servidor.py     servidor local sin caché
└── docs/                 MATRIZ, PRUEBAS, APIS, INNOVACION, DISENO-V2
```

## Decisiones de diseño

- **Una sola página (SPA) con la dirección siempre en `#`.** JavaScript pone y quita las vistas dentro de `index.html`; la barra de direcciones nunca cambia.
  - Cada vista tiene una ruta interna (`#/catalogo?division=novias`, `#/catalogo/NOV-01`). Esa ruta vive en memoria y en `history.state`, no en la URL.
  - `router.navigate()` usa `history.pushState(estado, "", "#")`: la entrada nueva del historial tiene la misma URL, así que «atrás» y «adelante» siguen funcionando y recargar deja la misma vista.
  - `router.replace()` cambia la ruta interna sin crear historial, por ejemplo al cambiar un filtro.
  - Los enlaces siguen escritos como `href="#/…"`. Un solo listener los intercepta y navega con JavaScript sin tocar la dirección.
  - Un enlace compartido (`…/#/catalogo/NOV-01`) abre esa vista y la dirección vuelve a quedar en `#`.
- **Capas:**
  - `model/`: reglas, sin DOM.
  - `services/`: red, almacenamiento y respaldos.
  - `core/`: router y *store*.
  - `ui/`: componentes reutilizables.
  - `views/`: una vista por pantalla.
  - `admin/`: Backstage.
- **Store observable:** `modificar(mutación)` ejecuta la mutación del modelo, guarda y avisa. La vista activa se repinta sin perder el scroll ni el foco.
- **Seguridad del DOM:** todo se construye con `el()` y `textContent`. Nunca se usa `innerHTML` con datos.
- **Accesibilidad:**
  - Enlace «saltar al contenido».
  - El foco pasa al título de cada vista y es siempre visible.
  - Diálogos nativos `<dialog>`.
  - Mensajes de estado con `aria-live`.
  - Grupos de radio, `aria-current` en la navegación, barras de progreso y medidores con ARIA.
  - Contraste legible.
- **Diseño adaptable:** se verificó a 1440×900, 1024×768 y 390×844.
- **Filtros del catálogo:** botón flotante abajo al centro (muestra cuántos filtros hay activos) que abre un panel flotante con búsqueda, filtros y orden; en el móvil el panel sube como hoja inferior. Escape o «Cerrar» devuelven el foco al botón.

## Modelo de clases

```
CasaDeModas (agregado raíz: integridad, transacciones, serialización)
├── Coleccion ── Complemento
├── Prenda (abstracta)
│   ├── VestidoNovia        (cola, velo incluido)
│   ├── VestidoQuinceanera  (volumen, capas de crinolina, falda desmontable)
│   └── VestidoGala         (largo, escote, ocasión)
├── Cliente (favoritos en un Set: sin duplicados)
├── Cita (estados y transiciones; historial)
├── Cotizacion ── Configuracion (copia independiente) ── Cotizador (tarifario)
├── Encargo (8 etapas; progreso = completadas / total × 100)
└── ContenidoEditorial (abstracta)
    ├── Tecnica   (Savoir-faire)
    ├── Evento    (Runway; esFuturo())
    └── Articulo  (Journal)

Consultas inmutables: ConsultaCatalogo, ConsultaEditorial
Servicios: TablaDeTasas (Frankfurter), países normalizados, ErrorServicio
Errores: ErrorValidacion (con lista de detalles)
```

- **Encapsulamiento:** campos privados (`#campo`), *getters* y métodos de modificación que validan.
- **Herencia y polimorfismo:**
  - `Prenda.especificaciones()` y `ContenidoEditorial.metadatos()` / `categoria` se sobrescriben en cada subclase.
  - La ficha y la revista los usan sin distinguir el tipo.
- **Colaboración:**
  - `CasaDeModas` valida las referencias entre prendas, colecciones, clientes, citas, cotizaciones y encargos.
  - Cada mutación es una **transacción**: si algo falla, se restaura la copia previa, así que no quedan cambios parciales.
- **Persistencia:**
  - Clave `maison:estado` con `{ version, guardadoEn, datos }`.
  - Al cargar, la casa se reconstruye con constructores y fábricas (`fromJSON`).
  - Un JSON dañado se aparta en `maison:estado:danado` y se recargan las semillas.
  - Las cachés de las API van en claves aparte (`maison:cache:*`).

## Reglas propias

| Tema | Regla |
|---|---|
| Catálogo | Una prenda pertenece a una colección de su misma división. Una prenda desactivada desaparece del catálogo público, pero las cotizaciones que ya la usan se conservan. |
| Cotización | Total = base + suplemento de tejido + extras compatibles + confección. Con una prenda existente, el tejido y los detalles que ya incluye no se cobran; un tejido nuevo cobra su suplemento completo. Los extras incompatibles se retiran con aviso. Las medidas deben ser razonables (busto 60–160, cintura 45–150, cadera 60–170, estatura 130–210 cm). |
| Tarifario | Base: novias $24,000, XV $18,000, gala $20,000. Confección: estándar $0, a medida $5,000, alta costura a mano $9,500. Ejemplo: XV + satín + cristales + tiara + a medida = **$33,800**; sin la tiara, **$32,000**. |
| Citas | Lunes a sábado, 10:00–18:00, citas de 60 minutos. No se aceptan fechas ni horas pasadas, domingos, ni más de un año de anticipación. No puede haber dos citas activas en el mismo horario, ni dos de la misma persona el mismo día. Cancelar libera el horario. Una cita vencida no se confirma; «realizada» sólo después de su inicio. El historial se conserva. |
| Encargos | Sólo desde una cotización válida y uno por cotización. Entrega estimada: estándar 8 semanas, a medida 12, alta costura 16. Ocho etapas, sin saltos ni retrocesos; la entrega es terminal. |
| Cuenta | Tres cuentas de prueba (adultas, ficticias). Inicio de sesión simulado: correo + código de 6 dígitos que se muestra en pantalla y vive sólo en memoria (5 intentos); si el correo no existe se crea la cuenta. La sesión se guarda y se cierra desde Mi cuenta. Correo único sin distinguir mayúsculas. Si una cita se pide sin perfil, el perfil se crea junto con ella en una sola operación (todo o nada). |
| Integridad | No se borra lo que está referenciado. No se desactiva una colección con prendas activas. No se borra un cliente con historial. Toda operación destructiva pide confirmación. |

## APIs

Ninguna de las dos requiere clave. El detalle está en [docs/APIS.md](docs/APIS.md).

- **Frankfurter** (`api.frankfurter.dev`): moneda de la tienda (MXN, USD o EUR), elegida en la barra; convierte todos los precios públicos. La burbuja de la moneda y Backstage → Datos muestran tasa, fecha y fuente. Si el servicio falla, se usa la última consulta guardada y se identifica; sin ella, los precios vuelven a MXN. Nunca se inventan tasas.
- **Banco Mundial** (`api.worldbank.org`): catálogo de países para el formulario de citas, que sugiere la moneda y la modalidad de la cita. Si falla, se usa una lista local identificada. Sustituye a REST Countries v3.1, que fue retirada; su versión nueva exige clave.

En ambas hay tiempo límite, reintento sólo ante fallos transitorios y validación del estado HTTP y de la estructura. Las respuestas obsoletas se ignoran. Backstage → Datos permite **simular un servicio no disponible**.

## Innovación

**Asesor de estilo** (`#/asesor`): recomendación explicada por evento, fecha, presupuesto, estilo y favoritos, con un plan de citas basado en el próximo horario libre real. Está separado de los mínimos; ver [docs/INNOVACION.md](docs/INNOVACION.md).

## Licencias

| Recurso | Origen | Licencia / uso |
|---|---|---|
| Código | Propio | Uso académico |
| Fotografías de los vestidos NOV-01 a NOV-08, XV-01, XV-03 a XV-12 y GAL-01, portadas de colección y fotos de la revista | Imágenes generadas para este prototipo con los prompts de `docs/PROMPTS-IMAGENES.md` y `docs/PROMPTS-REVISTA.md`, en `img/prendas/<código>/`, `img/vitrina/` e `img/revista/` | Material propio del proyecto, de uso académico; modelos ficticias y adultas |
| Resto de fotografías | [Unsplash](https://unsplash.com), enlazadas desde `images.unsplash.com` | [Licencia Unsplash](https://unsplash.com/license): uso gratuito, incluso comercial, sin atribución obligatoria |
| Oranienbaum, Antonio, Jost | Google Fonts | [SIL Open Font License 1.1](https://openfontlicense.org) |
| Datos | Ficticios, elaborados para el proyecto | — |
| Países (respaldo) | Derivados de la API del Banco Mundial | [CC BY 4.0](https://www.worldbank.org/en/about/legal/terms-of-use-for-datasets) |

## Límites conocidos

- Inicio de sesión simulado: el código se muestra en pantalla (no se envían correos) y no protege datos reales.
- Los datos viven en el navegador. Para moverlos de un equipo a otro, usar exportar o importar respaldo.
- Algunas fotografías de Unsplash son ilustrativas y no muestran exactamente el vestido descrito.
- Las tasas de Frankfurter son de referencia (BCE, días hábiles) y no se usan para cobrar.
