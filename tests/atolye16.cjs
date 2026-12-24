// Sprint 16 (atolye16.js; tasarım seçimi Claude'a bırakıldı): Şenlik Meydanı (eşya ekle, taşı, davul; 5–7 yaşta sayı görevi; Sanat Duvarı'na kaydet),
// Oyuncak Tamiri (doğru alet; 3–4 yaş tek adım, 5–7 iki adım; yanlışta açıklama + doğru alet parlar), teşekkür kitabı (Kütüphane), kardeş mektubu (A),
// aylık mektupta yeni atölyeler (S16-3), çevrimdışı önbellek bütün gecikmeli modülleri içerir (S16-4); 96 px ve taşma 3 görünümde.
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);
  // S16-4: gec.js'teki her modül ve atölye görsel dosyası sw.js CORE'da (çevrimdışı açılış)
  {const R=path.join(__dirname,'..'),gec=fs.readFileSync(path.join(R,'gec.js'),'utf8'),sw=fs.readFileSync(path.join(R,'sw.js'),'utf8');const core=(sw.match(/const CORE = \[([\s\S]*?)\]/)||[])[1]||'';
    const L=[...((gec.match(/const L=\[([^\]]*)\]/)||[])[1]||'').matchAll(/'([^']+)'/g)].map(m=>m[1]);for(const f of L.concat(['atolye14-svg.js','atolye15-svg.js','atolye16-svg.js']))if(!core.includes(`'${f}'`))fail('çevrimdışı önbellekte yok: '+f)}
  const U=await srv.start();const b=await chromium.launch();
  const small=async(p,vp,what)=>{const m=await E(p,()=>{const L=[...document.querySelectorAll('#at7 button')].filter(b=>b.offsetParent&&!b.closest('.hdr')&&!b.classList.contains('a16-pc')).map(b=>{const r=b.getBoundingClientRect();return Math.min(r.width,r.height)});return {min:Math.min(...L),over:document.documentElement.scrollWidth>innerWidth+1}});
    if(m.min<72)fail(vp.width+' '+what+': küçük düğme '+m.min);if(m.over)fail(vp.width+' '+what+': yatay taşma')};
  for(const vp of [{width:390,height:844},{width:820,height:1180},{width:1180,height:820}]){const p=await open({b,U,errs,age:4,vp,noHide:true});
    await E(p,()=>__t.show('at7'));await p.waitForTimeout(300);await E(p,()=>BDS_AT7.showAll());await p.waitForSelector('[data-a7="senlik"] svg',{timeout:8000});
    for(const k of ['senlik','tamir']){await E(p,k=>BDS_AT7.open(k),k);await p.waitForTimeout(700);await small(p,vp,k)}
    if(await p.isVisible('#a16Task'))fail(vp.width+': 3–4 yaşta sayı görevi var');await p.close()}
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,()=>__t.show('at7'));await p.waitForTimeout(300);await E(p,()=>BDS_AT7.showAll());await p.waitForSelector('[data-a7="senlik"] svg');
  // ---- Şenlik ----
  await p.click('[data-a7="senlik"]');await p.waitForSelector('[data-sq]');if(!(await E(p,()=>document.getElementById('a16Go').disabled)))fail('eşyasız şenlik başlatılabiliyor');
  const tk=await E(p,()=>BDS_AT16.state.task);if(!tk)fail('6 yaşta sayı görevi yok');
  await open.clr(p);for(let i=0;i<tk.n;i++){await p.click(`[data-sq="${tk.k}"]`);await p.waitForTimeout(80)}await p.waitForTimeout(300);if(!/Well done/.test(await open.said(p)))fail('görev tamamlanınca övülmedi');
  await p.click('[data-sq="f_tent"]');if((await p.locator('#a16Sq .a16-pc').count())!==tk.n+1)fail('eşyalar meydana eklenmedi');
  if((await p.locator('#a16Sq').boundingBox()).y<0)fail('eşya eklerken meydan ekrandan çıktı');await p.locator('#a16Sq').scrollIntoViewIfNeeded();
  const pc=await p.locator('#a16Sq .a16-pc').first().boundingBox(),sq=await p.locator('#a16Sq').boundingBox();await p.mouse.move(pc.x+pc.width/2,pc.y+pc.height/2);await p.mouse.down();await p.mouse.move(sq.x+sq.width*.8,sq.y+sq.height*.7,{steps:8});await p.mouse.up();
  const x0=await E(p,()=>BDS_AT16.state.items[0].x);if(x0<60)fail('eşya sürüklenmedi '+x0);
  await open.clr(p);await p.click('#a16Drum');await p.waitForTimeout(200);if(!/Boom/.test(await open.said(p)))fail('davul ritmi yok');
  const g0=await E(p,()=>__t.gnL?__t.gnL().length:JSON.parse(localStorage.getItem('bds_g_'+__t.pid)||'[]').length).catch(()=>-1);
  await p.click('#a16Go');await p.waitForSelector('#a7Done',{timeout:8000});if(!(await E(p,()=>BDS_AT7.st().b.senlik)))fail('şenlik rozeti yok');if((await E(p,()=>BDS_AT16.st().sn))!==1)fail('şenlik sayılmadı');
  // ---- Tamir (6 yaş: iki adım) ----
  await E(p,()=>BDS_AT7.open('tamir'));await p.waitForSelector('[data-tool]');
  for(let n=0;n<3;n++){for(let s=0;s<2;s++){const need=await E(p,()=>{const S=BDS_AT16.state;return S.L[S.n].s[S.step][0]});
      if(n===0&&s===0){const w=['sew','screw','brush'].find(x=>x!==need);await open.clr(p);await p.click(`[data-tool="${w}"]`);await p.click(`[data-tool="${w}"]`);
        if(!/another tool/.test(await open.said(p)))fail('yanlış alette açıklama yok');if(!(await p.$(`[data-tool="${need}"].a7-glow`)))fail('ikinci yanlışta doğru alet parlamadı')}
      await p.click(`[data-tool="${need}"]`);await p.waitForTimeout(s===0?1500:2400)}}
  await p.waitForSelector('#a7Done',{timeout:6000});if(!(await E(p,()=>BDS_AT7.st().b.tamir)))fail('tamir rozeti yok');if((await E(p,()=>BDS_AT16.st().fx.length))!==3)fail('tamir edilen oyuncaklar kaydedilmedi');
  // ---- B: teşekkür kitabı ----
  await E(p,()=>BDS_AT7.menu());await p.waitForSelector('[data-a7="kitap"]');await p.click('[data-a7="kitap"]');await p.waitForSelector('[data-kb="thanks"]',{timeout:6000}).catch(()=>fail('teşekkür kitabı Kütüphane\'de yok'));
  await open.clr(p);await p.click('[data-kb="thanks"]');await p.waitForTimeout(300);if(!/Thank you for fixing/.test(await open.said(p)))fail('teşekkür kitabı okunmadı');
  // ---- A: kardeş mektubu ----
  const me=await E(p,()=>{profiles.push({id:'kardes1',name:'Deniz'});return pid});
  await E(p,()=>BDS_AT7.open('mektup'));await p.waitForSelector('[data-msib="kardes1"]',{timeout:6000}).catch(()=>fail('kardeş alıcı olarak görünmüyor'));
  await p.click('[data-mp="0"]');await p.click('[data-msib="kardes1"]');await p.click('#a15Send');await p.waitForTimeout(300);
  const sm=await E(p,()=>JSON.parse(localStorage.getItem('bds_sibmail')||'[]'));if(!(sm.length===1&&sm[0].to==='kardes1'))fail('kardeş mektubu kaydedilmedi');
  // kardeş profiline geçince zarf hemen ana ekranda
  await E(p,()=>{load('kardes1');__t.show('hub')});await p.waitForTimeout(900);await E(p,()=>__t.show('hub'));await p.waitForSelector('#hubMail',{timeout:6000}).catch(()=>fail('kardeşin ana ekranında zarf yok'));
  if(await p.$('#hubMail')){await open.clr(p);await p.click('#hubMail');await p.waitForSelector('#mailOv:not([hidden])');await p.waitForTimeout(300);if(!/picture from/i.test(await open.said(p)))fail('kardeş mektubu okunmadı: '+(await open.said(p)));await p.click('#mailOk')}
  // ---- S16-3: aylık mektup yeni atölyeleri anlatır ----
  await E(p,m=>{load(m)},me);await p.waitForTimeout(600);
  const ex=await E(p,()=>BDS_KRAF.month().ex);if(!ex.some(x=>/Tamir/.test(x))||!ex.some(x=>/şenlik/i.test(x)))fail('aylık mektupta yeni atölyeler yok: '+JSON.stringify(ex));
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye16:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye16: tamam')})().catch(e=>{console.error(e);process.exit(1)});
