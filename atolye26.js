// atolye26.js — Sprint 26 (seçimler: Ö1 · Z1 · aile denemesi · A · B). Z1 ve A kitler.js'te (MINI ikinci zorluk, Umi'nin sorusu).
//  · Ö1 Ebeveyn Özet sekmesinin başında "Bu hafta" kutusu (#pBuHafta): oynadığı gün, boyadığı resim, yeni kelime + bu akşamın sohbet sorusu.
//    Haftalık kartlar (Haftanın kartları, Benim Haftam, Mektuplar, Birlikte oku, Kelime mektubu, Sohbet sorusu) katlanır başlık olur (.pk-kat; başlığa dokununca açılır).
//    Kartları kendi modülleri yeniden çizer; katlama kartın kendi sınıfıyla yapılır, açık olanlar localStorage bds_pkat'ta hatırlanır. Hiçbir kart kaldırılmaz.
//  · B Ezgi defteri: rüzgâr çanında çocuğun kendi 3 notalık ezgisi (P.at26.ezgi, kitler.js 108) uyku ekranında "Senin ezgin" (#stopEzgi, .gun-c) ile çalar.
(function(){
  if(typeof P==='undefined')return;const $a=id=>document.getElementById(id);
  const KAT=['pGun','pKamp','pHafta','pMail','pRo','pAy'];
  const acik=()=>{try{return JSON.parse(localStorage.getItem('bds_pkat')||'{}')}catch(e){return {}}};
  function katla(){const A=acik();KAT.forEach(id=>{const c=$a(id);if(!c)return;if(!c.classList.contains('pk-kat')){c.classList.add('pk-kat');if(A[id])c.classList.add('acik')}
    const h=c.querySelector(':scope>h3');if(h&&h.getAttribute('role')!=='button'){h.setAttribute('role','button');h.setAttribute('tabindex','0');h.classList.add('pk-kath')}
    if(h)h.setAttribute('aria-expanded',c.classList.contains('acik'))})}
  function ac(c,on){c.classList.toggle('acik',on);const A=acik();if(on)A[c.id]=1;else delete A[c.id];try{localStorage.setItem('bds_pkat',JSON.stringify(A))}catch(e){}const h=c.querySelector(':scope>h3');if(h)h.setAttribute('aria-expanded',on)}
  document.addEventListener('click',e=>{const h=e.target.closest&&e.target.closest('.pk-kat>h3');if(!h)return;const c=h.parentNode;ac(c,!c.classList.contains('acik'))});
  document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const h=e.target.closest&&e.target.closest('.pk-kat>h3');if(!h)return;e.preventDefault();const c=h.parentNode;ac(c,!c.classList.contains('acik'))});
  // ---------- Bu hafta kutusu ----------
  function sayilar(){const D=[0,1,2,3,4,5,6].map(dkOff);let gun=0;D.forEach(d=>{try{if(SAYAC.oynadi((P.days||{})[d]))gun++}catch(e){}});
    let resim=0;try{resim=SAYAC.resimHafta()}catch(e){}const lim=dayMs(6);let kel=0;const W=P.wctx||{};Object.values(W).forEach(o=>{const f=Math.min(...['boya','oyun','masal','atolye'].map(k=>o[k]||Infinity));if(f>=lim&&f<Infinity)kel++});return {gun,resim,kel}}
  function soru(){try{const G=window.BDS_GUN&&BDS_GUN.lines?BDS_GUN.lines():[];return G[0]?G[0].t[2]:''}catch(e){return ''}}
  function buHafta(){const at=$a('pHl');if(!at||!P)return;let c=$a('pBuHafta');if(!c){at.insertAdjacentHTML('afterend','<div class="card pbh" id="pBuHafta" data-pt="ozet"></div>');c=$a('pBuHafta')}
    const S=sayilar(),q=soru(),nm=((typeof prof==='function'&&prof())||{}).name||'Çocuğunuz';
    c.innerHTML=`<h3>Bu hafta</h3><div class="pbh-s"><span><b>${S.gun}</b><small>gün oynadı</small></span><span><b>${S.resim}</b><small>resim boyadı</small></span><span><b>${S.kel}</b><small>yeni kelime</small></span></div>
      <p class="pbh-q">${q?`<small>Bu akşamın sohbet sorusu</small>${esc(q)}`:`<small>Bu akşamın sohbet sorusu</small>Bugün ${esc(nm)} en çok neyle oynadı? Birlikte anlatmasını isteyin.`}</p>
      ${ilerleme()}<p class="small" style="margin:0">Haftanın kartları, Benim Haftam kitabı ve mektuplar aşağıda; başlığa dokununca açılır.</p>`}
  // Sprint 28: bu hafta ikinci zorluğa geçen odalar (P.at25.pas ilk bitiş tarihi) ve masal sonunda en çok seçilen kahraman (atolye27 haftaFav)
  function ilerleme(){const H=new Set([0,1,2,3,4,5,6].map(dkOff)),U=Object.values((P.at25&&P.at25.pas)||{}).filter(x=>x&&H.has(x.d)).map(x=>x.t).filter(Boolean);
    let f=null;try{f=window.BDS_AT27&&BDS_AT27.haftaFav&&BDS_AT27.haftaFav()}catch(e){}const L=[];
    if(U.length)L.push(`Bu hafta ${U.length} oda ikinci zorluğa geçti: ${U.slice(0,5).map(esc).join(', ')}${U.length>5?'…':''}`);if(f){L.push(`Masallarda en çok sevdiği: ${esc(f.tr)} (${esc(f.en)})`);L.push(`<span class="pbh-oyun">Bu akşam 2 dakikalık oyun: ${esc(f.tr)} gibi davranın ya da evde birlikte arayın; her seferinde "${esc(f.en)}" deyin.</span>`)}/* Sprint 30 B */
    return L.length?`<p class="pbh-i">${L.join('<br>')}</p>`:''}
  // ---------- B Ezgi defteri (uyku ekranı) ----------
  function ezgi(){return (P&&P.at26&&P.at26.ezgi)||null}
  function stopEzgi(){const box=document.querySelector('#stop .box');if(!box||!P)return;let c=$a('stopEzgi');const E=ezgi();if(!E||!E.n||!E.n.length){if(c)c.remove();return}
    if(!c){const at=$a('stopSky')||$a('stopGun')||$a('stopWords');(at||box.lastElementChild).insertAdjacentHTML('afterend','<button class="gun-c stop-ezgi" id="stopEzgi"></button>');c=$a('stopEzgi')}
    c.setAttribute('aria-label','Senin ezgin');c.innerHTML=`<span class="ez-i" aria-hidden="true">🎐 ${E.n.map(()=>'🎵').join('')}</span><span class="gun-t"><b lang="en">Your own song</b><span>Senin ezgin</span></span>`}
  // Sprint 27 A: kardeşin ezgisi (localStorage bds_ezgisib, son 4 gün) uyku ekranında "<ad>'dan bir ezgi" yerine ad + "senin için bir ezgi yaptı"
  function sibEzgi(){try{const L=JSON.parse(localStorage.getItem('bds_ezgisib')||'{}'),D=new Set([0,1,2,3].map(dkOff));return Object.entries(L).filter(([k,x])=>k!==pid&&x&&D.has(x.d)&&x.n&&x.n.length).map(([,x])=>x).sort((a,b)=>a.d===dk()?-1:1)[0]||null}catch(e){return null}}
  function stopEzgiSib(){const box=document.querySelector('#stop .box');if(!box||!P)return;let c=$a('stopEzgiSib');const E=sibEzgi();if(!E){if(c)c.remove();return}
    if(!c){const at=$a('stopEzgi')||$a('stopSky')||$a('stopGun')||$a('stopWords');(at||box.lastElementChild).insertAdjacentHTML('afterend','<button class="gun-c stop-ezgi" id="stopEzgiSib"></button>');c=$a('stopEzgiSib')}
    c.setAttribute('aria-label',E.nm+' senin için bir ezgi yaptı');c.innerHTML=`<span class="ez-i" aria-hidden="true">🎁 ${E.n.map(()=>'🎵').join('')}</span><span class="gun-t"><b lang="en">A song from ${esc(E.nm)}</b><span>${esc(E.nm)} senin için bir ezgi yaptı</span></span>`}
  const calE=(b,n)=>{const K=window.BDS_PACK108;n.forEach((v,i)=>setTimeout(()=>{try{K&&K.playWindChimeCue(v)}catch(x){}b.classList.toggle('cal',i<n.length-1)},i*650));setTimeout(()=>b.classList.remove('cal'),n.length*650)};
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#stopEzgiSib');if(!b)return;const E=sibEzgi();if(!E)return;SFX.tap();
    guide(`${E.nm} made this song for you!`,`${E.nm} bu ezgiyi senin için yaptı!`);(window.BDS_PACK108?Promise.resolve():pk4()).then(()=>setTimeout(()=>calE(b,E.n),900)).catch(()=>{})});
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#stopEzgi');if(!b)return;const E=ezgi();if(!E)return;SFX.tap();
    const cal=()=>{const K=window.BDS_PACK108;E.n.forEach((v,i)=>setTimeout(()=>{try{K&&K.playWindChimeCue(v)}catch(x){}b.classList.toggle('cal',i<E.n.length-1)},i*650));setTimeout(()=>b.classList.remove('cal'),E.n.length*650)};
    guide('This is your own song!','Bu senin ezgin!');(window.BDS_PACK108?Promise.resolve():pk4()).then(()=>setTimeout(cal,900)).catch(()=>{})});
  SHOW_HOOKS.push(id=>{if(id==='parent'){setTimeout(()=>{buHafta();katla()},260);setTimeout(katla,900)}if(id==='stop')setTimeout(()=>{stopEzgi();stopEzgiSib()},80)});
  {const mo=new MutationObserver(()=>{if(typeof scr!=='undefined'&&scr==='parent')katla()});const p=$a('parent');if(p)mo.observe(p,{childList:true})}
  window.BDS_AT26={buHafta,katla,stopEzgi,ac:id=>{const c=$a(id);if(c)ac(c,true)}};
})();
