// Serüven planı: Umi'nin Serüven Haritası (tek dünya gezinmesi, 3–4 yaşta menüsüz), dokunma hissi ve sakin teknoloji,
// çizim kalitesi, masalın içine çizim ve "Ebeveyn çizer, çocuk tahmin eder".
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);
  const start=async(AGE,vp={width:390,height:844})=>{const ctx=await b.newContext({viewport:vp,serviceWorkers:'block'});const p=await ctx.newPage();p.on('pageerror',e=>fail(AGE+' JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,save,renderJourney,celebrate,maybeGift,boxesHtml,openHunt,openDraw,dwAlive,get dw(){return dw},get P(){return P}};}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${AGE}"]`);await p.fill('#wzName','Ela');await p.click('#wzNext');
    await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await p.waitForTimeout(500);return p};
  const on=p=>p.evaluate(()=>document.querySelector('.scr.on').id);
  // 1) Serüven haritası
  {const p=await start('5');
    {const ic=await p.$$eval('.jr-top button:not([hidden])',x=>x.filter(b=>b.offsetParent).map(b=>b.id));if(ic.join()!=='jrMe,jrAlb,jrFamily,jrPar')fail('üst barda yalnız Albümüm/Aileyle Oyna/Ebeveyn olmalı: '+ic)}
    if(!/\d/.test(await p.textContent('#jrAlb .jr-badge')))fail('yıldız rozeti Albümüm ikonunda yok');
    const rg=await p.$$eval('#wMap [data-wm]',x=>x.map(b=>b.dataset.wm));if(rg.join()!=='atelier,tales,values,games,album')fail('kasaba haritasında 5 durak yok: '+rg);
    if(!await p.isVisible('#wmBobo'))fail('haritada Umi yok');
    const top=await p.evaluate(()=>document.querySelector('#jrMap .jn.now').getBoundingClientRect().bottom);if(top>844-90)fail('telefonda ilk durak ekranın altında kalıyor: '+top);
    for(const [k,s] of [['values','values'],['games','games'],['tales','tales']]){await p.evaluate(()=>__t.show('journey',{tab:1}));await p.click(`#wMap [data-wm="${k}"]`);await p.waitForTimeout(900);if(await on(p)!==s)fail(`haritadan ${k} açılmadı`)}
    if(await p.evaluate(()=>__t.P.wmLast)!=='tales')fail('Umi son gidilen yeri hatırlamıyor');
    await p.close()}
  {const p=await start('3',{width:1180,height:820});
    if(await p.isVisible('#nav'))fail('3 yaşta alt menü görünüyor');
    if(await p.evaluate(()=>getComputedStyle(document.body).paddingLeft)!=='0px')fail('3 yaşta tablette boş sol boşluk var');
    await p.click('#wMap [data-wm="atelier"]');await p.waitForTimeout(300);if(await on(p)!=='journey')fail('3 yaşta ilk dokunuş bölgeyi hemen açtı (önce adını söylemeli)');
    if(!await p.$('#wMap [data-wm="atelier"].armed'))fail('3 yaşta ilk dokunuş bölgeyi işaretlemedi');
    await p.click('#wMap [data-wm="atelier"]');await p.waitForTimeout(900);if(await on(p)!=='atelier')fail('3 yaşta ikinci dokunuşta Boya Atölyesi açılmadı');
    await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(200);
    const vis=await p.evaluate(()=>['#jrName','.wm-p b','#jrEn','#jrTr'].filter(q=>{const e=document.querySelector(q);return e&&e.offsetParent&&e.textContent.trim()}));if(vis.length)fail('3 yaşta okunacak yazı görünüyor: '+vis);
    if(!await p.isVisible('#jrChHear'))fail('3 yaşta bölümü dinle (🔊) yok');
    await p.close()}
  // 2) Dokunsal keyif + sakin teknoloji + ücret kancası
  {const p=await start('5');
    const ti=await p.evaluate(()=>({pics:PICS.every(x=>x.tier==='free'||x.tier==='premium'),tales:TALES.every(x=>x.tier),units:UNITS.every(x=>x.tier),prem:PICS.some(x=>x.tier==='premium'),locked:[...PICS,...TALES].some(isLocked)}));
    if(!ti.pics||!ti.tales||!ti.units||!ti.prem)fail('içerikler tier etiketi taşımıyor: '+JSON.stringify(ti));if(ti.locked)fail('ücret kancası kapalıyken içerik kilitlendi');
    const g=await p.evaluate(()=>{__t.P.gift=-1;__t.P.finN=0;const r=[__t.maybeGift(),__t.maybeGift(),__t.maybeGift()];return r});
    if(g.join()!=='false,false,true')fail('hediye her 3 resimde bir değil (şans var): '+g);
    if(!await p.isVisible('#spOk'))fail('hediye kutu açtırıyor (Tamam hemen görünmüyor)');if(await p.$('#spGift rect[x="14"]'))fail('hediye hâlâ kutu çiziyor');await p.click('#spOk');
    if(!/bx-open/.test(await p.evaluate(()=>__t.boxesHtml())))fail('yarının konusu kapalı kutularla seçiliyor');
    {const src=await p.evaluate(async()=>(await (await fetch('app.js')).text())+(await (await fetch('index.html')).text()));const bad=src.match(/kutu(su|yu)? seç|Sürprizi aç|surprise box|Kutuya dokun|id="gift"/gi);if(bad)fail('kutu/şans mekaniği kalmış: '+bad.join(', '))}
    await p.evaluate(()=>__t.celebrate(()=>{}));await p.waitForTimeout(300);if(await p.$('#cOpts button'))fail('kutlama kutu seçtiriyor');if(!await p.$('#cStage .act'))fail('kutlama doğrudan oynamadı');
    await p.click('#cele',{position:{x:30,y:30}}).catch(()=>{});await p.waitForTimeout(1000);await p.click('#cele',{position:{x:30,y:30}}).catch(()=>{});await p.waitForTimeout(300);if(await p.isVisible('#cele.on'))fail('kutlama dokununca kapanmıyor');
    {const t=await p.evaluate(()=>{__t.P.gift=-1;__t.P.finN=2;__t.maybeGift();return document.getElementById('spTxt').textContent});if(!/Umi: Harika boyadın! Çıkartmaların için bunu getirdim/.test(t))fail('Umi hediyeyi doğrudan getirmiyor: '+t);await p.click('#spOk')}
    await p.evaluate(()=>__t.openHunt());await p.waitForTimeout(1500);await p.waitForTimeout(2200);
    if(await p.evaluate(()=>!!document.getElementById('hnRing')||/⏳/.test(document.getElementById('hunt').textContent)||!/Bulunca dokun/.test(document.getElementById('hunt').textContent)))fail('ev avında süre/kum saati izi var ya da "Bulunca dokun" yok');
    await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(300);
    await p.dispatchEvent('#jrFamily','pointerup');if(!await p.evaluate(()=>document.getElementById('jrFamily').classList.contains('pp')))fail('düğmede yaylanma yok');
    await p.click('#wmBobo');await p.waitForTimeout(80);if(!await p.evaluate(()=>document.getElementById('wmBobo').className.match(/\bb-\w+/)))fail('Umi dokununca tepki vermiyor');
    await p.close()}
  // 3) Çizim kalitesi: dokulu fırçalar, sihirli iz, canlanan çizim
  {const p=await start('5');const px=()=>p.evaluate(()=>{const c=document.getElementById('dwC'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0,a=0;for(let i=3;i<d.length;i+=4)if(d[i]){n++;if(d[i]<250)a++}return [n,a]});
    await p.evaluate(()=>__t.openDraw('free'));await p.waitForTimeout(300);
    if(await p.$$eval('#dwBr [data-br]',x=>x.length)!==4)fail('4 fırça yok');
    for(const br of ['pen','crayon','water','glitter']){await p.click('#dwClear');await p.click(`#dwBr [data-br="${br}"]`);const bx=await p.locator('#dwC').boundingBox();
      await p.mouse.move(bx.x+30,bx.y+bx.height/2);await p.mouse.down();for(let k=0;k<=20;k++)await p.mouse.move(bx.x+30+k*12,bx.y+bx.height/2+Math.sin(k/3)*20);await p.mouse.up();
      const [n,a]=await px();if(n<500)fail(br+' fırçası çizmiyor');if(br==='water'&&a/n<.6)fail('sulu boya saydam/yumuşak değil');if(br==='pen'&&a/n>.5)fail('kalem fazla saydam')}
    await p.evaluate(()=>__t.openDraw('steps'));await p.waitForTimeout(300);await p.click('#stNext');await p.waitForTimeout(200);
    const gp=await p.evaluate(()=>{const el=document.querySelector('#dwGuide g[stroke="#ff5a4e"] *');const L=el.getTotalLength(),m=el.getScreenCTM();return Array.from({length:24},(_,i)=>{const q=el.getPointAtLength(L*i/23);return [m.a*q.x+m.c*q.y+m.e,m.b*q.x+m.d*q.y+m.f]})});
    await p.mouse.move(gp[0][0]+10,gp[0][1]+10);await p.mouse.down();for(let k=0;k<gp.length;k++)await p.mouse.move(gp[k][0]+(k%2?10:-10),gp[k][1]+(k%2?-10:10));await p.mouse.up();
    const on=await p.evaluate(gp=>{const c=document.getElementById('dwC'),r=c.getBoundingClientRect(),k=c.width/r.width,x=c.getContext('2d');let hit=0;for(const q of gp){const d=x.getImageData((q[0]-r.left)*k-2,(q[1]-r.top)*k-2,4,4).data;if([3,7,11,15].some(i=>d[i]>0))hit++}return hit/gp.length},gp);
    if(on<.7)fail('sihirli iz çizgiyi rehbere çekmiyor: '+on);
    await p.evaluate(()=>__t.dwAlive({id:'car'}));if(!await p.evaluate(()=>document.getElementById('dwWrap').classList.contains('go')))fail('çizim canlanmıyor');
    await p.close()}
  // 4) Masalın içine çiz + Çiz, tahmin et
  {const p=await start('5');const draw=async sel=>{const bx=await p.locator(sel).boundingBox();await p.mouse.move(bx.x+bx.width*.25,bx.y+bx.height*.6);await p.mouse.down();for(let k=0;k<=12;k++)await p.mouse.move(bx.x+bx.width*(.25+k*.04),bx.y+bx.height*(.6-Math.sin(k/12*3.14)*.2));await p.mouse.up()};
    const gl=()=>p.evaluate(()=>JSON.parse(localStorage['bds_g_'+JSON.parse(localStorage.bds_pid)]||'[]').length);
    await p.evaluate(()=>__t.show('album',{tab:1}));await p.waitForTimeout(200);await p.click('#albTop [data-at="art"]');await p.waitForTimeout(200);if(!await p.isVisible('#myArt .aw-empty'))fail('boş galeri duvarında yönlendirme yok');
    for(const [btn,ttl] of [['#toDstory','Umi ve Nehir'],['#toDsSpace','Uzay'],['#toDsPicnic','Pikni']]){
      await p.evaluate(()=>__t.show('tales',{tab:1}));await p.click(btn);await p.waitForTimeout(300);if(await on(p)!=='dstory')fail(ttl+' açılmadı');
      if(!(await p.textContent('#dstory h2')).includes(ttl))fail(ttl+' başlığı yok');const g0=await gl();
      for(let i=0;i<3;i++){await p.click('[data-dc="1"]');if(!await p.isVisible('#dsHint'))fail('çizim ipucu görünmüyor');if(!await p.isDisabled('#dsDone'))fail('çizmeden Bitti açık');await draw('#dsC');await p.click('#dsDone');await p.waitForTimeout(2000);
        if(!await p.evaluate(()=>document.getElementById('dsScene').className.includes('act-')))fail(ttl+': çizim sahnede kullanılmadı');await p.click('#dsNext')}
      if(await p.$$eval('.ds-strip img',x=>x.length)!==3)fail(ttl+': masal sonunda 3 çizim yok');await p.waitForTimeout(1200);
      if(await gl()!==g0+1)fail(ttl+': masal kendiliğinden albüme asılmadı')}
    await p.click('#dsAlb');await p.waitForTimeout(500);if(await on(p)!=='album')fail('Çizimlerime bak albümü açmadı');
    if(await p.$$eval('#myArt .awt',x=>x.length)!==3)fail('galeri duvarında 3 masal yok');
    await p.waitForTimeout(300);if(!(await p.evaluate(()=>[...document.querySelectorAll('#myArt .awt img')].every(i=>i.src.startsWith('data:')))))fail('galeri resimleri yüklenmedi');
    await p.click('#myArt .awt');await p.waitForTimeout(800);if(!await p.isVisible('#awDs'))fail('masal galeride yeniden oynamıyor');
    if(!(await p.evaluate(()=>document.getElementById('awDs').className.includes('act-')&&!!document.querySelector('#awDs .ds-drw'))))fail('yeniden oynatmada çizim/canlanma yok');
    await p.click('#awX');
    if(!(await p.evaluate(()=>['boat','star','cake'].every(w=>__t.P.learned.includes(w)))))fail('masaldaki kelimeler öğrenilenlere eklenmedi');
    await p.evaluate(()=>__t.show('journey',{tab:1}));await p.click('#jrFamily');await p.waitForTimeout(200);
    if(await p.$$eval('#jrBox [data-fg]',x=>x.length)<4)fail('Aileyle Oyna penceresinde oyunlar yok');
    if(await p.isVisible('#toGuess'))fail('ana ekranda aile metin kartları hâlâ görünüyor');
    await p.click('#jrBox [data-fg="guess"]');await p.waitForTimeout(200);if(await on(p)!=='guess')fail('Çiz, tahmin et açılmadı');
    for(let r=0;r<6;r++){await p.click('#gsPeek');await p.click('#gsGo');await draw('#gsC');await p.click('#gsShow');
      if(r<3){const id=await p.evaluate(()=>{const b=[...document.querySelectorAll('[data-gw]')];return b.length});if(id!==3)fail('çocuğa 3 resim seçeneği yok');await p.evaluate(()=>{for(const b of document.querySelectorAll('[data-gw]')){b.click();if(document.querySelector('.gs-rev'))break}})}
      else await p.click('#gsGot');
      await p.click('#gsNx')}
    if(!/6 bildiniz|\/ 6/.test(await p.textContent('#gsBody')))fail('çiz-tahmin sonuç ekranı yok');
    await p.close()}
  await b.close();srv.stop&&srv.stop();
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: serüven haritası (4 bölge, Albümüm + Aileyle Oyna köşesi, alt menüsüz gezinme, Umi, 3–4 yaşta menüsüz gezinme), dokunsal keyif, şanssız hediye, açık konu seçimi, geri sayımsız ev avı, ücret etiketleri, dokulu fırçalar, sihirli iz, canlanan çizim, masalın içine çizim ve Çiz-tahmin et çalışıyor.')})();
