// Boya Duy Söyle — hesap ve eşitleme sunucusu (Cloudflare Workers + D1)
//
// Uygulama (app.js) bu uç noktaları kullanır; hepsi JSON alır ve döndürür, hata durumunda {message} döner:
//   POST   /api/register        {name,email,phone,password,kvkk,mkt}  → {token,user}
//   POST   /api/login           {id (e-posta ya da telefon),password}  → {token,user}
//   POST   /api/logout                                                 → {ok}
//   GET    /api/me                                                     → {user}
//   PUT    /api/me              {mkt}                                  → {user}
//   PUT    /api/sync            {items:[{k,v,t}]}                      → {items:[{k,v,t}]}  (sunucudaki tüm kayıtlar)
//   GET    /api/export                                                 → kullanıcının bütün verisi (KVKK md. 11)
//   DELETE /api/account         {password}                             → {ok}
//   POST   /api/reset/request   {email}                                → {ok}   (hesap olsun olmasın aynı yanıt)
//   POST   /api/reset/confirm   {email,code,password}                  → {token}
//
// Gizlilik: Çocuğun ses kayıtları, çizimleri ve fotoğrafları buraya hiç gelmez. Eşitlenen tek şey
// profil listesi ve profil ilerlemesidir (localStorage'daki bds_profiles ve bds_p_<id> anahtarları).
//
// Ortam değişkenleri (wrangler.toml [vars] ve gizli anahtarlar):
//   ALLOWED_ORIGINS  virgülle ayrılmış izinli adresler, ör. "https://boyaduysoyle.com,https://boya-duy-soyle.pages.dev"
//                    (mağaza uygulamasının adresleri capacitor://localhost ve https://localhost her zaman izinlidir)
//   MAIL_FROM        şifre sıfırlama e-postasının göndereni, ör. "Boya Duy Söyle <destek@boyaduysoyle.com>"
//   RESEND_API_KEY   (gizli) Resend e-posta servisinin anahtarı: `npx wrangler secret put RESEND_API_KEY`
//                    Tanımlı değilse kod e-postayla gönderilemez; geliştirme için DEV_SHOW_CODE=1 ile yanıtta döner.

const SESSION_DAYS = 60;
const PBKDF2_MAX = 100000;             // Workers'ın izin verdiği üst sınır
// Ücretsiz planda istek başına işlemci süresi kısıtlıdır; gerekirse PBKDF2_ITER ile düşürülür.
// Her kullanıcının tur sayısı kendi satırında saklanır, değer sonradan değişse de eski şifreler çalışır.
const iterOf = env => Math.min(PBKDF2_MAX, Math.max(10000, +env.PBKDF2_ITER || PBKDF2_MAX));
const MAX_ITEMS = 60;                  // bir eşitlemede en çok kayıt
const MAX_VALUE = 256 * 1024;          // bir kaydın en büyük boyutu (bayt)
const MAX_TOTAL = 4 * 1024 * 1024;     // bir hesabın toplam eşitleme verisi
const KEY_RE = /^(profiles|p_[A-Za-z0-9_-]{1,40})$/;
const APP_ORIGINS = ['capacitor://localhost', 'https://localhost', 'http://localhost'];

// ---------- yardımcılar ----------
const enc = new TextEncoder();
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const randHex = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha256 = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const now = () => Date.now();

async function hashPassword(pw, saltHex, iterations) {
  const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  const salt = new Uint8Array(saltHex.match(/../g).map(h => parseInt(h, 16)));
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, 256);
  return hex(bits);
}
// sabit süreli karşılaştırma
function same(a, b) { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }

const normMail = m => String(m || '').trim().toLowerCase();
const okMail = m => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m) && m.length <= 80;
// uygulamadaki normTel ile aynı: 05XXXXXXXXX
function normTel(t) { let d = String(t || '').replace(/\D/g, ''); if (d.startsWith('90') && d.length === 12) d = '0' + d.slice(2); if (d.length === 10 && d[0] === '5') d = '0' + d; return /^05\d{9}$/.test(d) ? d : ''; }

class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }
const fail = (status, message) => { throw new HttpError(status, message); };

