-- Boya Duy Söyle hesap sunucusu — D1 şeması
-- Kurulum: npx wrangler d1 execute boya-duy-soyle --remote --file=server/schema.sql
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL UNIQUE,
  salt TEXT NOT NULL,
  pw_hash TEXT NOT NULL,
  iter INTEGER NOT NULL DEFAULT 100000,  -- PBKDF2 tur sayısı (kullanıcı başına)
  mkt INTEGER NOT NULL DEFAULT 0,   -- ticari ileti izni (İYS)
  kvkk_at INTEGER NOT NULL,         -- aydınlatma metni onay zamanı
  mkt_at INTEGER,                   -- ileti izninin son değiştiği zaman
  created INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,      -- jetonun kendisi değil SHA-256 özeti saklanır
  user_id INTEGER NOT NULL,
  created INTEGER NOT NULL,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);
CREATE TABLE IF NOT EXISTS sync (
  user_id INTEGER NOT NULL,
  k TEXT NOT NULL,
  v TEXT NOT NULL,
  t INTEGER NOT NULL,
  PRIMARY KEY (user_id, k)
);
CREATE TABLE IF NOT EXISTS resets (
  user_id INTEGER PRIMARY KEY,
  code_hash TEXT NOT NULL,
  expires INTEGER NOT NULL,
  tries INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS attempts (
  k TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS attempts_k ON attempts(k, at);
