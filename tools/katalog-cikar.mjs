#!/usr/bin/env node
// tools/katalog-cikar.mjs — Sprint 0 "Kazanım ve kelime haritası"
// Uygulamanın kendi içerik listelerinden etkinlik kataloğunu ve yaşa göre kelime listesini üretir:
//   content/catalog.json  · her etkinlik: id, type, title_tr/en, source, meb_skill[], age_band[], words_en[]
//   content/words.json    · yaş bantlarına göre çekirdek kelimeler + basit kalıplar
//   content/words.csv     · ebeveyn onayı için aynı kelime tablosu
//   content/katalog-rapor.md · sayılar, çelişkiler, emin olunamayan etiketler
// Kaynak: uygulama tarayıcıda açılır (tüm gecikmeli dosyalar yüklenince) ve listeler okunur; kitler.js / meydan.js kendi
// bloklarında olduğu için oda ve mini oyun listeleri dosya metninden okunur. Uygulama kodu değişmez.
// Elle düzeltmeler: content/catalog-overrides.json ({"<id>":{"meb_skill":[..],"age_band":[..],"words_en":[..]}}); araç her çalışmada uygular.
// Kullanım: node tools/katalog-cikar.mjs            → dosyaları yazar
//           node tools/katalog-cikar.mjs --denetle  → yazmaz; dosyalar güncel değilse ya da kurallar bozuksa hata verir
import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url);const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const OUT=path.join(ROOT,'content');
const DENETLE=process.argv.includes('--denetle');

// ---- sabit sözlükler (etiket kuralları) ----
const SK={tr:'türkçe',mat:'matematik',fen:'fen',sos:'sosyal',hs:'hareket ve sağlık',san:'sanat',muz:'müzik'};
const ALL_SK=Object.values(SK);const BANDS=['3-4','5','6-7'];const B_ALL=[...BANDS];
// Boyama temaları → ikinci alan becerisi (boyamanın kendisi her zaman "sanat")
const TH_SK={pets:'fen',farm:'fen',wild:'fen',sea:'fen',birds:'fen',bugs:'fen',dino:'fen',
  fruits:'hs',veg:'hs',breakfast:'hs',meals:'hs',sweets:'hs',drinks:'hs',
  family:'sos',helpers:'sos',makers:'sos',explorers:'sos',body:'hs',
  land:'sos',air:'sos',water:'sos',emergency:'sos',rooms:'sos',kitchen:'sos',bath:'hs',toys:'sos',clothes:'sos',
  weather:'fen',plants:'fen',sky:'fen',beach:'fen',school:'tr',music:'muz',sports:'hs',party:'sos',shapes:'mat',numbers:'mat',pk_friends:'fen',pk_vehicles:'sos',pk_nature:'fen'};
// Oyun kategorisi → alan becerisi
const CAT_SK={ing:['tr'],harf:['tr'],mat:['mat'],duygu:['sos'],bilim:['fen']};
// Oyun dünyaları (cat 'dunya') ve özel oyunlar → alan becerisi; ? = kuraldan emin değilim, raporda onaya sunulur
const GAME_SK={garage:['fen','sos'],jobs:['sos'],band:['muz'],kitchen:['hs','sos'],theater:['tr','san'],farm:['fen'],ocean:['fen'],space:['fen'],
  routine:['hs','sos'],park:['hs'],party:['sos'],camp:['fen'],weather:['fen'],passport:['sos'],dino:['fen'],train:['sos','?'],science:['fen'],
  winter:['fen'],meadow:['fen'],toyshop:['mat','?'],beach:['fen'],carnival:['san','?'],library:['tr'],bakery:['hs','?'],sports:['hs'],crafts:['san'],
  feel:['sos'],habitat:['fen'],gate:['tr']};
// Çekirdek oyunların kullandığı kelimeler (oyun açıklamalarından); çoğu oyun kelimeyi havuzdan seçer: words_pool ile belirtilir
const NUMS=['one','two','three','four','five','six','seven','eight','nine','ten'];
const COLORS=['red','blue','yellow','green','orange','purple','pink','brown','black','white'];
const GAME_WORDS={count:NUMS,stars:NUMS,more:['more','fewer'],add:NUMS.slice(0,5),pattern:['circle','square','triangle','star'],shapes:['circle','square','triangle','star','heart'],
  odd:[],balloons:COLORS.slice(0,6),paint:COLORS.slice(0,6),gate:COLORS.slice(0,4),where:['on','under','in'],feel:['happy','sad','angry','scared','calm'],
  habitat:['sea','land','sky'],feed:['banana','apple','carrot'],letter:[],trace:[],spell:[],read:[],bubble:[],bpop:[],find:[],memory:[],speak:[]};
