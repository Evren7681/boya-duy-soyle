// Stüdyo görsellerini tarar: src/assets-pack/studio-drops/<alan>/<kimlik>.<png|jpg|webp|svg>
// Doğrular (ad, boyut, oran, şeffaflık, güvenli SVG), küçültüp WebP'ye çevirir, içerik özetli adla studio/ klasörüne yazar
// ve studio-manifest.js dizinini üretir. Klasör boşsa dizin de boş olur: uygulama koddaki SVG çizimleriyle aynen çalışır.
// Çalıştırma: node tools/studio-tara.mjs   (deneme: --kaynak <klasör> --hedef <klasör>)
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import vm from 'node:vm';import {fileURLToPath} from 'node:url';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const arg=n=>{const i=process.argv.indexOf(n);return i>0?process.argv[i+1]:null};
const SRC=path.resolve(arg('--kaynak')||path.join(ROOT,'src/assets-pack/studio-drops'));
const DST=path.resolve(arg('--hedef')||ROOT);
// bilinen alanlar: kimlikler paket.js'den okunur (yanlış ad sessizce görmezden gelinmesin)
const W={};try{const ctx={window:W,self:W,console};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(ROOT,'paket.js'),'utf8'),ctx)}catch(e){}
const ids={bobo:(W.BDS_BOBO_CHARACTER&&W.BDS_BOBO_CHARACTER.BOBO_POSES||[]).map(p=>p.id),scene:Object.keys(W.BDS_STORY_SCENES&&W.BDS_STORY_SCENES.STORY_SCENES||{})};
export const RULES={
  bobo:{max:[640,640],ratio:1,alpha:true,pre:true,tr:'Bobo pozu (kare, şeffaf zemin)'},
  scene:{max:[1600,900],ratio:16/9,alpha:false,pre:false,tr:'Masal sahnesi (16:9)'},
  tailor:{max:[800,1066],ratio:3/4,alpha:true,pre:false,tr:'Terzi vitrini (3:4)'},
  garage:{max:[800,420],ratio:400/210,alpha:true,pre:false,tr:'Garaj vitrini'},
  map:{max:[800,800],ratio:null,alpha:true,pre:false,tr:'Harita yapısı'},
  terrarium:{max:[1600,900],ratio:null,alpha:false,pre:false,tr:'Teraryum öğeleri'},
  ui:{max:[1200,1200],ratio:null,alpha:false,pre:false,tr:'Genel görsel'}};
