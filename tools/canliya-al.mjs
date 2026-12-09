// Canlıya alma: her adım önce kontrol eder ve ne yapacağını gösterir; --onay verilmeden hiçbir şey değişmez.
//
//   node tools/canliya-al.mjs sunucu            hesap sunucusu: plan + kuru deneme
//   node tools/canliya-al.mjs sunucu --onay     veritabanını kur, sunucuyu yayınla, canlıda dene
//   node tools/canliya-al.mjs web               web uygulaması: plan + kuru deneme
//   node tools/canliya-al.mjs web --onay [--hesap-acik]
//                                               yayın paketini üret ve yayınla (--hesap-acik: config.js sunucuyu gösterir)
//   node tools/canliya-al.mjs ses               gerçek sesler: kaç karakter, tahmini ücret (ses-uret --deneme)
//
// Gerekenler: CLOUDFLARE_API_TOKEN (Workers ve D1 düzenleme izinli). Ses için ses-uret.mjs'deki servis anahtarı.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRV = path.join(ROOT, 'server'), WEB = path.join(ROOT, 'deploy', 'web');
const args = process.argv.slice(2), step = args[0], GO = args.includes('--onay');
const DB_NAME = 'boya-duy-soyle', API_NAME = 'boya-duy-soyle-api';
const WEB_URL = 'https://billowing-art-1395.evren-zak.workers.dev';
const API_URL = `https://${API_NAME}.evren-zak.workers.dev`;

const wr = (a, cwd = SRV, quiet) => {
  const r = spawnSync('npx', ['wrangler', ...a], { cwd, encoding: 'utf8', env: { ...process.env, WRANGLER_SEND_METRICS: 'false' } });
  const out = (r.stdout || '') + (r.stderr || '');
  if (r.status !== 0) { console.error(out); throw new Error('wrangler ' + a.join(' ') + ' başarısız'); }
  if (!quiet) console.log(out.split('\n').filter(l => l.trim() && !/Proxy environment|WARNING/.test(l)).join('\n'));
  return quiet ? (r.stdout || '') : out;
};
const say = (...m) => console.log(...m);
const head = t => say('\n━━ ' + t);
if (!process.env.CLOUDFLARE_API_TOKEN && step !== 'ses') { console.error('CLOUDFLARE_API_TOKEN gerekli.'); process.exit(1); }

async function sunucu() {
  head('Hesap sunucusu');
  const list = JSON.parse(wr(['d1', 'list', '--json'], SRV, true).replace(/^[^\[]*/s, '').replace(/\][^\]]*$/s, ']'));
  const db = list.find(d => d.name === DB_NAME);
  const toml = fs.readFileSync(path.join(SRV, 'wrangler.toml'), 'utf8');
  say(`Veritabanı "${DB_NAME}": ${db ? 'var (' + db.uuid + ')' : 'yok → oluşturulacak'}`);
  say(`Sunucu: ${API_NAME} → ${API_URL}`);
  say(`İzinli site: ${WEB_URL} (mağaza uygulaması her zaman izinli)`);
  say(`E-posta (şifre sıfırlama): ${process.env.RESEND_API_KEY ? 'Resend anahtarı verilecek' : 'kurulmayacak → sıfırlama isteği "şu an kullanılamıyor" der'}`);
  if (!GO) {
    say('\nKuru deneme (hiçbir şey yüklenmez):');
    wr(['deploy', '--dry-run', '--outdir', path.join(ROOT, 'dist-sunucu-deneme')]);
    say('\nYayınlamak için: node tools/canliya-al.mjs sunucu --onay'); return;
  }
  let id = db && db.uuid;
  if (!id) { const out = wr(['d1', 'create', DB_NAME]); id = (out.match(/database_id\s*=\s*"([0-9a-f-]{36})"/) || out.match(/"database_id":\s*"([0-9a-f-]{36})"/) || [])[1]; if (!id) throw new Error('veritabanı kimliği okunamadı'); }
  fs.writeFileSync(path.join(SRV, 'wrangler.toml'), toml
    .replace(/database_name = ".*"/, `database_name = "${DB_NAME}"`)
    .replace(/database_id = ".*"/, `database_id = "${id}"`)
    .replace(/ALLOWED_ORIGINS = ".*"/, `ALLOWED_ORIGINS = "${WEB_URL}"`));
  wr(['d1', 'execute', DB_NAME, '--remote', '--file', 'schema.sql', '-y']);
  if (process.env.RESEND_API_KEY) spawnSync('npx', ['wrangler', 'secret', 'put', 'RESEND_API_KEY'], { cwd: SRV, input: process.env.RESEND_API_KEY, encoding: 'utf8' });
  wr(['deploy']);
  await canliDene();
}

