// Testler için küçük yerel sunucu: start() adresi döndürür, stop() kapatır.
const http=require('http'),fs=require('fs'),path=require('path');
// İsteğe bağlı: node tests/smoke.cjs dist  → yayın paketini test eder
// Sprint 22: BDS_DIST=1 bütün testleri yayın paketi (dist/) üzerinde çalıştırır (app.js bölünmüş hâli)
const ROOT=path.join(__dirname,'..',process.argv[2]==='dist'||process.env.BDS_DIST==='1'?'dist':'');
const TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/manifest+json','.mp3':'audio/mpeg','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml','.jpg':'image/jpeg'};
// Saat sabitleme (Sprint 5): testler gece ya da akşam koşunca "sakin mod / uyku saati" devreye girip yanlış hata veriyordu.
// Tarayıcı ve test süreci, yerel saatin şu an öğlen (12:xx) olduğu bir saat dilimine alınır; saat yine akar. Belirli bir saat isteyen
// testler page.clock.install kullanır (tests/s5-ortak.cjs). Kapatmak için: BDS_SAAT=gercek.
if(process.env.BDS_SAAT!=='gercek'){const off=12-new Date().getUTCHours();process.env.TZ=off===0?'Etc/GMT':'Etc/GMT'+(off>0?'-'+off:'+'+(-off))}
let server;
exports.start=()=>new Promise(r=>{server=http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split('?')[0]);if(p==='/')p='/index.html';
  const f=path.join(ROOT,p);if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end()}
  res.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)});
  server.listen(0,()=>r(`http://localhost:${server.address().port}/`))});
exports.stop=()=>server&&server.close();