function cors(req, env) {
  const origin = req.headers.get('Origin') || '';
  const allowed = String(env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean).concat(APP_ORIGINS);
  const h = { 'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type,Authorization', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' };
  if (allowed.includes(origin) || allowed.includes('*')) h['Access-Control-Allow-Origin'] = origin || '*';
  return h;
}
const json = (data, status, extra) => new Response(JSON.stringify(data), { status: status || 200, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, extra) });

async function body(req) {
  const t = await req.text();
  if (t.length > MAX_ITEMS * MAX_VALUE) fail(413, 'İstek çok büyük.');
  if (!t) return {};
  try { return JSON.parse(t); } catch { fail(400, 'Geçersiz istek.'); }
}

// ---------- hız sınırı (IP ya da hesap başına, kayan pencere) ----------
async function limit(env, key, max, windowMs) {
  const t = now(), since = t - windowMs;
  await env.DB.prepare('DELETE FROM attempts WHERE at < ?').bind(t - 24 * 3600e3).run();
  const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM attempts WHERE k = ? AND at > ?').bind(key, since).first();
  if (row.n >= max) fail(429, 'Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin.');
  await env.DB.prepare('INSERT INTO attempts (k, at) VALUES (?, ?)').bind(key, t).run();
}

// ---------- oturum ----------
async function newSession(env, userId) {
  const token = randHex(32);
  await env.DB.prepare('INSERT INTO sessions (token_hash, user_id, created, expires) VALUES (?, ?, ?, ?)')
    .bind(await sha256(token), userId, now(), now() + SESSION_DAYS * 864e5).run();
  return token;
}
async function auth(req, env) {
  const m = /^Bearer ([0-9a-f]{64})$/.exec(req.headers.get('Authorization') || '');
  if (!m) fail(401, 'Oturum açmanız gerekiyor.');
  const th = await sha256(m[1]);
  const row = await env.DB.prepare('SELECT s.user_id, s.expires, u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?').bind(th).first();
  if (!row || row.expires < now()) { if (row) await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(th).run(); fail(401, 'Oturumun süresi doldu; tekrar giriş yapın.'); }
  return { user: row, tokenHash: th };
}
const pubUser = u => ({ name: u.name, email: u.email, phone: u.phone, mkt: !!u.mkt, created: u.created });

// ---------- e-posta ----------
async function sendResetMail(env, to, code) {
  if (!env.RESEND_API_KEY) return false;
  const html = `<p>Merhaba,</p><p>Boya Duy Söyle şifrenizi sıfırlamak için kodunuz:</p><p style="font-size:28px;font-weight:bold;letter-spacing:6px">${code}</p><p>Kod 15 dakika geçerlidir. Bu isteği siz yapmadıysanız bu e-postayı yok sayabilirsiniz; şifreniz değişmez.</p>`;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.MAIL_FROM || 'Boya Duy Söyle <onboarding@resend.dev>', to: [to], subject: 'Şifre sıfırlama kodunuz: ' + code, html, text: `Şifre sıfırlama kodunuz: ${code} (15 dakika geçerli)` })
  });
  return r.ok;
}

