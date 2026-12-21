// Sprint 10 · İçerik dengesi: en az 9 şarkı, 10 dinleme hikâyesi, 20 konuşma kartı; yeni şarkı ve hikâye açılıp sesli okunur; tüm resimler çözülür.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const p=await open({b,U,errs,age:5,noHide:true});
  const c=await P(p,()=>({so:SONGS.length,st:STORIES.length,tk:TALK.length,bad:[...SONGS.flatMap(s=>[s.pic,...s.lines.map(l=>l.pic)]),...STORIES.flatMap(s=>[s.cover,...s.pages.flatMap(x=>x.pics)])].filter(id=>!window.BDS_APP.byId(id)),
    dup:[SONGS,STORIES].map(a=>a.length-new Set(a.map(x=>x.id)).size).reduce((x,y)=>x+y,0)}));
  if(c.so<9)fail('şarkı sayısı: '+c.so);if(c.st<10)fail('hikâye sayısı: '+c.st);if(c.tk<20)fail('konuşma kartı: '+c.tk);
  if(c.bad.length)fail('çözülmeyen resim: '+[...new Set(c.bad)].join(','));if(c.dup)fail('yinelenen kimlik');
  await P(p,()=>__t.show('listen'));await W(p,500);
  if(!(await p.$('#songMenu [data-song="goodnight"]')))fail('yeni şarkı listede yok');
  if(!(await p.$('#storyMenu [data-story="farm"]')))fail('yeni hikâye listede yok');
  await P(p,()=>document.querySelector('#songMenu [data-song="weather"]').click());await W(p,400);await clr(p);await p.click('#sgPlay');await W(p,2500);
  if(!/Sunny, sunny|Weather Song/.test(await said(p)))fail('yeni şarkı söylenmedi: '+(await said(p)).slice(0,120));
  await P(p,()=>__t.show('listen'));await W(p,300);await clr(p);await P(p,()=>document.querySelector('#storyMenu [data-story="farm"]').click());await W(p,2500);
  if(!/Welcome to the farm|At the Farm/.test(await said(p)))fail('yeni hikâye okunmadı: '+(await said(p)).slice(0,120));
  // hareketli şarkı: hareket yazısı (data4 MOVES) görünür; eskiden app.js'teki aynı adlı liste yüzünden "undefined" yazıyordu
  await P(p,()=>__t.show('listen'));await W(p,300);await P(p,()=>document.querySelector('#actMenu [data-song="a_yoga"]').click());await W(p,300);await p.click('#sgPlay');
  let al=null;for(let k=0;k<12&&!al;k++){await W(p,600);al=await P(p,()=>{const e=document.getElementById('actL');return e?e.textContent:null})}
  if(!al||/undefined/.test(al))fail('hareketli şarkı yazısı: '+al);
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('icerik-denge: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('icerik-denge: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
