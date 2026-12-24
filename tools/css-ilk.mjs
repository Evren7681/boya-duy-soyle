#!/usr/bin/env node
// tools/css-ilk.mjs — Sprint 11: "ilk stil" dosyası. styles.css'in giriş, sihirbaz, ana ekran, Kim oynuyor? ve akşam kapanışında GERÇEKTEN
// kullanılan kurallarını tarayıcının kapsam ölçümüyle bulur (5 ekran boyutu × açık/koyu × 3–4 / 5 / 6–7 yaş × gündüz/akşam × büyük yazı × az hareket)
// ve styles-ilk.css'e yazar. Uygulama açılışta yalnız styles-ilk.css'i yükler; ilk ekran çizilince styles.css bütünüyle ve aynı sırayla arkasından gelir
// (kuralların ezilme sırası değişmez). Kaynak tek: styles.css. Elle değiştirme; styles.css değişince: npm run css-ilk  (tests/acilis.cjs güncelliği denetler).
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import {fileURLToPath} from 'node:url';import {createRequire} from 'node:module';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const require=createRequire(import.meta.url);
const SRC=path.join(ROOT,'styles.css'),OUT=path.join(ROOT,'styles-ilk.css');const css=fs.readFileSync(SRC,'utf8');
const hash=crypto.createHash('sha1').update(css).digest('hex').slice(0,12);
export const ilkHash=hash;
if(process.argv.includes('--denetle')){const o=fs.existsSync(OUT)?fs.readFileSync(OUT,'utf8'):'';const m=o.match(/kaynak:([0-9a-f]{12})/);if(!m||m[1]!==hash){console.error('styles-ilk.css güncel değil: npm run css-ilk');process.exit(1)}console.log('css-ilk: güncel');process.exit(0)}
const {chromium}=require('playwright');const srv=require(path.join(ROOT,'tests','serve.cjs'));
const used=[],seen={};const U=await srv.start();const b=await chromium.launch();
const VPS=[[390,844],[360,740],[820,1180],[1180,820],[1366,1024]];
async function run(vp,{dark=false,age=5,eve=false,big=false,reduce=false,sib=false}){
  const cx=await b.newContext({viewport:{width:vp[0],height:vp[1]},serviceWorkers:'block',colorScheme:dark?'dark':'light',reducedMotion:reduce?'reduce':'no-preference'});const p=await cx.newPage();
  if(eve)await p.clock.install({time:new Date(2026,11,23,20,15)});
  if(big||dark)await p.addInitScript(([d,bg])=>{try{localStorage.setItem('bds_ui',JSON.stringify({theme:d?'dark':'auto',font:bg?'l':'n',motion:'auto',vib:true}))}catch(e){}},[dark,big]);
  // kapsam ölçümü durdurulduğu andaki ekranı yakalıyor: her ekranda bir kez durdurup yeniden başlatılır
  const snap=async()=>{const cov=await p.coverage.stopCSSCoverage();for(const e of cov)if(/styles\.css/.test(e.url))used.push(...e.ranges);await p.coverage.startCSSCoverage({resetOnNavigation:false})};
  await p.coverage.startCSSCoverage({resetOnNavigation:false});await p.goto(U);await p.waitForTimeout(900);await snap();
  try{await p.click('#wGuest',{timeout:8000});await p.waitForTimeout(400);await snap();await p.click(`#wzBody [data-age="${age}"]`,{timeout:8000});await p.waitForTimeout(400);await snap();await p.click('#wzSkip',{timeout:8000});await p.waitForTimeout(400);await snap();
    await p.click('#wzBody [data-m]',{timeout:8000});await p.waitForTimeout(1300);await snap();if(await p.isVisible('#awGo').catch(()=>false)){await p.click('#awGo');await p.waitForTimeout(600);await snap()}
    await p.reload();await p.waitForTimeout(1500);await snap();
    if(sib){await p.evaluate(()=>{const L=JSON.parse(localStorage.bds_profiles);L.push({id:'p2',name:'Deniz',age:4,av:'babi',m:'babi'});localStorage.bds_profiles=JSON.stringify(L);localStorage.removeItem('bds_pid')});await p.reload();await p.waitForTimeout(1200)}
  }catch(e){console.error('durum atlandı',vp,age,e.message.split('\n')[0])}
  const at=await p.evaluate(()=>{const s=document.querySelector('.scr.on');return s&&s.id});seen[at]=(seen[at]||0)+1;
  const cov=await p.coverage.stopCSSCoverage();for(const e of cov)if(/styles\.css/.test(e.url))used.push(...e.ranges);await cx.close()}
for(const vp of VPS)for(const age of [3,5,7]){await run(vp,{age});await run(vp,{age,dark:true})}
for(const vp of [[390,844],[1180,820]]){await run(vp,{age:5,eve:true});await run(vp,{age:3,eve:true});await run(vp,{age:6,big:true});await run(vp,{age:5,reduce:true});await run(vp,{age:5,sib:true})}
await b.close();srv.stop();console.log('ulaşılan son ekranlar:',JSON.stringify(seen));
// kuralları konumlarıyla ayır (üst düzey + @media/@supports içi)
function blocks(s,off){const out=[];let i=0;while(i<s.length){const j=s.indexOf('{',i);if(j<0)break;let hs=i;while(hs<j&&/\s/.test(s[hs]))hs++;const head=s.slice(hs,j).trim();let d=1,k=j+1;while(k<s.length&&d){const c=s[k];if(c==='{')d++;else if(c==='}')d--;else if(c==='"'||c==="'"){const q=c;k++;while(k<s.length&&s[k]!==q){if(s[k]==='\\')k++;k++}}k++}
  out.push({head,start:off+hs,end:off+k,bodyStart:off+j+1,bodyEnd:off+k-1});i=k}return out}
const stripped=css.replace(/\/\*[\s\S]*?\*\//g,m=>' '.repeat(m.length));
const hit=(a,z)=>used.some(r=>r.start<z&&r.end>a);
const ALWAYS=h=>/^@(font-face|keyframes|-webkit-keyframes|import|charset|property|layer)/.test(h)||/^(:root|html|body|\*)([\s,.{[:]|$)/.test(h);
let out=`/* ÜRETİLDİ: node tools/css-ilk.mjs (npm run css-ilk) — elle değiştirme. kaynak:${hash} · styles.css'in ilk ekranlarda kullanılan kuralları; tam dosya ilk ekrandan sonra yüklenir. */\n`;let n=0,N=0;
for(const B of blocks(stripped,0)){N++;
  if(/^@(media|supports)/.test(B.head)){const inner=blocks(stripped.slice(B.bodyStart,B.bodyEnd),B.bodyStart).filter(r=>ALWAYS(r.head)||hit(r.start,r.end));if(inner.length){out+=B.head+'{'+inner.map(r=>css.slice(r.start,r.end)).join('\n')+'}\n';n+=inner.length}}
  else if(ALWAYS(B.head)||hit(B.start,B.end)){out+=css.slice(B.start,B.end)+'\n';n++}}
fs.writeFileSync(OUT,out);console.log(`css-ilk: ${n} kural seçildi (toplam üst düzey ${N}); styles-ilk.css ${Math.round(out.length/1024)} KB (styles.css ${Math.round(css.length/1024)} KB)`);
