// Bugüne bağlı ekran dışı görev + Ev Avı (gorev.js) ve ebeveyn için Kartpostal Yap & Paylaş.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
const W={sıfır:0,bir:1,iki:2,üç:3,dört:4,beş:5,altı:6,yedi:7,sekiz:8,dokuz:9};
(async()=>{const errs=[];const fail=m=>errs.push(m);const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
  // ---- saf modül ----
  {const c={window:{},console};vm.createContext(c);vm.runInContext(R('gorev.js'),c);const G=c.window.Gorev;
    const words=[{id:'apple',en:'apple',tr:'elma',th:'fruits'},{id:'spoon',en:'spoon',tr:'kaşık',th:'kitchen'},{id:'cat',en:'cat',tr:'kedi',th:'pets'},{id:'nose',en:'nose',tr:'burun',th:'body'}];
    const cols=[{en:'blue',tr:'mavi',c:'#1e88e5'}];
    const y=G.pool({words,colors:cols,age:3}),o=G.pool({words,colors:cols,age:6});
    if(y.length!==5||o.length!==5)fail('havuz her kelime/renk için bir görev olmalı: '+y.length+'/'+o.length);
    const yb=y.find(x=>x.key==='c:blue'),ob=o.find(x=>x.key==='c:blue');
    if(!/mavi \(blue\) bir şey/.test(yb.t))fail('3 yaş renk görevi tek adımlı değil: '+yb.t);if(!/mavi \(blue\) [23] eşya bul ve say/.test(ob.t))fail('6 yaş renk görevinde sayma yok: '+ob.t);
    if(!/Mutfakta bir meyve bul/.test(o.find(x=>x.key==='w:apple').t))fail('meyve görevi mutfağa yönlendirmiyor');
    if(!/kaşık/.test(o.find(x=>x.key==='w:spoon').t)||!/"spoon"/.test(o.find(x=>x.key==='w:spoon').t))fail('ev eşyası görevinde İngilizce söyleme yok');
    if(!y.every(x=>x.ic&&(x.ic.c||x.ic.p)))fail('her görevin resmi/rengi olmalı (3-4 yaş okumadan anlasın)');
    if(G.thing({id:'spoon',en:'spoon',tr:'kaşık',th:'kitchen'}).en!=='a spoon'||G.thing({id:'apple',en:'apple',tr:'elma',th:'fruits'}).en!=='a fruit'||G.thing({id:'sun',en:'sun',tr:'güneş',th:'sky'})!==null)fail('Ev Avı "bulunacak şey" eşlemesi');
    if(G.pick(o,'a')!==G.pick(o,'a'))fail('aynı gün aynı görev olmalı');if(G.pick([],'a')!==null)fail('boş havuz');
    const days=new Set(['1','2','3','4','5','6','7','8'].map(d=>G.pick(o,'2026-12-'+d).key));if(days.size<3)fail('günler arasında görev değişmiyor: '+[...days])}
  // ---- tarayıcı ----
  const U=await srv.start();const b=await chromium.launch();
  const start=async(age,o={})=>{const p=await b.newPage(Object.assign({viewport:{width:390,height:844},acceptDownloads:true},o));p.on('pageerror',e=>fail('JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,addDiary,missionToday,huntTasks,openHunt,day,save,gnL,dk,get P(){return P},get scr(){return scr}}}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await cl(p);return p};
  const cl=p=>p.evaluate(()=>document.querySelectorAll('.modal.on').forEach(e=>e.classList.remove('on')));
  const gate=async p=>{await p.waitForSelector('#gQ',{state:'visible'});const q=(await p.textContent('#gQ')).toLowerCase().split(/\s+/);for(const d of String(W[q[0]]*W[q[2]]))await p.click(`#gPad button[data-n="${d}"]`);await p.click('#gOk');await p.waitForTimeout(600)};
  const seed=p=>p.evaluate(()=>{const P=__t.P,d=__t.day();d.pics=['apple'];d.words=['spoon'];P.fills.apple={a:'#1e88e5'};__t.save()});
  // 1) kapanış görevi bugünden beslenir
  for(const age of [3,6]){const p=await start(age);
    const fb=await p.evaluate(()=>__t.missionToday().t);if(!fb)fail('hiç kelime yokken yedek görev yok');
    await seed(p);
    const m=await p.evaluate(()=>__t.missionToday());if(!m||!m.key)fail(age+' yaş: görev bugünden gelmedi: '+JSON.stringify(m));
    else if(!/(mavi|blue|meyve|kaşık|spoon)/.test(m.t))fail('görev bugünün kelime/rengini anmıyor: '+m.t);
    await p.evaluate(()=>__t.show('stop'));await p.waitForTimeout(500);
    const r=await p.evaluate(()=>({t:document.getElementById('msT').textContent,ic:!document.getElementById('msIc').hidden&&!!document.querySelector('#msIc svg,#msIc .ms-dot')}));
    if(r.t!==m.t)fail('kapanış ekranı günün görevini göstermiyor');if(!r.ic)fail(age+' yaş: kapanış görevinde resim/renk yok');
    // Ev Avı: bugünün rengi + kelimesi, görevle aynısını tekrarlamaz
    const h=await p.evaluate(()=>{const m=__t.missionToday(),t=__t.huntTasks();return {m:m.key,t:t.map(x=>({k:x.k,tr:x.tr,c:x.c&&x.c.en,p:x.p&&x.p.id}))}});
    const hc=h.t.find(x=>x.k==='c');if(h.m!=='c:blue'&&(!hc||hc.c!=='blue'))fail('Ev Avı bugünün rengini (mavi) kullanmıyor: '+JSON.stringify(h));
    if(hc&&h.m==='c:'+hc.c)fail('Ev Avı kapanış göreviyle aynı rengi tekrarlıyor');
    if(!h.t.some(x=>x.k==='w'))fail('Ev Avı bugünün kelimesinden görev üretmiyor: '+JSON.stringify(h.t));
    if(age===3&&h.t.length!==2)fail('3 yaşta Ev Avı 2 adım olmalı');
    await p.evaluate(()=>__t.openHunt());await p.waitForTimeout(500);if(await p.evaluate(()=>__t.scr)!=='hunt')fail('Ev Avı açılmadı');
    await p.close()}
  // 2) kartpostal
  {const p=await start(6);
    await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=120;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,120,120);x.fillStyle='#e53935';x.fillRect(30,30,60,60);__t.addDiary(c.toDataURL('image/jpeg'),{fd:1,w:'apple'});__t.show('album',{tab:1})});await p.waitForTimeout(500);
    await p.click('#myArt [data-aw]');await p.waitForTimeout(500);
    if(!await p.isVisible('#awPc'))fail('eser penceresinde Kartpostal yok');
    else{await p.click('#awPc');await gate(p);await p.waitForTimeout(500);
      let r=await p.evaluate(()=>({k:document.getElementById('jrBox').dataset.k,pv:!!document.querySelector('#jrBox .pc-pv svg'),fr:document.querySelectorAll('#jrBox [data-pcf]').length,t:document.getElementById('jrBox').textContent}));
      if(r.k!=='pc'||!r.pv)fail('ebeveyn onayından sonra kartpostal açılmadı: '+JSON.stringify(r).slice(0,160));
      else{if(r.fr!==3)fail('3 çerçeve seçeneği yok');if(!/Sevgilerle/.test(r.t)||!/6 yaş/.test(r.t)||!/Boya · Duy · Söyle/.test(r.t))fail('kartpostal metni eksik');
        await p.click('#jrBox [data-pcf="star"]');await p.waitForTimeout(200);if(!(await p.evaluate(()=>document.querySelector('#jrBox [data-pcf="star"]').classList.contains('on'))))fail('çerçeve değişmedi');
        for(const s of ['#pcShare','#pcDl','#pcX'])if(await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return 1;const q=e.getBoundingClientRect();return q.height<48},s))fail(s+' yok ya da küçük');
        const [dl]=await Promise.all([p.waitForEvent('download',{timeout:8000}).catch(()=>null),p.click('#pcDl')]);
        if(!dl)fail('kartpostal indirilmedi');else{const f=fs.readFileSync(await dl.path());if(!/^kartpostal-.+\.png$/.test(dl.suggestedFilename()))fail('dosya adı: '+dl.suggestedFilename());if(f.readUInt32BE(16)!==1200||f.readUInt32BE(20)!==900)fail('kartpostal boyutu 1200×900 değil')}
        // paylaş: dosya paylaşımı varsa paylaşım menüsü
        await p.click('#myArt [data-aw]');await p.waitForTimeout(400);await p.click('#awPc');await gate(p);await p.waitForTimeout(500);
        await p.evaluate(()=>{window.__sh=null;navigator.canShare=()=>true;navigator.share=d=>{window.__sh={n:d.files.length,type:d.files[0].type,text:d.text};return Promise.resolve()}});
        await p.click('#pcShare');await p.waitForTimeout(1200);const sh=await p.evaluate(()=>window.__sh);
        if(!sh||sh.n!==1||sh.type!=='image/png'||!/sevgilerle/.test(sh.text))fail('paylaşım menüsüne kartpostal gitmedi: '+JSON.stringify(sh))}}
    await p.close()}
  await b.close();await srv.stop();
  if(errs.length){console.error('GÖREV-KART HATALARI:\n- '+errs.join('\n- '));process.exit(1)}console.log('gorev-kart OK: bugüne bağlı görev + Ev Avı, kartpostal indir/paylaş')})().catch(e=>{console.error(e);process.exit(1)});
