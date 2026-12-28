// Studio ZIP boyama sayfaları (S1, S2, S6–S13; 250 sayfa): araç çıktısı güncel; sayfalar yalnız boyama ekranında (CPICS), oyun havuzunda (PICS) değil;
// yaşa göre zorluk (3–4 kolay, 5 orta, 6–7 zor; zoru olmayan konuda bir alttaki), ebeveyn ayarı (Kolay/Orta/Zor) bunu değiştirir;
// çizimler gecikmeli yüklenir (açılışta studio-boyama-svg.js inmez), sayfa açılınca gelir; r01… bölgesine dokununca dolar (< 50 ms); Bitti kartı açılır.
const {chromium}=require('playwright');const {execFileSync}=require('child_process');const path=require('path');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  try{execFileSync(process.execPath,[path.join(__dirname,'..','tools','studio-boyama.mjs'),'--denetle'],{stdio:'pipe'})}catch(e){fail(String(e.stderr||e.message).trim())}
  const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);
  for(const [age,dif,ornek,vp] of [[3,'easy','st2_vehicles_bus_easy',{width:390,height:844}],[4,'easy','st1_animals_lion_easy',{width:820,height:1180}],[5,'medium','st2_food_cake_medium',{width:1180,height:820}],[6,'hard','st2_nature_rainbow_hard',{width:390,height:844}]]){
    const p=await open({b,U,errs,age,noHide:true,vp});let svgIndi=false;p.on('request',r=>{if(r.url().includes('studio-boyama-svg.js'))svgIndi=true});
    const r=await P(p,([d,o])=>({toplam:SPICS.length,oyunda:PICS.some(x=>x.studio),gorunen:CPICS().filter(ageOK).filter(x=>x.studio).map(x=>x.dif),
      ornek:ageOK(byId(o)),s6:CPICS().filter(x=>x.studio==='S6'&&ageOK(x)).map(x=>x.dif)}),[dif,ornek]);
    if(r.toplam!==860)fail(age+'y: Studio sayfa sayısı '+r.toplam);/* Sprint 37: S24–S33 ile 460 → 660; S34–S39 ile 780; S40–S43 ile 860 */if(r.oyunda)fail(age+'y: Studio sayfası oyun havuzunda (PICS)');
    const yanlis=r.gorunen.filter(x=>x!==dif&&!(dif==='hard'&&x==='medium'));if(yanlis.length)fail(age+'y: yanlış zorluk görünüyor: '+[...new Set(yanlis)]);
    if(!r.ornek)fail(age+'y: '+ornek+' görünmüyor');if(age===6&&!r.s6.includes('medium'))fail('6y: zoru olmayan S6 konusu orta sürümüyle görünmeli');
    if(svgIndi)fail(age+'y: çizim dosyası açılışta indi (gecikmeli olmalı)');
    await P(p,id=>{P.paintMode='tap';openPic(id)},ornek);await p.waitForFunction(()=>document.querySelectorAll('#page .r').length>=4,null,{timeout:8000}).catch(()=>fail(age+'y: sayfa açılmadı'));
    const box=await P(p,()=>{const r=document.querySelector('#page .r[data-k="r01"]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}});
    const ms=await P(p,({x,y})=>{const pg=document.getElementById('page');const t=performance.now();for(const k of ['pointerdown','pointerup'])pg.dispatchEvent(new PointerEvent(k,{clientX:x,clientY:y,bubbles:true,pointerId:1,isPrimary:true}));
      const r=[...pg.querySelectorAll('.r')].some(e=>e.getAttribute('fill')!=='#fff');return r?performance.now()-t:-1},box);
    if(ms<0)fail(age+'y: dokununca bölge dolmadı');else if(ms>50)fail(age+'y: doldurma '+Math.round(ms)+' ms > 50 ms');
    await P(p,()=>finish());await p.waitForFunction(()=>document.getElementById('done').classList.contains('on'),null,{timeout:9000}).catch(()=>fail(age+'y: bitti kartı açılmadı'));
    await p.close()}
  // ebeveyn ayarı: 6 yaşta "Kolay" seçilince kolay sayfalar
  {const p=await open({b,U,errs,age:6,noHide:true});await P(p,()=>{show('parent');renderLvlSet()});
    const btn=await P(p,()=>[...document.querySelectorAll('#pLvl button')].map(b=>b.textContent));if(btn.join()!=='Otomatik,Kolay,Orta,Zor')fail('ebeveyn ayarı düğmeleri: '+btn);
    await P(p,()=>document.querySelector('#pLvl [data-lv="easy"]').click());
    const d=await P(p,()=>[...new Set(CPICS().filter(ageOK).filter(x=>x.studio).map(x=>x.dif))].join());if(d!=='easy')fail('Kolay seçilince görünen: '+d);
    await P(p,()=>document.querySelector('#pLvl [data-lv="auto"]').click());const d2=await P(p,()=>P.colorLvl===undefined&&sbLevel());if(d2!=='hard')fail('Otomatik geri dönmedi: '+d2);
    await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('studio-boyama: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('studio-boyama: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
