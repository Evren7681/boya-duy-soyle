// Seslendirilecek cümlelerin listesini çıkarır → audio/ses-listesi.json
//
//   node tools/ses-listesi.mjs                        içerik dosyalarından ve app.js'ten
//   node tools/ses-listesi.mjs eksik-sesler.json …    + uygulamadan indirilen "eksik cümleler" listeleri
//   node tools/ses-listesi.mjs --gez                  + uygulamayı tarayıcıda gezip söylenenleri toplar
//
// Liste biçimi: ["en|cat", "tr|Bu bir hayvan.", …]  (anahtar = dil|metin, uygulamadaki vKey ile aynı)
// Ebeveyn panelindeki "Eksik cümleleri indir" düğmesi aynı biçimde dosya verir; gerçek kullanımda telefonun
// sesiyle okunan her cümle orada birikir. Onları bu araca verip yeniden ses üretmek listeyi tamamlar.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'audio', 'ses-listesi.json');
const MAN = path.join(ROOT, 'audio', 'manifest.json');
const args = process.argv.slice(2);
const norm = t => String(t).trim().replace(/\s+/g, ' ');
const keys = new Set();
// ses listesi (manifest) için: her cümlenin karakteri ve İngilizce–Türkçe eşleri
let SRC = 'narrator';
const who = new Map(), pairs = [];
const ok = t => t && t.length <= 600 && !/[{}<>#]|^M\d/.test(t) && /\p{L}/u.test(t);
const add = (lang, t) => { t = norm(t); if (!ok(t)) return; const k = lang + '|' + t; keys.add(k); if (!who.has(k)) who.set(k, SRC); };
const pair = (en, tr) => { en = en && norm(en); tr = tr && norm(tr); if (ok(en) && ok(tr)) pairs.push([en, tr, SRC]); };
const sentences = t => norm(t).split(/(?<=[!.?])\s+/);
const TR_CHARS = /[çğıöşüÇĞİÖŞÜâ]/;
const TR_WORDS = /\b(bir|ve|bu|ne|için|ile|gibi|değil|mi|mı|da|de|ben|sen|biz|hadi|evet|hayır|aferin|var|yok|ona|onu|neden|hemen|tekrar|su|abla|olsun|fark|derim)\b|\w(yor\w*|rim|rım|riz|rız|meli\w*|mle|yla|yle|nda|nde|sini|ları|leri)\b/i;
const guess = t => (TR_CHARS.test(t) || TR_WORDS.test(t)) ? 'tr' : 'en';

// 1) İçerik dosyaları: uygulamadaki gibi hepsini aynı bağlamda çalıştır, sonra yapıları gez
const ctx = { window: {}, document: {}, navigator: {}, console };
vm.createContext(ctx);
const names = 'PICS TALES BOBO ACT_SONGS MOVES UNITS SONGS STORIES TALK MISSIONS VALUES PAL NUMEN NUMTR LINES HUNT_THINGS SENT_TR THEMES AGEP TIPS MASCOTS'.split(' ');
vm.runInContext(['data.js', 'data2.js', 'data3.js', 'data4.js'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n;\n') +
  `\n;this.__o={${names.map(n => `${n}:typeof ${n}!=='undefined'?${n}:null`).join(',')}};`, ctx);
const SKIP = new Set(['svg', 'd', 'id', 'c', 'color', 'fill', 'icon', 'pic', 'pics', 'p', 'cover', 'th', 'main', 'src', 'pr', 'g', 'side', 'vals', 'mascot', 'months', 'world', 'subs', 'pal', 'at', 'fam', 'word', 'changes', 'when', 'next', 'cat', 'ser', 'mv', 'unit', 'words', 'chat']);
const EN = new Set(['en', 'w', 'sound', 'phrase_en']);
const TR = new Set(['tr', 'n', 'y', 'a', 'moral', 'lesson', 'desc', 'label', 'hello', 'focus']);
(function walk(v, key) {
  if (v == null) return;
  if (typeof v === 'object' && !Array.isArray(v) && typeof v.en === 'string' && typeof v.tr === 'string') pair(v.en, v.tr);
  if (typeof v === 'string') {
    if (SKIP.has(key)) return;
    const lang = EN.has(key) ? 'en' : TR.has(key) ? 'tr' : guess(v);
    add(lang, v);
    // uzun anlatımlar cümle cümle de kaydedilir: uygulama tam kaydı bulamazsa cümleleri birleştirir
    const s = sentences(v); if (s.length > 1) s.forEach(x => add(lang, x));
    return;
  }
  if (Array.isArray(v)) return v.forEach(x => walk(x, key));
  if (typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, k);
})(ctx.__o, '');
// Bobo masalları Bobo'nun, maskot sözleri maskotun ağzından
for (const [n, ch] of [['BOBO', 'bobo'], ['MASCOTS', 'mascot']]) { SRC = ch; (function re(v) { if (v == null) return; if (typeof v === 'string') { for (const l of ['en', 'tr']) { const k = l + '|' + norm(v); if (keys.has(k)) who.set(k, ch); } return; } if (Array.isArray(v)) return v.forEach(re); if (typeof v === 'object') Object.values(v).forEach(re); })(ctx.__o[n]); }
SRC = 'narrator';
// renk + resim: "red cat" gibi birleşik ifadeler uygulamada çok geçer
for (const n of ctx.__o.NUMEN || []) add('en', n);

// 2) app.js'teki sabit cümleler: say('…'), sayTr('…'), praise('…','…') gibi çağrılar
// Sprint 11: dünyalar ayrı dosyada. Sprint 9: Sprint 4–9 ekran modüllerinin sabit cümleleri de (guide('…','…')); şablonlu cümleler --gez ile toplanır
const MODS = ['app.js', 'masal-ekran.js', 'ebeveyn-panel.js', 'oyun-turu.js', 'dunyalar.js', 'meydan.js', 'tema.js', 'kahraman.js', 'kesif-ekran.js', 'kukla.js', 'atolye7.js', 'atolye8.js', 'kasaba-raf.js'];
const app = MODS.filter(f => fs.existsSync(path.join(ROOT, f))).map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
SRC = 'guide';
const STR = `'((?:[^'\\\\]|\\\\.)+)'|"((?:[^"\\\\]|\\\\.)+)"`;
for (const m of app.matchAll(new RegExp(`\\b(say|sayTr|\\w*[Ss]ay\\w*|praise\\w*|cheer\\w*|guide|jrBubble)\\(\\s*(?:${STR})(?:\\s*,\\s*(?:${STR}))?`, 'g'))) {
  const a1 = (m[2] ?? m[3]), a2 = (m[4] ?? m[5]);
  for (const [i, t] of [a1, a2].entries()) { if (!t) continue;
    const un = t.replace(/\\(.)/g, '$1');
    const lang = m[1] === 'say' ? 'en' : m[1] === 'sayTr' ? 'tr' : m[1] === 'guide' ? (i ? 'tr' : 'en') : m[1] === 'jrBubble' ? (i ? 'en' : 'tr') : guess(t);
    add(lang, un); sentences(un).forEach(x => add(lang, x)); }
  const u = t => t && t.replace(/\\(.)/g, '$1');
  if (m[1] === 'guide') pair(u(a1), u(a2)); else if (m[1] === 'jrBubble') pair(u(a2), u(a1));
}
SRC = 'narrator';

// 2b) app.js'teki yapılar: çizerek masallar, Adım Adım Çiz, Serüven Haritası, Aileyle Oyna, Sanat Duvarı.
// Sabitler kaynak koddan aynen alınır ve uygulamanın konuşurken kurduğu cümleler burada da aynı kalıpla kurulur.
export function grab(src, name) {
  const at = src.indexOf(`const ${name}=`); if (at < 0) throw new Error(name + ' app.js içinde yok');
  let i = src.indexOf('=', at) + 1, depth = 0, q = null;
  for (; i < src.length; i++) {
    const c = src[i];
    if (q) { if (c === '\\') { i++; continue } if (c === q) q = null; continue }
    if (c === "'" || c === '"' || c === '`') { q = c; continue }
    if ('[{('.includes(c)) depth++;
    else if (']})'.includes(c)) { depth--; if (depth === 0) return src.slice(src.indexOf('=', at) + 1, i + 1) }
  }
  throw new Error(name + ' kapanmadı');
}
const appCtx = { WM_ST: '' }; vm.createContext(appCtx);
const A = {}; for (const n of ['DS_STOPS', 'DS_TALES', 'MZ', 'WM', 'FAMG', 'ART_COLS', 'GS_WORDS', 'JR_TALE', 'DQ_SAY'])
  A[n] = vm.runInContext(`(()=>{const DS_STOPS=${n === 'DS_TALES' ? grab(app, 'DS_STOPS') : '[]'};return ${grab(app, n)}})()`, appCtx);
const both = (en, tr) => { pair(en, tr); for (const [l, t] of [['en', en], ['tr', tr]]) if (t) { add(l, t); sentences(t).forEach(x => add(l, x)); } };
const pic = id => (ctx.__o.PICS || []).find(p => p.id === id);
const artWord = p => p && both(`${p.en}! What a lovely ${p.en}!`, `${p.tr}! Ne güzel çizmişsin!`);
for (const T of Object.values(A.DS_TALES)) {
  both(T.en, T.tr); both(T.end[1], T.end[0]); both('The end! ' + T.end[1], 'Masal bitti! ' + T.end[0]);
  for (const st of T.stops) {
    both(st.say[1], st.say[0]);
    for (const c of st.ch) { const [tr, en] = st.done(c); both(en, tr); both(`Draw a ${c.w}!`, `Hadi bir ${c.tr} çiz! İstediğin gibi olabilir.`); add('en', c.w); artWord(pic(c.w)); }
  }
}
for (const o of A.MZ) {
  both(o.en, o.tr); add('en', o.say); artWord(pic(o.id));
  for (const s of o.steps) both(s[1] + '!', s[0] + '!');
}
SRC = 'guide';
for (const w of A.WM) { both(w.en, w.tr); }
for (const g of A.FAMG) { both(g.en, g.t); }
SRC = 'narrator';
for (const C of A.ART_COLS) both(`${C[0][0].toUpperCase() + C[0].slice(1)}! What a lovely picture!`, `Ne güzel ${C[1]} kullanmışsın!`);
for (const id of A.GS_WORDS) { const w = pic(id); if (w) { add('en', `Yes! It's a ${w.en}!`); add('en', `It's a ${w.en}!`); add('en', `Shh! A ${w.en}.`); } }
for (const u of ctx.__o.UNITS || []) if (u.en) add('en', `Welcome to ${u.en}!`);
both('What a lovely picture!', 'Ne güzel bir resim!');
for (const [en, tr] of Object.values(A.DQ_SAY)) both(en, tr);
for (const v of Object.values(A.JR_TALE)) for (const t of [].concat(v)) if (typeof t === 'string') { add(guess(t), t); sentences(t).forEach(x => add(guess(t), x)); }
SRC = 'mascot';
for (const m of ctx.__o.MASCOTS || []) add('tr', `Merhaba! Ben ${m.name}.`);
for (const g of ['Umi', 'Babi']) { add('tr', `Merhaba! Ben ${g}.`); add('tr', `Merhaba! Ben ${g}, senin rehberin.`); add('tr', `Merhaba! Ben ${g}. Haydi oynayalım!`); add('en', `Hello! I am ${g}.`); add('en', `Hello! I am ${g}. Let us play!`); }
SRC = 'bobo';
// Bobo Baksın!: bobo-bak.js'in söyleyebileceği bütün yorumlar
{ const c = { window: {}, document: {}, console }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(ROOT, 'bobo-bak.js'), 'utf8'), c);
  for (const l of c.window.BoboBak.allLines()) both(l.en, l.tr); }
