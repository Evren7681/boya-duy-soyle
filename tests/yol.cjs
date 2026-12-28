// Çıkmaz sokaksız yol + emeği kutlama: çocukta rakamsız Oyun Güneşi (dakika ebeveyn panelinde), boş arama/kategoride
// Sprint 31: ebeveyn paneli ebeveyn-panel.js'te (app.js'ten sonra yüklenir); __t bu adları get ile çağrı anında okur. Denetimler aynı.
// Umi'nin 3 renkli önerisi, Serbest Çiz'de boyamayla aynı araç çubuğu, Renk Karıştır / Çizgi / Masalını Yap / Serbest Çiz
// sonunda "Bitti ✓" kutlaması + Sanat Duvarı + iki resimli kart, 12 sn boşta Umi'nin İşaret Parmağı.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
  // ---- saf modüller ----
  {const c={window:{},console};vm.createContext(c);vm.runInContext(R('sure.js'),c);const S=c.window.PlaySun;const L=900;
    const ph=u=>S.phase(u,L);if(ph(0)!=='high'||ph(500)!=='low'||ph(790)!=='set'||ph(900)!=='done')fail('güneş evreleri: '+[0,500,790,900].map(ph));
    if(!(S.pos(0).y<S.pos(.5).y&&S.pos(.5).y<S.pos(1).y))fail('güneş süre ilerledikçe alçalmıyor');
    const g=S.svg(300,L);if(/\d+\s*dk|kaldı/.test(g))fail('güneşte rakam/yazı var');if(!/ps-high/.test(g))fail('güneş svg evresi');
    if(!/<circle[^>]*r="10"/.test(S.svg(300,L,{moon:true})))fail('akşam ay yok');
    const m=S.minutes(400,L);if(m.used!==7||m.left!==9||m.limit!==15)fail('ebeveyn dakikaları: '+JSON.stringify(m))}
  {const c={window:{},console};vm.createContext(c);vm.runInContext(R('yol.js'),c);const Y=c.window.Yol;
    const pool=[{id:'zebra',tr:'zebra',en:'zebra',th:'animals'},{id:'cat',tr:'kedi',en:'cat',th:'animals'},{id:'car',tr:'araba',en:'car',th:'vehicles'},{id:'one',tr:'bir',en:'one',th:'numbers'},{id:'kite',tr:'uçurtma',en:'kite',th:'toys'}];
    const s=Y.suggest('zzq',pool,{seed:'a'});if(s.length!==3)fail('3 öneri yok: '+s);if(s[0]!=='zebra')fail('ilk öneri yazılana benzemeli: '+s);if(s.includes('one'))fail('sayı sayfası önerilmemeli');
    if(Y.suggest('ke',pool,{seed:'a'})[0]!=='cat')fail('"ke" kedi önermeli');
    for(const k of ['mix','lines','story','free']){const n=Y.next(k);if(!n||!n.again||!n.idea||n.again.k===n.idea.k)fail('iki kart: '+k)}
    if(Y.idleTarget({screen:'draw',ink:true})!=='#dwDone'||Y.idleTarget({screen:'mix',sel:2})!=='#mixGo'||Y.idleTarget({screen:'color',filled:true})!==null)fail('işaret hedefleri')}
  if(/dk kaldı/.test(R('index.html')))fail('çocuk ekranında "dk kaldı" duruyor');if(/Bu isimde bir resim yok/.test(R('index.html')))fail('"Bu isimde bir resim yok" duruyor');
  // ---- tarayıcı ----
  const U=await srv.start();const b=await chromium.launch();
  const start=async(age,o={})=>{const p=await b.newPage(Object.assign({viewport:{width:390,height:844}},o));p.on('pageerror',e=>fail('JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={THEMES,PICS,ageOK,show,renderHome,get renderParent(){return renderParent},openDraw,openLines,openMyStory,gnL,day,save,get P(){return P},get scr(){return scr}}}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await p.waitForTimeout(500);
    await cl(p);return p};
  const cl=p=>p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));
  const waitNext=async(p,what)=>{try{await p.waitForSelector('#jrDlg.on .nx-g',{timeout:9000})}catch(e){fail(what+': Bitti sonrası iki kart çıkmadı')}};
  const wallHas=(p,k)=>p.evaluate(k=>__t.gnL().some(e=>e[k]),k);
  // 1) Oyun güneşi
  {const p=await start(5);await p.evaluate(()=>{__t.day().sec=60;__t.show('journey',{tab:1})});await p.waitForTimeout(400);
    let r=await p.evaluate(()=>{const e=document.getElementById('pSun');return {vis:!!(e&&e.offsetParent),txt:e&&e.textContent.trim(),ph:e&&e.dataset.ph,lab:e&&e.getAttribute('aria-label')}});
    if(!r.vis)fail('haritada oyun güneşi yok');if(r.txt)fail('güneşte yazı var: '+r.txt);if(r.ph!=='high')fail('başta güneş yüksekte değil: '+r.ph);
    if(await p.evaluate(()=>/\bdk\b/.test(document.querySelector('.scr.on').textContent)))fail('haritada dakika yazısı var');
    await p.evaluate(()=>{__t.day().sec=__t.P.limit*60-100});await p.waitForTimeout(5600);
    r=await p.evaluate(()=>({ph:document.getElementById('pSun').dataset.ph,w:document.getElementById('warn').innerText}));if(r.ph!=='set')fail('son 2 dakikada güneş batmıyor: '+r.ph);if(/\d/.test(r.w))fail('uyarıda rakam var: '+r.w);
    await p.evaluate(()=>{__t.show('settings');__t.renderParent()});await p.waitForTimeout(300);const hl=await p.evaluate(()=>(document.getElementById('hlMin')||{}).textContent||'');if(!/dk oynandı/.test(hl)||!/dk kaldı/.test(hl))fail('ebeveyn panelinde dakika yok: '+hl);
    await p.close()}
  // 2) Umi'nin önerileri
  {const p=await start(5);await p.evaluate(()=>__t.show('home',{tab:1}));await p.waitForTimeout(300);await cl(p);
    await p.fill('#picQ','zzqx');await p.waitForTimeout(300);if(!await p.isVisible('#picSug'))fail('boş aramada öneri yok');
    const ids=await p.$$eval('#sugG .sug-c',a=>a.map(x=>x.dataset.id));if(ids.length!==3)fail('3 öneri kartı yok: '+ids);
    const filled=await p.$$eval('#sugG .sug-c .r',a=>a.filter(r=>r.getAttribute('fill')&&r.getAttribute('fill')!=='#fff').length);if(filled<3)fail('öneriler renkli değil');
    if(await p.$('#sugBobo svg')===null)fail('Umi yok');
    await p.click('#sugG .sug-c');await p.waitForTimeout(400);if(await p.evaluate(()=>__t.scr)!=='color')fail('öneri kartı boyamayı açmadı');
    await p.evaluate(()=>__t.show('home',{tab:1}));await p.fill('#picQ','');await p.waitForTimeout(200);if(await p.isVisible('#picSug'))fail('normal listede öneri kutusu açık');
    await p.close()}
  // yaş filtresi bir kategoriyi boşaltınca da öneri çıkar (3 yaş)
  {const p=await start(3);const th=await p.evaluate(()=>{const T=__t.THEMES.find(t=>__t.PICS.some(x=>x.th===t.id)&&!__t.PICS.some(x=>x.th===t.id&&__t.ageOK(x)));return T?T.id:null});
    if(th){await p.evaluate(t=>{__t.P.theme=t;__t.show('home',{tab:1});__t.renderHome()},th);await p.waitForTimeout(300);const n=await p.$$eval('#grid .pic',a=>a.length),sg=await p.isVisible('#picSug');if(!n&&!sg)fail('boş kategoride ('+th+') çıkmaz sokak');
      if(!n&&sg&&await p.$$eval('#sugG .sug-c',a=>a.length)!==3)fail('boş kategoride 3 öneri yok')}
    await p.close()}
  // 3) Serbest Çiz araç çubuğu + Bitti
  {const p=await start(5);await p.evaluate(()=>__t.openDraw('free'));await p.waitForTimeout(500);await cl(p);
    const ids=await p.$$eval('#dwTools .pt',a=>a.map(x=>x.id));if(ids.join()!=='dwUndo,dwEraser,dwStampBtn,dwMirror,dwClear')fail('araç sırası: '+ids);
    const lab=await p.$$eval('#dwTools .pt b',a=>a.map(x=>x.textContent));if(!lab.includes('Silgi')||!lab.includes('Damga')||!lab.includes('Baştan'))fail('araç etiketleri: '+lab);
    if(await p.isVisible('#dwSave'))fail('serbest çizimde eski kaydet düğmesi görünüyor');
    await p.click('#dwDone');await p.waitForTimeout(200);if(await p.evaluate(()=>__t.gnL().length))fail('boş tuval duvara asıldı');
    const cb=await p.$eval('#dwC',e=>{const b=e.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]});await p.mouse.move(cb[0],cb[1]);await p.mouse.down();await p.mouse.move(cb[0]+70,cb[1]+50,{steps:6});await p.mouse.up();
    // kesintisiz döngü: çizim teraryumda canlanır, iki kart yerine tek "Masala götür" kartı (5–7 yaşta ikinci seçenek: teraryum)
    await p.click('#dwDone');try{await p.waitForSelector('#jrDlg.on .lv-card',{timeout:9000})}catch(e){fail('serbest çiz: canlandı kartı çıkmadı')}if(!await wallHas(p,'fd'))fail('çizim Sanat Duvarına asılmadı');
    const cards=await p.$$eval('#jrBox [data-lv]',a=>a.map(x=>x.dataset.lv));if(cards.join()!=='tale,terra')fail('serbest çiz kartları: '+cards);
    if(!(await p.evaluate(()=>{const g=__t.gnL().find(e=>e.fd);return !!(g&&g.ml)})))fail('çizim duvarda canlı eserle bağlı değil');
    await p.click('#jrBox #lvX');await p.click('#dwDone');await p.waitForTimeout(500);if(await p.evaluate(()=>__t.gnL().filter(e=>e.fd).length)!==1)fail('aynı çizim iki kez asıldı');
    await cl(p);await p.waitForTimeout(4500);await cl(p);
    // 3–4 yaşta Baştan basılı tutunca siler, araçlar büyük
    await p.close()}
  {const p=await start(3);await p.evaluate(()=>__t.openDraw('free'));await p.waitForTimeout(500);await cl(p);
    if(!await p.$('#dwTools.big'))fail('3 yaşta çizim araçları büyük değil');if(await p.isVisible('#dwTools .pt b'))fail('3 yaşta araç yazısı görünüyor');
    const cb=await p.$eval('#dwC',e=>{const b=e.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]});await p.mouse.move(cb[0],cb[1]);await p.mouse.down();await p.mouse.move(cb[0]+70,cb[1]+50,{steps:6});await p.mouse.up();
    const ink=()=>p.evaluate(()=>{const c=document.getElementById('dwC'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i])n++;return n});
    await p.click('#dwClear');await p.waitForTimeout(200);if(!(await ink()))fail('3 yaşta tek dokunuş çizimi sildi');
    const bx=await p.locator('#dwClear').boundingBox();await p.mouse.move(bx.x+bx.width/2,bx.y+bx.height/2);await p.mouse.down();await p.waitForTimeout(1200);await p.mouse.up();await p.waitForTimeout(100);if(await ink())fail('basılı tutunca silinmedi');
    await p.close()}
  // 4) Renk Karıştır Bitti + işaret parmağı
  {const p=await start(5);await p.evaluate(()=>__t.show('mix'));await p.waitForTimeout(300);await cl(p);
    if(await p.isVisible('#mixDone'))fail('karıştırmadan Bitti görünüyor');
    await p.click('#pots button[data-i="0"]');await p.click('#pots button[data-i="1"]');await p.click('#mixGo');await p.waitForTimeout(1200);
    if(!await p.isVisible('#mixDone'))fail('karışımdan sonra Bitti yok');await p.click('#mixDone');await waitNext(p,'renk karıştır');
    if(!await wallHas(p,'mx'))fail('karışım kartı duvara asılmadı');
    await p.click('#jrBox [data-nx="mix"]');await p.waitForTimeout(400);if(await p.isVisible('#jrDlg.on'))fail('kart kapanmadı');
    await p.waitForTimeout(4000);await cl(p);await p.click('#pots button[data-i="2"]');await p.click('#pots button[data-i="1"]');await p.click('#mixGo');await p.waitForTimeout(1200);await p.click('#mixDone');await waitNext(p,'renk karıştır 2');
    if(await p.evaluate(()=>__t.gnL().filter(e=>e.mx).length)!==1)fail('aynı oturumun karışım kartı güncellenmedi, çoğaldı');
    await cl(p);await p.waitForTimeout(4000);await cl(p);
    // 12 sn boşta işaret
    await p.click('#pots button[data-i="0"]');await p.click('#pots button[data-i="2"]');await p.waitForTimeout(12600);
    const pt=await p.evaluate(()=>{const e=document.querySelector('.idle-pt');return e?e.id:null});if(pt!=='mixGo')fail('boşta Umi Karıştır!ı göstermedi: '+pt);
    if(!await p.$('.idle-pt .gl-bobo'))fail('işaret eden Umi yok');
    await p.mouse.click(5,5);await p.waitForTimeout(100);if(await p.$('.idle-pt,.gl-bobo'))fail('dokununca işaret kaybolmadı');
    await p.close()}
  // 5) Çizgi çalışması: çizgiyi çiz → Bitti ✓ → kutlama + duvar + kartlar
  {const p=await start(5);await p.evaluate(()=>__t.openLines());await p.waitForTimeout(600);await cl(p);
    const ok=await p.textContent('#lnArena [data-t="ok"]');if(!/Bitti ✓/.test(ok))fail('çizgi düğmesi Bitti ✓ değil: '+ok);
    const pts=await p.evaluate(()=>{const l=document.querySelector('#lnPick .sel path')||document.querySelector('#lnPick path');const L=l.getTotalLength(),o=[];for(let i=0;i<=80;i++){const q=l.getPointAtLength(L*i/80);o.push([q.x,q.y])}
      const r=document.querySelector('#lnArena .trw').getBoundingClientRect();return o.map(([x,y])=>[r.left+x/300*r.width,r.top+y/300*r.height])});
    await p.mouse.move(...pts[0]);await p.mouse.down();for(const q of pts)await p.mouse.move(q[0],q[1],{steps:2});await p.mouse.up();await p.waitForTimeout(200);
    await p.click('#lnArena [data-t="ok"]');await waitNext(p,'çizgi');if(!await wallHas(p,'ln'))fail('çizgi sayfası duvara asılmadı');
    await p.close()}
  // 6) Masalını Yap
  {const p=await start(5);await p.evaluate(()=>__t.openMyStory());await p.waitForTimeout(300);await cl(p);for(let i=0;i<3;i++)await p.click(`#msBody [data-mp]:nth-child(${i+1})`);await p.click('#msGo');
    for(let i=0;i<4;i++){await p.click('#msNext');await p.waitForTimeout(150)}if(await p.textContent('#msSave')!=='Bitti ✓')fail('masal düğmesi Bitti ✓ değil');
    await p.click('#msSave');await waitNext(p,'masal');if(!await wallHas(p,'ms'))fail('masal Sanat Duvarına asılmadı');
    await cl(p);await p.evaluate(()=>__t.show('album',{tab:1}));await p.waitForTimeout(400);if(await p.isVisible('#albTop [data-at="art"]'))await p.click('#albTop [data-at="art"]');await p.waitForTimeout(300);
    const ic=await p.$$eval('#myArt [data-aw] i',a=>a.map(x=>x.textContent));if(!ic.includes('📖'))fail('duvarda masal simgesi yok: '+ic);
    await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.log('✗ yol:\n  '+errs.join('\n  '));process.exit(1)}console.log('✓ yol: oyun güneşi, Umi önerileri, ortak araçlar, Bitti döngüsü, işaret parmağı')})();
