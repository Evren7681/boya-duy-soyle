// İyilik Ağacım: her kazanım ayrı bir öğe olarak saklanır ve ağaçta kendi yerinde açılır.
// Türler: leaf (Ne yapardın? doğru seçim), fruit (evde iyilik), flower (değer masalı), bird (ekran dışı görev / Ev Avı).
// Saf modül: DOM'a dokunmaz; app.js ağacın gövdesini çizer, buradan öğe konumlarını ve rozet metnini alır.
(function(){
  const MAX=160,KINDS=['leaf','fruit','flower','bird'];
  const KTR={leaf:'yaprak',fruit:'meyve',flower:'çiçek',bird:'kuş'};
  const SRC={scen:'"Ne yapardın?" sorusundan',home:'evde yaptığın iyilikten',tale:'değer masalından',mission:'ekran dışı görevinden',calm:'Duygu köşesinde sakinleştiğin an'};
  const EMO={leaf:'🍃',fruit:'🍎',flower:'🌸',bird:'🐦'};
  const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
  const rnd=seed=>{let a=hash(seed);return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}};
  // eski toplam sayılardan (P.vl, P.vf) tek seferlik öğe listesi: kimsenin ağacı küçülmez
  function migrate(P){if(Array.isArray(P.vt))return P.vt;const out=[];
    Object.keys(P.vl||{}).forEach(k=>{const v=k.replace(/_\d+$/,'');out.push({k:'leaf',v,src:'scen',d:''})});
    Object.entries(P.vf||{}).forEach(([v,n])=>{for(let i=0;i<n;i++)out.push({k:'fruit',v,src:'home',d:''})});
    P.vt=out.slice(-MAX);P.vtSeen=P.vt.length;return P.vt}
  function add(P,it){migrate(P);const o={k:KINDS.includes(it.k)?it.k:'leaf',v:it.v||'',src:it.src||'scen',d:it.d||''};if(it.t)o.t=String(it.t).slice(0,60);
    P.vt.push(o);if(P.vt.length>MAX){const cut=P.vt.length-MAX;P.vt.splice(0,cut);P.vtSeen=Math.max(0,(P.vtSeen||0)-cut)}return P.vt.length-1}
  const count=(L,k)=>L.filter(x=>x.k===k).length;
  // ağacın büyüklüğü: eski çizimle aynı formül (yaprak + 2 × diğerleri)
  function geo(L){const st=count(L,'leaf')+(L.length-count(L,'leaf'))*2,g=Math.min(1,.55+st*.03),th0=90*g,cy=282-th0-48-20*g;return {st,g,cy,leaves:count(L,'leaf'),fruits:L.length-count(L,'leaf')}}
  // her öğenin yeri: sırasına bağlı tohumla sabit; ağaç büyüdükçe birlikte açılır
  const PERCH=[[150,-1.02],[86,-.62],[214,-.6],[120,-.95],[184,-.92],[150,-.2]];
  function place(L){const G=geo(L),out=[];let nb=0;
    L.forEach((it,i)=>{const r=rnd('vt'+i+it.k),a=r()*Math.PI*2;let x,y;
      if(it.k==='bird'){const p=PERCH[nb++%PERCH.length],j=Math.floor((nb-1)/PERCH.length);x=150+(p[0]-150)*G.g+j*14;y=G.cy+p[1]*66*G.g-6}
      else if(it.k==='flower'){const d=.78+r()*.16;x=150+Math.cos(a)*d*100*G.g;y=G.cy+Math.sin(a)*d*62*G.g}
      else if(it.k==='fruit'){const d=Math.sqrt(r())*.8;x=150+Math.cos(a)*d*92*G.g;y=G.cy+12*G.g+Math.abs(Math.sin(a))*d*46*G.g}
      else{const d=Math.sqrt(r())*.9;x=150+Math.cos(a)*d*100*G.g;y=G.cy+Math.sin(a)*d*66*G.g}
      out.push([+x.toFixed(1),+y.toFixed(1)])});return out}
  function shape(k,col){col=col||'#ec407a';
    if(k==='fruit')return `<circle r="8.5" fill="#e53935" stroke="#8e0000" stroke-width="1.6"/><circle cx="-3" cy="-3" r="2.4" fill="#fff" opacity=".6"/><path d="M0-8q2-5 6-6" fill="none" stroke="#33691e" stroke-width="2" stroke-linecap="round"/>`;
    if(k==='flower')return [0,72,144,216,288].map(d=>`<ellipse rx="4.6" ry="7.4" cy="-6.6" transform="rotate(${d})" fill="${col}" stroke="#1d2a6b" stroke-width="1.1"/>`).join('')+'<circle r="3.6" fill="#ffd54f" stroke="#1d2a6b" stroke-width="1.1"/>';
    if(k==='bird')return `<ellipse rx="10" ry="8" fill="#4fc3f7" stroke="#1d2a6b" stroke-width="1.6"/><circle cx="6" cy="-6" r="5.6" fill="#4fc3f7" stroke="#1d2a6b" stroke-width="1.6"/><circle cx="7.6" cy="-7" r="1.3" fill="#1d2a6b"/><path d="M11.4-5.6l5 1.4-5 1.6z" fill="#ffb300" stroke="#1d2a6b" stroke-width="1"/><path d="M-4-1q-3 6 4 6" fill="none" stroke="#1d2a6b" stroke-width="1.4" stroke-linecap="round"/>`;
    const lc=['#c5e1a5','#8bc34a','#aed581','#dcedc8'][hash(col)%4];
    return `<path d="M-8 2c5-7 13-7 16-5-3 7-11 9-16 5z" fill="${lc}" stroke="#33691e" stroke-width="1.2"/>`}
  // öğe katmanı: from'dan sonrakiler "yeni" (yumuşak açılma, sırayla)
  function layer(L,o={}){const pos=place(L),from=o.from==null?L.length:o.from,col=o.color||(()=>null);let n=0;
    return L.map((it,i)=>{const nw=i>=from,[x,y]=pos[i];return `<g class="vt-it vt-${it.k}${nw?' vt-new':''}" data-i="${i}" transform="translate(${x} ${y})"${nw?` style="--d:${(n++)*.45}s"`:''}><g class="vt-in">${shape(it.k,col(it.v))}</g></g>`}).join('')}
  // dokunma: küçük öğelere tam basmak gerekmez, en yakın öğe (öncelik çiçek/meyve/kuş)
  function nearest(L,x,y,max=30){const pos=place(L);let best=-1,bd=max*max;
    pos.forEach(([px,py],i)=>{const w=L[i].k==='leaf'?1.25:1,d=((px-x)**2+(py-y)**2)*w;if(d<bd){bd=d;best=i}});return best}
  function badge(it,V,fmt){const v=V&&V[it.v];const day=it.d&&fmt?fmt(it.d):'';
    if(it.src==='calm')return {emo:'🫧',kind:KTR[it.k],name:'🫧 Sakinleşme',color:'#80deea',icon:'',text:`${SRC.calm} açan ${KTR[it.k]}`,day,t:it.t||'',calm:1};
    return {emo:EMO[it.k],kind:KTR[it.k],name:v?v.tr:(it.k==='bird'?'Görev kuşu':'İyilik'),color:v&&v.color||(it.k==='bird'?'#4fc3f7':'#66bb6a'),icon:v&&v.icon||'',
      text:`${v?v.tr+' · ':''}${SRC[it.src]||''} büyüyen ${KTR[it.k]}`.trim(),day,t:it.t||''}}
  // dünden kalan görev kuşu: ertesi gün Bobo hatırlatır
  function lastBird(L,day){for(let i=L.length-1;i>=0;i--){const x=L[i];if(x.k==='bird'&&x.d===day)return {i,it:x}}return null}
  window.Agac={MAX,KINDS,KTR,SRC,EMO,migrate,add,geo,place,layer,nearest,badge,lastBird,shape,count,hash};
})();
