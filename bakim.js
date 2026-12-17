// Ortak bakım zinciri (Sihirli Garaj ve Kuaför): Bobo aleti İngilizce ister, çocuk dinleyip doğru aleti bulur.
// Saf modül (DOM'a dokunmaz). Yanlış alet yalnız kıpırdar; kaybetmek yok. 3–4 yaşta 2, büyüklerde 4 seçenek.
(function(){
  'use strict';
  function rnd(seed){let a=(seed>>>0)||1;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
  // doğru alet + (young ? 1 : 3) diğer; sıra karışık ama tohumla tekrarlanabilir
  function choices(list,id,o={}){const R=rnd(o.seed||Date.now()),me=list.find(c=>c.id===id),oth=list.filter(c=>c.id!==id).sort(()=>R()-.5).slice(0,o.young?1:3);
    return (me?[me,...oth]:oth).sort(()=>R()-.5)}
  // kuaför adımları: şampuan → duş → saç kurutma makinesi → tarak (Terzi.HAIR_STEPS ile aynı sıra ve kimlik)
  const HAIR=[
    {id:'shampoo',ic:'🧴',en:'shampoo',tr:'şampuan',ask:{en:'Find the shampoo!',tr:'Şampuanı bul!'},got:{en:'Shampoo! Make bubbles!',tr:'Şampuan! Köpürt!'}},
    {id:'rinse',ic:'🚿',en:'shower',tr:'duş',ask:{en:'Find the shower!',tr:'Duşu bul!'},got:{en:'Shower! Rinse the bubbles!',tr:'Duş! Köpükleri durula!'}},
    {id:'dry',ic:'💨',en:'hair dryer',tr:'saç kurutma makinesi',ask:{en:'Find the hair dryer!',tr:'Saç kurutma makinesini bul!'},got:{en:'Hair dryer! Whoosh!',tr:'Saç kurutma makinesi! Vuuu!'}},
    {id:'comb',ic:'🪮',en:'comb',tr:'tarak',ask:{en:'Find the comb!',tr:'Tarağı bul!'},got:{en:'Comb! Comb the hair!',tr:'Tarak! Saçı tara!'}}];
  const NOPE={en:'Hmm, not this one. Listen again!',tr:'Hmm, bu değil. Bir daha dinle!'};
  if(typeof window!=='undefined')window.Bakim={rnd,choices,HAIR,NOPE};
})();
