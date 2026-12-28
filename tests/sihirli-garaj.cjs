// Umi'nin Sihirli Garajı: bakım zinciri köpürt → durula → kurula → tamir (her aleti İngilizce adıyla bul; yanlış alet yalnız kıpırdar), renk/doku/parça/damga, İngilizce ifade (söylenir + yazılır),
// test pisti öğrenme kilitli engeller (yanlış soluklaşır, doğru yolu açar; küçük yaşta 2, büyükte 3 engel), Bitti ✓ → Sanat Duvarı, Teraryuma gönder.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const start=async age=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail(age+' JS: '+e.message));
    p.on('console',m=>{if(m.type()==='error'&&!/favicon|Failed to load resource/.test(m.text()))fail(age+' konsol: '+m.text())});
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,openGarage,gnL,mlLoad,get GA(){return GA},get scr(){return scr}}}')})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));return p};
  const W=(p,ms)=>p.waitForTimeout(ms),st=p=>p.evaluate(()=>__t.GA&&__t.GA.stage);
  const sweep=async p=>{const r=await p.locator('#gaStage').boundingBox();for(let yy=.15;yy<.95;yy+=.1){await p.mouse.move(r.x+4,r.y+r.height*yy);await p.mouse.down();for(let i=0;i<=24;i++)await p.mouse.move(r.x+r.width*i/24,r.y+r.height*yy);await p.mouse.up()}};
  const track=async(p,want)=>{await p.click('#gaToTrack');await W(p,200);let n=0;
    for(let k=0;k<5;k++){await p.waitForSelector('#gaGate:not([hidden]) .ob-o, #gaDone:not([hidden])',{timeout:9000});if(await p.isVisible('#gaDone'))break;n++;
      const ix=await p.evaluate(()=>__t.GA.G.opts.findIndex(z=>z.ok)),cnt=await p.locator('#gaGate .ob-o').count(),bad=(ix+1)%cnt;
      await p.click(`#gaGate [data-ob-i="${bad}"]`,{force:true});await W(p,250);
      if(await p.evaluate(()=>__t.GA.ti)!==k)fail('yanlış seçenek yolu açtı');
      if(k===0){const op=await p.$eval(`#gaGate [data-ob-i="${bad}"]`,e=>+getComputedStyle(e).opacity<1||e.disabled||e.classList.length>1);if(!op)fail('yanlış seçenek soluklaşmadı')}
      await p.click(`#gaGate [data-ob-i="${ix}"]`,{force:true});await W(p,1900)}
    if(n!==want)fail(`engel sayısı ${n}, beklenen ${want}`);if(await st(p)!=='done')fail('pist bitmedi: '+await st(p))};
  // ---- 6 yaş ----
  let p=await start(6);
  await p.evaluate(()=>__t.show('games'));await W(p,400);const gm=await p.$('#gmList [data-gm="garage"]');
  if(!gm)fail('Oyun Meydanında garaj yok');else{await gm.scrollIntoViewIfNeeded();await gm.click();await W(p,300);if(await p.evaluate(()=>__t.scr)!=='garage')fail('oyun kartı garajı açmadı')}
  if(await p.evaluate(()=>__t.scr)!=='garage')await p.evaluate(()=>__t.openGarage());
  if(/\b(Kız|Erkek)\b/.test(await p.textContent('#garage')))fail('cinsiyet etiketi var');
  if(await p.locator('[data-gav]').count()<5)fail('araç seçimi eksik');
  await p.click('[data-gav="firetruck"]');await W(p,200);
  if(await p.evaluate(()=>Garaj.dirty(__t.GA.car))!==5)fail('6 yaşta 5 çamur lekesi olmalı');
  await W(p,1200);if(!(await p.evaluate(()=>__said.some(x=>/Find the sponge/.test(x)))))fail('Umi süngeri İngilizce sormadı');
  if(await p.locator('[data-gak]').count()!==4)fail('6 yaşta 4 alet seçeneği olmalı');
  {const wr=await p.evaluate(()=>__t.GA.opts.find(k=>k.id!=='sponge').id);await p.click(`[data-gak="${wr}"]`);await W(p,200);
   if(await p.evaluate(()=>__t.GA.key))fail('yanlış alet anahtarı açtı');if(!/not that one/i.test(await p.textContent('#gaSay')))fail('yanlış alette nazik ipucu yok')}
  await sweep(p);await W(p,200);if(await p.evaluate(()=>__t.GA.car.mud.some(m=>m.s==='foam')))fail('alet seçilmeden ovma işledi');
  const care=async(id,n)=>{await p.click(`[data-gak="${id}"]`);await W(p,250);if(await p.evaluate(()=>__t.GA.key)!==id)fail(id+' anahtarı açılmadı');
    if(!new RegExp(id,'i').test(await p.textContent('#gaBody .tk-t.on')))fail(id+' kelimesi düğmede yazmıyor');
    for(let k=0;k<n&&await p.evaluate(i=>Garaj.step(__t.GA.car)===i,id);k++){await sweep(p);await W(p,250)}
    if(await p.evaluate(i=>Garaj.step(__t.GA.car)===i,id))fail(id+' adımı bitmedi');await W(p,900)};
  await care('sponge',3);if(await p.evaluate(()=>__t.GA.st)!=='water')fail('köpükten sonra su adımı gelmedi');
  await care('water',3);if(await p.evaluate(()=>__t.GA.st)!=='towel')fail('durulamadan sonra kurulama gelmedi');
  if(await p.evaluate(()=>Garaj.wet(__t.GA.car))!==4)fail('6 yaşta 4 damla olmalı');if(!(await p.$('#gaStage .ga-drop')))fail('damlalar çizilmedi');
  await care('towel',3);if(await p.evaluate(()=>__t.GA.st)!=='wrench')fail('kurulamadan sonra tamir gelmedi');if(await p.$('#gaStage .ga-drop'))fail('damla kaldı');
  await p.click('[data-gak="wrench"]');await W(p,300);
  for(let k=0;k<8&&!(await p.evaluate(()=>Garaj.fixed(__t.GA.car)));k++){await p.click('[data-gak="wrench"]',{force:true});await W(p,450)}
  if(!(await p.evaluate(()=>Garaj.fixed(__t.GA.car))))fail('tekerlek sıkılmadı');if(!/wheel is fixed/i.test(await p.textContent('#gaSay')))fail('tamir ifadesi yok');
  await p.waitForSelector('#gaToMod',{timeout:8000});await p.click('#gaToMod');await W(p,200);
  await p.click('[data-gac="orange"]');await W(p,100);if(!/orange fire truck/i.test(await p.textContent('#gaSay')))fail('renk ifadesi ekranda yok');
  await p.click('[data-gax="sparkle"]');await W(p,150);
  if(!(await p.evaluate(()=>window.__said.some(s=>/sparkly orange fire truck/i.test(s)))))fail('doku ifadesi seslendirilmedi');
  const fill=await p.$eval('#gaStage [data-part="body"]',e=>e.getAttribute('fill')||'');if(!/^url\(#/.test(fill))fail('gövdeye doku uygulanmadı: '+fill);
  for(const m of ['big','siren','wing','rocket'])if(!(await p.$(`[data-gam="${m}"]`)))fail('parça yok: '+m);
  await p.click('[data-gam="rocket"]');if(!(await p.evaluate(()=>__t.GA.car.mods.rocket)))fail('roket takılmadı');
  await p.click('[data-gas="star"]');const r=await p.locator('#gaStage').boundingBox();await p.mouse.click(r.x+r.width*.5,r.y+r.height*.45);
  if(!(await p.evaluate(()=>__t.GA.car.stamps.length)))fail('damga basılmadı');
  await track(p,3);
  const n0=await p.evaluate(()=>__t.gnL().length);await p.click('#gaDone');await W(p,1500);
  if(await p.evaluate(()=>__t.gnL().length)!==n0+1)fail('Sanat Duvarına eklenmedi');
  await W(p,3500);await p.evaluate(()=>document.querySelectorAll('#jrDlg.on,.modal.on').forEach(e=>e.classList.remove('on')));
  if(!(await p.isVisible('#gaTerra')))fail('Teraryuma gönder yok');else{await p.click('#gaTerra');await W(p,500);
    if(await p.evaluate(()=>__t.scr)!=='terra')fail('teraryum açılmadı');if(!(await p.evaluate(()=>__t.mlLoad().some(r=>r.src==='garage'))))fail('teraryum kaydı yok')}
  await p.evaluate(()=>__t.show('journey'));await W(p,400);const wm=await p.$('#wmGarage');if(!wm)fail('haritada garaj kısayolu yok');else{await wm.scrollIntoViewIfNeeded();await wm.click({force:true});await W(p,300);if(await p.evaluate(()=>__t.scr)!=='garage')fail('harita kısayolu garajı açmadı')}
  await p.close();
  // ---- 3 yaş: tek dokunuş, iri hedefler, 2 engel ----
  p=await start(3);await p.evaluate(()=>__t.openGarage());await W(p,200);await p.click('[data-gav="digger"]',{force:true});await W(p,200);
  const d0=await p.evaluate(()=>Garaj.dirty(__t.GA.car));if(d0!==3)fail('3 yaşta 3 leke olmalı: '+d0);
  await W(p,1000);if(await p.locator('[data-gak]').count()!==2)fail('3 yaşta 2 alet seçeneği olmalı');
  {const sz0=await p.$$eval('#gaBody [data-gak],#gaAsk',x=>x.map(e=>Math.round(Math.min(e.getBoundingClientRect().width,e.getBoundingClientRect().height))));if(sz0.some(v=>v<96))fail('3 yaşta alet düğmesi küçük: '+sz0)}
  for(const id of ['sponge','water','towel','wrench']){await W(p,700);if(await p.evaluate(()=>__t.GA.st)!==id){fail('3 yaşta sıradaki adım '+id+' değil: '+(await p.evaluate(()=>__t.GA.st)));break}
    for(let k=0;k<6&&await p.evaluate(i=>Garaj.step(__t.GA.car)===i,id);k++){await p.click(`[data-gak="${id}"]`,{force:true});await W(p,150)}}
  await W(p,600);if(!(await p.evaluate(()=>Garaj.fixed(__t.GA.car))))fail('3 yaşta tek dokunuşlarla bakım bitmedi: '+JSON.stringify(await p.evaluate(()=>({st:__t.GA.st,key:__t.GA.key,step:Garaj.step(__t.GA.car),opts:__t.GA.opts.map(o=>o.id),mud:__t.GA.car.mud.map(m=>m.s),dr:__t.GA.car.drops}))))
  await p.waitForSelector('#gaToMod',{timeout:8000}).catch(e=>{console.error(errs);throw e});await p.click('#gaToMod');await W(p,200);
  const sz=await p.$$eval('#gaBody button',x=>x.filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return [e.className+(e.dataset.gac||e.dataset.gam||e.dataset.gax||''),Math.round(Math.min(r.width,r.height))]}));
  const small=sz.filter(x=>x[1]<96);if(small.length)fail('3 yaşta küçük düğme: '+JSON.stringify(small));
  const vis=await p.$$eval('#gaBody button b',x=>x.filter(e=>e.getBoundingClientRect().height>0).length);if(vis)fail('3 yaşta düğme yazıları görünüyor: '+vis);
  await track(p,2);
  await p.close();await b.close();srv.stop&&srv.stop();
  if(errs.length){console.error('BAŞARISIZ sihirli-garaj:\n - '+errs.join('\n - '));process.exit(1)}console.log('sihirli-garaj: tamam')})().catch(e=>{console.error(e);process.exit(1)});
