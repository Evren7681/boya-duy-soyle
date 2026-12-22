// Sprint 12 · Gölge Tiyatrosu: Atölye'de kart → çocuğun eseri duvarda gölge; fener yaklaşınca büyür ("Near! Big shadow!"), uzaklaşınca küçülür;
// near/big/far/small kelime defterine; eserler arasında geçiş; düğmeler ≥ 96 px; kapanır.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const SV=c=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><circle cx="200" cy="200" r="150" fill="${c}"/></svg>`);
  const p=await open({b,U,errs,age:4,noHide:true});
  await P(p,([a,c])=>{const A=window.BDS_APP,n=Date.now();window.BDS_MAGIC_LOOP.savePaintedCreation(A.pid,{id:'pc_g1',wordEn:'fish',wordTr:'balık',svgDataUrl:a,createdAt:n,animType:'swim'});
    window.BDS_MAGIC_LOOP.savePaintedCreation(A.pid,{id:'pc_g2',wordEn:'cat',wordTr:'kedi',svgDataUrl:c,createdAt:n+1,animType:'hop'});__t.save()},[SV('orange'),SV('blue')]);
  await P(p,()=>window.BDS_APP.show('atelier'));await W(p,400);if(!(await p.$('#ggGo'))){fail('Atölye kartı yok')}else{
    await clr(p);await p.click('#ggGo');await W(p,400);if(!(await p.isVisible('#golge.on')))fail('gölge tiyatrosu açılmadı');
    if(!(await p.$('#ggSh img')))fail('eser gölgesi yok');if(await p.locator('.gg-th').count()!==2)fail('eser seçimi yok');
    const sz=await P(p,()=>Math.min(...[...document.querySelectorAll('#golge .gg-b,#golge .gg-th,#golge .md-x')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(sz<96)fail('düğme küçük: '+sz);
    const sc=()=>P(p,()=>document.getElementById('ggSh').getBoundingClientRect().width);const s1=await sc();
    await clr(p);await p.click('[data-ggd="-1"]');await W(p,800);const s2=await sc();if(!(s2>s1*1.3))fail(`yaklaşınca büyümedi ${s1}→${s2}`);if(!/Near! Big shadow!/.test(await said(p)))fail('near/big söylenmedi');
    await clr(p);await p.click('[data-ggd="1"]');await p.click('[data-ggd="1"]');await W(p,800);const s3=await sc();if(!(s3<s1*.8))fail(`uzaklaşınca küçülmedi ${s1}→${s3}`);if(!/Far! Small shadow!/.test(await said(p)))fail('far/small söylenmedi');
    const hd=await P(p,()=>JSON.stringify(__t.P.heardX||{}).toLowerCase());if(!/near|big|far|small/.test(hd))fail('kelimeler deftere yazılmadı');
    await p.click('.gg-th:not(.on)');await W(p,300);await p.click('#ggX');await W(p,200);if(await p.isVisible('#golge.on'))fail('kapanmadı')}
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('golge-tiyatro: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('golge-tiyatro: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
