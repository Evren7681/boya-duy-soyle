// atolye42.js · Sprint 42: kasabada duyulan kelime gün boyu sürer: masalda, akşam ritüelinde, ebeveynin haftasında ve kardeşe hediyede.
//  · 1  Masalda "Sen söyle" (#tlSoyle): 5–7 yaşta sahnenin kelimesine dokununca ortak kutu (BDS_SOYLE.kutu, atolye41); ≥ 2 yıldız said().
//  · 2  Teraryumda "Söyle" zaten var (app.js terSayShow, S3-1): değişmedi.
//  · 3  Haftalık rapor: weekText'e kasaba cümlesi (paylaşma metni ve bildirim de), #pWk içine "Kasabada" satırı #wkKas (geçen haftayla).
//  · A  Akşam ritüeli "Bugünün kelimeleri"nde bugün kasabada duyulan kelime karakterin resmiyle #ritK3d (dokununca söyler).
//  · B  Kardeşe dost hediyesi: 5–7 yaşta Hazinem'de #hzGon → kardeşi seç → açılmış dost kartı; kardeşin ana ekranında #hubHed.
//       localStorage bds_dosthed {kardeşPid:{from,nm,id,t,dn}} (3 gün); selam kapalıysa (bds_selamoff) görünmez.
// app.js / BDS_3D / BDS_AT40 / BDS_AT41 adları doğrudan.
(function(){'use strict';
  if(typeof P==='undefined'||!window.BDS_3D||!window.BDS_AT40||!window.BDS_SOYLE)return;
  const $a=id=>document.getElementById(id);const B=window.BDS_3D,KEL=window.BDS_AT40.KELIME,K=B.KOK,SOY=window.BDS_SOYLE;
  const genc=()=>{try{return (typeof age==='function'?age():5)<=4}catch(e){return false}};
  const kar=id=>{const M=B.manifest&&B.manifest();return M&&M.karakterler.find(k=>k.id===id)};
  const kapak=k=>K+k.animasyonlar.merhaba.kapak;
  const gunOf=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
  const log=()=>(P&&P.at41&&P.at41.log)||[];
  const sv=()=>{try{save()}catch(e){}};
  // ---------- 1 masalda Sen söyle ----------
  document.addEventListener('click',e=>{const w=e.target.closest&&e.target.closest('#tlNarr .kws .kw.key');if(!w||typeof scr==='undefined'||scr!=='tale'||typeof tl==='undefined'||!tl)return;
    let p=null;try{p=byId(tl.list[tl.i].s.w)}catch(q){}if(!p)return;
    SOY.kutu({id:'tlSoyle',ref:$a('tlNarr'),konum:'afterend',cls:'tl-soy',en:p.en,tr:p.tr,onSt:s=>{if(s>=2)try{said(p.id,s)}catch(q){}}})});
  {const N=$a('tlNarr');if(N)new MutationObserver(()=>{const b=$a('tlSoyle');if(b)b.remove()}).observe(N,{childList:true})}
  // ---------- 3 haftalık rapor ----------
  function hafta(off){const now=Date.now(),a=now-(off+7)*864e5,b=now-off*864e5;const L=log().filter(x=>x.t>=a&&x.t<b&&KEL[x.id]);
    const kel=new Set(L.map(x=>(KEL[x.id][x.i]||[])[0]).filter(Boolean)),T=(P.at41&&P.at41.soyT)||{};
    return {dost:new Set(L.map(x=>x.id)).size,kel:kel.size,soy:Object.keys(T).filter(w=>T[w]>=a&&T[w]<b).length}}
  if(typeof weekText==='function'){const o=weekText;weekText=function(){const t=o.apply(this,arguments);try{const k=hafta(0);
    if(k.kel&&weekReport().days)return t+` Kasabada ${k.dost} dostla tanıştı, ${k.kel} kelime duydu${k.soy?`, ${k.soy} tanesini kendi söyledi`:''}.`}catch(e){}return t}}
  function wkKas(){const el=$a('pWk');if(!el)return;let c=$a('wkKas');const k=hafta(0),g=hafta(7);if(!k.kel&&!g.kel){if(c)c.remove();return}
    const at=el.querySelector('.wk-g');if(!at)return;if(!c){at.insertAdjacentHTML('afterend','<p class="wk-kas" id="wkKas"></p>');c=$a('wkKas')}
    c.innerHTML=`<b>Kasabada</b> ${k.dost} dost · ${k.kel} kelime duydu · ${k.soy} kelimeyi kendi söyledi${g.kel||g.dost?` <small>(geçen hafta ${g.kel} kelime${k.kel>g.kel?` <em class="up">▲ ${k.kel-g.kel}</em>`:''})</small>`:''}`}
  if(typeof renderWeek==='function'){const o=renderWeek;renderWeek=function(){const r=o.apply(this,arguments);try{wkKas()}catch(e){}return r}}
  // ---------- A akşam: kasaba kelimesi ----------
  function ritK3d(){const el=$a('ritSteps');if(!el||$a('ritK3d')||!el.querySelector('.rit-w'))return;const g=gunOf(Date.now()),L=log().filter(x=>gunOf(x.t)===g&&KEL[x.id]&&KEL[x.id][x.i]);if(!L.length)return;
    const x=L[L.length-1],k=kar(x.id),w=KEL[x.id][x.i];if(!k)return;
    el.insertAdjacentHTML('beforeend',`<button type="button" class="rit-k3d" id="ritK3d" data-id="${x.id}" data-i="${x.i}" aria-label="${esc(k.tr)} bugün sana ${esc(w[0])} dedi"><img src="${kapak(k)}" alt="" decoding="async"><span><b lang="en">${esc(w[0])}</b><small>${esc(k.tr)} bugün sana “${esc(w[0])}” dedi.</small></span></button>`)}
  if(typeof ritWordsShow==='function'){const o=ritWordsShow;ritWordsShow=function(){const r=o.apply(this,arguments);try{B.yukle().then(ritK3d,()=>{})}catch(e){}return r}}
  document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('#ritK3d');if(!c)return;const k=kar(c.dataset.id),w=(KEL[c.dataset.id]||[])[+c.dataset.i];if(!k||!w)return;try{SFX.tap()}catch(q){}
    try{guide(`${k.en} said: ${w[0]}! Good night!`,`${k.tr} bugün sana “${w[0]}” dedi: ${w[1]}. İyi geceler!`)}catch(q){}try{heard(w[0],w[1],'3d')}catch(q){}});
  // ---------- B kardeşe dost hediyesi ----------
  const HK='bds_dosthed',GUN3=3*864e5;
  const LS=()=>{try{return JSON.parse(localStorage.getItem(HK)||'{}')||{}}catch(e){return {}}};const LW=o=>{try{localStorage.setItem(HK,JSON.stringify(o))}catch(e){}};
  const kapali=()=>{try{return localStorage.getItem('bds_selamoff')==='1'}catch(e){return false}};
  const kardesler=()=>{try{return (profiles||[]).filter(x=>x&&x.id!==pid).map(x=>({id:x.id,nm:String(x.name||'').trim()||'Kardeşin'}))}catch(e){return []}};
  const adim=()=>{try{return String(((typeof prof==='function'&&prof())||{}).name||'').trim()||'Kardeşin'}catch(e){return 'Kardeşin'}};
  let SEC=null;
  function hzGon(){const z=$a('hzDost');let c=$a('hzGon');const S=kardesler();if(!z||genc()||kapali()||!S.length||!z.querySelector('.hzd-k.on')){if(c)c.remove();return}if(c)return;
    z.insertAdjacentHTML('afterend',`<div class="hz-gon" id="hzGon"><p class="hzg-h"><span aria-hidden="true">💌</span> <b lang="en">Send a friend!</b> <small>Bir dostunu kardeşine gönder</small></p>
      <div class="hzg-l">${S.map(x=>`<button type="button" class="hzg-b" data-hzg="${esc(x.id)}" data-nm="${esc(x.nm)}">💌 ${esc(x.nm)} için</button>`).join('')}</div><p class="hzg-s" id="hzgS" aria-live="polite"></p></div>`)}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#hzGon .hzg-b');if(!b)return;try{SFX.tap()}catch(q){}SEC={sid:b.dataset.hzg,snm:b.dataset.nm};const z=$a('hzDost');if(z)z.classList.add('gonder');
    document.querySelectorAll('#hzGon .hzg-b').forEach(x=>x.classList.toggle('on',x===b));$a('hzgS').textContent=`${SEC.snm} için bir dost kartına dokun.`;
    try{guide(`Choose a friend for ${SEC.snm}!`,`${SEC.snm} için bir dost seç!`)}catch(q){}});
  document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('#hzDost.gonder .hzd-k.on');if(!c||!SEC||!c.dataset.id||!KEL[c.dataset.id])return;e.stopPropagation();e.preventDefault();
    const k=kar(c.dataset.id),L=LS();L[SEC.sid]={from:pid,nm:adim(),id:c.dataset.id,t:Date.now()};LW(L);try{SFX.pop()}catch(q){}
    const z=$a('hzDost');if(z)z.classList.remove('gonder');document.querySelectorAll('#hzGon .hzg-b').forEach(x=>x.classList.remove('on'));
    $a('hzgS').textContent=`💌 Hazır! ${SEC.snm} açınca görecek: ${k?k.tr:'dostun'}.`;try{guide(`Your friend is on the way to ${SEC.snm}!`,`Hediyen hazır! ${SEC.snm} açınca görecek.`)}catch(q){}SEC=null},true);
  {const mo=new MutationObserver(()=>{if($a('hzDost')&&!$a('hzGon'))hzGon()});SHOW_HOOKS.push(id=>{SEC=null;if(id==='album')setTimeout(()=>{const h=$a('hazine');if(h&&!h._k42){h._k42=1;mo.observe(h,{childList:true,subtree:true})}hzGon()},600)})}
  /* Sprint 43: teşekkür cevabı da bu kartla gelir (x.tes); dost kartı yoksa kalp (x.kalp, kimliksiz) */
  function hubHed(){if(typeof scr==='undefined'||scr!=='hub')return;let c=$a('hubHed');const L=LS(),x=L[pid];
    if(!x||x.dn||kapali()||Date.now()-x.t>GUN3||(!x.kalp&&!KEL[x.id])){if(c)c.remove();return}const k=x.kalp?null:kar(x.id);if((!x.kalp&&!k)||c&&c.dataset.t==String(x.t))return;if(c)c.remove();
    const at=$a('hubDost')||$a('hubHi')||$a('hubDaily');if(!at)return;const w=x.kalp?null:KEL[x.id][0];
    const ust=x.tes?`💖 ${esc(x.nm)} sana teşekkür etti!`:`💌 ${esc(x.nm)} sana bir dost gönderdi!`;
    const ic=x.kalp?'<span class="hh-k" aria-hidden="true">💖</span>':`<img src="${kapak(k)}" alt="" decoding="async">`;
    const alt=x.kalp?`${esc(x.nm)} sana teşekkür etti`:`${x.tes?`${esc(x.nm)} sana teşekkür etti`:`${esc(x.nm)} sana bir dost gönderdi`}: ${esc(k.tr)}`;
    at.insertAdjacentHTML('afterend',`<button type="button" class="hub-dost hub-hed${x.tes?' tes':''}" id="hubHed" data-t="${x.t}" aria-label="${alt}">${ic}<span class="hd-t"><small>${ust}</small>${x.kalp?'<b lang="en">Thank you!</b>':`<b>${esc(k.tr)}</b><b lang="en">${esc(w[0])}!</b>`}</span></button>`)}
  document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('#hubHed');if(!c)return;const L=LS(),x=L[pid];if(!x)return;try{SFX.pop()}catch(q){}
    if(x.kalp){try{guide(`${x.nm} says thank you!`,`${x.nm} sana teşekkür etti!`)}catch(q){}}
    else{const k=kar(x.id),w=KEL[x.id][0];
      try{if(x.tes)guide(`${x.nm} says thank you with a friend: ${k?k.en:''}! ${w[0]}!`,`${x.nm} teşekkür etti ve ${k?k.tr:'bir dost'} gönderdi! ${w[1]} = ${w[0]}`);else guide(`${x.nm} sent you a friend: ${k?k.en:''}! ${w[0]}!`,`${x.nm} sana ${k?k.tr:'bir dost'} gönderdi! ${w[1]} = ${w[0]}`)}catch(q){}try{heard(w[0],w[1],'3d')}catch(q){}
      try{P.at41=P.at41||{};P.at41.log=(P.at41.log||[]).concat({t:Date.now(),id:x.id,i:0}).slice(-300);sv()}catch(q){}}
    x.dn=1;LW(L);c.classList.add('bitti');try{document.dispatchEvent(new CustomEvent('bds-hediye',{detail:Object.assign({},x)}))}catch(q){}setTimeout(()=>{const y=$a('hubHed');if(y)y.remove()},1800)});
  function temizle(){const L=LS();let d=0;for(const k of Object.keys(L))if(!L[k]||Date.now()-L[k].t>GUN3){delete L[k];d=1}if(d)LW(L)}
  SHOW_HOOKS.push(id=>{if(id!=='tale'){const b=$a('tlSoyle');if(b)b.remove()}if(id==='hub')setTimeout(()=>{temizle();B.yukle().then(hubHed,()=>{})},500)});
  if(typeof scr!=='undefined'&&scr==='hub')setTimeout(()=>B.yukle().then(hubHed,()=>{}),500);
  window.BDS_AT42={LS,LW,kardesler,adim,hafta,wkKas,ritK3d,hzGon,hubHed,temizle,sec:()=>SEC};
})();
