// kabuk.js: uygulama kabuğu. Paket 40 sinematik giriş, Paket 41 yaş kartları / ebeveyn kapısı, Paket 42 Canlı Masal Ana Ekranı (#hub) + alt çubuk,
// Sprint 5: çocuğu hatırlayan ana ekran (öneri, parlayan kapı, kapı izleri), akşam akışı, Zaman Kapısı, Saklambaç Kardeşler.
// app.js'ten sonra yüklenir; app.js'in iç işlevlerine yalnız window.BDS_APP köprüsü ve iki kanca (hooks.show, hooks.wz) üzerinden erişir.
(function(){'use strict';
const A=window.BDS_APP;if(!A)return;
const $=id=>document.getElementById(id);
const SP40=()=>window.BDS_SPLASH_V2_PACK40,PG41=()=>window.BDS_PROFILE_GATE_PACK41,HH42=()=>window.BDS_HOME_HUB_PACK42;
const {RENDER,SFX,jbClean,esc,guide,dk}=A;
const P=()=>A.P;
const G=()=>A.guideId();
const sayG=(x)=>{try{guide(x[0],x[1])}catch(e){}};

// Konuşulan bütün sabit cümleler (tools/ses-listesi.mjs bu diziyi okur): [İngilizce, Türkçe]
const KABUK_SES=[
  ['Hello! I am the tailor rabbit. Let us make something lovely!',"Merhaba! Ben Terzi Tavşan. Haydi güzel bir şey dikelim!"],['Hello! I am the mechanic fox. Let us fix a car!',"Merhaba! Ben Garajcı Tilki. Haydi bir araba tamir edelim!"],['Hello! I am the librarian owl. Shall we read a story?',"Merhaba! Ben Kütüphaneci Baykuş. Bir masal okuyalım mı?"],['Hello! I am the baker bear. Let us play and bake!',"Merhaba! Ben Fırıncı Ayı. Haydi oynayalım, pişirelim!"],
  ['Good morning, little explorer!','Günaydın, minik kaşif!'],['Good morning, curious explorer!','Günaydın, meraklı kaşif!'],['Good morning, explorer friend!','Günaydın, gezgin kaşif!'],['Hello! What a sunny day, little explorer!','Merhaba! Ne güzel bir gün, minik kaşif!'],['Hello! What a sunny day, curious explorer!','Merhaba! Ne güzel bir gün, meraklı kaşif!'],['Hello! What a sunny day, explorer friend!','Merhaba! Ne güzel bir gün, gezgin kaşif!'],['Good evening, little explorer!','İyi akşamlar, minik kaşif!'],['Good evening, curious explorer!','İyi akşamlar, meraklı kaşif!'],['Good evening, explorer friend!','İyi akşamlar, gezgin kaşif!'],['Good night, little explorer!','İyi geceler, minik kaşif!'],['Good night, curious explorer!','İyi geceler, meraklı kaşif!'],['Good night, explorer friend!','İyi geceler, gezgin kaşif!'],
  ['Hello, little explorer! This is our town. Let us paint in the Paint House!',"Merhaba minik kaşif! Burası bizim kasabamız. Haydi Boya Evi'nde ilk resmimizi boyayalım!"],['Well done, little explorer! Your picture is in the Paint House window!',"Harika, minik kaşif! Resmin Boya Evi'nin vitrininde!"],
  ['Hello! I am Umi.','Merhaba! Ben Umi.'],['Hello! I am Babi.','Merhaba! Ben Babi.'],
  ['Hello! I am Umi. Let us play!','Merhaba! Ben Umi. Haydi oynayalım!'],['Hello! I am Babi. Let us play!','Merhaba! Ben Babi. Haydi oynayalım!'],
  ['Hello! I am Umi.','Merhaba! Ben Umi, senin rehberin.'],['Hello! I am Babi.','Merhaba! Ben Babi, senin rehberin.'],
  ['Time for bed!',"Uyku zamanı! Umi'yi uyutalım."],['Time for bed!',"Uyku zamanı! Babi'yi uyutalım."],
  ['Let us finish your picture!','Yarım kalan resmini bitirelim!'],['Let us paint this picture!','Bu resmi boyayalım!'],
  ['A new story today!','Bugün yeni bir masal dinleyelim!'],['Let us paint a picture!','Bugün bir resim boyayalım!'],['Let us visit the town!','Bugün kasabayı gezelim!'],
  ['Let us make something in the workshop!','Bugün atölyede bir şey yapalım!'],['Let us sing a song!','Bugün bir şarkı söyleyelim!'],
  ['Good morning! Let us do our morning routine.','Günaydın! Sabah rutinimizi yapalım.'],
  ['I am waiting for you!','Seni bekliyorum!'],
  ['Good morning!','Günaydın!'],['Hello! What a sunny day!','Merhaba! Ne güzel bir gün!'],['Good evening!','İyi akşamlar!'],['Good night!','İyi geceler!'],
  ['Where is Babi? Can you find him?','Babi nerede? Bulabilir misin?'],['Where is Umi? Can you find her?','Umi nerede? Bulabilir misin?'],
  ['Babi is behind the tree!',"Babi ağacın arkasında!"],['Babi is under the bench!',"Babi bankın altında!"],['Babi is in the box!',"Babi kutunun içinde!"],
  ['Umi is behind the tree!',"Umi ağacın arkasında!"],['Umi is under the bench!',"Umi bankın altında!"],['Umi is in the box!',"Umi kutunun içinde!"],
  ['Not here! Look again.','Burada değil! Bir daha bak.'],['Here I am!','İşte buradayım!'],['Let us play hide and seek!','Haydi saklambaç oynayalım!'],
  // Usta Görevleri (5–7 yaş)
  ['A master quest for you!','Sana bir usta görevi var!'],['Great! Next step!','Harika! Sıradaki adım!'],['You are a master now!','Artık bir ustasın!'],
  // Fener Avı (akşam akışının başı)
  ['It is dark. Let us use the torch!','Hava karardı. Feneri yakalım!'],['Find the moon!','Ayı bul!'],['There is the moon!','İşte ay!'],
  ['Where is the cat? It is next to the house!','Kedi nerede? Evin yanında!'],['Yes! The cat is next to the house!','Evet! Kedi evin yanında!'],
  ['Where is the owl? It is on the tree!','Baykuş nerede? Ağacın üstünde!'],['Yes! The owl is on the tree!','Evet! Baykuş ağacın üstünde!'],
  ['Where is the dog? It is in front of the door!','Köpek nerede? Kapının önünde!'],['Yes! The dog is in front of the door!','Evet! Köpek kapının önünde!'],
  ['Good job! Now it is time to sleep.','Aferin! Şimdi uyku zamanı.'],
  // Haftalık Mektup (pazar)
  ['Dear friend! Here is your week!','Sevgili dostum! İşte senin haftan!'],
  // Rehberin Rüyası + Aile Telsizi
  ['I dreamed about you last night!','Dün gece rüyamda seni gördüm!'],['In my dream, there were these things.','Rüyamda bunlar vardı.'],['What a lovely dream!','Ne güzel bir rüyaydı!'],
  ['You have a message!','Sana bir mesaj var!'],
  // Uyuyan Teraryum + Hediye Cizim
  ['Shh! Your friends are sleeping.','Şşş! Dostların uyuyor.'],['Good night!','İyi geceler!'],['Good morning, friends! Wake up!','Günaydın dostlar! Uyanın!'],
  ['Which picture is your gift?','Hangi resmini hediye edeceksin?'],['Who is it for?','Kime vereceksin?'],['You made a gift! That is so kind!','Bir hediye hazırladın! Ne kadar naziksin!'],
  ['You have a gift!','Sana bir hediye var!'],['Thank you!','Teşekkür ederim!'],['These are your words this week.','Bu hafta öğrendiğin kelimeler bunlar.'],['See you next week!','Haftaya görüşürüz!'],['This is the moon.',''],['This is the cat.',''],['This is the owl.',''],['This is the dog.','']];
const L=(en,tr)=>[en,tr];

// ---- saat ve atmosfer ----
const hour=()=>new Date().getHours();
const isEve=()=>{const h=hour();return h>=19||h<5||A.isCalm()};
function atmNow(){const p=P();if(p&&p.atm&&p.atm.d===dk())return p.atm.t;const h=hour();if(A.isCalm())return 'night';return h<5?'night':h<11?'morning':h<17?'day':h<20?'sunset':'night'}
const ATM=[['morning','🌅','Sabah'],['day','🌈','Gündüz'],['sunset','🏮','Akşam'],['night','🌙','Gece']];
// Sprint 3: hitap — Umi çocuğa "minik / meraklı / gezgin kaşif" diye seslenir (kullanıcı kararı: abla/ağabey yok, cinsiyet etiketi yok); gün içinde aynı kalır
const KASIF=[['little explorer','minik kaşif'],['curious explorer','meraklı kaşif'],['explorer friend','gezgin kaşif']];
function kasif(){const p=P()||{},s=[...dk()+(p.name||'')].reduce((a,c)=>a+c.charCodeAt(0),0);return KASIF[s%KASIF.length]}
const withK=(l,k)=>[l[0].replace(/!$/,'')+', '+k[0]+'!',l[1].replace(/!$/,'')+', '+k[1]+'!'];
const FS_GO=L('Hello, little explorer! This is our town. Let us paint in the Paint House!',"Merhaba minik kaşif! Burası bizim kasabamız. Haydi Boya Evi'nde ilk resmimizi boyayalım!");
const FS_DONE=L('Well done, little explorer! Your picture is in the Paint House window!',"Harika, minik kaşif! Resmin Boya Evi'nin vitrininde!");
const ATM_SAY={morning:L('Good morning!','Günaydın!'),day:L('Hello! What a sunny day!','Merhaba! Ne güzel bir gün!'),sunset:L('Good evening!','İyi akşamlar!'),night:L('Good night!','İyi geceler!')};
const atmB=t=>{const S=SP40();return S&&(S.SPLASH_BACKDROPS_4.find(x=>x.timeOfDay===t)||S.SPLASH_BACKDROPS_4[1])};
const cl42=sv=>jbClean(String(sv||'')).replace(/<svg\b/,'<svg preserveAspectRatio="xMidYMid slice"');
const HELLO={umi:L('Hello! I am Umi.','Merhaba! Ben Umi.'),babi:L('Hello! I am Babi.','Merhaba! Ben Babi.')};
const HELLO_PLAY={umi:L('Hello! I am Umi. Let us play!','Merhaba! Ben Umi. Haydi oynayalım!'),babi:L('Hello! I am Babi. Let us play!','Merhaba! Ben Babi. Haydi oynayalım!')};
const HELLO_ME={umi:L('Hello! I am Umi.','Merhaba! Ben Umi, senin rehberin.'),babi:L('Hello! I am Babi.','Merhaba! Ben Babi, senin rehberin.')};

// ---- Paket 40: Sinematik Giriş ----
function renderSplash40(){const S=SP40(),hw=document.querySelector('#welcome .hero-w');if(!S||!hw)return;const B=atmB(atmNow());
  hw.classList.add('w40');let bg=hw.querySelector('.w40-bg');if(!bg){hw.insertAdjacentHTML('afterbegin','<div class="w40-bg" aria-hidden="true"></div><div class="w40-emb" aria-hidden="true"></div><p class="w40-hi"></p>');bg=hw.querySelector('.w40-bg')}
  bg.innerHTML=cl42(S.renderSplashBackdropSvg(B.id,'w40'));hw.querySelector('.w40-emb').innerHTML=jbClean(S.renderSplashBrandElementSvg('brand_wordmark_emblem','w40e'));hw.querySelector('.w40-hi').textContent=B.greetingTr;
  {const w=$('welcome');if(w&&!w.querySelector('.w3-bg'))w.insertAdjacentHTML('afterbegin',`<picture class="w3-bg" aria-hidden="true"><source media="(orientation:landscape)" srcset="${F3K}zeminler/meydan.webp"><img class="f3k" src="${F3K}zeminler/acilis-dikey.webp" alt="" decoding="async"></picture>`);
    const e=hw.querySelector('.w40-emb');if(e&&!e.querySelector('.w3-ad'))e.insertAdjacentHTML('beforeend','<span class="w3-ad"><i>Boya</i><i>Duy</i><i>Söyle</i></span>')}
  const tw=$('wBobo');if(tw){tw.classList.add('w40-twins');tw.innerHTML=['umi','babi'].map(g=>A.guideBtn(g,`data-wguide="${g}"`)).join('');tw.removeAttribute('aria-hidden')}
  const g=$('wGuest');if(g&&!g.dataset.w40){g.dataset.w40=1;g.classList.add('w40-go');g.innerHTML=`<span>Maceraya Başla</span><small>Kayıtsız dene · 15 saniyede oyunda</small>`}}
{const _w=RENDER.welcome;RENDER.welcome=()=>{if(_w)_w();try{renderSplash40()}catch(e){}}}
$('wBobo')&&$('wBobo').addEventListener('click',e=>{const b=e.target.closest('[data-wguide]');if(!b)return;SFX.pop();A.wdAnim(b,'joy_bounce',900);sayG(HELLO[b.dataset.wguide]||HELLO.umi)});
{const g=$('wGuest');if(g)g.addEventListener('click',()=>{try{const S=SP40();if(S)A.wdCue(S.playWelcomeArpeggio)}catch(e){}},true)}

// ---- Paket 41: yaş dünyası kartları (sihirbaz), ebeveyn kapısı fener kilidi, ebeveyn paneli şeridi ----
function wzAgeCards(){const G41=PG41(),b=$('wzBody');if(!G41||!b||!b.querySelector('[data-age]')||b.querySelector('.aw41'))return;b.querySelectorAll('.age-art').forEach(x=>x.remove());
  const card=(id,first)=>{const c=G41.AGE_WORLD_CARDS_2.find(x=>x.id===id),f=b.querySelector(`[data-age="${first}"]`);if(c&&f)f.insertAdjacentHTML('beforebegin',`<div class="aw41" aria-hidden="true"><i class="aw41-r">${jbClean(G41.renderAgeWorldCardSvg(c.id,'aw'+first))}${f3k(first===3?'sahneler/oda-sekiller.webp':'sahneler/sicak-balon.webp','')}</i><span><b>${esc(c.titleTr)}</b><small>${esc(c.subtitleTr)}</small></span></div>`)};
  card('age_world_3_4_deluxe',3);card('age_world_5_7_deluxe',5)}
A.hooks.wz.push(wzAgeCards);try{wzAgeCards()}catch(e){}
{const gb=document.querySelector('#gate .box');if(gb&&PG41()&&!gb.querySelector('.g41')){gb.querySelectorAll('.g-frame').forEach(x=>x.remove());gb.classList.remove('g-framed');
  gb.insertAdjacentHTML('afterbegin',`<div class="g41" aria-hidden="true">${jbClean(PG41().renderGateStateSvg('parent_gate_lantern_lock','g41'))}</div>`)}}
{const pb=$('parent');if(pb&&PG41()&&!pb.querySelector('.pd41')){const h=pb.querySelector('.hdr');if(h)h.insertAdjacentHTML('afterend',`<div class="pd41" aria-hidden="true">${cl42(PG41().renderGateStateSvg('parent_dashboard_banner','pd41'))}</div>`)}}

// ---- Paket 42 + Sprint 5: Canlı Masal Ana Ekranı ----
const PORTAL_GO={coloring:'home',stories:'tales',town:'journey',workshops:'atelier',music:'listen',bedtime:'calm'};
// hangi ekran hangi kapıya sayılır (kapı izleri)
const SCR_ROUTE={home:'coloring',color:'coloring',draw:'coloring',atelier:'workshops',tailor:'workshops',garage:'workshops',terra:'workshops',tales:'stories',tale:'stories',
  journey:'town',listen:'music',calm:'bedtime',stop:'bedtime'};
const NOUN={coloring:'resim',stories:'masal',town:'gezi',workshops:'atölye',music:'şarkı',bedtime:'uyku'};
let lastRoute=null;
A.hooks.show.push(id=>{const r=SCR_ROUTE[id],p=P();if(!r||!p){if(id==='hub')lastRoute=null;return}if(r===lastRoute)return;lastRoute=r;p.hubN=p.hubN||{};p.hubN[r]=(p.hubN[r]||0)+1;A.save()});
const DAILY=[['stories',L('A new story today!','Bugün yeni bir masal dinleyelim!')],['coloring',L('Let us paint a picture!','Bugün bir resim boyayalım!')],['town',L('Let us visit the town!','Bugün kasabayı gezelim!')],
  ['workshops',L('Let us make something in the workshop!','Bugün atölyede bir şey yapalım!')],['music',L('Let us sing a song!','Bugün bir şarkı söyleyelim!')]];
const BED={umi:L('Time for bed!',"Uyku zamanı! Umi'yi uyutalım."),babi:L('Time for bed!',"Uyku zamanı! Babi'yi uyutalım.")};
// çocuğun sıradaki adımı: akşam uyku, sabah rutini (Zaman Kapısı), yarım kalan resim, tekrar zamanı gelen kelime, en az gidilen kapı
function hubNext(){const p=P()||{},t=p.atm&&p.atm.d===dk()?p.atm.t:null;
  if((t==='night'||(!t&&isEve()))&&p.ritD!==dk())return {r:'bedtime',act:'bed',s:BED[G()]};
  if(t==='morning')return {r:null,act:'world:routine',s:L('Good morning! Let us do our morning routine.','Günaydın! Sabah rutinimizi yapalım.')};
  // Sprint 1 (yeni) · Günün Macerası gün içinde değişmez: günün ilk seçimi profilde saklanır (akşam uyku kartı, çocuğun "sabah" seçimi ve yarım kalan resmi bilinçli istisna)
  // tek istisna: çocuğun yarım kalan resmi (kendi işi) her zaman önce; bitince günün sabit macerasına dönülür
  try{const h=(A.halfList()||[])[0];if(h)return {r:'coloring',act:'pic:'+h,pic:h,s:L('Let us finish your picture!','Yarım kalan resmini bitirelim!')}}catch(e){}
  // ilk oturum (sihirbazdan yeni çıkan profil): kasabayı tanı → Boya Evi'nde ilk resim → resim vitrinde (günün macerası olarak saklanmaz)
  if(p.fsOn===1&&!(p.done||[]).length)return {r:'coloring',act:'go:coloring',s:FS_GO,fs:1};
  if(p.gmx&&p.gmx.d===dk()&&p.gmx.x)return p.gmx.x;
  const x=hubPick();try{p.gmx={d:dk(),x};A.save()}catch(e){}return x}
function hubPick(){const p=P()||{};
  try{const h=(A.halfList()||[])[0];if(h)return {r:'coloring',act:'pic:'+h,pic:h,s:L('Let us finish your picture!','Yarım kalan resmini bitirelim!')}}catch(e){}
  try{const d=(A.loopDue()||[]).find(id=>A.byId(id));if(d)return {r:'coloring',act:'pic:'+d,pic:d,s:L('Let us paint this picture!','Bu resmi boyayalım!')}}catch(e){}
  const N=p.hubN||{},m=Math.min(...DAILY.map(x=>N[x[0]]||0)),c=DAILY.filter(x=>(N[x[0]]||0)===m),seed=[...dk()].reduce((a,ch)=>a+ch.charCodeAt(0),0),x=c[seed%c.length];
  return {r:x[0],act:'go:'+x[0],s:x[1]}}

// ---- Saklambaç Kardeşler: öbür ikiz sahnede bir yere saklanır; bulunca yer bildiren İngilizce cümle (behind / under / in) ----
const HS_SPOTS=['tree','bench','box'];
const HS_SAY={babi:{tree:L('Babi is behind the tree!','Babi ağacın arkasında!'),bench:L('Babi is under the bench!','Babi bankın altında!'),box:L('Babi is in the box!','Babi kutunun içinde!')},
  umi:{tree:L('Umi is behind the tree!','Umi ağacın arkasında!'),bench:L('Umi is under the bench!','Umi bankın altında!'),box:L('Umi is in the box!','Umi kutunun içinde!')}};
const HS_WHERE={babi:L('Where is Babi? Can you find him?','Babi nerede? Bulabilir misin?'),umi:L('Where is Umi? Can you find her?','Umi nerede? Bulabilir misin?')};
const HS_WORD={tree:['behind','arkasında'],bench:['under','altında'],box:['in','içinde']};
const HS_PROP={
  tree:'<svg viewBox="0 0 100 140" aria-hidden="true"><rect x="40" y="70" width="20" height="66" rx="6" fill="#9A6A44" stroke="#3D322C" stroke-width="4"/><circle cx="50" cy="44" r="34" fill="#6FBF73" stroke="#3D322C" stroke-width="4"/><circle cx="28" cy="62" r="20" fill="#6FBF73" stroke="#3D322C" stroke-width="4"/><circle cx="72" cy="62" r="20" fill="#6FBF73" stroke="#3D322C" stroke-width="4"/><circle cx="40" cy="36" r="5" fill="#E8564A"/><circle cx="62" cy="50" r="5" fill="#E8564A"/></svg>',
  bench:'<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="8" y="22" width="104" height="12" rx="5" fill="#D9925B" stroke="#3D322C" stroke-width="4"/><rect x="8" y="40" width="104" height="10" rx="5" fill="#D9925B" stroke="#3D322C" stroke-width="4"/><rect x="18" y="50" width="9" height="26" rx="3" fill="#7A5236" stroke="#3D322C" stroke-width="3"/><rect x="93" y="50" width="9" height="26" rx="3" fill="#7A5236" stroke="#3D322C" stroke-width="3"/></svg>',
  box:'<svg viewBox="0 0 100 90" aria-hidden="true"><path d="M10 34 L50 22 L90 34 L90 84 L10 84 Z" fill="#E9B872" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/><path d="M10 34 L-2 20 L40 10 L50 22 Z" fill="#F2CB8B" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/><path d="M90 34 L102 20 L60 10 L50 22 Z" fill="#F2CB8B" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/><path d="M30 56 h40" stroke="#B07A3A" stroke-width="4" stroke-linecap="round"/></svg>'};
let HS=null;
const other=g=>g==='babi'?'umi':'babi';
function hsSeed(){const p=P()||{};return [...dk()+(p.name||'')].reduce((a,c)=>a+c.charCodeAt(0),0)}
function hsActive(){const p=P();return !!(p&&HS&&HS.on&&HS.d===dk()&&!(HS.auto&&p.hideD===dk()))}
function hsStart(force){const p=P();if(!p)return;HS={on:true,auto:!force,d:dk(),at:HS_SPOTS[(hsSeed()+(force?(p.hsN||0)+1:0))%HS_SPOTS.length],miss:0,o:other(G())};if(force){p.hsN=(p.hsN||0)+1;A.save()}}
function hsHtml(){if(!hsActive())return '';const o=HS.o,peek=A.avHtml(o);
  return `<div class="hs-props" role="group" aria-label="Saklambaç">${HS_SPOTS.map(k=>`<button class="hs-p hs-${k}" data-hs="${k}" aria-label="${k==='tree'?'Ağaç':k==='bench'?'Bank':'Kutu'}">${k===HS.at?`<span class="hs-peek" aria-hidden="true">${peek}</span>`:''}<span class="hs-prop" aria-hidden="true">${HS_PROP[k]}</span></button>`).join('')}</div>`}
function hsFound(k,self){const p=P(),o=HS.o,b=$('hubHero').querySelector(`[data-hs="${k}"]`);HS.on=false;p.hideD=dk();p.hsFound=(p.hsFound||0)+1;A.save();
  if(b){b.classList.add('found');A.wdAnim(b,'joy_bounce',800)}SFX.pop();try{A.heard(HS_WORD[k][0],HS_WORD[k][1],'saklambaç')}catch(e){}
  const line=HS_SAY[o][k];if(self)guide('Here I am! '+line[0],'İşte buradayım! '+line[1]);else sayG(line);setTimeout(()=>{if(A.scr==='hub')renderHub()},1300)}
function hsTap(k){if(!hsActive())return;if(k===HS.at)return hsFound(k,false);HS.miss++;SFX.tap();const b=$('hubHero').querySelector(`[data-hs="${k}"]`);if(b)A.wdAnim(b,'gentle_help',500);
  if(HS.miss>=2)return hsFound(HS.at,true);sayG(L('Not here! Look again.','Burada değil! Bir daha bak.'))}

// ---- Sprint 3 (yeni plan): Kasaba haritası ana ekran (Studio S3 scene_town_map → studio-kasaba.js) ----
// 6 bina = eski 6 kapı (aynı data-portal / data-route, aynı izler ve öneri parıltısı); dokunma alanı haritanın 3×2 hücresi (telefonda ≥ 96 px).
// Umi/Babi önerilen binanın durağında bekler; akşam kasaba fenerli tona geçer, uyku evi parlar; çocuğun son resmi boya evinin vitrininde.
const TOWN_B=[['paint','coloring',0,0],['library','stories',1,0],['playground','town',2,0],['workshop','workshops',0,1],['music','music',1,1],['sleep','bedtime',2,1]];
// Flow 3D (2026-12-29): kasaba, selam ve karşılama resimleri. Eski çizim altta durur: resim gelmezse (çevrimdışı, ilk açılış) o görünür.
const F3K='src/assets-pack/flow-3d-v1/';
const TOWN_SPOT3={paint:[32,65],library:[42,65],playground:[63,65],workshop:[34,89],music:[64,89],sleep:[65,87]}; // rehberin ayak noktası, resmin %'si
const NX3={coloring:'kareler/umi-ressam.webp',stories:'sahneler/kutuphane-baykus.webp',town:'sahneler/oyun-parki.webp',workshops:'sahneler/oda-comlek.webp',music:'sahneler/muzik-odasi.webp',bedtime:'sahneler/umi-uyuyor.webp'};
/* Sprint 44 (A): Umi'nin mesleği · boyama gününde resmin konusuna göre Umi'nin kıyafeti (kareler/umi-*.webp); konu yoksa ressam */
const MESLEK_TH={plants:'bahcivan',veg:'bahcivan',fruits:'bahcivan',farm:'bahcivan',pk_nature:'bahcivan',sweets:'asci',breakfast:'asci',meals:'asci',kitchen:'asci',drinks:'asci',
  sky:'astronot',air:'astronot',body:'doktor',bath:'doktor',emergency:'itfaiyeci',makers:'insaatci',shapes:'insaatci',helpers:'kahraman',pk_vehicles:'insaatci'};
const MESLEK_EN={ressam:'painter',bahcivan:'gardener',asci:'chef',astronot:'astronaut',doktor:'doctor',itfaiyeci:'firefighter',insaatci:'builder',kahraman:'hero'};
function umiMeslek(nx){if(!nx||nx.r!=='coloring')return null;let th=null;try{const q=nx.pic&&A.byId(nx.pic);th=q&&q.th}catch(e){}return MESLEK_TH[th]||'ressam'}
function nx3Yol(nx){const m=umiMeslek(nx);return m?'kareler/umi-'+m+'.webp':NX3[nx.r]}
const f3k=(yol,cls,lazy)=>`<img class="f3k ${cls}" src="${F3K+yol}" alt="" aria-hidden="true" decoding="async"${lazy?' loading="lazy"':''}>`;
/* resim yüklenince eski çizim gizlenir (.f3ok); yüklenmezse resim kalkar. load/error kabarmaz: yakalama aşamasında dinlenir */
document.addEventListener('load',e=>{const i=e.target;if(i&&i.classList&&i.classList.contains('f3k')){const ok=()=>{if(i.parentNode)i.parentNode.classList.add('f3ok')};/* çizilmeye hazır olunca: arada boş zemin görünmesin */i.decode?i.decode().then(ok,ok):ok()}},true);
document.addEventListener('error',e=>{const i=e.target;if(i&&i.classList&&i.classList.contains('f3k')){if(i.parentNode)i.parentNode.classList.remove('f3ok');i.remove()}},true);
const TOWN_TR={coloring:'Boya Evi',stories:'Masal Kütüphanesi',town:'Oyun Parkı',workshops:'Atölye',music:'Müzik Evi',bedtime:'Uyku Evi'};
const townOn=()=>!!(window.BDS_KASABA&&window.BDS_KASABA.town);
function townPose(g,pose){/* 2026-12-28: 3D Umi/Babi (uyku pozu ve giydirilmiş Umi çizim kalır) */try{if(typeof umi3dOk==='function'&&umi3dOk(pose))return umi3dHtml(g,pose)}catch(e){}const K=window.BDS_KASABA;return (K&&K.guide&&K.guide[g+'_'+pose])||''}
function townHtml(H,N,nx,y,eve,wait){const K=window.BDS_KASABA,g=G();
  const bs=TOWN_B.map(([b,r,c,w])=>{const x=H.HOME_PORTALS_6.find(q=>q.routeHint===r)||{id:'portal_'+r},n=N[r]||0,on=r===nx.r,nm=TOWN_TR[r];
    const tr=n?(y?`<span class="hub-trail" aria-hidden="true">${'★'.repeat(Math.min(3,n))}</span>`:`<span class="hub-trail">${n} ${NOUN[r]||''}</span>`):'';
    return `<button class="hub-pt town-b${on?' hub-next':''}" data-portal="${x.id}" data-route="${r}" data-bld="${b}" style="left:${c*33.333}%;top:${w?52:0}%" aria-label="${esc(nm)}"><b${y?' class="sr"':''}>${esc(nm)}</b>${tr}${on?wait:''}</button>`}).join('');
  const sp=TOWN_SPOT3[(TOWN_B.find(t=>t[1]===nx.r)||[])[0]]||null,pose='wave';
  const guide=sp?`<span class="town-g" aria-hidden="true" style="left:${sp[0]}%;top:${sp[1]}%">${townPose(g,pose)}</span>`:'';
  return `<div class="town${eve?' town-eve':''}" role="group" aria-label="Kasaba"><div class="town-map" aria-hidden="true">${K.town}${f3k('sahneler/ana-kasaba.webp','town-3')}</div><span class="town-art" id="townArt" aria-hidden="true" hidden></span>${guide}${bs}</div>`}
// çocuğun eseri kasabada: son resim boya evinin vitrininde (Sanat Duvarı'ndaki son kayıt)
function townArt(){const el=$('townArt');if(!el||!A.lastArt)return;A.lastArt().then(r=>{const src=r&&r.img;if(!src||!/^(data:image\/|blob:)/.test(src)){el.hidden=true;return}
  el.innerHTML=`<img alt="" src="${src}">`;el.hidden=false}).catch(()=>{el.hidden=true})}
function renderHub(){const H=HH42(),S=SP40(),p0=P();if(!H||!p0)return;A.applyAgeLook();const p=A.prof()||{},t=atmNow(),B=atmB(t),g=G(),y=A.young(),nx=hubNext(),eve=nx.act==='bed';
  if(!HS&&p0.hideD!==dk())hsStart(false);
  const hub=$('hub');hub.classList.toggle('hub-eve',eve);
  $('hubTop').innerHTML=`<button class="hub-me" id="hubMe" aria-label="Profil: ${esc(p.name||'')}"><span class="av">${A.avHtml(p.av)}</span><b>${esc(p.name||'')}</b></button>
    <button class="hub-par" id="hubPar" aria-label="Ebeveyn Köşesi">${jbClean(H.renderHomeWidgetSvg('home_parent_corner_card','hp'))}</button>`;
  const hide=hsActive(),tw=hide?[g]:['umi','babi'];
  // Sprint 1 (yeni): selam kartı, iki dilde dinlenir (ortak 🔊 TR / 🔊 EN çifti)
  const hi=withK(ATM_SAY[t]||ATM_SAY.day,kasif());
  $('hubHero').innerHTML=`<div class="hub-bg" aria-hidden="true">${B?cl42(S.renderSplashBackdropSvg(B.id,'hb')):''}${f3k(t==='night'?'zeminler/yildizli-tepe.webp':'zeminler/meydan.webp','hub-3',1)}</div>${hsHtml()}<div class="hub-twins${hide?' hs-on':''}">${tw.map(x=>A.guideBtn(x,`data-hguide="${x}"`,x===g?'sel':'')).join('')}</div>`;
  {let hh=$('hubHi');if(!hh){$('hubDaily').insertAdjacentHTML('beforebegin','<div id="hubHi"></div>');hh=$('hubHi')}
   hh.innerHTML=`<div class="hub-hi"><span class="hub-hi-t"><b lang="en">${esc(hi[0])}</b><small>${esc(hi[1])}</small></span>${A.bilPair?A.bilPair(hi[0],hi[1]):''}</div>
    <div class="hub-atm" role="group" aria-label="Zaman Kapısı">${ATM.map(([k,ic,tr])=>`<button data-atm="${k}"${k===t?' class="on" aria-current="true"':''} aria-label="${tr}"><span aria-hidden="true">${ic}</span></button>`).join('')}</div>`}/* Zaman Kapısı selamın yanında: ilk ekranda kasaba, sokak ve Günün Macerası kalsın (2026-12-29, Stitch düzeni) */
  let pic='';if(nx.pic){const q=A.byId(nx.pic);if(q)pic=`<span class="hub-day-pic" aria-hidden="true">${A.svgOf(q)}</span>`}
  $('hubDaily').innerHTML=`<button class="hub-day${eve?' eve':''}" data-nx="${esc(nx.act)}"><span class="hub-day-bg" aria-hidden="true">${cl42(H.renderHomeWidgetSvg('home_daily_banner_ribbon','hd'))}${nx3Yol(nx)?f3k(nx3Yol(nx),'nx-3'):''}${umiMeslek(nx)?`<i class="nx-m" lang="en" data-meslek="${umiMeslek(nx)}">${MESLEK_EN[umiMeslek(nx)]}</i>`:''}</span><span class="hub-day-t"><small>${eve?'Akşam':'Günün Macerası'}</small><b>${esc(nx.s[1])}</b></span>${pic}</button>`;
  {const pp=$('hubDaily').querySelector('.hub-day-pic');if(pp){const q=A.byId(nx.pic);try{A.paintWith(pp,A.defaultFill(q))}catch(e){}}}
  const N=p0.hubN||{},wait=`<span class="hub-wait" aria-hidden="true">${A.avHtml(g)}</span>`;
  if(townOn()){{const hp=$('hubPortals'),ht=$('hubTop');if(ht&&hp&&ht.nextElementSibling!==hp)ht.after(hp);const hd=$('hubDaily');if(hd&&hp.nextElementSibling!==hd)hp.after(hd)}
    $('hubPortals').innerHTML=townHtml(H,N,nx,y,eve,wait);$('hubPortals').classList.add('town-on');townArt()}else{$('hubPortals').classList.remove('town-on');
  $('hubPortals').innerHTML=H.HOME_PORTALS_6.map(x=>{const n=N[x.routeHint]||0,on=x.routeHint===nx.r;
    const tr=n?(y?`<span class="hub-trail" aria-hidden="true">${'★'.repeat(Math.min(3,n))}</span>`:`<span class="hub-trail">${n} ${NOUN[x.routeHint]||''}</span>`):'';
    return `<button class="hub-pt${on?' hub-next':''}" data-portal="${x.id}" data-route="${x.routeHint}" style="--ac:${x.accent};--sf:${x.surface}" aria-label="${esc(x.tr)}"><span class="hub-pt-i" aria-hidden="true">${jbClean(H.renderHomePortalSvg(x.id,'p'+x.id))}</span><b>${esc(x.tr)}</b>${y?'':`<small>${esc(x.subtitleTr)}</small>`}${tr}${on?wait:''}</button>`}).join('');}
  $('hubWidgets').innerHTML=`<button class="hub-w" id="hubMood" aria-label="Duygu Pusulası">${jbClean(H.renderHomeWidgetSvg('home_mood_compass_widget','hm'))}<b>Bugün nasılsın?</b></button><button class="hub-w${eve?' hub-glow':''}" id="hubMoon" aria-label="${eve?'Uyku zamanı':'Akşam sakin modu'}">${jbClean(H.renderHomeWidgetSvg('home_bedtime_moon_dock','hn'))}<b>${eve?'Uyku zamanı':'Sakin mod'}</b></button>`;
  try{ustaRender()}catch(e){}try{telsizBtn()}catch(e){}try{hdBtn()}catch(e){}
  renderHub.nx=nx}
RENDER.hub=()=>{renderHub();const g=G(),p=P();
  if(p&&p.fsOn===1&&(p.done||[]).length){p.fsOn=2;A.save();setTimeout(()=>{if(A.scr==='hub')sayG(FS_DONE)},500);return}
  if(p&&p.fsOn===1&&renderHub.fs!==p&&!hsActive()){renderHub.fs=p;renderHub.said=dk();setTimeout(()=>{if(A.scr==='hub')sayG(FS_GO)},500);return} // saklambaç açıksa önce onun sorusu
  if(renderHub.said!==dk()){renderHub.said=dk();setTimeout(()=>{if(A.scr!=='hub')return;if(hsActive())sayG(HS_WHERE[HS.o]);else sayG(HELLO_PLAY[g])},500)}};
// akşam akışı: bugünün kelimeleri → rehberi uyut → dostlara iyi geceler → (ebeveyn) Akşam Sofrası Kartı; hepsi kapanış ekranında (#stop)
function bedFlow(){SFX.tap();if(fenerOk())return fenerStart();A.show('stop')}
function doAct(a){if(!a)return;if(a==='bed')return bedFlow();if(a.startsWith('pic:')){SFX.tap();return A.openPic(a.slice(4))}if(a.startsWith('world:')){SFX.tap();return A.openWorld(a.slice(6))}
  if(a.startsWith('go:')){SFX.tap();return A.show(PORTAL_GO[a.slice(3)]||'journey')}}
$('hub')&&$('hub').addEventListener('click',e=>{const t=e.target;
  {const hb=t.closest('[data-hs]');if(hb){hsTap(hb.dataset.hs);return}}
  {const pb=t.closest('[data-portal]');if(pb){const H=HH42(),x=H.HOME_PORTALS_6.find(q=>q.id===pb.dataset.portal);A.wdCue(H.playPortalTapCue,x.noteFreq);A.wdAnim(pb,'joy_bounce',600);
    if(x.routeHint==='bedtime'&&isEve()){setTimeout(bedFlow,250);return}try{guide(x.en,x.tr)}catch(q){}setTimeout(()=>A.show(PORTAL_GO[x.routeHint]||'journey'),250);return}}
  {const db=t.closest('[data-nx]');if(db){doAct(db.dataset.nx);return}}
  {const gb=t.closest('[data-hguide]');if(gb){const g=gb.dataset.hguide,pf=A.prof();SFX.pop();
    if(pf&&g===G()&&!hsActive()){hsStart(true);renderHub();sayG(L('Let us play hide and seek!','Haydi saklambaç oynayalım!'));setTimeout(()=>{if(hsActive())sayG(HS_WHERE[HS.o])},1800);return}
    if(pf&&pf.m!==g&&A.MSC(g)){pf.m=g;if(!pf.av||A.GUIDE_M[pf.av]||A.MSC(pf.av))pf.av=g;A.S.set('profiles',A.profiles);if(HS)HS.o=other(g)}
    renderHub();const b2=$('hub').querySelector(`[data-hguide="${g}"]`);A.wdAnim(b2,'joy_bounce',900);sayG(HELLO_ME[g]||HELLO_ME.umi);return}}
  {const ab=t.closest('[data-atm]');if(ab){SFX.tap();const k=ab.dataset.atm;P().atm={d:dk(),t:k};A.save();renderHub();sayG(ATM_SAY[k]);
    const nx=renderHub.nx;if(nx&&(k==='morning'||k==='night'))setTimeout(()=>{if(A.scr==='hub')sayG(nx.s)},1600);return}}
  if(t.closest('#hubPar')){SFX.tap();A.openGate('parent');return}
  if(t.closest('#hubMe')){SFX.tap();A.show((A.profiles||[]).length>1?'who':'album');return}
  if(t.closest('#hubMood')){SFX.tap();A.show('feel');return}
  if(t.closest('#hubMoon')){if(isEve()&&P().ritD!==dk())return bedFlow();SFX.tap();A.show('calm');return}});

// kapanış ekranı: akşam akışında ebeveyne Akşam Sofrası Kartı; süre dolmadıysa ana ekrana dönüş
A.hooks.show.push(id=>{if(id!=='stop')return;const tl=document.querySelector('#stop .st-par');if(!tl)return;
  if(!$('stopSofra'))tl.insertAdjacentHTML('beforeend','<button class="btn sm" id="stopSofra" aria-label="Akşam Sofrası Kartı (ebeveyn)">🍽️ Sofra kartı</button>');
  if(!$('stopHome'))tl.insertAdjacentHTML('afterbegin',`<button class="btn sm st-home" id="stopHome" aria-label="Ana ekran">${A.qBtn('🏠','Ana ekran')}</button>`);
  $('stopHome').hidden=!!A.overLimit()});
document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('#stopSofra')){SFX.tap();A.openGate(()=>{A.show('parent');setTimeout(()=>{const s=$('pSof');if(s)try{s.scrollIntoView({block:'center'})}catch(q){}},350)},'Akşam Sofrası Kartı ebeveynler içindir.');return}
  if(t.closest('#stopHome')){if(A.overLimit())return;SFX.tap();A.show(A.homeScr())}});

