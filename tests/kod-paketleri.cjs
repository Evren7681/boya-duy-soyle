// Stüdyo kod paketleri 02–08 (studio-paketler.js) ekranlara bağlı mı?
// 02 kasaba 4 atmosfer + 6 durak + 5 sır · 03a/03b masal sahneleri (bobo/kahraman yuvası, çift dilli noktalar, Dim-to-Sleep)
// 04 Terzi'de Umi 5 yuva + kumaş · 05 Garaj 5 araç, 3 aşamalı yıkama, köprülü pist · 06 büyüyen ağaç, nefes balonu, hatıra çerçeveleri
// 07 mevsim/şenlik katmanı · 08 Pipo, Lulu, Toto. Paket dosyası kaynakla aynı olmalı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  {const r=require('child_process').spawnSync(process.execPath,[path.join(__dirname,'../tools/kod-paket-cevir.mjs'),'--denetle'],{encoding:'utf8'});if(r.status)fail('studio-paketler.js kaynakla aynı değil: node tools/kod-paket-cevir.mjs')}
  const U=await srv.start();const b=await chromium.launch();
  const page=async(o={})=>{const p=await (await b.newContext({viewport:{width:1024,height:768},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>fail('JS: '+e.message));
    if(o.time)await p.clock.setFixedTime(new Date(o.time));if(o.reduce)await p.emulateMedia({reducedMotion:'reduce'});
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,day,save,openPtale,openGarage,gaRender,vtAdd,renderValues,renderWorld,ecBalSvg,frame06,tk04Svg,tkLookSvg,get PT(){return PT},get GA(){return GA},get P(){return P},get pid(){return pid}}}')})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${o.age||5}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${o.age||5}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'));__t.P.bed=null;__t.P.noCalm=false;__t.save()});return p};
  const said=p=>p.evaluate(()=>window.__said.join(' | '));
  // ---- paket dosyası ----
  let p=await page({time:'2026-12-17T08:30:00'});
  const G=await p.evaluate(()=>['BDS_BOBO_PACK01','BDS_TOWN_PACK02','BDS_SCENES_03A','BDS_SCENES_03B','BDS_TAILOR_PACK04','BDS_GARAGE_PACK05','BDS_CALM_PACK06','BDS_SEASONS_PACK07','BDS_FRIENDS_PACK08'].filter(k=>!window[k]));
  if(G.length)fail('yüklenmeyen paket: '+G.join(','));
  // ---- 02: kasaba ----
  await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(1000);
  let t=await p.evaluate(()=>({atm:document.getElementById('wMap').dataset.atm,svg:!!document.querySelector('#twIn svg.tw-svg02'),stops:[...document.querySelectorAll('#wMap [data-wm]')].map(e=>e.dataset.wm).sort().join(),gar:!!document.getElementById('wmGarage'),sp:[...document.querySelectorAll('#wMap [data-spot]')].map(e=>e.dataset.spot),cr:!!document.querySelector('#twIn #garden-creatures-layer')}));
  if(!t.svg)fail('Paket 02 haritası çizilmedi');if(t.atm!=='morning')fail('08:30 sabah atmosferi değil: '+t.atm);if(t.stops!=='album,atelier,games,tales,values'||!t.gar)fail('6 durak yok: '+t.stops);
  if(t.sp.length!==5||!t.sp.includes('secret_pond_frog'))fail('5 sır noktası yok: '+t.sp);if(!t.cr)fail('boyalı dostlar katmanı yeni haritada yok');
  await p.evaluate(()=>window.__said.length=0);await p.$eval('#wMap [data-spot="secret_pond_frog"]',e=>e.click());await p.waitForTimeout(300);
  if(!/happy frog/i.test(await said(p))||!/Vrak/.test(await said(p)))fail('sır kurbağası iki dilli söylenmedi: '+await said(p));
  // atmosfer: Oyun Güneşi bitince gece + uyuyan Umi
  await p.evaluate(()=>{__t.P.limit=10;__t.day().sec=600;__t.renderWorld()});
  t=await p.evaluate(()=>({atm:document.getElementById('wMap').dataset.atm,pose:(document.querySelector('#wmBobo svg')||{dataset:{}}).dataset.boboPose}));if(t.atm!=='night'||t.pose!=='sleeping_blanket')fail('güneş bitince gece/uyuyan Umi değil: '+JSON.stringify(t));
  await p.evaluate(()=>{__t.day().sec=540;__t.renderWorld()});if(await p.evaluate(()=>document.getElementById('wMap').dataset.atm)!=='sunset')fail('güneş batarken gün batımı değil');
  await p.evaluate(()=>{__t.P.limit=0;__t.day().sec=0;__t.renderWorld()});
  // ---- 07: mevsim (Aralık → kış fenerleri) + nokta ----
  t=await p.evaluate(()=>({id:(document.querySelector('.tw-season')||{dataset:{}}).dataset.seasonId,pe:getComputedStyle(document.querySelector('.tw-season')).pointerEvents,b:!!document.querySelector('[data-season]')}));
  if(t.id!=='winter_lanterns')fail('Aralık mevsimi kış değil: '+t.id);if(t.pe!=='none')fail('mevsim katmanı dokunmayı engelliyor');
  if(t.b){await p.evaluate(()=>window.__said.length=0);await p.$eval('[data-season]',e=>e.click());await p.waitForTimeout(200);if(!(await said(p)).length)fail('mevsim noktası konuşmadı')}else fail('mevsim noktası yok');
  // ---- 08: dostlar ----
  await p.waitForTimeout(2600);// sır dokunuşundaki Pipo sevinci geçsin
  t=await p.evaluate(()=>[...document.querySelectorAll('#twIn [data-friend]')].map(e=>e.dataset.friend+':'+(e.querySelector('svg')||{dataset:{}}).dataset.friendPose));
  if(t.join()!=='pip_hedgehog:idle,lulu_owl:idle,toto_turtle:idle')fail('3 dost duraklarında değil: '+t);
  await p.evaluate(()=>window.__said.length=0);await p.$eval('[data-friend="toto_turtle"]',e=>e.click());await p.waitForTimeout(200);
  if(!/deep breath/.test(await said(p)))fail('Toto diyaloğu yok: '+await said(p));if(await p.$eval('[data-friend="toto_turtle"] svg',e=>e.dataset.friendPose)!=='happy')fail('dokununca dost sevinmedi');
  await p.$eval('[data-friend="toto_turtle"]',e=>e.click());await p.waitForTimeout(200);if(!/tree grow/.test(await said(p)))fail('ikinci dokunuşta yeni cümle yok');
  await p.close();
  // 23 Nisan: Çocuk Şenliği; gece: uykulu dostlar; 3–4 yaş: 96 px
  p=await page({time:'2026-04-23T21:30:00',age:3});await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(1000);
  t=await p.evaluate(()=>({id:document.querySelector('.tw-season').dataset.seasonId,atm:document.getElementById('wMap').dataset.atm,pose:[...document.querySelectorAll('#twIn [data-friend] svg')].map(e=>e.dataset.friendPose),sz:[...document.querySelectorAll('#twIn [data-friend],#twIn [data-season]')].map(e=>{const r=e.getBoundingClientRect(),q=getComputedStyle(e,'::before');return Math.max(Math.min(r.width,r.height),Math.min(parseFloat(q.width)||0,parseFloat(q.height)||0))})}));
  if(t.id!=='celebration_23_nisan')fail('23 Nisan şenliği yok: '+t.id);if(t.atm!=='night')fail('21:30 gece değil: '+t.atm);if(t.pose.some(x=>x!=='sleepy'))fail('gece dostlar uykulu değil: '+t.pose);
  if(t.sz.some(v=>v<96))fail('3–4 yaşta dost/mevsim dokunma alanı 96 px altında: '+t.sz);
  await p.close();
  // ---- 03a / 03b masal sahneleri ----
  p=await page({time:'2026-12-17T11:00:00'});
  await p.evaluate(()=>__t.openPtale('honest_acorn'));await p.waitForTimeout(700);
  t=await p.evaluate(()=>{const s=document.querySelector('#ptStage svg');return {pk:s.dataset.scenePack,sc:s.dataset.packScene,bobo:!!s.querySelector('[data-story-bobo-slot] image'),hero:!!s.querySelector('[data-story-hero-slot]'),hs:[...document.querySelectorAll('#ptHs [data-hs]')].map(e=>e.dataset.hs)}});
  if(t.pk!=='03a'||t.sc!=='forest_clearing')fail('orman masalı 03a sahnesinde değil: '+JSON.stringify(t));if(!t.bobo||!t.hero)fail('bobo/kahraman yuvası yok');
  if(!t.hs.length||t.hs.some(h=>!h.startsWith('sc_whispering_forest_')))fail('sahnenin çift dilli noktaları yok: '+t.hs);
  await p.evaluate(()=>window.__said.length=0);await p.click('#ptHs [data-hs]',{force:true});await p.waitForTimeout(250);if(!/Look!|!/.test(await said(p)))fail('masal noktası konuşmadı');
  await p.evaluate(()=>__t.openPtale('goodnight_moon_blanket'));await p.waitForTimeout(700);
  t=await p.evaluate(()=>{const s=document.querySelector('#ptStage svg');return {pk:s.dataset.scenePack,dim:s.dataset.dim,first:(document.querySelector('#ptHs [data-hs]')||{dataset:{}}).dataset.hs}});
  if(t.pk!=='03b'||t.dim!=='warm')fail('uyku masalı 03b/warm değil: '+JSON.stringify(t));
  await p.evaluate(()=>window.__said.length=0);await p.click('#ptHs [data-hs]',{force:true});await p.waitForTimeout(250);
  if(await p.$eval('#ptStage svg',s=>s.dataset.dim)!=='dim')fail('ışık kısıcı dim yapmadı');if(!/Lights down/.test(await said(p)))fail('ışık kısılınca söylenmedi');
  await p.click('#ptHs [data-hs]',{force:true});await p.waitForTimeout(250);if(await p.$eval('#ptStage svg',s=>s.dataset.dim)!=='sleep')fail('ikinci dokunuşta sleep değil');
  if(!(await p.$('#ptStage svg [data-story-bobo-slot] image')))fail('kararınca Umi kayboldu');
  // stüdyo resmi olan Ay Dede masalı stüdyo sahnesinde kalır
  await p.evaluate(()=>__t.openPtale('tale_drop_02_sleepy_moon'));await p.waitForTimeout(600);if(await p.$eval('#ptStage svg',s=>s.dataset.scenePack||''))fail('Ay Dede masalı paket sahnesine geçti');
  // ---- 04: Terzi · Umi 5 yuva + kumaş ----
  t=await p.evaluate(()=>{const L=window.Terzi.newLook('bobo');L.hair.len=2;L.out.dress={id:'gown',c:'#B8A1D9',t:'sparkle'};L.out.shoes={id:'slipper',c:'#89BCD4',t:'flat'};L.out.crown={id:'crown',c:'#F2CC8F',t:'flat'};L.out.flower={id:'bouquet',c:'#E07A5F',t:'flat'};L.out.cape={id:'cape',c:'#7e57c2',t:'polka'};
    const s=__t.tkLookSvg(L,{uid:'t'});const k=window.Terzi.newLook('kitty');return {pk:/data-tk04/.test(s),it:[...s.matchAll(/data-tailor-item="([a-z_]+)"/g)].map(m=>m[1]).sort().join(),spk:/_sparkle|sparkle/.test(s),kitty:/data-tk04/.test(__t.tkLookSvg(k,{uid:'k'}))}});
  if(!t.pk)fail('Terzi Umi Paket 04 ile çizilmedi');if(t.kitty)fail('Kedi Pati de Umi çizimine döndü');
  for(const id of ['outfit_sparkle_gown','shoes_glass_slippers','crown_star_tiara','pouch_flower_bouquet','neck_velvet_cape','hair_wavy_strands'])if(!t.it.includes(id))fail('Terzi yuvası eksik: '+id+' ('+t.it+')');
  if(!t.spk)fail('simli kumaş dokusu yok');
  // ---- 05: Garaj ----
  await p.evaluate(()=>__t.openGarage());await p.waitForTimeout(500);
  t=await p.evaluate(()=>[...document.querySelectorAll('#gaBody [data-gav]')].map(b=>b.dataset.gav+':'+!!b.querySelector('svg[data-ga05],img[data-vk]')));
  if(t.length!==5||t.some(x=>x.endsWith('false')))fail('garaj kartları paket aracı değil: '+t);
  await p.click('[data-gav="racecar"]',{force:true});await p.waitForTimeout(600);
  t=await p.evaluate(()=>({w3:[...document.querySelectorAll('.ga-w3 [data-w3]')].map(e=>e.dataset.w3+(e.classList.contains('now')?'*':'')).join()}));if(t.w3!=='muddy*,soapy,clean')fail('3 aşamalı yıkama şeridi: '+t.w3);
  await p.evaluate(()=>{const G=__t.GA;G.stage='track';G.ti=0;G.pos=0;__t.gaRender()});await p.waitForTimeout(400);
  t=await p.evaluate(()=>({trk:!!document.querySelector('#gaTrack svg.ga-trk05'),sp:document.querySelectorAll('#gaTrack [data-trk]').length,car:!!document.querySelector('#gaRun svg[data-ga05="race_car"]')}));
  if(!t.trk||t.sp<4)fail('köprülü pist/noktaları yok: '+JSON.stringify(t));if(!t.car)fail('pistteki araç paketten çizilmedi');
  await p.evaluate(()=>window.__said.length=0);await p.$eval('#gaTrack [data-trk="track_bridge"]',e=>e.click());await p.waitForTimeout(200);if(!/wooden bridge/.test(await said(p))||!/Takır/.test(await said(p)))fail('köprü noktası iki dilli konuşmadı: '+await said(p));
  // ---- 06: büyüyen ağaç, nefes balonu, çerçeveler ----
  await p.evaluate(()=>{for(let i=0;i<11;i++)__t.vtAdd(['leaf','fruit','flower','bird'][i%4],'saygi','scen');__t.show('values',{tab:1})});await p.waitForTimeout(800);
  t=await p.evaluate(()=>({st:(document.querySelector('#vTree svg.vtree06')||{dataset:{}}).dataset.stage,n:document.querySelectorAll('#vTree .vt-it').length}));
  if(t.st!=='3'||t.n<8)fail('büyüyen ağaç evresi/öğeleri: '+JSON.stringify(t));
  await p.waitForTimeout(2000);await p.evaluate(()=>{const g=document.querySelector('#vTree .vt-fruit');g.dispatchEvent(new MouseEvent('click',{bubbles:true}))});await p.waitForTimeout(200);
  if(await p.isHidden('#vtBadge'))fail('ağaç öğesine dokununca rozet çıkmadı');
  t=await p.evaluate(()=>{const s=__t.ecBalSvg(true);return {bal:/data-breath-balloon/.test(s),ph:/data-breath-phase="inhale"/.test(s),bobo:/data-slot="bobo-basket-slot"[^>]*><svg[^>]*data-bobo-pose="breathing_calm"/.test(s)}});
  if(!t.bal||!t.ph||!t.bobo)fail('nefes balonu / sepette sakin Umi: '+JSON.stringify(t));
  const px='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
  t=await p.evaluate(async px=>{const k='bds_paintedCreations_v1_'+__t.pid;localStorage.setItem(k,JSON.stringify([{id:'a',wordEn:'cat',wordTr:'kedi',svgDataUrl:px,createdAt:Date.now()}]));
    const a=await __t.frame06('post'),b2=await __t.frame06();return [a.slice(0,22),b2.slice(0,22)]},px);
  if(t.some(x=>x!=='data:image/png;base64,'))fail('hatıra çerçevesi PNG üretmedi: '+t);
  await p.close();
  // ---- hareket azaltma: paket çizimlerinde animasyon yok ----
  p=await page({reduce:true});await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(800);
  if(await p.evaluate(()=>/@keyframes/.test(document.getElementById('twIn').innerHTML)))fail('hareket azaltılmışken haritada animasyon var');
  await p.close();
  await b.close();srv.stop();
  if(errs.length){console.error('KOD PAKETLERİ 02–08:\n- '+errs.join('\n- '));process.exit(1)}console.log('kod-paketleri: tamam (kasaba, masal sahneleri, terzi, garaj, ağaç/nefes/çerçeve, mevsim, dostlar)')})().catch(e=>{console.error(e);process.exit(1)});
