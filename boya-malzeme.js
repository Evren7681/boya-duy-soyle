// boya-malzeme.js — Umi'nin Boya Dersi (2026-12-24, kullanıcının seçtiği C tasarımı): boyama ekranında gerçek malzemeler.
// Sulu boya (suyla yayılır, üst üste koyulaşır), pastel (kâğıt pürüzünde tanecikli), kara kalem (tarama, gölge), keçeli (şeffaf, parlak).
// Çocuk resme dokunursa bölge seçilen malzemeyle kendiliğinden boyanır (3–4 yaş), parmağını sürüklerse elle boyar; ikisi de çizgi dışına taşmaz.
// "Umi göstersin": Umi resmin üç büyük bölgesini o malzemeyle boyar, sonra çocuğun resmine geri döner. Üç deneme → "öğrendin".
// Malzeme katmanı resmin üstünde çarpma (multiply) karışımıyla durur: çizgiler koyu kalır, kova boyası altta görünür.
// Katman bu cihazda saklanır (IndexedDB, 'md|profil|resim'), hiçbir yere gönderilmez. app.js adlarını doğrudan kullanır.
(function(){
  if(typeof P==='undefined'||typeof regionPaths!=='function')return;
  const $m=id=>document.getElementById(id);
  const TOOLS=[
    {k:'fill',tr:'Kova',en:'Bucket',ic:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 20 L26 8 L40 22 L26 36 Z" fill="#fff3c2" stroke="#1d2a6b" stroke-width="3" stroke-linejoin="round"/><path d="M40 22 C44 28 44 34 40 36 C36 34 36 28 40 22 Z" fill="#1e88e5" stroke="#1d2a6b" stroke-width="2.4"/></svg>'},
    {k:'water',tr:'Sulu boya',en:'Watercolour',ic:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M30 6 L40 16 L22 34 L14 26 Z" fill="#c8a27a" stroke="#1d2a6b" stroke-width="2.6" stroke-linejoin="round"/><path d="M14 26 C8 28 6 34 7 41 C14 42 20 40 22 34" fill="#1e88e5" stroke="#1d2a6b" stroke-width="2.6" stroke-linejoin="round"/><circle cx="36" cy="36" r="6" fill="#bbdefb" stroke="#1d2a6b" stroke-width="2.6"/></svg>',
      les:['Wet, wet watercolour!','Islak ıslak sulu boya! Renk suyla yayılır, üst üste geçince koyulaşır.'],learn:['You learned watercolour!','Sulu boyayı öğrendin!']},
    {k:'pastel',tr:'Pastel',en:'Crayon',ic:'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="14" y="10" width="20" height="30" rx="4" fill="#f06292" stroke="#1d2a6b" stroke-width="2.6"/><path d="M14 18 H34 M14 32 H34" stroke="#1d2a6b" stroke-width="2.6"/><path d="M17 10 L20 4 H28 L31 10" fill="#f8bbd0" stroke="#1d2a6b" stroke-width="2.6" stroke-linejoin="round"/></svg>',
      les:['Crayon: layer by layer!','Pastel: kat kat sür! Önce açık renk, sonra koyu renk.'],learn:['You learned crayons!','Pasteli öğrendin!']},
    {k:'graphite',tr:'Kara kalem',en:'Pencil',ic:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 38 L13 29 L33 9 L39 15 L19 35 Z" fill="#5b5b66" stroke="#1d2a6b" stroke-width="2.6" stroke-linejoin="round"/><path d="M10 38 L13 29 L19 35 Z" fill="#f3d9b1" stroke="#1d2a6b" stroke-width="2.6" stroke-linejoin="round"/></svg>',
      les:['Pencil: lines side by side!','Kara kalem: çizgileri yan yana çiz. Sıklaşınca gölge olur.'],learn:['You learned the pencil!','Kara kalemi öğrendin!']},
    {k:'marker',tr:'Keçeli',en:'Marker',ic:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 32 L30 8 L38 13 L24 37 Z" fill="#43a047" stroke="#1d2a6b" stroke-width="2.6" stroke-linejoin="round"/><path d="M16 32 L12 41 L20 39 L24 37" fill="#a5d6a7" stroke="#1d2a6b" stroke-width="2.6" stroke-linejoin="round"/></svg>',
      les:['Marker: bright and clear!','Keçeli kalem: parlak ve şeffaf. Bir yöne doğru çiz.'],learn:['You learned markers!','Keçeli kalemi öğrendin!']}];
  const MED=()=>{P.media=P.media||{tool:'fill',has:{},learned:{},n:{}};P.media.has=P.media.has||{};P.media.learned=P.media.learned||{};P.media.n=P.media.n||{};return P.media};
  const key=id=>'md|'+pid+'|'+id,CACHE={};
  let M=null;   // etkin malzeme katmanı: {c,ctx,tmp,tx,regs,s,Pp,p,undo:[]}
  const reduce=()=>document.documentElement.dataset.motion==='r'||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  // ---------- araç çubuğu ----------
  function bar(){const dock=$m('pDock');if(!dock||$m('mdBar'))return;
    const pal=$m('pal'),tools=$m('pTools');if(!pal||!tools)return;
        // Fırça düğmesi resmin sağ üst köşesinde (resim yeniden çizilince geri eklenir): üst çubuk, palet ve araç sırası olduğu gibi kalır
    const put=()=>{if($m('pMed')||!allowed())return;const pg=$m('page');if(!pg)return;pg.insertAdjacentHTML('beforeend',`<button class="bm-pmed" id="pMed" aria-label="Fırça: boya malzemeleri" aria-expanded="${open}"><span class="bm-cur" aria-hidden="true"></span></button>`);
      $m('pMed').onclick=e=>{e.stopPropagation();SFX.tap();tray(!open)};barState()};
    PUT=put;put();
    pal.insertAdjacentHTML('beforebegin',`<div class="bm-tray" id="mdTray" hidden><div class="bm-bar" id="mdBar" role="group" aria-label="Boya malzemeleri">${TOOLS.map(t=>`<button class="bm-t" data-md="${t.k}" aria-label="${t.tr}" aria-pressed="false"><span class="bm-ic">${t.ic}</span><span class="qtx">${t.tr}</span><i class="bm-ok" aria-hidden="true" hidden>✓</i></button>`).join('')}</div>
      <div class="bm-les" id="mdLes" hidden><span class="bm-umi" aria-hidden="true"></span><span class="bm-lt"><b id="mdLt"></b><small id="mdLd"></small></span><button class="bm-show" id="mdShow" aria-label="Umi göstersin">${qBtn('👀','Umi göstersin')}</button></div></div>`);
    $m('mdBar').addEventListener('click',e=>{const b=e.target.closest('[data-md]');if(!b)return;SFX.tap();pick(b.dataset.md,true)});
    $m('mdShow').onclick=()=>{SFX.tap();demo()};
    // geri al: önce malzeme katmanının son vuruşu
    const u=$m('pUndo'),orig=u.onclick;u.onclick=function(){if(M&&M.undo.length){restore(M.undo.pop());persist();SFX.flip();if(!M.undo.length)try{pUndoState()}catch(e){}return}return orig&&orig.apply(this,arguments)}}
  let open=false,PUT=null;function tray(on){open=!!on;const t=$m('mdTray');if(t)t.hidden=!open;const b=$m('pMed');if(b){b.setAttribute('aria-expanded',open);b.classList.toggle('on',open)}}
  function barState(){const m=MED();{const c=document.querySelector('#pMed .bm-cur'),T=TOOLS.find(x=>x.k===m.tool)||TOOLS[0];if(c)c.innerHTML=T.ic}document.querySelectorAll('#mdBar [data-md]').forEach(b=>{const on=b.dataset.md===m.tool;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);const ok=b.querySelector('.bm-ok');if(ok)ok.hidden=!m.learned[b.dataset.md]});
    const t=TOOLS.find(x=>x.k===m.tool),L=$m('mdLes');if(!L)return;L.hidden=!t||!t.les;if(t&&t.les){$m('mdLt').textContent=t.tr;{const d=t.les[1].replace(/^[^:!]*[:!]\s*/,'');$m('mdLd').textContent=d.charAt(0).toLocaleUpperCase('tr')+d.slice(1)}const u=L.querySelector('.bm-umi');if(u&&!u.firstChild)try{u.innerHTML=boboHtml('idle_wave')}catch(e){}}}
  function pick(k,speak){const m=MED();m.tool=k;save();barState();mount();const t=TOOLS.find(x=>x.k===k);if(speak&&t&&t.les)guide(t.les[0],t.les[1])}
  // ---------- katman yerleşimi ----------
  const allowed=()=>{try{return !!ptools().texture}catch(e){return true}};
  function mount(){if(typeof scr==='undefined'||scr!=='color'||!pic)return;bar();{const b=$m('pMed');if(b&&!allowed())b.remove();else if(!b&&allowed()&&PUT)PUT()}if(!allowed()){tray(false);if(MED().tool!=='fill'){MED().tool='fill'}}barState();const host=$m('page');if(!host)return;M=null;host.querySelectorAll('.bm-ov').forEach(x=>x.remove());
    const m=MED();if(m.tool==='fill')overlay(host);else build(host);if(PUT&&allowed())PUT()}
  // kova kipinde: kayıtlı malzeme katmanı resmin üstünde (dokunmayı geçirir)
  function overlay(host){if(!MED().has[pic.id])return;const p=pic;layer(p.id).then(u=>{if(!u||pic!==p||MED().tool!=='fill')return;const box=host.querySelector('.fpage')||host.querySelector('svg');if(!box)return;
      const im=document.createElement('img');im.className='bm-ov';im.alt='';im.src=u;im.style.cssText=`left:${box.offsetLeft}px;top:${box.offsetTop}px;width:${box.offsetWidth}px;height:${box.offsetHeight}px`;host.appendChild(im)})}
  function build(host){const p=pic,W=Math.max(160,Math.min(host.clientWidth-16||320,(host.clientHeight||9999)-12)),dpr=Math.min(2,devicePixelRatio||1),Pp=Math.round(W*dpr),s=Pp/300;
    host.innerHTML=`<div class="fpage bm-page" style="width:${W}px;margin:0 auto"><svg class="fbot" viewBox="0 0 300 300"><g stroke="none">${p.svg}</g></svg><canvas class="bm-cv" aria-label="${esc(p.tr)} boyama sayfası" role="img"></canvas><svg class="ftop" viewBox="0 0 300 300"><g fill="none" stroke="#1d2a6b" stroke-width="6" stroke-linejoin="round">${p.svg}</g></svg></div>`;
    const bot=host.querySelector('.fbot'),top=host.querySelector('.ftop'),c=host.querySelector('canvas');c.width=c.height=Pp;
    paintWith(bot,P.fills[p.id]);try{texPaint(bot,p)}catch(e){}top.querySelectorAll('.r').forEach(r=>r.setAttribute('fill','none'));
    const regs=regionPaths(bot),ctx=c.getContext('2d',{willReadFrequently:true}),tmp=document.createElement('canvas');tmp.width=tmp.height=Pp;
    M={c,ctx,tmp,tx:tmp.getContext('2d'),regs,s,Pp,p,undo:[],bb:{}};
    if(MED().has[p.id])layer(p.id).then(u=>{if(!u||!M||M.p!==p)return;const im=new Image();im.onload=()=>{if(M&&M.p===p)ctx.drawImage(im,0,0,Pp,Pp)};im.src=u});
    let down=null;const pt=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*300/r.height]};
    c.onpointerdown=e=>{e.preventDefault();if(open)tray(false);const q=pt(e),i=which(q);if(i<0)return;snapU();
      if(typeof eraseOn!=='undefined'&&eraseOn){wipe(i);persist();SFX.pop();return}down={i,a:q,last:q,t:performance.now(),moved:0};try{c.setPointerCapture(e.pointerId)}catch(_){}};
    c.onpointermove=e=>{if(!down)return;const q=pt(e);down.moved+=Math.hypot(q[0]-down.last[0],q[1]-down.last[1]);if(down.moved<4&&performance.now()-down.t<180)return;stroke(down.i,[[down.last,q]]);down.last=q;down.drew=1};
    c.onpointerup=c.onpointercancel=()=>{if(!down)return;const d=down;down=null;if(!d.drew)autofill(d.i,MED().tool,cur.c);else after()};
    renderStamps()}
  const which=q=>{const g=M.ctx;g.setTransform(M.s,0,0,M.s,0,0);for(let i=M.regs.length-1;i>=0;i--)if(g.isPointInPath(M.regs[i].p,q[0]*M.s,q[1]*M.s)){g.setTransform(1,0,0,1,0,0);return i}g.setTransform(1,0,0,1,0,0);return -1};
  // ---------- malzemeler: tek "leke" ----------
  function dab(g,tool,col,x,y){const R=Math.random;
    if(tool==='graphite'){g.fillStyle='#3a3a44';for(let i=0;i<3;i++){g.globalAlpha=.28+.32*R();const z=.7+R()*.8;g.fillRect(x+(R()-.5)*1.4,y+(R()-.5)*1.4,z,z)}}
    else if(tool==='pastel'){g.fillStyle=col;const r=8;for(let i=0;i<18;i++){const a=R()*6.283,d=Math.sqrt(R())*r,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;if(((px*7.3|0)^(py*5.1|0))%5===0)continue;g.globalAlpha=.45+.3*R();g.fillRect(px,py,1.8,1.8)}}
    else if(tool==='water'){g.fillStyle=col;g.globalAlpha=.075;const r=12+R()*7;g.beginPath();g.arc(x+(R()-.5)*3,y+(R()-.5)*3,r,0,7);g.fill()}
    else{g.fillStyle=col;g.globalAlpha=.2;g.beginPath();g.arc(x,y,6,0,7);g.fill()}}
  // bir bölgeye kırpılmış vuruş(lar): geçici tuvalde çizilir, bölgeyle kesilir, üstteki bölgeler çıkarılır, katmana eklenir
  function stroke(i,segs,tool,col){tool=tool||MED().tool;col=col||cur.c;const {tx,tmp,s,Pp,regs}=M;tx.setTransform(1,0,0,1,0,0);tx.globalAlpha=1;tx.filter='none';tx.globalCompositeOperation='source-over';tx.clearRect(0,0,Pp,Pp);tx.setTransform(s,0,0,s,0,0);
    tx.filter=tool==='water'?`blur(${1.3*s}px)`:'none';
    for(const [a,b] of segs){const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/(tool==='water'?3:1.4)));for(let k=0;k<=n;k++)dab(tx,tool,col,a[0]+dx*k/n,a[1]+dy*k/n)}
    tx.filter='none';tx.globalAlpha=1;tx.globalCompositeOperation='destination-in';tx.fill(regs[i].p);tx.globalCompositeOperation='destination-out';regs.slice(i+1).forEach(r=>tx.fill(r.p));
    tx.setTransform(1,0,0,1,0,0);tx.globalCompositeOperation='source-over';M.ctx.globalCompositeOperation=tool==='water'||tool==='marker'?'multiply':'source-over';M.ctx.drawImage(tmp,0,0);M.ctx.globalCompositeOperation='source-over'}
  function wipe(i){const {tx,tmp,s,Pp,regs}=M;tx.setTransform(1,0,0,1,0,0);tx.clearRect(0,0,Pp,Pp);tx.setTransform(s,0,0,s,0,0);tx.fillStyle='#000';tx.fill(regs[i].p);tx.globalCompositeOperation='destination-out';regs.slice(i+1).forEach(r=>tx.fill(r.p));tx.globalCompositeOperation='source-over';tx.setTransform(1,0,0,1,0,0);
    M.ctx.globalCompositeOperation='destination-out';M.ctx.drawImage(tmp,0,0);M.ctx.globalCompositeOperation='source-over'}
  function bbox(i){if(M.bb[i])return M.bb[i];const g=M.ctx,p=M.regs[i].p,s=M.s;let a=[300,300,0,0];g.setTransform(s,0,0,s,0,0);for(let y=0;y<300;y+=4)for(let x=0;x<300;x+=4)if(g.isPointInPath(p,x*s,y*s)){a[0]=Math.min(a[0],x);a[1]=Math.min(a[1],y);a[2]=Math.max(a[2],x);a[3]=Math.max(a[3],y)}
    g.setTransform(1,0,0,1,0,0);return M.bb[i]=[a[0]-5,a[1]-5,a[2]+5,a[3]+5]}
  // tek dokunuşta malzemenin kendi uygulaması: kalemde çapraz tarama, pastelde zikzak, suluboyada üst üste ıslak lekeler + koyu kenar, keçelide sık paralel çizgi
  function plan(i,tool){const [x0,y0,x1,y1]=bbox(i),L=[];
    if(tool==='graphite'){for(let c=x0-(y1-y0);c<x1;c+=6.5)L.push([[c,y1],[c+(y1-y0),y0]])}
    else if(tool==='pastel'){for(let y=y0;y<=y1;y+=6){for(let x=x0;x<x1;x+=14)L.push([[x,y-3],[x+14,y+3]])}}
    else if(tool==='marker'){for(let y=y0;y<=y1;y+=4.5)L.push([[x0,y],[x1,y]])}
    else{for(let y=y0;y<=y1;y+=16)for(let x=x0;x<=x1;x+=16){const jx=x+(Math.random()-.5)*10,jy=y+(Math.random()-.5)*10;L.push([[jx,jy],[jx+(Math.random()-.5)*18,jy+(Math.random()-.5)*18]])}
      for(let k=0;k<10;k++){const x=x0+Math.random()*(x1-x0),y=y0+Math.random()*(y1-y0);L.push([[x,y],[x+6,y+4]])}}return L}
  function autofill(i,tool,col,cb){if(!M)return;const L=plan(i,tool),per=Math.max(1,Math.ceil(L.length/(reduce()?1:22))),me=M;let j=0;
    const step=()=>{if(M!==me)return;stroke(i,L.slice(j,j+per),tool,col);j+=per;if(j<L.length)requestAnimationFrame(step);else{if(tool==='water')edge(i,col);if(cb)cb();else after()}};SFX.pop();step()}
  // suluboyanın kurudukça koyulaşan kenarı
  function edge(i,col){const {tx,tmp,s,Pp,regs}=M;tx.setTransform(1,0,0,1,0,0);tx.clearRect(0,0,Pp,Pp);tx.setTransform(s,0,0,s,0,0);tx.globalAlpha=.22;tx.strokeStyle=col;tx.lineWidth=5;tx.filter=`blur(${1.5*s}px)`;tx.stroke(regs[i].p);tx.filter='none';tx.globalAlpha=1;
    tx.globalCompositeOperation='destination-in';tx.fill(regs[i].p);tx.globalCompositeOperation='destination-out';regs.slice(i+1).forEach(r=>tx.fill(r.p));tx.setTransform(1,0,0,1,0,0);tx.globalCompositeOperation='source-over';M.ctx.globalCompositeOperation='multiply';M.ctx.drawImage(tmp,0,0);M.ctx.globalCompositeOperation='source-over'}
  // ---------- geri al, kayıt, öğrenme ----------
  function snapU(){try{M.undo.push(M.ctx.getImageData(0,0,M.Pp,M.Pp));if(M.undo.length>8)M.undo.shift();const u=$m('pUndo');if(u)u.disabled=false}catch(e){}}
  function restore(d){M.ctx.putImageData(d,0,0)}
  let svT=null;function persist(){if(!M)return;const p=M.p,c=M.c;clearTimeout(svT);svT=setTimeout(()=>{try{const u=c.toDataURL('image/png');CACHE[p.id]=u;DB.put(key(p.id),u).catch(()=>{});const m=MED();if(!m.has[p.id]){m.has[p.id]=1;save()}}catch(e){}},350)}
  function after(){persist();$m('done')&&$m('done').classList.remove('on');const m=MED(),t=m.tool;m.n[t]=(m.n[t]||0)+1;if(!m.learned[t]&&m.n[t]>=3){m.learned[t]=1;save();const T=TOOLS.find(x=>x.k===t);barState();try{SFX.star()}catch(e){}if(T)guide(T.learn[0],T.learn[1])}else save()}
  function layer(id){if(CACHE[id])return Promise.resolve(CACHE[id]);return DB.get(key(id)).then(u=>{if(u)CACHE[id]=u;return u||null}).catch(()=>null)}
  function clear(id){delete CACHE[id];const m=MED();delete m.has[id];DB.del(key(id)).catch(()=>{});if(M&&M.p.id===id)M.ctx.clearRect(0,0,M.Pp,M.Pp)}
  // ---------- Umi göstersin ----------
  function demo(){const m=MED();if(m.tool==='fill')return;if(!M)mount();if(!M)return;const t=TOOLS.find(x=>x.k===m.tool),me=M;
    let before=null;try{before=M.ctx.getImageData(0,0,M.Pp,M.Pp)}catch(e){}
    const sizes=M.regs.map((r,i)=>{const b=bbox(i);return [i,(b[2]-b[0])*(b[3]-b[1])]}).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);
    const cols=['#1e88e5','#fb8c00','#43a047'];guide(t.les[0],'Bak, Umi gösteriyor: '+t.les[1]);$m('mdShow').disabled=true;
    let k=0;const next=()=>{if(M!==me)return;if(k>=sizes.length){setTimeout(()=>{if(M===me&&before)M.ctx.putImageData(before,0,0);$m('mdShow').disabled=false;guide('Your turn!','Şimdi sıra sende!')},reduce()?600:1800);return}
      const i=sizes[k],c=cols[k++];autofill(i,m.tool,c,()=>setTimeout(next,reduce()?0:350))};next()}
  // Sanat Duvarı / Bitti görüntüsü: resim + malzeme katmanı (çarpma) birlikte
  function compose(svg,px,id){return layer(id||(pic&&pic.id)).then(u=>new Promise((res,rej)=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,px,px);x.drawImage(im,0,0,px,px);
      if(!u)return res(c.toDataURL('image/jpeg',.85));const L=new Image();L.onload=()=>{x.globalCompositeOperation='multiply';x.drawImage(L,0,0,px,px);res(c.toDataURL('image/jpeg',.85))};L.onerror=()=>res(c.toDataURL('image/jpeg',.85));L.src=u};im.onerror=rej;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}))}
  const has=id=>!!MED().has[id];
  window.BDS_MED={mount,pick,demo,clear,has,compose,layer,TOOLS,get state(){return M}};
  if(typeof scr!=='undefined'&&scr==='color')mount();
})();