// ---- Ebeveyn ayarı: açılış ekranı (Ana ekran / Kasaba haritası) ----
{const ag=$('pAge'),c=ag&&ag.closest('.card');if(c&&!$('pHome0')){c.insertAdjacentHTML('afterend','<div class="card" id="pHome0c"><h3>Açılış ekranı</h3><div class="seg" id="pHome0"><button data-h0="hub">Ana ekran</button><button data-h0="map">Kasaba haritası</button></div><p class="small">Uygulama açılınca ve Keşfet\'e dokununca hangi ekran gelsin? Haritaya alışmış çocuklar için eski düzen.</p></div>');
  const sync=()=>{const p=P(),v=p&&p.home0==='map'?'map':'hub';$('pHome0').querySelectorAll('[data-h0]').forEach(b=>{b.classList.toggle('on',b.dataset.h0===v);b.setAttribute('aria-pressed',b.dataset.h0===v)})};
  $('pHome0').addEventListener('click',e=>{const b=e.target.closest('[data-h0]'),p=P();if(!b||!p)return;SFX.tap();p.home0=b.dataset.h0==='map'?'map':'';A.save();sync()});
  A.hooks.show.push(id=>{if(id==='settings')sync()})}}

// ---- Sprint 6 · Usta Görevleri (5–7 yaş): dünyaları bağlayan çok adımlı görev; süre yok, yarım kalırsa ertesi gün devam; bitince Sanat Duvarı'na usta damgası ----
const USTA=[
  {id:'race',ic:'🏎️',t:'Yarış Ustası',steps:[{ev:'wash',ic:'🧽',tr:'Garajda bir araba yıka',go:'garage'},{ev:'track',ic:'🏁',tr:'Pistte yarışı bitir',go:'garage'},{ev:'story',ic:'📖',tr:'Bir masal dinle',go:'tales'}]},
  {id:'fashion',ic:'👗',t:'Moda Ustası',steps:[{ev:'art:tailor',ic:'🧵',tr:'Terzide bir kıyafet tasarla',go:'tailor'},{ev:'art',ic:'🖍️',tr:'Bir resim boya',go:'home'},{ev:'terra',ic:'🌿',tr:'Teraryumu ziyaret et',go:'terra'}]},
  {id:'painter',ic:'🎨',t:'Ressam Ustası',steps:[{ev:'art',ic:'🖍️',tr:'Bir resim boya',go:'home'},{ev:'terra',ic:'🌿',tr:'Resmini teraryumda gör',go:'terra'},{ev:'story',ic:'📖',tr:'Bir masal dinle',go:'tales'}]},
  // Sprint 12: iki yeni ustalık (olaylar: song / actsong app.js şarkı çalınca, world:band dunyalar.js, art:story Masalını Yap kaydı, album Sanat Duvarı açılınca)
  {id:'music',ic:'🎵',t:'Müzik Ustası',steps:[{ev:'song',ic:'🎵',tr:'Bir şarkı söyle',go:'listen'},{ev:'actsong',ic:'🦘',tr:'Hareketli bir şarkıda dans et',go:'listen'},{ev:'world:band',ic:'🥁',tr:'Orman Müzik Grubunda çal',go:'games'}]},
  {id:'teller',ic:'📚',t:'Masal Ustası',steps:[{ev:'story',ic:'📖',tr:'Bir masal dinle',go:'tales'},{ev:'art:story',ic:'✍️',tr:'Kendi masalını yap',go:'atelier'},{ev:'album',ic:'🖼️',tr:'Masalını Sanat Duvarında gör',go:'album'}]}];
