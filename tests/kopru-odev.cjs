// Yaşa uyum + ödev köprüsü: renk noktalı palet (3-4 yaş rakamsız, 5-7 renk+rakam), Sayıyla Boya / Piksel renk ipuçları,
// Sprint 31: ebeveyn paneli ebeveyn-panel.js'te (app.js'ten sonra yüklenir); __t bu adları get ile çağrı anında okur. Denetimler aynı.
// yaş halkalı profil rozeti + mum, haritada kardeş geçişi (3↔6↔3 yaş kuralları anında), Ödev Yıldızı + veliye özet kartı,
// öğretmen çıktılarında Yazdır / Resim olarak indir / Paylaş ve "telefona yüklenen" metinlerinin kalkması.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
const W={sıfır:0,bir:1,iki:2,üç:3,dört:4,beş:5,altı:6,yedi:7,sekiz:8,dokuz:9};
(async()=>{const errs=[];const fail=m=>errs.push(m);const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
  // ---- saf modül ----
  {const c={window:{},console};vm.createContext(c);vm.runInContext(R('renk-kopru.js'),c);const K=c.window.Kopru;
    if(!K.young(3)||!K.young(4)||K.young(5))fail('Kopru.young');
    const y=K.palBtn(4,'#e53935',{age:3}),o=K.palBtn(4,'#e53935',{age:6});
    if(!/cb-dot/.test(y)||/>4</.test(y))fail('3 yaş paletinde rakam olmamalı: '+y);if(!/>4</.test(o))fail('6 yaş paletinde rakam yok: '+o);
    const l3=K.label({x:0,y:0,width:40,height:40},2,'#43a047',3),l6=K.label({x:0,y:0,width:40,height:40},2,'#43a047',6);
    if(l3.text||!l6.text)fail('etiket rakamı yaşa göre değil: '+JSON.stringify([l3.text,l6.text]));if(!(l3.r>l6.r))fail('küçük yaşta nokta daha büyük olmalı');
    const c3=K.cell('#1e88e5',false,3),c6=K.cell('#1e88e5',false,6);if(c3.num||!c6.num)fail('piksel rakamı yaşa göre değil');if(!c3.bg||c3.bg==='#fff'||c3.bg==='#ffffff')fail('piksel hücresi renk tonu almıyor');
    if(K.tint('#000000',.5).toLowerCase()!=='#808080')fail('tint: '+K.tint('#000000',.5))}
  for(const f of ['index.html','app.js'])if(/telefona yüklenen uygulamada/.test(R(f)))fail(f+': "telefona yüklenen uygulamada çalışır" metni duruyor');
  if(!/Mikrofon bu tarayıcıda kapalı; Umi dinlemeden devam eder/.test(R('app.js')))fail('yeni mikrofon metni yok');
  // ---- tarayıcı ----
  const U=await srv.start();const b=await chromium.launch();
  const start=async(age,o={})=>{const p=await b.newPage(Object.assign({viewport:{width:390,height:844},acceptDownloads:true},o));p.on('pageerror',e=>fail('JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,openNum,openPix,openPic,renderJourney,get renderParent(){return renderParent},save,S,dk,UNITS,get profiles(){return profiles},get P(){return P},get scr(){return scr}}}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await cl(p);return p};
  const cl=p=>p.evaluate(()=>document.querySelectorAll('.modal.on').forEach(e=>e.classList.remove('on')));
  const gate=async p=>{await p.waitForSelector('#gQ',{state:'visible'});const q=(await p.textContent('#gQ')).toLowerCase().split(/\s+/);for(const d of String(W[q[0]]*W[q[2]]))await p.click(`#gPad button[data-n="${d}"]`);await p.click('#gOk');await p.waitForTimeout(500)};
  const big=(p,s)=>p.$eval(s,e=>{const r=e.getBoundingClientRect();return Math.min(r.width,r.height)});
  // 1) renk köprüsü: 3 yaş renkle, 6 yaş renk+rakamla
  for(const age of [3,6]){const p=await start(age);
    await p.evaluate(()=>__t.openNum());await p.waitForTimeout(500);
    let r=await p.evaluate(()=>{const bs=[...document.querySelectorAll('#nmPal button')],ls=[...document.querySelectorAll('#nmPage .nl-g')];
      return {n:bs.length,dots:bs.filter(b=>b.querySelector('.cb-dot')).length,nums:bs.filter(b=>/\d/.test(b.textContent)).length,ls:ls.length,lnum:ls.filter(g=>/\d/.test(g.textContent)).length,ldot:ls.filter(g=>{const c=g.querySelector('.nl-dot');return c&&c.getAttribute('fill')&&c.getAttribute('fill')!=='#fff'}).length}});
    if(!r.n||r.dots!==r.n)fail(age+' yaş: Sayıyla Boya paletinde renk noktası yok');if(!r.ls||r.ldot!==r.ls)fail(age+' yaş: bölge etiketlerinde renkli nokta yok');
    if(age===3&&(r.nums||r.lnum))fail('3 yaşta rakam görünüyor: '+JSON.stringify(r));if(age===6&&(r.nums!==r.n||r.lnum!==r.ls))fail('6 yaşta rakam eksik: '+JSON.stringify(r));
    if(await big(p,'#nmPal button')<48)fail(age+' yaş: palet düğmesi 48px altında');
    await p.evaluate(()=>__t.openPix());await p.waitForTimeout(500);
    r=await p.evaluate(()=>{const t=[...document.querySelectorAll('#pxPal button')];return {n:t.length,dots:t.filter(b=>b.querySelector('.cb-dot')).length,nums:t.filter(b=>/\d/.test(b.textContent)).length}});
    if(!r.n||r.dots!==r.n)fail(age+' yaş: Piksel paletinde renk noktası yok');if(age===3&&r.nums)fail('3 yaş piksel paletinde rakam');if(age===6&&r.nums!==r.n)fail('6 yaş piksel paletinde rakam eksik');
    await p.close()}
  // 2) profil rozeti + kardeş geçişi 3↔6↔3
  {const p=await start(3);
    await p.evaluate(()=>{const ps=__t.profiles;ps.push({id:'kid6',name:'Deniz',age:6,av:ps[0].av,m:ps[0].m,lv:0});__t.S.set('profiles',ps);__t.show('journey',{tab:1})});await p.waitForTimeout(600);
    let r=await p.evaluate(()=>{const m=document.getElementById('jrMe'),s=document.getElementById('jrSib');return {ring:getComputedStyle(m).getPropertyValue('--ring').trim(),c:document.querySelectorAll('#jrAge rect').length,sib:!s.hidden&&!!s.offsetParent,pid:s.dataset.pid,lab:m.getAttribute('aria-label')}});
    if(r.ring.toLowerCase()!=='#ff8a65')fail('3 yaş halkası: '+r.ring);if(r.c!==3)fail('3 mum yok: '+r.c);if(!r.sib||r.pid!=='kid6')fail('haritada kardeş düğmesi yok: '+JSON.stringify(r));if(!/3 yaş/.test(r.lab))fail('rozet etiketi: '+r.lab);
    if(await big(p,'#jrSib')<48)fail('kardeş düğmesi 48px altında');
    const st=async()=>p.evaluate(()=>({age:document.documentElement.dataset.age,quiet:document.documentElement.classList.contains('quiet'),c:document.querySelectorAll('#jrAge rect').length,ring:getComputedStyle(document.getElementById('jrMe')).getPropertyValue('--ring').trim()}));
    const dock=async()=>{await p.evaluate(()=>__t.openPic('apple'));await p.waitForTimeout(300);const v=await p.evaluate(()=>document.getElementById('pDock').classList.contains('big'));await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(400);return v};
    if(!(await st()).quiet)fail('3 yaş başta sessiz mod değil');if(!(await dock()))fail('3 yaş büyük araçlar yok');
    await p.click('#jrSib');await p.waitForTimeout(700);
    let s=await st();if(s.age!=='6'||s.quiet||s.c!==6||s.ring.toLowerCase()!=='#42a5f5')fail('6 yaşa geçince kurallar anında değişmedi: '+JSON.stringify(s));
    if(await dock())fail('6 yaşta büyük araçlar kalmış');
    if(!(await p.evaluate(()=>document.getElementById('jrSib').dataset.pid)))fail('6 yaşta kardeş (3 yaş) düğmesi yok');
    await p.click('#jrSib');await p.waitForTimeout(700);
    s=await st();if(s.age!=='3'||!s.quiet||s.c!==3)fail('3 yaşa dönüşte kurallar geri gelmedi: '+JSON.stringify(s));if(!(await dock()))fail('3 yaşa dönüşte büyük araçlar yok');
    await p.close()}
  // 3) Ödev Yıldızı + özet kartı
  {const p=await start(5);
    await p.evaluate(()=>{__t.P.hw={u:__t.UNITS[0].id,from:'Ayşe Öğretmen · 2-A',due:'',id:'x1',got:__t.dk(),done:null,sent:false};__t.save();__t.show('journey',{tab:1})});await p.waitForTimeout(600);
    let r=await p.evaluate(()=>{const e=document.getElementById('wmHw');return e&&{vis:!!e.offsetParent,done:e.classList.contains('ok'),txt:e.textContent.trim()}});
    if(!r||!r.vis)fail('haritada Ödev Yıldızı yok');else{if(r.done)fail('yıldız baştan yeşil');if(r.txt)fail('yıldızda yazı var: '+r.txt)}
    if(r&&r.vis){if(await big(p,'#wmHw')<48)fail('Ödev Yıldızı 48px altında');
      const hit=await p.evaluate(()=>{const e=document.getElementById('wmHw');e.scrollIntoView({block:'center'});const b=e.getBoundingClientRect(),t=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2);return t&&t.closest('#wmHw')?'':(t&&(t.id||t.className)||'?')});if(hit)fail('Ödev Yıldızının ortası başka bir şeyin altında: '+hit);
      await p.click('#wmHw');await p.waitForTimeout(700);if(await p.evaluate(()=>__t.scr)!=='unit')fail('yıldız üniteyi açmadı: '+await p.evaluate(()=>__t.scr))}
    await p.evaluate(()=>{__t.P.hw.done={first:5,n:6,stars:3,d:__t.dk()};__t.save();__t.show('journey',{tab:1})});await p.waitForTimeout(600);await cl(p);
    if(!(await p.evaluate(()=>{const e=document.getElementById('wmHw');return e&&e.classList.contains('ok')})))fail('ödev bitince yıldız yeşil ✓ olmadı');
    await p.click("#wmHw");await gate(p);await p.waitForTimeout(500);
    r=await p.evaluate(()=>({k:document.getElementById('jrBox').dataset.k,on:document.getElementById('jrDlg').classList.contains('on'),svg:!!document.querySelector('#jrBox .hw-sum svg'),t:document.getElementById('jrBox').textContent}));
    if(r.k!=='hw'||!r.on||!r.svg)fail('ebeveyn onayından sonra özet kartı açılmadı: '+JSON.stringify(r).slice(0,200));
    else{if(!/5\/6/.test(r.t)||!/Ayşe Öğretmen/.test(r.t))fail('özet kartında puan/öğretmen yok');
      const [dl]=await Promise.all([p.waitForEvent('download',{timeout:8000}).catch(()=>null),p.click('#hwDl')]);
      if(!dl)fail('özet kartı indirilmedi');else if(!/\.png$/.test(dl.suggestedFilename()))fail('özet kartı png değil: '+dl.suggestedFilename());
      await p.waitForTimeout(500);if(!(await p.evaluate(()=>__t.P.hw.sent)))fail('paylaşınca ödev "gönderildi" olmadı');
      if(await p.evaluate(()=>!!document.getElementById('wmHw')))fail('gönderilen ödevin yıldızı haritada kaldı')}
    await p.close()}
  // 4) öğretmen çıktıları
  {const p=await start(6);await p.evaluate(()=>{__t.show('parent');__t.renderParent()});await p.waitForTimeout(400);
    for(const [id,re] of [['#tPrint',/^calisma-.+\.png$/],['#prBtn',/^boyama-.+\.png$/],['#prBtn2',/^boyanmis-.+\.png$/]]){
      await p.evaluate(id=>document.querySelector(id).click(),id);await p.waitForTimeout(300);
      const r=await p.evaluate(()=>({k:document.getElementById('jrBox').dataset.k,btn:['outPr','outDl','outSh'].every(i=>document.getElementById(i)),pv:!!document.querySelector('#jrBox .out-pv svg')}));
      if(r.k!=='out'||!r.btn||!r.pv){fail(id+': Yazdır/İndir/Paylaş penceresi açılmadı '+JSON.stringify(r));continue}
      const [dl]=await Promise.all([p.waitForEvent('download',{timeout:8000}).catch(()=>null),p.click('#outDl')]);
      if(!dl)fail(id+': resim indirilmedi');else{if(!re.test(dl.suggestedFilename()))fail(id+': dosya adı '+dl.suggestedFilename());
        if(id==='#tPrint'){const f=await dl.path(),buf=fs.readFileSync(f),w=buf.readUInt32BE(16),h=buf.readUInt32BE(20);if(w!==1240||h!==1754)fail('çalışma kağıdı A4 oranlı değil: '+w+'×'+h)}}
      await p.waitForTimeout(300)}
    // yazdırma: bu ortamda window.print yerine çağrıyı yakala
    await p.evaluate(()=>{window.__pr=0;window.print=()=>{window.__pr++}});await p.evaluate(()=>document.getElementById('prBtn').click());await p.waitForTimeout(300);await p.click('#outPr');await p.waitForTimeout(300);
    if(await p.evaluate(()=>window.__pr)!==1)fail('Yazdır yazdırma penceresini açmadı');if(!(await p.evaluate(()=>/<svg/.test(document.getElementById('printArea').innerHTML))))fail('yazdırma alanı boş');
    await p.close()}
  await b.close();await srv.stop();
  if(errs.length){console.error('KÖPRÜ-ÖDEV HATALARI:\n- '+errs.join('\n- '));process.exit(1)}console.log('kopru-odev OK: renk noktası, yaş rozeti, kardeş geçişi, Ödev Yıldızı, öğretmen çıktıları')})().catch(e=>{console.error(e);process.exit(1)});
