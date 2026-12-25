// Sprint 17: S17-1 atölye kapıları (3–4 yaşta "Bugün için" 4 kapı + "Tüm atölyeler", önerilen oda parlar, yeni oda daveti),
// S17-2 Kasaba Bilmecesi (anı yoksa yok; 3–4 yaş 2, 5–7 yaş 3 seçenek; yanlışta doğru parlar; doğru → aralıklı tekrar, günde bir),
// B Aile Görev Kartı ("Yaptık" → yaprak), S17-4 #at7 atölyeleri arasında data-* ad çakışması yok.
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);
  {const R=path.join(__dirname,'..'),M={};for(const f of ['atolye7.js','atolye8.js','atolye14.js','atolye15.js','atolye16.js','atolye17.js','atolye18.js','atolye21.js','atolye22.js']){const s=fs.readFileSync(path.join(R,f),'utf8');
      new Set([...s.matchAll(/closest\(['"]\[data-([a-z0-9-]+)/g)].map(m=>m[1])).forEach(n=>(M[n]=M[n]||[]).push(f))}
    for(const [n,F] of Object.entries(M))if(F.length>1)fail(`data-${n} birden çok atölyede dinleniyor: ${F.join(', ')}`)}
  const U=await srv.start();const b=await chromium.launch();
  for(const vp of [{width:390,height:844},{width:820,height:1180},{width:1180,height:820}]){const p=await open({b,U,errs,age:4,vp,noHide:true});
    await E(p,()=>__t.show('at7'));await p.waitForSelector('#a7All',{timeout:8000});
    const m=await E(p,()=>{const D=[...document.querySelectorAll('#at7 .a7-room')];return {n:D.length,min:Math.min(...D.map(b=>{const r=b.getBoundingClientRect();return Math.min(r.width,r.height)})),sug:document.querySelectorAll('#at7 .a7-room.sug').length,tour:!!document.querySelector('#at7 .a7-tour'),over:document.documentElement.scrollWidth>innerWidth+1}});
    if(m.n>4)fail(vp.width+': 3–4 yaşta Bugün için '+m.n+' kapı (en çok 4)');if(m.min<96)fail(vp.width+': kapı küçük '+m.min);if(m.sug!==1)fail(vp.width+': önerilen oda parlamıyor');if(!m.tour)fail(vp.width+': yeni oda daveti yok');if(m.over)fail(vp.width+': yatay taşma');
    await p.click('#a7All');await p.waitForTimeout(300);const all=await E(p,()=>[document.querySelectorAll('#at7 .a7-room').length,BDS_AT7.stamps().filter(x=>!/^ks:/.test(x.k)).length]);if(all[0]!==all[1]||all[0]<16)fail(vp.width+': Tüm atölyeler açılmadı '+all);await p.close()}
  const p=await open({b,U,errs,age:6,noHide:true});
  await E(p,()=>__t.show('at7'));await p.waitForSelector('#at7 .a7-room');if(await p.$('#a7All'))fail('5–7 yaşta Tüm atölyeler düğmesi var (hepsi açık olmalı)');
  // öneri gidilince değişir: önerilen yeni odaya gir → bir sonraki öneri başka oda
  const s1=await E(p,()=>BDS_AT7.suggest().k);await E(p,k=>BDS_AT7.open(k),s1);await p.waitForTimeout(500);const s2=await E(p,()=>BDS_AT7.suggest().k);if(s1===s2)fail('gidilen oda yine öneriliyor');
  // ---- Kasaba Bilmecesi ----
  await E(p,()=>{BDS_AT17.reset();__t.show('hub')});await p.waitForTimeout(900);if(await p.$('#hubQuiz'))fail('anı yokken bilmece çıktı');
  await E(p,()=>{BDS_AT14.st().mz=['f_trex'];BDS_AT15.st().al=['a_hedgehog'];__t.save();BDS_AT17.reset();__t.show('hub')});await p.waitForSelector('#hubQuiz [data-hq]',{timeout:8000});
  if((await p.locator('[data-hq]').count())!==3)fail('6 yaşta 3 seçenek yok');
  const q=await E(p,()=>{const Q=BDS_AT17.quiz;return {r:Q.opts.findIndex(o=>o.k===Q.it.k),n:Q.opts.length,en:Q.en}});if(!/Where is the/.test(q.en))fail('soru yok');
  const w=[0,1,2].find(i=>i!==q.r);await open.clr(p);await p.click(`[data-hq="${w}"]`);await p.waitForTimeout(200);if(!(await p.$(`[data-hq="${q.r}"].glow`)))fail('yanlışta doğru seçenek parlamadı');if(!/Look again/.test(await open.said(p)))fail('yanlışta nazik söz yok');
  await open.clr(p);await p.click(`[data-hq="${q.r}"]`);await p.waitForTimeout(300);if(!/You remembered/.test(await open.said(p)))fail('doğruda övgü yok');
  if((await E(p,()=>__t.P.at17.qd))!==(await E(p,()=>__t.dk())))fail('bilmece bugün için işaretlenmedi');
  await E(p,()=>__t.show('home'));await E(p,()=>__t.show('hub'));await p.waitForTimeout(600);if(await p.$('#hubQuiz'))fail('aynı gün ikinci bilmece çıktı');
  // 3–4 yaş: 2 seçenek
  {const y=await open({b,U,errs,age:3,noHide:true});await E(y,()=>__t.show('at7'));await y.waitForTimeout(800);await E(y,()=>{BDS_AT16.st().fx=[{k:'t_teddy',en:'teddy bear',tr:'oyuncak ayı',part:'button',ptr:'düğmemi',t:Date.now()}];__t.save();BDS_AT17.reset();__t.show('hub')});
    await y.waitForSelector('#hubQuiz [data-hq]',{timeout:8000});if((await y.locator('[data-hq]').count())!==2)fail('3–4 yaşta 2 seçenek yok');
    const hs=await E(y,()=>Math.min(...[...document.querySelectorAll('#hubQuiz button')].map(b=>{const r=b.getBoundingClientRect();return Math.min(r.width,r.height)})));if(hs<96)fail('bilmece düğmesi küçük '+hs);await y.close()}
  // ---- B Aile Görev Kartı ----
  await E(p,()=>__t.show('parent'));await p.waitForTimeout(600);await E(p,()=>{const t=document.querySelector('#pTabs [data-pt="plan"]');t&&t.click()});await p.waitForTimeout(300);
  if(!(await p.isVisible('#pGorev')))fail('aile görev kartı yok');const v0=await E(p,()=>(__t.P.vt||[]).length);await p.click('#pGorevOk');await p.waitForTimeout(300);
  if(!(await E(p,()=>__t.P.at17.gw.done)))fail('görev yapıldı işaretlenmedi');if(!/Yapıldı/.test(await p.textContent('#pGorev')))fail('görev kartı güncellenmedi');
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye17:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye17: tamam')})().catch(e=>{console.error(e);process.exit(1)});