const ustaOn=()=>{const p=P();return !!(p&&!A.young())};
function ustaCur(){const p=P();if(!p)return null;const done=p.ustaDone||[];if(!p.usta||done.includes(p.usta.id)){const nx=USTA.find(u=>!done.includes(u.id))||USTA[(done.length)%USTA.length];p.usta={id:nx.id,i:0,d:dk()}}
  return {q:USTA.find(u=>u.id===p.usta.id),i:p.usta.i}}
function ustaEv(n){if(!ustaOn())return;const c=ustaCur();if(!c||!c.q)return;const st=c.q.steps[c.i];if(!st)return;
  if(!(n===st.ev||(st.ev==='art'&&n.startsWith('art'))))return;const p=P();p.usta.i++;
  if(p.usta.i>=c.q.steps.length){p.ustaDone=(p.ustaDone||[]).concat(c.q.id).slice(-30);p.ustaStamp=(p.ustaStamp||[]).concat({id:c.q.id,d:dk()}).slice(-30);A.save();try{A.stkGet('golden_star')}catch(e){}
    setTimeout(()=>sayG(L('You are a master now!','Artık bir ustasın!')),900)}
  else{A.save();setTimeout(()=>sayG(L('Great! Next step!','Harika! Sıradaki adım!')),900)}}
