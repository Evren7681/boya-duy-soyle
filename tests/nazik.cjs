// Nazik oyun: yanlış kart yumuşakça yalpalar ve solar; aynı soruda 2. yanlışta doğru seçenek parlar (+ Umi gösterir);
// art arda iki görevde ipucu gerekirse sonraki görevde bir seçenek eksik gelir; 5 görevlik tur bitince yıldız adaya uçar,
// Oyun Adası'na kalıcı bir parça eklenir ve haritadaki kartta görünür.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  {const c={window:{},document:{},console};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'..','nazik.js'),'utf8'),c);const G=c.window.Gentle;
    const t=G.tracker(),k1={},k2={};if(t.miss(k1)!==1||t.miss(k1)!==2||!t.hinted(k1))fail('sayaç: 2. yanlış ipucu değil');if(t.miss(k2)!==1||t.hinted(k1))fail('sayaç: yeni soruda sıfırlanmadı');
    const cu=G.cushion();G.settle(cu,{hinted:true});if(cu.on)fail('yastık tek ipucunda açıldı');G.settle(cu,{hinted:true});if(!cu.on)fail('yastık iki ipucunda açılmadı');
    if(G.ease(cu,4)!==3||G.ease(cu,2)!==2||G.ease(cu,3,3)!==3)fail('yastık seçenek sayısı yanlış');G.settle(cu,{hinted:false,clean:true});if(cu.on)fail('yastık ilk denemede başarıyla kapanmadı');
    G.settle(cu,{hinted:true});G.settle(cu,{hinted:false,clean:false});G.settle(cu,{hinted:true});if(!cu.on)fail('yastık: ipucusuz ama yanlışlı tur sayacı sıfırladı');
    if((G.isleSvg(0).match(/isle-pc/g)||[]).length!==0||(G.isleSvg(3).match(/isle-pc/g)||[]).length!==3||(G.isleSvg(99).match(/isle-pc/g)||[]).length!==G.PIECES.length)fail('ada parça sayısı yanlış');
    if(!/isle-new/.test(G.isleSvg(2,{fresh:true})))fail('yeni parça işaretlenmedi');if(G.pieceAt(1).id!=='shell')fail('ilk parça deniz kabuğu değil');
    if(G.PIECES.some(p=>!/^[A-Z][a-z ]+!$/.test(p.en)))fail('parça adları İngilizce cümle değil')}
  const U=await srv.start();const b=await chromium.launch();
  const start=async(o={})=>{const p=await b.newPage(Object.assign({viewport:{width:390,height:844}},o));p.on('pageerror',e=>fail('JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,startRun,CUSH,get run(){return run},get P(){return P},renderWorld}}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');return p};
  const ready=p=>p.waitForFunction(()=>!document.getElementById('fun').classList.contains('listen'),null,{timeout:10000}).catch(()=>{});
  const tap=(p,sel)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return false;e.dispatchEvent(new MouseEvent('click',{bubbles:true}));return true},sel);
  // 1) Bul bakalım: yumuşak yanlış, 2. yanlışta parlama + Umi, tur sonu ada
  {const p=await start();await p.evaluate(()=>__t.startRun('find'));await p.waitForTimeout(300);await ready(p);
    const right=await p.evaluate(()=>{const q=document.getElementById('fQ').firstChild.textContent;const m=q.match(/is the (.+)\?/);return m?m[1]:''});
    const ids=await p.evaluate(()=>[...document.querySelectorAll('#arena .cd')].map(b=>({id:b.dataset.id,en:b.getAttribute('aria-label')})));
    const ans=await p.evaluate(en=>{for(const b of document.querySelectorAll('#arena .cd')){const id=b.dataset.id;const P=(typeof PICS!=='undefined'?PICS:[]).find(x=>x.id===id);if(P&&P.en===en)return id}return null},right);
    if(!ans)fail('bul bakalım: doğru seçenek bulunamadı ('+right+')');
    else{const wr=ids.map(x=>x.id).filter(x=>x!==ans);
      await tap(p,`#arena .cd[data-id="${wr[0]}"]`);await p.waitForTimeout(150);
      const s1=await p.evaluate(w=>{const b=document.querySelector(`#arena .cd[data-id="${w}"]`);return {nz:b.classList.contains('nz'),ruled:b.classList.contains('ruled'),anim:getComputedStyle(b).animationName,glow:!!document.querySelector('#arena .gl-hint')}},wr[0]);
      if(!s1.nz||!s1.ruled)fail('yanlış kart yalpalayıp solmadı');if(s1.anim!=='nzWob')fail('yanlış kart yumuşak yalpalamıyor: '+s1.anim);if(s1.glow)fail('ilk yanlışta ipucu erken geldi');
      await tap(p,`#arena .cd[data-id="${wr[1]}"]`);await p.waitForTimeout(700);
      const s2=await p.evaluate(a=>{const b=document.querySelector(`#arena .cd[data-id="${a}"]`);const bo=b.querySelector('.gl-bobo');return {g:b.classList.contains('gl-hint'),others:document.querySelectorAll('#arena .gl-hint').length,bobo:!!(bo&&bo.querySelector('svg')),sh:getComputedStyle(b).boxShadow,bv:bo?bo.getBoundingClientRect().width:0}},ans);
      if(!s2.g)fail('2. yanlışta doğru seçenek parlamadı');if(s2.others!==1)fail('birden fazla seçenek parlıyor');if(!s2.bobo||s2.bv<30)fail('Umi doğru kartı göstermiyor');if(!/255, 213, 79|rgb\(255, 2/.test(s2.sh))fail('parlama görünmüyor: '+s2.sh);
      if(!await p.evaluate(()=>__t.run.hinted))fail('tur ipucu almış sayılmadı');
      await tap(p,`#arena .cd[data-id="${ans}"]`);await p.waitForTimeout(1600);if(await p.evaluate(()=>__t.run.n)!==1)fail('doğru seçenekle görev bitmedi')}
    // tur sonu: 5. görev → ada
    await p.waitForTimeout(1900);await p.evaluate(()=>{__t.run.n=4});await ready(p);
    const ans2=await p.evaluate(()=>{const m=document.getElementById('fQ').firstChild.textContent.match(/is the (.+)\?/);if(!m)return null;for(const b of document.querySelectorAll('#arena .cd')){const x=PICS.find(q=>q.id===b.dataset.id);if(x&&x.en===m[1])return b.dataset.id}return null});
    if(!ans2)fail('5. görevde doğru seçenek yok');else{await tap(p,`#arena .cd[data-id="${ans2}"]`);await p.waitForTimeout(3100);
      const is=await p.evaluate(()=>{const f=document.querySelector('.isle-fx');return f?{t:f.textContent,pc:f.querySelectorAll('.isle-pc').length,nw:!!f.querySelector('.isle-new'),star:!!f.querySelector('.isle-star svg')}:null});
      if(!is)fail('tur sonunda ada gösterilmedi');else{if(is.pc!==1||!is.nw)fail('adaya yeni parça eklenmedi: '+JSON.stringify(is));if(!is.star)fail('yıldız adaya uçmuyor');if(!/Deniz kabuğu/.test(is.t))fail('parça adı yok: '+is.t)}
      if(await p.evaluate(()=>__t.P.isle)!==1)fail('ada ilerlemesi kaydedilmedi');
      if(await p.evaluate(()=>['win','cele'].some(id=>document.getElementById(id).classList.contains('on'))))fail('kutlama adayı beklemedi');
      await p.waitForTimeout(2000);if(await p.$('.isle-fx'))fail('ada katmanı kapanmadı');if(!await p.evaluate(()=>['win','cele'].some(id=>document.getElementById(id).classList.contains('on'))))fail('adadan sonra kutlama gelmedi');
      await p.evaluate(()=>{__t.show('journey',{tab:1});__t.renderWorld()});await p.waitForTimeout(300);
      if(!await p.$('#wMap [data-wm="games"] [data-pc="shell"]'))fail('haritadaki Oyun Adası kartında parça yok')}
    await p.close()}
  // 2) Kelime yap: yanlış harf solar ama sonradan gerekirse yine seçilebilir; 2. yanlışta sıradaki harf parlar
  {const p=await start();await p.evaluate(()=>__t.startRun('spell'));await p.waitForTimeout(300);await ready(p);
    const r=await p.evaluate(()=>{const w=[...document.querySelectorAll('#arena .slot i')].map(i=>i.textContent).join('');const tiles=[...document.querySelectorAll('#arena .tile')];
      const wrong=tiles.find(t=>t.textContent!==w[0]);if(!wrong)return {skip:1};wrong.dispatchEvent(new MouseEvent('click',{bubbles:true}));wrong.dispatchEvent(new MouseEvent('click',{bubbles:true}));
      const g=document.querySelector('#arena .tile.gl-hint');return {w,dis:wrong.classList.contains('ruled'),g:g?g.textContent:null}});
    if(!r.skip){if(r.dis)fail('kelime yap: yanlış harf kalıcı kapandı (sonra gerekebilir)');if(r.g!==r.w[0])fail('kelime yap: sıradaki harf parlamadı: '+r.g)}
    await p.close()}
  // 3) Kelime balonları: 2. yanlışta doğru balonlar parlar (Umi yok, hareketli)
  {const p=await start();await p.evaluate(()=>__t.startRun('bpop'));await p.waitForTimeout(300);await ready(p);
    for(let i=0;i<2;i++){await p.waitForFunction(()=>document.querySelector('#arena .fly:not(.is-t):not(.ruled):not(.pop)'),null,{timeout:8000}).catch(()=>{});await tap(p,'#arena .fly:not(.is-t):not(.ruled):not(.pop)');await p.waitForTimeout(100)}
    const g=await p.evaluate(()=>({g:document.querySelectorAll('#arena .fly.is-t.gl-hint').length,t:document.querySelectorAll('#arena .fly.is-t').length,bo:!!document.querySelector('#arena .gl-bobo')}));
    if(!g.t)fail('balon: hedef balon yok');else if(g.g<1)fail('balon: doğru balonlar parlamadı');if(g.bo)fail('balon: hareketli balonda Umi olmamalı');
    await p.close()}
  // 4) Görünmez yastık: art arda iki ipuçlu turdan sonra bir seçenek eksik
  {const p=await start();const r=await p.evaluate(()=>{__t.CUSH.h=2;__t.CUSH.on=true;__t.startRun('find');return document.querySelectorAll('#arena .cd').length});
    const base=await p.evaluate(()=>{__t.CUSH.h=0;__t.CUSH.on=false;__t.startRun('find');return document.querySelectorAll('#arena .cd').length});
    if(r!==Math.max(2,base-1))fail(`yastık: seçenek ${r}, normal ${base}`);await p.close()}
  // 5) Hareketler azaltılmış: yalpalama yok, parlama sabit, ada kısa sürer
  {const p=await start({reducedMotion:'reduce'});await p.evaluate(()=>__t.startRun('find'));await p.waitForTimeout(300);await ready(p);
    const r=await p.evaluate(()=>{const m=document.getElementById('fQ').firstChild.textContent.match(/is the (.+)\?/);const cs=[...document.querySelectorAll('#arena .cd')];const a=cs.find(b=>{const x=PICS.find(q=>q.id===b.dataset.id);return x&&m&&x.en===m[1]});
      const w=cs.filter(b=>b!==a);w[0].dispatchEvent(new MouseEvent('click',{bubbles:true}));const an=getComputedStyle(w[0]).animationName;w[1].dispatchEvent(new MouseEvent('click',{bubbles:true}));return {an,g:a.classList.contains('gl-hint'),ga:getComputedStyle(a).animationName}});
    if(r.an!=='none')fail('azaltılmış: yanlış kart hareket ediyor');if(!r.g)fail('azaltılmış: ipucu yok');if(r.ga!=='none')fail('azaltılmış: parlama nabız atıyor');
    await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.log('HATA:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: nazik oyun (yumuşak yanlış, 2. yanlışta ipucu + Umi, balon ipucu, kelime yap, yastık, ada büyüyor, azaltılmış hareket)')})();
