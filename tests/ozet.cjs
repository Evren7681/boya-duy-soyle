// 3 saniyede özet: ebeveyn panelinin en üstünde "Bu hafta öne çıkanlar" (en sevdiği etkinlik, yeni kelimeler, tek cümle)
// Sprint 31: ebeveyn paneli ebeveyn-panel.js'te (app.js'ten sonra yüklenir); __t bu adları get ile çağrı anında okur. Denetimler aynı.
// ve tek dokunuşla "Bugün birlikte 2 dakika" (kelime varsa Birlikte Konuşun, yoksa Çiz Tahmin Et); kum saati oyunu kesmez,
// birlikte an sayısı seri değildir; Çiz Tahmin Et bu haftanın kelimeleriyle başlar.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  {const c={window:{},console};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'..','ozet.js'),'utf8'),c);const O=c.window.Ozet;
    const G={paint:{tr:'Boya bakalım'},find:{tr:'Bul bakalım'}};
    let h=O.highlights({days:[{},{},{}],words:[],name:'Ela'});if(!h.quiet||h.top||!/sakin geçti/.test(h.line)||h.suggest!=='guess')fail('sessiz hafta: '+JSON.stringify(h));
    if(/kaçır|neden|hiç oynamadı/i.test(h.line))fail('sessiz hafta suçlayıcı');
    h=O.highlights({days:[{sec:300,col:2,gw:{paint:3}},{sec:200,col:1,gw:{paint:2,find:1}},{}],words:['cat','dog','sun','car','bus','tree'],name:'Ela',gdef:G});
    if(!h.top||h.top.k!=='game'||h.top.t!=='En sevdiği oyun: Boya bakalım (5 kez)')fail('en sevdiği oyun: '+JSON.stringify(h.top));
    if(h.words.length!==5)fail('kelime sayısı 5 değil: '+h.words.length);if(h.line!=='Ela bu hafta 2 gün oynadı ve 6 yeni kelimeyle tanıştı.')fail('cümle: '+h.line);if(h.suggest!=='talk')fail('kelime varken Birlikte Konuşun önerilmedi');
    h=O.highlights({days:[{col:7,wins:2},{drw:1}],words:[],gdef:G});if(h.top.t!=='En çok boyadı: 7 resim')fail('boyama öne çıkmadı: '+h.top.t);
    h=O.highlights({days:[{lis:4,tl:1}],words:[]});if(h.top.k!=='song'||h.top.n!==3)fail('şarkı sayısı (masal hariç) yanlış: '+JSON.stringify(h.top));
    const gp=O.guessPool(['cat','dog','sun','boat'],['sun','boat','zzz']);if(gp.slice(0,2).sort().join()!=='boat,sun')fail('çiz tahmin et haftanın kelimeleriyle başlamıyor: '+gp);
    let st=O.addTogether(null,10);st=O.addTogether(st,10);if(O.together(st,10)!==2)fail('birlikte sayacı');if(O.together(st,11)!==0)fail('yeni haftada sessizce sıfırlanmadı');
    if(O.TOG_MS!==120000)fail('kum saati 2 dakika değil')}
  const U=await srv.start();const b=await chromium.launch();
  const start=async(o={})=>{const p=await b.newPage(Object.assign({viewport:{width:390,height:844}},o));p.on('pageerror',e=>fail('JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,get renderParent(){return renderParent},day,save,get P(){return P},get gs(){return gs},get scr(){return scr}}}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');return p};
  const panel=async p=>{await p.evaluate(()=>{__t.show('parent');__t.renderParent()});await p.waitForTimeout(300)};
  // 1) yeni çocuk: sakin hafta, kısayol Çiz Tahmin Et
  {const p=await start();await panel(p);
    const r=await p.evaluate(()=>{const el=document.getElementById('pHl');const first=[...document.querySelectorAll('#parent .card[data-pt="ozet"]')].find(c=>!c.hidden);return {first:first&&first.id,t:el.textContent,tg:document.getElementById('hlGo').dataset.tg,vis:el.getBoundingClientRect().top<500}});
    if(r.first!=='pHl')fail('öne çıkanlar Özet sekmesinin en üstünde değil: '+r.first);if(!/sakin geçti/.test(r.t))fail('sessiz hafta cümlesi yok');if(r.tg!=='guess')fail('kelime yokken Çiz Tahmin Et önerilmedi');if(!r.vis)fail('kart ilk bakışta görünmüyor');
    await p.close()}
  // 2) dolu hafta: en sevdiği, kelimeler (dokununca söylenir), kısayol Birlikte Konuşun + kum saati
  {const p=await start();await p.evaluate(()=>{const d=__t.day();d.sec=400;d.col=3;d.words=['cat','dog','sun'];d.gw={paint:4};__t.save()});await panel(p);
    const r=await p.evaluate(()=>({t:document.getElementById('pHl').textContent,w:[...document.querySelectorAll('#pHl [data-hw]')].map(b=>b.dataset.hw),painted:!!document.querySelector('#pHl [data-hw] svg [fill]:not([fill="none"]):not([fill="#fff"])'),tg:document.getElementById('hlGo').dataset.tg}));
    if(!/Boya bakalım \(4 kez\)/.test(r.t))fail('en sevdiği oyun görünmüyor: '+r.t);if(r.w.join()!=='cat,dog,sun')fail('yeni kelimeler: '+r.w);if(r.tg!=='talk')fail('kelime varken Birlikte Konuşun önerilmedi');if(!/1 gün oynadı ve 3 yeni kelimeyle/.test(r.t))fail('özet cümlesi: '+r.t);
    await p.evaluate(()=>{Ozet.TOG_MS=1500});await p.click('#hlGo');await p.waitForTimeout(400);
    if(await p.evaluate(()=>__t.scr)!=='talk')fail('kısayol Birlikte Konuşun açmadı');
    const tw=await p.$$eval('#tWords [data-tw]',a=>a.map(b=>b.dataset.tw));if(!tw.some(x=>['cat','dog','sun'].includes(x)))fail('Birlikte Konuşun haftanın kelimeleriyle gelmedi: '+tw);
    if(!await p.$('.tog'))fail('kum saati görünmüyor');await p.waitForTimeout(1900);
    if(!await p.$('.tog.ok'))fail('kum saati dolunca tamamlanmadı');if(await p.evaluate(()=>__t.scr)!=='talk')fail('kum saati etkinliği kesti');
    if(await p.evaluate(()=>__t.P.tg&&__t.P.tg.n)!==1)fail('birlikte an sayılmadı');
    await panel(p);if(!/1 kez birlikte oynadınız/.test(await p.textContent('#pHl')))fail('birlikte an kartta görünmüyor');if(await p.$('.tog'))fail('ekrandan çıkınca kum saati kapanmadı');
    // alternatif: Çiz Tahmin Et, haftanın çizilebilir kelimesiyle başlar
    await p.click('#hlAlt');await p.waitForTimeout(400);if(await p.evaluate(()=>__t.scr)!=='guess')fail('"ya da" Çiz Tahmin Et açmadı');
    const g=await p.evaluate(()=>__t.gs.pool.slice(0,3));if(!['cat','dog','sun'].includes(g[0]))fail('Çiz Tahmin Et haftanın kelimesiyle başlamadı: '+g);
    await p.evaluate(()=>__t.show('home',{tab:1}));await p.waitForTimeout(1300);if(await p.$('.tog'))fail('çıkınca kum saati kalmadı mı: kaldı');
    // haftalık oyun sayımı: bir tur kazanılınca günün gw sayacı artar
    await p.close()}
  {const p=await start({viewport:{width:1024,height:768}});await p.evaluate(()=>{const d=__t.day();d.sec=400;d.words=['cat'];__t.save()});await panel(p);
    const r=await p.evaluate(()=>{const a=document.querySelector('#pHl .hl-m').getBoundingClientRect(),g=document.querySelector('#pHl .hl-go').getBoundingClientRect();return {side:g.left>a.left+a.width-10}});
    if(!r.side)fail('tablette kısayol kartın yanında değil');await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.log('HATA:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: 3 saniyede özet (öne çıkanlar, yeni kelimeler, 2 dakika kısayolu, kum saati, birlikte anlar, haftanın kelimeleri)')})();
