// kitler.js: Android Studio v2 ekran kitleri (Paket 43–57) uygulamanın ekranlarına bağlanır (Sprint 12).
// Kitler studio-paketler-3.js içindedir ve açılıştan sonra boşta yüklenir (app.js pk3()); yüklenince 'bds-pk3' olayı gelir.
// Bu dosya app.js ve kabuk.js'ten sonra yüklenir; app.js'in üst düzey adlarını (scr, say, guide, heard, esc, young, isCalm, SHOW_HOOKS…) doğrudan kullanır.
// İlke: kit yoksa ya da bir çizim hata verirse ekran bugünkü haliyle kalır (pkv '' döner). Eklenen öğeler "k3-" sınıflıdır;
// dokunulabilir olanlar en az 96 px, süs olanlar ekran okuyucudan gizlidir. Yeni ses dosyası yok: kelimeler say() ile, tınılar kitin kendi
// Web Audio işleviyle (ses kapalıysa susar) çalar.
'use strict';
(function(){
let U=0;const uid=p=>p+'k'+(++U);
const box=(sv,cls)=>sv?`<span class="${cls}" aria-hidden="true">${sv}</span>`:'';
const cue=(g,fn,...a)=>{try{const K=window['BDS_'+g];if(K&&typeof K[fn]==='function')K[fn](...a)}catch(e){}};
const night=()=>{try{return isCalm()}catch(e){return false}};

// ---- Kelime rafı: kitteki resimli öğeler büyük düğmeler; dokununca İngilizcesi söylenir ve kelime defterine "duyuldu" yazılır ----
function shelf(id,host,title,items,g,cueFn){if(!host||!items.length)return;let el=$(id);if(el)el.remove();
  host.insertAdjacentHTML('beforeend',`<section class="k3-shelf" id="${id}" aria-label="${esc(title)}"><h3 class="sec">${esc(title)}</h3><div class="k3-row">${items.map(x=>`<button class="k3-w" data-k3w="${esc(x.en)}" data-k3t="${esc(x.tr)}"${x.say?` data-k3s="${esc(x.say)}"`:''} data-k3g="${g}" data-k3c="${cueFn||''}" aria-label="${esc(x.en)}">${box(x.sv,'k3-wi')}<b lang="en">${esc(x.en)}</b><small>${esc(x.tr)}</small></button>`).join('')}</div></section>`)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-k3w]');if(!b)return;SFX.pop();const en=b.dataset.k3w,tr=b.dataset.k3t;
  if(b.dataset.k3c)cue(b.dataset.k3g,b.dataset.k3c);try{say(b.dataset.k3s||en)}catch(x){}try{heard(en.toLowerCase(),tr,'kit')}catch(x){}
  b.classList.remove('k3-hop');void b.offsetWidth;b.classList.add('k3-hop')});

// ---- 43 Boyama atölyesi: Boya ekranında şövale (akşam fenerli), boyama ekranında "Geri al" tüyü ----
function deco43(){const h=$('home');if(young()){const e=$('k3Easel');if(e)e.remove();return}if(h&&!$('k3Easel')){const sv=pkv('PAINT_STUDIO_PACK43','renderPaintEaselSvg',night()?'easel_evening_glow':'easel_sunny_atelier',uid('e'));
    const hd=h.querySelector('.hdr')||h.querySelector('.top');if(sv&&hd)hd.insertAdjacentHTML('afterend',`<div class="k3-banner k3-easel" id="k3Easel" aria-hidden="true">${sv}<img class="f3k" src="src/assets-pack/flow-3d-v1/sahneler/agac-ev.webp" alt="" decoding="async"></div>`)}}
// (boyama ekranındaki araç çubuğuna dokunulmaz: düğme ölçüleri tuvalin yerleşimini belirler)
function deco43c(){}
// ---- 44 Masal okuyucu: dinleme hikâyesinde "Sesli oku" ışık küresi, "İleri" sayfa kıvrımı ----
function deco44(){const r=$('syRead');if(r&&!r.querySelector('.k3-ic')){const sv=pkv('STORY_READER_PACK44','renderReaderControlSvg',night()?'ctrl_bedtime_dimmer_moon':'ctrl_audio_play_orb',uid('r'));if(sv){r.innerHTML=box(sv,'k3-ic k3-fill')}}
  const n=$('syNext');if(n&&!n.querySelector('.k3-ic')){const sv=pkv('STORY_READER_PACK44','renderReaderControlSvg','ctrl_page_curl_arrow',uid('n'));if(sv)n.insertAdjacentHTML('beforeend',box(sv,'k3-ic'))}}
if(typeof renderPage==='function'){const _rp=renderPage;renderPage=function(...a){const r=_rp.apply(this,a);try{deco44()}catch(e){}return r}}
// ---- 45 Ebeveyn paneli: beceri haritasında madalyonlar + büyüme bahçesi şeridi ----
const SK45={din:'skill_language_stories',kel:'skill_language_stories',yar:'skill_creativity_color',duy:'skill_empathy_feelings',bil:'skill_nature_curiosity'};
if(typeof renderSkills==='function'){const _rs=renderSkills;renderSkills=function(...a){const r=_rs.apply(this,a);try{deco45()}catch(e){}return r}}
function deco45(){const el=$('pSkill');if(!el||!pk3On('PARENT_INSIGHTS_PACK45'))return;
  if(!el.querySelector('.k3-banner')){const sv=pkv('PARENT_INSIGHTS_PACK45','renderParentBannerSvg','banner_weekly_growth_garden',uid('b'));if(sv)el.insertAdjacentHTML('afterbegin',`<div class="k3-banner k3-grow" aria-hidden="true">${sv}</div>`)}
  el.querySelectorAll('.sk').forEach((d,i)=>{const s=SKILLS[i],k=s&&SK45[s.id],ic=d.querySelector('.sk-i');if(!k||!ic||ic.dataset.k3)return;const sv=pkv('PARENT_INSIGHTS_PACK45','renderSkillMedallionSvg',k,uid('s'));if(sv){ic.innerHTML=sv;ic.dataset.k3=1}})}
// ---- 46 Müzik sahnesi: Dinle ekranında konser sahnesi şeridi; İyi geceler şarkısında ninni kutusu ----
function deco46(){const m=$('songMenu');if(!m)return;if(!$('k3Stage')){const sv=pkv('MUSIC_STAGE_PACK46','renderMusicStageSvg',night()?'stage_firefly_lullaby_concert':'stage_sunny_glade_concert',uid('m'));
    const h=m.previousElementSibling;if(sv&&h)h.insertAdjacentHTML('beforebegin',`<div class="k3-banner k3-stage" id="k3Stage" aria-hidden="true">${sv}</div>`)}
  const g=m.querySelector('[data-song="goodnight"] .ic');if(g&&!g.dataset.k3){const sv=pkv('MUSIC_STAGE_PACK46','renderMusicCardSvg','card_sleepy_lullaby_box',uid('c'));if(sv){g.innerHTML=sv;g.dataset.k3=1}}}
// ---- 47 Uyku ritüeli: Nefes balonu ay balonu olur; Umi'yi Uyut adımlarında pijama ve fener çizimleri ----
function deco47(){const c=$('cBall');if(c&&!c.querySelector('.k3-ic')){const sv=pkv('BEDTIME_SANCTUARY_PACK47','renderBreathGuideSvg','breath_moon_balloon',uid('br'));if(sv){c.insertAdjacentHTML('afterbegin',box(sv,'k3-ic k3-breath'));c.classList.add('k3-on')}}}
if(typeof ritIc==='function'){const _ri=ritIc,ST={pajamas:'step_cozy_pajama',dim_lamp:'step_dim_lantern',blanket:'step_goodnight_hug'};
  ritIc=function(id){const r=_ri(id);if(typeof r==='string'&&r.includes('<img'))return r;const k=ST[id],sv=k&&pkv('BEDTIME_SANCTUARY_PACK47','renderBedtimeStepSvg',k,uid('rt'));return sv?box(sv,'rit-pic k3-rit'):r}}
