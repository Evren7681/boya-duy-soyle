// Sprint 43: Kelime Rafım kasaba rafı (#krKas), kardeş hediyesine teşekkür (#hubTes → kardeşte #hubHed tes),
// ana ekranda en çok 2 kasaba/kardeş kartı, "Kim söyledi?" (#hzKim), ebeveyn mutfak kartı (#pksYaz).
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const R=path.join(__dirname,'..');
  try{
  {if(!/'atolye42\.js','atolye43\.js'/.test(fs.readFileSync(path.join(R,'gec.js'),'utf8')))fail('atolye43.js atolye42\'den hemen sonra yüklenmiyor');
    for(const f of ['sw.js','tools/build.mjs'])if(!fs.readFileSync(path.join(R,f),'utf8').includes("'atolye43.js'"))fail(f+' atolye43.js\'i içermiyor')}
  const U=await srv.start();const b=await chromium.launch();
  const boy=(p,s)=>E(p,q=>{const e=document.querySelector(q);if(!e)return 0;const r=e.getBoundingClientRect();return Math.min(r.width,r.height)},s);
  const gor=(p,s)=>E(p,q=>{const e=document.querySelector(q);return !!e&&!e.hidden&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>0},s);
  const p=await open({b,U,errs,age:6,noHide:true});await E(p,async()=>{await BDS_GEC.ready;await BDS_3D.yukle()});
  // kasabada 3 dost kartı aç (her birine 3 dokunuş) + bir kelimeyi söylemiş say
  await E(p,()=>__t.show('journey'));await p.waitForSelector('#k3d [data-c3d="firinci-ayi"]',{timeout:10000});
  /* .138: Harita açılınca sayfa "Bugün" durağına yumuşakça kayar (app.js jrLayout); yeni düzende kasaba kartları bu kaymayla yer değiştiriyor: önce kayma dursun (denetim aynı) */
  {let y0=-1;for(let i=0;i<40;i++){const y=await E(p,()=>scrollY);if(y===y0)break;y0=y;await W(p,150)}}
  for(const id of ['firinci-ayi','garajci-tilki','umi'])for(let i=0;i<3;i++){await p.click(`#k3d [data-c3d="${id}"]`,{force:true});await W(p,250)}
  await E(p,()=>{const S=__t.P.at41;S.soy=S.soy||{};S.soy.bread=3;__t.save()});
  if(await E(p,()=>Object.keys(BDS_AT40.KELIME).filter(id=>((__t.P.at40.dost||{})[id]||[]).length>=3).length)!==3)fail('3 dost kartı açılmadı');
  // 1 Kelime Rafım
  await E(p,()=>__t.show('kraf'));await p.waitForSelector('#krKas .krk-c',{timeout:8000}).catch(()=>fail('Kelime Rafım kasaba rafı yok'));
  if(await p.$('#krKas')){const n=await E(p,()=>document.querySelectorAll('#krKas .krk-c').length);if(n!==9)fail('kasaba rafında 9 kelime yok: '+n);
    const ilk=await E(p,()=>document.querySelector('#krKas .krk-c b').textContent);if(ilk!=='flower')fail('en son duyulan kelime başta değil: '+ilk);
    if(!(await p.$('#krKas .krk-c[data-krk="firinci-ayi"] .krk-m')))fail('söylenen kelimede 🎤 yok');if(await boy(p,'#krKas .krk-c')<96)fail('raf kartı küçük');
    await open.clr(p);await p.click('#krKas .krk-c[data-krk="garajci-tilki"]');await W(p,200);if(!/Mechanic Fox says/.test(await open.said(p)))fail('raf kartı karakterle söylemedi')}
  // A Kim söyledi?
  await E(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForSelector('#hzKimB',{timeout:8000}).catch(()=>fail('Kim söyledi? yok'));
  if(await p.$('#hzKimB')){if(await boy(p,'#hzKimB')<96)fail('Kim söyledi düğmesi küçük');await open.clr(p);await p.click('#hzKimB');await W(p,300);
    if(!/Who said:/.test(await open.said(p)))fail('kelime sorulmadı');if(await E(p,()=>document.querySelectorAll('#hzKimO [data-kim]').length)!==3)fail('3 karakter seçeneği yok');
    if(await boy(p,'#hzKimO [data-kim]')<96)fail('seçenek küçük');
    // yanlış: doğru karakter parlar, ceza yok, tur aynı kalır
    const d=await E(p,()=>BDS_AT43.oyun().d);const y=await E(p,d=>[...document.querySelectorAll('#hzKimO [data-kim]')].map(x=>x.dataset.kim).find(x=>x!==d),d);
    await open.clr(p);await p.click(`#hzKimO [data-kim="${y}"]`);await W(p,200);if(!(await p.$(`#hzKimO [data-kim="${d}"].ipucu`)))fail('yanlışta doğru karakter parlamadı');
    if(/✗|❌/.test(await p.textContent('#hzKimO')))fail('yanlışta çarpı var');if(!/Listen:/.test(await open.said(p)))fail('yanlışta kelime yeniden söylenmedi');if(await E(p,()=>BDS_AT43.oyun().n)!==0)fail('yanlış tur geçirdi');
    for(let i=0;i<3;i++){const d2=await E(p,()=>BDS_AT43.oyun()&&BDS_AT43.oyun().d);if(!d2)break;await p.click(`#hzKimO [data-kim="${d2}"]`);await W(p,1800)}
    if(!/Well done!/.test(await p.textContent('#hzKimO')))fail('3 turdan sonra bitmedi');if(await E(p,()=>BDS_AT43.oyun()))fail('oyun kapanmadı')}
  // B mutfak kartı
  await E(p,()=>{localStorage.setItem('bds_pkat','{}');__t.show('parent')});await p.waitForSelector('#pksYaz',{timeout:8000}).catch(()=>fail('mutfak kartı düğmesi yok'));
  if(await p.$('#pksYaz')){const o=await E(p,()=>{const o=BDS_AT43.mutfakOut();return {t:o.text,h:o.html,n:BDS_AT43.mutfakL().length}});if(o.n!==3)fail('mutfak kartında 3 kelime yok');
    if(!/okunuşu:/.test(o.h)||!/öğretti/.test(o.h))fail('mutfak kartında okunuş ya da karakter yok');
    await p.click('#pksYaz');await W(p,400);if(!/Mutfak kartı/.test(await E(p,()=>document.getElementById('jrBox').textContent)))fail('mutfak kartı açılmadı');
    await E(p,()=>{const x=document.getElementById('outX');if(x)x.click()})}
  // 2 teşekkür: kardeş (p2) bu çocuğa dost gönderdi
  const PID=await E(p,()=>pid);
  await E(p,i=>{profiles[0].name='Can';profiles.push({id:'p2',name:'Ela',age:4,av:'cat'});S.set('profiles',profiles);localStorage.setItem('bds_dosthed',JSON.stringify({[i]:{from:'p2',nm:'Ela',id:'pip-kirpi',t:Date.now()}}));__t.save();__t.show('hub')},PID);
  await p.waitForSelector('#hubHed',{timeout:8000}).catch(()=>fail('hediye kartı yok'));
  if(await p.$('#hubHed')){await p.click('#hubHed');await p.waitForSelector('#hubTes',{timeout:6000}).catch(()=>fail('Teşekkürler düğmesi çıkmadı'));
    if(await p.$('#hubTes')){if(await boy(p,'#hubTes')<96)fail('Teşekkürler düğmesi küçük');if(!/Thank you, Ela!/.test(await p.textContent('#hubTes')))fail('teşekkür metni');
      await open.clr(p);await p.click('#hubTes');await W(p,300);if(!/Thank you, Ela!/.test(await open.said(p)))fail('teşekkür söylenmedi');
      const x=await E(p,()=>JSON.parse(localStorage.getItem('bds_dosthed')||'{}').p2);if(!x||!x.tes||!x.id||x.id==='pip-kirpi'||x.nm!=='Can')fail('teşekkür kaydı: '+JSON.stringify(x));
      await W(p,2000);if(await p.$('#hubTes'))fail('teşekkür kapanmadı')}}
  // kardeşte teşekkür kartı; ona teşekkür düğmesi çıkmaz (döngü yok)
  await E(p,()=>{__t.save();load('p2');__t.save();__t.show('hub')});await p.waitForSelector('#hubHed',{timeout:8000}).catch(()=>fail('kardeşte teşekkür kartı yok'));
  if(await p.$('#hubHed')){const t=await p.textContent('#hubHed');if(!/Can sana teşekkür etti/.test(t))fail('teşekkür kartı: '+t);if(await boy(p,'#hubHed')<96)fail('teşekkür kartı 96 px değil');
    await open.clr(p);await p.click('#hubHed');await W(p,300);if(!/Can says thank you with a friend/.test(await open.said(p)))fail('teşekkür kartı söylemedi');await W(p,2400);if(await p.$('#hubTes'))fail('teşekküre teşekkür çıktı')}
  // kalp: dost kartı olmayan Ela teşekkür eder
  await E(p,i=>{localStorage.setItem('bds_dosthed',JSON.stringify({p2:{from:i,nm:'Can',id:'umi',t:Date.now()}}));__t.show('hub')},PID);await p.waitForSelector('#hubHed',{timeout:8000});
  await p.click('#hubHed');await p.waitForSelector('#hubTes',{timeout:6000}).catch(()=>fail('3–4 yaşta Teşekkürler çıkmadı'));
  if(await p.$('#hubTes')){await p.click('#hubTes');await W(p,300);const x=await E(p,i=>JSON.parse(localStorage.getItem('bds_dosthed')||'{}')[i],PID);if(!x||!x.kalp||x.id)fail('kalp teşekkürü: '+JSON.stringify(x))}
  await E(p,i=>{__t.save();load(i);__t.save();__t.show('hub')},PID);await p.waitForSelector('#hubHed',{timeout:8000}).catch(()=>fail('kalp kartı yok'));
  if(await p.$('#hubHed')){if(!/Thank you!/.test(await p.textContent('#hubHed'))||!(await p.$('#hubHed .hh-k')))fail('kalp kartı görünümü');await open.clr(p);await p.click('#hubHed');await W(p,300);if(!/Ela says thank you!/.test(await open.said(p)))fail('kalp kartı söylemedi')}
  // 3 en çok 2 kart
  await W(p,2200);await E(p,()=>{['hubHed','hubTes','hubSelam','hubDost'].forEach(id=>{const e=document.getElementById(id);if(e)e.remove()});const at=document.getElementById('hubDaily');
    at.insertAdjacentHTML('afterend','<button class="hub-dost" id="hubDost">d</button><button class="al-kart al-sel" id="hubSelam">s</button><button class="hub-dost" id="hubHed">h</button>')});await W(p,200);
  {const v=await E(p,()=>['hubHed','hubSelam','hubDost'].map(id=>{const e=document.getElementById(id);return !!e&&!e.hidden&&getComputedStyle(e).display!=='none'}));
    if(v.join()!=='true,true,false')fail('kart sınırı/öncelik: '+v.join());
    await E(p,()=>document.getElementById('hubHed').remove());await W(p,200);if(!(await gor(p,'#hubDost')))fail('yer açılınca bekleyen kart görünmedi');
    await E(p,()=>['hubSelam','hubDost'].forEach(id=>document.getElementById(id).remove()))}
  await p.close();
  // 3 yaş: raf yazısız
  {const q=await open({b,U,errs,age:3,noHide:true});await E(q,async()=>{await BDS_GEC.ready;await BDS_3D.yukle();__t.P.at41={log:[{t:Date.now(),id:'umi',i:0}]};__t.save();__t.show('kraf')});
    await q.waitForSelector('#krKas .krk-c',{timeout:8000}).catch(()=>fail('3 yaşta kasaba rafı yok'));if(await q.$('#krKas .krk-c b'))fail('3 yaşta raf kartında yazı var');await q.close()}
  await b.close();srv.stop()}catch(e){console.error(e);fail('istisna: '+e.message.split('\n')[0])}
  if(errs.length){console.log('HATA atolye43:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye43: tamam');process.exit(0)})();
