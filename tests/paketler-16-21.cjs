// Stüdyo paketleri 16–21: Orman Müzik Grubu + "Bu Kimin Sesi?", Neşeli Mutfak (malzeme + alet → tadım tepkisi), Kukla Tiyatrosu (perde + Masal Çarkı),
// Güneşli Çiftlik (sevdiği bakım), Okyanus Altı (8 canlı + 6 hazine), Uzay Yolculuğu (8 gezegen + roket), 6 şenlik + 6 keşif hikâyesi rafta ve oynatıcıda,
// paket tınıları uygulamanın ses ayarına bağlı, 3–4 yaş büyük hedefler, paketsiz yedek.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const page=async(o={})=>{const cx=await b.newContext({viewport:o.vp||{width:1024,height:768},serviceWorkers:'block',reducedMotion:o.rm?'reduce':'no-preference'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS'+(o.tag?' ('+o.tag+')':'')+': '+e.message));
    if(o.noPack)await p.route('**/studio-paketler.js',r=>r.fulfill({contentType:'text/javascript',body:''}));
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,save,openWorld:(...a)=>openWorld(...a),openPjTale,jbTales,GDEF,get P(){return P},get WD(){return WD},get JB(){return JB}}}')})});
    await p.goto(U);
    await p.click('#wGuest');await p.click(`#wzBody [data-age="${o.age||6}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${o.age||6}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'));__t.P.bed=null;__t.save()});
    // 16–21 açılışta yüklenmez (açılış bütçesi); Oyunlar ekranına girince yüklenir
    if(await p.evaluate(()=>!!window.BDS_MUSIC_BAND_PACK16||!!document.querySelector('script[src*="studio-paketler-2"]')))fail('studio-paketler-2.js açılışta yüklendi');
    await p.evaluate(()=>__t.show('games'));await p.waitForFunction(()=>!!window.BDS_MUSIC_BAND_PACK16,null,{timeout:8000}).catch(()=>fail('studio-paketler-2.js Oyunlar ekranında yüklenmedi'));await p.waitForTimeout(150);return p};
  const said=p=>p.evaluate(()=>window.__said.join(' | '));const clr=p=>p.evaluate(()=>window.__said.length=0);const W=(p,k)=>p.evaluate(k=>__t.openWorld(k),k).then(()=>p.waitForTimeout(400));
  const cls=(p,q)=>p.$eval(q,e=>e.className).catch(()=>'');
  let p=await page({tag:'6 yaş'});
  // ---- 0) oyun listesi + ses yönlendirmesi ----
  let v=await p.evaluate(()=>['band','kitchen','theater','farm','ocean','space'].filter(k=>!__t.GDEF[k]));if(v.length)fail('oyun listesinde yok: '+v);
  await p.evaluate(()=>__t.show('games'));await p.waitForTimeout(300);if(await p.locator('#gmList [data-gm="band"],#gmList [data-gm="space"]').count()!==2)fail('oyunlar ekranında dünya kartları yok');
  v=await p.evaluate(()=>{const M=window.BDS_MUSIC_BAND_PACK16,o=window.BDS_SES.on,a=M.playInstrumentNote('xylophone');window.BDS_SES.on=()=>false;const c=M.playInstrumentNote('xylophone');window.BDS_SES.on=o;return [a,c]});
  if(v[0]!==true||v[1]!==false)fail('paket tınısı ses ayarına bağlı değil: '+v);
  // ---- 1) Orman Müzik Grubu + Bu Kimin Sesi ----
  await W(p,'band');if(await p.locator('#wdBody [data-inst]').count()!==8)fail('8 enstrüman yok');if(await p.locator('#wdBody .jb-stage .jb-ch[data-jbch]').count()!==4)fail('konserde 4 canlı karakter yok');
  await clr(p);await p.click('[data-inst="sugar_drum"]');await p.waitForTimeout(700);if(!/Sugar Drum/.test(await said(p)))fail('enstrüman adı söylenmedi: '+await said(p));
  if(!/bds-m-(clap_dance|warm_hug)/.test(await cls(p,'[data-jbch="pipo"]')))fail('davulcu Pipo dans etmedi');
  await p.click('#wdQuiz');await p.waitForTimeout(1200);v=await p.evaluate(()=>({n:document.querySelectorAll('[data-qz]').length,id:window.BDS_MUSIC_BAND_PACK16.SOUND_QUIZ_CARDS_4[__t.WD.quiz.i].id}));
  if(v.n!==4)fail('6 yaşta 4 ses kartı yok: '+v.n);if(!/Who|What/.test(await said(p)))fail('ses sorusu sorulmadı');
  {const wrong=await p.evaluate(id=>[...document.querySelectorAll('[data-qz]')].map(e=>e.dataset.qz).find(x=>x!==id),v.id);await clr(p);await p.click(`[data-qz="${wrong}"]`);await p.waitForTimeout(200);if(!/Listen again/.test(await said(p)))fail('yanlışta nazik ipucu yok')}
  await clr(p);await p.click(`[data-qz="${v.id}"]`);await p.waitForTimeout(200);if(!/Yes!/.test(await said(p))||!(await p.$('#wdQNext')))fail('doğru ses övülmedi / sıradaki yok');
  // ---- 2) Neşeli Mutfak ----
  await W(p,'kitchen');if(await p.locator('[data-ing]').count()!==12||await p.locator('[data-ktool]').count()!==4)fail('12 malzeme / 4 alet yok');
  for(const i of ['strawberry','banana','honey','lemon']){await p.click(`[data-ing="${i}"]`);await p.waitForTimeout(80)}
  v=await p.evaluate(()=>__t.WD.ing.slice());if(v.length!==3||v[2]!=='lemon')fail('en çok 3 malzeme kuralı bozuk: '+v);
  const guest=await p.evaluate(()=>__t.WD.guest);await clr(p);await p.click('#wdServe');await p.waitForTimeout(200);
  if(!/bds-m-giggle_wiggle/.test(await cls(p,`[data-jbch="${guest}"]`)))fail('ekşi tadımda misafir kıkırdamadı');if(!/sour/i.test(await said(p)))fail('tadım cevabı yok: '+await said(p));
  // ---- 3) Kukla Tiyatrosu ----
  await W(p,'theater');if(await p.locator('#wdBody .jb-stage .jb-ch').count())fail('perde kapalıyken karakter görünüyor');
  await p.click('#wdCurtain');await p.waitForTimeout(200);if(await p.locator('#wdBody .jb-stage .jb-ch').count()!==2)fail('perde açılınca Umi + dost yok');
  await clr(p);await p.click('#wdSpin');await p.waitForTimeout(200);if(await p.locator('.wd-wheel .wd-wh').count()!==3||!(await p.$('.wd-propst')))fail('masal çarkı kim/nerede/sürpriz göstermedi');if(!/Surprise!/.test(await said(p)))fail('çark konuşmadı');
  await clr(p);await p.click('#wdTold');await p.waitForTimeout(150);if(!/wonderful story/.test(await said(p)))fail('anlatan çocuk övülmedi');
  // ---- 4) Güneşli Çiftlik ----
  await W(p,'farm');await clr(p);await p.click('#wdBody .wd-row [data-an="sheep"]');await p.waitForTimeout(200);if(!/Baaa/.test(await said(p)))fail('koyun sesi yok');
  const fav=await p.evaluate(()=>window.BDS_FARM_PACK19.FARM_ANIMALS_8.find(a=>a.id==='sheep').favCare),bad=await p.evaluate(f=>window.BDS_FARM_PACK19.FARM_CARE_PROPS_4.find(c=>c.id!==f).id,fav);
  await p.click(`[data-fcare="${bad}"]`);await p.waitForTimeout(150);if(!(await p.$(`[data-fcare="${fav}"].on`)))fail('yanlış bakımda sevdiği bakım gösterilmedi');
  await clr(p);await p.click(`[data-fcare="${fav}"]`);await p.waitForTimeout(150);if(!(await p.evaluate(()=>(__t.P.farmLove||{}).sheep)))fail('sevdiği bakım kaydedilmedi');if(!/Thank you/.test(await said(p)))fail('teşekkür yok');
  // ---- 5) Okyanus Altı ----
  await W(p,'ocean');if(await p.locator('[data-sea]').count()!==8)fail('8 deniz canlısı yok');
  await clr(p);await p.click('[data-sea="octopus"]',{force:true});await p.waitForTimeout(150);if(!/Dancing Octopus/.test(await said(p)))fail('ahtapot adı yok');
  for(let i=0;i<6;i++){const t=await p.$('[data-otr]');if(!t){fail('hazine eksik: '+i);break}await t.click({force:true});await p.waitForTimeout(120)}
  if((await p.evaluate(()=>__t.P.oceanTr.length))!==6)fail('6 hazine toplanmadı');if(!/all six treasures/.test(await said(p)))fail('6/6 kutlaması yok');
  await p.click('#wdHide');await p.waitForTimeout(150);if(await p.locator('[data-otr]').count()!==6)fail('hazineler yeniden saklanmadı');
  // ---- 6) Uzay Yolculuğu ----
  await W(p,'space');if(await p.locator('[data-pl]').count()!==8)fail('8 gezegen yok');
  for(const id of await p.evaluate(()=>[...document.querySelectorAll('[data-pl]')].map(e=>e.dataset.pl))){await p.$eval(`[data-pl="${id}"]`,e=>e.click());await p.waitForTimeout(60)}
  if((await p.evaluate(()=>__t.P.spaceSeen.length))!==8)fail('8 gezegen ziyareti sayılmadı');
  await clr(p);await p.click('[data-gear="star_rocket"]');await p.waitForTimeout(150);if(!/blast off/.test(await said(p))||!/go/.test(await cls(p,'.wd-rocket')))fail('roket fırlamadı');
  // ---- 7) masal rafı: 8 meslek + 6 şenlik + 6 keşif; şenlik ve keşif hikâyesi canlı oynatıcıda ----
  await p.evaluate(()=>__t.show('tales'));await p.waitForTimeout(500);
  v=await p.evaluate(()=>['job','fest','explore'].map(f=>document.querySelectorAll(`#pjShelf [data-pj-fam="${f}"]`).length));if(v.join()!=='8,6,6')fail('raf sayıları: '+v);
  await clr(p);await p.click('#pjShelf [data-pj="theater_sleepy_dragon"]');await p.waitForTimeout(400);
  if(!(await p.$('#jbBody .jb-stage.jb-theater [data-jbch="toto"]')))fail('şenlik hikâyesi kukla sahnesinde dostla açılmadı');
  if((await said(p)).split(' | ').filter(x=>/snowy castle/.test(x)).length!==1)fail('ilk sayfa bir kez okunmalı: '+await said(p));
  await p.click('#jbAct');await p.waitForTimeout(200);if(!(await p.$('#jbBody .jb-prop.on')))fail('mini-eylemde sürpriz nesne çıkmadı');
  for(let i=0;i<3;i++){await p.click('#jbNext');await p.waitForTimeout(120)}await p.click('[data-jbc]');await p.click('#jbNext');await p.waitForTimeout(300);
  if(!(await p.evaluate(()=>(__t.P.pjDone||{}).theater_sleepy_dragon)))fail('şenlik hikâyesi bitmedi');if(!(await p.$('[data-wdgo="theater"]')))fail('bitişte tiyatroya dönüş yok');
  await p.click('[data-wdgo="theater"]');await p.waitForTimeout(300);if(await p.evaluate(()=>__t.WD&&__t.WD.k)!=='theater')fail('tiyatroya geçmedi');
  await p.evaluate(()=>__t.openPjTale('ocean_giggle_whale'));await p.waitForTimeout(400);v=await p.evaluate(()=>document.querySelector('#jbBody .jb-stage').dataset.scene);
  if(!/coral_reef|lagoon/.test(v||''))fail('okyanus hikâyesi okyanus sahnesinde değil: '+v);
  await p.close();
  // ---- 8) 3 yaş: büyük hedefler, 2 ses kartı, azaltılmış hareket ----
  p=await page({age:3,rm:true,tag:'3 yaş'});
  for(const k of ['band','kitchen','farm','ocean','space']){await W(p,k);
    const s=await p.evaluate(()=>[...document.querySelectorAll('#wdBody :is(.wd-b,.wd-it,.jb-hs,.wd-act)')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return [e.className.split(' ')[0]+(e.dataset.inst||e.dataset.sea||e.dataset.pl||''),Math.round(Math.min(r.width,r.height))]}).filter(x=>x[1]<96));
    if(s.length)fail(`3 yaş ${k}: 96px altı hedef ${JSON.stringify(s.slice(0,4))}`)}
  await W(p,'band');await p.click('#wdQuiz');await p.waitForTimeout(200);if(await p.locator('[data-qz]').count()!==2)fail('3 yaşta 2 ses kartı olmalı');
  await p.click('[data-inst]').catch(()=>{});await W(p,'band');await p.click('[data-inst="xylophone"]');await p.waitForTimeout(100);if(/bds-m-/.test(await cls(p,'[data-jbch="bobo"]')))fail('azaltılmış harekette karakter oynuyor');
  await p.close();
  // ---- 9) paketsiz: dünyalar yok, hata yok ----
  p=await page({noPack:true,tag:'paketsiz'});v=await p.evaluate(()=>['band','space'].filter(k=>__t.GDEF[k]).length);if(v)fail('paketsiz dünya kartı göründü');await p.close();
  await b.close();srv.stop();
  if(errs.length){console.error('paketler-16-21: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('paketler-16-21: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
