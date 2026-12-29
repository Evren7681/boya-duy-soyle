// Duman testi: uygulamayı tarayıcıda açar, her ekranı ve her resmi gezer,
// konsol hatalarını, kırık istekleri ve yatay taşmaları raporlar.
// Çalıştırma: node tests/smoke.cjs   (Playwright ve Chromium gerekir)
const {chromium}=require('playwright');
const srv=require('./serve.cjs');
const VIEWS=[['telefon-kucuk',320,568],['telefon',390,844],['tablet',820,1180],['yatay',844,390]];
// yatay kaydırma için tasarlanmış şeritler ve kırpılan arka plan süsleri taşma sayılmaz
const SCROLLERS='.wm-row,.jr-map>.tbg,.albtabs,.tshelf,.fy-l,.bs-l,.sg-nav,.groups,.subtabs,.tabs,.chips,.tcats,.pal,.dpal,.npal,.stamps,.sizes,.w40-bg,.hub-bg,.hub-day-bg,.pd41,.gm-g,.ta-rafs,.k3-row,.hr-row,.c3d-l,.as-g,.yr-l';

(async()=>{
  const URL=await srv.start();
  const b=await chromium.launch();const problems=[];
  for(const [name,w,h] of VIEWS){
    const p=await b.newPage({viewport:{width:w,height:h}});
    const add=m=>problems.push(`[${name}] ${m}`);
    p.on('pageerror',e=>add('JS hatası: '+e.message));
    p.on('console',m=>{if(m.type()==='error'&&!/fonts\.g/.test(m.text()))add('konsol: '+m.text().slice(0,200))});
    p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(URL))add(`HTTP ${r.status()} ${r.url()}`)});
    // test için iç fonksiyonlara erişim (yalnızca bu testte)
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,svgOf};}');r.fulfill({response:res,body:t})});
    await p.goto(URL);await p.waitForTimeout(400);
    await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Ela');await p.click('#wzNext');for(let k=0;k<5&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(400);
    if(await p.isVisible('#awGo'))await p.click('#awGo');
    if(name==='telefon'){
      // çizimler hatalıysa tarayıcı konsola 'attribute d' hatası yazar; yukarıdaki dinleyici yakalar
      await p.evaluate(()=>{const d=document.createElement('div');d.hidden=true;document.body.appendChild(d);d.innerHTML=PICS.map(x=>__t.svgOf(x)).join('');d.remove()});
    }
    const ids=await p.$$eval('section.scr',s=>s.map(x=>x.id));
    for(const id of ids){
      await p.evaluate(i=>{try{__t.show(i)}catch(e){console.error('show('+i+'): '+e.message)}},id);await p.waitForTimeout(120);
      const o=await p.evaluate(sc=>{const W=document.documentElement.clientWidth;const cur=document.querySelector('section.scr:not([hidden])')&&[...document.querySelectorAll('section.scr')].find(x=>x.offsetParent);if(!cur)return[];
        return [...cur.querySelectorAll('*')].filter(e=>{if(e.closest(sc))return false;const r=e.getBoundingClientRect();return r.width&&r.right>W+1}).slice(0,2).map(e=>`${e.tagName.toLowerCase()}${e.id?'#'+e.id:''}${e.className&&typeof e.className==='string'?'.'+e.className.split(' ')[0]:''}`)},SCROLLERS);
      if(o.length)add(`taşma (${id}): ${o.join(', ')}`);
    }
    await p.close();
  }
  await b.close();srv.stop();
  if(problems.length){console.log('SORUNLAR ('+problems.length+'):\n'+[...new Set(problems)].join('\n'));process.exit(1)}
  console.log('Tamam: '+VIEWS.length+' ekran boyutunda tüm ekranlar hatasız.');
})().catch(e=>{console.error(e);process.exit(1)});
