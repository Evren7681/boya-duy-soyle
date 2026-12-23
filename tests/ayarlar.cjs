// Ayarlar: dişli → ebeveyn kapısı → ayarlar; tema, yazı boyutu, yedek indirme/geri yükleme, göz molası.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const fs=require('fs');
const W={sıfır:0,bir:1,iki:2,üç:3,dört:4,beş:5,altı:6,yedi:7,sekiz:8,dokuz:9};
(async()=>{const U=await srv.start();const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},acceptDownloads:true});require('./anasayfa.cjs')(p);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));const fail=m=>errs.push(m);const on=()=>p.$eval('section.scr.on',e=>e.id);
  const edit=f=>p.evaluate(f=>{const k='bds_p_'+JSON.parse(localStorage.bds_pid),P=JSON.parse(localStorage[k]);new Function('P',f)(P);localStorage[k]=JSON.stringify(P)},f);
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Ela');await p.click('#wzNext');for(let k=0;k<5&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(300);
  if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.waitForTimeout(250);await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});
  await p.click('#toSet');if(await on()!=='gate')fail('dişli kapıya gitmedi');
  const q=(await p.textContent('#gQ')).toLowerCase().split(/\s+/);for(const d of String(W[q[0]]*W[q[2]]))await p.click(`#gPad button[data-n="${d}"]`);await p.click('#gOk');await p.waitForTimeout(300);
  if(await on()!=='settings')fail('ayarlar açılmadı: '+await on());
  for(const id of ['pProfs','pAge','seg','pBed','vsMode','pSfx','pPaint','appInfo','sRest','sTheme','sGift'])if(!(await p.$eval('#'+id,e=>e.innerHTML.trim().length)))fail('boş ayar: '+id);
  await p.click('#sTheme [data-th="dark"]');if(await p.evaluate(()=>document.documentElement.dataset.theme)!=='dark')fail('koyu tema uygulanmadı');
  await p.click('#sFont [data-fs="l"]');if(await p.evaluate(()=>document.documentElement.dataset.font)!=='l')fail('yazı boyutu uygulanmadı');
  await p.click('#sTheme [data-th="auto"]');
  const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#sBak')]);const bak=JSON.parse(fs.readFileSync(await dl.path(),'utf8'));
  if(bak.app!=='boya-duy-soyle'||!bak.data.bds_profiles)fail('yedek dosyası eksik');
  // ilerleme değiştir, sonra yedekten geri yükle
  await edit('P.stars=99');p.once('dialog',d=>d.accept());const tmp=require('os').tmpdir()+'/bds-yedek-test.json';fs.writeFileSync(tmp,JSON.stringify(bak));
  await p.setInputFiles('#sResF',tmp);await p.waitForSelector('#vrPrev [data-vrok]',{timeout:5000}).catch(()=>fail('yedek önizlemesi çıkmadı'));await p.click('#vrPrev [data-vrok]');await p.waitForTimeout(1500);
  const st=await p.evaluate(()=>JSON.parse(localStorage['bds_p_'+JSON.parse(localStorage.bds_pid)]).stars);if(st===99)fail('yedekten geri yüklenmedi');
  // göz molası
  await edit('P.rest=0.1');await p.goto(U);await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.waitForSelector('#rest.on',{timeout:15000}).catch(()=>fail('göz molası çıkmadı'));
  await b.close();srv.stop();
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: ayarlar (kapı, tema, yazı boyutu, yedekle/geri yükle, göz molası) çalışıyor.')})();
