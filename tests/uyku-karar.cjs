// Uyku saati: karar ebeveynde. Çocuk "Uyku vakti" ekranını kendisi geçemez; ebeveyn kapısından sonra
// 30 dk / 1 saat / "Bu gece serbest" (sabah 07:00'ye kadar) seçilir; ayarlardan da aynı karar verilip geri alınabilir.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  const U=await srv.start();const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail('JS: '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|Failed to load resource/.test(m.text()))fail('konsol: '+m.text())});
  await p.addInitScript(()=>{const ss=window.speechSynthesis;if(ss)ss.speak=u=>setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)});
  await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,save,get P(){return P},get scr(){return scr},get ga(){return ga}}}')})});
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));
  const W=ms=>p.waitForTimeout(ms),scr=()=>p.evaluate(()=>__t.scr);
  const gate=async()=>{const a=String(await p.evaluate(()=>__t.ga));for(const d of a)await p.click(`#gPad [data-n="${d}"]`);await p.click('#gOk');await W(400)};
  // her saat "uyku vakti" olsun
  await p.evaluate(()=>{__t.P.bed='00:00';__t.P.bedSkip=0;__t.save();__t.show('journey')});await W(300);
  if(await scr()!=='night')fail('uyku saatinde uyku ekranı çıkmadı');
  if(await p.isVisible('#nightOpts'))fail('ebeveyn kararı seçenekleri çocuğa açık');
  await p.evaluate(()=>__t.show('games'));if(await scr()!=='night')fail('çocuk uyku ekranını atlayabildi');
  // ebeveyn → Vazgeç: uyku ekranı kalır
  await p.click('#nightParent');await W(200);if(await scr()!=='gate')fail('Ebeveyn düğmesi ebeveyn kapısını açmadı');
  if(!/ebeveyn karar/.test(await p.textContent('#gWhy')))fail('kapı açıklaması uyku kararından söz etmiyor');
  await gate();if(await scr()!=='night'||!await p.isVisible('#nightOpts'))fail('kapıdan sonra karar seçenekleri yok');
  const hs=await p.$$eval('#nightOpts button',x=>x.map(e=>e.getBoundingClientRect().height));if(Math.min(...hs)<48)fail('karar düğmeleri küçük '+hs);
  await p.click('#nightOpts [data-ngt="no"]');await W(200);if(await scr()!=='night'||await p.isVisible('#nightOpts'))fail('Vazgeç sonrası uyku ekranı kalmadı');
  // 30 dk
  await p.click('#nightParent');await W(200);await gate();await p.click('#nightOpts [data-ngt="30"]');await W(300);
  let sk=await p.evaluate(()=>__t.P.bedSkip-Date.now());if(await scr()!=='journey'||sk<29*60e3||sk>31*60e3)fail('30 dk daha çalışmadı: '+sk);
  // bu gece serbest (sabah 07:00'ye kadar)
  await p.evaluate(()=>{__t.P.bedSkip=0;__t.save();__t.show('journey')});await W(200);
  await p.click('#nightParent');await W(200);await gate();await p.click('#nightOpts [data-ngt="night"]');await W(300);
  const until=await p.evaluate(()=>{const d=new Date(__t.P.bedSkip);return [d.getHours(),d.getMinutes(),__t.P.bedSkip-Date.now()]});
  if(until[0]!==7||until[1]!==0||until[2]<=0||until[2]>24*3600e3)fail('Bu gece serbest sabah 07:00\'ye kadar değil: '+until);
  await p.evaluate(()=>__t.show('games'));if(await scr()!=='games')fail('serbest gecede oyunlar açılmadı');
  // ayarlar: durum + yeniden aç
  await p.evaluate(()=>__t.show('settings'));await W(300);
  if(!await p.isVisible('#pBedOn'))fail('ayarlarda "Uyku saatini yeniden aç" yok');if(!/07:00/.test(await p.textContent('#pBedSt')))fail('ayarlarda serbestlik saati yazmıyor');
  await p.click('#pBedOn');await W(200);if(await p.evaluate(()=>__t.P.bedSkip))fail('yeniden aç bedSkip\'i sıfırlamadı');
  await p.click('#pBedNight');await W(200);if(!(await p.evaluate(()=>__t.P.bedSkip>Date.now())))fail('ayarlardan "Bu gece serbest" çalışmadı');
  // uyku saati kapalıyken uyku ekranı hiç çıkmaz
  await p.evaluate(()=>{__t.P.bed='';__t.P.bedSkip=0;__t.save();__t.show('journey')});if(await scr()!=='journey')fail('uyku saati kapalıyken uyku ekranı çıktı');
  await b.close();srv.stop&&srv.stop();
  if(errs.length){console.error('BAŞARISIZ uyku-karar:\n - '+errs.join('\n - '));process.exit(1)}console.log('uyku-karar: tamam')})().catch(e=>{console.error(e);process.exit(1)});
