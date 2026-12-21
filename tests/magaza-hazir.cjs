// Sprint 8 · Mağaza öncesi kontrol (docs/MAGAZA-HAZIRLIK.md): dış komut dosyası yok, analitik/reklam kitaplığı yok, gizlilik metni mikrofon ve
// cihazda saklamayı anlatıyor, çocuk ekranlarında dış bağlantı yok, bulut hesabı kapalı. Gizlilik metnindeki [yer tutucular] listelenir;
// MAGAZA=1 ile çalıştırılınca (mağaza paketi öncesi) yer tutucu kaldıysa hata verir.
const fs=require('fs'),path=require('path');const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const errs=[];const fail=m=>errs.push(m);
const idx=R('index.html'),pri=R('privacy.html'),cfg=R('config.js');
const ext=[...idx.matchAll(/<(script|link)\b[^>]*(src|href)="(https?:)?\/\/[^"]+"/g)].map(m=>m[0]);if(ext.length)fail('dış kaynak yükleniyor: '+ext.slice(0,3).join(' | '));
const JS=['app.js','kabuk.js','kayit.js','teraryum.js','index.html'].map(R).join('\n');
const bad=JS.match(/gtag\(|google-analytics|googletagmanager|firebase|facebook\.net|connect\.facebook|mixpanel|amplitude|sentry\.io|admob|adsbygoogle|doubleclick/i);if(bad)fail('analitik/reklam izi: '+bad[0]);
if(!/window\.BDS_API\s*=\s*''/.test(cfg))fail('bulut hesabı açık: Veri güvenliği formu güncellenmeli (docs/MAGAZA-HAZIRLIK.md)');
if(!/mikrofon/i.test(pri))fail('gizlilik metni mikrofonu anlatmıyor');if(!/cihaz/i.test(pri))fail('gizlilik metni cihazda saklamayı anlatmıyor');
// çocuk ekranlarında (KIDS) dış bağlantı yok: index.html'deki http bağlantıları yalnız ebeveyn bölümlerinde
const secs=[...idx.matchAll(/<section class="scr[^"]*" id="([^"]+)"[\s\S]*?<\/section>/g)];const ADULT=['parent','settings','gate','report','welcome','setup','wiz','who','privacy','aile','teacher','acc'];
for(const m of secs){if(ADULT.some(a=>m[1].includes(a)))continue;const h=m[0].match(/href="https?:[^"]+"/);if(h)fail(`çocuk ekranında dış bağlantı (#${m[1]}): ${h[0]}`)}
const ph=[...new Set([...pri.matchAll(/\[[^\]\n]{2,60}\]/g),...idx.matchAll(/\[(iletişim adresi|e-posta[^\]]*|adres|Ad soyad[^\]]*)\]/g)].map(m=>m[0]))];
if(ph.length){const t=`gizlilik metninde doldurulmamış ${ph.length} yer tutucu: ${ph.join(', ')}`;if(process.env.MAGAZA==='1')fail(t);else console.log('UYARI (mağaza öncesi doldurulmalı): '+t)}
if(errs.length){console.error('magaza-hazir: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('magaza-hazir: tamam');process.exit(0);
