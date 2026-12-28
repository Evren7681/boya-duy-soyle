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
  // ---------- A kardeşe selam: Sprint 35 sesli; Sprint 36 sessiz selam (kalp/yıldız/çiçek), cevap ver, ebeveyn anahtarı (bds_selamoff) ----------
  // Tek kutu: alıcı başına son selam localStorage bds_alselam[alıcı] = {nm, from, a, t, tip?, cevap?, dn?}; ses IndexedDB 'alsel|<alıcı>'.
  // Günlük (ebeveyn kartları için) bds_selamlog: [{from,nm,to,tnm,tip,cevap,t}] son 40. Hepsi yalnız bu cihazda; 3 günde silinir.
  const SK='bds_alselam',LOG='bds_selamlog',GUN3=3*864e5;
  const selKapali=()=>{try{return localStorage.getItem('bds_selamoff')==='1'}catch(e){return false}};
  const kayitOlur=()=>{try{return !selKapali()&&!!micOn&&(typeof canRecord==='function'?canRecord():!!(navigator.mediaDevices&&window.MediaRecorder))}catch(e){return false}};
  const adim=()=>{try{return ((typeof prof==='function'&&prof())||{}).name||''}catch(e){return ''}};
  const kahramanim=()=>{try{const k=window.BDS_AT33&&BDS_AT33.kahramanOf(P);return k&&k.id}catch(e){return null}};
  const SESSIZ={heart:['a heart','bir kalp'],star:['a star','bir yıldız'],flower:['a flower','bir çiçek']};
  let SON=null,REC=null;
  /* gönderen dokunma anında belirlenir (ben): kayıt ya da silme beklerken profil değişirse selam yanlış kişi adına yazılmasın */
  const benKim=a=>({id:pid,nm:adim(),a:a||kahramanim()});
  function gonder(sid,snm,o,ben){ben=ben||benKim(o.a);const L=LS(SK);L[sid]=Object.assign({nm:ben.nm,from:ben.id,a:ben.a,t:Date.now()},o.ek||{});LW(SK,L);
    let G=[];try{G=JSON.parse(localStorage.getItem(LOG)||'[]')}catch(e){}G.push({from:ben.id,nm:ben.nm,to:sid,tnm:snm,tip:(o.ek&&o.ek.tip)||'ses',cevap:!!(o.ek&&o.ek.cevap),t:Date.now()});
    try{localStorage.setItem(LOG,JSON.stringify(G.slice(-40)))}catch(e){}}
  const sessizHtml=(id,sid,snm,a,cevap)=>`<div class="al-sessiz" id="${id}" data-sid="${esc(sid)}" data-snm="${esc(snm)}" data-a="${esc(a||'')}" data-cevap="${cevap?1:''}"><p class="al-soruh"><span aria-hidden="true">💌</span> <b lang="en">${cevap?`Reply to ${esc(snm)}!`:`Send a hello to ${esc(snm)}!`}</b> <small>${cevap?'Cevap ver':'Selam gönder'}: ${esc(snm)} için</small></p>
    <div class="al-sorur">${Object.keys(SESSIZ).filter(k=>byId(k)).map(k=>`<button class="al-sorub al-ses" data-alses="${k}" aria-label="${esc(SESSIZ[k][0])}"><span class="al-sorui" aria-hidden="true">${svgOf(byId(k))}</span><b lang="en">${esc(byId(k).en)}</b><small>${esc(byId(k).tr)}</small></button>`).join('')}</div></div>`;
  const boyaSessiz=box=>{if(box)box.querySelectorAll('[data-alses]').forEach(b=>boya(b.querySelector('.al-sorui'),byId(b.dataset.alses)))};
  function selamKutu(){const C=SON;const Q=$a('tlQ');if(!C||!Q||scr!=='tale'||selKapali())return;const at=Q.querySelector('.tools');const put=h=>at?at.insertAdjacentHTML('beforebegin',h):Q.insertAdjacentHTML('beforeend',h);
    if(!$a('alSessiz')){put(sessizHtml('alSessiz',C.I.sid,C.I.snm,C.I.a.id,false));boyaSessiz($a('alSessiz'))}
    if(!$a('alSelam')&&kayitOlur())put(`<div class="al-selam" id="alSelam"><button class="al-kayit" id="alKayit" aria-label="${esc(C.I.snm)} için selam kaydet"><span class="al-mic" aria-hidden="true">🎙️</span><span><b lang="en">Say hello to ${esc(C.I.snm)}!</b><small>Selam kaydet: ${esc(C.I.snm)} için</small></span></button></div>`)}
  const hazir=(el,snm,cevap)=>{if(el)el.innerHTML=`<p class="al-hazir"><span aria-hidden="true">💌</span> <b lang="en">${cevap?'Your reply is ready!':'Your hello is ready!'}</b> <small>${esc(snm)} açınca ${cevap?'görecek':'dinleyecek'}.</small></p>`;
    try{guide(cevap?`Your reply is ready for ${snm}!`:`Your hello is ready for ${snm}!`,cevap?`Cevabın hazır! ${snm} açınca görecek.`:`Selamın hazır! ${snm} açınca dinleyecek.`)}catch(q){}};
  async function kaydet(b,sid,snm,o,bitti){if(!b||REC)return;const ben=benKim(o.a);let st;
    try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){try{toast('Mikrofon açılamadı')}catch(q){}return}
    const ch=[],r=new MediaRecorder(st);REC=r;b.classList.add('live');const sm=b.querySelector('small');if(sm)sm.textContent='Kaydediyor… 3 saniye';
    r.ondataavailable=ev=>ev.data&&ev.data.size&&ch.push(ev.data);
    r.onstop=async()=>{st.getTracks().forEach(t=>t.stop());REC=null;const blob=new Blob(ch,{type:r.mimeType||'audio/webm'});
      try{await DB.put('alsel|'+sid,blob);gonder(sid,snm,o,ben);SFX.ok();bitti()}catch(e){try{toast('Kaydedilemedi')}catch(q){}}};
    r.start();setTimeout(()=>{try{r.state!=='inactive'&&r.stop()}catch(e){}},3000)}
  document.addEventListener('click',e=>{const k=e.target.closest&&e.target.closest('#alKayit,#alCevapKayit');if(!k)return;e.stopPropagation();SFX.tap();
    if(k.id==='alKayit'){const C=SON;if(!C)return;kaydet(k,C.I.sid,C.I.snm,{a:C.I.a.id},()=>{hazir($a('alSelam'),C.I.snm,false);const s=$a('alSessiz');if(s)s.remove()})}
    else{const box=$a('alCevap');if(!box)return;const d=box.dataset;kaydet(k,d.sid,d.snm,{ek:{cevap:1}},()=>hazir(box,d.snm,true))}},true);
  // sessiz selam: resme dokun → gönder (eski sesi siler: alıcı başına tek selam)
  document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-alses]');if(!b)return;const box=b.closest('.al-sessiz');if(!box)return;e.stopPropagation();SFX.ok();
    const d=box.dataset,tip=b.dataset.alses,cevap=!!d.cevap,ben=benKim(d.a||null);try{await DB.del('alsel|'+d.sid)}catch(q){}gonder(d.sid,d.snm,{a:d.a||null,ek:Object.assign({tip},cevap?{cevap:1}:{})},ben);
    if(box.id==='alCevap')hazir(box,d.snm,true);else{hazir(box,d.snm,false);const m=$a('alSelam');if(m)m.remove()}},true);
  async function temizle(){const L=LS(SK);let d=false;for(const k of Object.keys(L))if(!L[k]||Date.now()-L[k].t>GUN3){delete L[k];d=true;try{await DB.del('alsel|'+k)}catch(e){}}if(d)LW(SK,L)}
  const gor=id=>{const e=$a(id);return !!e&&!e.hidden&&getComputedStyle(e).display!=='none'};
  /* dinlenmemiş selam: ana ekranda aile masalı kartının yerini alır; dinlenince kalkar, aile kartı geri gelir */
  const bekliyor=()=>{if(selKapali())return false;const x=LS(SK)[pid];return !!x&&!x.dn&&Date.now()-x.t<=GUN3};
  function hubSelam(){if(typeof scr==='undefined'||scr!=='hub'||!P)return;let c=$a('hubSelam');const x=LS(SK)[pid];
    const kac=['hubTy31','hubTy33'].filter(gor).length;
    if(!bekliyor()||(kac>=2&&!c)){if(c&&!c.classList.contains('live'))c.remove();return}{const h=$a('hubAile');if(h)h.remove()}if(c&&c.dataset.t==String(x.t))return;if(c)c.remove();
    const at=$a('hubOda')||$a('hubHero');if(!at)return;const a=byId(x.a),T=x.tip&&byId(x.tip);
    const bas=T?`${esc(x.nm)} sent you ${esc(SESSIZ[x.tip]?SESSIZ[x.tip][0]:T.en)}!`:x.cevap?`${esc(x.nm)} replied to you!`:`${esc(x.nm)} sent you a hello!`;
    const alt=T?`${esc(x.nm)} selam gönderdi: ${esc(T.tr)}`:x.cevap?`${esc(x.nm)} cevap verdi. Dinle!`:`${esc(x.nm)} selam gönderdi. Dinle!`;
    at.insertAdjacentHTML('afterend',`<button class="al-kart al-sel" id="hubSelam" data-t="${x.t}" aria-label="${alt}"><span class="al-i" aria-hidden="true">${a?`<span class="al-a">${svgOf(a)}</span>`:''}${T?`<span class="al-b">${svgOf(T)}</span>`:'<span class="al-z">💌</span>'}</span><span class="al-t"><b lang="en">${bas}</b><small>${alt}</small></span><em aria-hidden="true">▶</em></button>`);
    if(a)boya($a('hubSelam').querySelector('.al-a'),a);if(T)boya($a('hubSelam').querySelector('.al-b'),T)}
  function cevapKutu(card,x){if($a('alCevap')||!x||!x.from||selKapali())return;card.insertAdjacentHTML('afterend',sessizHtml('alCevap',x.from,x.nm,null,true).replace('class="al-sessiz"','class="al-sessiz al-cevap"'));const box=$a('alCevap');boyaSessiz(box);
    if(kayitOlur())box.insertAdjacentHTML('beforeend',`<button class="al-kayit" id="alCevapKayit" aria-label="${esc(x.nm)} için cevap kaydet"><span class="al-mic" aria-hidden="true">🎙️</span><span><b lang="en">Record a reply</b><small>Sesli cevap: ${esc(x.nm)} için</small></span></button>`)}
  document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#hubSelam');if(!b)return;e.stopPropagation();SFX.tap();const x=LS(SK)[pid];if(!x)return;
    if(x.tip){const T=byId(x.tip);try{guide(`${x.nm} sent you ${SESSIZ[x.tip]?SESSIZ[x.tip][0]:'a hello'}!`,`${x.nm} sana ${T?T.tr:'selam'} gönderdi!`)}catch(q){}}
    else{let bl=null;try{bl=await DB.get('alsel|'+pid)}catch(q){}if(!bl){try{toast('Selam bulunamadı')}catch(q){}return}b.classList.add('live');try{await playBlob(bl)}catch(q){}b.classList.remove('live')}
    const L=LS(SK);if(L[pid]){L[pid].dn=1;LW(SK,L)}cevapKutu(b,x)},true);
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
  SHOW_HOOKS.push(id=>{try{kardesKel()}catch(e){}if(id!=='tale'){SON=null;SOR=null}{const c=$a('alCevap');if(c)c.remove()}/* her ekran açılışında eski cevap kutusu kalkar (profil değişince de) */if(id==='hub'){setTimeout(hubSelam,340);setTimeout(hubSelam,1200)}if(id==='parent'){setTimeout(pAile35,520);setTimeout(pAile35,1300)}});
  temizle();try{kardesKel()}catch(e){}
  window.BDS_AT35={bekliyor,gonder,selKapali,cevapKutu,soru,hubSelam,pAile35,temizle,kardesKel,AKSAM,sor:()=>SOR,son:()=>SON,kayitOlur};
})();
