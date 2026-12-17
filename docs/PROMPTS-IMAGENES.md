# Prompts para las imágenes de Maison Aurélie

Prompts en inglés, porque la mayoría de los generadores de imágenes responden mejor en ese idioma. Cada prenda sale de `data/prendas.json` (color, silueta, tejido, cola, volumen, largo, escote y descripción), así que las fotos coinciden con lo que dice la ficha.

## Cómo usarlos

- **Consistencia:** genera primero la vista de frente y úsala como imagen de referencia para las demás vistas de la misma prenda (en Midjourney con `--cref` / `--sref`; en otros, con «imagen de referencia»). Así se conserva el mismo vestido y la misma modelo.
- **Formato:** todas en vertical 4:5 (1600×2000 px).
- **Requisitos del PDF:** la modelo es siempre una mujer adulta (también en Quinceañeras: el vestido es el producto, no la persona); sin marcas, logotipos ni personas reales. Si una herramienta no garantiza la edad aparente adulta, usa la variante con maniquí que aparece al final.
- **Nombres de archivo:** `frontal.jpg`, `espalda.jpg`, `3-4-der.jpg`, `perfil-izq.jpg`, `detalle.jpg` y `escena-1.jpg`, dentro de una carpeta con el código del vestido (`vestidos/GAL-01/frontal.jpg`). Las colecciones no necesitan portada aparte: el sitio usa las fotos de sus vestidos en las vitrinas.
- **Pendientes:** todavía no tienen fotos XV-09, XV-10, XV-11, XV-12, GAL-01, GAL-02, GAL-03, GAL-04, GAL-05, GAL-06, GAL-07, GAL-08. Los demás ya las tienen; sus prompts quedan por si quieres repetir alguno.
- **Pasarela:** la vista 3/4 derecha es la que se recorta sin fondo para el desfile, así que conviene que el vestido y la cola queden completos dentro de la foto.
- **Licencia:** anota la herramienta y sus términos en README → Licencias cuando reemplaces las fotos de Unsplash.

## Bloques que se repiten

Cada prompt de estudio ya los incluye; aquí están por si quieres ajustarlos todos a la vez.

- **Modelo:** worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression.
- **Estudio:** pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical.
- **Cierre:** No text, no logos, no watermarks, no extra people.

## Un solo prompt por prenda

Cada prompt pide **seis imágenes separadas**, una por vista (no una cuadrícula ni un collage), del mismo vestido y la misma modelo: frontal, espalda, 3/4 derecho y perfil izquierdo en fondo blanco, el detalle y un escenario. Funciona en herramientas que generan varias imágenes por petición (ChatGPT, Gemini, Firefly). En las que generan una sola por vez, pide «siguiente imagen» o usa los prompts por vista de más abajo.

### Novias

#### NOV-01 Céleste

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: ivory princess gown in Chantilly lace, lace bodice with sheer illusion panels and a layered silk tulle skirt, chapel-length train, with a matching veil. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the lace bodice where the Chantilly lace meets the sheer illusion panel on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, walking down the aisle mid-step, one hand lightly lifting the skirt, looking ahead with a soft smile, in an elegant outdoor wedding ceremony in a sunlit garden with white flowers and an aisle of candles, soft golden-hour light, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### NOV-02 Blanche

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: optic white column gown in silk crepe, pure clean lines, low open back and a single sculptural bow as the only ornament, sweep train. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the sculptural bow at the low back on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, turning gracefully with the skirt in motion, looking back over her shoulder toward the camera, in a candlelit wedding reception in a historic hacienda courtyard, string lights and floral arrangements, warm evening light, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### NOV-03 Élodie

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: champagne A-line gown in silk tulle, hand-pleated tulle, sweetheart neckline and pearl straps, chapel-length train. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the pearl straps and the hand-pleated tulle at the neckline on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, walking down the aisle mid-step, one hand lightly lifting the skirt, looking ahead with a soft smile, in an elegant outdoor wedding ceremony in a sunlit garden with white flowers and an aisle of candles, soft golden-hour light, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### NOV-04 Solène

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: ivory A-line gown in organza, light organza with three-dimensional flowers sewn one by one, cathedral-length train, with a matching veil. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the hand-sewn three-dimensional organza flowers on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, turning gracefully with the skirt in motion, looking back over her shoulder toward the camera, in a candlelit wedding reception in a historic hacienda courtyard, string lights and floral arrangements, warm evening light, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### NOV-05 Isadora

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: off-white mermaid gown in structured silk mikado, sculptural lines that hug the figure and a cathedral train, cathedral-length train. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the seams of the sculptural bodice and the start of the train on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, walking down the aisle mid-step, one hand lightly lifting the skirt, looking ahead with a soft smile, in an elegant outdoor wedding ceremony in a sunlit garden with white flowers and an aisle of candles, soft golden-hour light, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### NOV-06 Margaux

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: ivory classic fit-and-flare gown in silk and lace, long lace sleeves, illusion neckline and covered buttons down the back, chapel-length train, with a matching veil. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the row of fabric-covered buttons along the back on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, turning gracefully with the skirt in motion, looking back over her shoulder toward the camera, in a candlelit wedding reception in a historic hacienda courtyard, string lights and floral arrangements, warm evening light, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### NOV-07 Camille

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: nude mermaid gown in Calais lace, Calais lace over a nude base with a detachable train, cathedral-length train. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the Calais lace motifs over the nude lining on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, walking down the aisle mid-step, one hand lightly lifting the skirt, looking ahead with a soft smile, in an elegant outdoor wedding ceremony in a sunlit garden with white flowers and an aisle of candles, soft golden-hour light, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### NOV-08 Ondine

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: ivory princess gown in duchess satin, duchess satin with floral embroidery in silk thread and a bateau neckline, royal-length train, with a matching veil. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the silk-thread floral embroidery on the satin on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, turning gracefully with the skirt in motion, looking back over her shoulder toward the camera, in a candlelit wedding reception in a historic hacienda courtyard, string lights and floral arrangements, warm evening light, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