A.hooks.ev.push(ustaEv);A.hooks.show.push(id=>{if(id==='terra')ustaEv('terra');if(id==='album')ustaEv('album')});
// ebeveyn paneli "Bu hafta öne çıkanlar": son 7 günde tamamlanan ustalıklar
A.hooks.show.push(id=>{if(id!=='parent')return;setTimeout(()=>{const h=document.querySelector('#parent .hl-m');const p=P();if(!h||!p||h.querySelector('.hl-usta'))return;
  const lim=new Set([0,1,2,3,4,5,6].map(dOff)),L2=(p.ustaStamp||[]).filter(x=>lim.has(x.d)).map(x=>(USTA.find(u=>u.id===x.id)||{}).t).filter(Boolean);
  if(L2.length)h.insertAdjacentHTML('beforeend',`<p class="hl-usta small"><b>Bu hafta tamamlanan görevler:</b> ${L2.map(esc).join(', ')}</p>`)},120)});
function ustaRender(){let el=$('hubUsta');if(!ustaOn()){if(el)el.remove();return}if(!el){$('hubDaily').insertAdjacentHTML('afterend','<div id="hubUsta" class="hub-usta"></div>');el=$('hubUsta')}
  const c=ustaCur(),q=c.q,st=q.steps[c.i]||q.steps[q.steps.length-1];
  el.innerHTML=`<button class="usta-c" data-usta="${esc(st.go)}" aria-label="Usta görevi: ${esc(q.t)}. Sıradaki: ${esc(st.tr)}"><span class="usta-ic" aria-hidden="true">${q.ic}</span><span class="usta-t"><small>Usta görevi · ${esc(q.t)}</small><b>${esc(st.tr)}</b></span><span class="usta-st" aria-hidden="true">${q.steps.map((x,i)=>`<i class="${i<c.i?'ok':i===c.i?'now':''}">${i<c.i?'✓':x.ic}</i>`).join('')}</span></button>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-usta]');if(!b)return;SFX.tap();const g=b.dataset.usta;if(g==='garage')A.openGarage();else if(g==='tailor')A.openTailor();else A.show(g)});
// ---- Sprint 8 · Hazinem: bütün ödüller tek yerde (Sanat Duvarı'nın "Hazinem" sekmesi): yıldızlar, iyilik ağacı, sandıklar, saklambaç, usta damgaları;
// çıkartma panosu hemen altında. 3–4 yaşta rakam yok (simge tekrarı, en çok 8); 5–7 yaşta simge + sayı. "Kaç tane kaldı" sayacı yok.
function hzRow(ic,tr,en,n){const y=A.young();if(!n)return '';const v=y?`<span class="hz-ics" aria-hidden="true">${ic.repeat(Math.min(8,n))}</span>`:`<span class="hz-ics" aria-hidden="true">${ic}</span><b class="hz-n">${n}</b>`;
  return `<div class="hz-r" role="listitem" aria-label="${esc(tr)}: ${n}"><span class="hz-t">${esc(tr)}<small lang="en">${esc(en)}</small></span>${v}</div>`}
function hazineRender(){const box=$('album'),wrap=$('stkWrap'),p=P();if(!box||!wrap||!p)return;let h=$('hazine');
  if(!h){wrap.insertAdjacentHTML('beforebegin','<section class="hazine" id="hazine" aria-label="Hazinem"></section>');h=$('hazine')}
  const st=(p.albTop||'art')==='st';h.hidden=!st;
  const AG=window.Agac,VT=p.vt||[],c=k=>{try{return AG?AG.count(VT,k):0}catch(e){return 0}};
  const rows=[hzRow('⭐','Yıldızlarım','My stars',p.stars||0),hzRow('🍃','İyilik yaprakları','Kindness leaves',c('leaf')),hzRow('🍎','İyilik meyveleri','Kindness fruits',c('fruit')),
    hzRow('🌸','Sakinlik çiçekleri','Calm flowers',c('flower')),hzRow('🐦','Ağaçtaki kuşlar','Birds',c('bird')),hzRow('🎁','Açtığım sandıklar','Chests',A.chestN()),hzRow('🙈','Saklambaçta bulduklarım','Hide and seek',p.hsFound||0)].join('');
  const L2=p.ustaStamp||[];
  h.innerHTML=`<h3 class="hz-h"><span aria-hidden="true">💎</span> Hazinem <small lang="en">My treasures</small></h3>
    ${rows?`<div class="hz-l" role="list">${rows}</div>`:`<p class="small hz-empty">Oynadıkça hazinen burada büyür.</p>`}
    ${L2.length?`<div id="ustaRow" class="usta-row" aria-label="Usta damgaları">${L2.slice(-8).map(x=>{const q=USTA.find(u=>u.id===x.id)||{ic:'🏅',t:'Usta'};return `<span class="usta-dm"><span aria-hidden="true">${q.ic}</span>${esc(q.t)}</span>`}).join('')}</div>`:''}`;try{hdSec(h)}catch(e){}}
A.hooks.show.push(id=>{if(id==='album')hazineRender()});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#albTop [data-at]'))setTimeout(()=>{try{hazineRender()}catch(x){}},0)});
// sekme adı: Çıkartmalarım → Hazinem (çıkartma panosu Hazinem'in içinde)
{const b=document.querySelector('#albTop [data-at="st"]');if(b){b.setAttribute('aria-label','Hazinem');const sp=b.querySelector('span');if(sp)sp.textContent='Hazinem';const ic=b.querySelector('i');if(ic)ic.textContent='💎'}}

// ---- Sprint 6 · Ebeveyn panelinde uyarlanır zorluk özeti (çocuğa gösterilmez) ----
A.hooks.show.push(id=>{if(id!=='settings')return;const g=$('pGames'),p=P();if(!g||!p||!window.Bakim)return;let z=$('pZor');if(!z){g.insertAdjacentHTML('afterend','<p class="small" id="pZor"></p>');z=$('pZor')}
  const y=A.young(),d=lv=>lv<0?' (kolaylaştırıldı)':lv>0?' (zorlaştırıldı)':'';
  z.textContent=`Uyarlanır zorluk: Kuaför ${Bakim.secenek(y,A.zorLv('hair'),4)} seçenek${d(A.zorLv('hair'))} · Garaj ${Bakim.secenek(y,A.zorLv('garage'),4)} seçenek${d(A.zorLv('garage'))} · Pist ${Math.max(2,Math.min(4,(y?2:3)+A.zorLv('track')))} seçenek${d(A.zorLv('track'))}. Çocuğa seviye ya da puan gösterilmez.`});

// ---- Sprint 6 · Fener Avı: akşam akışının başında kısa, sakin bir arama (3 şey, yer bildiren kelimeler: next to / on / in front of) ----
const FN_ITEMS=[{k:'moon',pic:'moon',x:80,y:16,ask:L('Find the moon!','Ayı bul!'),got:L('There is the moon!','İşte ay!')},
  {k:'cat',pic:'cat',x:63,y:70,w:['next to','yanında'],ask:L('Where is the cat? It is next to the house!','Kedi nerede? Evin yanında!'),got:L('Yes! The cat is next to the house!','Evet! Kedi evin yanında!')},
  {k:'owl',pic:'owl',x:20,y:33,w:['on','üstünde'],ask:L('Where is the owl? It is on the tree!','Baykuş nerede? Ağacın üstünde!'),got:L('Yes! The owl is on the tree!','Evet! Baykuş ağacın üstünde!')},
  {k:'dog',pic:'dog',x:44,y:82,w:['in front of','önünde'],ask:L('Where is the dog? It is in front of the door!','Köpek nerede? Kapının önünde!'),got:L('Yes! The dog is in front of the door!','Evet! Köpek kapının önünde!')}];
const FN_SCENE='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="100" fill="#1c2257"/><path d="M0 74 Q30 66 60 72 T100 70 V100 H0Z" fill="#2f5d3a"/>'+
  '<rect x="16" y="40" width="5" height="36" fill="#6b4a2e"/><circle cx="18" cy="34" r="13" fill="#2f7a44"/><circle cx="11" cy="42" r="8" fill="#2f7a44"/><circle cx="26" cy="42" r="8" fill="#2f7a44"/>'+
  '<path d="M34 54 L48 42 L62 54 Z" fill="#a8483c"/><rect x="36" y="54" width="24" height="22" fill="#e8c48a"/><rect x="45" y="62" width="7" height="14" fill="#7a5236"/><rect x="38" y="57" width="5" height="5" fill="#ffd36b"/><rect x="54" y="57" width="5" height="5" fill="#ffd36b"/></svg>';
let FN=null;
const fenerOk=()=>{const p=P();return !!(p&&p.fenerD!==dk()&&p.ritD!==dk()&&!A.overLimit())};
function fenerStart(){const p=P(),order=['moon',...['cat','owl','dog'].sort(()=>Math.random()-.5).slice(0,2)];FN={order,i:0,y:A.young()};
  let o=$('fener');if(!o){document.body.insertAdjacentHTML('beforeend','<div id="fener" class="fener" role="dialog" aria-modal="true" aria-label="Fener Avı"></div>');o=$('fener')}
  o.innerHTML=`<div class="fn-scene">${FN_SCENE}${FN_ITEMS.map(it=>{const q=A.byId(it.pic);return `<button class="fn-it" data-fn="${it.k}" style="left:${it.x}%;top:${it.y}%" aria-label="${esc(q?q.tr:it.k)}"><span aria-hidden="true">${q?A.svgOf(q):''}</span></button>`}).join('')}<div class="fn-dark" aria-hidden="true"></div></div>
    <button class="btn fn-skip" id="fnSkip" aria-label="Uyumaya geç">${A.qBtn('🌙','Uyumaya geç')}</button>`;
  o.querySelectorAll('.fn-it').forEach(b=>{const q=A.byId(FN_ITEMS.find(x=>x.k===b.dataset.fn).pic);try{A.paintWith(b,A.defaultFill(q))}catch(e){}});
  o.classList.add('on');o.style.setProperty('--r',(FN.y?130:95)+'px');fnLight(o.clientWidth/2,o.clientHeight*.55);
  sayG(L('It is dark. Let us use the torch!','Hava karardı. Feneri yakalım!'));setTimeout(fnAsk,2200)}
function fnLight(x,y){const o=$('fener');if(!o)return;const r=o.querySelector('.fn-scene').getBoundingClientRect();o.style.setProperty('--x',(x-r.left)+'px');o.style.setProperty('--y',(y-r.top)+'px')}
function fnAsk(){if(!FN)return;const it=FN_ITEMS.find(x=>x.k===FN.order[FN.i]);if(!it)return;sayG(it.ask);clearTimeout(FN.ht);
  // ipucu: bir süre bulunamazsa aranan şey hafifçe parlar (süre gösterilmez, baskı yok)
  FN.ht=setTimeout(()=>{const b=document.querySelector(`#fener [data-fn="${it.k}"]`);if(b)b.classList.add('fn-hint')},FN.y?9000:14000)}
function fenerEnd(){const p=P();if(FN)clearTimeout(FN.ht);FN=null;if(p){p.fenerD=dk();A.save()}const o=$('fener');if(o){o.classList.remove('on');o.innerHTML=''}A.show('stop')}
document.addEventListener('pointermove',e=>{if(FN&&e.target.closest&&e.target.closest('#fener'))fnLight(e.clientX,e.clientY)});
document.addEventListener('pointerdown',e=>{if(FN&&e.target.closest&&e.target.closest('#fener'))fnLight(e.clientX,e.clientY)});
document.addEventListener('click',e=>{if(!FN||!e.target.closest)return;if(e.target.closest('#fnSkip')){SFX.tap();return fenerEnd()}
  const b=e.target.closest('[data-fn]');if(!b)return;const it=FN_ITEMS.find(x=>x.k===b.dataset.fn),want=FN.order[FN.i];
  if(it.k!==want){SFX.tap();const q=A.byId(it.pic);try{A.say(q?'This is the '+q.en+'.':'')}catch(x){}return}
  b.classList.remove('fn-hint');b.classList.add('fn-found');SFX.pop();sayG(it.got);if(it.w)try{A.heard(it.w[0],it.w[1],'fener')}catch(x){}try{A.heard(it.pic,null,'fener')}catch(x){}
  FN.i++;clearTimeout(FN.ht);if(FN.i>=FN.order.length){setTimeout(()=>{sayG(L('Good job! Now it is time to sleep.','Aferin! Şimdi uyku zamanı.'));setTimeout(()=>{if(FN)fenerEnd()},2600)},1400)}else setTimeout(fnAsk,1900)});

// ---- Sprint 6 · Aile Kartpostalı (ebeveyn panelinde): günün resmi + bugünün kelimesi + rehber; telefonun kendi paylaşımıyla, sunucuya bir şey gitmez ----
A.hooks.show.push(id=>{if(id!=='parent')return;const pb=$('parent');if(!pb||$('pPost'))return;const at=pb.querySelector('.pd41')||pb.querySelector('.hdr');if(!at)return;
  at.insertAdjacentHTML('afterend','<div class="card" id="pPost"><h3>Aile Kartpostalı</h3><p class="small">Çocuğunuzun son resmi, bugünün İngilizce kelimesi ve rehberi tek kartta. Büyükanneye gönderin, sorsun: "Bu ne?" Paylaşım telefonunuzun kendi menüsüyle yapılır; uygulama hiçbir şeyi sunucuya göndermez.</p><div class="tools" style="justify-content:flex-start"><button class="btn sm" id="pPostGo">🖼️ Kartpostal hazırla</button></div><div id="pPostOut"></div></div>')});
const svgImg=sv=>new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sv)});
const rawImg=u=>new Promise(r=>{if(!u)return r(null);const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=u});
async function postMake(){const p=A.prof()||{},W=900,H=1125,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.fillStyle='#FFF4E6';x.fillRect(0,0,W,H);x.fillStyle='#FFD36B';x.fillRect(0,0,W,16);x.fillRect(0,H-16,W,16);
  x.fillStyle='#1d2a6b';x.font='bold 40px sans-serif';x.textAlign='center';x.fillText((p.name?p.name+' · ':'')+'Boya · Duy · Söyle',W/2,72);
  const art=await A.lastArt();const ai=art&&await rawImg(art.img);x.fillStyle='#fff';x.fillRect(80,110,740,560);
  if(ai){const k=Math.min(720/ai.width,540/ai.height),w=ai.width*k,h=ai.height*k;x.drawImage(ai,450-w/2,390-h/2,w,h)}else{x.fillStyle='#8a8f9e';x.font='32px sans-serif';x.fillText('Henüz resim yok',W/2,400)}
  const w0=(A.todayWords()||[])[0]||null;
  if(w0){const sv=A.svgOf(w0).replace(/<svg\b/,'<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"');const d=document.createElement('div');d.innerHTML=sv;try{A.paintWith(d,A.defaultFill(w0))}catch(e){}
    const wi=await svgImg(d.innerHTML);if(wi)x.drawImage(wi,90,720,220,220);x.textAlign='left';x.fillStyle='#1d2a6b';x.font='bold 64px sans-serif';x.fillText(w0.en,340,810);x.font='36px sans-serif';x.fillStyle='#5b3a00';x.fillText('Bugünün kelimesi · '+w0.tr,340,870)}
  try{const gs=window.guideSvg300&&window.guideSvg300(A.guideId());if(gs){const gi=await svgImg(gs.replace(/<svg\b/,'<svg xmlns="http://www.w3.org/2000/svg"'));if(gi)x.drawImage(gi,650,880,210,210)}}catch(e){}
  x.textAlign='left';x.fillStyle='#1d2a6b';x.font='bold 36px sans-serif';x.fillText(`${A.guideName()}: "Hello!"`,90,1050);
  return c}
