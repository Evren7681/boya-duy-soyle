// Ses listesi kapsamı: yeni modüllerde (çizerek masallar, Adım Adım Çiz, Serüven Haritası, Aileyle Oyna, Sanat Duvarı)
// söylenen her cümle audio/ses-listesi.json'da olmalı. Ayrıca eski/olmayan arayüz parçalarına gönderme yapan metin kalmamalı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const fs=require('fs');const path=require('path');
const ROOT=path.join(__dirname,'..');
const LIST=new Set(JSON.parse(fs.readFileSync(path.join(ROOT,'audio','ses-listesi.json'),'utf8')));
(async()=>{const errs=[];const fail=m=>errs.push(m);
  // 1) metin taraması: kullanıcıya görünen yerde eski arayüz kalıntısı yok
  const txt=['index.html','app.js'].map(f=>fs.readFileSync(path.join(ROOT,f),'utf8')).join('\n');
  for(const re of [/yarının kutusu/i,/alt menü/i,/Boya sekmesi/i,/sade menü/i,/kutu seç/i,/Yolculuk ekranından/i])if(re.test(txt))fail('eski arayüz metni kaldı: '+re);
  const U=await srv.start();const b=await chromium.launch();
  const start=async AGE=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail('JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,openMtrace,applyAgeLook,save,get P(){return P}}}');r.fulfill({response:res,body:t})});
    await p.goto(U+'?harvest=1');await p.click('#wGuest');await p.click(`#wzBody [data-age="${AGE}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${AGE}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    return p};
  const spoken=new Set();const grabSpoken=async p=>(await p.evaluate(()=>[...window._spoken])).forEach(k=>spoken.add(k));
  const on=p=>p.evaluate(()=>document.querySelector('.scr.on').id);
  // 5 yaş: üç masal + Adım Adım Çiz + duvar
  {const p=await start('5');const draw=async sel=>{const bx=await p.locator(sel).boundingBox();await p.mouse.move(bx.x+bx.width*.25,bx.y+bx.height*.6);await p.mouse.down();for(let k=0;k<=12;k++)await p.mouse.move(bx.x+bx.width*(.25+k*.04),bx.y+bx.height*(.6-Math.sin(k/12*3.14)*.2));await p.mouse.up()};
    for(const [btn,j] of [['#toDstory',0],['#toDsSpace',1],['#toDsPicnic',0]]){
      await p.evaluate(()=>__t.show('tales',{tab:1}));await p.click(btn);await p.waitForTimeout(300);if(await on(p)!=='dstory'){fail(btn+' açılmadı');continue}
      for(let i=0;i<3;i++){await p.click(`[data-dc="${(i+j)%2}"]`);await draw('#dsC');await p.click('#dsDone');await p.waitForTimeout(1600);await p.click('#dsNext')}
      await p.waitForTimeout(800)}
    await p.evaluate(()=>__t.openMtrace('cat'));await p.waitForTimeout(300);
    for(let s=0;s<6&&await p.isVisible('#mzPath');s++){const segs=await p.evaluate(()=>{const el=document.getElementById('mzPath'),L=el.getTotalLength(),m=el.getScreenCTM(),n=Math.max(40,Math.round(L/2)),out=[[]];let last=null;
        for(let i=0;i<=n;i++){const q=el.getPointAtLength(L*i/n),x=m.a*q.x+m.c*q.y+m.e,y=m.b*q.x+m.d*q.y+m.f;if(last&&Math.hypot(x-last[0],y-last[1])>25)out.push([]);out[out.length-1].push([x,y]);last=[x,y]}return out});
      for(const g of segs){await p.mouse.move(...g[0]);await p.mouse.down();for(const q of g.slice(1))await p.mouse.move(...q);await p.mouse.up()}await p.waitForTimeout(900)}
    await p.waitForTimeout(2500);
    await p.evaluate(()=>__t.show('album',{tab:1}));await p.waitForTimeout(200);await p.click('#albTop [data-at="art"]');await p.waitForTimeout(300);
    const n=await p.$$eval('#myArt .awt',x=>x.length);if(n<4)fail('duvarda 4 eser beklenirdi: '+n);
    for(let i=0;i<n;i++){await p.locator('#myArt .awt').nth(i).click();await p.waitForTimeout(500);await p.click('#awX').catch(()=>{});await p.waitForTimeout(150)}
    await grabSpoken(p);await p.close()}
  // 3 yaş: harita bölgeleri (yazısız, sesli) + Aileyle Oyna
  {const p=await start('3');await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(300);
    for(const id of ['atelier','tales','values','games','album']){await p.click(`#wMap [data-wm="${id}"]`,{timeout:4000}).catch(e=>fail('harita bölgesi yok: '+id+' '+String(e.message).split('\n').slice(0,12).join(' | ')));await p.waitForTimeout(200)}
    await p.click('#jrFamily');await p.waitForTimeout(300);await grabSpoken(p);
    // yazısız ekran: 3–4 yaşta varsayılan açık, ebeveyn kapatınca yazılar görünür
    await p.keyboard.press('Escape');await p.evaluate(()=>{const d=document.getElementById('jrDlg');if(d&&d.open)d.close();__t.show('journey',{tab:1})});await p.waitForTimeout(200);
    if(!await p.evaluate(()=>document.documentElement.classList.contains('quiet')))fail('3 yaşta yazısız ekran varsayılan açık değil');
    if(await p.isVisible('#wMap .wm-p b'))fail('yazısız ekranda bölge adları görünüyor');
    await p.evaluate(()=>{__t.show('settings');});await p.waitForTimeout(300);
    const lbl=await p.textContent('#sNav').catch(()=>'');if(!/yazısız ekran/.test(lbl))fail('ayar metni güncel değil: '+lbl);
    await p.evaluate(()=>{__t.P.fullNav=1;__t.save();__t.applyAgeLook();__t.show('journey',{tab:1})});await p.waitForTimeout(200);
    if(await p.evaluate(()=>document.documentElement.classList.contains('quiet')))fail('ayar kapatılınca yazısız ekran sürüyor');
    if(!await p.isVisible('#wMap .wm-p b'))fail('ayar kapatılınca bölge adları görünmüyor');
    await p.close()}
  await b.close();await srv.stop();
  // uygulama gibi: tam kayıt yoksa cümle cümle birleştirilebiliyorsa yeterli
  const ok=k=>{if(LIST.has(k))return true;const i=k.indexOf('|'),l=k.slice(0,i),ps=k.slice(i+1).trim().split(/(?<=[!.?])\s+/);return ps.length>1&&ps.every(x=>LIST.has(l+'|'+x))};
  const miss=[...spoken].filter(k=>!ok(k));
  if(spoken.size<30)fail('çok az cümle toplandı: '+spoken.size);
  if(miss.length)fail(`ses listesinde olmayan ${miss.length} cümle (node tools/ses-listesi.mjs ile yenileyin):\n  `+miss.join('\n  '));
  if(errs.length){console.error('HATA:\n'+errs.join('\n'));process.exit(1)}
  console.log(`Tamam: ${spoken.size} söylenen cümlenin hepsi ses listesinde; eski arayüz metni yok.`)})();