### Quinceañeras

#### XV-01 Rosalie

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: powder pink ball gown in tulle and beading, spectacular volume and floral embroidery in crystals, very full skirt with 4 crinoline layers. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the crystal floral embroidery on the bodice on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, mid-twirl on the dance floor, the skirt flaring out in a full circle, arms gently open, in a grand ballroom party with crystal chandeliers, a dance floor and soft bokeh lights, festive but elegant, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### XV-02 Estela

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: deep night blue ball gown in glitter tulle, sparkling tulle that imitates a starry sky and a boned corset, very full skirt with 5 crinoline layers. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the glittering tulle and the boned corset seams on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, descending the staircase, one hand on the banister, looking down toward the camera, in a grand staircase entrance at an evening celebration, warm spotlights and floral decorations, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### XV-03 Esmeralda

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: emerald green princess gown in satin, majestic volume with metallic embroidery on satin, medium-volume skirt with 3 crinoline layers. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the metallic embroidery on the satin on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, mid-twirl on the dance floor, the skirt flaring out in a full circle, arms gently open, in a grand ballroom party with crystal chandeliers, a dance floor and soft bokeh lights, festive but elegant, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### XV-04 Mirabel

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: lilac princess gown in embroidered organza, embroidered organza with beaded butterflies and off-the-shoulder sleeves, medium-volume skirt with 3 crinoline layers. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of a beaded butterfly appliqué on the organza on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, descending the staircase, one hand on the banister, looking down toward the camera, in a grand staircase entrance at an evening celebration, warm spotlights and floral decorations, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### XV-05 Luna

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: silver ball gown in silver tulle, silver ombré with beading on the bodice and a short train, very full skirt with 5 crinoline layers. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the beaded bodice and the silver ombré on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, mid-twirl on the dance floor, the skirt flaring out in a full circle, arms gently open, in a grand ballroom party with crystal chandeliers, a dance floor and soft bokeh lights, festive but elegant, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### XV-06 Bianca

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: pearl white princess gown in satin and lace, lace appliqué over pearl satin with a sweetheart neckline, medium-volume skirt with 2 crinoline layers. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the lace appliqué over the pearl satin at the sweetheart neckline on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, descending the staircase, one hand on the banister, looking down toward the camera, in a grand staircase entrance at an evening celebration, warm spotlights and floral decorations, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### XV-07 Aurora

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: rose quartz pink modern princess gown in iridescent organza, off-the-shoulder, iridescent organza and pearl details, medium-volume skirt with 2 crinoline layers. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the pearl details on the iridescent organza on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, mid-twirl on the dance floor, the skirt flaring out in a full circle, arms gently open, in a grand ballroom party with crystal chandeliers, a dance floor and soft bokeh lights, festive but elegant, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### XV-08 Fleur

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: pale pink ball gown in floral tulle, tulle flowers cascading from the waist to the hem, very full skirt with 4 crinoline layers. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the cascade of tulle flowers on the skirt on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, descending the staircase, one hand on the banister, looking down toward the camera, in a grand staircase entrance at an evening celebration, warm spotlights and floral decorations, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### XV-09 Coralie (pendiente)

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: coral princess gown in structured silk mikado, structured mikado with a bow at the back and hidden pockets, medium-volume skirt with 3 crinoline layers. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the structured bow at the back on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, mid-twirl on the dance floor, the skirt flaring out in a full circle, arms gently open, in a grand ballroom party with crystal chandeliers, a dance floor and soft bokeh lights, festive but elegant, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### XV-10 Paloma (pendiente)

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: blush ivory ball gown in tulle and pearls, hand-sewn pearl bodice and a twelve-layer tulle skirt, very full skirt with 5 crinoline layers. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the hand-sewn pearls on the bodice on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, descending the staircase, one hand on the banister, looking down toward the camera, in a grand staircase entrance at an evening celebration, warm spotlights and floral decorations, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### XV-11 Azalea (pendiente)

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: fuchsia princess gown in organza, vibrant organza with detachable puff sleeves, light, airy skirt with 2 crinoline layers. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the detachable organza puff sleeve on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, mid-twirl on the dance floor, the skirt flaring out in a full circle, arms gently open, in a grand ballroom party with crystal chandeliers, a dance floor and soft bokeh lights, festive but elegant, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### XV-12 Ximena (pendiente)

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: rosy champagne ball gown in embroidered satin, gold embroidery on champagne satin with a royal train, very full skirt with 5 crinoline layers. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the gold embroidery on the champagne satin on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, descending the staircase, one hand on the banister, looking down toward the camera, in a grand staircase entrance at an evening celebration, warm spotlights and floral decorations, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

### Alta costura

