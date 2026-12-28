// Sprint 26 (Ö1 · Z1 · A · B): ebeveyn "Bu hafta" kutusu + katlanır haftalık kartlar, 5–7 yaşta Keşif odasında ikinci zorluk (oda bir kez bitince),
// oda bitince Umi'nin "Hangisini sevdin?" sorusu, rüzgâr çanında kendi ezgisi → uyku ekranında "Senin ezgin".
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);const U=await srv.start();const b=await chromium.launch();
  const kapat=p=>E(p,()=>{const o=document.getElementById('k3Oda');if(o){o.classList.remove('on');o.innerHTML=''}});
  const hazirla=async p=>{await E(p,()=>{pk2();return pk4()});await p.waitForFunction(()=>window.BDS_PACK109&&window.BDS_KITLER,null,{timeout:30000});
    await kapat(p);await E(p,()=>__t.show('games'));await p.waitForSelector('#k3OdaGo',{timeout:15000,state:'attached'});await E(p,()=>document.getElementById('k3OdaGo').click());await W(p,300)};
  const odaya=async(p,k)=>{await E(p,k=>{const q=s=>document.querySelector(s);const bk=q('[data-k3odageri]');if(bk)bk.click();if(!q(`#k3Oda [data-k3oda="${k}"]`)){const gb=q('[data-k3grupgeri]');if(gb)gb.click();q(`#k3Oda [data-k3odalar*=",${k},"]`).click()}q(`#k3Oda [data-k3oda="${k}"]`).click()},k);await W(p,300)};
  const tik=async(p,sel)=>{await E(p,s=>document.querySelector(s).click(),sel);await W(p,110)};
  const yildiz=p=>E(p,()=>window.BDS_APP.P.stars);
  const p=await open({b,U,errs,age:6,noHide:true});
  // ---------- Ö1 ebeveyn özeti ----------
  await p.waitForFunction(()=>window.BDS_AT26,null,{timeout:15000}).catch(()=>fail('atolye26 yüklenmedi'));
  await E(p,()=>__t.show('parent'));await p.waitForSelector('#pBuHafta',{timeout:8000}).catch(()=>fail('Bu hafta kutusu yok'));await W(p,1000);
  if(await p.$('#pBuHafta')){const t=await p.textContent('#pBuHafta');if(!/gün oynadı/.test(t)||!/resim boyadı/.test(t)||!/yeni kelime/.test(t))fail('Bu hafta sayıları yok: '+t);if(!/sohbet sorusu/.test(t))fail('Bu hafta kutusunda sohbet sorusu yok');
    const sira=await E(p,()=>{const L=[...document.querySelectorAll('#parent [data-pt="ozet"]')].map(x=>x.id);return [L.indexOf('pBuHafta'),L.indexOf('pHl')]});if(sira[0]!==sira[1]+1)fail('Bu hafta kutusu başta değil: '+sira)}
  const kat=await E(p,()=>['pGun','pKamp','pHafta','pMail','pRo','pAy'].filter(id=>{const c=document.getElementById(id);return c&&c.classList.contains('pk-kat')&&!c.classList.contains('acik')}));
  if(kat.length<4)fail('kartlar katlanmadı: '+kat);
  if(await p.$('#pKamp')){if(await p.isVisible('#pKamp p'))fail('katlı kartın içi görünüyor');await p.click('#pKamp>h3');await W(p,200);if(!(await p.isVisible('#pKamp p')))fail('başlığa dokununca kart açılmadı');
    if(await E(p,()=>document.querySelector('#pKamp>h3').getAttribute('aria-expanded'))!=='true')fail('aria-expanded güncellenmedi');
    if(!(await E(p,()=>JSON.parse(localStorage.getItem('bds_pkat')||'{}').pKamp)))fail('açık kart hatırlanmadı')}
  // ---------- Z1 ikinci zorluk ----------
  await E(p,()=>{const P=BDS_APP.P;P.at25=P.at25||{};P.at25.pas={102:{d:__t.dk(),em:'🫧',t:'x'},104:{d:__t.dk(),em:'🍦',t:'x'},108:{d:__t.dk(),em:'🎐',t:'x'},109:{d:__t.dk(),em:'🍁',t:'x'}};__t.save()});
  await hazirla(p);
  await odaya(p,104);if(await E(p,()=>BDS_MG().G.sip.length)!==4)fail('usta dondurma siparişi 4 top değil');
  {await p.waitForFunction(()=>window.BDS_MG&&BDS_MG()&&BDS_MG().G,null,{timeout:8000}).catch(()=>{});/* Sprint 36: oyun başlamadan okuma (yük altında) */const sip=await E(p,()=>BDS_MG().G.sip.slice()),yan=await E(p,s=>BDS_PACK104.ICE_CREAM_FLAVORS_4.find(x=>x.id!==s).id,sip[0]);for(let i=0;i<2;i++)await tik(p,`#k3Oyun [data-mg="tat"][data-v="${yan}"]`);
    if(!(await p.$(`#k3Oyun .k3-ipucu[data-mg="tat"][data-v="${sip[0]}"]`)))fail('dondurma: iki yanlıştan sonra doğru tat parlamıyor')}
  await odaya(p,108);if(await E(p,()=>BDS_MG().G.seq.length)!==4)fail('usta ezgi 4 nota değil');
  await odaya(p,102);if(await E(p,()=>BDS_MG().G.hedef)!==7)fail('usta baloncuk 7 değil');
  await odaya(p,109);if(!/one more leaf/i.test(await (async()=>{for(const v of ['maple_leaf','oak_leaf','ginkgo_leaf'])await tik(p,`#k3Oyun [data-mg="yaprak"][data-v="${v}"]`);await open.clr(p);await tik(p,'#k3Oyun [data-mg="damga"]');return open.said(p)})()))fail('usta yaprak defteri 4 yaprak istemiyor');
  await odaya(p,103);if(await E(p,()=>BDS_MG().G.vis.length)!==0)fail('tren başlangıç durumu bozuk');
  // ---------- A Umi'nin sorusu ----------
  await odaya(p,101);for(let i=0;i<4;i++)await tik(p,'#k3Oyun [data-mg="it"]');
  await p.waitForSelector('#k3Soru [data-k3soru]',{timeout:5000}).catch(()=>fail('oda bitince Umi\'nin sorusu çıkmadı'));
  if(await p.$('#k3Soru')){const n=await E(p,()=>document.querySelectorAll('#k3Soru [data-k3soru]').length);if(n!==2)fail('soruda iki seçenek yok: '+n);
    const z=await E(p,()=>Math.min(...[...document.querySelectorAll('#k3Soru [data-k3soru]')].map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(z<96)fail('soru düğmesi küçük '+z);
    if(!/Which one did you like/.test(await open.said(p)))fail('Umi soruyu sormadı');
    await open.clr(p);const y0=await yildiz(p);await tik(p,'#k3Soru [data-k3soru]');if(await p.$('#k3Soru'))fail('seçimden sonra soru kalkmadı');if(!/You like the/.test(await open.said(p)))fail('Umi seçimi tekrar etmedi');if(await yildiz(p)!==y0)fail('soruda yıldız verildi (doğru/yanlış yok)')}
  // ---------- B ezgi defteri ----------
  await odaya(p,108);const y1=await yildiz(p);await open.clr(p);await tik(p,'#k3Oyun [data-mg="kendi"]');if(!/Make your own song/.test(await open.said(p)))fail('kendi ezgi yönergesi yok');
  for(const v of [2,0,3])await tik(p,`#k3Oyun [data-mg="boru"][data-v="${v}"]`);
  const ez=await E(p,()=>(BDS_APP.P.at26||{}).ezgi);if(!ez||ez.n.join()!=='2,0,3')fail('ezgi kaydedilmedi: '+JSON.stringify(ez));if(await yildiz(p)!==y1)fail('kendi ezgide yıldız verildi');
  await kapat(p);await E(p,()=>__t.show('stop'));await p.waitForSelector('#stopEzgi',{timeout:8000}).catch(()=>fail('uyku ekranında Senin ezgin yok'));
  if(await p.$('#stopEzgi')){const h=await E(p,()=>document.getElementById('stopEzgi').getBoundingClientRect().height);if(h<96)fail('ezgi düğmesi küçük '+h);
    await open.clr(p);await p.click('#stopEzgi');await p.waitForFunction(()=>/your own song|Bu senin ezgin/.test(window.__said.join(' ')),null,{timeout:4000}).catch(()=>fail('ezgide Umi söylemedi'))}
  await p.close();
  // ---------- 3–4 yaş: usta yok ----------
  const q=await open({b,U,errs,age:4,noHide:true});await E(q,()=>{const P=BDS_APP.P;P.at25={pas:{104:{d:__t.dk(),em:'🍦',t:'x'},108:{d:__t.dk(),em:'🎐',t:'x'}}};__t.save()});await hazirla(q);
  await odaya(q,104);if(await E(q,()=>BDS_MG().G.sip.length)!==1)fail('3–4 yaşta dondurma zorlaştı');await odaya(q,108);if(await E(q,()=>BDS_MG().G.seq.length)!==2)fail('3–4 yaşta ezgi zorlaştı');
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye26:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye26: tamam')})().catch(e=>{console.error(e);process.exit(1)});
