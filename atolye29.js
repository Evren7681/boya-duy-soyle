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
  // Sprint 30 (3): resim boyanıp bitirildiyse (P.done) kart o gün "You painted the fox!" olur, sonraki günlerde aynı öneri çıkmaz (P.at29.by = {id,d})
  function boyandi(q){try{if(!P.done||!P.done.includes(q.id))return 0;P.at29=P.at29||{};const B=P.at29.by;if(!B||B.id!==q.id){P.at29.by={id:q.id,d:dk()};save();return 1}return B.d===dk()?1:2}catch(e){return 0}}
  function favBoya(){const at=$a('buddy');if(!at)return;let c=$a('favBoya');const p=sev();const q=p&&byId(p.id);const st=q&&q.svg?boyandi(q):2;if(!q||!q.svg||st===2){if(c)c.remove();return}
    if(!c){at.insertAdjacentHTML('afterend','<button class="fav-boya" id="favBoya"></button>');c=$a('favBoya')}
    const k=q.id+'|'+st;if(c.dataset.k===k)return;c.dataset.k=k;c.dataset.id=q.id;c.classList.toggle('done',st===1);
    c.setAttribute('aria-label',st===1?`${q.tr} boyadın! Resmine bak`:`Boyamak ister misin: ${q.tr}`);
    c.innerHTML=`<span class="fb-i" aria-hidden="true">${svgOf(q)}</span><span class="fb-t">${st===1?`<b lang="en">You painted the ${esc(q.en)}!</b><small>Boyadığın resme bak: ${esc(q.tr)}</small>`:`<b lang="en">Paint your ${esc(q.en)}!</b><small>Boyamak ister misin: ${esc(q.tr)}</small>`}</span><span class="fb-g" aria-hidden="true">${st===1?'🎉':'🖍️'}</span>`;
    if(st===1){try{paintWith(c.querySelector('.fb-i'),P.fills[q.id]||colorOf(q))}catch(e){boya(c.querySelector('.fb-i'),q)}}else boya(c.querySelector('.fb-i'),q)}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#favBoya');if(!b)return;const id=b.dataset.id;if(!id||!byId(id))return;SFX.tap();
    try{if(b.classList.contains('done'))guide(`Look! You painted the ${byId(id).en}!`,`Bak! Bunu sen boyadın: ${byId(id).tr}!`);else guide(`Let us paint your ${byId(id).en}!`,`Hadi boyayalım: ${byId(id).tr}!`)}catch(x){}openPic(id)});
  // ---------- Sprint 30 K1: ana ekrandaki oda önerisinde kahraman çağırır ----------
  // kitler.js #hubOda kartı (kit gelince yeniden çizilir) her çizimde süslenir; kardeş önerisi varsa ona dokunulmaz.
  // Sprint 33 (3): ana ekranda en çok 2 kahraman kartı; iki teşekkür kartı varsa oda kartı süslenmez (BDS_AT33.odaGizle), süs geri alınabilir (unFav)
  function unFav(){const c=$a('hubOda');if(!c||!c.classList.contains('fav'))return;const f=c.querySelector('.ho-fav');if(f)f.remove();c.classList.remove('fav');
    const sm=c.querySelector('.ho-t small'),it=c.querySelector('.ho-t i');if(sm&&c.dataset.o1!=null)sm.textContent=c.dataset.o1;if(it&&c.dataset.o2!=null)it.textContent=c.dataset.o2;if(c.dataset.oa)c.setAttribute('aria-label',c.dataset.oa)}
  function hubFav(){const c=$a('hubOda');if(!c||c.dataset.sib)return;try{if(window.BDS_AT33&&BDS_AT33.odaGizle()){unFav();return}}catch(e){}const p=sev();if(!p){const f=c.querySelector('.ho-fav');if(f)f.remove();return}if(c.querySelector('.ho-fav'))return;
    (c.querySelector('.ho-sv')||c).insertAdjacentHTML('beforeend',`<span class="ho-fav" aria-hidden="true">${svgOf(p)}</span>`);/* oda resminin sol alt köşesinde */boya(c.querySelector('.ho-fav'),p);c.classList.add('fav');c.dataset.fav=p.id;
    const sm=c.querySelector('.ho-t small'),it=c.querySelector('.ho-t i');c.dataset.o1=sm?sm.textContent:'';c.dataset.o2=it?it.textContent:'';c.dataset.oa=c.getAttribute('aria-label')||'';if(sm)sm.textContent=`${p.tr.charAt(0).toLocaleUpperCase('tr')+p.tr.slice(1)} seni çağırıyor!`;if(it)it.textContent=`The ${p.en} wants to play!`;
    const b=c.querySelector('.ho-t b');c.setAttribute('aria-label',`${p.tr} seni çağırıyor: ${b?b.textContent.trim():''}. Gidelim mi?`)}
  {const mo=new MutationObserver(()=>{try{hubFav()}catch(e){}});const h=$a('hub');if(h)mo.observe(h,{childList:true,subtree:true})}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#hubOda.fav');if(!b)return;const p=byId(b.dataset.fav);if(!p)return;
    setTimeout(()=>{try{guide(`The ${p.en} wants to play with you!`,`${p.tr} seninle oynamak istiyor!`)}catch(x){}},400)});
  // ---------- Sprint 30 A: kahramanına hediye çiz (5–7, Serbest çiz) ----------
  const HEDIYE=[['a hat','şapka'],['a scarf','atkı'],['a flower','çiçek'],['a crown','taç']];let GH=null;
  const hed=()=>{const d=dk();let h=0;for(let i=0;i<d.length;i++)h=(h*31+d.charCodeAt(i))>>>0;return HEDIYE[h%HEDIYE.length]};
  function dwGiftBtn(){let c=$a('dwGift');const p=sev();const ok=p&&!young()&&typeof dw!=='undefined'&&dw.mode!=='steps'&&!GH;if(!ok){if(c)c.remove();return}
    const w=$a('dwWrap');if(!w)return;if(!c){w.insertAdjacentHTML('beforebegin','<button class="dw-gift" id="dwGift"></button>');c=$a('dwGift')}const g=hed();c.dataset.id=p.id;
    c.setAttribute('aria-label',`${p.tr} için ${g[1]} çiz`);c.innerHTML=`<span class="dg-i" aria-hidden="true">${svgOf(p)}</span><span class="dg-t"><b lang="en">Draw ${g[0]} for the ${esc(p.en)}!</b><small>${esc(p.tr)} için ${g[1]} çiz</small></span><span aria-hidden="true">🎁</span>`;boya(c.querySelector('.dg-i'),p)}
  function svgRenkli(p){const d=document.createElement('div');d.innerHTML=svgOf(p);try{paintWith(d,colorOf(p))}catch(e){}const s=d.querySelector('svg');s.setAttribute('xmlns','http://www.w3.org/2000/svg');s.setAttribute('width','300');s.setAttribute('height','300');return s.outerHTML}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#dwGift');if(!b)return;const p=byId(b.dataset.id);const c=$a('dwC');if(!p||!c)return;SFX.tap();const g=hed();
    const img=new Image();img.onload=()=>{const x=c.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);const W=c.width,H=c.height,s=Math.min(W,H)*.62;x.drawImage(img,(W-s)/2,H-s-H*.06,s,s);x.restore();
      GH={id:p.id,g};b.remove();try{guide(`Draw ${g[0]} for the ${p.en}!`,`${p.tr} için ${g[1]} çiz!`)}catch(q){}};
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgRenkli(p))});
  if(typeof artPut==='function'){const o=artPut;artPut=function(img,meta){if(GH&&scr==='draw'&&meta&&meta.fd){meta.w=meta.w||GH.id;meta.hd=GH.id;meta.hg=GH.g;const H=GH;/* Sprint 31: hediye türü (atolye31) */
      try{P.at29=P.at29||{};P.at29.hd=(P.at29.hd||[]).concat({id:H.id,d:dk(),g:H.g}).slice(-20)}catch(e){}setTimeout(()=>{try{const p=byId(H.id);guide(`What a lovely gift for the ${p.en}!`,`${p.tr} için ne güzel bir hediye!`)}catch(q){}},700);GH=null}
    return o.apply(this,arguments)}}
  SHOW_HOOKS.push(id=>{if(id==='draw')setTimeout(dwGiftBtn,120);else GH=null});
  SHOW_HOOKS.push(id=>{if(id==='stop')setTimeout(stopFav,140);if(id==='home')setTimeout(favBoya,60)});
  try{if(typeof scr!=='undefined'&&scr==='home')favBoya()}catch(e){}
  window.BDS_AT29={stopFav,favBoya,hubFav,unFav,dwGiftBtn,gift:()=>GH};
})();
