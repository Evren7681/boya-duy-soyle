// Umi'nin Boya Dersi (boya-malzeme.js): boyama ekranında sulu boya / pastel / kara kalem / keçeli. Dokununca bölge malzemeyle boyanır,
// sürükleyince elle boyar, çizgi dışına taşmaz; Umi göstersin çocuğun resmini geri getirir; geri al; katman saklanır ve geri gelir;
// kova kipinde katman resmin üstünde görünür; Bitti ile Sanat Duvarı'na katmanla birlikte asılır; 3 denemede "öğrendin".
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const U=await srv.start();const b=await chromium.launch();
  for(const age of [6,5]){const tag=age+' yaş: ';
  const p=await open({b,U,errs,age,noHide:true});await E(p,async()=>{await BDS_GEC.ready});
  await E(p,()=>openPic('cat'));await p.waitForTimeout(500);
  if(!(await p.isVisible('#pMed')))fail(tag+'Malzeme düğmesi yok');if(await p.isVisible('#mdBar'))fail(tag+'tepsi kendiliğinden açık olmamalı');await p.click('#pMed');await p.waitForTimeout(200);if(!(await p.isVisible('#mdBar')))fail(tag+'malzeme tepsisi açılmadı');await p.click('#mdBar [data-md="water"]');await p.waitForTimeout(300);if(!(await p.isVisible('#pMed')))fail(tag+'malzeme seçince Fırça düğmesi kayboldu');await p.click('#pMed');await p.waitForTimeout(200);
  await p.click('#mdBar [data-md="water"]');await p.waitForTimeout(300);
  if(!(await p.isVisible('#mdLes')))fail(tag+'ders şeridi yok');if(!(await p.$('#page .bm-page canvas')))fail(tag+'malzeme tuvali yok');
  const ink=()=>E(p,()=>{const c=document.querySelector('#page canvas.bm-cv');const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)n+=d[i];return Math.round(n/255)});
  const box=await (await p.$('#page canvas.bm-cv')).boundingBox();
  // dokun: bölge boyansın (kedi resminin ortası)
  const spot=await E(p,()=>{const M=BDS_MED.state;for(let y=120;y<200;y+=6)for(let x=120;x<200;x+=6){M.ctx.setTransform(M.s,0,0,M.s,0,0);const ok=M.regs.some(r=>M.ctx.isPointInPath(r.p,x*M.s,y*M.s));M.ctx.setTransform(1,0,0,1,0,0);if(ok)return [x,y]}return [150,150]});
  const X=box.x+spot[0]/300*box.width,Y=box.y+spot[1]/300*box.height;
  await p.mouse.click(X,Y);await p.waitForTimeout(1600);const n1=await ink();if(n1<500)fail(tag+'dokununca bölge boyanmadı ('+n1+')');
  // çizgi dışına taşmaz: köşede (resim dışı) mürekkep yok
  const out=await E(p,()=>{const M=BDS_MED.state,c=M.c,d=M.ctx.getImageData(0,0,c.width,c.height).data;let n=0,t=0;for(let y=0;y<c.height;y+=3)for(let x=0;x<c.width;x+=3){const i=(y*c.width+x)*4+3;if(d[i]>10){t++;M.ctx.setTransform(1,0,0,1,0,0);const X=x/M.s,Y=y/M.s;M.ctx.setTransform(M.s,0,0,M.s,0,0);const inR=M.regs.some(r=>M.ctx.isPointInPath(r.p,x,y));M.ctx.setTransform(1,0,0,1,0,0);if(!inR)n++}}return [n,t]});
  if(out[0]>out[1]*.02)fail(tag+'boya bölge dışına taştı: '+out);
  // sürükle: pastel
  await p.click('#pMed');await p.click('#mdBar [data-md="pastel"]');await p.waitForTimeout(300);const b2=await (await p.$('#page canvas.bm-cv')).boundingBox();
  await p.waitForTimeout(600);const n2a=await ink();
  await p.mouse.move(X,Y);await p.mouse.down();for(let i=0;i<12;i++)await p.mouse.move(X+i*3,Y+(i%2)*3);await p.mouse.up();await p.waitForTimeout(200);
  const n2=await ink();if(!(n2>n2a))fail(tag+'sürükleyince pastel çizmedi ('+n2a+' → '+n2+')');
  // geri al
  await p.click('#pUndo');await p.waitForTimeout(200);const n3=await ink();if(!(n3<n2))fail(tag+'geri al malzeme vuruşunu geri almadı');
  // Umi göstersin: sonra çocuğun resmi geri gelir
  await p.click('#pMed');await p.click('#mdShow');await p.waitForTimeout(900);const nd=await ink();if(!(nd>n3))fail(tag+'Umi göstersin boyamadı');
  await p.waitForFunction(()=>!document.getElementById('mdShow').disabled,null,{timeout:12000}).catch(()=>fail(tag+'gösteri bitmedi'));const n4=await ink();if(Math.abs(n4-n3)>n3*.02+50)fail(tag+'gösteriden sonra çocuğun resmi geri gelmedi ('+n3+' / '+n4+')');
  // öğrendin (3 deneme)
  await E(p,()=>BDS_MED.pick('graphite'));await p.waitForTimeout(400);for(let i=0;i<3;i++){await p.mouse.click(X,Y);await p.waitForTimeout(1200)}
  if(!(await E(p,()=>!!(__t.P.media.learned||{}).graphite)))fail(tag+'3 denemede öğrendin işareti yok');
  // kaydedildi + geri geldi
  await p.waitForTimeout(600);if(!(await E(p,()=>BDS_MED.has('cat'))))fail(tag+'katman kaydedilmedi');
  await E(p,()=>BDS_MED.pick('fill'));await p.waitForTimeout(900);if(!(await p.$('#page .bm-ov')))fail(tag+'kova kipinde malzeme katmanı görünmüyor');
  await E(p,()=>{__t.show('home')});await p.waitForTimeout(200);await E(p,()=>{BDS_MED.pick('water');openPic('cat')});await p.waitForTimeout(1200);if((await ink())<500)fail(tag+'katman yeniden açınca geri gelmedi');
  // Bitti → Sanat Duvarı
  await p.click('#cDone');await p.waitForTimeout(1500);if(!(await E(p,()=>document.getElementById('done').classList.contains('on')||!!document.querySelector('#cele.on'))))fail(tag+'yalnız malzemeyle boyanan resimde Bitti çalışmadı');
  await p.context().close()}
  // 3–4 yaş: araç sırası az düğmeli kalır (Fırça yok), kova/parmak boyası aynen
  {const p=await open({b,U,errs,age:3,noHide:true});await E(p,async()=>{await BDS_GEC.ready;openPic('cat')});await p.waitForTimeout(500);if(await p.$('#pMed'))fail('3 yaşta Fırça düğmesi olmamalı');if(await p.$('#page .bm-page'))fail('3 yaşta malzeme katmanı açılmamalı');await p.context().close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA boya-malzeme:\n - '+errs.join('\n - '));process.exit(1)}console.log('boya-malzeme: tamam')})().catch(e=>{console.error(e);process.exit(1)});
