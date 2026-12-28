// Boya Duy Söyle - içerik verisi
// Resimler, temalar, yaş ayarları, şarkılar, hikâyeler, çizgi desenleri
'use strict';
const PAL=[{en:'red',tr:'kırmızı',c:'#e53935'},{en:'orange',tr:'turuncu',c:'#fb8c00'},{en:'yellow',tr:'sarı',c:'#fdd835'},{en:'green',tr:'yeşil',c:'#43a047'},{en:'blue',tr:'mavi',c:'#1e88e5'},{en:'purple',tr:'mor',c:'#8e24aa'},{en:'pink',tr:'pembe',c:'#f06292'},{en:'brown',tr:'kahverengi',c:'#8d5a3b'},{en:'sky blue',tr:'gök mavisi',c:'#29b6f6'},{en:'black',tr:'siyah',c:'#263238'}];
const NUM=['one','two','three','four','five','six','seven','eight','nine','ten'];
const NUMTR=['bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz','on'];
const THEMES=[{id:'animals',tr:'Hayvanlar',en:'Animals'},{id:'food',tr:'Meyveler',en:'Food'},{id:'world',tr:'Dünyam',en:'My world'},{id:'shapes',tr:'Şekiller',en:'Shapes'}];
// o=seçenek sayısı, need=balon hedefi, cnt=sayma hedefi, pairs=hafıza çifti, sp=hız
const AGE={
 3:{label:'3 yaş',desc:'Renkler, şekiller ve ilk kelimeler',o:2,need:3,cnt:5,pairs:2,sp:.7,g:['bpop','more','pattern','feel','feed','paint','gate','garage','count','balloons','stars','find','memory','shapes']},
 4:{label:'4 yaş',desc:'Renkler, 1–5 sayılar, şekiller, konuşma',o:3,need:4,cnt:5,pairs:2,sp:.85,g:['bpop','more','pattern','feel','habitat','feed','paint','gate','garage','count','odd','balloons','stars','find','memory','shapes','speak']},
 5:{label:'5 yaş',desc:'1–10 sayılar, ilk harfler, konuşma',o:3,need:4,cnt:10,pairs:3,sp:1,g:['bpop','more','add','pattern','feel','habitat','feed','paint','gate','garage','count','odd','bubble','balloons','stars','find','memory','shapes','letter','speak']},
 6:{label:'6 yaş',desc:'Harf çizme ve kelime yapma (ipuçlu)',o:4,need:5,cnt:10,pairs:3,sp:1.1,g:['bpop','more','add','pattern','feel','habitat','feed','paint','gate','garage','count','odd','bubble','where','balloons','stars','memory','letter','trace','spell','speak']},
 7:{label:'7 yaş · 1. sınıf',desc:'Kelime yazma ve okuma',o:4,need:5,cnt:10,pairs:4,sp:1.2,g:['bpop','more','add','pattern','feel','habitat','feed','paint','gate','garage','count','odd','bubble','where','balloons','memory','letter','trace','spell','read','speak']}
};
const GNAME={balloons:'Balon patlat',stars:'Yıldız say',find:'Bul bakalım',memory:'Hafıza kartları',shapes:'Şekil bul',letter:'İlk harf',trace:'Harf çiz',spell:'Kelime yap',read:'Oku ve bul',speak:'Konuş bakalım'};

