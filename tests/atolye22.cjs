// Sprint 22: S22-3 Kütüphane kitabının sonunda kelime avı (5–7; Benim Haftam'da çocuğun kendi kelimeleri), A/Ç1 bulunan kelime Kelime Rafım'da büyüteçle,
// S22-4/K1 teşekkür duvarından kalp → kardeşin ana ekranında uçan kalp, B/S1 kardeş sabahı şeridi (günde bir, dokununca Umi okur ve kapanır).
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const U=await srv.start();const b=await chromium.launch();
  const p=await open({b,U,errs,age:6,noHide:true});
  await E(p,()=>__t.show('at7'));await W(p,400);await E(p,()=>Promise.all([BDS_AT14.load(),BDS_AT15.load(),BDS_AT16.load()]));
  await E(p,()=>{const d=__t.dk(),P=__t.P;P.at15=P.at15||{};P.at15.wk=[{d,k:'foto',en:'hedgehog',tr:'kirpi',a:'a_hedgehog'},{d,k:'tamir',en:'teddy bear',tr:'oyuncak ayı',a:'t_teddy'}];P.days[d]=P.days[d]||{};P.days[d].pics=['cat'];__t.save()});
  const id=await E(p,()=>BDS_AT18.myBooks()[0].id);await E(p,()=>BDS_AT7.open('kitap'));await W(p,500);await E(p,i=>document.querySelector(`#a14My [data-kb="${i}"]`).click(),id);
  for(let i=0;i<10;i++){if(await p.$('#khBox'))break;await E(p,()=>document.getElementById('a14Next').click());await W(p,150)}
  if(!(await p.$('#khBox [data-khw]')))fail('kitap sonunda kelime avı yok');else{
    const h=await E(p,()=>BDS_AT21.hunted.k);if(!['hedgehog','bear','cat'].includes(h))fail('av kelimesi çocuğun kendi kelimesi değil: '+h);
    await E(p,k=>{const b=[...document.querySelectorAll('#khBox [data-khw]')].find(x=>x.textContent.replace(/[^A-Za-z'-]/g,'').toLowerCase()===k);b.click()},h);await W(p,100);
    if(!(await E(p,k=>BDS_AT21.found().includes(k),h)))fail('bulunan kelime kaydedilmedi')}
  // Ç1 Kelime Rafım büyüteç
  await E(p,()=>{const P=__t.P;P.done=Array.from(new Set((P.done||[]).concat(['cat'])));P.at21=P.at21||{};P.at21.hw=Array.from(new Set((P.at21.hw||[]).concat(['cat'])));__t.save();__t.show('kraf')});
  await p.waitForSelector('#kraf .kr-c[data-kr="cat"]',{timeout:8000}).catch(()=>fail('Kelime Rafım açılmadı'));if(!(await p.$('#kraf .kr-c.hunted[data-kr="cat"] .kr-hunt')))fail('bulunan kelimede büyüteç yok');
  // K1 kalp
  await E(p,async()=>{profiles.push({id:'kardes1',name:'Ada',age:4,av:'cat'});S.set('profiles',profiles);const t=Date.now()-5000;await DB.put(`ty|${pid}|${t}`,'data:image/png;base64,iVBORw0KGgo=');
    localStorage.setItem('bds_thanks',JSON.stringify([{to:pid,from:'kardes1',fromName:'Ada',bk:'x',t,seen:true}]));__t.P.albTop='st';__t.save();__t.show('album')});
  await p.waitForSelector('#hzTy .ty-love',{timeout:8000}).catch(()=>fail('teşekkür duvarında kalp yok'));
  if(await p.$('#hzTy .ty-love')){const lh=await E(p,()=>{const r=document.querySelector('#hzTy .ty-love').getBoundingClientRect();return Math.min(r.width,r.height)});if(lh<96)fail('kalp düğmesi küçük '+lh);
    await open.clr(p);await p.click('#hzTy .ty-love');await W(p,150);const L=await E(p,()=>JSON.parse(localStorage.getItem('bds_love')||'[]'));if(L.length!==1||L[0].to!=='kardes1')fail('kalp kaydı yanlış: '+JSON.stringify(L));
    if(!/sent love to Ada|kalp gönderdin/.test(await open.said(p)))fail('kalpte Umi söylemedi')}
  // B kardeş sabahı (benim tarafım): kardeşin dünkü anısı
  await E(p,()=>{localStorage.setItem('bds_sibmem',JSON.stringify([{p:'kardes1',n:'Ada',k:'foto',en:'hedgehog',tr:'kirpi',a:'a_hedgehog',t:Date.now()-864e5}]));delete __t.P.at22;__t.save();__t.show('home');__t.show('hub')});
  await p.waitForSelector('#hubSib',{timeout:8000}).catch(()=>fail('kardeş sabahı şeridi yok'));
  if(await p.$('#hubSib')){if(!/Ada dün bir kirpi fotoğrafı çekti/.test(await p.textContent('#hubSib')))fail('şerit metni yanlış');await open.clr(p);await p.click('#hubSib');await W(p,1100);
    if(await p.$('#hubSib'))fail('şerit kapanmadı');await p.waitForFunction(()=>/took a photo|fotoğrafı çekti/.test(window.__said.join(' ')),null,{timeout:4000}).catch(()=>fail('şeritte Umi okumadı'));
    await E(p,()=>{__t.show('home');__t.show('hub')});await W(p,500);if(await p.$('#hubSib'))fail('aynı gün şerit yeniden çıktı')}
  // kardeşin ana ekranında uçan kalp
  await E(p,()=>{__t.save();load('kardes1')});await W(p,1500);await E(p,()=>__t.show('hub'));await p.waitForSelector('#hubLove',{timeout:8000}).catch(()=>fail('kardeşte uçan kalp yok'));
  if(await p.$('#hubLove')){const zh=await E(p,()=>document.getElementById('hubLove').getBoundingClientRect().height);if(zh<96)fail('kalp kartı küçük');await open.clr(p);await p.click('#hubLove');await W(p,1100);
    if(await p.$('#hubLove'))fail('kalp kartı kalkmadı');await p.waitForFunction(()=>/sent you love|sevgi gönderdi/.test(window.__said.join(' ')),null,{timeout:4000}).catch(()=>fail('kalpte Umi söylemedi (kardeş)'))}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye22:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye22: tamam')})().catch(e=>{console.error(e);process.exit(1)});
