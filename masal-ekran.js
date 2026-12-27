// masal-ekran.js · Sprint 30: masal motoru app.js'ten taşındı (davranış aynı): masal modu (vitrin, kapak, Dinle / Boyayarak oku, sahneler),
// masalları kendi sesinle oku, masal sonrası resimli anlama + sıralama. index.html'de app.js'in HEMEN arkasından yüklenir; app.js'in üst düzey
// adlarını doğrudan kullanır, kendi adları (openTale, finishTale, renderTales, tpic, tl …) da herkese açıktır (atolye21/27 sarar).
// app.js'in içinden çağrılan adlar (tpic, tFill, tl, sceneBg, skipFree, narT) yalnız işlev içinde okunur: yükleme sırası güvenli.
// Yayın paketinde açılışta çalışmayan işlevleri app.js'inkilerle birlikte app-2.js'e gider (npm run js-ilk → app-ilk.json "ek").
'use strict';
// =============== masal modu ===============
const tpic=id=>TPICS.find(p=>p.id===id)||byId(id);
const WTR={hello:'merhaba',red:'kırmızı','candy house':'şeker ev',rabbit:'tavşan'};
const wordTr=w=>WTR[w]||((TPICS.concat(PICS)).find(p=>p.en===w)||{}).tr||'';
const tFill=p=>Object.assign(defaultFill(p),NAT[p.id]||{});
let tl=null;
const TCOL=['#ff8a65','#4fc3f7','#81c784','#ba68c8','#ffb74d','#f06292','#4db6ac','#9575cd'];
const tCol=t=>{const v=VALUES.find(y=>y.id===(t.vals||[])[0]);return v?v.color:TCOL[[...t.id].reduce((s,c)=>s+c.charCodeAt(0),0)%TCOL.length]};
const tLen=t=>t.scenes.length+(t.ends?t.ends[0].scenes.length:0),tMin=t=>Math.max(2,Math.round(tLen(t)*1.2));
const PLAY_I='<svg width="20" height="20" viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>',BRUSH_I='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4l6 6-8.5 8.5a3 3 0 0 1-2.1.9H5v-4.4a3 3 0 0 1 .9-2.1z"/><path d="M12.5 5.5l6 6"/></svg>';
function taleCard(t,later){const done=(P.talesDone||[]).includes(t.id);
  return `<button data-tale="${t.id}" class="tp${later?' later':''}${done?' done':''}" style="--tc:${tCol(t)}"><span class="tp-c">${svgOf(tpic(t.cover))}${done?'<em class="tp-ok" aria-label="okundu">✓</em>':''}${t.ends?'<em class="tp-b">Sonu sende</em>':''}${later?`<em class="tp-b">${t.age}+ yaş</em>`:''}</span><b>${esc(t.title)}</b><small>${tMin(t)} dk · ${t.age}+ yaş</small></button>`}
function taleHero(t){const vals=(t.vals||[]).map(v=>{const x=VALUES.find(y=>y.id===v);return x?`<i>${esc(x.tr)}</i>`:''}).join('');
  return `<div class="thero" style="--tc:${tCol(t)}"><span class="th-c" data-tale="${t.id}">${svgOf(tpic(t.cover))}</span><div class="th-t"><small>Bugünün masalı</small><b>${esc(t.title)}</b><span class="th-en" lang="en">${esc(t.en)}</span><span class="th-m">${vals}<i>${tMin(t)} dk</i></span><div class="th-b"><button class="btn big" data-tale-go="${t.id}" data-tm="listen">${PLAY_I} Dinle</button><button class="btn" data-tale-go="${t.id}" data-tm="paint">${BRUSH_I} Boyayarak oku</button></div></div></div>`}
