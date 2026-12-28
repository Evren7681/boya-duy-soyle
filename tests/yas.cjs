// Yaşa göre düzen: 3–4 yaşta boyama ve kısa masal önde, "büyük" kartlar katlanır bölümde; 5–7 yaşta "Bugün ne yapalım?" rafı önde;
// Sprint 30: masal işlevleri masal-ekran.js'te (app.js'ten sonra yüklenir); __t bunları get ile çağrı anında okur. Denetimler aynı.
// oyun sırası yaşa göre; tam menü ayarı düzeni kapatır; ebeveyne "öne alınsın mı?" önerisi; yaş değişince düzen geri döner.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const start=async A=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail(A+' JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,save,renderHome,get renderTales(){return renderTales},renderGames,renderAtelier,prof,applyAgeLook,get P(){return P}}}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${A}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${A}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');return p};
  const top=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);return e&&e.offsetParent?e.getBoundingClientRect().top+scrollY:null},s);
  const inFold=(p,s)=>p.evaluate(s=>!!document.querySelector('#home details.age-fold '+s),s);
  // 3 yaş
  {const p=await start('3');await p.evaluate(()=>__t.show('home',{tab:1}));await p.waitForTimeout(300);
    if((await p.textContent('#meName')).includes('Çocuk'))fail('3: isimsiz profilde "Çocuk 1" yazıyor');
    const g=await top(p,'#grid'),f=await top(p,'#home details.age-fold');if(g==null||f==null||g>f)fail('3: boyama resimleri katlanır bölümün üstünde değil '+[g,f]);
    if(g>800)fail('3: boyama resimleri çok aşağıda: '+g);
    for(const s of ['#pathCard','#toGames','#quest','#pSun'])if(!(await inFold(p,s)))fail('3: '+s+' katlanır bölümde değil');
    if(await p.isVisible('#ageShelf'))fail('3: büyük çocuk rafı görünüyor');
    if(await p.evaluate(()=>[...document.querySelectorAll('#home .seg2 button span')].some(s=>s.offsetParent)))fail('3: üst sekmede yazı görünüyor');
    if(await p.evaluate(()=>[...document.querySelectorAll('#home .seg2 button')].some(b=>!b.getAttribute('aria-label'))))fail('3: ikon sekmelerde erişilebilir ad yok');
    await p.evaluate(()=>{__t.renderHome();__t.renderHome()});if(await p.$$eval('#home details.age-fold',x=>x.length)!==1)fail('3: katlanır bölüm çoğaldı');
    await p.click('#home details.age-fold summary');await p.waitForTimeout(200);if(!await p.isVisible('#toGames'))fail('3: katlanır bölüm açılmıyor');
    // masallar
    await p.evaluate(()=>__t.show('tales',{tab:1}));await p.waitForTimeout(300);
    if(await p.isVisible('#taFcT')&&await p.getAttribute('#taFcT','aria-expanded')==='false')await p.click('#taFcT');await p.waitForTimeout(200);
    const tl=await top(p,'#taleList'),ds=await top(p,'#tales .ds-shelf');if(!(tl<ds))fail('3: bugünün masalı çizimli masalların üstünde değil');
    if(/Biraz büyüyünce/.test(await p.textContent('#taleList')))fail('3: "Biraz büyüyünce" rafı görünüyor');if(await p.isVisible('#taleCats'))fail('3: yazılı kategori çipleri görünüyor');
    // oyunlar
    await p.evaluate(()=>__t.show('games',{tab:1}));await p.waitForTimeout(300);const g1=await p.$eval('#gmList [data-gm]',e=>e.dataset.gm);if(g1!=='bpop')fail('3: ilk oyun tek dokunuşluk değil: '+g1);
    // öneri: küçük çocuk 3 adım adım çizim bitirdi → panelde öneri → öne al → Renk Tepesi'nde kart
    await p.evaluate(()=>{__t.P.sig={steps:3};__t.save();__t.show('parent')});await p.waitForTimeout(300);
    if(!await p.isVisible('#pAgeSug [data-apin="steps"]'))fail('3: ebeveyne öne alma önerisi yok');else{await p.click('#pAgeSug [data-apin="steps"]');
      await p.evaluate(()=>__t.show('home',{tab:1}));await p.waitForTimeout(300);const t=await p.$$eval('#ageShelf [data-as]',x=>x.map(e=>e.dataset.as));if(t.join()!=='steps')fail('3: öne alınan kart yok: '+t);
      await p.evaluate(()=>__t.show('parent'));await p.click('#pAgeSug [data-aunpin="steps"]');await p.evaluate(()=>__t.show('home',{tab:1}));if(await p.isVisible('#ageShelf'))fail('3: öne alma kaldırılamadı')}
    // tam menü: düzen kapanır
    await p.evaluate(()=>{__t.P.fullNav=true;__t.save();__t.applyAgeLook();__t.renderHome()});if(await p.$('#home details.age-fold'))fail('3: tam menüde katlanır bölüm kaldı');
    // yaş değişince düzen geri döner (6 yaş)
    await p.evaluate(()=>{__t.P.fullNav=false;__t.prof().age=6;__t.save();__t.applyAgeLook();__t.renderHome()});
    if(await p.$('#home details.age-fold'))fail('3→6: katlanır bölüm kaldı');if(!await p.isVisible('#ageShelf'))fail('3→6: büyük çocuk rafı gelmedi');
    if(!await p.isVisible('#toGames'))fail('3→6: oyun kartı geri gelmedi');await p.close()}
  // 4 yaş: piksel boya atölyede geride
  {const p=await start('4');await p.evaluate(()=>__t.show('atelier',{tab:1}));await p.waitForTimeout(300);const at=await p.$$eval('#atMenu [data-at]',x=>x.map(e=>e.dataset.at));
    if(at.indexOf('pix')<at.indexOf('lines'))fail('4: piksel boya öne çıkıyor: '+at);if(await p.isVisible('#ageShelf'))fail('4: büyük çocuk rafı görünüyor');await p.close()}
  // 5 ve 7 yaş
  for(const A of ['5','7']){const p=await start(A);await p.evaluate(()=>__t.show('home',{tab:1}));await p.waitForTimeout(300);
    const t=await p.$$eval('#ageShelf [data-as]',x=>x.map(e=>e.dataset.as));if(t.join()!=='steps,path,guess,mystory')fail(A+': raf eksik: '+t);
    const sh=await top(p,'#ageShelf'),bd=await top(p,'#buddy');if(!(sh<bd))fail(A+': raf en üstte değil');if(await p.$('#home details.age-fold'))fail(A+': katlanır bölüm var');
    if(await p.isVisible('#pathCard'))fail(A+': Okul Yolum iki kez görünüyor');
    const lab=await p.textContent('#ageShelf [data-as="path"] b');if(A==='7'&&lab!=='Okul Yolum')fail('7: Okul Yolum adı yanlış: '+lab);if(A==='5'&&lab!=='Kelime Yolum')fail('5: Kelime Yolum adı yanlış: '+lab);
    await p.click('#ageShelf [data-as="path"]');await p.waitForTimeout(300);if(await p.$eval('section.scr.on',e=>e.id)!=='path')fail(A+': Okul Yolum açılmadı');
    await p.evaluate(()=>__t.show('home',{tab:1}));await p.click('#ageShelf [data-as="mystory"]');await p.waitForTimeout(300);if(await p.$eval('section.scr.on',e=>e.id)!=='mystory')fail(A+': Masalını yap açılmadı');
    await p.evaluate(()=>__t.show('tales',{tab:1}));await p.waitForTimeout(300);if(!((await top(p,'#tales .ds-shelf'))<(await top(p,'#taleList'))))fail(A+': çizimli masallar önde değil');
    await p.evaluate(()=>__t.show('games',{tab:1}));await p.waitForTimeout(300);const g1=await p.$eval('#gmList [data-gm]',e=>e.dataset.gm);if(!['letter','spell','read','trace','add'].includes(g1))fail(A+': ilk oyun okuma/yazma değil: '+g1);
    await p.evaluate(()=>{__t.P.sig={steps:9};__t.save();__t.show('parent')});await p.waitForTimeout(200);if(await p.isVisible('#pAgeSug'))fail(A+': büyük yaşta gereksiz öneri');await p.close()}
  await b.close();await srv.stop();
  if(errs.length){console.error('HATA:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: yaşa göre düzen (3–4: boyama ve kısa masal önde, büyük kartlar katlanır bölümde, yazısız sekmeler; 5–7: Bugün ne yapalım rafı), oyun sırası, tam menü, ebeveyn önerisi ve yaş değişimi.')})();
