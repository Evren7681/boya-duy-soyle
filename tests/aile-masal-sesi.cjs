// Sprint 8 · Aile Masal Sesi: Kayıt Stüdyosu'nda "Masal oku" → masal seç → sayfa sayfa kaydet; masal sayfası sesli okunurken telefon sesi yerine aile kaydı çalar.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
  const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const p=await open({b,U,errs,age:5,noHide:true});await p.context().grantPermissions(['microphone']);
  await P(p,()=>__t.show('parent'));await W(p,300);await p.click('#pKayitGo');await p.waitForSelector('#kayit.on .ky-box',{timeout:8000});
  await p.click('[data-kyg="masal"]');await W(p,200);if(await p.locator('#kayit [data-kyt]').count()<10)fail('masal listesi yok');
  const tid=await P(p,()=>document.querySelector('#kayit [data-kyt]').dataset.kyt);await p.click(`[data-kyt="${tid}"]`);await W(p,200);
  const cur=await P(p,()=>{const S=window.BDS_KAYIT.ST;return S.list[S.i]});if(!cur||!/1\. sayfa/.test(cur.tone)||cur.lang!=='tr')fail('masal sayfası listesi: '+JSON.stringify(cur));
  await p.click('#kyRec');await W(p,1200);await p.click('#kyRec');await W(p,900);if(!(await P(p,k=>window.BDS_APP.vrec.has(k),cur.k)))fail('masal sayfası kaydedilmedi');
  await P(p,()=>{window.__played=[];HTMLMediaElement.prototype.play=function(){window.__played.push(this.src);setTimeout(()=>this.onended&&this.onended(),30);return Promise.resolve()}});
  await P(p,t=>window.BDS_APP.sayTr(t),cur.t);await W(p,600);if(!(await P(p,()=>window.__played.some(s=>/^blob:/.test(s)))))fail('masal sayfası aile sesiyle okunmadı');
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('aile-masal-sesi: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('aile-masal-sesi: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
