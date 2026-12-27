// Sprint 30 (K1 · 2 · 3 · A · B): sevilen kahraman ana ekrandaki oda önerisinde çağırır (#hubOda.fav .ho-fav), boyanınca boyama kartı "You painted…" olur
// ve ertesi gün çıkmaz, 5–7 yaşta Serbest çizde "Draw a hat for the fox!" (#dwGift → kahraman tuvale, eser Sanat Duvarı'na kahramanın adıyla),
// ebeveyn "Bu hafta" kutusunda akşam oyunu satırı. Kod düzeni: masal motoru masal-ekran.js'te; app-ilk.json onun da güncel ölçümünü taşır.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path'),crypto=require('crypto');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  {const R=path.join(__dirname,'..'),J=JSON.parse(fs.readFileSync(path.join(R,'app-ilk.json'),'utf8')),m=fs.readFileSync(path.join(R,'masal-ekran.js'),'utf8'),a=fs.readFileSync(path.join(R,'app.js'),'utf8');
    if(!J.ek||!J.ek['masal-ekran.js']||J.ek['masal-ekran.js'].md5!==crypto.createHash('md5').update(m).digest('hex'))fail('app-ilk.json masal-ekran.js için güncel değil: npm run js-ilk');
    if(/\nfunction openTale\(|\nfunction finishTale\(/.test(a))fail('masal motoru hâlâ app.js içinde');if(!/\nfunction openTale\(/.test(m)||!/\nfunction finishTale\(/.test(m))fail('masal-ekran.js masal motorunu taşımıyor');
    // Bekçi (Sprint 30'da yakalanan hata): app.js yüklenirken masal-ekran.js henüz yoktur. app.js o dosyanın adlarından yalnız ekran açılınca / dokununca çalışanları kullanabilir;
    // yeni bir ad gerekiyorsa ya yardımcıyı app.js'te tut (tpic, bgSvg gibi) ya da yalnız açılıştan sonra çalıştığından emin olup buraya ekle.
    {const IZIN=['renderTales','renderNarrate','openTale','taleCard','nextTale'];const ad=[...m.matchAll(/^(?:async\s+)?(?:function|const|let)\s+([A-Za-z_$][\w$]*)/gm)].map(x=>x[1]);
      const yasak=ad.filter(n=>!IZIN.includes(n)&&new RegExp('(^|[^\\w$.])'+n.replace(/\$/g,'\\$')+'(?![\\w$])(?!\\s*:)').test(a));/* nesne alanı (wordTr: …, .wordTr) sayılmaz */if(yasak.length)fail('app.js masal-ekran.js adlarını kullanıyor (açılışta tanımsız olabilir): '+yasak.join(', '))}
    if(!/<script src="app.js"><\/script>\s*<script src="masal-ekran.js"><\/script>/.test(fs.readFileSync(path.join(R,'index.html'),'utf8')))fail('masal-ekran.js app.js\'in hemen arkasında yüklenmiyor')}
  const U=await srv.start();const b=await chromium.launch();
  const boy=(p,s)=>E(p,q=>{const r=document.querySelector(q).getBoundingClientRect();return Math.min(r.width,r.height)},s);
  const fav=p=>E(p,async()=>{await BDS_GEC.ready;const P=BDS_APP.P,d=__t.dk();P.at27={fav:{id:'fox',d},sec:[{id:'fox',d},{id:'fox',d}]};__t.save()});
  // seçim yokken oda kartı süslenmez
  {const p=await open({b,U,errs,age:6,noHide:true});await E(p,()=>BDS_GEC.ready);await E(p,()=>__t.show('hub'));await p.waitForSelector('#hubOda',{timeout:8000}).catch(()=>fail('ana ekranda oda önerisi yok'));await W(p,300);
    if(await p.$('#hubOda .ho-fav'))fail('seçim yokken oda kartında kahraman var');await p.close()}
  for(const age of [6,4]){const p=await open({b,U,errs,age,noHide:true});await fav(p);
    // K1
    await E(p,()=>__t.show('hub'));await p.waitForSelector('#hubOda.fav .ho-fav',{timeout:8000}).catch(()=>fail(age+' yaş: oda önerisinde kahraman yok'));
    if(await p.$('#hubOda.fav')){if(await boy(p,'#hubOda')<96)fail(age+' yaş: oda kartı küçük');const t=await E(p,()=>document.getElementById('hubOda').getAttribute('aria-label'));if(!/tilki seni çağırıyor/.test(t))fail(age+' yaş: oda kartı adı: '+t);
      await open.clr(p);await p.click('#hubOda');await W(p,1500);if(!/fox wants to play/.test(await open.said(p)))fail(age+' yaş: odada kahraman çağırmadı');if(!(await p.$('#k3Oda.on')))fail(age+' yaş: oda açılmadı')}
    // 3
    await E(p,()=>{const o=document.getElementById('k3Oda');if(o){o.classList.remove('on');o.innerHTML=''}__t.P.done.push('fox');__t.save();__t.show('home')});
    await p.waitForSelector('#favBoya.done',{timeout:6000}).catch(()=>fail(age+' yaş: boyandıktan sonra kart değişmedi'));if(await p.$('#favBoya.done')&&!/You painted the fox/.test(await p.textContent('#favBoya')))fail(age+' yaş: boyandı metni yok');
    await E(p,()=>{__t.P.at29.by.d='2000-1-1';__t.save();__t.show('color');__t.show('home')});await W(p,400);if(await p.$('#favBoya'))fail(age+' yaş: boyanmış resim ertesi gün yine önerildi');
    // A
    await E(p,()=>openDraw('free'));await W(p,500);
    if(age===4){if(await p.$('#dwGift'))fail('3–4 yaşta hediye çiz kartı çıktı')}
    else{await p.waitForSelector('#dwGift',{timeout:5000}).catch(()=>fail('Serbest çizde hediye çiz kartı yok'));
      if(await p.$('#dwGift')){if(await boy(p,'#dwGift')<96)fail('hediye kartı küçük');if(!/Draw a .+ for the fox!/.test(await p.textContent('#dwGift')))fail('hediye kartı metni yok');
        await open.clr(p);await p.click('#dwGift');await p.waitForFunction(()=>BDS_AT29.gift(),null,{timeout:5000}).catch(()=>fail('hediye çizimi başlamadı'));
        const dolu=await E(p,()=>{const c=document.getElementById('dwC'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=16)if(d[i]>0)n++;return n});if(dolu<200)fail('kahraman tuvale konmadı');
        await W(p,500);/* Umi önce Türkçe, sonra İngilizce söyler */if(!/for the fox/.test(await open.said(p)))fail('Umi hediye fikrini söylemedi');
        await open.clr(p);const n0=await E(p,()=>(__t.P.at29.hd||[]).length);await E(p,()=>saveDrawing(true));await W(p,900);
        if(await E(p,()=>(__t.P.at29.hd||[]).length)!==n0+1)fail('hediye kaydedilmedi');if(!/lovely gift for the fox/.test(await open.said(p)))fail('kayıtta Umi teşekkür etmedi');if(await E(p,()=>BDS_AT29.gift()))fail('hediye kipi kapanmadı')}}
    // B
    if(age===6){await E(p,()=>{localStorage.setItem('bds_pkat',JSON.stringify({pGun:1}));__t.show('parent')});await p.waitForSelector('#pBuHafta .pbh-oyun',{timeout:8000}).catch(()=>fail('ebeveyn akşam oyunu satırı yok'));
      if(await p.$('#pBuHafta .pbh-oyun')){const t=await p.textContent('#pBuHafta .pbh-oyun');if(!/tilki/.test(t)||!/"fox"/.test(t))fail('akşam oyunu metni: '+t)}}
    await p.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye30:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye30: tamam')})().catch(e=>{console.error(e);process.exit(1)});
