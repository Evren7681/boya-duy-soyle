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
    const hd=h.querySelector('.hdr')||h.querySelector('.top');if(sv&&hd)hd.insertAdjacentHTML('afterend',`<div class="k3-banner k3-easel" id="k3Easel" aria-hidden="true">${sv}</div>`)}}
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
const MINI={
  82:{baslik:'Oyna: Kurtarma görevi',ilk:K=>({m:K.RESCUE_MISSIONS_4[0].id,tool:null,bell:false,done:false}),
    sahne:(K,G)=>pkv('PACK82','renderFireRescueStageSvg',{missionId:G.m,selectedToolId:G.tool,bellRung:G.bell,completed:G.done}),
    kontrol:(K,G)=>mgRow('Görev seç',K.RESCUE_MISSIONS_4.map(x=>mgBtn(`data-mg="m" data-v="${x.id}"`,pkv('PACK82','renderRescueMissionSvg',x.id),x.titleEn,x.titleTr,G.m===x.id)).join(''))
      +`<div class="k3-mgbar"><button class="btn big" data-mg="bell" aria-label="Zili çal">${qBtn('🔔','Zili çal')}</button></div>`
      +mgRow('Hangi araç?',K.RESCUE_TOOLS_4.map(x=>mgBtn(`data-mg="tool" data-v="${x.id}"`,pkv('PACK82','renderRescueToolSvg',x.id),x.titleEn,x.titleTr,G.tool===x.id)).join('')),
    eylem:(K,G,a,v)=>{const M=K.RESCUE_MISSIONS_4.find(x=>x.id===G.m);
      if(a==='m'){Object.assign(G,{m:v,tool:null,bell:false,done:false});const N=K.RESCUE_MISSIONS_4.find(x=>x.id===v);say(N.titleEn);return}
      if(a==='bell'){G.bell=true;cue('PACK82','playFireBellCue');say('Ding ding! Let us help!');return}
      if(a==='tool'){if(G.done)return;G.tool=v;const T=K.RESCUE_TOOLS_4.find(x=>x.id===v);if(v===M.requiredTool){G.done=true;G.bell=true;cue('PACK82','playRescueSuccessCue');say(M.successEn);return 'win'}say(T.titleEn+'? '+M.hintEn)}}},
  83:{baslik:'Oyna: Kendi çömleğini yap',ilk:K=>({shape:K.POTTERY_SHAPES_4[0].id,glaze:K.POTTERY_GLAZES_4[0].id,stamp:K.POTTERY_STAMPS_4[0].id,spin:false,fired:false,shelf:[]}),
    sahne:(K,G)=>pkv('PACK83','renderPotteryWheelStageSvg',{shapeId:G.shape,glazeId:G.glaze,stampId:G.stamp,wheelSpinning:G.spin,kilnFired:G.fired,shelfItems:G.shelf}),
    kontrol:(K,G)=>mgRow('Biçim',K.POTTERY_SHAPES_4.map(x=>mgBtn(`data-mg="shape" data-v="${x.id}"`,pkv('PACK83','renderPotteryShapeSvg',x.id,G.glaze,G.stamp),x.titleEn,x.titleTr,G.shape===x.id)).join(''))
      +mgRow('Sır rengi',K.POTTERY_GLAZES_4.map(x=>`<button class="k3-w${G.glaze===x.id?' on':''}" data-mg="glaze" data-v="${x.id}" aria-label="${esc(x.titleEn)}"><span class="k3-dot" style="background:${esc(x.hex)}" aria-hidden="true"></span><b lang="en">${esc(x.titleEn)}</b><small>${esc(x.titleTr)}</small></button>`).join(''))
      +mgRow('Damga',K.POTTERY_STAMPS_4.map(x=>mgBtn(`data-mg="stamp" data-v="${x.id}"`,pkv('PACK83','renderPotteryStampBadgeSvg',x.id),x.titleEn,x.titleTr,G.stamp===x.id)).join(''))
      +`<div class="k3-mgbar"><button class="btn big" data-mg="spin" aria-label="Çarkı çevir">${qBtn('🌀','Çarkı çevir')}</button><button class="btn big" data-mg="fire" aria-label="Fırına koy">${qBtn('🔥','Fırına koy')}</button></div>`,
    eylem:(K,G,a,v)=>{if(a==='shape'||a==='glaze'||a==='stamp'){G[a]=v;G.fired=false;const L={shape:K.POTTERY_SHAPES_4,glaze:K.POTTERY_GLAZES_4,stamp:K.POTTERY_STAMPS_4}[a].find(x=>x.id===v);say(L.titleEn);return}
      if(a==='spin'){G.spin=!G.spin;cue('PACK83','playClaySpinCue');say(G.spin?'Spin, spin, spin!':'Stop!');return}
      if(a==='fire'){G.spin=false;G.fired=true;G.shelf=G.shelf.concat({shapeId:G.shape,glazeId:G.glaze,stampId:G.stamp}).slice(-4);cue('PACK83','playKilnChimeCue');const S=K.POTTERY_SHAPES_4.find(x=>x.id===G.shape);say('Your '+S.titleEn.toLowerCase()+' is ready!');return 'win'}}},
  84:{baslik:'Oyna: Sevgi buketi',ilk:K=>({vase:K.BOUQUET_VASES_4[0].id,fl:[],water:false,rec:K.GIFT_RECIPIENTS_4[0].id,card:false}),
    sahne:(K,G)=>G.card?pkv('PACK84','buildLoveBouquetCardSvg',{childName:(()=>{try{return prof().name||'Minik Kâşif'}catch(e){return 'Minik Kâşif'}})(),vaseId:G.vase,flowerIds:G.fl.length?G.fl:[K.SEASONAL_FLOWERS_4[0].id],recipientId:G.rec}):pkv('PACK84','renderBouquetStageSvg',{vaseId:G.vase,flowerIds:G.fl,watered:G.water,recipientId:G.rec}),
    kontrol:(K,G)=>mgRow('Vazo',K.BOUQUET_VASES_4.map(x=>mgBtn(`data-mg="vase" data-v="${x.id}"`,pkv('PACK84','renderVaseOptionSvg',x.id),x.titleEn,x.titleTr,G.vase===x.id)).join(''))
      +mgRow('Çiçek ekle',K.SEASONAL_FLOWERS_4.map(x=>mgBtn(`data-mg="fl" data-v="${x.id}"`,pkv('PACK84','renderFlowerStemSvg',x.id),x.titleEn,x.titleTr,G.fl.includes(x.id))).join(''))
      +`<div class="k3-mgbar"><button class="btn big" data-mg="water" aria-label="Sula">${qBtn('💧','Sula')}</button></div>`
      +mgRow('Kime?',K.GIFT_RECIPIENTS_4.map(x=>`<button class="k3-w${G.rec===x.id?' on':''}" data-mg="rec" data-v="${x.id}" aria-label="${esc(x.titleEn)}"><span class="k3-em" aria-hidden="true">${{mom:'👩',dad:'👨',grandparents:'👵',friend:'🧒'}[x.id]||'💌'}</span><b lang="en">${esc(x.titleEn)}</b><small>${esc(x.titleTr)}</small></button>`).join(''))
      +`<div class="k3-mgbar"><button class="btn big" data-mg="gift" aria-label="Hediye et">${qBtn('🎁','Hediye et')}</button></div>`,
    eylem:(K,G,a,v)=>{G.card=false;if(a==='vase'){G.vase=v;say(K.BOUQUET_VASES_4.find(x=>x.id===v).titleEn);return}
      if(a==='fl'){G.fl=G.fl.includes(v)?G.fl.filter(x=>x!==v):G.fl.concat(v).slice(-6);cue('PACK84','playFlowerPickCue');say(K.SEASONAL_FLOWERS_4.find(x=>x.id===v).titleEn);return}
      if(a==='water'){G.water=true;cue('PACK84','playWaterSprinkleCue');say('Splash! Fresh flowers!');return}if(a==='rec'){G.rec=v;say(K.GIFT_RECIPIENTS_4.find(x=>x.id===v).titleEn);return}
      if(a==='gift'){if(!G.fl.length){say('Add some flowers first!');return}G.card=true;cue('PACK84','playBouquetGiftChime');const R=K.GIFT_RECIPIENTS_4.find(x=>x.id===G.rec);say(R.titleEn+'! '+R.noteEn);return 'win'}}},
  86:{baslik:'Oyna: Arı bal topluyor',ilk:K=>({active:null,steps:0,visited:[],jar:false}),
    sahne:(K,G)=>pkv('PACK86','renderBeehiveMeadowStageSvg',{activeFlowerId:G.active,nectarSteps:G.steps,visitedFlowers:G.visited,jarFilled:G.jar}),
    kontrol:(K,G)=>mgRow('Arıyı bir çiçeğe gönder',K.MEADOW_BLOSSOMS_4.map(x=>mgBtn(`data-mg="fl" data-v="${x.id}"`,pkv('PACK86','renderMeadowBlossomSvg',x.id),x.titleEn,x.titleTr,G.visited.includes(x.id))).join(''))
      +`<div class="k3-mgbar"><button class="btn big" data-mg="yeni" aria-label="Yeniden başla">${qBtn('🔄','Yeniden')}</button></div>`,
    eylem:(K,G,a,v)=>{if(a==='yeni'){Object.assign(G,{active:null,steps:0,visited:[],jar:false});return}if(G.jar)return;const F=K.MEADOW_BLOSSOMS_4.find(x=>x.id===v);
      G.active=v;G.steps++;if(!G.visited.includes(v))G.visited=G.visited.concat(v);cue('PACK86','playBeeHumChime');
      if(G.visited.length>=K.MEADOW_BLOSSOMS_4.length){G.jar=true;cue('PACK86','playHoneyHarvestCue');say('Buzz buzz! The honey jar is full!');return 'win'}say(F.factEn)}}};