document.addEventListener('click',async e=>{if(!e.target.closest)return;
  if(e.target.closest('#pPostGo')){SFX.tap();const out=$('pPostOut');out.innerHTML='<p class="small">Hazırlanıyor…</p>';const c=await postMake();const url=c.toDataURL('image/jpeg',.86);
    out.innerHTML=`<img class="post-prev" alt="Aile kartpostalı önizleme" src="${url}"><div class="tools" style="justify-content:flex-start"><button class="btn sm" id="pPostShare">Paylaş</button><a class="btn sm" id="pPostDl" download="kartpostal.jpg" href="${url}">İndir</a></div>`;return}
  if(e.target.closest('#pPostShare')){SFX.tap();const im=document.querySelector('#pPostOut .post-prev');if(!im)return;try{const bl=await (await fetch(im.src)).blob(),f=new File([bl],'kartpostal.jpg',{type:'image/jpeg'});
      if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Aile Kartpostalı'});return}}catch(x){if(x&&x.name==='AbortError')return}
    $('pPostDl').click()}});

// ---- Sprint 8 · Ebeveyn ayarları katlanır: her bölüm başlığa dokununca açılır; en sık kullanılanlar (Çocuk, Ekran süresi) açık başlar ----
{const st=$('settings');if(st&&!st.querySelector('.sg-body')){const OPEN=['sg-child','sg-time'];const hs=[...st.querySelectorAll('h2.sg-h')];
  hs.forEach(h=>{const body=document.createElement('div');body.className='sg-body';body.id=h.id+'-b';let n=h.nextElementSibling;
    while(n&&!(n.matches&&n.matches('h2.sg-h'))){const nx=n.nextElementSibling;body.appendChild(n);n=nx}h.after(body);
    const open=OPEN.includes(h.id);if(!open)body.classList.add('kapali');h.classList.add('sg-tg');h.setAttribute('role','button');h.setAttribute('tabindex','0');
    h.setAttribute('aria-controls',body.id);h.setAttribute('aria-expanded',String(open))});
  const tog=(h,v)=>{const b=$(h.id+'-b');if(!b)return;const open=v==null?b.classList.contains('kapali'):v;b.classList.toggle('kapali',!open);h.setAttribute('aria-expanded',String(open))};
  st.addEventListener('click',e=>{const h=e.target.closest&&e.target.closest('h2.sg-tg');if(h){SFX.tap();tog(h);return}
    const c=e.target.closest&&e.target.closest('[data-sg]');if(c){const h2=$('sg-'+c.dataset.sg);if(h2)tog(h2,true)}},true);
  st.addEventListener('keydown',e=>{const h=e.target.closest&&e.target.closest('h2.sg-tg');if(h&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tog(h)}});
  window.BDS_AYAR={ac:id=>{const h=$(id);if(h)tog(h,true)}}}}

// ---- Sprint 8 · İkizlerin Haftalık Mektubu: pazar günü (ya da pazartesi, mektup okunmadıysa) geçen haftanın resimli, sesli özeti ----
// Yalnız geçen hafta (bugün hariç son 7 gün) etkinlik varsa çıkar; haftada bir kez. Rakam yalnız 5–7 yaşta; kelimeler İngilizce söylenir.
const dOff=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function weekKey(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function mektupData(){const p=P();if(!p)return null;const words=[],seen=new Set();let col=0,act=0;
  for(let i=1;i<=7;i++){const d=(p.days||{})[dOff(i)];if(!d)continue;const w=[...(d.words||[]),...(d.pics||[])];if(A.SAYAC?A.SAYAC.oynadi(d):(w.length||d.col))act++;
    for(const id of w)if(!seen.has(id)&&A.byId(id)){seen.add(id);words.push(id)}}
  col=A.SAYAC?A.SAYAC.resimHafta(1):col;
  return act?{words:words.slice(0,4),col,act,found:p.hsFound||0,usta:(p.ustaStamp||[]).length}:null}
function mektupHtml(M,forParent){const y=A.young()&&!forParent,g=A.guideName();
  const n=(ic,k,tr)=>k?`<li><span aria-hidden="true">${y?ic.repeat(Math.min(6,k)):ic}</span>${y?'':`<b>${k}</b> ${esc(tr)}`}</li>`:'';
  return `<div class="mk-paper"><p class="mk-from">${esc(g)} ve ${esc(g==='Umi'?'Babi':'Umi')}'den</p><h2>Sevgili dostum!</h2>
    <ul class="mk-l">${n('🖍️',M.col,'resim boyadın')}${n('📅',M.act,'gün oynadın')}${n('🙈',M.found,'kez saklambaçta buldun')}${n('🏅',M.usta,'usta damgası')}</ul>
    ${M.words.length?`<div class="mk-w">${M.words.map(id=>{const q=A.byId(id);return `<button class="mk-wi" data-mkw="${esc(id)}" aria-label="${esc(q.en)}"><span aria-hidden="true">${A.svgOf(q)}</span><b lang="en">${esc(q.en)}</b></button>`}).join('')}</div>`:''}
    <p class="mk-end">Haftaya görüşürüz! <span lang="en">See you next week!</span></p></div>`}
function mektupPaint(root){root.querySelectorAll('[data-mkw]').forEach(b=>{const q=A.byId(b.dataset.mkw);try{A.paintWith(b,A.defaultFill(q))}catch(e){}})}
function mektupShow(force){const p=P(),M=mektupData();if(!p||!M)return false;const day=new Date().getDay(),wk=weekKey();
  if(!force&&(p.mektupW===wk||!(day===0||day===1)))return false;p.mektupW=wk;A.save();
  let o=$('mektup');if(!o){document.body.insertAdjacentHTML('beforeend','<div id="mektup" class="mektup" role="dialog" aria-modal="true" aria-label="Haftalık mektup"></div>');o=$('mektup')}
  o.innerHTML=mektupHtml(M,false)+`<button class="btn big mk-ok" id="mkOk" aria-label="Kapat">${A.qBtn('💌','Teşekkürler!')}</button>`;mektupPaint(o);o.classList.add('on');SFX.pop();
  sayG(L('Dear friend! Here is your week!','Sevgili dostum! İşte senin haftan!'));
  if(M.words.length)setTimeout(()=>{if(!o.classList.contains('on'))return;sayG(L('These are your words this week.','Bu hafta öğrendiğin kelimeler bunlar.'));
    M.words.forEach((id,i)=>setTimeout(()=>{if(o.classList.contains('on')){const q=A.byId(id);if(q)A.say(q.en)}},2600+i*1500))},2600);
  setTimeout(()=>{if(o.classList.contains('on'))sayG(L('See you next week!','Haftaya görüşürüz!'))},6000+M.words.length*1500);return true}
A.hooks.show.push(id=>{if(id==='hub')setTimeout(()=>{if(A.scr==='hub'&&!document.querySelector('.modal.on,#fener.on,#ruya.on'))try{mektupShow(false)}catch(e){}},1200)});
// ---- Sprint 9 · Umi'nin Rüyası: dün akşam uyku ritüeli yapıldıysa bugünün ilk ana ekranında rehber rüyasını anlatır: dünkü resim + dünkü kelimeler ----
function ruyaData(){const p=P();if(!p||p.ritD!==dOff(1)||p.ruyaD===dk())return null;const d=(p.days||{})[dOff(1)]||{},ids=[...new Set([...(d.words||[]),...(d.pics||[])])].filter(id=>A.byId(id)).slice(0,3);
  return {ids}}
async function ruyaShow(){const R=ruyaData();if(!R)return false;const p=P();p.ruyaD=dk();A.save();let art=null;try{art=await A.lastArt()}catch(e){}
  let o=$('ruya');if(!o){document.body.insertAdjacentHTML('beforeend','<div id="ruya" class="ruya" role="dialog" aria-modal="true" aria-label="Rehberin rüyası"></div>');o=$('ruya')}
  const g=A.guideId();o.innerHTML=`<div class="ry-sky"><div class="ry-k ry-k1"><span class="ry-g" aria-hidden="true">${A.avHtml(g)}</span><span class="ry-z" aria-hidden="true">💤</span></div>
    ${art&&art.img?`<div class="ry-k ry-k2"><img src="${art.img}" alt="Dünkü resmin"></div>`:''}
    ${R.ids.length?`<div class="ry-k ry-k3">${R.ids.map(id=>{const q=A.byId(id);return `<button class="ry-w" data-mkw="${esc(id)}" aria-label="${esc(q.en)}"><span aria-hidden="true">${A.svgOf(q)}</span><b lang="en">${esc(q.en)}</b></button>`}).join('')}</div>`:''}</div>
    <button class="btn big mk-ok" id="ryOk" aria-label="Günaydın">${A.qBtn('☀️','Günaydın!')}</button>`;
  mektupPaint(o);o.classList.add('on');sayG(L('I dreamed about you last night!','Dün gece rüyamda seni gördüm!'));
  setTimeout(()=>{if(!o.classList.contains('on'))return;sayG(L('In my dream, there were these things.','Rüyamda bunlar vardı.'));R.ids.forEach((id,i)=>setTimeout(()=>{if(o.classList.contains('on')){const q=A.byId(id);if(q)A.say(q.en)}},2400+i*1400))},2600);
  setTimeout(()=>{if(o.classList.contains('on'))sayG(L('What a lovely dream!','Ne güzel bir rüyaydı!'))},5600+R.ids.length*1400);return true}
A.hooks.show.push(id=>{if(id==='hub')setTimeout(()=>{if(A.scr==='hub'&&!document.querySelector('.modal.on,#fener.on,#mektup.on'))try{ruyaShow()}catch(e){}},700)});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#ryOk')){SFX.tap();const o=$('ruya');if(o){o.classList.remove('on');o.innerHTML=''}}});
// ---- Sprint 9 · Aile Telsizi: ebeveynin bıraktığı sesli mesaj ana ekranda zarf olarak bekler; dokununca çalar ----
function telsizBtn(){const p=P(),hero=$('hubHero');if(!hero)return;let b=$('telZarf');const has=!!(p&&p.telsiz&&!p.telsiz.heard);
  if(!has){if(b)b.remove();return}if(!b){hero.insertAdjacentHTML('beforeend',`<button class="tel-zarf" id="telZarf" aria-label="Aile mesajı"><span aria-hidden="true">💌</span></button>`)}}
A.hooks.show.push(id=>{if(id!=='hub')return;setTimeout(()=>{try{telsizBtn();const p=P();if(p&&p.telsiz&&!p.telsiz.heard&&!p.telsiz.said){p.telsiz.said=1;A.save();sayG(L('You have a message!','Sana bir mesaj var!'))}}catch(e){}},400)});
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#telZarf');if(!b)return;SFX.pop();A.wdAnim(b,'joy_bounce',600);
  try{const bl=await A.DB.get('tel|'+(P().telsiz.k||''));if(!bl)return;const u=URL.createObjectURL(bl),a=new Audio(u);a.onended=()=>{URL.revokeObjectURL(u);const p=P();if(p&&p.telsiz){p.telsiz.heard=Date.now();A.save()}telsizBtn()};a.play().catch(()=>{})}catch(x){}});
