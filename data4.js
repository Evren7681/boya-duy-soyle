// Yaş dünyaları: her yaş için içerik, arayüz ve pedagojik hedefler
// Yaş bantları MEB okul öncesi programındaki 36–48, 48–60, 60–72 ay ayrımını izler.
const AGEP={
 3:{world:'Minikler',months:'36–48 ay',mascot:'chick',color:'#ff7a45',
   hello:'Minikler dünyasına hoş geldin!',focus:'Renkleri tanıyorum',
   subs:['pets','farm','sea','fruits','veg','sweets','family','body','land','toys','clothes','weather','plants','shapes','numbers'],maxR:5,maxNum:3,
   pal:['red','orange','yellow','green','sky blue','blue','purple','pink','brown','black'],custom:false,cols:2,word:'listen',talesMax:3,
   at:['free','mix','photo','gallery'],fam:['talk','voice','hunt'],
   changes:['Büyük ve sade resimler: en fazla 5 bölge','Tek dokunuşla boyama, 6 temel renk','Gündelik, somut kategoriler: hayvanlar, meyveler, ailem, oyuncaklar','Kelimeyi dinle: yazı yerine ses ve resim öne çıkar','Kısa masallar (3 yaş masalları)'],
   goals:[['Dil','Renk ve nesne adlarını söyler; 2–3 kelimelik cümleler kurar'],['İnce motor','Kalemi avuçla tutar, dokunarak ve karalayarak boyar'],['Bilişsel','Temel renkleri ve 1–3 nesneyi eşleştirir'],['Sosyal-duygusal','Sevindiğini, üzüldüğünü söyler; sırayla oynamaya başlar']]},
 4:{world:'Meraklılar',months:'48–60 ay',mascot:'teddy',color:'#ff5a4e',
   hello:'Meraklılar dünyasına hoş geldin!',focus:'Kelimeleri öğreniyorum',
   subs:['pets','farm','wild','sea','birds','bugs','fruits','veg','breakfast','sweets','drinks','family','body','land','air','water','rooms','kitchen','bath','toys','clothes','weather','plants','sky','beach','party','shapes','numbers'],maxR:7,maxNum:5,
   pal:['red','orange','yellow','green','sky blue','blue','purple','pink','brown','black'],custom:false,cols:2,word:'word',talesMax:4,
   at:['free','mix','dots','lines','pix','photo','gallery'],fam:['talk','voice','hunt','duel'],
   changes:['Daha fazla kategori: vahşi hayvanlar, deniz, taşıtlar, evim','Resimler 7 bölgeye kadar detaylanır','8 renk ve parmakla boyama','Kelime + Türkçesi birlikte gösterilir','1–5 sayılar, nokta birleştirme ve piksel boyama açılır'],
   goals:[['Dil','Basit sorulara cevap verir, kısa olay anlatır'],['İnce motor','Daire ve artı çizer, çizgi içinde kalmaya çalışır'],['Bilişsel','5\'e kadar sayar, şekilleri ve renkleri gruplar'],['Sosyal-duygusal','Arkadaşıyla oyun kurar, duygularını adlandırır']]},
 5:{world:'Kâşifler',months:'60–72 ay',mascot:'fox',color:'#00a676',
   hello:'Kâşifler dünyasına hoş geldin!',focus:'Harflerin sesini duyuyorum',
   subs:['pets','farm','wild','sea','birds','bugs','dino','fruits','veg','breakfast','meals','sweets','drinks','family','helpers','body','land','air','water','emergency','rooms','kitchen','bath','toys','clothes','weather','plants','sky','beach','school','music','sports','party','shapes','numbers'],maxR:9,maxNum:10,
   pal:['red','orange','yellow','green','blue','purple','pink','brown'],custom:true,cols:2,word:'letter',talesMax:5,
   at:['steps','num','free','mix','dots','pix','lines','photo','gallery'],fam:['talk','voice','hunt','duel'],
   changes:['Meslekler, dinozorlar, okul, müzik ve spor açılır','Kelimenin ilk harfi vurgulanır: "C harfiyle başlar"','Kendi rengini yapma ve sayıyla boyama','1–10 sayılar, adım adım çizim','Seçmeli sonlu ve daha uzun masallar'],
   goals:[['Dil','Sesleri ayırt eder, kelimenin ilk sesini bulur'],['İnce motor','Üçgen ve kare çizer, adını yazmayı dener'],['Bilişsel','10\'a kadar sayar, örüntü ve sıralama yapar'],['Sosyal-duygusal','Kurallara uyar, sırasını bekler, yardım eder']]},
 6:{world:'Okula hazırlık',months:'72–84 ay',mascot:'owl',color:'#3d6af2',
   hello:'Okula hazırlık dünyasına hoş geldin!',focus:'Kelimeyi harf harf kuruyorum',
   subs:null,maxR:99,maxNum:10,pal:['red','orange','yellow','green','blue','purple','pink','brown'],custom:true,cols:3,word:'spell',talesMax:9,
   at:['steps','num','pix','dots','free','mix','lines','photo','gallery'],fam:['talk','voice','hunt','duel'],
   changes:['Bütün kategoriler ve en detaylı resimler (kaşifler, üreten eller)','Kelimeler harf harf: dokun, harfin sesini duy','Parmakla, çizgi dışına taşmadan detaylı boyama','Harf çizme ve kelime kurma oyunları','Daha küçük, sayfada daha çok resim'],
   goals:[['Okuma-yazmaya hazırlık','Harf seslerini birleştirir, kelimeyi parçalarına ayırır'],['İnce motor','Kalemi doğru tutar, harf ve rakam şekillerini çizer'],['Bilişsel','Toplama-çıkarma fikri, büyük-küçük, önce-sonra'],['Sosyal-duygusal','Görevi bitirir, hatasında tekrar dener']]},
 7:{world:'1. sınıf',months:'84 ay ve üstü',mascot:'rocket',color:'#7b4fe0',
   hello:'1. sınıf dünyasına hoş geldin!',focus:'Okuyorum ve yazıyorum',
   subs:null,maxR:99,maxNum:10,pal:['red','orange','yellow','green','blue','purple','pink','brown'],custom:true,cols:3,word:'sentence',talesMax:9,
   at:['steps','num','pix','dots','free','mix','lines','photo','gallery'],fam:['talk','voice','hunt','duel'],
   changes:['Bütün kategoriler, en detaylı resimler','Her resimde okunacak kısa İngilizce cümle','Kelime yazma ve okuma oyunları','Masallarda daha çok okuma','Sayfada daha çok resim, daha az yönlendirme'],
   goals:[['Okuma','Kısa cümleleri okur ve anlar'],['Yazma','Kelime ve kısa cümle yazar'],['Bilişsel','Problem çözer, neden-sonuç kurar'],['Sosyal-duygusal','Sorumluluk alır, arkadaşlarıyla iş birliği yapar']]}
};
// masal kategorileri
const TCAT=[{id:'all',tr:'Hepsi'},{id:'bobo',tr:'Umi ile değerler'},{id:'ezop',tr:'Ezop masalları'},{id:'klasik',tr:'Dünya klasikleri'},{id:'turk',tr:'Türk masalları'}];
const TCAT_OF={bobo:'bobo',sorry:'bobo',turn:'bobo',wash:'bobo',calm:'bobo',sibling:'bobo',race:'ezop',ant:'ezop',lionmouse:'ezop',shepherd:'ezop',windsun:'ezop',
 redhood:'klasik',hansel:'klasik',pigs:'klasik',bremen:'klasik',duckling:'klasik',pinocchio:'klasik',cinderella:'klasik',keloglan:'turk',kazan:'turk'};
TALES.forEach(t=>t.cat=TCAT_OF[t.id]||'klasik');
// cümle kalıpları (7 yaş)
const SENT_TR={animal:'Bu bir hayvan.',food:'Bu bir yiyecek.'};

