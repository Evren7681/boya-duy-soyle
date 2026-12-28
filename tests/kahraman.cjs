// Sprint 5 (yeni plan): Kendi kahramanım + Drama sahnesi + Çiz bakalım (cihazda tanıma) + Umi çiziyor + günlük + ebeveyn.
//  · kahraman: kostüm ya da kendi resmi + ad → kaydedilir, kasabada kartı ve Umi'nin yanında görünür, masala kendiliğinden girer
//  · drama: yaşa göre replik (3–4 tek kelime, 6–7 iki seçenek); hareket komutu; sonunda perde + günlük; ses kaydı yalnız ebeveyn açarsa istenir
//  · Çiz bakalım: hedef şekil çizilince tanınır ve kelime öğrenilir; başka bir şey çizilince "yanlış" denmez, nazikçe tekrar önerilir
//  · Umi çiziyor: doğru resim → kelime öğrenilir; 2 yanlışta ipucu; 3 tur → günlük
//  · ebeveyn: Gelişim'de çizerek/oynayarak öğrenilen kelimeler + günlük; Plan'da ses kaydı izni
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const U=await srv.start();const b=await chromium.launch();
  for(const vp of [{width:390,height:844},{width:820,height:1180},{width:1180,height:820}]){const p=await open({b,U,errs,age:5,vp,noHide:true});await E(p,()=>__t.show('kahraman'));await p.waitForTimeout(400);
    const m=await E(p,()=>{const L=[...document.querySelectorAll('#kahraman .kh-act,#kahraman .kh-new')].map(b=>{const r=b.getBoundingClientRect();return Math.min(r.width,r.height)});return {min:Math.min(...L),n:L.length,over:document.documentElement.scrollWidth>innerWidth+1}});
    if(m.n<4||m.min<96)fail(vp.width+': kahraman düğmeleri '+JSON.stringify(m));if(m.over)fail(vp.width+': yatay taşma');await p.close()}
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,()=>{navigator.mediaDevices&&(navigator.mediaDevices.getUserMedia=()=>{window.__gum=(window.__gum||0)+1;return Promise.reject(new Error('yok'))});__t.show('kahraman')});await p.waitForTimeout(400);
  // kahraman yap
  await p.click('#khNew');await p.waitForSelector('[data-kost]',{timeout:8000});const kn=await p.locator('[data-kost]').count();if(kn<15)fail('kostüm sayısı '+kn);
  await p.click('[data-kost="babi_chef"]');await p.click('[data-kname="1"]');await p.waitForTimeout(300);
  const h=await E(p,()=>({h:__t.P.hero,card:!!document.querySelector('#khTop .kh-card svg')}));if(!h.h||h.h.k!=='babi_chef'||h.h.name[0]!=='Cloud')fail('kahraman kaydedilmedi: '+JSON.stringify(h.h));if(!h.card)fail('kahraman kartı görünmüyor');
  await E(p,()=>__t.show('hub'));await p.waitForTimeout(900);if(!(await p.isVisible('#hubKahraman')))fail('kasabada kahraman kartı yok');if(!(await E(p,()=>!!document.querySelector('#hubPortals .town-h svg'))))fail('kahraman kasabada Umi yanında değil');
  if(!(await E(p,()=>{const c=BDS_KAHRAMAN_API.heroCreation();return c&&/^data:image\/svg\+xml/.test(c.svgDataUrl)&&c.wordEn==='cloud'})))fail('masal için kahraman nesnesi yok');
  // drama (6 yaş: seçenekli), ses kaydı kapalı → mikrofon istenmez
  await E(p,()=>__t.show('kahraman'));await p.click('[data-kact="drama"]');await p.click('[data-drs="ocean"]');await p.waitForTimeout(700);let guard=0,saw2=false;
  while(guard++<20){if(await p.$('.kh-curtain'))break;if(await p.$('#drNext')){await p.click('#drNext');await p.waitForTimeout(250);continue}
    const n=await p.locator('[data-drsay]').count();if(n){if(n>=2)saw2=true;await p.click('[data-drsay="0"]');await p.waitForTimeout(1600);continue}await p.waitForTimeout(300)}
  if(!(await p.$('.kh-curtain')))fail('drama sonuna gelinmedi');if(!saw2)fail('6–7 yaşta iki seçenekli replik yok');
  const d=await E(p,()=>({log:(__t.P.heroLog||[])[0],w:(__t.P.s5w||{}).whale,gum:window.__gum||0}));if(!d.log||!/sahnede/.test(d.log.tr))fail('drama günlüğe yazılmadı');if(!d.w)fail('dramadaki kelime öğrenilmedi');if(d.gum)fail('ses kaydı kapalıyken mikrofon istendi');
  await p.click('#khClose');
  // ses kaydı açık → mikrofon istenir
  await E(p,()=>{__t.P.dramaRec=1;__t.save()});await p.click('[data-kact="drama"]');await p.click('[data-drs="party"]');await p.waitForTimeout(900);if(!(await E(p,()=>window.__gum||0)))fail('ses kaydı açıkken mikrofon istenmedi');await p.click('#khClose');
  // Çiz bakalım: hedefi çiz → tanınır; başka şekil → nazik
  await p.click('[data-kact="ciz"]');await p.waitForTimeout(300);
  const draw=async w=>{const box=await E(p,()=>{const r=document.getElementById('khCv').getBoundingClientRect();return {x:r.x,y:r.y,s:r.width/100}});const T=await E(p,w=>Tanima.templates[w],w);
    for(const st of T){await p.mouse.move(box.x+st[0][0]*box.s*.8+box.s*10,box.y+st[0][1]*box.s*.8+box.s*10);await p.mouse.down();for(const q of st.slice(1))await p.mouse.move(box.x+q[0]*box.s*.8+box.s*10,box.y+q[1]*box.s*.8+box.s*10,{steps:2});await p.mouse.up()}};
  const tgt=await E(p,()=>document.querySelector('#khPlay .kh-ask b').textContent.replace(/^Draw an? |!$/g,''));const tid=await E(p,en=>(BDS_KAHRAMAN_API.czWords().find(w=>byId(w).en===en)),tgt);
  const other=(tid==='rain'||tid==='rainbow'||tid==='fish')?'ball':'rain';/* Sprint 36: balık hedefinde yağmur çizimi ilk 3'te balık çıkıyor (ölçüldü: tanıyıcı şablonları); kontrol aynı *//* gökkuşağı hedefinde yağmur yayı gökkuşağına benzer (Sprint 26: rastgele hedefte ara sıra düşüyordu); kontrol aynı */await draw(other);await p.click('#khDone');await p.waitForTimeout(300);const msg=await p.textContent('#khMsg');
  if(!/Ne güzel/.test(msg)||/yanlış/i.test(msg))fail('başka şekilde nazik cevap yok: '+msg);
  await p.click('#khClr');await draw(tid);await p.click('#khDone');await p.waitForTimeout(300);if(!(await E(p,id=>!!(__t.P.s5w||{})[id],tid)))fail('çizilen hedef tanınmadı: '+tid+' / '+(await p.textContent('#khMsg')));
  await p.click('#khClose');
  // Umi çiziyor: 2 yanlış → ipucu; doğru → öğrenildi
  await p.click('[data-kact="umi"]');await p.waitForTimeout(400);const ok=await E(p,()=>{const ps=[...document.querySelectorAll('[data-uco]')].map(b=>b.dataset.uco);return ps});
  // Sprint 19: hedef çizimin bütün çizgileriyle bulunur (yalnız ilk nokta iki şekilde aynı olabiliyordu → arada yanlış hedef)
  const tw=await E(p,()=>{const D=[...document.querySelectorAll('.kh-uc path')].map(x=>x.getAttribute('d')).join('|');for(const b of document.querySelectorAll('[data-uco]')){const T=Tanima.templates[b.dataset.uco];if(T&&T.map(st=>'M'+st.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' L')).join('|')===D)return b.dataset.uco}return null});
  if(!tw)fail('Umi çiziyor: hedef bulunamadı');else{const wr=ok.find(x=>x!==tw);await p.click(`[data-uco="${wr}"]`);await p.click(`[data-uco="${wr}"]`);await p.waitForTimeout(200);
    if(!(await p.$('.kh-o.hint')))fail('Umi çiziyor: 2 yanlışta ipucu yok');await p.click(`[data-uco="${tw}"]`);await p.waitForTimeout(300);if(!(await E(p,id=>!!(__t.P.s5w||{})[id],tw)))fail('Umi çiziyor: doğru seçimde kelime öğrenilmedi')}
  await p.click('#khClose');
  // masal: kahraman kendiliğinden masala girer
  await E(p,()=>__t.show('tales'));await p.waitForTimeout(2000);const tid2=await E(p,()=>{const b=document.querySelector('[data-pt-tale]');return b&&b.dataset.ptTale});
  if(!tid2)fail('masal bulunamadı');else{await E(p,id=>openPtale(id),tid2);await p.waitForTimeout(1200);if(!(await E(p,()=>!!(PT&&PT.s&&PT.s.heroCreation&&/^hero_/.test(PT.s.heroCreation.id)))))fail('kahraman masala girmedi')}
  // ebeveyn
  await E(p,()=>__t.show('parent'));await p.waitForTimeout(300);await p.click('#pTabs [data-pt="gel"]');if(!/whale/.test(await p.textContent('#pS5').catch(()=>'')))fail('ebeveyn Gelişim kartında kelimeler yok');
  await p.click('#pTabs [data-pt="plan"]');await p.click('[data-drrec="0"]');if(await E(p,()=>__t.P.dramaRec))fail('ses kaydı kapatılamadı');
  await p.close();
  // 3–4 yaş: tek kelimelik replik
  {const q=await open({b,U,errs,age:4,noHide:true});await E(q,()=>{__t.P.hero={k:'umi_beach',name:['Star','Yıldız']};__t.save();__t.show('kahraman')});await q.click('[data-kact="drama"]');await q.click('[data-drs="dino"]');await q.waitForTimeout(700);
    let g=0,txt=null;while(g++<10&&!txt){if(await q.$('[data-drsay]')){txt=await q.textContent('[data-drsay] b');break}if(await q.$('#drNext')){await q.click('#drNext');await q.waitForTimeout(250)}else await q.waitForTimeout(300)}
    if(!txt||txt.trim().split(/\s+/).length>1)fail('3–4 yaşta replik tek kelime değil: '+txt);await q.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('kahraman: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('kahraman: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
