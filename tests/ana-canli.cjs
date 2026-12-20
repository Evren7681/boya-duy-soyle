// Sprint 5 · Canlı ana ekran: önerilen kapı parlar + rehber rozeti, kapı izleri (3–4 yaşta yıldız, 5–7'de sayı), yarım kalan resim önerisi,
// Zaman Kapısı (zaman düğmesi = selam + öneri), ebeveyn ayarı "Açılış ekranı", kabuk.js köprüsü. Saat sabit: 10:15.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);
  let p=await open({b,U,errs,age:6,noHide:true,tag:'6 yaş'});
  if(!(await P(p,()=>!!window.BDS_APP&&!!window.BDS_KABUK)))fail('kabuk.js köprüsü yok');
  if(await P(p,()=>__t.scr)!=='hub')fail('ana ekran açılmadı');
  if(await p.locator('#hubPortals .hub-next').count()!==1||await p.locator('#hubPortals .hub-next .hub-wait').count()!==1)fail('önerilen kapı parlamıyor / rehber rozeti yok');
  if(!(await p.$('#hubDaily [data-nx]')))fail('Günün Macerası öneri düğmesi yok');
  // kapı izleri: masallara iki kez git → masal kapısında "2 masal"
  for(let i=0;i<2;i++){await P(p,()=>__t.show('tales'));await p.waitForTimeout(150);await P(p,()=>__t.show('hub'));await p.waitForTimeout(150)}
  const tr=await P(p,()=>{const e=document.querySelector('#hubPortals [data-route="stories"] .hub-trail');return e&&e.textContent});if(tr!=='2 masal')fail('masal kapısı izi yok: '+tr);
  if(await P(p,()=>window.BDS_KABUK.hubNext().r)==='stories')fail('öneri en çok gidilen kapıyı gösteriyor');
  // yarım kalan resim → öneri o resim
  const pid=await P(p,()=>{const id=PICS.find(x=>x.th!=='numbers').id;__t.P.fills=__t.P.fills||{};__t.P.fills[id]={r0:'#E8564A'};__t.save();window.BDS_KABUK.renderHub();return id});
  if(await P(p,()=>document.querySelector('#hubDaily [data-nx]').dataset.nx)!=='pic:'+pid||!(await p.$('#hubDaily .hub-day-pic svg')))fail('yarım kalan resim önerilmedi');
  await clr(p);await p.click('#hubDaily [data-nx]');await p.waitForTimeout(400);if(await P(p,()=>__t.scr)==='hub')fail('öneriye dokununca resim açılmadı');
  await P(p,()=>{__t.P.fills={};__t.save();__t.show('hub')});await p.waitForTimeout(200);
  // Zaman Kapısı
  await clr(p);await p.click('#hubTop [data-atm="morning"]');await p.waitForTimeout(1900);let s=await said(p);
  if(!/Good morning!/.test(s))fail('sabah selamı yok: '+s);if(!/morning routine/.test(s)||await P(p,()=>document.querySelector('#hubDaily [data-nx]').dataset.nx)!=='world:routine')fail('sabah rutini önerilmedi');
  await clr(p);await p.click('#hubTop [data-atm="night"]');await p.waitForTimeout(1900);s=await said(p);
  if(!/Good night!/.test(s)||!/Time for bed!/.test(s))fail('gece selamı / uyku önerisi yok: '+s);
  if(await P(p,()=>document.querySelector('#hubPortals .hub-next').dataset.route)!=='bedtime')fail('gece uyku kapısı parlamıyor');
  await p.click('#hubTop [data-atm="day"]');await p.waitForTimeout(200);
  // açılış ekranı ayarı
  await P(p,()=>__t.show('settings'));await p.waitForTimeout(200);if(await p.locator('#pHome0 [data-h0]').count()!==2)fail('açılış ekranı ayarı yok');
  await p.click('#pHome0 [data-h0="map"]');if(await P(p,()=>__t.P.home0)!=='map')fail('ayar kaydedilmedi');
  await p.reload();await p.waitForTimeout(1200);if(await P(p,()=>__t.scr)!=='journey')fail('harita ayarıyla açılış haritada değil: '+await P(p,()=>__t.scr));
  await P(p,()=>{__t.P.home0='';__t.save()});await p.reload();await p.waitForTimeout(1200);if(await P(p,()=>__t.scr)!=='hub')fail('varsayılan açılış ana ekran değil');
  await p.close();
  // 3–4 yaş: izler rakamsız, hedefler büyük
  p=await open({b,U,errs,age:3,noHide:true,tag:'3 yaş'});
  for(let i=0;i<2;i++){await P(p,()=>__t.show('home'));await p.waitForTimeout(150);await P(p,()=>__t.show('hub'));await p.waitForTimeout(150)}
  const t3=await P(p,()=>{const e=document.querySelector('#hubPortals [data-route="coloring"] .hub-trail');return e&&e.textContent});if(t3!=='★★')fail('3 yaş izi yıldız değil: '+t3);
  if(await P(p,()=>/\d/.test(document.getElementById('hubPortals').innerText)))fail('3 yaşta kapılarda rakam var');
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('ana-canli: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('ana-canli: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
