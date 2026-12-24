// yol.js: çıkmaz sokaksız yol. Saf yardımcılar; DOM'a dokunmaz.
// suggest: arama boş dönünce ya da yaş filtresi bir kategoriyi boşaltınca Umi'nin göstereceği 3 resim
// next: "Bitti ✓" sonrası iki resimli kart (Bir daha + Umi'nin önerisi)
// idleTarget: Umi'nin İşaret Parmağı için ekran durumuna göre gösterilecek düğme (3–4 yaşta ayrıca Gölge Parmak eli)
(function(){
  const IDLE_MS=12000,IDLE_MS_MINI=8000;   // 3–4 yaş (okuma bilmeyen) daha erken, 8 sn'de yardım görür (Gölge Parmak)
  const idleMs=age=>age!=null&&age<=4?IDLE_MS_MINI:IDLE_MS;
  const norm=s=>String(s||'').toLocaleLowerCase('tr').trim();
  const hash=str=>{let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
  // pool: yaşa uygun resimler [{id,tr,en,th}]; o.fav: sevilen tema; o.seed: gün/profil
  function suggest(q,pool,o={}){const Q=norm(q),L=(pool||[]).filter(p=>p&&p.th!=='numbers'),seed=String(o.seed||'');
    const sc=p=>{if(!Q)return p.th===o.fav?1:0;const tr=norm(p.tr),en=norm(p.en);let s=0;
      if(Q.length>=2&&(tr.startsWith(Q.slice(0,2))||en.startsWith(Q.slice(0,2))))s+=4;else if(tr[0]===Q[0]||en[0]===Q[0])s+=2;
      if(p.th===o.fav)s+=1;return s};
    const ord=L.map(p=>({p,s:sc(p),h:hash(seed+'|'+p.id)})).sort((a,b)=>b.s-a.s||a.h-b.h);
    const out=[];for(const x of ord){if(out.length>=3)break;if(!out.some(y=>y.th===x.p.th&&x.s===0))out.push(x.p)}
    for(const x of ord){if(out.length>=3)break;if(!out.includes(x.p))out.push(x.p)}
    return out.slice(0,3).map(p=>p.id)}
  // Bitti sonrası: k=etkinlik; "again" aynı etkinlikte yeni tur, "idea" bağlantılı başka etkinlik
  const NEXT={
    mix:{again:{k:'mix',ic:'rainbow',tr:'Bir daha karıştır',en:'Mix again!'},idea:{k:'color',ic:'flower',tr:'Yeni renginle boya',en:'Paint with your new colour!'}},
    lines:{again:{k:'lines',ic:'snail',tr:'Yeni çizgi',en:'One more line!'},idea:{k:'free',ic:'star',tr:'Serbest çiz',en:'Draw anything!'}},
    story:{again:{k:'story',ic:'book',tr:'Yeni masal',en:'A new story!'},idea:{k:'tales',ic:'owl',tr:'Masal dinle',en:'Listen to a story!'}},
    free:{again:{k:'free',ic:'star',tr:'Yeni çizim',en:'Draw again!'},idea:{k:'color',ic:'flower',tr:'Resim boya',en:'Colour a picture!'}},
    tailor:{again:{k:'tailor',ic:'dress',tr:'Yeni kostüm',en:'A new costume!'},idea:{k:'herotale',ic:'owl',tr:'Bu kostümle masala gir',en:'Let us go into a story with your costume!'}},
    garage:{again:{k:'garage',ic:'firetruck',tr:'Yeni araç',en:'A new car!'},idea:{k:'terra',ic:'tree',tr:'Teraryuma gönder',en:'Send it to the terrarium!'}}
  };
  function next(kind){return NEXT[kind]||null}
  // st: {screen, ...durum}; seçici döner (yoksa null)
  function idleTarget(st){if(!st)return null;switch(st.screen){
    case 'color':return st.done?'#dNext':st.filled?null:'#pal button:not(.sel)';
    case 'draw':return st.steps?null:st.ink?'#dwDone':'#dwPal button:not(.sel)';
    case 'mix':return st.sel>=2?'#mixGo':st.result?'#mixDone':'#pots button:not(.sel)';
    case 'mystory':return st.next?'#msNext':st.save?'#msSave':null;
    // garaj: araç seç → (aleti bulmak çocuğun işi: cevabı değil "bir daha dinle"yi göster) → süsle → piste çık → Bitti
    case 'garage':return st.ga==='pick'?'[data-gav]':st.ga==='wash'?(st.care==='done'?'#gaToMod':st.key?null:'#gaAsk'):st.ga==='mod'?'#gaToTrack':st.ga==='done'?'#gaDone':null;
    // Sprint 12: yeni ekranlar. Atölyeler: henüz açılmamış oda ya da sırada bekleyen seçim; Keşif: görülmemiş kart; Kukla: kukla seç → perdeyi aç → kuklaya dokun
    case 'at7':return '.a7-room:not(:has(.a7-ok)),.a7-pick:not(.happy)';
    case 'kesif':{const r=typeof document!=='undefined'&&document.getElementById('ksRoom');return r&&r.hidden?'.ks-door:not(.on)':'.ks-item:not(.on)'}
    case 'kukla':return st.kkStage?'.kk-p':st.kkSel?'#kkGoStage':'.kk-opt';
    default:return null}}
  window.Yol={IDLE_MS,IDLE_MS_MINI,idleMs,suggest,next,NEXT,idleTarget,hash};
})();
