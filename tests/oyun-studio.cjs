// Sprint 9: oyunlar yalnız oyun resimleriyle oynanır. Çocuk Studio boyama sayfaları boyamış / öğrenmiş olsa da (P.learned, son boyanan pic),
// Bul bakalım ve kardeş-resim kullanan oyunlarda Studio sayfası kart olarak çıkmaz, soru her zaman ekrandaki bir kartla yanıtlanabilir.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const p=await open({b,U,errs,age:5,noHide:true});
  await p.evaluate(()=>{const st=SPICS.filter(x=>x.dif==='medium').slice(0,30).map(x=>x.id);__t.P.learned=__t.P.learned.concat(st);__t.save()});
  for(const g of ['find','memory']){for(let i=0;i<6;i++){await p.evaluate(g=>{__t.show('home');pic=SPICS.find(x=>x.dif==='medium');startRun(g)},g);await p.waitForTimeout(450);
    const r=await p.evaluate(()=>({st:[...document.querySelectorAll('#arena [data-id]')].map(b=>b.dataset.id).filter(id=>{const x=byId(id);return x&&x.studio}),q:(document.getElementById('fQ').textContent||'')}));
    if(r.st.length){fail(g+': Studio sayfası oyunda kart oldu: '+r.st.join(','));break}}}
  await b.close();srv.stop();if(errs.length){console.log('HATA oyun-studio:\n - '+errs.join('\n - '));process.exit(1)}console.log('oyun-studio: tamam')})().catch(e=>{console.error(e);process.exit(1)});
