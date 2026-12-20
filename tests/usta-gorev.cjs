// Sprint 6 · Usta Görevleri (5–7 yaş): ana ekranda çok adımlı görev kartı (Garaj → Pist → Masal …); adım bitince iz dolar, ertesi gün kaldığı yerden;
// bitince "usta damgası" Sanat Duvarı / albümde. 3–4 yaşta kart yok. Olaylar app.js'ten (dayDo, finishArt, garaj, pist) gelir.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const ev=(p,n)=>P(p,n=>window.BDS_APP.hooks.ev.forEach(h=>h(n)),n);const hub=p=>P(p,()=>{__t.show('hub')}).then(()=>W(p,250));
  let p=await open({b,U,errs,age:6,noHide:true,tag:'6 yaş'});
  if(!(await p.$('#hubUsta .usta-c'))||await p.locator('#hubUsta .usta-st i').count()!==3)fail('usta kartı / 3 adım yok');
  if(!/Garajda bir araba yıka/.test(await p.textContent('#hubUsta')))fail('ilk adım yanlış: '+await p.textContent('#hubUsta'));
  await p.click('#hubUsta .usta-c');await W(p,300);if(await P(p,()=>__t.scr)!=='garage')fail('kart garajı açmadı');
  // gerçek bağlantı: garajda "Süsle"ye geçmek yıkama adımını bitirir
  await p.click('[data-gav="firetruck"]');await W(p,300);await P(p,()=>{let b=document.getElementById('gaToMod');if(!b){document.getElementById('gaBody').insertAdjacentHTML('beforeend','<button id="gaToMod">Süsle</button>');b=document.getElementById('gaToMod')}b.hidden=false;b.disabled=false;b.click()});await W(p,200);
  if(await P(p,()=>__t.P.usta.i)!==1)fail('garaj yıkama adımı sayılmadı: '+await P(p,()=>JSON.stringify(__t.P.usta)));
  await hub(p);if(await p.locator('#hubUsta .usta-st i.ok').count()!==1)fail('iz dolmadı');
  await p.reload();await W(p,1300);if(await P(p,()=>__t.P.usta&&__t.P.usta.i)!==1)fail('ilerleme kalıcı değil');
  await clr(p);await ev(p,'track');await ev(p,'story');await W(p,1100);
  if(!(await P(p,()=>(__t.P.ustaDone||[]).includes('race'))))fail('görev bitmedi');if(!/You are a master now!/.test(await said(p)))fail('usta kutlaması yok');
  if(await P(p,()=>__t.P.usta.id)==='race'&&await P(p,()=>(__t.P.ustaDone||[]).includes('race'))){await hub(p);if(/Yarış Ustası/.test(await p.textContent('#hubUsta')))fail('biten görev hâlâ kartta')}
  // ikinci görev: terzi tasarımı → resim → teraryum ziyareti (ekran kancası)
  await hub(p);if(!/Moda Ustası/.test(await p.textContent('#hubUsta')))fail('ikinci görev gelmedi: '+await p.textContent('#hubUsta'));
  await ev(p,'art:tailor');await ev(p,'art:free');await P(p,()=>__t.show('terra'));await W(p,300);
  if(!(await P(p,()=>(__t.P.ustaDone||[]).includes('fashion'))))fail('teraryum ziyareti adımı sayılmadı');
  await P(p,()=>__t.show('album'));await W(p,300);if(await p.locator('#ustaRow .usta-dm').count()!==2)fail('albümde 2 usta damgası yok');
  await p.close();
  p=await open({b,U,errs,age:4,noHide:true,tag:'4 yaş'});if(await p.$('#hubUsta'))fail('3–4 yaşta usta kartı görünüyor');
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('usta-gorev: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('usta-gorev: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