// ---- 48 Atölye kapıları: Atölye listesinde Terzi / Garaj kapıları, Sanat Duvarı çerçevesi ----
const AT48={tailor:['renderWorkshopDoorSvg','door_tailor_atelier'],garage:['renderWorkshopDoorSvg','door_magic_garage'],gallery:['renderGalleryFrameSvg','gallery_wooden_frame']};
function deco48(){const m=$('atMenu');if(!m)return;Object.entries(AT48).forEach(([k,[fn,id]])=>{const ic=m.querySelector(`[data-at="${k}"] .ic`);if(!ic||ic.dataset.k3)return;const sv=pkv('WORKSHOPS_GALLERY_PACK48',fn,id,uid('d'));if(sv){ic.innerHTML=sv;ic.dataset.k3=1;ic.classList.add('k3-door')}})}
if(typeof renderAtelier==='function'){const _ra=renderAtelier;renderAtelier=function(...a){const r=_ra.apply(this,a);try{deco48()}catch(e){}return r}}
// ---- 49 Garaj & Terzi: ekranın altında kelime rafı (pelerin, şapka, taç, itfaiye) ----
const W49={item_rainbow_cape:['rainbow cape'],item_explorer_hat:['explorer hat'],item_star_crown:['star crown'],item_sparkle_firetruck:['fire truck']};
function deco49(id){const K=window.BDS_GARAGE_TAILOR_PACK49;if(!K)return;const host=$(id);if(!host)return;
  shelf('k3W49'+id,host,'Kelime rafı',K.GARAGE_TAILOR_ITEMS_4.map(x=>({en:(W49[x.id]||[x.en])[0],tr:x.tr,sv:pkv('GARAGE_TAILOR_PACK49','renderGarageTailorItemSvg',x.id,uid('g'))})).filter(x=>x.sv),'GARAGE_TAILOR_PACK49')}
// ---- 50 Fırın & 52 Origami: dünyalarında kelime rafı (tınıyla) ----
const EN50={treat_star_cookie:'cookie',treat_heart_bun:'bun',treat_rainbow_cupcake:'cupcake',treat_berry_tart:'tart'},EN52={origami_paper_boat:'boat',origami_flutter_butterfly:'butterfly',origami_star_crown:'crown',origami_friendly_fox:'fox'};
function decoWorld(){if(typeof WD==='undefined'||!WD)return;const host=$('wdBody');if(!host)return;
  if(WD.k==='bakery'&&window.BDS_BAKERY_STUDIO_PACK50)shelf('k3W50',host,'Fırındaki kelimeler',window.BDS_BAKERY_STUDIO_PACK50.treats.map(x=>({en:EN50[x.id]||x.id,tr:x.title,sv:pkv('BAKERY_STUDIO_PACK50','renderBakeryTreatSvg',x.id,uid('t'))})).filter(x=>x.sv),'BAKERY_STUDIO_PACK50','playOvenDingCue');
  if(WD.k==='crafts'&&window.BDS_ORIGAMI_STUDIO_PACK52)shelf('k3W52',host,'Kâğıttan neler yaptık?',window.BDS_ORIGAMI_STUDIO_PACK52.models.map(x=>({en:EN52[x.id]||x.id,tr:x.title,sv:pkv('ORIGAMI_STUDIO_PACK52','renderOrigamiModelSvg',x.id,x.defaultFill,uid('o'))})).filter(x=>x.sv),'ORIGAMI_STUDIO_PACK52','playPaperFoldCue')}
// ---- 51 Çıkartma sandığı & 53 İyilik çiçekleri: Hazinem başlığında parlayan sandık, satırlarda yaprak / meyve / çiçek çizimleri ----
const HZ53={'İyilik yaprakları':'bloom_helping_leaf','İyilik meyveleri':'bloom_thankyou_apple','Sakinlik çiçekleri':'bloom_sharing_flower'};
function decoAlbum(){const h=$('hazine');if(!h||h.hidden)return;const t=h.querySelector('.hz-h');
  if(t&&!t.querySelector('.k3-ic')){const sv=pkv('STICKER_MAGIC_PACK51','renderAlbumSceneSvg','scene_glowing_treasure_chest',uid('ch'));if(sv)t.insertAdjacentHTML('afterend',`<div class="k3-banner k3-chest" aria-hidden="true">${sv}</div>`),t.insertAdjacentHTML('afterbegin','<i class="k3-ic" hidden></i>')}
  h.querySelectorAll('.hz-l > *').forEach(r=>{const k=Object.keys(HZ53).find(n=>r.textContent.includes(n));const ic=r.querySelector('.hz-ics');if(!k||!ic||ic.dataset.k3)return;
    const n=Math.max(1,[...ic.textContent].filter(c=>c.trim()).length),sv=pkv('KINDNESS_MOOD_PACK53','renderKindnessBloomSvg',HZ53[k],uid('bl'));if(!sv)return;
    ic.innerHTML=Array.from({length:Math.min(8,young()?n:1)},()=>`<span class="k3-bl">${sv.replace(/id="([^"]+)"/g,'id="$1_'+(++U)+'"').replace(/url\(#([^)]+)\)/g,'url(#$1_'+U+')')}</span>`).join('');ic.dataset.k3=1})}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#albTop [data-at]'))setTimeout(()=>{try{decoAlbum()}catch(x){}},60)});
// ---- 54 Aile sofra kartları: ebeveyn panelindeki Sofra Kartı'na dört sohbet kartı (soru + ebeveyn ipucu) ----
if(typeof renderSofra==='function'){const _so=renderSofra;renderSofra=function(...a){const r=_so.apply(this,a);try{deco54()}catch(e){}return r}}
function deco54(){const el=$('pSof'),K=window.BDS_FAMILY_KEEPSAKE_PACK54;if(!el||!K||$('k3Sof'))return;const d=new Date(),c=K.cards[(d.getDate()+d.getMonth())%K.cards.length];
  const sv=pkv('FAMILY_KEEPSAKE_PACK54','renderDinnerCardSvg',c.id,uid('dc'));
  el.insertAdjacentHTML('beforeend',`<div class="k3-sof" id="k3Sof">${box(sv,'k3-sofc')}<div><b>Bu akşamın sohbet kartı · ${esc(c.themeTr)}</b><p>${esc(c.questionTr)}</p><p class="small">${esc(c.followUpTr)}</p></div></div>`)}
// ---- 55 Kasaba mevsimleri: haritaya mevsimin havası (yaprak, kar, çiçek) hafif bir katman olarak ----
function deco55(){const m=$('wMap');if(!m||m.querySelector('.k3-ssn'))return;const mo=new Date().getMonth(),k=mo<2||mo===11?'season_winter_snowfall':mo<5?'season_spring_blossoms':mo<8?'season_summer_sunbeams':'season_autumn_leaves';
  const sv=pkv('TOWN_FRIENDS_SEASONS_PACK55','renderTownSeasonOverlaySvg',k,uid('se'));if(sv)m.insertAdjacentHTML('beforeend',`<div class="k3-ssn" aria-hidden="true">${sv}</div>`)}
