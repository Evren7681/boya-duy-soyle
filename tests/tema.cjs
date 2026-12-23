// Sprint 4 (yeni plan): Tema motoru (temalar.js ← content/temalar/*.json) + Kelime Albümü + 6 etkinlik (4 mevcut oyun tema kelimeleriyle + Ağla Topla + Gölge).
//  · araç çıktısı güncel; kasabada tema kartı → tema ekranı; 6 etkinlik ≥ 96 px (3 görünüm); albümde yaşa göre kelime (3–4: 4, 5: 6, 6–7: 8)
//  · Gölge: 5 doğru → etkinlik işaretli + tema çıkartması + kelimeler aralıklı tekrara yazılır; yanlışta ipucu (2. yanlış), kaybetme yok
//  · Ağla Topla: doğru canlıyı ağa sürükle → sayılır; mevcut oyun (Dinle-Bul) tema kelimeleriyle oynar, tur bitince işaretlenir
//  · 4 etkinlik → şişede mektup; ebeveyn temayı sabitler / otomatiğe döner; tema haftalık döner
const {chromium}=require('playwright');const {execFileSync}=require('child_process');const path=require('path');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);
  try{execFileSync(process.execPath,[path.join(__dirname,'..','tools','tema.mjs'),'--denetle'],{stdio:'pipe'})}catch(e){fail(String(e.stderr||e.message).trim())}
  const U=await srv.start();const b=await chromium.launch();
  for(const [age,vp,nw] of [[4,{width:390,height:844},4],[5,{width:820,height:1180},6],[6,{width:1180,height:820},8]]){const tag=age+'y '+vp.width;
    const p=await open({b,U,errs,age,vp,noHide:true});await E(p,()=>{__t.P.temaSel='okyanus';__t.save();__t.show('hub')});await p.waitForTimeout(400);
    if(!(await p.isVisible('#hubTema')))fail(tag+': kasabada tema kartı yok');else{await p.click('#hubTema');await p.waitForTimeout(800)}
    const r=await E(p,()=>({scr:__t.scr,acts:[...document.querySelectorAll('#tmActs .tm-act')].map(b=>{const q=b.getBoundingClientRect();return Math.min(q.width,q.height)}),
      cards:document.querySelectorAll('#tmAlb .tm-card').length,over:document.documentElement.scrollWidth>innerWidth+1,col:document.querySelectorAll('#tmCol .tm-pg').length}));
    if(r.scr!=='tema')fail(tag+': tema ekranı açılmadı');if(r.acts.length!==6)fail(tag+': etkinlik sayısı '+r.acts.length);if(Math.min(...r.acts)<96)fail(tag+': etkinlik düğmesi '+Math.round(Math.min(...r.acts))+' px');
    if(r.cards!==nw)fail(tag+': albüm kartı '+r.cards+' (beklenen '+nw+')');if(r.over)fail(tag+': yatay taşma');if(!r.col)fail(tag+': tema boyama rafı boş');
    await p.close()}
  {const p=await open({b,U,errs,age:6,noHide:true});await E(p,()=>{__t.P.temaSel='okyanus';__t.save();__t.show('tema')});await p.waitForTimeout(600);
    // Gölge: 1 yanlış + 1 yanlış → ipucu; sonra 5 doğru
    await p.click('[data-tact="shadow"]');await p.waitForTimeout(300);
    const wr=await E(p,()=>{const T=document.querySelector('.tm-shadow').dataset.pic;return [...document.querySelectorAll('.tm-opt')].find(b=>b.dataset.opt!==T).dataset.opt});
    await p.click(`.tm-opt[data-opt="${wr}"]`);await p.click(`.tm-opt[data-opt="${wr}"]`);await p.waitForTimeout(200);
    if(!(await E(p,()=>!!document.querySelector('.tm-opt.hint'))))fail('gölge: 2. yanlıştan sonra ipucu yok');
    for(let i=0;i<5;i++){const t=await E(p,()=>document.querySelector('.tm-shadow')?document.querySelector('.tm-shadow').dataset.pic:null);if(!t){fail('gölge turu erken bitti');break}
      await p.click(`.tm-opt[data-opt="${t}"]`);await p.waitForTimeout(1500)}
    const s=await E(p,()=>{const k='okyanus|'+window.BDS_KABUK.weekKey();const S=__t.P.tema[k];return {done:!!(S&&S.done.shadow),stk:(__t.P.temaStk||{}).okyanus||0,seen:BDS_TEMA.temaWords().filter(id=>BDS_TEMA.stageOf(id)>=0).length,mark:!!document.querySelector('[data-tact="shadow"].done')}});
    if(!s.done||!s.mark)fail('gölge: 5 doğrudan sonra etkinlik işaretlenmedi');if(s.stk!==1)fail('gölge: tema çıkartması verilmedi ('+s.stk+')');if(s.seen<1)fail('gölge: kelimeler tekrara yazılmadı');
    // Ağla Topla: sürükle-bırak
    await p.click('[data-tact="net"]');await p.waitForTimeout(300);
    const tgt=await E(p,()=>{const said=(window.__said||[]).slice(-2).join(' ');const o=[...document.querySelectorAll('.tm-opt')].find(b=>said.includes('Catch the '+byId(b.dataset.opt).en+'!'));return o?o.dataset.opt:null});
    if(!tgt)fail('ağla topla: söylenen hedef bulunamadı');else{const box=await E(p,id=>{const a=document.querySelector(`.tm-opt[data-opt="${id}"]`).getBoundingClientRect(),n=document.getElementById('tmNet').getBoundingClientRect();return {ax:a.x+a.width/2,ay:a.y+a.height/2,nx:n.x+n.width/2,ny:n.y+n.height/2}},tgt);
      await p.mouse.move(box.ax,box.ay);await p.mouse.down();await p.mouse.move((box.ax+box.nx)/2,(box.ay+box.ny)/2,{steps:5});await p.mouse.move(box.nx,box.ny,{steps:5});await p.mouse.up();await p.waitForTimeout(300);
      if(!(await E(p,()=>!!document.querySelector('#tmNet.got'))))fail('ağla topla: ağa sürüklenen doğru canlı sayılmadı')}
    await p.click('#tmStop');
    // mevcut oyun (Dinle-Bul) tema kelimeleriyle; tur bitince işaret
    await p.click('[data-tact="find"]');await p.waitForTimeout(800);
    const f=await E(p,()=>({scr:__t.scr,pool:run&&run.pool,from:run&&run.from,inT:run&&BDS_TEMA.temaWords().includes(pic.id)}));
    if(f.scr!=='fun'||f.from!=='tema'||!f.inT)fail('dinle-bul tema kelimeleriyle başlamadı: '+JSON.stringify(f));
    await E(p,()=>{run.n=run.need-1;roundWin({})});await p.waitForTimeout(300);if(!(await E(p,()=>!!__t.P.tema['okyanus|'+window.BDS_KABUK.weekKey()].done.find)))fail('dinle-bul turu bitince işaretlenmedi');
    // 4 etkinlik → şişede mektup
    await E(p,()=>{const S=__t.P.tema['okyanus|'+window.BDS_KABUK.weekKey()];S.done.memory=1;S.done.bpop=1;__t.save();__t.show('tema')});await p.waitForTimeout(500);
    if(!(await p.isVisible('#tmMek')))fail('4 etkinlikten sonra şişede mektup yok');else{await p.click('#tmMek');await p.waitForTimeout(300);if(!(await p.isVisible('.tm-letter')))fail('mektup açılmadı');
      if(!(await E(p,()=>__t.P.tema['okyanus|'+window.BDS_KABUK.weekKey()].mek===1)))fail('mektup okundu işareti yok')}
    // ebeveyn: sabitle / otomatik; haftalık dönüş
    await E(p,()=>{document.querySelectorAll('#win.on,#cele.on').forEach(e=>e.classList.remove('on'));__t.show('parent')});await p.waitForTimeout(300);await p.click('#pTabs [data-pt="plan"]');
    if(!(await p.isVisible('#pTema')))fail('ebeveyn tema kartı yok');else{await p.click('[data-tsel="dinozor"]');if(await E(p,()=>BDS_TEMA.temaCur().id)!=='dinozor')fail('ebeveyn seçimi uygulanmadı');
      await p.click('[data-tsel="auto"]');if(await E(p,()=>__t.P.temaSel!==undefined))fail('otomatiğe dönmedi')}
    const rot=await E(p,()=>{const w=window.BDS_KABUK.weekKey;const a=BDS_TEMA.temaCur().id;const d=new Date();d.setDate(d.getDate()+7);window.BDS_KABUK.weekKey=()=>{const x=new Date(d);x.setDate(x.getDate()-((x.getDay()+6)%7));return x.getFullYear()+'-'+(x.getMonth()+1)+'-'+x.getDate()};const b=BDS_TEMA.temaCur().id;window.BDS_KABUK.weekKey=w;return [a,b]});
    if(rot[0]===rot[1])fail('tema haftalık dönmüyor: '+rot);
    await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('tema: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('tema: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
