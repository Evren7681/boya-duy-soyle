// Görsel yuva kaydı ve durum raporu: uygulamanın tanıdığı her görsel yuvası (Bobo pozları, masal sahneleri, terzi aksesuarları,
// garaj, teraryum, drop.json'da istenenler) şu üç durumdan birindedir:
//   studio   : stüdyo görseli (ya da drop masalı) bağlı (studio-manifest.js items / tales)
//   bekliyor : bir drop.json bu yuvayı istiyor ama dosya henüz gelmedi (manifest slots) → uygulama yedek çizimi kullanır
//   yedek    : stüdyo görseli yok, koddaki SVG çizimi kullanılıyor (her zaman çalışır)
// Çalıştırma: npm run studio:durum   (önce npm run studio; bu araç dosya yazmaz)
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import {fileURLToPath,pathToFileURL} from 'node:url';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const runIn=(file,extra={})=>{const W={...extra};const ctx={window:W,self:W,console};ctx.window=W;vm.createContext(ctx);try{vm.runInContext(fs.readFileSync(file,'utf8'),ctx)}catch(e){}return W};
export async function durum({root=ROOT}={}){
  const P=runIn(path.join(root,'paket.js')),M=runIn(path.join(root,'studio-manifest.js')).BDS_STUDIO||{items:{},slots:{}};
  const yuva=new Map();const ekle=(k,kaynak)=>{if(!yuva.has(k))yuva.set(k,new Set());yuva.get(k).add(kaynak)};
  ((P.BDS_BOBO_CHARACTER&&P.BDS_BOBO_CHARACTER.BOBO_POSES)||[]).forEach(p=>ekle('bobo/'+p.id,'Bobo pozu'));
  Object.keys((P.BDS_STORY_SCENES&&P.BDS_STORY_SCENES.STORY_SCENES)||{}).forEach(id=>ekle('scene/'+id,'masal sahnesi'));
  const tk=fs.readFileSync(path.join(root,'terzi-kuafor.js'),'utf8').match(/STUDIO_HAT=\{([^}]*)\}/);
  if(tk)for(const m of tk[1].matchAll(/:'([a-z0-9_]+)'/g))ekle('tailor/'+m[1],'terzi aksesuarı');
  try{const {KNOWN_NEW}=await import(pathToFileURL(path.join(root,'tools/studio-tara.mjs')).href);KNOWN_NEW.forEach(k=>ekle(k,'tanıdık yeni yuva'))}catch(e){}
  Object.keys(M.slots||{}).forEach(k=>ekle(k,'drop.json'));Object.keys(M.items||{}).forEach(k=>ekle(k,'bağlı görsel'));
  const masal=k=>{const S=M.slots&&M.slots[k];return !!(S&&S.tale&&(M.tales||[]).some(t=>t.id===S.tale))};
  const satir=[...yuva.keys()].sort().map(k=>({yuva:k,durum:(M.items&&M.items[k])||masal(k)?'studio':M.slots&&M.slots[k]?'bekliyor':'yedek',
    dosya:M.items&&M.items[k]?M.items[k].u:(M.slots&&M.slots[k]&&M.slots[k].f)||'',kaynak:[...yuva.get(k)].join(', ')}));
  const say=d=>satir.filter(s=>s.durum===d).length;
  return {satir,ozet:{toplam:satir.length,studio:say('studio'),bekliyor:say('bekliyor'),yedek:say('yedek')}}}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1])){
  const {satir,ozet}=await durum();const IS={studio:'✅ stüdyo',bekliyor:'⏳ bekliyor',yedek:'🖍 yedek çizim'};
  const alan=[...new Set(satir.map(s=>s.yuva.split('/')[0]))];
  for(const a of alan){console.log(`\n## ${a}`);for(const s of satir.filter(s=>s.yuva.startsWith(a+'/')))console.log(`  ${IS[s.durum].padEnd(14)} ${s.yuva.padEnd(34)} ${s.dosya}`)}
  console.log(`\nToplam ${ozet.toplam} yuva: ${ozet.studio} stüdyo görseli, ${ozet.bekliyor} bekliyor, ${ozet.yedek} yedek çizimle çalışıyor. Hiçbiri boş kalmaz.`)}
