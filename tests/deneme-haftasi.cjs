// Sprint 9 · Deneme haftası: ebeveyn panelinde başlat → günün sorusu (tek dokunuş) → not → "Özeti kopyala" düz metin; ağ isteği yok.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const p=await open({b,U,errs,age:5,noHide:true});const host=new URL(U).host;const dis=[];
  p.on('request',r=>{try{const h=new URL(r.url()).host;if(h&&h!==host&&!/^data:|^blob:/.test(r.url()))dis.push(r.url())}catch(e){}});
  await P(p,()=>__t.show('parent'));await W(p,400);
  if(!(await p.$('#pDeneme7 #dnStart')))fail('deneme kartı / başlat düğmesi yok');else{
    await p.click('#dnStart');await W(p,200);
    if(await p.locator('#pDeneme7 [data-dnm]').count()!==3)fail('3 cevap düğmesi yok');
    await p.click('#pDeneme7 [data-dnm="3"]');await W(p,150);
    await p.fill('#dnNot','Garajı çok sevdi');await p.click('#dnSave');await W(p,150);
    const st=await P(p,()=>{const d=__t.P.deneme;return d&&d.days[__t.dk()]});if(!st||st.m!==3||st.n!=='Garajı çok sevdi')fail('gün kaydı: '+JSON.stringify(st));
    await P(p,()=>__t.show('home'));await P(p,()=>__t.show('parent'));await W(p,300);
    if(!(await P(p,()=>document.querySelector('#pDeneme7 [data-dnm="3"]').getAttribute('aria-pressed')==='true'||document.querySelector('#pDeneme7 [data-dnm="3"]').classList.contains('on'))))fail('seçilen cevap geri yüklenmedi');
    await p.click('#dnCopy');await W(p,300);const tx=await p.inputValue('#dnOut');
    if(!/deneme özeti/.test(tx)||!/5 yaş/.test(tx))fail('özet başlığı/yaş yok: '+tx.slice(0,120));
    if(!/Garajı çok sevdi/.test(tx))fail('özette not yok');if(!tx.includes(await P(p,()=>__t.dk())))fail('özette tarih yok');
    const nm=await P(p,()=>__t.P.name||'');if(nm&&nm.length>2&&tx.includes(nm))fail('özette çocuğun adı var')}
  if(dis.length)fail('dış istek: '+dis.slice(0,3).join(', '));
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('deneme-haftasi: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('deneme-haftasi: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
