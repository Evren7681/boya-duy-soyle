// Sprint 31 (U1 · 2 · 3 · A · B): kahramana çizilen hediye uyku ekranındaki kartın içinde (#stopFav.hd .sf-hd), Sanat Duvarı'nda şerit (#hdStrip),
// ertesi gün ana ekranda kahramanın teşekkürü (#hubTy31, bir kez), ebeveyn "Bu hafta"da kahramanın haftası (.pbh-yol).
// Kod düzeni: ebeveyn paneli ebeveyn-panel.js'te (masal-ekran.js'ten hemen sonra); app-ilk.json onun da güncel ölçümünü taşır; bekçi app.js'in adlarını denetler.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path'),crypto=require('crypto');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  {const R=path.join(__dirname,'..'),J=JSON.parse(fs.readFileSync(path.join(R,'app-ilk.json'),'utf8')),m=fs.readFileSync(path.join(R,'ebeveyn-panel.js'),'utf8'),a=fs.readFileSync(path.join(R,'app.js'),'utf8');
    if(!J.ek||!J.ek['ebeveyn-panel.js']||J.ek['ebeveyn-panel.js'].md5!==crypto.createHash('md5').update(m).digest('hex'))fail('app-ilk.json ebeveyn-panel.js için güncel değil: npm run js-ilk');
    if(/\nfunction renderParent\(/.test(a))fail('renderParent hâlâ app.js içinde');if(!/\nfunction renderParent\(/.test(m))fail('ebeveyn-panel.js renderParent taşımıyor');
    if(!/<script src="app.js"><\/script>\s*<script src="masal-ekran.js"><\/script>\s*<script src="ebeveyn-panel.js"><\/script>/.test(fs.readFileSync(path.join(R,'index.html'),'utf8')))fail('ebeveyn-panel.js masal-ekran.js\'ten hemen sonra yüklenmiyor');
    // Bekçi: app.js yüklenirken ebeveyn-panel.js henüz yok; app.js yalnız panel açılınca / sihirbaz kaydında / oyun sonunda çalışan bu 4 adı kullanabilir
    const IZIN=['renderParent','renderRem','remApply','togDone'];const ad=[...m.matchAll(/^(?:async\s+)?(?:function|const|let)\s+([A-Za-z_$][\w$]*)/gm)].map(x=>x[1]);
    const yasak=ad.filter(n=>!IZIN.includes(n)&&new RegExp('(^|[^\\w$.])'+n.replace(/\$/g,'\\$')+'(?![\\w$])(?!\\s*:)').test(a));if(yasak.length)fail('app.js ebeveyn-panel.js adlarını kullanıyor (açılışta tanımsız olabilir): '+yasak.join(', '))}
  const U=await srv.start();const b=await chromium.launch();
  const boy=(p,s)=>E(p,q=>{const r=document.querySelector(q).getBoundingClientRect();return Math.min(r.width,r.height)},s);
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,async()=>{await BDS_GEC.ready;const P=BDS_APP.P,d=__t.dk();P.at27={fav:{id:'fox',d},sec:[{id:'fox',d}]};__t.save()});
  // hediye yokken hiçbiri yok
  await E(p,()=>__t.show('gallery'));await W(p,400);if(await p.$('#hdStrip'))fail('hediye yokken Sanat Duvarı şeridi çıktı');
  await E(p,()=>__t.show('hub'));await W(p,1200);if(await p.$('#hubTy31'))fail('hediye yokken teşekkür kartı çıktı');
  // gerçek akışla hediye çiz ve kaydet
  await E(p,()=>openDraw('free'));await p.waitForSelector('#dwGift',{timeout:6000}).catch(()=>fail('hediye kartı yok'));if(await p.$('#dwGift'))await p.click('#dwGift');
  await p.waitForFunction(()=>BDS_AT29.gift(),null,{timeout:5000}).catch(()=>fail('hediye çizimi başlamadı'));await E(p,()=>saveDrawing(true));await W(p,600);
  const x=await E(p,()=>{const z=gnL().find(q=>q.hd);return z?{t:z.t,hd:z.hd,hg:z.hg,d:z.d}:null});if(!x||x.hd!=='fox'||!Array.isArray(x.hg))fail('hediye kaydı eksik: '+JSON.stringify(x));
  // U1 uyku ekranı
  await E(p,()=>__t.show('stop'));await p.waitForSelector('#stopFav.hd .sf-hd img[src]',{timeout:6000}).catch(()=>fail('uyku kartında bugünkü hediye yok'));
  if(await p.$('#stopFav.hd')){if(await boy(p,'#stopFav')<96)fail('uyku kartı küçük');await open.clr(p);await p.click('#stopFav');await W(p,3600);if(!/fox loves your/.test(await open.said(p)))fail('uykuda Umi hediyeyi söylemedi: '+await open.said(p))}
  // 3 Sanat Duvarı şeridi
  await E(p,()=>__t.show('gallery'));await p.waitForSelector('#hdStrip .hd-it img[src]',{timeout:6000}).catch(()=>fail('Sanat Duvarı\'nda hediye şeridi yok'));
  if(await p.$('#hdStrip .hd-it')){if(await boy(p,'#hdStrip .hd-it')<96)fail('hediye düğmesi küçük');await open.clr(p);await p.click('#hdStrip .hd-it');await W(p,600);
    if(!(await p.$('#hdStrip .hd-it.big')))fail('hediye büyümedi');if(!/Your .+ for the fox/.test(await open.said(p)))fail('şeritte Umi söylemedi')}
  // A ertesi gün teşekkür: hediyeyi düne al
  await E(p,()=>{const g=gnL();g.forEach(z=>{if(z.hd)z.d=dkOff(1)});gnS(g);__t.show('hub')});await p.waitForSelector('#hubTy31 img[src]',{timeout:6000}).catch(()=>fail('ana ekranda teşekkür kartı yok'));
  if(await p.$('#hubTy31')){if(await boy(p,'#hubTy31')<96)fail('teşekkür kartı küçük');if(!/Thank you for my/.test(await p.textContent('#hubTy31')))fail('teşekkür metni yok');
    await open.clr(p);await p.click('#hubTy31');await W(p,700);if(!/Thank you for my .+ I love it/.test(await open.said(p)))fail('teşekkürde Umi söylemedi');
    await E(p,()=>{__t.show('home');__t.show('hub')});await W(p,1300);if(await p.$('#hubTy31'))fail('teşekkür kartı ikinci kez çıktı')}
  // B ebeveyn kahramanın haftası (masal seçimi bugün + hediye dün)
  await E(p,()=>{localStorage.setItem('bds_pkat',JSON.stringify({pGun:1}));__t.show('parent')});await p.waitForSelector('#pBuHafta .pbh-yol',{timeout:8000}).catch(()=>fail('ebeveyn yolculuk satırı yok'));
  if(await p.$('#pBuHafta .pbh-yol')){const t=await p.textContent('#pBuHafta .pbh-yol');if(!/→/.test(t)||!/masalda tilki seçildi/.test(t)||!/tilki için .+ çizildi/.test(t))fail('yolculuk metni: '+t)}
  // panel taşındıktan sonra da çizilir (ebeveyn-panel.js)
  if(!(await p.$('#pHl')))fail('ebeveyn özeti (#pHl) çizilmedi');
  await p.close();await b.close();srv.stop();if(errs.length){console.log('HATA atolye31:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye31: tamam')})().catch(e=>{console.error(e);process.exit(1)});
