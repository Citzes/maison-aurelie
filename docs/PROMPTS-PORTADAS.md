# Prompts: portadas de las colecciones

Las portadas actuales se parecen entre sí porque repiten la misma fórmula: tres modelos (dos de pie y una sentada al centro), en un salón claro con flores, candelabros y luz de ventana lateral. Solo cambian los vestidos.

En estas 6 versiones cada portada muestra **varios vestidos de su colección**, descritos como están en el catálogo. Lo que cambia de una portada a otra es cómo se acomodan las modelos, el lugar, la luz y el ángulo de cámara. En todas, **los vestidos son lo principal**: ocupan la mayor parte del cuadro, la tela sale nítida y el lugar queda de fondo, desenfocado.

| Portada | Vestidos | Acomodo | Lugar (de fondo) | Luz | Cámara |
|---|---|---|---|---|---|
| Lumière | 4 | Caminando hacia la cámara en fila escalonada | Prado al amanecer | Contraluz dorado | A la altura de los ojos, profundidad |
| Jardin Secret | 4 | De espaldas y de lado en un pasillo, mostrando colas y espaldas | Pasillo de setos | Hora azul con faroles | Desde atrás, en perspectiva |
| Quinze Étoiles | 4 | En círculo, girando con las faldas en vuelo | Terraza con cielo estrellado | Noche con luces cálidas | Ángulo bajo |
| Rose Poudrée | 6 | Acostadas en círculo, con las faldas formando los pétalos de una flor | Piso de mármol rosa | Luz suave cenital | Desde arriba |
| Nuit de Velours | 4 | De pie en distintos escalones de una escalera exterior | Escalinata de piedra de noche | Flash directo | Frontal, ligeramente desde abajo |
| Rouge Atelier | 4 | Cada una sobre un pedestal de distinta altura, en poses de escultura | Galería blanca | Luz dura lateral | Frontal, plano amplio |

## Reglas comunes (ya incluidas en cada prompt)

- **Formato:** horizontal 3:2, 1536 × 1024, igual que las actuales.
- **Foco en los vestidos:** las modelos van de cuerpo entero y los vestidos ocupan al menos dos tercios del alto del cuadro. Cada vestido se distingue de los demás por su silueta, tela y color, y la tela sale nítida. El fondo va desenfocado y más apagado que los vestidos.
- **Composición:** las modelos no se tapan entre sí. Nunca dos de pie y una sentada al centro.
- **Modelos:** ficticias y adultas. Sin texto, logotipos ni marcas.
- **Cómo guardarlas:** reemplaza `img/vitrina/<ID>.png` y yo genero el `.jpg` ligero que usa el sitio.

---

## COL-NOV-LUM · Lumière (novias, primavera)

Vestidos: Céleste (NOV-01), Blanche (NOV-02), Élodie (NOV-03) y Solène (NOV-04).

```
High-end bridal fashion editorial photograph, horizontal 3:2 format, 1536x1024. The gowns are the hero of the image. Four fictional adult models (about 25 years old) walking toward the camera through a golden meadow at early morning, in a loose staggered line at slightly different depths so every gown is fully visible and none overlap: (1) an ivory Chantilly lace princess gown with a full skirt, (2) a sleek optical-white silk crepe column gown with a clean minimal line, (3) a champagne silk tulle A-line gown with soft layered skirt, (4) an ivory organza A-line gown with crisp airy volume. Full-length, the gowns fill at least two thirds of the frame height, each fabric in razor-sharp focus, the skirts glowing with backlight; light veils drift in the wind. The meadow and sky are softly blurred and muted with shallow depth of field. Serene expressions, faces do not compete with the dresses. Natural, airy, romantic. No other people, no text, no logos.
```

## COL-NOV-JAR · Jardin Secret (novias, otoño)

Vestidos: Isadora (NOV-05), Margaux (NOV-06), Camille (NOV-07) y Ondine (NOV-08).

```
High-end bridal fashion editorial photograph, horizontal 3:2 format, 1536x1024. The gowns are the hero of the image. A long gravel path between tall clipped hedges in a formal French garden at blue hour, with warm lanterns. Four fictional adult models (about 25 years old) along the path at different depths, mostly seen from behind and in three-quarter back view, glancing over their shoulders, so the backs and trains of the gowns are the focus: (1) an off-white mikado mermaid gown with a sculpted structured train, (2) an ivory silk and lace classic gown with long romantic sheer sleeves and covered buttons down the back, (3) a nude Calais lace mermaid gown with a lace train, (4) an ivory duchess satin princess gown with a full skirt and a long cathedral train spread on the gravel toward the camera, embroidered with three-dimensional flowers. Full-length, the gowns fill most of the frame, embroidery and lace in razor-sharp focus; the hedges and lanterns are blurred and darker than the dresses. Romantic, mysterious, refined. No other people, no flowers in vases, no chandeliers, no text, no logos.
```

