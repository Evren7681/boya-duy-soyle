// Sprint 19 "Paylaşılan anılar": J1 dolu kavanoz rafı + 15. yıldızda kutlama, Y1 Benim Haftam yazdır/resim (ebeveyn #pHafta),
// Sprint 26: ebeveyn Özet kartları katlanır; ebeveyn bu bölümleri daha önce açmış gibi (localStorage bds_pkat) panel açılır. Kontroller aynı.
// A Sen de oku (5–7 yaş, ebeveyn izniyle, sayfa sayfa kayıt; 3–4 yaşta yok), B kardeş bilmecesi (aynı cihaz),
// S19-3 teraryum sahneleri (Paket 09 terrarium-v2) açılışta yok, teraryum ekranında var.
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);
  {const s1=fs.readFileSync(path.join(__dirname,'..','studio-paketler.js'),'utf8'),s1b=fs.readFileSync(path.join(__dirname,'..','studio-paketler-1b.js'),'utf8');
    if(s1.includes('BDS_TERRARIUM_V2_PACK09'))fail('teraryum sahneleri hâlâ açılış dosyasında');if(!s1b.includes('BDS_TERRARIUM_V2_PACK09'))fail('teraryum sahneleri 1b dosyasında yok');
    if(!s1.includes('BDS_COLORING_V2_PACK09'))fail('Paket 09 boyama şablonları açılıştan çıkmış (kalmalı)')}
  const U=await srv.start();const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
  const p=await open({b,U,errs,age:6,noHide:true});
  await E(p,()=>__t.show('at7'));await p.waitForTimeout(400);await E(p,()=>Promise.all([BDS_AT14.load(),BDS_AT15.load(),BDS_AT16.load()]));
  // ---- J1 kavanoz: 14 → 15. bilmece kutlama, rafta 1 dolu kavanoz, yeni kavanoz boş ----
  await E(p,()=>{const P=__t.P,d='2026-12-1';P.at17={qs:Array.from({length:14},(x,i)=>({src:'posta',k:'blue',en:'blue',tr:'mavi',d}))};const a=BDS_AT14.st();a.mz=[];a.pc=['red'];a.rd={};BDS_AT15.st().al=[];BDS_AT16.st().fx=[];BDS_AT16.st().si=[];P.done=[];__t.save();BDS_AT17.reset();__t.show('hub')});
  await p.waitForSelector('#hubQuiz [data-hq]',{timeout:8000});const r=await E(p,()=>{const Q=BDS_AT17.quiz;return Q.opts.findIndex(o=>o.k===Q.it.k)});await open.clr(p);await p.click(`[data-hq="${r}"]`);
  await p.waitForFunction(()=>/riddle jar is full/.test(window.__said.join(' ')),null,{timeout:5000}).catch(()=>fail('15. bilmecede kavanoz kutlaması yok'));
  await E(p,()=>{document.querySelectorAll('.cel,#cel,.celebrate').forEach(x=>x.remove());__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForSelector('#hzJar .jar-shelf',{timeout:8000});
  const j=await E(p,()=>({mini:document.querySelectorAll('#hzJar .jar-mini').length,cur:document.querySelectorAll('#hzJar .jar-v path[transform]').length,num:(document.querySelector('#hzJar .jar-n')||{}).textContent,nw:document.querySelectorAll('#hzJar .jar-mini.new').length}));
  if(j.mini!==1||j.cur!==0||j.num!=='15')fail('kavanoz rafı yanlış: '+JSON.stringify(j));if(j.nw!==1)fail('yeni dolan kavanoz parlamadı');
  // ---- Y1 Benim Haftam çıktısı ----
  await E(p,()=>{const d=__t.dk(),P=__t.P;P.at15.wk=[{d,k:'foto',en:'hedgehog',tr:'kirpi',a:'a_hedgehog'},{d,k:'tamir',en:'teddy bear',tr:'oyuncak ayı',a:'t_teddy'}];P.days[d]=P.days[d]||{};P.days[d].pics=['cat'];__t.save()});
  await E(p,()=>{localStorage.setItem('bds_pkat',JSON.stringify({pGun:1,pKamp:1,pHafta:1,pMail:1,pRo:1,pAy:1}));__t.show('parent')});await p.waitForSelector('#pHafta #phPrint',{timeout:8000});
  const sv=await E(p,async()=>{const b=BDS_AT18.myBooks()[0],s=BDS_AT18.bookSvg(b);const blob=await svgPng(s,1100,+(s.match(/height="(\d+)"/)||[0,900])[1]);return {len:s.length,hed:/hedgehog/.test(s),tr:/kirpi/.test(s),sheets:(s.match(/<rect width="500"/g)||[]).length,pages:b.pages.length,png:blob&&blob.size}});
  if(!sv.hed||!sv.tr)fail('çıktıda sayfa yazıları yok');if(sv.sheets!==sv.pages)fail('çıktıda sayfa sayısı yanlış: '+sv.sheets+'/'+sv.pages);if(!(sv.png>5000))fail('resim olarak kaydedilemedi: '+sv.png);
  // ---- A Sen de oku ----
  await p.check('#phKid');if(!(await E(p,()=>__t.P.kidRec)))fail('ebeveyn izni kaydedilmedi');
  const id=await E(p,()=>BDS_AT18.myBooks()[0].id);await E(p,()=>__t.show('at7'));await p.waitForTimeout(400);await E(p,()=>BDS_AT7.open('kitap'));await p.waitForTimeout(500);await p.waitForSelector(`#a14My [data-kb="${id}"]`);await p.click(`#a14My [data-kb="${id}"]`);
  await p.waitForSelector('#a14Mic',{timeout:5000});const mh=await E(p,()=>{const r=document.getElementById('a14Mic').getBoundingClientRect();return Math.min(r.width,r.height)});if(mh<96)fail('mikrofon düğmesi küçük '+mh);
  await p.click('#a14Mic');await p.waitForSelector('#a14Mic.rec',{timeout:5000});await p.waitForTimeout(800);await p.click('#a14Mic');
  await p.waitForFunction(i=>((__t.P.at18.kv||{})[i]||[]).includes(0),id,{timeout:8000}).catch(()=>fail('çocuğun kaydı saklanmadı'));
  if(!(await E(p,i=>BDS_KIDVOICE.has(i,0),id)))fail('kayıt kitapta bulunmuyor');
  await E(p,()=>{localStorage.setItem('bds_pkat',JSON.stringify({pGun:1,pKamp:1,pHafta:1,pMail:1,pRo:1,pAy:1}));__t.show('parent')});await p.waitForSelector('#phKidDel',{timeout:8000});await p.click('#phKidDel');await p.waitForTimeout(400);if(await E(p,i=>BDS_KIDVOICE.has(i,0),id))fail('Kayıtları sil çalışmadı');
  // ---- B kardeş bilmecesi ----
  await E(p,()=>{localStorage.setItem('bds_sibmem',JSON.stringify([{p:'baska',n:'Ada',k:'foto',en:'hedgehog',tr:'kirpi',a:'a_hedgehog',t:Date.now()}]));const P=__t.P;P.at17={qs:[]};BDS_AT14.st().pc=[];P.at15.al=[];__t.save();BDS_AT17.reset();__t.show('home');__t.show('hub')});
  await p.waitForSelector('#hubQuiz [data-hq]',{timeout:8000});const kq=await E(p,()=>({src:BDS_AT17.quiz.it.src,en:BDS_AT17.quiz.en,tr:BDS_AT17.quiz.tr}));
  if(kq.src!=='kardes'||!/Ada took its photo/.test(kq.en)||!/Ada onun fotoğrafını çekti/.test(kq.tr))fail('kardeş bilmecesi yok: '+JSON.stringify(kq));
  if(await E(p,()=>{localStorage.setItem('bds_sibmem',JSON.stringify([{p:pid,n:'Ben',k:'foto',en:'hedgehog',tr:'kirpi',a:'a_hedgehog',t:Date.now()}]));return BDS_AT17.pool().some(x=>x.src==='kardes')}))fail('çocuğun kendi anısı kardeş sorusu oldu');
  // ---- S19-3 teraryum ----
  await E(p,()=>__t.show('terra'));await p.waitForSelector('#vTerra svg',{timeout:10000}).catch(()=>fail('teraryum çizilmedi'));if(!(await E(p,()=>!!window.BDS_TERRARIUM_V2_PACK09)))fail('teraryum v2 sahneleri yüklenmedi');
  await p.close();
  // 3–4 yaş: mikrofon yok
  {const y=await open({b,U,errs,age:3,noHide:true});await E(y,()=>__t.show('at7'));await y.waitForTimeout(400);
    await E(y,()=>{const d=__t.dk(),P=__t.P;P.kidRec=true;P.at15={wk:[{d,k:'foto',en:'hedgehog',tr:'kirpi',a:'a_hedgehog'}]};P.days[d]=P.days[d]||{};P.days[d].pics=['cat'];__t.save();BDS_AT7.showAll();BDS_AT7.open('kitap')});
    await y.waitForSelector('#a14My [data-kb]',{timeout:8000});await y.click('#a14My [data-kb]');await y.waitForTimeout(600);if(await y.$('#a14Mic'))fail('3–4 yaşta mikrofon çıktı');await y.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye19:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye19: tamam')})().catch(e=>{console.error(e);process.exit(1)});
