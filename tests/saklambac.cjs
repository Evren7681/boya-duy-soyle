// Sprint 5 · Saklambaç Kardeşler (saat sabit 10:15): günün ilk ana ekranında öbür ikiz ağacın arkasına / bankın altına / kutunun içine saklanır;
// yanlış yer = "Not here! Look again." (puan yok), doğru yer = yer bildiren İngilizce cümle + deftere kelime; iki yanlışta ikiz kendisi çıkar; rehbere dokununca yeni tur.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);
  const SAY={tree:'is behind the tree!',bench:'is under the bench!',box:'is in the box!'},W={tree:'behind',bench:'under',box:'in'};
  let p=await open({b,U,errs,age:4,tag:'4 yaş Umi'});
  if(!/Where is Babi\? Can you find him\?/.test(await said(p)))fail('saklambaç sorusu yok: '+await said(p));
  if(await p.locator('#hubHero [data-hguide]').count()!==1||await p.locator('#hubHero [data-hs]').count()!==3)fail('saklanma yerleri / tek rehber yok');
  const sz=await P(p,()=>[...document.querySelectorAll('#hubHero [data-hs]')].map(e=>{const r=e.getBoundingClientRect();return Math.round(Math.min(r.width,r.height))}));if(sz.some(x=>x<96))fail('saklanma yeri 96 px altı: '+sz);
  const at=await P(p,()=>document.querySelector('#hubHero .hs-peek').closest('[data-hs]').dataset.hs);const wrong=['tree','bench','box'].find(k=>k!==at);
  await clr(p);await p.click(`[data-hs="${wrong}"]`);await p.waitForTimeout(200);if(!/Not here! Look again\./.test(await said(p)))fail('yanlış yerde nazik ipucu yok');
  await clr(p);await p.click(`[data-hs="${at}"]`);await p.waitForTimeout(300);if(!(await said(p)).includes('Babi '+SAY[at]))fail('bulununca yer cümlesi yok: '+await said(p));
  if(await P(p,()=>__t.P.hideD)!==await P(p,()=>__t.dk()))fail('bugün oynandı kaydı yok');
  if(!(await P(p,w=>!!(__t.P.heardX||{})[w],W[at])))fail('yer kelimesi deftere yazılmadı');
  await p.waitForTimeout(1500);if(await p.locator('#hubHero [data-hguide]').count()!==2)fail('bulunca iki ikiz birlikte görünmüyor');
  if(/puan|skor|kaybett/i.test(await P(p,()=>document.getElementById('hub').innerText)))fail('saklambaçta puan sözü var');
  // rehbere dokun → yeni tur; iki yanlışta ikiz kendisi çıkar
  await clr(p);await p.click('#hubHero [data-hguide="umi"]');await p.waitForTimeout(300);if(await p.locator('#hubHero [data-hs]').count()!==3||!/hide and seek/.test(await said(p)))fail('rehbere dokununca yeni tur başlamadı');
  const at2=await P(p,()=>document.querySelector('#hubHero .hs-peek').closest('[data-hs]').dataset.hs);const ws=['tree','bench','box'].filter(k=>k!==at2);
  await clr(p);for(const k of ws){await p.click(`[data-hs="${k}"]`);await p.waitForTimeout(200)}if(!/Here I am!/.test(await said(p)))fail('iki yanlıştan sonra ikiz kendisi çıkmadı');
  await p.close();
  // Babi rehberken Umi saklanır ("her"); ertesi gün yeniden saklanır
  p=await open({b,U,errs,age:6,guide:'babi',tag:'6 yaş Babi'});
  if(!/Where is Umi\? Can you find her\?/.test(await said(p)))fail('Babi rehberken Umi saklanmıyor');
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('saklambac: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('saklambac: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
