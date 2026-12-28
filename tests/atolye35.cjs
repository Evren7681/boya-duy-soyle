// Sprint 35 (O1 · 2 · 3 · A · B): aile masalına dört olay örgüsü (haftaya göre), masal sonu kelime sorusu (#alSoru, yanlış yok),
// masalın kelimeleri iki çocuğun Kelime Rafım'ına, kardeşe sesli selam (#alSelam → kardeşin ana ekranında #hubSelam, 3 günde silinir),
// ebeveyn "Bu hafta" aile sorusu (.pbh-ail35). Test takımı: erisim ve gezinti iki parçaya bölündü (parçalar eşit ve takımda).
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  {const R=path.join(__dirname,'..');const g=fs.readFileSync(path.join(R,'gec.js'),'utf8');if(!/'atolye34\.js','atolye35\.js'/.test(g))fail('atolye35.js atolye34\'ten hemen sonra yüklenmiyor');
    for(const f of ['sw.js','tools/build.mjs'])if(!fs.readFileSync(path.join(R,f),'utf8').includes("'atolye35.js'"))fail(f+' atolye35.js\'i içermiyor');
    const t=JSON.parse(fs.readFileSync(path.join(R,'package.json'),'utf8')).scripts.test;
    for(const ad of ['erisim','gezinti']){if(!t.includes(`node tests/${ad}.cjs && node tests/${ad}-2.cjs`))fail(ad+' iki parçası test listesinde yan yana değil');
      if(!/TEST_PARCA='2\/2'/.test(fs.readFileSync(path.join(R,'tests',ad+'-2.cjs'),'utf8')))fail(ad+'-2.cjs ikinci parçayı seçmiyor')}
    const s=fs.readFileSync(path.join(R,'atolye35.js'),'utf8');if(/const tcap=s=>|function svgRenkli\(|const boya=\((el|root),p/.test(s))fail('atolye35.js ortak yardımcının kopyasını taşıyor')}
  const U=await srv.start();const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--autoplay-policy=no-user-gesture-required']});
  const boy=(p,s)=>E(p,q=>{const r=document.querySelector(q).getBoundingClientRect();return Math.min(r.width,r.height)},s);
  const p=await open({b,U,errs,age:6,noHide:true});await p.context().grantPermissions(['microphone']).catch(()=>{});
  await E(p,async()=>{await BDS_GEC.ready;const d=__t.dk();profiles[0].name='Can';profiles.push({id:'p2',name:'Ela',age:6,av:'cat'});S.set('profiles',profiles);
    S.set('p_p2',{at27:{fav:{id:'lion',d},sec:[{id:'lion',d}]}});const P=BDS_APP.P;P.at27={fav:{id:'fox',d},sec:[{id:'fox',d}]};__t.save()});
  // O1 dört olay
  const O=await E(p,()=>{const A=BDS_AT34,out=[];for(const k of A.SIRA){const C=A.zorla(k);const t=C&&C.t;if(!t){out.push({k,yok:1});continue}
      out.push({k,id:t.id,n:t.scenes.length,kim:t.scenes.map(s=>s.kim).join(','),res:t.scenes.every(s=>tpic(s.p)&&(byId(s.w)||tpic(s.w))),kel:t.kel,kelOk:t.kel.length>0&&t.kel.every(x=>byId(x)),
        ek:t.scenes.some(s=>/(Can|Ela|Tilki|Aslan|tilki|aslan)'/.test(s.n)),en:t.en,title:t.title,olay:t.olay})}A.zorla(null);return {out,simdi:A.olay(),sira:A.SIRA}});
  if(O.out.length!==4)fail('dört olay yok: '+O.out.length);
  if(new Set(O.out.map(x=>x.id)).size!==O.out.length)fail('olaylar aynı masal kimliğini paylaşıyor');
  for(const x of O.out){if(x.yok){fail(x.k+' masalı kurulmadı');continue}if(x.n!==4)fail(x.k+' 4 sahne değil');if(x.kim!=='ben,kardes,ben,kardes')fail(x.k+' sıra: '+x.kim);
    if(!x.res)fail(x.k+' sahne resmi eksik');if(!x.kelOk)fail(x.k+' kelimeleri sözlükte yok: '+x.kel);if(x.ek)fail(x.k+' adda Türkçe ek var');if(x.k!=='dost'&&!/: /.test(x.en))fail(x.k+' başlıkta olay adı yok: '+x.en)}
  if(!O.sira.includes(O.simdi))fail('haftanın olayı listede değil: '+O.simdi);
  // 3 yağmurlu gün masalını bitir → kelime sorusu
  const T=await E(p,()=>BDS_AT34.zorla('yagmur').t.id);
  const bitir=async()=>{await E(p,id=>{stopSpeech();openTale(id,'listen')},T);await W(p,700);await open.clr(p);
    await E(p,()=>{stopSpeech();tl.i=tl.list.length-1;finishTale()});await W(p,2300);await kapat()};
  // masal sonu kutlama pencereleri çocuk gibi kapatılır (atolye34 testindeki gibi)
  const kapat=()=>E(p,()=>document.querySelectorAll('#cele,#win').forEach(x=>x.classList.remove('on')));
  await bitir();await p.waitForSelector('#alSoru',{timeout:6000}).catch(()=>fail('masal sonunda kelime sorusu yok'));
  if(await p.$('#tlSoru'))fail('aile masalında "Kimi sevdin?" sorusu da çıktı (yerine kelime sorusu)');
  if(await p.$('#alSoru')){const B=await p.$$('#alSoru [data-alsoru]');if(B.length!==3)fail('3 seçenek değil: '+B.length);
    const m=await E(p,()=>Math.min(...[...document.querySelectorAll('#alSoru [data-alsoru]')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(m<96)fail('seçenek küçük: '+m);
    await W(p,2200);if(!/Where is the (umbrella|rainbow|rain)\?/.test(await open.said(p)))fail('Umi kelimeyi sormadı: '+(await open.said(p)).slice(-120));
    const w=await E(p,()=>BDS_AT35.sor().w);if(!['umbrella','rainbow','rain'].includes(w))fail('sorulan kelime masalda değil: '+w);
    await open.clr(p);await kapat();await p.click(`#alSoru [data-alsoru]:not([data-alsoru="${w}"])`);await W(p,500);
    if(!(await p.$(`#alSoru [data-alsoru="${w}"].al-dogru`)))fail('yanlışta doğru resim gösterilmedi');if(!/This is the/.test(await open.said(p)))fail('yanlışta Umi doğrusunu söylemedi');
    if(!(await p.$('#alSoru')))fail('yanlış cevapta soru kapandı (yeniden denemeli)');
    await open.clr(p);await kapat();await p.click(`#alSoru [data-alsoru="${w}"]`);await W(p,500);if(!/Yes!/.test(await open.said(p)))fail('doğruda övgü yok');await W(p,1700);if(await p.$('#alSoru'))fail('doğru cevaptan sonra soru kapanmadı')}
  const K=await E(p,()=>({me:['umbrella','rainbow','rain'].filter(x=>(__t.P.wctx||{})[x]&&__t.P.wctx[x].masal),sib:(JSON.parse(localStorage.getItem('bds_ailekel')||'{}')).p2||[]}));
  if(K.me.length<3)fail('masal kelimeleri Kelime Rafı\'na işlenmedi: '+K.me);if(!['umbrella','rainbow','rain'].every(x=>K.sib.includes(x)))fail('kardeşe kelimeler bırakılmadı: '+K.sib);
  // A mikrofon kapalıyken selam düğmesi yok
  if(await p.$('#alSelam'))fail('mikrofon kapalıyken selam kaydı çıktı');
  // mikrofon açık: kaydet
  await E(p,()=>{micOn=true;S.set('mic',true)});await bitir();await p.waitForSelector('#alSoru',{timeout:6000});const w2=await E(p,()=>BDS_AT35.sor().w);await kapat();await p.click(`#alSoru [data-alsoru="${w2}"]`);
  await p.waitForSelector('#alKayit',{timeout:5000}).catch(()=>fail('mikrofon açıkken selam düğmesi yok'));
  if(await p.$('#alKayit')){if(await boy(p,'#alKayit')<96)fail('selam düğmesi küçük');if(!/Say hello to Ela/.test(await p.textContent('#alKayit')))fail('selam düğmesi metni');
    await kapat();await p.click('#alKayit');await p.waitForSelector('.al-hazir',{timeout:9000}).catch(()=>fail('kayıt bitmedi'));
    const R=await E(p,async()=>{const x=JSON.parse(localStorage.getItem('bds_alselam')||'{}').p2;let n=0;try{const bl=await DB.get('alsel|p2');n=bl?bl.size:0}catch(e){}return {x,n}});
    if(!R.x||R.x.nm!=='Can'||R.x.a!=='fox')fail('selam bilgisi: '+JSON.stringify(R.x));if(!(R.n>0))fail('ses kaydı cihaza yazılmadı')}
  // kardeşin ana ekranı
  await E(p,()=>{__t.save();load('p2');__t.save();__t.show('hub')});await p.waitForSelector('#hubSelam',{timeout:8000}).catch(()=>fail('kardeşin ana ekranında selam yok'));
  if(await p.$('#hubSelam')){if(await boy(p,'#hubSelam')<96)fail('selam kartı küçük');if(!/Can sent you a hello/.test(await p.textContent('#hubSelam')))fail('selam kartı metni');
    await W(p,1200);if(await p.$('#hubAile'))fail('dinlenmemiş selam varken aile kartı da çıktı (en çok 2 kahraman kartı)');
    await p.click('#hubSelam');await W(p,4500);if(!(await E(p,()=>(JSON.parse(localStorage.getItem('bds_alselam')||'{}').p2||{}).dn)))fail('selam dinlenince işaretlenmedi')
    await E(p,()=>__t.show('hub'));await W(p,1600);if(await p.$('#hubSelam'))fail('dinlenen selam ana ekranda kaldı');if(!(await p.$('#hubAile')))fail('selam dinlendikten sonra aile kartı geri gelmedi')}
  const K2=await E(p,()=>['umbrella','rainbow','rain'].filter(x=>(__t.P.wctx||{})[x]&&__t.P.wctx[x].masal));if(K2.length<3)fail('kardeşin Kelime Rafı\'na kelimeler işlenmedi: '+K2);
  if(await E(p,()=>(JSON.parse(localStorage.getItem('bds_ailekel')||'{}')).p2))fail('kardeşe bırakılan kelimeler işlendikten sonra silinmedi');
  // B ebeveyn
  await E(p,()=>__t.show('parent'));await p.waitForSelector('#pBuHafta .pbh-ail35',{timeout:8000}).catch(()=>fail('ebeveyn aile sorusu yok'));
  if(await p.$('.pbh-ail35')&&!/Akşam sorusu/.test(await p.textContent('.pbh-ail35')))fail('aile sorusu metni');
  // 3 günde silinir
  const S3=await E(p,async()=>{const L=JSON.parse(localStorage.getItem('bds_alselam')||'{}');L.p2.t=Date.now()-4*864e5;localStorage.setItem('bds_alselam',JSON.stringify(L));await BDS_AT35.temizle();
    let bl=null;try{bl=await DB.get('alsel|p2')}catch(e){}return {k:!!JSON.parse(localStorage.getItem('bds_alselam')||'{}').p2,bl:!!bl}});
  if(S3.k||S3.bl)fail('3 günü geçen selam silinmedi: '+JSON.stringify(S3));
  await E(p,()=>__t.show('hub'));await W(p,1500);if(await p.$('#hubSelam'))fail('silinen selam ana ekranda kaldı');
  await p.close();await b.close();srv.stop();if(errs.length){console.log('HATA atolye35:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye35: tamam')})().catch(e=>{console.error(e);process.exit(1)});
