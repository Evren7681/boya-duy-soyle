// Görseller gelince devreye girsin (Sprint 3 · adım 4): stüdyo sahne görseli + drop.json noktaları geldiğinde masalda
// noktalar görselin üstündeki yerlere taşınır; aynı kelimeyi taşıyan masal noktası anlatımını korur, kalanlar genel cümleyle eklenir.
// Görsel yokken masal aynen kalır. Umi pozu gelince masaldaki Umi stüdyo görseline geçer.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const sharp=require('sharp');const U=await srv.start();const b=await chromium.launch();
  const webp=await sharp({create:{width:1600,height:900,channels:3,background:'#8fd18f'}}).webp().toBuffer(),bobo=await sharp({create:{width:640,height:640,channels:4,background:{r:200,g:150,b:80,alpha:.6}}}).webp().toBuffer();
  const MAN={v:1,items:{'scene/sunny_meadow':{u:'studio/scene/sunny_meadow.aaaa1111.webp',w:1600,h:900,t:'webp'},'bobo/idle_wave':{u:'studio/bobo/idle_wave.bbbb2222.webp',w:640,h:640,t:'webp',pre:1},'bobo/happy_jump':{u:'studio/bobo/happy_jump.cccc3333.webp',w:640,h:640,t:'webp',pre:1}},
    slots:{'scene/sunny_meadow':{hs:[{id:'sun',x:86,y:16,en:'sun',tr:'güneş'},{id:'tree',x:10,y:34,en:'tree',tr:'ağaç'},{id:'butterfly',x:50,y:22,en:'butterfly',tr:'kelebek'}]}},tales:[]};
  async function run(man,ageV){const p=await (await b.newContext({viewport:{width:1024,height:800},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>fail('JS: '+e.message));
    // stüdyo resmi ↔ koddaki çizim karşılaştırması; paket 03 sahneleri kapalı (tests/kod-paketleri.cjs'te sınanır)
    await p.addInitScript(()=>{Object.defineProperty(window,'BDS_SCENES_03A',{configurable:true,get(){},set(){}});Object.defineProperty(window,'BDS_SCENES_03B',{configurable:true,get(){},set(){}})});
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={openPtale,get PT(){return PT},get P(){return P}}}')})});
    if(man){await p.route('**/studio-manifest.js',r=>r.fulfill({contentType:'text/javascript',body:`self.BDS_STUDIO=${JSON.stringify(man)};`}));
      await p.route('**/studio/**',r=>r.fulfill({body:/bobo/.test(r.request().url())?bobo:webp,contentType:'image/webp'}))}
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${ageV}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${ageV}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));
    await p.evaluate(()=>__t.openPtale('bobo_shares_apples'));await p.waitForTimeout(500);
    const hs=await p.$$eval('#ptHs [data-hs]',x=>x.map(e=>({id:e.dataset.hs,l:e.style.left,t:e.style.top})));const st=await p.$eval('#ptStage svg',e=>e.dataset.studio||'');
    return {p,hs,st}}
  // görsel yok: masalın kendi noktaları
  {const {p,hs,st}=await run(null,5);if(st)fail('görsel yokken stüdyo sahnesi');if(hs.map(h=>h.id).join()!=='apple_tree,picnic_mat,meadow_sun')fail('görsel yokken noktalar değişti: '+hs.map(h=>h.id));
    const bu=await p.$eval('#ptStage [data-story-bobo-slot] image',e=>e.getAttribute('href'));if(/studio\//.test(bu))fail('görsel yokken stüdyo Umi');await p.close()}
  // görsel var (5 yaş): 3 nokta, görseldeki yerlerde; ağaç ve güneş masalın anlatımını korur, kelebek genel cümle
  {const {p,hs,st}=await run(MAN,5);if(st!=='1')fail('stüdyo sahnesi kullanılmadı');
    const want={'sc_sunny_meadow_meadow_sun':['86%','16%'],'sc_sunny_meadow_apple_tree':['10%','34%'],'sc_sunny_meadow_butterfly':['50%','22%']};
    if(hs.length!==3)fail('nokta sayısı: '+hs.length+' '+hs.map(h=>h.id));for(const h of hs){const w=want[h.id];if(!w)fail('beklenmeyen nokta: '+h.id);else if(h.l!==w[0]||h.t!==w[1])fail(`${h.id} yeri ${h.l},${h.t} ≠ ${w}`)}
    const orig=await p.evaluate(()=>window.BDS_PLAYABLE_TALES.getTaleById('bobo_shares_apples').hotspots.find(h=>h.id==='meadow_sun').enChunk);
    await p.evaluate(()=>window.__said=[]);await p.click('#ptHs [data-hs="sc_sunny_meadow_meadow_sun"]',{force:true});await p.waitForTimeout(200);
    if(!(await p.evaluate(()=>window.__said.join('|'))).includes(orig))fail('eşleşen nokta masal anlatımını korumadı');
    await p.evaluate(()=>window.__said=[]);await p.click('#ptHs [data-hs="sc_sunny_meadow_butterfly"]',{force:true});await p.waitForTimeout(200);
    if(!/Look! Butterfly!/.test(await p.evaluate(()=>window.__said.join('|'))))fail('yeni noktanın cümlesi yok');
    const hd=await p.evaluate(()=>({sun:(__t.P.heardT||{}).sun>0,bf:!!((__t.P.heardX||{}).butterfly||(__t.P.heardT||{}).butterfly)}));if(!hd.sun||!hd.bf)fail('stüdyo noktası deftere işlenmedi: '+JSON.stringify(hd));
    if(await p.evaluate(()=>window.BDS_PLAYABLE_TALES.getTaleById('bobo_shares_apples').hotspots.some(h=>h._sc)))fail('katalogdaki masal kirlendi');
    const bu=await p.$eval('#ptStage [data-story-bobo-slot] image',e=>e.getAttribute('href'));if(!/studio\/bobo\//.test(bu))fail('stüdyo Umi pozu kullanılmadı: '+bu.slice(0,60));
    await p.close()}
  // 3 yaş: 2 büyük nokta
  {const {p,hs}=await run(MAN,3);if(hs.length!==2||!hs.every(h=>/^sc_/.test(h.id)))fail('3 yaşta stüdyo noktaları: '+hs.map(h=>h.id));await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('GÖRSEL GELİNCE:\n- '+errs.join('\n- '));process.exit(1)}console.log('gorsel-gelince: tamam (sahne görseli + noktalar, anlatım korunur, Umi pozu, görsel yokken aynen)')})().catch(e=>{console.error(e);process.exit(1)});
