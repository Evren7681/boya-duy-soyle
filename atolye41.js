// atolye41.js · Sprint 41: kasabada öğrenilen kelimeler ebeveyne, çocuğun ağzına ve ertesi güne taşınır.
//  · 1  Ebeveyn "Kasabada öğrendikleri" (#pKasaba, Özet; P1): bu hafta tanıştığı karakterler, duyduğu kelimeler, dost kartı n/9, evde tek cümle.
//  · 2  "Sen söyle" (#k3dSoyle, yalnız 5–7 ve canMic()): karakter kelimeyi söyleyince çıkar; sayCheck ile yıldızlı ve cezasız; P.at41.soy.
//  · 3  Kasaba Turu her gün farklı: 6 binadan 3'ü, o gün dokunulmamış binalar önce (atolye40 TUR dizisi yerinde güncellenir).
//  · A  Dostun selamı (#hubDost): dost kartı açılmış karaktere bugün dokunulmadıysa ana ekranda "X seni özledi: bread!" (dokununca kelime yeniden).
//  · B  Dostun tekerlemesi: Hazinem'de açılmış dost kartına dokununca üç kelime ritimle.
// Kayıt P.at41: log [{t,id,i}] (son 300), bina {gün:[sahne]}, soy {kelime:yıldız}, selam {gün:id}. app.js / BDS_3D / BDS_AT40 adları doğrudan.
(function(){'use strict';
  if(typeof P==='undefined'||!window.BDS_3D||!window.BDS_AT40)return;
  const $a=id=>document.getElementById(id);const B=window.BDS_3D,A40=window.BDS_AT40,K=B.KOK,KEL=A40.KELIME;
  const st=()=>{P.at41=P.at41||{};const S=P.at41;S.log=S.log||[];S.bina=S.bina||{};S.soy=S.soy||{};S.selam=S.selam||{};return S};
  const bugun=()=>dk();const gunOf=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
  const genc=()=>{try{return (typeof age==='function'?age():5)<=4}catch(e){return false}};
  const kar=id=>{const M=B.manifest&&B.manifest();return M&&M.karakterler.find(k=>k.id===id)};
  const tam=id=>((P.at40&&P.at40.dost&&P.at40.dost[id])||[]).length>=(KEL[id]||[]).length&&!!KEL[id];
  // ---------- kelime kaydı + 2 "Sen söyle" ----------
  let son=null;/* {id,w} son söylenen */
  const o=window.BDS_3D_KELIME;
  if(typeof o==='function')window.BDS_3D_KELIME=function(id){const w=o.apply(this,arguments);if(w){const S=st();S.log.push({t:Date.now(),id,i:KEL[id].findIndex(x=>x[0]===w[0])});S.log=S.log.slice(-300);try{save()}catch(e){}son={id,w};soyleDugme()}return w};
  /* Sprint 42: ortak "Sen söyle" kutusu (kasaba, masal). Yalnız 5–7 + canMic(); sayCheck yıldızlı ve cezasız; ≥ 2 yıldızda karakter/Umi sevinir. */
  function kutu(o){let b=$a(o.id);if(!o.ref||genc()||typeof canMic!=='function'||!canMic()){if(b)b.remove();return null}
    if(!b){o.ref.insertAdjacentHTML(o.konum||'afterend',`<div class="soy-k ${o.cls||''}" id="${o.id}"><button type="button" class="soy-b" id="${o.bid||o.id+'B'}"></button><span class="soy-o" id="${o.oid||o.id+'O'}" aria-live="polite"></span></div>`);b=$a(o.id)}
    const bt=b.querySelector('.soy-b'),out=b.querySelector('.soy-o');b.dataset.en=o.en;
    bt.innerHTML=`<span aria-hidden="true">🎤</span> Sen söyle: <b lang="en">${esc(o.en)}</b>`;bt.setAttribute('aria-label','Sen söyle: '+o.en);out.innerHTML='';
    bt.onclick=()=>{try{SFX.tap()}catch(q){}try{sayCheck(o.en,out,s=>{if(s>=2)try{guide(`Yes! ${o.en}!`,`Evet! ${o.tr||''} = ${o.en}`)}catch(q){}try{o.onSt&&o.onSt(s)}catch(q){}})}catch(q){}};return b}
  window.BDS_SOYLE={kutu};
  function soyleDugme(){const c=$a('k3d');if(!c||!son){const b=$a('k3dSoyle');if(b)b.remove();return}const l=c.querySelector('.c3d-l');if(!l)return;const id=son.id,w=son.w;
    kutu({id:'k3dSoyle',bid:'k3dSb',oid:'k3dSo',ref:l,konum:'beforebegin',en:w[0],tr:w[1],onSt:s=>{const S=st();S.soy[w[0]]=Math.max(S.soy[w[0]]||0,s);if(s>=2){S.soyT=S.soyT||{};S.soyT[w[0]]=Date.now()}try{save()}catch(q){}
      if(s>=2){const el=document.querySelector(`#k3d [data-c3d="${id}"]`);if(el)try{B.oynat(el,'aferin')}catch(q){}}}})}
  // ---------- 3 her gün farklı tur ----------
  const BINA=['firin-ayi','terzi-tavsan','garaj-tilki','kutuphane-baykus','agac-ev','tiyatro'];
  const tohum=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return ()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);return ((h^=h>>>16)>>>0)/4294967296}};
  function turSec(){const g=bugun(),ziy=st().bina[g]||[],r=tohum(g+'|'+(typeof pid!=='undefined'?pid:''));const M=B.manifest&&B.manifest();
    const var_=BINA.filter(x=>!M||M.kasabaDokunmaAlanlari.some(a=>a.sahne===x));const L=var_.map(x=>[x,(ziy.includes(x)?1:0)+r()*0.9]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]).slice(0,3);
    A40.TUR.splice(0,A40.TUR.length,...L);return L}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-k3d]');if(!b)return;const S=st(),g=bugun();S.bina[g]=S.bina[g]||[];if(!S.bina[g].includes(b.dataset.k3d))S.bina[g].push(b.dataset.k3d);
    for(const k of Object.keys(S.bina))if(k!==g)delete S.bina[k]},true);
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#k3dTur'))turSec()},true);
  // ---------- A dostun selamı ----------
  function selamAday(){const S=st(),g=bugun();if(S.selam[g])return null;const bugunId=new Set(S.log.filter(x=>gunOf(x.t)===g).map(x=>x.id));
    const L=Object.keys(KEL).filter(id=>tam(id)&&!bugunId.has(id));if(!L.length)return null;return L[Math.floor(tohum(g)()*L.length)]}
  function hubDost(){const at=$a('hubHi')||$a('hubDaily');let c=$a('hubDost');const id=at&&selamAday(),k=id&&kar(id);
    if(!k){if(c)c.remove();return}const w=KEL[id][Math.floor(tohum(bugun()+id)()*KEL[id].length)];
    if(!c){at.insertAdjacentHTML('afterend','<button type="button" class="hub-dost" id="hubDost"></button>');c=$a('hubDost')}c.dataset.id=id;c.dataset.w=w[0];
    c.setAttribute('aria-label',`${k.tr} seni özledi: ${w[0]}`);
    c.innerHTML=`<img src="${K+k.animasyonlar.merhaba.kapak}" alt="" decoding="async"><span class="hd-t"><small>${esc(k.tr)} seni özledi!</small><b lang="en">${esc(w[0])}!</b><small>${esc(w[1])}</small></span>`}
  document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('#hubDost');if(!c)return;try{SFX.pop()}catch(q){}const id=c.dataset.id,k=kar(id),w=KEL[id].find(x=>x[0]===c.dataset.w);
    try{guide(`${w[0]}! I missed you!`,`${k?k.tr:''} seni özledi: ${w[1]} = ${w[0]}`)}catch(q){}try{heard(w[0],w[1],'3d')}catch(q){}
    const S=st();S.selam[bugun()]=id;for(const g of Object.keys(S.selam))if(g!==bugun())delete S.selam[g];try{save()}catch(q){}c.classList.add('bitti');setTimeout(()=>{const x=$a('hubDost');if(x)x.remove()},1800)});
  // ---------- B dostun tekerlemesi ----------
  let tkT=[];
  document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('#hzDost .hzd-k.on');if(!c)return;const id=c.dataset.id;const L=KEL[id];if(!L)return;tkT.forEach(clearTimeout);tkT=[];
    const t=`${L[0][0]}, ${L[1][0]}, ${L[2][0]}!`;try{guide(t+' Yum yum yum!',`${L.map(x=>x[1]).join(', ')}!`)}catch(q){}
    [0,450,900].forEach((ms,i)=>tkT.push(setTimeout(()=>{try{SFX.pop()}catch(q){}c.classList.toggle('tk-v',i%2===0)},ms)));tkT.push(setTimeout(()=>c.classList.remove('tk-v'),1400))});
  function hzDostEk(){document.querySelectorAll('#hzDost .hzd-k').forEach((x,i)=>{const M=B.manifest&&B.manifest();const L=M?M.karakterler.filter(k=>KEL[k.id]):[];const k=L[i];if(!k)return;x.dataset.id=k.id;
    if(x.classList.contains('on')){x.setAttribute('role','button');x.tabIndex=0;x.setAttribute('aria-label',`${k.tr}: tekerlemeyi dinle`)}})}
  document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('#hzDost .hzd-k.on')){e.preventDefault();e.target.click()}});
  {const mo=new MutationObserver(()=>{if($a('hzDost'))hzDostEk()});SHOW_HOOKS.push(id=>{if(id==='album')setTimeout(()=>{const h=$a('hazine');if(h&&!h._k41){h._k41=1;mo.observe(h,{childList:true,subtree:true})}hzDostEk()},500)})}
  // ---------- 1 ebeveyn kartı ----------
  const EV={'firinci-ayi':'Kahvaltıda ekmeği uzatırken "bread" deyin.','terzi-tavsan':'Giyinirken düğmeleri birlikte sayın: "button, button!"','garajci-tilki':'Yolda gördüğünüz arabaları gösterip "car!" deyin.',
    'kutuphaneci-baykus':'Akşam kitap açarken "book" deyin, sayfayı çevirirken "page".','pip-kirpi':'Meyve tabağında elmayı gösterip "apple" deyin.','toto-kaplumbaga':'Yürürken yavaşlayıp "slow… slow…" diye oyun oynayın.',
    'lulu-baykus':'Akşam pencereden bakıp "moon" ve "night" deyin.',umi:'Bir arkadaşınızı görünce birlikte "hello, friend!" deyin.',babi:'Boyama yaparken fırçayı gösterip "brush" deyin.'};
  function pKasaba(){const at=$a('pKesif')||$a('pPiknik')||$a('pYeni')||$a('pAileHafta')||$a('pSelam')||$a('pBuHafta');let c=$a('pKasaba');const yedi=Date.now()-7*864e5;
    const L=st().log.filter(x=>x.t>=yedi&&KEL[x.id]);if(!at||!L.length){if(c)c.remove();return}
    const ids=[...new Set(L.map(x=>x.id))],kel=new Map();L.forEach(x=>{const w=KEL[x.id][x.i];if(w)kel.set(w[0],[w,x.id])});const n=Object.keys(KEL).filter(tam).length;
    const sonId=L[L.length-1].id,soy=st().soy;
    if(!c){at.insertAdjacentHTML('afterend','<div class="card pkasaba" id="pKasaba" data-pt="ozet"></div>');c=$a('pKasaba')}
    c.innerHTML=`<h3>Kasabada öğrendikleri</h3><p class="small">Bu hafta ${ids.length} kasaba dostuyla tanıştı, ${kel.size} kelime duydu. Dost kartları: ${n}/9.</p>
      <div class="pks-l">${[...kel.values()].slice(-12).map(([w,id])=>{const k=kar(id);return `<span class="pks-k">${k?`<img class="pk3-i" src="${K+k.animasyonlar.merhaba.kapak}" alt="">`:''}<b lang="en">${esc(w[0])}</b> = ${esc(w[1])}${soy[w[0]]>=2?' 🎤':''}</span>`}).join('')}</div>
      <p class="pks-o"><small>Evde birlikte</small>${esc(EV[sonId]||'Gün içinde bu kelimelerden birini birlikte söyleyin.')}</p>`}
  SHOW_HOOKS.push(id=>{if(id==='parent'){setTimeout(pKasaba,900);setTimeout(pKasaba,1700)}if(id==='hub')setTimeout(()=>B.yukle().then(hubDost,()=>{}),400);if(id==='journey')setTimeout(()=>{son=null;const b=$a('k3dSoyle');if(b)b.remove()},0)});
  if(typeof scr!=='undefined'&&scr==='hub')setTimeout(()=>B.yukle().then(hubDost,()=>{}),400);
  window.BDS_AT41={kutu,turSec,selamAday,hubDost,pKasaba,soyleDugme,EV,son:()=>son};
})();
