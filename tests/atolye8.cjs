// Sprint 8: "Sağlık ve doğa" rafı. Geri Dönüşüm (yanlış kutuda ipucu, park temizlenir, ev görevi → ebeveyn "Yaptık" → İyilik Ağacı yaprağı),
// Trafik (ışık dokununca değişir, yeşilde geç / kırmızıda dur, 4 doğru → madalya), Minik Mühendis (blok ekle, sürükle, Sanat Duvarı'na kaydet),
// Minik Doktor (4 araç → iyileşir) + Beş Duyu (3–4 yaş 2 seçenek), Sağlıklı Gün (işaretle, 5'i → yıldız; fırçalama tekerlemesi), ebeveyn aferin kartı,
// iki raflı menü, 96 px hedefler 3 görünümde, Hazinem 320/340 kalkanları.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const U=await srv.start();const b=await chromium.launch();
  const small=async(p,vp,what)=>{const m=await E(p,()=>{const L=[...document.querySelectorAll('#at7 button')].filter(b=>b.offsetParent&&!b.closest('.hdr')&&!b.classList.contains('a8-pc')).map(b=>{const r=b.getBoundingClientRect();return Math.min(r.width,r.height)});return {min:Math.min(...L),over:document.documentElement.scrollWidth>innerWidth+1}});
    if(m.min<72)fail(vp.width+' '+what+': küçük düğme '+m.min);if(m.over)fail(vp.width+' '+what+': yatay taşma')};
  for(const vp of [{width:390,height:844},{width:820,height:1180},{width:1180,height:820}]){const p=await open({b,U,errs,age:4,vp,noHide:true});
    await E(p,()=>__t.show('at7'));await p.waitForTimeout(300);await E(p,()=>BDS_AT7.showAll());await p.waitForSelector('[data-a7="geri"] svg',{timeout:8000});if((await p.locator('#at7 .a7-shelf').count())!==3)fail(vp.width+': üç raf yok (Sprint 14 Keşif ve hikâye rafı)');await small(p,vp,'menü');
    for(const k of ['geri','trafik','muhendis','doktor','saglik']){await E(p,k=>BDS_AT7.open(k),k);await p.waitForTimeout(400);await small(p,vp,k)}await p.close()}
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,()=>__t.show('at7'));await p.waitForTimeout(300);await E(p,()=>BDS_AT7.showAll());await p.waitForSelector('[data-a7="geri"] svg');
  // geri dönüşüm
  await p.click('[data-a7="geri"]');await p.waitForSelector('[data-gb]');if((await p.locator('[data-gb]').count())!==5)fail('6 yaşta 5 kutu yok');
  for(let i=0;i<6;i++){const it=await E(p,()=>{const s=BDS_AT8.state;return s.left[s.done][1]});
    if(i===0){const w=await E(p,a=>[...document.querySelectorAll('[data-gb]')].map(b=>b.dataset.gb).find(x=>x!==a),it);await p.click(`[data-gb="${w}"]`);await p.click(`[data-gb="${w}"]`);if(!(await p.$(`[data-gb="${it}"].a7-glow`)))fail('geri dönüşümde ipucu yok')}
    await p.click(`[data-gb="${it}"]`);await p.waitForTimeout(1200)}
  await p.waitForSelector('#a8Ev');if(!(await E(p,()=>BDS_AT7.st().b.geri)))fail('doğa madalyası yok');
  // ebeveyn ev görevi → yaprak
  const v0=await E(p,()=>(__t.P.vt||[]).length);await E(p,()=>__t.show('parent'));await p.waitForTimeout(400);await E(p,()=>{const t=document.querySelector('#pTabs [data-pt="plan"]');t&&t.click()});await p.waitForTimeout(300);
  if(!(await p.isVisible('#pAferin')))fail('aferin kartı yok');await p.click('#pEvOk');const v1=await E(p,()=>(__t.P.vt||[]).length);if(v1!==v0+1)fail('ev görevi yaprak eklemedi');
  // trafik
  await E(p,()=>{__t.show('at7')});await p.waitForTimeout(300);await E(p,()=>BDS_AT7.open('trafik'));await p.waitForSelector('#a8Light');
  await p.click('[data-ts="go"]');if((await E(p,()=>BDS_AT8.state.n))!==0)fail('kırmızıda geç kabul edildi');
  await p.click('[data-ts="stop"]');await p.click('#a8Light');await p.click('[data-ts="go"]');await p.click('#a8Light');await p.click('[data-ts="stop"]');await p.click('#a8Light');await p.click('[data-ts="go"]');
  await p.waitForSelector('#a7Done',{timeout:5000});if(!(await E(p,()=>BDS_AT7.st().b.trafik)))fail('trafik madalyası yok');
  // mühendis
  await E(p,()=>BDS_AT7.open('muhendis'));await p.waitForSelector('[data-bk]');for(const k of ['b_arch','b_gear','b_windmill'])await p.click(`[data-bk="${k}"]`);
  const pc=await p.locator('#a8Build .a8-pc').nth(1).boundingBox(),bb=await p.locator('#a8Build').boundingBox();await p.mouse.move(pc.x+pc.width/2,pc.y+pc.height/2);await p.mouse.down();await p.mouse.move(bb.x+bb.width*.8,bb.y+bb.height*.3,{steps:6});await p.mouse.up();
  if((await E(p,()=>BDS_AT8.state.items[1].x))<70)fail('blok sürüklenmedi');const g0=await E(p,()=>JSON.parse(localStorage['bds_g_'+JSON.parse(localStorage.bds_pid)]||'[]').length);
  await p.click('#a8Save');await p.waitForSelector('#a7Done',{timeout:6000});const g1=await E(p,()=>JSON.parse(localStorage['bds_g_'+JSON.parse(localStorage.bds_pid)]||'[]').length);if(g1!==g0+1)fail('yapı Sanat Duvarına kaydedilmedi');
  // doktor + beş duyu
  await E(p,()=>BDS_AT7.open('doktor'));await p.waitForSelector('[data-dk]');for(const k of ['d_thermo','d_steth','d_mirror','d_bandage'])await p.click(`[data-dk="${k}"]`);await p.waitForSelector('#a8Pat:not(.sad)');await p.waitForSelector('#a7Done');
  await p.click('[data-dt="sense"]');if((await p.locator('[data-sn]').count())!==5)fail('6 yaşta 5 duyu seçeneği yok');
  for(let q=0;q<5;q++){await p.waitForSelector('[data-sn]');const a=await E(p,()=>BDS_AT8.state.order[BDS_AT8.state.q][0]);await p.click(`[data-sn="${a}"]`);await p.waitForTimeout(1400)}
  await p.waitForSelector('#a7Done');if(!(await E(p,()=>BDS_AT7.st().b.duyu)))fail('beş duyu rozeti yok');
  // sağlıklı gün + fırçalama
  await E(p,()=>BDS_AT7.open('saglik'));await p.waitForSelector('[data-hb]');await p.click('#a8Brush');await p.waitForSelector('#a8Sand');await p.click('#a8BrDone');await p.waitForSelector('[data-hb="h_teeth"][aria-pressed="true"]');
  for(const k of ['h_hands','h_water','h_fruit','h_sleep'])await p.click(`[data-hb="${k}"]`);await p.waitForSelector('#a7Done');if(!(await E(p,()=>BDS_AT7.st().b.saglik)))fail('sağlıklı yıldız yok');
  await p.click('[data-hb="h_water"]');if(await E(p,()=>(BDS_AT8.st().rut[Object.keys(BDS_AT8.st().rut).pop()]||[]).includes('h_water')))fail('işaret kaldırılamıyor');
  // 3–4 yaş: 2 kutu, 2 duyu
  {const q=await open({b,U,errs,age:3,noHide:true});await E(q,()=>__t.show('at7'));await q.waitForTimeout(300);await E(q,()=>BDS_AT7.showAll());await q.waitForSelector('[data-a7="geri"] svg');await E(q,()=>BDS_AT7.open('geri'));await q.waitForSelector('[data-gb]');
    if((await q.locator('[data-gb]').count())!==2)fail('3 yaşta kutu sayısı 2 değil');await E(q,()=>BDS_AT7.open('doktor'));await q.waitForSelector('[data-dt="sense"]');await q.click('[data-dt="sense"]');if((await q.locator('[data-sn]').count())!==2)fail('3 yaşta duyu seçeneği 2 değil');await q.close()}
  // Hazinem
  await E(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForTimeout(900);const hz=await E(p,()=>({b:document.querySelectorAll('#a7Hz .a7-hzi').length,m:document.querySelectorAll('#a7Hz .a7-ms').length}));
  if(hz.b<6||hz.m!==5)fail('Hazinem rozet/kalkan (Sprint 15: 400 boyama tacı dahil 5 kilometre taşı) '+JSON.stringify(hz));
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye8:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye8: tamam')})().catch(e=>{console.error(e);process.exit(1)});
