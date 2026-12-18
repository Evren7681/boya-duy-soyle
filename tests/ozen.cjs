// Tur 5: çocuk dostu tasarım. Yumuşak bitiş + nefes, yanlış seçeneğin elenmesi, haftalık seri, süreç övgüsü, uyarlanır zorluk,
// duygu sorusu, sofra kartı, hata kaydı, yıldızla süsleme, ailecek görev ve akşam sakin modu.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);
  const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
  await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,save,renderJourney,moodAsk,isCalm,applyCalm,cfg,adRec,jrKey,UL,startRun,praise,jrStreak,get P(){return P}};}');r.fulfill({response:res,body:t})});
  const on=()=>p.evaluate(()=>document.querySelector('.scr.on').id);const lastDay=()=>p.evaluate(()=>{const k=Object.keys(__t.P.days).sort().pop();return __t.P.days[k]});
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Ela');await p.click('#wzNext');
  for(let k=0;k<6&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await p.waitForTimeout(500);
  if(await p.isVisible('#jrDlg.on'))fail('duygu sorusu ilk gün sorulmamalı');
  // haftalık seri: hiç sıfırlanmayan "/7"
  if(!/\/7/.test(await p.textContent('#jrStreak')))fail('haftalık seri gösterilmiyor');
  // süreç övgüsü
  const pr=await p.evaluate(()=>[__t.praise('col'),__t.praise('try')]);if(pr.some(x=>/^(Harika|Süper|Bravo)!$/.test(x)))fail('övgü süreç odaklı değil');
  // yanlış seçenek elenir (anahtar oyunu)
  await p.evaluate(()=>__t.jrKey(__t.UL()[0]));await p.waitForTimeout(300);
  const ruled=await p.evaluate(()=>{for(const b of document.querySelectorAll('#jrBox [data-jk]')){b.click();if(b.classList.contains('ruled'))return getComputedStyle(b).pointerEvents}return null});
  if(ruled!=='none')fail('yanlış seçenek elenmedi');await p.evaluate(()=>document.getElementById('jrDlg').classList.remove('on'));
  // uyarlanır zorluk
  const ad=await p.evaluate(()=>{const o=__t.cfg().o;for(let i=0;i<5;i++)__t.adRec(false);const lo=__t.cfg().o;__t.P.adw=[];__t.P.adapt=0;for(let i=0;i<9;i++)__t.adRec(true);return [o,lo,__t.cfg().o]});
  if(!(ad[1]===ad[0]-1&&ad[2]===ad[0]+1))fail('zorluk uyarlanmadı: '+ad);await p.evaluate(()=>{__t.P.adw=[];__t.P.adapt=0;__t.save()});
  // yıldızla süsleme
  await p.evaluate(()=>{__t.P.stars=20;__t.save();__t.renderJourney()});await p.click('#jrDeco');await p.click('[data-buy="tree"]');await p.waitForTimeout(300);
  if(await p.$$eval('#jrMap .jr-dc',x=>x.length)!==1)fail('süs haritaya konmadı');if(await p.evaluate(()=>__t.P.stars)!==15)fail('süs yıldız harcamadı');
  // ailecek görev
  await p.click('#jfDone');if(!/✓/.test(await p.textContent('#jfDone')))fail('ailecek görev işaretlenmedi');
  // duygu sorusu (ikinci gün)
  await p.evaluate(()=>{const y=new Date(Date.now()-864e5);const k=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');__t.P.days[k]={sec:60,wins:0,col:0,drw:0,lis:0,words:[],pics:['cat','dog']};__t.save();__t.moodAsk()});
  if(!await p.isVisible('#jrBox .md-opts'))fail('duygu sorusu çıkmadı');await p.click('[data-md="angry"]');await p.click('[data-mg="calm"]');await p.waitForTimeout(300);if(await on()!=='calm')fail('kızgın seçince sakinleşme açılmadı');
  // sofra kartı + hata kaydı
  await p.evaluate(()=>{window.dispatchEvent(new ErrorEvent('error',{message:'deneme hatası'}));__t.show('journey',{tab:1})});
  await p.evaluate(()=>{document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id==='parent'))});await p.evaluate(()=>__t.show('parent'));
  if(!/Sofra kartı[\s\S]*Sorun/.test(await p.evaluate(()=>document.getElementById('pSof').textContent)))fail('sofra kartı boş');
  if(!/Kızgın/.test(await p.evaluate(()=>document.getElementById('pSof').textContent)))fail('sofra kartında duygu yok');
  if(!/1<\/b> teknik hata/.test(await p.evaluate(()=>document.getElementById('errInfo').innerHTML)))fail('hata kaydı görünmüyor');
  // akşam sakin modu
  const cm=await p.evaluate(()=>{const d=new Date();__t.P.bed=String((d.getHours()+1)%24).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');__t.applyCalm();return [__t.isCalm(),document.body.classList.contains('calm')]});
  if(!(cm[0]&&cm[1]))fail('akşam sakin modu çalışmadı: '+cm);
  // yumuşak bitiş: oyunun ortasında kesmez, 3 dk pay verir, sonra nefesli vedalaşma
  await p.evaluate(()=>{__t.P.bed='';__t.P.limit=1;__t.applyCalm();__t.save();__t.startRun(null,{})});await p.waitForTimeout(300);const g=await on();
  await p.evaluate(()=>{const k=Object.keys(__t.P.days).sort().pop();__t.P.days[k].sec=62});await p.waitForTimeout(5600);
  if(await on()!==g)fail('süre dolunca etkinlik yarıda kesildi');if(!(await lastDay()).grace)fail('bitirme payı verilmedi');
  await p.evaluate(()=>{const k=Object.keys(__t.P.days).sort().pop();__t.P.days[k].sec=9999});await p.waitForTimeout(5600);
  if(await on()!=='stop')fail('pay bitince vedalaşma gelmedi');if(!await p.isVisible('#stopBr')&&!await p.isVisible('#stopRit'))fail('nefes egzersizi / Umi\'yi Uyut yok');
  await b.close();srv.stop&&srv.stop();
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: yumuşak bitiş ve nefes, yanlışın elenmesi, haftalık seri, süreç övgüsü, uyarlanır zorluk, duygu sorusu, sofra kartı, hata kaydı, süsleme, ailecek görev ve akşam sakin modu çalışıyor.')})();
