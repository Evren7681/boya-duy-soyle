// Stüdyo önizleme sayfası: her yuvanın durumunu (gelen / bekleyen / hatalı) tek HTML sayfada gösterir.
// Gelen görseller dokunma noktalarıyla birlikte çizilir (3 yaş parmak alanı: kesikli 96 px'lik halka).
// Depodaki studio/ ve studio-manifest.js'e dokunmaz: taramayı geçici bir klasöre yapar.
// Çalıştırma: node tools/studio-onizle.mjs [--cikti studio-onizleme.html] [--kaynak <klasör>]
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';import os from 'node:os';import {fileURLToPath} from 'node:url';
import {scan,RULES} from './studio-tara.mjs';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const arg=n=>{const i=process.argv.indexOf(n);return i>0?process.argv[i+1]:null};
const OUT=path.resolve(arg('--cikti')||path.join(ROOT,'studio-onizleme.html'));
const SRC=arg('--kaynak')?path.resolve(arg('--kaynak')):undefined;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MIME={webp:'image/webp',svg:'image/svg+xml'};
// her yuvanın uygulamada göründüğü yer (önizlemede kartın altında)
export const WHERE={
  'bobo/idle_wave':'Ana ekran ve harita Bobo’su; masallarda bekleyen Bobo','bobo/happy_jump':'Masallarda sevinç anları, oyun kutlamaları',
  'bobo/curious_peek':'Masallarda merak anları, dokunma noktaları','bobo/proud_clap':'Bitti ✓ sonrası övgü, masal sonları',
  'bobo/thinking':'Masallarda karar sayfası (5–7 yaş)','bobo/surprised':'Masallarda şaşırma anları',
  'bobo/gentle_help':'Masallarda yardım anları, öğrenme kapısı','bobo/celebrate_dance':'Masal bitişi, sandık açılışı',
  'bobo/sleepy_yawn':'Oyun güneşi batarken ana ekran Bobo’su','bobo/sleeping_blanket':'Süre bitince ana ekran ve uyku ekranı',
  'bobo/painter_wave':'Atölye: Ressam Bobo kartı',
  
  
  
  'scene/rainbow_meadow':'Drop-01 masalı (Kayıp Gökkuşağı) 1. sahne','scene/twilight_rainbow_hill':'Drop-01 masalı (Kayıp Gökkuşağı) son sahne',
  'tailor/accessories_2x2':'Terzi: başlık rafı (4 hücreye kesilir)','garage/firetruck_lineart':'Garaj: itfaiye boyama çıktısı',
  'garage/firetruck_hero_svg':'Garaj vitrini: itfaiye','terrarium/elements_3x2':'Teraryum süsleri (6 hücreye kesilir)','story/tale_drop_01':'Masallar rafı: yeni masal',
  'bobo/bedtime_pajama':'Uyku ritüeli: 1. adım resmi (pijama)','bedtime/ritual_accessories_2x2':'Uyku ritüeli adım resimleri (yorgan, lamba; ayı ve uyku bandı yer bekliyor)',
  'scene/starlight_bedroom':'Uyku masalları (Ay Dede + 20 masalın yatak odası sahnesi)','scene/moonlight_hill':'Ay Dede masalı: ay ışığı tepesi',
  'story/tale_drop_02_bedtime':'Masallar rafı: Bobo ve Uykulu Ay Dede (uyku masalı)','garage/starrocket_hero_svg':'Ay Dede masalında kahraman (çocuğun eseri yoksa)',
  'garage/starrocket_lineart':'Yer bekliyor (garajda roket aracı yok)','terrarium/night_garden_3x2':'Teraryum: akşam sakin saatte gece süsleri'};
// sahne → onu kullanan masallar (paket.js'den; okunamazsa yalnız sabit metin)
const SCN={};try{const W={};const ctx={window:W,self:W,console};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(ROOT,'paket.js'),'utf8'),ctx);
  (W.BDS_PLAYABLE_TALES&&W.BDS_PLAYABLE_TALES.PLAYABLE_TALES_20||[]).forEach(t=>(SCN[t.sceneId]=SCN[t.sceneId]||[]).push(t.titleTr))}catch(e){}
const whereOf=k=>{const sc=k.startsWith('scene/')&&SCN[k.slice(6)];if(sc)return `Masal sahnesi · ${sc.length} masal: ${sc.join(', ')}`;return whereBase(k)};
const whereBase=k=>WHERE[k]||(k.startsWith('scene/')?'Masal sahnesi':k.startsWith('bobo/')?'Bobo pozu':'');

