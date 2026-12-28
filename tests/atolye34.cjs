// Sprint 34 (M1 · 2 · 3 · A · B): aile masalı (iki kardeşin kahramanı; Masallar #alMasal, ana ekran #hubAile, sahne rozeti #alSira "Can's turn!"),
// masal bitince iki çocuğa "Birlikte okuduk" (#hzBirlikte), Ayarlar'da kahraman kartları anahtarı (#sKh → html.kh-off), ebeveyn 'aile' boyama sayfası.
// Kod düzeni: kahraman modüllerinin ortak yardımcıları kahraman-ortak.js'te (BDS_KH); kopyaları geri gelmesin.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  {const R=path.join(__dirname,'..'),g=fs.readFileSync(path.join(R,'gec.js'),'utf8');if(!/'kahraman-ortak\.js','atolye27\.js'/.test(g))fail('kahraman-ortak.js atolye27\'den önce yüklenmiyor');
    for(const f of ['atolye27','atolye29','atolye31','atolye32','atolye33','atolye34','atolye35','atolye36']){const s=fs.readFileSync(path.join(R,f+'.js'),'utf8');
      if(/const tcap=s=>|function svgRenkli\(|const HEDIYE=|const hafta=\(\)=>new Set|const boya=\((el|root),p|const stil=f=>/.test(s))fail(f+'.js ortak yardımcının kopyasını taşıyor (kahraman-ortak.js kullan)')}}
  const U=await srv.start();const b=await chromium.launch();
  const boy=(p,s)=>E(p,q=>{const r=document.querySelector(q).getBoundingClientRect();return Math.min(r.width,r.height)},s);
  const p=await open({b,U,errs,age:6,noHide:true});
  await E(p,async()=>{await BDS_GEC.ready;const d=__t.dk();profiles[0].name='Can';profiles.push({id:'p2',name:'Ela',age:6,av:'cat'});S.set('profiles',profiles);
    S.set('p_p2',{at27:{fav:{id:'lion',d},sec:[{id:'lion',d}]}});const P=BDS_APP.P;P.at27={fav:{id:'fox',d},sec:[{id:'fox',d}]};__t.save()});
  // Masallar kartı
  await E(p,()=>__t.show('tales'));await p.waitForSelector('#alMasal',{timeout:8000}).catch(()=>fail('Masallar ekranında aile masalı yok'));
  if(await p.$('#alMasal')){const z0=await boy(p,'#alMasal'),tr=await E(p,()=>getComputedStyle(document.getElementById('tales')).transform);if(z0<96)fail('aile masalı kartı küçük '+z0+' (ekran dönüşümü: '+tr+')');const t=await p.textContent('#alMasal');if(!/The Fox and the Lion/.test(t)||!/Can ve Ela/.test(t))fail('kart metni: '+t);
    await open.clr(p);await p.click('#alMasal');await W(p,1200);if((await E(p,()=>__t.scr))!=='tale')fail('aile masalı açılmadı');if(!/A story for Can and Ela/.test(await open.said(p)))fail('kartta Umi söylemedi');
    if(await E(p,()=>tl.t.scenes.length)!==4)fail('aile masalı 4 sahne değil');
    await E(p,i=>{stopSpeech();tl.i=0;tl.mode='listen';document.getElementById('tlCover').hidden=true;taleScene()});await p.waitForSelector('#alSira',{timeout:4000}).catch(()=>fail('sahnede sıra rozeti yok'));
    if(await p.$('#alSira')&&!/Can's turn/.test(await p.textContent('#alSira')))fail('1. sahne rozeti: '+await p.textContent('#alSira'));
    await E(p,()=>{stopSpeech();tl.i=1;taleScene()});await W(p,300);if(await p.$('#alSira')&&!/Ela's turn/.test(await p.textContent('#alSira')))fail('2. sahne rozeti: '+await p.textContent('#alSira'));
    // A bitiş
    await open.clr(p);await E(p,()=>{stopSpeech();finishTale()});await W(p,2300);
    const L=await E(p,()=>JSON.parse(localStorage.getItem('bds_birlikte')||'{}'));const me=await E(p,()=>pid);if(!(L[me]&&L[me].length&&L.p2&&L.p2.length))fail('birlikte okuduk iki çocuğa da yazılmadı: '+JSON.stringify(L));
    if(!/read it together/.test(await open.said(p)))fail('bitişte Umi söylemedi');await E(p,()=>document.querySelectorAll('#cele,#win').forEach(x=>x.classList.remove('on')))}
  await E(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForSelector('#hzBirlikte',{timeout:8000}).catch(()=>fail('Hazinem\'de Birlikte okuduk yok'));
  if(await p.$('#hzBirlikte')&&!/We read together/.test(await p.textContent('#hzBirlikte')))fail('çıkartma metni');
  // ana ekran kartı (masal sonu pencereleri çocuk gibi kapatılır)
  await W(p,1500);await E(p,()=>document.querySelectorAll('#cele,#win').forEach(x=>x.classList.remove('on')));
  await E(p,()=>__t.show('hub'));await p.waitForSelector('#hubAile',{timeout:8000}).catch(()=>fail('ana ekranda aile masalı kartı yok'));if(await p.$('#hubAile')&&await boy(p,'#hubAile')<96)fail('ana ekran kartı küçük');
  // 3 anahtar
  await E(p,()=>__t.show('settings'));await W(p,300);if(await p.$('#sgNav [data-sg="look"]'))await p.click('#sgNav [data-sg="look"]');/* Görünüm bölümünü aç (ebeveyn de böyle açar) */await p.waitForSelector('#sKh [data-kh="off"]',{state:'visible',timeout:6000}).catch(()=>fail('Ayarlar\'da kahraman kartları anahtarı yok'));
  if(await p.$('#sKh [data-kh="off"]')){await p.click('#sKh [data-kh="off"]');await W(p,200);if(!(await E(p,()=>__t.P.khOff&&document.documentElement.classList.contains('kh-off'))))fail('anahtar kapanmadı');
    await E(p,()=>__t.show('hub'));await W(p,1400);if(await p.$('#hubAile'))fail('kartlar kapalıyken aile kartı çıktı');if(await p.$('#hubOda.fav'))fail('kartlar kapalıyken oda kartı kahramanlı');
    await E(p,()=>openDraw('free'));await W(p,600);if(await E(p,()=>{const e=document.getElementById('dwGift');return e&&getComputedStyle(e).display!=='none'}))fail('kartlar kapalıyken hediye kartı görünüyor');
    await E(p,()=>__t.show('tales'));await W(p,400);if(!(await p.$('#alMasal')))fail('kartlar kapalıyken Masallar\'daki aile masalı da kayboldu (masal kalmalı)');
    await E(p,()=>__t.show('settings'));await W(p,300);if(await p.$('#sgNav [data-sg="look"]'))await p.click('#sgNav [data-sg="look"]');await p.click('#sKh [data-kh="on"]');await W(p,200);if(await E(p,()=>document.documentElement.classList.contains('kh-off')))fail('anahtar açılmadı')}
  // B ebeveyn sayfası
  await E(p,()=>{localStorage.setItem('bds_pkat',JSON.stringify({pKamp:1}));__t.show('parent')});await p.waitForSelector('[data-pkt="aile"]',{timeout:8000}).catch(()=>fail('Aile masalı sekmesi yok'));
  if(await p.$('[data-pkt="aile"]')){await p.click('[data-pkt="aile"]');await W(p,500);const h=await E(p,()=>document.querySelector('#pKamp .pk-kart').innerHTML);if(!/The fox and the lion/.test(h)||!/>Can</.test(h)||!/>Ela</.test(h))fail('aile sayfası metni');
    const png=await E(p,async()=>{try{return (await svgPng(document.querySelector('#pKamp .pk-kart svg').outerHTML,1200,900)).size}catch(e){return 0}});if(!(png>2000))fail('aile sayfası resme çevrilemedi')}
  // kardeşin Hazinem'i
  await E(p,()=>{__t.save();load('p2');__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForSelector('#hzBirlikte',{timeout:8000}).catch(()=>fail('kardeşin Hazinem\'inde Birlikte okuduk yok'));
  await p.close();
  // kardeş yokken hiçbiri yok
  {const q=await open({b,U,errs,age:6,noHide:true});await E(q,async()=>{await BDS_GEC.ready;const d=__t.dk();BDS_APP.P.at27={fav:{id:'fox',d},sec:[{id:'fox',d}]};__t.save();__t.show('tales')});await W(q,600);
    if(await q.$('#alMasal'))fail('kardeş yokken aile masalı çıktı');if(await E(q,()=>TALES.some(t=>t.aile)))fail('kardeş yokken masal listesine aile masalı eklendi');await q.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye34:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye34: tamam')})().catch(e=>{console.error(e);process.exit(1)});