document.addEventListener('click',e=>{if(!e.target.closest)return;if(e.target.closest('#mkOk')){SFX.tap();const o=$('mektup');if(o){o.classList.remove('on');o.innerHTML=''}return}
  const w=e.target.closest('[data-mkw]');if(w){const q=A.byId(w.dataset.mkw);if(q){SFX.tap();A.say(q.en)}}});
// ebeveyn panelinde aynı mektup
A.hooks.show.push(id=>{if(id!=='parent')return;const pb=$('parent'),M=mektupData();let c=$('pMektup');if(!pb)return;if(!M){if(c)c.remove();return}
  if(!c){const at=$('pPost')||pb.querySelector('.pd41');if(!at)return;at.insertAdjacentHTML('afterend','<div class="card" id="pMektup"></div>');c=$('pMektup')}
  c.innerHTML='<h3>Bu haftanın mektubu <small>Umi ve Babi çocuğunuza pazar günü okur</small></h3>'+mektupHtml(M,true);mektupPaint(c)});

// ---- Sprint 9 · Masallar: raf kısayolları (5–7 yaş). Uzun ekranda kaybolmadan doğrudan rafa atlanır; raflar gizlenmez. ----
function rafNav(){const all=$('taAll'),foc=$('taFocus');if(!all||!foc||A.young()){const n=$('taRafs');if(n)n.remove();return}
  // Sprint 17: düzen ölçümü (offsetParent) ve başlık kopyalama kaldırıldı; Masallar açılışında ~100 ms yiyordu
  const hs=[...all.querySelectorAll('h3.tsh')];if(hs.length<3)return;let n=$('taRafs');
  if(!n){foc.insertAdjacentHTML('afterend','<nav class="chips ta-rafs" id="taRafs" aria-label="Raflar"></nav>');n=$('taRafs')}
  const html=hs.map((h,i)=>{h.id=h.id||'taR'+i;const t=[...h.childNodes].filter(x=>!(x.nodeType===1&&x.matches('small,[lang="en"],svg'))).map(x=>x.textContent).join('').replace(/\s+/g,' ').trim();return `<button data-raf="${h.id}">${esc(t.length>26?t.slice(0,24)+'…':t)}</button>`}).join('');if(n.innerHTML!==html)n.innerHTML=html}
