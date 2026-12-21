import glob
import os
from PIL import Image, ImageDraw

# --- CONFIGURACIÓN (A 300 DPI) ---
DPI = 300
CM_A_PX = DPI / 2.54

# Tamaño Carta (21.59 cm x 27.94 cm)
ANCHO_PAG = int(21.59 * CM_A_PX)
ALTO_PAG = int(27.94 * CM_A_PX)

# Tamaño de cada foto: 5x5 cm
TAMANO_FOTO = int(5.0 * CM_A_PX)

# Cuadrícula: 3 columnas x 4 filas = 12 fotos por hoja
COLUMNAS = 3
FILAS = 4

# Espaciado y Márgenes automáticos
ESPACIO_X = int(0.6 * CM_A_PX)
ESPACIO_Y = int(0.6 * CM_A_PX)

TOTAL_GRID_W = (COLUMNAS * TAMANO_FOTO) + ((COLUMNAS - 1) * ESPACIO_X)
TOTAL_GRID_H = (FILAS * TAMANO_FOTO) + ((FILAS - 1) * ESPACIO_Y)

MARGIN_X = (ANCHO_PAG - TOTAL_GRID_W) // 2
MARGIN_Y = (ALTO_PAG - TOTAL_GRID_H) // 2

# Buscar todas las imágenes de la carpeta
extensiones = ("*.jpg", "*.jpeg", "*.png", "*.webp")
rutas = []
for ext in extensiones:
    rutas.extend(glob.glob(ext))
rutas.sort()

if not rutas:
    print("No se encontraron imágenes en esta carpeta.")
    exit()

paginas = []
img_actual = 0
total_imgs = len(rutas)

while img_actual < total_imgs:
    # Crear lienzo blanco tamaño Carta
    pagina = Image.new("RGB", (ANCHO_PAG, ALTO_PAG), "white")
    draw = ImageDraw.Draw(pagina)

    for f in range(FILAS):
        for c in range(COLUMNAS):
            if img_actual >= total_imgs:
                break

            ruta_img = rutas[img_actual]
            with Image.open(ruta_img) as img:
                # Convertir a RGB si tiene canal alfa/transparencia
                if img.mode in ("RGBA", "P"):
                    img = img.convert("RGB")

                # Redimensionar a 5x5 cm manteniendo proporción centrada
                img_redim = img.resize(
                    (TAMANO_FOTO, TAMANO_FOTO), Image.Resampling.LANCZOS
                )

                # Calcular coordenadas exactas
                x = MARGIN_X + c * (TAMANO_FOTO + ESPACIO_X)
                y = MARGIN_Y + f * (TAMANO_FOTO + ESPACIO_Y)

                # Pegar foto
                pagina.paste(img_redim, (x, y))

                # Línea guía de corte sutil alrededor de la foto (opcional)
                draw.rectangle(
                    [x - 1, y - 1, x + TAMANO_FOTO, y + TAMANO_FOTO],
                    outline="#d3d3d3",
                    width=1,
                )

            img_actual += 1

    paginas.append(pagina)

# Guardar en PDF de alta resolución
pdf_salida = "impresion_canciones_5x5.pdf"
paginas[0].save(
    pdf_salida,
    save_all=True,
    append_images=paginas[1:],
    resolution=300.0,
    quality=100,
)

print(
    f"¡Listo! Se creó '{pdf_salida}' con {len(paginas)} páginas para {total_imgs} imágenes."
)