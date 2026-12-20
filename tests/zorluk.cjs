// Sprint 6 · Kendiliğinden ayarlanan zorluk: Kuaför / Garaj / Pist seçenek sayısı ve doğru aletin parlama eşiği çocuğun ilk denemelerine göre
// sessizce değişir (bakim.js zorluk/secenek/ipucu); çocuğa seviye ya da puan gösterilmez; ebeveyn panelinde tek satır özet.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const tailor=async p=>{await P(p,()=>window.BDS_APP.openTailor());await W(p,200);await p.click('[data-tkh="hero"]');await W(p,400)};
  let p=await open({b,U,errs,age:6,noHide:true,tag:'6 yaş'});
  await tailor(p);if(await p.locator('#tkBody [data-tkt]').count()!==4)fail('6 yaş normal: 4 alet değil');
  const wrong=await P(p,()=>[...document.querySelectorAll('#tkBody [data-tkt]')].map(b=>b.dataset.tkt).find(k=>k!=='shampoo'));
  await p.click(`[data-tkt="${wrong}"]`);await W(p,150);if(await p.$('[data-tkt="shampoo"].gl-hint'))fail('normalde ilk yanlışta ipucu çıktı');
  await p.click(`[data-tkt="${wrong}"]`);await W(p,150);if(!(await p.$('[data-tkt="shampoo"].gl-hint')))fail('normalde 2. yanlışta doğru alet parlamadı');
  if(JSON.stringify(await P(p,()=>__t.P.zor&&__t.P.zor.hair&&__t.P.zor.hair.w))!=='[0]')fail('ilk deneme kaydı yanlış');
  if(/seviye|puan|level/i.test(await p.textContent('#tkBody')))fail('çocuk ekranında seviye / puan sözü');
  // zorlanan çocuk: kolaylaşır (3 seçenek, ilk yanlışta ipucu)
  await P(p,()=>{__t.P.zor={hair:{w:[0,0],lv:-1},garage:{w:[0,0],lv:-1},track:{w:[],lv:-1}};__t.save()});
  await tailor(p);if(await p.locator('#tkBody [data-tkt]').count()!==3)fail('kolay: kuaför 3 alet değil');
  const w2=await P(p,()=>[...document.querySelectorAll('#tkBody [data-tkt]')].map(b=>b.dataset.tkt).find(k=>k!=='shampoo'));await p.click(`[data-tkt="${w2}"]`);await W(p,150);
  if(!(await p.$('[data-tkt="shampoo"].gl-hint')))fail('kolay: ilk yanlışta ipucu yok');
  await P(p,()=>window.BDS_APP.openGarage());await W(p,200);await p.click('[data-gav="firetruck"]');await W(p,400);if(await p.locator('[data-gak]').count()!==3)fail('kolay: garaj 3 alet değil');
  // art arda 4 yanlış ilk deneme → kolaylaşır (bakim.js); 6 doğru → zorlaşır
  await P(p,()=>{__t.P.zor={};__t.save()});for(let i=0;i<4;i++)await P(p,()=>{const B=window.Bakim;__t.P.zor.hair=B.zorluk(__t.P.zor.hair,false)});
  if(await P(p,()=>__t.P.zor.hair.lv)!==-1)fail('4 yanlışta kolaylaşmadı');
  // ebeveyn özeti
  await P(p,()=>{__t.P.zor={hair:{w:[],lv:-1},garage:{w:[],lv:0},track:{w:[],lv:1}};__t.save();__t.show('settings')});await W(p,300);
  const z=await p.textContent('#pZor').catch(()=>'');if(!/Kuaför 3 seçenek \(kolaylaştırıldı\)/.test(z)||!/Pist 4 seçenek \(zorlaştırıldı\)/.test(z)||!/Çocuğa seviye/.test(z))fail('ebeveyn özeti: '+z);
  await p.close();
  // 3 yaş: 2 seçenek; rahat giderse 3
  p=await open({b,U,errs,age:3,noHide:true,tag:'3 yaş'});await tailor(p);if(await p.locator('#tkBody [data-tkt]').count()!==2)fail('3 yaş: 2 alet değil');
  await P(p,()=>{__t.P.zor={hair:{w:[1,1],lv:1}};__t.save()});await tailor(p);if(await p.locator('#tkBody [data-tkt]').count()!==3)fail('3 yaş zor: 3 alet değil');
  const sz=await P(p,()=>[...document.querySelectorAll('#tkBody [data-tkt]')].map(e=>{const r=e.getBoundingClientRect();return Math.round(Math.min(r.width,r.height))}));if(sz.some(x=>x<96))fail('3 yaş alet 96 px altı: '+sz);
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('zorluk: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('zorluk: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