// ---- 56 Sesli sözlük: Konuş ekranında sekiz resimli kelime; dokununca kelime ve örnek cümle ----
function deco56(){const K=window.BDS_BILINGUAL_DICTIONARY_PACK56,host=$('talk');if(!K||!host)return;
  shelf('k3W56',host,'Sesli sözlük',K.words.map(x=>({en:x.en.toLowerCase(),tr:x.tr,say:x.en+'! '+x.exampleEn,sv:pkv('BILINGUAL_DICTIONARY_PACK56','renderWordCardSvg',x.id,uid('w'))})).filter(x=>x.sv),'BILINGUAL_DICTIONARY_PACK56','playWordChimeCue')}
// ---- 57 Canlı teraryum: altta dört büyük bakım düğmesi (sula, yemle, tara, çal); teraryumun kendi bakım tepkisini çalıştırır ----
const T57={water:['water','water_bloom'],treat:['berry','feed_bounce'],brush:['brush','dance'],bell:['bell','dance']};
function deco57(){const K=window.BDS_LIVING_TERRARIUM_PACK57,C=window.BDS_TERRARIUM_CONFIG,host=$('terra');if(!K||!C||!host||$('k3Care'))return;
  const pick=rt=>(C.TERRARIUM_CARE_ITEMS.find(x=>x.reactionType===rt)||C.TERRARIUM_CARE_ITEMS.find(x=>!['water_bloom','feed_bounce'].includes(x.reactionType))||{}).id;
  const vt=$('vTerra');if(!vt)return;vt.insertAdjacentHTML('afterend',`<div class="k3-row k3-care" id="k3Care" role="group" aria-label="Bakım">${K.tools.map(x=>{const m=T57[x.effect]||[x.effect,''];return `<button class="k3-w" data-k3care="${esc(pick(m[1])||'')}" data-k3e="${esc(x.effect)}" aria-label="${esc(x.actionLabel||x.title)}">${box(pkv('LIVING_TERRARIUM_PACK57','renderTerrariumToolSvg',x.id,uid('tl')),'k3-wi')}<b>${esc(x.actionLabel||x.title)}</b><small lang="en">${esc(m[0])}</small></button>`}).join('')}</div>`)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-k3care]');if(!b)return;cue('LIVING_TERRARIUM_PACK57','playTerrariumCareCue',b.dataset.k3e);
  if(b.dataset.k3care&&typeof terCare==='function')try{terCare(b.dataset.k3care)}catch(x){}b.classList.remove('k3-hop');void b.offsetWidth;b.classList.add('k3-hop')});

// ---- Sprint 13 · Paket 58–72 (v2b kitleri; dönüştürmede window.BDS_PACKNN): dünyalarda kelime rafları + birkaç ekrana özel bağlantı ----
// [paket, dizi, çizim işlevi, ek argümanlar, raf başlığı, süzgeç]: her öğenin en / tr adı kitin kendi verisinden
const WSH={park:[[58,'SHAPE_FRIENDS_4','renderShapeFriendSvg',[],'Şekil dostları'],[58,'COLOR_JARS_4','renderColorJarSvg',[null],'Renk kavanozları']],
  routine:[[59,'DAILY_ROUTINES_6','renderRoutineStepSvg',[],'Günlük işler']],library:[[60,'STORYBOOKS_4','renderStorybookCoverSvg',[],'Raftaki kitaplar']],
  farm:[[61,'EXPLORER_CARDS_6','renderExplorerCardSvg',[],'Çiftlikte neler var?',x=>x.worldKey==='farm']],ocean:[[61,'EXPLORER_CARDS_6','renderExplorerCardSvg',[],'Denizde neler var?',x=>x.worldKey==='ocean']],
  space:[[61,'EXPLORER_CARDS_6','renderExplorerCardSvg',[],'Uzayda neler var?',x=>x.worldKey==='space']],theater:[[62,'PUPPET_ACTORS_4','renderPuppetActorSvg',[],'Kuklalar']],
  party:[[62,'PARTY_STAGE_ITEMS_4','renderPartyStageItemSvg',[3],'Parti masası']],dino:[[64,'DINO_FRIENDS_3','renderDinoFriendSvg',[],'Dost dinozorlar'],[64,'FOSSIL_TILES_3','renderFossilTileSvg',[3],'Fosiller']],
  train:[[65,'TRAIN_WAGONS_4','renderTrainWagonSvg',[],'Vagonlar']],camp:[[65,'CAMP_TREASURES_4','renderCampTreasureSvg',[],'Kamp hazineleri']],
  science:[[66,'PLANT_STAGES_4','renderPlantStageSvg',[],'Tohumdan çiçeğe']],weather:[[66,'WEATHER_FRIENDS_4','renderWeatherFriendSvg',[],'Hava dostları']],
  winter:[[67,'WINTER_TREATS_4','renderWinterTreatSvg',[],'Kış kelimeleri']],beach:[[68,'BEACH_FRIENDS_4','renderBeachFriendSvg',[],'Kumsalda neler var?'],[68,'SANDCASTLE_STAGES_4','renderSandcastleStageSvg',[],'Kumdan kale']],
  carnival:[[69,'CARNIVAL_GAMES_4','renderCarnivalGameSvg',[],'Lunapark']],meadow:[[70,'MEADOW_BUGS_4','renderMeadowBugSvg',[],'Çayır böcekleri'],[70,'MEADOW_TOOLS_4','renderMeadowToolSvg',[],'Kâşif çantası']],
  sports:[[71,'SPORTS_MOVES_4','renderSportsMoveSvg',[],'Hareketler'],[71,'SPORTS_REWARDS_4','renderSportsRewardSvg',[],'Spor eşyaları']],
  toyshop:[[72,'SHOP_TOYS_4','renderShopToySvg',[],'Oyuncakçı rafı'],[72,'CASTLE_BLOCKS_4','renderCastleBlockSvg',[],'Şato blokları']]};
const enOf=x=>x.en||x.titleEn||x.nameEn||x.labelEn||'',trOf=x=>x.tr||x.titleTr||x.nameTr||x.labelTr||x.title||'';
function decoWorldV2(){if(typeof WD==='undefined'||!WD)return;const L=WSH[WD.k],host=$('wdBody');if(!L||!host)return;
  L.forEach(([n,arr,fn,ex,title,ok],i)=>{const K=window['BDS_PACK'+n];if(!K||!Array.isArray(K[arr]))return;const g='PACK'+n;
    shelf(`k3V${n}_${WD.k}_${i}`,host,title,K[arr].filter(ok||(()=>true)).map(x=>({en:enOf(x),tr:trOf(x),sv:pkv(g,fn,x.id,...ex,uid('v'))})).filter(x=>x.sv&&x.en),g)});
  if(WD.k==='winter')snowman()}
// 67 Kardan adamı giydir: aksesuara dokununca kardan adam onu takar ve adı söylenir
let SM=[];
function snowman(){const K=window.BDS_PACK67,host=$('wdBody');if(!K||!host)return;let el=$('k3Snow');if(el)el.remove();SM=SM.filter(id=>K.SNOWMAN_ACCESSORIES_4.some(a=>a.id===id));
  host.insertAdjacentHTML('beforeend',`<section class="k3-shelf" id="k3Snow" aria-label="Kardan adamı giydir"><h3 class="sec">Kardan adamı giydir</h3><div class="k3-snow" id="k3SnowFig" aria-hidden="true">${pkv('PACK67','renderDressableSnowmanSvg',SM,uid('sm'))}</div>
    <div class="k3-row">${K.SNOWMAN_ACCESSORIES_4.map(a=>`<button class="k3-w${SM.includes(a.id)?' on':''}" data-k3sm="${a.id}" aria-label="${esc(a.en)}">${box(pkv('PACK67','renderSnowmanAccessorySvg',a.id,uid('sa')),'k3-wi')}<b lang="en">${esc(a.en)}</b><small>${esc(a.tr)}</small></button>`).join('')}</div></section>`)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-k3sm]');if(!b)return;const K=window.BDS_PACK67,a=K&&K.SNOWMAN_ACCESSORIES_4.find(x=>x.id===b.dataset.k3sm);if(!a)return;SFX.pop();
  SM=SM.includes(a.id)?SM.filter(x=>x!==a.id):SM.concat(a.id);cue('PACK67','playWinterCue','dress');const f=$('k3SnowFig');if(f)f.innerHTML=pkv('PACK67','renderDressableSnowmanSvg',SM,uid('sm'));b.classList.toggle('on',SM.includes(a.id));
  try{say(a.en)}catch(x){}try{heard(a.en.toLowerCase(),a.tr,'kit')}catch(x){}});
