// dunyalar.js: Oyun dünyaları (Paket 16–39: Orman Müzik Grubu, Neşeli Mutfak … El Sanatları Masası) ve dünyalara bağlı masallar.
// Sprint 11'de app.js'ten ayrıldı. app.js'ten hemen sonra yüklenir; app.js'in üst düzey adlarını (show, GDEF, RENDER, say, guide…) doğrudan kullanır.
// Açılışta YÜKLENMEZ: Oyunlar / Masallar / Meslekler ekranına girilince app.js pk2() bu dosyayı, ardından studio-paketler-2.js'i yükler ve wdRegister() çağırır.
// app.js bu dosyadaki adları yalnız çalışma anında ve yüklendiyse çağırır (openWorld, wdPk, wdSc, wdSc2).
'use strict';
// =============== Paket 16–21: Dünya ekranları (Orman Müzik Grubu, Neşeli Mutfak, Kukla Tiyatrosu, Güneşli Çiftlik, Okyanus Altı, Uzay Yolculuğu) ===============
// Hepsi aynı #world ekranında: 16:9 paket sahnesi + Paket 14 rig'li karakterler (gıdıklanır) + altta büyük resimli düğmeler.
// Paketlerin Web Audio tınıları app.js'in tek AudioContext'ini kullanır ve ses kapalıyken çalmaz (BDS_SES; tools/kod-paket-cevir.mjs).
const WD_DEF={band:['BDS_MUSIC_BAND_PACK16','Orman Müzik Grubu','Forest band','bear'],kitchen:['BDS_KITCHEN_PACK17','Neşeli Mutfak','Happy kitchen','cake'],
  theater:['BDS_PUPPET_THEATER_PACK18','Kukla Tiyatrosu','Puppet theater','balloon'],farm:['BDS_FARM_PACK19','Güneşli Çiftlik','Sunny farm','sheep'],
  ocean:['BDS_OCEAN_PACK20','Okyanus Altı','Under the sea','fish'],space:['BDS_SPACE_EXPLORER_PACK21','Uzay Yolculuğu','Space trip','sun']};
const WD_GDESC={band:'8 enstrüman, "Bu kimin sesi?"',kitchen:'Malzeme seç, pişir, dostlarına ikram et',theater:'Perdeyi aç, masal çarkını çevir, sen anlat',farm:'Hayvanları sev, besle, sesini dinle',ocean:'Deniz canlıları ve 6 gizli hazine',space:'8 gezegen, roket ve ay arabası'};
let WD=null;
const wdPk=k=>window[WD_DEF[k][0]];
const wdOn=k=>!!(wdPk(k)&&mo14());
const wdFrN=id=>(FR_NAME[id]||[id,id]);
function wdSvg(sv,cls){return `<span class="${cls||'wd-i'}" aria-hidden="true">${jbClean(sv)}</span>`}
function wdBtn(attr,sv,tr,en,on){return `<button class="wd-b${on?' on':''}" ${attr} aria-label="${esc(tr)}">${wdSvg(sv)}<b>${esc(tr)}</b>${en?`<small lang="en">${esc(en)}</small>`:''}</button>`}
function wdChars(m){document.querySelectorAll('#wdBody .jb-ch').forEach(c=>wdAnim(c,m))}
function wdHearts(host,ch){const st=$('wdBody').querySelector('.jb-stage');if(!st||moStill())return;const r=(host||st).getBoundingClientRect(),s=st.getBoundingClientRect();
  for(let i=0;i<5;i++){const d=document.createElement('span');d.className='wd-heart';d.textContent=ch||'♥';d.style.left=((r.left-s.left+r.width*(.2+.15*i))/s.width*100).toFixed(1)+'%';d.style.top=((r.top-s.top+r.height*.2)/s.height*100).toFixed(1)+'%';d.style.animationDelay=(i*.08)+'s';st.appendChild(d);setTimeout(()=>d.remove(),1400)}}
function wdSay(en,tr){try{guide(en,tr)}catch(e){}}
function openWorld(k){if(!wdPk(k)&&mo14()){pk2().then(()=>{if(wdPk(k))openWorld(k)});return}if(!wdOn(k))return;WD={k,uid:0};show('world');bdsEv('world:'+k);const d=WD_DEF[k];wdSay(d[2]+'!',d[1])}
function wdRender(){const b=$('wdBody');if(!b||!WD)return;moStill();$('wdTitle').textContent=WD_DEF[WD.k][1];WD_FN[WD.k][0](b)}
function wdTalesRow(filter){const L=jbTales().filter(filter),done=P.pjDone||{};return L.length?`<div class="wd-tales"><h3 class="tsh">📖 Masalları<small lang="en">Stories</small></h3><div class="tshelf pt-row">${L.map(t=>pjCard(t,done)).join('')}</div></div>`:''}
const wdY=()=>young()?' big':'';

// ---- Paket 16: Orman Müzik Grubu + "Bu Kimin Sesi?" ----
function wdBand(b){const M=wdPk('band'),calm=isCalm(),S=M.CONCERT_SCENES_2.find(x=>x.mode===(calm?'night':'day'))||M.CONCERT_SCENES_2[0];WD.calm=calm;
  const chars=S.bandSlots.map(s=>({id:s.charId,x:s.xPercent,y:s.yPercent,w:17,m:calm?'sleepy_yawn':'idle_alive'}));
  let low;if(WD.quiz){const Q=WD.quiz,c=M.SOUND_QUIZ_CARDS_4[Q.i];
    low=`<div class="wd-quiz"><div class="jb-text"><b lang="en">${esc(c.clueEn)}</b><span>${esc(c.clueTr)}</span></div>
      <div class="wd-row${wdY()}" role="group" aria-label="Bu kimin sesi?">${Q.opts.map(id=>{const q=M.SOUND_QUIZ_CARDS_4.find(x=>x.id===id);return wdBtn(`data-qz="${id}"`,M.renderSoundQuizSvg(id,{uid:'qz'+id}),q.trName,q.enName,Q.ok&&id===c.id)}).join('')}</div>
      <div class="jb-nav"><button class="round" id="wdQAgain" aria-label="Bir daha dinle">${uiIc('sound')||'🔊'}</button>${Q.ok?`<button class="btn jb-next" id="wdQNext">${qBtn(Q.i<M.SOUND_QUIZ_CARDS_4.length-1?'➡️':'🎵',Q.i<M.SOUND_QUIZ_CARDS_4.length-1?'Sıradaki ses':'Konsere dön')}</button>`:''}</div></div>`}
  else low=`<div class="wd-row${wdY()}" role="group" aria-label="Enstrümanlar">${M.INSTRUMENTS_8.map(i=>wdBtn(`data-inst="${i.id}" style="--ac:${i.accent}"`,M.renderInstrumentSvg(i.id,{uid:'in'+i.id}),i.trName,i.enName)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdQuiz">${qBtn('🎵','Bu kimin sesi?')}</button></div>`;
  b.innerHTML=jbStage({scene:M.renderConcertSceneSvg(S.id,{uid:'cs'}),hs:S.hotspots,chars})+low}
function wdQuizStart(i){const M=wdPk('band'),L=M.SOUND_QUIZ_CARDS_4,c=L[i],n=young()?2:L.length,others=shuf(L.filter(x=>x.id!==c.id)).slice(0,n-1).map(x=>x.id);
  WD.quiz={i,ok:false,opts:shuf([c.id].concat(others))};wdRender();wdQuizCue()}
function wdQuizCue(){const M=wdPk('band'),c=M.SOUND_QUIZ_CARDS_4[WD.quiz.i];try{M.playSoundQuizCue(c.id)}catch(e){}setTimeout(()=>{if(WD&&WD.quiz)wdSay(c.clueEn,c.clueTr)},900)}
function wdBandClick(e){const M=wdPk('band'),t=e.target;
  {const ib=t.closest('[data-inst]');if(ib){const i=M.INSTRUMENTS_8.find(x=>x.id===ib.dataset.inst);try{M.playInstrumentNote(i.id,{lullaby:WD.calm})}catch(x){}
    const ch=$('wdBody').querySelector(`[data-jbch="${i.assignedDefault}"]`);wdAnim(ch,WD.calm?'warm_hug':'clap_dance');jbBubble(ch,i.soundWordTr);wdAnim(ib,'joy_bounce',900);
    setTimeout(()=>{try{say(i.enName)}catch(x){}},450);try{heard(i.enName,i.trName,'band',[i.id])}catch(x){}return}}
  if(t.closest('#wdQuiz')){SFX.tap();wdQuizStart(0);return}
  if(t.closest('#wdQAgain')){SFX.tap();wdQuizCue();return}
  if(t.closest('#wdQNext')){SFX.tap();const n=WD.quiz.i+1;if(n<M.SOUND_QUIZ_CARDS_4.length)wdQuizStart(n);else{WD.quiz=null;wdRender();wdSay('What a concert!','Ne güzel konser!')}return}
  {const q=t.closest('[data-qz]');if(q&&WD.quiz&&!WD.quiz.ok){const c=M.SOUND_QUIZ_CARDS_4[WD.quiz.i];
    if(q.dataset.qz===c.id){WD.quiz.ok=true;SFX.ok();wdRender();wdChars('joy_bounce');wdSay(`Yes! The ${c.enName}!`,`Evet! ${c.trName}!`);try{heard(c.enName,c.trName,'band',[c.id])}catch(x){}}
    else{wdAnim(q,'curious_lean',900);try{M.playSoundQuizCue(c.id)}catch(x){}wdSay('Listen again!','Bir daha dinle!')}return}}}

// ---- Paket 17: Neşeli Mutfak & Piknik ----
const WD_GUESTS=['pipo','lulu','toto'];
function wdKitchen(b){const M=wdPk('kitchen');WD.sc=WD.sc||'cozy_kitchen';WD.ing=WD.ing||[];WD.guest=WD.guest||'pipo';const S=M.KITCHEN_SCENES_2.find(x=>x.id===WD.sc);
  const bowl=WD.ing.map(id=>wdSvg(M.renderIngredientSvg(id,{uid:'bw'+id}),'wd-bw')).join('')+(WD.tool?wdSvg(M.renderKitchenToolSvg(WD.tool,{uid:'bwt'}),'wd-bw wd-bwt'):'');
  b.innerHTML=jbStage({scene:M.renderKitchenSceneSvg(S.id,{uid:'ks'}),hs:S.hotspots,friend:WD.guest})+
    `<div class="wd-bowl" aria-live="polite"><span class="wd-bowl-l" aria-hidden="true">🥣</span>${bowl||'<span class="small">Malzeme seç</span>'}</div>
    <div class="wd-row${wdY()}" role="group" aria-label="Malzemeler">${M.INGREDIENTS_12.map(i=>wdBtn(`data-ing="${i.id}"`,M.renderIngredientSvg(i.id,{uid:'ig'+i.id}),i.trName,i.enName,WD.ing.includes(i.id))).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Mutfak aletleri">${M.KITCHEN_TOOLS_4.map(t=>wdBtn(`data-ktool="${t.id}"`,M.renderKitchenToolSvg(t.id,{uid:'kt'+t.id}),t.trName,t.enName,WD.tool===t.id)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdServe"${WD.ing.length?'':' disabled'}>${qBtn('🍽️',wdFrN(WD.guest)[0]+' tadına baksın')}</button><button class="btn wd-act" id="wdScene">${WD.sc==='cozy_kitchen'?qBtn('🧺','Pikniğe çık'):qBtn('🏠','Mutfağa dön')}</button></div>`}
