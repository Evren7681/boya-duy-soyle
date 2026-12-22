// Sprint 14 · Keşif Odaları (Paket 73–87): Oyunlar'da kart → 15 oda (sahne resmi) → her odada kelime rafları (dokununca İngilizcesi);
// Masal Kurucu'da kahraman + yer + eşya seçilir, kısa masal yazılır ve okunur; 82/85/86/87'nin tarayıcı konuşma işlevleri dönüştürmede çıkarılmış.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  {const s=require('fs').readFileSync(require('path').join(__dirname,'..','studio-paketler-4.js'),'utf8');if(/speechSynthesis/.test(s))fail('kit dosyasında tarayıcı konuşma erişimi kaldı');}
  const p=await open({b,U,errs,age:6,noHide:true});
  await P(p,()=>window.BDS_APP.show('games'));await p.waitForFunction(()=>!!window.BDS_PACK87,null,{timeout:9000}).catch(()=>fail('73–87 kitleri yüklenmedi'));await W(p,600);
  const bad=await P(p,()=>{const out=[];for(let n=73;n<=87;n++){const K=window['BDS_PACK'+n];if(!K){out.push(n+' yok');continue}const fns=Object.keys(K).filter(k=>/^render/.test(k)&&!/Stage|Canvas|Porthole|Wheel(?!Slice)/.test(k));let ok=0;
    for(const f of fns)for(const a of Object.values(K).filter(v=>Array.isArray(v)&&v[0]&&v[0].id))for(const x of a){let s='';try{s=K[f](x.id)}catch(e){}if(typeof s==='string'&&/^\s*<svg[\s>]/.test(s))ok++}if(ok<6)out.push(n+': '+ok)}return out});
  if(bad.length)fail('kit çizimleri: '+bad.join(', '));
  if(!(await p.$('#k3OdaGo'))){fail('Oyunlar ekranında Keşif Odaları kartı yok')}else{
    await p.click('#k3OdaGo');await W(p,400);const n=await p.locator('#k3Oda.on [data-k3oda]').count();if(n!==15)fail('oda sayısı: '+n);
    const sz=await P(p,()=>Math.min(...[...document.querySelectorAll('#k3Oda [data-k3oda]')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(sz<96)fail('oda düğmesi küçük: '+sz);
    for(let k=73;k<=87;k++){await P(p,k=>document.querySelector(`#k3Oda [data-k3oda="${k}"]`).click(),k);await W(p,250);
      if(!(await p.$('#k3Oda .k3-banner svg')))fail(k+': sahne yok');if(!(await p.$('#k3OdaIc .k3-w')))fail(k+': kelime rafı yok');
      await P(p,()=>document.querySelector('[data-k3odageri]').click());await W(p,150)}
    await P(p,()=>document.querySelector('#k3Oda [data-k3oda="76"]').click());await W(p,300);await clr(p);await p.click('#k3OdaIc .k3-w');await W(p,300);if(!(await said(p)))fail('veteriner kelimesi söylenmedi');
    await P(p,()=>document.querySelector('[data-k3odageri]').click());await W(p,150);await P(p,()=>document.querySelector('#k3Oda [data-k3oda="74"]').click());await W(p,300);
    await p.click('#k3Kur [data-k3kur="p"][data-id="place_star_forest"]');await clr(p);await p.click('#k3KurGo');await W(p,400);
    const t=await p.textContent('#k3KurOut');if(!/Star Forest/.test(t))fail('masal seçilen yerle kurulmadı: '+t.slice(0,80));if(!/Star Forest/.test(await said(p)))fail('masal okunmadı');
    await p.click('[data-k3odax]');await W(p,200);if(await p.isVisible('#k3Oda.on'))fail('kapanmadı')}
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('kesif-odalari: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('kesif-odalari: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
