# Prompts para las imágenes de la revista

Imágenes para las tres secciones de la revista de Maison Aurélie: **Savoir-faire**, **Desfiles** y **Journal**. Cada prompt sale de `data/editorial.json`. Cuando el contenido menciona vestidos, el prompt los describe con la misma ficha que `PROMPTS-IMAGENES.md`, para que coincidan con el catálogo.

## Cómo usarlos

- **Formato:** horizontal 3:2 (2400×1600 px), con el sujeto al centro y aire arriba y abajo. La fila de la revista recorta a 16:10.5 y la portada del artículo a 2:1 (4:3 en móvil); así el sujeto no se pierde en ningún recorte.
- **Separadas, no en cuadrícula:** cuando un prompt pide dos imágenes, son dos fotos independientes, no un collage.
- **Requisitos del PDF:** solo modelos adultas; sin marcas, logotipos, personas reales ni lugares reconocibles (por eso los lugares de los desfiles se describen de forma genérica).
- **Nombres de archivo:** `revista/<ID>/principal.jpg`, más `revista/<ID>/detalle.jpg` en Savoir-faire o `revista/<ID>/backstage.jpg` en Desfiles. Por ejemplo, `revista/TEC-01/principal.jpg`.
- **Licencia:** anota la herramienta y sus términos en README → Licencias cuando las agregues.

## Savoir-faire

Dos imágenes por técnica: el proceso en manos del atelier y el resultado terminado en primer plano.

### TEC-01 Encaje Chantilly aplicado

Motivos recortados a mano y cosidos punto por punto sobre tul de seda. 120 horas, dificultad alta. Vestidos: NOV-01 Céleste, NOV-06 Margaux.

```
Generate 2 separate images, not a grid or collage. Image 1 (principal): an atelier seamstress's hands cutting a Chantilly lace flower from the lace panel with small scissors and stitching it onto silk tulle with an invisible stitch, needle and silk thread visible, in a quiet haute couture atelier, close framing on the hands and the work, shallow depth of field, faces not shown. Image 2 (detalle): extreme close-up macro of lace flowers appliquéd onto sheer silk tulle, following the curve of a bodice on a dress form, fabric texture and hand craftsmanship clearly visible. The finished work matches the lace bodice where the Chantilly lace meets the sheer illusion panel of an ivory princess gown in Chantilly lace. Both: luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

### TEC-02 Bordado de pedrería

Cristales, perlas y canutillos fijados uno a uno con hilo de seda. 200 horas, dificultad alta. Vestidos: XV-01 Rosalie, GAL-06 Séraphine.

```
Generate 2 separate images, not a grid or collage. Image 1 (principal): an embroiderer's hands at a wooden embroidery frame fixing crystals, pearls and bugle beads one by one with silk thread, chalk design lines on the fabric, small dishes of beads, in a quiet haute couture atelier, close framing on the hands and the work, shallow depth of field, faces not shown. Image 2 (detalle): extreme close-up macro of dense hand-embroidered beading of crystals and pearls catching the light, fabric texture and hand craftsmanship clearly visible. The finished work matches the crystal floral embroidery on the bodice of a powder pink ball gown in tulle and beading. Both: luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

### TEC-03 Plisado soleil

Pliegues radiales termofijados que dan movimiento a tules y gasas. 30 horas, dificultad media. Vestidos: NOV-03 Élodie.

```
Generate 2 separate images, not a grid or collage. Image 1 (principal): silk chiffon being pressed between folded cardboard pleating molds with steam rising in an atelier, in a quiet haute couture atelier, close framing on the hands and the work, shallow depth of field, faces not shown. Image 2 (detalle): extreme close-up macro of sunray (soleil) pleated tulle opening like rays of light, fabric texture and hand craftsmanship clearly visible. The finished work matches the pearl straps and the hand-pleated tulle at the neckline of a champagne A-line gown in silk tulle. Both: luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

### TEC-04 Drapeado sobre maniquí

El patrón se construye directamente sobre el maniquí, sin papel. 45 horas, dificultad alta. Vestidos: GAL-01 Noir Étoile, GAL-03 Vesper.

```
Generate 2 separate images, not a grid or collage. Image 1 (principal): a couturier draping ivory silk crepe directly on a dress form, pinning each fold, pincushion on the wrist, no paper pattern, in a quiet haute couture atelier, close framing on the hands and the work, shallow depth of field, faces not shown. Image 2 (detalle): extreme close-up macro of the finished drape of crepe falling on the dress form, pins still visible at the shoulder, fabric texture and hand craftsmanship clearly visible. The finished work matches the draping at the open back of a black column gown in silk crepe. Both: luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

