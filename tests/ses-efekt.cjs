// Ses efektleri ve ses listesi: yumuşak palet (kare/testere dalga yok, ses üst sınırı), renk notaları,
// ayarların başındaki tek dokunuşluk efekt düğmesi (panelle eş, kapalıyken ses yok), harita bölge sesleri,
// audio/manifest.json alanları, uygulamadaki ses listesi indirme ve içe aktarma aracı.
const fs=require('fs'),path=require('path'),os=require('os'),vm=require('vm'),{execFileSync}=require('child_process');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
const ROOT=path.join(__dirname,'..');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  // 1) modül: tarifler saf veri
  const c={window:{},console};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(ROOT,'ses-efekt.js'),'utf8'),c);const F=c.window.SesFx;
  for(const n of [...F.NAMES,'region'])for(const a of n==='region'?Object.keys(F.REGION):[undefined]){const r=F.recipe(n,a);if(!r.length)fail(n+': boş tarif');
    for(const s of r){if(!s.n&&!['sine','triangle'].includes(s.w))fail(`${n}: sert dalga ${s.w}`);if(!(s.v>0&&s.v<=F.VMAX))fail(`${n}: ses düzeyi ${s.v}`);if(!(s.d>0&&s.d<1.2))fail(`${n}: süre ${s.d}`)}}
  for(const k of ['tap','paint','pop','ok','no','win','gift','flip','star','stamp','mix','page'])if(!F.NAMES.includes(k))fail('eski efekt adı yok: '+k);
  if(new Set(Object.keys(F.REGION).map(id=>JSON.stringify(F.recipe('region',id)))).size!==4)fail('bölgelerin sesleri aynı');
  const pal=['#e53935','#fb8c00','#fdd835'];if(F.noteFor('#E53935',pal)!==F.PENTA[0]||F.noteFor('#fdd835',pal)!==F.PENTA[2])fail('renk notası palet sırasına göre değil');
  if(F.noteFor('#123456',pal)!==F.noteFor('#123456',pal)||!F.PENTA.includes(F.noteFor('#123456',pal)))fail('palet dışı renk notası kararsız');
  if(!F.recipe('paint',F.PENTA[3]).some(s=>s.f===F.PENTA[3]))fail('boyama sesinde rengin notası yok');
  const id=F.slug('bobo','Hehe! That tickles!','Hihi! Gıdıklanıyorum!');if(!/^bobo_hehe_that_tickles_[0-9a-f]{4}$/.test(id))fail('kimlik biçimi: '+id);if(id!==F.slug('bobo','Hehe! That tickles!','Hihi! Gıdıklanıyorum!'))fail('kimlik kararsız');
  if(!/^guide_cocuk_[0-9a-f]{4}$/.test(F.slug('guide','','Çocuk')))fail('Türkçe harfler kimlikte sadeleşmiyor: '+F.slug('guide','','Çocuk'));
  for(const [t,w] of [['Good night, Umi.','uykulu'],['Great job!','övgü'],['Breathe in slowly.','sakin'],['What colour is it?','meraklı'],['Let\'s go!','neşeli']])if(F.toneOf(t,'')!==w)fail(`ton: "${t}" → ${F.toneOf(t,'')} (beklenen ${w})`);
  const mg=F.merge([F.entry('Hi!','Merhaba!','guide')],['en|Hi!','tr|Yeni cümle.','tr|Yeni cümle.','bozuk']);if(mg.length!==2||mg[1].tr_text!=='Yeni cümle.'||mg[1].source!=='uygulama')fail('eksik cümle birleştirme: '+JSON.stringify(mg));
  // 2) audio/manifest.json
  const man=JSON.parse(fs.readFileSync(path.join(ROOT,'audio','manifest.json'),'utf8'));const keys=new Set(JSON.parse(fs.readFileSync(path.join(ROOT,'audio','ses-listesi.json'),'utf8')));
  const ids=new Set();let paired=0;const cover=new Set();
  for(const e of man){const f=Object.keys(e).join();if(f!=='audio_id,en_text,tr_text,character,tone')fail('alanlar: '+f);if(ids.has(e.audio_id))fail('aynı kimlik iki kez: '+e.audio_id);ids.add(e.audio_id);
    if(!F.CHARS.includes(e.character))fail('karakter: '+e.character);if(!F.TONES.includes(e.tone))fail('ton: '+e.tone);if(!/^[a-z]+_[a-z0-9_]+$/.test(e.audio_id))fail('kimlik: '+e.audio_id);
    if(e.en_text&&e.tr_text)paired++;if(e.en_text)cover.add('en|'+e.en_text);if(e.tr_text)cover.add('tr|'+e.tr_text)}
  for(const k of keys)if(!cover.has(k)){fail('listede olup manifestte olmayan: '+k);break}
  if(paired<300)fail('eşli satır az: '+paired);
  const tk=man.find(e=>e.en_text==='Hehe, that tickles!');if(!tk||tk.character!=='bobo'||!tk.tr_text)fail('Umi gıdıklama satırı eksik: '+JSON.stringify(tk));
  if(!man.some(e=>e.character==='mascot'))fail('maskot satırı yok');if(!man.some(e=>e.character==='guide'&&e.en_text&&e.tr_text))fail('yönlendirme eşleri yok');
  // 3) içe aktarma aracı (geçici klasörde)
  {const T=fs.mkdtempSync(path.join(os.tmpdir(),'bds-ses-')),A=path.join(T,'audio'),IN=path.join(T,'in');fs.mkdirSync(A);fs.mkdirSync(IN);
    fs.copyFileSync(path.join(ROOT,'audio','manifest.json'),path.join(A,'manifest.json'));fs.writeFileSync(path.join(A,'index.json'),'{"en|old":"old.mp3"}\n');
    const one=man.find(e=>e.en_text&&e.tr_text),only=man.find(e=>e.en_text&&!e.tr_text);
    fs.writeFileSync(path.join(IN,one.audio_id+'.en.mp3'),Buffer.from('AAAA'));fs.writeFileSync(path.join(IN,one.audio_id+'.tr.mp3'),Buffer.from('BBBBBB'));
    fs.writeFileSync(path.join(IN,only.audio_id+'.tr.mp3'),Buffer.from('CC'));fs.writeFileSync(path.join(IN,'yok_boyle_bir_ses_0000.en.mp3'),Buffer.from('DD'));fs.writeFileSync(path.join(IN,'not.txt'),'x');
    const dry=execFileSync('node',[path.join(ROOT,'tools','ses-ice-aktar.mjs'),IN,'--ses',A,'--deneme'],{encoding:'utf8'});if(!/^2 ses alınacak, 1 dosyanın kimliği listede yok.*1 dosya boş/.test(dry))fail('deneme çıktısı: '+dry);
    if(JSON.parse(fs.readFileSync(path.join(A,'index.json'),'utf8'))['en|'+one.en_text])fail('deneme kipinde yazdı');
    execFileSync('node',[path.join(ROOT,'tools','ses-ice-aktar.mjs'),IN,'--ses',A],{encoding:'utf8'});
    const ix=JSON.parse(fs.readFileSync(path.join(A,'index.json'),'utf8')),e1=ix['en|'+one.en_text],e2=ix['tr|'+one.tr_text];
    if(ix['en|old']!=='old.mp3')fail('eski kayıt silindi');if(!e1||!e2)fail('içe aktarılan ses index.json\'da yok: '+JSON.stringify(ix));
    else{const pk=fs.readFileSync(path.join(A,e1[0]));if(pk.slice(e1[1],e1[1]+e1[2]).toString()!=='AAAA'||fs.readFileSync(path.join(A,e2[0])).slice(e2[1],e2[1]+e2[2]).toString()!=='BBBBBB')fail('paket içeriği yanlış')}
    fs.rmSync(T,{recursive:true,force:true})}
  // 4) uygulamada
  const U=await srv.start();const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail('JS: '+e.message));
  await p.addInitScript(()=>{window.__fx=[];const d=Object.getOwnPropertyDescriptor(OscillatorNode.prototype,'type');Object.defineProperty(OscillatorNode.prototype,'type',{configurable:true,set(v){window.__fx.push(v);d.set.call(this,v)},get(){return d.get.call(this)}});
    const cs=BaseAudioContext.prototype.createBufferSource;BaseAudioContext.prototype.createBufferSource=function(){window.__fx.push('noise');return cs.call(this)}});
  await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,save,S,SFX,FX,get sfxOn(){return sfxOn},get P(){return P}}}');r.fulfill({response:res,body:t})});
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="6"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="6"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
  const fx=()=>p.evaluate(()=>window.__fx.length);
  await p.evaluate(()=>{__t.P.noCalm=true;__t.save();window.__fx.length=0;for(const k of ['tap','paint','pop','ok','no','win','gift','flip','star','stamp','mix','page'])__t.SFX[k]('#e53935')});
  const types=await p.evaluate(()=>[...new Set(window.__fx)]);if(types.some(t=>t==='square'||t==='sawtooth'))fail('sert dalga çalındı: '+types);if(!types.includes('sine'))fail('efekt çalmadı: '+types);
  // eski tone() çağrıları da yumuşak (kare/testere dalga kalmadı)
  for(const f of ['app.js','dunyalar.js'])if(/'square'|'sawtooth'/.test(fs.readFileSync(path.join(ROOT,f),'utf8')))fail(f+' içinde kare/testere dalga kaldı');
  // harita bölgesi kendi sesini çalar
  await p.evaluate(()=>{__t.show('journey',{tab:1});window.__fx.length=0});await p.waitForTimeout(300);await p.click('#wMap [data-wm="values"]');await p.waitForTimeout(100);if(!(await fx()))fail('harita bölgesi ses çalmadı');
  // ayarların başındaki tek dokunuş
  await p.evaluate(()=>__t.show('settings'));await p.waitForTimeout(300);
  const top=await p.evaluate(()=>{const t=document.getElementById('sSfxTop'),n=document.getElementById('sg-child');return t&&t.offsetParent&&t.getBoundingClientRect().top<n.getBoundingClientRect().top});if(!top)fail('efekt düğmesi ayarların başında değil');
  if(!/Açık/.test(await p.textContent('#sSfxTop'))||await p.getAttribute('#sSfxTop','aria-pressed')!=='true')fail('başlangıçta açık görünmüyor');
  await p.click('#sSfxTop');if(await p.evaluate(()=>__t.sfxOn||__t.S.get('sfx',true)))fail('tek dokunuşla kapanmadı');if(!/Kapalı/.test(await p.textContent('#sSfxTop')))fail('kapalı yazmıyor');
  await p.evaluate(()=>{window.__fx.length=0;__t.SFX.tap();__t.SFX.ok();__t.FX.region('home')});if(await fx())fail('kapalıyken efekt çaldı');
  await p.evaluate(()=>__t.show('parent'));await p.waitForTimeout(300);if(!/Kapalı/.test(await p.textContent('#pSfx button.sel')))fail('paneldeki efekt ayarı eşlenmedi');
  await p.evaluate(()=>document.querySelector('#pSfx button[data-s="1"]').click());await p.evaluate(()=>__t.show('settings'));await p.waitForTimeout(200);if(!/Açık/.test(await p.textContent('#sSfxTop')))fail('panelden açınca ayarlarda açık görünmüyor');
  await p.evaluate(()=>window.__fx.length=0);await p.click('#sSfxTop');await p.click('#sSfxTop');if(!(await fx()))fail('açınca örnek ses çalmadı');
  // ses listesi: manifest + bu telefonda toplanan eksik cümleler
  const l=await p.evaluate(async()=>{__t.S.set('voxMiss',['tr|Bu telefonda duyulan yeni cümle.']);return await window.bdsAudioManifest()});
  if(!l.some(e=>e.tr_text==='Bu telefonda duyulan yeni cümle.'&&e.source==='uygulama'))fail('eksik cümle ses listesine eklenmedi');if(l.length<1000)fail('uygulama manifesti yükleyemedi: '+l.length);
  await p.evaluate(()=>__t.show('parent'));await p.waitForTimeout(300);
  if(!await p.$('#vsManDl'))fail('panelde ses listesi indirme düğmesi yok');else{const [dl]=await Promise.all([p.waitForEvent('download'),p.evaluate(()=>document.getElementById('vsManDl').click())]);const j=JSON.parse(fs.readFileSync(await dl.path(),'utf8'));
    if(dl.suggestedFilename()!=='ses-listesi-manifest.json'||!j.length||!j[0].audio_id)fail('indirilen ses listesi hatalı')}
  // akşam sakin modunda ana ses kısılır
  const g=await p.evaluate(()=>{const ac=new AudioContext();const a=__t.FX.out(ac).gain.value;__t.P.noCalm=false;__t.P.bed=null;return [a,(()=>{const h=new Date().getHours();return h})()]});if(Math.abs(g[0]-0.55)>0.01)fail('ana ses düzeyi: '+g[0]);
  const gc=await p.evaluate(()=>{const ac=new AudioContext();__t.P.noCalm=false;const n=new Date(),m=n.getHours()*60+n.getMinutes(),b=(m+30)%1440;__t.P.bed=String(Math.floor(b/60)).padStart(2,'0')+':'+String(b%60).padStart(2,'0');return __t.FX.out(ac).gain.value});if(Math.abs(gc-0.275)>0.01)fail('sakin modda ses kısılmadı: '+gc);
  await b.close();srv.stop();
  if(errs.length){console.log('HATA:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: ses efektleri, renk notaları, ayar düğmesi, ses listesi ve içe aktarma')})();