// Canlı sunucuda deneme hesabı aç, kullan ve sil (iz bırakmaz)
async function canliDene() {
  head('Canlı deneme');
  for (let i = 0; i < 20; i++) { try { const r = await fetch(API_URL + '/api/me'); if (r.status === 401) break; } catch (e) {} await new Promise(r => setTimeout(r, 1500)); }
  const call = async (m, p, b, tok) => { const t0 = Date.now(); const r = await fetch(API_URL + p, { method: m, headers: Object.assign({ 'Content-Type': 'application/json', Origin: WEB_URL }, tok ? { Authorization: 'Bearer ' + tok } : {}), body: b ? JSON.stringify(b) : undefined }); let d = {}; try { d = await r.json(); } catch (e) {} return { s: r.status, d, ms: Date.now() - t0 }; };
  const mail = `canli-deneme-${Date.now()}@example.com`, pw = 'Deneme-' + Math.random().toString(36).slice(2);
  const tel = '050' + String(Date.now()).slice(-8);
  const steps = [];
  const reg = await call('POST', '/api/register', { name: 'Canlı Deneme', email: mail, phone: tel, password: pw, kvkk: true }); steps.push(['kayıt', reg.s === 201, reg]);
  const tok = reg.d.token;
  const lg = await call('POST', '/api/login', { id: mail, password: pw }); steps.push(['giriş', lg.s === 200, lg]);
  const sy = await call('PUT', '/api/sync', { items: [{ k: 'profiles', v: '[]', t: Date.now() }] }, tok); steps.push(['eşitleme', sy.s === 200, sy]);
  const ex = await call('GET', '/api/export', null, tok); steps.push(['dışa aktarma', ex.s === 200, ex]);
  const del = await call('DELETE', '/api/account', { password: pw }, tok); steps.push(['silme', del.s === 200, del]);
  for (const [n, ok, r] of steps) say(`${ok ? '✓' : '✗'} ${n} (${r.ms} ms)${ok ? '' : ' → ' + r.s + ' ' + JSON.stringify(r.d)}`);
  if (steps.some(s => !s[1])) {
    if (steps.some(s => s[2].s === 503 || /1102|exceeded/i.test(JSON.stringify(s[2].d)))) say('İşlemci sınırı aşılıyor olabilir: server/wrangler.toml [vars] içine PBKDF2_ITER = "50000" ekleyip tekrar yayınlayın.');
    process.exitCode = 1; return;
  }
  say(`\nSunucu canlıda: ${API_URL}\nUygulamada hesapları açmak için: node tools/canliya-al.mjs web --onay --hesap-acik`);
}

function web() {
  head('Web uygulaması');
  const live = spawnSync('curl', ['-s', '-m', '10', WEB_URL + '/'], { encoding: 'utf8' }).stdout || '';
  const cur = (live.match(/bds-build" content="([^"]+)/) || [])[1];
  const ver = (fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').match(/bds-build" content="([^"]+)/) || [])[1];
  const acik = args.includes('--hesap-acik');
  say(`Adres: ${WEB_URL}`);
  say(`Yayındaki sürüm: ${cur || '?'} → yeni sürüm: ${ver}`);
  say(`Hesaplar: ${acik ? 'AÇIK (config.js → ' + API_URL + ')' : 'kapalı (uygulama hesapsız çalışır)'}`);
  const cfgPath = path.join(ROOT, 'config.js'), cfg0 = fs.readFileSync(cfgPath, 'utf8');
  const cfg = cfg0.replace(/^window\.BDS_API\s*=\s*'[^']*'/m, `window.BDS_API = '${acik ? API_URL : ''}'`);
  fs.writeFileSync(cfgPath, cfg);
  try {
    execFileSync('node', ['tools/build.mjs'], { cwd: ROOT, stdio: 'inherit' });
    const t = spawnSync('node', ['tests/smoke.cjs', 'dist'], { cwd: ROOT, encoding: 'utf8' });
    say((t.stdout || '').trim().split('\n').pop()); if (t.status !== 0) throw new Error('yayın paketi testi geçmedi; yayınlanmadı');
    if (!GO) { wr(['deploy', '--dry-run'], WEB); say('\nYayınlamak için: node tools/canliya-al.mjs web --onay' + (acik ? ' --hesap-acik' : '')); return; }
    wr(['deploy'], WEB);
    const after = spawnSync('curl', ['-s', '-m', '10', WEB_URL + '/?v=' + Date.now()], { encoding: 'utf8' }).stdout || '';
    say((after.includes(ver) ? '✓ yayında: ' : '✗ henüz görünmüyor: ') + ver);
  } finally { if (!GO) fs.writeFileSync(cfgPath, cfg0); }
}

function ses() {
  head('Gerçek sesler');
  execFileSync('node', ['tools/ses-listesi.mjs'], { cwd: ROOT, stdio: 'inherit' });
  execFileSync('node', ['tools/ses-uret.mjs', '--deneme'], { cwd: ROOT, stdio: 'inherit' });
  say('\nÜretmek için servis ve anahtarı verin (README → Gerçek sesler), sonra: node tools/canliya-al.mjs web --onay');
}

try {
  if (step === 'sunucu') await sunucu();
  else if (step === 'web') web();
  else if (step === 'ses') ses();
  else if (step === 'dene') await canliDene();
  else say('Kullanım: node tools/canliya-al.mjs sunucu|web|ses [--onay] [--hesap-acik]');
} catch (e) { console.error('\n✗ ' + e.message); process.exit(1); }
