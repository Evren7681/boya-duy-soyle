// Odak kartı (Oyun Meydanı + Masallar) ve karşılama ekranındaki 3 kartlık ebeveyn tanıtımı.
// 3–4 yaş: tek büyük "Umi'nin önerisi" kartı, liste "Tümünü Gör" ile açılır; 5–7 yaş: liste açık başlar.
// Karşılama: 3 kart + Atla; "Hemen Başla"yı asla engellemez; bir kez gösterilir; ebeveyn panelinde "Neler farklı?" ile tekrar.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  const U=await srv.start();const b=await chromium.launch();
  const T='show,get P(){return P},get scr(){return scr},get run(){return run},get PT(){return PT}';
  const page=async()=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail('JS: '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|Failed to load resource/.test(m.text()))fail('konsol: '+m.text())});
    await p.addInitScript(()=>{const ss=window.speechSynthesis;if(ss){ss.speak=u=>{setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,`;window.__t={${T}}}`)})});return p};
  const enter=async(p,age)=>{await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')))};
  const W=(p,ms)=>p.waitForTimeout(ms);
  // ---- karşılama ----
  {const p=await page();await p.goto(U);await W(p,400);
    if(!await p.isVisible('#wIntro'))fail('karşılamada tanıtım kartları yok');
    const n=await p.$$eval('#wIntro .in-c',x=>x.length);if(n!==3)fail('tanıtım kartı sayısı '+n);
    // ilk 15 saniye: güven vaadi (reklam yok, takip yok, sakin oyun); ürün kartları panelde "Neler farklı?"da
    const tx=await p.textContent('#wIntro');for(const k of ['Reklam yok','Takip yok','Sakin oyun'])if(!tx.includes(k))fail('tanıtımda yok: '+k);
    // Hemen Başla görünür ve tanıtımın üstünde kalır, tıklanabilir
    const g=await p.$eval('#wGuest',e=>{const r=e.getBoundingClientRect(),i=document.getElementById('wIntro').getBoundingClientRect();return {top:r.top,bot:r.bottom,it:i.top,vis:r.bottom<=innerHeight}});
    if(!g.vis)fail('Hemen Başla ilk ekranda görünmüyor');if(g.bot>g.it+1)fail('tanıtım Hemen Başla\'nın üstünde/örtüyor');
    const sk=await p.$eval('#wIntroX',e=>e.getBoundingClientRect().height);if(sk<48)fail('Atla düğmesi küçük '+sk);
    await p.click('#wIntroX');await W(p,150);if(await p.isVisible('#wIntro'))fail('Atla tanıtımı kapatmadı');
    await p.reload();await W(p,500);if(await p.isVisible('#wIntro'))fail('Atla sonrası tanıtım yeniden çıktı');
    await p.close()}
  {const p=await page();await p.goto(U);await W(p,300);await p.click('#wGuest');await W(p,300);
    if(!await p.isVisible('#wzBody [data-age]'))fail('tanıtım varken Hemen Başla kuruluma geçmedi');
    if(await p.evaluate(()=>localStorage.getItem('bds-intro'))!=='1')fail('Hemen Başla tanıtımı "görüldü" saymadı');
    await enter(p,6);
    // ebeveyn panelinden yeniden: "Neler farklı?"
    await p.evaluate(()=>__t.show('parent'));await W(p,300);
    if(!await p.$('#pNewB'))fail('ebeveyn panelinde "Neler farklı?" yok');else{await p.evaluate(()=>document.getElementById('pNewB').click());await W(p,200);
      if(await p.$$eval('#jrBox .in-c',x=>x.length)!==3)fail('"Neler farklı?" 3 kart açmadı');{const t2=await p.textContent('#jrBox');for(const k of ['kahraman','Umi\'yi Uyut','Akşam Sofrası'])if(!t2.includes(k))fail('"Neler farklı?"da yok: '+k)}await p.click('#inOk');if(await p.isVisible('#jrDlg.on'))fail('Tamam diyaloğu kapatmadı')}
    // 6 yaş: liste açık başlar
    await p.evaluate(()=>__t.show('games'));await W(p,300);
    if(!await p.isVisible('#gmFc'))fail('6 yaş: oyunlarda odak kartı yok');if(!await p.isVisible('#gmList [data-gm]'))fail('6 yaş: oyun listesi kapalı başladı');
    await p.evaluate(()=>__t.show('tales'));await W(p,300);if(!await p.isVisible('#taFc'))fail('6 yaş: masallarda odak kartı yok');if(!await p.isVisible('#taleList'))fail('6 yaş: masal listesi kapalı');
    await p.close()}
  // ---- 3 yaş: liste kapalı, tek büyük kart ----
  {const p=await page();await p.goto(U);await p.click('#wGuest');await enter(p,3);
    await p.evaluate(()=>__t.show('games'));await W(p,300);
    if(!await p.isVisible('#gmFc'))fail('3 yaş: odak kartı yok');
    if(await p.isVisible('#gmList [data-gm]'))fail('3 yaş: oyun listesi açık başladı');
    const r=await p.$eval('#gmFc',e=>{const r=e.getBoundingClientRect();return {w:r.width,h:r.height}});if(r.h<100||r.w<300)fail('3 yaş: odak kartı büyük değil '+JSON.stringify(r));
    if(!await p.$('#gmFc .fc-bb svg'))fail('odak kartında Umi yok');
    const tg=await p.$eval('#gmFcT',e=>({t:e.getAttribute('aria-label'),h:e.getBoundingClientRect().height,a:e.getAttribute('aria-expanded')}));if(tg.t!=='Tümünü Gör'||tg.h<48||tg.a!=='false')fail('Tümünü Gör düğmesi: '+JSON.stringify(tg));
    await p.click('#gmFcT');await W(p,300);if(!await p.isVisible('#gmList [data-gm]'))fail('Tümünü Gör listeyi açmadı');
    if(await p.$eval('#gmFcT',e=>e.getAttribute('aria-expanded'))!=='true')fail('aria-expanded güncellenmedi');
    const g=await p.$eval('#gmFc',e=>e.dataset.g);await p.click('#gmFc',{force:true});await W(p,400);
    const rr=await p.evaluate(()=>({s:__t.scr,g:__t.run&&__t.run.g}));if(rr.s!=='fun'||rr.g!==g)fail('odak kartı önerdiği oyunu açmadı '+JSON.stringify(rr)+' '+g);
    await p.evaluate(()=>__t.show('tales'));await W(p,900);
    if(!await p.isVisible('#taFc'))fail('3 yaş: masal odak kartı yok');if(await p.isVisible('#taleList'))fail('3 yaş: masal listesi açık başladı '+await p.evaluate(()=>[document.getElementById('taAll').hidden,__t.scr,document.getElementById('taleList').parentElement.id,getComputedStyle(document.getElementById('taAll')).display,document.getElementById('taleList').getBoundingClientRect().height]));
    const tid=await p.$eval('#taFc',e=>e.dataset.t);await p.click('#taFc',{force:true});await W(p,500);
    if(await p.evaluate(()=>__t.PT.s&&__t.PT.s.taleId)!==tid)fail('masal odak kartı önerdiği masalı açmadı');
    await p.close()}
  await b.close();srv.stop&&srv.stop();
  if(errs.length){console.error('BAŞARISIZ odak-tanitim:\n - '+errs.join('\n - '));process.exit(1)}console.log('odak-tanitim: tamam')})().catch(e=>{console.error(e);process.exit(1)});