// Yaşayan Bobo: gıdıklama tepkileri, dolap, ruh hali
{ const c = { window: {}, document: {}, console }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(ROOT, 'bobo-life.js'), 'utf8'), c);
  for (const l of c.window.BoboLife.allLines()) both(l.en, l.tr); }
// Oyun Adası parçaları: nazik.js tur sonunda adı söylenir
{ const c = { window: {}, document: {}, console }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(ROOT, 'nazik.js'), 'utf8'), c);
  for (const p of c.window.Gentle.PIECES) add('en', p.en); }
// günün saati karşılamaları: zaman.js
{ const c = { window: {}, console }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(ROOT, 'zaman.js'), 'utf8'), c);
  for (const k of ['morning', 'evening']) { const g = c.window.TimeOfDay.PARTS[k]; both(g.en, g.tr); } }
// Sihirli Damgalar: basınca İngilizce adı söylenir (damga.js)
{ const c = { window: {}, console }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(ROOT, 'damga.js'), 'utf8'), c);
  for (const d of c.window.Damga.STAMPS) add('en', d.en); }
// Bugünün Mini Sırrı + Keşif Kavanozu: sir.js nesne adları ve kavanoz sayısı
{ const c = { window: {}, console }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(ROOT, 'sir.js'), 'utf8'), c);
  for (const it of c.window.Secret.ITEMS) add('en', it.en);
  for (let n = 1; n <= c.window.Secret.ITEMS.length; n++) both(`You found ${n}!`, `${n} sır buldun!`); }
