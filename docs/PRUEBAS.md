# Registro de pruebas

**Fecha:** 15 de diciembre de 2026 (versión 2; la versión 1 se probó el 6 de diciembre).

**Entornos:**

- Navegador integrado (Chromium) contra `tools/servidor.py`, a 1440×900, 1024×768 y 390×844 (el preajuste móvil es 375×812).
- Node 18 o superior, para el modelo.

**Evidencia automática:** desde la carpeta que contiene `maison-v2`, `node maison-v2/tests/modelo.test.mjs "$PWD/maison-v2"` da **151 PASS y 0 FAIL** y `node maison-v2/tests/v2.test.mjs "$PWD/maison-v2"` da **45 PASS y 0 FAIL**. Cuando se cita un caso de ese archivo, se indica entre comillas tal como lo imprime.

**Revisión de consola:** se hizo en cada recorrido del navegador. No hubo errores, salvo los fallos simulados a propósito, que la interfaz muestra como mensajes.

| # | Prueba mínima | Acción | Resultado esperado | Resultado obtenido | Evidencia |
|---|---|---|---|---|---|
| 1 | SPA y retorno con filtros | En el catálogo, elegir Novias; con el botón flotante «Filtros», buscar «sirena» y ordenar por precio ↓; abrir una ficha y volver con «atrás» | La URL guarda los filtros; al volver se restauran sin recargar | `#/catalogo?q=sirena&division=novias&orden=precio-desc`, 2 diseños, campos restaurados | Navegador; `js/views/catalogo.js` |
| 2 | Catálogo y estados vacíos | Buscar «zzzz»; filtrar favoritos sin sesión | Estado vacío con «Limpiar filtros» o «Iniciar sesión» | Coincide | Navegador; `ConsultaCatalogo` en las pruebas de la etapa 3 |
| 3 | CRUD y referencias | Backstage: crear, editar y desactivar una prenda; duplicar un código; borrar una colección referenciada | El catálogo se actualiza; los dos últimos intentos se rechazan sin cambios parciales | Coincide; los mensajes nombran los registros que impiden la operación | Navegador; «código duplicado rechazado», «colección referenciada no se elimina» (ambas «sin cambios parciales») |
| 4 | Cálculo y extras incompatibles | Configurador XV + satín + cristales + tiara + a medida; quitar la tiara; cambiar a novias con crinolina | $33,800 → $32,000; los extras incompatibles se retiran con aviso | Coincide | «ejemplo del enunciado = 33,800», «sin tiara = 32,000», «extras incompatibles se retiran con aviso» |
| 5 | Favoritos duplicados | Marcar dos veces el mismo diseño | Un solo favorito | Coincide | «favorito sin duplicar» |
| 6 | Citas pasadas y ocupadas | Pedir domingo, 18:00, 10:30, fecha pasada; ocupar un horario y pedirlo con otro perfil | Rechazo con motivo; el horario aparece «Ocupado» | Coincide; cancelar libera el horario | «domingo rechazado», «18:00 fuera de horario», «dos citas activas en el mismo horario», «cancelar libera el horario»; navegador (rejilla de horarios) |
| 7 | Separación de perfiles | Iniciar sesión con CLI-001 y CLI-002 (correo + código), cerrar sesión y crear una cuenta nueva | Cada perfil ve sólo sus citas, cotizaciones, encargos y favoritos | Coincide; con Mariana se ve ENC-0001 al 25 %, con Valeria su ENC-0002 | «cada perfil ve sólo sus citas», «no se cancela la cita de otro perfil», «crear cuenta inicia la sesión», «cerrar sesión deja sin perfil activo»; navegador (código incorrecto → «te quedan 4 intentos») |
| 8 | Encargo terminal | Avanzar las 8 etapas e intentar una novena | 100 %; la novena se rechaza | Coincide | «8 etapas completadas → 100 %», «la entrega es terminal» |
| 9 | Recarga y respaldo inválido | Recargar; importar JSON dañado, de versión desconocida o con una cita huérfana | Los datos persisten; el respaldo se rechaza y el estado previo se conserva | Coincide | «perfil activo, citas y encargos persisten», «respaldo con cita huérfana rechazado»; navegador (importar) |
| 10 | Dos APIs con éxito y fallo | Barra → moneda: USD y EUR; cargar países; activar «Simular servicio no disponible»; vaciar la caché | Tasa, fecha y fuente visibles. Con fallo: respaldo identificado o error con «Reintentar»; nunca tasas inventadas | XV-01: $34,000 MXN → USD 1,717 en catálogo, ficha, buscador y configurador («Cotización en pesos» visible); la moneda persiste al recargar. 217 países → «Respaldo: lista local (30 países)». Al reintentar sin simulación, se recupera | Pruebas de la etapa 7 (503 con reintento, 404, JSON dañado, tiempo límite, simulación); navegador |
| 11 | Innovación: caso normal y caso límite | Asesor: XV $40,000 el 12 jun 2027; boda $20,000; gala en 2 semanas | 3 recomendaciones explicadas; alternativas señaladas; «nada llega a tiempo» | Rosalie 90 %, Fleur 85 %, Paloma 70 %; los casos límite también coinciden | Bloque «Etapa 9», 16 casos; ver [INNOVACION.md](INNOVACION.md) |
| 12 | Teclado | Tab, saltar al contenido, menú (Enter / Escape), buscador a pantalla completa (foco atrapado; Escape cierra y devuelve el foco a la lupa), abrir una ficha, diálogo de confirmación, horarios con flechas | Todo se opera con teclado; foco visible; el foco vuelve a su origen | Tab 1 = «Saltar al contenido» → `h1`. Escape cierra el menú y devuelve el foco al botón. El diálogo enfoca «Cancelar» y al cerrar vuelve a «Eliminar». Las flechas cambian el horario | Navegador |
| 13 | Diseño adaptable | Recorrer inicio, colecciones, catálogo, ficha, a medida, asesor, editorial, citas, Mi cuenta y Backstage | Sin desbordamiento horizontal; lectura cómoda | Sin desbordamiento a 1440, 1024 ni 390 px | Navegador (`scrollWidth ≤ innerWidth`) y capturas |
| 14 | Píldora y menú (v2) | Tabular desde el inicio; abrir el menú; elegir MXN, USD y EUR en la barra | La píldora se expande con el foco; el menú tiene todas las entradas; sólo hay tres monedas | Coincide | «la barra ofrece MXN, USD y EUR»; navegador |
| 15 | Rutas inválidas (v2) | Abrir `#/catalogo?division=xx` y `#/colecciones/NOEXISTE` | Catálogo completo; estado vacío con enlace a Colecciones | Coincide | «colección inexistente: sin portada»; navegador |
| 16 | Acceso en cubo (v2) | En Mi cuenta sin sesión: correo → Continuar → «Usar otro correo» | Las piezas giran (izquierda arriba, derecha abajo) y se intercambian imagen y formulario; el foco va al campo del código | Coincide; las imágenes ya están cargadas a medio giro | Navegador (fotogramas a 300 y 520 ms) |
| 17 | Tasa en Backstage (v2) | Backstage → Datos → Frankfurter → «Probar ahora» | Filas de tasas, fecha y fuente | «1 MXN = 0.050551 USD; 1 MXN = 0.047099 EUR», 15 de diciembre de 2026, Frankfurter (BCE) | Navegador |

