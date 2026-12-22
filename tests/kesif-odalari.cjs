// Sprint 14 · Keşif Odaları (Paket 73–87): Oyunlar'da kart → 15 oda (sahne resmi) → her odada kelime rafları (dokununca İngilizcesi);
// Masal Kurucu'da kahraman + yer + eşya seçilir, kısa masal yazılır ve okunur; 82/85/86/87'nin tarayıcı konuşma işlevleri dönüştürmede çıkarılmış.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  {const s=require('fs').readFileSync(require('path').join(__dirname,'..','studio-paketler-4.js'),'utf8');if(/speechSynthesis/.test(s))fail('kit dosyasında tarayıcı konuşma erişimi kaldı');}
  const p=await open({b,U,errs,age:6,noHide:true});
  await P(p,()=>window.BDS_APP.show('games'));await p.waitForFunction(()=>!!window.BDS_PACK109,null,{timeout:9000}).catch(()=>fail('73–109 kitleri yüklenmedi'));await W(p,600);
  const bad=await P(p,()=>{const out=[];for(let n=73;n<=109;n++){if(n===100)continue;{const K=window['BDS_PACK'+n];if(!K){out.push(n+' yok');continue}const fns=Object.keys(K).filter(k=>/^render/.test(k)&&!/Stage|Canvas|Porthole|Wheel(?!Slice)/.test(k));let ok=0;
    for(const f of fns)for(const a of Object.values(K).filter(v=>Array.isArray(v)&&v[0]&&v[0].id))for(const x of a){let s='';try{s=K[f](x.id)}catch(e){}if(typeof s==='string'&&/^\s*<svg[\s>]/.test(s))ok++}if(ok<6)out.push(n+': '+ok)}}return out});
  if(bad.length)fail('kit çizimleri: '+bad.join(', '));
  if(!(await p.$('#k3OdaGo'))){fail('Oyunlar ekranında Keşif Odaları kartı yok')}else{
    await p.click('#k3OdaGo');await W(p,400);const ng=await p.locator('#k3Oda.on [data-k3grup]').count();if(ng!==4)fail('köşe sayısı: '+ng);
    if(!(await p.$('#k3Oda [data-k3grup] .k3-odasv svg')))fail('köşelerde zil kartı resmi yok');
    const gsz=await P(p,()=>Math.min(...[...document.querySelectorAll('#k3Oda [data-k3grup]')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(gsz<96)fail('köşe düğmesi küçük: '+gsz);
    const gruplar=await P(p,()=>[...document.querySelectorAll('#k3Oda [data-k3grup]')].map(x=>x.dataset.k3grup));let n=0,sz=999;
    for(const g of gruplar){await P(p,g=>document.querySelector(`#k3Oda [data-k3grup="${g}"]`).click(),g);await W(p,200);n+=await p.locator('#k3Oda.on [data-k3oda]').count();
      sz=Math.min(sz,await P(p,()=>Math.min(...[...document.querySelectorAll('#k3Oda [data-k3oda]')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)}))));
      await P(p,()=>document.querySelector('[data-k3grupgeri]').click());await W(p,150)}
    if(n!==36)fail('oda sayısı: '+n);if(sz<96)fail('oda düğmesi küçük: '+sz);
    // odaya köşesinden gir (oda içindeyken önce köşesine döner)
    const odaya=async k=>{await P(p,k=>{const q=s=>document.querySelector(s);const bk=q('[data-k3odageri]');if(bk)bk.click();if(!q(`#k3Oda [data-k3oda="${k}"]`)){const gb=q('[data-k3grupgeri]');if(gb)gb.click();q(`#k3Oda [data-k3odalar*=",${k},"]`).click()}q(`#k3Oda [data-k3oda="${k}"]`).click()},k);await W(p,300)};
    for(let k=73;k<=109;k++){if(k===100)continue;await odaya(k);
      if(!(await p.$('#k3Oda .k3-banner svg')))fail(k+': sahne yok');if(!(await p.$('#k3OdaIc .k3-w')))fail(k+': kelime rafı yok');
      }
    await odaya(76);await clr(p);await p.click('#k3OdaIc .k3-w');await W(p,300);if(!(await said(p)))fail('veteriner kelimesi söylenmedi');
    await odaya(74);
    await p.click('#k3Kur [data-k3kur="p"][data-id="place_star_forest"]');await clr(p);await p.click('#k3KurGo');await W(p,400);
    const t=await p.textContent('#k3KurOut');if(!/Star Forest/.test(t))fail('masal seçilen yerle kurulmadı: '+t.slice(0,80));if(!/Star Forest/.test(await said(p)))fail('masal okunmadı');
    // Sprint 15 · mini oyunlar: yanlışta ipucu, doğru ya da tamamlanınca yıldız; sahne her adımda yeniden çizilir
    const oyna=async(n)=>{await odaya(n);
      if(!(await p.$('#k3Oyun #k3MgSahne svg')))fail(n+': oyun sahnesi yok')};
    const tik=async(sel)=>{await P(p,s=>document.querySelector(s).click(),sel);await W(p,120)};
    const yildiz=()=>P(p,()=>window.BDS_APP.P.stars);
    const mgSz=async n=>{const z=await P(p,()=>Math.min(...[...document.querySelectorAll('#k3Oyun [data-mg]')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(z<96)fail(n+': oyun düğmesi küçük '+z)};
    await oyna(82);await mgSz(82);let y0=await yildiz();await clr(p);await tik('#k3Oyun [data-mg="tool"][data-v="water_hose"]');
    if(!/ladder/i.test(await said(p)))fail('itfaiye: yanlış araçta ipucu yok');if(await yildiz()!==y0)fail('itfaiye: yanlış araçta yıldız verildi');
    await tik('#k3Oyun [data-mg="tool"][data-v="ladder"]');if(await yildiz()!==y0+1)fail('itfaiye: doğru araçta yıldız yok');
    await oyna(83);await mgSz(83);y0=await yildiz();const s83=await p.innerHTML('#k3MgSahne');await tik('#k3Oyun [data-mg="spin"]');if(s83===await p.innerHTML('#k3MgSahne'))fail('çömlek: çark sahneyi değiştirmedi');
    await tik('#k3Oyun [data-mg="fire"]');if(await yildiz()!==y0+1)fail('çömlek: fırından sonra yıldız yok');
    await oyna(84);await mgSz(84);y0=await yildiz();await clr(p);await tik('#k3Oyun [data-mg="gift"]');if(!/flowers first/i.test(await said(p)))fail('çiçekçi: boş buket uyarısı yok');
    await tik('#k3Oyun [data-mg="fl"][data-v="tulip"]');await tik('#k3Oyun [data-mg="water"]');await tik('#k3Oyun [data-mg="gift"]');if(await yildiz()!==y0+1)fail('çiçekçi: hediyede yıldız yok');
    await oyna(86);await mgSz(86);y0=await yildiz();const fl=await P(p,()=>[...document.querySelectorAll('#k3Oyun [data-mg="fl"]')].map(x=>x.dataset.v));for(const v of fl)await tik(`#k3Oyun [data-mg="fl"][data-v="${v}"]`);
    if(await yildiz()!==y0+1)fail('arı: bal kavanozu dolunca yıldız yok');
    // Sprint 16: Çiftçi Pazarı (eksik sayıda nazik uyarı, doğru sayıda yıldız), Müzik Kutusu (yanlış notada yeniden dinlet, doğru ezgide yıldız), Guguklu Saat
    await oyna(88);await mgSz(88);y0=await yildiz();const hd=await P(p,()=>+document.querySelector('#k3Oyun .k3-hedef b').textContent.split('/')[1]);
    await clr(p);await tik('#k3Oyun [data-mg="sepet"]');if(!/We need/i.test(await said(p)))fail('pazar: eksik sayıda uyarı yok');if(await yildiz()!==y0)fail('pazar: eksik sayıda yıldız verildi');
    for(let i=0;i<hd;i++)await tik('#k3Oyun [data-mg="art"]');await tik('#k3Oyun [data-mg="sepet"]');if(await yildiz()!==y0+1)fail('pazar: doğru sayıda yıldız yok ('+hd+')');
    await oyna(91);await mgSz(91);y0=await yildiz();
    // ezgiyi oyunun kendi durumundan değil, yanlış notanın sıfırlamasıyla dene: önce yanlış bir nota (ilk notadan farklı) bulunur
    let ok91=false;for(let a=0;a<4&&!ok91;a++){await clr(p);await tik(`#k3Oyun [data-mg="nota"][data-v="${a}"]`);const ss=await said(p);if(/Listen again/i.test(ss))continue;
      for(let b2=0;b2<4&&!ok91;b2++){await tik(`#k3Oyun [data-mg="nota"][data-v="${b2}"]`);const dots=await P(p,()=>(document.querySelector('#k3Oyun .k3-hedef').textContent.match(/🎵/g)||[]).length);
        if(dots===2){for(let c=0;c<4&&!ok91;c++){const y1=await yildiz();await tik(`#k3Oyun [data-mg="nota"][data-v="${c}"]`);if(await yildiz()===y1+1)ok91=true;else{await tik(`#k3Oyun [data-mg="nota"][data-v="${a}"]`);await tik(`#k3Oyun [data-mg="nota"][data-v="${b2}"]`)}}}
        else if(dots===0){await tik(`#k3Oyun [data-mg="nota"][data-v="${a}"]`)}}}
    if(!ok91)fail('müzik kutusu: doğru ezgide yıldız yok');
    await oyna(94);await mgSz(94);y0=await yildiz();const opts=await P(p,()=>[...document.querySelectorAll('#k3Oyun [data-mg="saat"]')].map(x=>x.dataset.v));let yanlis=0;
    for(const v of opts){const y1=await yildiz();await clr(p);await tik(`#k3Oyun [data-mg="saat"][data-v="${v}"]`);if(await yildiz()===y1+1)break;yanlis++;if(!/Let us find/i.test(await said(p)))fail('saat: yanlışta ipucu yok')}
    if(await yildiz()!==y0+1)fail('saat: doğru saatte yıldız yok');
    // Sprint 17: Kâğıt Gemi (yanlış şemsiyede yeniden dinlet, 2 yanlıştan sonra doğru şemsiye parlar, 2 doğruda gölete varış), Kurabiye (çaysız ikramda uyarı, 3 ikramda yıldız), Kar Küresi (4 dünya)
    await oyna(97);await mgSz(97);y0=await yildiz();
    const hedef97=async()=>{for(let i=0;i<4;i++){const y1=await yildiz();const d1=await P(p,()=>(document.querySelector('#k3Oyun .k3-hedef').textContent.match(/⛵/g)||[]).length);await clr(p);await tik(`#k3Oyun [data-mg="umb"][data-v="${i}"]`);
      const d2=await P(p,()=>(document.querySelector('#k3Oyun .k3-hedef').textContent.match(/⛵/g)||[]).length);if(d2>d1||await yildiz()>y1)return i;if(!/Listen again/i.test(await said(p)))fail('gemi: yanlışta yeniden dinletme yok')}return -1};
    if(await hedef97()<0)fail('gemi: hiçbir şemsiye ilerletmedi');
    // ikinci durak: iki yanlıştan sonra ipucu parlamalı
    let ip=null;for(let i=0;i<4&&!ip;i++){await tik(`#k3Oyun [data-mg="umb"][data-v="${i}"]`);ip=await p.$('#k3Oyun .k3-ipucu');if(await yildiz()===y0+1)break}
    if(await yildiz()!==y0+1){if(!ip)fail('gemi: iki yanlıştan sonra ipucu yok');else{await P(p,()=>document.querySelector('#k3Oyun .k3-ipucu').click());await W(p,150)}}
    if(await yildiz()!==y0+1)fail('gemi: gölete varınca yıldız yok');
    await oyna(98);await mgSz(98);y0=await yildiz();await clr(p);await tik('#k3Oyun [data-mg="serve"]');if(!/tea first/i.test(await said(p)))fail('kurabiye: çaysız ikramda uyarı yok');
    await tik('#k3Oyun [data-mg="tea"]');for(let i=0;i<3;i++)await tik('#k3Oyun [data-mg="serve"]');if(await yildiz()!==y0+1)fail('kurabiye: 3 ikramda yıldız yok');
    await oyna(99);await mgSz(99);y0=await yildiz();const s99=await p.innerHTML('#k3MgSahne');await tik('#k3Oyun [data-mg="shake"]');if(s99===await p.innerHTML('#k3MgSahne'))fail('kar küresi: sallayınca sahne değişmedi');
    for(const w of await P(p,()=>[...document.querySelectorAll('#k3Oyun [data-mg="world"]')].map(x=>x.dataset.v))){await tik(`#k3Oyun [data-mg="world"][data-v="${w}"]`);await tik('#k3Oyun [data-mg="shake"]')}
    if(await yildiz()!==y0+1)fail('kar küresi: 4 dünyada yıldız yok');
    await odaya(89);if(await p.$('#k3Oyun'))fail('kuş evinde beklenmeyen oyun');
    await p.click('[data-k3odax]');await W(p,200);if(await p.isVisible('#k3Oda.on'))fail('kapanmadı')}
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('kesif-odalari: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('kesif-odalari: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
