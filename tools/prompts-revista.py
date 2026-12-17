import json, sys
from pathlib import Path

raiz = Path(sys.argv[1])
fuente = (Path(__file__).parent / "prompts-imagenes.py").read_text()
ns = {"__file__": str(Path(__file__).parent / "prompts-imagenes.py")}
exec(fuente.split("\no = []")[0], ns)
P = {p["codigo"]: p for p in ns["P"]}; C = ns["C"]; ficha = ns["ficha"]; D = ns["D"]; COL = ns["COL"]; SIL = ns["SIL"]; MAT = ns["MAT"]
E = json.loads((raiz / "data" / "editorial.json").read_text())

NO = "No text, no logos, no watermarks, no brand names, no recognizable real people or real places."
FORMATO = ("horizontal 3:2 (2400×1600 px), with the main subject centered and some margin above and below, "
           "so the image can be cropped to 2:1 and to 4:3 without losing it")
ESTILO = "luxury fashion magazine editorial photography, warm ivory and soft gold palette, natural light, photorealistic"
MODELO = "adult female fashion model (about 25 years old)"
MODELOS = "adult female fashion models (about 25 years old)"

def lista(codigos):
    return ", ".join(f"{c} {P[c]['nombre']}" for c in codigos)

def vestido(codigo):
    p = P[codigo]
    sil = SIL[p['silueta']]
    return f"{COL[p['color']]} {sil}{'' if 'gown' in sil or 'dress' in sil else ' gown'} in {MAT[p['material']]}"

def un(texto):
    return ('an ' if texto[0] in 'aeiou' else 'a ') + texto

TEC = {
 "TEC-01": ("an atelier seamstress's hands cutting a Chantilly lace flower from the lace panel with small scissors and stitching it onto silk tulle with an invisible stitch, needle and silk thread visible",
            "lace flowers appliquéd onto sheer silk tulle, following the curve of a bodice on a dress form"),
 "TEC-02": ("an embroiderer's hands at a wooden embroidery frame fixing crystals, pearls and bugle beads one by one with silk thread, chalk design lines on the fabric, small dishes of beads",
            "dense hand-embroidered beading of crystals and pearls catching the light"),
 "TEC-03": ("silk chiffon being pressed between folded cardboard pleating molds with steam rising in an atelier",
            "sunray (soleil) pleated tulle opening like rays of light"),
 "TEC-04": ("a couturier draping ivory silk crepe directly on a dress form, pinning each fold, pincushion on the wrist, no paper pattern",
            "the finished drape of crepe falling on the dress form, pins still visible at the shoulder"),
 "TEC-05": ("hands sliding flexible steel boning into stitched channels of a corset lining on a worktable, tape measure and pins around",
            "the inside of a boned corset bodice showing the channels, lining and fine seams"),
 "TEC-06": ("hands shaping organza petals with a heated metal bouillage tool on a padded cushion, cut petals and dyed fabric scattered around",
            "three-dimensional fabric flowers assembled from organza petals, sewn onto a skirt"),
}

LUGAR = {
 "EVT-01": "an intimate fashion show in a lush private garden at golden hour, a runway of white gravel lined with white roses and candles, guests seated on both sides, softly blurred",
 "EVT-02": "a private candlelit dinner in an elegant salon with dark wood panels, velvet chairs and a long table, the models walking between the tables",
 "EVT-03": "a private trunk show in a bright atelier showroom with ivory walls, gold mirrors, a fitting platform and gowns on display",
 "EVT-04": "a spring fashion show in the courtyard of an early-20th-century mansion with stone arches, a long ivory runway and hanging white flowers",
}

ART = {
 "ART-01": "three {modelos} side by side on an ivory studio set, each wearing a different bridal silhouette: {v}, showing the contrast between silhouettes",
 "ART-02": "a couturier's desk in a bright atelier: an open planner with fabric swatches, sketches of a gown, a tape measure, pins and a dress form in soft focus behind",
 "ART-03": "an {modelo} in a festive ballroom wearing a powder-pink ball gown with a detachable overskirt and beading concentrated on the corset, mid-turn, soft bokeh lights",
 "ART-04": "a silk gown being carefully placed into a breathable ivory cotton garment bag on a padded hanger, gloved hands, a calm dressing room with diffused light, no plastic",
 "ART-05": "an {modelo} on a red carpet at night wearing a carmine red couture gown, photographers' flashes softly blurred behind, strong contrast of red against the dark",
 "ART-06": "an elegant still life of bridal accessories on ivory silk: a folded cathedral veil, a delicate tiara and long satin gloves, soft window light",
}

