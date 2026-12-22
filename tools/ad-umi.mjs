// Ana karakterin adı Bobo → Umi (2026-12-18). Umi kız; İngilizce cümlelerde she/her.
// Kural: yalnız tek başına "Bobo" sözcüğü değişir (boboHtml, BDS_BOBO_PACK01, data-jbch="bobo" gibi kod adları değişmez).
// Türkçe ekler ünlü uyumuna göre (Bobo'nun → Umi'nin, Bobo'yu → Umi'yi, Bobo'ya → Umi'ye, Bobo'su → Umi'si); İngilizce "Bobo's" → "Umi's".
// Zamirler: yalnız Umi'yi anlatan, elle seçilmiş cümle parçaları (arkadaşı anlatan "his/him" aynen kalır).
// Kullanım: üreticiler (paket-cevir, studio-tara, kod-paket-cevir) çıktıya umiAd() uygular; kaynak dosyalar bir kez: node tools/ad-umi.mjs --kaynak
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const uyum=s=>s.replace(/[aıuo]/g,c=>({a:'e',ı:'i',u:'i',o:'ö'})[c]).replace(/ü/g,'i');
export const UMI_ZAMIR=[
  ['Umi Shares His Red Apple','Umi Shares Her Red Apple'],['just as his friend arrives','just as her friend arrives'],['but his first line turns wiggly','but her first line turns wiggly'],
  ['the birds, and his friends','the birds, and her friends'],['Umi pulls up his cozy blanket','Umi pulls up her cozy blanket'],['Umi closes his eyes','Umi closes her eyes'],
  ['his shoulders relax and his breath','her shoulders relax and her breath'],['Umi put on his sage-striped pajamas and hugged his plush','Umi put on her sage-striped pajamas and hugged her plush'],
  ["?' he asked you.","?' she asked you."],['placed a paw on his tummy','placed a paw on her tummy'],
  ['Back in his cozy room, Umi pulled up his patchwork star quilt and hugged his pillow','Back in her cozy room, Umi pulled up her patchwork star quilt and hugged her pillow'],
  ['dimmed gently, he whispered','dimmed gently, she whispered'],['listens with his magic stethoscope','listens with her magic stethoscope'],['crackers from his pack','crackers from her pack'],
  ['Umi turns on his hose','Umi turns on her hose'],['Wearing his straw hat, Gardener Umi','Wearing her straw hat, Gardener Umi'],['Inventor Umi unrolls his blueprint','Inventor Umi unrolls her blueprint'],
  ['could not find his other striped sock','could not find her other striped sock'],['Umi used his imagination','Umi used her imagination'],['Umi popped open his rainbow umbrella','Umi popped open her rainbow umbrella'],
  ['Umi wore his conductor cap','Umi wore her conductor cap']];
export function umiAd(s){
  s=s.replace(/\bBobo(\\?['’])([a-zçğıöşü]+)/g,(m,ap,ek)=>'Umi'+ap+(ek==='s'?'s':uyum(ek))).replace(/\bBobo\b/g,'Umi');
  for(const [a,b] of UMI_ZAMIR)s=s.split(a).join(b);return s}
// el yazımı kaynaklar (üretilen dosyalar kendi üreticisinden geçer)
export const KAYNAK=()=>['app.js','index.html','styles.css','privacy.html',...fs.readdirSync(ROOT).filter(f=>f.endsWith('.js')&&!['app.js','paket.js','paket-acilis.js','paket-masal.js','studio-manifest.js','studio-paketler.js','studio-paketler-2.js'].includes(f))];
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const arg=process.argv.slice(2),list=arg.includes('--testler')?fs.readdirSync(path.join(ROOT,'tests')).filter(f=>f.endsWith('.cjs')).map(f=>'tests/'+f):KAYNAK();let n=0;
  for(const f of list){const p=path.join(ROOT,f);if(!fs.existsSync(p))continue;const a=fs.readFileSync(p,'utf8'),b=umiAd(a);if(a!==b){fs.writeFileSync(p,b);n++;console.log('  '+f)}}
  console.log(`ad değişikliği: ${n} dosya`)}
