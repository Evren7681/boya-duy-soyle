// 3D paket (src/assets-pack/flow-3d-v1, flow3d.js): Masal Kasabası (Harita ekranı), bina → oda, oda sahne bandı + canlı karakter,
// canlı karakterlerde tek video / sessiz / "hareketi azalt"ta video yok, olay hareketleri (doğru · yanlış: sakin resim), masal ve Keşif sahneleri,
// çevrimdışı önbellek ve video parça isteği (Range → 206), boyama sayfalarına dokunulmadığı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const R=path.join(__dirname,'..');
  const K='src/assets-pack/flow-3d-v1/';const M=JSON.parse(fs.readFileSync(path.join(R,K,'manifest.json'),'utf8'));
  {for(const c of M.karakterler)for(const a of Object.values(c.animasyonlar))for(const f of [a.video,a.kapak])if(!fs.existsSync(path.join(R,K,f)))fail('dosya yok: '+f);
    for(const s of M.sahneler)if(!fs.existsSync(path.join(R,K,s.resim)))fail('sahne yok: '+s.resim);
    for(const z of M.zeminler)if(!fs.existsSync(path.join(R,K,z.resim)))fail('zemin yok: '+z.resim);
    for(const f of Object.values(M.masalKapaklari))if(!fs.existsSync(path.join(R,K,f)))fail('masal kapağı yok: '+f);
    for(const [o,s] of Object.entries(M.kesifOdalari))if(!M.sahneler.some(x=>x.id===s))fail('Keşif odasının sahnesi listede yok: '+o+' → '+s);
    if(!/'atolye39\.js','flow3d\.js'/.test(fs.readFileSync(path.join(R,'gec.js'),'utf8')))fail('flow3d.js gec.js listesinde değil');
    for(const f of ['sw.js','tools/build.mjs'])if(!fs.readFileSync(path.join(R,f),'utf8').includes("'flow3d.js'"))fail(f+' flow3d.js\'i içermiyor');
    const js=fs.readFileSync(path.join(R,'flow3d.js'),'utf8');if(/https?:\/\//.test(js.replace(/\/\/[^\n]*/g,'')))fail('flow3d.js dış adres içeriyor');
    if(/canli-karakter\.js/.test(fs.readFileSync(path.join(R,'gec.js'),'utf8')+fs.readFileSync(path.join(R,'index.html'),'utf8')))fail('paketin kendi .js dosyası yükleniyor');
    const sw=fs.readFileSync(path.join(R,'sw.js'),'utf8');if(!/status: 206/.test(sw)||!/Content-Range/.test(sw))fail('sw.js video parça isteğini (Range) karşılamıyor')}
  const U=await srv.start();const b=await chromium.launch();
  const boy=(p,s)=>E(p,q=>{const e=document.querySelector(q);if(!e)return 0;const r=e.getBoundingClientRect();return Math.min(r.width,r.height)},s);
  /* 2026-12-29: ana ekran, karşılama, uyku ekranı 3D; resim gelmezse eski çizim geri döner */
  {const p=await open({b,U,errs,age:4,noHide:true,vp:{width:390,height:844}});await E(p,async()=>{await BDS_GEC.ready;__t.show('hub')});await W(p,1200);
    const h=await E(p,()=>({t:!!document.querySelector('.town-map.f3ok .town-3'),d:!!document.querySelector('.hub-day-bg.f3ok .nx-3'),g:!!document.querySelector('.town-g image'),svg:getComputedStyle(document.querySelector('.town-map>svg')).visibility}));
    if(!h.t||!h.d||!h.g||h.svg!=='hidden')fail('ana ekran 3D değil: '+JSON.stringify(h));
    await E(p,()=>__t.show('stop'));await W(p,900);const ad=()=>E(p,()=>{const k=document.querySelector('#ritSv .rit3');return k&&!k.hidden?k.dataset.adim:null});if(await ad()!=='0')fail('uyku ekranında 3D oda yok: '+await ad());
    let i=1;for(const id of ['pajamas','blanket','dim_lamp']){await p.click(`#ritSteps [data-rit="${id}"]`,{force:true});await W(p,250);if(await ad()!==String(i))fail('uyku adımı '+id+': 3D oda '+await ad());i++}
    await E(p,()=>{stopSpeech();__t.show('welcome')});await W(p,900);if(!(await p.$('#welcome>.w3-bg.f3ok')))fail('karşılamada 3D zemin yok');if(!/Boya\s*Duy\s*Söyle/.test(await E(p,()=>document.querySelector('.w3-ad').innerText)))fail('karşılamada ad yazısı yok');await p.close()}
  /* 2026-12-29 (2): Harita zemini, esnaf kartı, sokak, fırın, Boya sayfası sırası */
  {const p=await open({b,U,errs,age:5,noHide:true,vp:{width:390,height:844}});const bak=async(ekran,q,ad)=>{await E(p,async s=>{await BDS_GEC.ready;__t.show(s)},ekran);await p.waitForSelector(q,{timeout:6000,state:'attached'}).catch(()=>fail(ad))};
    await bak('hub','#hubStreet [data-street="vet"] .hs-ic.f3ok','ana ekran sokağında yer resmi yok');await bak('journey','#jrMap.f3ok>.jr-3','Harita zemini 3D değil');
    if(await E(p,()=>getComputedStyle(document.querySelector('#jrMap .jr-road')).visibility)!=='visible')fail('Harita yolu görünmüyor');
    await bak('tales','#tales .esnaf-3.f3ok','Masallar kartında baykuş resmi yok');await bak('games','#games .esnaf-3.f3ok','Oyunlar kartında fırıncı resmi yok');await bak('home','#k3Easel.f3ok','Boya sayfasının üst resmi yok');
    const y=await E(p,()=>['buddy','groups','toGames'].map(i=>document.getElementById(i).getBoundingClientRect().top));if(!(y[0]<y[1]&&y[1]<y[2]))fail('Boya sayfasında resimler kartlardan önce değil: '+y);await p.close()}
  /* 2026-12-29 gece: kart resimleri, kelime resmi ve adalet kuralı */
  {const p=await open({b,U,errs,age:5,noHide:true,vp:{width:390,height:844}});const n=(ek,q,az)=>E(p,async([ek,q,az])=>{await BDS_GEC.ready;__t.show(ek);for(let i=0;i<30;i++){await new Promise(r=>setTimeout(r,200));const k=document.querySelectorAll(q).length;if(k>=az)return k}return document.querySelectorAll(q).length},[ek,q,az]);
    for(const [ek,q,az] of [['games','#games .gm-i.kr3',40],['listen','#listen .ic.kr3',21],['atelier','#atelier .ic.kr3',9],['values','#values .vi.kr3',18],['home','#groups .gi.kr3',8],['garage','#garage .ga3',1]]){const k=await n(ek,q,az);if(k<az)fail(ek+' ekranında kart resmi az: '+k)}
    const ad=await E(p,async()=>{const mk=ids=>{const d=document.createElement('div');d.className='arena';d.innerHTML=ids.map(i=>`<button data-i="${i}">${svgOf(byId(i))}</button>`).join('');document.body.append(d);d.querySelectorAll('button').forEach(x=>paintC(x,byId(x.dataset.i)));return d};const x=mk(['cat','dog']),y=mk(['cat','v2_friendly_dragon']);await new Promise(r=>setTimeout(r,300));const o=[x.querySelectorAll('.kel3').length,x.classList.contains('duz3'),y.classList.contains('duz3')];x.remove();y.remove();return o});
    if(ad[0]!==2||ad[1]||!ad[2])fail('kelime resmi / adalet kuralı: '+ad);await p.close()}
  {const e2=[];const p=await open({b,U,errs:e2,age:5,noHide:true,vp:{width:390,height:844}});await p.route(/ana-kasaba\.webp|umi-uyuyor\.webp/,r=>r.abort());await E(p,async()=>{await BDS_GEC.ready;__t.show('hub');document.querySelector('.town-3').src='src/assets-pack/flow-3d-v1/yok.webp'});await W(p,900);
    const v=await E(p,()=>({n:document.querySelectorAll('.town-3').length,s:getComputedStyle(document.querySelector('.town-map>svg')).visibility}));if(v.n||v.s!=='visible')fail('kasaba resmi gelmeyince çizim geri dönmedi: '+JSON.stringify(v));
    await E(p,()=>__t.show('stop'));await W(p,900);if(await E(p,()=>document.getElementById('stopRit').classList.contains('r3')))fail('uyku resmi gelmeyince çizim geri dönmedi');await p.close()}
  for(const vp of [{width:360,height:800},{width:800,height:360},{width:1024,height:768}]){
    const p=await open({b,U,errs,age:6,noHide:true,vp});await E(p,async()=>{await BDS_GEC.ready;__t.show('journey')});await p.waitForSelector('#k3d [data-k3d]',{timeout:10000}).catch(()=>fail(vp.width+': Harita ekranında Masal Kasabası yok'));
    const d=await E(p,()=>{const im=document.querySelector('#k3d .k3d img').getBoundingClientRect();return [...document.querySelectorAll('#k3d [data-k3d]')].map(b=>{const r=b.getBoundingClientRect();
      return {id:b.dataset.k3d,w:r.width,h:r.height,cx:(r.left+r.width/2-im.left)/im.width*100,cy:(r.top+r.height/2-im.top)/im.height*100}})});
    for(const a of M.kasabaDokunmaAlanlari){const x=d.find(q=>q.id===a.sahne);if(!x){fail(vp.width+': kasabada dokunma alanı yok: '+a.sahne);continue}
      if(Math.min(x.w,x.h)<56)fail(vp.width+': dokunma alanı 56 px altında: '+a.sahne+' '+Math.round(x.w)+'×'+Math.round(x.h));
      if(Math.abs(x.cx-(a.x+a.w/2))>1.5||Math.abs(x.cy-(a.y+a.h/2))>1.5)fail(vp.width+': '+a.sahne+' binayla hizalı değil ('+x.cx.toFixed(1)+','+x.cy.toFixed(1)+')')}
    if(vp.width===360){
      // bina → oda (+ sahne bandı ve canlı karakter)
      const HED={'firin-ayi':['at7','firinci-ayi'],'terzi-tavsan':['tailor','terzi-tavsan'],'garaj-tilki':['garage','garajci-tilki'],'kutuphane-baykus':['at7','kutuphaneci-baykus'],'tiyatro':['kukla',null],'agac-ev':['kesif',null]};
      for(const [k,[scr,c]] of Object.entries(HED)){await E(p,()=>__t.show('journey'));await W(p,300);await E(p,()=>document.getElementById('k3d').scrollIntoView());await p.click(`[data-k3d="${k}"]`);await W(p,1500);
        if(await E(p,()=>__t.scr)!==scr){fail(k+' binası '+scr+' açmadı: '+await E(p,()=>__t.scr));continue}
        if(k==='agac-ev'){if(!(await E(p,()=>{const r=document.getElementById('ksRoom');return !r.hidden&&r.dataset.room==='agacev'&&!!r.querySelector('.ks3d')})))fail('ağaç ev Keşif odasını 3D sahnesiyle açmadı');continue}
        const s=await E(p,()=>{const b=document.querySelector('.scr.on > .s3d');return b&&{img:!!b.querySelector('.s3d-i'),c:(b.querySelector('[data-c3d]')||{}).dataset}});
        if(!s||!s.img)fail(k+': odada sahne bandı yok');else if(c&&(!s.c||s.c.c3d!==c))fail(k+': odanın canlı karakteri yok');
        if(k==='garaj-tilki'&&!(await p.$('#garage .scr-garage, #garage [data-car], #garage button:not([data-c3d])')))fail('garajın kendi düğmeleri kayboldu')}
      // canlı karakterler: 9 kart, hızlı dokunuşta tek video, sessiz
      await E(p,()=>__t.show('journey'));await W(p,400);const ids=await E(p,()=>[...document.querySelectorAll('#k3d [data-c3d]')].map(e=>e.dataset.c3d));
      if(ids.length!==9)fail('kasaba dostları 9 değil: '+ids.length);
      for(let i=0;i<2;i++)for(const id of ids){await p.click(`#k3d [data-c3d="${id}"]`,{force:true});await W(p,40)}
      await W(p,300);const v=await E(p,()=>[...document.querySelectorAll('video')].map(x=>({m:x.muted,s:x.dataset.src||''})));/* video cihazdaki kopyadan (blob) oynar; dosya adı data-src'de */
      if(v.length!==1)fail('hızlı dokunuşta video sayısı '+v.length);else{if(!v[0].m)fail('video sessiz değil');if(!v[0].s.includes(ids[ids.length-1]))fail('son dokunulan karakter oynamıyor: '+v[0].s)}
      if((await E(p,()=>document.querySelectorAll('.c3d.oynuyor').length))>1)fail('birden çok kart oynuyor görünüyor');
      if(await boy(p,'#k3d [data-c3d]')<56)fail('karakter kartı 56 px altında');
      // olaylar
      await E(p,()=>BDS_3D.dur());await E(p,()=>BDS_3D.olay('yanlis'));await W(p,400);
      const y=await E(p,()=>{const k=document.getElementById('u3d');return k&&{on:k.classList.contains('on'),sakin:k.classList.contains('sakin'),vid:!!k.querySelector('video'),img:(k.querySelector('img')||{}).src||'',pe:getComputedStyle(k).pointerEvents}});
      if(!y||!y.on||!y.sakin||y.vid||!/karakterler\/(umi|babi)\.webp/.test(y.img))fail('yanlışta sakin duran resim gösterilmedi: '+JSON.stringify(y));if(y&&y.pe!=='none')fail('köşe kartı dokunuşları engelliyor');
      await W(p,1300);await E(p,()=>BDS_3D.olay('dogru'));await W(p,500);const g=await E(p,()=>({c:BDS_3D.calan(),u:!!document.querySelector('#u3d.on [data-c3d]')}));
      if(!g.u||!g.c||g.c.h!=='merhaba')fail('doğru cevapta (aferin dosyası yokken) merhaba oynamadı: '+JSON.stringify(g));
      // masal + uyku sahnesi
      await E(p,()=>{BDS_3D.dur();__t.show('tales')});await W(p,300);await E(p,()=>openTale('b3','read'));await p.waitForSelector('#tlStage img.t3d',{timeout:8000}).catch(()=>fail('Neşeli Tren masalında oyuncak tren sahnesi yok'));await E(p,()=>stopSpeech());
      if(!(await p.$('#tlStage img.t3d.zemin')))fail('boyama sırasında karaktersiz zemin yok');
      /* sürüm 8: kapaklar (dokun-oyna masallarının hepsi), masal sonu ödülü */
      await E(p,()=>__t.show('tales'));await W(p,900);const kp=await E(p,()=>[...document.querySelectorAll('#tales [data-pj],#tales [data-pt-tale]')].filter(e=>!e.querySelector('img.mk3d')).length);if(kp)fail(kp+' masal kartında 3D kapak yok');
      await E(p,()=>{openTale('redhood','listen');document.getElementById('tlQ').innerHTML='<div class="moral">x</div>'});await W(p,500);if(!(await p.$('#tlQ .mo3d')))fail('masal sonunda ödül resmi yok');await E(p,()=>stopSpeech());
      await E(p,()=>openTale('redhood','read'));await W(p,800);if(await p.$('#tlStage img.t3d'))fail('konusu uymayan masala 3D sahne kondu');await E(p,()=>stopSpeech());
      /* Sprint 40 (kullanıcı kararı: 3D Umi): masal metni kanguru Umi'ye uyarlandı, orman pikniği sahnesi bağlı; metinde ayıcık kalmadı */
      {const t=await E(p,()=>{const t=TALES.find(x=>x.id==='bobo');return {s:BDS_3D.MASAL.bobo,a:JSON.stringify(t).match(/ayıcık|the bear/gi)}});if(t.s!=='orman-piknigi')fail('Paylaşan Umi masalına orman pikniği sahnesi bağlı değil');if(t.a)fail('masalda hâlâ ayıcık geçiyor: '+t.a.join())}
      // boyama sayfaları aynı
      if(await E(p,()=>CPICS().some(x=>/flow-3d|webp/.test(JSON.stringify(x)))))fail('3D resim boyama sayfası yapılmış')}
    await p.close()}
  // 2026-12-28 kullanıcı kararı: 3D Umi (ve Babi) eski çizimin yerini alır; uyku pozu ve aksesuarlı Umi çizim kalır
  {const p=await open({b,U,errs,age:5,noHide:true});await E(p,async()=>{await BDS_GEC.ready;__t.show('hub')});await W(p,1200);
    const h=await E(p,()=>({ikiz:[...document.querySelectorAll('#hub .hub-twins .guide-b image')].map(i=>i.getAttribute('href')),cizim:document.querySelectorAll('#hub .hub-twins .guide-b svg:not(.bobo3d)').length,
      uyku:/bobo3d/.test(boboHtml('sleeping_blanket')),nefes:/bobo3d/.test(boboHtml('proud_clap')),selam:/umi\.webp/.test(boboHtml('idle_wave'))}));
    if(!h.ikiz.some(x=>/umi\.webp$/.test(x))||!h.ikiz.some(x=>/babi\.webp$/.test(x)))fail('ana ekranda Umi ve Babi 3D değil: '+h.ikiz.join());if(h.cizim)fail('ana ekranda çizim rehber kaldı');
    if(!h.selam)fail('selam pozunda 3D Umi yok');if(h.uyku)fail('uyku pozu 3D oldu (uyku hareketi yokken çizim kalmalı)');if(h.nefes)fail('özel hareket pozu 3D oldu');
    const w=await E(p,()=>{P.bobo01={head:'artist_beret'};const r=/bobo3d/.test(boboHtml('idle_wave'));delete P.bobo01.head;return r});if(w)fail('aksesuar takılı Umi 3D gösterildi (aksesuar görünmez)');
    await p.close()}
  // hareketi azalt: video oynamaz
  {const cx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'});const p0=await cx.newPage();await p0.close();
    const p=await open({b,U,errs,age:6,noHide:true});await p.emulateMedia({reducedMotion:'reduce'});await E(p,async()=>{await BDS_GEC.ready;__t.show('journey')});await p.waitForSelector('#k3d [data-c3d]',{timeout:10000});
    await p.click('#k3d [data-c3d="umi"]',{force:true});await W(p,400);if((await E(p,()=>document.querySelectorAll('video').length))!==0)fail('hareketi azalt açıkken video oynadı');await p.close();await cx.close()}
  // çevrimdışı + Range (service worker açık)
  {const cx=await b.newContext({viewport:{width:390,height:844}});const p=await cx.newPage();await p.goto(U);await E(p,()=>navigator.serviceWorker.ready);await W(p,1500);
    const r=await E(p,async u=>{const a=await fetch(u,{headers:{Range:'bytes=0-99'}});const t=await fetch(u);const n=(await t.arrayBuffer()).byteLength;const c=await fetch(u,{headers:{Range:'bytes=100-'}});
      return {s:a.status,l:(await a.arrayBuffer()).byteLength,cr:a.headers.get('content-range'),n,s2:c.status,l2:(await c.arrayBuffer()).byteLength}},K+'animasyonlar/umi-merhaba.mp4');
    if(r.s!==206||r.l!==100||!/^bytes 0-99\//.test(r.cr||''))fail('video parça isteği 206/100 bayt dönmedi: '+JSON.stringify(r));if(r.s2!==206||r.l2!==r.n-100)fail('açık uçlu parça isteği yanlış: '+JSON.stringify(r));
    const on=await E(p,async u=>!!(await caches.match(u)),K+'karakterler/umi.webp');if(!on)fail('Umi resmi kurulumda önbelleğe girmedi');
    await cx.setOffline(true);await p.reload();await W(p,1500);
    const o=await E(p,async u=>{let v=0;try{const a=await fetch(u,{headers:{Range:'bytes=0-9'}});v=a.status}catch(e){}return {v,welcome:!!document.querySelector('.scr.on')}},K+'animasyonlar/umi-merhaba.mp4');
    if(!o.welcome)fail('çevrimdışı açılmadı');if(o.v!==206)fail('çevrimdışı video parçası önbellekten gelmedi: '+o.v);await cx.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA flow3d:\n - '+errs.join('\n - '));process.exit(1)}console.log('flow3d: tamam')})().catch(e=>{console.error(e);process.exit(1)});
