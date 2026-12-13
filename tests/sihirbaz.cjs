// Ebeveyn kurulum sihirbazı, Senin için rafı, yeni oyunlar (karşılaştır, topla, örüntü, duygular, yaşam alanı), beceri haritası ve plan düzenleme.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const SHOT=process.argv[2]||'';
const W={sıfır:0,bir:1,iki:2,üç:3,dört:4,beş:5,altı:6,yedi:7,sekiz:8,dokuz:9};
(async()=>{const U=await srv.start();const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();require('./anasayfa.cjs')(p);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));const fail=m=>errs.push(m);const snap=async n=>{if(SHOT)await p.screenshot({path:`${SHOT}/${n}.png`})};
  await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={win:()=>win(),GAMES,show,P:()=>P};}');r.fulfill({response:res,body:t})});
  const on=()=>p.$eval('section.scr.on',e=>e.id);
  const gate=async()=>{const q=(await p.textContent('#gQ')).toLowerCase().split(/\s+/);for(const d of String(W[q[0]]*W[q[2]]))await p.click(`#gPad button[data-n="${d}"]`);await p.click('#gOk');await p.waitForTimeout(400)};
  await p.goto(U);await p.click('#wGuest');await snap('s0-cinsiyet');
  await p.click('#wzBody [data-g="k"]');await p.click('#wzBody [data-age="5"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Ela');await p.click('#wzNext');
  // önce oyna: hedef/ilgi/süre soruları ilk kurulumda yok
  if(await p.$('#wzBody [data-goal]'))fail('önce oyna: hedef sorusu ilk kurulumda sorulmamalı');
  await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(500);if(await p.isVisible('#awGo'))await p.click('#awGo');
  if(await p.isVisible('#jrPlan'))fail('plan daveti oynamadan çıktı');
  await p.evaluate(()=>{const P=__t.P();const k=Object.keys(P.days).sort().pop()||new Date().toISOString().slice(0,10);P.days[k]=Object.assign(P.days[k]||{sec:30,words:[]},{col:1});__t.show('home');__t.show('journey')});await p.waitForTimeout(300);
  if(!await p.isVisible('#jrPlan'))fail('ilk oyundan sonra ebeveyn plan daveti çıkmadı');else{await p.click('#jpGo');await gate();await p.waitForTimeout(300);
  // seviye
  await p.click('#wzBody [data-lv="1"]');await p.click('#wzBody .wz-go');
  // hedefler
  if((await p.$$('#wzBody [data-goal]')).length!==6)fail('hedef seçenekleri eksik');
  await p.click('#wzBody [data-goal="harf"]');await p.click('#wzBody [data-goal="masal"]');await snap('s1-hedef');await p.click('#wzBody .wz-go');
  // ilgi alanları
  if((await p.$$('#wzBody [data-int]')).length!==9)fail('ilgi alanları eksik');
  const kr=await p.textContent('#wzBody [data-int="kraliyet"]');if(!/Prenses/.test(kr))fail('kıza prenses ilgi alanı yok: '+kr);
  await p.click('#wzBody [data-int="hayvan"]');await p.click('#wzBody [data-int="dino"]');await snap('s2-ilgi');await p.click('#wzBody .wz-go');
  // süre
  await p.click('#wzBody [data-lim="30"]');await p.click('#wzBody [data-rem="18:30"]');await snap('s3-sure');await p.click('#wzBody .wz-go');
  // plan
  const pl=await p.textContent('#wzBody');if(!/Günde 30 dakika/.test(pl)||!/Harfler ve sayılar/.test(pl)||!/Reklam yok/.test(pl))fail('plan özeti eksik');await snap('s4-plan');await p.click('#wzBody .wz-go');await p.waitForTimeout(300);
  if(await on()!=='journey')fail('plan kaydedilince yolculuğa dönmedi');if(await p.isVisible('#jrPlan'))fail('plan daveti kaydedildikten sonra kalktı mı: hayır');
  if((await p.evaluate(()=>JSON.parse(localStorage.bds_profiles)[0].lv))!==1)fail('plan sihirbazında seviye kaydedilmedi')}
  await p.waitForTimeout(250);await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});
  const st=await p.evaluate(()=>{const P=__t.P();return {l:P.limit,g:P.goals,i:P.ints}});
  if(st.l!==30||!st.g.includes('harf')||!st.i.includes('dino'))fail('sihirbaz seçimleri kaydedilmedi: '+JSON.stringify(st));
  // Senin için
  if(!await p.isVisible('#forYou'))fail('Senin için rafı yok');else{const n=await p.$$eval('#forYou .fy',a=>a.length);if(n<4)fail('Senin için rafı az: '+n);
    if(SHOT)await p.locator('#forYou').screenshot({path:SHOT+'/s5-seninicin.png'});
    await p.click('#forYou [data-fy="harf"]');await p.waitForTimeout(400);if(await on()!=='fun')fail('harf kartı oyun açmadı')}
  // yeni oyunlar
  for(const g of ['more','add','pattern','feel','habitat']){
    await p.evaluate(()=>__t.show('games'));await p.waitForTimeout(200);
    if(!await p.$(`#gmList [data-gm="${g}"]`)){fail(g+': oyun listede yok');continue}
    await p.click(`#gmList [data-gm="${g}"]`);await p.waitForTimeout(300);if(await on()!=='fun'){fail(g+': açılmadı');continue}
    await p.waitForFunction(()=>!document.querySelector('#fun.listen'),null,{timeout:25000}).catch(()=>fail(g+': dinleme kilidi açılmadı'));await snap('g-'+g);
  }
  const cats=await p.evaluate(()=>{__t.show('games');return [...document.querySelectorAll('#gmList h3')].map(h=>h.firstChild.textContent.trim())});
  if(cats.length<5)fail('oyun kategorileri eksik: '+cats.join(','));
  // kazanılan oyun beceri haritasına yansır
  await p.click('#gmList [data-gm="add"]');await p.waitForTimeout(300);await p.evaluate(()=>__t.win());await p.waitForTimeout(400);
  const gw=await p.evaluate(()=>__t.P().gw||{});if(!gw.add)fail('oyun başarısı kaydedilmedi');
  // ebeveyn: beceri haritası + plan düzenleme
  await p.evaluate(()=>__t.show('home'));await p.waitForTimeout(300);await p.click('#toParent');await p.waitForTimeout(200);await gate();
  await p.click('#pTabs [data-pt="gel"]');if((await p.$$('#pSkill details.sk')).length!==7)fail('beceri haritası eksik');
  if(SHOT)await p.locator('#pSkill').screenshot({path:SHOT+'/s6-beceri.png'});
  await p.click('#pTabs [data-pt="plan"]');await p.click('#pPlan [data-pi="uzay"]');const ints=await p.evaluate(()=>__t.P().ints);if(!ints.includes('uzay'))fail('plan düzenleme kaydedilmedi');
  if(SHOT)await p.locator('#pPlan').screenshot({path:SHOT+'/s7-plan.png'});
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: ebeveyn sihirbazı, Senin için rafı, 5 yeni oyun, oyun kategorileri, beceri haritası ve plan düzenleme çalışıyor.');await b.close();process.exit(0)})();
