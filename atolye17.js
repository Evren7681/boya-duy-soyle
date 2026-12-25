// atolye17.js — Sprint 17 "Düzen, derinlik ve hız" (tasarım seçimi Claude'a bırakıldı; 6 uzman gözüyle).
//  · S17-2 Kasaba Bilmecesi: ana ekranda günde bir kez, çocuğun kendi anısından tek soru ("Kirpi hangisi? Onun fotoğrafını çekmiştin!").
//    Resimli seçenekler (3–4 yaş 2, 5–7 yaş 3); ilk yanlışta doğru seçenek parlar (hatasız öğrenme). Doğru cevap kelimeyi aralıklı tekrara yazar.
//    Kaynaklar: Müzem (BDS_AT14), Doğa Albümü (BDS_AT15), tamir edilen oyuncaklar (BDS_AT16). Anı yoksa kart çıkmaz.
//  · B Aile Görev Kartı (ebeveyn paneli, Plan): haftada bir ekran dışı görev, son gidilen atölyeye bağlı; "Yaptık" → İyilik Ağacı'na yaprak.
(function(){
  const A7=window.BDS_AT7;if(!A7||typeof P==='undefined')return;const H=A7.h;const $a=id=>document.getElementById(id);
  const st=()=>{if(!P)return {};P.at17=P.at17||{};return P.at17};
  const day=()=>Math.floor(Date.now()/864e5);
  // ---------- S17-2 Kasaba Bilmecesi (Sprint 18: Postane renkleri, Şenlik eşyaları, okunan kitaplar, 5–7 yaşta boyanan resimler; az sorulan öne) ----------
  const COLS={red:['kırmızı','#e8453c'],blue:['mavi','#2f6fd6'],yellow:['sarı','#f2c21b'],green:['yeşil','#2e9d57'],purple:['mor','#8a4fd1']};
  const dot=k=>{const c=COLS[k];return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="14" y="20" width="72" height="66" rx="10" fill="${c?c[1]:'#ccc'}" stroke="#1d2a6b" stroke-width="5"/><path d="M14 30 50 56 86 30" fill="none" stroke="#fffdf7" stroke-width="5" stroke-linejoin="round"/></svg>`};
  const pic=id=>{try{const p=byId(id);return p?svgOf(p):''}catch(e){return ''}};
  function bookList(){let X=[];try{X=window.BDS_EXTRA_BOOKS?BDS_EXTRA_BOOKS():[]}catch(e){}return X.concat(typeof STORIES!=='undefined'?STORIES:[]).filter(b=>b&&b.id&&b.cover&&byId(b.cover))}
  function pool(){const out=[];const add=(src,k,en,tr,L,ico)=>out.push({src,k,en,tr,L,ico});
    try{const A=window.BDS_AT14;if(A&&A.FOS){const FL=A.FOS.map(x=>({k:x[0],en:x[1],tr:x[2]}));(A.st().mz||[]).forEach(k=>{const f=FL.find(x=>x.k===k);if(f)add('muze',k,f.en,f.tr,FL)});
      const CL=Object.keys(COLS).map(k=>({k,en:k,tr:COLS[k][0]}));(A.st().pc||[]).forEach(k=>{const f=CL.find(x=>x.k===k);if(f)add('posta',k,f.en,f.tr,CL,dot)});
      const BL=bookList().map(b=>{const c=byId(b.cover);return {k:b.id,en:c.en,tr:c.tr,cover:b.cover}}).filter((b,i,a)=>a.findIndex(x=>x.en===b.en)===i),rd=A.st().rd||{};
      Object.keys(rd).forEach(id=>{const f=BL.find(x=>x.k===id);if(f)add('kitap',id,f.en,f.tr,BL,k=>{const b=BL.find(x=>x.k===k);return `<span class="hq-book">${b?pic(b.cover):''}</span>`})})}}catch(e){}
    try{const A=window.BDS_AT15;if(A&&A.AN){const AL=A.AN.map(x=>({k:x[0],en:x[1],tr:x[2]}));(A.st().al||[]).forEach(k=>{const f=AL.find(x=>x.k===k);if(f)add('foto',k,f.en,f.tr,AL)})}}catch(e){}
    try{const A=window.BDS_AT16;if(A&&A.TOYS){const TL=A.TOYS.map(t=>({k:t.k,en:t.en,tr:t.tr})),seen={};(A.st().fx||[]).forEach(x=>{if(seen[x.k])return;seen[x.k]=1;add('tamir',x.k,x.en,x.tr,TL)});
      if(A.IT){const IL=A.IT.map(x=>({k:x[0],en:x[1],tr:x[2]}));(A.st().si||[]).forEach(k=>{const f=IL.find(x=>x.k===k);if(f)add('senlik',k,f.en,f.tr,IL)})}}}catch(e){}
    try{if(!young()&&typeof PICS!=='undefined'){const PL=PICS.filter(p=>p.th!=='numbers'&&p.th!=='letters').map(p=>({k:p.id,en:p.en,tr:p.tr})),done=(P.done||[]).filter(id=>PL.some(x=>x.k===id)).slice(-12);
      done.forEach(id=>{const f=PL.find(x=>x.k===id);add('boya',id,f.en,f.tr,PL,pic)})}}catch(e){}
    // Sprint 19 (B): kardeşin son 4 günlük anısı (aynı cihaz, bds_sibmem)
    try{const LS={muze:window.BDS_AT14&&BDS_AT14.FOS,foto:window.BDS_AT15&&BDS_AT15.AN,tamir:window.BDS_AT16&&BDS_AT16.TOYS&&BDS_AT16.TOYS.map(t=>[t.k,t.en,t.tr])};
      const S=JSON.parse(localStorage.getItem('bds_sibmem')||'[]').filter(x=>x&&x.p!==pid&&x.t>Date.now()-4*864e5&&x.n&&LS[x.k]),seen={};
      S.forEach(x=>{if(seen[x.a])return;seen[x.a]=1;const L=LS[x.k].map(y=>({k:y[0],en:y[1],tr:y[2]})),f=L.find(y=>y.k===x.a);if(f){add('kardes',f.k,f.en,f.tr,L);out[out.length-1].sub=x.k;out[out.length-1].name=String(x.n).slice(0,14)}})}catch(e){}
    return out}
  const QT={muze:['You found it in the museum!','Onu müzede bulmuştun!'],foto:['You took its photo!','Onun fotoğrafını çekmiştin!'],tamir:['You fixed it!','Onu tamir etmiştin!'],
    senlik:['You put it in your carnival!','Onu şenliğine koymuştun!'],boya:['You colored it!','Onu sen boyamıştın!']};
  function qText(it){if(it.src==='posta')return [`Where is ${it.en}? You took letters to the ${it.en} door!`,`${cap(it.tr)} hangisi? ${cap(it.tr)} kapıya mektup götürmüştün!`];
    if(it.src==='kardes'){const V={muze:['found it in the museum','onu müzede buldu'],foto:['took its photo','onun fotoğrafını çekti'],tamir:['fixed it','onu tamir etti']}[it.sub]||['saw it','onu gördü'];
      return [`Where is the ${it.en}? ${it.name} ${V[0]}!`,`${cap(it.tr)} hangisi? ${it.name} ${V[1]}!`]}
    if(it.src==='kitap')return [`Where is your book with the ${it.en}? You read it in the library!`,`Üstünde ${it.tr} olan kitap hangisi? Onu kütüphanede okumuştun!`];
    const q=QT[it.src];return [`Where is the ${it.en}? ${q[0]}`,`${cap(it.tr)} hangisi? ${q[1]}`]}
  const icoOf=(it,k)=>it.ico?it.ico(k):H.art(k);
  const solved=()=>{const s=st();s.qs=s.qs||[];return s.qs};
  let Q=null;
  function build(){const L=pool();if(!L.length)return null;const n=young()?2:3,cnt={};solved().forEach(x=>{cnt[x.src+'|'+x.k]=(cnt[x.src+'|'+x.k]||0)+1});
    const min=Math.min(...L.map(x=>cnt[x.src+'|'+x.k]||0)),C=L.filter(x=>(cnt[x.src+'|'+x.k]||0)===min),it=C[(day()+C.length)%C.length];
    const others=it.L.filter(x=>x.k!==it.k&&x.en!==it.en);const pick=[];for(let i=0;i<others.length&&pick.length<n-1;i++){const o=others[(day()+i*3)%others.length];if(!pick.includes(o))pick.push(o)}
    const opts=H.sh([it].concat(pick).map(x=>({k:x.k,en:x.en,tr:x.tr})));const [en,tr]=qText(it);
    return {it,opts,tries:0,done:false,en,tr}}
  const loads=()=>Promise.all(['BDS_AT14','BDS_AT15','BDS_AT16'].map(n=>window[n]&&window[n].load?window[n].load().catch(()=>{}):null));
  function hubQuiz(){if(!P||typeof scr==='undefined'||scr!=='hub')return;let c=$a('hubQuiz');
    if(st().qd===dk()){if(c)c.remove();return}if(!Q||Q.d!==dk())Q=build();if(!Q){if(c)c.remove();return}Q.d=dk();
    loads().then(()=>{if(scr!=='hub')return;c=$a('hubQuiz');const at=$a('hubDaily')||$a('hubHero');if(!at)return;
      if(!c){at.insertAdjacentHTML('beforebegin','<section class="hub-quiz" id="hubQuiz" aria-label="Kasaba bilmecesi"></section>');c=$a('hubQuiz')}draw();
      if(!Q.spoke){Q.spoke=1;setTimeout(()=>{if(scr==='hub'&&$a('hubQuiz')&&!Q.done)guide(Q.en,Q.tr)},2600)}})}
  function draw(){const c=$a('hubQuiz');if(!c||!Q)return;
    if(Q.done){c.innerHTML=`<div class="hq-top"><span class="hq-ic" aria-hidden="true">${icoOf(Q.it,Q.it.k)}</span><div class="hq-t"><b lang="en">Yes! ${esc(cap(Q.it.en))}!</b><small>Evet! ${esc(cap(Q.it.tr))}! Bilmece kavanozuna bir yıldız düştü.</small></div></div>`;return}
    c.innerHTML=`<div class="hq-top"><button class="hq-say" id="hqSay" aria-label="Soruyu dinle">${qBtn('🔊','Dinle')}</button><div class="hq-t"><b lang="en">${esc(Q.en)}</b><small>${esc(Q.tr)}</small></div></div>
      <div class="hq-opts">${Q.opts.map((o,i)=>`<button class="hq-o" data-hq="${i}" aria-label="${esc(cap(o.tr))}">${icoOf(Q.it,o.k)}</button>`).join('')}</div>`}
  function answer(i){if(!Q||Q.done)return;const o=Q.opts[i],b=document.querySelector(`[data-hq="${i}"]`);if(!o||!b)return;
    if(o.k===Q.it.k){Q.done=true;SFX.ok();st().qd=dk();st().qn=(st().qn||0)+1;const it=Q.it;solved().push({src:it.src,k:it.k,en:it.en,tr:it.tr,d:dk(),f:Q.tries?0:1});save();
      const full=solved().length%15===0;
      if(full){guide(`Yes! ${cap(it.en)}! Twinkle, twinkle, fifteen stars! Your riddle jar is full!`,`Evet! ${cap(it.tr)}! Pırıl pırıl on beş yıldız! Bilmece kavanozun doldu, yeni kavanoz hazır!`);try{celebrate(()=>{})}catch(e){}}
      else guide(`Yes! ${cap(it.en)}! You remembered!`,`Evet! ${cap(it.tr)}! Hatırladın!`);try{window.BDS_GUN&&BDS_GUN.add('bilmece',it.en,it.tr,it.src==='posta'||it.src==='kitap'||it.src==='boya'?'':it.k)}catch(e){}
      try{H.hw(it.en,it.tr,'bilmece',it.ico?undefined:it.k)}catch(e){}b.classList.add('ok');setTimeout(draw,900);setTimeout(()=>{const c=$a('hubQuiz');if(c)c.classList.add('bye')},4200);return}
    SFX.tap();Q.tries++;b.classList.add('dim');b.disabled=true;guide('Look again! You can do it.','Bir daha bak! Yapabilirsin.');
    const r=Q.opts.findIndex(x=>x.k===Q.it.k),rb=document.querySelector(`[data-hq="${r}"]`);if(rb)rb.classList.add('glow')}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;let b;
    if(t.closest('#hqSay')&&Q){SFX.tap();guide(Q.en,Q.tr);return}if((b=t.closest('[data-hq]')))return answer(+b.dataset.hq)});
  // ---------- B Aile Görev Kartı ----------
  const TASKS={muze:['Evde küçük bir "hazine" saklayın, çocuğunuz bulsun; bulduğu şeyin adını İngilizce söyleyin.','treasure'],
    posta:['Birlikte bir kart hazırlayıp bir yakınınıza verin.','card, letter'],kitap:['Bu akşam bir kitabı birlikte okuyun; resimlerdeki şeyleri İngilizce sayın.','book, one, two, three'],
    foto:['Pencereden ya da parkta kuş, kedi, köpek arayın; görünce adını söyleyin.','bird, cat, dog'],mektup:['Bir resim çizip ailede birine hediye edin.','gift, picture'],
    senlik:['Evde küçük bir şenlik: tencere kapağıyla davul çalın, birlikte dans edin.','drum, dance'],tamir:['Bozuk bir oyuncağı birlikte onarın; kullandığınız aletin adını söyleyin.','fix, tool'],
    _:['Birlikte bir resim boyayın; kullandığınız renkleri İngilizce söyleyin.','red, blue, yellow']};
  const RT={muze:'Müze Atölyesi',posta:'Gökkuşağı Postanesi',kitap:'Kütüphane Köşesi',foto:'Doğa Fotoğrafçısı',mektup:'Mektup Yaz',senlik:'Şenlik Meydanı',tamir:'Oyuncak Tamiri'};
  const wk=()=>Math.floor((Date.now()/864e5+3)/7);
  function gorev(){const s=st();if(!s.gw||s.gw.w!==wk()){const vc=(A7.st().vc)||{};const k=Object.keys(TASKS).filter(x=>x!=='_'&&vc[x]).sort((a,b)=>vc[b]-vc[a])[0]||'_';s.gw={w:wk(),k,done:0};save()}return s.gw}
  function parGorev(){const pl=$('pPlan');if(!pl||!P)return;let c=$a('pGorev');if(!c){pl.insertAdjacentHTML('beforebegin','<div class="card" id="pGorev" data-pt="plan"></div>');c=$a('pGorev')}
    const g=gorev(),T=TASKS[g.k]||TASKS._;
    c.innerHTML=`<h3>Bu haftanın aile görevi</h3><p style="margin:0 0 6px">${esc(T[0])}</p><p class="small" style="margin:0 0 8px">İngilizce kelimeler: <b lang="en">${esc(T[1])}</b>${RT[g.k]?` · ${esc(RT[g.k])} atölyesinden`:''}</p>
      ${g.done?'<span class="a8-ok">✓ Yapıldı, İyilik Ağacı\'na yaprak eklendi</span>':'<button class="btn sm" id="pGorevOk">Yaptık ✓</button>'}`}
  document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#pGorevOk'))return;const g=gorev();if(g.done)return;g.done=1;try{vtAdd('leaf','green','mission')}catch(x){save()}SFX.ok();parGorev()});
  SHOW_HOOKS.push(id=>{if(id==='hub')setTimeout(hubQuiz,60);if(id==='parent')parGorev()});
  if(typeof scr!=='undefined'&&scr==='hub')setTimeout(hubQuiz,300);
  window.BDS_AT17={pool,get quiz(){return Q},hubQuiz,reset:()=>{Q=null;delete st().qd},gorev,TASKS,solved,icoFor:x=>x.src==='posta'?dot(x.k):x.src==='boya'?pic(x.k):x.src==='kitap'?(()=>{const b=bookList().find(y=>y.id===x.k);return b?pic(b.cover):''})():H.art(x.k)};
})();
