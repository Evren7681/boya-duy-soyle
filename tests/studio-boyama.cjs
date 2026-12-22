// Studio ZIP boyama sayfaları (S6: uzay, müzik): studio-boyama.js güncel, sayfalar boyama listesinde, yaşa göre (kolay ≤5, orta ≥6),
// r01… bölgelerine dokununca boya dolar, Bitti sonrası kelime kartı çıkar.
const {chromium}=require('playwright');const {execFileSync}=require('child_process');const path=require('path');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  try{execFileSync(process.execPath,[path.join(__dirname,'..','tools','studio-boyama.mjs'),'--denetle'],{stdio:'pipe'})}catch(e){fail(String(e.stderr||e.message).trim())}
  const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);
  for(const [age,beklenen,yok] of [[4,'st6_space_planet_easy','st6_space_planet_medium'],[6,'st6_music_drum_medium','st6_music_drum_easy']]){const p=await open({b,U,errs,age,noHide:true});
    const r=await P(p,([e,y])=>({var:PICS.filter(x=>x.studio).length,ok:agePics().some(x=>x.id===e),yok:agePics().some(x=>x.id===y)}),[beklenen,yok]);
    if(r.var!==8)fail(age+'y: Studio sayfa sayısı '+r.var);if(!r.ok)fail(age+'y: '+beklenen+' yaş listesinde yok');if(r.yok)fail(age+'y: '+yok+' bu yaşta görünmemeli');
    await P(p,id=>{P.paintMode='tap';openPic(id)},beklenen);await p.waitForTimeout(500);
    const n=await P(p,()=>document.querySelectorAll('#page .r').length);if(n<4)fail(age+'y: boyama bölgesi az: '+n);
    // ilk bölgeye dokun → dolsun
    const box=await P(p,()=>{const r=document.querySelector('#page .r[data-k="r01"]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}});
    await p.mouse.click(box.x,box.y);await p.waitForTimeout(300);
    const dol=await P(p,id=>{const f=(P.fills||{})[id]||{};return Object.keys(f).length},beklenen);if(!dol)fail(age+'y: dokununca bölge dolmadı');
    await P(p,()=>finish());await p.waitForFunction(()=>document.getElementById('done').classList.contains('on'),null,{timeout:9000}).catch(()=>fail(age+'y: bitti kartı açılmadı'));
    await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('studio-boyama: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('studio-boyama: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
