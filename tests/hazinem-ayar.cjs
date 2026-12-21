// Sprint 8 · Hazinem (ödüller tek yerde: Sanat Duvarı'nın "Hazinem" sekmesi; 3–4 yaşta rakamsız) + ebeveyn ayarları katlanır (Çocuk ve Ekran süresi açık).
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const fill=p=>P(p,()=>{__t.P.stars=5;__t.P.hsFound=3;__t.P.ustaStamp=[{id:'race',d:__t.dk()}];__t.P.vt=(__t.P.vt||[]).concat([{k:'leaf',src:'test',v:'kind',t:Date.now()},{k:'flower',src:'calm',t:Date.now()}]);__t.P.albTop='art';__t.save()});
  let p=await open({b,U,errs,age:6,noHide:true,tag:'6 yaş'});await fill(p);
  await P(p,()=>__t.show('album'));await W(p,300);
  if(!/Hazinem/.test(await p.getAttribute('#albTop [data-at="st"]','aria-label')))fail('sekme adı Hazinem değil');
  if(await p.isVisible('#hazine'))fail('Çizimlerim sekmesinde Hazinem görünüyor');
  await p.click('#albTop [data-at="st"]');await W(p,300);if(!(await p.isVisible('#hazine')))fail('Hazinem açılmadı');
  const rows=await P(p,()=>[...document.querySelectorAll('#hazine .hz-r')].map(e=>e.getAttribute('aria-label')));
  for(const k of ['Yıldızlarım: 5','Saklambaçta bulduklarım: 3'])if(!rows.includes(k))fail('Hazinem satırı yok: '+k+' / '+rows);
  if(!(await p.$('#hazine #ustaRow .usta-dm')))fail('usta damgası Hazinem\'de yok');if(!(await p.isVisible('#stkWrap')))fail('çıkartma panosu Hazinem\'in altında değil');
  // ayarlar katlanır
  await P(p,()=>__t.show('settings'));await W(p,300);
  const st=await P(p,()=>['child','time','sound','data'].map(k=>!document.getElementById('sg-'+k+'-b').classList.contains('kapali')));
  if(st.join()!=='true,true,false,false')fail('açık/kapalı bölümler: '+st);
  if(/,\s*,|undefined/.test(await p.textContent('#pGames')))fail('Sürpriz oyunlar listesinde boş ad: '+await p.textContent('#pGames'));
  await p.click('#sg-sound');await W(p,150);if(await P(p,()=>document.getElementById('sg-sound-b').classList.contains('kapali')))fail('başlığa dokununca bölüm açılmadı');
  if(await p.getAttribute('#sg-sound','aria-expanded')!=='true')fail('aria-expanded güncellenmedi');
  await p.click('#sgNav [data-sg="data"]');await W(p,300);if(await P(p,()=>document.getElementById('sg-data-b').classList.contains('kapali')))fail('bölüm kısayolu bölümü açmadı');
  await p.close();
  p=await open({b,U,errs,age:3,noHide:true,tag:'3 yaş'});await fill(p);await P(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await W(p,300);
  if(/\d/.test(await P(p,()=>document.getElementById('hazine').innerText)))fail('3 yaşta Hazinem\'de rakam var');
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('hazinem-ayar: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('hazinem-ayar: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
