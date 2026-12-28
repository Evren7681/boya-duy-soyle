// Ebeveyn (Sprint 3 · adım 3): haftalık raporda "Boya → Duy → Söyle" özeti (duydu / söyledi / masal hatırası)
// Sprint 31: ebeveyn paneli ebeveyn-panel.js'te (app.js'ten sonra yüklenir); __t bu adları get ile çağrı anında okur. Denetimler aynı.
// ve bu haftanın kelime kartları (A4, 2×3, Yazdır / İndir / Paylaş). Geçen haftanın kelimesi karta girmez.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const p=await (await b.newContext({viewport:{width:1024,height:900},serviceWorkers:'block',acceptDownloads:true})).newPage();p.on('pageerror',e=>fail('JS: '+e.message));
  await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={get renderParent(){return renderParent},wkCardIds,wkCardsOut,mlLoad,save,day,get pid(){return pid},get P(){return P}}}')})});
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
  // önce boş hafta: halka özeti ve kart düğmesi yok
  await p.evaluate(()=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'));const P=__t.P;P.saidT={};P.heardT={};__t.day().words=[];__t.save();
    document.querySelectorAll('.scr').forEach(x=>x.classList.toggle('on',x.id==='parent'));__t.renderParent()});
  if(await p.$('#pWk .wk-loop'))fail('boş haftada halka özeti çıktı');if(await p.$('#wkWords'))fail('boş haftada kelime kartı düğmesi çıktı');
  await p.evaluate(()=>{const P=__t.P,n=Date.now();P.heardT={cat:n-5e3,dog:n-4e3,moon:n-9*864e5};P.saidT={star:{n:1,t:n-1e3,st:3},apple:{n:2,t:n-2e3,st:0}};__t.day().words=['fish','cat'];
    const M=window.BDS_MAGIC_LOOP;M.savePaintedCreation(__t.pid,{id:'pc_x',wordEn:'apple',wordTr:'elma',svgDataUrl:'data:image/png;base64,iVBORw0KGgo=',createdAt:n,animType:'hop',gift:{id:'star',en:'star',tr:'yıldız',tale:'x',t:n}});__t.save();__t.renderParent()});
  const t=await p.$eval('#pWk',e=>e.textContent);
  if(!/2 kelimeyi masalda ve oyunda dokunup duydu/.test(t))fail('duyduğu kelime sayısı yok: '+t.slice(0,300));if(!/2 kelimeyi kendi söyledi/.test(t))fail('söylediği kelime sayısı yok');
  if(!/1 masal hatırası/.test(t))fail('masal hatırası yok');if(/moon/.test(t))fail('geçen haftanın kelimesi raporda');
  const ids=await p.evaluate(()=>__t.wkCardIds());if(ids.join()!=='star,apple,dog,cat,fish')fail('kart sırası: '+ids.join());
  await p.click('#wkWords');await p.waitForTimeout(300);if(!await p.isVisible('#jrDlg.on .out-pv svg'))fail('kelime kartları önizlemesi açılmadı');
  const o=await p.evaluate(()=>{const o=__t.wkCardsOut();return {n:(o.svg.match(/<svg x=/g)||[]).length,en:['star','apple','dog','cat','fish'].every(w=>o.svg.includes('>'+w+'<')),tr:o.svg.includes('>yıldız<'),name:o.name}});
  if(o.n!==5||!o.en||!o.tr)fail('kart içeriği eksik: '+JSON.stringify(o));
  const [dl]=await Promise.all([p.waitForEvent('download',{timeout:8000}).catch(()=>null),p.click('#outDl')]);if(!dl||dl.suggestedFilename()!=='kelime-kartlari.png')fail('kartlar indirilemedi: '+(dl&&dl.suggestedFilename()));
  await b.close();srv.stop();
  if(errs.length){console.error('EBEVEYN HALKA:\n- '+errs.join('\n- '));process.exit(1)}console.log('ebeveyn-halka: tamam (duydu / söyledi / hatıra özeti + kelime kartları A4)')})().catch(e=>{console.error(e);process.exit(1)});
