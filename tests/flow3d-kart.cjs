// Flow 3D kartları (2026-12-29): duygu yüzleri, oyun dünyası zeminleri, tema bandı, mini hikâye ve bölüm kapakları, mevsimlik sokak; dosyaların hepsi var
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const ok=(c,m)=>{if(!c)errs.push(m)};
  const KOK=path.join(__dirname,'../src/assets-pack/flow-3d-v1/'),M=JSON.parse(fs.readFileSync(KOK+'manifest.json','utf8'));
  for(const [g,L] of Object.entries(M.kartlar))for(const [k,y] of Object.entries(L))ok(fs.existsSync(KOK+y),`dosya yok: ${g}/${k}`);
  for(const k of ['ilkbahar','yaz','sonbahar','kis','gece','yagmur','senlik'])ok(fs.existsSync(KOK+`sokak/${k}.webp`),'sokak yok: '+k);
  const U=await srv.start();const b=await chromium.launch();const p=await open({b,U,errs,age:5,noHide:true});await p.evaluate(()=>BDS_GEC.ready);
  const bekle=(f,m)=>p.waitForFunction(f,null,{timeout:15000}).catch(()=>errs.push(m));
  await p.evaluate(()=>__t.show('hub'));await bekle(()=>{const s=document.getElementById('hubStreet');return s&&/sokak\/(ilkbahar|yaz|sonbahar|kis|gece|yagmur|senlik)\.webp/.test(getComputedStyle(s).backgroundImage)},'sokak zemini yok');
  await p.evaluate(()=>__t.show('feel'));await bekle(()=>document.querySelectorAll('#fGame svg.kl3').length===3,'duygu yüzleri 3D değil');
  await p.evaluate(()=>startRun('feel',{from:'hub'}));await bekle(()=>{const L=[...document.querySelectorAll('.cd.fc svg')];return L.length>1&&L.every(s=>s.classList.contains('kl3'))},'duygu oyununda seçenekler aynı türde değil');
  await p.evaluate(()=>__t.show('tema'));await bekle(()=>document.querySelector('#tmBg.f3ok'),'tema bandı 3D değil');
  await p.evaluate(()=>__t.show('games'));await bekle(()=>document.querySelector('#games [data-gm=kitchen]'),'mutfak oyunu yok');
  await p.evaluate(()=>document.querySelector('#games [data-gm=kitchen]').click());await bekle(()=>{const i=document.querySelector('#wdBody .jb-stage>.dn3');return i&&i.naturalWidth>0},'mutfak zemini 3D değil');
  await bekle(()=>document.querySelector('#wdBody .jb-ch.um3-v'),'dünyadaki Umi 3D değil');
  await p.evaluate(()=>__t.show('games'));await bekle(()=>document.querySelector('#games [data-gm=ocean]'),'okyanus oyunu yok');await p.evaluate(()=>document.querySelector('#games [data-gm=ocean]').click());
  await bekle(()=>document.querySelector('#wdBody .pj-cv.mk3d-v'),'dünyadaki masal kapağı yok');
  await b.close();if(errs.length){console.error('flow3d-kart: HATA\n'+errs.join('\n'));process.exit(1)}console.log('flow3d-kart: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
