// Sprint 9 · Aile Telsizi: ebeveyn panelinde sesli mesaj kaydı → çocuk ana ekranında 💌 zarf + "You have a message!" → dokununca kayıt çalar → dinlenince zarf kaybolur.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
  const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const p=await open({b,U,errs,age:4,noHide:true,time:new Date(2026,11,23,10,15)});await p.context().grantPermissions(['microphone']);
  if(await p.$('#telZarf'))fail('mesaj yokken zarf var');
  await P(p,()=>__t.show('parent'));await W(p,300);if(!(await p.$('#pTelsiz #telRec')))fail('telsiz kartı yok');
  await p.click('#telRec');await W(p,1300);await p.click('#telRec');await W(p,1000);
  const T=await P(p,()=>__t.P.telsiz);if(!T||!T.k)fail('mesaj kaydedilmedi');
  if(!(await p.$('#telPlay')))fail('Dinle düğmesi yok');
  await clr(p);await P(p,()=>__t.show('hub'));await W(p,900);
  if(!(await p.isVisible('#telZarf')))fail('ana ekranda zarf yok');else{
    if(!/You have a message!/.test(await said(p)))fail('mesaj duyurusu söylenmedi');
    const sz=await P(p,()=>{const r=document.getElementById('telZarf').getBoundingClientRect();return Math.min(r.width,r.height)});if(sz<96)fail('3–4 yaş için zarf küçük: '+sz);
    await P(p,()=>{window.__played=[];HTMLMediaElement.prototype.play=function(){window.__played.push(this.src);setTimeout(()=>this.onended&&this.onended(),40);return Promise.resolve()}});
    await p.click('#telZarf',{force:true});await W(p,700);
    if(!(await P(p,()=>window.__played.some(s=>/^blob:/.test(s)))))fail('zarf mesajı çalmadı');
    if(!(await P(p,()=>__t.P.telsiz&&__t.P.telsiz.heard)))fail('dinlendi işaretlenmedi');
    if(await p.$('#telZarf'))fail('dinledikten sonra zarf kaybolmadı')}
  await clr(p);await P(p,()=>__t.show('home'));await P(p,()=>__t.show('hub'));await W(p,900);if(/You have a message!/.test(await said(p)))fail('dinlenen mesaj yeniden duyuruldu');
  await P(p,()=>__t.show('parent'));await W(p,300);if(!/dinledi/.test(await p.textContent('#pTelsiz')))fail('ebeveyn "dinledi" görmüyor');
  await p.click('#telDel');await W(p,200);if(await P(p,()=>!!__t.P.telsiz))fail('mesaj silinmedi');
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('aile-telsizi: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('aile-telsizi: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