#### GAL-01 Noir Étoile (pendiente)

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: black column gown in silk crepe, draped column with an open back and an impeccable fall, floor length, halter neckline. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the draping at the open back on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, walking toward the camera at the end of the runway, confident stride, one leg forward, in a haute couture runway show, minimalist set, dramatic spotlight, blurred audience in the background, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### GAL-02 Ophélie (pendiente)

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: midnight blue mermaid gown in silk velvet, silk velvet with a side slit and structured shoulders, floor length, strapless neckline. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the structured velvet shoulder on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, posing on the red carpet with one hand on the hip, body angled three-quarters, chin slightly raised, in a red carpet gala entrance at night, photographers' flashes softly blurred in the background, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### GAL-03 Vesper (pendiente)

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: silver bias-cut slip dress in liquid satin, bias-cut liquid satin with crystal straps, midi length, V-neckline. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the crystal straps on the liquid satin on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, walking toward the camera at the end of the runway, confident stride, one leg forward, in a haute couture runway show, minimalist set, dramatic spotlight, blurred audience in the background, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### GAL-04 Nocturne (pendiente)

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: black fading to gold column gown in hand-embroidered sequins, hand-embroidered sequins in an ombré from black to gold, floor length, bateau neckline. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the sequin ombré from black to gold on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, posing on the red carpet with one hand on the hip, body angled three-quarters, chin slightly raised, in a red carpet gala entrance at night, photographers' flashes softly blurred in the background, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### GAL-05 Valentina (pendiente)

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: carmine red A-line gown in feathers and tulle, one-of-a-kind piece with three-dimensional appliqués and ombré tulle, floor length, sweetheart neckline. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the three-dimensional appliqués over the ombré tulle on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, walking toward the camera at the end of the runway, confident stride, one leg forward, in a haute couture runway show, minimalist set, dramatic spotlight, blurred audience in the background, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### GAL-06 Séraphine (pendiente)

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: ruby red mermaid gown in hand-embroidered beading, red-carpet gown hand-embroidered with more than 20,000 crystals, floor length, asymmetric one-shoulder neckline. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the dense hand-embroidered crystals on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, posing on the red carpet with one hand on the hip, body angled three-quarters, chin slightly raised, in a red carpet gala entrance at night, photographers' flashes softly blurred in the background, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### GAL-07 Carmen (pendiente)

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: red column gown in crepe, cool wool crepe with an integrated cape and a V-back, floor length, high neckline. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the integrated cape falling from the V-back on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, walking toward the camera at the end of the runway, confident stride, one leg forward, in a haute couture runway show, minimalist set, dramatic spotlight, blurred audience in the background, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

#### GAL-08 Inès (pendiente)

```
Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. All six images show the exact same gown and the exact same model, with consistent color, fabric and details. The gown: burgundy cocktail gown in taffeta, taffeta with volume at the hips and a sculptural bow, cocktail length (knee), strapless neckline. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: image 1 front view; image 2 back view showing the full back and train; image 3 three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away); image 4 left side profile, facing the left side of the frame. Image 5: extreme close-up macro detail of the sculptural taffeta bow at the hip on a white background, fabric texture and hand craftsmanship visible. Image 6: full body, posing on the red carpet with one hand on the hip, body angled three-quarters, chin slightly raised, in a red carpet gala entrance at night, photographers' flashes softly blurred in the background, a dynamic, natural pose different from the studio images, with cinematic editorial light. High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people.
```

## Un prompt por vista

Las mismas imágenes, una por prompt, para cuando se necesite más control.

## Novias

### NOV-01 Céleste

Colección Lumière, Primavera 2027. Corpiño de encaje con transparencias y falda de tul de seda en capas etéreas.

**Estudio, fondo blanco**

- `frontal`
  ```
  ivory princess gown in Chantilly lace, lace bodice with sheer illusion panels and a layered silk tulle skirt, chapel-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  ivory princess gown in Chantilly lace, lace bodice with sheer illusion panels and a layered silk tulle skirt, chapel-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  ivory princess gown in Chantilly lace, lace bodice with sheer illusion panels and a layered silk tulle skirt, chapel-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  ivory princess gown in Chantilly lace, lace bodice with sheer illusion panels and a layered silk tulle skirt, chapel-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the lace bodice where the Chantilly lace meets the sheer illusion panel on a ivory Chantilly lace gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  ivory princess gown in Chantilly lace, lace bodice with sheer illusion panels and a layered silk tulle skirt, chapel-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, walking down the aisle mid-step, one hand lightly lifting the skirt, looking ahead with a soft smile, in an elegant outdoor wedding ceremony in a sunlit garden with white flowers and an aisle of candles, soft golden-hour light, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### NOV-02 Blanche

Colección Lumière, Primavera 2027. Líneas puras, espalda baja y un lazo escultórico como único adorno.

**Estudio, fondo blanco**

- `frontal`
  ```
  optic white column gown in silk crepe, pure clean lines, low open back and a single sculptural bow as the only ornament, sweep train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  optic white column gown in silk crepe, pure clean lines, low open back and a single sculptural bow as the only ornament, sweep train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  optic white column gown in silk crepe, pure clean lines, low open back and a single sculptural bow as the only ornament, sweep train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  optic white column gown in silk crepe, pure clean lines, low open back and a single sculptural bow as the only ornament, sweep train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the sculptural bow at the low back on a optic white silk crepe gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  optic white column gown in silk crepe, pure clean lines, low open back and a single sculptural bow as the only ornament, sweep train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, turning gracefully with the skirt in motion, looking back over her shoulder toward the camera, in a candlelit wedding reception in a historic hacienda courtyard, string lights and floral arrangements, warm evening light, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### NOV-03 Élodie