// Bitti sonrası iki kart: Bobo'nun önerisi (yol.js)
{ const c = { window: {}, console }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(ROOT, 'yol.js'), 'utf8'), c);
  for (const n of Object.values(c.window.Yol.NEXT)) both(n.idea.en, "Bir daha mı, yoksa Bobo'nun önerisi mi?"); }
// Paket 1 + 2 (paket.js): kasaba durakları, sır noktaları, dokulu fırçalar, teraryum bakım eşyaları
{ const c = { window: {}, console, document: { documentElement: { dataset: {} } } }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(ROOT, 'paket.js'), 'utf8'), c);
  const W = c.window;
  for (const l of W.BDS_TOWN_MAP_CONFIG.TOWN_LANDMARKS) { both(l.enName, l.trName); if (l.boboLineEn) both(l.boboLineEn, l.boboLineTr); }
  for (const sp of W.BDS_TOWN_MAP_CONFIG.TOWN_SECRET_SPOTS) both(sp.enReveal, sp.trReveal);
  for (const b of W.BDS_BRUSH_TEXTURES.BRUSH_TEXTURES) both(b.enName, b.trName);
  for (const it of W.BDS_TERRARIUM_CONFIG.TERRARIUM_CARE_ITEMS) both(it.enMessage, it.trMessage); }
// Ortak bakım zinciri (bakim.js): kuaför aletleri; saç boyama cümleleri (palet renkleri)
{ const c = { window: {} }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(ROOT, 'bakim.js'), 'utf8'), c); const B = c.window.Bakim;
  for (const t of B.HAIR) { both(t.ask.en, t.ask.tr); both(t.got.en, t.got.tr); add('en', t.en); add('tr', t.tr); } both(B.NOPE.en, B.NOPE.tr);
  const PALx = (ctx.__o && ctx.__o.PAL) || [], C1 = x => String(x || '').charAt(0).toLocaleUpperCase('tr') + String(x || '').slice(1);
  for (const k of PALx) if (k && k.en) { both(`${C1(k.en)}! Now tap the hair!`, `${C1(k.tr)}! Şimdi saça dokun!`); both(`${C1(k.en)} hair!`, `${C1(k.tr)} saç!`); } }
// Mevsim boyaması (app.js SSN_PIC): "Let's paint a …!" ve "My …!"
{ const m = app.match(/const SSN_PIC=(\{[^}]*\})/), PICx = (ctx.__o && ctx.__o.PICS) || [];
  if (m) for (const id of Object.values(vm.runInNewContext('(' + m[1] + ')'))) { const p = PICx.find(x => x.id === id); if (!p) continue;
    both(`Let's paint a ${p.en}!`.replace(/a ([aeiou])/i, 'an $1'), `Bir ${p.tr} boyayalım mı?`); both(`My ${p.en}!`, `Benim ${p.tr} resmim!`); } }
