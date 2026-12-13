// Hesap sunucusu testi: worker'ı yerel D1 ile çalıştırır (wrangler dev), önce API'yi doğrudan,
// sonra uygulamanın kendisiyle dener (kayıt → eşitleme → ikinci cihazda giriş).
// Çalıştırma: npm run test:server
const {spawn,execFileSync}=require('child_process');const fs=require('fs'),os=require('os'),path=require('path');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
const DIR=path.join(__dirname,'..','server');
const PERSIST=fs.mkdtempSync(path.join(os.tmpdir(),'bds-d1-'));   // her çalıştırmada boş veritabanı
const PORT=8790+Math.floor(Math.random()*100);
const errs=[];const ok=(c,m)=>{if(!c)errs.push(m)};
const W={sıfır:0,bir:1,iki:2,üç:3,dört:4,beş:5,altı:6,yedi:7,sekiz:8,dokuz:9};
const gate=async p=>{const q=(await p.textContent('#gQ')).toLowerCase().split(/\s+/);for(const d of String(W[q[0]]*W[q[2]]))await p.click(`#gPad button[data-n="${d}"]`);await p.click('#gOk');await p.waitForTimeout(400)};
(async()=>{
  const U=await srv.start();const ORIGIN=U.replace(/\/$/,'');
  execFileSync('npx',['wrangler','d1','execute','boya-duy-soyle','--local','--persist-to',PERSIST,'--file','schema.sql'],{cwd:DIR,stdio:'ignore'});
  const w=spawn('npx',['wrangler','dev','--local','--persist-to',PERSIST,'--port',String(PORT),'--ip','127.0.0.1','--var','DEV_SHOW_CODE:1','--var','ALLOWED_ORIGINS:'+ORIGIN],{cwd:DIR,stdio:['ignore','pipe','pipe']});
  let log='';w.stdout.on('data',d=>log+=d);w.stderr.on('data',d=>log+=d);
  const A=`http://127.0.0.1:${PORT}`;
  for(let i=0;i<120;i++){try{await fetch(A+'/x');break}catch(e){await new Promise(r=>setTimeout(r,500))}}
  const call=async(m,p,b,tok)=>{const r=await fetch(A+p,{method:m,headers:Object.assign({'Content-Type':'application/json',Origin:ORIGIN},tok?{Authorization:'Bearer '+tok}:{}),body:b?JSON.stringify(b):undefined});let d={};try{d=await r.json()}catch(e){}return {s:r.status,d,h:r.headers}};
  try{
    // ---- API ----
    let r=await call('POST','/api/register',{name:'Ayşe',email:'Ayse@Ornek.com',phone:'0532 111 22 33',password:'kisa',kvkk:true});ok(r.s===400&&/8 karakter/.test(r.d.message),'kısa şifre reddedilmedi');
    r=await call('POST','/api/register',{name:'Ayşe',email:'ayse@ornek.com',phone:'0532 111 22 33',password:'gizli1234'});ok(r.s===400,'kvkk onayı olmadan kayıt kabul edildi');
    r=await call('POST','/api/register',{name:'Ayşe',email:'Ayse@Ornek.com',phone:'0532 111 22 33',password:'gizli1234',kvkk:true,mkt:false});ok(r.s===201&&/^[0-9a-f]{64}$/.test(r.d.token||''),'kayıt başarısız: '+JSON.stringify(r.d));
    ok(r.h.get('access-control-allow-origin')===ORIGIN,'CORS başlığı yok');
    const t1=r.d.token;
    r=await call('POST','/api/register',{name:'Can',email:'baska@ornek.com',phone:'5321112233',password:'gizli1234',kvkk:true});ok(r.s===409,'aynı telefonla ikinci kayıt engellenmedi');
    r=await call('GET','/api/me',null,t1);ok(r.d.user&&r.d.user.email==='ayse@ornek.com'&&r.d.user.phone==='05321112233','me yanlış');
    r=await call('POST','/api/login',{id:'05321112233',password:'yanlis123'});ok(r.s===401,'yanlış şifre kabul edildi');
    r=await call('POST','/api/login',{id:'+90 532 111 22 33',password:'gizli1234'});ok(r.s===200&&r.d.user&&r.d.user.name==='Ayşe','telefonla giriş olmadı');
    const t2=r.d.token;
    r=await call('PUT','/api/sync',{items:[{k:'profiles',v:'[{"id":"a"}]',t:100},{k:'p_a',v:'{"stars":3}',t:100}]},t1);ok(r.d.items&&r.d.items.length===2,'eşitleme yazılmadı');
    r=await call('PUT','/api/sync',{items:[{k:'p_a',v:'{"stars":1}',t:50}]},t2);ok(r.d.items&&r.d.items.find(x=>x.k==='p_a').v==='{"stars":3}','eski kayıt yenisinin üstüne yazdı');
    r=await call('PUT','/api/sync',{items:[{k:'../evil',v:'1',t:1}]},t1);ok(r.s===400,'geçersiz anahtar kabul edildi');
    r=await call('PUT','/api/me',{mkt:true},t1);ok(r.d.user&&r.d.user.mkt===true,'ileti izni güncellenmedi');
    r=await call('GET','/api/export',null,t1);ok(r.d.synced_data&&r.d.synced_data.p_a.stars===3,'dışa aktarma eksik');
    r=await call('POST','/api/reset/request',{email:'yok@ornek.com'});ok(r.s===200&&!r.d.dev_code,'olmayan hesapta farklı yanıt');
    r=await call('POST','/api/reset/request',{email:'ayse@ornek.com'});const code=r.d.dev_code;ok(/^\d{6}$/.test(code||''),'sıfırlama kodu üretilmedi');
    r=await call('POST','/api/reset/confirm',{email:'ayse@ornek.com',code:code==='000000'?'111111':'000000',password:'yenisifre1'});ok(r.s===400,'yanlış kod kabul edildi');
    r=await call('POST','/api/reset/confirm',{email:'ayse@ornek.com',code,password:'yenisifre1'});ok(r.s===200&&r.d.token,'doğru kodla sıfırlanamadı');
    const t3=r.d.token;
    r=await call('GET','/api/me',null,t1);ok(r.s===401,'şifre sıfırlanınca eski oturum kapanmadı');
    r=await call('DELETE','/api/account',{password:'yanlis'},t3);ok(r.s===401,'yanlış şifreyle hesap silindi');
    r=await call('DELETE','/api/account',{password:'yenisifre1'},t3);ok(r.s===200,'hesap silinemedi');
    r=await call('POST','/api/login',{id:'ayse@ornek.com',password:'yenisifre1'});ok(r.s===401,'silinen hesapla giriş yapıldı');
    let last;for(let i=0;i<10;i++)last=await call('POST','/api/login',{id:'kimse@ornek.com',password:'yanlis'+i});ok(last.s===429,'çok denemede hız sınırı yok');
    r=await call('OPTIONS','/api/login');ok(r.s===204,'OPTIONS yanıtı yok');
    // ---- uygulamayla uçtan uca ----
    const b=await chromium.launch();
    const mk=async()=>{const c=await b.newContext({viewport:{width:390,height:844}});await c.route('**/config.js',rt=>rt.fulfill({contentType:'text/javascript',body:`window.BDS_API='${A}';`}));const p=await c.newPage();p.on('pageerror',e=>errs.push('sayfa hatası: '+e.message));await p.goto(U);return p};
    const p=await mk();ok(await p.isVisible('#wReg'),'hesaplar açıkken kayıt düğmesi görünmüyor');
    await p.click('#wReg');await p.fill('#rName','Mehmet Yılmaz');await p.fill('#rMail','mehmet@ornek.com');await p.fill('#rTel','05329998877');await p.fill('#rPw','parola123');await p.check('#rKvkk');
    await p.click('#regForm button[type=submit]');await p.waitForTimeout(1500);
    ok(await p.evaluate(()=>!!localStorage.getItem('bds_token')),'uygulamadan kayıt olunamadı: '+await p.textContent('#rErr'));
    if(await p.isVisible('#wzBody')){await p.click('#wzBody [data-g="k"]');await p.click('#wzBody [data-age="5"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Ela');await p.click('#wzNext');for(let k=0;k<5&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(500)}
    if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.click(await p.isVisible('#jrPar')?'#jrPar':'#toParent');await gate(p);
    ok(await p.isVisible('#accSync'),'hesap kartında "Şimdi eşitle" yok');
    if(await p.isVisible('#accSync')){await p.click('#accSync');await p.waitForTimeout(1500)}
    const lg=await call('POST','/api/login',{id:'mehmet@ornek.com',password:'parola123'});
    const sy=await call('PUT','/api/sync',{items:[]},lg.d.token);const prof=sy.d.items&&sy.d.items.find(x=>x.k==='profiles');
    ok(prof&&/Ela/.test(prof.v),'uygulamadaki profil sunucuya eşitlenmedi');
    // ikinci cihaz: telefonla giriş yap, profil gelmeli
    const q=await mk();await q.click('#wLogin');await q.fill('#lId','0532 999 88 77');await q.fill('#lPw','parola123');
    await q.click('#logForm button[type=submit]');await q.waitForTimeout(2500);
    ok(await q.evaluate(()=>/Ela/.test(localStorage.getItem('bds_profiles')||'')),'ikinci cihazda profil gelmedi');
    await b.close();
  }finally{w.kill('SIGTERM');srv.stop()}
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));if(process.env.DEBUG)console.log(log);process.exit(1)}
  console.log('Tamam: hesap sunucusu (kayıt, giriş, eşitleme, dışa aktarma, şifre sıfırlama, silme, hız sınırı) ve uygulamayla uçtan uca akış çalışıyor.');process.exit(0)})();