// 63 Kardeş panosu: "Kim oynuyor?" ekranının üstünde; 72 Aile yıldız kavanozu + 66 başarı belgesi: ebeveyn panelinde
function deco63(){const w=$('who');if(!w||$('k3Who')||!window.BDS_PACK63)return;const sv=pkv('PACK63','renderFreedrawProfileSceneSvg','scene_sibling_profiles_board',uid('wb'));const h=w.querySelector('.hdr')||w.firstElementChild;
  if(sv&&h)h.insertAdjacentHTML('afterend',`<div class="k3-banner k3-who" id="k3Who" aria-hidden="true">${sv}</div>`)}
function deco72(){const pb=$('parent');if(!pb||!window.BDS_PACK72)return;let c=$('k3Jar');const pr=(typeof profiles!=='undefined'&&profiles)||[];
  const tot=pr.reduce((n,x)=>{try{return n+((S.get('p_'+x.id,null)||{}).stars||0)}catch(e){return n}},0);
  const sv=pkv('PACK72','renderFamilyStarJarSvg',tot,Math.max(1,pr.length),uid('jar'));if(!sv)return;if(!c){pb.insertAdjacentHTML('beforeend','<div class="card k3-jar" id="k3Jar"></div>');c=$('k3Jar')}
  c.innerHTML=`<h3>🫙 Aile yıldız kavanozu</h3><div class="k3-jarw">${box(sv,'k3-jarsv')}<p class="small">Bu cihazdaki ${pr.length>1?pr.length+' çocuğun':'çocuğunuzun'} topladığı yıldızlar tek kavanozda: <b>${tot}</b> ★. Yarış yok; kavanoz birlikte dolar.</p></div>`}
function deco66(){const pb=$('parent');if(!pb||!window.BDS_PACK66||$('k3Cert'))return;const pr=(()=>{try{return prof()||{}}catch(e){return {}}})();let n=0,st=0;try{n=(gnL()||[]).length}catch(e){}try{st=Object.keys(P.pjDone||{}).length+((P.done||[]).length)}catch(e){}
  pb.insertAdjacentHTML('beforeend',`<div class="card k3-cert" id="k3Cert"><h3>🏅 Başarı belgesi</h3><p class="small">Çocuğunuzun bu cihazdaki emeklerinden bir belge. İsterseniz ekran görüntüsünü alıp saklayabilirsiniz; hiçbir yere gönderilmez.</p><button class="btn sm" id="k3CertGo">Belgeyi göster</button><div id="k3CertBox" hidden></div></div>`)}
document.addEventListener('click',e=>{if(!(e.target.closest&&e.target.closest('#k3CertGo')))return;const b=$('k3CertBox');if(!b)return;const pr=(()=>{try{return prof()||{}}catch(x){return {}}})();let n=0,st=0;
  try{n=(gnL()||[]).length}catch(x){}try{st=Object.keys(P.pjDone||{}).length+((P.done||[]).length)}catch(x){}
  const sv=pkv('PACK66','buildAchievementCertificateSvg',{childName:pr.name||'Minik Kâşif',ageBand:(pr.age||5)<=4?'3–4':'5–7',artworksCount:n,storiesCount:st,fossilsCount:0,wagonsCount:0,plantStage:0,rainbowsCount:0,routinesCount:0});b.innerHTML=box(sv,'k3-certsv');b.hidden=!sv;SFX.ok()});