// Stüdyo kod paketleri (studio-paketler.js): kasaba durakları ve sırları, masal sahnesi noktaları, pist, mevsim noktası; dostların cümleleri app.js'te
{ const c = { window: {}, console }; vm.createContext(c); for (const f of ['studio-paketler.js', 'studio-paketler-1b.js', 'studio-paketler-2.js']) try { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), c); } catch (e) {}
  const W = c.window, cap1 = x => String(x || '').charAt(0).toLocaleUpperCase('tr') + String(x || '').slice(1), an = x => x.replace(/A ([aeiou])/i, 'An $1');
  if (W.BDS_TOWN_PACK02) { for (const st of W.BDS_TOWN_PACK02.TOWN_STOPS_6) { both(st.enName, st.trName); both(st.lineEn, st.lineTr); }
    for (const z of W.BDS_TOWN_PACK02.TOWN_SECRETS_5) both(an(`Look! A ${z.wordEn}!`), z.reactionTr); }
  for (const P of [W.BDS_SCENES_03A && W.BDS_SCENES_03A.ADVENTURE_SCENES_4, W.BDS_SCENES_03B && W.BDS_SCENES_03B.BEDTIME_SCENES_4]) for (const sc of P || []) for (const h of sc.hotspots) both(`Look! The ${h.wordEn}!`, h.reactionTr);
  if (W.BDS_GARAGE_PACK05) for (const t of W.BDS_GARAGE_PACK05.TRACK_HOTSPOTS_5) both(`Look! The ${t.wordEn}!`, t.reactionTr);
  if (W.BDS_SEASONS_PACK07) for (const z of W.BDS_SEASONS_PACK07.SEASONS_5) if (z.hotspot) both(an(`Look! A ${z.hotspot.wordEn}!`), z.hotspot.reactionTr);
  if (W.BDS_BOBO_PACK01) for (const a of W.BDS_BOBO_PACK01.BOBO_ACCESSORIES_12) add('en', cap1(a.wordEn) + '!');
  // Paket 09–15: Renk Zarı, bakım araçları, çıkartmalar, sözlük kartları, meslekler + atölye noktaları, gıdıklama, meslek hikâyeleri
  if (W.BDS_COLORING_V2_PACK09) for (const d of W.BDS_COLORING_V2_PACK09.BOBO_DICE_PALETTE) { both(`Let us try ${d.nameEn}!`, `Bobo öneriyor: ${d.nameTr}!`); }
  if (W.BDS_STICKERS_PACK11) for (const s of W.BDS_STICKERS_PACK11.STICKER_ALBUM_24) { both(s.enName + '!', s.trName + '!'); add('tr', s.unlockHintTr); }
  if (W.BDS_WORD_CARDS_PACK11) for (const w of W.BDS_WORD_CARDS_PACK11.WORD_CARDS_12) { both(w.wordEn, w.wordTr); add('en', w.phraseEn); }
  if (W.BDS_PROFESSIONS_PACK13) for (const p of W.BDS_PROFESSIONS_PACK13.PROFESSIONS_8) { both(`I am ${p.enName}!`, `Ben ${p.trName}!`); both(p.phraseEn, p.phraseTr); }
  if (W.BDS_WORKSHOPS_PACK13) for (const w of W.BDS_WORKSHOPS_PACK13.WORKSHOPS_4) for (const h of w.hotspots) both(`Look! ${cap1(h.wordEn)}!`, h.funTr);
  if (W.BDS_MOTION_PACK14) for (const t of W.BDS_MOTION_PACK14.TICKLE_REACTIONS_4) both(t.reactionEn, t.reactionTr);
  if (W.BDS_PROFESSION_TALES_PACK15) for (const t of W.BDS_PROFESSION_TALES_PACK15.PROFESSION_TALES_8) { for (const sc of t.scenes) { both(sc.age34En, sc.age34Tr); both(sc.age57En, sc.age57Tr); both('Wow!', sc.funnyTwistTr); }
    for (const c of t.choices || []) both(c.replyEn, c.replyTr); }
  // Paket 16–21: müzik grubu + ses kartları, mutfak, kukla tiyatrosu, çiftlik, okyanus, uzay; şenlik ve keşif hikâyeleri
  { const tale = t => { for (const sc of t.scenes) { both(sc.age34En, sc.age34Tr); both(sc.age57En, sc.age57Tr); both('Wow!', sc.funnyTwistTr); } for (const c of t.choices || []) both(c.replyEn, c.replyTr); };
    const P16 = W.BDS_MUSIC_BAND_PACK16; if (P16) { for (const i of P16.INSTRUMENTS_8) { add('en', i.enName); add('tr', i.soundWordTr); } for (const c of P16.SOUND_QUIZ_CARDS_4) { both(c.clueEn, c.clueTr); both(`Yes! The ${c.enName}!`, `Evet! ${c.trName}!`); } for (const sc of P16.CONCERT_SCENES_2) for (const h of sc.hotspots || []) both(`Look! ${cap1(h.wordEn)}!`, h.funTr); }
    const P17 = W.BDS_KITCHEN_PACK17; if (P17) { for (const i of P17.INGREDIENTS_12) both(`${i.enName}! ${i.wordEn}!`, `${i.trName}, ${i.wordTr.toLocaleLowerCase('tr')}!`); for (const t of P17.KITCHEN_TOOLS_4) both(t.verbEn, t.verbTr); for (const r of P17.TASTE_REACTIONS_4) both(r.replyEn, r.replyTr); for (const sc of P17.KITCHEN_SCENES_2) { both(sc.enName, sc.trName); for (const h of sc.hotspots || []) both(`Look! ${cap1(h.wordEn)}!`, h.funTr); } }
    const P18 = W.BDS_PUPPET_THEATER_PACK18; if (P18) { for (const x of P18.STORY_SURPRISES_6) add('tr', x.sparkTr); for (const x of P18.THEATER_BACKDROPS_4) add('tr', x.promptTr); P18.CARNIVAL_TALES_6.forEach(tale); }
    const P19 = W.BDS_FARM_PACK19; if (P19) { for (const a of P19.FARM_ANIMALS_8) both(`${a.enName}! ${a.soundEn}`, a.factTr); for (const sc of P19.FARM_SCENES_2) { both(sc.enName, sc.trName); for (const h of sc.hotspots || []) both(`Look! ${cap1(h.wordEn)}!`, h.funTr); } }
    const P20 = W.BDS_OCEAN_PACK20; if (P20) { for (const c of P20.SEA_CREATURES_8) both(`${c.enName}!`, `${c.trName}! ${c.soundTr}`); for (const x of P20.OCEAN_TREASURES_6) both(`${x.enName}!`, x.funTr); for (const sc of P20.OCEAN_SCENES_2) both(sc.enName, sc.trName); }
    const P21 = W.BDS_SPACE_EXPLORER_PACK21; if (P21) { for (const x of P21.SOLAR_PLANETS_8) both(`${x.enName}!`, `${x.trName}! ${x.factTr}`); for (const sc of P21.SPACE_SCENES_2) both(sc.enName, sc.trName); P21.EXPLORER_TALES_6.forEach(tale); }
    // Paket 22–30
    const Q = k => W[k]; let M;
    if ((M = Q('BDS_ROUTINE_PACK22'))) for (const x of M.ROUTINE_STEPS_8) both(`${x.enName}!`, `${x.verbTr} ${x.cheerTr}`);
    if ((M = Q('BDS_PLAY_PARK_PACK23'))) { for (const x of M.NUMBER_BALLOONS_10) { add('en', x.enName); both(`Find ${x.enName.toLowerCase()}!`, `${x.trName} noktalı balonu bul!`); } for (const x of M.SHAPE_FRIENDS_6) { both(`Find the ${x.enName.toLowerCase()}!`, `${x.trName} hangisi?`); both(`Yes! The ${x.enName.toLowerCase()}!`, `Evet! ${x.trName}!`); } }
    if ((M = Q('BDS_PARTY_PACK24'))) { for (const x of M.PARTY_ITEMS_8) both(`${x.enName}!`, `${x.actionTr} ${x.cheerTr}`); M.PARTY_ROUTINE_TALES_6.forEach(tale); }
    if ((M = Q('BDS_CAMP_PACK25'))) { for (const x of M.CAMP_GEAR_8) both(`${x.enName}!`, `${x.actionTr} ${x.cheerTr}`); for (const x of M.WOODLAND_FINDS_6) both(`${x.enName}!`, `${x.trName}! ${x.factTr}`); for (const x of M.CAMP_SCENES_2) both(x.enName, x.trName); }
    if ((M = Q('BDS_WEATHER_PACK26'))) { for (const x of M.WEATHER_FRIENDS_6) both(`${x.enName}!`, x.tipTr); for (const x of M.COLOR_JARS_6) add('en', x.enName); for (const x of M.WEATHER_GEAR_2) both(`${x.enName}!`, x.tipTr); for (const [a, c] of [['red', 'yellow'], ['blue', 'yellow'], ['red', 'blue']]) { const r = M.mixPrimaryColors(a, c), J = id => M.COLOR_JARS_6.find(x => x.id === id); both(`${J(a).enName} and ${J(c).enName} make ${J(r.resultId).enName.toLowerCase()}!`, r.cheerTr); } }
    if ((M = Q('BDS_NATURE_PASSPORT_PACK27'))) { for (const x of M.EXPLORER_STAMPS_8) both(`${x.enName}!`, x.cheerTr); M.NATURE_RAINBOW_TALES_6.forEach(tale); }
    if ((M = Q('BDS_DINO_PACK28'))) { for (const x of M.FRIENDLY_DINOS_6) both(`${x.enName}!`, x.factTr); for (const x of M.DINO_FINDS_6) both(`${x.enName}!`, x.funTr); for (const x of M.DINO_SCENES_2) both(x.enName, x.trName); }
    if ((M = Q('BDS_TRAIN_PACK29'))) { for (const x of M.TRAIN_CARS_6) { add('en', x.enName); add('tr', x.cheerTr); } for (const x of M.TRAVEL_VEHICLES_6) both(`${x.enName}!`, `${x.soundTr} ${x.tipTr}`); for (const x of M.TRAVEL_SCENES_2) both(x.enName, x.trName); }
    if ((M = Q('BDS_SCIENCE_PACK30'))) { for (const x of M.PLANT_STAGES_4) both(`${x.enName}!`, x.cheerTr); for (const x of M.SCIENCE_TOOLS_4) both(`${x.enName}!`, `${x.actionTr} ${x.cheerTr}`); for (const x of M.SCIENCE_SCENES_2) both(x.enName, x.trName); M.GRAND_DISCOVERY_TALES_6.forEach(tale); }
    // Paket 31–36 (+ app.js W_TALE: 33 ve 36 hikâyelerine eklenen İngilizce sayfa cümleleri)
    const nm = x => `${x.en}!`;
    if ((M = Q('BDS_WINTER_PACK31'))) { for (const x of M.SNOWMAN_PARTS_6) both(nm(x), x.cheerTr); for (const x of M.WINTER_FRIENDS_6) both(nm(x), x.soundTr); for (const x of M.WINTER_TREATS_2) both(nm(x), x.cheerTr); for (const x of M.WINTER_SCENES_2) both(x.en, x.tr); }
    if ((M = Q('BDS_MEADOW_PACK32'))) { for (const x of M.MEADOW_BUGS_6) both(nm(x), x.factTr); for (const x of M.GARDEN_FINDS_6) both(nm(x), x.cheerTr); for (const x of M.MEADOW_SCENES_2) both(x.en, x.tr); both('Bye-bye! Fly free!', M.GARDEN_TOOLS_2[0].cheerTr); both('A basket of flowers!', M.GARDEN_TOOLS_2[1].cheerTr); }
    if ((M = Q('BDS_WONDERLAND_PACK33'))) { for (const x of M.CLASSIC_TOYS_4.concat(M.CASTLE_ITEMS_4)) both(nm(x), x.cheerTr); for (const x of M.WONDERLAND_SCENES_2) both(x.en, x.tr); }
    if ((M = Q('BDS_BEACH_PACK34'))) { for (const x of M.SANDCASTLE_PARTS_6) both(nm(x), x.cheerTr); for (const x of M.BEACH_ITEMS_6) both(nm(x), x.soundTr); for (const x of M.BEACH_TREATS_2) both(nm(x), x.cheerTr); for (const x of M.BEACH_SCENES_2) both(x.en, x.tr); }
    if ((M = Q('BDS_CARNIVAL_PACK35'))) { for (const x of M.CARNIVAL_RIDES_6.concat(M.CARNIVAL_PROPS_6, M.CARNIVAL_PRIZES_2)) both(nm(x), x.cheerTr); for (const x of M.CARNIVAL_SCENES_2) both(x.en, x.tr); }
    if ((M = Q('BDS_FESTIVAL_WORLD_PACK36'))) { for (const x of M.LIBRARY_ITEMS_4.concat(M.WORLD_FRIENDS_4)) both(nm(x), x.cheerTr); for (const x of M.WORLD_SCENES_2) both(x.en, x.tr); }
    { const m = app.match(/const W_TALE=(\{[\s\S]*?\]\]\});/); if (m) for (const [, , , L] of Object.values(vm.runInNewContext('(' + m[1] + ')'))) L.forEach(x => add('en', x)); }
    for (const T of [Q('BDS_WONDERLAND_PACK33') && Q('BDS_WONDERLAND_PACK33').WONDERLAND_TALES_6, Q('BDS_FESTIVAL_WORLD_PACK36') && Q('BDS_FESTIVAL_WORLD_PACK36').FESTIVAL_WORLD_TALES_6]) for (const t of T || []) { for (const sc of t.scenes) { add('tr', sc.age34); add('tr', sc.age57); add('tr', sc.dialogue); } for (const c of t.choices) both('Great choice!', c.rewardTr); }
    // Paket 37–39
    if ((M = Q('BDS_BAKERY_PACK37'))) { for (const x of M.BAKERY_TREATS_6) both(nm(x), `${x.tr}: ${x.storyCue}`); for (const x of M.BAKERY_TOOLS_6) both(nm(x), x.action); for (const x of M.BAKERY_TREATS_6) both(`Fresh from the oven! ${x.en}!`, `Çın çın! ${x.tr} fırından taze çıktı!`); for (const x of M.BAKERY_SCENES_2) both(x.en, x.tr); }
    if ((M = Q('BDS_SPORTS_PACK38'))) { for (const x of M.SPORTS_GAMES_6) both(`${x.en}! Let us move!`, x.moveCue); for (const x of M.SPORTS_GEAR_6) both(nm(x), x.tip); for (const x of M.SPORTS_MEDALS_2) both(nm(x), x.subtitle); for (const x of M.SPORTS_SCENES_2) both(x.en, x.tr); }
    if ((M = Q('BDS_MAKER_PLAY_PACK39'))) { for (const x of M.ORIGAMI_CRAFTS_4) { both(`${x.en}! Ta-da!`, x.foldTip); add('en', `Let us fold a ${x.en.replace(/^Origami /, '').toLowerCase()}! Fold the paper in half!`); } for (const x of M.CRAFT_TOOLS_4) both(nm(x), x.tip); for (const x of M.CRAFT_SCENES_2) both(x.en, x.tr);
      for (const t of M.MAKER_PLAY_TALES_6) for (const sc of t.scenes) { add('tr', sc.text34); add('tr', sc.text57); for (const c of sc.choices) both('Great choice!', c.feedback); } }
    { const m = app.match(/Object\.assign\(W_TALE,(\{[\s\S]*?\]\]\})\);/); if (m) for (const [, , , L] of Object.values(vm.runInNewContext('(' + m[1] + ')'))) L.forEach(x => add('en', x)); }
    for (const [en, tr] of [['Fold the corners!', 'Köşeleri içe katla!'], ['Open it up! Ta-da!', 'Aç bakalım! İşte oldu!'], ['Water break! Drink some water.', 'Su molası!'], ['A gift for my friend!', 'Arkadaşıma hediye!'], ['Everyone played together! Friendship for all!', 'Herkes birlikte oynadı!'], ['Warm bakery!', 'Sıcak Fırın ve Pastane'], ['Sports day!', 'Spor ve Hareket Olimpiyatları'], ['Craft table!', 'El Sanatları Masası']]) both(en, tr);
    for (const [en, tr] of [['Winter wonderland!', 'Kış Harikalar Diyarı'], ['Butterfly meadow!', 'Kelebek Çayırı'], ['Toy shop and castle!', 'Oyuncakçı ve Masal Şatosu'], ['Sunny beach!', 'Güneşli Plaj'], ['Pastel fair!', 'Pastel Lunapark'], ['Treehouse library!', 'Ağaç Ev Kütüphanesi'], ['Hello, snowman!', 'Merhaba kardan adam!'], ['What a beautiful sandcastle!', 'Ne güzel bir kumdan kale!'], ['Here is my golden ticket!', 'Altın biletim burada!'], ['Show your golden ticket first!', 'Önce altın biletini göster!'], ['You won a prize!', 'Ödül kazandın!'], ['Breathe in slowly... and blow!', 'Burnundan yavaşça nefes al... ve fırıldağa üfle!'], ['Look closely!', 'Yakından bak!']]) both(en, tr);
    for (const [en, tr] of [['My routine!', 'Sabah-Akşam Rutini'], ['Play park!', 'Oyun Parkı'], ['Birthday party!', 'Doğum Günü Şenliği'], ['Nature camp!', 'Doğa Kampı'], ['Rainbow lab!', 'Gökkuşağı Laboratuvarı'], ['Nature passport!', 'Doğa Pasaportu'], ['Dino valley!', 'Dinozor Vadisi'], ['Story train!', 'Masal Treni'], ['Science garden!', 'Bilim Bahçesi'], ['All done! Great job!', 'Rutin tamam! Harikasın!'], ['Happy birthday!', 'Doğum günün kutlu olsun!'], ['Choo choo! All aboard!', 'Haydi trene binelim!'], ['Up, up, up! Fly, kite, fly!', 'Uçurtma göklerde süzülüyor!'], ['Not yet. Keep exploring!', 'Henüz değil, keşfetmeye devam!']]) both(en, tr);
    for (const [en, tr] of [['Forest band!', 'Orman Müzik Grubu'], ['Happy kitchen!', 'Neşeli Mutfak'], ['Puppet theater!', 'Kukla Tiyatrosu'], ['Sunny farm!', 'Güneşli Çiftlik'], ['Under the sea!', 'Okyanus Altı'], ['Space trip!', 'Uzay Yolculuğu']]) both(en, tr); }
  { const b = { window: {} }; vm.createContext(b); vm.runInContext(fs.readFileSync(path.join(ROOT, 'studio-baglar.js'), 'utf8'), b);
    for (const o of [b.window.StudioBag.FRIEND_LINES, b.window.StudioBag.FRIEND_SLEEP]) for (const v of Object.values(o)) for (const pr of (Array.isArray(v[0]) ? v : [v])) both(pr[0], pr[1]); } }