// ---------- uç noktalar ----------
const routes = {
  async 'POST /api/register'(req, env, ip) {
    await limit(env, 'reg:' + ip, 10, 3600e3);
    const b = await body(req);
    const name = String(b.name || '').trim().slice(0, 40), email = normMail(b.email), phone = normTel(b.phone), pw = String(b.password || '');
    if (name.length < 2) fail(400, 'Lütfen adınızı yazın.');
    if (!okMail(email)) fail(400, 'E-posta adresi geçerli görünmüyor.');
    if (!phone) fail(400, 'Telefonu 05XX XXX XX XX biçiminde yazın.');
    if (pw.length < 8 || pw.length > 64) fail(400, 'Şifre en az 8 karakter olmalı.');
    if (b.kvkk !== true) fail(400, 'Devam etmek için aydınlatma metnini onaylayın.');
    const exists = await env.DB.prepare('SELECT id FROM users WHERE email = ? OR phone = ?').bind(email, phone).first();
    if (exists) fail(409, 'Bu e-posta ya da telefonla zaten bir hesap var. Giriş yapmayı deneyin.');
    const salt = randHex(16), t = now(), it = iterOf(env);
    const r = await env.DB.prepare('INSERT INTO users (name, email, phone, salt, pw_hash, iter, mkt, kvkk_at, mkt_at, created) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(name, email, phone, salt, await hashPassword(pw, salt, it), it, b.mkt ? 1 : 0, t, b.mkt ? t : null, t).run();
    const user = { name, email, phone, mkt: !!b.mkt, created: t };
    return json({ token: await newSession(env, r.meta.last_row_id), user }, 201);
  },

  async 'POST /api/login'(req, env, ip) {
    const b = await body(req);
    const id = String(b.id || '').trim().toLowerCase(), pw = String(b.password || '');
    await limit(env, 'login:' + ip, 20, 15 * 60e3);
    await limit(env, 'login:' + id, 8, 15 * 60e3);
    const tel = normTel(id);
    const u = await env.DB.prepare('SELECT * FROM users WHERE email = ? OR (? != \'\' AND phone = ?)').bind(id, tel, tel).first();
    // hesap yoksa da aynı sürede yanıt ver (hangi e-postaların kayıtlı olduğu anlaşılmasın)
    const h = await hashPassword(pw, u ? u.salt : '00'.repeat(16), u ? u.iter : iterOf(env));
    if (!u || !same(h, u.pw_hash)) fail(401, 'E-posta/telefon ya da şifre hatalı.');
    return json({ token: await newSession(env, u.id), user: pubUser(u) });
  },

  async 'POST /api/logout'(req, env) {
    const { tokenHash } = await auth(req, env);
    await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(tokenHash).run();
    return json({ ok: true });
  },

  async 'GET /api/me'(req, env) {
    const { user } = await auth(req, env);
    return json({ user: pubUser(user) });
  },

  async 'PUT /api/me'(req, env) {
    const { user } = await auth(req, env);
    const b = await body(req);
    if (typeof b.mkt === 'boolean') {
      await env.DB.prepare('UPDATE users SET mkt = ?, mkt_at = ? WHERE id = ?').bind(b.mkt ? 1 : 0, now(), user.id).run();
      user.mkt = b.mkt ? 1 : 0;
    }
    return json({ user: pubUser(user) });
  },

  async 'PUT /api/sync'(req, env) {
    const { user } = await auth(req, env);
    const b = await body(req);
    const items = Array.isArray(b.items) ? b.items : [];
    if (items.length > MAX_ITEMS) fail(413, 'Çok fazla kayıt.');
    for (const it of items) {
      if (!it || !KEY_RE.test(String(it.k)) || typeof it.v !== 'string' || !Number.isFinite(it.t)) fail(400, 'Geçersiz eşitleme kaydı.');
      if (it.v.length > MAX_VALUE) fail(413, 'Bir kayıt çok büyük.');
    }
    const cur = await env.DB.prepare('SELECT COALESCE(SUM(LENGTH(v)), 0) AS n FROM sync WHERE user_id = ?').bind(user.id).first();
    if (cur.n + items.reduce((s, it) => s + it.v.length, 0) > MAX_TOTAL * 2) fail(413, 'Eşitleme alanı doldu.');
    // en yeni zaman damgası kazanır
    const stmts = items.map(it => env.DB.prepare(
      'INSERT INTO sync (user_id, k, v, t) VALUES (?, ?, ?, ?) ON CONFLICT(user_id, k) DO UPDATE SET v = excluded.v, t = excluded.t WHERE excluded.t > sync.t'
    ).bind(user.id, it.k, it.v, Math.round(it.t)));
    if (stmts.length) await env.DB.batch(stmts);
    const all = await env.DB.prepare('SELECT k, v, t FROM sync WHERE user_id = ?').bind(user.id).all();
    return json({ items: all.results });
  },

  async 'GET /api/export'(req, env) {
    const { user } = await auth(req, env);
    const all = await env.DB.prepare('SELECT k, v, t FROM sync WHERE user_id = ?').bind(user.id).all();
    const data = {};
    for (const r of all.results) { try { data[r.k] = JSON.parse(r.v); } catch { data[r.k] = r.v; } }
    return json({
      exported: new Date().toISOString(),
      account: Object.assign(pubUser(user), { kvkk_onay: new Date(user.kvkk_at).toISOString(), ileti_izni_degisti: user.mkt_at ? new Date(user.mkt_at).toISOString() : null }),
      synced_data: data,
      not: 'Çocuğun ses kayıtları, çizimleri ve fotoğrafları sunucuda tutulmaz; yalnızca cihazınızdadır.'
    });
  },

  async 'DELETE /api/account'(req, env, ip) {
    const { user } = await auth(req, env);
    await limit(env, 'del:' + user.id, 5, 3600e3);
    const b = await body(req);
    if (!same(await hashPassword(String(b.password || ''), user.salt, user.iter), user.pw_hash)) fail(401, 'Şifre hatalı.');
    await env.DB.batch([
      env.DB.prepare('DELETE FROM sync WHERE user_id = ?').bind(user.id),
      env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(user.id),
      env.DB.prepare('DELETE FROM resets WHERE user_id = ?').bind(user.id),
      env.DB.prepare('DELETE FROM users WHERE id = ?').bind(user.id)
    ]);
    return json({ ok: true });
  },

  async 'POST /api/reset/request'(req, env, ip) {
    // e-posta servisi kurulmadıysa kod gönderilemez: gönderilmiş gibi yapmak yerine açıkça söyle
    if (!env.RESEND_API_KEY && env.DEV_SHOW_CODE !== '1') fail(503, 'Şifre sıfırlama şu an kullanılamıyor. Lütfen destek adresimize yazın.');
    await limit(env, 'rreq:' + ip, 10, 3600e3);
    const b = await body(req);
    const email = normMail(b.email);
    if (!okMail(email)) fail(400, 'E-posta adresi geçerli görünmüyor.');
    await limit(env, 'rreq:' + email, 3, 3600e3);
    const u = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
    const out = { ok: true };
    if (u) {
      const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, '0');
      await env.DB.prepare('DELETE FROM resets WHERE user_id = ?').bind(u.id).run();
      await env.DB.prepare('INSERT INTO resets (user_id, code_hash, expires, tries) VALUES (?, ?, ?, 0)').bind(u.id, await sha256(email + '|' + code), now() + 15 * 60e3).run();
      const sent = await sendResetMail(env, email, code);
      if (!sent && env.DEV_SHOW_CODE === '1') out.dev_code = code;
    }
    return json(out);
  },

  async 'POST /api/reset/confirm'(req, env, ip) {
    await limit(env, 'rconf:' + ip, 20, 3600e3);
    const b = await body(req);
    const email = normMail(b.email), code = String(b.code || ''), pw = String(b.password || '');
    if (!/^\d{6}$/.test(code)) fail(400, '6 haneli kodu yazın.');
    if (pw.length < 8 || pw.length > 64) fail(400, 'Şifre en az 8 karakter olmalı.');
    const row = await env.DB.prepare('SELECT r.*, u.salt FROM resets r JOIN users u ON u.id = r.user_id WHERE u.email = ?').bind(email).first();
    if (!row || row.expires < now() || row.tries >= 5) fail(400, 'Kod geçersiz ya da süresi dolmuş. Yeni kod isteyin.');
    if (!same(await sha256(email + '|' + code), row.code_hash)) {
      await env.DB.prepare('UPDATE resets SET tries = tries + 1 WHERE user_id = ?').bind(row.user_id).run();
      fail(400, 'Kod hatalı.');
    }
    const salt = randHex(16), it = iterOf(env);
    await env.DB.batch([
      env.DB.prepare('UPDATE users SET salt = ?, pw_hash = ?, iter = ? WHERE id = ?').bind(salt, await hashPassword(pw, salt, it), it, row.user_id),
      env.DB.prepare('DELETE FROM resets WHERE user_id = ?').bind(row.user_id),
      env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(row.user_id)   // diğer cihazlardaki oturumlar kapanır
    ]);
    return json({ token: await newSession(env, row.user_id) });
  }
};

export default {
  async fetch(req, env) {
    const h = cors(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    const url = new URL(req.url);
    const fn = routes[req.method + ' ' + url.pathname];
    if (!fn) return json({ message: 'Bulunamadı.' }, 404, h);
    const ip = req.headers.get('CF-Connecting-IP') || 'yerel';
    try {
      const r = await fn(req, env, ip);
      for (const [k, v] of Object.entries(h)) r.headers.set(k, v);
      return r;
    } catch (e) {
      if (e instanceof HttpError) return json({ message: e.message }, e.status, h);
      console.error(e);
      return json({ message: 'Sunucuda bir sorun oluştu. Lütfen tekrar deneyin.' }, 500, h);
    }
  }
};
