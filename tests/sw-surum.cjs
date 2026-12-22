// Sprint 1 · Kural 2: çevrimdışı önbellek her sürümde yenilenir. dist/sw.js önbellek adı index.html'deki bds-build sürümünü taşır;
// eski önbellek yalnız yenisi dolunca silinir (kaynak sw.js'te koşul var).
const fs=require('fs'),path=require('path');const R=path.join(__dirname,'..');const errs=[];
const v=(fs.readFileSync(path.join(R,'index.html'),'utf8').match(/name="bds-build" content="([^"]+)"/)||[])[1];
const d=path.join(R,'dist','sw.js');if(!fs.existsSync(d))errs.push('dist/sw.js yok (önce npm run -s build)');else{const s=fs.readFileSync(d,'utf8');if(!s.includes('bds-'+v))errs.push('dist/sw.js önbellek adı sürümü taşımıyor ('+v+')')}
const k=fs.readFileSync(path.join(R,'sw.js'),'utf8');if(!/c\.match\('index\.html'\)[\s\S]*caches\.delete/.test(k))errs.push('eski önbellek, yenisi dolmadan silinebilir');
if(errs.length){console.error('sw-surum:\n - '+errs.join('\n - '));process.exit(1)}console.log('sw-surum: tamam ('+v+')');