// Paket 3 + 4 (paket.js): etkileşimli masallar, uyku ritüeli, duygu pusulası, nefes balonu, karalama gökkuşağı
{ const c = { window: {}, console, document: { documentElement: { dataset: {} } } }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(ROOT, 'paket.js'), 'utf8'), c);
  const W = c.window; SRC = 'bobo';
  const walk = o => { if (Array.isArray(o)) return o.forEach(walk); if (!o || typeof o !== 'object') return;
    for (const [k, v] of Object.entries(o)) { if (typeof v === 'string') {
        if (/En$/.test(k)) { const tk = k.replace(/En$/, 'Tr'); both(v, typeof o[tk] === 'string' ? o[tk] : ''); }
        else if (/^en[A-Z]/.test(k) || k === 'enChunk') both(v, o.reactionTr || '');
        else if (/Tr$/.test(k) && !(k.replace(/Tr$/, 'En') in o) && !/^(trLabel|labelTr|voiceDirection)$/.test(k)) add('tr', v); }
      else walk(v); } };
  for (const g of ['BDS_PLAYABLE_TALES', 'BDS_EMOTION_REGULATION', 'BDS_BEDTIME_RITUAL']) walk(Object.fromEntries(Object.entries(W[g]).filter(([, v]) => typeof v !== 'function')));
  const E = W.BDS_STORY_ENGINE;
  for (const t of W.BDS_PLAYABLE_TALES.PLAYABLE_TALES_20) for (const age of [3, 6]) { const ss = E.createStorySession(t.id, { age, paintedCreations: [] }); walk(ss.kindnessLeaf); walk(ss.hero); }
  for (const e of W.BDS_EMOTION_REGULATION.EMOTION_COMPASS) { const b = W.BDS_EMOTION_REGULATION.createBreathSession(4); walk(b); } }
