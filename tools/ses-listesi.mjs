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
const args = process.argv.slice(2);
const norm = t => String(t).trim().replace(/\s+/g, ' ');
const keys = new Set();
const add = (lang, t) => { t = norm(t); if (!t || t.length > 600 || /[{}<>#]|^M\d/.test(t) || !/\p{L}/u.test(t)) return; keys.add(lang + '|' + t); };
const sentences = t => norm(t).split(/(?<=[!.?])\s+/);
const TR_CHARS = /[çğıöşüÇĞİÖŞÜâ]/;
const TR_WORDS = /\b(bir|ve|bu|ne|için|ile|gibi|değil|mi|mı|da|de|ben|sen|biz|hadi|evet|hayır|aferin|var|yok|ona|onu|neden|hemen|tekrar|su|abla|olsun|fark|derim)\b|\w(yor\w*|rim|rım|riz|rız|meli\w*|mle|yla|yle|nda|nde|sini|ları|leri)\b/i;
const guess = t => (TR_CHARS.test(t) || TR_WORDS.test(t)) ? 'tr' : 'en';

// 1) İçerik dosyaları: uygulamadaki gibi hepsini aynı bağlamda çalıştır, sonra yapıları gez
const ctx = { window: {}, document: {}, navigator: {}, console };
vm.createContext(ctx);
const names = 'PICS TALES BOBO ACT_SONGS MOVES UNITS SONGS STORIES TALK MISSIONS VALUES PAL NUMEN NUMTR LINES HUNT_THINGS SENT_TR THEMES AGEP TIPS'.split(' ');
vm.runInContext(['data.js', 'data2.js', 'data3.js', 'data4.js'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n;\n') +
  `\n;this.__o={${names.map(n => `${n}:typeof ${n}!=='undefined'?${n}:null`).join(',')}};`, ctx);
const SKIP = new Set(['svg', 'd', 'id', 'c', 'color', 'fill', 'icon', 'pic', 'pics', 'p', 'cover', 'th', 'main', 'src', 'pr', 'g', 'side', 'vals', 'mascot', 'months', 'world', 'subs', 'pal', 'at', 'fam', 'word', 'changes', 'when', 'next', 'cat', 'ser', 'mv', 'unit', 'words', 'chat']);
const EN = new Set(['en', 'w', 'sound', 'phrase_en']);
const TR = new Set(['tr', 'n', 'y', 'a', 'moral', 'lesson', 'desc', 'label', 'hello', 'focus']);
(function walk(v, key) {
  if (v == null) return;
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
// renk + resim: "red cat" gibi birleşik ifadeler uygulamada çok geçer
for (const n of ctx.__o.NUMEN || []) add('en', n);

// 2) app.js'teki sabit cümleler: say('…'), sayTr('…'), praise('…','…') gibi çağrılar
const app = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
for (const m of app.matchAll(/\b(say|sayTr|\w*[Ss]ay\w*|praise\w*|cheer\w*)\(\s*'((?:[^'\\]|\\.)+)'(?:\s*,\s*'((?:[^'\\]|\\.)+)')?/g)) {
  for (const t of [m[2], m[3]].filter(Boolean)) {
    const lang = m[1] === 'say' ? 'en' : m[1] === 'sayTr' ? 'tr' : guess(t);
    add(lang, t); sentences(t).forEach(x => add(lang, x));
  }
}

// 3) uygulamadan indirilen eksik cümle listeleri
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
console.log(`audio/ses-listesi.json: ${list.length} cümle (İngilizce ${list.filter(k => k.startsWith('en|')).length}, Türkçe ${list.filter(k => k.startsWith('tr|')).length})`);
console.log(`Toplam ${chars('en') + chars('tr')} karakter. Ses ücreti çoğu serviste karakter başınadır; tahmini maliyet için: node tools/ses-uret.mjs --deneme`);
