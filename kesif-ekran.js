// kesif-ekran.js — Keşif Merkezi (Sprint 6): Studio S3–S13 sahne ve kartları tek yerde, kart tasarımıyla.
// Önce oda kapıları ızgarası (Sprint 14), kapı açılınca: her kategoride sahne penceresi + "N dostunu keşfet" kart grupları (TR başlık, EN alt yazı, x/N sayaç).
// Karta dokununca TR/EN dinlenir, keşfedildi işaretlenir (P.kesif), kelime defterine yazılır (heard). Puan yok; grup bitince kutlama.
// Veri: kesif.js (KESIF; tools/kesif.mjs ← content/kesif.json), görseller kesif-svg.js (gecikmeli). app.js adlarını doğrudan kullanır.
(function(){
  if(typeof KESIF==='undefined'||typeof P==='undefined')return;
  let sP=null;const sLoad=()=>window.BDS_KESIF_SVG?Promise.resolve():(sP=sP||new Promise((ok,no)=>{const s=document.createElement('script');s.src='kesif-svg.js';s.onload=ok;s.onerror=()=>{sP=null;no()};document.head.appendChild(s)}));
  const SV=()=>window.BDS_KESIF_SVG||{sahne:{},kart:{}};
  const BG=['#BFE3F5','#FFF4CC','#A3E2C8','#FDE2EC','#E8E1F7','#FFE9D6'];
  if(typeof KIDS!=='undefined'&&!KIDS.includes('kesif'))KIDS.push('kesif');
  const seen=()=>{P.kesif=P.kesif||{};return P.kesif};
  const art=(s,cls)=>String(s||'').replace(/^<svg /,`<svg class="${cls}" aria-hidden="true" `);
  let cur=null,room=null;
  // Sprint 14 · K2 (kullanıcının seçtiği tasarım): önce oda kapıları ızgarası, dokununca oda tam ekran; "Odalar" ile geri.
  const DOORS_IC='<svg class="ks-bi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>';
  const STAR='<svg class="ks-dst" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 7 7 .6-5.4 4.7L18.2 22 12 18l-6.2 4 1.6-7.7L2 9.6 9 9z"/></svg>';
  // Sprint 39 · K1 (kullanıcının seçtiği düzen): en yeni dünyalar üstte ayrı şerit; 3–4 yaşta ilk ekranda yalnız onlar + büyük "Bütün odalar" (#ksHepsi).
  //  Açılan liste Keşif'ten çıkana kadar açık kalır (odadan "Odalar" ile dönünce yeniden kapanmaz).
  /* en son eklenen 6 dünya (yeni Studio paketi gelince kendiliğinden değişir) */const YENI_ODA=KESIF.slice(-6).map(x=>x.id);let hepsi=false;
  const genc=()=>{try{return (typeof age==='function'?age():5)<=4}catch(e){return false}};
  const door=(x,S,yeni)=>{const v=x.gruplar.some(g=>g.kartlar.some(k=>S[k.id]));
      return `<button class="ks-door${yeni?' yeni':''}${v?' on':''}${x.id===P.ksLast?' last':''}" role="listitem" data-kscat="${x.id}" aria-label="${esc(x.ad)}${yeni?' (yeni)':''}${v?' (gezildi)':''}"><span class="ks-di" aria-hidden="true">${art(x.ikon,'')}</span><b>${esc(x.ad)}</b>${v?STAR:''}</button>`};
  function doors(){const S=seen();const Y=KESIF.filter(x=>YENI_ODA.includes(x.id)),E=KESIF.filter(x=>!YENI_ODA.includes(x.id));const kapali=genc()&&!hepsi&&Y.length;
    $k('ksDoorsW').innerHTML=(Y.length?`<p class="ks-yh"><span aria-hidden="true">✨</span> <b>Yeni dünyalar</b> <small lang="en">New worlds</small></p><div class="ks-doors ks-yeni" role="list">${Y.map(x=>door(x,S,1)).join('')}</div>`:'')+
      (kapali?`<button class="ks-hepsi" id="ksHepsi" aria-label="Bütün odalar">${DOORS_IC}<span class="qtx">Bütün odalar</span></button>`:
      `${Y.length?'<p class="ks-yh ks-yh2"><b>Bütün odalar</b> <small lang="en">All rooms</small></p>':''}<div class="ks-doors" role="list">${E.map(x=>door(x,S,0)).join('')}</div>`);if(!window.BDS_KESIF_SVG)sLoad().catch(()=>{})}
  document.body.insertAdjacentHTML('beforeend',`<section class="scr" id="kesif"><div class="hdr">${typeof MAPB!=='undefined'?MAPB:''}<h2>Keşif Merkezi</h2></div>
    <div id="ksDoorsW"></div><div id="ksRoom" hidden><div class="ks-rh"><button class="ks-back" id="ksDoors" aria-label="Tüm odalar">${DOORS_IC}<span class="qtx">Odalar</span></button><h3 id="ksRt"></h3></div><div class="ks-stat" id="ksStat"></div><div id="ksBody"></div></div></section>`);
  const $k=id=>document.getElementById(id);
  function total(c){let n=0,s=0;const S=seen();c.gruplar.forEach(g=>g.kartlar.forEach(k=>{n++;if(S[k.id])s++}));return [s,n]}
  function render(){if(!P)return;const L=KESIF;$k('ksDoorsW').hidden=!!room;$k('ksRoom').hidden=!room;if(!room){doors();return}cur=room;cur=cur&&L.find(c=>c.id===cur)?cur:(P.ksLast&&L.find(c=>c.id===P.ksLast)?P.ksLast:L[0].id);const c=L.find(x=>x.id===cur);
    $k('ksRoom').dataset.room=c.id;$k('ksRt').textContent=c.ad;
    const [s,n]=total(c);$k('ksStat').innerHTML=`<span class="ks-pill"><span class="ks-ti" aria-hidden="true">${art(c.ikon,'')}</span>${s}/${n} keşfedildi</span>`;
    const S=seen(),sc=SV().sahne[c.id];
    $k('ksBody').innerHTML=`<section class="ks-card ks-scene"><small class="ks-kick">${esc(c.en.toUpperCase())}</small><h3>${esc(c.pencere)}</h3><div class="ks-win">${sc?art(sc,'ks-sv').replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" '):'<span class="ks-wait">…</span>'}</div></section>`+
      c.gruplar.map((g,gi)=>{const d=g.kartlar.filter(k=>S[k.id]).length;return `<section class="ks-card"><div class="ks-gh"><span><h3>${g.kartlar.length} ${esc(g.ad)}</h3><small>${esc(g.alt)}</small></span><span class="ks-cnt">${d}/${g.kartlar.length}</span></div>
        <div class="ks-grid">${g.kartlar.map((k,i)=>`<button class="ks-item${S[k.id]?' on':''}" data-ksk="${k.id}" data-ksg="${gi}" aria-label="${esc(k.tr)} – ${esc(k.en)}${S[k.id]?' (keşfedildi)':''}"><span class="ks-ic" style="--bg:${BG[i%BG.length]}" aria-hidden="true">${art(SV().kart[k.id],'')}${g.harf?`<i class="ks-l">${esc(k.en[0].toUpperCase())}</i>`:''}</span><b>${esc(cap(k.tr))}</b><small lang="en">${esc(k.en.replace(/\b\w/g,m=>m.toUpperCase()))}</small></button>`).join('')}</div></section>`}).join('');
    if(!window.BDS_KESIF_SVG)sLoad().then(()=>{if(scr==='kesif')render()}).catch(()=>{});}
  $('kesif').addEventListener('click',e=>{const t=e.target;
    if(t.closest('#ksHepsi')){SFX.tap();hepsi=true;doors();try{guide('All the rooms!','Bütün odalar!')}catch(x){}return}
    if(t.closest('#ksDoors')){SFX.tap();room=null;render();scrollTo(0,0);return}
    const tb=t.closest('[data-kscat]');if(tb){SFX.tap();cur=room=tb.dataset.kscat;P.ksLast=cur;save();render();scrollTo(0,0);const c=KESIF.find(x=>x.id===cur);guide(c.en,c.ad);return}
    const it=t.closest('[data-ksk]');if(it){const c=KESIF.find(x=>x.id===cur),g=c.gruplar[+it.dataset.ksg],k=g.kartlar.find(x=>x.id===it.dataset.ksk);if(!k)return;const S=seen(),first=!S[k.id];
      S[k.id]=1;save();SFX.pop();try{heard(k.en,k.tr,'kesif')}catch(x){}
      if(g.harf)guide(`${k.en[0].toUpperCase()} is for ${k.en}!`,`${cap(k.tr)}: ${k.en}. İlk harfi ${k.en[0].toUpperCase()}!`);else guide(cap(k.en)+'!',`${cap(k.tr)} = ${k.en}`);
      it.classList.add('on','ks-pop');setTimeout(()=>it.classList.remove('ks-pop'),500);
      if(first&&g.kartlar.every(x=>S[x.id])){setTimeout(()=>{SFX.win();guide('You found them all!','Hepsini keşfettin!');try{celebrate(()=>{})}catch(x){}},700)}
      const [s,n]=total(c);$k('ksStat').querySelector('.ks-pill').lastChild.textContent=`${s}/${n} keşfedildi`;const cn=it.closest('.ks-card').querySelector('.ks-cnt');if(cn)cn.textContent=`${g.kartlar.filter(x=>S[x.id]).length}/${g.kartlar.length}`}});
  SHOW_HOOKS.push(id=>{if(id==='kesif'){room=null;hepsi=false;render()}if(id==='hub')hubCard()});
  function hubCard(){if(!P)return;const at=$('hubKahraman')||$('hubTema')||$('hubHero');if(!at)return;let c=$('hubKesif');if(!c){at.insertAdjacentHTML('afterend','<button class="hub-ks" id="hubKesif" aria-label="Keşif Merkezi"></button>');c=$('hubKesif')}
    const S=seen();let s=0,n=0;KESIF.forEach(x=>x.gruplar.forEach(g=>g.kartlar.forEach(k=>{n++;if(S[k.id])s++})));
    c.innerHTML=`<span class="hk-i" aria-hidden="true">🧭</span><span class="hk-t"><small>${KESIF.length} keşif alanı</small><b>Keşif Merkezi</b></span><span class="ks-pill" aria-hidden="true">${s}/${n}</span>`}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#hubKesif')){SFX.tap();show('kesif')}});
  window.BDS_KESIF_API={render,total,seen,open:id=>{room=cur=id;render()},doors:()=>{room=null;render()},hepsi:()=>{hepsi=true;if(!room)doors()},YENI_ODA};
})();
