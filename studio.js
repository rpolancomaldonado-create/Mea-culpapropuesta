'use strict';
const steps=['Base','Decoración','Detalles','Resumen'];
const floorName=i=>i===0?'1 piso':(i+1)+' pisos';
const suggest=n=>n<=20?0:n<=50?1:2;
const freshCake=()=>({sabor:4,color:0,pisos:0,personas:12,deco:new Set(PRESETS[2].deco),img:null,lugar:'frente',mlugar:'frente',vista:'tres',msg:'',fecha:'',nota:'',corte:false,enfoque:false,proporcion:1,auto:true});
let cake=freshCake(),page=0,uploading=false;
const fields=$('fields');
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Mexico_City'}).format(new Date());
const readable=v=>new Date(v+'T12:00:00').toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'});
function presetForCake(){
  return PRESETS.findIndex(p=>p.sabor===cake.sabor && p.color===cake.color && p.deco.length===cake.deco.size && p.deco.every(d=>cake.deco.has(d)));
}
function applyPreset(i){
  const p=PRESETS[i];
  Object.assign(cake,{sabor:p?.sabor??3,color:p?.color??0,deco:new Set(p?.deco||[]),corte:false,enfoque:false});
}
const presetId=new URLSearchParams(location.search).get('pastel');
if(presetId!==null&&/^\d+$/.test(presetId)&&PRESETS[+presetId])applyPreset(+presetId);
function showMessage(){
  cake.corte=false;cake.enfoque=false;
  cake.vista=cake.msg.trim()?({arriba:'arriba',plato:'tres',frente:'frente',topper:'frente'})[cake.mlugar]:'tres';
}
const cameraLabel={arriba:'Vista desde arriba',frente:'Acercamiento al frente',topper:'Topper de frente'};
const description=()=>CFG.sabor[cake.sabor][0]+' · '+cake.personas+' personas · '+floorName(cake.pisos);
function showDrawing(target){
  const angle=cake.corte?'corte':cake.enfoque?'logo-'+cake.lugar:cake.vista;
  const changed=target.dataset.angle && target.dataset.angle!==angle;
  target.innerHTML=cakeSVG(cake,CFG);
  if(changed && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    target.firstElementChild.animate([{opacity:.38,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],
        {duration:335,easing:'cubic-bezier(.18,.72,.26,1)'});
  }
  target.dataset.angle=angle;
}
function drawCake(){
  if(!cake.img||cake.corte)cake.enfoque=false;
  showDrawing($('cake'));
  const overhead=!cake.corte&&(cake.enfoque?cake.lugar==='arriba':cake.vista==='arriba');
  const hiddenParts=[];
  if(overhead&&cake.msg.trim()&&['frente','topper'].includes(cake.mlugar))hiddenParts.push('la frase');
  if(overhead&&cake.img&&cake.lugar!=='arriba')hiddenParts.push('la imagen');
  $('caption').textContent=hiddenParts.length?'Elige Frente para ver '+hiddenParts.join(' y ')+'.':cake.enfoque?cameraLabel[cake.lugar]:description();
  const active=cake.corte?'corte':cake.enfoque?'logo':cake.vista;
  if($('bigCake'))showDrawing($('bigCake'));
  for(const panel of qa('#view,#bigView')){
    panel.querySelector('[data-view=logo]').hidden=!cake.img;
    qa('[data-view]',panel).forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===active));
  }
}
function connectViews(panel){
  qa('[data-view]',panel).forEach(b=>b.onclick=()=>{
    const v=b.dataset.view;cake.corte=v==='corte';cake.enfoque=v==='logo';
    if(!cake.corte&&!cake.enfoque)cake.vista=v;
    drawCake();
  });
}
connectViews($('view'));
// Si se eligió la ubicación al final de la página, vuelve a mostrar la cámara.
function frameDetail(where='locations'){
  requestAnimationFrame(()=>{
    const bar=$('cabecera').getBoundingClientRect().bottom;
    const canvas=$('cake').getBoundingClientRect();
    const locations=$(where)?.getBoundingClientRect();
    const mobile=matchMedia('(max-width:800px)').matches;
    if(mobile && locations){
      const preview=document.querySelector('.preview').getBoundingClientRect();
      const dy=locations.top-(bar+preview.height+16);
      if(canvas.top<bar-2||locations.bottom>innerHeight-16||locations.top<bar+preview.height)
        window.scrollBy({top:dy,behavior:'instant'});
    }else if(canvas.top<bar-2||canvas.bottom>innerHeight){
      $('studio').scrollIntoView({block:'start',behavior:'instant'});
      if(locations&&$(where).getBoundingClientRect().bottom>innerHeight-8)
        $(where).scrollIntoView({block:'nearest',behavior:'instant'});
    }
  });
}
function choice(field,val,label,content='',className=''){
  const on=field==='deco'?cake.deco.has(val):field==='preset'?val===presetForCake() && val>=0:cake[field]===val;
  return `<button class="opt ${className}" data-field="${field}" data-val="${esc(val)}" aria-pressed="${on}">${content}<span>${esc(label)}</span></button>`;
}
const group=(title,html,cls='')=>`<fieldset><legend>${title}</legend><div class="opts ${cls}">${html}</div></fieldset>`;
function presets(){
  return group('Inspírate en los pasteles de la casa',[2,0,1,3].map(i=>{
    const p=PRESETS[i],prod=originals.find(x=>x.nombre===p.n);
    return choice('preset',i,p.n.replace('Pastel de ',''),picture(prod),'recipe');
  }).join(''),'recipes');
}
function recommendation(){
  const r=suggest(cake.personas);
  return r===cake.pisos?'Tamaño sugerido para tu número de invitados.':`Para ${cake.personas} personas sugerimos ${floorName(r)}. <button id="suggest">Usar sugerencia</button>`;
}
function baseStep(){
  return presets()+`<button id="plain" class="textbtn">Empezar sin adornos</button>`+
  group('Sabor del pan',CFG.sabor.map(([name,color],i)=>choice('sabor',i,name,`<i class="taste" style="--color:${color}"></i>`)).join(''),'flavours')+
  `<div class="guest"><label for="guests">Personas</label><div class="qty"><button class="round" id="fewer" aria-label="Una persona menos">${icon('minus')}</button><input type="number" inputmode="numeric" id="guests" min="8" max="100" value="${cake.personas}" aria-describedby="guesthelp"><button class="round" id="extra" aria-label="Una persona más">${icon('plus')}</button></div></div>
  <input id="range" aria-label="Número de personas" type="range" min="8" max="100" value="${cake.personas}"><div class="limits" id="guesthelp"><span>8</span><span>100</span></div>`+
  group('Pisos',CFG.pisos.map((n,i)=>choice('pisos',i,floorName(i),`<span class="layers" aria-hidden="true">${'<i></i>'.repeat(n)}</span>`)).join(''),'levels')+
  `<p class="hint" id="rec">${recommendation()}</p>`;
}
function decoStep(){
  return group('Color de la cobertura',CFG.color.map(([name,color],i)=>choice('color',i,name,`<i class="color" style="background:${color}">${icon('check')}</i>`,'swatch')).join(''),'colors')+
    `<div class="subhead"><b>Adornos</b><button class="textbtn" id="clear">Quitar todos</button></div><p class="hint" id="chosen">Puedes combinar varios adornos.</p>`+
    CFG.deco.map(([area,ds])=>group(area,ds.map(d=>choice('deco',d,d,icon('check'))).join(''),'decorations')).join('');
}
function detailsStep(){
  return `<h3>El toque personal</h3><p class="hint">Todos los detalles de este paso son opcionales.</p>
  <label class="field">Dedicatoria en el pastel <span id="letters">${cake.msg.length}/28</span><input type="text" id="msg" maxlength="28" value="${esc(cake.msg)}" placeholder="¡Feliz cumple, Ana!"></label>
  <div id="messagePlace" ${cake.msg.trim()?'':'hidden'}>${group('Ubicación de la dedicatoria',CFG.mlugar.map(([v,t])=>choice('mlugar',v,t)).join(''),'message-positions')}</div>
  <label class="field">Fecha del evento<input type="date" min="${today()}" value="${esc(cake.fecha)}" id="fecha"></label>
  <div class="imageField"><b>Tu foto o logo</b>
  <input id="file" type="file" accept="image/png,image/jpeg,image/webp" hidden>
  <div class="upload">${cake.img?'<img alt="Vista de tu imagen" src="'+cake.img+'">':''}<button class="btn outline" id="upload">${icon('pic')}${cake.img?'Cambiar':'Subir imagen'}</button>${cake.img?'<button class="textbtn" id="remove">Quitar</button>':''}</div>
  <p class="hint" id="uploadNote" role="status">JPG, PNG o WebP de hasta 12 MB. La imagen se queda en tu dispositivo. Adjunta el original al chat para cotizar la impresión en papel comestible.</p>
  ${cake.img?'<div id="locations">'+group('Ubicación de la imagen',CFG.lugar.map(([v,t])=>choice('lugar',v,t)).join(''),'positions')+'</div>':''}</div>
  <label class="field">Notas para el taller<textarea id="nota" rows="2" maxlength="240" placeholder="Tema, colores o algún detalle especial…">${esc(cake.nota)}</textarea></label>`;
}
function rows(){
  return [['Sabor',CFG.sabor[cake.sabor][0],0],['Tamaño',cake.personas+' personas · '+floorName(cake.pisos),0],['Cobertura',CFG.color[cake.color][0],1],['Adornos',[...cake.deco].join(', ')||'Sin adornos',1],
    ['Dedicatoria',cake.msg.trim()&&'“'+cake.msg.trim()+'” · '+CFG.mlugar.find(v=>v[0]===cake.mlugar)[1],2],['Imagen',cake.img?CFG.lugar.find(v=>v[0]===cake.lugar)[1]+' (adjunto el original en el chat)':null,2],['Fecha',cake.fecha&&readable(cake.fecha),2],['Notas',cake.nota.trim(),2]].filter(r=>r[1]);
}
function quote(){
  return 'Hola, diseñé mi pastel en la página de Mea Culpa.\n\n'+rows().map(r=>'• '+r[0]+': '+r[1]).join('\n')+'\n\n¿Me confirman el precio y la disponibilidad?';
}
function summaryStep(){
  return `<h3>Tu pastel</h3><p class="hint">Revisa cada detalle antes de pedir la cotización.</p>
  <dl>${rows().map(([label,v,n])=>`<div><dt>${label}</dt><dd>${esc(v)}</dd><button class="round" data-edit="${n}" aria-label="Editar ${label}">${icon('edit')}</button></div>`).join('')}</dl>
  <div class="summaryActions"><button class="textbtn" id="save">${icon('save')}Guardar diseño</button><button class="textbtn" id="copy">${icon('copy')}Copiar resumen</button></div>
  <p class="hint" id="saveMsg" role="status">Se abrirá WhatsApp con el resumen listo. ${cake.img?'Adjunta tu imagen original en el chat.':'Si quieres incluir la imagen del diseño, descárgala y adjúntala al chat.'} El taller confirmará tu pedido.</p>`;
}
function sync(){
  qa('[data-field]',fields).forEach(b=>{
    const f=b.dataset.field,v=b.dataset.val;
    b.setAttribute('aria-pressed', f==='deco'?cake.deco.has(v):f==='preset'?+v===presetForCake():String(cake[f])===v);
  });
  if($('rec'))$('rec').innerHTML=recommendation();
  if($('clear')){
    $('clear').disabled=!cake.deco.size;
    $('chosen').textContent=cake.deco.size?cake.deco.size+(cake.deco.size===1?' adorno elegido':' adornos elegidos')+' · Combina los que quieras.':'Sin adornos. Puedes combinar varios.';
  }
  if($('range')){
    $('range').value=cake.personas;$('fewer').disabled=cake.personas<=8;$('extra').disabled=cake.personas>=100;
  }
  drawCake();
}
function render(){
  $('steps').innerHTML=steps.map((s,i)=>`<button data-step="${i}" ${page===i?'aria-current="step"':''}><span>${i+1}</span>${s}</button>`).join('');
  fields.innerHTML=[baseStep,decoStep,detailsStep,summaryStep][page]();
  $('back').hidden=!page;
  $('continue').hidden=page===3;
  $('continue').textContent=page===2?'Ver resumen':'Continuar';
  $('quoteLink')?.remove();
  if(page===3){$('continue').insertAdjacentHTML('afterend',link(quote(),'Cotizar por WhatsApp'));$('continue').nextElementSibling.id='quoteLink'}
  if(!page)guestEvents();
  if(page===2)detailEvents();
  if(page===3){$('save').onclick=saveDesign;$('copy').onclick=copyQuote}
  sync();
}
function go(n){
  if(uploading||n===page)return;
  if(page===0&&$('guests'))setGuests($('guests').value);
  if(page===2&&n>2&&!$('fecha').reportValidity())return;
  if(page===2&&n<2&&!$('fecha').validity.valid)cake.fecha='';
  if(n!==0)cake.corte=false;
  if(n===3)cake.vista='tres';
  cake.enfoque=n===2&&!!cake.img;
  page=n;render();
  $('steps').children[page].focus({preventScroll:true});
  $('studio').scrollIntoView({block:'start'});
}
$('steps').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.step)};
$('back').onclick=()=>go(page-1);$('continue').onclick=()=>go(page+1);
fields.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-edit')){go(+b.dataset.edit);return}
  const f=b.dataset.field,v=b.dataset.val;
  if(b.id==='plain')applyPreset(-1);
  else if(b.id==='suggest'){cake.pisos=suggest(cake.personas);cake.auto=true}
  else if(b.id==='clear'){cake.deco.clear();cake.corte=false}
  else if(f==='preset')applyPreset(+v);
  else if(f==='deco'){cake.deco.has(v)?cake.deco.delete(v):cake.deco.add(v);cake.corte=false}
  else if(f==='sabor'){cake.sabor=+v;cake.corte=true}
  else if(f==='pisos'){cake.pisos=+v;cake.auto=false}
  else if(f==='color'){cake.color=+v;cake.corte=false}
  else if(f==='mlugar'){cake.mlugar=v;showMessage()}
  else if(f==='lugar'){cake.lugar=v;cake.corte=false}
  else return;
  cake.enfoque=f==='lugar';
  sync();
  if(cake.enfoque)frameDetail();
  if(f==='mlugar')frameDetail('messagePlace');
});
function setGuests(v,edit=false){
  const x=Math.max(8,Math.min(100,Math.round(Number(v)||cake.personas)));
  cake.personas=x;cake.enfoque=false;
  if(!edit)$('guests').value=x;
  if(cake.auto)cake.pisos=suggest(x);
  sync();
}
function guestEvents(){
  $('range').oninput=e=>setGuests(e.target.value);
  $('guests').oninput=e=>{if(e.target.validity.valid&&e.target.value)setGuests(e.target.value,true)};
  $('guests').onchange=e=>setGuests(e.target.value);
  $('guests').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
  $('fewer').onclick=()=>setGuests(cake.personas-1);
  $('extra').onclick=()=>setGuests(cake.personas+1);
}
function detailEvents(){
  $('msg').oninput=e=>{cake.msg=e.target.value;$('letters').textContent=cake.msg.length+'/28';$('messagePlace').hidden=!cake.msg.trim();showMessage();drawCake()};
  $('fecha').oninput=e=>cake.fecha=e.target.value;
  $('nota').oninput=e=>cake.nota=e.target.value;
  $('upload').onclick=()=>$('file').click();
  $('file').onchange=async e=>{
    const f=e.target.files[0];if(!f)return;
    const status=$('uploadNote');e.target.value='';
    if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>12*1024*1024){
      status.textContent='Elige una imagen JPG, PNG o WebP de hasta 12 MB.';return;
    }
    uploading=true;$('upload').disabled=true;$('continue').disabled=true;status.textContent='Preparando tu imagen…';
    const url=URL.createObjectURL(f);
    try{
      const img=new Image();img.src=url;await img.decode();
      const c=document.createElement('canvas'),scale=Math.min(1,840/Math.max(img.naturalWidth,img.naturalHeight));
      c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      cake.img=c.toDataURL('image/png');cake.proporcion=c.width/c.height;cake.corte=false;cake.enfoque=true;render();frameDetail();
    }catch{status.textContent='No pudimos abrir la imagen. Intenta con otro archivo.'}
    finally{URL.revokeObjectURL(url);uploading=false;$('upload').disabled=false;$('continue').disabled=false}
  };
  if($('remove'))$('remove').onclick=()=>{if(uploading)return;cake.img=null;cake.proporcion=1;cake.lugar='frente';cake.corte=false;cake.enfoque=false;render()};
}
$('reset').onclick=()=>{
  if(uploading)return;
  openModal(`<div class="pad"><h2 id="modalTitle">¿Volver al inicio?</h2><p>Se borrarán los cambios de este pastel, incluida la imagen que hayas subido.</p><div class="dialog-main"><button class="btn" id="restart">Reiniciar diseño</button><button class="btn outline" id="cancel">Seguir diseñando</button></div></div>`);
  $('restart').onclick=()=>{cake=freshCake();page=0;render();modal.close();$('studio').scrollIntoView()};
  $('cancel').onclick=()=>modal.close();
};
$('expand').onclick=()=>{
  openModal(`<h2 id="modalTitle">Tu diseño</h2><div id="bigCake" class="canvas"></div>
  <div id="bigView" class="switch" role="group" aria-label="Vista ampliada">
    ${$('view').innerHTML}
  </div>`,'zoom');
  connectViews($('bigView'));drawCake();
};
async function copyQuote(){
  try{await navigator.clipboard.writeText(quote());$('copy').innerHTML=icon('check')+'Copiado'}
  catch{
    openModal(`<div class="pad"><h2 id="modalTitle">Copiar resumen</h2><textarea aria-label="Resumen del pastel" id="manual" rows="10" readonly>${esc(quote())}</textarea></div>`);
    $('manual').select();
  }
}
async function saveDesign(){
  const state={...cake,corte:false,vista:'tres'},urls=[];
  async function raster(enfoque,vista='tres'){
    const design=cakeSVG({...state,enfoque,vista},CFG).replace('<svg ','<svg width="1500" height="1320" ');
    const url=URL.createObjectURL(new Blob([design],{type:'image/svg+xml;charset=utf-8'}));
    urls.push(url);
    const image=new Image();image.src=url;await image.decode();
    return image;
  }
  const caption=description();
  try{
    const panels=[];
    if(state.img)panels.push({image:raster(true),title:cameraLabel[state.lugar]});
    if(state.msg.trim()&&state.mlugar==='arriba'&&(!state.img||state.lugar!=='arriba'))
      panels.push({image:raster(false,'arriba'),title:'Dedicatoria desde arriba'});
    const [image,...details]=await Promise.all([raster(false),...panels.map(p=>p.image)]);
    const canvas=document.createElement('canvas');canvas.width=1500;canvas.height=details.length?2130+580*(details.length-1):1670;
    const ctx=canvas.getContext('2d');ctx.fillStyle='#fff8ed';ctx.fillRect(0,0,1500,canvas.height);
    ctx.fillStyle='#46283f';ctx.font='bold 82px Fraunces, Georgia, serif';ctx.textAlign='center';
    ctx.fillText('Mea Culpa',750,129);ctx.font='bold 32px "DM Sans", sans-serif';ctx.fillText('R E P O S T E R Í A',750,189);
    ctx.drawImage(image,0,185,1500,1320);
    details.forEach((closeup,i)=>{
      const y=580*i;
      ctx.fillStyle=i?'#ebe4f3':'#f8dedd';if(ctx.roundRect){ctx.beginPath();ctx.roundRect(84,1495+y,1332,550,48);ctx.fill()}else ctx.fillRect(84,1495+y,1332,550);
      ctx.drawImage(closeup,110,1528+y,550,484);
      ctx.fillStyle='#46283f';ctx.font='bold 52px Fraunces, Georgia, serif';
      ctx.fillText(panels[i].title,1020,1725+y,670);
      ctx.font='bold 34px "DM Sans", sans-serif';ctx.fillText(i?state.msg.trim():caption,1020,1815+y,666);
    });
    if(!details.length){
      ctx.font='bold 44px "DM Sans", sans-serif';ctx.fillText(caption,750,1570);
    }
    ctx.font='32px "DM Sans", sans-serif';ctx.fillText('Diseño ilustrativo',750,canvas.height-38);
    const blob=await new Promise(done=>canvas.toBlob(done,'image/png'));
    if(!blob)throw Error('PNG');
    const png=URL.createObjectURL(blob),name='Mi-pastel-Mea-Culpa.png';
    openModal(`<div class="pad"><h2 id="modalTitle">Guarda tu diseño</h2>
      <img class="export" src="${png}" alt="Tu pastel personalizado de Mea Culpa">
      <div class="dialog-main"><a class="btn" href="${png}" download="${name}">${icon('save')}Descargar PNG</a>
      <button id="shareFile" class="btn outline" hidden>Compartir diseño</button>
      <p class="hint">En tu celular también puedes mantener presionada la imagen para guardarla o compartirla.</p></div></div>`);
    modal.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(png),2000),{once:true});
    const file=new File([blob],name,{type:'image/png'});
    if(navigator.canShare?.({files:[file]})){
      $('shareFile').hidden=false;
      $('shareFile').onclick=async()=>{
        try{await navigator.share({files:[file],title:'Mi pastel de Mea Culpa',text:quote()})}
        catch(error){if(error.name!=='AbortError')inside.querySelector('.hint').textContent='Descarga la imagen y compártela directamente desde tus archivos.'}
      };
    }
  }catch{if($('saveMsg'))$('saveMsg').textContent='El navegador no pudo descargar el diseño. Amplíalo para guardar una captura.'}
  finally{urls.forEach(url=>URL.revokeObjectURL(url))}
}
render();