SRC = 'guide';
both('Mystery picture!', 'Merhaba! Günün gizemli resmi açıldı!');

// 2c) kabuk.js (ana ekran, akşam akışı, Zaman Kapısı, Saklambaç): bütün cümleler KABUK_SES dizisinde
{ SRC = 'guide'; const kab = fs.readFileSync(path.join(ROOT, 'kabuk.js'), 'utf8');
  for (const [en, tr] of vm.runInContext(`(()=>{const L=(a,b)=>[a,b];return ${grab(kab, 'KABUK_SES')}})()`, appCtx)) both(en, tr);
  for (const [en] of vm.runInContext(`(()=>{const L=(a,b)=>[a,b];return ${grab(kab, 'KABUK_SES')}})()`, appCtx).filter(x => /^(Umi|Babi) is /.test(x[0]))) both('Here I am! ' + en, null); }
// 3) uygulamadan indirilen eksik cümle listeleri
SRC = 'guide';
for (const f of args.filter(a => !a.startsWith('--'))) {
  const list = JSON.parse(fs.readFileSync(f, 'utf8'));
  let n = 0; for (const k of list) { const i = k.indexOf('|'); if (i > 0) { add(k.slice(0, i), k.slice(i + 1)); n++; } }
  console.log(`${f}: ${n} cümle eklendi`);
}

