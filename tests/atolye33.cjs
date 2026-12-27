// Sprint 33 (K1 · 2 · 3 · A · B): kardeşlerin kahramanları. İki profil (Can 6 yaş, Ela 6 yaş): defterde kardeşin kartı (.kd-sib),
// Serbest çizde kardeşin kahramanına hediye (#dwGiftSib → localStorage bds_sibgift), kardeşin ana ekranında teşekkür (#hubTy33, bir kez),
// ana ekranda en çok 2 kahraman kartı (iki teşekkür kartı varken #hubOda süssüz), ebeveyn "Bu hafta"da ailenin kahramanları (.pbh-aile).
// Kod düzeni: eski 10 oyunun gövdesi de oyun-turu.js'te; GAMES tablosu sarmalayıcıyla.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const ESKI=['balloon','star','find','memory','shapes','letter','trace','spell','read','speak'];
  {const R=path.join(__dirname,'..'),a=fs.readFileSync(path.join(R,'app.js'),'utf8'),m=fs.readFileSync(path.join(R,'oyun-turu.js'),'utf8');
    for(const g of ESKI){if(new RegExp('\\nfunction '+g+'Game\\(').test(a))fail(g+'Game hâlâ app.js içinde');if(!new RegExp('\\nfunction '+g+'Game\\(').test(m))fail('oyun-turu.js '+g+'Game taşımıyor');
      if(!new RegExp(':\\(\\.\\.\\.a\\)=>'+g+'Game\\(\\.\\.\\.a\\)').test(a))fail('GAMES sarmalayıcısı yok: '+g)}}
  const U=await srv.start();const b=await chromium.launch();
  const boy=(p,s)=>E(p,q=>{const r=document.querySelector(q).getBoundingClientRect();return Math.min(r.width,r.height)},s);
  const p=await open({b,U,errs,age:6,noHide:true});
  // eski oyunlar açılıyor
  for(const k of ['balloons','memory','spell']){const r=await E(p,k=>{try{__t.show('games');startRun(k);return 'ok'}catch(e){return String(e)}},k);await W(p,500);if(r!=='ok')fail(k+' oyunu açılmadı: '+r)}
  // iki profil kur: şimdiki = Can (tilki), p2 = Ela (aslan)
  await E(p,async()=>{await BDS_GEC.ready;const d=__t.dk();profiles[0].name='Can';profiles.push({id:'p2',name:'Ela',age:6,av:'cat'});S.set('profiles',profiles);
    S.set('p_p2',{at27:{fav:{id:'lion',d},sec:[{id:'lion',d},{id:'lion',d}]}});const P=BDS_APP.P;P.at27={fav:{id:'fox',d},sec:[{id:'fox',d}]};__t.save()});
  // K1 defter
  await E(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForSelector('#kdDefter .kd-sib[data-kdsib="p2"]',{timeout:8000}).catch(()=>fail('defterde kardeşin kahramanı yok'));
  if(await p.$('.kd-sib')){if(await boy(p,'.kd-sib')<96)fail('kardeş kartı küçük');if(!/Ela/.test(await p.textContent('.kd-sib')))fail('kardeşin adı yok');
    await open.clr(p);await p.click('.kd-sib');await W(p,700);if(!/Ela's hero is the lion/.test(await open.said(p)))fail('kardeş kartında Umi söylemedi')}
  // A kardeşe hediye
  await E(p,()=>openDraw('free'));await p.waitForSelector('#dwGiftSib',{timeout:6000}).catch(()=>fail('Serbest çizde kardeşe hediye kartı yok'));
  if(await p.$('#dwGiftSib')){if(await boy(p,'#dwGiftSib')<96)fail('kardeş hediye kartı küçük');if(!/for Ela's lion/.test(await p.textContent('#dwGiftSib')))fail('kardeş hediye metni');
    await p.click('#dwGiftSib');await p.waitForFunction(()=>BDS_AT33.gift(),null,{timeout:5000}).catch(()=>fail('kardeş hediyesi başlamadı'));if(await p.$('#dwGift'))fail('kendi hediye kartı da açık kaldı');
    await E(p,()=>saveDrawing(true));await p.waitForFunction(()=>{try{const L=JSON.parse(localStorage.getItem('bds_sibgift')||'{}').p2||[];return L.length&&L[0].th}catch(e){return false}},null,{timeout:6000}).catch(()=>fail('kardeşin hediyesi kaydedilmedi'));
    const g=await E(p,()=>Object.assign(JSON.parse(localStorage.getItem('bds_sibgift')).p2[0],{ben:profiles[0].id}));if(g.from!==g.ben||g.nm!=='Can'||g.id!=='lion')fail('hediye kaydı: '+JSON.stringify(Object.assign({},g,{th:!!g.th})))}
  // Ela'ya geç: kendi teşekkür kartı da olsun (dün aslana çizdiği hediye) → iki teşekkür kartı
  await E(p,()=>{__t.save();load('p2');const g=gnL();g.unshift({d:dkOff(1),t:Date.now()-86400000,hd:'lion',hg:['a hat','şapka'],img:'data:image/gif;base64,R0lGODlhAQABAAAAACw='});gnS(g);__t.save();__t.show('hub')});
  await p.waitForSelector('#hubTy33',{timeout:8000}).catch(()=>fail('kardeşin ana ekranında hediye kartı yok'));await W(p,1300);
  if(await p.$('#hubTy33')){if(await boy(p,'#hubTy33')<96)fail('teşekkür kartı küçük');if(!/A gift from Can/.test(await p.textContent('#hubTy33')))fail('hediye kartı metni: '+await p.textContent('#hubTy33'));
    // 3: iki teşekkür kartı varken oda kartı süssüz
    if(await p.$('#hubTy31')){if(await p.$('#hubOda.fav'))fail('iki teşekkür kartı varken oda kartı da kahramanlı (3 kart)')}else fail('Ela\'nın kendi teşekkür kartı çıkmadı (sınama kurulumu)');
    await open.clr(p);await p.click('#hubTy33');await W(p,700);if(!/Can made .+ for your lion/.test(await open.said(p)))fail('hediyede Umi söylemedi');
    await E(p,()=>{__t.show('home');__t.show('hub')});await W(p,1400);if(await p.$('#hubTy33'))fail('kardeş hediye kartı ikinci kez çıktı')}
  // B ebeveyn
  await E(p,()=>{localStorage.setItem('bds_pkat',JSON.stringify({pGun:1}));__t.show('parent')});await p.waitForSelector('#pBuHafta .pbh-aile',{timeout:8000}).catch(()=>fail('ebeveyn ailenin kahramanları satırı yok'));
  if(await p.$('.pbh-aile')){const t=await p.textContent('.pbh-aile');if(!/Ela/.test(t)||!/Can/.test(t)||!/aslan/.test(t)||!/tilki/.test(t))fail('aile satırı: '+t)}
  await p.close();
  // 3–4 yaş: kardeşe hediye kartı yok
  {const q=await open({b,U,errs,age:4,noHide:true});await E(q,async()=>{await BDS_GEC.ready;const d=__t.dk();profiles.push({id:'p2',name:'Ela',age:6,av:'cat'});S.set('profiles',profiles);S.set('p_p2',{at27:{fav:{id:'lion',d},sec:[{id:'lion',d}]}})});
    await E(q,()=>openDraw('free'));await W(q,600);if(await q.$('#dwGiftSib'))fail('3–4 yaşta kardeşe hediye kartı çıktı');
    await E(q,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await W(q,900);if(await q.$('#kdDefter'))fail('3–4 yaşta kendi kahramanı yokken defter çıktı');await q.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye33:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye33: tamam')})().catch(e=>{console.error(e);process.exit(1)});
