/* Mea Culpa — ilustración en capas. Un SVG autónomo por cada diseño. */
(() => {
  let serial = 0;
  window.cakeSVG = (st,CFG) => {
    const uid = 'mcCake' + (++serial) + '-';
    const esc = s => String(s ?? '').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));
    const rnd = k => {const v=Math.sin(73.951*k+7.71)*42861.81;return v-Math.floor(v)};
    const num = n => +n.toFixed(2);
    const times = (n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
    const rgb = h => [1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
    const mix = (a,b,t) => {
      const ca=rgb(a), cb=rgb(b);
      return '#'+ca.map((v,i)=>Math.round(v+(cb[i]-v)*t).toString(16).padStart(2,'0')).join('');
    };
    const tint = (c,n) => mix(c,n>0?'#fffdf5':'#491725',Math.abs(n));
    const ref = id => 'url(#'+uid+id+')';
    const P = (d,f,o=1)=>`<path d="${d}" fill="${f}" opacity="${o}"/>`;
    const L = (d,c,w=1,o=1)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" opacity="${o}"/>`;
    const E = (x,y,rx,ry,f,o=1)=>`<ellipse cx="${num(x)}" cy="${num(y)}" rx="${num(rx)}" ry="${num(ry)}" fill="${f}" opacity="${o}"/>`;
    const R = (x,y,w,h,r,f,o=1)=>`<rect x="${num(x)}" y="${num(y)}" width="${num(w)}" height="${num(h)}" rx="${num(r)}" fill="${f}" opacity="${o}"/>`;
    const G = (tr,art)=>`<g transform="${tr}">${art}</g>`;
    const move=(x,y)=>`translate(${num(x)} ${num(y)})`;
    const use = (id,x,y,s=1,a=0)=>`<use xlink:href="#${uid+"art-"+id}" transform="${move(x,y)} rotate(${num(a)}) scale(${num(s)})"/>`;
    let defs='';
    const object=(name,art)=>{defs+=`<g id="${uid+"art-"+name}">${art}</g>`};
    const grad = (id,colors,attr='',radial=false) => {
      const tag=radial?'radialGradient':'linearGradient';
      defs+=`<${tag} id="${uid+id}" ${attr}>${colors.map((col,i)=>{
        const [x,c,o=1] = Array.isArray(col)?col:[i/(colors.length-1),col];
        return `<stop offset="${num(x)}" stop-color="${c}" stop-opacity="${o}"/>`;
      }).join('')}</${tag}>`;
    };
    const vertical='x2="0" y2="1"',diag='x2="0.84" y2="1"';
    const shadow=(x,y,rx,ry,o=.42)=>E(x,y,rx,ry,ref('shade'),o);
    const pi=Math.PI,D=s=>st.deco.has(s);
    const [flavor,sponge]=CFG.sabor[st.sabor??0], [coat,C]=CFG.color[st.color??0];
    const count=CFG.pisos[st.pisos??0],cut=!!st.corte;
    const photo=typeof st.img==='string'&&/^data:image\/(?:png|jpe?g|webp|avif);base64,[A-Za-z0-9+/]+={0,2}$/i.test(st.img);
    const front=photo&&st.lugar==='frente'&&!cut,topper=photo&&st.lugar==='topper',print=photo&&st.lugar==='arriba';
    const message=cut?'':String(st.msg||'').trim().slice(0,60);
    const focus=photo&&!cut&&st.enfoque;
    const place=st.mlugar||'frente';
    const frontText=message&&place==='frente',topText=message&&place==='arriba';
    const plateText=message&&place==='plato',sign=message&&place==='topper';
    const reserved=print||topText,raised=topper||sign;
    const overheadView=!cut&&(focus?print:st.vista==='arriba');
    const headOn=!cut&&!focus&&st.vista==='frente';
    const pitch=headOn?.073:focus&&topper?.075:focus&&front?.205:topText?.35:.253;
    let captionRadius=0,logoY=0,logoR=0;
    const color=['#eb758d','#f1bd44','#75b8ad','#ae8dce','#fffbec','#c65266'];
    const topFruit=['Fresas','Duraznos','Zanahorias de fondant','Macarons','Flores'].filter(D);
    const glaze=D('Goteo de chocolate'),rosettes=D('Rosetas de betún');
    const post=sign&&D('Velas')?110:topFruit.length?101:68;
    const signH=sign?58:0;
    grad('shade',[[0,'#42162e',.84],[.52,'#4f2835',.55],[1,'#411433',0]],'',true);
    grad('porcelain',['#b99789',[.08,'#e0c2aa'],[.28,'#fff5d9'],[.39,'#fffdf4'],[.51,'#f7e8cb'],[.73,'#dfc3aa'],[.9,'#c6a594'],'#eacfb2']);
    grad('under',[[0,'#652f2d',.59],[.35,'#844f46',.25],[.83,'#b67159',0],[1,'#fff8e2',.4]],vertical);
    grad('plate',['#fff9e9','#f6e5cd','#d1b49b','#ffefd2','#e4c5aa'],vertical);
    grad('china',['#e9c5a4','#fff9ea','#fffceb','#f0d3b9'],diag);
    grad('gold',['#996436','#f3cc86','#fff1ac','#d29440','#ac6d33','#edd58b']);
    grad('cream',[-.19,-.065,.06,.31,.1,-.02,-.11,-.25,-.14].map(t=>tint(C,t)));
    grad('cap',[tint(C,.38),tint(C,.16),C,tint(C,-.074)],diag);
    grad('base',[[0,'#411531',.09],[.08,'#411531',0],[.65,'#411531',0],[.94,'#4a1220',.08],[1,'#461428',.19]],vertical);
    grad('pearl',['#ffffff','#fff4d8','#ddc2a5','#bd8876'],'cx=".33" cy=".3" r=".72"',true);

    // Pedestal de cerámica, con elipse de apoyo y filete dorado.
    const stand=()=>{
      const foot='M-93 108 C-92 99 -79 98 -63 94 Q-29 85 -28 65 Q-26 45 -82 35 L82 35 Q26 45 28 65 Q29 85 63 94 C79 98 92 99 93 108 C97 135 -97 135 -93 108Z';
      return shadow(25,113,192,26,.36)+shadow(1,111,112,21,.49)
        +E(0,111,91,18,ref('porcelain'))+E(0,112,91,16,ref('gold'))
        +P(foot,ref('porcelain'))+P(foot,ref('under'))
        +L('M-89 106 C-82 126 83 126 89 106','#fffdf1',2,.57)
        +L('M-26 76 C-32 89 -56 93 -67 98','#fffefb',3,.41)
        +E(0,41,151,27,ref('porcelain'))+E(0,39,156,26,ref('under'))
        +E(0,13,215,52,ref('porcelain'))+E(0,13,215,52,ref('under'))
        +E(0,6,222,54,ref('porcelain'))+E(0,6,222,53,ref('gold'))
        +E(0,3,223,53,ref('plate'))+E(0,0,222,51,ref('china'))
        +E(0,-1,214,48,ref('gold'),.78)+E(0,-1.2,212.4,47.3,ref('china'))
        +L('M-213 14 C-178 63 151 73 211 16','#fffdf9',2.6,.85);
    };

    // Elementos repetidos. Cada adorno se dibuja una vez y se instancia en perspectiva.
    if(D('Fresas')||D('Fresas en la base')){
      grad('fruit',['#ff8961','#fd4236','#da1431','#ac0324','#750e1e'],'cx=".32" cy=".24" r=".79"',true);
      grad('leaf',['#aac450','#5b972e','#226443','#245039'],diag);
      const berry=P('M0 20 C-5 20 -18 4 -18 -7 C-18 -16 -11 -21 -3 -19 C5 -21 17 -18 18 -8 C19 4 6 20 0 20Z',ref('fruit'))+
        times(7,j=>{
          const y=-14+5*j,n=6-Math.max(0,j-2),dx=(j<3?30:30-4*(j-2))/(n-1);
          return times(n,k=>{
            const x=(k-(n-1)/2)*dx+(j%2?.7:-.7),a=-(x*1.65);
            return G(move(x,y+1.45*rnd(j*6+k))+' rotate('+num(a)+')',E(.1,-.5,1.08,1.8,'#97062a',.48)+E(.04,.33,.62,1.16,'#ffde88',.93)+E(-.12,.7,.36,.52,'#fff7ca'));
          });
        })+P('M-15 -7 C-14 -13 -10 -15 -6 -14 Q-12 -11 -13 -5Z','#fff',.55)+
        E(-10,-5,1.7,1.45,'#fff',.7)+E(-12,0,.95,.93,'#fff',.68)+
        P('M0 -18 Q-5 -26 -15 -27 L-9 -21 Q-17 -23 -22 -16 Q-12 -18 -8 -16 L-12 -10 Q-4 -12 -1 -17 Q3 -12 9 -12 L7 -17 Q16 -15 20 -18 Q17 -22 9 -22 L13 -27 Q5 -26 0 -18Z',ref('leaf'))+
        L('M-1 -19 Q-3 -25 1 -30','#578638',2.6)+L('M-16 -19 Q-7 -21 0 -18 Q6 -20 14 -19','#c2d46a',1,.53);
      object('berry',berry);
    }
    if(D('Duraznos')){
      grad('peach',['#ffe49c','#ffbf35','#fc8f16','#d65d0c'],vertical);
      object('peach',P('M-26 -7 Q-14 0 -4 0 Q15 0 23 -11 Q27 -12 25 -7 C19 17 -14 23 -28 -4 Q-29 -9 -26 -7',ref('peach'))+
        L('M-24 -5 Q0 12 22 -8','#ffefac',2.2,.77)+L('M-19 1 Q-11 8 -4 8','#fff8c3',1.7,.73)+L('M-4 13 Q11 12 18 5','#ed6815',1.2,.56));
    }
    if(D('Zanahorias de fondant')){
      grad('carrot',['#fa7b10','#ffb64b','#f7850d','#cd4f09'],vertical);
      object('carrot',P('M-15 -8 Q-7 -10 24 -1 Q28 1 23 2 Q-9 10 -16 7 Q-22 1 -15 -8Z',ref('carrot'))+
        L('M-8 -7 q2 1 2 4 M0 6 l-1 -3 M8 -4 l.5 2 M17 2 l-1 -2','#a63b00',1.6,.49)+
        L('M-17 -1 Q-29 -3 -29 -9 M-17 0 L-32 1 M-17 1 Q-28 4 -26 9','#53943d',4)+
        L('M-17 -1 L-31 0','#bdd977',1.3,.86));
    }
    if(D('Macarons')){
      [color[0],color[2],color[3],color[1]].forEach((c,i)=>{
        grad('mac'+i,[tint(c,.64),tint(c,.13),c,tint(c,-.46)],'cx=".32" cy=".18" r=".88"',true);
        object('mac'+i, R(-20,-3,40,11,5,tint(c,-.52))+R(-19,-1,38,6,3,'#ffefd5')+
          P('M-22 7 C-20 20 18 21 22 7 Q22 3 19 4 Q0 10 -20 4Z',ref('mac'+i))+
          P('M-22 -3 C-21 -24 20 -24 22 -3 Q20 3 1 3 Q-22 3 -22 -3Z',ref('mac'+i))+
          times(14,k=>E(-19+k*2.92,-1.8+3.42*Math.sin(k*pi/13),1.9,1.5,tint(c,-rnd(k)*.35)))+
          L('M-14 -9 Q-9 -14 1 -14','#fff8f0',2,.46));
      });
    }
    if(D('Flores')){
      ['#fff9ec','#f999ab','#ccc1eb'].forEach((f,i)=>{
        grad('petal'+i,[tint(f,.76),f,tint(f,-.26)],vertical);
        object('flower'+i,times(7,k=>G('rotate('+num(k*360/7)+')',P('M0 1 C-20 -16 -5 -24 0 -19 C8 -25 16 -12 0 1',ref('petal'+i))+
          L('M-1 -5 Q-4 -11 -3 -14','#fffefc',1,.7)))+E(0,0,6,6,'#e69537')+
          times(9,k=>E(4*Math.cos(k*.698),4*Math.sin(k*.698),1.6,1.6,'#ffda6c'))+E(-1,-1,2.6,2.6,'#ffec9a'));
      });
    }
    if(rosettes){
      const c=tint(C,.48);
      grad('swirl',[tint(c,-.28),c,tint(c,.45),tint(c,-.21)],diag);
      grad('piped',[tint(c,-.37),tint(c,-.06),tint(c,.35),c],diag);
      object('rose',shadow(2,1.7,20,7,.47)+
        G('translate(0 -8) scale(1 .68)',E(0,0,16,16,tint(c,-.23))+
        times(9,k=>G('rotate('+k*40+')',P('M-1 3 C-11 2 -21 -8 -9 -15 C-5 -18 -2 -18 0 -18 Q-7 -11 0 3',ref('swirl'))))+
        G('translate(-1 -6) scale(.75)',times(7,k=>G('rotate('+num(k*360/7)+')',P('M0 1 C-11 0 -20 -10 -8 -15 L2 -17 Q-8 -10 0 1',ref('piped'))))))+
        P('M-9 -13 Q-10 -17 -3 -19 Q2 -20 1 -25 Q10 -20 8 -14 C6 -9 -7 -8 -9 -13',ref('swirl'))+L('M-5 -13 Q-6 -16 -2 -17','#fffdf8',1.28,.68));
    }
    if(D('Velas')){
      grad('flame',['#fff6a9','#faca50','#f99532','#e77639'],vertical);
      grad('wax',['#af89a6','#f6dddf','#fff9ea','#dfb7cd','#ae7d8c']);
      for(let k=0;k<3;k++){
        object('candle'+k, shadow(1,0,10,3,.27)+R(-4,-58,8,59,2,ref('wax'))+
          times(5,i=>P('M-4 '+(-56+i*11)+' l8 5 v5 l-8 -5Z',[color[3],color[1],color[0]][k]))+
          L('M-1 -54 V-2','#fff',1.5,.62)+E(0,-57,4,1.3,'#ffefc7')+L('M0 -57 Q1 -60 -1 -64','#4e2423',1.47)+
          P('M0 -62 C-9 -65 -6 -72 2 -81 C0 -72 13 -66 0 -62',ref('flame'))+
          P('M0 -63 Q-5 -66 0 -72 Q5 -65 0 -63','#fff7b8'));
      }
    }
    if(D('Moños de listón')){
      grad('satin',['#673647','#b45562','#f8b3ac','#c46478','#822f4c'],diag);
      object('bow',[-1,1].map(k=>G('scale('+k+' 1)',
         P('M1 0 C11 -1 8 19 24 27 L17 26 L13 33 Q4 25 1 0',ref('satin'))+
         P('M0 0 C12 -8 31 -23 31 -10 Q32 16 0 3Z',ref('satin'))+
         P('M3 1 Q22 -9 28 -5 Q28 6 3 1','#732d44')+L('M9 -3 Q20 -10 27 -10','#ffd7c3',1.3,.63)
      )).join('')+R(-6,-6,12,13,3,ref('satin')));
    }
    if(D('Mariposas')){
      grad('wing',['#fff2d3','#d8a0cf','#966398','#763660'],diag);
      object('butterfly',[-1,1].map(k=>G('scale('+k+' 1)',
        P('M1 0 Q5 -15 20 -18 Q28 -17 21 -4 Q17 3 10 3 Q22 5 12 13 Q7 19 0 5Z',ref('wing'))+
        L('M1 1 Q10 -7 20 -14 M2 1 L17 -3 M2 3 L10 12','#ffe2bc',1.1,.79)+E(18,-10,1.3,1.2,'#fff')+
        L('M0 0 Q0 -8 6 -11','#663948',.9))).join('')+E(0,2,1.7,8,ref('gold')));
    }
    if(glaze){
      grad('ganache',['#361615','#643020','#865032','#552115','#381413','#4d2418']);
      grad('cocoa',['#995f40','#63301e','#451b11','#3c160e'],diag);
    }
    // Corte transversal: las tres capas reflejan el sabor del pan y del relleno.
    if(cut){
      const dark=st.sabor===1?'#261012':'#87431a';
      grad('sponge',[mix(sponge,dark,.49),mix(sponge,dark,.11),tint(sponge,.17),mix(sponge,dark,.24)],vertical);
      grad('filling',['#fff9e5','#ffeaca','#fffde8','#f1d0ab'],vertical);
      defs+=`<pattern id="${uid}crumb" width="47" height="23" patternUnits="userSpaceOnUse">${times(68,i=>E(47*rnd(i),23*rnd(i+86),.13+rnd(i+128)*1.33,.22+rnd(i+144)*1.13,i%4?dark:'#fffde6',.11+rnd(i+76)*.16))}</pattern>`;
    }
    function slice(r,ry,h){
      const x=num(.72*r),y=num(.69*ry),w=x-6,ht=h-11,m=num(ht*.248),f=num((ht-3*m)/2);
      const b=R(-x,y,2*x,h,3,ref('cream'))+
        R(-w-1,y+6,2*w+2,ht,2,ref('filling'))+
        times(3,i=>{
          const yy=y+6+i*(m+f);
          return R(-w,yy,2*w,m,1.7,ref('sponge'))+R(-w,yy,2*w,m,1.7,ref('crumb'))+
            (st.sabor===2?times(Math.round(w/7),j=>G(move((rnd(j)*2-1)*w,yy+m*rnd(j+18))+' rotate('+j*51+')',R(-3,-1,6,2,.6,j%2?'#d3571e':'#ac692f'))):'');
        })+
        times(2,i=>{
          const y0=y+6+m+i*(m+f);
          if(st.sabor===4||st.sabor===5){
            const n=Math.floor(w*2/(f*1.48));
            return times(n,j=>{
              const x0=-w+(j+.5)*w*2/n;
              return G(move(x0,y0+f/2)+' scale('+num(f/12)+')',st.sabor===4?
                P('M-9 4 Q-6 -5 -1 -6 Q5 -5 8 4 Q-2 6 -9 4','#d53741')+P('M-6 4 Q-1 -6 5 4Z','#ffa58a')+P('M-4 4 Q-1 -3 3 4Z','#ffe3b5'):
                R(-7,-4,14,8,3,ref('filling'))+R(-6,-4,13,8,2,'#fb9e21')+L('M-4 -2 H4','#ffca4a',2));
            });
          }
          if(st.sabor===1)return R(-w,y0+f*.26,2*w,f*.59,1,ref('sponge'));
          if(st.sabor===0)return R(-w,y0,2*w,f*.25,1,'#dbab6c',.54);
          return '';
        });
      return b+R(-x,y,2*x,2,1,'#fffcf1',.57)+R(-x,y+h-2,2*x,2,1,'#531f31',.11);
    }

    // Imagen opcional encuadrada en papel comestible.
    function imageAt(x,y,r,py=1){
      const ratio=Math.max(.01,Math.min(100,Number(st.proporcion)||1));
      const rw=(r-.55)*ratio/Math.hypot(ratio,1),rh=rw/ratio;
      defs+=`<clipPath id="${uid}printed">${E(0,0,r,r,'#fff')}</clipPath>`;
      return G(move(x,y)+' scale(1 '+py+')',E(0,2,r+5,r+5,'#542132',.17)+E(0,0,r+5,r+5,'#fff7de')+
        E(0,0,r+3,r+3,ref('gold'))+E(0,0,r+2,r+2,'#fffef7')+
        `<image x="${-rw}" y="${-rh}" width="${2*rw}" height="${2*rh}" xlink:href="${st.img}" preserveAspectRatio="xMidYMid meet" clip-path="${ref('printed')}"/>`);
    }

    // Proyecta cada punto de las letras sobre el cilindro del piso inferior.
    // Así se conservan el trazo a mano, la curvatura y el tamaño al exportar.
    function caption(r,ry,cy,maxHeight,opt={}){
      const copy=message.normalize('NFC').replace(/\s+/gu,' ');
      const split=s=>typeof Intl.Segmenter==='function'
        ? Array.from(new Intl.Segmenter('es',{granularity:'grapheme'}).segment(s),x=>x.segment)
        : Array.from(s);
      const glyphs=split(copy);
      const advance=c=>(lettering[c]?.[0]??930)+10;
      const len=line=>line.reduce((n,c)=>n+advance(c),0)/1000;
      const width=opt.width||r*((D('Mariposas')||D('Moños de listón'))?1.38:1.68);
      const limit=Math.min(opt.cap||(front&&frontText?34:39),maxHeight/1.07);
      let lines=[glyphs];
      if(!opt.single && !(front&&frontText) && len(glyphs)*limit>width*1.16){
        let best=Infinity;
        for(let j=1;j<glyphs.length-1;j++){
          if(glyphs[j]!==' ')continue;
          const a=glyphs.slice(0,j),b=glyphs.slice(j+1);
          const cost=Math.max(len(a),len(b));
          if(cost<best && cost<len(glyphs)*.80){best=cost;lines=[a,b]}
        }
      }
      const size=Math.min(limit,width/Math.max(...lines.map(len)),maxHeight/(lines.length*1.07));
      const ink=opt.ink||(['#6E3F2C','#46283F'].includes(C.toUpperCase())?'#fff3d9':'#522433');
      const rim=ink==='#522433'?'#ffeadb':'#391422';
      let shapes='',other='',bound=0;
      lines.forEach((line,i)=>{
        const baseline=cy+(i-(lines.length-1)/2)*size*1.05+size*.245;
        let along=-len(line)*size*.5;
        bound=Math.max(bound,r*Math.sin(-along/r)+8);
        const point=(x,y)=>{
          const angle=(along+x*size/1000)/r;
          if(opt.radial){
            const radius=r+baseline-y*size/1000;
            return num(radius*Math.sin(angle))+' '+num(radius*Math.cos(angle));
          }
          return num(r*Math.sin(angle))+' '+num(baseline+ry*Math.cos(angle)-y*size/1000);
        };
        for(const c of line){
          const glyph=lettering[c];
          if(glyph){
            for(const [op,...pts] of glyph[1]){
              shapes+=op;
              for(let j=0;j<pts.length;j+=2)shapes+=point(pts[j],pts[j+1])+' ';
            }
          }else{
            const x=advance(c)/2;
            other+=G('translate('+point(x,0)+') rotate('+num(-Math.sin((along+x*size/1000)/r)*ry*57.3/r)+')',
              `<text text-anchor="middle" fill="${ink}" font-size="${num(size*.83)}" font-family="serif">${esc(c)}</text>`);
          }
          along+=advance(c)*size/1000;
        }
      });
      if(frontText)captionRadius=bound;
      let piped='';
      if(shapes){
        defs+=`<path id="${uid}letters" d="${shapes}"/>`;
        const paint=(color,dy,stroke,opacity)=>`<use xlink:href="#${uid}letters" fill="${color}" stroke="${color}" stroke-width="${stroke}" stroke-linejoin="round" y="${dy}" opacity="${opacity}"/>`;
        piped=paint('#491725',.92,.85,.25)+paint(rim,0,1.45,.63)+paint(ink,0,.35,1);
      }
      return `<g aria-label="${esc(copy)}">${piped+other}</g>`;
    }
    // La foto y la dedicatoria comparten las coordenadas de la cara superior.
    // En vista cenital se usa la superficie sin escorzo.
    function face(r){
      const ink=glaze?'#fff3d9':undefined;
      let art=print?imageAt(0,topText?-r*.162:0,r*(topText?.276:.49)):'';
      if(topText){
        art+=print
          ?caption(.74*r,.23*r,.159*r,.254*r,{ink,width:.98*r,cap:r*.165})
          :caption(.8*r,.14*r,-.14*r,.46*r,{ink,width:1.07*r});
      }
      return art;
    }
    function plateBand(){
      const band='M-215 8 A215 46 0 0 0 215 8 V42 A215 46 0 0 1 -215 42Z';
      return P(band,ref('porcelain'))+
        L('M-215 9 A215 46 0 0 0 215 9',ref('gold'),2.3)+
        L('M-215 40 A215 46 0 0 0 215 40',ref('gold'),2.3)+
        caption(215,46,24,26,{single:true,width:294,ink:'#522433'});
    }
    function topperArt(scale,ry){
      // Un solo soporte para el medallón y la cartela con el nombre.
      const cy=-post-signH*.5;
      const y=-post-signH-41,from=topper?y:cy;
      const foot=reserved?-ry*.67/scale:0;
      let art=R(-2,from,4,foot-from,1,ref('gold'));
      if(topper)art+=imageAt(0,y,36);
      if(sign){
        art+=R(-106,cy-27,212,58,20,'#63333b',.25)+
          R(-106,cy-29,212,58,20,ref('gold'))+
          R(-103,cy-26,206,52,17,ref('china'))+
          caption(178,12,cy-12,45,{width:184,cap:30,ink:'#522433'});
      }
      return G('scale('+scale+')',art);
    }
    // Los elementos delanteros se pintan al final para evitar superposiciones artificiales.
    const ring=(n,r,ry,phase=0)=>Array.from({length:n},(_,k)=>{
      const t=k*pi*2/n+phase;
      return {x:Math.cos(t)*r,y:Math.sin(t)*ry,k,t};
    }).sort((a,b)=>a.y-b.y);

    function toppings(r,ry,top){
      const scale=Math.min(1,r/148+.14),fruit=top&&topFruit.length,parts=[];
      if(rosettes){
        const m=Math.round(pi*r/(16*scale)),rr=r-13*scale;
        for(const {x,y,k} of ring(m,rr,rr*ry/r,0)){
          if(cut&&y>ry*.64)continue;
          const s=scale*(.96+rnd(k)*.08)*(top&&topText&&y>0?.8:1);
          parts.push([y,use('rose',x,y+1,s,(rnd(k+212)-.5)*13)]);
        }
      }
      let art='';
      if(top&&reserved){
        const squash=headOn||focus&&topper?.095:topText?.42:.32;
        art+=G(move(0,headOn?0:topText?-r*.045:-3)+' scale(1 '+squash+')',face(r));
      }
      if(top&&D('Chocolate rallado')){
        art+=times(78,k=>{
          const a=rnd(k)*pi*2,f=reserved?.61+.16*rnd(k+53):.55*Math.sqrt(rnd(k+53));
          const x=Math.cos(a)*r*f,y=Math.sin(a)*ry*f;
          return G(move(x,y)+' rotate('+num(182*rnd(k+71))+') scale('+num(scale)+')',P('M-5 -1 Q0 0 5 -2 L4 1 Q0 4 -5 1Z',['#361810','#834529','#562813'][k%3]));
        });
      }
      if(top&&raised)art+=topperArt(scale,ry);
      if(top&&D('Velas')){
        const offsets=raised||reserved?[-.61,.61]:[-.34,0,.34];
        offsets.forEach((dx,i)=>parts.push([-6,use('candle'+i,dx*r,-7+Math.abs(dx*12),scale*(dx?.97:1.17))]));
      }
      if(fruit){
        const n=Math.max(topFruit.length*2,r>127?10:8);
        const rr=reserved?.8:(rosettes?.66:.78);
        for(const {x,y,k,t} of ring(n,r*rr,ry*rr,pi/n)){
          if(cut&&y>ry*.52)continue;
          const kind=topFruit[k%topFruit.length],v=rnd(k+805);
          let id='berry',a=(v-.5)*53,s=scale*(.95+.16*v),dy=16*s;
          if(kind==='Duraznos'){id='peach';a=Math.cos(t)*28;dy=12*s}
          if(kind==='Zanahorias de fondant'){id='carrot';a=180+t*180/pi;dy=9*s;s*=.91}
          if(kind==='Macarons'){id='mac'+k%4;a=(k%2?1:-1)*(23+v*15)}
          if(kind==='Flores'){id='flower'+k%3;dy=7*s}
          if(reserved&&y>0){
            if(Math.abs(x)<r*.49)continue;
            dy=3*s;s*=.75;
          }
          const flat=id==='peach'||id==='carrot';
          const py=flat&&!reserved?y*.85:y,sy=id==='carrot'?.47:id==='peach'?.75:1;
          parts.push([y+((reserved||flat)&&y>0?ry*.55:0),shadow(x+3,py+1,20*s,5*s,.35)+G(move(x,py-dy)+' scale(1 '+sy+')',use(id,0,0,s,a))]);
        }
      }
      return art+parts.sort((a,b)=>a[0]-b[0]).map(p=>p[1]).join('');
    }
    function tier(r,h,i){
      const top=i===count-1,ry=num(pitch*r),w=r*2;
      const arc=(y,dx=0)=>'M'+(-r+dx)+' '+y+' a'+(r-dx)+' '+ry+' 0 0 0 '+(w-2*dx)+' 0';
      const body=arc(0)+' V'+h+' a'+r+' '+ry+' 0 0 1 '+(-w)+' 0 Z';
      const yAt=x=>ry*Math.sqrt(Math.max(0,1-(x/r)**2));
      let art=shadow(4,h+5,r+26,ry+6,.65)+E(0,h+1,r+1,ry+1,'#5c3337',.22)+
        P(body,ref('cream'))+P(body,ref('base'));
      const personalized=i===0&&!!(frontText||front);
      const berries=i===0&&D('Fresas en la base');
      const clean=(x,y)=>personalized&&Math.abs(x)<r*.755&&y>yAt(x)+h*.07&&y<yAt(x)+h-(berries?19:5);
      const ridges=Math.floor(h/12);
      art+=times(ridges,j=>{
        const y=num(h*(j+.6)/ridges);
        return L(arc(y,1),'#70402b',1.35,.07)+L(arc(y-1.45,1),'#fffbea',2,.19);
      });
      art+=E(0,0,r,ry,ref('cap'))+L(arc(-.4,1),'#fff9e4',2.3,.43)+
        times(5,j=>L(arc(-1.3,r*(j+1)*.091).replace(' '+ry+' ',' '+num(ry*(1-(j+1)*.091))+' '),'#fff8e5',1.78,.17));
      if(D('Nuez en el costado')){
        const nr=Math.floor(r*.52);
        art+=times(nr*5,k=>{
          const x=(rnd(k+i*27)-.5)*(w-7),y=yAt(x)+h-4-rnd(k+333)*(h*.47);
          if(clean(x,y))return '';
          return G(move(x,y)+' rotate('+k*27%360+') scale('+num(.55+rnd(k+12)*.83)+')', P('M-4 -4 L2 -3 L5 -1 L3 4 L-4 2Z',['#88572e','#ad733f','#c7985a','#e3be77','#744324'][k%5])+L('M-3 -2 L2 -1','#fce2ab',1.28,.64));
        });
      }
      if(D('Chispas'))art+=times(Math.floor(r*.47),k=>{
        const x=(rnd(k+361*i)-.5)*(w-12),y=yAt(x)+6+rnd(k+94)*(h-12);
        if(clean(x,y))return '';
        return G(move(x,y)+' rotate('+k*53%180+')',R(-5,-.7,10,3,1.5,'#532f3a',.19)+R(-5,-1.5,10,3,1.5,color[k%6])+R(-4,-1,8,.8,.4,'#fff',.44));
      });
      if(D('Perlas de colores')&&top&&!reserved)art+=times(42,k=>{
        const a=rnd(k+55)*2*pi,u=Math.sqrt(rnd(k+33))*.9,x=r*Math.cos(a)*u,y=ry*Math.sin(a)*u,d=1.1+rnd(k+222)*2.6;
        return E(x+.7,y+1,d*1.48,d,'#6b2728',.17)+E(x,y,d,d,color[k%6])+E(x-.55,y-.7,d*.38,d*.38,'#fff',.76);
      });
      if(D('Perlas de colores'))art+=times(Math.floor(r*.32),k=>{
        const x=(rnd(k+i*73+34)-.5)*(w-11),y=yAt(x)+7+rnd(k+392)*(h-14),d=1.6+rnd(k+39)*2.72;
        if(clean(x,y))return '';
        return E(x+.6,y+1,d+.4,d+.5,'#4d1932',.24)+E(x,y,d,d,color[k%6])+E(x-1,y-1,d*.39,d*.34,'#fff',.68);
      });
      if(glaze){
        const n=Math.floor(r/10),positions=Array.from({length:n},(_,k)=>num(-r+(k+.5)*w/n));
        art+=L(arc(.5,3),ref('ganache'),9,.98)+E(0,0,r+.4,ry+1,ref('cocoa'))+
          positions.map((x,j)=>{
            const y=num(yAt(x)+1),d=num(3+rnd(j)*3.3),l=num(personalized&&Math.abs(x)<r*.73?4+rnd(j)*h*(front?.028:.135):6+h*.39*rnd(j+101));
            return G(move(x,y),P(`M${-d-5} 0 Q${-d} 2 ${-d} 9 L${-d} ${l} a${d} ${d} 0 0 0 ${2*d} 0 L${d} 9 Q${d} 1 ${d+5} 0Z`,ref('ganache'))+L(`M${-d+.9} 7 V${l-1}`,'#eeae76',1.33,.42)+E(-1.32,l+1.4,1,1.55,'#ffdeb4',.42));
          }).join('')+L(arc(-1.3,2),'#ffe6c2',1.6,.43);
      }
      art+=toppings(r,ry,top);
      if(D('Perlas')){
        const n=Math.floor(r/3.2);
        art+=times(n+1,k=>{
          const x=-(r-1)*Math.cos(pi*k/n),y=h-1+ry*Math.sin(pi*k/n),s=.7+.3*Math.sin(pi*k/n);
          return E(x+1,y+1.5,5.6*s,5.46,'#491838',.18)+E(x,y,5.25*s,5.36,ref('pearl'));
        });
      }
      if(i===0&&D('Fresas en la base')){
        const n=13;
        art+=times(n,k=>{
          const t=(k+.5)*pi/n,x=(r+3)*Math.cos(t),y=h+ry*Math.sin(t);
          if(cut&&Math.abs(x)<r*.72)return '';
          return shadow(x+3,y+2,19,6,.54)+use('berry',x,y-11,.69,(k-6)*4);
        });
      }
      if(D('Moños de listón')){
        const dy=personalized?h-(berries?18:10):h*(D('Fresas en la base')?.61:.77);
        art+=L(arc(dy,1),ref('satin'),5.32)+[-.78,.78].map(x=>use('bow',r*x,yAt(r*x)+dy,.78*r/180,-x*15)).join('');
      }
      if(D('Mariposas')){
        art+=use('butterfly',-r*.81,h*.38+ry*.55,r/185,-18)+use('butterfly',r*.72,h*.42+ry*.54,r/212,21);
      }
      if(!i){
        const end=h-(berries?33:D('Moños de listón')?16:9);
        let start=glaze?Math.max(14,h*.14):8;
        if(front){
          const gap=frontText?Math.min(39,(end-start)*.34):0;
          const space=end-start-gap;
          logoR=Math.min(h*.30,space*.5-5);
          logoY=ry+start+space*.5;
          art+=imageAt(0,logoY,logoR);
          start+=space+1;
        }
        if(frontText)art+=caption(r,ry,(start+end)*.5,Math.min(end-start,h*.55));
      }
      if(cut){
        const boundary=num(h+.69*ry),clip=uid+'chord'+i;
        defs+='<clipPath id="'+clip+'"><path d="M-235 -195 H235 V'+(h+ry+25)+' H'+num(r*.72)+' V'+boundary+' H'+num(-r*.72)+' V'+(h+ry+25)+' H-235Z"/></clipPath>';
        art='<g clip-path="url(#'+clip+')">'+art+'</g>'+slice(r,ry,h);
      }
      return art;
    }

    // En el acercamiento la cara impresa ocupa el encuadre. Sin acercamiento
    // se ven la vajilla y todos los pisos con su diámetro correspondiente.
    function overhead(r){
      const disc=(radius,fill,opacity=1)=>E(0,0,radius,radius,fill,opacity);
      const glazeColor=glaze?ref('cocoa'):ref('cap');
      const radius=196, scale=radius/r, fruitRadius=rosettes?139:153;
      let art='';
      let below='';
      if(!focus||count===1){
        below+=shadow(4,6,226,218,.47)+E(0,2,215,215,ref('porcelain'))+
          disc(215,ref('china'))+disc(212,ref('gold'))+disc(210,ref('plate'))+
          disc(206,ref('china'));
        if(plateText&&!focus){
          below+=caption(196,196,0,18,{radial:true,width:249,single:true,ink:'#522433'});
        }else below+=disc(203,ref('gold'),.65)+disc(202,ref('china'));
        if(!focus){
          for(const lower of radii.slice(0,-1)){
            below+=shadow(3,5,lower+12,lower+12,.45)+disc(lower+2,ref('cream'))+disc(lower,glazeColor);
            if(rosettes){
              const edge=lower-14;
              for(const {x,y,k} of ring(Math.round(edge*pi/16),edge,edge)){
                below+=shadow(x+2,y+3,19,17,.43)+use('topCream',x,y,.85,rnd(k)*40);
              }
            }
          }
        }
      }else{
        const lower=scale*(count===2?181:135);
        art+=disc(lower+2,ref('cream'))+disc(lower,glazeColor);
      }
      grad('rim',[[0,'#481321',.25],[.84,'#481321',.32],[.92,'#481321',.31],[1,'#481321',0]],'',true);
      art+=E(3,4,211,211,ref('rim'))+E(0,1.5,198,198,glaze?ref('ganache'):ref('cream'))+
        disc(radius,glazeColor);
      // Abanicos de espátula en la superficie del betún.
      art+=times(7,k=>{
        const d=188-k*12;
        return G('rotate('+(-51+k*26)+')',
          L('M-'+d+' 0a'+d+' '+d+' 0 0 1 '+(2*d)+' 0','#fffbe3',2.4,.14)+
          L('M-'+(d-2)+' 0a'+(d-2)+' '+(d-2)+' 0 0 1 '+(2*d-4)+' 0','#532133',1.35,.06));
      });
      if(D('Perlas de colores'))art+=times(42,k=>{
        const a=2*pi*rnd(k+55),d=reserved?117+48*rnd(k+33):173*Math.sqrt(rnd(k+33));
        const x=d*Math.cos(a),y=d*Math.sin(a),z=2+2.1*rnd(k+222);
        return E(x+1,y+1,z*1.3,z,'#6b2728',.2)+E(x,y,z,z,color[k%6])+E(x-.7,y-.9,z*.38,z*.38,'#fff',.76);
      });
      if(D('Chocolate rallado'))art+=times(78,k=>{
        const t=2*pi*rnd(k),d=115+45*rnd(k+53);
        return G(move(d*Math.cos(t),d*Math.sin(t))+' rotate('+num(360*rnd(k+71))+')',
          P('M-5 -1 Q0 0 5 -2 L4 1 Q0 4 -5 1Z',['#361810','#834529','#562813'][k%3])+
          L('M-4 -.5 Q0 1 4 -1','#fac5a2',.75,.46));
      });
      if(rosettes){
        const n=Math.round(pi*r/(16*Math.min(1,r/148+.14)));
        const twist=times(9,k=>G('rotate('+40*k+')',P('M1 2 C-11 0 -22 -9 -9 -16 Q-5 -19 0 -18 Q-7 -10 1 2',ref('swirl'))));
        object('topCream',disc(15,tint(C,-.12))+twist+G('rotate(20) scale(.68)',twist)+
          P('M-7 -1 C-8 -8 0 -4 3 -10 C11 -4 6 5 0 6 Q-7 6 -7 -1',ref('piped'))+
          L('M-5 0 Q-5 -4 1 -5','#fffef6',1.5,.61));
        for(const {x,y,k} of ring(n,180,180)){
          const size=31/n*(.96+.08*rnd(k));
          art+=shadow(x+3,y+4,24*size,21*size,.54)+use('topCream',x,y,size,rnd(k)*35);
        }
      }
      if(topFruit.length){
        const n=Math.max(topFruit.length*2,r>127?10:8);
        for(const {x,y,k,t} of ring(n,fruitRadius,fruitRadius,pi/n)){
          const kind=topFruit[k%topFruit.length],angle=t*180/pi;
          let id='berry',rotation=angle+90,size=1;
          if(kind==='Duraznos'){id='peach';rotation=angle-90}
          if(kind==='Zanahorias de fondant'){id='carrot';rotation=angle+180;size=.8}
          if(kind==='Macarons'){id='mac'+k%4;rotation=angle+30}
          if(kind==='Flores'){id='flower'+k%3;rotation=angle}
          art+=shadow(x+3,y+5,29,24,.45)+use(id,x,y,size,rotation+12*rnd(k+805)-6);
        }
      }
      if(D('Velas')){
        for(const side of [-1,1]){
          const x=side*124;
          art+=shadow(x+3,3,11,10,.65)+G(move(x,0),disc(6.8,ref('wax'))+
            disc(5.2,'#ffeddb')+disc(1.8,'#532436')+
            P('M0 2 Q-9 -2 1 -14 Q10 -2 0 2Z',ref('flame'))+
            P('M0 1 Q-4 -1 1 -9 Q5 -1 0 1Z','#fff8c7'));
        }
      }
      if(reserved)art+=G('scale('+scale+')',face(r));
      if(raised){
        // De canto solo se distingue el borde dorado del topper.
        const width=sign?145:77;
        art+=G(move(0,reserved?-114:0),R(-width/2,-2,width,7,3,'#401b23',.2)+
          R(-width/2,-4,width,7,3,ref('gold'))+R(2-width/2,-3,width-4,4,2,ref('china')));
      }
      return G(move(250,220),below+(focus?art:G('scale('+(1/scale)+')',art)));
    }

    const radii=[[178],[181,123],[184,135,86]][count-1];
    const heights=[[154],[116,100],[99,89,79]][count-1];
    const last=radii[count-1],s=Math.min(1,last/148+.14);
    let drawing='',title='Pastel de '+flavor.toLowerCase()+' con cobertura de '+coat.toLowerCase()+', '+count+(count===1?' piso':' pisos');
    if(overheadView){
      drawing=overhead(last);
      title+=' · Vista desde arriba'+(print?' con imagen':'');
    }else{
      const lift=Math.max(0,pitch-.253)*radii[0];
      let dish=G(move(0,lift),stand()+(plateText?plateBand():'')),height=0;
      if(headOn)title+=' · Vista frontal';
      radii.forEach((r,i)=>{
        height+=heights[i];
        dish+=G(move(0,-height),tier(r,heights[i],i));
      });
      const ext=raised?(post+signH+(topper?82:1))*s:Math.max(D('Velas')?102*s:0,last*pitch+(topFruit.length?45:rosettes?26:0)*s);
      const full=height+ext+140+lift;
      let k=Math.min(1.035,412/full),center=140+lift-full*.5;
      if(focus&&front){
        const h=heights[0];
        center=(frontText?(logoY+h+radii[0]*pitch-15)*.5:logoY)-h;
        k=500/Math.max((logoR+5)*4.35,captionRadius*2.22,frontText?h*1.27:0);
        title+=' · Acercamiento frontal';
      }else if(focus&&topper){
        k=500/((sign?257:post+116)*s);
        center=-height-(sign?post+signH*.5+20:post*.82+9)*s;
        title+=' · Topper de frente';
      }
      if(cut)title+=' · Corte interior';
      drawing=G(move(250,220-num(k)*center)+' scale('+num(k)+')',dish);
    }
    if(message)title+=' · '+message;
    if(focus){
      defs+=`<clipPath id="${uid}frame"><rect width="500" height="440" rx="30"/></clipPath>`;
      drawing=`<g clip-path="${ref('frame')}">${drawing}</g>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 500 440" role="img" aria-label="${esc(title)}"><defs>${defs}</defs>${drawing}</svg>`;
  };
})();
