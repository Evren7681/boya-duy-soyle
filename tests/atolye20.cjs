// Sprint 20 "Kitaplar ve kelimeler": M1 Benim kitaplarım yatay sıra (okunmamış başta), K1 dokunulabilir kelimeler (5–7) / resme dokun (3–4),
// A en sevilen sayfa kapak olur, H1 kardeşe hediye kitap (kurdele, Umi haber verir; ses kaydı gitmez), B uyku ekranında haftanın kitabından bir sayfa.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const U=await srv.start();const b=await chromium.launch();
  const p=await open({b,U,errs,age:6,noHide:true});
  await E(p,()=>__t.show('at7'));await W(p,400);await E(p,()=>Promise.all([BDS_AT14.load(),BDS_AT15.load(),BDS_AT16.load()]));
  await E(p,()=>{const d=__t.dk(),P=__t.P;P.at15=P.at15||{};P.at15.wk=[{d,k:'foto',en:'hedgehog',tr:'kirpi',a:'a_hedgehog'},{d,k:'tamir',en:'teddy bear',tr:'oyuncak ayı',a:'t_teddy'}];P.days[d]=P.days[d]||{};P.days[d].pics=['cat'];
    profiles.push({id:'kardes1',name:'Ada',age:4,av:'cat'});S.set('profiles',profiles);__t.save()});
  const id=await E(p,()=>BDS_AT18.myBooks()[0].id);
  await E(p,()=>BDS_AT7.open('kitap'));await W(p,500);
  const m=await E(p,()=>{const r=document.getElementById('a14My');const cs=getComputedStyle(r);return {disp:cs.display,ox:cs.overflowX,first:r.querySelector('.a14-cov').dataset.kb}});
  if(m.disp!=='flex'||m.ox!=='auto')fail('Benim kitaplarım yatay sıra değil: '+JSON.stringify(m));if(m.first!==id)fail('okunmamış kitap başta değil');
  // K1: 2. sayfa (hedgehog) — kelimeye dokun
  await p.click(`#a14My [data-kb="${id}"]`);await W(p,300);await p.click('#a14Next');await W(p,300);
  const kw=await E(p,()=>[...document.querySelectorAll('#a14Say .a14-w')].map(x=>[x.textContent,x.classList.contains('key'),Math.round(x.getBoundingClientRect().height)]));
  if(!kw.length)fail('kelimeler dokunulabilir değil');const key=kw.findIndex(x=>x[1]);if(key<0)fail('resmin kelimesi işaretli değil: '+JSON.stringify(kw));if(kw.some(x=>x[2]<44))fail('kelime düğmesi kısa');
  await open.clr(p);await p.click(`#a14Say .a14-w.key`);await W(p,80);if(!(await E(p,()=>document.getElementById('a14Pg').classList.contains('glow'))))fail('kelimeye dokununca resim parlamadı');
  if(!/hedgehog/.test(await open.said(p)))fail('kelime söylenmedi');
  // sona kadar oku → A en sevilen sayfa
  for(let i=0;i<10;i++){if(await p.$('[data-kfv]'))break;await p.click('#a14Next').catch(()=>{});await W(p,150)}
  if(!(await p.$('[data-kfv]')))fail('kitap sonunda en sevilen sayfa sorusu yok');else{
    const fv=await E(p,()=>[...document.querySelectorAll('[data-kfv]')].map(x=>+x.dataset.kfv));await p.click(`[data-kfv="${fv[fv.length-1]}"]`);await W(p,200);
    const cv=await E(p,i=>{const b=BDS_AT18.myBooks().find(x=>x.id===i);return {fav:b.fav,cover:b.cover,art:b.coverArt}},id);if(cv.fav!==fv[fv.length-1])fail('kapak seçimi kaydedilmedi: '+JSON.stringify(cv));
    const again=await E(p,i=>BDS_AT18.myBooks().find(x=>x.id===i).fav,id);if(again!==cv.fav)fail('kapak seçimi yeniden hesaplamada kayboldu')}
  // H1 hediye
  if(!(await p.$('#a14Gf [data-gift="kardes1"]')))fail('kardeşe hediye düğmesi yok');else{
    const gh=await E(p,()=>Math.min(...[...document.querySelectorAll('#a14Gf button')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(gh<96)fail('hediye düğmesi küçük '+gh);
    await open.clr(p);await p.click('#a14Gf [data-gift="kardes1"]');await W(p,200);if(!/kind gift/.test(await open.said(p)))fail('hediyede Umi övmedi');
    const G=await E(p,()=>JSON.parse(localStorage.getItem('bds_giftbook')||'[]'));if(G.length!==1||G[0].to!=='kardes1'||!G[0].book.pages.length)fail('hediye kaydı yanlış');if(JSON.stringify(G).includes('kv|'))fail('hediyede ses kaydı var')}
  // B uyku ekranı
  await E(p,()=>__t.show('stop'));await p.waitForSelector('#stopBook',{timeout:8000}).catch(()=>fail('uyku ekranında haftanın kitabı yok'));
  if(await p.$('#stopBook')){await open.clr(p);await p.click('#stopBookSay');await W(p,200);if(!(await open.said(p)).length)fail('Umi kitaptan okumadı');if(!(await E(p,()=>document.getElementById('stopBook').classList.contains('gun-c'))))fail('uyku ritüelinde gizlenir (gun-c yok)')}
  // kardeş profiline geç: hediye kitap kurdeleli, Umi haber verir; 3–4 yaşta resme dokun
  await E(p,()=>{__t.save();load('kardes1')});await W(p,1500);await E(p,()=>{__t.show('at7')});await W(p,500);await open.clr(p);await E(p,()=>{BDS_AT7.showAll();BDS_AT7.open('kitap')});await W(p,600);
  const gid=await E(p,()=>{const c=document.querySelector('#a14My .a14-cov.gift');return c&&c.dataset.kb});if(!gid)fail('kardeşte hediye kitap rafta yok');
  await p.waitForFunction(()=>/sent you a book/.test(window.__said.join(' ')),null,{timeout:5000}).catch(()=>fail('hediye kitapta Umi haber vermedi'));
  if(gid){await p.click(`[data-kb="${gid}"]`);await W(p,300);await p.click('#a14Next');await W(p,300);
    if(await p.$('#a14Say .a14-w'))fail('3–4 yaşta kelime düğmesi çıktı');const yg=await E(p,()=>{const s=document.querySelector('#a14Pg.yg span');return s&&Math.min(s.getBoundingClientRect().width,s.getBoundingClientRect().height)});if(!(yg>=96))fail('3–4 yaşta dokunulan resim küçük/yok: '+yg);
    await open.clr(p);await E(p,()=>document.querySelector('#a14Pg span').click());await W(p,80);if(!/hedgehog/.test(await open.said(p)))fail('3–4 yaşta resme dokununca kelime söylenmedi');
    if(await p.$('#a14Mic'))fail('hediye kitapta mikrofon çıktı')}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye20:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye20: tamam')})().catch(e=>{console.error(e);process.exit(1)});
