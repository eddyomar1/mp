# GameHub (sitio de prueba)

Catálogo de juegos hecho con HTML/CSS/JS plano. Los juegos que subís se guardan en `localStorage` del navegador (no hay backend).

## Cómo probarlo

Abrí `index.html` directamente en el navegador, o serví la carpeta con cualquier servidor estático:

```bash
npx serve .
# o
python3 -m http.server 8080
```

## Páginas

- `index.html` — inicio con juegos destacados.
- `catalogo.html` — listado completo con búsqueda y filtros por género/plataforma.
- `subir.html` — formulario para agregar un juego (se guarda en localStorage).
- `detalle.html?id=...` — ficha del juego, con opción de eliminarlo.

## Activar Google AdSense de verdad

Ahora mismo los anuncios son placeholders. Para que se muestren anuncios reales:

1. Conseguí tu ID de publisher en AdSense (formato `ca-pub-XXXXXXXXXXXXXXXX`).
2. Reemplazá `ca-pub-XXXXXXXXXXXXXXXX` en:
   - El `<script>` de `adsbygoogle.js` en el `<head>` de cada archivo `.html`.
   - La constante `ADSENSE_CLIENT` en `js/ads.js`.
3. Creá los bloques de anuncio en tu panel de AdSense y reemplazá los `data-slot` placeholders (`1111111111`, `2222222222`, `3333333333`, `4444444444`, `5555555555`) en los `<div class="ad-placeholder">` de cada HTML con los IDs de slot reales.
4. Actualizá `ads.txt` con tu publisher ID real (reemplazá `pub-0000000000000000`).
5. Publicá el sitio en un dominio propio: AdSense necesita revisar y aprobar el dominio, y **no** muestra anuncios reales en `localhost` o abriendo el archivo directamente (`file://`).

## Datos de ejemplo

Al abrir el catálogo por primera vez se cargan 4 juegos de ejemplo (`js/store.js`, `SEED_GAMES`). Podés borrarlos desde la ficha de cada uno con "Eliminar juego".
