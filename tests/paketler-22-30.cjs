// Stüdyo paketleri 22–30: Sabah-Akşam Rutini (madalyon), Oyun Parkı (noktalı balon sayma + şekil bul), Doğum Günü (mum üfleme), Doğa Kampı (araç + 6 hazine),
// Gökkuşağı Laboratuvarı (hava durumu + renk karıştırma), Doğa Pasaportu (8 pul, uçurtma), Dinozor Vadisi (sevdiği ikram + fosil kazısı), Masal Treni (vagon + gezi aracı),
// Bilim Bahçesi (tohumdan ayçiçeğine); 18 yeni hikâye rafta ve oynatıcıda; oyun listesinde "Keşif dünyaları"; 3–4 yaş büyük hedefler.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const page=async(o={})=>{const cx=await b.newContext({viewport:{width:1024,height:768},serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS'+(o.tag?' ('+o.tag+')':'')+': '+e.message));
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,save,openWorld:(...a)=>openWorld(...a),openPjTale,GDEF,get P(){return P},get WD(){return WD}}}')})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${o.age||6}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${o.age||6}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'));__t.P.bed=null;__t.save()});
    await p.evaluate(()=>__t.show('games'));await p.waitForFunction(()=>!!window.BDS_SCIENCE_PACK30,null,{timeout:8000}).catch(()=>fail('22–30 paketleri yüklenmedi'));await p.waitForTimeout(200);return p};
  const said=p=>p.evaluate(()=>window.__said.join(' | '));const clr=p=>p.evaluate(()=>window.__said.length=0);
  const W=(p,k)=>p.evaluate(k=>__t.openWorld(k),k).then(()=>p.waitForTimeout(350));const F=(p,q)=>p.click(q,{force:true}).then(()=>p.waitForTimeout(120));
  const cls=(p,q)=>p.$eval(q,e=>e.className).catch(()=>'');const P=(p,f,a)=>p.evaluate(f,a);
  let p=await page({tag:'6 yaş'});
  const K=['routine','park','party','camp','weather','passport','dino','train','science'];
  let v=await P(p,K=>K.filter(k=>!__t.GDEF[k]||__t.GDEF[k].cat!=='dunya'),K);if(v.length)fail('dünya oyunu eksik/kategorisiz: '+v);
  v=await P(p,()=>{const h=[...document.querySelectorAll('#gmList h3')].find(x=>/Keşif dünyaları/.test(x.textContent));return h?h.nextElementSibling.querySelectorAll('[data-gm]').length:0});if(v<16)fail('Keşif dünyaları başlığında 16 oyun yok: '+v);
  if(!(await p.$('#gmList [data-gm="dino"] .gm-pk svg')))fail('dünya kartında paket çizimi yok');
  // 1) Rutin
  await W(p,'routine');await P(p,()=>{__t.WD.per='morning';__t.show('world')});await p.waitForTimeout(200);
  await clr(p);await F(p,'[data-rstep="toothbrush"]');v=await P(p,()=>({b:(__t.P.rtnBadge||{}).sparkle_teeth,s:(__t.P.rtn||{s:{}}).s.toothbrush}));
  if(!v.b||!v.s)fail('rutin adımı / madalyon kaydedilmedi: '+JSON.stringify(v));if(!/Sparkle Brush/.test(await said(p)))fail('rutin adımı söylenmedi');
  if(!/bds-m-tool_action/.test(await cls(p,'[data-jbch="bobo"]')))fail('Umi adımın hareketini yapmadı');
  v=await P(p,()=>document.querySelectorAll('#wdBody [data-rstep]').length);await F(p,'#wdPer');if(await P(p,()=>document.querySelectorAll('#wdBody [data-rstep]').length)===0||!(await p.$('[data-rstep="goodnight_pillow"],[data-rstep="warm_towel"]')))fail('sabah/akşam süzgeci çalışmıyor');
  // 2) Oyun Parkı
  await W(p,'park');if(await p.locator('[data-num]').count()!==10)fail('6 yaşta 10 balon yok');
  await clr(p);await F(p,'[data-num="3"]');if(!/Find one/.test(await said(p)))fail('yanlış balonda nazik yönlendirme yok: '+await said(p));if(!/hint/.test(await cls(p,'[data-num="1"]')))fail('doğru balon parlamadı');
  await F(p,'[data-num="1"]');if((await P(p,()=>__t.WD.next))!==2)fail('sayma ilerlemedi');
  await F(p,'#wdPm');v=await P(p,()=>__t.WD.shape);await clr(p);await F(p,`[data-shape="${v}"]`);if(!/Yes!/.test(await said(p)))fail('doğru şekil övülmedi');
  // 3) Doğum Günü
  await W(p,'party');v=await P(p,()=>document.querySelector('.wd-cake').innerHTML.length);await clr(p);await F(p,'.wd-cake');
  if(await P(p,()=>__t.WD.lit)!==false||!(await p.$('#wdRelight')))fail('mumlar sönmedi');if(!/Happy birthday/.test(await said(p)))fail('kutlama yok');
  await F(p,'#wdRelight');if(await P(p,()=>__t.WD.lit)!==true)fail('mumlar yeniden yanmadı');
  // 4) Doğa Kampı
  await W(p,'camp');if(await p.locator('[data-cgear]').count()!==8)fail('8 kamp aracı yok');await F(p,'[data-cgear="tent"]');if(!(await P(p,()=>(__t.P.passport||{}).tent_builder)))fail('çadır pulu yok');
  for(let i=0;i<6;i++){const h=await p.$('[data-hunt]');if(!h){fail('kamp hazinesi eksik '+i);break}await h.click({force:true});await p.waitForTimeout(100)}
  if((await P(p,()=>(__t.P.campFind||[]).length))!==6||!(await P(p,()=>(__t.P.passport||{}).forest_keeper)))fail('6 orman hazinesi / orman bekçisi pulu yok');
  // 5) Gökkuşağı Laboratuvarı
  await W(p,'weather');await clr(p);await F(p,'[data-jar="red"]');await F(p,'[data-jar="yellow"]');if((await P(p,()=>__t.WD.res))!=='orange'||!/make orange/.test(await said(p)))fail('kırmızı + sarı turuncu olmadı');
  for(const [a,c] of [['blue','yellow'],['red','blue']]){await F(p,`[data-jar="${a}"]`);await F(p,`[data-jar="${c}"]`)}if(!(await P(p,()=>(__t.P.passport||{}).color_wizard)))fail('3 renkte renk sihirbazı pulu yok');
  await F(p,'#wdBody .wd-row [data-wx="rainbow"]');if(!(await P(p,()=>(__t.P.passport||{}).rainbow_painter)))fail('gökkuşağı pulu yok');
  // 6) Doğa Pasaportu + uçurtma
  await W(p,'passport');if(await p.locator('[data-stamp]').count()!==8)fail('8 pul yok');if(await p.locator('[data-stamp].on').count()<4)fail('kazanılan pullar renkli değil');
  await clr(p);await F(p,'[data-stamp].off');if(!/Not yet/.test(await said(p)))fail('kilitli pulda ipucu yok');
  await F(p,'#wdKite');if(!(await P(p,()=>(__t.P.passport||{}).kite_flyer))||!/go/.test(await cls(p,'.wd-kite')))fail('uçurtma uçmadı / pul yok');
  // 7) Dinozor Vadisi
  await W(p,'dino');const fav=await P(p,()=>window.BDS_DINO_PACK28.FRIENDLY_DINOS_6.find(d=>d.id===__t.WD.dn).favTreat);const bad=fav==='leaf_bunch'?'berry_bowl':'leaf_bunch';
  await F(p,`[data-dtreat="${bad}"]`);if(!(await p.$(`[data-dtreat="${fav}"].on`)))fail('yanlış ikramda sevdiği ikram gösterilmedi');await clr(p);await F(p,`[data-dtreat="${fav}"]`);
  if(!(await P(p,()=>Object.keys(__t.P.dinoLove||{}).length))||!/Thank you/.test(await said(p)))fail('sevdiği ikram kaydedilmedi');
  await F(p,'#wdScene');for(let i=0;i<6;i++){const h=await p.$('[data-hunt]');if(!h){fail('fosil eksik '+i);break}await h.click({force:true});await p.waitForTimeout(100)}if((await P(p,()=>(__t.P.dinoFind||[]).length))!==6)fail('6 fosil bulunmadı');
  // 8) Masal Treni
  await W(p,'train');await F(p,'[data-car="music"]');await F(p,'[data-car="caboose"]');if((await P(p,()=>__t.WD.cars.join()))!=='engine,music,caboose'||await p.locator('.wd-train .wd-car').count()!==3)fail('vagonlar birleşmedi');
  await clr(p);await F(p,'#wdGo');if(!/go/.test(await cls(p,'.wd-train'))||!/Choo choo/.test(await said(p)))fail('tren yola çıkmadı');
  await F(p,'[data-veh="sailboat"]');if(!(await p.$('.wd-veh')))fail('gezi aracı sahneye gelmedi');
  // 9) Bilim Bahçesi
  await W(p,'science');await P(p,()=>{__t.P.plant=1});await W(p,'science');for(let i=0;i<3;i++)await F(p,'[data-sci="watering_can"]');
  if((await P(p,()=>__t.P.plant))!==4||!(await p.$('#wdReplant')))fail('tohum ayçiçeğine büyümedi');await F(p,'#wdReplant');if((await P(p,()=>__t.P.plant))!==1)fail('yeniden ekilmedi');
  // 10) masal rafı: 6 aile; parti hikâyesi parti sahnesinde, bitişte oyuna dönüş
  await P(p,()=>__t.show('tales'));await p.waitForTimeout(500);v=await P(p,()=>['job','fest','explore','party','nature','grand'].map(f=>document.querySelectorAll(`#pjShelf [data-pj-fam="${f}"]`).length).join());if(v!=='8,6,6,6,6,6')fail('raf: '+v);
  await F(p,'#pjShelf [data-pj="party_surprise_cake"]');await p.waitForTimeout(300);if((await P(p,()=>document.querySelector('#jbBody .jb-stage').dataset.scene))!=='party_garden')fail('parti hikâyesi parti sahnesinde değil');
  for(let i=0;i<3;i++)await F(p,'#jbNext');await F(p,'[data-jbc]');await F(p,'#jbNext');await p.waitForTimeout(200);if(!(await p.$('[data-wdgo="party"]')))fail('bitişte şenliğe dönüş yok');
  await F(p,'[data-wdgo="party"]');await p.waitForTimeout(300);if((await P(p,()=>__t.WD&&__t.WD.k))!=='party')fail('şenliğe geçmedi');
  await p.close();
  // 11) 3 yaş: 96 px hedefler, 5 balon, 3 şekil
  p=await page({age:3,tag:'3 yaş'});
  for(const k of K){await W(p,k);const s=await P(p,()=>[...document.querySelectorAll('#wdBody :is(.wd-b,.wd-it,.jb-hs,.wd-act)')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return [e.className.split(' ').slice(0,2).join('.'),Math.round(Math.min(r.width,r.height))]}).filter(x=>x[1]<96));
    if(s.length)fail(`3 yaş ${k}: 96px altı ${JSON.stringify(s.slice(0,3))}`)}
  await W(p,'park');if(await p.locator('[data-num]').count()!==5)fail('3 yaşta 5 balon olmalı');await F(p,'#wdPm');if(await p.locator('[data-shape]').count()!==3)fail('3 yaşta 3 şekil olmalı');
  await p.close();
  await b.close();srv.stop();
  if(errs.length){console.error('paketler-22-30: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('paketler-22-30: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
