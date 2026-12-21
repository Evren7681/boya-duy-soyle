// Sprint 9 · Masallar sadeleşti: 5–7 yaşta raflara atlama çipleri (#taRafs), çip rafa kaydırır; 3–4 yaşta çip yok.
// Hazinem: "kaç kaldı" sayacı ve "Sürprizler N/M" kesri yok.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  let p=await open({b,U,errs,age:6,noHide:true,tag:'6 yaş'});
  await P(p,()=>__t.show('tales'));await W(p,900);
  const n=await p.locator('#taRafs [data-raf]').count();if(n<3)fail('6 yaşta raf çipleri yok: '+n);
  else{const id=await P(p,()=>{const b=[...document.querySelectorAll('#taRafs [data-raf]')].pop();return b.dataset.raf});
    const t0=await P(p,i=>document.getElementById(i).getBoundingClientRect().top,id);
    await p.click(`#taRafs [data-raf="${id}"]`);await W(p,1200);
    const t1=await P(p,i=>document.getElementById(i).getBoundingClientRect().top,id);
    if(!(t1<t0-50&&t1<500))fail(`çip rafa kaydırmadı: ${Math.round(t0)} → ${Math.round(t1)}`)}
  await P(p,()=>__t.show('album'));await W(p,500);
  const tx=await P(p,()=>(document.getElementById('album')||document.body).innerText);
  if(/kaldı/i.test(tx))fail('Hazinem\'de "kaldı" sayacı var');if(/Sürprizler\s*\d+\s*\/\s*\d+/.test(tx))fail('Sürprizler kesri var');
  await p.close();
  p=await open({b,U,errs,age:3,noHide:true,tag:'3 yaş'});await P(p,()=>__t.show('tales'));await W(p,900);
  if(await p.$('#taRafs'))fail('3 yaşta raf çipleri var');
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('masallar-sade: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('masallar-sade: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
