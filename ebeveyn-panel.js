// ebeveyn-panel.js · Sprint 31: ebeveyn paneli app.js'ten taşındı (davranış aynı): sofra kartı, 3 saniyede özet + birlikte 2 dakika (TOG),
// renderParent, ebeveyn hatırlatması (renderRem, remApply), haftalık kartlar (wkCardMake/Open/Data, renderWeek). index.html'de masal-ekran.js'ten
// hemen sonra yüklenir; app.js'in adlarını doğrudan kullanır. app.js bu dosyadan yalnız renderParent, renderRem, remApply, togDone'u (panel açılınca,
// sihirbaz kaydında, oyun sonunda) çağırır; ana ekranın da okuduğu haftalık kart yardımcıları (wkKey, wkBadge, wkApply, weekReport, cardName …) app.js'te.
// Bekçi: tests/atolye31.cjs. Yayın paketinde açılışta çalışmayan işlevleri app-2.js'e gider (npm run js-ilk → app-ilk.json "ek").
'use strict';
// =============== sofra kartı: akşam yemeğinde konuşmak için ===============
function sofraData(){for(let i=0;i<3;i++){const d=P.days[dkOff(i)];const ids=d?[...new Set([...(d.pics||[]),...(d.words||[])])].map(byId).filter(p=>p&&p.th!=='numbers'):[];if(ids.length)return {i,ws:shuf(ids).slice(0,3)}}return null}
function renderSofra(){const el=$('pSof');if(!el||!P)return;const sd=sofraData(),nm=prof().name||'Çocuğunuz';
  const OPEN=['Bugün en çok hangi resmi boyamak hoşuna gitti?','Masaldaki kahraman ne yaptı, sen olsan ne yapardın?','Bugün en sevdiğin renk hangisiydi, neden?','Oyun arkadaşın '+budName()+' bugün ne dedi?'];
  const oq=OPEN[new Date().getDate()%OPEN.length];
  if(!sd){el.innerHTML=`<h3>Sofra kartı</h3><p class="small" style="margin:0">${esc(nm)} oynadıkça burada akşam yemeğinde konuşabileceğiniz kelimeler ve bir soru çıkar.</p>`;return}
  const w=sd.ws[0],when=['Bugün','Dün','Geçen gün'][sd.i],md=P.mood&&P.mood[dk()];
  el.innerHTML=`<h3>Sofra kartı <small>${when} öğrendikleri</small></h3>
   <div class="sof-w">${sd.ws.map(p=>`<button data-sof="${p.id}"><b lang="en">${esc(p.en)}</b><small>${esc(p.tr)}</small></button>`).join('')}</div>
   <p class="sof-q"><b>Sorun:</b> "${esc(cap(w.tr))} İngilizce nasıl söyleniyordu?" <small>(cevap: <span lang="en">${esc(w.en)}</span>)</small> ${bilPair(w.en,cap(w.tr)+' İngilizce nasıl söyleniyordu?',{cls:'sm'})}</p>
   <p class="sof-q"><b>Sohbet:</b> ${esc(oq)}</p>
   ${md?`<p class="small" style="margin:4px 0 0">Bugün kendini <b>${moodTxt(md)}</b> hissettiğini söyledi.</p>`:''}
   ${(()=>{const L=(P.feelLoop||[]).filter(x=>x.d===dk());const x=L[L.length-1];if(!x)return '';const F=id=>{const f=FEELS.find(z=>z.id===id);return f?f.tr:id};return `<p class="small fl-loop" style="margin:4px 0 0">Duygu döngüsü: <b>${esc(F(x.b))}</b> → 🎈 balon nefesi → <b>${esc(F(x.a))}</b></p>`})()}
   ${P.mood&&Object.keys(P.mood).length?`<div class="sof-md" aria-label="Son 7 günün duyguları">${[6,5,4,3,2,1,0].map(i=>{const k=P.mood[dkOff(i)];const m=MOODS.find(x=>x[0]===k);return `<span title="${dkOff(i)}">${m?m[2]:'·'}</span>`}).join('')}</div>`:''}
   <div class="tools" style="justify-content:flex-start"><button class="btn sm" id="sofShare">Paylaş / kopyala</button></div>`;
  el.querySelectorAll('[data-sof]').forEach(b=>b.onclick=()=>sayWord(byId(b.dataset.sof)));
  $('sofShare').onclick=async()=>{const t=`${nm} ${when.toLowerCase()} şu kelimeleri öğrendi: ${sd.ws.map(p=>p.en+' ('+p.tr+')').join(', ')}. Soru: "${cap(w.tr)} İngilizce nasıl söyleniyordu?" ${oq}`;
    try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==='AbortError')return}
    try{await navigator.clipboard.writeText(t);toast('Kopyalandı')}catch(e){toast(t)}}}


