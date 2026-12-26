// kesif-oyun.js · Keşif odalarının 22 mini oyunu (Sprint 15–27, MINI tablosu). Sprint 29'da kitler.js'ten taşındı (davranış aynı).
// kitler.js bu dosyadan sonra yüklenir ve window.BDS_KESIF_OYUN(H) fabrikasını çağırır; H köprüsü kitler.js'in 7 adını verir
// (box, cue, mgBtn, mgRow, tekil, mgCiz, MG okuyucu). app.js'in üst düzey adları (say, guide, P, save, dk, pkv …) doğrudan kullanılır.
// Yeni oda oyunu: MINI'ye n:{baslik,ilk,sahne,kontrol,eylem} ekle; baslik 'Oyna: …' biçiminde kalsın (tools/katalog-cikar.mjs okur).
'use strict';
window.BDS_KESIF_OYUN=function(H){
const {box,cue,mgBtn,mgRow,tekil,mgCiz}=H,MG_=H.MG;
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
function ezgiCal(K,G){G.seq.forEach((v,i)=>setTimeout(()=>{if(MG_()&&MG_().n===108){G.act=v;cue('PACK108','playWindChimeCue',v);mgCiz()}},i*650));setTimeout(()=>{if(MG_()&&MG_().n===108){G.act=-1;mgCiz()}},G.seq.length*650+200)}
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
        if(G.sc.length>=G.sip.length){G.served++;G.eve=true;cue('PACK104','playIceCreamBellCue',G.sc.length);say(F.nameEn+'! Here you go, enjoy!');setTimeout(()=>{if(MG_()&&MG_().n===104){G.sc=[];G.sip=yeniSiparis(K);mgCiz()}},1600);return 'win'}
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
return {MINI,rnd};};
