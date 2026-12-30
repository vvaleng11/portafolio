/* Shared behaviour for every page: menu, language, project grids, reels, lightbox, cursor.
   Each page sets <body data-page="home|b|s|w|m"> and only includes the containers it needs. */
{
const page=document.body.dataset.page||'home';
const home=page==='home';
const at_=h=>home?h:'index.html'+h;
const ES={
 nb:'Identidad de marca',ns:'Redes sociales',nw:'Diseño web',nm:'Motion media',ne:'Editorial e impresos',n4:'Sobre mí',n5:'Hablemos',
 h0:'diseñadora gráfica',h1:'una idea aparece,',h2:'toma forma,',h3:'evoluciona',h4:'y se convierte en marca.',h5:'Marca · Redes · Web · Motion — Trabajo para todo el mundo',
 ab:'Soy Valentina, diseñadora gráfica con <b>más de 3 años</b> ayudando a marcas a verse coherentes en todos lados, del logo al feed de Instagram y al sitio web. Primero escucho, pregunto lo necesario y entrego <b>archivos listos para usar</b>, casi siempre antes de la fecha.',
 sv:'Servicios',svs:'Desde un primer logo hasta una campaña completa, todo listo para usar.',
 fp:'Proyectos destacados',fps:'Una selección de lo mejor de cada categoría.',
 ex:'Explora mi trabajo',exs:'Cada categoría tiene su propia página con todos los proyectos.',
 vd:'Videos',vds:'Reels, intros y piezas animadas que le dan vida a las marcas.',vall:'Ver todos los videos',
 tt:'Lo que dicen',c1:'¿Tienes una idea?',c2:'hagámosla realidad',c3:'Hablemos',
 loc:'Diseñadora gráfica · Trabajo remoto para todo el mundo',f1:'Escríbeme',fn:'© 2026 Valentina Vélez',
 oc:'Otras categorías',
 bs:'marcas que se recuerdan',bd:'Logos, paletas, tipografía y manuales para marcas que se reconocen en todas partes.',
 ss:'contenido que frena el scroll',sd:'Posts, carruseles e historias para marcas en Estados Unidos y Latinoamérica.',tp:'Publicaciones',ts:'Historias',
 eds:'diseño para imprimir',edd:'Libros, revistas, brochures y piezas listas para imprenta.',ws:'sitios que convierten',wd:'Sitios web claros y pensados para el celular, del diseño al desarrollo.',
 ms:'marcas en movimiento',md:'Reels, intros, audiogramas y motion graphics para redes y eventos.',mg:'Motion graphics'
};
const LANGS=[['l-en','EN'],['l-es','ES']];

/* ---------- shared chrome: cursor, menu, contact, footer, lightbox ---------- */
document.body.insertAdjacentHTML('afterbegin',`<div class="cur" id="cur" data-t="View"></div>
<nav id="nav">
  <a class="logo" href="index.html"><b>Valentina</b></a>
  <ul class="mono" id="menu">
    ${C.map(c=>`<li><a href="${c.href}" data-k="n${c.k}"${page===c.k?' aria-current="page"':''}>${c.en}</a></li>`).join('')}
    <li class="mob"><a href="#contact" data-k="n5">Let's talk</a></li>
  </ul>
  <div class="lang" role="group" aria-label="Language">${LANGS.map(([id,t])=>`<button id="${id}" aria-pressed="false">${t}</button>`).join('')}</div>
  <a class="pill mono talk" href="#contact" data-k="n5" data-c="Hi!">Let's talk</a>
  <button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Menu"><span></span><span></span></button>
</nav>`);
document.body.insertAdjacentHTML('beforeend',`<section class="band cta center" id="contact">
  <h2 data-k="c1">Have an idea?</h2>
  <span class="script" data-k="c2">let's make it happen</span>
  <a class="pill mono big" href="mailto:hello@example.com" data-k="c3" data-c="✉">Let's talk</a>
</section>
<footer>
  <div class="foot">
    <div><div class="logo"><b>Valentina Vélez</b></div><div class="note" data-k="loc">Graphic designer · Working remotely worldwide</div></div>
    <ul class="mono">
      <li><a href="#contact" data-k="f1">Write to me</a></li>
      <li><a href="#contact">WhatsApp</a></li>
      <li><a href="#contact">Behance</a></li>
      <li><a href="#contact">LinkedIn</a></li>
    </ul>
  </div>
  <p class="note" data-k="fn">© 2026 Valentina Vélez</p>
</footer>
<dialog id="dlg" aria-label="Project"><button class="x" aria-label="Close">✕</button><div class="lb"></div></dialog>`);

const $=id=>document.getElementById(id);
const nav=$('nav'),burger=nav.querySelector('.burger');
const menu=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>menu(!nav.classList.contains('open'));
nav.querySelector('ul').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let es=false;
const EN={};document.querySelectorAll('[data-k]').forEach(e=>EN[e.dataset.k]=e.innerHTML);
const ix=(k,i)=>P.findIndex(p=>p.k===k&&p.i===i);
const by=k=>P.map((p,i)=>[p,i]).filter(([p])=>p.k===k).map(([,i])=>i);
const cat=k=>C.find(c=>c.k===k);
const G={};/* groups of project indices; the lightbox steps through one group */
const img=(p,pre,lazy=true)=>`<img src="img/c/${pre||p.k}-${p.i}.jpg" alt="${p.t}"${lazy?' loading="lazy"':''} draggable="false">`;

/* ---------- belts (home) ---------- */
const W=[1.45,.85,1.25,.9,1.35,.8,1.1];
const dup=d=>d?' tabindex="-1" aria-hidden="true"':'';
const label=p=>`<span><b>${p.t}</b> — ${es?p.ce:p.c}</span><i>↗</i>`;
const belt=(id,g,idx,o)=>{const el=$(id);if(!el)return;G[g]=idx;
 el.innerHTML=[0,1].map(d=>idx.map((i,n)=>`<button class="card" data-i="${i}" data-g="${g}" style="width:calc(clamp(260px,30vw,420px)*${W[(n+o)%7]})"${dup(d)}>${img(P[i])}${label(P[i])}</button>`).join('')).join('')};

/* ---------- grids (category pages) ---------- */
const grid=(id,g,idx,pre)=>{const el=$(id);if(!el)return;G[g]=idx;
 el.innerHTML=idx.map(i=>{const p=P[i];return`<button class="tile" data-i="${i}" data-g="${g}"><span class="im">${p.v?`<video src="videos/${p.v}.mp4" poster="img/c/${p.k}-${p.i}.jpg" muted loop autoplay playsinline aria-label="${p.t}"></video>`:img(p,pre)}</span><span class="cap"><b>${p.t}</b><small>${p.h||(es?p.ce:p.c)}</small></span></button>`}).join('')};

/* ---------- laptop (web design page): the chosen site shows on the screen.
   Each project needs a flat 16:10 capture in img/w/<id>.webp ---------- */
let pcAt=0;
const drawPC=()=>{const el=$('pc');if(!el)return;const L=G.w=by('w');
 el.innerHTML=`<div class="lap"><button class="lid" data-g="w" data-c="${es?'Ver':'View'}">${L.map(i=>`<img src="img/w/${P[i].i}.webp" alt="" width="1280" height="800" draggable="false">`).join('')}</button><div class="base" aria-hidden="true"></div></div>
 <div class="pcinfo" aria-live="polite"><h2></h2><p></p><small></small></div>
 <div class="pcs" role="group" aria-label="${es?'Elige un sitio web':'Choose a website'}">${L.map(i=>`<button data-c="${es?'Abrir':'Open'}"><img src="img/w/${P[i].i}.webp" alt="" width="1280" height="800" draggable="false"><span>${P[i].t}</span></button>`).join('')}</div>`;
 const lid=el.querySelector('.lid'),shots=[...lid.children],bs=[...el.querySelectorAll('.pcs button')],info=el.querySelector('.pcinfo');
 const pick=n=>{pcAt=n;const p=P[L[n]];
  shots.forEach((m,j)=>m.classList.toggle('on',j===n));bs.forEach((b,j)=>b.setAttribute('aria-pressed',j===n));
  lid.dataset.i=L[n];lid.setAttribute('aria-label',(es?'Ver el proyecto ':'View project ')+p.t);
  info.children[0].textContent=p.t;info.children[1].textContent=es?p.de:p.d;info.children[2].textContent=p.h};
 bs.forEach((b,n)=>b.onclick=()=>{pick(n);
  /* on small screens the list sits below the laptop: bring the laptop back into view */
  if(lid.getBoundingClientRect().top<nav.getBoundingClientRect().bottom)el.scrollIntoView({behavior:still?'auto':'smooth',block:'start'})});
 pick(pcAt)};

/* ---------- projects with their own page (editorial): one photo each, linking to proyecto.html?p=... ---------- */
const projs=(id,idx)=>{const el=$(id);if(!el)return;
 el.innerHTML=idx.map(i=>{const p=P[i];return`<a class="tile" href="proyecto.html?p=${p.i}" data-c="${es?'Ver':'View'}"><span class="im">${img(p)}</span><span class="cap"><b>${p.t}</b><small>${es?p.ce:p.c}</small></span></a>`}).join('')};
const pj=page==='p'?P.findIndex(p=>p.g&&p.i===new URLSearchParams(location.search).get('p')):-1;
if(page==='p'&&pj<0)location.replace('editorial.html');
const project=()=>{const el=$('proj');if(!el||pj<0)return;
 const p=P[pj],c=cat(p.k),list=by(p.k).filter(i=>P[i].g),nx=P[list[(list.indexOf(pj)+1)%list.length]];
 const row=(k,v)=>v?`<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`:'';
 const alt=q=>es?q.ae:q.a;
 document.title=`${p.t} · Valentina Vélez`;
 const pic=q=>q.v?`<video src="videos/${q.v}.mp4" poster="img/full/${q.i}.jpg" muted loop autoplay playsinline aria-label="${alt(q)}"></video>`:`<img src="img/pj/${q.i}.jpg" alt="${alt(q)}" loading="lazy">`;
 el.innerHTML=`<header class="pjh" style="--pbg:${p.bg}"><img src="img/pj/${p.i}-1.jpg" alt="${es?p.alte:p.alt}" fetchpriority="high"><div><p>${es?p.ce:p.c}</p><h1${p.t.length>14?' class="long"':""}>${p.t}</h1></div></header>
 <section class="pji"><aside><a class="back mono" href="${c.href}">← ${es?'Todos los proyectos':'All projects'}</a>
  <dl>${row(es?'Cliente':'Client',p.h)}${row(es?'Tipo':'Type',es?p.ce:p.c)}${row(es?'Piezas':'Pieces',es?p.pce:p.pc)}</dl></aside><p>${es?p.de:p.d}</p></section>
 <section class="pjg">${p.g.map(r=>`<div class="r${r.length}">${r.map(pic).join('')}</div>`).join('')}</section>
 ${nx!==p?`<a class="pjn" href="proyecto.html?p=${nx.i}" data-c="${es?'Ver':'View'}"><img src="img/pj/${nx.i}-1.jpg" alt="" loading="lazy"><span class="mono">${es?'Próximo proyecto':'Next project'} →</span><b>${nx.t}</b></a>`:''}`};

/* ---------- category tiles ---------- */
const nOf=k=>k==='m'?V.length+by('m').length:by(k).length+(k==='s'?ST.filter(x=>x.k!=='s').length:0);
const cats=()=>{const el=$('cats');if(!el)return;
 el.innerHTML=C.filter(c=>c.k!==page).map(c=>`<a class="cat" href="${c.href}" data-c="${es?'Ver':'Open'}"><img src="${c.cover}" alt="" loading="lazy"><em class="n mono">${nOf(c.k)}</em><i>↗</i><div><h3>${es?c.es:c.en}</h3><p>${es?c.des:c.den}</p></div></a>`).join('')};

/* ---------- services + testimonials (home) ---------- */
const AB={Illustrator:'Ai',Photoshop:'Ps',InDesign:'Id','After Effects':'Ae',XD:'Xd',Figma:'Fig',Canva:'Cv',WordPress:'WP'};
const drawS=()=>{const sg=$('sgrid');if(!sg)return;
 sg.innerHTML=S.map((s,n)=>{const tag=s[5]?'a':'div',href=s[5]?` href="${s[5]}" data-c="${es?'Ver':'Open'}"`:'';
  return`<${tag} class="xc${s[5]?'':' nolink'}"${href}><span class="blk"><img src="${s[6]}" alt="" loading="lazy"><b>${n+1}</b></span><h3 class="mono">/${es?s[1]:s[0]}</h3><p>${es?s[3]:s[2]}</p><span class="tl">${s[4].map(t=>`<i title="${t}">${AB[t]||t}</i>`).join('')}</span></${tag}>`}).join('')};
const rail=$('rail');
if(rail){
 rail.innerHTML=T.map(t=>`<figure class="q"><div class="stars">★★★★★</div><p>“${t[0]}”</p><cite class="mono">${t[1]}</cite></figure>`).join('');
 const step=d=>rail.scrollBy({left:d*(rail.querySelector('.q').offsetWidth+18),behavior:'smooth'});
 $('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
 rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
}

let stab='posts',sf='';/* open tab and brand type filter ('' = all) */
/* ---------- tabs (social media page) ---------- */
if($('t-posts')){
 const tab=k=>{['posts','stories'].forEach(x=>{$('t-'+x).setAttribute('aria-pressed',x===k);$('w-'+x).classList.toggle('hidden',x!==k)});stab=k;drawF()};
 $('t-posts').onclick=()=>tab('posts');$('t-stories').onclick=()=>tab('stories');
}

/* ---------- lightbox ---------- */
const dlg=$('dlg');let at=0,grp='',turn=0;
/* carousel move: the new piece pushes the current one out. d is 1 (next) or -1 (previous).
   Runs with reduced motion too: Val asked for it, and it only moves on a click. */
const slide=(ph,html,d)=>{
 const my=++turn,t=document.createElement('template');t.innerHTML=html;const el=t.content.firstElementChild;
 const pic=el.poster?Object.assign(new Image(),{src:el.poster}):el;
 pic.decode().catch(()=>{}).then(()=>{
  if(my!==turn||!dlg.open||!ph.isConnected)return;
  if(pic!==el&&pic.naturalWidth)el.style.aspectRatio=`${pic.naturalWidth}/${pic.naturalHeight}`;
  /* start from wherever the pieces are now, so quick clicks keep flowing */
  const kids=[...ph.children],xs=kids.map(k=>new DOMMatrix(getComputedStyle(k).transform).m41),h0=ph.offsetHeight;
  const from=xs[xs.length-1]+d*ph.clientWidth,o={duration:520,easing:'cubic-bezier(.3,.7,.2,1)',fill:'forwards'};
  ph.getAnimations({subtree:true}).forEach(a=>a.cancel());
  kids.forEach(k=>{k.classList.add('out');if(k.pause)k.pause()});
  ph.append(el);const h1=ph.offsetHeight;
  if(h0!==h1)ph.animate([{height:h0+'px'},{height:h1+'px'}],{...o,fill:'none'});
  const move=(k,a,b)=>k.animate([{transform:`translateX(${a}px)`},{transform:`translateX(${b}px)`}],o);
  kids.forEach((k,n)=>move(k,xs[n],xs[n]-from));
  const a=move(el,from,0);a.onfinish=()=>{kids.forEach(k=>k.remove());a.cancel()};
 })};
/* fills the lightbox, or slides to the next piece when it is already open (d) */
const view=(media,info,go,near,d)=>{
 const lb=dlg.querySelector('.lb'),ph=dlg.open&&d&&lb.querySelector('.ph');
 if(ph){lb.querySelector('.tx').innerHTML=info;slide(ph,media,d)}
 else{turn++;dlg.classList.remove('vd');lb.className='lb';
  lb.innerHTML=`<figure class="ph">${media}</figure><div><article class="tx">${info}</article>${go?`<div class="nav"><button class="pill mono" id="lp" aria-label="Previous">←</button><button class="pill mono" id="ln" aria-label="Next">→</button></div>`:''}</div>`}
 if(go){dlg.querySelector('#lp').onclick=()=>go(-1);dlg.querySelector('#ln').onclick=()=>go(1);near.forEach(u=>{new Image().src=u})}
 if(!dlg.open)dlg.showModal()};
const show=(i,g,d)=>{grp=g||grp;const list=G[grp]||P.map((_,j)=>j);const pos=((list.indexOf(i)%list.length)+list.length)%list.length;at=list[pos];const p=P[at];
 const c=cat(p.k),go=c&&c.k!==page?`<a class="go mono" href="${c.href}">${es?'Ver todo '+c.es:'See all '+c.en} →</a>`:'';
 const nb=n=>list[(pos+n+list.length)%list.length],full=q=>`img/full/${q.k}-${q.i}.jpg`;
 view(p.v?`<video src="videos/${p.v}.mp4" poster="${full(p)}" controls autoplay muted loop playsinline aria-label="${p.t}"></video>`:`<img src="${full(p)}" alt="${p.t}">`,
  `<span class="mono note">${es?p.ce:p.c}</span><h3>${p.t}</h3><p>${es?p.de:p.d}</p><p><b style="color:var(--ink)">${p.h}</b></p>${go}`,
  n=>show(nb(n),grp,n),[full(P[nb(1)]),full(P[nb(-1)])],d)};
document.addEventListener('click',e=>{const c=e.target.closest('.card,.tile,.lid');if(c&&c.dataset.i)show(+c.dataset.i,c.dataset.g)});
dlg.querySelector('.x').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener('keydown',e=>{if(e.target.tagName==='VIDEO')return;const b=dlg.querySelector(e.key==='ArrowRight'?'#ln':e.key==='ArrowLeft'?'#lp':null);if(b)b.click()});
dlg.addEventListener('close',()=>{const v=dlg.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}});

/* ---------- social posts and stories (social media page): one stacked deck per client, arrows flip through its pieces ---------- */
const logo=i=>LG.includes(i)?`<span class="lg"><img src="img/logo/${i}.png" alt=""></span>`:'';
/* a client's posts, or its overview image while the single posts are still on the way */
const shots=p=>SP[p.i]?SP[p.i].map(n=>({t:`img/sp/t/${p.i}-${n}.jpg`,f:`img/sp/${p.i}-${n}.jpg`})):[{t:`img/c/s-${p.i}.jpg`,f:`img/full/s-${p.i}.jpg`,o:1}];
const storyShots=x=>!x.n?[{t:`img/c/p-${x.i}.jpg`,f:`img/full/s-${x.i}.jpg`}]:[...Array(x.n)].map((_,k)=>({t:`img/st/t/${x.i}-${k+1}.webp`,f:`img/st/${x.i}-${k+1}.webp`}));
/* fills box gp with one deck per item of list; shots(item) gives its images. Returns the draw function */
const decks=(gp,list,shots)=>{if(!gp)return()=>{};
const at2={};
const face=(d,j)=>{const p=list[j],L=shots(p),n=at2[p.i]||0,q=L[n];
 d.querySelector('.face img').src=q.t;d.querySelector('.face img').alt=`${p.t} · ${n+1}/${L.length}`;d.querySelector('.ct').textContent=`${n+1} / ${L.length}`;
 const nx=L[(n+1)%L.length];if(L.length>1)new Image().src=nx.t};
const paint=()=>{
 const on=SG.find(g=>g[0]===sf);gp.classList.toggle('few',!!on);
 gp.innerHTML=list.map((p,j)=>{if(on&&!on[3].includes(p.i))return'';const L=shots(p);
  return`<div class="deck${L.length>1?'':' one'}${L[0].o?' ov':''}" data-j="${j}"><div class="stack"><button class="face" data-c="${es?'Ver':'View'}" aria-label="${p.t}"><img src="${L[0].t}" alt="" loading="lazy" draggable="false"></button>${L.length>1?`<button class="ar l" aria-label="${es?'Anterior':'Previous'}">←</button><button class="ar r" aria-label="${es?'Siguiente':'Next'}">→</button>`:''}</div><p class="dcap"><b>${p.t}</b><span class="ct mono"></span></p></div>`}).join('');
 gp.querySelectorAll('.deck').forEach(d=>face(d,+d.dataset.j))};
 const flip=(d,s)=>{const p=list[+d.dataset.j],L=shots(p);at2[p.i]=((at2[p.i]||0)+s+L.length)%L.length;
  const f=d.querySelector('.face');f.classList.remove('in');void f.offsetWidth;f.classList.add('in');face(d,+d.dataset.j)};
 const showQ=(j,n,d)=>{const p=list[j],L=shots(p),q=L[n];
  const nb=s=>(n+s+L.length)%L.length;
  const step=s=>{const m=nb(s);at2[p.i]=m;const k=gp.querySelector(`.deck[data-j="${j}"]`);if(k)face(k,j);showQ(j,m,s)};
  view(`<img src="${q.f}" alt="${p.t}">`,
   `<span class="mono note">${es?p.ce:p.c}${L.length>1?` · ${n+1}/${L.length}`:''}</span><h3>${p.t}</h3><p>${es?p.de:p.d}</p><p><b style="color:var(--ink)">${p.h}</b></p>`,
   L.length>1&&step,[L[nb(1)].f,L[nb(-1)].f],d)};
 gp.addEventListener('click',e=>{const d=e.target.closest('.deck');if(!d)return;
  if(e.target.closest('.ar'))return flip(d,e.target.closest('.ar').classList.contains('l')?-1:1);
  if(e.target.closest('.face')){const p=list[+d.dataset.j];showQ(+d.dataset.j,at2[p.i]||0)}});
 gp.addEventListener('keydown',e=>{const d=e.target.closest('.deck');if(!d||d.classList.contains('one'))return;if(e.key==='ArrowRight')flip(d,1);if(e.key==='ArrowLeft')flip(d,-1)});
 /* swipe on touch screens */
 let sx=null;gp.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')sx=e.clientX});
 gp.addEventListener('pointerup',e=>{const d=e.target.closest('.deck');if(sx===null||!d)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>40&&!d.classList.contains('one')){flip(d,dx<0?1:-1);e.preventDefault()}});
return paint};
const postL=by('s').map(j=>P[j]).filter(p=>SP[p.i]||!p.ns);
const posts=decks($('gp'),postL,shots);
const stories=decks($('gst'),ST,storyShots);
/* brand type filter: only offers the types that have brands in the open tab */
const sch=$('schips');
const drawF=()=>{if(!sch)return;const L=stab==='posts'?postL:ST;
 const gs=SG.filter(g=>L.some(p=>g[3].includes(p.i)));if(!gs.some(g=>g[0]===sf))sf='';
 sch.setAttribute('aria-label',es?'Tipo de marca':'Brand type');
 sch.innerHTML=[['','All','Todas'],...gs].map(g=>`<button data-f="${g[0]}" aria-pressed="${g[0]===sf}">${es?g[2]:g[1]}</button>`).join('');
 posts();stories()};
