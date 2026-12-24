// Sprint 14: "Keşif ve hikâye" rafı (atolye14.js, kullanıcının seçtiği tasarımlar M1 · P1 · L2) + Keşif kapı ızgarası (K2, kesif-kukla'da).
// Müze: toprak süpürülünce fosil ortaya çıkar, "Müzeye koy" → Müzem rafı, 3 buluntu → rozet; parmakla süpürme de çalışır.
// Postane: 3–4 yaşta 3 renkli kapı (rakam yok), 5–7 yaşta 5 numaralı kapı; yanlışta nazik açıklama + ikinci denemede doğru kapı parlar; sürükleyip bırakma.
// Kütüphane: kapak ızgarası, Umi sayfa sayfa iki dilde okur, kitap bitince yer imi + rozet. 96 px hedefler ve taşma 3 görünümde; atölye pasaportunda yeni damgalar.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const U=await srv.start();const b=await chromium.launch();
  const small=async(p,vp,what)=>{const m=await E(p,()=>{const L=[...document.querySelectorAll('#at7 button')].filter(b=>b.offsetParent&&!b.closest('.hdr')).map(b=>{const r=b.getBoundingClientRect();return Math.min(r.width,r.height)});return {min:Math.min(...L),over:document.documentElement.scrollWidth>innerWidth+1}});
    if(m.min<72)fail(vp.width+' '+what+': küçük düğme '+m.min);if(m.over)fail(vp.width+' '+what+': yatay taşma')};
  for(const vp of [{width:390,height:844},{width:820,height:1180},{width:1180,height:820}]){const p=await open({b,U,errs,age:4,vp,noHide:true});
    await E(p,()=>__t.show('at7'));await p.waitForTimeout(300);await E(p,()=>BDS_AT7.showAll());await p.waitForSelector('[data-a7="muze"] svg',{timeout:8000});await small(p,vp,'menü');
    for(const k of ['muze','posta','kitap']){await E(p,k=>BDS_AT7.open(k),k);await p.waitForTimeout(500);await small(p,vp,k)}
    // 3–4 yaş postanede 3 kapı, rakam yok
    await E(p,()=>BDS_AT7.open('posta'));await p.waitForSelector('[data-pd]');const h=await E(p,()=>({n:document.querySelectorAll('[data-pd]').length,dig:/\d/.test(document.getElementById('a14Hs').textContent)}));
    if(h.n!==3)fail(vp.width+': 3–4 yaşta kapı sayısı '+h.n);if(h.dig)fail(vp.width+': 3–4 yaşta kapıda rakam var');await p.close()}
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,()=>__t.show('at7'));await p.waitForTimeout(300);await E(p,()=>BDS_AT7.showAll());await p.waitForSelector('[data-a7="muze"] svg');
  if(!(await p.isVisible('text=Keşif ve hikâye')))fail('Keşif ve hikâye rafı yok');
  // ---- Müze ----
  await p.click('[data-a7="muze"]');await p.waitForSelector('#a14Dirt');
  if(!(await p.isHidden('#a14Put')))fail('Müzeye koy toprak süpürülmeden görünüyor');
  // parmakla süpür (sürükle)
  const bx=await p.locator('#a14Dirt').boundingBox();await p.mouse.move(bx.x+10,bx.y+10);await p.mouse.down();
  for(let r=0;r<9;r++)for(let c=0;c<=10;c++)await p.mouse.move(bx.x+(r%2?bx.width-c*bx.width/10:c*bx.width/10),bx.y+(r+.5)*bx.height/9);
  await p.mouse.up();await p.waitForTimeout(900);if(!(await E(p,()=>BDS_AT14.state.found)))fail('parmakla süpürünce fosil ortaya çıkmadı');
  await p.waitForSelector('#a14Put:not([hidden])');await open.clr(p);await p.click('#a14Put');await p.waitForTimeout(300);
  if(!/museum/i.test(await open.said(p)))fail('müzeye koyunca söylenmedi');if((await E(p,()=>BDS_AT14.st().mz.length))!==1)fail('Müzem rafına eklenmedi');
  for(let i=0;i<2;i++){await p.waitForSelector('#a14Sweep:not([hidden])');for(let j=0;j<4;j++){await p.click('#a14Sweep');await p.waitForTimeout(60)}await p.waitForSelector('#a14Put:not([hidden])');await p.click('#a14Put');await p.waitForTimeout(1000)}
  await p.waitForSelector('#a7Done');if(!(await E(p,()=>BDS_AT7.st().b.muze)))fail('müze rozeti yok');if((await p.locator('.a14-mzi').count())!==3)fail('Müzem rafında 3 buluntu yok');
  // ---- Postane (6 yaş: numaralı kapılar) ----
  await E(p,()=>BDS_AT7.open('posta'));await p.waitForSelector('[data-pd]');if((await p.locator('[data-pd]').count())!==5)fail('6 yaşta 5 kapı yok');
  for(let i=0;i<4;i++){const s=await E(p,()=>{const s=BDS_AT14.state;return {t:s.t,c:s.hs[s.t].c[0],n:s.hs.length}});
    if(!/number/.test(await p.textContent('#a14Bub')))fail('6 yaşta numara söylenmiyor');
    if(i===0){const w=await E(p,()=>{const s=BDS_AT14.state;return s.hs.findIndex((h,j)=>j!==s.t)});await open.clr(p);await p.click(`[data-pd="${w}"]`);await p.click(`[data-pd="${w}"]`);
      if(!/Find/.test(await open.said(p)))fail('yanlış kapıda açıklama yok');if(!(await p.$(`[data-pd="${s.t}"].a7-glow`)))fail('ikinci yanlışta doğru kapı parlamadı')}
    if(i===1){// sürükleyip bırak
      const m=await p.locator('#a14Mail').boundingBox(),d=await p.locator(`[data-pd="${s.t}"]`).boundingBox();await p.mouse.move(m.x+m.width/2,m.y+m.height/2);await p.mouse.down();await p.mouse.move(d.x+d.width/2,d.y+d.height/2,{steps:8});await p.mouse.up()}
    else await p.click(`[data-pd="${s.t}"]`);
    await p.waitForTimeout(300);if(!(await p.$(`[data-pd="${s.t}"].open`)))fail('doğru kapı açılmadı (tur '+i+')');await p.waitForTimeout(1400)}
  await p.waitForSelector('#a7Done');if(!(await E(p,()=>BDS_AT7.st().b.posta)))fail('postane rozeti yok');
  // ---- Kütüphane ----
  await E(p,()=>BDS_AT7.open('kitap'));await p.waitForSelector('[data-kb]');const nb=await p.locator('[data-kb]').count();if(nb<4)fail('kapak sayısı '+nb);
  if(!(await E(p,()=>document.getElementById('a14Next').disabled)))fail('kitap seçilmeden ileri düğmesi açık');
  await open.clr(p);await p.click('[data-kb="fish"]');await p.waitForTimeout(300);const s0=await open.said(p);if(!/little fish/i.test(s0)||!/balık/i.test(s0))fail('Umi iki dilde okumadı: '+s0);
  const np=await E(p,()=>STORIES.find(s=>s.id==='fish').pages.length);for(let i=0;i<np;i++){await p.click('#a14Next');await p.waitForTimeout(120)}
  if(!/The end/.test(await p.textContent('#a14Say')))fail('kitap sonu yok');if(!(await p.$('.a14-cov[data-kb="fish"].read .a14-bm')))fail('okunan kitapta yer imi yok');
  if(!(await E(p,()=>BDS_AT7.st().b.kitap)))fail('okur rozeti yok');if(!(await E(p,()=>!!BDS_AT14.st().rd.fish)))fail('okunan kitap kaydedilmedi');
  // kelimeler kaynağına göre (Kelime Rafı: atölye / masal)
  const wc=await E(p,()=>{const w=__t.P.wctx||{};return Object.values(w).some(o=>o.atolye)});if(!wc)fail('atölye kelimesi rafa yazılmadı');
  // pasaport: yeni damgalar
  await E(p,()=>BDS_AT7.menu());await p.waitForTimeout(300);const pas=await E(p,()=>BDS_AT7.stamps().map(x=>x.tr).join('|'));if(!/Müze Atölyesi/.test(pas)||!/Kütüphane Köşesi/.test(pas))fail('pasaportta yeni atölyeler yok');
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye14:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye14: tamam')})().catch(e=>{console.error(e);process.exit(1)});
