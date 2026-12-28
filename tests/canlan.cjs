// Canlanma büyüsü: Nokta Birleştir ve Adım Adım Çiz bitince çizim canlanır, yıldız yağar, Umi alkışlar, sonra kutlama gelir;
// dokununca "bir daha" oynar; Sen Çiz, Masal Sürsün'de çizilen nesne sahnede kendi işini yapar ve son hâlinde kalır;
// albümde Canlandır aynı hareketi oynatır; Hareketler azaltılmışsa hiçbir şey kıpırdamaz.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  {const c={window:{},document:{},console};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'..','canlan.js'),'utf8'),c);const A=c.window.Alive;
    const m=(id,th)=>A.motionFor({id,th});
    for(const [id,th,k] of [['cat','pets','hop'],['car','land','drive'],['plane','air','fly'],['butterfly','bugs','fly'],['boat','water','sail'],['tree','plants','grow'],['sun','weather','shine'],['house','rooms','wiggle']])if(m(id,th)!==k)fail(`${id}: ${m(id,th)} (beklenen ${k})`);
    for(const [w,k] of [['bridge','settle'],['boat','sail'],['star','twinkle'],['moon','twinkle'],['flower','grow'],['tree','grow'],['cake','hopto'],['apple','hopto'],['sun','rise'],['rocket',null]])if(A.dsMotion(w)!==k)fail(`masal ${w}: ${A.dsMotion(w)}`);
    if(A.MS<2000||A.MS>3000)fail('canlanma süresi 2–3 sn değil: '+A.MS);if(A.MS_CALM>1200)fail('sakin süre uzun')}
  const U=await srv.start();const b=await chromium.launch();
  const start=async(o={})=>{const p=await b.newPage(Object.assign({viewport:{width:390,height:844}},o));p.on('pageerror',e=>fail('JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,openDots,openLesson,openDstory,get dw(){return dw},get P(){return P}}}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await p.waitForTimeout(500);return p};
  const winOn=p=>p.evaluate(()=>['win','cele'].some(id=>document.getElementById(id).classList.contains('on')));
  const dots=async p=>{await p.evaluate(()=>__t.openDots('apple'));await p.waitForTimeout(400);const n=await p.$$eval('#dtPage .dt',x=>x.length);
    for(let i=0;i<n;i++)await p.evaluate(i=>document.querySelector(`#dtPage .dt[data-i="${i}"]`).dispatchEvent(new MouseEvent('click',{bubbles:true})),i)};
  // 1) Nokta Birleştir
  {const p=await start();await dots(p);await p.waitForTimeout(2000);
    const st=await p.evaluate(()=>{const s=document.querySelector('#dtPage svg');return {cls:s.getAttribute('class')||'',bobo:!!document.querySelector('#dtPage .alive-fx .alive-bobo svg'),stars:document.querySelectorAll('#dtPage .alive-fx i').length,anim:getComputedStyle(s).animationName}});
    if(!/alive-wiggle|alive-grow|alive-hop|alive-shine/.test(st.cls))fail('nokta birleştir: şekil canlanmadı: '+st.cls);if(!st.bobo)fail('nokta birleştir: Umi alkışlamıyor');if(st.stars<8)fail('yıldız yağmuru yok: '+st.stars);if(st.anim==='none')fail('şekil hareket etmiyor');
    if(await winOn(p))fail('kutlama canlanmayı beklemedi');await p.waitForTimeout(2600);if(!await winOn(p))fail('canlanmadan sonra kutlama gelmedi');
    await p.waitForTimeout(700);{const fx=await p.$$eval('#dtPage .alive-fx',x=>x.map(e=>e.className+':'+e.children.length));if(fx.length)fail('yıldız katmanı temizlenmedi: '+fx)}
    // bir daha: dokununca yeniden oynar, kutlamayı tekrar açmaz
    await p.evaluate(()=>document.querySelector('#dtPage svg').dispatchEvent(new MouseEvent('click',{bubbles:false})));await p.waitForTimeout(200);
    if(!/alive /.test((await p.getAttribute('#dtPage svg','class'))+' '))fail('dokununca canlanma tekrar oynamadı');await p.close()}
  {const p=await start();
    // 2) Adım Adım Çiz
    await p.evaluate(()=>__t.openLesson('cat'));await p.waitForTimeout(400);
    for(let i=0;i<40&&!(await p.evaluate(()=>__t.dw.stage==='paint'));i++){await p.click('#stNext');await p.waitForTimeout(40)}
    if(await p.evaluate(()=>__t.dw.stage)!=='paint')fail('adım adım: boyama aşamasına gelinemedi');
    else{await p.click('#stNext');await p.waitForTimeout(400);const c=await p.getAttribute('#dwC','class')||'';if(!/alive-hop/.test(c))fail('adım adım: kedi zıplamadı: '+c);
      if(!await p.$('#dwWrap .alive-fx .alive-bobo'))fail('adım adım: Umi alkışlamıyor');if(await winOn(p))fail('adım adım: kutlama beklemedi');
      await p.evaluate(()=>document.getElementById('stNext').click());await p.waitForTimeout(2700);if(!await winOn(p))fail('adım adım: kutlama gelmedi')}
    // 3) Albümde Canlandır
    await p.close()}
  {const p=await start({serviceWorkers:'block'});await p.evaluate(()=>__t.openLesson('cat'));await p.waitForTimeout(300);for(let i=0;i<40&&!(await p.evaluate(()=>__t.dw.stage==='paint'));i++){await p.click('#stNext');await p.waitForTimeout(30)}
    await p.click('#stNext');await p.waitForTimeout(600);await p.reload();await p.waitForTimeout(1500);if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await p.waitForTimeout(500);await p.evaluate(()=>__t.show('album',{tab:1}));await p.waitForTimeout(600);
    const aw=await p.$('#myArt [data-aw]');if(!aw)fail('albümde çizim yok');else{await aw.click();await p.waitForTimeout(400);const c=await p.getAttribute('#awPop img','class')||'';if(!/alive-hop/.test(c))fail('albümde çizim canlanmadı: '+c);if(!await p.$('#awPop .alive-bobo'))fail('albümde Umi yok')}
    await p.close()}
  // 4) Sen Çiz, Masal Sürsün: köprü yerine oturur ve kalır
  {const p=await start();await p.evaluate(()=>__t.openDstory('river'));await p.waitForTimeout(500);
    const w=await p.$eval('#dsCh [data-dc="0"] b',e=>e.textContent);await p.click('#dsCh [data-dc="0"]');await p.waitForTimeout(300);
    const bx=await p.$eval('#dsC',e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]});await p.mouse.move(bx[0]+bx[2]*.3,bx[1]+bx[3]*.6);await p.mouse.down();await p.mouse.move(bx[0]+bx[2]*.7,bx[1]+bx[3]*.6,{steps:10});await p.mouse.up();
    await p.click('#dsDone');await p.waitForTimeout(300);const k={bridge:'settle',boat:'sail'}[w];const c1=await p.getAttribute('#dsC','class')||'';if(!c1.includes('alive-'+k))fail(`masal: ${w} kendi hareketini almadı: `+c1);
    await p.waitForTimeout(2800);const c2=await p.getAttribute('#dsC','class')||'';if(!c2.includes('alive-end'))fail('masal: çizim son hâlinde kalmadı: '+c2);
    await p.close()}
  // 5) Hareketler azaltılmış: kıpırtı yok, süre kısa
  {const p=await start({reducedMotion:'reduce'});await dots(p);await p.waitForTimeout(1900);
    const st=await p.evaluate(()=>{const s=document.querySelector('#dtPage svg'),bo=document.querySelector('#dtPage .alive-bobo');return {cls:s.getAttribute('class')||'',a:getComputedStyle(s).animationName,b:bo?getComputedStyle(bo).animationName:'yok'}});
    if(!/alive-calm/.test(st.cls))fail('azaltılmış: sakin kip yok');if(st.a!=='none')fail('azaltılmış: şekil hareket ediyor: '+st.a);if(st.b!=='none')fail('azaltılmış: Umi hareket ediyor: '+st.b);
    await p.waitForTimeout(1000);if(!await winOn(p))fail('azaltılmış: kutlama gecikti');await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.log('HATA:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: canlanma büyüsü (nokta birleştir, adım adım, masal, albüm, bir daha, azaltılmış hareket)')})();
