// Sprint 7 · Sadeleştir ve birleştir: tek ev (her çocuk ekranında 🏠 → ana ekran), 3–4 yaşta taşma / kilit / ebeveyn düğmesi / uzun yazı yok,
// 5–7 yaşta Oyunlar tek sıra rafla kısa, yeni çıkartma = köşede resimli rozet (okuma gerekmez).
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const vis=(p,q)=>P(p,q=>{const e=document.querySelector(q);return !!(e&&e.offsetParent&&getComputedStyle(e).visibility!=='hidden')},q);
  let p=await open({b,U,errs,age:3,noHide:true,tag:'3 yaş'});
  // tek ev
  for(const s of ['home','tales','games','atelier','listen','values','album']){await P(p,s=>__t.show(s),s);await W(p,250);
    const m=await P(p,s=>{const e=document.querySelector('#'+s+' .mapb');return e&&{go:e.dataset.go,lab:e.getAttribute('aria-label')}},s);if(!m||m.go!=='home0'||m.lab!=='Ana ekran'){fail(s+': ev düğmesi '+JSON.stringify(m));continue}
    await p.click(`#${s} .mapb`);await W(p,250);if(await P(p,()=>__t.scr)!=='hub')fail(s+': ev düğmesi ana ekrana götürmedi')}
  // 3–4 yaş temizliği
  await P(p,()=>__t.show('journey'));await W(p,500);if(await P(p,()=>document.documentElement.scrollWidth>innerWidth+1))fail('3 yaş harita yana taşıyor');
  if(await P(p,()=>[...document.querySelectorAll('#journey .jn-lk')].some(e=>e.offsetParent)))fail('3 yaşta kilit simgesi görünüyor');
  await P(p,()=>__t.show('home'));await W(p,300);for(const q of ['#home .top #toSet','#home .top #toParent','#home .top .stars'])if(await vis(p,q))fail('3 yaş Boya ekranında ebeveyn öğesi: '+q);
  await P(p,()=>__t.show('atelier'));await W(p,300);if(await vis(p,'#atelier #tip'))fail('3 yaş atölyede yazılı ipucu');
  await P(p,()=>__t.show('feel'));await W(p,300);const fz=await P(p,()=>['fCalm','fStart'].map(i=>{const r=document.getElementById(i).getBoundingClientRect();return Math.round(Math.min(r.width,r.height))}));if(fz.some(x=>x<96))fail('3 yaş duygular düğmesi küçük: '+fz);
  // çıkartma rozeti
  await P(p,()=>__t.show('hub'));await W(p,200);await P(p,()=>window.BDS_APP.stkGet('smiling_sun'));await W(p,900);
  if(!(await p.$('#stkBadge.on .stk-art svg')))fail('çıkartma rozeti resimli değil');if(/Yeni çıkartma/.test(await p.textContent('#toast').catch(()=>'')))fail('çıkartma hâlâ yazılı baloncukla');
  if(!/Yeni çıkartma/.test(await p.textContent('#stkBadge .stk-sr')))fail('ekran okuyucu metni yok');
  await p.close();
  // 5–7: Oyunlar kısa (tek sıra raflar), ebeveyn düğmeleri yerinde
  p=await open({b,U,errs,age:6,noHide:true,tag:'6 yaş'});await P(p,()=>__t.show('games'));await W(p,500);
  const h=await P(p,()=>document.getElementById('games').scrollHeight);if(h>2600)fail('Oyunlar hâlâ çok uzun: '+h);
  if(await P(p,()=>getComputedStyle(document.querySelector('#games .gm-g')).display)!=='flex')fail('oyun grupları tek sıra değil');
  await P(p,()=>__t.show('home'));await W(p,300);if(!(await vis(p,'#home .top #toParent')))fail('5–7 yaşta ebeveyn düğmesi kayboldu');
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('sadelik: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('sadelik: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