function wdKitchenClick(e){const M=wdPk('kitchen'),t=e.target;
  {const ib=t.closest('[data-ing]');if(ib){const i=M.INGREDIENTS_12.find(x=>x.id===ib.dataset.ing),k=WD.ing.indexOf(i.id);SFX.pop();
    if(k>=0)WD.ing.splice(k,1);else{WD.ing.push(i.id);if(WD.ing.length>3)WD.ing.shift();wdSay(`${i.enName}! ${i.wordEn}!`,`${i.trName}, ${i.wordTr.toLocaleLowerCase('tr')}!`);try{heard(i.enName,i.trName,'kitchen',[i.id])}catch(x){}}
    wdRender();return}}
  {const tb=t.closest('[data-ktool]');if(tb){const k=M.KITCHEN_TOOLS_4.find(x=>x.id===tb.dataset.ktool);WD.tool=k.id;SFX.pop();wdRender();wdAnim($('wdBody').querySelector('[data-jbch="bobo"]'),'tool_action');wdSay(k.verbEn,k.verbTr);return}}
  if(t.closest('#wdServe')){if(!WD.ing.length)return;const r=M.evaluateRecipeTaste(WD.ing.slice(),WD.tool||'mixing_bowl'),g=$('wdBody').querySelector(`[data-jbch="${WD.guest}"]`);SFX.ok();
    wdAnim(g,r.motion,2200);jbBubble(g,r.replyTr);if(r.particle==='hearts')wdHearts(g,'♥');wdSay(r.replyEn,r.replyTr);
    P.kitchenN=(P.kitchenN||0)+1;save();WD.ing=[];WD.tool=null;const gi=WD_GUESTS.indexOf(WD.guest);setTimeout(()=>{if(!WD||WD.k!=='kitchen'||scr!=='world')return;WD.guest=WD_GUESTS[(gi+1)%3];wdRender()},2600);
    $('wdBody').querySelector('.wd-bowl').innerHTML='<span class="wd-bowl-l" aria-hidden="true">🥣</span><span class="small">Afiyet olsun!</span>';$('wdServe').disabled=true;return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='cozy_kitchen'?'garden_picnic':'cozy_kitchen';wdRender();const S=M.KITCHEN_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

// ---- Paket 18: Kadife Kukla Tiyatrosu + Masal Çarkı (Kim? Nerede? Sürpriz ne?) ----
function wdTheater(b){const M=wdPk('theater');WD.bd=WD.bd||M.THEATER_BACKDROPS_4[0].id;const bd=M.THEATER_BACKDROPS_4.find(x=>x.id===WD.bd),pr=WD.prop&&M.STORY_SURPRISES_6.find(x=>x.id===WD.prop);
  const extra=WD.open&&pr?`<div class="jb-prop on wd-propst" aria-hidden="true">${jbClean(M.renderStorySurpriseSvg(pr.id,{uid:'tp'}))}</div>`:'';
  b.innerHTML=jbStage({scene:M.renderPuppetStageSvg(bd.id,{uid:'th',curtainsOpen:!!WD.open}),cls:'jb-theater'+(WD.open?' open':''),noBobo:!WD.open,friend:WD.open?(WD.who||'lulu'):null,extra})+
    (WD.open?`${WD.spun?`<div class="wd-wheel"><div class="wd-wh"><i aria-hidden="true">👤</i><b>${esc(wdFrN(WD.who)[0])}</b><small>Kim?</small></div><div class="wd-wh"><i aria-hidden="true">🏰</i><b>${esc(bd.trName)}</b><small>Nerede?</small></div><div class="wd-wh">${wdSvg(M.renderStorySurpriseSvg(pr.id,{uid:'tw'}),'wd-whi')}<b>${esc(pr.trName)}</b><small>Sürpriz ne?</small></div></div>
      <div class="jb-text"><b>${esc(bd.promptTr)}</b><span>Şimdi sen anlat: kim, nerede, ne oldu?</span></div>`:''}
      <div class="jb-acts"><button class="btn wd-act" id="wdSpin">${qBtn('🎡',WD.spun?'Çarkı yine çevir':'Masal Çarkı')}</button>${WD.spun?`<button class="btn wd-act" id="wdTold">${qBtn('🗣️','Ben anlattım!')}</button>`:''}</div>`
    :`<div class="jb-acts"><button class="btn wd-act wd-curtain" id="wdCurtain">${qBtn('🎭','Perdeyi aç')}</button></div>`)+
    wdTalesRow(t=>t.fam==='fest')}
function wdTheaterClick(e){const M=wdPk('theater'),t=e.target;
  if(t.closest('#wdCurtain')){SFX.ok();WD.open=true;wdRender();wdChars('joy_bounce');wdSay('The curtain opens!','Perde açılıyor!');return}
  if(t.closest('#wdSpin')){SFX.flip&&SFX.flip();const who=shuf(WD_GUESTS)[0],bd=shuf(M.THEATER_BACKDROPS_4)[0],pr=shuf(M.STORY_SURPRISES_6)[0];WD.who=who;WD.bd=bd.id;WD.prop=pr.id;WD.spun=true;wdRender();wdChars('curious_lean');
    wdSay(`${wdFrN(who)[1]}, in the ${bd.enName}. Surprise! ${pr.enName}!`,`${wdFrN(who)[0]}, ${bd.trName}. ${pr.sparkTr}`);try{heard(pr.enName,pr.trName,'theater',[pr.id])}catch(x){}return}
  if(t.closest('#wdTold')){SFX.win?SFX.win():SFX.ok();wdChars('clap_dance');wdHearts(null,'★');P.toldN=(P.toldN||0)+1;save();wdSay('What a wonderful story!','Ne güzel anlattın! Alkışlar senin için!');return}}

// ---- Paket 19: Güneşli Çiftlik (8 hayvan, 4 bakım aracı; her hayvanın sevdiği bakım) ----
function wdFarm(b){const M=wdPk('farm');WD.sc=WD.sc||'morning_barn';WD.an=WD.an||M.FARM_ANIMALS_8[0].id;const S=M.FARM_SCENES_2.find(x=>x.id===WD.sc),a=M.FARM_ANIMALS_8.find(x=>x.id===WD.an);
  const star=`<button class="wd-it wd-star" data-an="${a.id}" style="left:68%;top:60%;width:22%" aria-label="${esc(a.trName)}">${jbClean(M.renderFarmAnimalSvg(a.id,{uid:'fa'}))}</button>`;
  b.innerHTML=jbStage({scene:M.renderFarmSceneSvg(S.id,{uid:'fs'}),hs:S.hotspots,extra:star})+
    `<div class="wd-row${wdY()}" role="group" aria-label="Hayvanlar">${M.FARM_ANIMALS_8.map(x=>wdBtn(`data-an="${x.id}"`,M.renderFarmAnimalSvg(x.id,{uid:'fp'+x.id}),x.trName,x.enName,x.id===a.id)).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Bakım">${M.FARM_CARE_PROPS_4.map(c=>wdBtn(`data-fcare="${c.id}"`,M.renderFarmCarePropSvg(c.id,{uid:'fc'+c.id}),c.trName,c.enName,WD.hint&&c.id===a.favCare)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='morning_barn'?qBtn('🦆','Ördek göletine git'):qBtn('🏡','Ahıra dön')}</button></div>`+wdTalesRow(t=>t.realm==='farm')}
function wdFarmClick(e){const M=wdPk('farm'),t=e.target;
  {const ab=t.closest('[data-an]');if(ab){const a=M.FARM_ANIMALS_8.find(x=>x.id===ab.dataset.an);if(WD.an!==a.id){WD.an=a.id;WD.hint=false;wdRender()}
    try{M.playFarmAnimalCue(a.id)}catch(x){}const st=$('wdBody').querySelector('.wd-star');wdAnim(st,'joy_bounce',1000);jbBubble(st,a.soundTr);wdSay(`${a.enName}! ${a.soundEn}`,a.factTr);try{heard(a.enName,a.trName,'farm',[a.id])}catch(x){}return}}
  {const cb=t.closest('[data-fcare]');if(cb){const a=M.FARM_ANIMALS_8.find(x=>x.id===WD.an),c=M.FARM_CARE_PROPS_4.find(x=>x.id===cb.dataset.fcare),st=$('wdBody').querySelector('.wd-star');
    if(c.id===a.favCare){SFX.ok();WD.hint=false;wdRender();const s2=$('wdBody').querySelector('.wd-star');wdAnim(s2,'joy_bounce',1600);wdHearts(s2,'♥');wdAnim($('wdBody').querySelector('[data-jbch="bobo"]'),'clap_dance');
      jbBubble(s2,c.verbTr);wdSay(`Yummy! Thank you!`,`${a.trName} çok sevindi!`);P.farmLove=P.farmLove||{};P.farmLove[a.id]=(P.farmLove[a.id]||0)+1;save();try{heard(c.enName,c.trName,'farm',[c.id])}catch(x){}}
    else{SFX.pop();wdAnim(st,'curious_lean',1200);WD.hint=true;wdSay('Hmm, something else?','Hımm, başka bir şey mi istiyor?');$('wdBody').querySelectorAll('[data-fcare]').forEach(x=>x.classList.toggle('on',x.dataset.fcare===a.favCare))}return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='morning_barn'?'duck_pond':'morning_barn';wdRender();const S=M.FARM_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

// ---- Paket 20: Okyanus Altı Keşif (8 canlı + 6 gizli hazine; 6/6 kutlama) ----
const OC_AT=[[16,30],[38,22],[62,30],[84,24],[24,58],[50,52],[74,60],[90,50]],OC_TR=[[8,84],[30,90],[47,80],[64,88],[80,82],[95,72]];
function wdOcean(b){const M=wdPk('ocean');WD.sc=WD.sc||(isCalm()?'twilight_lagoon':'coral_reef');P.oceanTr=P.oceanTr||[];
  const cr=M.SEA_CREATURES_8.map((c,i)=>`<button class="wd-it wd-swim" data-sea="${c.id}" style="left:${OC_AT[i][0]}%;top:${OC_AT[i][1]}%;width:13%;animation-delay:${(i*.37).toFixed(2)}s" aria-label="${esc(c.trName)}">${jbClean(M.renderSeaCreatureSvg(c.id,{uid:'sc'+c.id}))}</button>`).join('');
  const tr=M.OCEAN_TREASURES_6.map((x,i)=>P.oceanTr.includes(x.id)?'':`<button class="wd-it wd-tr" data-otr="${x.id}" style="left:${OC_TR[i][0]}%;top:${OC_TR[i][1]}%;width:9%" aria-label="Gizli hazine">${jbClean(M.renderOceanTreasureSvg(x.id,{uid:'ot'+x.id}))}</button>`).join('');
  const all=P.oceanTr.length>=M.OCEAN_TREASURES_6.length;
  b.innerHTML=jbStage({scene:M.renderOceanSceneSvg(WD.sc,{uid:'os'}),noBobo:true,extra:cr+tr})+
    `<div class="wd-tray" aria-label="Hazine sandığı: ${P.oceanTr.length} / 6"><b class="wd-cnt">${P.oceanTr.length} / 6</b>${M.OCEAN_TREASURES_6.map(x=>P.oceanTr.includes(x.id)?wdSvg(M.renderOceanTreasureSvg(x.id,{uid:'oy'+x.id}),'wd-trs got'):'<span class="wd-trs" aria-hidden="true">?</span>').join('')}</div>
    <div class="jb-acts">${all?`<button class="btn wd-act" id="wdHide">${qBtn('🫧','Hazineleri yeniden sakla')}</button>`:''}<button class="btn wd-act" id="wdScene">${WD.sc==='coral_reef'?qBtn('🌙','Akşam lagününe yüz'):qBtn('🐠','Mercan resifine dön')}</button></div>`+wdTalesRow(t=>t.realm==='ocean')}
function wdOceanClick(e){const M=wdPk('ocean'),t=e.target;
  {const sb=t.closest('[data-sea]');if(sb){const c=M.SEA_CREATURES_8.find(x=>x.id===sb.dataset.sea);try{M.playOceanBubbleCue(c.freqHz)}catch(x){}wdAnim(sb,'joy_bounce',1100);jbBubble(sb,c.factTr);wdSay(`${c.enName}!`,`${c.trName}! ${c.soundTr}`);try{heard(c.enName,c.trName,'ocean',[c.id])}catch(x){}return}}
  {const tb=t.closest('[data-otr]');if(tb){const x=M.OCEAN_TREASURES_6.find(q=>q.id===tb.dataset.otr);if(!P.oceanTr.includes(x.id))P.oceanTr.push(x.id);save();SFX.ok();try{M.playOceanBubbleCue(660)}catch(q){}
    const all=P.oceanTr.length>=M.OCEAN_TREASURES_6.length;wdRender();const st=$('wdBody').querySelector('.jb-stage');wdHearts(null,'✦');
    if(all){wdSay('You found all six treasures!','Altı hazinenin hepsini buldun!');st.classList.add('wd-party');stkGet('golden_star')}else wdSay(`${x.enName}!`,x.funTr);try{heard(x.enName,x.trName,'ocean',[x.id])}catch(q){}return}}
  if(t.closest('#wdHide')){SFX.tap();P.oceanTr=[];save();wdRender();wdSay('The treasures are hiding again!','Hazineler yeniden saklandı!');return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='coral_reef'?'twilight_lagoon':'coral_reef';wdRender();const S=M.OCEAN_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

// ---- Paket 21: Uzay Yolculuğu (8 gezegen, roket + ay arabası) ----
const SP_AT=[[12,24],[30,40],[45,18],[60,38],[76,20],[90,40],[22,68],[86,72]];
function wdSpace(b){const M=wdPk('space');WD.sc=WD.sc||'star_meadow';P.spaceSeen=P.spaceSeen||[];
  const pl=M.SOLAR_PLANETS_8.map((p,i)=>`<button class="wd-it wd-orb" data-pl="${p.id}" style="left:${SP_AT[i][0]}%;top:${SP_AT[i][1]}%;width:${p.id==='sun'||p.id==='jupiter'?14:11}%;animation-delay:${(i*.5).toFixed(1)}s" aria-label="${esc(p.trName)}">${jbClean(M.renderPlanetSvg(p.id,{uid:'pl'+p.id}))}</button>`).join('');
  const gear=`<div class="wd-gear wd-rocket" aria-hidden="true">${jbClean(M.renderSpaceGearSvg('star_rocket',{uid:'gr'}))}</div><div class="wd-gear wd-rover" aria-hidden="true">${jbClean(M.renderSpaceGearSvg('moon_rover',{uid:'gv'}))}</div>`;
  b.innerHTML=jbStage({scene:M.renderSpaceSceneSvg(WD.sc,{uid:'ss'}),chars:[{id:'bobo',x:52,y:80,w:16}],extra:pl+gear})+
    `<div class="wd-tray"><b class="wd-cnt">🪐 ${P.spaceSeen.length} / 8</b><span class="small">gezegen ziyaret edildi</span></div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Uzay araçları">${M.SPACE_GEAR_2.map(g=>wdBtn(`data-gear="${g.id}"`,M.renderSpaceGearSvg(g.id,{uid:'gb'+g.id}),g.trName,g.enName)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='star_meadow'?qBtn('🌕','Ay pikniğine git'):qBtn('✨','Yıldız tarlasına dön')}</button></div>`+wdTalesRow(t=>t.realm==='space')}
function wdSpaceClick(e){const M=wdPk('space'),t=e.target;
  {const pb=t.closest('[data-pl]');if(pb){const p=M.SOLAR_PLANETS_8.find(x=>x.id===pb.dataset.pl);try{M.playSpaceChimeCue(p.freqHz)}catch(x){}wdAnim(pb,'joy_bounce',1100);jbBubble(pb,p.factTr);
    wdAnim($('wdBody').querySelector('[data-jbch="bobo"]'),'curious_lean');wdSay(`${p.enName}!`,`${p.trName}! ${p.factTr}`);try{heard(p.enName,p.trName,'space',[p.id])}catch(x){}
    if(!P.spaceSeen.includes(p.id)){P.spaceSeen.push(p.id);save();const c=$('wdBody').querySelector('.wd-cnt');if(c)c.textContent=`🪐 ${P.spaceSeen.length} / 8`;if(P.spaceSeen.length===8){stkGet('star_rocket');wdHearts(null,'★')}}return}}
  {const gb=t.closest('[data-gear]');if(gb){const g=M.SPACE_GEAR_2.find(x=>x.id===gb.dataset.gear),el=$('wdBody').querySelector(g.id==='star_rocket'?'.wd-rocket':'.wd-rover');SFX.ok();try{M.playSpaceChimeCue(g.id==='star_rocket'?392:330)}catch(x){}
    if(el&&!moStill()){el.classList.remove('go');void el.getBoundingClientRect();el.classList.add('go')}jbBubble(el,g.actionTr);wdChars('joy_bounce');wdSay(g.id==='star_rocket'?'Three, two, one... blast off!':'Bounce, bounce! Moon rover!',g.actionTr);try{heard(g.enName,g.trName,'space',[g.id])}catch(x){}return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='star_meadow'?'moon_picnic':'star_meadow';wdRender();const S=M.SPACE_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

$('wdBody').addEventListener('click',e=>{if(!WD||!e.target.closest)return;const t=e.target;
  {const r=t.closest('[data-pj]');if(r){SFX.tap();openPjTale(r.dataset.pj);return}}
  {const h=t.closest('[data-jbhs]');if(h){jbHot(h);return}}
  WD_FN[WD.k][1](e);
  if(e.defaultPrevented)return;{const c=t.closest('[data-jbch]');if(c&&!t.closest('#wdBody .wd-b')){SFX.pop();tickle(c,e)}}});
RENDER.world=()=>{if(!WD)show('games');else wdRender()};
KIDS.push('world');
// =============== Paket 22–30: Rutin, Oyun Parkı, Doğum Günü, Doğa Kampı, Gökkuşağı Laboratuvarı, Doğa Pasaportu, Dinozor Vadisi, Masal Treni, Bilim Bahçesi ===============
Object.assign(WD_DEF,{routine:['BDS_ROUTINE_PACK22','Sabah-Akşam Rutini','My routine','sun'],park:['BDS_PLAY_PARK_PACK23','Oyun Parkı','Play park','star'],party:['BDS_PARTY_PACK24','Doğum Günü Şenliği','Birthday party','balloon'],
  camp:['BDS_CAMP_PACK25','Doğa Kampı','Nature camp','apple'],weather:['BDS_WEATHER_PACK26','Gökkuşağı Laboratuvarı','Rainbow lab','sun'],passport:['BDS_NATURE_PASSPORT_PACK27','Doğa Pasaportu','Nature passport','star'],
  dino:['BDS_DINO_PACK28','Dinozor Vadisi','Dino valley','turtle'],train:['BDS_TRAIN_PACK29','Masal Treni','Story train','duck'],science:['BDS_SCIENCE_PACK30','Bilim Bahçesi','Science garden','apple']});
Object.assign(WD_GDESC,{routine:'Diş, banyo, pijama: madalyonlu rutin',park:'Noktaları say, şekli bul',party:'Mumları üfle, balonları uçur',camp:'8 kamp aracı, 6 orman hazinesi',weather:'Hava durumu ve renk karıştırma',passport:'8 pul ve uçurtma tepesi',
  dino:'6 dost dinozor, fosil kazısı',train:'Vagonları birleştir, geziye çık',science:'Tohumdan ayçiçeğine'});
const WD_ICO={band:()=>wdPk('band').renderInstrumentSvg('xylophone',{uid:'gi1'}),kitchen:()=>wdPk('kitchen').renderIngredientSvg('strawberry',{uid:'gi2'}),theater:()=>wdPk('theater').renderStorySurpriseSvg('rainbow_train',{uid:'gi3'}),
  farm:()=>wdPk('farm').renderFarmAnimalSvg('sheep',{uid:'gi4'}),ocean:()=>wdPk('ocean').renderSeaCreatureSvg('whale',{uid:'gi5'}),space:()=>wdPk('space').renderPlanetSvg('saturn',{uid:'gi6'}),
  routine:()=>wdPk('routine').renderRoutineStepSvg('toothbrush',{uid:'gi7'}),park:()=>wdPk('park').renderShapeFriendSvg('star',{uid:'gi8'}),party:()=>wdPk('party').renderPartyItemSvg('birthday_cake',{uid:'gi9'}),
  camp:()=>wdPk('camp').renderCampGearSvg('tent',{uid:'gi10'}),weather:()=>wdPk('weather').renderWeatherFriendSvg('rainbow',{uid:'gi11'}),passport:()=>wdPk('passport').renderExplorerStampSvg('kite_flyer',{uid:'gi12'}),
  dino:()=>wdPk('dino').renderFriendlyDinoSvg('baby_rex',{uid:'gi13'}),train:()=>wdPk('train').renderTrainCarSvg('engine',{uid:'gi14'}),science:()=>wdPk('science').renderPlantStageSvg('sunflower',{uid:'gi15'})};
const WD_FN={band:[wdBand,wdBandClick],kitchen:[wdKitchen,wdKitchenClick],theater:[wdTheater,wdTheaterClick],farm:[wdFarm,wdFarmClick],ocean:[wdOcean,wdOceanClick],space:[wdSpace,wdSpaceClick]};
const wdSc=(k,id)=>wdPk(k)[{routine:'renderHomeSceneSvg',park:'renderPlaySceneSvg',party:'renderPartySceneSvg',camp:'renderCampSceneSvg',weather:'renderSkySceneSvg',passport:'renderFestivalSceneSvg',dino:'renderDinoSceneSvg',train:'renderTravelSceneSvg',science:'renderScienceSceneSvg'}[k]](id,{uid:'s'+k});
const wdBo=()=>$('wdBody').querySelector('[data-jbch="bobo"]');
// gizli öğe avı (kamp ve fosil kazısı): sahnede saklı, bulunan sandığa geçer, hepsi bulununca kutlama
function huntExtra(key,items,render,spots){P[key]=P[key]||[];return items.map((x,i)=>P[key].includes(x.id)?'':`<button class="wd-it wd-tr" data-hunt="${x.id}" style="left:${spots[i][0]}%;top:${spots[i][1]}%;width:9%" aria-label="Gizli hazine">${jbClean(render(x.id))}</button>`).join('')}
function huntTray(key,items,render){const n=(P[key]||[]).length;return `<div class="wd-tray" aria-label="Bulunanlar: ${n} / ${items.length}"><b class="wd-cnt">${n} / ${items.length}</b>${items.map(x=>(P[key]||[]).includes(x.id)?wdSvg(render(x.id),'wd-trs got'):'<span class="wd-trs" aria-hidden="true">?</span>').join('')}</div>`}
function huntTap(b,key,items,line,done){const x=items.find(q=>q.id===b.dataset.hunt);if(!x)return;P[key]=P[key]||[];if(!P[key].includes(x.id))P[key].push(x.id);save();SFX.ok();wdRender();wdHearts(null,'✦');
  if(P[key].length>=items.length){wdChars('clap_dance');done()}else line(x);try{heard(x.enName,x.trName,WD.k,[x.id])}catch(e){}}
// Doğa Pasaportu (Paket 27): pullar oyunun doğal anlarında kazanılır
const STAMP_HINT={tent_builder:"Doğa Kampı'nda çadır kur",bird_watcher:'Kampta dürbünle bak',rainbow_painter:"Gökkuşağı Laboratuvarı'nda gökkuşağına dokun",color_wizard:'Üç yeni renk karıştır',
  firefly_friend:'Kampta ateşböceği kavanozuna dokun',snow_sculptor:'Karlı havaya dokun',kite_flyer:"Uçurtma Tepesi'nde uçurtma uçur",forest_keeper:'Kampta 6 orman hazinesini bul'};
function stampGet(id){const M=window.BDS_NATURE_PASSPORT_PACK27;if(!M||!P)return;P.passport=P.passport||{};if(P.passport[id])return;const st=M.EXPLORER_STAMPS_8.find(x=>x.id===id);if(!st)return;
  P.passport[id]=dk();save();wdCue(M.playStampUnlockCue);setTimeout(()=>{try{toast(`Pasaporta yeni pul: ${st.trName} ✨`)}catch(e){}},700)}

// ---- Paket 22: Sabah-Akşam Rutini (8 adım, 4 madalyon) ----
function rtnDay(){P.rtn=P.rtn&&P.rtn.d===dk()?P.rtn:{d:dk(),s:{}};return P.rtn.s}
function wdRoutine(b){const M=wdPk('routine');if(!WD.per)WD.per=isCalm()||nowMin()>=17*60?'evening':'morning';const done=rtnDay(),steps=M.ROUTINE_STEPS_8.filter(s=>s.period==='both'||s.period===WD.per);P.rtnBadge=P.rtnBadge||{};
  b.innerHTML=jbStage({scene:wdSc('routine',WD.per==='evening'?'cozy_bedroom':'bubble_bath'),friend:WD.per==='evening'?'lulu':'pipo',friendMotion:WD.per==='evening'?'sleepy_yawn':'idle_alive'})+
    `<div class="wd-row${wdY()}" role="group" aria-label="${WD.per==='evening'?'Akşam':'Sabah'} rutini">${steps.map((s,i)=>wdBtn(`data-rstep="${s.id}"`,M.renderRoutineStepSvg(s.id,{uid:'rs'+s.id}),`${i+1}. ${s.verbTr}`,s.enName,done[s.id])).join('')}</div>
    <div class="wd-tray" aria-label="Madalyonlar"><b class="wd-cnt" aria-hidden="true">🏅</b>${M.ROUTINE_BADGES_4.map(x=>P.rtnBadge[x.id]?`<span class="wd-trs got" title="${esc(x.trName)}">${jbClean(M.renderRoutineBadgeSvg(x.id,{uid:'rb'+x.id}))}</span>`:'<span class="wd-trs" aria-hidden="true">?</span>').join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdPer">${WD.per==='morning'?qBtn('🌙','Akşam rutini'):qBtn('☀️','Sabah rutini')}</button></div>`+wdTalesRow(t=>t.fam==='party'&&/bath|bedroom/.test(t.stageType))}
function wdRoutineClick(e){const M=wdPk('routine'),t=e.target;
  {const sb=t.closest('[data-rstep]');if(sb){const s=M.ROUTINE_STEPS_8.find(x=>x.id===sb.dataset.rstep),done=rtnDay(),nb=!P.rtnBadge[s.badgeId];done[s.id]=1;if(nb)P.rtnBadge[s.badgeId]=dk();save();wdRender();
    wdCue(M.playRoutineCheerCue,s.freqHz);const bo=wdBo();wdAnim(bo,s.motion);jbBubble(bo,s.cheerTr);wdSay(`${s.enName}!`,`${s.verbTr} ${s.cheerTr}`);try{heard(s.enName,s.trName,'routine',[s.id])}catch(x){}
    if(nb){const bd=M.ROUTINE_BADGES_4.find(x=>x.id===s.badgeId);wdHearts(null,'★');setTimeout(()=>{try{toast(`Yeni madalyon: ${bd.trName} 🏅`)}catch(x){}},600)}
    const all=M.ROUTINE_STEPS_8.filter(x=>x.period==='both'||x.period===WD.per).every(x=>done[x.id]);if(all)setTimeout(()=>{if(WD&&WD.k==='routine'){wdChars('clap_dance');wdSay('All done! Great job!','Rutin tamam! Harikasın!')}},2200);return}}
  if(t.closest('#wdPer')){SFX.tap();WD.per=WD.per==='morning'?'evening':'morning';wdRender();wdSay(WD.per==='morning'?'Good morning!':'Good night routine!',WD.per==='morning'?'Günaydın! Sabah rutini.':'Akşam rutini.');return}}

// ---- Paket 23: Oyun Parkı (1–10 noktalı sayma balonları + şekil bul) ----
function wdPark(b){const M=wdPk('park');WD.pm=WD.pm||'count';
  if(WD.pm==='count'){const N=young()?5:10;WD.next=WD.next||1;const L=M.NUMBER_BALLOONS_10.slice(0,N),T=L[WD.next-1];
    const bl=L.map((x,i)=>x.n<WD.next?'':`<button class="wd-it wd-swim wd-bal" data-num="${x.n}" style="left:${(8+i*(84/(N-1))).toFixed(1)}%;top:${i%2?44:24}%;width:${N>5?9:12}%;animation-delay:${(i*.3).toFixed(1)}s" aria-label="Balon">${jbClean(M.renderNumberBalloonSvg(x.n,{uid:'nb'+x.n}))}</button>`).join('');
    b.innerHTML=jbStage({scene:wdSc('park','treehouse_park'),chars:[{id:'bobo',x:30,y:84,w:15},{id:'pipo',x:70,y:86,w:13}],extra:bl})+
      (T?`<div class="jb-text"><b lang="en">Find ${T.enName.toLowerCase()}!</b><span>${esc(T.trName)} noktalı balonu bul ve say!</span></div>`:`<div class="jb-text"><b lang="en">You counted to ${N}!</b><span>${N}'e kadar saydın!</span></div><div class="jb-acts"><button class="btn wd-act" id="wdAgain">${qBtn('🎈','Yeniden say')}</button></div>`)}
  else{const L=M.SHAPE_FRIENDS_6;if(!WD.shape||!WD.opts){WD.shape=shuf(L)[0].id;WD.opts=shuf([WD.shape].concat(shuf(L.filter(x=>x.id!==WD.shape)).slice(0,young()?2:5).map(x=>x.id)))}const T=L.find(x=>x.id===WD.shape);
    b.innerHTML=jbStage({scene:wdSc('park','wooden_puzzle'),chars:[{id:'bobo',x:14,y:80,w:15},{id:'lulu',x:86,y:80,w:13}]})+
      `<div class="jb-text"><b lang="en">Find the ${T.enName.toLowerCase()}!</b><span>${esc(T.trName)} hangisi? ${esc(T.clueTr)}</span></div>
      <div class="wd-row${wdY()}" role="group" aria-label="Şekiller">${WD.opts.map(id=>{const q=L.find(x=>x.id===id);return wdBtn(`data-shape="${id}"`,M.renderShapeFriendSvg(id,{uid:'sh'+id}),q.trName,q.enName)}).join('')}</div>`}
  b.innerHTML+=`<div class="jb-acts"><button class="btn wd-act" id="wdPm">${WD.pm==='count'?qBtn('🔺','Şekil bul'):qBtn('🎈','Balon say')}</button></div>`+wdTalesRow(t=>t.fam==='party'&&t.stageType==='park')}
function wdParkAsk(){const M=wdPk('park');if(WD.pm==='count'){const T=M.NUMBER_BALLOONS_10[WD.next-1];if(T&&WD.next<=(young()?5:10))wdSay(`Find ${T.enName.toLowerCase()}!`,`${T.trName} noktalı balonu bul!`)}else{const T=M.SHAPE_FRIENDS_6.find(x=>x.id===WD.shape);wdSay(`Find the ${T.enName.toLowerCase()}!`,`${T.trName} hangisi?`)}}
function wdParkClick(e){const M=wdPk('park'),t=e.target;
  {const nb=t.closest('[data-num]');if(nb){const n=+nb.dataset.num,x=M.NUMBER_BALLOONS_10[n-1];
    if(n===WD.next){wdCue(M.playCountNote,x.freqHz);SFX.pop();WD.next++;wdRender();wdAnim(wdBo(),'joy_bounce');try{say(x.enName)}catch(q){}try{heard(x.enName,x.trName,'park',['n'+n])}catch(q){}
      if(WD.next>(young()?5:10)){wdChars('clap_dance');wdHearts(null,'★');setTimeout(()=>wdSay(`You counted to ${young()?5:10}!`,`${young()?5:10}'e kadar saydın!`),700)}else setTimeout(()=>{if(WD&&WD.k==='park')wdParkAsk()},900)}
    else{wdAnim(nb,'curious_lean',900);const T=M.NUMBER_BALLOONS_10[WD.next-1];wdSay(`That is ${x.enName.toLowerCase()}. Find ${T.enName.toLowerCase()}!`,`Bu ${x.trName.toLocaleLowerCase('tr')}. ${T.trName} noktalı balonu bul!`);
      const g=$('wdBody').querySelector(`[data-num="${WD.next}"]`);if(g){g.classList.add('hint');setTimeout(()=>g.classList.remove('hint'),1800)}}return}}
  if(t.closest('#wdAgain')){SFX.tap();WD.next=1;wdRender();wdParkAsk();return}
  {const sb=t.closest('[data-shape]');if(sb){const L=M.SHAPE_FRIENDS_6,q=L.find(x=>x.id===sb.dataset.shape),T=L.find(x=>x.id===WD.shape);
    if(q.id===T.id){SFX.ok();wdAnim(sb,'joy_bounce');wdChars('joy_bounce');jbBubble(wdBo(),T.clueTr);wdSay(`Yes! The ${T.enName.toLowerCase()}!`,`Evet! ${T.trName}!`);try{heard(T.enName,T.trName,'park',[T.id])}catch(x){}
      WD.shape=null;WD.opts=null;setTimeout(()=>{if(WD&&WD.k==='park'&&WD.pm==='shape'){wdRender();wdParkAsk()}},2400)}
    else{wdAnim(sb,'curious_lean',900);wdSay(`That is a ${q.enName.toLowerCase()}. Find the ${T.enName.toLowerCase()}!`,`Bu ${q.trName.toLocaleLowerCase('tr')}. ${T.trName} hangisi?`)}return}}
  if(t.closest('#wdPm')){SFX.tap();WD.pm=WD.pm==='count'?'shape':'count';WD.next=1;WD.shape=null;WD.opts=null;wdRender();wdParkAsk();return}}

// ---- Paket 24: Doğum Günü Şenliği (mum üfleme + 8 parti öğesi) ----
const PARTY_MO={balloon_bunch:'joy_bounce',gift_box:'curious_lean',party_hat:'clap_dance',confetti_popper:'joy_bounce',pinata_star:'giggle_wiggle',lemonade_jug:'warm_hug',friendship_banner:'clap_dance'};
function wdParty(b){const M=wdPk('party');if(WD.lit==null)WD.lit=true;
  const cake=`<button class="wd-it wd-cake" data-pitem="birthday_cake" style="left:50%;top:62%;width:19%" aria-label="Mumlu pasta">${jbClean(M.renderPartyItemSvg('birthday_cake',{uid:'pk',candlesLit:WD.lit}))}</button>`;
  b.innerHTML=jbStage({scene:wdSc('party',isCalm()?'party_evening':'party_garden'),chars:[{id:'bobo',x:24,y:70,w:17},{id:'pipo',x:74,y:72,w:14},{id:'lulu',x:90,y:68,w:12}],extra:cake})+
    `<div class="wd-row${wdY()}" role="group" aria-label="Parti">${M.PARTY_ITEMS_8.map(x=>wdBtn(`data-pitem="${x.id}"`,M.renderPartyItemSvg(x.id,{uid:'pi'+x.id}),x.actionTr,x.enName)).join('')}</div>
    ${WD.lit?'':`<div class="jb-acts"><button class="btn wd-act" id="wdRelight">${qBtn('🕯️','Mumları yeniden yak')}</button></div>`}`+wdTalesRow(t=>t.fam==='party'&&/party/.test(t.stageType))}
function wdPartyClick(e){const M=wdPk('party'),t=e.target;
  {const ib=t.closest('[data-pitem]');if(ib){const x=M.PARTY_ITEMS_8.find(q=>q.id===ib.dataset.pitem);
    if(x.id==='birthday_cake'){if(!WD.lit){wdSay('Light the candles again?','Mumları yeniden yakalım mı?');return}WD.lit=false;wdRender();wdCue(M.playPartyFanfareCue);wdChars('joy_bounce');wdHearts($('wdBody').querySelector('.wd-cake'),'✦');
      jbBubble(wdBo(),x.cheerTr);wdSay('Happy birthday!',x.cheerTr);P.partyN=(P.partyN||0)+1;save();try{heard('birthday cake','doğum günü pastası','party',['birthday_cake'])}catch(q){}return}
    SFX.pop();wdChars(PARTY_MO[x.id]||'joy_bounce');if(x.id==='confetti_popper'||x.id==='balloon_bunch')wdHearts(null,x.id==='confetti_popper'?'✦':'🎈');jbBubble(wdBo(),x.cheerTr);wdSay(`${x.enName}!`,`${x.actionTr} ${x.cheerTr}`);try{heard(x.enName,x.trName,'party',[x.id])}catch(q){}return}}
  if(t.closest('#wdRelight')){SFX.tap();WD.lit=true;wdRender();wdSay('Make a wish!','Bir dilek tut ve üfle!');return}}

// ---- Paket 25: Doğa Kampı (8 araç, 6 orman hazinesi) ----
const CAMP_TR=[[9,84],[27,90],[43,82],[59,90],[75,84],[93,74]],CAMP_ST={tent:'tent_builder',binoculars:'bird_watcher',firefly_jar:'firefly_friend'};
function wdCamp(b){const M=wdPk('camp');WD.sc=WD.sc||(isCalm()?'starlight_fire':'pine_clearing');const R=id=>M.renderWoodlandFindSvg(id,{uid:'wf'+id});
  b.innerHTML=jbStage({scene:wdSc('camp',WD.sc),friend:'toto',extra:huntExtra('campFind',M.WOODLAND_FINDS_6,R,CAMP_TR)})+huntTray('campFind',M.WOODLAND_FINDS_6,R)+
    `<div class="wd-row${wdY()}" role="group" aria-label="Kamp araçları">${M.CAMP_GEAR_8.map(g=>wdBtn(`data-cgear="${g.id}"`,M.renderCampGearSvg(g.id,{uid:'cg'+g.id}),g.trName,g.enName)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='pine_clearing'?qBtn('🔥','Yıldızlı kamp ateşi'):qBtn('🌲','Güneşli çamlık')}</button></div>`+wdTalesRow(t=>t.fam==='nature'&&/camp/.test(t.stageType))}
function wdCampClick(e){const M=wdPk('camp'),t=e.target;
  {const gb=t.closest('[data-cgear]');if(gb){const g=M.CAMP_GEAR_8.find(x=>x.id===gb.dataset.cgear);wdCue(M.playCampNatureCue,g.freqHz);const bo=wdBo();wdAnim(bo,g.motion);jbBubble(bo,g.cheerTr);wdSay(`${g.enName}!`,`${g.actionTr} ${g.cheerTr}`);
    if(CAMP_ST[g.id])stampGet(CAMP_ST[g.id]);try{heard(g.enName,g.trName,'camp',[g.id])}catch(x){}return}}
  {const hb=t.closest('[data-hunt]');if(hb){huntTap(hb,'campFind',M.WOODLAND_FINDS_6,x=>wdSay(`${x.enName}!`,`${x.trName}! ${x.factTr}`),()=>{stampGet('forest_keeper');wdSay('You found all the forest treasures!','Bütün orman hazinelerini buldun!')});return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='pine_clearing'?'starlight_fire':'pine_clearing';wdRender();const S=M.CAMP_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

// ---- Paket 26: Gökkuşağı Laboratuvarı (6 hava durumu arkadaşı + ana renk karıştırıcı) ----
function wdWeather(b){const M=wdPk('weather');WD.wx=WD.wx||'sunny';WD.mix=WD.mix||[];const W=M.WEATHER_FRIENDS_6.find(x=>x.id===WD.wx),jar=id=>M.COLOR_JARS_6.find(x=>x.id===id);
  const star=`<button class="wd-it wd-star" data-wx="${W.id}" style="left:74%;top:30%;width:19%" aria-label="${esc(W.trName)}">${jbClean(M.renderWeatherFriendSvg(W.id,{uid:'wx'}))}</button>`+
    (WD.res?`<div class="wd-mixres" aria-hidden="true">${jbClean(M.renderColorJarSvg(WD.res,{uid:'mr'}))}</div>`:'');
  b.innerHTML=jbStage({scene:wdSc('weather',WD.wx==='snowy'?'snowy_meadow':'rainbow_hill'),friend:'lulu',extra:star})+
    `<div class="wd-row${wdY()}" role="group" aria-label="Hava durumu">${M.WEATHER_FRIENDS_6.map(x=>wdBtn(`data-wx="${x.id}"`,M.renderWeatherFriendSvg(x.id,{uid:'wf'+x.id}),x.trName,x.enName,x.id===W.id)).join('')}</div>
    <h3 class="tsh">🎨 Renk karıştırıcı<small lang="en">Mix two colors</small></h3>
    <div class="wd-bowl wd-mix" aria-live="polite"><span class="wd-bowl-l" aria-hidden="true">🧪</span>${WD.mix.map(id=>wdSvg(M.renderColorJarSvg(id,{uid:'mx'+id}),'wd-bw')).join('<b aria-hidden="true">+</b>')}${WD.res&&!WD.mix.length?`<span class="small">${esc(WD.resTr||'')}</span>`:WD.mix.length?'':'<span class="small">İki renk seç</span>'}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Ana renkler">${M.COLOR_JARS_6.filter(x=>x.primary).map(x=>wdBtn(`data-jar="${x.id}"`,M.renderColorJarSvg(x.id,{uid:'cj'+x.id}),x.trName,x.enName,WD.mix.includes(x.id))).join('')}
      ${M.WEATHER_GEAR_2.map(g=>wdBtn(`data-wgear="${g.id}"`,M.renderWeatherGearSvg(g.id,{uid:'wg'+g.id}),g.trName,g.enName)).join('')}</div>`+wdTalesRow(t=>t.fam==='nature'&&/rainbow|snow/.test(t.stageType))}
function wdWeatherClick(e){const M=wdPk('weather'),t=e.target,jar=id=>M.COLOR_JARS_6.find(x=>x.id===id);
  {const wb=t.closest('[data-wx]');if(wb){const W=M.WEATHER_FRIENDS_6.find(x=>x.id===wb.dataset.wx);WD.wx=W.id;wdRender();wdCue(M.playWeatherChimeCue,W.freqHz);const st=$('wdBody').querySelector('.wd-star');wdAnim(st,'joy_bounce',1100);jbBubble(st,W.soundTr);
    wdSay(`${W.enName}!`,W.tipTr);if(W.id==='rainbow')stampGet('rainbow_painter');if(W.id==='snowy')stampGet('snow_sculptor');try{heard(W.enName,W.trName,'weather',[W.id])}catch(x){}return}}
  {const jb=t.closest('[data-jar]');if(jb){const c=jar(jb.dataset.jar);wdCue(M.playWeatherChimeCue,c.freqHz);if(WD.mix.length>=2)WD.mix=[];WD.mix.push(c.id);WD.res=null;
    if(WD.mix.length===2){const [a,b2]=WD.mix,r=M.mixPrimaryColors(a,b2),R=jar(r.resultId);WD.res=r.resultId;WD.resTr=r.cheerTr;WD.mix=[];wdRender();
      if(a!==b2){SFX.ok();wdChars('joy_bounce');wdSay(`${jar(a).enName} and ${jar(b2).enName} make ${R.enName.toLowerCase()}!`,r.cheerTr);P.mixes=P.mixes||[];if(!R.primary&&!P.mixes.includes(R.id)){P.mixes.push(R.id);save()}if((P.mixes||[]).length>=3)stampGet('color_wizard');try{heard(R.enName,R.trName,'weather',[R.id])}catch(x){}}
      else wdSay('Same color! Try another one.',r.cheerTr)}
    else{wdRender();try{say(c.enName)}catch(x){}}return}}
  {const gb=t.closest('[data-wgear]');if(gb){const g=M.WEATHER_GEAR_2.find(x=>x.id===gb.dataset.wgear);SFX.pop();const bo=wdBo();wdAnim(bo,'warm_hug');jbBubble(bo,g.tipTr);wdSay(`${g.enName}!`,g.tipTr);try{heard(g.enName,g.trName,'weather',[g.id])}catch(x){}return}}}

// ---- Paket 27: Doğa Pasaportu (8 pul) + Uçurtma Tepesi ----
const KITE_SVG='<svg viewBox="0 0 120 200" aria-hidden="true"><path d="M60 6 L104 60 L60 118 L16 60 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/><path d="M60 6 L60 118 M16 60 L104 60" stroke="#F2CC8F" stroke-width="5"/><path d="M60 118 C48 138 72 150 58 168 C46 182 66 190 60 198" fill="none" stroke="#3D322C" stroke-width="3"/><path d="M50 150 l10 6 -10 6z M64 176 l10 6 -10 6z" fill="#81B29A"/></svg>';
function wdPassport(b){const M=wdPk('passport');WD.sc=WD.sc||'kite_hill';P.passport=P.passport||{};const n=M.EXPLORER_STAMPS_8.filter(x=>P.passport[x.id]).length;
  b.innerHTML=jbStage({scene:wdSc('passport',WD.sc),friend:'pipo',extra:WD.sc==='kite_hill'?`<div class="wd-kite${WD.kite?' go':''}" aria-hidden="true">${KITE_SVG}</div>`:''})+
    `<div class="jb-acts">${WD.sc==='kite_hill'?`<button class="btn wd-act" id="wdKite">${qBtn('🪁','Uçurtma uçur')}</button>`:''}<button class="btn wd-act" id="wdScene">${WD.sc==='kite_hill'?qBtn('📔','Pasaport masası'):qBtn('🪁','Uçurtma tepesi')}</button></div>
    <h3 class="tsh">📔 Doğa Pasaportum<small>${n} / 8</small></h3>
    <div class="wd-row wd-stamps${wdY()}" role="group" aria-label="Pullar">${M.EXPLORER_STAMPS_8.map(x=>`<button class="wd-b wd-stamp${P.passport[x.id]?' on':' off'}" data-stamp="${x.id}" aria-label="${esc(x.trName)}${P.passport[x.id]?'':': henüz yok'}">${wdSvg(M.renderExplorerStampSvg(x.id,{uid:'ps'+x.id}))}<b>${esc(x.trName)}</b><small>${P.passport[x.id]?esc(x.enName):esc(STAMP_HINT[x.id]||'')}</small></button>`).join('')}</div>`+wdTalesRow(t=>t.fam==='nature'&&/kite|passport/.test(t.stageType))}
function wdPassportClick(e){const M=wdPk('passport'),t=e.target;
  {const sb=t.closest('[data-stamp]');if(sb){const x=M.EXPLORER_STAMPS_8.find(q=>q.id===sb.dataset.stamp);if(P.passport[x.id]){wdCue(M.playStampUnlockCue);wdAnim(sb,'joy_bounce',900);wdSay(`${x.enName}!`,x.cheerTr)}else{wdAnim(sb,'curious_lean',900);wdSay('Not yet. Keep exploring!',STAMP_HINT[x.id]||'')}return}}
  if(t.closest('#wdKite')){SFX.ok();WD.kite=true;wdRender();wdChars('joy_bounce');stampGet('kite_flyer');wdSay('Up, up, up! Fly, kite, fly!','Uçurtma göklerde süzülüyor!');setTimeout(()=>{if(WD&&WD.k==='passport'){WD.kite=false}},4000);return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='kite_hill'?'passport_desk':'kite_hill';wdRender();const S=M.FESTIVAL_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

// ---- Paket 28: Dost Dinozorlar Vadisi (6 dinozor + sevdiği ikram, fosil kazısı 6 bulgu) ----
const DINO_TR=[[10,82],[26,90],[42,80],[58,90],[74,84],[90,76]];
function wdDino(b){const M=wdPk('dino');WD.sc=WD.sc||'sunny_valley';WD.dn=WD.dn||'bronto';const d=M.FRIENDLY_DINOS_6.find(x=>x.id===WD.dn),R=id=>M.renderDinoFindSvg(id,{uid:'df'+id});
  const star=`<button class="wd-it wd-star" data-dino="${d.id}" style="left:68%;top:${WD.sc==='fossil_camp'?44:56}%;width:22%" aria-label="${esc(d.trName)}">${jbClean(M.renderFriendlyDinoSvg(d.id,{uid:'dn'}))}</button>`;
  b.innerHTML=jbStage({scene:wdSc('dino',WD.sc),extra:star+(WD.sc==='fossil_camp'?huntExtra('dinoFind',M.DINO_FINDS_6,R,DINO_TR):'')})+(WD.sc==='fossil_camp'?huntTray('dinoFind',M.DINO_FINDS_6,R):'')+
    `<div class="wd-row${wdY()}" role="group" aria-label="Dinozorlar">${M.FRIENDLY_DINOS_6.map(x=>wdBtn(`data-dino="${x.id}"`,M.renderFriendlyDinoSvg(x.id,{uid:'dp'+x.id}),x.trName,x.enName,x.id===d.id)).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="İkramlar">${M.DINO_TREATS_2.map(x=>wdBtn(`data-dtreat="${x.id}"`,M.renderDinoTreatSvg(x.id,{uid:'dt'+x.id}),x.trName,x.enName,WD.hint&&x.id===d.favTreat)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='sunny_valley'?qBtn('🦴','Fosil kazısına git'):qBtn('🌋','Güneşli vadiye dön')}</button></div>`+wdTalesRow(t=>t.fam==='grand'&&/dino/.test(t.stageType))}
function wdDinoClick(e){const M=wdPk('dino'),t=e.target;
  {const db=t.closest('[data-dino]');if(db){const d=M.FRIENDLY_DINOS_6.find(x=>x.id===db.dataset.dino);if(WD.dn!==d.id){WD.dn=d.id;WD.hint=false;wdRender()}wdCue(M.playDinoCheerCue,d.freqHz);const st=$('wdBody').querySelector('.wd-star');wdAnim(st,'joy_bounce',1000);jbBubble(st,d.soundTr);
    wdSay(`${d.enName}!`,d.factTr);try{heard(d.enName,d.trName,'dino',[d.id])}catch(x){}return}}
  {const tb=t.closest('[data-dtreat]');if(tb){const d=M.FRIENDLY_DINOS_6.find(x=>x.id===WD.dn),tr=M.DINO_TREATS_2.find(x=>x.id===tb.dataset.dtreat);
    if(tr.id===d.favTreat){WD.hint=false;wdRender();wdCue(M.playDinoCheerCue,d.freqHz);const st=$('wdBody').querySelector('.wd-star');wdAnim(st,'joy_bounce',1600);wdHearts(st,'♥');wdAnim(wdBo(),'clap_dance');jbBubble(st,tr.verbTr);
      wdSay('Yummy! Thank you!',`${d.trName} çok mutlu!`);P.dinoLove=P.dinoLove||{};P.dinoLove[d.id]=(P.dinoLove[d.id]||0)+1;save();try{heard(tr.enName,tr.trName,'dino',[tr.id])}catch(x){}}
    else{SFX.pop();wdAnim($('wdBody').querySelector('.wd-star'),'curious_lean',1200);WD.hint=true;wdSay('Hmm, something else?','Hımm, başka bir şey mi istiyor?');$('wdBody').querySelectorAll('[data-dtreat]').forEach(x=>x.classList.toggle('on',x.dataset.dtreat===d.favTreat))}return}}
  {const hb=t.closest('[data-hunt]');if(hb){huntTap(hb,'dinoFind',M.DINO_FINDS_6,x=>wdSay(`${x.enName}!`,x.funTr),()=>wdSay('You found all the fossils!','Bütün fosilleri buldun!'));return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='sunny_valley'?'fossil_camp':'sunny_valley';wdRender();const S=M.DINO_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

// ---- Paket 29: Masal Treni (vagonları birleştir) + 6 gezi aracı + istasyon ----
function wdTrain(b){const M=wdPk('train');WD.sc=WD.sc||'bridge_meadow';WD.cars=WD.cars||['engine'];
  const train=`<div class="wd-train${WD.go?' go':''}" aria-hidden="true">${WD.cars.map((id,i)=>`<span class="wd-car">${jbClean(M.renderTrainCarSvg(id,{uid:'tc'+i}))}</span>`).join('')}</div>`+
    (WD.veh?`<div class="wd-veh go" aria-hidden="true">${jbClean(M.renderTravelVehicleSvg(WD.veh,{uid:'tv'}))}</div>`:'');
  b.innerHTML=jbStage({scene:wdSc('train',WD.sc),chars:[{id:'bobo',x:12,y:52,w:13},{id:'toto',x:88,y:54,w:11}],extra:train})+
    `<div class="jb-acts"><button class="btn wd-act" id="wdGo">${qBtn('🚂','Tren yola çıksın')}</button><button class="btn wd-act" id="wdNewTrain">${qBtn('🔄','Yeni tren')}</button><button class="btn wd-act" id="wdScene">${WD.sc==='bridge_meadow'?qBtn('⚓','Liman istasyonu'):qBtn('🌉','Taş köprü')}</button></div>
    <div class="wd-row${wdY()}" role="group" aria-label="Vagonlar">${M.TRAIN_CARS_6.map(x=>wdBtn(`data-car="${x.id}"`,M.renderTrainCarSvg(x.id,{uid:'tb'+x.id}),x.trName,x.enName,WD.cars.includes(x.id))).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Gezi araçları">${M.TRAVEL_VEHICLES_6.map(x=>wdBtn(`data-veh="${x.id}"`,M.renderTravelVehicleSvg(x.id,{uid:'vb'+x.id}),x.trName,x.enName,WD.veh===x.id)).join('')}${M.STATION_PROPS_2.map(x=>wdBtn(`data-sprop="${x.id}"`,M.renderStationPropSvg(x.id,{uid:'sp'+x.id}),x.actionTr,x.enName)).join('')}</div>`+
    wdTalesRow(t=>t.fam==='grand'&&/train|harbor/.test(t.stageType))}
function wdTrainClick(e){const M=wdPk('train'),t=e.target;
  {const cb=t.closest('[data-car]');if(cb){const c=M.TRAIN_CARS_6.find(x=>x.id===cb.dataset.car);SFX.pop();if(c.id!=='engine'){const k=WD.cars.indexOf(c.id);if(k>=0)WD.cars.splice(k,1);else if(WD.cars.length<6)WD.cars.push(c.id)}WD.go=false;wdRender();
    try{say(c.enName)}catch(x){}jbBubble(wdBo(),c.cheerTr);try{heard(c.enName,c.trName,'train',[c.id])}catch(x){}return}}
  if(t.closest('#wdGo')){wdCue(M.playTrainWhistleCue,'whistle');WD.go=true;wdRender();wdChars('joy_bounce');wdSay('Choo choo! All aboard!',M.TRAIN_CARS_6[0].cheerTr);setTimeout(()=>{if(WD&&WD.k==='train'&&WD.go){WD.go=false;wdRender()}},3600);return}
  if(t.closest('#wdNewTrain')){SFX.tap();WD.cars=['engine'];WD.go=false;wdRender();wdSay('A new train!','Yeni bir tren kuralım!');return}
  {const vb=t.closest('[data-veh]');if(vb){const v=M.TRAVEL_VEHICLES_6.find(x=>x.id===vb.dataset.veh);WD.veh=v.id;wdRender();SFX.ok();const el=$('wdBody').querySelector('.wd-veh');jbBubble(el,v.soundTr);wdSay(`${v.enName}!`,`${v.soundTr} ${v.tipTr}`);try{heard(v.enName,v.trName,'train',[v.id])}catch(x){}return}}
  {const pb=t.closest('[data-sprop]');if(pb){const x=M.STATION_PROPS_2.find(q=>q.id===pb.dataset.sprop);wdCue(M.playTrainWhistleCue,'bell');wdAnim(wdBo(),'clap_dance');if(x.id==='golden_ticket')wdSay('Ticket, please! All aboard!','Biletin onaylandı, haydi binelim!');else wdSay('Ding ding!','İstasyon zili çaldı!');return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='bridge_meadow'?'harbor_station':'bridge_meadow';wdRender();const S=M.TRAVEL_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

// ---- Paket 30: Küçük Bilim Bahçesi (tohum → filiz → tomurcuk → ayçiçeği) + 4 bilim aracı ----
function wdScience(b){const M=wdPk('science');WD.sc=WD.sc||'glass_greenhouse';const st=Math.max(1,Math.min(4,P.plant||1)),S=M.PLANT_STAGES_4[st-1];
  const pot=`<button class="wd-it wd-star wd-plant" data-plant style="left:64%;top:56%;width:22%" aria-label="${esc(S.trName)}">${jbClean(M.renderPlantStageSvg(S.id,{uid:'ps'}))}</button>`;
  b.innerHTML=jbStage({scene:wdSc('science',WD.sc),cls:WD.prism?'wd-prism':'',friend:'lulu',extra:pot})+
    `<div class="wd-tray" aria-label="Büyüme: ${st} / 4"><b class="wd-cnt">🌱 ${st} / 4</b>${M.PLANT_STAGES_4.map(x=>`<span class="wd-trs${x.step<=st?' got':''}">${jbClean(M.renderPlantStageSvg(x.id,{uid:'pt'+x.id}))}</span>`).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Bilim araçları">${M.SCIENCE_TOOLS_4.map(x=>wdBtn(`data-sci="${x.id}"`,M.renderScienceToolSvg(x.id,{uid:'st'+x.id}),x.actionTr,x.enName)).join('')}</div>
    <div class="jb-acts">${st===4?`<button class="btn wd-act" id="wdReplant">${qBtn('🌱','Yeni tohum ek')}</button>`:''}<button class="btn wd-act" id="wdScene">${WD.sc==='glass_greenhouse'?qBtn('🔬','Keşif masası'):qBtn('🌻','Cam sera')}</button></div>`+wdTalesRow(t=>t.fam==='grand'&&/greenhouse|science/.test(t.stageType))}
function wdScienceClick(e){const M=wdPk('science'),t=e.target;
  {const sb=t.closest('[data-sci]');if(sb){const x=M.SCIENCE_TOOLS_4.find(q=>q.id===sb.dataset.sci),st=Math.max(1,Math.min(4,P.plant||1));
    if(x.id==='watering_can'){if(st<4){P.plant=st+1;save();wdRender();wdCue(M.playScienceSparkCue);const S=M.PLANT_STAGES_4[st],pl=$('wdBody').querySelector('.wd-plant');wdAnim(pl,'joy_bounce',1200);jbBubble(pl,S.cheerTr);wdSay(`${S.enName}!`,S.cheerTr);try{heard(S.enName,S.trName,'science',[S.id])}catch(q){}
        if(st+1===4){wdChars('clap_dance');wdHearts(pl,'✿')}}else{wdAnim(wdBo(),'joy_bounce');wdSay('Our sunflower is all grown!','Ayçiçeğimiz kocaman oldu!')}return}
    WD.prism=x.id==='prism';wdRender();wdCue(M.playScienceSparkCue,x.id==='magnet'?392:x.id==='prism'?659.25:440);const bo=wdBo();wdAnim(bo,x.id==='balance_scale'?'curious_lean':'tool_action');jbBubble(bo,x.cheerTr);wdSay(`${x.enName}!`,`${x.actionTr} ${x.cheerTr}`);try{heard(x.enName,x.trName,'science',[x.id])}catch(q){}
    if(WD.prism)setTimeout(()=>{if(WD&&WD.k==='science'){WD.prism=false;const s2=$('wdBody').querySelector('.jb-stage');if(s2)s2.classList.remove('wd-prism')}},2500);return}}
  {const pb=t.closest('[data-plant]');if(pb){const S=M.PLANT_STAGES_4[Math.max(1,Math.min(4,P.plant||1))-1];wdAnim(pb,'joy_bounce',900);wdSay(`${S.enName}!`,S.cheerTr);return}}
  if(t.closest('#wdReplant')){SFX.tap();P.plant=1;save();wdRender();wdSay('A tiny new seed!','Minicik yeni bir tohum ektik!');return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='glass_greenhouse'?'discovery_bench':'glass_greenhouse';wdRender();const S=M.SCIENCE_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}
Object.assign(WD_FN,{routine:[wdRoutine,wdRoutineClick],park:[wdPark,wdParkClick],party:[wdParty,wdPartyClick],camp:[wdCamp,wdCampClick],weather:[wdWeather,wdWeatherClick],passport:[wdPassport,wdPassportClick],dino:[wdDino,wdDinoClick],train:[wdTrain,wdTrainClick],science:[wdScience,wdScienceClick]});

// =============== Paket 31–36: Kış Harikalar Diyarı, Kelebek Çayırı, Oyuncakçı & Masal Şatosu, Güneşli Plaj, Pastel Lunapark, Ağaç Ev Kütüphanesi & Dünya Meydanı ===============
// Bu paketlerin çizim işlevleri uid'i dize olarak alır (renderX(id, 'uid')).
Object.assign(WD_DEF,{winter:['BDS_WINTER_PACK31','Kış Harikalar Diyarı','Winter wonderland','star'],meadow:['BDS_MEADOW_PACK32','Kelebek Çayırı','Butterfly meadow','apple'],toyshop:['BDS_WONDERLAND_PACK33','Oyuncakçı ve Masal Şatosu','Toy shop and castle','bear'],
  beach:['BDS_BEACH_PACK34','Güneşli Plaj','Sunny beach','fish'],carnival:['BDS_CARNIVAL_PACK35','Pastel Lunapark','Pastel fair','balloon'],library:['BDS_FESTIVAL_WORLD_PACK36','Ağaç Ev Kütüphanesi','Treehouse library','sun']});
Object.assign(WD_GDESC,{winter:'Kardan adamı giydir, kış dostlarıyla oyna',meadow:'Böcekleri gözlemle, sonra özgür bırak',toyshop:'Oyuncaklar ve köpük üfleyen dost ejderha',beach:'Kumdan kale kur, plajda oyna',carnival:'Altın biletle 6 oyun ve ödül',library:'Kitaplar ve dünya dostluk meydanı'});
Object.assign(WD_ICO,{winter:()=>wdPk('winter').renderWinterFriendSvg('baby_penguin','gi16'),meadow:()=>wdPk('meadow').renderMeadowBugSvg('monarch_butterfly','gi17'),toyshop:()=>wdPk('toyshop').renderCastleItemSvg('friendly_dragon','gi18'),
  beach:()=>wdPk('beach').renderSandcastlePartSvg('main_tower','gi19'),carnival:()=>wdPk('carnival').renderCarnivalRideSvg('ferris_wheel','gi20'),library:()=>wdPk('library').renderLibraryItemSvg('popup_storybook','gi21')});
const WD_SC2={winter:'renderWinterSceneSvg',meadow:'renderMeadowSceneSvg',toyshop:'renderWonderlandSceneSvg',beach:'renderBeachSceneSvg',carnival:'renderCarnivalSceneSvg',library:'renderWorldSceneSvg'};
const wdSc2=(k,id)=>wdPk(k)[WD_SC2[k]](id,'s'+k);
const wdTr=x=>x.tr,wdEn=x=>x.en;
// sahnede büyük gösterilen öğe (dokununca tekrar konuşur)
const wdBig=(attr,sv,lab,st,cls)=>`<button class="wd-it wd-star${cls?' '+cls:''}" ${attr} style="${st}" aria-label="${esc(lab)}">${jbClean(sv)}</button>`;

// ---- Paket 31: Kış Harikalar Diyarı (Kardan Adam Atölyesi: 6 parça aç/kapat) ----
// kardan adam gövdesi koddadır; parçalar baş / boyun / gövde / kollar yuvalarına oturur (başta tek parça)
const SNOW_BASE='<svg viewBox="0 0 400 400" aria-hidden="true"><ellipse cx="200" cy="384" rx="120" ry="12" fill="#3D322C" opacity=".12"/><g fill="#FFFDF7" stroke="#3D322C" stroke-width="6"><circle cx="200" cy="300" r="88"/><circle cx="200" cy="186" r="66"/><circle cx="200" cy="96" r="50"/></g><circle cx="182" cy="88" r="6" fill="#3D322C"/><circle cx="218" cy="88" r="6" fill="#3D322C"/><path d="M182 112 q18 14 36 0" fill="none" stroke="#3D322C" stroke-width="5" stroke-linecap="round"/></svg>';
const SNOW_AT={cozy_beanie:[50,3,38],star_tophat:[50,-4,40],carrot_scarf:[50,24,44],heart_sweater:[50,34,46],star_buttons:[50,62,28],twig_mittens:[50,30,92]};
function wdWinter(b){const M=wdPk('winter');WD.sc=WD.sc||(isCalm()?'aurora_ice_rink':'snowy_cabin_meadow');WD.on=WD.on||{};
  const parts=M.SNOWMAN_PARTS_6.filter(p=>WD.on[p.id]).map(p=>{const a=SNOW_AT[p.id]||[50,50,30];return `<span class="wd-sp" style="left:${a[0]}%;top:${a[1]}%;width:${a[2]}%">${jbClean(M.renderSnowmanPartSvg(p.id,'sm'+p.id))}</span>`}).join('');
  const snowman=`<button class="wd-it wd-build wd-snowman" data-snowman style="left:74%;top:50%;width:30%" aria-label="Kardan adam">${SNOW_BASE}${parts}</button>`+(WD.fr?wdBig(`data-wfr="${WD.fr}"`,M.renderWinterFriendSvg(WD.fr,'wfb'),M.WINTER_FRIENDS_6.find(x=>x.id===WD.fr).tr,'left:10%;top:64%;width:14%'):'');
  b.innerHTML=jbStage({scene:wdSc2('winter',WD.sc),chars:[{id:'bobo',x:30,y:72,w:17},{id:'toto',x:48,y:76,w:13}],extra:snowman})+
    `<h3 class="tsh">⛄ Kardan adamı giydir<small lang="en">Dress the snowman</small></h3>
    <div class="wd-row${wdY()}" role="group" aria-label="Kardan adam parçaları">${M.SNOWMAN_PARTS_6.map(p=>wdBtn(`data-spart="${p.id}"`,M.renderSnowmanPartSvg(p.id,'sb'+p.id),p.tr,p.en,WD.on[p.id])).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Kış dostları">${M.WINTER_FRIENDS_6.map(x=>wdBtn(`data-wfr="${x.id}"`,M.renderWinterFriendSvg(x.id,'wf'+x.id),x.tr,x.en,WD.fr===x.id)).join('')}${M.WINTER_TREATS_2.map(x=>wdBtn(`data-wtr="${x.id}"`,M.renderWinterTreatSvg(x.id,'wt'+x.id),x.tr,x.en)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='snowy_cabin_meadow'?qBtn('⛸️','Kuzey ışıkları pisti'):qBtn('🏡','Kar çayırı')}</button></div>`+wdTalesRow(t=>t.wd==='winter')}
function wdWinterClick(e){const M=wdPk('winter'),t=e.target;
  {const pb=t.closest('[data-spart]');if(pb){const p=M.SNOWMAN_PARTS_6.find(x=>x.id===pb.dataset.spart),on=!WD.on[p.id];if(on&&p.slot==='head')M.SNOWMAN_PARTS_6.forEach(x=>{if(x.slot==='head')delete WD.on[x.id]});
    if(on)WD.on[p.id]=1;else delete WD.on[p.id];wdRender();wdCue(M.playWinterBellCue,p.noteFreq);const sm=$('wdBody').querySelector('.wd-snowman');wdAnim(sm,on?'joy_bounce':'curious_lean',900);
    if(on){jbBubble(sm,p.cheerTr);wdSay(`${p.en}!`,p.cheerTr);try{heard(p.en,p.tr,'winter',[p.id])}catch(x){}if(M.SNOWMAN_PARTS_6.every(x=>x.slot==='head'||WD.on[x.id])){wdChars('clap_dance');wdHearts(sm,'❄')}}return}}
  {const fb=t.closest('[data-wfr]');if(fb){const x=M.WINTER_FRIENDS_6.find(q=>q.id===fb.dataset.wfr);WD.fr=x.id;wdRender();wdCue(M.playWinterBellCue,x.noteFreq);const st=$('wdBody').querySelector(`.wd-star[data-wfr]`);wdAnim(st,'joy_bounce',1000);jbBubble(st,x.soundTr);wdSay(`${x.en}!`,x.soundTr);try{heard(x.en,x.tr,'winter',[x.id])}catch(q){}return}}
  {const tb=t.closest('[data-wtr]');if(tb){const x=M.WINTER_TREATS_2.find(q=>q.id===tb.dataset.wtr);wdCue(M.playWinterBellCue,880);wdChars('warm_hug');wdHearts(null,'❄');jbBubble(wdBo(),x.cheerTr);wdSay(`${x.en}!`,x.cheerTr);return}}
  if(t.closest('[data-snowman]')){const sm=t.closest('[data-snowman]');wdAnim(sm,'giggle_wiggle',900);wdSay('Hello, snowman!','Merhaba kardan adam!');return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='snowy_cabin_meadow'?'aurora_ice_rink':'snowy_cabin_meadow';wdRender();const S=M.WINTER_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}

// ---- Paket 32: Kelebek Çayırı (6 böcek, Gözlemle & Bırak kavanozu, 6 bahçe keşfi) ----
const MB_AT=[[16,34],[34,22],[54,30],[74,24],[26,62],[82,58]];
function wdMeadow(b){const M=wdPk('meadow');WD.sc=WD.sc||(isCalm()?'firefly_clover_twilight':'butterfly_flower_meadow');const night=WD.sc==='firefly_clover_twilight';
  const bugs=M.MEADOW_BUGS_6.map((x,i)=>x.id===WD.jar?'':`<button class="wd-it wd-swim${night&&x.id==='glow_firefly'?' wd-glow':''}${WD.free===x.id?' wd-free':''}" data-bug="${x.id}" style="left:${MB_AT[i][0]}%;top:${MB_AT[i][1]}%;width:11%;animation-delay:${(i*.4).toFixed(1)}s" aria-label="${esc(x.tr)}">${jbClean(M.renderMeadowBugSvg(x.id,'mb'+x.id))}</button>`).join('');
  const jb=WD.jar&&M.MEADOW_BUGS_6.find(x=>x.id===WD.jar);
  b.innerHTML=jbStage({scene:wdSc2('meadow',WD.sc),friend:'lulu',extra:bugs+(WD.find?wdBig(`data-gfind="${WD.find}"`,M.renderGardenFindSvg(WD.find,'gfb'),M.GARDEN_FINDS_6.find(x=>x.id===WD.find).tr,'left:52%;top:72%;width:13%'):'')})+
    (jb?`<div class="wd-jar"><span class="wd-jar-i" aria-hidden="true">${jbClean(M.renderGardenToolSvg('observation_jar','oj'))}<span class="wd-jar-bug">${jbClean(M.renderMeadowBugSvg(jb.id,'ojb'))}</span></span>
      <div class="jb-text"><b lang="en">${esc(jb.en)}</b><span>${esc(jb.factTr)}</span></div><button class="btn wd-act" id="wdFree">${qBtn('🦋','Özgür bırak')}</button></div>`:
      `<div class="jb-text"><b lang="en">Look closely!</b><span>Bir böceğe dokun: kavanozda yakından bak, sonra çayıra geri bırak.</span></div>`)+
    `<div class="wd-row wd-tools${wdY()}" role="group" aria-label="Bahçe keşifleri">${M.GARDEN_FINDS_6.map(x=>wdBtn(`data-gfind="${x.id}"`,M.renderGardenFindSvg(x.id,'gf'+x.id),x.tr,x.en,WD.find===x.id)).join('')}${wdBtn('data-basket="1"',M.renderGardenToolSvg('flower_basket','fb'),M.GARDEN_TOOLS_2[1].tr,M.GARDEN_TOOLS_2[1].en)}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${night?qBtn('🌼','Güneşli çayır'):qBtn('✨','Ateşböceği akşamı')}</button></div>`+wdTalesRow(t=>t.wd==='meadow')}
function wdMeadowClick(e){const M=wdPk('meadow'),t=e.target;
  {const bb=t.closest('[data-bug]');if(bb){const x=M.MEADOW_BUGS_6.find(q=>q.id===bb.dataset.bug);wdCue(M.playMeadowFlutterCue,x.noteFreq);if(x.id==='glow_firefly'&&WD.sc==='firefly_clover_twilight'){wdAnim(bb,'warm_hug',1200);wdHearts(bb,'✦')}
    WD.jar=x.id;WD.free=null;wdRender();wdAnim(wdBo(),'curious_lean');wdSay(`${x.en}!`,x.factTr);try{heard(x.en,x.tr,'meadow',[x.id])}catch(q){}P.bugsSeen=P.bugsSeen||[];if(!P.bugsSeen.includes(x.id)){P.bugsSeen.push(x.id);save()}return}}
  if(t.closest('#wdFree')){const x=M.MEADOW_BUGS_6.find(q=>q.id===WD.jar);WD.free=WD.jar;WD.jar=null;SFX.ok();wdRender();wdChars('joy_bounce');wdSay('Bye-bye! Fly free!',M.GARDEN_TOOLS_2[0].cheerTr);P.bugsFreed=(P.bugsFreed||0)+1;save();return}
  {const fb=t.closest('[data-gfind]');if(fb){const x=M.GARDEN_FINDS_6.find(q=>q.id===fb.dataset.gfind);WD.find=x.id;wdRender();wdCue(M.playMeadowFlutterCue,784);const st=$('wdBody').querySelector('.wd-star[data-gfind]');wdAnim(st,'joy_bounce',900);jbBubble(st,x.cheerTr);wdSay(`${x.en}!`,x.cheerTr);try{heard(x.en,x.tr,'meadow',[x.id])}catch(q){}return}}
  if(t.closest('[data-basket]')){wdAnim(wdBo(),'clap_dance');wdHearts(null,'✿');wdSay('A basket of flowers!',M.GARDEN_TOOLS_2[1].cheerTr);return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='butterfly_flower_meadow'?'firefly_clover_twilight':'butterfly_flower_meadow';WD.jar=null;wdRender();const S=M.MEADOW_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}

// ---- Paket 33: Oyuncakçı Dükkânı & Masal Şatosu (köpük üfleyen dost ejderha) ----
const TOY_FX={spinning_top:'wd-spin',rocking_horse:'wd-rock',music_box:'wd-rock',wish_lantern:'wd-up'};
function wdToyshop(b){const M=wdPk('toyshop');WD.sc=WD.sc||'wooden_toyshop_window';const all=M.CLASSIC_TOYS_4.concat(M.CASTLE_ITEMS_4),it=WD.it&&all.find(x=>x.id===WD.it);
  const big=it?wdBig(`data-toy="${it.id}"`,M.CLASSIC_TOYS_4.includes(it)?M.renderClassicToySvg(it.id,'tyb'):M.renderCastleItemSvg(it.id,'cib'),it.tr,'left:72%;top:54%;width:24%',TOY_FX[it.id]||''):'';
  b.innerHTML=jbStage({scene:wdSc2('toyshop',WD.sc),chars:[{id:'bobo',x:24,y:72,w:17},{id:'pipo',x:43,y:76,w:13}],extra:big})+
    `<div class="wd-row${wdY()}" role="group" aria-label="Oyuncaklar">${M.CLASSIC_TOYS_4.map(x=>wdBtn(`data-toy="${x.id}"`,M.renderClassicToySvg(x.id,'ty'+x.id),x.tr,x.en,WD.it===x.id)).join('')}${M.CASTLE_ITEMS_4.map(x=>wdBtn(`data-toy="${x.id}"`,M.renderCastleItemSvg(x.id,'ci'+x.id),x.tr,x.en,WD.it===x.id)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='wooden_toyshop_window'?qBtn('🏰','Bulut şatoya git'):qBtn('🧸','Oyuncakçıya dön')}</button></div>`+wdTalesRow(t=>t.wd==='toyshop')}
function wdBubbles(n){const st=$('wdBody').querySelector('.jb-stage');if(!st||moStill())return;for(let i=0;i<(n||8);i++){const d=document.createElement('span');d.className='wd-bubble';d.style.left=(50+Math.random()*30)+'%';d.style.top=(40+Math.random()*25)+'%';d.style.animationDelay=(i*.12)+'s';d.style.setProperty('--s',(.6+Math.random()*.9).toFixed(2));st.appendChild(d);setTimeout(()=>d.remove(),2600)}}
function wdToyshopClick(e){const M=wdPk('toyshop'),t=e.target,all=M.CLASSIC_TOYS_4.concat(M.CASTLE_ITEMS_4);
  {const tb=t.closest('[data-toy]');if(tb){const x=all.find(q=>q.id===tb.dataset.toy);WD.it=x.id;wdRender();wdCue(M.playMusicBoxCue,x.noteFreq);const st=$('wdBody').querySelector('.wd-star');if(!TOY_FX[x.id])wdAnim(st,'joy_bounce',1000);
    if(x.id==='friendly_dragon')wdBubbles(10);if(x.id==='star_paper_crown'||x.id==='cloud_cape')wdAnim(wdBo(),'clap_dance');jbBubble(st,x.cheerTr);wdSay(`${x.en}!`,x.cheerTr);try{heard(x.en,x.tr,'toyshop',[x.id])}catch(q){}return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='wooden_toyshop_window'?'cloud_castle_courtyard':'wooden_toyshop_window';WD.it=null;wdRender();const S=M.WONDERLAND_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}

// ---- Paket 34: Güneşli Plaj & Kumdan Kale Atölyesi (6 parça birleşir) ----
const SAND_AT={star_turret:[[16,30,36],[84,30,36]],main_tower:[[50,8,66]],shell_gate:[[50,44,32]],starfish_badge:[[50,22,20]],waving_flag:[[50,-22,32]],wood_bridge:[[50,64,84]]};
const SAND_Z=['star_turret','main_tower','shell_gate','starfish_badge','waving_flag','wood_bridge'];
function wdBeach(b){const M=wdPk('beach');WD.sc=WD.sc||(isCalm()?'sunset_lighthouse_beach':'sunny_sand_bay');WD.on=WD.on||{};const n=Object.keys(WD.on).length;
  const castle=`<button class="wd-it wd-build wd-castle" data-castle style="left:38%;top:50%;width:38%" aria-label="Kumdan kale: ${n} / 6">${n?'':'<span class="wd-sandpile" aria-hidden="true"></span>'}${SAND_Z.filter(id=>WD.on[id]).map(id=>SAND_AT[id].map(a=>`<span class="wd-sp" style="left:${a[0]}%;top:${a[1]}%;width:${a[2]}%">${jbClean(M.renderSandcastlePartSvg(id,'sc'+id+a[0]))}</span>`).join('')).join('')}</button>`+
    (WD.it?wdBig(`data-bitem="${WD.it}"`,M.renderBeachItemSvg(WD.it,'bib'),M.BEACH_ITEMS_6.find(x=>x.id===WD.it).tr,'left:86%;top:76%;width:13%'):'');
  b.innerHTML=jbStage({scene:wdSc2('beach',WD.sc),chars:[{id:'bobo',x:70,y:74,w:15},{id:'pipo',x:92,y:42,w:9}],extra:castle})+
    `<h3 class="tsh">🏰 Kumdan kale atölyesi<small>${n} / 6</small></h3>
    <div class="wd-row${wdY()}" role="group" aria-label="Kale parçaları">${M.SANDCASTLE_PARTS_6.map(p=>wdBtn(`data-sand="${p.id}"`,M.renderSandcastlePartSvg(p.id,'sb'+p.id),p.tr,p.en,WD.on[p.id])).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Plaj">${M.BEACH_ITEMS_6.map(x=>wdBtn(`data-bitem="${x.id}"`,M.renderBeachItemSvg(x.id,'bi'+x.id),x.tr,x.en,WD.it===x.id)).join('')}${M.BEACH_TREATS_2.map(x=>wdBtn(`data-btreat="${x.id}"`,M.renderBeachTreatSvg(x.id,'bt'+x.id),x.tr,x.en)).join('')}</div>
    <div class="jb-acts">${n?`<button class="btn wd-act" id="wdWave">${qBtn('🌊','Dalgalar düzlesin')}</button>`:''}<button class="btn wd-act" id="wdScene">${WD.sc==='sunny_sand_bay'?qBtn('🌅','Deniz feneri plajı'):qBtn('☀️','Güneşli koy')}</button></div>`+wdTalesRow(t=>t.wd==='beach')}
function wdBeachClick(e){const M=wdPk('beach'),t=e.target;
  {const sb=t.closest('[data-sand]');if(sb){const p=M.SANDCASTLE_PARTS_6.find(x=>x.id===sb.dataset.sand),on=!WD.on[p.id];if(on)WD.on[p.id]=1;else delete WD.on[p.id];wdRender();wdCue(M.playBeachWaveCue,p.noteFreq);
    const c=$('wdBody').querySelector('.wd-castle');wdAnim(c,on?'joy_bounce':'curious_lean',900);if(on){jbBubble(c,p.cheerTr);wdSay(`${p.en}!`,p.cheerTr);try{heard(p.en,p.tr,'beach',[p.id])}catch(x){}
      if(Object.keys(WD.on).length===6){wdChars('clap_dance');wdHearts(c,'★');P.castles=(P.castles||0)+1;save();setTimeout(()=>wdSay('What a beautiful sandcastle!','Ne güzel bir kumdan kale!'),1600)}}return}}
  {const ib=t.closest('[data-bitem]');if(ib){const x=M.BEACH_ITEMS_6.find(q=>q.id===ib.dataset.bitem);WD.it=x.id;wdRender();wdCue(M.playBeachWaveCue,x.noteFreq);const st=$('wdBody').querySelector('.wd-star[data-bitem]');wdAnim(st,'joy_bounce',1000);jbBubble(st,x.soundTr);wdSay(`${x.en}!`,x.soundTr);try{heard(x.en,x.tr,'beach',[x.id])}catch(q){}return}}
  {const tb=t.closest('[data-btreat]');if(tb){const x=M.BEACH_TREATS_2.find(q=>q.id===tb.dataset.btreat);wdChars('warm_hug');jbBubble(wdBo(),x.cheerTr);wdSay(`${x.en}!`,x.cheerTr);return}}
  if(t.closest('#wdWave')){wdCue(M.playBeachWaveCue,392);WD.on={};wdRender();wdSay('Swoosh! The waves came. Let us build again!','Dalgalar geldi, kumu düzledi. Yeniden kuralım!');return}
  if(t.closest('[data-castle]')){wdAnim(t.closest('[data-castle]'),'giggle_wiggle',900);return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='sunny_sand_bay'?'sunset_lighthouse_beach':'sunny_sand_bay';wdRender();const S=M.BEACH_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}

// ---- Paket 35: Pastel Lunapark & Sirk (Altın Bilet → 6 oyun → ödül; fırıldakla nefes) ----
function wdCarnival(b){const M=wdPk('carnival');WD.sc=WD.sc||(isCalm()?'lantern_circus_evening':'pastel_fairground_day');WD.rides=WD.rides||{};const n=Object.keys(WD.rides).length,R=WD.ride&&M.CARNIVAL_RIDES_6.find(x=>x.id===WD.ride);
  const big=(R?wdBig(`data-ride="${R.id}"`,M.renderCarnivalRideSvg(R.id,'crb'),R.tr,'left:72%;top:50%;width:26%',R.id==='ferris_wheel'?'wd-slowspin':''):'')+
    (WD.pin?`<div class="wd-pin go" aria-hidden="true">${jbClean(M.renderCarnivalPropSvg('paper_pinwheel','pw'))}</div>`:'')+(WD.prize?wdBig(`data-prize="${WD.prize}"`,M.renderCarnivalPrizeSvg(WD.prize,'pz'),M.CARNIVAL_PRIZES_2.find(x=>x.id===WD.prize).tr,'left:50%;top:26%;width:14%'):'');
  b.innerHTML=jbStage({scene:wdSc2('carnival',WD.sc),chars:[{id:'bobo',x:24,y:72,w:17},{id:'toto',x:43,y:76,w:13}],extra:big})+
    (WD.tk?`<h3 class="tsh">🎡 Şenlik oyunları<small>${n} / 6</small></h3>`:`<div class="jb-acts"><button class="btn wd-act wd-curtain${WD.tkHint?' wd-pulse':''}" id="wdTicket">${wdSvg(M.renderCarnivalPropSvg('golden_ticket','gt'),'wd-tki')}<span class="qtx">Altın bileti göster</span></button></div>`)+
    `<div class="wd-row${wdY()}" role="group" aria-label="Lunapark oyunları">${M.CARNIVAL_RIDES_6.map(x=>wdBtn(`data-ride="${x.id}"`,M.renderCarnivalRideSvg(x.id,'cr'+x.id),x.tr,x.en,WD.rides[x.id])).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Şenlik">${M.CARNIVAL_PROPS_6.filter(x=>x.id!=='golden_ticket').map(x=>wdBtn(`data-cprop="${x.id}"`,M.renderCarnivalPropSvg(x.id,'cp'+x.id),x.tr,x.en)).join('')}</div>
    <div class="jb-acts">${n>=6?`<button class="btn wd-act" id="wdTkAgain">${qBtn('🎟️','Yeni bilet')}</button>`:''}<button class="btn wd-act" id="wdScene">${WD.sc==='pastel_fairground_day'?qBtn('🎪','Fenerli sirk akşamı'):qBtn('🎠','Güneşli lunapark')}</button></div>`+wdTalesRow(t=>t.wd==='carnival')}
function wdCarnivalClick(e){const M=wdPk('carnival'),t=e.target;
  if(t.closest('#wdTicket')){WD.tk=true;WD.tkHint=false;SFX.ok();wdCue(M.playCarouselCue,659.25);wdRender();wdChars('joy_bounce');wdSay('Here is my golden ticket!',M.CARNIVAL_PROPS_6.find(x=>x.id==='golden_ticket').cheerTr);return}
  {const rb=t.closest('[data-ride]');if(rb){const x=M.CARNIVAL_RIDES_6.find(q=>q.id===rb.dataset.ride);if(!WD.tk){WD.tkHint=true;wdRender();wdSay('Show your golden ticket first!','Önce altın biletini göster!');return}
    WD.ride=x.id;WD.rides[x.id]=1;WD.prize=null;wdRender();wdCue(M.playCarouselCue,x.noteFreq);const st=$('wdBody').querySelector('.wd-star[data-ride]');if(x.id!=='ferris_wheel')wdAnim(st,'joy_bounce',1000);jbBubble(st,x.cheerTr);wdSay(`${x.en}!`,x.cheerTr);try{heard(x.en,x.tr,'carnival',[x.id])}catch(q){}
    if(Object.keys(WD.rides).length===6){const pz=M.CARNIVAL_PRIZES_2[(P.carnPrizes||0)%2];setTimeout(()=>{if(!WD||WD.k!=='carnival')return;WD.prize=pz.id;P.carnPrizes=(P.carnPrizes||0)+1;save();wdRender();wdChars('clap_dance');wdHearts(null,'★');wdSay('You won a prize!',pz.cheerTr)},1800)}return}}
  {const pb=t.closest('[data-cprop]');if(pb){const x=M.CARNIVAL_PROPS_6.find(q=>q.id===pb.dataset.cprop);wdCue(M.playCarouselCue,x.noteFreq);
    if(x.id==='paper_pinwheel'){WD.pin=true;wdRender();wdAnim(wdBo(),'warm_hug',3000);wdSay('Breathe in slowly... and blow!','Burnundan yavaşça nefes al... ve fırıldağa üfle!');setTimeout(()=>{if(WD&&WD.k==='carnival'){WD.pin=false;const p2=$('wdBody').querySelector('.wd-pin');if(p2)p2.remove()}},5200);return}
    if(x.id==='confetti_box')wdHearts(null,'✦');wdChars(x.id==='unicycle_bear'?'clap_dance':'joy_bounce');jbBubble(wdBo(),x.cheerTr);wdSay(`${x.en}!`,x.cheerTr);try{heard(x.en,x.tr,'carnival',[x.id])}catch(q){}return}}
  {const zb=t.closest('[data-prize]');if(zb){const x=M.CARNIVAL_PRIZES_2.find(q=>q.id===zb.dataset.prize);wdAnim(zb,'joy_bounce',900);wdSay(`${x.en}!`,x.cheerTr);return}}
  if(t.closest('#wdTkAgain')){SFX.tap();WD.rides={};WD.tk=false;WD.ride=null;WD.prize=null;wdRender();wdSay('A new golden ticket!','Yeni bir altın bilet!');return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='pastel_fairground_day'?'lantern_circus_evening':'pastel_fairground_day';wdRender();const S=M.CARNIVAL_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}

// ---- Paket 36: Ağaç Ev Kütüphanesi & Dünya Dostluk Meydanı (dönen yerküre selamları) ----
const GLOBE_HI=[['Merhaba!','Türkçe'],['Hello!','İngilizce'],['Konnichiwa!','Japonca'],['Hola!','İspanyolca']];
function wdLibrary(b){const M=wdPk('library');WD.sc=WD.sc||'treehouse_book_nook';const all=M.LIBRARY_ITEMS_4.concat(M.WORLD_FRIENDS_4),it=WD.it&&all.find(x=>x.id===WD.it);
  const big=it?wdBig(`data-lib="${it.id}"`,M.LIBRARY_ITEMS_4.includes(it)?M.renderLibraryItemSvg(it.id,'lib'):M.renderWorldFriendSvg(it.id,'wfb'),it.tr,'left:66%;top:56%;width:20%',it.id==='colorful_globe'?'wd-slowspin':''):'';
  b.innerHTML=jbStage({scene:wdSc2('library',WD.sc),chars:[{id:'bobo',x:30,y:70,w:16},{id:'pipo',x:46,y:74,w:11},{id:'lulu',x:86,y:66,w:11}],extra:big})+
    `<div class="wd-row${wdY()}" role="group" aria-label="Kütüphane">${M.LIBRARY_ITEMS_4.map(x=>wdBtn(`data-lib="${x.id}"`,M.renderLibraryItemSvg(x.id,'li'+x.id),x.tr,x.en,WD.it===x.id)).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Dünya dostları">${M.WORLD_FRIENDS_4.map(x=>wdBtn(`data-lib="${x.id}"`,M.renderWorldFriendSvg(x.id,'wo'+x.id),x.tr,x.en,WD.it===x.id)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='treehouse_book_nook'?qBtn('🌍','Dünya meydanı'):qBtn('📚','Ağaç ev kütüphanesi')}</button></div>`+wdTalesRow(t=>t.wd==='library')}
function wdLibraryClick(e){const M=wdPk('library'),t=e.target,all=M.LIBRARY_ITEMS_4.concat(M.WORLD_FRIENDS_4);
  {const lb=t.closest('[data-lib]');if(lb){const x=all.find(q=>q.id===lb.dataset.lib);WD.it=x.id;wdRender();wdCue(M.playStoryChimeCue,x.noteFreq);const st=$('wdBody').querySelector('.wd-star');
    if(x.id==='colorful_globe'){const g=GLOBE_HI[WD.gi=((WD.gi==null?-1:WD.gi)+1)%GLOBE_HI.length];jbBubble(st,`${g[0]} (${g[1]})`);wdChars('joy_bounce');wdSay(g[0]==='Merhaba!'?'Hello in Turkish: Merhaba!':g[0]==='Hello!'?'Hello!':`${g[0]} That means hello!`,`${g[1]} "merhaba": ${g[0]}`);return}
    if(x.id!=='colorful_globe')wdAnim(st,'joy_bounce',1000);jbBubble(st,x.cheerTr);wdSay(`${x.en}!`,x.cheerTr);try{heard(x.en,x.tr,'library',[x.id])}catch(q){}return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='treehouse_book_nook'?'friendship_world_plaza':'treehouse_book_nook';WD.it=null;wdRender();const S=M.WORLD_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}
Object.assign(WD_FN,{winter:[wdWinter,wdWinterClick],meadow:[wdMeadow,wdMeadowClick],toyshop:[wdToyshop,wdToyshopClick],beach:[wdBeach,wdBeachClick],carnival:[wdCarnival,wdCarnivalClick],library:[wdLibrary,wdLibraryClick]});

// ---- Paket 33 + 36 hikâyeleri: metinleri yalnız Türkçe gelir; her sayfaya kısa İngilizce cümle (sayfa içeriğinden) eklenir ----
const W_TALE={snowman_missing_carrot:['winter','snowy_cabin_meadow','Paylaşma ve Sıcaklık',['It is snowing! Let us roll a snowball!','The snowman needs a carrot nose!','Hot cocoa for everyone!','Let us dance in the snow!']],
  aurora_skating_night:['winter','aurora_ice_rink','Cesaret ve Yardım',['Look at the bright lights in the sky!','Toto is skating. Hold my hand!','We drew a heart on the ice!','Let us share the star cookies!']],
  ladybug_seven_spots:['meadow','butterfly_flower_meadow','Doğaya Sevgi',['Hello, little ladybug! Let us count the spots.','A bee and a daisy!','Look at the shiny dewdrop!','A party at the mushroom house!']],
  firefly_lantern_parade:['meadow','firefly_clover_twilight','Sabır ve Doğaya Saygı',['Look! Little fireflies are glowing!','Slow and happy snail!','Look at the butterfly, then let it go!','Good night, fireflies!']],
  wooden_toyshop_symphony:['toyshop','wooden_toyshop_window','Paylaşma ve Düzen',['Welcome to the toy shop!','The top is spinning!','Let us share the teddy bear!','Time to tidy up the toys!']],
  bubble_dragon_castle:['toyshop','cloud_castle_courtyard','İyilik ve Paylaşma',['Hello, friendly dragon!','Big rainbow bubbles!','A star crown for my friend!','Up goes the wish lantern!']],
  sandcastle_crab_king:['beach','sunny_sand_bay','Doğayı Korumak',['Let us build a sandcastle!','Hello, little crab!','Listen to the seashell!','Goodbye, waves! See you soon!']],
  seagull_striped_ball:['beach','sunset_lighthouse_beach','Teşekkür Etmek',['Bounce, beach ball, bounce!','Thank you, seagull!','Let us sit under the umbrella!','Bye-bye, starfish!']],
  pastel_ferris_view:['carnival','pastel_fairground_day','Sabır ve Sıra',['Here is my golden ticket!','Up, up on the Ferris wheel!','Throw the ring! Pop, pop, popcorn!','A hug for the plush star!']],
  unicycle_bear_circus:['carnival','lantern_circus_evening','Cesaret ve Alkış',['The circus is starting!','The bear is juggling balls!','One, two, three! Hooray!','Confetti party! Let us dance!']],
  treehouse_popup_book:['library','treehouse_book_nook','Kitap Sevgisi',['Let us read in the treehouse!','The pop-up book opens!','Let us tell a story together!','Put the book back on the shelf.']],
  world_friendship_festival:['library','friendship_world_plaza','Dünya Dostluğu',['Spin the colorful globe!','A lantern and a nesting doll!','Shake, shake the maracas!','Hand in hand, we sing together!']]};
const WT_BM=['curious_lean','joy_bounce','warm_hug','clap_dance'],WT_FM=['idle_alive','giggle_wiggle','curious_lean','joy_bounce'];
function wtNorm(t,fam){const m=W_TALE[t.id]||['library','treehouse_book_nook','Dostluk',[]],fr=(/Toto/.test(t.heroCue)?'toto':/Lulu/.test(t.heroCue)?'lulu':'pipo');
  return Object.assign({},t,{fam,wd:m[0],sc:m[1],valueTr:m[2],coStarFriendId:fr,accent:t.accent,
    scenes:t.scenes.map((s,i)=>({speaker:'',boboMotion:WT_BM[i%4],friendMotion:WT_FM[i%4],age34Tr:s.age34,age57Tr:s.age57,age34En:m[3][i]||t.titleEn,age57En:m[3][i]||t.titleEn,interactiveActionTr:s.actionHint,funnyTwistTr:s.dialogue})),
    choices:(t.choices||[]).map(c=>({id:c.id,labelTr:c.labelTr,replyTr:c.rewardTr,replyEn:'Great choice!'}))})}

// =============== Paket 37–39: Sıcak Fırın & Pastane, Spor & Hareket Olimpiyatları, El Sanatları & Origami Atölyesi ===============
// Bu paketlerin çizim işlevleri yalnız kimlik alır (renderX(id)).
Object.assign(WD_DEF,{bakery:['BDS_BAKERY_PACK37','Sıcak Fırın ve Pastane','Warm bakery','cake'],sports:['BDS_SPORTS_PACK38','Spor ve Hareket Olimpiyatları','Sports day','star'],crafts:['BDS_MAKER_PLAY_PACK39','El Sanatları Masası','Craft table','star']});
Object.assign(WD_GDESC,{bakery:'Simit, kapkek, kurabiye: fırıncı Umi',sports:'6 oyun, su molası ve Dostluk Kupası',crafts:'Adım adım origami ve atölye araçları'});
Object.assign(WD_ICO,{bakery:()=>wdPk('bakery').renderBakeryTreatSvg('berry_cupcake'),sports:()=>wdPk('sports').renderSportGameSvg('soccer_ball'),crafts:()=>wdPk('crafts').renderOrigamiCraftSvg('paper_crane')});
Object.assign(WD_SC2,{bakery:'renderBakerySceneSvg',sports:'renderSportSceneSvg',crafts:'renderCraftSceneSvg'});

// ---- Paket 37: Sıcak Fırın & Pastane (6 ürün, 6 fırıncı aracı, hediye kutusu) ----
function wdBakery(b){const M=wdPk('bakery');WD.sc=WD.sc||'warm_morning_bakery';const T=WD.tr&&M.BAKERY_TREATS_6.find(x=>x.id===WD.tr);
  const big=T?wdBig(`data-btr="${T.id}"`,M.renderBakeryTreatSvg(T.id),T.tr,'left:72%;top:58%;width:18%',WD.hot?'wd-steam':''):'';
  b.innerHTML=jbStage({scene:wdSc2('bakery',WD.sc),chars:[{id:'bobo',x:26,y:72,w:17},{id:'lulu',x:44,y:76,w:12}],extra:big})+
    `<div class="wd-row${wdY()}" role="group" aria-label="Fırın ürünleri">${M.BAKERY_TREATS_6.map(x=>wdBtn(`data-btr="${x.id}"`,M.renderBakeryTreatSvg(x.id),x.tr,x.en,WD.tr===x.id)).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Fırıncı araçları">${M.BAKERY_TOOLS_6.map(x=>wdBtn(`data-btool="${x.id}"`,M.renderBakeryToolSvg(x.id),x.action,x.en)).join('')}${M.BAKERY_EXTRAS_2.map(x=>wdBtn(`data-bext="${x.id}"`,M.renderBakeryExtraSvg(x.id),x.tr,x.en)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='warm_morning_bakery'?qBtn('🌿','Bahçe terası'):qBtn('🥖','Sabah fırını')}</button></div>`+wdTalesRow(t=>t.wd==='bakery')}
function wdBakeryClick(e){const M=wdPk('bakery'),t=e.target;
  {const tb=t.closest('[data-btr]');if(tb){const x=M.BAKERY_TREATS_6.find(q=>q.id===tb.dataset.btr);WD.tr=x.id;WD.hot=false;wdRender();wdCue(M.playBakeryDingCue,x.noteFreq);const st=$('wdBody').querySelector('.wd-star');wdAnim(st,'joy_bounce',1000);wdAnim(wdBo(),'joy_bounce');jbBubble(st,x.storyCue);wdSay(`${x.en}!`,`${x.tr}: ${x.storyCue}`);try{heard(x.en,x.tr,'bakery',[x.id])}catch(q){}return}}
  {const ob=t.closest('[data-btool]');if(ob){const x=M.BAKERY_TOOLS_6.find(q=>q.id===ob.dataset.btool);wdCue(M.playBakeryDingCue,x.noteFreq);
    if(x.id==='oven_peel'&&WD.tr){WD.hot=true;wdRender();const T=M.BAKERY_TREATS_6.find(q=>q.id===WD.tr);wdChars('clap_dance');jbBubble($('wdBody').querySelector('.wd-star'),'Çın çın! Fırından taze çıktı!');wdSay(`Fresh from the oven! ${T.en}!`,`Çın çın! ${T.tr} fırından taze çıktı!`);return}
    const bo=wdBo();wdAnim(bo,'tool_action');jbBubble(bo,x.action);wdSay(`${x.en}!`,x.action);try{heard(x.en,x.tr,'bakery',[x.id])}catch(q){}return}}
  {const xb=t.closest('[data-bext]');if(xb){const x=M.BAKERY_EXTRAS_2.find(q=>q.id===xb.dataset.bext);wdCue(M.playBakeryDingCue,x.noteFreq);const fr=$('wdBody').querySelector('[data-jbch="lulu"]');wdAnim(fr,'warm_hug',1800);wdHearts(fr,'♥');jbBubble(fr,x.subtitle||x.tr);
    wdSay(x.id==='ribbon_pastry_box'?'A gift for my friend!':`${x.en}!`,x.subtitle||x.tr);if(x.id==='ribbon_pastry_box'){P.bakeGifts=(P.bakeGifts||0)+1;save()}return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='warm_morning_bakery'?'garden_pastry_terrace':'warm_morning_bakery';wdRender();const S=M.BAKERY_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}

// ---- Paket 38: Spor & Hareket (6 oyun; puan yok: hepsi denenince Dostluk Kupası / Gökkuşağı Madalyası; su molası) ----
function wdSports(b){const M=wdPk('sports');WD.sc=WD.sc||'sunny_grass_field';WD.tried=WD.tried||{};const n=Object.keys(WD.tried).length,G=WD.g&&M.SPORTS_GAMES_6.find(x=>x.id===WD.g);
  const big=(G?wdBig(`data-sgame="${G.id}"`,M.renderSportGameSvg(G.id),G.tr,'left:72%;top:56%;width:20%'):'')+(WD.medal?wdBig(`data-medal="${WD.medal}"`,M.renderSportMedalSvg(WD.medal),M.SPORTS_MEDALS_2.find(x=>x.id===WD.medal).tr,'left:50%;top:24%;width:14%'):'');
  b.innerHTML=jbStage({scene:wdSc2('sports',WD.sc),chars:[{id:'bobo',x:26,y:72,w:16},{id:'pipo',x:42,y:76,w:11},{id:'toto',x:56,y:78,w:11}],extra:big})+
    `<h3 class="tsh">🏅 Hareket oyunları<small>${n} / 6</small></h3>
    <div class="wd-row${wdY()}" role="group" aria-label="Oyunlar">${M.SPORTS_GAMES_6.map(x=>wdBtn(`data-sgame="${x.id}"`,M.renderSportGameSvg(x.id),x.tr,x.en,WD.tried[x.id])).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Ekipman">${M.SPORTS_GEAR_6.map(x=>wdBtn(`data-sgear="${x.id}"`,M.renderSportGearSvg(x.id),x.tr,x.en)).join('')}</div>
    <div class="jb-acts">${n>=6?`<button class="btn wd-act" id="wdSpAgain">${qBtn('🔄','Yeniden oyna')}</button>`:''}<button class="btn wd-act" id="wdScene">${WD.sc==='sunny_grass_field'?qBtn('🌈','Gökkuşağı parkuru'):qBtn('⚽','Güneşli saha')}</button></div>`+wdTalesRow(t=>t.wd==='sports')}
function wdSportsClick(e){const M=wdPk('sports'),t=e.target;
  {const gb=t.closest('[data-sgame]');if(gb){const x=M.SPORTS_GAMES_6.find(q=>q.id===gb.dataset.sgame);WD.g=x.id;WD.tried[x.id]=1;WD.medal=null;wdRender();wdCue(M.playSportCheerCue,x.noteFreq);const st=$('wdBody').querySelector('.wd-star[data-sgame]');wdAnim(st,'joy_bounce',1000);
    wdChars(x.id==='yoga_mat'?'warm_hug':x.id==='jump_rope'?'joy_bounce':'clap_dance');jbBubble(st,x.moveCue);wdSay(`${x.en}! Let us move!`,x.moveCue);try{heard(x.en,x.tr,'sports',[x.id])}catch(q){}
    if(Object.keys(WD.tried).length===6){const md=M.SPORTS_MEDALS_2[(P.sportCups||0)%2];setTimeout(()=>{if(!WD||WD.k!=='sports')return;WD.medal=md.id;P.sportCups=(P.sportCups||0)+1;save();wdRender();wdChars('clap_dance');wdHearts(null,'★');wdSay('Everyone played together! Friendship for all!',`${md.tr}: ${md.subtitle}`)},1800)}return}}
  {const qb=t.closest('[data-sgear]');if(qb){const x=M.SPORTS_GEAR_6.find(q=>q.id===qb.dataset.sgear);wdCue(M.playSportCheerCue,x.noteFreq);const bo=wdBo();wdAnim(bo,x.id==='water_bottle'?'warm_hug':x.id==='mini_trampoline'?'joy_bounce':'tool_action');jbBubble(bo,x.tip);
    wdSay(x.id==='water_bottle'?'Water break! Drink some water.':`${x.en}!`,x.tip);try{heard(x.en,x.tr,'sports',[x.id])}catch(q){}return}}
  {const mb=t.closest('[data-medal]');if(mb){const x=M.SPORTS_MEDALS_2.find(q=>q.id===mb.dataset.medal);wdAnim(mb,'joy_bounce',900);wdSay(`${x.en}!`,x.subtitle);return}}
  if(t.closest('#wdSpAgain')){SFX.tap();WD.tried={};WD.g=null;WD.medal=null;wdRender();wdSay('Let us play again!','Haydi yeniden oynayalım!');return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='sunny_grass_field'?'rainbow_obstacle_park':'sunny_grass_field';wdRender();const S=M.SPORTS_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}

// ---- Paket 39: El Sanatları Masası (origami 3 adımda sesli katlanır; 4 atölye aracı) ----
const FOLD_STEPS=[['Fold the paper in half!','Kağıdı ikiye katla!'],['Fold the corners!','Köşeleri içe katla!'],['Open it up! Ta-da!','Aç bakalım! İşte oldu!']];
const FOLD_SHAPE=['<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="6" y="6" width="188" height="188" rx="44" fill="#FFFDF7" stroke="#F2CC8F" stroke-width="6"/><rect x="36" y="36" width="128" height="128" rx="6" fill="#FDE3EA" stroke="#3D322C" stroke-width="6"/></svg>','<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="6" y="6" width="188" height="188" rx="44" fill="#FFFDF7" stroke="#F2CC8F" stroke-width="6"/><path d="M36 150 L164 150 L100 50 Z" fill="#FDE3EA" stroke="#3D322C" stroke-width="6" stroke-linejoin="round"/></svg>','<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="6" y="6" width="188" height="188" rx="44" fill="#FFFDF7" stroke="#F2CC8F" stroke-width="6"/><path d="M50 140 L150 140 L100 70 Z" fill="#FDE3EA" stroke="#3D322C" stroke-width="6" stroke-linejoin="round"/><path d="M100 70 L100 140" stroke="#3D322C" stroke-width="4"/></svg>'];
function wdCrafts(b){const M=wdPk('crafts');WD.sc=WD.sc||'sunny_craft_table';const O=WD.or&&M.ORIGAMI_CRAFTS_4.find(x=>x.id===WD.or),st=WD.st||0,done=O&&st>=3;
  const big=O?`<button class="wd-it wd-star${done&&O.id==='paper_boat'&&WD.sc==='paper_boat_stream'?' wd-float':''}" data-fold style="left:70%;top:56%;width:20%" aria-label="${esc(O.tr)}">${done?jbClean(M.renderOrigamiCraftSvg(O.id)):FOLD_SHAPE[st]}</button>`:'';
  b.innerHTML=jbStage({scene:wdSc2('crafts',WD.sc),chars:[{id:'bobo',x:26,y:72,w:16},{id:'lulu',x:44,y:76,w:12}],extra:big})+
    (O?`<div class="jb-text"><b lang="en">${done?esc(O.en)+'!':esc(FOLD_STEPS[st][0])}</b><span>${done?esc(O.foldTip):`Adım ${st+1} / 3: ${esc(FOLD_STEPS[st][1])}`}</span></div>
      <div class="jb-acts">${done?'':`<button class="btn wd-act" id="wdFold">${qBtn('📄','Katla')}</button>`}</div>`:`<div class="jb-text"><b lang="en">Let us make origami!</b><span>Bir origami seç, Umi ile adım adım katlayalım.</span></div>`)+
    `<div class="wd-row${wdY()}" role="group" aria-label="Origami">${M.ORIGAMI_CRAFTS_4.map(x=>wdBtn(`data-ori="${x.id}"`,M.renderOrigamiCraftSvg(x.id),x.tr,x.en,WD.or===x.id)).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Atölye araçları">${M.CRAFT_TOOLS_4.map(x=>wdBtn(`data-ctool="${x.id}"`,M.renderCraftToolSvg(x.id),x.tr,x.en)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='sunny_craft_table'?qBtn('⛵','Kağıt tekne deresi'):qBtn('✂️','El sanatları masası')}</button></div>`+wdTalesRow(t=>t.wd==='crafts')}
function wdCraftsClick(e){const M=wdPk('crafts'),t=e.target;
  {const ob=t.closest('[data-ori]');if(ob){const x=M.ORIGAMI_CRAFTS_4.find(q=>q.id===ob.dataset.ori);WD.or=x.id;WD.st=0;wdRender();wdCue(M.playCraftSparkleCue,x.noteFreq);wdSay(`Let us fold a ${x.en.replace(/^Origami /,'').toLowerCase()}! ${FOLD_STEPS[0][0]}`,`${x.tr} katlayalım. ${FOLD_STEPS[0][1]}`);return}}
  if(t.closest('#wdFold')||(t.closest('[data-fold]')&&WD.st<3)){const x=M.ORIGAMI_CRAFTS_4.find(q=>q.id===WD.or);if(!x)return;WD.st=(WD.st||0)+1;SFX.pop();wdRender();const st=$('wdBody').querySelector('.wd-star');wdAnim(st,'joy_bounce',800);
    if(WD.st>=3){wdCue(M.playCraftSparkleCue,x.noteFreq*1.5);wdChars('clap_dance');wdHearts(st,'✦');jbBubble(st,x.foldTip);wdSay(`${x.en}! Ta-da!`,x.foldTip);P.origami=P.origami||[];if(!P.origami.includes(x.id)){P.origami.push(x.id);save()}try{heard(x.en,x.tr,'crafts',[x.id])}catch(q){}}
    else{wdCue(M.playCraftSparkleCue,x.noteFreq);wdSay(FOLD_STEPS[WD.st][0],FOLD_STEPS[WD.st][1])}return}
  if(t.closest('[data-fold]')){const x=M.ORIGAMI_CRAFTS_4.find(q=>q.id===WD.or);wdAnim(t.closest('[data-fold]'),'joy_bounce',900);wdSay(`${x.en}!`,x.foldTip);return}
  {const cb=t.closest('[data-ctool]');if(cb){const x=M.CRAFT_TOOLS_4.find(q=>q.id===cb.dataset.ctool);wdCue(M.playCraftSparkleCue,x.noteFreq);const bo=wdBo();wdAnim(bo,'tool_action');jbBubble(bo,x.tip);wdSay(`${x.en}!`,x.tip);try{heard(x.en,x.tr,'crafts',[x.id])}catch(q){}return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='sunny_craft_table'?'paper_boat_stream':'sunny_craft_table';wdRender();const S=M.CRAFT_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}
Object.assign(WD_FN,{bakery:[wdBakery,wdBakeryClick],sports:[wdSports,wdSportsClick],crafts:[wdCrafts,wdCraftsClick]});

// ---- Paket 39 hikâyeleri: yalnız Türkçe, her sayfada 2 seçenek → ilk seçenek mini eylem, son sayfanın seçenekleri karar; İngilizce sayfa cümleleri eklenir ----
Object.assign(W_TALE,{tale_warm_simit_morning:['bakery','warm_morning_bakery','Paylaşma',['Good morning, bakery! Let us make dough.','Roll, roll! A big ring of simit!','Ding ding! The simits are ready!','Let us share breakfast with friends!']],
  tale_berry_cupcake_box:['bakery','garden_pastry_terrace','Sevgiyle Hediye',['Whisk, whisk! Pink fluffy cream!','Pink stars on the cupcakes!','A gift box with a ribbon!','Thank you! A big hug!']],
  tale_friendship_cup:['sports','sunny_grass_field','Centilmenlik',['Stretch up high! Let us warm up!','Pass the ball to your friend!','Are you okay? Let me help you up!','A friendship cup for everyone!']],
  tale_rainbow_parkour:['sports','rainbow_obstacle_park','Denge ve Sabır',['One, two, three! Jump the rope!','Ride the scooter slowly!','Bounce, bounce! Now breathe slowly.','Hooray! We all finished together!']],
  tale_origami_paper_boat:['crafts','paper_boat_stream','Sabırla Üretmek',['Fold the square paper!','A hat turns into a boat!','Float, little boat, float!','The boat is home safe!']],
  tale_pompom_crane_workshop:['crafts','sunny_craft_table','Yaratıcılık',['Our craft table is ready!','A pink paper crane!','Soft and colorful pompoms!','Look at our little art show!']]});
function mpNorm(t){const m=W_TALE[t.id]||['crafts','sunny_craft_table','Yaratıcılık',[]],sc=t.scenes||[],last=sc[sc.length-1]||{choices:[]};
  return {id:t.id,fam:'maker',wd:m[0],sc:m[1],valueTr:m[2],titleTr:t.tr,titleEn:t.en,accent:t.accent,coStarFriendId:t.packTheme==='sports'?'pipo':t.packTheme==='bakery'?'lulu':'toto',
    scenes:sc.map((s,i)=>({speaker:'',boboMotion:WT_BM[i%4],friendMotion:WT_FM[i%4],age34Tr:s.text34,age57Tr:s.text57,age34En:m[3][i]||t.en,age57En:m[3][i]||t.en,interactiveActionTr:(s.choices[0]||{}).label||'',funnyTwistTr:(s.choices[0]||{}).feedback||''})),
    choices:(last.choices||[]).map((c,i)=>({id:'c'+i,labelTr:c.label,replyTr:c.feedback,replyEn:'Great choice!'}))}}

function wdRegister(){Object.keys(WD_DEF).forEach(k=>{if(!wdOn(k)||GDEF[k])return;const d=WD_DEF[k];GDEF[k]={cat:'dunya',tr:d[1],en:d[2],ic:d[3],ico:WD_ICO[k]&&(()=>{try{return WD_ICO[k]()}catch(e){return ''}}),nw:1,scr:1,d:WD_GDESC[k]};GAMES[k]=()=>{run=null;runBar();openWorld(k)};
  Object.values(AGE).forEach(a=>{if(a.g&&!a.g.includes(k)){const j=a.g.indexOf('jobs');a.g.splice(j>=0?j+1:a.g.length,0,k)}})})}
