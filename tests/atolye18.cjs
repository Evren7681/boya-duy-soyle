// Sprint 18 "Kendi hikâyem": A Benim Haftam (Kütüphane'de Benim kitaplarım rafı, hafta bitince kitap silinmez),
// S18-2 bilmece kaynakları (Postane rengi, Şenlik eşyası, okunan kitap, 5–7 yaşta boyanan resim; az sorulan öne),
// S18-3 Bilmece kavanozu (Hazinem), B Akşam bilmecesi (sofra kartı, cevap ebeveyn tarafında), S18-4 ebeveynin seçtiği "Bugün için" kapıları.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const U=await srv.start();const b=await chromium.launch();
  const p=await open({b,U,errs,age:6,noHide:true});
  await E(p,()=>__t.show('at7'));await p.waitForTimeout(400);await E(p,()=>Promise.all([BDS_AT14.load(),BDS_AT15.load(),BDS_AT16.load()]));
  // ---- A · Benim Haftam ----
  await E(p,()=>{const d=__t.dk(),P=__t.P;P.at15=P.at15||{};P.at15.wk=[{d,k:'foto',en:'hedgehog',tr:'kirpi',a:'a_hedgehog'},{d,k:'tamir',en:'teddy bear',tr:'oyuncak ayı',a:'t_teddy'}];
    P.days=P.days||{};P.days[d]=P.days[d]||{};P.days[d].pics=['cat'];__t.save()});
  const bk=await E(p,()=>{const L=BDS_AT18.myBooks();return L.map(b=>({id:b.id,n:b.pages.length,mine:b.mine,t:b.pages.map(x=>x.t).join(' / ')}))});
  if(!bk.length||!bk[0].mine)fail('Benim Haftam kitabı yok');else{if(bk[0].n<5)fail('kitapta sayfa az: '+bk[0].n);if(!/hedgehog/.test(bk[0].t)||!/colored a cat/.test(bk[0].t))fail('kitap sayfaları anıları taşımıyor: '+bk[0].t)}
  await open.clr(p);await E(p,()=>BDS_AT7.open('kitap'));await p.waitForSelector('#a14My .a14-cov.new');
  await p.waitForFunction(()=>/new book about you/.test(window.__said.join(' ')),null,{timeout:5000}).catch(()=>fail('yeni kitapta Umi haber vermedi'));
  const id=bk[0]&&bk[0].id;await p.click(`#a14My [data-kb="${id}"]`);for(let i=0;i<12;i++){if(await E(p,i=>!!BDS_AT14.st().rd[i],id))break;await p.click('#a14Next');await p.waitForTimeout(120)}
  if(!(await E(p,i=>!!BDS_AT14.st().rd[i],id)))fail('Benim Haftam okununca işaretlenmedi');
  // hafta biter / anılar silinir → kitap kalır
  await E(p,()=>{__t.P.at15.wk=[];__t.P.days={};__t.save()});if(!(await E(p,i=>BDS_AT18.myBooks().some(b=>b.id===i),id)))fail('anılar silinince Benim Haftam kitabı kayboldu');
  // ---- S18-2 bilmece kaynakları ----
  await E(p,()=>{const a=BDS_AT14.st();a.mz=[];a.pc=['blue'];a.rd={};BDS_AT15.st().al=[];BDS_AT16.st().fx=[];BDS_AT16.st().si=['f_tent'];__t.P.done=['cat'];__t.save()});
  const src=await E(p,()=>[...new Set(BDS_AT17.pool().map(x=>x.src))].sort().join(','));if(src!=='boya,posta,senlik')fail('bilmece kaynakları beklenen değil: '+src);
  // az sorulan öne: posta ve senlik çözülmüşse sıradaki boya olur
  await E(p,()=>{__t.P.at17=__t.P.at17||{};__t.P.at17.qs=[{src:'posta',k:'blue',en:'blue',tr:'mavi',d:'2026-1-1'},{src:'senlik',k:'f_tent',en:'tent',tr:'çadır',d:'2026-1-1'}];BDS_AT17.reset();__t.show('hub')});
  await p.waitForSelector('#hubQuiz [data-hq]',{timeout:8000});const q=await E(p,()=>{const Q=BDS_AT17.quiz;return {src:Q.it.src,r:Q.opts.findIndex(o=>o.k===Q.it.k),en:Q.en,svg:document.querySelectorAll('#hubQuiz [data-hq] svg').length}});
  if(q.src!=='boya')fail('az sorulan anı öne geçmedi: '+q.src);if(!/You colored it/.test(q.en))fail('boyama sorusu metni yok: '+q.en);if(q.svg<3)fail('seçenek resimleri yok');
  await p.click(`[data-hq="${q.r}"]`);await p.waitForTimeout(300);const qs=await E(p,()=>__t.P.at17.qs.length);if(qs!==3)fail('çözülen bilmece kaydedilmedi: '+qs);
  // Postane rengi sorusu çizilebiliyor
  await E(p,()=>{__t.P.at17.qs=[];delete __t.P.at17.qd;__t.P.done=[];BDS_AT16.st().si=[];BDS_AT17.reset();__t.show('home');__t.show('hub')});await p.waitForSelector('#hubQuiz [data-hq] rect',{timeout:8000});
  if(!/Where is blue\? You took letters to the blue door/.test(await E(p,()=>BDS_AT17.quiz.en)))fail('postane sorusu yok');
  // ---- S18-3 Bilmece kavanozu ----
  await E(p,()=>{__t.P.at17.qs=[{src:'posta',k:'blue',en:'blue',tr:'mavi',d:__t.dk()},{src:'senlik',k:'f_tent',en:'tent',tr:'çadır',d:__t.dk()}];__t.P.albTop='st';__t.save();__t.show('album')});
  await p.waitForSelector('#hzJar .jar-i',{timeout:8000});const j=await E(p,()=>({stars:document.querySelectorAll('#hzJar .jar-v path[transform]').length,n:document.querySelectorAll('#hzJar .jar-i').length,num:(document.querySelector('#hzJar .jar-n')||{}).textContent}));
  if(j.stars!==2||j.n!==2)fail('kavanozda yıldız/resim sayısı yanlış: '+JSON.stringify(j));if(j.num!=='2')fail('5–7 yaşta kavanoz sayısı yok');
  await open.clr(p);await p.click('#hzJar [data-jr="0"]');await p.waitForTimeout(200);if(!/Tent!/.test(await open.said(p)))fail('kavanoz resmine dokununca Umi söylemedi');
  // ---- B Akşam bilmecesi ----
  await E(p,()=>__t.show('parent'));await p.waitForSelector('#pSofQ',{timeout:8000});const sq=await p.textContent('#pSofQ');
  if(!/Akşam bilmecesi/.test(sq)||!/Cevap: .*(Çadır|Mavi)/.test(sq))fail('sofra kartında bilmece yok: '+sq.slice(0,120));
  await p.close();
  // ---- S18-4 ebeveynin seçtiği kapılar (3–4 yaş) ----
  const y=await open({b,U,errs,age:3,noHide:true});await E(y,()=>__t.show('parent'));await y.waitForTimeout(500);await E(y,()=>{const t=document.querySelector('#pTabs [data-pt="plan"]');t&&t.click()});
  await y.waitForSelector('#pKapi [data-kapi]',{timeout:8000});const ks=['firin','muze','tamir','senlik','vet'];for(const k of ks){await y.click(`#pKapi [data-kapi="${k}"]`);await y.waitForTimeout(80)}
  const T=await E(y,()=>BDS_AT7.st().today);if(!T||T.length!==4)fail('en çok 4 kapı seçilmeli: '+JSON.stringify(T));
  if(await y.isHidden('#pKapiAuto'))fail('Umi seçsin düğmesi yok');
  await E(y,()=>__t.show('at7'));await y.waitForSelector('#at7 .a7-today [data-a7]');const D=await E(y,()=>[...document.querySelectorAll('#at7 .a7-today [data-a7]')].map(b=>b.dataset.a7));
  if(JSON.stringify(D)!==JSON.stringify(T))fail('3–4 yaş kapıları ebeveynin seçimi değil: '+D+' / '+T);
  if(await y.$('#at7 .a7-tour')&&!(await E(y,()=>!!document.querySelector('#at7 .a7-today .a7-room.sug'))))fail('davet, listede olmayan kapıyı gösteriyor');
  // 3–4 yaşta boyama sorusu yok
  if(await E(y,()=>{__t.P.done=['cat'];return BDS_AT17.pool().some(x=>x.src==='boya')}))fail('3–4 yaşta boyama sorusu çıkıyor');
  await E(y,()=>__t.show('parent'));await y.waitForTimeout(300);await E(y,()=>{const t=document.querySelector('#pTabs [data-pt="plan"]');t&&t.click()});await y.waitForSelector('#pKapiAuto');await y.click('#pKapiAuto');
  if(await E(y,()=>!!BDS_AT7.st().today))fail('Umi seçsin seçimi temizlemedi');await y.close();
  await b.close();srv.stop();if(errs.length){console.log('HATA atolye18:\n - '+errs.join('\n - '));process.exit(1)}console.log('atolye18: tamam')})().catch(e=>{console.error(e);process.exit(1)});
