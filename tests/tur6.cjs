// Tur 6: sesli/sade menü, veri koruma kartı, masal anlama+sıralama, kademeli İngilizce, Umi diyor ki,
// Sprint 30: masal işlevleri masal-ekran.js'te (app.js'ten sonra yüklenir); __t bunları get ile çağrı anında okur. Denetimler aynı.
// maskot giydirme, kendi masalını yap ve yeni karakter çizimleri (chars.js).
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);
  const run=async AGE=>{
  const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();p.on('pageerror',e=>fail(AGE+' JS: '+e.stack));
  await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,save,renderJourney,get openTale(){return openTale},get finishTale(){return finishTale},openMove,openMyStory,engFirst,get tpic(){return tpic},get P(){return P}};}');r.fulfill({response:res,body:t})});
  const on=()=>p.evaluate(()=>document.querySelector('.scr.on').id);
  await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${AGE}"]`);if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Elanur');await p.click('#wzNext');
  for(let k=0;k<6&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');
  const nav=await p.$$eval('.nav [data-tab]',x=>x.filter(b=>b.offsetParent).map(b=>b.dataset.tab));
  if(nav.length)fail('harita ana ekranken alt menü görünüyor: '+nav);
  if(AGE==='3'){if(await p.$('#jrMore'))fail('3 yaşta haritada fazladan "Umi diyor ki" satırı var');if(!await p.$('#listen #toMove'))fail('"Umi diyor ki" Dinle bölümünde yok');p.close();return}if(!await p.isVisible('#home .seg2')&&!(await p.evaluate(()=>{__t.show('home',{tab:1});return !!document.querySelector('#home .seg2 [data-sw=atelier]')})))fail('Boya sekmesinde Atölye seçicisi yok');await p.evaluate(()=>__t.show('journey',{tab:1}));
  // karakterler yeni sistemden geliyor
  const ch=await p.evaluate(()=>['mom','dad','doctor','redhood','pinocchio'].map(id=>{const x=__t.tpic(id);return x&&/class="r"/.test(x.svg)&&/data-k=/.test(x.svg)}));
  if(ch.some(x=>!x))fail('karakterler eksik: '+ch);
  // giydirme
  await p.evaluate(()=>{__t.P.life={c:{story:0,art:0,game:1,value:0,look:0},pend:[]};__t.save();__t.renderJourney()});await p.waitForTimeout(1600);await p.evaluate(()=>document.getElementById('jrDlg').classList.remove('on'));await p.click('#jrDeco');await p.click('[data-shop="wear"]');
  if(!(await p.evaluate(()=>__t.P.wear.own.includes('sunglasses'))))fail('gözlük keşifle açılmadı');await p.click('[data-wr="sunglasses"]');await p.click('[data-buy="x"]');
  // masal anlama + sıralama
  await p.evaluate(()=>__t.openTale('redhood'));await p.waitForTimeout(400);await p.click('[data-tm="listen"]');await p.waitForTimeout(300);await p.evaluate(()=>__t.finishTale());await p.waitForTimeout(400);
  await p.evaluate(()=>document.querySelectorAll('#cele.on,#win.on').forEach(x=>x.classList.remove('on')));
  if(!await p.isVisible('#tlRecall'))fail('masal hatırla düğmesi yok');else{await p.click('#tlRecall');
    await p.evaluate(()=>{for(const b of document.querySelectorAll('[data-rc1]')){b.click();if(b.classList.contains('ok'))break}});await p.waitForTimeout(1500);
    if(!await p.$('[data-sq="0"]'))fail('sıralama adımı yok');for(let i=0;i<3;i++){await p.evaluate(i=>document.querySelector(`[data-sq="${i}"]`)?.click(),i);await p.waitForTimeout(300)}await p.waitForTimeout(2200);
    if(!(await p.evaluate(()=>(__t.P.tq||{}).redhood)))fail('masal anlama yıldızı kaydedilmedi');await p.evaluate(()=>document.getElementById('jrDlg').classList.remove('on'))}
  // Umi diyor ki
  await p.evaluate(()=>__t.openMove());if(await on()!=='move')fail('Umi diyor ki açılmadı');await p.click('#mvGo');await p.waitForTimeout(800);
  // masalını yap
  await p.evaluate(()=>__t.openMyStory());await p.waitForTimeout(300);for(let i=0;i<3;i++)await p.click(`#msBody [data-mp]:nth-child(${i+1})`);await p.click('#msGo');
  for(let i=0;i<4;i++){await p.click('#msNext');await p.waitForTimeout(150)}await p.click('#msSave');await p.waitForTimeout(1500);
  if(!(await p.evaluate(()=>JSON.parse(localStorage['bds_g_'+JSON.parse(localStorage.bds_pid)]||'[]').length)))fail('masal günlüğe eklenmedi');
  // kademeli İngilizce
  if(!(await p.evaluate(()=>{__t.P.learned=[...Array(40)].map((_,i)=>'w'+i);return __t.engFirst()})))fail('kademeli İngilizce açılmadı');
  // sesli menü: sekme tıklaması hatasız
  await p.evaluate(()=>__t.show('journey',{tab:1}));await p.evaluate(()=>document.dispatchEvent(new CustomEvent('bds-go',{detail:'tales'})));await p.waitForTimeout(300);
  // yedek kartı
  await p.evaluate(()=>{for(let i=1;i<5;i++)__t.P.days[new Date(Date.now()-i*864e5).toISOString().slice(0,10)]={sec:1,wins:0,col:0,drw:0,lis:0,words:[]};__t.save();__t.show('parent')});await p.waitForTimeout(300);
  if(!await p.isVisible('#pBak'))fail('yedek hatırlatma kartı yok');
  await p.close()};
  await run('5');await run('3');
  await b.close();srv.stop&&srv.stop();
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: sade ve sesli menü, yedek kartı, masal anlama ve sıralama, kademeli İngilizce, Umi diyor ki, giydirme, kendi masalını yap ve yeni karakterler çalışıyor.')})();
