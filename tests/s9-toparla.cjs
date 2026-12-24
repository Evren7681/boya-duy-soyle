// Sprint 9: "Kasabada bugün" rafı (4 kart tek yatay rafta, ana ekran kısalır), kasaba sokağı tabelaları (96 px, dokununca atölye açılır, haftanın atölyesi parlar),
// ebeveyn Gelişim'de "Atölyelerde neler yaptı?" (rozet, keşif sayısı, kelimeler, yazdır), fırında dünya mutfağı, rozet kutlama arka planı, Günüm'de saat ustası Babi,
// akşam kapanışında "Bugün kasabada" (o gün girilen atölyeler, en çok 3) — 3 görünümde yatay taşma yok.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const U=await srv.start();const b=await chromium.launch();
  for(const vp of [{width:390,height:844},{width:820,height:1180},{width:1180,height:820}]){const p=await open({b,U,errs,age:4,vp,noHide:true});await E(p,()=>__t.show('hub'));await p.waitForTimeout(1000);
    const r=await E(p,()=>({row:[...document.querySelectorAll('#hubRafRow>*')].map(x=>x.id),sign:[...document.querySelectorAll('#hubStreet [data-street]')].map(b=>{const q=b.getBoundingClientRect();return Math.min(q.width,q.height)}),
      week:document.querySelectorAll('#hubStreet .hs-week').length,over:document.documentElement.scrollWidth>innerWidth+1}));
    for(const id of ['hubKesif','hubAt7','hubKahraman'])if(!r.row.includes(id))fail(vp.width+': rafta '+id+' yok ('+r.row+')');
    if(r.sign.length!==3||Math.min(...r.sign)<96)fail(vp.width+': sokak tabelaları '+JSON.stringify(r.sign));if(r.week!==1)fail(vp.width+': haftanın atölyesi '+r.week);if(r.over)fail(vp.width+': yatay taşma');await p.close()}
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,()=>__t.show('hub'));await p.waitForTimeout(900);
  // sokak → atölye
  await p.click('#hubStreet [data-street="vet"]');await p.waitForSelector('[data-vp]',{timeout:8000});if((await E(p,()=>__t.scr))!=='at7')fail('tabela atölyeyi açmadı');
  // fırın: dünya mutfağı + kutlama arka planı
  await E(p,()=>BDS_AT7.open('firin'));await p.waitForSelector('[data-fb="0"]');const n=await E(p,()=>BDS_AT7.state.n);
  for(const k of [0,1,2])await p.click(`[data-fb="${k}"]`);for(let i=0;i<n;i++)await p.click('[data-ftake]');await p.waitForSelector('[data-fgive]');await open.clr(p);await p.click('[data-fgive]');
  await p.waitForSelector('#a7World');await p.waitForFunction(()=>/comes from/.test((window.__said||[]).join(' | ')),null,{timeout:2000}).catch(()=>{});if(!/comes from/.test(await open.said(p)))fail('dünya mutfağı cümlesi yok: '+(await open.said(p)).slice(0,300));if(!(await p.$('#a7Done.a7-cel .a7-celbg svg')))fail('rozet kutlamasında şenlik arka planı yok');
  // Günüm: saat ustası Babi
  await E(p,()=>BDS_AT7.open('mevsim'));await p.click('[data-a7m="gun"]');if((await p.locator('#a7M .a7-ch').count())!==2)fail('Günüm\'de iki saat ustası yok');
  await E(p,()=>BDS_AT7.open('geri'));await p.waitForTimeout(300);
  // ebeveyn kartı
  await E(p,()=>{window.__opened=0;window.open=()=>{window.__opened++;return {document:{write(){},close(){}},print(){}}};__t.show('parent')});await p.waitForTimeout(400);
  await E(p,()=>{const t=document.querySelector('#pTabs [data-pt="gel"]');t&&t.click()});await p.waitForTimeout(300);
  if(!(await p.isVisible('#pAtolye')))fail('Gelişim\'de atölye kartı yok');const tx=await p.textContent('#pAtolye');if(!/Fırın/.test(tx))fail('tamamlanan atölye listelenmedi');if(!/Keşif Merkezi/.test(tx))fail('keşif sayısı yok');
  if(!(await p.$('#pAtolye .pa-w span')))fail('atölye kelimeleri yok');await p.click('#pAtPrint');await p.waitForTimeout(500);if((await E(p,()=>window.__opened))!==1)fail('kelime kartları yazdırılmadı');
  // akşam kapanışı: bugün kasabada
  await open.clr(p);await E(p,()=>__t.show('stop'));await p.waitForTimeout(1300);if(!(await p.isVisible('#stopStory')))fail('akşam kapanışında Bugün kasabada yok');
  const sc=await p.locator('#stopStory .ss-c').count();if(sc<2||sc>3)fail('hikâye kartı sayısı '+sc);if(!/^Today|Today /.test(await open.said(p)))fail('Umi günü anlatmadı: '+await open.said(p));
  await b.close();srv.stop();if(errs.length){console.log('HATA s9-toparla:\n - '+errs.join('\n - '));process.exit(1)}console.log('s9-toparla: tamam')})().catch(e=>{console.error(e);process.exit(1)});
