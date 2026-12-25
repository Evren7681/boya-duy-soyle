// js-ilk.mjs — Sprint 22: açılışta hiç çalışmayan app.js işlevlerini tarayıcı kapsam ölçümüyle bulur → app-ilk.json.
// Yayın paketinde (tools/build.mjs) bu işlevlerin gövdesi app-2.js'e taşınır, yerlerinde küçük yönlendirici kalır (kaynak app.js değişmez).
// Ölçüm: giriş ekranı, sihirbaz (3 ve 6 yaş) ve dönen kullanıcı (yeniden yükleme) ana ekrana kadar; gec.js modülleri engellenir.
// app.js değişince yeniden çalıştır (npm run js-ilk); eskiyse build ayırmayı atlar (güvenli: her şey app.js'te kalır).
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import {fileURLToPath} from 'node:url';import {createRequire} from 'node:module';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');const require=createRequire(import.meta.url);
const {chromium}=require('playwright');const srv=require(path.join(ROOT,'tests','serve.cjs'));
const SRC=fs.readFileSync(path.join(ROOT,'app.js'),'utf8'),MD5=crypto.createHash('md5').update(SRC).digest('hex');
const GEC=(fs.readFileSync(path.join(ROOT,'gec.js'),'utf8').match(/const L=\[([^\]]*)\]/)||['',''])[1].match(/'[^']+'/g).map(x=>x.slice(1,-1));
const U=await srv.start();const b=await chromium.launch();const used=new Set();let all=null;
async function run(fn){const cx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
  await cx.route('**/*',r=>{const u=r.request().url();return GEC.some(f=>u.endsWith('/'+f))?r.abort():r.continue()});
  const p=await cx.newPage();const c=await cx.newCDPSession(p);await c.send('Profiler.enable');await c.send('Profiler.startPreciseCoverage',{callCount:true,detailed:false});
  await fn(p);await p.waitForTimeout(1500);const {result}=await c.send('Profiler.takePreciseCoverage');const s=result.filter(r=>r.url.endsWith('/app.js')).pop();
  if(!all){all=s.functions.filter(f=>f.functionName&&f.ranges[0].startOffset>0)}
  s.functions.forEach(f=>{if(f.ranges[0].count>0)used.add(f.ranges[0].startOffset)});
  // tarayıcıda: hangi adlar gerçekten genel işlev ve kaynakla aynı
  const names=await p.evaluate(()=>Object.keys(window).filter(k=>typeof window[k]==='function'));await cx.close();return names}
const wiz=age=>async p=>{await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m="umi"]');await p.waitForTimeout(1200)};
let glob=await run(async p=>{await p.goto(U);await p.waitForTimeout(800)});
await run(wiz(3));await run(wiz(6));
await run(async p=>{await wiz(6)(p);await p.reload();await p.waitForTimeout(1200)});
await b.close();srv.stop();
const G=new Set(glob),ALLJS=fs.readdirSync(ROOT).filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync(path.join(ROOT,f),'utf8')).join('\n')+fs.readdirSync(path.join(ROOT,'tests')).filter(f=>f.endsWith('.cjs')).map(f=>fs.readFileSync(path.join(ROOT,'tests',f),'utf8')).join('\n');
const lazy=[];
for(const f of all){const st=f.ranges[0].startOffset,en=f.ranges[0].endOffset,n=f.functionName;if(used.has(st)||!G.has(n))continue;
  const head=SRC.slice(st,st+n.length+20);if(!new RegExp('^(async )?function '+n.replace(/\$/g,'\\$')+'\\s*\\(').test(head))continue;
  if(st>0&&SRC[st-1]!=='\n')continue;// yalnız satır başındaki üst düzey bildirimler
  const re=n.replace(/\$/g,'\\$');if(new RegExp('\\bnew\\s+'+re+'\\b|\\b'+re+'\\s*\\.(?!apply\\b|call\\b)').test(ALLJS))continue;// özelliği okunan / new ile kurulan işlevler kalır
  if(SRC.slice(st,en).includes('function*'))continue;lazy.push({n,s:st,e:en})}
// iç içe olanları ayıkla
lazy.sort((a,b)=>a.s-b.s);const top=[];for(const x of lazy){if(top.length&&x.s<top[top.length-1].e)continue;top.push(x)}
const bytes=top.reduce((a,x)=>a+x.e-x.s,0);
fs.writeFileSync(path.join(ROOT,'app-ilk.json'),JSON.stringify({md5:MD5,lazy:top},null,0)+'\n');
console.log(`js-ilk: ${top.length} işlev (${Math.round(bytes/1024)} KB kaynak) açılışta çalışmıyor → app-ilk.json`);
