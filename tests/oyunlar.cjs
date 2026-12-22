// Oyun dünyası: 7 yeni oyun, dinlemeden dokunma kilidi, 5 görev sonra kutusuz kutlama, seviye atlama.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const SHOT=process.argv[2]||'';
(async()=>{const U=await srv.start();const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();require('./anasayfa.cjs')(p);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));const fail=m=>errs.push(m);const snap=async n=>{if(SHOT)await p.screenshot({path:`${SHOT}/${n}.png`})};
  // konuşma gerçekçi sürsün (~1,5 sn): başsız tarayıcıda konuşma bazen anında 'bitti' sayılıyor ve talimat kilidi ölçülemeden kalkıyordu (paralel koşuda oynaklık)
  await p.addInitScript(()=>{const ss=window.speechSynthesis;if(ss)ss.speak=u=>{setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},1500)}});
  await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={win:()=>win(),glv,run:()=>run,GAMES,show};}');r.fulfill({response:res,body:t})});
  const on=()=>p.$eval('section.scr.on',e=>e.id);
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="6"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Ela');await p.click('#wzNext');for(let k=0;k<5&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(400);
  if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.waitForTimeout(250);await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});
  if(!await p.isVisible('#toGames'))fail('ana sayfada oyun dünyası kartı yok');
  await p.click('#toGames');await p.waitForTimeout(300);if(await on()!=='games')fail('oyun dünyası açılmadı');
  const n=await p.$$eval('#gmList [data-gm]',a=>a.length);if(n<14)fail('oyun sayısı az: '+n);await snap('o1-dunya');
  for(const g of ['bpop','feed','paint','count','odd','bubble','where']){
    if(await on()!=='games'){await p.evaluate(()=>__t.show('games'));await p.waitForTimeout(200)}
    await p.click(`#gmList [data-gm="${g}"]`);await p.waitForTimeout(250);if(await on()!=='fun'){fail(g+': oyun açılmadı');continue}
    if(!await p.$('#fun.listen'))fail(g+': talimat sırasında dokunma kilidi yok');
    await p.waitForFunction(()=>!document.querySelector('#fun.listen'),null,{timeout:12000}).catch(()=>fail(g+': kilit açılmadı'));
    if(!await p.isVisible('#fRun'))fail(g+': 5 görev çubuğu yok');
    await p.waitForTimeout(g==='bpop'||g==='bubble'?1500:300);await snap('o-'+g);
  }
  // 5 görev: 4 turda kutlama yok, 5.de kutusuz kutlama
  await p.evaluate(()=>__t.show('games'));await p.waitForTimeout(200);await p.click('#gmList [data-gm="paint"]');await p.waitForTimeout(300);
  for(let i=1;i<=4;i++){await p.evaluate(()=>__t.win());await p.waitForTimeout(250);if(await p.isVisible('#cele.on'))fail(`${i}. görevde kutlama çıktı`);if(await p.$$eval('#fRun i.on',a=>a.length)!==i)fail('yıldız sayısı yanlış: '+i);await p.waitForTimeout(1500)}
  await snap('o2-tur');
  await p.evaluate(()=>__t.win());await p.waitForTimeout(1500);if(!await p.$('.isle-fx'))fail('5. görevden sonra Oyun Adası gösterilmedi');await p.waitForTimeout(2400);if(!await p.isVisible('#cele.on'))fail('5. görevden sonra kutlama yok');
  if(await p.$('#cOpts button'))fail('kutlamada hâlâ kutu seçtiriliyor');if(!await p.$('#cStage .act'))fail('kutlama sahnesi doğrudan oynamadı');await snap('o4-kutlama');
  await p.waitForSelector('#win.on',{timeout:9000}).catch(()=>fail('kutlamadan sonra kazanma kutusu yok'));
  if(await p.evaluate(()=>__t.glv('paint'))!==2)fail('seviye atlamadı');
  // tüm kutlamalar hatasız oynuyor
  await p.click('#wMore');await p.waitForTimeout(300);if(await on()!=='fun')fail('bir tur daha çalışmadı');
  await b.close();srv.stop();
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: oyun dünyası, 7 yeni oyun, dinleme kilidi, 5 görev sonra kutlama ve seviye atlama çalışıyor.')})();
