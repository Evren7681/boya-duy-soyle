// Boya Duy Söyle - modern insan karakterleri (aile, meslekler, kâşifler, masal kahramanları)
// Ortak çizim sistemi: büyük baş, parlak gözler, yanak pembeliği, güncel saç ve kıyafetler.
// Boyanabilir bölgeler class="r" data-k="..." (anahtarlar eski çizimlerle aynı tutuldu; eski boyamalar korunur).
'use strict';
(()=>{
const INK='#1d2a6b';
const R=(k,d)=>`<path class="r" data-k="${k}" d="${d}"/>`;
const C=(k,cx,cy,r)=>`<circle class="r" data-k="${k}" cx="${cx}" cy="${cy}" r="${r}"/>`;
const E=(k,cx,cy,rx,ry)=>`<ellipse class="r" data-k="${k}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
const D=s=>`<g class="d" stroke="none">${s}</g>`;
const L=(d,w=4)=>`<path class="d" d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ---- yüz ayrıntıları ----
function face(o={}){const y=o.y||126,dx=o.dx||22;let s='';
  if(o.closed)s+=L(`M${150-dx-8} ${y}q8 7 16 0M${150+dx-8} ${y}q8 7 16 0`,4.5);
  else s+=D(`<ellipse cx="${150-dx}" cy="${y}" rx="8" ry="10" fill="${INK}"/><ellipse cx="${150+dx}" cy="${y}" rx="8" ry="10" fill="${INK}"/><circle cx="${150-dx+3}" cy="${y-4}" r="3.2" fill="#fff"/><circle cx="${150+dx+3}" cy="${y-4}" r="3.2" fill="#fff"/><circle cx="${150-dx-3}" cy="${y+4}" r="1.6" fill="#fff"/><circle cx="${150+dx-3}" cy="${y+4}" r="1.6" fill="#fff"/>`);
  if(o.lash)s+=L(`M${150-dx-9} ${y-7}l-6 -4M${150+dx+9} ${y-7}l6 -4`,3.5);
  if(!o.noBrow)s+=L(`M${150-dx-10} ${y-19}q10 -7 20 -1M${150+dx-10} ${y-20}q10 -6 20 1`,o.bushy?6:4);
  s+=D(`<ellipse cx="${150-dx-12}" cy="${y+19}" rx="11" ry="7" fill="#ff8a80" opacity=".5"/><ellipse cx="${150+dx+12}" cy="${y+19}" rx="11" ry="7" fill="#ff8a80" opacity=".5"/>`);
  if(!o.noNose)s+=L(`M147 ${y+9}q5 3 1 8`,3.5);
  if(o.mouth!==false){if(o.open)s+=`<path class="d" d="M136 ${y+25}q14 16 28 0Z" fill="#c62828" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path class="d" d="M142 ${y+31}q8 5 16 0" fill="#ff8a80"/>`;
    else s+=L(`M136 ${y+25}q14 12 28 0`,4.5)}
  if(o.glasses)s+=`<g class="d" fill="#fff" fill-opacity=".25" stroke="${INK}" stroke-width="4.5"><circle cx="${150-dx}" cy="${y}" r="17"/><circle cx="${150+dx}" cy="${y}" r="17"/><path d="M${150-dx+17} ${y-2}q${dx-17} -6 ${2*(dx-17)} 0" fill="none"/></g>`;
  return s}

// ---- iskelet: boyun + gövde + kulak + baş ----
const HEAD=(k='face')=>C(k,92,130,11)+C(k,208,130,11)+C(k,150,122,58);
const NECK=(k='face')=>R(k,'M136 170H164V206H136Z');
const TORSO=(k)=>R(k,'M62 300C62 240 96 202 150 202C204 202 238 240 238 300Z');
const HANDS=(y=262)=>C('hands',108,y,15)+C('hands',192,y,15);
const SLEEVES=(k,y=262)=>R(k,`M76 300C74 ${y-20} 90 ${y-26} 104 ${y-12}L114 ${y+10}C104 ${y+20} 92 290 92 300Z`)+R(k,`M224 300C226 ${y-20} 210 ${y-26} 196 ${y-12}L186 ${y+10}C196 ${y+20} 208 290 208 300Z`);
const COLLAR=(k)=>R(k,'M124 204L150 230L176 204L170 198L150 214L130 198Z');
const VNECK=(k)=>R(k,'M128 203L150 238L172 203Z');

// ---- saçlar ----
const H={
  shortM:R('hair','M90 120C84 72 116 50 152 52C190 54 218 78 210 122C204 102 192 90 176 86C168 96 146 100 126 94C112 100 98 108 90 120Z'),
  quiff:R('hair','M90 120C84 74 112 52 146 50C152 34 182 34 186 50C210 60 220 90 210 122C202 100 190 88 174 86C160 92 132 96 116 92C104 100 96 108 90 120Z'),
  messy:R('hair','M88 122C80 88 92 62 112 56L110 42 128 52 138 36 150 50 164 34 172 52 190 44 190 60C214 72 220 100 212 124C206 104 196 94 184 92L176 102 166 90 152 100 140 88 126 100 118 90C104 98 94 110 88 122Z'),
  bob:R('hair','M86 128C80 76 112 52 150 52C188 52 220 76 214 128C218 158 214 176 206 184C200 172 200 150 198 130C184 112 160 98 132 100C118 110 104 124 102 140C100 160 100 172 94 184C86 176 82 158 86 128Z'),
  longBack:R('hair','M86 120C80 64 118 46 150 46C186 46 222 66 216 124C222 186 236 232 212 254C196 230 200 196 194 176H106C100 196 104 230 88 254C64 232 78 186 86 120Z'),
  sweep:R('fringe','M92 120C92 78 120 58 152 58C188 58 212 82 210 116C190 96 160 84 130 94C118 106 104 116 92 120Z'),
  bun:R('hair','M128 60C124 34 176 34 172 60C166 66 134 66 128 60Z')+R('hair','M94 118C92 82 118 64 150 64C182 64 208 82 206 118C196 98 176 88 150 88C124 88 104 98 94 118Z'),
  sideGray:R('hair','M90 128C82 106 92 90 104 94C100 108 100 120 98 136Z')+R('hair','M210 128C218 106 208 90 196 94C200 108 200 120 202 136Z'),
  puffs:C('hair',96,70,24)+C('hair',204,70,24)+R('hair','M94 118C92 82 118 64 150 64C182 64 208 82 206 118C194 100 172 92 150 92C128 92 106 100 94 118Z'),
  pony:R('hairback','M196 96C236 100 242 150 224 182C222 156 214 134 198 122Z'),
  curl:L('M150 64c-6-14 10-20 12-8',5),
  wavyFr:R('hair','M90 122C86 76 118 54 152 54C188 54 216 78 210 120C200 106 186 96 168 94C160 104 142 104 132 96C116 102 102 110 90 122Z'),
};

// ---- şapka / başlıklar ----
const HAT={
  police:(k='cap',v='visor')=>R(k,'M94 96C92 58 208 58 206 96Z')+R(v,'M88 96H212Q218 110 198 112H102Q82 110 88 96Z'),
  helmet:R('helmet','M82 108C80 54 220 54 218 108L234 116Q238 128 222 126H78Q62 128 66 116Z'),
  hard:R('hardhat','M86 104C86 52 214 52 214 104Z')+R('head2','M76 102H224Q228 116 210 116H90Q72 116 76 102Z'),
  toque:R('toque','M104 90C88 54 116 30 138 44C148 22 182 26 182 48C206 38 222 70 198 90Z')+R('toque','M106 84H194V104H106Z'),
  baker:R('hat','M96 98C94 60 206 60 204 98Z')+R('hat','M92 94H208V108H92Z'),
  beret:R('beret','M88 90C84 58 196 44 216 76C208 96 122 102 88 90Z')+C('dot',150,54,9),
  straw:E('brim',150,92,100,18)+R('crown','M108 90C108 50 192 50 192 90Z'),
  bandana:R('cap','M92 100C90 64 210 64 208 100Z'),
};

// ---- gövde kıyafetleri ----
const COAT=(k='coat',inner='shirt')=>TORSO(k)+VNECK(inner)+L('M150 238V300M128 203L118 250M172 203L182 250',4)+D(`<rect x="164" y="262" width="26" height="20" rx="4" fill="none" stroke="${INK}" stroke-width="4"/>`);

// ---- karakterler ----
const P={};
// Aile
P.mom={main:'shirt',svg:H.longBack+NECK()+TORSO('shirt')+R('shirt','M120 210Q150 236 180 210')+HEAD()+H.sweep+face({lash:1})+D(`<circle cx="92" cy="146" r="5" fill="#fdd835" stroke="${INK}" stroke-width="2.5"/><circle cx="208" cy="146" r="5" fill="#fdd835" stroke="${INK}" stroke-width="2.5"/>`),
  nat:{hair:'#6d4c41',fringe:'#6d4c41',face:'#f1c27d',shirt:'#ec407a'}};
P.dad={main:'shirt',svg:NECK()+TORSO('shirt')+COLLAR('shirt')+R('tie','M144 214H156L162 256 150 270 138 256Z')+HEAD()+R('mus','M104 132C108 176 126 186 150 186C174 186 192 176 196 132C188 150 176 160 150 160C124 160 112 150 104 132Z')+H.quiff+face({bushy:1}),
  nat:{hair:'#3e2723',mus:'#3e2723',face:'#e0ac69',shirt:'#42a5f5',tie:'#e53935'}};
P.grandma={main:'coat',svg:NECK()+TORSO('coat')+R('scarf','M112 208C130 222 170 222 188 208L196 222C172 244 128 244 104 222Z')+D(`<g fill="#fff" stroke="${INK}" stroke-width="2.5"><circle cx="132" cy="232" r="4"/><circle cx="150" cy="236" r="4"/><circle cx="168" cy="232" r="4"/></g>`)+HEAD()+H.bun.replace(/data-k="hair"/g,'data-k="knot"')+face({glasses:1,lash:1}),
  nat:{knot:'#cfd8dc',face:'#f1c27d',coat:'#8e24aa',scarf:'#f48fb1'}};
P.grandpa={main:'coat',svg:NECK()+TORSO('coat')+R('coat','M120 204L150 300L180 204Z')+L('M150 222V300',3)+D(`<g fill="${INK}"><circle cx="150" cy="248" r="4"/><circle cx="150" cy="272" r="4"/></g>`)+HEAD()+H.sideGray.replace(/data-k="hair"/g,'data-k="mus"')+R('mus','M124 154C134 144 146 146 150 152C154 146 166 144 176 154C168 166 156 162 150 158C144 162 132 166 124 154Z')+face({glasses:1,bushy:1,mouth:false})+L('M140 174q10 6 20 0',4),
  nat:{mus:'#eceff1',face:'#e0ac69',coat:'#6d4c41'}};
P.baby={main:'body',svg:NECK()+TORSO('body')+R('bib','M114 206C114 250 186 250 186 206Q150 222 114 206Z')+HEAD()+H.curl+face({closed:1,open:1,noBrow:1}),
  nat:{body:'#81d4fa',face:'#ffcc80',bib:'#fff59d'}};
P.boy={main:'shirt',svg:NECK()+TORSO('shirt')+R('shirt','M112 206C120 236 180 236 188 206')+L('M136 222v22M164 222v22',3.5)+HEAD()+H.messy+face(),
  nat:{hair:'#4e342e',face:'#c68642',shirt:'#43a047'}};
P.girl={main:'dress',svg:NECK()+TORSO('dress')+R('dress','M118 206Q150 230 182 206')+D(`<path d="M150 246l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#fdd835" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`)+H.puffs+HEAD()+R('hair','M94 118C92 82 118 64 150 64C182 64 208 82 206 118C194 100 172 92 150 92C128 92 106 100 94 118Z')+D(`<circle cx="114" cy="84" r="6" fill="#e91e63" stroke="${INK}" stroke-width="3"/><circle cx="186" cy="84" r="6" fill="#e91e63" stroke="${INK}" stroke-width="3"/>`)+face({lash:1}),
  nat:{hair:'#3e2723',face:'#f1c27d',dress:'#ab47bc'}};

// Meslekler (yardımcılar)
const PROF=(o)=>(o.back||'')+NECK()+(o.body||TORSO('shirt'))+(o.over||'')+(o.hands===false||!o.prop?'':HANDS())+HEAD()+(o.hair===false?'':(o.hair||H.shortM))+(o.hat||'')+face(o.face||{})+(o.prop||'');
P.doctor={main:'coat',svg:PROF({body:COAT('coat','shirt'),sleeves:'coat',hair:H.quiff,prop:L('M126 206C116 236 130 256 150 256C170 256 184 236 174 206',4.5)+C('scope',150,258,11)+R('cross','M176 228h8v-8h8v8h8v8h-8v8h-8v-8h-8Z')}),
  nat:{coat:'#ffffff',shirt:'#90caf9',scope:'#455a64',cross:'#e53935',hands:'#e0ac69',face:'#e0ac69',hair:'#3e2723'}};
P.nurse={main:'coat',svg:PROF({back:H.pony,body:TORSO('coat')+VNECK('coat')+L('M128 203L150 238L172 203',4),sleeves:'coat',hair:H.wavyFr,face:{lash:1},prop:R('cross','M118 236h8v-8h8v8h8v8h-8v8h-8v-8h-8Z')+R('cap','M164 248h34v40h-34Z')+L('M170 258h22M170 268h22M170 278h14',3)}),
  nat:{coat:'#4db6ac',hairback:'#5d4037',hair:'#5d4037',cross:'#e53935',cap:'#fff',hands:'#8d5524',face:'#8d5524'}};
P.firefighter={main:'shirt',svg:PROF({body:TORSO('shirt')+R('stripe','M70 262H230V276H68Z')+R('stripe2','M134 202H166V300H134Z'),sleeves:'shirt',hair:false,hat:HAT.helmet+R('badge','M136 72L150 64L164 72V90Q150 100 136 90Z'),face:{bushy:1}}),
  nat:{shirt:'#ffb300',stripe:'#fff59d',stripe2:'#fff59d',helmet:'#e53935',badge:'#fdd835',hands:'#f1c27d',face:'#f1c27d'}};
P.police={main:'shirt',svg:PROF({body:TORSO('shirt')+COLLAR('shirt')+L('M150 230V300',3.5)+D(`<g fill="${INK}"><circle cx="150" cy="252" r="3.5"/><circle cx="150" cy="276" r="3.5"/></g>`),sleeves:'shirt',hat:HAT.police('cap','visor')+R('star','M150 68l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1Z'),prop:R('badge','M108 232L122 226L136 232V246Q122 256 108 246Z')}),
  nat:{shirt:'#1e88e5',cap:'#1a237e',visor:'#263238',star:'#fdd835',badge:'#fdd835',hands:'#c68642',face:'#c68642',hair:'#212121'}};
P.teacher={main:'shirt',svg:PROF({body:TORSO('shirt')+R('shirt','M120 204L150 244L180 204')+L('M120 204L150 244L180 204',4),sleeves:'shirt',hair:H.bob,face:{glasses:1,lash:1},prop:R('book','M112 244L150 254L188 244V286L150 296L112 286Z')+L('M150 254V296',4)}),
  nat:{shirt:'#ffb74d',hair:'#3e2723',book:'#e53935',hands:'#8d5524',face:'#8d5524',hairback:'#3e2723'}};
P.dentist={main:'coat',svg:PROF({body:COAT('coat','shirt'),sleeves:'coat',hair:H.wavyFr,face:{lash:1},prop:R('tooth','M128 238C128 222 146 224 150 230C154 224 172 222 172 238C172 256 166 272 160 278C156 268 154 258 150 258C146 258 144 268 140 278C134 272 128 256 128 238Z')+L('M138 240q6-6 12 0',3)}),
  nat:{coat:'#e1f5fe',shirt:'#4fc3f7',tooth:'#ffffff',hands:'#f1c27d',face:'#f1c27d',hair:'#ff7043'}};
P.vet={main:'coat',svg:PROF({body:TORSO('coat')+VNECK('coat')+L('M128 203L150 238L172 203',4),sleeves:'coat',hair:H.messy,prop:R('pet','M120 268C116 236 132 226 150 226C168 226 184 236 180 268C176 290 124 290 120 268Z')+R('pet','M120 238C106 228 108 252 120 256Z')+R('pet','M180 238C194 228 192 252 180 256Z')+D(`<circle cx="140" cy="252" r="4" fill="${INK}"/><circle cx="160" cy="252" r="4" fill="${INK}"/><ellipse cx="150" cy="264" rx="6" ry="4" fill="${INK}"/>`)}),
  nat:{coat:'#81c784',pet:'#bcaaa4',hands:'#e0ac69',face:'#e0ac69',hair:'#212121'}};

// Meslekler (üretenler)
P.chef={main:'shirt',svg:PROF({body:TORSO('shirt')+R('apron','M112 230H188V300H112Z')+D(`<g fill="${INK}"><circle cx="128" cy="214" r="4"/><circle cx="172" cy="214" r="4"/></g>`),sleeves:'shirt',hat:HAT.toque,prop:R('bowl2','M114 252H186C186 282 170 292 150 292C130 292 114 282 114 252Z')+L('M176 252L204 222',5)}),
  nat:{shirt:'#ffffff',apron:'#e53935',toque:'#ffffff',bowl2:'#ffb74d',hands:'#c68642',face:'#c68642',hair:'#212121'}};
P.farmer={main:'overall',svg:PROF({body:TORSO('shirt')+R('overall','M110 232H190V300H110Z')+R('overall','M110 232L118 206H128L126 232ZM190 232L182 206H172L174 232Z')+D(`<g fill="${INK}"><circle cx="122" cy="242" r="4"/><circle cx="178" cy="242" r="4"/></g>`),sleeves:'shirt',hat:HAT.straw,face:{bushy:1},prop:R('grain','M196 300L204 220')+R('grain','M200 228C190 218 194 206 204 210C214 206 216 220 208 230Z')}),
  nat:{shirt:'#e53935',overall:'#1e88e5',brim:'#ffd54f',crown:'#ffd54f',grain:'#fbc02d',hands:'#e0ac69',face:'#e0ac69',hair:'#795548'}};
P.baker={main:'shirt',svg:PROF({body:TORSO('shirt')+R('apron','M114 226H186V300H114Z'),sleeves:'shirt',hat:HAT.baker,face:{lash:1},hair:H.wavyFr,prop:R('loaf','M110 266C110 240 190 240 190 266C190 284 110 284 110 266Z')+L('M130 254l8 14M150 252l8 14M170 254l8 14',3.5)}),
  nat:{shirt:'#ffcc80',apron:'#ffffff',hat:'#ffffff',loaf:'#d7a35a',hands:'#f1c27d',face:'#f1c27d',hair:'#8d6e63'}};
P.builder={main:'vest',svg:PROF({body:TORSO('shirt')+R('vest','M82 226C96 210 118 204 128 204L138 300H70C70 266 74 240 82 226Z')+R('vest','M218 226C204 210 182 204 172 204L162 300H230C230 266 226 240 218 226Z')+R('stripe','M74 262H136V274H72ZM164 262H228V274H164Z'),sleeves:'shirt',hat:HAT.hard,hair:false,face:{bushy:1}}),
  nat:{shirt:'#90a4ae',vest:'#ff9800',stripe:'#fff59d',hardhat:'#fdd835',head2:'#fbc02d',hands:'#8d5524',face:'#8d5524'}};
P.painter={main:'shirt',svg:PROF({body:TORSO('shirt')+D(`<g stroke="${INK}" stroke-width="3"><circle cx="106" cy="246" r="6" fill="#e53935"/><circle cx="196" cy="236" r="5" fill="#42a5f5"/><circle cx="178" cy="282" r="6" fill="#66bb6a"/></g>`),sleeves:'shirt',hat:HAT.beret,hair:H.wavyFr,face:{lash:1},prop:R('palette','M112 264C112 240 152 232 176 246C194 256 186 270 172 270C160 270 162 286 146 288C124 290 112 280 112 264Z')+R('paints','M128 256a6 6 0 1 0 0.1 0ZM146 250a6 6 0 1 0 0.1 0ZM164 254a6 6 0 1 0 0.1 0Z')+L('M190 290L214 232',5)}),
  nat:{shirt:'#fff59d',beret:'#e53935',dot:'#e53935',palette:'#d7a35a',paints:'#42a5f5',hands:'#f1c27d',face:'#f1c27d',hair:'#3e2723'}};
P.postman={main:'shirt',svg:PROF({body:TORSO('shirt')+COLLAR('shirt')+R('bag','M84 220L200 300H180L80 234Z')+R('bag','M170 250H230V300H166Z'),sleeves:'shirt',hat:HAT.police('cap','visor'),prop:R('letter','M120 252H170V282H120Z')+L('M120 252L145 270L170 252',3.5)}),
  nat:{shirt:'#42a5f5',cap:'#1565c0',visor:'#263238',bag:'#8d6e63',letter:'#ffffff',hands:'#e0ac69',face:'#e0ac69',hair:'#212121'}};
P.tailor={main:'shirt',svg:PROF({body:TORSO('shirt')+R('thread','M114 206C110 240 116 270 122 300H108C102 268 98 236 104 206ZM186 206C190 240 184 270 178 300H192C198 268 202 236 196 206Z')+D(`<g stroke="${INK}" stroke-width="3">${[222,240,258,276].map(y=>`<path d="M104 ${y}h8M188 ${y}h8"/>`).join('')}</g>`),sleeves:'shirt',hair:H.bun,face:{glasses:1,lash:1},prop:R('spool','M130 246H170V254H162V276H170V284H130V276H138V254H130Z')}),
  nat:{shirt:'#ce93d8',thread:'#fdd835',spool:'#a1887f',hands:'#f1c27d',face:'#f1c27d',hair:'#5d4037'}};

// Kâşifler
P.pilot={main:'shirt',svg:PROF({body:TORSO('shirt')+COLLAR('shirt')+R('tie','M144 214H156L162 256 150 270 138 256Z')+R('wings2','M96 236H132L128 244H100Z'),sleeves:'shirt',hat:HAT.police('cap','visor')+D(`<path d="M132 74h36l-6 8h-24z" fill="#fdd835" stroke="${INK}" stroke-width="3"/>`)}),
  nat:{shirt:'#ffffff',tie:'#1a237e',wings2:'#fdd835',cap:'#1a237e',visor:'#263238',hands:'#e0ac69',face:'#e0ac69',hair:'#4e342e'}};
P.astronaut={main:'suit',svg:R('pack','M58 300V222Q58 206 76 206H96V300ZM242 300V222Q242 206 224 206H204V300Z')+C('helmet',150,122,84)+NECK()+TORSO('suit')+R('panel','M124 236H176V276H124Z')+D(`<g stroke="${INK}" stroke-width="3"><circle cx="138" cy="250" r="5" fill="#e53935"/><circle cx="162" cy="250" r="5" fill="#43a047"/><path d="M132 266h36" /></g>`)+HEAD()+H.shortM+face({open:1})+L('M96 82C108 60 128 50 150 48',5),
  nat:{pack:'#b0bec5',helmet:'#e1f5fe',suit:'#eceff1',panel:'#42a5f5',hands:'#eceff1',face:'#c68642',hair:'#212121'}};
P.scientist={main:'coat',svg:PROF({body:COAT('coat','shirt'),sleeves:'coat',hair:H.messy,hat:D(`<g stroke="${INK}" stroke-width="4"><path d="M92 92q58 -16 116 0" fill="none"/><circle cx="126" cy="88" r="14" fill="#b3e5fc"/><circle cx="174" cy="88" r="14" fill="#b3e5fc"/></g>`),face:{bushy:1},prop:R('flask','M140 232H160V248L180 284Q182 292 172 292H128Q118 292 120 284L140 248Z')+R('liquid','M128 274H172L178 286Q178 290 172 290H128Q122 290 122 286Z')}),
  nat:{coat:'#ffffff',shirt:'#9575cd',flask:'#e3f2fd',liquid:'#66bb6a',hands:'#f1c27d',face:'#f1c27d',hair:'#ff8a65'}};
P.captain={main:'shirt',svg:PROF({body:TORSO('shirt')+L('M150 206V300',4)+R('buttons','M128 232a5 5 0 1 0 0.1 0ZM128 258a5 5 0 1 0 0.1 0ZM172 232a5 5 0 1 0 0.1 0ZM172 258a5 5 0 1 0 0.1 0Z'),sleeves:'shirt',hat:HAT.police('cap','visor')+R('anchor','M150 64V84M142 70H158M140 80q10 10 20 0',),face:{bushy:1},prop:R('mus','M108 140C110 176 128 190 150 190C172 190 190 176 192 140C184 160 172 168 150 168C128 168 116 160 108 140Z')}),
  nat:{shirt:'#1a237e',buttons:'#fdd835',cap:'#ffffff',visor:'#263238',anchor:'#1a237e',hands:'#f1c27d',face:'#f1c27d',hair:'#eceff1',mus:'#eceff1'}};
P.diver={main:'suit',svg:R('tank','M196 206H230V292H196Z')+NECK()+TORSO('suit')+R('suit','M104 240H196V252H104Z')+HEAD()+H.shortM+R('mask','M100 104H200Q210 104 210 116V140Q210 150 198 150H160L150 140L140 150H102Q90 150 90 140V116Q90 104 100 104Z')+R('glass','M104 112H146V140H104ZM154 112H196V140H154Z')+face({noBrow:1,y:126})+R('mask','M206 120H222V70H232V128H206Z'),
  nat:{tank:'#ffb300',suit:'#263238',mask:'#29b6f6',glass:'#e1f5fe',hands:'#263238',face:'#e0ac69',hair:'#4e342e'}};

// Masal kahramanları
const TP={};
TP.redhood={main:'hood',svg:R('hood','M80 140C72 72 110 40 150 40C190 40 228 72 220 140C230 200 246 262 244 300H56C54 262 70 200 80 140Z')+NECK()+TORSO('dress')+R('dress','M120 206Q150 228 180 206')+HEAD()+R('hair','M98 112C98 84 122 70 150 70C178 70 202 84 202 112C190 98 172 92 150 92C128 92 110 98 98 112Z')+face({lash:1})+R('basket','M118 252H182L176 292H124Z')+L('M124 252C124 224 176 224 176 252',5)+L('M130 266h40M128 278h44',3),
  nat:{hood:'#e53935',dress:'#42a5f5',face:'#f1c27d',hair:'#5d4037',basket:'#8d6e63'}};
TP.keloglan={main:'vest',svg:NECK('head')+TORSO('shirt')+R('vest','M86 230C98 212 120 204 130 204L140 300H72C72 268 78 244 86 230Z')+R('vest','M214 230C202 212 180 204 170 204L160 300H228C228 268 222 244 214 230Z')+D(`<g fill="#fdd835" stroke="${INK}" stroke-width="2.5"><circle cx="110" cy="250" r="4"/><circle cx="114" cy="272" r="4"/><circle cx="190" cy="250" r="4"/><circle cx="186" cy="272" r="4"/></g>`)+HEAD('head')+L('M118 82q12-8 24 -2',3)+face({open:1}),
  nat:{shirt:'#ffffff',vest:'#e53935',head:'#f1c27d'}};
TP.hoca={main:'turban',svg:NECK()+TORSO('robe')+L('M150 230V300',4)+R('robe','M120 206L150 240L180 206Z')+HEAD()+R('beard','M100 136C102 204 130 224 150 224C170 224 198 204 200 136C190 160 172 168 150 168C128 168 110 160 100 136Z')+R('turban','M80 96C76 44 224 44 220 96C220 112 80 112 80 96Z')+R('band','M86 96Q150 116 214 96L212 108Q150 126 88 108Z')+R('turban','M138 44C138 26 162 26 162 44Z')+face({bushy:1,y:130,mouth:false})+L('M140 176q10 6 20 0',4),
  nat:{robe:'#8d6e63',beard:'#eceff1',turban:'#ffffff',band:'#43a047',face:'#e0ac69'}};
TP.pinocchio={main:'shirt',svg:NECK()+TORSO('shirt')+R('shirt','M120 206L150 228L180 206Z')+D(`<g fill="#fdd835" stroke="${INK}" stroke-width="3"><circle cx="150" cy="250" r="6"/><circle cx="150" cy="276" r="6"/></g>`)+HEAD()+R('cap','M92 98C92 58 130 40 170 50L228 34L212 64C214 76 210 90 208 98Z')+R('nose','M154 128L224 132Q232 138 224 144L154 150Z')+face({noNose:1}),
  nat:{shirt:'#e53935',face:'#ffcc80',nose:'#ffcc80',cap:'#fdd835'}};

// ---- uygula: PICS ve TPICS'teki çizimleri değiştir, doğal renkleri güncelle ----
const apply=(arr,map)=>{for(const id in map){const n=map[id];arr.filter(p=>p.id===id).forEach(p=>{p.svg=n.svg;if(n.main)p.main=n.main;p.v2=1});if(typeof NAT!=='undefined')NAT[id]=Object.assign({},n.nat)}};
if(typeof PICS!=='undefined')apply(PICS,P);
if(typeof TPICS!=='undefined'){apply(TPICS,TP);apply(TPICS,{boy:P.boy,girl:P.girl})}
if(typeof PICS!=='undefined')apply(PICS,TP);
})();
