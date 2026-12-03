# Migración de WordPress → Next.js: medios

Extraído de https://jolaschool.org/ el 2026-12-03 vía la API REST de WordPress
(`/wp-json/wp/v2/media`).

## Contenido

- `public/images/site/` — 70 imágenes originales (8,3 MB).
- `migration/wordpress-media.json` — manifiesto: id, archivo, ruta local, URL
  original, tipo, dimensiones, texto alternativo, título y fecha.
- `migration/gallery.html` — galería visual con filtro por nombre
  (abrir con doble clic; enlaza a los archivos de `public/images/site/`).
- `migration/build-gallery.mjs` — regenera la galería a partir del manifiesto.

## Inventario

| Grupo | Cantidad | Notas |
| --- | --- | --- |
| Fotos del colegio | 32 | `P10xxxxx-MIN.jpg`, `IMG_2022…`; ~1152×768 px |
| Hero y banners | 7 | `banner1.jpg` (1920×821, con velo azul incrustado), `student4-1.jpg`, `SmartBoard.jpg` |
| Stock e ilustraciones | 15 | niños con fondo blanco, aula con tablets, globo terráqueo, etc. |
| Áreas (letras) | 5 | `A/E/M/S/T-min.png` — Arts, English, Math, Science, Technology |
| Marca y logos | 11 | `LOGO-PNG-1.png` (2336×2272), `JOLA-LOGO-VECTOR.png`, iconos |
| PDF (no descargado) | 1 | `Calendario-Escolar-2022.pdf` |

## Observaciones

- Las fotos reales del colegio son las más valiosas para el sitio nuevo; las de
  stock conviene reemplazarlas por material propio cuando exista.
- `banner1.jpg` ya trae el velo azul aplicado, así que no se puede recolorear.
- Varias fotos están a 1152 px de ancho: sirven para tarjetas y secciones, pero
  no para un hero a pantalla completa en pantallas grandes.
- Hay duplicados en la biblioteca (`P1020468-MIN.jpg`, `P1030123-MIN.jpg`); se
  guardaron con prefijo de id para no pisarse.
- Los logos existen en varias versiones (vector, recortado, icono). Elegir uno
  como oficial antes de integrarlo al header.

## Advertencia sobre el contenido

El `post-sitemap.xml` del sitio actual contiene decenas de entradas de spam
(casinos, apuestas, citas) en varios idiomas. Son señales típicas de un
WordPress comprometido o de contenido inyectado. **No migrar esos posts** y,
si el sitio sigue en producción, revisar accesos y plugins.
