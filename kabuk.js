// kabuk.js: uygulama kabuğu. Paket 40 sinematik giriş, Paket 41 yaş kartları / ebeveyn kapısı, Paket 42 Canlı Masal Ana Ekranı (#hub) + alt çubuk,
// Sprint 5: çocuğu hatırlayan ana ekran (öneri, parlayan kapı, kapı izleri), akşam akışı, Zaman Kapısı, Saklambaç Kardeşler.
// app.js'ten sonra yüklenir; app.js'in iç işlevlerine yalnız window.BDS_APP köprüsü ve iki kanca (hooks.show, hooks.wz) üzerinden erişir.
(function(){'use strict';
const A=window.BDS_APP;if(!A)return;
const $=id=>document.getElementById(id);
const SP40=()=>window.BDS_SPLASH_V2_PACK40,PG41=()=>window.BDS_PROFILE_GATE_PACK41,HH42=()=>window.BDS_HOME_HUB_PACK42;
const {RENDER,SFX,jbClean,esc,guide,dk}=A;
const P=()=>A.P;
const G=()=>A.guideId();
const sayG=(x)=>{try{guide(x[0],x[1])}catch(e){}};

// Konuşulan bütün sabit cümleler (tools/ses-listesi.mjs bu diziyi okur): [İngilizce, Türkçe]
const KABUK_SES=[
  ['Hello! I am Umi.','Merhaba! Ben Umi.'],['Hello! I am Babi.','Merhaba! Ben Babi.'],
  ['Hello! I am Umi. Let us play!','Merhaba! Ben Umi. Haydi oynayalım!'],['Hello! I am Babi. Let us play!','Merhaba! Ben Babi. Haydi oynayalım!'],
  ['Hello! I am Umi.','Merhaba! Ben Umi, senin rehberin.'],['Hello! I am Babi.','Merhaba! Ben Babi, senin rehberin.'],
  ['Time for bed!',"Uyku zamanı! Umi'yi uyutalım."],['Time for bed!',"Uyku zamanı! Babi'yi uyutalım."],
  ['Let us finish your picture!','Yarım kalan resmini bitirelim!'],['Let us paint this picture!','Bu resmi boyayalım!'],
  ['A new story today!','Bugün yeni bir masal dinleyelim!'],['Let us paint a picture!','Bugün bir resim boyayalım!'],['Let us visit the town!','Bugün kasabayı gezelim!'],
  ['Let us make something in the workshop!','Bugün atölyede bir şey yapalım!'],['Let us sing a song!','Bugün bir şarkı söyleyelim!'],
  ['Good morning! Let us do our morning routine.','Günaydın! Sabah rutinimizi yapalım.'],
  ['I am waiting for you!','Seni bekliyorum!'],
  ['Good morning!','Günaydın!'],['Hello! What a sunny day!','Merhaba! Ne güzel bir gün!'],['Good evening!','İyi akşamlar!'],['Good night!','İyi geceler!'],
  ['Where is Babi? Can you find him?','Babi nerede? Bulabilir misin?'],['Where is Umi? Can you find her?','Umi nerede? Bulabilir misin?'],
  ['Babi is behind the tree!',"Babi ağacın arkasında!"],['Babi is under the bench!',"Babi bankın altında!"],['Babi is in the box!',"Babi kutunun içinde!"],
  ['Umi is behind the tree!',"Umi ağacın arkasında!"],['Umi is under the bench!',"Umi bankın altında!"],['Umi is in the box!',"Umi kutunun içinde!"],
  ['Not here! Look again.','Burada değil! Bir daha bak.'],['Here I am!','İşte buradayım!'],['Let us play hide and seek!','Haydi saklambaç oynayalım!']];
const L=(en,tr)=>[en,tr];

// ---- saat ve atmosfer ----
const hour=()=>new Date().getHours();
const isEve=()=>{const h=hour();return h>=19||h<5||A.isCalm()};
function atmNow(){const p=P();if(p&&p.atm&&p.atm.d===dk())return p.atm.t;const h=hour();if(A.isCalm())return 'night';return h<5?'night':h<11?'morning':h<17?'day':h<20?'sunset':'night'}
const ATM=[['morning','🌅','Sabah'],['day','🌈','Gündüz'],['sunset','🏮','Akşam'],['night','🌙','Gece']];
const ATM_SAY={morning:L('Good morning!','Günaydın!'),day:L('Hello! What a sunny day!','Merhaba! Ne güzel bir gün!'),sunset:L('Good evening!','İyi akşamlar!'),night:L('Good night!','İyi geceler!')};
const atmB=t=>{const S=SP40();return S&&(S.SPLASH_BACKDROPS_4.find(x=>x.timeOfDay===t)||S.SPLASH_BACKDROPS_4[1])};
const cl42=sv=>jbClean(String(sv||'')).replace(/<svg\b/,'<svg preserveAspectRatio="xMidYMid slice"');
const HELLO={umi:L('Hello! I am Umi.','Merhaba! Ben Umi.'),babi:L('Hello! I am Babi.','Merhaba! Ben Babi.')};
const HELLO_PLAY={umi:L('Hello! I am Umi. Let us play!','Merhaba! Ben Umi. Haydi oynayalım!'),babi:L('Hello! I am Babi. Let us play!','Merhaba! Ben Babi. Haydi oynayalım!')};
const HELLO_ME={umi:L('Hello! I am Umi.','Merhaba! Ben Umi, senin rehberin.'),babi:L('Hello! I am Babi.','Merhaba! Ben Babi, senin rehberin.')};

// ---- Paket 40: Sinematik Giriş ----
function renderSplash40(){const S=SP40(),hw=document.querySelector('#welcome .hero-w');if(!S||!hw)return;const B=atmB(atmNow());
  hw.classList.add('w40');let bg=hw.querySelector('.w40-bg');if(!bg){hw.insertAdjacentHTML('afterbegin','<div class="w40-bg" aria-hidden="true"></div><div class="w40-emb" aria-hidden="true"></div><p class="w40-hi"></p>');bg=hw.querySelector('.w40-bg')}
  bg.innerHTML=cl42(S.renderSplashBackdropSvg(B.id,'w40'));hw.querySelector('.w40-emb').innerHTML=jbClean(S.renderSplashBrandElementSvg('brand_wordmark_emblem','w40e'));hw.querySelector('.w40-hi').textContent=B.greetingTr;
  const tw=$('wBobo');if(tw){tw.classList.add('w40-twins');tw.innerHTML=['umi','babi'].map(g=>A.guideBtn(g,`data-wguide="${g}"`)).join('');tw.removeAttribute('aria-hidden')}
  const g=$('wGuest');if(g&&!g.dataset.w40){g.dataset.w40=1;g.classList.add('w40-go');g.innerHTML=`<span>Maceraya Başla</span><small>Kayıtsız dene · 15 saniyede oyunda</small>`}}
{const _w=RENDER.welcome;RENDER.welcome=()=>{if(_w)_w();try{renderSplash40()}catch(e){}}}
$('wBobo')&&$('wBobo').addEventListener('click',e=>{const b=e.target.closest('[data-wguide]');if(!b)return;SFX.pop();A.wdAnim(b,'joy_bounce',900);sayG(HELLO[b.dataset.wguide]||HELLO.umi)});
{const g=$('wGuest');if(g)g.addEventListener('click',()=>{try{const S=SP40();if(S)A.wdCue(S.playWelcomeArpeggio)}catch(e){}},true)}

// ---- Paket 41: yaş dünyası kartları (sihirbaz), ebeveyn kapısı fener kilidi, ebeveyn paneli şeridi ----
function wzAgeCards(){const G41=PG41(),b=$('wzBody');if(!G41||!b||!b.querySelector('[data-age]')||b.querySelector('.aw41'))return;b.querySelectorAll('.age-art').forEach(x=>x.remove());
  const card=(id,first)=>{const c=G41.AGE_WORLD_CARDS_2.find(x=>x.id===id),f=b.querySelector(`[data-age="${first}"]`);if(c&&f)f.insertAdjacentHTML('beforebegin',`<div class="aw41" aria-hidden="true">${jbClean(G41.renderAgeWorldCardSvg(c.id,'aw'+first))}<span><b>${esc(c.titleTr)}</b><small>${esc(c.subtitleTr)}</small></span></div>`)};
  card('age_world_3_4_deluxe',3);card('age_world_5_7_deluxe',5)}
A.hooks.wz.push(wzAgeCards);try{wzAgeCards()}catch(e){}
{const gb=document.querySelector('#gate .box');if(gb&&PG41()&&!gb.querySelector('.g41')){gb.querySelectorAll('.g-frame').forEach(x=>x.remove());gb.classList.remove('g-framed');
  gb.insertAdjacentHTML('afterbegin',`<div class="g41" aria-hidden="true">${jbClean(PG41().renderGateStateSvg('parent_gate_lantern_lock','g41'))}</div>`)}}
{const pb=$('parent');if(pb&&PG41()&&!pb.querySelector('.pd41')){const h=pb.querySelector('.hdr');if(h)h.insertAdjacentHTML('afterend',`<div class="pd41" aria-hidden="true">${cl42(PG41().renderGateStateSvg('parent_dashboard_banner','pd41'))}</div>`)}}

// ---- Paket 42 + Sprint 5: Canlı Masal Ana Ekranı ----
const PORTAL_GO={coloring:'home',stories:'tales',town:'journey',workshops:'atelier',music:'listen',bedtime:'calm'};
// hangi ekran hangi kapıya sayılır (kapı izleri)
const SCR_ROUTE={home:'coloring',color:'coloring',draw:'coloring',atelier:'workshops',tailor:'workshops',garage:'workshops',terra:'workshops',tales:'stories',tale:'stories',
  journey:'town',listen:'music',calm:'bedtime',stop:'bedtime'};
const NOUN={coloring:'resim',stories:'masal',town:'gezi',workshops:'atölye',music:'şarkı',bedtime:'uyku'};
let lastRoute=null;
A.hooks.show.push(id=>{const r=SCR_ROUTE[id],p=P();if(!r||!p){if(id==='hub')lastRoute=null;return}if(r===lastRoute)return;lastRoute=r;p.hubN=p.hubN||{};p.hubN[r]=(p.hubN[r]||0)+1;A.save()});
const DAILY=[['stories',L('A new story today!','Bugün yeni bir masal dinleyelim!')],['coloring',L('Let us paint a picture!','Bugün bir resim boyayalım!')],['town',L('Let us visit the town!','Bugün kasabayı gezelim!')],
  ['workshops',L('Let us make something in the workshop!','Bugün atölyede bir şey yapalım!')],['music',L('Let us sing a song!','Bugün bir şarkı söyleyelim!')]];
const BED={umi:L('Time for bed!',"Uyku zamanı! Umi'yi uyutalım."),babi:L('Time for bed!',"Uyku zamanı! Babi'yi uyutalım.")};
// çocuğun sıradaki adımı: akşam uyku, sabah rutini (Zaman Kapısı), yarım kalan resim, tekrar zamanı gelen kelime, en az gidilen kapı
function hubNext(){const p=P()||{},t=p.atm&&p.atm.d===dk()?p.atm.t:null;
  if((t==='night'||(!t&&isEve()))&&p.ritD!==dk())return {r:'bedtime',act:'bed',s:BED[G()]};
  if(t==='morning')return {r:null,act:'world:routine',s:L('Good morning! Let us do our morning routine.','Günaydın! Sabah rutinimizi yapalım.')};
  try{const h=(A.halfList()||[])[0];if(h)return {r:'coloring',act:'pic:'+h,pic:h,s:L('Let us finish your picture!','Yarım kalan resmini bitirelim!')}}catch(e){}
  try{const d=(A.loopDue()||[]).find(id=>A.byId(id));if(d)return {r:'coloring',act:'pic:'+d,pic:d,s:L('Let us paint this picture!','Bu resmi boyayalım!')}}catch(e){}
  const N=p.hubN||{},m=Math.min(...DAILY.map(x=>N[x[0]]||0)),c=DAILY.filter(x=>(N[x[0]]||0)===m),seed=[...dk()].reduce((a,ch)=>a+ch.charCodeAt(0),0),x=c[seed%c.length];
  return {r:x[0],act:'go:'+x[0],s:x[1]}}

// ---- Saklambaç Kardeşler: öbür ikiz sahnede bir yere saklanır; bulunca yer bildiren İngilizce cümle (behind / under / in) ----
const HS_SPOTS=['tree','bench','box'];
const HS_SAY={babi:{tree:L('Babi is behind the tree!','Babi ağacın arkasında!'),bench:L('Babi is under the bench!','Babi bankın altında!'),box:L('Babi is in the box!','Babi kutunun içinde!')},
  umi:{tree:L('Umi is behind the tree!','Umi ağacın arkasında!'),bench:L('Umi is under the bench!','Umi bankın altında!'),box:L('Umi is in the box!','Umi kutunun içinde!')}};
const HS_WHERE={babi:L('Where is Babi? Can you find him?','Babi nerede? Bulabilir misin?'),umi:L('Where is Umi? Can you find her?','Umi nerede? Bulabilir misin?')};
const HS_WORD={tree:['behind','arkasında'],bench:['under','altında'],box:['in','içinde']};
const HS_PROP={
  tree:'<svg viewBox="0 0 100 140" aria-hidden="true"><rect x="40" y="70" width="20" height="66" rx="6" fill="#9A6A44" stroke="#3D322C" stroke-width="4"/><circle cx="50" cy="44" r="34" fill="#6FBF73" stroke="#3D322C" stroke-width="4"/><circle cx="28" cy="62" r="20" fill="#6FBF73" stroke="#3D322C" stroke-width="4"/><circle cx="72" cy="62" r="20" fill="#6FBF73" stroke="#3D322C" stroke-width="4"/><circle cx="40" cy="36" r="5" fill="#E8564A"/><circle cx="62" cy="50" r="5" fill="#E8564A"/></svg>',
  bench:'<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="8" y="22" width="104" height="12" rx="5" fill="#D9925B" stroke="#3D322C" stroke-width="4"/><rect x="8" y="40" width="104" height="10" rx="5" fill="#D9925B" stroke="#3D322C" stroke-width="4"/><rect x="18" y="50" width="9" height="26" rx="3" fill="#7A5236" stroke="#3D322C" stroke-width="3"/><rect x="93" y="50" width="9" height="26" rx="3" fill="#7A5236" stroke="#3D322C" stroke-width="3"/></svg>',
  box:'<svg viewBox="0 0 100 90" aria-hidden="true"><path d="M10 34 L50 22 L90 34 L90 84 L10 84 Z" fill="#E9B872" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/><path d="M10 34 L-2 20 L40 10 L50 22 Z" fill="#F2CB8B" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/><path d="M90 34 L102 20 L60 10 L50 22 Z" fill="#F2CB8B" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/><path d="M30 56 h40" stroke="#B07A3A" stroke-width="4" stroke-linecap="round"/></svg>'};
let HS=null;
const other=g=>g==='babi'?'umi':'babi';
function hsSeed(){const p=P()||{};return [...dk()+(p.name||'')].reduce((a,c)=>a+c.charCodeAt(0),0)}
function hsActive(){const p=P();return !!(p&&HS&&HS.on&&HS.d===dk())}
function hsStart(force){const p=P();if(!p)return;HS={on:true,d:dk(),at:HS_SPOTS[(hsSeed()+(force?(p.hsN||0)+1:0))%HS_SPOTS.length],miss:0,o:other(G())};if(force){p.hsN=(p.hsN||0)+1;A.save()}}
function hsHtml(){if(!hsActive())return '';const o=HS.o,peek=A.avHtml(o);
  return `<div class="hs-props" role="group" aria-label="Saklambaç">${HS_SPOTS.map(k=>`<button class="hs-p hs-${k}" data-hs="${k}" aria-label="${k==='tree'?'Ağaç':k==='bench'?'Bank':'Kutu'}">${k===HS.at?`<span class="hs-peek" aria-hidden="true">${peek}</span>`:''}<span class="hs-prop" aria-hidden="true">${HS_PROP[k]}</span></button>`).join('')}</div>`}
function hsFound(k,self){const p=P(),o=HS.o,b=$('hubHero').querySelector(`[data-hs="${k}"]`);HS.on=false;p.hideD=dk();p.hsFound=(p.hsFound||0)+1;A.save();
  if(b){b.classList.add('found');A.wdAnim(b,'joy_bounce',800)}SFX.pop();try{A.heard(HS_WORD[k][0],HS_WORD[k][1],'saklambaç')}catch(e){}
  const line=HS_SAY[o][k];if(self)guide('Here I am! '+line[0],'İşte buradayım! '+line[1]);else sayG(line);setTimeout(()=>{if(A.scr==='hub')renderHub()},1300)}
function hsTap(k){if(!hsActive())return;if(k===HS.at)return hsFound(k,false);HS.miss++;SFX.tap();const b=$('hubHero').querySelector(`[data-hs="${k}"]`);if(b)A.wdAnim(b,'gentle_help',500);
  if(HS.miss>=2)return hsFound(HS.at,true);sayG(L('Not here! Look again.','Burada değil! Bir daha bak.'))}

function renderHub(){const H=HH42(),S=SP40(),p0=P();if(!H||!p0)return;A.applyAgeLook();const p=A.prof()||{},t=atmNow(),B=atmB(t),g=G(),y=A.young(),nx=hubNext(),eve=nx.act==='bed';
  if(!HS&&p0.hideD!==dk())hsStart(false);
  const hub=$('hub');hub.classList.toggle('hub-eve',eve);
  $('hubTop').innerHTML=`<button class="hub-me" id="hubMe" aria-label="Profil: ${esc(p.name||'')}"><span class="av">${A.avHtml(p.av)}</span><b>${esc(p.name||'')}</b></button>
    <div class="hub-atm" role="group" aria-label="Zaman Kapısı">${ATM.map(([k,ic,tr])=>`<button data-atm="${k}"${k===t?' class="on" aria-current="true"':''} aria-label="${tr}"><span aria-hidden="true">${ic}</span></button>`).join('')}</div>
    <button class="hub-par" id="hubPar" aria-label="Ebeveyn Köşesi">${jbClean(H.renderHomeWidgetSvg('home_parent_corner_card','hp'))}</button>`;
  const hide=hsActive(),tw=hide?[g]:['umi','babi'];
  $('hubHero').innerHTML=`<div class="hub-bg" aria-hidden="true">${B?cl42(S.renderSplashBackdropSvg(B.id,'hb')):''}</div>${hsHtml()}<div class="hub-twins${hide?' hs-on':''}">${tw.map(x=>A.guideBtn(x,`data-hguide="${x}"`,x===g?'sel':'')).join('')}</div>`;
  let pic='';if(nx.pic){const q=A.byId(nx.pic);if(q)pic=`<span class="hub-day-pic" aria-hidden="true">${A.svgOf(q)}</span>`}
  $('hubDaily').innerHTML=`<button class="hub-day${eve?' eve':''}" data-nx="${esc(nx.act)}"><span class="hub-day-bg" aria-hidden="true">${cl42(H.renderHomeWidgetSvg('home_daily_banner_ribbon','hd'))}</span><span class="hub-day-t"><small>${eve?'Akşam':'Günün Macerası'}</small><b>${esc(nx.s[1])}</b></span>${pic}</button>`;
  {const pp=$('hubDaily').querySelector('.hub-day-pic');if(pp){const q=A.byId(nx.pic);try{A.paintWith(pp,A.defaultFill(q))}catch(e){}}}
  const N=p0.hubN||{},wait=`<span class="hub-wait" aria-hidden="true">${A.avHtml(g)}</span>`;
  $('hubPortals').innerHTML=H.HOME_PORTALS_6.map(x=>{const n=N[x.routeHint]||0,on=x.routeHint===nx.r;
    const tr=n?(y?`<span class="hub-trail" aria-hidden="true">${'★'.repeat(Math.min(3,n))}</span>`:`<span class="hub-trail">${n} ${NOUN[x.routeHint]||''}</span>`):'';
    return `<button class="hub-pt${on?' hub-next':''}" data-portal="${x.id}" data-route="${x.routeHint}" style="--ac:${x.accent};--sf:${x.surface}" aria-label="${esc(x.tr)}"><span class="hub-pt-i" aria-hidden="true">${jbClean(H.renderHomePortalSvg(x.id,'p'+x.id))}</span><b>${esc(x.tr)}</b>${y?'':`<small>${esc(x.subtitleTr)}</small>`}${tr}${on?wait:''}</button>`}).join('');
  $('hubWidgets').innerHTML=`<button class="hub-w" id="hubMood" aria-label="Duygu Pusulası">${jbClean(H.renderHomeWidgetSvg('home_mood_compass_widget','hm'))}<b>Bugün nasılsın?</b></button><button class="hub-w${eve?' hub-glow':''}" id="hubMoon" aria-label="${eve?'Uyku zamanı':'Akşam sakin modu'}">${jbClean(H.renderHomeWidgetSvg('home_bedtime_moon_dock','hn'))}<b>${eve?'Uyku zamanı':'Sakin mod'}</b></button>`;
  renderHub.nx=nx}
RENDER.hub=()=>{renderHub();const g=G();if(renderHub.said!==dk()){renderHub.said=dk();setTimeout(()=>{if(A.scr!=='hub')return;if(hsActive())sayG(HS_WHERE[HS.o]);else sayG(HELLO_PLAY[g])},500)}};
// akşam akışı: bugünün kelimeleri → rehberi uyut → dostlara iyi geceler → (ebeveyn) Akşam Sofrası Kartı; hepsi kapanış ekranında (#stop)
function bedFlow(){SFX.tap();A.show('stop')}
function doAct(a){if(!a)return;if(a==='bed')return bedFlow();if(a.startsWith('pic:')){SFX.tap();return A.openPic(a.slice(4))}if(a.startsWith('world:')){SFX.tap();return A.openWorld(a.slice(6))}
  if(a.startsWith('go:')){SFX.tap();return A.show(PORTAL_GO[a.slice(3)]||'journey')}}
$('hub')&&$('hub').addEventListener('click',e=>{const t=e.target;
  {const hb=t.closest('[data-hs]');if(hb){hsTap(hb.dataset.hs);return}}
  {const pb=t.closest('[data-portal]');if(pb){const H=HH42(),x=H.HOME_PORTALS_6.find(q=>q.id===pb.dataset.portal);A.wdCue(H.playPortalTapCue,x.noteFreq);A.wdAnim(pb,'joy_bounce',600);
    if(x.routeHint==='bedtime'&&isEve()){setTimeout(bedFlow,250);return}try{guide(x.en,x.tr)}catch(q){}setTimeout(()=>A.show(PORTAL_GO[x.routeHint]||'journey'),250);return}}
  {const db=t.closest('[data-nx]');if(db){doAct(db.dataset.nx);return}}
  {const gb=t.closest('[data-hguide]');if(gb){const g=gb.dataset.hguide,pf=A.prof();SFX.pop();
    if(pf&&g===G()&&!hsActive()){hsStart(true);renderHub();sayG(L('Let us play hide and seek!','Haydi saklambaç oynayalım!'));setTimeout(()=>{if(hsActive())sayG(HS_WHERE[HS.o])},1800);return}
    if(pf&&pf.m!==g&&A.MSC(g)){pf.m=g;if(!pf.av||A.GUIDE_M[pf.av]||A.MSC(pf.av))pf.av=g;A.S.set('profiles',A.profiles);if(HS)HS.o=other(g)}
    renderHub();const b2=$('hub').querySelector(`[data-hguide="${g}"]`);A.wdAnim(b2,'joy_bounce',900);sayG(HELLO_ME[g]||HELLO_ME.umi);return}}
  {const ab=t.closest('[data-atm]');if(ab){SFX.tap();const k=ab.dataset.atm;P().atm={d:dk(),t:k};A.save();renderHub();sayG(ATM_SAY[k]);
    const nx=renderHub.nx;if(nx&&(k==='morning'||k==='night'))setTimeout(()=>{if(A.scr==='hub')sayG(nx.s)},1600);return}}
  if(t.closest('#hubPar')){SFX.tap();A.openGate('parent');return}
  if(t.closest('#hubMe')){SFX.tap();A.show((A.profiles||[]).length>1?'who':'album');return}
  if(t.closest('#hubMood')){SFX.tap();A.show('feel');return}
  if(t.closest('#hubMoon')){if(isEve()&&P().ritD!==dk())return bedFlow();SFX.tap();A.show('calm');return}});

// kapanış ekranı: akşam akışında ebeveyne Akşam Sofrası Kartı; süre dolmadıysa ana ekrana dönüş
A.hooks.show.push(id=>{if(id!=='stop')return;const tl=document.querySelector('#stop .st-par');if(!tl)return;
  if(!$('stopSofra'))tl.insertAdjacentHTML('beforeend','<button class="btn sm" id="stopSofra" aria-label="Akşam Sofrası Kartı (ebeveyn)">🍽️ Sofra kartı</button>');
  if(!$('stopHome'))tl.insertAdjacentHTML('afterbegin',`<button class="btn sm st-home" id="stopHome" aria-label="Ana ekran">${A.qBtn('🏠','Ana ekran')}</button>`);
  $('stopHome').hidden=!!A.overLimit()});
document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('#stopSofra')){SFX.tap();A.openGate(()=>{A.show('parent');setTimeout(()=>{const s=$('pSof');if(s)try{s.scrollIntoView({block:'center'})}catch(q){}},350)},'Akşam Sofrası Kartı ebeveynler içindir.');return}
  if(t.closest('#stopHome')){if(A.overLimit())return;SFX.tap();A.show(A.homeScr())}});

