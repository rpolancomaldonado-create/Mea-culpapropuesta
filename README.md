# Mea Culpa Repostería

Catálogo y diseñador de pasteles para Tlalpan Centro, CDMX. Proyecto del Programa de Asesoramiento Empresarial, Capítulo Universitario COPARMEX Tec CCM.

## Publicación desde GitHub

1. Descomprime el ZIP. Sube el contenido a una rama de prueba y deja `index.html` en la raíz junto con los archivos JS, CSS, PNG y las carpetas `fotos` y `assets`.
2. Para GitHub Pages, publica desde la raíz de la rama elegida. Para un alojamiento estático, sirve esa misma carpeta. El proyecto se entrega listo para usar, sin instalar paquetes ni compilar.
3. Prueba un producto, un pedido combinado y un diseño propio antes de difundir el enlace. En WhatsApp revisa a quién se dirige cada consulta.

## Configuración de la pastelería

Edita `config.js` para ajustar el teléfono (`WA`), el enlace CSV de Google Sheets (`SHEET_CSV`), el catálogo de respaldo (`LOCAL`), los sabores, los colores, los adornos (`CFG`) y las recetas iniciales (`PRESETS`). Los índices de sabores y colores empiezan en cero.

- Verifica con el taller el número 55 1224 9152, la unidad de los precios y los sabores, coberturas y adornos disponibles. Los valores proceden de la propuesta original y de su hoja. El diseñador solicita cotizaciones y no calcula precios.
- La hoja se lee al abrir la página. Debe ser una pestaña publicada como CSV y contener las columnas nombre, categoria, descripcion, precio, foto y disponible. Usa «no» para ocultar un producto. Se admiten rutas de fotos locales y enlaces HTTPS públicos. Publica exclusivamente datos de catálogo. Si la hoja no carga, se usa el respaldo local.
- Para cambiar la sugerencia de pisos, edita la función `suggest` en `studio.js`. Se heredó la sugerencia de un piso para 8 a 20 personas, dos para 21 a 50 y tres para 51 a 100. La persona que compra puede cambiarla.
- La portada y las miniaturas editoriales en `assets` son imágenes generadas con IA a partir de los productos del proyecto. Las fichas muestran las fotos del taller incluidas en `fotos` o las que indique la hoja. Al cambiar las miniaturas, conserva los nombres y proporciones. Usa fotos panorámicas con el pastel a la derecha para la portada y cuadradas para los demás productos.
- Los dos archivos del logotipo son los originales. Las licencias de DM Sans, Fraunces y Caveat están en `assets/fonts`.

## Flujo del pedido

La bolsa se guarda en el navegador y permite cotizar varios productos juntos. Los pasteles personalizados se cotizan por separado. El resumen de cada diseño incluye las decisiones del cliente. La fecha, dedicatoria, imagen y notas son opcionales. El diseño se conserva mientras está abierta la página. La foto que sube el cliente se procesa en el dispositivo. Al usar el enlace de WhatsApp el cliente debe adjuntar el original en el chat. Puede guardar su propuesta como PNG o usar la opción de compartir cuando su dispositivo la admita.

El taller confirma precio, tamaño, fecha y disponibilidad directamente en la conversación. La web no toma pagos ni reserva fechas.


## Diseñador, imagen y dedicatoria

El diseñador está en `disena.html`. Mantén este archivo junto a `index.html`. Los enlaces anteriores a `#disena` abren el nuevo diseñador y un producto compatible del catálogo puede abrir su propia receta.

En Detalles puedes colocar la dedicatoria en el plato, al frente, arriba o en un topper. La ubicación inicial es el frente. Allí las letras se curvan sobre el piso inferior. Cuando subes una foto o un logo puedes colocarlo al frente, arriba o en un topper. La cámara se orienta automáticamente hacia el detalle. Los controles permiten volver a la vista de tres cuartos, de frente, cenital o de corte. «Ver logo» recupera el acercamiento. Los elementos verticales se aprecian desde el frente.

El archivo PNG muestra el conjunto e incluye un acercamiento si hay una imagen. Si escribes la dedicatoria arriba, también incluye la vista superior. Mantén `letras.js` junto a `pastel.js`. Incluye los contornos de Caveat Bold que se adaptan a la superficie del pastel.

## Eventos y fotografías

Edita `eventsData` en `eventos.js` para ajustar propuestas, servicios y textos de las cotizaciones. El formulario es opcional. El visitante puede marcar los servicios, poner fecha, número de invitados y escribir detalles. Se prepara un mensaje para revisar y enviar en WhatsApp. No se registra una reservación.

Las cuatro imágenes de inspiración para los eventos en `assets/evento-0.webp` a `assets/evento-3.webp` son ilustraciones generadas con IA. La galería «Del taller a tu fiesta» usa seis fotografías originales del proyecto en `fotos`. Para actualizarla cambia cada figura del elemento `rail` en `index.html`, incluido el texto alternativo, el título y el pie de foto.

## Reseñas y comentarios

Las dos opiniones y sus enlaces en `config.js` provienen de la propuesta. Las reseñas se escriben en Google y Facebook a través de los botones de la página. Para actualizar la selección local, edita `OPINIONES`. Mantén las fechas, la fuente y el texto originales. Deja el campo de estrellas vacío para las recomendaciones de Facebook. Al cambiar las opiniones locales, revisa también el recuento de recomendaciones en `fcount` de `index.html`.

La sincronización es opcional y está desactivada de inicio.

- Para usar una hoja de opiniones, publica como CSV una pestaña con las columnas Nombre, Opinión, Estrellas, Fuente, Fecha y Enlace. Coloca su enlace en `OPINIONES_CSV`. Si se reciben opiniones válidas, sustituyen a la selección local. Publica únicamente información destinada a la página.
- Para usar Google Places, configura `GOOGLE_MAPS_KEY` con una clave de navegador restringida al dominio de la página y a las API correspondientes. El identificador `PLACE_ID` está en `config.js`. Los resultados de Google tienen prioridad sobre las reseñas de Google escritas a mano. La página reutiliza durante 30 minutos el resultado en ese navegador. Si cambias de negocio actualiza también los enlaces en `index.html`.
- Las opiniones de Facebook se actualizan manualmente o por la hoja. Si falla una fuente opcional se conserva la selección disponible.
