// atolye43.js · Sprint 43: kasaba kelimeleri rafta, kardeşler arası teşekkür, sakin ana ekran, "Kim söyledi?", ebeveyn mutfak kartı.
//  · 1  Kelime Rafım "Kasaba dostlarımdan" #krKas: duyulan her kasaba kelimesi karakter resmiyle (söylenenlerde 🎤); 3–4 yaşta yazısız.
//  · 2  Teşekkürler #hubTes: kardeş hediyesi dinlenince (bds-hediye olayı, atolye42) çıkar; açık dost kartı varsa onu, yoksa kalp gönderir (tes:1).
//  · 3  Ana ekranda kasaba/kardeş kartlarından aynı anda en çok 2'si (öncelik: hediye, teşekkür, kardeş selamı, dostun selamı); ötekiler gizli bekler.
//  · A  "Kim söyledi?" #hzKim (Hazinem, 3+ dost kartı açıkken): kelime duyulur, karakter seçilir; 3 tur, süre yok, yanlışta doğru karakter parlar.
//  · B  Ebeveyn #pKasaba içinde #pksYaz: bu haftanın 3 kelimesi mutfak kartı olarak (outOpen; okunuşla).
// app.js / BDS_3D / BDS_AT40 / BDS_AT41 / BDS_AT42 adları doğrudan.
(function(){'use strict';
  if(typeof P==='undefined'||!window.BDS_3D||!window.BDS_AT40||!window.BDS_AT42)return;
  const $a=id=>document.getElementById(id);const B=window.BDS_3D,KEL=window.BDS_AT40.KELIME,K=B.KOK,A42=window.BDS_AT42;
  const genc=()=>{try{return (typeof age==='function'?age():5)<=4}catch(e){return false}};
  const kar=id=>{const M=B.manifest&&B.manifest();return M&&M.karakterler.find(k=>k.id===id)};
  const kapak=k=>K+k.animasyonlar.merhaba.kapak;
  const log=()=>(P&&P.at41&&P.at41.log)||[];
  const tam=id=>!!KEL[id]&&((P.at40&&P.at40.dost&&P.at40.dost[id])||[]).length>=KEL[id].length;
  const aciklar=()=>Object.keys(KEL).filter(tam);
  const OKU={hello:'helo',friend:'frend',flower:'flaur',paint:'peynt',brush:'braş',star:'star',bread:'bred',cake:'keyk',cookie:'kuki',dress:'dres',button:'batın',scissors:'sizırz',
    car:'kar',wheel:'viil',truck:'trak',book:'buk',story:'stori',page:'peyc',apple:'epıl',leaf:'liif',garden:'gardın',slow:'slou',shell:'şel',beach:'biiç',moon:'muun',night:'nayt',owl:'aul'};
  const oku=w=>(typeof PRON!=='undefined'&&PRON[w])||OKU[w]||'';
  // ---------- 1 Kelime Rafım ----------
  function kelimeler(){const soy=(P.at41&&P.at41.soy)||{},g=new Map();
    for(const x of log().slice().reverse()){const w=KEL[x.id]&&KEL[x.id][x.i];if(w&&!g.has(w[0]))g.set(w[0],{id:x.id,i:x.i,w,soy:(soy[w[0]]||0)>=2})}return [...g.values()]}
  function krKas(){const G=$a('krG');if(!G)return;let c=$a('krKas');const L=kelimeler();if(!L.length){if(c)c.remove();return}const y=genc();
    const html=`<h3 class="krk-h"><span aria-hidden="true">🏘️</span> Kasaba dostlarımdan <small lang="en">From my town friends</small></h3><div class="krk-l">${L.slice(0,27).map(o=>{const k=kar(o.id);if(!k)return '';
      return `<button type="button" class="krk-c${o.soy?' soy':''}" data-krk="${o.id}" data-i="${o.i}" aria-label="${esc(k.tr)}: ${esc(o.w[0])} = ${esc(o.w[1])}${o.soy?' (kendin söyledin)':''}"><img src="${kapak(k)}" alt="" decoding="async">${o.soy?'<i class="krk-m" aria-hidden="true">🎤</i>':''}${y?'':`<b lang="en">${esc(o.w[0])}</b><small>${esc(o.w[1])}</small>`}</button>`}).join('')}</div>`;
    if(!c){G.insertAdjacentHTML('beforebegin','<section class="kr-kas" id="krKas"></section>');c=$a('krKas')}c.innerHTML=html}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#krKas [data-krk]');if(!b)return;const k=kar(b.dataset.krk),w=(KEL[b.dataset.krk]||[])[+b.dataset.i];if(!k||!w)return;try{SFX.pop()}catch(q){}
    try{guide(`${w[0]}! ${k.en} says ${w[0]}!`,`${k.tr} diyor ki: ${w[1]} = ${w[0]}`)}catch(q){}try{heard(w[0],w[1],'3d')}catch(q){}});
  // ---------- 2 Teşekkürler ----------
  let SON=null;
  document.addEventListener('bds-hediye',e=>{const x=e.detail;if(!x||x.tes||!x.from)return;SON=x;setTimeout(()=>B.yukle().then(hubTes,()=>{}),1900)});
  function hubTes(){if(typeof scr==='undefined'||scr!=='hub'||!SON)return;let c=$a('hubTes');if(c)return;const at=$a('hubHed')||$a('hubDost')||$a('hubHi')||$a('hubDaily');if(!at)return;
    at.insertAdjacentHTML('afterend',`<button type="button" class="hub-dost hub-tes" id="hubTes" aria-label="${esc(SON.nm)} için teşekkür gönder"><span class="hh-k" aria-hidden="true">💌</span><span class="hd-t"><b lang="en">Thank you, ${esc(SON.nm)}!</b><small>Teşekkür gönder</small></span></button>`)}
  document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('#hubTes');if(!c||!SON)return;const x=SON;SON=null;try{SFX.pop()}catch(q){}
    const L=A42.LS(),A=aciklar(),id=A.find(a=>a!==x.id)||A[0]||null;
    L[x.from]=Object.assign({from:pid,nm:A42.adim(),t:Date.now(),tes:1},id?{id}:{kalp:1});A42.LW(L);
    const k=id&&kar(id);try{guide(`Thank you, ${x.nm}!`,k?`Teşekkürler! ${x.nm} açınca görecek: ${k.tr}.`:`Teşekkürler! ${x.nm} açınca kalbini görecek.`)}catch(q){}
    c.classList.add('bitti');c.querySelector('small').textContent=`💖 Hazır! ${x.nm} açınca görecek.`;setTimeout(()=>{const y=$a('hubTes');if(y)y.remove()},1800)});
  // ---------- 3 ana ekranda en çok 2 kasaba/kardeş kartı ----------
  const SIRA=['hubHed','hubTes','hubSelam','hubDost'];
  function sinir(){let n=0;for(const id of SIRA){const el=$a(id);if(!el)continue;const gizle=n>=2;if(el.hidden!==gizle)el.hidden=gizle;if(!gizle)n++}}
  {const h=$a('hub');if(h)new MutationObserver(()=>{try{sinir()}catch(e){}}).observe(h,{childList:true,subtree:true})}
  // ---------- A Kim söyledi? ----------
  let O=null;
  const karis=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
  function hzKim(){const z=$a('hzDost');let c=$a('hzKim');const A=aciklar();if(!z||A.length<3){if(c)c.remove();return}if(c)return;
    const at=$a('hzGon')||z;at.insertAdjacentHTML('afterend',`<div class="hz-kim" id="hzKim"><button type="button" class="hzk-b" id="hzKimB"><span aria-hidden="true">🎧</span> <b lang="en">Who said it?</b> <small>Kim söyledi?</small></button><div class="hzk-o" id="hzKimO" aria-live="polite"></div></div>`)}
  function tur(){if(!O)return;const A=aciklar();const dogru=A[Math.floor(Math.random()*A.length)],w=KEL[dogru][Math.floor(Math.random()*3)];/* Sprint 44 (B): 2. seviye: aynı karakterin iki kelimesi art arda */const w2=O.lv===2?KEL[dogru].filter(x=>x!==w)[Math.floor(Math.random()*2)]:null;O.d=dogru;O.w=w;O.w2=w2;
    const sec=karis([dogru,...karis(A.filter(x=>x!==dogru)).slice(0,2)]);
    $a('hzKimO').innerHTML=`<p class="hzk-s">${O.lv===2?'<span class="hzk-lv">2</span> ':''}${O.n+1}/3 · <b lang="en">“${esc(w[0])}!”${w2?` “${esc(w2[0])}!”`:''}</b> <button type="button" class="hzk-t" id="hzKimT" aria-label="Tekrar dinle">🔊</button></p><div class="hzk-l">${sec.map(id=>{const k=kar(id);return `<button type="button" class="hzk-c" data-kim="${id}" aria-label="${esc(k.tr)}"><img src="${kapak(k)}" alt="" decoding="async"><small>${esc(k.tr)}</small></button>`}).join('')}</div>`;
    try{if(w2)guide(`Who said: ${w[0]} and ${w2[0]}?`,`Kim söyledi: ${w[0]} ve ${w2[0]}?`);else guide(`Who said: ${w[0]}?`,`Kim söyledi: ${w[0]}?`)}catch(q){}}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
    if(t.closest('#hzKimB')){try{SFX.tap()}catch(q){}O={n:0,lv:1};tur();return}
    if(t.closest('#hzKim2')){try{SFX.tap()}catch(q){}O={n:0,lv:2};tur();return}
    if(t.closest('#hzKimT')&&O){try{say(O.w2?O.w[0]+', '+O.w2[0]:O.w[0])}catch(q){}return}
    const c=t.closest('#hzKimO [data-kim]');if(!c||!O||O.bekle)return;const k=kar(O.d);
    if(c.dataset.kim===O.d){O.bekle=1;c.classList.add('ok');try{SFX.win()}catch(q){}try{guide(`Yes! ${k.en} said ${O.w[0]}!`,`Evet! ${k.tr} söyledi: ${O.w[1]} = ${O.w[0]}`)}catch(q){}try{heard(O.w[0],O.w[1],'3d');if(O.w2)heard(O.w2[0],O.w2[1],'3d')}catch(q){}
      O.n++;setTimeout(()=>{if(!O)return;O.bekle=0;if(O.n>=3){const lv=O.lv;try{P.at43=P.at43||{};P.at43.kim=Math.max(P.at43.kim||0,lv);save()}catch(q){}
        $a('hzKimO').innerHTML=`<p class="hzk-s"><span aria-hidden="true">🌟</span> <b lang="en">${lv===2?'Super!':'Well done!'}</b> Hepsini buldun!</p>${lv===1&&!genc()?'<button type="button" class="hzk-b hzk-2" id="hzKim2"><span aria-hidden="true">⭐</span> <b lang="en">Level 2</b> <small>İki kelime, tek dost</small></button>':''}`;
        try{if(lv===2)guide('Super! Two words, one friend. You are a great listener!','Süper! İki kelime, tek dost. Çok iyi dinliyorsun!');else guide('Well done! You know your town friends!','Aferin! Kasaba dostlarını tanıyorsun!')}catch(q){}O=null}else tur()},1600)}
    else{const d=document.querySelector(`#hzKimO [data-kim="${O.d}"]`);if(d){d.classList.remove('ipucu');void d.offsetWidth;d.classList.add('ipucu')}try{guide(`Listen: ${O.w[0]}! It was ${k.en}.`,`Dinle: ${O.w[0]}! Bunu ${k.tr} söyledi.`)}catch(q){}}});
  {const mo=new MutationObserver(()=>{if($a('hzDost')&&!$a('hzKim'))hzKim()});SHOW_HOOKS.push(id=>{O=null;if(id==='album')setTimeout(()=>{const h=$a('hazine');if(h&&!h._k43){h._k43=1;mo.observe(h,{childList:true,subtree:true})}hzKim()},700)})}
  // ---------- B ebeveyn mutfak kartı ----------
  function haftaKel(){const yedi=Date.now()-7*864e5,g=new Map();for(const x of log().filter(x=>x.t>=yedi).reverse()){const w=KEL[x.id]&&KEL[x.id][x.i];if(w&&!g.has(w[0]))g.set(w[0],{id:x.id,w})}return [...g.values()]}
  const mutfakL=()=>haftaKel().filter(o=>byId(o.w[0])).slice(0,3);
  function pksYaz(){const c=$a('pKasaba');if(!c||$a('pksYaz')||!mutfakL().length)return;c.insertAdjacentHTML('beforeend','<div class="tools" style="justify-content:flex-start"><button class="btn sm" id="pksYaz">🖨️ Mutfak kartı</button></div>')}
  function mutfakOut(){const L=mutfakL(),items=L.map(o=>byId(o.w[0])),title='Bu hafta evde söyleyin';
    return {title:'Mutfak kartı',name:'mutfak-karti.png',text:title+'\n'+L.map(o=>{const k=kar(o.id);return `${o.w[0]} (${oku(o.w[0])}) - ${o.w[1]}${k?' · '+k.tr:''}`}).join('\n'),svg:outCards(items,title),
      html:`<h1 style="margin:4mm 0">${title}</h1><div class="ws">${L.map((o,i)=>{const k=kar(o.id);return `<div>${svgOf(items[i])}<div class="trc">${esc(o.w[0])}</div><div>${esc(o.w[1])}</div>${oku(o.w[0])?`<div><small>okunuşu: ${esc(oku(o.w[0]))}</small></div>`:''}${k?`<div><small>${esc(k.tr)} öğretti</small></div>`:''}</div>`}).join('')}</div>`}}
  document.addEventListener('click',e=>{if(!(e.target.closest&&e.target.closest('#pksYaz')))return;try{SFX.tap()}catch(q){}if(mutfakL().length)outOpen(mutfakOut())});
  SHOW_HOOKS.push(id=>{if(id==='kraf')setTimeout(()=>B.yukle().then(krKas,()=>{}),60);if(id==='parent'){setTimeout(pksYaz,1900);setTimeout(pksYaz,2700)}if(id==='hub')setTimeout(sinir,0);if(id!=='hub')SON=null});
  window.BDS_AT43={kelimeler,krKas,hubTes,sinir,SIRA,hzKim,mutfakOut,mutfakL,OKU,oyun:()=>O};
})();
