// Sprint 12 · Kelime Sandığı: Terzi & Kuaför ve Boyama ekranının üst çubuğunda günde bir sandık; rehber "Find the …!" der;
// 3–4 yaşta 2, 5–7 yaşta 3 resim (≥ 96 px); yanlışta yalnız adı söylenir; doğruda sandık açılır, yıldız gelir, o ekranda bugün bir daha çıkmaz.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  for(const age of [4,6]){const p=await open({b,U,errs,age,noHide:true,tag:age+' yaş'});
    await P(p,()=>window.BDS_APP.openTailor());await W(p,500);
    if(!(await p.$('#tailor .hdr .ks-btn'))){fail(age+' yaş: terzide sandık yok');await p.close();continue}
    const bs=await P(p,()=>{const r=document.querySelector('#tailor .ks-btn').getBoundingClientRect();return Math.min(r.width,r.height)});if(bs<64)fail('sandık düğmesi küçük: '+bs);
    await clr(p);await p.click('#tailor .ks-btn');await W(p,400);
    const n=await p.locator('#ksOv.on [data-kso]').count();if(n!==(age<=4?2:3))fail(age+' yaş seçenek sayısı: '+n);
    const sz=await P(p,()=>Math.min(...[...document.querySelectorAll('#ksOv [data-kso]')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(sz<96)fail('seçenek küçük: '+sz);
    const m=(await said(p)).match(/Find the ([^!]+)!/);if(!m){fail('soru söylenmedi');await p.close();continue}
    const ids=await P(p,en=>[...document.querySelectorAll('#ksOv [data-kso]')].map(x=>({id:x.dataset.kso,ok:x.getAttribute('aria-label')===en})),m[1]);
    const wrong=ids.find(x=>!x.ok),right=ids.find(x=>x.ok);if(!right){fail('doğru seçenek yok');await p.close();continue}
    const st0=await P(p,()=>__t.P.stars);
    if(wrong){await clr(p);await p.click(`#ksOv [data-kso="${wrong.id}"]`);await W(p,300);if(!(await said(p)))fail('yanlışta ad söylenmedi');if(!(await p.isVisible('#ksOv.on')))fail('yanlışta sandık kapandı')}
    await clr(p);await p.click(`#ksOv [data-kso="${right.id}"]`);await W(p,400);if(!/The chest is open!/.test(await said(p)))fail('açılış cümlesi yok');
    if(await P(p,()=>__t.P.stars)<=st0)fail('yıldız gelmedi');await W(p,2700);if(await p.isVisible('#ksOv.on'))fail('sandık penceresi kapanmadı');
    if(await p.$('#tailor .ks-btn'))fail('aynı gün sandık yeniden çıktı');
    await P(p,()=>window.BDS_APP.openPic('cat'));await W(p,500);if(!(await p.$('#color .hdr .ks-btn')))fail('boyamada sandık yok (ekran başına ayrı)');
    await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('kelime-sandigi: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('kelime-sandigi: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
