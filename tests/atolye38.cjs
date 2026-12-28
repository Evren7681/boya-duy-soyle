// Sprint 38 (O1 · A · B · 2): Keşif odalarında "Umi soruyor" (#ksOyna → #ksSoru, 3 soru, yanlış yok: doğrusu parlar), oda gezgini (#ksGez),
// ebeveyn "Keşif'te öğrendikleri" (#pKesif). Studio şartnamesi (docs/STUDIO-SARTNAME.md) ve içe aktarma raporundaki "şartnameye aykırı" bölümü.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const R=path.join(__dirname,'..');
  {if(!/'atolye37\.js','atolye38\.js'/.test(fs.readFileSync(path.join(R,'gec.js'),'utf8')))fail('atolye38.js atolye37\'den hemen sonra yüklenmiyor');
    for(const f of ['sw.js','tools/build.mjs'])if(!fs.readFileSync(path.join(R,f),'utf8').includes("'atolye38.js'"))fail(f+' atolye38.js\'i içermiyor');
    const d=fs.readFileSync(path.join(R,'docs/STUDIO-SARTNAME.md'),'utf8');for(const k of ['coloring/<tema>/<zorluk>','Adda **rakam olmaz**','Rozet / arma / kilometre taşı','meb_skill','benzersiz'])if(!d.includes(k))fail('şartnamede eksik: '+k);
    const t=fs.readFileSync(path.join(R,'tools/import-assets.mjs'),'utf8');if(!t.includes('Studio şartnamesine aykırı'))fail('içe aktarma raporunda şartname bölümü yok')}
  const U=await srv.start();const b=await chromium.launch();
  const boy=(p,s)=>E(p,q=>{const r=document.querySelector(q).getBoundingClientRect();return Math.min(r.width,r.height)},s);
  const p=await open({b,U,errs,age:6,noHide:true});
  await E(p,async()=>{await BDS_GEC.ready;__t.show('kesif')});await W(p,800);await p.click('[data-kscat="liman"]');await W(p,1200);
  await p.waitForSelector('#ksOyna',{timeout:5000}).catch(()=>fail('Keşif odasında Oyna düğmesi yok'));
  if(await p.$('#ksOyna')){if(await boy(p,'#ksOyna')<96)fail('Oyna düğmesi küçük');
    await open.clr(p);await p.click('#ksOyna');await W(p,500);const O=await E(p,()=>{const o=BDS_AT38.oyun();return o&&{n:o.sor.length,room:o.room,ilk:o.sor[0]}});
    if(!O||O.n!==3||O.room!=='liman')fail('oyun başlamadı: '+JSON.stringify(O));
    if(!/Where is the/.test(await open.said(p)))fail('Umi soruyu söylemedi');if(!(await p.$('#ksSoru'))||!/Where is the/.test(await p.textContent('#ksSoru')))fail('soru bandı yok');
    if(await E(p,()=>!document.getElementById('ksOyna').hidden))fail('oyun sürerken Oyna düğmesi görünüyor');
    // yanlış karta dokun → doğrusu parlar, yanlış kart "keşfedildi" olmaz, soru ilerlemez
    const yan=await E(p,()=>{const o=BDS_AT38.oyun();const b=[...document.querySelectorAll('#kesif [data-ksk]')].find(x=>x.dataset.ksk!==o.sor[o.i].id&&!(P.kesif||{})[x.dataset.ksk]);return b&&b.dataset.ksk});
    if(yan){await open.clr(p);await p.click(`#kesif [data-ksk="${yan}"]`);await W(p,500);
      if(!(await E(p,()=>{const o=BDS_AT38.oyun();return !!document.querySelector(`#kesif [data-ksk="${o.sor[o.i].id}"].ks-dogru`)})))fail('yanlışta doğru kart parlamadı');
      if(!/This is the/.test(await open.said(p)))fail('yanlışta Umi doğrusunu söylemedi');if(await E(p,y=>!!(P.kesif||{})[y],yan))fail('yanlış kart keşfedildi sayıldı');
      if(await E(p,()=>BDS_AT38.oyun().i)!==0)fail('yanlışta soru ilerledi')}
    // üç doğru
    for(let i=0;i<3;i++){const id=await E(p,()=>{const o=BDS_AT38.oyun();return o.sor[o.i].id});await p.click(`#kesif [data-ksk="${id}"]`);await W(p,1600);
      if(!(await E(p,i=>!!(P.kesif||{})[i],id)))fail('doğru kart keşfedildi işaretlenmedi')}
    await W(p,300);if(!/Great listening/.test(await p.textContent('#ksSoru')))fail('bitiş bandı yok');
    const L=await E(p,()=>(__t.P.at38||{}).log||[]);if(L.length!==1||L[0].room!=='liman'||L[0].w.length!==3)fail('oyun kaydı: '+JSON.stringify(L));
    // A oda gezgini
    if(!(await p.$('#ksGez')))fail('oyun sonunda başka oda önerilmedi');else{if(await boy(p,'#ksGez')<96)fail('öneri düğmesi küçük');if(await E(p,()=>document.getElementById('ksGez').dataset.kscat)!=='denizalti')fail('Liman için Denizaltı önerilmedi');
      await W(p,1800);if(!/Let's visit/.test(await open.said(p)))fail('Umi odayı önermedi');await p.click('#ksGez');await W(p,1200);
      if(!(await p.isVisible('#ksRoom[data-room="denizalti"]')))fail('öneri odayı açmadı');if(await E(p,()=>BDS_AT38.oyun()))fail('oda değişince oyun sıfırlanmadı');if(!(await p.$('#ksOyna')))fail('yeni odada Oyna düğmesi yok')}}
  // B ebeveyn
  await E(p,()=>{localStorage.setItem('bds_pkat','{}');__t.show('parent')});await p.waitForSelector('#pKesif',{timeout:8000}).catch(()=>fail('ebeveyn Keşif kartı yok'));
  if(await p.$('#pKesif')){const t=await p.textContent('#pKesif');if(!/1 kez/.test(t)||!/Liman/.test(t))fail('Keşif kartı özeti: '+t.slice(0,160));if(!/Where is the/.test(t))fail('evde oyun önerisi yok');if((await p.$$('#pKesif .pks-k')).length!==3)fail('3 kelime listelenmedi')}
  await p.close();
  // 3 yaş: büyük düğme; hiç oynamamış çocukta ebeveyn kartı yok
  {const q=await open({b,U,errs,age:3,noHide:true});await E(q,async()=>{await BDS_GEC.ready;__t.show('kesif')});await W(q,800);/* Sprint 39 · K1: 3 yaşta eski odalar "Bütün odalar" arkasında */if(await q.$('#ksHepsi'))await q.click('#ksHepsi');await q.click('[data-kscat="sato"]');await W(q,1200);
    if(!(await q.$('#ksOyna'))||await boy(q,'#ksOyna')<96)fail('3 yaşta Oyna düğmesi yok ya da küçük');
    await E(q,()=>{localStorage.setItem('bds_pkat','{}');__t.show('parent')});await W(q,1800);if(await q.$('#pKesif'))fail('hiç oynamamışken Keşif kartı çıktı');await q.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye38:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye38: tamam')})().catch(e=>{console.error(e);process.exit(1)});
