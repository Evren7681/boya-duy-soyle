// atolye37.js · Sprint 37: Studio S24–S33 (200 boyama sayfası, 6 yeni Keşif odası) çocuğa ve ebeveyne görünür olsun.
//  · O1 Boyama ekranı "Yeni!" rafı (#yeniRaf, #groups üstü): her gün yeni paketlerden 4 sayfa (3–4 yaşta 2, daha büyük); dün gösterilenler bugün
//       başkasına yer verir (P.at37.raf). Sayaç / "kaçırma" yok. Arama yazılınca gizlenir.
//  · A  Boyadığın şey çıkartma olur: yeni paketlerden bir sayfa bitince (finish sarılı) aynı paketin Keşif kartlarından biri çıkartma olarak
//       verilir (P.at37.stk) → bitiş penceresinde #yrStk, Hazinem'de #hzYeni "Boyadıkça topladıklarım".
//  · B  Ebeveyn "Bu ay yeni" (#pYeni): 6 yeni dünya, her birinde çocuğun yaşına uygun sayfa sayısı; dünyaya dokununca (P.at37.oner)
//       ertesi gün ana ekranda #hubYeni "Bugün senin için yeni bir sayfa" çıkar, Yeni! rafı da o dünyanın sayfalarını öne alır.
// app.js adlarını doğrudan kullanır (P, CPICS, ageOK, openPic, sbLoad, svgOf, paint, dk, save, guide, esc, SHOW_HOOKS, KESIF).
(function(){'use strict';
  if(typeof P==='undefined'||typeof CPICS!=='function')return;
  const $a=id=>document.getElementById(id);
  const YENI=['S24','S25','S26','S27','S28','S29','S30','S31','S32','S33','S34','S35','S36','S37','S38','S39','S40','S41','S42','S43'];/* Sprint 39: S34–S39; S40–S43 */
  /* paket → dünya (Keşif odası) ve o paketin Keşif kart grupları */
  const DUNYA=[['liman','Liman & Okyanus','Harbor & Ocean',['S24','S28']],['sato','Masal Şatosu','Fairy Castle',['S25']],['carsi','Çiçekçi & Pastane','Flowers & Bakery',['S26','S27']],
    ['ekspres','Bulut Ekspresi & Balonlar','Cloud Express & Balloons',['S29','S31']],['agacev','Ağaç Ev & Yıldız Kampı','Treehouse & Star Camp',['S30','S32']],['comlek','Çömlek & Mozaik','Pottery & Mosaic',['S33']],
    ['ruzgar','Rüzgâr Tepesi','Windmill Hill',['S34']],['elma','Elma Bahçesi & Reçel','Apple Orchard & Jam',['S35']],['dere','Kâğıt Tekne Deresi','Paper Boat Stream',['S36']],
    ['kelebek','Kelebek Serası','Butterfly Garden',['S37']],['fener','Fener & Ateşböceği','Lanterns & Fireflies',['S38']],['papatya','Papatya Çay Evi & Piknik','Daisy Tea House & Picnic',['S39']],
    ['gokkusagi','Gökkuşağı Meydanı','Rainbow Square',['S40']],['hatira','Anı Müzesi & Bahçesi','Memory Museum & Garden',['S41']],['balon','Balon Limanı','Balloon Harbor',['S42']],['hazine','Harita & Hazine Adası','Map & Treasure Island',['S43']]];
  const PG={S24:[['liman',0],['liman',1]],S28:[['liman',2]],S25:[['sato',0],['sato',1]],S26:[['carsi',0],['carsi',1]],S27:[['carsi',2]],S29:[['ekspres',0],['ekspres',1]],S31:[['ekspres',2]],
    S30:[['agacev',0]],S32:[['agacev',1],['agacev',2]],S33:[['comlek',0],['comlek',1]],
    S34:[['ruzgar',0],['ruzgar',1]],S35:[['elma',0],['elma',1]],S36:[['dere',0],['dere',1]],S37:[['kelebek',0],['kelebek',1]],S38:[['fener',0],['fener',1]],S39:[['papatya',0],['papatya',1]],
    S40:[['gokkusagi',0],['gokkusagi',1]],S41:[['hatira',0],['hatira',1]],S42:[['balon',0],['balon',1]],S43:[['hazine',0],['hazine',1]]};
  const st=()=>{P.at37=P.at37||{};return P.at37};
  const havuz=()=>{try{return CPICS().filter(x=>x&&x.studio&&YENI.includes(x.studio)&&ageOK(x))}catch(e){return []}};
  const dunyaOf=s=>DUNYA.find(w=>w[3].includes(s));
  const genc=()=>{try{return (typeof age==='function'?age():5)<=4}catch(e){return false}};
  // tohumlu karıştırma (gün + profil): aynı gün aynı raf
  const tohum=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return ()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);return ((h^=h>>>16)>>>0)/4294967296}};
  const karis=(L,r)=>{const a=L.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  // ---------- O1 Yeni! rafı ----------
  function rafSec(){const S=st(),bugun=dk(),n=genc()?2:4;const H=havuz();if(!H.length)return [];
    if(S.raf&&S.raf.d===bugun&&S.raf.n===n&&S.raf.ids.every(id=>H.some(x=>x.id===id)))return S.raf.ids;
    const dun=S.raf&&S.raf.d!==bugun?S.raf.ids:(S.raf&&S.raf.once)||[];const r=tohum(bugun+'|'+pid);
    const on=S.oner&&dunyaOf((S.oner.s||[])[0]);const one=on?karis(H.filter(x=>on[3].includes(x.studio)&&!P.done.includes(x.id)),r):[];
    const yeni=karis(H.filter(x=>!dun.includes(x.id)&&!P.done.includes(x.id)),r),diger=karis(H,r);
    const ids=[];for(const x of one.concat(yeni,diger)){if(ids.length>=n)break;if(!ids.includes(x.id))ids.push(x.id)}
    S.raf={d:bugun,n,ids,once:dun};/* Sprint 39: ayrıca kaydetme; bir sonraki olağan kayıtla saklanır (geç yüklenen modülün profili üstüne yazma yarışı, tests/gunluk) */return ids}
  function raf(){const g=$a('groups');if(!g||!P)return;let c=$a('yeniRaf');const q=($a('picQ')&&$a('picQ').value||'').trim();const ids=q?[]:rafSec();
    if(!ids.length){if(c)c.remove();return}
    /* 3–4 yaşta raf resimlerin altında: ilk boyama resimleri ilk ekranda kalsın (tests/yas.cjs); 5–7 yaşta kategorilerin üstünde */
    const alt=genc()&&$a('grid');if(!c){(alt||g).insertAdjacentHTML(alt?'afterend':'beforebegin','<section class="yeni-raf" id="yeniRaf" aria-label="Yeni boyama sayfaları"></section>');c=$a('yeniRaf')}
    else if(alt&&c.previousElementSibling!==alt)alt.after(c);else if(!alt&&c.nextElementSibling!==g)g.before(c);
    const k=ids.join(',')+'|'+(window.SB_SVG?1:0);if(c.dataset.k===k)return;c.dataset.k=k;c.classList.toggle('genc',genc());
    c.innerHTML=`<p class="yr-h"><span class="yr-y" aria-hidden="true">✨</span> <b>Yeni!</b> <small lang="en">New pages</small></p><div class="yr-l">${ids.map(id=>{const p=byId(id);if(!p)return '';
      return `<button class="yr-p" data-yeni="${esc(id)}" aria-label="${esc(p.tr)}"><span class="yr-i" aria-hidden="true">${window.SB_SVG?svgOf(p):''}</span><b lang="en">${esc(p.en)}</b><small lang="tr">${esc(p.tr)}</small></button>`}).join('')}</div>`;
    if(window.SB_SVG)c.querySelectorAll('[data-yeni]').forEach(b=>{try{paint(b.querySelector('.yr-i'),byId(b.dataset.yeni))}catch(e){}});
    else sbLoad().then(()=>{if($a('home')&&$a('home').classList.contains('on'))raf()},()=>{})}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-yeni]');if(!b)return;e.stopPropagation();SFX.tap();const p=byId(b.dataset.yeni);
    try{if(p)guide(`A new page: ${p.en}!`,`Yeni bir sayfa: ${p.tr}!`)}catch(q){}openPic(b.dataset.yeni)},true);
  document.addEventListener('input',e=>{if(e.target&&e.target.id==='picQ')raf()});
  // ---------- A Boyadığın şey çıkartma olur ----------
  let kP=null;const kLoad=()=>window.BDS_KESIF_SVG?Promise.resolve():(kP=kP||new Promise((ok,no)=>{const s=document.createElement('script');s.src='kesif-svg.js';s.onload=ok;s.onerror=()=>{kP=null;no()};document.head.appendChild(s)}));
  const kartlar=pk=>{const out=[];try{for(const [cid,gi] of PG[pk]||[]){const c=(typeof KESIF!=='undefined'?KESIF:[]).find(x=>x.id===cid);const g=c&&c.gruplar[gi];if(g)g.kartlar.forEach(k=>out.push(Object.assign({cat:cid},k)))}}catch(e){}return out};
  const kartBul=id=>{for(const pk of Object.keys(PG)){const k=kartlar(pk).find(x=>x.id===id);if(k)return k}return null};
  function odul(p){if(!p||!p.studio||!YENI.includes(p.studio))return null;const S=st();S.stk=S.stk||[];const var_=new Set(S.stk.map(x=>x.id));
    if(S.stk.some(x=>x.p===p.id))return null;/* aynı sayfa ikinci kez çıkartma vermez */
    const L=kartlar(p.studio).filter(k=>!var_.has(k.id));if(!L.length)return null;const k=L[Math.floor(tohum(p.id+pid)()*L.length)];
    S.stk.push({id:k.id,p:p.id,d:dk(),cat:k.cat});S.stk=S.stk.slice(-80);try{save()}catch(e){}return k}
  function odulGoster(k){const d=$a('done');if(!d||!k)return;let c=$a('yrStk');if(c)c.remove();const at=$a('dPr');
    const html=`<div class="yr-stk" id="yrStk"><span class="yr-si" aria-hidden="true"></span><span><small>Yeni çıkartma!</small><b lang="en">${esc(k.en)}</b><small>${esc(k.tr)}</small></span></div>`;
    if(at)at.insertAdjacentHTML('afterend',html);else d.insertAdjacentHTML('beforeend',html);
    kLoad().then(()=>{const s=$a('yrStk');const v=window.BDS_KESIF_SVG&&BDS_KESIF_SVG.kart[k.id];if(s&&v)s.querySelector('.yr-si').innerHTML=v},()=>{});
    setTimeout(()=>{try{guide(`A new sticker: ${k.en}!`,`Yeni çıkartma: ${k.tr}!`)}catch(q){}},1500)}
  if(typeof finish==='function'){const o=finish;finish=function(){const p=typeof pic!=='undefined'?pic:null;const r=o.apply(this,arguments);try{const k=odul(p);if(k)odulGoster(k);else{const s=$a('yrStk');if(s)s.remove()}}catch(e){}return r}}
  function hzYeni(){const z=$a('a7Hz');if(!z)return;let c=$a('hzYeni');const L=(st().stk||[]).map(x=>Object.assign({},x,kartBul(x.id)||{})).filter(x=>x.en);if(!L.length){if(c)c.remove();return}
    const k=L.length+'|'+(window.BDS_KESIF_SVG?1:0);if(c&&c.dataset.k===k)return;
    if(!c){const at=$a('hzBirlikte')||$a('kdDefter')||$a('hzFav')||$a('a7Pas');(at||z).insertAdjacentHTML(at?'afterend':'beforeend','<div class="hz-yeni" id="hzYeni"></div>');c=$a('hzYeni')}c.dataset.k=k;
    const SV=window.BDS_KESIF_SVG&&BDS_KESIF_SVG.kart||{};
    c.innerHTML=`<p class="hzy-h"><b>Boyadıkça topladıklarım</b> <small lang="en">Stickers from my pages</small></p><div class="hzy-l">${L.slice().reverse().map(x=>`<span class="hzy-k" title="${esc(x.tr)}"><span class="hzy-i" aria-hidden="true">${SV[x.id]||''}</span><b lang="en">${esc(x.en)}</b><small>${esc(x.tr)}</small></span>`).join('')}</div>`;
    if(!window.BDS_KESIF_SVG)kLoad().then(()=>{if($a('hzYeni'))hzYeni()},()=>{})}
  {const mo=new MutationObserver(()=>{try{if($a('a7Hz')&&!$a('hzYeni'))hzYeni()}catch(e){}});SHOW_HOOKS.push(id=>{if(id==='album')setTimeout(()=>{const h=$a('hazine');if(h&&!h._k37){h._k37=1;mo.observe(h,{childList:true,subtree:true})}hzYeni()},260)})}
  // ---------- B Ebeveyn "Bu ay yeni" + ana ekran önerisi ----------
  function pYeni(){const at=$a('pBuHafta');let c=$a('pYeni');if(!at||!P){if(c)c.remove();return}const H=havuz();if(!H.length){if(c)c.remove();return}
    if(!c){const yer=$a('pAileHafta')||$a('pSelam')||at;yer.insertAdjacentHTML('afterend','<div class="card pyeni" id="pYeni" data-pt="ozet"></div>');c=$a('pYeni')}
    const on=st().oner;const sec=on&&dunyaOf((on.s||[])[0]);
    c.innerHTML=`<h3>Bu ay yeni</h3><p class="small">200 yeni boyama sayfası ve Keşif'te 6 yeni oda geldi. Sayılar çocuğunuzun yaşına uygun sayfalar. Bir dünyaya dokunursanız yarın ana ekranda o dünyadan bir sayfa önerilir.</p>
      <div class="pyn-l">${DUNYA.map(w=>{const n=H.filter(x=>w[3].includes(x.studio)).length;return `<button class="btn sm ${sec&&sec[0]===w[0]?'':'ghost'}" data-pyeni="${w[0]}" aria-pressed="${sec&&sec[0]===w[0]?'true':'false'}">${esc(w[1])} <small>· ${n} sayfa</small></button>`}).join('')}</div>
      ${sec?`<p class="small pyn-s">Seçildi: <b>${esc(sec[1])}</b>${on.d===dk()?' (yarın ana ekranda)':''}</p>`:''}`}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-pyeni]');if(!b||!P)return;const w=DUNYA.find(x=>x[0]===b.dataset.pyeni);if(!w)return;
    const S=st();S.oner={w:w[0],s:w[3].slice(),d:dk(),kul:0};delete S.raf;try{save()}catch(q){}pYeni();try{toast(`${w[1]}: yarın ana ekranda önerilecek`)}catch(q){}});
  function onerSayfa(){const S=st(),on=S.oner;if(!on||on.kul||on.d===dk())return null;const w=dunyaOf((on.s||[])[0]);if(!w)return null;
    {const [y,m,g]=String(on.d).split('-').map(Number);/* dk() sıfırsız: 2026-1-5 */if(!y||Date.now()-new Date(y,m-1,g,12).getTime()>4*864e5)return null}
    const L=havuz().filter(x=>w[3].includes(x.studio));const yok=L.filter(x=>!P.done.includes(x.id));const A=yok.length?yok:L;return A.length?{p:A[Math.floor(tohum(dk()+pid)()*A.length)],w}:null}
  function hubYeni(){if(typeof scr==='undefined'||scr!=='hub'||!P)return;let c=$a('hubYeni');const o=onerSayfa();if(!o){if(c)c.remove();return}
    if(c&&c.dataset.id===o.p.id)return;if(c)c.remove();const at=$a('hubOda')||$a('hubHero');if(!at)return;
    at.insertAdjacentHTML('afterend',`<button class="al-kart yr-hub" id="hubYeni" data-id="${esc(o.p.id)}" aria-label="Yeni sayfa: ${esc(o.p.tr)}"><span class="al-i" aria-hidden="true"><span class="yr-hi"></span></span><span class="al-t"><b lang="en">A new page for you!</b><small>Bugün senin için yeni bir sayfa: ${esc(o.p.tr)}</small></span><em aria-hidden="true">▶</em></button>`);
    const ciz=()=>{const e=$a('hubYeni');if(e&&window.SB_SVG){e.querySelector('.yr-hi').innerHTML=svgOf(o.p);try{paint(e.querySelector('.yr-hi'),o.p)}catch(q){}}};if(window.SB_SVG)ciz();else sbLoad().then(ciz,()=>{})}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#hubYeni');if(!b)return;e.stopPropagation();SFX.tap();const S=st();if(S.oner){S.oner.kul=1;try{save()}catch(q){}}
    const p=byId(b.dataset.id);try{if(p)guide(`A new page: ${p.en}!`,`Yeni bir sayfa: ${p.tr}!`)}catch(q){}openPic(b.dataset.id)},true);
  const {stil}=window.BDS_KH||{stil:f=>f()};
  SHOW_HOOKS.push(id=>{if(id==='home')setTimeout(()=>stil(raf),90);if(id==='hub'){setTimeout(()=>stil(hubYeni),380);setTimeout(()=>stil(hubYeni),1250)}if(id==='parent'){setTimeout(pYeni,640);setTimeout(pYeni,1450)}});
  window.BDS_AT37={YENI,DUNYA,PG,havuz,rafSec,raf,odul,kartlar,hzYeni,pYeni,hubYeni,onerSayfa};
})();