// Sprint 16 · üç oyun daha: 88 Çiftçi Pazarı (terazide 1–4 say), 91 Müzik Kutusu (3 notalık ezgiyi dinle, tekrar çal), 94 Guguklu Saat (günün işine uygun saati bul)
const SAYI=['zero','one','two','three','four'];const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const yeniHedef=(eski,n)=>{let h;do{h=rnd(1,n)}while(h===eski&&n>1);return h};
Object.assign(MINI,{
  88:{baslik:'Oyna: Terazide say',ilk:K=>({prod:K.MARKET_PRODUCE_4[0].id,hedef:rnd(1,4),say:0,sepet:[]}),
    sahne:(K,G)=>pkv('PACK88','renderFarmersMarketStageSvg',{selectedProduceId:G.prod,scaleCount:G.say,basketItems:G.sepet,basketPacked:G.sepet.length>=4}),
    kontrol:(K,G)=>`<div class="k3-hedef" aria-label="${G.hedef} tane"><span aria-hidden="true">${'🍎'.repeat(G.hedef)}</span><b>${G.say} / ${G.hedef}</b></div>`
      +mgRow('Ne tartalım?',K.MARKET_PRODUCE_4.map(x=>mgBtn(`data-mg="prod" data-v="${x.id}"`,pkv('PACK88','renderMarketProduceSvg',x.id),x.nameEn,x.nameTr,G.prod===x.id)).join(''))
      +`<div class="k3-mgbar"><button class="btn big" data-mg="art" aria-label="Bir tane ekle">${qBtn('➕','Bir tane')}</button><button class="btn big" data-mg="eksi" aria-label="Bir tane çıkar">${qBtn('➖','Çıkar')}</button><button class="btn big" data-mg="sepet" aria-label="Sepete koy">${qBtn('🧺','Sepete koy')}</button></div>`,
    eylem:(K,G,a,v)=>{const Pr=K.MARKET_PRODUCE_4.find(x=>x.id===G.prod);
      if(a==='prod'){G.prod=v;G.say=0;say(K.MARKET_PRODUCE_4.find(x=>x.id===v).nameEn+'. Let us count to '+SAYI[G.hedef]+'!');return}
      if(a==='art'){if(G.say>=4)return;G.say++;cue('PACK88','playScaleCountCue',G.say);say(SAYI[G.say]);return}
      if(a==='eksi'){if(G.say>0)G.say--;say(SAYI[G.say]);return}
      if(a==='sepet'){if(G.say!==G.hedef){say('We have '+SAYI[G.say]+'. We need '+SAYI[G.hedef]+'!');return}
        G.sepet=G.sepet.concat(G.prod).slice(-4);cue('PACK88','playBasketPackCue');say(Pr.politeEn);G.hedef=yeniHedef(G.hedef,4);G.say=0;return 'win'}}},
  91:{baslik:'Oyna: Ezgiyi tekrar çal',ilk:K=>({fin:K.MUSICBOX_FINISHES_4[0].id,fig:K.MUSICBOX_FIGURINES_4[0].id,ezgi:[rnd(0,3),rnd(0,3),rnd(0,3)],gir:[],cal:false}),
    sahne:(K,G)=>pkv('PACK91','renderMusicBoxStageSvg',{finishId:G.fin,figurineId:G.fig,melodySteps:G.ezgi,activeStep:G.gir.length-1,isPlaying:G.cal}),
    kontrol:(K,G)=>`<div class="k3-mgbar"><button class="btn big" data-mg="dinle" aria-label="Ezgiyi dinle">${qBtn('👂','Dinle')}</button><button class="btn big" data-mg="yeni" aria-label="Yeni ezgi">${qBtn('🔄','Yeni ezgi')}</button></div>`
      +`<div class="k3-notalar">${K.MUSICBOX_NOTES_4.map((x,i)=>`<button class="k3-nota" data-mg="nota" data-v="${i}" style="background:${esc(x.color)}" aria-label="${esc(x.labelTr)}"><b>${esc(x.labelTr)}</b></button>`).join('')}</div>`
      +`<div class="k3-hedef" aria-hidden="true">${G.ezgi.map((_,i)=>i<G.gir.length?'🎵':'⚪').join(' ')}</div>`
      +mgRow('Dans eden figür',K.MUSICBOX_FIGURINES_4.map(x=>mgBtn(`data-mg="fig" data-v="${x.id}"`,pkv('PACK91','renderMusicBoxFigurineSvg',x.id),x.nameEn,x.nameTr,G.fig===x.id)).join('')),
    eylem:(K,G,a,v)=>{if(a==='fig'){G.fig=v;say(K.MUSICBOX_FIGURINES_4.find(x=>x.id===v).nameEn);return}
      if(a==='dinle'){G.gir=[];G.cal=false;cue('PACK91','playMusicBoxMelody',G.ezgi);return}
      if(a==='yeni'){G.ezgi=[rnd(0,3),rnd(0,3),rnd(0,3)];G.gir=[];G.cal=false;cue('PACK91','playMusicBoxMelody',G.ezgi);return}
      if(a==='nota'){const i=+v;cue('PACK91','playMusicBoxNote',i);G.cal=false;
        if(i!==G.ezgi[G.gir.length]){G.gir=[];say('Almost! Listen again.');setTimeout(()=>cue('PACK91','playMusicBoxMelody',G.ezgi),700);return}
        G.gir=G.gir.concat(i);if(G.gir.length===G.ezgi.length){G.cal=true;const F=K.MUSICBOX_FIGURINES_4.find(x=>x.id===G.fig);setTimeout(()=>cue('PACK91','playMusicBoxMelody',G.ezgi),500);say('Beautiful! '+F.lineEn);G.ezgi=[rnd(0,3),rnd(0,3),rnd(0,3)];G.gir=[];return 'win'}}}},
  94:{baslik:'Oyna: Saat kaç?',ilk:K=>({frame:K.CLOCK_FRAMES_4[0].id,hedef:K.CLOCK_TIMES_4[rnd(0,3)].id,zaman:null,cik:false,ogr:0}),
    sahne:(K,G)=>pkv('PACK94','renderCuckooClockStageSvg',{frameId:G.frame,timeId:G.zaman||G.hedef,cuckooOut:G.cik,learnedCount:G.ogr}),
    kontrol:(K,G)=>{const H=K.CLOCK_TIMES_4.find(x=>x.id===G.hedef);const is=(H.nameEn.split('·')[1]||H.shortEn).trim();
      return `<div class="k3-hedef"><b lang="en">${esc(is)}</b> <small>${esc((H.nameTr.split('·')[1]||H.shortTr).trim())}</small> <button class="btn" data-mg="sor" aria-label="Soruyu dinle">${qBtn('🔊','Dinle')}</button></div>`
      +mgRow('Hangi saat?',K.CLOCK_TIMES_4.map(x=>mgBtn(`data-mg="saat" data-v="${x.id}"`,pkv('PACK94','renderClockTimeCardSvg',x.id),x.shortEn+' · '+x.clockText,x.shortTr,G.zaman===x.id)).join(''))
      +mgRow('Saat çerçevesi',K.CLOCK_FRAMES_4.map(x=>mgBtn(`data-mg="frame" data-v="${x.id}"`,pkv('PACK94','renderClockFrameEmblemSvg',x.id),x.nameEn,x.nameTr,G.frame===x.id)).join(''))},
    eylem:(K,G,a,v)=>{const H=K.CLOCK_TIMES_4.find(x=>x.id===G.hedef),is=(H.nameEn.split('·')[1]||H.shortEn).trim().toLowerCase();
      if(a==='sor'){say('Time for '+is+'! Which clock is it?');return}
      if(a==='frame'){G.frame=v;say(K.CLOCK_FRAMES_4.find(x=>x.id===v).nameEn);return}
      if(a==='saat'){const S=K.CLOCK_TIMES_4.find(x=>x.id===v);G.zaman=v;
        if(v!==G.hedef){G.cik=false;say(S.shortEn+'? Let us find '+H.shortEn.toLowerCase()+'!');return}
        G.cik=true;G.ogr=Math.min(4,G.ogr+1);cue('PACK94','playCuckooChimeCue',H.hour);say(H.lineEn);
        const yeni=K.CLOCK_TIMES_4.filter(x=>x.id!==G.hedef);G.hedef=yeni[rnd(0,yeni.length-1)].id;return 'win'}}}});
