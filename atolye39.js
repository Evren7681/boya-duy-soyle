// atolye39.js · Sprint 39: Studio S34–S39 dünyaları masala, uyku ritüeline ve aileye bağlanır.
//  · 3  "Kâğıt Tekne Yolculuğu" (id kagit_tekne): Umi ile Babi'nin 4 sahnelik masalı. Sahneler PICS resimleri; arka plan yeni
//       Keşif odalarının Studio sahneleri (dere, kelebek serası, ateşböceği patikası), dosya gelmezse masalın kendi göğü kalır.
//       TALES'e çalışma anında eklenir (atolye34 aile masalı gibi); soru ve kelimeler masal motorunun kendi akışı.
//  · A  Akşam fener yürüyüşü: uyku ritüelindeki "bugünün 3 kelimesi" üç kâğıt fenerin içinde gelir. Fenerler kendiliğinden sırayla
//       yanar; çocuk dokunursa hemen yanar ve Umi kelimeyi söyler. Üçü yanınca ateşböcekleri uçar. Soru, süre, puan yok; ritüel bekletilmez.
//  · B  Piknik sepeti: Papatya Çay Evi odasında "Piknik Sepeti" kartlarına dokunulunca eşya sepete girer (4 yuva, #ksSepet).
//       Sepet dolunca kutlama, kayıt P.at39.sepet. Ebeveyn #pPiknik: çocuğun seçtiği eşyalarla evde gerçek sepet hazırlama önerisi.
// app.js / masal-ekran.js / kesif-ekran.js adlarını doğrudan kullanır (P, TALES, tl, taleScene, ritWordsShow, KESIF, guide, say, SFX, save, esc, dk, SHOW_HOOKS).
(function(){'use strict';
  if(typeof P==='undefined')return;
  const $a=id=>document.getElementById(id);
  const st=()=>{P.at39=P.at39||{};return P.at39};
  const cap=s=>String(s||'').charAt(0).toLocaleUpperCase('tr')+String(s||'').slice(1);
  let kP=null;const kLoad=()=>window.BDS_KESIF_SVG?Promise.resolve():(kP=kP||new Promise((ok,no)=>{const s=document.createElement('script');s.src='kesif-svg.js';s.onload=ok;s.onerror=()=>{kP=null;no()};document.head.appendChild(s)}));
  // ---------- 3 Kâğıt Tekne Yolculuğu ----------
  const MASAL={id:'kagit_tekne',title:'Kâğıt Tekne Yolculuğu',en:'The Paper Boat Journey',src:'Umi ile Babi masalı',lesson:'Yardımlaşmak: yolunu kaybedene birlikte yol göstermek',
    cover:'boat',age:3,tier:'free',vals:['dostluk','merhamet'],yeni39:1,scenes:[
    {p:'boat',side:['fish'],bg:'dere',n:'Umi ile Babi kâğıttan küçük bir tekne katlamışlar. Tekneyi dereye bırakmışlar; tekne yavaş yavaş yüzmeye başlamış.',en:'This is our paper boat.',w:'boat'},
    {p:'duck',side:['frog'],bg:'dere',n:'Derede minik bir ördek yavrusu annesini arıyormuş. Tekne yanına yaklaşmış. "Gel, birlikte arayalım!" demiş Umi.',en:'Hello, little duck!',w:'duck',
      q:{t:'Ördek yavrusu ne arıyordu?',a:['Annesini','Topunu'],ok:0,y:'Evet! Annesini arıyordu. Birlikte aradılar.',n:'Ördek yavrusu annesini arıyordu. Birlikte aradılar.'}},
    {p:'butterfly',side:['flower'],bg:'kelebek',n:'Tekne kelebek serasının önünden geçmiş. Rengârenk kelebekler kanat çırpmış: "Annen ileride, ışıkların yanında!"',en:'Look, a butterfly!',w:'butterfly'},
    {p:'star',side:['owl'],bg:'fener',n:'Akşam olmuş. Ateşböcekleri yolu aydınlatmış ve minik ördek annesini bulmuş. Babi gülümsemiş: "İyi geceler, dere!"',en:'Good night, little stars.',w:'star',
      q:{t:'Yolu kim aydınlattı?',a:['Ateşböcekleri','Bulutlar'],ok:0,y:'Evet! Ateşböcekleri yolu aydınlattı.',n:'Ateşböcekleri yolu aydınlattı.'}}]};
  function masalEkle(){try{if(typeof TALES==='undefined'||TALES.some(t=>t&&t.id===MASAL.id))return;
    const ok=MASAL.scenes.every(s=>typeof byId!=='function'||byId(s.p));if(ok)TALES.push(MASAL)}catch(e){}}
  masalEkle();
  function sahneBg(){try{if(!tl||!tl.t||tl.t.id!==MASAL.id)return;const it=tl.list&&tl.list[tl.i],sc=it&&it.s;if(!sc||!sc.bg)return;const k=sc.bg;
    const koy=()=>{const v=window.BDS_KESIF_SVG&&BDS_KESIF_SVG.sahne[k],s=$a('tlStage');if(!v||!s||!tl||tl.t.id!==MASAL.id||tl.list[tl.i].s.bg!==k)return;
      const eski=s.querySelector(':scope > svg.tbg, :scope > svg.tk-bg, :scope > svg');const y=v.replace(/^<svg /,'<svg class="tbg tk-bg" aria-hidden="true" preserveAspectRatio="xMidYMid slice" ');
      if(eski)eski.outerHTML=y;else s.insertAdjacentHTML('afterbegin',y);s.classList.add('tk-st')};
    if(window.BDS_KESIF_SVG)koy();else kLoad().then(koy,()=>{})}catch(e){}}
  if(typeof taleScene==='function'){const o=taleScene;taleScene=function(){const r=o.apply(this,arguments);sahneBg();return r}}
  // ---------- A Akşam fener yürüyüşü ----------
  const FENER='<svg class="rf-sv" viewBox="0 0 60 80" aria-hidden="true"><path d="M30 2v8" stroke="#8d6e63" stroke-width="3"/><rect x="20" y="9" width="20" height="6" rx="2" fill="#8d6e63"/>'+
    '<path class="rf-k" d="M14 18q16-6 32 0q8 22 0 44q-16 6-32 0q-8-22 0-44z"/><path d="M18 26q12-4 24 0M16 40q14-4 28 0M18 54q12-4 24 0" stroke="#00000022" stroke-width="2" fill="none"/>'+
    '<rect x="20" y="63" width="20" height="6" rx="2" fill="#8d6e63"/><path d="M30 69v8" stroke="#ffb74d" stroke-width="3"/></svg>';
  let fT=[];
  function yak(x,ses){if(!x||x.classList.contains('yan'))return;x.classList.add('yan');x.setAttribute('aria-pressed','true');
    if(ses){try{SFX.pop&&SFX.pop()}catch(e){}const q=typeof byId==='function'&&byId(x.dataset.ic);if(q)try{say(q.en)}catch(e){}}
    const w=x.closest('.rit-w');if(w&&[...w.querySelectorAll('.rit-wi')].every(y=>y.classList.contains('yan'))&&!w.querySelector('.rf-ates')){
      w.insertAdjacentHTML('beforeend','<span class="rf-ates" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>');w.classList.add('rf-tamam')}}
  function fenerle(){const w=document.querySelector('#ritSteps .rit-w');if(!w||w.classList.contains('rit-fener'))return;w.classList.add('rit-fener');fT.forEach(clearTimeout);fT=[];
    w.querySelectorAll('.rit-wi').forEach((x,i)=>{x.insertAdjacentHTML('afterbegin',`<span class="rf-l" aria-hidden="true">${FENER}</span>`);x.setAttribute('role','button');x.tabIndex=0;x.setAttribute('aria-pressed','false');
      const q=typeof byId==='function'&&byId(x.dataset.ic);if(q)x.setAttribute('aria-label',`Feneri yak: ${q.en} – ${q.tr}`);
      fT.push(setTimeout(()=>yak(x,false),Math.round((i*1.1+1.2)*1000)))})}
  if(typeof ritWordsShow==='function'){const o=ritWordsShow;ritWordsShow=function(){const r=o.apply(this,arguments);try{fenerle()}catch(e){}return r}}
  document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('#ritSteps .rit-fener .rit-wi');if(x)yak(x,true)});
  document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const x=e.target.closest&&e.target.closest('#ritSteps .rit-fener .rit-wi');if(x){e.preventDefault();yak(x,true)}});
  // ---------- B Piknik sepeti ----------
  const ODA='papatya',GRUP=1,YUVA=4;
  const oda=()=>{const r=$a('ksRoom');return r&&!r.hidden?r.dataset.room:null};
  const grupKart=()=>{try{const c=KESIF.find(x=>x.id===ODA);return c?c.gruplar[GRUP].kartlar:[]}catch(e){return []}};
  let sepet=[];
  function sepetCiz(){let c=$a('ksSepet');if(oda()!==ODA){if(c)c.hidden=true;return}const b=$a('ksBody');if(!b)return;
    if(!c){b.insertAdjacentHTML('afterend','<section class="ks-card ks-sepet" id="ksSepet" aria-live="polite"></section>');c=$a('ksSepet')}c.hidden=false;
    const L=grupKart(),SV=window.BDS_KESIF_SVG&&BDS_KESIF_SVG.kart||{};const dolu=sepet.length>=YUVA;
    const k=sepet.join(',')+'|'+(window.BDS_KESIF_SVG?1:0);if(c.dataset.k===k)return;c.dataset.k=k;
    c.innerHTML=`<div class="ks-gh"><span><h3>Piknik sepetini hazırla</h3><small>Piknik eşyalarına dokun, sepete girsin.</small></span><span class="ks-cnt">${sepet.length}/${YUVA}</span></div>
      <div class="sp-l">${Array.from({length:YUVA},(_,i)=>{const id=sepet[i],x=id&&L.find(q=>q.id===id);return `<span class="sp-y${x?' on':''}">${x?`<span class="sp-i" aria-hidden="true">${String(SV[id]||'').replace(/^<svg /,'<svg aria-hidden="true" ')}</span><b lang="en">${esc(x.en)}</b>`:'<span class="sp-b" aria-hidden="true">🧺</span>'}</span>`}).join('')}</div>
      ${dolu?`<p class="sp-ok"><b lang="en">The picnic basket is ready!</b> <small>Piknik sepeti hazır!</small></p><button class="sp-yeni" id="spYeni" aria-label="Yeni sepet"><span aria-hidden="true">🧺</span> <span class="qtx">Yeni sepet</span></button>`:''}`;
    if(!window.BDS_KESIF_SVG)kLoad().then(sepetCiz,()=>{})}
  function koy(id){if(sepet.length>=YUVA||sepet.includes(id))return;const L=grupKart(),x=L.find(q=>q.id===id);if(!x)return;sepet.push(id);sepetCiz();
    if(sepet.length>=YUVA){const S=st();S.sepet={d:dk(),t:Date.now(),ids:sepet.slice()};S.sepetN=(S.sepetN||0)+1;try{save()}catch(e){}
      setTimeout(()=>{try{SFX.win&&SFX.win();guide('The picnic basket is ready!','Piknik sepeti hazır!')}catch(e){}},1200)}}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
    if(t.closest('#spYeni')){try{SFX.tap()}catch(q){}sepet=[];sepetCiz();return}
    const it=t.closest('#kesif [data-ksk]');if(it&&oda()===ODA&&+it.dataset.ksg===GRUP)koy(it.dataset.ksk);
    if(t.closest('#kesif [data-kscat], #kesif #ksDoors'))setTimeout(sepetCiz,0)});
  SHOW_HOOKS.push(id=>{if(id==='kesif')setTimeout(sepetCiz,150);else sepet=[]});
  function pPiknik(){const at=$a('pKesif')||$a('pYeni')||$a('pAileHafta')||$a('pSelam')||$a('pBuHafta');let c=$a('pPiknik');const S=st().sepet;
    if(!at||!S||S.t<Date.now()-7*864e5){if(c)c.remove();return}
    const L=grupKart(),K=S.ids.map(id=>L.find(q=>q.id===id)).filter(Boolean);if(!K.length){if(c)c.remove();return}
    if(!c){at.insertAdjacentHTML('afterend','<div class="card ppiknik" id="pPiknik" data-pt="ozet"></div>');c=$a('pPiknik')}
    c.innerHTML=`<h3>Piknik sepeti</h3><p class="small">Papatya Çay Evi'nde kendi piknik sepetini hazırladı: ${K.map(k=>`<b lang="en">${esc(k.en)}</b> (${esc(k.tr)})`).join(', ')}.</p>
      <p class="pks-o"><small>Evde birlikte</small>Gerçek bir sepet ya da çanta hazırlayın. Her eşyayı koyarken İngilizce söyleyin: "apple", "cup", "blanket". Sepet dolunca birlikte "Ready!" deyin.</p>`}
  SHOW_HOOKS.push(id=>{if(id==='parent'){setTimeout(pPiknik,800);setTimeout(pPiknik,1600)}});
  window.BDS_AT39={MASAL,masalEkle,fenerle,yak,sepet:()=>sepet.slice(),koy,sepetCiz,pPiknik};
})();
