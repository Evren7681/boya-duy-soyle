// Sprint 40: "Paylaşan Umi" (kanguru Umi, orman pikniği sahnesi), iki yeni masal (Dinozor Vadisi, Pip'in Doğum Günü; 3D sahne arka planı),
// canlı karakterler kelime öğretir (her dokunuşta sıradaki 3 kelimeden biri, kelime defterine), Kasaba Turu (#k3dTur), Hazinem "Kasaba Dostlarım" (#hzDost).
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const R=path.join(__dirname,'..');
  {if(!/'flow3d\.js','atolye40\.js'/.test(fs.readFileSync(path.join(R,'gec.js'),'utf8')))fail('atolye40.js flow3d.js\'ten hemen sonra yüklenmiyor');
    for(const f of ['sw.js','tools/build.mjs'])if(!fs.readFileSync(path.join(R,f),'utf8').includes("'atolye40.js'"))fail(f+' atolye40.js\'i içermiyor')}
  const U=await srv.start();const b=await chromium.launch();
  const boy=(p,s)=>E(p,q=>{const e=document.querySelector(q);if(!e)return 0;const r=e.getBoundingClientRect();return Math.min(r.width,r.height)},s);
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,async()=>{await BDS_GEC.ready;await BDS_3D.yukle()});
  // masallar
  {const t=await E(p,()=>{const o={};for(const id of ['bobo','dino_vadi','pip_dogum']){const t=TALES.find(x=>x.id===id);o[id]=t&&{n:t.scenes.length,q:t.scenes.filter(s=>s.q).length,ok:t.scenes.every(s=>byId(s.p)),bg:BDS_3D.MASAL[id],tier:t.tier||'',ayi:/ayıcık|the bear/i.test(JSON.stringify(t)),title:t.title}}return o});
    if(!t.bobo||t.bobo.title!=='Paylaşan Umi'||t.bobo.ayi||t.bobo.bg!=='orman-piknigi')fail('Paylaşan Umi: '+JSON.stringify(t.bobo));
    for(const [id,bg] of [['dino_vadi','dinozor-vadisi'],['pip_dogum','dogum-gunu']]){const x=t[id];if(!x){fail('masal yok: '+id);continue}if(x.n!==4||!x.ok||x.q<1)fail(id+': sahne/soru '+JSON.stringify(x));if(x.bg!==bg)fail(id+': 3D sahne bağlı değil');if(!x.tier)fail(id+': tier etiketi yok')}
    await E(p,()=>__t.show('tales'));await W(p,400);await E(p,()=>openTale('dino_vadi','read'));await p.waitForSelector('#tlStage img.t3d',{timeout:8000}).catch(()=>fail('Dinozor Vadisi masalında 3D sahne yok'));
    if(!(await E(p,()=>/zeminler\/yesil-vadi/.test((document.querySelector('#tlStage img.t3d')||{}).src||''))))fail('Dinozor Vadisi yanlış sahne');await E(p,()=>stopSpeech())}
  // karakter kelimeleri + dost kartı
  await E(p,()=>__t.show('journey'));await p.waitForSelector('#k3d [data-c3d="firinci-ayi"]',{timeout:10000});await W(p,1500);/* ekran bugünkü durağa kayarken dokunma */await E(p,()=>document.querySelector('#k3d [data-c3d="firinci-ayi"]').scrollIntoView({block:'center',inline:'center'}));await W(p,300);
  const kel=[];for(let i=0;i<3;i++){await open.clr(p);await p.click('#k3d [data-c3d="firinci-ayi"]',{force:true});await W(p,250);kel.push(await open.said(p))}
  if(!/bread/.test(kel[0])||!/Baker Bear/.test(kel[0]))fail('ilk dokunuş merhaba + bread değil: '+kel[0]);if(!/cake/.test(kel[1]))fail('ikinci kelime cake değil: '+kel[1]);if(!/cookie/.test(kel[2]))fail('üçüncü kelime cookie değil: '+kel[2]);
  {const d=await E(p,()=>({dost:(__t.P.at40&&__t.P.at40.dost['firinci-ayi'])||[],h:Object.keys(__t.P.heardT||{}).filter(k=>/bread|cake|cookie/.test(k)).length+JSON.stringify(__t.P.heard||{}).match(/bread|cake|cookie/g)?.length}));
    if(d.dost.length!==3)fail('Fırıncı Ayı\'nın 3 kelimesi kaydedilmedi: '+JSON.stringify(d.dost))}
  await W(p,1800);await E(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForSelector('#hzDost',{timeout:8000}).catch(()=>fail('Hazinem\'de Kasaba Dostlarım yok'));
  if(await p.$('#hzDost')){const h=await E(p,()=>({n:document.querySelectorAll('#hzDost .hzd-k').length,on:[...document.querySelectorAll('#hzDost .hzd-k.on')].map(x=>x.getAttribute('aria-label')),t:document.querySelector('#hzDost .hzd-h').textContent}));
    if(h.n!==9)fail('9 dost kartı yok: '+h.n);if(h.on.length!==1||!/Fırıncı/.test(h.on[0]))fail('Fırıncı Ayı kartı açılmadı: '+JSON.stringify(h.on));if(!/1\/9/.test(h.t))fail('sayaç 1/9 değil: '+h.t)}
  // kasaba turu
  await E(p,()=>__t.show('journey'));await p.waitForSelector('#k3dTur',{timeout:8000}).catch(()=>fail('Kasaba turu düğmesi yok'));
  if(await p.$('#k3dTur')){if(await boy(p,'#k3dTur')<96)fail('tur düğmesi küçük');await open.clr(p);await p.click('#k3dTur');const TUR=await E(p,()=>BDS_AT40.TUR.slice());/* Sprint 41: tur her gün farklı binalardan; denetim aynı: duraklar sırayla parlar */await W(p,3000);
    const s1=await E(p,()=>[...document.querySelectorAll('#k3d .tur-on')].map(x=>x.dataset.k3d));if(!s1.length||s1.some(x=>x!==TUR[0]))fail('turun ilk durağı parlamadı: '+s1.join()+' / '+TUR[0]);
    await W(p,3400);const s2=await E(p,()=>[...new Set([...document.querySelectorAll('#k3d .tur-on')].map(x=>x.dataset.k3d))]);if(s2.join()!==TUR[1])fail('turun ikinci durağı parlamadı: '+s2.join()+' / '+TUR[1]);
    {const ad=await E(p,t=>t.map(id=>BDS_3D.manifest().sahneler.find(s=>s.id===id).en),TUR);const sd=await open.said(p);if(!/Story Town/.test(sd)||!sd.includes(ad[0])||!sd.includes(ad[1]))fail('tur konuşmadı: '+sd.slice(0,160))}
    await p.click('[data-k3d="garaj-tilki"]');await W(p,1200);if(await E(p,()=>document.querySelectorAll('#k3d .tur-on').length))fail('binaya dokununca tur durmadı')}
  await p.close();
  // 3 yaş: tur düğmesi büyük, binalar resimli büyük düğmelerde parlar
  {const q=await open({b,U,errs,age:3,noHide:true});await E(q,async()=>{await BDS_GEC.ready;__t.show('journey')});await q.waitForSelector('#k3dTur',{timeout:10000}).catch(()=>fail('3 yaşta tur yok'));
    if(await q.$('#k3dTur')){if(await boy(q,'#k3dTur')<96)fail('3 yaşta tur düğmesi küçük');await q.click('#k3dTur');await W(q,3000);if(!(await q.$('#k3d .k3d-tb.tur-on')))fail('3 yaşta bina düğmesi parlamadı')}await q.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye40:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye40: tamam')})().catch(e=>{console.error(e);process.exit(1)});
