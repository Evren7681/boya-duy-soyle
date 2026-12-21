// .49 ekran ergonomisi, duygu düzenleme döngüsü ve isim tutarlılığı:
// Sanat Duvarım sekmeleri (Çıkartmalarım / Çizimlerim), öğretmen metni; 360px telefonda tüm çizim ekranlarında tuval + palet + Bitti
// kaydırmadan aynı ekranda; Kendi rengini yap tuvali daraltmaz, 3–4 yaşta yok; Defterim'de Türkçe ad → İngilizce (sozluk.js);
// Benim Sözlüğüm oyunu; zamansız Ev Avı; kurulumda yaş önizlemesi; Duygular → Balon Nefesi daveti ve "Şimdi nasılsın?" döngüsü.
const fs=require('fs'),path=require('path'),vm=require('vm'),zlib=require('zlib');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
function png(w,h){const raw=Buffer.alloc((w*3+1)*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const o=y*(w*3+1)+1+x*3,c=(x-w/2)**2+(y-h/2)**2<(w/3)**2;raw[o]=c?220:250;raw[o+1]=c?40:250;raw[o+2]=c?40:250}
  const ch=(t,d)=>{const b=Buffer.alloc(12+d.length);b.writeUInt32BE(d.length,0);b.write(t,4);d.copy(b,8);b.writeUInt32BE((zlib.crc32?zlib.crc32(Buffer.concat([Buffer.from(t),d])):0)>>>0,8+d.length);return b};
  const ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=2;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',ih),ch('IDAT',zlib.deflateSync(raw)),ch('IEND',Buffer.alloc(0))])}
(async()=>{const errs=[];const fail=m=>errs.push(m);const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
  // ---- saf modül: sözlük ----
  {const c={window:{},console};vm.createContext(c);for(const f of ['data.js','data2.js','data3.js','sozluk.js'])vm.runInContext(R(f)+(f.startsWith('data')?';window.PICS=PICS':''),c);
    const P=c.window.PICS,S=c.window.Sozluk,m=t=>{const r=S.match(t,P);return r&&r.id};
    const want={'elma':'apple','Kedim':'cat','KEDİLER':'cat','güneş':'sun','güneşim':'sun','köpeğim':'dog','ağacım':'tree','kırmızı elma':'apple','çiçekler':'flower','annem':'mom','balıklar':'fish','cat':'cat','pisi':'cat','kedii':'cat'};
    for(const [t,id] of Object.entries(want))if(m(t)!==id)fail(`sözlük: "${t}" → ${m(t)} (beklenen ${id})`);
    for(const t of ['xyz','','   ','qwerty'])if(m(t))fail(`sözlük: "${t}" bir şeyle eşleşmemeli → ${m(t)}`);
    if(P.some(p=>p.th==='numbers')&&m('bir')&&P.find(p=>p.id===m('bir')).th==='numbers')fail('sayılar sözlükle eşleşmemeli')}
  const U=await srv.start();const b=await chromium.launch();
  const T='show,openPic,openDraw,openLines,openHunt,addDiary,gnL,gnS,renderAlbum,openSetup,get P(){return P},get scr(){return scr}';
  const start=async(age,vp={width:360,height:640})=>{const p=await b.newPage({viewport:vp});p.on('pageerror',e=>fail('JS: '+e.message));
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss){const sp=ss.speak.bind(ss);ss.speak=u=>{window.__said.push(u.text);try{sp(u)}catch(e){}}}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,`;window.__t={${T}}}`);r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);
    await cl(p);return p};
  const cl=p=>p.evaluate(()=>document.querySelectorAll('.modal.on').forEach(e=>e.classList.remove('on')));
  // ---- 1) isim birliği ----
  {const p=await start(6,{width:390,height:844});
    await p.evaluate(()=>__t.show('album'));await p.waitForTimeout(300);
    const tabs=await p.$$eval('#albTop [data-at]',x=>x.map(b=>b.textContent.trim()));if(tabs.join('|')!=='⭐Çıkartmalarım|🖼️Çizimlerim')fail('sekme adları: '+tabs.join('|'));
    if(await p.textContent('#albH')!=='Sanat Duvarım')fail('başlık Sanat Duvarım değil');
    await p.click('#albTop [data-at="st"]');await p.waitForTimeout(200);if(await p.textContent('#albH')!=='Sanat Duvarım')fail('Çıkartmalarım sekmesinde başlık değişti (isim tekrarı)');
    const vis=await p.evaluate(()=>document.querySelector('.scr.on').innerText);if(/Albüm/i.test(vis))fail('Sanat Duvarı ekranında eski "Albüm" metni var');
    const html=R('index.html');if(!/Sanat Duvarı → Çizimlerim'de/.test(html)||/Albüm → Sanat/.test(html))fail('öğretmen modu metni güncellenmedi');
    if(/aria-label="Albüm/.test(html))fail('index.html\'de eski Albüm etiketi kaldı');
    await p.close()}
  // ---- 2) 360px: tuval + palet + Bitti tek ekranda ----
  const box=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const cs=getComputedStyle(e);if(!e.offsetParent&&cs.position!=='fixed'||cs.display==='none')return null;const r=e.getBoundingClientRect();return{t:r.top,b:r.bottom,l:r.left,r:r.right,h:r.height,w:r.width}},s);
  for(const age of [3,6])for(const H of [640,780]){const p=await start(age,{width:360,height:H});
    const chk=async(n,cv,pal,fin=true)=>{await p.waitForTimeout(450);await p.evaluate(()=>scrollTo(0,0));const c=await box(p,cv),q=await box(p,pal),f=await box(p,'.scr.on .fin:not([hidden])');const w=`${age} yaş ${H}px ${n}`;
      if(!c||c.t<0||c.b>H+1)fail(`${w}: tuval tam görünmüyor ${JSON.stringify(c)}`);if(!q||q.b>H+1)fail(`${w}: palet/araç ekran dışında ${JSON.stringify(q)}`);
      if(c&&q&&q.t<c.b-2)fail(`${w}: palet/dock tuvalin üstüne biniyor`);if(fin&&(!f||f.b>H+1))fail(`${w}: Bitti görünmüyor`);
      if(c&&c.h<210)fail(`${w}: tuval çok küçük (${Math.round(c.h)}px)`);
      // Bitti palet / araç düğmesinin ortasını örtmesin
      const cov=await p.evaluate(()=>{const f=document.querySelector('.scr.on .fin:not([hidden])');if(!f)return [];const r=f.getBoundingClientRect();return [...document.querySelectorAll('.scr.on button:not(.fin)')].filter(x=>x.offsetParent&&!x.closest('.fin')).filter(x=>{const q=x.getBoundingClientRect();const cx=q.left+q.width/2,cy=q.top+q.height/2;if(!(cx>r.left&&cx<r.right&&cy>r.top&&cy<r.bottom&&q.height>0))return false;f.style.visibility='hidden';const top=document.elementFromPoint(cx,cy);f.style.visibility='';return top&&top.closest('button')===x}).map(x=>x.id||x.getAttribute('aria-label')||x.className)});
      if(cov.length)fail(`${w}: Bitti şu düğmeleri örtüyor: ${cov.join(', ')}`);return c};
    await p.evaluate(()=>__t.openPic('apple'));const c0=await chk('boyama','#page','#pal');
    if(age<=4){if(await p.$('#mcAdd'))fail('3–4 yaşta Kendi rengini yap (+) görünmemeli')}
    else{const sh=await p.evaluate(()=>document.scrollingElement.scrollHeight);await p.click('#mcAdd');await p.waitForTimeout(250);
      const mc=await box(p,'#mcPanel');if(!mc)fail('+ ile Kendi rengini yap açılmadı');else if(mc.b>H+1||mc.t<0)fail('özel renk kartı ekrana sığmıyor');
      if(await p.evaluate(()=>document.scrollingElement.scrollHeight)>sh+2)fail('özel renk paneli sayfayı uzatıyor (tuval daralıyor)');
      const c1=await box(p,'#page');if(!c0||!c1||Math.abs(c1.h-c0.h)>1)fail('özel renk paneli tuvali küçülttü');
      await p.click('#mcX');await p.waitForTimeout(150);if(await box(p,'#mcPanel'))fail('✕ özel renk kartını kapatmadı')}
    await p.evaluate(()=>__t.openDraw('free'));await chk('serbest çiz','#dwWrap','#dwTools');await chk('serbest çiz (palet)','#dwWrap','#dwPal');
    if(!await box(p,'#dwLook'))fail(`${age} yaş: Umi Baksın başlıkta görünmüyor`);
    await p.evaluate(()=>__t.openDraw('steps'));await chk('ders · bak','#dwWrap','#stNext',false);
    await p.click('#stNext');await chk('ders · birlikte çiz','#dwWrap','#dwTools',false);if(!await box(p,'#stNext'))fail('ders: İleri görünmüyor');
    for(let i=0;i<20&&await p.evaluate(()=>document.getElementById('draw').dataset.st)!=='paint';i++)await p.click('#stNext');
    await chk('ders · kendin boya','#dwWrap','#dwPal');
    await p.evaluate(()=>__t.show('photo'));await p.setInputFiles('#phFile',{name:'a.png',mimeType:'image/png',buffer:png(300,300)});await p.waitForTimeout(1200);await p.click('#phStart');await chk('fotoğraftan boyama','#phC','#phTools');await chk('fotoğraftan boyama (palet)','#phC','#phPal');
    await p.evaluate(()=>__t.openLines());await p.waitForTimeout(300);{const c=await box(p,'#lnArena .trw canvas'),f=await box(p,'.scr.on .fin:not([hidden])');if(!c||c.b>H)fail(`${age} yaş ${H}px çizgi: iz alanı ekrana sığmıyor`);if(c&&f&&c.b>f.t&&c.r>f.l)fail(`${age} yaş ${H}px çizgi: Bitti iz alanının üstünde`)}
    await p.close()}
  // ---- 3) Defterim: Türkçe ad → İngilizce + Benim Sözlüğüm ----
  {const p=await start(6,{width:390,height:844});
    const img='data:image/png;base64,'+png(60,60).toString('base64');
    await p.evaluate(img=>{__t.addDiary(img,{p:1,w:'dog'});__t.addDiary(img,{p:1,w:'sun'});__t.addDiary(img,{p:1})},img);
    await p.evaluate(()=>{__t.show('album')});await p.waitForTimeout(300);if(await p.$('#gSz'))fail('2 kelimeyle Benim Sözlüğüm açılmamalı');
    await p.evaluate(()=>{document.getElementById('gnMore').open=true});await p.waitForTimeout(200);
    await p.click('#galView [data-gn="lab"]');await p.waitForTimeout(250);
    if(!await p.$('#gnName'))fail('Adını koy: yazı kutusu yok');else{
      await p.fill('#gnName','kedim');await p.waitForTimeout(150);const m=await p.textContent('#gnMatch'),en=await p.textContent('#gnMatch b[lang=en]').catch(()=>'');if(!/kedim/.test(m)||en!=='cat')fail('yazınca İngilizcesi gösterilmedi: '+m);
      await p.click('#gnMatch .gn-hit');await p.waitForTimeout(300);const x=await p.evaluate(()=>__t.gnL()[0]);if(x.w!=='cat'||x.n!=='kedim')fail('ad + İngilizce kaydedilmedi: '+JSON.stringify({w:x.w,n:x.n}));
      const lab=await p.textContent('#galView .nb-pg .nb-lab');if(!/cat/.test(lab)||!/kedim/.test(lab))fail('sayfa etiketinde kendi adı + İngilizce yok: '+lab);
      if(!await p.evaluate(()=>__t.P.learned.includes('cat')))fail('eşleşen kelime öğrenilenlere eklenmedi');
      // sözlükte olmayan ad
      await p.evaluate(()=>{const g=__t.gnL();delete g[0].w;delete g[0].n;__t.gnS(g);__t.renderAlbum();document.getElementById('gnMore').open=true});await p.waitForTimeout(200);
      await p.click('#galView [data-gn="lab"]');await p.fill('#gnName','Zorp Blip');await p.waitForTimeout(150);
      if(await p.$('#gnMatch .gn-hit'))fail('sözlükte olmayan ad eşleşti');await p.click('#gnMatch [data-gname]');await p.waitForTimeout(200);
      const y=await p.evaluate(()=>__t.gnL()[0]);if(y.n!=='Zorp Blip'||y.w)fail('kendi adı saklanmadı: '+JSON.stringify(y.n));
      // ekle → 3 farklı kelime: Benim Sözlüğüm oyunu
      await p.evaluate(()=>{const g=__t.gnL();g[0].w='cat';g[0].n='kedim';__t.gnS(g);__t.renderAlbum()});await p.waitForTimeout(300);
      if(!await p.$('#gSz'))fail('3 kelimeyle Benim Sözlüğüm kartı yok');else{
        const st0=await p.evaluate(()=>__t.P.stars);await p.click('#gSz');await p.waitForTimeout(400);
        for(let r=0;r<5;r++){const st=await p.evaluate(()=>{const q=document.querySelector('#jrBox .sz-q b');const g=[...document.querySelectorAll('#jrBox [data-sz]')];return{en:q&&q.textContent,n:g.length,small:Math.min(...g.map(x=>x.getBoundingClientRect().height))}});
          if(st.n!==3&&st.n!==4)fail('sözlük oyununda kart sayısı: '+st.n);if(st.small<120)fail('sözlük kartları küçük: '+st.small);
          const ids=await p.$$eval('#jrBox [data-sz]',x=>x.map(b=>b.dataset.sz));const tg={cat:'cat',dog:'dog',sun:'sun'}[st.en];
          const wrong=ids.find(i=>i!==tg);if(r===0&&wrong){await p.click(`#jrBox [data-sz="${wrong}"]`);await p.waitForTimeout(100);if(!await p.$eval(`#jrBox [data-sz="${wrong}"]`,x=>x.disabled))fail('yanlış kart sönmedi (hatasız öğrenme)')}
          await p.click(`#jrBox [data-sz="${tg}"]`);await p.waitForTimeout(1300)}
        if(!/buldun/.test(await p.textContent('#jrBox')))fail('5 turdan sonra bitiş yok');if(await p.evaluate(()=>__t.P.stars)<=st0)fail('sözlük oyunu yıldız vermedi')}}
    await p.close()}
  // ---- 4) zamansız Ev Avı ----
  {const p=await start(4,{width:360,height:640});await p.evaluate(()=>__t.openHunt());await p.waitForTimeout(800);
    const r=await p.evaluate(()=>({ring:!!document.getElementById('hnRing'),txt:document.getElementById('hunt').innerText}));
    if(r.ring||/⏳/.test(r.txt))fail('Ev Avı\'nda kum saati / süre halkası var');if(!/Bulunca dokun/.test(r.txt))fail('"Bulunca dokun!" yok');
    if(/Take your time|Acele et/.test(await p.evaluate(()=>window.__said.join('|'))))fail('Ev Avı süre hatırlatması konuşuyor');
    await p.close()}
  // ---- 5) yaş önizlemesi ----
  {const p=await b.newPage({viewport:{width:360,height:740}});p.on('pageerror',e=>fail('JS: '+e.message));await p.goto(U);await p.click('#wGuest');
    await p.click('#wzBody [data-age="3"]');await p.waitForTimeout(150);const t3=await p.textContent('#wzAgePv').catch(()=>'');if(!/Yazısız harita, büyük fırçalar ve sakin tempo/.test(t3))fail('3 yaş önizlemesi yok: '+t3);
    await p.click('#wzBody [data-age="7"]');await p.waitForTimeout(150);const t7=await p.textContent('#wzAgePv').catch(()=>'');if(!/Okul Yolum/.test(t7))fail('7 yaş önizlemesi yok: '+t7);
    if(await p.$eval('#wzBody [data-age="7"]',x=>!x.classList.contains('sel')))fail('seçilen yaş işaretlenmedi');
    await p.waitForSelector('#wzSkip',{timeout:4000}).catch(()=>fail('önizlemeden sonra sihirbaz ilerlemedi'));
    await p.close()}
  {const p=await start(5,{width:390,height:844});await p.evaluate(()=>{__t.openSetup('edit')});await p.waitForTimeout(200);
    const t=await p.textContent('#suAgePv').catch(()=>'');if(!/5 yaşında/.test(t))fail('profil düzenlemede yaş önizlemesi yok: '+t);
    await p.click('#suAges [data-age="6"]');await p.waitForTimeout(150);if(!/Okul Yolum, adım adım çizim ve sayıyla boya/.test(await p.textContent('#suAgePv')))fail('profil düzenlemede önizleme güncellenmedi');
    await p.close()}
  // ---- 6) Duygular (.75 kullanıcı kararı: tek seçici Duygu Pusulası) → sakinleşme aracı → Şimdi nasılsın? → önce/sonra kaydı ----
  {const p=await start(5,{width:360,height:640});await p.evaluate(()=>__t.show('feel'));await p.waitForTimeout(300);
    if(await p.isVisible('#fCheck'))fail('eski 6 yüzlü seçici hâlâ görünüyor (tek seçici olmalı)');
    await p.click('#eComp [data-ec="mutlu"]');await p.waitForTimeout(150);if(await p.evaluate(()=>__t.P.feel[Object.keys(__t.P.feel).pop()])!=='happy')fail('pusula seçimi günlük duyguyu kaydetmedi');
    for(const k of ['uzgun','korkmus']){await p.click(`#eComp [data-ec="${k}"]`);await p.waitForTimeout(200);const v=await box(p,'#eTool');if(!v)fail(k+': sakinleşme aracı açılmadı');else if(v.t>640)fail(k+': araç ekran dışında')}
    // nefes balonu (3 nefes) → "Şimdi nasılsın?"
    await p.click('#eComp [data-ec="kizgin"]');await p.waitForTimeout(200);const bal=await p.evaluate(()=>window.BDS_EMOTION_REGULATION.EMOTION_COMPASS.find(x=>x.toolId==='breath_balloon').id);
    await p.click(`#eComp [data-ec="${bal}"]`);await p.waitForTimeout(200);
    for(let i=0;i<4;i++){if(await p.evaluate(()=>document.getElementById('ecBal').classList.contains('done')))break;await p.locator('#ecBal').scrollIntoViewIfNeeded();const bb=await p.locator('#ecBal').boundingBox();
      await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2);await p.mouse.down();await p.waitForTimeout(750);await p.mouse.up();await p.waitForTimeout(150)}
    await p.waitForTimeout(2100);if(!/Şimdi nasılsın/.test(await p.textContent('#fToday')))fail('nefes bitince "Şimdi nasılsın?" çıkmadı: '+await p.textContent('#fToday'));
    await p.click('#eComp [data-ec="mutlu"]');await p.waitForTimeout(200);if(!/Nefes iyi geldi/.test(await p.textContent('#fToday')))fail('sonra cevabı yok: '+await p.textContent('#fToday'));
    if(await p.isVisible('#fInv'))fail('eski davet kartı görünmemeli');
    const L=await p.evaluate(()=>__t.P.feelLoop);if(!L||!L.length||L[L.length-1].a!=='happy')fail('önce → sonra kaydı: '+JSON.stringify(L));
    await p.close()}
  await b.close();srv.stop&&srv.stop();
  if(errs.length){console.log('HATA:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: Çizimlerim sekmesi + öğretmen metni, 360px tek ekran (boyama, serbest çiz, ders 3 aşama, fotoğraf, çizgi), özel renk kartı, Defterim sözlük bağı + Benim Sözlüğüm, zamansız Ev Avı, yaş önizlemesi, duygu → balon nefesi → şimdi nasılsın döngüsü');
})().catch(e=>{console.log('HATA:',e);process.exit(1)});
