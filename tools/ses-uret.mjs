// audio/ses-listesi.json'daki cümleleri bir ses servisiyle seslendirir, ses paketlerine (.bin) koyar ve
// audio/index.json'u günceller. Uygulama kaydı olan cümleyi kayıttan, olmayanı telefonun sesiyle okur.
//
//   node tools/ses-uret.mjs --deneme                      kaç cümle ve karakter üretileceğini, tahmini ücreti gösterir
//   SES_SAGLAYICI=openai OPENAI_API_KEY=… node tools/ses-uret.mjs
//   SES_SAGLAYICI=elevenlabs ELEVENLABS_API_KEY=… SES_EN=<ses kimliği> SES_TR=<ses kimliği> node tools/ses-uret.mjs
//   SES_SAGLAYICI=azure AZURE_SPEECH_KEY=… AZURE_REGION=westeurope node tools/ses-uret.mjs
//   SES_SAGLAYICI=google GOOGLE_API_KEY=… node tools/ses-uret.mjs
//   --sinir 20      yalnızca ilk 20 cümleyi üret (sesi denemek için)
//   --yeniden       index.json'da olanları da yeniden üret (ses değiştirildiğinde)
//
// Üretilen her ses önce audio/.uretim/ klasörüne tek tek yazılır; iş yarıda kesilirse tekrar çalıştırınca
// ödenmiş sesler yeniden istenmez. Sonunda yeni sesler yeni bir pakete (audio/p-<özet>.bin) konur. Paketlerin
// adı içerikten türediği için asla değişmez; _headers dosyası onları kalıcı önbelleğe alır.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const AUD = path.join(ROOT, 'audio'), TMP = path.join(AUD, '.uretim');
const args = process.argv.slice(2), opt = n => { const i = args.indexOf(n); return i < 0 ? null : (args[i + 1] || true); };
const E = process.env, PROV = (E.SES_SAGLAYICI || '').toLowerCase();
const PACK_MAX = 3 * 1024 * 1024;

