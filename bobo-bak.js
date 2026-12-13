// "Bobo Baksın!" çizim yorumlama hizmeti.
// Tek giriş noktası: BoboBak.analyzeDrawing(canvasDataUrl) → Promise<{empty, colors, density, coverage, shape, lines:{en,tr}}>
// Bugün yalnızca çevrimdışı sağlayıcı var: resim cihazdan çıkmaz. İleride bir görüntü modeli (ör. Gemini Vision)
// BoboBak.use({name, analyze:async (dataUrl, local)=>({lines:{en,tr}})}) ile eklenebilir; uygulamanın geri kalanı değişmez.
// Kural: Bobo hiçbir zaman not vermez, "yanlış" demez; yalnızca gördüğünü ve emeği över.
(function(){
  'use strict';
  const COLS=[['red','kırmızı',[229,57,53]],['orange','turuncu',[251,140,0]],['yellow','sarı',[253,216,53]],['green','yeşil',[67,160,71]],['blue','mavi',[30,136,229]],['purple','mor',[142,36,170]],['pink','pembe',[244,143,177]],['brown','kahverengi',[141,110,99]],['black','siyah',[40,40,60]]];
  const N=64;
  const cap=s=>s[0].toLocaleUpperCase('tr')+s.slice(1);
  const nameOf=id=>COLS.find(c=>c[0]===id);

  // Ölçüm: N×N piksel dizisinden (RGBA) renkler, kaplanan alan, çizgi yoğunluğu ve biçim
  function measure(d){
    const ink=new Uint8Array(N*N),cnt={};let inkN=0;
    for(let i=0,p=0;p<N*N;i+=4,p++){
      if(d[i+3]<40)continue;const r=d[i],g=d[i+1],b=d[i+2];if(r>235&&g>235&&b>235)continue;
      ink[p]=1;inkN++;let best=null,bd=1e9;
      for(const C of COLS){const q=C[2],dd=(q[0]-r)**2+(q[1]-g)**2+(q[2]-b)**2;if(dd<bd){bd=dd;best=C[0]}}
      cnt[best]=(cnt[best]||0)+1}
    const coverage=inkN/(N*N);
    if(inkN<N*N*.004)return {empty:true,colors:[],coverage,density:'none',shape:'none'};
    const colors=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).filter(([,v])=>v>=inkN*.12).map(([k])=>k).slice(0,3);
    // yoğunluk: satır ve sütun boyunca mürekkep/boşluk geçişleri (çok çizgi = çok geçiş)
    let tr=0;for(let y=0;y<N;y++)for(let x=1;x<N;x++){if(ink[y*N+x]!==ink[y*N+x-1])tr++;if(ink[x*N+y]!==ink[(x-1)*N+y])tr++}
    const t=tr/(2*N*N);const density=t>.16?'many':t<.035?'few':'some';
    // biçim: kenar yönlerinin dağılımı; her yöne yayılmışsa yuvarlak, birkaç yönde toplanmışsa düz
    const h=new Array(8).fill(0);let e=0;
    for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const g=(i,j)=>ink[(y+j)*N+x+i];
      const gx=g(1,-1)+2*g(1,0)+g(1,1)-g(-1,-1)-2*g(-1,0)-g(-1,1),gy=g(-1,1)+2*g(0,1)+g(1,1)-g(-1,-1)-2*g(0,-1)-g(1,-1);
      if(!gx&&!gy)continue;let a=Math.atan2(gy,gx);if(a<0)a+=Math.PI;h[Math.min(7,Math.floor(a/Math.PI*8))]++;e++}
    let H=0;for(const v of h)if(v){const q=v/e;H-=q*Math.log(q)}H/=Math.log(8);
    const shape=e<20?'none':H>.93?'round':H<.8?'straight':'mixed';
    return {empty:false,colors,coverage,density,shape}}

  // Sıcak, kısa cümleler. Her zaman önce renk, sonra (her bakışta sırayla) başka bir gözlem.
  function colorLine(cs){
    if(cs.length>=3)return {en:'So many colours! A rainbow picture!',tr:'Ne çok renk! Gökkuşağı gibi!'};
    const a=nameOf(cs[0]),b=cs[1]&&nameOf(cs[1]);
    if(b)return {en:`${cap(a[0])} and ${b[0]}! So bright!`,tr:`${cap(a[1])} ve ${b[1]}! Çok canlı!`};
    return {en:`${cap(a[0])}! I love ${a[0]}!`,tr:`${cap(a[1])}! Bu rengi çok sevdim!`}}
  const OTHER={
    many:{en:'So many lines! You worked hard!',tr:'Ne çok çizgi! Çok emek vermişsin!'},
    few:{en:'Simple and lovely!',tr:'Sade ve çok güzel!'},
    some:{en:'What nice lines!',tr:'Ne güzel çizgiler!'},
    big:{en:'You filled the whole page!',tr:'Bütün sayfayı doldurmuşsun!'},
    small:{en:'A tiny little picture! So cute!',tr:'Minicik bir resim! Çok tatlı!'},
    round:{en:'Big round shapes!',tr:'Kocaman yuvarlaklar!'},
    straight:{en:'Nice straight lines!',tr:'Dümdüz çizgiler, harika!'},
    story:{en:'Tell me about your picture!',tr:'Bana resmini anlatır mısın?'}};
  function phrase(m,seed=0){
    if(m.empty)return {en:"Let's draw something first!",tr:'Önce bir şey çizelim!'};
    const opts=[m.density];
    if(m.coverage>.33)opts.push('big');else if(m.coverage<.05)opts.push('small');
    if(m.shape==='round'||m.shape==='straight')opts.push(m.shape);
    opts.push('story');
    const c=colorLine(m.colors),o=OTHER[opts[seed%opts.length]];
    return {en:c.en+' '+o.en,tr:c.tr+' '+o.tr}}

  // ses listesi için: Bobo'nun söyleyebileceği bütün cümleler
  function allLines(){const out=[{en:"Let's draw something first!",tr:'Önce bir şey çizelim!'},{en:'So many colours! A rainbow picture!',tr:'Ne çok renk! Gökkuşağı gibi!'},...Object.values(OTHER)];
    for(const a of COLS){out.push(colorLine([a[0]]));for(const b of COLS)if(b!==a)out.push(colorLine([a[0],b[0]]))}return out}

  const pixels=src=>new Promise((res,rej)=>{
    const done=img=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.drawImage(img,0,0,N,N);res(x.getImageData(0,0,N,N).data)};
    if(typeof src!=='string')return done(src);const img=new Image();img.onload=()=>done(img);img.onerror=()=>rej(new Error('resim okunamadı'));img.src=src});

  const offline={name:'offline',analyze:async(src,local)=>local};
  let provider=offline,seeds={};
  async function analyzeDrawing(canvasDataUrl,o={}){
    const m=measure(await pixels(canvasDataUrl));
    const key=o.key||String(canvasDataUrl).length+':'+m.coverage.toFixed(4);const seed=seeds[key]=(seeds[key]??-1)+1;
    const local={...m,lines:phrase(m,seed),provider:'offline'};
    if(provider===offline||m.empty)return local;
    try{const r=await provider.analyze(canvasDataUrl,local);return r&&r.lines?{...local,...r,provider:provider.name}:local}catch(e){return local}}

  window.BoboBak={analyzeDrawing,measure,phrase,allLines,COLS,use:p=>{provider=p&&p.analyze?p:offline},get provider(){return provider.name}};
})();
