import json, sys
from pathlib import Path
raiz = Path(sys.argv[1]); datos = raiz / "data"
P = json.loads((datos/"prendas.json").read_text()); C = {c["id"]: c for c in json.loads((datos/"colecciones.json").read_text())}

MAT = {'Crepé':'crepe','Crepé de seda':'silk crepe','Encaje Chantilly':'Chantilly lace','Encaje de Calais':'Calais lace','Lentejuela bordada':'hand-embroidered sequins','Mikado':'structured silk mikado','Organza':'organza','Organza bordada':'embroidered organza','Organza iridiscente':'iridescent organza','Pedrería bordada':'hand-embroidered beading','Plumas y tul':'feathers and tulle','Satén duquesa':'duchess satin','Satén líquido':'liquid satin','Satín':'satin','Satín bordado':'embroidered satin','Satín y encaje':'satin and lace','Seda y encaje':'silk and lace','Tafetán':'taffeta','Terciopelo':'silk velvet','Tul brillante':'glitter tulle','Tul de seda':'silk tulle','Tul floral':'floral tulle','Tul plateado':'silver tulle','Tul y pedrería':'tulle and beading','Tul y perlas':'tulle and pearls'}
COL = {'Azul medianoche':'midnight blue','Azul noche':'deep night blue','Blanco perla':'pearl white','Blanco roto':'off-white','Blanco óptico':'optic white','Burdeos':'burgundy','Champagne':'champagne','Champagne rosado':'rosy champagne','Coral':'coral','Fucsia':'fuchsia','Lila':'lilac','Marfil':'ivory','Marfil rosado':'blush ivory','Negro':'black','Negro y oro':'black fading to gold','Nude':'nude','Plata':'silver','Rojo':'red','Rojo carmín':'carmine red','Rojo rubí':'ruby red','Rosa cuarzo':'rose quartz pink','Rosa empolvado':'powder pink','Rosa palo':'pale pink','Verde esmeralda':'emerald green'}
SIL = {'Ball gown':'ball gown','Clásico':'classic fit-and-flare','Columna':'column','Cóctel':'cocktail','Línea A':'A-line','Princesa':'princess','Princesa moderna':'modern princess','Sirena':'mermaid','Slip dress':'bias-cut slip dress'}
COLA = {'Capilla':'chapel-length train','Catedral':'cathedral-length train','Corte':'sweep train','Real':'royal-length train'}
VOL = {'Amplio':'very full skirt','Ligero':'light, airy skirt','Medio':'medium-volume skirt'}
LARGO = {'Cóctel':'cocktail length (knee)','Largo':'floor length','Midi':'midi length'}
ESC = {'Asimétrico':'asymmetric one-shoulder neckline','Barco':'bateau neckline','Corazón':'sweetheart neckline','Cuello alto':'high neckline','Halter':'halter neckline','Palabra de honor':'strapless neckline','Pico':'V-neckline'}
D = {
'NOV-01':("lace bodice with sheer illusion panels and a layered silk tulle skirt","the lace bodice where the Chantilly lace meets the sheer illusion panel"),
'NOV-02':("pure clean lines, low open back and a single sculptural bow as the only ornament","the sculptural bow at the low back"),
'NOV-03':("hand-pleated tulle, sweetheart neckline and pearl straps","the pearl straps and the hand-pleated tulle at the neckline"),
'NOV-04':("light organza with three-dimensional flowers sewn one by one","the hand-sewn three-dimensional organza flowers"),
'NOV-05':("sculptural lines that hug the figure and a cathedral train","the seams of the sculptural bodice and the start of the train"),
'NOV-06':("long lace sleeves, illusion neckline and covered buttons down the back","the row of fabric-covered buttons along the back"),
'NOV-07':("Calais lace over a nude base with a detachable train","the Calais lace motifs over the nude lining"),
'NOV-08':("duchess satin with floral embroidery in silk thread and a bateau neckline","the silk-thread floral embroidery on the satin"),
'XV-01':("spectacular volume and floral embroidery in crystals","the crystal floral embroidery on the bodice"),
'XV-02':("sparkling tulle that imitates a starry sky and a boned corset","the glittering tulle and the boned corset seams"),
'XV-03':("majestic volume with metallic embroidery on satin","the metallic embroidery on the satin"),
'XV-04':("embroidered organza with beaded butterflies and off-the-shoulder sleeves","a beaded butterfly appliqué on the organza"),
'XV-05':("silver ombré with beading on the bodice and a short train","the beaded bodice and the silver ombré"),
'XV-06':("lace appliqué over pearl satin with a sweetheart neckline","the lace appliqué over the pearl satin at the sweetheart neckline"),
'XV-07':("off-the-shoulder, iridescent organza and pearl details","the pearl details on the iridescent organza"),
'XV-08':("tulle flowers cascading from the waist to the hem","the cascade of tulle flowers on the skirt"),
'XV-09':("structured mikado with a bow at the back and hidden pockets","the structured bow at the back"),
'XV-10':("hand-sewn pearl bodice and a twelve-layer tulle skirt","the hand-sewn pearls on the bodice"),
'XV-11':("vibrant organza with detachable puff sleeves","the detachable organza puff sleeve"),
'XV-12':("gold embroidery on champagne satin with a royal train","the gold embroidery on the champagne satin"),
'GAL-01':("draped column with an open back and an impeccable fall","the draping at the open back"),
'GAL-02':("silk velvet with a side slit and structured shoulders","the structured velvet shoulder"),
'GAL-03':("bias-cut liquid satin with crystal straps","the crystal straps on the liquid satin"),
'GAL-04':("hand-embroidered sequins in an ombré from black to gold","the sequin ombré from black to gold"),
'GAL-05':("one-of-a-kind piece with three-dimensional appliqués and ombré tulle","the three-dimensional appliqués over the ombré tulle"),
'GAL-06':("red-carpet gown hand-embroidered with more than 20,000 crystals","the dense hand-embroidered crystals"),
'GAL-07':("cool wool crepe with an integrated cape and a V-back","the integrated cape falling from the V-back"),
'GAL-08':("taffeta with volume at the hips and a sculptural bow","the sculptural taffeta bow at the hip"),
}
DESC_COL = {'COL-NOV-LUM':'light lace, silk tulle and sheer details for daytime weddings','COL-NOV-JAR':'floral embroidery, romantic sleeves and trains that evoke a French garden','COL-XV-ETO':'princess volumes with beading that sparkles like a starry sky','COL-XV-ROS':'powder pinks, iridescent organza and pearl details','COL-GAL-NUI':'velvets, crepes and draped columns for gala nights','COL-GAL-ROU':'sculptural pieces in red, feathers and three-dimensional embroidery'}
POSE = {
 'ceremony':"walking down the aisle mid-step, one hand lightly lifting the skirt, looking ahead with a soft smile",
 'reception':"turning gracefully with the skirt in motion, looking back over her shoulder toward the camera",
 'ballroom':"mid-twirl on the dance floor, the skirt flaring out in a full circle, arms gently open",
 'entrance':"descending the staircase, one hand on the banister, looking down toward the camera",
 'runway':"walking toward the camera at the end of the runway, confident stride, one leg forward",
 'red-carpet':"posing on the red carpet with one hand on the hip, body angled three-quarters, chin slightly raised",
}
ESCENA = {
 'novias':[("ceremony","an elegant outdoor wedding ceremony in a sunlit garden with white flowers and an aisle of candles, soft golden-hour light"),
           ("reception","a candlelit wedding reception in a historic hacienda courtyard, string lights and floral arrangements, warm evening light")],
 'quinceaneras':[("ballroom","a grand ballroom party with crystal chandeliers, a dance floor and soft bokeh lights, festive but elegant"),
                 ("entrance","a grand staircase entrance at an evening celebration, warm spotlights and floral decorations")],
 'alta-costura':[("runway","a haute couture runway show, minimalist set, dramatic spotlight, blurred audience in the background"),
                 ("red-carpet","a red carpet gala entrance at night, photographers' flashes softly blurred in the background")],
}