o = []; w = o.append
w("# Prompts para las imágenes de la revista\n")
w("Imágenes para las tres secciones de la revista de Maison Aurélie: **Savoir-faire**, **Desfiles** y **Journal**. Cada prompt sale de `data/editorial.json`. Cuando el contenido menciona vestidos, el prompt los describe con la misma ficha que `PROMPTS-IMAGENES.md`, para que coincidan con el catálogo.\n")
w("## Cómo usarlos\n")
w("- **Formato:** horizontal 3:2 (2400×1600 px), con el sujeto al centro y aire arriba y abajo. La fila de la revista recorta a 16:10.5 y la portada del artículo a 2:1 (4:3 en móvil); así el sujeto no se pierde en ningún recorte.")
w("- **Separadas, no en cuadrícula:** cuando un prompt pide dos imágenes, son dos fotos independientes, no un collage.")
w("- **Requisitos del PDF:** solo modelos adultas; sin marcas, logotipos, personas reales ni lugares reconocibles (por eso los lugares de los desfiles se describen de forma genérica).")
w("- **Nombres de archivo:** `revista/<ID>/principal.jpg`, más `revista/<ID>/detalle.jpg` en Savoir-faire o `revista/<ID>/backstage.jpg` en Desfiles. Por ejemplo, `revista/TEC-01/principal.jpg`.")
w("- **Licencia:** anota la herramienta y sus términos en README → Licencias cuando las agregues.\n")

w("## Savoir-faire\n")
w("Dos imágenes por técnica: el proceso en manos del atelier y el resultado terminado en primer plano.\n")
for t in E["tecnicas"]:
    proceso, resultado = TEC[t["id"]]
    rel = [c for c in t["prendasRelacionadas"] if c in P]
    ancla = f" The finished work matches {D[rel[0]][1]} of {un(vestido(rel[0]))}." if rel else ""
    w(f"### {t['id']} {t['titulo']}\n")
    w(f"{t['resumen']} {t['horas']} horas, dificultad {t['dificultad'].lower()}. Vestidos: {lista(rel) or 'ninguno'}.\n")
    w("```\n" + (
      f"Generate 2 separate images, not a grid or collage. "
      f"Image 1 (principal): {proceso}, in a quiet haute couture atelier, close framing on the hands and the work, shallow depth of field, faces not shown. "
      f"Image 2 (detalle): extreme close-up macro of {resultado}, fabric texture and hand craftsmanship clearly visible.{ancla} "
      f"Both: {ESTILO}, {FORMATO}. {NO}"
    ) + "\n```\n")

w("## Desfiles\n")
w("Dos imágenes por desfile: la escena del evento con los vestidos de su colección y un momento de backstage.\n")
for ev in E["eventos"]:
    col = C[ev["coleccionId"]]
    codigos = [c for c, p in P.items() if p["coleccionId"] == col["id"]][:3]
    looks = "; ".join(f"{vestido(c)} ({D[c][0]})" for c in codigos)
    w(f"### {ev['id']} {ev['titulo']}\n")
    w(f"{ev['resumen']} {ev['fecha']}. Colección {col['nombre']}: {lista(codigos)}.\n")
    w("```\n" + (
      f"Generate 2 separate images, not a grid or collage. "
      f"Image 1 (principal): {LUGAR[ev['id']]}. {len(codigos)} {MODELOS} walk in the couture gowns of the collection: {looks}. The gowns are the clear focus. "
      f"Image 2 (backstage): behind the scenes before the show, a seamstress adjusting the hem of one of these gowns on an {MODELO}, a rail of the collection's gowns and soft warm light, candid moment. "
      f"Both: {ESTILO}, {FORMATO}. {NO}"
    ) + "\n```\n")

w("## Journal\n")
w("Una imagen por artículo, que ilustra el tema sin texto encima.\n")
for a in E["articulos"]:
    rel = [c for c in a["prendasRelacionadas"] if c in P]
    escena = ART[a["id"]].format(modelo=MODELO, modelos=MODELOS, v="; ".join(vestido(c) for c in rel))
    w(f"### {a['id']} {a['titulo']}\n")
    w(f"{a['resumen']} {a['fecha']}." + (f" Vestidos: {', '.join(rel)}." if rel else "") + "\n")
    w("```\n" + f"Generate 1 image: {escena}. {ESTILO}, {FORMATO}. {NO}" + "\n```\n")

out = raiz / "docs" / "PROMPTS-REVISTA.md"
out.write_text("\n".join(o) + "\n")
print(out)
