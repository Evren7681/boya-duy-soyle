// Akıllı Kelime Döngüsü: Gördü → Tanıdı → Öğrendi; aynı gün iki kez ilerlemez, yanlış bir basamak indirir;
// zamanı gelen kelime oyun turlarına girer, konuşma kartında önce gelir ("dedi" düğmesi), panelde üç sütun, Umi'nin cebi.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const fs=require('fs'),vm=require('vm'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  {const c={window:{},console};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'..','kelime-dongu.js'),'utf8'),c);const W=c.window.WordLoop;
    let r=W.seen(null,100);if(W.stage(r)!==0)fail('görülen kelime "Gördü" değil');
    r=W.ok(r,100);if(W.stage(r)!==1)fail('ilk doğru "Tanıdı" değil');r=W.ok(r,100);if(W.stage(r)!==1)fail('aynı gün ikinci doğru basamak atlattı');
    r=W.ok(r,102);if(W.stage(r)!==2)fail('başka günde doğru "Öğrendi" değil');const m=W.miss(r,103);if(m.b!==r.b-1||m.d!==104)fail('yanlış bir basamak indirmedi: '+JSON.stringify(m));
    const map={a:{b:2,d:5},b:{b:0,d:4},c:{b:0,d:9},d:{b:1,d:3}};const du=W.due(map,5);if(du.join()!=='b,d,a')fail('zamanı gelenler sırası yanlış: '+du);
    if(W.pickRound(['x'],['x'],2,()=>0)!==null)fail('aynı tekrar kelimesi iki kez seçildi');if(W.pickRound(['x','y'],['x','y'],2,()=>0)!==null)fail('tur sınırı aşıldı');
    if(W.pickRound(['x'],[],2,()=>0)!=='x')fail('tekrar kelimesi seçilmedi');
    if(W.talkWords(['a','b','c'],['d','a','e'],3).join()!=='a,b,d')fail('konuşma kartı önceliği yanlış');
    const s=W.summary({a:{b:0},b:{b:1},c:{b:2,t:10},d:{b:3,t:1}},12);if(s.seen.length!==1||s.know.length!==1||s.learned.length!==2||s.week.join()!=='c')fail('özet yanlış: '+JSON.stringify(s))}
  const U=await srv.start();const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail('JS: '+e.message));
  await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,save,startRun,nextRound,loopDue,wordHit,renderTalk,dn,learn,get run(){return run},get P(){return P}}}');r.fulfill({response:res,body:t})});
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
  // boyamada görülen kelime → Gördü; yarın zamanı gelir
  const s0=await p.evaluate(()=>{__t.learn('cat');return __t.P.srs.cat});if(!s0||s0.b!==0)fail('görülen kelime tekrar listesine girmedi');
  if(await p.evaluate(()=>__t.loopDue().includes('cat')))fail('görülen kelime aynı gün tekrar geldi');
  // ertesi gün: oyun turlarına girer
  await p.evaluate(()=>{__t.P.srs={cat:{b:0,d:__t.dn()},dog:{b:1,d:__t.dn()-1,t:__t.dn()-3}};__t.save()});
  if((await p.evaluate(()=>__t.loopDue())).join()!=='cat,dog')fail('zamanı gelenler bulunamadı');
  const tws=await p.evaluate(async()=>{const out=[];for(let k=0;k<12;k++){__t.startRun('gpick');out.push(__t.run.rv.slice());}return out});
  if(!tws.some(x=>x.length))fail('tekrar kelimesi hiçbir oyun turuna girmedi');
  const got=await p.evaluate(async()=>{for(let k=0;k<20;k++){__t.startRun('gpick');await new Promise(r=>setTimeout(r,50));if(__t.run.tw)return {tw:__t.run.tw,opts:[...document.querySelectorAll('#arena [data-id]')].map(b=>b.dataset.id)}}return null});
  if(!got)fail('tur hedefi tekrar kelimesi olmadı');else if(got.opts.length&&!got.opts.includes(got.tw))fail('tekrar kelimesi seçeneklerde yok: '+JSON.stringify(got));
  // oyunda ilk denemede doğru: bir basamak; aynı gün ikinci kez: değişmez; yanlış: bir basamak geri
  const st=await p.evaluate(()=>{__t.wordHit('cat',false);const a=__t.P.srs.cat.b;__t.wordHit('cat',false);const b=__t.P.srs.cat.b;__t.wordHit('dog',false);const c=__t.P.srs.dog.b;__t.wordHit('dog',true);return [a,b,c,__t.P.srs.dog.b]});
  if(st.join()!=='1,1,2,1')fail('oyun basamakları yanlış: '+st);
  // konuşma kartı: önce zamanı gelenler, rozet ve "dedi"
  await p.evaluate(()=>{__t.P.srs={cat:{b:0,d:0},dog:{b:1,d:0,t:0}};delete __t.P.tw;__t.save();__t.show('talk')});await p.waitForTimeout(300);
  const tw=await p.$$eval('#tWords [data-tw]',x=>x.map(b=>b.dataset.tw));if(tw[0]!=='cat'&&tw[0]!=='dog')fail('konuşma kartında tekrar kelimesi önde değil: '+tw);
  if(!(await p.$('#tWords .wst')))fail('konuşma kartında basamak rozeti yok');
  await p.click('#tSaid [data-said="cat"]');await p.waitForTimeout(200);if(await p.evaluate(()=>__t.P.srs.cat.b)!==1)fail('"dedi" kelimeyi ilerletmedi');
  await p.click('#tSaid [data-said="cat"]');if(await p.evaluate(()=>__t.P.srs.cat.b)!==1)fail('"dedi" aynı gün ikinci kez saydı');
  if(!/✓/.test(await p.textContent('#tSaid [data-said="cat"]')))fail('"dedi" işaretlenmiş görünmüyor');
  // ebeveyn paneli: üç sütun
  await p.evaluate(()=>{__t.P.srs.sun={b:3,d:99,t:__t.dn()};__t.save();__t.show('parent')});await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('#pTabs [data-pt="gel"]').click());await p.waitForTimeout(200);
  if(!await p.isVisible('#pLoop'))fail('kelime yolculuğu kartı görünmüyor');const cols=await p.$$eval('#pLoop .wl-n',x=>x.map(e=>e.textContent));
  if(cols.length!==3)fail('üç sütun yok');if(!/sun/.test(await p.textContent('#pLoop')))fail('bu hafta öğrenilen kelime yok');
  // Umi'nin cebi: zamanı gelen kelime varsa günün ilk dokunuşunda gösterir, ikinci kez göstermez
  await p.evaluate(()=>{__t.P.srs={cat:{b:0,d:0}};__t.save();__t.show('journey',{tab:1})});await p.waitForTimeout(1200);
  await p.click('#wmBobo',{force:true});await p.waitForTimeout(200);if(!(await p.$('.wm-pocket')))fail('Umi cebinden kelime çıkarmadı');
  if(await p.evaluate(()=>__t.P.life.pocket)!==await p.evaluate(()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}))fail('cep günü kaydedilmedi');
  await b.close();await srv.stop();
  if(errs.length){console.error('HATA:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: kelime döngüsü (Gördü → Tanıdı → Öğrendi, aynı gün atlamaz, yanlış bir basamak), tekrar kelimeleri oyun turlarına girer, konuşma kartında önce gelir ve "dedi" ilerletir, panelde üç sütun, Umi\'nin cebi.')})();
