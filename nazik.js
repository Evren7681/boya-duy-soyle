// nazik.js: Oyun Adası'nda sıfır hayal kırıklığı (saf yardımcılar, DOM'a yalnızca verilen öğeler üzerinden dokunur)
// - hint: aynı soruda 2. yanlışta doğru seçenek yumuşakça parlar (+ Bobo kenardan gösterir)
// - cushion: art arda 2 görevde ipucu gerekirse bir sonraki görevde bir seçenek eksik gelir
// - isle: her 5 görevlik tur adaya kalıcı bir parça ekler; ilerleme asla geri gitmez
(function(){
  const HINT_AT=2;
  // soru başına yanlış sayacı: anahtar değişince sıfırlanır
  function tracker(){let k=null,n=0;return{
    miss(key){if(key!==k){k=key;n=0}n++;return n},
    count(key){return key===k?n:0},
    hinted(key){return key===k&&n>=HINT_AT},
    reset(){k=null;n=0}}}
  function glow(els,o={}){const L=[].concat(els||[]).filter(Boolean);
    L.forEach(el=>el.classList&&el.classList.add('gl-hint'));
    if(o.bobo&&L.length===1&&L[0].insertAdjacentHTML&&!L[0].querySelector('.gl-bobo'))
      L[0].insertAdjacentHTML('beforeend',`<span class="gl-bobo" aria-hidden="true"><span class="gl-bb">${o.bobo}</span><i>👉</i></span>`);
    return L.length}
  function unglow(root){if(!root||!root.querySelectorAll)return;root.querySelectorAll('.gl-hint').forEach(e=>e.classList.remove('gl-hint'));root.querySelectorAll('.gl-bobo').forEach(e=>e.remove())}
  // görünmez yastık
  function cushion(){return{h:0,on:false}}
  function settle(c,r){if(!c)return c;if(r.hinted)c.h++;else if(r.clean)c.h=0;c.on=c.h>=2;return c}
  const ease=(c,o,min=2)=>c&&c.on?Math.max(min,o-1):o;

  // ada parçaları: koordinatlar haritadaki Oyun Adası çiziminin (viewBox 0 18 180 112) içinde
  const ST='stroke="#1d2a6b" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  const PIECES=[
    {id:'shell',en:'A shell!',tr:'Deniz kabuğu',svg:`<path d="M40 100q6-12 12 0z" fill="#ffab91" ${ST}/><path d="M46 100v-8M43 99l-1-5M49 99l1-5" stroke="#1d2a6b" stroke-width="1.4"/>`},
    {id:'starfish',en:'A starfish!',tr:'Deniz yıldızı',svg:`<path d="M128 88l2.6 5.4 6 .6-4.4 4 1.2 6-5.4-3-5.4 3 1.2-6-4.4-4 6-.6z" fill="#ff7043" ${ST}/>`},
    {id:'boat',en:'A boat!',tr:'Tekne',svg:`<path d="M6 112h26l-5 7H11z" fill="#8d6e63" ${ST}/><path d="M19 111V93l11 15z" fill="#fff" ${ST}/>`},
    {id:'crab',en:'A crab!',tr:'Yengeç',svg:`<ellipse cx="84" cy="94" rx="7" ry="5" fill="#ef5350" ${ST}/><path d="M77 92l-4-4M91 92l4-4M79 98l-3 3M89 98l3 3" stroke="#1d2a6b" stroke-width="2"/><circle cx="82" cy="92" r="1.2" fill="#1d2a6b"/><circle cx="86" cy="92" r="1.2" fill="#1d2a6b"/>`},
    {id:'fish',en:'A fish!',tr:'Balık',svg:`<path d="M150 116q8-8 16 0-8 8-16 0zM150 116l-6-5v10z" fill="#ffca28" ${ST}/>`},
    {id:'bucket',en:'A bucket!',tr:'Kova',svg:`<path d="M110 84h12l-2 12h-8z" fill="#42a5f5" ${ST}/><path d="M110 84q6-8 12 0" fill="none" ${ST}/>`},
    {id:'seagull',en:'A seagull!',tr:'Martı',svg:`<path d="M48 38q6-6 10 0 4-6 10 0" fill="none" ${ST} stroke-width="3"/>`},
    {id:'turtle',en:'A turtle!',tr:'Kaplumbağa',svg:`<ellipse cx="70" cy="118" rx="9" ry="5" fill="#66bb6a" ${ST}/><circle cx="81" cy="117" r="3" fill="#a5d6a7" ${ST}/>`},
    {id:'flag',en:'A flag!',tr:'Bayrak',svg:`<path d="M58 84V64" ${ST} fill="none"/><path d="M58 64l12 4-12 5z" fill="#ec407a" ${ST}/>`},
    {id:'lighthouse',en:'A lighthouse!',tr:'Deniz feneri',svg:`<path d="M170 100l-3-26h8l-3 26z" fill="#fff" ${ST}/><path d="M168 82h6M167.5 90h7" stroke="#ef5350" stroke-width="3"/><path d="M168 74v-5h6v5" fill="#ffee58" ${ST}/>`}
  ];
  const pieceAt=n=>PIECES[(Math.max(1,n)-1)%PIECES.length];
  // n tamamlanmış tur → gösterilecek parçalar (en çok hepsi; sonrası adayı süslemeye devam eder ama tekrar çizilmez)
  function isleSvg(n,o={}){const k=Math.min(PIECES.length,Math.max(0,n|0));
    return PIECES.slice(0,k).map((p,i)=>`<g class="isle-pc${o.fresh&&i===k-1?' isle-new':''}" data-pc="${p.id}">${p.svg}</g>`).join('')}
  // tur sonu: yıldız adaya uçar, yeni parça belirir
  function isleShow(host,n,o={}){if(!host)return null;const p=pieceAt(n),full=n>PIECES.length;
    const el=document.createElement('div');el.className='isle-fx'+(o.reduced?' isle-calm':'');el.setAttribute('role','status');
    el.innerHTML=`<div class="isle-card"><svg viewBox="0 18 180 112" aria-hidden="true">${o.base||''}${isleSvg(n,{fresh:!full})}</svg><span class="isle-star" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="${o.star||'M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z'}"/></svg></span><b>${full?'Adan parlıyor!':p.tr+' geldi!'}</b><small>${full?'Oyun Adası tamamlandı':`Oyun Adası: ${Math.min(n,PIECES.length)} / ${PIECES.length}`}</small></div>`;
    host.appendChild(el);const ms=o.reduced?1100:2300;
    setTimeout(()=>{el.classList.add('out');setTimeout(()=>{el.remove();o.onEnd&&o.onEnd()},300)},ms);
    return {el,piece:full?null:p,ms}}

  window.Gentle={HINT_AT,tracker,glow,unglow,cushion,settle,ease,PIECES,pieceAt,isleSvg,isleShow};
})();
