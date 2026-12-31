// Flow 2. tur (flow3d-2.js, 2026-12-31): atölye odaları, meslek kostümü, kukla rafı, Harita kasabası, oyun parçaları, adalet kuralı
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const R=path.join(__dirname,'..');for(const f of ['sw.js','tools/build.mjs','gec.js'])if(!fs.readFileSync(path.join(R,f),'utf8').includes("'flow3d-2.js'"))errs.push(f+" flow3d-2.js'i içermiyor");
  const U=await srv.start();const b=await chromium.launch();const p=await open({b,U,errs,age:6,noHide:true,vp:{width:390,height:844}});await p.evaluate(()=>BDS_GEC.ready);
  const bekle=(f,m)=>p.waitForFunction(f,null,{timeout:20000}).catch(()=>errs.push(m));
  await p.evaluate(()=>__t.show('at7'));await p.waitForTimeout(600);await p.evaluate(()=>BDS_AT7.open('vet'));
  await bekle(()=>document.querySelector('#at7 .a7-bg.kl3')&&[...document.querySelectorAll('#at7 button svg[data-f3g]')].filter(s=>s.classList.contains('kl3')).length>=4,'veteriner odası 3D değil');
  await p.evaluate(()=>BDS_AT7.open('trafik'));await bekle(()=>document.querySelector('#a8Light.is3-red-v.is3-green-v'),'trafik ışığı 3D değil');
  await p.evaluate(()=>openJobs('chef_baker'));await bekle(()=>document.querySelector('#jbBody .jb-ch.um3-v .um3[src*="k_umi_chef"],#jbBody .jb-ch.um3-v .um3[src*="k_babi_chef"]')&&document.querySelector('#jbBody .jb-stage>.dn3'),'aşçı Umi / oda 3D değil');
  await p.evaluate(()=>__t.show('kukla'));await bekle(()=>document.querySelectorAll('#kukla .kk-gb').length===4,'kukla rafı düğmeleri yok');
  await p.evaluate(()=>document.querySelector('[data-kgb=deniz]').click());if(!await p.evaluate(()=>{const v=[...document.querySelectorAll('.kk-opt')].filter(e=>e.offsetWidth);return v.length>0&&v.every(e=>e.dataset.g==='deniz')}))errs.push('kukla rafı süzmüyor');
  await p.evaluate(()=>__t.show('journey'));await bekle(()=>document.querySelectorAll('#twIn.h3v .wm-p.ev3-v').length===5,'Harita evleri 3D değil');
  await p.evaluate(()=>startRun('balloons',{from:'hub'}));await bekle(()=>document.querySelector('#arena .fly svg[data-f3p].kl3'),'balonlar 3D değil');
  /* adalet: seçeneklerden birinin resmi yoksa hepsi çizim */
  for(let i=0;i<4;i++){await p.evaluate(()=>startRun('gpick',{from:'hub'}));await p.waitForTimeout(1200);if(!await p.evaluate(()=>{const g=document.getElementById('arena'),L=[...g.querySelectorAll('.cd svg')],k=L.filter(s=>s.querySelector('.kel3')).length;return k===0||k===L.length||g.classList.contains('duz3')}))errs.push('seçenekler karışık tür')}
  /* çevrimdışı/eksik dosya: resim gelmezse çizim kalır */
  const q=await open({b,U,errs,age:6,noHide:true,vp:{width:390,height:844}});await q.route('**/kiyafet/**',r=>r.abort());await q.evaluate(()=>BDS_GEC.ready);await q.evaluate(()=>openJobs('gardener'));await q.waitForTimeout(1800);if(!await q.evaluate(()=>{const c=document.querySelector('#jbBody .jb-ch');return c&&!c.classList.contains('um3-v')&&getComputedStyle(c.querySelector('svg')).visibility==='visible'}))errs.push('resim gelmeyince çizim görünmüyor');
  const E=errs.filter(e=>!/ERR_FAILED|kiyafet/.test(String(e)));await b.close();if(E.length){console.error('flow3d-tur2: HATA\n'+E.join('\n'));process.exit(1)}console.log('flow3d-tur2: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