// ---- Maskotlar: her yaş için kız ve erkek çocuklara ayrı seçenekler ----
// Temel çizimler AVATARS'tan (data.js) gelir; üstüne bir aksesuar (fiyonk, çiçek, kasket, papyon, gözlük) eklenir.
// a: aksesuar listesi [tür, x, y, ölçek, açı, renk]
const MSK_ST='stroke="#1d2a6b" stroke-width="6" stroke-linejoin="round"';
const MSK_ACC={
 bow:c=>`<path d="M0 0L-36 -22Q-44 0 -36 22Z" fill="${c}" ${MSK_ST}/><path d="M0 0L36 -22Q44 0 36 22Z" fill="${c}" ${MSK_ST}/><circle r="10" fill="${c}" ${MSK_ST}/><circle cx="-3" cy="-3" r="3" fill="#fff" opacity=".7"/>`,
 flower:c=>[0,72,144,216,288].map(a=>`<circle cx="${(Math.cos(a*Math.PI/180)*18).toFixed(1)}" cy="${(Math.sin(a*Math.PI/180)*18).toFixed(1)}" r="13" fill="${c}" ${MSK_ST}/>`).join('')+`<circle r="10" fill="#fdd835" ${MSK_ST}/>`,
 cap:c=>`<path d="M-52 8C-52 -40 52 -40 52 8Z" fill="${c}" ${MSK_ST}/><path d="M10 6H84Q88 18 72 20H-4Z" fill="${c}" ${MSK_ST}/><circle cy="-30" r="7" fill="#fdd835" ${MSK_ST}/>`,
 bowtie:c=>`<path d="M0 0L-30 -18V18Z" fill="${c}" ${MSK_ST}/><path d="M0 0L30 -18V18Z" fill="${c}" ${MSK_ST}/><rect x="-8" y="-9" width="16" height="18" rx="5" fill="${c}" ${MSK_ST}/>`,
 glasses:c=>`<circle cx="-25" r="21" fill="#fff" fill-opacity=".25" stroke="${c}" stroke-width="7"/><circle cx="25" r="21" fill="#fff" fill-opacity=".25" stroke="${c}" stroke-width="7"/><path d="M-4 -2Q0 -7 4 -2" fill="none" stroke="${c}" stroke-width="6"/>`
};
const MASCOTS=[
 // 3 yaş · Minikler
 {id:'m3k1',age:3,g:'k',name:'Pıtır',base:'chick',a:[['bow',200,74,1.1,15,'#f06292']]},
 {id:'m3k2',age:3,g:'k',name:'Pamuk',base:'bunny',a:[['bow',150,92,.95,0,'#ec407a']]},
 {id:'m3e1',age:3,g:'e',name:'Cik',base:'chick',a:[['cap',150,74,1,-6,'#1e88e5']]},
 {id:'m3e2',age:3,g:'e',name:'Boncuk',base:'bear',a:[['cap',150,74,1.05,0,'#43a047']]},
 // 4 yaş · Meraklılar
 {id:'m4k1',age:4,g:'k',name:'Pati',base:'panda',a:[['flower',150,62,.85,0,'#f48fb1']]},
 {id:'m4k2',age:4,g:'k',name:'Pina',base:'penguin',a:[['bow',200,66,1.05,18,'#ab47bc']]},
 {id:'m4e1',age:4,g:'e',name:'Paşa',base:'lion',a:[['bowtie',150,252,1,0,'#e53935']]},
 {id:'m4e2',age:4,g:'e',name:'Pengu',base:'penguin',a:[['cap',150,58,1.05,0,'#fb8c00']]},
 // 5 yaş · Kâşifler
 {id:'m5k1',age:5,g:'k',name:'Tila',base:'fox',a:[['flower',194,96,.85,0,'#f06292']]},
 {id:'m5k2',age:5,g:'k',name:'Yıldız',base:'unicorn',a:[['bow',100,108,.95,-20,'#ba68c8']]},
 {id:'m5e1',age:5,g:'e',name:'Tilo',base:'fox',a:[['cap',150,86,.95,0,'#1e88e5']]},
 {id:'m5e2',age:5,g:'e',name:'Dino',base:'dino',a:[['bowtie',150,258,.95,0,'#1e88e5']]},
 // 6 yaş · Okula hazırlık
 {id:'m6k1',age:6,g:'k',name:'Prenses Nil',base:'princess',a:[]},
 {id:'m6k2',age:6,g:'k',name:'Lale',base:'bunny',a:[['glasses',150,172,1,0,'#8e24aa'],['bow',150,92,.85,0,'#f06292']]},
 {id:'m6e1',age:6,g:'e',name:'Robi',base:'robot',a:[['bowtie',150,264,.95,0,'#fb8c00']]},
 {id:'m6e2',age:6,g:'e',name:'Prens Ege',base:'prince',a:[]},
 // 7 yaş · 1. sınıf
 {id:'m7k1',age:7,g:'k',name:'Ayla',base:'astro',a:[['bow',208,70,1.05,20,'#f06292']]},
 {id:'m7k2',age:7,g:'k',name:'Işıl',base:'unicorn',a:[['glasses',150,160,1,0,'#ec407a']]},
 {id:'m7e1',age:7,g:'e',name:'Kaan',base:'astro',a:[['bowtie',150,268,.8,0,'#1e88e5']]},
 {id:'m7e2',age:7,g:'e',name:'Rex',base:'dino',a:[['glasses',150,150,1,0,'#1d2a6b']]}
];
const mascotSvg=m=>{if(m.guide&&typeof window.guideSvg300==='function')return window.guideSvg300(m.id);const b=AVATARS.find(x=>x.id===m.base);return (b?b.svg:'')+m.a.map(([t,x,y,s,r,c])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${MSK_ACC[t](c)}</g>`).join('')};
const mascotsFor=(age,g)=>MASCOTS.filter(m=>m.age===age&&(!g||m.g===g));

// ---- sürpriz (hediye) çıkartmaları: günde en fazla bir kez, boyama bitince ----
const GIFTS=[
 {id:'gStar',en:'golden star',tr:'altın yıldız',svg:'<path d="M150 30l34 72 78 10-57 54 15 78-70-38-70 38 15-78-57-54 78-10z" fill="#fdd835"/><circle cx="128" cy="150" r="9" fill="#1d2a6b"/><circle cx="172" cy="150" r="9" fill="#1d2a6b"/><path d="M132 182q18 14 36 0" fill="none"/>'},
 {id:'gRain',en:'rainbow',tr:'gökkuşağı',svg:'<path d="M30 220a120 120 0 0 1 240 0" fill="none" stroke="#ff5a4e" stroke-width="22"/><path d="M52 220a98 98 0 0 1 196 0" fill="none" stroke="#fdd835" stroke-width="22"/><path d="M74 220a76 76 0 0 1 152 0" fill="none" stroke="#43a047" stroke-width="22"/><path d="M96 220a54 54 0 0 1 108 0" fill="none" stroke="#1e88e5" stroke-width="22"/><ellipse cx="60" cy="226" rx="44" ry="24" fill="#fff"/><ellipse cx="240" cy="226" rx="44" ry="24" fill="#fff"/>'},
 {id:'gCrown',en:'crown',tr:'taç',svg:'<path d="M50 220l-10-130 60 60 50-90 50 90 60-60-10 130z" fill="#fdd835"/><rect x="50" y="215" width="200" height="30" rx="8" fill="#ffb300"/><circle cx="150" cy="180" r="16" fill="#ff5a4e"/><circle cx="95" cy="190" r="11" fill="#1e88e5"/><circle cx="205" cy="190" r="11" fill="#43a047"/>'},
 {id:'gMedal',en:'medal',tr:'madalya',svg:'<path d="M110 30h30l20 90h-30zM190 30h-30l-20 90h30z" fill="#1e88e5"/><circle cx="150" cy="190" r="72" fill="#fdd835"/><circle cx="150" cy="190" r="48" fill="#ffb300"/><path d="M150 160l10 20 22 3-16 15 4 22-20-11-20 11 4-22-16-15 22-3z" fill="#fff"/>'},
 {id:'gHeart',en:'heart',tr:'kalp',svg:'<path d="M150 260C60 200 30 150 40 105c10-45 70-60 110-15 40-45 100-30 110 15 10 45-20 95-110 155z" fill="#ff5a4e"/><path d="M80 110q10-25 35-25" fill="none" stroke="#fff" stroke-width="10"/>'},
 {id:'gRocket',en:'rocket',tr:'roket',svg:'<path d="M150 25c50 40 60 110 40 170h-80c-20-60-10-130 40-170z" fill="#fff"/><circle cx="150" cy="110" r="24" fill="#1e88e5"/><path d="M110 165l-40 50 45-5zM190 165l40 50-45-5z" fill="#ff5a4e"/><path d="M125 200l25 75 25-75z" fill="#ffb300"/>'},
 {id:'gCake',en:'cake',tr:'pasta',svg:'<rect x="60" y="150" width="180" height="100" rx="16" fill="#f8bbd0"/><path d="M60 180q22 22 45 0t45 0 45 0 45 0" fill="#fff"/><rect x="142" y="95" width="16" height="55" fill="#1e88e5"/><path d="M150 60q16 20 0 32-16-12 0-32z" fill="#ffb300"/>'},
 {id:'gTrophy',en:'trophy',tr:'kupa',svg:'<path d="M90 40h120v60a60 60 0 0 1-120 0z" fill="#fdd835"/><path d="M90 60H50q0 60 50 70M210 60h40q0 60-50 70" fill="none"/><rect x="138" y="160" width="24" height="45" fill="#ffb300"/><rect x="95" y="205" width="110" height="40" rx="8" fill="#8d6e63"/>'}
];
const giftSvg=g=>`<svg viewBox="0 0 300 300" data-dy="${g.id}" role="img" aria-label="${g.en}"><g stroke="#1d2a6b" stroke-width="6" stroke-linejoin="round">${g.svg}</g></svg>`;

// ---- büyüyen bahçe: alev serisi yerine, hiç kurumayan bahçe (her tamamlanan gün bir çiçek) ----
function gardenSvg(n){
  const f=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V${62-y}" stroke="#43a047" stroke-width="4" stroke-linecap="round"/>${[0,72,144,216,288].map(a=>`<circle cx="${Math.round(11*Math.cos(a*Math.PI/180))}" cy="${Math.round(11*Math.sin(a*Math.PI/180))}" r="8" fill="${c}"/>`).join('')}<circle r="6" fill="#fdd835"/></g>`;
  const C=['#ff5a4e','#ab47bc','#1e88e5','#ff7043','#ec407a','#ffb300','#26a69a'];
  // saksı: her durumda dolu görünür (0 çiçekte toprak ve tohum)
  const pot='<path d="M14 62h72l-8 32H22z" fill="#e57c4a"/><rect x="10" y="56" width="80" height="12" rx="6" fill="#f08a55"/><path d="M16 58h68" stroke="#6d4c41" stroke-width="5" stroke-linecap="round"/>';
  let h='';
  if(n<=0)h=pot+'<ellipse cx="50" cy="56" rx="6" ry="4" fill="#8d6e63"/><path d="M50 50q-2-8 4-12" stroke="#66bb6a" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#ffd54f"><circle cx="30" cy="34" r="3"/><circle cx="70" cy="28" r="2.5"/><circle cx="62" cy="44" r="2"/></g>';
  else if(n===1)h='<path d="M50 58V34" stroke="#43a047" stroke-width="5" stroke-linecap="round"/><path d="M50 44q-16-12-22 2 14 6 22-2zM50 38q14-14 22 0-12 8-22 0z" fill="#66bb6a"/>'+pot;
  else{const k=Math.min(n,7),xs=[50,30,70,20,80,40,60],ys=[22,32,32,40,40,28,28];let fl='';for(let i=k-1;i>=0;i--)fl+=f(xs[i],ys[i],C[i%7],i===0?1:.8);h=fl+pot}
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${h}</svg>`}

// ---- Umi dizisi: "Umi'nin Büyük Yolculuğu" — her gün bir yeni bölüm, her bölüm merakla biter ----
// Bölüm: sahneler (boyanır, anlatılır) + cliff (yarına merak: tahmin sorusu ve yarının gölge resmi).
const BOBO=[
 {id:'b1',title:'Gizemli Mektup',en:'The Secret Letter',cover:'bird',scenes:[
  {p:'bear',n:'Ormanın kenarında, küçük bir evde Umi adında sevimli bir kanguru, oyuncak ayısıyla yaşarmış.',en:'Hello! I am Umi.',w:'bear'},
  {p:'house',n:'Bir sabah Umi kahvaltı yaparken kapı tık tık çalmış.',en:'Knock, knock!',w:'house'},
  {p:'bird',n:'Kapıda minik bir kuş varmış. Gagasında bir mektup tutuyormuş.',en:'A letter for you, Umi!',w:'bird',q:{t:'Kuş mektubu verince Umi ne demeli?',a:['Teşekkür ederim!','Hiçbir şey demez'],ok:0,y:'Aferin! Umi "Thank you!" dedi.',n:'Biri bize bir şey verince teşekkür ederiz. Umi "Thank you!" dedi.'}},
  {p:'star',n:'Umi mektubu açmış. İçinde bir harita varmış! Haritanın en ucunda kocaman parlak bir yıldız çizilmiş.',en:'A map! A big star!',w:'star'}],
  cliff:{n:'Haritanın altında da bir not yazıyormuş: "Yıldıza gel, sana bir sürprizimiz var!" Kim yazmış olabilir?',en:'Who wrote it? See you tomorrow!',t:'Sence mektubu kim yazmış?',a:['Bir arkadaşı','Bir sihirbaz','Ay dede'],next:'backpack'}},
 {id:'b2',title:'Yola Hazırlık',en:'Ready to Go',cover:'backpack',scenes:[
  {p:'backpack',n:'Umi yolculuğa çıkmaya karar vermiş. Hemen sırt çantasını almış.',en:'My backpack!',w:'backpack'},
  {p:'apple',side:['water'],n:'Çantasına iki elma ve bir şişe su koymuş.',en:'Two apples and water.',w:'apple',q:{t:'Uzun bir yolculukta yanımıza ne alırız?',a:['Su ve yiyecek','Sadece şeker'],ok:0,y:'Doğru! Su ve yiyecek bize güç verir.',n:'Şeker tek başına bize güç vermez. Umi su ve elma aldı.'}},
  {p:'hare',n:'Kapıdan çıkınca en iyi arkadaşı tavşan Pıt\'ı görmüş. "Ben de geleyim mi?" diye sormuş Pıt.',en:'Can I come too?',w:'rabbit'},
  {p:'flower',n:'"Elbette!" demiş Umi. İki arkadaş el ele, çiçeklerin arasından yola çıkmışlar.',en:'Yes! Let\'s go!',w:'flower'}],
  cliff:{n:'Birden uzaktan kocaman bir ses gelmiş: "Çuf çuf, vuuuu!" Bu ses ne olabilir?',en:'What is that sound? See you tomorrow!',t:'Sence bu ses ne?',a:['Bir tren','Bir aslan','Bir rüzgâr'],next:'train'}},
 {id:'b3',title:'Neşeli Tren',en:'The Happy Train',cover:'train',scenes:[
  {p:'train',n:'Ses bir trenmiş! Kırmızı bir tren istasyona girmiş.',en:'Choo choo! A train!',w:'train'},
  {p:'cow',n:'Umi ile Pıt trene binmişler. Pencereden bakınca çayırda otlayan inekleri görmüşler.',en:'Look! A cow! Moo!',w:'cow'},
  {p:'sheep',n:'Biraz sonra pamuk gibi koyunlar el sallamış. Umi ve Pıt da onlara el sallamış.',en:'Hello, sheep! Baa!',w:'sheep',q:{t:'Biri bize el sallayınca ne yaparız?',a:['Biz de el sallarız','Görmezden geliriz'],ok:0,y:'Evet! Selam vermek çok güzel.',n:'Selam veren birine biz de selam veririz. Umi el salladı.'}},
  {p:'tree',n:'Tren ağaçların arasından geçip giderken iki arkadaş şarkı söylemiş.',en:'We are happy!',w:'tree'}],
  cliff:{n:'Ama tren birden durmuş. Önlerinde kocaman, mavi bir nehir varmış. Köprü yokmuş! Nasıl geçecekler?',en:'How can we go? See you tomorrow!',t:'Sence nehri nasıl geçerler?',a:['Bir tekneyle','Uçarak','Yüzerek'],next:'boat'}},
 {id:'b4',title:'Nehirdeki Tekne',en:'The Little Boat',cover:'boat',scenes:[
  {p:'boat',n:'Nehrin kıyısında küçük bir tekne duruyormuş. Ama küreği yokmuş!',en:'A boat! But no paddle.',w:'boat'},
  {p:'duck',n:'O sırada bir ördek yüzerek gelmiş. "Ben size yardım ederim!" demiş ve tekneyi itmeye başlamış.',en:'I can help you!',w:'duck'},
  {p:'fish',n:'Suyun içinden renkli balıklar zıplamış. Umi onları saymış: bir, iki, üç!',en:'One, two, three fish!',w:'fish'},
  {p:'duck',n:'Karşı kıyıya varınca Umi ile Pıt ördeğe sarılmış.',en:'Thank you, Duck!',w:'duck',q:{t:'Ördek yardım etti. Ona ne diyelim?',a:['Teşekkür ederiz!','Hadi git'],ok:0,y:'Çok güzel! Yardım edene teşekkür ederiz.',n:'Yardım edene teşekkür ederiz. Umi "Thank you, Duck!" dedi.'}}],
  cliff:{n:'Kıyıda yürürken yerde kocaman, yuvarlak ayak izleri görmüşler. Bu izler çok ama çok büyükmüş! Kimin olabilir?',en:'Big, big footprints! See you tomorrow!',t:'Sence bu ayak izleri kimin?',a:['Bir filin','Bir devin','Bir dinozorun'],next:'elephant'}},
 {id:'b5',title:'Ağlayan Fil',en:'The Sad Elephant',cover:'elephant',scenes:[
  {p:'elephant',n:'İzler Fıstık adında bir yavru file aitmiş. Ama Fıstık ağlıyormuş.',en:'The elephant is sad.',w:'elephant'},
  {p:'balloon',n:'"Kırmızı balonum uçtu gitti!" demiş Fıstık, burnunu çekerek.',en:'My balloon! It flew away!',w:'balloon',q:{t:'Arkadaşımız üzgünse ne yaparız?',a:['Ona yardım ederiz','Ona güleriz'],ok:0,y:'Evet! Üzgün arkadaşımıza yardım ederiz.',n:'Üzgün birine gülmeyiz, yardım ederiz. Umi yardım etmeye karar verdi.'}},
  {p:'tree',n:'Umi yukarı bakmış. Balon kocaman bir ağacın en tepesine takılmış!',en:'Look! Up in the tree!',w:'tree'},
  {p:'bear',n:'Umi zıplamış, Pıt zıplamış, Fıstık zıplamış. Ama balona yetişememişler.',en:'Jump, jump! Too high!',w:'bear'}],
  cliff:{n:'Tam o sırada ağaçların arasından uzun, çok uzun bir boyun uzanmış! Bu kim olabilir?',en:'A long, long neck! See you tomorrow!',t:'Sence uzun boyunlu bu hayvan kim?',a:['Zürafa','Yılan','Kuş'],next:'giraffe'}},
 {id:'b6',title:'Uzun Boylu Arkadaş',en:'A Tall Friend',cover:'giraffe',scenes:[
  {p:'giraffe',n:'Gelen, zürafa Zıpzıp\'mış! "Merhaba! Neden üzgünsünüz?" diye sormuş.',en:'Hello! I am tall!',w:'giraffe'},
  {p:'balloon',n:'Zıpzıp uzun boynunu uzatmış ve balonu nazikçe ağaçtan almış.',en:'Here is your balloon!',w:'balloon'},
  {p:'elephant',n:'Fıstık sevinçten hortumunu havaya kaldırmış. "Teşekkür ederim!" demiş.',en:'Thank you! I am happy!',w:'elephant',q:{t:'Fıstık neden mutlu oldu?',a:['Balonunu geri aldı','Karnı acıktı'],ok:0,y:'Doğru! Arkadaşları ona yardım etti.',n:'Fıstık balonunu geri aldığı için mutlu oldu.'}},
  {p:'heart',n:'Beş arkadaş kocaman sarılmış. Umi, "Birlikte daha güçlüyüz!" demiş.',en:'Friends help friends!',w:'heart'}],
  cliff:{n:'Ama gökyüzü birden kararmış. Kocaman bulutlar gelmiş ve gök gürlemiş: Gürüm güm! Ne olacak şimdi?',en:'Oh no! Clouds! See you tomorrow!',t:'Sence ne olacak?',a:['Yağmur yağacak','Kar yağacak','Güneş açacak'],next:'umbrella'}},
 {id:'b7',title:'Yağmur ve Gökkuşağı',en:'Rain and Rainbow',cover:'umbrella',scenes:[
  {p:'rain',n:'Şıp şıp, şıpır şıpır yağmur yağmaya başlamış.',en:'Drip, drop! Rain!',w:'rain'},
  {p:'umbrella',n:'Pıt çantasından küçük bir şemsiye çıkarmış. Ama şemsiye herkese yetmiyormuş.',en:'An umbrella!',w:'umbrella'},
  {p:'mushroom',side:['snail'],n:'Bir salyangoz seslenmiş: "Buraya gelin! Bu kocaman mantarın altı kuru!" Hepsi mantarın altına sığınmışlar.',en:'Come under the mushroom!',w:'mushroom',q:{t:'Mantarın altında yer azsa ne yaparız?',a:['Sıkışır, yer açarız','Kimseyi almayız'],ok:0,y:'Harika! Yer açınca herkes sığar.',n:'Birbirimize yer açarız. Salyangoz da onlara yer açtı.'}},
  {p:'rainbow',n:'Yağmur durunca gökyüzünde rengârenk bir gökkuşağı belirmiş!',en:'Wow! A rainbow!',w:'rainbow'}],
  cliff:{n:'Gökkuşağının ucu kumsala değiyormuş. Kumların arasında bir şey pırıl pırıl parlıyormuş! Ne olabilir?',en:'Something is shining! See you tomorrow!',t:'Sence parlayan şey ne?',a:['Bir deniz kabuğu','Bir altın','Bir yıldız'],next:'shell'}},
 {id:'b8',title:'Huysuz Yengeç',en:'The Grumpy Crab',cover:'crab',scenes:[
  {p:'shell',n:'Parlayan şey sedef gibi bir deniz kabuğuymuş. Umi onu kulağına tutmuş: "Şşşş!" Deniz sesi geliyormuş.',en:'A shell! Shhh!',w:'shell'},
  {p:'crab',n:'Birden bir yengeç kıskacını şaklatmış: "O benim kabuğum! Çabuk geri verin!"',en:'Snap, snap! That is mine!',w:'crab'},
  {p:'bear',n:'Umi biraz korkmuş, biraz da kızmış. Ama derin bir nefes almış: bir, iki, üç.',en:'Breathe in. Breathe out.',w:'bear',q:{t:'Biri bize bağırınca ne yaparız?',a:['Derin nefes alıp sakin konuşuruz','Biz de bağırırız'],ok:0,y:'Aferin! Sakin kalınca sorunlar çözülür.',n:'Bağırmak sorunu büyütür. Umi derin nefes alıp sakin konuştu.'}},
  {p:'starfish',n:'"Özür dilerim, senin olduğunu bilmiyordum" demiş Umi. Yengeç yumuşamış: "Yıldızı mı arıyorsunuz? O, dağın tepesinde!"',en:'The star is on the mountain!',w:'starfish'}],
  cliff:{n:'Dağ çok ama çok yüksekmiş. Yürüyerek günlerce sürermiş! Oraya nasıl çıkacaklar?',en:'So high! How? See you tomorrow!',t:'Sence dağa nasıl çıkarlar?',a:['Uçan balonla','Merdivenle','Zıplayarak'],next:'hotair'}},
 {id:'b9',title:'Uçan Balon',en:'Up, Up and Away',cover:'hotair',scenes:[
  {p:'hotair',n:'Kumsalda rengârenk bir uçan balon duruyormuş. Sahibi yaşlı kaplumbağa Tosbi\'ymiş. "Atlayın, sizi götüreyim!" demiş.',en:'Jump in! Let\'s fly!',w:'hot air balloon'},
  {p:'cloud',n:'Balon yükseldikçe yükselmiş. Bulutların arasından geçmişler. Bulutlar pamuk şeker gibiymiş!',en:'Soft white clouds!',w:'cloud'},
  {p:'eagle',n:'Yanlarından kocaman kanatlı bir kartal geçmiş. "Merhaba gezginler!" diye seslenmiş.',en:'Hello, Eagle!',w:'eagle',q:{t:'Yükseklerde korkarsak ne yaparız?',a:['Bir büyüğümüzün elini tutarız','Balondan atlarız'],ok:0,y:'Doğru! Güvendiğimiz birinin elini tutarız.',n:'Asla atlamayız! Pıt korkunca Umi\'nin elini tuttu.'}},
  {p:'sun',n:'Güneş ışıl ışıl parlıyormuş. Aşağıda nehir, orman ve tren minicik görünüyormuş.',en:'Everything is so small!',w:'sun'}],
  cliff:{n:'Ama birden çok güçlü bir rüzgâr esmiş. Vuuuş! Balon sallanmış ve başka bir yöne savrulmuş! Nereye gidiyorlar?',en:'Whoosh! The wind! See you tomorrow!',t:'Sence balon nereye iner?',a:['Bir çiftliğe','Denize','Aya'],next:'wind2'}},
 {id:'b10',title:'Rüzgârlı Gün',en:'A Windy Day',cover:'kite',scenes:[
  {p:'wind2',n:'Rüzgâr balonu yumuşacık bir çayıra indirmiş. Hepsi "Oh be!" demiş.',en:'It is windy!',w:'windy day'},
  {p:'kite',n:'Çayırda bir uçurtma uçuyormuş. Pıt uçurtmanın ipini tutmuş, koşmuş, gülmüş.',en:'Look at my kite!',w:'kite'},
  {p:'hen',n:'Yakındaki çiftlikten bir tavuk telaşla koşarak gelmiş: "Gıdak gıdak! Yavrumu gördünüz mü?"',en:'Where is my baby?',w:'hen',q:{t:'Tavuk neden telaşlı?',a:['Yavrusunu kaybetti','Oyun oynamak istiyor'],ok:0,y:'Evet. Hadi yavrusunu bulmasına yardım edelim!',n:'Tavuk yavrusunu kaybettiği için telaşlıydı.'}},
  {p:'egg',n:'Umi, Pıt ve Tosbi hemen aramaya başlamışlar. Samanların arasında sadece boş bir yumurta kabuğu bulmuşlar.',en:'Only an egg shell.',w:'egg'}],
  cliff:{n:'Birden çalıların arkasından minicik bir ses gelmiş: "Cik cik!" Acaba kim?',en:'Cheep, cheep! See you tomorrow!',t:'Sence "cik cik" diyen kim?',a:['Kayıp civciv','Bir fare','Bir kuş'],next:'chick'}},
 {id:'b11',title:'Kayıp Civciv',en:'The Lost Chick',cover:'chick',scenes:[
  {p:'chick',n:'Çalının arkasında sarı, minik bir civciv titriyormuş. "Annemi kaybettim" demiş.',en:'I am lost.',w:'chick'},
  {p:'bear',n:'Umi civcivi avuçlarına almış. "Korkma, seni annene götüreceğiz" demiş.',en:'Don\'t worry!',w:'bear',q:{t:'Kaybolursak ne yaparız?',a:['Olduğumuz yerde durup bir büyüğe söyleriz','Tek başımıza uzaklara gideriz'],ok:0,y:'Aferin! Durur ve güvendiğimiz bir büyükten yardım isteriz.',n:'Uzaklaşmayız; durur ve bir büyükten yardım isteriz.'}},
  {p:'hen',side:['chick'],n:'Tavuk yavrusunu görünce kanatlarını açmış ve ona sarılmış. Herkes çok mutlu olmuş.',en:'My baby! Thank you!',w:'hen'},
  {p:'moon',n:'Akşam olmuş. Tavuk onlara yatacak sıcak bir yer vermiş. Gökyüzünde ay gülümsüyormuş.',en:'Good night, Moon.',w:'moon'}],
  cliff:{n:'Gece yarısı Umi pencereden bakmış. Dağın tepesinde o büyük yıldız ışıl ışıl yanıp sönüyormuş! Sanki onları çağırıyormuş.',en:'The star is calling! See you tomorrow!',t:'Sence yıldıza kim yol gösterir?',a:['Bir baykuş','Bir köpek','Bir balık'],next:'owl'}},
 {id:'b12',title:'Gece Yolculuğu',en:'The Night Walk',cover:'owl',scenes:[
  {p:'owl',n:'Ağaçtaki bilge baykuş "Hu hu! Ben yolu bilirim, beni izleyin!" demiş.',en:'Hoo, hoo! Follow me!',w:'owl'},
  {p:'pinetree',n:'Çam ağaçlarının arasından, ay ışığında yavaş yavaş yürümüşler.',en:'Slowly, slowly.',w:'pine tree'},
  {p:'star',n:'Tepeye vardıklarında yıldızın aslında kocaman bir fener olduğunu görmüşler!',en:'It is a big lamp!',w:'star',q:{t:'Gece yürürken ne yaparız?',a:['Bir büyüğümüzle birlikte yürürüz','Tek başımıza koşarız'],ok:0,y:'Doğru! Gece hep bir büyüğümüzle oluruz.',n:'Gece tek başımıza gitmeyiz. Umi ve arkadaşları baykuşla gitti.'}},
  {p:'house',n:'Fenerin arkasında küçük, şirin bir ev varmış. Evin kapısı süslü süslü boyanmış.',en:'A little house!',w:'house'}],
  cliff:{n:'Kapının üstünde "Umi için" yazıyormuş. Umi kapının koluna uzanmış... Kapının arkasında ne var acaba?',en:'What is behind the door? See you tomorrow!',t:'Sence kapının arkasında ne var?',a:['Bir sürpriz parti','Bir hazine','Bir dev'],next:'gift'}},
 {id:'b13',title:'Kapının Arkası',en:'Behind the Door',cover:'gift',scenes:[
  {p:'confetti',n:'Umi kapıyı açınca "SÜRPRİZ!" diye bağırmışlar. Rengârenk konfetiler uçuşmuş!',en:'Surprise!',w:'confetti'},
  {p:'cake',side:['candles'],n:'İçeride bütün arkadaşları varmış: Fıstık, Zıpzıp, ördek, yengeç, hatta tavuk ve civciv! Masada mumlu kocaman bir pasta duruyormuş.',en:'Happy birthday, Umi!',w:'cake'},
  {p:'bird',n:'O minik kuş gülümsemiş: "Mektubu ben getirdim. Hepimiz senin için hazırladık!"',en:'We love you, Umi!',w:'bird',q:{t:'Umi nasıl hissetti dersin?',a:['Çok mutlu','Çok kızgın'],ok:0,y:'Evet! Arkadaşları onu çok mutlu etti.',n:'Umi kızmadı, sevinçten havalara uçtu!'}},
  {p:'gift',n:'Umi mumları üflemiş ve dilek tutmuş. Sonra masada bir hediye kutusu daha görmüş.',en:'One more gift!',w:'gift'}],
  cliff:{n:'Kutu kendi kendine kıpırdıyormuş! İçinden "tık tık" diye sesler geliyormuş. Kutunun içinde ne var?',en:'Tap, tap! It is moving! See you tomorrow!',t:'Sence kutunun içinde ne var?',a:['Bir yumurta','Bir kedi','Bir oyuncak'],next:'dinoegg'}},
 {id:'b14',title:'Yeni Arkadaş',en:'A New Friend',cover:'trex',scenes:[
  {p:'dinoegg',n:'Umi kutuyu açmış. İçinde benekli, kocaman bir yumurta varmış. Yumurta çatlıyormuş: çıt, çıt!',en:'Crack, crack!',w:'dino egg'},
  {p:'trex',n:'Yumurtadan minicik, yeşil bir dinozor çıkmış ve "Merhaba!" diye gülümsemiş.',en:'Hello! I am Dino!',w:'dinosaur'},
  {p:'bear',n:'Umi ona sarılmış: "Hoş geldin Dino! Artık sen de bizim arkadaşımızsın."',en:'Welcome, Dino!',w:'bear',q:{t:'Yeni bir arkadaş gelince ne yaparız?',a:['Onu oyunumuza katarız','Onu yalnız bırakırız'],ok:0,y:'Harika! Yeni arkadaşları aramıza alırız.',n:'Yeni arkadaşı yalnız bırakmayız. Umi onu hemen oyuna kattı.'}},
  {p:'heart',n:'O gece herkes birlikte şarkı söylemiş, dans etmiş. Umi\'nin en güzel yolculuğu buymuş.',en:'The best trip ever!',w:'heart'}],
  cliff:{n:'Umi\'nin Büyük Yolculuğu burada bitti. Ama ertesi sabah pencereden bakınca bir sürprizle karşılaşmışlar...',en:'What is the surprise? See you tomorrow!',t:'Sence pencerede ne var?',a:['Kar yağıyor','Yağmur yağıyor','Bir kuş'],next:'snowflake'}},
 // 2. sezon: Umi ve Dino · Dört Mevsim
 {id:'b15',title:'Karlı Sabah',en:'A Snowy Morning',cover:'snowflake',scenes:[
  {p:'snowflake',n:'Umi uyanınca pencereden bakmış: her yer bembeyazmış! Gökten kar taneleri düşüyormuş.',en:'Look! Snow!',w:'snowflake'},
  {p:'coat',side:['scarf'],n:'Umi kalın montunu ve atkısını giymiş. Dino da minik bir atkı takmış.',en:'My coat and my scarf.',w:'coat',q:{t:'Karda dışarı çıkarken ne giyeriz?',a:['Mont ve atkı','Mayo'],ok:0,y:'Doğru! Mont ve atkı bizi sıcak tutar.',n:'Mayo karda üşütür. Umi montunu giydi.'}},
  {p:'snowman',n:'Umi, Dino ve Pıt bahçede kocaman bir kardan adam yapmışlar. Burnuna da bir havuç takmışlar.',en:'A big snowman!',w:'snowman'},
  {p:'cocoa',n:'Üşüyünce eve girip sıcacık kakao içmişler. Mmm!',en:'Hot cocoa, yum!',w:'hot cocoa'}],
  cliff:{n:'Tam o sırada kardan adamın yanında küçük, tuhaf ayak izleri görmüşler. Kimin ayak izleri olabilir?',en:'Whose footprints? See you tomorrow!',t:'Sence bu ayak izleri kimin?',a:['Bir penguen','Bir kedi','Bir dinozor'],next:'penguin'}},
 {id:'b16',title:'Buzdaki Dost',en:'A Friend on the Ice',cover:'penguin',scenes:[
  {p:'penguin',n:'Ayak izleri onları donmuş göletin kenarına götürmüş. Orada minik bir penguen titriyormuş.',en:'Hello, little penguin!',w:'penguin'},
  {p:'gloves',n:'Penguen yolunu kaybetmiş, elleri buz gibiymiş. Umi ona eldivenlerini vermiş.',en:'Here are my gloves.',w:'gloves',q:{t:'Üşüyen bir arkadaşa ne yaparız?',a:['Ona yardım ederiz','Gülüp geçeriz'],ok:0,y:'Aferin! Umi eldivenlerini paylaştı.',n:'Gülüp geçmeyiz, yardım ederiz. Umi eldivenlerini verdi.'}},
  {p:'fish',n:'Penguen çok acıkmış. Pıt buzun altında parlak bir balık göstermiş.',en:'A fish for you!',w:'fish'},
  {p:'star',n:'Gece olunca gökyüzünde parlak bir yıldız yanmış. Penguen "Evim o tarafta!" demiş.',en:'My home is that way!',w:'star'}],
  cliff:{n:'Ama penguenin evine gitmek için koca bir denizi geçmeleri gerekiyormuş. Nasıl geçecekler?',en:'How can we cross the sea? See you tomorrow!',t:'Sence denizi nasıl geçecekler?',a:['Bir gemiyle','Yüzerek','Uçarak'],next:'ship'}},
 {id:'b17',title:'Büyük Gemi',en:'The Big Ship',cover:'ship',scenes:[
  {p:'ship',n:'Limanda kocaman bir gemi bekliyormuş. Düdüğü öttürmüş: düüüt!',en:'All aboard!',w:'ship'},
  {p:'captain',n:'Kaptan onları gülümseyerek karşılamış ve "Önce can yeleklerinizi giyin!" demiş.',en:'Safety first!',w:'captain',q:{t:'Gemiye binince ne yaparız?',a:['Can yeleği giyeriz','Kenara tırmanırız'],ok:0,y:'Doğru! Can yeleği bizi korur.',n:'Kenara tırmanmak tehlikeli. Herkes can yeleğini giydi.'}},
  {p:'dolphin',n:'Yolda yunuslar gemiyle yarışmış, zıplayıp oynamışlar.',en:'Jump, dolphins, jump!',w:'dolphin'},
  {p:'whale',n:'Sonra kocaman bir balina su fışkırtmış: fışşşş! Herkes ıslanmış ve kahkahalarla gülmüş.',en:'A big whale!',w:'whale'}],
  cliff:{n:'Ufukta bembeyaz, buzdan bir ada görünmüş. Adada bir sürü küçük siyah-beyaz nokta kıpırdıyormuş...',en:'What is on the island? See you tomorrow!',t:'Sence adada ne var?',a:['Penguenler','Ayılar','Kediler'],next:'penguin'}},
 {id:'b18',title:'Penguenin Evi',en:'Home Again',cover:'moon',scenes:[
  {p:'penguin',n:'Ada penguenlerle doluymuş! Minik penguenin annesi koşarak gelmiş.',en:'Mom! I am home!',w:'penguin'},
  {p:'heart',n:'Anne penguen yavrusuna sımsıkı sarılmış ve herkese teşekkür etmiş.',en:'Thank you, friends!',w:'heart',q:{t:'Birine yardım edince nasıl hissederiz?',a:['Mutlu','Kızgın'],ok:0,y:'Evet! Yardım etmek bizi mutlu eder.',n:'Yardım etmek genellikle insanı mutlu eder. Umi çok mutlu oldu.'}},
  {p:'apple',n:'Penguenler balık ziyafeti vermiş. Umi balık sevmediği için kibarca elma istemiş.',en:'An apple, please!',w:'apple'},
  {p:'moon',n:'Gece buzun üstünde hep birlikte dans etmişler. Ay da onlara gülümsemiş.',en:'Good night, moon!',w:'moon'}],
  cliff:{n:'Eve dönme zamanı gelmiş. Ama gemi çoktan gitmiş! Peki nasıl dönecekler?',en:'How do we go home? See you tomorrow!',t:'Sence eve nasıl dönecekler?',a:['Sıcak hava balonuyla','Yürüyerek','Kızakla'],next:'hotair'}},
 {id:'b19',title:'Gökyüzünde',en:'Up in the Sky',cover:'hotair',scenes:[
  {p:'hotair',n:'Kaptan onlara rengârenk bir sıcak hava balonu getirmiş: "Bununla eve uçabilirsiniz!"',en:'Up, up, up!',w:'hot air balloon'},
  {p:'cloud',n:'Balon bulutların arasından süzülmüş. Bulutlar pamuk gibi yumuşacıkmış.',en:'Soft white clouds!',w:'cloud',q:{t:'Balondayken ne yaparız?',a:['Sıkıca tutunuruz','Sepetin kenarına çıkarız'],ok:0,y:'Aferin! Yüksekte sıkıca tutunuruz.',n:'Kenara çıkmak tehlikeli. Dino sıkıca tutundu.'}},
  {p:'sun',n:'Kış bitmiş, güneş açmış. Aşağıda karlar eriyormuş.',en:'Hello, sun!',w:'sun'},
  {p:'rainbow',n:'Birden hafif bir yağmur başlamış ve hemen ardından kocaman bir gökkuşağı çıkmış.',en:'A rainbow!',w:'rainbow'}],
  cliff:{n:'Balon yavaşça bir bahçeye inmiş. Ama bahçede bir şey vızıldıyormuş: vızzzz!',en:'Bzzz! What is it? See you tomorrow!',t:'Sence vızıldayan ne?',a:['Bir arı','Bir uçak','Bir sinek'],next:'bee'}},
 {id:'b20',title:'Bahar Bahçesi',en:'The Spring Garden',cover:'tulip',scenes:[
  {p:'bee',n:'Vızıldayan küçük bir arıymış. "Korkmayın, ben bal yapıyorum!" demiş.',en:'Bzzz! I make honey.',w:'bee'},
  {p:'tulip',n:'Bahçe lalelerle, rengârenk çiçeklerle doluymuş.',en:'Red and yellow tulips!',w:'tulip',q:{t:'Bahçedeki çiçeklere nasıl davranırız?',a:['Koklarız, koparmayız','Hepsini koparırız'],ok:0,y:'Harika! Çiçekleri koklarız, koparmayız.',n:'Koparırsak solarlar. Umi sadece kokladı.'}},
  {p:'butterfly',n:'Pıt bir kelebeğin peşinden koşmuş. Kelebek de gelip onun burnuna konmuş!',en:'A butterfly on my nose!',w:'butterfly'},
  {p:'umbrella',n:'Yağmur başlayınca hepsi Umi\'nin şemsiyesinin altına sığmış.',en:'Under the umbrella!',w:'umbrella'}],
  cliff:{n:'Yağmur dinince Dino burnunu havaya kaldırmış: "Deniz kokusu alıyorum!" Nereye gidiyorlar acaba?',en:'I can smell the sea! See you tomorrow!',t:'Sence yarın nereye gidecekler?',a:['Kumsala','Ormana','Okula'],next:'sandcastle'}},
 {id:'b21',title:'Yaz Şenliği',en:'The Summer Party',cover:'sandcastle',scenes:[
  {p:'sandcastle',n:'Bir de bakmışlar, kumsaldalar! Hep birlikte kocaman bir kumdan kale yapmışlar.',en:'A big sandcastle!',w:'sandcastle'},
  {p:'crab',n:'Kalenin yanından küçük bir yengeç yan yan yürüyerek geçmiş.',en:'Hello, little crab!',w:'crab',q:{t:'Güneşte uzun süre oynarken ne yaparız?',a:['Şapka takar, su içeriz','Hiçbir şey yapmayız'],ok:0,y:'Doğru! Şapka ve su bizi korur.',n:'Güneşte şapka takar ve su içeriz. Umi da öyle yaptı.'}},
  {p:'icecream',n:'Sıcaktan bunalınca herkes birer dondurma almış. Dino\'nunki çilekliymiş.',en:'Ice cream, yum!',w:'ice cream'},
  {p:'fireworks',n:'Akşam bütün arkadaşlar toplanmış: penguen, arı, yengeç, Pıt... Gökyüzünde havai fişekler patlamış!',en:'Thank you, friends!',w:'fireworks'}],
  cliff:{n:'Umi ve Dino\'nun Dört Mevsim yolculuğu burada bitti. Yeni maceralarda görüşmek üzere!',en:'The end! Bye bye!',t:'',a:[],next:''}}
];
BOBO.forEach((t,i)=>{t.sez=i<14?'Umi\'nin Büyük Yolculuğu':'Umi ve Dino · Dört Mevsim';t.no=i+1;t.age=3;t.cat='dizi';t.src='Bu uygulama için yazıldı';t.moral=t.cliff.n;t.lesson='Umi dizisi';t.ser=true});

// ---- Okul yolu: MEB 2. sınıf İngilizce üniteleriyle aynı sıra (Türkiye Yüzyılı Maarif Modeli) ----
// words: resim kimlikleri; renk ünitesinde 'c:<renk>'. chat: maskotla sohbetin türü.
const UNITS=[
 {id:'u1',no:1,term:1,en:'Words',tr:'Kelimeler',words:['pizza','sandwich','robot','bus','camera','guitar','piano','rocket','donut','juice'],chat:'what'},
 {id:'u2',no:2,term:1,en:'Friends',tr:'Arkadaşlar',words:['boy','girl','baby','mom','dad','grandma','grandpa','teacher'],chat:'hello'},
 {id:'u3',no:3,term:1,en:'In the Classroom',tr:'Sınıfta',words:['pencil','book','backpack','scissors','crayons','ruler','globe','chair','table','clock'],chat:'what'},
 {id:'u4',no:4,term:1,en:'Numbers',tr:'Sayılar',words:['num1','num2','num3','num4','num5','num6','num7','num8','num9','num10'],icon:'balloon',chat:'count'},
 {id:'u5',no:5,term:1,en:'Colours',tr:'Renkler',words:['c:red','c:orange','c:yellow','c:green','c:blue','c:purple','c:pink','c:brown'],chat:'colour'},
 {id:'u6',no:6,term:2,en:'At the Playground',tr:'Oyun parkında',words:['ball','kite','bicycle','scooter','skates','soccer','basketball','sandcastle','bucket','tree'],chat:'what'},
 {id:'u7',no:7,term:2,en:'Body Parts',tr:'Vücudumuz',words:['eye','ear','nose','mouth','hand','foot','tooth'],chat:'touch'},
 {id:'u8',no:8,term:2,en:'Pets',tr:'Evcil hayvanlar',words:['cat','dog','fish','bird','hare','turtle','mouse','parrot'],chat:'what'},
 {id:'u9',no:9,term:2,en:'Fruit',tr:'Meyveler',words:['apple','banana','cherry','pear','strawberry','grapes','watermelon','orange','lemon','peach'],chat:'like'},
 {id:'u10',no:10,term:2,en:'Animals',tr:'Hayvanlar',words:['lion','elephant','giraffe','monkey','zebra','bear','cow','horse','sheep','duck'],chat:'what'}
];

// ---- Hareketli şarkılar (söyle ve hareket et): sözler bu uygulama için yazıldı. mv: maskotun ve çocuğun hareketi ----

// okul öncesi (3-6 yaş) kelime yolu: kısa, somut, resimli üniteler
const PRE_UNITS=[
 {id:'p1',no:1,term:1,pre:1,en:'Colours',tr:'Renkler',words:['c:red','c:blue','c:yellow','c:green','c:orange','c:pink'],chat:'colour'},
 {id:'p2',no:2,term:1,pre:1,en:'My Family',tr:'Ailem',words:['mom','dad','baby','grandma','grandpa','boy','girl'],chat:'hello'},
 {id:'p3',no:3,term:1,pre:1,en:'Farm Animals',tr:'Çiftlik hayvanları',words:['cat','dog','duck','cow','horse','sheep','pig','hen'],chat:'what'},
 {id:'p4',no:4,term:1,pre:1,en:'My Toys',tr:'Oyuncaklarım',words:['ball','teddy','blocks','kite','doll','robot','drum','car'],chat:'like'},
 {id:'p5',no:5,term:1,pre:1,en:'Yummy Food',tr:'Lezzetli yiyecekler',words:['apple','banana','cake','milk','bread','egg','juice','cookie'],chat:'like'},
 {id:'p6',no:6,term:2,pre:1,en:'My Body',tr:'Vücudum',words:['eye','ear','nose','mouth','hand','foot'],chat:'touch'},
 {id:'p7',no:7,term:2,pre:1,en:'Weather',tr:'Hava durumu',words:['sun','cloud','rain','snowflake','snowman','rainbow'],chat:'what'},
 {id:'p8',no:8,term:2,pre:1,en:'Clothes',tr:'Giysiler',words:['hat','shoe','socks','coat','scarf','gloves','dress','tshirt'],chat:'what'},
 {id:'p9',no:9,term:2,pre:1,en:'Numbers 1 to 5',tr:'1-5 sayılar',words:['num1','num2','num3','num4','num5'],chat:'count'},
 {id:'p10',no:10,term:2,pre:1,en:'Shapes',tr:'Şekiller',words:['circle','square','triangle','rectangle','heart','star'],chat:'what'}];
const PRE_SONG={a_snow:'p7',a_toys:'p4',a_colors:'p1',a_hello:'p2',a_animals:'p3',a_fruit:'p5',a_body:'p6',a_count:'p9'};
const MOVES={wave:'El salla!',jump:'Zıpla!',clap:'Alkışla!',spin:'Dön!',stomp:'Ayaklarını vur!',fly:'Kollarını aç, uç!',swim:'Yüz!',touch:'Dokun!',shake:'Sallan!',stretch:'Uzan, gerin!',sleep:'Uyu!',hop:'Tek ayakla zıpla!'};
const ACT_SONGS=[
 {id:'a_yoga',unit:'',title:'Animal Yoga',tr:'Hayvan yogası',pic:'cat',yoga:1,lines:[
  {t:'Be a tall tree. Stretch up high and breathe.',tr:'Uzun bir ağaç ol. Yukarı uzan ve nefes al.',pic:'tree',mv:'stretch'},
  {t:'Be a bird. Open your wings and fly.',tr:'Kuş ol. Kanatlarını aç ve uç.',pic:'bird',mv:'fly'},
  {t:'Be a frog. Squat down and hop!',tr:'Kurbağa ol. Çömel ve zıpla!',pic:'frog',mv:'hop'},
  {t:'Be a fish. Swim slowly.',tr:'Balık ol. Yavaşça yüz.',pic:'fish',mv:'swim'},
  {t:'Be a sleepy cat. Curl up and rest.',tr:'Uykulu bir kedi ol. Kıvrıl ve dinlen.',pic:'cat',mv:'sleep'}]},
 {id:'a_calm',unit:'',title:'Calm Down Yoga',tr:'Sakinleşme yogası',pic:'balloon',yoga:1,lines:[
  {t:'Breathe in like a balloon. Stretch up!',tr:'Balon gibi nefes al. Yukarı uzan!',pic:'balloon',mv:'stretch'},
  {t:'Breathe out slowly. Touch your toes.',tr:'Yavaşça nefes ver. Ayak parmaklarına dokun.',pic:'foot',mv:'touch'},
  {t:'Wave hello to the sun.',tr:'Güneşe el salla.',pic:'sun',mv:'wave'},
  {t:'Shake out your hands. Shake, shake.',tr:'Ellerini silkele. Sallan sallan.',pic:'hand',mv:'shake'},
  {t:'Close your eyes. You are calm.',tr:'Gözlerini kapat. Sakinsin.',pic:'moon',mv:'sleep'}]},
 {id:'a_snow',unit:'',title:'Snowy Day',tr:'Karlı gün',pic:'snowman',lines:[
  {t:'Snow is falling! Turn around!',tr:'Kar yağıyor! Dön bakalım!',pic:'snowflake',mv:'spin'},
  {t:'Brrr! Shake, shake, I am cold!',tr:'Brrr! Titre titre, üşüdüm!',pic:'coat',mv:'shake'},
  {t:'Stomp, stomp in the snow!',tr:'Karda güm güm yürü!',pic:'snowman',mv:'stomp'},
  {t:'Clap for the snowman!',tr:'Kardan adama alkış!',pic:'snowman',mv:'clap'},
  {t:'Warm and cosy. Goodnight!',tr:'Sıcacık yatağında. İyi geceler!',pic:'bed',mv:'sleep'}]},
 {id:'a_sea',unit:'',title:'Under the Sea',tr:'Deniz altı',pic:'dolphin',lines:[
  {t:'Swim like a fish! Swim, swim!',tr:'Balık gibi yüz!',pic:'fish',mv:'swim'},
  {t:'Jump like a dolphin! Jump, jump!',tr:'Yunus gibi zıpla!',pic:'dolphin',mv:'jump'},
  {t:'Wave like an octopus!',tr:'Ahtapot gibi el salla!',pic:'octopus',mv:'wave'},
  {t:'Walk like a crab! Stomp, stomp!',tr:'Yengeç gibi yürü!',pic:'crab',mv:'stomp'},
  {t:'Stretch like a starfish!',tr:'Deniz yıldızı gibi gerin!',pic:'starfish',mv:'stretch'}]},
 {id:'a_weather',unit:'',title:'Sun and Rain',tr:'Güneş ve yağmur',pic:'sun',lines:[
  {t:'The sun is up! Stretch up high!',tr:'Güneş doğdu! Yukarı uzan!',pic:'sun',mv:'stretch'},
  {t:'The wind is blowing! Shake, shake!',tr:'Rüzgâr esiyor! Sallan sallan!',pic:'wind2',mv:'shake'},
  {t:'Rain is falling! Jump, jump!',tr:'Yağmur yağıyor! Zıpla zıpla!',pic:'rain',mv:'jump'},
  {t:'Clap for the rainbow!',tr:'Gökkuşağına alkış!',pic:'rainbow',mv:'clap'},
  {t:'Fly like a kite!',tr:'Uçurtma gibi uç!',pic:'kite',mv:'fly'}]},
 {id:'a_toys',unit:'',title:'Toy Parade',tr:'Oyuncak geçidi',pic:'teddy',lines:[
  {t:'Bounce like a ball! Jump, jump!',tr:'Top gibi zıpla!',pic:'ball',mv:'jump'},
  {t:'Spin like a top!',tr:'Topaç gibi dön!',pic:'top',mv:'spin'},
  {t:'March like a robot! Stomp, stomp!',tr:'Robot gibi yürü!',pic:'robot',mv:'stomp'},
  {t:'Bang the drum! Clap, clap!',tr:'Davula vur! Alkış alkış!',pic:'drum',mv:'clap'},
  {t:'Hug your teddy and sleep.',tr:'Ayıcığına sarıl ve uyu.',pic:'teddy',mv:'sleep'}]},
 {id:'a_hello',unit:'u2',title:'Hello, Hello!',tr:'Merhaba şarkısı',pic:'boy',lines:[
  {t:'Hello, hello, wave your hand!',tr:'Merhaba, merhaba, el salla!',pic:'hand',mv:'wave'},
  {t:'Hello, hello, jump up high!',tr:'Merhaba, merhaba, yükseğe zıpla!',pic:'boy',mv:'jump'},
  {t:'Hello, hello, clap, clap, clap!',tr:'Merhaba, merhaba, alkış, alkış!',pic:'girl',mv:'clap'},
  {t:'Hello, hello, turn around!',tr:'Merhaba, merhaba, dön bakalım!',pic:'star',mv:'spin'},
  {t:'Hello, my friend! Nice to meet you!',tr:'Merhaba arkadaşım! Tanıştığıma sevindim!',pic:'heart',mv:'wave'}]},
 {id:'a_body',unit:'u7',title:'Touch Your Nose',tr:'Burnuna dokun',pic:'nose',lines:[
  {t:'Touch your nose, one, two, three!',tr:'Burnuna dokun, bir, iki, üç!',pic:'nose',mv:'touch'},
  {t:'Touch your ears, one, two, three!',tr:'Kulaklarına dokun, bir, iki, üç!',pic:'ear',mv:'touch'},
  {t:'Shake your hands, shake, shake, shake!',tr:'Ellerini salla, salla, salla!',pic:'hand',mv:'shake'},
  {t:'Stomp your feet, stomp, stomp, stomp!',tr:'Ayaklarını vur, güm, güm, güm!',pic:'foot',mv:'stomp'},
  {t:'Close your eyes and say goodnight!',tr:'Gözlerini kapat ve iyi geceler de!',pic:'eye',mv:'sleep'}]},
 {id:'a_animals',unit:'u10',title:'Move Like Animals',tr:'Hayvanlar gibi hareket et',pic:'frog',lines:[
  {t:'Jump like a frog! Jump, jump, jump!',tr:'Kurbağa gibi zıpla!',pic:'frog',mv:'jump'},
  {t:'Stomp like an elephant! Stomp, stomp!',tr:'Fil gibi ayaklarını vur!',pic:'elephant',mv:'stomp'},
  {t:'Fly like a bird! Fly, fly, fly!',tr:'Kuş gibi uç!',pic:'bird',mv:'fly'},
  {t:'Swim like a fish! Swim, swim, swim!',tr:'Balık gibi yüz!',pic:'fish',mv:'swim'},
  {t:'Hop like a rabbit! Hop, hop, hop!',tr:'Tavşan gibi sek!',pic:'hare',mv:'hop'},
  {t:'Sleep like a bear. Shhh!',tr:'Ayı gibi uyu. Şşş!',pic:'bear',mv:'sleep'}]},
 {id:'a_count',unit:'u4',title:'Clap and Count',tr:'Alkışla ve say',pic:'num5',lines:[
  {t:'One! Clap your hands one time!',tr:'Bir! Bir kere alkışla!',pic:'num1',mv:'clap'},
  {t:'Two! Jump two times! Jump, jump!',tr:'İki! İki kere zıpla!',pic:'num2',mv:'jump'},
  {t:'Three! Turn around three times!',tr:'Üç! Üç kere dön!',pic:'num3',mv:'spin'},
  {t:'Four! Stomp four times!',tr:'Dört! Dört kere ayağını vur!',pic:'num4',mv:'stomp'},
  {t:'Five! Wave five times! Bye bye!',tr:'Beş! Beş kere el salla!',pic:'num5',mv:'wave'}]},
 {id:'a_colors',unit:'u5',title:'Colour Hunt',tr:'Renk avı',pic:'balloon',lines:[
  {t:'Red, red! Touch something red!',tr:'Kırmızı! Kırmızı bir şeye dokun!',pic:'apple',fill:'#e53935',mv:'touch'},
  {t:'Blue, blue! Touch something blue!',tr:'Mavi! Mavi bir şeye dokun!',pic:'ball',fill:'#1e88e5',mv:'touch'},
  {t:'Yellow, yellow! Jump like the sun!',tr:'Sarı! Güneş gibi zıpla!',pic:'sun',fill:'#fdd835',mv:'jump'},
  {t:'Green, green! Stretch like a tree!',tr:'Yeşil! Ağaç gibi uzan!',pic:'tree',mv:'stretch'},
  {t:'All the colours! Clap, clap, clap!',tr:'Bütün renkler! Alkış, alkış!',pic:'rainbow',mv:'clap'}]},
 {id:'a_fruit',unit:'u9',title:'Fruit Shake',tr:'Meyve dansı',pic:'banana',lines:[
  {t:'Shake, shake, shake the apple tree!',tr:'Elma ağacını salla!',pic:'apple',mv:'shake'},
  {t:'Peel, peel, peel a banana!',tr:'Muzu soy!',pic:'banana',mv:'stretch'},
  {t:'Squeeze, squeeze, squeeze an orange!',tr:'Portakalı sık!',pic:'orange',mv:'clap'},
  {t:'Yum, yum, yummy! I love fruit!',tr:'Mmm, çok lezzetli! Meyveyi severim!',pic:'strawberry',mv:'spin'}]}
];
