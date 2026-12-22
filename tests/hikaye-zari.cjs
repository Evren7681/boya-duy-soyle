// Sprint 12 · Hikâye Zarı: Dinle ekranında kart → üç zar (kahraman, yer, nesne) → rehber üç kelimeyi söyler, aileye ekransız masal ipucu;
// "Bir daha at" yeni üçlü; dış istek yok; düğmeler ≥ 96 px (3 yaş).
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const p=await open({b,U,errs,age:3,noHide:true});const host=new URL(U).host,dis=[];p.on('request',r=>{try{const h=new URL(r.url()).host;if(h&&h!==host)dis.push(r.url())}catch(e){}});
  const bad=await P(p,()=>{const Z=window.BDS_MEYDAN.ZAR;return Object.values(Z).flat().filter(id=>!window.BDS_APP.byId(id))});if(bad.length)fail('zarda olmayan resim: '+bad.join(','));
  await P(p,()=>window.BDS_APP.show('listen'));await W(p,400);if(!(await p.$('#zarGo'))){fail('Dinle ekranında kart yok')}else{
    await p.click('#zarGo');await W(p,300);if(!(await p.isVisible('#zar.on')))fail('zar açılmadı');
    const sz=await P(p,()=>Math.min(...[...document.querySelectorAll('#zarAt,#zarX')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(sz<96)fail('3 yaş düğme küçük: '+sz);
    await clr(p);await p.click('#zarAt');await W(p,1700);
    const t=await said(p);if(!/Tell a story together!/.test(t))fail('üç kelime söylenmedi: '+t);if(await p.locator('#zarRow .zar-p').count()!==3)fail('üç resim yok');
    if(await p.isHidden('#zarTip'))fail('aile ipucu görünmedi');const r1=await P(p,()=>JSON.stringify(Object.values(window.BDS_MEYDAN.ZR).map(x=>x.id)));
    let farkli=false;for(let i=0;i<4&&!farkli;i++){await p.click('#zarAt');await W(p,1500);farkli=(await P(p,()=>JSON.stringify(Object.values(window.BDS_MEYDAN.ZR).map(x=>x.id))))!==r1}
    if(!farkli)fail('bir daha atınca aynı üçlü');await p.click('#zarX');await W(p,200);if(await p.isVisible('#zar.on'))fail('kapanmadı')}
  if(dis.length)fail('dış istek: '+dis.slice(0,2).join(','));
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('hikaye-zari: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('hikaye-zari: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
