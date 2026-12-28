// kahraman-ortak.js · Sprint 34: kahraman modüllerinin (atolye27, 29, 31, 32, 33, 34) ortak küçük yardımcıları tek yerde.
// gec.js listesinde atolye27'den önce yüklenir; window.BDS_KH. Davranış önceki kopyalarla birebir aynı.
(function(){'use strict';
  const tcap=s=>{s=String(s||'');return s?s.charAt(0).toLocaleUpperCase('tr')+s.slice(1):s};// app.js cap() Türkçe i'yi bozar
  const boya=(el,p,f)=>{try{if(el&&p&&p.svg)paintWith(el,f||colorOf(p))}catch(e){}};
  const hafta=()=>new Set([0,1,2,3,4,5,6].map(dkOff));// dk biçimi sıfırsız: karşılaştırma değil küme
  const sev=()=>{try{return window.BDS_AT27&&BDS_AT27.sevilen?BDS_AT27.sevilen():null}catch(e){return null}};
  const HEDIYE=[['a hat','şapka'],['a scarf','atkı'],['a flower','çiçek'],['a crown','taç']];
  const hed=(tuz='')=>{const d=dk()+tuz;let h=0;for(let i=0;i<d.length;i++)h=(h*31+d.charCodeAt(i))>>>0;return HEDIYE[h%HEDIYE.length]};
  function svgRenkli(p){const d=document.createElement('div');d.innerHTML=svgOf(p);try{paintWith(d,colorOf(p))}catch(e){}const s=d.querySelector('svg');s.setAttribute('xmlns','http://www.w3.org/2000/svg');s.setAttribute('width','300');s.setAttribute('height','300');return s.outerHTML}
  // kahramanın renkli resmini Serbest çiz tuvalinin altına koyar (üstünde hediye çizecek yer kalır), bitince cb()
  function tuvaleKoy(p,cb){const c=document.getElementById('dwC');if(!c||!p)return;const img=new Image();
    img.onload=()=>{const x=c.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);const W=c.width,H=c.height,s=Math.min(W,H)*.62;x.drawImage(img,(W-s)/2,H-s-H*.06,s,s);x.restore();try{cb&&cb()}catch(e){}};
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgRenkli(p))}
  // Sprint 34 (3): ebeveyn kahraman kartlarını kapattıysa (P.khOff) selam / teşekkür / hediye kartları çocuk ekranlarında çıkmaz
  const kapali=()=>{try{return !!(P&&P.khOff)}catch(e){return false}};
  /* Sprint 36: kartı tam stil (styles.css) gelince çiz; yayın paketinde ilk stil küçüktür, kartlar bir an küçük görünmesin */
  const stil=f=>{try{(window.BDS_GEC&&BDS_GEC.fullCss?BDS_GEC.fullCss():Promise.resolve()).then(f,f)}catch(e){f()}};
  window.BDS_KH={tcap,boya,hafta,sev,HEDIYE,hed,svgRenkli,tuvaleKoy,kapali,stil};
})();
