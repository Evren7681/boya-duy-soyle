var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker.js
var SESSION_DAYS = 60;
var PBKDF2_ITER = 1e5;
var MAX_ITEMS = 60;
var MAX_VALUE = 256 * 1024;
var MAX_TOTAL = 4 * 1024 * 1024;
var KEY_RE = /^(profiles|p_[A-Za-z0-9_-]{1,40})$/;
var APP_ORIGINS = ["capacitor://localhost", "https://localhost", "http://localhost"];
var enc = new TextEncoder();
var hex = /* @__PURE__ */ __name((buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join(""), "hex");
var randHex = /* @__PURE__ */ __name((n) => hex(crypto.getRandomValues(new Uint8Array(n))), "randHex");
var sha256 = /* @__PURE__ */ __name(async (s) => hex(await crypto.subtle.digest("SHA-256", enc.encode(s))), "sha256");
var now = /* @__PURE__ */ __name(() => Date.now(), "now");
async function hashPassword(pw, saltHex) {
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const salt = new Uint8Array(saltHex.match(/../g).map((h) => parseInt(h, 16)));
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: PBKDF2_ITER }, key, 256);
  return hex(bits);
}
__name(hashPassword, "hashPassword");
function same(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
__name(same, "same");
var normMail = /* @__PURE__ */ __name((m) => String(m || "").trim().toLowerCase(), "normMail");
var okMail = /* @__PURE__ */ __name((m) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m) && m.length <= 80, "okMail");
function normTel(t) {
  let d = String(t || "").replace(/\D/g, "");
  if (d.startsWith("90") && d.length === 12) d = "0" + d.slice(2);
  if (d.length === 10 && d[0] === "5") d = "0" + d;
  return /^05\d{9}$/.test(d) ? d : "";
}
__name(normTel, "normTel");
var HttpError = class extends Error {
  static {
    __name(this, "HttpError");
  }
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
var fail = /* @__PURE__ */ __name((status, message) => {
  throw new HttpError(status, message);
}, "fail");
function cors(req, env) {
  const origin = req.headers.get("Origin") || "";
  const allowed = String(env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean).concat(APP_ORIGINS);
  const h = { "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS", "Access-Control-Allow-Headers": "Content-Type,Authorization", "Access-Control-Max-Age": "86400", "Vary": "Origin" };
  if (allowed.includes(origin) || allowed.includes("*")) h["Access-Control-Allow-Origin"] = origin || "*";
  return h;
}
__name(cors, "cors");
var json = /* @__PURE__ */ __name((data, status, extra) => new Response(JSON.stringify(data), { status: status || 200, headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, extra) }), "json");
async function body(req) {
  const t = await req.text();
  if (t.length > MAX_ITEMS * MAX_VALUE) fail(413, "\u0130stek \xE7ok b\xFCy\xFCk.");
  if (!t) return {};
  try {
    return JSON.parse(t);
  } catch {
    fail(400, "Ge\xE7ersiz istek.");
  }
}
__name(body, "body");
async function limit(env, key, max, windowMs) {
  const t = now(), since = t - windowMs;
  await env.DB.prepare("DELETE FROM attempts WHERE at < ?").bind(t - 24 * 36e5).run();
  const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM attempts WHERE k = ? AND at > ?").bind(key, since).first();
  if (row.n >= max) fail(429, "\xC7ok fazla deneme yap\u0131ld\u0131. L\xFCtfen biraz sonra tekrar deneyin.");
  await env.DB.prepare("INSERT INTO attempts (k, at) VALUES (?, ?)").bind(key, t).run();
}
__name(limit, "limit");
async function newSession(env, userId) {
  const token = randHex(32);
  await env.DB.prepare("INSERT INTO sessions (token_hash, user_id, created, expires) VALUES (?, ?, ?, ?)").bind(await sha256(token), userId, now(), now() + SESSION_DAYS * 864e5).run();
  return token;
}
__name(newSession, "newSession");
async function auth(req, env) {
  const m = /^Bearer ([0-9a-f]{64})$/.exec(req.headers.get("Authorization") || "");
  if (!m) fail(401, "Oturum a\xE7man\u0131z gerekiyor.");
  const th = await sha256(m[1]);
  const row = await env.DB.prepare("SELECT s.user_id, s.expires, u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?").bind(th).first();
  if (!row || row.expires < now()) {
    if (row) await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(th).run();
    fail(401, "Oturumun s\xFCresi doldu; tekrar giri\u015F yap\u0131n.");
  }
  return { user: row, tokenHash: th };
}
__name(auth, "auth");
var pubUser = /* @__PURE__ */ __name((u) => ({ name: u.name, email: u.email, phone: u.phone, mkt: !!u.mkt, created: u.created }), "pubUser");
async function sendResetMail(env, to, code) {
  if (!env.RESEND_API_KEY) return false;
  const html = `<p>Merhaba,</p><p>Boya Duy S\xF6yle \u015Fifrenizi s\u0131f\u0131rlamak i\xE7in kodunuz:</p><p style="font-size:28px;font-weight:bold;letter-spacing:6px">${code}</p><p>Kod 15 dakika ge\xE7erlidir. Bu iste\u011Fi siz yapmad\u0131ysan\u0131z bu e-postay\u0131 yok sayabilirsiniz; \u015Fifreniz de\u011Fi\u015Fmez.</p>`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.MAIL_FROM || "Boya Duy S\xF6yle <onboarding@resend.dev>", to: [to], subject: "\u015Eifre s\u0131f\u0131rlama kodunuz: " + code, html, text: `\u015Eifre s\u0131f\u0131rlama kodunuz: ${code} (15 dakika ge\xE7erli)` })
  });
  return r.ok;
}
__name(sendResetMail, "sendResetMail");
var routes = {
  async "POST /api/register"(req, env, ip) {
    await limit(env, "reg:" + ip, 10, 36e5);
    const b = await body(req);
    const name = String(b.name || "").trim().slice(0, 40), email = normMail(b.email), phone = normTel(b.phone), pw = String(b.password || "");
    if (name.length < 2) fail(400, "L\xFCtfen ad\u0131n\u0131z\u0131 yaz\u0131n.");
    if (!okMail(email)) fail(400, "E-posta adresi ge\xE7erli g\xF6r\xFCnm\xFCyor.");
    if (!phone) fail(400, "Telefonu 05XX XXX XX XX bi\xE7iminde yaz\u0131n.");
    if (pw.length < 8 || pw.length > 64) fail(400, "\u015Eifre en az 8 karakter olmal\u0131.");
    if (b.kvkk !== true) fail(400, "Devam etmek i\xE7in ayd\u0131nlatma metnini onaylay\u0131n.");
    const exists = await env.DB.prepare("SELECT id FROM users WHERE email = ? OR phone = ?").bind(email, phone).first();
    if (exists) fail(409, "Bu e-posta ya da telefonla zaten bir hesap var. Giri\u015F yapmay\u0131 deneyin.");
    const salt = randHex(16), t = now();
    const r = await env.DB.prepare("INSERT INTO users (name, email, phone, salt, pw_hash, mkt, kvkk_at, mkt_at, created) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(name, email, phone, salt, await hashPassword(pw, salt), b.mkt ? 1 : 0, t, b.mkt ? t : null, t).run();
    const user = { name, email, phone, mkt: !!b.mkt, created: t };
    return json({ token: await newSession(env, r.meta.last_row_id), user }, 201);
  },
  async "POST /api/login"(req, env, ip) {
    const b = await body(req);
    const id = String(b.id || "").trim().toLowerCase(), pw = String(b.password || "");
    await limit(env, "login:" + ip, 20, 15 * 6e4);
    await limit(env, "login:" + id, 8, 15 * 6e4);
    const tel = normTel(id);
    const u = await env.DB.prepare("SELECT * FROM users WHERE email = ? OR (? != '' AND phone = ?)").bind(id, tel, tel).first();
    const h = await hashPassword(pw, u ? u.salt : "00".repeat(16));
    if (!u || !same(h, u.pw_hash)) fail(401, "E-posta/telefon ya da \u015Fifre hatal\u0131.");
    return json({ token: await newSession(env, u.id), user: pubUser(u) });
  },
  async "POST /api/logout"(req, env) {
    const { tokenHash } = await auth(req, env);
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run();
    return json({ ok: true });
  },
  async "GET /api/me"(req, env) {
    const { user } = await auth(req, env);
    return json({ user: pubUser(user) });
  },
  async "PUT /api/me"(req, env) {
    const { user } = await auth(req, env);
    const b = await body(req);
    if (typeof b.mkt === "boolean") {
      await env.DB.prepare("UPDATE users SET mkt = ?, mkt_at = ? WHERE id = ?").bind(b.mkt ? 1 : 0, now(), user.id).run();
      user.mkt = b.mkt ? 1 : 0;
    }
    return json({ user: pubUser(user) });
  },
  async "PUT /api/sync"(req, env) {
    const { user } = await auth(req, env);
    const b = await body(req);
    const items = Array.isArray(b.items) ? b.items : [];
    if (items.length > MAX_ITEMS) fail(413, "\xC7ok fazla kay\u0131t.");
    for (const it of items) {
      if (!it || !KEY_RE.test(String(it.k)) || typeof it.v !== "string" || !Number.isFinite(it.t)) fail(400, "Ge\xE7ersiz e\u015Fitleme kayd\u0131.");
      if (it.v.length > MAX_VALUE) fail(413, "Bir kay\u0131t \xE7ok b\xFCy\xFCk.");
    }
    const cur = await env.DB.prepare("SELECT COALESCE(SUM(LENGTH(v)), 0) AS n FROM sync WHERE user_id = ?").bind(user.id).first();
    if (cur.n + items.reduce((s, it) => s + it.v.length, 0) > MAX_TOTAL * 2) fail(413, "E\u015Fitleme alan\u0131 doldu.");
    const stmts = items.map((it) => env.DB.prepare(
      "INSERT INTO sync (user_id, k, v, t) VALUES (?, ?, ?, ?) ON CONFLICT(user_id, k) DO UPDATE SET v = excluded.v, t = excluded.t WHERE excluded.t > sync.t"
    ).bind(user.id, it.k, it.v, Math.round(it.t)));
    if (stmts.length) await env.DB.batch(stmts);
    const all = await env.DB.prepare("SELECT k, v, t FROM sync WHERE user_id = ?").bind(user.id).all();
    return json({ items: all.results });
  },
  async "GET /api/export"(req, env) {
    const { user } = await auth(req, env);
    const all = await env.DB.prepare("SELECT k, v, t FROM sync WHERE user_id = ?").bind(user.id).all();
    const data = {};
    for (const r of all.results) {
      try {
        data[r.k] = JSON.parse(r.v);
      } catch {
        data[r.k] = r.v;
      }
    }
    return json({
      exported: (/* @__PURE__ */ new Date()).toISOString(),
      account: Object.assign(pubUser(user), { kvkk_onay: new Date(user.kvkk_at).toISOString(), ileti_izni_degisti: user.mkt_at ? new Date(user.mkt_at).toISOString() : null }),
      synced_data: data,
      not: "\xC7ocu\u011Fun ses kay\u0131tlar\u0131, \xE7izimleri ve foto\u011Fraflar\u0131 sunucuda tutulmaz; yaln\u0131zca cihaz\u0131n\u0131zdad\u0131r."
    });
  },
  async "DELETE /api/account"(req, env, ip) {
    const { user } = await auth(req, env);
    await limit(env, "del:" + user.id, 5, 36e5);
    const b = await body(req);
    if (!same(await hashPassword(String(b.password || ""), user.salt), user.pw_hash)) fail(401, "\u015Eifre hatal\u0131.");
    await env.DB.batch([
      env.DB.prepare("DELETE FROM sync WHERE user_id = ?").bind(user.id),
      env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(user.id),
      env.DB.prepare("DELETE FROM resets WHERE user_id = ?").bind(user.id),
      env.DB.prepare("DELETE FROM users WHERE id = ?").bind(user.id)
    ]);
    return json({ ok: true });
  },
  async "POST /api/reset/request"(req, env, ip) {
    await limit(env, "rreq:" + ip, 10, 36e5);
    const b = await body(req);
    const email = normMail(b.email);
    if (!okMail(email)) fail(400, "E-posta adresi ge\xE7erli g\xF6r\xFCnm\xFCyor.");
    await limit(env, "rreq:" + email, 3, 36e5);
    const u = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
    const out = { ok: true };
    if (u) {
      const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, "0");
      await env.DB.prepare("DELETE FROM resets WHERE user_id = ?").bind(u.id).run();
      await env.DB.prepare("INSERT INTO resets (user_id, code_hash, expires, tries) VALUES (?, ?, ?, 0)").bind(u.id, await sha256(email + "|" + code), now() + 15 * 6e4).run();
      const sent = await sendResetMail(env, email, code);
      if (!sent && env.DEV_SHOW_CODE === "1") out.dev_code = code;
    }
    return json(out);
  },
  async "POST /api/reset/confirm"(req, env, ip) {
    await limit(env, "rconf:" + ip, 20, 36e5);
    const b = await body(req);
    const email = normMail(b.email), code = String(b.code || ""), pw = String(b.password || "");
    if (!/^\d{6}$/.test(code)) fail(400, "6 haneli kodu yaz\u0131n.");
    if (pw.length < 8 || pw.length > 64) fail(400, "\u015Eifre en az 8 karakter olmal\u0131.");
    const row = await env.DB.prepare("SELECT r.*, u.salt FROM resets r JOIN users u ON u.id = r.user_id WHERE u.email = ?").bind(email).first();
    if (!row || row.expires < now() || row.tries >= 5) fail(400, "Kod ge\xE7ersiz ya da s\xFCresi dolmu\u015F. Yeni kod isteyin.");
    if (!same(await sha256(email + "|" + code), row.code_hash)) {
      await env.DB.prepare("UPDATE resets SET tries = tries + 1 WHERE user_id = ?").bind(row.user_id).run();
      fail(400, "Kod hatal\u0131.");
    }
    const salt = randHex(16);
    await env.DB.batch([
      env.DB.prepare("UPDATE users SET salt = ?, pw_hash = ? WHERE id = ?").bind(salt, await hashPassword(pw, salt), row.user_id),
      env.DB.prepare("DELETE FROM resets WHERE user_id = ?").bind(row.user_id),
      env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(row.user_id)
      // diğer cihazlardaki oturumlar kapanır
    ]);
    return json({ token: await newSession(env, row.user_id) });
  }
};
var worker_default = {
  async fetch(req, env) {
    const h = cors(req, env);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    const url = new URL(req.url);
    const fn = routes[req.method + " " + url.pathname];
    if (!fn) return json({ message: "Bulunamad\u0131." }, 404, h);
    const ip = req.headers.get("CF-Connecting-IP") || "yerel";
    try {
      const r = await fn(req, env, ip);
      for (const [k, v] of Object.entries(h)) r.headers.set(k, v);
      return r;
    } catch (e) {
      if (e instanceof HttpError) return json({ message: e.message }, e.status, h);
      console.error(e);
      return json({ message: "Sunucuda bir sorun olu\u015Ftu. L\xFCtfen tekrar deneyin." }, 500, h);
    }
  }
};

// ../node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    const body2 = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body2);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body2, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-avVDSU/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = worker_default;

// ../node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-avVDSU/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=worker.js.map
