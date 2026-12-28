// 3–4 yaş denetimi (sprint 1 · adım 4): sessiz (yazısız) modda çocuk ekranlarını gezer.
// Kural 1: görünür her düğme en az 48px (svg içindeki sahne öğeleri hariç).
// Kural 2: yazıya dayalı gezinme yok: görünür yazısı olan düğme simge de taşır (svg / img / emoji / .qic).
// Kural 3: yeni oyunlarda (Terzi, Garaj, Ressam Umi, canlandı kartı) içerik düğmeleri en az 96px.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  for(const vp of [{width:1024,height:768},{width:390,height:844}]){
  const cx=await b.newContext({viewport:vp,serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
  await p.addInitScript(()=>{const ss=window.speechSynthesis;if(ss)ss.speak=u=>setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)});
  await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,openTailor,openGarage,openPtale,taPick,liveCard,mlLoad,get TK(){return TK}}}')})});
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="3"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="3"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));
  if(!(await p.evaluate(()=>document.documentElement.classList.contains('quiet'))))fail('3 yaşta sessiz mod açık değil');
  const audit=(sel,big)=>p.evaluate(([sel,big])=>{const R=document.querySelector(sel);if(!R)return ['kök yok: '+sel];const out=[];
    R.querySelectorAll('button,[role=button],a[href]').forEach(e=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none')return;
      if(e.closest('svg'))return;const nm=(e.id||e.getAttribute('aria-label')||e.className||e.tagName)+'';const m=Math.min(r.width,r.height);
      if(m<47.5)out.push(`${nm} ${Math.round(r.width)}×${Math.round(r.height)} < 48px`);
      const vis=!!(e.innerText||'').replace(/[\s\d/]+/g,'').trim();
      const ic=!!e.querySelector('svg,img,canvas,.qic')||/\p{Extended_Pictographic}/u.test(e.innerText||'');
      if(vis&&!ic)out.push(`${nm}: yalnız yazı ("${(e.innerText||'').trim().slice(0,24)}")`);
      if(big&&!e.closest('.hdr')&&m<95.5)out.push(`${nm} ${Math.round(r.width)}×${Math.round(r.height)} < 96px`)});return out},[sel,big]);
  const go=async(s,fn)=>{await p.evaluate(fn||(s=>__t.show(s)),s);await p.waitForTimeout(700)};
  const W=vp.width+'px';
  for(const s of ['journey','home','tales','atelier','terra','games','album']){await go(s);(await audit('.scr.on',false)).forEach(m=>fail(`${W} ${s}: ${m}`))}
  // Kural 5 (Sprint 2): teraryum sahne öğeleri tablette ≥96px, telefonda ≥56px (sahne ekrana sığmak zorunda)
  {await go('terra');const lim=95.5;const r=await p.evaluate(()=>[...document.querySelectorAll('#vTerra svg [role=button]')].map(e=>{const h=e.querySelector('.ter-hit')||e,b=h.getBoundingClientRect();return [e.dataset.dec||e.dataset.care||e.id,Math.round(Math.min(b.width,b.height))]}));
   r.filter(([,v])=>v<lim).forEach(([k,v])=>fail(`${W} teraryum ${k}: ${v}px < ${Math.round(lim)}px`))}
  await go('ptale',()=>__t.openPtale(__t.taPick().id));(await audit('.scr.on',false)).forEach(m=>fail(`${W} masal: ${m}`));
  // Kural 4 (Sprint 2): masal dokunma noktaları her ekranda ≥96px; üst çubuk ≥64px
  {const r=await p.evaluate(()=>({sp:[...document.querySelectorAll('.scr.on .pt-spot')].map(e=>Math.round(Math.min(e.getBoundingClientRect().width,e.getBoundingClientRect().height))),
    hd:[...document.querySelectorAll('.scr.on .hdr .round,.scr.on .mapb')].filter(e=>e.getBoundingClientRect().width>0).map(e=>Math.round(Math.min(e.getBoundingClientRect().width,e.getBoundingClientRect().height)))}));
   if(!r.sp.length||r.sp.some(v=>v<96))fail(`${W} masal dokunma noktası < 96px: ${r.sp}`);if(r.hd.some(v=>v<64))fail(`${W} üst çubuk düğmesi < 64px: ${r.hd}`)}
  await go('tailor',()=>__t.openTailor());(await audit('.scr.on',true)).forEach(m=>fail(`${W} terzi: ${m}`));
  await p.evaluate(()=>{const T=__t.TK;T.L=window.Terzi.newLook('bobo');T.stage='dress';window.tkRender&&tkRender()}).catch(()=>{});
  await go('garage',()=>__t.openGarage());(await audit('.scr.on',true)).forEach(m=>fail(`${W} garaj: ${m}`));
  await go('atelier');(await audit('#atPainter',true)).forEach(m=>fail(`${W} ressam Umi: ${m}`));
  await p.evaluate(()=>__t.liveCard({id:'x',wordEn:'cat',wordTr:'kedi',svgDataUrl:'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22/%3E',animType:'hop'},'free'));await p.waitForTimeout(300);
  (await audit('#jrBox .lv-go',true)).forEach(m=>fail(`${W} canlandı kartı: ${m}`));
  await cx.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('3–4 YAŞ DENETİMİ:\n- '+errs.join('\n- '));process.exit(1)}console.log('kucuk-denetim: tamam (2 ekran boyu, 12 ekran, 48px / yazısız gezinme / yeni oyunlarda ve masal noktalarında 96px / üst çubuk 64px / teraryum her ekranda 96px)')})().catch(e=>{console.error(e);process.exit(1)});
