// Sahne bandı yedeği (.138, 2026-12-31): oda sahnesinin resmi gelmezse (çevrimdışı, eksik dosya) ekranda bozuk resim kutusu kalmaz; eski çizim görünür.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const U=await srv.start();const b=await chromium.launch();
  const p=await open({b,U,errs,age:6,noHide:true,vp:{width:390,height:844}});await p.route('**/flow-3d-v1/sahneler/tiyatro.webp',r=>r.abort());await p.evaluate(()=>BDS_GEC.ready);
  await p.evaluate(()=>__t.show('kukla'));await p.waitForTimeout(3000);
  const r=await p.evaluate(()=>{const s=document.getElementById('kukla');const boz=[...s.querySelectorAll('img')].filter(i=>i.offsetWidth&&i.complete&&!i.naturalWidth).map(i=>i.className+' '+i.getAttribute('src'));const bos=[...s.querySelectorAll('.s3d')].filter(x=>!x.querySelector('img,.c3d'));return {boz,bos:bos.length}});
  if(r.boz.length)errs.push('kukla: resmi gelmeyen bozuk kutu duruyor: '+r.boz.join(', '));if(r.bos)errs.push('kukla: içi boş sahne bandı duruyor');
  /* resim gelince bant yine görünür (yedek, iyi durumu bozmaz) */
  const q=await open({b,U,errs,age:6,noHide:true,vp:{width:390,height:844}});await q.evaluate(()=>BDS_GEC.ready);await q.evaluate(()=>__t.show('kukla'));
  await q.waitForFunction(()=>{const i=document.querySelector('#kukla > .s3d .s3d-i');return i&&i.complete&&i.naturalWidth>0},null,{timeout:20000}).catch(()=>errs.push('kukla: sahne bandı resmi gelince görünmüyor'));
  const E=errs.filter(e=>!/ERR_FAILED|tiyatro/.test(String(e))||/kukla:/.test(String(e)));await b.close();srv.stop();if(E.length){console.error('bant-yedek: HATA\n'+E.join('\n'));process.exit(1)}console.log('bant-yedek: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
