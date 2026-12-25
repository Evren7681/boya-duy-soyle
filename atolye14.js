// atolye14.js — Sprint 14: Kasaba Atölyeleri'nin "Keşif ve hikâye" rafı (atolye7.js'in #at7 ekranına BDS_AT7.addRoom ile eklenir).
// Kullanıcının seçtiği tasarımlar (2026-12-24 tuvali): M1 · P1 · L2. Görseller Studio S18–S23 (atolye14-svg.js, gecikmeli; tools/atolye14.mjs).
//  · Müze Atölyesi (M1): parmakla toprağı süpür → fosil ortaya çıkar → "Müzeye koy" → Müzem rafında birikir. Süre yok, yanlış yok.
//  · Gökkuşağı Postanesi (P1): mektubu kendi rengindeki kapıya götür (dokun ya da sürükle). 3–4 yaş: 3 renkli kapı;
//    5–7 yaş: 5 numaralı kapı, renkler tekrar edebilir → "the blue house, number three". Yanlışta nazik açıklama, ikinci denemede doğru kapı parlar.
//  · Kütüphane Köşesi (L2): üstte kitap kapakları, altta Umi okur (İngilizce + Türkçe, sayfa sayfa); okunan kitaba yer imi.
(function(){
  const A7=window.BDS_AT7;if(!A7||typeof P==='undefined')return;const H=A7.h;
  let sP=null;const load=()=>window.BDS_AT14_SVG?Promise.resolve():(sP=sP||new Promise((ok,no)=>{const s=document.createElement('script');s.src='atolye14-svg.js';s.onload=ok;s.onerror=()=>{sP=null;no()};document.head.appendChild(s)}));
  const art=H.art,bg=H.bg,sh=H.sh,body=H.body,$a=id=>document.getElementById(id);
  const st=()=>{const s=A7.st();s.at14=s.at14||{mz:[],rd:{}};s.at14.mz=s.at14.mz||[];s.at14.rd=s.at14.rd||{};return s.at14};
  let S=null;
  // Sprint 15: günün anıları (atolye15.js BDS_GUN) ve aile sesi (BDS_FAM)
  const gun=(k,en,tr,a)=>{try{window.BDS_GUN&&BDS_GUN.add(k,en,tr,a)}catch(e){}};
  const room=(k,i,tr,en,open)=>A7.addRoom({k,i,tr,en,raf:'kesfet',open:()=>{load().then(()=>{S=null;open()}).catch(()=>{S=null;open()})},load});
  const back=`<button class="a7-b" data-a7="menu">${qBtn('🏘️','Atölyeler')}</button>`;

  // ---------- 1) Müze Atölyesi: fırçayla süpür ----------
  const FOS=[['f_trex','dinosaur','dinozor'],['f_amm','shell','deniz kabuğu'],['a_vase','vase','vazo'],['f_tri','Triceratops','üç boynuzlu dinozor'],['f_steg','Stegosaurus','sırtı plakalı dinozor'],['f_brach','long neck dinosaur','uzun boyunlu dinozor']];
  const STEPS=[['t_brush','Süpür','Brush'],['','Bul','Find'],['i_muze','Müzeye koy','Museum']];
  function muze(){H.title('Müze Atölyesi');const L=young()?sh(FOS.slice(0,3)):sh(FOS).slice(0,3);S={k:'muze',L,n:0,step:0,band:0,mv:0,found:false};
    body().innerHTML=`<div class="a7-stage a14-dig" id="a14Dig">${bg('s_dig')}<span class="a14-fos" id="a14Fos"></span><canvas class="a14-dirt" id="a14Dirt" width="200" height="150" aria-hidden="true"></canvas>
      <span class="a14-brush" id="a14Br" aria-hidden="true">${art('t_brush')}</span><span class="a7-ch a7-chL a14-umi">${art('c_umi_arch')}</span></div>
      <div class="a14-steps" id="a14Steps"></div>
      <div class="a7-row"><button class="a7-b" id="a14Sweep">${qBtn('🖌️','Fırçala')}</button><button class="a7-b a14-put" id="a14Put" hidden>${qBtn('🏛️','Müzeye koy')}</button>${back}</div>
      <section class="ks-card a14-shelf"><h3>Müzem <small lang="en">My museum</small></h3><div class="a14-mz" id="a14Mz"></div></section>`;
    mzShelf();mNext();dirtEvents()}
  function steps(){const it=S.L[S.n]||S.L[0];$a('a14Steps').innerHTML=STEPS.map((x,i)=>`<div class="a14-st${i===S.step?' on':''}${i<S.step?' ok':''}"><span aria-hidden="true">${art(x[0]||it[0])}</span><b>${x[1]}</b><small lang="en">${x[2]}</small></div>`).join('')}
  function mzShelf(){const M=st().mz;$a('a14Mz').innerHTML=M.length?M.map(k=>{const f=FOS.find(x=>x[0]===k);return f?`<span class="a14-mzi" title="${esc(cap(f[2]))}">${art(k)}</span>`:''}).join(''):`<span class="a14-mz0">Bulduğun her şey burada sergilenir.</span>`}
  function mNext(){const it=S.L[S.n];if(!it)return mEnd();S.step=0;S.band=0;S.mv=0;S.found=false;$a('a14Fos').innerHTML=art(it[0]);$a('a14Put').hidden=true;$a('a14Sweep').hidden=false;
    const c=$a('a14Dirt');c.classList.remove('gone');const x=c.getContext('2d');x.globalCompositeOperation='source-over';x.fillStyle='#b07a45';x.fillRect(0,0,200,150);
    for(let i=0;i<26;i++){x.fillStyle=['#9c6a39','#c08a52','#a8743f','#8a5c30'][i%4];x.beginPath();x.arc(Math.random()*200,Math.random()*150,10+Math.random()*22,0,7);x.fill()}
    x.fillStyle='rgba(255,240,210,.5)';for(let i=0;i<40;i++){x.beginPath();x.arc(Math.random()*200,Math.random()*150,1.5,0,7);x.fill()}
    steps();guide(S.n?'Brush again! What is next?':'Brush, brush! What is under the sand?',S.n?'Yine fırçala! Sırada ne var?':'Fırçala fırçala! Kumun altında ne var?')}
  function rub(cx,cy,r,from){const c=$a('a14Dirt');if(!c||!S||S.k!=='muze'||S.found)return;const x=c.getContext('2d');x.globalCompositeOperation='destination-out';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
    if(from){x.lineWidth=r*2;x.lineCap='round';x.beginPath();x.moveTo(from[0],from[1]);x.lineTo(cx,cy);x.stroke()}
    if(++S.mv%5===0)check()}
  function check(){const c=$a('a14Dirt');if(!c||S.found)return;const d=c.getContext('2d').getImageData(0,0,200,150).data;let clear=0,n=0;for(let i=3;i<d.length;i+=16){n++;if(d[i]<40)clear++}
    if(clear/n>=(young()?.45:.6))reveal()}
  function reveal(){if(S.found)return;S.found=true;const it=S.L[S.n];$a('a14Dirt').classList.add('gone');S.step=1;steps();SFX.ok();
    guide(`A ${it[1]}! You found it!`,`Bir ${it[2]}! Buldun!`);gun('muze',it[1],it[2],it[0]);try{H.hw(it[1],it[2],'muze',it[0])}catch(e){}
    setTimeout(()=>{if(!S||S.k!=='muze')return;$a('a14Put').hidden=false;$a('a14Sweep').hidden=true;S.step=2;steps()},700)}
  function put(){if(!S||S.k!=='muze'||!S.found)return;const it=S.L[S.n],m=st().mz;if(!m.includes(it[0]))m.push(it[0]);save();SFX.pop();mzShelf();
    guide('Into the museum!','Müzeye koyduk!');$a('a14Put').hidden=true;S.n++;setTimeout(()=>{if(S&&S.k==='muze')mNext()},900)}
  function mEnd(){$a('a14Sweep').hidden=true;SFX.win();guide('What a museum! You are a little archaeologist!','Ne güzel bir müze! Sen minik bir arkeologsun!');try{celebrate(()=>{})}catch(e){}
    const first=H.badge('muze');H.done(first?'m_museum':'','Minik arkeolog','Little archaeologist','muze',()=>muze())}
  // "Fırçala" düğmesi: parmakla süpüremeyen ya da klavyeyle oynayan çocuk için bir şerit temizler (4 basışta biter)
  function sweepBtn(){if(!S||S.k!=='muze'||S.found)return;SFX.tap();const y=(S.band+.5)*150/4;for(let x=0;x<=200;x+=10)rub(x,y+(Math.random()*8-4),26);S.band++;check();if(S.band>=4)reveal()}
  function dirtEvents(){const c=$a('a14Dirt'),br=$a('a14Br'),stg=$a('a14Dig');let down=false;
    const pt=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)/r.width*200,(e.clientY-r.top)/r.height*150,e.clientX-stg.getBoundingClientRect().left,e.clientY-stg.getBoundingClientRect().top]};
    let last=null;const mv=e=>{const [x,y,sx,sy]=pt(e);br.style.transform=`translate(${sx-20}px,${sy-70}px)`;br.classList.add('on');if(down){rub(x,y,18,last);last=[x,y]}};
    c.addEventListener('pointerdown',e=>{down=true;last=null;try{c.setPointerCapture(e.pointerId)}catch(x){}mv(e);try{SFX.tap()}catch(x){}});
    c.addEventListener('pointermove',mv);const up=()=>{down=false;last=null;br.classList.remove('on');if(S&&S.k==='muze')check()};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}

  // ---------- 2) Gökkuşağı Postanesi: renkli kapı ----------
  const COL=[['red','kırmızı','#e8453c','#f6a39c'],['blue','mavi','#2f6fd6','#9cc0f6'],['yellow','sarı','#f2c21b','#fbe08a'],['green','yeşil','#2e9d57','#a6e3bf'],['purple','mor','#8a4fd1','#d3bdf5']];
  const NUM=[['one','bir'],['two','iki'],['three','üç'],['four','dört'],['five','beş']];const FR=['fr_owl','fr_hedgehog','fr_squirrel','fr_duck','fr_robin'];const STAMPS=['st_flower','st_bread','st_anchor','st_music'];
  function posta(){H.title('Gökkuşağı Postanesi');S={k:'posta',n:0,max:young()?3:4,tries:0};
    body().innerHTML=`<div class="a7-stage a7-short a14-post">${bg('s_post')}<span class="a7-ch a7-chL">${art('c_umi_post')}</span><span class="a14-bub" id="a14Bub"></span></div>
      <div class="a14-houses" id="a14Hs"></div><div class="a14-mailw"><div class="a14-mail" id="a14Mail" role="img" aria-label="Mektup"></div></div><div class="a7-row">${back}</div>`;pNext();mailDrag()}
  function pNext(){if(S.n>=S.max)return pEnd();S.tries=0;const y=young();let hs;
    if(y){hs=sh(COL.slice(0,3)).map(c=>({c}));S.t=Math.floor(Math.random()*3)}
    else{const pal=sh(COL).slice(0,3),cs=sh([pal[0],pal[0],pal[1],pal[1],pal[2]]);hs=cs.map((c,i)=>({c,no:i}));
      const two=hs.map((h,i)=>i).filter(i=>hs[i].c!==pal[2]);S.t=two[Math.floor(Math.random()*two.length)]}
    S.hs=hs;const T=hs[S.t];
    $a('a14Hs').className='a14-houses'+(y?'':' a14-h5');
    $a('a14Hs').innerHTML=hs.map((h,i)=>`<button class="a14-house" data-pd="${i}" style="--d:${h.c[2]};--r:${h.c[3]}" aria-label="${cap(h.c[1])} kapı${h.no!=null?' '+(h.no+1):''}">
      <svg viewBox="0 0 104 120" aria-hidden="true"><path d="M8 50 L52 10 L96 50 Z" fill="var(--r)" stroke="#1d2a6b" stroke-width="3" stroke-linejoin="round"/><rect x="16" y="48" width="72" height="66" rx="6" fill="#fffdf7" stroke="#1d2a6b" stroke-width="3"/><rect class="a14-door" x="38" y="70" width="28" height="44" rx="4" fill="var(--d)" stroke="#1d2a6b" stroke-width="3"/>${h.no!=null?`<circle cx="52" cy="34" r="11" fill="#fffdf7" stroke="#1d2a6b" stroke-width="2.5"/><text x="52" y="39" text-anchor="middle" font-size="15" font-weight="700" fill="#1d2a6b">${h.no+1}</text>`:''}</svg>
      <span class="a14-fr" aria-hidden="true">${art(FR[i%FR.length])}</span><b>${h.c[0]}</b></button>`).join('');
    const m=$a('a14Mail');m.style.setProperty('--m',T.c[2]);m.style.transform='';m.innerHTML=`<svg viewBox="0 0 90 60" aria-hidden="true"><rect x="3" y="3" width="84" height="54" rx="6" fill="none" stroke="#fffdf7" stroke-width="4"/><path d="M3 6 L45 34 L87 6" fill="none" stroke="#fffdf7" stroke-width="4" stroke-linejoin="round"/></svg><span class="a14-stamp">${art(STAMPS[S.n%STAMPS.length])}</span>`;
    const en=y?`The ${T.c[0]} door, please!`:`The ${T.c[0]} house, number ${NUM[T.no][0]}!`,tr=y?`${cap(T.c[1])} kapıya lütfen!`:`${cap(T.c[1])} ev, ${NUM[T.no][1]} numara!`;
    $a('a14Bub').innerHTML=`<b>${esc(en)}</b><small>${esc(tr)}</small>`;guide(en,tr)}
  function pPick(i){if(!S||S.k!=='posta'||S.lock)return;const h=S.hs[i],T=S.hs[S.t],b=document.querySelector(`[data-pd="${i}"]`);if(!h||!b)return;
    if(i===S.t){S.lock=true;SFX.ok();b.classList.add('open');const m=$a('a14Mail');m.classList.add('sent');guide('Thank you! Here is your letter!','Teşekkürler! Mektubun geldi!');
      try{const pc=st().pc=st().pc||[];if(!pc.includes(T.c[0])){pc.push(T.c[0]);save()}}catch(e){}// Sprint 18: bilmece kaynağı
      try{H.hw(T.c[0],T.c[1],'posta');if(T.no!=null)H.hw(NUM[T.no][0],NUM[T.no][1],'posta');H.hw('letter','mektup','posta')}catch(e){}
      S.n++;setTimeout(()=>{if(!S||S.k!=='posta')return;S.lock=false;$a('a14Mail').classList.remove('sent');pNext()},1500);return}
    SFX.tap();S.tries++;b.classList.add('dim');
    if(h.c!==T.c)guide(`This is the ${h.c[0]} door. Find ${T.c[0]}!`,`Bu ${h.c[1]} kapı. ${cap(T.c[1])} olanı bulalım!`);
    else guide(`Yes, ${T.c[0]}! But this is number ${NUM[h.no][0]}. Find number ${NUM[T.no][0]}!`,`Evet ${T.c[1]}! Ama bu ${NUM[h.no][1]} numara. ${cap(NUM[T.no][1])} numarayı bulalım!`);
    if(S.tries>1){const r=document.querySelector(`[data-pd="${S.t}"]`);if(r)r.classList.add('a7-glow')}}
  function pEnd(){SFX.win();gun('posta','letters','mektuplar','i_posta');guide('All letters are home! Thank you, postman!','Bütün mektuplar yerine ulaştı! Teşekkürler postacı!');try{celebrate(()=>{})}catch(e){}
    $a('a14Hs').innerHTML='';const mw=document.querySelector('.a14-mailw');if(mw)mw.remove();const first=H.badge('posta');H.done(first?'m_post':'','Gökkuşağı postacısı','Rainbow postman','posta',()=>posta());const ro=document.querySelector('#at7 .a7-done .a7-row')||body();ro.insertAdjacentHTML('beforeend',`<button class="a7-b" data-a7="mektup">${qBtn('✉️','Bir dosta mektup yaz')}</button>`)}
  // mektubu sürükle: bırakılan yer bir kapıysa o kapı seçilir (dokunmak da yeter)
  function mailDrag(){const m=$a('a14Mail');let o=null;
    m.addEventListener('pointerdown',e=>{if(!S||S.k!=='posta'||S.lock)return;o={x:e.clientX,y:e.clientY};try{m.setPointerCapture(e.pointerId)}catch(x){}m.classList.add('drag')});
    m.addEventListener('pointermove',e=>{if(!o)return;m.style.transform=`translate(${e.clientX-o.x}px,${e.clientY-o.y}px)`});
    const up=e=>{if(!o)return;o=null;m.classList.remove('drag');m.style.visibility='hidden';const el=document.elementFromPoint(e.clientX,e.clientY);m.style.visibility='';m.style.transform='';
      const d=el&&el.closest&&el.closest('[data-pd]');if(d)pPick(+d.dataset.pd)};
    m.addEventListener('pointerup',up);m.addEventListener('pointercancel',()=>{o=null;m.classList.remove('drag');m.style.transform=''})}

  // ---------- 3) Kütüphane Köşesi: kapak ızgarası + Umi okuyor ----------
  const books=()=>{let X=[],M=[];try{X=window.BDS_EXTRA_BOOKS?BDS_EXTRA_BOOKS():[]}catch(e){}try{M=window.BDS_MY_BOOKS?BDS_MY_BOOKS():[]}catch(e){}return M.concat(X).concat((typeof STORIES!=='undefined'?STORIES:[]).filter(s=>{try{return !isLocked(s)}catch(e){return true}}).slice(0,8))};
  function kitap(){H.title('Kütüphane Köşesi');try{window.BDS_AT16&&BDS_AT16.load().catch(()=>{});window.BDS_AT15&&BDS_AT15.load().catch(()=>{})}catch(e){}S={k:'kitap',b:null,i:0};const R=st().rd;
    // Sprint 18 (H1): "Benim kitaplarım" rafı: çocuğun kendi haftalık kitapları, kapakta kendi boyadığı resim
    const cov=b=>`<button class="a14-cov${R[b.id]?' read':''}${b.mine&&!R[b.id]?' new':''}${b.gift?' gift':''}" data-kb="${b.id}" aria-label="${esc(b.tr)}${b.date?' '+esc(b.date):''}${R[b.id]?' (okundu)':''}"><span class="a14-cvi" aria-hidden="true">${b.coverArt?art(b.coverArt):svgOf(byId(b.cover))}</span><b>${esc(b.tr)}</b><small lang="en">${esc(b.title)}</small>${b.date?`<i class="a14-dt">${esc(b.date)}</i>`:''}${b.gift?'<i class="a14-rib" aria-hidden="true">🎀</i>':''}${R[b.id]?`<span class="a14-bm" aria-hidden="true">${art('b_mark')}</span>`:''}</button>`;
    const BK=books(),MY=BK.filter(b=>b.mine).sort((x,y)=>(R[x.id]?1:0)-(R[y.id]?1:0)),OT=BK.filter(b=>!b.mine);// Sprint 20 (M1): okunmamış başta
    body().innerHTML=`${MY.length?`<h3 class="a14-myh"><span aria-hidden="true">📗</span> Benim kitaplarım <small lang="en">My books</small></h3><div class="a14-covers a14-my" id="a14My">${MY.map(cov).join('')}</div>`:''}<div class="a14-covers" id="a14Cov">${OT.map(cov).join('')}</div>
      <div class="a7-stage a14-read" id="a14Read">${bg('s_nook')}<span class="a14-kick">Umi okuyor</span><span class="a7-ch a7-chL">${art('c_umi_read')}</span><div class="a14-pg" id="a14Pg" aria-hidden="true"></div>
        <div class="a14-say" id="a14Say" aria-live="polite"><b>Pick a book!</b><small>Bir kitap seç!</small></div>
        <div class="a14-ctl"><button class="a14-rb" id="a14Again" aria-label="Tekrar dinle" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9a4 4 0 0 1 0 6" fill="none"/></svg></button><button class="a14-rb a14-nx" id="a14Next" aria-label="Sonraki sayfa" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none"/></svg></button></div></div>
      <div class="a14-fam" id="a14Fam" hidden><button class="a7-b" data-kfam="0">${qBtn('🐰','Umi okusun')}</button><button class="a7-b" data-kfam="1">${qBtn('🏠','Ailem okusun')}</button></div>
      <div class="a7-row">${back}</div>`;
    const GF=MY.find(b=>b.gift&&!R[b.id]);if(GF)guide(`Look! ${GF.fromName} sent you a book!`,`Bak! ${GF.fromName} sana bir kitap gönderdi!`);
    else if(MY.some(b=>!R[b.id]))guide('Look! A new book about you: My Week!','Bak! Senin hakkında yeni bir kitap var: Benim Haftam!');else guide('Pick a book! I will read it to you.','Bir kitap seç! Sana ben okuyayım.')}
  // Birlikte Oku: bu kitapta ailenin kaydı varsa seçim düğmeleri görünür; "Ailem okusun"da kayıtlı sayfalar ailenin sesiyle çalar
  function famUi(){const F=window.BDS_FAM,w=$a('a14Fam');if(!w||!S||!S.b)return;const has=!!(F&&F.has(S.b.id));w.hidden=!has;if(!has)S.fam=false;
    w.querySelectorAll('[data-kfam]').forEach(x=>x.classList.toggle('on',(x.dataset.kfam==='1')===!!S.fam))}
  function kOpen(id){const b=books().find(x=>x.id===id);if(!b||!S||S.k!=='kitap')return;SFX.tap();['a14Fv','a14Gf','a14Ty','khBox'].forEach(x=>{const e=$a(x);if(e)e.remove()});S.b=b;S.i=0;
    document.querySelectorAll('.a14-cov').forEach(x=>x.classList.toggle('on',x.dataset.kb===id));$a('a14Again').disabled=false;$a('a14Next').disabled=false;
    const r=$a('a14Read');if(r&&r.scrollIntoView)try{r.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}S.fam=!!(window.BDS_FAM&&BDS_FAM.has(id));famUi();kPage()}
  function kPage(){const b=S.b,pg=b.pages[S.i];if(!pg)return kEnd();
    $a('a14Pg').innerHTML=pg.art?`<span>${art(pg.art)}</span>`:(pg.pics||[]).slice(0,3).map(p=>`<span>${svgOf(byId(p))}</span>`).join('');
    // Sprint 20 (K1): 5–7 yaşta kelimelere dokunulur (resmin kelimesi resmi parlatır); 3–4 yaşta resme dokunulur
    const pw=kWord(pg);S.pw=pw;$a('a14Pg').classList.toggle('yg',young()&&!!pw);
    $a('a14Say').innerHTML=young()?`<b>${esc(pg.t)}</b><small>${esc(pg.tr)}</small>`:`<b>${String(pg.t).split(' ').map((w,j)=>{const c=w.replace(/[^A-Za-z'-]/g,'');return c?`<button class="a14-w${pw&&c.toLowerCase()===pw.toLowerCase().split(' ').pop()?' key':''}" data-kw="${j}">${esc(w)}</button>`:esc(w)}).join(' ')}</b><small>${esc(pg.tr)}</small>`;$a('a14Next').setAttribute('aria-label',S.i===b.pages.length-1?'Bitir':'Sonraki sayfa');
    try{window.BDS_KIDVOICE&&BDS_KIDVOICE.ui(b,S.i)}catch(e){}// Sprint 19: Sen de oku (çocuğun sesi)
    speak(pg);try{const w=byId((pg.pics||[])[0]);if(w)heard(w.en,w.tr,'kitap')}catch(e){}}
  function kWord(pg){try{if(pg.w)return pg.w;const p=byId((pg.pics||[])[0]);return p&&pg.pics[0]!=='star'&&pg.pics[0]!=='heart'?p.en:''}catch(e){return ''}}
  function kGlow(){const g=$a('a14Pg');if(!g)return;g.classList.remove('glow');void g.offsetWidth;g.classList.add('glow');setTimeout(()=>g.classList.remove('glow'),1300)}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest||!S||S.k!=='kitap'||!S.b)return;const w=t.closest('[data-kw]');
    if(w){const c=w.textContent.replace(/[^A-Za-z'-]/g,'');if(!c)return;SFX.tap();try{say(c)}catch(x){}if(w.classList.contains('key')){kGlow();try{const p=byId((S.b.pages[S.i].pics||[])[0]);if(p)heard(p.en,p.tr,'kitap')}catch(x){}}return}
    if(t.closest('#a14Pg')&&young()&&S.pw){SFX.tap();try{say(S.pw)}catch(x){}kGlow()}
    const f=t.closest('[data-kfv]');if(f&&window.BDS_AT18){SFX.ok();S.b=BDS_AT18.setCover(S.b,+f.dataset.kfv)||S.b;guide('What a lovely page! It is your cover now.','Ne güzel sayfa! Artık kitabının kapağı o.');kitapRefresh()}});
  function kitapRefresh(){const b=S&&S.b;if(!b)return;const nb=books().find(x=>x.id===b.id)||b,c=document.querySelector(`.a14-cov[data-kb="${b.id}"] .a14-cvi`);if(c)c.innerHTML=nb.coverArt?art(nb.coverArt):svgOf(byId(nb.cover));
    document.querySelectorAll('[data-kfv]').forEach(x=>x.classList.toggle('on',+x.dataset.kfv===nb.fav))}
  function speak(pg){const b=S.b,i=S.i;const KV=window.BDS_KIDVOICE;if(b.mine&&KV&&KV.has(b.id,i)){KV.play(b.id,i).then(ok=>{if(!ok&&S&&S.b===b&&S.i===i)guide(pg.t,pg.tr)});return}
    if(S.fam&&window.BDS_FAM)BDS_FAM.play(b.id,i).then(ok=>{if(!ok&&S&&S.b===b&&S.i===i)guide(pg.t,pg.tr)});else guide(pg.t,pg.tr)}
  function kEnd(){const b=S.b,R=st().rd,firstBook=!R[b.id];R[b.id]=dk();save();gun('kitap',b.title,b.tr,'b_book');SFX.win();guide('The end! Shall we read another one?','Bitti! Bir tane daha okuyalım mı?');
    $a('a14Pg').innerHTML=`<span>${art('b_book')}</span>`;$a('a14Say').innerHTML='<b>The end!</b><small>Bitti! Başka bir kapağa dokun.</small>';$a('a14Next').disabled=true;
    const c=document.querySelector(`.a14-cov[data-kb="${b.id}"]`);if(c&&!c.classList.contains('read')){c.classList.add('read');c.insertAdjacentHTML('beforeend',`<span class="a14-bm" aria-hidden="true">${art('b_mark')}</span>`)}
    // Sprint 20 (A): 5–7 yaşta en sevilen sayfa kapak olur; kendi kitabı kardeşe hediye edilebilir (H1)
    if(b.mine&&!b.gift){const C=b.pages.map((p,i)=>({p,i})).filter(x=>x.i>0&&x.i<b.pages.length-1);
      if(!young()&&C.length>1){let fw=$a('a14Fv');if(!fw){$a('a14Read').insertAdjacentHTML('afterend','<div class="a14-fvs" id="a14Fv" role="group" aria-label="En sevdiğin sayfa"></div>');fw=$a('a14Fv')}fw.innerHTML=C.slice(0,6).map(x=>`<button class="a14-fv" data-kfv="${x.i}" aria-label="Sayfa ${x.i+1}">${x.p.art?art(x.p.art):svgOf(byId(x.p.pics[0]))}</button>`).join('');
        $a('a14Say').innerHTML='<b>Which page did you like best?</b><small>En çok hangi sayfayı sevdin? Dokun, kapağın olsun.</small>';setTimeout(()=>guide('Which page did you like best?','En çok hangi sayfayı sevdin?'),2600)}
      try{window.BDS_AT18&&BDS_AT18.giftUi(b)}catch(e){}}
    if(b.gift){try{window.BDS_AT21&&BDS_AT21.tyUi(b)}catch(e){}}// Sprint 21: kardeşe teşekkür çizimi
    try{window.BDS_AT22&&BDS_AT22.bookHunt(b)}catch(e){}// Sprint 22: kitapta kelime avı (5–7)
    if(firstBook&&!$a('a7Done')){const first=H.badge('kitap');H.done(first?'m_book':'','Minik okur','Little reader','kitap',()=>kitap())}}

  // ---------- olaylar ----------
  $('at7').addEventListener('click',e=>{const t=e.target;let b;
    if(t.closest('#a14Sweep'))return sweepBtn();if(t.closest('#a14Put'))return put();
    if((b=t.closest('[data-pd]')))return pPick(+b.dataset.pd);
    if((b=t.closest('[data-kb]')))return kOpen(b.dataset.kb);
    if(t.closest('#a14Again')&&S&&S.b){SFX.tap();const pg=S.b.pages[S.i];if(pg)speak(pg);return}
    if((b=t.closest('[data-kfam]'))&&S&&S.b){SFX.tap();S.fam=b.dataset.kfam==='1';famUi();const pg=S.b.pages[S.i];if(pg)speak(pg);return}
    if(t.closest('#a14Next')&&S&&S.b){SFX.tap();S.i++;return kPage()}});
  room('muze','i_muze','Müze Atölyesi','Museum',muze);room('posta','i_posta','Gökkuşağı Postanesi','Post office',posta);room('kitap','i_kitap','Kütüphane Köşesi','Library corner',kitap);
  [['muze','m_museum','Minik arkeolog'],['posta','m_post','Gökkuşağı postacısı'],['kitap','m_book','Minik okur']].forEach(b=>A7.addBadge(b));
  window.BDS_AT14={load,get state(){return S},st,reveal:()=>reveal(),FOS,COL};
})();
