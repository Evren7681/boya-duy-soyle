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

// ---- ekran açılınca ve kitler yüklenince süsle ----
function deco(id){if(!pk3On('PAINT_STUDIO_PACK43'))return;
  try{({home:deco43,color:deco43c,story:deco44,listen:deco46,calm:deco47,atelier:deco48,tailor:()=>deco49('tailor'),garage:()=>deco49('garage'),world:decoWorld,album:decoAlbum,journey:deco55,talk:deco56,terra:deco57,
    parent:()=>{deco45();deco54()}}[id]||(()=>{}))()}catch(e){}}
SHOW_HOOKS.push(id=>setTimeout(()=>deco(id),90));
document.addEventListener('bds-pk3',()=>{setTimeout(()=>{deco(scr);try{if(scr==='parent'){renderSkills();renderSofra()}}catch(e){}},60)});
window.BDS_KITLER={deco,shelf};
})();
