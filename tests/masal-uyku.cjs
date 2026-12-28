// Paket 3 + Paket 4 entegrasyonu: 20 oynanabilir etkileşimli masal (Masal Ağaç Evi rafı, akşam Uyku Masalları önde,
// boyanan eser masal kahramanı, Umi pozları, 3–4 yaş 2 nokta / 5–7 yaş 3 nokta + karar, İyilik Ağacı yaprağı),
// "Umi'yi Uyut" 3 adımlı kapanış, Duygu Pusulası (Nefes Balonu, Öfke → Gökkuşağı), ebeveyn kartları ve Hatıra Kartı PNG.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
  // ---- saf: paket.js ----
  {const c={window:{},console,document:{documentElement:{dataset:{}}}};vm.createContext(c);vm.runInContext(R('paket.js'),c);const W=c.window;
    for(const k of ['BDS_PLAYABLE_TALES','BDS_STORY_SCENES','BDS_STORY_ENGINE','BDS_EMOTION_REGULATION','BDS_BEDTIME_RITUAL','BDS_DINNER_CARDS','BDS_COPLAY_KEEPSAKE'])if(!W[k])fail('paket.js: '+k+' yok');
    if(!W.BDS_SCENES.bedtime||!/ritual-blanket-layer/.test(W.BDS_SCENES.bedtime))fail('uyku sahnesi gömülmedi');
    const T=W.BDS_PLAYABLE_TALES.PLAYABLE_TALES_20,E=W.BDS_STORY_ENGINE;if(T.length!==20||T.filter(t=>t.isBedtime).length!==5)fail('20 masal / 5 uyku masalı yok');
    if(!E.getRecommendedTales({sunPhase:'set'}).slice(0,5).every(t=>t.isBedtime)||E.getRecommendedTales({timePart:'day'})[0].isBedtime)fail('uyku masalı önerisi');
    if(W.BDS_DINNER_CARDS.DINNER_CARDS_30.length!==30)fail('30 sohbet kartı yok')}
  const U=await srv.start();const b=await chromium.launch();
  const T='get PT(){return PT},show,openPic,mlLoad,mlFromPic,byId,applyAgeLook,prof,day,dk,get P(){return P},get scr(){return scr},save';
  const start=async(age,o={})=>{const p=await b.newPage({viewport:o.vp||{width:390,height:844},acceptDownloads:true});p.on('pageerror',e=>fail(`JS (${age}): `+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|Failed to load resource/.test(m.text()))fail(`konsol (${age}): `+m.text())});
    if(o.time)await p.clock.install({time:new Date(o.time)});
    // masal motoru koddaki sahnelerle sınanır (paket 03a/03b sahneleri tests/kod-paketleri.cjs'te)
    await p.addInitScript(()=>{Object.defineProperty(window,'BDS_SCENES_03A',{configurable:true,get(){},set(){}});Object.defineProperty(window,'BDS_SCENES_03B',{configurable:true,get(){},set(){}})});
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss){const sp=ss.speak.bind(ss);ss.speak=u=>{window.__said.push(u.text);try{sp(u)}catch(e){};setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},30)}}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,`;window.__t={${T}}}`);r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');
    if(o.time)await p.clock.runFor(1500);else await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await p.waitForTimeout(500);
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));return p};
  const said=p=>p.evaluate(()=>window.__said.join(' | '));const clr=p=>p.evaluate(()=>{window.__said.length=0});
  const W=(p,ms)=>p.waitForTimeout(ms);
  // öğrenme-kilitli engel: görünüyorsa doğru seçeneği seçip yolun açılmasını bekler
  const gate=async p=>{if(await p.isVisible('#ptGate .ob-o')){const i=await p.evaluate(()=>__t.PT.gate.G.opts.findIndex(z=>z.ok));await p.click(`#ptGate .ob-o[data-ob-i="${i}"]`);await W(p,1700)}};
  const nx=async p=>{await gate(p);await p.click('#ptNext')};

  // ---- 1) 6 yaş, gündüz: Magic Loop kahramanı, Umi pozu, 3 nokta + karar, yaprak ----
  {const p=await start(6,{time:'2026-12-16T10:00:00'});await p.clock.resume();
    // mor + sarı fil boyandı (Magic Loop kaydı)
    await p.evaluate(()=>{const P=__t.P;P.fills.pk_elephant={ele_body:'#8e24aa',ele_head:'#8e24aa',ele_ear_l:'#8e24aa',ele_ear_r:'#fdd835'};__t.mlFromPic(__t.byId('pk_elephant'))});
    if(!(await p.evaluate(()=>__t.mlLoad().some(c=>c.wordEn==='elephant'))))fail('fil kaydedilmedi');
    await p.evaluate(()=>__t.show('tales'));await W(p,400);
    const cards=await p.$$eval('#ptShelf [data-pt-tale]',x=>x.map(b=>[b.dataset.ptTale,b.classList.contains('bed')]));const nT=20+(await p.evaluate(()=>((window.BDS_STUDIO&&BDS_STUDIO.tales)||[]).length));if(cards.length!==nT)fail(`rafta ${nT} masal yok (20 + stüdyo): `+cards.length);if(cards[0]&&cards[0][1])fail('gündüz uyku masalı en üstte');
    const ord=await p.evaluate(()=>{const g=document.querySelector('#tales .seg2'),sh=document.getElementById('ptShelf');return !!(g.compareDocumentPosition(sh)&Node.DOCUMENT_POSITION_FOLLOWING)});if(!ord)fail('masal rafı sekmelerin altında değil');
    await clr(p);await p.click('#ptShelf [data-pt-tale="lion_and_tiny_mouse"]');await W(p,500);
    if(await p.evaluate(()=>__t.scr)!=='ptale')fail('masal ekranı açılmadı');
    const hero=await p.evaluate(()=>{const i=document.querySelector('#ptStage [data-story-hero-slot] image');return i?decodeURIComponent(i.getAttribute('href')):''});
    if(!hero.includes('#8e24aa'))fail('boyanan fil masal kahramanı olmadı');
    if(!await p.$('#ptStage [data-story-bobo-slot] image'))fail('Umi masal sahnesinde yok');
    await W(p,600);const s1=await said(p);if(!/Look! Your purple elephant joined the story!/.test(s1))fail('kahraman cümlesi yok: '+s1);
    if(!/In the whispering forest/.test(s1))fail('5–7 yaş zengin metin okunmadı: '+s1);
    if(await p.$$eval('#ptHs [data-hs]',x=>x.length)!==3)fail('5–7 yaşta 3 sıcak nokta yok');
    const pose0=await p.$eval('#ptStage [data-story-bobo-slot]',g=>g.dataset.pose);
    await clr(p);await p.click(`#ptHs [data-hs="forest_lantern"]`,{force:true});await W(p,200);
    if(await p.$eval('#ptStage [data-story-bobo-slot]',g=>g.dataset.pose)!=='surprised'||pose0==='surprised')fail('dokunuşta Umi pozu değişmedi');
    if(!/Warm golden light!/.test(await said(p)))fail('sıcak nokta cümlesi yok');
    await nx(p);await W(p,300);
    if(await p.isHidden('#ptChoices'))fail('5–7 yaşta karar kartı yok');if(!(await p.$eval('#ptNext',x=>x.disabled)))fail('karar vermeden ilerlenebiliyor');
    await clr(p);await p.click('#ptChoices [data-ch="untangle"]');await W(p,200);if(!/We untangled it gently/.test(await said(p)))fail('karar yanıtı yok');
    const vt0=await p.evaluate(()=>(__t.P.vt||[]).length);
    await nx(p);await W(p,300);await clr(p);await nx(p);await W(p,400);
    if(await p.isHidden('#ptDone'))fail('masal sonu kartı yok');
    const vt=await p.evaluate(()=>__t.P.vt.slice(-1)[0]);if(await p.evaluate(()=>__t.P.vt.length)!==vt0+1||vt.k!=='leaf'||vt.src!=='tale'||vt.v!=='yardim')fail('İyilik Ağacına yaprak eklenmedi: '+JSON.stringify(vt));
    if(!/A new Helping Others leaf bloomed on your Kindness Tree!/.test(await said(p)))fail('yaprak cümlesi söylenmedi: '+await said(p));
    if(await p.$eval('#ptStage [data-story-bobo-slot]',g=>g.dataset.pose)!=='celebrate_dance')fail('masal sonunda Umi dans etmiyor');
    // aynı gün tekrar: yaprak çoğalmaz
    await p.evaluate(()=>__t.show('tales'));await p.click('#ptShelf [data-pt-tale="lion_and_tiny_mouse"]');await W(p,300);for(let i=0;i<3;i++){if(await p.isVisible('#ptChoices [data-ch]'))await p.click('#ptChoices [data-ch="untangle"]');await nx(p);await W(p,150)}
    if(await p.evaluate(()=>__t.P.vt.length)!==vt0+1)fail('aynı masal aynı gün ikinci yaprak verdi');
    // ---- Duygu Pusulası: üzgün → 3 nefes; kızgın → karala → gökkuşağı
    await p.evaluate(()=>__t.show('feel'));await W(p,300);if(await p.$$eval('#eComp [data-ec]',x=>x.length)!==5)fail('5 duygu yok');
    await clr(p);await p.click('#eComp [data-ec="uzgun"]');await W(p,200);if(!await p.$('#eTool #ecBal svg'))fail('nefes balonu açılmadı');
    if(await p.$$eval('#ecN i',x=>x.length)!==3)fail('5–7 yaşta 3 nefes değil');
    if(!/It is okay to feel sad/.test(await said(p)))fail('Umi duygu cümlesi yok');
    const bb=await p.$eval('#ecBal',e=>{e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});
    for(let i=0;i<3;i++){await p.mouse.move(bb[0],bb[1]);await p.mouse.down();await W(p,800);await p.mouse.up();await W(p,150)}
    if(!/Wonderful! I feel calm now!/.test(await said(p)))fail('nefes bitiş cümlesi yok: '+await said(p));
    await clr(p);await p.click('#eComp [data-ec="kizgin"]');await W(p,200);
    const cv=await p.$eval('#ecCv',e=>{e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]});
    await p.mouse.move(cv[0]+cv[2]*.2,cv[1]+cv[3]*.3);await p.mouse.down();for(let i=1;i<12;i++)await p.mouse.move(cv[0]+cv[2]*(.2+i*.05),cv[1]+cv[3]*(i%2?.7:.3));await p.mouse.up();
    await p.click('#ecBroom');await W(p,150);const px=await p.$eval('#ecCv',c=>{const x=c.getContext('2d');const r=Math.min(c.width*.42,c.height*.82),d=x.getImageData(c.width/2,Math.round(c.height+16-r),1,1).data;return [...d].slice(0,3).join()});
    if(px==='255,249,238')fail('süpürge gökkuşağı çizmedi');if(!/The storm has passed/.test(await said(p)))fail('gökkuşağı cümlesi yok');
    // ---- teraryum kasaba haritasından da açılır (Değerler'deki kartın aynısı) ----
    await p.evaluate(()=>__t.show('journey'));await W(p,600);
    if(!await p.$('#wMap #wmTer'))fail('haritada teraryum düğmesi yok');else{if(await p.$eval('#wmTer',b=>{const r=b.getBoundingClientRect();return Math.min(r.width,r.height)})<48)fail('teraryum düğmesi 48px altında');await p.click('#wmTer',{force:true});await W(p,700);
      if(await p.evaluate(()=>__t.scr)!=='terra')fail('teraryum haritadan açılmadı');
      if(!await p.$('#terraHost #vTerraC #vTerra svg'))fail('teraryum ekranında sahne yok');
      if(!(await p.$$('#terraHost .ter-cr')).length)fail('teraryumda boyanan fil yok');
      await p.evaluate(()=>__t.show('values'));await W(p,400);if(!await p.$('#values #vTerraC'))fail('teraryum kartı Değerler\'e geri dönmedi')}
    // ---- ebeveyn: sohbet kartı, birlikte oyunlar, hatıra kartı PNG
    await p.evaluate(()=>__t.show('parent'));await W(p,400);
    const q=await p.evaluate(()=>BDS_DINNER_CARDS.getTodayDinnerCard().tableQuestionTr);if(!(await p.textContent('#pDin')).includes(q))fail('günün sohbet kartı yok');
    if(await p.$$eval('#pCop details',x=>x.length)!==3)fail('3 birlikte oyna oyunu yok');if(/Paket \d/.test(await p.textContent('#pCop')))fail('ebeveyn metninde iç paket adı kaldı');
    await p.click('#pKeepGo');await p.waitForSelector('#pKeepSave',{timeout:8000}).catch(()=>{});await p.evaluate(()=>{try{Object.defineProperty(navigator,'canShare',{value:undefined,configurable:true})}catch(e){}});const dl=p.waitForEvent('download',{timeout:8000}).catch(()=>null);await p.click('#pKeepSave').catch(()=>{});const d=await dl;
    const png=await p.evaluate(()=>new Promise(r=>{const i=document.querySelector('#pKeepPrev img');if(!i)return r(null);const go=()=>r([i.src.slice(0,22),i.naturalWidth,i.naturalHeight]);i.complete?go():i.onload=go}));
    // Paket 06 varsa haftalık çerçeve 1080×1080 kare, yoksa eski kart 1080×720
    if(!png||png[0]!=='data:image/png;base64,'||png[1]!==1080||![720,1080].includes(png[2]))fail('hatıra kartı PNG değil: '+png);
    if(!d||!/^hatira-karti-[\w-]+\.png$/.test(d.suggestedFilename()))fail('PNG indirme başlamadı '+(d?d.suggestedFilename():'yok'));
    await p.close()}
  // ---- 2) 3 yaş, akşam: uyku masalları önde, kısa metin, 2 büyük nokta, karar yok; 2 nefes ----
  {const p=await start(3,{time:'2026-12-16T19:30:00'});await p.clock.resume();
    await p.evaluate(()=>__t.show('tales'));await W(p,400);
    if(await p.isVisible('#taFcT')&&await p.getAttribute('#taFcT','aria-expanded')==='false'){await p.click('#taFcT');await W(p,200)}
    const bed=await p.$$eval('#ptShelf [data-pt-tale]',x=>x.slice(0,5).map(b=>b.classList.contains('bed')));if(bed.length!==5||bed.some(v=>!v))fail('akşam 5 uyku masalı en üstte değil');
    await clr(p);await p.click('#ptShelf [data-pt-tale="bobo_shares_apples"]');await W(p,500);
    if(!/Umi sees a red apple! Yum!/.test(await said(p)))fail('3–4 yaş kısa metin okunmadı');
    const hs=await p.$$eval('#ptHs [data-hs]',x=>x.map(b=>[b.classList.contains('big'),Math.round(b.getBoundingClientRect().width)]));if(hs.length!==2||hs.some(h=>!h[0]||h[1]<60))fail('3–4 yaşta 2 büyük nokta yok: '+JSON.stringify(hs));
    await nx(p);await W(p,200);if(!(await p.isHidden('#ptChoices')))fail('3–4 yaşta karar kartı çıktı');
    await nx(p);await W(p,200);await nx(p);await W(p,300);if(await p.isHidden('#ptDone'))fail('3 yaşta masal bitmedi');
    await p.evaluate(()=>__t.show('feel'));await W(p,300);await p.click('#eComp [data-ec="korkmus"]');await W(p,150);if(await p.$$eval('#ecN i',x=>x.length)!==2)fail('3–4 yaşta 2 nefes değil');
    // ---- 3) Umi'yi Uyut: oyun güneşi battı → 3 adım ----
    await p.evaluate(()=>{__t.P.limit=10;__t.day().sec=10*60;__t.save()});await clr(p);await p.evaluate(()=>__t.show('journey'));await W(p,1200);
    if(await p.evaluate(()=>__t.scr)!=='stop')fail('süre bitince kapanış ekranı açılmadı');
    if(await p.isHidden('#stopRit'))fail('Umi\'yi Uyut ritüeli görünmüyor');if(await p.isVisible('#msDone'))fail('ritüel bitmeden görev düğmesi görünüyor');
    if(!await p.isVisible('#stopParent'))fail('ritüelde ebeveyn kapısı kayboldu');
    if(!/The play sun is sleeping!/.test(await said(p)))fail('ritüel girişi söylenmedi');
    const op=q=>p.$eval('#ritSv '+q,e=>+e.getAttribute('opacity'));
    if(await op('#ritual-pajama-layer')!==0)fail('pijama baştan giyik');
    if(!(await p.$eval('#ritSteps [data-rit="blanket"]',x=>x.disabled)))fail('adımlar sırasız');
    for(const [id,en] of [['pajamas','My starry pajamas are so soft'],['blanket','So warm and cozy'],['dim_lamp','Umi is fast asleep! Good night']]){await clr(p);await p.click(`#ritSteps [data-rit="${id}"]`,{force:true});await W(p,250);if(!(await said(p)).includes(en))fail(`ritüel adımı ${id}: `+await said(p))}
    if(await op('#ritual-pajama-layer')!==1||await op('#ritual-blanket-layer')!==1||await op('#ritual-lamp-glow')>.3||await op('#ritual-eyes-asleep')!==1||await op('#ritual-zzz-layer')!==1)fail('uyku sahnesi katmanları güncellenmedi');
    const nW=await p.$$eval('#ritSteps .rit-wi',x=>x.length);await W(p,1500+nW*2600);if(!await p.isVisible('#msDone'))fail('ritüel sonrası iyi geceler / görev ekranı açılmadı');
    if(await p.evaluate(()=>__t.P.ritD)!==await p.evaluate(()=>__t.dk()))fail('ritüel bugün için kaydedilmedi');
    // süre dolmuşken uygulama yeniden açılırsa doğrudan ritüel gelir (açılışta hata yok); aynı gün ikinci kez gelmez
    const setRit=v=>p.evaluate(v=>{const id=JSON.parse(localStorage.bds_pid),k='bds_p_'+id,P=JSON.parse(localStorage[k]);const d=new Date();P.ritD=v?d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate():'';localStorage[k]=JSON.stringify(P)},v);
    await setRit(false);await p.reload();await W(p,1500);if(await p.evaluate(()=>document.querySelector('.scr.on').id)!=='stop'||!await p.isVisible('#stopRit'))fail('açılışta Umi\'yi Uyut gelmedi');
    await setRit(true);await p.reload();await W(p,1500);if(await p.isVisible('#stopRit'))fail('ritüel aynı gün tekrar açıldı');
    await p.close()}
  await b.close();srv.stop&&srv.stop();
  if(errs.length){console.error('✗ masal-uyku:\n  '+errs.join('\n  '));process.exit(1)}
  console.log('✓ masal-uyku: 20 etkileşimli masal, kahraman enjeksiyonu, yaş akışı, yaprak, Umi\'yi Uyut, duygu pusulası, hatıra kartı PNG');process.exit(0)})();
