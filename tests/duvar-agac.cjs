// Kas hafızası + koleksiyon + canlı ağaç: Bitti her atölyede aynı sağ alt köşede, boyamada erken Bitti eseri duvara asar,
// Günlüğüm ile Sanat Duvarım tek çatı (N / 100), yarım kalan boyamalar şeridi, İyilik Ağacı'nda her kazanım ayrı öğe
// (yumuşak açılma, dokununca kaynağını gösteren rozet), ekran dışı görev ağaca kuş kondurur ve ertesi gün Umi hatırlatır.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
  // ---- saf modül ----
  {const c={window:{},console};vm.createContext(c);vm.runInContext(R('agac.js'),c);const A=c.window.Agac;
    const P={vl:{saygi_0:1,saygi_1:1,sevgi_0:1},vf:{saygi:2}};const L=A.migrate(P);
    if(L.length!==5||A.count(L,'leaf')!==3||A.count(L,'fruit')!==2)fail('eski sayılardan göç: '+JSON.stringify(L));if(P.vtSeen!==5)fail('göçte eski öğeler "yeni" sayılmamalı');
    if(A.migrate(P)!==L)fail('göç iki kez yapılmamalı');
    A.add(P,{k:'flower',v:'saygi',src:'tale',d:'2026-12-15'});A.add(P,{k:'bird',v:'',src:'mission',d:'2026-12-14',t:'Ev Avı'});
    const lay=A.layer(P.vt,{from:5});if((lay.match(/vt-new/g)||[]).length!==2)fail('yalnız yeni öğeler açılmalı');if(!/vt-flower/.test(lay)||!/vt-bird/.test(lay))fail('çiçek/kuş çizilmedi');
    const pos=A.place(P.vt);if(A.nearest(P.vt,pos[5][0]+6,pos[5][1]+5)!==5)fail('yakındaki çiçek seçilmedi');if(A.nearest(P.vt,2,2)!==-1)fail('uzak dokunuş öğe seçmemeli');
    const b=A.badge(P.vt[5],{saygi:{tr:'Saygı',color:'#e53935',icon:'heart'}},d=>d);if(!/Saygı/.test(b.text)||!/masal/.test(b.text)||b.kind!=='çiçek')fail('rozet metni: '+JSON.stringify(b));
    if(!A.lastBird(P.vt,'2026-12-14')||A.lastBird(P.vt,'2026-12-13'))fail('dünkü kuş bulunamadı');
    for(let i=0;i<200;i++)A.add(P,{k:'leaf',v:'x'});if(P.vt.length!==A.MAX)fail('ağaç sınırı yok')}
  // ---- tarayıcı ----
  const U=await srv.start();const b=await chromium.launch();
  const start=async(age,o={})=>{const p=await b.newPage(Object.assign({viewport:{width:390,height:844}},o));p.on('pageerror',e=>fail('JS: '+e.message));
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss){const sp=ss.speak.bind(ss);ss.speak=u=>{window.__said.push(u.text);try{sp(u)}catch(e){}}}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,openPic,openDraw,openLines,openMyStory,renderValues,renderJourney,vtAdd,addDiary,gnL,save,dk,dkOff,get P(){return P},get scr(){return scr},get pic(){return pic}}}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await cl(p);return p};
  const cl=p=>p.evaluate(()=>document.querySelectorAll('.modal.on').forEach(e=>e.classList.remove('on')));
  const finBox=p=>p.evaluate(()=>{const e=[...document.querySelectorAll('.scr.on .fin')].find(x=>x.offsetParent!==null||getComputedStyle(x).position==='fixed'&&getComputedStyle(x).display!=='none');if(!e)return null;const r=e.getBoundingClientRect();return {r:Math.round(innerWidth-r.right),b:Math.round(innerHeight-r.bottom),w:Math.round(r.width),h:Math.round(r.height),id:e.id||e.dataset.t,txt:e.textContent}});
  // 1) Bitti hep aynı köşede
  for(const age of [3,6]){const p=await start(age);const seen={};
    const look=async n=>{await p.waitForTimeout(400);const f=await finBox(p);if(!f){fail(`${age} yaş ${n}: Bitti yok`);return}seen[n]=f;if(f.w<64||f.h<64)fail(`${age} yaş ${n}: Bitti küçük ${f.w}x${f.h}`)};
    await p.evaluate(()=>__t.openPic('apple'));await look('boyama');
    await p.evaluate(()=>__t.openDraw('free'));await look('serbest');
    await p.evaluate(()=>{__t.show('mix');document.getElementById('mixDone').hidden=false});await look('karıştır');
    await p.evaluate(()=>__t.openLines());await look('çizgi');
    await p.evaluate(()=>{__t.show('photo');document.getElementById('phEdit').hidden=false;document.getElementById('phTools').hidden=false});await look('fotoğraf');
    const L=Object.entries(seen);for(const [n,f] of L)if(Math.abs(f.r-L[0][1].r)>2||Math.abs(f.b-L[0][1].b)>2)fail(`${age} yaş: Bitti ${n} ekranında başka yerde ${JSON.stringify(f)} vs ${JSON.stringify(L[0][1])}`);
    if(L.length&&(L[0][1].r>30||L[0][1].b>30))fail('Bitti sağ alt köşede değil: '+JSON.stringify(L[0][1]));
    if(age===6&&!/Bitti/.test(seen['serbest']&&seen['serbest'].txt||''))fail('6 yaşta Bitti yazısı yok');
    if(await p.evaluate(()=>{const b=document.getElementById('dwSave');return !!(b&&b.offsetParent)}))fail('serbest çizimde ikinci (üst) kaydet düğmesi görünüyor');
    // boyamada erken Bitti: boş sayfada nazik ipucu, biraz boyayınca kutlama + duvara asılır
    await p.evaluate(()=>__t.openPic('apple'));await p.waitForTimeout(400);await p.click('#cDone');await p.waitForTimeout(400);
    if(await p.evaluate(()=>document.getElementById('done').classList.contains('on')))fail(age+' yaş: boş sayfada Bitti kutladı');
    await p.evaluate(()=>{const r=document.querySelector('#page .r');__t.P.fills.apple[r?r.dataset.k:'a']='#e53935';__t.save()});await p.waitForTimeout(200);const n0=await p.evaluate(()=>__t.gnL().length);
    await p.click('#cDone');await p.waitForTimeout(1500);
    if(!(await p.evaluate(()=>document.getElementById('page').classList.contains('yay')&&__t.P.done.includes('apple'))))fail(age+' yaş: yarım boyamada Bitti kutlamadı');await cl(p);
    if(await p.evaluate(()=>!document.getElementById('cDone').hidden))fail('kutlamadan sonra Bitti hâlâ görünüyor');
    const cp=await p.evaluate(()=>__t.gnL().filter(e=>e.cp&&e.w==='apple').length);if(cp!==1||(await p.evaluate(()=>__t.gnL().length))!==n0+1)fail(age+' yaş: boyama Sanat Duvarına asılmadı: '+cp);
    await p.close()}
  // 2) tek çatı: Sanat Duvarım (N / 100) + defter + yarım kalanlar
  for(const age of [3,6]){const p=await start(age);
    await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=60;__t.addDiary(c.toDataURL('image/jpeg'),{p:1});__t.addDiary(c.toDataURL('image/jpeg'),{fd:1});
      const P=__t.P;P.fills.cat={a:'#e53935'};P.done=(P.done||[]).filter(x=>x!=='cat');__t.save();__t.show('gallery')});await p.waitForTimeout(600);
    const r=await p.evaluate(()=>({scr:__t.scr,h:document.getElementById('albH').textContent,cnt:document.getElementById('aCnt').textContent,tiles:document.querySelectorAll('#myArt [data-aw]').length,n:__t.gnL().length,open:document.getElementById('gnMore').open,nb:!!document.querySelector('#galView .nb'),task:!!document.querySelector('#galTop .gn-task'),half:[...document.querySelectorAll('#halfRow [data-half]')].map(b=>b.dataset.half),pc:/%/.test(document.getElementById('halfRow').textContent)}));
    if(r.scr!=='album'||r.h!=='Sanat Duvarım')fail(age+' yaş: Günlüğüm Sanat Duvarım çatısına gitmedi: '+JSON.stringify(r));
    if(r.cnt!==`${r.n} / 100`)fail('sayaç N / 100 değil: '+r.cnt);if(r.tiles!==r.n)fail(`duvarda tüm eserler yok: ${r.tiles}/${r.n} (kâğıt resmi dahil)`);
    if(!r.open||!r.nb||!r.task)fail('defter/haftanın görevi Sanat Duvarım altında değil: '+JSON.stringify(r));
    if(!r.half.includes('cat'))fail('yarım kalan boyama şeritte yok: '+r.half);if(age===3&&r.pc)fail('3 yaşta yüzde yazısı var');if(age===6&&!r.pc)fail('6 yaşta ilerleme yüzdesi yok');
    if(await p.$$eval('#albTop [data-at]',x=>x.length)!==2)fail('Çıkartmalarım sekmesi kayboldu');
    await p.click('#albTop [data-at="st"]');await p.waitForTimeout(300);if(!await p.isVisible('#alb')||await p.isVisible('#myArt')||await p.isVisible('#halfRow'))fail('Çıkartmalarım sekmesi ayrılmadı');
    await p.click('#albTop [data-at="art"]');await p.waitForTimeout(300);
    await p.click('#halfRow [data-half="cat"]');await p.waitForTimeout(500);if(await p.evaluate(()=>__t.scr+'|'+__t.pic.id)!=='color|cat')fail('yarım kalan kart boyamayı açmadı');
    if(await p.evaluate(()=>[...document.querySelectorAll('#atelier .at-c,#atelier [data-k],#atelier button')].some(b=>/Günlüğüm/.test(b.textContent))))fail('atölyede hâlâ Günlüğüm var');
    await p.close()}
  // 3) canlı İyilik Ağacı + rozet + görev kuşu köprüsü
  {const p=await start(5);
    await p.evaluate(()=>{__t.vtAdd('leaf','saygi','scen');__t.vtAdd('fruit','saygi','home');__t.vtAdd('flower','saygi','tale');__t.P.vtSeen=__t.P.vt.length-3;__t.save();__t.show('values',{tab:1})});await p.waitForTimeout(500);
    let r=await p.evaluate(()=>({nw:document.querySelectorAll('#vTree .vt-new').length,it:document.querySelectorAll('#vTree .vt-it').length,seen:__t.P.vtSeen,n:__t.P.vt.length}));
    if(r.nw!==3)fail('yeni öğeler açılma animasyonu almadı: '+JSON.stringify(r));if(r.seen!==r.n)fail('görülen sayısı güncellenmedi');
    await p.waitForTimeout(2500);await p.evaluate(()=>__t.renderValues());await p.waitForTimeout(200);if(await p.$$eval('#vTree .vt-new',x=>x.length))fail('ikinci açılışta öğeler yine "yeni"');
    const fl=await p.evaluate(()=>{const g=document.querySelector('#vTree .vt-flower');g.scrollIntoView({block:'center'});const q=g.getBoundingClientRect();return [q.x+q.width/2+3,q.y+q.height/2+2]});
    await p.mouse.click(fl[0],fl[1]);await p.waitForTimeout(400);
    r=await p.evaluate(()=>{const b=document.getElementById('vtBadge');return {vis:!b.hidden,t:b.textContent,sel:!!document.querySelector('#vTree .vt-flower.vt-sel')}});
    if(!r.vis||!/Saygı/.test(r.t)||!/masal/.test(r.t))fail('çiçeğe dokununca rozet çıkmadı: '+JSON.stringify(r));if(!r.sel)fail('dokunulan çiçek vurgulanmadı');
    // reduced motion: açılma yok
    await p.emulateMedia({reducedMotion:'reduce'});await p.evaluate(()=>{__t.vtAdd('leaf','sevgi','scen');__t.renderValues()});await p.waitForTimeout(200);
    if(await p.$$eval('#vTree .vt-new',x=>x.length))fail('hareket azaltmada açılma animasyonu var');await p.emulateMedia({reducedMotion:'no-preference'});
    // ekran dışı görev → kuş
    await p.evaluate(()=>{__t.P.ritD=__t.dk();__t.show('stop')});await p.waitForTimeout(500);await p.click('#msDone');await p.waitForTimeout(300);
    const bird=await p.evaluate(()=>__t.P.vt.filter(x=>x.k==='bird'&&x.src==='mission').length);if(bird!==1)fail('görev ağaca kuş kondurmadı: '+bird);
    // ertesi gün: Umi hatırlatır (bir kez)
    await p.evaluate(()=>{const P=__t.P,b=P.vt.filter(x=>x.k==='bird').pop();b.d=__t.dkOff(1);P.vtRem=null;__t.save();window.__said=[];__t.show('journey',{tab:1})});await p.waitForTimeout(3400);
    if(!(await p.evaluate(()=>window.__said.some(s=>/Dün ekran dışı görevini yaptın|Yesterday you did your mission/.test(s)))))fail('ertesi gün kuş hatırlatması yok: '+await p.evaluate(()=>window.__said.join(' | ')));
    await p.evaluate(()=>{window.__said=[];__t.renderJourney()});await p.waitForTimeout(3000);if(await p.evaluate(()=>window.__said.some(s=>/Dün ekran dışı/.test(s))))fail('hatırlatma aynı gün tekrarlandı');
    await p.close()}
  await b.close();await srv.stop();
  if(errs.length){console.error('DUVAR-AĞAÇ HATALARI:\n- '+errs.join('\n- '));process.exit(1)}console.log('duvar-agac OK: Bitti köşesi, tek Sanat Duvarım, yarım kalanlar, canlı İyilik Ağacı, görev kuşu')})().catch(e=>{console.error(e);process.exit(1)});
