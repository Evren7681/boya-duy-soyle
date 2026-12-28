// Sade çocuk ekranı ve kapsayıcı profil: haritada dolap Umi'nin yanındaki askıda ("Umi diyor ki" satırı yok),
// Sprint 31: ebeveyn paneli ebeveyn-panel.js'te (app.js'ten sonra yüklenir); __t bu adları get ile çağrı anında okur. Denetimler aynı.
// 3–4 yaşta 10 büyük renk + Geri al/Silgi/basılı tutunca Baştan, yazdırma yalnız ebeveyn alanında, parmağı gezdirince boyama,
// çizgiye yakın dokunuş da boyar, palet sabit; sihirbazda cinsiyet sorusu yok, o yaşın bütün oyun arkadaşları renkli kartlarda.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  // modül
  {const c={window:{},console};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'..','boya-arac.js'),'utf8'),c);const K=c.window.PaintKit;
    const t3=K.tools(3),t6=K.tools(6);if(t3.custom||!t3.holdClear||!t3.drag||!t3.big)fail('3 yaş araçları: '+JSON.stringify(t3));if(!t6.custom||t6.holdClear||!t6.undo)fail('6 yaş araçları: '+JSON.stringify(t6));
    const h=K.hist(3);h.push('a',{x:1});h.push('a',{x:1});if(h.size('a')!==1)fail('aynı durum iki kez yazıldı');for(let i=2;i<7;i++)h.push('a',{x:i});if(h.size('a')!==3)fail('geçmiş sınırı yok');if(h.undo('a').x!==6)fail('geri al son durumu vermedi');
    const hit=(x,y)=>Math.hypot(x-50,y-50)<5?'R':null;if(K.near(hit,58,50,10)!=='R')fail('yakına dokunuş bölgeyi bulmadı');if(K.near(hit,80,50,10)!==null)fail('uzak dokunuş bölge buldu');
    const s=K.stroke();if(!s.take('a')||s.take('a')||!s.take('b'))fail('sürüklemede aynı bölge iki kez boyandı')}
  const U=await srv.start();const b=await chromium.launch();
  const start=async A=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail(A+' JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,openPic,save,prof,get renderParent(){return renderParent},get P(){return P},get pic(){return pic}}}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');
    if(await p.$('#wzBody [data-g]'))fail(A+': sihirbazda kız/erkek sorusu var');if(!await p.$(`#wzBody [data-age="${A}"]`))fail(A+': sihirbaz yaşla başlamıyor');
    await p.click(`#wzBody [data-age="${A}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${A}"]`);await p.click('#wzSkip');
    // .72: kullanıcı kararıyla arkadaş adımı "Rehberini seç": ikiz rehber Umi + Babi her zaman birlikte (yaş ya da cinsiyete göre süzülmez)
    const gd=await p.$$eval('#wzBody .wz-guides [data-m]',x=>x.map(e=>[e.dataset.m,e.querySelector('[data-guide]')?1:0,e.getAttribute('aria-label')||e.textContent.trim()]));
    if(gd.length){if(gd.map(g=>g[0]).join()!=='umi,babi')fail(A+': rehber adımı Umi + Babi değil: '+gd.map(g=>g[0]));if(gd.some(g=>!g[2]))fail(A+': rehberde erişilebilir ad yok')}
    const ms=gd.length?[]:await p.$$eval('#wzBody .wz-friends [data-m]',x=>x.map(e=>[e.dataset.m,getComputedStyle(e).backgroundColor,e.getAttribute('aria-label')]));
    if(!gd.length){if(ms.length!==4)fail(A+': oyun arkadaşı sayısı '+ms.length);if(!(ms.some(m=>/k\d$/.test(m[0]))&&ms.some(m=>/e\d$/.test(m[0]))))fail(A+': arkadaşlar cinsiyete göre süzülüyor: '+ms.map(m=>m[0]));
    if(new Set(ms.map(m=>m[1])).size<4)fail(A+': kartlar renkli değil');if(ms.some(m=>!m[2]))fail(A+': kartta erişilebilir ad yok')}
    await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await p.waitForTimeout(500);
    if(await p.evaluate(()=>'g' in __t.prof()))fail(A+': profile cinsiyet yazıldı');return p};
  // 3 yaş
  {const p=await start('3');
    await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(500);
    if(await p.$('#jrMore'))fail('haritada "Umi diyor ki" satırı duruyor');if(await p.$('.jr-sub #jrDolap'))fail('dolap hâlâ ayrı satırda');
    const hg=await p.evaluate(()=>{const h=document.querySelector('#wMap #jrDolap'),bo=document.getElementById('wmBobo');if(!h)return null;const a=h.getBoundingClientRect(),c=bo.getBoundingClientRect();return {w:a.width,d:Math.hypot(a.x-c.x,a.y-c.y)}});
    if(!hg)fail('haritada askı rozeti yok');else{if(hg.w<44)fail('askı rozeti küçük: '+hg.w);if(hg.d>70)fail('askı Umi\'nin yanında değil: '+hg.d)}
    await p.click('#wmBobo',{force:true});await p.waitForTimeout(300);if(await p.isVisible('#jrDlg'))fail('Umi\'ye dokununca dolap açıldı (gıdıklama olmalı)');
    await p.click('#wMap #jrDolap');await p.waitForTimeout(300);if(!/Dolab/.test(await p.textContent('#jrBox')))fail('askıya dokununca dolap açılmadı');
    await p.evaluate(()=>{const d=document.getElementById('jrDlg');d.classList.remove('on');d.hidden=true});
    // boyama
    await p.evaluate(()=>__t.openPic('apple'));await p.waitForTimeout(400);
    const pal=await p.$$eval('#pal button',x=>x.map(e=>[e.getAttribute('aria-label'),e.getBoundingClientRect().width]));if(pal.length!==10)fail('3 yaş renk sayısı: '+pal.length);if(pal.some(x=>x[1]<52))fail('renkler küçük: '+pal.map(x=>x[1]|0));
    if(await p.$('#mcAdd'))fail('3 yaşta kendi rengini yap var');if(await p.$('#printPic'))fail('çocuk ekranında yazdır düğmesi var');
    for(const id of ['#pUndo','#pErase'])if(!await p.isVisible(id))fail('araç yok: '+id);
    for(const id of ['#pStamp','#pTex','#clear'])if(await p.isVisible(id))fail('3 yaşta telefonda görünmemeli: '+id);
    const th=await p.$eval('#pUndo',e=>e.getBoundingClientRect().height);if(th<60)fail('3 yaş araçları küçük: '+th);
    const dock=await p.evaluate(()=>{const d=document.getElementById('pDock');return [getComputedStyle(d).position,d.getBoundingClientRect().bottom<=innerHeight+1]});if(dock[0]!=='sticky'||!dock[1])fail('palet ekranın altında sabit değil: '+dock);
    // parmağı gezdirince geçtiği bölgeler boyanır
    const pts=await p.evaluate(()=>{const out=[];for(const r of document.querySelectorAll('#page .r')){const b=r.getBoundingClientRect();for(let i=1;i<6&&out.length<9;i++){const x=b.x+b.width*i/6,y=b.y+b.height/2,e=document.elementFromPoint(x,y);if(e===r){out.push({k:r.dataset.k,x,y});break}}}return out});
    const two=pts.filter((v,i,a)=>a.findIndex(w=>w.k===v.k)===i).slice(0,2);
    if(two.length<2)fail('test için iki bölge bulunamadı');else{
      await p.click('#pal button:nth-child(4)');await p.mouse.move(two[0].x,two[0].y);await p.mouse.down();await p.mouse.move(two[1].x,two[1].y,{steps:12});await p.mouse.up();await p.waitForTimeout(150);
      const f=await p.evaluate(()=>__t.P.fills[__t.pic.id]);if(!f[two[0].k]||!f[two[1].k])fail('sürükleyince iki bölge boyanmadı: '+JSON.stringify(f));
      // geri al
      await p.click('#pUndo');const f2=await p.evaluate(()=>__t.P.fills[__t.pic.id]);if(Object.keys(f2).length!==1)fail('geri al son bölgeyi geri almadı: '+JSON.stringify(f2));
      // silgi
      await p.click('#pErase');if(await p.getAttribute('#pErase','aria-pressed')!=='true')fail('silgi seçili görünmüyor');await p.mouse.click(two[0].x,two[0].y);
      if(Object.keys(await p.evaluate(()=>__t.P.fills[__t.pic.id])).length)fail('silgi bölgeyi silmedi');
      await p.click('#pal button:nth-child(1)');if(await p.getAttribute('#pErase','aria-pressed')!=='false')fail('renk seçince silgi kapanmadı');
      // çizginin hemen yanına dokunmak da boyar
      const edge=await p.evaluate(k=>{const r=document.querySelector(`#page .r[data-k="${k}"]`),b=r.getBoundingClientRect();for(let dx=1;dx<14;dx++){const x=b.right+dx,y=b.y+b.height/2,e=document.elementFromPoint(x,y);if(!e||!e.closest('.r'))return {x,y}}return null},two[0].k);
      if(edge){await p.mouse.click(edge.x,edge.y);const f3=await p.evaluate(()=>__t.P.fills[__t.pic.id]);if(!Object.keys(f3).length)fail('çizginin yanına dokununca boyamadı')}
      // Baştan (tablette; telefonda yer yok): tek dokunuş silmez, basılı tutunca siler, Geri al geri getirir
      await p.setViewportSize({width:1024,height:768});await p.waitForTimeout(300);if(!await p.isVisible('#clear'))fail('tablette Baştan yok');
      await p.evaluate(k=>{__t.P.fills[__t.pic.id]=Object.assign({},__t.P.fills[__t.pic.id],{[k[0]]:'#e53935',[k[1]]:'#1e88e5'})},[two[0].k,two[1].k]);const n0=Object.keys(await p.evaluate(()=>__t.P.fills[__t.pic.id])).length;if(n0<2)fail('Baştan testi için boya yok');
      await p.click('#clear');if(Object.keys(await p.evaluate(()=>__t.P.fills[__t.pic.id])).length!==n0)fail('3 yaşta tek dokunuş resmi sildi');
      const cb=await p.$eval('#clear',e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});await p.mouse.move(...cb);await p.mouse.down();await p.waitForTimeout(1000);await p.mouse.up();
      if(Object.keys(await p.evaluate(()=>__t.P.fills[__t.pic.id])).length)fail('basılı tutunca silmedi');
      await p.click('#pUndo');if(Object.keys(await p.evaluate(()=>__t.P.fills[__t.pic.id])).length!==n0)fail('silmeden sonra geri al resmi getirmedi')}
    // yazdırma ebeveyn alanında, son boyanan resim seçili
    await p.evaluate(()=>{__t.show('parent');__t.renderParent()});await p.waitForTimeout(300);
    if(!await p.$('#prBtn2'))fail('ebeveyn alanında boyanmış halini yazdır yok');if(await p.$eval('#prSel',e=>e.value)!=='apple')fail('son boyanan resim seçili gelmedi');
    // ayarlar: profil düzenlemede cinsiyet yok
    if(await p.$('#suGs'))fail('profil düzenlemede kız/erkek seçici duruyor');
    await p.close()}
  // 6 yaş: kendi rengi var, Baştan tek dokunuş, Geri al
  {const p=await start('6');await p.evaluate(()=>__t.openPic('apple'));await p.waitForTimeout(500);
    if(!await p.$('#mcAdd'))fail('6 yaşta kendi rengini yap yok');if(await p.$('#printPic'))fail('6 yaşta çocuk ekranında yazdır var');if(!await p.isVisible('#pUndo'))fail('6 yaşta geri al yok');
    await p.evaluate(()=>{__t.P.fills.apple={x:'#e53935'};__t.save()});await p.click('#clear');if(Object.keys(await p.evaluate(()=>__t.P.fills.apple)).length)fail('6 yaşta Baştan silmedi');
    await p.click('#pUndo');if(!(await p.evaluate(()=>__t.P.fills.apple)).x)fail('6 yaşta geri al çalışmadı');await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.log('HATA:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: sade harita, yaşa göre boyama araçları, sürükleyerek boyama, sabit palet ve cinsiyetsiz profil')})();