A.hooks.show.push(id=>{if(id!=='tales')return;setTimeout(()=>{try{rafNav()}catch(e){}},50)});
{let rt=0;const mo=new MutationObserver(()=>{if(A.scr!=='tales')return;clearTimeout(rt);rt=setTimeout(()=>{try{rafNav()}catch(e){}},120)});['pjShelf','taleList','ptShelf'].forEach(i=>{const e=$(i);if(e)mo.observe(e,{childList:true})})}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-raf]');if(!b)return;const h=$(b.dataset.raf);if(!h)return;SFX.tap();const all=$('taAll');if(all&&all.hidden){const t=$('taFocusT');if(t)t.click()}h.scrollIntoView({behavior:'smooth',block:'start'})});

// ---- alt gezinme çubuğu: Keşfet · Boya · Masallar · Oyunlar · Uyku (başparmak bölgesi, sabit) ----
const NAV=[['hub','🧭','Keşfet'],['home','🖍️','Boya'],['tales','📚','Masallar'],['games','🎮','Oyunlar'],['calm','🌙','Uyku']];
const NAV_ON=['hub','home','tales','games','calm'];
// Sprint 3: 3–4 yaşta alt çubuk yok (tek gezinme: kasaba + 🏠); 5–7 yaşta kalır
function navSync(){const n=$('navBar');if(!n)return;const s=A.scr,on=!!(P()&&HH42()&&NAV_ON.includes(s)&&!A.young());n.hidden=!on;document.body.classList.toggle('has-nav',on);
  n.querySelectorAll('[data-nav]').forEach(b=>{const a=b.dataset.nav===s||(b.dataset.nav==='hub'&&s==='journey');b.classList.toggle('on',a);if(a)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}
/* Sprint 44: Flow 3D ikonlar (kareler/); resim gelmezse emoji kalır (.f3ok) */
const NAV3={hub:'ikon-buyutec',home:'ikon-palet',tales:'ikon-kitap',calm:'ikon-ay'};
const ik3=(ic,k)=>NAV3[k]?`<span class="q-e">${ic}</span><img class="f3k ik3" src="${F3K}kareler/${NAV3[k]}.webp" alt="" decoding="async">`:ic;
{const n=$('navBar');if(n){n.innerHTML=NAV.map(([k,ic,tr])=>`<button data-nav="${k}" aria-label="${tr}">${A.qBtn(ik3(ic,k),tr)}</button>`).join('');
  n.addEventListener('click',e=>{const b=e.target.closest('[data-nav]');if(!b)return;SFX.tap();if(b.dataset.nav===A.scr&&A.scr!=='hub')return;A.show(b.dataset.nav==='hub'?A.homeScr():b.dataset.nav)})}}
A.hooks.show.push(()=>navSync());

// ---------------- Sprint 10 · A) Uyuyan Teraryum: akşam ritüeli yapıldıysa teraryumdaki eserler uyur (💤, ateşböcekleri); ertesi sabah esneyerek uyanır ----------------
const terUyku=()=>{const p=P();return !!(p&&p.ritD===dk())};
const terUyan=()=>{const p=P();return !!(p&&p.ritD===dOff(1)&&p.terWakeD!==dk())};
function terraNight(){const box=$('vTerra');if(!box||A.scr!=='terra')return;const sv=box.querySelector('svg');if(!sv)return;box.classList.remove('ter-uyku','ter-uyan');
  const vb=sv.viewBox&&sv.viewBox.baseVal,W=vb&&vb.width||800,H=vb&&vb.height||500,Ly=sv.querySelector('#terrarium-creatures-layer'),ML=A.mlLoad();
  if(terUyku()){box.classList.add('ter-uyku');
    if(Ly&&!sv.querySelector('.ter-gece'))Ly.insertAdjacentHTML('beforebegin',`<rect class="ter-gece" x="${vb?vb.x:0}" y="${vb?vb.y:0}" width="${W}" height="${H}" fill="#1a1f5e" opacity=".42" pointer-events="none"/>`+
      [0,1,2,3,4,5,6].map(i=>`<circle class="ter-ff" cx="${((vb?vb.x:0)+W*(.08+i*.13)).toFixed(0)}" cy="${((vb?vb.y:0)+H*(.18+(i*37%5)*.11)).toFixed(0)}" r="5" fill="#fff59d" style="animation-delay:${(i*.37).toFixed(2)}s" pointer-events="none"/>`).join(''));
    sv.querySelectorAll('.ter-cr').forEach(g=>{if(g.querySelector('.ter-z'))return;const im=g.querySelector('image');if(!im)return;const x=+im.getAttribute('x')+(+im.getAttribute('width'))*.72,y=+im.getAttribute('y')+(+im.getAttribute('height'))*.22;
      g.insertAdjacentHTML('beforeend',`<text class="ter-z" x="${x.toFixed(0)}" y="${y.toFixed(0)}" font-size="34" aria-hidden="true">💤</text>`)});
    if(ML.length){sayG(L('Shh! Your friends are sleeping.','Şşş! Dostların uyuyor.'));const c=ML[0];setTimeout(()=>{if(A.scr==='terra'&&box.classList.contains('ter-uyku'))A.say('Good night, '+c.wordEn+'!')},2600)}return}
  if(terUyan()&&ML.length){const p=P();p.terWakeD=dk();A.save();box.classList.add('ter-uyan');sayG(L('Good morning, friends! Wake up!','Günaydın dostlar! Uyanın!'));setTimeout(()=>box.classList.remove('ter-uyan'),2600)}}
A.hooks.show.push(id=>{if(id==='terra')setTimeout(()=>{try{terraNight()}catch(e){}},150)});
// uyurken esere dokununca övgü yerine fısıltıyla "iyi geceler" (app.js'in tıklama işleyicisinden önce yakalanır)
document.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('#vTerra.ter-uyku .ter-cr');if(!g)return;e.stopPropagation();e.preventDefault();SFX.tap();
  const c=A.mlLoad().find(x=>x.id===g.dataset.ml);sayG(L('Good night!','İyi geceler!'));if(c)setTimeout(()=>A.say('Good night, '+c.wordEn+'!'),900);
  const im=g.querySelector('image');if(im){im.classList.remove('ter-kip');void im.getBoundingClientRect();im.classList.add('ter-kip')}},true);

// ---------------- Sprint 10 · B) Hediye Çizim: çocuk bir resmini kardeşine (aynı cihazdaki başka profil) ya da ailesine hediye eder; her şey cihazda ----------------
const HD_K='bds_hediye';const hdL=()=>{try{return JSON.parse(localStorage.getItem(HD_K)||'[]')}catch(e){return []}};const hdS=l=>{try{localStorage.setItem(HD_K,JSON.stringify(l.slice(-30)))}catch(e){}};
const hdNew=()=>hdL().filter(g=>g.to===A.pid&&!g.op);
function hdOv(){let o=$('hediye');if(!o){document.body.insertAdjacentHTML('beforeend','<div id="hediye" class="ruya hd-ov" role="dialog" aria-modal="true" aria-label="Hediye"></div>');o=$('hediye')}return o}
function hdClose(){const o=$('hediye');if(o){o.classList.remove('on');o.innerHTML=''}HD=null}
let HD=null;
async function hdStart(){const arts=(A.gnL()||[]).slice(0,6);if(!arts.length)return;HD={arts};const o=hdOv();
  o.innerHTML=`<div class="hd-box"><h3 class="hd-h"><span aria-hidden="true">🎁</span> <span>Hediye et</span></h3><div class="hd-grid">${arts.map((x,i)=>`<button class="hd-art" data-hda="${i}" aria-label="Resim ${i+1}"><img alt=""></button>`).join('')}</div>
    <button class="btn hd-x" id="hdX" aria-label="Vazgeç">${A.qBtn('✖️','Vazgeç')}</button></div>`;o.classList.add('on');
  arts.forEach((x,i)=>A.gnImg(x).then(u=>{const im=o.querySelector(`[data-hda="${i}"] img`);if(im&&u)im.src=u}));sayG(L('Which picture is your gift?','Hangi resmini hediye edeceksin?'))}
function hdWho(i){if(!HD)return;HD.i=i;const o=hdOv(),me=A.pid,sib=(A.profiles||[]).filter(x=>x.id!==me).slice(0,3);
  o.querySelector('.hd-box').innerHTML=`<h3 class="hd-h"><span aria-hidden="true">🎁</span> <span>Kime?</span></h3><div class="hd-grid hd-who">${sib.map(x=>`<button class="hd-to" data-hdt="${esc(x.id)}" aria-label="${esc(x.name||'Kardeşim')}">${A.avHtml(x.av)}<b>${esc(x.name||'Kardeşim')}</b></button>`).join('')}
    <button class="hd-to" data-hdt="aile" aria-label="Ailem"><span class="hd-em" aria-hidden="true">👨‍👩‍👧</span><b>Ailem</b></button></div><button class="btn hd-x" id="hdX" aria-label="Vazgeç">${A.qBtn('✖️','Vazgeç')}</button>`;
  sayG(L('Who is it for?','Kime vereceksin?'))}
