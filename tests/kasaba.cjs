// Sprint 3 (yeni plan): Kasaba haritası ana ekran (Studio S3) + tek gezinme + hitap + ilk oturum + esnaf + kasaba çıkartmaları + ebeveyn 4 sekme.
//  · araç çıktıları güncel (studio-kasaba.js / -2.js); haritada 6 bina = 6 kapı, telefonda her bina ≥ 96 px, ekrana sığar, doğru ekrana gider
//  · 3–4 yaşta alt çubuk yok, 5–7 yaşta var; selam "kaşif" hitabıyla (abla/ağabey yok)
//  · ilk oturum: yeni profil → Boya Evi önerisi + Umi o durakta; ilk resim bitince "vitrinde" ve resim boya evinin vitrininde
//  · akşam kasaba fenerli ton, uyku evi önerilir; esnaf kartı Masallar'da, dokununca selam; ilk gidişte kasaba çıkartması, Albüm'de kasaba sırası
//  · ebeveyn paneli: Özet · Gelişim · Plan · Ayarlar (Okul kartı Plan'da; Ayarlar sekmesi ayarlar ekranını açar)
const {chromium}=require('playwright');const {execFileSync}=require('child_process');const path=require('path');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);
  try{execFileSync(process.execPath,[path.join(__dirname,'..','tools','studio-kasaba.mjs'),'--denetle'],{stdio:'pipe'})}catch(e){fail(String(e.stderr||e.message).trim())}
  const U=await srv.start();const b=await chromium.launch();
  for(const [age,vp] of [[4,{width:390,height:844}],[6,{width:820,height:1180}],[6,{width:1180,height:820}]]){const tag=age+'y '+vp.width+'x'+vp.height;
    const p=await open({b,U,errs,age,vp,noHide:true});await E(p,()=>__t.show('hub'));await p.waitForTimeout(500);
    const r=await E(p,()=>{const t=document.querySelector('#hubPortals .town');const bs=[...document.querySelectorAll('#hubPortals .town-b')];const tr=t&&t.getBoundingClientRect();
      return {town:!!t,n:bs.length,min:Math.min(...bs.map(x=>{const q=x.getBoundingClientRect();return Math.min(q.width,q.height)})),fit:tr?tr.right<=innerWidth+1&&tr.left>=-1:false,
        nav:!document.getElementById('navBar').hidden,hi:(document.querySelector('.hub-hi-t')||{}).innerText||'',g:!!document.querySelector('#hubPortals .town-g svg'),
        lbl:bs.every(x=>x.getAttribute('aria-label'))}});
    if(!r.town)fail(tag+': kasaba haritası yok');if(r.n!==6)fail(tag+': bina sayısı '+r.n);if(r.min<96)fail(tag+': bina dokunma alanı '+Math.round(r.min)+' px < 96');if(!r.fit)fail(tag+': harita ekrandan taşıyor');
    if(age<=4&&r.nav)fail(tag+': 3–4 yaşta alt çubuk görünmemeli');if(age>=5&&!r.nav)fail(tag+': 5–7 yaşta alt çubuk görünmeli');
    if(!/kaşif/.test(r.hi)||!/explorer/.test(r.hi))fail(tag+': selamda kaşif hitabı yok: '+r.hi);if(/abla|ağabey/i.test(r.hi))fail(tag+': cinsiyetli hitap');
    if(!r.g)fail(tag+': Umi haritada yok');if(!r.lbl)fail(tag+': binanın ekran okuyucu adı yok');
    await p.close()}
  // ilk oturum → Boya Evi; ilk resim → vitrin
  {const p=await open({b,U,errs,age:5,noHide:true});await E(p,()=>__t.show('hub'));await p.waitForTimeout(400);
    const f=await E(p,()=>({fs:__t.P.fsOn,next:(document.querySelector('#hubPortals .hub-next')||{}).dataset?.route,day:document.getElementById('hubDaily').innerText}));
    if(f.fs!==1)fail('yeni profilde ilk oturum işareti yok');if(f.next!=='coloring')fail('ilk oturumda Boya Evi önerilmiyor: '+f.next);if(!/Boya Evi/.test(f.day))fail('ilk oturum kartı: '+f.day);
    await p.click('#hubPortals [data-route="coloring"]');await p.waitForTimeout(500);if(await E(p,()=>__t.scr)!=='home')fail('Boya Evi boyama listesine gitmedi');
    await E(p,()=>{const id=agePics()[0].id;P.paintMode='tap';openPic(id);const f=P.fills[id];document.querySelectorAll('#page .r').forEach(r=>f[r.dataset.k]='#43a047');save();finish()});await p.waitForTimeout(1500);
    await open.clr(p);await E(p,()=>__t.show('hub'));await p.waitForTimeout(1600);
    const v=await E(p,()=>({fs:__t.P.fsOn,art:!document.getElementById('townArt').hidden&&!!document.querySelector('#townArt img')}));const s=await open.said(p);
    if(v.fs!==2)fail('ilk resimden sonra ilk oturum bitmedi');if(!/vitrin/.test(s))fail('vitrin cümlesi söylenmedi: '+s);if(!v.art)fail('son resim boya evinin vitrininde değil');
    await p.close()}
  // akşam: fenerli kasaba, uyku evi
  {const p=await open({b,U,errs,age:6,noHide:true,time:new Date(2026,11,20,19,40)});await E(p,()=>{__t.P.fsOn=2;__t.save();__t.show('hub')});await p.waitForTimeout(500);
    const n=await E(p,()=>({eve:!!document.querySelector('.town.town-eve'),next:(document.querySelector('#hubPortals .hub-next')||{}).dataset?.route}));
    if(!n.eve)fail('akşam kasaba tonu yok');if(n.next!=='bedtime')fail('akşam uyku evi önerilmiyor: '+n.next);await p.close()}
  // esnaf + kasaba çıkartması + albüm sırası + ebeveyn sekmeleri
  {const p=await open({b,U,errs,age:6,noHide:true});await E(p,()=>__t.show('tales'));await p.waitForSelector('#tales .esnaf',{timeout:6000}).catch(()=>fail('Masallar ekranında kütüphaneci kartı yok'));
    await open.clr(p);await p.click('#tales .esnaf').catch(()=>{});await p.waitForTimeout(300);if(!/Kütüphaneci Baykuş/.test(await open.said(p)))fail('esnaf dokununca selam vermedi');
    if(!(await E(p,()=>!!(__t.P.tstk&&__t.P.tstk.book))))fail('Masallar ilk gidişte kasaba çıkartması vermedi');
    await E(p,()=>__t.show('album'));await p.waitForTimeout(800);const row=await E(p,()=>{const r=document.getElementById('townStk');return r?{n:r.querySelectorAll('.tsk').length,on:r.querySelectorAll('.tsk.on').length}:null});
    if(row&&(row.n!==8||row.on<1))fail('albümde kasaba sırası: '+JSON.stringify(row));
    await E(p,()=>__t.show('parent'));await p.waitForTimeout(300);const tabs=await E(p,()=>[...document.querySelectorAll('#pTabs [data-pt]')].map(b=>b.textContent).join(','));
    if(tabs!=='Özet,Gelişim,Plan,Ayarlar')fail('ebeveyn sekmeleri: '+tabs);
    await p.click('#pTabs [data-pt="plan"]');const ok=await E(p,()=>[...document.querySelectorAll('#parent .card[data-pt="plan"]')].some(c=>c.offsetParent&&/okul|öğretmen|ödev/i.test(c.innerText)));if(!ok)fail('Okul kartı Plan sekmesinde görünmüyor');
    await p.click('#pTabs [data-pt="ayar"]');await p.waitForTimeout(300);if(await E(p,()=>__t.scr)!=='settings')fail('Ayarlar sekmesi ayarları açmadı');
    await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('kasaba: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('kasaba: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
