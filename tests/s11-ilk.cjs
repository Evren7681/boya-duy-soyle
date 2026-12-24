// Sprint 11: açılışta yalnız styles-ilk.css; tam styles.css ilk ekrandan sonra en sona eklenir (bir kez); anında açılış resmi kod gelene kadar görünür,
// ilk ekranda kalkar ve dokunmayı engellemez; cihaz sağlık kartı (kaplanan yer, açılış süreleri, yerel); açılış süreleri yalnız localStorage'da.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const U=await srv.start();const b=await chromium.launch();
  {const cx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await cx.newPage();
    // kodu yavaşlat: açılış resmi o sırada görünmeli
    await p.route('**/app.js',async r=>{await new Promise(x=>setTimeout(x,600));r.continue()});
    const nav=p.goto(U);await p.waitForSelector('#bootSplash svg',{timeout:5000}).catch(()=>fail('açılış resmi görünmedi'));await nav;
    await p.waitForSelector('#wGuest',{state:'visible'});await p.waitForFunction(()=>!document.getElementById('bootSplash'),null,{timeout:3000}).catch(()=>fail('açılış resmi kalkmadı'));
    const c=await E(p,()=>({ilk:!!document.querySelector('link[href="styles-ilk.css"]'),full:document.querySelectorAll('link[href="styles.css"]').length,lastIsFull:(()=>{const L=[...document.querySelectorAll('link[rel=stylesheet]')];return L.length&&L[L.length-1].getAttribute('href')==='styles.css'})()}));
    await p.waitForTimeout(800);const c2=await E(p,()=>document.querySelectorAll('link[href="styles.css"]').length);
    if(!c.ilk)fail('styles-ilk.css yok');if(c2!==1)fail('tam stil dosyası '+c2+' kez yüklendi');
    await p.click('#wGuest');if(!(await p.isVisible('#wzBody')))fail('açılış resmi dokunmayı engelliyor');await cx.close()}
  const p=await open({b,U,errs,age:5,noHide:true});
  if(!(await E(p,()=>[...document.querySelectorAll('link[rel=stylesheet]')].pop().getAttribute('href')==='styles.css')))fail('tam stil en sonda değil (kural sırası)');
  await E(p,async()=>{await BDS_GEC.ready;__t.show('settings');BDS_AYAR.ac('sg-data')});await p.waitForTimeout(900);
  const t=await p.textContent('#vrSag');if(!/kapladığı yer/.test(t))fail('cihaz sağlık kartı yok: '+t);if(!/açılış/.test(t))fail('açılış süresi yok');
  const n=await E(p,()=>JSON.parse(localStorage.getItem('bds_acilis')||'[]').length);if(n<1)fail('açılış süresi kaydedilmedi');
  await b.close();srv.stop();if(errs.length){console.log('HATA s11-ilk:\n - '+errs.join('\n - '));process.exit(1)}console.log('s11-ilk: tamam')})().catch(e=>{console.error(e);process.exit(1)});
