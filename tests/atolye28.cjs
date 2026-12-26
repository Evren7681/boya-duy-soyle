// Sprint 28 (K1 · ilerleme · A · B): masal sonunda seçilen kahraman masal kapağında selam verir (#tlSelam), Hazinem'de haftanın favorisi (#hzFav),
// ebeveyn "Bu hafta" kutusunda ikinci zorluğa geçen odalar + en çok sevdiği kahraman, 5–7 yaşta Umi'nin sorusunda sesle seçim (🎤, ebeveyn mikrofonu açtıysa).
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const U=await srv.start();const b=await chromium.launch();
  const masallar=p=>E(p,()=>TALL().filter(x=>!x.ser&&x.scenes&&x.scenes.length>=3&&x.scenes.every(s=>s.w&&byId(s.w))).map(t=>t.id));
  const bitir=async(p,id)=>{await E(p,i=>openTale(i,'listen'),id);await W(p,900);await E(p,()=>{stopSpeech();finishTale()});await p.waitForSelector('#tlSoru [data-tlsoru]',{timeout:6000}).catch(()=>fail('masal sonunda soru yok'));
    await E(p,()=>document.querySelectorAll('#cele,#win').forEach(x=>x.classList.remove('on')));await W(p,300)};
  const p=await open({b,U,errs,age:6,noHide:true});await p.waitForFunction(()=>window.BDS_AT27&&window.BDS_AT26,null,{timeout:15000}).catch(()=>fail('modüller yüklenmedi'));
  const T=await masallar(p);if(T.length<2)fail('uygun masal yok');
  // mikrofon kapalıyken sesle seçim düğmesi yok
  await bitir(p,T[0]);if(await p.$('#tlSoru .ses-mic'))fail('mikrofon kapalıyken Söyle düğmesi çıktı');
  const sec=await E(p,()=>document.querySelector('#tlSoru [data-tlsoru]').dataset.tlsoru);await E(p,()=>document.querySelector('#tlSoru [data-tlsoru]').click());await W(p,200);
  if(await E(p,()=>((BDS_APP.P.at27||{}).fav||{}).id)!==sec)fail('seçilen kahraman kaydedilmedi');
  // K1 kapakta selam
  await E(p,i=>openTale(i),T[1]);await p.waitForSelector('#tlSelam',{timeout:6000}).catch(()=>fail('masal kapağında kahraman selamı yok'));
  if(await p.$('#tlSelam')){const z=await E(p,()=>{const r=document.getElementById('tlSelam').getBoundingClientRect();return Math.min(r.width,r.height)});if(z<96)fail('selam düğmesi küçük '+z);
    await open.clr(p);await p.click('#tlSelam');await W(p,300);if(!/says hello/.test(await open.said(p)))fail('selamda Umi söylemedi');if(await p.isHidden('#tlCover'))fail('selam kapağı kapattı')}
  // B Hazinem
  await E(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await p.waitForSelector('#hzFav',{timeout:8000}).catch(()=>fail('Hazinem\'de haftanın favorisi yok'));
  if(await p.$('#hzFav')){const en=await E(p,i=>byId(i).en,sec);if(!(await p.textContent('#hzFav')).includes(en))fail('favori adı yanlış')}
  // ebeveyn ilerleme satırı
  await E(p,()=>{const P=BDS_APP.P;P.at25=P.at25||{};P.at25.pas={104:{d:__t.dk(),em:'🍦',t:'Dondurma Arabası'},103:{d:__t.dk(),em:'🚂',t:'Yıldız Treni'}};__t.save();__t.show('parent')});
  await p.waitForSelector('#pBuHafta .pbh-i',{timeout:8000}).catch(()=>fail('Bu hafta kutusunda ilerleme satırı yok'));
  if(await p.$('#pBuHafta .pbh-i')){const t=await p.textContent('#pBuHafta .pbh-i');if(!/2 oda ikinci zorluğa geçti/.test(t)||!/Dondurma Arabası/.test(t))fail('usta odalar satırı yanlış: '+t);if(!/en çok sevdiği/.test(t))fail('favori satırı yok: '+t)}
  // A sesle seçim: sahte tanıyıcı ikinci seçeneği söyler
  await E(p,()=>{micOn=true;window.__srSay=null;window.webkitSpeechRecognition=window.SpeechRecognition=class{start(){setTimeout(()=>{const t=window.__srSay||'';this.onresult&&this.onresult({results:[[{transcript:t}]]});this.onend&&this.onend()},50)}stop(){}abort(){}}});
  await E(p,()=>__t.show('tales'));await bitir(p,T[1]);
  if(!(await p.$('#tlSoru .ses-mic')))fail('mikrofon açıkken Söyle düğmesi yok');else{
    const z=await E(p,()=>{const r=document.querySelector('#tlSoru .ses-mic').getBoundingClientRect();return Math.min(r.width,r.height)});if(z<96)fail('Söyle düğmesi küçük '+z);
    await E(p,()=>{window.__srSay='banana'});await open.clr(p);await E(p,()=>document.querySelector('#tlSoru .ses-mic').click());await W(p,300);
    if(!/did not catch/.test(await open.said(p)))fail('anlaşılmayan seste nazik tekrar yok');if(!(await p.$('#tlSoru')))fail('anlaşılmayan seste soru kapandı');
    const ik=await E(p,()=>{const b=document.querySelectorAll('#tlSoru [data-tlsoru]')[1];window.__srSay=b.getAttribute('aria-label').toLowerCase();return b.dataset.tlsoru});
    await open.clr(p);await E(p,()=>document.querySelector('#tlSoru .ses-mic').click());await W(p,400);
    if(await p.$('#tlSoru'))fail('sesle seçim soruyu kapatmadı');if(await E(p,()=>((BDS_APP.P.at27||{}).fav||{}).id)!==ik)fail('sesle seçilen kahraman kaydedilmedi');if(!/You like the/.test(await open.said(p)))fail('sesle seçimde Umi tekrar etmedi')}
  await p.close();
  // 3–4 yaş: mikrofon açık olsa da Söyle yok; selam yine çıkar
  const q=await open({b,U,errs,age:4,noHide:true});await q.waitForFunction(()=>window.BDS_AT27,null,{timeout:15000});await E(q,()=>{micOn=true;window.webkitSpeechRecognition=class{start(){}}});
  const T2=await masallar(q);await bitir(q,T2[0]);if(await q.$('#tlSoru .ses-mic'))fail('3–4 yaşta Söyle düğmesi çıktı');
  await E(q,()=>document.querySelector('#tlSoru [data-tlsoru]').click());await W(q,200);await E(q,i=>openTale(i),T2[1]);await q.waitForSelector('#tlSelam',{timeout:6000}).catch(()=>fail('3–4 yaşta kapakta selam yok'));
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye28:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye28: tamam')})().catch(e=>{console.error(e);process.exit(1)});