// ---- Sprint 14 · Paket 73–87: Keşif Odaları (Oyunlar ekranında kart → 15 oda → sahne + kelime rafları; Masal Kurucu'da kendi masalını kur) ----
// [paket, emoji, başlık, [[dizi, çizim işlevi, ek argümanlar, raf başlığı]]]; sahne: paketin *_SCENES dizisinin ilk öğesi, adı "Scene" geçen ilk çizim işleviyle
const ODA=[[73,'🍓','Masal Mutfağı',[['KITCHEN_INGREDIENTS_4','renderKitchenIngredientSvg',[],'Malzemeler'],['PICNIC_TREATS_4','renderPicnicTreatSvg',[],'Piknik sepeti']]],
  [74,'📚','Masal Kurucu',[['STORY_HEROES_4','renderStoryHeroSvg',[],'Kahramanlar'],['STORY_OBJECTS_4','renderStoryObjectSvg',[],'Sihirli eşyalar']]],
  [75,'🗺️','Büyük Kâşif Atlası',[['PRAISE_STAMPS_4','renderPraiseStampSvg',[],'Aferin damgaları']]],
  [76,'🐾','Minik Veteriner',[['VET_PATIENTS_4','renderVetPatientSvg',[true],'Dostlarımız'],['VET_TOOLS_4','renderVetToolSvg',[],'Veteriner çantası']]],
  [77,'🔭','Yıldız Gözlemevi',[['CONSTELLATIONS_4','renderConstellationCardSvg',[],'Takımyıldızlar'],['MOON_PHASES_4','renderMoonPhaseSvg',[],'Ayın halleri']]],
  [78,'🎈','Bulut Postanesi',[['BALLOON_STYLES_4','renderBalloonStyleSvg',[],'Sıcak hava balonları'],['CLOUD_ISLANDS_4','renderCloudStampSvg',[],'Bulut adaları']]],
  [79,'🔦','Gölge Tiyatrosu',[['SHADOW_FIGURES_4','renderShadowFigureSvg',[],'Gölge figürleri'],['LANTERN_FILTERS_4','renderLanternFilterSvg',[],'Fener ışıkları']]],
  [80,'🐠','Minik Denizaltı',[['OCEAN_WONDERS_4','renderOceanWonderSvg',[],'Deniz canlıları'],['SUB_DEPTHS_4','renderDepthBadgeSvg',[],'Derinlikler']]],
  [81,'🎡','Macera Çarkı',[['WHEEL_SLICES_4','renderWheelSliceSvg',[],'Çarkın dilimleri']]],
  [82,'🚒','Minik İtfaiye',[['RESCUE_MISSIONS_4','renderRescueMissionSvg',[],'Yardım görevleri'],['RESCUE_TOOLS_4','renderRescueToolSvg',[],'İtfaiye araçları']]],
  [83,'🏺','Sihirli Çömlekçi',[['POTTERY_SHAPES_4','renderPotteryShapeSvg',[],'Kilden neler yaptık?'],['POTTERY_STAMPS_4','renderPotteryStampBadgeSvg',[],'Damgalar']]],
  [84,'💐','Çiçekçi Dükkânı',[['SEASONAL_FLOWERS_4','renderFlowerStemSvg',[],'Çiçekler'],['BOUQUET_VASES_4','renderVaseOptionSvg',[],'Vazolar']]],
  [85,'⛵','Deniz Feneri',[['HARBOR_BOATS_4','renderHarborBoatSvg',[],'Limandaki tekneler'],['HARBOR_STAMPS_4','renderHarborStampSvg',[],'Liman damgaları']]],
  [86,'🐝','Arı Kovanı',[['MEADOW_BLOSSOMS_4','renderMeadowBlossomSvg',[],'Çiçekler'],['BEE_HONEY_ITEMS_4','renderBeeItemSvg',[],'Arı ve bal']]],
  [87,'🎬','Masal Sineması',[['MINI_FILMS_4','renderFilmPosterSvg',[],'Minik filmler'],['CINEMA_SNACKS_4','renderCinemaSnackSvg',[],'Sinema atıştırmalıkları']]],
  // Sprint 15 · Paket 88–96
  [88,'🍎','Çiftçi Pazarı',[['MARKET_PRODUCE_4','renderMarketProduceSvg',[],'Meyve ve sebzeler'],['MARKET_TOOLS_4','renderMarketToolSvg',[],'Pazar eşyaları']]],
  [89,'🐦','Kuş Evi',[['FOREST_BIRDS_4','renderForestBirdSvg',[],'Orman kuşları'],['BIRDHOUSE_DECORS_4','renderBirdhouseDecorSvg',[],'Kuş evi süsleri']]],
  [90,'🏛️','Masal Müzesi',[['MUSEUM_EXHIBIT_POOL_8','renderMuseumExhibitSvg',[],'Müzedeki eserler']]],
  [91,'🎶','Müzik Kutusu',[['MUSICBOX_FIGURINES_4','renderMusicBoxFigurineSvg',[],'Dans eden figürler'],['MUSICBOX_FINISHES_4','renderMusicBoxFinishSvg',[],'Kutu renkleri']]],
  [92,'🌬️','Rüzgâr Değirmeni',[['PINWHEEL_PALETTES_4','renderPinwheelDesignSvg',[],'Fırıldaklar'],['PINWHEEL_CENTERS_4','renderPinwheelCenterSvg',[],'Fırıldak düğmeleri']]],
  [93,'✉️','Minik Postane',[['POSTAGE_STAMPS_4','renderPostageStampSvg',[],'Pullar'],['WAX_SEALS_4','renderWaxSealSvg',[],'Mühürler']]],
  [94,'🕰️','Guguklu Saat',[['CLOCK_TIMES_4','renderClockTimeCardSvg',[],'Günün saatleri'],['CLOCK_FRAMES_4','renderClockFrameEmblemSvg',[],'Saat çerçeveleri']]],
  [95,'🪁','Uçurtma Tepesi',[['KITE_SHAPES_4','renderKiteShapeSvg',[],'Uçurtmalar'],['KITE_RIBBONS_4','renderKiteRibbonSvg',[],'Kurdeleler']]],
  [96,'🏮','Gece Feneri',[['NIGHT_FRIENDS_4','renderNightFriendSvg',[],'Gece dostları'],['LANTERN_COLORS_4','renderPaperLanternSvg',[],'Fenerler']]],
  // Sprint 16 · Paket 97–99
  [97,'⛵','Kâğıt Gemi Deresi',[['PAPER_BOATS_4','renderPaperBoatCardSvg',[],'Kâğıt gemiler'],['RAIN_UMBRELLAS_4','renderRainUmbrellaSvg',[],'Müzikli şemsiyeler']]],
  [98,'🍪','Kurabiye Çay Saati',[['COOKIE_SHAPES_4','renderCookieShapeSvg',[],'Kurabiyeler'],['COOKIE_ICINGS_4','renderIcingSwirlSvg',[],'Kremalar']]],
  [99,'🔮','Büyülü Kar Küresi',[['GLOBE_WORLDS_4','renderGlobeWorldCardSvg',[],'Minik dünyalar'],['GLOBE_PARTICLES_4','renderGlobeParticleCardSvg',[],'Kar küresi süsleri']]],
  // Sprint 17 · Paket 101–109 (Sezon 2)
  [101,'🌳','Ağaç Evi Salıncağı',[['SWING_STYLES_4','renderSwingStyleCardSvg',[],'Salıncaklar'],['TREE_SIGHTS_4','renderTreeSightCardSvg',[],'Ağaçtan neler görünüyor?']]],
  [102,'🫧','Baloncuk Bahçesi',[['BUBBLE_WANDS_4','renderBubbleWandCardSvg',[],'Baloncuk çubukları'],['BUBBLE_TINTS_4','renderBubbleTintCardSvg',[],'Baloncuk renkleri']]],
  [103,'🚂','Yıldız Treni',[['TRAIN_CARS_4','renderTrainCarCardSvg',[],'Vagonlar'],['NIGHT_STOPS_4','renderNightStopCardSvg',[],'Gece durakları']]],
  [104,'🍦','Dondurma Arabası',[['ICE_CREAM_FLAVORS_4','renderIceCreamScoopCardSvg',[],'Tatlar'],['ICE_CREAM_EXTRAS_4','renderIceCreamExtraCardSvg',[],'Külah ve süsler']]],
  [105,'🌈','Kaleydoskop',[['PRISM_CRYSTALS_4','renderPrismCrystalCardSvg',[],'Kristaller'],['LIGHT_PALETTES_4','renderLightPaletteCardSvg',[],'Işık renkleri']]],
  [106,'🪚','Minik Marangoz',[['WOODEN_TOYS_4','renderWoodenToyCardSvg',[],'Ahşap oyuncaklar'],['CRAFT_TOOLS_4','renderCraftToolCardSvg',[],'Aletler']]],
  [107,'💧','Su Çarkı',[['WATERWHEEL_STYLES_4','renderWaterwheelCardSvg',[],'Su çarkları'],['WATER_FLOWS_4','renderWaterFlowCardSvg',[],'Su akışları']]],
  [108,'🎐','Rüzgâr Çanı',[['CHIME_MATERIALS_4','renderChimeMaterialCardSvg',[],'Çanlar'],['WIND_TAGS_4','renderWindTagCardSvg',[],'Rüzgâr kartları']]],
  [109,'🍁','Yaprak Defteri',[['BOTANICAL_LEAVES_4','renderBotanicalLeafCardSvg',[],'Yapraklar'],['BOTANICAL_STAMPS_4','renderBotanicalStampCardSvg',[],'Damgalar']]],
  // Paket 110–112 (Sezon 2 Bölüm 4): uçurtma tepesi, kâğıt tekne yolculuğu (97 Kâğıt Gemi Deresi'nden ayrı), yıldızlı kamp
  [110,'🪁','Uçurtma Tepesi',[['KITE_DESIGNS_4','renderKiteCardSvg',[],'Uçurtmalar'],['KITE_CHARMS_4','renderKiteCharmCardSvg',[],'Kurdele süsleri']]],
  [111,'🛶','Kâğıt Tekne Yolculuğu',[['PAPER_BOATS_4','renderPaperBoatCardSvg',[],'Kâğıt tekneler'],['BROOK_STOPS_4','renderBrookStopCardSvg',[],'Dere durakları']]],
  [112,'🏕️','Yıldızlı Kamp',[['CAMP_GEAR_4','renderCampGearCardSvg',[],'Kamp eşyaları'],['CAMP_CONSTELLATIONS_4','renderConstellationCardSvg',[],'Takımyıldızlar']]]];
// Sprint 16 · 27 oda 4 temada (küçük yaş için önce 4 seçenek). Tema adları ve zil kartları Paket 100'ün 4 "anı" temasından; paketin
// "100 paket / 1211 çizim" madalyonları ve diploması çocuğun kendi yaptıklarını göstermediği için kullanılmıyor.
const GRUP=[['art_colors','🎨','Sanat ve Renkler','Art and colors',[79,83,84,87,91,92,95,102,105,108,110]],
  ['nature_science','🌿','Doğa ve Bilim','Nature and science',[77,78,80,86,89,97,99,101,107,109,111]],
  ['story_language','📖','Masal ve Dil','Stories and words',[74,75,81,90,93,96,103,112]],
  ['care_routines','🧺','Şefkat ve Rutin','Care and routines',[73,76,82,85,88,94,98,104,106]]];