## COL-XV-ETO · Quinze Étoiles (quinceañeras, primavera)

Vestidos: Rosalie (XV-01), Esmeralda (XV-03), Mirabel (XV-04) y Luna (XV-05).

```
High-end fashion editorial photograph, horizontal 3:2 format, 1536x1024. The gowns are the hero of the image. Low-angle full-length shot on an open-air stone terrace at night. Four fictional adult models (about 20 years old) spinning in a loose circle, side by side with space between them, their voluminous skirts flaring out wide: (1) a dusty-rose tulle ball gown embroidered with crystals, (2) an emerald-green satin princess gown with a smooth glossy skirt, (3) a lilac embroidered organza princess gown with floral appliqués, (4) a silver tulle ball gown shimmering like moonlight. The flaring skirts fill the lower two thirds of the frame, each color clearly distinct, crystals and embroidery in sharp focus with only a slight motion blur at the hems. Behind them a starry night sky and tiny warm string lights, deeply blurred into bokeh and darker than the gowns. Joyful, magical, cinematic. No other people, no chandeliers, no flowers, no text, no logos.
```

## COL-XV-ROS · Rose Poudrée (quinceañeras, otoño)

Vestidos: Aurora (XV-07), Fleur (XV-08), Coralie (XV-09), Paloma (XV-10), Azalea (XV-11) y Ximena (XV-12).

```
High-end fashion editorial photograph, horizontal 3:2 format, 1536x1024. The gowns are the hero of the image. Top-down overhead shot looking straight down at six fictional adult models (about 20 years old) lying on their backs on a pale pink marble floor, arranged in a circle with their heads toward the center and their full skirts spread outward like the six petals of a giant flower, each skirt touching the next: (1) a quartz-pink iridescent organza modern princess gown, (2) a blush-pink floral tulle ball gown, (3) a coral mikado princess gown, (4) a rosy-ivory tulle ball gown with pearls, (5) a fuchsia organza princess gown, (6) a rosy-champagne embroidered satin ball gown. The skirts fill almost the entire frame, each color distinct in a soft gradient from ivory to fuchsia, every fabric texture in sharp focus. Only small corners of marble visible. Soft, even diffused light from above. Eyes closed, serene, the faces small compared to the dresses. Dreamy, graphic, fine-art fashion look. No flowers, no other people, no text, no logos.
```

## COL-GAL-NUI · Nuit de Velours (alta costura, invierno)

Vestidos: Noir Étoile (GAL-01), Ophélie (GAL-02), Vesper (GAL-03) y Nocturne (GAL-04).

```
High-end couture fashion editorial photograph, horizontal 3:2 format, 1536x1024. The gowns are the hero of the image. A wide exterior stone staircase of an old European building at night, wet after the rain. Four fictional adult models (about 28 years old) standing on different steps at different heights, spread across the frame so no one overlaps, each in a confident pose: (1) a black silk crepe column gown with a halter neckline, (2) a midnight-blue velvet mermaid gown with a pooling train, (3) a silver liquid satin slip gown, (4) a black column gown embroidered with gold sequins. Direct on-camera flash makes the velvet, satin and sequins glow with rich highlights against the night; full-length, the gowns fill most of the frame height, fabrics in razor-sharp focus. The building and street lamps behind them are dark and blurred. Glamorous, mysterious, noir. No other people, no text, no logos, no real brands.
```

## COL-GAL-ROU · Rouge Atelier (alta costura, primavera)

Vestidos: Valentina (GAL-05), Séraphine (GAL-06), Carmen (GAL-07) e Inès (GAL-08).

```
High-end couture fashion editorial photograph, horizontal 3:2 format, 1536x1024. The gowns are the hero of the image. A stark white art gallery with four white plinths of different heights spaced across the frame. On each plinth a fictional adult model (about 28 years old) holds a different still sculptural pose (one in side profile with arms raised, one with her back turned, one facing forward with a hand on her hip, one seated on the edge of the plinth): (1) a crimson-red A-line gown with a voluminous feather and tulle skirt, (2) a ruby-red mermaid gown densely embroidered with beads, (3) a pure red crepe column gown with a sharp minimal line, (4) a burgundy taffeta cocktail dress with a sculpted bow. Hard directional light from the right reveals the textures and casts sharp graphic shadows on the white wall. The gowns fill most of the frame height, feathers, beading and taffeta in razor-sharp focus; the red tones are the only color in the image. Minimal, architectural, avant-garde. No other people, no artworks, no text, no logos.
```

---

## Notas

- Si los vestidos salen pequeños, añade: `the gowns fill the frame, the background is secondary`.
- Si las modelos se tapan entre sí, añade: `every gown fully visible, models spaced apart`.
- Si el generador vuelve al salón, añade: `no ballroom, no chandeliers, no flower arrangements`.
