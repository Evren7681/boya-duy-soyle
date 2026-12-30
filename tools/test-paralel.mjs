// Tam test takımını (package.json "test") paralel çalıştırır: aynı testler, daha kısa süre.
// Her test kendi sunucusunu boş bir portta açar; çıktılar .test-cikti/<test>.log dosyasına yazılır, sonunda özet basılır.
// Çalıştırma: npm run test:paralel   (iş sayısı: --is 4, yalnız bazıları: --sadece smoke,yol)
import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import {spawn} from 'node:child_process';import {fileURLToPath} from 'node:url';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const arg=n=>{const i=process.argv.indexOf(n);return i>0?process.argv[i+1]:null};
const pkg=JSON.parse(fs.readFileSync(path.join(ROOT,'package.json'),'utf8'));
let tests=pkg.scripts.test.split('&&').map(s=>s.trim()).filter(s=>/^node tests\/[\w.-]+\.cjs$/.test(s)).map(s=>s.slice(5));
const only=arg('--sadece');if(only){const want=only.split(',').map(x=>x.trim().replace(/\.cjs$/,''));tests=tests.filter(t=>want.includes(path.basename(t,'.cjs')))}
const N=Math.max(1,Math.min(+(arg('--is')||Math.min(4,Math.max(2,os.cpus().length))),8));
const OUT=path.join(ROOT,'.test-cikti');fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
// uzun süren testler önce başlar (ortalama süre .test-cikti dışında saklanır)
const TF=path.join(ROOT,'node_modules','.cache','bds-test-sure.json');let T={};try{T=JSON.parse(fs.readFileSync(TF,'utf8'))}catch(e){}
const queue=tests.slice().sort((a,b)=>(T[b]||30)-(T[a]||30));
const t0=Date.now(),res=[];let done=0;
const fmt=ms=>`${Math.floor(ms/60000)}:${String(Math.round(ms/1000)%60).padStart(2,'0')}`;
function one(t){return new Promise(ok=>{const s=Date.now(),log=fs.createWriteStream(path.join(OUT,path.basename(t)+'.log'));
  const c=spawn(process.execPath,[t],{cwd:ROOT,stdio:['ignore','pipe','pipe']});c.stdout.pipe(log,{end:false});c.stderr.pipe(log,{end:false});
  c.on('close',code=>{log.end();const sec=(Date.now()-s)/1000;T[t]=Math.round(sec);done++;res.push({t,code,sec});
    console.log(`${code===0?'✓':'✗'} ${path.basename(t,'.cjs').padEnd(18)} ${sec.toFixed(0).padStart(4)} sn  [${done}/${tests.length}]`);ok()})})}
async function worker(){while(queue.length)await one(queue.shift())}
await Promise.all(Array.from({length:N},worker));
try{fs.mkdirSync(path.dirname(TF),{recursive:true});fs.writeFileSync(TF,JSON.stringify(T))}catch(e){}
// Sprint 13: süre ölçen testler (geçiş hızı, fırça akıcılığı, açılış süresi) paralel yükte yavaşlayabilir. Düşerlerse bir kez TEK BAŞINA,
// aynı eşiklerle yeniden çalışırlar; tek başına geçen test hata sayılmaz ama özette ayrıca yazılır. Eşikler gevşetilmez.
// Sprint 15: ozen (yumuşak bitiş akışı) da yoğun yükte bekleme süresini aşabiliyor; aynı kuralla tek başına bir kez yeniden çalışır.
/* Sprint 40: gezinti de ekran açılış süresini ölçer (500 ms sınırı); aynı kuralla tek başına bir kez yeniden *//* Sprint 44: sprint4'ün 4. bölümü açılış süresini ölçer (CPU 4×, 350 ms); aynı kural */const HIZ=['gecis','firca','acilis','ozen','gezinti','gezinti-2','sprint4'];const tekrar=[];
for(const r of res.filter(r=>r.code!==0&&HIZ.includes(path.basename(r.t,'.cjs')))){const first=r.code;await one(r.t);const again=res[res.length-1];res.splice(res.indexOf(r),1);
  if(again.code===0){tekrar.push(path.basename(r.t,'.cjs'));console.log(`  ↻ ${path.basename(r.t,'.cjs')}: paralel yükte düştü, tek başına yeniden denendi ve geçti`)}}
const bad=res.filter(r=>r.code!==0);
console.log(`\n${tests.length} test, ${N} iş, ${fmt(Date.now()-t0)} dk${bad.length?`, ${bad.length} HATA`:', hepsi geçti'}${tekrar.length?` (yükte yavaşlayıp tek başına geçen: ${tekrar.join(', ')})`:''}`);
for(const r of bad){console.log(`\n--- ${r.t} ---`);console.log(fs.readFileSync(path.join(OUT,path.basename(r.t)+'.log'),'utf8').split('\n').slice(-25).join('\n'))}
process.exit(bad.length?1:0);