## Pruebas de la versión 2 (`tests/v2.test.mjs`)

| Grupo | Casos |
|---|---|
| Moneda en la barra | El modelo de divisas carga; la barra ofrece exactamente MXN, USD y EUR, y las tres son válidas en el modelo |
| Empuje del hero | Dirección del empuje, radio de alcance, sin cursor no hay empuje, valor acotado, más cerca empuja más |
| Temporadas y colección nueva | Orden Primavera 2027 > Invierno 2026 > Otoño 2026; temporada sin año al final; sin colecciones no hay colección nueva |
| Creaciones emblemáticas | 4 prendas sin repetir, incluyen las destacadas, cubren las tres divisiones; con menos prendas devuelve las que hay |
| Efecto genio y escena | Forma al inicio y al final, progreso limitado a 0…1, y la secuencia de la escena con el scroll |
| Portada de colección | Prenda activa de la colección; la destacada si existe; sin prendas o colección inexistente, sin portada |
| CSS | Llaves balanceadas en las 12 hojas de estilo |

## Etapas y casos automáticos

| Etapa | Qué cubren las pruebas de Node |
|---|---|
| 2 · Modelo y persistencia | Conteos (28 prendas: 8/12/8; 6 colecciones; editorial 6/4/6), ida y vuelta de la serialización, clase abstracta, prefijos, integridad («integridad detecta 5 problemas») |
| 3 · Catálogo | Búsqueda sin acentos, filtros combinados, consulta en la URL, favoritos |
| 4 · Administración | IDs únicos, colección compatible, referencias, transacciones sin cambios parciales, respaldo |
| 5 · Configurador | Ejemplo del enunciado, prenda base, tejido nuevo, medidas, copia independiente |
| 6 · Revista | 16 registros, 3 categorías, 2 eventos próximos y 2 realizados, orden y búsqueda |
| 7 · APIs | Validación de Frankfurter y del Banco Mundial, reintento, tiempo límite, simulación |
| 8 · Citas y encargos | Horario, duplicidad, cancelación, acciones según la hora, perfil nuevo atómico, un encargo por cotización |
| 9 · Innovación | Pesos, familias de color, caso normal, favoritos, casos límite, entradas inválidas |

## Pendiente tras publicar

Revisar la consola y los recursos (fotos, fuentes y las dos API) **en la URL HTTPS publicada** y anotar el resultado aquí.
