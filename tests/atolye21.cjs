// Sprint 21: T1 masalda kelimeye dokun (5–7; anahtar kelime resmi parlatır) / 3–4 yaşta dinlerken resme dokun, A kelime avı (masal sonu, 2 yanlışta ipucu),
// M1 hediye kitabın sonunda teşekkür çizimi → E1 göndericinin ana ekranında zarf → B Hazinem teşekkür duvarı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const U=await srv.start();const b=await chromium.launch();
  const tid=async p=>E(p,()=>{const t=TALL().find(x=>!x.ser&&x.scenes&&x.scenes.length>=3&&x.scenes.every(s=>s.w&&byId(s.w)));return t&&t.id});
  const p=await open({b,U,errs,age:6,noHide:true});
  const id=await tid(p);if(!id)fail('uygun masal yok');
  await E(p,i=>openTale(i,'listen'),id);await p.waitForSelector('#tlNarr .kws .kw',{timeout:10000});await W(p,300);
  const k=await E(p,()=>({key:document.querySelectorAll('#tlNarr .kw.key').length,tap:document.getElementById('tlNarr').classList.contains('kw-tap'),h:Math.min(...[...document.querySelectorAll('#tlNarr .kw')].map(x=>x.getBoundingClientRect().height))}));
  if(!k.tap)fail('5–7 yaşta masal kelimeleri dokunulabilir değil');if(!k.key)fail('sahnenin kelimesi işaretli değil');if(k.h<44)fail('kelime hedefi kısa '+k.h);
  await open.clr(p);await E(p,()=>document.querySelector('#tlNarr .kw.key').click());await W(p,80);if(!(await E(p,()=>document.getElementById('tlMain').classList.contains('kw-glow'))))fail('anahtar kelimede resim parlamadı');
  const kw=await E(p,()=>document.querySelector('#tlNarr .kw.key').textContent.replace(/[^A-Za-z'-]/g,'').toLowerCase());if(!(await open.said(p)).toLowerCase().includes(kw))fail('kelime söylenmedi');
  // A kelime avı
  await E(p,()=>{stopSpeech();finishTale()});await p.waitForSelector('#khBox [data-khw]',{timeout:5000}).catch(()=>fail('masal sonunda kelime avı yok'));
  if(await p.$('#khBox')){const h=await E(p,()=>BDS_AT21.hunted.k);const ws=await E(p,()=>[...document.querySelectorAll('#khBox [data-khw]')].map(x=>[x.dataset.khw,x.textContent.replace(/[^A-Za-z'-]/g,'').toLowerCase()]));
    const ck=k=>E(p,k=>document.querySelector(`[data-khw="${k}"]`).click(),k);const wr=ws.filter(x=>x[1]!==h);await ck(wr[0][0]);await ck(wr[1][0]);await W(p,100);if(!(await p.$('#khBox .kh-w.hint')))fail('2 yanlışta ipucu yok');
    await open.clr(p);await ck(ws.find(x=>x[1]===h)[0]);await W(p,100);if(!/You found it/.test(await open.said(p)))fail('kelime avında övgü yok')}
  await W(p,1500);await E(p,()=>document.querySelectorAll('#cele.on,#win.on').forEach(x=>x.classList.remove('on')));
  // M1 teşekkür çizimi (kardeşten gelen hediye kitap)
  await E(p,()=>{profiles.push({id:'kardes1',name:'Ada',age:4,av:'cat'});S.set('profiles',profiles);
    localStorage.setItem('bds_giftbook',JSON.stringify([{to:pid,from:'kardes1',fromName:'Ada',book:{id:'gift_kardes1_1',w:1,title:'My Week',tr:'Benim Haftam',cover:'cat',pages:[{pics:['star'],t:'My week.',tr:'Benim haftam.'},{pics:['cat'],t:'You colored a cat.',tr:'Bir kedi boyadın.'},{pics:['heart'],t:'What a wonderful week!',tr:'Ne güzel bir haftaydı!'}]},t:Date.now()}]));__t.save();__t.show('at7')});
  await W(p,2500);await E(p,()=>{document.querySelectorAll('#cele.on,#win.on').forEach(x=>x.classList.remove('on'))});await E(p,()=>BDS_AT7.open('kitap'));await W(p,500);await p.click('#a14My [data-kb="gift_kardes1_1"]');for(let i=0;i<5;i++){if(await p.$('#tyC'))break;await E(p,()=>document.getElementById('a14Next').click());await W(p,150)}
  if(!(await p.$('#tyC')))fail('hediye kitap sonunda teşekkür çizimi yok');else{
    const cs=await E(p,()=>Math.min(...[...document.querySelectorAll('#a14Ty button')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(cs<96)fail('teşekkür düğmeleri küçük '+cs);
    await open.clr(p);await p.click('#tySend');await W(p,100);if(!/Draw something first/.test(await open.said(p)))fail('boş çizim gönderildi');
    await p.click('[data-tyc="1"]');await E(p,()=>document.getElementById('tyC').scrollIntoView({block:'center'}));await W(p,100);const bx=await (await p.$('#tyC')).boundingBox();await p.mouse.move(bx.x+40,bx.y+40);await p.mouse.down();await p.mouse.move(bx.x+150,bx.y+120,{steps:8});await p.mouse.up();
    await p.click('#tySend');await p.waitForFunction(()=>JSON.parse(localStorage.getItem('bds_thanks')||'[]').length===1,null,{timeout:5000}).catch(()=>fail('teşekkür kaydedilmedi'));
    const T=await E(p,async()=>{const L=JSON.parse(localStorage.getItem('bds_thanks')||'[]')[0];const img=await DB.get(`ty|${L.to}|${L.t}`);return {to:L.to,img:img&&img.length}});if(T.to!=='kardes1'||!(T.img>1000))fail('teşekkür resmi yanlış: '+JSON.stringify(T));
    if(!(await p.$('#a14Ty .ty-ok')))fail('gönderildi notu yok')}
  // E1 kardeşin ana ekranında zarf → B duvar
  await E(p,()=>{__t.save();load('kardes1')});await W(p,1500);await E(p,()=>__t.show('hub'));await p.waitForSelector('#hubTy',{timeout:8000}).catch(()=>fail('teşekkür zarfı yok'));
  if(await p.$('#hubTy')){const zh=await E(p,()=>document.getElementById('hubTy').getBoundingClientRect().height);if(zh<96)fail('zarf küçük');await open.clr(p);await p.click('#hubTy');await p.waitForSelector('#tyOv:not([hidden]) img',{timeout:5000}).catch(()=>fail('teşekkür çizimi açılmadı'));
    await p.waitForFunction(()=>/thank you|teşekkür etti/.test(window.__said.join(' ')),null,{timeout:5000}).catch(()=>fail('Umi teşekkürü söylemedi'));await p.click('#tyOk');await W(p,300);if(await p.$('#hubTy'))fail('açılan zarf kalkmadı')}
  await E(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForSelector('#hzTy img',{timeout:8000}).catch(()=>fail('teşekkür duvarında resim yok'));
  // 3–4 yaş: kelimeye dokunma yok, resme dokununca kelime
  await E(p,i=>openTale(i,'listen'),id);await p.waitForSelector('#tlNarr .kws .kw',{timeout:10000});await W(p,300);
  if(await E(p,()=>document.getElementById('tlNarr').classList.contains('kw-tap')))fail('3–4 yaşta kelime düğmeleri açık');
  await open.clr(p);await E(p,()=>{stopSpeech();document.getElementById('tlMain').click()});await W(p,100);if(!(await E(p,()=>document.getElementById('tlMain').classList.contains('kw-glow'))))fail('3–4 yaşta resme dokununca parlamadı');
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye21:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye21: tamam')})().catch(e=>{console.error(e);process.exit(1)});
