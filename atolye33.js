// atolye33.js · Sprint 33: kardeşlerin kahramanları. Aynı cihazdaki diğer profillerin bu haftaki kahramanı (S.get('p_'+id).at27).
//  · K1 Hazinem defteri: kahraman sırasının sonunda kardeşin kartı (.kd-sib, kardeşin adıyla; cinsiyetli hitap yok).
//  · A  Serbest çiz (5–7): "Draw a hat for Ela's lion!" (#dwGiftSib) → kayıtta küçük resim localStorage bds_sibgift[kardeş] ;
//       kardeşin ana ekranında teşekkür (#hubTy33): "Ela'nın aslanı teşekkür ediyor" değil, kahraman + çizenin adı.
//  · 3  Ana ekranda en çok 2 kahraman kartı: iki teşekkür kartı varsa oda kartı süslenmez (atolye29 hubFav → odaGizle).
//  · B  Ebeveyn "Bu hafta": ailenin kahramanları (.pbh-aile), en az iki çocuğun kahramanı varsa.
(function(){'use strict';
  const $a=id=>document.getElementById(id);const tcap=s=>{s=String(s||'');return s?s.charAt(0).toLocaleUpperCase('tr')+s.slice(1):s};
  const hafta=()=>new Set([0,1,2,3,4,5,6].map(dkOff));
  const boya=(el,p)=>{try{if(el&&p&&p.svg)paintWith(el,colorOf(p))}catch(e){}};
  function kahramanOf(D){try{const H=hafta(),L=((D&&D.at27&&D.at27.sec)||[]).filter(x=>H.has(x.d));const n={};L.forEach(x=>n[x.id]=(n[x.id]||0)+1);let id=Object.keys(n).sort((a,b)=>n[b]-n[a])[0];
    if(!id){const f=D&&D.at27&&D.at27.fav;if(f&&H.has(f.d))id=f.id}const p=id&&byId(id);return p&&p.svg?p:null}catch(e){return null}}
  const kardesler=()=>{try{return (profiles||[]).filter(x=>x&&x.id!==pid).map(x=>({id:x.id,nm:x.name||'Kardeşin',p:kahramanOf(S.get('p_'+x.id,{}))})).filter(x=>x.p)}catch(e){return []}};
  const adim=()=>{try{return ((typeof prof==='function'&&prof())||{}).name||''}catch(e){return ''}};
  // ---------- K1 defterde kardeşin kahramanı ----------
  function defterSib(){const r=document.querySelector('#kdDefter .kd-row');if(!r)return;const K=kardesler();r.querySelectorAll('.kd-sib').forEach(b=>{if(!K.some(k=>k.id===b.dataset.kdsib))b.remove()});
    K.forEach(k=>{if(r.querySelector(`[data-kdsib="${k.id}"]`))return;r.insertAdjacentHTML('beforeend',`<button class="kd-k kd-sib" data-kdsib="${k.id}" aria-label="${esc(k.nm)} kardeşinin kahramanı: ${esc(k.p.tr)}"><span class="kd-ki" aria-hidden="true">${svgOf(k.p)}</span><small>${esc(k.nm)}</small></button>`);boya(r.querySelector(`[data-kdsib="${k.id}"] .kd-ki`),k.p)})}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kdsib]');if(!b)return;const k=kardesler().find(x=>x.id===b.dataset.kdsib);if(!k)return;SFX.tap();
    try{guide(`${k.nm}'s hero is the ${k.p.en}!`,`${k.nm} kardeşinin kahramanı: ${k.p.tr}!`)}catch(q){}try{heard(k.p.en,k.p.tr,'masal')}catch(q){}});
  {const mo=new MutationObserver(()=>{try{defterSib()}catch(e){}});SHOW_HOOKS.push(id=>{if(id==='album')setTimeout(()=>{const h=$a('hazine');if(h&&!h._k33){h._k33=1;mo.observe(h,{childList:true,subtree:true})}defterSib()},200)})}
  // ---------- A kardeşin kahramanına hediye ----------
  const HED=[['a hat','şapka'],['a scarf','atkı'],['a flower','çiçek'],['a crown','taç']];const hed=()=>{const d=dk()+'s';let h=0;for(let i=0;i<d.length;i++)h=(h*31+d.charCodeAt(i))>>>0;return HED[h%HED.length]};
  let GS=null;const SG='bds_sibgift';const sgL=()=>{try{return JSON.parse(localStorage.getItem(SG)||'{}')}catch(e){return {}}};const sgS=o=>{try{localStorage.setItem(SG,JSON.stringify(o))}catch(e){}};
  function dwSibBtn(){let c=$a('dwGiftSib');const k=kardesler()[0];const ok=k&&!young()&&typeof dw!=='undefined'&&dw.mode!=='steps'&&!GS&&!(window.BDS_AT29&&BDS_AT29.gift());if(!ok){if(c)c.remove();return}
    const w=$a('dwWrap');if(!w)return;if(!c){w.insertAdjacentHTML('beforebegin','<button class="dw-gift dw-gsib" id="dwGiftSib"></button>');c=$a('dwGiftSib')}const g=hed();c.dataset.sid=k.id;
    c.setAttribute('aria-label',`${k.nm} kardeşinin kahramanı için ${g[1]} çiz`);c.innerHTML=`<span class="dg-i" aria-hidden="true">${svgOf(k.p)}</span><span class="dg-t"><b lang="en">Draw ${g[0]} for ${esc(k.nm)}'s ${esc(k.p.en)}!</b><small>${esc(k.nm)} için: ${esc(k.p.tr)} + ${g[1]}</small></span><span aria-hidden="true">💝</span>`;boya(c.querySelector('.dg-i'),k.p)}
  function svgRenkli(p){const d=document.createElement('div');d.innerHTML=svgOf(p);try{paintWith(d,colorOf(p))}catch(e){}const s=d.querySelector('svg');s.setAttribute('xmlns','http://www.w3.org/2000/svg');s.setAttribute('width','300');s.setAttribute('height','300');return s.outerHTML}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;if(t.closest('#dwGift')){const c=$a('dwGiftSib');if(c)c.remove();return}
    const b=t.closest('#dwGiftSib');if(!b)return;const k=kardesler().find(x=>x.id===b.dataset.sid);const c=$a('dwC');if(!k||!c)return;SFX.tap();const g=hed();const o=$a('dwGift');if(o)o.remove();
    const img=new Image();img.onload=()=>{const x=c.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);const W=c.width,H=c.height,s=Math.min(W,H)*.62;x.drawImage(img,(W-s)/2,H-s-H*.06,s,s);x.restore();
      GS={sid:k.id,nm:k.nm,id:k.p.id,g};b.remove();try{guide(`Draw ${g[0]} for ${k.nm}'s ${k.p.en}!`,`${k.nm} için ${k.p.tr} hediyesi: ${g[1]} çiz!`)}catch(q){}};
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgRenkli(k.p))});
  const kucuk=src=>new Promise(r=>{const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,160,160);x.drawImage(im,0,0,160,160);r(c.toDataURL('image/jpeg',.7))}catch(e){r(null)}};im.onerror=()=>r(null);im.src=src});
  if(typeof artPut==='function'){const o=artPut;artPut=function(img,meta){if(GS&&scr==='draw'&&meta&&meta.fd){const H=GS;GS=null;meta.w=meta.w||H.id;meta.hd=H.id;meta.hg=H.g;meta.sib=H.sid;
      kucuk(img).then(th=>{const L=sgL();const a=(L[H.sid]||[]).concat({from:pid,nm:adim()||'Kardeşin',id:H.id,g:H.g,d:dk(),t:Date.now(),th}).slice(-3);L[H.sid]=a;sgS(L)});
      setTimeout(()=>{try{const p=byId(H.id);guide(`${H.nm} will love it! A gift for the ${p.en}!`,`${H.nm} buna çok sevinecek!`)}catch(q){}},700)}
    return o.apply(this,arguments)}}
  SHOW_HOOKS.push(id=>{if(id==='draw')setTimeout(dwSibBtn,160);else GS=null});
  // ---------- kardeşten gelen hediye: ana ekranda teşekkür ----------
  const gelen=()=>{try{const D=new Set([0,1,2,3].map(dkOff)),ty=(P&&P.at33&&P.at33.ty)||[];return (sgL()[pid]||[]).filter(x=>D.has(x.d)&&!ty.includes(x.t)&&byId(x.id)).slice(-1)[0]||null}catch(e){return null}};
  function hubTy33(){if(typeof scr==='undefined'||scr!=='hub'||!P)return;let c=$a('hubTy33');const x=gelen();if(!x){if(c)c.remove();sinir();return}const p=byId(x.id);
    const at=$a('hubTy31')||$a('hubOda')||$a('hubHero');if(!at)return;if(!c){at.insertAdjacentHTML('afterend','<button class="hub-ty31 hub-ty33" id="hubTy33"></button>');c=$a('hubTy33')}if(c.dataset.t===String(x.t)){sinir();return}c.dataset.t=x.t;
    c.setAttribute('aria-label',`${x.nm} senin ${p.tr} kahramanına ${x.g[1]} çizdi`);
    c.innerHTML=`<span class="ty-i">${x.th?`<img alt="" src="${x.th}">`:`<span aria-hidden="true">${svgOf(p)}</span>`}</span><span class="ty-t"><b lang="en">A gift from ${esc(x.nm)}!</b><small>${esc(x.nm)} ${esc(p.tr)} için ${esc(x.g[1])} çizdi</small></span><span aria-hidden="true">💝</span>`;sinir()}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#hubTy33');if(!b)return;const x=(sgL()[pid]||[]).find(z=>String(z.t)===b.dataset.t);if(!x)return;const p=byId(x.id);SFX.pop();
    try{guide(`${x.nm} made ${x.g[0]} for your ${p.en}! Say thank you!`,`${x.nm} ${p.tr} için ${x.g[1]} çizdi! Teşekkür etmeyi unutma!`)}catch(q){}
    try{P.at33=P.at33||{};P.at33.ty=(P.at33.ty||[]).concat(x.t).slice(-30);save()}catch(q){}b.classList.add('on');setTimeout(()=>{if(b.isConnected)b.remove();sinir()},2500)});
  // ---------- 3 ana ekran sadeliği ----------
  const gor=id=>{const e=$a(id);return !!e&&!e.hidden};
  const odaGizle=()=>gor('hubTy31')&&gor('hubTy33');
  function sinir(){try{if(odaGizle()&&window.BDS_AT29&&BDS_AT29.unFav)BDS_AT29.unFav();else if(window.BDS_AT29&&BDS_AT29.hubFav)BDS_AT29.hubFav()}catch(e){}}
  // ---------- B ebeveyn: ailenin kahramanları ----------
  function pAile(){const b=$a('pBuHafta');if(!b)return;let c=b.querySelector('.pbh-aile');let ben=null;try{ben=kahramanOf(P)}catch(e){}
    const L=(ben?[{nm:adim()||'Çocuğunuz',p:ben}]:[]).concat(kardesler());if(L.length<2){if(c)c.remove();return}
    const html=`Ailenin kahramanları: ${L.map(k=>`<b>${esc(k.nm)}</b> ${esc(k.p.tr)} (${esc(k.p.en)})`).join(' · ')}`;if(c&&c.innerHTML===html)return;
    if(!c){const at=b.querySelector('.pbh-yol')||b.querySelector('.pbh-i');(at||b.lastElementChild||b).insertAdjacentHTML('afterend','<p class="pbh-aile"></p>');c=b.querySelector('.pbh-aile')}c.innerHTML=html}
  SHOW_HOOKS.push(id=>{if(id==='hub'){setTimeout(hubTy33,260);setTimeout(hubTy33,1000)}if(id==='parent'){setTimeout(pAile,460);setTimeout(pAile,1200)}});
  window.BDS_AT33={kardesler,kahramanOf,odaGizle,defterSib,dwSibBtn,hubTy33,pAile,gift:()=>GS};
})();
