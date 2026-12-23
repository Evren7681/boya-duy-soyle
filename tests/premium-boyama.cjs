// Sprint 2 premium boyama: iki parmakla yakınlaştırma (5+ yaş; 3–4 yaşta yok), yakınlaşınca da dokununca doğru bölge dolar, iki kez dokununca eski boyut;
// ikinci parmak ilk parmağın az önceki dolumunu geri alır; geri alma ≥ 20 adım; sihirli fırçalar (Studio dokuları) tepside ve bölgeye desen olarak;
// parmakla boyama Studio sayfasında (ölçekli grup) çalışır; Bitti yakınlaştırmayı sıfırlar ve resmi Sanat Duvarı'na asar.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const E=(p,f,a)=>p.evaluate(f,a);
  const ptr=(p,type,id,x,y)=>E(p,([type,id,x,y])=>document.getElementById('page').dispatchEvent(new PointerEvent(type,{pointerId:id,pointerType:'touch',isPrimary:id===1,clientX:x,clientY:y,bubbles:true,cancelable:true})),[type,id,x,y]);
  const ID='st2_vehicles_fire_truck_hard';
  for(const vp of [{width:390,height:844},{width:820,height:1180},{width:1180,height:820}]){const tag=vp.width+'x'+vp.height;
    const p=await open({b,U,errs,age:6,noHide:true,vp});await E(p,id=>{P.paintMode='tap';P.fills[id]={};openPic(id)},ID);
    await p.waitForFunction(()=>document.querySelectorAll('#page .r').length>10,null,{timeout:8000});
    const R=await E(p,()=>{const r=document.getElementById('page').getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}});const cx=R.x+R.w/2,cy=R.y+R.h/2;
    // iki parmak: ilk parmak dolum yapar, ikinci gelince geri alınır; parmaklar açılınca büyür
    await ptr(p,'pointerdown',1,cx-20,cy);await ptr(p,'pointerdown',2,cx+20,cy);
    for(let i=1;i<=6;i++){await ptr(p,'pointermove',1,cx-20-i*15,cy);await ptr(p,'pointermove',2,cx+20+i*15,cy)}
    await ptr(p,'pointerup',1,cx-110,cy);await ptr(p,'pointerup',2,cx+110,cy);
    const z=await E(p,id=>({s:PZ.s,cls:document.getElementById('page').classList.contains('pz'),fill:Object.keys(P.fills[id]||{}).length}),ID);
    if(!(z.s>1.5))fail(tag+': iki parmakla büyümedi (ölçek '+z.s+')');if(!z.cls)fail(tag+': yakınlaşma sınıfı yok');if(z.fill)fail(tag+': yakınlaştırma hareketi bölge boyadı ('+z.fill+')');
    // yakınken dokun: dokunulan noktadaki bölge dolar
    const k=await E(p,()=>{const r=[...document.querySelectorAll('#page .r')].map(e=>({e,b:e.getBoundingClientRect()})).filter(o=>o.b.width>30&&o.b.height>30&&o.b.x>0&&o.b.y>0&&o.b.right<innerWidth&&o.b.bottom<innerHeight).sort((a,b)=>a.b.width*a.b.height-b.b.width*b.b.height)[0];
      if(!r)return null;const x=r.b.x+r.b.width/2,y=r.b.y+r.b.height/2,h=document.elementFromPoint(x,y);const t=h&&h.closest('.r');return t?{k:t.dataset.k,x,y}:null});
    if(!k)fail(tag+': yakınken dokunulacak bölge bulunamadı');else{await p.mouse.click(k.x,k.y);await p.waitForTimeout(150);const f=await E(p,([id,kk])=>!!(P.fills[id]||{})[kk],[ID,k.k]);if(!f)fail(tag+': yakınken dokunulan bölge dolmadı ('+k.k+')')}
    // iki kez dokun → eski boyut
    await ptr(p,'pointerdown',3,R.x+8,R.y+8);await ptr(p,'pointerup',3,R.x+8,R.y+8);await ptr(p,'pointerdown',4,R.x+8,R.y+8);await ptr(p,'pointerup',4,R.x+8,R.y+8);
    if(await E(p,()=>PZ.s)!==1)fail(tag+': iki kez dokununca eski boyuta dönmedi');
    await p.close()}
  // 3–4 yaş: yakınlaştırma kapalı (kolay sayfa)
  {const p=await open({b,U,errs,age:4,noHide:true});await E(p,()=>{P.paintMode='tap';openPic('st1_animals_cat_easy')});await p.waitForFunction(()=>document.querySelectorAll('#page .r').length>=4,null,{timeout:8000});
    const R=await E(p,()=>{const r=document.getElementById('page').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}});
    await ptr(p,'pointerdown',1,R.x-20,R.y);await ptr(p,'pointerdown',2,R.x+20,R.y);for(let i=1;i<=5;i++){await ptr(p,'pointermove',1,R.x-20-i*15,R.y);await ptr(p,'pointermove',2,R.x+20+i*15,R.y)}
    await ptr(p,'pointerup',1,R.x,R.y);await ptr(p,'pointerup',2,R.x,R.y);if(await E(p,()=>PZ.s)!==1)fail('4y: yakınlaştırma 3–4 yaşta açık olmamalı');await p.close()}
  // geri alma ≥ 20 adım, sihirli fırça, parmakla boyama, Bitti
  {const p=await open({b,U,errs,age:6,noHide:true});await E(p,id=>{P.paintMode='tap';P.fills[id]={};openPic(id)},ID);await p.waitForFunction(()=>document.querySelectorAll('#page .r').length>10,null,{timeout:8000});
    const u=await E(p,()=>{const rs=[...document.querySelectorAll('#page .r')].slice(0,20),cols=['#e53935','#1e88e5'];let n=0;
      for(let i=0;i<22;i++){cur={c:cols[i%2]};const r=rs[i%rs.length];const b=r.getBoundingClientRect();if(tapFill(r,{clientX:b.x+b.width/2,clientY:b.y+b.height/2}))n++}
      let back=0;for(let i=0;i<20;i++){const before=JSON.stringify(P.fills[pic.id]);document.getElementById('pUndo').click();if(JSON.stringify(P.fills[pic.id])!==before)back++}return {n,back}});
    if(u.back<20)fail('geri alma 20 adım değil: '+u.back+' / '+u.n);
    const t=await E(p,()=>{texTray(true,'p');const L=[...document.querySelectorAll('#pTexes button')].map(b=>b.dataset.tx);texPick('p','st_glitter');const r=document.querySelector('#page .r[data-k="r01"]');const b=r.getBoundingClientRect();
      cur={c:'#fdd835'};delete P.fills[pic.id].r01;tapFill(r,{clientX:b.x+b.width/2,clientY:b.y+b.height/2});return {L,f:r.getAttribute('fill')}});
    for(const x of ['st_glitter','st_rainbow','st_dots','sparkle'])if(!t.L.includes(x))fail('doku tepsisinde yok: '+x);
    if(!/^url\(#.*st_glitter/.test(t.f||''))fail('sihirli fırça bölgeye desen olarak gelmedi: '+t.f);
    await E(p,()=>{texPick('p',null);P.paintMode='finger';P.fills[pic.id]={};openPic(pic.id)});await p.waitForTimeout(600);
    const c=await E(p,()=>{const r=document.querySelector('#page canvas').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height*0.6}});
    await p.mouse.move(c.x-50,c.y);await p.mouse.down();for(let i=0;i<16;i++){await p.mouse.move(c.x-50+i*6,c.y);await p.waitForTimeout(16)}await p.mouse.up();
    const px=await E(p,()=>{const c=document.querySelector('#page canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>0)n++;return n});
    if(px<300)fail('parmakla boyama Studio sayfasında çalışmadı ('+px+' piksel)');
    await E(p,()=>{P.paintMode='tap';openPic(pic.id);PZ.s=2;pzApply();const f=P.fills[pic.id];document.querySelectorAll('#page .r').forEach(r=>f[r.dataset.k]='#43a047');save();finish()});
    if(await E(p,()=>PZ.s)!==1)fail('Bitti yakınlaştırmayı sıfırlamadı');
    await p.waitForFunction(id=>gnL().some(e=>e.cp&&e.w===id),ID,{timeout:8000}).catch(()=>fail('Studio sayfası Sanat Duvarına asılmadı'));
    await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('premium-boyama: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('premium-boyama: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
