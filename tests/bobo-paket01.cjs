// Paket 01 (bobo-pack01.js): 12 poz + 5 ankraj yuvası ekranlara bağlı mı?
// karşılama idle_wave · bobo-bak proud_clap (elde fırça) · nazik gentle_help · canlan happy_jump · renk karışımı surprised
// · sır curious_peek · ağaç/görev celebrate_dance · nefes breathing_calm · süre/ritüel sleepy_yawn → pajama_ready → sleeping_blanket
// dolap: 12 eşya 5 yuvaya oturur, eski dolap eşyası çakışmaz, kesede son eser; hareket azaltılınca animasyon yok.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const path=require('path'),os=require('os');
(async()=>{const errs=[];const fail=m=>errs.push(m);{const r=require('child_process').spawnSync(process.execPath,[path.join(__dirname,'../tools/kod-paket-cevir.mjs'),'--denetle'],{encoding:'utf8'});if(r.status)fail('studio-paketler.js kaynakla aynı değil: node tools/kod-paket-cevir.mjs')}const U=await srv.start();const b=await chromium.launch();
  const ctx=await b.newContext({viewport:{width:820,height:1180},serviceWorkers:'block'});const p=await ctx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
  await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},30)}});
  await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,day,save,boboHtml,boboCode,boboCheer,vtAdd,wearShop,b01Svg,b01Pouch,ecBobo,ecOpen,get pid(){return pid},get scr(){return scr},get P(){return P}}}')})});
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="4"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="4"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));
  if(!await p.evaluate(()=>!!window.BDS_BOBO_PACK01&&BDS_BOBO_PACK01.BOBO_POSES_12.length===12&&BDS_BOBO_PACK01.BOBO_ACCESSORIES_12.length===12))fail('bobo-pack01.js yüklenmedi');
  // 1) her poz çiziliyor, 5 yuva var, kimlikler eşsiz
  const all=await p.evaluate(()=>BDS_BOBO_PACK01.BOBO_POSES_12.map(x=>{const d=document.createElement('div');d.innerHTML=__t.boboCode(x.id);const s=d.querySelector('svg');
    return {id:x.id,pose:s&&s.dataset.boboPose,slots:[...d.querySelectorAll('[data-slot]')].map(g=>g.dataset.slot).sort().join(),cls:s&&s.getAttribute('class')}}));
  for(const r of all){if(r.pose!==r.id)fail(`poz çizilmedi: ${r.id} → ${r.pose}`);if(r.slots!=='hand,head,neck,outfit,pouch')fail(`${r.id}: 5 yuva yok (${r.slots})`);if(!/bobo01/.test(r.cls||''))fail(`${r.id}: sınıf yok`)}
  const ids=await p.evaluate(()=>{const a=__t.boboCode('idle_wave'),b=__t.boboCode('idle_wave'),g=s=>(s.match(/id="([^"]+)"/)||[])[1];return [g(a),g(b)]});if(ids[0]===ids[1])fail('iki Umi aynı gradyan kimliğini kullanıyor');
  // 2) karşılama: haritadaki Umi el sallıyor
  await p.evaluate(()=>__t.show('journey'));await p.waitForTimeout(900);
  const wm=await p.$eval('#wmBobo svg',s=>s.dataset.boboPose).catch(()=>null);if(wm!=='idle_wave')fail('haritada karşılama pozu yok: '+wm);
  // 3) sır: gizli buluntu → merakla bakar, sonra döner
  const sec=await p.$('#wmSec');if(sec){await sec.evaluate(e=>e.click());await p.waitForTimeout(300);const v=await p.$eval('#wmBobo svg',s=>s.dataset.boboPose);if(v!=='curious_peek')fail('sır bulununca curious_peek yok: '+v);
    await p.waitForTimeout(2600);const v2=await p.$eval('#wmBobo svg',s=>s.dataset.boboPose);if(v2!=='idle_wave')fail('sır sonrası Umi dönmedi: '+v2)}
  // 4) ağaç/görev kutlaması: köşede dans eden Umi, dokunmayı engellemez, kendiliğinden gider
  await p.evaluate(()=>__t.vtAdd('leaf','kind','test','deneme'));await p.waitForTimeout(150);
  const ch=await p.evaluate(()=>{const e=document.getElementById('bbCheer');if(!e)return null;const r=e.getBoundingClientRect();return {pose:e.querySelector('svg').dataset.boboPose,pe:getComputedStyle(e).pointerEvents,w:r.width,ah:e.getAttribute('aria-hidden')}});
  if(!ch)fail('ağaç kutlamasında Umi çıkmadı');else{if(ch.pose!=='celebrate_dance')fail('ağaç kutlaması pozu: '+ch.pose);if(ch.pe!=='none')fail('kutlama Umi\'si dokunmayı engelliyor');if(ch.ah!=='true')fail('kutlama aria-hidden değil')}
  await p.screenshot({path:path.join(os.tmpdir(),'bobo01-kutlama.png')});
  await p.waitForTimeout(3200);if(await p.$('#bbCheer'))fail('kutlama Umi\'si gitmedi');
  await p.evaluate(()=>__t.vtAdd('flower','calm','calm','Nefes'));await p.waitForTimeout(100);if(await p.$eval('#bbCheer svg',s=>s.dataset.boboPose).catch(()=>null)!=='breathing_calm')fail('sakinleşme çiçeğinde dans var (sakin poz olmalı)');
  // 5) bağlam eşyaları: alkışta fırça, uykuda başlık, pijamada yastık; nefeste kese boş
  const ctxs=await p.evaluate(()=>{const has=(s,sl,id)=>{const d=document.createElement('div');d.innerHTML=s;const g=d.querySelector(`[data-slot="${sl}"]`);return !!(g&&g.innerHTML.trim())};
    return {clap:has(__t.boboHtml('proud_clap'),'hand'),yawn:has(__t.boboCode('sleepy_yawn'),'head'),pj:has(__t.boboCode('pajama_ready'),'hand'),idleHand:has(__t.boboCode('idle_wave'),'hand')}});
  if(!ctxs.clap)fail('bobo-bak alkışında elde fırça yok');if(!ctxs.yawn)fail('esnerken uyku başlığı yok');if(!ctxs.pj)fail('pijamada yıldız yastık yok');if(ctxs.idleHand)fail('seçilmemiş el yuvası dolu');
  // 6) dolap: 12 eşya 5 yuvada; seçince Umi'de görünür, ikinci dokunuş çıkarır; eski şapkayla çakışmaz
  await p.evaluate(()=>{const P=__t.P;P.wear={own:['partyhat'],on:{t:'partyhat'}};__t.save();__t.wearShop()});await p.waitForTimeout(300);
  const n=await p.$$eval('#jrBox [data-b01]',x=>x.length);if(n!==14)fail('dolapta 12 paket + 2 eski eşya yok: '+n);
  const small=await p.$$eval('#jrBox [data-b01]',x=>x.map(e=>e.getBoundingClientRect()).filter(r=>r.width<96||r.height<96).length);if(small)fail(`4 yaşta ${small} eşya düğmesi 96px'ten küçük`);
  await p.click('#jrBox [data-b01="artist_beret"]');await p.waitForTimeout(200);
  const st=await p.evaluate(()=>({acc:__t.P.bobo01&&__t.P.bobo01.head,old:__t.P.wear.on.t,head:(document.querySelector('#dlBobo [data-slot="head"]')||{}).innerHTML||''}));
  if(st.acc!=='artist_beret')fail('bere kaydedilmedi');if(st.old)fail('eski şapka yeni bereyle üst üste kaldı');if(!/C56248/i.test(st.head))fail('bere Umi\'nin başında görünmüyor');
  if(!(await p.evaluate(()=>window.__said.join('|'))).includes('Beret!'))fail('eşya adı söylenmedi');
  await p.click('#jrBox [data-b01="pouch_star_buddy"]');await p.click('#jrBox [data-b01="hero_cape"]');await p.click('#jrBox [data-b01="star_collar"]');await p.click('#jrBox [data-b01="wooden_paintbrush"]');await p.waitForTimeout(150);
  const five=await p.evaluate(()=>['head','neck','outfit','hand','pouch'].filter(sl=>{const g=document.querySelector(`#wmBobo [data-slot="${sl}"]`);return g&&g.innerHTML.trim()}).length);if(five!==5)fail('5 yuva haritadaki Umi\'de dolu değil: '+five);
  await p.screenshot({path:path.join(os.tmpdir(),'bobo01-dolap.png')});
  await p.click('#jrBox [data-b01="artist_beret"]');await p.waitForTimeout(100);if(await p.evaluate(()=>!!(__t.P.bobo01||{}).head))fail('ikinci dokunuş bereyi çıkarmadı');
  // 7) kese: kese eşyası seçilmemişse çocuğun son eseri Umi'nin cebinden bakar
  await p.click('#jrBox [data-b01="pouch_star_buddy"]');await p.waitForTimeout(100);
  const px='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
  const pk=await p.evaluate(px=>{const k='bds_paintedCreations_v1_'+__t.pid;const L=JSON.parse(localStorage.getItem(k)||'[]');L.push({id:'pc_t',wordEn:'cat',wordTr:'kedi',svgDataUrl:px,createdAt:Date.now()});localStorage.setItem(k,JSON.stringify(L));
    __t.b01Pouch.c=null;const d=document.createElement('div');d.innerHTML=__t.boboCode('idle_wave');const im=d.querySelector('[data-slot="pouch"] image.b01-cr');
    __t.b01Pouch.c=null;const d2=document.createElement('div');d2.innerHTML=__t.boboCode('sleepy_yawn');return {idle:im&&im.getAttribute('href')===px,sleep:!!d2.querySelector('image.b01-cr')}},px);
  if(!pk.idle)fail('kesede çocuğun son eseri yok');if(pk.sleep)fail('uykuda kesede eser var (sakin olmalı)');
  await p.evaluate(()=>{__t.P.bobo01.pouch='pouch_crayon';__t.b01Pouch.c=null});if(await p.evaluate(()=>/b01-cr/.test(__t.boboCode('idle_wave'))))fail('kese eşyası seçiliyken eser de çizildi');
  // 7b) eski seçim taşınır: Paket 1'de sihirbaz şapkası / pelerin seçmiş çocuk yeni Umi'de da onu görür
  const mig=await p.evaluate(()=>{const P=__t.P,keep=P.bobo01;delete P.bobo01;P.wear.on.t=null;P.boboAcc='wizard_hat';const a=/bw-wizard/.test(__t.boboCode('idle_wave'));
    P.boboAcc='hero_cape';const d=document.createElement('div');d.innerHTML=__t.boboCode('idle_wave');const c=(d.querySelector('[data-slot="outfit"]')||{}).innerHTML||'';P.bobo01=keep;return a+','+!!c.trim()});
  if(mig!=='true,true')fail('eski Paket 1 seçimi yeni Umi\'ye taşınmadı: '+mig);
  // 8) uyku ritüeli: esner → pijama → yorgan
  await p.evaluate(()=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'));const P=__t.P,d=__t.day();P.limit=10;d.sec=10*60;P.ritD='';__t.save()});
  await p.evaluate(()=>__t.show('journey'));await p.waitForTimeout(1200);
  if(await p.evaluate(()=>__t.scr)!=='stop'||await p.isHidden('#stopRit'))fail('ritüel açılmadı');
  else{const pose=()=>p.$eval('#ritBb svg',s=>s.dataset.boboPose).catch(()=>null);
    if(await pose()!=='sleepy_yawn')fail('ritüel başında esneme yok: '+await pose());
    await p.click('#ritSteps [data-rit="pajamas"]',{force:true});await p.waitForTimeout(250);if(await pose()!=='pajama_ready')fail('pijamadan sonra pajama_ready yok: '+await pose());
    const night=await p.$eval('#ritBb svg',s=>/7C679E/i.test(s.innerHTML));if(!night)fail('uyku pozunda gece gölgesi yok');
    for(const id of ['blanket','dim_lamp']){await p.click(`#ritSteps [data-rit="${id}"]`,{force:true});await p.waitForTimeout(250)}
    if(await pose()!=='sleeping_blanket')fail('ritüel sonunda yorganda uyuma yok: '+await pose());
    await p.screenshot({path:path.join(os.tmpdir(),'bobo01-uyku.png')})}
  // 9) nefes balonu sırasında breathing_calm (paket 4'ün gentle_help'i yerine), bitince proud_clap
  const br=await p.evaluate(()=>{const t=document.getElementById('eTool');if(!t)return 'eTool yok';const sp=document.createElement('span');sp.className='ec-bobo';t.appendChild(sp);
    __t.ecOpen.b={isDone:false};__t.ecBobo('gentle_help');const a=sp.querySelector('svg').dataset.boboPose;__t.ecBobo('proud_clap');const b2=sp.querySelector('svg').dataset.boboPose;sp.remove();__t.ecOpen.b=null;return a+','+b2});
  if(br!=='breathing_calm,proud_clap')fail('nefes balonu pozları: '+br);
  // 10) hareket azaltma: animasyon stili yok
  await p.emulateMedia({reducedMotion:'reduce'});const anim=await p.evaluate(()=>/@keyframes/.test(__t.boboCode('happy_jump')));if(anim)fail('hareket azaltılmışken Umi hâlâ animasyonlu');
  await b.close();srv.stop();
  if(errs.length){console.error('BOBO PAKET 01:\n- '+errs.join('\n- '));process.exit(1)}console.log('bobo-paket01: tamam (12 poz, 5 yuva, ekran bağları, dolap, ritüel, hareket azaltma)')})().catch(e=>{console.error(e);process.exit(1)});