// 4) --gez: uygulamayı ?harvest=1 ile açıp bütün ekranları gezer, söylenen her şeyi toplar
if (args.includes('--gez')) {
  const { createRequire } = await import('node:module');
  const require = createRequire(import.meta.url);
  const { chromium } = require('playwright'); const srv = require(path.join(ROOT, 'tests', 'serve.cjs'));
  const U = await srv.start(); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(U + '?harvest=1'); await p.click('#wGuest'); await p.click('#wzBody [data-g="k"]'); await p.click('#wzBody [data-age="5"]'); await p.click('#wzBody [data-lv="1"]'); await p.fill('#wzName', 'Ela'); await p.click('#wzNext'); await p.click('#wzBody [data-m]'); await p.click('#wzOk'); await p.waitForTimeout(400);
  const ids = await p.$$eval('section.scr', s => s.map(x => x.id));
  for (const id of ids) { try { await p.evaluate(i => window.bdsDbg.show(i), id); await p.waitForTimeout(250);
    for (const btn of (await p.$$(`#${id} .vis [data-k], #${id} .chips button, #${id} .tools button.round`)).slice(0, 6)) await btn.click({ timeout: 300 }).catch(() => {});
  } catch (e) {} }
  const got = await p.evaluate(() => [...window._spoken]); got.forEach(k => { const i = k.indexOf('|'); add(k.slice(0, i), k.slice(i + 1)); });
  console.log(`gezinti: ${got.length} cümle toplandı`); await b.close(); srv.stop();
}

