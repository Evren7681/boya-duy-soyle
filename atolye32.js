// atolye32.js · Sprint 32: Hazinem'de "Kahraman defteri" (D1). Masal sonunda seçilen kahramanlar (P.at27.sec / fav) bir sıra hâlinde;
// birine dokununca sayfası açılır: büyük resim + İngilizce adı (dokununca duyulur; 5–7 yaşta mikrofon açıksa 🎤 Söyle → sayCheck, madde 3),
// yaşanmış anılar (📖 masalda seçildiği gün, 🖍️ boyadığı resim, 🎁 ona çizilen hediyeler; olmayan anı gösterilmez)
// ve A: kahramanın geçtiği başka bir masal ("The fox is in another story!" → openTale). Ebeveyn yazdırma sayfası atolye23 KART 'kd' (B).
(function(){'use strict';
  const $a=id=>document.getElementById(id);const tcap=s=>{s=String(s||'');return s?s.charAt(0).toLocaleUpperCase('tr')+s.slice(1):s};
  const AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  const tarih=d=>{const [y,m,g]=String(d).split('-').map(Number);return g&&m?`${g} ${AY[m-1]}`:''};
  const boya=(el,p,f)=>{try{if(el&&p&&p.svg)paintWith(el,f||colorOf(p))}catch(e){}};
  const hediyeler=id=>{try{return gnL().filter(x=>x&&x.hd===id)}catch(e){return []}};
  // kahramanlar: masal seçimleri + hediye çizilenler (en yeni önce)
  function kahramanlar(){if(!P)return [];const L=[];const at=(id,d)=>{if(!id||!byId(id))return;let k=L.find(x=>x.id===id);if(!k){k={id,secim:[],son:''};L.push(k)}if(d){k.secim.push(d);if(!k.son||sira(d)>sira(k.son))k.son=d}};
    const sira=d=>{const [y,m,g]=String(d).split('-').map(Number);return y*400+m*32+g};
    ((P.at27&&P.at27.sec)||[]).forEach(x=>at(x.id,x.d));const f=P.at27&&P.at27.fav;if(f)at(f.id,f.d);
    try{gnL().forEach(x=>{if(x&&x.hd)at(x.hd,null)})}catch(e){}
    return L.sort((a,b)=>sira(b.son||'0-0-0')-sira(a.son||'0-0-0')).slice(0,8)}
  function anilar(k){const p=byId(k.id),A=[];if(k.secim.length){const D=[...new Set(k.secim)];A.push({t:'masal',ic:'📖',tr:`Masalda seçtin · ${tarih(D[D.length-1])}${D.length>1?` (${D.length} gün)`:''}`,en:`You chose the ${p.en}`})}
    if(P.done&&P.done.includes(k.id))A.push({t:'boya',ic:'🖍️',tr:'Boyadın',en:`You painted the ${p.en}`});
    hediyeler(k.id).slice(0,4).forEach(x=>A.push({t:'hd',ic:'🎁',x,tr:`Hediye · ${(Array.isArray(x.hg)?x.hg[1]:'hediye')} · ${tarih(x.d)}`,en:`A gift for the ${p.en}`}));return A}
  function baskaMasal(id){try{const cur=typeof tl!=='undefined'&&tl&&tl.id;const T=TALL().filter(t=>!t.ser&&t.id!==cur&&t.scenes&&t.scenes.some(s=>s.w===id||s.p===id));return T[0]||null}catch(e){return null}}
  let SEC=null;
  function defter(){const z=$a('a7Hz');if(!z||!P)return;let c=$a('kdDefter');const K=kahramanlar();if(!K.length){if(c)c.remove();return}
    if(!SEC||!K.some(k=>k.id===SEC))SEC=null;const key=K.map(k=>k.id+(k.son||'')).join(',')+'|'+SEC+'|'+hediyeler(SEC||'').length;if(c&&c.dataset.k===key)return;
    if(!c){const at=$a('hzFav')||$a('a7Pas');(at||z).insertAdjacentHTML(at?'afterend':'beforeend','<section class="kd" id="kdDefter" aria-label="Kahraman defterim"></section>');c=$a('kdDefter')}c.dataset.k=key;
    c.innerHTML=`<h3><span aria-hidden="true">📔</span> Kahraman defterim <small lang="en">My hero book</small></h3><div class="kd-row" role="group" aria-label="Kahramanlarım">${K.map(k=>{const p=byId(k.id);return `<button class="kd-k${SEC===k.id?' on':''}" data-kd="${k.id}" aria-pressed="${SEC===k.id}" aria-label="${esc(tcap(p.tr))}"><span class="kd-ki" aria-hidden="true">${svgOf(p)}</span><small lang="en">${esc(p.en)}</small></button>`}).join('')}</div>${SEC?sayfa(K.find(k=>k.id===SEC)):''}`;
    c.querySelectorAll('.kd-k').forEach(b=>boya(b.querySelector('.kd-ki'),byId(b.dataset.kd)));
    if(SEC){const p=byId(SEC);boya(c.querySelector('.kd-bi'),p,P.done&&P.done.includes(SEC)&&P.fills[SEC]&&Object.keys(P.fills[SEC]).length?P.fills[SEC]:null);c.querySelectorAll('.kd-a img[data-t]').forEach(im=>{const x=hediyeler(SEC).find(q=>String(q.t)===im.dataset.t);if(x)gnImg(x).then(u=>{if(u)im.src=u}).catch(()=>{})})}}
  function sayfa(k){const p=byId(k.id),A=anilar(k),m=baskaMasal(k.id),mic=!young()&&typeof canMic==='function'&&canMic();
    return `<div class="kd-s" id="kdSayfa"><div class="kd-b"><button class="kd-w" id="kdSoz" aria-label="${esc(p.en)}: dinle"><span class="kd-bi" aria-hidden="true">${svgOf(p)}</span><b lang="en">${esc(p.en)}</b><small>${esc(tcap(p.tr))} 🔊</small></button>
      ${mic?`<button class="btn big kd-mic" id="kdMic" aria-label="Söyle">${qBtn('🎤','Söyle')}</button><div class="kd-pr" id="kdPr" aria-live="polite"></div>`:''}</div>
      <div class="kd-al">${A.map(a=>`<div class="kd-a kd-${a.t}"><span aria-hidden="true">${a.ic}</span>${a.x?`<img alt="" data-t="${a.x.t}">`:''}<span><b lang="en">${esc(a.en)}</b><small>${esc(a.tr)}</small></span></div>`).join('')}</div>
      ${m?`<button class="kd-m" id="kdMasal" data-tale="${esc(m.id)}" aria-label="Bir masal daha: ${esc(m.title)}"><span aria-hidden="true">📖</span><span><b lang="en">The ${esc(p.en)} is in another story!</b><small>${esc(m.title)}</small></span><em aria-hidden="true">▶</em></button>`:''}</div>`}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
    const b=t.closest('[data-kd]');if(b){SFX.tap();const id=b.dataset.kd;SEC=SEC===id?null:id;defter();if(SEC){const p=byId(id);try{guide(`This is your ${p.en}!`,`Bu senin kahramanın: ${p.tr}!`)}catch(q){}try{heard(p.en,p.tr,'masal')}catch(q){}}return}
    if(t.closest('#kdSoz')){const p=byId(SEC);if(!p)return;SFX.tap();try{say(p.en)}catch(q){}return}
    if(t.closest('#kdMic')){const p=byId(SEC);if(!p)return;try{sayCheck(p.en,$a('kdPr'),st=>{try{if(st>=2)said(p.id,st)}catch(q){}})}catch(q){}return}
    const m=t.closest('#kdMasal');if(m){SFX.tap();try{openTale(m.dataset.tale)}catch(q){}}});
  {const mo=new MutationObserver(()=>{try{if($a('a7Hz')&&!$a('kdDefter'))defter()}catch(e){}});SHOW_HOOKS.push(id=>{if(id==='album')setTimeout(()=>{const h=$a('hazine');if(h&&!h._kd){h._kd=1;mo.observe(h,{childList:true,subtree:true})}defter()},120)})}
  SHOW_HOOKS.push(id=>{if(id==='parent')try{gnL().filter(x=>x&&x.hd).slice(0,12).forEach(x=>gnImg(x).catch(()=>{}))}catch(e){}});
  window.BDS_AT32={kahramanlar,anilar,baskaMasal,defter,sec:id=>{SEC=id;defter()}};
})();
