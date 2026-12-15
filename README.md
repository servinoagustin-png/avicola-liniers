# Avícola Liniers: sitio web

Sitio estático: un catálogo de productos con pedidos por WhatsApp. Funciona con HTML, CSS y JavaScript, sin backend ni base de datos.

## Estructura

```
index.html            Página principal (todas las secciones, SEO, Schema.org)
robots.txt            Instrucciones para buscadores
site.webmanifest      Ícono y nombre al "agregar a inicio" en el celular
assets/
  css/styles.css      Estilos (colores en las variables al inicio)
  js/config.js        ← DATOS DEL NEGOCIO (WhatsApp, dirección, horarios, redes)
  js/products.js      ← CATÁLOGO (categorías, productos, marcas)
  js/main.js          Lógica (no hace falta editarlo)
  fonts/              Tipografías alojadas localmente
  img/                Logo, íconos, imagen para compartir (og-image.jpg)
  img/productos/      Imágenes de productos
  img/marcas/         Logos de las marcas
```

## Tareas pendientes antes de publicar

1. **Dominio.** Cuando tengas el link o dominio definitivo, agregá la etiqueta `canonical`, `og:url` y `og:image`
   en `index.html`, y creá un `sitemap.xml`. Mientras tanto el sitio funciona sin ellos.
2. **Horarios.** Completá `horarios` en `assets/js/config.js`. Agregalos también al
   JSON-LD de `index.html` con `openingHoursSpecification`, como en este ejemplo:
   ```json
   "openingHoursSpecification": [
     { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "08:00", "closes": "20:00" }
   ]
   ```
3. **Redes sociales.** Completá `redes` en `config.js` y agregá las URL en `"sameAs"` del JSON-LD.
4. **Fotos de productos.** Las imágenes actuales son ilustraciones provisorias. Reemplazalas por
   fotos reales en formato `.webp`, de 800×600 px y menos de 120 KB. Ponelas en `assets/img/productos/`
   y cambiá la ruta `imagen` en `products.js`.
5. **Logos de marcas.** Poné los logos oficiales en `assets/img/marcas/` y completá `logo` en
   `MARCAS` dentro de `products.js`. Mientras ese campo esté vacío, se muestra el nombre de la marca.

## Foto distinta por marca

En `products.js`, cada producto con `opciones` puede tener `fotosOpciones`: al tocar una marca en la tarjeta,
la foto cambia. La clave debe ser igual al texto de la opción. Las fotos van en `assets/img/productos/` (800×600, `.webp`).

## Sección de repartidores

Está en `index.html` (`id="repartidores"`). No muestra precios: aclara que son precios directos de peladero y
manda a consultar por WhatsApp con un mensaje propio (`data-wa-msg`).

## Cambiar el WhatsApp

En `config.js`, `whatsapp: "5491156359154"`. El formato es 54 + 9 + código de área + número, sin espacios ni signos.
Todos los botones del sitio usan ese número.

## Agregar un producto

Copiá un bloque de `PRODUCTOS` en `products.js` y cambiá los campos. Los botones de WhatsApp y los filtros
se generan solos. Todos los botones mandan el mismo mensaje (`mensajeGeneral` en `config.js`). Si creás una categoría nueva, agregala en `CATEGORIAS`.

## Publicar

Subí toda la carpeta a cualquier hosting estático, como Netlify, Vercel, GitHub Pages, Cloudflare Pages o tu hosting.
Para probarla en tu computadora:
`python3 -m http.server` → http://localhost:8000

Después de publicar:
- Cargá el sitio en **Google Search Console**.
- Creá o reclamá el perfil de **Google Business** con la misma dirección y teléfono. Es lo que más pesa en búsquedas como "distribuidora en Liniers".
- Poné el link del sitio en el perfil de WhatsApp Business y en tus redes.
