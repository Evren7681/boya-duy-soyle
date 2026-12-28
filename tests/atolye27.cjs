// Sprint 27 (usta odalar · M1 · deneme · A · B): 5–7 yaşta kalan sekiz odada ikinci zorluk (101, 103, 105, 106, 107, 110, 111, 112),
// takımyıldıza ad (uyku göğünde o adla), kardeşin ezgisi uyku ekranında, masal sonunda Umi'nin "Who did you like?" sorusu (3–4 yaşta da), deneme özetinde günlük kayıt.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const U=await srv.start();const b=await chromium.launch();
  const kapat=p=>E(p,()=>{const o=document.getElementById('k3Oda');if(o){o.classList.remove('on');o.innerHTML=''}});
  const hazirla=async p=>{await E(p,()=>{pk2();return pk4()});await p.waitForFunction(()=>window.BDS_PACK112&&window.BDS_KITLER,null,{timeout:30000});
    await kapat(p);await E(p,()=>__t.show('games'));await p.waitForSelector('#k3OdaGo',{timeout:15000,state:'attached'});await E(p,()=>document.getElementById('k3OdaGo').click());await W(p,300)};
  const odaya=async(p,k)=>{await E(p,k=>{const q=s=>document.querySelector(s);const bk=q('[data-k3odageri]');if(bk)bk.click();if(!q(`#k3Oda [data-k3oda="${k}"]`)){const gb=q('[data-k3grupgeri]');if(gb)gb.click();q(`#k3Oda [data-k3odalar*=",${k},"]`).click()}q(`#k3Oda [data-k3oda="${k}"]`).click()},k);await W(p,300)};
  const tik=async(p,sel)=>{await E(p,s=>document.querySelector(s).click(),sel);await W(p,110)};
  const yildiz=p=>E(p,()=>window.BDS_APP.P.stars);
  const ipucu=async(p,sel,re,ad)=>{const y=await yildiz(p);await open.clr(p);await tik(p,sel);if(!re.test(await open.said(p)))fail(ad+': sıra dışı seçimde ipucu yok');if(await yildiz(p)!==y)fail(ad+': sıra dışında yıldız')};
  const bitir=async(p,ad,f)=>{const y=await yildiz(p);await f();if(await yildiz(p)!==y+1)fail(ad+': usta hedefinde yıldız yok')};
  const p=await open({b,U,errs,age:6,noHide:true});
  await E(p,()=>{const P=BDS_APP.P;P.at25=P.at25||{};P.at25.pas={};[101,103,105,106,107,110,111,112].forEach(n=>P.at25.pas[n]={d:__t.dk(),em:'⭐',t:'x'});__t.save()});await hazirla(p);
  // 101: her dost iki kez
  await odaya(p,101);{const y=await yildiz(p);for(let i=0;i<4;i++)await tik(p,'#k3Oyun [data-mg="it"]');if(await yildiz(p)!==y)fail('salıncak: usta 4 itişte bitti');await bitir(p,'salıncak',async()=>{for(let i=0;i<4;i++)await tik(p,'#k3Oyun [data-mg="it"]')})}
  // 103: bilet sırası
  await odaya(p,103);{await p.waitForFunction(()=>window.BDS_MG&&BDS_MG()&&BDS_MG().G,null,{timeout:8000}).catch(()=>{});/* Sprint 36: oyun başlamadan okuma (yük altında) */const sira=await E(p,()=>BDS_MG().G.sira);if(!sira||sira.length!==4)fail('tren: usta bilet sırası yok');else{if(!(await p.$('#k3Oyun .k3-sira')))fail('tren: sıradaki durak gösterilmiyor');
    await ipucu(p,`#k3Oyun [data-mg="stop"][data-v="${sira[1]}"]`,/ticket says/i,'tren');await bitir(p,'tren',async()=>{for(const v of sira)await tik(p,`#k3Oyun [data-mg="stop"][data-v="${v}"]`)})}}
  // 105: dört renk + iki kristal
  await odaya(p,105);{const L=await E(p,()=>BDS_PACK105.LIGHT_PALETTES_4.map(x=>x.id));const y=await yildiz(p);for(const v of L){await tik(p,`#k3Oyun [data-mg="pal"][data-v="${v}"]`);await open.clr(p);await tik(p,'#k3Oyun [data-mg="cevir"]')}
    if(await yildiz(p)!==y)fail('kaleydoskop: tek kristalle bitti');if(!/another crystal/i.test(await open.said(p)))fail('kaleydoskop: başka kristal ipucu yok');
    await bitir(p,'kaleydoskop',async()=>{await tik(p,'#k3Oyun [data-mg="cr"][data-v="triangle"]');await tik(p,'#k3Oyun [data-mg="cevir"]')})}
  // 106: önce boya rengi
  await odaya(p,106);{const T=await E(p,()=>BDS_PACK106.CRAFT_TOOLS_4.slice().sort((a,b)=>a.step-b.step).map(x=>x.id));await ipucu(p,`#k3Oyun [data-mg="alet"][data-v="${T[0]}"]`,/pick a color/i,'marangoz');
    await bitir(p,'marangoz',async()=>{await tik(p,'#k3Oyun [data-mg="glaze"][data-v="sky_mint"]');for(const v of T)await tik(p,`#k3Oyun [data-mg="alet"][data-v="${v}"]`)})}
  // 107: yavaştan hızlıya
  await odaya(p,107);await tik(p,'#k3Oyun [data-mg="flow"][data-v="joyful_cascade"]');await ipucu(p,'#k3Oyun [data-mg="dondur"]',/Slow first/i,'su çarkı');
  await bitir(p,'su çarkı',async()=>{for(const v of ['gentle_droplet','clear_brook','joyful_cascade']){await tik(p,`#k3Oyun [data-mg="flow"][data-v="${v}"]`);await tik(p,'#k3Oyun [data-mg="dondur"]')}});
  // 110: alçaktan yükseğe
  await odaya(p,110);await tik(p,'#k3Oyun [data-mg="wind"][data-v="high_wind"]');await ipucu(p,'#k3Oyun [data-mg="fly"]',/Low first/i,'uçurtma');
  await bitir(p,'uçurtma',async()=>{for(const v of ['gentle_breeze','cheerful_gust','high_wind']){await tik(p,`#k3Oyun [data-mg="wind"][data-v="${v}"]`);await tik(p,'#k3Oyun [data-mg="fly"]')}});
  // 111: dere sırası
  await odaya(p,111);{const st=await E(p,()=>BDS_PACK111.BROOK_STOPS_4.map(x=>x.id));await ipucu(p,`#k3Oyun [data-mg="stop"][data-v="${st[2]}"]`,/brook flows/i,'tekne');await bitir(p,'tekne',async()=>{for(const v of st)await tik(p,`#k3Oyun [data-mg="stop"][data-v="${v}"]`)})}
  // 112: iki takımyıldız + B ad
  await odaya(p,112);{const y=await yildiz(p);await tik(p,'#k3Oyun [data-mg="cons"][data-v="kite_star"]');for(let i=0;i<4;i++)await tik(p,'#k3Oyun .k3-yd');
    if(await yildiz(p)!==y)fail('kamp: usta tek takımyıldızda bitti');if(!(await p.$('#k3Oyun [data-mg="ad"]')))fail('kamp: ad verme yok');else{const ad=await E(p,()=>document.querySelector('#k3Oyun [data-mg="ad"]').dataset.v);await open.clr(p);await tik(p,'#k3Oyun [data-mg="ad"]');
      if(await E(p,()=>((BDS_APP.P.at23||{}).ad||{}).kite_star)!==ad)fail('kamp: ad kaydedilmedi');if(!new RegExp('Hello, '+ad).test(await open.said(p)))fail('kamp: Umi adı söylemedi');
      await bitir(p,'kamp',async()=>{await tik(p,'#k3Oyun [data-mg="cons"][data-v="shooting_star"]');for(let i=0;i<4;i++){if(!(await p.$('#k3Oyun .k3-yd')))break;await tik(p,'#k3Oyun .k3-yd')}});
      // uyku göğünde ad
      await kapat(p);await E(p,()=>__t.show('stop'));await p.waitForSelector('#stopSky',{timeout:8000}).catch(()=>fail('uyku göğü yok'));if(await p.$('#stopSky')&&!(await p.textContent('#stopSky')).includes(ad))fail('uyku göğünde takımyıldız adı yok')}}
  // A kardeşin ezgisi
  await E(p,()=>{profiles.push({id:'kardes1',name:'Ada',age:4,av:'cat'});S.set('profiles',profiles);localStorage.setItem('bds_ezgisib',JSON.stringify({kardes1:{n:[1,2,3],d:__t.dk(),nm:'Ada'}}));__t.show('home');__t.show('stop')});
  await p.waitForSelector('#stopEzgiSib',{timeout:8000}).catch(()=>fail('kardeşin ezgisi uyku ekranında yok'));
  if(await p.$('#stopEzgiSib')){if(!/Ada senin için bir ezgi yaptı/.test(await p.textContent('#stopEzgiSib')))fail('kardeş ezgisinde ad yok');const h=await E(p,()=>document.getElementById('stopEzgiSib').getBoundingClientRect().height);if(h<96)fail('kardeş ezgi düğmesi küçük');
    await open.clr(p);await p.click('#stopEzgiSib');await p.waitForFunction(()=>/Ada made this song/.test(window.__said.join(' ')),null,{timeout:4000}).catch(()=>fail('kardeş ezgisinde Umi söylemedi'))}
  // kendi ezgisi kardeşe yazılır
  await hazirla(p);await odaya(p,108);await tik(p,'#k3Oyun [data-mg="kendi"]');for(const v of [0,1,2])await tik(p,`#k3Oyun [data-mg="boru"][data-v="${v}"]`);
  if(!(await E(p,()=>{const L=JSON.parse(localStorage.getItem('bds_ezgisib')||'{}');return L[pid]&&L[pid].n.join()==='0,1,2'})))fail('kendi ezgi kardeş için kaydedilmedi');
  // deneme özeti: günlük kayıt
  await kapat(p);await E(p,()=>{__t.P.deneme={start:__t.dk(),days:{}};__t.P.deneme.days[__t.dk()]={m:3};const d=__t.P.days[__t.dk()]=__t.P.days[__t.dk()]||{};d.sec=600;d.pics=['cat','dog'];d.tl=1;__t.save();__t.show('parent')});
  await p.waitForSelector('#pDeneme7 .dn-oto',{timeout:8000}).catch(()=>fail('deneme kartında günlük kayıt yok'));
  const oz=await E(p,()=>{let t='';const o=navigator.clipboard&&navigator.clipboard.writeText;try{return typeof dnText==='function'?dnText():''}catch(e){return ''}});
  if(oz&&!/10 dk, 2 resim, 1 masal/.test(oz))fail('deneme özetinde günlük kayıt yok: '+oz.slice(0,160));
  await p.close();
  // M1 masal sorusu: 3–4 yaş (kelime avı yok) ve 5–7 yaş (kelime avından sonra)
  for(const age of [4,6]){const q=await open({b,U,errs,age,noHide:true});await q.waitForFunction(()=>window.BDS_AT27,null,{timeout:15000}).catch(()=>fail('atolye27 yüklenmedi'));
    const id=await E(q,()=>{const t=TALL().find(x=>!x.ser&&x.scenes&&x.scenes.length>=3&&x.scenes.every(s=>s.w&&byId(s.w)));return t&&t.id});
    await E(q,i=>openTale(i,'listen'),id);await W(q,1200);await E(q,()=>{stopSpeech();finishTale()});
    await q.waitForSelector('#tlSoru [data-tlsoru]',{timeout:6000}).catch(()=>fail(age+' yaş: masal sonunda soru yok'));
    if(await q.$('#tlSoru')){const n=await E(q,()=>document.querySelectorAll('#tlSoru [data-tlsoru]').length);if(n!==2)fail(age+' yaş: soruda iki seçenek yok');
      const z=await E(q,()=>Math.min(...[...document.querySelectorAll('#tlSoru [data-tlsoru]')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(z<96)fail(age+' yaş: masal soru düğmesi küçük '+z);
      if(age===6&&!(await q.$('#khBox')))fail('5–7 yaşta kelime avı kayboldu');if(age===4&&(await q.$('#khBox')))fail('3–4 yaşta kelime avı çıktı');
      await W(q,1500);if(!(await E(q,()=>!/Who did you like/.test(window.__said.join(' '))||!document.querySelector('#cele.on,#win.on'))))fail(age+' yaş: kutlama penceresi açıkken soru soruldu');
      await E(q,()=>document.querySelectorAll('#cele,#win').forEach(x=>x.classList.remove('on')));/* çocuk kutlamayı kapatır */
      await q.waitForFunction(()=>/Who did you like/.test(window.__said.join(' ')),null,{timeout:6000}).catch(()=>fail(age+' yaş: Umi masal sorusunu sormadı'));
      await open.clr(q);await E(q,()=>document.querySelector('#tlSoru [data-tlsoru]').click());await W(q,200);if(await q.$('#tlSoru'))fail('seçimden sonra masal sorusu kalkmadı');if(!/You like the/.test(await open.said(q)))fail('Umi masal seçimini tekrar etmedi')}
    await q.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye27:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye27: tamam')})().catch(e=>{console.error(e);process.exit(1)});
