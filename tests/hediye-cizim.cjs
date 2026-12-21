// Sprint 10 · Hediye Çizim: Hazinem'de "Bir resmini hediye et" → resim seç → kardeş ya da Ailem → kardeşin ana ekranında 🎁 → açınca resim + Teşekkürler
// → Hazinem'de "Hediyeler"; aileye gidenler ebeveyn panelinde. Dokunma hedefleri ≥ 96 px; her şey cihazda.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const IMG='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#fdd835"/></svg>');
  const p=await open({b,U,errs,age:4,noHide:true});const host=new URL(U).host,dis=[];p.on('request',r=>{try{const h=new URL(r.url()).host;if(h&&h!==host)dis.push(r.url())}catch(e){}});
  await P(p,img=>{const A=window.BDS_APP;A.profiles.push({id:'p2',name:'Deniz',age:6,av:A.profiles[0].av});A.S.set('profiles',A.profiles);A.S.set('g_'+A.pid,[{t:1,img,d:__t.dk()}]);__t.P.albTop='st';__t.save()},IMG);
  const give=async to=>{await P(p,()=>__t.show('hub'));await P(p,()=>__t.show('album'));await W(p,400);
    if(!(await p.$('#hdGive'))){fail('Hediye et düğmesi yok');return false}await clr(p);await p.click('#hdGive');await W(p,400);
    if(await p.locator('#hediye.on [data-hda]').count()!==1){fail('resim seçimi yok');return false}
    const sz=await P(p,()=>{const r=document.querySelector('#hediye [data-hda]').getBoundingClientRect();return Math.min(r.width,r.height)});if(sz<96)fail('resim hedefi küçük: '+sz);
    if(!/Which picture is your gift\?/.test(await said(p)))fail('soru söylenmedi');
    await p.click('#hediye [data-hda="0"]');await W(p,200);if(!(await p.$('#hediye [data-hdt="p2"]'))||!(await p.$('#hediye [data-hdt="aile"]'))){fail('alıcılar yok');return false}
    await clr(p);await p.click(`#hediye [data-hdt="${to}"]`);await W(p,600);if(!/You made a gift! That is so kind!/.test(await said(p)))fail('teşekkür/övgü yok');
    await W(p,2600);if(await p.isVisible('#hediye.on'))fail('hediye penceresi kapanmadı');return true};
  if(await give('p2')){const l=await P(p,()=>JSON.parse(localStorage.getItem('bds_hediye')||'[]'));if(l.length!==1||l[0].to!=='p2')fail('hediye kaydı: '+JSON.stringify(l))}
  await give('aile');
  if(await p.$('#hdKutu'))fail('gönderenin ekranında kutu çıktı');
  await P(p,()=>__t.show('who'));await W(p,300);await clr(p);await p.click('#whoList [data-pid="p2"]');await W(p,300);await P(p,()=>{__t.P.hideD=__t.dk();__t.save();__t.show('home');__t.show('hub')});await W(p,900);
  if(!(await p.isVisible('#hdKutu')))fail('kardeşin ana ekranında 🎁 yok');else{
    if(!/You have a gift!/.test(await said(p)))fail('hediye duyurusu yok');
    await p.click('#hdKutu',{force:true});await W(p,500);if(!(await P(p,()=>{const i=document.querySelector('#hediye .hd-img');return !!(i&&/^data:/.test(i.src))})))fail('hediye resmi görünmedi');
    if(!/Deniz|Çocuk/.test(await p.textContent('#hediye'))&&!(await p.$('#hediye .hd-from')))fail('kimden bilgisi yok');
    await clr(p);await p.click('#hdOk');await W(p,300);if(!/Thank you!/.test(await said(p)))fail('teşekkür söylenmedi');if(await p.$('#hdKutu'))fail('açıldıktan sonra kutu duruyor')}
  await P(p,()=>{__t.P.albTop='st';__t.save();__t.show('album')});await W(p,500);if(await p.locator('#hdSec .hd-got figure').count()!==1)fail('Hazinem\'de alınan hediye yok');
  await P(p,()=>__t.show('parent'));await W(p,500);if(await p.locator('#pHediye figure').count()!==1)fail('ebeveyn panelinde aile hediyesi yok');
  if(dis.length)fail('dış istek: '+dis.slice(0,2).join(','));
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('hediye-cizim: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('hediye-cizim: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
