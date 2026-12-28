// Sprint 36 (O1 · 2 · 3 · A · B): kardeşe sessiz selam (kalp/yıldız/çiçek, mikrofon gerekmez), selamı dinleyince "Cevap ver" (#alCevap; resimli ya da sesli),
// ebeveyn "Kardeş selamları" (#pSelam: liste, Dinle, Sil, Açık/Kapalı → bds_selamoff), ebeveyn "Aile haftamız" kartı (#pAileHafta, yazdır/PNG).
// Test hızı: sihirbazda aynı yaşa ikinci dokunuş önizlemeyi atlar (uygulamanın kendi davranışı); denetimler aynı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  {const R=path.join(__dirname,'..');if(!/'atolye35\.js','atolye36\.js'/.test(fs.readFileSync(path.join(R,'gec.js'),'utf8')))fail('atolye36.js atolye35\'ten hemen sonra yüklenmiyor');
    for(const f of ['sw.js','tools/build.mjs'])if(!fs.readFileSync(path.join(R,f),'utf8').includes("'atolye36.js'"))fail(f+' atolye36.js\'i içermiyor');
    const s=fs.readFileSync(path.join(R,'atolye36.js'),'utf8');if(/const tcap=s=>|function svgRenkli\(|const boya=\((el|root),p/.test(s))fail('atolye36.js ortak yardımcının kopyasını taşıyor')}
  const U=await srv.start();const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--autoplay-policy=no-user-gesture-required']});
  const boy=(p,s)=>E(p,q=>{const r=document.querySelector(q).getBoundingClientRect();return Math.min(r.width,r.height)},s);
  const enKucuk=(p,s)=>E(p,q=>Math.min(...[...document.querySelectorAll(q)].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})),s);
  const p=await open({b,U,errs,age:6,noHide:true});await p.context().grantPermissions(['microphone']).catch(()=>{});
  const CAN=await E(p,async()=>{await BDS_GEC.ready;const d=__t.dk();profiles[0].name='Can';profiles.push({id:'p2',name:'Ela',age:6,av:'cat'});S.set('profiles',profiles);
    S.set('p_p2',{at27:{fav:{id:'lion',d},sec:[{id:'lion',d}]}});const P=BDS_APP.P;P.at27={fav:{id:'fox',d},sec:[{id:'fox',d}]};__t.save();return pid});
  const kapat=()=>E(p,()=>document.querySelectorAll('#cele,#win').forEach(x=>x.classList.remove('on')));
  const LS=k=>E(p,k=>JSON.parse(localStorage.getItem(k)||'{}'),k);
  const masalSonu=async()=>{const T=await E(p,()=>BDS_AT34.zorla('piknik').t.id);await E(p,id=>{stopSpeech();openTale(id,'listen')},T);await W(p,700);
    await E(p,()=>{stopSpeech();tl.i=tl.list.length-1;finishTale()});await W(p,2300);await kapat();await p.waitForSelector('#alSoru',{timeout:6000}).catch(()=>fail('kelime sorusu yok'));
    const w=await E(p,()=>BDS_AT35.sor()&&BDS_AT35.sor().w);if(w){await kapat();await p.click(`#alSoru [data-alsoru="${w}"]`);await W(p,2100)}};
  const gec=async id=>{await E(p,id=>{__t.save();load(id);__t.save();__t.show('hub')},id);await W(p,1500)};
  // A sessiz selam (mikrofon kapalı)
  await masalSonu();await p.waitForSelector('#alSessiz',{timeout:5000}).catch(()=>fail('masal sonunda sessiz selam kutusu yok'));
  if(await p.$('#alSelam'))fail('mikrofon kapalıyken sesli selam düğmesi çıktı');
  if(await p.$('#alSessiz')){if((await p.$$('#alSessiz [data-alses]')).length!==3)fail('sessiz selamda 3 resim yok');const m=await enKucuk(p,'#alSessiz [data-alses]');if(m<96)fail('sessiz selam düğmesi küçük: '+m);
    if(!/Send a hello to Ela/.test(await p.textContent('#alSessiz')))fail('sessiz selam başlığı');
    await kapat();await p.click('#alSessiz [data-alses="heart"]');await W(p,500);if(!(await p.$('#alSessiz .al-hazir')))fail('sessiz selam gönderilince "hazır" yazmadı');
    const x=(await LS('bds_alselam')).p2;if(!x||x.tip!=='heart'||x.nm!=='Can'||x.a!=='fox')fail('sessiz selam kaydı: '+JSON.stringify(x));
    const g=await E(p,()=>JSON.parse(localStorage.getItem('bds_selamlog')||'[]'));if(!g.some(z=>z.to==='p2'&&z.tip==='heart'))fail('selam günlüğe yazılmadı')}
  // gönderen dokunma anında belirlenir: hemen profil değişse de selam Can adına kalır
  await E(p,async()=>{const L=JSON.parse(localStorage.getItem('bds_alselam')||'{}');delete L.p2;localStorage.setItem('bds_alselam',JSON.stringify(L))});
  {await masalSonu();await p.waitForSelector('#alSessiz',{timeout:5000}).catch(()=>{});await kapat();await E(p,()=>{document.querySelector('#alSessiz [data-alses="heart"]').click();__t.save();load('p2')});await W(p,400);
    const x=(await LS('bds_alselam')).p2;if(!x||x.from!==CAN||x.nm!=='Can')fail('profil hemen değişince selam yanlış kişiye yazıldı: '+JSON.stringify(x));await E(p,id=>{__t.save();load(id)},CAN)}
  // O1 kardeş görür ve cevap verir (resimli)
  await gec('p2');await p.waitForSelector('#hubSelam',{timeout:6000}).catch(()=>fail('kardeşte sessiz selam kartı yok'));
  if(await p.$('#hubSelam')){if(!/Can sent you a heart/.test(await p.textContent('#hubSelam')))fail('sessiz selam kartı metni: '+await p.textContent('#hubSelam'));if(await boy(p,'#hubSelam')<96)fail('selam kartı küçük');
    await open.clr(p);await p.click('#hubSelam');await W(p,600);if(!/sent you a heart/.test(await open.said(p)))fail('Umi sessiz selamı söylemedi');
    await p.waitForSelector('#alCevap',{timeout:3000}).catch(()=>fail('selamdan sonra Cevap ver kutusu yok'));
    if(await p.$('#alCevap')){if(!/Reply to Can/.test(await p.textContent('#alCevap')))fail('cevap kutusu başlığı');const m=await enKucuk(p,'#alCevap [data-alses]');if(m<96)fail('cevap düğmesi küçük: '+m);
      if(await p.$('#alCevapKayit'))fail('mikrofon kapalıyken sesli cevap düğmesi çıktı');
      await p.click('#alCevap [data-alses="star"]');await W(p,500);if(!/Your reply is ready/.test(await p.textContent('#alCevap')))fail('cevap gönderilince hazır yazmadı');
      const y=(await LS('bds_alselam'))[CAN];if(!y||y.tip!=='star'||!y.cevap||y.nm!=='Ela'||y.from!=='p2')fail('cevap kaydı: '+JSON.stringify(y))}}
  // sesli cevap (mikrofon açık)
  await E(p,()=>{micOn=true;S.set('mic',true)});await gec(CAN);await p.waitForSelector('#hubSelam',{timeout:6000}).catch(()=>fail('cevap Can\'ın ana ekranında yok'));
  if(await p.$('#hubSelam')){if(!/Ela sent you a star/.test(await p.textContent('#hubSelam')))fail('cevap kartı metni');await p.click('#hubSelam');await p.waitForSelector('#alCevapKayit',{timeout:3000}).catch(()=>fail('mikrofon açıkken sesli cevap düğmesi yok'));
    if(await p.$('#alCevapKayit')){if(await boy(p,'#alCevapKayit')<96)fail('sesli cevap düğmesi küçük');await p.click('#alCevapKayit');await p.waitForSelector('#alCevap .al-hazir',{timeout:9000}).catch(()=>fail('sesli cevap kaydı bitmedi'));
      const R=await E(p,async()=>{let n=0;try{const bl=await DB.get('alsel|p2');n=bl?bl.size:0}catch(e){}return {x:JSON.parse(localStorage.getItem('bds_alselam')||'{}').p2,n}});
      if(!R.x||!R.x.cevap||R.x.tip||R.x.nm!=='Can')fail('sesli cevap kaydı: '+JSON.stringify(R.x));if(!(R.n>0))fail('sesli cevap cihaza yazılmadı')}}
  await gec('p2');await p.waitForSelector('#hubSelam',{timeout:6000}).catch(()=>{});if(!(await p.$('#hubSelam'))||!/Can replied to you/.test(await p.textContent('#hubSelam')))fail('sesli cevap kardeşte "replied" olarak görünmedi');
  // 2 ebeveyn: liste, dinle, sil, kapat
  await E(p,()=>__t.show('parent'));await p.waitForSelector('#pSelam',{timeout:8000}).catch(()=>fail('ebeveyn selam kartı yok'));
  if(await p.$('#pSelam')){const t=await p.textContent('#pSelam');if(!/Can → Ela/.test(t)||!/sesli cevap/.test(t))fail('selam listesi: '+t.slice(0,200));if(!/yalnız bu cihazda/.test(t))fail('gizlilik notu yok');
    if(!(await p.$('#pSelam [data-pseldin="p2"]')))fail('Dinle düğmesi yok');
    await p.click('#pSelam [data-pseldel="p2"]');await W(p,400);const S2=await E(p,async()=>{let bl=null;try{bl=await DB.get('alsel|p2')}catch(e){}return {k:!!JSON.parse(localStorage.getItem('bds_alselam')||'{}').p2,bl:!!bl}});
    if(S2.k||S2.bl)fail('Sil selamı silmedi: '+JSON.stringify(S2));
    await p.click('#pSelSeg [data-psel="off"]');await W(p,200);if(await E(p,()=>localStorage.getItem('bds_selamoff'))!=='1')fail('selamlar kapatılamadı')}
  // kapalıyken çocuk ekranlarında selam yok
  await E(p,()=>{const L=JSON.parse(localStorage.getItem('bds_alselam')||'{}');L.p2={nm:'Can',from:'x',a:'fox',t:Date.now(),tip:'flower'};localStorage.setItem('bds_alselam',JSON.stringify(L))});
  await E(p,()=>__t.show('hub'));await W(p,1500);if(await p.$('#hubSelam'))fail('selamlar kapalıyken ana ekranda selam kartı çıktı');
  await gec(CAN);await masalSonu();if(await p.$('#alSessiz')||await p.$('#alSelam'))fail('selamlar kapalıyken masal sonunda selam kutusu çıktı');
  await E(p,()=>__t.show('parent'));await p.waitForSelector('#pSelSeg [data-psel="on"]',{timeout:8000});await p.click('#pSelSeg [data-psel="on"]');await W(p,200);if(await E(p,()=>localStorage.getItem('bds_selamoff')))fail('selamlar açılamadı');
  // B Aile haftamız
  await p.waitForSelector('#pAileHafta',{timeout:6000}).catch(()=>fail('Aile haftamız kartı yok'));
  if(await p.$('#pAileHafta')){const h=await E(p,()=>document.querySelector('#pAileHafta svg').outerHTML);
    if(!/Aile haftamız/.test(h)||!/Can/.test(h)||!/Ela/.test(h))fail('aile haftası başlık/adlar');if(!/Birlikte okudunuz: [1-9]/.test(h))fail('birlikte okuma sayısı yok: '+(h.match(/Birlikte[^<]*/)||[''])[0]);
    if(!/Selamlaştınız: [1-9]/.test(h))fail('selam sayısı yok');if(!/sandwich = sandviç/.test(h))fail('masal kelimeleri yok');
    const png=await E(p,async()=>{try{return (await svgPng(BDS_AT36.svgHafta(BDS_AT36.veri()),1200,900)).size}catch(e){return 0}});if(!(png>5000))fail('aile haftası resme çevrilemedi: '+png);
    if(!(await p.$('#pahPrint'))||!(await p.$('#pahPng')))fail('yazdır / resim düğmeleri yok')}
  await p.close();
  // tek çocuk: ebeveyn kartları yok
  {const q=await open({b,U,errs,age:6,noHide:true});await E(q,async()=>{await BDS_GEC.ready;__t.show('parent')});await W(q,1800);if(await q.$('#pSelam')||await q.$('#pAileHafta'))fail('tek çocukta kardeş kartları çıktı');await q.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye36:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye36: tamam')})().catch(e=>{console.error(e);process.exit(1)});