// Okul öncesi ünitelerinde "c:red" gibi renk kodları
const unc=w=>String(w).replace(/^c:/,'');
// Atölyeler ve özel ekranlar (oyun listesinde olmayan etkinlikler): [id, ekran, tr, en, beceriler, yaş, kelimeler | 'pool:<ad>']
const WORKSHOPS=[
  ['ws_atelier','atelier','Resim atölyesi','Art studio',['san'],B_ALL,COLORS.slice(0,6)],
  ['ws_photo','photo','Fotoğraftan boyama','Colour a photo',['san'],['5','6-7'],['photo']],
  ['ws_draw','draw','Serbest çiz','Free drawing',['san'],B_ALL,['draw']],
  ['ws_mix','mix','Renk karıştır','Mix colours',['san','fen'],B_ALL,'pool:mix'],
  ['ws_lines','lines','Çizgi çalışması','Line practice',['hs','san'],B_ALL,'pool:lines'],
  ['ws_num','num','Sayıyla boya','Colour by number',['mat','san'],['5','6-7'],NUMS.slice(0,6)],
  ['ws_pix','pix','Piksel boya','Pixel art',['san','mat'],['5','6-7'],COLORS.slice(0,6)],
  ['ws_dots','dots','Nokta birleştir','Connect the dots',['mat'],['5','6-7'],NUMS],
  ['ws_terra','terra','Teraryumum','My terrarium',['fen'],B_ALL,['plant','water','sun','flower']],
  ['ws_tailor','tailor','Masal Terzisi & Kuaför','Tale tailor & salon',['san','sos'],B_ALL,['dress','hat','hair','shoes']],
  ['ws_feel','feel','Duygular köşesi','Feelings corner',['sos'],B_ALL,['happy','sad','angry','scared','calm']],
  ['ws_calm','calm','Balon nefesi','Balloon breathing',['hs','sos'],B_ALL,['breathe','balloon']],
  ['ws_move','move','Umi diyor ki','Umi says',['hs','tr'],B_ALL,['jump','clap','run','stop','touch']],
  ['ws_night','night','Uyku vakti','Bedtime',['hs'],B_ALL,['moon','star','sleep','night']],
  ['ws_hunt','hunt','Ev avı','Home hunt',['tr','fen'],B_ALL,'pool:hunt'],
  ['ws_talk','talk','Birlikte konuşun','Talk together',['tr','sos'],B_ALL,'pool:talk'],
  ['ws_voice','voice','Sesli karne','Voice report',['tr'],['5','6-7'],'pool:core'],
  ['ws_duel','duel','Kelime düellosu','Word duel',['tr'],['5','6-7'],'pool:core'],
  ['ws_listen','listen','Dinle ve söyle','Listen and say',['tr','muz'],B_ALL,'pool:core'],
  ['ws_tell','tell','Anlat, çiz','Tell and draw',['tr','san'],['5','6-7'],'pool:core'],
  ['ws_guess','guess','Çiz, tahmin et','Draw and guess',['san','tr'],['5','6-7'],'pool:guess'],
  ['ws_mystory','mystory','Masalını yap','Make your tale',['tr','san'],['5','6-7'],['hero','castle','forest']],
  ['ws_dstory','dstory','Umi ve Nehir','Umi and the river',['tr','sos'],B_ALL,['river','boat','friend']],
  // meydan.js (Sprint 12)
  ['ws_wordchest',null,'Kelime Sandığı','Word chest',['tr'],B_ALL,'pool:core'],
  ['ws_trailgate',null,'İz kapıları','Trail gates',['tr','san'],['5','6-7'],'pool:core'],
  ['ws_shadow',null,'Gölge Tiyatrosu','Shadow theatre',['san','tr'],B_ALL,['shadow','light']],
  ['ws_storydice',null,'Hikâye Zarı','Story dice',['tr'],['5','6-7'],'pool:core']];
// Keşif köşeleri (kitler.js GRUP) → beceri
const GRUP_SK={art_colors:['san'],nature_science:['fen'],story_language:['tr'],care_routines:['sos']};
const ODA_EK={88:['mat'],94:['mat'],91:['muz'],97:['muz'],108:['muz'],101:['hs'],102:['fen'],84:['sos'],98:['sos']};

