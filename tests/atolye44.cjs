// Sprint 44: Harita H1 (3D kasaba eski çizim haritanın üstünde, etiketler çakışmaz, yatayda yan yana), 3D menü ikonları (resim gelmezse emoji),
// fırın odasında karaktersiz zemin, Umi'nin mesleği (Günün Macerası), Kim söyledi? 2. seviye, sprint4 hız listesinde.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const R=path.join(__dirname,'..');
  try{
  if(!/const HIZ=\[[^\]]*'sprint4'/.test(fs.readFileSync(path.join(R,'tools/test-paralel.mjs'),'utf8')))fail('sprint4 hız listesinde değil');
  const U=await srv.start();const b=await chromium.launch();
  const cak=p=>E(p,()=>{const L=[...document.querySelectorAll('#k3d .k3d-l')].map(e=>({t:e.textContent,r:e.getBoundingClientRect()}));const o=[];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i].r,c=L[j].r;if(a.left<c.right&&c.left<a.right&&a.top<c.bottom&&c.top<a.bottom)o.push(L[i].t+'×'+L[j].t)}return o});
  // 1 Harita H1 (dik, 390 ve 360)
  for(const vp of [{width:390,height:844},{width:360,height:740}]){const p=await open({b,U,errs,age:6,noHide:true,vp});await E(p,async()=>{await BDS_GEC.ready;await BDS_3D.yukle();__t.show('journey')});
    await p.waitForSelector('#k3d .k3d-l',{timeout:10000}).catch(()=>fail('kasaba etiketleri yok'));
    const s=await E(p,()=>{const k=document.getElementById('k3d'),m=document.getElementById('wMap');return {once:!!(k&&m&&(k.compareDocumentPosition(m)&Node.DOCUMENT_POSITION_FOLLOWING)),ust:!!document.querySelector('#k3d .k3d-b.ust[data-k3d="garaj-tilki"]'),terzi:(document.querySelector('#k3d [data-k3d="terzi-tavsan"] .k3d-l')||{}).textContent,al:(document.querySelector('#k3d [data-k3d="terzi-tavsan"]')||{getAttribute:()=>''}).getAttribute('aria-label')}});
    if(!s.once)fail(vp.width+'px: 3D kasaba eski haritanın üstünde değil');if(!s.ust)fail('Garaj etiketi üstte değil');if(s.terzi!=='Terzi')fail('Terzi etiketi kısa değil: '+s.terzi);if(s.al!=='Terzi Atölyesi')fail('Terzi düğmesinin tam adı kayboldu: '+s.al);
    const o=await cak(p);if(o.length)fail(vp.width+'px etiket çakışması: '+o.join(','));
    // 2 menü ikonları (5–7 alt çubuk) + Ana ekran düğmesi
    await E(p,()=>__t.show('hub'));await W(p,1500);
    const n=await E(p,()=>({ok:document.querySelectorAll('#navBar .qic.f3ok img.ik3').length,e:[...document.querySelectorAll('#navBar .qic.f3ok .q-e')].filter(x=>getComputedStyle(x).display!=='none').length}));
    if(n.ok!==4)fail('alt çubukta 4 3D ikon yok: '+n.ok);if(n.e)fail('3D ikon yüklenince emoji de görünüyor');
    await E(p,()=>__t.show('tales'));await W(p,800);if(!(await E(p,()=>!!document.querySelector('.scr.on .mapb .f3ok img.ik3'))))fail('Ana ekran düğmesinde 3D ev ikonu yok');
    await p.close()}
  // yatay telefon: kasaba solda, tur sağda
  {const p=await open({b,U,errs,age:6,noHide:true,vp:{width:800,height:360}});await E(p,async()=>{await BDS_GEC.ready;await BDS_3D.yukle();__t.show('journey')});await p.waitForSelector('#k3dTur',{timeout:10000}).catch(()=>fail('yatayda tur düğmesi yok'));
    const r=await E(p,()=>{const k=document.querySelector('#k3d>.k3d').getBoundingClientRect(),t=document.getElementById('k3dTur').getBoundingClientRect();return {yan:t.left>=k.right-1&&t.top<k.bottom,h:k.height,vh:innerHeight}});
    if(!r.yan)fail('yatayda kasaba solda, tur sağda değil');if(r.h>r.vh)fail('yatayda kasaba ekrana sığmıyor: '+Math.round(r.h));
    const o=await cak(p);if(o.length)fail('yatay etiket çakışması: '+o.join(','));await p.close()}
  // 2b resim gelmezse emoji kalır
  {const p=await open({b,U,errs,age:6,noHide:true});await p.route('**/kareler/ikon-*.webp?yok=1',r=>r.fulfill({status:404,body:''}));await E(p,async()=>{await BDS_GEC.ready;__t.show('hub')});await W(p,800);
    await E(p,()=>document.querySelectorAll('#navBar img.ik3').forEach(i=>{i.parentNode.classList.remove('f3ok');i.src=i.getAttribute('src')+'?yok=1'}));/* resim gelmiyor: 404 */await W(p,1200);
    const n=await E(p,()=>({img:document.querySelectorAll('#navBar img.ik3').length,e:[...document.querySelectorAll('#navBar .q-e')].filter(x=>getComputedStyle(x).display!=='none').length}));
    if(n.img||n.e!==4)fail('resim gelmeyince emoji kalmadı: '+JSON.stringify(n));await p.close()}
  // 3 fırın zemini
  {const p=await open({b,U,errs,age:6,noHide:true});await E(p,async()=>{await BDS_GEC.ready;await BDS_3D.yukle();__t.show('at7')});await W(p,500);
    await E(p,()=>{const x=document.querySelector('[data-a7="firin"]');if(x)x.click();else if(window.BDS_AT7&&BDS_AT7.load)BDS_AT7.load('firin')});await W(p,1500);
    const bg=await E(p,()=>document.getElementById('at7').style.getPropertyValue('--bg3d'));if(!/zeminler\/firin\.webp/.test(bg))fail('fırın odasında karaktersiz zemin yok: '+bg);
    if(!(await p.$('#at7 .s3d[data-k="at7:firin"]')))fail('fırın sahne bandı kayboldu');await p.close()}
  // A Umi'nin mesleği
  {const p=await open({b,U,errs,age:6,noHide:true});await E(p,async()=>{await BDS_GEC.ready});
    const veg=await E(p,()=>(PICS.find(x=>x.th==='veg')||{}).id);
    const m=async(x)=>{await E(p,x=>{__t.P.gmx={d:__t.dk(),x};__t.P.fsOn=0;__t.save();__t.show('hub')},x);await W(p,1200);return E(p,()=>{const i=document.querySelector('#hubDaily .nx-3'),t=document.querySelector('#hubDaily .nx-m');return {src:i&&i.getAttribute('src'),t:t&&t.textContent,ok:!!document.querySelector('#hubDaily .hub-day-bg.f3ok')}})};
    let r=await m({r:'coloring',act:'pic:'+veg,pic:veg,s:['Let us paint','Boyayalım']});if(!/umi-bahcivan\.webp$/.test(r.src||'')||r.t!=='gardener')fail('sebze resminde Umi bahçıvan değil: '+JSON.stringify(r));if(!r.ok)fail('meslek resmi yüklenmedi');
    r=await m({r:'coloring',act:'go:coloring',s:['Let us paint','Boyayalım']});if(!/umi-ressam\.webp$/.test(r.src||'')||r.t!=='painter')fail('konusuz boyamada Umi ressam değil: '+JSON.stringify(r));
    r=await m({r:'stories',act:'go:stories',s:['A story','Masal']});if(r.t)fail('masal gününde meslek etiketi çıktı');if(!/kutuphane-baykus/.test(r.src||''))fail('masal gününün resmi değişti: '+r.src);
    await p.close()}
  // B Kim söyledi? 2. seviye
  for(const AGE of [6,3]){const p=await open({b,U,errs,age:AGE,noHide:true});await E(p,async()=>{await BDS_GEC.ready;await BDS_3D.yukle();const K=BDS_AT40.KELIME;__t.P.at40={dost:{}};for(const id of ['firinci-ayi','garajci-tilki','umi'])__t.P.at40.dost[id]=K[id].map(w=>w[0]);__t.P.albTop='st';__t.save();__t.show('album')});
    await p.waitForSelector('#hzKimB',{timeout:8000}).catch(()=>fail(AGE+' yaş: Kim söyledi? yok'));if(!(await p.$('#hzKimB'))){await p.close();continue}
    const oyna=async()=>{for(let i=0;i<3;i++){const d=await E(p,()=>BDS_AT43.oyun()&&BDS_AT43.oyun().d);if(!d)break;await p.click(`#hzKimO [data-kim="${d}"]`);await W(p,1800)}};
    await p.click('#hzKimB');await W(p,300);await oyna();
    if(AGE===3){if(await p.$('#hzKim2'))fail('3 yaşta 2. seviye çıktı');await p.close();continue}
    await p.waitForSelector('#hzKim2',{timeout:4000}).catch(()=>fail('1. seviyeden sonra 2. seviye düğmesi yok'));
    if(await p.$('#hzKim2')){if(await E(p,()=>Math.min(document.getElementById('hzKim2').getBoundingClientRect().height,document.getElementById('hzKim2').getBoundingClientRect().width))<96)fail('2. seviye düğmesi küçük');
      await open.clr(p);await p.click('#hzKim2');await W(p,300);const o=await E(p,()=>{const O=BDS_AT43.oyun();return O&&{lv:O.lv,w:O.w[0],w2:O.w2&&O.w2[0],d:O.d}});
      if(!o||o.lv!==2||!o.w2||o.w===o.w2)fail('2. seviyede iki farklı kelime yok: '+JSON.stringify(o));
      else{const K=await E(p,d=>BDS_AT40.KELIME[d].map(w=>w[0]),o.d);if(!K.includes(o.w)||!K.includes(o.w2))fail('iki kelime aynı dostun değil');
        const sd=await open.said(p);if(!sd.includes(o.w)||!sd.includes(o.w2))fail('iki kelime söylenmedi: '+sd.slice(0,120));
        const y=await E(p,d=>[...document.querySelectorAll('#hzKimO [data-kim]')].map(x=>x.dataset.kim).find(x=>x!==d),o.d);await p.click(`#hzKimO [data-kim="${y}"]`);await W(p,200);
        if(!(await p.$(`#hzKimO [data-kim="${o.d}"].ipucu`)))fail('2. seviyede yanlışta doğru dost parlamadı');
        await oyna();if(!/Super!/.test(await p.textContent('#hzKimO')))fail('2. seviye bitmedi');if(await E(p,()=>(__t.P.at43||{}).kim)!==2)fail('2. seviye kaydedilmedi')}}
    await p.close()}
  await b.close();srv.stop()}catch(e){console.error(e);fail('istisna: '+e.message.split('\n')[0])}
  if(errs.length){console.log('HATA atolye44:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye44: tamam');process.exit(0)})();