// Sprint 17 · 97 Kâğıt Gemi (Umi'nin notasını çalan şemsiyeyi bul, gemi bir durak ilerler; 2 yanlıştan sonra doğru şemsiye parlar),
// 98 Kurabiye (kalıp + krema, çayı koy, 3 dosta ikram et), 99 Kar Küresi (dünya + süs seç, salla; 4 dünyanın hepsini salla)
Object.assign(MINI,{
  97:{baslik:'Oyna: Şemsiye notalarıyla dereyi geç',ilk:K=>({boat:K.PAPER_BOATS_4[0].id,dur:1,hedef:rnd(0,3),umb:0,ripple:false,yanlis:0,bitti:false}),
    sahne:(K,G)=>pkv('PACK97','renderPaperBoatStageSvg',{boatId:G.boat,stopLevel:G.dur,activeUmbrellaIdx:G.umb,rainRipple:G.ripple}),
    kontrol:(K,G)=>`<div class="k3-hedef" aria-hidden="true">${[1,2,3].map(i=>i<=G.dur?'⛵':'〰️').join(' ')}</div><div class="k3-mgbar"><button class="btn big" data-mg="dinle" aria-label="Notayı dinle">${qBtn('👂','Dinle')}</button>${G.bitti?`<button class="btn big" data-mg="yeni" aria-label="Yeniden">${qBtn('🔄','Yeniden')}</button>`:''}</div>`
      +`<div class="k3-notalar">${K.RAIN_UMBRELLAS_4.map((x,i)=>`<button class="k3-nota k3-semsiye${G.yanlis>=2&&i===G.hedef&&!G.bitti?' k3-ipucu':''}" data-mg="umb" data-v="${i}" style="background:${esc(x.color)}" aria-label="${esc(x.nameTr)}">${box(tekil(pkv('PACK97','renderRainUmbrellaSvg',x.id)),'k3-wi')}</button>`).join('')}</div>`
      +mgRow('Gemini seç',K.PAPER_BOATS_4.map(x=>mgBtn(`data-mg="boat" data-v="${x.id}"`,pkv('PACK97','renderPaperBoatCardSvg',x.id),x.nameEn,x.nameTr,G.boat===x.id)).join('')),
    eylem:(K,G,a,v)=>{if(a==='boat'){G.boat=v;say(K.PAPER_BOATS_4.find(x=>x.id===v).nameEn);return}
      if(a==='yeni'){Object.assign(G,{dur:1,hedef:rnd(0,3),ripple:false,yanlis:0,bitti:false});cue('PACK97','playRainMarimbaCue',G.hedef);return}
      if(a==='dinle'){cue('PACK97','playRainMarimbaCue',G.hedef);return}
      if(a==='umb'){if(G.bitti)return;const i=+v;G.umb=i;cue('PACK97','playRainMarimbaCue',i);
        if(i!==G.hedef){G.yanlis++;G.ripple=false;say('Listen again!');setTimeout(()=>cue('PACK97','playRainMarimbaCue',G.hedef),700);return}
        G.ripple=true;G.yanlis=0;G.dur++;if(G.dur>=3){G.bitti=true;const B=K.PAPER_BOATS_4.find(x=>x.id===G.boat);say('We reached the Rainbow Pond! '+B.lineEn);return 'win'}
        G.hedef=rnd(0,3);say('The boat sails on!');setTimeout(()=>cue('PACK97','playRainMarimbaCue',G.hedef),900)}}},
  98:{baslik:'Oyna: Kurabiye ve çay saati',ilk:K=>({shape:K.COOKIE_SHAPES_4[0].id,icing:K.COOKIE_ICINGS_4[0].id,tea:false,served:0}),
    sahne:(K,G)=>pkv('PACK98','renderCookieTeaStageSvg',{shapeId:G.shape,icingId:G.icing,teaPoured:G.tea,servedCount:G.served}),
    kontrol:(K,G)=>`<div class="k3-hedef" aria-hidden="true">${[0,1,2].map(i=>i<G.served?'🍪':'⚪').join(' ')}</div>`
      +mgRow('Kurabiye kalıbı',K.COOKIE_SHAPES_4.map(x=>mgBtn(`data-mg="shape" data-v="${x.id}"`,pkv('PACK98','renderCookieShapeSvg',x.id,G.icing),x.nameEn,x.nameTr,G.shape===x.id)).join(''))
      +mgRow('Krema',K.COOKIE_ICINGS_4.map(x=>mgBtn(`data-mg="icing" data-v="${x.id}"`,pkv('PACK98','renderIcingSwirlSvg',x.id),x.nameEn,x.nameTr,G.icing===x.id)).join(''))
      +`<div class="k3-mgbar"><button class="btn big" data-mg="tea" aria-label="Çayı koy">${qBtn('🫖','Çayı koy')}</button><button class="btn big" data-mg="serve" aria-label="İkram et">${qBtn('🍪','İkram et')}</button></div>`,
    eylem:(K,G,a,v)=>{if(a==='shape'||a==='icing'){G[a]=v;say((a==='shape'?K.COOKIE_SHAPES_4:K.COOKIE_ICINGS_4).find(x=>x.id===v).nameEn);return}
      if(a==='tea'){G.tea=true;cue('PACK98','playTeacupChimeCue');say('Pour the tea, nice and warm!');return}
      if(a==='serve'){if(!G.tea){say('Let us pour the tea first!');return}G.served++;cue('PACK98','playTeacupChimeCue');const S=K.COOKIE_SHAPES_4.find(x=>x.id===G.shape);
        if(G.served>=3){say('Every friend has a cookie! '+S.lineEn);G.served=0;G.tea=false;return 'win'}say(['One','Two'][G.served-1]+' cookie for a friend!')}}},
  99:{baslik:'Oyna: Kar küresini salla',ilk:K=>({world:K.GLOBE_WORLDS_4[0].id,part:K.GLOBE_PARTICLES_4[0].id,tick:0,count:0,gezilen:[]}),
    sahne:(K,G)=>pkv('PACK99','renderSnowglobeStageSvg',{worldId:G.world,particleId:G.part,shakeTick:G.tick,shakenCount:G.count}),
    kontrol:(K,G)=>`<div class="k3-hedef" aria-hidden="true">${K.GLOBE_WORLDS_4.map(x=>G.gezilen.includes(x.id)?'🔮':'⚪').join(' ')}</div>`
      +mgRow('Minik dünya',K.GLOBE_WORLDS_4.map(x=>mgBtn(`data-mg="world" data-v="${x.id}"`,pkv('PACK99','renderGlobeWorldCardSvg',x.id),x.nameEn,x.nameTr,G.world===x.id)).join(''))
      +mgRow('Süs',K.GLOBE_PARTICLES_4.map(x=>mgBtn(`data-mg="part" data-v="${x.id}"`,pkv('PACK99','renderGlobeParticleCardSvg',x.id),x.nameEn,x.nameTr,G.part===x.id)).join(''))
      +`<div class="k3-mgbar"><button class="btn big" data-mg="shake" aria-label="Salla">${qBtn('🫨','Salla')}</button></div>`,
    eylem:(K,G,a,v)=>{if(a==='world'||a==='part'){G[a]=v;say((a==='world'?K.GLOBE_WORLDS_4:K.GLOBE_PARTICLES_4).find(x=>x.id===v).nameEn);return}
      if(a==='shake'){G.tick++;G.count++;const wi=K.GLOBE_WORLDS_4.findIndex(x=>x.id===G.world),W=K.GLOBE_WORLDS_4[wi];cue('PACK99','playCrystalGlobeCue',wi);
        const yeni=!G.gezilen.includes(G.world);if(yeni)G.gezilen=G.gezilen.concat(G.world);
        if(yeni&&G.gezilen.length>=K.GLOBE_WORLDS_4.length){say('You visited all four little worlds! '+W.lineEn);G.gezilen=[];return 'win'}say(W.lineEn)}}}});
