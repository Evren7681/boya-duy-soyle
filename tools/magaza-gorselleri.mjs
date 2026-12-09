// Mağaza ve web uygulaması ekran görüntülerini üretir → shots/ss-1..3.png (1080×1920)
// Uygulamanın gerçek ekranlarını çeker, başlık ve alt yazıyla birlikte telefon çerçevesine koyar.
//   node tools/magaza-gorselleri.mjs
import path from 'node:path';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const srv = require(path.join(ROOT, 'tests', 'serve.cjs'));

// sayılar içerikten gelir, elle güncellemek gerekmez
const ctx = { window: {}, document: {}, navigator: {}, console }; vm.createContext(ctx);
vm.runInContext(['data.js', 'data2.js', 'data3.js', 'data4.js'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n;\n') + ';this.n={p:PICS.length,t:THEMES.length,m:TALES.length};', ctx);
const N = ctx.n;

const SHOTS = [
  { file: 'ss-1.png', bg: ['#ffe082', '#fff8e1'], title: `${N.p} resim, ${N.t} kategori`, sub: 'Yaşa göre seçilmiş boyama sayfaları', scene: 'categories' },
  { file: 'ss-2.png', bg: ['#a7cbf7', '#e3effc'], title: 'Boyarken İngilizce', sub: 'Kelimeyi duy, harf harf kur, söyle', scene: 'color' },
  { file: 'ss-3.png', bg: ['#ffd0b0', '#fff3ea'], title: '3 yaştan 1. sınıfa', sub: 'Her yaşa ayrı dünya, ayrı hedefler', scene: 'home' }
];

const U = await srv.start();
const b = await chromium.launch();
const app = await b.newPage({ viewport: { width: 390, height: 760 }, deviceScaleFactor: 2 });
await app.route('**/app.js', async r => { const res = await r.fetch(); const t = (await res.text()).replace(/\}\s*$/, ';window.__t={show,openPic};window.__pick=[\'firefighter\',\'lion\',\'astronaut\',\'cat\'].find(id=>PICS.some(p=>p.id===id&&ageOK(p)));}'); r.fulfill({ response: res, body: t }); });
await app.goto(U);
await app.click('#wGuest'); await app.click('#wzBody [data-g="k"]'); await app.click('#wzBody [data-age="4"]'); await app.click('#wzBody [data-lv="1"]'); await app.fill('#wzName', 'Ela'); await app.click('#wzNext'); await app.click('#wzBody [data-m]'); await app.click('#wzOk'); await app.waitForTimeout(500);
if (await app.isVisible('#awGo')) await app.click('#awGo');
await app.evaluate(() => document.fonts.ready);

const grab = async scene => {
  await app.evaluate(() => window.scrollTo(0, 0));
  if (scene === 'home' || scene === 'categories') {
    await app.evaluate(() => window.__t.show('home')); await app.waitForTimeout(400);
    if (scene === 'categories') await app.evaluate(() => { const g = document.getElementById('tLeft'); const box = g && (g.closest('.card,.timer,.tbar') || g.parentElement); if (box) window.scrollTo(0, box.getBoundingClientRect().top + scrollY - 2); });
  } else {
    await app.evaluate(() => window.__t.openPic(window.__pick)); await app.waitForTimeout(500);
    // resmin bir kısmını boya: çocuk boyamaya başlamış gibi
    const pal = await app.$$('#color .pal button:not(.mcadd)');
    const regs = await app.$$('#page [data-k]');
    const plan = [[0, 0], [1, 2], [2, 3], [3, 4], [4, 1], [5, 0], [6, 2], [7, 5]];
    for (const [ri, ci] of plan) { if (!regs[ri] || !pal[ci]) continue; await pal[ci].click().catch(() => {}); await regs[ri].click({ force: true }).catch(() => {}); await app.waitForTimeout(120); }
    await app.waitForTimeout(600);
  }
  await app.waitForTimeout(300);
  return (await app.screenshot()).toString('base64');
};

const b64 = f => 'data:font/woff2;base64,' + fs.readFileSync(path.join(ROOT, 'fonts', f)).toString('base64');
const font = b64('fredoka-latin-ext.woff2'), font2 = b64('fredoka-latin.woff2');
const frame = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
for (const s of SHOTS) {
  const img = await grab(s.scene);
  await frame.setContent(`<!doctype html><meta charset="utf-8"><style>
    @font-face{font-family:F;src:url(${font2}) format('woff2');font-weight:300 700;unicode-range:U+0000-00FF,U+2000-206F}
    @font-face{font-family:F;src:url(${font}) format('woff2');font-weight:300 700}
    *{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;background:linear-gradient(180deg,${s.bg[0]},${s.bg[1]});font-family:F,sans-serif;color:#1f2a6b;display:flex;flex-direction:column;align-items:center;overflow:hidden}
    h1{margin-top:96px;font-size:92px;font-weight:700;letter-spacing:-1px;text-align:center;line-height:1.05;padding:0 60px}
    p{margin-top:22px;font-size:44px;font-weight:500;opacity:.8;text-align:center}
    .ph{margin-top:70px;width:820px;border-radius:72px;border:16px solid #1f2a6b;overflow:hidden;box-shadow:0 30px 80px rgba(31,42,107,.25);background:#fff}
    .ph img{display:block;width:100%}
  </style><h1>${s.title}</h1><p>${s.sub}</p><div class="ph"><img src="data:image/png;base64,${img}"></div>`);
  await frame.evaluate(() => document.fonts.ready); await frame.waitForTimeout(200);
  await frame.screenshot({ path: path.join(ROOT, 'shots', s.file) });
  console.log('shots/' + s.file + ' — ' + s.title);
}
await b.close(); srv.stop();
