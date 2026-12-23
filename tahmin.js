// Umi'nin canlı tahmini: çocuk çizdikçe (süre baskısı yok) çizgilerin sayısı ve temel şekil oranlarına bakıp
// aşamalı, sevecen bir tahmin üretir. Saf modül: DOM'a dokunmaz; app.js çizgi noktalarını verir, metni Umi'nin balonunda gösterir.
// Çizgi = [[x,y],...] (herhangi bir ölçekte). Tahmin hiçbir zaman "yanlış" denmez: "Hmm…" → "Yoksa bu bir … mi?"
(function(){
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const len=s=>{let L=0;for(let i=1;i<s.length;i++)L+=dist(s[i-1],s[i]);return L};
  const box=pts=>{let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;for(const [x,y] of pts){if(x<x0)x0=x;if(y<y0)y0=y;if(x>x1)x1=x;if(y>y1)y1=y}
    return {x0,y0,x1,y1,w:Math.max(1,x1-x0),h:Math.max(1,y1-y0),cx:(x0+x1)/2,cy:(y0+y1)/2}};
  const area=s=>{let A=0;for(let i=0;i<s.length;i++){const a=s[i],b=s[(i+1)%s.length];A+=a[0]*b[1]-b[0]*a[1]}return Math.abs(A)/2};
  // Ramer–Douglas–Peucker: köşe saymak için çizgiyi sadeleştirir
  function rdp(s,eps){if(s.length<3)return s.slice();const a=s[0],b=s[s.length-1];let di=0,ix=0;
    for(let i=1;i<s.length-1;i++){const p=s[i],d=Math.abs((b[1]-a[1])*p[0]-(b[0]-a[0])*p[1]+b[0]*a[1]-b[1]*a[0])/(dist(a,b)||1);if(d>di){di=d;ix=i}}
    if(di>eps){const l=rdp(s.slice(0,ix+1),eps),r=rdp(s.slice(ix),eps);return l.slice(0,-1).concat(r)}return [a,b]}
  // tek bir çizginin şekli: round | tri | box | line | squiggle (+ kapalı mı, köşe sayısı)
  function shape(s){const B=box(s),diag=Math.hypot(B.w,B.h),L=len(s);
    if(s.length<2||diag<4)return {kind:'dot',B,closed:false,corners:0,diag};
    const closed=dist(s[0],s[s.length-1])<Math.max(12,diag*.28);
    const straight=dist(s[0],s[s.length-1])/(L||1);
    if(!closed&&straight>.85)return {kind:'line',B,closed,corners:0,diag,vertical:B.h>B.w*1.8};
    // kapalı şekil: en uzak noktadan ikiye bölüp sadeleştir (başlangıç = bitiş olunca RDP çöker); köşe açısı > 60° sayılır
    let simp;if(closed){let far=0,fd=0;s.forEach((p,i)=>{const d=dist(p,s[0]);if(d>fd){fd=d;far=i}});
      simp=rdp(s.slice(0,far+1),diag*.08).slice(0,-1).concat(rdp(s.slice(far).concat([s[0]]),diag*.08).slice(0,-1))}
    else simp=rdp(s,diag*.08);
    const turn=(a,b,c)=>{const v1=[b[0]-a[0],b[1]-a[1]],v2=[c[0]-b[0],c[1]-b[1]];return (v1[0]*v2[0]+v1[1]*v2[1])/((Math.hypot(...v1)*Math.hypot(...v2))||1)<.5};
    let corners=0;const n=simp.length;
    if(closed){for(let i=0;i<n;i++)if(turn(simp[(i-1+n)%n],simp[i],simp[(i+1)%n]))corners++}
    else for(let i=1;i<n-1;i++)if(turn(simp[i-1],simp[i],simp[i+1]))corners++;
    if(closed){const circ=4*Math.PI*area(s)/((L*L)||1);
      if(corners>=7)return {kind:'star',B,closed,corners,diag,circ};
      if(corners===3)return {kind:'tri',B,closed,corners,diag,circ};
      if(corners>=4&&corners<=6&&circ<.82)return {kind:'box',B,closed,corners,diag,circ};
      if(circ>.6&&corners<=2)return {kind:'round',B,closed,corners,diag,circ};
      if(corners===3||(corners===2&&circ<.6))return {kind:'tri',B,closed,corners,diag,circ};
      if(corners>=4&&corners<=6)return {kind:'box',B,closed,corners,diag,circ};
      return {kind:circ>.55?'round':'squiggle',B,closed,corners,diag,circ}}
    if(corners===2&&simp.length<=4)return {kind:'tri',B,closed,corners,diag};
    return {kind:corners>=4?'zigzag':'squiggle',B,closed,corners,diag}}
  const DESC={round:['Hmm, yuvarlak bir şey…','Hmm, something round…'],tri:['Hmm, üç köşeli bir şey…','Hmm, something pointy…'],
    box:['Hmm, köşeli bir şey…','Hmm, something square…'],line:['Bir çizgi… uzun bir şey mi?','A line… something long?'],
    star:['Vay, sivri sivri uçlar!','Wow, lots of points!'],zigzag:['Zikzak! Ne olacak acaba?','Zigzag! What will it be?'],
    squiggle:['Hmm, ne çiziyorsun acaba?','Hmm, what are you drawing?'],dot:['Bir nokta! Devam et…','A dot! Keep going…']};
  const COL={sun:'yellow',apple:'red',ball:'blue',moon:'yellow',house:'red',tree:'green',star:'yellow',heart:'red',fish:'orange',flower:'pink',boat:'blue',car:'red',cake:'pink',banana:'yellow'};
  // birden çok çizgiden kelime adayı (kurallar sırayla; ilk uyan kazanır)
  function word(S){const big=S.slice().sort((a,b)=>b.diag-a.diag),m=big[0],rest=big.slice(1);if(!m)return null;
    const all=box([].concat(...S.map(s=>[[s.B.x0,s.B.y0],[s.B.x1,s.B.y1]]))),asp=m.B.w/m.B.h;
    const outside=r=>r.B.cx<m.B.x0||r.B.cx>m.B.x1||r.B.cy<m.B.y0||r.B.cy>m.B.y1;
    const above=(a,b)=>a.B.cy<b.B.y0+b.B.h*.25,below=(a,b)=>a.B.cy>b.B.y1-b.B.h*.25;
    const shortOut=rest.filter(r=>r.diag<m.diag*.6&&outside(r));
    if(m.kind==='star')return 'star';
    if(m.kind==='round'&&shortOut.length>=3)return 'sun';
    if(m.kind==='round'&&rest.some(r=>r.diag<m.diag*.5&&above(r,m)&&outside(r)))return 'apple';
    if(m.kind==='line'&&m.vertical){const r=rest.find(r=>r.kind==='round'&&r.B.cy<m.B.y0+m.B.h*.3);if(r)return r.diag<m.diag*.55?'flower':'tree'}
    if((m.kind==='box'||m.kind==='squiggle')&&asp>=1.6&&rest.some(r=>r.kind==='tri'&&above(r,m)))return 'boat';
    if(m.kind==='box'&&rest.some(r=>r.kind==='tri'&&above(r,m)))return 'house';
    if(m.kind==='tri'&&rest.some(r=>r.kind==='box'&&below(r,m)))return 'house';
    if(m.kind==='round'&&rest.some(r=>(r.kind==='line'&&r.vertical||r.kind==='box')&&below(r,m)))return m.diag>all.h*.5?'tree':'flower';
    if(rest.some(r=>r.kind==='round'&&r.diag>m.diag*.7)&&S.length>=2&&m.kind!=='round')return 'tree';
    if(m.kind==='round'&&asp>1.4&&rest.some(r=>r.kind==='tri'))return 'fish';
    if(m.kind==='round'&&rest.filter(r=>r.kind==='round'&&r.diag<m.diag*.6&&!outside(r)).length>=2)return 'ball';
    if(m.kind==='box'&&asp>1.4&&rest.filter(r=>r.kind==='round'&&below(r,m)).length>=1)return 'car';
    if(m.kind==='squiggle'&&m.corners<=2&&asp<1.4&&S.length<=2)return 'heart';
    return {round:'ball',tri:'boat',box:'house',line:'tree',squiggle:null,zigzag:null,dot:null}[m.kind]||null}
  // aşamalı tahmin: 1 çizgi → şekil tarifi, 2 çizgi → "olabilir mi?", 3+ çizgi → "Yoksa bu bir … mi? A yellow …!"
  function guess(strokes,o={}){const S=(strokes||[]).filter(s=>s&&s.length>1).map(shape);if(!S.length)return null;
    const name=o.name||(w=>w);const allow=o.words?new Set(o.words):null;
    let w=null;
    // Sprint 5: cihazda tanıyıcı (tanima.js) varsa (2. çizgiden itibaren; 1. çizgi yalnız şekil tarifi) önce o; emin değilse eski şekil kuralları
    try{const R=window.Tanima;if(R&&S.length>=2){const ws=R.words.filter(x=>!allow||allow.has(x)),b=ws.length?R.best(strokes,{words:ws}):null;if(b&&b.sure)w=b.word}}catch(e){}
    if(!w)w=S.length>=2?word(S):S[0].kind==='star'?'star':null;if(w&&allow&&!allow.has(w))w=null;
    const m=S.slice().sort((a,b)=>b.diag-a.diag)[0],d=DESC[m.kind]||DESC.squiggle;
    if(!w)return {stage:1,shape:m.kind,word:null,tr:d[0],en:d[1]};
    const col=COL[w]?COL[w]+' ':'',nm=name(w),mi=/[aıou][^aeıioöuü]*$/i.test(nm)?'mı':'mi',art=/^[aeiou]/.test(col||w)?'an':'a';
    if(S.length<=2)return {stage:2,shape:m.kind,word:w,tr:`Hmm… ${nm} olabilir mi?`,en:`Maybe ${/^[aeiou]/.test(w)?'an':'a'} ${w}?`};
    return {stage:3,shape:m.kind,word:w,tr:`Yoksa bu bir ${nm} ${mi}?`,en:`Is it ${/^[aeiou]/.test(w)?'an':'a'} ${w}? ${art==='an'?'An':'A'} ${col}${w}!`}}
  window.Tahmin={shape,guess,word,rdp,DESC,COL};
})();
