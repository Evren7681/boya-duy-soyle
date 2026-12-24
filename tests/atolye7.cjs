// Sprint 7: Kasaba Atölyeleri. Fırın (first/then/last sırası, sipariş sayısı kadar tepsi, aile siparişi), Veteriner (4 bakım → mutlu, 4 hayvan → rozet),
// Mevsimler (yanlışta nazik ipucu, 4 doğru → rozet; 3–4 yaşta 2 seçenek), Günüm (sıralama), Bilgi Yarışması (yanlışta ipucu, 5 soru → rozet, puan/geri sayım yok),
// mevsim penceresi (takvime göre), Hazinem rozet + kilometre taşları, içerik paketi kapatılınca gizlenir, 96 px hedefler 3 görünümde, yeni kostümler Kahramanım/Kukla'da.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const U=await srv.start();const b=await chromium.launch();
  const small=async(p,vp,what)=>{const m=await E(p,()=>{const L=[...document.querySelectorAll('#at7 button')].filter(b=>b.offsetParent&&!b.closest('.hdr')).map(b=>{const r=b.getBoundingClientRect();return Math.min(r.width,r.height)});return {min:Math.min(...L),over:document.documentElement.scrollWidth>innerWidth+1}});
    if(m.min<72)fail(vp.width+' '+what+': küçük düğme '+m.min);if(m.over)fail(vp.width+' '+what+': yatay taşma')};
  for(const vp of [{width:390,height:844},{width:820,height:1180},{width:1180,height:820}]){const p=await open({b,U,errs,age:4,vp,noHide:true});
    await E(p,()=>__t.show('at7'));await p.waitForTimeout(300);await E(p,()=>BDS_AT7.showAll());await p.waitForSelector('[data-a7="firin"] svg',{timeout:8000});await small(p,vp,'menü');
    for(const k of ['firin','vet','mevsim','yarisma']){await E(p,k=>BDS_AT7.open(k),k);await p.waitForTimeout(250);await small(p,vp,k)}await p.close()}
  // fırın
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,()=>__t.show('hub'));await p.waitForTimeout(700);
  if(!(await p.isVisible('#hubAt7')))fail('ana ekranda Kasaba Atölyeleri kartı yok');
  const ss=await E(p,()=>[BDS_AT7.season(new Date(2026,0,5)),BDS_AT7.season(new Date(2026,3,5)),BDS_AT7.season(new Date(2026,6,5)),BDS_AT7.season(new Date(2026,9,5))]);
  if(ss.join()!=='winter,spring,summer,autumn')fail('mevsim penceresi takvime uymuyor '+ss);
  await p.click('#hubAt7');await p.waitForSelector('[data-a7="firin"] svg');await p.click('[data-a7="firin"]');await p.waitForSelector('[data-fb="0"]');
  const n=await E(p,()=>BDS_AT7.state.n);if(!/please!$/.test(await E(p,()=>BDS_AT7.state.say)))fail('Umi siparişi İngilizce değil');
  await open.clr(p);await p.click('[data-fb="0"]');await p.waitForTimeout(150);if(!/First/.test(await open.said(p)))fail('"First" söylenmedi');await p.click('[data-fb="1"]');await p.click('[data-fb="2"]');
  for(let i=0;i<n+1;i++){await p.click('[data-ftake]');await p.waitForTimeout(60)}
  if((await p.locator('#a7Tray .a7-ti').count())!==n)fail('tepsi sipariş sayısını aşıyor / eksik');await p.waitForSelector('[data-fgive]');await p.click('[data-fgive]');await p.waitForSelector('#a7Done .a7-badge');
  if(!(await E(p,()=>BDS_AT7.st().b.firin)))fail('fırın rozeti yok');
  // aile siparişi
  await p.click('[data-a7="menu"]');await p.click('[data-a7="firin"]');await p.click('[data-a7fam]');await p.click('[data-fon="3"]');await p.click('[data-fof="simit"]');
  const fo=await E(p,()=>({f:BDS_AT7.state.f[0],n:BDS_AT7.state.n,fam:BDS_AT7.state.fam}));if(fo.f!=='simit'||fo.n!==3||!fo.fam)fail('aile siparişi uygulanmadı '+JSON.stringify(fo));
  // veteriner
  await E(p,()=>BDS_AT7.open('vet'));for(const pet of ['kitten','puppy','bunny','turtle']){await p.click(`[data-vp="${pet}"]`);await p.waitForSelector('#a7Pet.sad');
    for(const t of ['brush','steth','bandage','bowl']){await p.click(`[data-vt="${t}"]`);await p.waitForTimeout(40)}await p.waitForSelector('#a7Pet:not(.sad)');await p.waitForSelector('#a7Done');
    if(pet!=='turtle'){await E(p,()=>BDS_AT7.open('vet'))}}
  if(!(await E(p,()=>BDS_AT7.st().b.vet)))fail('veteriner rozeti 4 hayvandan sonra yok');
  // mevsimler: yanlış → ipucu, sonra doğru
  await E(p,()=>BDS_AT7.open('mevsim'));for(let r=0;r<4;r++){await p.waitForSelector('[data-ms]');const ans=await E(p,()=>BDS_AT7.state.ans);
    const wrong=await E(p,a=>[...document.querySelectorAll('[data-ms]')].map(b=>b.dataset.ms).find(x=>x!==a),ans);
    if(r===0){await open.clr(p);await p.click(`[data-ms="${wrong}"]`);await p.click(`[data-ms="${wrong}"]`);if(!(await p.$(`[data-ms="${ans}"].a7-glow`)))fail('mevsimde iki yanlıştan sonra ipucu yok')}
    await p.click(`[data-ms="${ans}"]`);await p.waitForTimeout(1500)}
  await p.waitForSelector('#a7Done');if(!(await E(p,()=>BDS_AT7.st().b.mevsim)))fail('mevsim rozeti yok');
  // günüm
  await p.click('[data-a7m="gun"]');await p.click('[data-gd="noon"]');if(await p.$('#a7Line [data-gi="0"].done'))fail('yanlış sıra kabul edildi');
  for(const k of ['morning','noon','afternoon','bedtime'])await p.click(`[data-gd="${k}"]`);await p.waitForSelector('#a7Done');
  // yarışma
  await E(p,()=>BDS_AT7.open('yarisma'));if(await p.$('#at7 .timer,#at7 [data-count]'))fail('yarışmada geri sayım var');
  const no=await p.locator('[data-qa]').count();if(no!==3)fail('6 yaşta seçenek sayısı '+no);
  for(let q=0;q<5;q++){await p.waitForSelector('[data-qa]');const id=await E(p,()=>BDS_AT7.state.ask.id);if(q===0){const w=await E(p,a=>[...document.querySelectorAll('[data-qa]')].map(b=>b.dataset.qa).find(x=>x!==a),id);await p.click(`[data-qa="${w}"]`)}
    await p.click(`[data-qa="${id}"]`);await p.waitForTimeout(1450)}
  await p.waitForSelector('#a7Done');if(!(await E(p,()=>BDS_AT7.st().b.yarisma)))fail('yarışma rozeti yok');
  // 3–4 yaş: 2 seçenek
  {const q=await open({b,U,errs,age:3,noHide:true});await E(q,()=>__t.show('at7'));await q.waitForSelector('[data-a7] svg');await E(q,()=>BDS_AT7.open('yarisma'));const c=await q.locator('[data-qa]').count();if(c!==2)fail('3 yaşta yarışma seçeneği '+c);
    await E(q,()=>BDS_AT7.open('mevsim'));const c2=await q.locator('[data-ms]').count();if(c2!==2)fail('3 yaşta mevsim seçeneği '+c2);await q.close()}
  // Hazinem
  await E(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForTimeout(800);const hz=await E(p,()=>({b:document.querySelectorAll('#a7Hz .a7-hzi').length,m:document.querySelectorAll('#a7Hz .a7-ms').length}));
  if(hz.b<4||hz.m!==5)fail('Hazinem rozet/kilometre taşı (Sprint 15: 400 boyama tacı dahil 5) '+JSON.stringify(hz));
  // kostümler
  const ks=await E(p,async()=>{await new Promise(ok=>{if(window.BDS_KAHRAMAN)return ok();const s=document.createElement('script');s.src='studio-kahraman.js';s.onload=ok;document.head.appendChild(s)});return Object.keys(BDS_KAHRAMAN.kost)});
  for(const k of ['umi_baker','babi_baker','umi_vet2','babi_quizhost','umi_seasons'])if(!ks.includes(k))fail('kostüm yok: '+k);
  // içerik paketi
  await E(p,()=>{localStorage.setItem('bds_pakOff',JSON.stringify(['at7']));BDS_VERI.applyPak();__t.show('hub')});await p.waitForTimeout(600);if(await p.isVisible('#hubAt7'))fail('kapatılan atölye paketi görünüyor');
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye7:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye7: tamam')})().catch(e=>{console.error(e);process.exit(1)});