Colección Lumière, Primavera 2027. Tul plisado a mano con escote corazón y tirantes de perla.

**Estudio, fondo blanco**

- `frontal`
  ```
  champagne A-line gown in silk tulle, hand-pleated tulle, sweetheart neckline and pearl straps, chapel-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  champagne A-line gown in silk tulle, hand-pleated tulle, sweetheart neckline and pearl straps, chapel-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  champagne A-line gown in silk tulle, hand-pleated tulle, sweetheart neckline and pearl straps, chapel-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  champagne A-line gown in silk tulle, hand-pleated tulle, sweetheart neckline and pearl straps, chapel-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the pearl straps and the hand-pleated tulle at the neckline on a champagne silk tulle gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  champagne A-line gown in silk tulle, hand-pleated tulle, sweetheart neckline and pearl straps, chapel-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, walking down the aisle mid-step, one hand lightly lifting the skirt, looking ahead with a soft smile, in an elegant outdoor wedding ceremony in a sunlit garden with white flowers and an aisle of candles, soft golden-hour light, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### NOV-04 Solène

Colección Lumière, Primavera 2027. Organza ligera con flores tridimensionales cosidas una a una.

**Estudio, fondo blanco**

- `frontal`
  ```
  ivory A-line gown in organza, light organza with three-dimensional flowers sewn one by one, cathedral-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  ivory A-line gown in organza, light organza with three-dimensional flowers sewn one by one, cathedral-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  ivory A-line gown in organza, light organza with three-dimensional flowers sewn one by one, cathedral-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  ivory A-line gown in organza, light organza with three-dimensional flowers sewn one by one, cathedral-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the hand-sewn three-dimensional organza flowers on a ivory organza gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  ivory A-line gown in organza, light organza with three-dimensional flowers sewn one by one, cathedral-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, turning gracefully with the skirt in motion, looking back over her shoulder toward the camera, in a candlelit wedding reception in a historic hacienda courtyard, string lights and floral arrangements, warm evening light, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### NOV-05 Isadora

Colección Jardin Secret, Otoño 2026. Líneas esculturales que abrazan la figura y una cola catedral.

**Estudio, fondo blanco**

- `frontal`
  ```
  off-white mermaid gown in structured silk mikado, sculptural lines that hug the figure and a cathedral train, cathedral-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  off-white mermaid gown in structured silk mikado, sculptural lines that hug the figure and a cathedral train, cathedral-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  off-white mermaid gown in structured silk mikado, sculptural lines that hug the figure and a cathedral train, cathedral-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  off-white mermaid gown in structured silk mikado, sculptural lines that hug the figure and a cathedral train, cathedral-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the seams of the sculptural bodice and the start of the train on a off-white structured silk mikado gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  off-white mermaid gown in structured silk mikado, sculptural lines that hug the figure and a cathedral train, cathedral-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, walking down the aisle mid-step, one hand lightly lifting the skirt, looking ahead with a soft smile, in an elegant outdoor wedding ceremony in a sunlit garden with white flowers and an aisle of candles, soft golden-hour light, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### NOV-06 Margaux

Colección Jardin Secret, Otoño 2026. Manga larga de encaje, escote ilusión y botones forrados en la espalda.

**Estudio, fondo blanco**

- `frontal`
  ```
  ivory classic fit-and-flare gown in silk and lace, long lace sleeves, illusion neckline and covered buttons down the back, chapel-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  ivory classic fit-and-flare gown in silk and lace, long lace sleeves, illusion neckline and covered buttons down the back, chapel-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  ivory classic fit-and-flare gown in silk and lace, long lace sleeves, illusion neckline and covered buttons down the back, chapel-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  ivory classic fit-and-flare gown in silk and lace, long lace sleeves, illusion neckline and covered buttons down the back, chapel-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the row of fabric-covered buttons along the back on a ivory silk and lace gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  ivory classic fit-and-flare gown in silk and lace, long lace sleeves, illusion neckline and covered buttons down the back, chapel-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, turning gracefully with the skirt in motion, looking back over her shoulder toward the camera, in a candlelit wedding reception in a historic hacienda courtyard, string lights and floral arrangements, warm evening light, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### NOV-07 Camille

Colección Jardin Secret, Otoño 2026. Encaje de Calais sobre fondo nude con cola desmontable.

**Estudio, fondo blanco**

- `frontal`
  ```
  nude mermaid gown in Calais lace, Calais lace over a nude base with a detachable train, cathedral-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  nude mermaid gown in Calais lace, Calais lace over a nude base with a detachable train, cathedral-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  nude mermaid gown in Calais lace, Calais lace over a nude base with a detachable train, cathedral-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  nude mermaid gown in Calais lace, Calais lace over a nude base with a detachable train, cathedral-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the Calais lace motifs over the nude lining on a nude Calais lace gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  nude mermaid gown in Calais lace, Calais lace over a nude base with a detachable train, cathedral-length train, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, walking down the aisle mid-step, one hand lightly lifting the skirt, looking ahead with a soft smile, in an elegant outdoor wedding ceremony in a sunlit garden with white flowers and an aisle of candles, soft golden-hour light, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### NOV-08 Ondine

Colección Jardin Secret, Otoño 2026. Satén duquesa con bordado floral en hilo de seda y escote barco.

**Estudio, fondo blanco**

- `frontal`
  ```
  ivory princess gown in duchess satin, duchess satin with floral embroidery in silk thread and a bateau neckline, royal-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  ivory princess gown in duchess satin, duchess satin with floral embroidery in silk thread and a bateau neckline, royal-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  ivory princess gown in duchess satin, duchess satin with floral embroidery in silk thread and a bateau neckline, royal-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  ivory princess gown in duchess satin, duchess satin with floral embroidery in silk thread and a bateau neckline, royal-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the silk-thread floral embroidery on the satin on a ivory duchess satin gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  ivory princess gown in duchess satin, duchess satin with floral embroidery in silk thread and a bateau neckline, royal-length train, with a matching veil, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, turning gracefully with the skirt in motion, looking back over her shoulder toward the camera, in a candlelit wedding reception in a historic hacienda courtyard, string lights and floral arrangements, warm evening light, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

