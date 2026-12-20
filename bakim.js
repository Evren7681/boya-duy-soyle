// Ortak bakım zinciri (Sihirli Garaj ve Kuaför): Umi aleti İngilizce ister, çocuk dinleyip doğru aleti bulur.
// Saf modül (DOM'a dokunmaz). Yanlış alet yalnız kıpırdar; kaybetmek yok. 3–4 yaşta 2, büyüklerde 4 seçenek.
(function(){
  'use strict';
  function rnd(seed){let a=(seed>>>0)||1;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
  // doğru alet + (young ? 1 : 3) diğer; sıra karışık ama tohumla tekrarlanabilir
  // o.n: toplam seçenek sayısı (uyarlanır zorluk); verilmezse 3–4 yaşta 2, büyüklerde 4
  function choices(list,id,o={}){const R=rnd(o.seed||Date.now()),me=list.find(c=>c.id===id),k=o.n?Math.max(1,o.n-1):(o.young?1:3),oth=list.filter(c=>c.id!==id).sort(()=>R()-.5).slice(0,k);
    return (me?[me,...oth]:oth).sort(()=>R()-.5)}
  // kuaför adımları: şampuan → duş → saç kurutma makinesi → tarak (Terzi.HAIR_STEPS ile aynı sıra ve kimlik)
  const HAIR=[
    {id:'shampoo',ic:'🧴',en:'shampoo',tr:'şampuan',ask:{en:'Find the shampoo!',tr:'Şampuanı bul!'},got:{en:'Shampoo! Make bubbles!',tr:'Şampuan! Köpürt!'}},
    {id:'rinse',ic:'🚿',en:'shower',tr:'duş',ask:{en:'Find the shower!',tr:'Duşu bul!'},got:{en:'Shower! Rinse the bubbles!',tr:'Duş! Köpükleri durula!'}},
    {id:'dry',ic:'💨',en:'hair dryer',tr:'saç kurutma makinesi',ask:{en:'Find the hair dryer!',tr:'Saç kurutma makinesini bul!'},got:{en:'Hair dryer! Whoosh!',tr:'Saç kurutma makinesi! Vuuu!'}},
    {id:'comb',ic:'🪮',en:'comb',tr:'tarak',ask:{en:'Find the comb!',tr:'Tarağı bul!'},got:{en:'Comb! Comb the hair!',tr:'Tarak! Saçı tara!'}}];
  const NOPE={en:'Hmm, not this one. Listen again!',tr:'Hmm, bu değil. Bir daha dinle!'};
  // Uyarlanır zorluk (Sprint 6): her alan için son 8 ilk-deneme sonucu. Zorlanan çocuk (≤ %50) bir basamak kolaylaşır, rahat giden (≥ %90) bir basamak zorlaşır.
  // Basamak -1 / 0 / +1; değişince pencere kısalır (hemen geri sıçramasın). Çocuğa seviye, puan ya da sayı gösterilmez.
  function zorluk(rec,ok){rec=rec||{w:[],lv:0};const w=(rec.w||[]).concat(ok?1:0).slice(-8),r=w.reduce((a,b)=>a+b,0)/w.length,old=rec.lv||0;let lv=old;
    if(w.length>=4&&r<=.5)lv=Math.max(-1,old-1);else if(w.length>=6&&r>=.9)lv=Math.min(1,old+1);return {w:lv!==old?w.slice(-2):w,lv}}
  // toplam seçenek: 3–4 yaşta 2 (zorlaşınca 3), büyüklerde 4 (kolaylaşınca 3, zorlaşınca 5); liste uzunluğunu aşmaz
  function secenek(young,lv,max){const b=young?2:4,n=b+(lv||0);return Math.max(2,Math.min(max||5,young?Math.min(3,n):n))}
  // doğru aletin parlaması kaçıncı yanlıştan sonra: kolay 1, normal 2, zor 3
  const ipucu=lv=>lv<0?1:lv>0?3:2;
  if(typeof window!=='undefined')window.Bakim={rnd,choices,HAIR,NOPE,zorluk,secenek,ipucu};
})();
