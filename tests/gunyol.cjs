// Saf harita gezinmesi (alt menü yok, her çocuk ekranında sol üstte 🗺️ Harita) + Bugünün Yolculuğu (3 adım, sakin, kutlama bir kez).
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);
  const start=async(AGE,vp={width:390,height:844})=>{const p=await b.newPage({viewport:vp});p.on('pageerror',e=>fail('JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,openDraw,saveDrawing,dw,winShow,dayDo,renderJourney,get P(){return P}}}');r.fulfill({response:res,body:t})});
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss){const sp=ss.speak.bind(ss);ss.speak=u=>{window.__said.push(u.text);try{sp(u)}catch(e){}}}});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${AGE}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${AGE}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await p.waitForTimeout(500);return p};
  const on=p=>p.evaluate(()=>document.querySelector('.scr.on').id);
  // 1) alt menü yok, harita düğmesi
  {const p=await start('5');
    if(await p.evaluate(()=>!!document.querySelector('#nav,.nav,[data-tab]')))fail('alt menü kodu/elemanı hâlâ sayfada');
    if(await on(p)!=='journey')fail('açılış ekranı harita değil');
    for(const id of ['home','atelier','mtrace','tales','values','listen','album','games','draw']){
      await p.evaluate(i=>i==='draw'?__t.openDraw('free'):__t.show(i,{tab:1}),id);await p.waitForTimeout(250);
      const m=await p.evaluate(i=>{const b=document.querySelector('#'+i+' .mapb');if(!b||!b.offsetParent)return null;const r=b.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}},id);
      if(!m){fail(id+': Harita düğmesi yok');continue}
      if(m.x>60||m.y>120)fail(id+': Harita düğmesi sol üstte değil '+JSON.stringify(m));if(m.w<55.5||m.h<55.5)fail(id+': Harita düğmesi küçük '+JSON.stringify(m));
      await p.click(`#${id} .mapb`);await p.waitForTimeout(250);if(await on(p)!=='hub')fail(id+': ev düğmesi ana ekrana dönmedi (.75: tek ev = ana ekran)')}
    await p.evaluate(()=>__t.show('journey'));await p.waitForTimeout(250);  // .75: ev düğmesi ana ekrana gider; aile penceresi haritada
    // aile kartları yalnız 👨‍👩‍👧 penceresinde
    if(await p.evaluate(()=>!!document.querySelector('#toTalk,#toVoice,#toHunt,#toDuel,#toGuess,#home .fam')))fail('aile kartları ana ekranda duruyor');
    await p.click('#jrFamily');await p.waitForTimeout(200);const fg=await p.$$eval('#jrBox [data-fg]',x=>x.map(b=>b.dataset.fg));
    if(fg.join()!=='talk,voice,hunt,duel,guess,tell')fail('Aileyle Oyna penceresinde 5 oyun yok: '+fg);
    await p.click('#jrBox [data-fg="hunt"]');await p.waitForTimeout(300);if(await on(p)!=='hunt')fail('Ev avı pencereden açılmadı');
    // geri tuşu ana ekranda haritaya döner
    await p.evaluate(()=>__t.show('journey',{tab:1}));await p.evaluate(()=>__t.show('tales',{tab:1}));await p.evaluate(()=>history.back());await p.waitForTimeout(300);if(await on(p)!=='journey')fail('geri tuşu haritaya dönmedi: '+await on(p));
    // 2) Bugünün Yolculuğu
    await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(200);
    if(await p.$$eval('#dayQ [data-dq]',x=>x.length)!==3)fail('günün yolculuğunda 3 adım yok');
    const txt=await p.textContent('#dayQ');if(/seri|streak|kald|dakika|saniye|\d+\s*\/\s*\d+|ceza/i.test(txt))fail('şeritte sayaç/seri metni var: '+txt);
    if(await p.isVisible('#jrStreak'))fail('haritada seri göstergesi görünüyor');
    const plan=await p.evaluate(()=>__t.P.dayq);
    /* Sprint 44: Harita açılınca sayfa "Bugün" durağına yumuşakça kayar (seruven bunu ister); yükte kayma uzunsa zorla tıklama kayan sayfada boşa düşüyordu: önce kayma dursun (denetim aynı) */await p.waitForFunction(()=>new Promise(r=>{const y=scrollY;setTimeout(()=>r(scrollY===y),250)}),null,{timeout:6000}).catch(()=>{});await p.evaluate(()=>document.querySelector('#dayQ [data-dq="0"]').scrollIntoView({block:'center'}));await p.waitForTimeout(100);await p.click('#dayQ [data-dq="0"]',{force:true});let o0=await on(p);for(let t=0;t<25&&o0==='journey';t++){await p.waitForTimeout(200);o0=await on(p)}// yük altında geçiş 400 ms'yi aşabiliyor; denetim aynı
    if(!({color:'color',mtrace:'mtrace',draw:'draw'})[plan.s[0].o]||o0!==plan.s[0].o){/* Sprint 44: düşerse nedeni de yazılsın (denetim aynı) */const tan=await p.evaluate(()=>{const b=document.querySelector('#dayQ [data-dq="0"]');if(!b)return 'adım yok';const r=b.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return 'noktadaki: '+(h?(h.id||h.className||h.tagName):'yok')+(b.contains(h)?' (adımın kendisi)':'')+' · bekleyen modül: '+((window.BDS_GEC&&BDS_GEC.bekleyen)||'?')});fail('1. adım doğru etkinliği açmadı: '+plan.s[0].o+' → '+o0+' ['+tan+']')}
    // gerçek kancalar: serbest çizim kaydı (çiz/boya) ve oyun kazanma
    await p.evaluate(()=>__t.openDraw('free'));const bx=await p.locator('#dwC').boundingBox();await p.mouse.move(bx.x+40,bx.y+80);await p.mouse.down();await p.mouse.move(bx.x+200,bx.y+140,{steps:8});await p.mouse.up();
    await p.evaluate(()=>__t.saveDrawing(true));
    await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(200);
    if((await p.$$eval('#dayQ .dq-s.done',x=>x.length))!==1)fail('çizim kaydı 1. adımı doldurmadı');
    if(!await p.evaluate(()=>document.querySelector('#dayQ [data-dq="1"]').classList.contains('next')))fail('sıradaki adım işaretlenmedi');
    await p.evaluate(()=>{__t.winShow();document.getElementById('win').classList.remove('on')});
    await p.evaluate(()=>window.__said=[]);await p.evaluate(()=>{__t.dayDo('story');__t.show('journey',{tab:1})});await p.waitForTimeout(500);
    if((await p.$$eval('#dayQ .dq-s.done',x=>x.length))!==3)fail('3 adım dolmadı');
    if(!await p.evaluate(()=>document.getElementById('dayQ').classList.contains('cele')))fail('3 adım bitince Umi kutlamadı');
    if(!(await p.evaluate(()=>window.__said.some(s=>/all three|tamamladın/.test(s)))))fail('kutlama sesi yok');
    await p.waitForTimeout(3300);await p.evaluate(()=>__t.show('tales',{tab:1}));await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(300);
    if(await p.evaluate(()=>document.getElementById('dayQ').classList.contains('cele')))fail('kutlama ikinci kez yapıldı');
    // ertesi gün: sessizce yenilenir
    await p.evaluate(()=>{__t.P.dayq.d='2000-01-01';__t.renderJourney()});
    if((await p.$$eval('#dayQ .dq-s.done',x=>x.length))!==0)fail('yeni günde şerit yenilenmedi');
    if(await p.evaluate(()=>document.getElementById('dayQ').classList.contains('cele')))fail('yeni günde yanlış kutlama');
    await p.close()}
  // 3 yaş: yazısız
  {const p=await start('3');
    if(await p.isVisible('#dayQ .dq-h'))fail('3 yaşta şerit başlığı yazılı');
    const sz=await p.evaluate(()=>{const r=document.querySelector('#dayQ [data-dq]').getBoundingClientRect();return Math.min(r.width,r.height)});if(sz<64)fail('3 yaşta adım düğmeleri küçük: '+sz);
    await p.evaluate(()=>__t.show('tales',{tab:1}));if(await p.isVisible('#tales .mapb b'))fail('3 yaşta Harita yazısı görünüyor');
    await p.evaluate(()=>window.__said=[]);await p.click('#tales .mapb');await p.waitForTimeout(200);if(!(await p.evaluate(()=>window.__said.some(s=>/Home|Ana ekran/.test(s)))))fail('3 yaşta ev düğmesi sesli söylenmedi');
    await p.close()}
  // tablet: menü yok, sol boşluk yok
  {const p=await start('5',{width:1180,height:820});if(await p.evaluate(()=>getComputedStyle(document.body).paddingLeft)!=='0px')fail('tablette sol menü boşluğu var');await p.close()}
  await b.close();await srv.stop();
  if(errs.length){console.error('HATA:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: alt menü yok, her çocuk ekranında sol üstte büyük Harita düğmesi, aile oyunları yalnız 👨‍👩‍👧 penceresinde; Bugünün Yolculuğu 3 adım, sayaçsız, bitince bir kez kutlama, ertesi gün sessiz yenileme, 3 yaşta yazısız.')})();
