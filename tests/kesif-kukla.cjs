// Sprint 6: Keşif Merkezi (Sprint 14'ten beri önce oda kapıları, kart grupları, x/N sayaç, iki dilli dinleme, P.kesif) + Kukla Tiyatrosu
// (en çok 3 kukla seçimi, sahne, dokununca konuşma, gölge modunda ışığa yaklaşan büyür, perde → günlük) + yeni giriş ekranı 3 görünümde.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const U=await srv.start();const b=await chromium.launch();
  for(const vp of [{width:390,height:844},{width:820,height:1180},{width:1180,height:820}]){
    // giriş ekranı: başla düğmesi görünür, büyük, yatay taşma yok
    {const c=await b.newContext({viewport:vp,serviceWorkers:'block'});const p=await c.newPage();await p.goto(U);await p.waitForTimeout(900);
      const g=await E(p,()=>{const r=document.getElementById('wGuest').getBoundingClientRect();return {h:r.height,vis:r.bottom<=innerHeight&&r.top>=0,over:document.documentElement.scrollWidth>innerWidth+1}});
      if(g.h<72)fail(vp.width+': başla düğmesi küçük '+g.h);if(!g.vis)fail(vp.width+': başla düğmesi ilk ekranda görünmüyor');if(g.over)fail(vp.width+': giriş yatay taşma');await c.close()}
    const p=await open({b,U,errs,age:4,vp,noHide:true});await E(p,()=>__t.show('kesif'));await p.waitForSelector('#kesif .ks-door',{timeout:8000});
    // Sprint 14 · K2: önce 18 oda kapısı (≥96 px, taşmasız), kapı odayı açar
    /* Sprint 39 · K1: 3–4 yaşta ilk ekranda 6 yeni dünya + büyük "Bütün odalar" (≥96 px); dokununca 30 kapının hepsi */
    {const h=await E(p,()=>{const L=[...document.querySelectorAll('#kesif .ks-door')],b=document.getElementById('ksHepsi');return {n:L.length,yeni:L.filter(x=>x.classList.contains('yeni')).length,b:b?Math.min(b.getBoundingClientRect().width,b.getBoundingClientRect().height):0}});
      if(h.n!==6||h.yeni!==6)fail(vp.width+': 4 yaşta ilk ekranda 6 yeni dünya beklenirdi: '+h.n+'/'+h.yeni);if(h.b<96)fail(vp.width+': Bütün odalar düğmesi küçük '+h.b);await p.click('#ksHepsi');await p.waitForTimeout(300)}
    const d=await E(p,()=>{const L=[...document.querySelectorAll('#kesif .ks-door')].map(b=>{const r=b.getBoundingClientRect();return Math.min(r.width,r.height)});return {n:L.length,min:Math.min(...L),over:document.documentElement.scrollWidth>innerWidth+1,room:!document.getElementById('ksRoom').hidden}});
    if(d.n!==34)fail(vp.width+': kapı sayısı '+d.n);/* Sprint 37: S24–S33 ile 6 yeni oda (18 → 24); Sprint 39: S34–S39 ile 30; S40–S43 ile 34 */if(d.min<96)fail(vp.width+': kapı küçük '+d.min);if(d.over)fail(vp.width+': kapı ızgarası yatay taşma');if(d.room)fail(vp.width+': oda kapı seçilmeden açık');
    await p.click('#kesif .ks-door');await p.waitForSelector('#kesif [data-ksk] svg',{timeout:8000});
    const m=await E(p,()=>{const L=[...document.querySelectorAll('#kesif .ks-item')].map(b=>{const r=b.getBoundingClientRect();return {w:r.width,h:r.height}});
      return {doorsHidden:document.getElementById('ksDoorsW').hidden,item:Math.min(...L.map(x=>Math.min(x.w,x.h))),over:document.documentElement.scrollWidth>innerWidth+1,back:document.getElementById('ksDoors').getBoundingClientRect()}});
    if(!m.doorsHidden)fail(vp.width+': oda açılınca kapılar gizlenmedi');if(Math.min(m.back.width,m.back.height)<64)fail(vp.width+': Odalar düğmesi küçük');if(m.item<96)fail(vp.width+': kart küçük '+m.item);if(m.over)fail(vp.width+': keşif yatay taşma');await p.close()}
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,()=>__t.show('kesif'));/* Sprint 39 · K1: ilk kapı artık yeni dünya; bu denetim Denizaltı odasınındır */await p.click('#kesif [data-kscat=denizalti]');await p.waitForSelector('#kesif [data-ksk] svg',{timeout:8000});
  const c0=await p.textContent('#kesif .ks-cnt');if(!/^0\/6$/.test(c0.trim()))fail('ilk sayaç '+c0);
  await open.clr(p);await p.click('#kesif [data-ksk]');await p.waitForTimeout(300);
  const c1=await p.textContent('#kesif .ks-cnt');if(c1.trim()!=='1/6')fail('sayaç artmadı '+c1);const s1=(await open.said(p));if(!/Clownfish|clownfish/.test(s1)||!/Palyaço/i.test(s1))fail('iki dilli dinleme yok: '+s1);
  if(!(await E(p,()=>Object.keys(__t.P.kesif||{}).length===1)))fail('keşif kaydedilmedi');
  // ABC grubu: ilk harf söylenir
  await open.clr(p);await p.click('#kesif .ks-card:nth-of-type(3) [data-ksk]');await p.waitForTimeout(300);if(!/is for/.test((await open.said(p))))fail('ABC kartında ilk harf söylenmedi');
  // kategori değişimi + hatırlama
  await p.click('#ksDoors');await p.waitForTimeout(300);if(!(await p.isVisible('#kesif .ks-door.on')))fail('gezilen oda kapısında yıldız yok');
  await p.click('[data-kscat="uzay"]');await p.waitForTimeout(400);if(!(await p.isVisible('#ksRoom[data-room="uzay"]')))fail('kapı odayı açmadı');if((await E(p,()=>__t.P.ksLast))!=='uzay')fail('son kategori saklanmadı');
  await E(p,()=>__t.show('hub'));await p.waitForTimeout(700);if(!(await p.isVisible('#hubKesif')))fail('ana ekranda Keşif Merkezi kartı yok');
  // kukla
  await E(p,()=>__t.show('kukla'));await p.waitForSelector('[data-kk]',{timeout:8000});const ids=await E(p,()=>[...document.querySelectorAll('[data-kk]')].map(b=>b.dataset.kk));
  if(ids.length<20)fail('kukla sayısı '+ids.length);if(!ids.some(x=>x.startsWith('e_'))||!ids.some(x=>x.startsWith('s_')))fail('esnaf / deniz kuklası yok');
  if(!(await E(p,()=>document.getElementById('kkGoStage').disabled)))fail('seçimsiz perde açılabiliyor');
  for(const i of ids.slice(0,4)){/* 2026-12-31: kuklalar raflara ayrıldı */const g=await p.getAttribute(`[data-kk="${i}"]`,"data-g");if(g)await p.click(`[data-kgb="${g}"]`);await p.click(`[data-kk="${i}"]`)}if((await p.textContent('#kkN')).trim()!=='3/3')fail('3 sınırı çalışmadı');
  await p.click('#kkGoStage');await p.waitForSelector('#kkStage.open');await open.clr(p);await p.click('[data-kki="0"]');await p.waitForTimeout(300);
  if(!(await p.isVisible('[data-kki="0"] .kk-say')))fail('kukla konuşmadı');if(!(await open.said(p)))fail('kukla repliği dinletilmedi');
  await p.click('[data-kkb="shadow"]');await p.waitForTimeout(300);if(!(await p.isVisible('#kkStage.shadow')))fail('gölge modu açılmadı');
  const box=await p.locator('#kkStage').boundingBox(),k=await p.locator('[data-kki="1"]').boundingBox();
  await p.mouse.move(k.x+k.width/2,k.y+k.height/2);await p.mouse.down();await p.mouse.move(box.x+box.width/2,box.y+box.height*.25,{steps:8});await p.mouse.up();await p.waitForTimeout(300);
  const sb=await E(p,()=>BDS_KUKLA.state.items[1].s);await p.mouse.move(box.x+box.width/2,box.y+box.height*.25);
  const k2=await p.locator('[data-kki="1"]').boundingBox();await p.mouse.move(k2.x+k2.width/2,k2.y+k2.height/2);await p.mouse.down();await p.mouse.move(box.x+box.width/2,box.y+box.height*.86,{steps:8});await p.mouse.up();await p.waitForTimeout(300);
  const ss=await E(p,()=>BDS_KUKLA.state.items[1].s);if(!(sb>1.4&&ss<.9))fail('gölge büyüklüğü ışığa göre değişmiyor '+sb+' / '+ss);
  await p.click('[data-kkb="end"]');await p.waitForTimeout(1400);if(!(await p.isVisible('.kk-end')))fail('perde / alkış yok');
  if(!(await E(p,()=>/Kukla gösterisi/.test(((__t.P.heroLog||[])[0]||{}).tr||''))))fail('gösteri günlüğe yazılmadı');
  await E(p,()=>__t.show('atelier'));await p.waitForTimeout(400);if(!(await p.$('#kkGo')))fail('Atölye\'de Kukla Tiyatrosu kartı yok');if(!(await p.$('#ggGo')))fail('eski Gölge Tiyatrosu kaybolmuş');
  await b.close();srv.stop();if(errs.length){console.log('HATA kesif-kukla:\n - '+errs.join('\n - '));process.exit(1)}console.log('kesif-kukla: tamam')})().catch(e=>{console.error(e);process.exit(1)});