if(sch)sch.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sf=b.dataset.f;drawF();sch.querySelector(`[data-f="${sf}"]`).focus({preventScroll:true})});

/* ---------- reels (home: a few, motion page: all with client filter) ---------- */
const reels=$('reels'),chips=$('vchips');let vf='';
const VL=home?['witshow','smday','dinner-club','ibc-dontwait'].map(v=>V.findIndex(x=>x.v===v)):V.map((_,i)=>i);
const drawV=()=>{if(!reels)return;
 reels.innerHTML=VL.map(i=>{const x=V[i];return`<button class="reel${vf&&x.t!==vf?' hide':''}" data-v="${i}" data-c="Play" aria-label="${x.t}, ${es?x.ce:x.c}"><video src="videos/${x.v}.mp4#t=0.1" poster="img/v/${x.v}.jpg" muted loop playsinline preload="none"></video><b class="play">▶</b><em class="len">${x.l}</em><span><b>${x.t}</b><small>${es?x.ce:x.c}</small></span></button>`}).join('');
 if(chips){const clients=[...new Set(V.map(x=>x.t))].filter(t=>V.filter(x=>x.t===t).length>1);
  chips.innerHTML=['',...clients].map(t=>`<button data-f="${t}" aria-pressed="${t===vf}">${t||(es?'Todos':'All')}</button>`).join('')}
};
if(reels){
 if(chips)chips.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;vf=b.dataset.f;drawV();reels.scrollTo({left:0})});
 const vstep=d=>reels.scrollBy({left:d*(reels.querySelector('.reel:not(.hide)').offsetWidth+16)*2,behavior:'smooth'});
 $('vprev').onclick=()=>vstep(-1);$('vnext').onclick=()=>vstep(1);
 reels.addEventListener('keydown',e=>{if(e.key==='ArrowRight')vstep(1);if(e.key==='ArrowLeft')vstep(-1)});
 if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  reels.addEventListener('pointerover',e=>{const r=e.target.closest('.reel');if(r&&!r.contains(e.relatedTarget))r.querySelector('video').play().catch(()=>{})});
  reels.addEventListener('pointerout',e=>{const r=e.target.closest('.reel');if(r&&!r.contains(e.relatedTarget))r.querySelector('video').pause()});
 }
 const showV=i=>{const list=VL.filter(j=>!vf||V[j].t===vf);const x=V[list.includes(i)?i:list[0]];
  reels.querySelectorAll('video').forEach(v=>v.pause());
  const lb=dlg.querySelector('.lb');lb.className='lb v';
  lb.innerHTML=`<video src="videos/${x.v}.mp4" poster="img/v/${x.v}.jpg" controls autoplay playsinline aria-label="${x.t}"></video>`;
  dlg.classList.add('vd');if(!dlg.open)dlg.showModal()};
 reels.addEventListener('click',e=>{const r=e.target.closest('.reel');if(r)showV(+r.dataset.v)});
}

