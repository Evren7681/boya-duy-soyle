// Haftalık Gelişim Kartı: cihazda üretilen 1080×1350 PNG; yalnız ilk ad (isteğe bağlı), soyad/fotoğraf yok, ağ isteği yok.
// Sprint 31: ebeveyn paneli ebeveyn-panel.js'te (app.js'ten sonra yüklenir); __t bu adları get ile çağrı anında okur. Denetimler aynı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);
  const start=async()=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail('JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={get wkCardMake(){return wkCardMake},get wkCardOpen(){return wkCardOpen},get wkCardData(){return wkCardData},weekReport,cardName,learn,day,save,prof,get P(){return P}}}');r.fulfill({response:res,body:t})});
    await p.addInitScript(()=>{window.__txt=[];const f=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(t,...a){window.__txt.push(String(t));return f.call(this,t,...a)}});
    await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');return p};
  const make=(p,o)=>p.evaluate(async o=>{window.__txt=[];const c=await __t.wkCardMake(o);const u=c.toDataURL('image/png');return {w:c.width,h:c.height,png:u.startsWith('data:image/png'),len:u.length,txt:window.__txt.join(' | ')}},o||{});
  // boş hafta
  {const p=await start();const r=await make(p);
    if(r.w!==1080||r.h!==1350||!r.png)fail('kart 1080×1350 PNG değil: '+JSON.stringify([r.w,r.h,r.png]));
    if(!/birlikte başlayalım/.test(r.txt))fail('boş haftada sıcak başlangıç metni yok');if(/Çocuk 1/.test(r.txt))fail('isimsiz profilde "Çocuk 1" yazıyor');
    if(!/Küçük ressamımızın haftası/.test(r.txt))fail('isimsiz profilde genel başlık yok');
    // dolu hafta + soyadlı isim
    await p.evaluate(()=>{const pr=__t.prof();pr.name='Ela Nur Yılmaz';delete pr.auto;['cat','dog','sun','apple'].forEach(w=>{__t.learn(w);const d=__t.day();d.words=d.words||[];if(!d.words.includes(w))d.words.push(w)});const d=__t.day();d.col=2;d.tl=3;d.sec=900;__t.save()});
    /* Sprint 36: açılıştan sonra boşta yüklenen ek dosyalar (yayın paketinde acilis-ek.js / studio-ek.js) bitsin; kartın kendisi ağa çıkmamalı (kontrol aynı) */await p.waitForLoadState('networkidle').catch(()=>{});await p.waitForTimeout(400);
    const reqs=[];const on=q=>{const u=q.url();if(!/^(data|blob):/.test(u))reqs.push(u)};p.on('request',on);
    const f=await make(p);p.off('request',on);
    if(reqs.length)fail('kart üretilirken ağ isteği yapıldı: '+reqs.slice(0,3));
    const D=await p.evaluate(()=>{const d=__t.wkCardData(),r=__t.weekReport();return {d,rw:r.words.length,rc:r.col}});
    if(D.d.words!==D.rw)fail('kelime sayısı raporla aynı değil');if(D.d.draw<D.rc)fail('çizim sayısı boyamaları içermiyor');if(D.d.tales!==3)fail('masal sayısı yanlış: '+D.d.tales);
    if(!f.txt.includes(`| ${D.d.words} |`)&&!f.txt.startsWith(`${D.d.words} `)&&!f.txt.includes(` ${D.d.words} |`))fail('kelime sayısı kartta yok: '+f.txt.slice(0,200));
    if(!/Ela'nın haftası/.test(f.txt))fail('ilk ad (doğru ekle) yok: '+f.txt.slice(0,160));if(/Nur|Yılmaz/.test(f.txt))fail('kartta ikinci ad/soyad var');
    if(!/cat/.test(f.txt))fail('öğrenilen kelimeler kartta yok');if(/\b[3-7] yaş\b|yaşında/.test(f.txt))fail('kartta yaş bilgisi var');
    const n=await make(p,{name:false});if(/Ela/.test(n.txt))fail('"İsim görünsün" kapalıyken isim yazıyor');
    // önizleme penceresi + isim seçeneği
    await p.evaluate(()=>__t.wkCardOpen());await p.waitForTimeout(600);
    if(!await p.isVisible('#jrDlg #wkImg'))fail('önizleme açılmadı');const s1=await p.getAttribute('#wkImg','src');
    await p.click('#wkNm');await p.waitForTimeout(600);const s2=await p.getAttribute('#wkImg','src');if(s1===s2)fail('isim seçeneği kartı değiştirmedi');
    if(!/hiçbir yere gönderilmedi/.test(await p.textContent('#jrBox')))fail('gizlilik notu yok');
    await p.close()}
  await b.close();await srv.stop();
  if(errs.length){console.error('HATA:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: haftalık gelişim kartı cihazda 1080×1350 PNG; sayılar raporla aynı, yalnız ilk ad (Ela\'nın), isim kapatılabilir, soyad/yaş yok, ağ isteği yok, boş hafta sıcak metinli.')})();
