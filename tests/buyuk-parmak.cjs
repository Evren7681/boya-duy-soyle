// Büyük parmaklar (sprint 4): 3–4 yaşta (sessiz mod) eski ekranlardaki dokunma hedefleri de en az 96px.
// İstisnalar: üst çubuk (harita, geri, profil, sanat duvarı) ≥ 64px; ebeveyn düğmeleri (kilitli) ≥ 48px, köşede kalır;
// boyama araç çubuğu (#pTools) Sprint 1'den beri 96px (3–4 yaşta Geri al, Silgi, Baştan; telefonda Baştan yok).
// Görünür boyutu küçük kalan sahne nesneleri (makas, askı, bulut, uçan kuş...) görünmez ::before alanıyla 96px dokunma alanı taşır;
// ölçüm bu alanı da hesaba katar.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
const HDR='.hdr,.jr-top,.top,.mapb',ADULT='.lock,#nightParent,#toSet,#toParent,#jrPar',LATER='#__yok__';
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  for(const vp of [{width:1024,height:768},{width:390,height:844}]){
  const cx=await b.newContext({viewport:vp,serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
  await p.addInitScript(()=>{const ss=window.speechSynthesis;if(ss)ss.speak=u=>setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)});
  await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,openPic}}')})});
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="3"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="3"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));
  if(!(await p.evaluate(()=>document.documentElement.classList.contains('quiet'))))fail('3 yaşta sessiz mod açık değil');
  const W=vp.width+'px';
  for(const s of ['journey','home','tales','atelier','games','album','color','hunt','listen','song','move','calm','talk','night']){
    await p.evaluate(s=>s==='color'?__t.openPic('apple'):__t.show(s),s);await p.waitForTimeout(700);
    const out=await p.evaluate(([HDR,ADULT,LATER])=>{const R=document.querySelector('.scr.on');if(!R)return ['ekran açılmadı'];const o=[];
      R.querySelectorAll('button,[role=button],a[href]').forEach(e=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return;const cs=getComputedStyle(e);
        if(cs.visibility==='hidden'||cs.display==='none'||e.closest('svg'))return;
        let w=r.width,h=r.height;const bf=getComputedStyle(e,'::before');
        if(bf.content!=='none'&&bf.position==='absolute'){w=Math.max(w,parseFloat(bf.width)||0);h=Math.max(h,parseFloat(bf.height)||0)}
        const m=Math.min(w,h),lim=e.matches(ADULT)||e.matches(LATER)?48:e.closest(HDR)?64:96;
        if(m<lim-.5)o.push(`${e.id||e.getAttribute('aria-label')||e.className||e.tagName} ${Math.round(w)}×${Math.round(h)} < ${lim}px`)});return o},[HDR,ADULT,LATER]);
    out.forEach(m=>fail(`${W} ${s}: ${m}`))}
  // Telefonda palet sayfayı yana taşırmamalı (yatay kaydırma yalnız paletin içinde)
  {await p.evaluate(()=>__t.openPic('apple'));await p.waitForTimeout(500);
   const r=await p.evaluate(()=>({doc:document.documentElement.scrollWidth,vw:innerWidth,pal:document.querySelectorAll('#pal button').length}));
   if(r.doc>r.vw+1)fail(`${W} boyama: sayfa yana taşıyor (${r.doc} > ${r.vw})`);if(r.pal<8)fail(`${W} boyama: palette ${r.pal} renk kaldı`)}
  // Boyama araçları: tablette Geri al, Silgi, Baştan; telefonda Geri al + Silgi; hepsi 96px; Damga ve Doku 3–4 yaşta yok
  {const t=await p.evaluate(()=>[...document.querySelectorAll('#pTools .pt')].filter(e=>e.offsetParent).map(e=>[e.id,Math.round(e.getBoundingClientRect().width),Math.round(e.getBoundingClientRect().height)]));
   const want=vp.width>600?['pUndo','pErase','clear']:['pUndo','pErase'];
   if(t.map(x=>x[0]).join()!==want.join())fail(`${W} boyama araçları ${t.map(x=>x[0]).join()} (beklenen ${want.join()})`);
   t.forEach(([id,w,h])=>{if(w<96||h<96)fail(`${W} ${id} ${w}×${h} < 96`)})}
  await cx.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('BÜYÜK PARMAKLAR:\n- '+errs.join('\n- '));process.exit(1)}
  console.log('buyuk-parmak: tamam (2 ekran boyu, 14 ekran: çocuk hedefleri 96px, üst çubuk 64px, ebeveyn 48px; palet sayfayı taşırmıyor)')})().catch(e=>{console.error(e);process.exit(1)});
