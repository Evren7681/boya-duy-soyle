// Sprint 6 · Aile Kartpostalı: ebeveyn panelinde günün resmi + bugünün kelimesi + rehber tek görselde; telefonun kendi paylaşımı (navigator.share),
// yoksa indirme. Sunucuya istek gitmez; çocuk ekranlarında paylaşım düğmesi yok.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  let p=await open({b,U,errs,age:6,noHide:true,tag:'6 yaş'});const reqs=[];p.on('request',r=>{if(!r.url().startsWith(U)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))reqs.push(r.url())});
  if(/Paylaş|Kartpostal/.test(await P(p,()=>document.getElementById('hub').innerText)))fail('çocuk ana ekranında paylaşım var');
  await P(p,()=>{const d=__t.P.days[__t.dk()]||(__t.P.days[__t.dk()]={});d.words=['cat'];__t.save();__t.show('parent')});await W(p,400);
  if(!(await p.$('#pPost #pPostGo')))fail('ebeveyn panelinde kartpostal yok');
  await p.click('#pPostGo');await p.waitForSelector('#pPostOut .post-prev',{timeout:8000}).catch(()=>fail('kartpostal oluşmadı'));
  const im=await P(p,()=>{const i=document.querySelector('#pPostOut .post-prev');return i&&{src:i.src.slice(0,23),w:i.naturalWidth,h:i.naturalHeight}});
  if(!im||im.src!=='data:image/jpeg;base64,'||im.w!==900||im.h!==1125)fail('kartpostal görseli: '+JSON.stringify(im));
  if(!(await p.$('#pPostDl[download]')))fail('indirme bağlantısı yok');
  await P(p,()=>{window.__sh=null;navigator.canShare=()=>true;navigator.share=o=>{window.__sh=o.files&&o.files[0]&&o.files[0].type;return Promise.resolve()}});
  await p.click('#pPostShare');await W(p,500);if(await P(p,()=>window.__sh)!=='image/jpeg')fail('telefon paylaşımı çağrılmadı');
  if(reqs.length)fail('dış istek: '+reqs.slice(0,3));
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('kartpostal: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('kartpostal: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
