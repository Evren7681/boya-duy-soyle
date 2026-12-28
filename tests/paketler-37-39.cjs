// Stüdyo paketleri 37–39: Sıcak Fırın (ürün + fırın küreği "taze çıktı", hediye kutusu), Spor ve Hareket (6 oyun denenince Dostluk Kupası; puan yok, su molası),
// El Sanatları (origami 3 adımda sesli katlanır), 6 yeni hikâye (sayfa seçenekleri mini eylem + son karar; İngilizce sayfa cümleleri), 3–4 yaş büyük hedefler.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const page=async(o={})=>{const cx=await b.newContext({viewport:{width:1024,height:768},serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS'+(o.tag?' ('+o.tag+')':'')+': '+e.message));
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,save,openWorld:(...a)=>openWorld(...a),openPjTale,GDEF,get P(){return P},get WD(){return WD}}}')})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${o.age||6}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${o.age||6}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'));__t.P.bed=null;__t.save()});
    await p.evaluate(()=>__t.show('games'));await p.waitForFunction(()=>!!window.BDS_MAKER_PLAY_PACK39,null,{timeout:8000}).catch(()=>fail('37–39 paketleri yüklenmedi'));await p.waitForTimeout(200);return p};
  const said=p=>p.evaluate(()=>window.__said.join(' | '));const clr=p=>p.evaluate(()=>window.__said.length=0);const P=(p,f,a)=>p.evaluate(f,a);
  const W=(p,k)=>P(p,k=>__t.openWorld(k),k).then(()=>p.waitForTimeout(350));const F=(p,q)=>p.click(q,{force:true}).then(()=>p.waitForTimeout(120));
  let p=await page({tag:'6 yaş'});const K=['bakery','sports','crafts'];
  let v=await P(p,K=>K.filter(k=>!__t.GDEF[k]||__t.GDEF[k].cat!=='dunya'),K);if(v.length)fail('dünya oyunu eksik: '+v);
  // 1) Fırın
  await W(p,'bakery');if(await p.locator('[data-btr]').count()!==6||await p.locator('[data-btool]').count()!==6)fail('6 ürün / 6 araç yok');
  await clr(p);await F(p,'[data-btr="berry_cupcake"]');if(!/Berry Cupcake/.test(await said(p)))fail('ürün adı yok');
  await clr(p);await F(p,'[data-btool="oven_peel"]');if(!/Fresh from the oven/.test(await said(p))||!(await p.$('.wd-star.wd-steam')))fail('fırın küreği tazelik yok');
  await F(p,'[data-bext="ribbon_pastry_box"]');if(!(await P(p,()=>__t.P.bakeGifts)))fail('hediye kutusu sayılmadı');
  // 2) Spor: puan yok, 6 oyun → kupa; su molası
  await W(p,'sports');for(const id of await P(p,()=>[...document.querySelectorAll('#wdBody .wd-row [data-sgame]')].map(e=>e.dataset.sgame)))await F(p,`#wdBody .wd-row [data-sgame="${id}"]`);await p.waitForTimeout(2000);
  if(!(await p.$('.wd-star[data-medal]'))||!(await P(p,()=>__t.P.sportCups)))fail('6 oyundan sonra Dostluk Kupası yok');
  if(/puan|skor|kazandı|kaybett/i.test(await P(p,()=>document.getElementById('wdBody').innerText)))fail('spor ekranında rekabet / puan sözü var');
  await clr(p);await F(p,'[data-sgear="water_bottle"]');if(!/Water break/.test(await said(p)))fail('su molası yok');
  // 3) Origami: 3 adım
  await W(p,'crafts');await clr(p);await F(p,'[data-ori="paper_crane"]');if(!/Fold the paper in half/.test(await said(p)))fail('katlama yönergesi yok');
  await F(p,'#wdFold');await F(p,'#wdFold');await clr(p);await F(p,'#wdFold');if(await p.$('#wdFold')||!/Ta-da/.test(await said(p))||!(await P(p,()=>(__t.P.origami||[]).includes('paper_crane'))))fail('origami tamamlanmadı');
  // 4) 6 yeni hikâye
  await P(p,()=>__t.show('tales'));await p.waitForTimeout(500);if(await p.locator('#pjShelf [data-pj-fam="maker"]').count()!==6)fail('rafta 6 yeni hikâye yok');
  await clr(p);await F(p,'#pjShelf [data-pj="tale_friendship_cup"]');await p.waitForTimeout(300);if(!/Stretch up high/.test(await said(p)))fail('İngilizce sayfa cümlesi yok');
  if(!/Güneş şapkamızı takalım/.test(await P(p,()=>document.getElementById('jbAct').textContent)))fail('sayfa seçeneği mini eylem olmadı');
  for(let i=0;i<3;i++)await F(p,'#jbNext');if(await p.locator('[data-jbc]').count()!==2)fail('son sayfada 2 seçenek yok');await F(p,'[data-jbc]');await F(p,'#jbNext');await p.waitForTimeout(200);
  if(!(await p.$('[data-wdgo="sports"]'))||!(await P(p,()=>(__t.P.pjDone||{}).tale_friendship_cup)))fail('hikâye bitişi / spora dönüş yok');
  await p.close();
  // 5) 3 yaş: 96 px
  p=await page({age:3,tag:'3 yaş'});
  for(const k of K){await W(p,k);if(k==='crafts')await F(p,'[data-ori="paper_boat"]');const s=await P(p,()=>[...document.querySelectorAll('#wdBody :is(.wd-b,.wd-it,.jb-hs,.wd-act)')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return [e.className.split(' ').slice(0,2).join('.'),Math.round(Math.min(r.width,r.height))]}).filter(x=>x[1]<96));
    if(s.length)fail(`3 yaş ${k}: 96px altı ${JSON.stringify(s.slice(0,3))}`)}
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('paketler-37-39: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('paketler-37-39: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