## Quinceañeras

### XV-01 Rosalie

Colección Quinze Étoiles, Primavera 2027. Volumen espectacular y bordados florales en cristal.

**Estudio, fondo blanco**

- `frontal`
  ```
  powder pink ball gown in tulle and beading, spectacular volume and floral embroidery in crystals, very full skirt with 4 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  powder pink ball gown in tulle and beading, spectacular volume and floral embroidery in crystals, very full skirt with 4 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  powder pink ball gown in tulle and beading, spectacular volume and floral embroidery in crystals, very full skirt with 4 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  powder pink ball gown in tulle and beading, spectacular volume and floral embroidery in crystals, very full skirt with 4 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the crystal floral embroidery on the bodice on a powder pink tulle and beading gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  powder pink ball gown in tulle and beading, spectacular volume and floral embroidery in crystals, very full skirt with 4 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, mid-twirl on the dance floor, the skirt flaring out in a full circle, arms gently open, in a grand ballroom party with crystal chandeliers, a dance floor and soft bokeh lights, festive but elegant, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### XV-02 Estela

Colección Quinze Étoiles, Primavera 2027. Tul con destellos que imita un cielo estrellado y corsé con ballenas.

**Estudio, fondo blanco**

- `frontal`
  ```
  deep night blue ball gown in glitter tulle, sparkling tulle that imitates a starry sky and a boned corset, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  deep night blue ball gown in glitter tulle, sparkling tulle that imitates a starry sky and a boned corset, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  deep night blue ball gown in glitter tulle, sparkling tulle that imitates a starry sky and a boned corset, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  deep night blue ball gown in glitter tulle, sparkling tulle that imitates a starry sky and a boned corset, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the glittering tulle and the boned corset seams on a deep night blue glitter tulle gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  deep night blue ball gown in glitter tulle, sparkling tulle that imitates a starry sky and a boned corset, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, descending the staircase, one hand on the banister, looking down toward the camera, in a grand staircase entrance at an evening celebration, warm spotlights and floral decorations, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### XV-03 Esmeralda

Colección Quinze Étoiles, Primavera 2027. Volumen majestuoso con bordado metálico sobre satín.

**Estudio, fondo blanco**

- `frontal`
  ```
  emerald green princess gown in satin, majestic volume with metallic embroidery on satin, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  emerald green princess gown in satin, majestic volume with metallic embroidery on satin, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  emerald green princess gown in satin, majestic volume with metallic embroidery on satin, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  emerald green princess gown in satin, majestic volume with metallic embroidery on satin, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the metallic embroidery on the satin on a emerald green satin gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  emerald green princess gown in satin, majestic volume with metallic embroidery on satin, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, mid-twirl on the dance floor, the skirt flaring out in a full circle, arms gently open, in a grand ballroom party with crystal chandeliers, a dance floor and soft bokeh lights, festive but elegant, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### XV-04 Mirabel

Colección Quinze Étoiles, Primavera 2027. Organza bordada con mariposas de pedrería y mangas caídas.

**Estudio, fondo blanco**

- `frontal`
  ```
  lilac princess gown in embroidered organza, embroidered organza with beaded butterflies and off-the-shoulder sleeves, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  lilac princess gown in embroidered organza, embroidered organza with beaded butterflies and off-the-shoulder sleeves, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  lilac princess gown in embroidered organza, embroidered organza with beaded butterflies and off-the-shoulder sleeves, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  lilac princess gown in embroidered organza, embroidered organza with beaded butterflies and off-the-shoulder sleeves, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of a beaded butterfly appliqué on the organza on a lilac embroidered organza gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  lilac princess gown in embroidered organza, embroidered organza with beaded butterflies and off-the-shoulder sleeves, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, descending the staircase, one hand on the banister, looking down toward the camera, in a grand staircase entrance at an evening celebration, warm spotlights and floral decorations, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### XV-05 Luna

Colección Quinze Étoiles, Primavera 2027. Degradado plateado con pedrería en el corpiño y cola corta.

**Estudio, fondo blanco**

