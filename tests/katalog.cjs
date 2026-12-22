// Sprint 0 · Kazanım ve kelime haritası: content/catalog.json, words.json, words.csv uygulamayla güncel mi, kurallar tutuyor mu?
// Araç uygulamayı tarayıcıda açıp listeleri yeniden çıkarır ve dosyalarla karşılaştırır (tools/katalog-cikar.mjs --denetle).
const {execFileSync}=require('child_process');const fs=require('fs');const path=require('path');const R=path.join(__dirname,'..');
const errs=[];const fail=m=>errs.push(m);
try{execFileSync(process.execPath,[path.join(R,'tools/katalog-cikar.mjs'),'--denetle'],{cwd:R,stdio:'pipe',timeout:240000})}
catch(e){fail(String(e.stderr||e.stdout||e.message).trim().slice(0,1500))}
const C=JSON.parse(fs.readFileSync(path.join(R,'content/catalog.json'),'utf8'));const W=JSON.parse(fs.readFileSync(path.join(R,'content/words.json'),'utf8'));
const SK=['türkçe','matematik','fen','sosyal','hareket ve sağlık','sanat','müzik'],B=['3-4','5','6-7'];
for(const x of C.activities){if(!x.meb_skill||!x.meb_skill.length||x.meb_skill.some(s=>!SK.includes(s)))fail(x.id+': meb_skill');
  if(!x.age_band||!x.age_band.length||x.age_band.some(a=>!B.includes(a)))fail(x.id+': age_band');if(!(x.words_en&&x.words_en.length)&&!x.words_pool)fail(x.id+': words_en')}
for(const t of ['coloring','tale','song','game','game_world','workshop','discovery_room','mini_game'])if(!C.activities.some(x=>x.type===t))fail('katalogda tür yok: '+t);
const cum=W.cumulative;if(!(cum['3-4']>=80&&cum['3-4']<=100))fail('3–4 yaş kelime: '+cum['3-4']);if(!(cum['5']>=150&&cum['5']<=200))fail('5 yaş kelime: '+cum['5']);if(!(cum['6-7']>=250&&cum['6-7']<=300))fail('6–7 yaş kelime: '+cum['6-7']);
for(const w of W.words)if(!w.tr)fail('Türkçesiz kelime: '+w.en);
const csv=fs.readFileSync(path.join(R,'content/words.csv'),'utf8');if(csv.split('\n').filter(l=>/;(3-4|5|6-7);\d+;/.test(l)).length!==W.words.length)fail('words.csv satır sayısı words.json ile tutmuyor');
if(errs.length){console.error('katalog: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}
console.log(`katalog: tamam (${C.activities.length} etkinlik, kelime ${cum['3-4']}/${cum['5']}/${cum['6-7']}, ${W.patterns.length} kalıp)`);
