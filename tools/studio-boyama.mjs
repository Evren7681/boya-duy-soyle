#!/usr/bin/env node
// tools/studio-boyama.mjs — Studio ZIP boyama sayfalarını (content/coloring-S<n>.json + assets/studio/…) uygulamanın boyama ekranına bağlar.
// Üretir (elle değiştirme):
//  · studio-boyama.js      açılışta: STUDIO_PICS listesi (ad, tema, zorluk, kelime); çizim yok, küçük
//  · studio-boyama-svg.js  gecikmeli: window.SB_SVG = {id: '<g …>'} çizimler (boşta ya da sayfa açılınca yüklenir; SW önbelleğinde)
// Dönüşüm metin üzerinde yapılır; SVG'deki hiçbir şey çalıştırılmaz.
//  · r01… → class="r" data-k="r01" (dokun-doldur bölgesi), fill="none" kalkar; line01… süs çizgileri boyanmaz ve dokunuşu kesmez
//  · 1024'lük çizim 300'lük alana ölçeklenir; ortak çizgi ayarı tek <g>'de (çizgi kalınlığı uygulamanın 6 px'ine denk)
//  · tema: kelimeye göre uygulamanın alt temasına (ALT) — yaşa göre tema süzgeci aynen geçerli
//  · zorluk: easy / medium / hard; aynı konunun hangi zorlukları olduğu (difs) yazılır, uygulama yaşa / ebeveyn ayarına göre birini gösterir
// Kullanım: node tools/studio-boyama.mjs [--denetle]
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const DENETLE=process.argv.includes('--denetle');
const ALT={cat:'pets',dog:'pets',rabbit:'pets',frog:'pets',fish:'sea',turtle:'sea',bee:'bugs',butterfly:'bugs',snail:'bugs',bird:'birds',owl:'birds',
  elephant:'wild',lion:'wild',giraffe:'wild',bear:'wild',monkey:'wild',cow:'farm',horse:'farm',sheep:'farm',duck:'farm',
  apple:'fruits',banana:'fruits',strawberry:'fruits',carrot:'veg',cake:'sweets','ice cream':'sweets',bread:'breakfast',pizza:'meals',
  car:'land',bus:'land',train:'land',bicycle:'land','fire truck':'land',boat:'water',plane:'air',rocket:'air',
  house:'rooms',chair:'rooms',bed:'rooms',lamp:'rooms',clock:'rooms',cup:'kitchen',ball:'toys',
  tree:'plants',flower:'plants',mountain:'plants',sun:'weather',cloud:'weather',rainbow:'weather',moon:'sky',planet:'sky',astronaut:'sky',drum:'music',guitar:'music',
  whale:'sea',octopus:'sea',sailboat:'water',brontosaurus:'dino',stegosaurus:'dino','dino egg':'dino','chef hat':'clothes','fire helmet':'emergency',stethoscope:'helpers',
  kite:'toys','hot air balloon':'air','birthday cake':'party',barn:'farm',chick:'farm',tractor:'farm',penguin:'birds',igloo:'weather',snowman:'weather',
  'palm tree':'beach',sandcastle:'beach',seashell:'beach',castle:'toys',crown:'clothes','treasure chest':'toys',sunflower:'plants','watering can':'plants',ladybug:'bugs',greenhouse:'plants',
  'paper boat':'water','paper crane':'birds','paper kite':'toys','paper windmill':'toys','light prism':'weather','rainbow arch':'weather','star telescope':'sky','yellow submarine':'water'};
