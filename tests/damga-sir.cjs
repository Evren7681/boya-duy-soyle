// Yaşayan dünya 3–4: Sihirli Damgalar (boyama + serbest çizim), Bugünün Mini Sırrı, Keşif Kavanozu, Haritada benim izim.
// Damgalar seçili renkle basılır, resimle saklanır, Geri al kaldırır, 30'da durur; 3–4 yaşta tepsi büyük.
// Sır günde bir kez bulunur, kavanoz yalnızca dolar, dünkü resim haritada küçük çerçevede görünür.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
  // ---- saf modüller ----
  {const c={window:{},console};vm.createContext(c);vm.runInContext(R('damga.js'),c);const D=c.window.Damga;
    const ks=D.STAMPS.map(s=>s.k).join(',');if(ks!=='star,heart,flower,cloud,sun,butterfly,paw,rainbow')fail('damga listesi: '+ks);
    if(!D.svg('star','#123456').includes('#123456'))fail('damga seçili renkle boyanmıyor');
    if(D.svg('rainbow','#123456').includes('#123456'))fail('gökkuşağı kendi renklerini korumalı');
    if(D.MAX!==30)fail('damga sınırı 30 olmalı');
    let L=[];for(let i=0;i<30;i++)L=D.add(L,{k:'star',x:1,y:1,s:40}).list;const r=D.add(L,{k:'star',x:1,y:1,s:40});
    if(!r.full||r.list.length!==30)fail('31. damga eklenmemeli');
    if(!(D.sizeFor(3)>D.sizeFor(5)&&D.sizeFor(5)>D.sizeFor(7)))fail('küçük yaşta damga daha büyük olmalı');
    if(D.word('butterfly')!=='butterfly')fail('damga sözcüğü');
    if(!/stp-new/.test(D.layer([{k:'star',x:10,y:10,s:40},{k:'heart',x:20,y:20,s:40}],1)))fail('yeni damga işaretlenmiyor')}
  {const c={window:{},console};vm.createContext(c);vm.runInContext(R('sir.js'),c);const S=c.window.Secret;
    if(S.ITEMS.length!==14)fail('kavanozda 14 nesne olmalı: '+S.ITEMS.length);
    for(const w of ['morning','day','evening'])if(!S.ITEMS.some(x=>x.when===w))fail('yalnız '+w+' görünen nesne yok');
    for(const it of S.ITEMS)if(!it.en||!it.tr||!it.svg||!['hop','fly','glow'].includes(it.a))fail('eksik nesne: '+it.id);
    const a=S.today('2026-12-15','p1','morning'),b2=S.today('2026-12-15','p1','morning');if(a.item.id!==b2.item.id||a.x!==b2.x)fail('aynı gün aynı sır olmalı');
    let days=new Set();for(let i=1;i<=20;i++){const t=S.today('2026-12-'+String(i).padStart(2,'0'),'p1','evening');days.add(t.item.id);if(!['any','evening'].includes(t.item.when))fail('akşam sabah nesnesi çıktı: '+t.item.id);if(!S.REGIONS.includes(t.region))fail('bölge yok')}
    for(let i=1;i<=20;i++){const k='2026-11-'+String(i).padStart(2,'0');for(const r of S.REGIONS)if(S.today(k,'p1','day',r).region===r)fail('sır Bobo\'nun bölgesine düştü')}
    if(days.size<4)fail('sır günler arasında yeterince değişmiyor');
    let j=S.jarAdd(null,'bee');if(!j.fresh||j.jar.ids.length!==1)fail('kavanoz ilk ekleme');j=S.jarAdd(j.jar,'bee');if(j.fresh||j.jar.ids.length!==1||j.jar.n!==2)fail('aynı nesne iki kez sayılmamalı');
    let J=null;for(const it of S.ITEMS)J=S.jarAdd(J&&J.jar,it.id);if(!J.full)fail('14 nesneyle kavanoz dolmalı');
    const m1=S.mark([{d:'y',t:5,fd:1}],'y',{pics:['cat']});if(!m1||m1.kind!=='art')fail('dünkü çizim izi');
    const m2=S.mark([],'y',{pics:['cat','dog']});if(!m2||m2.kind!=='pic'||m2.id!=='dog')fail('dünkü boyama izi');
    if(S.mark([],'y',{pics:[]})!==null)fail('dün bir şey yoksa iz olmamalı')}
  // ---- tarayıcı ----
  const U=await srv.start();const b=await chromium.launch();
  const start=async(age,h,o={})=>{const p=await b.newPage(Object.assign({viewport:{width:390,height:844}},o));p.on('pageerror',e=>fail('JS: '+e.message));
    if(h!=null){const t=new Date();t.setHours(h,15,0,0);await p.clock.install({time:t})}
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,renderWorld,openPic,openDraw,dkOff,dk,save,get P(){return P},get scr(){return scr}}}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');
    if(h!=null)await p.clock.runFor(1500);else await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));return p};
  const pageXY=async(p,fx,fy)=>{const r=await p.$eval('#page',e=>{const b=e.getBoundingClientRect();return [b.x,b.y,b.width,b.height]});return [r[0]+r[2]*fx,r[1]+r[3]*fy]};
  // 1) boyamada damga
  {const p=await start(5);await p.evaluate(()=>__t.openPic('cat'));await p.waitForTimeout(400);
    if(!await p.isHidden('#pStamps'))fail('damga tepsisi baştan açık');
    await p.click('#pStamp');await p.waitForTimeout(200);
    if(await p.$$eval('#pStamps [data-stk]',a=>a.length)!==8)fail('tepside 8 damga yok');
    if(!await p.isVisible('#pal'))fail('damga açıkken renk paleti görünmeli');
    await p.click('#pal button:nth-child(5)');await p.waitForTimeout(100);const col=await p.evaluate(()=>getComputedStyle(document.querySelector('#pal button:nth-child(5)')).backgroundColor);
    await p.click('#pStamps [data-stk="heart"]');const before=await p.evaluate(()=>JSON.stringify(__t.P.fills.cat||{}));
    let [x,y]=await pageXY(p,.5,.5);await p.mouse.click(x,y);await p.waitForTimeout(150);
    let st=await p.evaluate(()=>(__t.P.stamps||{}).cat||[]);if(st.length!==1||st[0].k!=='heart')fail('damga basılmadı: '+JSON.stringify(st));
    if(await p.evaluate(()=>JSON.stringify(__t.P.fills.cat||{}))!==before)fail('damga basarken alan da boyandı');
    if(!await p.$('#page .stp-layer g.stp'))fail('damga katmanda çizilmedi');
    if(!await p.$('.stp-lbl'))fail('İngilizce etiket görünmedi');else if(await p.textContent('.stp-lbl')!=='heart!')fail('etiket: '+await p.textContent('.stp-lbl'));
    if(st[0]&&!st[0].c)fail('damga rengi saklanmadı');
    await p.click('#pStamps [data-stk="rainbow"]');[x,y]=await pageXY(p,.3,.3);await p.mouse.click(x,y);await p.waitForTimeout(100);
    st=await p.evaluate(()=>__t.P.stamps.cat);if(st.length!==2||st[1].c!==null)fail('gökkuşağı renksiz saklanmalı');
    await p.click('#pUndo');await p.waitForTimeout(100);if(await p.evaluate(()=>__t.P.stamps.cat.length)!==1)fail('Geri al damgayı kaldırmadı');
    // yeniden açınca damgalar duruyor
    await p.evaluate(()=>{__t.show('journey',{tab:1});__t.openPic('cat')});await p.waitForTimeout(300);if(await p.$$eval('#page .stp-layer g.stp',a=>a.length)!==1)fail('damga resimle saklanmadı');
    if(!await p.isHidden('#pStamps'))fail('resim açılınca damga modu sıfırlanmalı');
    // sınır
    await p.evaluate(()=>{__t.P.stamps.cat=Array.from({length:30},(_,i)=>({k:'star',x:20+i*8,y:150,s:40,c:'#e53935'}));__t.save();__t.openPic('cat')});await p.waitForTimeout(300);
    await p.click('#pStamp');[x,y]=await pageXY(p,.5,.8);await p.mouse.click(x,y);await p.waitForTimeout(200);
    if(await p.evaluate(()=>__t.P.stamps.cat.length)!==30)fail('30 damgadan sonra eklenmemeli');
    const tt=await p.evaluate(()=>document.getElementById('toast')&&document.getElementById('toast').textContent||'');if(!/süslü/.test(tt))fail('sınır mesajı yok: '+tt);
    // silgi damgayı kapatır
    await p.click('#erase').catch(()=>{});await p.waitForTimeout(100);if(await p.$('#erase')&&!await p.isHidden('#pStamps'))fail('silgi açılınca damga kapanmalı');
    // serbest çizim: 8 sihirli damga önce, 5 yaşta "Daha fazla" yok
    await p.evaluate(()=>__t.openDraw('free'));await p.waitForTimeout(400);await p.click('#dwStampBtn');await p.waitForTimeout(200);
    if(await p.$$eval('#dwStamps .mg',a=>a.length)!==8)fail('serbest çizimde 8 sihirli damga yok');if(await p.$('#dwStamps .stp-more'))fail('5 yaşta Daha fazla olmamalı');
    const c0=await p.$eval('#dwC',c=>c.toDataURL());const cb=await p.$eval('#dwC',e=>{const b=e.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]});
    await p.click('#dwStamps [data-st="m:star"]');{const q=await p.$eval('#dwC',e=>{e.scrollIntoView({block:'center'});const b=e.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]});cb[0]=q[0];cb[1]=q[1]}await p.mouse.click(cb[0],cb[1]);await p.waitForTimeout(500);
    if(await p.$eval('#dwC',c=>c.toDataURL())===c0)fail('serbest çizimde damga basılmadı');
    await p.close()}
  // 3–4 yaş büyük tepsi; 6 yaşta "Daha fazla"
  {const p=await start(3);await p.evaluate(()=>__t.openPic('cat'));await p.waitForTimeout(300);await p.click('#pStamp');
    if(!await p.$('#pStamps.big'))fail('3 yaşta damga tepsisi büyük değil');
    await p.click('#pStamps [data-stk="star"]');let [x,y]=await pageXY(p,.5,.5);await p.mouse.click(x,y);
    const s=await p.evaluate(()=>__t.P.stamps.cat[0].s);if(s<60)fail('3 yaşta damga büyük olmalı: '+s);
    await p.evaluate(()=>__t.openDraw('free'));await p.waitForTimeout(300);await p.click('#dwStampBtn');if(!await p.$('#dwStamps.big'))fail('3 yaşta çizim tepsisi büyük değil');await p.close()}
  {const p=await start(7);await p.evaluate(()=>__t.openDraw('free'));await p.waitForTimeout(300);await p.click('#dwStampBtn');
    if(!await p.$('#dwStamps .stp-more'))fail('6+ yaşta Daha fazla yok');else{await p.click('#dwStamps .stp-more');if(await p.$$eval('#dwStamps button[data-st]:not(.mg)',a=>a.length)<10)fail('Daha fazla resim damgalarını açmadı')}
    await p.close()}
  // 2) haritada mini sır + kavanoz
  for(const [h,tod] of [[8,'morning'],[20,'evening']]){const p=await start(5,h);await p.evaluate(()=>{__t.show('journey',{tab:1});__t.renderWorld()});await p.clock.runFor(800);
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));
    const sec=await p.$('#wmSec');if(!sec){fail(tod+': haritada sır yok');await p.close();continue}
    const id=await sec.getAttribute('data-sec');const when=await p.evaluate(i=>Secret.byId(i).when,id);if(!['any',tod].includes(when))fail(`${tod}: yanlış dönem nesnesi ${id}`);
    const tr=await sec.evaluate(e=>e.style.transform);if(!/translate\(/.test(tr))fail('sır yerleştirilmedi');
    const box=await sec.boundingBox();if(!box||box.width<44)fail('sır dokunma alanı küçük: '+JSON.stringify(box));
    await sec.click();await p.clock.runFor(1200);
    const r=await p.evaluate(()=>({f:__t.P.secF,d:__t.dk(),j:__t.P.jar,l:document.querySelector('.wm-sec-l')&&document.querySelector('.wm-sec-l').textContent}));
    if(r.f!==r.d)fail('sır bulundu olarak işaretlenmedi');if(!r.j||!r.j.ids.includes(id))fail('kavanoza eklenmedi');
    const en=await p.evaluate(i=>Secret.byId(i).en,id);if(!r.l||!r.l.includes(en))fail('İngilizce adı görünmedi: '+r.l);
    await p.clock.runFor(2500);
    await p.evaluate(()=>__t.renderWorld());await p.clock.runFor(500);if(await p.$('#wmSec'))fail('bulunan sır aynı gün yeniden çıktı');
    if(await p.textContent('#wmJar b')!=='1')fail('kavanoz sayısı');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));
    await p.click('#wmJar');await p.clock.runFor(300);
    const g=await p.evaluate(()=>({all:document.querySelectorAll('#jrBox .jar-g > *').length,f:document.querySelectorAll('#jrBox .jar-g [data-jit]').length}));
    if(g.all!==14||g.f!==1)fail('kavanoz penceresi: '+JSON.stringify(g));
    // geri sayım/kaçırma dili yok
    const txt=await p.textContent('#jrBox');if(/kaçırdın|kaldı|seri|gün sonra/i.test(txt))fail('kavanozda baskı dili: '+txt);
    await p.close()}
  // 3) haritada benim izim
  {const p=await start(5);await p.evaluate(()=>{__t.show('journey',{tab:1});__t.renderWorld()});await p.waitForTimeout(500);
    if(await p.$('#wmMark'))fail('dün bir şey yokken iz görünmemeli');
    await p.evaluate(()=>{const P=__t.P,y=__t.dkOff(1);P.days[y]=P.days[y]||{sec:0,wins:0,col:1,drw:0,lis:0,words:[]};P.days[y].pics=['cat'];P.fills.cat={};__t.save();__t.renderWorld()});await p.waitForTimeout(700);
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));
    const mk=await p.$('#wmMark');if(!mk)fail('dünkü resim haritada yok');else{
      const ov=await p.evaluate(()=>{const a=document.getElementById('wmMark').getBoundingClientRect(),c=document.querySelector('.wm-p').getBoundingClientRect();return a.bottom<=c.top+4});if(!ov)fail('dünkü resim kartların üstüne taşıyor');
      await mk.click();await p.waitForTimeout(400);if(!await p.$('#jrBox .mk-pop svg, #jrBox .mk-pop img'))fail('dünkü resim büyümedi')}
    await p.close()}
  // 4) askı bölge başlığını kapatmıyor
  {const p=await start(4);await p.evaluate(()=>{__t.show('journey',{tab:1});__t.renderWorld()});await p.waitForTimeout(1200);
    const o=await p.evaluate(()=>{const h=document.getElementById('jrDolap').getBoundingClientRect();return [...document.querySelectorAll('.wm-p b')].some(b=>{const r=b.getBoundingClientRect();return h.bottom>r.top+2&&h.top<r.bottom&&h.right>r.left&&h.left<r.right})});
    if(o)fail('dolap askısı bölge başlığının üstünde');await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.log('✗ damga-sir:\n  '+errs.join('\n  '));process.exit(1)}console.log('✓ damga-sir: damgalar, mini sır, kavanoz, dünkü iz, askı')})();