// Sprint 23 (K1 ortak kalıp) · 110 Uçurtma (uçurtma + süs + rüzgâr seç, Uçur; üç rüzgârda da uçunca yıldız), 111 Kâğıt Tekne (tekneyi seç, durağa dokun,
// tekne oraya yüzer; dört durağın hepsinde yıldız; kardeşin teknesi derede), 112 Yıldızlı Kamp (eşya + takımyıldız seç, parlayan yıldıza dokunarak birleştir;
// 3–4 yaşta bütün gök tek düğme). Kampta birleştirilen takımyıldız P.at23.cs'ye yazılır: ebeveyn hatıra kartı ve uyku gökyüzü (atolye23.js) oradan okur.
const KITE_SES={gentle_breeze:['Low and slow!','Alçaktan, yavaşça!'],cheerful_gust:['Higher and higher!','Daha yükseğe!'],high_wind:['So high in the sky!','Gökyüzünde çok yüksekte!']};
const KITE_EM={gentle_breeze:'🍃',cheerful_gust:'💨',high_wind:'🌬️'};
const BOAT_K='bds_boats',boatL=()=>{try{return JSON.parse(localStorage.getItem(BOAT_K)||'{}')}catch(e){return {}}};
function boatSib(){try{const L=boatL(),me=typeof pid!=='undefined'?pid:null,D=new Set([0,1,2,3].map(dkOff));return Object.entries(L).filter(([k,x])=>k!==me&&x&&D.has(x.d)&&x.n).map(([k,x])=>x).slice(0,1)[0]||null}catch(e){return null}}
function campPts(c){const P2=[];for(const p of c.points)if(!P2.some(q=>q[0]===p[0]&&q[1]===p[1]))P2.push(p);const cl=c.points.length>P2.length;return {pts:P2,cl}}
function campBoard(K,G){const c=K.CAMP_CONSTELLATIONS_4.find(x=>x.id===G.cons)||K.CAMP_CONSTELLATIONS_4[0],{pts,cl}=campPts(c);
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs)-18,y0=Math.min(...ys)-18,w=Math.max(...xs)-x0+18,h=Math.max(...ys)-y0+18;
  const ln=[];for(let i=1;i<G.n&&i<pts.length;i++)ln.push(pts[i-1].concat(pts[i]));if(G.n>=pts.length&&cl)ln.push(pts[pts.length-1].concat(pts[0]));
  const yeni=age()<=4,nx=G.n<pts.length?pts[G.n]:null;
  const sv=`<svg viewBox="${x0} ${y0} ${w} ${h}" aria-hidden="true">${ln.map(([a,b,c2,d])=>`<line x1="${a}" y1="${b}" x2="${c2}" y2="${d}" stroke="${esc(c.color)}" stroke-width="2.4" stroke-linecap="round"/>`).join('')}
    ${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${i<G.n?3.6:2.6}" fill="${i<G.n?esc(c.color):'#fffdf7'}" opacity="${i<G.n?1:.7}"/>`).join('')}</svg>`;
  const pos=nx?`left:${(8+(nx[0]-x0)/w*84).toFixed(1)}%;top:${(8+(nx[1]-y0)/h*84).toFixed(1)}%`:'',dot=nx&&!yeni?`<button class="k3-yd" data-mg="dot" style="${pos}" aria-label="Sıradaki yıldız"><span aria-hidden="true">✨</span></button>`:'';
  return yeni&&nx?`<button class="k3-gok k3-gokb" data-mg="dot" aria-label="Yıldızı yak" style="--r:${(w/h).toFixed(3)}">${sv}<span class="k3-yd" style="${pos}" aria-hidden="true">✨</span></button>`:`<div class="k3-gok" style="--r:${(w/h).toFixed(3)}">${sv}${dot}</div>`}
Object.assign(MINI,{
  110:{baslik:'Oyna: Uçurtmanı rüzgârda uçur',ilk:K=>({kite:K.KITE_DESIGNS_4[0].id,charm:K.KITE_CHARMS_4[0].id,wind:'gentle_breeze',uc:[],n:0,sun:false}),
    sahne:(K,G)=>pkv('PACK110','renderKiteHillStageSvg',{kiteId:G.kite,charmId:G.charm,windId:G.wind,sunset:G.sun,flownCount:G.n}),
    kontrol:(K,G)=>`<div class="k3-hedef" aria-hidden="true">${K.KITE_WINDS_3.map(x=>G.uc.includes(x.id)?'🪁':'⚪').join(' ')}</div>`
      +mgRow('Rüzgâr',K.KITE_WINDS_3.map(x=>`<button class="k3-w${G.wind===x.id?' on':''}" data-mg="wind" data-v="${x.id}" aria-label="${esc(x.nameEn)}"><span class="k3-em" aria-hidden="true">${KITE_EM[x.id]||'💨'}</span><b lang="en">${esc(x.nameEn)}</b><small>${esc(x.nameTr)}</small></button>`).join(''))
      +`<div class="k3-mgbar"><button class="btn big" data-mg="fly" aria-label="Uçur">${qBtn('🪁','Uçur')}</button></div>`
      +mgRow('Uçurtma',K.KITE_DESIGNS_4.map(x=>mgBtn(`data-mg="kite" data-v="${x.id}"`,pkv('PACK110','renderKiteCardSvg',x.id),x.nameEn,x.nameTr,G.kite===x.id)).join(''))
      +mgRow('Kurdele süsü',K.KITE_CHARMS_4.map(x=>mgBtn(`data-mg="charm" data-v="${x.id}"`,pkv('PACK110','renderKiteCharmCardSvg',x.id),x.nameEn,x.nameTr,G.charm===x.id)).join('')),
    eylem:(K,G,a,v)=>{if(a==='kite'||a==='charm'){G[a]=v;say((a==='kite'?K.KITE_DESIGNS_4:K.KITE_CHARMS_4).find(x=>x.id===v).nameEn);return}
      if(a==='wind'){G.wind=v;G.sun=false;say(K.KITE_WINDS_3.find(x=>x.id===v).nameEn);return}
      if(a==='fly'){const W=K.KITE_WINDS_3.find(x=>x.id===G.wind)||K.KITE_WINDS_3[0],T=K.KITE_DESIGNS_4.find(x=>x.id===G.kite);if(usta(110)&&!G.uc.includes(W.id)&&W.level!==G.uc.length+1){const N=K.KITE_WINDS_3.find(x=>x.level===G.uc.length+1);say('Low first, then higher! Try the '+N.nameEn.toLowerCase()+'.');return}G.n++;cue('PACK110','playKiteBreezeCue',W.level);
        const s=KITE_SES[W.id]||['Up it goes!','Uçtu!'];if(!G.uc.includes(W.id))G.uc=G.uc.concat(W.id);
        if(G.uc.length>=K.KITE_WINDS_3.length){G.uc=[];G.sun=true;say(s[0]+' '+T.noteEn);return 'win'}
        const sira=K.KITE_WINDS_3.find(x=>!G.uc.includes(x.id));say(s[0]+' Now try the '+sira.nameEn.toLowerCase()+'!')}}},
  111:{baslik:'Oyna: Tekneni dere boyunca yüzdür',ilk:K=>({boat:K.PAPER_BOATS_4[0].id,stop:null,vis:[],n:0,eve:false}),
    sahne:(K,G)=>pkv('PACK111','renderPaperBoatStageSvg',{boatId:G.boat,stopId:G.stop||K.BROOK_STOPS_4[0].id,evening:G.eve,launchedCount:G.n}),
    kontrol:(K,G)=>{const sb=boatSib(),SB=sb&&K.PAPER_BOATS_4.find(x=>x.id===sb.b);return `<div class="k3-hedef" aria-hidden="true">${K.BROOK_STOPS_4.map(x=>G.vis.includes(x.id)?'🛶':'〰️').join(' ')}</div>`
      +mgRow('Hangi durağa?',K.BROOK_STOPS_4.map(x=>mgBtn(`data-mg="stop" data-v="${x.id}"`,pkv('PACK111','renderBrookStopCardSvg',x.id),x.nameEn,x.nameTr,G.stop===x.id)).join(''))
      +mgRow('Tekneni seç',K.PAPER_BOATS_4.map(x=>mgBtn(`data-mg="boat" data-v="${x.id}"`,pkv('PACK111','renderPaperBoatCardSvg',x.id),x.nameEn,x.nameTr,G.boat===x.id)).join(''))
      +(SB?mgRow('Derede bir tekne daha',`<button class="k3-w k3-sib" data-mg="sib" aria-label="${esc(sb.n)} bu tekneyle yüzdü">${box(tekil(pkv('PACK111','renderPaperBoatCardSvg',SB.id)),'k3-wi')}<b lang="en">${esc(sb.n)} sailed here!</b><small>${esc(sb.n)} bu tekneyle yüzdü</small></button>`):'')},
    eylem:(K,G,a,v)=>{if(a==='boat'){G.boat=v;say(K.PAPER_BOATS_4.find(x=>x.id===v).nameEn);return}
      if(a==='sib'){const sb=boatSib();if(sb)guide(sb.n+' sailed this boat!',sb.n+' bu tekneyle yüzdü!');return}
      if(a==='stop'){const S=K.BROOK_STOPS_4.find(x=>x.id===v);if(usta(111)&&!G.vis.includes(v)&&v!==K.BROOK_STOPS_4[G.vis.length].id){const N=K.BROOK_STOPS_4[G.vis.length];say('The brook flows this way. First: '+N.nameEn+'!');return}G.stop=v;G.n++;G.eve=false;cue('PACK111','playPaperBoatCue');if(!G.vis.includes(v))G.vis=G.vis.concat(v);
        if(G.vis.length>=K.BROOK_STOPS_4.length){const B=K.PAPER_BOATS_4.find(x=>x.id===G.boat);G.vis=[];G.eve=true;
          try{const L=boatL(),nm=((typeof prof==='function'&&prof())||{}).name;if(typeof pid!=='undefined'&&pid&&nm){L[pid]={b:G.boat,d:dk(),n:String(nm).slice(0,14)};localStorage.setItem(BOAT_K,JSON.stringify(L))}}catch(x){}
          say('We visited every stop! '+B.noteEn);return 'win'}
        say('Sail to the '+S.nameEn+'!')}}},
  112:{baslik:'Oyna: Yıldızları birleştir',ilk:K=>({gear:K.CAMP_GEAR_4[0].id,cons:K.CAMP_CONSTELLATIONS_4[0].id,n:0,done:false,cnt:0,yap:[],ad:null}),
    sahne:(K,G)=>pkv('PACK112','renderStarryCampStageSvg',{gearId:G.gear,constellationId:G.cons,deepNight:G.done,campsBuilt:G.cnt}),
    kontrol:(K,G)=>`<div class="k3-gokw">${campBoard(K,G)}</div>${G.done?`<div class="k3-mgbar"><button class="btn big" data-mg="yeni" aria-label="Yeniden">${qBtn('🔄','Yeniden')}</button></div>`:''}`+(G.done&&!nk()?mgRow('Takımyıldıza ad ver',adlar(K,G.cons).map(a=>`<button class="k3-w${G.ad===a?' on':''}" data-mg="ad" data-v="${esc(a)}" aria-label="${esc(a)}"><span class="k3-em" aria-hidden="true">✨</span><b lang="en">${esc(a)}</b></button>`).join('')):'')
      +mgRow('Takımyıldız',K.CAMP_CONSTELLATIONS_4.map(x=>mgBtn(`data-mg="cons" data-v="${x.id}"`,pkv('PACK112','renderConstellationCardSvg',x.id),x.nameEn,x.nameTr,G.cons===x.id)).join(''))
      +mgRow('Kamp eşyası',K.CAMP_GEAR_4.map(x=>mgBtn(`data-mg="gear" data-v="${x.id}"`,pkv('PACK112','renderCampGearCardSvg',x.id),x.nameEn,x.nameTr,G.gear===x.id)).join('')),
    eylem:(K,G,a,v)=>{if(a==='gear'){G.gear=v;say(K.CAMP_GEAR_4.find(x=>x.id===v).nameEn);return}
      if(a==='cons'){G.cons=v;G.n=0;G.done=false;say(K.CAMP_CONSTELLATIONS_4.find(x=>x.id===v).nameEn);return}
      if(a==='yeni'){G.n=0;G.done=false;G.ad=null;return}
      // Sprint 27 B: 5–7 yaşta takımyıldıza Umi'nin önerdiği üç addan biri (P.at23.ad[c]); uyku göğünde o adla
      if(a==='ad'){if(!G.done)return;G.ad=v;try{P.at23=P.at23||{};P.at23.ad=P.at23.ad||{};P.at23.ad[G.cons]=v;save()}catch(x){}guide('Hello, '+v+'!','Merhaba, '+v+'!');return}
      if(a==='dot'){if(G.done)return;const C=K.CAMP_CONSTELLATIONS_4.find(x=>x.id===G.cons),L=campPts(C).pts.length;G.n++;cue('PACK112','playStarryCampCue');
        if(G.n<L){say(['One','Two','Three','Four','Five','Six','Seven'][G.n-1]+' star!');return}
        G.done=true;G.cnt++;try{if(P){P.at23=P.at23||{};const cs=P.at23.cs=(P.at23.cs||[]);cs.push({c:G.cons,g:G.gear,d:dk(),t:Date.now()});P.at23.cs=cs.slice(-30);save()}}catch(x){}
        if(!G.yap.includes(G.cons))G.yap=G.yap.concat(G.cons);if(usta(112)&&G.yap.length<2){say('You made the '+C.nameEn+'! Now one more constellation!');return}
        G.yap=[];say('You made the '+C.nameEn+'! '+(K.CAMP_GEAR_4.find(x=>x.id===G.gear)||{}).noteEn);return 'win'}}}});
const AD_LIST=['Star Cat','Moon Boat','Sky Flower','Little Dragon','Night Bird','Happy Whale'];
const adlar=(K,c)=>{const i=Math.max(0,K.CAMP_CONSTELLATIONS_4.findIndex(x=>x.id===c));return [0,1,2].map(j=>AD_LIST[(i+j*2)%AD_LIST.length])};
// Sprint 24 (O1, aynı kalıp) · 101 Salıncak (it → yükseklik değişir, ağaçtan dört dost görünür), 102 Baloncuk (üfle, patlat, say), 103 Yıldız Treni (dört gece durağı),
// 104 Dondurma (dostun siparişini sırayla koy; 3–4 yaşta tek top), 105 Kaleydoskop (dört ışık paletinde çevir), 106 Marangoz (aletler sırayla: birleştir, zımparala, boya, damgala),
// 107 Su Çarkı (yavaş, hızlı, çok hızlı), 108 Rüzgâr Çanı (Umi'nin ezgisini tekrar et; iki yanlıştan sonra doğru boru parlar), 109 Yaprak Defteri (yaprakları presle, damga bas).
// Kaybetmek yok. 103/106/109 bitince ebeveyn kartı kaydı P.at24 (tr, mr, yp); her oda bitince kelime rafına ve akşam sohbet sorusuna (odaKazan).
const SAYI24=['One','Two','Three','Four','Five','Six','Seven'];
const NOTA_RENK=['#F4A688','#F7D57E','#8FC9A3','#7EB7DC'];
const nk=()=>age()<=4;
const at24=()=>{if(!P)return {};P.at24=P.at24||{};return P.at24};
const at24Add=(k,o)=>{try{const A=at24(),L=A[k]=A[k]||[];L.push(Object.assign({d:dk(),t:Date.now()},o));A[k]=L.slice(-20);save()}catch(e){}};
// Sprint 26 Z1: 5–7 yaşta oda bir kez bitince (P.at25.pas) sonraki seferde hedef biraz büyür; 3–4 yaşta değişmez
const usta=n=>!nk()&&!!(P&&P.at25&&P.at25.pas&&P.at25.pas[n]);
const yeniSiparis=K=>{const F=K.ICE_CREAM_FLAVORS_4,n=nk()?1:usta(104)?4:age()>=6?3:2,o=[];while(o.length<n)o.push(F[rnd(0,F.length-1)].id);return o};
const yeniEzgi=()=>{const n=nk()?2:usta(108)?4:3,o=[];while(o.length<n){const v=rnd(0,3);if(o[o.length-1]!==v)o.push(v)}return o};
function ezgiCal(K,G){G.seq.forEach((v,i)=>setTimeout(()=>{if(MG&&MG.n===108){G.act=v;cue('PACK108','playWindChimeCue',v);mgCiz()}},i*650));setTimeout(()=>{if(MG&&MG.n===108){G.act=-1;mgCiz()}},G.seq.length*650+200)}
Object.assign(MINI,{
  101:{baslik:'Oyna: Salıncakla yüksel',ilk:K=>({style:K.SWING_STYLES_4[0].id,h:1,sight:K.TREE_SIGHTS_4[0].id,seen:[],cnt:{},kat:usta(101)?2:1,n:0,aft:false}),
    sahne:(K,G)=>pkv('PACK101','renderTreehouseSwingStageSvg',{styleId:G.style,heightLevel:G.h,sightId:G.sight,pushedCount:G.n,afternoon:G.aft}),
    kontrol:(K,G)=>`<div class="k3-hedef" aria-hidden="true">${K.TREE_SIGHTS_4.map(x=>((G.cnt||{})[x.id]||0)>=G.kat?'🌳':((G.cnt||{})[x.id]?'🌱':'⚪')).join(' ')}</div><div class="k3-mgbar"><button class="btn big" data-mg="it" aria-label="İt">${qBtn('🤲','İt')}</button></div>`
      +mgRow('Salıncak',K.SWING_STYLES_4.map(x=>mgBtn(`data-mg="style" data-v="${x.id}"`,pkv('PACK101','renderSwingStyleCardSvg',x.id),x.nameEn,x.nameTr,G.style===x.id)).join('')),
    eylem:(K,G,a,v)=>{if(a==='style'){G.style=v;say(K.SWING_STYLES_4.find(x=>x.id===v).nameEn);return}
      if(a==='it'){G.n++;G.aft=false;G.h=G.h>=3?1:G.h+1;const H=K.SWING_HEIGHTS_3.find(x=>x.level===G.h),S=K.TREE_SIGHTS_4[(G.n-1)%K.TREE_SIGHTS_4.length];G.sight=S.id;cue('PACK101','playSwingBreezeCue',G.h);
        if(!G.seen.includes(S.id))G.seen=G.seen.concat(S.id);G.cnt[S.id]=(G.cnt[S.id]||0)+1;if(K.TREE_SIGHTS_4.every(x=>(G.cnt[x.id]||0)>=G.kat)){G.seen=[];G.cnt={};G.kat=usta(101)?2:1;G.aft=true;say(H.nameEn+'! '+S.noteEn+' You saw all your tree friends!');return 'win'}say(H.nameEn+'! '+S.noteEn)}}},
  102:{baslik:'Oyna: Baloncuk üfle, patlat',ilk:K=>({wand:K.BUBBLE_WANDS_4[0].id,tint:K.BUBBLE_TINTS_4[0].id,tick:0,popped:false,blown:0,var:0,pop:0,hedef:nk()?3:usta(102)?7:5,tw:false}),
    sahne:(K,G)=>pkv('PACK102','renderBubbleGardenStageSvg',{wandId:G.wand,tintId:G.tint,bubbleTick:G.tick,popped:G.popped,blownCount:G.blown,twilight:G.tw}),
    kontrol:(K,G)=>`<div class="k3-hedef" aria-hidden="true">${[...Array(G.hedef)].map((_,i)=>i<G.pop?'🫧':'⚪').join(' ')}</div><div class="k3-mgbar"><button class="btn big" data-mg="ufle" aria-label="Üfle">${qBtn('🌬️','Üfle')}</button><button class="btn big" data-mg="patlat" aria-label="Patlat">${qBtn('👆','Patlat')}</button></div>`
      +mgRow('Çubuk',K.BUBBLE_WANDS_4.map(x=>mgBtn(`data-mg="wand" data-v="${x.id}"`,pkv('PACK102','renderBubbleWandCardSvg',x.id),x.nameEn,x.nameTr,G.wand===x.id)).join(''))
      +mgRow('Renk',K.BUBBLE_TINTS_4.map(x=>mgBtn(`data-mg="tint" data-v="${x.id}"`,pkv('PACK102','renderBubbleTintCardSvg',x.id),x.nameEn,x.nameTr,G.tint===x.id)).join('')),
    eylem:(K,G,a,v)=>{if(a==='wand'||a==='tint'){G[a]=v;say((a==='wand'?K.BUBBLE_WANDS_4:K.BUBBLE_TINTS_4).find(x=>x.id===v).nameEn);return}
      if(a==='ufle'){G.blown++;G.var++;G.tick++;G.popped=false;G.tw=false;cue('PACK102','playBubblePopCue',false);say('Blow! A bubble!');return}
      if(a==='patlat'){if(G.var<1){say('Let us blow a bubble first!');return}G.var--;G.pop++;G.popped=true;cue('PACK102','playBubblePopCue',true);
        if(G.pop>=G.hedef){const n=G.hedef;G.pop=0;G.var=0;G.tw=true;say(SAYI24[n-1]+' bubbles! Pop pop pop!');return 'win'}say(SAYI24[G.pop-1]+'!')}}},
  103:{baslik:'Oyna: Yıldız Treniyle gece yolculuğu',ilk:K=>({car:K.TRAIN_CARS_4[0].id,stop:K.NIGHT_STOPS_4[0].id,vis:[],tick:0,sira:usta(103)?shuf(K.NIGHT_STOPS_4.map(x=>x.id)):null}),
    sahne:(K,G)=>pkv('PACK103','renderNightStarTrainStageSvg',{carId:G.car,stopId:G.stop,visitedCount:Math.max(1,G.vis.length),trainTick:G.tick}),
    kontrol:(K,G)=>`<div class="k3-hedef" aria-hidden="true">${K.NIGHT_STOPS_4.map(x=>G.vis.includes(x.id)?'🚂':'⚪').join(' ')}</div>`
      +(G.sira?`<p class="k3-sira"><span aria-hidden="true">🎫</span> <b lang="en">Next stop: ${esc(K.NIGHT_STOPS_4.find(x=>x.id===G.sira[G.vis.length]).nameEn)}</b></p>`:'')+mgRow('Hangi durağa?',K.NIGHT_STOPS_4.map(x=>mgBtn(`data-mg="stop" data-v="${x.id}"`,pkv('PACK103','renderNightStopCardSvg',x.id),x.nameEn,x.nameTr,G.stop===x.id&&G.vis.length)).join(''))
      +mgRow('Vagon',K.TRAIN_CARS_4.map(x=>mgBtn(`data-mg="car" data-v="${x.id}"`,pkv('PACK103','renderTrainCarCardSvg',x.id),x.nameEn,x.nameTr,G.car===x.id)).join('')),
    eylem:(K,G,a,v)=>{if(a==='car'){G.car=v;say(K.TRAIN_CARS_4.find(x=>x.id===v).nameEn);return}
      if(a==='stop'){const i=K.NIGHT_STOPS_4.findIndex(x=>x.id===v),S=K.NIGHT_STOPS_4[i];if(G.sira&&v!==G.sira[G.vis.length]){const N=K.NIGHT_STOPS_4.find(x=>x.id===G.sira[G.vis.length]);say(S.nameEn+'? Our ticket says '+N.nameEn+'!');return}G.stop=v;G.tick++;cue('PACK103','playStarTrainBellCue',i);if(!G.vis.includes(v))G.vis=G.vis.concat(v);
        if(G.vis.length>=K.NIGHT_STOPS_4.length){const C=K.TRAIN_CARS_4.find(x=>x.id===G.car);at24Add('tr',{car:G.car,stop:v});G.vis=[];G.sira=usta(103)?shuf(K.NIGHT_STOPS_4.map(x=>x.id)):null;say('All aboard! We visited every stop. '+C.lineEn);return 'win'}say('Next stop: '+S.nameEn+'!')}}},
  104:{baslik:'Oyna: Dondurma siparişi',ilk:K=>({vessel:'waffle_cone',top:'rainbow_sprinkles',sc:[],sip:yeniSiparis(K),served:0,eve:false}),
    sahne:(K,G)=>pkv('PACK104','renderIceCreamCartStageSvg',{vesselId:G.vessel,scoops:G.sc.length?G.sc:G.sip.slice(0,1),toppingId:G.top,evening:G.eve,servedCount:G.served}),
    kontrol:(K,G)=>`<div class="k3-sip" aria-hidden="true"><span class="k3-sipb">🧒</span>${G.sip.map((id,i)=>`<span class="k3-sipi${i<G.sc.length?' ok':''}">${box(tekil(pkv('PACK104','renderIceCreamScoopCardSvg',id)),'k3-wi')}</span>`).join('')}</div>`
      +mgRow('Tat',K.ICE_CREAM_FLAVORS_4.map(x=>`<button class="k3-w${(G.yanlis||0)>=2&&x.id===G.sip[G.sc.length]?' k3-ipucu':''}" data-mg="tat" data-v="${x.id}" aria-label="${esc(x.nameEn)}">${box(tekil(pkv('PACK104','renderIceCreamScoopCardSvg',x.id)),'k3-wi')}<b lang="en">${esc(x.nameEn)}</b><small>${esc(x.nameTr)}</small></button>`).join(''))
      +mgRow('Külah ve süs',K.ICE_CREAM_EXTRAS_4.map(x=>mgBtn(`data-mg="ek" data-v="${x.id}"`,pkv('PACK104','renderIceCreamExtraCardSvg',x.id),x.nameEn,x.nameTr,G.vessel===x.id||G.top===x.id)).join('')),
    eylem:(K,G,a,v)=>{if(a==='ek'){const E=K.ICE_CREAM_EXTRAS_4.find(x=>x.id===v);if(E.kind==='vessel')G.vessel=v;else G.top=v;say(E.nameEn);return}
      if(a==='tat'){const F=K.ICE_CREAM_FLAVORS_4.find(x=>x.id===v),need=G.sip[G.sc.length],N=K.ICE_CREAM_FLAVORS_4.find(x=>x.id===need);G.eve=false;
        if(v!==need){G.yanlis=(G.yanlis||0)+1;say(F.nameEn+'? Let us find '+N.nameEn+'!');return}G.yanlis=0;G.sc=G.sc.concat(v);
        if(G.sc.length>=G.sip.length){G.served++;G.eve=true;cue('PACK104','playIceCreamBellCue',G.sc.length);say(F.nameEn+'! Here you go, enjoy!');setTimeout(()=>{if(MG&&MG.n===104){G.sc=[];G.sip=yeniSiparis(K);mgCiz()}},1600);return 'win'}
        say(F.nameEn+'! Next: '+K.ICE_CREAM_FLAVORS_4.find(x=>x.id===G.sip[G.sc.length]).nameEn)}}},
  105:{baslik:'Oyna: Kaleydoskobu çevir',ilk:K=>({cr:K.PRISM_CRYSTALS_4[1].id,pal:K.LIGHT_PALETTES_4[0].id,ang:0,turns:0,seen:[],crs:[],sym:6}),
    sahne:(K,G)=>pkv('PACK105','renderKaleidoscopeStageSvg',{crystalId:G.cr,paletteId:G.pal,symmetry:G.sym,angleDeg:G.ang,turnsCount:G.turns}),
    kontrol:(K,G)=>`<div class="k3-hedef" aria-hidden="true">${K.LIGHT_PALETTES_4.map(x=>G.seen.includes(x.id)?'🌈':'⚪').join(' ')}</div><div class="k3-mgbar"><button class="btn big" data-mg="cevir" aria-label="Çevir">${qBtn('🔄','Çevir')}</button></div>`
      +mgRow('Işık rengi',K.LIGHT_PALETTES_4.map(x=>mgBtn(`data-mg="pal" data-v="${x.id}"`,pkv('PACK105','renderLightPaletteCardSvg',x.id),x.nameEn,x.nameTr,G.pal===x.id)).join(''))
      +mgRow('Kristal',K.PRISM_CRYSTALS_4.map(x=>mgBtn(`data-mg="cr" data-v="${x.id}"`,pkv('PACK105','renderPrismCrystalCardSvg',x.id),x.nameEn,x.nameTr,G.cr===x.id)).join('')),
    eylem:(K,G,a,v)=>{if(a==='pal'||a==='cr'){G[a]=v;say((a==='pal'?K.LIGHT_PALETTES_4:K.PRISM_CRYSTALS_4).find(x=>x.id===v).nameEn);return}
      if(a==='cevir'){G.ang=(G.ang+30)%360;G.turns++;G.sym=G.turns%2?8:6;cue('PACK105','playKaleidoscopeChimeCue',G.turns%4);const C=K.PRISM_CRYSTALS_4.find(x=>x.id===G.cr);
        if(!G.crs.includes(G.cr))G.crs=G.crs.concat(G.cr);const yeni=!G.seen.includes(G.pal);if(yeni)G.seen=G.seen.concat(G.pal);const crOk=!usta(105)||G.crs.length>=2;
        if(G.seen.length>=K.LIGHT_PALETTES_4.length&&crOk){G.seen=[];G.crs=[];say('Four colors of light! '+C.noteEn);return 'win'}if(G.seen.length>=K.LIGHT_PALETTES_4.length&&!crOk){say('Beautiful! Now try another crystal!');return}say(C.noteEn)}}},
  106:{baslik:'Oyna: Minik marangoz',ilk:K=>({toy:K.WOODEN_TOYS_4[0].id,glaze:K.WOOD_GLAZES_4[0].id,step:0,raf:false,built:0,yanlis:0,boya:!usta(106)}),
    sahne:(K,G)=>pkv('PACK106','renderCarpenterWorkbenchStageSvg',{toyId:G.toy,glazeId:G.glaze,buildStep:Math.min(3,G.step),shelfView:G.raf,toysBuiltCount:G.built}),
    kontrol:(K,G)=>`<div class="k3-hedef" aria-hidden="true">${K.CRAFT_TOOLS_4.map((x,i)=>i<G.step?'🪚':'⚪').join(' ')}</div>`
      +mgRow('Sıradaki alet',K.CRAFT_TOOLS_4.map(x=>`<button class="k3-w${G.yanlis>=2&&x.step===G.step+1?' k3-ipucu':''}" data-mg="alet" data-v="${x.id}" aria-label="${esc(x.nameEn)}">${box(tekil(pkv('PACK106','renderCraftToolCardSvg',x.id)),'k3-wi')}<b lang="en">${esc(x.verbEn)}</b><small>${esc(x.verbTr)}</small></button>`).join(''))
      +mgRow('Oyuncak',K.WOODEN_TOYS_4.map(x=>mgBtn(`data-mg="toy" data-v="${x.id}"`,pkv('PACK106','renderWoodenToyCardSvg',x.id),x.nameEn,x.nameTr,G.toy===x.id)).join(''))
      +mgRow('Boya',K.WOOD_GLAZES_4.map(x=>`<button class="k3-w${G.glaze===x.id?' on':''}" data-mg="glaze" data-v="${x.id}" aria-label="${esc(x.nameEn)}"><span class="k3-dot" style="background:${esc(x.body)}" aria-hidden="true"></span><b lang="en">${esc(x.nameEn)}</b><small>${esc(x.nameTr)}</small></button>`).join('')),
    eylem:(K,G,a,v)=>{if(a==='toy'||a==='glaze'){G[a]=v;G.step=0;G.raf=false;if(a==='glaze')G.boya=true;say((a==='toy'?K.WOODEN_TOYS_4:K.WOOD_GLAZES_4).find(x=>x.id===v).nameEn);return}
      if(a==='alet'){const T=K.CRAFT_TOOLS_4.find(x=>x.id===v),N=K.CRAFT_TOOLS_4.find(x=>x.step===G.step+1);G.raf=false;if(!G.boya){say('First, pick a color for your toy!');return}
        if(!N||T.step!==N.step){G.yanlis++;say(T.verbEn+'? First: '+N.verbEn.toLowerCase()+'!');return}G.yanlis=0;G.step++;cue('PACK106','playCarpenterChimeCue',Math.min(3,G.step));
        if(G.step>=K.CRAFT_TOOLS_4.length){const Y=K.WOODEN_TOYS_4.find(x=>x.id===G.toy);G.built++;G.raf=true;G.step=0;at24Add('mr',{toy:G.toy,glaze:G.glaze});G.boya=!usta(106);say(Y.noteEn);return 'win'}say(T.verbEn+'!')}}},
  107:{baslik:'Oyna: Su çarkını döndür',ilk:K=>({style:K.WATERWHEEL_STYLES_4[0].id,flow:'gentle_droplet',ang:0,spun:0,lv:[],eve:false}),
    sahne:(K,G)=>pkv('PACK107','renderWaterwheelStageSvg',{wheelStyleId:G.style,flowId:G.flow,angleDeg:G.ang,evening:G.eve,spunCount:G.spun}),
    kontrol:(K,G)=>`<div class="k3-hedef" aria-hidden="true">${[1,2,3].map(l=>G.lv.includes(l)?'💧':'⚪').join(' ')}</div><div class="k3-mgbar"><button class="btn big" data-mg="dondur" aria-label="Döndür">${qBtn('🌀','Döndür')}</button></div>`
      +mgRow('Su akışı',K.WATER_FLOWS_4.map(x=>mgBtn(`data-mg="flow" data-v="${x.id}"`,pkv('PACK107','renderWaterFlowCardSvg',x.id),x.nameEn,x.nameTr,G.flow===x.id)).join(''))
      +mgRow('Çark',K.WATERWHEEL_STYLES_4.map(x=>mgBtn(`data-mg="style" data-v="${x.id}"`,pkv('PACK107','renderWaterwheelCardSvg',x.id),x.nameEn,x.nameTr,G.style===x.id)).join('')),
    eylem:(K,G,a,v)=>{if(a==='flow'||a==='style'){G[a]=v;G.eve=false;say((a==='flow'?K.WATER_FLOWS_4:K.WATERWHEEL_STYLES_4).find(x=>x.id===v).nameEn);return}
      if(a==='dondur'){const F=K.WATER_FLOWS_4.find(x=>x.id===G.flow),l=F.level;if(usta(107)&&l!==G.lv.length+1&&!G.lv.includes(l)){const N=K.WATER_FLOWS_4.find(x=>x.level===G.lv.length+1);say('Slow first, then faster! Try '+N.nameEn.toLowerCase()+'.');return}G.ang=(G.ang+l*40)%360;G.spun++;G.eve=false;cue('PACK107','playWaterwheelCue',l);const s=['Slow and gentle!','Faster!','So fast!'][l-1];
        if(!G.lv.includes(l))G.lv=G.lv.concat(l);if(G.lv.length>=3){G.lv=[];G.eve=true;say(s+' '+K.WATERWHEEL_STYLES_4.find(x=>x.id===G.style).noteEn);return 'win'}
        const sira=K.WATER_FLOWS_4.find(x=>!G.lv.includes(x.level));say(s+' Now try '+sira.nameEn.toLowerCase()+'!')}}},
  108:{baslik:'Oyna: Umi\'nin ezgisini çal',ilk:K=>({mat:K.CHIME_MATERIALS_4[0].id,tag:'green_leaf',seq:yeniEzgi(),i:0,act:-1,yanlis:0,n:0,sun:false}),
    sahne:(K,G)=>pkv('PACK108','renderWindChimeStageSvg',{materialId:G.mat,tagId:G.tag,activeTube:G.act,swayDeg:G.act>=0?6:0,sunset:G.sun,playedCount:G.n}),
    kontrol:(K,G)=>`<div class="k3-hedef" aria-hidden="true">${G.seq.map((_,j)=>j<G.i?'🎐':'⚪').join(' ')}</div><div class="k3-mgbar"><button class="btn big" data-mg="dinle" aria-label="Dinle">${qBtn('👂','Dinle')}</button><button class="btn big${G.kendi?' on':''}" data-mg="kendi" aria-label="Kendi ezgin">${qBtn('🎼','Kendi ezgin')}</button></div>${G.kendi?`<div class="k3-hedef k3-kendi" aria-hidden="true">${[0,1,2].map(j=>j<G.yeni.length?'🎵':'⚪').join(' ')}</div>`:''}`
      +`<div class="k3-notalar">${K.CHIME_TUBES_4.map(x=>`<button class="k3-nota${!G.kendi&&G.yanlis>=2&&x.idx===G.seq[G.i]?' k3-ipucu':''}" data-mg="boru" data-v="${x.idx}" style="background:${NOTA_RENK[x.idx]}" aria-label="${esc(x.labelTr)}"><span aria-hidden="true">🎐</span></button>`).join('')}</div>`
      +mgRow('Çan',K.CHIME_MATERIALS_4.map(x=>mgBtn(`data-mg="mat" data-v="${x.id}"`,pkv('PACK108','renderChimeMaterialCardSvg',x.id),x.nameEn,x.nameTr,G.mat===x.id)).join('')),
    eylem:(K,G,a,v)=>{if(a==='mat'){G.mat=v;say(K.CHIME_MATERIALS_4.find(x=>x.id===v).nameEn);return}
      if(a==='dinle'){G.kendi=false;G.i=0;ezgiCal(K,G);return}
      // Sprint 26 B: kendi ezgisi (3 nota) P.at26.ezgi'ye; uyku ekranında "Senin ezgin" (atolye26.js) çalar. Yıldız yok, oyun bozulmaz.
      if(a==='kendi'){G.kendi=!G.kendi;G.yeni=[];if(G.kendi)guide('Make your own song! Tap three tubes.','Kendi ezgini yap! Üç boruya dokun.');return}
      if(a==='boru'&&G.kendi){const b=+v;G.act=b;cue('PACK108','playWindChimeCue',b);G.yeni=(G.yeni||[]).concat(b);
        if(G.yeni.length>=3){try{P.at26=P.at26||{};P.at26.ezgi={n:G.yeni.slice(0,3),d:dk()};save();const nm=((typeof prof==='function'&&prof())||{}).name;if(typeof pid!=='undefined'&&pid&&nm){const L=JSON.parse(localStorage.getItem('bds_ezgisib')||'{}');L[pid]={n:G.yeni.slice(0,3),d:dk(),nm:String(nm).slice(0,14)};localStorage.setItem('bds_ezgisib',JSON.stringify(L))}}catch(x){}G.kendi=false;G.yeni=[];guide('Your song is saved! We can listen at bedtime.','Ezgin kaydedildi! Uyku vaktinde birlikte dinleriz.')}return}
      if(a==='boru'){const b=+v;G.act=b;G.n++;G.sun=false;cue('PACK108','playWindChimeCue',b);
        if(b!==G.seq[G.i]){G.yanlis++;G.i=0;say('Listen again!');setTimeout(()=>ezgiCal(K,G),700);return}
        G.i++;if(G.i>=G.seq.length){const M=K.CHIME_MATERIALS_4.find(x=>x.id===G.mat);G.sun=true;G.yanlis=0;G.i=0;G.seq=yeniEzgi();say('You played the song! '+M.noteEn);return 'win'}}}},
  109:{baslik:'Oyna: Yaprak defteri',ilk:K=>({lv:[],stamp:K.BOTANICAL_STAMPS_4[0].id,aut:false,pg:0}),
    sahne:(K,G)=>pkv('PACK109','renderHerbariumDeskStageSvg',{pressedLeaves:G.lv,stampId:G.stamp,autumnDesk:G.aut,pagesDownloaded:G.pg}),
    kontrol:(K,G)=>{const need=nk()?2:usta(109)?4:3;return `<div class="k3-hedef" aria-hidden="true">${[...Array(need)].map((_,i)=>i<G.lv.length?'🍁':'⚪').join(' ')}</div><div class="k3-mgbar"><button class="btn big" data-mg="damga" aria-label="Damga bas">${qBtn('🔖','Damga bas')}</button></div>`
      +mgRow('Yaprak presle',K.BOTANICAL_LEAVES_4.map(x=>mgBtn(`data-mg="yaprak" data-v="${x.id}"`,pkv('PACK109','renderBotanicalLeafCardSvg',x.id),x.nameEn,x.nameTr,G.lv.includes(x.id))).join(''))
      +mgRow('Damga',K.BOTANICAL_STAMPS_4.map(x=>mgBtn(`data-mg="stamp" data-v="${x.id}"`,pkv('PACK109','renderBotanicalStampCardSvg',x.id),x.nameEn,x.nameTr,G.stamp===x.id)).join(''))},
    eylem:(K,G,a,v)=>{if(a==='stamp'){G.stamp=v;say(K.BOTANICAL_STAMPS_4.find(x=>x.id===v).nameEn);return}
      if(a==='yaprak'){const L=K.BOTANICAL_LEAVES_4.find(x=>x.id===v);G.aut=false;if(!G.lv.includes(v))G.lv=G.lv.concat(v).slice(-4);cue('PACK109','playHerbariumPressCue');say(L.noteEn);return}
      if(a==='damga'){const need=nk()?2:usta(109)?4:3;if(G.lv.length<need){say('Let us press '+(need-G.lv.length===1?'one more leaf':'more leaves')+' first!');return}
        cue('PACK109','playHerbariumPressCue');G.aut=true;G.pg++;at24Add('yp',{lv:G.lv.slice(0,4),st:G.stamp});const S=K.BOTANICAL_STAMPS_4.find(x=>x.id===G.stamp);G.lv=[];say('Stamp! Your nature page is ready with the '+S.nameEn+'!');return 'win'}}}});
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
