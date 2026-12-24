// atolye8.js — Sprint 8: Kasaba Atölyeleri'nin "Sağlık ve doğa" rafı (atolye7.js'in #at7 ekranına BDS_AT7.addRoom ile eklenir).
// Görseller Studio S16–S17 (atolye8-svg.js, gecikmeli; tools/atolye8.mjs).
//  · Geri Dönüşüm Parkı: atığı doğru kutuya (3–4 yaş 2 kutu, 5–7 yaş 5); park temizlendikçe çiçek açar; sonunda ev görevi (öneri A → ebeveyn işaretler → İyilik Ağacı'na yaprak)
//  · Trafik: ışık çocuk dokununca değişir (süre yok); yeşilde "Go!", kırmızıda "Stop!"; yanlışta nazik açıklama
//  · Minik Mühendis: blokları ekle, sürükle; dişli ve türbin döner; yapı Sanat Duvarı'na kaydedilir (serbest oyun, yanlış yok)
//  · Minik Doktor: oyuncak ayıya ateş ölçer, stetoskop, diş aynası, yara bandı + Beş Duyu (hangi organla?)
//  · Sağlıklı Gün: bugün yaptıklarını işaretle (seri / eksik gün yok); diş fırçalarken 20 sn tekerleme (öneri B, bitmese de olur)
// Ebeveyn (Plan sekmesi): Aile aferin kartı (bu hafta işaretlenen alışkanlıklar) + ev görevi onayı.
(function(){
  const A7=window.BDS_AT7;if(!A7||typeof P==='undefined')return;const H=A7.h;
  let sP=null;const load=()=>window.BDS_AT8_SVG?Promise.resolve():(sP=sP||new Promise((ok,no)=>{const s=document.createElement('script');s.src='atolye8-svg.js';s.onload=ok;s.onerror=()=>{sP=null;no()};document.head.appendChild(s)}));
  const art=H.art,bg=H.bg,sh=H.sh,$a=id=>document.getElementById(id),body=H.body;
  const st=()=>{const s=A7.st();s.at8=s.at8||{rut:{},ev:null};return s.at8};
  let S=null;
  const room=(k,i,tr,en,open)=>A7.addRoom({k,i,tr,en,open:()=>{load().then(()=>{S=null;open()})},load});
  const back=`<button class="a7-b" data-a7="menu">${qBtn('🏘️','Atölyeler')}</button>`;
  // ---------- 1) Geri Dönüşüm Parkı ----------
  const BINS=[['paper','#2F6FB8','kâğıt','paper'],['plastic','#C99A00','plastik','plastic'],['glass','#2e7d32','cam','glass'],['metal','#6b6a85','metal','metal'],['compost','#8B5A2B','organik','compost']];
  const TRASH=[['r_paper','paper','newspaper','gazete'],['r_cardboard','paper','cardboard box','karton kutu'],['r_plastic','plastic','plastic bottle','plastik şişe'],['r_glass','glass','glass jar','cam kavanoz'],['r_metal','metal','tin can','metal kutu'],['r_compost','compost','apple core','elma artığı']];
  function geri(){H.title('Geri Dönüşüm Parkı');S={k:'geri',left:sh(TRASH),done:0,tries:0};
    body().innerHTML=`<div class="a7-stage a8-park" id="a8Park" style="--c:0">${bg('s_park')}<span class="a8-dirt" aria-hidden="true"></span><span class="a7-ch a7-chL">${art('c_umi_eco')}</span><span class="a8-flw" aria-hidden="true">🌼🌷🌻🌸🌼🌷</span>
      <div class="a7-item a8-tr" id="a8Item"></div></div><div class="a8-bins" id="a8Bins"></div><div class="a7-row">${back}</div>`;gNext()}
  function gNext(){const it=S.left[S.done];if(!it)return gEnd();S.tries=0;$a('a8Item').innerHTML=art(it[0]);
    const bins=young()?sh([BINS.find(b=>b[0]===it[1])].concat(sh(BINS.filter(b=>b[0]!==it[1])).slice(0,1))):BINS;
    $a('a8Bins').innerHTML=bins.map(b=>`<button class="a8-bin${b[0]==='plastic'?' a8-dark':''}" data-gb="${b[0]}" style="--b:${b[1]}" aria-label="${b[2]} kutusu"><span class="a8-lid" aria-hidden="true">♻️</span><b>${cap(b[2])}</b><small lang="en">${b[3]}</small></button>`).join('');
    guide(`Where does the ${it[2]} go?`,`${cap(it[3])} hangi kutuya gider?`)}
  function gPick(k){if(!S||S.k!=='geri')return;const it=S.left[S.done],b=document.querySelector(`[data-gb="${k}"]`);
    if(k===it[1]){SFX.ok();S.done++;$a('a8Park').style.setProperty('--c',S.done/TRASH.length);b.classList.add('a8-gulp');const bn=BINS.find(x=>x[0]===k);
      guide(`Yes! ${cap(bn[3])} bin!`,`Evet! ${cap(it[3])} ${bn[2]} kutusuna!`);try{H.hw(it[2],it[3],'geri',it[0]);H.hw('recycle','geri dönüştür','geri')}catch(e){}setTimeout(gNext,1100)}
    else{SFX.tap();S.tries++;b.classList.add('dim');const bn=BINS.find(x=>x[0]===it[1]);guide(`Hmm, try another bin!`,S.tries>1?`${cap(it[3])} ${bn[2]} kutusuna gider.`:'Hımm, başka bir kutu deneyelim!');
      if(S.tries>1){const r=document.querySelector(`[data-gb="${it[1]}"]`);if(r)r.classList.add('a7-glow')}}}
  function gEnd(){SFX.win();guide('The park is clean! Thank you, eco hero!','Park tertemiz oldu! Teşekkürler doğa kahramanı!');try{celebrate(()=>{})}catch(e){}
    const first=H.badge('geri');const s=st();s.ev={d:dk(),done:0};save();$a('a8Bins').innerHTML='';
    body().insertAdjacentHTML('beforeend',`<section class="ks-card a8-ev" id="a8Ev"><span class="a8-evi">${art('r_plastic')}</span><div><b>Evde görev</b><p>Evde bir şişeyi geri dönüşüme at! <span lang="en">Recycle a bottle at home!</span></p><small>Ailen yapınca İyilik Ağacı'na yaprak gelir.</small></div></section>`);
    H.done(first?'m_eco':'','Doğa koruyucusu','Eco guardian','geri',()=>geri())}
  // ---------- 2) Trafik ----------
  function trafik(){H.title('Trafik');S={k:'trafik',light:'red',n:0};
    body().innerHTML=`<div class="a7-stage a8-cross">${bg('s_cross')}<span class="a7-ch a7-chR">${art('c_babi_traffic')}</span><span class="a8-kid" id="a8Kid" aria-hidden="true">🚶</span>
      <button class="a8-light red" id="a8Light" data-tl="1" aria-label="Işığı değiştir"><i class="r"></i><i class="g"></i></button></div>
      <div class="a7-row a8-sg"><button class="a8-stop" data-ts="stop">${qBtn('✋','Dur · Stop')}</button><button class="a8-go" data-ts="go">${qBtn('🚶','Geç · Go')}</button></div>
      <div class="a7-grid a8-words">${[['bicycle','bicycle','bisiklet'],['ebus','electric bus','elektrikli otobüs'],['crosswalk','crosswalk','yaya geçidi']].map(w=>`<button class="a7-pick" data-tw="${w[0]}" aria-label="${w[2]}">${art(w[0])}<b>${cap(w[2])}</b><small lang="en">${w[1]}</small></button>`).join('')}</div><div class="a7-row">${back}</div>`;
    guide('Red means stop. Green means go!','Kırmızı ışıkta dur, yeşil ışıkta geç! Işığa dokun, değişsin.')}
  function tLight(){S.light=S.light==='red'?'green':'red';const l=$a('a8Light');l.className='a8-light '+S.light;SFX.tap();guide(S.light==='red'?'Red light!':'Green light!',S.light==='red'?'Kırmızı ışık!':'Yeşil ışık!')}
  function tAct(a){if(!S||S.k!=='trafik')return;const ok=(a==='go'&&S.light==='green')||(a==='stop'&&S.light==='red');
    if(ok){SFX.ok();if(a==='go'){const k=$a('a8Kid');k.classList.remove('walk');void k.offsetWidth;k.classList.add('walk');guide('Look left, look right... Go!','Sola bak, sağa bak... Geç!')}else guide('Good! Stop and wait.','Aferin! Durduk, yeşili bekliyoruz.');
      try{H.hw(a,a==='go'?'geç':'dur','trafik')}catch(e){}S.n++;if(S.n===4){const first=H.badge('trafik');setTimeout(()=>H.done(first?'m_traffic':'','Trafik kaptanı','Traffic captain','trafik',()=>trafik()),1200)}}
    else{SFX.tap();guide(S.light==='red'?'Stop! The light is red.':'It is green. You can go!',S.light==='red'?'Dur! Işık kırmızı, yeşili bekleyelim.':'Işık yeşil, geçebiliriz!')}}
  // ---------- 3) Minik Mühendis ----------
  const BLK=[['b_arch','arch','kemer'],['b_bridge','bridge','köprü'],['b_gear','gear','dişli'],['b_windmill','wind turbine','rüzgâr türbini']];
  function muhendis(){H.title('Minik Mühendis');S={k:'muh',items:[]};
    body().innerHTML=`<div class="a7-stage a8-build" id="a8Build">${bg('s_build')}<span class="a7-ch a7-chL">${art('c_umi_eng')}</span></div>
      <div class="a8-pal">${BLK.map(b=>`<button class="a7-tool" data-bk="${b[0]}" aria-label="${b[2]}">${art(b[0])}<b>${cap(b[2])}</b></button>`).join('')}</div>
      <div class="a7-row"><button class="a7-b" id="a8Save">${qBtn('🖼️','Duvara as')}</button><button class="a7-b" id="a8Clear">${qBtn('🧹','Temizle')}</button>${back}</div>`;
    guide('Build something amazing!','Bir şey inşa edelim! Bir bloğa dokun.');bBind()}
  function bAdd(k){if(S.items.length>=12){guide('Wow, a big build!','Kocaman bir yapı oldu!');return}const b=BLK.find(x=>x[0]===k),i=S.items.length;S.items.push({k,x:30+(i%4)*14,y:40+Math.floor(i/4)*16});SFX.pop();
    $a('a8Build').insertAdjacentHTML('beforeend',`<button class="a8-pc${/gear|windmill/.test(k)?' spin':''}" data-pi="${i}" style="left:${S.items[i].x}%;top:${S.items[i].y}%" aria-label="${b[2]}">${art(k)}</button>`);
    guide(cap(b[1])+'!',cap(b[2])+'!');try{H.hw(b[1],b[2],'muhendis',b[0])}catch(e){}}
  function bBind(){const st=$a('a8Build');let d=null;
    st.addEventListener('pointerdown',e=>{const b=e.target.closest('.a8-pc');if(!b)return;e.preventDefault();d={i:+b.dataset.pi,b,m:false,sx:e.clientX,sy:e.clientY};try{b.setPointerCapture(e.pointerId)}catch(_){}});
    st.addEventListener('pointermove',e=>{if(!d)return;if(Math.hypot(e.clientX-d.sx,e.clientY-d.sy)>6)d.m=true;if(!d.m)return;const r=st.getBoundingClientRect(),it=S.items[d.i];
      it.x=Math.max(4,Math.min(96,(e.clientX-r.left)/r.width*100));it.y=Math.max(8,Math.min(92,(e.clientY-r.top)/r.height*100));d.b.style.left=it.x+'%';d.b.style.top=it.y+'%'});
    const up=()=>{if(!d)return;const D=d;d=null;if(!D.m&&/gear|windmill/.test(S.items[D.i].k)){D.b.classList.toggle('fast');SFX.pop();guide(/gear/.test(S.items[D.i].k)?'Spin the gear!':'The wind turbine spins!',/gear/.test(S.items[D.i].k)?'Dişli dönüyor!':'Türbin rüzgârla dönüyor!')}};
    st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up)}
  async function bSave(){if(!S||!S.items.length){guide('Add some blocks first!','Önce birkaç blok ekleyelim!');return}
    const W=800,Hh=450,strip=x=>String(x).replace(/^<svg [^>]*?(viewBox="[^"]+")[^>]*>/,'').replace(/<\/svg>\s*$/,''),vb=x=>(String(x).match(/viewBox="([^"]+)"/)||[,'0 0 100 100'])[1];
    const parts=[`<svg x="0" y="0" width="${W}" height="${Hh}" viewBox="${vb(window.BDS_AT8_SVG.s_build)}" preserveAspectRatio="xMidYMid slice">${strip(window.BDS_AT8_SVG.s_build)}</svg>`].concat(S.items.map(it=>{const s=window.BDS_AT8_SVG[it.k],w=130;return `<svg x="${it.x/100*W-w/2}" y="${it.y/100*Hh-w/2}" width="${w}" height="${w}" viewBox="${vb(s)}">${strip(s)}</svg>`}));
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}">${parts.join('')}</svg>`;
    try{const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();const c=document.createElement('canvas');c.width=W;c.height=Hh;c.getContext('2d').drawImage(im,0,0,W,Hh);
      addDiary(c.toDataURL('image/png'),{w:'my build',build:1});const first=H.badge('muhendis');SFX.win();guide('Great build! It is on your art wall.','Harika bir yapı! Sanat Duvarına astık.');
      H.done(first?'b_gear':'','Minik mühendis','Little engineer','muhendis',()=>muhendis())}catch(e){guide('Oops!','Kaydedemedik, bir daha deneyelim.')}}
  // ---------- 4) Minik Doktor + Beş Duyu ----------
  const DT=[['d_thermo','Check the temperature!','Ateşine bakalım!','thermometer','ateş ölçer'],['d_steth','Listen... thump, thump!','Kalbini dinleyelim: küt küt!','stethoscope','stetoskop'],
    ['d_mirror','Open wide! Say aaah!','Ağzını aç, aaa de!','mirror','diş aynası'],['d_bandage','A happy bandage!','Gülen yara bandı!','bandage','yara bandı']];
  function doktor(){H.title('Minik Doktor');S={k:'doc',done:{}};
    body().innerHTML=`<div class="a7-row a7-tabs a8-tabs"><button class="a7-b on" data-dt="doc">${qBtn('🩺','Doktor')}</button><button class="a7-b" data-dt="sense">${qBtn('👀','Beş Duyu')}</button>${back}</div><div id="a8D"></div>`;dDoc()}
  function dDoc(){S={k:'doc',done:{}};$a('a8D').innerHTML=`<div class="a7-stage">${bg('s_clinic')}<span class="a7-ch a7-chR">${art('c_umi_doc')}</span><div class="a7-pet sad a8-teddy" id="a8Pat"><span aria-hidden="true">🧸</span><i class="a7-mood" aria-hidden="true">🤒</i></div>
      <div class="a7-bub"><b lang="en">Teddy feels sick.</b><small>Oyuncak ayı hasta. Ona bakalım!</small></div></div>
      <div class="a7-tools">${DT.map(t=>`<button class="a7-tool" data-dk="${t[0]}" aria-label="${t[4]}">${art(t[0])}<b>${cap(t[4])}</b></button>`).join('')}</div>`;
    guide('Teddy feels sick. Can you help, doctor?','Oyuncak ayı hasta. Ona yardım eder misin doktor?')}
  function dTool(k){if(!S||S.k!=='doc'||S.done[k])return;const t=DT.find(x=>x[0]===k);S.done[k]=1;SFX.pop();guide(t[1],t[2]);try{H.hw(t[3],t[4],'doktor',t[0])}catch(e){}
    document.querySelector(`[data-dk="${k}"]`).classList.add('done');const p=$a('a8Pat');p.classList.remove('a7-wig');void p.offsetWidth;p.classList.add('a7-wig');p.style.setProperty('--h',Object.keys(S.done).length/4);
    if(Object.keys(S.done).length===4)setTimeout(()=>{p.classList.remove('sad');p.querySelector('.a7-mood').textContent='😊';SFX.win();guide('Teddy feels better now!','Oyuncak ayı iyileşti! Teşekkürler doktor!');
      const first=H.badge('doktor');try{celebrate(()=>{})}catch(e){}setTimeout(()=>H.done(first?'m_doctor':'','Minik doktor','Mini doctor','doktor',()=>doktor()),900)},700)}
  const SEN=[['se_eye','see','görmek','eyes','gözler'],['se_ear','hear','duymak','ears','kulaklar'],['se_nose','smell','koklamak','nose','burun'],['se_mouth','taste','tatmak','mouth','ağız'],['se_hand','touch','dokunmak','hands','eller']];
  function dSense(){S={k:'sense',q:0,order:sh(SEN)};sQ()}
  function sQ(){const a=S.order[S.q];S.tries=0;const opts=young()?sh([a].concat(sh(SEN.filter(x=>x!==a)).slice(0,1))):SEN;
    $a('a8D').innerHTML=`<div class="a7-stage a7-short">${bg('s_senses')}<div class="a7-bub"><b lang="en">What do we use to ${a[1]}?</b><small>Ne ile ${a[2].replace(/mak$|mek$/,'rız')}? </small></div></div>
      <div class="a7-stars">${SEN.map((_,i)=>`<span class="${i<S.q?'on':''}">⭐</span>`).join('')}</div>
      <div class="a7-grid a7-seas">${opts.map(o=>`<button class="a7-pick" data-sn="${o[0]}" aria-label="${o[4]}">${art(o[0])}<b>${cap(o[4])}</b><small lang="en">${o[3]}</small></button>`).join('')}</div>`;
    guide(`What do we use to ${a[1]}?`,`Ne ile ${a[2].replace(/mak$|mek$/,'rız')}?`)}
  function sPick(k){if(!S||S.k!=='sense')return;const a=S.order[S.q],b=document.querySelector(`[data-sn="${k}"]`);
    if(k===a[0]){SFX.ok();guide(`Yes! We ${a[1]} with our ${a[3]}!`,`Evet! ${cap(a[4])} ile ${a[2].replace(/mak$|mek$/,'rız')}!`);try{H.hw(a[3],a[4],'duyu',a[0]);H.hw(a[1],a[2],'duyu',a[0])}catch(e){}S.q++;
      if(S.q>=SEN.length){const first=H.badge('duyu');setTimeout(()=>H.done(first?'m_doctor':'','Beş duyu kâşifi','Five senses explorer','doktor',()=>{doktor();setTimeout(dSense,30)}),1000)}else setTimeout(sQ,1300)}
    else{SFX.tap();b.classList.add('dim');S.tries++;guide('Try again!','Bir daha düşünelim!');if(S.tries>1){const r=document.querySelector(`[data-sn="${a[0]}"]`);if(r)r.classList.add('a7-glow')}}}
  // ---------- 5) Sağlıklı Gün ----------
  const HAB=[['h_hands','wash hands','el yıkama'],['h_teeth','brush teeth','diş fırçalama'],['h_water','drink water','su içme'],['h_fruit','eat fruit','meyve yeme'],['h_sleep','sleep early','erken uyku']];
  function saglik(){H.title('Sağlıklı Gün');S={k:'rut'};const s=st(),t=s.rut[dk()]||[];
    body().innerHTML=`<div class="a7-stage a7-short">${bg('s_routine')}<span class="a7-ch a7-chR">${art('c_babi_fruit')}</span><div class="a7-bub"><b lang="en">What did you do today?</b><small>Bugün neler yaptın? Dokun, işaretle.</small></div></div>
      <div class="a7-grid a8-hab">${HAB.map(h=>`<button class="a7-pick${t.includes(h[0])?' happy':''}" data-hb="${h[0]}" aria-pressed="${t.includes(h[0])}" aria-label="${h[2]}">${art(h[0])}<b>${cap(h[2])}</b><small lang="en">${h[1]}</small></button>`).join('')}</div>
      <div class="a7-row"><button class="a7-b" id="a8Brush">${qBtn('🪥','Fırçalama şarkısı')}</button>${back}</div>`;
    guide('What healthy things did you do today?','Bugün sağlıklı neler yaptın?')}
  function hTog(k){const s=st(),d=dk(),t=s.rut[d]=s.rut[d]||[];const i=t.indexOf(k),h=HAB.find(x=>x[0]===k);if(i>=0)t.splice(i,1);else{t.push(k);try{H.hw(h[1],h[2],'saglik',h[0])}catch(e){}}
    const ks=Object.keys(s.rut).sort();while(ks.length>14)delete s.rut[ks.shift()];save();const b=document.querySelector(`[data-hb="${k}"]`);b.classList.toggle('happy',i<0);b.setAttribute('aria-pressed',String(i<0));
    if(i<0){SFX.ok();guide(cap(h[1])+'! Well done!',`${cap(h[2])}! Aferin!`)}else SFX.tap();
    if(t.length===HAB.length&&i<0){const first=H.badge('saglik');setTimeout(()=>H.done(first?'m_healthy':'','Sağlıklı yıldız','Healthy star','saglik',()=>saglik()),900)}}
  let brT=null;
  function brush(){clearInterval(brT);S={k:'brush',n:20};body().innerHTML=`<div class="a7-stage">${bg('s_routine')}<div class="a7-pet a8-brusher" id="a8Br">${art('c_umi_teeth')}</div><div class="a7-bub"><b lang="en">Brush, brush, brush!</b><small>Fırçala, fırçala!</small></div></div>
      <div class="a8-sand" aria-hidden="true"><i id="a8Sand" style="width:0%"></i></div><div class="a7-row"><button class="a7-b" id="a8BrDone">${qBtn('✅','Bitti')}</button></div>`;
    guide('Brush, brush, brush your teeth! Up and down!','Fırçala fırçala, dişlerini fırçala! Aşağı yukarı!');let t=0;
    brT=setInterval(()=>{if(scr!=='at7'||!S||S.k!=='brush'){clearInterval(brT);return}t++;const w=$a('a8Sand');if(w)w.style.width=Math.min(100,t*5)+'%';if(t%5===0&&t<20)guide(['Up and down!','Round and round!','Front and back!'][t/5-1],['Aşağı yukarı!','Daire daire!','Önde arkada!'][t/5-1]);
      if(t>=20){clearInterval(brT);SFX.win();guide('Sparkly teeth! Well done!','Pırıl pırıl dişler! Aferin!')}},1000)}
  function brDone(){clearInterval(brT);const s=st(),d=dk(),t=s.rut[d]=s.rut[d]||[];if(!t.includes('h_teeth'))t.push('h_teeth');save();saglik()}
  // ---------- olaylar ----------
  $('at7').addEventListener('click',e=>{const t=e.target;let b;
    if((b=t.closest('[data-gb]')))return gPick(b.dataset.gb);
    if(t.closest('[data-tl]'))return tLight();if((b=t.closest('[data-ts]')))return tAct(b.dataset.ts);
    if((b=t.closest('[data-tw]'))){const w={bicycle:['bicycle','bisiklet'],ebus:['electric bus','elektrikli otobüs'],crosswalk:['crosswalk','yaya geçidi']}[b.dataset.tw];SFX.pop();guide(cap(w[0])+'!',cap(w[1])+'!');try{H.hw(w[0],w[1],'trafik')}catch(x){}return}
    if((b=t.closest('[data-bk]')))return bAdd(b.dataset.bk);if(t.closest('#a8Save'))return bSave();
    if(t.closest('#a8Clear')){SFX.tap();S.items=[];document.querySelectorAll('#a8Build .a8-pc').forEach(x=>x.remove());return}
    if((b=t.closest('[data-dt]'))){SFX.tap();document.querySelectorAll('[data-dt]').forEach(x=>x.classList.toggle('on',x===b));return b.dataset.dt==='sense'?dSense():dDoc()}
    if((b=t.closest('[data-dk]')))return dTool(b.dataset.dk);if((b=t.closest('[data-sn]')))return sPick(b.dataset.sn);
    if((b=t.closest('[data-hb]')))return hTog(b.dataset.hb);if(t.closest('#a8Brush')){SFX.tap();return brush()}if(t.closest('#a8BrDone')){SFX.tap();return brDone()}});
  room('geri','i_recycle','Geri Dönüşüm','Recycling',geri);room('trafik','i_traffic','Trafik','Traffic',trafik);room('muhendis','i_blocks','Minik Mühendis','Little engineer',muhendis);
  room('doktor','i_doctor','Minik Doktor','Mini doctor',doktor);room('saglik','i_routine','Sağlıklı Gün','Healthy day',saglik);
  [['geri','m_eco','Doğa koruyucusu'],['trafik','m_traffic','Trafik kaptanı'],['muhendis','b_gear','Minik mühendis'],['doktor','m_doctor','Minik doktor'],['duyu','se_eye','Beş duyu kâşifi'],['saglik','m_healthy','Sağlıklı yıldız']].forEach(b=>A7.addBadge(b));
  A7.addMilestone({n:320,k:'k_320',tr:'320 boyama kalkanı',en:'320 pictures'});A7.addMilestone({n:340,k:'k_340',tr:'340 boyama kalkanı',en:'340 pictures'});
  // ---------- ebeveyn: Plan sekmesinde aile aferin kartı + ev görevi ----------
  function parCard(){const pl=$('pPlan');if(!pl||!P)return;let c=$('pAferin');if(!c){pl.insertAdjacentHTML('beforebegin','<div class="card" id="pAferin" data-pt="plan"></div>');c=$('pAferin')}
    const s=st(),days=[];for(let i=6;i>=0;i--)days.push(dkOff(i));
    const cnt=HAB.map(h=>[h,days.filter(d=>(s.rut[d]||[]).includes(h[0])).length]);const ev=s.ev;
    c.innerHTML=`<h3><span class="a8-praise" aria-hidden="true">${art('i_praise')}</span>Aile aferin kartı</h3><p class="small" style="margin:0 0 8px">Çocuğunuzun bu hafta "Sağlıklı Gün"de işaretledikleri. Eksik gün sayılmaz; birlikte konuşup övün.</p>
      <ul class="a8-pl">${cnt.map(([h,n])=>`<li><b>${cap(h[2])}</b> <span lang="en">${h[1]}</span><i>${n?'⭐'.repeat(Math.min(7,n)):'–'}</i></li>`).join('')}</ul>
      ${ev?`<div class="a8-pev"><b>Ev görevi:</b> Bir şişeyi birlikte geri dönüşüme atın. ${ev.done?'<span class="a8-ok">✓ Yapıldı, İyilik Ağacı\'na yaprak eklendi</span>':'<button class="btn sm" id="pEvOk">Yaptık ✓</button>'}</div>`:''}`}
  document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#pEvOk'))return;const s=st();if(!s.ev||s.ev.done)return;s.ev.done=1;
    try{vtAdd('leaf','green','mission')}catch(x){save()}SFX.ok();parCard()});
  SHOW_HOOKS.push(id=>{if(id==='parent'){parCard();load().then(()=>{if($('pAferin'))parCard()}).catch(()=>{})}if(id!=='at7')clearInterval(brT)});
  window.BDS_AT8={load,get state(){return S},st};
})();
