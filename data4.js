// Yaş dünyaları: her yaş için içerik, arayüz ve pedagojik hedefler
// Yaş bantları MEB okul öncesi programındaki 36–48, 48–60, 60–72 ay ayrımını izler.
const AGEP={
 3:{world:'Minikler',months:'36–48 ay',mascot:'chick',color:'#ff7a45',
   hello:'Minikler dünyasına hoş geldin!',focus:'Renkleri tanıyorum',
   subs:['pets','farm','sea','fruits','veg','sweets','family','body','land','toys','clothes','weather','plants','shapes','numbers'],maxR:5,maxNum:3,
   pal:['red','yellow','blue','green','orange','pink'],custom:false,cols:2,word:'listen',talesMax:3,
   at:['free','mix','photo','gallery'],fam:['talk','voice','hunt'],
   changes:['Büyük ve sade resimler: en fazla 5 bölge','Tek dokunuşla boyama, 6 temel renk','Gündelik, somut kategoriler: hayvanlar, meyveler, ailem, oyuncaklar','Kelimeyi dinle: yazı yerine ses ve resim öne çıkar','Kısa masallar (3 yaş masalları)'],
   goals:[['Dil','Renk ve nesne adlarını söyler; 2–3 kelimelik cümleler kurar'],['İnce motor','Kalemi avuçla tutar, dokunarak ve karalayarak boyar'],['Bilişsel','Temel renkleri ve 1–3 nesneyi eşleştirir'],['Sosyal-duygusal','Sevindiğini, üzüldüğünü söyler; sırayla oynamaya başlar']]},
 4:{world:'Meraklılar',months:'48–60 ay',mascot:'teddy',color:'#ff5a4e',
   hello:'Meraklılar dünyasına hoş geldin!',focus:'Kelimeleri öğreniyorum',
   subs:['pets','farm','wild','sea','birds','bugs','fruits','veg','breakfast','sweets','drinks','family','body','land','air','water','rooms','kitchen','bath','toys','clothes','weather','plants','sky','beach','party','shapes','numbers'],maxR:7,maxNum:5,
   pal:['red','orange','yellow','green','blue','purple','pink','brown'],custom:false,cols:2,word:'word',talesMax:4,
   at:['free','mix','dots','pix','lines','photo','gallery'],fam:['talk','voice','hunt','duel'],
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
const TCAT=[{id:'all',tr:'Hepsi'},{id:'bobo',tr:'Bobo ile değerler'},{id:'ezop',tr:'Ezop masalları'},{id:'klasik',tr:'Dünya klasikleri'},{id:'turk',tr:'Türk masalları'}];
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
 {id:'m6k1',age:6,g:'k',name:'Robiş',base:'robot',a:[['bow',208,92,1,20,'#ec407a']]},
 {id:'m6k2',age:6,g:'k',name:'Lale',base:'bunny',a:[['glasses',150,172,1,0,'#8e24aa'],['bow',150,92,.85,0,'#f06292']]},
 {id:'m6e1',age:6,g:'e',name:'Robi',base:'robot',a:[['bowtie',150,264,.95,0,'#fb8c00']]},
 {id:'m6e2',age:6,g:'e',name:'Gıdık',base:'monster',a:[['cap',150,58,1.05,-8,'#43a047']]},
 // 7 yaş · 1. sınıf
 {id:'m7k1',age:7,g:'k',name:'Ayla',base:'astro',a:[['bow',208,70,1.05,20,'#f06292']]},
 {id:'m7k2',age:7,g:'k',name:'Işıl',base:'unicorn',a:[['glasses',150,160,1,0,'#ec407a']]},
 {id:'m7e1',age:7,g:'e',name:'Kaan',base:'astro',a:[['bowtie',150,268,.8,0,'#1e88e5']]},
 {id:'m7e2',age:7,g:'e',name:'Rex',base:'dino',a:[['glasses',150,150,1,0,'#1d2a6b']]}
];
const mascotSvg=m=>{const b=AVATARS.find(x=>x.id===m.base);return (b?b.svg:'')+m.a.map(([t,x,y,s,r,c])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${MSK_ACC[t](c)}</g>`).join('')};
const mascotsFor=(age,g)=>MASCOTS.filter(m=>m.age===age&&(!g||m.g===g));