// ---- Ebeveyn ayarı: açılış ekranı (Ana ekran / Kasaba haritası) ----
{const ag=$('pAge'),c=ag&&ag.closest('.card');if(c&&!$('pHome0')){c.insertAdjacentHTML('afterend','<div class="card" id="pHome0c"><h3>Açılış ekranı</h3><div class="seg" id="pHome0"><button data-h0="hub">Ana ekran</button><button data-h0="map">Kasaba haritası</button></div><p class="small">Uygulama açılınca ve Keşfet\'e dokununca hangi ekran gelsin? Haritaya alışmış çocuklar için eski düzen.</p></div>');
  const sync=()=>{const p=P(),v=p&&p.home0==='map'?'map':'hub';$('pHome0').querySelectorAll('[data-h0]').forEach(b=>{b.classList.toggle('on',b.dataset.h0===v);b.setAttribute('aria-pressed',b.dataset.h0===v)})};
  $('pHome0').addEventListener('click',e=>{const b=e.target.closest('[data-h0]'),p=P();if(!b||!p)return;SFX.tap();p.home0=b.dataset.h0==='map'?'map':'';A.save();sync()});
  A.hooks.show.push(id=>{if(id==='settings')sync()})}}

// ---- alt gezinme çubuğu: Keşfet · Boya · Masallar · Oyunlar · Uyku (başparmak bölgesi, sabit) ----
const NAV=[['hub','🧭','Keşfet'],['home','🖍️','Boya'],['tales','📚','Masallar'],['games','🎮','Oyunlar'],['calm','🌙','Uyku']];
const NAV_ON=['hub','home','tales','games','calm'];
function navSync(){const n=$('navBar');if(!n)return;const s=A.scr,on=!!(P()&&HH42()&&NAV_ON.includes(s));n.hidden=!on;document.body.classList.toggle('has-nav',on);
  n.querySelectorAll('[data-nav]').forEach(b=>{const a=b.dataset.nav===s||(b.dataset.nav==='hub'&&s==='journey');b.classList.toggle('on',a);if(a)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}
{const n=$('navBar');if(n){n.innerHTML=NAV.map(([k,ic,tr])=>`<button data-nav="${k}" aria-label="${tr}">${A.qBtn(ic,tr)}</button>`).join('');
  n.addEventListener('click',e=>{const b=e.target.closest('[data-nav]');if(!b)return;SFX.tap();if(b.dataset.nav===A.scr&&A.scr!=='hub')return;A.show(b.dataset.nav==='hub'?A.homeScr():b.dataset.nav)})}}
A.hooks.show.push(()=>navSync());

window.BDS_KABUK={renderHub,hubNext,hsStart,hsActive,isEve,atmNow,get HS(){return HS},KABUK_SES};
navSync();if(A.scr==='welcome')try{renderSplash40()}catch(e){}if(A.scr==='hub')try{RENDER.hub()}catch(e){}if(A.scr==='stop')A.hooks.show.forEach(h=>{try{h('stop')}catch(e){}});
})();
