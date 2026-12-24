// kahraman.js — Sprint 5 (yeni plan): Kendi kahramanım + Drama sahnesi + Çiz bakalım (cihazda tanıma: tanima.js) + Umi çiziyor (ters tahmin) + kahramanın günlüğü.
// Görseller: studio-kahraman.js (gecikmeli; kostümlü Umi/Babi pozları S7–S11, hareket pozları S5, sahneler S5/S10). app.js adlarını doğrudan kullanır.
// Sakin teknoloji: süre, puan, "yanlış" yok. Ses kaydı yalnız ebeveyn açarsa (P.dramaRec) ve yalnız bu oturumda dinlenir; hiçbir yere gönderilmez, saklanmaz.
(function(){
  if(typeof P==='undefined')return;
  let kP=null;const kLoad=()=>window.BDS_KAHRAMAN?Promise.resolve():(kP=kP||new Promise((ok,no)=>{const s=document.createElement('script');s.src='studio-kahraman.js';s.onload=ok;s.onerror=()=>{kP=null;no()};document.head.appendChild(s)}));
  const K=()=>window.BDS_KAHRAMAN||{kost:{},hareket:{},sahne:{}};
  const NAMES=[['Star','Yıldız'],['Cloud','Bulut'],['Brave','Cesur'],['Sunny','Güneş'],['Tiny','Minik'],['Rocket','Roket'],['Bubble','Kabarcık'],['Pebble','Çakıl']];
  const KOST_TR={explorer:'Kâşif',chef:'Aşçı',astronaut:'Astronot',crown:'Taçlı',beach:'Plaj',gardener:'Bahçıvan',origami:'Origami',vet:'Veteriner',firefighter:'İtfaiyeci',conductor:'Makinist',winter:'Kışlık',storyteller:'Masalcı',umbrella:'Şemsiyeli',baker:'Fırıncı',clockmaker:'Saatçi',vet2:'Veteriner',seasons:'Mevsimci',quizhost:'Sunucu',engineer:'Mühendis',ecohero:'Doğa kahramanı',trafficguide:'Trafik rehberi',doctor:'Doktor',firefighter2:'İtfaiyeci',post:'Postacı',worldexp:'Dünya kâşifi',archaeo:'Arkeolog',curator:'Müze rehberi',timecap:'Zaman kaptanı',carnival:'Şenlik sunucusu',jubilee:'Taçlı şenlik',balloon:'Balon kaptanı',librarian:'Kütüphaneci',reader:'Masal okuyucu',puppeteer:'Kuklacı',tailor:'Terzi',toymaker:'Oyuncakçı',photo:'Fotoğrafçı',ranger:'Doğa rehberi'};
  const $k=id=>document.getElementById(id);
  const G=()=>{try{const p=typeof prof==='function'&&prof();return p&&p.m==='babi'?'babi':'umi'}catch(e){return 'umi'}};
  if(typeof KIDS!=='undefined')['kahraman'].forEach(k=>{if(!KIDS.includes(k))KIDS.push(k)});
  const hero=()=>P&&P.hero||null;
  const heroName=()=>{const h=hero();return h&&h.name?h.name:['Star','Yıldız']};
  // kahraman görseli: kostüm (SVG) ya da çocuğun resmi (küçültülmüş JPEG)
  function heroArt(cls){const h=hero();if(!h)return '';if(h.img)return `<img class="${cls||''}" alt="" src="${h.img}">`;const s=K().kost[h.k];return s?String(s).replace(/^<svg /,`<svg class="${cls||''}" aria-hidden="true" `):''}
  function heroUrl(){const h=hero();if(!h)return '';if(h.img)return h.img;const s=K().kost[h.k];return s?'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(String(s).replace(/^<svg /,'<svg xmlns="http://www.w3.org/2000/svg" ')):''}
  function heroCreation(){const u=heroUrl(),n=heroName();return u?{id:'hero_'+(pid||'p'),svgDataUrl:u,wordEn:n[0].toLowerCase(),wordTr:n[1],animType:'hop',motion:'hop',dominantColors:['#F2994A']}:null}
  function diary(en,tr){P.heroLog=P.heroLog||[];P.heroLog.unshift({d:dk(),en,tr});P.heroLog=P.heroLog.slice(0,30);save()}
  function learnW(id){if(!id||!byId(id))return;try{srsOk(id);const p=byId(id);heard(p.en,p.tr,'kahraman')}catch(e){}P.s5w=P.s5w||{};P.s5w[id]=(P.s5w[id]||0)+1;save()}

  // ---- ekran ----
  document.body.insertAdjacentHTML('beforeend',`<section class="scr" id="kahraman"><div class="hdr">${typeof MAPB!=='undefined'?MAPB:''}<h2>Kahramanım</h2></div>
    <div class="kh-top" id="khTop"></div><div class="kh-acts" id="khActs" role="group" aria-label="Kahraman etkinlikleri"></div>
    <div class="kh-play" id="khPlay" hidden></div><div class="kh-log" id="khLog"></div></section>`);

  function renderK(){if(!P)return;const h=hero(),n=heroName();
    $k('khTop').innerHTML=h?`<div class="kh-card"><span class="kh-art">${heroArt('kh-img')}</span><span class="kh-t"><b lang="en">${esc(n[0])}</b><small>${esc(n[1])}</small></span><button class="kh-edit" id="khEdit" aria-label="Kahramanı değiştir">${qBtn('✏️','Değiştir')}</button></div>`
      :`<button class="kh-new" id="khNew"><span aria-hidden="true">🦸</span><b>Kahramanını yap!</b></button>`;
    $k('khActs').innerHTML=[['drama','🎭','Sahne'],['kukla','🧸','Kukla'],['ciz','✏️','Çiz bakalım'],['umi','🖍️','Umi çiziyor']].map(([k,ic,tr])=>`<button class="kh-act" data-kact="${k}" aria-label="${tr}"><span aria-hidden="true">${ic}</span><b>${tr}</b></button>`).join('');
    const L=(P.heroLog||[]).slice(0,5);$k('khLog').innerHTML=L.length?`<h3>Kahramanımın günlüğü</h3><ul>${L.map(x=>`<li><b lang="en">${esc(x.en)}</b> <small>${esc(x.tr)}</small></li>`).join('')}</ul>`:'';
    if(!window.BDS_KAHRAMAN&&h&&!h.img)kLoad().then(()=>{if(scr==='kahraman')renderK()}).catch(()=>{})}

  // ---- kahraman yap: 1) görünüş (kostüm ya da kendi resmim) 2) ad ----
  let mk=null;
  function makeStart(){mk={};playOpen();kLoad().then(()=>{const ks=Object.keys(K().kost);let arts=[];try{arts=(gnL()||[]).slice(0,6)}catch(e){}
      $k('khPlay').innerHTML=`<div class="kh-ph"><b>Kahramanın kim olsun?</b>${closeBtn()}</div><div class="kh-grid">${ks.map(k=>`<button class="kh-opt" data-kost="${k}" aria-label="${esc((k.startsWith('umi')?'Umi':'Babi')+' '+(KOST_TR[k.split('_')[1]]||''))}">${String(K().kost[k]).replace(/^<svg /,'<svg aria-hidden="true" ')}</button>`).join('')}
        ${arts.map((a,i)=>`<button class="kh-opt kh-artopt" data-art="${i}" aria-label="Kendi resmim ${i+1}"><span class="kh-wait" aria-hidden="true">🖼️</span></button>`).join('')}</div>`;
      arts.forEach((a,i)=>{try{gnImg(a).then(im=>{const b=$k('khPlay').querySelector(`[data-art="${i}"]`);if(b&&im){b.innerHTML=`<img alt="" src="${im}">`;b.dataset.src=im}})}catch(e){}});
      guide('Who is your hero?','Kahramanın kim olsun? Birini seç ya da kendi resmini seç!')}).catch(()=>{})}
  function makeName(){$k('khPlay').innerHTML=`<div class="kh-ph"><b>Kahramanının adı ne olsun?</b>${closeBtn()}</div><div class="kh-names">${NAMES.map((n,i)=>`<button class="kh-name" data-kname="${i}" aria-label="${esc(n[1])}"><b lang="en">${n[0]}</b><small>${n[1]}</small></button>`).join('')}</div>`;guide('What is your hero name?','Kahramanının adı ne olsun?')}
  function shrink(src){return new Promise(ok=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),s=160/Math.max(im.width,im.height);c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.8))};im.onerror=()=>ok(null);im.src=src})}

  // ---- ortak oyun alanı ----
  const closeBtn=()=>`<button class="round" id="khClose" aria-label="Kapat">${qBtn('✕','Kapat')}</button>`;
  function playOpen(){$k('khPlay').hidden=false;$k('khActs').hidden=true;$k('khLog').hidden=true}
  function playClose(){stopRec();$k('khPlay').hidden=true;$k('khPlay').innerHTML='';$k('khActs').hidden=false;$k('khLog').hidden=false;CZ=null;UC=null;DR=null;renderK()}

  // ---- 1) Çiz bakalım: Umi bir kelime söyler, çocuk çizer; cihazda tanınır; asla "yanlış" denmez ----
  const EASY=['ball','sun','star','heart','house','tree','apple','balloon','moon','rain'];
  let CZ=null;
  function czWords(){const W=(window.Tanima&&Tanima.words)||[];return (age()<=4?EASY:W).filter(w=>byId(w))}
  function czStart(){if(!window.Tanima)return;CZ={n:0,last:null};playOpen();czRound()}
  function czRound(){const ws=czWords();const w=shuf(ws.filter(x=>x!==CZ.last))[0];CZ.last=w;CZ.w=w;CZ.st=[];const p=byId(w);
    $k('khPlay').innerHTML=`<div class="kh-ph"><span class="kh-ask"><b lang="en">Draw ${/^[aeiou]/.test(p.en)?'an':'a'} ${esc(p.en)}!</b><small>${esc(p.tr)} çiz!</small></span>${closeBtn()}</div>
      <canvas class="kh-cv" id="khCv" width="600" height="600" aria-label="Çizim alanı"></canvas><div class="kh-row"><button class="kh-b" id="khClr" aria-label="Sil">${qBtn('🧽','Sil')}</button><button class="kh-b kh-go" id="khDone" aria-label="Bitti">${qBtn('✓','Bitti')}</button></div><p class="kh-msg" id="khMsg" aria-live="polite"></p>`;
    czBind();guide(`Draw ${/^[aeiou]/.test(p.en)?'an':'a'} ${p.en}!`,`Bir ${p.tr} çiz!`)}
  function czBind(){const c=$k('khCv'),x=c.getContext('2d');x.lineCap=x.lineJoin='round';x.lineWidth=14;x.strokeStyle='#1d2a6b';let d=null;
    const pt=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
    c.addEventListener('pointerdown',e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(_){}d=[pt(e)];x.beginPath();x.moveTo(...d[0])});
    c.addEventListener('pointermove',e=>{if(!d)return;const q=pt(e);d.push(q);x.lineTo(...q);x.stroke()});
    const up=()=>{if(d&&d.length>1)CZ.st.push(d);d=null};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}
  function czJudge(){if(!CZ||!CZ.st.length){guide('Draw something!','Önce bir şey çiz!');return}const L=Tanima.recognize(CZ.st),p=byId(CZ.w),top=L.slice(0,3).map(x=>x.word);
    if(top.includes(CZ.w)){SFX.ok();learnW(CZ.w);$k('khMsg').textContent='Harika! '+p.tr+' = '+p.en;guide(`${/^[aeiou]/.test(p.en)?'An':'A'} ${p.en}! Wonderful!`,`Harika bir ${p.tr}!`);CZ.n++;
      if(CZ.n>=3){const n=heroName();diary(`${n[0]} drew pictures with me.`,`${n[1]} ile resimler çizdik.`);setTimeout(()=>{celebrate(()=>{});playClose()},1500)}else setTimeout(()=>{if(CZ)czRound()},1700);return}
    const g=byId(L[0]&&L[0].word);SFX.pop();$k('khMsg').textContent=g?`Ne güzel! Bana biraz ${g.tr} gibi geldi. Bir ${p.tr} daha çizelim mi?`:`Ne güzel! Bir ${p.tr} daha çizelim mi?`;
    guide(g?`How nice! It looks a bit like ${/^[aeiou]/.test(g.en)?'an':'a'} ${g.en}. Shall we draw ${/^[aeiou]/.test(p.en)?'an':'a'} ${p.en} again?`:`How nice! Let us try again.`,$k('khMsg').textContent)}

  // ---- 2) Umi çiziyor (ters tahmin): Umi şekli yavaş yavaş çizer, çocuk resimlerden bulur ----
  let UC=null;
  function ucStart(){if(!window.Tanima)return;UC={n:0,last:null};playOpen();ucRound()}
  function ucRound(){const ws=czWords(),w=shuf(ws.filter(x=>x!==UC.last))[0];UC.last=w;UC.w=w;UC.miss=0;const no=age()<=3?2:age()<=5?3:4;
    const opts=shuf([w,...shuf(ws.filter(x=>x!==w)).slice(0,no-1)]),T=Tanima.templates[w];
    const paths=T.map((s,i)=>`<path d="M${s.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}" style="animation-delay:${(i*0.9).toFixed(1)}s"/>`).join('');
    $k('khPlay').innerHTML=`<div class="kh-ph"><span class="kh-ask"><b lang="en">What am I drawing?</b><small>Ne çiziyorum?</small></span>${closeBtn()}</div>
      <svg class="kh-uc" viewBox="-6 -6 112 112" aria-hidden="true"><g fill="none" stroke="#1d2a6b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" pathLength="1">${paths}</g></svg>
      <div class="kh-opts">${opts.map(id=>`<button class="kh-o" data-uco="${id}" data-pic="${id}" aria-label="${esc(byId(id).tr)}">${svgOf(byId(id))}</button>`).join('')}</div>`;
    $k('khPlay').querySelectorAll('.kh-uc path').forEach(p=>{try{const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L}catch(e){}});
    $k('khPlay').querySelectorAll('[data-pic]').forEach(e=>{try{paintWith(e,defaultFill(byId(e.dataset.pic)))}catch(x){}});guide('What am I drawing?','Ne çiziyorum? Bil bakalım!')}
  function ucPick(id,b){if(!UC)return;const p=byId(UC.w);
    if(id===UC.w){SFX.ok();learnW(id);b.classList.add('ok');guide(`Yes! ${/^[aeiou]/.test(p.en)?'An':'A'} ${p.en}!`,`Evet! ${cap(p.tr)}!`);UC.n++;
      if(UC.n>=3){const n=heroName();diary(`Umi drew and ${n[0]} guessed.`,`Umi çizdi, ${n[1]} bildi.`);setTimeout(()=>{celebrate(()=>{});playClose()},1500)}else setTimeout(()=>{if(UC)ucRound()},1500);return}
    UC.miss++;SFX.pop();b.classList.add('no');setTimeout(()=>b.classList.remove('no'),500);guide('Look again!','Bir daha bak, çizgiler ne anlatıyor?');
    if(UC.miss>=2){const r=$k('khPlay').querySelector(`[data-uco="${UC.w}"]`);if(r)r.classList.add('hint')}}

  // ---- 3) Drama sahnesi: Umi bir rolü, çocuğun kahramanı diğerini oynar; hareket komutları; sonunda perde + alkış ----
  // satır: u = Umi söyler; h = sıra kahramanda (yaşa göre: a 3–4, b 5, c 6–7; ch = 6–7 için iki seçenek); m = hareket (Umi pozu)
  const SCENES=[
    {id:'ocean',ic:'🌊',tr:'Deniz kenarında',bg:'beach',L:[
      {u:['Hello! I am Umi. Who are you?','Merhaba! Ben Umi. Sen kimsin?']},
      {h:{a:['Hello!','Merhaba!'],b:['Hello, Umi!','Merhaba Umi!'],c:['Hello, Umi! I am {n}.','Merhaba Umi! Ben {t}.']}},
      {u:['Look! A big whale!','Bak! Kocaman bir balina!'],w:'whale'},
      {h:{a:['Whale!','Balina!'],b:['Hello, whale!','Merhaba balina!'],ch:[['Hello, whale! You are big.','Merhaba balina! Çok büyüksün.'],['Bye bye, whale! See you soon.','Hoşça kal balina! Görüşürüz.']]}},
      {m:'dance',say:['Let us dance like the waves!','Dalgalar gibi dans edelim!']},
      {u:['Thank you, {n}! What a lovely day!','Teşekkürler {t}! Ne güzel bir gün!']}]},
    {id:'dino',ic:'🦕',tr:'Dinozor vadisi',bg:'story',L:[
      {u:['Shh… I hear something!','Şşş… Bir ses duyuyorum!']},
      {m:'jump',say:['Stomp, stomp! Jump like a dinosaur!','Güm güm! Dinozor gibi zıpla!']},
      {h:{a:['Dinosaur!','Dinozor!'],b:['I see a dinosaur!','Bir dinozor görüyorum!'],ch:[['I see a dinosaur! It is big.','Bir dinozor görüyorum! Çok büyük.'],['Hello, dinosaur! Are you friendly?','Merhaba dinozor! Dost musun?']]}},
      {u:['It is a friendly dinosaur! It wants to play.','Dost bir dinozor! Oynamak istiyor.'],w:'trex'},
      {m:'stretch',say:['Stretch up high like a long neck!','Uzun boyunlu gibi yukarı uzan!']},
      {h:{a:['Bye bye!','Hoşça kal!'],b:['Bye bye, dinosaur!','Hoşça kal dinozor!'],c:['Bye bye, dinosaur! See you tomorrow.','Hoşça kal dinozor! Yarın görüşürüz.']}}]},
    {id:'party',ic:'🎉',tr:'Kasaba şenliği',bg:'music',L:[
      {u:['Welcome to the town party!','Kasaba şenliğine hoş geldin!']},
      {m:'sing',say:['Let us sing! La la la!','Şarkı söyleyelim! La la la!']},
      {h:{a:['Sing!','Şarkı!'],b:['I can sing!','Şarkı söyleyebilirim!'],c:['I can sing! La la la!','Şarkı söyleyebilirim! La la la!']}},
      {m:'jump',say:['Jump! Jump! Jump!','Zıpla! Zıpla! Zıpla!']},
      {h:{a:['Yay!','Yaşasın!'],b:['Thank you, Umi!','Teşekkürler Umi!'],ch:[['Thank you, Umi! This is fun.','Teşekkürler Umi! Çok eğlenceli.'],['Let us dance again!','Hadi yine dans edelim!']]}},
      {u:['What a show! Take a bow, {n}!','Ne gösteri ama! Selam ver {t}!']}]}];
  const fillN=s=>{const n=heroName();return s.replace('{n}',n[0]).replace('{t}',n[1])};
  let DR=null;
  function drPick(){playOpen();$k('khPlay').innerHTML=`<div class="kh-ph"><b>Hangi sahne?</b>${closeBtn()}</div><div class="kh-scenes">${SCENES.map(s=>`<button class="kh-sc" data-drs="${s.id}" aria-label="${esc(s.tr)}"><span aria-hidden="true">${s.ic}</span><b>${esc(s.tr)}</b></button>`).join('')}</div>`;
    guide('Which show shall we play?','Hangi sahneyi oynayalım?')}
  function drStart(id){const S=SCENES.find(x=>x.id===id);if(!S)return;DR={S,i:0,said:[]};kLoad().then(()=>{if(!DR)return;startRec();drLine()}).catch(()=>{DR&&drLine()})}
  function drStage(inner){const bg=K().sahne[DR.S.bg]||'',g=G(),hp=heroArt('kh-hero');
    return `<div class="kh-ph"><span class="kh-ask"><b>${DR.S.ic} ${esc(DR.S.tr)}</b></span>${closeBtn()}</div><div class="kh-stage"><span class="kh-bg" aria-hidden="true">${String(bg).replace(/^<svg /,'<svg preserveAspectRatio="xMidYMid slice" ')}</span>
      <span class="kh-guide" aria-hidden="true">${DR.pose||''}</span>${hp?`<span class="kh-me" aria-hidden="true">${hp}</span>`:''}</div>${inner}`}
  function drLine(){if(!DR)return;const S=DR.S,l=S.L[DR.i];if(!l)return drEnd();const g=G();DR.pose='';
    if(l.u){DR.pose=((window.BDS_KASABA||{}).guide||{})[g+'_wave']||'';$k('khPlay').innerHTML=drStage(`<p class="kh-line"><b lang="en">${esc(fillN(l.u[0]))}</b><small>${esc(fillN(l.u[1]))}</small></p><button class="kh-b kh-go" id="drNext" aria-label="Devam">${qBtn('▶','Devam')}</button>`);
      guide(fillN(l.u[0]),fillN(l.u[1]));if(l.w)learnW(l.w);return}
    if(l.m){const k=g+'_'+l.m,alt=Object.keys(K().hareket).find(x=>x.endsWith('_'+l.m));DR.pose=K().hareket[k]||K().hareket[alt]||'';
      $k('khPlay').innerHTML=drStage(`<p class="kh-line"><b lang="en">${esc(l.say[0])}</b><small>${esc(l.say[1])}</small></p><button class="kh-b kh-go" id="drNext" aria-label="Yaptım">${qBtn('✓','Yaptım!')}</button>`);guide(l.say[0],l.say[1]);return}
    if(l.h){DR.pose=((window.BDS_KASABA||{}).guide||{})[g+'_point']||'';const a=age(),H=l.h;let opts=a>=6&&H.ch?H.ch:[a<=4?H.a:a===5?(H.b||H.a):(H.c||H.b||H.a)];opts=opts.map(o=>[fillN(o[0]),fillN(o[1])]);DR.opts=opts;
      $k('khPlay').innerHTML=drStage(`<p class="kh-turn">Sıra sende!</p><div class="kh-says">${opts.map((o,i)=>`<button class="kh-say" data-drsay="${i}" aria-label="${esc(o[1])}"><span aria-hidden="true">🎤</span><b lang="en">${esc(o[0])}</b><small>${esc(o[1])}</small></button>`).join('')}</div>`);
      guide(opts.length>1?'Your turn! Choose one and say it.':'Your turn! Say: '+opts[0][0],opts.length>1?'Sıra sende! Birini seç ve söyle.':'Sıra sende! Söyle: '+opts[0][0])}}
  function drSay(i){const o=DR&&DR.opts&&DR.opts[i];if(!o)return;SFX.pop();say(o[0]);DR.said.push(o[0]);try{heard(o[0],o[1],'drama')}catch(e){}setTimeout(()=>{if(DR){DR.i++;drLine()}},1400)}
  function drEnd(){const n=heroName(),S=DR.S;SFX.win();diary(`${n[0]} played on stage: ${S.tr}.`,`${n[1]} sahnede oynadı: ${S.tr}.`);
    const au=REC.url?`<button class="kh-b" id="drPlayRec" aria-label="Gösterimizi dinle">${qBtn('🔊','Gösterimizi dinle')}</button>`:'';
    $k('khPlay').innerHTML=`<div class="kh-ph"><b>${S.ic} ${esc(S.tr)}</b>${closeBtn()}</div><div class="kh-curtain" aria-hidden="true"><span></span><span></span></div><p class="kh-line"><b lang="en">Bravo, ${esc(n[0])}!</b><small>Alkışlar sana! 👏</small></p>${au}`;
    guide(`Bravo, ${n[0]}! What a show!`,`Bravo ${n[1]}! Ne gösteri ama!`);stopRec();DR=null}
  // ses kaydı: yalnız ebeveyn açtıysa; bellekte, bu oturumda dinlenir
  const REC={r:null,chunks:[],url:null};
  function startRec(){REC.url&&URL.revokeObjectURL(REC.url);REC.url=null;if(!P.dramaRec||!navigator.mediaDevices||typeof MediaRecorder==='undefined')return;
    navigator.mediaDevices.getUserMedia({audio:true}).then(st=>{if(!DR){st.getTracks().forEach(t=>t.stop());return}REC.chunks=[];const r=new MediaRecorder(st);REC.r=r;r.ondataavailable=e=>REC.chunks.push(e.data);
      r.onstop=()=>{st.getTracks().forEach(t=>t.stop());if(REC.chunks.length){REC.url=URL.createObjectURL(new Blob(REC.chunks,{type:r.mimeType||'audio/webm'}));const b=$k('drPlayRec');if(!b){const c=$k('khPlay').querySelector('.kh-curtain');if(c)c.insertAdjacentHTML('afterend',`<button class="kh-b" id="drPlayRec" aria-label="Gösterimizi dinle">${qBtn('🔊','Gösterimizi dinle')}</button>`)}}};r.start()}).catch(()=>{})}
  function stopRec(){try{if(REC.r&&REC.r.state!=='inactive')REC.r.stop()}catch(e){}REC.r=null}

  // ---- tıklamalar ----
  $('kahraman').addEventListener('click',e=>{const t=e.target;
    if(t.closest('#khClose')){SFX.tap();playClose();return}
    if(t.closest('#khNew')||t.closest('#khEdit')){SFX.tap();makeStart();return}
    const ko=t.closest('[data-kost]');if(ko){SFX.pop();mk={k:ko.dataset.kost};makeName();return}
    const ao=t.closest('[data-art]');if(ao){if(!ao.dataset.src)return;SFX.pop();shrink(ao.dataset.src).then(im=>{if(!im)return;mk={img:im};makeName()});return}
    const nm=t.closest('[data-kname]');if(nm&&mk){const n=NAMES[+nm.dataset.kname];P.hero=Object.assign({},mk,{name:n,t:Date.now()});save();SFX.win();
      diary(`My hero ${n[0]} is here!`,`Kahramanım ${n[1]} geldi!`);guide(`Hello, ${n[0]}!`,`Merhaba ${n[1]}! Artık masallarda ve kasabada seninle.`);playClose();return}
    const a=t.closest('[data-kact]');if(a){SFX.tap();const k=a.dataset.kact;if(k==='kukla')return show('kukla');if(k==='ciz')return czStart();if(k==='umi')return ucStart();if(!hero())return makeStart();return drPick()}
    if(t.closest('#khClr')&&CZ){SFX.tap();CZ.st=[];const c=$k('khCv');c.getContext('2d').clearRect(0,0,c.width,c.height);$k('khMsg').textContent='';return}
    if(t.closest('#khDone')){czJudge();return}
    const uo=t.closest('[data-uco]');if(uo){ucPick(uo.dataset.uco,uo);return}
    const ds=t.closest('[data-drs]');if(ds){SFX.tap();drStart(ds.dataset.drs);return}
    if(t.closest('#drNext')&&DR){SFX.tap();DR.i++;drLine();return}
    const sy=t.closest('[data-drsay]');if(sy){drSay(+sy.dataset.drsay);return}
    if(t.closest('#drPlayRec')&&REC.url){try{new Audio(REC.url).play()}catch(x){}return}});
  SHOW_HOOKS.push(id=>{if(id==='kahraman'){playClose();renderK()}else if(scr!=='kahraman')stopRec();if(id==='hub')hubBits();if(id==='parent')parBits()});

  // ---- kasaba: kahraman kartı + kahraman Umi'nin yanında yürür ----
  function hubBits(){if(!P)return;const at=$('hubTema')||$('hubHero');if(!at)return;let c=$('hubKahraman');if(!c){at.insertAdjacentHTML('afterend','<button class="hub-kh" id="hubKahraman"></button>');c=$('hubKahraman')}
    const h=hero(),n=heroName();c.setAttribute('aria-label',h?'Kahramanım '+n[1]:'Kahramanını yap');
    const draw=()=>{c.innerHTML=`<span class="hk-i" aria-hidden="true">${h?heroArt('hk-img')||'🦸':'🦸'}</span><span class="hk-t"><small>${h?'Kahramanım':'Yeni!'}</small><b>${h?esc(n[1]):'Kahramanını yap'}</b></span><span class="hk-a" aria-hidden="true">🎭 ✏️</span>`;
      const tg=document.querySelector('#hubPortals .town-g');if(tg&&h&&!document.querySelector('#hubPortals .town-h')){const a=heroArt('');if(a)tg.insertAdjacentHTML('afterend',`<span class="town-h" aria-hidden="true" style="left:calc(${tg.style.left} + 9%);top:${tg.style.top}">${a}</span>`)}};
    draw();if(h&&!h.img&&!window.BDS_KAHRAMAN)kLoad().then(()=>{if(scr==='hub')draw()}).catch(()=>{})}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#hubKahraman')){SFX.tap();show('kahraman')}});

  // ---- masallar: kahraman kendiliğinden masala girer (çocuk başka canlı seçmediyse) ----
  if(typeof openPtale==='function'){const _op=openPtale;openPtale=function(id,o={}){try{if(!o.hero&&hero()){const c=heroCreation();if(c)o=Object.assign({},o,{hero:c})}}catch(e){}return _op(id,o)}}

  // ---- ebeveyn: Gelişim'de "çizerek ve konuşarak öğrendiği kelimeler" + günlük; Plan'da drama ses kaydı izni ----
  function parBits(){const g=document.querySelector('#parent .card[data-pt="gel"]');if(g&&!$('pS5')){g.insertAdjacentHTML('beforebegin','<div class="card" id="pS5" data-pt="gel"></div>')}
    const c=$('pS5');if(c){const W=Object.keys(P.s5w||{}).map(byId).filter(Boolean),L=(P.heroLog||[]).slice(0,5);
      c.innerHTML=`<h3>Çizerek ve oynayarak öğrendikleri</h3><p class="small">${W.length?W.map(p=>esc(p.en)+' ('+esc(p.tr)+')').join(', '):'Henüz yok: Kahramanım → Çiz bakalım, Umi çiziyor, Sahne.'}</p>${L.length?`<p class="small"><b>Kahramanın günlüğü:</b></p><ul class="small">${L.map(x=>`<li>${esc(x.tr)}</li>`).join('')}</ul>`:''}`}
    const pl=document.querySelector('#parent .card[data-pt="plan"]:not(#pTema)');if(pl&&!$('pDrRec'))pl.insertAdjacentHTML('beforebegin',`<div class="card" id="pDrRec" data-pt="plan"><h3>Sahne: ses kaydı</h3><div class="seg" id="pDrRecS"></div><p class="small">Açıksa çocuğun sahne gösterisi sonunda kendi sesiyle dinlenebilir. Kayıt yalnız bu cihazda, yalnız o an tutulur; saklanmaz, hiçbir yere gönderilmez.</p></div>`);
    const s=$('pDrRecS');if(s)s.innerHTML=[[0,'Kapalı'],[1,'Açık']].map(([k,t])=>`<button data-drrec="${k}"${(!!P.dramaRec)===!!k?' class="sel"':''}>${t}</button>`).join('')}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-drrec]');if(!b)return;SFX.tap();P.dramaRec=b.dataset.drrec==='1'?1:0;save();parBits()});
  window.BDS_KAHRAMAN_API={hero,heroCreation,heroUrl,SCENES,czWords,renderK,learnW};
})();
