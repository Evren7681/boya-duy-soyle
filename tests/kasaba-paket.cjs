// Paket 1 + Paket 2 entegrasyonu (src/assets-pack → paket.js + kitap.js + app.js köprüleri):
// Yaşayan Kasaba haritası (5 durak, 6 sır noktası, 4 atmosfer, bahçede boyalı dostlar), 10 pozlu Umi + P.boboAcc,
// 15 resimli kitap şablonu (3–4 yaşta detail → basic birleşir), 5 dokulu fırça + Sprint 2'nin 3 sihirli fırçası (boyama + Serbest Çiz, minAge),
// Magic Loop: mor + sarı fil → teraryum çayırı, kasaba bahçesi, Sanat Müzesi; dokununca doğal İngilizce övgü.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
  // ---- saf: paket.js (klasik betik) + kitap.js ----
  {const c={window:{},console,document:{documentElement:{dataset:{}}}};vm.createContext(c);vm.runInContext(R('paket.js'),c);
    const W=c.window;for(const k of ['BDS_THEME_TOKENS','BDS_BOBO_CHARACTER','BDS_TOWN_MAP_CONFIG','BDS_BRUSH_TEXTURES','BDS_COLORING_TEMPLATES','BDS_MAGIC_LOOP','BDS_TERRARIUM_CONFIG','BDS_SCENES'])if(!W[k])fail('paket.js: '+k+' yok');
    if(W.BDS_BOBO_CHARACTER.BOBO_POSES.length!==10)fail('Umi 10 poz değil');if(W.BDS_BOBO_CHARACTER.BOBO_ACCESSORIES.filter(a=>a.id!=='none').length!==8)fail('Umi 8 aksesuar değil');
    if(W.BDS_COLORING_TEMPLATES.COLORING_TEMPLATES.length!==15)fail('15 şablon yok');
    const T=W.BDS_THEME_TOKENS;if(T.resolveAtmosphere({timePart:'morning',sunPhase:'high'}).id!=='morning'||T.resolveAtmosphere({timePart:'day',sunPhase:'set'}).id!=='sunset'||T.resolveAtmosphere({timePart:'day',sunPhase:'done'}).id!=='night')fail('atmosfer eşlemesi');
    // kaynak değişince paket.js yeniden üretilmeli
    const src=R('src/assets-pack/paket-2-magic-loop/coloring-templates.js').match(/wordEn: '([^']+)'/g).length;if(src!==15)fail('kaynak şablon sayısı '+src);
    vm.runInContext(R('data.js')+';'+R('data2.js')+';'+R('data3.js')+';'+R('data4.js')+';window.PICS=PICS;window.GROUPS=GROUPS;window.AGEP=AGEP;window.THEMES=THEMES;',c);vm.runInContext(R('kitap.js'),c);
    const pk=W.PICS.filter(p=>/^pk_/.test(p.id));if(pk.length!==15)fail('PICS\'e 15 şablon eklenmedi: '+pk.length);
    if(!W.GROUPS.some(g=>g.id==='g_book'&&g.subs.length===3))fail('Resimli Kitap grubu yok');
    if(!W.AGEP[3].subs.includes('pk_friends'))fail('3 yaş Canlı Dostlar alt başlığını görmüyor');
    const K=W.Kitap,cat=K.tplOf('pk_cat'),keys=s=>new Set([...s.matchAll(/data-k="(\w+)"/g)].map(m=>m[1])).size;
    if(keys(K.svgFor(cat,false))!==8||keys(K.svgFor(cat,true))!==5)fail('3–4 yaş sadeleşmesi: '+keys(K.svgFor(cat,false))+' → '+keys(K.svgFor(cat,true)));
    if(K.root(cat,'cat_bell')!=='cat_body')fail('mergeInto zinciri basic bölgeye inmiyor');
    const M=W.BDS_MAGIC_LOOP,pr=M.generateNaturalPraise({wordEn:'elephant',wordTr:'fil',dominantColors:['purple','yellow'],age:6});if(pr.en!=='A purple and yellow elephant! What a happy elephant!')fail('övgü: '+pr.en)}
  const U=await srv.start();const b=await chromium.launch();
  const T='show,openPic,openDraw,renderWorld,mlLoad,boboPose,boboHtml,applyAgeLook,prof,day,terList:()=>renderTerrarium.list,get P(){return P},get scr(){return scr}';
  const start=async(age,o={})=>{const p=await b.newPage({viewport:o.vp||{width:390,height:844}});p.on('pageerror',e=>fail(`JS (${age}): `+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|Failed to load resource/.test(m.text()))fail(`konsol (${age}): `+m.text())});
    if(o.time)await p.clock.install({time:new Date(o.time)});
    // Paket 1 haritası (Paket 02 yokken yedek) sınanır; yeni harita tests/kod-paketleri.cjs'te
    await p.addInitScript(()=>{Object.defineProperty(window,'BDS_TOWN_PACK02',{configurable:true,get(){},set(){}})});
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss){const sp=ss.speak.bind(ss);ss.speak=u=>{window.__said.push(u.text);try{sp(u)}catch(e){}}}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,`;window.__t={${T}}}`);r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');
    if(o.time)await p.clock.runFor(1500);else await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await p.waitForTimeout(500);
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));return p};
  const said=p=>p.evaluate(()=>window.__said.join(' | '));
  const wait=(p,ms)=>p.waitForTimeout(ms);
  // svg (400'lük şablon) noktasını ekrana çevirip dokun
  const tapAt=async(p,x,y)=>{const q=await p.evaluate(([x,y])=>{const sv=document.querySelector('#page svg.fbot')||document.querySelector('#page svg'),g=sv.querySelector('.r');const m=g.getScreenCTM(),pt=sv.createSVGPoint();pt.x=x*.75;pt.y=y*.75;const s=pt.matrixTransform(m);return [s.x,s.y]},[x,y]);await p.mouse.click(q[0],q[1]);await wait(p,120)};
  const pickCol=(p,en)=>p.click(`#pal button[aria-label="${en}"]`);

  // ---- 1) 6 yaş: kasaba, tabelalar, duraklar, sır, atmosfer, Umi aksesuarı ----
  {const p=await start(6,{time:'2026-12-16T18:40:00'});
    if(!await p.$('#wMap #twIn svg.tw-svg'))fail('kasaba haritası yok');
    const lm=await p.$$eval('#wMap [data-wm]',x=>x.map(b=>b.dataset.wm).join());if(lm!=='atelier,tales,values,games,album')fail('5 durak: '+lm);
    if(await p.$$eval('#wMap [data-spot]',x=>x.length)!==6)fail('6 sır noktası yok');
    if(!await p.isVisible('#wMap [data-wm="values"] b'))fail('6 yaşta tabela görünmüyor');
    const lb=await p.textContent('#wMap [data-wm="atelier"] b');if(!/Boya Atölyesi/.test(lb)||!/Paint Atelier/.test(lb))fail('çift dilli tabela: '+lb);
    const sc=await p.$eval('#wTown',e=>[e.scrollWidth,e.clientWidth]);if(sc[0]<=sc[1]+50)fail('harita yatay kaydırılamıyor: '+sc);
    // akşam: Gün Batımı atmosferi, ay/ateşböceği katmanları açık
    const atm=await p.evaluate(()=>{const m=document.getElementById('wMap'),g=q=>+m.querySelector(q).getAttribute('opacity');return {id:m.dataset.atm,moon:g('#layer-moon-stars'),ff:g('#layer-fireflies'),lan:g('#layer-lantern-glow'),sky:m.style.getPropertyValue('--bds-sky-top'),cx:+m.querySelector('#town-sun-disc').getAttribute('cx')}});
    if(atm.id!=='sunset'||atm.moon!==.35||atm.ff!==.45||atm.lan!==.78||atm.sky!=='#6A67A8'||atm.cx!==1365)fail('akşam atmosferi: '+JSON.stringify(atm));
    // oyun güneşi bitti → Gece + uyuyan Umi
    const lim0=await p.evaluate(()=>__t.P.limit);await p.evaluate(()=>{__t.P.limit=10;__t.day().sec=10*60;__t.renderWorld()});const n=await p.evaluate(()=>[document.getElementById('wMap').dataset.atm,+document.querySelector('#layer-fireflies').getAttribute('opacity'),__t.boboPose()]);
    if(n[0]!=='night'||n[1]!==1||n[2]!=='sleeping_blanket')fail('gece atmosferi/uyuyan Umi: '+n);
    await p.evaluate(()=>{__t.day().sec=10*60-60});if(await p.evaluate(()=>__t.boboPose())!=='sleepy_yawn')fail('güneş batarken Umi esnemiyor');
    await p.evaluate(l=>{__t.P.limit=l;__t.day().sec=0;__t.renderWorld()},lim0);
    // sır noktası
    await p.clock.runFor(1200);await p.evaluate(()=>{window.__said.length=0});const spId=await p.$eval('#wMap [data-spot]:not([hidden])',e=>e.dataset.spot);await p.$eval(`#wMap [data-spot="${spId}"]`,e=>e.click());await p.clock.runFor(300);
    const rev=await p.evaluate(id=>BDS_TOWN_MAP_CONFIG.TOWN_SECRET_SPOTS.find(x=>x.id===id).enReveal,spId);
    for(let i=0;i<15&&!(await said(p)).includes(rev);i++){await p.clock.runFor(300);await p.waitForTimeout(50)}
    if(!await p.$('#twIn .tw-pop svg'))fail('sır noktasında sürpriz görsel çıkmadı');if(!(await said(p)).includes(rev))fail('sır cümlesi söylenmedi: '+await said(p));
    // günün gizli buluntusu bir sır noktasına saklanınca o noktanın düğmesi gizlenir, çakışma olmaz
    if(await p.$('#wmSec')&&await p.$$eval('#wMap [data-spot][hidden]',x=>x.length)!==1)fail('gizli buluntu ile sır noktası çakışıyor');
    // Umi: yeni karakter + aksesuar yuvası; dolaptan aksesuar
    if(!await p.$('#wmBobo svg [data-slot="head"], #wmBobo svg.bobo3d'))fail('haritadaki Umi yeni karakter değil (5 yuvalı Paket 01)');/* 2026-12-28: 3D Umi de yeni karakter; aksesuar takılınca 5 yuvalı çizime döner */
    await p.$eval('#jrDolap',e=>e.click());await p.clock.runFor(300);if(await p.$$eval('#jrBox [data-b01]',x=>x.length)!==14)fail('dolapta 12 paket eşyası + sihirbaz şapkası + güneş gözlüğü yok');
    {const cols=await p.$$eval('#jrBox [data-b01]',x=>[new Set(x.map(e=>Math.round(e.getBoundingClientRect().left))).size,Math.min(...x.map(e=>e.getBoundingClientRect().width))]);if(cols[0]<3)fail(`eşyalar yan yana değil (${cols[0]} sütun)`);if(cols[1]<48)fail('eşya kartı 48px altında')}
    await p.$eval('#jrBox [data-b01="wizard_hat"]',e=>e.click());await p.clock.runFor(100);if(await p.evaluate(()=>(__t.P.bobo01||{}).head)!=='wizard_hat')fail('sihirbaz şapkası saklanmadı');
    if(!(await p.evaluate(()=>!!document.querySelector('#wmBobo [data-slot="head"] .bw-wizard'))))fail('haritadaki Umi sihirbaz şapkası takmadı');
    await p.evaluate(()=>document.getElementById('jrDlg').classList.remove('on'));
    // duraklar ekranları açar
    for(const [k,s] of [['album','album'],['atelier','atelier'],['values','values']]){await p.evaluate(()=>__t.show('journey',{tab:1}));await p.clock.runFor(300);await p.$eval(`#wMap [data-wm="${k}"]`,e=>e.click());await p.clock.runFor(900);if(await p.evaluate(()=>__t.scr)!==s)fail(`${k} durağı ${s} açmadı`)}
    await p.close()}
  // ---- 2) 3 yaş: tabelasız harita, atölyeden başlar, iki dokunuş; sade bölgeler; 3 doku ----
  {const p=await start(3);
    if(await p.isVisible('#wMap [data-wm="atelier"] b'))fail('3 yaşta tabela görünüyor');
    const st=await p.evaluate(()=>{const r=document.getElementById('wTown'),a=document.querySelector('#wMap [data-wm="atelier"]').getBoundingClientRect(),b=r.getBoundingClientRect();return a.left>=b.left-5&&a.right<=b.right+5});if(!st)fail('3 yaşta harita atölyede başlamıyor');
    if(await p.$eval('#wMap [data-spot]:not([hidden])',e=>e.getBoundingClientRect().width)<60)fail('3 yaşta sır noktası küçük');
    await p.click('#wMap [data-wm="atelier"]',{force:true});await wait(p,300);if(await p.evaluate(()=>__t.scr)!=='journey')fail('3 yaşta ilk dokunuş hemen açtı');
    await p.click('#wMap [data-wm="atelier"]',{force:true});await wait(p,900);if(await p.evaluate(()=>__t.scr)!=='atelier')fail('3 yaşta ikinci dokunuş atölyeyi açmadı');
    await p.evaluate(()=>__t.openPic('pk_cat'));await wait(p,300);
    const k3=await p.$$eval('#page .r',a=>new Set(a.map(x=>x.dataset.k)).size);if(k3!==5)fail('3 yaşta kedi 5 bölge değil: '+k3);
    if(await p.isVisible('#pTex')||await p.isVisible('#pStamp'))fail('3 yaşta Doku/Damga görünüyor (Sprint 1: 5 yaştan itibaren)');
    // 4 yaş "karışık" (parmak tuvali) modunda da birleşik bölge: çıngırağa dokununca gövdenin tüm parçaları boyanır
    await p.evaluate(()=>{__t.prof().age=4;__t.applyAgeLook()});await p.evaluate(()=>__t.openPic('pk_cat'));await wait(p,300);
    if(!await p.$('#page .fpage'))fail('4 yaşta karışık mod beklenirdi');await pickCol(p,'blue');await tapAt(p,200,262);
    const mx=await p.$$eval('#page .fbot .r[data-k="cat_body"]',a=>a.map(x=>x.getAttribute('fill')));if(mx.length<3||mx.some(f=>f!=='#1e88e5'))fail('karışık modda birleşik bölge boyanmadı: '+mx);
    // yaş 6'ya geçiş: tabelalar gelir, bölgeler detaylanır
    await p.evaluate(()=>{__t.prof().age=6;__t.applyAgeLook();__t.show('journey',{tab:1});__t.renderWorld()});await wait(p,300);
    if(!await p.isVisible('#wMap [data-wm="atelier"] b'))fail('yaş 6\'ya geçince tabelalar gelmedi');
    await p.evaluate(()=>__t.openPic('pk_cat'));await wait(p,300);const k6=await p.$$eval('#page .r',a=>new Set(a.map(x=>x.dataset.k)).size);if(k6!==8)fail('6 yaşta kedi 8 bölge değil: '+k6);
    await p.click('#pTex');await wait(p,150);{const L=await p.$$eval('#pTexes [data-tx]',x=>x.map(b=>b.dataset.tx));if(L.length!==12||!['','crayon','watercolor','sparkle','polka','rainbow','st_glitter','st_rainbow','st_dots','st_stars','st_waves','st_hearts'].every(k=>L.includes(k)))fail('4+ yaşta 5 doku + 6 sihirli fırça yok: '+L)}
    await p.close()}
  // ---- 3) Magic Loop: mor + sarı fil → teraryum, kasaba bahçesi, müze; doğal övgü ----
  {const p=await start(6);
    await p.evaluate(()=>{__t.P.paintMode='tap'});await p.evaluate(()=>__t.openPic('pk_elephant'));await wait(p,400);
    await pickCol(p,'purple');for(const [x,y] of [[150,300],[200,150],[90,190]])await tapAt(p,x,y);
    await pickCol(p,'yellow');await tapAt(p,310,190);
    // doku: parıltı
    await p.click('#pTex');await p.click('#pTexes [data-tx="sparkle"]');await tapAt(p,200,80);await p.click('#pTex');
    const fill=await p.$eval('#page .r[data-k="ele_hat"]',e=>e.getAttribute('fill'));if(!/^url\(#/.test(fill))fail('dokulu boya bölgeye desen uygulamadı: '+fill);
    if(await p.evaluate(()=>((__t.P.fillT||{}).pk_elephant||{}).ele_hat)!=='sparkle')fail('doku saklanmadı');
    await p.evaluate(()=>{window.__said.length=0});await p.click('#cDone');await wait(p,5500);
    const L=await p.evaluate(()=>__t.mlLoad());const el=L.find(c=>c.wordEn==='elephant');
    if(!el)fail('fil paintedCreations\'a kaydedilmedi');else{
      if(el.dominantColors[0]!=='purple'||!el.dominantColors.includes('yellow'))fail('baskın renkler: '+el.dominantColors);
      if(!/^A purple and yellow elephant!/.test(el.praiseEn))fail('övgü: '+el.praiseEn);if(!/Mor ve sarı bir fil/.test(el.praiseTr))fail('Türkçe övgü: '+el.praiseTr);
      if(!/^data:image\/svg\+xml/.test(el.svgDataUrl)||!decodeURIComponent(el.svgDataUrl).includes('#8e24aa'))fail('eser görseli boyalı değil');
      if(!(await said(p)).includes(el.praiseEn))fail('bitişte övgü söylenmedi: '+await said(p));
      if(!(await p.evaluate(()=>Object.keys(localStorage).some(k=>/^bds_paintedCreations_v1_.+/.test(k)&&localStorage.getItem(k).includes('elephant')))))fail('ortak anahtar bds_paintedCreations_v1_<profil> yazılmadı')}
    // teraryum (İyilik Bahçesi)
    await p.click('#dTerra');await wait(p,700);if(await p.evaluate(()=>__t.scr)!=='values')fail('Teraryuma gönder İyilik Bahçesi\'ni açmadı');
    const tl=await p.evaluate(()=>(__t.terList()||[]).map(x=>[x.creation.wordEn,x.zone]));if(!tl.some(([w,z])=>w==='elephant'&&z==='meadow'))fail('fil teraryum çayırında değil: '+JSON.stringify(tl));
    if(!await p.$('#vTerra .ter-cr[data-ml="pc_pk_elephant"] image.cr-anim.cr-hop'))fail('teraryumda fil canlanmıyor');
    await p.evaluate(()=>{window.__said.length=0});await p.click('#vTerra .ter-cr[data-ml="pc_pk_elephant"]',{force:true});await wait(p,200);if(!/purple and yellow elephant/.test(await said(p)))fail('teraryumda dokununca övgü yok: '+await said(p));
    await p.click('#vTerra #care-watering-can',{force:true});await wait(p,300);if(!await p.$('#terrarium-bloom-layer .ter-bloom'))fail('sulama kabı çiçek büyütmedi');if(!/plants are growing/.test(await said(p)))fail('sulama cümlesi yok');
    await p.click('#vTerra #care-fruit-basket',{force:true});if(!await p.waitForSelector('#vTerra image.cr-jump',{state:'attached',timeout:1200}).catch(()=>null))fail('meyve sepeti canlıları zıplatmadı');
    await p.click('#vTerra #care-wind-chime',{force:true});await wait(p,250);if(!await p.$('#vTerra image.cr-dance'))fail('rüzgar çanı dans ettirmedi');
    // kasaba bahçesi
    await p.evaluate(()=>{__t.show('journey',{tab:1})});await wait(p,600);
    const im=await p.$('#garden-creatures-layer image.tw-cr');if(!im)fail('fil kasaba bahçesinde yok');else{
      const c=await p.evaluate(()=>{const e=document.querySelector('#garden-creatures-layer image.tw-cr');e.scrollIntoView({inline:'center',block:'center'});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});
      await p.evaluate(()=>{window.__said.length=0});await p.mouse.click(c[0],c[1]);await wait(p,200);if(!/Look! Your purple elephant!/.test(await said(p)))fail('bahçedeki file dokununca söylenmedi: '+await said(p))}
    // Sanat Müzesi
    // Sanat Müzesi ayrı şerit değil: duvarda 🌿 canlı eser; açınca övgü + Masala götür / Teraryum
    await p.evaluate(()=>__t.show('album',{tab:1}));await wait(p,400);if(await p.$('#mlMuseum'))fail('ayrı müze şeridi duruyor');
    const lv=await p.$('#myArt .awt.live');if(!lv)fail('fil duvarda canlı (🌿) değil');else{
      await p.evaluate(()=>{window.__said.length=0});await lv.click();await wait(p,600);if(!/purple and yellow elephant/.test(await said(p)))fail('canlı eserde övgü yok: '+await said(p));
      if(!await p.isVisible('#awTale')||!await p.isVisible('#awTerra'))fail('canlı eserde Masala götür / Teraryum yok');
      await p.click('#awTale');await wait(p,600);if(await p.evaluate(()=>__t.scr)!=='ptale')fail('Masala götür masalı açmadı')}
    // Serbest Çiz: doku kalemi + Umi Baksın teraryuma ekler
    await p.evaluate(()=>__t.openDraw('free'));await wait(p,400);await p.click('#dwTexB');await wait(p,150);
    {const L=await p.$$eval('#dwTexes [data-tx]',x=>x.map(b=>b.dataset.tx));if(L.length!==12||!['crayon','watercolor','sparkle','polka','rainbow','st_glitter','st_rainbow','st_dots','st_stars','st_waves','st_hearts'].every(k=>L.includes(k)))fail('serbest çizimde 5 doku + 6 sihirli fırça yok: '+L)}await p.click('#dwTexes [data-tx="polka"]');
    if(await p.evaluate(()=>window.__t&&document.querySelector('#dwTexB').classList.contains('sel'))!==true)fail('doku düğmesi seçili görünmüyor');
    const cb=await p.$eval('#dwC',e=>{e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]});
    await p.mouse.move(cb[0]+cb[2]*.2,cb[1]+cb[3]*.5);await p.mouse.down();for(let i=1;i<=10;i++)await p.mouse.move(cb[0]+cb[2]*(.2+i*.06),cb[1]+cb[3]*.5);await p.mouse.up();
    const ink=await p.$eval('#dwC',c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>0)n++;return n});if(ink<50)fail('dokulu kalem çizmedi');
    await p.click('#dwLook');await wait(p,2200);if(!(await p.evaluate(()=>__t.mlLoad().some(c=>/^pc_draw_/.test(c.id)))))fail('Umi Baksın çizimi teraryuma eklemedi');
    await p.close()}
  await b.close();srv.stop&&srv.stop();
  if(errs.length){console.error('✗ kasaba-paket:\n  '+errs.join('\n  '));process.exit(1)}
  console.log('✓ kasaba-paket: kasaba haritası, atmosfer, Umi pozları/aksesuar, 15 şablon, dokular, Magic Loop, teraryum, müze');process.exit(0)})();
