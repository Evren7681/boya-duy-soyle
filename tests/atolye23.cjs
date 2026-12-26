// Sprint 23 (K1 · H1 · A · B): Keşif odalarında üç yeni mini oyun (110 Uçurtma: üç rüzgâr, 111 Kâğıt Tekne: dört durak, 112 Yıldızlı Kamp: takımyıldız birleştirme),
// Sprint 26: ebeveyn Özet kartları katlanır; ebeveyn bu bölümleri daha önce açmış gibi (localStorage bds_pkat) panel açılır. Kontroller aynı.
// kardeşin teknesi derede, ebeveyn panelinde Yıldızlı Kamp hatıra kartı (#pKamp), uyku ekranında çocuğun takımyıldızı (#stopSky).
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const U=await srv.start();const b=await chromium.launch();
  const hazirla=async p=>{await E(p,()=>{pk2();return pk4()});await p.waitForFunction(()=>window.BDS_PACK112&&window.BDS_PACK110,null,{timeout:30000});
    await E(p,()=>{const o=document.getElementById('k3Oda');if(o){o.classList.remove('on');o.innerHTML=''}__t.show('games')});await p.waitForSelector('#k3OdaGo',{timeout:15000,state:'attached'});await E(p,()=>document.getElementById('k3OdaGo').click());await W(p,300)};
  const odaya=async(p,k)=>{await E(p,k=>{const q=s=>document.querySelector(s);const bk=q('[data-k3odageri]');if(bk)bk.click();if(!q(`#k3Oda [data-k3oda="${k}"]`)){const gb=q('[data-k3grupgeri]');if(gb)gb.click();q(`#k3Oda [data-k3odalar*=",${k},"]`).click()}q(`#k3Oda [data-k3oda="${k}"]`).click()},k);await W(p,300);
    if(!(await p.$('#k3Oyun #k3MgSahne svg')))fail(k+': oyun sahnesi yok')};
  const tik=async(p,sel)=>{await E(p,s=>document.querySelector(s).click(),sel);await W(p,120)};
  const yildiz=p=>E(p,()=>window.BDS_APP.P.stars);
  const mgSz=async(p,n)=>{const z=await E(p,()=>Math.min(...[...document.querySelectorAll('#k3Oyun [data-mg]')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(z<96)fail(n+': oyun düğmesi küçük '+z)};
  // ---------- 5–7 yaş ----------
  const p=await open({b,U,errs,age:6,noHide:true});await hazirla(p);
  // boş durum: kart ipucu, uyku göğü yok
  await E(p,()=>{const o=document.getElementById('k3Oda');if(o){o.classList.remove('on');o.innerHTML=''}localStorage.setItem('bds_pkat',JSON.stringify({pGun:1,pKamp:1,pHafta:1,pMail:1,pRo:1,pAy:1}));__t.show('parent')});await p.waitForSelector('#pKamp',{timeout:8000}).catch(()=>fail('ebeveyn kamp kartı yok'));
  if(await p.$('#pKamp svg'))fail('kamp yokken kart çizildi');if(!/takımyıldız birleştirince/.test(await p.textContent('#pKamp').catch(()=>'')))fail('boş kart ipucu yok');
  await E(p,()=>__t.show('stop'));await W(p,600);if(await p.$('#stopSky'))fail('kamp yokken uyku göğü çıktı');
  await hazirla(p);
  // 110 uçurtma: üç rüzgârda uç → yıldız
  await odaya(p,110);await mgSz(p,110);let y0=await yildiz(p);const s0=await p.innerHTML('#k3MgSahne');
  await tik(p,'#k3Oyun [data-mg="wind"][data-v="high_wind"]');if(s0===await p.innerHTML('#k3MgSahne'))fail('uçurtma: rüzgâr sahneyi değiştirmedi');
  await open.clr(p);await tik(p,'#k3Oyun [data-mg="fly"]');if(!/So high/i.test(await open.said(p)))fail('uçurtma: yüksek rüzgârda kelime yok');if(await yildiz(p)!==y0)fail('uçurtma: tek uçuşta yıldız');
  await tik(p,'#k3Oyun [data-mg="wind"][data-v="gentle_breeze"]');await tik(p,'#k3Oyun [data-mg="fly"]');await tik(p,'#k3Oyun [data-mg="wind"][data-v="cheerful_gust"]');await tik(p,'#k3Oyun [data-mg="fly"]');
  if(await yildiz(p)!==y0+1)fail('uçurtma: üç rüzgârdan sonra yıldız yok');
  // 111 tekne: dört durak → yıldız, tekne kaydı
  await odaya(p,111);await mgSz(p,111);y0=await yildiz(p);if(await p.$('#k3Oyun .k3-sib'))fail('kardeş yokken kardeş teknesi çıktı');
  const st=await E(p,()=>[...document.querySelectorAll('#k3Oyun [data-mg="stop"]')].map(x=>x.dataset.v));if(st.length!==4)fail('tekne: 4 durak yok');
  await tik(p,'#k3Oyun [data-mg="boat"][data-v="golden_ship"]');for(const v of st)await tik(p,`#k3Oyun [data-mg="stop"][data-v="${v}"]`);
  if(await yildiz(p)!==y0+1)fail('tekne: dört durakta yıldız yok');
  const bt=await E(p,()=>JSON.parse(localStorage.getItem('bds_boats')||'{}')[pid]);if(!bt||bt.b!=='golden_ship')fail('tekne kaydı yok: '+JSON.stringify(bt));
  // B kardeşin teknesi
  await E(p,()=>{const L=JSON.parse(localStorage.getItem('bds_boats')||'{}');L.kardes1={b:'lily_raft',d:__t.dk(),n:'Ada'};localStorage.setItem('bds_boats',JSON.stringify(L))});
  await odaya(p,111);if(!(await p.$('#k3Oyun .k3-sib')))fail('kardeşin teknesi yok');else{await open.clr(p);await tik(p,'#k3Oyun .k3-sib');await p.waitForFunction(()=>/Ada sailed|Ada bu tekneyle/.test(window.__said.join(' ')),null,{timeout:4000}).catch(()=>fail('kardeş teknesinde Umi söylemedi'))}
  // 112 kamp: parlayan yıldızlara dokun → takımyıldız → yıldız + kayıt
  await odaya(p,112);await mgSz(p,112);y0=await yildiz(p);await tik(p,'#k3Oyun [data-mg="cons"][data-v="kite_star"]');await tik(p,'#k3Oyun [data-mg="gear"][data-v="warm_cocoa"]');
  if(await p.$('#k3Oyun .k3-gokb'))fail('5–7 yaşta bütün gök tek düğme olmamalı');
  for(let i=0;i<4;i++){if(!(await p.$('#k3Oyun .k3-yd'))){fail('kamp: parlayan yıldız yok ('+i+')');break}await tik(p,'#k3Oyun .k3-yd')}
  if(await yildiz(p)!==y0+1)fail('kamp: takımyıldız bitince yıldız yok');if(await p.$('#k3Oyun .k3-yd'))fail('kamp: bitince yıldız düğmesi kalmamalı');
  const lines=await E(p,()=>document.querySelectorAll('#k3Oyun .k3-gok line').length);if(lines!==4)fail('kamp: kapalı şekilde 4 çizgi yok: '+lines);
  const cs=await E(p,()=>BDS_APP.P.at23&&BDS_APP.P.at23.cs);if(!cs||cs.length!==1||cs[0].c!=='kite_star'||cs[0].g!=='warm_cocoa')fail('kamp kaydı yanlış: '+JSON.stringify(cs));
  // H1 ebeveyn kartı
  await E(p,()=>{document.getElementById('k3Oda').classList.remove('on');localStorage.setItem('bds_pkat',JSON.stringify({pGun:1,pKamp:1,pHafta:1,pMail:1,pRo:1,pAy:1}));__t.show('parent')});await p.waitForSelector('#pKamp svg',{timeout:8000}).catch(()=>fail('ebeveyn kartı çizilmedi'));
  if(await p.$('#pKamp svg')){const nm=await E(p,()=>profiles.find(x=>x.id===pid).name);if(!(await p.innerHTML('#pKamp')).includes(nm))fail('kartta çocuğun adı yok');
    if(!(await p.$('#pkPrint'))||!(await p.$('#pkPng')))fail('yazdır/kaydet düğmeleri yok');
    const dl=p.waitForEvent('download',{timeout:8000}).catch(()=>null);await p.click('#pkPng');const d=await dl;if(!d||!/yildizli-kamp-/.test(d.suggestedFilename()))fail('kart resmi indirilmedi')}
  // A uyku göğü
  await E(p,()=>__t.show('stop'));await p.waitForSelector('#stopSky',{timeout:8000}).catch(()=>fail('uyku göğü yok'));
  if(await p.$('#stopSky')){const h=await E(p,()=>document.getElementById('stopSky').getBoundingClientRect().height);if(h<96)fail('uyku göğü küçük '+h);
    if(!/Uçurtma Yıldızı/.test(await p.textContent('#stopSky')))fail('uyku göğünde takımyıldız adı yok');
    if(await E(p,()=>getComputedStyle(document.getElementById('stopSky')).display==='none'))fail('uyku göğü ritüelde gizli');
    await open.clr(p);await p.click('#stopSky');await p.waitForFunction(()=>/These are your stars|senin yıldızların/.test(window.__said.join(' ')),null,{timeout:4000}).catch(()=>fail('uyku göğünde Umi söylemedi'))}
  await p.close();
  // ---------- 3–4 yaş: bütün gök tek düğme ----------
  const q=await open({b,U,errs,age:4,noHide:true});await hazirla(q);await odaya(q,112);await mgSz(q,'112/3-4');
  if(!(await q.$('#k3Oyun .k3-gokb')))fail('3–4 yaşta gök tek düğme değil');else{const y1=await yildiz(q);
    const L=await E(q,()=>{const c=BDS_PACK112.CAMP_CONSTELLATIONS_4[0],u=[];for(const x of c.points)if(!u.some(y=>y[0]===x[0]&&y[1]===x[1]))u.push(x);return u.length});
    for(let i=0;i<L;i++)await tik(q,'#k3Oyun [data-mg="dot"]');if(await yildiz(q)!==y1+1)fail('3–4 yaş kamp: yıldız yok')}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye23:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye23: tamam')})().catch(e=>{console.error(e);process.exit(1)});
