// Varlık çözücü (Asset Resolver): studio-drops tarama aracı (doğrulama, WebP'ye çevirme, özetli ad, dizin) ve uygulamada
// stüdyo görseli varsa onu, yoksa ya da bozuksa koddaki SVG'yi kullanma (Umi pozları + masal sahneleri). Klasör boşken görünüm aynen kalır.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const fs=require('fs'),path=require('path'),os=require('os');
(async()=>{const errs=[];const fail=m=>errs.push(m);const sharp=require('sharp');
  // ---- 1. tarama aracı ----
  const T=fs.mkdtempSync(path.join(os.tmpdir(),'studio-')),SRC=path.join(T,'drops'),DST=path.join(T,'out');
  for(const d of ['bobo','scene','tailor','oyuncak'])fs.mkdirSync(path.join(SRC,d),{recursive:true});fs.mkdirSync(DST);
  const png=(w,h,alpha)=>sharp({create:{width:w,height:h,channels:alpha?4:3,background:alpha?{r:240,g:160,b:80,alpha:.5}:{r:120,g:200,b:120}}}).png().toBuffer();
  fs.writeFileSync(path.join(SRC,'bobo/idle_wave.png'),await png(900,900,true));
  fs.writeFileSync(path.join(SRC,'bobo/thinking.png'),await png(700,700,false));           // şeffaf değil → uyarı
  fs.writeFileSync(path.join(SRC,'bobo/dancing_robot.png'),await png(300,300,true));      // bilinmeyen poz → hata
  fs.writeFileSync(path.join(SRC,'scene/sunny_meadow.jpg'),await sharp({create:{width:1920,height:1080,channels:3,background:'#8fd18f'}}).jpeg().toBuffer());
  fs.writeFileSync(path.join(SRC,'scene/Kotu Ad.png'),await png(160,90,false));          // ad kuralı → hata
  fs.writeFileSync(path.join(SRC,'tailor/head-kitty.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><circle cx="150" cy="150" r="90" fill="#f7a"/></svg>');
  fs.writeFileSync(path.join(SRC,'tailor/kotu.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><script>alert(1)</script></svg>');
  fs.writeFileSync(path.join(SRC,'oyuncak/top.png'),await png(50,50,true));               // bilinmeyen klasör → hata
  const {scan}=await import(path.join(__dirname,'../tools/studio-tara.mjs'));const R=await scan({src:SRC,dst:DST,log:()=>{}});
  const I=R.items;
  if(!I['bobo/idle_wave']||I['bobo/idle_wave'].t!=='webp'||I['bobo/idle_wave'].w!==640||!I['bobo/idle_wave'].pre)fail('Umi pozu WebP/640/ön-önbellek değil: '+JSON.stringify(I['bobo/idle_wave']));
  if(!I['scene/sunny_meadow']||I['scene/sunny_meadow'].w!==1600||I['scene/sunny_meadow'].h!==900)fail('sahne 1600x900 küçültülmedi');
  if(!I['tailor/head-kitty']||I['tailor/head-kitty'].t!=='svg'||I['tailor/head-kitty'].h!==400)fail('güvenli SVG alınmadı');
  if(!/^studio\/bobo\/idle_wave\.[0-9a-f]{8}\.webp$/.test((I['bobo/idle_wave']||{}).u||''))fail('dosya adı içerik özetli değil');
  for(const [re,m] of [[/dancing_robot.*bilinmeyen kimlik/,'bilinmeyen poz'],[/Kotu Ad.*ad yalnız/,'ad kuralı'],[/kotu.*betik/,'betikli SVG'],[/oyuncak.*bilinmeyen klasör/,'bilinmeyen klasör']])if(!R.errs.some(e=>re.test(e)))fail('hata yakalanmadı: '+m);
  if(!R.warns.some(w=>/thinking.*şeffaf/.test(w)))fail('şeffaf zemin uyarısı yok');
  if(I['bobo/dancing_robot']||I['tailor/kotu'])fail('hatalı dosya dizine girdi');
  const man=fs.readFileSync(path.join(DST,'studio-manifest.js'),'utf8');if(!/BDS_STUDIO=/.test(man))fail('dizin yazılmadı');
  for(const k in I)if(!fs.existsSync(path.join(DST,I[k].u)))fail('çıktı yok: '+I[k].u);
  // depodaki boş dizin: uygulama koddaki çizimlerle aynen çalışır
  const repoMan=fs.readFileSync(path.join(__dirname,'../studio-manifest.js'),'utf8');if(!/BDS_STUDIO=/.test(repoMan))fail('depoda studio-manifest.js yok');
  // ---- 2. uygulamada çözme ----
  const U=await srv.start();const b=await chromium.launch();
  const page=async manifest=>{const cx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
    p.on('console',m=>{if(m.type()==='error'&&!/favicon|Failed to load resource/.test(m.text()))fail('konsol: '+m.text())});
    await p.addInitScript(()=>{const ss=window.speechSynthesis;if(ss)ss.speak=u=>setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,openPtale,boboHtml,get PT(){return PT},get scr(){return scr}}}')})});
    if(manifest){await p.route('**/studio-manifest.js',r=>r.fulfill({contentType:'text/javascript',body:`self.BDS_STUDIO=${JSON.stringify({v:1,items:manifest})};`}));
      await p.route('**/studio/**',r=>{const rel=decodeURIComponent(new URL(r.request().url()).pathname).replace(/^\//,'');const f=path.join(DST,rel);
        if(fs.existsSync(f))r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.svg')?'image/svg+xml':'image/webp'});else r.fulfill({status:404,body:''})})}
    await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await p.waitForTimeout(500);
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));return p};
  const taleFor=(p,scene)=>p.evaluate(sc=>window.BDS_PLAYABLE_TALES.PLAYABLE_TALES_20.find(t=>t.sceneId===sc).id,scene);
  // a) boş dizin: hiçbir yerde stüdyo sarmalı yok, Umi koddaki çizim
  let p=await page(null);
  if(await p.locator('[data-vk-host],[data-vk]').count())fail('boş dizinde stüdyo görseli çıktı');
  if(!/bobo-accessory-slot|data-bobo-pose="idle_wave"/.test(await p.evaluate(()=>__t.boboHtml('idle_wave'))))fail('boş dizinde Umi koddaki çizim değil');
  await p.evaluate(id=>__t.openPtale(id),await taleFor(p,'sunny_meadow'));await p.waitForTimeout(300);
  if(await p.locator('#ptStage svg[data-studio]').count())fail('boş dizinde masal stüdyo sahnesi kullandı');await p.close();
  // b) dolu dizin: tüm Umi pozları + bir sahne; bir sahnenin dosyası eksik (bozuk)
  const poses=['idle_wave','happy_jump','curious_peek','proud_clap','thinking','surprised','gentle_help','celebrate_dance','sleepy_yawn','sleeping_blanket'];
  const M={};poses.forEach(k=>M['bobo/'+k]=I['bobo/idle_wave']);M['scene/sunny_meadow']=I['scene/sunny_meadow'];M['scene/whispering_forest']={u:'studio/scene/whispering_forest.deadbeef.webp',w:1600,h:900,t:'webp'};
  p=await page(M);
  const bh=await p.evaluate(()=>__t.boboHtml('thinking'));if(!/data-vk-host/.test(bh)||!/studio\/bobo\/idle_wave/.test(bh)||!/viewBox="0 0 320 320"/.test(bh))fail('Umi stüdyo pozunu kullanmadı');
  await p.waitForTimeout(400);const ok=await p.evaluate(()=>[...document.querySelectorAll('image[data-vk^="bobo/"]')].some(i=>i.getBoundingClientRect().width>0));if(!ok)fail('ekranda stüdyo Umi görünmüyor');
  await p.evaluate(id=>__t.openPtale(id),await taleFor(p,'sunny_meadow'));await p.waitForTimeout(500);
  if(!(await p.locator('#ptStage svg[data-studio] image[data-vk="scene/sunny_meadow"]').count()))fail('masal stüdyo arka planını kullanmadı');
  const bob=await p.$eval('#ptStage [data-story-bobo-slot] image',e=>e.getAttribute('href')).catch(()=>'');if(!/^studio\/bobo\//.test(bob))fail('masalda Umi stüdyo pozu değil: '+bob.slice(0,40));
  if(await p.locator('#ptHs .pt-spot').count()<2)fail('stüdyo sahnesinde dokunma noktaları yok');
  // bozuk dosya: yedeğe (koddaki sahneye) geçer
  await p.evaluate(id=>__t.openPtale(id),await taleFor(p,'whispering_forest'));await p.waitForTimeout(1200);
  if(await p.locator('#ptStage svg[data-studio]').count())fail('bozuk sahne dosyası yedeğe geçmedi');
  if(!(await p.locator('#ptStage svg[data-story-scene="whispering_forest"]').count()))fail('yedek sahne çizilmedi');
  // bozuk Umi: sarmal koddaki Umi ile değişir
  await p.evaluate(()=>{window.BDS_STUDIO.items['bobo/surprised']={u:'studio/bobo/yok.00000000.webp',w:640,h:640,t:'webp'};const d=document.createElement('div');d.id='vkT';d.innerHTML=__t.boboHtml('surprised');document.body.appendChild(d)});
  await p.waitForTimeout(800);if(!(await p.evaluate(()=>{const d=document.getElementById('vkT');return !!d.querySelector('#bobo-accessory-slot,svg[data-bobo-pose]')&&!d.querySelector('[data-vk-host]')})))fail('bozuk Umi pozu yedeğe geçmedi');
  await p.close();await b.close();srv.stop&&srv.stop();fs.rmSync(T,{recursive:true,force:true});
  if(errs.length){console.error('BAŞARISIZ varlik:\n - '+errs.join('\n - '));process.exit(1)}console.log('varlik: tamam')})().catch(e=>{console.error(e);process.exit(1)});