async function hdSend(to){if(!HD||HD.i==null)return;const x=HD.arts[HD.i];let img=null;try{img=await A.gnImg(x)}catch(e){}if(!img){hdClose();return}
  const id='hd'+Date.now(),me=(A.profiles||[]).find(p=>p.id===A.pid)||{};try{await A.DB.put('hd|'+id,img)}catch(e){hdClose();return}
  const l=hdL();l.push({id,from:A.pid,fromName:me.name||'',fromAv:me.av||'',to,t:Date.now()});hdS(l);SFX.ok();
  const o=hdOv();o.querySelector('.hd-box').innerHTML=`<div class="hd-done"><span class="hd-big" aria-hidden="true">🎁💖</span><img src="${img}" alt="Hediye ettiğin resim"></div>`;
  sayG(L('You made a gift! That is so kind!','Bir hediye hazırladın! Ne kadar naziksin!'));setTimeout(hdClose,2600)}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
  if(t.closest('#hdGive')){SFX.tap();hdStart();return}if(t.closest('#hdX')){SFX.tap();hdClose();return}
  const a=t.closest('[data-hda]');if(a){SFX.pop();hdWho(+a.dataset.hda);return}const w=t.closest('[data-hdt]');if(w){hdSend(w.dataset.hdt);return}});
// alan çocuk: ana ekranda 🎁 kutu → açınca resim + kimden; "Teşekkürler" ile Hazinem'e geçer
function hdBtn(){const hero=$('hubHero');if(!hero)return;let b=$('hdKutu');const n=hdNew().length;if(!n){if(b)b.remove();return}
  if(!b)hero.insertAdjacentHTML('beforeend',`<button class="tel-zarf hd-kutu" id="hdKutu" aria-label="Hediye"><span aria-hidden="true">🎁</span></button>`)}
A.hooks.show.push(id=>{if(id!=='hub')return;setTimeout(()=>{try{hdBtn();const g=hdNew()[0];if(g&&!g.said){const l=hdL(),x=l.find(z=>z.id===g.id);x.said=1;hdS(l);if(!(P().telsiz&&!P().telsiz.heard))sayG(L('You have a gift!','Sana bir hediye var!'))}}catch(e){}},450)});
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#hdKutu');if(!b)return;const g=hdNew()[0];if(!g)return;SFX.pop();let img=null;try{img=await A.DB.get('hd|'+g.id)}catch(x){}
  const o=hdOv();o.innerHTML=`<div class="hd-box"><div class="hd-from">${g.fromAv?A.avHtml(g.fromAv):''}<b>${esc(g.fromName||'')}</b></div>${img?`<img class="hd-img" src="${img}" alt="Hediye resim">`:''}
    <button class="btn big mk-ok" id="hdOk" data-hdg="${esc(g.id)}" aria-label="Teşekkürler">${A.qBtn('💖','Teşekkürler!')}</button></div>`;o.classList.add('on');sayG(L('You have a gift!','Sana bir hediye var!'))});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#hdOk');if(!b)return;const l=hdL(),x=l.find(z=>z.id===b.dataset.hdg);if(x){x.op=Date.now();hdS(l)}SFX.ok();sayG(L('Thank you!','Teşekkür ederim!'));hdClose();hdBtn()});
// Hazinem: aldığım hediyeler + "Hediye et" düğmesi
function hdSec(h){const got=hdL().filter(g=>g.to===A.pid&&g.op).slice(-6).reverse(),has=(A.gnL()||[]).length>0;if(!got.length&&!has)return;
  h.insertAdjacentHTML('beforeend',`<div class="hd-sec" id="hdSec"><h4><span aria-hidden="true">🎁</span> Hediyeler <small lang="en">Gifts</small></h4>${got.length?`<div class="hd-got">${got.map(g=>`<figure data-hdi="${esc(g.id)}"><img alt="Hediye"><figcaption>${esc(g.fromName||'')}</figcaption></figure>`).join('')}</div>`:''}
    ${has?`<button class="btn hd-give" id="hdGive" aria-label="Bir resmini hediye et">${A.qBtn('🎁','Bir resmini hediye et')}</button>`:''}</div>`);
  got.forEach(g=>A.DB.get('hd|'+g.id).then(u=>{const im=h.querySelector(`[data-hdi="${g.id}"] img`);if(im&&u)im.src=u}).catch(()=>{}))}
// ebeveyn paneli: aileye gelen hediyeler
A.hooks.show.push(id=>{if(id!=='parent')return;const pb=$('parent');if(!pb)return;const gs=hdL().filter(g=>g.to==='aile').slice(-8).reverse();let c=$('pHediye');if(!gs.length){if(c)c.remove();return}
  if(!c){pb.insertAdjacentHTML('beforeend','<div class="card" id="pHediye"></div>');c=$('pHediye')}
  c.innerHTML=`<h3>🎁 Çocuğunuzdan hediye</h3><p class="small">Çocuğunuz bu resimleri size hediye etti. Hediyeler yalnız bu cihazda durur.</p><div class="hd-got">${gs.map(g=>`<figure data-hdi="${esc(g.id)}"><img alt="Hediye resim"><figcaption>${esc(g.fromName||'')} · ${new Date(g.t).toLocaleDateString('tr-TR')}</figcaption></figure>`).join('')}</div>`;
  gs.forEach(g=>A.DB.get('hd|'+g.id).then(u=>{const im=c.querySelector(`[data-hdi="${g.id}"] img`);if(im&&u)im.src=u}).catch(()=>{}));const l=hdL();let ch=0;l.forEach(g=>{if(g.to==='aile'&&!g.op){g.op=Date.now();ch=1}});if(ch)hdS(l)});

// ---- Sprint 3: Kasaba esnafı (Studio S3) — kendi yerinin başında, atölye sahnesi önünde el sallar; dokununca selam verir ----
// görseller gecikmeli: studio-kasaba-2.js (ekran açılınca); yoksa kart hiç görünmez
const ESNAF={tailor:{mini:1,c:'tailor',sc:'tailor',s:L('Hello! I am the tailor rabbit. Let us make something lovely!',"Merhaba! Ben Terzi Tavşan. Haydi güzel bir şey dikelim!")},garage:{mini:1,c:'mechanic',sc:'garage',s:L('Hello! I am the mechanic fox. Let us fix a car!',"Merhaba! Ben Garajcı Tilki. Haydi bir araba tamir edelim!")},tales:{f3:'sahneler/kutuphane-baykus.webp',c:'librarian',sc:'library',s:L('Hello! I am the librarian owl. Shall we read a story?',"Merhaba! Ben Kütüphaneci Baykuş. Bir masal okuyalım mı?")},games:{f3:'sahneler/firin-ayi.webp',c:'baker',sc:'bakery',s:L('Hello! I am the baker bear. Let us play and bake!',"Merhaba! Ben Fırıncı Ayı. Haydi oynayalım, pişirelim!")}};
let esP=null;const esLoad=()=>window.BDS_KASABA2?Promise.resolve():(esP=esP||new Promise((ok,no)=>{const s=document.createElement('script');s.src='studio-kasaba-2.js';s.onload=ok;s.onerror=()=>{esP=null;no()};document.head.appendChild(s)}));
function esnafShow(id){const E=ESNAF[id];if(!E)return;const scr=$(id);if(!scr||scr.querySelector('.esnaf,.esnaf-mini'))return;
  esLoad().then(()=>{const K=window.BDS_KASABA2;if(!K||A.scr!==id||scr.querySelector('.esnaf,.esnaf-mini'))return;const nm=(K.names||{})[E.c]||'';
    const h=scr.querySelector('.hdr');
    // iş ekranlarında (Terzi, Garaj) düzen kaymasın: başlıkta küçük, süs karakter + bir kez selam
    if(E.mini){if(h&&!h.querySelector('.esnaf-mini'))h.insertAdjacentHTML('beforeend',`<span class="esnaf-mini" aria-hidden="true">${K.char[E.c+'_wave']||''}</span>`);
      const p=P();if(p){p.esD=p.esD||{};if(p.esD[id]!==dk()){p.esD[id]=dk();A.save();setTimeout(()=>{if(A.scr===id)sayG(E.s)},700)}}return}
    const html=`<button class="esnaf" data-esnaf="${id}" aria-label="${esc(nm)}: selam ver"><span class="esnaf-bg" aria-hidden="true">${String(K.scene[E.sc]||'').replace(/^<svg /,'<svg preserveAspectRatio="xMidYMid slice" ')}</span>${E.f3?`<span class="esnaf-3" aria-hidden="true">${f3k(E.f3,'')}</span>`:''}<span class="esnaf-c" aria-hidden="true">${K.char[E.c+'_wave']||''}</span><span class="esnaf-t"><b>${esc(nm)}</b><small>${esc(E.s[1])}</small></span></button>`;
    if(h)h.insertAdjacentHTML('afterend',html);else scr.insertAdjacentHTML('afterbegin',html)}).catch(()=>{})}
A.hooks.show.push(id=>{try{esnafShow(id)}catch(e){}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-esnaf]');if(!b)return;const E=ESNAF[b.dataset.esnaf],K=window.BDS_KASABA2;if(!E)return;SFX.pop();
  const c=b.querySelector('.esnaf-c');if(c&&K){c.innerHTML=K.char[E.c+'_work']||c.innerHTML;setTimeout(()=>{if(c.isConnected)c.innerHTML=K.char[E.c+'_wave']||c.innerHTML},2200)}sayG(E.s)});

// ---- Sprint 3: Kasaba çıkartmaları (Studio S3, 8) — kasabanın her köşesine ilk gidişte bir çıkartma; Albüm'de "Kasaba" sırası. Sayı / puan yok. ----
const TSTK=[['cupcake','color','kapkek'],['book','tales','masal kitabı'],['crown','ptale','masal tacı'],['spool','tailor','iplik makarası'],['wrench','garage','tamir anahtarı'],
  ['car','journey','neşeli araba'],['bread','games','sıcak ekmek'],['lantern','stop','gece feneri']];
function tstkGet(scr){const p=P(),t=TSTK.find(x=>x[1]===scr);if(!p||!t)return;p.tstk=p.tstk||{};if(p.tstk[t[0]])return;p.tstk[t[0]]=Date.now();setTimeout(()=>A.save(),400);
  esLoad().then(()=>{const K=window.BDS_KASABA2;if(!K)return;let b=$('tstkBadge');if(!b){document.body.insertAdjacentHTML('beforeend','<div id="tstkBadge" class="stk-badge" role="status" aria-live="polite"></div>');b=$('tstkBadge')} // paket 11 rozetiyle çakışmasın
    b.innerHTML=`<span class="stk-art" aria-hidden="true">${K.stk[t[0]]||'✨'}</span><span class="stk-sr">Yeni kasaba çıkartması: ${esc(t[2])}</span>`;b.classList.remove('on');void b.offsetWidth;b.classList.add('on');try{SFX.star()}catch(e){}
    clearTimeout(tstkGet.t);tstkGet.t=setTimeout(()=>b.classList.remove('on'),2600)}).catch(()=>{})}
function tstkRow(){const w=$('stkWrap');if(!w)return;let r=$('townStk');if(w.hidden){if(r)r.remove();return}
  esLoad().then(()=>{const K=window.BDS_KASABA2,p=P();if(!K||!p||w.hidden)return;r=$('townStk');if(!r){w.insertAdjacentHTML('afterend','<div class="town-stk" id="townStk" role="group" aria-label="Kasaba çıkartmaları"></div>');r=$('townStk')}
    const H=p.tstk||{};r.innerHTML=TSTK.map(([k,,tr])=>`<span class="tsk${H[k]?' on':''}" role="img" aria-label="${esc(tr)}${H[k]?'':' (henüz açılmadı)'}">${K.stk[k]||''}</span>`).join('')}).catch(()=>{})}
A.hooks.show.push(id=>{try{tstkGet(id)}catch(e){}if(id==='album')setTimeout(()=>{try{tstkRow()}catch(e){}},50)});

window.BDS_KABUK={terraNight,hdStart,hdL,ruyaShow,ruyaData,telsizBtn,mektupShow,mektupData,weekKey,hazineRender,renderHub,hubNext,hsStart,hsActive,isEve,atmNow,get HS(){return HS},KABUK_SES,ustaCur,fenerStart,fenerEnd,get FN(){return FN},postMake};
navSync();if(A.scr==='welcome')try{renderSplash40()}catch(e){}if(A.scr==='hub')try{RENDER.hub()}catch(e){}if(A.scr==='stop')A.hooks.show.forEach(h=>{try{h('stop')}catch(e){}});
})();