// =============== 3 saniyede özet: bu hafta öne çıkanlar + bugün birlikte 2 dakika ===============
const togN=()=>Ozet.together(P&&P.tg,wkKey());
const TOGL={talk:['💬','Birlikte Konuşun'],guess:['✏️','Çiz, Tahmin Et']};
function renderHl(){const el=$('pHl');if(!el||!P)return;const r=weekReport(),G={};Object.entries(GDEF).forEach(([k,v])=>{G[k]={tr:v.tr}});
  const h=Ozet.highlights({days:weekRange(0),gdef:G,words:r.words.filter(id=>{const p=byId(id);return p&&p.th!=='numbers'}),together:togN(),name:(prof()||{}).name||'Çocuğunuz'}),alt=h.suggest==='talk'?'guess':'talk';
  el.innerHTML=`<div class="hl-m"><h3>Bu hafta öne çıkanlar</h3><p class="hl-l">${esc(h.line)}</p>${h.top?`<div class="hl-top"><span aria-hidden="true">${h.top.ic}</span><b>${esc(h.top.t)}</b></div>`:''}${h.words.length?`<div class="hl-w" aria-label="Yeni kelimeler">${h.words.map(id=>{const p=byId(id);return `<button data-hw="${id}" aria-label="${esc(p.en)}: dinle">${svgOf(p)}<b lang="en">${esc(p.en)}</b></button>`}).join('')}</div>`:''}${h.tg?`<p class="hl-tg">👪 ${esc(h.tg)}</p>`:''}${(()=>{const m=PlaySun.minutes(day().sec,P.limit*60);return `<p class="hl-min" id="hlMin">⏱ Bugün ${m.used} dk oynandı · ${m.left} dk kaldı <small>(günlük sınır ${m.limit} dk; çocuk bunu rakamla değil batan güneşle görür)</small></p>`})()}</div>
   <div class="hl-go"><button class="btn big" id="hlGo" data-tg="${h.suggest}"><span aria-hidden="true">${TOGL[h.suggest][0]}</span><span class="hl-gt">Bugün birlikte 2 dakika<small>${TOGL[h.suggest][1]}</small></span></button><button class="link" id="hlAlt" data-tg="${alt}">ya da ${TOGL[alt][1]}</button></div>`;
  el.querySelectorAll('[data-hw]').forEach(b=>paintC(b,byId(b.dataset.hw)))}
$('pHl').addEventListener('click',e=>{const w=e.target.closest('[data-hw]');if(w){sayWord(byId(w.dataset.hw));return}const b=e.target.closest('[data-tg]');if(!b)return;SFX.tap();togStart(b.dataset.tg)});
// kum saati: 2 dakika dolunca oyun kesilmez, yalnızca nazikçe söylenir; ekrandan çıkılınca sessizce kapanır
let TOG=null;
function togStart(k){togStop();if(k==='talk')show('talk');else openGuess();const ms=Ozet.TOG_MS,el=document.createElement('div');el.className='tog';el.setAttribute('role','timer');el.setAttribute('aria-label','Birlikte 2 dakika');
  el.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" class="tog-b"/><circle cx="20" cy="20" r="16" class="tog-f" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/><path d="M14 11h12M14 29h12M15 11c0 6 10 6 10 9s-10 3-10 9M25 11c0 6-10 6-10 9s10 3 10 9" class="tog-h"/></svg><b>2 dk</b>';
  document.body.appendChild(el);const scrK=k==='talk'?'talk':'guess';TOG={k,scr:scrK,t0:Date.now(),ms,el,done:false};
  TOG.iv=setInterval(()=>{const T=TOG;if(!T)return;if(scr!==T.scr){togStop();return}const f=Math.min(1,(Date.now()-T.t0)/T.ms);
    T.el.querySelector('.tog-f').setAttribute('stroke-dashoffset',String(100-f*100));if(!T.done){const left=Math.ceil((T.ms-(Date.now()-T.t0))/60000);T.el.querySelector('b').textContent=f>=1?'✓':left+' dk'}
    if(f>=1)togDone(T.k)},Math.min(1000,Math.max(100,ms/40)))}