def escena_de(p):
    hermanas = [x['codigo'] for x in P if x['division'] == p['division']]
    return ESCENA[p['division']][hermanas.index(p['codigo']) % 2]

SIN_FOTOS = ['XV-09','XV-10','XV-11','XV-12'] + [f'GAL-0{n}' for n in range(1, 9)]

def ficha(p):
    sil = SIL[p['silueta']]
    partes = [f"{COL[p['color']]} {sil}{'' if 'gown' in sil or 'dress' in sil else ' gown'} in {MAT[p['material']]}", D[p['codigo']][0]]
    if 'cola' in p: partes.append(COLA[p['cola']] + (", with a matching veil" if p.get('veloIncluido') else ""))
    if 'volumen' in p: partes.append(VOL[p['volumen']] + f" with {p['capasCrinolina']} crinoline layers")
    if 'largo' in p: partes.append(LARGO[p['largo']])
    if 'escote' in p: partes.append(ESC[p['escote']])
    return ", ".join(partes)

MODELO = "worn by the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression"
ESTUDIO = "pure seamless white studio background (#FFFFFF), soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible, high-end couture catalog photography, photorealistic, 4:5 vertical"
NO = "No text, no logos, no watermarks, no extra people."
VISTA_34 = "three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away)"
VISTAS = [
 ("frontal","front view, facing the camera, arms relaxed"),
 ("espalda","back view, facing away from the camera, showing the full back of the gown and the train"),
 ("3-4-der","three-quarter view: the model's body is rotated about 30 degrees so her right shoulder is closer to the camera and her left shoulder farther away, part of the left side and the back of the gown visible, her head and eyes turned straight to the camera, looking into the lens (do not turn the head away)"),
 ("perfil-izq","left side profile view (90°), facing the left side of the frame, standing straight"),
]
DIV = {'novias':'Novias','quinceaneras':'Quinceañeras','alta-costura':'Alta costura'}