- `frontal`
  ```
  silver ball gown in silver tulle, silver ombré with beading on the bodice and a short train, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  silver ball gown in silver tulle, silver ombré with beading on the bodice and a short train, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  silver ball gown in silver tulle, silver ombré with beading on the bodice and a short train, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  silver ball gown in silver tulle, silver ombré with beading on the bodice and a short train, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the beaded bodice and the silver ombré on a silver silver tulle gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  silver ball gown in silver tulle, silver ombré with beading on the bodice and a short train, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, mid-twirl on the dance floor, the skirt flaring out in a full circle, arms gently open, in a grand ballroom party with crystal chandeliers, a dance floor and soft bokeh lights, festive but elegant, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### XV-06 Bianca

Colección Quinze Étoiles, Primavera 2027. Encaje aplicado sobre satín perla con escote corazón.

**Estudio, fondo blanco**

- `frontal`
  ```
  pearl white princess gown in satin and lace, lace appliqué over pearl satin with a sweetheart neckline, medium-volume skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  pearl white princess gown in satin and lace, lace appliqué over pearl satin with a sweetheart neckline, medium-volume skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  pearl white princess gown in satin and lace, lace appliqué over pearl satin with a sweetheart neckline, medium-volume skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  pearl white princess gown in satin and lace, lace appliqué over pearl satin with a sweetheart neckline, medium-volume skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the lace appliqué over the pearl satin at the sweetheart neckline on a pearl white satin and lace gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  pearl white princess gown in satin and lace, lace appliqué over pearl satin with a sweetheart neckline, medium-volume skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, descending the staircase, one hand on the banister, looking down toward the camera, in a grand staircase entrance at an evening celebration, warm spotlights and floral decorations, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### XV-07 Aurora

Colección Rose Poudrée, Otoño 2026. Hombros descubiertos, organza iridiscente y detalles de perlas.

**Estudio, fondo blanco**

- `frontal`
  ```
  rose quartz pink modern princess gown in iridescent organza, off-the-shoulder, iridescent organza and pearl details, medium-volume skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  rose quartz pink modern princess gown in iridescent organza, off-the-shoulder, iridescent organza and pearl details, medium-volume skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  rose quartz pink modern princess gown in iridescent organza, off-the-shoulder, iridescent organza and pearl details, medium-volume skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  rose quartz pink modern princess gown in iridescent organza, off-the-shoulder, iridescent organza and pearl details, medium-volume skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the pearl details on the iridescent organza on a rose quartz pink iridescent organza gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  rose quartz pink modern princess gown in iridescent organza, off-the-shoulder, iridescent organza and pearl details, medium-volume skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, mid-twirl on the dance floor, the skirt flaring out in a full circle, arms gently open, in a grand ballroom party with crystal chandeliers, a dance floor and soft bokeh lights, festive but elegant, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### XV-08 Fleur

Colección Rose Poudrée, Otoño 2026. Flores de tul en cascada desde la cintura hasta el bajo.

**Estudio, fondo blanco**

- `frontal`
  ```
  pale pink ball gown in floral tulle, tulle flowers cascading from the waist to the hem, very full skirt with 4 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  pale pink ball gown in floral tulle, tulle flowers cascading from the waist to the hem, very full skirt with 4 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  pale pink ball gown in floral tulle, tulle flowers cascading from the waist to the hem, very full skirt with 4 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  pale pink ball gown in floral tulle, tulle flowers cascading from the waist to the hem, very full skirt with 4 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the cascade of tulle flowers on the skirt on a pale pink floral tulle gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  pale pink ball gown in floral tulle, tulle flowers cascading from the waist to the hem, very full skirt with 4 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, descending the staircase, one hand on the banister, looking down toward the camera, in a grand staircase entrance at an evening celebration, warm spotlights and floral decorations, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### XV-09 Coralie (pendiente)

Colección Rose Poudrée, Otoño 2026. Mikado estructurado con lazo en la espalda y bolsillos ocultos.

**Estudio, fondo blanco**

- `frontal`
  ```
  coral princess gown in structured silk mikado, structured mikado with a bow at the back and hidden pockets, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  coral princess gown in structured silk mikado, structured mikado with a bow at the back and hidden pockets, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  coral princess gown in structured silk mikado, structured mikado with a bow at the back and hidden pockets, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  coral princess gown in structured silk mikado, structured mikado with a bow at the back and hidden pockets, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the structured bow at the back on a coral structured silk mikado gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  coral princess gown in structured silk mikado, structured mikado with a bow at the back and hidden pockets, medium-volume skirt with 3 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, mid-twirl on the dance floor, the skirt flaring out in a full circle, arms gently open, in a grand ballroom party with crystal chandeliers, a dance floor and soft bokeh lights, festive but elegant, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### XV-10 Paloma (pendiente)

Colección Rose Poudrée, Otoño 2026. Corpiño de perlas cosidas a mano y falda de tul en doce capas.

**Estudio, fondo blanco**

- `frontal`
  ```
  blush ivory ball gown in tulle and pearls, hand-sewn pearl bodice and a twelve-layer tulle skirt, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  blush ivory ball gown in tulle and pearls, hand-sewn pearl bodice and a twelve-layer tulle skirt, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  blush ivory ball gown in tulle and pearls, hand-sewn pearl bodice and a twelve-layer tulle skirt, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  blush ivory ball gown in tulle and pearls, hand-sewn pearl bodice and a twelve-layer tulle skirt, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the hand-sewn pearls on the bodice on a blush ivory tulle and pearls gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  blush ivory ball gown in tulle and pearls, hand-sewn pearl bodice and a twelve-layer tulle skirt, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, descending the staircase, one hand on the banister, looking down toward the camera, in a grand staircase entrance at an evening celebration, warm spotlights and floral decorations, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### XV-11 Azalea (pendiente)

Colección Rose Poudrée, Otoño 2026. Organza vibrante con mangas abullonadas desmontables.

**Estudio, fondo blanco**

