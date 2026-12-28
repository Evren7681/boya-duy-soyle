// atolye35.js · Sprint 35: aile masalı devamı. Olay örgüleri (O1) atolye34.js OLAY tablosunda; bu dosya masal sonrasını kurar.
//  · 3  Kelime: aile masalı bitince masalın kelimeleri (t.kel) iki çocuğun Kelime Rafım'ına "masalda" olarak işlenir (kardeşinki
//       localStorage bds_ailekel[sid] üzerinden, o profil açılınca). Umi bir kelimeyi sorar: "Where is the umbrella?" → #alSoru, 3 resim.
//       Yanlış yok: başka resme dokunulursa Umi doğrusunu gösterir (.al-dogru) ve adını söyler.
//  · A  Kardeşe sesli selam: ebeveyn mikrofonu açtıysa (micOn) ve cihaz kayıt yapabiliyorsa masal sonunda #alSelam (3 saniyelik kayıt).
//       Ses yalnız bu cihazda (IndexedDB 'alsel|<kardeş>'), bilgi localStorage bds_alselam[sid]; 3 günde kendiliğinden silinir.
//       Kardeşin ana ekranında #hubSelam: dokununca dinler (ana ekranda en çok 2 kahraman kartı kuralına uyar).
//  · B  Ebeveyn "Bu hafta": haftanın aile masalı ve akşam sorusu (.pbh-ail35), yalnız kardeş masalı varken.
// app.js adlarını doğrudan kullanır (P, pid, byId, svgOf, guide, heard, wctx, DB, playBlob, micOn, canRecord, SHOW_HOOKS).
(function(){'use strict';
  if(typeof P==='undefined'||!window.BDS_AT34||!window.BDS_KH)return;
  const $a=id=>document.getElementById(id);const {tcap,boya,kapali}=window.BDS_KH;const A34=window.BDS_AT34;
  const LS=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return {}}},LW=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  const aileT=()=>{const t=typeof tl!=='undefined'&&tl&&tl.t;const C=A34.cur();return t&&t.aile&&C&&C.t.id===t.id?C:null};
  const isle=id=>{const p=byId(id);if(!p)return;try{wctx(id,'masal')}catch(e){}try{heard(p.en,p.tr,'masal')}catch(e){}};
  // ---------- 3 kelimeler iki çocuğa ----------
  const KK='bds_ailekel';
  function kardesKel(){const L=LS(KK),x=L[pid];if(!x||!x.length)return;x.forEach(isle);delete L[pid];LW(KK,L);try{save()}catch(e){}}
  // ---------- 3 Umi'nin kelime sorusu ----------
  let SOR=null;
  function soru(C){const Q=$a('tlQ');if(!Q||$a('alSoru'))return;const K=(C.t.kel||[]).map(byId).filter(Boolean);if(!K.length)return;
    const W=K[Math.floor(Math.random()*K.length)];
    const havuz=[...new Set(Object.values(A34.OLAY).flatMap(o=>o.kel).concat(['sun','star','flower','car']))].filter(i=>i!==W.id&&!(C.t.kel||[]).includes(i)).map(byId).filter(Boolean);
    const sec=[];while(sec.length<2&&havuz.length)sec.push(havuz.splice(Math.floor(Math.random()*havuz.length),1)[0]);
    const S=[W,...sec].sort(()=>Math.random()-.5);SOR={w:W.id,tamam:false};
    const at=Q.querySelector('.tools');const html=`<div class="al-soru" id="alSoru" role="group" aria-label="${esc(W.tr)} nerede?"><p class="al-soruh"><span aria-hidden="true">🔎</span> <b lang="en">Where is the ${esc(W.en)}?</b> <small>${esc(tcap(W.tr))} nerede?</small></p>
      <div class="al-sorur">${S.map(p=>`<button class="al-sorub" data-alsoru="${esc(p.id)}" aria-label="${esc(p.en)}"><span class="al-sorui" aria-hidden="true">${svgOf(p)}</span><b lang="en">${esc(p.en)}</b><small>${esc(p.tr)}</small></button>`).join('')}</div></div>`;
    if(at)at.insertAdjacentHTML('beforebegin',html);else Q.insertAdjacentHTML('beforeend',html);
    $a('alSoru').querySelectorAll('[data-alsoru]').forEach((b,i)=>boya(b.querySelector('.al-sorui'),S[i]));
    // kutlama (#cele) ve #win kapanınca sor; masaldan çıkılırsa sorma
    let n=0;const sor=()=>{if(!$a('alSoru')||scr!=='tale')return;if(document.querySelector('#cele.on,#win.on')&&n++<600){setTimeout(sor,300);return}try{guide(`Where is the ${W.en}?`,`${tcap(W.tr)} nerede?`)}catch(e){}};setTimeout(sor,1400)}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-alsoru]');if(!b||!SOR)return;const box=$a('alSoru');const W=byId(SOR.w);if(!box||!W)return;
    if(b.dataset.alsoru===SOR.w){SFX.ok();b.classList.add('al-evet');box.classList.add('al-bitti');SOR.tamam=true;isle(W.id);try{guide(`Yes! The ${W.en}!`,`Evet! ${tcap(W.tr)}!`)}catch(q){}
      setTimeout(()=>{const x=$a('alSoru');if(x)x.remove();selamKutu()},1800)}
    else{SFX.tap();const d=box.querySelector(`[data-alsoru="${SOR.w}"]`);box.querySelectorAll('.al-dogru').forEach(x=>x.classList.remove('al-dogru'));if(d)d.classList.add('al-dogru');
      try{guide(`This is the ${W.en}!`,`İşte ${W.tr}!`)}catch(q){}}},true);
  // ---------- A kardeşe sesli selam ----------
  const SK='bds_alselam',GUN3=3*864e5;
  const kayitOlur=()=>{try{return !!micOn&&(typeof canRecord==='function'?canRecord():!!(navigator.mediaDevices&&window.MediaRecorder))}catch(e){return false}};
  let SON=null,REC=null;
  function selamKutu(){const C=SON;const Q=$a('tlQ');if(!C||!Q||$a('alSelam')||scr!=='tale'||!kayitOlur())return;const at=Q.querySelector('.tools');
    const html=`<div class="al-selam" id="alSelam"><button class="al-kayit" id="alKayit" aria-label="${esc(C.I.snm)} için selam kaydet"><span class="al-mic" aria-hidden="true">🎙️</span><span><b lang="en">Say hello to ${esc(C.I.snm)}!</b><small>Selam kaydet: ${esc(C.I.snm)} için</small></span></button></div>`;
    if(at)at.insertAdjacentHTML('beforebegin',html);else Q.insertAdjacentHTML('beforeend',html)}
  async function kaydet(){const C=SON;const b=$a('alKayit');if(!C||!b||REC)return;let st;
    try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){try{toast('Mikrofon açılamadı')}catch(q){}return}
    const ch=[],r=new MediaRecorder(st);REC=r;b.classList.add('live');b.querySelector('small').textContent='Kaydediyor… 3 saniye';
    r.ondataavailable=ev=>ev.data&&ev.data.size&&ch.push(ev.data);
    r.onstop=async()=>{st.getTracks().forEach(t=>t.stop());REC=null;const blob=new Blob(ch,{type:r.mimeType||'audio/webm'});
      try{await DB.put('alsel|'+C.I.sid,blob);const L=LS(SK);L[C.I.sid]={nm:C.I.nm,from:pid,a:C.I.a.id,t:Date.now()};LW(SK,L);SFX.ok();
        const x=$a('alSelam');if(x)x.innerHTML=`<p class="al-hazir"><span aria-hidden="true">💌</span> <b lang="en">Your hello is ready!</b> <small>${esc(C.I.snm)} açınca dinleyecek.</small></p>`;
        try{guide(`Your hello is ready for ${C.I.snm}!`,`Selamın hazır! ${C.I.snm} açınca dinleyecek.`)}catch(q){}}catch(e){try{toast('Kaydedilemedi')}catch(q){}}};
    r.start();setTimeout(()=>{try{r.state!=='inactive'&&r.stop()}catch(e){}},3000)}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#alKayit')){e.stopPropagation();SFX.tap();kaydet()}},true);
  async function temizle(){const L=LS(SK);let d=false;for(const k of Object.keys(L))if(!L[k]||Date.now()-L[k].t>GUN3){delete L[k];d=true;try{await DB.del('alsel|'+k)}catch(e){}}if(d)LW(SK,L)}
  const gor=id=>{const e=$a(id);return !!e&&!e.hidden&&getComputedStyle(e).display!=='none'};
  /* dinlenmemiş selam: ana ekranda aile masalı kartının yerini alır; dinlenince kalkar, aile kartı geri gelir */
  const bekliyor=()=>{const x=LS(SK)[pid];return !!x&&!x.dn&&Date.now()-x.t<=GUN3};
  function hubSelam(){if(typeof scr==='undefined'||scr!=='hub'||!P)return;let c=$a('hubSelam');const x=LS(SK)[pid];
    const kac=['hubTy31','hubTy33'].filter(gor).length;
    if(!bekliyor()||(kac>=2&&!c)){if(c&&!c.classList.contains('live'))c.remove();return}{const h=$a('hubAile');if(h)h.remove()}if(c&&c.dataset.t==String(x.t))return;if(c)c.remove();
    const at=$a('hubOda')||$a('hubHero');if(!at)return;const a=byId(x.a);
    at.insertAdjacentHTML('afterend',`<button class="al-kart al-sel" id="hubSelam" data-t="${x.t}" aria-label="${esc(x.nm)} selam gönderdi, dinle"><span class="al-i" aria-hidden="true">${a?`<span class="al-a">${svgOf(a)}</span>`:''}<span class="al-z">💌</span></span><span class="al-t"><b lang="en">${esc(x.nm)} sent you a hello!</b><small>${esc(x.nm)} selam gönderdi. Dinle!</small></span><em aria-hidden="true">▶</em></button>`);
    if(a)boya($a('hubSelam').querySelector('.al-a'),a)}
  document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#hubSelam');if(!b)return;e.stopPropagation();SFX.tap();
    let bl=null;try{bl=await DB.get('alsel|'+pid)}catch(q){}if(!bl){try{toast('Selam bulunamadı')}catch(q){}return}b.classList.add('live');
    try{await playBlob(bl)}catch(q){}b.classList.remove('live');const L=LS(SK);if(L[pid]){L[pid].dn=1;LW(SK,L)}},true);
  // ---------- masal bitişi ----------
  if(typeof finishTale==='function'){const o=finishTale;finishTale=function(){const C=aileT();const r=o.apply(this,arguments);
    if(C){SON=C;try{(C.t.kel||[]).forEach(isle);const L=LS(KK);L[C.I.sid]=[...new Set((L[C.I.sid]||[]).concat(C.t.kel||[]))].slice(-20);LW(KK,L);save()}catch(e){}
      setTimeout(()=>{try{soru(C)}catch(e){}},80)}
    return r}}
  // ---------- B ebeveyn: haftanın aile sorusu ----------
  const AKSAM={dost:'Yeni bir arkadaşla tanışınca ne dersiniz? Birlikte "Hello!" deyip el sallayın.',
    piknik:'Bugün kiminle bir şey paylaştın? Bir meyveyi ikiye bölüp "Half for you!" deyin.',
    oyuncak:'Kaybolan bir oyuncağı hiç birlikte aradınız mı? Evde bir topu saklayıp "Where is the ball?" diye arayın.',
    yagmur:'Şemsiyeni kiminle paylaşırdın? Pencereden bakıp "rain" ve "rainbow" kelimelerini birlikte söyleyin.'};
  function pAile35(){const b=$a('pBuHafta');if(!b)return;let c=b.querySelector('.pbh-ail35');let C=null;try{C=A34.ikili()&&A34.hazirla()}catch(e){}
    if(!C){if(c)c.remove();return}const k=C.t.olay||'dost';
    const html=`<small>Haftanın aile masalı</small><b>${esc(C.t.title)}</b> <span lang="en">(${esc(C.t.en)})</span><br>${esc(C.I.nm)} ve ${esc(C.I.snm)} sırayla dinler. Akşam sorusu: ${esc(AKSAM[k]||AKSAM.dost)}`;
    if(!c){const at=b.querySelector('.pbh-aile')||b.querySelector('.pbh-yol')||b.querySelector('.pbh-i');(at||b.lastElementChild||b).insertAdjacentHTML('afterend','<p class="pbh-ail35"></p>');c=b.querySelector('.pbh-ail35')}c.innerHTML=html}
  SHOW_HOOKS.push(id=>{try{kardesKel()}catch(e){}if(id!=='tale'){SON=null;SOR=null}if(id==='hub'){setTimeout(hubSelam,340);setTimeout(hubSelam,1200)}if(id==='parent'){setTimeout(pAile35,520);setTimeout(pAile35,1300)}});
  temizle();try{kardesKel()}catch(e){}
  window.BDS_AT35={bekliyor,soru,hubSelam,pAile35,temizle,kardesKel,AKSAM,sor:()=>SOR,son:()=>SON,kayitOlur};
})();
