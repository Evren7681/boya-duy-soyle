// Sprint 12 · İz kapıları: Sanat Duvarı'nda resmi açınca 🏁 / 🌿 / 📖 izleri büyük düğme olur; pist, teraryum (eser parlar) ve masallara götürür.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const SV='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><circle cx="200" cy="200" r="150" fill="orange"/></svg>');
  const p=await open({b,U,errs,age:5,noHide:true});
  await P(p,sv=>{const A=window.BDS_APP,n=Date.now();window.BDS_MAGIC_LOOP.savePaintedCreation(A.pid,{id:'pc_iz',wordEn:'fish',wordTr:'balık',svgDataUrl:sv,createdAt:n,animType:'swim',pivotX:200,pivotY:340});
    A.S.set('g_'+A.pid,[{t:777,img:sv,d:__t.dk(),w:'fish',ga:1,jy:['tale'],ml:'pc_iz'}]);__t.save()},SV);
  const openA=async()=>{await P(p,()=>window.BDS_APP.show('album'));await W(p,300);await P(p,()=>openArt(777));await W(p,600)};
  await openA();const n=await p.locator('#jrBox .iz-row [data-iz]').count();if(n!==3)fail('iz kapısı sayısı: '+n);
  else{const sz=await P(p,()=>Math.min(...[...document.querySelectorAll('#jrBox [data-iz]')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(sz<96)fail('iz kapısı küçük: '+sz);
    await p.click('#jrBox [data-iz="terra"]');await W(p,700);if(await P(p,()=>window.BDS_APP.scr)!=='terra')fail('teraryuma gitmedi');
    if(!(await p.$('#vTerra .ter-cr[data-ml="pc_iz"].iz-glow')))fail('eser teraryumda parlamadı');
    await openA();await p.click('#jrBox [data-iz="track"]');await W(p,500);if(await P(p,()=>window.BDS_APP.scr)!=='garage')fail('piste (garaja) gitmedi');
    await openA();await p.click('#jrBox [data-iz="tale"]');await W(p,500);if(await P(p,()=>window.BDS_APP.scr)!=='tales')fail('masallara gitmedi')}
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('iz-kapi: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('iz-kapi: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
