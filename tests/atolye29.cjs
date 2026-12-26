// Sprint 29 (U1 · 2 · 3 · A · B): sevilen kahraman (masal sonu seçimi) uyku ekranında (#stopFav), boyama ekranında (#favBoya → o resim açılır),
// Kelime Rafım'da kalp (.kr-fav), ebeveyn "Haftanın kartları"nda yazdırılabilir boyama sayfası (data-pkt="fav"). Seçim yoksa hiçbiri görünmez.
// Kod düzeni: 22 oda oyunu kesif-oyun.js'te (MINI), kitler.js'te oyun tablosu kalmadı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const U=await srv.start();const b=await chromium.launch();
  const boy=(p,s)=>E(p,q=>{const r=document.querySelector(q).getBoundingClientRect();return Math.min(r.width,r.height)},s);
  const fav=p=>E(p,async()=>{await BDS_GEC.ready;const P=BDS_APP.P,d=__t.dk();P.at27={fav:{id:'fox',d},sec:[{id:'fox',d},{id:'fox',d},{id:'lion',d}]};heard('fox','tilki','masal');__t.save()});
  // kod düzeni
  {const p=await open({b,U,errs,age:6,noHide:true});await E(p,()=>BDS_GEC.ready);
    const [k,o]=await E(p,async()=>[await (await fetch('kitler.js')).text(),await (await fetch('kesif-oyun.js')).text()]);
    if(/baslik:["'`]Oyna/.test(k))fail('kitler.js içinde hâlâ oda oyunu tablosu var');const n=(o.match(/\b\d{2,3}:\{baslik:["'`]Oyna/g)||[]).length;/* yayın paketinde tırnaklar " olur */if(n<22)fail('kesif-oyun.js oyun sayısı '+n);
    if(!(await E(p,()=>typeof window.BDS_KESIF_OYUN==='function')))fail('BDS_KESIF_OYUN yok');
    // seçim yokken hiçbiri yok
    await E(p,()=>__t.show('home'));await W(p,400);if(await p.$('#favBoya'))fail('seçim yokken boyama kartı çıktı');
    await E(p,()=>__t.show('stop'));await W(p,500);if(await p.$('#stopFav'))fail('seçim yokken uyku kartı çıktı');await p.close()}
  for(const age of [6,4]){const p=await open({b,U,errs,age,noHide:true});await fav(p);
    // A boyama ekranı
    await E(p,()=>__t.show('home'));await p.waitForSelector('#favBoya',{timeout:6000}).catch(()=>fail(age+' yaş: boyama ekranında favori kartı yok'));
    if(await p.$('#favBoya')){if(await boy(p,'#favBoya')<96)fail(age+' yaş: favori kartı küçük');await p.click('#favBoya');await W(p,800);
      if((await E(p,()=>__t.scr))!=='color')fail(age+' yaş: favori kartı boyamayı açmadı');else if(!/fox/.test(await p.textContent('#cTitle')))fail(age+' yaş: yanlış resim açıldı')}
    // U1 uyku ekranı
    await E(p,()=>__t.show('stop'));await p.waitForSelector('#stopFav',{timeout:6000}).catch(()=>fail(age+' yaş: uyku ekranında sevilen kahraman yok'));
    if(await p.$('#stopFav')){if(await boy(p,'#stopFav')<96)fail(age+' yaş: uyku kartı küçük');if(!(await p.isVisible('#stopFav')))fail(age+' yaş: uyku kartı gizli');
      await open.clr(p);await p.click('#stopFav');await W(p,300);if(!/Good night, fox/.test(await open.said(p)))fail(age+' yaş: uyku kartında Umi söylemedi')}
    await p.close()}
  // 3 Kelime Rafım + B ebeveyn kartı
  {const p=await open({b,U,errs,age:6,noHide:true});await fav(p);
    await E(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForSelector('#hzRaf',{timeout:8000}).catch(()=>{});if(await p.$('#hzRaf'))await p.click('#hzRaf');await W(p,500);
    const h=await E(p,()=>[...document.querySelectorAll('#krG .kr-c .kr-fav')].map(i=>i.closest('.kr-c').dataset.kr));if(h.join()!=='fox')fail('Kelime Rafım kalbi yanlış: '+h.join());
    await E(p,()=>{localStorage.setItem('bds_pkat',JSON.stringify({pGun:1,pKamp:1,pHafta:1,pMail:1,pRo:1,pAy:1}));__t.show('parent')});
    await p.waitForSelector('#pKamp .pk-kart svg',{timeout:10000}).catch(()=>fail('ebeveyn favori kartı çizilmedi'));
    if(await p.$('[data-pkt="fav"]'))await p.click('[data-pkt="fav"]');await W(p,300);
    const t=await p.textContent('#pKamp');if(!/tilki/.test(t)||!/Favori|yazdırıp/.test(t))fail('ebeveyn favori metni yok: '+t.slice(0,160));
    if(!(await E(p,()=>/>fox</.test(document.querySelector('#pKamp .pk-kart').innerHTML))))fail('boyama sayfasında İngilizce ad yok');
    const png=await E(p,async()=>{const s=document.querySelector('#pKamp .pk-kart svg').outerHTML;try{const bl=await svgPng(s,1200,900);return bl.size}catch(e){return 0}});if(!(png>2000))fail('boyama sayfası resme çevrilemedi');
    await p.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye29:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye29: tamam')})().catch(e=>{console.error(e);process.exit(1)});
