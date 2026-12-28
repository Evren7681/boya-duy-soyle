// Masal Terzisi & Kuaför: kuaför adımları (ovma / küçük yaşta tek dokunuş), kostüm + doku, İngilizce ifade (söylenir + yazılır),
// Bitti ✓ → Sanat Duvarı + Magic Loop kahraman kaydı → "Bu kostümle masala gir"; cinsiyet etiketi yok; 3-4 yaş iri hedefler.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const start=async age=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail(age+' JS: '+e.message));
    p.on('console',m=>{if(m.type()==='error'&&!/favicon|Failed to load resource/.test(m.text()))fail(age+' konsol: '+m.text())});
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,openTailor,gnL,mlLoad,get TK(){return TK},get PT(){return PT},get scr(){return scr}}}')})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));return p};
  const W=(p,ms)=>p.waitForTimeout(ms);
  const rub=async(p,n)=>{const r=await p.locator('#tkStage').boundingBox();await p.mouse.move(r.x+r.width*.3,r.y+r.height*.3);await p.mouse.down();for(let i=0;i<n;i++)await p.mouse.move(r.x+r.width*(.3+.4*(i%2)),r.y+r.height*(.25+.01*i));await p.mouse.up()};
  // ---- 6 yaş: tam akış ----
  let p=await start(6);
  // Atölye menüsünden ulaşılır
  await p.evaluate(()=>__t.show('atelier'));await W(p,300);
  const at=await p.$('#atMenu [data-at="tailor"], #atMenu [data-k="tailor"], [data-at="tailor"]');
  if(!at)fail('Atölyede Masal Terzisi yok');else{await at.scrollIntoViewIfNeeded();await at.click();await W(p,300);if(await p.evaluate(()=>__t.scr)!=='tailor')fail('Atölye kartı terziyi açmadı')}
  if(await p.evaluate(()=>__t.scr)!=='tailor')await p.evaluate(()=>__t.openTailor());
  if(/\b(Kız|Erkek)\b/.test(await p.textContent('#tailor')))fail('cinsiyet etiketi var');
  if(await p.locator('[data-tkh]').count()<4)fail('karakter seçimi eksik');
  await p.click('[data-tkh="hero"]');await W(p,200);
  if(!(await p.isVisible('#tkStage')))fail('kuaför sahnesi yok');
  // bakım zinciri (bakim.js): Umi aleti İngilizce ister, çocuk bulur; 6 yaşta 4 seçenek, yanlış alet adımı ilerletmez
  const cur=()=>p.evaluate(()=>window.Bakim.HAIR[__t.TK.L.hair.step].id);
  if(await p.locator('#tkBody [data-tkt]').count()!==4)fail('6 yaşta 4 kuaför aleti yok');
  {const wrong=await p.evaluate(()=>[...document.querySelectorAll('#tkBody [data-tkt]')].map(b=>b.dataset.tkt).find(k=>k!=='shampoo'));await p.click(`[data-tkt="${wrong}"]`);await W(p,150);
   if(await p.evaluate(()=>__t.TK.key))fail('yanlış alet seçildi sayıldı');}
  await rub(p,6);if(await p.evaluate(()=>__t.TK.L.hair.foam)>0)fail('alet bulunmadan ovalama köpürttü');
  await p.click(`[data-tkt="${await cur()}"]`);await W(p,150);
  await rub(p,12);if(await p.evaluate(()=>__t.TK.L.hair.foam)<1)fail('şampuan köpüğü oluşmadı');
  for(let k=0;k<8&&await p.evaluate(()=>__t.TK.L.hair.step<4);k++){if(!(await p.evaluate(()=>__t.TK.key)))await p.click(`[data-tkt="${await cur()}"]`);await W(p,100);await rub(p,40);await W(p,150)}
  if(await p.evaluate(()=>__t.TK.L.hair.step)!==4)fail('kuaför adımları tamamlanmadı');
  const len0=await p.evaluate(()=>__t.TK.L.hair.len);await p.click('[data-tkl="1"]');if(await p.evaluate(()=>__t.TK.L.hair.len)!==len0+1)fail('saç uzamadı');
  await p.click('[data-tkst="pink"]');if(!(await p.evaluate(()=>__t.TK.L.hair.streaks.length)))fail('renkli tutam eklenmedi');
  await p.click('#tkToDress');await W(p,200);
  await p.click('[data-tkc="pink"]');await p.click('[data-tkx="sparkle"]');await W(p,200);
  const fill=await p.$eval('#tkStage [data-part="dress"]',e=>(e.getAttribute('fill')||e.querySelector('[fill]')?.getAttribute('fill')||''));
  if(!/^url\(#/.test(fill))fail('kostüme doku uygulanmadı: '+fill);
  const say1=await p.textContent('#tkSay');if(!/sparkly pink/i.test(say1))fail('ifade ekranda yok: '+say1);
  if(!(await p.evaluate(()=>window.__said.some(s=>/sparkly pink/i.test(s)))))fail('ifade seslendirilmedi');
  await p.click('[data-tkp="crown"]');await p.click('[data-tki="crown"]');await p.click('[data-tkc="yellow"]');await W(p,200);
  if(!/Golden crown/.test(await p.textContent('#tkSay')))fail('taç ifadesi yok');
  for(const k of ['cape','shoes','flower'])if(!(await p.$(`[data-tkp="${k}"]`)))fail('parça sekmesi yok: '+k);
  const n0=await p.evaluate(()=>__t.gnL().length);
  await p.click('#tkDone');await W(p,1500);
  if(await p.evaluate(()=>__t.gnL().length)!==n0+1)fail('Sanat Duvarına eklenmedi');
  if(!(await p.evaluate(()=>__t.mlLoad().some(r=>r.src==='tailor'&&r.storyRole==='hero'))))fail('Magic Loop kahraman kaydı yok');
  await W(p,3500);await p.evaluate(()=>document.querySelectorAll('#jrDlg.on,.modal.on').forEach(e=>e.classList.remove('on')));
  if(!(await p.isVisible('#tkTale')))fail('Masala gir düğmesi yok');else{await p.click('#tkTale');await W(p,600);
    if(await p.evaluate(()=>__t.scr)!=='ptale')fail('masal açılmadı: '+await p.evaluate(()=>__t.scr));
    else if(await p.evaluate(()=>!(__t.PT.s&&__t.PT.s.heroCreation&&__t.PT.s.heroCreation.src==='tailor')))fail('masal kahramanı kostümlü karakter değil')}
  // haritadan ulaşılır
  await p.evaluate(()=>__t.show('journey'));await W(p,400);const wm=await p.$('#wmTailor');if(!wm)fail('haritada terzi kısayolu yok');else{await wm.scrollIntoViewIfNeeded();await wm.click({force:true});await W(p,300);if(await p.evaluate(()=>__t.scr)!=='tailor')fail('harita kısayolu terziyi açmadı')}
  await p.close();
  // ---- 3 yaş: tek dokunuş, iri hedefler, yazı gizli ----
  p=await start(3);await p.evaluate(()=>__t.openTailor());await W(p,200);
  if(!(await p.evaluate(()=>document.documentElement.classList.contains('quiet'))))fail('3 yaşta sessiz düzen yok');
  await p.click('[data-tkh="bunny"]');await W(p,200);
  // 3–4 yaş: 2 seçenek; Umi'nin istediği alete dokunmak adımı bitirir
  if(await p.locator('#tkBody [data-tkt]').count()!==2)fail('3 yaşta 2 kuaför aleti yok');
  for(let k=0;k<4;k++){const id=await p.evaluate(()=>window.Bakim.HAIR[__t.TK.L.hair.step].id);await p.click(`[data-tkt="${id}"]`,{force:true});await W(p,120)}
  if(await p.evaluate(()=>__t.TK.L.hair.step)!==4)fail('3 yaşta tek dokunuşla kuaför tamamlanmadı');
  await p.click('#tkToDress');await W(p,200);
  const sz=await p.$$eval('#tkBody button',x=>x.filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return Math.min(r.width,r.height)}));
  if(Math.min(...sz)<96)fail('3 yaşta küçük düğme: '+JSON.stringify(await p.$$eval('#tkBody button',x=>x.filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return e.className+(e.dataset.tkc||e.dataset.tki||e.dataset.tkp||e.dataset.tkx||'')+':'+Math.round(r.width)+'x'+Math.round(r.height)}))));
  const its=await p.locator('[data-tki]').count();if(its>3)fail('3 yaşta çok seçenek: '+its);
  if(!(await p.isVisible('#tkReady')))fail('hazır kostüm düğmesi yok');else{await p.click('#tkReady');await W(p,200);if(await p.evaluate(()=>__t.TK.L.out.dress.id==='none'||!__t.TK.L.out.crown||__t.TK.L.out.crown.id==='none'))fail('tek dokunuşla giydirme olmadı')}
  const vis=await p.$$eval('#tkBody b',x=>x.filter(e=>e.offsetParent&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>0&&!e.closest('#tkSay')).length);if(vis)fail('3 yaşta düğme yazıları görünüyor: '+vis);
  await p.close();await b.close();srv.stop&&srv.stop();
  if(errs.length){console.error('BAŞARISIZ terzi-kuafor:\n - '+errs.join('\n - '));process.exit(1)}console.log('terzi-kuafor: tamam')})().catch(e=>{console.error(e);process.exit(1)});
