// atolye40.js · Sprint 40: 3D dünyaya içerik ve kelime.
//  · 2  İki yeni masal (TALES'e çalışma anında; arka plan 3D sahne, BDS_3D.MASAL): "Dinozor Vadisi" (dino_vadi) ve "Pip'in Doğum Günü" (pip_dogum).
//  · 3  Canlı karakterler kelime öğretir: her dokunuşta o karakterin mekânından sıradaki kelime (3 kelime, sırayla). heard(…,'3d') → kelime defteri.
//  · A  Kasaba Turu (#k3dTur): Masal Kasabası'nda Umi çocuğu 3 binaya sırayla götürür; her durakta bina parlar, karakteri tek kelime söyler. Süre/puan yok.
//  · B  Dost kartları: bir karakterin 3 kelimesi de dinlenince 3D kartı Hazinem'de "Kasaba Dostlarım"a (#hzDost) yerleşir (P.at40.dost). Boş yer soluk kapak.
// flow3d.js'ten sonra yüklenir (gec.js); BDS_3D, app.js adları (P, TALES, byId, guide, heard, SFX, save, esc, SHOW_HOOKS) doğrudan.
(function(){'use strict';
  if(typeof P==='undefined'||!window.BDS_3D)return;
  const $a=id=>document.getElementById(id);const B=window.BDS_3D,K=B.KOK;
  const st=()=>{P.at40=P.at40||{};P.at40.dost=P.at40.dost||{};return P.at40};
  // ---------- 3 karakter kelimeleri ----------
  const KELIME={umi:[['hello','merhaba'],['friend','arkadaş'],['flower','çiçek']],babi:[['paint','boya'],['brush','fırça'],['star','yıldız']],
    'firinci-ayi':[['bread','ekmek'],['cake','pasta'],['cookie','kurabiye']],'terzi-tavsan':[['dress','elbise'],['button','düğme'],['scissors','makas']],
    'garajci-tilki':[['car','araba'],['wheel','tekerlek'],['truck','kamyon']],'kutuphaneci-baykus':[['book','kitap'],['story','masal'],['page','sayfa']],
    'pip-kirpi':[['apple','elma'],['leaf','yaprak'],['garden','bahçe']],'toto-kaplumbaga':[['slow','yavaş'],['shell','kabuk'],['beach','plaj']],'lulu-baykus':[['moon','ay'],['night','gece'],['owl','baykuş']]};
  const sira={};/* oturum içinde karakter başına sıradaki kelime */
  function kelimeSoyle(id){const L=KELIME[id];if(!L)return null;const M=B.manifest&&B.manifest();const c=M&&M.karakterler.find(k=>k.id===id);
    const i=(sira[id]=(sira[id]===undefined?0:(sira[id]+1)%L.length)),w=L[i];
    try{guide(i===0&&c?`Hello! I am ${c.en}. ${w[0]}!`:`${w[0]}!`,i===0&&c?`Merhaba! Ben ${c.tr}. ${w[1]} = ${w[0]}`:`${w[1]} = ${w[0]}`)}catch(e){}
    try{heard(w[0],w[1],'3d')}catch(e){}
    const S=st(),d=S.dost[id]=S.dost[id]||[];if(!d.includes(i)){d.push(i);const tam=d.length>=L.length;try{save()}catch(e){}if(tam)setTimeout(()=>dostYeni(id),1600)}
    return w}
  window.BDS_3D_KELIME=kelimeSoyle;/* flow3d.js dokunuşta bunu çağırır (yoksa yalnız merhaba der) */
  function dostYeni(id){const M=B.manifest&&B.manifest(),c=M&&M.karakterler.find(k=>k.id===id);if(!c)return;try{SFX.win&&SFX.win();guide(`${c.en} is your friend now!`,`${c.tr} artık senin dostun! Hazinem'de kartı var.`)}catch(e){}hzDost()}
  // ---------- B dost kartları (Hazinem) ----------
  function hzDost(){const z=$a('a7Hz');if(!z)return;const M=B.manifest&&B.manifest();if(!M){B.yukle().then(()=>$a('a7Hz')&&hzDost(),()=>{});return}
    let c=$a('hzDost');const S=st().dost,L=M.karakterler.filter(k=>KELIME[k.id]);const n=L.filter(k=>(S[k.id]||[]).length>=KELIME[k.id].length).length;
    const key=L.map(k=>(S[k.id]||[]).length).join('');if(c&&c.dataset.k===key)return;
    if(!c){const at=$a('hzYeni')||$a('hzBirlikte')||$a('kdDefter')||$a('hzFav');(at||z).insertAdjacentHTML(at?'afterend':'beforeend','<div class="hz-dost" id="hzDost"></div>');c=$a('hzDost')}c.dataset.k=key;
    c.innerHTML=`<p class="hzd-h"><b>Kasaba Dostlarım</b> <small>${n}/${L.length}</small></p><div class="hzd-l">${L.map(k=>{const d=(S[k.id]||[]).length,tam=d>=KELIME[k.id].length;
      return `<span class="hzd-k${tam?' on':''}" aria-label="${esc(k.tr)}${tam?'':' (henüz değil)'}"><img src="${K+k.animasyonlar.merhaba.kapak}" alt="" loading="lazy" decoding="async"><b>${esc(k.tr)}</b><small>${tam?esc(KELIME[k.id].map(w=>w[0]).join(' · ')):d+'/3'}</small></span>`}).join('')}</div>`}
  {const mo=new MutationObserver(()=>{try{if($a('a7Hz')&&!$a('hzDost'))hzDost()}catch(e){}});SHOW_HOOKS.push(id=>{if(id==='album')setTimeout(()=>{const h=$a('hazine');if(h&&!h._k40){h._k40=1;mo.observe(h,{childList:true,subtree:true})}hzDost()},320)})}
  // ---------- 2 iki yeni masal ----------
  const MASALLAR=[
    {id:'dino_vadi',title:'Dinozor Vadisi',en:'Dinosaur Valley',src:'Umi ile Babi masalı',lesson:'Yardım etmek: kaybolana yolunu bulmakta el uzatmak',cover:'trex',age:3,tier:'free',vals:['merhamet','dostluk'],y40:1,sahne:'dinozor-vadisi',scenes:[
      {p:'trex',side:['tree'],n:'Umi ile Babi yeşil bir vadide yürürken minik bir dinozor görmüşler. Dinozor yavrusu ağlıyormuş.',en:'Look, a little dino!',w:'trex'},
      {p:'dinoegg',n:'"Ailemi kaybettim," demiş yavru. "Yuvamızda büyük bir yumurta vardı." Babi gülümsemiş: "Birlikte arayalım!"',en:'Where is the egg?',w:'egg',
        q:{t:'Dinozor yavrusu ne kaybetmiş?',a:['Ailesini','Topunu'],ok:0,y:'Evet! Ailesini kaybetmiş. Umi ile Babi yardım ediyor.',n:'Ailesini kaybetmiş. Umi ile Babi yardım ediyor.'}},
      {p:'sun',side:['flower'],n:'Güneşin altında, çiçeklerin arasında büyük ayak izleri bulmuşlar. İzleri takip etmişler.',en:'Follow the footprints!',w:'sun'},
      {p:'mom',n:'İzler onları dinozor ailesine götürmüş. Yavru annesine koşmuş. Herkes çok mutlu olmuş!',en:'Here is my mom!',w:'mom',
        q:{t:'Yavru en sonunda kimi buldu?',a:['Ailesini','Bir kuşu'],ok:0,y:'Evet! Ailesini buldu. Yardım etmek ne güzel!',n:'Ailesini buldu. Yardım etmek ne güzel!'}}]},
    {id:'pip_dogum',title:"Pip'in Doğum Günü",en:"Pip's Birthday",src:'Umi ile Babi masalı',lesson:'Sevgiyi göstermek: arkadaşa sürpriz hazırlamak',cover:'cake',age:3,tier:'free',vals:['dostluk','sevgi'],y40:1,sahne:'dogum-gunu',scenes:[
      {p:'cake',n:'Bugün kirpi Pip\'in doğum günüymüş. Umi ile Babi ona bir sürpriz hazırlamaya karar vermişler.',en:'Happy birthday, Pip!',w:'cake'},
      {p:'balloon',side:['star'],n:'Babi rengârenk balonlar şişirmiş. Umi de yıldızlı süsler asmış.',en:'Red balloon, blue balloon!',w:'balloon',
        q:{t:'Babi ne şişirdi?',a:['Balon','Top'],ok:0,y:'Evet! Rengârenk balonlar şişirdi.',n:'Babi balon şişirdi. Rengârenk!'}},
      {p:'partyhat',n:'Pip kapıdan girince herkes "Sürpriz!" diye bağırmış. Pip çok şaşırmış ve çok sevinmiş.',en:'Surprise!',w:'partyhat'},
      {p:'heart',side:['cake'],n:'Pastayı birlikte yemişler. Pip "Siz benim en iyi arkadaşlarımsınız!" demiş.',en:'Thank you, friends!',w:'heart'}]}];
  function masalEkle(){try{if(typeof TALES==='undefined')return;for(const m of MASALLAR){if(TALES.some(t=>t&&t.id===m.id))continue;if(m.scenes.every(s=>typeof byId!=='function'||byId(s.p)))TALES.push(m);
      if(B.MASAL&&!B.MASAL[m.id])B.MASAL[m.id]=m.sahne}}catch(e){}}
  masalEkle();
  // ---------- A Kasaba Turu ----------
  const TUR=['firin-ayi','kutuphane-baykus','garaj-tilki'];const KARAKTER={'firin-ayi':'firinci-ayi','kutuphane-baykus':'kutuphaneci-baykus','garaj-tilki':'garajci-tilki','terzi-tavsan':'terzi-tavsan'};
  let turT=[];const turDur=()=>{turT.forEach(clearTimeout);turT=[];document.querySelectorAll('#k3d .tur-on').forEach(x=>x.classList.remove('tur-on'));const b=$a('k3dTur');if(b)b.classList.remove('oynuyor')};
  function turDugme(){const c=$a('k3d');if(!c||$a('k3dTur'))return;const h=c.querySelector('.k3d-h');if(!h)return;
    h.insertAdjacentHTML('afterend','<button type="button" class="k3d-tur" id="k3dTur" aria-label="Kasaba turu: Umi gezdirsin"><span aria-hidden="true">🧭</span> <span class="qtx">Kasaba turu</span></button>')}
  function tur(){turDur();const M=B.manifest&&B.manifest();if(!M)return;const b=$a('k3dTur');if(b)b.classList.add('oynuyor');
    try{guide("Let's take a tour of Story Town!",'Hadi Masal Kasabası turuna çıkalım!')}catch(e){}
    TUR.forEach((sid,i)=>turT.push(setTimeout(()=>{document.querySelectorAll('#k3d .tur-on').forEach(x=>x.classList.remove('tur-on'));
      document.querySelectorAll(`#k3d [data-k3d="${sid}"]`).forEach(x=>{x.classList.add('tur-on');try{x.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(q){}});
      const z=M.sahneler.find(s=>s.id===sid),kid=KARAKTER[sid],w=KELIME[kid]&&KELIME[kid][0];
      try{guide(`${z.en}! ${w?w[0]+'!':''}`,`${z.tr}! ${w?w[1]+' = '+w[0]:''}`)}catch(q){}if(w)try{heard(w[0],w[1],'3d')}catch(q){}},2600+i*3400)));
    turT.push(setTimeout(()=>{document.querySelectorAll('#k3d [data-k3d]').forEach(x=>x.classList.add('tur-on'));try{guide('Which one do you want to visit?','Hangisine gitmek istersin?')}catch(e){}
      turT.push(setTimeout(turDur,4000))},2600+TUR.length*3400))}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#k3dTur')){try{SFX.tap()}catch(q){}tur();return}if(e.target.closest&&e.target.closest('[data-k3d]'))turDur()});
  SHOW_HOOKS.push(id=>{if(id==='journey')setTimeout(()=>B.yukle().then(()=>{B.kasaba&&B.kasaba();turDugme()},()=>{}),200);else turDur()});
  if(typeof scr!=='undefined'&&scr==='journey')setTimeout(()=>B.yukle().then(turDugme,()=>{}),300);
  window.BDS_AT40={KELIME,MASALLAR,kelimeSoyle,hzDost,tur,turDur,TUR,sira};
})();
