// Sprint 1 · Pasif düğmeler görsel olarak pasif: kurulumda rehber seçilmeden "Başlayalım!" soluk ve basılamaz; seçince etkin görünür.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const p=await open({b,U,errs,age:6,noHide:true});
  await p.evaluate(()=>{openWizard();wz.i=wz.seq.indexOf(8);wz.m='';wzRender()});await p.waitForTimeout(300);
  const st=()=>p.evaluate(()=>{const x=document.getElementById('wzOk');if(!x)return null;const s=getComputedStyle(x);return {dis:x.disabled,op:+s.opacity,sh:s.boxShadow}});
  let a=await st();if(!a)fail('rehber adımında Başlayalım yok');else{if(!a.dis)fail('rehber seçilmeden Başlayalım etkin');if(!(a.op<=0.6))fail('pasif Başlayalım soluk değil: opacity '+a.op);if(a.sh&&a.sh!=='none')fail('pasif düğmede gölge var')}
  await p.click('#wzBody [data-m="umi"]');await p.waitForTimeout(300);a=await st();if(!a||a.dis||a.op<0.95)fail('rehber seçilince Başlayalım etkin görünmüyor: '+JSON.stringify(a));
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('pasif-dugme: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('pasif-dugme: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
