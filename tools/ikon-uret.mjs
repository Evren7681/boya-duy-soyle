// Uygulama ikonu ve Android açılış görselini Paket 12'den üretir (kaynak: studio-paketler.js · BDS_ONBOARDING_PACK12).
//  - PWA: icon-192.png, icon-512.png, icon-maskable-512.png (güvenli alan için ikon %80, kenarlar ikon zemin rengiyle dolu)
//  - Android: mipmap-*/ic_launcher.png, ic_launcher_round.png (daire), ic_launcher_foreground.png (uyarlanır ikon ön katmanı, 72/108 güvenli alan)
//    values/ic_launcher_background.xml rengi ikonun zemin rengine eşitlenir; drawable*/splash.png aynı boyutlarda açılış sahnesinden yeniden üretilir.
// Kaynak (Sprint 6): assets/studio/S4/brand/brand_app_icon.svg + brand_splash_portrait/landscape.svg; yoksa Paket 12.
// Çalıştırma: node tools/ikon-uret.mjs   (paket dosyası denetlenmiş ve çevrilmiştir: tools/kod-paket-cevir.mjs)
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import {fileURLToPath} from 'node:url';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');const sharp=(await import('sharp')).default;
const W={};vm.runInNewContext(fs.readFileSync(path.join(ROOT,'studio-paketler.js'),'utf8'),{window:W});const O=W.BDS_ONBOARDING_PACK12;
if(!O){console.error('Paket 12 yok (studio-paketler.js)');process.exit(1)}
// Sprint 6: Studio S4 marka dosyaları varsa (assets/studio/S4/brand) ikon ve açılış onlardan; yatay/dikey açılış ayrı sahneden. Yoksa Paket 12.
const BR=path.join(ROOT,'assets','studio','S4','brand'),br=n=>{const p=path.join(BR,n);return fs.existsSync(p)?fs.readFileSync(p):null};
const icon=br('brand_app_icon.svg')||Buffer.from(O.renderAppIcon1024Svg({uid:'ic'})),splash=br('brand_splash_portrait.svg')||Buffer.from(O.renderSplashSceneSvg({uid:'sp'})),splashL=br('brand_splash_landscape.svg')||splash;
const big=await sharp(icon,{density:144}).resize(1024,1024).png().toBuffer();
// zemin rengi: ikonun üst ortasından (yuvarlak köşelerin içinden) örnek
const {data}=await sharp(big).extract({left:500,top:60,width:24,height:24}).removeAlpha().raw().toBuffer({resolveWithObject:true});
let r=0,g=0,b=0;for(let i=0;i<data.length;i+=3){r+=data[i];g+=data[i+1];b+=data[i+2]}const n=data.length/3,hex='#'+[r,g,b].map(v=>Math.round(v/n).toString(16).padStart(2,'0')).join('').toUpperCase();
const out=[];const w=async(rel,buf)=>{fs.writeFileSync(path.join(ROOT,rel),buf);out.push(rel)};
const sized=s=>sharp(big).resize(s,s).png().toBuffer();
await w('icon-192.png',await sized(192));await w('icon-512.png',await sized(512));
{const inner=await sharp(big).resize(410,410).png().toBuffer();await w('icon-maskable-512.png',await sharp({create:{width:512,height:512,channels:4,background:hex}}).composite([{input:inner,left:51,top:51}]).png().toBuffer())}
const RES=path.join('android','app','src','main','res');
if(fs.existsSync(path.join(ROOT,RES))){
  const D={mdpi:48,hdpi:72,xhdpi:96,xxhdpi:144,xxxhdpi:192};
  for(const [d,s] of Object.entries(D)){const dir=path.join(RES,'mipmap-'+d);if(!fs.existsSync(path.join(ROOT,dir)))continue;
    await w(path.join(dir,'ic_launcher.png'),await sized(s));
    const mask=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}"><circle cx="${s/2}" cy="${s/2}" r="${s/2}" fill="#fff"/></svg>`);
    await w(path.join(dir,'ic_launcher_round.png'),await sharp(await sized(s)).composite([{input:mask,blend:'dest-in'}]).png().toBuffer());
    const fg=Math.round(s*108/48),core=Math.round(fg*72/108);
    await w(path.join(dir,'ic_launcher_foreground.png'),await sharp({create:{width:fg,height:fg,channels:4,background:{r:0,g:0,b:0,alpha:0}}}).composite([{input:await sized(core),left:Math.round((fg-core)/2),top:Math.round((fg-core)/2)}]).png().toBuffer())}
  const bgx=path.join(ROOT,RES,'values','ic_launcher_background.xml');if(fs.existsSync(bgx)){fs.writeFileSync(bgx,fs.readFileSync(bgx,'utf8').replace(/(<color name="ic_launcher_background">)[^<]*(<\/color>)/,`$1${hex}$2`));out.push(path.join(RES,'values','ic_launcher_background.xml'))}
  for(const d of fs.readdirSync(path.join(ROOT,RES)).filter(x=>/^drawable/.test(x))){const f=path.join(RES,d,'splash.png');if(!fs.existsSync(path.join(ROOT,f)))continue;
    const m=await sharp(path.join(ROOT,f)).metadata();await w(f,await sharp(/land/.test(d)||m.width>m.height?splashL:splash,{density:144}).resize(m.width,m.height,{fit:'cover'}).png().toBuffer())}}
console.log(`ikon zemin rengi ${hex}; ${out.length} dosya yazıldı`);
