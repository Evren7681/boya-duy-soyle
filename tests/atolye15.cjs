// Sprint 15 (atolye15.js; seçim F1 · B1 · A · B): Doğa Fotoğrafçısı (kare dışında çekince "bekle", kare içinde albüme; hareket azaltılmışsa adım adım),
// Sprint 26: ebeveyn Özet kartları katlanır; ebeveyn bu bölümleri daha önce açmış gibi (localStorage bds_pkat) panel açılır. Kontroller aynı.
// Mektup Yaz (resim + dost seç → ertesi gün ana ekranda zarf → resimli ve sesli cevap; aynı gün zarf yok), Kasaba Günlüğü (uyku ekranı kartı + ebeveyn sohbet sorusu),
// Birlikte Oku (ebeveyn sayfayı kaydeder, Kütüphane'de "Ailem okusun"), Kukla Tiyatrosu'nda S21 kuklaları; 96 px ve taşma 3 görünümde.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const U=await srv.start();
  const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
  const small=async(p,vp,what)=>{const m=await E(p,()=>{const L=[...document.querySelectorAll('#at7 button')].filter(b=>b.offsetParent&&!b.closest('.hdr')).map(b=>{const r=b.getBoundingClientRect();return Math.min(r.width,r.height)});return {min:Math.min(...L),over:document.documentElement.scrollWidth>innerWidth+1}});
    if(m.min<72)fail(vp.width+' '+what+': küçük düğme '+m.min);if(m.over)fail(vp.width+' '+what+': yatay taşma')};
  for(const vp of [{width:390,height:844},{width:820,height:1180},{width:1180,height:820}]){const p=await open({b,U,errs,age:4,vp,noHide:true});
    await E(p,()=>__t.show('at7'));await p.waitForTimeout(300);await E(p,()=>BDS_AT7.showAll());await p.waitForSelector('[data-a7="foto"] svg',{timeout:8000});
    for(const k of ['foto','mektup']){await E(p,k=>BDS_AT7.open(k),k);await p.waitForTimeout(700);await small(p,vp,k)}
    const sh=await E(p,()=>{BDS_AT7.open('foto');return null});await p.waitForSelector('#a15Shut');const r=await p.locator('#a15Shut').boundingBox();if(Math.min(r.width,r.height)<120)fail(vp.width+': deklanşör küçük');await p.close()}
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,()=>__t.show('at7'));await p.waitForTimeout(300);await E(p,()=>BDS_AT7.showAll());await p.waitForSelector('[data-a7="foto"] svg');
  // ---- F1 fotoğraf ----
  await p.click('[data-a7="foto"]');await p.waitForSelector('#a15Shut');
  await E(p,()=>BDS_AT15.place(5));await open.clr(p);await p.click('#a15Shut');await p.waitForTimeout(200);
  if(!/Wait/.test(await open.said(p)))fail('kare dışında çekince "bekle" denmedi');if((await E(p,()=>BDS_AT15.st().al.length))!==0)fail('kare dışında fotoğraf albüme girdi');
  for(let i=0;i<4;i++){await E(p,()=>BDS_AT15.place(50));await open.clr(p);await p.click('#a15Shut');await p.waitForTimeout(150);if(!/Click/.test(await open.said(p)))fail('kare içinde fotoğraf çekilmedi (tur '+i+')');await p.waitForTimeout(1600)}
  await p.waitForSelector('#a7Done');if((await E(p,()=>BDS_AT15.st().al.length))!==4)fail('albümde 4 fotoğraf yok');if(!(await E(p,()=>BDS_AT7.st().b.foto)))fail('fotoğrafçı rozeti yok');
  if((await p.locator('.a15-ph.on').count())!==4)fail('albüm ızgarasında 4 fotoğraf görünmüyor');
  // hareket azaltılmış: adım adım yer değiştirir
  await p.emulateMedia({reducedMotion:'reduce'});await E(p,()=>BDS_AT7.open('foto'));await p.waitForTimeout(2600);
  const xs=await E(p,()=>BDS_AT15.state.x);if(![15,50,85].includes(xs))fail('hareket azaltılmışken hayvan kayıyor: '+xs);await p.emulateMedia({reducedMotion:'no-preference'});
  // ---- B1 mektup ----
  await E(p,()=>BDS_AT7.open('mektup'));await p.waitForSelector('[data-mp]');if(!(await E(p,()=>document.getElementById('a15Send').disabled)))fail('seçim yapmadan gönder açık');
  await p.click('[data-mp="0"]');await p.click('[data-mf="0"]');await p.click('#a15Send');await p.waitForTimeout(400);
  if((await E(p,()=>BDS_AT15.st().mail.length))!==1)fail('mektup kaydedilmedi');
  await E(p,()=>__t.show('hub'));await p.waitForTimeout(700);if(await p.$('#hubMail'))fail('cevap aynı gün geldi (ertesi gün gelmeli)');
  await E(p,()=>{BDS_AT15.st().mail[0].d='2000-1-1';__t.save();__t.show('hub')});await p.waitForSelector('#hubMail',{timeout:5000});
  const hm=await p.locator('#hubMail').boundingBox();if(hm.height<96)fail('zarf düğmesi küçük');
  await open.clr(p);await p.click('#hubMail');await p.waitForSelector('#mailOv:not([hidden])');await p.waitForFunction(()=>/Thank you/.test(window.__said.join(' ')),null,{timeout:4000}).catch(()=>{});const ms=await open.said(p);if(!/Thank you/.test(ms)||!/teşekkürler/i.test(ms))fail('cevap iki dilde okunmadı: '+ms);
  await p.click('#mailOk');await p.waitForTimeout(300);if(await p.isVisible('#mailOv'))fail('mektup kapanmadı');if(await p.$('#hubMail'))fail('okunan zarf ana ekranda duruyor');
  if(!(await E(p,()=>BDS_AT15.st().mail[0].read)))fail('mektup okundu işaretlenmedi');
  // ---- A Kasaba Günlüğü ----
  await E(p,()=>__t.show('stop'));await p.waitForSelector('#stopGun',{timeout:5000});if(!/photo|letter/i.test(await p.textContent('#stopGun')))fail('günlük kartında bugünün anısı yok');
  await open.clr(p);await p.click('#gunSay');await p.waitForTimeout(200);if(!(await open.said(p)))fail('günlük dinletilmedi');
  // ---- ebeveyn: sohbet sorusu, mektuplar, Birlikte oku ----
  await E(p,()=>{localStorage.setItem('bds_pkat',JSON.stringify({pGun:1,pKamp:1,pHafta:1,pMail:1,pRo:1,pAy:1}));__t.show('parent')});await p.waitForTimeout(800);for(const id of ['pGun','pMail','pRo'])if(!(await p.$('#'+id)))fail('ebeveyn kartı yok: '+id);
  if(!/\?/.test(await p.textContent('#pGun')))fail('sohbet sorusu yok');if(!/Baykuş/.test(await p.textContent('#pMail')))fail('giden mektup listelenmedi');
  await E(p,()=>{document.getElementById('roBook').value='fish';document.getElementById('roBook').dispatchEvent(new Event('change',{bubbles:true}))});await p.waitForTimeout(200);
  await p.click('#roRec');await p.waitForTimeout(1500);await p.click('#roRec');await p.waitForFunction(()=>((BDS_AT15.st().ro||{}).fish||[]).includes(0),null,{timeout:8000}).catch(()=>fail('aile kaydı saklanmadı'));
  // ---- Kütüphane: Ailem okusun ----
  await E(p,()=>__t.show('at7'));await p.waitForTimeout(300);await E(p,()=>BDS_AT7.showAll());await p.waitForSelector('[data-a7="kitap"]');await p.click('[data-a7="kitap"]');await p.waitForSelector('[data-kb="fish"]');await p.click('[data-kb="fish"]');await p.waitForTimeout(300);
  if(!(await p.isVisible('#a14Fam')))fail('aile kaydı varken "Ailem okusun" görünmüyor');await p.click('[data-kfam="1"]');await p.waitForTimeout(300);if(!(await E(p,()=>BDS_AT14.state.fam)))fail('Ailem okusun seçilmedi');
  await E(p,()=>BDS_AT7.open('kitap'));await p.click('[data-kb="rainbow"]');await p.waitForTimeout(300);if(await p.isVisible('#a14Fam'))fail('kaydı olmayan kitapta aile düğmesi var');
  // ---- Kukla: S21 kuklaları ----
  await E(p,()=>__t.show('kukla'));await p.waitForSelector('[data-kk]',{timeout:8000});const kk=await E(p,()=>[...document.querySelectorAll('[data-kk]')].map(b=>b.dataset.kk));
  if(!kk.some(x=>/stk_pup_fox/.test(x)))fail('yeni kuklalar yok');
  // pasaport
  const pas=await E(p,()=>BDS_AT7.stamps().map(x=>x.tr).join('|'));if(!/Doğa Fotoğrafçısı/.test(pas)||!/Mektup Yaz/.test(pas))fail('pasaportta yeni atölyeler yok');
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye15:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye15: tamam')})().catch(e=>{console.error(e);process.exit(1)});
