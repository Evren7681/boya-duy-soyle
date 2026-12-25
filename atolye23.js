// atolye23.js — Sprint 23 (seçimler: K1 · H1 · A · B). Oda oyunları kitler.js MINI'de (110, 111, 112).
//  · H1 Ebeveyn paneli "Yıldızlı Kamp hatıra kartı" (#pKamp, Benim Haftam'ın yanında): bu hafta kampta birleştirilen takımyıldızlar,
//    Paket 112'nin 1200×800 kartı çocuğun adıyla; Yazdır / Resim olarak kaydet. Kart yalnız bu cihazda hazırlanır.
//  · A Gökyüzüm: uyku ekranında bugün (yoksa en son) birleştirilen takımyıldız küçük bir gökte parlar (#stopSky, .gun-c); dokununca Umi söyler.
(function(){
  if(typeof P==='undefined')return;const $a=id=>document.getElementById(id);
  const cs=()=>((P&&P.at23&&P.at23.cs)||[]);
  const wk=()=>{const L=cs(),D=new Set([0,1,2,3,4,5,6].map(dkOff));return L.filter(x=>D.has(x.d))};// dk biçimi sıfırsız (2026-12-9): karşılaştırma değil küme
  const K=()=>window.BDS_PACK112;
  const nm=()=>{try{return ((typeof prof==='function'&&prof())||{}).name||''}catch(e){return ''}};
  const trDate=d=>{try{const [y,m,g]=String(d).split('-').map(Number);return new Date(y,m-1,g).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'})}catch(e){return d}};
  function cardSvg(x){const k=K();if(!k||!x)return '';try{return k.buildStarryCampCardSvg({childName:nm()||'Minik Yıldız Kâşifi',gearId:x.g,constellationId:x.c,totalStars:wk().length||1,dateLabel:trDate(x.d)})}catch(e){return ''}}
  // ---------- H1 ebeveyn kartı ----------
  async function parKamp(){const at=$a('pHafta')||$a('pAy')||$a('pWk');if(!at||!P)return;let c=$a('pKamp');
    if(!c){at.insertAdjacentHTML('afterend','<div class="card" id="pKamp" data-pt="ozet"></div>');c=$a('pKamp')}
    const L=wk();if(!L.length){c.innerHTML='<h3>Yıldızlı Kamp hatıra kartı</h3><p class="small" style="margin:0">Çocuğunuz Keşif Odaları\'ndaki Yıldızlı Kamp\'ta bir takımyıldız birleştirince bu haftanın kartı burada hazırlanır.</p>';return}
    try{await pk4()}catch(e){}const k=K(),x=L[L.length-1],n=k?k.CAMP_CONSTELLATIONS_4.find(q=>q.id===x.c):null;
    c.innerHTML=`<h3>Yıldızlı Kamp hatıra kartı</h3><p class="small" style="margin:0 0 8px">Bu hafta ${L.length} takımyıldız birleştirildi${n?' · son: '+esc(n.nameTr):''}. Kart yalnız bu cihazda hazırlanır, hiçbir yere gönderilmez.</p>
      <div class="pk-kart" aria-hidden="true">${cardSvg(x)}</div>
      <div class="tools" style="justify-content:flex-start"><button class="btn sm" id="pkPrint">🖨️ Yazdır</button><button class="btn sm ghost" id="pkPng">🖼️ Resim olarak kaydet</button></div>`}
  document.addEventListener('click',async e=>{const t=e.target;if(!t.closest)return;
    if(t.closest('#pkPrint')){const x=wk().slice(-1)[0];if(!x)return;await pk4().catch(()=>{});const sv=cardSvg(x);if(!sv)return;const w=window.open('','_blank');if(!w){try{toast('Yazdırma penceresi açılamadı')}catch(q){}return}
      w.document.write(`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Yıldızlı Kamp</title><style>body{margin:16px}svg{width:100%;height:auto}</style></head><body>${sv}</body></html>`);w.document.close();setTimeout(()=>{try{w.print()}catch(q){}},300);return}
    if(t.closest('#pkPng')){const x=wk().slice(-1)[0];if(!x)return;await pk4().catch(()=>{});const sv=cardSvg(x);if(!sv)return;
      svgPng(sv,1200,800).then(blob=>{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='yildizli-kamp-'+x.d+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);try{toast('Kart resim olarak kaydedildi')}catch(q){}}).catch(()=>{try{toast('Kaydedilemedi')}catch(q){}});return}});
  // ---------- A Gökyüzüm (uyku ekranı) ----------
  function skyPick(){const L=cs();if(!L.length)return null;const t=dk(),b=L.filter(x=>x.d===t);return {x:(b.length?b:L).slice(-1)[0],bugun:!!b.length}}
  function skySvg(c){const P2=[];for(const p of c.points)if(!P2.some(q=>q[0]===p[0]&&q[1]===p[1]))P2.push(p);const cl=c.points.length>P2.length;
    const xs=P2.map(p=>p[0]),ys=P2.map(p=>p[1]),x0=Math.min(...xs)-14,y0=Math.min(...ys)-14,w=Math.max(...xs)-x0+14,h=Math.max(...ys)-y0+14,col=esc(c.color||'#fbe082');
    const pts=P2.concat(cl?[P2[0]]:[]).map(p=>p.join(',')).join(' ');
    return `<svg viewBox="${x0} ${y0} ${w} ${h}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>${P2.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="${col}"/>`).join('')}</svg>`}
  async function stopSky(){const box=document.querySelector('#stop .box');if(!box||!P)return;let c=$a('stopSky');const S=skyPick();if(!S){if(c)c.remove();return}
    try{await pk4()}catch(e){}const k=K(),C=k&&k.CAMP_CONSTELLATIONS_4.find(q=>q.id===S.x.c);if(!C){if(c)c.remove();return}
    if(!c){const at=$a('stopGun')||$a('stopWords');(at||box.lastElementChild).insertAdjacentHTML('afterend','<button class="gun-c stop-sky" id="stopSky"></button>');c=$a('stopSky')}
    c.dataset.c=C.id;c.setAttribute('aria-label','Senin yıldızların: '+C.nameTr);
    c.innerHTML=`<span class="sky-g">${skySvg(C)}</span><span class="gun-t"><b lang="en">These are your stars: ${esc(C.nameEn)}</b><span>Bunlar senin yıldızların: ${esc(C.nameTr)}</span></span>`}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#stopSky');if(!b)return;const k=K(),C=k&&k.CAMP_CONSTELLATIONS_4.find(q=>q.id===b.dataset.c);if(!C)return;
    SFX.tap();guide(`These are your stars. The ${C.nameEn} shines for you tonight.`,`Bunlar senin yıldızların. ${C.nameTr} bu gece senin için parlıyor.`);try{heard('star','yıldız','kamp')}catch(x){}});
  SHOW_HOOKS.push(id=>{if(id==='parent')setTimeout(()=>parKamp().catch(()=>{}),180);if(id==='stop')setTimeout(()=>stopSky().catch(()=>{}),60)});
  window.BDS_AT23={parKamp,stopSky,cs};
})();
