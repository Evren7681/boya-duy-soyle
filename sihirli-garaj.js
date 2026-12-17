// Bobo'nun Sihirli Garajı: saf modül (DOM'a dokunmaz). Araç durumu → SVG (yan görünüm), çamur lekeleri, su damlaları, gevşek tekerlek,
// bakım zinciri (köpürt → durula → kurula → tamir; her aleti İngilizce adıyla bul),
// modifiyeler (dev tekerlek, siren, kanat, roket egzozu), damgalar ve test pisti; seçimlerin İngilizce kalıpları.
(function(){
  'use strict';
  const INK='#1d2a6b';
  const VEH=[
    {id:'firetruck',tr:'itfaiye aracı',en:'fire truck',c:'#e53935',w:[86,268],r:26},
    {id:'digger',tr:'kepçe',en:'digger',c:'#fdd835',w:[96,250],r:28},
    {id:'racecar',tr:'yarış arabası',en:'race car',c:'#1e88e5',w:[92,262],r:24},
    {id:'monster',tr:'canavar kamyon',en:'monster truck',c:'#43a047',w:[94,262],r:40},
    {id:'rocketcar',tr:'roket araba',en:'rocket car',c:'#8e24aa',w:[96,256],r:24}];
  const MODS=[{id:'big',ic:'🛞',tr:'Dev tekerlek',en:'Big wheels!',say:'Dev tekerlekler!',y:1},{id:'siren',ic:'🚨',tr:'Siren',en:'Nee-naw! A siren!',say:'Dü-dü! Siren!',y:1},
    {id:'wing',ic:'🪽',tr:'Kanat',en:'A cool wing!',say:'Havalı bir kanat!'},{id:'rocket',ic:'🚀',tr:'Roket egzozu',en:'Rocket boost!',say:'Roket gücü!',y:1}];
  const STAMPS=[{id:'star',ic:'⭐',en:'Stars!',tr:'Yıldızlar!'},{id:'flame',ic:'🔥',en:'Flames!',tr:'Alevler!'}];
  const TEX=[{id:'flat',en:'',tr:''},{id:'sparkle',en:'sparkly',tr:'Simli'},{id:'polka',en:'polka-dot',tr:'Puantiyeli'},{id:'rainbow',en:'rainbow',tr:'Gökkuşağı desenli'}];
  const LINES={wash:{en:'Wash the mud!',tr:'Çamuru yıkayalım!'},scrub:{en:'Scrub, scrub! Bubbles!',tr:'Ovala ovala, köpükler!'},rinse:{en:'Splash! So shiny!',tr:'Şıpır şıpır, pırıl pırıl!'},
    clean:{en:'All clean! Now fix the wheel!',tr:'Tertemiz! Şimdi tekerleği tamir et!'},fix:{en:'Fix the wheel!',tr:'Tekerleği tamir et!'},turn:{en:'Turn, turn!',tr:'Çevir, çevir!'},
    fixed:{en:'The wheel is fixed!',tr:'Tekerlek tamir oldu!'},go:{en:'Ready, steady, go!',tr:'Hazır, dikkat, başla!'},finish:{en:'Hooray! We did it!',tr:'Yaşasın, başardık!'},
    wet:{en:'Drip, drip! Now dry it!',tr:'Damla damla! Şimdi kurula!'},dry:{en:'Rub, rub! So dry!',tr:'Sil sil, kupkuru!'},dried:{en:'All dry! Now fix the wheel!',tr:'Kupkuru! Şimdi tekerleği tamir et!'},
    nope:{en:'Hmm, not that one. Listen again!',tr:'Hımm, o değil. Bir daha dinle!'}};
  // Bakım zinciri (Sprint 1): köpürt → durula → kurula → tamir. Her adımın aleti İngilizce adıyla bulunur (kelime = anahtar);
  // yanlış alet yalnızca nazikçe kıpırdar, ceza yok.
  const CARE=[{id:'sponge',ic:'🧽',en:'sponge',tr:'sünger',ask:{en:'Find the sponge!',tr:'Süngeri bul!'},got:{en:'Sponge! Scrub the mud!',tr:'Sünger! Çamuru ovala!'}},
    {id:'water',ic:'🚿',en:'water',tr:'su',ask:{en:'Find the water!',tr:'Suyu bul!'},got:{en:'Water! Splash the bubbles!',tr:'Su! Köpükleri durula!'}},
    {id:'towel',ic:'🧺',en:'towel',tr:'havlu',ask:{en:'Find the towel!',tr:'Havluyu bul!'},got:{en:'Towel! Rub it dry!',tr:'Havlu! Sil, kurula!'}},
    {id:'wrench',ic:'🔧',en:'wrench',tr:'anahtar',ask:{en:'Find the wrench!',tr:'İngiliz anahtarını bul!'},got:{en:'Wrench! Turn the wheel!',tr:'Anahtar! Tekerleği sık!'}}];
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  const art=w=>/^[aeiou]/i.test(w)?'an':'a';
  function rnd(seed){let a=(seed>>>0)||1;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
  // yeni gelen çamurlu araç: young → 3 leke ve 1 tur sıkma, yoksa 5 leke ve 3 tur
  function newCar(type,o={}){const V=VEH.find(v=>v.id===type)||VEH[0],R=rnd(o.seed||Date.now()),n=o.young?3:5;
    const spots=[[120,96],[186,110],[240,92],[150,140],[220,146],[100,140],[270,128]];const mud=[];
    const used=new Set();while(mud.length<n){const i=Math.floor(R()*spots.length);if(used.has(i))continue;used.add(i);mud.push({id:'m'+mud.length,x:spots[i][0],y:spots[i][1],r:20+Math.round(R()*8),s:'mud'})}
    return {type:V.id,c:V.c,t:'flat',mud,drops:[],soaked:false,loose:R()<.5?0:1,turns:0,need:o.young?1:3,mods:{big:type==='monster',siren:type==='firetruck',wing:type==='racecar',rocket:type==='rocketcar'},stamps:[]}}
  const vehOf=car=>VEH.find(v=>v.id===car.type)||VEH[0];
  const dirty=car=>car.mud.filter(m=>m.s!=='clean').length;
  const fixed=car=>car.turns>=car.need;
  // ovma: sünger çamuru köpüğe, su köpüğü temizliğe çevirir (x,y araç koordinatı). Değişen leke döner.
  function rub(car,tool,x,y){const want=tool==='sponge'?'mud':tool==='water'?'foam':null;  // üst üste binen lekelerde aletin işleyebildiği leke seçilir
    const m=car.mud.find(q=>q.s!=='clean'&&(!want||q.s===want)&&Math.hypot(q.x-x,q.y-y)<=q.r+26);if(!m)return null;
    if(tool==='sponge'&&m.s==='mud'){m.s='foam';return m}if(tool==='water'&&m.s==='foam'){m.s='clean';return m}if(tool==='one'){m.s='clean';return m}return null}
  // durulama bitince araç ıslanır: eski lekelerin yerinde su damlaları (young → 2, yoksa 4)
  function soak(car,o={}){if(car.soaked)return false;car.soaked=true;const n=o.young?2:4;car.drops=car.mud.slice(0,n).map((m,i)=>({id:'d'+i,x:m.x+6,y:m.y-4,s:'wet'}));return true}
  const wet=car=>(car.drops||[]).filter(d=>d.s==='wet').length;
  function dry(car,x,y){const d=(car.drops||[]).find(q=>q.s==='wet'&&Math.hypot(q.x-x,q.y-y)<=44);if(!d)return null;d.s='dry';return d}
  // sıradaki bakım adımı: sponge | water | towel | wrench | done
  function step(car){if(car.mud.some(m=>m.s==='mud'))return 'sponge';if(car.mud.some(m=>m.s==='foam'))return 'water';
    if(!car.soaked||wet(car))return 'towel';return fixed(car)?'done':'wrench'}
  // anahtar seçenekleri: doğru alet + (young ? 1 : 3) diğer; sıra karışık ama tohumla tekrarlanabilir
  function choices(id,o={}){if(typeof window!=='undefined'&&window.Bakim)return window.Bakim.choices(CARE,id,o);const R=rnd(o.seed||Date.now()),oth=CARE.filter(c=>c.id!==id).sort(()=>R()-.5).slice(0,o.young?1:3);
    return [CARE.find(c=>c.id===id),...oth].sort(()=>R()-.5)}
  function turn(car){if(fixed(car))return false;car.turns++;return true}
  function colorPhrase(car,col){const V=vehOf(car),t=TEX.find(x=>x.id===car.t)||TEX[0];
    if(car.t==='rainbow')return {en:`A rainbow ${V.en}!`,tr:`Gökkuşağı desenli ${V.tr}!`};
    const w=[t.en,col.en,V.en].filter(Boolean).join(' ');return {en:t.en?cap(art(w)+' '+w)+'!':cap(w)+'!',tr:cap([t.tr,col.tr,V.tr].filter(Boolean).join(' '))+'!'}}
  function mkFill(uid){const BT=(typeof window!=='undefined'&&window.BDS_BRUSH_TEXTURES)||null,map={},defs=[];let n=0;
    return {fill(c,t){if(!BT||!t||t==='flat')return c;if(!map[c]){map[c]=uid+'c'+(++n);defs.push(BT.buildBrushDefsSvg(c,map[c]))}return BT.resolveRegionFill(t,c,map[c])},defs:()=>defs.join('')}}
  const BODY={
    firetruck:'M40 150 V92 a10 10 0 0 1 10 -10 H214 V60 a8 8 0 0 1 8 -8 H262 l42 46 V150 Z',
    digger:'M60 150 V96 H170 V58 a8 8 0 0 1 8 -8 H232 a8 8 0 0 1 8 8 V150 Z',
    racecar:'M30 150 Q34 118 86 112 L140 78 H226 L262 112 Q318 116 326 150 Z',
    monster:'M40 140 V96 a12 12 0 0 1 12 -12 H170 L196 54 H262 a10 10 0 0 1 10 10 V84 H308 a10 10 0 0 1 10 10 V140 Z',
    rocketcar:'M36 150 Q40 104 110 98 L150 70 H236 Q318 80 334 150 Z'};
  const WIN={firetruck:'M226 62 H258 l30 34 H226 Z',digger:'M182 62 H228 V108 H182 Z',racecar:'M150 86 H220 L246 110 H122 Z',monster:'M204 64 H256 V86 H192 Z',rocketcar:'M160 80 H232 Q270 86 286 112 H136 Z'};
  function extras(type){if(type==='firetruck')return `<rect x="56" y="62" width="150" height="14" rx="5" fill="#cfd8dc" stroke="${INK}" stroke-width="3"/>${[76,100,124,148,172].map(x=>`<path d="M${x} 62v14" stroke="${INK}" stroke-width="3"/>`).join('')}<rect x="60" y="108" width="40" height="26" rx="4" fill="#fff59d" stroke="${INK}" stroke-width="3"/>`;
    if(type==='digger')return `<path d="M170 96 L120 40 L60 62" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M170 96 L120 40 L60 62" fill="none" stroke="#ffb300" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 56 h34 l-8 34 h-30 z" fill="#90a4ae" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
    if(type==='racecar')return `<circle cx="190" cy="132" r="13" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="190" y="138" text-anchor="middle" font-size="16" font-weight="800" fill="${INK}" font-family="sans-serif">7</text>`;
    if(type==='rocketcar')return `<path d="M334 150 l20 -10 v20 z" fill="#ff7043" stroke="${INK}" stroke-width="3"/><path d="M90 98 l-16 -30 h30 l14 30" fill="#ce93d8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    return ''}
  // araç SVG'si (viewBox 0 0 360 220); o.uid desen öneki, o.spin gevşek tekerlek açısı, o.noMud lekesiz
  function svg(car,o={}){const V=vehOf(car),F=mkFill((o.uid||'ga').replace(/[^a-z0-9]/gi,'')),M=car.mods,R=wheelR(car),cy=200-R,dy=bodyDy(car);
    let s='';
    if(M.rocket)s+=`<g class="ga-rocket" transform="translate(0 ${dy})"><rect x="2" y="112" width="34" height="22" rx="6" fill="#90a4ae" stroke="${INK}" stroke-width="4"/><path class="ga-flame" d="M2 116 Q-26 123 2 130 Q-10 123 2 116Z" fill="#ff9800" stroke="#e65100" stroke-width="2"/></g>`;
    s+=`<g class="ga-car" transform="translate(0 ${dy})">`;
    s+=`<path class="ga-body" data-part="body" d="${BODY[V.id]}" fill="${F.fill(car.c,car.t)}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
    s+=`<path d="${WIN[V.id]}" fill="#b3e5fc" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`+extras(V.id);
    if(M.wing)s+=`<path class="ga-wing" d="M28 112 V84 H70 V92 H44 V112 Z" fill="${F.fill(car.c,car.t)}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
    if(M.siren)s+=`<g class="ga-siren"><rect x="150" y="${V.id==='racecar'?62:V.id==='digger'?36:V.id==='monster'?40:62}" width="30" height="16" rx="6" fill="#e53935" stroke="${INK}" stroke-width="3"/><rect x="165" y="${V.id==='racecar'?62:V.id==='digger'?36:V.id==='monster'?40:62}" width="15" height="16" rx="4" fill="#1e88e5" stroke="${INK}" stroke-width="3"/></g>`;
    car.stamps.forEach(st=>{s+=st.k==='star'?`<path class="ga-stamp" d="M${st.x} ${st.y-12}l3.5 7.6 8.3.9-6.2 5.6 1.8 8.2-7.4-4.3-7.4 4.3 1.8-8.2-6.2-5.6 8.3-.9z" fill="#fdd835" stroke="${INK}" stroke-width="2"/>`:`<path class="ga-stamp" d="M${st.x-12} ${st.y+8}q2-14 10-18q-2 8 4 10q2-10 10-14q-2 12 4 16q2 6-4 8h-20q-6-2-4-2z" fill="#ff7043" stroke="${INK}" stroke-width="2"/>`});
    if(!o.noMud)car.mud.forEach(m=>{if(m.s==='mud')s+=`<g class="ga-mud" data-mud="${m.id}">${[[0,0,1],[-.7,.3,.62],[.66,.36,.58],[.2,-.6,.5]].map(([a,b,k])=>`<circle cx="${(m.x+a*m.r).toFixed(1)}" cy="${(m.y+b*m.r).toFixed(1)}" r="${(m.r*k).toFixed(1)}" fill="#795548" stroke="#4e342e" stroke-width="2"/>`).join('')}<circle cx="${m.x-m.r*.3}" cy="${m.y-m.r*.3}" r="${m.r*.18}" fill="#a1887f"/></g>`;
      else if(m.s==='foam')s+=`<g class="ga-foam" data-mud="${m.id}">${[[0,0],[-12,-8],[12,-6],[-6,10],[10,10]].map(([dx,dy],i)=>`<circle cx="${m.x+dx}" cy="${m.y+dy}" r="${9+i%2*3}" fill="#fff" stroke="#90caf9" stroke-width="2"/>`).join('')}</g>`});
    if(!o.noMud)(car.drops||[]).forEach(d=>{if(d.s==='wet')s+=`<path class="ga-drop" data-drop="${d.id}" d="M${d.x} ${d.y-16} q11 15 0 22 q-11 -7 0 -22z" fill="#81d4fa" stroke="#0277bd" stroke-width="2.5"/>`});
    s+=`</g>`;
    V.w.forEach((x,i)=>{const lo=i===car.loose&&!fixed(car),a=lo?(o.spin||0)+18:0;
      s+=`<g class="ga-wheel${lo?' loose':''}" data-wheel="${i}" transform="translate(${x} ${cy}) rotate(${a})"><circle r="${R}" fill="#37474f" stroke="${INK}" stroke-width="4"/><circle r="${R*.48}" fill="#cfd8dc" stroke="${INK}" stroke-width="3"/>${[0,72,144,216,288].map(d=>`<circle cx="${(Math.cos(d*Math.PI/180)*R*.3).toFixed(1)}" cy="${(Math.sin(d*Math.PI/180)*R*.3).toFixed(1)}" r="2.6" fill="${INK}"/>`).join('')}</g>`});
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 0 400 210"${o.cls?` class="${o.cls}"`:''} role="img" aria-label="${o.label||cap(V.en)}"><defs>${F.defs()}</defs>${s}</svg>`}
  function wheelR(car){const V=vehOf(car);return car.mods.big?Math.max(V.r,40):V.r}
  function bodyDy(car){return 200-wheelR(car)-140}
  // pist: tepeler + köprü; n engel noktası (yüzde olarak)
  function track(n){const k=Math.max(2,Math.min(3,n));return {stops:k===2?[34,68]:[26,52,78],hill:'M0 160 Q120 100 240 150 T480 140 T720 150 T960 130 V220 H0Z',bridge:{x:540,w:160}}}
  window.Garaj={wheelR,bodyDy,VEH,MODS,STAMPS,TEX,LINES,CARE,newCar,vehOf,dirty,fixed,rub,turn,soak,wet,dry,step,choices,colorPhrase,svg,track};
})();
