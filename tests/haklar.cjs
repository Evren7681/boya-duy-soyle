// Haklar ve özellik bayrakları (haklar.js): ücret kancası kapalıyken hiçbir şey değişmez; açıldığında premium içerik çocuğa
// Sprint 30: masal işlevleri masal-ekran.js'te (app.js'ten sonra yüklenir); __t bunları get ile çağrı anında okur. Denetimler aynı.
// "kilitli" diye gösterilmez, listelerden sessizce çıkar; aile paketi hakkı gelince geri döner. Her iki durumda da çocuk
// ekranlarında fiyat, satın alma, abonelik ya da "premium" sözü yer almaz (oyun ortasında ödeme duvarı yok).
const {chromium}=require('playwright');const srv=require('./serve.cjs');
// TL tek başına bir sözcükse yakalanır; Türkçe harflerin arasındaki "tl" (ör. "Sütlü") para birimi değildir
const YASAK=/₺|\$\s?\d|€|(?<![\p{L}\d])TL(?![\p{L}\d])|fiyat|premium|abonelik|abone ol|satın al(?!ma (yok|bağlantısı yok))|ücretli|kilidi aç|unlock|buy now|subscribe/iu;
const COCUK=['journey','home','tales','atelier','games','listen','album','color','garage','tailor','song','night'];
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  async function ac(flags,age){
    const cx=await b.newContext({viewport:{width:1024,height:768},serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
    await p.addInitScript(f=>{if(f)window.BDS_FLAGS=f;const ss=window.speechSynthesis;if(ss)ss.speak=u=>setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)},flags);
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,openPic,ageOK,get renderTales(){return typeof renderTales!=="undefined"?renderTales:null}}}')})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));return {cx,p}}
  const say=p=>p.evaluate(()=>({pics:PICS.filter(__t.ageOK).length,prem:PICS.filter(x=>x.tier==='premium').length,
    tales:(__t.show('tales'),document.querySelectorAll('#taleList [data-tale],#taleList button').length),
    songs:(__t.show('listen'),document.querySelectorAll('#songMenu [data-song]').length),locked:PICS.filter(x=>Haklar.kilitli(x)).length}));
  async function tara(p,ad){for(const s of COCUK){await p.evaluate(s=>s==='color'?__t.openPic('apple'):__t.show(s),s);await p.waitForTimeout(350);
    const t=await p.evaluate(()=>{const R=document.querySelector('.scr.on');if(!R)return '';return R.innerText+' '+[...R.querySelectorAll('[aria-label],[title]')].map(e=>(e.getAttribute('aria-label')||'')+' '+(e.getAttribute('title')||'')).join(' ')});
    const m=t.match(YASAK);if(m)fail(`${ad} ${s}: çocuk ekranında ödeme sözü "${m[0]}"`)}}
  // 1. bayrak kapalı (bugünkü durum): hiçbir şey kilitli değil
  {const {cx,p}=await ac(null,6);const a=await say(p);
   if(a.locked!==0)fail('bayrak kapalıyken kilitli içerik var: '+a.locked);if(a.prem<1)fail('premium katmanı dağıtılmamış (tiers.js)');
   if(await p.evaluate(()=>Haklar.acik('ucret')))fail('ucret bayrağı varsayılan olarak açık');
   await tara(p,'kapalı');globalThis.KAPALI=a;if(process.env.AYRINTI)console.log("kapalı",a);await cx.close()}
  // 2. bayrak açık, hak yok: premium içerik listelerden çıkar, çocuk "kilit" görmez
  {const {cx,p}=await ac({ucret:true},6);const a=await say(p),K=globalThis.KAPALI;
   if(!(a.pics<K.pics))fail(`premium resimler listeden çıkmadı (${a.pics} / ${K.pics})`);
   if(!(a.tales<K.tales))fail(`premium masallar listeden çıkmadı (${a.tales} / ${K.tales})`);
   if(!(a.songs<K.songs))fail(`premium şarkılar listeden çıkmadı (${a.songs} / ${K.songs})`);
   if(a.pics<8||a.tales<4||a.songs<1)fail('ücretsiz içerik çok azaldı: '+JSON.stringify(a));
   if(process.env.AYRINTI)console.log("açık",a);await tara(p,'açık');
   // 3. aile paketi hakkı gelince her şey geri döner ve hak cihazda kalır
   await p.evaluate(()=>Haklar.ver('aile'));const c=await say(p);
   if(c.pics!==K.pics||c.tales!==K.tales||c.songs!==K.songs)fail('aile paketiyle içerik geri dönmedi: '+JSON.stringify(c)+' '+JSON.stringify(K));
   if(await p.evaluate(()=>Haklar.ver('bilinmeyen')))fail('bilinmeyen hak verildi');
   await p.reload();await p.waitForTimeout(800);if(!(await p.evaluate(()=>Haklar.var('aile'))))fail('hak yeniden açılışta kayboldu');
   await cx.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('HAKLAR:\n- '+errs.join('\n- '));process.exit(1)}
  console.log('haklar: tamam (bayrak kapalı: kilit yok; açık: premium sessizce çıkar, aile paketiyle döner; çocuk ekranında ödeme sözü yok)')})().catch(e=>{console.error(e);process.exit(1)});
