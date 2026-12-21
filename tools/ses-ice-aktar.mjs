// Kaydedilmiş sesleri uygulamaya alır: seslendirme sanatçısı ya da bir ses servisi audio/manifest.json'daki
// her satır için <audio_id>.en.mp3 ve/veya <audio_id>.tr.mp3 dosyası verir; bu araç onları ≤3 MB'lık
// paketlere (audio/p-<özet>.bin) koyar ve audio/index.json'u günceller. Uygulama kaydı olan cümleyi kayıttan,
// olmayanı telefonun sesiyle okur; yani sesler parça parça gelebilir.
//
//   node tools/ses-ice-aktar.mjs <klasör>             klasördeki sesleri al
//   node tools/ses-ice-aktar.mjs <klasör> --deneme    yalnızca ne alınacağını göster, hiçbir şey yazma
//   --ses <klasör>   audio klasörü (varsayılan: projenin audio/ klasörü; testler için)
//
// Ses listesini çıkarmak için: node tools/ses-listesi.mjs  (audio/manifest.json da yazılır)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const AUD = path.resolve(opt('--ses') || path.join(ROOT, 'audio'));
const SRC = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--ses');
const PACK_MAX = 3 * 1024 * 1024;
if (!SRC || !fs.existsSync(SRC)) { console.error('Kullanım: node tools/ses-ice-aktar.mjs <ses klasörü> [--deneme]'); process.exit(1); }
const MAN = path.join(AUD, 'manifest.json');
if (!fs.existsSync(MAN)) { console.error('audio/manifest.json yok. Önce: node tools/ses-listesi.mjs'); process.exit(1); }
const man = new Map(JSON.parse(fs.readFileSync(MAN, 'utf8')).map(e => [e.audio_id, e]));
const idxFile = path.join(AUD, 'index.json');
const index = fs.existsSync(idxFile) ? JSON.parse(fs.readFileSync(idxFile, 'utf8')) : {};

// mp3'e çevir (mono, 44.1 kHz, ~64 kbps; baştaki/sondaki sessizlik kırpılır). ffmpeg yoksa null.
function toMp3(file) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '1', '-ar', '44100', '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse', '-b:a', '64k', '-f', 'mp3', 'pipe:1'], { maxBuffer: 64 * 1024 * 1024 });
  return r.status === 0 && r.stdout && r.stdout.length ? r.stdout : null;
}
const take = [], unknown = [], empty = [];
for (const f of fs.readdirSync(SRC).sort()) {
  // Sprint 7: uygulamadaki Kayıt Stüdyosu .webm / .m4a / .ogg verir (ya da .wav kayıtlar); bunlar ffmpeg ile mp3'e çevrilir
  const m = f.match(/^(.+)\.(en|tr)\.(mp3|webm|m4a|ogg|wav)$/i); if (!m) continue;
  const e = man.get(m[1]), lang = m[2].toLowerCase(), text = e && (lang === 'en' ? e.en_text : e.tr_text);
  if (!e) { unknown.push(f); continue; }
  if (!text) { empty.push(f); continue; }
  let b = fs.readFileSync(path.join(SRC, f)); if (!b.length) { empty.push(f); continue; }
  if (m[3].toLowerCase() !== 'mp3') { b = toMp3(path.join(SRC, f)); if (!b) { empty.push(f + ' (mp3\'e çevrilemedi: ffmpeg kurulu mu?)'); continue; } }
  take.push({ k: lang + '|' + text, b, f });
}
console.log(`${take.length} ses alınacak` + (unknown.length ? `, ${unknown.length} dosyanın kimliği listede yok: ${unknown.slice(0, 5).join(', ')}${unknown.length > 5 ? ' …' : ''}` : '') + (empty.length ? `, ${empty.length} dosya boş ya da o dilde metni yok` : ''));
if (args.includes('--deneme') || !take.length) process.exit(0);

let buf = [], size = 0, entries = [], packs = 0;
const flush = () => {
  if (!buf.length) return;
  const all = Buffer.concat(buf), name = 'p-' + crypto.createHash('sha256').update(all).digest('hex').slice(0, 10) + '.bin';
  fs.writeFileSync(path.join(AUD, name), all);
  for (const [k, o, l] of entries) index[k] = [name, o, l];
  buf = []; size = 0; entries = []; packs++;
};
for (const t of take) { if (size + t.b.length > PACK_MAX) flush(); entries.push([t.k, size, t.b.length]); buf.push(t.b); size += t.b.length; }
flush();
fs.writeFileSync(idxFile, JSON.stringify(Object.fromEntries(Object.entries(index).sort())) + '\n');
const used = new Set(Object.values(index).map(v => Array.isArray(v) ? v[0] : v));
const orphan = fs.readdirSync(AUD).filter(f => f.endsWith('.bin') && !used.has(f));
console.log(`${take.length} ses ${packs} pakete kondu; audio/index.json içinde ${Object.keys(index).length} kayıt var.` + (orphan.length ? ` Artık kullanılmayan paketler (silinebilir): ${orphan.join(', ')}` : ''));
