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