function togDone(k){const T=TOG;if(!T||T.done||T.k!==k)return;T.done=true;P.tg=Ozet.addTogether(P.tg,wkKey());save();T.el.classList.add('ok');T.el.querySelector('b').textContent='✓';
  toast('2 dakika tamam, harikaydınız!');setTimeout(()=>{if(TOG===T)togStop()},5000)}
function togStop(){if(!TOG)return;clearInterval(TOG.iv);TOG.el.remove();TOG=null}
function renderParent(){
  if(!P&&profiles&&profiles.length)load(profiles.some(x=>x.id===pid)?pid:profiles[0].id);
  const p=prof(),w=week();
  renderAccount();renderBed();renderVoiceSet();renderAppInfo();renderPaintSet();renderLvlSet();try{renderPJr()}catch(e){}try{renderHl()}catch(e){}try{renderSofra()}catch(e){}try{renderP4()}catch(e){}try{renderBakCard()}catch(e){}try{renderErrLog()}catch(e){}
  {const A=AP();$('ageProg').innerHTML=`<h3>${age()} yaş programı · ${A.world} <small>(${A.months})</small></h3><p class="small" style="margin:0 0 6px">Bu yaşın odağı: <b>${A.focus}</b></p><div class="goals">${A.goals.map(([k,v])=>`<div><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('')}</div><h3 style="margin-top:10px">Uygulama bu yaşta neyi değiştiriyor?</h3><ul class="small">${A.changes.map(c=>`<li>${esc(c)}</li>`).join('')}</ul><p class="small" style="opacity:.75">Yaş bantları MEB okul öncesi programının 36–48, 48–60 ve 60–72 ay ayrımını izler. Her çocuk kendi hızında gelişir; yaşı panelden ya da ana ekrandan değiştirebilirsiniz.</p>`}
  $('pProfs').innerHTML=profiles.map(x=>`<button class="pr${x.id===pid?' cur':''}" data-pid="${x.id}">${avHtml(x.av)}<b>${esc(x.name||'Çocuk')}</b><span>${AGE[x.age].label}</span></button>`).join('');
  $('pDel').hidden=profiles.length<2;$('pAdd').hidden=profiles.length>=4;
  renderWeekAll();$('wkTitle').textContent=`${p.name||'Çocuğunuz'} · son 7 gün`;
  const words=[...new Set(w.flatMap(d=>d.v.words))];renderLoop();renderHeard();renderAgeSug();
  $('pWords').textContent=words.length;$('pWins').textContent=w.reduce((s,d)=>s+d.v.wins,0);$('pDone').textContent=SAYAC.resimHafta(0);
  $('pStreak').textContent=P.garden||0;$('pStk').textContent=`${Object.keys(P.stickers||{}).length+(P.gifts||[]).length} / ${PICS.length+GIFTS.length}`;$('pUnitsH').innerHTML=age()<7?'Kelime yolu <small style="font-weight:600;opacity:.7">(okul öncesi)</small>':'Okul yolu <small style="font-weight:600;opacity:.7">(MEB 2. sınıf İngilizce üniteleri)</small>';$('pUnits').innerHTML=UL().map(u=>`<li class="${uSt()[u.id]?'ok':''}"><b>${u.no}. ${esc(u.en)} <small>${esc(u.tr)}</small></b><span class="bar"><i style="width:${uProg(u)/u.words.length*100}%"></i></span><span>${uProg(u)}/${u.words.length} kelime gördü · ${uMast(u)} kelimeyi öğrendi${uSt()[u.id]?' · ünite bitti ✓':''}</span></li>`).join('');$('pEve').innerHTML=eveningCard();
  const mx=Math.max(P.limit*60,...w.map(d=>d.v.sec));
  $('pWeek').innerHTML=w.map(d=>`<div><span>${d.lab}</span><i style="width:${Math.max(1,d.v.sec/mx*100)}%"></i><span>${Math.round(d.v.sec/60)} dk</span></div>`).join('');
  $('pList').innerHTML=words.length?words.map(id=>{const x=byId(id);return x?`<li><b>${x.en}</b> · ${x.tr}</li>`:''}).join(''):'<li>Bu hafta henüz yeni kelime yok.</li>';
  const miss=Object.entries(P.miss).sort((a,b)=>b[1]-a[1]).slice(0,6);
  $('pMiss').innerHTML=miss.length?miss.map(([id,n])=>{const x=byId(id);return x?`<li><b>${x.en}</b> · ${x.tr} (${n})</li>`:''}).join(''):'<li>Şimdilik zorlandığı kelime yok.</li>';
  $('pAge').innerHTML=Object.keys(AGE).map(k=>`<button data-a="${k}"${+k===p.age?' class="sel"':''}>${AGE[k].label}</button>`).join('');
  $('pGames').textContent=`${cfg().desc}. Sürpriz oyunlar: ${cfg().g.map(x=>GNAME[x]||(GDEF[x]&&GDEF[x].tr)).filter(Boolean).join(', ')}.`;
  const recL=AGE_LIMIT[p.age];$('seg').innerHTML=[15,20,30,40,50,60].map(m=>`<button data-m="${m}"${m===P.limit?' class="sel"':''}>${m} dk${m===recL?' ✓':''}</button>`).join('')+`<span class="small" style="margin:0">✓ = yaşına önerilen</span>`;
  $('pSfx').innerHTML=`<span style="min-width:7.5em">Oyun efektleri</span><button data-s="1"${sfxOn?' class="sel"':''}>Açık</button><button data-s="0"${sfxOn?'':' class="sel"'}>Kapalı</button>`;
  $('pMic').innerHTML=`<span style="min-width:7.5em">Mikrofon</span><button data-mc="1"${micOn?' class="sel"':''}>Açık</button><button data-mc="0"${micOn?'':' class="sel"'}>Kapalı</button>`;
  renderHwMaker();$('tTheme').innerHTML=THEMES.map(t=>`<option value="${t.id}">${GROUPS.find(g=>g.id===t.g).tr} › ${t.tr} (${PICS.filter(x=>x.th===t.id).length} resim)</option>`).join('');
  $('prSel').innerHTML=THEMES.map(t=>`<optgroup label="${t.tr}">${PICS.filter(x=>x.th===t.id).map(x=>`<option value="${x.id}">${x.tr} · ${x.en}</option>`).join('')}</optgroup>`).join('');{const l=lastPainted();if(l&&$('prSel').querySelector(`option[value="${l}"]`))$('prSel').value=l}
}
$('pProfs').addEventListener('click',e=>{const b=e.target.closest('.pr');if(!b||b.dataset.pid===pid)return;load(b.dataset.pid);SFX.ok();toast(`${prof().name||'Profil'} seçildi`);renderParent()});
$('pAdd').onclick=()=>openSetup('new');$('pEdit').onclick=()=>openSetup('edit');
let delArm=false;
$('pDel').onclick=()=>{if(profiles.length<2)return;if(!delArm){delArm=true;$('pDel').textContent='Emin misiniz? Tekrar dokunun';setTimeout(()=>{delArm=false;$('pDel').textContent='Bu profili sil'},4000);return}
  gnPurge(pid);try{localStorage.removeItem(ML_KEY());localStorage.removeItem('bds_p_'+pid);localStorage.removeItem('bds_g_'+pid)}catch(e){}profiles=profiles.filter(x=>x.id!==pid);S.set('profiles',profiles);delArm=false;$('pDel').textContent='Bu profili sil';load(profiles[0].id);renderParent()};
$('pAge').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;prof().age=+b.dataset.a;S.set('profiles',profiles);applyAgeLimit();renderParent()});
$('seg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!b.dataset.m)return;P.limit=+b.dataset.m;P.limitCustom=P.limit!==AGE_LIMIT[age()];save();renderParent()});
$('pSfx').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sfxOn=b.dataset.s==='1';S.set('sfx',sfxOn);renderParent();SFX.ok()});
$('pMic').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;micOn=b.dataset.mc==='1';S.set('mic',micOn);renderParent()});
$('pCard').onclick=()=>{SFX.tap();wkCardOpen()};
$('pCopy').onclick=()=>{const p=prof(),w=week(),words=[...new Set(w.flatMap(d=>d.v.words))].map(byId).filter(Boolean);
  const miss=Object.entries(P.miss).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([id])=>byId(id)).filter(Boolean);
  copyText(`Boya Duy Söyle · ${p.name||'Çocuğum'} · son 7 gün\nToplam süre: ${Math.round(w.reduce((s,d)=>s+d.v.sec,0)/60)} dk\nKazanılan oyun: ${w.reduce((s,d)=>s+d.v.wins,0)}\nBoyanan resim: ${SAYAC.resimHafta(0)}\nÇizim: ${w.reduce((s,d)=>s+d.v.drw,0)} · Şarkı/hikâye: ${w.reduce((s,d)=>s+d.v.lis,0)}\nYeni kelimeler: ${words.map(x=>`${x.en} (${x.tr})`).join(', ')||'-'}\nTekrar edilecekler: ${miss.map(x=>`${x.en} (${x.tr})`).join(', ')||'-'}`)};

$('tPrint').onclick=()=>{const t=THEMES.find(x=>x.id===$('tTheme').value),items=PICS.filter(x=>x.th===t.id);SFX.tap();
  outOpen({title:'Çalışma kağıdı',name:`calisma-${t.id}.png`,text:`${t.en} / ${t.tr}\n`+items.map(x=>`${x.en} - ${x.tr}`).join('\n'),svg:outSheet(t),html:`<h1 style="margin:4mm 0">${t.en} · ${t.tr}</h1><p>Adı: ______________________</p><div class="ws">${items.map(x=>`<div>${svgOf(x)}<div class="trc">${x.en}</div><div>${x.tr}</div></div>`).join('')}</div>`})};
$('prBtn').onclick=()=>{const x=byId($('prSel').value);if(!x)return;SFX.tap();outOpen({title:'Tek sayfa',name:`boyama-${x.id}.png`,text:`${x.en} · ${x.tr}`,...outOne(x,false)})};
$('prPh').onclick=()=>DB.get('phl|'+pid).then(u=>{if(!u){toast('Henüz fotoğraftan boyama yapılmadı');return}SFX.tap();outOpen({title:'Fotoğrafın boyama sayfası',name:'foto-boyama.png',text:'Fotoğrafımı boyuyorum',...outPhoto(u)})}).catch(()=>toast('Boyama sayfası bulunamadı'));
$('prBtn2').onclick=()=>{const x=byId($('prSel').value);if(!x)return;SFX.tap();outOpen({title:'Boyanmış hali',name:`boyanmis-${x.id}.png`,text:`${x.en} · ${x.tr}`,...outOne(x,true)})};
// ---- Öğretmen çıktıları: her çıktı için Yazdır / Resim olarak indir / Paylaş (A4 oranlı görsel) ----

// =============== ebeveyn hatırlatması: mağaza sürümünde yerel bildirim, web'de takvime ekle ===============
const REM_TXT='Bugün ne öğrendi? Ebeveyn panelinde bu akşamın sorusu sizi bekliyor.';
async function remApply(){if(!LN)return false;try{await LN.cancel({notifications:[{id:7}]})}catch(e){}if(!UI.rem)return true;
  try{const p=await LN.requestPermissions();if(p&&p.display&&p.display!=='granted'){toast('Bildirim izni verilmedi');return false}
    const [h,m]=UI.rem.split(':').map(Number);await LN.schedule({notifications:[{id:7,title:'Boya Duy Söyle',body:REM_TXT,schedule:{on:{hour:h,minute:m},allowWhileIdle:true}}]});return true}catch(e){return false}}
// ---- haftalık veli raporu ----
function renderWeekAll(){renderWeek();renderSkills();renderPlanEd()}
function renderPlanEd(){const el=$('pPlan');if(!el||!P)return;const g=(prof()||{}).g,G=P.goals||[],I=P.ints||[];
  el.innerHTML=`<h3>Öğrenme planı</h3><p class="small" style="margin:0 0 6px">Ana sayfadaki "Senin için" rafı bu seçimlere göre hazırlanır.</p><label class="f">Hedefler</label><div class="pl-c">${GOALS.map(([id,t])=>`<button data-pg="${id}" class="${G.includes(id)?'sel':''}" aria-pressed="${G.includes(id)}">${t}</button>`).join('')}</div><label class="f">İlgi alanları</label><div class="pl-c">${INTS.map(x=>`<button data-pi="${x[0]}" class="${I.includes(x[0])?'sel':''}" aria-pressed="${I.includes(x[0])}">${intLabel(x)}</button>`).join('')}</div>`}
$('pPlan').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!P)return;SFX.tap();if(b.dataset.pg)P.goals=tog(P.goals||[],b.dataset.pg);else if(b.dataset.pi)P.ints=tog(P.ints||[],b.dataset.pi);else return;save();renderPlanEd()});
// ---- Haftalık Gelişim Kartı: tamamen cihazda (Canvas) üretilen paylaşılabilir PNG; fotoğraf, soyad, yaş yok ----
// Türkçe ilgi eki: Ela → Ela'nın, Can → Can'ın, Ömer → Ömer'in, Duru → Duru'nun
const trGen=n=>{const v=(n.toLocaleLowerCase('tr').match(/[aıoueiöü]/g)||['e']).pop(),k=/[aıoueiöü]$/.test(n.toLocaleLowerCase('tr'))?'n':'',m={a:'ı',ı:'ı',o:'u',u:'u',e:'i',i:'i',ö:'ü',ü:'ü'}[v];return `${n}'${k}${m}n`};
function wkCardData(){const r=weekReport(),a=weekRange(0),from=Date.now()-7*864e5;
  const tl=a.reduce((s,d)=>s+(d.tl||0),0);
  return {words:r.words.length,ws:r.words.map(byId).filter(p=>p&&p.th!=='numbers').slice(0,6),draw:r.col,tales:tl,days:r.days}}
const svgImg=svg=>new Promise(res=>{const im=new Image();const s=new XMLSerializer().serializeToString(new DOMParser().parseFromString(svg,'image/svg+xml').documentElement);
  im.onload=()=>res(im);im.onerror=()=>res(null);im.src=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}))});