export async function preview({src=SRC,out=OUT,quiet=false}={}){
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'studio-onizle-'));
  try{const logs=[];const r=await scan({...(src?{src}:{}),dst:tmp,log:m=>logs.push(m)});
    const keyOf=s=>String(s).split(/[:\s]/)[0];
    const errBy={};r.errs.forEach(e=>{const k=keyOf(e);(errBy[k]=errBy[k]||[]).push(e)});
    const pend=new Map(r.pend.map(p=>{const [k,f]=p.split(' ← ');return [k,f]}));
    const rows=[];const seen=new Set();
    const img=it=>{const b=fs.readFileSync(path.join(tmp,it.u));return `data:${MIME[it.t]||'image/'+it.t};base64,${b.toString('base64')}`};
    const spots=hs=>(hs||[]).map(h=>`<i class="hs" style="left:${h.x}%;top:${h.y}%" title="${esc(h.id)}"><b>${esc(h.en||h.id)}</b></i>`).join('');
    const card=(k,state,body,meta)=>{seen.add(k);const w=whereOf(k);rows.push({k,state,html:`<article class="c ${state}"><header><code>${esc(k)}</code><span class="st">${{gelen:'gelen',bekleyen:'bekleyen',hatali:'hatalı',masal:'masal'}[state]}</span></header>${body}<footer>${meta}</footer>${w?`<p class="wh">📍 ${esc(w)}</p>`:''}</article>`})};
    // 1) drop yuvaları
    for(const [k,s] of Object.entries(r.slots)){const it=r.items[k];
      if(errBy[k]){card(k,'hatali',`<div class="ph">!</div>`,errBy[k].map(esc).join('<br>'));continue}
      if(s.tale){card(k,'masal',`<div class="ph">📖</div>`,`masal: <code>${esc(s.tale)}</code> · ${esc(s.f)}`);continue}
      if(pend.has(k)){const R=RULES[k.split('/')[0]];card(k,'bekleyen',`<div class="ph wait">…</div>`,`beklenen dosya: <code>${esc(s.f)}</code>${R?' · '+esc(R.tr):''}${s.r?' · oran '+s.r:''} · ${(s.hs||[]).length} dokunma noktası`);continue}
      if(it){const ratio=it.w/it.h;card(k,'gelen',`<div class="im${k.startsWith('bobo/')?' alpha':''}" style="aspect-ratio:${ratio}"><img src="${img(it)}" alt="">${spots(s.hs)}</div>`,`${it.w}×${it.h} ${it.t}${it.grid?' · ızgara '+it.grid.join('×'):''} · ${(s.hs||[]).length} dokunma noktası`)}}
    // 2) klasörden gelen tekil görseller ve ızgaradan kesilen hücreler
    for(const [k,it] of Object.entries(r.items)){if(seen.has(k))continue;
      card(k,'gelen',`<div class="im" style="aspect-ratio:${it.w/it.h}"><img src="${img(it)}" alt=""></div>`,`${it.w}×${it.h} ${it.t}${it.of?' · '+esc(it.of)+' hücresi':''}${it.en?' · '+esc(it.en)+' / '+esc(it.tr):''}`)}
    // 3) yuvaya bağlanamayan hatalar
    for(const [k,L] of Object.entries(errBy))if(!seen.has(k))card(k,'hatali',`<div class="ph">!</div>`,L.map(esc).join('<br>'));
    const order={hatali:0,bekleyen:1,gelen:2,masal:3};rows.sort((a,b)=>order[a.state]-order[b.state]||a.k.localeCompare(b.k));
    const n=s=>rows.filter(x=>x.state===s).length;
    const html=`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Stüdyo önizleme</title><style>
body{font:15px/1.4 system-ui,sans-serif;margin:0;padding:20px;background:#FFF6EA;color:#2B2440}h1{margin:0 0 4px;font-size:22px}
.sum{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0 18px}.sum span{padding:6px 12px;border-radius:999px;background:#fff;font-weight:600}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}
.c{background:#fff;border-radius:14px;padding:10px;box-shadow:0 1px 3px #0002;border-top:5px solid #9AA}
.c.gelen{border-color:#3BA55C}.c.bekleyen{border-color:#E0A21B}.c.hatali{border-color:#D6453D}.c.masal{border-color:#6B5BD6}
header{display:flex;justify-content:space-between;gap:6px;margin-bottom:8px}header code{font-weight:700;overflow-wrap:anywhere}
.st{font-size:12px;font-weight:700;text-transform:uppercase}footer{font-size:13px;color:#555;margin-top:8px;overflow-wrap:anywhere}
.im{position:relative;width:100%;border-radius:8px;overflow:hidden;background:#eee}.im.alpha{background:repeating-conic-gradient(#ddd 0 25%,#fff 0 50%) 0 0/20px 20px}
.im img{width:100%;height:100%;object-fit:contain;display:block}
.hs{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:3px dashed #D6453D;background:#fff6;font-style:normal}
.hs b{position:absolute;top:46px;left:50%;transform:translateX(-50%);white-space:nowrap;background:#2B2440;color:#fff;font-size:11px;padding:1px 6px;border-radius:6px}
.ph{height:120px;display:grid;place-items:center;font-size:42px;background:#F4EEE4;border-radius:8px;color:#B44}.ph.wait{color:#C98A00}

.wh{margin:6px 0 0;font-size:13px;color:#3a3170;font-weight:600}
pre{background:#fff;padding:10px;border-radius:10px;overflow:auto;font-size:12px}
</style></head><body><h1>Stüdyo önizleme</h1><div>Üretildi: ${esc(new Date().toISOString().slice(0,16).replace('T',' '))} · kaynak: <code>${esc(path.relative(ROOT,src||path.join(ROOT,'src/assets-pack/studio-drops'))||'.')}</code></div>
<div class="sum"><span>✅ gelen ${n('gelen')}</span><span>⏳ bekleyen ${n('bekleyen')}</span><span>❌ hatalı ${n('hatali')}</span><span>📖 masal ${n('masal')}</span><span>⚠️ uyarı ${r.warns.length}</span></div>
<div class="g">${rows.map(x=>x.html).join('')}</div>${r.warns.length?`<h2>Uyarılar</h2><pre>${r.warns.map(esc).join('\n')}</pre>`:''}</body></html>`;
    fs.writeFileSync(out,html);
    if(!quiet)console.log(`önizleme: ${path.relative(process.cwd(),out)} (gelen ${n('gelen')}, bekleyen ${n('bekleyen')}, hatalı ${n('hatali')}, masal ${n('masal')})`);
    return {gelen:n('gelen'),bekleyen:n('bekleyen'),hatali:n('hatali'),masal:n('masal'),out}}
  finally{fs.rmSync(tmp,{recursive:true,force:true})}}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await preview();
