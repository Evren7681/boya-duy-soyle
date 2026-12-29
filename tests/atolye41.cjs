// Sprint 41: ebeveyn "Kasabada öğrendikleri" (#pKasaba), "Sen söyle" (#k3dSoyle, 5–7 + mikrofon; sahte tanıyıcı), her gün farklı Kasaba Turu,
// dostun selamı (#hubDost, ertesi gün), dostun tekerlemesi (Hazinem açılmış kart).
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const R=path.join(__dirname,'..');
  {if(!/'atolye40\.js','atolye41\.js'/.test(fs.readFileSync(path.join(R,'gec.js'),'utf8')))fail('atolye41.js atolye40\'tan hemen sonra yüklenmiyor');
    for(const f of ['sw.js','tools/build.mjs'])if(!fs.readFileSync(path.join(R,f),'utf8').includes("'atolye41.js'"))fail(f+' atolye41.js\'i içermiyor')}
  const U=await srv.start();const b=await chromium.launch();
  const boy=(p,s)=>E(p,q=>{const e=document.querySelector(q);if(!e)return 0;const r=e.getBoundingClientRect();return Math.min(r.width,r.height)},s);
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,async()=>{await BDS_GEC.ready;await BDS_3D.yukle()});
  // 2 Sen söyle (sahte tanıyıcı "bread" der)
  await E(p,()=>{micOn=true;window.__srSay='bread';window.webkitSpeechRecognition=window.SpeechRecognition=class{start(){setTimeout(()=>{this.onresult&&this.onresult({results:[[{transcript:window.__srSay}]]});this.onend&&this.onend()},50)}stop(){}abort(){}}});
  await E(p,()=>__t.show('journey'));await p.waitForSelector('#k3d [data-c3d="firinci-ayi"]',{timeout:10000});await W(p,1500);/* ekran bugünkü durağa kayarken dokunma */await E(p,()=>document.querySelector('#k3d [data-c3d="firinci-ayi"]').scrollIntoView({block:'center',inline:'center'}));await W(p,300);
  await p.click('#k3d [data-c3d="firinci-ayi"]',{force:true});await W(p,300);
  if(!(await p.$('#k3dSb')))fail('Sen söyle düğmesi çıkmadı');else{if(!/bread/.test(await p.textContent('#k3dSb')))fail('Sen söyle kelimesi yanlış');if(await boy(p,'#k3dSb')<56)fail('Sen söyle düğmesi küçük');
    await open.clr(p);await p.click('#k3dSb');await W(p,500);if(!(await E(p,()=>(__t.P.at41.soy||{}).bread>=2)))fail('söylenen kelime kaydedilmedi');if(!/Yes! bread/.test(await open.said(p)))fail('karakter sevinmedi');
    if(!/★/.test(await p.textContent('#k3dSo')))fail('yıldız gösterilmedi')}
  // yanlış söyleyiş: ceza yok, kayıt düşmez
  await E(p,()=>{window.__srSay='banana'});await p.click('#k3d [data-c3d="firinci-ayi"]',{force:true});await W(p,300);await p.click('#k3dSb');await W(p,500);
  if(await E(p,()=>(__t.P.at41.soy.cake||0)>=2))fail('yanlış söyleyiş başarı sayıldı');/* 1 yıldız = denedi, başarı ≥ 2 */if(/✗|❌/.test(await p.textContent('#k3dSo')))fail('yanlışta çarpı var');
  await p.click('#k3d [data-c3d="firinci-ayi"]',{force:true});await W(p,300);
  if(await E(p,()=>(__t.P.at40.dost['firinci-ayi']||[]).length)!==3)fail('Fırıncı Ayı dost olmadı');
  // 1 ebeveyn kartı
  await E(p,()=>{localStorage.setItem('bds_pkat','{}');__t.show('parent')});await p.waitForSelector('#pKasaba',{timeout:8000}).catch(()=>fail('ebeveyn Kasabada öğrendikleri kartı yok'));
  if(await p.$('#pKasaba')){const t=await p.textContent('#pKasaba');if(!/1 kasaba dostuyla/.test(t)||!/3 kelime/.test(t)||!/1\/9/.test(t))fail('kart özeti: '+t.slice(0,160));if(!/bread/.test(t)||!/ekmeği uzatırken/.test(t))fail('kelime ya da ev önerisi yok');
    if(!(await E(p,()=>document.querySelector('#pKasaba').dataset.pt==='ozet')))fail('kart Özet sekmesinde değil');if(!/🎤/.test(t))fail('söylenen kelime işaretlenmedi')}
  // 3 her gün farklı tur: dokunulan bina sona kayar
  {const a=await E(p,()=>BDS_AT41.turSec().join());await E(p,()=>__t.show('journey'));await W(p,400);const ilk=a.split(',')[0];
    await E(p,i=>document.querySelector(`#k3d [data-k3d="${i}"]`).dispatchEvent(new MouseEvent('click',{bubbles:true})),ilk);await W(p,300);
    const b2=await E(p,()=>{__t.show('journey');return BDS_AT41.turSec().join()});if(b2.split(',')[0]===ilk)fail('bugün gezilen bina turun başında kaldı: '+b2);
    if(b2.split(',').length!==3)fail('turda 3 durak yok')}
  // A dostun selamı: bugün dokunulduğu için yok; dünkü kayıtla var
  await E(p,()=>__t.show('hub'));await W(p,900);if(await p.$('#hubDost'))fail('bugün dokunulan dost için selam çıktı');
  await E(p,()=>{const S=__t.P.at41;S.log.forEach(x=>x.t-=864e5);S.selam={};__t.save();BDS_AT41.hubDost()});await W(p,300);
  if(!(await p.$('#hubDost')))fail('ertesi gün dostun selamı çıkmadı');else{if(await boy(p,'#hubDost')<96)fail('selam kartı küçük');await open.clr(p);await p.click('#hubDost');await W(p,300);
    if(!/I missed you/.test(await open.said(p)))fail('selam kelimeyi söylemedi');await W(p,2000);if(await p.$('#hubDost'))fail('selam dokununca kapanmadı');
    await E(p,()=>BDS_AT41.hubDost());if(await p.$('#hubDost'))fail('aynı gün ikinci selam çıktı')}
  // B tekerleme
  await E(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForSelector('#hzDost .hzd-k.on[role="button"]',{timeout:8000}).catch(()=>fail('açık dost kartı dokunulabilir değil'));
  if(await p.$('#hzDost .hzd-k.on')){await open.clr(p);await p.click('#hzDost .hzd-k.on');await W(p,300);if(!/bread, cake, cookie!/.test(await open.said(p)))fail('tekerleme söylenmedi: '+(await open.said(p)).slice(0,120))}
  await p.close();
  // 3 yaş: Sen söyle yok
  {const q=await open({b,U,errs,age:3,noHide:true});await E(q,async()=>{await BDS_GEC.ready;micOn=true;window.webkitSpeechRecognition=class{start(){}};__t.show('journey')});await q.waitForSelector('#k3d [data-c3d]',{timeout:10000});
    await q.click('#k3d [data-c3d="umi"]',{force:true});await W(q,300);if(await q.$('#k3dSoyle'))fail('3 yaşta Sen söyle çıktı');await q.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye41:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye41: tamam')})().catch(e=>{console.error(e);process.exit(1)});
