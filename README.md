# Mea Culpa Repostería · Propuesta de rebranding

Página de catálogo de Mea Culpa (Tlalpan Centro, CDMX). Los clientes ven los productos y piden por WhatsApp con un mensaje ya escrito.

Proyecto del Programa de Asesoramiento Empresarial, Capítulo Universitario COPARMEX Tec CCM.

## Archivos

- `index.html`: la página principal (estilos y código incluidos).
- `disena.html`: la página "Diseña tu pastel", con el configurador interactivo.
- `fotos/`: fotos de los productos.
- `slice.png` y `slice-light.png`: símbolo de la rebanada (ruta 02 del rebranding).

## Conectar el catálogo con Google Sheets

1. Abre la hoja del catálogo y ve a Archivo > Compartir > Publicar en la web.
2. Elige solo la pestaña **Catálogo** y el formato **CSV**. Copia el enlace.
3. En `index.html`, pega el enlace en `const SHEET_CSV = '';`.

Desde ese momento, los cambios que se hagan en la hoja aparecen solos en la página (Google puede tardar unos minutos).

## Publicar

Es un sitio estático: se puede subir tal cual a Netlify o GitHub Pages, sin compilar nada.

## Pendiente de confirmar con la empresa

- Número de WhatsApp: 55 1224 9152 (`const WA` en `index.html`).
- Precios y fotos de galletas de temporada y gelatinas.

## Reseñas de Google en tiempo real

La sección de opiniones puede traer la calificación y las reseñas de Google Maps cada vez que alguien abre la página.

1. En la cuenta de Google de Mea Culpa, entra a Google Cloud Console, crea un proyecto y activa **Maps JavaScript API** y **Places API (New)**. Google pide una forma de pago; revisa sus precios vigentes antes de activarlo.
2. Crea una llave (API key) y restríngela a la dirección de la página publicada (por ejemplo `https://tu-sitio.netlify.app/*`) y a esas dos APIs.
3. En `index.html`, pega la llave en `const GOOGLE_MAPS_KEY = '';`.

La página guarda la última consulta 30 minutos en el navegador de cada visitante para no hacer una llamada por cada visita. Las opiniones de Facebook se agregan a mano en la lista `OPINIONES` o en la pestaña "Opiniones" de la hoja.
