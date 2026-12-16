// Masal Terzisi & Kuaför: saf modül (DOM'a dokunmaz). Karakter görünümü (saç + kostüm) → SVG; seçimlerin İngilizce kalıpları.
// Herkes için tek atölye: "kız/erkek" ayrımı yok; kostümler masal kahramanı kostümleri olarak sunulur.
// Dokular paket.js BDS_BRUSH_TEXTURES (sim / puantiye / gökkuşağı) ile çizilir.
(function(){
  'use strict';
  const INK='#1d2a6b';
  // stüdyo aksesuar görselleri (drop: tailor.accessories_2x2 hücreleri); yoksa kodla çizim
  const STUDIO_HAT={beret:'artist_beret',wreath:'flower_crown',helmet:'space_helmet',sleepcap:'sleep_cap'};const VK=()=>(typeof window!=='undefined'&&window.Varlik)||null;
  const HEADS=[
    {id:'bobo',tr:'Bobo',en:'Bobo',fur:'#b9783f',light:'#e8c39a'},
    {id:'hero',tr:'Masal kahramanı',en:'story hero',fur:'#f3c6a2',light:'#f8dcc4'},
    {id:'bunny',tr:'Tavşan Pıtı',en:'bunny',fur:'#f4f1ec',light:'#ffd6e0'},
    {id:'kitty',tr:'Kedi Pati',en:'kitty',fur:'#f2a65a',light:'#ffe0b8'}];
  // kostüm kataloğu; y: 3–4 yaşta da görünür
  const PARTS={
    dress:{tr:'Kıyafet',en:'outfit',ic:'👗',items:[
      {id:'gown',tr:'balo elbisesi',en:'gown',y:1},{id:'dress',tr:'elbise',en:'dress',y:1},{id:'tunic',tr:'şövalye tuniği',en:'tunic',y:1},{id:'suit',tr:'kaşif takımı',en:'explorer suit'}]},
    cape:{tr:'Pelerin',en:'cape',ic:'🦸',items:[{id:'none',tr:'yok',en:'no cape',y:1},{id:'cape',tr:'pelerin',en:'cape',y:1},{id:'long',tr:'uzun pelerin',en:'long cape'}]},
    shoes:{tr:'Ayakkabı',en:'shoes',ic:'👟',items:[{id:'shoe',tr:'ayakkabı',en:'shoes',pl:1,y:1},{id:'boot',tr:'çizme',en:'boots',pl:1,y:1},{id:'slipper',tr:'cam pabuç',en:'glass slippers',pl:1}]},
    crown:{tr:'Başlık',en:'crown',ic:'👑',items:[{id:'none',tr:'yok',en:'no crown',y:1},{id:'crown',tr:'taç',en:'crown',y:1},{id:'tiara',tr:'tiara',en:'tiara'},{id:'wreath',tr:'çiçekli taç',en:'flower crown',y:1},{id:'beret',tr:'ressam beresi',en:'artist beret',y:1},{id:'helmet',tr:'astronot kaskı',en:'space helmet'},{id:'sleepcap',tr:'uyku başlığı',en:'sleep cap'}]},
    flower:{tr:'Çiçek',en:'flower',ic:'🌸',items:[{id:'none',tr:'yok',en:'no flower',y:1},{id:'rose',tr:'gül',en:'rose',y:1},{id:'bouquet',tr:'buket',en:'bouquet'}]}};
  const ORDER=['dress','cape','shoes','crown','flower'];
  const TEX=[{id:'flat',tr:'Düz',en:'plain',ic:'⬤'},{id:'sparkle',tr:'Sim',en:'sparkly',ic:'✨'},{id:'polka',tr:'Puantiye',en:'polka-dot',ic:'🔴'},{id:'rainbow',tr:'Gökkuşağı',en:'rainbow',ic:'🌈'}];
  const TEX_TR={sparkle:'Simli',polka:'Puantiyeli',rainbow:'Gökkuşağı desenli'};
  // kuaför adımları: sırayla açılır
  const HAIR_STEPS=[
    {id:'shampoo',ic:'🧴',tr:'Şampuan',en:'Shampoo',say:['Bubbles, bubbles!','Köpük köpük!']},
    {id:'rinse',ic:'🚿',tr:'Durula',en:'Rinse',say:['Splash! Rinse the bubbles!','Şıpır şıpır, köpükler gitti!']},
    {id:'dry',ic:'💨',tr:'Kurut',en:'Dry',say:['Whoosh! Dry and fluffy!','Vuuu! Kupkuru ve kabarık!']},
    {id:'comb',ic:'🪮',tr:'Tara',en:'Comb',say:['Comb, comb! So neat!','Tara tara, ne düzgün oldu!']}];
  const LEN=[{en:'Short hair!',tr:'Kısa saç!'},{en:'Medium hair!',tr:'Orta boy saç!'},{en:'Long hair!',tr:'Uzun saç!'},{en:'Very long hair!',tr:'Upuzun saç!'}];
  const art=w=>/^[aeiou]/i.test(w)?'an':'a';
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  function newLook(head){return {head:HEADS.some(h=>h.id===head)?head:'bobo',hair:{len:1,col:'#6d4c41',streaks:[],step:0,foam:0,wet:false,combed:false},
    out:{dress:{id:'dress',c:'#f48fb1',t:'flat'},cape:{id:'none',c:'#7e57c2',t:'flat'},shoes:{id:'shoe',c:'#1e88e5',t:'flat'},crown:{id:'none',c:'#fdd835',t:'flat'},flower:{id:'none',c:'#ec407a',t:'flat'}}}}
  const itemOf=(part,id)=>(PARTS[part]&&PARTS[part].items.find(x=>x.id===id))||null;
  function itemsFor(part,young){const P=PARTS[part];return P?P.items.filter(x=>!young||x.y):[]}
  // doğal İngilizce kalıp: "A sparkly pink dress!", "Golden crown!", "Rainbow cape!"
  function phrase(part,id,col,tex){const it=itemOf(part,id);if(!it)return null;
    if(id==='none')return {en:'No '+PARTS[part].en+', okay!',tr:cap(PARTS[part].tr)+' yok, tamam!'};
    const gold=col&&/^(yellow|gold)$/i.test(col.en)&&(part==='crown');
    const tx=TEX.find(t=>t.id===tex);const adj=tx&&tex!=='flat'?tx.en:'';
    let en;if(gold&&!adj)en=`Golden ${it.en}!`;
    else if(tex==='rainbow')en=it.pl?`Rainbow ${it.en}!`:`A rainbow ${it.en}!`;
    else{const w=[adj,col?col.en:'',it.en].filter(Boolean).join(' ');en=it.pl?cap(w)+'!':cap(art(w)+' '+w)+'!'}
    const trA=TEX_TR[tex]||'',trC=tex==='rainbow'?'':(gold&&!adj?'altın':col?col.tr:'');
    const tr=cap([trA,trC,it.tr].filter(Boolean).join(' '))+'!';return {en,tr}}
  function hairPhrase(kind,v){if(kind==='len')return LEN[Math.max(0,Math.min(3,v))];
    if(kind==='streak')return v?{en:`${cap(art(v.en))} ${v.en} streak!`,tr:`${cap(v.tr)} bir tutam!`}:null;
    const s=HAIR_STEPS.find(x=>x.id===kind);return s?{en:s.say[0],tr:s.say[1]}:null}
  // bölge dolgusu (doku tanımları dahil)
  function mkFill(uid){const BT=(typeof window!=='undefined'&&window.BDS_BRUSH_TEXTURES)||null,map={},defs=[];let n=0;
    return {fill(c,t){if(!BT||!t||t==='flat')return c;if(!map[c]){map[c]=uid+'c'+(++n);defs.push(BT.buildBrushDefsSvg(c,map[c]))}return BT.resolveRegionFill(t,c,map[c])},defs:()=>defs.join('')}}
  const P_=(cls,d,fill,extra='')=>`<path class="${cls}" d="${d}" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"${extra}/>`;
  function headSvg(h,o){const H=HEADS.find(x=>x.id===h)||HEADS[0],f=H.fur;let s='';
    if(h==='bobo')s+=`<circle cx="100" cy="64" r="22" fill="${f}" stroke="${INK}" stroke-width="4"/><circle cx="200" cy="64" r="22" fill="${f}" stroke="${INK}" stroke-width="4"/><circle cx="100" cy="64" r="10" fill="${H.light}"/><circle cx="200" cy="64" r="10" fill="${H.light}"/>`;
    if(h==='bunny')s+=`<ellipse cx="122" cy="34" rx="15" ry="42" fill="${f}" stroke="${INK}" stroke-width="4"/><ellipse cx="178" cy="34" rx="15" ry="42" fill="${f}" stroke="${INK}" stroke-width="4"/><ellipse cx="122" cy="38" rx="6" ry="28" fill="${H.light}"/><ellipse cx="178" cy="38" rx="6" ry="28" fill="${H.light}"/>`;
    if(h==='kitty')s+=`<path d="M96 80 L104 30 L140 62Z" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M204 80 L196 30 L160 62Z" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
    if(h==='hero')s+=`<circle cx="92" cy="114" r="11" fill="${f}" stroke="${INK}" stroke-width="4"/><circle cx="208" cy="114" r="11" fill="${f}" stroke="${INK}" stroke-width="4"/>`;
    s+=`<circle class="tk-head" cx="150" cy="110" r="60" fill="${f}" stroke="${INK}" stroke-width="4"/>`;
    if(h!=='hero')s+=`<ellipse cx="150" cy="132" rx="26" ry="19" fill="${H.light}"/>`;
    s+=`<ellipse cx="128" cy="108" rx="7" ry="9" fill="${INK}"/><ellipse cx="172" cy="108" rx="7" ry="9" fill="${INK}"/><circle cx="130" cy="104" r="2.6" fill="#fff"/><circle cx="174" cy="104" r="2.6" fill="#fff"/>`;
    s+=h==='hero'?`<path d="M138 136q12 10 24 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`:`<ellipse cx="150" cy="124" rx="8" ry="6" fill="${INK}"/><path d="M140 140q10 8 20 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    s+=`<circle cx="112" cy="128" r="8" fill="#ff8a80" opacity=".5"/><circle cx="188" cy="128" r="8" fill="#ff8a80" opacity=".5"/>`;
    if(h==='kitty')s+=`<path d="M118 132h-22M118 138h-20M182 132h22M182 138h20" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`;
    return s}
  // saç: arka (uzunluğa göre) + üst kâkül; ıslakken koyulaşır, taranınca parlak çizgiler
  function hairBack(hr,F){if(hr.len<1)return '';const y=150+hr.len*55,c=hr.wet?shade(hr.col,-.28):hr.col;
    return `<path class="tk-hair tk-hb" d="M94 96 Q70 ${y-10} 96 ${y} L204 ${y} Q230 ${y-10} 206 96 Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`}
  function hairTop(hr){const c=hr.wet?shade(hr.col,-.28):hr.col,puff=hr.step>=3&&!hr.wet?6:0;let s=`<path class="tk-hair tk-ht" d="M88 ${108} Q${86-puff} ${40-puff} 150 ${38-puff} Q${214+puff} ${40-puff} 212 108 Q196 72 162 76 Q150 92 132 78 Q104 76 88 108Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
    const y=hr.len>=1?150+hr.len*55-12:92;
    hr.streaks.slice(0,5).forEach((sc,i)=>{const x=112+i*19;s+=`<path class="tk-st" d="M${x} ${48+Math.abs(2-i)*4} Q${x-4} 74 ${x-2} 84${hr.len>=1?` M${x<150?98-i*3:202+i*3} 118 Q${x<150?90-i*3:210+i*3} ${(118+y)/2} ${x<150?102-i*3:198+i*3} ${y}`:''}" fill="none" stroke="${sc}" stroke-width="9" stroke-linecap="round"/>`});
    if(hr.combed&&!hr.wet)s+=`<path d="M118 56q20-10 40-6M160 52q20 0 30 12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
    return s}
  function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));return '#'+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,'0')).join('')}
  function foamSvg(n){let s='';for(let i=0;i<n;i++){const a=i*2.399,r=18+(i*7)%46;s+=`<circle cx="${(150+Math.cos(a)*r*1.3).toFixed(1)}" cy="${(66+Math.sin(a)*r*.6).toFixed(1)}" r="${9+(i%3)*4}" fill="#fff" stroke="#90caf9" stroke-width="2.5" opacity=".95"/>`}return `<g class="tk-foam">${s}</g>`}
  const DROPS=`<g class="tk-drops">${[[110,60],[150,44],[192,62],[126,30],[176,32]].map(([x,y])=>`<path d="M${x} ${y}q-6 10 0 14q6-4 0-14z" fill="#4fc3f7" stroke="${INK}" stroke-width="2"/>`).join('')}</g>`;
  function body(H,O,F){let s='';const d=O.dress,fur=H.fur;
    // pelerin (arkada)
    if(O.cape.id!=='none'){const y=O.cape.id==='long'?356:318;s+=P_('tk-part tk-cape',`M112 176 Q92 ${y-60} 78 ${y} L222 ${y} Q208 ${y-60} 188 176 Z`,F.fill(O.cape.c,O.cape.t),' data-part="cape"')}
    // bacaklar + kollar
    const legC=d.id==='suit'||d.id==='tunic'?shade(d.c,-.35):fur;
    s+=`<rect x="128" y="262" width="18" height="80" rx="8" fill="${legC}" stroke="${INK}" stroke-width="4"/><rect x="154" y="262" width="18" height="80" rx="8" fill="${legC}" stroke="${INK}" stroke-width="4"/>`;
    s+=`<path d="M118 190 Q92 226 96 262" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M118 190 Q92 226 96 262" fill="none" stroke="${fur}" stroke-width="12" stroke-linecap="round"/><path d="M182 190 Q208 226 204 262" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M182 190 Q208 226 204 262" fill="none" stroke="${fur}" stroke-width="12" stroke-linecap="round"/>`;
    // kıyafet
    const df=F.fill(d.c,d.t),dp=' data-part="dress"';
    if(d.id==='gown')s+=P_('tk-part tk-dress','M124 172 H176 L182 220 Q236 300 246 350 H54 Q64 300 118 220 Z',df,dp);
    else if(d.id==='dress')s+=P_('tk-part tk-dress','M124 172 H176 L180 216 Q214 262 220 300 H80 Q86 262 120 216 Z',df,dp);
    else if(d.id==='tunic')s+=P_('tk-part tk-dress','M120 172 H180 L190 278 H110 Z',df,dp)+`<rect x="114" y="236" width="72" height="12" rx="4" fill="#8d6e63" stroke="${INK}" stroke-width="3"/><path d="M150 186 v40 M136 204 h28" stroke="#fdd835" stroke-width="6" stroke-linecap="round"/>`;
    else s+=P_('tk-part tk-dress','M118 172 H182 L186 266 H114 Z',df,dp)+`<path d="M150 176v86" stroke="${INK}" stroke-width="3"/><circle cx="141" cy="200" r="3.5" fill="${INK}"/><circle cx="141" cy="222" r="3.5" fill="${INK}"/><rect x="160" y="196" width="18" height="14" rx="3" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
    // ayakkabı
    const sh=O.shoes,sf=F.fill(sh.c,sh.t),sp=' data-part="shoes"';
    if(sh.id==='boot')s+=P_('tk-part tk-shoes','M124 318 h24 v30 h10 a8 8 0 0 1 0 14 H122 Z',sf,sp)+P_('tk-part tk-shoes','M152 318 h24 v44 h-34 a8 8 0 0 1 0 -14 h10 Z',sf,sp);
    else if(sh.id==='slipper')s+=P_('tk-part tk-shoes','M118 346 q18-14 34 0 v8 h-34 Z',sf,sp+' opacity=".85"')+P_('tk-part tk-shoes','M148 346 q18-14 34 0 v8 h-34 Z',sf,sp+' opacity=".85"')+`<path d="M126 344l6-4M158 344l6-4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
    else s+=P_('tk-part tk-shoes','M116 340 q16-12 34 0 v14 h-34 Z',sf,sp)+P_('tk-part tk-shoes','M150 340 q16-12 34 0 v14 h-34 Z',sf,sp);
    return s}
  function topAcc(O,F){let s='';const c=O.crown;if(c.id!=='none'){const cf=F.fill(c.c,c.t),cp=' data-part="crown"';
      if(c.id==='crown')s+=P_('tk-part tk-crown','M110 58 L116 22 L134 44 L150 14 L166 44 L184 22 L190 58 Z',cf,cp)+`<circle cx="150" cy="44" r="5" fill="#e53935" stroke="${INK}" stroke-width="2"/>`;
      else if(c.id==='tiara')s+=P_('tk-part tk-crown','M112 60 Q150 18 188 60 Q170 46 150 44 Q130 46 112 60Z',cf,cp)+`<circle cx="150" cy="30" r="6" fill="#80deea" stroke="${INK}" stroke-width="2"/>`;
      else if(STUDIO_HAT[c.id]&&VK()&&VK().has('tailor/'+STUDIO_HAT[c.id])){const b=c.id==='helmet'?[52,10,196,196]:[78,-16,144,104];s+=`<g class="tk-part tk-crown" data-part="crown" data-studio="1">${VK().svgImage('tailor/'+STUDIO_HAT[c.id],{x:b[0],y:b[1],w:b[2],h:b[3]})}</g>`}
      else if(c.id==='beret')s+=`<circle class="tk-part tk-crown" data-part="crown" cx="150" cy="30" r="8" fill="${cf}" stroke="${INK}" stroke-width="3"/>`+P_('tk-part tk-crown','M84 64 Q86 30 150 34 Q214 36 210 62 Q150 76 84 64Z',cf,cp)+`<path d="M92 62 Q150 70 204 60" fill="none" stroke="${INK}" stroke-width="2" opacity=".35"/>`;
      else if(c.id==='helmet')s+=`<circle cx="150" cy="108" r="80" fill="#e3f2fd" fill-opacity=".32" stroke="${INK}" stroke-width="4"/><path d="M104 66 Q122 48 146 44" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`+P_('tk-part tk-crown','M78 150 Q150 200 222 150 L226 166 Q150 214 74 166Z',cf,cp)+`<path d="M150 28 V10" stroke="${INK}" stroke-width="4"/><circle cx="150" cy="8" r="6" fill="#e53935" stroke="${INK}" stroke-width="2"/>`;
      else if(c.id==='sleepcap')s+=P_('tk-part tk-crown','M90 64 Q118 4 190 20 Q236 34 236 92 Q214 52 196 50 Q160 46 210 64Z',cf,cp)+`<rect x="86" y="54" width="128" height="18" rx="9" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="236" cy="96" r="11" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
      else s+=[96,118,140,160,182,204].map((x,i)=>`<circle class="tk-part tk-crown" data-part="crown" cx="${x}" cy="${58-Math.sin(i/5*Math.PI)*16}" r="11" fill="${cf}" stroke="${INK}" stroke-width="3"/><circle cx="${x}" cy="${58-Math.sin(i/5*Math.PI)*16}" r="3.5" fill="#fff59d"/>`).join('')}
    const f=O.flower;if(f.id!=='none'){const ff=F.fill(f.c,f.t),fp=' data-part="flower"';
      const fl=(x,y,r)=>[0,72,144,216,288].map(a=>`<ellipse class="tk-part tk-flower" data-part="flower" cx="${x}" cy="${y-r*.7}" rx="${r*.5}" ry="${r*.8}" transform="rotate(${a} ${x} ${y})" fill="${ff}" stroke="${INK}" stroke-width="2.5"/>`).join('')+`<circle cx="${x}" cy="${y}" r="${r*.4}" fill="#fdd835" stroke="${INK}" stroke-width="2"/>`;
      if(f.id==='rose')s+=fl(170,190,12);else s+=`<path d="M206 262 l-6 -40 M206 262 l8 -42 M206 262 l18 -34" stroke="#43a047" stroke-width="4" stroke-linecap="round"/>`+fl(200,220,10)+fl(216,216,10)+fl(226,230,10)}
    return s}
  // tam karakter SVG'si; o.uid desen kimlikleri için tekil önek, o.bg kartpostal arka planı
  function svg(L,o={}){const H=HEADS.find(x=>x.id===L.head)||HEADS[0],F=mkFill((o.uid||'tk').replace(/[^a-z0-9]/gi,'')),hr=L.hair;
    const inner=hairBack(hr,F)+body(H,L.out,F)+`<g class="tk-headg">${headSvg(L.head,o)}${hairTop(hr)}</g>`+topAcc(L.out,F)+(hr.foam>0?foamSvg(Math.min(14,hr.foam)):'')+(hr.wet?DROPS:'');
    const bg=o.bg?`<rect width="300" height="400" rx="26" fill="#fff8e1"/><rect x="10" y="10" width="280" height="380" rx="20" fill="none" stroke="#f48fb1" stroke-width="5" stroke-dasharray="10 8"/>`:'';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"${o.cls?` class="${o.cls}"`:''} role="img" aria-label="${o.label||'Kostümlü karakter'}"><defs>${F.defs()}</defs>${bg}${inner}</svg>`}
  // Magic Loop için baskın renkler (BOBO_COLOR_TABLE adlarıyla eşleştirilir, app tarafında)
  function colors(L){return ORDER.map(k=>L.out[k]).filter(x=>x&&x.id!=='none').map(x=>x.c)}
  // tek dokunuşla hazır kostüm (3–4 yaş): seçilen renklerle uyumlu tam kostüm
  function ready(L,cols,rnd){rnd=rnd||Math.random;const pick=a=>a[Math.floor(rnd()*a.length)];const c=pick(cols),c2=pick(cols);
    L.out.dress={id:pick(['gown','dress','tunic']),c:c.c,t:pick(['sparkle','polka','rainbow','flat'])};L.out.cape={id:'cape',c:c2.c,t:'flat'};
    L.out.shoes={id:pick(['shoe','boot']),c:c2.c,t:'flat'};L.out.crown={id:pick(['crown','wreath']),c:'#fdd835',t:'sparkle'};L.out.flower={id:'rose',c:c.c,t:'flat'};return L}
  window.Terzi={HEADS,PARTS,ORDER,TEX,HAIR_STEPS,newLook,itemsFor,itemOf,phrase,hairPhrase,svg,colors,ready,shade};
})();
