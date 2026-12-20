// Sprint 6 · Fener Avı (saat sabit 20:10): akşam uyku kapısına dokununca önce kısa, sakin bir fener avı: karanlık sahnede parmak fener olur,
// rehber 3 şey ister (ay + ikisi: kedi evin yanında / baykuş ağacın üstünde / köpek kapının önünde); yanlış şey = adı, puan yok;
// bitince uyku ritüeli. Günde bir kez; atlanabilir; 3–4 yaşta hedefler ≥ 96 px.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const T=new Date(2026,11,20,20,10);
  const WORD={cat:'next to',owl:'on',dog:'in front of'};
  let p=await open({b,U,errs,age:6,noHide:true,time:T,tag:'6 yaş'});
  await clr(p);await p.click('#hubPortals [data-route="bedtime"]');await W(p,600);
  if(!(await p.isVisible('#fener.on'))||await p.locator('#fener [data-fn]').count()!==4||!(await p.isVisible('#fnSkip')))fail('fener avı açılmadı');
  if(!/It is dark/.test(await said(p)))fail('fener girişi yok');
  await W(p,2000);if(!/Find the moon!/.test(await said(p)))fail('ilk istek ay değil: '+await said(p));
  await clr(p);await p.click('#fener [data-fn="cat"]',{force:true});await W(p,150);if(!/This is the cat\./.test(await said(p)))fail('yanlış şeyde adı söylenmedi');
  const order=await P(p,()=>window.BDS_KABUK.FN.order);
  for(const k of order){await clr(p);await p.click(`#fener [data-fn="${k}"]`,{force:true});await W(p,2100)}
  await W(p,2800);if(await P(p,()=>__t.scr)!=='stop'||await p.isVisible('#fener.on'))fail('fener avından sonra ritüel açılmadı');
  if(await P(p,()=>__t.P.fenerD)!==await P(p,()=>__t.dk()))fail('fener avı kaydedilmedi');
  for(const k of order.slice(1))if(!(await P(p,w=>!!(__t.P.heardX||{})[w],WORD[k])))fail('yer kelimesi deftere yazılmadı: '+WORD[k]);
  if(/puan|skor/i.test(await P(p,()=>document.body.innerText)))fail('puan sözü var');
  await P(p,()=>__t.show('hub'));await W(p,300);await p.click('#hubPortals [data-route="bedtime"]');await W(p,600);if(await p.isVisible('#fener.on'))fail('aynı gün ikinci kez fener avı');
  await p.close();
  p=await open({b,U,errs,age:3,noHide:true,time:T,tag:'3 yaş'});await p.click('#hubPortals [data-route="bedtime"]');await W(p,600);
  const sz=await P(p,()=>[...document.querySelectorAll('#fener [data-fn],#fnSkip')].map(e=>{const r=e.getBoundingClientRect();return Math.round(Math.min(r.width,r.height))}));if(sz.some(x=>x<96))fail('3 yaş fener hedefleri 96 px altı: '+sz);
  await p.click('#fnSkip');await W(p,500);if(await P(p,()=>__t.scr)!=='stop')fail('atla ritüele götürmedi');
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('fener-avi: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('fener-avi: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