- `frontal`
  ```
  fuchsia princess gown in organza, vibrant organza with detachable puff sleeves, light, airy skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  fuchsia princess gown in organza, vibrant organza with detachable puff sleeves, light, airy skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  fuchsia princess gown in organza, vibrant organza with detachable puff sleeves, light, airy skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  fuchsia princess gown in organza, vibrant organza with detachable puff sleeves, light, airy skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the detachable organza puff sleeve on a fuchsia organza gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  fuchsia princess gown in organza, vibrant organza with detachable puff sleeves, light, airy skirt with 2 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, mid-twirl on the dance floor, the skirt flaring out in a full circle, arms gently open, in a grand ballroom party with crystal chandeliers, a dance floor and soft bokeh lights, festive but elegant, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### XV-12 Ximena (pendiente)

Colección Rose Poudrée, Otoño 2026. Bordado dorado sobre satín champagne con cola real.

**Estudio, fondo blanco**

- `frontal`
  ```
  rosy champagne ball gown in embroidered satin, gold embroidery on champagne satin with a royal train, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  rosy champagne ball gown in embroidered satin, gold embroidery on champagne satin with a royal train, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  rosy champagne ball gown in embroidered satin, gold embroidery on champagne satin with a royal train, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  rosy champagne ball gown in embroidered satin, gold embroidery on champagne satin with a royal train, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the gold embroidery on the champagne satin on a rosy champagne embroidered satin gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  rosy champagne ball gown in embroidered satin, gold embroidery on champagne satin with a royal train, very full skirt with 5 crinoline layers, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, descending the staircase, one hand on the banister, looking down toward the camera, in a grand staircase entrance at an evening celebration, warm spotlights and floral decorations, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

## Alta costura

### GAL-01 Noir Étoile (pendiente)

Colección Nuit de Velours, Invierno 2026. Columna drapeada con espalda descubierta y caída impecable.

**Estudio, fondo blanco**

- `frontal`
  ```
  black column gown in silk crepe, draped column with an open back and an impeccable fall, floor length, halter neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  black column gown in silk crepe, draped column with an open back and an impeccable fall, floor length, halter neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  black column gown in silk crepe, draped column with an open back and an impeccable fall, floor length, halter neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  black column gown in silk crepe, draped column with an open back and an impeccable fall, floor length, halter neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the draping at the open back on a black silk crepe gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  black column gown in silk crepe, draped column with an open back and an impeccable fall, floor length, halter neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, walking toward the camera at the end of the runway, confident stride, one leg forward, in a haute couture runway show, minimalist set, dramatic spotlight, blurred audience in the background, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### GAL-02 Ophélie (pendiente)

Colección Nuit de Velours, Invierno 2026. Terciopelo de seda con abertura lateral y hombros estructurados.

**Estudio, fondo blanco**

- `frontal`
  ```
  midnight blue mermaid gown in silk velvet, silk velvet with a side slit and structured shoulders, floor length, strapless neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  midnight blue mermaid gown in silk velvet, silk velvet with a side slit and structured shoulders, floor length, strapless neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  midnight blue mermaid gown in silk velvet, silk velvet with a side slit and structured shoulders, floor length, strapless neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  midnight blue mermaid gown in silk velvet, silk velvet with a side slit and structured shoulders, floor length, strapless neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the structured velvet shoulder on a midnight blue silk velvet gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  midnight blue mermaid gown in silk velvet, silk velvet with a side slit and structured shoulders, floor length, strapless neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, posing on the red carpet with one hand on the hip, body angled three-quarters, chin slightly raised, in a red carpet gala entrance at night, photographers' flashes softly blurred in the background, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### GAL-03 Vesper (pendiente)

Colección Nuit de Velours, Invierno 2026. Satén líquido al bies con tirantes de cristal.

**Estudio, fondo blanco**

- `frontal`
  ```
  silver bias-cut slip dress in liquid satin, bias-cut liquid satin with crystal straps, midi length, V-neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  silver bias-cut slip dress in liquid satin, bias-cut liquid satin with crystal straps, midi length, V-neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  silver bias-cut slip dress in liquid satin, bias-cut liquid satin with crystal straps, midi length, V-neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  silver bias-cut slip dress in liquid satin, bias-cut liquid satin with crystal straps, midi length, V-neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the crystal straps on the liquid satin on a silver liquid satin gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  silver bias-cut slip dress in liquid satin, bias-cut liquid satin with crystal straps, midi length, V-neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, walking toward the camera at the end of the runway, confident stride, one leg forward, in a haute couture runway show, minimalist set, dramatic spotlight, blurred audience in the background, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### GAL-04 Nocturne (pendiente)

Colección Nuit de Velours, Invierno 2026. Lentejuela bordada a mano en degradado de negro a oro.

**Estudio, fondo blanco**

- `frontal`
  ```
  black fading to gold column gown in hand-embroidered sequins, hand-embroidered sequins in an ombré from black to gold, floor length, bateau neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  black fading to gold column gown in hand-embroidered sequins, hand-embroidered sequins in an ombré from black to gold, floor length, bateau neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  black fading to gold column gown in hand-embroidered sequins, hand-embroidered sequins in an ombré from black to gold, floor length, bateau neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  black fading to gold column gown in hand-embroidered sequins, hand-embroidered sequins in an ombré from black to gold, floor length, bateau neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the sequin ombré from black to gold on a black fading to gold hand-embroidered sequins gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  black fading to gold column gown in hand-embroidered sequins, hand-embroidered sequins in an ombré from black to gold, floor length, bateau neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, posing on the red carpet with one hand on the hip, body angled three-quarters, chin slightly raised, in a red carpet gala entrance at night, photographers' flashes softly blurred in the background, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### GAL-05 Valentina (pendiente)

