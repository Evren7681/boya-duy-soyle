// "Umi Baksın!": Serbest Çiz'de çevrimdışı çizim yorumu (bobo-bak.js → BoboBak.analyzeDrawing(canvasDataUrl)).
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);
  const start=async AGE=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail('JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,openDraw,dw,get P(){return P}}}');r.fulfill({response:res,body:t})});
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss){const sp=ss.speak.bind(ss);ss.speak=u=>{window.__said.push(u.text);try{sp(u)}catch(e){}}}});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${AGE}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${AGE}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>__t.openDraw('free'));await p.waitForTimeout(300);return p};
  const stroke=async(p,col,y0,rows=3)=>{await p.evaluate(c=>{__t.dw.color=c;__t.dw.tool='pen'},col);const bx=await p.locator('#dwC').boundingBox();
    for(let r=0;r<rows;r++){const y=bx.y+y0+r*26;await p.mouse.move(bx.x+30,y);await p.mouse.down();for(let k=0;k<=16;k++)await p.mouse.move(bx.x+30+k*(bx.width-60)/16,y+Math.sin(k)*5);await p.mouse.up()}};
  {const p=await start('5');
    if(!await p.isVisible('#dwLook'))fail('Umi Baksın düğmesi Serbest Çiz\'de yok');
    if(!await p.isDisabled('#dwLook'))fail('boş tuvalde Umi Baksın açık');
    await stroke(p,'#1e88e5',50);await stroke(p,'#fdd835',200);
    if(await p.isDisabled('#dwLook'))fail('çizince Umi Baksın açılmadı');
    // hizmet arayüzü: aynı resim → aynı ölçüm
    const [m1,m2]=await p.evaluate(async()=>{const u=document.getElementById('dwC').toDataURL();const a=await BoboBak.analyzeDrawing(u,{key:'t'}),b=await BoboBak.analyzeDrawing(u,{key:'t'});return [a,b]});
    for(const k of ['colors','density','coverage','shape'])if(JSON.stringify(m1[k])!==JSON.stringify(m2[k]))fail('ölçüm kararsız: '+k);
    if(!(m1.colors.includes('blue')&&m1.colors.includes('yellow')))fail('mavi ve sarı bulunmadı: '+m1.colors);
    if(m1.lines.en===m2.lines.en)fail('ikinci bakışta aynı cümle tekrarlandı');
    if(m1.provider!=='offline')fail('sağlayıcı çevrimdışı değil');
    await p.evaluate(()=>window.__said=[]);await p.click('#dwLook');await p.waitForTimeout(400);
    if(!await p.evaluate(()=>document.getElementById('bbLook').classList.contains('scan')))fail('Umi resmi incelemeye başlamadı');
    await p.waitForTimeout(1600);
    const said=await p.evaluate(()=>window.__said.join(' | '));if(!/Blue and yellow|Yellow and blue/.test(said))fail('Umi renkleri söylemedi: '+said);
    const txt=await p.textContent('#bbLook .bb-say');if(/yanlış|wrong|puan|score|\/10/i.test(txt))fail('Umi değerlendirme/not veriyor: '+txt);
    if(!await p.isVisible('#bbLook .bb-say'))fail('5 yaşta konuşma balonu görünmüyor');
    // sonraki çizgi balonu kapatır
    await stroke(p,'#e53935',120,1);if(await p.isVisible('#bbLook'))fail('yeni çizgide Umi kenara çekilmedi');
    const ext=await p.evaluate(async()=>{BoboBak.use({name:'test',analyze:async(u,l)=>({lines:{en:'A cat!',tr:'Bir kedi!'}})});const r=await BoboBak.analyzeDrawing(document.getElementById('dwC').toDataURL());BoboBak.use(null);return [r.provider,r.lines.en,BoboBak.provider]});
    if(ext[0]!=='test'||ext[1]!=='A cat!'||ext[2]!=='offline')fail('sağlayıcı kancası çalışmıyor: '+ext);
    const bad=await p.evaluate(async()=>{BoboBak.use({name:'x',analyze:async()=>{throw new Error('ağ yok')}});const r=await BoboBak.analyzeDrawing(document.getElementById('dwC').toDataURL());BoboBak.use(null);return r.provider});
    if(bad!=='offline')fail('sağlayıcı hata verince çevrimdışına dönmedi');
    await p.click('#dwClear');if(!await p.isDisabled('#dwLook'))fail('temizleyince Umi Baksın kapanmadı');
    // boş resim ve dış sağlayıcı kancası
    const e=await p.evaluate(async()=>{const c=document.createElement('canvas');c.width=c.height=200;return BoboBak.analyzeDrawing(c.toDataURL())});if(!e.empty)fail('boş resim boş sayılmadı');
    // Adım adım derste düğme yok
    await p.evaluate(()=>__t.openDraw('steps'));await p.waitForTimeout(300);if(await p.isVisible('#dwLook'))fail('çizim dersinde Umi Baksın görünüyor');
    await p.close()}
  {const p=await start('3');await stroke(p,'#43a047',80);
    if(await p.evaluate(()=>[...document.querySelectorAll('#dwLook span')].some(s=>s.offsetParent)))fail('3 yaşta düğme yazısı görünüyor');
    await p.evaluate(()=>window.__said=[]);await p.click('#dwLook');await p.waitForTimeout(1900);
    if(await p.isVisible('#bbLook .bb-say'))fail('3 yaşta yazılı balon görünüyor');
    if(!(await p.evaluate(()=>window.__said.some(s=>/Green/.test(s)))))fail('3 yaşta Umi sesli söylemedi');
    await p.close()}
  await b.close();await srv.stop();
  if(errs.length){console.error('HATA:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: Umi Baksın çevrimdışı renk/çizgi yorumu yapıyor, not vermiyor, her bakışta farklı cümle, 3 yaşta yazısız, sağlayıcı kancası hazır.')})();