let ODA_G=null;
// aynı çizim birden çok kez sayfaya girince iç kimlikler çakışmasın (82–87 kitleri uid almıyor)
const tekil=sv=>{if(!sv)return sv;const k='u'+(++U);return sv.replace(/id="([^"]+)"/g,`id="$1_${k}"`).replace(/url\(#([^)]+)\)/g,`url(#$1_${k})`).replace(/href="#([^"]+)"/g,`href="#$1_${k}"`)};
const odaK=n=>window['BDS_PACK'+n];
function odaSahne(n){const K=odaK(n);if(!K)return '';const sc=Object.entries(K).find(([a,v])=>Array.isArray(v)&&/SCENES/.test(a)&&v[0]&&v[0].id),fn=Object.keys(K).find(k=>/^render.*Scene/.test(k)&&!/Stage/.test(k)&&typeof K[k]==='function');
  if(sc&&fn)return tekil(pkv('PACK'+n,fn,sc[1][0].id,uid('os')));const st=Object.keys(K).find(k=>/^render.*Stage/.test(k)&&typeof K[k]==='function');return st?tekil(pkv('PACK'+n,st,{})):''}
function odaAc(g){const L=ODA.filter(([n])=>odaK(n));if(!L.length)return;const G=GRUP.find(x=>x[0]===g);ODA_G=G?g:null;let o=$('k3Oda');if(!o){document.body.insertAdjacentHTML('beforeend','<div id="k3Oda" class="ruya md-ov k3-oda" role="dialog" aria-modal="true" aria-label="Keşif Odaları"></div>');o=$('k3Oda')}
  if(!G){const P100=odaK(100);o.innerHTML=`<div class="md-box k3-odabox"><h3 class="md-h"><span aria-hidden="true">🧭</span> Keşif Odaları</h3><div class="k3-odalar k3-gruplar">${GRUP.map(([id,em,t,en,ns])=>{const v=ns.filter(n=>L.some(x=>x[0]===n));if(!v.length)return '';
      const sv=P100?tekil(pkv('PACK100','renderJubileeMemoryBellCardSvg',id)):'';return `<button class="k3-odab k3-grupb" data-k3grup="${id}" data-k3odalar=",${v.join(',')}," aria-label="${esc(t)}"><span class="k3-odasv" aria-hidden="true">${sv||em}</span><b><span aria-hidden="true">${em}</span> ${esc(t)}</b><small lang="en">${esc(en)}</small></button>`}).join('')}</div>
    <button class="btn md-x" data-k3odax aria-label="Kapat">${qBtn('✖️','Kapat')}</button></div>`;o.classList.add('on');o.scrollTop=0;try{guide('Pick a corner to explore!','Hangi köşeyi keşfedelim?')}catch(e){}return}
  const LG=L.filter(([n])=>G[4].includes(n));
  o.innerHTML=`<div class="md-box k3-odabox"><h3 class="md-h"><span aria-hidden="true">${G[1]}</span> ${esc(G[2])}</h3><div class="k3-odalar">${LG.map(([n,em,t])=>`<button class="k3-odab" data-k3oda="${n}" aria-label="${esc(t)}"><span class="k3-odasv" aria-hidden="true">${odaSahne(n)||em}</span><b><span aria-hidden="true">${em}</span> ${esc(t)}</b></button>`).join('')}</div>
    <div class="k3-odanav"><button class="btn md-x" data-k3grupgeri aria-label="Köşeler">${qBtn('🧭','Köşeler')}</button><button class="btn md-x" data-k3odax aria-label="Kapat">${qBtn('✖️','Kapat')}</button></div></div>`;o.classList.add('on');o.scrollTop=0;try{guide('Which room shall we visit?','Hangi odaya gidelim?')}catch(e){}}
let MK=null;
function odaGir(n){try{if(P){const A=P.at25=P.at25||{},d=dk();if(!A.gun||A.gun.d!==d)A.gun={d,n:[]};if(!A.gun.n.includes(n)){A.gun.n.push(n);save()}}}catch(e){}const R=ODA.find(x=>x[0]===n),K=odaK(n),o=$('k3Oda');if(!R||!K||!o)return;o.dataset.oda=n;if(!ODA_G){const g=GRUP.find(x=>x[4].includes(n));if(g)ODA_G=g[0]}const [,em,t,raflar]=R;
  o.innerHTML=`<div class="md-box k3-odabox"><h3 class="md-h"><span aria-hidden="true">${em}</span> ${esc(t)}</h3><div class="k3-banner" aria-hidden="true">${odaSahne(n)}</div><div id="k3OdaIc"></div>
    ${n===74?`<section class="k3-shelf" id="k3Kur"><h3 class="sec">Kendi masalını kur</h3><p class="small">Bir kahraman, bir yer ve bir eşya seç; Umi masalını anlatsın.</p>
      <div class="k3-row">${K.STORY_PLACES_4.map(x=>`<button class="k3-w" data-k3kur="p" data-id="${x.id}" aria-label="${esc(x.en)}"><span class="k3-em" aria-hidden="true">${{place_cloud_castle:'🏰',place_coral_cove:'🐚',place_star_forest:'🌲',place_dino_valley:'🦕'}[x.id]||'📍'}</span><b lang="en">${esc(x.en)}</b><small>${esc(x.tr)}</small></button>`).join('')}</div>
      <button class="btn big" id="k3KurGo" aria-label="Masalı anlat">${qBtn('📖','Masalı anlat')}</button><div id="k3KurOut" aria-live="polite"></div></section>`:''}
    <div class="k3-odanav"><button class="btn md-x" data-k3odageri aria-label="Odalar">${qBtn('🧭','Odalar')}</button><button class="btn md-x" data-k3odax aria-label="Kapat">${qBtn('✖️','Kapat')}</button></div></div>`;
  const ic=$('k3OdaIc');MG=null;if(MINI[n])mgKur(n,ic);raflar.forEach(([arr,fn,ex,title],i)=>{const g='PACK'+n;if(!Array.isArray(K[arr]))return;
    shelf(`k3O${n}_${i}`,ic,title,K[arr].map(x=>({en:enOf(x),tr:trOf(x),sv:tekil(pkv(g,fn,x.id,...ex,uid('o'))),id:x.id})).filter(x=>x.sv&&x.en),g)});
  if(n===74){MK={h:K.STORY_HEROES_4[0].id,p:K.STORY_PLACES_4[0].id,o:K.STORY_OBJECTS_4[0].id};ic.querySelectorAll('#k3O74_0 .k3-w,#k3O74_1 .k3-w').forEach((b,i)=>{const sec=b.closest('section').id;b.dataset.k3kur=sec==='k3O74_0'?'h':'o';b.dataset.id=sec==='k3O74_0'?K.STORY_HEROES_4[[...b.parentNode.children].indexOf(b)].id:K.STORY_OBJECTS_4[[...b.parentNode.children].indexOf(b)].id})}
  o.scrollTop=0;try{guide('Welcome to the '+(R[2]==='Masal Kurucu'?'story builder':'room')+'!',t+' odasına hoş geldin!')}catch(e){}}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
  if(t.closest('#k3OdaGo')){SFX.tap();odaAc();return}
  const r=t.closest('[data-k3oda]');if(r){SFX.pop();odaGir(+r.dataset.k3oda);return}
  if(t.closest('[data-k3odageri]')){SFX.tap();MG=null;odaAc(ODA_G||(GRUP.find(g=>g[4].includes(+(($('k3Oda')||{}).dataset||{}).oda))||[])[0]);return}
  if(t.closest('[data-k3grupgeri]')){SFX.tap();odaAc();return}
  const gr=t.closest('[data-k3grup]');if(gr){SFX.pop();odaAc(gr.dataset.k3grup);return}
  if(t.closest('[data-k3odax]')){SFX.tap();const o=$('k3Oda');if(o){o.classList.remove('on');o.innerHTML=''}MK=null;return}
  const k=t.closest('[data-k3kur]');if(k&&MK){MK[k.dataset.k3kur]=k.dataset.id;k.parentNode.querySelectorAll('.k3-w').forEach(x=>x.classList.toggle('on',x===k));return}
  if(t.closest('#k3KurGo')&&MK){const K=odaK(74);let st=null;try{st=K.buildCustomStory(MK.h,MK.p,MK.o)}catch(x){}const out=$('k3KurOut');if(!st||!out)return;SFX.ok();
    out.innerHTML=`<div class="k3-masal"><b lang="en">${esc(st.titleEn)}</b><small>${esc(st.titleTr)}</small>${st.pages.map(pg=>`<p><span lang="en">${esc(pg.en)}</span><br><small>${esc(pg.tr)}</small> ${bilPair(pg.en,pg.tr,{cls:'sm'})}</p>`).join('')}</div>`;
    try{say([st.titleEn].concat(st.pages.map(pg=>pg.en)).join(' '))}catch(x){}}});
