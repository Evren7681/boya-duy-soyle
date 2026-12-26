// atolye29.js · Sprint 29: sevilen kahraman (masal sonu seçimi, atolye27 BDS_AT27.sevilen) uyku ekranında ve boyama ekranında.
//  · U1 Uyku ekranı #stopFav (.gun-c): kahramanın resmi + "Good night, fox!"; dokununca Umi "Bugün tilki seninleydi" der.
//  · A Boyama ekranı (#home) #favBoya: "Paint your fox!" kartı; dokununca o resmin boyama sayfası açılır (openPic).
// Kelime Rafım kalbi kelime-rafi.js'te, ebeveyn boyama sayfası atolye23.js "Haftanın kartları"nda. app.js adlarını doğrudan kullanır.
(function(){'use strict';
  const $a=id=>document.getElementById(id);
  const sev=()=>{try{return window.BDS_AT27&&BDS_AT27.sevilen?BDS_AT27.sevilen():null}catch(e){return null}};
  const boya=(el,p)=>{try{if(el&&p&&p.svg)paintWith(el,colorOf(p))}catch(e){}};
  // ---------- U1 uyku ekranı ----------
  function stopFav(){const box=document.querySelector('#stop .box');if(!box||!P)return;let c=$a('stopFav');const p=sev();if(!p){if(c)c.remove();return}
    if(!c){const at=$a('stopEzgiSib')||$a('stopEzgi')||$a('stopSky')||$a('stopGun')||$a('stopWords');(at||box.lastElementChild).insertAdjacentHTML('afterend','<button class="gun-c stop-fav" id="stopFav"></button>');c=$a('stopFav')}
    if(c.dataset.id===p.id)return;c.dataset.id=p.id;c.setAttribute('aria-label',`Bugün ${p.tr} seninleydi. İyi geceler!`);
    c.innerHTML=`<span class="sf-i" aria-hidden="true">${svgOf(p)}</span><span class="gun-t"><b lang="en">Good night, ${esc(p.en)}!</b><span>Bugün ${esc(p.tr)} seninleydi</span></span>`;boya(c.querySelector('.sf-i'),p)}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#stopFav');if(!b)return;const p=sev();if(!p)return;SFX.tap();b.classList.add('on');
    try{guide(`Today the ${p.en} was with you. Good night, ${p.en}!`,`Bugün ${p.tr} seninleydi. İyi geceler, ${p.tr}!`)}catch(x){}try{heard(p.en,p.tr,'masal')}catch(x){}});
  // ---------- A boyama ekranı ----------
  function favBoya(){const at=$a('buddy');if(!at)return;let c=$a('favBoya');const p=sev();const q=p&&byId(p.id);if(!q||!q.svg){if(c)c.remove();return}
    if(!c){at.insertAdjacentHTML('afterend','<button class="fav-boya" id="favBoya"></button>');c=$a('favBoya')}
    if(c.dataset.id===q.id)return;c.dataset.id=q.id;c.setAttribute('aria-label',`Boyamak ister misin: ${q.tr}`);
    c.innerHTML=`<span class="fb-i" aria-hidden="true">${svgOf(q)}</span><span class="fb-t"><b lang="en">Paint your ${esc(q.en)}!</b><small>Boyamak ister misin: ${esc(q.tr)}</small></span><span class="fb-g" aria-hidden="true">🖍️</span>`;boya(c.querySelector('.fb-i'),q)}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#favBoya');if(!b)return;const id=b.dataset.id;if(!id||!byId(id))return;SFX.tap();
    try{guide(`Let us paint your ${byId(id).en}!`,`Hadi boyayalım: ${byId(id).tr}!`)}catch(x){}openPic(id)});
  SHOW_HOOKS.push(id=>{if(id==='stop')setTimeout(stopFav,140);if(id==='home')setTimeout(favBoya,60)});
  try{if(typeof scr!=='undefined'&&scr==='home')favBoya()}catch(e){}
  window.BDS_AT29={stopFav,favBoya};
})();
