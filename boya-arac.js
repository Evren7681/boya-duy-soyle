'use strict';
// Boyama araçları (window.PaintKit): yaşa göre araç seti, geri alma geçmişi, "yakına dokunsa da boyar" bölge arama.
// Saf mantık; ekrana dokunmaz, testlerde tarayıcısız denenebilir.
(function () {
  // Yaşa göre araçlar (Sprint 1, onaylı plan): 3–4 yaşta büyük renkler ve 96 px'lik üç araç: Geri al, Silgi ve basılı tutunca
  // silen "Baştan". Damga ve dokulu boya 5 yaştan itibaren. Dar telefonda 96 px'lik ikiden fazla araç Bitti'nin yanına sığmadığı için
  // orada Baştan gizlenir (styles.css); Geri al her adımı tek tek geri aldığı için işini görür.
  const tools = age => {
    const mini = age <= 4;
    return { undo: true, erase: true, clear: true, stamp: !mini, texture: !mini, holdClear: mini, custom: !mini, big: mini, drag: mini, near: mini ? 16 : 8 };
  };

  // Geri alma geçmişi: her resim için ayrı, en fazla 30 adım. Kayıt = o anki dolguların kopyası.
  function hist(max = 30) {
    const H = {};
    return {
      push(id, fills) { const L = H[id] = H[id] || []; const s = JSON.stringify(fills || {}); if (L[L.length - 1] === s) return L.length; L.push(s); if (L.length > max) L.shift(); return L.length; },
      undo(id) { const L = H[id]; if (!L || !L.length) return null; return JSON.parse(L.pop()); },
      size(id) { return (H[id] || []).length; },
      reset(id) { if (id == null) { for (const k of Object.keys(H)) delete H[k]; } else delete H[id]; },
    };
  }

  // Parmağın tam altında bölge yoksa (çizginin üstüne ya da hemen yanına dokunduysa) çevresindeki halkalarda arar.
  // hit(x,y) → bölge ya da null. En yakın halkadaki ilk bölge döner.
  function near(hit, x, y, r = 16) {
    const h0 = hit(x, y); if (h0) return h0;
    for (const d of [r * 0.4, r * 0.7, r]) for (let a = 0; a < 8; a++) {
      const t = a * Math.PI / 4, h = hit(x + Math.cos(t) * d, y + Math.sin(t) * d); if (h) return h;
    }
    return null;
  }

  // Sürükleyerek boyama: bir sürüklemede aynı bölge bir kez boyanır; renk aynıysa hiç dokunulmaz.
  function stroke() {
    const seen = new Set();
    return { take(key, already) { if (seen.has(key) || already) return false; seen.add(key); return true; }, count: () => seen.size };
  }

  window.PaintKit = { tools, hist, near, stroke, HOLD_MS: 800 };
})();
