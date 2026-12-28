// Drop-02 "Uyku Yıldızları": tarama (bedtime alanı, 2x2 / 3x2 kesme, stüdyo masal biçimi → uygulama biçimi, yatak odası sahnesi
// drop-02-bobo-sahneler'in beklediği yuvayı doldurur) ve uygulamadaki bağlantılar: Ay Dede uyku masalı (stüdyo sahneleri, sayfa bazlı
// dokunma noktaları, 3. sayfada seçim, çocuğun eseri yoksa Yıldız Roketi kahraman), uyku ritüeli adım resimleri, akşam teraryumda gece bahçesi.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const fs=require('fs'),path=require('path'),os=require('os');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  // ---- 1. tarama (gerçek drop klasörleri, geçici hedef) ----
  const DST=fs.mkdtempSync(path.join(os.tmpdir(),'drop02-'));
  const {scan,studioTale}=await import(path.join(__dirname,'../tools/studio-tara.mjs'));const R=await scan({dst:DST,log:()=>{}});const I=R.items;
  for(const k of ['bobo/bedtime_pajama','scene/starlight_bedroom','scene/moonlight_hill','garage/starrocket_hero_svg','garage/starrocket_lineart'])if(!I[k])fail('dizinde yok: '+k);
  for(const k of ['star_quilt','sleepy_teddy','cloud_mask','star_lantern'])if(!I['bedtime/'+k])fail('2x2 uyku sayfası kesilmedi: bedtime/'+k);
  for(const k of ['firefly_jar','sleeping_owl','moonlit_pond','star_cushion','moonflowers','star_lantern'])if(!I['terrarium/'+k])fail('3x2 gece bahçesi kesilmedi: terrarium/'+k);
  if(I['garage/starrocket_hero_svg']&&I['garage/starrocket_hero_svg'].t!=='svg')fail('roket SVG olarak alınmadı');
  if((R.pend||[]).some(x=>/^scene\/starlight_bedroom /.test(x)))fail('doldurulan yuva hâlâ bekleyen listesinde');
  if(R.errs.length)fail('tarama hataları: '+R.errs.join(' | '));
  const T=(R.tales||[]).find(t=>t.id==='tale_drop_02_sleepy_moon');
  if(!T)fail('Ay Dede masalı alınmadı');else{
    if(T.pages.length!==5)fail('5 sayfa yok');if(T.choicePage!==2||T.choices.length!==2)fail('3. sayfada 2 seçenek yok');
    if(T.pages.map(x=>x.sceneId).join()!=='starlight_bedroom,starlight_bedroom,moonlight_hill,moonlight_hill,starlight_bedroom')fail('sahne eşlemesi: '+T.pages.map(x=>x.sceneId));
    if(!T.isBedtime||T.category!=='bedtime')fail('uyku masalı işaretli değil');if(T.valueId!=='huzur')fail('değer eşlemesi: '+T.valueId);
    if(T.heroFallback!=='garage/starrocket_hero_svg')fail('kahraman yedeği: '+T.heroFallback);
    if(T.hotspots.some(h=>h.page==null||!h.enChunk))fail('dokunma noktası sayfa/cümle eksik');}
  if(studioTale({id:'x',pages:[1]})?.pages?.[0]!==1)fail('uygulama biçimindeki masal değiştirildi');
  // ---- 2. uygulama (depodaki gerçek görsellerle) ----
  const U=await srv.start();const b=await chromium.launch();
  const page=async(o={})=>{const cx=await b.newContext({viewport:{width:1024,height:768},serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
    if(o.time)await p.clock.setFixedTime(new Date(o.time));
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,save,day,openPtale,renderTerrarium,get PT(){return PT},get P(){return P},get scr(){return scr}}}')})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${o.age||5}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${o.age||5}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'));__t.P.bed=null;__t.P.noCalm=false;__t.save()});return p};
  // a) masal: rafta, stüdyo sahnesi, sayfa bazlı noktalar, seçim, Yıldız Roketi kahraman
  let p=await page();
  await p.evaluate(()=>__t.show('tales'));await p.waitForTimeout(500);
  if(!(await p.locator('#ptShelf [data-pt-tale="tale_drop_02_sleepy_moon"]').count()))fail('Ay Dede masalı rafta yok');
  await p.evaluate(()=>__t.openPtale('tale_drop_02_sleepy_moon'));await p.waitForTimeout(700);
  const hero=await p.evaluate(()=>{const im=document.querySelector('#ptStage [data-story-hero-slot] image');return im?im.getAttribute('href'):''});
  if(!/studio\/garage\/starrocket_hero_svg\./.test(hero))fail('eser yokken Yıldız Roketi kahraman değil: '+hero);
  if((await p.evaluate(()=>window.__said.join('|'))).match(/Your hero|kahraman/i))fail('stüdyo kahramanı için "senin kahramanın" dendi');
  for(let i=0;i<5;i++){const st=await p.evaluate(()=>({pi:__t.PT.s.pageIndex,img:(document.querySelector('#ptStage image[href*="studio/scene/"]')||{getAttribute:()=>''}).getAttribute('href'),spots:[...document.querySelectorAll('#ptHs [data-hs]')].map(x=>x.dataset.hs),ch:!document.querySelector('#ptChoices').hidden}));
    const want=['starlight_bedroom','starlight_bedroom','moonlight_hill','moonlight_hill','starlight_bedroom'][i];
    if(!st.img.includes('studio/scene/'+want))fail(`sayfa ${i+1}: stüdyo sahnesi yok (${st.img})`);
    if(!st.spots.length)fail(`sayfa ${i+1}: dokunma noktası yok`);if(st.spots.some(s=>!s.startsWith(`hs_d2_s${i+1}_`)))fail(`sayfa ${i+1}: başka sayfanın noktası: ${st.spots}`);
    if((i===2)!==st.ch)fail(`sayfa ${i+1}: seçim ${st.ch?'beklenmedik':'yok'}`);
    if(i===0){await p.click('#ptHs [data-hs]',{force:true});await p.waitForTimeout(300)}
    if(i===2){await p.click('#ptChoices [data-ch]',{force:true});await p.waitForTimeout(200)}
    if(i===1)await p.screenshot({path:path.join(os.tmpdir(),'aydede-2.png')});
    if(i<4){await p.click('#ptNext',{force:true});await p.waitForTimeout(500)}}
  if(!(await p.evaluate(()=>window.__said.join('|'))).includes('star lamp'))fail('noktaya dokununca İngilizce söylenmedi');
  await p.close();
  // b) 4 yaş: sayfada en çok 2 nokta
  p=await page({age:4});await p.evaluate(()=>__t.openPtale('tale_drop_02_sleepy_moon'));await p.waitForTimeout(600);
  const n4=await p.$$eval('#ptHs [data-hs]',x=>x.length);if(n4>2||n4<1)fail('4 yaşta nokta sayısı: '+n4);
  // c) uyku ritüeli adım resimleri
  await p.evaluate(()=>{const P=__t.P,d=__t.day();P.limit=10;d.sec=10*60;P.ritD='';__t.save()});await p.evaluate(()=>__t.show('journey'));await p.waitForTimeout(1200);
  if(await p.evaluate(()=>__t.scr)!=='stop'||await p.isHidden('#stopRit'))fail('ritüel açılmadı');
  else{const pics=await p.$$eval('#ritSteps .rit-b .rit-pic',x=>x.map(e=>e.getAttribute('src')));
    if(pics.length!==3)fail('ritüel adımlarında 3 resim yok: '+pics.length);else{if(!/bobo\/bedtime_pajama/.test(pics[0])||!/bedtime\/star_quilt/.test(pics[1])||!/bedtime\/star_lantern/.test(pics[2]))fail('ritüel resimleri sırası: '+pics.join(' '))}
    const ok=await p.$$eval('#ritSteps .rit-pic',x=>x.every(e=>e.complete&&e.naturalWidth>0));if(!ok)fail('ritüel resmi yüklenmedi');
    await p.screenshot({path:path.join(os.tmpdir(),'rit-resim.png')})}
  await p.close();
  // d) teraryum: akşam sakin saatte gece bahçesi, gündüz kasaba süsleri
  for(const [time,night] of [['2026-12-17T20:15:00',true],['2026-12-17T10:15:00',false]]){p=await page({time});
    await p.evaluate(()=>__t.show('terra'));await p.waitForTimeout(900);
    const r=await p.evaluate(()=>{const g=document.querySelector('#terrarium-decor-layer');return g?{n:g.dataset.night==='1',ids:[...g.querySelectorAll('[data-dec]')].map(e=>e.dataset.dec),st:g.querySelectorAll('[data-studio]').length}:null});
    if(!r){fail('teraryum süs katmanı yok');await p.close();continue}
    if(r.n!==night)fail(`${night?'akşam':'gündüz'}: gece bahçesi ${r.n?'açık':'kapalı'}`);
    const want=night?['sleeping_owl','star_lantern','firefly_jar','moonflowers']:['mushroom_cottage','apple_tree','rainbow_cloud','wildflowers'];
    if(want.some(id=>!r.ids.includes(id)))fail(`${night?'akşam':'gündüz'} süsleri: ${r.ids}`);if(r.st<4)fail('stüdyo süs resmi yok');
    if(night){await p.click('#terrarium-decor-layer [data-dec="sleeping_owl"]',{force:true});await p.waitForTimeout(200);if(!(await p.evaluate(()=>window.__said.join('|'))).includes('Sleeping owl!'))fail('gece süsüne dokununca kelime söylenmedi');
      await p.screenshot({path:path.join(os.tmpdir(),'teraryum-gece.png')})}
    await p.close()}
  await b.close();srv.stop();fs.rmSync(DST,{recursive:true,force:true});
  if(errs.length){console.error('UYKU YILDIZLARI:\n- '+errs.join('\n- '));process.exit(1)}console.log('uyku-yildizlari: tamam (tarama, Ay Dede masalı, ritüel resimleri, gece bahçesi)')})().catch(e=>{console.error(e);process.exit(1)});
