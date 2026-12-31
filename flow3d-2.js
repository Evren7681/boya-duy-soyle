// flow3d-2.js — Flow 2. tur (2026-12-31): atölyeler, meslekler, kuklalar, oyun dünyalarının öteki sahneleri, Harita kasabası, oyun parçaları, garaj.
// Kural flow3d.js ile aynı: eski çizim DOM'da kalır, 3D resim üstüne konur; resim gelmezse (çevrimdışı, görülmemiş) çizim görünür.
(()=>{'use strict';
  const B=window.BDS_3D;if(!B)return;const $=id=>document.getElementById(id),KOK=B.KOK;
  const R=(g,k)=>{const M=B.manifest();return k&&M&&M.kartlar&&M.kartlar[g]&&M.kartlar[g][k]||null};
  const rehber=()=>{try{return guideId()==='babi'?'babi':'umi'}catch(e){return 'umi'}};
  /* sonradan çizilen kutular (dsBody, kkBody, hnScene): ekran açılınca bağlanır */const gec=[];SHOW_HOOKS.push(()=>{for(const x of gec.splice(0))izle(...x)});
  /* svg'nin içine viewBox ölçüsünde <image>: yerleşim değişmez */
  function kapla(s,y,oran,kap){if(!s||!y||s.querySelector(':scope > .kel3'))return;const v=(s.getAttribute('viewBox')||'0 0 100 100').trim().split(/[\s,]+/).map(Number);
    const i=document.createElementNS('http://www.w3.org/2000/svg','image');for(const [a,d] of [['class','kel3 g3'],['href',KOK+y],['x',v[0]],['y',v[1]],['width',v[2]],['height',v[3]],['preserveAspectRatio',oran]])i.setAttribute(a,d);
    i.addEventListener('load',()=>s.classList.add('kl3'));i.addEventListener('error',()=>i.remove());s.append(i)}
  /* html kutusunun içine <img class="f3k"> (kabuk.js .f3ok koyar, eski simge gizlenir) */
  function kutu(e,y,cls){if(!e||!y||e.querySelector(':scope > .f3k'))return;e.classList.add('kr3');if(cls)e.classList.add(cls);const im=document.createElement('img');im.className='f3k';im.alt='';im.decoding='async';im.src=KOK+y;e.append(im)}
  /* resim: verilen kutunun arkasına/üstüne düz <img> */
  function resimKoy(e,y,cls,on){if(!e||!y||e.querySelector(':scope > .'+cls))return null;const im=document.createElement('img');im.className=cls;im.alt='';im.decoding='async';im.onerror=()=>im.remove();im.onload=()=>e.classList.add(cls+'-v');im.src=KOK+y;if(on)e.prepend(im);else e.append(im);return im}
  const izle=(id,secici,is)=>{const r=$(id);if(!r){gec.push([id,secici,is]);return}let t=0;const f=()=>{t=0;if(r.querySelector(secici))B.yukle().then(()=>is(r),()=>{})};new MutationObserver(()=>{if(!t)t=requestAnimationFrame(f)}).observe(r,{childList:true,subtree:true});f()};

  // ---------- 1) Kasaba atölyeleri ve kuklalar: atolye7.js / kukla.js svg'ye data-f3g yazar ----------
  const ES={d_steth:'steth',d_thermo:'thermo',d_bandage:'bandage',d_mirror:'mirror',h_fruit:'fruitbowl',h_sleep:'bedtime',fr_owl:'a_owl',fr_squirrel:'a_squirrel',fr_duck:'a_duck',fr_robin:'a_robin'};
  const KI={c_umi_clock:'umi_clockmaker',c_babi_clock:'babi_clockmaker',c_umi_vet:'umi_vet2',c_babi_vet:'babi_vet2',c_babi_quiz:'babi_quizhost',c_umi_eng:'umi_engineer',c_babi_eng:'babi_engineer',c_umi_eco:'umi_ecohero',c_babi_traffic:'babi_trafficguide',c_umi_doc:'umi_doctor',c_babi_doc:'babi_doctor',
    c_umi_arch:'umi_archaeo',c_babi_fossil:'babi_archaeo',c_umi_post:'umi_post',c_umi_lib:'umi_librarian',c_umi_read:'umi_reader',c_umi_photo:'umi_photo',c_babi_bird:'babi_photo',c_umi_host:'umi_carnival',c_babi_drum:'babi_carnival',c_umi_toy:'umi_toymaker',c_babi_wood:'babi_toymaker'};
  const KU={s_stk_sea_clownfish:'s_clownfish',s_stk_sea_octopus:'s_octopus',s_stk_sea_pearl_shell:'s_shell',s_stk_sea_seahorse:'s_seahorse',s_stk_sea_starfish:'s_starfish',s_stk_sea_turtle:'s_seaturtle',s_stk_pup_fox:'p_fox',s_stk_pup_bunny:'p_bunny',s_stk_pup_bear:'p_bear',s_stk_pup_cat:'p_cat',s_stk_pup_frog:'p_frog'};
  function yol(k){if(/_hedgehog$/.test(k))return [R('kiyafet','d_pip'),'xMidYMid meet'];if(/^s_stk/.test(k))return [R('esya',KU[k]),'xMidYMid meet'];if(/^s_/.test(k))return [R('atolyeic',k),'xMidYMid slice'];
    if(/^c_/.test(k))return [R('kiyafet','k_'+(KI[k]||k.slice(2)))||(M0(k)),'xMidYMax meet'];if(/^[ke]_/.test(k))return [R('kiyafet',k),'xMidYMid meet'];return [R('esya',ES[k]||k),'xMidYMid meet']}
  const M0=k=>{const c=(B.manifest().karakterler||[]).find(x=>x.id===(k.includes('babi')?'babi':'umi'));return c&&c.tamBoy};
  function atolye(r){r.querySelectorAll('svg[data-f3g]').forEach(s=>{if(s.querySelector(':scope > .kel3'))return;const k=s.dataset.f3g,b=s.closest('button');
      /* adalet: yan yana düğmelerden birinin bile resmi yoksa hepsi çizim kalır */
      if(b&&r.id==='at7'&&[...b.parentElement.querySelectorAll(':scope > button svg[data-f3g]')].some(x=>!yol(x.dataset.f3g)[0]))return;
      const [y,o]=yol(k);if(y)kapla(s,y,o)})}
  for(const id of ['at7','kukla','stop','parent'])izle(id,'svg[data-f3g]:not(:has(> .kel3))',atolye);
  izle('at7','[data-tool]:not(.t3)',r=>r.querySelectorAll('[data-tool]').forEach(b=>{b.classList.add('t3');const s=b.querySelector('svg'),y={sew:R('esya','needle'),screw:R('esya','screwdriver'),brush:R('esya','t_brush')}[b.dataset.tool];if(s&&y)kapla(s,y,'xMidYMid meet')}));
  izle('at7','#a8Light:not(.is3)',()=>{const l=$('a8Light');l.classList.add('is3');for(const c of ['red','green'])resimKoy(l,R('esya','light_'+c),'is3-'+c)});

  // ---------- 2) Meslekler ve oyun dünyaları ----------
  const MES={vet_doctor:['vet','vet2'],chef_baker:['chef','chef'],firefighter:['firefighter2','firefighter2'],astronaut:['astronaut','astronaut'],gardener:['gardener','gardener'],captain:['captain','captain'],musician:['conductor','conductor'],architect:['engineer','engineer']};
  const DOST={pipo:'d_pip',lulu:'d_lulu',toto:'d_toto',pip_hedgehog:'d_pip',lulu_owl:'d_lulu',toto_turtle:'d_toto'};
  const SAHNE={night_lullaby:'band_night',garden_picnic:'kitchen_garden_picnic',duck_pond:'farm_duck_pond',twilight_lagoon:'ocean_twilight_lagoon',moon_picnic:'space_moon_picnic',cozy_bedroom:'routine_cozy_bedroom',wooden_puzzle:'park_wooden_puzzle',party_garden:'party_party_garden',party_evening:'party_party_evening',starlight_fire:'camp_starlight_fire',rainbow_hill:'weather_rainbow_hill',snowy_meadow:'weather_snowy_meadow',kite_hill:'nature_kite_hill',passport_desk:'nature_passport_desk',sunny_valley:'dino_sunny_valley',fossil_camp:'dino_fossil_camp',bridge_meadow:'train_bridge_meadow',harbor_station:'train_harbor_station',discovery_bench:'science_discovery_bench',aurora_ice_rink:'winter_aurora_ice_rink',butterfly_flower_meadow:'meadow_butterfly',firefly_clover_twilight:'meadow_firefly',cloud_castle_courtyard:'wonder_cloud_castle',sunset_lighthouse_beach:'beach_sunset_lighthouse',pastel_fairground_day:'carnival_day',lantern_circus_evening:'carnival_evening',treehouse_book_nook:'festival_book_nook',friendship_world_plaza:'festival_plaza',p37_scene_morning:'bakery_morning',p37_scene_terrace:'bakery_terrace',p38_scene_field:'sports_field',p38_scene_park:'sports_obstacle',p39_scene_stream:'craft_paper_boat'};
  function sahne(r){r.querySelectorAll('.jb-stage:not([data-f4])').forEach(st=>{st.dataset.f4='1';const sv=st.querySelector(':scope > svg');if(sv&&!st.querySelector(':scope > .dn3')){const f=sv.querySelector('filter[id$="_paper"]'),n=f?f.id.slice(0,-6):'',k=Object.keys(SAHNE).find(x=>n.endsWith(x));
        const y=k?R('dunya',SAHNE[k]):st.dataset.ws?R('oyunsahne',st.dataset.ws):null;if(y){const im=document.createElement('img');im.className='dn3';im.alt='';im.decoding='async';im.onerror=()=>im.remove();im.src=KOK+y;sv.after(im)}}
      st.querySelectorAll('.jb-ch').forEach(b=>{if(b.querySelector('.um3'))return;const j=b.dataset.jbch;let y=DOST[j]&&R('kiyafet',DOST[j]);
        if(j==='bobo'){let p=null;try{p=JB&&JB.prof}catch(e){}const ad=b.getAttribute('aria-label')||'';if(ad.startsWith(guideName()+':'))return;const m=MES[p];y=m&&R('kiyafet',`k_${rehber()}_${m[rehber()==='babi'?1:0]}`)}
        if(y)resimKoy(b,y,'um3')})});
    r.querySelectorAll('#jbTool .jb-tl').forEach(e=>{try{kutu(e,R('alet','tool_'+JB.prof))}catch(x){}});
    r.querySelectorAll('.jb-pk[data-jbp] .jb-pk-i').forEach(e=>kutu(e,R('alet','tool_'+e.closest('.jb-pk').dataset.jbp)))}
  for(const id of ['wdBody','jbBody'])izle(id,'.jb-stage:not([data-f4])',sahne);

  // ---------- 3) Harita: büyük kasaba (mevsim, gece, yağmur zemini; evler ve sırlar) ----------
  const HMEV={senlik:'day',kis:'winter',gece:'night',ilkbahar:'spring',yaz:'day',sonbahar:'autumn',yagmur:'rain'};
  const SSN=[['snowman','season_snowman'],['spring','season_blossom'],['autumn','season_leaves'],['summer','season_sandcastle']];
  function harita(){const t=$('twIn');if(!t||t.dataset.h3)return;const L=t.querySelector('#garden-creatures-layer'),mv=window.BDS_SOKAK?window.BDS_SOKAK():'yaz',y=R('harita','map_'+(HMEV[mv]||'day'));if(!L||!y)return;t.dataset.h3='1';
    const i=document.createElementNS('http://www.w3.org/2000/svg','image');for(const [a,d] of [['href',KOK+y],['x',0],['y',0],['width',1600],['height',720],['preserveAspectRatio','xMidYMid slice'],['class','hr3']])i.setAttribute(a,d);
    i.addEventListener('load',()=>{t.classList.add('h3v');
      t.querySelectorAll('.wm-p[data-wm]').forEach(b=>resimKoy(b,R('harita',b.dataset.wm),'ev3',true));
      t.querySelectorAll('.tw-sp[data-spot]').forEach(b=>resimKoy(b,R('harita','secret_'+({secret_hollow_bunny:'bunny',secret_pond_frog:'frog',secret_cloud_rainbow:'rainbow',secret_garden_firefly:'firefly',secret_garage_horn:'horn'})[b.dataset.spot]),'sr3'));
      t.querySelectorAll('.tw-ssn[data-season]').forEach(b=>{const k=SSN.find(x=>b.dataset.season.includes(x[0]));if(k)resimKoy(b,R('harita',k[1]),'sr3')});
      t.querySelectorAll('.tw-fr[data-friend]').forEach(b=>resimKoy(b,R('kiyafet',DOST[b.dataset.friend]),'fr3'));
      const g=$('wmGarage');if(g)kutu(g.querySelector('span'),R('harita','garage'))});
    i.addEventListener('error',()=>{i.remove();delete t.dataset.h3});L.before(i)}
  izle('wMap','#twIn:not([data-h3])',harita);

  // ---------- 4) Oyun parçaları: balonlar, yıldız, gökyüzü, prens ----------
  function parca(r){r.querySelectorAll('svg[data-f3p]').forEach(s=>{const k=s.dataset.f3p;if(k==='gok')kapla(s,R('oyunsahne','sky_day'),'xMidYMax slice');else kapla(s,R('parca',k),'xMidYMin meet')});
    r.querySelectorAll('.mon-w .mon[data-roy]').forEach(m=>{if(m.classList.contains('p3'))return;m.classList.add('p3');for(const k of ['hungry','eat','happy'])kapla2(m.parentElement,R('parca',m.dataset.roy+'_'+k),'pr3 pr3-'+k)})}
  function kapla2(e,y,cls){if(!y)return;const im=document.createElement('img');im.className=cls;im.alt='';im.decoding='async';im.onload=()=>{if(e.querySelectorAll('.pr3').length===3)e.classList.add('pr3v')};im.onerror=()=>{e.classList.remove('pr3v');im.remove()};im.src=KOK+y;e.prepend(im)}
  izle('fun','svg[data-f3p]:not(:has(> .kel3)),.mon[data-roy]:not(.p3)',parca);

  // ---------- 5) Garaj ve kuaför ----------
  const AL={sponge:['alet','sponge'],wrench:['alet','wrench'],water:['alet','hose'],towel:['esya','towel'],shampoo:['alet','shampoo'],dryer:['alet','dryer'],brush:['alet','hairbrush'],comb:['alet','hairbrush']};
  function garaj(r){r.querySelectorAll('.ga-w3i[data-w3] svg[data-ga05]').forEach(s=>{const v=s.dataset.ga05,w=s.closest('[data-w3]').dataset.w3;kapla(s,w==='clean'?R('arac',v):R('yikama',v+(w==='muddy'?'_camur':'_kopuk')),'xMidYMid slice')});
    r.querySelectorAll('.tk-t[data-gak],.tk-t[data-tak]').forEach(b=>{const a=AL[b.dataset.gak||b.dataset.tak];if(a)kutu(b.querySelector('span'),R(a[0],a[1]))});
    const st=$('gaStage');if(st&&r.id==='garage'&&!st.style.getPropertyValue('--sah'))sah(st,R('oyunsahne','wash_bay'))}
  const sah=(e,y)=>{if(y){e.classList.add('sah3');e.style.setProperty('--sah',`url("${new URL(KOK+y,document.baseURI).href}")`)}};
  izle('garage','.ga-w3i svg[data-ga05]:not(:has(> .kel3)),.tk-t:not(:has(.f3k))',garaj);izle('tailor','.tk-t:not(:has(.f3k))',garaj);
  // ---------- 6) Sahneler: masal kapağı, "sen çiz" nehri, şarkı sahnesi, ev avı, simgeler ----------
  izle('tlCover','.tcv-c:not(.mk3d-v)',r=>{let t=null;try{t=tl&&tl.t}catch(e){}const k=t&&B.kapak(t.id),e=r.querySelector('.tcv-c');if(!k||!e)return;const im=document.createElement('img');im.className='mk3d';im.alt='';im.decoding='async';im.onload=()=>e.classList.add('mk3d-v');im.onerror=()=>im.remove();if(!e.querySelector('.mk3d')){im.src=KOK+k;e.append(im)}});
  izle('dsBody','#dsScene.ds-river > svg.tbg:not(:has(> .kel3))',r=>kapla(r.querySelector('#dsScene > svg.tbg'),R('oyunsahne','river'),'xMidYMax slice'));
  izle('sgStage',':scope > svg:not(:has(> .kel3))',r=>{let g=false;try{g=/night|lull|sleep/.test(song.id)}catch(e){}kapla(r.querySelector(':scope > svg'),R('oyunsahne',g?'song_night':'song_day'),'xMidYMid slice')});
  izle('hnScene','svg:not(:has(> .kel3))',r=>{const s=r.querySelector(':scope > svg');if(s)kapla(s,R('oyunsahne','living_room'),'xMidYMid slice')});
  /* hazır telefon simgeleri (emoji) yerine keçe simge: yalnız tek başına duran simge kutuları */
  const SM={'✏':'ic_kalem','🖍':'ic_boya','🎒':'ic_canta','🎲':'ic_zar','🎧':'ic_kulaklik','🧭':'ic_pusula','🃏':'ic_kart','🫧':'ic_kabarcik','🎤':'ic_mikrofon','🦸':'ic_pelerin','🥅':'ic_ag','🌑':'ic_golge','🎭':'ic_maske','🧸':'ic_kukla','💎':'ic_elmas','🖼':'ic_cerceve','📒':'ic_defter','🌅':'ic_gunes','🌈':'ic_gokkusagi','🏮':'ic_fener','🌳':'ic_agac','🏎':'ic_yaris','🎵':'ic_nota','⭐':'ic_yildiz'};
  function simge(r){r.querySelectorAll('span,i').forEach(e=>{if(e.childElementCount||e.dataset.sm)return;const t=e.textContent.replace(/\uFE0F/g,'').trim();if(!t||t.length>2)return;e.dataset.sm='1';const y=SM[t]&&R('menu',SM[t]);if(!y||e.closest('.arena,.jb-stage,.kk-stage,#terra,.vt-s,[aria-live],.cnt'))return;
      const im=document.createElement('img');im.className='sm3';im.alt='';im.decoding='async';const fs=parseFloat(getComputedStyle(e).fontSize)||18;im.style.width=im.style.height=Math.round(Math.max(22,fs*1.45))+'px';im.onload=()=>e.classList.add('sm3-v');im.onerror=()=>im.remove();im.src=KOK+y;e.append(im)})}
  for(const id of ['home','hub','journey','tema','kahraman','album','games','tales','listen'])izle(id,'span:not([data-sm]),i:not([data-sm])',simge);
  /* çizim resmi kendi rengiyle duran yerler (cevap ya da boyama değil): seçilecek kahraman, şarkı resmi, küçük hikâye seçimi */
  const kel=(r,s)=>r.querySelectorAll(s).forEach(x=>{if(window.BDS_KEL3)BDS_KEL3(x,{id:x.dataset.pid})});
  izle('msBody','.ms-pick svg[data-pid]:not(:has(> .kel3))',r=>{const L=[...r.querySelectorAll('.ms-pick svg[data-pid]')];if(L.every(x=>R('kelime',x.dataset.pid)))kel(r,'.ms-pick svg[data-pid]')});
  izle('sgStage','.main svg[data-pid]:not(:has(> .kel3))',r=>{let k='';try{k=song.id}catch(e){}if(k!=='colors')kel(r,'.main svg[data-pid]')});
  izle('dsBody','.ds-ci svg[data-pid]:not(:has(> .kel3))',r=>{const L=[...r.querySelectorAll('.ds-ci svg[data-pid]')];if(L.every(x=>R('kelime',x.dataset.pid)))kel(r,'.ds-ci svg[data-pid]')});
  izle('dsBody','#dsBobo:not(.um3-v)',r=>{const e=r.querySelector('#dsBobo');resimKoy(e,M0(rehber()),'um3')});
  /* Duygu Pusulası: hava simgesi yerine rehberin yüzü */
  const EC={mutlu:'happy',uzgun:'sad',kizgin:'angry',korkmus:'scared',heyecanli:'excited',sakin:'calm',uykulu:'sleepy'};
  izle('feel','.ec-b svg[data-emotion-id]:not(:has(> .kel3))',r=>{const L=[...r.querySelectorAll('.ec-b svg[data-emotion-id]')];if(L.every(s=>R('yuz',rehber()+'_'+EC[s.dataset.emotionId])))L.forEach(s=>kapla(s,R('yuz',rehber()+'_'+EC[s.dataset.emotionId]),'xMidYMid slice'))});
  izle('who','#k3Who svg:not(:has(> .kel3))',r=>kapla(r.querySelector('#k3Who svg'),R('oyunsahne','living_room'),'xMidYMid slice'));
  izle('fun','svg.where .wt:not([data-t3])',r=>r.querySelectorAll('svg.where .wt:not([data-t3])').forEach(g=>{g.dataset.t3='1';const y=R('parca','table');if(!y||g.closest('.duz3'))return;const i=document.createElementNS('http://www.w3.org/2000/svg','image');for(const [a,d] of [['href',KOK+y],['x',46],['y',122],['width',208],['height',146],['preserveAspectRatio','none']])i.setAttribute(a,d);i.addEventListener('load',()=>{g.style.display='none'});i.addEventListener('error',()=>i.remove());g.after(i)}));
  /* "sen çiz" seçenekleri: ikisi de resimliyse 3D, değilse ikisi de çizim */
  izle('dsBody','#dsCh:not([data-t3])',r=>{const c=r.querySelector('#dsCh');c.dataset.t3='1';c.querySelectorAll('button').forEach(b=>{const s=b.querySelector('svg');if(s&&/bridge/.test(b.textContent))kapla(s,R('esya','b_bridge'),'xMidYMid meet')});setTimeout(()=>{const L=[...c.querySelectorAll('.ds-ci svg')];c.classList.toggle('duz3',L.some(s=>!s.querySelector('.kel3')))},400)});
  /* atölyelerdeki kelime resimleri (bilgi yarışması, mektup, kitap kapakları): aynı gruptakilerin hepsinde varsa 3D */
  izle('at7','svg[data-pid]:not([data-t3])',r=>{const G=new Map();r.querySelectorAll('svg[data-pid]:not([data-t3])').forEach(s=>{s.dataset.t3='1';const b=s.closest('button'),g=b?b.parentElement:s;G.set(g,(G.get(g)||[]).concat(s))});for(const L of G.values())if(L.every(s=>R('kelime',s.dataset.pid)))L.forEach(s=>{if(window.BDS_KEL3)BDS_KEL3(s,{id:s.dataset.pid})})});
  izle('kkBody','.kk-bg > svg:not(:has(> .kel3))',r=>kapla(r.querySelector('.kk-bg > svg'),'zeminler/oyun-theater.webp','xMidYMax slice'));
  /* değer sayfası: kartın 3D resmi + soru resimleri */
  izle('vlBody','.vhero .vh-i:not(.kr3)',r=>{let v=null;try{v=curVal}catch(e){}kutu(r.querySelector('.vhero .vh-i'),v&&R('deger',v.id));kel(r,'.vsrow svg[data-pid]')});
  /* balon ve yıldız oyunlarında gökyüzü */
  izle('fun','#arena .fly svg[data-f3p]',()=>{const a=$('arena');if(!a||a.querySelector('.arena-bg,.abg3'))return;const y=R('oyunsahne',a.querySelector('svg[data-f3p=star]')?'sky_night':'sky_day');const i=resimKoy(a,y,'abg3',true);if(i)a.classList.add('skyb')});
  izle('khTop','#khNew:not(:has(.kh3))',r=>resimKoy(r.querySelector('#khNew'),'kareler/umi-kahraman.webp','kh3',true));
  // ---------- 7) Kukla rafı: Umi · Babi · Dostlar · Deniz ----------
  const KG=[['umi','Umi','🌸',['yuz','umi_happy'],/^(k_umi|hero|a_)/],['babi','Babi','⭐',['yuz','babi_happy'],/^k_babi/],['dost','Dostlar','🐻',['kiyafet','e_baker'],/^(e_|s_stk_pup)/],['deniz','Deniz','🐙',['esya','s_octopus'],/^s_stk_sea/]];
  izle('kkBody','.kk-grid:not([data-kg])',r=>{const g=r.querySelector('.kk-grid');g.dataset.kg='umi';const n=KG.map(([k,tr,ic,y,re])=>{const L=[...g.querySelectorAll('.kk-opt')].filter(b=>re.test(b.dataset.kk));L.forEach(b=>b.dataset.g=k);return L.length?`<button type="button" class="kk-gb" data-kgb="${k}" aria-pressed="${k==='umi'}" aria-label="${tr}">${qBtn(ic,tr)}</button>`:''}).join('');
    g.insertAdjacentHTML('beforebegin',`<div class="kk-gs" role="group" aria-label="Kukla rafı">${n}</div>`);KG.forEach(([k,,,y])=>{const e=r.querySelector(`[data-kgb=${k}] .qic`);if(e)kutu(e,R(y[0],y[1]))});r.querySelector('.kk-gs').onclick=e=>{const b=e.target.closest('[data-kgb]');if(!b)return;try{SFX.tap()}catch(x){}g.dataset.kg=b.dataset.kgb;r.querySelectorAll('.kk-gb').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}});
  window.BDS_3D2={kapla,kutu,resimKoy,yol,R};
})();