// ---- Sprint 15 · Keşif Odalarında mini oyunlar (paketin kendi sahne çizimi oyunun durumunu çizer): 82 İtfaiye, 83 Çömlekçi, 84 Çiçekçi, 86 Arı Kovanı ----
// Kaybetmek yok: yanlış seçimde paketin nazik ipucu söylenir; bitince yıldız ve kutlama cümlesi. Düğmeler ≥ 96 px.
let MG=null;
const mgBtn=(attr,sv,en,tr,on)=>`<button class="k3-w${on?' on':''}" ${attr} aria-label="${esc(en)}">${sv?box(tekil(sv),'k3-wi'):''}<b lang="en">${esc(en)}</b><small>${esc(tr)}</small></button>`;
const mgRow=(title,html)=>`<h4 class="k3-mgh">${esc(title)}</h4><div class="k3-row">${html}</div>`;
/* Sprint 29: 22 oda oyunu kesif-oyun.js'te (önce yüklenir); köprü kitler.js'in adlarını çağrı anında okur */
const {MINI,rnd}=window.BDS_KESIF_OYUN({box:(...x)=>box(...x),cue:(...x)=>cue(...x),mgBtn:(...x)=>mgBtn(...x),mgRow:(...x)=>mgRow(...x),tekil:(...x)=>tekil(...x),mgCiz:()=>mgCiz(),MG:()=>MG});
// Sprint 24 A + B: oda oyunu bitince kelime Kelime Rafım'a ("Oyunda") ve akşamın sohbet sorusuna (atolye15 Kasaba Günlüğü, k:'oda')
const ODA_KAZAN={101:['bird','salıncak','Bugün ağaç evdeki salıncakta yükseldin. Yukarıdan en çok neyi görmek isterdin?'],102:['rainbow','baloncuk','Bugün baloncuk üfleyip patlattın. En büyük baloncuk ne kadar büyüktü?'],
  103:['train','Yıldız Treni','Bugün Yıldız Treniyle gece duraklarını gezdin. Bir trene binsen nereye giderdin?'],104:['icecream','dondurma','Bugün dostlarına dondurma ikram ettin. Sen hangi tadı seçerdin?'],
  105:['star','kaleydoskop','Bugün kaleydoskobu çevirip renkli desenler yaptın. En sevdiğin renk hangisiydi?'],106:['duck','marangoz','Bugün ahşap bir oyuncak yaptın. Evde birlikte ne yapabiliriz?'],
  107:['water','su çarkı','Bugün su çarkını yavaş ve hızlı döndürdün. Evde su nerelerde akıyor?'],108:['cloud','rüzgâr çanı','Bugün rüzgâr çanında Umi\'nin ezgisini çaldın. Birlikte bir ezgi mırıldanalım mı?'],
  109:['leaf','yaprak defteri','Bugün yaprak defterine yaprak presledin. Yarın dışarıda hangi yaprakları bulabiliriz?'],110:['kite','uçurtma','Bugün uçurtmanı rüzgârda uçurdun. Sence en yükseğe ne uçar?'],
  111:['boat','kâğıt tekne','Bugün kâğıt teknenle dereyi gezdin. Birlikte kâğıttan tekne yapalım mı?'],112:['star','Yıldızlı Kamp','Bugün yıldızları birleştirip bir takımyıldız yaptın. Bu akşam pencereden yıldızlara bakalım mı?']};
window.BDS_MG=()=>MG?{n:MG.n,G:MG.G}:null;// testler oyun durumunu okur (sipariş, ezgi)
window.BDS_ODA_Q=Object.fromEntries(Object.values(ODA_KAZAN).map(([,tr,q])=>[tr,q]));
function odaKazan(n){
  // Sprint 25 B: Keşif pasaportu (yalnız kazanılan damgalar; atolye7 pasHtml çizer) · A: kardeş için son oynanan oda (localStorage bds_odasib)
  try{const R=ODA.find(x=>x[0]===n);if(P&&R){const A=P.at25=P.at25||{};A.pas=A.pas||{};if(!A.pas[n]){A.pas[n]={d:dk(),em:R[1],t:R[2]};save()}}
    const nm=((typeof prof==='function'&&prof())||{}).name;if(typeof pid!=='undefined'&&pid&&nm){const L=JSON.parse(localStorage.getItem('bds_odasib')||'{}');L[pid]={n,d:dk(),nm:String(nm).slice(0,14)};localStorage.setItem('bds_odasib',JSON.stringify(L))}}catch(e){}
  const z=ODA_KAZAN[n];if(!z)return;const p=byId(z[0]);if(p){try{wctx(p.id,'oyun')}catch(e){}try{heard(p.en,p.tr,'oda')}catch(e){}}
  try{if(window.BDS_GUN&&BDS_GUN.add)BDS_GUN.add('oda',(p&&p.en)||z[0],z[1],p?p.id:'')}catch(e){}}

// ---- Sprint 26 A · Umi'nin sorusu: oda oyunu bitince iki resimli seçim ("Which one did you like?"); çocuk seçer, Umi kelimeyi tekrar eder. Doğru/yanlış yok.
function soruSor(n){if(!MG||MG.n!==n)return;const R=ODA.find(x=>x[0]===n),K=odaK(n),st=$('k3MgSahne');if(!R||!K||!st||$('k3Soru'))return;const [arr,fn,ex]=R[3][0];const L=(K[arr]||[]).filter(x=>x&&x.id&&enOf(x));if(L.length<2)return;
  const a=rnd(0,L.length-1);let b=rnd(0,L.length-2);if(b>=a)b++;const C=[L[a],L[b]];
  st.insertAdjacentHTML('afterend',`<div class="k3-soru" id="k3Soru" role="group" aria-label="Hangisini sevdin?"><p class="k3-soruh"><span aria-hidden="true">💬</span> <b lang="en">Which one did you like?</b> <small>Hangisini sevdin?</small></p><div class="k3-row">${C.map(x=>`<button class="k3-w" data-k3soru="${esc(x.id)}" aria-label="${esc(enOf(x))}">${box(tekil(pkv('PACK'+n,fn,x.id,...ex,uid('q'))),'k3-wi')}<b lang="en">${esc(enOf(x))}</b><small>${esc(trOf(x))}</small></button>`).join('')}</div></div>`);
  try{window.BDS_AT27&&BDS_AT27.mic($('k3Soru'))}catch(x){}/* Sprint 28 A: sesle seçim */
  try{guide(`Which one did you like? ${enOf(C[0])} or ${enOf(C[1])}?`,`Hangisini sevdin? ${trOf(C[0])} mi, ${trOf(C[1])} mi?`)}catch(x){}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-k3soru]');if(!b||!MG)return;const K=odaK(MG.n),R=ODA.find(x=>x[0]===MG.n);if(!K||!R)return;const x=(K[R[3][0][0]]||[]).find(q=>q.id===b.dataset.k3soru);const box2=$('k3Soru');if(box2)box2.remove();if(!x)return;SFX.ok();
  try{guide(`You like the ${enOf(x)}! ${enOf(x)}!`,`${trOf(x)} sevdin!`)}catch(q){}try{heard(enOf(x).toLowerCase(),trOf(x),'oda')}catch(q){}});