### TEC-05 Corsetería con ballenas

Estructura interna que sostiene el corpiño sin rigidez visible. 40 horas, dificultad media. Vestidos: XV-02 Estela, XV-05 Luna.

```
Generate 2 separate images, not a grid or collage. Image 1 (principal): hands sliding flexible steel boning into stitched channels of a corset lining on a worktable, tape measure and pins around, in a quiet haute couture atelier, close framing on the hands and the work, shallow depth of field, faces not shown. Image 2 (detalle): extreme close-up macro of the inside of a boned corset bodice showing the channels, lining and fine seams, fabric texture and hand craftsmanship clearly visible. The finished work matches the glittering tulle and the boned corset seams of a deep night blue ball gown in glitter tulle. Both: luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

### TEC-06 Flores de tela tridimensionales

Pétalos cortados, teñidos y moldeados con calor uno por uno. 80 horas, dificultad alta. Vestidos: NOV-04 Solène, XV-08 Fleur, GAL-05 Valentina.

```
Generate 2 separate images, not a grid or collage. Image 1 (principal): hands shaping organza petals with a heated metal bouillage tool on a padded cushion, cut petals and dyed fabric scattered around, in a quiet haute couture atelier, close framing on the hands and the work, shallow depth of field, faces not shown. Image 2 (detalle): extreme close-up macro of three-dimensional fabric flowers assembled from organza petals, sewn onto a skirt, fabric texture and hand craftsmanship clearly visible. The finished work matches the hand-sewn three-dimensional organza flowers of an ivory A-line gown in organza. Both: luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

## Desfiles

Dos imágenes por desfile: la escena del evento con los vestidos de su colección y un momento de backstage.

### EVT-01 Pasarela Jardin Secret

Presentación de la colección de novias de otoño en el jardín del atelier. 2026-09-20. Colección Jardin Secret: NOV-05 Isadora, NOV-06 Margaux, NOV-07 Camille.

```
Generate 2 separate images, not a grid or collage. Image 1 (principal): an intimate fashion show in a lush private garden at golden hour, a runway of white gravel lined with white roses and candles, guests seated on both sides, softly blurred. 3 adult female fashion models (about 25 years old) walk in the couture gowns of the collection: off-white mermaid gown in structured silk mikado (sculptural lines that hug the figure and a cathedral train); ivory classic fit-and-flare gown in silk and lace (long lace sleeves, illusion neckline and covered buttons down the back); nude mermaid gown in Calais lace (Calais lace over a nude base with a detachable train). The gowns are the clear focus. Image 2 (backstage): behind the scenes before the show, a seamstress adjusting the hem of one of these gowns on an adult female fashion model (about 25 years old), a rail of the collection's gowns and soft warm light, candid moment. Both: luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

### EVT-02 Noche de terciopelo

Cena privada con la presentación de Nuit de Velours. 2026-11-08. Colección Nuit de Velours: GAL-01 Noir Étoile, GAL-02 Ophélie, GAL-03 Vesper.

```
Generate 2 separate images, not a grid or collage. Image 1 (principal): a private candlelit dinner in an elegant salon with dark wood panels, velvet chairs and a long table, the models walking between the tables. 3 adult female fashion models (about 25 years old) walk in the couture gowns of the collection: black column gown in silk crepe (draped column with an open back and an impeccable fall); midnight blue mermaid gown in silk velvet (silk velvet with a side slit and structured shoulders); silver bias-cut slip dress in liquid satin (bias-cut liquid satin with crystal straps). The gowns are the clear focus. Image 2 (backstage): behind the scenes before the show, a seamstress adjusting the hem of one of these gowns on an adult female fashion model (about 25 years old), a rail of the collection's gowns and soft warm light, candid moment. Both: luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

### EVT-03 Trunk show Quinze Étoiles

Dos días de pruebas privadas de la nueva colección de quince años. 2027-02-13. Colección Quinze Étoiles: XV-01 Rosalie, XV-02 Estela, XV-03 Esmeralda.