/* ---------- services ticker (home) ---------- */
const tk=$('tk');
const drawT=()=>{if(!tk)return;const names=S.map(x=>es?x[1]:x[0]);
 const row=d=>Array(3).fill(names).flat().map(t=>`<span${d?' aria-hidden="true"':''}>${t}</span><i aria-hidden="true">v</i>`).join('');
 tk.innerHTML=row(0)+row(1)};

/* ---------- draw everything for the current page ---------- */
const FEAT=[['b','epicurean'],['w','artico'],['s','fimm'],['b','symposium'],['m','letras'],['s','lisabeth'],['w','cafestival'],['b','latidos'],['s','honestly']].map(([k,i])=>ix(k,i));
const draw=()=>{
 belt('b1','f',FEAT,0);
 grid('gb','b',by('b'));
 drawPC();
 projs('ge',by('e'));project();
 drawF();
 grid('gm','m',by('m'));
 cats();drawS();drawV();drawT();
};
const h1=$('h1');
const split=()=>{if(h1)h1.innerHTML=[...'Valentina Vélez'].map(c=>c===' '?' ':`<span>${c}</span>`).join('')};

/* ---------- language (remembered across pages) ---------- */
const setLang=v=>{es=v;document.documentElement.lang=v?'es':'en';
 $('l-en').setAttribute('aria-pressed',!v);$('l-es').setAttribute('aria-pressed',v);
 document.querySelectorAll('[data-k]').forEach(e=>{const k=e.dataset.k;e.innerHTML=v&&ES[k]?ES[k]:EN[k]});
 const t=document.body.dataset[v?'tes':'ten'];if(t)document.title=t;
 draw();split();try{localStorage.setItem('vv-lang',v?'es':'en')}catch(_){}};
$('l-en').onclick=()=>setLang(false);
$('l-es').onclick=()=>setLang(true);
let saved='en';try{saved=localStorage.getItem('vv-lang')||'en'}catch(_){}
setLang(saved==='es');

/* ---------- cursor + glow ---------- */
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const cur=$('cur'),blob=$('blob');
if(fine&&!still){
 let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
 addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;if(blob)blob.style.transform=`translate(${(mx-innerWidth/2)*.5}px,${(my-innerHeight/2)*.5}px)`});
 const run=()=>{cx+=(mx-cx)*.25;cy+=(my-cy)*.25;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(run)};run();
 document.addEventListener('pointerover',e=>{const t=e.target.closest('.card,.tile,[data-c]');if(!t){cur.classList.remove('big');return}
  cur.dataset.t=t.dataset.c||(es?'Ver':'View');cur.classList.add('big')});
}
}
