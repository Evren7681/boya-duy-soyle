// Yaşayan dünya 1–2: gizlilik metninde kız/erkek yok ve profilde saklanmıyor; fotoğraftan boyama çocuk ekranında indirme
// düğmesi olmadan Sanat Duvarı'na kaydolur, indirme ebeveyn kapısı arkasında; harita günün saatine göre sabah/gün/akşam olur,
// sabah ve akşam Umi günde bir kez karşılar; hareketler azaltılmışsa bulut ve ateşböceği kıpırdamaz.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
  if(/kız\/erkek/.test(R('privacy.html')))fail('privacy.html: kız/erkek ifadesi duruyor');
  if(/kız\/erkek seçimi/.test(R('index.html')))fail('index.html: gizlilik özetinde kız/erkek ifadesi duruyor');
  if(/id="phPrint"/.test(R('index.html')))fail('fotoğraftan boyamada çocuk ekranında indirme düğmesi duruyor');
  {const c={window:{},console};vm.createContext(c);vm.runInContext(R('zaman.js'),c);const T=c.window.TimeOfDay;
    const at=h=>{const d=new Date(2026,11,15,h,30);return T.part(d)};
    for(const [h,k] of [[5,'evening'],[6,'morning'],[11,'morning'],[12,'day'],[17,'day'],[18,'evening'],[23,'evening'],[0,'evening']])if(at(h)!==k)fail(`saat ${h}: ${at(h)} (beklenen ${k})`);
    if(!T.shouldGreet(null,'d1','morning')||T.shouldGreet(T.greetKey('d1','morning'),'d1','morning')||!T.shouldGreet(T.greetKey('d0','morning'),'d1','morning'))fail('karşılama günde bir kez kuralı');
    if(T.shouldGreet(null,'d1','day'))fail('öğlen karşılaması olmamalı');
    if(!/tod-cloud/.test(T.sky('morning'))||!/tod-ff/.test(T.sky('evening'))||T.sky('day'))fail('gökyüzü katmanı yanlış (zaman.js)');
    if(T.PARTS.morning.en!=='Good morning!'||T.PARTS.evening.en!=='Good evening!')fail('karşılama cümleleri')}
  const U=await srv.start();const b=await chromium.launch();
  const start=async(o={},h)=>{const p=await b.newPage(Object.assign({viewport:{width:390,height:844}},o));p.on('pageerror',e=>fail('JS: '+e.message));
    // Paket 1 haritasının (Paket 02 yokken yedek) atmosfer katmanları sınanır; yeni harita tests/kod-paketleri.cjs'te
    await p.addInitScript(()=>{Object.defineProperty(window,'BDS_TOWN_PACK02',{configurable:true,get(){},set(){}})});
    if(h!=null){const t=new Date();t.setHours(h,15,0,0);await p.clock.install({time:t})}
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,renderWorld,gnL,get P(){return P},get profiles(){return profiles},get scr(){return scr}}}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');
    if(h!=null)await p.clock.runFor(1500);else await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await p.waitForTimeout(500);return p};
  // 1) eski profildeki kız/erkek alanı açılışta silinir
  {const p=await start({serviceWorkers:'block'});await p.evaluate(()=>{const L=JSON.parse(localStorage.getItem('bds_profiles')||'null');if(L){L[0].g='k';localStorage.setItem('bds_profiles',JSON.stringify(L))}});
    const key=await p.evaluate(()=>Object.keys(localStorage).find(k=>/profiles$/.test(k)));
    await p.evaluate(k=>{const L=JSON.parse(localStorage.getItem(k));L[0].g='k';localStorage.setItem(k,JSON.stringify(L))},key);
    await p.reload();await p.waitForTimeout(1200);
    const g=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).some(x=>'g' in x),key);if(g)fail('eski profildeki kız/erkek alanı silinmedi');
    // profil düzenlenince yeniden yazılmaz
    await p.close()}
  // 2) fotoğraftan boyama → Sanat Duvarı, indirme ebeveyn kapısında
  {const p=await start({serviceWorkers:'block'});
    const png=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=240;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,240,240);x.fillStyle='#e53935';x.beginPath();x.arc(80,90,50,0,7);x.fill();x.fillStyle='#1e88e5';x.fillRect(130,130,90,90);x.strokeStyle='#000';x.lineWidth=6;x.strokeRect(10,10,220,220);return c.toDataURL('image/png').split(',')[1]});
    await p.evaluate(()=>__t.show('photo'));await p.waitForTimeout(300);
    await p.setInputFiles('#phFile',{name:'foto.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
    await p.waitForFunction(()=>{const b=document.getElementById('phStart');return b&&b.offsetParent!==null},null,{timeout:15000}).catch(()=>fail('fotoğraf hazırlanamadı'));
    await p.click('#phStart');await p.waitForTimeout(300);
    const tools=await p.$$eval('#phTools button',a=>a.map(b=>b.id));if(tools.includes('phPrint'))fail('çocuk ekranında indirme düğmesi var');
    await p.click('#phDone');await p.waitForTimeout(800);
    const g=await p.evaluate(()=>__t.gnL()[0]);if(!g||!g.ph)fail('fotoğraf Sanat Duvarı kaydı olarak eklenmedi: '+JSON.stringify(g));
    await p.waitForTimeout(4500);await p.evaluate(()=>{['cele','win'].forEach(id=>document.getElementById(id).classList.remove('on'))});
    await p.evaluate(()=>__t.show('album',{tab:1}));await p.waitForTimeout(500);if(await p.isVisible('#albTop [data-at="art"]'))await p.click('#albTop [data-at="art"]');await p.waitForTimeout(300);
    const t=await p.$('#myArt [data-aw]');if(!t)fail('Sanat Duvarında fotoğraf yok');
    else{const ic=await t.$eval('i',e=>e.textContent);if(ic!=='📷')fail('fotoğraf simgesi yok: '+ic);await t.click();await p.waitForTimeout(500);
      if(!await p.$('#awDl'))fail('albüm penceresinde ebeveyn indirme yok');else{
        let dl=false;p.on('download',()=>{dl=true});await p.click('#awDl');await p.waitForTimeout(300);
        if(await p.evaluate(()=>__t.scr)!=='gate')fail('indirme ebeveyn kapısına gitmedi');if(dl)fail('kapıdan önce indirildi');
        const q=await p.textContent('#gQ');const NW=['sıfır','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz'];const m=q.match(/(\S+) kere (\S+)/);const ans=String(NW.indexOf(m[1])*NW.indexOf(m[2]));
        for(const ch of ans)await p.click(`#gPad [data-n="${ch}"]`);await p.click('#gOk');await p.waitForTimeout(1200);if(!dl)fail('kapıdan sonra resim indirilmedi')}}
    const lp=await p.evaluate(()=>new Promise(r=>{const q=indexedDB.open('bds',1);q.onsuccess=()=>{const t=q.result.transaction('rec').objectStore('rec').getAllKeys();t.onsuccess=()=>r(t.result.some(k=>String(k).startsWith('phl|')))}}));
    if(!lp)fail('fotoğrafın boyama sayfası ebeveyn yazdırması için saklanmadı');if(!await p.$('#prPh'))fail('ebeveyn panelinde fotoğraf boyama sayfası düğmesi yok');
    await p.close()}
  // 3) günün saati
  for(const [h,k,greet] of [[8,'morning','Good morning!'],[14,'day',null],[20,'evening','Good evening!']]){const p=await start({},h);await p.clock.runFor(2500);
    // kasaba atmosferi (theme-tokens): sabah güneşi doğuda, akşam ay + ateşböcekleri; gündüz gece katmanları kapalı
    const r=await p.evaluate(()=>{const m=document.getElementById('wMap'),o=q=>+m.querySelector(q).getAttribute('opacity'),bg=getComputedStyle(m).backgroundImage;return {tod:m.dataset.tod,atm:m.dataset.atm,sky:o('#layer-moon-stars')>0,cl:o('#layer-sun')>0,ff:o('#layer-fireflies')>0?m.querySelectorAll('#layer-fireflies circle').length:0,bg,todG:__t.P.todG}});
    if(r.atm!==({morning:'morning',day:'day',evening:'sunset'})[k])fail(`${k}: atmosfer ${r.atm}`);
    if(r.tod!==k)fail(`${h}:00 harita ${r.tod} (beklenen ${k})`);if(!/gradient/.test(r.bg))fail(`${k}: gökyüzü rengi yok`);
    if(k==='morning'&&!r.cl)fail('sabah bulutları yok');if(k==='evening'&&r.ff<3)fail('akşam ateşböcekleri yok');if(k==='day'&&r.sky)fail('gündüz ek katman olmamalı');
    if(greet&&!r.todG)fail(`${k}: Umi karşılamadı`);if(!greet&&r.todG)fail('gündüz karşılama olmamalı');
    if(greet){await p.evaluate(()=>{__t.show('album',{tab:1})});await p.clock.runFor(300);const before=await p.evaluate(()=>__t.P.todG);await p.evaluate(()=>{__t.show('journey',{tab:1});__t.renderWorld()});await p.clock.runFor(1200);if(await p.evaluate(()=>__t.P.todG)!==before)fail('karşılama aynı gün tekrarlandı')}
    // kartların yazıları okunur kalır (kart zemini açık)
    const cb=await p.evaluate(()=>getComputedStyle(document.querySelector('#wMap .wm-p b')).color);if(!/rgb\((2[0-9]|3[0-9]|4[0-9]), (3[0-9]|4[0-9]|5[0-9]), 1[0-3][0-9]\)/.test(cb)&&cb!=='rgb(29, 42, 107)')fail(`${k}: kart yazı rengi değişti: `+cb);
    await p.close()}
  // saat değişince harita kendini yeniler
  {const p=await start({},11);await p.clock.runFor(1500);await p.clock.fastForward('01:00:00');await p.clock.runFor(61000);const t=await p.evaluate(()=>document.getElementById('wMap').dataset.tod);if(t!=='day')fail('öğlen olunca harita yenilenmedi: '+t);await p.close()}
  // 4) hareketler azaltılmış: akşam ateşböcekleri ve sabah bulutları kıpırdamaz
  {const p=await start({reducedMotion:'reduce'},20);await p.clock.runFor(1500);const a=await p.evaluate(()=>{const f=document.querySelector('#wMap #layer-fireflies circle');return f?getComputedStyle(f).animationName:'yok'});if(a!=='none')fail('azaltılmış: ateşböceği hareket ediyor: '+a);await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.log('HATA:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: yaşayan dünya 1–2 (gizlilik, fotoğraf → Sanat Duvarı, ebeveyn indirmesi, sabah/gün/akşam haritası, karşılama, azaltılmış hareket)')})();