const TEMA={space:'sky',eco_recycling:'plants',traffic_vehicles:'land',healthy_body:'rooms',mini_doctor:'helpers',vet_animals:'pets',seasons_calendar:'weather',bakery_world:'kitchen',clocks_time:'rooms',music:'music',orchestra:'music',rainbow_lab:'school',balloon_sky:'air',submarine:'sea',birdwatch_tower:'birds',nature_photo:'plants',craft_tailor:'makers',golden_jubilee:'party',grand_carnival:'party',magic_museum:'explorers',mini_archaeologist:'explorers',mini_firefighter:'emergency',mini_library:'school',puppet_theater:'toys',toy_workshop:'toys',world_post:'helpers',
  /* Sprint 37 · S24–S33 */lighthouse_harbor:'sea',sailor_cove:'sea',fairy_castle:'toys',coloring_feast_500:'party',flower_shop:'plants',honeybee_meadow:'plants',bakery_shop:'kitchen',ice_cream_cart:'kitchen',
  mini_aquarium:'sea',yellow_submarine:'sea',train_station:'land',cloud_express:'air',treehouse_workshop:'makers',starlight_festival_1500:'party',balloon_festival:'air',cloud_island:'air',
  mini_observatory:'sky',starry_camp_hill:'sky',pottery_studio:'makers',mosaic_garden:'makers',
  /* S34–S39 */windmill_hill:'weather',kite_meadow:'air',apple_orchard:'fruits',jam_kitchen:'kitchen',paper_boat_stream:'water',bridge_workshop:'makers',
  butterfly_conservatory:'bugs',dewdrop_garden:'plants',lantern_workshop:'makers',firefly_trail:'bugs',daisy_tea_house:'kitchen',picnic_meadow:'meals',
  /* S40–S43 */jubilee_2000_plaza:'party',rainbow_square:'weather',golden_town_museum:'explorers',memory_garden_100:'plants',balloon_harbor:'air',sky_pier:'air',mapmaker_studio:'explorers',treasure_island:'beach'};const SIRA=['easy','medium','hard'];
/* Sprint 37: Studio adlarındaki zorluk etiketi ("(medium)", "detailed", "(orta)", "detaylı") ve üretim kilometre taşı numaraları
   ("1,400 …", "30th sprint …", "pure svg", "90. oda") çocuğa görünmesin. Kimlik dosya adından gelir, değişmez (çocuğun boyaması korunur);
   aynı sayfanın kolay/orta hâli böylece tek ad altında toplanır (difs). */
const adTemiz=(s,dil)=>{let t=' '+s+' ';
  t=t.replace(/\s\((easy|medium|hard|kolay|orta|zor)\)/gi,' ').replace(/\s(detailed|simple|detaylı|basit)\s/gi,' ');
  if(/\d/.test(s))/* yalnız numaralı kilometre taşı adlarında */t=t.replace(/\s\d[\d.,]*(th|st|nd|rd)?\.?\s/gi,' ').replace(/\s(pure svgs|pure svg|saf svg|svgs|svg|crest|sprint|coloring|boyama|room|oda|emblem|marka arması|arma|milestone|icon|ikon|pose|poz|jubilee|jübile|jübilesi)\s/gi,' ').replace(/^\s*(&|ve|and)\s+/i,' ').replace(/\s+(&|ve|and)\s*$/i,' ');
  t=t.replace(/\s+/g,' ').trim();/* ad tek iyelikli sözcük kaldıysa yalın hâli (S40: "1.600 SVG tacı" → taç) */t=({'tacı':'taç'})[t]||t;return t||s};
