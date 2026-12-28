// Görünmez kelime tekrarı + sakinleşme ödülü.
// Saf: WordLoop.priority → son 48 saatte boyanan ya da ilk denemede kaçırılan kelimeler (önce kaçırılanlar, en çok 3).
// Tarayıcı: Oyun Meydanı turu bu kelimelerle başlar (çocuğa liste gösterilmez); Nefes Balonu / Öfke→Gökkuşağı bitince
// İyilik Ağacı'na "🫧 Sakinleşme" çiçeği (her alıştırma günde en çok 1).
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  {const c={window:{}};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'..','kelime-dongu.js'),'utf8'),c);const L=c.window.WordLoop,now=1e12,h=3600e3;
    const r=L.priority({now,missed:{dog:now-5*h,cat:now-1*h,old:now-60*h},painted:[{id:'apple',t:now-2*h},{id:'cat',t:now-3*h},{id:'sun',t:now-10*h},{id:'fish',t:now-30*h}]});
    if(JSON.stringify(r)!=='["cat","dog","apple"]')fail('öncelik sırası: '+JSON.stringify(r));
    if(L.priority({now,painted:[{id:'x',t:now-49*h}]}).length)fail('48 saatten eski kelime seçildi');
    if(JSON.stringify(L.priority({now,missed:{a:now-h,b:now-2*h},valid:id=>id!=='a'}))!=='["b"]')fail('geçerlilik süzgeci çalışmadı');
    if(L.priority({}).length)fail('boş girdide liste boş değil')}
  const U=await srv.start();const b=await chromium.launch();
  const T='show,startRun,openPic,finish,agePics,calmFlower,dk,get P(){return P},get scr(){return scr},get run(){return run},save';
  const start=async age=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail(`JS (${age}): `+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|Failed to load resource/.test(m.text()))fail(`konsol (${age}): `+m.text())});
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss){ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,`;window.__t={${T}}}`)})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));return p};
  const W=(p,ms)=>p.waitForTimeout(ms);
  {const p=await start(5);
    const ids=await p.evaluate(()=>__t.agePics().filter(q=>q.th!=='numbers'&&q.th!=='shapes').slice(0,4).map(q=>q.id));
    const [w1,w2,w3,w4]=ids;
    // kaçırılan (1 sa önce) + boyanan (Bitti ✓ ile şimdi) + 60 saat önce boyanan (sayılmaz)
    await p.evaluate(([w1,w2,w4])=>{const P=__t.P,n=Date.now();P.miss1={[w1]:n-3600e3};P.paintT={[w4]:n-60*3600e3};__t.save();__t.openPic(w2);__t.finish()},[w1,w2,w4]);
    await W(p,300);await p.evaluate(()=>{document.getElementById('cele').classList.remove('on');document.getElementById('done').classList.remove('on')});
    if(!(await p.evaluate(w=>__t.P.paintT[w],w2)))fail('Bitti ✓ boyama zamanını kaydetmedi');
    await p.evaluate(()=>{__t.show('games');__t.startRun(null,{from:'hub'})});await W(p,400);
    const r=await p.evaluate(()=>({tw:__t.run.tw,pri:__t.run.pri.slice()}));
    if(r.tw!==w1)fail(`Oyun Meydanı ilk turu kaçırılan kelimeyle başlamadı: ${r.tw} (beklenen ${w1})`);
    if(!r.pri.includes(w2))fail('son boyanan kelime öncelikte yok: '+JSON.stringify(r));
    if(r.pri.includes(w4))fail('60 saat önce boyanan kelime öncelikte');
    if(await p.isVisible('text=Bugün tekrar'))fail('öncelik listesi çocuğa gösteriliyor (görünmez olmalı)');
    // karışık oyna da aynı önceliği kullanır; birim/masal turları kullanmaz
    await p.evaluate(()=>__t.startRun(null,{from:'unit',pool:null}));if(await p.evaluate(()=>!!(__t.run.pri&&__t.run.pri.length)))fail('ünite turu önceliği karıştırdı');
    // --- sakinleşme çiçeği: Nefes Balonu arayüzden ---
    await p.evaluate(()=>__t.show('feel'));await W(p,300);
    const bal=await p.evaluate(()=>{const R=window.BDS_EMOTION_REGULATION;return R.EMOTION_COMPASS.find(x=>x.toolId==='breath_balloon').id});
    const rain=await p.evaluate(()=>{const R=window.BDS_EMOTION_REGULATION;return R.EMOTION_COMPASS.find(x=>x.toolId==='scribble_rainbow').id});
    const calmN=()=>p.evaluate(()=>(__t.P.vt||[]).filter(x=>x.src==='calm'&&x.k==='flower').length);
    const n0=await calmN();
    const breathe=async()=>{await p.click(`#eComp [data-ec="${bal}"]`);await W(p,200);
      for(let i=0;i<3;i++){if(await p.evaluate(()=>document.getElementById('ecBal').classList.contains('done')))break;await p.locator('#ecBal').scrollIntoViewIfNeeded();const bb=await p.locator('#ecBal').boundingBox();
        await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2);await p.mouse.down();await W(p,750);await p.mouse.up();await W(p,150)}};
    await breathe();
    if(!await p.evaluate(()=>document.getElementById('ecBal').classList.contains('done')))fail('nefes balonu bitmedi');
    if(await calmN()!==n0+1)fail('nefes balonu sonrası sakinleşme çiçeği eklenmedi');
    await breathe();if(await calmN()!==n0+1)fail('aynı gün ikinci nefes balonu yeni çiçek ekledi');
    // öfke → gökkuşağı
    await p.click(`#eComp [data-ec="${rain}"]`);await W(p,200);await p.locator('#ecCv').scrollIntoViewIfNeeded();const cv=await p.locator('#ecCv').boundingBox();
    await p.mouse.move(cv.x+20,cv.y+20);await p.mouse.down();for(let i=0;i<30;i++)await p.mouse.move(cv.x+20+i*8,cv.y+20+(i%2)*60);await p.mouse.up();
    await p.click('#ecBroom');await W(p,300);
    if(await calmN()!==n0+2)fail('öfke→gökkuşağı sonrası çiçek eklenmedi');
    // ertesi gün yeniden hak
    const nx=await p.evaluate(()=>{const P=__t.P;Object.keys(P.calmD).forEach(k=>{P.calmD[k.replace(/\|.*/,'|1999-01-01')]=1;delete P.calmD[k]});return __t.calmFlower('bal')});if(!nx)fail('yeni günde çiçek hakkı yenilenmedi');
    // rozet: İyilik Ağacı'nda dokununca "🫧 Sakinleşme"
    const bd=await p.evaluate(()=>{const P=__t.P,i=P.vt.findIndex(x=>x.src==='calm');return window.Agac.badge(P.vt[i],{},null)});
    if(bd.name!=='🫧 Sakinleşme'||!/Duygu köşesinde sakinleştiğin an/.test(bd.text))fail('sakinleşme rozeti: '+JSON.stringify(bd));
    await p.evaluate(()=>__t.show('values'));await W(p,500);
    if(!await p.$('#vTree .vt-flower'))fail('İyilik Ağacı\'nda çiçek çizilmedi');
    await p.close()}
  await b.close();srv.stop&&srv.stop();
  if(errs.length){console.error('BAŞARISIZ hafiza-sakin:\n - '+errs.join('\n - '));process.exit(1)}console.log('hafiza-sakin: tamam')})().catch(e=>{console.error(e);process.exit(1)});