const EXT=['.png','.jpg','.jpeg','.webp','.svg'],MAXIN=3*1024*1024;
const svgSafe=s=>!/<script|\son[a-z]+\s*=|javascript:|<foreignObject|(href|src)\s*=\s*["']\s*(https?:|\/\/)/i.test(s);
const svgDims=s=>{const m=s.match(/viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i);return m?[+m[1],+m[2]]:null};
const ratioOf=a=>{const m=String(a||'').match(/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/);return m?m[1]/m[2]:null};
const hsOf=L=>(Array.isArray(L)?L:[]).filter(h=>h&&/^[a-z0-9_-]+$/.test(h.id||'')&&h.xPercent>=0&&h.xPercent<=100&&h.yPercent>=0&&h.yPercent<=100)
  .map(h=>({id:h.id,x:+h.xPercent,y:+h.yPercent,en:String(h.wordEn||''),tr:String(h.wordTr||'')}));
// bırakılan dosyalar için tanıdık yeni yuvalar (uygulamada yeri olan); diğerleri uyarıyla alınır
export const KNOWN_NEW=['bobo/painter_wave','scene/rainbow_meadow','scene/twilight_rainbow_hill','tailor/accessories_2x2','garage/firetruck_lineart','garage/firetruck_hero_svg','terrarium/elements_3x2','story/tale_drop_01'];
export async function scan({src=SRC,dst=DST,log=console.log}={}){
  let sharp=null;try{sharp=(await import('sharp')).default}catch(e){}
  const out={},errs=[],warns=[],slots={},pend=[],tales=[];const outDir=path.join(dst,'studio');
  const write=(alan,id,data,t,w,h,R,extra)=>{const hash=crypto.createHash('sha1').update(data).digest('hex').slice(0,8),rel=`studio/${alan}/${id}.${hash}.${t}`;
    fs.mkdirSync(path.join(dst,'studio',alan),{recursive:true});fs.writeFileSync(path.join(dst,rel),data);out[alan+'/'+id]={u:rel,w:Math.round(w),h:Math.round(h),t,...(R&&R.pre?{pre:1}:{}),...(extra||{})}};
  // tek görsel: doğrula, çevir; {data,t,w,h} ya da null
  const conv=async(key,buf,ext,R,ratio)=>{
    if(buf.length>MAXIN){errs.push(`${key}: dosya çok büyük (${Math.round(buf.length/1024)} KB, en çok 3 MB)`);return null}
    if(ext==='.svg'){const s=buf.toString('utf8');if(!svgSafe(s)){errs.push(`${key}: SVG içinde betik/dış bağlantı var`);return null}
      const d=svgDims(s);if(!d){errs.push(`${key}: SVG viewBox yok`);return null}return {data:buf,t:'svg',w:d[0],h:d[1]}}
    if(!sharp){errs.push(`${key}: görsel çevirici (sharp) bulunamadı`);return null}
    try{const m=await sharp(buf).metadata();if(R.alpha&&!m.hasAlpha&&ext!=='.jpg'&&ext!=='.jpeg')warns.push(`${key}: şeffaf zemin bekleniyordu (${R.tr})`);
      const data=await sharp(buf).resize({width:R.max[0],height:R.max[1],fit:'inside',withoutEnlargement:true}).webp({quality:82,alphaQuality:90}).toBuffer();
      const m2=await sharp(data).metadata();const r=ratio||R.ratio;if(r&&Math.abs(m2.width/m2.height-r)/r>.1)warns.push(`${key}: oran ${(m2.width/m2.height).toFixed(2)}, beklenen ${r.toFixed(2)}`);
      return {data,t:'webp',w:m2.width,h:m2.height,src:buf}}catch(e){errs.push(`${key}: okunamadı (${e.message})`);return null}};
  fs.rmSync(outDir,{recursive:true,force:true});
  const dirs=fs.existsSync(src)?fs.readdirSync(src,{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name).sort():[];
  for(const alan of dirs.filter(d=>!d.startsWith('drop-'))){const R=RULES[alan];if(!R&&/^\d\d-/.test(alan)&&fs.existsSync(path.join(src,alan,'INTEGRATION_CONTRACT.md'))){log(`  kod paketi: ${alan}/ (görsel değil; tools/bobo01-cevir.mjs ile çevrilir)`);continue}if(!R){errs.push(`${alan}/: bilinmeyen klasör (izinli: ${Object.keys(RULES).join(', ')}, drop-*)`);continue}
    for(const f of fs.readdirSync(path.join(src,alan)).sort()){if(f.startsWith('.')||/\.(md|txt)$/i.test(f))continue;
      const ext=path.extname(f).toLowerCase(),id=path.basename(f,path.extname(f)),key=alan+'/'+id,full=path.join(src,alan,f);
      if(!EXT.includes(ext)){errs.push(`${key}${ext}: desteklenmeyen tür (png, jpg, webp, svg)`);continue}
      if(!/^[a-z0-9][a-z0-9_-]*$/.test(id)){errs.push(`${alan}/${f}: ad yalnız küçük harf, rakam, - ve _ içermeli`);continue}
      if(ids[alan]&&ids[alan].length&&!ids[alan].includes(id)&&!KNOWN_NEW.includes(key)){errs.push(`${key}: bilinmeyen kimlik (geçerli: ${ids[alan].join(', ')})`);continue}
      if(out[key]){errs.push(`${key}: aynı kimlikle birden fazla dosya`);continue}
      const c=await conv(key,fs.readFileSync(full),ext,R);if(c)write(alan,id,c.data,c.t,c.w,c.h,R)}}
  // drop klasörleri: drop.json (AI Studio dışa aktarımı) yuvaları, dokunma noktalarını ve ızgara sayfalarını tanımlar
  for(const dr of dirs.filter(d=>d.startsWith('drop-'))){const base=path.join(src,dr);let J;
    try{J=JSON.parse(fs.readFileSync(path.join(base,'drop.json'),'utf8'))}catch(e){errs.push(`${dr}: drop.json okunamadı (${e.code==='ENOENT'?'yok':e.message})`);continue}
    const listed=new Set((J.files||[]).map(F=>path.basename(String(F.fileName||''))));
    for(const f of fs.readdirSync(base).sort())if(!listed.has(f)&&f!=='drop.json'&&!f.startsWith('.')&&!/\.(md|txt)$/i.test(f))warns.push(`${dr}/${f}: drop.json'da yok, ${/\.(m?js|cjs)$/i.test(f)?'kod dosyası alınmaz':'atlandı'}`);
    for(const F of (J.files||[])){const slot=String(F.assetSlot||''),m=slot.match(/^([a-z]+)\.([a-z0-9_]+)$/);if(!m){errs.push(`${dr}/${F.fileName}: geçersiz yuva "${slot}"`);continue}
      const [,alan,id]=m,key=alan+'/'+id,fn=path.basename(String(F.fileName||'')),ext=path.extname(fn).toLowerCase(),full=path.join(base,fn),hs=hsOf(F.hotspots),ratio=ratioOf(F.aspectRatio);
      if(alan==='manifest'||ext==='.js'||ext==='.mjs'){warns.push(`${dr}/${fn}: kod dosyası alınmaz (dizini bu araç üretir)`);continue}
      slots[key]={hs,...(ratio?{r:+ratio.toFixed(4)}:{}),f:fn};
      if(!KNOWN_NEW.includes(key)&&!(ids[alan]||[]).includes(id))warns.push(`${key}: uygulamada henüz yeri olmayan yeni yuva`);
      if(!fs.existsSync(full)){pend.push(`${key} ← ${fn}`);continue}
      const buf=fs.readFileSync(full);
      if(alan==='story'||ext==='.json'){let T;try{T=JSON.parse(buf.toString('utf8'))}catch(e){errs.push(`${key}: masal JSON okunamadı (${e.message})`);continue}
        const v=W.BDS_PLAYABLE_TALES&&W.BDS_PLAYABLE_TALES.validateTale?W.BDS_PLAYABLE_TALES.validateTale(T):[];if(v.length){errs.push(`${key}: ${v.join('; ')}`);continue}
        tales.push(T);slots[key].tale=T.id;continue}
      const R=RULES[alan];if(!R){errs.push(`${key}: bilinmeyen alan "${alan}"`);continue}if(!EXT.includes(ext)){errs.push(`${key}: desteklenmeyen tür ${ext}`);continue}
      const g=id.match(/_(\d)x(\d)$/);const c=await conv(key,buf,ext,g?{...R,max:[2400,2400]}:R,ratio);if(!c)continue;
      if(!g){write(alan,id,c.data,c.t,c.w,c.h,R,{hs});continue}
      // ızgara sayfası (2x2, 3x2): her dokunma noktası bulunduğu hücreyi kendi görseli olarak alır
      const [cols,rows]=[+g[1],+g[2]];if(c.t==='svg'){errs.push(`${key}: ızgara sayfası raster olmalı`);continue}
      const cw=Math.floor(c.w/cols),ch=Math.floor(c.h/rows);
      for(const h of hs){const cx=Math.min(cols-1,Math.floor(h.x/100*cols)),cy=Math.min(rows-1,Math.floor(h.y/100*rows));
        const cell=await sharp(c.data).extract({left:cx*cw,top:cy*ch,width:cw,height:ch}).resize({width:640,height:640,fit:'inside',withoutEnlargement:true}).webp({quality:82}).toBuffer();
        const mm=await sharp(cell).metadata();write(alan,h.id,cell,'webp',mm.width,mm.height,null,{en:h.en,tr:h.tr,of:key})}
      const sheet=await sharp(c.data).resize({width:R.max[0],height:R.max[1],fit:'inside',withoutEnlargement:true}).webp({quality:80}).toBuffer(),sm=await sharp(sheet).metadata();
      write(alan,id,sheet,'webp',sm.width,sm.height,null,{hs,grid:[cols,rows]})}}
  const so=o=>Object.fromEntries(Object.keys(o).sort().map(k=>[k,o[k]]));const sorted=so(out);
  fs.writeFileSync(path.join(dst,'studio-manifest.js'),`// Otomatik üretildi: node tools/studio-tara.mjs (elle değiştirme)\n(typeof self!=='undefined'?self:window).BDS_STUDIO=${JSON.stringify({v:1,items:sorted,slots:so(slots),tales})};\n`);
  log(`studio: ${Object.keys(sorted).length} görsel, ${tales.length} masal${pend.length?`, ${pend.length} bekleyen dosya`:''}${warns.length?`, ${warns.length} uyarı`:''}${errs.length?`, ${errs.length} hata`:''}`);
  pend.forEach(x=>log('  bekleniyor: '+x));warns.forEach(x=>log('  uyarı: '+x));errs.forEach(x=>log('  HATA: '+x));
  return {items:sorted,slots:so(slots),tales,pend,errs,warns}}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const r=await scan();process.exit(r.errs.length?1:0)}
