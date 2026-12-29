// Sprint 37 (Studio S24–S33 · O1 · 2 · A · B): boyama "Yeni!" rafı (#yeniRaf; 5–7 yaşta 4, 3–4 yaşta 2 büyük sayfa, gün içinde aynı, ertesi gün yenilenir),
// Keşif'te 6 yeni oda (rozet / kilometre taşı çıkartması yok, çakışan dosya adları önekli), yeni paketlerden sayfa bitince çıkartma (#yrStk, Hazinem #hzYeni),
// ebeveyn "Bu ay yeni" (#pYeni) → ertesi gün ana ekranda #hubYeni.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const R=path.join(__dirname,'..');
  // veri denetimi (tarayıcısız)
  {if(!/'atolye36\.js','atolye37\.js'/.test(fs.readFileSync(path.join(R,'gec.js'),'utf8')))fail('atolye37.js atolye36\'dan hemen sonra yüklenmiyor');
    for(const f of ['sw.js','tools/build.mjs'])if(!fs.readFileSync(path.join(R,f),'utf8').includes("'atolye37.js'"))fail(f+' atolye37.js\'i içermiyor');
    const K=JSON.parse(fs.readFileSync(path.join(R,'content/kesif.json'),'utf8')).kategoriler;const yeni=['liman','sato','carsi','ekspres','agacev','comlek'];
    for(const id of yeni)if(!K.some(c=>c.id===id))fail('Keşif odası yok: '+id);
    for(const c of K.filter(c=>yeni.includes(c.id)))for(const g of c.gruplar)for(const k of g.kartlar){if(/badge|trophy/.test(k)||/\d/.test(path.basename(k).replace(/^stk_/,'')))fail('çocuğa anlamsız kilometre taşı çıkartması: '+k)}
    const js=fs.readFileSync(path.join(R,'kesif.js'),'utf8');if(!/"S24_stk_sea_turtle"/.test(js))fail('çakışan kart adı öneklenmemiş (S24 stk_sea_turtle)');
    const sv=fs.readFileSync(path.join(R,'kesif-svg.js'),'utf8');if(!/"stk_sea_turtle":/.test(sv)||!/"S24_stk_sea_turtle":/.test(sv))fail('iki kaplumbağa çizimi ayrı tutulmuyor')}
  const U=await srv.start();const b=await chromium.launch();
  const kucuk=(p,s)=>E(p,q=>Math.min(...[...document.querySelectorAll(q)].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})),s);
  const p=await open({b,U,errs,age:6,noHide:true});
  const kapat=()=>E(p,()=>document.querySelectorAll('#cele,#win,#surp').forEach(x=>x.classList.remove('on')));/* kutlama / sürpriz pencerelerini çocuk gibi kapat */
  // O1 Yeni! rafı
  await E(p,async()=>{await BDS_GEC.ready;__t.show('home')});await p.waitForSelector('#yeniRaf [data-yeni]',{timeout:8000}).catch(()=>fail('boyama ekranında Yeni! rafı yok'));
  const R1=await E(p,()=>{const ids=[...document.querySelectorAll('#yeniRaf [data-yeni]')].map(b=>b.dataset.yeni);return {ids,ok:ids.every(id=>{const x=byId(id);return x&&BDS_AT37.YENI.includes(x.studio)&&ageOK(x)}),once:!!document.getElementById('yeniRaf').nextElementSibling&&document.getElementById('yeniRaf').nextElementSibling.id==='groups'}});
  if(R1.ids.length!==4)fail('6 yaşta rafta 4 sayfa değil: '+R1.ids.length);if(!R1.ok)fail('rafta yeni paketlerden olmayan ya da yaşa uymayan sayfa');if(!R1.once)fail('raf kategori düğmelerinin üstünde değil');
  if(await kucuk(p,'#yeniRaf [data-yeni]')<48)fail('raf düğmesi 48 px altında');
  await W(p,1500);if(!(await E(p,()=>!!document.querySelector('#yeniRaf .yr-i svg'))))fail('raf sayfalarının resmi çizilmedi');
  {const ayni=await E(p,()=>BDS_AT37.rafSec().join());if(ayni!==R1.ids.join())fail('aynı gün raf değişti');
    const ert=await E(p,()=>{const S=__t.P.at37;S.raf.d='2026-12-19';return BDS_AT37.rafSec()});if(ert.some(id=>R1.ids.includes(id)))fail('ertesi gün dünkü sayfalar yine rafta: '+ert)}
  await E(p,()=>__t.show('home'));await W(p,300);await p.fill('#picQ','kedi');await W(p,300);if(await p.$('#yeniRaf'))fail('arama yazılınca raf gizlenmedi');await p.fill('#picQ','');await W(p,300);
  if(!(await p.$('#yeniRaf')))fail('arama silinince raf geri gelmedi');
  // A sayfa bitince çıkartma
  const id=await E(p,()=>document.querySelector('#yeniRaf [data-yeni]').dataset.yeni);await open.clr(p);await E(p,()=>document.getElementById('yeniRaf').scrollIntoView({block:'center'}));/* alt menü rafın üstünde kalmasın */await p.click(`#yeniRaf [data-yeni="${id}"]`);await W(p,1500);
  if(!/A new page/.test(await open.said(p)))fail('rafta dokununca Umi söylemedi');if(await E(p,()=>pic&&pic.id)!==id)fail('raftaki sayfa açılmadı');
  await open.clr(p);await E(p,()=>{const f=P.fills[pic.id]=P.fills[pic.id]||{};f[pic.main||'r01']='#e53935';finish()});await p.waitForSelector('#yrStk',{timeout:5000}).catch(()=>fail('yeni sayfa bitince çıkartma gösterilmedi'));
  const S1=await E(p,()=>(__t.P.at37.stk||[]).slice());if(S1.length!==1||S1[0].p!==id||!['liman','sato','carsi','ekspres','agacev','comlek','ruzgar','elma','dere','kelebek','fener','papatya','gokkusagi','hatira','balon','hazine'].includes(S1[0].cat)/* Sprint 39: S34–S39 dünyaları da */)fail('çıkartma kaydı: '+JSON.stringify(S1));
  await W(p,2200);if(!/A new sticker/.test(await open.said(p)))fail('çıkartmayı Umi söylemedi');if(!(await E(p,()=>!!document.querySelector('#yrStk .yr-si svg'))))fail('çıkartma resmi yok');
  await kapat();await E(p,()=>{document.getElementById('done').classList.remove('on');finish()});await W(p,600);if(await E(p,()=>(__t.P.at37.stk||[]).length)!==1)fail('aynı sayfa ikinci kez çıkartma verdi');
  {const eski=await E(p,()=>{const x=CPICS().find(q=>q.studio&&!BDS_AT37.YENI.includes(q.studio)&&ageOK(q));if(!x)return null;openPic(x.id);return x.id});
    if(eski){await W(p,1200);await E(p,()=>{document.getElementById('done').classList.remove('on');const f=P.fills[pic.id]=P.fills[pic.id]||{};f[pic.main||'r01']='#1e88e5';finish()});await W(p,500);
      if(await E(p,()=>(__t.P.at37.stk||[]).length)!==1)fail('eski paketten sayfa da çıkartma verdi')}}
  await kapat();await E(p,()=>{document.getElementById('done').classList.remove('on');__t.P.albTop='st';__t.save();__t.show('album')});
  await p.waitForSelector('#hzYeni',{timeout:8000}).catch(()=>fail('Hazinem\'de Boyadıkça topladıklarım yok'));
  if(await p.$('#hzYeni')){await W(p,1500);if(!(await E(p,()=>!!document.querySelector('#hzYeni .hzy-i svg'))))fail('Hazinem çıkartma resmi yok')}
  // B ebeveyn → ertesi gün ana ekran
  await E(p,()=>{localStorage.setItem('bds_pkat','{}');__t.show('parent')});await p.waitForSelector('#pYeni [data-pyeni]',{timeout:8000}).catch(()=>fail('ebeveyn Bu ay yeni kartı yok'));
  if(await p.$('#pYeni')){if((await p.$$('#pYeni [data-pyeni]')).length!==16)fail('16 dünya yok');/* Sprint 39: S34–S39 ile 6 → 12; S40–S43 ile 16 */if(!/\d+ sayfa/.test(await p.textContent('#pYeni')))fail('sayfa sayısı yok');
    await p.click('#pYeni [data-pyeni="liman"]');await W(p,300);const on=await E(p,()=>__t.P.at37.oner);if(!on||on.w!=='liman')fail('öneri kaydedilmedi: '+JSON.stringify(on));if(!/Seçildi/.test(await p.textContent('#pYeni')))fail('seçim gösterilmedi')}
  await E(p,()=>__t.show('hub'));await W(p,1600);if(await p.$('#hubYeni'))fail('öneri aynı gün ana ekranda çıktı (yarın çıkmalı)');
  await E(p,()=>{const S=__t.P.at37;S.oner.d=__t.dk().replace(/-(\d+)$/,(m,g)=>'-'+(g-1||1));if(S.oner.d===__t.dk())S.oner.d='2026-12-19';__t.save();__t.show('hub')});
  await p.waitForSelector('#hubYeni',{timeout:6000}).catch(()=>fail('ertesi gün ana ekranda öneri yok'));
  if(await p.$('#hubYeni')){if(await kucuk(p,'#hubYeni')<96)fail('öneri kartı küçük');const hid=await E(p,()=>document.getElementById('hubYeni').dataset.id);
    if(!(await E(p,i=>['S24','S28'].includes(byId(i).studio),hid)))fail('öneri seçilen dünyadan değil');
    await kapat();await p.click('#hubYeni');await W(p,1500);if(await E(p,()=>pic&&pic.id)!==hid)fail('öneri sayfayı açmadı');if(!(await E(p,()=>__t.P.at37.oner.kul)))fail('öneri kullanıldı işaretlenmedi');
    await E(p,()=>__t.show('hub'));await W(p,1500);if(await p.$('#hubYeni'))fail('kullanılan öneri yine çıktı')}
  await p.close();
  // 3 yaş: 2 büyük sayfa
  {const q=await open({b,U,errs,age:3,noHide:true});await E(q,async()=>{await BDS_GEC.ready;__t.show('home')});await q.waitForSelector('#yeniRaf [data-yeni]',{timeout:8000}).catch(()=>fail('3 yaşta raf yok'));
    if(await q.$('#yeniRaf')){if((await q.$$('#yeniRaf [data-yeni]')).length!==2)fail('3 yaşta 2 sayfa değil');if(!(await E(q,()=>document.getElementById('yeniRaf').previousElementSibling.id==='grid')))fail('3 yaşta raf resimlerin altında değil (ilk resimler ilk ekranda kalmalı)');if(await kucuk(q,'#yeniRaf [data-yeni]')<96)fail('3 yaşta raf düğmesi 96 px altında')}
    // Keşif'te yeni oda açılır
    await E(q,()=>__t.show('kesif'));await W(q,800);if(await q.$('#ksDoors'))await q.click('#ksDoors').catch(()=>{});/* Sprint 39 · K1: 3 yaşta eski odalar "Bütün odalar" arkasında */if(await q.$('#ksHepsi'))await q.click('#ksHepsi');await q.waitForSelector('[data-kscat="liman"]',{timeout:6000}).catch(()=>fail('Keşif\'te Liman kapısı yok'));
    if(await q.$('[data-kscat="liman"]')){await q.click('[data-kscat="liman"]');await W(q,1200);const n=await E(q,()=>document.querySelectorAll('#ksRoom [data-ks], #ksRoom .ks-card, #ksRoom button[data-kk]').length);if(!(await q.isVisible('#ksRoom[data-room="liman"]')))fail('Liman odası açılmadı')}
    await q.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye37:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye37: tamam')})().catch(e=>{console.error(e);process.exit(1)});