// Her servis için çocuklara uygun, sıcak ve net varsayılan sesler. SES_EN / SES_TR ile değiştirilebilir.
const P = {
  openai: {
    price: 15, // $ / 1M karakter (gpt-4o-mini-tts yaklaşık)
    voice: { en: E.SES_EN || 'coral', tr: E.SES_TR || 'coral' },
    async tts(text, lang, voice) {
      const r = await fetch('https://api.openai.com/v1/audio/speech', {
        method: 'POST', headers: { Authorization: 'Bearer ' + need('OPENAI_API_KEY'), 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: E.OPENAI_TTS_MODEL || 'gpt-4o-mini-tts', voice, input: text, response_format: 'mp3',
          instructions: lang === 'en' ? 'Speak clear, warm, slightly slow American English for a young child learning English.' : 'Türkçe konuş. Okul öncesi bir çocuğa masal anlatan sıcak, neşeli ve net bir ses.' })
      });
      return ok(r);
    }
  },
  elevenlabs: {
    price: 180,
    voice: { en: E.SES_EN, tr: E.SES_TR || E.SES_EN },
    async tts(text, lang, voice) {
      if (!voice) throw new Error('ElevenLabs için SES_EN (ve isterseniz SES_TR) ses kimliğini verin.');
      const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_64`, {
        method: 'POST', headers: { 'xi-api-key': need('ELEVENLABS_API_KEY'), 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, model_id: E.ELEVENLABS_MODEL || 'eleven_multilingual_v2', language_code: lang })
      });
      return ok(r);
    }
  },
  azure: {
    price: 16,
    voice: { en: E.SES_EN || 'en-US-AnaNeural', tr: E.SES_TR || 'tr-TR-EmelNeural' },
    async tts(text, lang, voice) {
      const esc = s => s.replace(/[<&>"']/g, c => ({ '<': '&lt;', '&': '&amp;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
      const ssml = `<speak version="1.0" xml:lang="${lang === 'en' ? 'en-US' : 'tr-TR'}"><voice name="${voice}"><prosody rate="${lang === 'en' ? '-10%' : '0%'}">${esc(text)}</prosody></voice></speak>`;
      const r = await fetch(`https://${need('AZURE_REGION')}.tts.speech.microsoft.com/cognitiveservices/v1`, {
        method: 'POST', body: ssml,
        headers: { 'Ocp-Apim-Subscription-Key': need('AZURE_SPEECH_KEY'), 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'bds-ses-uret' }
      });
      return ok(r);
    }
  },
  google: {
    price: 16,
    voice: { en: E.SES_EN || 'en-US-Neural2-F', tr: E.SES_TR || 'tr-TR-Wavenet-A' },
    async tts(text, lang, voice) {
      const r = await fetch('https://texttospeech.googleapis.com/v1/text:synthesize?key=' + need('GOOGLE_API_KEY'), {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: { text }, voice: { languageCode: lang === 'en' ? 'en-US' : 'tr-TR', name: voice }, audioConfig: { audioEncoding: 'MP3', speakingRate: lang === 'en' ? 0.9 : 1 } })
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}: ${(await r.text()).slice(0, 300)}`);
      return Buffer.from((await r.json()).audioContent, 'base64');
    }
  },
  // Test için: gerçek servis çağırmadan sessiz bir MP3 çerçevesi üretir (ücretsiz, akışı denemek için)
  sessiz: {
    price: 0, voice: { en: '-', tr: '-' },
    async tts() { const f = Buffer.alloc(417); f.set([0xff, 0xfb, 0x90, 0x64]); return Buffer.concat(Array(8).fill(f)); }
  }
};
function need(n) { if (!E[n]) throw new Error(`${n} ortam değişkeni gerekli.`); return E[n]; }
async function ok(r) { if (!r.ok) throw new Error(`HTTP ${r.status}: ${(await r.text()).slice(0, 300)}`); return Buffer.from(await r.arrayBuffer()); }

const LIST = path.join(AUD, 'ses-listesi.json');
if (!fs.existsSync(LIST)) { console.error('Önce listeyi çıkarın: node tools/ses-listesi.mjs'); process.exit(1); }
const list = JSON.parse(fs.readFileSync(LIST, 'utf8'));
const idxFile = path.join(AUD, 'index.json');
const index = fs.existsSync(idxFile) ? JSON.parse(fs.readFileSync(idxFile, 'utf8')) : {};
let todo = list.filter(k => args.includes('--yeniden') || !index[k]);
const lim = +opt('--sinir'); if (lim > 0) todo = todo.slice(0, lim);
const chars = todo.reduce((s, k) => s + k.length - 3, 0);

if (args.includes('--deneme') || !PROV) {
  console.log(`Üretilecek: ${todo.length} cümle, ${chars} karakter (listede ${list.length}, kayıtlı ${Object.keys(index).length}).`);
  for (const [n, p] of Object.entries(P)) if (p.price) console.log(`  ${n.padEnd(11)} ≈ $${(chars / 1e6 * p.price).toFixed(2)}`);
  if (!PROV) console.log('\nÜretmek için SES_SAGLAYICI (openai | elevenlabs | azure | google) ve servisin anahtarını verin; ayrıntı dosyanın başında.');
  process.exit(0);
}
const prov = P[PROV]; if (!prov) { console.error('Bilinmeyen SES_SAGLAYICI: ' + PROV); process.exit(1); }

// 1) tek tek üret (yarıda kalırsa kaldığı yerden devam)
fs.mkdirSync(TMP, { recursive: true });
const tmpOf = k => path.join(TMP, PROV + '-' + crypto.createHash('sha1').update(k + '|' + JSON.stringify(prov.voice)).digest('hex').slice(0, 16) + '.mp3');
let done = 0, failed = 0; const queue = [...todo];
async function worker() {
  while (queue.length) {
    const k = queue.shift(), f = tmpOf(k), i = k.indexOf('|'), lang = k.slice(0, i), text = k.slice(i + 1);
    if (!fs.existsSync(f)) {
      for (let a = 0; ; a++) {
        try { fs.writeFileSync(f, await prov.tts(text, lang, prov.voice[lang])); break; }
        catch (e) { if (a >= 3 || /HTTP 4(0[0-3])/.test(e.message)) { failed++; console.error(`\n✗ ${k}: ${e.message}`); if (/HTTP 40[13]/.test(e.message)) process.exit(1); break; } await new Promise(r => setTimeout(r, 1500 * (a + 1))); }
      }
    }
    done++; if (process.stdout.isTTY) process.stdout.write(`\r${done}/${todo.length} üretildi`); else if (done % 100 === 0 || done === todo.length) console.log(`${done}/${todo.length} üretildi`);
  }
}
await Promise.all(Array.from({ length: +(E.SES_PARALEL || 4) }, worker));
console.log(failed ? `\n${failed} cümle üretilemedi; tekrar çalıştırınca yalnızca onlar denenir.` : '');

// 2) yeni sesleri paketle: her paket ≤3 MB, adı içeriğinin özeti
const ready = todo.filter(k => fs.existsSync(tmpOf(k)));
let buf = [], size = 0, entries = [], packs = 0;
const flush = () => {
  if (!buf.length) return;
  const all = Buffer.concat(buf), name = 'p-' + crypto.createHash('sha256').update(all).digest('hex').slice(0, 10) + '.bin';
  fs.writeFileSync(path.join(AUD, name), all);
  for (const [k, o, l] of entries) index[k] = [name, o, l];
  buf = []; size = 0; entries = []; packs++;
};
for (const k of ready) {
  const b = fs.readFileSync(tmpOf(k));
  if (size + b.length > PACK_MAX) flush();
  entries.push([k, size, b.length]); buf.push(b); size += b.length;
}
flush();
// listede artık olmayan ya da hiç kullanılmayan paketler: index'te geçmeyen .bin dosyalarını bildir
const used = new Set(Object.values(index).map(v => Array.isArray(v) ? v[0] : v));
const orphan = fs.readdirSync(AUD).filter(f => f.endsWith('.bin') && !used.has(f));
fs.writeFileSync(idxFile, JSON.stringify(Object.fromEntries(Object.entries(index).sort())) + '\n');
console.log(`${ready.length} ses ${packs} yeni pakete kondu; audio/index.json içinde ${Object.keys(index).length} kayıt var.`);
if (orphan.length) console.log('Artık kullanılmayan paketler (silebilirsiniz): ' + orphan.join(', '));
console.log('Sonra: index.html içindeki bds-build sürümünü artırın, npm run build ile yayın paketini yeniden üretin.');