const picSvg=p=>{const d=document.createElement('div');d.innerHTML=svgOf(p);paintWith(d,defaultFill(p));const s=d.querySelector('svg');s.setAttribute('xmlns','http://www.w3.org/2000/svg');return s.outerHTML};
async function wkCardMake(o={}){const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),F='Fredoka,"Trebuchet MS",sans-serif',D=wkCardData();
  try{await Promise.all(['500 40px Fredoka','700 40px Fredoka'].map(f=>document.fonts.load(f)))}catch(e){}
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#fff4d1');g.addColorStop(.55,'#e3f4ff');g.addColorStop(1,'#ffe3ef');x.fillStyle=g;x.fillRect(0,0,W,H);
  // yumuşak süs: noktalar ve güneş
  x.fillStyle='#ffd54f';x.beginPath();x.arc(W-120,130,70,0,7);x.fill();[[90,220,'#a5d6a7'],[160,1180,'#f8bbd0'],[960,1080,'#b3e5fc'],[880,330,'#ffe082']].forEach(([a,b2,col])=>{x.fillStyle=col;x.beginPath();x.arc(a,b2,26,0,7);x.fill()});
  const rr=(X,Y,w,h,r,fill,st)=>{x.beginPath();if(x.roundRect)x.roundRect(X,Y,w,h,r);else x.rect(X,Y,w,h);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=6;x.stroke()}};
  x.textAlign='center';x.fillStyle='#1d2a6b';x.font=`600 44px ${F}`;x.fillText('Boya · Duy · Söyle',W/2,120);
  const nm=o.name===false?'':cardName();x.font=`700 76px ${F}`;x.fillText(nm?`${trGen(nm)} haftası`:'Küçük ressamımızın haftası',W/2,230);
  const bear=byId('bear')||PICS[0],bi=await svgImg(picSvg(bear));if(bi)x.drawImage(bi,70,1040,230,230);
  const M=myMascot();if(M){const mi=await svgImg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">${mascotSvg(M)}</svg>`);if(mi)x.drawImage(mi,W-300,1040,230,230)}
  // üç büyük sayı
  const st=[[D.words,'yeni İngilizce','kelime','#43a047'],[D.draw,'çizim ve','boyama','#1e88e5'],[D.tales,'masal','','#e53935']];
  st.forEach(([n,a1,a2,col],i)=>{const X=70+i*320,Y=300;rr(X,Y,300,300,40,'#fff','#1d2a6b');x.fillStyle=col;x.font=`700 130px ${F}`;x.fillText(String(n),X+150,Y+160);x.fillStyle='#1d2a6b';x.font=`500 38px ${F}`;x.fillText(a1,X+150,Y+225);if(a2)x.fillText(a2,X+150,Y+268)});
  // kelimeler
  x.fillStyle='#1d2a6b';
  if(D.ws.length){x.font=`600 44px ${F}`;x.fillText('Bu hafta tanıştığı kelimeler',W/2,690);
    const n=D.ws.length,cw=150,gap=18,row=Math.min(n,3),Y0=730;
    for(let i=0;i<n;i++){const r2=Math.floor(i/3),k=i%3,inRow=Math.min(3,n-r2*3),X=W/2-(inRow*cw+(inRow-1)*gap)/2+k*(cw+gap),Y=Y0+r2*150;
      rr(X,Y,cw,135,28,'#fff','#1d2a6b');const im=await svgImg(picSvg(D.ws[i]));if(im)x.drawImage(im,X+35,Y+6,80,80);x.fillStyle='#1d2a6b';x.font=`600 32px ${F}`;x.fillText(D.ws[i].en,X+cw/2,Y+120)}}
  else{x.font=`600 48px ${F}`;x.fillText(D.days?'Harika bir hafta oldu!':'Bu hafta birlikte başlayalım!',W/2,780);x.font=`500 38px ${F}`;x.fillText('Her gün 10 dakika boyamak yeter.',W/2,845)}
  const end=new Date(),st0=new Date(Date.now()-6*864e5),fm=d=>d.toLocaleDateString('tr-TR',{day:'numeric',month:'long'});
  x.fillStyle='#4a5590';x.font=`500 34px ${F}`;x.fillText(`${fm(st0)} – ${fm(end)}`,W/2,1110);x.font=`500 30px ${F}`;x.fillText('reklamsız · çevrimdışı · çocuk dostu',W/2,1160);
  return c}