o = []
w = o.append
w("# Prompts para las imágenes de Maison Aurélie\n")
w("Prompts en inglés, porque la mayoría de los generadores de imágenes responden mejor en ese idioma. Cada prenda sale de `data/prendas.json` (color, silueta, tejido, cola, volumen, largo, escote y descripción), así que las fotos coinciden con lo que dice la ficha.\n")
w("## Cómo usarlos\n")
w("- **Consistencia:** genera primero la vista de frente y úsala como imagen de referencia para las demás vistas de la misma prenda (en Midjourney con `--cref` / `--sref`; en otros, con «imagen de referencia»). Así se conserva el mismo vestido y la misma modelo.")
w("- **Formato:** todas en vertical 4:5 (1600×2000 px).")
w("- **Requisitos del PDF:** la modelo es siempre una mujer adulta (también en Quinceañeras: el vestido es el producto, no la persona); sin marcas, logotipos ni personas reales. Si una herramienta no garantiza la edad aparente adulta, usa la variante con maniquí que aparece al final.")
w("- **Nombres de archivo:** `frontal.jpg`, `espalda.jpg`, `3-4-der.jpg`, `perfil-izq.jpg`, `detalle.jpg` y `escena-1.jpg`, dentro de una carpeta con el código del vestido (`vestidos/GAL-01/frontal.jpg`). Las colecciones no necesitan portada aparte: el sitio usa las fotos de sus vestidos en las vitrinas.")
w(f"- **Pendientes:** todavía no tienen fotos {', '.join(SIN_FOTOS)}. Los demás ya las tienen; sus prompts quedan por si quieres repetir alguno.")
w("- **Pasarela:** la vista 3/4 derecha es la que se recorta sin fondo para el desfile, así que conviene que el vestido y la cola queden completos dentro de la foto.")
w("- **Licencia:** anota la herramienta y sus términos en README → Licencias cuando reemplaces las fotos de Unsplash.\n")
w("## Bloques que se repiten\n")
w("Cada prompt de estudio ya los incluye; aquí están por si quieres ajustarlos todos a la vez.\n")
w(f"- **Modelo:** {MODELO}.")
w(f"- **Estudio:** {ESTUDIO}.")
w(f"- **Cierre:** {NO}\n")