Colección Rouge Atelier, Primavera 2027. Pieza única con aplicaciones tridimensionales y tul degradado.

**Estudio, fondo blanco**

- `frontal`
  ```
  carmine red A-line gown in feathers and tulle, one-of-a-kind piece with three-dimensional appliqués and ombré tulle, floor length, sweetheart neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  carmine red A-line gown in feathers and tulle, one-of-a-kind piece with three-dimensional appliqués and ombré tulle, floor length, sweetheart neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  carmine red A-line gown in feathers and tulle, one-of-a-kind piece with three-dimensional appliqués and ombré tulle, floor length, sweetheart neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  carmine red A-line gown in feathers and tulle, one-of-a-kind piece with three-dimensional appliqués and ombré tulle, floor length, sweetheart neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the three-dimensional appliqués over the ombré tulle on a carmine red feathers and tulle gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  carmine red A-line gown in feathers and tulle, one-of-a-kind piece with three-dimensional appliqués and ombré tulle, floor length, sweetheart neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, walking toward the camera at the end of the runway, confident stride, one leg forward, in a haute couture runway show, minimalist set, dramatic spotlight, blurred audience in the background, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### GAL-06 Séraphine (pendiente)

Colección Rouge Atelier, Primavera 2027. Vestido de alfombra roja bordado a mano con más de 20 000 cristales.

**Estudio, fondo blanco**

- `frontal`
  ```
  ruby red mermaid gown in hand-embroidered beading, red-carpet gown hand-embroidered with more than 20,000 crystals, floor length, asymmetric one-shoulder neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  ruby red mermaid gown in hand-embroidered beading, red-carpet gown hand-embroidered with more than 20,000 crystals, floor length, asymmetric one-shoulder neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  ruby red mermaid gown in hand-embroidered beading, red-carpet gown hand-embroidered with more than 20,000 crystals, floor length, asymmetric one-shoulder neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  ruby red mermaid gown in hand-embroidered beading, red-carpet gown hand-embroidered with more than 20,000 crystals, floor length, asymmetric one-shoulder neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the dense hand-embroidered crystals on a ruby red hand-embroidered beading gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  ruby red mermaid gown in hand-embroidered beading, red-carpet gown hand-embroidered with more than 20,000 crystals, floor length, asymmetric one-shoulder neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, posing on the red carpet with one hand on the hip, body angled three-quarters, chin slightly raised, in a red carpet gala entrance at night, photographers' flashes softly blurred in the background, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### GAL-07 Carmen (pendiente)

Colección Rouge Atelier, Primavera 2027. Crepé de lana fría con capa integrada y espalda en V.

**Estudio, fondo blanco**

- `frontal`
  ```
  red column gown in crepe, cool wool crepe with an integrated cape and a V-back, floor length, high neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  red column gown in crepe, cool wool crepe with an integrated cape and a V-back, floor length, high neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  red column gown in crepe, cool wool crepe with an integrated cape and a V-back, floor length, high neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  red column gown in crepe, cool wool crepe with an integrated cape and a V-back, floor length, high neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the integrated cape falling from the V-back on a red crepe gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  red column gown in crepe, cool wool crepe with an integrated cape and a V-back, floor length, high neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, walking toward the camera at the end of the runway, confident stride, one leg forward, in a haute couture runway show, minimalist set, dramatic spotlight, blurred audience in the background, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

### GAL-08 Inès (pendiente)

Colección Rouge Atelier, Primavera 2027. Tafetán con volumen en la cadera y lazo escultórico.

**Estudio, fondo blanco**

- `frontal`
  ```
  burgundy cocktail gown in taffeta, taffeta with volume at the hips and a sculptural bow, cocktail length (knee), strapless neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, front view, facing the camera, arms relaxed, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `espalda`
  ```
  burgundy cocktail gown in taffeta, taffeta with volume at the hips and a sculptural bow, cocktail length (knee), strapless neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, back view, facing away from the camera, showing the full back of the gown and the train, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `3-4-der`
  ```
  burgundy cocktail gown in taffeta, taffeta with volume at the hips and a sculptural bow, cocktail length (knee), strapless neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away), pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `perfil-izq`
  ```
  burgundy cocktail gown in taffeta, taffeta with volume at the hips and a sculptural bow, cocktail length (knee), strapless neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, left side profile view (90°), facing the left side of the frame, standing straight, pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```
- `detalle`
  ```
  Extreme close-up macro detail of the sculptural taffeta bow at the hip on a burgundy taffeta gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

**Escenario**

- `escena-1`
  ```
  burgundy cocktail gown in taffeta, taffeta with volume at the hips and a sculptural bow, cocktail length (knee), strapless neckline, worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression, full body, posing on the red carpet with one hand on the hip, body angled three-quarters, chin slightly raised, in a red carpet gala entrance at night, photographers' flashes softly blurred in the background, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. No text, no logos, no watermarks, no extra people.
  ```

## Variante con maniquí (opcional)

Si prefieres no mostrar modelos, cambia el bloque «Modelo» por éste:

```
displayed on an invisible ghost mannequin (no visible person), the gown keeps its natural shape and volume
```