// ---- yardımcılar ----
const uniq=a=>[...new Set(a.filter(Boolean))];
const word=s=>String(s||'').toLowerCase().replace(/[^a-z\s'-]/g,' ').replace(/\s+/g,' ').trim();
// Uzun paket adından baş isim: "Cotton the Kitten" → kitten, "Do · Yellow Umbrella" → umbrella, "Little Kitten in the Tree" → kitten
function head(en){let s=String(en||'').split('·').pop();s=s.replace(/\b(in|on|of|with|for|at|to)\b.*$/i,'');const m=s.match(/\bthe\s+([A-Za-z]+)\s*$/i);const w=word(m?m[1]:s).split(' ').filter(Boolean);return w.length?w[w.length-1]:''}
const ageBands=a=>a<=4?B_ALL:a===5?['5','6-7']:['6-7'];

async function topla(){
  const {chromium}=require('playwright');const srv=require(path.join(ROOT,'tests/serve.cjs'));const open=require(path.join(ROOT,'tests/s5-ortak.cjs'));
  const U=await srv.start();const b=await chromium.launch();const errs=[];
  try{const p=await open({b,U,errs,age:6,noHide:true});
    await p.evaluate(()=>window.BDS_APP.show('games'));
    await p.waitForFunction(()=>window.BDS_PACK109&&window.BDS_PLAYABLE_TALES&&Object.values(GDEF).some(g=>g.cat==='dunya'),null,{timeout:30000});
    await p.waitForTimeout(800);
    return await p.evaluate(()=>{const en=x=>x&&(x.en||x.titleEn||x.nameEn||x.labelEn||x.enName||x.enLabel)||'',trn=x=>x&&(x.tr||x.titleTr||x.nameTr||x.labelTr||x.trName||x.trLabel)||'';const sahneMi=a=>/SCENE|BACKDROP|TALES|REACTION/.test(a);
      const picMap={};for(const x of PICS.concat(typeof STUDIO_PICS!=='undefined'?STUDIO_PICS:[],typeof TPICS!=='undefined'?TPICS:[]))picMap[x.id]={en:x.en,tr:x.tr};
      const ageG={};for(const a of [3,4,5,6,7])ageG[a]=(AGE[a]&&AGE[a].g||[]).slice();
      const wdWords={};try{for(const k of Object.keys(WD_DEF)){const K=window[WD_DEF[k][0]];const ws=[];if(K)for(const [a,v] of Object.entries(K))if(Array.isArray(v)&&!sahneMi(a))for(const x of v)if(x&&typeof x==='object'&&en(x))ws.push([en(x),trn(x)]);wdWords[k]=ws}}catch(e){}
      const packArr={};for(let n=73;n<=112;n++){const K=window['BDS_PACK'+n];if(!K)continue;packArr[n]={};for(const [a,v] of Object.entries(K))if(Array.isArray(v)&&!sahneMi(a))packArr[n][a]=v.filter(x=>x&&typeof x==='object').map(x=>[en(x),trn(x)])}
      return {
        pics:PICS.map(x=>({id:x.id,th:x.th,en:x.en,tr:x.tr,tier:x.tier||'',r:(String(x.svg||'').match(/class="r"/g)||[]).length})),
        spics:(typeof STUDIO_PICS!=='undefined'?STUDIO_PICS:[]).map(x=>({id:x.id,th:x.th,en:x.en,tr:x.tr,dif:x.dif,r:x.n,src:x.studio})),
        tpics:(typeof TPICS!=='undefined'?TPICS:[]).map(x=>({id:x.id,en:x.en,tr:x.tr,r:(String(x.svg||'').match(/class="r"/g)||[]).length})),
        themes:THEMES.map(t=>({id:t.id,g:t.g,tr:t.tr,en:t.en})),steps:STEP_PICS.slice(),picMap,
        tales:TALES.map(t=>({id:t.id,title:t.title,en:t.en,age:t.age,lesson:t.lesson||'',w:(t.scenes||[]).map(s=>s.w).filter(Boolean),p:(t.scenes||[]).map(s=>s.p)})),
        ptales:BDS_PLAYABLE_TALES.allTales().map(t=>({id:t.id,tr:t.titleTr,en:t.titleEn,cat:t.category,bed:!!t.isBedtime,value:t.valueId||'',w:t.preferredWordEn||'',
          words:JSON.stringify(t).match(/"(?:wordEn|targetWordEn|preferredWordEn|en)":"([A-Za-z ]{2,20})"/g)||[]})),
        stories:STORIES.map(s=>({id:s.id,title:s.title,tr:s.tr,p:(s.pages||[]).flatMap(pg=>pg.pics||[])})),
        songs:SONGS.map(s=>({id:s.id,title:s.title,tr:s.tr,p:(s.lines||[]).map(l=>l.pic).filter(Boolean)})),
        acts:ACT_SONGS.map(s=>({id:s.id,title:s.title,tr:s.tr,yoga:!!s.yoga,p:(s.lines||[]).map(l=>l.pic).filter(Boolean)})),
        units:UNITS.map(u=>({id:u.id,tr:u.tr,en:u.en,words:u.words})),pre:PRE_UNITS.map(u=>({id:u.id,tr:u.tr,en:u.en,words:u.words})),
        values:VALUES.map(v=>({id:v.id,tr:v.tr,en:v.en,ph:v.phrase&&v.phrase.en||''})),
        talk:TALK.map(t=>({en:t.en,tr:t.tr})),hunt:HUNT_THINGS.map(h=>({en:h.en,tr:h.tr})),lines:LINES.map(l=>({en:l.en,tr:l.tr})),mix:MIX_BASE.map(m=>({en:m.en,tr:m.tr})),
        missions:MISSIONS.map(m=>({en:m.en,tr:m.t})),
        gdef:Object.entries(GDEF).map(([k,v])=>({id:k,cat:v.cat||'ing',tr:v.tr,en:v.en,ic:v.ic})),ageG,pri:AgeFit.PRI,wdWords,packArr,
        screens:[...document.querySelectorAll('section[id]')].map(s=>s.id),
        num:{en:typeof NUMEN!=='undefined'?NUMEN:[],tr:typeof NUMTR!=='undefined'?NUMTR:[]}}});
  }finally{await b.close();srv.stop()}}

function kitlerOku(){const s=['kitler.js','kesif-oyun.js'].map(f=>fs.readFileSync(path.join(ROOT,f),'utf8')).join('\n');/* Sprint 29: MINI kesif-oyun.js'te */const oda=[],grup=[],mini=[];
  for(const m of s.matchAll(/\[(\d{2,3}),'([^']+)','([^']+)',\[((?:\['[A-Z0-9_]+','\w+',\[[^\]]*\],'[^']*'\],?)+)\]\]/g))oda.push({n:+m[1],em:m[2],tr:m[3],arr:[...m[4].matchAll(/\['([A-Z0-9_]+)'/g)].map(x=>x[1])});
  for(const m of s.matchAll(/\['(\w+)','[^']+','([^']+)','([^']+)',\[([\d,]+)\]\]/g))grup.push({id:m[1],tr:m[2],en:m[3],n:m[4].split(',').map(Number)});
  for(const m of s.matchAll(/(\d{2,3}):\{baslik:'([^']+)'/g))mini.push({n:+m[1],baslik:m[2]});return {oda,grup,mini}}

function kur(D){const K=kitlerOku();const sorun=[],belirsiz=[];const cat=[];
  const add=(o)=>{o.meb_skill=uniq(o.meb_skill.map(k=>SK[k]||k).filter(k=>k!=='?'));cat.push(o)};
  const sk=a=>a.map(k=>k);const picEn=id=>D.picMap[id]&&D.picMap[id].en;
  // 1) Boyama sayfaları
  const thSeen=new Set(D.themes.map(t=>t.id));
  for(const x of D.pics){const s2=TH_SK[x.th];if(!s2&&x.th!=='magic')belirsiz.push(`boyama ${x.id}: tema "${x.th}" için alan kuralı yok → yalnız sanat`);
    add({id:'pic_'+x.id,type:'coloring',title_tr:x.tr,title_en:x.en,source:'data.js PICS',theme:x.th,premium:x.tier==='premium',regions:x.r,
      meb_skill:['san',s2].filter(Boolean),age_band:x.r<=6?B_ALL:x.r<=12?['5','6-7']:['6-7'],words_en:[word(x.en)]})}
  for(const x of D.spics)add({id:'spic_'+x.id,type:'coloring',title_tr:x.tr,title_en:x.en,source:'studio-boyama.js (Studio '+x.src+', '+x.dif+')',theme:x.th,regions:x.r,meb_skill:['san','tr'],age_band:x.dif==='easy'?['3-4']:x.dif==='medium'?['5']:['6-7'],words_en:[word(x.en)]});
  for(const x of D.tpics)add({id:'tpic_'+x.id,type:'coloring',title_tr:x.tr,title_en:x.en,source:'data.js TPICS (masal boyamaları)',regions:x.r,meb_skill:['san','tr'],age_band:x.r<=6?B_ALL:x.r<=12?['5','6-7']:['6-7'],words_en:[word(x.en)]});
  for(const id of uniq(D.steps))add({id:'step_'+id,type:'step_drawing',title_tr:(D.picMap[id]||{}).tr||id,title_en:picEn(id)||id,source:'data.js STEP_PICS (Adım Adım Çiz)',meb_skill:['san','hs'],age_band:['5','6-7'],words_en:[word(picEn(id)||id)]});
  // 2) Masallar
  for(const t of D.tales)add({id:'tale_'+t.id,type:'tale',title_tr:t.title,title_en:t.en,source:'data.js TALES',lesson_tr:t.lesson,meb_skill:['tr','sos'],age_band:ageBands(t.age),words_en:uniq(t.w.map(word).concat(t.p.map(picEn).map(word)))});
  const picWords=new Set(Object.values(D.picMap).map(v=>word(v.en)));
  for(const t of D.ptales){const ws=uniq([t.w].concat(t.words.map(x=>x.replace(/^"[^"]+":"|"$/g,'')),word(t.en).split(' ').filter(w=>picWords.has(w))).map(word).filter(w=>w&&w.split(' ').length<=2));
    add({id:'ptale_'+t.id,type:'tale',title_tr:t.tr,title_en:t.en,source:'paket-masal.js (oynanabilir masal)',category:t.cat,bedtime:t.bed,meb_skill:['tr','sos'].concat(t.bed?['hs']:[]),age_band:B_ALL,words_en:ws.slice(0,12)})}
  for(const s of D.stories)add({id:'story_'+s.id,type:'picture_book',title_tr:s.tr,title_en:s.title,source:'data.js STORIES',meb_skill:['tr'],age_band:B_ALL,words_en:uniq(s.p.map(picEn).map(word))});
  // 3) Şarkılar
  for(const s of D.songs)add({id:'song_'+s.id,type:'song',title_tr:s.tr,title_en:s.title,source:'data.js SONGS',meb_skill:['muz','tr'],age_band:B_ALL,words_en:uniq(s.p.map(picEn).map(word))});
  for(const s of D.acts)add({id:'act_'+s.id,type:'song',title_tr:s.tr,title_en:s.title,source:'data4.js ACT_SONGS (hareketli şarkı)',meb_skill:['muz','hs'],age_band:B_ALL,words_en:uniq(s.p.map(picEn).map(word))});
  // 4) Kelime yolu üniteleri
  for(const u of D.pre)add({id:'unit_'+u.id,type:'word_unit',title_tr:u.tr,title_en:u.en,source:'data4.js PRE_UNITS (okul öncesi yolu)',meb_skill:['tr'],age_band:['3-4','5'],words_en:uniq(u.words.map(unc).map(word))});
  for(const u of D.units)add({id:'unit_'+u.id,type:'word_unit',title_tr:u.tr,title_en:u.en,source:'data4.js UNITS (Okul yolum)',meb_skill:['tr'],age_band:['6-7'],words_en:uniq(u.words.map(unc).map(word))});
  // 5) Değerler
  for(const v of D.values)add({id:'value_'+v.id,type:'value',title_tr:v.tr,title_en:v.en,source:'data2.js VALUES',meb_skill:['sos'],age_band:B_ALL,words_en:[word(v.en)]});
  // 6) Oyunlar (GDEF; yaş: uygulamanın AGE ayarındaki oyun listeleri)
  const bandOf=g=>{const b=[];if([3,4].some(a=>D.ageG[a].includes(g)))b.push('3-4');if(D.ageG[5].includes(g))b.push('5');if([6,7].some(a=>D.ageG[a].includes(g)))b.push('6-7');return b};
  for(const g of D.gdef){let s=GAME_SK[g.id]||CAT_SK[g.cat];if(!s){s=['tr'];belirsiz.push(`oyun ${g.id} (${g.tr}): kategori "${g.cat}" için kural yok → türkçe`)}
    if(s.includes('?'))belirsiz.push(`oyun ${g.id} (${g.tr}): alan becerisi tahmini (${s.filter(x=>x!=='?').map(k=>SK[k]).join(', ')}) — onay gerekli`);
    let w=GAME_WORDS[g.id];let pool=null;if(g.cat==='dunya'||['garage','jobs'].includes(g.id)){w=uniq((D.wdWords[g.id]||[]).map(([e])=>head(e))).slice(0,12)}
    if(!w||!w.length){pool='core';w=uniq([word(picEn(g.ic))])}
    let ab=bandOf(g.id);if(!ab.length){ab=D.pri.mini.includes(g.id)?['3-4']:['5','6-7'];belirsiz.push(`oyun ${g.id} (${g.tr}): hiçbir yaşın oyun listesinde yok (yalnız başka yoldan açılıyor) → yaş ${ab.join(', ')}`)}
    add({id:'game_'+g.id,type:g.cat==='dunya'?'game_world':'game',title_tr:g.tr,title_en:g.en,source:g.cat==='dunya'?'dunyalar.js (oyun dünyası)':'app.js GDEF',game_cat:g.cat,meb_skill:s.slice(),age_band:ab,words_en:w.map(word).filter(Boolean),...(pool?{words_pool:pool}:{})})}
  // 7) Atölyeler ve özel ekranlar
  const POOL={mix:D.mix.map(x=>x.en),lines:D.lines.map(x=>x.en),hunt:D.hunt.map(x=>x.en.replace(/^an? /,'')),talk:['what','this','please','thank'],guess:['cat','house','sun','tree','fish']};
  for(const [id,scr,tr,en,s,ab,w] of WORKSHOPS){if(scr&&!D.screens.includes(scr))sorun.push(`atölye ${id}: #${scr} ekranı uygulamada yok`);
    const isPool=typeof w==='string';const pn=isPool?w.slice(5):null;const ws=isPool?(POOL[pn]||[]):w;
    add({id,type:'workshop',title_tr:tr,title_en:en,source:scr?`#${scr} ekranı`:'meydan.js',meb_skill:s.slice(),age_band:ab.slice(),words_en:uniq(ws.map(word)),...(isPool&&!POOL[pn]?{words_pool:pn}:{})})}
  // 8) Keşif odaları ve mini oyunlar (kitler.js)
  const odaGrup=n=>(K.grup.find(g=>g.n.includes(n))||{}).id;
  for(const o of K.oda){const g=odaGrup(o.n);if(!g)sorun.push(`oda ${o.n} (${o.tr}): hiçbir köşede değil`);const A=D.packArr[o.n]||{};
    const ws=uniq(o.arr.flatMap(a=>(A[a]||[]).map(([e])=>head(e)))).slice(0,12);if(!ws.length)sorun.push(`oda ${o.n}: kelime bulunamadı`);
    add({id:'room_'+o.n,type:'discovery_room',title_tr:o.tr,title_en:'',source:`kitler.js ODA · studio-drops/${o.n}`,corner:g||'',meb_skill:(GRUP_SK[g]||['san']).concat(ODA_EK[o.n]||[]),age_band:B_ALL,words_en:ws})}
  for(const m of K.mini){const r=cat.find(x=>x.id==='room_'+m.n);add({id:'mini_'+m.n,type:'mini_game',title_tr:m.baslik.replace(/^Oyna:\s*/,''),title_en:'',source:'kitler.js MINI',room:'room_'+m.n,meb_skill:r?r.meb_skill.slice():['san'],age_band:B_ALL,words_en:r?r.words_en.slice(0,8):[]})}
  // elle düzeltmeler
  const ovf=path.join(OUT,'catalog-overrides.json');const ov=fs.existsSync(ovf)?JSON.parse(fs.readFileSync(ovf,'utf8')):{};
  for(const [id,o] of Object.entries(ov)){if(id.startsWith('_'))continue;const x=cat.find(c=>c.id===id);if(!x){sorun.push(`düzeltme dosyasında olmayan etkinlik: ${id}`);continue}
    for(const k of ['meb_skill','age_band','words_en'])if(o[k])x[k]=o[k];x.override=true}
  // kurallar
  const ids=new Set();for(const x of cat){if(ids.has(x.id))sorun.push('çift kimlik: '+x.id);ids.add(x.id);
    if(!x.meb_skill.length)sorun.push(`${x.id}: meb_skill yok`);for(const s of x.meb_skill)if(!ALL_SK.includes(s))sorun.push(`${x.id}: bilinmeyen alan "${s}"`);
    if(!x.age_band.length)sorun.push(`${x.id}: age_band yok`);for(const a of x.age_band)if(!BANDS.includes(a))sorun.push(`${x.id}: bilinmeyen yaş "${a}"`);
    if(!x.words_en.length&&!x.words_pool)sorun.push(`${x.id}: words_en boş`)}
  for(const g of D.gdef)if(!ids.has('game_'+g.id))sorun.push('katalogda olmayan oyun: '+g.id);
  return {cat,sorun,belirsiz,K}}

// ---- kelime listesi ----
function kelimeler(D,cat){const tr={};for(const v of Object.values(D.picMap))if(v.en&&v.tr&&!tr[word(v.en)])tr[word(v.en)]=v.tr;
  for(const l of [D.mix,D.lines,D.hunt])for(const x of l)if(x.en&&x.tr)tr[word(x.en).replace(/^an? /,'')]=tr[word(x.en).replace(/^an? /,'')]||x.tr;
  const NTR=['bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz','on'];NUMS.forEach((n,i)=>{tr[n]=tr[n]||NTR[i]});
  const CTR={red:'kırmızı',blue:'mavi',yellow:'sarı',green:'yeşil',orange:'turuncu',purple:'mor',pink:'pembe',brown:'kahverengi',black:'siyah',white:'beyaz',gray:'gri',grey:'gri'};for(const [e,t] of Object.entries(CTR))tr[e]=tr[e]||t;
  for(const g of D.packArr?Object.values(D.packArr):[])for(const a of Object.values(g))for(const [e,t] of a){const h=head(e);if(h&&!tr[h]&&word(e)===h)tr[h]=String(t||'').toLocaleLowerCase('tr')}
  const W={};const bi=b=>BANDS.indexOf(b);
  const hayali=x=>x.type==='coloring'&&(x.theme==='magic'||/^pk_/.test(x.theme||''));
  for(const x of cat)for(const w of x.words_en){if(!w||w.split(' ').length>2||w.length<2)continue;if(w.includes(' ')&&hayali(x))continue;const o=W[w]||(W[w]={en:w,acts:[],min:9,core:0});o.acts.push(x.id);o.min=Math.min(o.min,...x.age_band.map(bi));
    if(x.type==='word_unit'&&x.age_band.includes('3-4'))o.core=Math.max(o.core,3);if(x.type==='word_unit')o.core=Math.max(o.core,2);if(x.type==='coloring'&&!x.premium)o.core=Math.max(o.core,1)}
  for(const w of COLORS.concat(NUMS))if(W[w])W[w].core=Math.max(W[w].core,3);
  const L=Object.values(W).map(o=>({...o,freq:o.acts.length,tr:tr[o.en]||''}));
  const score=o=>o.core*100+Math.min(o.freq,40)*2-(o.tr?0:30)-o.en.length*0.1;
  const take=(pool,n)=>pool.sort((a,b)=>score(b)-score(a)||a.en.localeCompare(b.en)).slice(0,n);
  const chosen=new Set();const out={'3-4':[],'5':[],'6-7':[]};const TGT={'3-4':[80,100,90],'5':[150,200,175],'6-7':[250,300,280]};
  for(const b of BANDS){const need=TGT[b][2]-chosen.size;const pool=L.filter(o=>!chosen.has(o.en)&&o.min<=bi(b)&&o.tr&&!(o.en.includes(' ')&&o.freq<2));for(const o of take(pool,need)){chosen.add(o.en);out[b].push(o)}}
  const PAT=[];const pb=s=>{const n=word(s).split(' ').length;return n<=3?'3-4':n<=5?'5':'6-7'};
  for(const t of D.talk)PAT.push({en:t.en,tr:t.tr,band:pb(t.en),source:'TALK'});
  for(const v of D.values)if(v.ph)PAT.push({en:v.ph,tr:'',band:pb(v.ph),source:'VALUES'});
  for(const m of D.missions)if(m.en)PAT.push({en:m.en,tr:m.tr,band:pb(m.en),source:'MISSIONS'});
  const seen=new Set();const pats=PAT.filter(p=>{const k=p.en.toLowerCase();if(seen.has(k))return false;seen.add(k);return true});
  const words=BANDS.flatMap(b=>out[b].map(o=>({en:o.en,tr:o.tr,band:b,freq:o.freq,activities:o.acts.slice(0,6)})));
  const eksikTr=L.filter(o=>!o.tr).map(o=>o.en);
  return {words,pats,count:Object.fromEntries(BANDS.map(b=>[b,out[b].length])),cum:{'3-4':out['3-4'].length,'5':out['3-4'].length+out['5'].length,'6-7':words.length},TGT,eksikTr,aday:L.length}}

const csvq=s=>/[",\n;]/.test(String(s))?'"'+String(s).replace(/"/g,'""')+'"':String(s);
function yaz(D,R,KW){const cat=R.cat;const by=t=>cat.filter(x=>x.type===t).length;
  const catalog={version:1,note:'tools/katalog-cikar.mjs ile üretilir; elle düzeltme content/catalog-overrides.json',bands:BANDS,meb_skills:ALL_SK,
    counts:Object.fromEntries(['coloring','step_drawing','tale','picture_book','song','word_unit','value','game','game_world','workshop','discovery_room','mini_game'].map(t=>[t,by(t)])),
    total:cat.length,activities:cat};
  const words={version:1,note:'Taslak: ebeveyn onayına hazır (content/words.csv). Yaş bandı = kelimenin ilk önerildiği yaş; listeler birikimlidir (5 yaş = 3–4 + 5).',
    targets:{'3-4':'80–100','5':'150–200 (birikimli)','6-7':'250–300 (birikimli)'},count_by_band:KW.count,cumulative:KW.cum,words:KW.words,patterns:KW.pats};
  const csv='\uFEFF'+['en;tr;yas_bandi;etkinlik_sayisi;ornek_etkinlikler;onay'].concat(KW.words.map(w=>[w.en,w.tr,w.band,w.freq,w.activities.join(' '),''].map(csvq).join(';')))
    .concat(['','kalip_en;kalip_tr;yas_bandi;kaynak;;onay']).concat(KW.pats.map(p=>[p.en,p.tr,p.band,p.source,'',''].map(csvq).join(';'))).join('\n')+'\n';
  const skC={};for(const x of cat)for(const s of x.meb_skill)skC[s]=(skC[s]||0)+1;const bC={};for(const x of cat)for(const a of x.age_band)bC[a]=(bC[a]||0)+1;
  const gamesAll=cat.filter(x=>x.type==='game'||x.type==='game_world').length;
  const ageG=Object.fromEntries(Object.entries(D.ageG).map(([a,l])=>[a,l.length]));
  const rapor=`# Sprint 0 · Katalog raporu

Üreten: \`node tools/katalog-cikar.mjs\` · Denetim: \`node tools/katalog-cikar.mjs --denetle\` (testte \`tests/katalog.cjs\`)

## Etkinlik sayıları (toplam ${cat.length})

| Tür | Sayı |
|---|---|
${Object.entries(catalog.counts).map(([k,v])=>`| ${k} | ${v} |`).join('\n')}

## Oyun sayısı nereden geliyor?

- Uygulamada tanımlı oyun: **${gamesAll}** (${by('game')} çekirdek oyun + ${by('game_world')} oyun dünyası). Ayrıca Keşif Odaları'nda ${by('mini_game')} mini oyun ve ${by('workshop')} atölye/özel etkinlik var.
- Oyunlar ekranında gösterilen sayı yaşa göre değişiyor (uygulamanın yaş ayarı): ${Object.entries(ageG).map(([a,n])=>`${a} yaş: ${n}`).join(' · ')}.
  "45 oyun" 5 yaşın listesi. "21 oyun" sayısının hangi ekranda ve neyi saydığını henüz bulmadım; Sprint 1'deki sayı birliği işinde ekran ekran bakılacak. Tek sayı kaynağı bu katalog olabilir.

## Alan becerisine göre (bir etkinlik birden çok alanda olabilir)

${Object.entries(skC).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`- ${k}: ${v}`).join('\n')}

## Yaş bandına göre

${BANDS.map(b=>`- ${b}: ${bC[b]||0} etkinlik`).join('\n')}

## Kelime listesi (taslak)

- Aday kelime: ${KW.aday} (katalogdaki tek ya da iki kelimelik İngilizce sözcükler).
- Seçilen: 3–4 yaş ${KW.count['3-4']} · 5 yaş +${KW.count['5']} (birikimli ${KW.cum['5']}) · 6–7 yaş +${KW.count['6-7']} (birikimli ${KW.cum['6-7']}).
  Hedef: 80–100 · 150–200 · 250–300.
- Seçim kuralı: okul öncesi ünite kelimeleri, renkler ve 1–10 sayıları önce; sonra kaç etkinlikte geçtiği; Türkçesi bilinmeyen kelime ve tek bir sayfaya özgü iki kelimelik ad ("long neck") seçilmez.
- Kalıplar: ${KW.pats.length} (Birlikte konuşun cümleleri, değer cümleleri, ev görevleri).
- Türkçesi bulunamayan aday kelime: ${KW.eksikTr.length} (listeye alınmadı; ilk 40: ${KW.eksikTr.slice(0,40).join(', ')}).

## Onayınızı bekleyen kararlar

1. **İngilizce kelime öğrenimi MEB alanlarından hangisine yazılsın?** MEB okul öncesi programında yabancı dil alanı yok; şimdilik dil gelişimi olarak "türkçe" alanına yazıldı.
2. **Emin olamadığım etiketler** (kural tahmini, onaylanana kadar böyle kalır):
${R.belirsiz.map(x=>'   - '+x).join('\n')||'   - yok'}
3. Oda ve oyun dünyası kelimeleri paketlerin uzun adlarından otomatik çıkarıldı ("Cotton the Kitten" → kitten). Yanlış çıkanlar \`catalog-overrides.json\` ile düzeltilebilir.

## Kural sorunları

${R.sorun.map(x=>'- '+x).join('\n')||'- yok (etiketsiz etkinlik yok)'}
`;
  return {catalog,words,csv,rapor}}

const D=await topla();const R=kur(D);const KW=kelimeler(D,R.cat);const F=yaz(D,R,KW);
const files={'catalog.json':JSON.stringify(F.catalog,null,1)+'\n','words.json':JSON.stringify(F.words,null,1)+'\n','words.csv':F.csv,'katalog-rapor.md':F.rapor};
const hatalar=R.sorun.slice();for(const b of BANDS){const [lo,hi]=KW.TGT[b];const c=KW.cum[b];if(c<lo||c>hi)hatalar.push(`kelime sayısı ${b}: ${c} (hedef ${lo}–${hi})`)}
if(DENETLE){for(const [f,t] of Object.entries(files)){const p=path.join(OUT,f);if(!fs.existsSync(p)||fs.readFileSync(p,'utf8')!==t)hatalar.push(`content/${f} güncel değil: node tools/katalog-cikar.mjs`)}
  if(hatalar.length){console.error('KATALOG:\n- '+hatalar.join('\n- '));process.exit(1)}console.log(`katalog: güncel (${R.cat.length} etkinlik, ${KW.words.length} kelime, ${KW.pats.length} kalıp)`);process.exit(0)}
fs.mkdirSync(OUT,{recursive:true});for(const [f,t] of Object.entries(files))fs.writeFileSync(path.join(OUT,f),t);
console.log(`content/: ${R.cat.length} etkinlik · kelime 3–4:${KW.cum['3-4']} 5:${KW.cum['5']} 6–7:${KW.cum['6-7']} · kalıp ${KW.pats.length} · belirsiz ${R.belirsiz.length} · sorun ${hatalar.length}`);
if(hatalar.length){console.error('- '+hatalar.join('\n- '));process.exit(1)}process.exit(0);