w("## Un solo prompt por prenda\n")
w("Cada prompt pide **seis imágenes separadas**, una por vista (no una cuadrícula ni un collage), del mismo vestido y la misma modelo: frontal, espalda, 3/4 derecho y perfil izquierdo en fondo blanco, el detalle y un escenario. Funciona en herramientas que generan varias imágenes por petición (ChatGPT, Gemini, Firefly). En las que generan una sola por vez, pide «siguiente imagen» o usa los prompts por vista de más abajo.\n")
for div in ['novias','quinceaneras','alta-costura']:
    w(f"### {DIV[div]}\n")
    for p in [x for x in P if x['division']==div]:
        f = ficha(p); n1, e1 = escena_de(p)
        pendiente = " (pendiente)" if p['codigo'] in SIN_FOTOS else ""
        w(f"#### {p['codigo']} {p['nombre']}{pendiente}\n")
        w("```\n" + (
          f"Generate 6 separate images, one image per view. Do not make a grid, collage, contact sheet or split screen: each image is a single full-frame photo. "
          f"All six images show the exact same gown and the exact same model, with consistent color, fabric and details. "
          f"The gown: {f}. The model: the same adult female fashion model (about 25 years old), natural makeup, hair in a low chignon, neutral expression. "
          f"Images 1 to 4 on a pure seamless white studio background, soft even studio lighting, subtle floor shadow, full body head to toe with the whole hem and train visible: "
          f"image 1 front view; image 2 back view showing the full back and train; image 3 {VISTA_34}; image 4 left side profile, facing the left side of the frame. "
          f"Image 5: extreme close-up macro detail of {D[p['codigo']][1]} on a white background, fabric texture and hand craftsmanship visible. "
          f"Image 6: full body, {POSE[n1]}, in {e1}, a dynamic, natural pose different from the studio images, with cinematic editorial light. "
          f"High-end couture catalog photography, photorealistic, each image vertical 4:5. No text, no labels, no numbers, no logos, no watermarks, no extra people."
        ) + "\n```\n")
w("## Un prompt por vista\n")
w("Las mismas imágenes, una por prompt, para cuando se necesite más control.\n")

for div in ['novias','quinceaneras','alta-costura']:
    w(f"## {DIV[div]}\n")
    for p in [x for x in P if x['division']==div]:
        c = C[p['coleccionId']]
        f = ficha(p)
        w(f"### {p['codigo']} {p['nombre']}{' (pendiente)' if p['codigo'] in SIN_FOTOS else ''}\n")
        w(f"Colección {c['nombre']}, {c['temporada']}. {p['descripcion']}\n")
        w("**Estudio, fondo blanco**\n")
        for nombre, vista in VISTAS:
            w(f"- `{nombre}`\n  ```\n  {f}, {MODELO}, {vista}, {ESTUDIO}. {NO}\n  ```")
        w(f"- `detalle`\n  ```\n  Extreme close-up macro detail of {D[p['codigo']][1]} on a {COL[p['color']]} {MAT[p['material']]} gown, fabric texture and hand craftsmanship clearly visible, shallow depth of field, soft studio light, pure white background, high-end couture detail photography, photorealistic, 4:5 vertical. {NO}\n  ```")
        w("\n**Escenario**\n")
        for nombre, escena in [escena_de(p)]:
            w(f"- `escena-1`\n  ```\n  {f}, {MODELO}, full body, {POSE[nombre]}, in {escena}, the gown is the clear focus and in sharp detail, editorial fashion photography, cinematic light, photorealistic, 4:5 vertical. {NO}\n  ```")
        w("")

w("## Variante con maniquí (opcional)\n")
w("Si prefieres no mostrar modelos, cambia el bloque «Modelo» por éste:\n")
w("```\ndisplayed on an invisible ghost mannequin (no visible person), the gown keeps its natural shape and volume\n```")
out = raiz/"docs"/"PROMPTS-IMAGENES.md"
out.write_text("\n".join(o)+"\n")
print(out, sum(1 for l in o if l.strip().startswith("```")) )
