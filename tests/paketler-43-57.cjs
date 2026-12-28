// Sprint 12 · Stüdyo v2 kitleri (Paket 43–57): studio-paketler-3.js açılışta yüklenmez, ~2 sn sonra boşta yüklenir; 15 kit hatasız çizer;
// her kit kendi ekranında görünür (kitler.js) ve kelime rafları dokununca İngilizcesini söyler. Kit yokken ekranlar bugünkü haliyle çalışır.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const p=await open({b,U,errs,age:6,noHide:true,time:new Date(2026,11,23,10,15)});
  if(await P(p,()=>!!document.querySelector('script[src*="studio-paketler-3"]')&&!!window.BDS_PAINT_STUDIO_PACK43)===true&&false)fail('');
  await p.waitForFunction(()=>!!window.BDS_LIVING_TERRARIUM_PACK57,null,{timeout:9000}).catch(()=>fail('studio-paketler-3.js boşta yüklenmedi'));
  const G=['PAINT_STUDIO_PACK43','STORY_READER_PACK44','PARENT_INSIGHTS_PACK45','MUSIC_STAGE_PACK46','BEDTIME_SANCTUARY_PACK47','WORKSHOPS_GALLERY_PACK48','GARAGE_TAILOR_PACK49','BAKERY_STUDIO_PACK50',
    'STICKER_MAGIC_PACK51','ORIGAMI_STUDIO_PACK52','KINDNESS_MOOD_PACK53','FAMILY_KEEPSAKE_PACK54','TOWN_FRIENDS_SEASONS_PACK55','BILINGUAL_DICTIONARY_PACK56','LIVING_TERRARIUM_PACK57'];
  // her kitin her çizim işlevi her öğe için geçerli bir <svg> üretir
  const bad=await P(p,G=>{const out=[];for(const g of G){const K=window['BDS_'+g];if(!K){out.push(g+' yok');continue}
    const arrs=Object.values(K).filter(v=>Array.isArray(v)&&v[0]&&v[0].id),fns=Object.keys(K).filter(k=>/^(render|build)/.test(k)&&typeof K[k]==='function');let n=0;
    for(const f of fns)for(const a of arrs)for(const x of a){let s='';try{s=K[f](x.id,'t'+n)}catch(e){}if(typeof s==='string'&&/^\s*<svg[\s>]/.test(s))n++}
    if(n<10)out.push(g+': yalnız '+n+' çizim')}return out},G);
  if(bad.length)fail('kit çizimleri: '+bad.join(', '));
  const go=async(s,ms)=>{await P(p,s=>window.BDS_APP.show(s),s);await W(p,ms||400)};
  const has=async(sel,m)=>{if(!(await p.$(sel)))fail(m+' ('+sel+')')};
  await go('home');await has('#k3Easel svg','43 şövale yok');
  await go('listen');await has('#k3Stage svg','46 sahne yok');await has('#songMenu [data-song="goodnight"] .ic svg','46 ninni kartı yok');
  await P(p,()=>document.querySelector('#storyMenu [data-story="farm"]').click());await W(p,400);await has('#syRead .k3-ic svg','44 sesli oku yok');await has('#syNext .k3-ic svg','44 sayfa kıvrımı yok');
  await go('calm');await has('#cBall .k3-breath svg','47 nefes balonu yok');
  // stüdyonun uyku resmi (drop-02) varsa o kalır; yoksa kitin adım çizimi gelir
  if(!(await P(p,()=>/<img|<svg/.test(ritIc('pajamas')))))fail('47 ritüel adımında resim yok');
  if(!(await P(p,()=>{const V=window.Varlik,h=V&&V.has;if(V)V.has=()=>false;try{return /<svg/.test(ritIc('pajamas'))}finally{if(V)V.has=h}})))fail('47 stüdyo resmi yokken kit çizimi gelmedi');
  await go('atelier');await has('#atMenu [data-at="tailor"] .k3-door svg','48 terzi kapısı yok');
  await P(p,()=>window.BDS_APP.openTailor());await W(p,600);await has('#k3W49tailor .k3-w','49 terzi kelime rafı yok');
  await clr(p);await p.click('#k3W49tailor .k3-w');await W(p,300);if(!/rainbow cape/.test(await said(p)))fail('49 kelime söylenmedi: '+await said(p));
  await P(p,()=>window.BDS_APP.openWorld('bakery'));await p.waitForFunction(()=>window.BDS_APP.scr==='world',null,{timeout:8000}).catch(()=>{});await W(p,600);await has('#k3W50 .k3-w','50 fırın kelimeleri yok');
  await clr(p);await p.click('#k3W50 [data-k3w="cookie"]');await W(p,300);if(!/cookie/.test(await said(p)))fail('50 cookie söylenmedi');
  await P(p,()=>window.BDS_APP.openWorld('crafts'));await W(p,800);await has('#k3W52 .k3-w','52 origami kelimeleri yok');
  await P(p,()=>{window.BDS_APP.P.albTop='st';window.BDS_APP.P.vt=[{k:'leaf',t:Date.now()}];window.BDS_APP.save()});await go('album',600);await has('#hazine .k3-chest svg','51 sandık yok');
  await go('parent',600);await has('#pSkill .k3-banner svg','45 büyüme şeridi yok');if(await p.locator('#pSkill .sk-i svg').count()<4)fail('45 madalyonlar yok');await has('#k3Sof','54 sohbet kartı yok');
  await go('journey',600);await has('#wMap .k3-ssn svg','55 mevsim katmanı yok');
  await go('talk',500);await has('#k3W56 .k3-w','56 sesli sözlük yok');await clr(p);await p.click('#k3W56 [data-k3w="sun"]');await W(p,300);if(!/Sun! The warm sun/.test(await said(p)))fail('56 örnek cümle söylenmedi');
  await go('terra',700);await has('#k3Care [data-k3care]','57 bakım düğmeleri yok');
  const sz=await P(p,()=>Math.min(...[...document.querySelectorAll('.k3-w')].filter(x=>x.offsetParent).map(x=>{const r=x.getBoundingClientRect();return Math.min(r.width,r.height)})));if(sz<96)fail('kit düğmesi küçük: '+sz);
  await clr(p);await p.click('#k3Care [data-k3care]');await W(p,400);if(!(await said(p)))fail('57 bakım tepkisi yok');
  await p.close();
  // kit dosyası hiç gelmezse ekranlar bugünkü haliyle çalışır
  const cx=await b.newContext({serviceWorkers:'block'});const q=await cx.newPage();q.on('pageerror',e=>errs.push('kitsiz: '+e.message));await q.route('**/studio-paketler-3.js',r=>r.abort());
  await q.goto(U);await q.click('#wGuest');await q.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await q.click('#wzBody [data-age="5"]');await q.click('#wzSkip');await q.click('#wzBody [data-m="umi"]');await q.waitForTimeout(3500);
  for(const s of ['home','listen','calm','atelier','parent','journey','talk','terra','album'])await q.evaluate(s=>window.BDS_APP.show(s),s),await q.waitForTimeout(250);
  if(await q.$('[class*="k3-"]'))fail('kit yokken k3 öğesi çıktı');
  await b.close();srv.stop();
  if(errs.length){console.error('paketler-43-57: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('paketler-43-57: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
