// tema.js — Sprint 4 (yeni plan): Tema motoru + Kelime Albümü + 2 yeni oyun (Ağla Topla, Gölge Eşleştir).
// Veri: temalar.js (TEMALAR; tools/tema.mjs ← content/temalar/*.json), görseller temalar-svg.js (gecikmeli).
// Tema haftalık otomatik döner (P.temaSel ile ebeveyn sabitler). Kelimeler uygulama resimleri (PICS); öğrenme kaydı ortak aralıklı tekrar (srs / WordLoop).
// app.js'in üst düzey adlarını doğrudan kullanır (kitler.js / meydan.js gibi). Sakin teknoloji: süre, puan, kaybetme yok; yanlışta nazik ipucu.
(function(){
  const T=typeof TEMALAR!=='undefined'?TEMALAR:[];if(!T.length)return;
  const NW={3:4,4:4,5:6,6:8,7:8},NOPT={3:2,4:3,5:3,6:4,7:4},ROUNDS=5;
  // 6 etkinlik: 4 mevcut oyun (tema kelimeleriyle) + 2 yeni
  const ACTS=[['find','🔎','Dinle, bul','Listen and find'],['memory','🃏','Hafıza','Memory'],['bpop','🫧','Kabarcık','Bubbles'],['speak','🎤','Söyle','Say it'],['net','🥅','Ağla topla','Catch it'],['shadow','🌑','Gölge','Shadows']];
  let svgP=null;const svgLoad=()=>window.BDS_TEMA_SVG?Promise.resolve():(svgP=svgP||new Promise((ok,no)=>{const s=document.createElement('script');s.src='temalar-svg.js';s.onload=ok;s.onerror=()=>{svgP=null;no()};document.head.appendChild(s)}));
  const wk=()=>{try{return window.BDS_KABUK.weekKey()}catch(e){return dk()}};
  const weekNo=()=>{const [y,m,d]=wk().split('-').map(Number);return Math.floor(Date.UTC(y,m-1,d)/(7*864e5))};
  function temaCur(){const s=P&&P.temaSel,t=T.find(x=>x.id===s);return t||T[((weekNo()%T.length)+T.length)%T.length]}
  function st(){P.tema=P.tema||{};const k=temaCur().id+'|'+wk();return P.tema[k]=P.tema[k]||{done:{},mek:0}}
  const temaWords=()=>temaCur().kelimeler.slice(0,NW[age()]||6).filter(id=>byId(id));
  const stageOf=id=>{try{return WordLoop.stage(srs()[id])}catch(e){return -1}};
  const sv=(s,cls)=>String(s||'').replace(/^<svg /,`<svg class="${cls}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" `);
  const picHtml=id=>{const p=byId(id);return p?svgOf(p):''};
  const paintIn=el=>el.querySelectorAll('[data-pic]').forEach(e=>{try{paintWith(e,defaultFill(byId(e.dataset.pic)))}catch(x){}});
  if(typeof KIDS!=='undefined'&&!KIDS.includes('tema'))KIDS.push('tema');

  // ---- ekran ----
  document.body.insertAdjacentHTML('beforeend',`<section class="scr" id="tema"><div class="hdr">${typeof MAPB!=='undefined'?MAPB:'<button class="mapb" data-go="home0" aria-label="Ana ekran"><span aria-hidden="true">🏠</span><b>Ana ekran</b></button>'}<h2 id="tmT"></h2></div>
    <div class="tm-scene" id="tmScene"><div class="tm-bg" id="tmBg" aria-hidden="true"></div><div class="tm-hi" id="tmHi"></div></div>
    <div class="tm-acts" id="tmActs" role="group" aria-label="Tema etkinlikleri"></div>
    <div class="tm-play" id="tmPlay" hidden></div>
    <button class="tm-mek" id="tmMek" hidden aria-label="Şişede mektup"><span aria-hidden="true">🍾</span><b>Şişede bir mektup var!</b></button>
    <div class="tm-alb" id="tmAlb" role="group" aria-label="Kelime Albümüm"></div>
    <h3 class="tm-h" id="tmColH">Boya</h3><div class="tm-col" id="tmCol"></div></section>`);
  const $t=id=>document.getElementById(id);

  function renderTema(){if(!P)return;const t=temaCur(),s=st();$t('tmT').textContent=t.ikon+' '+t.ad;$('tema').style.setProperty('--tm',t.renk);
    $t('tmHi').innerHTML=`<b lang="en">${esc(t.selam[0])}</b><small>${esc(t.selam[1])}</small>${bilPair(t.selam[0],t.selam[1])}`;
    svgLoad().then(()=>{const S=window.BDS_TEMA_SVG[t.id]||{};$t('tmBg').innerHTML=sv(S.sahne,'tm-svg')+`<img class="f3k" src="src/assets-pack/flow-3d-v1/tema/${t.id}.webp" alt="" decoding="async">`;renderAlb()}).catch(()=>{});
    $t('tmActs').innerHTML=ACTS.map(([k,ic,tr,en])=>`<button class="tm-act${s.done[k]?' done':''}" data-tact="${k}" aria-label="${esc(tr)}${s.done[k]?' (yapıldı)':''}"><span class="tm-ic" aria-hidden="true">${ic}</span><b>${esc(tr)}</b>${s.done[k]?'<i class="tm-ok" aria-hidden="true">✓</i>':''}</button>`).join('');
    $t('tmMek').hidden=!(Object.keys(s.done).length>=4&&!s.mek);
    renderAlb();renderCol()}
  // Kelime Albümü: tema başına bir sayfa; kart aşaması aralıklı tekrardan (soluk = gördü, renkli = tanıdı, parlak = öğrendi); tekrar zamanı gelen kart sallanır. Sayı yok.
  function renderAlb(){const t=temaCur(),ws=temaWords(),due=new Set(loopDue()),S=(window.BDS_TEMA_SVG||{})[t.id],ns=Math.min(t.nStk,(P.temaStk||{})[t.id]||0);
    $t('tmAlb').innerHTML=`<div class="tm-alb-h"><b>Kelime Albümüm</b><small lang="en">My word album</small></div><div class="tm-cards">${ws.map(id=>{const p=byId(id),g=stageOf(id);
      return `<button class="tm-card g${g}${due.has(id)?' due':''}" data-tw="${id}" aria-label="${esc(p.tr)} = ${esc(p.en)}${due.has(id)?' (bugün selam ver)':''}"><span class="tm-pic" data-pic="${id}" aria-hidden="true">${picHtml(id)}</span><b lang="en">${esc(p.en)}</b><small>${esc(p.tr)}</small></button>`}).join('')}</div>
      ${S&&t.nStk?`<div class="tm-stk" aria-label="Tema çıkartmaları">${S.stk.map((x,i)=>`<span class="tm-s${i<ns?' on':''}" aria-hidden="true">${x}</span>`).join('')}</div>`:''}`;paintIn($t('tmAlb'))}
  function renderCol(){const t=temaCur();const L=CPICS().filter(p=>t.boyama.includes(p.id)&&ageOK(p));$t('tmColH').hidden=$t('tmCol').hidden=!L.length;if(!L.length)return;
    const draw=()=>{$t('tmCol').innerHTML=L.map(p=>`<button class="pic tm-pg" data-tpg="${p.id}" aria-label="${esc(p.tr)}">${svgOf(p)}<b lang="en">${esc(p.en)}</b></button>`).join('')};
    draw();if(L.some(p=>!sbReady(p)))sbLoad().then(()=>{if(scr==='tema')draw()}).catch(()=>{})}

  // ---- etkinlik bitti → işaret + tema çıkartması ----
  function temaDone(k){const s=st(),t=temaCur();if(s.done[k])return;s.done[k]=1;P.temaStk=P.temaStk||{};if((P.temaStk[t.id]||0)<t.nStk)P.temaStk[t.id]=(P.temaStk[t.id]||0)+1;save();
    svgLoad().then(()=>{const S=window.BDS_TEMA_SVG[t.id],i=P.temaStk[t.id]-1;if(!S||!S.stk[i])return;let b=$('tmBadge');if(!b){document.body.insertAdjacentHTML('beforeend','<div id="tmBadge" class="stk-badge" role="status" aria-live="polite"></div>');b=$('tmBadge')}
      b.innerHTML=`<span class="stk-art" aria-hidden="true">${S.stk[i]}</span><span class="stk-sr">Yeni tema çıkartması</span>`;b.classList.remove('on');void b.offsetWidth;b.classList.add('on');try{SFX.star()}catch(e){}setTimeout(()=>b.classList.remove('on'),2600)}).catch(()=>{})}
  {const _rw=roundWin;roundWin=function(o){const r=run;_rw(o);if(r&&r.from==='tema'&&r.temaAct&&r.n>=r.need)temaDone(r.temaAct)}}

  // ---- 2 yeni oyun: Ağla Topla (söylenen deniz canlısını ağa at: sürükle ya da dokun) · Gölge Eşleştir (gölgenin sahibini bul) ----
  let G=null;
  function playStart(k){const ws=temaWords();G={k,n:0,miss:0,ws,last:null};$t('tmPlay').hidden=false;$t('tmActs').hidden=true;$t('tmAlb').hidden=true;playRound();$t('tmPlay').scrollIntoView({block:'center'})}
  function playEnd(done){$t('tmPlay').hidden=true;$t('tmPlay').innerHTML='';$t('tmActs').hidden=false;$t('tmAlb').hidden=false;const k=G&&G.k;G=null;if(done&&k){temaDone(k);celebrate(()=>{});renderTema()}}
  function playRound(){const ws=G.ws,no=Math.min(NOPT[age()]||3,ws.length);let tgt=shuf(ws.filter(x=>x!==G.last))[0]||ws[0];G.last=tgt;G.tgt=tgt;G.miss=0;
    const opts=shuf([tgt,...shuf(ws.filter(x=>x!==tgt)).slice(0,no-1)]),p=byId(tgt);
    const top=G.k==='net'?`<div class="tm-net" id="tmNet" aria-hidden="true">🥅</div>`:`<div class="tm-shadow" data-pic="${tgt}" aria-hidden="true">${picHtml(tgt)}</div>`;
    $t('tmPlay').innerHTML=`<div class="tm-ph"><button class="round" id="tmStop" aria-label="Bitir">${qBtn('✕','Bitir')}</button><span class="tm-dots" aria-hidden="true">${'●'.repeat(G.n)}${'○'.repeat(ROUNDS-G.n)}</span><button class="round" id="tmAgain" aria-label="Tekrar dinle">🔊</button></div>
      ${top}<div class="tm-opts${G.k==='net'?' swim':''}">${opts.map(id=>`<button class="tm-opt" data-opt="${id}" data-pic="${id}" aria-label="${esc(byId(id).tr)}">${picHtml(id)}</button>`).join('')}</div>`;
    paintIn($t('tmPlay'));const sh=$t('tmPlay').querySelector('.tm-shadow');if(sh)sh.querySelectorAll('.r').forEach(r=>r.setAttribute('fill','#2B2A4C'));
    sayQ()}
  function sayQ(){if(!G)return;const p=byId(G.tgt);if(G.k==='net')guide(`Catch the ${p.en}!`,`${p.tr} ağa! (${p.en})`);else guide(`Whose shadow is this? It is the ${p.en}!`,`Bu kimin gölgesi? (${p.en})`)}
  function judge(id,btn){if(!G)return;const p=byId(G.tgt);
    if(id===G.tgt){SFX.ok();try{srsOk(id);heard(p.en,p.tr,'tema')}catch(e){}btn.classList.add('ok');if(G.k==='net'){const n=$t('tmNet');if(n){n.classList.add('got');n.innerHTML='🥅'+btn.innerHTML}}
      say(cap(p.en)+'!');G.n++;save();setTimeout(()=>{if(!G)return;if(G.n>=ROUNDS)playEnd(true);else playRound()},1300);return}
    G.miss++;try{srsBad(G.tgt)}catch(e){}SFX.tap();btn.classList.add('no');setTimeout(()=>btn.classList.remove('no'),500);
    if(G.miss>=2){const r=$t('tmPlay').querySelector(`[data-opt="${G.tgt}"]`);if(r)r.classList.add('hint')}sayQ()}
  // sürükle-bırak (Ağla Topla): ağın üstüne bırakılırsa seçilmiş sayılır; kısa dokunuş da seçer
  {let d=null;const pl=$t('tmPlay');
    pl.addEventListener('pointerdown',e=>{const b=e.target.closest('.tm-opt');if(!b||!G||G.k!=='net')return;d={b,x:e.clientX,y:e.clientY,m:false};try{b.setPointerCapture(e.pointerId)}catch(x){}});
    pl.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>8)d.m=true;if(d.m)d.b.style.transform=`translate(${dx}px,${dy}px)`});
    pl.addEventListener('pointerup',e=>{if(!d)return;const D=d;d=null;D.b.style.transform='';if(!D.m)return;const n=$t('tmNet'),r=n&&n.getBoundingClientRect();
      D.b.dataset.drag='1';setTimeout(()=>{delete D.b.dataset.drag},0);if(r&&e.clientX>=r.left-30&&e.clientX<=r.right+30&&e.clientY>=r.top-30&&e.clientY<=r.bottom+30)judge(D.b.dataset.opt,D.b);else SFX.tap()})}

  // ---- şişede mektup: haftanın en az 4 etkinliği bitince; o hafta tanıdığı / öğrendiği kelimeler ----
  function mektup(){const t=temaCur(),s=st();s.mek=1;save();const L=temaWords().filter(id=>stageOf(id)>=1);
    $t('tmPlay').hidden=false;$t('tmPlay').innerHTML=`<div class="tm-letter"><span class="tm-bottle" aria-hidden="true">🍾</span><p><b lang="en">${esc(t.mektup[0])}</b><small>${esc(t.mektup[1])}</small></p>${bilPair(t.mektup[0],t.mektup[1])}
      <div class="tm-cards">${(L.length?L:temaWords().slice(0,3)).map(id=>{const p=byId(id);return `<button class="tm-card g2" data-tw="${id}" aria-label="${esc(p.tr)} = ${esc(p.en)}"><span class="tm-pic" data-pic="${id}" aria-hidden="true">${picHtml(id)}</span><b lang="en">${esc(p.en)}</b><small>${esc(p.tr)}</small></button>`}).join('')}</div>
      <button class="btn" id="tmMekOk">${qBtn('✓','Tamam')}</button></div>`;paintIn($t('tmPlay'));$t('tmMek').hidden=true;SFX.star();guide(t.mektup[0],t.mektup[1])}

  $('tema').addEventListener('click',e=>{const t=e.target;if(t.closest('[data-drag]'))return;
    const a=t.closest('[data-tact]');if(a){SFX.tap();const k=a.dataset.tact;if(k==='net'||k==='shadow')return playStart(k);if(typeof GAMES==='undefined'||!GAMES[k])return playStart('shadow');
      startRun(k,{pool:temaWords(),from:'tema'});if(run)run.temaAct=k;return}
    const o=t.closest('.tm-opt');if(o){judge(o.dataset.opt,o);return}
    if(t.closest('#tmStop')){SFX.tap();playEnd(false);return}if(t.closest('#tmAgain')){SFX.tap();sayQ();return}
    if(t.closest('#tmMek')){mektup();return}if(t.closest('#tmMekOk')){SFX.tap();$t('tmPlay').hidden=true;$t('tmPlay').innerHTML='';return}
    const c=t.closest('[data-tw]');if(c){const id=c.dataset.tw,p=byId(id);SFX.pop();try{srsSeen(id);heard(p.en,p.tr,'tema')}catch(x){}guide(cap(p.en)+'!',p.tr+' = '+p.en);c.classList.remove('due');save();return}
    const g=t.closest('[data-tpg]');if(g){SFX.tap();openPic(g.dataset.tpg);return}});
  SHOW_HOOKS.push(id=>{if(id==='tema'){if(G)playEnd(false);renderTema();const p=P;if(p&&p.temaHi!==wk()){p.temaHi=wk();save();setTimeout(()=>{if(scr==='tema'){const t=temaCur();guide(t.selam[0],t.selam[1])}},500)}}
    if(id==='hub')hubCard()});

  // ---- kasabada tema haftası kartı (haritanın altında) ----
  function hubCard(){const at=$('hubHero')||$('hubDaily');if(!P||!at)return;const t=temaCur();let c=$('hubTema');if(!c){at.insertAdjacentHTML('afterend','<button class="hub-tema" id="hubTema"></button>');c=$('hubTema')} // Umi/Babi sahnesinin (saklambaç, hediye) altında: onları aşağı itmesin
    const n=Object.keys(st().done).length;c.style.setProperty('--tm',t.renk);c.setAttribute('aria-label',t.ad);
    c.innerHTML=`<span class="ht-i" aria-hidden="true">${t.ikon}</span><span class="ht-t"><small>Bu hafta kasabada</small><b>${esc(t.ad)}</b></span><span class="ht-f" aria-hidden="true">${'🚩'.repeat(Math.min(3,1+Math.floor(n/2)))}</span>`}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#hubTema')){SFX.tap();show('tema')}});

  // ---- ebeveyn: Plan sekmesinde "Bu haftanın teması" (otomatik / sabit), kelimeler, evde tema avı ----
  function parCard(){const pl=document.querySelector('#parent .card[data-pt="plan"]:not(#pTema)');if(!pl||!P)return;let c=$('pTema');if(!c){pl.insertAdjacentHTML('beforebegin','<div class="card" id="pTema" data-pt="plan"></div>');c=$('pTema')}
    const t=temaCur(),sel=P.temaSel||'auto',ws=temaWords(),L=ws.filter(id=>stageOf(id)===2).length,K=ws.filter(id=>stageOf(id)===1).length;
    c.innerHTML=`<h3>Bu haftanın teması: ${t.ikon} ${esc(t.ad)}</h3><div class="seg" id="pTemaSel">${[['auto','Otomatik']].concat(T.map(x=>[x.id,x.ad.replace(' Haftası','')])).map(([k,n])=>`<button data-tsel="${k}"${k===sel?' class="sel"':''}>${esc(n)}</button>`).join('')}</div>
      <p class="small">Kelimeler: ${ws.map(id=>esc(byId(id).en)+' ('+esc(byId(id).tr)+')').join(', ')}.</p><p class="small">Bu hafta: ${L} kelime öğrendi, ${K} kelime tanıdı.</p>
      <p class="small"><b>Evde tema avı:</b></p><ul class="small">${t.evAvi.map(x=>`<li>${esc(x[1])}</li>`).join('')}</ul>`}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tsel]');if(!b)return;SFX.tap();if(b.dataset.tsel==='auto')delete P.temaSel;else P.temaSel=b.dataset.tsel;save();parCard()});
  SHOW_HOOKS.push(id=>{if(id==='parent')parCard()});
  window.BDS_TEMA={temaCur,temaWords,renderTema,temaDone,stageOf,weekNo,T};
})();
