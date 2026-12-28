// Canlı çizim tahmini (tahmin.js) + Aile "Anlat-Çiz" oyunu.
// Saf: şekil sezgisi (daire/üçgen/kare/yıldız) ve aşamalı tahmin (1 çizgi → şekil tarifi, 3+ çizgi → "Yoksa bu bir … mi?").
// Tarayıcı: "Çiz, tahmin et" çocuk turunda Umi'nin balonu çizdikçe değişir (süre/sayaç yok); Anlat-Çiz adım adım tarif,
// "Göster!" son adımdan önce kapalı, sonra çocuğun çizimi ile hedef şekil yan yana; 3–4 yaşta kısa tarifler.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
const circ=(cx,cy,r,n=36)=>Array.from({length:n+1},(_,i)=>[cx+r*Math.cos(i/n*6.283),cy+r*Math.sin(i/n*6.283)]);
const poly=(P,k=8)=>{const o=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];for(let j=0;j<k;j++)o.push([a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k])}o.push(P[0]);return o};
const line=(a,b,k=8)=>Array.from({length:k+1},(_,i)=>[a[0]+(b[0]-a[0])*i/k,a[1]+(b[1]-a[1])*i/k]);
const rays=[0,1,2,3,4,5].map(i=>{const a=i/6*6.283;return line([100+55*Math.cos(a),100+55*Math.sin(a)],[100+80*Math.cos(a),100+80*Math.sin(a)])});
(async()=>{const errs=[];const fail=m=>errs.push(m);
  {const c={window:{}};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'..','tahmin.js'),'utf8'),c);const T=c.window.Tahmin;
    const k=s=>T.shape(s).kind;
    if(k(circ(100,100,40))!=='round')fail('daire yuvarlak sayılmadı');if(k(poly([[40,100],[100,40],[160,100]]))!=='tri')fail('üçgen tanınmadı');
    if(k(poly([[50,100],[150,100],[150,190],[50,190]]))!=='box')fail('kare tanınmadı');if(k(line([0,0],[0,100]))!=='line')fail('çizgi tanınmadı');
    const g1=T.guess([circ(100,100,40)]);if(!g1||g1.stage!==1||!/yuvarlak/.test(g1.tr))fail('1 çizgide şekil tarifi yok');
    const g3=T.guess([circ(100,100,40),...rays],{name:w=>({sun:'güneş'})[w]||w});if(!g3||g3.word!=='sun'||g3.stage!==3||g3.en!=='Is it a sun? A yellow sun!'||g3.tr!=='Yoksa bu bir güneş mi?')fail('güneş tahmini: '+JSON.stringify(g3));
    const h=T.guess([poly([[50,100],[150,100],[150,190],[50,190]]),poly([[40,100],[100,40],[160,100]]),line([90,190],[90,150])]);if(!h||h.word!=='house')fail('ev tahmini');
    const ap=T.guess([circ(100,110,50),line([100,60],[105,35]),line([105,45],[120,40])],{name:w=>({apple:'elma'})[w]||w});if(!ap||ap.tr!=='Yoksa bu bir elma mı?'||!/^Is it an apple\?/.test(ap.en))fail('elma: ünlü uyumu / an: '+JSON.stringify(ap));
    if(T.guess([circ(100,100,40),...rays],{words:['house']}).word)fail('izinli kelime listesi dışına çıktı')}
  const U=await srv.start();const b=await chromium.launch();
  const start=async(age)=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail(`JS (${age}): `+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|Failed to load resource/.test(m.text()))fail(`konsol (${age}): `+m.text())});
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss){ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,openGuess,openTell,openFamily,get gs(){return gs},get tlx(){return tlx},get P(){return P}}}')})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));return p};
  // tuvalde 200×200 koordinatlı bir çizgiyi fareyle çizer
  const stroke=async(p,sel,pts)=>{const r=await p.locator(sel).boundingBox();const X=x=>r.x+x/200*r.width,Y=y=>r.y+y/200*r.height;
    await p.mouse.move(X(pts[0][0]),Y(pts[0][1]));await p.mouse.down();for(const q of pts.slice(1))await p.mouse.move(X(q[0]),Y(q[1]));await p.mouse.up();await p.waitForTimeout(60)};
  // ---- 6 yaş: Çiz, tahmin et → çocuk turu canlı tahmin ----
  {const p=await start(6);
    // 4. tur çocuğun: "Sıradaki" düğmesiyle gsTurn r=3'e geçer
    await p.evaluate(()=>{__t.openGuess();__t.gs.r=2;document.getElementById('gsBody').innerHTML='<div class="tools"><button class="btn big" id="gsNx">x</button></div>'});await p.click('#gsNx');
    if(await p.evaluate(()=>__t.gs.who)!=='kid')fail('çocuk turu kurulamadı');
    await p.click('#gsPeek');await p.click('#gsGo');await p.waitForTimeout(200);
    if(!await p.isVisible('#lgBox'))fail('çocuk turunda Umi tahmin balonu yok');
    if(await p.$('#gsBody [class*="timer"],#gsBody .cnt,#gsBody progress'))fail('tahmin oyununda sayaç var');
    await stroke(p,'#gsC',circ(100,100,40));
    if(await p.$eval('#lgBox',e=>e.dataset.stage)!=='1'||!/yuvarlak/.test(await p.textContent('#lgT')))fail('1 çizgi: "Hmm, yuvarlak bir şey…" yok: '+await p.textContent('#lgT'));
    for(const r of rays.slice(0,4))await stroke(p,'#gsC',r);
    const t=await p.textContent('#lgT');if(await p.$eval('#lgBox',e=>e.dataset.word)!=='sun'||!/A yellow sun!/.test(t)||!/güneş m[iı]\?/.test(t))fail('güneş tahmini balonda yok: '+t);
    if(!(await p.evaluate(()=>__said.join('|'))).includes('Is it a sun? A yellow sun!'))fail('Umi tahmini söylemedi');
    await p.click('#gsClr');if(!/tahmin edeyim/.test(await p.textContent('#lgT')))fail('Sil ile balon sıfırlanmadı');
    // ebeveyn turunda balon yok
    await p.evaluate(()=>{__t.openGuess()});await p.click('#gsPeek');await p.click('#gsGo');if(await p.$('#lgBox'))fail('ebeveyn turunda Umi tahmini çıkıyor');
    // ---- Anlat-Çiz: Aileyle Oyna listesinde, adım adım, Göster! yan yana ----
    await p.evaluate(()=>{__t.show('journey');__t.openFamily()});await p.waitForTimeout(200);
    if(!await p.$('#jrBox [data-fg="tell"]'))fail('Aileyle Oyna listesinde Anlat, çiz yok');
    await p.click('#jrBox [data-fg="tell"]');await p.waitForTimeout(300);if(await p.evaluate(()=>document.querySelector('.scr.on').id)!=='tell')fail('Anlat, çiz açılmadı');
    await p.click('#tcGo');const n=await p.evaluate(()=>__t.tlx.R.st.length);const id=await p.evaluate(()=>__t.tlx.R.id);
    if(!/Adım 1\//.test(await p.textContent('#tcCard')))fail('tarif kartı 1. adımla başlamadı');
    await stroke(p,'#tcC',circ(100,100,40));if(n>1&&!await p.$eval('#tcShow',b=>b.disabled))fail('Göster! son adımdan önce açık');
    for(let i=1;i<n;i++){await p.click('#tcNext');await stroke(p,'#tcC',line([20+i*10,40],[150,40+i*20]))}
    if(await p.$('#tcNext'))fail('son adımda Sonraki düğmesi kaldı');if(await p.$eval('#tcShow',b=>b.disabled))fail('son adımda Göster! açılmadı');
    const said=await p.evaluate(()=>__said.join('|'));const st=await p.evaluate(()=>__t.tlx.R.st.map(x=>x[1]));if(!st.every(x=>said.includes(x)))fail('tarif adımları İngilizce söylenmedi');
    await p.click('#tcShow');await p.waitForTimeout(200);
    const cmp=await p.$$eval('.tl-cmp figure',f=>f.map(x=>{const r=x.getBoundingClientRect();return [Math.round(r.top),Math.round(r.left),!!x.querySelector('img[src^="data:image/png"]'),!!x.querySelector('svg.tl-svg')]}));
    if(cmp.length!==2||cmp[0][0]!==cmp[1][0]||!(cmp[0][1]<cmp[1][1])||!cmp[0][2]||!cmp[1][3])fail('Göster!: çizim ve hedef şekil yan yana değil: '+JSON.stringify(cmp));
    if(await p.$$eval('.tl-svg *',x=>x.length)<3)fail('hedef şekil kurulamadı');
    if(!/Senin çizimin/.test(await p.textContent('.tl-cmp'))||!/Tarif kartı/.test(await p.textContent('.tl-cmp')))fail('yan yana başlıklar yok');
    if(await p.evaluate(()=>__t.P.tlN)!==1)fail('Anlat-Çiz sayılmadı');
    for(const sel of ['#tcAgain','#tcSwap']){const r=await p.locator(sel).boundingBox();if(r.height<47.5)fail(sel+' 48px altında')}
    await p.click('#tcAgain');if(await p.evaluate(()=>__t.tlx.R.id)===id)fail('Yeni tarif aynı tarifi verdi');
    await p.close()}
  // ---- 3 yaş: kısa tarifler, Umi balonunda Türkçe yazı gizli ----
  {const p=await start(3);
    for(let i=0;i<6;i++){await p.evaluate(()=>__t.openTell());if(await p.evaluate(()=>__t.tlx.R.st.length)>3)fail('3 yaşta uzun tarif çıktı')}
    await p.click('#tcGo');const r=await p.locator('#tcC').boundingBox();if(r.width<300)fail('3 yaşta tuval küçük');
    await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('✗ tahmin-ciz:\n  '+errs.join('\n  '));process.exit(1)}
  console.log('✓ tahmin-ciz: canlı şekil tahmini (aşamalı, sayaçsız), Anlat-Çiz adım adım tarif + Göster! yan yana, 3–4 yaş kısa tarif')})();
