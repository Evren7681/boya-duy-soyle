// damga.js: Sihirli Damgalar (boyama ve serbest çizim ortak). Saf SVG üretimi; DOM'a dokunmaz.
// Damga seçili renkle boyanır (gökkuşağı kendi renklerini korur). Koordinatlar 40×40 kutuda.
(function(){
  const L='stroke="#1d2a6b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  const STAMPS=[
    {k:'star',en:'star',tr:'yıldız',d:c=>`<path d="M20 3l4.9 10.2 11.1 1.4-8.2 7.7 2.1 11-9.9-5.4-9.9 5.4 2.1-11-8.2-7.7 11.1-1.4z" fill="${c}" ${L}/>`},
    {k:'heart',en:'heart',tr:'kalp',d:c=>`<path d="M20 35S4 25.5 4 14.5A8.5 8.5 0 0 1 20 10a8.5 8.5 0 0 1 16 4.5C36 25.5 20 35 20 35z" fill="${c}" ${L}/>`},
    {k:'flower',en:'flower',tr:'çiçek',d:c=>`${[0,72,144,216,288].map(a=>`<circle cx="${(20+9*Math.sin(a*Math.PI/180)).toFixed(1)}" cy="${(20-9*Math.cos(a*Math.PI/180)).toFixed(1)}" r="7.5" fill="${c}" ${L}/>`).join('')}<circle cx="20" cy="20" r="5.5" fill="#ffd54f" ${L}/>`},
    {k:'cloud',en:'cloud',tr:'bulut',d:c=>`<path d="M10 30a6.5 6.5 0 0 1-1-12.9A9 9 0 0 1 26 13a7.5 7.5 0 0 1 5.5 17z" fill="${c}" ${L}/>`},
    {k:'sun',en:'sun',tr:'güneş',d:c=>`${[0,45,90,135,180,225,270,315].map(a=>{const r=Math.PI*a/180;return `<path d="M${(20+12*Math.cos(r)).toFixed(1)} ${(20+12*Math.sin(r)).toFixed(1)}L${(20+17*Math.cos(r)).toFixed(1)} ${(20+17*Math.sin(r)).toFixed(1)}" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`}).join('')}<circle cx="20" cy="20" r="9" fill="${c}" ${L}/>`},
    {k:'butterfly',en:'butterfly',tr:'kelebek',d:c=>`<path d="M19 19C13 6 3 8 5 17c1 5 7 6 14 3zM21 19c6-13 16-11 14-2-1 5-7 6-14 3zM19 21c-7 2-12 8-8 12 3 3 7-3 8-10zM21 21c7 2 12 8 8 12-3 3-7-3-8-10z" fill="${c}" ${L}/><path d="M20 12v20M20 12l-3-5M20 12l3-5" fill="none" ${L}/>`},
    {k:'paw',en:'paw',tr:'pati',d:c=>`<path d="M20 20c-6 0-11 6-11 10 0 3 3 4 6 3 2-.6 3-1 5-1s3 .4 5 1c3 1 6 0 6-3 0-4-5-10-11-10z" fill="${c}" ${L}/><ellipse cx="9" cy="16" rx="3.3" ry="4.3" fill="${c}" ${L}/><ellipse cx="15.5" cy="9.5" rx="3.3" ry="4.5" fill="${c}" ${L}/><ellipse cx="24.5" cy="9.5" rx="3.3" ry="4.5" fill="${c}" ${L}/><ellipse cx="31" cy="16" rx="3.3" ry="4.3" fill="${c}" ${L}/>`},
    {k:'rainbow',en:'rainbow',tr:'gökkuşağı',fixed:true,d:()=>`${[['#e53935',15],['#fb8c00',12],['#fdd835',9],['#43a047',6]].map(([c,r])=>`<path d="M${20-r} 30a${r} ${r} 0 0 1 ${2*r} 0" fill="none" stroke="${c}" stroke-width="3.2"/>`).join('')}<path d="M3 30h8M29 30h8" stroke="#1d2a6b" stroke-width="2" stroke-linecap="round"/>`}
  ];
  const MAX=30;
  const byK=k=>STAMPS.find(s=>s.k===k)||null;
  // tek damganın iç çizimi (x,y merkez; s kenar uzunluğu; kendi koordinat sisteminde)
  function inner(k,c){const s=byK(k);return s?s.d(c||'#ffca28'):''}
  function svg(k,c){return `<svg viewBox="0 0 40 40" aria-hidden="true">${inner(k,c)}</svg>`}
  function g(st,cls){const s=byK(st.k);if(!s)return '';const z=st.s||48;return `<g class="stp${cls?' '+cls:''}" transform="translate(${(st.x-z/2).toFixed(1)} ${(st.y-z/2).toFixed(1)}) scale(${(z/40).toFixed(3)})">${s.d(st.c)}</g>`}
  function layer(list,freshIdx){return (list||[]).map((st,i)=>g(st,i===freshIdx?'stp-new':'')).join('')}
  // tuval için: tek başına SVG belgesi (Image kaynağı)
  function doc(k,c,px=200){return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 40 40">${inner(k,c)}</svg>`}
  const sizeFor=age=>age<=4?66:age<=5?54:46;
  function add(list,st){const L=(list||[]).slice();if(L.length>=MAX)return {list:L,full:true};L.push(st);return {list:L,full:false}}
  // ---- taşınabilir damgalar: her dokunuş tek damga ekler, sonra parmakla istenen yere kaydırılır ----
  // hit: (x,y) noktasındaki en üstteki damga (son eklenen üstte); yoksa -1. Pay: kenarın %60'ı (küçük parmaklar için cömert).
  function hit(list,x,y){const L=list||[];for(let i=L.length-1;i>=0;i--){const st=L[i],r=(st.s||48)*.6;if(Math.abs(st.x-x)<=r&&Math.abs(st.y-y)<=r)return i}return -1}
  // move: damgayı kopya listede yeni yere taşır; merkez resim kutusunun (0..W) içinde kalır
  function move(list,i,x,y,W=300){const L=(list||[]).slice();if(!L[i])return L;const h=(L[i].s||48)/2;L[i]=Object.assign({},L[i],{x:Math.round(Math.max(h*.4,Math.min(W-h*.4,x))),y:Math.round(Math.max(h*.4,Math.min(W-h*.4,y)))});return L}
  function remove(list,i){const L=(list||[]).slice();if(i>=0&&i<L.length)L.splice(i,1);return L}
  // spot: yeni damga için ortaya yakın, başka damgayla çakışmayan yer (sarmal arama)
  function spot(list,s,W=300){const L=list||[],c=W/2;for(let r=0;r<W/2;r+=s*.55)for(let a=0;a<360;a+=r?40:360){const x=c+r*Math.cos(a*Math.PI/180),y=c+r*Math.sin(a*Math.PI/180);
      if(x<s/2||y<s/2||x>W-s/2||y>W-s/2)continue;if(!L.some(st=>Math.hypot(st.x-x,st.y-y)<(st.s||48)*.7))return [Math.round(x),Math.round(y)]}return [c,c]}
  window.Damga={STAMPS,MAX,byK,svg,g,layer,doc,sizeFor,add,hit,move,remove,spot,word:k=>(byK(k)||{}).en||''};
})();
