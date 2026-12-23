// Cila turu: İngilizce çoğullar, koyu modda okunabilirlik, atölyede etkinliğin hemen görünmesi, ebeveyn paneli sekmeleri.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();
  const errs=[];const fail=m=>errs.push(m);
  // 1) çoğullar
  {const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={plur};}');r.fulfill({response:res,body:t})});
    await p.goto(U);
    const want={wolf:'wolves',mouse:'mice',sheep:'sheep',fish:'fish',tooth:'teeth',foot:'feet',leaf:'leaves',snowman:'snowmen',tomato:'tomatoes',socks:'socks',glasses:'glasses',scissors:'scissors',crayons:'crayons',glass:'glasses',bus:'buses',cherry:'cherries','teddy bear':'teddy bears',box:'boxes',cat:'cats'};
    const got=await p.evaluate(w=>Object.fromEntries(Object.keys(w).map(k=>[k,__t.plur(k)])),want);
    for(const k in want)if(got[k]!==want[k])fail(`çoğul yanlış: ${k} → ${got[k]} (beklenen ${want[k]})`);
    // hiçbir kelimede çift ek olmasın
    const bad=await p.evaluate(()=>PICS.map(x=>x.en).filter(w=>/[^su]s$/.test(w)&&__t.plur(w)!==w&&!/(bus|cactus|octopus|triceratops|glass|dress)$/.test(w)).map(w=>w+'→'+__t.plur(w)));
    if(bad.length)fail('çift çoğul eki: '+bad.slice(0,5).join(', '));
    await ctx.close()}
  // 2-4) koyu mod, atölye, panel sekmeleri
  {const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:'dark'});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,openNum,openPix,openDots,openDraw};}');r.fulfill({response:res,body:t})});
    // metin rengi ile gerçek zemin rengi arasındaki kontrast
    const lowContrast=sel=>p.evaluate(sel=>{const L=c=>{const m=c.match(/[\d.]+/g).map(Number).map(v=>/^color\(/.test(c)?v*255:v);const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(m[0])+.7152*f(m[1])+.0722*f(m[2])};
      const bg=e=>{for(let x=e;x;x=x.parentElement){const c=getComputedStyle(x).backgroundColor;const a=(c.match(/[\d.]+/g)||[]).map(Number);if(a.length===3||(a.length===4&&a[3]>.5))return c}return 'rgb(255,255,255)'};
      return [...document.querySelectorAll(sel)].filter(e=>e.offsetParent&&e.textContent.trim()).filter(e=>{const a=L(getComputedStyle(e).color),c=L(bg(e));return (Math.max(a,c)+.05)/(Math.min(a,c)+.05)<3}).map(e=>e.tagName+'.'+e.className+' "'+e.textContent.trim().slice(0,20)+'"')},sel);
    await p.goto(U);await p.click('#wGuest');
    let lc=await lowContrast('#wzBody b,#wzBody small,#wzBody span');if(lc.length)fail('koyu mod sihirbaz (yaş) okunmuyor: '+lc.join(' | '));
    await p.click('#wzBody [data-age="5"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Ela');await p.click('#wzNext');
    lc=await lowContrast('#wzBody b,#wzBody small');if(lc.length)fail('koyu mod sihirbaz (hedefler) okunmuyor: '+lc.join(' | '));
    for(let k=0;k<6&&!(await p.$('#wzBody [data-m]'));k++){lc=await lowContrast('#wzBody b,#wzBody small,#wzBody li span,.wz-why');if(lc.length){fail('koyu mod sihirbaz adım '+k+': '+lc.join(' | '));break}await p.click('#wzBody .wz-go')}
    await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.waitForTimeout(250);await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});
    await p.evaluate(()=>__t.show('album'));await p.waitForTimeout(300);lc=await lowContrast('#aCnt');if(lc.length)fail('koyu mod albüm sayacı okunmuyor');
    // atölye: seçici tek satır, etkinlik alanı ilk ekranda görünür
    for(const [n,f,area] of [['num',()=>__t.openNum(),'#nmPage'],['pix',()=>__t.openPix(),'#pxWrap'],['dots',()=>__t.openDots(),'#dtPage'],['steps',()=>__t.openDraw('steps'),'#dwWrap']]){
      await p.evaluate(f);await p.waitForTimeout(350);
      const r=await p.evaluate(a=>{const e=document.querySelector(a);if(!e)return null;const b=e.getBoundingClientRect();return {top:b.top,y:scrollY}},area);
      if(!r)fail(n+': etkinlik alanı bulunamadı');else if(r.top>844*0.45||r.y>0)fail(`${n}: etkinlik ilk ekranda görünmüyor (üst=${Math.round(r.top)}, kaydırma=${r.y})`);
      const rows=await p.evaluate(()=>{const e=document.querySelector('.scr.on .chips.pick');if(!e)return 0;const ys=new Set([...e.children].map(c=>Math.round(c.offsetTop)));return ys.size});
      if(rows>1)fail(n+': resim seçici birden çok satır');}
    // ebeveyn paneli sekmeleri
    await p.evaluate(()=>__t.show('parent'));await p.waitForTimeout(300);
    if(!await p.isVisible('#pWk'))fail('panel Özet sekmesinde haftalık rapor yok');
    if(await p.isVisible('#pSkill'))fail('Özet sekmesinde beceri haritası görünmemeli');
    await p.click('#pTabs [data-pt="gel"]');if(!await p.isVisible('#pSkill')||await p.isVisible('#pWk'))fail('Gelişim sekmesi yanlış');
    await p.click('#pTabs [data-pt="plan"]');if(!await p.isVisible('#pPlan'))fail('Plan sekmesi yanlış');
    await p.click('#pTabs [data-pt="plan"]');if(!await p.isVisible('#hwUnit'))fail('Okul kartı (Sprint 3: Plan sekmesinde) görünmüyor');
    await ctx.close()}
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: İngilizce çoğullar, koyu modda okunabilirlik, atölyede etkinliğin hemen görünmesi ve ebeveyn paneli sekmeleri çalışıyor.');await b.close();process.exit(0)})();