// ---- çizim yardımcıları ----
const f1=n=>n.toFixed(1);
const C=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const starP=(cx,cy,R,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;d+=(i?'L':'M')+f1(cx+q*Math.cos(a))+' '+f1(cy+q*Math.sin(a))}return d+'Z'};
const polyP=(cx,cy,r,n,rot=0)=>{let d='';for(let i=0;i<n;i++){const a=rot+i*2*Math.PI/n;d+=(i?'L':'M')+f1(cx+r*Math.cos(a))+' '+f1(cy+r*Math.sin(a))}return d+'Z'};
const band=(R,r)=>`M${150-R} 230A${R} ${R} 0 0 1 ${150+R} 230L${150+r} 230A${r} ${r} 0 0 0 ${150-r} 230Z`;
const cloud=(x,y)=>C(x-24,y,22)+C(x,y-14,27)+C(x+24,y,22);
const rays=(()=>{let d='';const p=(r,t)=>f1(150+r*Math.cos(t))+' '+f1(150+r*Math.sin(t));for(let i=0;i<12;i++){const a=i*Math.PI/6;d+=`M${p(78,a-.2)}L${p(138,a)}L${p(78,a+.2)}Z`}return d})();
const petals=(()=>{let d='';for(let i=0;i<6;i++){const a=i*Math.PI/3;d+=C(Math.round(150+46*Math.cos(a)),Math.round(120+46*Math.sin(a)),30)}return d})();
const grapes=[[84,110],[128,110],[172,110],[216,110],[106,150],[150,150],[194,150],[128,190],[172,190],[150,230]].map(([x,y])=>C(x,y,24)).join('');
const R=(k,d)=>`<path class="r" data-k="${k}" d="${d}"/>`;
const L=(d,w=5)=>`<path class="d" fill="none" stroke="#1d2a6b" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const K=s=>`<g class="d" fill="#1d2a6b" stroke="none">${s}</g>`;
const eye=(x,y,r=7)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
const face=(y,dx=20)=>K(eye(150-dx,y,7)+eye(150+dx,y,7))+L(`M${150-16} ${y+20}q16 14 32 0`,4);

const PICS=[
 {id:'cat',th:'animals',en:'cat',tr:'kedi',main:'head',sound:'meow',svg:R('tail','M208 226C268 226 284 162 254 132L268 124C302 164 288 242 210 244Z')+`<ellipse class="r" data-k="body" cx="150" cy="218" rx="72" ry="56"/>`+R('earL','M94 96L104 28 146 74Z')+R('earR','M206 96L196 28 154 74Z')+`<circle class="r" data-k="head" cx="150" cy="112" r="62"/>`+K(eye(126,104)+eye(174,104)+'<path d="M143 124h14l-7 8Z"/>')+L('M150 132q-8 12-18 6M150 132q8 12 18 6M118 128H86M118 136l-30 8M182 128h32M182 136l30 8',4)},
 {id:'dog',th:'animals',en:'dog',tr:'köpek',main:'head',sound:'woof',svg:`<ellipse class="r" data-k="head" cx="150" cy="140" rx="72" ry="74"/>`+R('earL','M92 76C56 86 52 168 80 176L106 116Z')+R('earR','M208 76C244 86 248 168 220 176L194 116Z')+`<ellipse class="r" data-k="snout" cx="150" cy="174" rx="36" ry="27"/>`+R('tongue','M140 192q10 30 20 0Z')+K(eye(124,128)+eye(176,128)+'<ellipse cx="150" cy="162" rx="11" ry="8"/>')+L('M150 170v12M136 186q14 8 28 0',4)},
 {id:'fish',th:'animals',en:'fish',tr:'balık',main:'body',sound:'blub',svg:R('tail','M212 150L276 98V202Z')+R('fin','M116 96C136 54 176 58 188 98Z')+`<ellipse class="r" data-k="body" cx="140" cy="150" rx="92" ry="62"/>`+K(eye(84,140,9))+L('M110 118q-14 32 0 64M60 162q10 6 20 0')+L(C(40,80,9)+C(62,50,6),4)},
 {id:'bird',th:'animals',en:'bird',tr:'kuş',main:'body',sound:'tweet',svg:R('tail','M222 148L272 120 264 172Z')+`<ellipse class="r" data-k="body" cx="150" cy="158" rx="82" ry="66"/>`+R('beak','M72 138L38 152 74 162Z')+R('wing','M122 150C152 128 204 138 208 176 172 192 136 182 122 150Z')+K(eye(102,136))+L('M135 222l-6 32M165 222l6 32M120 256h18M162 256h18')},
 {id:'duck',th:'animals',en:'duck',tr:'ördek',main:'body',sound:'quack',svg:R('body','M60 182C60 140 120 140 150 160 190 130 250 140 250 186 250 236 80 242 60 182Z')+`<circle class="r" data-k="head" cx="100" cy="114" r="40"/>`+R('beak','M62 108L20 118 62 132Z')+R('wing','M140 182C170 166 214 170 220 196 186 212 156 206 140 182Z')+K(eye(92,104,6))+L('M30 262q20-12 40 0t40 0 40 0 40 0 40 0 40 0',4)},
 {id:'frog',th:'animals',en:'frog',tr:'kurbağa',main:'body',sound:'ribbit',svg:`<ellipse class="r" data-k="body" cx="150" cy="182" rx="98" ry="72"/><circle class="r" data-k="eyeL" cx="104" cy="106" r="31"/><circle class="r" data-k="eyeR" cx="196" cy="106" r="31"/><ellipse class="r" data-k="belly" cx="150" cy="208" rx="56" ry="38"/>`+K(eye(106,106,11)+eye(194,106,11))+L('M98 160q52 30 104 0')},
 {id:'bee',th:'animals',en:'bee',tr:'arı',main:'body',sound:'buzz',svg:`<ellipse class="r" data-k="wingL" cx="128" cy="92" rx="32" ry="48" transform="rotate(-25 128 92)"/><ellipse class="r" data-k="wingR" cx="184" cy="92" rx="32" ry="48" transform="rotate(25 184 92)"/><ellipse class="r" data-k="body" cx="158" cy="168" rx="94" ry="62"/>`+R('s1','M124 112Q112 168 124 226L148 229Q136 168 148 107Z')+R('s2','M178 107Q166 168 178 229L202 226Q190 168 202 112Z')+`<circle class="r" data-k="head" cx="66" cy="166" r="38"/>`+K(eye(56,158))+L('M46 176q10 8 20 0M58 130q-6-26-24-32M76 130q4-28 20-36M252 168h22',4)},
 {id:'snail',th:'animals',en:'snail',tr:'salyangoz',main:'shell',svg:R('body','M50 236C40 192 48 150 74 150 96 150 102 182 102 208H252C274 208 274 236 252 236Z')+`<circle class="r" data-k="shell" cx="176" cy="148" r="70"/>`+L('M176 148m-10 0a10 10 0 1 1 20 0a22 22 0 1 1-42 0a36 36 0 1 1 68 4')+L('M68 154l-12-42M86 154l8-44')+K(eye(55,110,8)+eye(95,108,8))},
 {id:'turtle',th:'animals',en:'turtle',tr:'kaplumbağa',main:'shell',svg:R('legs',C(92,204,22)+C(208,204,22))+`<circle class="r" data-k="head" cx="256" cy="162" r="28"/>`+R('shell','M56 194C56 104 244 100 244 194Z')+K(eye(264,156,5))+L('M110 194V160l40-24 40 24v34M110 160H70M190 160h46M150 136V106')},
 {id:'owl',th:'animals',en:'owl',tr:'baykuş',main:'body',sound:'hoo',svg:R('earL','M80 96L90 36 124 78Z')+R('earR','M220 96L210 36 176 78Z')+`<ellipse class="r" data-k="body" cx="150" cy="162" rx="86" ry="104"/><ellipse class="r" data-k="belly" cx="150" cy="204" rx="50" ry="54"/><circle class="r" data-k="eyeL" cx="116" cy="124" r="30"/><circle class="r" data-k="eyeR" cx="184" cy="124" r="30"/>`+R('beak','M140 150H160L150 172Z')+K(eye(118,124,11)+eye(182,124,11))+L('M130 266v12M170 266v12M130 190q6 8 12 0M158 190q6 8 12 0M144 214q6 8 12 0',4)},
 {id:'apple',th:'food',en:'apple',tr:'elma',main:'body',svg:`<rect class="r" data-k="stem" x="143" y="40" width="14" height="55" rx="6"/>`+R('leaf','M157 72C172 40 212 36 228 52 210 76 182 84 157 72Z')+R('body','M150 92C100 60 38 100 54 170 68 240 120 268 150 252 180 268 232 240 246 170 262 100 200 60 150 92Z')+L('M95 150q4-30 26-40')},
 {id:'banana',th:'food',en:'banana',tr:'muz',main:'body',svg:R('body','M62 92C72 202 180 252 250 202 258 196 256 184 246 186 180 212 112 170 92 88Z')+R('tip','M58 94L50 68 74 62 94 86Z')+L('M90 120q30 70 120 80',4)},
 {id:'cherry',th:'food',en:'cherry',tr:'kiraz',main:'c1',svg:L('M108 162C118 112 150 72 190 52M190 52C200 100 210 140 202 166',6)+R('leaf','M190 52C210 30 250 34 262 50 240 70 210 70 190 52Z')+`<circle class="r" data-k="c1" cx="104" cy="204" r="46"/><circle class="r" data-k="c2" cx="204" cy="206" r="46"/>`+L('M80 190q6-16 20-20M180 192q6-16 20-20',4)},
 {id:'pear',th:'food',en:'pear',tr:'armut',main:'body',svg:`<rect class="r" data-k="stem" x="144" y="38" width="12" height="38" rx="5"/>`+R('leaf','M156 58C170 34 206 30 216 44 200 66 176 68 156 58Z')+R('body','M150 70C120 70 116 120 106 150 60 190 74 266 150 266 226 266 240 190 194 150 184 120 180 70 150 70Z')+L('M112 210q2-26 22-40')},
 {id:'strawberry',th:'food',en:'strawberry',tr:'çilek',main:'body',svg:R('body','M70 112C60 200 130 270 150 272 170 270 240 200 230 112 200 96 100 96 70 112Z')+R('leaves','M78 110L108 70 130 98 150 58 170 98 192 70 222 110C190 124 110 124 78 110Z')+K([[110,150],[150,140],[190,150],[125,185],[175,185],[150,215],[110,210],[190,210],[150,245]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="6"/>`).join(''))},
 {id:'carrot',th:'food',en:'carrot',tr:'havuç',main:'body',svg:R('leaves','M130 100C110 62 115 30 130 24 140 50 150 70 155 96 160 60 175 30 190 28 192 60 178 86 170 100Z')+R('body','M104 106C134 88 196 92 212 112L162 282C156 292 148 292 146 282Z')+L('M124 150h30M150 192h24M136 228h20',4)},
 {id:'grapes',th:'food',en:'grapes',tr:'üzüm',main:'g',pl:true,svg:L('M150 86V54',7)+R('leaf','M150 84C132 50 170 34 202 44 192 70 176 82 150 84Z')+R('g',grapes)},
 {id:'watermelon',th:'food',en:'watermelon',tr:'karpuz',main:'flesh',svg:R('rind','M28 120A122 122 0 0 0 272 120Z')+R('flesh','M48 120A102 102 0 0 0 252 120Z')+K([[100,150],[150,160],[200,150],[125,190],[175,190],[150,212]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="8"/>`).join(''))},
 {id:'icecream',th:'food',en:'ice cream',tr:'dondurma',main:'scoop',svg:R('cone','M100 150L150 282 200 150Z')+R('scoop','M84 156C68 100 110 62 150 62 190 62 232 100 216 156 200 168 100 168 84 156Z')+`<circle class="r" data-k="cherry" cx="150" cy="54" r="17"/>`+L('M114 186h72M126 216h48M138 246h24',4)},
 {id:'cake',th:'food',en:'cake',tr:'pasta',main:'base',svg:`<rect class="r" data-k="candle" x="140" y="92" width="20" height="56" rx="4"/>`+R('flame','M150 52C166 74 162 88 150 90 138 88 134 74 150 52Z')+`<rect class="r" data-k="base" x="60" y="150" width="180" height="100" rx="12"/>`+R('icing','M60 166C60 140 240 140 240 166V186C225 200 210 176 195 190 180 204 165 178 150 192 135 206 120 178 105 192 90 204 75 180 60 192Z')+L('M40 258h220',6)},
 {id:'sun',th:'world',en:'sun',tr:'güneş',main:'face',svg:R('rays',rays)+`<circle class="r" data-k="face" cx="150" cy="150" r="66"/>`+K(eye(128,140)+eye(172,140))+L('M124 166q26 24 52 0')},
 {id:'car',th:'world',en:'car',tr:'araba',main:'body',svg:R('roof','M92 142L120 88H196L228 142Z')+`<rect class="r" data-k="body" x="36" y="136" width="228" height="72" rx="20"/>`+R('win','M112 136L130 102H184L206 136Z')+`<circle class="r" data-k="w1" cx="94" cy="210" r="30"/><circle class="r" data-k="w2" cx="206" cy="210" r="30"/>`+K(eye(94,210,8)+eye(206,210,8))+L('M158 102v34M246 160h10')},
 {id:'house',th:'world',en:'house',tr:'ev',main:'wall',svg:`<rect class="r" data-k="chim" x="194" y="66" width="24" height="56"/>`+R('roof','M48 142L150 54 252 142Z')+`<rect class="r" data-k="wall" x="74" y="138" width="152" height="124"/><rect class="r" data-k="door" x="130" y="192" width="40" height="70" rx="4"/><rect class="r" data-k="win1" x="90" y="160" width="30" height="30"/><rect class="r" data-k="win2" x="180" y="160" width="30" height="30"/>`+L('M105 160v30M90 175h30M195 160v30M180 175h30',4)+K(eye(162,230,4))},
 {id:'tree',th:'world',en:'tree',tr:'ağaç',main:'top',svg:R('trunk','M132 282L140 168H160L168 282Z')+R('top','M150 48C190 48 216 78 210 108 246 118 250 176 210 186 194 212 106 212 90 186 50 176 54 118 90 108 84 78 110 48 150 48Z')+L(C(110,140,9)+C(180,120,9)+C(160,170,9),4)},
 {id:'flower',th:'world',en:'flower',tr:'çiçek',main:'petals',svg:R('stem','M145 282V168H155V282Z')+R('leaf','M155 236C175 206 215 206 225 216 210 240 180 246 155 236Z')+R('petals',petals)+`<circle class="r" data-k="mid" cx="150" cy="120" r="28"/>`},
 {id:'ball',th:'world',en:'ball',tr:'top',main:'ball',svg:`<circle class="r" data-k="ball" cx="150" cy="150" r="102"/>`+R('v','M150 48C108 90 108 210 150 252 192 210 192 90 150 48Z')+R('h','M48 150C90 108 210 108 252 150 210 192 90 192 48 150Z')},
 {id:'boat',th:'world',en:'boat',tr:'tekne',main:'hull',svg:L('M150 44v146',5)+R('sail','M156 52V180H242Z')+R('sail2','M144 72V180H80Z')+R('hull','M38 190H262L226 240H74Z')+L('M14 262q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0',4)},
 {id:'star',th:'world',en:'star',tr:'yıldız',main:'star',svg:R('star',starP(150,158,118,48))+K(eye(132,150,6)+eye(168,150,6))+L('M134 172q16 14 32 0',4)},
 {id:'rainbow',th:'world',en:'rainbow',tr:'gökkuşağı',main:'a1',nc:true,svg:R('a1',band(132,108))+R('a2',band(108,84))+R('a3',band(84,60))+R('a4',band(60,36))+R('cl1',cloud(52,238))+R('cl2',cloud(248,238))},
 {id:'balloon',th:'world',en:'balloon',tr:'balon',main:'bal',svg:L('M150 228q-16 24 0 42t0 20',4)+R('bal','M150 40C215 40 240 100 225 150 210 195 170 215 150 218 130 215 90 195 75 150 60 100 85 40 150 40Z')+R('knot','M140 230L150 216 160 230Z')+L('M108 92q10-26 36-32',6)},
 // Şekiller
 {id:'circle',th:'shapes',en:'circle',tr:'daire',main:'shape',sides:'round',svg:`<circle class="r" data-k="shape" cx="150" cy="150" r="104"/>`+face(140)},
 {id:'square',th:'shapes',en:'square',tr:'kare',main:'shape',sides:4,svg:`<rect class="r" data-k="shape" x="50" y="50" width="200" height="200" rx="6"/>`+face(140)},
 {id:'triangle',th:'shapes',en:'triangle',tr:'üçgen',main:'shape',sides:3,svg:R('shape','M150 36L264 254H36Z')+face(180)},
 {id:'rectangle',th:'shapes',en:'rectangle',tr:'dikdörtgen',main:'shape',sides:4,svg:`<rect class="r" data-k="shape" x="28" y="84" width="244" height="140" rx="6"/>`+face(140,26)},
 {id:'heart',th:'shapes',en:'heart',tr:'kalp',main:'shape',svg:R('shape','M150 258C60 192 28 140 50 100 70 58 126 54 150 100 174 54 230 58 250 100 272 140 240 192 150 258Z')+face(140)},
 {id:'oval',th:'shapes',en:'oval',tr:'oval',main:'shape',sides:'round',svg:`<ellipse class="r" data-k="shape" cx="150" cy="150" rx="124" ry="82"/>`+face(138)},
 {id:'diamond',th:'shapes',en:'diamond',tr:'baklava dilimi',main:'shape',sides:4,svg:R('shape','M150 28L262 150 150 272 38 150Z')+face(140)},
 {id:'hexagon',th:'shapes',en:'hexagon',tr:'altıgen',main:'shape',sides:6,svg:R('shape',polyP(150,150,118,6))+face(140)}
];

// Adım adım çizim ve albüm için parça adları [İngilizce, Türkçe]
const PART={head:['head','kafa'],body:['body','gövde'],tail:['tail','kuyruk'],earL:['ear','kulak'],earR:['ear','kulak'],eyeL:['eye','göz'],eyeR:['eye','göz'],wing:['wing','kanat'],wingL:['wing','kanat'],wingR:['wing','kanat'],beak:['beak','gaga'],fin:['fin','yüzgeç'],snout:['nose','burun'],tongue:['tongue','dil'],belly:['belly','karın'],s1:['stripe','çizgi'],s2:['stripe','çizgi'],shell:['shell','kabuk'],legs:['legs','bacaklar'],leaf:['leaf','yaprak'],leaves:['leaves','yapraklar'],stem:['stem','sap'],tip:['tip','uç'],c1:['cherry','kiraz'],c2:['cherry','kiraz'],g:['grapes','üzümler'],rind:['rind','kabuk'],flesh:['fruit','meyve'],cone:['cone','külah'],scoop:['scoop','top dondurma'],cherry:['cherry','kiraz'],candle:['candle','mum'],flame:['flame','alev'],base:['cake','pasta'],icing:['icing','krema'],rays:['rays','ışınlar'],face:['face','yüz'],roof:['roof','çatı'],win:['window','pencere'],win1:['window','pencere'],win2:['window','pencere'],w1:['wheel','tekerlek'],w2:['wheel','tekerlek'],chim:['chimney','baca'],wall:['wall','duvar'],door:['door','kapı'],trunk:['trunk','gövde'],top:['leaves','yapraklar'],petals:['petals','taç yapraklar'],mid:['middle','orta'],ball:['ball','top'],v:['stripe','şerit'],h:['stripe','şerit'],sail:['sail','yelken'],sail2:['sail','yelken'],hull:['boat','tekne'],star:['star','yıldız'],a1:['band','bant'],a2:['band','bant'],a3:['band','bant'],a4:['band','bant'],cl1:['cloud','bulut'],cl2:['cloud','bulut'],bal:['balloon','balon'],knot:['knot','düğüm'],shape:['shape','şekil']};
const STEP_PICS=['cat','fish','owl','bird','apple','house','tree','flower','car','sun','boat','heart'];

// Özgün şarkılar (sözler bu uygulama için yazıldı)
const SONGS=[
 {id:'colors',title:'Colors Song',tr:'Renkler şarkısı',pic:'rainbow',lines:[
  {t:'Red, red, red, like an apple!',tr:'Kırmızı, elma gibi!',pic:'apple',fill:'#e53935'},
  {t:'Yellow, yellow, like the sun!',tr:'Sarı, güneş gibi!',pic:'sun',fill:'#fdd835'},
  {t:'Green, green, like a frog!',tr:'Yeşil, kurbağa gibi!',pic:'frog',fill:'#43a047'},
  {t:'Blue, blue, like a fish!',tr:'Mavi, balık gibi!',pic:'fish',fill:'#1e88e5'},
  {t:'Colors, colors, I love colors!',tr:'Renkler, renkleri seviyorum!',pic:'rainbow'}]},
 {id:'count',title:'Count With Me',tr:'Benimle say',pic:'star',lines:[
  {t:'One, two, three, count with me!',tr:'Bir, iki, üç, benimle say!',pic:'star',fill:'#fdd835'},
  {t:'Four, five, six, jump and kick!',tr:'Dört, beş, altı, zıpla ve tekmele!',pic:'ball',fill:'#fb8c00'},
  {t:'Seven, eight, nine, all in line!',tr:'Yedi, sekiz, dokuz, sıraya gir!',pic:'duck',fill:'#fdd835'},
  {t:'Ten! Ten! Let\'s count again!',tr:'On! Hadi yine sayalım!',pic:'balloon',fill:'#f06292'}]},
 {id:'animals',title:'Animal Friends',tr:'Hayvan dostlar',pic:'cat',lines:[
  {t:'The cat says meow, meow, meow!',tr:'Kedi miyav der!',pic:'cat',fill:'#fb8c00'},
  {t:'The dog says woof, woof, woof!',tr:'Köpek hav hav der!',pic:'dog',fill:'#8d5a3b'},
  {t:'The duck says quack, quack, quack!',tr:'Ördek vak vak der!',pic:'duck',fill:'#fdd835'},
  {t:'The bee says buzz, buzz, buzz!',tr:'Arı vız vız der!',pic:'bee',fill:'#fdd835'},
  {t:'The owl says hoo, hoo, hoo!',tr:'Baykuş hu hu der!',pic:'owl',fill:'#8d5a3b'}]},
 {id:'shapes',title:'Shapes Song',tr:'Şekiller şarkısı',pic:'triangle',lines:[
  {t:'A circle is round, round, round!',tr:'Daire yuvarlaktır!',pic:'circle',fill:'#1e88e5'},
  {t:'A square has four sides!',tr:'Karenin dört kenarı var!',pic:'square',fill:'#43a047'},
  {t:'A triangle has three!',tr:'Üçgenin üç kenarı var!',pic:'triangle',fill:'#fb8c00'},
  {t:'A heart is full of love!',tr:'Kalp sevgiyle dolu!',pic:'heart',fill:'#e53935'}]}
];

// Kısa hikâyeler (bu uygulama için yazıldı)
const STORIES=[
 {id:'fish',title:'The Little Fish',tr:'Küçük balık',cover:'fish',pages:[
  {pics:['fish'],t:'This is a little fish.',tr:'Bu küçük bir balık.'},
  {pics:['fish','sun'],t:'The fish sees the sun.',tr:'Balık güneşi görüyor.'},
  {pics:['boat'],t:'A big boat is on the water.',tr:'Suyun üstünde büyük bir tekne var.'},
  {pics:['fish','duck'],t:'The fish says hello to the duck.',tr:'Balık ördeğe merhaba diyor.'},
  {pics:['fish','star'],t:'Good night, little fish!',tr:'İyi geceler küçük balık!'}]},
 {id:'picnic',title:'Picnic Day',tr:'Piknik günü',cover:'cake',pages:[
  {pics:['cat','dog'],t:'Cat and dog go on a picnic.',tr:'Kedi ve köpek pikniğe gidiyor.'},
  {pics:['apple','banana'],t:'They have an apple and a banana.',tr:'Bir elma ve bir muzları var.'},
  {pics:['cake'],t:'Look! A big cake!',tr:'Bak! Kocaman bir pasta!'},
  {pics:['bee'],t:'Oh no! A bee!',tr:'Eyvah! Bir arı!'},
  {pics:['cat','dog'],t:'They run home and laugh.',tr:'Eve koşup gülüyorlar.'}]},
 {id:'rainbow',title:'After the Rain',tr:'Yağmurdan sonra',cover:'rainbow',pages:[
  {pics:['bird','tree'],t:'The bird is in the tree.',tr:'Kuş ağaçta.'},
  {pics:['rainbow'],t:'Look up! A rainbow!',tr:'Yukarı bak! Bir gökkuşağı!'},
  {pics:['flower'],t:'The flower is happy.',tr:'Çiçek mutlu.'},
  {pics:['snail','frog'],t:'The snail and the frog say: wow!',tr:'Salyangoz ve kurbağa: vay! diyor.'}]},
 {id:'shapes',title:'My Shape House',tr:'Şekilli evim',cover:'house',pages:[
  {pics:['house'],t:'This is my house.',tr:'Bu benim evim.'},
  {pics:['triangle'],t:'The roof is a triangle.',tr:'Çatı bir üçgen.'},
  {pics:['square'],t:'The window is a square.',tr:'Pencere bir kare.'},
  {pics:['rectangle'],t:'The door is a rectangle.',tr:'Kapı bir dikdörtgen.'},
  {pics:['sun','circle'],t:'The sun is a circle!',tr:'Güneş bir daire!'}]}
];

// Çizgi çalışması desenleri (yazıya hazırlık) - 300x300 alanında
const LINES=[
 {id:'line',en:'line',tr:'Düz çizgi',d:'M40 150H260'},
 {id:'zigzag',en:'zigzag',tr:'Zikzak',d:'M30 190L70 110L110 190L150 110L190 190L230 110L270 190'},
 {id:'wave',en:'wave',tr:'Dalga',d:'M30 150Q60 80 90 150T150 150T210 150T270 150'},
 {id:'circle',en:'circle',tr:'Daire',d:C(150,150,95)},
 {id:'square',en:'square',tr:'Kare',d:'M70 70H230V230H70Z'},
 {id:'spiral',en:'spiral',tr:'Sarmal',d:(()=>{let d='';for(let i=0;i<=200;i++){const a=i/200*Math.PI*5.5,r=8+i*.5;d+=(i?'L':'M')+f1(150+r*Math.cos(a))+' '+f1(150+r*Math.sin(a))}return d})()},
 {id:'loops',en:'loops',tr:'Halkalar',d:(()=>{let d='';for(let i=0;i<=240;i++){const t=i/240,a=t*Math.PI*8;d+=(i?'L':'M')+f1(40+t*220+22*Math.cos(a+Math.PI))+' '+f1(160+40*Math.sin(a+Math.PI/2)*-1)}return d})()},
 {id:'stairs',en:'steps',tr:'Merdiven',d:'M40 250V200H90V150H140V100H190V50H240'}
];

// Renk karıştırma
const MIX_BASE=[{en:'red',tr:'kırmızı',c:'#e53935'},{en:'yellow',tr:'sarı',c:'#fdd835'},{en:'blue',tr:'mavi',c:'#1e88e5'},{en:'white',tr:'beyaz',c:'#ffffff'}];
const MIX={'red+yellow':{en:'orange',tr:'turuncu',c:'#fb8c00'},'blue+red':{en:'purple',tr:'mor',c:'#8e24aa'},'blue+yellow':{en:'green',tr:'yeşil',c:'#43a047'},'red+white':{en:'pink',tr:'pembe',c:'#f48fb1'},'blue+white':{en:'light blue',tr:'açık mavi',c:'#90caf9'},'white+yellow':{en:'light yellow',tr:'açık sarı',c:'#fff59d'}};

// Çizim ipuçları (atölye)
const TIPS=[
 {t:'Her şey şekillerden yapılır',d:'Kedi bir daire ve iki üçgen kulaktır. Önce büyük şekli çiz, sonra küçükleri ekle.',pic:'cat'},
 {t:'Önce büyük, sonra küçük',d:'Önce gövdeyi çiz, en son göz ve bıyık gibi küçük detayları ekle.',pic:'owl'},
 {t:'Açıktan koyuya boya',d:'Önce açık rengi sür; koyu renk istersen üstüne ekle. Ters yaparsan açık renk görünmez.',pic:'sun'},
 {t:'Ayna gibi çiz',d:'Kelebek ve yüz iki tarafta aynıdır. Atölyedeki ayna modunu dene!',pic:'bee'},
 {t:'Renkleri karıştır',d:'Kırmızı ve sarı turuncu yapar. Mavi ve sarı yeşil yapar. Renk karıştırma oyununda dene.',pic:'flower'}
];

// Hazır gösterimler için doğal renkler (çocuk boyamadıysa kullanılır)
const R_='#e53935',O_='#fb8c00',Y_='#fdd835',G_='#43a047',B_='#1e88e5',P_='#8e24aa',K_='#f06292',N_='#8d5a3b';
const NAT={
 cat:{head:O_,body:O_,earL:O_,earR:O_,tail:O_},dog:{head:N_,snout:Y_,earL:N_,earR:N_,tongue:K_},fish:{body:B_,tail:O_,fin:O_},bird:{body:R_,wing:O_,beak:Y_,tail:R_},
 duck:{body:Y_,head:Y_,wing:O_,beak:O_},frog:{body:G_,eyeL:G_,eyeR:G_,belly:Y_},bee:{body:Y_,s1:N_,s2:N_,head:Y_,wingL:B_,wingR:B_},snail:{body:G_,shell:O_},
 turtle:{shell:G_,head:Y_,legs:Y_},owl:{body:N_,belly:Y_,earL:N_,earR:N_,eyeL:Y_,eyeR:Y_,beak:O_},
 apple:{body:R_,leaf:G_,stem:N_},banana:{body:Y_,tip:N_},cherry:{c1:R_,c2:R_,leaf:G_},pear:{body:G_,leaf:G_,stem:N_},strawberry:{body:R_,leaves:G_},
 carrot:{body:O_,leaves:G_},grapes:{g:P_,leaf:G_},watermelon:{rind:G_,flesh:R_},icecream:{cone:O_,scoop:K_,cherry:R_},cake:{base:K_,icing:Y_,candle:B_,flame:O_},
 sun:{face:Y_,rays:O_},car:{body:R_,roof:R_,win:B_,w1:N_,w2:N_},house:{wall:Y_,roof:R_,door:N_,win1:B_,win2:B_,chim:N_},tree:{trunk:N_,top:G_},
 flower:{petals:K_,mid:Y_,stem:G_,leaf:G_},ball:{ball:R_,v:Y_,h:B_},boat:{hull:N_,sail:R_,sail2:Y_},star:{star:Y_},
 rainbow:{a1:R_,a2:Y_,a3:G_,a4:B_,cl1:'#ffffff',cl2:'#ffffff'},balloon:{bal:R_,knot:R_},
 circle:{shape:B_},square:{shape:G_},triangle:{shape:O_},rectangle:{shape:P_},heart:{shape:R_},oval:{shape:K_},diamond:{shape:Y_},hexagon:{shape:'#26a69a'}
};

// ---- Avatarlar (bu uygulama için çizildi) ----
const ST='stroke="#1d2a6b" stroke-width="7" stroke-linejoin="round"';
const AF=(y=160,ch=true)=>`<circle cx="125" cy="${y}" r="10" fill="#1d2a6b"/><circle cx="175" cy="${y}" r="10" fill="#1d2a6b"/><circle cx="128" cy="${y-3}" r="3" fill="#fff"/><circle cx="178" cy="${y-3}" r="3" fill="#fff"/><path d="M130 ${y+30}q20 16 40 0" fill="none" stroke="#1d2a6b" stroke-width="7" stroke-linecap="round"/>`+(ch?`<circle cx="100" cy="${y+22}" r="11" fill="#ff8a80" opacity=".55"/><circle cx="200" cy="${y+22}" r="11" fill="#ff8a80" opacity=".55"/>`:'');
const ring=(cx,cy,R,r,n,fill)=>{let s='';for(let i=0;i<n;i++){const a=i*2*Math.PI/n;s+=`<circle cx="${f1(cx+R*Math.cos(a))}" cy="${f1(cy+R*Math.sin(a))}" r="${r}" fill="${fill}" ${ST}/>`}return s};
const AVATARS=[
 {id:'lion',tr:'Aslan',en:'lion',svg:ring(150,160,92,40,12,'#fb8c00')+`<circle cx="150" cy="160" r="88" fill="#fb8c00"/><circle cx="150" cy="162" r="80" fill="#fdd835" ${ST}/>`+AF(150)+`<path d="M140 172h20l-10 10Z" fill="#8d5a3b"/>`},
 {id:'bear',tr:'Ayı',en:'bear',svg:`<circle cx="78" cy="82" r="36" fill="#8d5a3b" ${ST}/><circle cx="222" cy="82" r="36" fill="#8d5a3b" ${ST}/><circle cx="78" cy="82" r="16" fill="#d7a77a"/><circle cx="222" cy="82" r="16" fill="#d7a77a"/><circle cx="150" cy="165" r="102" fill="#8d5a3b" ${ST}/><ellipse cx="150" cy="205" rx="48" ry="36" fill="#d7a77a"/>`+AF(145,false)+`<ellipse cx="150" cy="188" rx="15" ry="10" fill="#1d2a6b"/>`},
 {id:'bunny',tr:'Tavşan',en:'bunny',svg:`<ellipse cx="112" cy="72" rx="26" ry="66" fill="#f5f5f5" ${ST}/><ellipse cx="188" cy="72" rx="26" ry="66" fill="#f5f5f5" ${ST}/><ellipse cx="112" cy="78" rx="10" ry="44" fill="#f8bbd0"/><ellipse cx="188" cy="78" rx="10" ry="44" fill="#f8bbd0"/><circle cx="150" cy="182" r="96" fill="#f5f5f5" ${ST}/>`+AF(172)+`<ellipse cx="150" cy="190" rx="10" ry="7" fill="#f06292"/>`},
 {id:'panda',tr:'Panda',en:'panda',svg:`<circle cx="80" cy="86" r="34" fill="#263238" ${ST}/><circle cx="220" cy="86" r="34" fill="#263238" ${ST}/><circle cx="150" cy="165" r="102" fill="#fff" ${ST}/><ellipse cx="118" cy="155" rx="26" ry="32" fill="#263238" transform="rotate(-25 118 155)"/><ellipse cx="182" cy="155" rx="26" ry="32" fill="#263238" transform="rotate(25 182 155)"/><circle cx="122" cy="152" r="9" fill="#fff"/><circle cx="178" cy="152" r="9" fill="#fff"/><ellipse cx="150" cy="190" rx="14" ry="9" fill="#263238"/><path d="M134 208q16 14 32 0" fill="none" stroke="#263238" stroke-width="7" stroke-linecap="round"/>`},
 {id:'fox',tr:'Tilki',en:'fox',svg:`<path d="M62 120L82 30 140 86Z" fill="#fb8c00" ${ST}/><path d="M238 120L218 30 160 86Z" fill="#fb8c00" ${ST}/><path d="M150 268C80 240 46 170 62 110 90 72 210 72 238 110 254 170 220 240 150 268Z" fill="#fb8c00" ${ST}/><path d="M150 266C112 250 86 216 84 186 110 182 136 200 150 214 164 200 190 182 216 186 214 216 188 250 150 266Z" fill="#fff"/>`+AF(150,false)+`<ellipse cx="150" cy="222" rx="13" ry="9" fill="#1d2a6b"/>`},
 {id:'penguin',tr:'Penguen',en:'penguin',svg:`<circle cx="150" cy="160" r="110" fill="#37474f" ${ST}/><path d="M150 96C214 96 236 150 222 200 206 250 94 250 78 200 64 150 86 96 150 96Z" fill="#fff"/>`+AF(160,true)+`<path d="M132 182H168L150 204Z" fill="#fb8c00" ${ST}/>`},
 {id:'robot',tr:'Robot',en:'robot',svg:`<path d="M150 40V76" stroke="#1d2a6b" stroke-width="7"/><circle cx="150" cy="36" r="14" fill="#ff5a4e" ${ST}/><rect x="52" y="76" width="196" height="176" rx="34" fill="#90a4ae" ${ST}/><rect x="40" y="140" width="16" height="50" rx="6" fill="#607d8b" ${ST}/><rect x="244" y="140" width="16" height="50" rx="6" fill="#607d8b" ${ST}/><rect x="88" y="118" width="46" height="40" rx="10" fill="#4dd0e1" ${ST}/><rect x="166" y="118" width="46" height="40" rx="10" fill="#4dd0e1" ${ST}/><circle cx="111" cy="138" r="8" fill="#1d2a6b"/><circle cx="189" cy="138" r="8" fill="#1d2a6b"/><rect x="104" y="190" width="92" height="30" rx="10" fill="#fff" ${ST}/><path d="M127 190v30M150 190v30M173 190v30" stroke="#1d2a6b" stroke-width="5"/>`},
 {id:'dino',tr:'Dinozor',en:'dinosaur',svg:`<path d="M90 82L108 40 126 74 150 30 174 74 192 40 210 82Z" fill="#fb8c00" ${ST}/><ellipse cx="150" cy="168" rx="108" ry="96" fill="#66bb6a" ${ST}/><ellipse cx="150" cy="212" rx="64" ry="34" fill="#a5d6a7"/>`+AF(150,true)+`<circle cx="136" cy="206" r="5" fill="#1d2a6b"/><circle cx="164" cy="206" r="5" fill="#1d2a6b"/>`},
 {id:'unicorn',tr:'Tek boynuz',en:'unicorn',svg:`<path d="M150 18L170 92H130Z" fill="#fdd835" ${ST}/><path d="M138 70l24-8M136 50l20-7" stroke="#1d2a6b" stroke-width="4"/><path d="M84 110L88 54 126 92Z" fill="#fff" ${ST}/><path d="M216 110L212 54 174 92Z" fill="#fff" ${ST}/><circle cx="150" cy="170" r="98" fill="#fff" ${ST}/><path d="M224 104C262 128 262 190 244 232 232 200 226 170 214 150 230 140 236 122 224 104Z" fill="#ce93d8" ${ST}/><path d="M188 80C220 76 240 92 232 116 212 108 196 104 182 100Z" fill="#f48fb1" ${ST}/>`+AF(160)},
 {id:'prince',tr:'Prens',en:'prince',svg:`<circle cx="62" cy="176" r="18" fill="#ffcc9e" ${ST}/><circle cx="238" cy="176" r="18" fill="#ffcc9e" ${ST}/><circle cx="150" cy="172" r="92" fill="#ffd8b0" ${ST}/><path d="M60 164C54 104 96 74 150 74S246 104 240 164C222 132 196 120 168 120 156 132 132 136 110 126 90 132 70 146 60 164Z" fill="#5d4037" ${ST}/><path d="M92 96L86 30 120 64 150 20 180 64 214 30 208 96Z" fill="#fdd835" ${ST}/><circle cx="150" cy="58" r="9" fill="#e53935"/><circle cx="108" cy="78" r="6" fill="#1e88e5"/><circle cx="192" cy="78" r="6" fill="#1e88e5"/>`+AF(178)},
 {id:'princess',tr:'Prenses',en:'princess',svg:`<path d="M150 64C64 64 38 134 42 212 44 258 58 284 92 286H208C242 284 256 258 258 212 262 134 236 64 150 64Z" fill="#a1662f" ${ST}/><circle cx="150" cy="176" r="84" fill="#ffd8b0" ${ST}/><path d="M68 160C70 104 106 82 150 82S230 104 232 160C210 130 186 118 160 124 140 112 108 118 68 160Z" fill="#a1662f" ${ST}/><path d="M100 96L110 56 130 82 150 40 170 82 190 56 200 96Z" fill="#f48fb1" ${ST}/><circle cx="150" cy="70" r="9" fill="#4fc3f7" stroke="#1d2a6b" stroke-width="4"/>`+AF(182)+`<path d="M110 166l-8-6M120 162l-3-8M190 166l8-6M180 162l3-8" stroke="#1d2a6b" stroke-width="4" stroke-linecap="round"/>`},
 {id:'astro',tr:'Astronot',en:'astronaut',svg:`<circle cx="150" cy="156" r="116" fill="#eceff1" ${ST}/><circle cx="150" cy="160" r="84" fill="#1e3a8a" ${ST}/><circle cx="150" cy="166" r="66" fill="#f1c27d"/><path d="M90 140C100 96 200 96 210 140 186 126 120 118 90 140Z" fill="#5d4037"/>`+AF(168,true)+`<path d="M200 104q14 8 18 24" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/><circle cx="48" cy="60" r="6" fill="#fdd835"/><circle cx="260" cy="250" r="5" fill="#fdd835"/>`},
 {id:'chick',tr:'Civciv',en:'chick',svg:`<path d="M140 52C140 30 160 30 158 54M150 50C160 34 176 40 166 58" fill="none" stroke="#1d2a6b" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="166" r="106" fill="#fdd835" ${ST}/><path d="M60 190C30 170 40 140 62 150M240 190C270 170 260 140 238 150" fill="#fbc02d" ${ST}/>`+AF(150,true)+`<path d="M134 168H166L150 186Z" fill="#fb8c00" ${ST}/>`}
];

// ---- Birlikte konuş: Türkçe harflerle yaklaşık okunuşlar ----
const PRON={cat:'ket',dog:'dog',fish:'fiş',bird:'börd',duck:'dak',frog:'frog',bee:'bii',snail:'sneyl',turtle:'törtıl',owl:'aul',apple:'epıl',banana:'bınena',cherry:'çeri',pear:'per',strawberry:'stroberi',carrot:'kerıt',grapes:'greyps',watermelon:'votırmelın','ice cream':'ays krim',cake:'keyk',sun:'san',car:'kar',house:'haus',tree:'trii',flower:'flavır',ball:'bol',boat:'bout',star:'star',rainbow:'reynbou',balloon:'bılun',circle:'sörkıl',square:'skuer',triangle:'trayengıl',rectangle:'rektengıl',heart:'hart',oval:'ouvıl',diamond:'dayımınd',hexagon:'heksıgın',red:'red',orange:'orınc',yellow:'yelou',green:'griin',blue:'bluu',purple:'pörpıl',pink:'pink',brown:'braun'};
// {w}=kelime, {p}=okunuş, {t}=Türkçesi; {c}/{cp}/{ct}=renk
const TALK=[
 {en:'What is this?',pr:'Vat iz dis?',tr:'Bu ne?',when:'Markette ya da parkta bir şeyi gösterirken'},
 {en:'Where is the {w}?',pr:'Ver iz dı {p}?',tr:'{T} nerede?',when:'Resimli kitaba bakarken'},
 {en:'What color is it?',pr:'Vat kalır iz it?',tr:'Bu ne renk?',when:'Oyuncakları toplarken'},
 {en:'Can you find something {c}?',pr:'Ken yu faynd samting {cp}?',tr:'{Ct} bir şey bulabilir misin?',when:'Evde dolaşırken'},
 {en:'What does the {w} say?',pr:'Vat daz dı {p} sey?',tr:'{T} ne der?',when:'Hayvan resimlerine bakarken',animal:true},
 {en:"Let's count! One, two, three!",pr:'Lets kaunt! Van, tu, tri!',tr:'Hadi sayalım! Bir, iki, üç!',when:'Merdiven çıkarken'},
 {en:'Good job!',pr:'Gud cab!',tr:'Aferin!',when:'Her başarısında'},
 {en:'I love you!',pr:'Ay lav yu!',tr:'Seni seviyorum!',when:'Uyumadan önce'},
 {en:'Show me the {w}!',pr:'Şou mii dı {p}!',tr:'Bana {t} göster!',when:'Oyuncaklarla oynarken'}
];
// Süre dolunca verilen ekran dışı görevler
const MISSIONS=[
 {t:'Evde 3 kırmızı şey bul ve her birine "red" de!',en:'Find three red things!'},
 {t:'Evde yuvarlak bir şey bul: "circle"!',en:'Find something round!'},
 {t:'Bir hayvan taklidi yap, İngilizce adını söyle!',en:'Be an animal!'},
 {t:'İngilizce 5\'e kadar sayarak zıpla: one, two, three, four, five!',en:'Count and jump!'},
 {t:'Kağıda bir güneş çiz ve sarıya boya: "yellow sun"!',en:'Draw a yellow sun!'},
 {t:'Annene ya da babana İngilizce "I love you" de!',en:'Say I love you!'},
 {t:'Mutfakta bir meyve bul ve İngilizce adını söyle!',en:'Find a fruit!'},
 {t:'Mavi bir şey bul ve "blue" de!',en:'Find something blue!'}
];
// Aile ve Sosyal Hizmetler Bakanlığı önerisi (4-6 yaş); 3 ve 7 yaş uygulamanın varsayılanı
const AGE_LIMIT={3:30,4:40,5:50,6:60,7:60};

// ---- Ailem & sofra teması (Türk ailesi) ----
THEMES.push({id:'family',tr:'Ailem',en:'Family'});
const SKIN='#f1c27d';
PICS.push(
 {id:'mom',th:'family',en:'mom',tr:'anne',main:'shirt',nc:true,svg:R('hair','M72 170C58 80 108 46 150 46 192 46 242 80 228 170 226 236 206 262 196 262H104C94 262 74 236 72 170Z')+R('shirt','M60 298C60 236 240 236 240 298Z')+`<circle class="r" data-k="face" cx="150" cy="142" r="64"/>`+R('fringe','M88 128C92 80 208 80 212 128 186 108 114 108 88 128Z')+K(eye(128,146)+eye(172,146))+L('M132 172q18 14 36 0')},
 {id:'dad',th:'family',en:'dad',tr:'baba',main:'shirt',nc:true,svg:R('shirt','M60 298C60 236 240 236 240 298Z')+R('tie','M140 238H160L156 262 150 292 144 262Z')+`<circle class="r" data-k="earL" cx="88" cy="146" r="14"/><circle class="r" data-k="earR" cx="212" cy="146" r="14"/><circle class="r" data-k="face" cx="150" cy="140" r="64"/>`+R('hair','M86 124C84 66 216 66 214 124 196 98 104 98 86 124Z')+R('mus','M122 172q14-12 28-2q14-10 28 2q-14 10-28 2q-14 8-28-2Z')+K(eye(128,144)+eye(172,144))+L('M134 190q16 10 32 0',4)},
 {id:'grandma',th:'family',en:'grandma',tr:'büyükanne',main:'scarf',nc:true,note:'Anneanne de babaanne de İngilizcede "grandma".',svg:R('coat','M56 298C56 232 244 232 244 298Z')+R('scarf','M66 168C60 70 120 44 150 44 180 44 240 70 234 168 232 220 206 250 150 252 94 250 68 220 66 168Z')+`<circle class="r" data-k="face" cx="150" cy="150" r="58"/>`+R('knot','M134 250L150 272 166 250Z')+L(C(127,148,16)+C(173,148,16)+'M143 148h14',4)+K(eye(127,148,5)+eye(173,148,5))+L('M132 178q18 14 36 0',4)},
 {id:'grandpa',th:'family',en:'grandpa',tr:'dede',main:'coat',nc:true,note:'Dede İngilizcede "grandpa".',svg:R('coat','M56 298C56 232 244 232 244 298Z')+`<circle class="r" data-k="earL" cx="88" cy="150" r="14"/><circle class="r" data-k="earR" cx="212" cy="150" r="14"/><circle class="r" data-k="face" cx="150" cy="146" r="62"/>`+R('hairL','M92 118C80 140 84 162 94 170 98 142 106 126 114 116Z')+R('hairR','M208 118C220 140 216 162 206 170 202 142 194 126 186 116Z')+R('mus','M118 180q16-14 32-2q16-12 32 2q-16 12-32 2q-16 10-32-2Z')+L(C(127,144,15)+C(173,144,15)+'M142 144h16',4)+K(eye(127,144,5)+eye(173,144,5))+L('M136 202q14 8 28 0',4)},
 {id:'baby',th:'family',en:'baby',tr:'bebek',main:'body',nc:true,svg:R('body','M84 298C84 240 216 240 216 298Z')+`<circle class="r" data-k="earL" cx="70" cy="152" r="18"/><circle class="r" data-k="earR" cx="230" cy="152" r="18"/><circle class="r" data-k="face" cx="150" cy="150" r="84"/>`+R('bib','M108 232C108 266 192 266 192 232Z')+L('M150 68q-18-10-10-26q14-6 16 8',5)+K(eye(122,150,8)+eye(178,150,8))+L('M138 188q12 12 24 0',5)},
 {id:'bread',th:'family',en:'bread',tr:'ekmek',main:'crust',svg:`<rect class="r" data-k="board" x="20" y="222" width="260" height="34" rx="12"/>`+R('crust','M34 206C30 128 92 96 150 96 208 96 270 128 266 206 264 234 36 234 34 206Z')+L('M96 132l22 32M140 122l22 32M184 128l22 32',5)},
 {id:'tea',th:'family',en:'tea',tr:'çay',main:'tea',nc:true,svg:`<ellipse class="r" data-k="saucer" cx="150" cy="252" rx="104" ry="22"/>`+R('glass','M106 74C96 126 128 150 116 200 112 238 188 238 184 200 172 150 204 126 194 74Z')+R('tea','M113 118C113 142 130 158 121 200 119 226 181 226 179 200 170 158 187 142 187 118Z')+L('M206 52L172 206',5)+L('M128 52q-10-14 0-26M158 52q-10-14 0-26',4)},
 {id:'cheese',th:'family',en:'cheese',tr:'peynir',main:'top',svg:R('side','M40 236V196H262V236Z')+R('top','M40 196L232 112 262 196Z')+L(C(98,218,9)+C(168,214,12)+C(226,222,7)+C(200,170,10)+C(150,182,8),4)},
 {id:'olive',th:'family',en:'olive',tr:'zeytin',main:'o1',svg:L('M40 90C110 60 190 70 260 120',6)+R('leaf1','M90 76C110 40 150 40 160 54 140 78 112 86 90 76Z')+R('leaf2','M190 92C220 70 256 76 262 92 240 108 210 108 190 92Z')+L('M126 112L122 82M196 132L204 104',5)+`<ellipse class="r" data-k="o1" cx="120" cy="170" rx="44" ry="58" transform="rotate(-15 120 170)"/><ellipse class="r" data-k="o2" cx="200" cy="190" rx="44" ry="58" transform="rotate(12 200 190)"/>`},
 {id:'egg',th:'family',en:'egg',tr:'yumurta',main:'yolk',svg:R('white','M60 160C40 100 110 60 160 76 220 60 270 120 250 180 240 240 170 260 120 244 70 240 50 210 60 160Z')+`<circle class="r" data-k="yolk" cx="150" cy="160" r="46"/>`+K(eye(136,152,5)+eye(164,152,5))+L('M138 172q12 10 24 0',4)}
);
Object.assign(NAT,{
 mom:{hair:'#5d4037',fringe:'#5d4037',face:SKIN,shirt:K_},dad:{hair:'#3e2723',mus:'#3e2723',face:SKIN,earL:SKIN,earR:SKIN,shirt:B_,tie:R_},
 grandma:{scarf:'#ce93d8',knot:'#ce93d8',face:SKIN,coat:G_},grandpa:{face:SKIN,earL:SKIN,earR:SKIN,hairL:'#e0e0e0',hairR:'#e0e0e0',mus:'#e0e0e0',coat:N_},
 baby:{face:'#f8d5b0',earL:'#f8d5b0',earR:'#f8d5b0',body:Y_,bib:'#ffffff'},bread:{crust:'#d7a15a',board:N_},tea:{tea:'#b5361b',glass:'#e3f2fd',saucer:R_},
 cheese:{top:Y_,side:'#fbc02d'},olive:{o1:G_,o2:'#556b2f',leaf1:G_,leaf2:G_},egg:{white:'#ffffff',yolk:Y_}
});
Object.assign(PART,{hair:['hair','saç'],fringe:['hair','perçem'],shirt:['shirt','gömlek'],tie:['tie','kravat'],mus:['moustache','bıyık'],scarf:['scarf','başörtüsü'],coat:['coat','hırka'],hairL:['hair','saç'],hairR:['hair','saç'],bib:['bib','mama önlüğü'],crust:['bread','ekmek'],board:['board','tahta'],glass:['glass','bardak'],saucer:['saucer','tabak'],side:['side','yan'],o1:['olive','zeytin'],o2:['olive','zeytin'],leaf1:['leaf','yaprak'],leaf2:['leaf','yaprak'],white:['egg white','yumurta akı'],yolk:['yolk','yumurta sarısı'],knot:['knot','düğüm']});
Object.assign(PRON,{mom:'mam',dad:'ded',grandma:'grenma',grandpa:'grenpa',baby:'beybi',bread:'bred',tea:'tii',cheese:'çiiz',olive:'olıv',egg:'eg'});
STEP_PICS.push('mom','grandma','tea');
SONGS.push({id:'family',title:'My Family',tr:'Ailem şarkısı',pic:'grandma',lines:[
 {t:'This is my mom. I love my mom!',tr:'Bu benim annem. Annemi seviyorum!',pic:'mom'},
 {t:'This is my dad. I love my dad!',tr:'Bu benim babam. Babamı seviyorum!',pic:'dad'},
 {t:'Grandma, grandma, give me a hug!',tr:'Büyükanne, bana sarıl!',pic:'grandma'},
 {t:'Grandpa, grandpa, let\'s play!',tr:'Dede, hadi oynayalım!',pic:'grandpa'},
 {t:'And the baby says: goo goo!',tr:'Bebek de agu agu diyor!',pic:'baby'}]});
STORIES.push(
 {id:'bayram',title:'A Special Day',tr:'Bayram günü',cover:'grandma',pages:[
  {pics:['house'],t:'Today is a special day!',tr:'Bugün bayram!'},
  {pics:['grandma','grandpa'],t:'We visit grandma and grandpa.',tr:'Büyükannemi ve dedemi ziyaret ediyoruz.'},
  {pics:['grandma'],t:'Grandma gives me a big hug.',tr:'Büyükannem bana kocaman sarılıyor.'},
  {pics:['tea','cake'],t:'We drink tea and eat cake.',tr:'Çay içip pasta yiyoruz.'},
  {pics:['mom','dad'],t:'I love my family!',tr:'Ailemi seviyorum!'}]},
 {id:'breakfast',title:'Breakfast Time',tr:'Kahvaltı vakti',cover:'egg',pages:[
  {pics:['sun'],t:'Good morning! It is breakfast time.',tr:'Günaydın! Kahvaltı vakti.'},
  {pics:['bread','cheese'],t:'I see bread and cheese.',tr:'Ekmek ve peynir görüyorum.'},
  {pics:['olive','egg'],t:'Olives and an egg. Yum!',tr:'Zeytin ve yumurta. Nefis!'},
  {pics:['tea'],t:'Dad drinks tea.',tr:'Babam çay içiyor.'},
  {pics:['baby'],t:'The baby is happy too!',tr:'Bebek de çok mutlu!'}]}
);
TALK.push(
 {en:'Good morning!',pr:'Gud morning!',tr:'Günaydın!',when:'Sabah uyanınca'},
 {en:'Thank you, grandma!',pr:'Tenk yu, grenma!',tr:'Teşekkürler büyükanne!',when:'Büyükanne ya da dede ziyaretinde'}
);
MISSIONS.push({t:'Büyükanneni ya da dedeni ara, "I love you, grandma!" de!',en:'Call grandma!'});
// ---- Sprint 10 · içerik dengesi: 4 şarkı, 4 dinleme hikâyesi, 9 konuşma kartı (yalnız metin; telefon sesiyle okunur) ----
SONGS.push(
 {id:'goodnight',title:'Good Night Song',tr:'İyi geceler şarkısı',pic:'moon',lines:[
  {t:'The moon is up, up, up!',tr:'Ay yukarıda!',pic:'moon',fill:'#fdd835'},
  {t:'The stars say: twinkle, twinkle!',tr:'Yıldızlar parıl parıl!',pic:'star',fill:'#fdd835'},
  {t:'The owl says: hoo, good night!',tr:'Baykuş: hu, iyi geceler!',pic:'owl',fill:'#8d5a3b'},
  {t:'Close your eyes and go to bed.',tr:'Gözlerini kapat, yatağa git.',pic:'bed',fill:'#7e57c2'},
  {t:'Good night, good night, sleep tight!',tr:'İyi geceler, tatlı uykular!',pic:'heart',fill:'#e53935'}]},
 {id:'weather',title:'Weather Song',tr:'Hava durumu şarkısı',pic:'cloud',lines:[
  {t:'Sunny, sunny, hello sun!',tr:'Güneşli, merhaba güneş!',pic:'sun',fill:'#fdd835'},
  {t:'Cloudy, cloudy, here comes a cloud!',tr:'Bulutlu, işte bir bulut!',pic:'cloud',fill:'#90a4ae'},
  {t:'Rainy, rainy, drip, drop, drip!',tr:'Yağmurlu, damla damla!',pic:'rain',fill:'#1e88e5'},
  {t:'Open the umbrella, one, two, three!',tr:'Şemsiyeyi aç, bir, iki, üç!',pic:'umbrella',fill:'#e53935'},
  {t:'Look! A rainbow for you and me!',tr:'Bak! Senin ve benim için gökkuşağı!',pic:'rainbow'}]},
 {id:'wheels',title:'Go, Go, Go!',tr:'Hadi gidelim şarkısı',pic:'bus',lines:[
  {t:'The car goes beep, beep, beep!',tr:'Araba düt düt yapar!',pic:'car',fill:'#e53935'},
  {t:'The bus goes round and round!',tr:'Otobüs döne döne gider!',pic:'bus',fill:'#fdd835'},
  {t:'The train goes choo, choo, choo!',tr:'Tren çuf çuf yapar!',pic:'train',fill:'#43a047'},
  {t:'The boat goes on the water!',tr:'Tekne suyun üstünde gider!',pic:'boat',fill:'#1e88e5'},
  {t:'The plane goes up in the sky!',tr:'Uçak gökyüzüne çıkar!',pic:'plane',fill:'#90a4ae'}]},
 {id:'fruits',title:'Fruit Salad',tr:'Meyve salatası şarkısı',pic:'apple',lines:[
  {t:'An apple, red and round!',tr:'Kırmızı, yuvarlak bir elma!',pic:'apple',fill:'#e53935'},
  {t:'A banana, long and yellow!',tr:'Uzun, sarı bir muz!',pic:'banana',fill:'#fdd835'},
  {t:'Grapes, grapes, so many grapes!',tr:'Üzüm, ne çok üzüm!',pic:'grapes',fill:'#7e57c2'},
  {t:'A strawberry, sweet and red!',tr:'Tatlı, kırmızı bir çilek!',pic:'strawberry',fill:'#e53935'},
  {t:'Mix them all! Yum, yum, yum!',tr:'Hepsini karıştır! Nefis!',pic:'heart'}]}
);
STORIES.push(
 {id:'rainyday',title:'A Rainy Day',tr:'Yağmurlu bir gün',cover:'umbrella',pages:[
  {pics:['cloud'],t:'Look at the sky. A big gray cloud!',tr:'Gökyüzüne bak. Kocaman gri bir bulut!'},
  {pics:['rain'],t:'Drip, drop! It is raining.',tr:'Damla damla! Yağmur yağıyor.'},
  {pics:['umbrella'],t:'I open my red umbrella.',tr:'Kırmızı şemsiyemi açıyorum.'},
  {pics:['frog'],t:'The frog jumps in the rain. Splash!',tr:'Kurbağa yağmurda zıplıyor. Şap!'},
  {pics:['rainbow','sun'],t:'The sun is back. Hello, rainbow!',tr:'Güneş geri geldi. Merhaba gökkuşağı!'}]},
 {id:'kite',title:'The Lost Kite',tr:'Kaybolan uçurtma',cover:'kite',pages:[
  {pics:['kite'],t:'I have a kite. It flies up high.',tr:'Bir uçurtmam var. Yükseklere uçuyor.'},
  {pics:['kite','tree'],t:'Oh no! The kite is in the tree.',tr:'Eyvah! Uçurtma ağaca takıldı.'},
  {pics:['bird'],t:'A little bird comes to help.',tr:'Küçük bir kuş yardıma geliyor.'},
  {pics:['bird','kite'],t:'Pull, pull! The kite is free!',tr:'Çek, çek! Uçurtma kurtuldu!'},
  {pics:['heart'],t:'Thank you, little bird!',tr:'Teşekkürler küçük kuş!'}]},
 {id:'farm',title:'At the Farm',tr:'Çiftlikte',cover:'cow',pages:[
  {pics:['house','tree'],t:'Welcome to the farm!',tr:'Çiftliğe hoş geldin!'},
  {pics:['cow'],t:'The cow says moo. She gives us milk.',tr:'İnek möö der. Bize süt verir.'},
  {pics:['sheep'],t:'The sheep is soft and white.',tr:'Koyun yumuşacık ve beyaz.'},
  {pics:['pig','horse'],t:'The pig is pink. The horse is tall.',tr:'Domuz pembe. At uzun boylu.'},
  {pics:['chick'],t:'And the little chick says: peep, peep!',tr:'Minik civciv de cik cik der!'}]},
 {id:'bathbed',title:'Bath and Bed',tr:'Banyo ve yatak',cover:'bed',pages:[
  {pics:['soap'],t:'It is bath time. Bubbles, bubbles!',tr:'Banyo zamanı. Köpük köpük!'},
  {pics:['towel'],t:'Dry, dry, with a soft towel.',tr:'Yumuşak havluyla kurulan.'},
  {pics:['toothbrush'],t:'Brush, brush, my little teeth.',tr:'Fırçala, fırçala minik dişlerini.'},
  {pics:['book'],t:'One more story, please!',tr:'Bir masal daha lütfen!'},
  {pics:['bed','moon'],t:'Good night! Sweet dreams!',tr:'İyi geceler! Tatlı rüyalar!'}]}
);
TALK.push(
 {en:'Please!',pr:'Pliiz!',tr:'Lütfen!',when:'Bir şey isterken'},
 {en:'Can I have some water, please?',pr:'Ken ay hev sam votır, pliiz?',tr:'Biraz su alabilir miyim lütfen?',when:'Sofrada'},
 {en:'Wash your hands!',pr:'Voş yor hends!',tr:'Ellerini yıka!',when:'Yemekten önce'},
 {en:'Time to brush your teeth!',pr:'Taym tu braş yor tiiz!',tr:'Diş fırçalama zamanı!',when:'Akşam banyoda'},
 {en:'Let\'s go outside!',pr:'Lets gou autsayd!',tr:'Hadi dışarı çıkalım!',when:'Parka giderken'},
 {en:'Put on your shoes!',pr:'Put on yor şuuz!',tr:'Ayakkabılarını giy!',when:'Kapıdan çıkarken'},
 {en:'Is it sunny or rainy?',pr:'İz it sanı or reyni?',tr:'Hava güneşli mi yağmurlu mu?',when:'Pencereden bakarken'},
 {en:'I am sorry.',pr:'Ay em sori.',tr:'Özür dilerim.',when:'Kardeşiyle küsüştüğünde'},
 {en:'Sweet dreams!',pr:'Suiit driims!',tr:'Tatlı rüyalar!',when:'Işıkları kapatırken'}
);

// ---- Ev avı görevleri ----
const HUNT_THINGS=[{en:'a toy',tr:'bir oyuncak'},{en:'a book',tr:'bir kitap'},{en:'a spoon',tr:'bir kaşık'},{en:'a shoe',tr:'bir ayakkabı'},{en:'a cup',tr:'bir bardak'},{en:'something soft',tr:'yumuşak bir şey'},{en:'a pillow',tr:'bir yastık'},{en:'a sock',tr:'bir çorap'}];
const NUMEN=['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];

// ================= MASAL MODU =================
// Telifsiz halk masalları (Grimm, Ezop, Keloğlan) ve bu uygulama için yazılmış hikâyeler.
// Çizimler bu uygulamaya özeldir; film/çizgi film uyarlamalarının görünümü kullanılmaz.
const TPICS=[
 {id:'redhood',en:'cape',tr:'pelerin',main:'hood',svg:R('hood','M150 30C90 30 60 90 62 150 64 210 40 270 30 290H270C260 270 236 210 238 150 240 90 210 30 150 30Z')+R('dress','M112 168L84 288H216L188 168Z')+`<circle class="r" data-k="face" cx="150" cy="122" r="46"/>`+R('hair','M106 112C110 80 190 80 194 112 172 98 128 98 106 112Z')+R('basket','M194 222H264L254 272H204Z')+L('M202 222q30-44 56 0',5)+K(eye(134,124,5)+eye(166,124,5))+L('M138 142q12 10 24 0',4)},
 {id:'wolf',en:'wolf',tr:'kurt',main:'head',svg:R('earL','M88 104L98 30 142 82Z')+R('earR','M212 104L202 30 158 82Z')+R('head','M150 64C210 64 240 110 236 160 232 220 196 252 150 252 104 252 68 220 64 160 60 110 90 64 150 64Z')+`<ellipse class="r" data-k="snout" cx="150" cy="204" rx="46" ry="34"/>`+K(eye(122,150,8)+eye(178,150,8)+'<ellipse cx="150" cy="186" rx="14" ry="9"/>')+L('M150 196v14M134 218q16 10 32 0',4)},
 {id:'hare',en:'rabbit',tr:'tavşan',main:'body',svg:`<ellipse class="r" data-k="earL" cx="118" cy="62" rx="20" ry="56" transform="rotate(-12 118 62)"/><ellipse class="r" data-k="earR" cx="176" cy="60" rx="20" ry="56" transform="rotate(14 176 60)"/><ellipse class="r" data-k="body" cx="160" cy="222" rx="76" ry="56"/><circle class="r" data-k="tail" cx="236" cy="226" r="18"/><circle class="r" data-k="head" cx="146" cy="138" r="52"/>`+K(eye(128,132,6)+eye(162,132,6)+'<ellipse cx="146" cy="152" rx="7" ry="5"/>')+L('M146 158q-8 8-16 4M146 158q8 8 16 4',4)},
 {id:'boy',en:'boy',tr:'erkek çocuk',main:'shirt',svg:R('shirt','M70 298C70 236 230 236 230 298Z')+`<circle class="r" data-k="earL" cx="94" cy="150" r="13"/><circle class="r" data-k="earR" cx="206" cy="150" r="13"/><circle class="r" data-k="face" cx="150" cy="146" r="58"/>`+R('hair','M92 136C86 80 214 80 208 136 196 110 178 102 150 104 124 102 104 110 92 136Z')+K(eye(130,148,6)+eye(170,148,6))+L('M134 172q16 12 32 0',4)},
 {id:'girl',en:'girl',tr:'kız çocuk',main:'dress',svg:`<circle class="r" data-k="braidL" cx="78" cy="160" r="24"/><circle class="r" data-k="braidR" cx="222" cy="160" r="24"/>`+R('dress','M96 298L116 228H184L204 298Z')+`<circle class="r" data-k="face" cx="150" cy="146" r="58"/>`+R('hair','M90 140C84 76 216 76 210 140 192 104 108 104 90 140Z')+L(C(78,160,6)+C(222,160,6),3)+K(eye(130,150,6)+eye(170,150,6))+L('M134 174q16 12 32 0',4)},
 {id:'candyhouse',en:'candy house',tr:'şeker ev',main:'wall',svg:R('roof','M40 140L150 40 260 140Z')+`<rect class="r" data-k="wall" x="66" y="136" width="168" height="126" rx="6"/><rect class="r" data-k="door" x="128" y="194" width="44" height="68" rx="20"/><circle class="r" data-k="win" cx="98" cy="176" r="18"/><circle class="r" data-k="lolly" cx="210" cy="176" r="18"/>`+L(C(110,110,8)+C(150,84,8)+C(190,110,8)+C(150,118,6),4)+L('M210 194v34M66 150h168M66 162h168',4)},
 {id:'keloglan',en:'Keloglan',tr:'Keloğlan',main:'vest',svg:R('shirt','M66 298C66 236 234 236 234 298Z')+R('vest','M96 246L118 298H90L76 262C84 252 90 248 96 246ZM204 246L182 298H210L224 262C216 252 210 248 204 246Z')+`<circle class="r" data-k="earL" cx="90" cy="146" r="15"/><circle class="r" data-k="earR" cx="210" cy="146" r="15"/><circle class="r" data-k="head" cx="150" cy="140" r="64"/>`+L('M146 76q-6-14 4-20M154 76q8-12 18-10',4)+K(eye(128,140,6)+eye(172,140,6))+L('M128 168q22 20 44 0',5)},
 {id:'ant',en:'ant',tr:'karınca',main:'body',svg:L('M110 200l-30 50M150 206v52M196 200l30 50M110 180l-40-10M196 180l40-10M90 112q-20-40-40-44M112 104q0-44 16-58',5)+`<circle class="r" data-k="head" cx="100" cy="140" r="38"/><ellipse class="r" data-k="mid" cx="152" cy="178" rx="30" ry="26"/><ellipse class="r" data-k="body" cx="218" cy="190" rx="52" ry="40"/>`+K(eye(90,134,6))+L('M84 156q10 8 20 0',4)},
 {id:'grasshopper',en:'grasshopper',tr:'ağustos böceği',main:'body',svg:L('M84 120q-26-50-60-60M100 112q-6-54 10-80M120 220l-26 50M160 224l-6 48',5)+R('leg','M180 196L262 120 270 136 210 230Z')+`<ellipse class="r" data-k="body" cx="172" cy="196" rx="84" ry="36"/><ellipse class="r" data-k="wing" cx="190" cy="180" rx="60" ry="18"/><circle class="r" data-k="head" cx="92" cy="168" r="36"/>`+K(eye(84,160,7))+L('M76 184q10 8 20 0',4)},
 {id:'bear',en:'bear',tr:'ayı',main:'body',svg:`<circle class="r" data-k="earL" cx="98" cy="64" r="24"/><circle class="r" data-k="earR" cx="202" cy="64" r="24"/><ellipse class="r" data-k="body" cx="150" cy="226" rx="84" ry="66"/><ellipse class="r" data-k="belly" cx="150" cy="236" rx="46" ry="40"/><circle class="r" data-k="head" cx="150" cy="116" r="62"/><ellipse class="r" data-k="snout" cx="150" cy="138" rx="26" ry="20"/>`+K(eye(128,108,6)+eye(172,108,6)+'<ellipse cx="150" cy="130" rx="10" ry="7"/>')+L('M140 148q10 8 20 0',4)}
];
Object.assign(NAT,{
 redhood:{hood:R_,dress:B_,face:SKIN,hair:'#5d4037',basket:N_},wolf:{head:'#90a4ae',earL:'#78909c',earR:'#78909c',snout:'#eceff1'},
 hare:{body:'#bcaaa4',head:'#bcaaa4',earL:'#bcaaa4',earR:'#bcaaa4',tail:'#ffffff'},boy:{shirt:G_,face:SKIN,earL:SKIN,earR:SKIN,hair:'#3e2723'},
 girl:{dress:K_,face:SKIN,hair:'#fbc02d',braidL:'#fbc02d',braidR:'#fbc02d'},candyhouse:{roof:K_,wall:'#d7a15a',door:R_,win:'#90caf9',lolly:P_},
 keloglan:{head:SKIN,earL:SKIN,earR:SKIN,shirt:'#ffffff',vest:R_},ant:{head:'#6d4c41',mid:'#6d4c41',body:'#6d4c41'},grasshopper:{body:G_,wing:'#9ccc65',head:G_,leg:G_},
 bear:{head:N_,earL:N_,earR:N_,body:N_,belly:'#d7a77a',snout:'#d7a77a'}
});
Object.assign(PRON,{cape:'keyp',wolf:'vulf',rabbit:'rebit',boy:'boy',girl:'görl','candy house':'kendi haus',ant:'ent',grasshopper:'gresopır',bear:'ber',hello:'helou'});
// sahne: p=boyanacak resim, side=yanındaki resimler, n=Türkçe anlatım, en=İngilizce cümle, w=öğrenilen kelime, q=değer sorusu
const TALES=[
 {id:'redhood',title:'Kırmızı Başlıklı Kız',en:'Little Red Riding Hood',src:'Grimm halk masalı',lesson:'Güvenlik: yoldan ayrılmamak, tanımadıklarına bilgi vermemek',cover:'redhood',age:3,scenes:[
  {p:'redhood',n:'Bir zamanlar kırmızı pelerinli küçük bir kız varmış. Herkes ona Kırmızı Başlıklı Kız dermiş.',en:'This is Little Red Riding Hood.',w:'red'},
  {p:'cake',side:['apple'],n:'Annesi sepete pasta ve elma koymuş. "Büyükannene götür, sakın yoldan ayrılma!" demiş.',en:'Take the cake to grandma.',w:'cake',q:{t:'Annesi ona ne dedi?',a:['Yoldan ayrılma','Ormanda saklan'],ok:0,y:'Evet! Büyüklerimizin sözünü dinleriz.',n:'Annesi "yoldan ayrılma" dedi. Büyüklerimizi dinleriz.'}},
  {p:'flower',side:['tree'],n:'Orman yolunda rengârenk çiçekler açmış. Kız çiçeklere bakmış ama yoldan ayrılmamış.',en:'Look at the flowers!',w:'flower'},
  {p:'wolf',side:['tree'],n:'Ağacın arkasından bir kurt çıkmış: "Nereye gidiyorsun küçük kız?" diye sormuş.',en:'Hello! I am the wolf.',w:'wolf',q:{t:'Kırmızı Başlıklı Kız ne yapmalı?',a:['Tanımadığı biriyle konuşmaz, yoluna devam eder','Kurda büyükannesinin evini anlatır'],ok:0,y:'Aferin! Tanımadığımız kişilere nereye gittiğimizi söylemeyiz.',n:'Tanımadığımız kişilere bilgi vermeyiz; bir büyüğümüze haber veririz.'}},
  {p:'grandma',side:['house'],n:'Kız hiç durmadan yürüyüp büyükannesinin evine varmış. Kurt, yakındaki oduncuyu görünce kaçıp gitmiş. Büyükannesi ona kocaman sarılmış.',en:'Grandma gives her a big hug.',w:'grandma'}],
  moral:'Büyüklerimizi dinleriz, tanımadığımız kişilerle konuşmayız.'},
 {id:'race',title:'Kaplumbağa ile Tavşan',en:'The Tortoise and the Hare',src:'Ezop masalı',lesson:'Azim, kimseyi küçümsememek',cover:'turtle',age:3,scenes:[
  {p:'hare',n:'Çok hızlı koşan bir tavşan varmış. Herkese "Ben en hızlıyım!" diye övünürmüş.',en:'The rabbit is fast.',w:'rabbit'},
  {p:'turtle',n:'Yavaş ama azimli bir kaplumbağa: "Hadi seninle yarışalım!" demiş. Tavşan kahkahalarla gülmüş.',en:'The turtle is slow.',w:'turtle'},
  {p:'tree',side:['hare'],n:'Tavşan çok öne geçince "Nasılsa kazanırım" deyip ağacın altında uyuyakalmış.',en:'The rabbit is sleeping.',w:'tree',q:{t:'Sence tavşan doğru mu yaptı?',a:['Hayır, işini bitirmeden dinlenmemeliydi','Evet, nasılsa kazanır'],ok:0,y:'Doğru! Bir işi yarım bırakmayız.',n:'Tavşan işini yarım bıraktı. Başladığımız işi bitiririz.'}},
  {p:'star',side:['turtle'],n:'Kaplumbağa hiç durmadan yürümüş, yürümüş ve bitiş çizgisine ilk o varmış!',en:'Slow and steady wins the race!',w:'star'}],
  moral:'Pes etmeden çalışan başarır; kimseyi küçümsemeyiz.'},
 {id:'ant',title:'Karınca ile Ağustos Böceği',en:'The Ant and the Grasshopper',src:'Ezop masalı (paylaşma sonuyla)',lesson:'Çalışkanlık ve paylaşmak',cover:'ant',age:4,scenes:[
  {p:'grasshopper',side:['sun'],n:'Sıcak bir yaz günü ağustos böceği bütün gün şarkı söylermiş.',en:'The grasshopper sings all day.',w:'grasshopper'},
  {p:'ant',n:'Karınca ise kış için durmadan yiyecek toplarmış.',en:'The ant works hard.',w:'ant'},
  {p:'house',side:['grasshopper'],n:'Kış gelmiş. Ağustos böceği üşümüş, acıkmış ve karıncanın kapısını çalmış.',en:'I am cold and hungry.',w:'house',q:{t:'Karınca ne yapmalı?',a:['Yiyeceğini paylaşır, onu içeri davet eder','Kapıyı yüzüne kapatır'],ok:0,y:'Ne güzel! İhtiyacı olana yardım ederiz.',n:'Zor durumdaki arkadaşımıza yardım ederiz. Karınca paylaşmayı seçti.'}},
  {p:'bread',side:['ant'],n:'Karınca ekmeğini paylaşmış. Ağustos böceği de ona güzel şarkılar söylemiş. İki iyi dost olmuşlar.',en:"Let's share!",w:'bread'}],
  moral:'Çalışmak güzeldir; ihtiyacı olana yardım etmek daha da güzeldir.'},
 {id:'hansel',title:'Hansel ile Gretel',en:'Hansel and Gretel',src:'Grimm halk masalı (çocuklara uygun anlatım)',lesson:'Kaybolunca sakin kalmak, izin almak',cover:'candyhouse',age:4,scenes:[
  {p:'boy',side:['girl'],n:'Ormanın kenarında Hansel ile Gretel adında iki kardeş yaşarmış.',en:'This is Hansel.',w:'boy'},
  {p:'girl',side:['boy'],n:'Bir gün odun toplamaya gitmişler. Gretel kardeşinin elini hiç bırakmamış.',en:'This is Gretel.',w:'girl'},
  {p:'tree',side:['bird'],n:'Ormanda yollarını kaybetmişler. Neyse ki Hansel yere beyaz taşlar bırakmış.',en:'We are in the forest.',w:'tree',q:{t:'Kaybolunca ne yaparız?',a:['Sakin kalırız, bir büyükten yardım isteriz','Tek başımıza her yere koşarız'],ok:0,y:'Harika! Kaybolunca sakin kalır, yardım isteriz.',n:'Koşarsak daha çok kayboluruz. Sakin kalır ve yardım isteriz.'}},
  {p:'candyhouse',n:'Karşılarına şekerden yapılmış bir ev çıkmış! Çok acıkmışlar ama izin almadan dokunmamışlar.',en:'Look! A candy house!',w:'candy house',q:{t:'Başkasının bir şeyini almadan önce ne yaparız?',a:['İzin isteriz','Hemen alırız'],ok:0,y:'Aferin! Önce izin isteriz.',n:'Başkasına ait bir şeyi almadan önce izin isteriz.'}},
  {p:'house',side:['sun'],n:'Beyaz taşları takip ederek evlerinin yolunu bulmuşlar. Babaları onlara kocaman sarılmış.',en:'We are home!',w:'house'}],
  moral:'Kaybolursak sakin kalırız; izin almadan bir şey almayız.'},
 {id:'keloglan',title:'Keloğlan ile Yaşlı Nine',en:'Keloglan and the Old Lady',src:'Keloğlan halk masallarından, bu uygulama için yazıldı',lesson:'Yardımseverlik ve büyüklere saygı',cover:'keloglan',age:4,scenes:[
  {p:'keloglan',n:'Bir varmış bir yokmuş, Keloğlan adında akıllı ve iyi kalpli bir çocuk varmış.',en:'Hello, Keloglan!',w:'hello'},
  {p:'grandma',side:['tree'],n:'Bir gün yolda ağır su testisi taşıyan yaşlı bir nineye rastlamış.',en:'Can I help you?',w:'grandma',q:{t:'Keloğlan ne yapmalı?',a:['Nineye yardım etmeyi teklif eder','Görmezden gelip geçer'],ok:0,y:'Çok güzel! Büyüklerimize yardım ederiz.',n:'Yardıma ihtiyacı olan büyüklerimize yardım ederiz.'}},
  {p:'bread',side:['keloglan'],n:'Keloğlan testiyi taşımış. Nine yorulunca da çantasındaki ekmeği onunla paylaşmış.',en:'Here you are!',w:'bread'},
  {p:'tea',side:['house'],n:'Nine çok sevinmiş: "Sağ ol evladım!" demiş ve ona sıcak bir çay ikram etmiş.',en:'Thank you!',w:'tea'}],
  moral:'Büyüklerimize yardım eder, onlara saygı gösteririz.'},
 {id:'bobo',title:'Paylaşan Umi',en:'Umi Shares',src:'Bu uygulama için yazıldı',lesson:'Paylaşmak ve sevgi',cover:'apple',age:3,scenes:[
  {p:'tree',n:'Ormanda Umi adında neşeli bir kanguru yaşarmış. Bugün kardeşi Babi ile piknik günüymüş!',en:'Umi is in the forest.',w:'tree'},
  {p:'apple',n:'Umi\'nin sepetinde üç tane kocaman kırmızı elma varmış.',en:'I have three apples.',w:'apple'},
  {p:'hare',side:['bird'],n:'Arkadaşları tavşan ve kuş gelmiş. İkisi de çok acıkmış.',en:'We are hungry.',w:'rabbit',q:{t:'Umi ne yapmalı?',a:['Elmalarını arkadaşlarıyla paylaşır','Hepsini kendisi yer'],ok:0,y:'Ne güzel! Paylaşınca hepimiz mutlu oluruz.',n:'Arkadaşlarımız acıkınca paylaşırız. Umi paylaşmayı seçti.'}},
  {p:'heart',side:['bird'],n:'Umi elmaları dağıtmış: "Bu senin, bu senin, bu da benim!" Üç arkadaş birlikte çok eğlenmiş.',en:'Sharing is caring!',w:'heart'}],
  moral:'Paylaştıkça mutluluk çoğalır.'}
];

// ---- Yeni masal karakterleri (bu uygulama için çizildi) ----
const ringP=(cx,cy,R,r,n)=>{let d='';for(let i=0;i<n;i++){const a=i*2*Math.PI/n;d+=C(Math.round(cx+R*Math.cos(a)),Math.round(cy+R*Math.sin(a)),r)}return d};
TPICS.push(
 {id:'lion',en:'lion',tr:'aslan',main:'face',svg:R('mane',ringP(150,150,82,40,12)+C(150,150,96))+`<circle class="r" data-k="earL" cx="98" cy="92" r="18"/><circle class="r" data-k="earR" cx="202" cy="92" r="18"/><circle class="r" data-k="face" cx="150" cy="156" r="70"/>`+K(eye(126,146,7)+eye(174,146,7)+'<path d="M138 168h24l-12 12Z"/>')+L('M150 180v10M136 196q14 10 28 0',4)},
 {id:'mouse',en:'mouse',tr:'fare',main:'head',svg:`<circle class="r" data-k="earL" cx="88" cy="92" r="44"/><circle class="r" data-k="earR" cx="212" cy="92" r="44"/><ellipse class="r" data-k="head" cx="150" cy="174" rx="84" ry="72"/><circle class="r" data-k="nose" cx="150" cy="200" r="12"/>`+L(C(88,92,22)+C(212,92,22),4)+K(eye(124,160,7)+eye(176,160,7))+L('M138 204H92M138 212l-42 10M162 204h46M162 212l42 10',3)},
 {id:'sheep',en:'sheep',tr:'koyun',main:'wool',svg:L('M120 222v44M160 222v44M200 222v44',8)+R('wool',ringP(170,170,56,34,10)+C(170,170,66))+`<ellipse class="r" data-k="face" cx="90" cy="150" rx="40" ry="50"/><ellipse class="r" data-k="ear" cx="58" cy="130" rx="20" ry="10" transform="rotate(-25 58 130)"/>`+K(eye(78,146,6)+eye(104,146,6))+L('M82 172q10 8 20 0',4)},
 {id:'wind',en:'wind',tr:'rüzgâr',main:'cloud',svg:R('cloud',C(130,150,64)+C(190,138,54)+C(80,170,40)+C(236,170,38)+'M80 210H236V170H80Z')+K(eye(118,146,7)+eye(158,146,7))+L('M128 176q10 8 20 0',4)+L('M250 110q30-6 40 10M260 150h36M252 190q30 6 40-8',5)},
 {id:'pig',en:'pig',tr:'domuz',main:'head',svg:R('earL','M80 100L84 42 128 76Z')+R('earR','M220 100L216 42 172 76Z')+`<circle class="r" data-k="head" cx="150" cy="160" r="96"/><ellipse class="r" data-k="snout" cx="150" cy="186" rx="42" ry="30"/>`+K(eye(118,140,8)+eye(182,140,8)+'<ellipse cx="136" cy="186" rx="7" ry="10"/><ellipse cx="164" cy="186" rx="7" ry="10"/>')+L('M132 230q18 12 36 0',4)},
 {id:'donkey',en:'donkey',tr:'eşek',main:'head',svg:`<ellipse class="r" data-k="earL" cx="110" cy="62" rx="20" ry="58" transform="rotate(-16 110 62)"/><ellipse class="r" data-k="earR" cx="190" cy="62" rx="20" ry="58" transform="rotate(16 190 62)"/>`+`<ellipse class="r" data-k="head" cx="150" cy="170" rx="70" ry="92"/>`+R('mane','M116 92Q130 56 150 74 170 56 184 92 168 104 150 94 132 104 116 92Z')+`<ellipse class="r" data-k="muzzle" cx="150" cy="226" rx="52" ry="38"/>`+K(eye(124,154,7)+eye(176,154,7)+'<ellipse cx="134" cy="222" rx="6" ry="9"/><ellipse cx="166" cy="222" rx="6" ry="9"/>')+L('M134 248q16 8 32 0',4)},
 {id:'rooster',en:'rooster',tr:'horoz',main:'body',svg:R('tail','M210 150C250 90 280 110 270 160 286 150 290 190 262 206 270 220 240 240 220 220Z')+`<ellipse class="r" data-k="body" cx="160" cy="190" rx="76" ry="66"/><circle class="r" data-k="head" cx="104" cy="112" r="40"/>`+R('comb','M78 82C74 58 94 56 98 74 100 52 122 52 120 76 132 62 146 70 134 88Z')+R('beak','M66 110L38 120 66 130Z')+R('wattle','M70 132C64 156 82 162 86 144Z')+K(eye(98,106,6))+L('M140 254l-6 30M180 254l6 30M124 284h20M176 284h20',5)},
 {id:'swan',en:'swan',tr:'kuğu',main:'body',svg:`<ellipse class="r" data-k="body" cx="166" cy="208" rx="96" ry="52"/>`+R('neck','M98 200C70 150 70 104 96 84 116 70 136 88 126 106 112 122 104 160 122 196Z')+`<circle class="r" data-k="head" cx="108" cy="86" r="24"/>`+R('beak','M86 84L56 96 86 100Z')+R('wing','M150 196C190 168 240 172 254 200 216 220 176 222 150 196Z')+K(eye(108,80,5))+L('M50 268q20-12 40 0t40 0 40 0 40 0 40 0 40 0',4)},
 {id:'hoca',en:'Hodja',tr:'Nasreddin Hoca',main:'turban',svg:R('robe','M54 298C54 232 246 232 246 298Z')+R('beard','M98 170C96 230 130 262 150 262 170 262 204 230 202 170Z')+`<circle class="r" data-k="face" cx="150" cy="146" r="58"/>`+R('turban','M80 120C70 50 230 50 220 120 200 104 100 104 80 120Z')+R('band','M84 122C110 106 190 106 216 122L212 134C190 120 110 120 88 134Z')+K(eye(130,146,6)+eye(170,146,6))+L('M134 186q16 10 32 0',4)},
 {id:'pot',en:'pot',tr:'kazan',main:'pot',svg:R('pot','M60 130C60 240 100 270 150 270 200 270 240 240 240 130Z')+`<ellipse class="r" data-k="rim" cx="150" cy="128" rx="98" ry="24"/>`+L(C(52,160,16)+C(248,160,16),6)+L('M110 70q-10-20 4-34M150 70q-10-20 4-34M190 70q-10-20 4-34',4)},
 {id:'pinocchio',en:'puppet',tr:'kukla',main:'shirt',svg:R('shirt','M70 298C70 236 230 236 230 298Z')+`<circle class="r" data-k="earL" cx="92" cy="152" r="12"/><circle class="r" data-k="earR" cx="208" cy="152" r="12"/><circle class="r" data-k="face" cx="150" cy="150" r="58"/>`+`<rect class="r" data-k="nose" x="148" y="152" width="96" height="16" rx="8"/>`+R('cap','M92 116L150 22 208 116Z')+K(eye(132,144,6)+eye(168,144,6))+L('M132 182q14 10 28 0M80 262h140M84 280h132',4)},
 {id:'pumpkin',en:'pumpkin',tr:'bal kabağı',main:'body',svg:`<circle class="r" data-k="w1" cx="90" cy="240" r="34"/><circle class="r" data-k="w2" cx="210" cy="240" r="34"/><ellipse class="r" data-k="body" cx="150" cy="160" rx="118" ry="88"/><rect class="r" data-k="stem" x="140" y="56" width="20" height="30" rx="6"/><ellipse class="r" data-k="win" cx="150" cy="150" rx="34" ry="30"/>`+L('M80 100q-20 60 0 120M220 100q20 60 0 120',4)+K(eye(90,240,9)+eye(210,240,9))},
 {id:'shoe',en:'shoe',tr:'ayakkabı',main:'shoe',svg:R('shoe','M40 220C40 190 90 180 130 160 170 140 190 110 220 110 240 110 250 130 250 150V230H232V170C210 180 180 220 120 236 90 244 40 244 40 220Z')+R('bow','M130 168C110 140 104 180 132 176 150 196 162 160 134 168Z')+L('M40 236h196',5)},
 {id:'soap',en:'soap',tr:'sabun',main:'bar',svg:`<rect class="r" data-k="bar" x="50" y="150" width="200" height="100" rx="34"/><circle class="r" data-k="bub1" cx="110" cy="100" r="34"/><circle class="r" data-k="bub2" cx="190" cy="80" r="24"/><circle class="r" data-k="bub3" cx="230" cy="124" r="16"/>`+L('M90 200h120',5)+L('M98 90q6-14 18-16M184 72q4-8 12-10',4)},
 {id:'blocks',en:'blocks',tr:'bloklar',main:'b1',svg:`<rect class="r" data-k="b1" x="60" y="190" width="84" height="84" rx="8"/><rect class="r" data-k="b2" x="156" y="190" width="84" height="84" rx="8"/><rect class="r" data-k="b3" x="108" y="98" width="84" height="84" rx="8"/>`+`<g class="d" fill="#1d2a6b" stroke="none" font-family="Fredoka,sans-serif" font-weight="700" font-size="52" text-anchor="middle"><text x="102" y="250">A</text><text x="198" y="250">B</text><text x="150" y="158">C</text></g>`}
);
Object.assign(NAT,{
 lion:{mane:O_,face:Y_,earL:Y_,earR:Y_},mouse:{earL:'#b0bec5',earR:'#b0bec5',head:'#b0bec5',nose:K_},sheep:{wool:'#ffffff',face:'#5d4037',ear:'#5d4037'},
 wind:{cloud:'#bbdefb'},pig:{head:'#f8bbd0',earL:'#f48fb1',earR:'#f48fb1',snout:'#f48fb1'},donkey:{head:'#9e9e9e',earL:'#9e9e9e',earR:'#9e9e9e',muzzle:'#e0e0e0',mane:'#424242'},
 rooster:{body:R_,head:R_,comb:'#c62828',beak:Y_,wattle:'#c62828',tail:G_},swan:{body:'#ffffff',neck:'#ffffff',head:'#ffffff',beak:O_,wing:'#eceff1'},
 hoca:{turban:'#ffffff',band:G_,face:SKIN,beard:'#e0e0e0',robe:'#6d4c41'},pot:{pot:'#b87333',rim:'#8d5a3b'},pinocchio:{cap:R_,face:'#f1c27d',earL:'#f1c27d',earR:'#f1c27d',nose:'#d7a15a',shirt:Y_},
 pumpkin:{body:O_,stem:G_,win:'#90caf9',w1:N_,w2:N_},shoe:{shoe:'#90caf9',bow:K_},soap:{bar:K_,bub1:'#bbdefb',bub2:'#bbdefb',bub3:'#bbdefb'},blocks:{b1:R_,b2:B_,b3:Y_}
});
Object.assign(PRON,{lion:'layın',mouse:'maus',sheep:'şiip',wind:'vind',pig:'pig',donkey:'donki',rooster:'ruustır',swan:'svon',Hodja:'hoca',pot:'pot',puppet:'papıt',pumpkin:'pampkin',shoe:'şuu',soap:'soup',blocks:'bloks',friends:'frends',sorry:'sori',turn:'törn',hands:'hends',calm:'kaam',baby:'beybi',family:'femıli',honest:'onıst',kind:'kaynd'});
