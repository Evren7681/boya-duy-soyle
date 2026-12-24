// Sprint 12: atölye kelimeleri aralıklı tekrara girer ve Bilgi Yarışması önce onları sorar; yeni ekranlarda Umi'nin işaret parmağı;
// Kasaba pasaportu (ilk girişte damga, Hazinem'de, 3–4 yaşta sayı yok, yazdırılabilir); ebeveyne "Bu hafta neyi birlikte deneyelim?" kartı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const U=await srv.start();const b=await chromium.launch();
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,async()=>{await BDS_GEC.ready});
  // 1) atölyede duyulan kelime çizimiyle kaydedilir, tekrar zamanı ileride
  await E(p,()=>__t.show('at7'));await p.waitForTimeout(900);await E(p,()=>BDS_AT7.open('firin'));await p.waitForTimeout(500);
  if(!(await p.isVisible('.a7-stampfx').catch(()=>false))){await p.waitForSelector('.a7-stampfx',{timeout:2000}).catch(()=>fail('ilk girişte damga anı görünmedi'))}
  const now=()=>E(p,()=>Date.now());let w=await E(p,()=>BDS_AT7.st().w||{});const n0=await now();const fk=Object.keys(w).find(k=>w[k].src==='firin'&&w[k].a);
  if(!fk)fail('fırın kelimesi çizimiyle kaydedilmedi: '+JSON.stringify(w));else if(!(w[fk].r>n0))fail('tekrar zamanı hemen değil, ileride olmalı');
  if(!(await E(p,()=>!!(BDS_AT7.st().pas||{}).firin)))fail('fırın damgası yok');
  // 2) zamanı gelince yarışma ilk soruda onu sorar; ilk denemede doğru → bir sonraki basamak (3 gün)
  await E(p,()=>{const s=BDS_AT7.st();s.w={cupcake:{tr:'kapkek',t:Date.now()-2*864e5,src:'firin',a:'cupcake',lv:0,r:Date.now()-1000},kitten:{tr:'yavru kedi',t:Date.now(),src:'vet',a:'kitten',lv:0,r:Date.now()+864e5},bunny:{tr:'tavşan',t:Date.now(),src:'vet',a:'bunny',lv:0,r:Date.now()+864e5}};__t.save()});
  if((await E(p,()=>BDS_AT7.revDue().map(x=>x.en)).catch(()=>[])).join()!=='cupcake')fail('tekrar listesi yanlış');
  await E(p,()=>BDS_AT7.open('yarisma'));await p.waitForTimeout(500);
  const q=await E(p,()=>({ask:BDS_AT7.state.ask&&BDS_AT7.state.ask.id,btn:!!document.querySelector('[data-qa="w:cupcake"] svg'),n:document.querySelectorAll('#at7 [data-qa]').length}));
  if(q.ask!=='w:cupcake'||!q.btn)fail('yarışma ilk soruda atölye kelimesini sormadı: '+JSON.stringify(q));
  await p.click('[data-qa="w:cupcake"]');await p.waitForTimeout(300);
  const c=await E(p,()=>BDS_AT7.st().w.cupcake);const n1=await now();if(c.lv!==1||c.r<n1+2*864e5)fail('doğru cevap sonrası basamak ilerlemedi: '+JSON.stringify(c));
  await p.waitForTimeout(1200);const q2=await E(p,()=>BDS_AT7.state.ask&&BDS_AT7.state.ask.id);if(String(q2).startsWith('w:'))fail('zamanı gelmeyen atölye kelimesi soruldu: '+q2);
  // 3) işaret parmağı yeni ekranlarda bir hedef bulur
  for(const [scrn,prep] of [['at7',()=>BDS_AT7.menu()],['kesif',null],['kukla',null]]){await E(p,s=>__t.show(s),scrn);await p.waitForTimeout(700);if(prep)await E(p,prep);await p.waitForTimeout(200);
    const ok=await E(p,()=>{const sel=Yol.idleTarget(idleState());return !!sel&&[...document.querySelectorAll('.scr.on '+sel)].some(e=>e.offsetParent&&!e.disabled)});if(!ok)fail(scrn+': işaret parmağı hedef bulamadı')}
  // 4) pasaport Hazinem'de; sayaç 5+ yaşta
  await E(p,()=>{const k=Object.keys(KESIF[0].gruplar[0].kartlar)[0];__t.P.kesif={[KESIF[0].gruplar[0].kartlar[0].id]:1};__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForTimeout(900);
  const ps=await E(p,()=>({n:document.querySelectorAll('#a7Pas .a7-st').length,on:[...document.querySelectorAll('#a7Pas .a7-st.on small')].map(e=>e.textContent),cnt:(document.querySelector('#a7Pas .a7-pash i')||{}).textContent}));
  if(ps.n<21)fail('pasaportta '+ps.n+' damga yeri var (9 atölye + 12 Keşif bekleniyordu)');if(!ps.on.includes('Fırın'))fail('Fırın damgası görünmüyor');if(ps.on.length<3)fail('Keşif damgası görünmüyor: '+ps.on);if(!/\d+ \/ \d+/.test(ps.cnt||''))fail('5+ yaşta sayaç yok');
  // 5) ebeveyn kartı + yazdır düğmesi
  await E(p,()=>__t.show('parent'));await p.waitForTimeout(500);
  const pt=await E(p,()=>({t:(document.getElementById('pTry')||{}).textContent||'',pr:!!document.getElementById('pPasPrint'),wt:BDS_AT7.weekTry()}));
  if(!/Bu hafta neyi birlikte deneyelim/.test(pt.t)||!/🏠/.test(pt.t))fail('ebeveyn öneri kartı yok');if(!pt.pr)fail('pasaport yazdır düğmesi yok');
  if(pt.wt&&pt.wt.room.k==='firin')fail('en az girilen atölye yerine fırın önerildi');
  await p.context().close();
  // 6) 3–4 yaş: pasaportta sayı ve yazı yok
  {const q=await open({b,U,errs,age:3,noHide:true});await E(q,async()=>{await BDS_GEC.ready;__t.P.albTop='st';__t.save();__t.show('album')});await q.waitForTimeout(900);
   const t=await E(q,()=>{const e=document.getElementById('a7Pas');return e?e.innerText:null});if(t==null)fail('3 yaşta pasaport yok');else if(/\d/.test(t))fail('3 yaşta pasaportta sayı var: '+t);await q.context().close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA s12-kalite:\n - '+errs.join('\n - '));process.exit(1)}console.log('s12-kalite: tamam')})().catch(e=>{console.error(e);process.exit(1)});
