// Sprint 1 · Tek veri kaynağı (SAYAC): bildirilen 5 çelişki
//  1) "21 oyun / 45 oyun": Oyunlar kartı = Oyunlar ekranı kategorilerinin toplamı; dünyalar dosyası gecikse de (yer tutucu ile)
//  2) yeni profilde "12/36 yıldız" → 0 / N
//  3) ana ekranda "1 resim" / raporda "0": Sanat Duvarı'na kaydedilen eser (çizim dahil) raporda, panelde, haftalık kartta aynı
//  4) aynı anda "2 dk oynandı" ve "henüz oynamadı" olmaz
//  5) Günün Macerası gün içinde değişmez
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const kat=p=>P(p,()=>[...document.querySelectorAll('#gmList h3 small')].reduce((s,x)=>s+(parseInt(x.textContent)||0),0));
  for(const age of [3,6]){const p=await open({b,U,errs,age,noHide:true});
    // dünyalar dosyası 3 sn gecikir (yavaş telefon)
    await p.route('**/dunyalar.js',async r=>{await new Promise(z=>setTimeout(z,3000));r.continue()});
    await P(p,()=>{show('home');renderGamesCard()});await W(p,300);
    const kart=await P(p,()=>{const t=(document.getElementById('toGames')||{}).textContent||'';return {n:parseInt((t.match(/(\d+)\s*oyun/)||[])[1]),y:(t.match(/(\d+)\s*\/\s*(\d+)\s*seviye/)||[]).slice(1).map(Number),say:SAYAC.oyun()}});
    if(kart.n!==kart.say)fail(age+'y Oyunlar kartı '+kart.n+' ≠ SAYAC '+kart.say);
    if(kart.y[0]!==0)fail(age+'y yeni profilde seviye yıldızı '+kart.y.join('/')+' (0 olmalı)');
    await P(p,()=>show('games'));await W(p,200);const once=await kat(p);if(once!==kart.say)fail(age+'y dünyalar gelmeden Oyunlar ekranı '+once+' oyun, kart '+kart.say);
    await p.waitForFunction(()=>pk2.ok,null,{timeout:12000}).catch(()=>fail('dünyalar yüklenmedi'));await W(p,300);const sonra=await kat(p);
    const gercek=await P(p,()=>({wd:Object.values(GDEF).filter(g=>g.cat==='dunya').length-(GDEF.jobs&&GDEF.jobs.cat==='dunya'?1:0),n:cfg().g.length,say:SAYAC.oyun()}));if(gercek.n!==gercek.say)fail(age+'y yükleme sonrası SAYAC '+gercek.say+' ≠ liste '+gercek.n);
    if(sonra!==kart.say)fail(age+'y dünyalar gelince Oyunlar ekranı '+sonra+' oyun, kart '+kart.say);if(await p.$('#gmWait'))fail(age+'y yer tutucu yükleme bitince kalktı değil');
    await p.close()}
  {const p=await open({b,U,errs,age:6,noHide:true});
    // 3) duvara bir çizim (boyama "Bitti" sayacı artmadan) → her yerde 1
    const r=await P(p,()=>{const g=gnL();g.unshift({t:Date.now(),d:dk(),w:'cat'});gnS(g);const wr=weekReport(),wc=wkCardData();show('parent');return {wr:wr.col,wc:wc.draw,say:SAYAC.resimHafta(0),bugun:SAYAC.resimBugun()}});
    await W(p,400);const pd=await P(p,()=>+document.getElementById('pDone').textContent);
    if(!(r.wr===1&&r.wc===1&&r.say===1&&pd===1&&r.bugun===1))fail('resim sayısı tutarsız: '+JSON.stringify({...r,panel:pd}));
    // 4) 2 dk oynadı, kelime yok → "henüz oynamadı" yazmaz
    const ev=await P(p,()=>{P.days[dk()]=Object.assign(P.days[dk()]||{},{sec:120,words:[],pics:[]});return eveningCard()});
    if(/henüz oynamadı/.test(ev))fail('2 dk oynamışken "henüz oynamadı" yazıyor');if(!/2 dakika/.test(ev))fail('akşam kartında süre yok: '+ev.replace(/<[^>]+>/g,'').slice(0,120));
    // 5) Günün Macerası: oyun durumunun değişmesi maceranın yerini değiştirmez
    const a1=await P(p,()=>{P.atm=null;show('hub');return document.querySelector('#hubDaily [data-nx]').dataset.nx});
    const a2=await P(p,()=>{P.hubN=Object.assign({},P.hubN);Object.keys(P.hubN).forEach(k=>P.hubN[k]+=5);P.hubN.coloring=0;P.hubN.games=99;P.fills=P.fills||{};show("games");show("hub");return document.querySelector('#hubDaily [data-nx]').dataset.nx});
    if(a1!==a2)fail('Günün Macerası gün içinde değişti: '+a1+' → '+a2);
    await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('tek-kaynak: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('tek-kaynak: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