```
Generate 2 separate images, not a grid or collage. Image 1 (principal): a private trunk show in a bright atelier showroom with ivory walls, gold mirrors, a fitting platform and gowns on display. 3 adult female fashion models (about 25 years old) walk in the couture gowns of the collection: powder pink ball gown in tulle and beading (spectacular volume and floral embroidery in crystals); deep night blue ball gown in glitter tulle (sparkling tulle that imitates a starry sky and a boned corset); emerald green princess gown in satin (majestic volume with metallic embroidery on satin). The gowns are the clear focus. Image 2 (backstage): behind the scenes before the show, a seamstress adjusting the hem of one of these gowns on an adult female fashion model (about 25 years old), a rail of the collection's gowns and soft warm light, candid moment. Both: luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

### EVT-04 Défilé Lumière

Desfile de primavera de la colección de novias Lumière. 2027-04-24. Colección Lumière: NOV-01 Céleste, NOV-02 Blanche, NOV-03 Élodie.

```
Generate 2 separate images, not a grid or collage. Image 1 (principal): a spring fashion show in the courtyard of an early-20th-century mansion with stone arches, a long ivory runway and hanging white flowers. 3 adult female fashion models (about 25 years old) walk in the couture gowns of the collection: ivory princess gown in Chantilly lace (lace bodice with sheer illusion panels and a layered silk tulle skirt); optic white column gown in silk crepe (pure clean lines, low open back and a single sculptural bow as the only ornament); champagne A-line gown in silk tulle (hand-pleated tulle, sweetheart neckline and pearl straps). The gowns are the clear focus. Image 2 (backstage): behind the scenes before the show, a seamstress adjusting the hem of one of these gowns on an adult female fashion model (about 25 years old), a rail of the collection's gowns and soft warm light, candid moment. Both: luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

## Journal

Una imagen por artículo, que ilustra el tema sin texto encima.

### ART-01 Cómo elegir la silueta de tu vestido de novia

Princesa, sirena, columna o línea A: qué aporta cada una. 2026-08-14. Vestidos: NOV-01, NOV-05, NOV-02.

```
Generate 1 image: three adult female fashion models (about 25 years old) side by side on an ivory studio set, each wearing a different bridal silhouette: ivory princess gown in Chantilly lace; off-white mermaid gown in structured silk mikado; optic white column gown in silk crepe, showing the contrast between silhouettes. luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

### ART-02 Calendario ideal para un vestido a medida

De la primera consulta a la entrega: tiempos reales del atelier. 2026-09-02.

```
Generate 1 image: a couturier's desk in a bright atelier: an open planner with fabric swatches, sketches of a gown, a tape measure, pins and a dress form in soft focus behind. luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

### ART-03 Tendencias de quince años 2027

Faldas desmontables, tonos empolvados y brillo controlado. 2026-10-10. Vestidos: XV-02, XV-07, XV-11.

```
Generate 1 image: an adult female fashion model (about 25 years old) in a festive ballroom wearing a powder-pink ball gown with a detachable overskirt and beading concentrated on the corset, mid-turn, soft bokeh lights. luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

### ART-04 El cuidado de la seda

Guardado, transporte y limpieza de prendas delicadas. 2026-10-28. Vestidos: GAL-03, NOV-02.

```
Generate 1 image: a silk gown being carefully placed into a breathable ivory cotton garment bag on a padded hanger, gloved hands, a calm dressing room with diffused light, no plastic. luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

### ART-05 Rojo: el color de la alfombra

Por qué el rojo sigue dominando las noches de gala. 2026-11-15. Vestidos: GAL-05, GAL-06, GAL-07.

```
Generate 1 image: an adult female fashion model (about 25 years old) on a red carpet at night wearing a carmine red couture gown, photographers' flashes softly blurred behind, strong contrast of red against the dark. luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

### ART-06 Complementos que completan el look

Velos, tiaras y guantes: cuándo sí y cuándo no. 2026-11-30. Vestidos: NOV-06, XV-01.

```
Generate 1 image: an elegant still life of bridal accessories on ivory silk: a folded cathedral veil, a delicate tiara and long satin gloves, soft window light. luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic, horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, so the image can be cropped to 2:1 and to 4:3 without losing it. No text, no logos, no watermarks, no brand names, no recognizable real people or real places.
```