function mgCiz(){if(!MG)return;const K=odaK(MG.n),D=MINI[MG.n],st=$('k3MgSahne'),ct=$('k3MgCtl');if(!K||!st||!ct)return;st.innerHTML=tekil(D.sahne(K,MG.G))||'';ct.innerHTML=D.kontrol(K,MG.G)}
function mgKur(n,host){const D=MINI[n],K=odaK(n);if(!D||!K||!host)return;MG={n,G:D.ilk(K)};
  host.insertAdjacentHTML('afterbegin',`<section class="k3-shelf k3-oyun" id="k3Oyun"><h3 class="sec">${esc(D.baslik)}</h3><div class="k3-mgstage" id="k3MgSahne" aria-hidden="true"></div><div id="k3MgCtl"></div></section>`);mgCiz()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-mg]');if(!b||!MG)return;e.stopPropagation();SFX.tap();const K=odaK(MG.n);let r;
  try{r=MINI[MG.n].eylem(K,MG.G,b.dataset.mg,b.dataset.v)}catch(x){}
  if(r==='win'){SFX.win&&SFX.win();try{giveStar(1)}catch(x){}try{odaKazan(MG.n)}catch(x){}const nn=MG.n;setTimeout(()=>{try{soruSor(nn)}catch(x){}},1700)}
  const v=b.dataset.v&&(()=>{for(const a of Object.values(K))if(Array.isArray(a)){const x=a.find(q=>q&&q.id===b.dataset.v);if(x)return x}})();if(v&&enOf(v))try{heard(enOf(v).toLowerCase(),trOf(v),'oda')}catch(x){}
  mgCiz()},true);
function decoGames(){const L=$('gmList');if(!L||$('k3OdaGo')||!odaK(73))return;L.insertAdjacentHTML('beforebegin',`<button class="mv-card md-card" id="k3OdaGo"><span class="mv-ci" aria-hidden="true">🧭</span><span><small>${GRUP.length} köşe, ${ODA.length} oda, ${Object.keys(MINI).length} mini oyun</small><b>Keşif Odaları</b><i lang="en">Discovery rooms</i></span><em>Gir</em></button>`)}
// ---- ekran açılınca ve kitler yüklenince süsle ----
function deco(id){if(!pk3On('PAINT_STUDIO_PACK43'))return;
  try{({home:deco43,color:deco43c,story:deco44,listen:deco46,calm:deco47,atelier:deco48,tailor:()=>deco49('tailor'),garage:()=>deco49('garage'),world:()=>{decoWorld();decoWorldV2()},who:deco63,games:decoGames,album:decoAlbum,journey:deco55,talk:deco56,terra:deco57,
    parent:()=>{deco45();deco54();deco72();deco66()}}[id]||(()=>{}))()}catch(e){}}

// ---- Sprint 25 (S1 + A) · Ana ekranda Umi'nin oda önerisi: bugün girilmemiş bir oyunlu Keşif odası; akşam sakin odalar; kardeş dün bir odada oyun bitirdiyse önce o.
// Dokununca oda doğrudan açılır (3–4 yaşta Oyunlar'daki katlı listeye gerek kalmaz). Kart ≥ 96 px, sahne resmi + Umi söyler; okuma gerekmez.
const SAKIN_ODA=[103,112,99,108,111,107,105];
const odaSib=()=>{try{const L=JSON.parse(localStorage.getItem('bds_odasib')||'{}'),me=typeof pid!=='undefined'?pid:null,D=new Set([dkOff(1),dk()]);return Object.entries(L).filter(([k,x])=>k!==me&&x&&D.has(x.d)&&MINI[x.n]).map(([,x])=>x).sort((a,b)=>b.d===dk()?-1:1)[0]||null}catch(e){return null}};
function odaOneri(){const bugun=((P&&P.at25&&P.at25.gun&&P.at25.gun.d===dk())?P.at25.gun.n:[]);const L=ODA.filter(([n])=>MINI[n]&&!bugun.includes(n)).map(x=>x[0]);if(!L.length)return null;
  const sb=odaSib();if(sb&&L.includes(sb.n))return {n:sb.n,sib:sb};
  const H=night()?L.filter(n=>SAKIN_ODA.includes(n)):L,C=H.length?H:L;let h=0;const k=dk()+'|'+(typeof pid!=='undefined'?pid:'');for(let i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))>>>0;return {n:C[h%C.length]}}
function hubOda(){if(typeof scr==='undefined'||scr!=='hub'||!P)return;const go=()=>{if(scr!=='hub')return;let c=$('hubOda');const O=odaOneri();if(!O){if(c)c.remove();return}const R=ODA.find(x=>x[0]===O.n);if(!R)return;
    const hero=$('hubHero');if(!hero)return;if(!c){hero.insertAdjacentHTML('afterend','<button class="hub-oda" id="hubOda"></button>');c=$('hubOda')}
    c.dataset.n=O.n;c.dataset.sib=O.sib?O.sib.nm:'';const lab=O.sib?`${O.sib.nm} dün buradaydı: ${R[2]}. Sen de gitmek ister misin?`:`Umi'nin önerisi: ${R[2]}. Bugün buraya gidelim mi?`;c.setAttribute('aria-label',lab);
    c.innerHTML=`<span class="ho-sv" aria-hidden="true">${odaSahne(O.n)||R[1]}</span><span class="ho-t"><small>${O.sib?esc(O.sib.nm)+' dün buradaydı!':'Umi\'nin önerisi'}</small><b><span aria-hidden="true">${R[1]}</span> ${esc(R[2])}</b><i lang="en">${O.sib?esc(O.sib.nm)+' was here yesterday!':'Shall we go?'}</i></span><em aria-hidden="true">▶</em>`};
  go()}// 58+ kitleri yalnız Oyunlar/ebeveyn açılınca yüklenir: kit yoksa kartta odanın simgesi, kit gelince (bds-pk3) sahne resmi
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#hubOda');if(!b)return;const n=+b.dataset.n,R=ODA.find(x=>x[0]===n);if(!R)return;SFX.pop();
  const ac=()=>{const g=GRUP.find(x=>x[4].includes(n));odaAc(g?g[0]:undefined);odaGir(n);if(b.dataset.sib)try{guide(`${b.dataset.sib} played here yesterday. Your turn!`,`${b.dataset.sib} dün burada oynadı. Şimdi sıra sende!`)}catch(x){}};
  if(odaK(n))ac();else bekle(pk4()).then(ac)});
SHOW_HOOKS.push(id=>{if(id==='hub')setTimeout(hubOda,160);else{const c=$('hubOda');if(c&&id!=='hub')c.remove()}});
SHOW_HOOKS.push(id=>setTimeout(()=>deco(id),90));
document.addEventListener('bds-pk3',()=>{setTimeout(()=>{deco(scr);try{if(scr==='hub')hubOda()}catch(e){}try{if(scr==='parent'){renderSkills();renderSofra()}}catch(e){}},60)});
window.BDS_KITLER={deco,shelf,odaOneri,hubOda};
})();
