// Sprint 5 testleri için ortak açılış: saat sabit (page.clock), konuşma kaydı, iç işlevler (__t), sihirbaz → ana ekran.
const {chromium}=require('playwright');
module.exports=async function(o){const b=o.b,errs=o.errs;const cx=await b.newContext({viewport:o.vp||{width:390,height:844},serviceWorkers:'block'});const p=await cx.newPage();
  p.on('pageerror',e=>errs.push('JS'+(o.tag?' ('+o.tag+')':'')+': '+e.message));
  await p.clock.install({time:o.time||new Date(2026,11,20,10,15)});
  await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}});
  await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,save,dk,prof,get scr(){return scr},get P(){return P}}}')})});
  await p.goto(o.U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${o.age||6}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${o.age||6}"]`);await p.click('#wzSkip');await p.click(`#wzBody [data-m="${o.guide||'umi'}"]`);/* Sprint 37: sabit 1300 ms yerine sihirbaz bitip ana ekran açılınca devam (en çok 4 sn), sonra 300 ms ilk çizim */await p.waitForFunction(()=>typeof wz!=='undefined'&&wz.fin&&window.__t&&__t.scr&&__t.scr!=='wizard',null,{timeout:4000}).catch(()=>{});await p.waitForTimeout(300);
  if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));
  if(o.noHide)await p.evaluate(()=>{__t.P.hideD=__t.dk();__t.save();window.BDS_KABUK.renderHub()});
  await p.waitForTimeout(700);return p};
module.exports.said=p=>p.evaluate(()=>window.__said.join(' | '));
module.exports.clr=p=>p.evaluate(()=>{window.__said.length=0});
