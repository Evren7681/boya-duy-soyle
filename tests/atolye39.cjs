// Sprint 39: S34–S39 dünyaları. Keşif'te 6 yeni oda ve K1 düzeni (yeni dünyalar şeridi; 3–4 yaşta "Bütün odalar"), yeni sayfalar
// "Yeni!" rafında ve çıkartma veriyor, "Kâğıt Tekne Yolculuğu" masalı (Studio sahne arka planı), akşam fener yürüyüşü
// (bugünün 3 kelimesi fenerlerde, dokununca yanar, ritüel bekletilmez), Papatya odasında piknik sepeti + ebeveyn #pPiknik.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const R=path.join(__dirname,'..');
  const YENI39=['ruzgar','elma','dere','kelebek','fener','papatya'];/* Sprint 39 odaları; S40–S43 sonrası Yeni dünyalar = en son 6 oda */
  {if(!/'atolye38\.js','atolye39\.js'/.test(fs.readFileSync(path.join(R,'gec.js'),'utf8')))fail('atolye39.js atolye38\'den hemen sonra yüklenmiyor');
    for(const f of ['sw.js','tools/build.mjs'])if(!fs.readFileSync(path.join(R,f),'utf8').includes("'atolye39.js'"))fail(f+' atolye39.js\'i içermiyor');
    const a37=fs.readFileSync(path.join(R,'atolye37.js'),'utf8');for(const s of ['S34','S35','S36','S37','S38','S39'])if(!a37.includes(`${s}:[[`))fail('atolye37 çıkartma tablosunda yok: '+s)}
  const KESIF_N=JSON.parse(fs.readFileSync(path.join(R,'content/kesif.json'),'utf8')).kategoriler.length;/* S40–S43 ile 34 */
  const U=await srv.start();const b=await chromium.launch();
  const boy=(p,s)=>E(p,q=>{const e=document.querySelector(q);if(!e)return 0;const r=e.getBoundingClientRect();return Math.min(r.width,r.height)},s);
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,async()=>{await BDS_GEC.ready});
  // 1 · Keşif: 6 yeni oda üst şeritte, eski 24 altta; her yeni odada iki grup kart ve sahne
  await E(p,()=>__t.show('kesif'));await W(p,800);
  {const d=await E(p,()=>({yeni:[...document.querySelectorAll('#kesif .ks-yeni [data-kscat]')].map(e=>e.dataset.kscat),tum:document.querySelectorAll('#kesif [data-kscat]').length,hepsi:!!document.getElementById('ksHepsi')}));
    const SON6=await E(p,()=>KESIF.slice(-6).map(x=>x.id).join());if(d.yeni.join()!==SON6)fail('yeni dünyalar şeridi en son 6 oda değil: '+d.yeni.join());if(d.tum!==KESIF_N)fail('6 yaşta '+KESIF_N+' kapı beklenirdi: '+d.tum);if(d.hepsi)fail('6 yaşta "Bütün odalar" düğmesi çıkmamalı')}
  for(const id of YENI39){const c=await E(p,i=>{const c=KESIF.find(x=>x.id===i);return c&&{g:c.gruplar.length,k:c.gruplar.map(g=>g.kartlar.length),rakam:c.gruplar.some(g=>g.kartlar.some(k=>/\d/.test(k.en+k.tr)))}},id);
    if(!c){fail('Keşif odası yok: '+id);continue}if(c.g!==2||c.k.some(n=>n<5))fail(id+': kart grupları eksik '+JSON.stringify(c.k));if(c.rakam)fail(id+': kart adında rakam (rozet / numara) var')}
  // 3 · Masal
  {const t=await E(p,()=>{const t=TALES.find(x=>x.id==='kagit_tekne');return t&&{n:t.scenes.length,w:t.scenes.map(s=>s.w),q:t.scenes.filter(s=>s.q).length,ok:t.scenes.every(s=>byId(s.p))}});
    if(!t)fail('Kâğıt Tekne Yolculuğu masalı yok');else{if(t.n!==4||!t.ok)fail('masal sahneleri: '+JSON.stringify(t));if(t.q<1)fail('masalda soru yok')}
    if(t){await E(p,()=>{__t.show('tales')});await W(p,500);await E(p,()=>openTale('kagit_tekne','listen'));await p.waitForSelector('#tlStage svg.tk-bg',{timeout:10000}).catch(()=>fail('masalda Studio sahne arka planı yok'));
      const s1=await E(p,()=>{const s=document.querySelector('#tlStage svg.tk-bg');return s?s.outerHTML.length:0});
      await E(p,()=>{stopSpeech();tl.i=2;taleScene()});await W(p,600);const s3=await E(p,()=>{const s=document.querySelector('#tlStage svg.tk-bg');return s?s.outerHTML.length:0});
      if(!s3)fail('3. sahnede arka plan yok');else if(s3===s1)fail('3. sahnenin arka planı değişmedi (kelebek serası)');
      if((await E(p,()=>document.querySelectorAll('#tlStage svg.tbg').length))!==1)fail('sahnede birden çok arka plan');
      await E(p,()=>{stopSpeech();finishTale()});await W(p,500);/* masal sonu kutlaması kapanır. .138: asıl kutlama (#win) masal bitince ~3,9 sn sonra açılır (tasarım gereği, .137'de de); geç açılınca sonraki Keşif kapısının önünü kapatıyordu: onu da bekle, sonra kapat (denetim aynı) */
      await p.waitForSelector('#win.on',{timeout:8000}).catch(()=>{});await E(p,()=>{document.querySelectorAll('#cele.on,#win.on,.modal.on').forEach(e=>e.classList.remove('on'))})}}
  // B · Piknik sepeti
  await E(p,()=>__t.show('kesif'));await W(p,600);await p.click('[data-kscat="papatya"]');await p.waitForSelector('#ksSepet',{timeout:8000}).catch(()=>fail('Papatya odasında piknik sepeti yok'));
  if(await p.$('#ksSepet')){const L=await E(p,()=>[...document.querySelectorAll('#ksBody [data-ksg="1"]')].map(e=>e.dataset.ksk));
    await p.click(`#ksBody [data-ksk="${L[0]}"]`);await W(p,250);await p.click(`#ksBody [data-ksk="${L[0]}"]`);await W(p,250);
    if((await p.$$('#ksSepet .sp-y.on')).length!==1)fail('aynı eşya sepete iki kez girdi ya da hiç girmedi');
    await p.click('#ksBody [data-ksg="0"]');await W(p,250);if((await p.$$('#ksSepet .sp-y.on')).length!==1)fail('dost kartı sepete girdi');
    for(const id of L.slice(1,4)){await p.click(`#ksBody [data-ksk="${id}"]`);await W(p,250)}
    if((await p.$$('#ksSepet .sp-y.on')).length!==4)fail('4 eşya sepete girmedi');if(!(await p.$('#spYeni')))fail('sepet dolunca "Yeni sepet" yok');else if(await boy(p,'#spYeni')<96)fail('Yeni sepet düğmesi küçük');
    const S=await E(p,()=>__t.P.at39&&__t.P.at39.sepet);if(!S||S.ids.length!==4)fail('sepet kaydedilmedi');
    await p.click('#ksDoors');await W(p,300);await p.click('[data-kscat="dere"]');await W(p,500);if(await p.isVisible('#ksSepet'))fail('başka odada sepet görünüyor');
    await E(p,()=>{localStorage.setItem('bds_pkat','{}');__t.show('parent')});await p.waitForSelector('#pPiknik',{timeout:8000}).catch(()=>fail('ebeveyn piknik kartı yok'));
    if(await p.$('#pPiknik')){const t=await p.textContent('#pPiknik');if(!/Papatya/.test(t)||!/İngilizce söyleyin/.test(t))fail('piknik kartı metni: '+t.slice(0,160));if((await p.$$('#pPiknik b[lang="en"]')).length!==4)fail('sepetteki 4 eşya listelenmedi')}}
  // A · Akşam fener yürüyüşü (gerçek ritüel akışı)
  await E(p,()=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'));const P=__t.P,d=day();const n=Date.now();P.heardT={star:n-1000};P.saidT={apple:{n:1,t:n-500,st:0}};d.words=['cat','star'];P.limit=10;d.sec=10*60;P.ritD='';__t.save()});
  await E(p,()=>__t.show('journey'));await W(p,1200);
  if(await E(p,()=>__t.scr)!=='stop'||await p.isHidden('#stopRit'))fail('ritüel açılmadı');else{
    for(const id of ['pajamas','blanket','dim_lamp']){await p.click(`#ritSteps [data-rit="${id}"]`,{force:true});await W(p,250)}
    await p.waitForSelector('#ritSteps .rit-fener .rit-wi .rf-l',{timeout:6000}).catch(()=>fail('kelimeler fenerde gelmedi'));
    const f=await E(p,()=>[...document.querySelectorAll('#ritSteps .rit-wi')].map(x=>({ic:x.dataset.ic,yan:x.classList.contains('yan'),rol:x.getAttribute('role'),ad:x.getAttribute('aria-label')||''})));
    if(f.length!==3)fail('3 fener yok: '+f.length);if(f.some(x=>x.rol!=='button'||!/Feneri yak/.test(x.ad)))fail('fener dokunulabilir / adlı değil');
    await open.clr(p);await p.click('#ritSteps .rit-wi:nth-child(3)',{force:true});await W(p,200);
    if(!(await E(p,()=>document.querySelector('#ritSteps .rit-wi:nth-child(3)').classList.contains('yan'))))fail('dokunulan fener yanmadı');if(!/cat/.test(await open.said(p)))fail('fener kelimeyi söylemedi');
    await W(p,4500);const y=await E(p,()=>({yan:document.querySelectorAll('#ritSteps .rit-wi.yan').length,ates:!!document.querySelector('#ritSteps .rf-ates')}));
    if(y.yan!==3)fail('fenerler kendiliğinden yanmadı: '+y.yan);if(!y.ates)fail('üç fener yanınca ateşböcekleri yok');
    await W(p,9000);if(!(await p.isVisible('#msDone')))fail('fener yürüyüşü ritüeli bekletti (iyi geceler gelmedi)')}
  await p.close();
  // 3 yaş: ilk ekranda yeni dünyalar + büyük "Bütün odalar"; açınca eski odalar; Odalar'a dönünce açık kalır; yeni sayfa çıkartması
  {const q=await open({b,U,errs,age:3,noHide:true});await E(q,async()=>{await BDS_GEC.ready;__t.show('kesif')});await W(q,800);
    const d=await E(q,()=>({n:document.querySelectorAll('#kesif [data-kscat]').length,min:Math.min(...[...document.querySelectorAll('#kesif .ks-door')].map(b=>{const r=b.getBoundingClientRect();return Math.min(r.width,r.height)}))}));
    if(d.n!==6)fail('3 yaşta ilk ekranda 6 kapı beklenirdi: '+d.n);if(d.min<96)fail('3 yaşta yeni kapı küçük '+d.min);if(await boy(q,'#ksHepsi')<96)fail('Bütün odalar düğmesi küçük');
    await open.clr(q);await q.click('#ksHepsi');await W(q,300);if((await q.$$('#kesif [data-kscat]')).length!==KESIF_N)fail('Bütün odalar '+KESIF_N+' kapıyı açmadı');if(!/All the rooms/.test(await open.said(q)))fail('Bütün odalar sesli değil');
    await q.click('[data-kscat="uzay"]');await W(q,500);await q.click('#ksDoors');await W(q,300);if(await q.$('#ksHepsi'))fail('odadan dönünce liste yine kapandı');
    await E(q,()=>__t.show('hub'));await W(q,300);await E(q,()=>__t.show('kesif'));await W(q,500);if(!(await q.$('#ksHepsi')))fail('Keşif yeniden açılınca liste kısa hâline dönmedi');
    // yeni paketten (S34–S39) 3 yaşa uygun bir sayfa bitince o dünyanın çıkartması
    const r=await E(q,async()=>{await sbLoad();const x=CPICS().find(p=>/^S3[4-9]$/.test(p.studio)&&ageOK(p));if(!x)return null;openPic(x.id);return x.studio});
    const ODA={S34:'ruzgar',S35:'elma',S36:'dere',S37:'kelebek',S38:'fener',S39:'papatya'};if(!r)fail('3 yaşa uygun S34–S39 sayfası yok');else{await W(q,900);await E(q,()=>finish());await W(q,900);const k=await E(q,()=>(__t.P.at37.stk||[]).slice(-1)[0]);
      if(!k||k.cat!==ODA[r])fail(r+' sayfası '+ODA[r]+' çıkartması vermedi: '+JSON.stringify(k));if(!(await q.$('#yrStk')))fail('bitişte yeni çıkartma görünmedi')}
    await q.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye39:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye39: tamam')})().catch(e=>{console.error(e);process.exit(1)});
