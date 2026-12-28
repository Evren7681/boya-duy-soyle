// Sprint 24 (O1 · H1 · gök · A · B): Keşif odalarında 9 yeni mini oyun (101–109), ebeveyn "Haftanın kartları" sekmeleri (tren/marangoz/yaprak),
// Sprint 26: ebeveyn Özet kartları katlanır; ebeveyn bu bölümleri daha önce açmış gibi (localStorage bds_pkat) panel açılır. Kontroller aynı.
// uyku göğünde haftanın bütün takımyıldızları, oda bitince kelime Kelime Rafım'a (wctx 'oyun') ve akşam sohbet sorusuna (Kasaba Günlüğü k:'oda').
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const U=await srv.start();const b=await chromium.launch();
  const kapat=p=>E(p,()=>{const o=document.getElementById('k3Oda');if(o){o.classList.remove('on');o.innerHTML=''}});
  const hazirla=async p=>{await E(p,()=>{pk2();return pk4()});await p.waitForFunction(()=>window.BDS_PACK109&&window.BDS_PACK101,null,{timeout:30000});
    await kapat(p);await E(p,()=>__t.show('games'));await p.waitForSelector('#k3OdaGo',{timeout:15000,state:'attached'});await E(p,()=>document.getElementById('k3OdaGo').click());await W(p,300)};
  const odaya=async(p,k)=>{await E(p,k=>{const q=s=>document.querySelector(s);const bk=q('[data-k3odageri]');if(bk)bk.click();if(!q(`#k3Oda [data-k3oda="${k}"]`)){const gb=q('[data-k3grupgeri]');if(gb)gb.click();q(`#k3Oda [data-k3odalar*=",${k},"]`).click()}q(`#k3Oda [data-k3oda="${k}"]`).click()},k);await W(p,300);
    if(!(await p.$('#k3Oyun #k3MgSahne svg')))fail(k+': oyun sahnesi yok')};
  const tik=async(p,sel)=>{await E(p,s=>document.querySelector(s).click(),sel);await W(p,110)};
  const yildiz=p=>E(p,()=>window.BDS_APP.P.stars);
  const mgSz=async(p,n)=>{const z=await E(p,()=>Math.min(...[...document.querySelectorAll('#k3Oyun [data-mg]')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(z<96)fail(n+': oyun düğmesi küçük '+z)};
  const oyna=async(p,n,f)=>{await odaya(p,n);await mgSz(p,n);const y0=await yildiz(p);await f();if(await yildiz(p)!==y0+1)fail(n+': bitince yıldız yok')};
  const p=await open({b,U,errs,age:6,noHide:true});await hazirla(p);
  if(!/22 mini oyun/.test(await E(p,()=>document.getElementById('k3OdaGo').textContent)))fail('Oyunlar kartında mini oyun sayısı 22 değil');
  await oyna(p,101,async()=>{for(let i=0;i<4;i++)await tik(p,'#k3Oyun [data-mg="it"]')});
  await oyna(p,102,async()=>{await open.clr(p);await tik(p,'#k3Oyun [data-mg="patlat"]');if(!/blow a bubble first/i.test(await open.said(p)))fail('baloncuk: üflemeden patlatınca ipucu yok');
    for(let i=0;i<5;i++){await tik(p,'#k3Oyun [data-mg="ufle"]');await tik(p,'#k3Oyun [data-mg="patlat"]')}});
  await oyna(p,103,async()=>{const st=await E(p,()=>[...document.querySelectorAll('#k3Oyun [data-mg="stop"]')].map(x=>x.dataset.v));for(const v of st)await tik(p,`#k3Oyun [data-mg="stop"][data-v="${v}"]`)});
  await oyna(p,104,async()=>{await p.waitForFunction(()=>window.BDS_MG&&BDS_MG()&&BDS_MG().G,null,{timeout:8000}).catch(()=>{});/* Sprint 36: oyun başlamadan okuma (yük altında) */const sip=await E(p,()=>BDS_MG().G.sip.slice());if(sip.length!==3)fail('dondurma: 6 yaşta sipariş 3 top değil: '+sip.length);
    const yan=await E(p,s=>BDS_PACK104.ICE_CREAM_FLAVORS_4.find(x=>x.id!==s).id,sip[0]);const y1=await yildiz(p);await open.clr(p);await tik(p,`#k3Oyun [data-mg="tat"][data-v="${yan}"]`);
    if(!/Let us find/i.test(await open.said(p)))fail('dondurma: yanlış tatta ipucu yok');if(await yildiz(p)!==y1)fail('dondurma: yanlışta yıldız');
    for(const v of sip)await tik(p,`#k3Oyun [data-mg="tat"][data-v="${v}"]`)});
  await oyna(p,105,async()=>{const L=await E(p,()=>BDS_PACK105.LIGHT_PALETTES_4.map(x=>x.id));for(const v of L){await tik(p,`#k3Oyun [data-mg="pal"][data-v="${v}"]`);await tik(p,'#k3Oyun [data-mg="cevir"]')}});
  await oyna(p,106,async()=>{const T=await E(p,()=>BDS_PACK106.CRAFT_TOOLS_4.slice().sort((a,b)=>a.step-b.step).map(x=>x.id));const y1=await yildiz(p);await open.clr(p);await tik(p,`#k3Oyun [data-mg="alet"][data-v="${T[2]}"]`);
    if(!/First/i.test(await open.said(p)))fail('marangoz: yanlış alette ipucu yok');if(await yildiz(p)!==y1)fail('marangoz: yanlışta yıldız');for(const v of T)await tik(p,`#k3Oyun [data-mg="alet"][data-v="${v}"]`)});
  await oyna(p,107,async()=>{for(const v of ['gentle_droplet','clear_brook','joyful_cascade']){await tik(p,`#k3Oyun [data-mg="flow"][data-v="${v}"]`);await tik(p,'#k3Oyun [data-mg="dondur"]')}});
  await oyna(p,108,async()=>{await p.waitForFunction(()=>window.BDS_MG&&BDS_MG()&&BDS_MG().G,null,{timeout:8000}).catch(()=>{});/* Sprint 36: oyun başlamadan okuma (yük altında) */const seq=await E(p,()=>BDS_MG().G.seq.slice());if(seq.length!==3)fail('çan: 6 yaşta ezgi 3 nota değil');const yan=(seq[0]+1)%4;
    for(let i=0;i<2;i++){await open.clr(p);await tik(p,`#k3Oyun [data-mg="boru"][data-v="${yan}"]`);if(!/Listen again/i.test(await open.said(p)))fail('çan: yanlışta yeniden dinletmiyor')}
    if(!(await p.$(`#k3Oyun .k3-ipucu[data-v="${seq[0]}"]`)))fail('çan: iki yanlıştan sonra doğru boru parlamıyor');await W(p,2600);
    for(const v of seq)await tik(p,`#k3Oyun [data-mg="boru"][data-v="${v}"]`)});
  await oyna(p,109,async()=>{await open.clr(p);await tik(p,'#k3Oyun [data-mg="damga"]');if(!/press more leaves|one more leaf/i.test(await open.said(p)))fail('yaprak: erken damgada ipucu yok');
    const L=await E(p,()=>BDS_PACK109.BOTANICAL_LEAVES_4.map(x=>x.id));for(const v of L.slice(0,3))await tik(p,`#k3Oyun [data-mg="yaprak"][data-v="${v}"]`);await tik(p,'#k3Oyun [data-mg="damga"]')});
  // kayıtlar: ebeveyn kartları, kelime rafı, akşam sohbet sorusu
  const A=await E(p,()=>{const a=BDS_APP.P.at24||{};return {tr:(a.tr||[]).length,mr:(a.mr||[]).length,yp:(a.yp||[]).length,yl:((a.yp||[])[0]||{}).lv}});
  if(A.tr!==1||A.mr!==1||A.yp!==1)fail('kart kayıtları yanlış: '+JSON.stringify(A));if(!A.yl||A.yl.length!==3)fail('yaprak sayfasında 3 yaprak yok');
  const wc=await E(p,()=>{const w=BDS_APP.P.wctx||{};return ['train','icecream','leaf','duck'].filter(k=>!(w[k]&&w[k].oyun))});if(wc.length)fail('kelime rafına geçmeyen oda kelimeleri: '+wc);
  await p.waitForFunction(()=>window.BDS_GUN,null,{timeout:10000}).catch(()=>{});
  const gn=await E(p,()=>window.BDS_GUN?BDS_GUN.today().filter(x=>x.k==='oda').map(x=>x.tr):[]);if(!gn.includes('yaprak defteri'))fail('oda anısı Kasaba Günlüğü\'ne yazılmadı: '+gn);
  await kapat(p);await E(p,()=>{localStorage.setItem('bds_pkat',JSON.stringify({pGun:1,pKamp:1,pHafta:1,pMail:1,pRo:1,pAy:1}));__t.show('parent')});await p.waitForSelector('#pKamp .pk-sek',{timeout:8000}).catch(()=>fail('kart sekmeleri yok'));
  const sek=await E(p,()=>[...document.querySelectorAll('#pKamp [data-pkt]')].map(x=>x.dataset.pkt));if(sek.join()!=='tren,marangoz,yaprak')fail('sekmeler yanlış: '+sek);
  if(!/Bugün yaprak defteri oyununu oynadın|yaprak/.test(await p.textContent('#pGun').catch(()=>'')))fail('sohbet sorusu oda oyunundan gelmedi');
  if(!/Yarın dışarıda hangi yaprakları/.test(await p.textContent('#pGun').catch(()=>'')))fail('oda sorusu (BDS_ODA_Q) kullanılmadı');
  await p.click('#pKamp [data-pkt="tren"]');await W(p,400);if(!(await p.$('#pKamp .pk-kart svg')))fail('tren bileti çizilmedi');
  const nm=await E(p,()=>profiles.find(x=>x.id===pid).name);if(!(await p.innerHTML('#pKamp .pk-kart')).includes(nm))fail('bilette çocuğun adı yok');
  {const dl=p.waitForEvent('download',{timeout:8000}).catch(()=>null);await p.click('#pkPng');const d=await dl;if(!d||!/^yildiz-treni-/.test(d.suggestedFilename()))fail('tren bileti indirilmedi')}
  for(const k of ['marangoz','yaprak']){await p.click(`#pKamp [data-pkt="${k}"]`);await W(p,300);if(!(await p.$('#pKamp .pk-kart svg')))fail(k+' kartı çizilmedi')}
  // gök dolsun: haftanın iki takımyıldızı
  await E(p,()=>{const P=BDS_APP.P;P.at23={cs:[{c:'little_bear',g:'warm_cocoa',d:__t.dk(),t:Date.now()-5000},{c:'kite_star',g:'firefly_lantern',d:__t.dk(),t:Date.now()}]};__t.save();__t.show('stop')});
  await p.waitForSelector('#stopSky.cok',{timeout:8000}).catch(()=>fail('gökte iki takımyıldız yok'));
  if(await p.$('#stopSky')){const t=await p.textContent('#stopSky');if(!/Küçük Ayı/.test(t)||!/Uçurtma Yıldızı/.test(t))fail('gökte adlar yok: '+t);
    if(await E(p,()=>document.querySelectorAll('#stopSky .sky-c').length)!==2)fail('gökte iki grup yok');
    await open.clr(p);await p.click('#stopSky');await p.waitForFunction(()=>/Little Bear.*Sky Kite Star|Küçük Ayı, Uçurtma Yıldızı/.test(window.__said.join(' ')),null,{timeout:4000}).catch(()=>fail('gökte Umi adları söylemedi'))}
  await p.close();
  // 3–4 yaş: dondurma tek top, çan iki nota, yaprak iki yaprak
  const q=await open({b,U,errs,age:4,noHide:true});await hazirla(q);
  await odaya(q,104);await mgSz(q,'104/3-4');if(await E(q,()=>BDS_MG().G.sip.length)!==1)fail('3–4 yaş dondurma siparişi tek top değil');
  await odaya(q,108);if(await E(q,()=>BDS_MG().G.seq.length)!==2)fail('3–4 yaş ezgi iki nota değil');
  await oyna(q,109,async()=>{const L=await E(q,()=>BDS_PACK109.BOTANICAL_LEAVES_4.map(x=>x.id));for(const v of L.slice(0,2))await tik(q,`#k3Oyun [data-mg="yaprak"][data-v="${v}"]`);await tik(q,'#k3Oyun [data-mg="damga"]')});
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye24:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye24: tamam')})().catch(e=>{console.error(e);process.exit(1)});
