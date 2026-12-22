// Sprint 1 · Studio ZIP içe aktarma (tools/import-assets.mjs): örnek bir BDS_assets_S9 paketi geçici klasörde kurulur.
// Doğru dosyalar aynı yapıyla kopyalanır ve kataloğa girer; kurala uymayan (betikli, bölgesiz, yanlış yol, eksik kelime) ve manifest dışı dosyalar alınmaz, raporlanır.
const fs=require('fs'),path=require('path'),os=require('os'),{execFileSync}=require('child_process');
const errs=[];const fail=m=>errs.push(m);const T=fs.mkdtempSync(path.join(os.tmpdir(),'bds-imp-'));const K=path.join(T,'in','BDS_assets_S9');const OUT=path.join(T,'out');
const w=(p,t)=>{fs.mkdirSync(path.dirname(path.join(K,p)),{recursive:true});fs.writeFileSync(path.join(K,p),t)};
const svg=n=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${Array.from({length:n},(_,i)=>`<path id="r${String(i+1).padStart(2,'0')}" d="M0 0h10v10z"/>`).join('')}</svg>`;
w('coloring/animals/easy/cat.svg',svg(3));w('coloring/animals/hard/owl.svg',svg(12));
w('coloring/animals/easy/bad.svg','<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script><path id="r01"/></svg>');
w('coloring/animals/easy/noreg.svg','<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0"/></svg>');
w('coloring/sea/easy/fish.svg',svg(2));w('ui/icons/home.svg','<svg xmlns="http://www.w3.org/2000/svg"><circle r="5"/></svg>');w('extra/stray.svg',svg(1));w('evil.js','alert(1)');
const M=[{path:'coloring/animals/easy/cat.svg',type:'coloring',theme:'animals',difficulty:'easy',word_en:'cat',word_tr:'kedi',regions:3,age_band:['3-4'],meb_skill:['sanat','fen']},
  {path:'coloring/animals/hard/owl.svg',type:'coloring',theme:'animals',difficulty:'hard',word_en:'owl',word_tr:'baykuş',regions:12,age_band:['6-7'],meb_skill:['sanat']},
  {path:'coloring/animals/easy/bad.svg',type:'coloring',theme:'animals',difficulty:'easy',word_en:'bad',word_tr:'kötü',regions:1,age_band:['3-4'],meb_skill:['sanat']},
  {path:'coloring/animals/easy/noreg.svg',type:'coloring',theme:'animals',difficulty:'easy',word_en:'x',word_tr:'y',regions:1,age_band:['3-4'],meb_skill:['sanat']},
  {path:'coloring/sea/easy/fish.svg',type:'coloring',theme:'animals',difficulty:'easy',word_en:'fish',word_tr:'balık',regions:2,age_band:['3-4'],meb_skill:['sanat']},
  {path:'ui/icons/home.svg',type:'icon'}];
fs.writeFileSync(path.join(K,'manifest.json'),JSON.stringify(M));
let out='';try{out=execFileSync(process.execPath,[path.join(__dirname,'..','tools','import-assets.mjs'),path.join(T,'in')],{env:Object.assign({},process.env,{IMPORT_OUT:OUT}),encoding:'utf8'})}catch(e){fail('araç hata verdi: '+(e.stderr||e.message))}
const ex=p=>fs.existsSync(path.join(OUT,'assets','studio','S9',p));
if(!ex('coloring/animals/easy/cat.svg')||!ex('coloring/animals/hard/owl.svg')||!ex('ui/icons/home.svg'))fail('doğru dosyalar aynı yapıyla kopyalanmadı');
for(const p of ['coloring/animals/easy/bad.svg','coloring/animals/easy/noreg.svg','coloring/sea/easy/fish.svg','extra/stray.svg','evil.js'])if(ex(p))fail('alınmaması gereken dosya kopyalandı: '+p);
const C=JSON.parse(fs.readFileSync(path.join(OUT,'content','coloring-S9.json'),'utf8'));if(C.pages.map(p=>p.id).sort().join()!=='cat,owl')fail('katalog yanlış: '+C.pages.map(p=>p.id));
const c=C.pages.find(p=>p.id==='cat');if(!c||c.word_tr!=='kedi'||c.difficulty!=='easy'||c.age_band[0]!=='3-4')fail('katalog alanları eksik');
const R=fs.readFileSync(path.join(OUT,'content','import-S9-rapor.md'),'utf8');
for(const [p,k] of [['bad.svg','<script>'],['noreg.svg','r01'],['fish.svg','coloring/animals/easy'],['stray.svg','manifest'],['evil.js','izinli olmayan']])if(!new RegExp(p.replace('.','\\.')+'[^\\n]*'+k.replace(/[<>]/g,m=>m)).test(R))fail('raporda yok: '+p+' ('+k+')');
fs.rmSync(T,{recursive:true,force:true});
if(errs.length){console.error('import-assets: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('import-assets: tamam ('+out.trim().split('\n')[0]+')');
