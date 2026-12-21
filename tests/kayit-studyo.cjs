// Sprint 7 · Kayıt Stüdyosu + Aile Deneme Kartı (ebeveyn panelinde).
// Sahte mikrofonla gerçek kayıt → cihazda saklanır → uygulama o cümleyi telefon sesi yerine kayıtla söyler → .zip dışa aktarım (<audio_id>.<dil>.webm)
// → tools/ses-ice-aktar.mjs (webm/wav → mp3, ffmpeg) içe alır. Aile Deneme Kartı: ekranlarda geçen süre yalnız cihazda.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
const fs=require('fs'),path=require('path'),os=require('os'),{spawnSync}=require('child_process');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();
  const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const p=await open({b,U,errs,age:6,noHide:true,tag:'6 yaş'});await p.context().grantPermissions(['microphone']);
  // Aile Deneme Kartı için biraz gezinti
  for(const s of ['tales','games','tales'])  {await P(p,s=>__t.show(s),s);await W(p,300)}
  await P(p,()=>__t.show('parent'));await W(p,400);
  if(!(await p.$('#pDeneme'))||!/Masallar/.test(await p.textContent('#pDeneme')))fail('Aile Deneme Kartı yok / Masallar yok: '+(await p.textContent('#pDeneme').catch(()=>'')));
  if(!/Hiç açılmayan kapılar/.test(await p.textContent('#pDeneme')))fail('hiç açılmayan kapılar yok');
  if(!(await p.$('#pKayitGo')))fail('Kayıt Stüdyosu girişi yok');
  await p.click('#pKayitGo');await p.waitForSelector('#kayit.on .ky-t',{timeout:8000}).catch(()=>fail('stüdyo açılmadı'));
  const first=await P(p,()=>window.BDS_KAYIT.ST.list[0]);if(!first||first.r!==0)fail('öncelikli liste rehber cümleleriyle başlamıyor: '+JSON.stringify(first));
  await p.click('[data-kyl="en"]');await W(p,200);const cur=await P(p,()=>{const S=window.BDS_KAYIT.ST;return S.list[S.i]});
  await p.click('#kyRec');await W(p,1300);if(!/Durdur/.test(await p.textContent('#kyRec')))fail('kayıt başlamadı: '+await p.textContent('#kyMsg'));
  await p.click('#kyRec');await W(p,900);
  if(!(await P(p,k=>window.BDS_APP.vrec.has(k),cur.k)))fail('kayıt saklanmadı: '+await p.textContent('#kyMsg'));
  if(!/^1 \/ /.test(await p.textContent('#kyProg')))fail('ilerleme güncellenmedi: '+await p.textContent('#kyProg'));
  if(await p.isDisabled('#kyPlay'))fail('Dinle düğmesi açılmadı');
  // uygulama bu cümleyi kayıttan çalar
  await P(p,()=>{window.__played=[];HTMLMediaElement.prototype.play=function(){window.__played.push(this.src);setTimeout(()=>this.onended&&this.onended(),30);return Promise.resolve()}});
  await P(p,t=>window.BDS_APP.say(t),cur.t);await W(p,600);if(!(await P(p,()=>window.__played.some(s=>/^blob:/.test(s)))))fail('uygulama kaydı çalmadı');
  // zip
  await p.click('#kyZip');await W(p,800);const z=await P(p,()=>window.__kyZip||[]);if(z.length!==1||z[0]!==`${cur.id}.en.webm`)fail('zip içeriği: '+JSON.stringify(z));
  if(await P(p,()=>window.BDS_KAYIT.crc32(new TextEncoder().encode('123456789')))!==0xCBF43926)fail('zip crc32 yanlış');
  // sil
  await p.click('#kyDel');await W(p,400);if(await P(p,k=>window.BDS_APP.vrec.has(k),cur.k))fail('kayıt silinmedi');
  await p.click('#kyClose');if(await p.isVisible('#kayit.on'))fail('stüdyo kapanmadı');
  // çocuk ekranlarında stüdyo yok
  await P(p,()=>__t.show('hub'));await W(p,200);if(/Kayıt Stüdyosu|Deneme Kartı/.test(await p.textContent('#hub')))fail('çocuk ekranında ebeveyn aracı');
  await p.close();await b.close();srv.stop();
  // içe aktarma aracı: wav → mp3 → paket + index (ffmpeg varsa)
  if(spawnSync('ffmpeg',['-version']).status===0){const T=fs.mkdtempSync(path.join(os.tmpdir(),'kayit-')),SRC=path.join(T,'src'),AUD=path.join(T,'audio');fs.mkdirSync(SRC);fs.mkdirSync(AUD);
    fs.copyFileSync(path.join(__dirname,'../audio/manifest.json'),path.join(AUD,'manifest.json'));const man=JSON.parse(fs.readFileSync(path.join(AUD,'manifest.json'),'utf8')),e=man.find(x=>x.tr_text);
    spawnSync('ffmpeg',['-v','error','-f','lavfi','-i','sine=frequency=440:duration=1','-ar','44100',path.join(SRC,e.audio_id+'.tr.wav')]);
    const r=spawnSync(process.execPath,[path.join(__dirname,'../tools/ses-ice-aktar.mjs'),SRC,'--ses',AUD],{encoding:'utf8'});
    const idx=fs.existsSync(path.join(AUD,'index.json'))?JSON.parse(fs.readFileSync(path.join(AUD,'index.json'),'utf8')):{};
    if(!idx['tr|'+e.tr_text])fail('ses-ice-aktar wav içe almadı: '+r.stdout+r.stderr);fs.rmSync(T,{recursive:true,force:true})}
  else console.log('(ffmpeg yok: içe aktarma adımı atlandı)');
  if(errs.length){console.error('kayit-studyo: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('kayit-studyo: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
