// Sprint 1 · Ortak 🔊 TR / 🔊 EN düğme çifti: ana ekran selam kartı, boyama bitti kartı, masal sayfası, Masal Kurucu, Sofra kartı.
// TR Türkçeyi, EN İngilizceyi okur; basılan düğme parlar; 3–4 yaşta düğmeler ≥ 96 px (proje kuralı); masalda EN kelime kelime okumayı korur.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const cift=async(p,kap,ad)=>{const n=await P(p,k=>document.querySelectorAll(k+' .bil .bil-b').length,kap);if(n<2){fail(ad+': TR/EN çifti yok ('+n+')');return false}return true};
  for(const age of [6,4]){const p=await open({b,U,errs,age,noHide:true});
    // 1) ana ekran selam kartı
    await P(p,()=>show('hub'));await W(p,500);
    if(await cift(p,'#hubHi .hub-hi','ana ekran')){await clr(p);await p.click('#hubHi .hub-hi .bil-tr');await W(p,250);const s1=await said(p);if(!/[ğüşıöçĞÜŞİÖÇ]|Merhaba|Günaydın|akşam|gece/i.test(s1))fail(age+'y ana ekran TR Türkçe okumadı: '+s1);
      if(!(await P(p,()=>{const x=document.querySelector('#hubHi .hub-hi .bil-tr');window.__said.length=0;const ss=speechSynthesis.speak;speechSynthesis.speak=u=>{window.__said.push(u.text)};x.click();const on=x.classList.contains('on');speechSynthesis.speak=ss;return on})))fail(age+'y basılan TR düğmesi parlamadı');
      await clr(p);await p.click('#hubHi .hub-hi .bil-en');await W(p,250);const s2=await said(p);if(!/Hello|Good/.test(s2))fail(age+'y ana ekran EN İngilizce okumadı: '+s2);
      if(age<5){const z=await P(p,()=>[...document.querySelectorAll('#hubHi .hub-hi .bil-b')].map(x=>{const r=x.getBoundingClientRect();return [r.width,r.height]}));if(z.some(([w,h])=>w<95||h<95))fail('3–4 yaş TR/EN düğmesi 96 px altında: '+JSON.stringify(z))}}
    // 2) boyama bitti kartı
    await P(p,()=>{openPic('cat');P.fills=P.fills||{};P.fills.cat={[byId('cat').main]:'#e53935'};finish()});await p.waitForFunction(()=>document.getElementById('done').classList.contains('on'),null,{timeout:9000}).catch(()=>{});
    if(await P(p,()=>document.getElementById('done').classList.contains('on'))){if(await cift(p,'#done','boyama bitti')){const t=await P(p,()=>document.querySelector('#dBil .bil-tr').dataset.t);if(/=|[a-z]+ cat\b/.test(t)||!/kedi/.test(t))fail(age+'y boyama kartı TR metni yalnız Türkçe değil: '+t)}}else fail(age+'y boyama bitti kartı açılmadı (test kurulumu)');
    // 3) masal sayfası: EN kendi kelime kelime okumasını korur
    await P(p,()=>openTale(TALES[0].id,'listen'));await W(p,900);
    if(await cift(p,'#tlNarr','masal sayfası')){await clr(p);await P(p,()=>document.querySelector('#tlNarr .bil-tr').click());await W(p,300);if(!(await said(p)).includes('Kırmızı'))fail(age+'y masal TR anlatımı okumadı: '+(await said(p)));
      await clr(p);await P(p,()=>document.getElementById('tlEn').click());await W(p,600);if(!/Red Riding/i.test(await said(p)))fail(age+'y masal EN okumadı: '+(await said(p)))}
    await p.close()}
  // 4) Masal Kurucu ve 5) Sofra kartı (6 yaş)
  {const p=await open({b,U,errs,age:6,noHide:true});await P(p,()=>show('games'));await p.waitForFunction(()=>!!window.BDS_PACK74,null,{timeout:9000});await W(p,400);
    await p.click('#k3OdaGo');await W(p,200);await P(p,()=>{document.querySelector('#k3Oda [data-k3odalar*=",74,"]').click();document.querySelector('#k3Oda [data-k3oda="74"]').click()});await W(p,300);
    await p.click('#k3KurGo');await W(p,300);await cift(p,'#k3KurOut','Masal Kurucu');
    await P(p,()=>{const o=document.getElementById('k3Oda');o.classList.remove('on');o.innerHTML='';P.days=P.days||{};const d=P.days[dk()]=P.days[dk()]||{};d.pics=['cat','dog','sun'];d.words=['cat','dog'];show('parent')});await W(p,500);
    await P(p,()=>{try{renderSofra()}catch(e){}});await W(p,200);if(await p.$('#pSof .sof-q'))await cift(p,'#pSof','Sofra kartı');else fail('Sofra kartı oluşmadı (test kurulumu)');
    await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('iki-dil: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('iki-dil: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
