// Sprint 6: Verilerim (ebeveyn). Bozuk / yabancı yedek reddedilir ve hiçbir şey değişmez; geçerli yedek önce önizlenir;
// profil dosyası başka cihazda yeni profil olarak eklenir (resimleriyle); anı kutusu çevrimdışı HTML; içerik paketi kapatılınca çocuk ekranından kalkar;
// hata kaydı en çok 50.
const {chromium}=require('playwright');const fs=require('fs'),os=require('os');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const U=await srv.start();const b=await chromium.launch();
  const p=await open({b,U,errs,age:5,noHide:true});
  await E(p,()=>{__t.P.learned=['cat','dog'];__t.P.kesif={a:1};__t.save();localStorage.setItem('bds_g_'+JSON.parse(localStorage.bds_pid),JSON.stringify([{d:'2026-12-01',t:111}]))});
  await E(p,()=>new Promise(ok=>{const r=indexedDB.open('bds');r.onsuccess=()=>ok()}));
  await E(p,()=>{for(let i=0;i<70;i++)window.dispatchEvent(new ErrorEvent('error',{message:'deneme '+i}))});
  if((await E(p,()=>JSON.parse(localStorage.bds_errlog||'[]').length))>50)fail('hata kaydı 50\'yi aşıyor');
  await E(p,()=>{__t.show('settings');BDS_AYAR.ac('sg-data')});await p.waitForTimeout(400);if(!(await p.isVisible('#vrCard')))fail('Verilerim kartı yok');
  const tx=await p.textContent('#vrCard');if(!/2 kelime/.test(tx)||!/1 keşif/.test(tx)||!/1 eser/.test(tx))fail('profil özeti yanlış: '+tx.slice(0,160));
  // bozuk dosya
  const tmp=os.tmpdir()+'/bds-vr-';const before=await E(p,()=>localStorage.bds_profiles);
  fs.writeFileSync(tmp+'1.json','{bozuk');await p.setInputFiles('#sResF',tmp+'1.json');await p.waitForSelector('#vrPrev .vr-bad');
  fs.writeFileSync(tmp+'2.json',JSON.stringify({app:'boya-duy-soyle',v:1,data:{bds_profiles:'[{"id":"../x"}]'}}));await p.setInputFiles('#sResF',tmp+'2.json');await p.waitForTimeout(300);
  if(!(await p.isVisible('#vrPrev .vr-bad')))fail('bozuk profil listesi reddedilmedi');
  fs.writeFileSync(tmp+'3.json',JSON.stringify({app:'baska',data:{}}));await p.setInputFiles('#sResF',tmp+'3.json');await p.waitForTimeout(300);if(!(await p.isVisible('#vrPrev .vr-bad')))fail('yabancı dosya reddedilmedi');
  if((await E(p,()=>localStorage.bds_profiles))!==before)fail('reddedilen dosya veriyi değiştirdi');
  // profil dışa aktar → içe al = yeni profil
  const [d1]=await Promise.all([p.waitForEvent('download'),p.click('[data-vrexp]')]);const pj=JSON.parse(fs.readFileSync(await d1.path(),'utf8'));
  if(pj.kind!=='profil'||!pj.data.p||pj.data.p.learned.length!==2)fail('profil dosyası eksik');
  pj.data.img={'111':'data:image/png;base64,iVBORw0KGgo='};fs.writeFileSync(tmp+'4.json',JSON.stringify(pj));await p.setInputFiles('#sResF',tmp+'4.json');await p.waitForSelector('#vrPrev [data-vrok]');
  if(!/Yeni profil/.test(await p.textContent('#vrPrev')))fail('profil önizlemesi yok');const n0=await E(p,()=>JSON.parse(localStorage.bds_profiles).length);
  await p.click('#vrPrev [data-vrok]');await p.waitForTimeout(1600);const n1=await E(p,()=>JSON.parse(localStorage.bds_profiles).length);if(n1!==n0+1)fail('profil eklenmedi '+n0+'→'+n1);
  // anı kutusu
  await E(p,()=>{__t.show('settings');BDS_AYAR.ac('sg-data')});await p.waitForTimeout(400);const [d2]=await Promise.all([p.waitForEvent('download'),p.click('[data-vrani]')]);const h=fs.readFileSync(await d2.path(),'utf8');
  if(!/Anı kutusu/.test(h)||!/<b lang="en">/.test(h))fail('anı kutusu içeriği eksik');if(/<script/i.test(h)||/https?:\/\//.test(h))fail('anı kutusu dışarı bağlanıyor / betik içeriyor');
  // içerik paketi kapat
  await p.uncheck('[data-vrpak="kesif"]');await E(p,()=>__t.show('hub'));await p.waitForTimeout(700);if(await p.isVisible('#hubKesif'))fail('kapatılan paket çocuğa görünüyor');
  await E(p,()=>__t.show('kesif'));await p.waitForTimeout(300);if((await E(p,()=>__t.scr))==='kesif')fail('kapatılan pakete doğrudan girilebiliyor');
  await b.close();srv.stop();if(errs.length){console.log('HATA verilerim:\n - '+errs.join('\n - '));process.exit(1)}console.log('verilerim: tamam')})().catch(e=>{console.error(e);process.exit(1)});