const kat=fs.readdirSync(path.join(ROOT,'content')).filter(f=>/^coloring-S\d+\.json$/.test(f)).sort((a,b)=>parseInt(a.slice(10))-parseInt(b.slice(10)));
const L=[],SVG={},sorun=[];
for(const f of kat){const K=JSON.parse(fs.readFileSync(path.join(ROOT,'content',f),'utf8'));for(const p of K.pages||[]){const file=path.join(ROOT,p.path);if(!fs.existsSync(file)){sorun.push('dosya yok: '+p.path);continue}
  const t=fs.readFileSync(file,'utf8');if(/<script|\son[a-z]+\s*=|<foreignObject|<image|<use|href=|url\(/i.test(t)){sorun.push('güvensiz içerik: '+p.path);continue}
  const W=+((t.match(/viewBox="0 0 (\d+(?:\.\d+)?) /)||[])[1]||1024),sc=+(300/W).toFixed(5),sw=Math.round(({easy:6,medium:5,hard:4}[p.difficulty]||6)/sc*0.95);
  const el=[];for(const m of t.matchAll(/<(path|circle|ellipse|rect|line|polyline|polygon)\b([^>]*?)\/?>/g)){const [,tag,at]=m;const id=(at.match(/\sid="([^"]+)"/)||[])[1]||'';
    if(tag==='rect'&&!id&&/fill="#FFFFFF"/i.test(at))continue; // beyaz arka plan
    const keep=at.replace(/\s(id|fill|stroke|stroke-width|stroke-linecap|stroke-linejoin)="[^"]*"/g,'').trim();
    if(/^r\d{2,3}$/.test(id))el.push(`<${tag} class="r" data-k="${id}" ${keep}/>`);else el.push(`<${tag} fill="none" pointer-events="none" ${keep}/>`)}
  const n=el.filter(x=>x.includes('class="r"')).length;if(!n){sorun.push('bölge yok: '+p.path);continue}
  const en=adTemiz(String(p.word_en).toLowerCase().replace(/_/g,' '),'en'),th=ALT[en]||TEMA[p.theme]||ALT[String(p.word_en).toLowerCase().replace(/_/g,' ')];if(!th){sorun.push('tema eşlemesi yok: '+en+' ('+p.path+')');continue}
  const id='st'+K.sprint.replace('S','')+'_'+path.basename(p.path,'.svg').replace(/^col_/,'');
  L.push({id,th,en,tr:adTemiz(String(p.word_tr).toLocaleLowerCase('tr'),'tr'),main:'r01',tier:'free',studio:K.sprint,dif:p.difficulty,n,g:K.sprint+':'+en});
  SVG[id]=`<g transform="scale(${sc})" stroke="#2B2A4C" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${el.join('')}</g>`}}
// Sihirli fırçalar: Studio fırça dokuları (style/brush_textures) — renkleri kendinde, uygulama desen olarak döşer
const TEXAD={glitter:['Glitter','Sim'],rainbow:['Rainbow','Gökkuşağı'],dots:['Dots','Puantiye'],stars:['Stars','Yıldızlar'],waves:['Waves','Dalgalar'],hearts:['Hearts','Kalpler']},TEX=[];
for(const f of fs.readdirSync(path.join(ROOT,'content')).filter(f=>/^assets-S\d+\.json$/.test(f)).sort()){for(const a of JSON.parse(fs.readFileSync(path.join(ROOT,'content',f),'utf8')).items||[]){
  if(a.type!=='style'||!/brush_textures\/style_brush_(\w+)\.svg$/.test(a.path))continue;const k=a.path.match(/style_brush_(\w+)\.svg$/)[1];const t=fs.readFileSync(path.join(ROOT,a.path),'utf8');
  if(/<script|\son[a-z]+\s*=|<foreignObject|<image|<use|href=|url\(/i.test(t)){sorun.push('güvensiz doku: '+a.path);continue}
  const W=+((t.match(/viewBox="0 0 (\d+)/)||[])[1]||256);const el=[...t.matchAll(/<(path|circle|ellipse|rect|line|polyline|polygon)\b([^>]*?)\/?>/g)].map(m=>`<${m[1]} ${m[2].replace(/\sid="[^"]*"/g,'').trim()}/>`);
  TEX.push({id:'st_'+k,en:(TEXAD[k]||[k])[0],tr:(TEXAD[k]||[,k])[1],w:W,g:el.join('')})}}
for(const p of L)p.difs=SIRA.filter(d=>L.some(q=>q.g===p.g&&q.dif===d));
const js1=`// ÜRETİLDİ: node tools/studio-boyama.mjs — elle değiştirme. Kaynak: content/coloring-S*.json (Studio ZIP'leri, tools/import-assets.mjs)\n`+
`// ${L.length} boyama sayfası; çizimler studio-boyama-svg.js'te (gecikmeli). Uygulama: CPICS(), sbPick(), sbLoad() (app.js)\n`+
(()=>{// Sprint 17: yoğun yazım (açılış payı); açılışta aynı nesnelere çevrilir
  const PL=L.map(({g,...p})=>p),D=['easy','medium','hard'],DS=[...new Set(PL.map(p=>JSON.stringify(p.difs||[])))],MAIN=[...new Set(PL.map(p=>p.main))],TIER=[...new Set(PL.map(p=>p.tier))],ST=[...new Set(PL.map(p=>p.studio))];
  const known=new Set(['id','th','en','tr','main','tier','studio','dif','n','difs']);if(PL.some(p=>Object.keys(p).some(k=>!known.has(k))))return `const STUDIO_PICS=${JSON.stringify(PL)};\n`;
  const rows=PL.map(p=>{const pre='st'+String(p.studio).replace(/^S/,'')+'_',suf='_'+p.dif;let id=p.id;if(id.startsWith(pre))id='~'+id.slice(pre.length);if(id.endsWith(suf))id=id.slice(0,-suf.length)+'$';
    return [id,p.th,p.en,p.tr,ST.indexOf(p.studio),D.indexOf(p.dif),p.n,DS.indexOf(JSON.stringify(p.difs||[])),MAIN.indexOf(p.main),TIER.indexOf(p.tier)]});
  return `const STUDIO_PICS=(function(R,D,DS,M,T,ST){return R.map(function(r){var s=ST[r[4]],d=D[r[5]];return {id:r[0].replace(/^~/,'st'+s.replace(/^S/,'')+'_').replace(/\\$$/,'_'+d),th:r[1],en:r[2],tr:r[3],main:M[r[8]],tier:T[r[9]],studio:s,dif:d,n:r[6],difs:DS[r[7]].slice()}})})(${JSON.stringify(rows)},${JSON.stringify(D)},${JSON.stringify(DS.map(x=>JSON.parse(x)))},${JSON.stringify(MAIN)},${JSON.stringify(TIER)},${JSON.stringify(ST)});\n`})()+`// sihirli fırça dokuları (texList, BDS_BRUSH_TEXTURES sarmalayıcısı: app.js)\nconst STUDIO_TEX=${JSON.stringify(TEX)};\n`;
const js2=`// ÜRETİLDİ: node tools/studio-boyama.mjs — elle değiştirme. ${L.length} Studio boyama sayfasının çizimi (sbLoad() yükler)\nwindow.SB_SVG=${JSON.stringify(SVG)};\n`;
const o1=path.join(ROOT,'studio-boyama.js'),o2=path.join(ROOT,'studio-boyama-svg.js');
if(sorun.length){console.error('studio-boyama:\n - '+sorun.join('\n - '));process.exit(1)}
if(DENETLE){const eski=[[o1,js1],[o2,js2]].filter(([f,s])=>!fs.existsSync(f)||fs.readFileSync(f,'utf8')!==s);if(eski.length){console.error('studio-boyama güncel değil: node tools/studio-boyama.mjs');process.exit(1)}console.log('studio-boyama: güncel ('+L.length+' sayfa)');process.exit(0)}
fs.writeFileSync(o1,js1);fs.writeFileSync(o2,js2);
const say={};for(const p of L)say[p.dif]=(say[p.dif]||0)+1;
console.log(`studio-boyama: ${L.length} sayfa ${JSON.stringify(say)}, liste ${Math.round(js1.length/1024)} KB (açılış), çizim ${Math.round(js2.length/1024)} KB (gecikmeli)`);
