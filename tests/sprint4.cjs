// Sprint 4 "Derinlik ve sağlamlık": kuaför bakım zinciri + Umi saç boyama, pistte gerçek yol + konfeti, paket dosyası olmadan yedek çalışma
// ve açılışa yük getirmeme, ilk 15 saniye kartları + Aile paketi sayfası (bayrak arkasında), Dostların Görevi, mevsim boyaması.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const page=async(o={})=>{const cx=await b.newContext({viewport:{width:1024,height:768},serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS'+(o.tag?' ('+o.tag+')':'')+': '+e.message));
    if(o.time)await p.clock.setFixedTime(new Date(o.time));if(o.flags)await p.addInitScript(f=>{window.BDS_FLAGS=f},o.flags);
    if(o.noPack){await p.route('**/studio-paketler.js',r=>r.fulfill({contentType:'text/javascript',body:''}));await p.route('**/studio-paketler-1b.js',r=>r.fulfill({contentType:'text/javascript',body:''}))}
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,day,dk,save,openTailor,openGarage,gaRender,gaTrackGo,gaFinish,missionToday,missionFriend,renderStop,mlLoad,get TK(){return TK},get GA(){return GA},get P(){return P},get pid(){return pid},get scr(){return scr},get pic(){return pic}}}')})});
    await p.goto(U);if(o.intro)return p;
    await p.click('#wGuest');await p.click(`#wzBody [data-age="${o.age||5}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${o.age||5}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await p.waitForTimeout(500);
    await p.evaluate(()=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'));__t.P.bed=null;__t.save()});return p};
  const said=p=>p.evaluate(()=>window.__said.join(' | '));
  // ---- 1) Kuaför: dinle-bul + Umi'nin saç tutamını boyama (3–4 yaş: 2 seçenek, dokunmak adımı bitirir) ----
  let p=await page({age:4});
  await p.evaluate(()=>__t.openTailor());await p.waitForTimeout(300);await p.click('[data-tkh="bobo"]');await p.waitForTimeout(500);
  if(!/Find the shampoo!/.test(await said(p)))fail('Umi şampuanı istemedi: '+await said(p));
  if(await p.locator('#tkBody [data-tkt]').count()!==2)fail('4 yaşta 2 alet yok');
  if(await p.$eval('#tkBody .ga-care',e=>/🧴|🚿|💨|🪮/.test(e.textContent)))fail('adım şeridi cevabı gösteriyor');
  for(let k=0;k<4;k++){const id=await p.evaluate(()=>window.Bakim.HAIR[__t.TK.L.hair.step].id);await p.click(`[data-tkt="${id}"]`,{force:true});await p.waitForTimeout(150)}
  if(await p.evaluate(()=>__t.TK.L.hair.step)!==4)fail('kuaför zinciri bitmedi');
  await p.click('[data-tkst="pink"]',{force:true});await p.waitForTimeout(150);
  const st=await p.locator('#tkStage').boundingBox();await p.mouse.click(st.x+st.width/2,st.y+st.height*.3);await p.waitForTimeout(200);
  const dye=await p.evaluate(()=>({d:__t.TK.L.hair.dye||{},svg:document.querySelector('#tkStage').innerHTML}));
  const pinkHex=await p.evaluate(()=>(window.PAL_PINK=([...document.querySelectorAll('[data-tkst="pink"]')][0]||{}).style.getPropertyValue('--c').trim()));
  if(!Object.values(dye.d).length)fail('saç tutamı boyanmadı');else if(!Object.values(dye.d).every(c=>dye.svg.toLowerCase().includes(c.toLowerCase())))fail('boyanan renk Umi\'nin saçında yok');
  if(!/Pink hair!/.test(await said(p)))fail('saç rengi İngilizce söylenmedi');void pinkHex;
  await p.close();
  // ---- 2) Pist: araç yolu izler, varışta konfeti ----
  p=await page({age:6});await p.evaluate(()=>__t.openGarage());await p.waitForTimeout(300);await p.click('[data-gav="firetruck"]',{force:true});await p.waitForTimeout(300);
  await p.evaluate(()=>{const G=__t.GA;G.stage='track';G.ti=0;G.pos=0;__t.gaRender()});await p.waitForTimeout(400);
  const b1=await p.$eval('#gaRun',e=>e.style.bottom);await p.evaluate(()=>{__t.GA.ti=1;__t.gaTrackGo()});await p.waitForTimeout(400);const b2=await p.$eval('#gaRun',e=>e.style.bottom);
  if(!/%$/.test(b1)||!/%$/.test(b2))fail('araç pist yoluna oturmadı: '+b1+' / '+b2);if(b1===b2)fail('araç yol boyunca yükselip alçalmıyor: '+b1);
  await p.evaluate(()=>__t.gaFinish());await p.waitForTimeout(150);if(!(await p.$('#gaTrack .ga-conf')))fail('varışta konfeti yok');
  await p.close();
  // ---- 3) paket dosyası yoksa uygulama eski çizimlerle çalışır (yedek) ----
  p=await page({noPack:true,tag:'paketsiz'});await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(800);
  if(!(await p.$('#twIn svg.tw-svg'))||await p.$('#twIn svg.tw-svg02'))fail('paketsiz eski harita çizilmedi');if(await p.$('#twIn [data-friend]'))fail('paketsiz dostlar çizildi');
  if(!(await p.evaluate(()=>!!window.StudioBag&&Object.isFrozen(window.StudioBag))))fail('studio-baglar.js tabloları yok');
  await p.close();
  // ---- 4) açılış: paket dosyası açılışı belirgin yavaşlatmaz (CPU 4×) ----
  const tOpen=async noPack=>{const cx=await b.newContext({viewport:{width:1024,height:768},serviceWorkers:'block'});const q=await cx.newPage();const c=await cx.newCDPSession(q);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
    if(noPack){await q.route('**/studio-paketler.js',r=>r.fulfill({contentType:'text/javascript',body:''}));await q.route('**/studio-paketler-1b.js',r=>r.fulfill({contentType:'text/javascript',body:''}))}const t0=Date.now();await q.goto(U);await q.waitForSelector('#wGuest',{state:'visible'});const t=Date.now()-t0;await cx.close();return t};
  {const a=[],n=[];for(let k=0;k<2;k++){a.push(await tOpen(false));n.push(await tOpen(true))}const d=Math.min(...a)-Math.min(...n);if(d>350)fail(`paket dosyası açılışı ${d} ms yavaşlatıyor`)}
  // ---- 5) ilk 15 saniye: güven kartları; Aile paketi yalnız bayrak açıkken, satın alma düğmesi yok ----
  p=await page({intro:true});await p.waitForTimeout(400);
  {const t=await p.textContent('#wIntro');for(const k of ['Reklam yok','Takip yok','Sakin oyun'])if(!t.includes(k))fail('karşılamada yok: '+k)}
  await p.close();
  for(const on of [false,true]){p=await page(on?{flags:{ucret:true}}:{});await p.evaluate(()=>__t.show('parent'));await p.waitForTimeout(400);
    const pt=await p.$('#pTabs [data-pt="plan"]');if(pt)await pt.evaluate(e=>e.click());await p.waitForTimeout(200);
    const r=await p.evaluate(()=>{const e=document.getElementById('pAile');return {vis:!!e&&!e.hidden&&e.offsetParent!==null,t:e?e.textContent:'',btn:e?e.querySelectorAll('button,a').length:0}});
    if(!on&&r.vis)fail('ücret bayrağı kapalıyken Aile paketi görünüyor');
    if(on){if(!r.vis)fail('bayrak açıkken Aile paketi sayfası yok');for(const k of ['Ücretsiz','Nasıl iptal','silinmez'])if(!r.t.includes(k))fail('Aile paketinde yok: '+k);if(r.btn)fail('Aile paketi sayfasında düğme/bağlantı var')}
    await p.close()}
  // ---- 6) Dostların Görevi ----
  p=await page();
  if(await p.evaluate(()=>[__t.missionFriend({key:'c:red'}),__t.missionFriend({key:'w:cat'}),__t.missionFriend({key:'k:hug'})].join())!=='lulu_owl,pip_hedgehog,toto_turtle')fail('görev → dost eşlemesi');
  await p.evaluate(()=>{__t.P.ritD=__t.dk();__t.save();__t.show('stop')});await p.waitForTimeout(500);
  const fr=await p.evaluate(()=>({f:(document.getElementById('msFr')||{dataset:{}}).dataset.friend,want:__t.missionFriend(__t.missionToday()),vis:!document.getElementById('msFr').hidden}));
  if(!fr.vis||fr.f!==fr.want)fail('görev kartında günün dostu yok: '+JSON.stringify(fr));
  await p.click('#msDone');await p.waitForTimeout(300);if(await p.$eval('#msFr svg',e=>e.dataset.friendPose)!=='happy')fail('görev yapılınca dost sevinmedi');
  await p.evaluate(()=>{__t.P.limit=0;__t.day().sec=0;__t.save();__t.show('journey',{tab:1})});await p.waitForTimeout(900);
  await p.evaluate(()=>window.__said.length=0);await p.$eval(`#twIn [data-friend="${fr.want}"]`,e=>e.click());await p.waitForTimeout(200);
  if(!/Thank you for doing my mission!/.test(await said(p)))fail('dost görev için teşekkür etmedi: '+await said(p));
  await p.evaluate(()=>window.__said.length=0);await p.$eval(`#twIn [data-friend="${fr.want}"]`,e=>e.click());await p.waitForTimeout(200);if(/Thank you for doing/.test(await said(p)))fail('teşekkür tekrarlandı');
  await p.close();
  // ---- 7) mevsim boyaması (Aralık: kardan adam) ----
  p=await page({time:'2026-12-17T11:00:00'});await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(900);
  await p.$eval('[data-season]',e=>e.click());await p.waitForTimeout(300);
  if(!(await p.$('#twIn [data-ssngo="snowman"]')))fail('mevsim noktası boyama düğmesi açmadı');else{await p.$eval('#twIn [data-ssngo="snowman"]',e=>e.click());await p.waitForTimeout(500);
    if(await p.evaluate(()=>__t.scr+'|'+__t.pic.id)!=='color|snowman')fail('kardan adam boyaması açılmadı: '+await p.evaluate(()=>__t.scr+'|'+(__t.pic&&__t.pic.id)))}
  const px='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
  await p.evaluate(px=>{const k='bds_paintedCreations_v1_'+__t.pid,L=JSON.parse(localStorage.getItem(k)||'[]').filter(x=>x.id!=='pc_snowman');L.push({id:'pc_snowman',picId:'snowman',wordEn:'snowman',wordTr:'kardan adam',svgDataUrl:px,createdAt:Date.now()});localStorage.setItem(k,JSON.stringify(L));__t.show('journey',{tab:1})},px);await p.waitForTimeout(900);
  if(!(await p.$('#twIn [data-ssnart] img')))fail('boyanan mevsim eseri kasabada asılı değil');else{await p.evaluate(()=>window.__said.length=0);await p.$eval('#twIn [data-ssnart]',e=>e.click());await p.waitForTimeout(200);if(!/My snowman!/.test(await said(p)))fail('mevsim eseri adını söylemedi')}
  await p.close();
  await b.close();srv.stop();
  if(errs.length){console.error('SPRINT 4:\n- '+errs.join('\n- '));process.exit(1)}console.log('sprint4: tamam (kuaför zinciri + saç boyama, pist yolu, yedek ve açılış, ilk 15 sn + Aile paketi, dostların görevi, mevsim boyaması)')})().catch(e=>{console.error(e);process.exit(1)});
