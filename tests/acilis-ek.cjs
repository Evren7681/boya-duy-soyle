// Sprint 23: yayın paketinde açılışta çalışmayan Studio blokları acilis-ek.js'te (tools/build.mjs EK_BLOK). Açılışta eşzamanlı (xhr) istenmemeli,
// sayfa açıldıktan sonra arka planda gelmeli; erken okunan bir ad dosyayı o an yükler (kasaba haritası ana ekran ayarı), hiçbir ekran boş kalmaz.
// Yalnız dist: node tests/acilis-ek.cjs (npm run test:dist içinde).
const {chromium}=require('playwright');process.env.BDS_DIST='1';const srv=require('./serve.cjs');const fs=require('fs'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const D=path.join(__dirname,'..','dist');
  if(!fs.existsSync(path.join(D,'acilis-ek.js'))){console.log('HATA acilis-ek: dist/acilis-ek.js yok (npm run -s build)');process.exit(1)}
  if(!/acilis-ek\.js/.test(fs.readFileSync(path.join(D,'sw.js'),'utf8')))fail('sw.js çevrimdışı listesinde acilis-ek.js yok');
  const U=await srv.start();const b=await chromium.launch();
  for(const saat of ['2026-12-20T10:00:00','2026-12-20T20:30:00']){const cx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await cx.newPage();await p.clock.install({time:new Date(saat)});
    const req=[];p.on('request',r=>{if(/acilis-ek\.js/.test(r.url()))req.push(r.resourceType())});p.on('pageerror',e=>fail(saat+' sayfa hatası: '+e.message));
    await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="6"]');await p.click('#wzSkip');await p.click('#wzBody [data-m="umi"]');await p.waitForTimeout(600);
    req.length=0;await p.reload();await p.waitForFunction(()=>window.BDS_APP&&document.querySelector('#hub.on, .scr.on'),null,{timeout:15000}).catch(()=>{});
    if(req.includes('xhr'))fail(saat+': açılışta acilis-ek.js eşzamanlı istendi (bir ad erken okunuyor)');
    await p.waitForFunction(()=>window.__EKD===1,null,{timeout:10000}).catch(()=>fail(saat+': acilis-ek.js arka planda gelmedi'));
    const ok=await p.evaluate(()=>['BDS_TOWN_PACK02','BDS_SEASONS_PACK07','BDS_FRIENDS_PACK08','BDS_THEME_TOKENS','BDS_BOBO_CHARACTER','BDS_TOWN_MAP_CONFIG','BDS_TERRARIUM_CONFIG','BDS_EMOTION_REGULATION'].filter(n=>!window[n]));
    if(ok.length)fail(saat+': yüklenmeyen adlar '+ok.join(','));await cx.close()}
  // erken okuma: bekçi dosyayı o an yükler
  {const cx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await cx.newPage();await p.goto(U);
    const r=await p.evaluate(()=>{const once=window.__EKD;const t=window.BDS_TOWN_PACK02;return {once,var:!!t,sonra:window.__EKD}});
    if(r.once===1)fail('test erken değil: dosya zaten yüklü');if(!r.var||r.sonra!==1)fail('erken okumada bekçi dosyayı yüklemedi: '+JSON.stringify(r));await cx.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA acilis-ek:\n - '+errs.join('\n - '));process.exit(1)}console.log('acilis-ek: tamam')})().catch(e=>{console.error(e);process.exit(1)});
