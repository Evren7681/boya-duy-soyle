// Sprint 5 · Akşam akışı (saat sabit 20:10): ana ekranda ay + uyku kapısı parlar → tek dokunuşla kapanış: rehberi uyut (3 adım) → bugünün kelimeleri →
// dostlara iyi geceler → görev; ebeveyne Akşam Sofrası Kartı (kapı arkasında); süre dolmadıysa ana ekrana dönüş; Babi seçiliyse "Babi'yi uyutalım".
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const T=new Date(2026,11,20,20,10);
  let p=await open({b,U,errs,age:5,noHide:true,time:T,tag:'akşam'});
  if(!(await p.$('#hub.hub-eve'))||!(await p.$('#hubMoon.hub-glow')))fail('akşam ana ekranı parlamıyor');
  if(await P(p,()=>document.querySelector('#hubPortals .hub-next').dataset.route)!=='bedtime')fail('uyku kapısı önerilmiyor');
  if(!/Umi'yi uyutalım/.test(await p.textContent('#hubDaily')))fail('akşam şeridi yok');
  // .74: uyku kapısı önce Fener Avı'nı açar (fener-avi.cjs denetler); burada atlanır
  await clr(p);await p.click('#hubPortals [data-route="bedtime"]');await p.waitForTimeout(600);if(!(await p.isVisible('#fener.on')))fail('akşam akışı Fener Avı ile başlamadı');await p.click('#fnSkip');await p.waitForTimeout(500);
  if(await P(p,()=>__t.scr)!=='stop'||await p.isHidden('#stopRit'))fail('uyku kapısı ritüeli açmadı');
  if(!(await p.isVisible('#stopHome'))||!(await p.$('#stopSofra')))fail('ana ekran / sofra kartı düğmesi yok');
  for(const id of ['pajamas','blanket','dim_lamp']){await p.click(`#ritSteps [data-rit="${id}"]`,{force:true});await p.waitForTimeout(250)}
  await p.waitForTimeout(9000);const s=await said(p);
  if(!/Good night, Pipo! Good night, Lulu! Good night, Toto!/.test(s))fail('dostlara iyi geceler yok: '+s.slice(-300));
  if(!(await p.isVisible('#msDone')))fail('ritüel sonrası görev ekranı yok');
  if(await P(p,()=>__t.P.ritD)!==await P(p,()=>__t.dk()))fail('ritüel kaydedilmedi');
  await p.click('#stopSofra');await p.waitForTimeout(300);if(!(await p.isVisible('#gate')))fail('sofra kartı ebeveyn kapısından geçmiyor');
  await P(p,()=>__t.show('stop'));await p.waitForTimeout(300);await p.click('#stopHome');await p.waitForTimeout(400);if(await P(p,()=>__t.scr)!=='hub')fail('ana ekrana dönülmedi');
  if(await P(p,()=>(document.querySelector('#hubPortals .hub-next')||{}).dataset?.route)==='bedtime')fail('ritüelden sonra hâlâ uyku öneriliyor');
  // süre dolduysa ana ekran düğmesi yok
  await P(p,()=>{__t.P.limit=10;window.BDS_APP;const d=__t.P.days[__t.dk()];if(d)d.sec=700;__t.save();__t.show('stop')});await p.waitForTimeout(300);
  if(await p.isVisible('#stopHome'))fail('süre dolmuşken ana ekran düğmesi görünüyor');
  await p.close();
  p=await open({b,U,errs,age:5,guide:'babi',noHide:true,time:T,tag:'Babi'});
  if(!/Babi'yi uyutalım/.test(await p.textContent('#hubDaily')))fail("Babi seçiliyken \"Babi'yi uyutalım\" yok");
  await clr(p);await p.click('#hubMoon');await p.waitForTimeout(600);if(await p.isVisible('#fener.on'))await p.click('#fnSkip');await p.waitForTimeout(400);if(await P(p,()=>__t.scr)!=='stop')fail('ay widget\'ı akşam ritüeli açmadı');
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('aksam-akis: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('aksam-akis: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
