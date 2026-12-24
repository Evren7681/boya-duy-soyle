// Sprint 13: atölyelerde duyulup resimli sözlükte olmayan kelimeler (atolye-sozluk.js, atölyenin kendi çizimiyle) oyunlarda ve aralıklı tekrarda.
// Boyama listesine ve sayılara girmez; çok sözcüklü öbekler (wash hands) harf/heceleme/okuma oyunlarına gelmez.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const {execSync}=require('child_process');const path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);
  try{execSync('node tools/atolye-sozluk.mjs --denetle',{cwd:path.join(__dirname,'..'),stdio:'pipe'})}catch(e){fail('atolye-sozluk.js güncel değil: node tools/atolye-sozluk.mjs')}
  const U=await srv.start();const b=await chromium.launch();const p=await open({b,U,errs,age:6,noHide:true});
  const n0=await E(p,()=>({pics:PICS.length,c:CPICS().length}));await E(p,async()=>{await BDS_GEC.ready;if(XPICS.length)throw new Error('sözlük açılışta yüklenmemeli');await BDS_AT7.xLoad()});
  const r=await E(p,()=>({x:XPICS.length,pics:PICS.length,c:CPICS().length,id:heard('pancake','pankek','firin'),seen:!!srs()['xw_pancake'],ph:(byId('xw_wash_hands')||{}).ph}));
  if(r.x<30)fail('atölye sözlüğü yüklenmedi: '+r.x);if(r.pics!==n0.pics||r.c!==n0.c)fail('boyama listesi / resim sayısı değişti');
  if(r.id!=='xw_pancake'||!r.seen)fail('atölyede duyulan kelime tekrara girmedi: '+JSON.stringify(r));if(!r.ph)fail('öbek işaretli değil');
  for(const g of ['find','memory']){await E(p,g=>startRun(g,{pool:['xw_pancake']}),g);await p.waitForTimeout(600);
    const q=await E(p,()=>({pic:pic&&pic.id,svg:document.querySelectorAll('#arena .cd svg').length}));if(q.pic!=='xw_pancake')fail(g+': atölye kelimesi oyuna gelmedi');}
  // bul oyunu hedefi yarı yarıya resmin kendisi, yarı yarıya kardeşi: birkaç turda en az bir kez atölye çizimi görünmeli
  {let seen=false;for(let k=0;k<10&&!seen;k++){await E(p,()=>startRun('find',{pool:['xw_pancake']}));await p.waitForTimeout(400);seen=!!(await p.$('#arena [data-id="xw_pancake"] svg'))}if(!seen)fail('bul oyununda atölye çizimi görünmüyor')}
  await E(p,()=>startRun('spell',{pool:['xw_wash_hands']}));await p.waitForTimeout(500);if(await E(p,()=>pic&&pic.id==='xw_wash_hands'))fail('öbek heceleme oyununa geldi');
  await b.close();srv.stop();if(errs.length){console.log('HATA s13-sozluk:\n - '+errs.join('\n - '));process.exit(1)}console.log('s13-sozluk: tamam')})().catch(e=>{console.error(e);process.exit(1)});
