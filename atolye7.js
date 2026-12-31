// atolye7.js — Sprint 7: Kasaba Atölyeleri (ekran #at7). Görseller Studio S14–S15 (atolye7-svg.js, gecikmeli; tools/atolye7.mjs).
//  · Fırın: önce aç (oklava), sonra çırp, en son fırına ver (first / then / last); Umi İngilizce sipariş verir (öneri A: sayı + rica dili), "Siparişi sen ver" ile aile siparişi
//  · Veteriner: üzgün hayvana fırça, stetoskop, bandaj, mama → mutlu (empati + bakım zinciri)
//  · Mevsimler: eşya hangi mevsimde? (3–4 yaş 2 seçenek, 5–7 yaş 4) + Gün: sabah → öğle → ikindi → yatma sıralama
//  · Bilgi Yarışması: Babi sorar, çocuk ve Umi aynı takım; geri sayım / puan / kaybetme yok
//  · Mevsim penceresi (öneri B): ana ekran kartı gerçek takvime göre mevsimi ve 3 kelimesini gösterir (ağ yok)
//  · Rozetler + kilometre taşları Hazinem'de (300 boyama kurdelesi, 50 kelime mührü)
// app.js adlarını doğrudan kullanır. Yanlış yok: yanlış seçimde nazik ipucu, yeniden dene.
(function(){
  if(typeof P==='undefined')return;
  let sP=null;const sLoad=()=>window.BDS_AT7_SVG?Promise.resolve():(sP=sP||new Promise((ok,no)=>{const s=document.createElement('script');s.src='atolye7-svg.js';s.onload=ok;s.onerror=()=>{sP=null;no()};document.head.appendChild(s)}));
  const G=k=>(window.BDS_AT7_SVG||{})[k]||(window.BDS_AT8_SVG||{})[k]||(window.BDS_AT14_SVG||{})[k]||(window.BDS_AT15_SVG||{})[k]||(window.BDS_AT16_SVG||{})[k]||'';
  // Sprint 8: başka modüller (atolye8.js) ikinci rafa bölüm ekler: addRoom({k,i,tr,en,open,load})
  // Sprint 13: atölye sözlüğü (oyunlar için atölye kelimeleri) yalnız gerekince: atölyeler açılınca ya da çocuk daha önce atölye kelimesi duymuşsa
  let xP=null;const xLoad=()=>window.BDS_XW?Promise.resolve():(xP=xP||new Promise(ok=>{const s=document.createElement('script');s.src='atolye-sozluk.js';s.onload=ok;s.onerror=()=>{xP=null;ok()};document.head.appendChild(s)}));
  try{if(Object.keys(P.srs||{}).some(k=>k.startsWith('xw_'))||(P.learned||[]).some(k=>String(k).startsWith('xw_')))setTimeout(xLoad,2500)}catch(e){}
  const EXTRA=[];// Sprint 14: ek raflar (raf: 'saglik' öntanımlı)
  const SHELVES=[['saglik','🌿','Sağlık ve doğa','Health and nature'],['kesfet','🔎','Keşif ve hikâye','Discovery and stories']];const loadAll=()=>Promise.all([sLoad(),xLoad()].concat(EXTRA.map(r=>r.load?r.load().catch(()=>null):null)));
  const art=(k,cls)=>String(G(k)).replace(/^<svg /,`<svg class="${cls||''}" data-f3g="${k}" aria-hidden="true" `);
  const bg=k=>String(G(k)).replace(/^<svg /,`<svg class="a7-bg" data-f3g="${k}" aria-hidden="true" preserveAspectRatio="xMidYMid slice" `);
  if(typeof KIDS!=='undefined'&&!KIDS.includes('at7'))KIDS.push('at7');
  const st=()=>{P.at7=P.at7||{b:{},n:{}};return P.at7};
  // Sprint 9: atölyelerde duyulan kelimeler ebeveyn kartı için ayrıca tutulur (en çok 80, en yeni önce)
  // Sprint 12: a = atölye çiziminin kimliği; çizimi olan kelime aralıklı tekrara girer (r: sıradaki tekrar zamanı, lv: basamak)
  const REV=[20*36e5,3*864e5,7*864e5,14*864e5,30*864e5];
  function hw(en,tr,src,a){try{heard(en,tr,src)}catch(e){}try{const s=st();s.w=s.w||{};const k=String(en||'').toLowerCase();if(!k)return;const o=s.w[k]||{},now=Date.now();
    s.w[k]={tr:tr||o.tr||'',t:now,src:src||o.src||'',a:a||o.a||'',lv:o.lv||0,r:o.r||now+REV[0]};const ks=Object.keys(s.w);if(ks.length>80)ks.sort((a,b)=>s.w[a].t-s.w[b].t).slice(0,ks.length-80).forEach(x=>delete s.w[x])}catch(e){}}
  // tekrar zamanı gelmiş, çizimi olan atölye kelimeleri (en eski önce)
  function revDue(now){const w=st().w||{};now=now||Date.now();return Object.keys(w).filter(k=>w[k].a&&w[k].r<=now&&G(w[k].a)).sort((x,y)=>w[x].r-w[y].r).map(k=>({id:'w:'+k,en:k,tr:w[k].tr,a:w[k].a,src:w[k].src}))}
  function revDone(k,ok){const o=(st().w||{})[k];if(!o)return;o.lv=ok?Math.min(REV.length-1,(o.lv||0)+1):Math.max(0,(o.lv||0)-1);o.r=Date.now()+REV[o.lv];save()}
  function badge(k,en,tr){const s=st();s.n[k]=(s.n[k]||0)+1;const first=!s.b[k];s.b[k]=1;save();return first}
  const pic=id=>{const p=byId(id);return p?svgOf(p):''};
  const sh=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  const NUM=['one','two','three','four','five'],NUMTR=['bir','iki','üç','dört','beş'];
  document.body.insertAdjacentHTML('beforeend',`<section class="scr" id="at7"><div class="hdr">${typeof MAPB!=='undefined'?MAPB:''}<h2 id="a7H">Kasaba Atölyeleri</h2></div><div id="a7Body"></div></section>`);
  const $a=id=>document.getElementById(id),body=()=>$a('a7Body');
  let S=null;
  const ROOMS=[['firin','i_bakery','Fırın','Bakery'],['vet','i_vet','Veteriner','Vet clinic'],['mevsim','i_seasons','Mevsimler','Seasons'],['yarisma','i_quiz','Bilgi Yarışması','Quiz show']];
  // ---------- seçim ----------
  // Sprint 17 · S17-1: büyük kapılar; günün önerdiği oda parlar (önce hiç gidilmemiş yeni oda, yoksa en az gidilen);
  // 3–4 yaşta önce "Bugün için" 4 kapı + "Tüm atölyeler". A: yeni bir oda varsa Umi onu davet eder. Hiçbir atölye kaldırılmaz.
  let sug=null,allOpen=false;
  const roomBtn=([k,i,tr,en])=>`<button class="a7-room${k===sug?' sug':''}" data-a7="${k}" aria-label="${tr}${k===sug?' (bugünün önerisi)':''}"><span class="a7-ri">${art(i)}</span><b>${tr}</b><small lang="en">${en}</small>${st().b[k]?'<i class="a7-ok" aria-hidden="true">✓</i>':''}</button>`;
  function suggest(){const L=roomList(),vc=st().vc||{},un=L.filter(r=>!vc[r.k]);if(un.length)return un[un.length-1];
    const min=Math.min(...L.map(r=>vc[r.k]||0)),cand=L.filter(r=>(vc[r.k]||0)===min),day=Math.floor(Date.now()/864e5);return cand[day%cand.length]}
  function menu(){S=null;$a('a7H').textContent='Kasaba Atölyeleri';const sr=suggest();sug=sr&&sr.k;const vc=st().vc||{},isNew=sr&&!vc[sr.k];
    const all=ROOMS.map(([k,i,tr,en])=>({k,i,tr,en})).concat(EXTRA.map(r=>({k:r.k,i:r.i,tr:r.tr,en:r.en})));
    const tour=isNew?`<div class="a7-tour" role="note"><b lang="en">A new place: ${esc(sr.en)}!</b><span>Yeni bir yer var: ${esc(sr.tr)}! Parlayan kapıya dokun.</span></div>`:'';
    if(young()&&!allOpen){const fav=all.filter(r=>r.k!==sug).sort((x,y)=>(vc[y.k]||0)-(vc[x.k]||0));
      // Sprint 18 (K1): ebeveyn panelinden seçilen kapılar önce; seçilmediyse önerilen + en sevilenler
      const pick=(st().today||[]).map(k=>all.find(r=>r.k===k)).filter(Boolean).slice(0,4);const T=pick.length?pick:[sr].concat(fav).filter(Boolean).slice(0,4);
      if(pick.length&&!pick.some(r=>r.k===sug))sug=null;
      body().innerHTML=(sug?tour:'')+`<h3 class="a7-shelf"><span aria-hidden="true">⭐</span> Bugün için <small lang="en">For today</small></h3><div class="a7-menu a7-doors a7-today">${T.map(r=>roomBtn([r.k,r.i,r.tr,r.en])).join('')}</div>
        <div class="a7-row"><button class="a7-b a7-all" id="a7All" aria-label="Tüm atölyeler">${qBtn('🏘️','Tüm atölyeler')}</button></div>`}
    else body().innerHTML=tour+`<h3 class="a7-shelf"><span aria-hidden="true">🏘️</span> Kasaba işleri <small lang="en">Town jobs</small></h3><div class="a7-menu a7-doors">${ROOMS.map(roomBtn).join('')}</div>`+
      SHELVES.map(([raf,ic,tr,en])=>{const R=EXTRA.filter(r=>(r.raf||'saglik')===raf);return R.length?`<h3 class="a7-shelf"><span aria-hidden="true">${ic}</span> ${tr} <small lang="en">${en}</small></h3><div class="a7-menu a7-doors">${R.map(r=>roomBtn([r.k,r.i,r.tr,r.en])).join('')}</div>`:''}).join('');
    if(isNew)guide(`A new place: ${sr.en}! Shall we go?`,`Yeni bir yer var: ${sr.tr}! Gidelim mi?`);else guide('Which workshop today?','Bugün hangi atölyeye gidelim?')}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#a7All')){SFX.tap();allOpen=true;menu()}});
  // ---------- 1) Fırın ----------
  const FOODS=[['cupcake','cupcake','kapkek'],['pancake','pancake','pankek'],['pizza','pizza','pizza'],['croissant','croissant','kruvasan'],['simit','simit','simit'],['taco','taco','tako'],['sushi','sushi','suşi']];
  function firin(order){const y=young(),f=order?FOODS.find(x=>x[0]===order.f):sh(FOODS)[0],n=order?order.n:1+Math.floor(Math.random()*(y?3:5));
    S={k:'firin',f,n,step:0,tray:0,fam:!!order};$a('a7H').textContent='Fırın';
    const pl=n>1?(f[1]==='sushi'||f[1]==='simit'?f[1]:f[1]+'s'):f[1];S.say=`${cap(NUM[n-1])} ${pl}, please!`;
    body().innerHTML=`<div class="a7-stage a7-3">${bg('s_bakery')}<img class="f3k" src="src/assets-pack/flow-3d-v1/zeminler/firin.webp" alt="" aria-hidden="true" decoding="async"><span class="a7-ch a7-chL">${art('c_umi_baker')}<img class="f3k" src="src/assets-pack/flow-3d-v1/karakterler/umi.webp" alt="" decoding="async"></span><span class="a7-ch a7-chR">${art('c_babi_baker')}<img class="f3k" src="src/assets-pack/flow-3d-v1/karakterler/babi.webp" alt="" decoding="async"></span>
      <div class="a7-bub" id="a7Ord"><span class="a7-fi">${art(f[0])}</span><b lang="en">${esc(S.say)}</b><small>${NUMTR[n-1]} ${esc(f[2])}, lütfen!</small></div></div>
      <ol class="a7-steps" id="a7Steps"><li data-s="0" class="on"><span>${art('pin')}</span><b lang="en">First</b><small>Önce aç</small></li><li data-s="1"><span>${art('whisk')}</span><b lang="en">Then</b><small>Sonra çırp</small></li><li data-s="2"><span class="a7-oven" aria-hidden="true">🔥</span><b lang="en">Last</b><small>En son pişir</small></li></ol>
      <div class="a7-act" id="a7Act"><button class="a7-big" data-fb="0" aria-label="Hamuru aç">${art('pin')}</button></div>
      <div class="a7-tray" id="a7Tray" hidden></div>
      <div class="a7-row"><button class="a7-b" data-a7fam="1">${qBtn('👨‍👩‍👧','Siparişi sen ver')}</button><button class="a7-b" data-a7="menu">${qBtn('🏘️','Atölyeler')}</button></div>`;
    guide(S.say,`Umi sipariş veriyor: ${NUMTR[n-1]} ${f[2]}, lütfen! Önce hamuru açalım.`);try{hw(f[1],f[2],'firin',f[0])}catch(e){}}
  const FSTEP=[['First, roll the dough!','Önce hamuru açtık!','whisk','Çırp'],['Then, whisk!','Sonra çırptık!','oven','Fırına ver'],['Last, bake it!','En son fırında pişti!']];
  function fStep(i){if(!S||S.k!=='firin'||i!==S.step)return;SFX.pop();const L=FSTEP[i];guide(L[0],L[1]);S.step++;
    document.querySelectorAll('#a7Steps li').forEach(li=>li.classList.toggle('on',+li.dataset.s===S.step));document.querySelector(`#a7Steps li[data-s="${i}"]`).classList.add('done');
    const a=$a('a7Act');if(S.step===1)a.innerHTML=`<button class="a7-big" data-fb="1" aria-label="Çırp">${art('whisk')}</button>`;
    else if(S.step===2)a.innerHTML=`<button class="a7-big a7-ovenb" data-fb="2" aria-label="Fırına ver"><span aria-hidden="true">🔥</span></button>`;
    else{a.innerHTML=`<p class="a7-hint">Tepsiye <b>${S.n}</b> tane koy · <span lang="en">Put ${NUM[S.n-1]} on the tray</span></p><button class="a7-big" data-ftake="1" aria-label="${esc(S.f[2])} koy">${art(S.f[0])}</button>`;const t=$a('a7Tray');t.hidden=false;t.innerHTML=''}}
  function fTake(){if(!S||S.step!==3)return;if(S.tray>=S.n){guide(`That is ${NUM[S.n-1]}! Perfect.`,`Tam ${NUMTR[S.n-1]} tane oldu!`);return}S.tray++;SFX.tap();
    $a('a7Tray').insertAdjacentHTML('beforeend',`<span class="a7-ti">${art(S.f[0])}<i>${S.tray}</i></span>`);guide(cap(NUM[S.tray-1])+'!',NUMTR[S.tray-1]);
    if(S.tray===S.n)setTimeout(()=>{$a('a7Act').innerHTML=`<button class="a7-big a7-give" data-fgive="1">${qBtn('🎁','Umi\'ye ver')}</button>`},500)}
  const ORIGIN={pizza:['Italy','İtalya'],sushi:['Japan','Japonya'],taco:['Mexico','Meksika'],croissant:['France','Fransa'],simit:['Türkiye','Türkiye'],pancake:['America','Amerika'],cupcake:['America','Amerika']};
  function fGive(){if(!S)return;SFX.win();const first=badge('firin');const o=ORIGIN[S.f[0]];guide(`Thank you, chef! ${cap(S.f[1])} comes from ${o[0]}!`,`Teşekkürler şef! ${cap(S.f[2])} ${o[1]}'dan gelir!`);
    body().insertAdjacentHTML('beforeend',`<section class="a7-stage a7-short a7-world" id="a7World">${bg('s_world')}<div class="a7-bub"><b lang="en">${esc(cap(S.f[1]))} · ${esc(o[0])}</b><small>Dünya mutfağı: ${esc(cap(S.f[2]))} ${esc(o[1])}'dan gelir.</small></div><span class="a7-item">${art(S.f[0])}</span></section>`);try{hw('chef','şef','firin');celebrate(()=>{})}catch(e){}
    done(first?'b_chef':'','Şef yıldızı','Chef star','firin')}
  function famOrder(){S={k:'fam'};body().innerHTML=`<section class="ks-card"><h3>Aile siparişi</h3><p class="small">Siz seçin, çocuğunuz pişirsin. Siparişi İngilizce birlikte söyleyin.</p>
      <div class="a7-grid">${FOODS.map(f=>`<button class="a7-pick" data-fof="${f[0]}" aria-label="${f[2]}">${art(f[0])}<b>${f[2]}</b></button>`).join('')}</div>
      <div class="a7-nums">${[1,2,3,4,5].map(n=>`<button class="a7-n${n===2?' on':''}" data-fon="${n}">${n}</button>`).join('')}</div></section>`;S.n=2}
  // ---------- 2) Veteriner ----------
  const PETS=[['kitten','kitten','yavru kedi'],['puppy','puppy','yavru köpek'],['bunny','bunny','tavşan'],['turtle','turtle','kaplumbağa']];
  const TOOLS=[['brush','Brush, brush!','Fırçala fırçala!','brush','fırça'],['steth','Listen... thump, thump!','Dinle... küt küt!','stethoscope','stetoskop'],['bandage','A heart bandage!','Kalpli bandaj!','bandage','bandaj'],['bowl','Yummy food!','Afiyet olsun!','food','mama']];
  function vet(){$a('a7H').textContent='Veteriner';S={k:'vet'};
    body().innerHTML=`<div class="a7-stage">${bg('s_vet')}<span class="a7-ch a7-chL">${art('c_umi_vet')}</span><span class="a7-ch a7-chR">${art('c_babi_vet')}</span><div class="a7-bub"><b lang="en">Who needs help?</b><small>Kim yardım istiyor?</small></div></div>
      <div class="a7-grid a7-pets">${PETS.map(p=>`<button class="a7-pick${(st().vet||{})[p[0]]?' happy':''}" data-vp="${p[0]}" aria-label="${p[2]}">${art(p[0])}<b>${cap(p[2])}</b></button>`).join('')}</div><div class="a7-row"><button class="a7-b" data-a7="menu">${qBtn('🏘️','Atölyeler')}</button></div>`;
    guide('Who needs help?','Kim yardım istiyor? Bir hayvana dokun.')}
  function vetPet(id){const p=PETS.find(x=>x[0]===id);S={k:'vetp',p,done:{}};
    body().innerHTML=`<div class="a7-stage">${bg('s_vet')}<div class="a7-pet sad" id="a7Pet">${art(p[0])}<i class="a7-mood" aria-hidden="true">😢</i></div><div class="a7-bub"><b lang="en">The ${p[1]} is sad.</b><small>${cap(p[2])} üzgün. Ona bakalım!</small></div></div>
      <div class="a7-tools">${TOOLS.map(t=>`<button class="a7-tool" data-vt="${t[0]}" aria-label="${t[4]}">${art(t[0])}<b>${t[4]}</b></button>`).join('')}</div>`;
    SFX.tap();guide(`The ${p[1]} is sad. Let us help!`,`${cap(p[2])} üzgün. Ona yardım edelim!`);try{hw(p[1],p[2],'vet',p[0])}catch(e){}}
  function vetTool(k){if(!S||S.k!=='vetp'||S.done[k])return;const t=TOOLS.find(x=>x[0]===k);S.done[k]=1;SFX.pop();guide(t[1],t[2]);try{hw(t[3],t[4],'vet',t[0])}catch(e){}
    const b=document.querySelector(`[data-vt="${k}"]`);if(b)b.classList.add('done');const pet=$a('a7Pet');pet.classList.remove('a7-wig');void pet.offsetWidth;pet.classList.add('a7-wig');
    const n=Object.keys(S.done).length;pet.style.setProperty('--h',n/4);
    if(n===4)setTimeout(()=>{pet.classList.remove('sad');pet.querySelector('.a7-mood').textContent='😊';SFX.win();guide(`The ${S.p[1]} is happy now!`,`${cap(S.p[2])} artık mutlu! Teşekkürler veteriner!`);
      const s=st();s.vet=s.vet||{};s.vet[S.p[0]]=1;save();const all=PETS.every(x=>s.vet[x[0]]);const first=all&&!s.b.vet&&badge('vet');try{hw('happy','mutlu','vet');celebrate(()=>{})}catch(e){}
      setTimeout(()=>done(first?'b_vet':'','Veteriner kahramanı','Vet hero','vet',()=>vet()),900)},700)}
  // ---------- 3) Mevsimler + Gün ----------
  const SEAS=[['spring','spring','ilkbahar',['flower','bee','chick','butterfly','kite','tulip']],['summer','summer','yaz',['sun','icecream','watermelon','sandcastle','shell','boat']],
    ['autumn','autumn','sonbahar',['apple','leaf','mushroom','umbrella','tree']],['winter','winter','kış',['snowman','scarf','coat','snowflake','penguin','hat']]];
  function mevsim(){$a('a7H').textContent='Mevsimler';S={k:'mevsim',round:0};
    body().innerHTML=`<div class="a7-row a7-tabs"><button class="a7-b on" data-a7m="mevsim">${qBtn('🍂','Mevsimler')}</button><button class="a7-b" data-a7m="gun">${qBtn('🕰️','Günüm')}</button><button class="a7-b" data-a7="menu">${qBtn('🏘️','Atölyeler')}</button></div><div id="a7M"></div>`;mRound()}
  function mRound(){const y=young(),pool=SEAS.map(s=>[s,s[3].filter(id=>byId(id))]).filter(x=>x[1].length);const [s,ids]=sh(pool)[0],item=sh(ids)[0],p=byId(item);
    const opts=y?sh([s].concat(sh(SEAS.filter(x=>x!==s)).slice(0,1))):SEAS;S.ans=s[0];S.item=item;S.tries=0;
    $a('a7M').innerHTML=`<div class="a7-stage a7-short">${bg('s_seasons')}<span class="a7-ch a7-chL">${art('c_umi_seasons')}</span><div class="a7-item">${svgOf(p)}</div></div>
      <div class="a7-grid a7-seas">${opts.map(o=>`<button class="a7-pick" data-ms="${o[0]}" aria-label="${o[2]}">${art(o[0])}<b>${cap(o[2])}</b><small lang="en">${o[1]}</small></button>`).join('')}</div>`;
    guide(`When do we see the ${p.en||item}?`,`${cap(p.tr||item)} hangi mevsimde olur?`)}
  function mPick(k){if(!S||S.k!=='mevsim')return;const s=SEAS.find(x=>x[0]===S.ans),p=byId(S.item);
    if(k===S.ans){SFX.ok();guide(`Yes! ${cap(s[1])}!`,`Evet! ${cap(s[2])}! ${cap(p.tr||'')} ${s[2]}da olur.`);try{hw(s[1],s[2],'mevsim',s[0])}catch(e){}S.round++;
      if(S.round>=4){const first=badge('mevsim');setTimeout(()=>done(first?'b_season':'','Mevsim bilgini','Season sage','mevsim',()=>mevsim()),900)}else setTimeout(mRound,1300)}
    else{SFX.tap();S.tries++;const b=document.querySelector(`[data-ms="${k}"]`);if(b)b.classList.add('dim');guide('Hmm, try again!',`Hımm, bir daha düşünelim. ${S.tries>1?cap(s[2])+' olabilir mi?':''}`);if(S.tries>1){const r=document.querySelector(`[data-ms="${S.ans}"]`);if(r)r.classList.add('a7-glow')}}}
  const DAY=[['morning','morning','sabah'],['noon','noon','öğle'],['afternoon','afternoon','ikindi'],['bedtime','bedtime','uyku vakti']];
  function gun(){S={k:'gun',i:0};$a('a7M').innerHTML=`<div class="a7-stage a7-short">${bg('s_clock')}<span class="a7-ch a7-chL">${art('c_babi_clock')}</span><span class="a7-ch a7-chR">${art('c_umi_clock')}</span><div class="a7-bub"><b lang="en">What comes first?</b><small>Gün nasıl başlar? Sırayla dokun.</small></div></div>
      <ol class="a7-line" id="a7Line">${DAY.map((d,i)=>`<li data-gi="${i}"><span class="a7-q" aria-hidden="true">${i+1}</span></li>`).join('')}</ol>
      <div class="a7-grid a7-day">${sh(DAY).map(d=>`<button class="a7-pick" data-gd="${d[0]}" aria-label="${d[2]}">${art(d[0])}<b>${cap(d[2])}</b><small lang="en">${d[1]}</small></button>`).join('')}</div>`;
    guide('What comes first in the day?','Gün nasıl başlar? Sırayla dokun!')}
  function gPick(k){if(!S||S.k!=='gun')return;const want=DAY[S.i];const b=document.querySelector(`[data-gd="${k}"]`);
    if(k===want[0]){SFX.ok();const li=document.querySelector(`#a7Line [data-gi="${S.i}"]`);li.innerHTML=art(k)+`<b>${cap(want[2])}</b>`;li.classList.add('done');b.disabled=true;b.classList.add('used');
      guide(cap(want[1])+'!',cap(want[2])+'!');try{hw(want[1],want[2],'gun',want[0])}catch(e){}S.i++;
      if(S.i===4){const first=badge('gun');setTimeout(()=>{guide('Morning, noon, afternoon, bedtime. Good night!','Sabah, öğle, ikindi ve uyku vakti. İyi geceler!');done(first?'b_season':'','Gün ustası','Day keeper','gun',()=>{mevsim();setTimeout(gun,50)})},900)}}
    else{SFX.tap();guide('Not yet!',`Henüz değil. Önce ${want[2]} gelir.`);const r=document.querySelector(`[data-gd="${want[0]}"]`);if(r){r.classList.remove('a7-glow');void r.offsetWidth;r.classList.add('a7-glow')}}}
  // ---------- 4) Bilgi Yarışması ----------
  function yarisma(){$a('a7H').textContent='Bilgi Yarışması';const y=young();let pool=(P.learned||[]).map(byId).filter(p=>p&&!p.studio&&p.en);
    if(pool.length<6)pool=pool.concat((typeof agePics==='function'?agePics():PICS).filter(p=>p&&!p.studio&&p.en));pool=[...new Map(pool.map(p=>[p.id,p])).values()];
    // Sprint 12: ilk sorular atölyelerde duyulup tekrar zamanı gelen kelimelerden (en çok 3)
    const rev=revDue().slice(0,3);S={k:'quiz',pool,q:0,stars:0,y,rev};qRound()}
  const qArt=p=>p.a?art(p.a):svgOf(p);
  function qRound(){const n=S.y?2:3;let ask,opts;
    if(S.rev&&S.rev.length){ask=S.rev.shift();const w=st().w||{},oth=sh(Object.keys(w).filter(k=>'w:'+k!==ask.id&&w[k].a&&w[k].a!==ask.a&&G(w[k].a)).map(k=>({id:'w:'+k,en:k,tr:w[k].tr,a:w[k].a})));
      const more=oth.length>=n-1?oth:oth.concat(sh(S.pool));opts=sh([ask].concat(more.slice(0,n-1)))}
    else{ask=sh(S.pool)[0];opts=sh([ask].concat(sh(S.pool.filter(p=>p.id!==ask.id)).slice(0,n-1)))}S.ask=ask;S.tries=0;S.opts=opts;
    body().innerHTML=`<div class="a7-stage a7-short">${bg('s_quiz')}<span class="a7-ch a7-chR">${art('c_babi_quiz')}</span><div class="a7-bub"><b lang="en">Find the ${esc(ask.en)}!</b><small>${esc(cap(ask.tr||''))} hangisi? Umi seninle aynı takımda!</small></div></div>
      <div class="a7-stars" aria-label="${S.q} soru">${[0,1,2,3,4].map(i=>`<span class="${i<S.q?'on':''}">⭐</span>`).join('')}</div>
      <div class="a7-grid a7-q${n}">${opts.map(p=>`<button class="a7-pick" data-qa="${esc(p.id)}" aria-label="${esc(p.tr||p.en)}">${qArt(p)}</button>`).join('')}</div>
      <div class="a7-row"><button class="a7-b" data-qsay="1">${qBtn('🔊','Tekrar')}</button><button class="a7-b" data-a7="menu">${qBtn('🏘️','Atölyeler')}</button></div>`;
    guide(`Find the ${ask.en}!`,`${cap(ask.tr||ask.en)} hangisi?`)}
  function qPick(id){if(!S||S.k!=='quiz')return;const b=document.querySelector(`[data-qa="${id}"]`);
    const isW=String(S.ask.id).startsWith('w:');
    if(id===S.ask.id){SFX.ok();b.classList.add('a7-right');guide(`Yes! The ${S.ask.en}! Team Umi!`,`Evet! ${cap(S.ask.tr||'')}! Takım Umi harika!`);if(isW){if(!S.tries)revDone(S.ask.en,true)}else try{hw(S.ask.en,S.ask.tr||'','yarisma')}catch(e){}S.q++;
      if(S.q>=5){const first=badge('yarisma');setTimeout(()=>done(first?'b_quiz':'','Çift dil şampiyonu','Bilingual champion','yarisma',()=>yarisma()),1000)}else setTimeout(qRound,1300)}
    else{SFX.tap();b.classList.add('dim');const w=(S.opts||[]).find(o=>o.id===id)||byId(id);if(isW&&!S.tries)revDone(S.ask.en,false);S.tries++;guide(`That is a ${w?w.en:''}. Find the ${S.ask.en}!`,`O ${w?w.tr:''}. ${cap(S.ask.tr||'')} hangisi?`);if(S.tries>1){const r=document.querySelector(`[data-qa="${S.ask.id}"]`);if(r)r.classList.add('a7-glow')}}}
  // ---------- bitiş kartı ----------
  const ECO_ROOMS=['geri','trafik','mevsim','gun'];
  function done(bk,tr,en,room,again){const B=body();const cel=bk?(ECO_ROOMS.includes(room)?'s_eco':'s_star'):'';B.insertAdjacentHTML('beforeend',`<section class="ks-card a7-done${cel&&G(cel)?' a7-cel':''}" id="a7Done">${cel&&G(cel)?`<span class="a7-celbg" aria-hidden="true">${bg(cel)}</span>`:''}${bk?`<span class="a7-badge">${art(bk)}</span><h3>Yeni rozet: ${esc(tr)}</h3><small lang="en">${esc(en)}</small>`:'<h3>Harika iş! 👏</h3>'}
      <div class="a7-row"><button class="a7-b" id="a7Again">${qBtn('🔁','Yeniden')}</button><button class="a7-b" data-a7="menu">${qBtn('🏘️','Atölyeler')}</button></div></section>`);
    S=Object.assign(S||{},{again:again||(()=>open(room))});const d=$a('a7Done');if(d&&d.scrollIntoView)try{d.scrollIntoView({block:'nearest'})}catch(e){}}
  function visit(k){try{const s=st(),d=dk();if(!s.day||s.day.d!==d)s.day={d,r:[]};if(!s.day.r.includes(k)){s.day.r.push(k);save()}
    // Sprint 12 · Kasaba pasaportu: atölyeye ilk girişte damga (seri ya da eksik gün yok; yalnız biriken anılar). vc: ziyaret sayısı (ebeveyn önerisi için)
    s.vc=s.vc||{};s.vc[k]=(s.vc[k]||0)+1;s.pas=s.pas||{};if(!s.pas[k]){s.pas[k]=d;save();setTimeout(()=>stampFx(k),700)}else save()}catch(e){}}
  function roomList(){return ROOMS.map(([k,i,tr,en])=>({k,i,tr,en})).concat(EXTRA.map(r=>({k:r.k,i:r.i,tr:r.tr,en:r.en})))}
  function stampFx(k){const r=roomList().find(x=>x.k===k);if(!r||scr!=='at7')return;try{SFX.pop()}catch(e){}
    const el=document.createElement('div');el.className='a7-stampfx';el.setAttribute('aria-hidden','true');el.innerHTML=`<span>${art(r.i)}</span><b>🛂</b>`;document.body.appendChild(el);setTimeout(()=>el.remove(),1600)}
  // damgalar: atölyeler (ilk giriş ya da daha önce kazanılmış rozet) + Keşif kategorileri (bir kart keşfedilmişse)
  function stamps(){const s=st(),pas=s.pas||{},b=s.b||{};const R=roomList().map(r=>({k:r.k,ic:art(r.i),tr:r.tr,en:r.en,on:!!(pas[r.k]||b[r.k])}));
    const K=(typeof KESIF!=='undefined'?KESIF:[]).map(c=>({k:'ks:'+c.id,ic:String(c.ikon||'').replace(/^<svg /,'<svg aria-hidden="true" '),tr:c.ad,en:c.en,on:c.gruplar.some(g=>g.kartlar.some(x=>(P.kesif||{})[x.id]))}));return R.concat(K)}
  function pasHtml(y){const L=stamps(),n=L.filter(x=>x.on).length;
    return `<div class="a7-pas" id="a7Pas"><div class="a7-pash"><b>🛂 Kasaba pasaportu</b><small lang="en">Town passport</small>${y?'':`<i>${n} / ${L.length}</i>`}</div>
      <div class="a7-pasg">${L.map(x=>`<span class="a7-st${x.on?' on':''}" title="${esc(x.tr)}"><span class="a7-sti">${x.ic}</span><small>${esc(x.tr)}</small></span>`).join('')}</div>${odaPas()}</div>`}
  // Sprint 25 B · Keşif odaları sayfası: yalnız oyunu bitirilmiş odaların damgası (kitler.js odaKazan → P.at25.pas); boş kutu yok, sayı yok
  function odaPas(){const O=(P&&P.at25&&P.at25.pas)||{},L=Object.keys(O).map(n=>Object.assign({n:+n},O[n])).sort((a,b)=>a.d<b.d?-1:1);if(!L.length)return '';
    return `<div class="a7-pash a7-pash2" id="a7PasOda"><b>🧭 Keşif odaları</b><small lang="en">Discovery rooms</small></div><div class="a7-pasg">${L.map(x=>`<span class="a7-st on" title="${esc(x.t)}" data-pasoda="${x.n}"><span class="a7-sti a7-stem" aria-hidden="true">${esc(x.em||'🧭')}</span><small>${esc(x.t)}</small></span>`).join('')}</div>`}
  function open(k){visit(k);const x=EXTRA.find(r=>r.k===k);if(x){S={k:'x:'+k};return x.open()}({firin:()=>firin(),vet,mevsim,yarisma}[k]||menu)()}
  // ---------- olaylar ----------
  $('at7').addEventListener('click',e=>{const t=e.target;let b;
    if((b=t.closest('[data-a7]'))){SFX.tap();return b.dataset.a7==='menu'?menu():open(b.dataset.a7)}
    if((b=t.closest('[data-fb]')))return fStep(+b.dataset.fb);if(t.closest('[data-ftake]'))return fTake();if(t.closest('[data-fgive]'))return fGive();
    if(t.closest('[data-a7fam]')){SFX.tap();return famOrder()}
    if((b=t.closest('[data-fon]'))){S.n=+b.dataset.fon;document.querySelectorAll('[data-fon]').forEach(x=>x.classList.toggle('on',x===b));SFX.tap();return}
    if((b=t.closest('[data-fof]')))return firin({f:b.dataset.fof,n:S&&S.n||2});
    if((b=t.closest('[data-vp]')))return vetPet(b.dataset.vp);if((b=t.closest('[data-vt]')))return vetTool(b.dataset.vt);
    if((b=t.closest('[data-a7m]'))){SFX.tap();document.querySelectorAll('[data-a7m]').forEach(x=>x.classList.toggle('on',x===b));return b.dataset.a7m==='gun'?gun():(S={k:'mevsim',round:0},mRound())}
    if((b=t.closest('[data-ms]')))return mPick(b.dataset.ms);if((b=t.closest('[data-gd]')))return gPick(b.dataset.gd);
    if((b=t.closest('[data-qa]')))return qPick(b.dataset.qa);if(t.closest('[data-qsay]')&&S&&S.ask)return guide(`Find the ${S.ask.en}!`,`${cap(S.ask.tr||S.ask.en)} hangisi?`);
    if(t.closest('#a7Again')){SFX.tap();const g=S&&S.again;return g?g():menu()}});
  // ---------- ana ekran kartı + mevsim penceresi (öneri B) ----------
  const SEASON_WORDS={winter:[['snow','kar'],['coat','mont'],['snowman','kardan adam']],spring:[['flower','çiçek'],['bee','arı'],['rain','yağmur']],summer:[['sun','güneş'],['sea','deniz'],['ice cream','dondurma']],autumn:[['leaf','yaprak'],['apple','elma'],['umbrella','şemsiye']]};
  const SEASON_TR={winter:'Kış',spring:'İlkbahar',summer:'Yaz',autumn:'Sonbahar'};
  function season(d){const m=(d||new Date()).getMonth();return m===11||m<2?'winter':m<5?'spring':m<8?'summer':'autumn'}
  function hubCard(){if(!P)return;const at=$('hubKesif')||$('hubKahraman')||$('hubTema')||$('hubHero');if(!at)return;let c=$('hubAt7');
    if(!c){at.insertAdjacentHTML('afterend','<button class="hub-ks hub-a7" id="hubAt7" aria-label="Kasaba Atölyeleri"></button>');c=$('hubAt7')}
    const s=season(),w=SEASON_WORDS[s],ic={winter:'❄️',spring:'🌸',summer:'☀️',autumn:'🍂'}[s];document.documentElement.dataset.mevsim=s;
    c.innerHTML=`<span class="hk-i" aria-hidden="true">🧁</span><span class="hk-t"><small>Fırın · Veteriner · Trafik · Doktor ve daha fazlası</small><b>Kasaba Atölyeleri</b></span><span class="a7-win" aria-label="${SEASON_TR[s]} penceresi"><span aria-hidden="true">${ic}</span><small>${SEASON_TR[s]}</small><i lang="en">${w.map(x=>x[0]).join(' · ')}</i></span>`}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#hubAt7')){SFX.tap();show('at7')}});
  // ---------- Hazinem: rozetler + kilometre taşları ----------
  const BADGES=[['firin','b_chef','Şef yıldızı'],['vet','b_vet','Veteriner kahramanı'],['mevsim','b_season','Mevsim bilgini'],['gun','b_season','Gün ustası'],['yarisma','b_quiz','Çift dil şampiyonu']];const MS_EXTRA=[];
  function paintedN(){try{return typeof SAYAC!=='undefined'&&SAYAC.resim?SAYAC.resim():Object.keys(P.fills||{}).length}catch(e){return 0}}
  async function hazine(){const h=$('hazine');if(!h||h.hidden||!P)return;try{await loadAll()}catch(e){return}if(!$('hazine'))return;let x=$('a7Hz');
    if(!x){h.insertAdjacentHTML('beforeend','<div class="a7-hz" id="a7Hz"></div>');x=$('a7Hz')}const s=st(),pn=paintedN(),wn=(P.learned||[]).length,y=young();
    const got=BADGES.filter(b=>s.b[b[0]]);
    x.innerHTML=pasHtml(y)+`${got.length?`<div class="a7-hzb" aria-label="Atölye rozetleri">${got.map(b=>`<span class="a7-hzi" title="${b[2]}">${art(b[1])}<small>${b[2]}</small></span>`).join('')}</div>`:''}
      <div class="a7-ms"><span class="a7-msi${pn>=300?' on':''}">${art('m_ribbon')}</span><span><b>${y?'Boyama kurdelesi':'300 boyama kurdelesi'}</b><small lang="en">${y?'Coloring ribbon':'300 pictures'}</small><i class="a7-bar"><i style="width:${Math.min(100,pn/3)}%"></i></i></span></div>
      ${MS_EXTRA.map(m=>`<div class="a7-ms"><span class="a7-msi${pn>=m.n?' on':''}">${art(m.k)}</span><span><b>${y?m.tr.replace(/\d+ /,''):m.tr}</b><small lang="en">${y?m.en.replace(/\d+ /,''):m.en}</small><i class="a7-bar"><i style="width:${Math.min(100,pn/m.n*100)}%"></i></i></span></div>`).join('')}<div class="a7-ms"><span class="a7-msi${wn>=50?' on':''}">${art('m_seal')}</span><span><b>İki dil mührü</b><small lang="en">${y?'Word seal':'50 words'}</small><i class="a7-bar"><i style="width:${Math.min(100,wn*2)}%"></i></i></span></div>`}
  SHOW_HOOKS.push(id=>{if(id!=='at7')allOpen=false;if(id==='at7'){loadAll().then(()=>{if(scr==='at7')menu()}).catch(()=>{body().innerHTML='<p>…</p>'});body().innerHTML='<p class="kk-load">…</p>'}
    if(id==='hub')hubCard();if(id==='album')setTimeout(hazine,30)});
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#albTop [data-at]'))setTimeout(hazine,30)});
  // ---------- ebeveyn (Gelişim): atölyelerde neler yaptı? + atölye kelime kartları yazdır ----------
  const ROOM_TR={firin:'Fırın',vet:'Veteriner',mevsim:'Mevsimler',gun:'Günüm',yarisma:'Bilgi Yarışması',geri:'Geri Dönüşüm',trafik:'Trafik',muhendis:'Minik Mühendis',doktor:'Minik Doktor',duyu:'Beş Duyu',saglik:'Sağlıklı Gün'};
  function words(days){const s=st(),from=Date.now()-(days||7)*864e5;return Object.entries(s.w||{}).filter(([k,v])=>v.t>=from).sort((a,b)=>b[1].t-a[1].t).map(([k,v])=>({en:k,tr:v.tr,src:v.src}))}
  function parCard(){const gel=document.querySelector('#parent .card[data-pt="gel"]');if(!gel||!P)return;let c=$('pAtolye');if(!c){gel.insertAdjacentHTML('beforebegin','<div class="card" id="pAtolye" data-pt="gel"></div>');c=$('pAtolye')}
    const s=st(),bs=Object.keys(s.b||{}).filter(k=>ROOM_TR[k]),W=words(7),ks=Object.keys(P.kesif||{}).length,tot=typeof KESIF!=='undefined'?KESIF.reduce((a,x)=>a+x.gruplar.reduce((b,g)=>b+g.kartlar.length,0),0):0;
    c.innerHTML=`<h3>Atölyelerde neler yaptı?</h3>
      <p class="small" style="margin:0 0 6px">${bs.length?`Tamamlanan atölyeler: <b>${bs.map(k=>ROOM_TR[k]).join(', ')}</b>`:'Henüz bir atölye bitirmedi; Kasaba Atölyeleri ana ekrandaki "Kasabada bugün" rafında.'}</p>
      <p class="small" style="margin:0 0 6px">Keşif Merkezi: <b>${ks}</b> / ${tot} kart keşfedildi.</p>
      ${W.length?`<p class="small" style="margin:0 0 4px">Bu hafta atölyelerde duyduğu kelimeler (${W.length}):</p><div class="pa-w">${W.slice(0,18).map(w=>`<span><b lang="en">${esc(w.en)}</b>${w.tr?' · '+esc(w.tr):''}</span>`).join('')}</div>
        <div class="tools" style="justify-content:flex-start"><button class="btn sm" id="pAtPrint">Atölye kelime kartlarını yazdır</button></div>`:''}
      <div class="tools" style="justify-content:flex-start"><button class="btn sm" id="pPasPrint">Kasaba pasaportunu yazdır</button></div>`;tryCard()}
  // Sprint 12 · öneri B: "Bu hafta neyi birlikte deneyelim?" — en az girilen atölye + en çok tekrar gereken kelime → evde 2 dakikalık tek öneri (hafta boyunca aynı)
  const HOME={firin:['Mutfakta birlikte bir şey hazırlarken sırayı İngilizce söyleyin: "First wash, then cut, last eat!"','first, then, last'],
    vet:['Oyuncak bir hayvanı birlikte muayene edin: önce fırçalayın, sonra kalbini dinleyin, en son yara bandı.','brush, listen, bandage'],
    mevsim:['Pencereden bakıp havayı birlikte söyleyin: "Today is sunny!" ya da "Today is rainy!"','sunny, rainy, windy'],
    yarisma:['Evde üç eşyayı gösterin; çocuk İngilizcesini söylesin, sonra rolleri değiştirin.','what is this?'],
    geri:['Çöpü ayırırken kutulara birlikte ad verin: paper, plastic, glass.','paper, plastic, glass'],
    trafik:['Yürüyüşte yaya geçidinde "Stop… Go!" oyunu oynayın; kırmızıda durun, yeşilde yürüyün.','stop, go'],
    muhendis:['Yastık, kitap ya da bardaklardan birlikte bir köprü kurun ve oyuncakları üstünden geçirin.','bridge, tall, strong'],
    doktor:['Gözler kapalı bir meyveyi koklayıp tadın; ne olduğunu birlikte tahmin edin: "I can smell… I can taste…"','smell, taste'],
    saglik:['Diş fırçalarken tekerlemeyi birlikte söyleyin: "Brush, brush, brush your teeth!"','brush, wash, drink']};
  function weekTry(){const s=st(),vc=s.vc||{},R=roomList().filter(r=>HOME[r.k]),wk=Math.floor((Date.now()/864e5+3)/7);
    if(!R.length)return null;const min=Math.min(...R.map(r=>vc[r.k]||0)),cand=R.filter(r=>(vc[r.k]||0)===min),room=cand[wk%cand.length];
    const w=s.w||{},ws=Object.keys(w).sort((a,b)=>(w[a].lv||0)-(w[b].lv||0)||w[a].r-w[b].r);let word=ws.length?{en:ws[0],tr:w[ws[0]].tr}:null;
    if(!word){try{const d=loopDue().map(byId).filter(Boolean)[0];if(d)word={en:d.en,tr:d.tr}}catch(e){}}
    return {room,tip:HOME[room.k][0],words:HOME[room.k][1],word}}
  function tryCard(){const plan=$('pPlan');if(!plan||!P)return;let c=$('pTry');if(!c){plan.insertAdjacentHTML('beforebegin','<div class="card" id="pTry" data-pt="plan"></div>');c=$('pTry')}
    const t=weekTry();if(!t){c.hidden=true;return}c.hidden=false;
    c.innerHTML=`<h3>Bu hafta neyi birlikte deneyelim?</h3><p class="small" style="margin:0 0 6px">Evde 2 dakikalık tek öneri. <b>${esc(t.room.tr)}</b> atölyesine en az girdi; ekran dışında birlikte deneyin:</p>
      <p style="margin:0 0 6px">🏠 ${esc(t.tip)}</p><p class="small" style="margin:0">Kullanılacak kelimeler: <b lang="en">${esc(t.words)}</b>${t.word?` · Tekrar zamanı gelen kelime: <b lang="en">${esc(t.word.en)}</b>${t.word.tr?' ('+esc(t.word.tr)+')':''}`:''}</p>`}
  function printPas(){const L=stamps(),nm=(P&&P.name)||'';const w=window.open('','_blank');if(!w){toast('Yazdırma penceresi açılamadı');return}const E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    w.document.write(`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Kasaba pasaportu</title><style>body{font-family:system-ui,sans-serif;margin:16px;color:#1d2a6b}h1{margin:0 0 4px}.g{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:12px}
      .s{border:3px dashed #2B2A4C;border-radius:50%;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:8px;break-inside:avoid}.s svg{width:56%;height:auto}.s small{font-size:12px}.s.off svg{opacity:.18}.s.on{border-style:solid;border-color:#d63a30}</style></head><body>
      <h1>🛂 Kasaba pasaportu</h1><p>${E(nm)} · Town passport</p><div class="g">${L.map(x=>`<div class="s ${x.on?'on':'off'}">${x.ic}<small>${E(x.tr)}</small></div>`).join('')}</div></body></html>`);
    w.document.close();setTimeout(()=>{try{w.print()}catch(e){}},300)}
  function printCards(){const W=words(7).slice(0,24);if(!W.length)return;const sc=String(G('s_flash')||'');const E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const w=window.open('','_blank');if(!w){toast('Yazdırma penceresi açılamadı');return}
    w.document.write(`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Atölye kelime kartları</title><style>body{font-family:system-ui,sans-serif;margin:16px;color:#1d2a6b}.hd{height:140px;border:3px solid #2B2A4C;border-radius:18px;overflow:hidden;margin-bottom:12px}.hd svg{width:100%;height:100%}
      .g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.c{border:3px dashed #2B2A4C;border-radius:16px;padding:18px 8px;text-align:center;break-inside:avoid}.c b{display:block;font-size:22px}.c span{font-size:15px}</style></head><body>
      <div class="hd">${sc.replace(/^<svg /,'<svg preserveAspectRatio="xMidYMid slice" ')}</div><h2>Bu haftanın atölye kelimeleri</h2><div class="g">${W.map(x=>`<div class="c"><b lang="en">${E(x.en)}</b><span>${E(x.tr)}</span></div>`).join('')}</div></body></html>`);
    w.document.close();setTimeout(()=>{try{w.print()}catch(e){}},300)}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#pAtPrint')){sLoad().then(printCards).catch(printCards)}});
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#pPasPrint')){loadAll().then(printPas).catch(printPas)}});
  SHOW_HOOKS.push(id=>{if(id==='parent'){parCard();sLoad().catch(()=>{})}});
  window.BDS_AT7={open,menu,suggest,roomList:()=>roomList(),loadAll:()=>loadAll(),showAll:()=>{allOpen=true;menu()},season,words,revDue,revDone,stamps,weekTry,xLoad,get state(){return S},st,
    // Sprint 8 ortak yardımcılar
    addRoom:r=>{if(!EXTRA.some(x=>x.k===r.k))EXTRA.push(r)},addBadge:b=>BADGES.push(b),addMilestone:m=>MS_EXTRA.push(m),
    h:{art,bg,badge,hw,done:(bk,tr,en,room,again)=>done(bk,tr,en,room,again),body,title:t=>{$a('a7H').textContent=t},sh,setState:x=>{S=x}}};
})();
