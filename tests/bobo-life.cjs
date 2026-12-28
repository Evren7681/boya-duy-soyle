// Yaşayan Umi: dokununca tepki (art arda aynısı yok, 3 hızlı dokunuşta kahkaha, 6'da yorulup bölge gösterir),
// keşifle açılan dolap (yıldız harcanmaz), haritaya dönünce "buldum" anı, haritada giydirme, ruh hali, renk atkısı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const fs=require('fs'),vm=require('vm'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  // 1) saf mantık
  {const c={window:{},console};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'..','bobo-life.js'),'utf8'),c);const L=c.window.BoboLife;
    const st={t:[],n:0,last:'',laughed:false};let prev='',t=0;
    for(let i=0;i<6;i++){t+=3000;const r=L.tap(st,t);if(r.k===prev)fail('aynı tepki art arda: '+r.k);prev=r.k;if(i===5&&!r.point)fail('6. dokunuşta yorulmadı ('+r.k+')')}
    const s2={t:[],n:0,last:'',laughed:false};const ks=[0,200,400].map(x=>L.tap(s2,100000+x).k);if(ks[2]!=='laugh')fail('3 hızlı dokunuşta kahkaha yok: '+ks);
    const s3={t:[],n:0,last:'',laughed:false};L.tap(s3,0);L.tap(s3,1000);if(L.tap(s3,60000).k==='tired'||s3.n!==1)fail('uzun sessizlikten sonra sayaç sıfırlanmadı');
    if(L.check({story:1},[]).join()!=='astro')fail('masal → astronot kaskı açılmadı');if(L.check({art:2},[]).length)fail('2 resimde bere açıldı');
    if(!L.check({art:3},[]).includes('beret'))fail('3 resimde bere yok');if(L.ITEMS.length<9)fail('eşya sayısı az');
    if(L.ITEMS.some(x=>!x.why||!x.why.en||!x.why.tr||!x.hint||!x.he||!x.ic))fail('eşyada neden/ipucu eksik');
    if(L.mood(8*60,null,'d').k!=='stretch'||L.mood(21*60,null,'d').k!=='yawn')fail('günün saatine göre ruh hali yanlış');
    if(!/story/i.test(L.mood(14*60,{k:'story',d:'dün'},'bugün').en))fail('son etkinliği hatırlamıyor');if(/story/i.test(L.mood(14*60,{k:'story',d:'b'},'b').en))fail('aynı gün "son masal" diyor');}
  // 2) uygulama
  const U=await srv.start();const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail('JS: '+e.message));
  await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,save,renderJourney,dayDo,boboEv,wearCol,boboCol,BT,get P(){return P}}}');r.fulfill({response:res,body:t})});
  await p.addInitScript(()=>{window.__said=[];const f=()=>{if(window.speechSynthesis){const o=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{window.__said.push(u.text);try{o(u)}catch(e){}}}};f()});
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(500);
  const box=await p.$eval('#wmBobo',e=>{const r=e.getBoundingClientRect();return [r.width,r.height]});if(box[0]<50||box[1]<50)fail('haritadaki Umi küçük: '+box);
  if(!await p.isVisible('#jrDolap'))fail('dolap düğmesi yok');
  // dokunma: ilk dokunuş ruh hali, sonra farklı tepkiler + sınıf
  const ks=[];for(let i=0;i<4;i++){await p.click('#wmBobo',{force:true});ks.push(await p.$eval('#wmBobo',e=>(e.className.match(/\bb-(\w+)/)||[])[1]||''));await p.waitForTimeout(1700)}
  if(ks.some(k=>!k))fail('dokununca tepki sınıfı yok: '+ks);if(!['stretch','wave','yawn'].includes(ks[0]))fail('ilk dokunuş ruh hali değil: '+ks[0]);
  for(let i=1;i<ks.length;i++)if(ks[i]===ks[i-1])fail('aynı tepki art arda: '+ks);
  await p.evaluate(()=>{__t.BT.n=0;__t.BT.t=[]});for(let i=0;i<3;i++)await p.click('#wmBobo',{force:true,delay:0});const lk=await p.$eval('#wmBobo',e=>e.className);if(!/b-laugh/.test(lk))fail('hızlı dokunuşta kahkaha yok: '+lk);
  // dolap: başlangıçta hepsi kilitli, yıldız fiyatı yok
  await p.evaluate(()=>{__t.P.stars=99;__t.save()});await p.click('#jrDolap');await p.waitForTimeout(300);
  const d0=await p.evaluate(()=>({lk:document.querySelectorAll('#jrBox [data-lk]').length,own:document.querySelectorAll('#jrBox [data-wr]').length,txt:document.getElementById('jrBox').textContent}));
  if(d0.own!==0||d0.lk<9)fail('yeni profilde dolap kilitli değil: '+JSON.stringify(d0).slice(0,120));if(/★\s*\d/.test(d0.txt))fail('dolapta yıldız fiyatı var');
  if(!await p.isVisible('#dlBobo svg'))fail('dolapta Umi önizlemesi yok');
  await p.click('#jrBox [data-lk="astro"]');await p.click('#jrBox [data-buy="x"]');
  // masal bitir → astronot kaskı; yıldız harcanmaz; haritaya dönünce takar
  await p.evaluate(()=>{__t.dayDo('story');__t.show('home',{tab:1})});const st=await p.evaluate(()=>__t.P.stars);
  if(!(await p.evaluate(()=>__t.P.wear.own.includes('astro'))))fail('masal bitince kask açılmadı');if(!(await p.evaluate(()=>document.getElementById('jrDolap').classList.contains('new'))))fail('dolapta yeni işareti yok');
  await p.evaluate(()=>{window.__said=[];__t.show('journey',{tab:1})});await p.waitForTimeout(1150);
  if(!await p.$('.wm-find'))fail('keşif anı (süzülen eşya) görünmedi');await p.waitForTimeout(1400);
  if(await p.evaluate(()=>__t.P.wear.on.t)!=='astro')fail('Umi kaskı takmadı');if(!(await p.$('#wmBobo g.bw')))fail('haritadaki Umi giymiyor');
  if(await p.evaluate(()=>__t.P.stars)!==st)fail('keşif yıldız harcadı');if(await p.evaluate(()=>__t.P.life.pend.length))fail('bekleyen eşya kaldı');
  // dolaptan çıkar/tak
  await p.click('#jrDolap');await p.waitForTimeout(200);if(await p.evaluate(()=>document.getElementById('jrDolap').classList.contains('new')))fail('dolap açılınca yeni işareti kalkmadı');
  await p.click('#jrBox [data-wr="astro"]');if(await p.evaluate(()=>__t.P.wear.on.t))fail('kask çıkmadı');if(await p.$('#wmBobo g.bw'))fail('haritada kask hâlâ duruyor');
  await p.click('#jrBox [data-wr="astro"]');if(await p.evaluate(()=>__t.P.wear.on.t)!=='astro')fail('kask yeniden takılmadı');await p.click('#jrBox [data-buy="x"]');
  // senin rengin: atkı en çok seçilen renk
  const col=await p.evaluate(()=>{['#1e88e5','#1e88e5','#e53935'].forEach(c=>__t.boboCol(c));__t.boboCol('#ffffff');return __t.wearCol('scarf')});if(col!=='#1e88e5')fail('atkı en çok seçilen rengi almadı: '+col);
  // eski satın alınmış eşyalar korunur
  await p.evaluate(()=>{const P=__t.P;P.wear.own.push('crown');__t.boboEv('art')});if(!(await p.evaluate(()=>__t.P.wear.own.filter(x=>x==='crown').length===1)))fail('eski eşya kayboldu ya da çiftlendi');
  // Umi masalları (P.bobo) ile çakışma yok: masallar ekranı hatasız açılır
  await p.evaluate(()=>{__t.show('tales',{tab:1});__t.show('journey',{tab:1})});await p.waitForTimeout(300);
  // 3–4 yaş: dolapta kilit ipuçları yazısız (resimli)
  await p.evaluate(()=>document.documentElement.classList.add('quiet'));await p.click('#jrDolap');const vis=await p.$$eval('#jrBox .dl-lk small',x=>x.filter(e=>e.offsetParent).length);if(vis)fail('yazısız ekranda ipucu yazısı görünüyor');
  if(!(await p.$$eval('#jrBox .dl-lk .dl-ic',x=>x.length)))fail('resimli ipucu yok');
  await b.close();await srv.stop();
  if(errs.length){console.error('HATA:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: yaşayan Umi dokununca tepki verir (tekrar yok, kahkaha, yorulup bölge gösterir), ilk dokunuşta ruh hali; dolap keşifle açılır (yıldız yok), haritada süzülüp takılır; atkı çocuğun rengini alır.')})();
