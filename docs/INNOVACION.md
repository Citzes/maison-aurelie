# Ficha de innovación · Asesor de estilo

**Ruta:** `#/asesor`. También se llega desde el menú («Asesor de estilo»), el inicio («Encuentra tu vestido») y el pie de página.
**Código:** `js/model/asesor.js` (lógica, sin DOM) · `js/views/asesor.js` (vista) · estilos en el bloque `14j` de `css/styles.css`.
**Pruebas:** bloque «Etapa 9 · Innovación» de `tests/modelo.test.mjs` (16 casos).

> **Lo obligatorio frente a lo adicional.** El catálogo, los filtros, el configurador, las citas y los encargos cubren los requisitos M01–M20. El asesor es **adicional**: no sustituye ninguno de ellos. Los reutiliza (catálogo, agenda, favoritos, perfil) para resolver un problema que esas vistas no resuelven solas.

## Necesidad

Quien busca un vestido para una fecha concreta no sabe qué diseños **llegan a tiempo** ni cuáles **caben en su presupuesto**, ni **cuándo** debe pedir la primera cita. Los filtros del catálogo responden «qué hay», pero no «qué me conviene y para cuándo».

**A quién beneficia:**

- **A la clienta:** recibe pocas opciones bien explicadas y una fecha límite clara.
- **A la maison:** recibe citas mejor preparadas (ya con el diseño de referencia) y menos encargos imposibles de entregar a tiempo.

## Solución

1. La persona elige el evento (boda, XV o gala), la fecha (opcional), el presupuesto, las siluetas y la gama de color que le gustan (opcionales) y si quiere que se tengan en cuenta sus favoritos.
2. El asesor **evalúa todas las prendas activas** de la división y devuelve las 3 mejores. Cada una trae su porcentaje de coincidencia y los **motivos** (✓) y **avisos** (!) que lo explican.
3. Propone un **plan de citas**: la fecha límite para la primera cita y el **próximo horario libre real** de la agenda. Si la fecha y el presupuesto lo permiten, sugiere además diseñar a medida.
4. Desde cada resultado se puede:
   - **Agendar cita:** abre el formulario con el diseño como referencia y la fecha del horario libre ya puesta.
   - **Personalizar:** abre el configurador con ese diseño como base.
   - Marcarlo como **favorito**.

Las respuestas se recuerdan en `maison:asesor`, una clave de preferencias separada de los datos de negocio.

## Algoritmo

**Filtros duros**, que nunca se relajan:

- La prenda es de la división del evento.
- Está activa.
- No está agotada.
- Llega a tiempo, cuando hay fecha. Las semanas mínimas de preparación son 4 si está disponible y 12 si es bajo pedido.

**Puntuación explicable (0–100):**

| Criterio | Peso | Cómo puntúa |
|---|---|---|
| Presupuesto | 30 | Dentro: 30 · hasta 15 % por encima: 15 y un aviso · más caro: se descarta |
| Tiempo | 20 | 4 o más semanas de margen: 20 · margen corto: 10 y el aviso «agenda pronto» · sin fecha: 10 |
| Silueta | 20 | Coincide con una elegida: 20 · no se eligió ninguna: 10 |
| Color | 15 | Su familia coincide (blancos, rosas, intensos, oscuros): 15 · no se eligió ninguna: 7.5 |
| Afinidad con favoritos | 10 | Ya es favorita: 10 · comparte silueta, colección o gama con una favorita: 7 |
| Destacada | 5 | Es un destacado de la maison |

- **Orden:** por puntos y, si empatan, por precio.
- **Cuando hay menos de 3 resultados:** se relaja **sólo el presupuesto**. Aparecen las alternativas más baratas por encima del presupuesto, marcadas como «Alternativa cercana», y el resumen lo dice. El tiempo nunca se relaja.
- **Familias de color:** el color de cada prenda es texto libre («Rosa empolvado», «Rojo rubí»…). Se normaliza (sin acentos ni mayúsculas) y se busca por palabras clave en cada familia.
- **Plan:** fecha límite = fecha del evento − las semanas que necesita el diseño **más lento** entre los recomendados. Si esa fecha ya pasó, el plan es «urgente». Si nada llega a tiempo, el plan es «imposible» y se propone una consulta.

## Competencias aplicadas

- **POO y funciones puras:** `validarPreferencias`, `recomendar`, `planificar` y `familiaDeColor` se prueban en Node sin navegador.
- **Arrays:** `filter`, `map`, `sort` con dos criterios, `reduce` (para comprobar que los pesos suman 100), `Set` para los valores únicos.
- **Validación con `ErrorValidacion`:** evento obligatorio, presupuesto > 0 y razonable, fecha futura.
- **DOM dinámico con `textContent`:** chips accesibles (radio y casillas reales), `role="meter"`, anuncios con `aria-live`, recálculo con *debounce* de 200 ms.
- **Integración:** catálogo (prendas activas), favoritos del perfil activo, agenda (`primeraFechaDisponible`, `horariosDeFecha`), citas (`?diseno=` y `?fecha=`) y configurador (`?base=`).

## Pruebas

| Caso | Datos | Resultado esperado y obtenido |
|---|---|---|
| Normal | XV, $40,000, 12 jun 2027, Ball gown, rosas | 3 XV dentro del presupuesto. Primero XV-01 «Rosalie» (90 %), luego XV-08 (85 %) y XV-10 (70 %). Plan: cita antes del 20 mar 2027. ✔ |
| Favoritos | Gala, $100,000, con GAL-05 como favorito | Cambia el orden y explica «Ya está en tus favoritos» o «Se parece a…». ✔ |
| Límite: presupuesto bajo | Boda, $20,000 | Ninguna cabe. Se muestran las 3 novias más baratas como «Alternativa cercana» y se avisa. ✔ |
| Límite: evento muy cercano | Gala, $100,000, en 2 semanas | Ningún diseño llega. Plan «imposible», con el número de descartados por tiempo. ✔ |
| Límite: 5 semanas | Boda, $100,000, 10 ene 2027 | Sólo diseños «disponibles»; los «bajo pedido» no llegan. ✔ |
| Entradas inválidas | Sin evento · presupuesto 0 o texto · fecha pasada | Error claro en `role="alert"`; no se recomienda nada. ✔ |
| Catálogo vacío | Lista vacía | Sin errores; cero recomendaciones. ✔ |
| Navegador | Flujo completo | «Agendar cita» abre `#/citas?diseno=XV-01&fecha=2026-12-07` con la referencia y la fecha puestas. Las respuestas persisten tras recargar. Sin desbordamiento a 1024 ni a 390 px y sin errores de consola. ✔ |

## Defensa

Una modificación pequeña que se puede pedir y hacer en vivo es cambiar un peso de `PESOS` en `asesor.js` (por ejemplo, dar más importancia al color). La prueba «los pesos suman 100» obliga a reequilibrar los demás, y el orden de los resultados cambia de forma visible.
