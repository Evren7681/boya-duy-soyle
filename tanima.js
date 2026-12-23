// tanima.js — Sprint 5: cihazda çizim tanıma (internete hiçbir şey gitmez). Saf modül, DOM yok.
// Yöntem: nokta bulutu eşleme ($P ailesi): çizgilerin sırası ve yönü önemsizdir; her çizim 32 noktaya örneklenir, boyut ve konum
// normalleştirilir, örnek şekillerle açgözlü bulut eşlemesi yapılır. Örnek şekiller koddaki basit geometriden üretilir (20 kelime, hepsi PICS'te).
// Çıktı: sıralı aday listesi {word, d, score}; score 0..1 (1 = çok benzer). Hiçbir zaman "yanlış" denmez: uygulama yalnız adayı nazikçe sorar.
(function(){
  const N=32;
  // ---- geometri yardımcıları: örnek şekiller 0..100 kutusunda çizgi listesi olarak ----
  const arc=(cx,cy,rx,ry,a0,a1,n=16)=>{const p=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;p.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)])}return p};
  const circ=(cx,cy,r,n=20)=>arc(cx,cy,r,r,0,Math.PI*2,n),ell=(cx,cy,rx,ry,n=20)=>arc(cx,cy,rx,ry,0,Math.PI*2,n);
  const poly=(...pts)=>pts;const close=p=>p.concat([p[0]]);
  const T={
    ball:[[...circ(50,50,40)]],
    sun:[circ(50,50,22),...Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return [[50+30*Math.cos(a),50+30*Math.sin(a)],[50+46*Math.cos(a),50+46*Math.sin(a)]]})],
    star:[close(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?18:46;return [50+r*Math.cos(a),52+r*Math.sin(a)]}))],
    heart:[[...arc(32,36,18,18,Math.PI,2*Math.PI,10),...arc(68,36,18,18,Math.PI,2*Math.PI,10),[86,40],[50,88],[14,40]]],
    house:[close(poly([20,50],[80,50],[80,92],[20,92])),poly([14,52],[50,14],[86,52])],
    tree:[close(poly([44,62],[56,62],[56,96],[44,96])),circ(50,36,30)],
    fish:[ell(42,50,32,20),close(poly([72,50],[94,32],[94,68]))],
    flower:[circ(50,40,9,12),...Array.from({length:5},(_,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;return circ(50+19*Math.cos(a),40+19*Math.sin(a),10,12)}),poly([50,58],[50,96])],
    moon:[[...arc(50,50,40,40,Math.PI*0.5,Math.PI*1.5,16),...arc(38,50,30,40,Math.PI*1.5,Math.PI*0.5,16)]],
    cloud:[close([...arc(30,58,16,16,Math.PI*0.5,Math.PI*1.5,8),...arc(50,42,22,22,Math.PI,2*Math.PI,10),...arc(72,56,16,16,Math.PI*1.5,Math.PI*2.5,8),[30,74]])],
    apple:[circ(50,58,34),poly([50,24],[54,8]),ell(64,14,9,5,10)],
    balloon:[ell(50,36,26,32),poly([50,68],[46,80],[54,88],[50,98])],
    rainbow:[arc(50,86,44,44,Math.PI,2*Math.PI,16),arc(50,86,32,32,Math.PI,2*Math.PI,14),arc(50,86,20,20,Math.PI,2*Math.PI,12)],
    car:[close(poly([8,62],[92,62],[92,40],[66,40],[56,24],[30,24],[22,40],[8,40])),circ(28,70,10,12),circ(72,70,10,12)],
    boat:[close(poly([10,64],[90,64],[76,86],[24,86])),poly([50,64],[50,10]),close(poly([52,14],[80,56],[52,56]))],
    rocket:[close(poly([38,78],[38,32],[50,8],[62,32],[62,78])),close(poly([38,60],[24,84],[38,78])),close(poly([62,60],[76,84],[62,78]))],
    cat:[circ(50,58,32),close(poly([24,40],[26,10],[44,28])),close(poly([76,40],[74,10],[56,28]))],
    rain:Array.from({length:6},(_,i)=>[[16+i*14,20+(i%2)*14],[10+i*14,50+(i%2)*14]]),
    umbrella:[[...arc(50,46,42,30,Math.PI,2*Math.PI,16),[92,46],[8,46]],poly([50,46],[50,86],[58,94],[66,86])],
    kite:[close(poly([50,6],[78,40],[50,74],[22,40])),poly([50,74],[44,84],[56,90],[46,98])]
  };
  // ---- $P ----
  function pts(strokes){const P=[];strokes.forEach((s,id)=>s.forEach(p=>P.push({x:+p[0],y:+p[1],id})));return P}
  function pathLen(P){let d=0;for(let i=1;i<P.length;i++)if(P[i].id===P[i-1].id)d+=Math.hypot(P[i].x-P[i-1].x,P[i].y-P[i-1].y);return d}
  function resample(P,n){const I=pathLen(P)/(n-1)||1;let D=0;const R=[P[0]];const Q=P.slice();
    for(let i=1;i<Q.length;i++){if(Q[i].id!==Q[i-1].id)continue;const d=Math.hypot(Q[i].x-Q[i-1].x,Q[i].y-Q[i-1].y);
      if(D+d>=I&&d>0){const t=(I-D)/d,q={x:Q[i-1].x+t*(Q[i].x-Q[i-1].x),y:Q[i-1].y+t*(Q[i].y-Q[i-1].y),id:Q[i].id};R.push(q);Q.splice(i,0,q);D=0}else D+=d}
    while(R.length<n)R.push(R[R.length-1]);return R.slice(0,n)}
  function norm(P){let x0=1/0,y0=1/0,x1=-1/0,y1=-1/0;for(const p of P){x0=Math.min(x0,p.x);y0=Math.min(y0,p.y);x1=Math.max(x1,p.x);y1=Math.max(y1,p.y)}
    const s=Math.max(x1-x0,y1-y0)||1;let cx=0,cy=0;const Q=P.map(p=>({x:(p.x-x0)/s,y:(p.y-y0)/s,id:p.id}));for(const p of Q){cx+=p.x;cy+=p.y}cx/=Q.length;cy/=Q.length;return Q.map(p=>({x:p.x-cx,y:p.y-cy,id:p.id}))}
  function cloudDist(A,B,start){const n=A.length,m=new Array(n).fill(false);let s=0,i=start;do{let mi=-1,md=1/0;for(let j=0;j<n;j++)if(!m[j]){const d=Math.hypot(A[i].x-B[j].x,A[i].y-B[j].y);if(d<md){md=d;mi=j}}
      m[mi]=true;const w=1-((i-start+n)%n)/n;s+=w*md;i=(i+1)%n}while(i!==start);return s}
  function match(A,B){const n=A.length,step=Math.floor(Math.pow(n,0.5));let best=1/0;for(let i=0;i<n;i+=step)best=Math.min(best,cloudDist(A,B,i),cloudDist(B,A,i));return best}
  const prep=strokes=>{const P=pts(strokes.filter(s=>s&&s.length>0));if(P.length<2)return null;return norm(resample(P,N))};
  const TPL=Object.entries(T).map(([word,s])=>({word,c:prep(s)}));
  // aday listesi; words verilirse yalnız o kelimeler arasında
  function recognize(strokes,o={}){const c=prep(strokes||[]);if(!c)return [];const L=TPL.filter(t=>!o.words||o.words.includes(t.word)).map(t=>({word:t.word,d:match(c,t.c)})).sort((a,b)=>a.d-b.d);
    return L.map(x=>({word:x.word,d:+x.d.toFixed(3),score:+Math.max(0,1-x.d/9).toFixed(3)}))}
  function best(strokes,o={}){const L=recognize(strokes,o);if(!L.length)return null;const b=L[0],g=L[1]?L[1].d-b.d:1;return Object.assign({},b,{gap:+g.toFixed(3),sure:b.score>=(o.min||0.55)&&g>=(o.gap||0.15)})}
  const W=Object.keys(T);
  window.Tanima={recognize,best,words:W,templates:T};
})();
