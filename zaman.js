// zaman.js: günün saatine göre yaşayan Serüven Haritası (saf hesap + küçük SVG katmanı)
// sabah 06:00–11:59 · gün 12:00–17:59 · akşam 18:00–05:59 (gece de akşam sayılır: sıcak, sakin, yıldızlı)
(function(){
  const PARTS={
    morning:{id:'morning',en:'Good morning!',tr:'Günaydın!'},
    day:{id:'day',en:'Hello!',tr:'Merhaba!'},
    evening:{id:'evening',en:'Good evening!',tr:'İyi akşamlar!'}};
  function part(d){const h=(d instanceof Date?d:new Date(d==null?Date.now():d)).getHours();return h>=6&&h<12?'morning':h>=12&&h<18?'day':'evening'}
  // dönemde günde bir kez karşılama: anahtar "gün|dönem"
  function greetKey(dayKey,p){return dayKey+'|'+p}
  function shouldGreet(last,dayKey,p){return p!=='day'&&last!==greetKey(dayKey,p)}
  // harita arkasındaki gökyüzü katmanı (dekoratif, aria-hidden)
  function sky(p){
    if(p==='morning')return `<svg class="tod-sky" viewBox="0 0 400 28" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><circle cx="352" cy="14" r="13" fill="#fff3c4" opacity=".8"/><circle cx="352" cy="14" r="8" fill="#ffb74d"/><g class="tod-cloud c1" fill="#fff" opacity=".9"><ellipse cx="70" cy="14" rx="20" ry="6"/><ellipse cx="82" cy="10" rx="10" ry="6"/></g><g class="tod-cloud c2" fill="#fff" opacity=".85"><ellipse cx="220" cy="12" rx="16" ry="5"/><ellipse cx="229" cy="8" rx="8" ry="5"/></g></svg>`;
    if(p==='evening'){const st=[[30,10],[90,18],[150,6],[205,15],[265,8],[300,19],[385,12],[120,4],[60,20]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?1.1:1.7}" fill="#fff6d5"/>`).join('');
      const ff=[[48,16,0],[176,20,1.2],[236,6,2.1],[322,14,.6]].map(([x,y,d])=>`<circle class="tod-ff" cx="${x}" cy="${y}" r="2.2" fill="#ffe57f" style="animation-delay:${d}s"/>`).join('');
      return `<svg class="tod-sky" viewBox="0 0 400 28" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${st}<path d="M344 5a9 9 0 1 0 9 12 7 7 0 1 1-9-12z" fill="#fff1c1"/>${ff}</svg>`}
    return ''}
  window.TimeOfDay={PARTS,part,greetKey,shouldGreet,sky};
})();
