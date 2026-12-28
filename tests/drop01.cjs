// Drop-01 (Umi hepsi bir arada): drop.json biçimi (yuva adları, 2x2/3x2 sayfa kesme, dokunma noktaları, masal JSON'u, betik reddi)
// ve uygulamadaki bağlantılar: yeni masal (5 sahne, 3. sayfada seçim, sahneye göre dokunma noktaları), Terzi başlıkları,
// Atölye'de Ressam Umi, Garaj itfaiye görseli + Evde boya çıktısı, teraryum kasaba öğeleri. Görseller yokken kodla çizim.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const fs=require('fs'),path=require('path'),os=require('os');
(async()=>{const errs=[];const fail=m=>errs.push(m);const sharp=require('sharp');
  // ---- 1. tarama: gerçek drop-01 klasörü + sahte görseller ----
  const T=fs.mkdtempSync(path.join(os.tmpdir(),'drop01-')),SRC=path.join(T,'drops'),DST=path.join(T,'out'),D=path.join(SRC,'drop-01-bobo-hepsi');
  fs.mkdirSync(D,{recursive:true});fs.mkdirSync(DST);const REPO=path.join(__dirname,'../src/assets-pack/studio-drops/drop-01-bobo-hepsi');
  // görseller depoya geldi; tarama sınavı "yalnız drop.json + masal + svg var, resimler eksik" durumunu kurar (eksikler beklenenlerde görünmeli)
  for(const f of fs.readdirSync(REPO).filter(f=>!/\.(jpe?g|png|webp)$/i.test(f)))fs.copyFileSync(path.join(REPO,f),path.join(D,f));
  const jpg=(w,h,c)=>sharp({create:{width:w,height:h,channels:3,background:c}}).jpeg().toBuffer();
  fs.writeFileSync(path.join(D,'bobo_painter_pose.jpg'),await jpg(1024,1024,'#ffe0b2'));
  fs.writeFileSync(path.join(D,'tailor_dressup_set.jpg'),await jpg(1024,1024,'#f8bbd0'));
  fs.writeFileSync(path.join(D,'terrarium_town_elements.jpg'),await jpg(1920,1080,'#c8e6c9'));
  fs.writeFileSync(path.join(D,'kotu.js'),'alert(1)');
  const {scan}=await import(path.join(__dirname,'../tools/studio-tara.mjs'));const R=await scan({src:SRC,dst:DST,log:()=>{}});const I=R.items;
  if(!I['bobo/painter_wave'])fail('ressam Umi pozu dizine girmedi');
  for(const k of ['artist_beret','flower_crown','space_helmet','sleep_cap'])if(!I['tailor/'+k])fail('2x2 sayfa kesilmedi: tailor/'+k);
  for(const k of ['mushroom_cottage','rainbow_cloud','apple_tree','wildflowers'])if(!I['terrarium/'+k])fail('3x2 sayfa kesilmedi: terrarium/'+k);
  if(I['tailor/artist_beret']&&I['tailor/artist_beret'].w>520)fail('2x2 hücresi yarım boydan büyük');
  if(!I['garage/firetruck_hero_svg']||I['garage/firetruck_hero_svg'].t!=='svg')fail('itfaiye SVG kahramanı yok');
  if(!(R.tales||[]).some(t=>t.id==='bobo_lost_rainbow'))fail('drop masalı alınmadı');
  for(const f of ['story_rainbow_meadow.jpg','story_twilight_cove.jpg','garage_firetruck_lineart.jpg'])if(!(R.pend||[]).some(x=>x.includes(f)))fail('eksik dosya beklenenlerde değil: '+f);
  if(!R.warns.some(w=>/kotu\.js/.test(w)))fail('.js dosyası uyarısız geçti');if(Object.values(I).some(a=>/\.js$/.test(a.u)))fail('.js çıktıya girdi');
  if(!(R.slots['scene/rainbow_meadow']&&R.slots['scene/rainbow_meadow'].hs.length===3))fail('sahne yuvası dokunma noktaları yok');
  if(R.errs.length)fail('tarama hataları: '+R.errs.join(' | '));
  // depodaki gerçek dizin: masal ve yuvalar kayıtlı
  const live=fs.readFileSync(path.join(__dirname,'../studio-manifest.js'),'utf8');if(!/bobo_lost_rainbow/.test(live)||!/bobo\/painter_wave/.test(live))fail('depodaki dizinde drop-01 yok');
  // ---- 2. uygulama ----
  const U=await srv.start();const b=await chromium.launch();
  const page=async(o={})=>{const cx=await b.newContext({viewport:{width:1024,height:768},serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
    p.on('console',m=>{if(m.type()==='error'&&!/favicon|Failed to load resource/.test(m.text()))fail('konsol: '+m.text())});
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)};window.print=()=>{window.__printed=1}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,openPtale,openGarage,gaPrint,renderTerrarium,get PT(){return PT},get GA(){return GA},get scr(){return scr}}}')})});
    if(o.items){const live2=process.env.BDS_DIST==='1'?require('fs').readFileSync(require('path').join(__dirname,'..','studio-manifest.js'),'utf8'):await (await fetch(U+'studio-manifest.js')).text();/* paket kipinde dosya küçültülmüş: biçim kaynaktan okunur */const base=JSON.parse(live2.slice(live2.indexOf('BDS_STUDIO=')+11).trim().replace(/;$/,''));
      await p.route('**/studio-manifest.js',r=>r.fulfill({contentType:'text/javascript',body:`self.BDS_STUDIO=${JSON.stringify(Object.assign(base,{items:o.items}))};`}));
      await p.route('**/studio/**',r=>{const rel=decodeURIComponent(new URL(r.request().url()).pathname).replace(/^\//,'');const f=path.join(DST,rel);
        if(fs.existsSync(f))r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.svg')?'image/svg+xml':f.endsWith('.webp')?'image/webp':'image/jpeg'});else r.fulfill({status:404,body:''})})}
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${o.age||5}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${o.age||5}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));return p};
  // a) görseller yokken (dizin boş öğelerle): masal rafta, 5 sahne, 3. sayfada seçim, sahneye göre dokunma noktaları
  let p=await page({items:{}});
  await p.evaluate(()=>__t.show('tales'));await p.waitForTimeout(500);
  if(!(await p.locator('#ptShelf [data-pt-tale="bobo_lost_rainbow"]').count()))fail('yeni masal rafta yok');
  await p.click('#ptShelf [data-pt-tale="bobo_lost_rainbow"]',{force:true});await p.waitForTimeout(600);
  const tale=await p.evaluate(()=>window.BDS_PLAYABLE_TALES.getTaleById('bobo_lost_rainbow'));
  const seen=[];for(let i=0;i<4;i++){const st=await p.evaluate(()=>({sid:__t.PT.sid,pi:__t.PT.s.pageIndex,scene:document.querySelector('#ptStage svg')&&document.querySelector('#ptStage svg').getAttribute('data-story-scene'),spots:[...document.querySelectorAll('#ptHs [data-hs]')].map(x=>x.dataset.hs),ch:!document.querySelector('#ptChoices').hidden}));
    seen.push(st.scene);const want=tale.pages[i].sceneId;if(st.sid!==want||st.scene!==want)fail(`sayfa ${i+1}: sahne ${st.scene}/${st.sid}, beklenen ${want}`);
    const allowed=tale.hotspots.filter(h=>!h.sceneId||h.sceneId===want).map(h=>h.id);if(st.spots.some(s=>!allowed.includes(s)))fail(`sayfa ${i+1}: başka sahnenin dokunma noktası`);
    if(!st.spots.length)fail(`sayfa ${i+1}: dokunma noktası yok`);
    if((i===2)!==st.ch)fail(`sayfa ${i+1}: seçim ${st.ch?'beklenmedik':'yok'}`);
    if(i===2){if(!(await p.locator('#ptNext').isDisabled()))fail('seçmeden ilerlenebiliyor');await p.click('#ptChoices [data-ch]',{force:true});await p.waitForTimeout(200)}
    await p.click('#ptNext',{force:true});await p.waitForTimeout(500)}
  if(new Set(seen).size<4)fail('sahneler değişmedi: '+seen.join(','));
  // b) Terzi başlıkları: kodla çizim
  const hats=await p.evaluate(()=>{const T=window.Terzi,ids=T.PARTS.crown.items.map(x=>x.id);const L=T.newLook({seed:2});L.out.crown={id:'beret',c:'#e53935',t:'flat'};const a=T.svg(L,{uid:'a'});
    L.out.crown={id:'helmet',c:'#90caf9',t:'flat'};const h=T.svg(L,{uid:'b'});const ph=T.phrase('crown','beret',{en:'red',tr:'kırmızı'},'flat');return {ids,a:/tk-crown/.test(a)&&!/data-studio/.test(a),h:/tk-crown/.test(h),ph:ph&&ph.en}});
  for(const k of ['beret','helmet','sleepcap','wreath'])if(!hats.ids.includes(k))fail('terzi başlığı yok: '+k);if(!hats.a||!hats.h)fail('başlık kodla çizilmedi');if(hats.ph!=='A red artist beret!')fail('başlık cümlesi: '+hats.ph);
  // c) Atölye: Ressam Umi kodla çizim + 2 dokunma noktası, kelime söyler
  await p.evaluate(()=>__t.show('atelier'));await p.waitForTimeout(400);
  if(!(await p.locator('#atPainter .bp-pic svg').count()))fail('Ressam Umi kodla çizilmedi');
  if(await p.locator('#atPainter [data-bpw]').count()!==2)fail('Ressam Umi dokunma noktaları 2 değil');
    await p.evaluate(()=>window.__said=[]);await p.click('#atPainter [data-bpw="paintbrush"]',{force:true});await p.waitForTimeout(300);
  if(!(await p.evaluate(()=>window.__said.some(s=>/paintbrush/i.test(s)))))fail('fırça kelimesi söylenmedi');
  // d) teraryum: kasaba öğeleri, dokununca kelime
  await p.evaluate(()=>__t.show('terra'));await p.waitForTimeout(500);
  const dec=await p.$$eval('#vTerra [data-dec]',x=>x.map(e=>e.dataset.dec));for(const k of ['mushroom_cottage','apple_tree','rainbow_cloud','wildflowers','pond'])if(!dec.includes(k))fail('teraryum öğesi yok: '+k);
  await p.evaluate(()=>window.__said=[]);await p.$eval('#vTerra [data-dec="mushroom_cottage"]',e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true})));await p.waitForTimeout(300);
  if(!(await p.evaluate(()=>window.__said.some(s=>/mushroom house/i.test(s)))))fail('mantar ev kelimesi söylenmedi');
  await p.evaluate(()=>{__t.renderTerrarium();__t.renderTerrarium()});if(await p.locator('#vTerra #terrarium-decor-layer').count()!==1)fail('süs katmanı tekrarlandı');
  // e) Garaj: itfaiye kartı SVG kahramanı (depodaki dizinle), Evde boya ebeveyn kapısından geçer
  await p.close();p=await page();
  await p.evaluate(()=>__t.openGarage());await p.waitForTimeout(400);
  if(!(await p.locator('#gaBody [data-gav="firetruck"] img.ga-hero[data-vk="garage/firetruck_hero_svg"]').count()))fail('itfaiye kartında SVG kahramanı yok');
  await p.evaluate(()=>{const G=__t.GA;G.car=window.Garaj.newCar('firetruck',{seed:1});G.car.c='#e53935';G.stage='hung'});await p.evaluate(()=>__t.gaPrint());await p.waitForTimeout(300);
  if(await p.locator('#jrBox .out-pv').count())fail('Evde boya ebeveyn kapısı olmadan açıldı');
  await p.close();
  // f) görseller geldiğinde: Ressam Umi, Terzi beresi, teraryum mantar evi stüdyo görselini kullanır
  p=await page({items:I});
  await p.evaluate(()=>__t.show('atelier'));await p.waitForTimeout(400);
  if(!(await p.locator('#atPainter img[data-vk="bobo/painter_wave"]').count()))fail('Ressam Umi stüdyo görselini kullanmadı');
  if(await p.locator('#atPainter [data-bpw]').count()!==2)fail('stüdyo Ressam Umi dokunma noktaları yok');
  const st=await p.evaluate(()=>{const T=window.Terzi,L=T.newLook({seed:2});L.out.crown={id:'beret',c:'#e53935',t:'flat'};return T.svg(L,{uid:'s'})});if(!/data-vk="tailor\/artist_beret"/.test(st))fail('Terzi beresi stüdyo hücresini kullanmadı');
  await p.evaluate(()=>__t.show('terra'));await p.waitForTimeout(500);
  if(!(await p.locator('#vTerra [data-dec="mushroom_cottage"][data-studio] image[data-vk="terrarium/mushroom_cottage"]').count()))fail('teraryum mantar evi stüdyo hücresini kullanmadı');
  await p.close();
  // g) 3–4 yaş: Ressam Umi dokunma noktaları 96px, yazı gizli
  p=await page({age:3});await p.evaluate(()=>__t.show('atelier'));await p.waitForTimeout(400);
  const sz=await p.$$eval('#atPainter [data-bpw]',x=>x.map(e=>Math.min(e.getBoundingClientRect().width,e.getBoundingClientRect().height)));if(!sz.length||sz.some(v=>v<96))fail('3–4 yaşta Ressam Umi noktaları küçük: '+sz);
  if(await p.isVisible('#atPainter .bp-txt'))fail('3–4 yaşta Ressam Umi yazısı görünüyor');
  await p.close();
  await b.close();await srv.stop();fs.rmSync(T,{recursive:true,force:true});
  if(errs.length){console.error('DROP-01 HATALARI:\n- '+errs.join('\n- '));process.exit(1)}console.log('drop01: tamam')})().catch(e=>{console.error(e);process.exit(1)});
