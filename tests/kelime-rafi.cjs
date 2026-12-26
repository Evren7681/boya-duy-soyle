// Sprint 13 A2 + B2: Kelime Rafım (Hazinem'den açılır; nerede duyduğuna göre süzülür; çocuğun boyadığı resim; 3–4 yaşta rakam yok)
// Sprint 26: ebeveyn Özet kartları katlanır; ebeveyn bu bölümleri daha önce açmış gibi (localStorage bds_pkat) panel açılır. Kontroller aynı.
// ve ebeveyn paneli "Bu ay neler değişti?" (üç kart, yazdır, resim olarak kaydet).
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const U=await srv.start();const b=await chromium.launch();
  const seed=p=>E(p,async()=>{await BDS_GEC.ready;learn('cat');heard('owl','baykuş','tale');heard('dog','köpek','firin');__t.P.done.push('fish');__t.P.fills.fish={};__t.save()});
  {const p=await open({b,U,errs,age:6,noHide:true});await seed(p);
    await E(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForTimeout(700);
    if(!(await p.$('#hzRaf')))fail('Hazinem\'de Kelime Rafım girişi yok');else await p.click('#hzRaf');await p.waitForTimeout(400);
    if((await E(p,()=>__t.scr))!=='kraf')fail('Kelime Rafım açılmadı');
    const all=await E(p,()=>[...document.querySelectorAll('#krG [data-kr]')].map(e=>e.dataset.kr));for(const w of ['cat','owl','dog','fish'])if(!all.includes(w))fail('rafta yok: '+w);
    await p.click('#krF [data-krf="masal"]');await p.waitForTimeout(200);const ms=await E(p,()=>[...document.querySelectorAll('#krG [data-kr]')].map(e=>e.dataset.kr));
    if(ms.join()!=='owl')fail('masal süzgeci yanlış: '+ms);
    await p.click('#krF [data-krf="atolye"]');await p.waitForTimeout(200);if((await E(p,()=>[...document.querySelectorAll('#krG [data-kr]')].map(e=>e.dataset.kr).join()))!=='dog')fail('atölye süzgeci yanlış');
    await p.click('#krF [data-krf="boya"]');await p.waitForTimeout(200);if(!(await p.$('#krG [data-kr="fish"]')))fail('boyadı süzgecinde balık yok');
    await open.clr(p);await p.click('#krG [data-kr="fish"]');await p.waitForTimeout(300);if(!/Fish!/.test(await open.said(p)))fail('karta dokununca kelime söylenmedi');
    // ebeveyn mektubu
    await E(p,()=>{localStorage.setItem('bds_pkat',JSON.stringify({pGun:1,pKamp:1,pHafta:1,pMail:1,pRo:1,pAy:1}));__t.show('parent')});await p.waitForTimeout(600);const t0=await E(p,()=>(document.getElementById('pAy')||{}).textContent||'');
    if(!/Bu ay neler değişti/.test(t0))fail('aylık mektup kartı yok');if(!/yeni kelime/.test(t0))fail('Kelimeler kartında sayı yok: '+t0.slice(0,120));
    await p.click('#pAy [data-ayt="1"]');await p.waitForTimeout(150);if(!/En sevdiği atölye/.test(await p.textContent('#pAy')))fail('Atölyeler kartı yok');
    await p.click('#pAy [data-ayt="2"]');await p.waitForTimeout(150);
    const dl=p.waitForEvent('download',{timeout:5000}).catch(()=>null);await p.click('#ayPng');const d=await dl;if(!d)fail('resim olarak kaydedilmedi');else if(!/aylik-mektup/.test(d.suggestedFilename()))fail('dosya adı: '+d.suggestedFilename());
    await p.context().close()}
  {const p=await open({b,U,errs,age:3,noHide:true});await seed(p);await E(p,()=>__t.show('kraf'));await p.waitForTimeout(400);
    const t=await E(p,()=>document.getElementById('krG').innerText);if(/\d/.test(t))fail('3 yaşta rafta rakam var: '+t.slice(0,80));
    if(!(await p.$('#kraf [data-go="home0"]')))fail('3 yaşta 🏠 yok');await p.context().close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA kelime-rafi:\n - '+errs.join('\n - '));process.exit(1)}console.log('kelime-rafi: tamam')})().catch(e=>{console.error(e);process.exit(1)});
