// "Yaşayan Bobo": dokununca verdiği tepkiler, keşifle açılan dolap ve günün saatine göre ruh hali.
// Yalnızca veri ve karar mantığı burada; çizim, ses ve kayıt app.js'te. Para, puan, sayaç yok:
// her aksesuar çocuğun gerçekten yaptığı bir şeyin ödülü ve Bobo bunu söyleyerek takar.
(function(){
  'use strict';
  // dokununca: aynı tepki art arda gelmez
  const TICKLE=[
    {k:'giggle',en:'Hehe, that tickles!',tr:'Hihi, gıdıklanıyorum!'},
    {k:'wave',en:'Hello, my friend!',tr:'Merhaba arkadaşım!'},
    {k:'jump',en:'Boing! Look how high I jump!',tr:'Hop! Bak ne yükseğe zıplıyorum!'},
    {k:'spin',en:'Wheee! I am spinning!',tr:'Vııı! Dönüyorum!'},
    {k:'peek',en:'Peekaboo! Where am I?',tr:'Ce-e! Neredeyim?'},
    {k:'sneeze',en:'Ah, ah, achoo! Oops!',tr:'Hapşu! Çok yaşa bana!'},
    {k:'hug',en:'A big bear hug for you!',tr:'Sana kocaman bir ayı sarılması!'}];
  const LAUGH={k:'laugh',en:'Hahaha! Stop, stop! That tickles so much!',tr:'Hahaha! Dur dur! Çok gıdıklanıyorum!'};
  const TIRED={k:'tired',en:"Phew! I'm all giggled out. Let's play!",tr:'Of, çok güldüm! Hadi oynayalım!',point:true};
  const BURST_MS=1500,QUIET_MS=20000,LAUGH_N=3,TIRED_N=6;

  // st: bellekteki dokunma durumu {t:[zamanlar], n, last, laughed}; kaydedilmez
  function tap(st,now,rnd){
    rnd=rnd||Math.random;
    if(st.t.length&&now-st.t[st.t.length-1]>QUIET_MS){st.n=0;st.laughed=false}
    st.t=st.t.filter(x=>now-x<BURST_MS);st.t.push(now);st.n++;
    if(st.n>=TIRED_N){st.n=0;st.t=[];st.laughed=false;st.last=TIRED.k;return TIRED}
    if(st.t.length>=LAUGH_N&&!st.laughed){st.laughed=true;st.last=LAUGH.k;return LAUGH}
    if(st.t.length<LAUGH_N)st.laughed=false;
    const pool=TICKLE.filter(x=>x.k!==st.last),r=pool[Math.floor(rnd()*pool.length)];st.last=r.k;return r}

  // dolap: her eşya bir etkinliğe bağlı (c: sayaç adı, n: kaç kez). ic: 3-4 yaş için yazısız ipucu
  const ITEMS=[
    {id:'astro',s:'t',en:'astronaut helmet',tr:'astronot kaskı',c:'story',n:1,ic:'📖',hint:'Bir masal bitir',he:'Finish a story',
      why:{en:'An astronaut helmet, because you finished a story!',tr:'Bir masal bitirdin, sana astronot kaskı buldum!'}},
    {id:'sunglasses',s:'e',en:'sunglasses',tr:'güneş gözlüğü',c:'game',n:1,ic:'🎮',hint:'Bir oyun oyna',he:'Play a game',
      why:{en:'Cool sunglasses, because you played a game!',tr:'Oyun oynadın, işte havalı gözlük!'}},
    {id:'beret',s:'t',en:"painter's beret",tr:'ressam beresi',c:'art',n:3,ic:'🎨',hint:'Üç resim boya',he:'Paint three pictures',
      why:{en:"A painter's beret, because you painted so much!",tr:'Çok güzel boyadın, sana ressam beresi!'}},
    {id:'scarf',s:'n',en:'scarf',tr:'atkı',c:'value',n:1,ic:'💛',hint:'Bir iyilik sayfası bitir',he:'Finish a kindness page',
      why:{en:'A cosy scarf, because you were so kind!',tr:'Çok iyi kalpliydin, sana sıcacık atkı!'}},
    {id:'wizard',s:'t',en:'wizard hat',tr:'sihirbaz şapkası',c:'look',n:1,ic:'🔍',hint:'Resmini Bobo\'ya göster',he:'Show Bobo your drawing',
      why:{en:'A wizard hat, because you showed me your drawing!',tr:'Bana resmini gösterdin, sihirbaz şapkası senin!'}},
    {id:'partyhat',s:'t',en:'party hat',tr:'parti şapkası',c:'days',n:2,ic:'👋',hint:'Başka bir gün yine gel',he:'Come back another day',
      why:{en:'A party hat, because you came back to play!',tr:'Yine geldin! Bu parti şapkası senin!'}},
    {id:'cap',s:'t',en:'cap',tr:'kasket',c:'game',n:5,ic:'🕹️',hint:'Beş oyun oyna',he:'Play five games',
      why:{en:'A cap, because you love to play!',tr:'Oyunları çok seviyorsun, işte kasket!'}},
    {id:'bowtie',s:'n',en:'bow tie',tr:'papyon',c:'art',n:8,ic:'🖌️',hint:'Sekiz resim boya',he:'Paint eight pictures',
      why:{en:'A bow tie, because you are a real artist!',tr:'Gerçek bir sanatçısın, işte papyon!'}},
    {id:'crown',s:'t',en:'crown',tr:'taç',c:'days',n:5,ic:'📅',hint:'Beş farklı günde oyna',he:'Play on five different days',
      why:{en:'A crown, because we played on five days!',tr:'Beş gün birlikte oynadık, sana bir taç!'}}];
  const item=id=>ITEMS.find(x=>x.id===id);
  // sayaçlara göre yeni açılan eşyalar (sırayla)
  const check=(c,have)=>ITEMS.filter(x=>!have.includes(x.id)&&(c[x.c]||0)>=x.n).map(x=>x.id);

  // ruh hali: önce son yapılan etkinliği hatırlar (başka bir gün yapıldıysa), yoksa günün saatine göre
  const MEM={
    story:{en:'I still think about our last story!',tr:'Son masalımız hâlâ aklımda!'},
    art:{en:'I still remember your beautiful picture!',tr:'Senin güzel resmin hâlâ aklımda!'},
    game:{en:'That game was so much fun! Again?',tr:'O oyun çok eğlenceliydi! Yine oynayalım mı?'}};
  const TIME={
    morning:{k:'stretch',en:'Good morning! Mmm, what a big stretch!',tr:'Günaydın! Oh, ne güzel gerindim!'},
    day:{k:'wave',en:'Hello! What a lovely day to play!',tr:'Merhaba! Oynamak için ne güzel bir gün!'},
    evening:{k:'yawn',en:"Yawn! I'm a little sleepy. One calm game?",tr:'Hıım, biraz uykum geldi. Sakin bir oyun mu?'}};
  function mood(min,last,today){
    if(last&&last.d&&last.d!==today&&MEM[last.k])return Object.assign({k:'wave'},MEM[last.k]);
    if(min>=19*60+30||min<6*60)return TIME.evening;
    if(min<11*60)return TIME.morning;
    return TIME.day}

  const allLines=()=>[...TICKLE,LAUGH,TIRED,...ITEMS.map(x=>x.why),...ITEMS.map(x=>({en:x.he,tr:x.hint})),...Object.values(MEM),...Object.values(TIME),
    {en:'My wardrobe',tr:"Bobo'nun Dolabı"},{en:'Look! I found something!',tr:'Bak! Bir şey buldum!'}].map(x=>({en:x.en,tr:x.tr}));

  window.BoboLife={TICKLE,LAUGH,TIRED,ITEMS,item,tap,check,mood,allLines,BURST_MS,LAUGH_N,TIRED_N};
})();
