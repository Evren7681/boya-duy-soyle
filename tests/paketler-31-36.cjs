// Stüdyo paketleri 31–36: Kardan Adam Atölyesi (6 parça aç/kapat, başta tek parça), Kelebek Çayırı (Gözlemle & Bırak kavanozu), Oyuncakçı & Masal Şatosu (köpük üfleyen ejderha),
// Kumdan Kale Atölyesi (6 parça), Pastel Lunapark (Altın Bilet → 6 oyun → ödül, fırıldakla nefes), Ağaç Ev Kütüphanesi (yerküre selamları); 12 yeni hikâye (İngilizce sayfa cümleleriyle),
// paket seslerinin ortak ses bağlamını kapatmaması, 3–4 yaş büyük hedefler.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const page=async(o={})=>{const cx=await b.newContext({viewport:{width:1024,height:768},serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS'+(o.tag?' ('+o.tag+')':'')+': '+e.message));
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,save,openWorld:(...a)=>openWorld(...a),openPjTale,GDEF,actx,get P(){return P},get WD(){return WD},get JB(){return JB}}}')})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${o.age||6}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${o.age||6}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'));__t.P.bed=null;__t.save()});
    await p.evaluate(()=>__t.show('games'));await p.waitForFunction(()=>!!window.BDS_FESTIVAL_WORLD_PACK36,null,{timeout:8000}).catch(()=>fail('31–36 paketleri yüklenmedi'));await p.waitForTimeout(200);return p};
  const said=p=>p.evaluate(()=>window.__said.join(' | '));const clr=p=>p.evaluate(()=>window.__said.length=0);const P=(p,f,a)=>p.evaluate(f,a);
  const W=(p,k)=>P(p,k=>__t.openWorld(k),k).then(()=>p.waitForTimeout(350));const F=(p,q)=>p.click(q,{force:true}).then(()=>p.waitForTimeout(120));
  let p=await page({tag:'6 yaş'});const K=['winter','meadow','toyshop','beach','carnival','library'];
  let v=await P(p,K=>K.filter(k=>!__t.GDEF[k]||__t.GDEF[k].cat!=='dunya'),K);if(v.length)fail('dünya oyunu eksik: '+v);
  // 0) paket tınısı ortak ses bağlamını kapatmaz
  v=await P(p,async()=>{window.BDS_WINTER_PACK31.playWinterBellCue(660);window.BDS_BEACH_PACK34.playBeachWaveCue(587);await new Promise(r=>setTimeout(r,1200));return __t.actx().state});if(v==='closed')fail('paket sesi ortak ses bağlamını kapattı');
  // 1) Kardan adam
  await W(p,'winter');await F(p,'[data-spart="cozy_beanie"]');await F(p,'[data-spart="star_tophat"]');v=await P(p,()=>Object.keys(__t.WD.on));if(v.includes('cozy_beanie')||!v.includes('star_tophat'))fail('başta tek parça kuralı bozuk: '+v);
  await clr(p);await F(p,'[data-spart="carrot_scarf"]');if(await p.locator('.wd-snowman .wd-sp').count()!==2||!/Carrot Nose/.test(await said(p)))fail('kardan adam parçası oturmadı / söylenmedi');
  await F(p,'[data-spart="carrot_scarf"]');if(await p.locator('.wd-snowman .wd-sp').count()!==1)fail('parça çıkarılamadı');
  // 2) Kelebek çayırı: kavanoz + özgür bırak
  await W(p,'meadow');await clr(p);await F(p,'[data-bug="ladybug"]');if(!(await p.$('.wd-jar .wd-jar-bug'))||await p.$('.jb-stage [data-bug="ladybug"]'))fail('böcek kavanoza girmedi');if(!/Spotted Ladybug/.test(await said(p)))fail('böcek adı yok');
  await clr(p);await F(p,'#wdFree');if(await p.$('.wd-jar')||!(await p.$('.jb-stage [data-bug="ladybug"].wd-free'))||!/Fly free/.test(await said(p)))fail('özgür bırakma çalışmadı');
  // 3) Oyuncakçı: ejderha köpük üfler
  await W(p,'toyshop');await F(p,'[data-toy="friendly_dragon"]');if(!(await p.$('.jb-stage .wd-bubble')))fail('ejderha köpük üflemedi');await F(p,'[data-toy="spinning_top"]');if(!(await p.$('.wd-star.wd-spin')))fail('topaç dönmedi');
  // 4) Kumdan kale
  await W(p,'beach');for(const x of ['main_tower','star_turret','shell_gate','waving_flag','starfish_badge','wood_bridge'])await F(p,`[data-sand="${x}"]`);
  if(await p.locator('.wd-castle .wd-sp').count()!==7)fail('kale 6 parçayla kurulmadı');if(!(await P(p,()=>__t.P.castles)))fail('tamamlanan kale sayılmadı');await F(p,'#wdWave');if(await p.locator('.wd-castle .wd-sp').count())fail('dalga kaleyi düzlemedi');
  // 5) Lunapark: bilet → 6 oyun → ödül; fırıldak nefesi
  await W(p,'carnival');await clr(p);await F(p,'[data-ride="ring_toss"]');if(!/golden ticket first/.test(await said(p)))fail('biletsiz oyunda yönlendirme yok');
  await F(p,'#wdTicket');for(const x of ['ferris_wheel','carousel_pony','ring_toss','balloon_bunch','juggling_balls','popcorn_cart'])await F(p,`[data-ride="${x}"]`);await p.waitForTimeout(2000);
  if(!(await p.$('.wd-star[data-prize]'))||!(await P(p,()=>__t.P.carnPrizes)))fail('6 oyundan sonra ödül yok');
  await clr(p);await F(p,'[data-cprop="paper_pinwheel"]');if(!(await p.$('.wd-pin'))||!/Breathe in/.test(await said(p)))fail('fırıldak nefesi yok');
  // 6) Kütüphane: yerküre selamları sırayla
  await W(p,'library');const g=[];for(let i=0;i<4;i++){await clr(p);await F(p,'#wdBody .wd-row [data-lib="colorful_globe"]');g.push(await said(p))}if(!/Merhaba/.test(g[0])||!/Hello/.test(g[1])||!/Konnichiwa/.test(g[2])||!/Hola/.test(g[3]))fail('yerküre selamları: '+g.join(' // '));
  // 7) 12 yeni hikâye: raf, İngilizce sayfa cümlesi, dünyaya dönüş
  await P(p,()=>__t.show('tales'));await p.waitForTimeout(500);v=await P(p,()=>['wonder','festw'].map(f=>document.querySelectorAll(`#pjShelf [data-pj-fam="${f}"]`).length).join());if(v!=='6,6')fail('raf: '+v);
  await clr(p);await F(p,'#pjShelf [data-pj="sandcastle_crab_king"]');await p.waitForTimeout(300);if((await P(p,()=>document.querySelector('#jbBody .jb-stage').dataset.scene))===''||!/build a sandcastle/.test(await said(p)))fail('hikâye İngilizce cümlesi / sahnesi yok: '+await said(p));
  for(let i=0;i<3;i++)await F(p,'#jbNext');await F(p,'[data-jbc]');await F(p,'#jbNext');await p.waitForTimeout(200);if(!(await p.$('[data-wdgo="beach"]')))fail('bitişte plaja dönüş yok');
  if(!(await P(p,()=>(__t.P.pjDone||{}).sandcastle_crab_king)))fail('hikâye bitişi kaydedilmedi');
  await p.close();
  // 8) 3 yaş: 96 px
  p=await page({age:3,tag:'3 yaş'});
  for(const k of K){await W(p,k);const s=await P(p,()=>[...document.querySelectorAll('#wdBody :is(.wd-b,.wd-it,.jb-hs,.wd-act)')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return [e.className.split(' ').slice(0,2).join('.'),Math.round(Math.min(r.width,r.height))]}).filter(x=>x[1]<96));
    if(s.length)fail(`3 yaş ${k}: 96px altı ${JSON.stringify(s.slice(0,3))}`)}
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('paketler-31-36: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('paketler-31-36: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
