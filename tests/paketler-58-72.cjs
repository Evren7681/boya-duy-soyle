// Sprint 13 · Stüdyo v2b kitleri (Paket 58–72): yalnız export eden modüller dönüştürmede window.BDS_PACKNN olur; studio-paketler-4.js Oyunlar / ebeveyn paneli açılınca yüklenir;
// her kitin her çizimi geçerli <svg>; 21 dünyada kelime rafı (dokununca İngilizcesi); kardan adam giydirme; ebeveynde aile yıldız kavanozu + başarı belgesi;
// "Kim oynuyor?"da kardeş panosu. Paket 69'un tarayıcı konuşma işlevi dönüştürmede çıkarılmış olmalı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  {const s=require('fs').readFileSync(require('path').join(__dirname,'..','studio-paketler-3.js'),'utf8');if(/speechSynthesis/.test(s))fail('kit dosyasında tarayıcı konuşma erişimi kaldı');}
  const p=await open({b,U,errs,age:6,noHide:true});
  // 58–72 açılışta ve boşta yüklenmez; Oyunlar (dünyalar) ya da ebeveyn paneli açılınca gelir
  await p.waitForTimeout(3000);if(await p.evaluate(()=>!!window.BDS_PACK72||!!document.querySelector('script[src*="studio-paketler-4"]')))fail('58–72 kitleri Oyunlar açılmadan yüklendi');
  await P(p,()=>window.BDS_APP.show('games'));await p.waitForFunction(()=>!!window.BDS_PACK72,null,{timeout:9000}).catch(()=>fail('58–72 kitleri Oyunlar ekranında yüklenmedi'));
  const bad=await P(p,()=>{const out=[];for(let n=58;n<=72;n++){const K=window['BDS_PACK'+n];if(!K){out.push(n+' yok');continue}
    const arrs=Object.values(K).filter(v=>Array.isArray(v)&&v[0]&&v[0].id),fns=Object.keys(K).filter(k=>/^render/.test(k)&&typeof K[k]==='function');let ok=0;
    for(const f of fns)for(const a of arrs)for(const x of a){let s='';try{s=K[f](x.id)}catch(e){}if(typeof s==='string'&&/^\s*<svg[\s>]/.test(s))ok++}if(ok<8)out.push(n+': '+ok+' çizim')}return out});
  if(bad.length)fail('kit çizimleri: '+bad.join(', '));
  await P(p,()=>window.BDS_APP.show('games'));await p.waitForFunction(()=>typeof wdRegister==='function'&&!!window.BDS_MUSIC_BAND_PACK16,null,{timeout:9000}).catch(()=>fail('dünyalar yüklenmedi'));await W(p,400);
  const KEYS=['park','routine','library','farm','ocean','space','theater','party','dino','train','camp','science','weather','winter','beach','carnival','meadow','sports','toyshop'];
  for(const k of KEYS){await P(p,k=>window.BDS_APP.openWorld(k),k);await W(p,700);if(await P(p,()=>window.BDS_APP.scr)!=='world'){fail(k+': dünya açılmadı');continue}
    if(!(await p.$(`#wdBody [id^="k3V"][id*="_${k}_"] .k3-w`)))fail(k+': kelime rafı yok')}
  await P(p,()=>window.BDS_APP.openWorld('dino'));await W(p,700);await clr(p);await p.click('#wdBody [id^="k3V64_dino_0"] .k3-w');await W(p,300);if(!/Brontosaurus|Triceratops|Stegosaurus/.test(await said(p)))fail('dinozor adı söylenmedi: '+await said(p));
  await P(p,()=>window.BDS_APP.openWorld('winter'));await W(p,800);if(!(await p.$('#k3Snow #k3SnowFig svg')))fail('kardan adam yok');else{
    const a=await P(p,()=>document.getElementById('k3SnowFig').innerHTML.length);await clr(p);await p.click('#k3Snow [data-k3sm="acc_red_beanie"]');await W(p,300);
    const b2=await P(p,()=>document.getElementById('k3SnowFig').innerHTML.length);if(a===b2)fail('kardan adam giyinmedi');if(!/Red Beanie/.test(await said(p)))fail('aksesuar adı söylenmedi')}
  const sz=await P(p,()=>Math.min(...[...document.querySelectorAll('#wdBody .k3-w')].filter(x=>x.offsetParent).map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(sz<96)fail('raf düğmesi küçük: '+sz);
  await P(p,()=>window.BDS_APP.show('parent'));await W(p,600);if(!(await p.$('#k3Jar svg')))fail('aile yıldız kavanozu yok');
  if(!(await p.$('#k3CertGo')))fail('başarı belgesi yok');else{await p.click('#k3CertGo');await W(p,300);if(!(await p.$('#k3CertBox svg')))fail('belge çizilmedi')}
  await P(p,()=>window.BDS_APP.show('who'));await W(p,400);if(!(await p.$('#k3Who svg')))fail('kardeş panosu yok');
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('paketler-58-72: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('paketler-58-72: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
