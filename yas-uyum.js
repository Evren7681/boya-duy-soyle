// Yaşa göre düzen: aynı içerik, yaşa göre farklı sıra.
//   mini (3–4 yaş): görsel ve sesli akış; boyama ve kısa masal önde, "büyük" kartlar katlanır bölümde
//   big  (5–7 yaş): "Bugün ne yapalım?" rafı (Adım Adım Çiz, Okul Yolum, Çiz-Tahmin Et, Masalını yap) önde
// Hiçbir şey silinmez; ebeveynin "tam menü" ayarı mini düzeni kapatır.
(function(){
  'use strict';
  const band=(age,full)=>full||age>=5?'big':'mini';
  const GRID=['.search','#groups','#tabs','#picNone','#grid'];
  const LAYOUT={
    home:{anchor:'.note',
      mini:{order:['#kidSw','.seg2','#ageBar','#ageShelf','#buddy','#hwCard',...GRID,'#boboNew','#forYou'],fold:['#ageWorld','.duo','#toGames','#quest','#inst','#pSun']},
      big:{order:['#kidSw','.seg2','#ageBar','#ageWorld','#ageShelf','#buddy','#hwCard','.search','#groups','#tabs','#picNone','#grid','#boboNew','.duo','#toGames','#forYou','#quest','#inst','#pSun'],fold:[]}},
    tales:{anchor:':scope > p.small:last-of-type',
      mini:{order:['.seg2','#ptShelf','#taleList','#boboStrip','.ds-shelf','.ds-cards','#taleCats'],fold:[]},
      big:{order:['.seg2','#ptShelf','.ds-shelf','.ds-cards','#taleCats','#boboStrip','#taleList'],fold:[]}}};
  // 5–7 yaş rafı; 3–4 yaşta yalnızca ebeveynin öne aldıkları
  const SHELF=[
    {k:'steps',ic:'✏️',t:'Adım Adım Çiz',en:'Draw step by step',need:3},
    {k:'path',ic:'🎒',t:'Okul Yolum',en:'My school path',need:3},
    {k:'guess',ic:'🎨',t:'Çiz, Tahmin Et',en:'Draw and guess',need:2},
    {k:'mystory',ic:'📖',t:'Masalını Yap',en:'Make your story',need:3}];
  const shelfFor=(b,pinned)=>b==='big'?SHELF:SHELF.filter(x=>(pinned||[]).includes(x.k));
  // yetenek sinyali: küçük çocuk "büyük" bir etkinliği kendisi birkaç kez bitirdiyse ebeveyne öneri
  const suggest=(b,sig,pinned,nope)=>b!=='mini'?null:SHELF.find(x=>(sig[x.k]||0)>=x.need&&!(pinned||[]).includes(x.k)&&!(nope||[]).includes(x.k))||null;
  // oyun sırası: listedekiler önce (sırasıyla), diğerleri arkada
  const PRI={mini:['bpop','feed','paint','balloons','stars','find','memory','pattern','more','shapes','count','feel','habitat','odd','speak'],
    big:['letter','spell','read','trace','add','bubble','where','speak','pattern','more','count','odd']};
  const rank=(b,g)=>{const i=PRI[b].indexOf(g);return i<0?99:i};
  // DOM'u verilen sıraya koyar; fold listesi "Büyükler için" katlanır bölümüne girer (idempotent)
  function arrange(root,lay,label){if(!root||!lay)return;
    const anchor=lay.anchor?root.querySelector(lay.anchor):null,at=anchor&&anchor.parentNode===root?anchor:null;
    let det=root.querySelector(':scope > details.age-fold');
    const get=s=>root.querySelector(s);
    for(const s of lay.order){const el=get(s);if(el)root.insertBefore(el,at)}
    if(lay.fold.length){
      if(!det){det=document.createElement('details');det.className='age-fold';det.innerHTML=`<summary><span aria-hidden="true">➕</span> <b>${label||'Büyükler için'}</b></summary>`}
      root.insertBefore(det,at);for(const s of lay.fold){const el=get(s);if(el)det.append(el)}}
    else if(det){for(const el of [...det.children])if(el.tagName!=='SUMMARY')root.insertBefore(el,det);det.remove()}}
  window.AgeFit={band,LAYOUT,SHELF,shelfFor,suggest,PRI,rank,arrange};
})();
