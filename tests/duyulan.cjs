// Duyulan kelimeler (Sprint 2 · adım 1): masal dokunma noktası, Ressam Umi, teraryum öğesi ve Terzi seçimi
// Sprint 31: ebeveyn paneli ebeveyn-panel.js'te (app.js'ten sonra yüklenir); __t bu adları get ile çağrı anında okur. Denetimler aynı.
// tek yoldan deftere işlenir: sözlükte resmi olan kelime aralıklı tekrara ve günün kelimelerine girer, 48 saat içinde
// oyun turunda öncelikli çıkar; resmi olmayan kelime veli panelinde "duyduğu kelimeler" listesinde görünür.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const cx=await b.newContext({viewport:{width:1024,height:768},serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
  await p.addInitScript(()=>{const ss=window.speechSynthesis;if(ss)ss.speak=u=>setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)});
  await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,openPtale,openTailor,wordPri,get renderParent(){return renderParent},heard,get P(){return P},get PT(){return PT},get TK(){return TK}}}')})});
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));
  const st=()=>p.evaluate(()=>{const P=__t.P,d=P.days[Object.keys(P.days).sort().pop()]||{words:[]};return {srs:Object.keys(P.srs||{}),words:d.words,hT:Object.keys(P.heardT||{}),hX:Object.keys(P.heardX||{})}});
  // 1) masal: drop masalında "cloud" (sözlükte var) ve gölgedeki "fener" (sözlükte yok)
  await p.evaluate(()=>__t.openPtale('bobo_lost_rainbow'));await p.waitForTimeout(600);
  await p.click('#ptHs [data-hs="cloud"]',{force:true});await p.waitForTimeout(200);
  let s=await st();if(!s.srs.includes('cloud')||!s.words.includes('cloud')||!s.hT.includes('cloud'))fail('masaldaki "cloud" deftere işlenmedi: '+JSON.stringify(s));
  // 2) teraryum: mantar ev → mushroom (kimlik parçasından) ; 3) ressam Umi: beret (sözlükte yok)
  await p.evaluate(()=>__t.show('terra'));await p.waitForTimeout(500);await p.$eval('#vTerra [data-dec="mushroom_cottage"]',e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true})));
  await p.evaluate(()=>__t.show('atelier'));await p.waitForTimeout(400);await p.click('#atPainter [data-bpw="beret"]',{force:true});await p.waitForTimeout(200);
  s=await st();if(!s.hT.some(x=>/mushroom/.test(x)))fail('teraryumdaki mantar ev "mushroom" olarak işlenmedi: '+s.hT);if(!s.hX.includes('beret'))fail('"beret" duyulan kelimelere yazılmadı: '+s.hX);
  // 4) Terzi: bir başlık seçmek
  await p.evaluate(()=>__t.openTailor());await p.waitForTimeout(300);const ok4=await p.evaluate(()=>{const n=__t.heard('space helmet','astronot kaskı','tailor',['helmet']);return n===null&&!!__t.P.heardX['space helmet']});if(!ok4)fail('terzi kelimesi yazılmadı');
  // 48 saat önceliği: oyun turu cloud/mushroom'u öne alır
  const pri=await p.evaluate(()=>__t.wordPri());if(!pri.includes('cloud')&&!pri.some(x=>/mushroom/.test(x)))fail('duyulan kelimeler oyun önceliğinde yok: '+pri);
  // 49 saat sonra öncelikten düşer
  const old=await p.evaluate(()=>{const P=__t.P;Object.keys(P.heardT).forEach(k=>P.heardT[k]=Date.now()-49*3600e3);P.paintT={};return __t.wordPri()});if(old.includes('cloud'))fail('49 saat sonra hâlâ öncelikli: '+old);
  // veli paneli
  await p.evaluate(()=>{document.querySelectorAll('.scr').forEach(x=>x.classList.toggle('on',x.id==='parent'));__t.renderParent()});await p.waitForTimeout(200);
  const ph=await p.$eval('#pHeard',e=>({h:e.hidden,t:e.textContent}));if(ph.h||!/beret/.test(ph.t)||!/space helmet/.test(ph.t))fail('veli panelinde duyulan kelimeler yok: '+JSON.stringify(ph).slice(0,200));
  // sınır: 60 kelimeden fazlası tutulmaz
  const n=await p.evaluate(()=>{for(let i=0;i<80;i++)__t.heard('word'+i,'k'+i,'tale');return Object.keys(__t.P.heardX).length});if(n>60)fail('duyulan kelime listesi sınırsız büyüyor: '+n);
  await b.close();srv.stop();
  if(errs.length){console.error('DUYULAN KELİMELER:\n- '+errs.join('\n- '));process.exit(1)}console.log('duyulan: tamam (masal, teraryum, atölye, terzi → defter, 48 saat önceliği, veli listesi)')})().catch(e=>{console.error(e);process.exit(1)});
