// Sprint 42: masalda "Sen söyle" (#tlSoyle, ortak BDS_SOYLE.kutu), haftalık raporda kasaba (weekText + #wkKas),
// akşam ritüelinde bugünün kasaba kelimesi (#ritK3d), kardeşe dost hediyesi (Hazinem #hzGon → kardeşin ana ekranı #hubHed).
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const R=path.join(__dirname,'..');
  {if(!/'atolye41\.js','atolye42\.js'/.test(fs.readFileSync(path.join(R,'gec.js'),'utf8')))fail('atolye42.js atolye41\'den hemen sonra yüklenmiyor');
    for(const f of ['sw.js','tools/build.mjs'])if(!fs.readFileSync(path.join(R,f),'utf8').includes("'atolye42.js'"))fail(f+' atolye42.js\'i içermiyor');
    const a41=fs.readFileSync(path.join(R,'atolye41.js'),'utf8'),a42=fs.readFileSync(path.join(R,'atolye42.js'),'utf8');
    if((a41+a42).split('sayCheck(').length-1!==1)fail('Sen söyle kodu tek yerde değil (sayCheck birden çok yerde)')}
  const U=await srv.start();const b=await chromium.launch();
  const boy=(p,s)=>E(p,q=>{const e=document.querySelector(q);if(!e)return 0;const r=e.getBoundingClientRect();return Math.min(r.width,r.height)},s);
  const sahte=p=>E(p,()=>{micOn=true;window.webkitSpeechRecognition=window.SpeechRecognition=class{start(){setTimeout(()=>{this.onresult&&this.onresult({results:[[{transcript:window.__srSay}]]});this.onend&&this.onend()},50)}stop(){}abort(){}}});
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,async()=>{await BDS_GEC.ready;await BDS_3D.yukle()});await sahte(p);
  // 1 masalda Sen söyle
  {const id=await E(p,()=>{const t=TALL().find(x=>!x.ser&&x.scenes&&x.scenes.length>=3&&x.scenes.every(s=>s.w&&byId(s.w)));return t&&t.id});if(!id)fail('uygun masal yok');
    await E(p,i=>openTale(i,'listen'),id);await p.waitForSelector('#tlNarr .kws .kw.key',{timeout:10000}).catch(()=>fail('masalda anahtar kelime yok'));await W(p,300);
    if(await p.$('#tlSoyle'))fail('Sen söyle dokunmadan çıktı');
    await E(p,()=>document.querySelector('#tlNarr .kw.key').click());await W(p,200);
    const w=await E(p,()=>byId(tl.list[tl.i].s.w));
    if(!(await p.$('#tlSoyleB')))fail('masalda Sen söyle çıkmadı');else{
      if(!(await p.textContent('#tlSoyleB')).includes(w.en))fail('masalda Sen söyle kelimesi yanlış');if(await boy(p,'#tlSoyleB')<56)fail('masal Sen söyle düğmesi küçük');
      await E(p,x=>{window.__srSay=x},w.en);await open.clr(p);await p.click('#tlSoyleB');await W(p,500);
      if(!(await E(p,i=>((__t.P.saidT||{})[i]||{}).st>=2,w.id)))fail('masalda söylenen kelime deftere yazılmadı');
      if(!(await open.said(p)).includes('Yes! '+w.en))fail('masalda Umi sevinmedi');
      await E(p,()=>{window.__srSay='zzzz'});await p.click('#tlSoyleB');await W(p,500);if(/✗|❌/.test(await p.textContent('#tlSoyleO')))fail('masalda yanlışta çarpı var');
      await E(p,()=>nextTale&&document.querySelector('#tlNext')&&document.querySelector('#tlNext').click());await W(p,600);
      if(await E(p,()=>tl.i)>0&&await p.$('#tlSoyle'))fail('sayfa değişince eski Sen söyle kaldı')}}
  // kasaba: 3 dokunuş + Sen söyle (bugün)
  await E(p,()=>__t.show('journey'));await p.waitForSelector('#k3d [data-c3d="firinci-ayi"]',{timeout:10000});
  await E(p,()=>{window.__srSay='bread'});await p.locator('#k3d [data-c3d="firinci-ayi"]').scrollIntoViewIfNeeded();await W(p,900);await p.click('#k3d [data-c3d="firinci-ayi"]',{force:true});await W(p,300);await p.click('#k3dSb');await W(p,500);
  for(let i=0;i<2;i++){await p.click('#k3d [data-c3d="firinci-ayi"]',{force:true});await W(p,300)}
  // 3 haftalık rapor
  {if(!/henüz oynamadı/.test(await E(p,()=>weekText()))||/Kasabada/.test(await E(p,()=>weekText())))fail('hiç oynamadığı haftada kasaba cümlesi eklendi');
    await E(p,()=>{day().sec=300;__t.save()});const t=await E(p,()=>weekText());if(!/Kasabada 1 dostla tanıştı, 3 kelime duydu, 1 tanesini kendi söyledi\./.test(t))fail('weekText kasaba cümlesi: '+t);
    await E(p,()=>{const L=__t.P.at41.log;L.unshift({t:Date.now()-9*864e5,id:'umi',i:0});__t.save()});
    await E(p,()=>{localStorage.setItem('bds_pkat','{}');__t.show('parent')});await p.waitForSelector('#wkKas',{timeout:8000}).catch(()=>fail('haftalık raporda Kasabada satırı yok'));
    if(await p.$('#wkKas')){const k=await p.textContent('#wkKas');if(!/1 dost · 3 kelime duydu · 1 kelimeyi kendi söyledi/.test(k)||!/geçen hafta 1 kelime/.test(k))fail('Kasabada satırı: '+k)}}
  // B kardeşe dost hediyesi
  const PID=await E(p,()=>pid);
  {await E(p,()=>{profiles[0].name='Can';profiles.push({id:'p2',name:'Ela',age:4,av:'cat'});S.set('profiles',profiles);__t.P.albTop='st';__t.save();__t.show('album')});
    await p.waitForSelector('#hzGon .hzg-b',{timeout:8000}).catch(()=>fail('Hazinem kardeşe gönder yok'));
    if(await p.$('#hzGon .hzg-b')){if(await boy(p,'#hzGon .hzg-b')<56)fail('kardeşe gönder düğmesi küçük');if(!/Ela için/.test(await p.textContent('#hzGon')))fail('kardeş adı yok');
      await open.clr(p);await p.click('#hzGon .hzg-b');await W(p,200);if(!/Ela için bir dost seç/.test(await open.said(p)))fail('seçim istemedi');
      await open.clr(p);await p.click('#hzDost .hzd-k.on',{force:true});await W(p,300);const sd=await open.said(p);if(/Yum yum/.test(sd))fail('gönderirken tekerleme de çaldı');
      const x=await E(p,()=>JSON.parse(localStorage.getItem('bds_dosthed')||'{}').p2);if(!x||x.id!=='firinci-ayi'||x.nm!=='Can')fail('hediye kaydı: '+JSON.stringify(x));
      if(!/Hazır! Ela açınca görecek: Fırıncı Ayı/.test(await p.textContent('#hzgS')))fail('hazır mesajı yok');
      await open.clr(p);await p.click('#hzDost .hzd-k.on',{force:true});await W(p,300);if(!/Yum yum/.test(await open.said(p)))fail('gönderdikten sonra tekerleme geri gelmedi')}
    await E(p,()=>{__t.save();load('p2');__t.save();__t.show('hub')});await p.waitForSelector('#hubHed',{timeout:8000}).catch(()=>fail('kardeşin ana ekranında dost hediyesi yok'));
    if(await p.$('#hubHed')){const t=await p.textContent('#hubHed');if(!/Can sana bir dost gönderdi/.test(t)||!/Fırıncı Ayı/.test(t)||!/bread/.test(t))fail('hediye kartı: '+t);if(await boy(p,'#hubHed')<96)fail('hediye kartı 96 px değil (3–4 yaş)');
      await open.clr(p);await p.click('#hubHed');await W(p,300);if(!/Can sent you a friend: Baker Bear/.test(await open.said(p)))fail('hediye söylenmedi');
      await W(p,2000);if(await p.$('#hubHed'))fail('hediye dokununca kapanmadı');if(!(await E(p,()=>(JSON.parse(localStorage.getItem('bds_dosthed')||'{}').p2||{}).dn)))fail('hediye işaretlenmedi');
      await E(p,()=>BDS_AT42.hubHed());if(await p.$('#hubHed'))fail('dinlenen hediye yeniden çıktı')}
    // 3–4 yaşta (Ela) gönderme yok
    await E(p,()=>__t.show('album'));await W(p,1200);if(await p.$('#hzGon'))fail('3–4 yaşta kardeşe gönder çıktı');
    // selam kapalıysa hediye yok
    await E(p,()=>{localStorage.setItem('bds_selamoff','1');const L=JSON.parse(localStorage.getItem('bds_dosthed')||'{}');L.p2=L.p2||{from:'p1',nm:'Can',id:'firinci-ayi'};L.p2.dn=0;L.p2.t=Date.now();localStorage.setItem('bds_dosthed',JSON.stringify(L));__t.show('hub')});await W(p,1000);
    if(await p.$('#hubHed'))fail('selam kapalıyken hediye çıktı')}
  await E(p,i=>{localStorage.removeItem('bds_selamoff');__t.save();load(i);__t.save()},PID);
  // A akşam ritüeli: bugünün kasaba kelimesi
  {await E(p,()=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'));const P=__t.P,d=day();const n=Date.now();P.heardT={star:n-1000};P.saidT={apple:{n:1,t:n-500,st:0}};d.words=['cat','star'];P.limit=10;d.sec=10*60;P.ritD='';__t.save()});
    await E(p,()=>__t.show('journey'));await W(p,1200);
    if(await E(p,()=>__t.scr)!=='stop'||await p.isHidden('#stopRit'))fail('ritüel açılmadı');else{
      for(const id of ['pajamas','blanket','dim_lamp']){await p.click(`#ritSteps [data-rit="${id}"]`,{force:true});await W(p,250)}
      await p.waitForSelector('#ritK3d',{timeout:6000}).catch(()=>fail('akşam kelimelerinde kasaba kartı yok'));
      if(await p.$('#ritK3d')){const t=await p.textContent('#ritK3d');if(!/Fırıncı Ayı bugün sana “cookie” dedi/.test(t))fail('akşam kasaba kartı: '+t);if(await boy(p,'#ritK3d')<96)fail('akşam kasaba kartı küçük');
        await open.clr(p);await p.click('#ritK3d',{force:true});await W(p,200);if(!/Baker Bear said: cookie/.test(await open.said(p)))fail('akşam kartı söylemedi')}}
  }
  await p.close();
  // 3 yaş: masalda Sen söyle yok
  {const q=await open({b,U,errs,age:3,noHide:true});await E(q,async()=>{await BDS_GEC.ready});await sahte(q);
    const id=await E(q,()=>{const t=TALL().find(x=>!x.ser&&x.scenes&&x.scenes.length>=3&&x.scenes.every(s=>s.w&&byId(s.w)));return t&&t.id});await E(q,i=>openTale(i,'listen'),id);await q.waitForSelector('#tlNarr .kws .kw',{timeout:10000});await W(q,300);
    await E(q,()=>{const k=document.querySelector('#tlNarr .kw.key');if(k)k.click()});await W(q,300);if(await q.$('#tlSoyle'))fail('3 yaşta masalda Sen söyle çıktı');await q.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye42:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye42: tamam')})().catch(e=>{console.error(e);process.exit(1)});
