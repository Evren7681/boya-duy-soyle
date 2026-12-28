// atolye38.js · Sprint 38: Keşif odalarına "Umi soruyor" oyunu (O1), oda gezgini (A), ebeveyn "Keşif'te öğrendikleri" (B).
//  · O1 Her Keşif odasında #ksOyna "▶ Oyna": Umi odadaki kartlardan birini sorar ("Where is the dolphin?"), çocuk karta dokunur. 3 soru.
//       Yanlış yok: başka karta dokunulursa o kartın sesi çalmaz, Umi doğrusunu parlatır (.ks-dogru) ve adını söyler. Puan / süre yok.
//       Doğru karta dokunuş Keşif'in kendi işleyicisine gider (kelime dinlenir, "keşfedildi" işaretlenir).
//  · A  Oyun bitince #ksGez: aynı konuda başka bir oda önerilir ("Liman'ı sevdin, Denizaltı'ya da bak!"), tek dokunuşla geçilir.
//  · B  Ebeveyn #pKesif (Özet): bu hafta oynanan odalar ve bulunan kelimeler, evde tek cümlelik oyun önerisi. Veri P.at38.log (son 60).
// app.js / kesif-ekran.js adlarını doğrudan kullanır (P, KESIF, guide, SFX, save, esc, dk, SHOW_HOOKS).
(function(){'use strict';
  if(typeof P==='undefined'||typeof KESIF==='undefined')return;
  const $a=id=>document.getElementById(id);
  const SORU=3;
  /* aynı konudaki oda (iki yönlü); tabloda yoksa en az gezilmiş oda */
  const KOMSU={liman:'denizalti',denizalti:'liman',sato:'masal',masal:'sato',carsi:'esnaf',esnaf:'carsi',ekspres:'uzay',uzay:'ekspres',agacev:'gozlem',gozlem:'agacev',comlek:'muze',muze:'comlek',
    /* Sprint 39: yeni dünyalar (tek yön; eski çiftler değişmez) */ruzgar:'ekspres',elma:'carsi',dere:'liman',kelebek:'gozlem',fener:'agacev',papatya:'elma',
    gokkusagi:'senlik',hatira:'muze',balon:'ekspres',hazine:'liman'};
  const st=()=>{P.at38=P.at38||{};P.at38.log=P.at38.log||[];return P.at38};
  const oda=()=>{const r=$a('ksRoom');return r&&!r.hidden?r.dataset.room:null};
  const kat=id=>KESIF.find(c=>c.id===id);
  const kartlar=c=>{const m=new Map();(c?c.gruplar:[]).forEach(g=>g.kartlar.forEach(k=>{if(!m.has(k.id))m.set(k.id,k)}));return [...m.values()]};
  const cap=s=>String(s||'').charAt(0).toLocaleUpperCase('tr')+String(s||'').slice(1);
  let O=null;/* {room, sor:[kart], i, bulunan:[]} */
  // ---------- O1 oyun ----------
  function dugme(){const r=oda(),s=$a('ksStat');let b=$a('ksOyna');if(!r||!s){if(b)b.remove();return}
    if(!b){s.insertAdjacentHTML('afterend','<button class="ks-oyna" id="ksOyna" aria-label="Oyna: Umi soruyor"><span aria-hidden="true">▶</span> <b>Oyna</b> <small lang="en">Where is it?</small></button>');b=$a('ksOyna')}
    b.hidden=!!(O&&O.room===r&&O.i<O.sor.length)}
  function bant(){let x=$a('ksSoru');const r=oda();if(!O||O.room!==r){if(x)x.remove();return}
    if(!x){const s=$a('ksOyna')||$a('ksStat');if(!s)return;s.insertAdjacentHTML('afterend','<div class="ks-soru" id="ksSoru" aria-live="polite"></div>');x=$a('ksSoru')}
    if(O.i<O.sor.length){const k=O.sor[O.i];x.innerHTML=`<span class="ks-sn" aria-hidden="true">${'●'.repeat(O.i)}${'○'.repeat(O.sor.length-O.i)}</span> <b lang="en">Where is the ${esc(k.en)}?</b> <small>${esc(cap(k.tr))} nerede?</small>`}
    else{const n=gezOda(O.room),c=n&&kat(n),me=kat(O.room);
      x.innerHTML=`<span aria-hidden="true">✨</span> <b lang="en">Great listening!</b> <small>Çok güzel dinledin!</small>`+(c?`<button class="ks-gez" id="ksGez" data-kscat="${esc(c.id)}" aria-label="${esc(c.ad)} odasına git"><span>${esc(me?me.ad:'')} sevdin, <b>${esc(c.ad)}</b> odasına da bak!</span><em aria-hidden="true">▶</em></button>`:'')}}
  function sor(){if(!O)return;bant();dugme();if(O.i>=O.sor.length)return;const k=O.sor[O.i];try{guide(`Where is the ${k.en}?`,`${cap(k.tr)} nerede?`)}catch(e){}}
  function basla(){const r=oda(),c=kat(r);if(!c)return;const L=kartlar(c);if(L.length<2)return;const a=L.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
    O={room:r,sor:a.slice(0,Math.min(SORU,a.length)),i:0,bulunan:[]};document.querySelectorAll('#kesif .ks-dogru').forEach(x=>x.classList.remove('ks-dogru'));sor()}
  function bitti(){SFX.win&&SFX.win();try{guide('Great listening!','Çok güzel dinledin!')}catch(e){}
    const S=st();S.log.push({d:dk(),t:Date.now(),room:O.room,w:O.bulunan.slice()});S.log=S.log.slice(-60);try{save()}catch(e){}bant();dugme();
    const g=$a('ksGez');if(g)setTimeout(()=>{try{const n=kat(g.dataset.kscat),me=kat(O&&O.room);if(n)guide(`Let's visit ${n.en}!`,`${me?me.ad:''} sevdin, ${n.ad} odasına da bak!`)}catch(e){}},1600)}
  // kartlara dokunuş: oyun sürüyorsa önce burası (yakalama aşaması)
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
    if(t.closest('#ksOyna')){e.stopPropagation();SFX.tap&&SFX.tap();basla();return}
    const it=t.closest('#kesif [data-ksk]');if(!it||!O||O.room!==oda()||O.i>=O.sor.length)return;const k=O.sor[O.i];
    if(it.dataset.ksk===k.id){document.querySelectorAll('#kesif .ks-dogru').forEach(x=>x.classList.remove('ks-dogru'));O.bulunan.push(k.id);O.i++;
      /* Keşif'in kendi işleyicisi kelimeyi söyler; sonraki soru onun ardından */setTimeout(()=>{if(!O)return;if(O.i>=O.sor.length)bitti();else sor()},1300);return}
    e.stopPropagation();e.preventDefault();SFX.tap&&SFX.tap();document.querySelectorAll('#kesif .ks-dogru').forEach(x=>x.classList.remove('ks-dogru'));
    const d=document.querySelector(`#kesif [data-ksk="${CSS.escape(k.id)}"]`);if(d){d.classList.add('ks-dogru');try{d.scrollIntoView({block:'center',behavior:'smooth'})}catch(q){}}
    try{guide(`This is the ${k.en}!`,`İşte ${k.tr}!`)}catch(q){}},true);
  // ---------- A oda gezgini ----------
  function gezOda(r){const k=KOMSU[r];if(k&&kat(k))return k;let S={};try{S=P.kesif||{}}catch(e){}
    const puan=c=>kartlar(c).filter(x=>S[x.id]).length/Math.max(1,kartlar(c).length);const L=KESIF.filter(c=>c.id!==r).sort((a,b)=>puan(a)-puan(b));return L[0]&&L[0].id}
  /* oda değişince (kapı ya da #ksGez) oyun durumu sıfırlanır; oda çizilince düğme ve bant yeniden kurulur */
  {const mo=new MutationObserver(()=>{try{if(O&&O.room!==oda())O=null;dugme();bant()}catch(e){}});
    SHOW_HOOKS.push(id=>{if(id==='kesif')setTimeout(()=>{const b=$a('ksBody');if(b&&!b._k38){b._k38=1;mo.observe(b,{childList:true})}const r=$a('ksRoom');if(r&&!r._k38){r._k38=1;mo.observe(r,{attributes:true,attributeFilter:['hidden','data-room']})}dugme();bant()},120);else O=null})}
  // ---------- B ebeveyn ----------
  function pKesif(){const at=$a('pYeni')||$a('pAileHafta')||$a('pSelam')||$a('pBuHafta');let c=$a('pKesif');const yedi=Date.now()-7*864e5;
    const L=(st().log||[]).filter(x=>x.t>=yedi);if(!at||!L.length){if(c)c.remove();return}
    const odalar=[...new Set(L.map(x=>x.room))].map(kat).filter(Boolean),tum=new Map();for(const x of L)for(const id of x.w)for(const o of odalar){const k=kartlar(o).find(q=>q.id===id);if(k){tum.set(id,k);break}}
    const K=[...tum.values()];if(!c){at.insertAdjacentHTML('afterend','<div class="card pkesif" id="pKesif" data-pt="ozet"></div>');c=$a('pKesif')}
    const ornek=K[K.length-1];
    c.innerHTML=`<h3>Keşif'te öğrendikleri</h3><p class="small">Bu hafta ${L.length} kez "Umi soruyor" oynadı, ${odalar.length} oda gezdi: ${odalar.map(o=>esc(o.ad)).join(', ')}.</p>
      <div class="pks-l">${K.slice(-12).map(k=>`<span class="pks-k"><b lang="en">${esc(k.en)}</b> = ${esc(k.tr)}</span>`).join('')}</div>
      ${ornek?`<p class="pks-o"><small>Bu akşam 2 dakikalık oyun</small>Evde bir eşyayı saklayın ve İngilizce sorun: "Where is the ${esc(ornek.en)}?" Bulunca birlikte "${esc(ornek.en)}!" deyin.</p>`:''}`}
  SHOW_HOOKS.push(id=>{if(id==='parent'){setTimeout(pKesif,700);setTimeout(pKesif,1500)}});
  window.BDS_AT38={basla,oyun:()=>O,gezOda,KOMSU,pKesif,SORU};
})();