function renderTales(){P.talesDone=P.talesDone||[];renderBoboStrip();try{renderPtShelf()}catch(e){}const c=P.tcat||'all',a=age();
  $('taleCats').innerHTML=TCAT.map(x=>{const n=TALES.filter(t=>(x.id==='all'||t.cat===x.id)&&!isLocked(t)).length;return `<button data-tc="${x.id}"${x.id===c?' class="sel"':''}>${x.tr}<small>${n}</small></button>`}).join('');
  const L=TALES.filter(t=>(c==='all'||t.cat===c)&&!isLocked(t)),ord=(x,y)=>((P.talesDone.includes(x.id)?1:0)-(P.talesDone.includes(y.id)?1:0))||(y.age-x.age),mine=L.filter(t=>t.age<=a).sort(ord),later=L.filter(t=>t.age>a);
  const hero=c==='all'?nextTale(null):null,nd=mine.filter(t=>!P.talesDone.includes(t.id)).length;
  let h=hero?taleHero(hero):'';
  if(c==='all'){h+=TCAT.filter(x=>x.id!=='all').map(x=>{const S=mine.filter(t=>t.cat===x.id);return S.length?`<h3 class="tsh">${x.tr}<small>${S.length} masal</small></h3><div class="tshelf">${S.map(t=>taleCard(t,false)).join('')}</div>`:''}).join('')}
  else h+=`<h3 class="tsh">${TCAT.find(x=>x.id===c).tr}<small>${nd?nd+' yeni':'hepsini okudun'}</small></h3><div class="tgrid">${mine.map(t=>taleCard(t,false)).join('')}</div>`;
  if(later.length&&!(a<=3&&ageBand()==='mini'))h+=`<h3 class="tsh">Biraz büyüyünce<small>daha uzun masallar</small></h3><div class="tshelf">${later.map(t=>taleCard(t,true)).join('')}</div>`;
  $('taleList').innerHTML=h;
  // Sprint 1 (yeni) · ekran hızlı görünsün: ilk 6 kapak hemen, kalanlar sonraki karelerde 6'şar boyanır (sonuç aynı)
  {const bs=[...$('taleList').querySelectorAll('[data-tale]')],tok=renderTales.tok=(renderTales.tok||0)+1;const pt=b=>{try{paintWith(b.classList.contains('th-c')?b:b.querySelector('.tp-c'),tFill(tpic(TALES.find(t=>t.id===b.dataset.tale).cover)))}catch(e){}};
   bs.slice(0,6).forEach(pt);let i=6;const dev=()=>{if(tok!==renderTales.tok)return;bs.slice(i,i+6).forEach(pt);i+=6;if(i<bs.length)requestAnimationFrame(dev)};if(i<bs.length)requestAnimationFrame(dev)}
  try{AgeFit.arrange($('taAll')||$('tales'),layOf('tales',ageBand()))}catch(e){}
}
$('taleCats').addEventListener('click',e=>{const b=e.target.closest('[data-tc]');if(!b)return;SFX.tap();P.tcat=b.dataset.tc;save();renderTales()});
function nextTale(cur){const a=age(),pool=TALES.filter(t=>t.age<=a&&t!==cur).sort((x,y)=>y.age-x.age);return pool.find(t=>!(P.talesDone||[]).includes(t.id))||pool[0]}
$('taleList').addEventListener('click',e=>{const g=e.target.closest('[data-tale-go]');if(g){SFX.tap();openTale(g.dataset.taleGo,g.dataset.tm);return}const b=e.target.closest('[data-tale]');if(!b)return;SFX.tap();const t=TALES.find(x=>x.id===b.dataset.tale);if(t.age>age())toast(`Bu masal ${t.age}+ yaş için; birlikte dinleyebilirsiniz`);openTale(t.id)});
$('tlPal').innerHTML=PAL.map((c,i)=>`<button style="background:${c.c}" data-i="${i}" aria-label="${c.en}"></button>`).join('');
$('tlPal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=PAL[+b.dataset.i];$('tlPal').querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));sayColor(cur)});
function openTale(id,mode){const t=TALL().find(x=>x.id===id);tl={t,i:0,ended:false,mode:mode||(t.ser?'paint':''),auto:true,list:t.scenes.map((s,i)=>({s,k:String(i)}))};show('tale');$('tlTitle').innerHTML=`${t.title}<small>${t.en}</small>`;
  $('tale').classList.remove('covered');if(tl.mode){$('tlCover').hidden=true;taleScene();return}
  const vals=(t.vals||[]).map(v=>{const x=VALUES.find(y=>y.id===v);return x?`<i style="--vc:${x.color}">${esc(x.tr)}</i>`:''}).join('');
  $('tlCover').hidden=false;$('tale').classList.add('covered');
  $('tlCover').innerHTML=`<div class="tcv" style="--tc:${tCol(t)}"><span class="tcv-c">${svgOf(tpic(t.cover))}</span><b>${esc(t.title)}</b><span class="tcv-en" lang="en">${esc(t.en)}</span><span class="tcv-m">${vals}<i>${tMin(t)} dk · ${tLen(t)} sahne</i>${t.ends?'<i>Sonunu sen seç</i>':''}</span>${t.lesson?`<p>${esc(t.lesson)}</p>`:''}<div class="tcv-b"><button class="btn big" data-tm="listen">${PLAY_I} Dinle</button><button class="btn" data-tm="paint">${BRUSH_I} Boyayarak oku</button></div><small>Dinle: resimler renkli, masal kendiliğinden ilerler. Boyayarak oku: her sahneyi sen boyarsın.</small></div>`;
  paintWith($('tlCover').querySelector('.tcv-c'),tFill(tpic(t.cover)));setTimeout(()=>{if(scr==='tale'&&!tl.mode)sayTr(t.title)},300)}
$('tlCover').addEventListener('click',e=>{const b=e.target.closest('[data-tm]');if(!b||!tl)return;SFX.tap();tl.mode=b.dataset.tm;$('tlCover').hidden=true;$('tale').classList.remove('covered');taleScene()});
const SEA_P=['fish','whale','dolphin','octopus','crab','starfish','jellyfish','seahorse','ship','boat','sailboat','submarine','shell','sandcastle','captain','diver','canoe','bucket','palm'],NIGHT_P=['moon','star','planet','rocket','comet','ufo','earth','astronaut','fireworks','owl','bed'],SNOW_P=['snowflake','snowman','penguin','cocoa','coat','scarf','gloves','pinetree'],HOME_P=['house','pot','soap','blocks','baby','mom','dad','grandma','grandpa','table','chair','bathtub','teddy','cake','candles','gift','apple','bread','soup','hoca','pinocchio','shoe','girl','boy','doll','book'];
const sceneBg=id=>SEA_P.includes(id)?'sea':NIGHT_P.includes(id)?'night':SNOW_P.includes(id)?'snow':HOME_P.includes(id)?'home':'meadow';
function bgSvg(k){const cl=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".92"><ellipse cx="0" cy="0" rx="34" ry="16"/><ellipse cx="22" cy="-10" rx="22" ry="18"/><ellipse cx="-16" cy="-6" rx="18" ry="14"/></g>`;
  const B={meadow:`<rect width="400" height="300" fill="url(#gsk)"/><circle cx="340" cy="56" r="30" fill="#ffe082"/><circle cx="340" cy="56" r="44" fill="#ffe082" opacity=".3"/>${cl(80,60,1)}${cl(230,40,.8)}<path d="M0 220Q90 170 200 210T400 200V300H0Z" fill="#a5d6a7"/><path d="M0 250Q120 215 240 245T400 235V300H0Z" fill="#81c784"/>`,
   sea:`<rect width="400" height="300" fill="url(#gsk)"/><circle cx="60" cy="56" r="28" fill="#ffe082"/>${cl(260,50,.9)}<path d="M0 200Q50 188 100 200T200 200T300 200T400 200V300H0Z" fill="#4fc3f7"/><path d="M0 230Q50 218 100 230T200 230T300 230T400 230V300H0Z" fill="#29b6f6"/><path d="M0 262Q60 252 120 262T240 262T400 260V300H0Z" fill="#ffe0b2"/>`,
   night:`<rect width="400" height="300" fill="url(#gnt)"/><circle cx="320" cy="60" r="26" fill="#fff9c4"/><circle cx="332" cy="52" r="24" fill="#283593"/>${[[40,40],[110,80],[180,30],[250,90],[380,120],[70,130],[220,60]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#fff"/>`).join('')}<path d="M0 230Q100 190 220 225T400 215V300H0Z" fill="#3949ab"/><path d="M0 260Q120 230 260 255T400 250V300H0Z" fill="#303f9f"/>`,
   snow:`<rect width="400" height="300" fill="url(#gsn)"/>${cl(90,60,.9)}${cl(300,46,.8)}${[[30,90],[120,140],[200,100],[280,150],[360,90],[60,170],[330,180]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#fff"/>`).join('')}<path d="M0 220Q100 180 210 215T400 205V300H0Z" fill="#fff"/><path d="M0 255Q130 225 250 250T400 245V300H0Z" fill="#e3f2fd"/>`,
   home:`<rect width="400" height="300" fill="#ffe8cc"/><rect x="0" y="0" width="400" height="230" fill="#fff1dc"/><g fill="#ffd9a8">${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${i*52+10}" y="0" width="20" height="230" opacity=".35"/>`).join('')}</g><rect x="270" y="40" width="90" height="80" rx="8" fill="#b3e5fc" stroke="#c58b4e" stroke-width="8"/><path d="M315 40v80M270 80h90" stroke="#c58b4e" stroke-width="5"/><rect y="230" width="400" height="70" fill="#d7a26a"/><path d="M0 230h400" stroke="#b9803f" stroke-width="5"/>`};
  return `<svg class="tbg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="gsk" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#e6f7ff"/></linearGradient><linearGradient id="gnt" x2="0" y2="1"><stop offset="0" stop-color="#1a237e"/><stop offset="1" stop-color="#5c6bc0"/></linearGradient><linearGradient id="gsn" x2="0" y2="1"><stop offset="0" stop-color="#b3d4f5"/><stop offset="1" stop-color="#eef6ff"/></linearGradient></defs>${B[k]||B.meadow}</svg>`}
const narKey=(tid,k)=>`nar|${tid}|${k}`;
async function narrateScene(sc,k){const tok=++tl.tok;let r=null;try{r=await DB.get(narKey(tl.t.id,k))}catch(e){}
  if(tok!==tl.tok||scr!=='tale')return;
  $('tlBadge').hidden=!r;
  const it=tl.list[tl.i],done=()=>{if(tok!==tl.tok||scr!=='tale'||tl.mode!=='listen'||!tl.auto||tl.list[tl.i]!==it)return;setTimeout(()=>{if(tok===tl.tok&&scr==='tale'&&tl.auto&&tl.list[tl.i]===it&&!$('tlNext').hidden&&$('tlQ').hidden)$('tlNext').click()},1800)};
  if(r){stopSpeech();await playBlob(r);if(tok===tl.tok&&scr==='tale'&&VS.mode!=='tr')setTimeout(()=>readAlong(sc,{end:done}),250);else done()}
  else if(VS.mode==='en')readAlong(sc,{end:done});else sayTr(sc.n,{end:()=>{if(tok===tl.tok&&scr==='tale')readAlong(sc,{end:done})}})}
$('tlPrev').onclick=()=>{if(!tl||tl.i<1)return;SFX.tap();tl.tok++;stopRec();tl.i--;taleScene();window.scrollTo(0,0)};
$('tlAuto').onclick=()=>{if(!tl)return;tl.auto=!tl.auto;SFX.tap();$('tlAuto').classList.toggle('off',!tl.auto);$('tlAuto').setAttribute('aria-pressed',tl.auto);toast(tl.auto?'Masal kendiliğinden ilerleyecek':'Sayfayı sen çevireceksin')};
function taleScene(){
  const {t,i}=tl,it=tl.list[i],sc=it.s,p=tpic(sc.p),pp=Object.assign({},p,{id:'tl_'+t.id+'_'+it.k});P.fills[pp.id]={};tl.pp=pp;tl.colored=false;tl.tok=(tl.tok||0);
  const total=tl.list.length+(t.ends&&!tl.ended?t.ends[0].scenes.length:0);
  $('tlDots').innerHTML=Array.from({length:total},(_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('');
  const listen=tl.mode==='listen';$('tlStage').className='vis tstage scene bg-'+sceneBg(sc.p)+(listen?' live':'');
  const sd=sc.side||[];$('tlStage').innerHTML=bgSvg(sceneBg(sc.p))+sd.slice(0,1).map(id=>`<div class="side sl" data-s="${id}">${svgOf(tpic(id))}</div>`).join('')+`<div class="main" id="tlMain"></div>`+sd.slice(1,2).map(id=>`<div class="side sr" data-s="${id}">${svgOf(tpic(id))}</div>`).join('');
  $('tlStage').querySelectorAll('.side').forEach(d=>paintWith(d,tFill(tpic(d.dataset.s))));
  const w=sc.w,wt=wordTr(w);
  const gs=t.ser&&i===0&&boSt().guess[t.id];
  $('tlNarr').innerHTML=`<span class="nbadge" id="tlBadge" hidden><svg class="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg> Anne/baba sesiyle</span>${gs?`<span class="guess">Dünkü tahminin: “${esc(gs)}”. Bakalım!</span>`:''}<p>${esc(sc.n)}</p><div class="en"><span class="kws" lang="en">${sc.en.split(' ').map(w=>`<span class="kw">${esc(w)}</span>`).join(' ')}</span>${bilPair(sc.en,sc.n,{enId:'tlEn'})}<button class="btn sm" id="tlYou">Sen oku</button></div><span class="w">Yeni kelime: <b>${esc(w)}</b>${wt?' = '+esc(wt):''}${PRON[w]?' · okunuşu: '+esc(PRON[w]):''}</span>`;
  $('tlEn').onclick=()=>{stopRec();readAlong(sc)};
  $('tlQ').hidden=true;$('tlQ').innerHTML='';$('tlNext').hidden=true;$('tlPal').hidden=false;$('tlHint').textContent='Şimdi resmi boya! Boyayınca masal devam edecek.';$('tlSkip').hidden=false;
  if(!$('tlPal').querySelector('.sel')){const b=$('tlPal').querySelector(`[data-i="${PAL.indexOf(cur)}"]`)||$('tlPal').firstChild;b.classList.add('sel')}
  const host=$('tlMain');$('tlPrev').hidden=!(listen&&i>0);$('tlAuto').hidden=!listen;$('tlAuto').classList.toggle('off',!tl.auto);
  if(listen){$('tlPal').hidden=true;$('tlSkip').hidden=true;$('tlHint').textContent='';host.innerHTML=svgOf(p);paintWith(host,tFill(p));tl.colored=true;host.onclick=null;const id=(PICS.find(x=>x.en===sc.w)||{}).id;if(id)learn(id);sceneGo(sc)}
  else if(paintMode()==='tap'){host.innerHTML=svgOf(pp);paintWith(host,{});host.onclick=e=>{const r=e.target.closest('.r');if(!r||tl.colored)return;r.setAttribute('fill',cur.c);P.fills[pp.id][r.dataset.k]=cur.c;SFX.paint();juice(e,cur.c);const svg=host.querySelector('svg');const [x,y]=svgPt(svg,e);sparkle(svg,x,y,cur.c);if(keysOf(pp).every(k=>P.fills[pp.id][k]))sceneColored()}}
  else{host.onclick=null;setupFinger(host,pp,sceneColored)}
  setTimeout(()=>{if(scr==='tale'&&tl.list[tl.i]===it)narrateScene(sc,it.k)},350);
}
const skipFree=()=>P.skipPaint==='free';
$('tlSkip').onclick=()=>{if(tl.colored)return;SFX.tap();const it=tl.list[tl.i],go=()=>{if(tl.list[tl.i]===it)sceneColored(true)};
  if(skipFree())go();else{stopRec();openGate(go,'Çocuk bu resmi boyamadan masala devam etmek istiyor. Onaylıyorsanız soruyu yanıtlayın. (Ayarlar → Oyun bölümünden çocuğun serbestçe geçmesine izin verebilirsiniz.)')}};
$('tlReplay').onclick=()=>{const it=tl.list[tl.i];if(it)narrateScene(it.s,it.k)};
function sceneColored(skip){
  if(tl.colored)return;tl.colored=true;$('tlSkip').hidden=true;const sc=tl.list[tl.i].s;if(skip===true){$('tlPal').hidden=true;$('tlHint').textContent='';sceneGo(sc);return}$('tlMain').classList.add('ok');setTimeout(()=>{const m=$('tlMain');if(m)m.classList.remove('ok')},1200);
  SFX.ok();$('tlPal').hidden=true;$('tlHint').textContent='';const id=(PICS.find(p=>p.en===sc.w)||{}).id;if(id)learn(id);
  setTimeout(()=>{if(!playing)guide('Great coloring!','Harika boyadın!',sc.w)},300);
  sceneGo(sc)}
function sceneGo(sc){
  if(sc.q){const q=sc.q,order=shuf(q.a.map((a,j)=>j));$('tlQ').hidden=false;
    $('tlQ').innerHTML=`<b>${esc(q.t)}</b>${order.map(j=>`<button class="opt" data-j="${j}">${esc(q.a[j])}</button>`).join('')}<p id="tlFb"></p>`;
    setTimeout(()=>{if(!playing)sayTr(q.t+' '+order.map((j,k)=>(k?' ya da ':'')+q.a[j]).join(''))},2600);
    $('tlQ').onclick=e=>{const b=e.target.closest('.opt');if(!b||!$('tlNext').hidden)return;const j=+b.dataset.j;
      if(j===q.ok){b.classList.add('good');$('tlFb').textContent=q.y;SFX.ok();sayTr(q.y);$('tlNext').hidden=false;giveStar()}
      else{b.classList.add('bad');$('tlFb').textContent=q.n;tone(330,0,.25,'sine',.1);sayTr(q.n)}}}
  else $('tlNext').hidden=false;
}
function chooseEnd(){const t=tl.t;$('tlStage').className='vis tstage';$('tlPrev').hidden=true;$('tlPal').hidden=true;$('tlSkip').hidden=true;$('tlHint').textContent='';$('tlNext').hidden=true;
  $('tlStage').innerHTML=t.ends.map((e,j)=>`<div class="side endc" data-j="${j}">${svgOf(tpic(e.scenes[0].p))}</div>`).join('');
  $('tlStage').querySelectorAll('.endc').forEach(d=>paintWith(d,tFill(tpic(t.ends[+d.dataset.j].scenes[0].p))));
  $('tlNarr').innerHTML='<p><b>Masalın sonunu sen seç!</b></p><div class="en">How does the story end? You choose!</div>';
  $('tlQ').hidden=false;$('tlQ').innerHTML=`<b>Sence masal nasıl bitsin?</b>${t.ends.map((e,j)=>`<button class="opt" data-end="${j}">${esc(e.label)}</button>`).join('')}`;
  $('tlQ').onclick=e=>{const b=e.target.closest('[data-end]');if(!b)return;const j=+b.dataset.end;SFX.ok();tl.ended=true;tl.endJ=j;
    t.ends[j].scenes.forEach((s,k)=>tl.list.push({s,k:'e'+j+'_'+k}));taleScene();window.scrollTo(0,0)};
  sayTr('Masalın sonunu sen seç! '+t.ends.map((e,j)=>(j?' ya da ':'')+e.label).join(''));
}
$('tlStage').addEventListener('click',e=>{const d=e.target.closest('.endc');if(d){const b=$('tlQ').querySelector(`[data-end="${d.dataset.j}"]`);if(b)b.click()}});
$('tlNext').onclick=()=>{SFX.tap();tl.tok++;stopRec();tl.i++;if(tl.i<tl.list.length){taleScene();window.scrollTo(0,0);return}if(tl.t.ends&&!tl.ended){chooseEnd();return}finishTale()};
function finishTale(){dayDo('story');day().tl=(day().tl||0)+1;const t=tl.t;
  if(t&&(t.vals||[]).length){vstate();if(P.vtTaleD!==dk()){P.vtTale={};P.vtTaleD=dk()}const kk=t.id;if(!P.vtTale[kk]){P.vtTale[kk]=1;vtAdd('flower',t.vals[0],'tale');setTimeout(()=>toast('İyilik ağacında bir çiçek açtı! 🌸'),1600)}}$('tlStage').className='vis tstage';$('tlPrev').hidden=true;$('tlAuto').hidden=true;if(t.ser)return boboEnd(t);P.talesDone=P.talesDone||[];if(!P.talesDone.includes(t.id))P.talesDone.push(t.id);day().lis++;questDo('art');save();
  $('tlQ').hidden=false;$('tlQ').innerHTML=`<b>Masal bitti!</b><div class="moral">Masalın dersi: ${esc(t.moral)}</div>${(t.vals||[]).length?`<div class="vtags">${t.vals.map(v=>{const x=VALUES.find(y=>y.id===v);return x?`<button class="vtag" data-val="${x.id}" style="--vc:${x.color}">${esc(x.tr)}</button>`:''}).join('')}</div>`:''}`;$('tlNext').hidden=true;if(!t.ser&&(t.scenes||[]).length>=3)$('tlQ').insertAdjacentHTML('beforeend','<div class="tools"><button class="btn big" id="tlRecall">Masalı hatırla ▸</button></div>');
  {const nt=nextTale(t);$('tlQ').insertAdjacentHTML('beforeend',`<div class="tools"><button class="btn" data-tl-act="list">Masal listesi</button>${nt?`<button class="btn big" data-tl-next="${nt.id}">Sıradaki masal ▸<small style="display:block;font-size:12px">${esc(nt.title)}</small></button>`:''}</div>`)}
  $('tlQ').onclick=e=>{const b=e.target.closest('[data-val]');if(b){SFX.tap();openValue(b.dataset.val);return}const n=e.target.closest('[data-tl-next]');if(n){SFX.tap();tl.skipWin=true;openTale(n.dataset.tlNext);return}if(e.target.closest('[data-tl-act]')){SFX.tap();tl.skipWin=true;show('tales')}};
  const L=tl.list.slice(-4);
  $('tlStage').innerHTML=L.map((it,i)=>`<div class="side" data-i="${i}">${svgOf(tpic(it.s.p))}</div>`).join('');
  $('tlStage').querySelectorAll('.side').forEach(d=>{const it=L[+d.dataset.i];paintWith(d,P.fills['tl_'+t.id+'_'+it.k]||tFill(tpic(it.s.p)))});
  pic=PICS.find(p=>tl.list.some(it=>it.s.p===p.id))||PICS[0];
  let fired=false;const T0=tl;const go=()=>{if(fired)return;fired=true;if(scr==='tale'&&tl===T0&&!T0.skipWin)win({stay:true})};sayTr('Masal bitti! Masalın dersi: '+t.moral,{end:go});setTimeout(go,9000);
}

// =============== masalları kendi sesinle oku ===============
let narT=null;
function renderNarrate(){
  if(!narT){$('nrTitle').textContent='Masalları kendi sesinle oku';$('nrList').innerHTML=TALL().map(t=>`<button class="btn sm nrt" data-nt="${t.id}">${esc(t.title)}</button>`).join('');$('nrScenes').innerHTML='';$('nrBack').hidden=true;return}
  const t=TALL().find(x=>x.id===narT);$('nrTitle').textContent=t.title;$('nrList').innerHTML='';$('nrBack').hidden=false;
  const rows=t.scenes.map((s,i)=>({s,k:String(i),lab:(i+1)+'. sahne'}));(t.ends||[]).forEach((e,j)=>e.scenes.forEach((s,k)=>rows.push({s,k:'e'+j+'_'+k,lab:'Son: '+e.label})));
  DB.keys().catch(()=>[]).then(keys=>{
    $('nrScenes').innerHTML=rows.map(r=>{const has=keys.includes(narKey(t.id,r.k));return `<div class="nrow" data-k="${r.k}"><small>${esc(r.lab)}</small><p>${esc(r.s.n)}</p><div class="tools" style="justify-content:flex-start;margin-top:6px"><button class="btn sm" data-na="rec">● Kaydet</button>${has?'<button class="btn sm" data-na="play">▶ Dinle</button><button class="btn sm" data-na="del">Sil</button>':''}${has?'<span class="ok small">✓ kayıtlı</span>':''}</div></div>`}).join('')});
}
$('nrList').addEventListener('click',e=>{const b=e.target.closest('[data-nt]');if(b){narT=b.dataset.nt;renderNarrate()}});
$('nrBack').onclick=()=>{stopRec();narT=null;renderNarrate()};
$('nrScenes').addEventListener('click',async e=>{const b=e.target.closest('[data-na]');if(!b)return;const k=b.closest('.nrow').dataset.k,key=narKey(narT,k);
  if(b.dataset.na==='play'){playBlob(await DB.get(key));return}
  if(b.dataset.na==='del'){await DB.del(key).catch(()=>{});renderNarrate();return}
  if(recState){stopRec();return}
  if(!navigator.mediaDevices||!window.MediaRecorder){$('nrErr').textContent='Bu cihaz ses kaydını desteklemiyor.';return}
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(err){$('nrErr').textContent=noFiles?'Mikrofon bu tarayıcıda kapalı; Umi dinlemeden devam eder.':'Mikrofon izni verilmedi.';return}
  const mr=new MediaRecorder(stream),chunks=[];recState={mr,stream};b.textContent='■ Bitir';b.classList.add('live');$('nrErr').textContent='Kaydediliyor… Metni okuyun, bitince "Bitir"e basın (en fazla 40 sn).';
  mr.ondataavailable=ev=>{if(ev.data.size)chunks.push(ev.data)};
  mr.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());recState=null;const blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'});
    if(blob.size<500){$('nrErr').textContent='Ses alınamadı, tekrar deneyin.';renderNarrate();return}
    try{await DB.put(key,{blob,t:Date.now()});$('nrErr').textContent='Kaydedildi ✓ Masal artık bu sahnede sizin sesinizle anlatılacak.';SFX.ok()}catch(err){$('nrErr').textContent='Kayıt saklanamadı.'}renderNarrate()};
  mr.start();setTimeout(()=>{if(mr.state==='recording')mr.stop()},40000);
});

// =============== masal sonrası: resimli anlama + sahneleri sıralama (yeniden anlatma) ===============
function taleRecall(t){const sc=(t.scenes||[]).filter(x=>byId(x.p));if(sc.length<3)return;const inT=new Set(sc.map(x=>x.p).concat(...sc.map(x=>x.side||[])));
  const who=sc[0].p,dis=shuf(agePics().filter(p=>!inT.has(p.id)&&p.th!=='numbers'&&p.th!=='shapes')).slice(0,2).map(p=>p.id);
  // sıralama için farklı resimli üç sahne: baş, orta, son
  const uniq=[];sc.forEach(x=>{if(!uniq.some(y=>y.p===x.p))uniq.push(x)});if(uniq.length<3)return;const seq=[uniq[0],uniq[Math.floor((uniq.length-1)/2)],uniq[uniq.length-1]];
  const box=$('jrBox');let step=0;
  const q1=()=>{const opts=shuf([who,...dis]);box.innerHTML=`<h2>Masalda hangisi vardı?</h2><p class="small">Doğru resme dokun.</p><div class="jk-opts">${opts.map(id=>`<button data-rc1="${id}" aria-label="seçenek">${wVis(id)}</button>`).join('')}</div>`;paintVis(box);$('jrDlg').classList.add('on');setTimeout(()=>sayTr('Masalda hangisi vardı?'),250);
    box.querySelectorAll('[data-rc1]').forEach(b=>b.onclick=()=>{if(b.dataset.rc1===who){SFX.ok();b.classList.add('ok');say(wEn(who)+'!');setTimeout(q2,1100)}else{SFX.no();nope(b)}})};
  const q2=()=>{let n=0;const order=shuf([0,1,2]);box.innerHTML=`<h2>Masalı sırala</h2><p class="small">Önce ne oldu? Resimlere sırayla dokun: 1, 2, 3</p><div class="tq-seq">${order.map(i=>`<button data-sq="${i}"><span class="tq-n"></span>${wVis(seq[i].p)}</button>`).join('')}</div>`;paintVis(box);
    setTimeout(()=>sayTr('Önce ne oldu? Resimlere sırayla dokun.'),200);
    box.querySelectorAll('[data-sq]').forEach(b=>b.onclick=()=>{if(b.classList.contains('ok'))return;const i=+b.dataset.sq;if(i===n){SFX.ok();b.classList.add('ok');b.querySelector('.tq-n').textContent=n+1;sayTr(seq[i].n.split(/[.!?]/)[0]);n++;if(n===3)setTimeout(fin,1800)}else{SFX.no();shake(b)}})};
  const fin=()=>{P.tq=P.tq||{};const first=!P.tq[t.id];P.tq[t.id]=dk();if(first)giveStar();save();SFX.win();box.innerHTML=`<div class="md-big" aria-hidden="true">📖</div><h2>${praise('mem')}</h2><p class="small">Masalı baştan sona sen anlattın!${first?' +1 yıldız':''}</p><div class="tools"><button class="btn big" data-buy="x">Tamam</button></div>`;guide('You told the story!','Masalı sen anlattın!')};
  q1()}
document.addEventListener('click',e=>{if(e.target.closest('#tlRecall')&&tl&&tl.t){SFX.tap();taleRecall(tl.t)}});

