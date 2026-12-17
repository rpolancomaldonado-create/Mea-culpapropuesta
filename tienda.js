'use strict';
const $ = id => document.getElementById(id);
const qa = (q,el=document) => Array.from(el.querySelectorAll(q));
const esc = x => String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = name => `<svg class="ico" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const wa = msg => 'https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
const link = (msg, label) => `<a class="btn" target="_blank" rel="noopener" href="${wa(msg)}">${icon('wa')}${esc(label)}</a>`;
const modal=$('modal'), inside=$('inside');
function openModal(html,kind=''){
  modal.className=kind; inside.innerHTML=html;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
}
modal.querySelector('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal && !inside.contains(e.target))modal.close()};
modal.onclose=()=>{if(!modal.open)inside.replaceChildren()};
let toastTimer;
function notify(msg){
  clearTimeout(toastTimer);$('toast').textContent=msg;$('toast').classList.add('show');
  toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2700);
}
const saved = (k,d)=>{try{return JSON.parse(localStorage.getItem('mc-'+k))??d}catch{return d}};
function storeLocal(k,v){try{localStorage.setItem('mc-'+k,JSON.stringify(v))}catch{}}
qa('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
$('phone').textContent=WA.slice(2).replace(/(\d{2})(\d{4})(\d{4})/,'$1 $2 $3');
function setDark(dark){
  document.documentElement.classList.toggle('dark',dark);
  $('theme').innerHTML=icon(dark?'sun':'moon');
  $('theme').setAttribute('aria-label',dark?'Activar modo claro':'Activar modo oscuro');
  storeLocal('dark',dark);
}
setDark(saved('dark',false));
$('theme').onclick=()=>setDark(!document.documentElement.classList.contains('dark'));
function menu(open){
  $('nav').classList.toggle('open',open);
  $('menu').setAttribute('aria-expanded',open);
  $('menu').innerHTML=icon(open?'close':'menu');
}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu')&&$('nav').classList.contains('open'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){menu(false);$('menu').focus()}});
function markNav(){
  $('cabecera').classList.toggle('raised',scrollY>12);
  if($('studio'))return;
  let current=qa('#nav a').filter(a=>a.hash&&$(a.hash.slice(1))?.getBoundingClientRect().top<=140).pop();
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)current=qa('#nav a').pop();
  qa('#nav a').forEach(a=>a.classList.toggle('current',a===current));
}
addEventListener('scroll',markNav,{passive:true});markNav();

if(document.querySelector('.hero')){
const hero = document.querySelector('.hero'), shots=qa('.views img'), dots=qa('#dots button');
let slide=0;
function changeSlide(n){
  slide=(n+3)%3;
  shots.forEach((img,i)=>{
    img.classList.toggle('on',slide===i);
    img.setAttribute('aria-hidden',slide!==i);
    dots[i].setAttribute('aria-pressed',slide===i);
  });
  hero.style.setProperty('--tint',['#fac2c2','#dfc9e9','#ffdf9c'][slide]);
  hero.style.setProperty('--mood',['var(--mant)','var(--rosa)','var(--lav)'][slide]);
}
dots.forEach((b,i)=>b.onclick=()=>changeSlide(i));
$('prev').onclick=()=>changeSlide(slide-1);$('next').onclick=()=>changeSlide(slide+1);
let touch;
hero.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
hero.addEventListener('touchend',e=>{
  if(!touch)return;
  let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>48&&Math.abs(dy)<Math.abs(dx)*.65)changeSlide(slide+(dx<0?1:-1));
  touch=null;
},{passive:true});

}
// Las portadas ilustrativas solo corresponden a las recetas locales conocidas.
const key = s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
const covers = ['fresa',0,1,'zanahoria',2,'durazno',3,4,5,null,null];
const originals = [9,1,2,6,4,8,7,0,5,3,10].map((i,j)=>({...LOCAL[i],cover:covers[j]}));
let items=originals, category='', full=false;
let bag=saved('pedido',[]);
if(!Array.isArray(bag))bag=[];
function safePhoto(url){
  const u=String(url||'').trim(),g=u.match(/(?:\/d\/|id=)([\w-]{20,})/);
  if(g&&/^https:\/\/drive\.google\.com\//i.test(u))return 'https://drive.google.com/thumbnail?id='+g[1]+'&sz=w900';
  return /^(?:https:\/\/|(?:\.\/)?fotos\/)[^\s<>]+$/i.test(u)?u:'';
}
function picture(p,real=false){
  const src=safePhoto(p.foto), c=p.cover;
  let media=src?`<img alt="${esc(p.nombre)}" loading="lazy" referrerpolicy="no-referrer" src="${esc(src)}">`:'';
  if(!real && c!=null){
    media=typeof c==='number'?`<img alt="" class="sheet" src="assets/postre-${c}.webp">`:`<img alt="" class="banner" src="assets/${c}.webp">`;
  }
  return `<span class="pic"><img src="slice.png" class="em" alt="">${media}</span>`;
}
document.addEventListener('error',e=>{
  let t=e.target;
  if(t.tagName==='IMG'&&t.closest('.pic')&&!t.classList.contains('em')){
    t.remove(); if($('photoNote'))$('photoNote').textContent='Consulta las fotos disponibles por WhatsApp.';
  }
},true);
function price(p){
  let t=String(p.precio||'').trim();
  if(!t)return '';
  const m=t.match(/^(?:MXN\s*)?\$?\s*([\d,]+(?:\.\d+)?)\s*(?:MXN\b)?(.*)$/i);
  if(m){
    const n=Number(m[1].replaceAll(',','')); if(!n)return '';
    t='$'+n.toLocaleString('es-MX',{maximumFractionDigits:2})+' MXN '+m[2].trim();
  }
  return `<span class="price">${esc(t)}</span>`;
}
function catalog(){
  const cats=[...new Set(items.map(p=>p.categoria).filter(Boolean))];
  if(!cats.includes(category))category='';
  $('cats').innerHTML=['',...cats].map((c,i)=>`<button aria-pressed="${c===category}" data-id="${i}">${esc(c||'Todo')}</button>`).join('');
  $('cats').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;category=cats[+b.dataset.id-1]||'';full=false;catalog();
    $('cats').children[+b.dataset.id].focus({preventScroll:true});
  };
  const list=items.filter(i=>!category||i.categoria===category);
  const shown=full||category?list:list.slice(0,6);
  $('more').hidden=shown.length===list.length;
  $('grid').innerHTML=shown.map(p=>{
    const i=items.indexOf(p);
    return `<article>
      <button class="product-image" data-p="${i}" aria-label="Ver ${esc(p.nombre)}">${picture(p)}</button>
      <div class="info"><button class="round add" aria-label="Agregar ${esc(p.nombre)} al pedido" data-add="${i}">${icon('plus')}</button>
      <h3><button class="name" data-p="${i}">${esc(p.nombre)}</button></h3><p>${esc(p.descripcion)}</p>${price(p)}</div>
    </article>`;
  }).join('')||'<p>Por ahora no hay productos disponibles en el catálogo.</p>';
  $('recreations').hidden=!shown.some(p=>p.cover!=null);
}
if($('grid')){
$('grid').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-p'))detail(items[+b.dataset.p]);
  else addItem(items[+b.dataset.add],1);
};
$('more').onclick=()=>{full=true;catalog();const target=$('grid').children[6];target?.querySelector('button').focus({preventScroll:true});target?.scrollIntoView({block:'start'})};
}
function counter(n,label){
  return `<div class="qty"><button class="round" data-action="menos" aria-label="Quitar uno de ${esc(label)}">${icon('minus')}</button><output>${n}</output><button class="round" data-action="mas" aria-label="Añadir uno de ${esc(label)}">${icon('plus')}</button></div>`;
}
function detail(p){
  const preset=PRESETS.findIndex(r=>key(r.n)===key(p.nombre));
  openModal(`${picture(p,true)}<div class="pad"><span class="eyebrow">${esc(p.categoria)}</span>
  <h2 id="modalTitle">${esc(p.nombre)}</h2><p>${esc(p.descripcion)}</p>${price(p)}
  <p id="photoNote" class="hint">${safePhoto(p.foto)?'Foto del taller de Mea Culpa.':'Pregunta por los diseños disponibles.'} Confirmamos precio y disponibilidad por WhatsApp.</p>
  <div class="qty-row">Cantidad ${counter(1,p.nombre)}</div>
  <div class="dialog-main"><button id="put" class="btn">${icon('bag')}Agregar al pedido</button><a class="btn outline" target="_blank" rel="noopener" id="single">${icon('wa')}Cotizar por WhatsApp</a>
  ${preset<0?'':'<button id="choose" class="textbtn">Personalizar este pastel</button>'}</div></div>`,'detail');
  let n=1;
  function update(){
    inside.querySelector('output').value=n;
    inside.querySelector('[data-action=menos]').disabled=n<=1;
    $('single').href=wa(`Hola, me interesa ${p.nombre} (cantidad: ${n}). ¿Me pueden confirmar el precio y la disponibilidad?`);
  }
  update();inside.querySelector('.qty').onclick=e=>{
    const b=e.target.closest('button');if(b){n=Math.max(1,n+(b.dataset.action==='mas'?1:-1));update()}
  };
  $('put').onclick=()=>{addItem(p,n);openBag();modal.querySelector('.close').focus({preventScroll:true})};
  if(preset>=0)$('choose').onclick=()=>{modal.close();location.href='disena.html?pastel='+preset};
}
function addItem(p,n){
  const row=bag.find(r=>r.nombre===p.nombre);if(row)row.n+=n;else bag.push({nombre:p.nombre,n});
  updateCount();notify('Agregaste '+p.nombre.toLowerCase()+' a tu pedido');
}
function updateCount(){
  const total=bag.reduce((a,b)=>a+b.n,0);
  $('count').hidden=!total;$('count').textContent=total>99?'99+':total;
  $('bag').setAttribute('aria-label',`Ver mi pedido, ${total} productos`);
  storeLocal('pedido',bag);
}
function openBag(){
  const body=bag.length?bag.map((r,i)=>{
    const p=items.find(p=>p.nombre===r.nombre);
    return `<div class="order-line" data-row="${i}">${p?picture(p):''}<b>${esc(r.nombre)}</b>${counter(r.n,r.nombre)}</div>`;
  }).join(''):'<p>Aún no has agregado productos. Elige tus favoritos del catálogo.</p>';
  const msg='Hola, me gustaría cotizar este pedido de Mea Culpa:\n'+bag.map(r=>'• '+r.n+' × '+r.nombre).join('\n')+'\n¿Me confirman el precio y la disponibilidad?';
  openModal(`<div class="pad"><h2 id="modalTitle">Mi pedido</h2>${body}
  <div class="dialog-main">${bag.length?'<p class="hint">Al restar la última unidad, el producto se quita del pedido. Confirma el precio y la fecha con el taller.</p>'+link(msg,'Cotizar por WhatsApp'):''}
  <a class="btn outline" id="browse" href="#catalogo">${bag.length?'Seguir eligiendo':'Ver catálogo'}</a></div></div>`);
  if(!$('grid'))$('browse').href='index.html#catalogo';
  $('browse').onclick=()=>modal.close();
  qa('[data-row]',inside).forEach((line,i)=>line.onclick=e=>{
    const btn=e.target.closest('button');if(!btn)return;
    const action=btn.dataset.action;
    bag[i].n+=action==='mas'?1:-1;
    if(bag[i].n<1)bag.splice(i,1);
    let offset=modal.scrollTop;updateCount();openBag();modal.scrollTop=offset;
    inside.querySelector(`[data-row="${i}"] [data-action="${action}"]`)?.focus({preventScroll:true});
  });
}
$('bag').onclick=openBag;
updateCount();if($('grid'))catalog();
addEventListener('pageshow',()=>{const last=saved('pedido',bag);if(Array.isArray(last)){bag=last;updateCount()}});

const parseCSV = t => {const r=[];let row=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'&&t[i+1]=='"'){f+='"';i++}else if(c=='"')q=false;else f+=c}else if(c=='"')q=true;else if(c==','){row.push(f);f=''}else if(c=='\n'){row.push(f);r.push(row);row=[];f=''}else if(c!='\r')f+=c}if(f||row.length){row.push(f);r.push(row)}const h=r.shift().map(x=>x.normalize('NFD').replace(/[̀-ͯ]/g,'').trim().toLowerCase());return r.map(x=>Object.fromEntries(h.map((k,j)=>[k,(x[j]||'').trim()])))};

// Si la hoja no responde o cambia de formato se conserva el catálogo de respaldo.
function fromSheet(csv){
  if(!/nombre/i.test(csv.split('\n')[0])) return;
  const rows=parseCSV(csv).filter(r=>r.nombre);
  if(!rows.length)return;
  const valid=rows.filter(r=>!/^no\b|^false$|^0$/i.test(r.disponible||'sí'));
  const products=valid.map(r=>{
    const old=originals.find(p=>key(p.nombre)===key(r.nombre));
    let foto=safePhoto(r.foto||r.imagen)||old?.foto;
    return {...r,foto,categoria:r.categoria||old?.categoria||'Otros',descripcion:r.descripcion||old?.descripcion||'',cover:foto===old?.foto?old?.cover:null};
  });
  const priority=new Map(originals.map((item,i)=>[key(item.nombre),i]));
  const rank=item=>priority.get(key(item.nombre))??1000;
  items=products.sort((a,b)=>rank(a)-rank(b));
  if($('grid'))catalog();
}
if(SHEET_CSV)fetch(SHEET_CSV,{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.ok?r.text():'').then(fromSheet).catch(()=>{});