async function wkCardOpen(){let name=true;const draw=async()=>{const c=await wkCardMake({name});const url=c.toDataURL('image/png');
    $('jrBox').innerHTML=`<h2>Haftalık gelişim kartı</h2><img class="fam-img" id="wkImg" src="${url}" alt="Haftalık gelişim kartı"><label class="wk-nm"><input type="checkbox" id="wkNm"${name?' checked':''}${cardName()?'':' disabled'}> İsim görünsün</label><p class="small">Kart bu telefonda hazırlandı; hiçbir yere gönderilmedi. Fotoğraf, soyad ya da yaş içermez.</p><div class="tools"><button class="btn" id="wkX">Kapat</button><button class="btn big" id="wkGo">Paylaş / kaydet</button></div>`;
    $('jrDlg').classList.add('on');$('wkX').onclick=()=>$('jrDlg').classList.remove('on');$('wkNm').onchange=e=>{name=e.target.checked;draw()};
    $('wkGo').onclick=()=>new Promise(res=>c.toBlob(res,'image/png')).then(async bl=>{const fn=`haftalik-kart-${dk()}.png`;try{const f=new File([bl],fn,{type:'image/png'});
      if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Boya Duy Söyle · haftalık kart'});return}}catch(e){if(e&&e.name==='AbortError')return}
      const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=fn;document.body.appendChild(a);a.click();a.remove();toast('Kart indirildi')})};
  await draw()}
function renderWeek(){const el=$('pWk');if(!el||!P)return;const r=weekReport(),d=r.min-r.pmin,ws=r.words.map(byId).filter(Boolean).slice(0,10);
  el.innerHTML=`<h3>Haftalık rapor</h3><p style="margin:2px 0 8px"><b>${esc(weekText())}</b></p>
  <div class="wk-g"><div><b>${r.min} dk</b><span>bu hafta${r.pmin||r.min?` · geçen hafta ${r.pmin} dk`:''}${d?` <em class="${d>0?'up':'dn'}">${d>0?'▲':'▼'} ${Math.abs(d)}</em>`:''}</span></div><div><b>${r.words.length}</b><span>yeni kelime${r.pw?` · geçen hafta ${r.pw}`:''}</span></div><div><b>${r.col}</b><span>boyanan resim</span></div><div><b>${r.pr}</b><span>kelimeyi kusursuz söyledi</span></div></div>
  ${ws.length?`<p class="small" style="margin:8px 0 4px">Bu hafta tanıştığı kelimeler:</p><div class="wk-w">${ws.map(p=>`<span lang="en">${esc(p.en)}</span>`).join('')}</div>`:''}
  ${wkLoopHtml()}
  <div class="tools" style="justify-content:flex-start"><button class="btn sm" id="wkShare">Raporu paylaş</button><button class="btn sm" id="wkCard">🖼️ Görsel kart</button>${wkCardIds().length?'<button class="btn sm" id="wkWords">🖨️ Kelime kartları</button>':''}</div>`;
  $('wkShare').onclick=async()=>{const t=`Boya Duy Söyle · haftalık rapor\n${weekText()}\nSüre: ${r.min} dk · Boyanan resim: ${r.col}${ws.length?'\nKelimeler: '+ws.map(p=>p.en).join(', '):''}`;try{if(navigator.share){await navigator.share({text:t});return}}catch(e){}copyText(t)};
  $('wkCard').onclick=()=>{SFX.tap();wkCardOpen()};
  if($('wkWords'))$('wkWords').onclick=()=>{SFX.tap();wkWordsOpen()};
  P.wkSeen=wkKey();save();const L=$('toParent');if(L)L.classList.remove('dot')}
function renderRem(){$('sWk').innerHTML=`<span style="min-width:7.5em">Haftalık rapor</span><button data-wk="1"${UI.wk?' class="sel"':''}>Açık</button><button data-wk="0"${UI.wk?'':' class="sel"'}>Kapalı</button>`;
  $('sWkD').textContent=LN?'Açıkken her pazar 19:00\'da size haftanın kısa özeti bildirim olarak gelir.':'Her pazar ve pazartesi ebeveyn panelinde haftalık rapor kartı hazır olur; kilit simgesinde küçük bir nokta görünür. (Bildirim, telefon uygulamasında gelir.)';segHtml('sRem',[['','Kapalı'],['17:30','17:30'],['18:30','18:30'],['19:30','19:30']],UI.rem||'','rm');
  $('sRemD').textContent=LN?'Telefonunuza her gün seçtiğiniz saatte tek bir nazik bildirim gelir; çocuğa değil, size. Ödül ya da baskı içermez.':'Web sürümü kapalıyken bildirim gönderemez. "Takvime ekle" ile telefonunuzun takviminde her gün aynı saatte bir hatırlatıcı oluşturabilirsiniz.';
  $('sIcs').hidden=!!LN||!UI.rem}
$('sWk').addEventListener('click',e=>{const b=e.target.closest('[data-wk]');if(!b)return;e.stopPropagation();UI.wk=b.dataset.wk==='1';saveUI();SFX.tap();renderRem();if(LN)wkApply(true).then(()=>{if(UI.wk)toast('Haftalık rapor her pazar 19:00\'da gelecek')})});
$('sRem').addEventListener('click',async e=>{const b=e.target.closest('[data-rm]');if(!b)return;e.stopPropagation();UI.rem=b.dataset.rm;saveUI();SFX.tap();renderRem();if(LN&&await remApply()&&UI.rem)toast(`Her gün ${UI.rem}'da hatırlatılacak`)});
$('sIcs').onclick=()=>{const [h,m]=(UI.rem||'18:30').split(':'),d=new Date(),p=n=>String(n).padStart(2,'0'),st=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${h}${m}00`,now=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Boya Duy Soyle//TR','BEGIN:VEVENT','UID:hatirlatma-'+Date.now()+'@boyaduysoyle','DTSTAMP:'+now,'DTSTART:'+st,'DURATION:PT10M','RRULE:FREQ=DAILY','SUMMARY:Boya Duy Söyle: bu akşamın sorusu','DESCRIPTION:'+REM_TXT,'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:'+REM_TXT,'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const u=URL.createObjectURL(new Blob([ics],{type:'text/calendar'})),a=document.createElement('a');a.href=u;a.download='boya-duy-soyle-hatirlatma.ics';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('Takvim dosyası indirildi; açıp kaydedin')};


