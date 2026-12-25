// atolye16.js — Sprint 16 "Kasabada şenlik ve tamir" (tasarım seçimi kullanıcı tarafından Claude'a bırakıldı; 6 uzman gözüyle en sade ve sakin yol seçildi).
//  · Şenlik Meydanı: tepsideki eşyaya dokun → meydana gelir, parmakla taşı; davula dokun → ritim. 5–7 yaşta sayı görevleri ("Put 3 balloons!").
//    "Şenlik başlasın" → meydan resmi Sanat Duvarı'na asılır. Yanlış yok, süre yok.
//  · Oyuncak Tamiri: bozuk oyuncak tezgâha gelir; doğru aleti seç (iğne, tornavida, fırça). 3–4 yaş tek adım, 5–7 yaş iki adım.
//    Yanlış alette nazik açıklama, ikinci denemede doğru alet parlar. Tamir edilen oyuncak teşekkür eder; o oyuncak Kütüphane'de
//    "Teşekkürler dostum!" kitabıyla geri döner (BDS_EXTRA_BOOKS).
// Görseller Studio S20/S22 (atolye16-svg.js, gecikmeli; tools/atolye16.mjs). app.js adlarını doğrudan kullanır.
(function(){
  const A7=window.BDS_AT7;if(!A7||typeof P==='undefined')return;const H=A7.h;
  let sP=null;const load=()=>window.BDS_AT16_SVG?Promise.resolve():(sP=sP||new Promise((ok,no)=>{const s=document.createElement('script');s.src='atolye16-svg.js';s.onload=ok;s.onerror=()=>{sP=null;no()};document.head.appendChild(s)}));
  const art=H.art,bg=H.bg,sh=H.sh,body=H.body,$a=id=>document.getElementById(id);
  const st=()=>{if(!P)return {};P.at16=P.at16||{};const s=P.at16;s.fx=s.fx||[];s.sn=s.sn||0;return s};
  const gun=(k,en,tr,a)=>{try{window.BDS_GUN&&BDS_GUN.add(k,en,tr,a)}catch(e){}};
  let S=null;
  const room=(k,i,tr,en,open)=>A7.addRoom({k,i,tr,en,raf:'kesfet',open:()=>{load().then(()=>{S=null;open()}).catch(()=>{S=null;open()})},load});
  const back=`<button class="a7-b" data-a7="menu">${qBtn('🏘️','Atölyeler')}</button>`;

  // ---------- 1) Şenlik Meydanı ----------
  const IT=[['f_tent','tent','çadır'],['f_wheel','Ferris wheel','dönme dolap'],['f_balloon','balloons','balonlar'],['f_carousel','carousel','atlıkarınca'],['f_lantern','lantern','fener'],
    ['f_pinwheel','pinwheel','rüzgâr gülü'],['f_popcorn','popcorn','patlamış mısır'],['f_candy','cotton candy','pamuk şeker'],['f_cake','cake','pasta']];
  const TASK=[['f_balloon',3,'three','üç','balloons'],['f_lantern',2,'two','iki','lanterns'],['f_pinwheel',2,'two','iki','pinwheels'],['f_tent',2,'two','iki','tents']];
  const MAX=12;
  function senlik(){H.title('Şenlik Meydanı');const y=young();S={k:'senlik',items:[],beat:0,task:null,tdone:0,L:y?IT.slice(0,6):IT};
    body().innerHTML=`<div class="a7-stage a16-sq" id="a16Sq">${bg('s_square')}<span class="a16-conf" aria-hidden="true"></span><span class="a7-ch a7-chR a16-host">${art('c_umi_host')}</span></div>
      <div class="a16-task" id="a16Task" aria-live="polite"></div>
      <div class="a16-tray" id="a16Tray">${S.L.map(x=>`<button class="a16-it" data-sq="${x[0]}" aria-label="${esc(cap(x[2]))}">${art(x[0])}<b>${esc(cap(x[2]))}</b></button>`).join('')}</div>
      <div class="a7-row"><button class="a16-drum" id="a16Drum" aria-label="Davul çal">${art('f_drum')}</button><button class="a7-b" id="a16Go" disabled>${qBtn('🎉','Şenlik başlasın')}</button><button class="a7-b" id="a16Clr">${qBtn('🧹','Temizle')}</button>${back}</div>`;
    guide('Let us make a carnival! Tap a toy to put it in the square.','Haydi şenlik kuralım! Meydana koymak için bir eşyaya dokun.');if(!y)newTask();bindSq()}
  function newTask(){const T=TASK[(S.tdone+Math.floor(Math.random()*TASK.length))%TASK.length],it=IT.find(x=>x[0]===T[0]);S.task={k:T[0],n:T[1],pl:T[4]};
    $a('a16Task').innerHTML=`<span class="a16-ti" aria-hidden="true">${art(T[0])}</span><span><b lang="en">Put ${T[2]} ${T[4]}!</b><small>${cap(T[3])} tane ${it[2]} koy!</small></span>`;
    $a('a16Task').classList.remove('ok')}
  function add(k){if(!S||S.k!=='senlik')return;if(S.items.length>=MAX){guide('What a big carnival!','Kocaman bir şenlik oldu!');return}const it=IT.find(x=>x[0]===k),i=S.items.length;
    const x=12+(i*23)%76,y=30+((i*37)%50);S.items.push({k,x,y});SFX.pop();
    $a('a16Sq').insertAdjacentHTML('beforeend',`<button class="a16-pc" data-pi="${i}" style="left:${x}%;top:${y}%" aria-label="${esc(cap(it[2]))}">${art(k)}</button>`);
    guide(cap(it[1])+'!',cap(it[2])+'!');try{H.hw(it[1],it[2],'senlik',k)}catch(e){}
    $a('a16Go').disabled=S.items.length<3;checkTask()}
  function checkTask(){const T=S.task;if(!T)return;const n=S.items.filter(x=>x.k===T.k).length;if(n>=T.n){const it=IT.find(x=>x[0]===T.k);SFX.ok();$a('a16Task').classList.add('ok');
    guide(`Yes! ${n} ${T.pl}! Well done!`,`Evet! ${n} tane ${it[2]}! Aferin!`);S.tdone++;S.task=null;setTimeout(()=>{if(S&&S.k==='senlik')newTask()},1800)}}
  function drum(){if(!S||S.k!=='senlik')return;S.beat++;try{tone(S.beat%2?110:147,0,.18,'triangle',.28,null,true);tone(S.beat%2?220:294,.02,.08,'sine',.08,null,true)}catch(e){}
    const q=$a('a16Sq');q.classList.remove('boom');void q.offsetWidth;q.classList.add('boom');if(S.beat%4===1)guide('Boom, boom!','Bum, bum!')}
  function bindSq(){const q=$a('a16Sq');let d=null;
    q.addEventListener('pointerdown',e=>{const b=e.target.closest('.a16-pc');if(!b)return;e.preventDefault();d={i:+b.dataset.pi,b,sx:e.clientX,sy:e.clientY,m:false};try{b.setPointerCapture(e.pointerId)}catch(_){}});
    q.addEventListener('pointermove',e=>{if(!d)return;if(Math.hypot(e.clientX-d.sx,e.clientY-d.sy)>6)d.m=true;if(!d.m)return;const r=q.getBoundingClientRect(),it=S.items[d.i];
      it.x=Math.max(4,Math.min(96,(e.clientX-r.left)/r.width*100));it.y=Math.max(8,Math.min(92,(e.clientY-r.top)/r.height*100));d.b.style.left=it.x+'%';d.b.style.top=it.y+'%'});
    const up=()=>{if(d&&!d.m){const it=IT.find(x=>x[0]===S.items[d.i].k);if(it){SFX.tap();guide(cap(it[1])+'!',cap(it[2])+'!')}}d=null};q.addEventListener('pointerup',up);q.addEventListener('pointercancel',up)}
  async function go(){if(!S||S.k!=='senlik'||S.items.length<3)return;const V=window.BDS_AT16_SVG||{};$a('a16Sq').classList.add('party');
    const W=800,Hh=450,strip=x=>String(x).replace(/^<svg [^>]*?(viewBox="[^"]+")[^>]*>/,'').replace(/<\/svg>\s*$/,''),vb=x=>(String(x).match(/viewBox="([^"]+)"/)||[,'0 0 100 100'])[1];
    const parts=[`<svg x="0" y="0" width="${W}" height="${Hh}" viewBox="${vb(V.s_square)}" preserveAspectRatio="xMidYMid slice">${strip(V.s_square)}</svg>`].concat(S.items.map(it=>{const s=V[it.k],w=120;return `<svg x="${it.x/100*W-w/2}" y="${it.y/100*Hh-w/2}" width="${w}" height="${w}" viewBox="${vb(s)}">${strip(s)}</svg>`}));
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}">${parts.join('')}</svg>`;
    try{const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();const c=document.createElement('canvas');c.width=W;c.height=Hh;c.getContext('2d').drawImage(im,0,0,W,Hh);
      addDiary(c.toDataURL('image/png'),{w:'my carnival',build:1})}catch(e){}
    try{const si=st().si=st().si||[];S.items.forEach(it=>{if(!si.includes(it.k))si.push(it.k)})}catch(e){}// Sprint 18: bilmece kaynağı
    st().sn++;save();gun('senlik','carnival','şenlik','f_wheel');SFX.win();guide('Let the carnival begin! Your carnival is on your art wall.','Şenlik başlasın! Şenliğin Sanat Duvarına asıldı.');try{celebrate(()=>{})}catch(e){}
    const first=H.badge('senlik');H.done(first?'m_senlik':'','Şenlik ustası','Carnival maker','senlik',()=>senlik())}

  // ---------- 2) Oyuncak Tamiri ----------
  const TOOL={sew:['İğne','needle','<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 38 L36 12" stroke="#5b6aa0" stroke-width="4" stroke-linecap="round"/><ellipse cx="38" cy="10" rx="4" ry="2.5" transform="rotate(-45 38 10)" fill="none" stroke="#5b6aa0" stroke-width="2.5"/><path d="M38 10 C46 22 30 30 22 42" fill="none" stroke="#e8453c" stroke-width="2.5"/></svg>'],
    screw:['Tornavida','screwdriver','<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="27" width="16" height="13" rx="4" transform="rotate(-45 16 33)" fill="#f2c21b" stroke="#1d2a6b" stroke-width="2.5"/><path d="M22 26 L38 10" stroke="#5b6aa0" stroke-width="4.5" stroke-linecap="round"/><path d="M36 8 L40 12" stroke="#1d2a6b" stroke-width="3"/></svg>'],
    brush:['Fırça','paintbrush','<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 40 L28 22" stroke="#a8743f" stroke-width="5" stroke-linecap="round"/><path d="M27 15 L33 21 L40 14 C43 11 38 6 35 9 Z" fill="#2f6fd6" stroke="#1d2a6b" stroke-width="2.5"/></svg>']};
  // adım: [alet, İngilizce parça, Türkçe parça (teşekkür kitabı), çizim, Türkçe cümle]
  const TOYS=[{k:'t_teddy',en:'teddy bear',tr:'oyuncak ayı',s:[['sew','button','düğmemi','p_button','Ayıcığın düğmesi kopmuş.'],['brush','color','rengimi','','Ayıcığın rengi solmuş.']]},
    {k:'t_train',en:'train',tr:'tren',s:[['screw','wheel','tekerleğimi','','Trenin tekerleği gevşemiş.'],['brush','paint','boyamı','','Trenin boyası solmuş.']]},
    {k:'t_robot',en:'robot',tr:'robot',s:[['screw','arm','kolumu','','Robotun kolu gevşemiş.'],['sew','scarf','atkımı','p_yarn','Robotun atkısı sökülmüş.']]},
    {k:'t_horse',en:'rocking horse',tr:'sallanan at',s:[['screw','leg','bacağımı','','Sallanan atın bacağı gevşemiş.'],['brush','paint','boyamı','','Sallanan atın boyası solmuş.']]},
    {k:'t_music',en:'music box',tr:'müzik kutusu',s:[['screw','key','anahtarımı','','Müzik kutusunun anahtarı gevşemiş.'],['sew','ribbon','kurdelemi','p_star','Müzik kutusunun kurdelesi sökülmüş.']]}];
  function tamir(){H.title('Oyuncak Tamiri');const y=young();S={k:'tamir',L:sh(TOYS).slice(0,y?2:3),n:0,step:0,tries:0,lock:false};
    body().innerHTML=`<div class="a7-stage a16-bench" id="a16Bench">${bg('s_toyshop')}<span class="a16-toy broken" id="a16Toy" aria-hidden="true"></span><span class="a16-need" id="a16Need" aria-hidden="true"></span>
      <span class="a7-ch a7-chL a16-smith">${art('c_umi_toy')}</span><span class="a14-bub a16-bub" id="a16Bub"></span></div>
      <div class="a16-tools" id="a16Tools">${Object.entries(TOOL).map(([k,t])=>`<button class="a16-tool" data-tool="${k}" aria-label="${t[0]}">${t[2]}<b>${t[0]}</b><small lang="en">${t[1]}</small></button>`).join('')}</div>
      <div class="a7-row">${back}</div>`;tNext()}
  function tNext(){const t=S.L[S.n];if(!t)return tEnd();S.step=0;S.tries=0;S.lock=false;const e=$a('a16Toy');e.className='a16-toy broken';e.innerHTML=art(t.k);tStep()}
  function tStep(){const t=S.L[S.n],s=t.s[S.step];S.tries=0;document.querySelectorAll('[data-tool]').forEach(b=>b.classList.remove('a7-glow','dim'));
    $a('a16Need').innerHTML=s[3]?art(s[3]):'<i>?</i>';const en=`Oh no! The ${t.en} needs help with its ${s[1]}. Which tool?`,tr=`Eyvah! ${s[4]} Hangi alet?`;
    $a('a16Bub').innerHTML=`<b>${esc(en)}</b><small>${esc(tr)}</small>`;guide(en,tr)}
  function tPick(k){if(!S||S.k!=='tamir'||S.lock)return;const t=S.L[S.n],s=t.s[S.step],b=document.querySelector(`[data-tool="${k}"]`);
    if(k===s[0]){S.lock=true;SFX.ok();b.classList.add('a16-use');setTimeout(()=>b.classList.remove('a16-use'),600);try{H.hw(TOOL[k][1],TOOL[k][0].toLowerCase(),'tamir')}catch(e){}
      const last=S.step>=(young()?0:t.s.length-1),e=$a('a16Toy');
      if(!last){S.step++;e.classList.replace('broken','half');guide(`Good! Now the ${t.s[S.step][1]}.`,`Güzel! Şimdi de: ${t.s[S.step][4]}`);setTimeout(()=>{if(S&&S.k==='tamir'){S.lock=false;tStep()}},1300);return}
      e.className='a16-toy fixed';$a('a16Need').innerHTML='';SFX.win();const en=`Thank you for fixing me! I am a happy ${t.en} again!`,tr=`Beni tamir ettiğin için teşekkürler! Yine çok mutluyum!`;
      $a('a16Bub').innerHTML=`<b>${esc(en)}</b><small>${esc(tr)}</small>`;guide(`Thank you for fixing me!`,`Beni tamir ettiğin için teşekkürler!`);
      try{H.hw(t.en,t.tr,'tamir',t.k)}catch(e){}st().fx.push({k:t.k,en:t.en,tr:t.tr,part:t.s[0][1],ptr:t.s[0][2],t:Date.now()});while(st().fx.length>20)st().fx.shift();save();gun('tamir',t.en,t.tr,t.k);
      S.n++;setTimeout(()=>{if(S&&S.k==='tamir')tNext()},2200);return}
    SFX.tap();S.tries++;b.classList.add('dim');const R=TOOL[s[0]];
    guide(`Hmm, a ${TOOL[k][1]} is not for this. Try another tool!`,S.tries>1?`Bunun için ${R[0].toLowerCase()} lazım.`:'Hımm, başka bir alet deneyelim!');
    if(S.tries>1){const r=document.querySelector(`[data-tool="${s[0]}"]`);if(r)r.classList.add('a7-glow')}}
  function tEnd(){SFX.win();guide('All the toys are happy! You are a little toy doctor!','Bütün oyuncaklar mutlu! Sen minik bir oyuncak doktorusun!');try{celebrate(()=>{})}catch(e){}
    $a('a16Tools').innerHTML='';const first=H.badge('tamir');H.done(first?'m_tamir':'','Oyuncak ustası','Toy fixer','tamir',()=>tamir())}

  // ---------- B · Tamir edilen oyuncak Kütüphane'de teşekkür kitabıyla döner ----------
  window.BDS_EXTRA_BOOKS=()=>{const F=st().fx||[],from=Date.now()-3*864e5,L=F.filter(x=>x.t>=from).slice(-3);if(!L.length)return [];
    return [{id:'thanks',title:'Thank You, Friend!',tr:'Teşekkürler dostum!',cover:'heart',
      pages:L.map(x=>({art:x.k,t:`Thank you for fixing my ${x.part}! Love, your ${x.en}.`,tr:`${cap(x.ptr)} tamir ettiğin için teşekkürler! Sevgiler, ${x.tr}.`})).concat([{art:'m_tamir',t:'You are a kind friend.',tr:'Sen nazik bir dostsun.'}])}]};

  // ---------- olaylar ----------
  $('at7').addEventListener('click',e=>{const t=e.target;let b;
    if((b=t.closest('[data-sq]')))return add(b.dataset.sq);if(t.closest('#a16Drum'))return drum();if(t.closest('#a16Go'))return go();
    if(t.closest('#a16Clr')&&S&&S.k==='senlik'){SFX.tap();S.items=[];document.querySelectorAll('#a16Sq .a16-pc').forEach(x=>x.remove());$a('a16Go').disabled=true;return}
    if((b=t.closest('[data-tool]')))return tPick(b.dataset.tool)});
  room('senlik','i_senlik','Şenlik Meydanı','Carnival square',senlik);room('tamir','i_tamir','Oyuncak Tamiri','Toy repair',tamir);
  [['senlik','m_senlik','Şenlik ustası'],['tamir','m_tamir','Oyuncak ustası']].forEach(b=>A7.addBadge(b));
  window.BDS_AT16={load,get state(){return S},st,TOYS,IT};
})();
