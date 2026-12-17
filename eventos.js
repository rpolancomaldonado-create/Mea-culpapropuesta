'use strict';
// Mantiene los enlaces guardados del diseñador anterior.
function previousDesignerLink(){
  if(location.hash==='#disena')location.replace('disena.html');
}
previousDesignerLink();
addEventListener('hashchange',previousDesignerLink);
const eventsData=[
  {
    title:'XV años', request:'mis XV años', color:'#eadff1',
    description:'Un pastel de varios pisos con tu nombre, los colores de tu vestido y los detalles que elegiste para la fiesta.',
    alt:'Pastel rosa de dos pisos con flores y una tiara dorada',
    choices:['Pastel de pisos','Mesa de postres','Galletas con nombre']
  },
  {
    title:'Cumpleaños', request:'un cumpleaños', color:'#ffebbe',
    description:'Desde un pastel con velas para compartir en familia hasta cupcakes para toda la oficina. Tú eliges el tema y la dedicatoria.',
    alt:'Pastel de cumpleaños con velas y moños de color lavanda',
    choices:['Pastel temático','Cupcakes','Imagen y frase personalizadas']
  },
  {
    title:'Bodas', request:'mi boda', color:'#f5e5cf',
    description:'Llevamos las flores y los colores de tu boda al pastel y la mesa de dulces. También preparamos detalles para tus invitados.',
    alt:'Pastel de boda de tres pisos con rosas marfil',
    choices:['Pastel de pisos','Mesa de dulces','Recuerdos para invitados']
  },
  {
    title:'Eventos privados y empresariales', request:'un evento privado o empresarial', color:'#fadad7',
    description:'Cupcakes y galletas con el logo de tu empresa para juntas, lanzamientos, capacitaciones y regalos de fin de año.',
    alt:'Caja de seis cupcakes decorados con un emblema de hojas',
    choices:['Postres con logo','Pedidos por volumen','Cajas para regalo']
  }
];
function showEvent(i){
  const event=eventsData[i];
  qa('#eventTabs button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  $('eventPanel').innerHTML=`<article class="occasion" style="--event:${event.color}">
    <figure><img src="assets/evento-${i}.webp" width="623" height="623" alt="${esc(event.alt)}" loading="lazy"><figcaption>Imagen de inspiración</figcaption></figure>
    <div class="event-copy"><h3>${esc(event.title)}</h3><p>${esc(event.description)}</p>
    <ul>${event.choices.map(option=>`<li>${icon('check')}${esc(option)}</li>`).join('')}</ul>
    <div class="event-actions"><button class="btn" id="eventQuote">Cotizar ${['mis XV años','cumpleaños','mi boda','mi evento'][i]}${icon('right')}</button>
    ${i===1?'<a class="textbtn" href="disena.html">Diseñar mi pastel</a>':''}</div></div>
  </article>`;
  $('eventQuote').onclick=()=>quoteEvent(event);
}
qa('#eventTabs button').forEach((b,i)=>b.onclick=()=>showEvent(i));
showEvent(0);
$('customQuote').onclick=()=>quoteEvent({
  title:'Pedido personalizado',request:'una ocasión especial',
  choices:['Pastel a medida','Galletas decoradas','Cupcakes con logo','Mesa de dulces']
});

function quoteEvent(event){
  const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Mexico_City'}).format(new Date());
  openModal(`<form id="eventForm" class="pad">
    <h2 id="modalTitle">${esc(event.title)}</h2>
    <p>Cuéntanos lo que ya tengas planeado. Todos los datos son opcionales.</p>
    <fieldset><legend>Me interesa</legend>${event.choices.map(c=>`<label><input type="checkbox" name="service" value="${esc(c)}">${esc(c)}</label>`).join('')}</fieldset>
    <div class="date-size"><label>Fecha<input type="date" min="${today}" name="day"></label>
    <label>Invitados<input type="number" min="1" inputmode="numeric" name="guests" placeholder="Ej. 50"></label></div>
    <label>Detalles<textarea rows="2" maxlength="380" name="notes" placeholder="Sabores, colores o tema del evento…"></textarea></label>
    <p class="hint">Podrás revisar el mensaje en WhatsApp antes de enviarlo. El taller confirma precio y disponibilidad.</p>
    <button class="btn" type="submit">${icon('wa')}Continuar a WhatsApp</button>
  </form>`);
  $('eventForm').onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(e.target),services=data.getAll('service');
    const parts=['Hola, me gustaría cotizar postres para '+event.request+'.'];
    if(services.length)parts.push('Me interesa '+services.join(', ')+'.');
    if(data.get('day'))parts.push('Fecha del evento: '+new Date(data.get('day')+'T12:00:00').toLocaleDateString('es-MX',{dateStyle:'long'}));
    if(data.get('guests'))parts.push('Invitados: '+data.get('guests'));
    if(data.get('notes').trim())parts.push(data.get('notes').trim());
    parts.push('¿Me confirman disponibilidad y precio?');
    window.open(wa(parts.join('\n')),'_blank','noopener,noreferrer');
  };
}

const rail=$('rail'),gallery=qa('figure',rail);
function shiftGallery(dir){
  rail.scrollBy({left:dir*(gallery[1].offsetLeft-gallery[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function updateGallery(){
  $('pprev').disabled=rail.scrollLeft<2;
  $('pnext').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;
}
$('pprev').onclick=()=>shiftGallery(-1);
$('pnext').onclick=()=>shiftGallery(1);
rail.addEventListener('scroll',updateGallery,{passive:true});
window.addEventListener('resize',updateGallery);
updateGallery();
const arrowDir=e=>e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
rail.onkeydown=e=>{if(arrowDir(e)){e.preventDefault();shiftGallery(arrowDir(e))}};
function lightbox(i){
  openModal(`<img id="realPhoto" alt="">
    <div class="gallery-foot"><button class="round" aria-label="Imagen anterior">${icon('left')}</button>
    <div aria-live="polite"><h2 id="modalTitle"></h2><p id="photoText"></p></div>
    <button class="round" aria-label="Imagen siguiente">${icon('right')}</button></div>`,'photo-view');
  function move(d){
    i=(i+d+gallery.length)%gallery.length;
    const card=gallery[i], img=card.querySelector('img');
    $('realPhoto').src=img.src;$('realPhoto').alt=img.alt;
    $('modalTitle').textContent=card.querySelector('b').textContent;
    $('photoText').textContent=card.querySelector('span').textContent;
  }
  move(0);
  qa('.gallery-foot button').forEach((b,i)=>b.onclick=()=>move(i?1:-1));
  const keyboard=e=>{if(arrowDir(e)){e.preventDefault();move(arrowDir(e))}};
  modal.addEventListener('keydown',keyboard);
  modal.addEventListener('close',()=>modal.removeEventListener('keydown',keyboard),{once:true});
}
gallery.forEach((f,i)=>f.querySelector('button').onclick=()=>lightbox(i));
$('example').innerHTML=cakeSVG({sabor:4,color:2,pisos:1,deco:new Set(['Fresas','Macarons','Perlas','Rosetas de betún']),msg:'¡Feliz cumple, Ana!',mlugar:'frente',vista:'tres'},CFG);
