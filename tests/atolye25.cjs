// Sprint 25 (S1 · haftalık kitap · A · B): ana ekranda Umi'nin oda önerisi (#hubOda; bugün girilen oda önerilmez, dokununca oda açılır, 96 px),
// kardeş dün bir odada oyun bitirdiyse öneri o oda (A), oda oyunları Benim Haftam kitabında (en fazla 2 sayfa), Keşif pasaportu (yalnız kazanılan damgalar).
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const U=await srv.start();const b=await chromium.launch();
  const kapat=p=>E(p,()=>{const o=document.getElementById('k3Oda');if(o){o.classList.remove('on');o.innerHTML=''}});
  const hub=async p=>{await kapat(p);await E(p,()=>{__t.show('home');__t.show('hub')});await p.waitForSelector('#hubOda',{timeout:20000}).catch(()=>fail('ana ekranda oda önerisi yok'))};
  for(const age of [4,6]){const p=await open({b,U,errs,age,noHide:true});await E(p,()=>window.BDS_KITLER||new Promise(r=>{const i=setInterval(()=>{if(window.BDS_KITLER){clearInterval(i);r()}},100)}));
    await hub(p);if(!(await p.$('#hubOda')))continue;
    const h=await E(p,()=>{const r=document.getElementById('hubOda').getBoundingClientRect();return Math.min(r.width,r.height)});if(h<96)fail(age+' yaş: öneri kartı küçük '+h);
    const n=+(await E(p,()=>document.getElementById('hubOda').dataset.n));if(await E(p,()=>!!window.BDS_PACK73))fail(age+' yaş: öneri kartı 58+ kitlerini açılışta yükledi');
    await E(p,()=>pk4());await p.waitForFunction(()=>document.querySelector('#hubOda .ho-sv svg'),null,{timeout:10000}).catch(()=>fail(age+' yaş: kitler gelince öneride sahne resmi yok'));
    await open.clr(p);await p.click('#hubOda');await p.waitForSelector('#k3Oda.on #k3Oyun',{timeout:15000}).catch(()=>fail(age+' yaş: öneri odayı açmadı'));
    if(await E(p,()=>+document.getElementById('k3Oda').dataset.oda)!==n)fail('açılan oda önerilen değil');
    // bugün girilen oda yeniden önerilmez
    await hub(p);const n2=+(await E(p,()=>(document.getElementById('hubOda')||{dataset:{}}).dataset.n));if(n2===n)fail(age+' yaş: bugün girilen oda yeniden önerildi');
    if(age===6){
      // A: kardeş dün bir oda oyununu bitirdi
      await E(p,()=>{profiles.push({id:'kardes1',name:'Ada',age:4,av:'cat'});S.set('profiles',profiles);localStorage.setItem('bds_odasib',JSON.stringify({kardes1:{n:104,d:__t.dkOff?__t.dkOff(1):'',nm:'Ada'}}))});
      await E(p,()=>{const L=JSON.parse(localStorage.getItem('bds_odasib'));const d=new Date();d.setDate(d.getDate()-1);L.kardes1.d=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();localStorage.setItem('bds_odasib',JSON.stringify(L))});
      await hub(p);if(await E(p,()=>document.getElementById('hubOda').dataset.n)!=='104')fail('kardeşin odası önerilmedi');
      if(!/Ada dün buradaydı/.test(await p.textContent('#hubOda')))fail('kardeş önerisinde ad yok');
      await open.clr(p);await p.click('#hubOda');await p.waitForFunction(()=>/Ada played here yesterday|Ada dün burada oynadı/.test(window.__said.join(' ')),null,{timeout:6000}).catch(()=>fail('kardeş önerisinde Umi söylemedi'));
      // oda oyununu bitir → pasaport + kardeş kaydı + kitap sayfası
      {const t0=Date.now();await p.waitForFunction(()=>window.BDS_MG&&BDS_MG()&&BDS_MG().G,null,{timeout:8000}).catch(()=>{});/* Sprint 44: oyun başlamadıysa nedeni yazılsın (denetim aynı) */if(!(await p.evaluate(()=>!!(window.BDS_MG&&BDS_MG()&&BDS_MG().G))))(m=>{console.log('HATA atolye25: '+m);fail(m)})('oda oyunu '+(Date.now()-t0)+' ms içinde başlamadı: ekran '+(await p.evaluate(()=>{const s=document.querySelector('.scr.on');return (s&&s.id)+' · BDS_MG '+(typeof window.BDS_MG)+' · k3Oyun '+!!document.getElementById('k3Oyun')})))}/* Sprint 36: oyun başlamadan okuma (yük altında) */const sip=await E(p,()=>BDS_MG().G.sip.slice());for(const v of sip){await E(p,v=>document.querySelector(`#k3Oyun [data-mg="tat"][data-v="${v}"]`).click(),v);await W(p,120)}
      const pas=await E(p,()=>(BDS_APP.P.at25||{}).pas||{});if(!pas[104]||pas[104].t!=='Dondurma Arabası')fail('pasaport damgası yok: '+JSON.stringify(pas));
      const sb=await E(p,()=>JSON.parse(localStorage.getItem('bds_odasib'))[pid]);if(!sb||sb.n!==104)fail('kardeş için oda kaydı yok');
      await kapat(p);await E(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await W(p,800);
      await p.waitForSelector('#a7PasOda',{timeout:8000}).catch(()=>fail('pasaportta Keşif odaları sayfası yok'));
      if(await p.$('#a7PasOda')){const st=await E(p,()=>[...document.querySelectorAll('[data-pasoda]')].map(x=>x.dataset.pasoda));if(st.join()!=='104')fail('pasaportta yalnız kazanılan oda olmalı: '+st)}
      // Benim Haftam: oda sayfası (en fazla 2)
      await p.waitForFunction(()=>window.BDS_GUN&&window.BDS_AT18,null,{timeout:10000}).catch(()=>{});
      await E(p,()=>{BDS_GUN.add('oda','train','Yıldız Treni','train');BDS_GUN.add('oda','leaf','yaprak defteri','leaf');BDS_GUN.add('oda','kite','uçurtma','kite')});
      const pg=await E(p,()=>{const B=BDS_AT18.myBooks().find(x=>!x.gift);return B?B.pages.filter(x=>/Keşif'te/.test(x.tr)).map(x=>x.tr+'|'+(x.pics||[])[0]):null});
      if(!pg)fail('Benim Haftam kitabı yok');else{if(pg.length!==2)fail('kitapta oda sayfası 2 olmalı: '+pg.length+' '+pg);if(pg.some(x=>/\|star$/.test(x)))fail('oda sayfasında kelime resmi yok: '+pg)}}
    await p.close()}
  // pasaport boşken Keşif sayfası yok
  {const p=await open({b,U,errs,age:6,noHide:true});await E(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForSelector('#a7Pas',{timeout:8000}).catch(()=>fail('Hazinem pasaportu yok'));if(await p.$('#a7PasOda'))fail('oda oynanmadan Keşif pasaport sayfası çıktı');await p.close()}
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye25:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye25: tamam')})().catch(e=>{console.error(e);process.exit(1)});
