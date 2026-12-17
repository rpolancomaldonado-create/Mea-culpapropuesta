// ===== CONFIGURACIÓN =====
// Número de WhatsApp del negocio (52 + 10 dígitos). Confirmar con Elizabeth cuál recibe pedidos.
const WA = '525512249152';
// Enlace CSV de la pestaña Catálogo publicada (Archivo > Compartir > Publicar en la web > CSV)
const SHEET_CSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSug1V4f3m8Qx5BVPDq9WjN5U0pVJkMPYp2RVaT4qwXzeR6xYLxjQbxoI0bMNoHn5os1zAhlFA52324/pub?gid=645372477&single=true&output=csv';

const LOCAL = [
 {nombre:'Cupcakes personalizados',categoria:'Cupcakes',descripcion:'Con el tema, colores o logo de tu empresa. Ideales para eventos corporativos.',precio:'200 c/u',foto:'fotos/cupcakes-personalizados.jpg'},
 {nombre:'Cupcakes de fruta',categoria:'Cupcakes',descripcion:'Betún de vainilla con fresa, kiwi y plátano.',foto:'fotos/cupcakes-fruta.jpg'},
 {nombre:'Galletas decoradas',categoria:'Galletas',descripcion:'Decoradas a mano con glaseado: figuras, personajes y temporada.',foto:'fotos/galletas.jpg'},
 {nombre:'Galletas de temporada',categoria:'Galletas',descripcion:'San Valentín, Día de Muertos, Navidad y otras fechas especiales.'},
 {nombre:'Empanadas de hojaldre',categoria:'Pan y empanadas',descripcion:'Horneadas al momento, doradas y rellenas.',foto:'fotos/empanadas.jpg'},
 {nombre:'Pan de temporada',categoria:'Pan y empanadas',descripcion:'Roscas y pan dulce decorado de Reyes Magos.',foto:'fotos/pan-temporada.jpg'},
 {nombre:'Pastel de zanahoria',categoria:'Pasteles',descripcion:'Con nuez, betún de queso crema y zanahorias decoradas.',foto:'fotos/pastel-zanahoria.jpg'},
 {nombre:'Pastel de fiesta',categoria:'Pasteles',descripcion:'Decorado al tema y colores de tu celebración.',foto:'fotos/pastel-fiesta.jpg'},
 {nombre:'Pastel de durazno',categoria:'Pasteles',descripcion:'Con crema batida y duraznos en almíbar.',foto:'fotos/pastel-durazno.jpg'},
 {nombre:'Pastel de fresas',categoria:'Pasteles',descripcion:'Cubierto de fresas frescas y crema.',foto:'fotos/tarta-fresa.jpg'},
 {nombre:'Gelatinas',categoria:'Gelatinas',descripcion:'Uno de nuestros productos más vendidos.'}
];

// ===== Diseña tu pastel =====
// Opciones de ejemplo: cambiar por las que confirme Elizabeth.
const CFG={
 sabor:[['Tres leches','#f6e7c8'],['Chocolate','#6b3b2a'],['Zanahoria','#d99a55'],['Vainilla','#f3dfb0'],['Fresas con crema','#f2b9bf'],['Durazno','#f3c07a']],
 pisos:[1,2,3],
 color:[['Vainilla','#FFF4E2'],['Lavanda','#C3B4D6'],['Rosa guayaba','#E5A6AB'],['Mantequilla','#F3CE79'],['Chocolate','#6E3F2C'],['Ciruela','#46283F']],
 deco:[['Arriba',['Fresas','Duraznos','Zanahorias de fondant','Macarons','Flores','Chocolate rallado','Velas']],
       ['Bordes',['Rosetas de betún','Perlas','Fresas en la base','Moños de listón']],
       ['Costados',['Chispas','Perlas de colores','Nuez en el costado','Goteo de chocolate','Mariposas']]],
 lugar:[['frente','Al frente'],['arriba','Arriba'],['topper','Topper']],
 mlugar:[['plato','En el plato'],['frente','Al frente'],['arriba','Arriba del pastel'],['topper','En un topper']]
};
// Inspirados en pasteles que Mea Culpa ya ha hecho (fotos de su Facebook)
const PRESETS=[
 {n:'Pastel de zanahoria',f:'fotos/pastel-zanahoria.jpg',sabor:2,color:0,deco:['Rosetas de betún','Zanahorias de fondant','Nuez en el costado']},
 {n:'Pastel de durazno',f:'fotos/pastel-durazno.jpg',sabor:5,color:0,deco:['Rosetas de betún','Duraznos','Chocolate rallado']},
 {n:'Pastel de fresas',f:'fotos/tarta-fresa.jpg',sabor:4,color:0,deco:['Fresas','Fresas en la base','Rosetas de betún']},
 {n:'Pastel de fiesta',f:'fotos/pastel-fiesta.jpg',sabor:3,color:0,deco:['Perlas de colores','Moños de listón']}
];
// Opiniones de clientes (reales, copiadas de Google Maps y Facebook).
// Para agregar más: súmalas aquí o en la pestaña "Opiniones" de la hoja (columnas Nombre, Opinión, Estrellas, Fuente, Fecha, Enlace) y pega su enlace CSV en OPINIONES_CSV.
let OPINIONES=[
 {nombre:'Deborah C.',opinion:'Súper ricos las empanadas y los panques.',estrellas:'5',fuente:'Google',fecha:'Julio 2026',enlace:'https://www.google.com/maps/place/?q=place_id:ChIJe3E4P9ABzoURngJltL7sX2M'},
 {nombre:'Sandii V.',opinion:'Galletas super frescas y bien decoradas, la recomiendo mucho.',estrellas:'',fuente:'Facebook',fecha:'22 de mayo de 2026',enlace:'https://www.facebook.com/POSTRES.MEA.CULPA/reviews'}
];
const OPINIONES_CSV='';
// ===== Reseñas de Google en tiempo real =====
// Con una llave de Google Maps (Places API) la página trae calificación y reseñas al abrirse.
// La llave se crea en la cuenta de Google Cloud de Mea Culpa y se restringe a la dirección de esta página.
const GOOGLE_MAPS_KEY='';
const PLACE_ID='ChIJe3E4P9ABzoURngJltL7sX2M';
