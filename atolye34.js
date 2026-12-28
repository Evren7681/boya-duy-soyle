// atolye34.js · Sprint 34: Aile masalı (M1) + "Birlikte okuduk" çıkartması (A) + kahraman kartları anahtarı (3).
//  · İki kardeşin bu haftaki kahramanları (BDS_AT33) aynı kısa masalda: TALES'e çalışma anında 'aile_<ben>_<kardeş>' masalı eklenir (4 sahne,
//    sahnelerde sırayla bir kahraman öne çıkar; s.kim 'ben' | 'kardes'). Masallar ekranında #alMasal, ana ekranda #hubAile (kahraman kartı sınırına uyar).
//    Sahnede rozet #alSira: "Can's turn! · Sıra: Can" (cinsiyetli hitap yok, ek yok).
//  · Masal bitince iki çocuğun Hazinem'ine aynı çıkartma (localStorage bds_birlikte[pid]) → #hzBirlikte.
//  · Ebeveyn Ayarlar: "Kahraman kartları" Açık/Kapalı (P.khOff) → html.kh-off çocuk ekranlarındaki selam / teşekkür / hediye kartlarını gizler.
(function(){'use strict';
  const $a=id=>document.getElementById(id);const {tcap,boya,kapali}=window.BDS_KH;
  const adim=()=>{try{return ((typeof prof==='function'&&prof())||{}).name||'Sen'}catch(e){return 'Sen'}};
  const ikili=()=>{try{const A=window.BDS_AT33;if(!A)return null;const ben=A.kahramanOf(P),k=A.kardesler()[0];if(!ben||!k||k.p.id===ben.id)return null;return {a:ben,b:k.p,nm:adim(),snm:k.nm,sid:k.id}}catch(e){return null}};
  /* Sprint 35 O1: dört olay örgüsü, her hafta sırayla biri (kardeşler aynı hafta aynı masalı paylaşır). Bütün masallar 'ben' sahnesiyle başlar,
     sıra ben → kardeş → ben → kardeş. Ad yalın kullanılır (Türkçe ek gelmez). kel: masal sonunda Umi'nin soracağı kelimeler (PICS kimliği). */
  const OLAY={
    dost:{en:'',tr:'',kel:['heart'],sc:(a,b,A,B)=>[{p:a.id,w:a.id,kim:'ben',en:`Good morning, ${a.en}!`,n:`Bir sabah ${a.tr} uyanmış ve "Bugün yeni bir arkadaş bulacağım!" demiş.`},
        {p:b.id,w:b.id,kim:'kardes',side:[a.id],en:`Hello, ${b.en}!`,n:`Yolda ${b.tr} ile karşılaşmış. ${B} gülümseyip el sallamış.`},
        {p:a.id,w:a.id,kim:'ben',side:[b.id],en:`Let's play together!`,n:`İkisi birlikte oyun oynamışlar; önce biri zıplamış, sonra öteki.`},
        {p:'heart',w:'heart',kim:'kardes',side:[a.id,b.id],en:'Friends forever!',n:`Akşam olunca sarılıp "İyi geceler!" demişler. İki iyi dost olmuşlar.`}],moral:'Birlikte oynamak ve sırayla paylaşmak çok güzeldir.',val:'dostluk'},
    piknik:{en:'The Picnic',tr:'Piknik',kel:['sandwich','apple'],sc:(a,b,A,B)=>[{p:a.id,w:a.id,kim:'ben',en:`Let's have a picnic!`,n:`Güneşli bir sabah ${a.tr} "Hadi pikniğe gidelim!" demiş.`},
        {p:'sandwich',w:'sandwich',kim:'kardes',side:[b.id],en:'A sandwich for you!',n:`${B} çantasından iki sandviç çıkarmış: "Biri senin, biri benim!"`},
        {p:'apple',w:'apple',kim:'ben',side:[a.id,b.id],en:'One apple, two friends!',n:`Bir tek elma kalmış. ${A} elmayı ikiye bölmüş: "Yarısı senin!"`},
        {p:'heart',w:'heart',kim:'kardes',side:[a.id,b.id],en:'Sharing is fun!',n:`Güneş batarken ikisi de gülümsemiş. Paylaşmak ne güzelmiş!`}],moral:'Paylaşınca her şey daha güzel olur.',val:'sevgi'},
    oyuncak:{en:'The Lost Ball',tr:'Kayıp Top',kel:['ball','tree'],sc:(a,b,A,B)=>[{p:a.id,w:a.id,kim:'ben',en:'What a sunny day!',n:`Güneşli bir günde ${a.tr} parka gitmiş.`},
        {p:'ball',w:'ball',kim:'kardes',side:[b.id],en:'Where is my ball?',n:`Parkta ${b.tr} üzgünmüş: "Topum kayboldu!"`},
        {p:'tree',w:'tree',kim:'ben',side:[a.id,b.id],en:`Let's look behind the tree!`,n:`${A} "Merak etme, birlikte ararız!" demiş. İkisi ağacın arkasına bakmışlar.`},
        {p:'ball',w:'ball',kim:'kardes',side:[a.id,b.id],en:'We found it! Thank you!',n:`Top oradaymış! ${B} çok sevinmiş: "Teşekkür ederim!" Sonra birlikte top oynamışlar.`}],moral:'Arkadaşımıza yardım etmek bizi de mutlu eder.',val:'yardim'},
    yagmur:{en:'The Rainy Day',tr:'Yağmurlu Gün',kel:['umbrella','rainbow','rain'],sc:(a,b,A,B)=>[{p:'rain',w:'rain',kim:'ben',side:[a.id],en:'Oh no, rain!',n:`${A} parkta oynarken birden yağmur başlamış.`},
        {p:'umbrella',w:'umbrella',kim:'kardes',side:[b.id],en:'Come under my umbrella!',n:`${B} şemsiyesini açmış: "Gel, şemsiyemin altına!"`},
        {p:'umbrella',w:'umbrella',kim:'ben',side:[a.id,b.id],en:'Thank you, friend!',n:`İkisi aynı şemsiyenin altında sıcacık beklemişler.`},
        {p:'rainbow',w:'rainbow',kim:'kardes',side:[a.id,b.id],en:'Look, a rainbow!',n:`Yağmur durunca gökyüzünde kocaman bir gökkuşağı çıkmış.`}],moral:'Paylaşılan bir şemsiye iki kişiyi de korur.',val:'yardim'}};
  const SIRA=['dost','piknik','oyuncak','yagmur'];let ZORLA=null;
  const haftaNo=()=>{const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5+3)/7)};
  const olayK=()=>ZORLA&&OLAY[ZORLA]?ZORLA:SIRA[((haftaNo()%SIRA.length)+SIRA.length)%SIRA.length];
  function masalKur(I){const a=I.a,b=I.b,A=tcap(a.tr),B=tcap(b.tr),k=olayK(),O=OLAY[k];
    return {id:`aile_${k}_${a.id}_${b.id}`,title:`${A} ve ${B}`+(O.tr?`: ${O.tr}`:''),en:`The ${tcap(a.en)} and the ${tcap(b.en)}`+(O.en?`: ${O.en}`:''),src:'Aile masalı',lesson:O.moral,cover:a.id,age:3,vals:[O.val],aile:1,olay:k,kel:O.kel.filter(x=>typeof byId!=='function'||byId(x)),
      scenes:O.sc(a,b,A,B),moral:O.moral}}
  let CUR=null;
  function hazirla(){try{for(let i=TALES.length-1;i>=0;i--)if(TALES[i]&&TALES[i].aile)TALES.splice(i,1)}catch(e){return null}const I=ikili();if(!I){CUR=null;return null}const t=masalKur(I);TALES.push(t);CUR={t,I};return CUR}
  const kart=(id,c)=>`<button class="al-kart" id="${id}" data-tale="${c.t.id}" aria-label="Aile masalı: ${esc(c.t.title)}"><span class="al-i" aria-hidden="true"><span class="al-a">${svgOf(c.I.a)}</span><span class="al-b">${svgOf(c.I.b)}</span></span><span class="al-t"><b lang="en">${esc(c.t.en)}</b><small>${esc(c.I.nm)} ve ${esc(c.I.snm)} için masal</small></span><em aria-hidden="true">▶</em></button>`;
  const boyaKart=el=>{if(!el||!CUR)return;boya(el.querySelector('.al-a'),CUR.I.a);boya(el.querySelector('.al-b'),CUR.I.b)};
  function talesKart(){const at=$a('taFocus');if(!at)return;let c=$a('alMasal');const C=hazirla();if(!C){if(c)c.remove();return}if(c&&c.dataset.tale===C.t.id)return;if(c)c.remove();at.insertAdjacentHTML('afterend',kart('alMasal',C));boyaKart($a('alMasal'))}
  const gor=id=>{const e=$a(id);return !!e&&!e.hidden&&getComputedStyle(e).display!=='none'};
  function hubKart(){if(typeof scr==='undefined'||scr!=='hub'||!P)return;let c=$a('hubAile');const C=hazirla();const yer=!kapali()&&!gor('hubTy31')&&!gor('hubTy33')&&!(window.BDS_AT35&&BDS_AT35.bekliyor());/* Sprint 35: dinlenmemiş kardeş selamı varken aile kartı bekler (ana ekranda en çok 2 kahraman kartı) */if(!C||!yer){if(c)c.remove();return}
    if(c&&c.dataset.tale===C.t.id)return;if(c)c.remove();const at=$a('hubOda')||$a('hubHero');if(!at)return;at.insertAdjacentHTML('afterend',kart('hubAile',C));boyaKart($a('hubAile'))}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#alMasal,#hubAile');if(!b)return;e.stopPropagation();SFX.tap();if(!CUR||CUR.t.id!==b.dataset.tale)hazirla();
    try{guide(`A story for ${CUR.I.nm} and ${CUR.I.snm}!`,`${CUR.I.nm} ve ${CUR.I.snm} için bir masal!`)}catch(q){}setTimeout(()=>{try{openTale(b.dataset.tale)}catch(q){}},500)},true);
  // ---------- sahne rozeti: kimin sırası ----------
  function rozet(){const st=$a('tlStage');if(!st)return;let r=$a('alSira');const t=typeof tl!=='undefined'&&tl&&tl.t;if(!t||!t.aile||!CUR||scr!=='tale'){if(r)r.remove();return}
    const s=(tl.list&&tl.list[tl.i]&&tl.list[tl.i].s)||t.scenes[tl.i]||{};const nm=s.kim==='kardes'?CUR.I.snm:CUR.I.nm;const k=tl.i+'|'+nm;if(r&&r.dataset.k===k)return;
    if(!r){st.insertAdjacentHTML('beforebegin','<p class="al-sira" id="alSira" aria-live="polite"></p>');r=$a('alSira')}r.dataset.k=k;r.innerHTML=`<span aria-hidden="true">👆</span> <b lang="en">${esc(nm)}'s turn!</b> <small>Sıra: ${esc(nm)}</small>`}
  {const mo=new MutationObserver(()=>{try{rozet()}catch(e){}});const st=$a('tlStage');if(st)mo.observe(st,{childList:true});}
  if(typeof openTale==='function'){const o=openTale;openTale=function(id){if(String(id||'').startsWith('aile_')&&(!CUR||CUR.t.id!==id))hazirla();const r=o.apply(this,arguments);setTimeout(rozet,60);return r}}
  // ---------- A "Birlikte okuduk" ----------
  const BK='bds_birlikte';const bL=()=>{try{return JSON.parse(localStorage.getItem(BK)||'{}')}catch(e){return {}}};
  if(typeof finishTale==='function'){const o=finishTale;finishTale=function(){const t=typeof tl!=='undefined'&&tl&&tl.t;const C=t&&t.aile&&CUR&&CUR.t.id===t.id?CUR:null;const r=o.apply(this,arguments);
    if(C){try{const L=bL(),d=dk(),kay=(p,w,nm)=>{L[p]=(L[p]||[]).filter(x=>!(x.d===d&&x.w===w)).concat({w,nm,a:C.I.a.id,b:C.I.b.id,d}).slice(-10)};kay(pid,C.I.sid,C.I.snm);kay(C.I.sid,pid,C.I.nm);localStorage.setItem(BK,JSON.stringify(L))}catch(e){}
      setTimeout(()=>{try{guide('You read it together! A sticker for you both!',`Birlikte okudunuz! İkinize de bir çıkartma!`)}catch(q){}},1800)}
    return r}}
  function hzBirlikte(){const z=$a('a7Hz');if(!z)return;let c=$a('hzBirlikte');const x=(bL()[pid]||[]).slice(-1)[0];const a=x&&byId(x.a),b=x&&byId(x.b);if(!a||!b){if(c)c.remove();return}
    const k=x.d+x.w;if(c&&c.dataset.k===k)return;if(!c){const at=$a('kdDefter')||$a('hzFav')||$a('a7Pas');(at||z).insertAdjacentHTML(at?'afterend':'beforeend','<div class="hz-bir" id="hzBirlikte"></div>');c=$a('hzBirlikte')}c.dataset.k=k;
    c.innerHTML=`<span class="hb-i" aria-hidden="true"><span>${svgOf(a)}</span><i>🤝</i><span>${svgOf(b)}</span></span><span><b lang="en">We read together!</b><small>${esc(adim())} ve ${esc(x.nm)} birlikte okudu</small></span>`;
    const s=c.querySelectorAll('.hb-i > span');boya(s[0],a);boya(s[1],b)}
  {const mo=new MutationObserver(()=>{try{if($a('a7Hz')&&!$a('hzBirlikte'))hzBirlikte()}catch(e){}});SHOW_HOOKS.push(id=>{if(id==='album')setTimeout(()=>{const h=$a('hazine');if(h&&!h._k34){h._k34=1;mo.observe(h,{childList:true,subtree:true})}hzBirlikte()},240)})}
  // ---------- 3 ebeveyn anahtarı ----------
  const sinif=()=>document.documentElement.classList.toggle('kh-off',kapali());
  function ayar(){const m=$a('sMotion');if(!m||!P)return;let c=$a('sKh');if(!c){m.insertAdjacentHTML('afterend','<h3 style="margin-top:12px">Kahraman kartları</h3><div class="seg" id="sKh"></div><p class="small" id="sKhD">Masalda seçtiği kahramanın selam, teşekkür ve hediye kartları. Kapalıyken çocuk ekranları daha sade olur; masallar, oyunlar ve Hazinem\'deki defter aynen kalır.</p>');c=$a('sKh')}
    segHtml('sKh',[['on','Açık'],['off','Kapalı']],P.khOff?'off':'on','kh')}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kh]');if(!b||!P)return;P.khOff=b.dataset.kh==='off';save();ayar();sinif();try{toast(P.khOff?'Kahraman kartları kapatıldı':'Kahraman kartları açıldı')}catch(q){}});
  /* kartlar asıl stil dosyası (styles.css) gelmeden çizilmesin: yayın paketinde ilk stil küçüktür, tam stil modüllerle aynı anda yüklenir */
  const stil=f=>{try{(window.BDS_GEC&&BDS_GEC.fullCss?BDS_GEC.fullCss():Promise.resolve()).then(f,f)}catch(e){f()}};
  SHOW_HOOKS.push(id=>{sinif();if(id==='settings')setTimeout(ayar,60);if(id==='tales')setTimeout(()=>stil(talesKart),80);if(id==='hub'){setTimeout(()=>stil(hubKart),300);setTimeout(()=>stil(hubKart),1100)}});
  sinif();try{hazirla()}catch(e){}
  window.BDS_AT34={hazirla,ikili,talesKart,hubKart,rozet,hzBirlikte,cur:()=>CUR,OLAY,SIRA,olay:olayK,zorla:k=>{ZORLA=k||null;return hazirla()}};
})();
