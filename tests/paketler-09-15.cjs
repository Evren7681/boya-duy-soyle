// Stüdyo paketleri 09–15: 12 organik şablon (yaşa göre), Umi Renk Zarı, Teraryum 2.0 (gündüz/akşam + 3 bakım aracı), duygu hava madalyonları,
// sofra kart çerçevesi, kitap ikonları, 24 çıkartmalı albüm + masal noktasından Resimli Sözlük, açılış sahnesi / yaş kartları / ebeveyn kapısı çerçevesi,
// uygulama ikonu dosyaları, Meslekler ekranı (8 kostüm, 4 atölye, alet, gıdıklama), hareket kiti, 8 meslek hikâyesi, paketsiz yedek.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const fs=require('fs');const path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const R=path.join(__dirname,'..');
  const page=async(o={})=>{const cx=await b.newContext({viewport:o.vp||{width:1024,height:768},serviceWorkers:'block',reducedMotion:o.rm?'reduce':'no-preference'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS'+(o.tag?' ('+o.tag+')':'')+': '+e.message));
    if(o.noPack){await p.route('**/studio-paketler.js',r=>r.fulfill({contentType:'text/javascript',body:''}));await p.route('**/studio-paketler-1b.js',r=>r.fulfill({contentType:'text/javascript',body:''}))}
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,save,ageOK,openPic,openPtale,openJobs,openPjTale,stkGet,friendTap,get P(){return P},get JB(){return JB},get cur(){return cur},GDEF,PICS}}')})});
    await p.goto(U);if(o.intro)return p;
    await p.click('#wGuest');await p.click(`#wzBody [data-age="${o.age||6}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${o.age||6}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'));__t.P.bed=null;__t.save()});return p};
  const said=p=>p.evaluate(()=>window.__said.join(' | '));const clr=p=>p.evaluate(()=>window.__said.length=0);
  // .72: paket 40–41 bu sahneleri devraldı (sinematik giriş, yaş dünya kartları, fener kilidi); ikisinden biri yeterli
  // ---- 1) açılış: splash sahnesi, yaş kartı resimleri, ebeveyn kapısı çerçevesi ----
  let p=await page({intro:true,tag:'açılış'});
  if(!(await p.$('#welcome :is(.w-splash,.w40-bg) svg')))fail('karşılamada açılış sahnesi yok');
  await p.click('#wGuest');await p.waitForTimeout(200);if(await p.locator('#wzBody :is(.age-art,.aw41)').count()<2)fail('yaş kartlarında resim yok');
  await p.evaluate(()=>{document.querySelectorAll('.scr').forEach(s=>s.classList.remove('on'));document.getElementById('gate').classList.add('on')});
  if(!(await p.$('#gate .box :is(.g-frame,.g41) svg')))fail('ebeveyn kapısı çerçevesi yok');
  await p.close();
  // ---- 2) uygulama ikonu dosyaları (PWA + Android) ----
  {const sharp=require('sharp');for(const [f,s] of [['icon-192.png',192],['icon-512.png',512],['icon-maskable-512.png',512],['android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png',192],['android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_foreground.png',432]]){
    const fp=path.join(R,f);if(!fs.existsSync(fp)){fail('ikon yok: '+f);continue}const m=await sharp(fp).metadata();if(m.width!==s||m.height!==s)fail(`${f} ${m.width}×${m.height}, beklenen ${s}`)}
    const mf=JSON.parse(fs.readFileSync(path.join(R,'manifest.webmanifest'),'utf8'));if(!mf.icons.some(i=>/maskable/.test(i.purpose||'')))fail('manifestte maskable ikon yok');
    const bg=fs.readFileSync(path.join(R,'android/app/src/main/res/values/ic_launcher_background.xml'),'utf8');if(!/#[0-9A-F]{6}/i.test(bg))fail('uyarlanır ikon zemin rengi yok')}
  // ---- 3) şablonlar yaşa göre, Renk Zarı, teraryum 2.0, duygu, sofra, ikonlar, çıkartma albümü ----
  p=await page({age:4,tag:'4 yaş'});
  let v=await p.evaluate(()=>{const L=__t.PICS.filter(x=>x.th==='magic');return {n:L.length,ok:L.filter(__t.ageOK).length,big:L.filter(x=>x.minAge).length}});
  if(v.n!==12)fail('12 organik şablon yok: '+v.n);if(v.ok!==v.n-v.big||!v.big)fail('4 yaşta 5–7 şablonları gizlenmiyor: '+JSON.stringify(v));
  await p.close();
  p=await page({age:6,tag:'6 yaş'});
  v=await p.evaluate(()=>__t.PICS.filter(x=>x.th==='magic').filter(__t.ageOK).length);if(v!==12)fail('6 yaşta 12 şablon açık değil: '+v);
  await p.evaluate(()=>__t.openPic('v2_elephant_balloon'));await p.waitForTimeout(400);await clr(p);await p.click('#pDice');await p.waitForTimeout(200);
  v=await p.evaluate(()=>__t.cur);if(!v||!v.mine||!/^#/.test(v.c))fail('zar renk seçmedi: '+JSON.stringify(v));if(!/Umi/.test(await said(p)))fail('zar konuşmadı: '+await said(p));
  await p.evaluate(()=>__t.show('terra'));await p.waitForTimeout(700);
  v=await p.evaluate(()=>{const s=document.querySelector('#vTerra svg.ter-v2');return s&&{mode:s.dataset.mode,care:s.querySelectorAll('[data-care-v2]').length}});
  if(!v||v.care!==3||!/day|twilight/.test(v.mode))fail('Teraryum 2.0 yok: '+JSON.stringify(v));
  await clr(p);await p.$eval('#vTerra #care-watering-can',e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true})));await p.waitForTimeout(200);
  if(!(await said(p)))fail('sulama kabı dokunuşa tepki vermedi');if(!(await p.evaluate(()=>__t.P.stk&&__t.P.stk.clover_leaf)))fail('sulama çıkartması açılmadı');
  await p.evaluate(()=>__t.show('feel'));await p.waitForTimeout(400);if(!(await p.locator('#eComp .ec-dot.ec-wx').count()))fail('duygu hava madalyonu yok');
  await p.evaluate(()=>__t.show('parent'));await p.waitForTimeout(500);if(!(await p.$('#pDin .din-fr')))fail('sofra kartı çerçevesi yok');
  await p.evaluate(()=>__t.show('journey'));await p.waitForTimeout(500);if(!(await p.$('#jrPar .ui-ic')))fail('ebeveyn ikonu Paket 10 setinden değil');
  await p.evaluate(()=>__t.stkGet('pipo_berry'));await p.evaluate(()=>{__t.show('album')});await p.waitForTimeout(500);
  await p.evaluate(()=>{const b=[...document.querySelectorAll('#album [data-sw],#album .seg2 button,#album button')].find(x=>/Çıkartma|Hazinem/.test(x.textContent));b&&b.click()});await p.waitForTimeout(400);
  v=await p.evaluate(()=>({all:document.querySelectorAll('#stkWrap .stk-slot').length,lock:document.querySelectorAll('#stkWrap .stk-slot .stk-lock').length,wc:document.querySelectorAll('#stkWrap [data-wc]').length,pipo:!!document.querySelector('#stkWrap .stk-slot[data-stk="pipo_berry"] .stk-art:not(.stk-lock)')}));
  if(v.all!==24||v.wc!==12)fail('albüm 24 çıkartma / 12 sözlük kartı göstermiyor: '+JSON.stringify(v));if(!v.pipo||v.lock<1)fail('açılan / kilitli çıkartma ayrımı yok: '+JSON.stringify(v));
  await clr(p);await p.$eval('#stkWrap .stk-slot .stk-lock',e=>e.closest('.stk-slot').dispatchEvent(new MouseEvent('click',{bubbles:true})));await p.waitForTimeout(150);
  if(!/Not yet/.test(await said(p)))fail('kilitli çıkartma ipucu söylenmedi: '+await said(p));
  // masal noktası → Resimli Sözlük kartı
  const tid=await p.evaluate(()=>{const L=window.BDS_STORY_ENGINE.getRecommendedTales({sunPhase:'high',timePart:'day'});return L[0]&&L[0].id});
  await p.evaluate(id=>__t.openPtale(id),tid);await p.waitForTimeout(500);
  const hs=await p.evaluate(()=>[...document.querySelectorAll('#ptHs [data-hs]')].map(b=>b.dataset.hs));let peek=false;
  for(const h of hs){await p.$eval(`#ptHs [data-hs="${h}"]`,e=>e.click());await p.waitForTimeout(1100);if(await p.$('#wcOv.wc-peek')){peek=true;break}}
  if(!peek)fail('masal noktası sözlük kartı açmadı ('+hs.join(',')+')');
  await p.close();
  // ---- 4) Meslekler ekranı: 8 kostüm, atölye, alet, sahne noktası, gıdıklama ----
  p=await page({age:6,tag:'meslek'});
  if(!(await p.evaluate(()=>!!__t.GDEF.jobs&&!!document.getElementById('bdsMotionCss'))))fail('Meslekler oyunu ya da hareket stili yok');
  await p.evaluate(()=>__t.show('games'));await p.waitForTimeout(400);if(!(await p.$('#gmList [data-gm="jobs"]')))fail('oyun listesinde Meslekler yok');
  await p.click('#gmList [data-gm="jobs"]');await p.waitForTimeout(500);
  if(await p.locator('#jbBody .jb-pk').count()!==8)fail('8 meslek yok');
  if(!(await p.$('#jbBody .jb-stage [data-jbch="bobo"] svg[data-rigged]'))||!(await p.$('#jbBody .jb-stage [data-jbch="pipo"]')))fail('atölyede Umi kostümü / dost yok');
  await clr(p);await p.click('[data-jbp="astronaut"]');await p.waitForTimeout(300);
  v=await p.evaluate(()=>({prof:__t.JB.prof,ws:document.querySelector('.jb-stage').dataset.ws}));if(v.prof!=='astronaut'||v.ws!=='star_station')fail('meslek seçimi atölyeyi değiştirmedi: '+JSON.stringify(v));
  if(!/Astronaut Umi/.test(await said(p)))fail('meslek adı söylenmedi: '+await said(p));
  await clr(p);await p.click('#jbTool');await p.waitForTimeout(200);if(!(await p.$eval('[data-jbch="bobo"]',e=>e.classList.contains('bds-m-tool_action'))))fail('alet tool_action oynatmadı');if(!(await p.$('.jb-bub')))fail('konuşma balonu yok');
  await clr(p);const bb=await p.locator('[data-jbch="bobo"]').boundingBox();await p.mouse.click(bb.x+bb.width/2,bb.y+bb.height*.8);await p.waitForTimeout(200);
  if(!(await p.$eval('[data-jbch="bobo"]',e=>e.classList.contains('bds-m-giggle_wiggle'))))fail('karın gıdıklaması kıkırdatmadı');if(!/tickles/.test(await said(p)))fail('gıdıklama sesi yok: '+await said(p));
  await p.waitForTimeout(1800);if(!(await p.$eval('[data-jbch="bobo"]',e=>e.classList.contains('bds-m-idle_alive'))))fail('gıdıklamadan sonra canlı beklemeye dönmedi');
  await clr(p);await p.click('#jbBody [data-jbhs]');await p.waitForTimeout(200);if(!/Look!/.test(await said(p)))fail('atölye noktası kelime söylemedi');
  // kasaba dostu: dokununca kıkırdar (rig'siz çizim kapsayıcıdan sallanır)
  await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(700);
  const fr=await p.$('#twIn [data-friend]');if(fr){/* Sprint 44: eski harita artık 3D kasabanın altında; önce ekrana getir (denetim aynı) */await fr.scrollIntoViewIfNeeded();await p.waitForTimeout(150);const r=await fr.boundingBox();await p.mouse.click(r.x+r.width/2,r.y+r.height*.7);await p.waitForTimeout(100);if(!(await fr.evaluate(e=>/bds-fx-/.test(e.className))))fail('kasaba dostu gıdıklanınca kıpırdamadı')}
  // ---- 5) Meslek Maceraları rafı + canlı oynatıcı ----
  await p.evaluate(()=>__t.show('tales'));await p.waitForTimeout(500);if(await p.locator('#pjShelf [data-pj][data-pj-fam="job"]').count()!==8)fail('masal rafında 8 meslek hikâyesi yok');
  if(!(await p.$('#pjShelf [data-pj] .pj-cv svg')))fail('hikâye kapağı yok');
  await clr(p);await p.click('#pjShelf [data-pj="vet_sneezing_pipo"]');await p.waitForTimeout(400);
  v=await p.evaluate(()=>({ws:document.querySelector('.jb-stage').dataset.ws,fr:!!document.querySelector('[data-jbch="pipo"]'),bm:document.querySelector('[data-jbch="bobo"]').dataset.idle,t:document.getElementById('jbText').textContent}));
  if(v.ws!=='cozy_clinic'||!v.fr)fail('hikâye sahnesi / dostu yanlış: '+JSON.stringify(v));if(!v.t)fail('hikâye metni yok');if(!(await said(p)))fail('hikâye sayfası okunmadı');
  await clr(p);await p.click('#jbAct');await p.waitForTimeout(200);if(!(await p.$('#jbAct.done'))||!(await p.$('.jb-bub')))fail('mini-eylem sürprizi yok');
  for(let i=0;i<3;i++){await p.click('#jbNext');await p.waitForTimeout(150)}
  if(!(await p.$eval('#jbNext',e=>e.disabled)))fail('5–7 yaşta seçim yapmadan bitiyor');await clr(p);await p.click('[data-jbc]');await p.waitForTimeout(150);if(!(await said(p)))fail('seçim yanıtı yok');
  await p.click('#jbNext');await p.waitForTimeout(300);v=await p.evaluate(()=>({d:(__t.P.pjDone||{}).vet_sneezing_pipo,star:!!(__t.P.stk||{}).golden_star,fin:!!document.querySelector('.jb-fin')}));
  if(!v.d||!v.fin)fail('hikâye bitmedi: '+JSON.stringify(v));if(!v.star)fail('hikâye sonunda altın yıldız çıkartması yok');
  await p.close();
  // ---- 6) 3–4 yaş: büyük meslek düğmeleri, hikâyede seçim yok; azaltılmış harekette karakterler oynamaz ----
  p=await page({age:3,rm:true,tag:'3 yaş'});
  await p.evaluate(()=>__t.openJobs());await p.waitForTimeout(400);
  v=await p.evaluate(()=>[...document.querySelectorAll('.jb-pk,#jbBody [data-jbhs]')].map(e=>{const r=e.getBoundingClientRect();return [e.className,Math.round(r.width),Math.round(r.height)]}));if(Math.min(...v.map(x=>Math.min(x[1],x[2])))<96)fail('3 yaşta meslek hedefleri 96px altında: '+JSON.stringify(v.filter(x=>Math.min(x[1],x[2])<96)));
  await p.click('#jbTool');await p.waitForTimeout(100);if(await p.$eval('[data-jbch="bobo"]',e=>/bds-m-/.test(e.className)))fail('azaltılmış harekette Umi oynuyor');
  await p.evaluate(()=>__t.openPjTale('chef_bouncing_cake'));await p.waitForTimeout(300);for(let i=0;i<3;i++){await p.click('#jbNext');await p.waitForTimeout(120)}
  if(await p.$('[data-jbc]'))fail('3 yaşta okuma isteyen seçim gösterildi');await p.close();
  // ---- 7) paket dosyası yoksa: Meslekler yok, raf boş, hata yok ----
  p=await page({noPack:true,tag:'paketsiz'});
  v=await p.evaluate(()=>({g:!!__t.GDEF.jobs,shelf:(__t.show('tales'),document.getElementById('pjShelf').innerHTML)}));if(v.g||v.shelf)fail('paketsiz Meslekler göründü');
  await p.close();
  await b.close();await srv.stop?.();
  if(errs.length){console.error('paketler-09-15: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('paketler-09-15: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
