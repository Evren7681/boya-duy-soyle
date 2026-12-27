// Sprint 32 (D1 · 2 · 3 · A · B): Hazinem'de Kahraman defteri (#kdDefter): masalda seçilen kahramanlar, sayfa (#kdSayfa) yalnız yaşanmış anılarla,
// kelime (#kdSoz dinle, 5–7 + mikrofon açıksa #kdMic → sayCheck), başka masal (#kdMasal → openTale), ebeveyn "Haftanın kartları" 'kd' sayfası.
// Kod düzeni: 13 yeni oyunun gövdesi oyun-turu.js'te; GAMES tablosu açılışta eksiksiz (sarmalayıcı), bekçi app.js'in adlarını denetler.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path'),crypto=require('crypto');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const OYUN=['feed','bubble','pattern','where','count','paint','more','bpop','add','habitat','feel','odd','gpick'];
  {const R=path.join(__dirname,'..'),J=JSON.parse(fs.readFileSync(path.join(R,'app-ilk.json'),'utf8')),m=fs.readFileSync(path.join(R,'oyun-turu.js'),'utf8'),a=fs.readFileSync(path.join(R,'app.js'),'utf8');
    if(!J.ek||!J.ek['oyun-turu.js']||J.ek['oyun-turu.js'].md5!==crypto.createHash('md5').update(m).digest('hex'))fail('app-ilk.json oyun-turu.js için güncel değil: npm run js-ilk');
    for(const g of OYUN){if(new RegExp('\\nfunction '+g+'Game\\(').test(a))fail(g+'Game hâlâ app.js içinde');if(!new RegExp('\\nfunction '+g+'Game\\(').test(m))fail('oyun-turu.js '+g+'Game taşımıyor')}
    if(!/<script src="ebeveyn-panel.js"><\/script>\s*<script src="oyun-turu.js"><\/script>/.test(fs.readFileSync(path.join(R,'index.html'),'utf8')))fail('oyun-turu.js ebeveyn-panel.js\'ten hemen sonra yüklenmiyor');
    // Bekçi: app.js oyun-turu.js adlarını yalnız GAMES sarmalayıcısı içinden (oyun açılınca) kullanabilir
    const IZIN=OYUN.map(g=>g+'Game').concat(['balloonGame','starGame','findGame','memoryGame','shapesGame','letterGame','traceGame','spellGame','readGame','speakGame']);/* Sprint 33: eski 10 oyun da oyun-turu.js'te, GAMES sarmalayıcısından çağrılır */const ad=[...m.matchAll(/^(?:async\s+)?(?:function|const|let)\s+([A-Za-z_$][\w$]*)/gm)].map(x=>x[1]);
    const yasak=ad.filter(n=>!IZIN.includes(n)&&new RegExp('(^|[^\\w$.])'+n.replace(/\$/g,'\\$')+'(?![\\w$])(?!\\s*:)').test(a));if(yasak.length)fail('app.js oyun-turu.js adlarını kullanıyor (açılışta tanımsız olabilir): '+yasak.join(', '));
    const sar=IZIN.filter(n=>!new RegExp(':\\(\\.\\.\\.a\\)=>'+n+'\\(\\.\\.\\.a\\)').test(a));if(sar.length)fail('GAMES sarmalayıcısı eksik: '+sar.join(', '))}
  const U=await srv.start();const b=await chromium.launch();
  const boy=(p,s)=>E(p,q=>{const r=document.querySelector(q).getBoundingClientRect();return Math.min(r.width,r.height)},s);
  // oyunlar taşındıktan sonra tabloda ve açılıyor
  {const p=await open({b,U,errs,age:6,noHide:true});await E(p,()=>BDS_GEC.ready);
    const yok=await E(p,O=>O.filter(k=>typeof GAMES[k]!=='function'),OYUN);if(yok.length)fail('GAMES tablosunda eksik: '+yok.join(','));
    for(const k of ['feed','pattern','habitat']){const r=await E(p,k=>{try{__t.show('games');startRun(k);return 'ok'}catch(e){return String(e)}},k);await W(p,500);if(r!=='ok')fail(k+' oyunu açılmadı: '+r)}
    await p.close()}
  for(const age of [6,4]){const p=await open({b,U,errs,age,noHide:true});
    await E(p,async()=>{await BDS_GEC.ready;const P=BDS_APP.P,d=__t.dk(),y=dkOff(2);P.at27={fav:{id:'fox',d},sec:[{id:'lion',d:y},{id:'fox',d:y},{id:'fox',d}]};P.done=(P.done||[]).concat('fox');__t.save()});
    // hiç seçim yokken defter yok (ayrı profil yerine veriyi geçici boşalt)
    await E(p,()=>{const P=BDS_APP.P;window.__s=P.at27;P.at27={};__t.P.albTop='st';__t.save();__t.show('album')});await W(p,900);if(await p.$('#kdDefter'))fail(age+' yaş: seçim yokken defter çıktı');
    await E(p,()=>{BDS_APP.P.at27=window.__s;__t.save();__t.show('home');__t.show('album')});
    await p.waitForSelector('#kdDefter .kd-k',{timeout:8000}).catch(()=>fail(age+' yaş: Hazinem\'de kahraman defteri yok'));
    if(await p.$('#kdDefter')){const ks=await E(p,()=>[...document.querySelectorAll('#kdDefter .kd-k')].map(b=>b.dataset.kd));if(ks.join()!=='fox,lion')fail(age+' yaş: kahraman sırası: '+ks.join());
      if(await boy(p,'#kdDefter .kd-k')<96)fail(age+' yaş: kahraman düğmesi küçük');if(await p.$('#kdSayfa'))fail(age+' yaş: sayfa kendiliğinden açıldı');
      await open.clr(p);await p.click('#kdDefter [data-kd="fox"]');await p.waitForSelector('#kdSayfa',{timeout:3000}).catch(()=>fail(age+' yaş: kahraman sayfası açılmadı'));
      await W(p,600);/* Umi önce Türkçe, sonra İngilizce */if(!/This is your fox/.test(await open.said(p)))fail(age+' yaş: sayfada Umi söylemedi');
      const t=await p.textContent('#kdSayfa');if(!/Masalda seçtin/.test(t)||!/2 gün/.test(t))fail(age+' yaş: masal anısı: '+t.slice(0,200));if(!/You painted the fox/.test(t))fail(age+' yaş: boyama anısı yok');if(/Hediye/.test(t))fail(age+' yaş: olmayan hediye anısı gösterildi');
      await open.clr(p);await p.click('#kdSoz');await W(p,300);if(!/\bfox\b/.test(await open.said(p)))fail(age+' yaş: kelime duyulmadı');
      if(age===4&&await p.$('#kdMic'))fail('3–4 yaşta Söyle düğmesi çıktı');
      // A başka masal
      const m=await E(p,()=>{const b=document.getElementById('kdMasal');return b?b.dataset.tale:null});const bek=await E(p,()=>{const T=TALL().filter(t=>!t.ser&&t.scenes&&t.scenes.some(s=>s.w==='fox'||s.p==='fox'));return T.length});
      if(bek&&!m)fail(age+' yaş: başka masal önerisi yok');if(m){if(await boy(p,'#kdMasal')<96)fail('masal önerisi küçük');await p.click('#kdMasal');await W(p,900);if((await E(p,()=>__t.scr))!=='tale')fail(age+' yaş: masal açılmadı')}
      // lion sayfası: boyama yok
      await E(p,()=>{__t.show('album')});await p.waitForSelector('#kdDefter [data-kd="lion"]',{timeout:6000});await p.click('#kdDefter [data-kd="lion"]');await W(p,300);if(/You painted/.test(await p.textContent('#kdSayfa')))fail('boyanmamış kahramanda boyama anısı')}
    if(age===6){
      // 3 mikrofon: sahte tanıyıcı
      await E(p,()=>{micOn=true;window.webkitSpeechRecognition=window.SpeechRecognition=class{start(){setTimeout(()=>{this.onresult&&this.onresult({results:[[{transcript:'fox'}]]});this.onend&&this.onend()},50)}stop(){}abort(){}}});
      await E(p,()=>{__t.show('home');__t.show('album')});await p.waitForSelector('#kdDefter [data-kd="fox"]');await E(p,()=>BDS_AT32.sec('fox'));await p.waitForSelector('#kdMic',{timeout:4000}).catch(()=>fail('mikrofon açıkken Söyle yok'));
      if(await p.$('#kdMic')){if(await boy(p,'#kdMic')<96)fail('Söyle düğmesi küçük');await p.click('#kdMic');await W(p,500);if(!/Mükemmel/.test(await p.textContent('#kdPr')))fail('telaffuz sonucu yok: '+await p.textContent('#kdPr'));if(!(await E(p,()=>(__t.P.saidT||{}).fox)))fail('söylenen kelime kaydedilmedi')}
      // B ebeveyn sayfası (hediye çizilir, sonra panel)
      await E(p,()=>openDraw('free'));await p.waitForSelector('#dwGift',{timeout:6000}).catch(()=>{});if(await p.$('#dwGift')){await p.click('#dwGift');await p.waitForFunction(()=>BDS_AT29.gift(),null,{timeout:5000}).catch(()=>{});await E(p,()=>saveDrawing(true));await W(p,500)}
      await E(p,()=>{localStorage.setItem('bds_pkat',JSON.stringify({pKamp:1}));__t.show('parent')});await p.waitForSelector('#pKamp',{timeout:8000}).catch(()=>fail('Haftanın kartları yok'));
      await p.waitForSelector('[data-pkt="kd"]',{timeout:6000}).catch(()=>fail('Kahraman defteri sekmesi yok'));
      if(await p.$('[data-pkt="kd"]')){await p.click('[data-pkt="kd"]');await W(p,500);const h=await E(p,()=>document.querySelector('#pKamp .pk-kart').innerHTML);
        if(!/My hero book/.test(h)||!/>fox</.test(h))fail('defter sayfası metni yok');if(!/<image[^>]+href="data:image/.test(h))fail('defter sayfasında hediye resmi yok');
        const png=await E(p,async()=>{try{const bl=await svgPng(document.querySelector('#pKamp .pk-kart svg').outerHTML,1200,900);return bl.size}catch(e){return 0}});if(!(png>3000))fail('defter sayfası resme çevrilemedi')}}
    await p.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye32:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye32: tamam')})().catch(e=>{console.error(e);process.exit(1)});
