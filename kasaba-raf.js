// kasaba-raf.js — Sprint 9: ana ekranı sadeleştirir.
//  · "Kasabada bugün" rafı: Keşif Merkezi, Kasaba Atölyeleri, Kahramanım, Haftanın teması kartları alt alta yerine yatay kaydırılan tek rafta (kartlar kaldırılmaz, yalnız taşınır)
//  · Kasaba sokağı: haritanın hemen altında Fırın / Klinik / Park tabelaları; dokununca ilgili atölye doğrudan açılır (okumadan ulaşılır)
//  · Haftanın atölyesi (öneri B): haftanın temasına bağlı atölyenin tabelası hafifçe parlar
// app.js adlarını doğrudan kullanır; diğer modüllerin hub kartlarını taşır, kendisi kart üretmez.
(function(){
  if(typeof SHOW_HOOKS==='undefined')return;
  const CARDS=['hubKesif','hubAt7','hubKahraman','hubTema'];
  const RES={firin:'sahneler/firin-ayi',vet:'masal-kapaklari/vet_sneezing_pipo',geri:'zeminler/park'}; // Flow 3D; resim gelmezse simge görünür
  const STREET=[['firin','🧁','Fırın','Bakery'],['vet','🐾','Klinik','Clinic'],['geri','♻️','Park','Park']];
  // haftanın teması → haftanın atölyesi (tema yoksa haftaya göre döner)
  const TEMA_AT={okyanus:'vet',dinozor:'geri'};
  function weekly(){let t='';try{t=(window.BDS_TEMA&&BDS_TEMA.temaCur().id)||''}catch(e){}if(TEMA_AT[t])return TEMA_AT[t];
    const w=(window.BDS_KABUK&&BDS_KABUK.weekKey&&BDS_KABUK.weekKey())||String(Math.floor(Date.now()/6048e5));let h=0;for(const c of String(w))h=(h*31+c.charCodeAt(0))>>>0;return STREET[h%STREET.length][0]}
  /* sokağın arkası mevsime ve saate göre (Flow 3D, sokak/): 23 Nisan ve 29 Ekim haftasında şenlik, akşam gece, ilkbahar/sonbaharda her altıncı gün yağmur */
  function sokak(d=new Date()){const m=d.getMonth()+1,g=d.getDate(),h=d.getHours();if((m===4&&g>=20&&g<=26)||(m===10&&g>=26))return 'senlik';if(m===12||m<3)return 'kis';if(h>=19||h<6)return 'gece';
    const b=m<6?'ilkbahar':m<9?'yaz':'sonbahar';return b!=='yaz'&&g%6===0?'yagmur':b}
  window.BDS_SOKAK=sokak;
  function arrange(){if(typeof scr!=='undefined'&&scr!=='hub')return;let keep=null;const hero=$('hubHero');if(!hero)return;let raf=$('hubRaf');
    if(!raf){hero.insertAdjacentHTML('afterend','<section class="hub-raf" id="hubRaf" aria-label="Kasabada bugün"><h3 class="hr-h"><span aria-hidden="true">✨</span> Kasabada bugün <small lang="en">Today in town</small></h3><div class="hr-row" id="hubRafRow"></div></section>');raf=$('hubRaf')}
    const row=$('hubRafRow');CARDS.forEach(id=>{const c=$(id);if(c&&c.parentElement!==row)row.appendChild(c)});
    raf.hidden=!row.querySelector('button:not([hidden]),.card:not([hidden]),section:not([hidden])');
    const town=document.querySelector('#hubPortals .town');
        if(town){let st=$('hubStreet');if(!st||st.previousElementSibling!==town){if(st)st.remove();town.insertAdjacentHTML('afterend','<nav class="hub-street" id="hubStreet" aria-label="Kasaba sokağı"></nav>');st=$('hubStreet')}
      st.style.setProperty('--sokak',`url("${new URL('src/assets-pack/flow-3d-v1/sokak/'+sokak()+'.webp',document.baseURI).href}")`);keep=$('hdKutu');if(keep&&keep.parentElement===st)keep.remove();else keep=null;const wk=weekly();st.innerHTML=STREET.map(([k,ic,tr,en])=>`<button class="hs-sign${k===wk?' hs-week':''}" data-street="${k}" aria-label="${tr}${k===wk?' (haftanın atölyesi)':''}"><span class="hs-ic" aria-hidden="true"><i>${ic}</i><img class="f3k" src="src/assets-pack/flow-3d-v1/${RES[k]}.webp" alt="" decoding="async"></span><b>${tr}</b><small lang="en">${en}</small>${k===wk?'<i class="hs-star" aria-hidden="true">⭐</i>':''}</button>`).join('')}
    // hediye kutusu (kabuk.js, kahramanın sahnesine ekler) sokağa: ana ekran uzayınca telefonda ekranın altında kalmasın
    const gift=$('hdKutu')||keep,st2=$('hubStreet');if(gift&&st2&&gift.parentElement!==st2){st2.appendChild(gift);gift.classList.add('hd-street')}if(st2)st2.classList.toggle('hs-4',!!(gift&&gift.parentElement===st2))}
  SHOW_HOOKS.push(id=>{if(id==='hub'){arrange();setTimeout(arrange,0);setTimeout(arrange,400);setTimeout(arrange,1200)}});
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-street]');if(!b)return;SFX.tap();const k=b.dataset.street;(window.BDS_GEC?BDS_GEC.ready:Promise.resolve()).then(()=>{show('at7');
    const go=()=>{if(window.BDS_AT7&&scr==='at7')BDS_AT7.open(k)};setTimeout(()=>{(window.BDS_AT8?BDS_AT8.load():Promise.resolve()).then(()=>setTimeout(go,60)).catch(go)},250)})});
  // ---------- öneri A: akşam kapanışında "Bugün kasabada" (o gün girilen atölyelerden en çok 3 kısa cümle) ----------
  const STORY={firin:['you baked yummy food','fırında lezzetli şeyler pişirdin','🧁'],vet:['you helped a little animal','minik bir hayvana baktın','🐾'],mevsim:['you learned the seasons','mevsimleri öğrendin','🍂'],
    yarisma:['you played the quiz show','bilgi yarışmasında oynadın','🏆'],geri:['you cleaned the park','parkı temizledin','♻️'],trafik:['you crossed the street safely','yolu güvenle geçtin','🚦'],
    muhendis:['you built something amazing','harika bir şey inşa ettin','⚙️'],doktor:['you made Teddy feel better','oyuncak ayıyı iyileştirdin','🩺'],saglik:['you did healthy things','sağlıklı şeyler yaptın','🍎']};
  function today(){try{const s=P&&P.at7&&P.at7.day;if(!s||s.d!==dk())return [];return s.r.filter(k=>STORY[k]).slice(-3)}catch(e){return []}}
  function story(){const st=$('stop');if(!st)return;let c=$('stopStory');const L=today();if(!L.length){if(c)c.remove();return}
    if(!c){st.insertAdjacentHTML('afterbegin','<section class="st-story" id="stopStory" aria-label="Bugün kasabada"></section>');c=$('stopStory')}
    c.innerHTML=`<h3><span aria-hidden="true">🌙</span> Bugün kasabada <small lang="en">Today in town</small></h3><div class="ss-row">${L.map(k=>`<div class="ss-c"><span class="ss-i" aria-hidden="true">${STORY[k][2]}</span><small>${cap(STORY[k][1])}</small></div>`).join('')}</div>`;
    const en=L.map(k=>STORY[k][0]),tr=L.map(k=>STORY[k][1]);const j=(a,w)=>a.length>1?a.slice(0,-1).join(', ')+' '+w+' '+a[a.length-1]:a[0];
    if(c.dataset.d!==dk()+L.join()){c.dataset.d=dk()+L.join();setTimeout(()=>{if(scr==='stop')guide(`Today ${j(en,'and')}!`,`Bugün ${j(tr,'ve')}!`)},900)}}
  SHOW_HOOKS.push(id=>{if(id==='stop')story()});
  window.BDS_RAF={arrange,weekly,today};
})();
