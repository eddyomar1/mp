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

## Comprobar el formulario de subida

1. Completá los campos obligatorios con un título único. Hacé doble clic en **Subir juego** y presioná Enter enseguida. Debe abrirse la ficha y aparecer una sola copia al buscar el título en el catálogo.
2. Volvé con **Atrás** desde la ficha. El botón debe estar habilitado y el aviso de redirección debe haber desaparecido.
3. En un perfil de prueba, bloqueá el almacenamiento del sitio y probá otra subida. El formulario debe conservar los datos, mostrar un error y permitir reintentar. Al habilitar el almacenamiento, verificá que se pueda guardar el juego.

## Activar Google AdSense de verdad

El publisher ID (`ca-pub-9159787908052653`) ya está cargado en el `<script>` de `adsbygoogle.js` de cada HTML, en `ADSENSE_CLIENT` (`js/ads.js`) y en `ads.txt`. Falta:

1. Creá los bloques de anuncio en tu panel de AdSense y reemplazá los `data-slot` placeholders (`1111111111`, `2222222222`, `3333333333`, `4444444444`, `5555555555`) en los `<div class="ad-placeholder">` de cada HTML con los IDs de slot reales.
2. Publicá el sitio en un dominio propio: AdSense necesita revisar y aprobar el dominio, y **no** muestra anuncios reales en `localhost` o abriendo el archivo directamente (`file://`).

## Datos de ejemplo

Al abrir el catálogo por primera vez se cargan 4 juegos de ejemplo (`js/store.js`, `SEED_GAMES`). Podés borrarlos desde la ficha de cada uno con "Eliminar juego".