const list = [...keys].sort();
fs.writeFileSync(OUT, JSON.stringify(list, null, 1) + '\n');
const chars = l => list.filter(k => k.startsWith(l + '|')).reduce((s, k) => s + k.length - 3, 0);
// ses listesi (audioManifest): audio_id, en_text, tr_text, character, tone. Eşi bilinen cümleler tek satırda.
export function buildManifest(keySet, pairList, whoMap, Fx) {
  const used = new Set(), man = [], ids = new Set();
  const push = e => { let id = e.audio_id, i = 2; while (ids.has(id)) id = e.audio_id + '_' + i++; ids.add(id); e.audio_id = id; man.push(e); };
  for (const [en, tr, ch] of pairList) { const ek = 'en|' + en, tk = 'tr|' + tr;
    if (!keySet.has(ek) || !keySet.has(tk) || used.has(ek) || used.has(tk)) continue; used.add(ek); used.add(tk); push(Fx.entry(en, tr, ch)); }
  for (const k of [...keySet].sort()) { if (used.has(k)) continue; const i = k.indexOf('|'), l = k.slice(0, i), t = k.slice(i + 1);
    push(Fx.entry(l === 'en' ? t : '', l === 'tr' ? t : '', whoMap.get(k) || 'guide')); }
  return man.sort((a, b) => a.audio_id < b.audio_id ? -1 : 1);
}
{ const c = { window: {}, console }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(ROOT, 'ses-efekt.js'), 'utf8'), c);
  const man = buildManifest(keys, pairs, who, c.window.SesFx);
  fs.writeFileSync(MAN, '[\n' + man.map(e => JSON.stringify(e)).join(',\n') + '\n]\n');
  const by = f => Object.entries(man.reduce((o, e) => (o[e[f]] = (o[e[f]] || 0) + 1, o), {})).map(([k, n]) => `${k} ${n}`).join(', ');
  console.log(`audio/manifest.json: ${man.length} satır (${man.filter(e => e.en_text && e.tr_text).length} eşli) · karakter: ${by('character')} · ton: ${by('tone')}`); }
console.log(`audio/ses-listesi.json: ${list.length} cümle (İngilizce ${list.filter(k => k.startsWith('en|')).length}, Türkçe ${list.filter(k => k.startsWith('tr|')).length})`);
console.log(`Toplam ${chars('en') + chars('tr')} karakter. Ses ücreti çoğu serviste karakter başınadır; tahmini maliyet için: node tools/ses-uret.mjs --deneme`);
