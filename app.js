// Boya Duy Söyle - uygulama mantığı
'use strict';
{
// Paket 09 boyama şablonları (BDS_COLORING_V2_PACK09): 12 organik şablon "Sihirli Bahçe › Masal Dostları" kategorisinde;
// 400×400 şablon 300×300 boyama tuvaline ölçeklenir, data-region → boyanabilir bölge (class="r" data-k). 5–7 yaş şablonları 3–4 yaşta görünmez.
(function(){const C=window.BDS_COLORING_V2_PACK09;if(!C||typeof PICS==='undefined'||PICS.some(p=>p.id&&p.id.startsWith('v2_')))return;
  C.COLORING_TEMPLATES_V2_12.forEach(t=>{const sv=C.renderColoringTemplateV2Svg(t.id,{uid:'pk9'});
    let inner=sv.replace(/^[\s\S]*?<\/defs>/,'').replace(/<\/svg>\s*$/,'').replace(/ filter="url\([^)]*\)"/g,'').replace(/data-region="([a-z0-9_]+)"/g,'class="r" data-k="$1"').replace(/ fill="#FFFDF7"/g,'');
    PICS.push({id:'v2_'+t.id,th:'magic',en:t.enName.toLowerCase(),tr:t.trName.toLocaleLowerCase('tr'),main:t.regions[0].id,svg:`<g transform="scale(.75)">${inner}</g>`,minAge:t.ageMode==='5-7'?5:0,v2:1,anim:t.animType,tier:PICS.filter(x=>x.th==='magic').length<4?'free':'premium'})});
  if(typeof GROUPS!=='undefined'&&!GROUPS.some(g=>g.id==='g_magic')){const sub={id:'magic',tr:'Masal Dostları',en:'Story Friends'};GROUPS.push({id:'g_magic',tr:'Sihirli Bahçe',en:'Magic Garden',icon:'v2_elephant_balloon',subs:[sub]});
    if(typeof THEMES!=='undefined')THEMES.push(Object.assign({g:'g_magic'},sub));
    if(typeof AGEP!=='undefined')Object.values(AGEP).forEach(a=>{if(a&&Array.isArray(a.subs)&&!a.subs.includes('magic'))a.subs.push('magic')})}})();
const {B01_OLD,B01_X,B01_SLEEP,TOWN02_LM,TOWN02_BOX,TOWN02_SEC,PK03_DAY,PK03_BED,TK04,TK04_P01,TK04_TEX,TK04_HAIR,GA05,GA05_W3,GA05_VB,TREE06_PTS,TREE06_SC,TREE06_CS,FRIEND_AT,FRIEND_LINES,FRIEND_SLEEP,TK_DYE_ORDER,TER_NIGHT}=window.StudioBag;
// =============== yardımcılar ===============
const $=id=>document.getElementById(id);
const shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const cap=s=>s[0].toUpperCase()+s.slice(1);
const first=p=>p.en[0].toUpperCase();
const byId=id=>PICS.find(p=>p.id===id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S={get(k,d){try{const v=localStorage.getItem('bds_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('bds_'+k,JSON.stringify(v));if(k==='profiles'||/^p_/.test(k))syncMark(k);return true}catch(e){return false}}};
// cihaz ayarları (tema, yazı boyutu, hareket, titreşim)
let UI=Object.assign({theme:'auto',font:'n',motion:'auto',vib:true},S.get('ui',{}));
function applyUI(){const h=document.documentElement;if(UI.theme==='auto')delete h.dataset.theme;else h.dataset.theme=UI.theme;h.dataset.font=UI.font;h.dataset.motion=UI.motion}
const saveUI=()=>{S.set('ui',UI);applyUI()};applyUI();
const reducedMotion=()=>UI.motion==='r'||matchMedia('(prefers-reduced-motion: reduce)').matches;
// dokunsal keyif: boyayınca boya rengiyle nazik bir parıltı + çok kısa titreşim (sakin: yanıp sönme yok, 0,6 sn)
function juice(e,c){try{if(UI.vib&&navigator.vibrate)navigator.vibrate(8)}catch(x){}if(reducedMotion()||!e||e.clientX==null)return;
  const w=document.createElement('span');w.className='jz';w.style.left=e.clientX+'px';w.style.top=e.clientY+'px';
  for(let i=0;i<7;i++){const d=document.createElement('i');const a=i/7*6.283+Math.random()*.5,r=26+Math.random()*16;d.style.setProperty('--dx',Math.cos(a)*r+'px');d.style.setProperty('--dy',Math.sin(a)*r+'px');d.style.background=i%2?c:'#fff8c4';w.append(d)}
  document.body.append(w);setTimeout(()=>w.remove(),650)}
// her düğme bırakılınca yumuşak bir yaylanma
document.addEventListener('pointerup',e=>{const b=e.target.closest&&e.target.closest('button,.pic');if(!b||b.disabled||reducedMotion())return;b.classList.remove('pp');void b.offsetWidth;b.classList.add('pp');setTimeout(()=>b.classList.remove('pp'),340)},{passive:true});
// karakterler dokununca tepki verir (Umi haritada, oyun arkadaşı yolculukta)
document.addEventListener('click',e=>{const m=e.target.closest&&e.target.closest('#wmBobo,#jrMas');if(!m)return;e.stopPropagation();if(m.id!=='wmBobo'){m.classList.remove('wig');void m.offsetWidth;m.classList.add('wig');SFX.pop()}
  if(m.id==='wmBobo')boboTap(m);else{const L=['Hello!','Hi there!','Let\'s play!','You are my friend!'];say(L[Math.floor(Math.random()*L.length)])}},true);
const vib=k=>{if(!UI.vib||!navigator.vibrate||k==='no')return;try{navigator.vibrate(k==='no'?[40,40,40]:k==='win'?[30,50,30,50,60]:25)}catch(e){}};
function syncMark(k){try{const m=JSON.parse(localStorage.getItem('bds_syncT')||'{}');m[k]=Date.now();localStorage.setItem('bds_syncT',JSON.stringify(m));if(typeof syncSoon==='function')syncSoon()}catch(e){}}
const dkOff=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const dk=()=>dkOff(0);
const keysOf=p=>[...p.svg.matchAll(/data-k="(\w+)"/g)].map(m=>m[1]);
const svgOf=p=>`<svg viewBox="0 0 300 300" role="img" aria-label="${p.en}"><g fill="#fff" stroke="#1d2a6b" stroke-width="6" stroke-linejoin="round">${p.svg}</g></svg>`;
const paintWith=(root,f)=>root.querySelectorAll('.r').forEach(r=>r.setAttribute('fill',(f||{})[r.dataset.k]||'#fff'));
const defaultFill=p=>{let h=0;for(const ch of p.id)h=(h*31+ch.charCodeAt(0))%997;const f={};keysOf(p).forEach((k,i)=>f[k]=PAL[(h+i*3)%8].c);return Object.assign(f,NAT[p.id]||{})};
const hasFill=p=>!!(P&&P.fills[p.id])&&Object.keys(P.fills[p.id]).length>=keysOf(p).length;
const colorOf=p=>hasFill(p)?P.fills[p.id]:defaultFill(p);
const paint=(root,p)=>{paintWith(root,P.fills[p.id]);texPaint(root,p)};
const paintC=(root,p)=>paintWith(root,colorOf(p));
let toastT=0;
const toast=t=>{const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),2200)};
const copyText=t=>{try{navigator.clipboard.writeText(t).then(()=>toast('Kopyalandı')).catch(()=>toast('Kopyalanamadı, bu önizlemede izin yok'))}catch(e){toast('Kopyalanamadı')}};
const shake=el=>{el.classList.remove('no');void el.offsetWidth;el.classList.add('no')};
// hatasız öğrenme: yanlış seçenek sönükleşir ve elenir; ikinci yanlıştan sonra çoğu oyunda yalnız doğru kalır
let lastMiss=0,missSinceOk=false;
// uyarlanır zorluk: son 10 cevaba göre seçenek sayısı bir azalır ya da bir artar
const adK=(n,mx=5)=>Math.max(2,Math.min(mx,n+((typeof P!=='undefined'&&P&&P.adapt)||0)));
function adRec(ok){if(!P)return;const w=P.adw=(P.adw||[]);w.push(ok?1:0);if(w.length>10)w.shift();const r=w.reduce((a,b)=>a+b,0)/w.length,old=P.adapt||0;
  P.adapt=w.length>=4&&r<=.5?-1:w.length>=8&&r>=.9?1:(old===-1&&r<.75)||(old===1&&r>=.75)?old:0;if(P.adapt!==old)P.adw=w.slice(-3)}
const nope=el=>{lastMiss=Date.now();missSinceOk=true;if(!GL.used&&Date.now()-GL.t<40000){GL.used=true;setTimeout(()=>sayTr(GL.tr),1300)}if(typeof run!=='undefined'&&run)run.miss=(run.miss||0)+1;if(el&&el.classList){el.classList.remove('nz');void el.offsetWidth;el.classList.add('nz')}if(el&&el.classList){el.classList.add('ruled');el.setAttribute('aria-disabled','true')}};
// Umi (kız) ve Babi (erkek): ikiz rehberler. Eski yaşa göre maskot listesine ek iki özel kayıt; yaş değişince değişmezler.
const GUIDE_M={umi:{id:'umi',age:0,g:'',name:'Umi',base:'umi',a:[],guide:1},babi:{id:'babi',age:0,g:'',name:'Babi',base:'babi',a:[],guide:1}};
const MSC=id=>MASCOTS.find(m=>m.id===id)||GUIDE_M[id];
const setAv=(el,id)=>{if(/^avatar_/.test(id||'')&&window.BDS_PROFILE_GATE_PACK41){el.innerHTML=String(BDS_PROFILE_GATE_PACK41.renderProfileAvatarSvg(id,'av'+id)).replace(/ role="img"/,' role="img" class="av41"');return}if(id==='monster'){let n=0;try{n=dn()}catch(e){}id=n%2?'prince':'princess'}const M=MSC(id);if(M){el.innerHTML=`<svg viewBox="0 0 300 300" role="img" aria-label="${M.name}">${mascotSvg(M)}</svg>`;return}const A=AVATARS.find(a=>a.id===id);if(A){el.innerHTML=`<svg viewBox="0 0 300 300" role="img" aria-label="${A.tr}">${A.svg}</svg>`;return}const p=byId(id)||PICS[0];el.innerHTML=svgOf(p);paintWith(el,defaultFill(p))};
const avHtml=id=>{const d=document.createElement('div');setAv(d,id);return d.innerHTML};

// =============== profiller ve veri ===============
let profiles=S.get('profiles',null),pid=S.get('pid',null),P=null;
// eski sürümlerden kalan kız/erkek alanı bir kez sessizce silinir (artık sorulmuyor, saklanmıyor)
if(profiles&&profiles.some(x=>x&&'g' in x)){profiles.forEach(x=>{if(x)delete x.g});S.set('profiles',profiles)}
let sfxOn=S.get('sfx',true),micOn=S.get('mic',false);
const blankP=()=>({fills:{},learned:[],stars:0,done:[],stickers:{},theme:'animals',days:{},miss:{},streak:{n:0,last:''},quest:{d:'',c:{}},limit:15,mixes:[]});
(function migrate(){
  if(profiles)return;
  const old=S.get('fills',null),oldAge=S.get('age',0);
  if(old===null&&!oldAge)return;
  profiles=[{id:'p1',name:'',age:oldAge||5,av:'cat'}];
  const p=blankP();p.fills=old||{};p.learned=S.get('learned',[]);p.stars=S.get('stars',0);p.done=S.get('done',[]);p.stickers=S.get('stickers',{});p.theme=S.get('theme','animals');p.limit=S.get('limit',15);
  S.set('p_p1',p);S.set('profiles',profiles);S.set('pid','p1');pid='p1';
})();
const prof=()=>profiles.find(x=>x.id===pid);
const FAST_G=['balloons','stars','bpop','bubble'];
const cfg=()=>{const c=AGE[prof()?prof().age:5],a=P&&P.adapt||0;return a?Object.assign({},c,{o:Math.max(2,Math.min(5,c.o+a))}):c};
// akşam sakin modu: yatmadan önceki 90 dakikada (yatma saati yoksa 19.30'dan sonra) renkler yumuşar, hızlı oyunlar dinlenir
function isCalm(){if(typeof P==='undefined'||!P||P.noCalm)return false;const n=nowMin();if(P.bed){const [h,m]=P.bed.split(':').map(Number),b=h*60+m;return n>=b-90&&n<b}return n>=19*60+30||n<6*60}
function applyCalm(){const c=isCalm();if(document.body.classList.contains('calm')!==c)document.body.classList.toggle('calm',c)}
// çocuğun oyun arkadaşı (maskot): yaşa göre; çocuğun cinsiyeti sorulmaz ve saklanmaz
const myMascot=()=>{const p=prof();return p&&MSC(p.m)||null};
function fitMascot(p){const m=MSC(p.m);if(!m||m.guide||m.age===p.age)return;const i=Math.max(0,mascotsFor(m.age,m.g).indexOf(m)),nw=mascotsFor(p.age,m.g),n=nw[i]||nw[0];if(!n)return;if(p.av===p.m)p.av=n.id;p.m=n.id}
// maskotu giydirme: yıldızla alınan şapka, gözlük, fular... her maskotun baş/göz/boyun noktası
// dolap eşyaları bobo-life.js'ten gelir (keşifle açılır, yıldızla alınmaz)
const WEAR=BoboLife.ITEMS.map(x=>[x.id,x.en,x.tr,x.s]);
const WEAR_SVG={partyhat:c=>`<path d="M0 -78L-32 0H32Z" fill="#ab47bc" ${MSK_ST}/><path d="M-16 -36L10 -60M-24 -14L24 -50M-6 -4L28 -30" stroke="#fdd835" stroke-width="7" stroke-linecap="round"/><path d="M0 -78L-32 0H32Z" fill="none" ${MSK_ST}/><circle cy="-80" r="10" fill="#ff7043" ${MSK_ST}/>`,
  cap:c=>MSK_ACC.cap('#e53935'),crown:c=>`<path d="M-44 0V-42L-22 -18L0 -50L22 -18L44 -42V0Z" fill="#fdd835" ${MSK_ST}/><circle cy="-14" r="7" fill="#e53935" ${MSK_ST}/><circle cx="-26" cy="-10" r="5" fill="#42a5f5" ${MSK_ST}/><circle cx="26" cy="-10" r="5" fill="#66bb6a" ${MSK_ST}/>`,
  sunglasses:c=>`<rect x="-50" y="-16" width="42" height="30" rx="12" fill="#263238" ${MSK_ST}/><rect x="8" y="-16" width="42" height="30" rx="12" fill="#263238" ${MSK_ST}/><path d="M-8 -6Q0 -12 8 -6" fill="none" stroke="#1d2a6b" stroke-width="5"/><path d="M-42 -8L-30 -8M16 -8L28 -8" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,
  bowtie:c=>MSK_ACC.bowtie('#1e88e5'),scarf:c=>`<path d="M-56 -12Q0 16 56 -12L56 8Q0 34 -56 8Z" fill="${c||'#e53935'}" ${MSK_ST}/><path d="M18 14L32 54L14 56L6 18Z" fill="${c||'#e53935'}" ${MSK_ST}/><path d="M-30 4Q0 14 30 4" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>`,
  astro:c=>`<path d="M0 -62V-84" stroke="#1d2a6b" stroke-width="5"/><circle cy="-90" r="8" fill="#ff7043" ${MSK_ST}/><path d="M-52 2Q-54 -64 0 -64Q54 -64 52 2Z" fill="#eceff1" ${MSK_ST}/><rect x="-54" y="-14" width="108" height="16" rx="8" fill="#64b5f6" ${MSK_ST}/><path d="M-22 -40l5 10 11 1-8 7 2 11-10-6-10 6 2-11-8-7 11-1z" fill="#fdd835" stroke="#1d2a6b" stroke-width="3"/>`,
  beret:c=>`<path d="M-2 -34q2 -14 12 -12" fill="none" stroke="#1d2a6b" stroke-width="6" stroke-linecap="round"/><ellipse cx="-6" cy="-14" rx="58" ry="22" fill="#d81b60" ${MSK_ST}/><circle cx="-28" cy="-18" r="5" fill="#fdd835"/><circle cx="-8" cy="-24" r="5" fill="#42a5f5"/><circle cx="14" cy="-16" r="5" fill="#66bb6a"/>`,
  wizard:c=>`<path d="M0 -96L-30 -6H30Z" fill="#5e35b1" ${MSK_ST}/><ellipse cy="-4" rx="54" ry="12" fill="#5e35b1" ${MSK_ST}/><path d="M-4 -60l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fdd835"/><circle cx="12" cy="-34" r="4" fill="#fdd835"/><circle cx="-12" cy="-24" r="3" fill="#fff"/>`};
// [baş(şapka tabanı) y, göz y, boyun y, ölçek]; null: o bölgeye takılmaz (taç, boynuz, kask)
const WEAR_A={chick:[72,150,262,1],bunny:[96,172,270,.95],bear:[74,145,258,1],panda:[72,150,266,1],penguin:[62,160,262,1],lion:[50,150,262,1],fox:[88,147,258,.95],unicorn:[null,157,262,.95],
  princess:[null,180,284,.85],robot:[78,137,266,1.1],prince:[null,175,284,.85],astro:[null,165,270,.9],dino:[76,147,262,1]};
const wearOn=()=>{if(!P)return {};P.wear=P.wear||{own:[],on:{}};return P.wear.on};
function wearSvg(M){const A=WEAR_A[M.base];if(!A||!P||!P.wear)return '';const on=P.wear.on||{};return ['n','e','t'].map(sl=>{const id=on[sl],y=A[{t:0,e:1,n:2}[sl]];if(!id||y==null||!WEAR_SVG[id])return '';return `<g transform="translate(150 ${y}) scale(${A[3]})">${WEAR_SVG[id](wearCol(id))}</g>`}).join('')}
// haritadaki Umi (boyama ayısı) da aynı dolaptan giyer: [baş, göz, boyun, ölçek]
const BOBO_A=[66,108,182,.78];
function boboWear(){const on=P&&P.wear&&P.wear.on||{};return ['n','e','t'].map(sl=>{const id=on[sl];if(!id||!WEAR_SVG[id])return '';return `<g class="bw" transform="translate(150 ${BOBO_A[{t:0,e:1,n:2}[sl]]}) scale(${BOBO_A[3]})">${WEAR_SVG[id](wearCol(id))}</g>`}).join('')}
// Umi (Paket 1 bobo-character.js): 10 poz + P.boboAcc aksesuarı; paket yoksa eski boyama ayısı
let boboUid=0;
function boboPose(){try{if(P&&P.limit){const ph=PlaySun.phase(day().sec,P.limit*60);if(ph==='done')return 'sleeping_blanket';if(ph==='set')return 'sleepy_yawn'}}catch(e){}return 'idle_wave'}
// stüdyo pozu varsa (src/assets-pack/studio-drops/bobo/<poz>) o, yoksa ya da bozuksa koddaki Umi; dolap eşyaları ikisinde de üstte durur
function boboHtml(pose){pose=pose||boboPose();const V=window.Varlik,k='bobo/'+pose;if(V&&V.has(k)&&window.BDS_BOBO_CHARACTER){const h=V.svgWrap(k,{vb:'0 0 320 320',cls:'bobo2 bobo-st',label:guideName(),extra:boboWearG(),yedek:()=>boboCode(pose)});return guideId()==='babi'?h.replace(/<svg\b/,'<svg data-guide="babi"'):h}return boboCode(pose)}
function boboWearG(){const on=(P&&P.wear&&P.wear.on)||{};return ['n','e','t'].map(sl=>{const id=on[sl];if(!id||!WEAR_SVG[id])return '';return `<g class="bw" transform="translate(160 ${BOBO_A2[{t:0,e:1,n:2}[sl]]}) scale(${BOBO_A2[3]})">${WEAR_SVG[id](wearCol(id))}</g>`}).join('')}
function boboCode(pose){if(window.BDS_BOBO_PACK01)try{return b01Svg(pose||boboPose())}catch(e){}const B=window.BDS_BOBO_CHARACTER;if(!B)return svgOf(byId('bear')||PICS[0]).replace(/<\/svg>$/,boboWear()+'</svg>');
  // dolapta kazanılmış eski eşyalar (P.wear) yeni Umi'nin başında da durur; aynı yuvadaki aksesuarın yerini alır
  const on=(P&&P.wear&&P.wear.on)||{},SL={head:'t',eyes:'e',neck:'n'};let acc=(P&&P.boboAcc)||'yellow_scarf';const A=B.BOBO_ACCESSORIES.find(a=>a.id===acc);if(!A||(A.slot&&on[SL[A.slot]]))acc='none';
  const bw=boboWearG();
  const sv=B.renderBoboSvg({pose:pose||boboPose(),accessory:acc,uid:'bb'+(++boboUid),className:'bobo2'});return bw?sv.replace('<g id="bobo-accessory-slot">','<g id="bobo-accessory-slot">'+bw):sv}
const BOBO_A2=[68,124,186,.85];
function boboInto(el,pose){if(!el)return;el.innerHTML=boboHtml(pose);paintWith(el,defaultFill(byId('bear')||PICS[0]))}
function boboPainted(pose){const d=document.createElement('div');boboInto(d,pose);return d.innerHTML}
// "senin rengin": atkı, çocuğun bu hafta en çok seçtiği renge boyanır
function boboCol(c){try{if(!P||!c||!/^#[0-9a-f]{3,8}$/i.test(c)||/^#f{3}(f{3})?$/i.test(c))return;const b=lifeSt(),w=wkKey();if(!b.col||b.col.w!==w)b.col={w,c:{}};b.col.c[c]=(b.col.c[c]||0)+1}catch(e){}}
function wearCol(id){if(id!=='scarf'||!P||!P.life||!P.life.col||P.life.col.w!==wkKey())return undefined;const e=Object.entries(P.life.col.c).sort((a,b)=>b[1]-a[1])[0];return e?e[0]:undefined}
function mascotFull(M){const on=P&&P.wear&&P.wear.on||{},A=WEAR_A[M.base]||[];const keep=M.a.filter(([t,x,y])=>!(on.t&&A[0]!=null&&['cap','bow','flower'].includes(t)&&y<(A[1]||150))&&!(on.e&&A[1]!=null&&t==='glasses')&&!(on.n&&t==='bowtie'));
  return mascotSvg(Object.assign({},M,{a:keep}))+wearSvg(M)}
const mascotInto=el=>{const M=myMascot();if(!M)return false;el.innerHTML=`<svg viewBox="0 0 300 300" role="img" aria-label="${M.name}">${mascotFull(M)}</svg>`;return true};
const age=()=>{try{const p=prof();return p?p.age:5}catch(e){return 5}};
function load(id){
  pid=id;S.set('pid',id);P=Object.assign(blankP(),S.get('p_'+id,{}));
  const keep=new Set([...Array(35)].map((_,i)=>dkOff(i)));Object.keys(P.days).forEach(k=>{if(!keep.has(k))delete P.days[k]});
  if(!THEMES.some(t=>t.id===P.theme))P.theme=THEME_MIG[P.theme]||'pets';
  if(P.garden===undefined)P.garden=P.streak&&P.streak.n||0;
  try{const nx=P.next;if(nx&&nx.n<=dn()&&!nx.used){nx.used=1;const g=GROUPS.find(x=>x.id===nx.g),sb=g&&ageSubs(g)[0];if(sb)P.theme=sb.id;save()}}catch(e){}
}
const save=()=>{if(pid&&P)S.set('p_'+pid,P)};
const day=()=>{const k=dk();return P.days[k]||(P.days[k]={sec:0,wins:0,col:0,drw:0,lis:0,words:[]})};
const learn=id=>{if(!P.learned.includes(id))P.learned.push(id);srsSeen(id);const d=day();if(!d.words.includes(id))d.words.push(id);const p=byId(id);if(p&&!P.stickers[id]){P.stickers[id]=Object.assign({},colorOf(p));toast(`Yeni çıkartma: ${p.en}`)}save()};
const missed=id=>{if(!id)return;P.miss[id]=(P.miss[id]||0)+1;P.miss1=P.miss1||{};P.miss1[id]=Date.now();save()};
const giveStar=(n=1)=>{P.stars+=n;save()};

// =============== sesler ===============
let voice=null;
let VS=Object.assign({mode:'grow',en:'',tr:'',rate:'normal'},S.get('voiceSet',{}));let trVoice=null;
const voicesAll=()=>{try{return speechSynthesis.getVoices()}catch(e){return[]}};
const GOODV=/Google|Samantha|Enhanced|Premium|Natural|Neural|Aria|Jenny|Ava|Allison|Yelda|Siri/i;
const pickVoice=()=>{const v=voicesAll(),en=v.filter(x=>/^en/i.test(x.lang)),tr=v.filter(x=>/^tr/i.test(x.lang));
  voice=(VS.en&&en.find(x=>x.voiceURI===VS.en))||en.find(x=>GOODV.test(x.name)&&/US/i.test(x.lang))||en.find(x=>GOODV.test(x.name))||en.find(x=>/en[-_]US/i.test(x.lang))||en[0]||null;
  trVoice=(VS.tr&&tr.find(x=>x.voiceURI===VS.tr))||tr.find(x=>GOODV.test(x.name))||tr[0]||null;
  try{if(scr==='parent')renderVoiceSet()}catch(e){}};
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice}catch(e){}
let curAudio=null;const noFiles=/claude/.test(location.hostname)||location.protocol==='file:';
const RF=()=>VS.rate==='slow'?.82:1;
// ---- gerçek ses kayıtları: audio/index.json {"en|cat":"en-xxxx.mp3"} ----
let VOX={},voxReady=false;const vKey=(lang,t)=>lang+'|'+String(t).trim().replace(/\s+/g,' ');
if(!noFiles){fetch('audio/index.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).then(j=>{VOX=j||{};voxReady=true}).catch(()=>{voxReady=true})}
const HARVEST=/harvest=1/.test(location.search);window._spoken=window._spoken||new Set();
function voxMiss(k){try{if(HARVEST)window._spoken.add(k);if(!voxReady||VOX[k]||noFiles)return;const m=S.get('voxMiss',[]);if(m.length<800&&!m.includes(k)){m.push(k);S.set('voxMiss',m)}}catch(e){}}
// ses paketleri: index.json girdisi [paketAdı, başlangıç, uzunluk]; paket yalnızca gereken kısmı indirilir (Range)
const voxUrl=new Map(),packBuf=new Map();let voxCache=null;try{caches.open('bds-vox').then(c=>voxCache=c).catch(()=>{})}catch(e){}
const vHash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)};
async function voxBytes(k,e){if(typeof e==='string'){const r=await fetch('audio/'+e);return r.ok?r.arrayBuffer():null}
  const [p,o,l]=e,ck='vox/'+vHash(k);
  if(voxCache){try{const hit=await voxCache.match(ck);if(hit)return await hit.arrayBuffer()}catch(x){}}
  let b=null;if(packBuf.has(p))b=packBuf.get(p).slice(o,o+l);
  else{const r=await fetch('audio/'+p,{headers:{Range:`bytes=${o}-${o+l-1}`}});
    if(r.status===206)b=await r.arrayBuffer();else if(r.ok){const all=await r.arrayBuffer();packBuf.set(p,all);if(packBuf.size>3)packBuf.delete(packBuf.keys().next().value);b=all.slice(o,o+l)}}
  if(b&&b.byteLength===l&&voxCache){try{voxCache.put(ck,new Response(b.slice(0),{headers:{'Content-Type':'audio/mpeg'}}))}catch(x){}}
  return b&&b.byteLength?b:null}
async function voxSrc(k){if(voxUrl.has(k))return voxUrl.get(k);const b=await voxBytes(k,VOX[k]);if(!b)return null;const u=URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}));voxUrl.set(k,u);if(voxUrl.size>250){const [k0,u0]=voxUrl.entries().next().value;voxUrl.delete(k0);URL.revokeObjectURL(u0)}return u}
let voxTok=0;
// Mağaza sürümü (Capacitor): Android'in uygulama içi tarayıcısında speechSynthesis yoktur;
// orada @capacitor-community/text-to-speech eklentisi telefonun okuma motorunu kullanır.
const NTTS=(()=>{try{return !('speechSynthesis' in window)&&window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.TextToSpeech||null}catch(e){return null}})();
let nttsTok=0;
const nativeSay=(t,lang,rate,pitch,o)=>{const tok=++nttsTok;const done=()=>{if(tok===nttsTok&&o.end)o.end()};
  NTTS.stop().catch(()=>{}).then(()=>NTTS.speak({text:t,lang,rate,pitch,volume:1,category:'playback'})).then(done,done);return true};
// konuşmayı ve çalan kaydı tamamen durdur (ekran değişince ses devam etmesin)
const stopSpeech=()=>{voxTok++;nttsTok++;if(NTTS)NTTS.stop().catch(()=>{});try{speechSynthesis.cancel()}catch(e){}if(curAudio){curAudio.onended=curAudio.onerror=null;curAudio.pause();curAudio=null}};
function playVox(keys,o,fallback){try{speechSynthesis.cancel()}catch(e){}if(curAudio){curAudio.pause();curAudio=null}
  const tok=++voxTok;let i=0;if(HARVEST)window._voxLast=keys;
  const next=async()=>{if(tok!==voxTok)return;if(i>=keys.length){if(o.end)o.end();return}
    let u=null;try{u=await voxSrc(keys[i])}catch(e){}if(tok!==voxTok)return;if(!u){fallback();return}
    const a=new Audio(u);curAudio=a;if(VS.rate==='slow'){a.playbackRate=.85;a.preservesPitch=true}
    a.onended=()=>{i++;next()};a.onerror=()=>{if(tok===voxTok)fallback()};a.play().catch(()=>{if(tok===voxTok)fallback()})};
  next();return true}
// tam cümle kaydı yoksa: cümleleri ayrı ayrı kayıtlardan birleştir ("Great job!" + "A red cat!")
function voxKeys(lang,t){const k=vKey(lang,t);if(VOX[k])return [k];const parts=String(t).trim().split(/(?<=[!.?])\s+/);if(parts.length<2)return null;const ks=parts.map(x=>vKey(lang,x));return ks.every(x=>VOX[x])?ks:null}
const say=(t,o={})=>{const k=vKey('en',t);if(HARVEST)window._spoken.add(k);const ks=!noFiles&&voxKeys('en',t);if(ks){voxTok++;return playVox(ks,o,()=>ttsEn(t,o))}voxMiss(k);voxTok++;return ttsEn(t,o)};
const sayTr=(t,o={})=>{const k=vKey('tr',t);if(HARVEST)window._spoken.add(k);const ks=!noFiles&&voxKeys('tr',t);if(ks){voxTok++;return playVox(ks,o,()=>ttsTr(t,o))}voxMiss(k);voxTok++;return ttsTr(t,o)};
const ttsEn=(t,o={})=>{if(NTTS){if(curAudio){curAudio.pause();curAudio=null}return nativeSay(t,'en-US',(o.rate||(age()<=4?.72:.82))*RF(),o.pitch||1.15,o)}try{if(curAudio){curAudio.pause();curAudio=null}if(!o.keep)speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=(o.rate||(age()<=4?.72:.82))*RF();u.pitch=o.pitch||1.15;if(voice)u.voice=voice;if(o.end){u.onend=o.end;u.onerror=o.end}speechSynthesis.speak(u);return true}catch(e){if(o.end)setTimeout(o.end,300);return false}};
const ttsTr=(t,o={})=>{if(NTTS){if(curAudio){curAudio.pause();curAudio=null}return nativeSay(t,'tr-TR',.95*RF(),1.05,o)}try{if(curAudio){curAudio.pause();curAudio=null}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';u.rate=.95*RF();u.pitch=1.05;if(trVoice)u.voice=trVoice;if(o.end){u.onend=o.end;u.onerror=o.end}speechSynthesis.speak(u);return true}catch(e){if(o.end)setTimeout(o.end,300);return false}};
// yönlendirme: ayara göre Türkçe, İngilizce ya da ikisi; hedef İngilizce kelime/cümle her zaman İngilizce
// kademeli İngilizce: çocuk ilerledikçe talimat önce (ve yalnız) İngilizce; takılırsa Türkçesi yardım olarak gelir
const GL={tr:'',t:0,used:true};
const engFirst=()=>VS.mode==='grow'&&typeof P!=='undefined'&&P&&age()>=5&&(P.learned||[]).length>=30;
const guide=(enI,trI,target='',o={})=>{const en=[enI,target].filter(Boolean).join(' ');
  if(trI&&en&&!o.trFirst&&engFirst()){GL.tr=trI;GL.t=Date.now();GL.used=false;return say(en,o)}
  if(VS.mode==='en'||!trI)return say(en,o);
  if(VS.mode==='tr')return sayTr(trI,{end:target?()=>say(target,Object.assign({keep:true},o)):o.end});
  return sayTr(trI,{end:en?()=>say(en,Object.assign({keep:true},o)):o.end})};
const clip=(key,text)=>say(text);
const sayWord=p=>clip('w-'+p.id,p.en),sayColor=c=>clip('c-'+c.en,c.en),sayNum=n=>clip('n-'+n,NUM[n-1]),sayLetter=l=>clip('l-'+l.toLowerCase(),l);
let ac=null;
const actx=()=>{if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ac&&ac.state==='suspended')ac.resume().catch(()=>{});return ac};
const tone=(f,t0,d,type='triangle',v=.16,f2,force)=>{if(!sfxOn&&!force)return;const a=actx();if(!a)return;try{const t=a.currentTime+t0,o=a.createOscillator(),g=a.createGain();o.type=type==='sine'?'sine':'triangle';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(force?a.destination:FX.out(a));o.start(t);o.stop(t+d+.02)}catch(e){}};
// yumuşak efekt paleti (ses-efekt.js): ahşap tık, su damlası, marimba, pof, çan; renk seçince rengin notası
const FX=SesFx.create({ctx:actx,on:()=>sfxOn,calm:()=>{try{return isCalm()}catch(e){return false}}});
const palNote=hex=>SesFx.noteFor(hex,PAL.map(c=>c.c));
const SFX=Object.assign({},FX.sfx,{paint:hex=>FX.sfx.paint(palNote(hex||(typeof cur!=='undefined'&&cur?cur.c:'')))});
['ok','win','no'].forEach(k=>{const f=SFX[k];SFX[k]=(...a)=>{vib(k);if(k==='ok'&&['fun','unit','journey','games'].includes(scr)){adRec(!missSinceOk);missSinceOk=false}return f(...a)}});
// şarkı motifleri (müzik efektler kapalıyken de çalar)
const MOTIF=[[523,587,659,784],[659,587,523,587],[392,523,659,523],[784,659,587,523]];
const playMotif=i=>MOTIF[i%4].forEach((f,j)=>tone(f,j*.16,.22,'triangle',.12,0,true));

// =============== ekran yönetimi ===============
let scr='',pending=false,gateNext='parent',rec=null,songTok=0;
const TABS=['journey','home','atelier','tales','values','listen','album'];
// Harita bölgeleri: Atölye ve Adım adım Boyama bölgesinde, Değerler Masallar bölgesinde (üstteki ikili seçiciyle)
const NAVMAP={mtrace:'home',atelier:'home',values:'tales'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-sw]');if(!b||b.classList.contains('on'))return;SFX.tap();if(b.dataset.sw==='mtrace'&&mz)mz=null;show(b.dataset.sw,{tab:1})});
const KIDS=['hub','tailor','garage','tell','terra','mtrace','dstory','guess','mystory','move','journey','games','home','path','unit','tales','tale','color','fun','atelier','draw','mix','lines','gallery','listen','song','story','album','hunt','duel','num','pix','dots','values','value','feel','calm','photo','ptale'];
const SUB=['draw','mix','lines','gallery','song','story','num','pix','dots'];
const RENDER={terra:()=>renderTerra(),mtrace:()=>renderMtrace(),settings:()=>{renderParent();renderSettings();renderRem();renderAile()},path:()=>renderPath(),unit:()=>{if(!LS)show('path')},tales:()=>renderTales(),photo:()=>renderPhoto(),values:()=>renderValues(),feel:()=>renderFeel(),calm:()=>renderCalm(),narrate:()=>{narT=null;renderNarrate()},welcome:()=>renderWelcome(),stop:()=>renderStop(),talk:()=>renderTalk(),voice:()=>renderVoice(),home:()=>renderHome(),parent:()=>{renderParent();renderAile();if(typeof pTab==='function')pTab('ozet')},album:()=>renderAlbum(),atelier:()=>renderAtelier(),listen:()=>renderListen(),gallery:()=>renderGallery(),mix:()=>renderMix(),who:()=>renderWho()};
let navStack=[];const JR={view:null,pend:null,back:false,just:null};let duo=null;const NOPUSH=['gate','welcome','register','login','setup','wiz','who','stop','night'];
// çizim tuvalinin kenar uzunluğu: yatayda sol sütunu doldurur (styles.css .split kuralıyla aynı), dikeyde sütun genişliği
const SPLIT_MQ=matchMedia('(orientation:landscape) and (min-width:640px)');
const canvasSide=()=>SPLIT_MQ.matches?Math.round(Math.max(220,Math.min(innerHeight-112,innerWidth*.62,760))):Math.min(document.querySelector('.app').clientWidth-32,720);
// tuval + palet + araçlar + Bitti tek ekranda: telefonda kare tuvali, altındaki yapışık dock ve ara satırlar sığacak kadar küçült
// (en az 220px; tablet/yatay düzende canvasSide aynen kalır).
function fitSide(wrap,dock){const W=canvasSide();if(SPLIT_MQ.matches||!wrap)return W;
  wrap.style.width=wrap.style.height='10px';const top=wrap.getBoundingClientRect().top+(document.scrollingElement.scrollTop||0);
  let below=dock&&dock.offsetParent?dock.offsetHeight:0;const sc=wrap.closest('.scr');
  [...sc.children].filter(e=>e!==wrap&&e!==dock&&e.offsetParent&&!e.classList.contains('fin')&&(wrap.compareDocumentPosition(e)&4)&&(!dock||(dock.compareDocumentPosition(e)&2))&&getComputedStyle(e).position!=='fixed').forEach(e=>{const cs=getComputedStyle(e);below+=e.offsetHeight+parseFloat(cs.marginTop)+parseFloat(cs.marginBottom)});
  const H=(window.visualViewport?visualViewport.height:innerHeight)-top-below-18;return Math.round(Math.max(220,Math.min(W,H)))}
// uzun kelimeler (firefighter) dar ekranda düğmelerin altına girmesin: sığana kadar küçült
const fitTitle=el=>{el.style.fontSize='';requestAnimationFrame(()=>{let f=30;while(f>16&&el.scrollWidth>el.clientWidth+1){f-=2;el.style.fontSize=f+'px'}})};
// yatay şeritte öğeyi ortala; sayfayı dikeyde kaydırmaz (scrollIntoView sayfayı da kaydırıyordu)
function hCenter(box,el){try{if(box.scrollWidth>box.clientWidth){const b=box.getBoundingClientRect(),r=el.getBoundingClientRect();box.scrollLeft=Math.max(0,box.scrollLeft+r.left-b.left-(b.width-r.width)/2)}}catch(e){}}
function show(id,o={}){{const w=document.getElementById('wcOv');if(w)w.remove()}
  if(id==='gallery'){if(P)P.albTop='art';id='album';o=Object.assign({},o,{tab:1});galOpen=true}
  if(JR.back&&!o.tab&&!o.pop&&['home','atelier','listen','path','games'].includes(id))id='journey';
  if(id==='journey')JR.back=false;if(id!=='draw'&&duo){duo=null;duoBar()}
  if(P&&KIDS.includes(id)){if(isNight())id='night';else if(overLimit()&&!(id===scr&&day().grace&&day().sec<day().grace))id='stop'}
  const prev=scr;try{applyCalm()}catch(e){}
  if(['stop','night','welcome','who'].includes(id))navStack=[];
  else if(!o.pop&&prev&&prev!==id&&!NOPUSH.includes(prev)){navStack.push(prev);if(navStack.length>40)navStack.shift();try{history.pushState({bds:1},'')}catch(e){}}
  if(id!=='voice')stopRec();
  if(id!=='fun')run=null;scr=id;stopGame();songTok++;stopSpeech();
  if(rec){try{rec.abort()}catch(e){}rec=null}
  $('win').classList.remove('on');
  document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id));
  touchGuard(id);
  window.scrollTo(0,0);
  if(RENDER[id])RENDER[id]();
}
// =============== çocuk dostu dokunma: kazara yakınlaştırma, kaydırıp yenileme, uzun basınca seçme yok ===============
const DRAW_SCR=['tell','draw','color','mtrace','dstory','dots','pix','num','lines','guess','mix','mystory'];
function touchGuard(id){const h=document.documentElement;h.classList.toggle('kid',KIDS.includes(id));h.classList.toggle('drawing',DRAW_SCR.includes(id))}
{const kid=()=>document.documentElement.classList.contains('kid'),drw=()=>document.documentElement.classList.contains('drawing');
  // iOS Safari: iki parmakla yakınlaştırma (touch-action'ı her zaman dinlemez)
  ['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>{if(kid())e.preventDefault()},{passive:false}));
  document.addEventListener('touchmove',e=>{if(kid()&&e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});
  document.addEventListener('contextmenu',e=>{if(drw()&&!e.target.closest('input,textarea'))e.preventDefault()});
  document.addEventListener('selectstart',e=>{if(drw()&&!e.target.closest('input,textarea'))e.preventDefault()})}
function goBack(fallback){if(navStack.length){try{history.back();return}catch(e){}}show(fallback||'home',{pop:true})}
const overlayOpen=()=>['cele','win','legal','ageWel','jrDlg'].find(id=>$(id).classList.contains('on'));
window.addEventListener('popstate',()=>{
  const ov=overlayOpen();
  if(ov){if(ov==='cele'){skipCele()}else if(ov==='win')$('wStay').hidden?show('home',{pop:true}):$('win').classList.remove('on');else $(ov).classList.remove('on');try{history.pushState({bds:1},'')}catch(e){}return}
  if(navStack.length){show(navStack.pop(),{pop:true});return}
  if(!['hub','journey','welcome','who','stop','night'].includes(scr)){show(P?homeScr():'welcome',{pop:true});try{history.pushState({bds:1},'')}catch(e){}}
});
try{history.replaceState({bds:0},'')}catch(e){}
document.addEventListener('click',e=>{
  actx();
  const bk=e.target.closest('.bk');if(bk){SFX.tap();goBack(bk.dataset.go);return}
  const g=e.target.closest('[data-go]');if(g){SFX.tap();show(g.dataset.go);return}
  const p=e.target.closest('.pic');if(p&&p.dataset.id)openPic(p.dataset.id);
});

// =============== profil kurulumu ===============
let suMode='new',suAge=5,suAv='cat',suLv=1;
function openSetup(mode){
  if(mode!=='edit')return openWizard();
  suMode=mode;const pr=prof();
  suAge=pr.age;suAv=pr.m||pr.av;suLv=pr.lv===undefined?1:pr.lv;
  $('suName').value=pr?pr.name:'';$('suErr').textContent='';
  $('suTitle').textContent=mode==='edit'?'Profili düzenle':(profiles&&profiles.length?'Yeni profil':'Merhaba!');
  $('suText').textContent=mode==='edit'?'Adı, yaşı ve resmi değiştirebilirsiniz.':'Çocuğunuz için bir profil oluşturalım. Oyunlar ve zorluk yaşına göre ayarlanır.';
  $('suCancel').hidden=!(profiles&&profiles.length);
  $('suOk').textContent=mode==='edit'?'Kaydet':'Başla';
  renderSetup();show('setup');
}
// yaş seçilince uygulamanın o yaşa nasıl uyduğunu tek satırda gösteren sıcak önizleme (kurulum sihirbazı + profil düzenleme)
const AGE_PV={3:'Yazısız harita, büyük fırçalar ve sakin tempo',4:'Büyük dokunma alanları, sesli yönergeler ve 1–5 sayılar',5:'İlk harf sesleri, 1–10 sayılar ve konuşma oyunları',6:'Okul Yolum, adım adım çizim ve sayıyla boya',7:'Okul Yolum, kelime yazma, okuma ve sayıyla boya'};
const agePv=a=>AGE_PV[a]?`<p class="age-pv" aria-live="polite"><span aria-hidden="true">✨</span> <b>${a} yaşında:</b> ${AGE_PV[a]}</p>`:'';
function renderSetup(){
  $('suAges').innerHTML=Object.entries(AGE).map(([k,a])=>`<button data-age="${k}"${+k===suAge?' class="sel"':''}><b>${k}</b><span><strong>${a.label}</strong><br>${a.desc}</span></button>`).join('');
  {let pv=$('suAgePv');if(!pv){pv=document.createElement('div');pv.id='suAgePv';$('suAges').after(pv)}pv.innerHTML=agePv(suAge)}
  $('suLv').innerHTML=LVL.map(([a],i)=>`<button data-lv="${i}"${i===suLv?' class="sel"':''}>${a}</button>`).join('');
  const ms=mascotsFor(suAge);$('suAvs').innerHTML=ms.map(m=>`<button data-av="${m.id}"${m.id===suAv?' class="sel"':''} aria-label="${m.name}">${avHtml(m.id)}<small>${m.name}</small></button>`).join('');
}
const suRemap=()=>{if(GUIDE_M[suAv]||/^avatar_/.test(suAv||''))return;const t={m:suAv,av:suAv,age:suAge};fitMascot(t);if(!MSC(t.m)||MSC(t.m).age!==suAge)t.m=(mascotsFor(suAge)[0]||{}).id;suAv=t.m};
$('suAges').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;suAge=+b.dataset.age;suRemap();SFX.tap();renderSetup()});
$('suLv').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;suLv=+b.dataset.lv;SFX.tap();renderSetup()});
$('suAvs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;suAv=b.dataset.av;SFX.tap();const M=MSC(suAv);if(M)sayTr('Merhaba! Ben '+M.name+'.');renderSetup()});
$('suCancel').onclick=()=>show(P?'parent':'who');
$('suOk').onclick=()=>{
  const name=$('suName').value.trim().slice(0,14);
  if(suMode==='edit'){const ch=prof().age!==suAge;Object.assign(prof(),{name:name||prof().name,auto:name&&name!==prof().name?0:prof().auto,age:suAge,av:suAv,lv:suLv},MSC(suAv)?{m:suAv}:{});S.set('profiles',profiles);if(ch)applyAgeLimit();SFX.ok();show('parent');return}
  profiles=profiles||[];
  if(profiles.length>=4){$('suErr').textContent='En fazla 4 profil oluşturabilirsiniz.';return}
  const id='p'+Date.now().toString(36);
  profiles.push({id,name:name||('Çocuk '+(profiles.length+1)),age:suAge,av:suAv});S.set('profiles',profiles);
  const np=blankP();np.limit=AGE_LIMIT[suAge]||50;S.set('p_'+id,np);load(id);SFX.ok();show('home');
};
// =============== ilk giriş sihirbazı (ebeveyn): yaş → seviye → ad → hedef → ilgi → süre → plan → oyun arkadaşı ===============
const GOALS=[['ing','İngilizce kelimeler','Günlük hayattan kelimeler, dinleme ve konuşma'],['okul','Okula destek','MEB ünite sırasıyla okul yolu'],['harf','Harfler ve sayılar','Harf sesleri, harf yazma, sayma ve matematik'],['boya','Boyama ve yaratıcılık','Boyayarak öğrenme, atölye ve Sanat Duvarı'],['deger','Değerler ve duygular','Duyguları tanıma, paylaşma, özür dileme'],['masal','Uyku öncesi masal','Sakin, sesli masallar ve Umi dizisi']];
const INTS=[['hayvan','Hayvanlar','cat',['pets','birds','farm','sea','bugs','wild']],['arac','Araçlar','car',['land','water','air','emergency']],['kraliyet','Prensesler, prensler, şövalyeler','partyhat',['party','clothes','family']],['uzay','Uzay','rocket',['sky','explorers']],['dino','Dinozorlar','trex',['dino']],['muzik','Müzik ve dans','drum',['music']],['mutfak','Mutfak','cake',['fruits','veg','sweets','breakfast','meals','kitchen','drinks']],['doga','Doğa','tree',['plants','weather','beach']],['spor','Spor ve oyun','ball',['sports','toys']]];
const intLabel=(x,g)=>typeof x[1]==='function'?x[1](g):x[1];
const WZN=10;let wz={};
// ilk profil: önce oyna (4 adım); öğrenme planı ilk oyundan sonra ebeveyne sorulur
function openWizard(){const quick=!(profiles&&profiles.length);wz={i:0,g:'',age:0,lv:-1,name:'',m:'',goals:['ing'],ints:[],lim:0,rem:'',mic:micOn,quick,seq:quick?[1,3,8]:[1,2,3,4,5,6,7,8]};show('wiz');wzRender()}
function openPlanWiz(){const p=prof();if(!p||!P)return;wz={i:0,mode:'plan',g:p.g,age:p.age,lv:p.lv||0,name:p.name||'',m:p.m,goals:(P.goals||['ing']).slice(),ints:(P.ints||[]).slice(),lim:P.limit||AGE_LIMIT[p.age]||40,rem:UI.rem||'',mic:micOn,seq:[2,4,5,6,7]};show('wiz');wzRender()}
function wzPlanSave(){const p=prof();p.lv=Math.max(0,wz.lv);S.set('profiles',profiles);P.goals=wz.goals.slice();P.ints=wz.ints.slice();P.limit=wz.lim;P.limitCustom=P.limit!==AGE_LIMIT[p.age];P.planDone=1;save();
  if(wz.mic!==micOn){micOn=wz.mic;S.set('mic',micOn)}if(wz.rem!==(UI.rem||'')){UI.rem=wz.rem;saveUI();try{remApply()}catch(e){}}
  SFX.ok();show(homeScr());toast('Öğrenme planı hazır ✓')}
const wzGo=(t='Devam',dis)=>`<div class="tools"><button class="btn big wz-go"${dis?' disabled':''}>${t}</button></div>`;
const wzChip=(attr,id,on,ic,t,s)=>`<button class="wz-c${on?' sel':''}" data-${attr}="${id}" aria-pressed="${on}">${ic?`<span class="wz-ci">${svgOf(byId(ic)||PICS[0])}</span>`:''}<b>${t}</b>${s?`<small>${s}</small>`:''}</button>`;
function wzPlan(){const nm=wz.name||'Çocuğunuz',G=wz.goals.map(g=>GOALS.find(x=>x[0]===g)).filter(Boolean),I=wz.ints.map(k=>INTS.find(x=>x[0]===k)).filter(Boolean);
  const plan={ing:'Her gün 5–8 yeni İngilizce kelime, dinle-bul oyunları',okul:'Okul yolu: her hafta bir ünite, aralıklı tekrar',harf:'Harf sesleri, harf yazma ve sayı oyunları',boya:'Her gün bir boyama; boyadıkça kelimeyi duyar',deger:'Duygu oyunları ve değerler masalları',masal:'Akşamları sakin bir masal ya da Umi bölümü'};
  return `<h2>${esc(nm)} için plan hazır!</h2><p>Bu planı istediğiniz zaman ebeveyn panelinden değiştirebilirsiniz.</p>
  <ul class="wz-plan"><li><b>Günde ${wz.lim} dakika</b><span>Süre dolunca nazikçe mola verilir.</span></li>${G.map(g=>`<li><b>${g[1]}</b><span>${plan[g[0]]}</span></li>`).join('')}${I.length?`<li><b>Sevdikleri</b><span>${I.map(x=>intLabel(x)).join(', ')} resimleri ve oyunları öne çıkar.</span></li>`:''}${wz.rem?`<li><b>Hatırlatma ${wz.rem}</b><span>Her gün bu saatte kısa bir hatırlatma.</span></li>`:''}</ul>
  <p class="wz-why"><b>Reklam yok.</b> Satın alma bağlantısı yok. Veriler bu cihazda kalır. Ebeveyn bölümleri matematik sorusuyla korunur.</p>
  <p class="small">Devam ederek <a href="privacy.html" target="_blank" rel="noopener">gizlilik politikasını</a> kabul etmiş olursunuz.</p>${wzGo(wz.mode==='plan'?'Planı kaydet':'Cihazı çocuğa verin: Oyun arkadaşını seçsin!')}`}
function wzRender(){const st=wz.seq[wz.i],N=wz.seq.length;
  $('wzDots').innerHTML=`<span class="wz-bar"><i style="width:${Math.round((wz.i+1)/N*100)}%"></i></span><small>${wz.i+1}/${N}</small>`;
  $('wzBack').style.visibility=wz.i||(profiles&&profiles.length)?'visible':'hidden';
  let h='';
  if(st===1)h=`${profiles&&profiles.length?'':'<p class="wz-hi">Merhaba! 3 kısa adımda oyuna başlıyoruz. Öğrenme planını çocuğunuz ilk oyununu oynadıktan sonra 1 dakikada kişiselleştirebilirsiniz.</p>'}<h2>Kaç yaşında?</h2><p>Resimler, oyunlar ve günlük süre yaşına göre ayarlanır.</p><div class="ages">${Object.entries(AGE).map(([k,a])=>`<button data-age="${k}"${+k===wz.age?' class="sel"':''}>${ageArt(+k)}<b>${k}</b><span><strong>${a.label}</strong><br>${a.desc}</span></button>`).join('')}</div>`;
  else if(st===2)h=`<h2>İngilizcesi ne durumda?</h2><p>Okul yolu ve oyunların zorluğu buna göre ayarlanır. Sonra ayarlardan değiştirebilirsiniz.</p><div class="ages lvs">${LVL.map(([a,b],i)=>`<button data-lv="${i}"${i===wz.lv?' class="sel"':''}><b>${i+1}</b><span><strong>${a}</strong><br>${b}</span></button>`).join('')}</div>${wz.mode==='plan'?wzGo('Devam'):''}`;
  else if(st===3)h=`<h2>Adı ne?</h2><p>Oyun arkadaşı ona adıyla seslenecek.</p><input class="name" id="wzName" maxlength="14" autocomplete="off" placeholder="Örneğin Ela ya da Can" value="${esc(wz.name)}"><div class="tools"><button class="btn big" id="wzNext">Devam</button><button class="btn" id="wzSkip">Atla</button></div><p class="small">İsim isteğe bağlı; sonra ebeveyn ayarlarından eklenebilir.</p>`;
  else if(st===4)h=`<h2>${wz.name?esc(wz.name)+' için':'Çocuğunuz için'} neler istiyorsunuz?</h2><p>Birden fazla seçebilirsiniz. Ana sayfa ve günlük plan buna göre hazırlanır.</p><div class="wz-cs">${GOALS.map(([id,t,s])=>wzChip('goal',id,wz.goals.includes(id),'',t,s)).join('')}</div>${wzGo('Devam',!wz.goals.length)}`;
  else if(st===5)h=`<h2>Neleri seviyor?</h2><p>Sevdiği konular öne çıkar. İsterseniz atlayabilirsiniz.</p><div class="wz-cs wz-is">${INTS.map(x=>wzChip('int',x[0],wz.ints.includes(x[0]),x[2],intLabel(x))).join('')}</div>${wzGo(wz.ints.length?'Devam':'Atla')}`;
  else if(st===6){const rec=AGE_LIMIT[wz.age]||40;h=`<h2>Günlük süre ve hatırlatma</h2><p>Önerilen süre ${wz.age} yaş için ${rec} dakika.</p>
    <label class="f">Günlük oyun süresi</label><div class="seg wz-seg">${[15,20,30,40,50,60].map(m=>`<button data-lim="${m}"${m===wz.lim?' class="sel"':''}>${m} dk${m===rec?' ✓':''}</button>`).join('')}</div>
    <label class="f">Günlük hatırlatma</label><div class="seg wz-seg">${[['','Kapalı'],['17:30','17:30'],['18:30','18:30'],['19:30','19:30']].map(([v,t])=>`<button data-rem="${v}"${v===wz.rem?' class="sel"':''}>${t}</button>`).join('')}</div>
    <label class="f">Sesli oyunlar için mikrofon</label><div class="seg wz-seg"><button data-mic="1"${wz.mic?' class="sel"':''}>Kullanılsın</button><button data-mic="0"${wz.mic?'':' class="sel"'}>Kullanılmasın</button></div>
    <p class="small">Mikrofon yalnızca çocuk "Sen söyle" düğmesine bastığında birkaç saniye açılır; uygulama ses kaydı saklamaz. Ses, cihazın konuşma tanıma hizmetinde (Google ya da Apple) işlenebilir. Cihaz ilk kullanımda ayrıca izin ister.</p>${wzGo()}`}
  else if(st===7)h=wzPlan();
  else h=`<h2>${wz.name?esc(wz.name)+', rehberini':'Rehberini'} seç!</h2><p>Umi mi, Babi mi? Dokun, seninle tanışsın.</p><div class="wz-m wz-guides">${['umi','babi'].map(g=>guideBtn(g,`data-m="${g}"`,g===wz.m?'sel':'')).join('')}</div><div class="err" id="wzErr"></div><div class="tools"><button class="btn big" id="wzOk"${wz.m?'':' disabled'}>Başlayalım!</button></div>`;
  $('wzBody').innerHTML=h;$('wzBody').scrollTop=0;try{window.scrollTo(0,0)}catch(e){}
  $('wzBody').querySelectorAll('.wz-ci').forEach(s=>{const p=byId(s.parentNode.dataset.int?INTS.find(x=>x[0]===s.parentNode.dataset.int)[2]:'');if(p)paintC(s,p)});
  if(st===3)setTimeout(()=>{try{$('wzName').focus()}catch(e){}},60)}
const tog=(L,v)=>L.includes(v)?L.filter(x=>x!==v):L.concat(v);
const FRIEND_BG=['#ffe08a','#bfe8ff','#ffc9de','#c8f2c2'];
$('wzBody').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SFX.tap();const d=b.dataset;
  if(d.age){const same=wz.pvAge===+d.age;wz.age=+d.age;wz.pvAge=wz.age;wz.m='';wz.lim=AGE_LIMIT[wz.age]||40;clearTimeout(wz.pvT);
    const go=()=>{if(wz.pvAge!==wz.age)return;wz.pvAge=null;wz.i++;wzRender()};if(same)return go();
    $('wzBody').querySelectorAll('[data-age]').forEach(x=>x.classList.toggle('sel',x===b));let pv=$('wzAgePv');if(!pv){pv=document.createElement('div');pv.id='wzAgePv'}b.after(pv);pv.innerHTML=agePv(wz.age);try{pv.scrollIntoView({block:'nearest',behavior:reducedMotion()?'auto':'smooth'})}catch(_){}
    wz.pvT=setTimeout(go,reducedMotion()?2200:1600)}
  else if(d.lv){wz.lv=+d.lv;if(wz.mode==='plan')wzRender();else{wz.i++;wzRender()}}
  else if(b.id==='wzNext'){wz.name=$('wzName').value.trim().slice(0,14);wz.i++;wzRender()}
  else if(b.id==='wzSkip'){wz.name='';wz.i++;wzRender()}
  else if(d.goal){wz.goals=tog(wz.goals,d.goal);wzRender()}
  else if(d.int){wz.ints=tog(wz.ints,d.int);wzRender()}
  else if(d.lim){wz.lim=+d.lim;wzRender()}
  else if(d.rem!==undefined){wz.rem=d.rem;wzRender()}
  else if(d.mic){wz.mic=d.mic==='1';wzRender()}
  else if(b.classList.contains('wz-go')){if(wz.mode==='plan'&&wz.i>=wz.seq.length-1)wzPlanSave();else{wz.i++;wzRender()}}
  else if(d.m){wz.m=d.m;sayTr(`Merhaba${wz.name?' '+wz.name:''}! Ben ${MSC(wz.m).name}.`);wzRender();if(wz.mode!=='plan'&&wz.seq[wz.i]===8){const my=wz;setTimeout(()=>{if(wz===my&&!my.fin&&$('wzOk'))wzDone()},700)}}
  else if(b.id==='wzOk')wzDone()});
$('wzBody').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='wzName'){e.preventDefault();$('wzNext').click()}});
$('wzBack').onclick=()=>{SFX.tap();if(wz.i>0){wz.i--;wzRender()}else if(wz.mode==='plan')show('journey');else if(profiles&&profiles.length)show(P?'parent':'who')};
function wzDone(){if(wz.fin)return;profiles=profiles||[];
  if(profiles.length>=4){$('wzErr').textContent='En fazla 4 profil oluşturabilirsiniz.';return}
  wz.fin=1;const id='p'+Date.now().toString(36);
  profiles.push({id,name:wz.name||('Çocuk '+(profiles.length+1)),auto:wz.name?0:1,age:wz.age,av:wz.m,m:wz.m,lv:Math.max(0,wz.lv)});S.set('profiles',profiles);
  const np=blankP();np.limit=wz.lim||AGE_LIMIT[wz.age]||50;np.limitCustom=np.limit!==AGE_LIMIT[wz.age];np.goals=wz.goals.slice();np.ints=wz.ints.slice();if(wz.quick)np.planAsk=1;S.set('p_'+id,np);
  if(wz.mic!==micOn){micOn=wz.mic;S.set('mic',micOn)}
  if(wz.rem!==(UI.rem||'')){UI.rem=wz.rem;saveUI();try{remApply()}catch(e){}}
  load(id);SFX.ok();show(homeScr())}
function renderKidSw(){const el=$('kidSw');if(!el)return;const o=(profiles||[]).filter(x=>x.id!==(prof()||{}).id);el.hidden=!o.length;
  el.innerHTML=o.length?`<small>Kardeşe geç</small>`+o.slice(0,4).map(x=>`<button data-pid="${x.id}" aria-label="${esc(x.name||'Çocuk')} profiline geç">${avHtml(x.av)}<span>${esc(x.name||'')}</span></button>`).join(''):''}
$('kidSw').addEventListener('click',e=>{const b=e.target.closest('[data-pid]');if(!b)return;load(b.dataset.pid);SFX.ok();const p=prof();if(p.name)say('Hello, '+p.name+'!');show('journey');toast(`${p.name||'Profil'} oynuyor`)});
// profil rozeti: yaşa göre renkli halka + yazısız yaş (mum), profil değişince "merhaba" zıplaması; kardeşe tek dokunuşla geçiş
const AGE_RING={3:'#ff8a65',4:'#ffca28',5:'#66bb6a',6:'#42a5f5',7:'#ab47bc'};
const candles=n=>`<svg viewBox="0 0 ${n*9+2} 18" aria-hidden="true">${[...Array(n)].map((_,i)=>`<rect x="${2+i*9}" y="7" width="5" height="10" rx="1.5" fill="${['#ef5350','#42a5f5','#66bb6a','#ffca28','#ab47bc','#ff8a65','#26c6da'][i%7]}" stroke="#1d2a6b" stroke-width="1"/><path d="M${4.5+i*9} 1.5c1.8 2 1.8 3.6 0 4.6-1.8-1-1.8-2.6 0-4.6z" fill="#ffb300"/>`).join('')}</svg>`;
let meLast=null;
function meBadge(p){const m=$('jrMe');if(!m||!p)return;const a=p.age||5;m.style.setProperty('--ring',AGE_RING[a]||'#66bb6a');$('jrAge').innerHTML=candles(a);
  m.setAttribute('aria-label',`Kim oynuyor? ${p.auto?'':(p.name||'')} ${a} yaş`.replace(/\s+/g,' ').trim());
  if(meLast&&meLast!==p.id&&!reducedMotion()){m.classList.remove('hello');void m.offsetWidth;m.classList.add('hello');setTimeout(()=>m.classList.remove('hello'),900)}meLast=p.id;
  const o=(profiles||[]).filter(x=>x.id!==p.id),sb=$('jrSib');sb.hidden=!o.length;
  if(o.length){const x=o.length===1?o[0]:null;sb.dataset.pid=x?x.id:'';sb.innerHTML=x?avHtml(x.av):`<span class="jr-sib-n" aria-hidden="true">+${o.length}</span>`;sb.setAttribute('aria-label',x?`${x.name||'Kardeş'} profiline geç`:'Kim oynuyor?')}}
$('jrSib').onclick=()=>{const id=$('jrSib').dataset.pid;if(!id){SFX.tap();show('who');return}load(id);SFX.ok();const p=prof();if(p.name)say('Hello, '+p.name+'!');show('journey');toast(`${p.name||'Profil'} oynuyor`)};
const WHO_C=['#ffb74d','#4fc3f7','#81c784','#f48fb1','#b39ddb'];
function renderWho(){
  $('whoList').innerHTML=profiles.map((p,i)=>{const d=S.get('p_'+p.id,null)||{};return `<button data-pid="${p.id}" style="--wc:${WHO_C[i%WHO_C.length]}" aria-label="${esc(p.name||'Çocuk')} oynuyor"><span class="who-av">${avHtml(p.av)}</span><b>${esc(p.name||'Çocuk')}</b><small>${p.age||''} yaş · ★ ${d.stars||0}</small></button>`}).join('')+(profiles.length<4?`<button class="who-add" id="whoAdd" aria-label="Yeni profil ekle"><span class="who-av">+</span><b>Ekle</b><small>ebeveyn</small></button>`:'');
}
$('whoPar').onclick=()=>openGate('parent');
$('whoList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='whoAdd'){SFX.tap();openGate(()=>openSetup('new'),'Yeni profil eklemek için lütfen bir ebeveyn devam etsin.');return}load(b.dataset.pid);SFX.ok();const p=prof();if(p.name)say('Hello, '+p.name+'!');show(homeScr())});

// =============== günlük görev ve seri ===============
const QUEST=[{k:'col',t:'Bir resim boya',go:'boya',ic:'🖍️'},{k:'win',t:'Bir oyun turu bitir',go:'games',ic:'🎲'},{k:'art',t:'Dinle ya da masal',go:'listen',ic:'🎧'}];
const quest=()=>{if(P.quest.d!==dk())P.quest={d:dk(),c:{}};return P.quest};
function questDo(k){
  jrHit(k);
  const q=quest();if(q.c[k])return;q.c[k]=true;
  if(QUEST.every(x=>q.c[x.k])&&!q.c.all){q.c.all=true;const y=dkOff(1);P.streak.n=P.streak.last===y?P.streak.n+1:(P.streak.last===dk()?P.streak.n:1);P.streak.last=dk();P.garden=(P.garden||0)+1;P.stars+=2;setTimeout(()=>{SFX.win();toast(`Görevler tamam! +2 yıldız · Bahçende yeni bir çiçek açtı`);say('All done for today! Amazing!')},1200)}
  save();
}
function renderQuest(){
  const q=quest(),n=P.garden||0;
  $('quest').innerHTML=`<div class="qh"><span>Bugünün görevleri</span><button class="garden" id="garden" aria-label="Bahçem: ${n} çiçek">${gardenSvg(n)}<span>${n?n+' çiçek':'Bahçem'}</span></button></div><ul>${QUEST.map(x=>`<li class="${q.c[x.k]?'ok':''}"><button data-qg="${x.go}" aria-label="${esc(x.t)}"><i>${q.c[x.k]?'✓':''}</i><span class="qic" aria-hidden="true">${x.ic}</span><span>${x.t}</span><b>▸</b></button></li>`).join('')}</ul>`;
}
$('quest').addEventListener('click',e=>{const b=e.target.closest('[data-qg]');if(!b)return;SFX.tap();const g=b.dataset.qg;
  if(g==='boya'){const ps=agePics().filter(p=>!hasFill(p));openPic((shuf(ps.length?ps:agePics())[0]||PICS[0]).id)}else show(g)});

// =============== ana sayfa ===============
function renderAgeWorld(){const A=AP(),m=byId(A.mascot)||PICS[0],M=myMascot();
  $('ageWorld').innerHTML=`<span class="aw-i">${M?'':svgOf(m)}</span><span class="aw-t"><b>${A.world} dünyası</b><small>${age()} yaş · ${A.months} · ${agePics().length} resim</small></span><span class="awt">${A.focus}</span>`;if(!mascotInto($('ageWorld').querySelector('.aw-i')))paintWith($('ageWorld').querySelector('.aw-i'),defaultFill(m))}
$('ageWorld').addEventListener('click',()=>{SFX.tap();showAgeWelcome()});
function renderHome(){
  const p=prof();$('ageWorld').after($('buddy'));$('toGames').after($('forYou'));$('forYou').after($('quest'));$('inst').after($('pSun'));
  setAv($('meAv'),p.av);renderAgeBar();renderGamesCard();renderKidSw();wkBadge();wkApply();
  $('meName').textContent=p.name&&!p.auto?`Merhaba ${p.name}!`:'Merhaba!';
  $('ageTag').textContent=cfg().label+' · Boya, dinle, söyle!';
  $('starN').textContent=P.stars;
  renderQuest();renderForYou();
  applyAgeLook();fixTheme();renderAgeWorld();hwTake();renderBuddy();renderBoboBanner();renderHwCard();renderPathCard();buddyHello();
  ['talk','voice','hunt','duel'].forEach(k=>{const el=$('to'+k[0].toUpperCase()+k.slice(1));if(el)el.hidden=!AP().fam.includes(k)});ageHome();
  const th=THEMES.find(t=>t.id===P.theme),grp=GROUPS.find(g=>g.id===th.g);
  $('groups').innerHTML=GROUPS.filter(g=>ageSubs(g).length).map(g=>{const ids=g.subs.map(s=>s.id),n=PICS.filter(x=>ids.includes(x.th)&&ageOK(x)),d=n.filter(x=>P.done.includes(x.id)).length;return `<button data-gr="${g.id}"${g===grp?' class="sel"':''}><span class="gi" data-ic="${g.icon}">${svgOf(byId(g.icon)||PICS[0])}</span><b>${g.tr}</b><small>${d}/${n.length}</small></button>`}).join('');
  $('groups').querySelectorAll('.gi').forEach(s=>paint(s,byId(s.dataset.ic)));
  $('tabs').innerHTML=ageSubs(grp).map(t=>{const n=PICS.filter(x=>x.th===t.id&&ageOK(x)),d=n.filter(x=>P.done.includes(x.id)).length;return `<button data-th="${t.id}"${t.id===P.theme?' class="sel"':''} aria-label="${esc(t.tr)}">${n[0]?`<span class="tb-ic" data-ic="${n[0].id}" aria-hidden="true">${svgOf(n[0])}</span>`:''}${t.tr}<small>${d}/${n.length}</small></button>`}).join('');
  $('tabs').querySelectorAll('.tb-ic').forEach(e=>paintWith(e,defaultFill(byId(e.dataset.ic)||PICS[0])));
  {const sel=$('groups').querySelector('.sel');if(sel)hCenter($('groups'),sel)}
  const q=trNorm($('picQ').value);$('groups').hidden=!!q;$('tabs').hidden=!!q;
  const list=(q?PICS.filter(x=>trNorm(x.tr).includes(q)||x.en.includes(q)):PICS.filter(x=>x.th===P.theme)).filter(ageOK);picSug(list.length?null:q);
  $('grid').innerHTML=list.map(x=>`<button class="pic" data-id="${x.id}">${svgOf(x)}<b>${x.en}</b><span>${x.tr}</span>${P.learned.includes(x.id)?'<i class="star" aria-label="öğrenildi">★</i>':''}</button>`).join('');
  $('grid').querySelectorAll('.pic').forEach(b=>paint(b,byId(b.dataset.id)));
  updTimer();
}
// çıkmaz sokak yok: arama boşsa ya da yaş bir kategoriyi boşalttıysa Umi 3 renkli resim önerir (yol.js)
function picSug(q){const el=$('picSug');if(!el)return;if(q===null){el.hidden=true;picSug.k='';return}
  const pool=PICS.filter(ageOK),cur0=THEMES.find(t=>t.id===P.theme),fav=q?P.theme:null,ids=Yol.suggest(q,q?pool:pool.filter(x=>cur0&&THEMES.some(t=>t.id===x.th&&t.g===cur0.g)).concat(pool),{fav,seed:dk()+pid});
  el.hidden=false;$('sugG').innerHTML=ids.map(id=>{const p=byId(id);return `<button class="pic sug-c" data-id="${id}" aria-label="${esc(p.tr)}">${svgOf(p)}<b lang="en">${p.en}</b></button>`}).join('');
  $('sugG').querySelectorAll('.sug-c').forEach(b=>paintWith(b,defaultFill(byId(b.dataset.id))));
  if(!$('sugBobo').childElementCount){$('sugBobo').innerHTML=boboHtml();try{boboInto($('sugBobo'))}catch(e){}}
  const k=(q||'')+'|'+P.theme;if(picSug.k!==k){picSug.k=k;clearTimeout(picSug.t);picSug.t=setTimeout(()=>{if(!$('picSug').hidden)guide('How about these?','Bunlardan birini boyayalım mı?')},q?900:300)}}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;P.theme=b.dataset.th;save();SFX.tap();renderHome();say(THEMES.find(x=>x.id===P.theme).en)});
$('groups').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const g=GROUPS.find(x=>x.id===b.dataset.gr);P.lastSub=P.lastSub||{};const cur0=THEMES.find(t=>t.id===P.theme);if(cur0)P.lastSub[cur0.g]=P.theme;const subs=ageSubs(g);P.theme=(subs.find(s=>s.id===P.lastSub[g.id])||subs[0]).id;save();SFX.tap();renderHome();say(g.en)});
const AP=()=>AGEP[age()]||AGEP[5];
const nKeys=p=>new Set(keysOf(p)).size;
const ageOK=p=>{if(isLocked(p))return false;if(p.minAge&&age()<p.minAge)return false;const A=AP();if(p.th==='numbers')return +p.id.slice(3)<=A.maxNum;return (!A.subs||A.subs.includes(p.th))&&nKeys(p)<=A.maxR};
const agePics=()=>PICS.filter(ageOK);
const ageSubs=g=>g.subs.filter(s=>PICS.some(p=>p.th===s.id&&ageOK(p)));
function fixTheme(){if(!PICS.some(p=>p.th===P.theme&&ageOK(p))){const s=THEMES.find(t=>PICS.some(p=>p.th===t.id&&ageOK(p)));if(s)P.theme=s.id}}
function applyAgeLook(){try{document.documentElement.dataset.age=age();document.documentElement.classList.toggle('fullnav',!!(P&&P.fullNav));document.documentElement.classList.toggle('quiet',age()<=4&&!(P&&P.fullNav));const b=ageBand();document.documentElement.classList.toggle('band-mini',b==='mini');document.documentElement.classList.toggle('band-big',b==='big')}catch(e){}}
// yaşa göre düzen (yas-uyum.js): mini = 3–4 yaş, big = 5–7 yaş ya da ebeveynin "tam menü" ayarı
document.querySelectorAll('.seg2 button').forEach(b=>{const m=b.textContent.trim().match(/^(\S+)\s+(.+)$/);if(!m||b.querySelector('span'))return;b.setAttribute('aria-label',m[2]);b.innerHTML=`<i aria-hidden="true">${m[1]}</i> <span>${m[2]}</span>`});
const ageBand=()=>AgeFit.band(age(),!!(P&&P.fullNav));
const layOf=(scr,b)=>Object.assign({anchor:AgeFit.LAYOUT[scr].anchor},AgeFit.LAYOUT[scr][b]);
function ageHome(){try{const b=ageBand();renderAgeShelf(b);$('pathCard').hidden=b==='big';AgeFit.arrange($('home'),layOf('home',b),'Büyükler için')}catch(e){}}
function renderAgeShelf(b){const el=$('ageShelf');if(!el||!P)return;const L=AgeFit.shelfFor(b,P.agePin);el.hidden=!L.length;if(!L.length){el.innerHTML='';return}
  const sub=k=>{if(k==='path'){const u=uNow(),d=srsDue().length;return `${u.no}. adım · ${esc(u.tr)}${d?` · ${d} tekrar`:''}`}return {steps:'Sıradaki çizim dersi',guess:'Bir büyüğünle oyna',mystory:'Kahramanını seç, masalı kur'}[k]};
  const tt=x=>x.k==='path'&&age()<7?'Kelime Yolum':x.t;
  el.innerHTML=`${b==='big'?'<h3 class="as-h">Bugün ne yapalım?</h3>':''}<div class="as-g">${L.map(x=>`<button data-as="${x.k}" aria-label="${tt(x)}"><span class="as-i" aria-hidden="true">${x.ic}</span><b>${tt(x)}</b><small>${sub(x.k)}</small></button>`).join('')}</div>`}
$('ageShelf').addEventListener('click',e=>{const b=e.target.closest('[data-as]');if(!b)return;SFX.tap();const k=b.dataset.as;
  if(k==='steps')openDraw('steps');else if(k==='path')show('path');else if(k==='guess')openGuess();else if(k==='mystory')openMyStory()});
// yetenek sinyali: "büyük" bir etkinliği bitirmek; 3–4 yaşta ebeveyne öneri olur
function ageSig(k){try{if(!P)return;P.sig=P.sig||{};P.sig[k]=(P.sig[k]||0)+1;save()}catch(e){}}
const PLURAL=new Set(['grapes','peas','socks','gloves','glasses','meatballs','crayons','fireworks','tomato slices','sunglasses','roller skates','birthday candles','trousers','scissors','blocks','cherries']);
function sentenceOf(p){const w=p.en;if(p.th==='numbers')return{en:`This is number ${w}.`,tr:`Bu ${p.tr} sayısı.`};
  if(['family','body'].includes(p.th))return{en:`This is my ${w}.`,tr:`Bu benim ${p.tr}${p.th==='body'?'ım':'m'}.`};
  if(PLURAL.has(w)||p.pl)return{en:`These are ${w}.`,tr:`Bunlar ${p.tr}.`};
  return{en:`This is ${/^[aeiou]/.test(w)?'an':'a'} ${w}.`,tr:`Bu bir ${p.tr}.`}}
function renderWordStrip(p){const m=AP().word,w=p.en,F=w[0].toUpperCase(),spk='<button class="round ws-say" data-say="1" aria-label="Dinle"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/></svg></button>';
  let h='';
  if(m==='listen')h=`${spk}<b class="ws-big">${esc(w)}</b>`;
  else if(m==='word')h=`${spk}<b class="ws-big">${esc(w)}</b><span>${esc(p.tr)}</span>`;
  else if(m==='letter')h=`${spk}<b class="ws-big"><span class="fl">${esc(w[0])}</span>${esc(w.slice(1))}</b><span>${esc(p.tr)} · <b>${F}</b> harfiyle başlar</span>`;
  else if(m==='spell')h=`${spk}<span class="tiles" lang="en">${[...w].map(c=>c===' '||c==='-'?'<i class="gap"></i>':`<button data-l="${c}">${c.toUpperCase()}</button>`).join('')}</span><span>${esc(p.tr)} · ${w.replace(/[^a-z]/g,'').length} harf</span>`;
  else{const s=sentenceOf(p);h=`${spk}<span class="sent">${s.en.split(' ').map(x=>`<button data-w="${esc(x.replace(/[.]/g,''))}">${esc(x)}</button>`).join(' ')}</span><span>${esc(s.tr)}</span>`}
  $('wStrip').className='wstrip ws-'+m;$('wStrip').innerHTML=h}
$('wStrip').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SFX.tap();
  if(b.dataset.say){if(AP().word==='sentence')say(sentenceOf(pic).en);else sayWord(pic);return}
  if(b.dataset.l){b.classList.add('on');setTimeout(()=>b.classList.remove('on'),500);sayLetter(b.dataset.l.toUpperCase());return}
  if(b.dataset.w)say(b.dataset.w)});
// sıradaki / önceki resim
function seqPics(){const L=[];GROUPS.forEach(g=>g.subs.forEach(s=>PICS.forEach(p=>{if(p.th===s.id&&ageOK(p))L.push(p)})));return L}
function stepPic(dir){const L=seqPics();if(!L.length)return;let i=L.indexOf(pic);if(i<0)i=0;
  let n=null;if(dir>0){for(let k=1;k<=L.length;k++){const c=L[(i+k)%L.length];if(!P.done.includes(c.id)){n=c;break}}if(!n)n=L[(i+1)%L.length]}else n=L[(i-1+L.length)%L.length];
  if(n.th!==P.theme){P.theme=n.th;save()}SFX.flip();openPic(n.id)}
function picPos(){const L=PICS.filter(p=>p.th===pic.th&&ageOK(p)),t=THEMES.find(t=>t.id===pic.th);const i=L.indexOf(pic);$('pPos').textContent=i<0?(t?t.tr:''):`${t?t.tr:''} · ${i+1} / ${L.length}`}
$('pPrev').onclick=()=>stepPic(-1);$('pNext').onclick=()=>stepPic(1);$('dNext').onclick=()=>stepPic(1);$('dHome').onclick=()=>{SFX.tap();show('home')};
// yaş dünyası karşılama
function showAgeWelcome(){const A=AP(),m=byId(A.mascot)||PICS[0],M=myMascot();
  $('awBody').innerHTML=`<div class="aw-m">${M?'':svgOf(m)}</div><small>${age()} yaş · ${A.months}</small><h2>${M?'Ben '+M.name+'! ':''}${A.hello}</h2><p class="awt">${A.focus}</p><ul>${A.changes.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`;
  if(!mascotInto($('awBody').querySelector('.aw-m')))paintWith($('awBody').querySelector('.aw-m'),defaultFill(m));$('ageWel').classList.add('on');setTimeout(()=>sayTr((M?'Ben '+M.name+'! ':'')+A.hello+' '+A.focus),300)}
$('awGo').onclick=()=>{$('ageWel').classList.remove('on');SFX.ok()};
const trNorm=s=>(s||'').toLocaleLowerCase('tr').trim();
$('picQ').addEventListener('input',()=>renderHome());
const sibs=(p,ex)=>{let a=PICS.filter(x=>x.th===p.th&&x!==ex&&ageOK(x));if(a.length<5){const t=THEMES.find(t=>t.id===p.th),ids=t?GROUPS.find(g=>g.id===t.g).subs.map(s=>s.id):[p.th];a=PICS.filter(x=>ids.includes(x.th)&&x!==ex&&x.th!=='numbers'&&ageOK(x));if(a.length<3)a=agePics().filter(x=>x!==ex&&x.th!=='numbers')}return a};
// Oyun Güneşi (sure.js): çocukta rakam yok; güneş/ay süre ilerledikçe alçalır. Dakikalar yalnızca ebeveyn panelinde
function updTimer(){const el=$('pSun');if(!el||!P)return;const used=day().sec,L=P.limit*60,ph=PlaySun.phase(used,L),moon=isCalm()||TimeOfDay.part(new Date())==='evening',k=ph+'|'+moon+'|'+Math.round(PlaySun.frac(used,L)*100);
  if(el.dataset.k===k)return;el.dataset.k=k;el.innerHTML=PlaySun.svg(used,L,{moon});el.setAttribute('aria-label',PlaySun.label(used,L));el.dataset.ph=ph}

// =============== boyama ===============
let cur=PAL[0],pic=PICS[0];
const FIN_HTML='<b>Bitti </b><span class="fin-c" aria-hidden="true">✓</span>';
function openPic(id){
  pic=byId(id);P.fills[pic.id]=P.fills[pic.id]||{};$('cDone').hidden=false;
  $('cTitle').innerHTML=`${pic.en}<small>${pic.tr}</small>`;fitTitle($('cTitle'));
  $('done').classList.remove('on');$('dLive').hidden=true;$('page').classList.remove('yay');$('cname').textContent='';
  show('color');setErase(false);renderPal();$('mcPanel').hidden=true;renderWordStrip(pic);picPos();pUndoState();$('pDock').classList.toggle('big',ptools().big);$('pTex').hidden=!ptools().texture;if(!ptools().texture)texTray(false,'p');$('pStamp').hidden=!ptools().stamp;if(!ptools().stamp&&stampOn)setStamp(false);
  if(paintMode()==='tap'){$('page').innerHTML=svgOf(pic);paint($('page'),pic);$('paintHint').textContent='Bir renk seç, boyamak istediğin yere dokun.'}
  else{setupFinger();$('paintHint').textContent=paintMode()==='finger'?'Parmağınla içini boya! Çizgilerin dışına taşmaz.':'Parmağınla boya ya da hızlıca dokun, içi dolsun!'}
  setStamp(false);texTray(false);renderStamps();SFX.tap();sayWord(pic);
}
// ---- palet + kendi rengini yap ----
const hex2rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const hsl2hex=(h,s,l)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return '#'+[f(0),f(8),f(4)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('')};
function mixName(hex){const [r,g,b]=hex2rgb(hex).map(v=>v/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),L=(mx+mn)/2,d=mx-mn;
  if(d<.1)return L>.85?{en:'white',tr:'beyaz'}:L<.2?{en:'black',tr:'siyah'}:{en:'grey',tr:'gri'};
  let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360;
  const pick=n=>PAL.find(p=>p.en===n);let base=h<15||h>=340?'red':h<42?(L<.38?'brown':'orange'):h<68?'yellow':h<170?'green':h<255?'blue':h<290?'purple':'pink';
  const p=pick(base);return L>.68?{en:'light '+p.en,tr:'açık '+p.tr}:L<.3&&base!=='brown'?{en:'dark '+p.en,tr:'koyu '+p.tr}:{en:p.en,tr:p.tr}}
function renderPal(){const my=(P&&P.myColors)||[];
  const A=AP();if(!A.pal.includes(cur.en)&&!cur.mine)cur=PAL.find(c=>c.en===A.pal[0]);
  $('pal').className='pal pal-'+A.pal.length;$('pal').innerHTML=PAL.map((c,i)=>A.pal.includes(c.en)?`<button style="background:${c.c}" data-i="${i}" aria-label="${c.en}"${cur===c?' class="sel"':''}></button>`:'').join('')+(A.custom&&ptools().custom?my:[]).map((c,i)=>`<button style="background:${c}" data-mc="${i}" aria-label="benim rengim"${cur&&cur.c===c&&cur.mine?' class="sel"':''}></button>`).join('')+(A.custom&&ptools().custom?`<button class="mcadd" id="mcAdd" aria-label="Kendi rengini yap">+</button>`:'');if(age()>=5)$('pal').insertAdjacentHTML('beforeend',(window.BDS_TERRARIUM_V2_PACK09&&window.BDS_COLORING_V2_PACK09?`<button class="pal-dice" id="pDice" aria-label="Umi renk önersin">${window.BDS_TERRARIUM_V2_PACK09.renderColorDiceSvg({uid:'pdc'}).replace(/ role="img"/,'').replace(/ aria-label="[^"]*"/,' aria-hidden="true"')}</button>`:''))}
$('pal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='pDice'){diceRoll(b);return}
  if(b.id==='mcAdd'){SFX.tap();$('mcPanel').hidden=!$('mcPanel').hidden;mcUpd();return}
  if(b.dataset.mc!==undefined){const c=P.myColors[+b.dataset.mc];cur=Object.assign({c,mine:1},mixName(c))}else cur=PAL[+b.dataset.i];boboCol(cur&&cur.c);
  setErase(false);if(stampOn){renderStampTray();const L=picStamps(pic.id),st=L[stpSel];if(st&&st.c&&!(Damga.byK(st.k)||{}).fixed&&st.c!==cur.c){pSnap();const M=L.slice();M[stpSel]=Object.assign({},st,{c:cur.c});setStamps(M)}}SFX.paint(cur.c);$('pal').querySelectorAll('button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');$('cname').innerHTML=`<b>${cur.en}</b> · ${cur.tr}`;if(cur.mine)say(cur.en);else sayColor(cur)});
const mcUpd=()=>{const h=+$('mcH').value,l=+$('mcL').value,c=hsl2hex(h,h>=360?0:85,l);$('mcPrev').style.background=c;const n=mixName(c);$('mcName').textContent=`${n.tr} · ${n.en}`;return c};
['mcH','mcL'].forEach(id=>$(id).addEventListener('input',mcUpd));
$('mcX').onclick=()=>{SFX.tap();$('mcPanel').hidden=true};$('page').addEventListener('pointerdown',()=>{if(!$('mcPanel').hidden)$('mcPanel').hidden=true},true);
$('mcOk').onclick=()=>{const c=mcUpd();boboCheer('surprised');P.myColors=[c,...(P.myColors||[]).filter(x=>x!==c)].slice(0,6);save();cur=Object.assign({c,mine:1},mixName(c));renderPal();$('mcPanel').hidden=true;SFX.ok();say(cur.en);$('cname').innerHTML=`<b>${cur.en}</b> · ${cur.tr}`};
renderPal();
// ---- boyama araçları (boya-arac.js): Geri al, Silgi, basılı tutunca "Baştan"; 3–4 yaşta parmağı gezdirince boyar ----
const PH_=PaintKit.hist();let eraseOn=false;
function ptools(){return PaintKit.tools(age())}
function setErase(on){eraseOn=!!on;if(eraseOn&&stampOn)setStamp(false);const b=$('pErase');if(b){b.classList.toggle('on',eraseOn);b.setAttribute('aria-pressed',eraseOn?'true':'false')}$('page').classList.toggle('erasing',eraseOn);if(eraseOn)$('pal').querySelectorAll('button').forEach(x=>x.classList.remove('sel'))}
function pUndoState(){const b=$('pUndo');if(b)b.disabled=!PH_.size(pic.id)}
function repaintPic(){if(paintMode()==='tap')paint($('page'),pic);else setupFinger();renderStamps()}
const pSnap=()=>{PH_.push(pic.id,{f:P.fills[pic.id]||{},s:(P.stamps&&P.stamps[pic.id])||[],t:(P.fillT&&P.fillT[pic.id])||{}});pUndoState()};
// ---- Sihirli Damgalar (damga.js): seçili renkle basılır, resimle birlikte saklanır, Geri al / Baştan ile kalkar ----
let stampOn=false,stampK='star',stpSel=-1,stpDrag=null;
const picStamps=id=>(P.stamps&&P.stamps[id])||[];
function renderStamps(fresh){const pg=$('page');if(!pg||!pic)return;let L=pg.querySelector('.stp-layer');
  if(!L){pg.insertAdjacentHTML('beforeend','<svg class="stp-layer" viewBox="0 0 300 300" aria-hidden="true"></svg>');L=pg.querySelector('.stp-layer')}
  L.innerHTML=picStamps(pic.id).map((st,i)=>Damga.g(st,[i===fresh?'stp-new':'',stampOn&&i===stpSel?'stp-sel':''].join(' ').trim())).join('')}
function renderStampTray(){const t=$('pStamps');if(!t)return;t.classList.toggle('big',ptools().big);
  t.innerHTML=Damga.STAMPS.map(x=>`<button data-stk="${x.k}" aria-label="${x.en}"${x.k===stampK?' class="sel"':''}>${Damga.svg(x.k,x.fixed?null:cur.c)}</button>`).join('')}
function setStamp(on){stampOn=!!on;const b=$('pStamp');if(b){b.classList.toggle('on',stampOn);b.setAttribute('aria-pressed',stampOn?'true':'false')}$('pStamps').hidden=!stampOn;$('page').classList.toggle('stamping',stampOn);if(stampOn){if(eraseOn)setErase(false);renderStampTray()}stpSel=stampOn?picStamps(pic&&pic.id).length-1:-1;stpDrag=null;if(pic)renderStamps()}
function stampLabel(host,x,y,word){if(!host)return;const l=document.createElement('span');l.className='stp-lbl';l.textContent=word+'!';l.style.left=x+'px';l.style.top=y+'px';host.appendChild(l);setTimeout(()=>l.remove(),1300)}
// Taşınabilir damgalar: tepsiden seçmek resme TEK damga koyar (ortaya yakın boş yere) ve onu seçer; çocuk damgayı parmağıyla
// sürükler ya da resimde bir yere dokunarak seçili damgayı oraya taşır. Silgi açıkken damgaya dokunmak onu kaldırır.
const stpXY=e=>{const box=$('page').querySelector('.stp-layer');if(!box)return null;const r=box.getBoundingClientRect();if(!r.width)return null;return [(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*300/r.height]};
function setStamps(L,fresh){P.stamps=P.stamps||{};P.stamps[pic.id]=L;save();renderStamps(fresh)}
function addStamp(){const D=Damga.byK(stampK),z=Damga.sizeFor(age()),[x,y]=Damga.spot(picStamps(pic.id),z),st={k:stampK,x,y,s:z,c:D.fixed?null:cur.c};
  const res=Damga.add(picStamps(pic.id),st);if(res.full){SFX.tap();toast('Resmin çok süslü oldu!');return}
  pSnap();stpSel=res.list.length-1;setStamps(res.list,stpSel);SFX.stamp?SFX.stamp():SFX.pop();
  const pg=$('page'),L=pg.querySelector('.stp-layer'),r=L.getBoundingClientRect(),q=pg.getBoundingClientRect();stampLabel(pg,r.left-q.left+x*r.width/300,r.top-q.top+y*r.height/300,D.en);
  try{say(D.en)}catch(_){}if(!P.stpTip){P.stpTip=1;save();setTimeout(()=>guide('Move it!','Damgayı parmağınla istediğin yere kaydır!'),900)}}
$('pStamp').onclick=()=>{setStamp(!stampOn);SFX.tap();if(stampOn)guide('Magic stamps!','Sihirli damgalar! Birini seç, sonra parmağınla istediğin yere kaydır.')};
$('pStamps').addEventListener('click',e=>{const b=e.target.closest('[data-stk]');if(!b)return;stampK=b.dataset.stk;$('pStamps').querySelectorAll('[data-stk]').forEach(x=>x.classList.toggle('sel',x===b));addStamp()});
$('page').addEventListener('pointerdown',e=>{if(scr!=='color'||!pic)return;const L=picStamps(pic.id);
  if(eraseOn&&L.length){const p=stpXY(e);const i=p?Damga.hit(L,p[0],p[1]):-1;if(i<0)return;e.stopPropagation();e.preventDefault();pSnap();stpSel=-1;setStamps(Damga.remove(L,i));SFX.pop();stpEat=true;return}
  if(!stampOn)return;e.stopPropagation();e.preventDefault();const p=stpXY(e);if(!p)return;const i=Damga.hit(L,p[0],p[1]);
  if(i>=0){stpSel=i;stpDrag={i,id:e.pointerId,moved:false,dx:L[i].x-p[0],dy:L[i].y-p[1]};try{$('page').setPointerCapture(e.pointerId)}catch(_){}renderStamps();SFX.tap();return}
  if(stpSel>=0&&L[stpSel]){pSnap();setStamps(Damga.move(L,stpSel,p[0],p[1]));SFX.tap();return}
  guide('Pick a stamp!','Önce aşağıdan bir damga seç.')},true);
$('page').addEventListener('pointermove',e=>{if(!stpDrag||e.pointerId!==stpDrag.id)return;const p=stpXY(e);if(!p)return;e.preventDefault();
  if(!stpDrag.moved){stpDrag.moved=true;pSnap()}const L=Damga.move(picStamps(pic.id),stpDrag.i,p[0]+stpDrag.dx,p[1]+stpDrag.dy);P.stamps[pic.id]=L;
  const g=$('page').querySelectorAll('.stp-layer .stp')[stpDrag.i],st=L[stpDrag.i];if(g&&st)g.setAttribute('transform',`translate(${(st.x-st.s/2).toFixed(1)} ${(st.y-st.s/2).toFixed(1)}) scale(${(st.s/40).toFixed(3)})`)},true);
const stpUp=e=>{if(!stpDrag)return;const m=stpDrag.moved;stpDrag=null;if(m){save();renderStamps();SFX.pop()}};
$('page').addEventListener('pointerup',stpUp,true);$('page').addEventListener('pointercancel',stpUp,true);
let stpEat=false;
$('page').addEventListener('click',e=>{if(stampOn||stpEat){stpEat=false;e.stopPropagation()}},true);
const regAt=(x,y)=>{const el=document.elementFromPoint(x,y),r=el&&el.closest&&el.closest('#page .r');return r||null};
function tapFill(r,e){const k=r.dataset.k,f=P.fills[pic.id];
  const T=texOf(pic.id),tx=texCur(),same=q=>$('page').querySelectorAll(`.r[data-k="${k}"]`).forEach(x=>x.setAttribute('fill',q));
  if(eraseOn){if(!f[k])return false;pSnap();delete f[k];delete T[k];same('#fff');r.setAttribute('fill','#fff');save();SFX.pop();return true}
  if(f[k]===cur.c&&(T[k]||null)===tx)return false;pSnap();f[k]=cur.c;if(tx)T[k]=tx;else delete T[k];same(cur.c);r.setAttribute('fill',cur.c);if(tx)texPaint($('page'),pic);save();SFX.paint();juice(e,cur.c);
  if([...$('page').querySelectorAll('.r')].every(x=>x.getAttribute('fill')!=='#fff')&&!$('done').classList.contains('on'))finish();return true}
{let st=null;const pg=$('page');
  pg.addEventListener('pointerdown',e=>{pg._pd=Date.now();if(paintMode()!=='tap'||e.button>0)return;const T=ptools(),r=PaintKit.near(regAt,e.clientX,e.clientY,T.near);st=T.drag?PaintKit.stroke():null;if(!r)return;if(st)st.take(r.dataset.k,false);tapFill(r,e)});
  pg.addEventListener('pointermove',e=>{if(!st||paintMode()!=='tap')return;const r=regAt(e.clientX,e.clientY);if(!r)return;if(st.take(r.dataset.k,false))tapFill(r,e)});
  // işaretçi olmadan gelen tıklama (ekran okuyucu, klavye): eski yol
  pg.addEventListener('click',e=>{if(paintMode()!=='tap'||Date.now()-(pg._pd||0)<600)return;const r=e.target.closest('.r');if(r)tapFill(r,e)});
  const end=()=>{st=null};pg.addEventListener('pointerup',end);pg.addEventListener('pointercancel',end);pg.addEventListener('pointerleave',end)}
$('pUndo').onclick=()=>{const h=PH_.undo(pic.id);pUndoState();if(!h){SFX.tap();return}P.fills[pic.id]=h.f||{};P.stamps=P.stamps||{};P.stamps[pic.id]=h.s||[];P.fillT=P.fillT||{};P.fillT[pic.id]=h.t||{};save();$('done').classList.remove('on');SFX.flip();repaintPic()};
$('pErase').onclick=()=>{setErase(!eraseOn);SFX.tap();if(eraseOn)guide('Eraser','Silgi: silmek istediğin yere dokun.')};
function doClear(){pSnap();P.fills[pic.id]={};if(P.stamps)delete P.stamps[pic.id];if(P.fillT)delete P.fillT[pic.id];save();$('done').classList.remove('on');SFX.mix();setErase(false);repaintPic()}
// 3–4 yaş: yanlışlıkla silinmesin diye basılı tutunca (dolan halka) siler; büyükler tek dokunuşla siler, Geri al ile geri gelir.
// Boyama ve Serbest Çiz aynı düğmeyi kullanır (holdBtn)
function holdBtn(c,act){let t=null;const stop=()=>{clearTimeout(t);t=null;c.classList.remove('holding')};
  c.addEventListener('pointerdown',e=>{if(!ptools().holdClear)return;c.classList.add('holding');t=setTimeout(()=>{stop();c._held=Date.now();act()},PaintKit.HOLD_MS)});
  ['pointerup','pointerleave','pointercancel'].forEach(k=>c.addEventListener(k,stop));
  c.onclick=()=>{if(ptools().holdClear){if(Date.now()-(c._held||0)>600){SFX.tap();toast('Silmek için basılı tut');}return}act()}}
holdBtn($('clear'),doClear);
// boyanan sayfa da Sanat Duvarım'a asılır (aynı resmin eski hali değişir)
function wallColor(p){try{const d=document.createElement('div');d.innerHTML=svgOf(p);paint(d,p);const sv=d.querySelector('svg');if(!sv)return;if(picStamps(p.id).length)sv.insertAdjacentHTML('beforeend',Damga.layer(picStamps(p.id)));
  sv.setAttribute('xmlns','http://www.w3.org/2000/svg');sv.setAttribute('width','600');sv.setAttribute('height','600');const old=gnL().find(e=>e.cp&&e.w===p.id),me=pid;
  svgJpeg(sv.outerHTML,360).then(img=>{if(me!==pid)return;artPut(img,{cp:1,w:p.id},old&&old.t)}).catch(()=>{})}catch(e){}}
$('cDone').onclick=()=>{if(!pic||$('done').classList.contains('on'))return;const f=P.fills[pic.id]||{};
  if(!Object.keys(f).length&&!picStamps(pic.id).length){SFX.no();guide('Pick a colour first!','Önce bir renk seç, sonra resme dokun.');const b=$('pal').querySelector('button');if(b){Gentle.glow(b,{bobo:boboHtml('gentle_help')});const bb=b.querySelector('.gl-bb');if(bb)paintWith(bb,defaultFill(byId('bear')||PICS[0]));setTimeout(()=>Gentle.unglow(b.parentElement||document.body),4000)}return}
  SFX.tap();finish()};
function finish(){
  $('cDone').hidden=true;wallColor(pic);
  if(!P.done.includes(pic.id))P.done.push(pic.id);P.paintT=P.paintT||{};P.paintT[pic.id]=Date.now();day().col++;questDo('col');dayDo('art');const mysNow=afterFinish();$('dPr').textContent=praise('col');const ml=mlFromPic(pic);if(ml)$('dPr').textContent=ml.praiseTr;dLiveShow(ml);
  const mc=PAL.find(c=>c.c===P.fills[pic.id][pic.main])||cur;
  let en,tr;
  if(pic.nc||age()===3){en=`${cap(pic.en)}!`;tr=`${pic.tr} = ${pic.en}`}
  else if(pic.pl){en=`${cap(mc.en)} ${pic.en}!`;tr=`${mc.tr} ${pic.tr} = ${mc.en} ${pic.en}`}
  else{en=`${cap(/^[aeiou]/.test(mc.en)?'an':'a')} ${mc.en} ${pic.en}!`;tr=`${mc.tr} ${pic.tr} = ${mc.en} ${pic.en}`}
  {const m=AP().word,F=pic.en[0].toUpperCase();
   if(m==='listen'){en=`${cap(pic.en)}!`;tr=`${pic.tr} = ${pic.en}`}
   else if(m==='letter')tr+=` · ${F} is for ${pic.en}!`;
   else if(m==='spell')tr+=` · ${pic.en.toUpperCase().replace(/[^A-Z]/g,'').split('').join('-')}`;
   else if(m==='sentence'){const s=sentenceOf(pic);en=`I colored it! ${s.en}`;tr=`Boyadım! ${s.tr}`}}
  $('dWord').textContent=en;$('dTr').textContent=tr+(pic.note?' · '+pic.note:'');
  $('page').classList.add('yay');SFX.ok();
  celebrate(()=>{$('done').classList.add('on');setTimeout(()=>guide(ml?ml.praiseEn:'Great job!',mysNow?'Gizemli resmi çözdün! Yarın yenisi açılacak.':ml?ml.praiseTr:'Harika!',ml?'':en),300);setTimeout(()=>maybeGift(mysNow),mysNow?3200:2600);setTimeout(()=>$('done').scrollIntoView({behavior:'smooth',block:'center'}),400)});
}
$('sayWord').onclick=()=>sayWord(pic);

// =============== sürpriz oyunlar ===============
let raf=0,timers=[],last='',fsay='';
function stopGame(){cancelAnimationFrame(raf);raf=0;timers.forEach(clearInterval);timers=[]}
const GAMES={balloons:balloonGame,stars:starGame,find:findGame,memory:memoryGame,shapes:shapesGame,letter:letterGame,trace:traceGame,spell:spellGame,read:readGame,speak:speakGame};
function setQ(title,en,tr,spoken){$('fTitle').textContent=title;$('fQ').innerHTML=`${en}<span>${tr}</span>`;fsay={en:spoken===undefined?en.replace(/<[^>]+>/g,''):spoken,tr:String(tr).replace(/<[^>]+>/g,'')};const s=fsay;listenLock($('fun'),done=>{if(s.en||s.tr)setTimeout(()=>{if(fsay===s&&scr==='fun')guide(s.en,s.tr,'',{end:done});else done()},300);else done()},s.en+' '+s.tr)}
$('fSay').onclick=()=>{if(fsay)guide(fsay.en,fsay.tr)};
// nazik oyun: 2. yanlışta doğru parlar, art arda ipucunda bir seçenek eksik gelir
const HT=Gentle.tracker(),CUSH=Gentle.cushion();
const ez=(o,min=2)=>run?Gentle.ease(CUSH,o,min):o;
const hintMark=(el,key)=>{el.classList.add('is-t');if(HT.hinted(key))el.classList.add('gl-hint')};
function gHint(key,get,o={}){if(!key)return;if(HT.miss(key)!==Gentle.HINT_AT)return;const A=$('arena');
  const els=[].concat(typeof get==='function'?get():typeof get==='string'?(A&&A.querySelector(get)):get).filter(Boolean);if(!els.length)return;
  Gentle.glow(els,{bobo:o.bobo===false?'':boboPainted('gentle_help')});if(run)run.hinted=true;
  const s=fsay;setTimeout(()=>{if(scr==='fun'&&fsay===s&&s&&s.en)say(s.en,{rate:.85})},1500)}
const arena=(cls,cols)=>{HT.reset();const A=$('arena');A.className='arena'+(cls?' '+cls:'');A.style.gridTemplateColumns=cols?`repeat(${cols},minmax(0,1fr))`:'';A.onclick=null;A.innerHTML='';return A};
function winShow(opts={}){
  stopGame();giveStar();day().wins++;questDo('win');dayDo('game');SFX.win();$('wStay').hidden=!opts.stay;$('wH').textContent=praise('win');
  const left=PICS.filter(p=>!P.stickers[p.id]);const box=$('wStk');
  if(left.length){const p=shuf(left)[0],f={};keysOf(p).forEach(k=>f[k]=shuf(PAL)[0].c);P.stickers[p.id]=f;
    box.innerHTML=`${svgOf(p)}<span>Yeni çıkartma!<br><b>${p.en}</b> · ${p.tr}</span>`;paintWith(box,f);box.classList.add('on');
    setTimeout(()=>say(`You are a star! New sticker: ${p.en}!`),700)}
  else{box.classList.remove('on');setTimeout(()=>say('You are a star!'),700)}
  save();$('win').classList.add('on');
}
$('wHome').onclick=()=>show('home');$('wStay').onclick=()=>{$('win').classList.remove('on');stopSpeech()};$('wMore').onclick=()=>{$('win').classList.remove('on');if(lastRun)startRun(lastRun.g,lastRun.o);else surprise()};

const balloonSvg=c=>`<svg viewBox="0 0 74 96"><path d="M37 66q-8 14 0 28" fill="none" stroke="#1d2a6b" stroke-width="2.5"/><path d="M37 4C60 4 70 24 66 40 61 56 46 66 37 66 28 66 13 56 8 40 4 24 14 4 37 4Z" fill="${c}" stroke="#1d2a6b" stroke-width="3"/><path d="M32 70l5-5 5 5Z" fill="${c}" stroke="#1d2a6b" stroke-width="2"/><path d="M20 22q4-9 12-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></svg>`;
const starSvg='<svg viewBox="0 0 74 96"><path d="'+starP(37,48,34,15)+'" fill="#fdd835" stroke="#1d2a6b" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="46" r="3" fill="#1d2a6b"/><circle cx="44" cy="46" r="3" fill="#1d2a6b"/></svg>';
function mover(dir,make,onTap){
  const A=arena('');A.innerHTML='<div class="score" id="sc"></div>';
  const items=[],sp=cfg().sp;let prev=performance.now();
  // y0: açılışta alan boş kalmasın diye ilk balonlar ekranın farklı yüksekliklerinden başlar; lane: üst üste binmesinler
  let lane=0;const spawn=y0=>{const W=A.clientWidth,H=A.clientHeight,o=make(),el=document.createElement('button');el.className='fly';el.innerHTML=o.html;if(o.after)o.after(el);el.setAttribute('aria-label',o.label);
    const fw=el.offsetWidth||94,L=Math.max(1,Math.floor((W-20)/(fw+6)));lane=(lane+1+Math.floor(Math.random()*Math.max(1,L-1)))%L;
    const it={el,o,x:10+lane*((W-20-fw)/Math.max(1,L-1||1))+Math.random()*6,y:y0!==undefined?y0:(dir<0?H:-fw*1.3),v:(55+Math.random()*45)*sp*(dir<0?-1:1),ph:Math.random()*6.3};
    el.onclick=()=>onTap(it,items);items.push(it);A.appendChild(el)};
  const tick=t=>{const dt=Math.min(.05,(t-prev)/1000);prev=t;const H=A.clientHeight,sw=t/1000*1.6;
    for(let i=items.length-1;i>=0;i--){const it=items[i];it.y+=it.v*dt;it.el.style.transform=`translate(${it.x+Math.sin(sw+it.ph)*7}px,${it.y}px) rotate(${Math.sin(sw+it.ph)*4}deg)`;if(it.y<-140||it.y>H+10){it.el.remove();items.splice(i,1)}}
    raf=requestAnimationFrame(tick)};
  {const H=A.clientHeight||400;[.82,.5,.18,.66].forEach((f,k)=>spawn(dir<0?H*f+k*10:H*(1-f)-120))}timers.push(setInterval(()=>{if(items.length<7)spawn()},Math.round(850/sp)));raf=requestAnimationFrame(tick);
}
const zap=(it,items)=>{it.el.classList.add('pop');const i=items.indexOf(it);if(i>-1)items.splice(i,1);setTimeout(()=>it.el.remove(),320)};
function balloonGame(){
  const set=shuf(PAL).slice(0,age()===3?2:4),t=set[0];let n=0;const need=cfg().need;
  setQ('Balon patlat!',`Pop the ${t.en} balloons!`,`${cap(t.tr)} balonları patlat!`);
  mover(-1,()=>{const c=Math.random()<.45?t:set[1+Math.floor(Math.random()*(set.length-1))];return{html:balloonSvg(c.c),label:c.en+' balloon',c,after:el=>{if(c===t)hintMark(el,t)}}},(it,items)=>{
    if(n>=need)return;
    if(it.o.c===t){zap(it,items);SFX.pop();n++;$('sc').textContent=`${n} / ${need}`;n>=need?say(t.en+'! Well done!'):sayColor(t);if(n>=need)setTimeout(win,700)}
    else{nope(it.el);SFX.no();say(`This is ${it.o.c.en}.`);gHint(t,()=>[...$('arena').querySelectorAll('.fly.is-t:not(.pop)')],{bobo:false})}
  });
  $('sc').textContent=`0 / ${need}`;
}
function starGame(){
  const need=cfg().cnt;let n=0;setQ('Yıldız say!',`Catch ${NUM[need-1]} stars and count!`,`${cap(NUMTR[need-1])} yıldız yakala ve say!`);
  mover(1,()=>({html:starSvg,label:'star'}),(it,items)=>{if(n>=need)return;zap(it,items);SFX.star();n++;$('sc').textContent=`${n} · ${NUMTR[n-1]}`;sayNum(n);if(n>=need)setTimeout(win,900)});
  $('sc').textContent='0';
}
function memoryGame(){
  const k=cfg().pairs,pool=sibs(pic,pic);const set=[pic,...shuf(pool).slice(0,k-1)];
  const cards=shuf([...set,...set]);let open=[],got=0,lock=false;
  setQ('Hafıza kartları','Find the pairs!','Aynı resimleri bul!');
  const A=arena('cards',k===2?2:k===3?3:4);
  A.innerHTML=cards.map((p,i)=>`<button class="cd" data-i="${i}" aria-label="kart">?</button>`).join('');
  A.onclick=e=>{const b=e.target.closest('.cd');if(!b||lock||b.classList.contains('up')||b.classList.contains('got'))return;
    const p=cards[+b.dataset.i];b.classList.add('up');b.innerHTML=svgOf(p);paintC(b,p);SFX.flip();sayWord(p);open.push(b);
    if(open.length===2){lock=true;const [a,c]=open;
      if(cards[+a.dataset.i]===cards[+c.dataset.i]){setTimeout(()=>{a.classList.add('got');c.classList.add('got');SFX.ok();learn(p.id);open=[];lock=false;got++;say(`Yes! ${p.en}!`);if(got===k)setTimeout(win,900)},500)}
      else setTimeout(()=>{[a,c].forEach(x=>{x.classList.remove('up');shake(x);x.innerHTML='?'});SFX.no();open=[];lock=false},1000)}};
}
function picks(opts,target,onOk,cols){
  const A=arena('cards',cols);
  A.innerHTML=opts.map(p=>`<button class="cd up" data-id="${p.id}" aria-label="seçenek">${svgOf(p)}</button>`).join('');
  A.querySelectorAll('.cd').forEach(b=>paintC(b,byId(b.dataset.id)));
  let ok=false,wrong=false;
  A.onclick=e=>{const b=e.target.closest('.cd');if(!b||ok)return;
    if(b.dataset.id===target.id){ok=true;b.classList.add('got');SFX.ok();wordHit(target.id,wrong);onOk();setTimeout(win,1300)}
    else{if(!wrong){wrong=true;missed(target.id)}nope(b);SFX.no();say('Try again!');gHint(target,`[data-id="${target.id}"]`)}};
}
function findGame(){
  const o=ez(cfg().o),target=Math.random()<.5?pic:shuf(sibs(pic).concat([pic]))[0];
  const opts=shuf([target,...shuf(PICS.filter(p=>p!==target&&p.th!=='shapes'&&p.th!=='numbers')).slice(0,o-1)]);
  setQ('Bul bakalım!',`Which one is the ${target.en}?`,`Hangisi ${target.tr}?`);
  picks(opts,target,()=>say(`Yes! The ${target.en}!`),o===4?2:o);
}
function shapesGame(){
  const pool=PICS.filter(p=>p.th==='shapes'),o=ez(cfg().o),target=shuf(pool)[0];
  const opts=shuf([target,...shuf(pool.filter(x=>x!==target&&!(target.id==='circle'&&x.id==='oval')&&!(target.id==='oval'&&x.id==='circle'))).slice(0,o-1)]);
  setQ('Şekil bul!',`Which one is the ${target.en}?`,`Hangisi ${target.tr}?`);
  const extra=target.sides===3?' It has three sides.':target.sides===4?' It has four sides.':target.sides===6?' It has six sides.':target.sides==='round'?' It is round.':'';
  picks(opts,target,()=>say(`Yes! The ${target.en}!${extra}`),o===4?2:o);
}
function letterGame(){
  const p=shuf(sibs(pic).concat([pic]).filter(x=>x.th!=='numbers'&&x.th!=='shapes'||x===pic))[0],Lt=first(p);
  const others=shuf([...new Set(PICS.map(first))].filter(x=>x!==Lt)).slice(0,ez(cfg().o)-1);
  const opts=shuf([Lt,...others]);
  setQ('İlk harf',`What letter does ${p.en} start with?`,`${cap(p.tr)} İngilizcede hangi harfle başlar?`);
  const A=arena('plain');
  A.innerHTML=`<div class="hero">${svgOf(p)}</div><div class="word">${p.en}</div><div class="tiles">${opts.map(x=>`<button class="tile" data-l="${x}">${x}</button>`).join('')}</div>`;
  paintC(A,p);let ok=false,wrong=false;
  A.onclick=e=>{const b=e.target.closest('.tile');if(!b||ok)return;
    if(b.dataset.l===Lt){ok=true;b.classList.add('ok');SFX.ok();wordHit(p.id,wrong);A.querySelector('.word').innerHTML=`<span style="color:#43a047">${Lt}</span>${p.en.slice(1)}`;say(`${Lt}! ${Lt} is for ${p.en}!`);setTimeout(win,1600)}
    else{if(!wrong){wrong=true;missed(p.id)}nope(b);SFX.no();sayLetter(b.dataset.l);gHint(p,`.tile[data-l="${Lt}"]`)}};
}

// ---- iz sürme motoru (harf ve çizgi çalışması) ----
function makeTrace(host,W,shape,onOk,opt={}){
  host.innerHTML=`<div class="trw" style="width:${W}px;height:${W}px"><canvas></canvas><canvas></canvas></div>${opt.extra||''}<div class="tools"><button class="btn" data-t="clr">Sil</button><button class="${opt.okLabel==='Bitti ✓'?'fin':'btn big'}" data-t="ok">${opt.okLabel==='Bitti ✓'?FIN_HTML:(opt.okLabel||'Bitti')}</button></div>`;
  const [g,ink]=host.querySelectorAll('canvas');
  const dpr=Math.min(2,window.devicePixelRatio||1),Pp=Math.round(W*dpr);
  [g,ink].forEach(c=>{c.width=Pp;c.height=Pp});
  const gx=g.getContext('2d'),ix=ink.getContext('2d');
  const mask=document.createElement('canvas');mask.width=mask.height=Pp;const mx=mask.getContext('2d');
  const draw=()=>{gx.clearRect(0,0,Pp,Pp);mx.clearRect(0,0,Pp,Pp);gx.save();shape(gx,Pp,'guide');gx.restore();mx.save();shape(mx,Pp,'mask');mx.restore()};
  draw();if(opt.font){try{document.fonts.load(opt.font).then(draw).catch(()=>{})}catch(e){}}
  ix.lineCap='round';ix.lineJoin='round';ix.lineWidth=Pp*(opt.ink||.085);ix.strokeStyle='#ff5a4e';
  let down=false,lp=null;
  const pt=e=>{const r=ink.getBoundingClientRect();return[(e.clientX-r.left)*Pp/r.width,(e.clientY-r.top)*Pp/r.height]};
  ink.onpointerdown=e=>{down=true;lp=pt(e);try{ink.setPointerCapture(e.pointerId)}catch(_){}ix.beginPath();ix.moveTo(...lp);ix.lineTo(lp[0]+.1,lp[1]);ix.stroke();e.preventDefault()};
  ink.onpointermove=e=>{if(!down)return;const q=pt(e);ix.beginPath();ix.moveTo(...lp);ix.lineTo(...q);ix.stroke();lp=q};
  ink.onpointerup=ink.onpointercancel=()=>{down=false};
  host.querySelector('[data-t=clr]').onclick=()=>{ix.clearRect(0,0,Pp,Pp);SFX.tap()};
  let ok=false;
  host.querySelector('[data-t=ok]').onclick=e=>{if(ok)return;const m=mx.getImageData(0,0,Pp,Pp).data,d=ix.getImageData(0,0,Pp,Pp).data;let gl=0,cv=0,ik=0,out=0;
    for(let i=3;i<m.length;i+=20){const inG=m[i]>100,inI=d[i]>100;if(inG){gl++;if(inI)cv++}if(inI){ik++;if(!inG)out++}}
    const cover=gl?cv/gl:0,stray=ik?out/ik:1;
    if(cover>=(opt.cover||.5)&&stray<(opt.stray||.55)){ok=true;SFX.ok();onOk()}
    else{SFX.no();say(cover<(opt.cover||.5)?'Keep going!':'Try to stay on the line!');shake(e.currentTarget)}};
}
const letterShape=Lt=>(x,Pp,mode)=>{x.font=`700 ${Math.round(Pp*.82)}px Fredoka, "Trebuchet MS", sans-serif`;x.textAlign='center';x.textBaseline='middle';
  if(mode==='mask'){x.fillStyle='#000';x.fillText(Lt,Pp/2,Pp*.55);return}
  x.fillStyle='#eef0ff';x.fillText(Lt,Pp/2,Pp*.55);x.setLineDash([Pp/30,Pp/25]);x.lineWidth=Pp/100;x.strokeStyle='#8f98d6';x.strokeText(Lt,Pp/2,Pp*.55)};
const pathShape=d=>(x,Pp,mode)=>{const s=Pp/300;x.scale(s,s);const p=new Path2D(d);x.lineCap='round';x.lineJoin='round';
  if(mode==='mask'){x.strokeStyle='#000';x.lineWidth=28;x.stroke(p);return}
  x.strokeStyle='#eef0ff';x.lineWidth=28;x.stroke(p);x.setLineDash([8,10]);x.lineWidth=3;x.strokeStyle='#8f98d6';x.stroke(p);
  const m=d.match(/M\s*(-?[\d.]+)[ ,]+(-?[\d.]+)/);if(m){x.setLineDash([]);x.fillStyle='#43a047';x.beginPath();x.arc(+m[1],+m[2],11,0,7);x.fill()}};
function traceGame(){
  const p=shuf(sibs(pic).concat([pic]).filter(x=>x.th!=='numbers'&&x.th!=='shapes'||x===pic))[0],Lt=first(p);
  setQ('Harf çiz!',`Trace the letter ${Lt}!`,`${Lt} harfini parmağınla çiz.`,`Trace the letter ${Lt}. ${Lt} is for ${p.en}.`);
  const A=arena('plain');const W=Math.min(A.clientWidth-28,320);
  makeTrace(A,W,letterShape(Lt),()=>{learn(p.id);say(`${Lt}! Great writing! ${Lt} is for ${p.en}!`);setTimeout(win,1500)},{font:'700 100px Fredoka',cover:age()>=7?.6:.5,extra:`<div class="hint">${svgOf(p)}<b>${Lt} is for ${p.en}</b></div>`});
  paintC(A.querySelector('.hint'),p);
}
function spellGame(){
  const max=age()>=7?7:4;const pool=PICS.filter(p=>/^[a-z]+$/.test(p.en)&&p.en.length<=max&&p.th!=='numbers');
  const p=pool.includes(pic)&&Math.random()<.5?pic:shuf(pool)[0];const w=p.en.toUpperCase();
  let tiles=shuf([...w]);if(tiles.join('')===w)tiles=tiles.reverse();
  setQ('Kelime yap!',`Spell the word: ${p.en}!`,`Harfleri sırayla seç: ${p.tr} = ${p.en}`,`Spell ${p.en}!`);
  const A=arena('plain');const hint=age()<7;
  A.innerHTML=`<div class="hero">${svgOf(p)}</div><div class="slots">${[...w].map(ch=>`<span class="slot">${hint?`<i>${ch}</i>`:''}</span>`).join('')}</div><div class="tiles">${tiles.map(ch=>`<button class="tile">${ch}</button>`).join('')}</div>`;
  paintC(A,p);let k=0,wrong=false;const slots=A.querySelectorAll('.slot');
  A.onclick=e=>{const b=e.target.closest('.tile');if(!b||k>=w.length||b.classList.contains('used'))return;const ch=b.textContent;
    if(ch===w[k]){Gentle.unglow(A);b.classList.add('used');slots[k].textContent=ch;k++;SFX.tap();sayLetter(ch);
      if(k===w.length){SFX.ok();wordHit(p.id,wrong);setTimeout(()=>say(`${[...w].join(', ')}. ${p.en}! Well done!`),500);setTimeout(win,2600)}}
    else{if(!wrong){wrong=true;missed(p.id)}nope(b);b.classList.remove('ruled');b.removeAttribute('aria-disabled');SFX.no();sayLetter(ch);gHint(slots[k],()=>[...A.querySelectorAll('.tile:not(.used)')].find(t=>t.textContent===w[k]),{bobo:false})}};
}
function readGame(){
  const target=shuf(PICS)[0],opts=shuf([target,...shuf(PICS.filter(p=>p!==target)).slice(0,3)]);
  setQ('Oku ve bul!',`Read: <span style="display:inline;font-size:30px;opacity:1;color:var(--acc-ink);font-weight:700">${target.en}</span>`,'Kelimeyi oku, resmini bul!','Read the word and find the picture!');
  picks(opts,target,()=>say(`Yes! ${target.en}! You can read!`),2);
}
// =============== oyun turu (5 görev), dinleme kilidi ve yeni oyunlar ===============
var run=null,lastRun=null,lkTok=0;const RUN_N=5;
// talimat sesi bitmeden seçeneklere dokunulamaz
function listenLock(host,speak,txt){const t=++lkTok;if(!host)return;host.classList.add('listen');let d=false;const done=()=>{if(d||t!==lkTok)return;d=true;host.classList.remove('listen')};
  try{speak(done)}catch(e){done()}setTimeout(done,Math.min(9000,1600+String(txt||'').length*65))}
const glv=g=>((P&&P.glv)||{})[g]||1;
const GDEF={
 bpop:{cat:'ing',tr:'Kelime balonları',en:'Word balloons',ic:'balloon',lv:1,nw:1,d:'Dinle, doğru resmin balonunu patlat'},
 feed:{cat:'ing',get tr(){return ROY().tr+' acıktı'},get en(){return 'Feed the '+ROY().en},ic:'banana',lv:1,nw:1,get d(){return ROY().tr+' ne istiyor? Dinle ve ver'}},
 paint:{cat:'ing',tr:'Boya bakalım',en:'Colour it',ic:'crayons',lv:1,nw:1,d:'Rengi dinle, resmi o renge boya'},
 count:{cat:'mat',tr:'Kaç tane?',en:'How many?',ic:'apple',lv:1,nw:1,d:'Dokunarak say, sayıyı bul'},
 odd:{cat:'mat',tr:'Hangisi farklı?',en:'Odd one out',ic:'frog',lv:1,nw:1,d:'Gruba uymayanı bul'},
 bubble:{cat:'harf',tr:'Harf baloncukları',en:'Letter bubbles',ic:'fish',lv:1,nw:1,d:'Harfi dinle, baloncuğu patlat'},
 where:{cat:'ing',tr:'Nerede?',en:'Where is it?',ic:'cat',lv:1,nw:1,d:'on, under, in: yeri bul'},
 balloons:{cat:'ing',tr:'Renk balonları',en:'Colour balloons',ic:'balloon'},
 stars:{cat:'mat',tr:'Yıldız say',en:'Count the stars',ic:'star'},
 find:{cat:'ing',tr:'Bul bakalım',en:'Find it',ic:'dog'},
 memory:{cat:'ing',tr:'Hafıza kartları',en:'Memory',ic:'hare'},
 shapes:{cat:'mat',tr:'Şekil bul',en:'Shapes',ic:'circle'},
 letter:{cat:'harf',tr:'İlk harf',en:'First letter',ic:'bird'},
 trace:{cat:'harf',tr:'Harf çiz',en:'Trace',ic:'pencil'},
 spell:{cat:'harf',tr:'Kelime yap',en:'Spell it',ic:'duck'},
 read:{cat:'harf',tr:'Oku ve bul',en:'Read it',ic:'book'},
 speak:{cat:'ing',tr:'Konuş bakalım',en:'Say it',ic:'ear'},
 more:{cat:'mat',tr:'Hangisi çok?',en:'More or fewer',ic:'cherry',lv:1,nw:1,d:'İki grubu karşılaştır'},
 add:{cat:'mat',tr:'Topla bakalım',en:'Add them up',ic:'strawberry',lv:1,nw:1,d:'Resimlerle toplama'},
 pattern:{cat:'mat',tr:'Sıradaki ne?',en:'What comes next?',ic:'triangle',lv:1,nw:1,d:'Örüntüyü tamamla'},
 feel:{cat:'duygu',tr:'Duygular',en:'Feelings',ic:'heart',lv:1,nw:1,d:'Mutlu, üzgün, kızgın... duyguyu bul'},
 gate:{cat:'ing',tr:'Yolu aç',en:'Open the way',ic:'boat',lv:1,nw:1,d:'Doğru renkli aracı seç, Umi karşıya geçsin'},
 habitat:{cat:'bilim',tr:'Nerede yaşar?',en:'Where do they live?',ic:'whale',lv:1,nw:1,d:'Hayvanı evine götür: deniz, kara, gökyüzü'}};
const GCAT=[['ing','İngilizce kelimeler'],['dunya','Keşif dünyaları'],['harf','Harfler ve okuma'],['mat','Sayılar ve düşünme'],['duygu','Duygular'],['bilim','Bilim ve dünya']];
const starPath=()=>starP(20,21,18,7.5);
function runBar(){const el=$('fRun');if(!el)return;el.hidden=!run;if(!run){el.innerHTML='';return}
  el.innerHTML=Array.from({length:run.need},(_,i)=>`<i class="${i<run.n?'on':''}${i===run.n-1&&run.pop?' pop':''}"><svg viewBox="0 0 40 40"><path d="${starPath()}"/></svg></i>`).join('')+(run.g&&GDEF[run.g]&&GDEF[run.g].lv?`<small>Seviye ${glv(run.g)}</small>`:'')}
function startRun(g,o={}){run={g,n:0,need:RUN_N,pool:o.pool||null,games:o.games||null,from:o.from||'hub'};lastRun={g,o};if(!run.pool&&(run.from==='hub'||run.from==='surprise'))run.pri=wordPri();
  if(scr!=='fun')show('fun');else{stopGame();stopSpeech()}runBar();nextRound()}
function nextRound(){if(!run||scr!=='fun')return;run.pop=false;run.hinted=false;run.miss=0;HT.reset();runBar();let k=run.g;
  if(!k){let L=(run.games||cfg().g).filter(x=>GAMES[x]&&!(GDEF[x]&&GDEF[x].scr));if(isCalm()){const q=L.filter(x=>!FAST_G.includes(x));if(q.length)L=q}k=shuf(L.filter(x=>x!==last))[0]||L[0]}last=k;
  run.tw=null;if(run.pool){const ps=run.pool.map(byId).filter(Boolean);if(ps.length)pic=shuf(ps)[0]}
  // akıllı kelime döngüsü: zamanı gelen bir kelime bu turun hedefi olabilir (turda en çok 2, 3–4 yaşta 1)
  else if(run.pri&&run.pri.length){const w=run.pri.shift();run.tw=w;pic=byId(w)}
  else{run.rv=run.rv||[];const w=WordLoop.pickRound(loopDue(),run.rv,young()?1:2);if(w){run.rv.push(w);run.tw=w;pic=byId(w)}}
  GAMES[k]()}
const tgt=pool=>{const w=run&&run.tw&&byId(run.tw);return w&&pool.includes(w)?w:shuf(pool)[0]};
function surprise(){startRun(null,{from:'surprise'})}
const PRAISE=['Harika!','Süper!','Aferin!','Bravo!','Muhteşem!'];
// süreç övgüsü: sonucu değil çabayı, dikkati ve seçimi över
const PR={first:['Çok dikkatli dinledin!','Kulakların harika!','İlk denemede buldun!','Dikkatle baktın!'],try:['Vazgeçmedin, buldun!','Denedin ve başardın!','Tekrar baktın, buldun!','Pes etmedin!'],
  col:['Renkleri ne güzel seçtin!','Sabırla boyadın!','Her yeri özenle doldurdun!','Kendi renklerini seçtin!'],win:['Sonuna kadar devam ettin!','Çok emek verdin!','Adım adım başardın!','Dikkatini hiç bırakmadın!'],
  line:['Çizgiyi sabırla takip ettin!','Elin çok dikkatliydi!'],mem:['Hatırladın, çok güzel!','Hafızan çok çalıştı!']};
const praise=k=>{if(k==='auto')k=Date.now()-lastMiss<20000?'try':'first';const a=PR[k]||PR.win;return a[Math.floor(Math.random()*a.length)]};
function roundWin(opts){stopGame();if(last){const d=day();d.gw=d.gw||{};d.gw[last]=(d.gw[last]||0)+1}Gentle.settle(CUSH,{hinted:run.hinted,clean:!run.miss});if(last){P.gw=P.gw||{};P.gw[last]=(P.gw[last]||0)+1;save()}run.n++;run.pop=true;runBar();SFX.star();
  const A=$('arena');if(A)A.insertAdjacentHTML('beforeend',`<div class="rw"><svg viewBox="0 0 40 40"><path d="${starPath()}"/></svg><b>${praise('auto')}</b><span>${run.n} / ${run.need}</span></div>`);
  if(run.n>=run.need){const r=run;P.isle=(P.isle||0)+1;save();
    setTimeout(()=>{run=null;runBar();isleThen(()=>celebrate(()=>{winShow(opts);if(r.g&&GDEF[r.g]&&GDEF[r.g].lv){P.glv=P.glv||{};const l=glv(r.g);if((P.adapt||0)<0&&l>1){P.glv[r.g]=l-1;save()}else if(l<3){P.glv[r.g]=l+1;save();setTimeout(()=>toast(`Yeni seviye açıldı: Seviye ${l+1}!`),900)}}}))},1100);return}
  const R=run;setTimeout(()=>{if(run===R&&scr==='fun')nextRound()},1600)}
// tur sonu: kazanılan yıldız Oyun Adası'na uçar, adaya kalıcı bir parça eklenir
function isleThen(cb){if(scr!=='fun'){cb();return}const w=WM.find(x=>x.id==='games');
  const sh=Gentle.isleShow(document.body,P.isle||0,{base:w?w.svg:'',star:starPath(),reduced:reducedMotion(),onEnd:cb});
  if(!sh){cb();return}SFX.star();if(sh.piece)setTimeout(()=>{if(sh.el.isConnected)say(sh.piece.en)},reducedMotion()?200:1000)}
function win(opts={}){if(scr==='fun'&&run){roundWin(opts);return}stopGame();celebrate(()=>winShow(opts))}
const MASS=/^(soup|bread|rice|milk|juice|water|cheese|pasta|honey|meat|cereal|cocoa|tea|lemonade|salad|popcorn|yogurt|yoghurt|butter|jam|chocolate|ice cream|cake|pizza|corn|broccoli|toast|spaghetti|sugar|salt|cream|coffee|food)$/;
const art=w=>MASS.test(w)||/[^s]s$/.test(w)&&!/(bus|glass|dress|grass)$/.test(w)?'some':/^[aeiou]/.test(w)?'an':'a';
const gPool=()=>{const ps=run&&run.pool?run.pool.map(byId).filter(Boolean):[];return ps.length>=3?ps:agePics().filter(p=>p.th!=='numbers'&&p.th!=='shapes')};
const pickN=(pool,n,ex)=>shuf(pool.filter(p=>p!==ex&&(!ex||p.en!==ex.en))).slice(0,n);

// 1) Kelime balonları: dinle, doğru resmin balonunu patlat (3. seviyede 6+ yaş için kelime okuma)
function bpopGame(){const lv=glv('bpop'),pool=gPool(),k=ez(adK([2,3,4][lv-1])),need=[3,4,4][lv-1],words=lv>=3&&age()>=6;
  const t=shuf(pool)[0],set=[t,...pickN(pool,k-1,t)];let n=0,wrong=false;
  setQ('Kelime balonları',words?`Pop the word: ${t.en}!`:`Pop the ${t.en}!`,words?`"${t.en}" yazan balonları patlat!`:`${cap(t.tr)} balonlarını patlat!`);
  mover(-1,()=>{const p=Math.random()<.45?t:set[1+Math.floor(Math.random()*(set.length-1))],c=shuf(PAL.slice(0,7))[0].c;
    return{html:`<div class="pball">${balloonSvg(c)}${words?`<b>${p.en}</b>`:`<span>${svgOf(p)}</span>`}</div>`,label:p.en,p,after:el=>{if(!words)paintC(el.querySelector('span'),p);if(p===t)hintMark(el,t)}}},(it,items)=>{
    if(n>=need)return;
    if(it.o.p===t){zap(it,items);SFX.pop();n++;$('sc').textContent=`${n} / ${need}`;sayWord(t);if(n>=need){wordHit(t.id,wrong);setTimeout(win,900)}}
    else{if(!wrong){wrong=true;missed(t.id)}nope(it.el);SFX.no();sayWord(it.o.p);gHint(t,()=>[...$('arena').querySelectorAll('.fly.is-t:not(.pop)')],{bobo:false})}});
  $('arena').classList.add('big-fly','skyb');$('arena').insertAdjacentHTML('afterbegin',SKY_BG);$('sc').textContent=`0 / ${need}`}
const SKY_BG='<svg class="arena-bg" viewBox="0 0 400 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="340" cy="60" r="34" fill="#ffe082"/><circle cx="340" cy="60" r="52" fill="#ffe082" opacity=".3"/><g fill="#fff" opacity=".9"><ellipse cx="80" cy="80" rx="40" ry="16"/><ellipse cx="104" cy="68" rx="24" ry="18"/><ellipse cx="220" cy="150" rx="34" ry="13"/><ellipse cx="240" cy="140" rx="20" ry="14"/><ellipse cx="60" cy="250" rx="30" ry="11"/></g><path d="M0 370Q100 330 200 360T400 350V420H0Z" fill="#a5d6a7"/><path d="M0 395Q120 370 240 392T400 388V420H0Z" fill="#81c784"/></svg>';

// 2) Prenses / Prens acıktı: istediği yiyeceği ver (kız → prenses, erkek → prens)
// kraliyet oyunu cinsiyete bakmaz: prens ve prenses günlere göre sırayla gelir
const ROY=()=>(dn()%2)?{id:'prince',tr:'Prens',en:'prince'}:{id:'princess',tr:'Prenses',en:'princess'};
const MONSTER=()=>{const r=ROY(),A=AVATARS.find(x=>x.id===r.id),y=r.id==='prince'?178:182;
  const body=A.svg.replace(/<circle cx="125" cy="\d+" r="10"[\s\S]*?stroke-linecap="round"\/>/,'');
  return `<svg viewBox="0 0 300 300" class="mon roy"><g class="mon-b">${body}<circle cx="125" cy="${y}" r="10" fill="#1d2a6b" class="mon-p"/><circle cx="175" cy="${y}" r="10" fill="#1d2a6b" class="mon-p"/><circle cx="128" cy="${y-3}" r="3" fill="#fff"/><circle cx="178" cy="${y-3}" r="3" fill="#fff"/></g><g class="mon-m" style="transform-origin:150px ${y+28}px"><path d="M124 ${y+24}Q150 ${y+62} 176 ${y+24}Z" fill="#c62828" stroke="#1d2a6b" stroke-width="6" stroke-linejoin="round"/><path d="M134 ${y+26}h32v6h-32z" fill="#fff"/></g></svg>`};
function feedGame(){const lv=glv('feed'),o=ez([2,3,4][lv-1]),reqN=[1,2,3][lv-1];
  const foods=agePics().filter(p=>{const g=grpOf(p);return g&&g.id==='g_food'}),up=gPool().filter(p=>foods.includes(p)),F=up.length>=o?up:foods;
  const A=arena('plain feed');const col=shuf(['#7cb342','#ab47bc','#29b6f6','#ff7043'])[0];let r=0,cur=null,wrong=false;
  A.innerHTML=`<div class="mon-w">${MONSTER()}<div class="mon-say" id="monSay"></div></div><div class="foods" id="foods"></div><div class="score" id="sc"></div>`;
  const ask=()=>{if(scr!=='fun')return;HT.reset();const opts=shuf(F).slice(0,o);cur=opts[0];wrong=false;
    $('foods').innerHTML=shuf(opts).map(p=>`<button class="cd up food" data-id="${p.id}" aria-label="${p.en}">${svgOf(p)}</button>`).join('');$('foods').querySelectorAll('.food').forEach(b=>paintC(b,byId(b.dataset.id)));
    $('monSay').textContent=`I want ${art(cur.en)} ${cur.en}!`;$('sc').textContent=`${r} / ${reqN}`;
    setQ(ROY().tr+' acıktı',`I want ${art(cur.en)} ${cur.en}!`,`${ROY().tr} ${cur.tr} istiyor!`)};
  A.onclick=e=>{const b=e.target.closest('.food');if(!b||!cur||b.classList.contains('eaten'))return;const p=byId(b.dataset.id),m=A.querySelector('.mon');
    if(p===cur){cur=null;b.classList.add('eaten');SFX.ok();m.classList.add('chomp');[.3,.48,.66].forEach(t=>tone(170,t,.1,'triangle',.12,80));wordHit(p.id,wrong);
      setTimeout(()=>{if(!m.isConnected)return;m.classList.remove('chomp');r++;$('sc').textContent=`${r} / ${reqN}`;
        if(r>=reqN){m.classList.add('happy');tone(120,0,.55,'triangle',.08,70);say('Yum yum! Thank you!');$('monSay').textContent='Yum yum! Thank you!';setTimeout(win,1800)}
        else{say(`Yum! ${cap(p.en)}!`);setTimeout(ask,1500)}},950)}
    else{if(!wrong){wrong=true;missed(cur.id)}nope(b);SFX.no();m.classList.remove('nope');void m.offsetWidth;m.classList.add('nope');say(`That is ${art(p.en)} ${p.en}.`);gHint(cur,`.food[data-id="${cur.id}"]`)}};
  ask()}

// 3) Boya bakalım: söylenen renge boya
function paintGame(){const lv=glv('paint'),k=ez([2,3,5][lv-1]);const pool=gPool().filter(p=>keysOf(p).length);const p=tgt(pool);
  const cols=shuf(PAL.slice(0,8)).slice(0,k),c=cols[0];
  setQ('Boya bakalım',`Make the ${p.en} ${c.en}!`,`${cap(p.tr)} ${c.tr} olsun!`);
  const A=arena('plain');A.innerHTML=`<div class="hero pg-hero">${svgOf(p)}</div><div class="swatches">${shuf(cols).map(x=>`<button class="sw" data-c="${x.en}" style="--sw:${x.c}" aria-label="${x.en}">${lv===1?`<small>${x.en}</small>`:''}</button>`).join('')}</div>`;
  const H=A.querySelector('.pg-hero');paintWith(H,{});let ok=false,wrong=false;
  const fill=col=>{const f={};keysOf(p).forEach(q=>f[q]=col);paintWith(H,f)};
  A.onclick=e=>{const b=e.target.closest('.sw');if(!b||ok)return;const x=PAL.find(q=>q.en===b.dataset.c);
    if(x===c){ok=true;fill(c.c);H.classList.add('celebrate');SFX.paint(c.c);SFX.ok();wordHit(p.id,wrong);say(`Yes! ${cap(art(c.en))} ${c.en} ${p.en}!`);setTimeout(win,1800)}
    else{if(!wrong){wrong=true;missed(p.id)}fill(x.c);nope(b);SFX.no();say(`This is ${x.en}.`);gHint(p,`.sw[data-c="${c.en}"]`);setTimeout(()=>{if(!ok)paintWith(H,{})},1000)}}}

// 4) Kaç tane? dokunarak say, sayıyı seç
function countGame(){const lv=glv('count'),mx=Math.min([3,5,10][lv-1],cfg().cnt||10),o=ez(lv===1?2:3);const p=shuf(gPool())[0],n=1+Math.floor(Math.random()*mx);
  const nums=[n,...shuf([...Array(Math.max(mx,o))].map((_,i)=>i+1).filter(x=>x!==n)).slice(0,o-1)].sort((a,b)=>a-b);
  setQ('Kaç tane?',`How many ${plur(p.en)}?`,`Kaç tane ${p.tr} var? Dokunarak say!`);
  const A=arena('plain');A.innerHTML=`<div class="cnt-f n${n>6?'l':n>3?'m':'s'}">${[...Array(n)].map((_,i)=>`<button class="ci" aria-label="${p.en}">${svgOf(p)}<em></em></button>`).join('')}</div><div class="tiles">${nums.map(x=>`<button class="tile num" data-n="${x}">${x}</button>`).join('')}</div>`;
  A.querySelectorAll('.ci').forEach(b=>paintC(b,p));let c=0,ok=false,wrong=false;
  A.onclick=e=>{const ci=e.target.closest('.ci');if(ci){if(!ci.classList.contains('cnt')&&!ok){ci.classList.add('cnt');c++;ci.querySelector('em').textContent=c;sayNum(c);SFX.tap()}return}
    const b=e.target.closest('.num');if(!b||ok)return;const x=+b.dataset.n;
    if(x===n){ok=true;b.classList.add('ok');SFX.ok();wordHit(p.id,wrong);say(`Yes! ${cap(NUM[n-1])} ${n===1?p.en:plur(p.en)}!`);setTimeout(win,1900)}
    else{if(!wrong){wrong=true;missed(p.id)}nope(b);SFX.no();say('Count again!');gHint(p,`.num[data-n="${n}"]`)}}}

// 5) Hangisi farklı? gruba uymayanı bul
function oddGame(){const lv=glv('odd'),o=ez(lv===1?3:4,3),AP2=agePics().filter(p=>p.th!=='numbers'&&p.th!=='shapes');
  const subs=[...new Set(AP2.map(p=>p.th))].filter(s=>AP2.filter(p=>p.th===s).length>=o-1);const s=shuf(subs)[0],G=GROUPS.find(g=>g.subs.some(x=>x.id===s));
  const same=shuf(AP2.filter(p=>p.th===s)).slice(0,o-1);let cand=AP2.filter(p=>p.th!==s&&(lv>=3?grpOf(p)===G:grpOf(p)!==G));if(!cand.length)cand=AP2.filter(p=>p.th!==s);
  const odd=shuf(cand)[0];
  setQ('Hangisi farklı?','Which one is different?','Hangisi diğerlerinden farklı?');
  picks(shuf([odd,...same]),odd,()=>say(`Yes! The ${odd.en} is different!`),o===4?2:3)}

// 6) Harf baloncukları: harfi (3. seviyede o harfle başlayan resmi) patlat
function bubbleGame(){const lv=glv('bubble'),need=[3,4,4][lv-1],pics=lv>=3;const pool=agePics().filter(p=>/^[a-z]/.test(p.en)&&p.th!=='numbers'&&p.th!=='shapes');
  const tp=tgt(pool),L=first(tp),others=shuf([...new Set(pool.map(first))].filter(x=>x!==L)).slice(0,lv===1?1:2);let n=0,wrong=false;
  setQ('Harf baloncukları',pics?`Pop the pictures that start with ${L}!`:`Pop the letter ${L}! ${L} is for ${tp.en}.`,pics?`${L} harfiyle başlayan resimleri patlat!`:`${L} harfli baloncukları patlat!`);
  mover(-1,()=>{const good=Math.random()<.45;let html,ok,p;
    if(pics){p=good?shuf(pool.filter(x=>first(x)===L))[0]:(shuf(pool.filter(x=>others.includes(first(x))))[0]||shuf(pool.filter(x=>first(x)!==L))[0]);ok=first(p)===L;html=`<div class="bub"><span>${svgOf(p)}</span></div>`}
    else{const l=good?L:shuf(others)[0];ok=l===L;p={l};html=`<div class="bub"><b>${l}</b></div>`}
    return{html,label:'bubble',ok,p,after:el=>{if(pics)paintC(el.querySelector('span'),p);if(ok)hintMark(el,tp)}}},(it,items)=>{
    if(n>=need)return;
    if(it.o.ok){zap(it,items);SFX.pop();n++;$('sc').textContent=`${n} / ${need}`;if(pics)sayWord(it.o.p);else sayLetter(L);if(n>=need){wordHit(tp.id,wrong);setTimeout(win,900)}}
    else{if(!wrong){wrong=true;missed(tp.id)}nope(it.el);SFX.no();if(pics)sayWord(it.o.p);else sayLetter(it.o.p.l);gHint(tp,()=>[...$('arena').querySelectorAll('.fly.is-t:not(.pop)')],{bobo:false})}});
  const A=$('arena');A.classList.add('sea','big-fly');$('sc').textContent=`0 / ${need}`;
  if(!pics){A.insertAdjacentHTML('beforeend',`<div class="bhint">${svgOf(tp)}<b>${L} is for ${tp.en}</b></div>`);paintC(A.querySelector('.bhint'),tp)}}

// 7) Nerede? on / under / next to / in
const WHERE={on:['on','üstünde'],under:['under','altında'],next:['next to','yanında'],in:['in','içinde']};
function whereScene(p,pos){const obj=(x,y,w)=>svgOf(p).replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${w}" `);
  const table=`<g stroke="#1d2a6b" stroke-width="5" stroke-linejoin="round"><rect x="60" y="128" width="180" height="18" rx="4" fill="#a1887f"/><path d="M80 146V266M220 146V266" stroke="#8d6e63" stroke-width="12" stroke-linecap="round"/></g>`;
  const boxB=`<path d="M74 170H226L210 192H90Z" fill="#e69a3c" stroke="#1d2a6b" stroke-width="5" stroke-linejoin="round"/>`,boxF=`<path d="M90 192H210V268H90Z" fill="#ffb74d" stroke="#1d2a6b" stroke-width="5" stroke-linejoin="round"/>`;
  const s=pos==='on'?table+obj(85,-4,132):pos==='under'?table+obj(100,154,104):pos==='next'?table+obj(204,150,104):boxB+obj(96,96,108)+boxF;
  return `<svg viewBox="0 0 300 290" class="where"><rect x="0" y="266" width="300" height="24" fill="#c5e1a5"/>${s}</svg>`}
function whereGame(){const lv=glv('where'),ks0=[['on','under'],['on','under','next'],['in','on','under','next']][lv-1],ks=ks0.slice(0,ez(ks0.length));
  const okIds=['cat','dog','ball','mouse','rabbit','bear','duck','frog','bird','apple','teddy','fish'];const pool=agePics().filter(p=>okIds.includes(p.id));const p=shuf(pool.length?pool:agePics())[0],pos=shuf(ks)[0];
  const w=WHERE[pos],obj=pos==='in'?'box':'table',objTr=pos==='in'?'kutunun':'masanın';
  setQ('Nerede?',`The ${p.en} is ${w[0]} the ${obj}.`,`${cap(p.tr)} ${objTr} ${w[1]}.`);
  const A=arena('cards',ks.length===4?2:ks.length);A.innerHTML=shuf(ks).map(k=>`<button class="cd up wh" data-k="${k}" aria-label="${WHERE[k][0]}">${whereScene(p,k)}</button>`).join('');A.querySelectorAll('.wh').forEach(b=>paintC(b,p));
  let ok=false,wrong=false;A.onclick=e=>{const b=e.target.closest('.wh');if(!b||ok)return;
    if(b.dataset.k===pos){ok=true;b.classList.add('got');SFX.ok();wordHit(p.id,wrong);say(`Yes! ${cap(w[0])} the ${obj}!`);setTimeout(win,1700)}
    else{if(!wrong){wrong=true;missed(p.id)}nope(b);SFX.no();const k=b.dataset.k;say(`This is ${WHERE[k][0]} the ${k==='in'?'box':'table'}.`);gHint(p,`.wh[data-k="${pos}"]`)}}}

// ünite oyunu için: ünite kelimelerinden "hangisi?"
function gpickGame(){const pool=gPool(),o=ez(Math.min(4,cfg().o)),t=pic&&pool.includes(pic)?pic:tgt(pool);const opts=shuf([t,...pickN(pool,o-1,t)]);
  setQ('Bul bakalım!',`Which one is the ${t.en}?`,`Hangisi ${t.tr}?`);picks(opts,t,()=>say(`Yes! The ${t.en}!`),o===4?2:o)}
Object.assign(GAMES,{bpop:bpopGame,feed:feedGame,paint:paintGame,count:countGame,odd:oddGame,bubble:bubbleGame,where:whereGame,gpick:gpickGame,gate:gateGame});

// ===== Sayılar ve düşünme, duygular, bilim =====
const CNT_TH=['fruits','veg','pets','farm','toys','sweets','birds','sea','bugs','wild','sports'];
const cntPics=()=>{const ok=p=>CNT_TH.includes(p.th);const L=gPool().filter(ok);return L.length>=3?L:agePics().filter(ok)};
const grpHtml=(p,n,cls='')=>`<span class="cg ${cls} n${n>6?'l':n>3?'m':'s'}">${[...Array(n)].map(()=>`<i>${svgOf(p)}</i>`).join('')}</span>`;
// Hangisi çok? (3. seviyede "fewer" de sorulur)
function moreGame(){const lv=glv('more'),mx=[4,6,10][lv-1],p=shuf(cntPics())[0];let x=1+Math.floor(Math.random()*mx),y;do{y=1+Math.floor(Math.random()*mx)}while(y===x||(lv===1&&Math.abs(x-y)<2));
  const few=lv===3&&Math.random()<.5,ans=few?(x<y?0:1):(x>y?0:1),pl=plur(p.en);
  setQ('Hangisi çok?',few?`Which has fewer ${pl}?`:`Which has more ${pl}?`,few?`Hangisinde daha az ${p.tr} var?`:`Hangisinde daha çok ${p.tr} var?`);
  const A=arena('plain cmp');A.innerHTML=`<div class="cmp2">${[x,y].map((n,i)=>`<button class="cmpb" data-i="${i}" aria-label="${n}">${grpHtml(p,n)}</button>`).join('')}</div>`;
  A.querySelectorAll('.cg i').forEach(s=>paintC(s,p));let ok=false,wrong=false;
  A.onclick=e=>{const b=e.target.closest('.cmpb');if(!b||ok)return;
    if(+b.dataset.i===ans){ok=true;b.classList.add('ok');SFX.ok();wordHit(p.id,wrong);const n=[x,y][ans];say(`Yes! ${cap(NUM[n-1])} ${n===1?p.en:pl}. ${few?'Fewer':'More'}!`);setTimeout(win,2000)}
    else{if(!wrong){wrong=true;missed(p.id)}nope(b);SFX.no();say(few?'Look again. Fewer means less.':'Look again. More means a lot!');gHint(p,`.cmpb[data-i="${ans}"]`)}}}
// Topla bakalım
function addGame(){const lv=glv('add'),mx=[3,5,10][lv-1],p=shuf(cntPics())[0];const s=2+Math.floor(Math.random()*(mx-1)),x=1+Math.floor(Math.random()*(s-1)),y=s-x;
  const nums=[s,...shuf([...Array(mx+1)].map((_,i)=>i+1).filter(v=>v!==s&&v<=mx+1)).slice(0,2)].sort((u,v)=>u-v),pl=plur(p.en);
  setQ('Topla bakalım',`${cap(NUM[x-1])} plus ${NUM[y-1]} is…?`,`${x} ${p.tr} ve ${y} ${p.tr} daha. Hepsi kaç tane?`);
  const A=arena('plain add');A.innerHTML=`<div class="addq">${grpHtml(p,x,'a')}<b>+</b>${grpHtml(p,y,'b')}<b>=</b><b class="aq">?</b></div><div class="tiles">${nums.map(v=>`<button class="tile num" data-n="${v}">${v}</button>`).join('')}</div>`;
  A.querySelectorAll('.cg i').forEach(t=>paintC(t,p));let ok=false,wrong=false;
  A.onclick=e=>{const b=e.target.closest('.num');if(!b||ok)return;
    if(+b.dataset.n===s){ok=true;b.classList.add('ok');A.querySelector(".aq").textContent=s;SFX.ok();wordHit(p.id,wrong);say(`Yes! ${cap(NUM[x-1])} plus ${NUM[y-1]} is ${NUM[s-1]}!`);setTimeout(win,2200)}
    else{if(!wrong){wrong=true;missed(p.id)}nope(b);SFX.no();say('Count them all together!');gHint(p,`.num[data-n="${s}"]`)}}}
// Sıradaki ne? örüntü
function patternGame(){const lv=glv('pattern'),src=agePics().filter(p=>p.th==='shapes'||p.th==='fruits'||p.th==='pets');const P3=shuf(src.length>=4?src:cntPics()).slice(0,4);
  const pat=[[0,1],[0,1,2],[0,0,1]][lv-1],len=lv===1?5:lv===2?5:5,seq=[...Array(len+1)].map((_,i)=>P3[pat[i%pat.length]]),ans=seq[len];
  const opts=shuf([ans,...shuf(P3.filter(p=>p!==ans)).slice(0,2)]);
  setQ('Sıradaki ne?','What comes next?','Sırayı takip et. Sonra hangisi gelir?');
  const A=arena('plain pat');A.innerHTML=`<div class="patq">${seq.slice(0,len).map(p=>`<i>${svgOf(p)}</i>`).join('')}<i class="q">?</i></div><div class="tiles pato">${opts.map(p=>`<button class="cd up" data-id="${p.id}" aria-label="${p.en}">${svgOf(p)}</button>`).join('')}</div>`;
  A.querySelectorAll('.patq i:not(.q)').forEach((s,i)=>paintC(s,seq[i]));A.querySelectorAll('.pato .cd').forEach(b=>paintC(b,byId(b.dataset.id)));let ok=false,wrong=false;
  A.onclick=e=>{const b=e.target.closest('.cd');if(!b||ok)return;
    if(b.dataset.id===ans.id){ok=true;b.classList.add('got');const q=A.querySelector('.patq .q');q.classList.remove('q');q.innerHTML=svgOf(ans);paintC(q,ans);SFX.ok();wordHit(ans.id,wrong);say(`Yes! ${seq.map(p=>p.en).join(', ')}!`);setTimeout(win,2600)}
    else{if(!wrong){wrong=true;missed(ans.id)}nope(b);SFX.no();say('Look at the pattern again.');gHint(ans,`.pato .cd[data-id="${ans.id}"]`)}}}
// Duygular
const FEELQ=[['happy','mutlu','Doğum günün kutlanıyor ve en sevdiğin pasta geldi.'],['sad','üzgün','Balonun uçup gitti ve geri gelmedi.'],['angry','kızgın','Biri kulene çarpıp yıktı ve özür dilemedi.'],['scared','korkmuş','Gece birden gök gürledi: güm!'],['surprised','şaşkın','Kutuyu açtın, içinden zıplayan bir oyuncak çıktı!'],['sleepy','uykulu','Bütün gün parkta oynadın, akşam oldu.']];
const faceSvg=id=>faceSVG(FEELS.find(f=>f.id===id));
function feelGame(){const lv=glv('feel'),o=ez([2,3,4][lv-1]),F=shuf(FEELQ).slice(0,o),t=F[0];
  if(lv===3)setQ('Duygular','How do you feel?',t[2]+' Nasıl hissedersin?',t[2]+' Nasıl hissedersin?');
  else setQ('Duygular',`Show me ${t[0]}!`,`Hangisi ${t[1]}? (${t[0]})`);
  const A=arena('cards',o===4?2:o);A.innerHTML=shuf(F).map(f=>`<button class="cd up fc" data-f="${f[0]}" aria-label="${f[0]}">${faceSvg(f[0])}<span class="fc-w" lang="en">${lv===1?f[0]:''}</span></button>`).join('');let ok=false,wrong=false;
  A.onclick=e=>{const b=e.target.closest('.fc');if(!b||ok)return;
    if(b.dataset.f===t[0]){ok=true;b.classList.add('got');b.querySelector('.fc-w').textContent=t[0];SFX.ok();say(`Yes! ${cap(t[0])}! I feel ${t[0]}.`);setTimeout(win,2000)}
    else{wrong=true;nope(b);SFX.no();say(`That is ${b.dataset.f}. Find ${t[0]}.`);gHint(t,`.fc[data-f="${t[0]}"]`)}}}
// Nerede yaşar? deniz / kara / gökyüzü
const HAB={sea:['fish','whale','dolphin','octopus','crab','starfish','jellyfish','seahorse'],land:['cat','dog','cow','horse','lion','elephant','giraffe','monkey','zebra','sheep','pig','fox','bear','hare','goat'],sky:['bird','owl','parrot','eagle','butterfly','bee','dragonfly']};
const HABT={sea:['sea','denizde'],land:['land','karada'],sky:['sky','gökyüzünde']};
function habitatGame(){const lv=glv('habitat'),Z=lv===1?['land','sea']:['land','sea','sky'];const z=shuf(Z)[0],p=byId(shuf(HAB[z].filter(byId))[0]);
  setQ('Nerede yaşar?',`Where does the ${p.en} live?`,`${cap(p.tr)} nerede yaşar?`);
  const A=arena('plain hab');A.innerHTML=`<div class="hab-a"><span class="hab-p">${svgOf(p)}</span></div><div class="hab-z">${Z.map(k=>`<button class="hz hz-${k}" data-z="${k}"><b lang="en">${HABT[k][0]}</b><small>${HABT[k][1]}</small></button>`).join('')}</div>`;
  paintC(A.querySelector('.hab-p'),p);let ok=false,wrong=false;
  A.onclick=e=>{const b=e.target.closest('.hz');if(!b||ok)return;
    if(b.dataset.z===z){ok=true;b.classList.add('ok');const s=A.querySelector('.hab-p');b.appendChild(s);s.classList.add('in');SFX.ok();wordHit(p.id,wrong);say(`Yes! The ${p.en} lives ${z==='sky'?'in the sky':z==='sea'?'in the sea':'on land'}!`);setTimeout(win,2000)}
    else{if(!wrong){wrong=true;missed(p.id)}nope(b);SFX.no();say(`Hmm. Can the ${p.en} live there?`);gHint(p,`.hz[data-z="${z}"]`)}}}
Object.assign(GAMES,{more:moreGame,add:addGame,pattern:patternGame,feel:feelGame,habitat:habitatGame});

// ---- konuş bakalım ----
const lev=(a,b)=>{const m=[...Array(b.length+1)].map((_,i)=>i);for(let i=1;i<=a.length;i++){let p=m[0];m[0]=i;for(let j=1;j<=b.length;j++){const t=m[j];m[j]=Math.min(m[j]+1,m[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return m[b.length]};
const heardOk=(alts,w)=>alts.some(a=>a.includes(w)||a.split(/\s+/).some(x=>lev(x,w)<=Math.max(1,Math.floor(w.length/4))));
function speakGame(){
  const p=shuf(sibs(pic).concat([pic]))[0];
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;const live=micOn&&!!SR&&!noFiles;
  setQ('Konuş bakalım!',`Say: ${p.en}!`,live?`Mikrofona bas ve söyle: ${p.tr} = ${p.en}`:`Yüksek sesle söyle: ${p.tr} = ${p.en}`,`Listen and say: ${p.en}!`);
  const A=arena('plain');
  A.innerHTML=`<div class="hero">${svgOf(p)}</div><div class="word">${p.en}</div>${live?`<button class="mic" id="micB" aria-label="Mikrofon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><div class="heard" id="heard">Bas, sonra söyle!</div>`:''}<div class="tools"><button class="btn" id="spHear">Tekrar dinle</button>${live?'':'<button class="btn big" id="spDone">Söyledim!</button>'}</div>`;
  paintC(A,p);let tries=0,ok=false;
  const success=msg=>{if(ok)return;ok=true;SFX.ok();learn(p.id);say(msg||`Great! You said ${p.en}!`);setTimeout(win,1600)};
  $('spHear').onclick=()=>sayWord(p);
  if(!live){$('spDone').onclick=()=>success(`Well done! ${p.en}!`);return}
  $('micB').onclick=()=>{if(ok||rec)return;stopSpeech();
    if(!navigator.onLine){toast('Mikrofon için internet gerekir. Yüksek sesle söyleyip devam edebilirsin.');success(`Well done! ${p.en}!`);return}
    try{rec=new SR();rec.lang='en-US';rec.interimResults=false;rec.maxAlternatives=5}catch(e){rec=null;toast('Mikrofon başlatılamadı');return}
    $('micB').classList.add('live');$('heard').textContent='Dinliyorum…';
    rec.onresult=e=>{const alts=[...e.results[0]].map(a=>a.transcript.toLowerCase().trim());$('heard').textContent='Duyduğum: '+(alts[0]||'…');
      if(heardOk(alts,p.en))success();else{tries++;if(tries>=3)success(`Good try! ${p.en}!`);else{SFX.no();say(`Almost! Say ${p.en}.`)}}};
    rec.onerror=e=>{$('heard').textContent=e.error==='not-allowed'?'Mikrofon izni yok. Ebeveyn panelinden kapatabilirsiniz.':'Duyamadım, tekrar dene!'};
    rec.onend=()=>{const b=$('micB');if(b)b.classList.remove('live');rec=null};
    try{rec.start()}catch(e){rec=null;$('micB').classList.remove('live')}};
}

// =============== albüm ===============
// =============== Benim Çizimlerim: masal ve adım adım çizimlerinin galeri duvarı ===============
const artSave=(t,d)=>{if(t)DB.put('gr|'+pid+'|'+t,JSON.stringify(d)).catch(()=>{})};
// sanat duvarı: Adım Adım, masallar ve Serbest Çiz eserleri; ebeveyn kapısıyla düzenlenir
const isArt=e=>!!(e.mz||e.ds||e.fd||e.ph||e.mx||e.ln||e.ms||e.cp);let awEdit=false,galOpen=false;
function artName(e){if(e.cp){const p=byId(e.w);return p?'Boyamam: '+p.tr:'Boyamam'}if(e.p)return 'Kâğıt resmim';if(e.ph)return 'Fotoğraftan boyama';if(e.mx)return 'Renk karışımım';if(e.ln)return 'Çizgi çalışmam';if(e.ms){const p=e.w&&byId(e.w);return p?'Masalım: '+p.tr:'Masalım'}if(e.ds)return (DS_TALES[e.ds]||{}).tr||'Masal';if(e.mz){const o=MZ.find(o=>o.id===(typeof e.mz==='string'?e.mz:e.w));return o?o.tr:'Çizim'}const p=e.w&&byId(e.w);return e.n||(p?p.tr:'Resmim')}
// duvardaki resmin teraryumda yaşayan (Magic Loop) karşılığı: kayıtla (ml) ya da boyanan resimle (w = picId) bağlı
function artLive(e,L){L=L||mlLoad();return (e.ml&&L.find(c=>c.id===e.ml))||(e.cp&&e.w&&L.find(c=>c.picId===e.w))||null}
// Eserin Yolculuğu (Sprint 1): bir eser döngüde nereye gittiyse duvarda küçük izi kalır. 🏁 pist (garaj aracı yarışı bitirdi),
// 🌿 teraryum (canlandı), 📖 masal (masala kahraman olarak girdi). İz kaydı yalnız masal için tutulur; diğerleri eserden çıkar.
function artTrips(e,lv){const r=[];if(e.ga)r.push(['track','🏁','pistte yarıştı']);if(lv)r.push(['terra','🌿','teraryumda yaşıyor']);if((e.jy||[]).includes('tale'))r.push(['tale','📖','masala girdi']);return r}
function artTripAdd(mlId,k){if(!mlId)return;try{const g=gnL();let ch=false;g.forEach(x=>{if(x.ml===mlId&&!(x.jy||[]).includes(k)){x.jy=(x.jy||[]).concat(k);ch=true}});if(ch)gnS(g)}catch(e){}}
function renderArtWall(){const el=$('myArt');if(!el)return;const L=gnL().slice(0,GN_MAX),ML=mlLoad();
  el.innerHTML=(awEdit?`<div class="aw-edit"><b>Düzenleme: kaldırmak istediğiniz çizime ✕ ile dokunun</b><button class="btn sm" id="awEditDone">Bitti</button></div>`:'')+(L.length?`<div class="aw-grid">${L.map(e=>{const lv=artLive(e,ML);return `<button class="awt${e.ds?' ds':''}${lv?' live':''}" data-aw="${e.t}" aria-label="${esc(artName(e))}${artTrips(e,lv).map(x=>' · '+x[2]).join('')}"><img alt=""><i aria-hidden="true">${lv?'🌿':e.ds||e.ms?'📖':e.mz?'✏️':e.ph?'📷':e.mx?'🌈':e.ln?'〰️':'🎨'}</i>${(T=>T.length>1||(T.length&&T[0][0]!=='terra')?`<span class="aw-trip" aria-hidden="true">${T.map(x=>`<b class="tr-${x[0]}">${x[1]}</b>`).join('')}</span>`:'')(artTrips(e,lv))}${awEdit?'<span class="aw-del" aria-hidden="true">✕</span>':''}</button>`}).join('')}</div>`
   :`<div class="aw-empty"><span aria-hidden="true">🖼️</span><p>Çizimlerin burada sergilenecek! Çiz, masala çiz ya da adım adım çiz.</p><div><button class="btn sm" data-awgo="mtrace">✏️ Adım adım</button><button class="btn sm" data-awgo="tales">📖 Masala çiz</button><button class="btn sm" data-awgo="draw">🎨 Serbest çiz</button></div></div>`);
  L.forEach(e=>gnImg(e).then(u=>{const im=el.querySelector(`[data-aw="${e.t}"] img`);if(im&&u)im.src=u}))}
function artDel(t){const g=gnL().filter(z=>z.t!==+t);gnS(g);gnDrop(pid,+t);delete GN_C[+t];SFX.pop();renderArtWall();artCount();renderGallery()}
// serbest çizimin baskın rengi (çocuğa İngilizce renk adı olarak söylenir)
const ART_COLS=[['red','kırmızı',[229,57,53]],['orange','turuncu',[251,140,0]],['yellow','sarı',[253,216,53]],['green','yeşil',[67,160,71]],['blue','mavi',[30,136,229]],['purple','mor',[142,36,170]],['pink','pembe',[244,143,177]],['brown','kahverengi',[141,110,99]],['black','siyah',[40,40,60]]];
function artColors(c){try{const t=document.createElement('canvas');t.width=t.height=48;const x=t.getContext('2d');x.drawImage(c,0,0,48,48);const d=x.getImageData(0,0,48,48).data,n={};let ink=0;
  for(let i=0;i<d.length;i+=4){if(d[i+3]<40)continue;const r=d[i],g=d[i+1],b=d[i+2];if(r>235&&g>235&&b>235)continue;ink++;let best=null,bd=1e9;for(const C of ART_COLS){const q=C[2],dd=(q[0]-r)**2+(q[1]-g)**2+(q[2]-b)**2;if(dd<bd){bd=dd;best=C[0]}}n[best]=(n[best]||0)+1}
  return {cols:Object.entries(n).sort((a,b)=>b[1]-a[1]).filter(([,v])=>v>=ink*.12).map(([k])=>k).slice(0,3),ink:ink/(48*48)}}catch(e){return {cols:[],ink:0}}}
async function openArt(t){const e=gnL().find(z=>z.t===+t);if(!e)return;const box=$('jrBox');
  if(!e.mz&&!e.ds){const u=await gnImg(e),p=e.w&&byId(e.w),c=(e.col||[])[0],C=ART_COLS.find(x=>x[0]===c),lv=artLive(e);
    box.innerHTML=`<h2>${p?`<span lang="en">${p.en}</span>`:'Resmim'}</h2><div class="aw-pop" id="awPop"><img src="${u||''}" alt="${esc(artName(e))}"><span class="aw-sp" aria-hidden="true">${[[6,8],[82,4],[88,72],[4,80],[46,0]].map(([l,t],i)=>`<i style="--i:${i};left:${l}%;top:${t}%">✨</i>`).join('')}</span></div>${lv?`<p class="aw-live"><span aria-hidden="true">🌿</span> <b>Teraryumda yaşıyor</b> <span lang="en">${esc(lv.wordEn||'')}</span></p>`:''}<div class="tools"><button class="btn big" id="awPlay">▶ Canlandır</button>${lv?'<button class="btn" id="awTale"><span aria-hidden="true">🏰</span> Masala götür</button><button class="btn" id="awTerra"><span aria-hidden="true">🌿</span> Teraryum</button>':''}<button class="btn sm" id="awX">Kapat</button></div><div class="aw-par"><button class="link aw-dl" id="awPc">💌 Kartpostal yap (ebeveyn)</button><button class="link aw-dl" id="awDl">İndir (ebeveyn)</button></div>`;
    box.dataset.k='fd';box._e=e;$('jrDlg').classList.add('on');artPop(e);if(lv)liveWire(lv);return}
  if(e.mz){const id=typeof e.mz==='string'?e.mz:e.w,o=MZ.find(x=>x.id===id);if(!o)return;const u=await gnImg(e);
    box.innerHTML=`<h2 lang="en">${o.en}</h2><div class="mz-stage aw-st" id="awSt"><img class="mz-art" src="${u||''}" alt="${esc(o.tr)}"><svg class="mz-fx" viewBox="0 0 200 200" aria-hidden="true"></svg></div><div class="tools"><button class="btn big" id="awPlay">▶ Canlandır</button><button class="btn sm" id="awX">Kapat</button></div>`;
    $('jrDlg').classList.add('on');box.dataset.k='mz:'+id;mzAnimate($('awSt'),o);return}
  let d=null;try{d=JSON.parse(await DB.get('gr|'+pid+'|'+e.t)||'null')}catch(x){}
  const T=DS_TALES[e.ds]||DS_TALES.river;
  if(!d||!d.pics||!d.pics.length){const u=await gnImg(e);box.innerHTML=`<h2>${esc(T.tr)}</h2><img class="aw-strip" src="${u||''}" alt=""><div class="tools"><button class="btn sm" id="awX">Kapat</button></div>`;$('jrDlg').classList.add('on');return}
  box.innerHTML=`<h2>${esc(T.tr)}</h2><div class="ds-scene aw-ds" id="awDs"></div><p class="ds-say" id="awSay"></p><div class="tools"><button class="btn big" id="awPlay">▶ Yeniden oynat</button><button class="btn sm" id="awX">Kapat</button></div>`;
  box.dataset.k='ds';box._d=d;$('jrDlg').classList.add('on');artTale(d)}
// canlı eserin iki yolu: masalda kahraman ya da teraryum
function liveWire(lv){guide(lv.praiseEn||`Look! Your ${lv.wordEn} lives in the terrarium!`,lv.praiseTr||`Bak! ${lv.wordTr} teraryumda yaşıyor!`);const t=$('awTale'),r=$('awTerra');if(t)t.onclick=()=>{SFX.tap();$('jrDlg').classList.remove('on');liveTale(lv)};if(r)r.onclick=()=>{SFX.tap();$('jrDlg').classList.remove('on');show('terra')}}
function liveTale(lv){const t=taPick();if(!t){show('tales',{tab:1});return}openPtale(t.id,{hero:lv})}
let awTok=0;
function artPop(e){const a=$('awPop');if(!a)return;a.classList.remove('on');void a.offsetWidth;a.classList.add('on');SFX.pop&&SFX.pop();
  {const im=a.querySelector('img');if(im)Alive.play(a,im,{kind:Alive.motionFor(e.w&&byId(e.w)),reduced:reducedMotion(),bobo:boboPainted('proud_clap'),stars:8})}
  const p=e.w&&byId(e.w),c=(e.col||[])[0],C=ART_COLS.find(x=>x[0]===c);
  if(p)guide(`${p.en}! What a lovely ${p.en}!`,`${p.tr}! Ne güzel çizmişsin!`);else if(C)guide(`${C[0][0].toUpperCase()+C[0].slice(1)}! What a lovely picture!`,`Ne güzel ${C[1]} kullanmışsın!`);else guide('What a lovely picture!','Ne güzel bir resim!')}
function artTale(d){const tok=++awTok;let i=0;const step=()=>{if(tok!==awTok||!$('awDs'))return;const p=d.pics[i];if(!p){$('awSay').textContent='Son! 🌟';return}
  const sc=$('awDs');sc.className='ds-scene aw-ds';sc.innerHTML=`${dsScene(p.bg)}<span class="ds-bobo">${svgOf(byId('bear')||PICS[0])}</span>${p.fr?`<span class="ds-friend">${dsFrHtml(p.fr)}</span>`:''}<img class="ds-drw${Alive.dsMotion(p.w)&&!reducedMotion()?' alive alive-end alive-'+Alive.dsMotion(p.w):''}" src="${p.img}" alt="">`;
  paintWith(sc.querySelector('.ds-bobo'),defaultFill(byId('bear')||PICS[0]));const f=sc.querySelector('.ds-friend');if(f&&byId(p.fr))paintWith(f,defaultFill(byId(p.fr)));
  $('awSay').textContent=p.line||'';setTimeout(()=>{if(tok===awTok&&$('awDs'))sc.classList.add('act-'+(p.act||'happy'))},350);try{say(p.w)}catch(x){}
  i++;setTimeout(step,3400)};step()}
$('jrBox').addEventListener('click',e=>{const b=e.target.closest('#awPlay,#awX,#awDl');if(!b)return;const box=$('jrBox');
  if(b.id==='awDl'){const x=box._e;if(!x)return;awTok++;$('jrDlg').classList.remove('on');SFX.tap();const back=scr;
    openGate(()=>{gnImg(x).then(u=>{if(u){dlUrl(u,`${x.ph?'fotograf-boyama':'resmim'}-${x.d||dk()}.${/^data:image\/png/.test(u)?'png':'jpg'}`);toast('Resim indirildi')}else toast('Resim bulunamadı')});show(back==='gate'?'album':back,{tab:1})},'Resmi bir ebeveyn indirsin.');return}
  if(b.id==='awX'){awTok++;$('jrDlg').classList.remove('on');return}
  SFX.tap();if(box.dataset.k==='ds'){artTale(box._d);return}if(box.dataset.k==='fd'){artPop(box._e);return}const o=MZ.find(x=>'mz:'+x.id===box.dataset.k);if(o)mzAnimate($('awSt'),o)});
$('myArt').addEventListener('click',e=>{if(e.target.closest('#awEditDone')){SFX.tap();awEdit=false;renderArtWall();return}const g=e.target.closest('[data-awgo]');if(g){SFX.tap();if(g.dataset.awgo==='draw')openDraw('free');else show(g.dataset.awgo,{tab:1});return}
  if(awEdit){const d=e.target.closest('[data-aw]');if(d)artDel(d.dataset.aw);return}const b=e.target.closest('[data-aw]');if(b){SFX.tap();openArt(b.dataset.aw)}});
function albTop(){const art=(P.albTop||'art')==='art';document.querySelectorAll('#albTop [data-at]').forEach(b=>{const on=(b.dataset.at==='art')===art;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  $('myArt').hidden=!art;['halfRow','galTop','gnMore'].forEach(id=>{const e=$(id);if(e)e.hidden=!art});['aInfo','albTabs','alb'].forEach(id=>$(id).hidden=art);$('awEdit').hidden=!art||!gnL().length;if(!art)awEdit=false;
  $('albH').textContent='Sanat Duvarım';$('albTop').querySelectorAll('[data-at]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.at==='art')===art)));return art}
// tek çatı: Sanat Duvarım sayacı (tüm eserler, en çok GN_MAX)
function artCount(){const n=gnL().length;$('aCnt').textContent=`${n} / ${GN_MAX}`;$('aCnt').setAttribute('aria-label',`${n} eser, en çok ${GN_MAX}`)}
$('albTop').addEventListener('click',e=>{const b=e.target.closest('[data-at]');if(!b)return;SFX.tap();P.albTop=b.dataset.at;save();renderAlbum();if(P.albTop!=='st')guide('My drawings','Çizimlerim');else guide('My stickers','Çıkartmalarım')});
$('awEdit').onclick=()=>{SFX.tap();openGate(()=>{show('album',{tab:1});awEdit=true;renderArtWall()},'Çizimleri bir ebeveyn düzenlesin.')};
function renderAlbum(){const art=albTop();renderMuseum();renderStkBoard(!art);
  const gs=P.gifts||[];rdTok++;
  // çocuğa ulaşılabilir hedef: toplamı değil, sıradaki 6'lık sayfayı gösterir (toplam yalnız ebeveyn panelinde)
  {const have=Object.keys(P.stickers).length+gs.length,lap=6,inLap=have%lap,left=lap-inLap,lvl=Math.floor(have/lap);
   $('aCnt').textContent=`★ ${have}`;$('aCnt').setAttribute('aria-label',`${have} çıkartma`);
   $('aInfo').innerHTML=`<div class="alb-sum"><span class="as-i">${giftSvg(GIFTS[0])}</span><span class="as-t"><b>${left===lap&&have?'Yeni sayfa açıldı! ':''}Sıradaki hedef: ${left} çıkartma kaldı</b><small>Her yeni kelime ve oyun bir çıkartma getirir. Resim boyadıkça ${esc(budName())} sürpriz hediye bırakır.</small><span class="alb-6" aria-hidden="true">${Array.from({length:lap},(_,i)=>`<i class="${i<inLap?'on':''}">${i<inLap?'★':''}</i>`).join('')}</span>${lvl?`<small class="alb-lv">${lvl} hedef sayfası tamam!</small>`:''}</span></div>`;
   if(art){artCount();renderArtWall();renderHalf();renderGallery();const gm=$('gnMore');if(gm&&galOpen){gm.open=true;galOpen=false}}
   if(P.albLap!==undefined&&lvl>P.albLap){setTimeout(()=>{SFX.win();say('A full page! Hooray!');toast('Bir hedef sayfası daha tamam! ★')},300)}if(P.albLap!==lvl){P.albLap=lvl;save()}}
  const cnt=g=>{const L=PICS.filter(p=>g.subs.some(s=>s.id===p.th));return [L.filter(p=>P.stickers[p.id]).length,L.length]};
  let pg=P.albPg;if(!pg||(pg!=='gifts'&&!GROUPS.some(g=>g.id===pg)))pg=(GROUPS.find(g=>cnt(g)[0])||{}).id||'gifts';
  $('albTabs').innerHTML=`<button data-pg="gifts"${pg==='gifts'?' class="sel"':''}>Sürprizler<small>${gs.length}/${GIFTS.length}</small></button>`+GROUPS.map(g=>{const [h,n]=cnt(g);return `<button data-pg="${g.id}"${pg===g.id?' class="sel"':''}>${esc(g.tr)}<small>${h===n?'★ '+h:h}</small></button>`}).join('');
  $('alb').innerHTML=(pg!=='gifts'?'':`<h3>Sürprizler <small>${gs.length}/${GIFTS.length}</small></h3>`+GIFTS.map(g=>gs.includes(g.id)?`<button data-gf="${g.id}">${giftSvg(g)}${g.en}</button>`:`<button class="lk" aria-label="kilitli">${giftSvg(g)}<i class="lk-i" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></i></button>`).join(''))+
   GROUPS.filter(g=>g.id===pg).map(g=>{const L=PICS.filter(p=>g.subs.some(s=>s.id===p.th)),hv=L.filter(p=>P.stickers[p.id]).length;
    return `<h3>${g.tr} <small>${hv===L.length?'★ ':''}${hv}</small>${hv?`<button class="rd" data-rd="${g.id}">${esc(budName())} okusun</button>`:''}</h3>`+L.map(p=>P.stickers[p.id]?`<button data-sid="${p.id}">${svgOf(p)}${p.en}</button>`:`<button class="lk" aria-label="kilitli">${svgOf(p)}<i class="lk-i" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></i></button>`).join('')}).join('');
  $('alb').querySelectorAll('[data-sid]').forEach(b=>paintWith(b,P.stickers[b.dataset.sid]));
}
let rdTok=0;
$('albTabs').addEventListener('click',e=>{const b=e.target.closest('[data-pg]');if(!b)return;SFX.tap();P.albPg=b.dataset.pg;save();renderAlbum()});
function readAlbumPage(gid){const t=++rdTok,bs=[...$('alb').querySelectorAll('[data-sid]')].filter(b=>grpOf(byId(b.dataset.sid)).id===gid).slice(0,24);
  const step=i=>{if(t!==rdTok)return;bs.forEach(x=>x.classList.remove('rd-on'));if(i>=bs.length){say('The end! Well done!');return}const b=bs[i];b.classList.add('rd-on');try{b.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}say(byId(b.dataset.sid).en,{end:()=>setTimeout(()=>step(i+1),350)})};
  sayTr(`${budName()} okuyor!`,{end:()=>step(0)})}
$('alb').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.rd){SFX.tap();readAlbumPage(b.dataset.rd);return}if(b.dataset.gf){SFX.tap();const g=GIFTS.find(x=>x.id===b.dataset.gf);say(`A ${g.en}!`);return}if(b.dataset.sid){SFX.tap();sayWord(byId(b.dataset.sid))}else{SFX.no();say('Play to win this sticker!')}});

// =============== atölye ===============
const AT=[
 {id:'steps',t:'Adım adım çiz',d:'Parça parça çizmeyi öğren',ic:'owl'},
 {id:'num',t:'Sayıyla boya',d:'Numaraları eşleştir, resim canlansın',ic:'flower'},
 {id:'pix',t:'Piksel boya',d:'Kare kare, rahatlatıcı boyama',ic:'heart'},
 {id:'dots',t:'Nokta birleştir',d:'İngilizce sayarak noktaları birleştir',ic:'star'},
 {id:'free',t:'Serbest çiz',d:'Ayna modu, gökkuşağı fırça, damgalar',ic:'flower'},
 {id:'mix',t:'Renk karıştır',d:'İki rengi karıştır, yenisini bul',ic:'rainbow'},
 {id:'lines',t:'Çizgi çalışması',d:'Zikzak, dalga, sarmal: yazıya hazırlık',ic:'snail'},
 {id:'photo',t:'Fotoğraftan boyama',d:'Kendi fotoğrafın boyama sayfası olsun',ic:'camera'},
 {id:'gallery',t:'Sanat Duvarım',d:'Tüm resimlerin tek yerde',ic:'book'},
 {id:'duo',t:'Birlikte çiz',d:'Kardeşinle ya da annenle sırayla aynı resme',ic:'heart'},
 {id:'story',t:'Masalını yap',d:'Üç resim seç, masalın İngilizce anlatılsın',ic:'book'},
 {id:'tailor',t:'Masal Terzisi & Kuaför',d:'Saç yap, kostüm dik, masala gir',ic:'dress'}
];
function renderAtelier(){
  const tp=TIPS[new Date().getDate()%TIPS.length];
  $('tip').innerHTML=`${svgOf(byId(tp.pic))}<div><b>Çizim ipucu: ${tp.t}</b><span>${tp.d}</span></div>`;paintWith($('tip'),defaultFill(byId(tp.pic)));
  const ids=AP().at.slice();if(!ids.includes('duo'))ids.splice(Math.max(0,ids.indexOf('free')+1)||ids.length,0,'duo');if(!ids.includes('gallery'))ids.push('gallery');if(!ids.includes('tailor'))ids.splice(Math.min(ids.length,2),0,'tailor');
  // masal yapma tek kapıda: Masal Ağaç Evi → "Sen çiz, masal sürsün" rafı
  const ATa=ids.filter(id=>id!=='story').map(id=>AT.find(x=>x.id===id)).filter(Boolean);renderFavShelf();
  renderPainter();
  $('atAge').textContent=`${AP().world} için seçilmiş ${ATa.length} etkinlik`;
  $('atMenu').innerHTML=ATa.map(a=>`<button data-at="${a.id}"><div class="ic" style="background:#fff">${svgOf(byId(a.ic))}</div><b>${a.t}</b><span>${a.d}</span></button>`).join('');
  $('atMenu').querySelectorAll('[data-at]').forEach(b=>paintWith(b,defaultFill(byId(AT.find(a=>a.id===b.dataset.at).ic))));
}
$('atMenu').addEventListener('click',e=>{const b=e.target.closest('[data-at]');if(!b)return;SFX.tap();const k=b.dataset.at;
  if(k==='story'){openMyStory();return}if(k==='tailor'){openTailor();return}
  if(k==='num')openNum();else if(k==='pix')openPix();else if(k==='dots')openDots();else if(k==='steps')openDraw('steps');else if(k==='free')openDraw('free');else if(k==='duo')openDuo();else if(k==='mix')show('mix');else if(k==='lines')openLines();else if(k==='photo')withGate('photo','Fotoğraf seçmek için kamera ve galeri izni istenecek. Lütfen bir ebeveyn onaylasın.',()=>show('photo'));else show('gallery')});

// ---- çizim tuvali (serbest ve adım adım) ----
const DPAL=[...PAL.map(c=>c.c),'#1d2a6b','rb'];
const SIZES=[5,12,24];
let dw={mode:'free',color:'#1d2a6b',size:1,tool:'pen',brush:'pen',mirror:0,hue:0,undo:[],stamp:null,W:0,Pp:0,dpr:1,ctx:null,step:0,steps:[],lesson:null,hide:false};
const stampImgs={};
function stampImg(id,col){
  if(/^m:/.test(id)){const k=id.slice(2),D=Damga.byK(k),c=D&&D.fixed?'':(col||dw.color),key=id+'|'+c;if(stampImgs[key])return stampImgs[key];
    const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(Damga.doc(k,c||null,300));stampImgs[key]=img;return img}
  if(stampImgs[id])return stampImgs[id];
  const p=byId(id),div=document.createElement('div');div.innerHTML=svgOf(p);paintWith(div,colorOf(p));
  const s=div.firstChild;s.setAttribute('xmlns','http://www.w3.org/2000/svg');s.setAttribute('width','300');s.setAttribute('height','300');
  const img=new Image();img.src=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(s)],{type:'image/svg+xml'}));
  stampImgs[id]=img;return img;
}
function openDraw(mode){
  dw.mode=mode;dw.tool='pen';dw.undo=[];dw.mirror=0;dw.mlId=null;texTray(false,'dw');dw.st=[];dw.stSel=-1;dwStRender();
  show('draw');
  const steps=mode==='steps';
  ['stInfo','stDots','stPick','stNav','stStg','stFav'].forEach(id=>$(id).hidden=!steps);$('dwLookRow').hidden=steps;$('dwHint').hidden=steps;
  $('dwTitle').textContent=steps?'Çizim dersi':'Serbest çiz';fitTitle($('dwTitle'));
  ['stInfo','stDots','stPick','stNav','stStg','stFav'].forEach(id=>$(id).hidden=!steps);$('dwPal').classList.remove('dim');
  $('dwLookRow').hidden=steps;$('dwLook').hidden=steps;$('dwSave').hidden=true;dw.savedT=null;$('dwLook').disabled=true;bbHide();$('dwMirror').hidden=steps;$('dwStampBtn').hidden=steps;$('dwHint').hidden=steps;$('dwStamps').classList.remove('on');
  $('dwGuide').innerHTML='';
  renderDTools();$('dwTitle').textContent=steps?'Çizim dersi':'Serbest çiz';
  $('draw').dataset.st=steps?'look':'free';
  {const W=canvasSide();
  const wrap=$('dwWrap');wrap.className='vis canvasw';dwFit();
  const c=$('dwC');dw.dpr=Math.min(2,window.devicePixelRatio||1);dw.Pp=Math.round(W*dw.dpr);dw.W=W;c.width=c.height=dw.Pp;
  dw.ctx=c.getContext('2d');dw.ctx.lineCap='round';dw.ctx.lineJoin='round'}
  if(steps){
    pickLesson(dw.lesson||STEP_PICS[0]);
  }else{say("Let's draw!")}
}
function renderDTools(){
  $('dwPal').innerHTML=DPAL.map(c=>c==='rb'?`<button class="rb${dw.tool==='rainbow'?' sel':''}" data-c="rb" aria-label="rainbow"></button>`:`<button style="background:${c}" data-c="${c}"${dw.tool==='pen'&&dw.color===c?' class="sel"':''} aria-label="renk"></button>`).join('');
  $('dwBr').innerHTML=BRUSHES.map(b=>`<button data-br="${b.id}" class="${dw.brush===b.id&&!dw.tex&&dw.tool!=='eraser'&&dw.tool!=='stamp'?'sel':''}" aria-label="${b.tr}"><svg viewBox="0 0 24 24" fill="none" stroke="${dw.tool==='rainbow'?'#7e57c2':dw.color}" stroke-linecap="round">${BR_I[b.id]}</svg><small>${b.tr}</small></button>`).join('')+texBtnHtml();
  {const i=dw.size||0;$('dwSizes').innerHTML=`<button data-s="${i}" class="sz-cyc" aria-label="Kalınlık: ${['ince','orta','kalın'][i]||''}"><i style="width:${6+i*7}px;height:${6+i*7}px"></i></button>`}
  [['dwEraser',dw.tool==='eraser'],['dwStampBtn',dw.tool==='stamp'],['dwMirror',dw.mirror>0]].forEach(([id,on])=>{const b=$(id);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')});$('dwTools').classList.toggle('big',ptools().big);dwStRender();
}
$('dwPal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c==='rb')FX.play('chime');else SFX.paint(b.dataset.c);
  if(b.dataset.c==='rb'){dw.tool='rainbow';say('Rainbow!')}else{dw.tool='pen';dw.color=b.dataset.c;boboCol(dw.color);const pc=PAL.find(x=>x.c===dw.color);say(pc?pc.en:'dark blue')}
  if($('dwStamps').classList.contains('on')&&dw.tool!=='rainbow'){dw.tool='stamp';dwStampTray(false)}else $('dwStamps').classList.remove('on');renderDTools()});
$('dwBr').addEventListener('click',e=>{if(e.target.closest('#dwTexB')){texTray($('dwTexes').hidden,'dw');return}const b=e.target.closest('[data-br]');if(!b)return;SFX.tap();dw.brush=b.dataset.br;dw.tex=null;texTray(false,'dw');if(dw.tool!=='rainbow')dw.tool='pen';$('dwStamps').classList.remove('on');const B=BRUSHES.find(x=>x.id===dw.brush);guide(B.en,B.tr);renderDTools()});
$('dwSizes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dw.size=((dw.size||0)+1)%SIZES.length;if(dw.tool==='stamp')dw.tool='pen';SFX.tap();renderDTools()});
$('dwEraser').onclick=()=>{dw.tool=dw.tool==='eraser'?'pen':'eraser';$('dwStamps').classList.remove('on');SFX.tap();renderDTools()};
$('dwStampBtn').onclick=()=>{const on=!$('dwStamps').classList.contains('on');$('dwStamps').classList.toggle('on',on);
  if(on){dwStampTray(false);if(!dw.stamp)dw.stamp='m:star';dw.tool='stamp';stampImg(dw.stamp)}
  else if(dw.tool==='stamp')dw.tool='pen';SFX.tap();renderDTools()};
// Sihirli Damgalar önce; 6 yaş ve üstünde "Daha fazla" ile resim damgaları
function dwStampTray(more){const T=$('dwStamps');T.classList.toggle('big',age()<=4);
  T.innerHTML=Damga.STAMPS.map(x=>`<button data-st="m:${x.k}" class="mg${dw.stamp==='m:'+x.k?' sel':''}" aria-label="${x.en}">${Damga.svg(x.k,x.fixed?null:dw.color)}</button>`).join('')+
    (more?PICS.filter(p=>p.th!=='shapes').concat(PICS.filter(p=>p.th==='shapes')).map(p=>`<button data-st="${p.id}"${dw.stamp===p.id?' class="sel"':''} aria-label="${p.en}">${svgOf(p)}</button>`).join(''):(age()>=6?'<button class="stp-more" data-more="1">Daha fazla</button>':''));
  if(more)T.querySelectorAll('button[data-st]:not(.mg)').forEach(b=>paintWith(b,colorOf(byId(b.dataset.st))));if(dw.stamp)stampImg(dw.stamp)}
$('dwStamps').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.more){SFX.tap();dwStampTray(true);return}dw.stamp=b.dataset.st;dw.tool='stamp';stampImg(dw.stamp);$('dwStamps').querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));renderDTools();dwStAdd()});
$('dwMirror').onclick=()=>{dw.mirror=(dw.mirror+1)%3;$('dwWrap').className='vis canvasw'+(dw.mirror?' m'+dw.mirror:'');SFX.tap();toast(['Ayna kapalı','Ayna: iki taraf','Ayna: dört taraf'][dw.mirror]);if(dw.mirror)say('Mirror magic!');renderDTools()};
const pushUndo=()=>{try{dw.undo.push({im:dw.ctx.getImageData(0,0,dw.Pp,dw.Pp),st:(dw.st||[]).map(o=>Object.assign({},o))});if(dw.undo.length>8)dw.undo.shift()}catch(e){}};
$('dwUndo').onclick=()=>{const u=dw.undo.pop();if(u){dw.ctx.putImageData(u.im,0,0);dw.st=u.st||[];if(dw.stSel>=dw.st.length)dw.stSel=dw.st.length-1;dwStRender();SFX.tap()}else SFX.no()};
holdBtn($('dwClear'),()=>{dw.savedT=null;pushUndo();dw.ctx.clearRect(0,0,dw.Pp,dw.Pp);dw.st=[];dw.stSel=-1;dwStRender();SFX.mix();$('dwLook').disabled=true;bbHide()});
// =============== Umi Baksın!: çizimi cihazda inceler (bobo-bak.js), sıcak bir yorum yapar; not vermez ===============
let bbTok=0;
function bbHide(){bbTok++;const o=$('bbLook');if(o){o.hidden=true;o.className='bb-look';o.innerHTML=''}}
async function boboLook(){const b=$('dwLook');if(b.disabled||!window.BoboBak)return;SFX.tap();b.disabled=true;const tok=++bbTok;
  let r;try{r=await BoboBak.analyzeDrawing(dwFlat().toDataURL('image/png'))}catch(e){r=null}
  if(tok!==bbTok)return;b.disabled=false;if(!r)return;if(!r.empty)boboEv('look');
  const o=$('bbLook'),bear=byId('bear')||PICS[0];o.innerHTML=`<span class="bb-bobo">${boboHtml('proud_clap')}<i class="bb-lens" aria-hidden="true">🔍</i></span><div class="bb-say" role="status"><b lang="en">${esc(r.lines.en)}</b><small>${esc(r.lines.tr)}</small></div>`;
  paintWith(o.querySelector('.bb-bobo'),defaultFill(bear));o.hidden=false;o.className='bb-look'+(reducedMotion()?' talk':' scan');
  boboLook.last=r;mlFromDraw(r);
  setTimeout(()=>{if(tok!==bbTok)return;o.className='bb-look talk';SFX.pop&&SFX.pop();guide(r.lines.en,r.lines.tr)},reducedMotion()?0:1500)}
$('dwLook').onclick=boboLook;
$('bbLook').onclick=()=>bbHide();
const mirrors=(x,y)=>{const P2=dw.Pp,a=[[x,y]];if(dw.mode==='free'&&dw.mirror>=1)a.push([P2-x,y]);if(dw.mode==='free'&&dw.mirror===2){a.push([x,P2-y]);a.push([P2-x,P2-y])}return a};
// ---- fırçalar: kalem, pastel boya, sulu boya, parıltılı kalem (dokulu; tek katman, gecikmesiz) ----
const BRUSHES=[{id:'pen',tr:'Kalem',en:'pen'},{id:'crayon',tr:'Pastel',en:'crayon'},{id:'water',tr:'Sulu boya',en:'watercolour'},{id:'glitter',tr:'Sihirli',en:'glitter pen'}];
const BR_I={pen:'<path d="M4 18C9 8 15 16 20 6" stroke-width="3.2"/>',crayon:'<path d="M4 18C9 8 15 16 20 6" stroke-width="5" stroke-dasharray="1.2 1.6"/>',water:'<path d="M4 18C9 8 15 16 20 6" stroke-width="7" opacity=".35"/><path d="M4 18C9 8 15 16 20 6" stroke-width="3" opacity=".5"/>',glitter:'<path d="M4 18C9 8 15 16 20 6" stroke-width="3"/><circle cx="8" cy="9" r="1.4" fill="#ffd54f" stroke="none"/><circle cx="17" cy="15" r="1.4" fill="#ffd54f" stroke="none"/><circle cx="13" cy="6" r="1" fill="#ffd54f" stroke="none"/>'};
// tüm çizim ekranlarında aynı fırça satırı (Kalem, Pastel, Sulu boya, Sihirli parıltı)
const brRow=(cur,col)=>BRUSHES.map(b=>`<button data-bru="${b.id}" class="${cur===b.id?'sel':''}" aria-pressed="${cur===b.id}" aria-label="${b.tr}"><svg viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-linecap="round">${BR_I[b.id]}</svg><small>${b.tr}</small></button>`).join('');
function brPick(row,id){SFX.tap();row.querySelectorAll('[data-bru]').forEach(x=>{const on=x.dataset.bru===id;x.classList.toggle('sel',on);x.setAttribute('aria-pressed',on)});const B=BRUSHES.find(x=>x.id===id);if(B)guide(B.en,B.tr);return id}
const brTint=(row,col)=>{if(row)row.querySelectorAll('[data-bru] svg').forEach(v=>v.setAttribute('stroke',col))};
let brRnd=1;const rnd=()=>{brRnd=(brRnd*16807)%2147483647;return brRnd/2147483647};
function brushSeg(x,p,q,col,w,br,dpr=dw.dpr){const L=Math.hypot(q[0]-p[0],q[1]-p[1]);
  if(br==='crayon'){x.globalAlpha=.38;x.lineWidth=w*.85;x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke();x.globalAlpha=.75;x.fillStyle=col;const st=Math.max(1,w*.18),n=Math.ceil(L/st),d=Math.max(1,w*.09);
    for(let i=0;i<=n;i++){const t=n?i/n:0,cx=p[0]+(q[0]-p[0])*t,cy=p[1]+(q[1]-p[1])*t;for(let j=0;j<7;j++){const a=rnd()*6.283,r=rnd()*w*.6;x.fillRect(cx+Math.cos(a)*r,cy+Math.sin(a)*r,d,d)}}x.globalAlpha=1;return}
  if(br==='water'){x.globalAlpha=.09;x.shadowColor=col;x.shadowBlur=w*.9;[2.2,1.6,1.1].forEach(k=>{x.lineWidth=w*k;x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke()});x.shadowBlur=0;x.globalAlpha=1;return}
  x.lineWidth=br==='glitter'?w*.8:w;x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke();
  if(br==='glitter'){const n=Math.floor(L/(w*.35)+rnd()*2);for(let i=0;i<n;i++){const t=rnd(),cx=p[0]+(q[0]-p[0])*t+(rnd()-.5)*w*1.6,cy=p[1]+(q[1]-p[1])*t+(rnd()-.5)*w*1.6,r=(1.2+rnd()*2.4)*dpr;
    x.fillStyle=rnd()<.5?'#fff':'#ffe066';x.beginPath();x.arc(cx,cy,r,0,6.283);x.fill()}}}
function seg(a,b){
  const x=dw.ctx;x.globalCompositeOperation=dw.tool==='eraser'?'destination-out':'source-over';
  const w=SIZES[dw.size]*dw.dpr*(dw.tool==='eraser'?1.6:1);x.lineWidth=w;
  if(dw.tool==='rainbow'){dw.hue=(dw.hue+4)%360;x.strokeStyle=`hsl(${dw.hue} 85% 52%)`}else x.strokeStyle=dw.tool==='pen'&&dw.tex?texCanvas(x,dw.tex,dw.color):dw.color;
  const br=dw.tool==='pen'?(dw.tex?'pen':(dw.brush||'pen')):'pen';
  const A=mirrors(...a),B=mirrors(...b);A.forEach((p,i)=>brushSeg(x,p,B[i],x.strokeStyle,w,br));
}
// ---- sihirli iz: adım adım derste çizgi rehbere doğru hafifçe çekilir (3–4 yaşta daha güçlü) ----
let dwSnap=null;
function snapPrep(){dwSnap=null;if(dw.mode!=='steps'||dw.stage!=='draw'||dw.hide)return;const g=$('dwGuide').querySelector('g[stroke="#ff5a4e"]'),c=$('dwC');if(!g)return;
  const r=c.getBoundingClientRect();if(!r.width)return;const k=dw.Pp/r.width,pts=[];
  g.querySelectorAll('path,circle,ellipse,rect,line,polyline,polygon').forEach(el=>{try{const L=el.getTotalLength(),m=el.getScreenCTM();if(!m||!L)return;const n=Math.min(400,Math.max(24,Math.round(L/2)));
    for(let i=0;i<=n;i++){const q=el.getPointAtLength(L*i/n);pts.push([((m.a*q.x+m.c*q.y+m.e)-r.left)*k,((m.b*q.x+m.d*q.y+m.f)-r.top)*k])}}catch(e){}});
  if(pts.length){const young=age()<=4;dwSnap={pts,tol:dw.Pp*(young?.09:.05),pull:young?.6:.35}}}
function snapPt(p){if(!dwSnap)return p;let best=null,bd=1e9;for(const q of dwSnap.pts){const d=(q[0]-p[0])**2+(q[1]-p[1])**2;if(d<bd){bd=d;best=q}}
  const d=Math.sqrt(bd);if(d>dwSnap.tol)return p;const f=dwSnap.pull*(1-d/dwSnap.tol*.5);return [p[0]+(best[0]-p[0])*f,p[1]+(best[1]-p[1])*f]}
{
  const c=$('dwC');let down=false,lp=null,sm=null;
  const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*dw.Pp/r.width,(e.clientY-r.top)*dw.Pp/r.height]};
  c.addEventListener('pointerdown',e=>{e.preventDefault();pushUndo();const p=pt(e);if(dw.mode!=='steps'){$('dwLook').disabled=false;bbHide()}
    if(dw.tool==='stamp'){dw.undo.pop();const o=dw.st[dw.stSel];if(o){pushUndo();o.x=Math.max(0,Math.min(1,p[0]/dw.Pp));o.y=Math.max(0,Math.min(1,p[1]/dw.Pp));dwStRender();SFX.tap()}else guide('Pick a stamp!','Önce aşağıdan bir damga seç.');return}
    if(dw.mode==='steps')snapPrep();const s=snapPt(p);
    down=true;lp=s;sm=s;try{c.setPointerCapture(e.pointerId)}catch(_){}seg(s,[s[0]+.1,s[1]+.1])});
  // akıllı yumuşatma: titrek parmak çizgisi hafif ortalanır (gecikme yok, her hareket hemen çizilir)
  c.addEventListener('pointermove',e=>{if(!down)return;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];
    for(const ev of (evs.length?evs:[e])){const raw=snapPt(pt(ev)),k=dw.mode==='steps'?.5:.65;sm=[sm[0]+(raw[0]-sm[0])*k,sm[1]+(raw[1]-sm[1])*k];if(Math.hypot(sm[0]-lp[0],sm[1]-lp[1])<.8)continue;seg(lp,sm);lp=sm}});
  const up=()=>{down=false};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
}
// ---- çizim bitince canlanır: araçlar sürer, roket uçar, hayvanlar zıplar ----
function dwAlive(p){const w=$('dwWrap');if(reducedMotion())return;const id=p&&p.id||'',k=/rocket|plane|bird|kite|balloon|owl|butterfly/.test(id)?'fly':/car|bus|train|boat|ship|truck|bike|fish/.test(id)?'go':'hop';
  w.classList.remove('alive','fly','go','hop');void w.offsetWidth;w.classList.add('alive',k);setTimeout(()=>w.classList.remove('alive',k),2400)}
// Canlanma büyüsü (canlan.js): bitirilen çizim canlanır, yıldız yağar, Umi alkışlar; sonra kutlama
function aliveGo(host,target,kind,cb,o={}){const st=Alive.play(host,target,Object.assign({kind,reduced:reducedMotion(),bobo:boboPainted('happy_jump')},o,{onEnd:cb}));if(!st){if(cb)cb();return null}
  try{FX.play('win')}catch(e){}return st}
function saveDrawing(silent,prev){
  const t=document.createElement('canvas');t.width=t.height=360;const x=t.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,360,360);x.drawImage(dwFlat(),0,0,360,360);
  const o={fd:1};if(dw.mode==='steps'&&dw.lesson){o.w=dw.lesson;o.b=Date.now()%6;ageSig('steps')}{const a=artColors(dwFlat());if(a.cols.length)o.col=a.cols}
  if(chwPend){chwPend=false;const wk=wkNo();o.ch=wk;o.w=o.w||wkTask().w;o.b=1;P.chw=wk;giveStar(2);setTimeout(()=>toast('Haftanın görevi tamam! +2 yıldız ve rozet'),900)}
  const T=artPut(t.toDataURL('image/jpeg',.72),o,prev);if(!silent){SFX.ok();toast('Sanat Duvarına asıldı ★');say('Beautiful!')}return T
}
$('dwSave').onclick=()=>saveDrawing(false);
// Serbest Çiz "Bitti ✓": kutlama + Sanat Duvarı + iki kart; aynı çizim iki kez asılmaz (dw.savedT)
$('dwDone').onclick=()=>{if($('dwLook').disabled){SFX.no();guide('Draw something first!','Önce bir şey çiz, sonra Bitti\'ye dokun.');return}
  const t=saveDrawing(true,dw.savedT);dw.savedT=t;let lv=null;try{lv=mlFromDraw({colors:artColors(dwFlat()).cols,empty:false})}catch(e){}finishArt('free',null,null,{t,live:lv,after:()=>say('Beautiful!')})};
// adım adım
function stepsOf(p){
  const doc=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${p.svg}</svg>`,'image/svg+xml');const out=[];
  [...doc.documentElement.children].forEach(el=>{const isD=/(^|\s)d(\s|$)/.test(el.getAttribute('class')||'');const html=new XMLSerializer().serializeToString(el).replace(/ xmlns="[^"]*"/g,'');
    if(isD&&out.length&&out[out.length-1].d)out[out.length-1].html+=html;else out.push({d:isD,k:el.getAttribute('data-k'),html})});
  return out;
}
function pickLesson(id){
  dw.lesson=id;dw.steps=stepsOf(byId(id));dw.step=0;dw.hide=false;dw.undo=[];dw.st=[];dw.stSel=-1;dwStRender();dw.ctx.clearRect(0,0,dw.Pp,dw.Pp);
  renderStPick();stLook();
}
function renderStep(speak){
  if(dw.step>=dw.steps.length)return stPaint();
  dw.stage='draw';$('stHide').hidden=false;$('dwPal').classList.remove('dim');$('stPrev').textContent='◂ Geri';renderStages();
  const p=byId(dw.lesson),st=dw.steps,i=dw.step,n=st.length,done=i>=n;
  const prev=st.slice(0,Math.min(i,n)).map(s=>s.html).join('');
  const curH=done?'':st[i].html.replace(/#1d2a6b/g,'#ff5a4e');
  $('dwGuide').innerHTML=dw.hide?'':`<svg viewBox="0 0 300 300"><g fill="none" stroke="#1d2a6b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="${done?.55:.3}">${prev}</g><g fill="none" stroke="#ff5a4e" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="14 10">${curH}</g></svg>`;
  $('stDots').innerHTML=st.map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('');
  if(done){$('stInfo').innerHTML=`Bitti! Harika bir ${p.tr}!<small>You drew a ${p.en}! Şimdi istersen boya.</small>`;$('stNext').innerHTML=FIN_HTML;$('stNext').classList.add('fin');if(speak){say(`You drew a ${p.en}! Look, it's alive!`);dwAlive(p)}return}
  const part=st[i].d?['face and details','yüz ve detaylar']:(PART[st[i].k]||['part','parça']);
  $('stInfo').innerHTML=`Adım ${i+1}/${n}: ${part[1]} çiz<small>Draw the ${part[0]}!</small>`;$('stNext').textContent='İleri ▸';$('stNext').classList.remove('fin');
  if(speak)guide(i===0?`Let's draw a ${p.en}!`:'Now',i===0?`Hadi ${p.tr} çizelim! Önce ${part[1]} çiz.`:`Şimdi ${part[1]} çiz.`,`Draw the ${part[0]}.`);
}
$('stPick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SFX.tap();pickLesson(b.dataset.l)});
$('stNext').onclick=()=>{if(dw.stage==='look'){dw.step=0;SFX.tap();renderStep(true);return}if(dw.stage==='paint'){if(dw.aliving)return;saveDrawing(true);const L=dw.lesson,lp=byId(L);toast('Sanat Duvarına asıldı ★');dw.aliving=true;guide('Yay! You did it!','Yaşasın! Çizimin canlandı!');
    aliveGo($('dwWrap'),[$('dwGuide'),$('dwC'),$('dwSt')],Alive.motionFor(lp),()=>{dw.aliving=false;if(scr!=='draw'||dw.lesson!==L)return;pic=lp;win({stay:true});const i=STEP_PICS.indexOf(L);pickLesson(STEP_PICS[(i+1)%STEP_PICS.length])});return}dw.step++;SFX.tap();renderStep(true)};
$('stPrev').onclick=()=>{SFX.tap();if(dw.stage==='look')return stLook();if(dw.stage==='paint'){dw.step=dw.steps.length-1;return renderStep(true)}if(dw.step>0){dw.step--;renderStep(true)}};
$('stHide').onclick=()=>{dw.hide=!dw.hide;$('stHide').textContent=dw.hide?'İzi göster':'İzi gizle';renderStep(false)};

// ---- renk karıştırma ----
let mixSel=[];const mixSess={keys:[],t:null};
// karışım kartı: bu oturumda bulunan renkler, "red + yellow = orange" (Sanat Duvarı'na asılır)
function mixCardSvg(keys){const L=keys.slice(-4),W=600,rh=L.length?Math.min(130,460/L.length):130,dot=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="${rh*.3}" fill="${c}" stroke="#1d2a6b" stroke-width="5"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W}" viewBox="0 0 ${W} ${W}"><rect width="${W}" height="${W}" fill="#fffdf5"/><text x="300" y="78" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="46" fill="#1d2a6b">My colours!</text>`+
    L.map((k,i)=>{const [a,b]=k.split('+').map(n=>MIX_BASE.find(m=>m.en===n)),r=MIX[k],y=140+rh*.5+i*rh;return dot(90,y,a.c)+`<text x="158" y="${y+14}" font-family="sans-serif" font-weight="700" font-size="44" fill="#1d2a6b">+</text>`+dot(230,y,b.c)+`<text x="298" y="${y+14}" font-family="sans-serif" font-weight="700" font-size="44" fill="#1d2a6b">=</text>`+dot(380,y,r.c)+`<text x="${380+rh*.36}" y="${y+12}" font-family="sans-serif" font-weight="700" font-size="${Math.round(rh*.26)}" fill="#1d2a6b">${r.en}</text>`}).join('')+'</svg>'}
$('mixDone').onclick=async()=>{if(!mixSess.keys.length){SFX.no();return}SFX.tap();try{const img=await svgJpeg(mixCardSvg(mixSess.keys),600);mixSess.t=finishArt('mix',img,{mx:1},{prev:mixSess.t,after:()=>guide('What lovely colours!','Ne güzel renkler buldun!')})}catch(e){toast('Kaydedilemedi')}};
function renderMix(){
  $('pots').innerHTML=MIX_BASE.map((c,i)=>`<button data-i="${i}"${mixSel.includes(i)?' class="sel"':''}><i style="background:${c.c}"></i>${c.tr}</button>`).join('');
  const [a,b]=mixSel.map(i=>MIX_BASE[i]);
  $('bowl').className='bowl';$('bowl').querySelector('.a').style.background=a?a.c:'transparent';$('bowl').querySelector('.b').style.background=b?b.c:'transparent';
  $('bowl').querySelector('.a').style.opacity=a?1:.15;$('bowl').querySelector('.b').style.opacity=b?1:.15;
  if(!$('eq').dataset.keep)$('eq').innerHTML=mixSel.length<2?'<small>İki renk seç</small>':`${a.en} + ${b.en} = ?<small>${a.tr} + ${b.tr} = ?</small>`;
  $('eq').dataset.keep='';
  $('mixFound').textContent=`Bulduğun renkler: ${P.mixes.length} / ${Object.keys(MIX).length}`;
}
$('pots').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;SFX.tap();sayColor(MIX_BASE[i]);
  if(mixSel.includes(i))mixSel=mixSel.filter(x=>x!==i);else{mixSel.push(i);if(mixSel.length>2)mixSel.shift()}renderMix()});
$('mixGo').onclick=()=>{if(mixSel.length<2){SFX.no();toast('Önce iki renk seç');return}
  const [a,b]=mixSel.map(i=>MIX_BASE[i]),key=[a.en,b.en].sort().join('+'),r=MIX[key];
  const res=$('bowl').querySelector('.res');res.style.background=r.c;$('bowl').classList.add('mix');SFX.mix();
  setTimeout(()=>{$('eq').innerHTML=`${a.en} + ${b.en} = <span style="color:${r.c==='#ffffff'?'inherit':r.c};-webkit-text-stroke:.5px #1d2a6b">${r.en}</span><small>${a.tr} + ${b.tr} = ${r.tr}</small>`;say(`${cap(a.en)} and ${b.en} make ${r.en}!`);
    if(!mixSess.keys.includes(key))mixSess.keys.push(key);$('mixDone').hidden=false;
    if(!P.mixes.includes(key)){P.mixes.push(key);questDo('art');dayDo('art');save();if(P.mixes.length===Object.keys(MIX).length){giveStar(2);toast('Bütün renkleri buldun! +2 yıldız')}}
    $('mixFound').textContent=`Bulduğun renkler: ${P.mixes.length} / ${Object.keys(MIX).length}`},900);
  setTimeout(()=>{mixSel=[];$('eq').dataset.keep='1';renderMix()},3600);
};

// ---- çizgi çalışması ----
let lnCur=LINES[0];const lnSess={shots:[],t:null};
// çocuğun çizdiği çizgi (kılavuz + mürekkep) oturum sayfasına eklenir; sayfa Sanat Duvarı'nda tek eser olarak güncellenir
function lnShot(l){const cs=$('lnArena').querySelectorAll('.trw canvas');if(cs.length<2)return;const c=document.createElement('canvas');c.width=c.height=280;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,280,280);cs.forEach(k=>x.drawImage(k,0,0,280,280));
  lnSess.shots=lnSess.shots.filter(s=>s.id!==l.id).concat([{id:l.id,en:l.en,c}]).slice(-4)}
function lnSheet(){const S=lnSess.shots,c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');x.fillStyle='#fffdf5';x.fillRect(0,0,600,600);
  const n=S.length,cell=n<=1?500:280,pos=n<=1?[[50,40]]:[[14,14],[306,14],[14,306],[306,306]];
  S.forEach((s,i)=>{const [px,py]=pos[i];x.fillStyle='#fff';x.strokeStyle='#1d2a6b';x.lineWidth=4;x.beginPath();x.roundRect?x.roundRect(px,py,cell,cell,22):x.rect(px,py,cell,cell);x.fill();x.stroke();x.drawImage(s.c,px+6,py+6,cell-12,cell-12)});
  return Promise.resolve(c.toDataURL('image/jpeg',.8))}
function openLines(){show('lines');
  $('lnPick').innerHTML=LINES.map(l=>`<button data-ln="${l.id}"><svg viewBox="0 0 300 300"><path d="${l.d}" fill="none" stroke="#1d2a6b" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg>${l.tr}</button>`).join('');
  startLine(lnCur)}
function startLine(l){
  lnCur=l;$('lnPick').querySelectorAll('button').forEach(b=>b.classList.toggle('sel',b.dataset.ln===l.id));
  $('lnQ').innerHTML=`${l.tr}<span>Yeşil noktadan başla, kesik çizginin üstünden git. · Draw a ${l.en}!</span>`;
  const A=$('lnArena'),W=Math.round(Math.max(220,Math.min(A.clientWidth-28||320,340,SPLIT_MQ.matches?999:(window.visualViewport?visualViewport.height:innerHeight)-A.getBoundingClientRect().top-120)));
  makeTrace(A,W,pathShape(l.d),()=>{giveStar();questDo('art');dayDo('art');save();lnShot(l);
    lnSheet().then(img=>{lnSess.t=finishArt('lines',img,{ln:1},{prev:lnSess.t,after:()=>toast(praise('line')+' +1 yıldız')})}).catch(()=>celebrate(()=>toast(praise('line')+' +1 yıldız')))},{ink:.075,cover:.5,stray:.5,okLabel:'Bitti ✓'});
  setTimeout(()=>guide('',`${l.tr} çiz. Yeşil noktadan başla.`,`Draw a ${l.en}!`),200);
}
$('lnPick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SFX.tap();startLine(LINES.find(l=>l.id===b.dataset.ln))});
$('lnSay').onclick=()=>say(`Draw a ${lnCur.en}!`);

// =============== dinle: şarkılar ve hikâyeler ===============
function renderListen(){
  {const c=$('toMove');if(c)c.onclick=()=>{SFX.tap();openMove()}}
  $('actMenu').innerHTML=ACT_SONGS.filter(x=>!isLocked(x)).map(s=>`<button data-song="${s.id}"><div class="ic" style="background:#fff">${svgOf(byId(s.pic))}</div><b>${s.title}</b><span>${s.tr} · hareketli</span></button>`).join('');
  $('actMenu').querySelectorAll('button').forEach(b=>paintC(b,byId(ACT_SONGS.find(s=>s.id===b.dataset.song).pic)));
  $('songMenu').innerHTML=SONGS.filter(x=>!isLocked(x)).map(s=>`<button data-song="${s.id}"><div class="ic" style="background:#fff">${svgOf(byId(s.pic))}</div><b>${s.title}</b><span>${s.tr}</span></button>`).join('');
  $('storyMenu').innerHTML=STORIES.filter(x=>!isLocked(x)).map(s=>`<button data-story="${s.id}"><div class="ic" style="background:#fff">${svgOf(byId(s.cover))}</div><b>${s.title}</b><span>${s.tr} · ${s.pages.length} sayfa</span></button>`).join('');
  $('songMenu').querySelectorAll('button').forEach(b=>paintC(b,byId(SONGS.find(s=>s.id===b.dataset.song).pic)));
  $('storyMenu').querySelectorAll('button').forEach(b=>paintC(b,byId(STORIES.find(s=>s.id===b.dataset.story).cover)));
}
$('songMenu').addEventListener('click',e=>{const b=e.target.closest('button');if(b){SFX.tap();openSong(b.dataset.song)}});
$('actMenu').addEventListener('click',e=>{const b=e.target.closest('button');if(b){SFX.tap();openSong(b.dataset.song)}});
$('storyMenu').addEventListener('click',e=>{const b=e.target.closest('button');if(b){SFX.tap();openStory(b.dataset.story)}});
let song=null;
const linePic=(l)=>{const p=byId(l.pic),f=Object.assign({},colorOf(p));if(l.fill)f[p.main]=l.fill;return{p,f}};
let sgLoop=false,sgAt=0;
function openSong(id){
  song=SONGS.concat(ACT_SONGS).find(s=>s.id===id);show('song');$('sgTitle').innerHTML=`${song.title}<small>${song.tr}</small>`;
  $('sgLines').innerHTML=song.lines.map((l,i)=>`<li data-i="${i}">${l.t}<small>${l.tr}</small></li>`).join('');
  $('sgProg').innerHTML=song.lines.map((_,i)=>`<i data-i="${i}"></i>`).join('');
  sgAt=0;showLine(0,false);$('sgPlay').textContent='Çal ▸';$('song').classList.remove('playing');
}
function kidSvg(){const g=false,ms=MSC((prof()||{}).m),acc=(ms&&ms.a&&ms.a[0]&&ms.a[0][5])||'#2f80ed';const sk='#f3c39b',ln='#1d2a6b',hair='#6b3e1f',top=acc,bot='#27466e';
  const arm=(c,x,hx)=>`<g class="k-arm ${c}"><path d="M${x} 106 L${hx} 152" stroke="${top}" stroke-width="15" stroke-linecap="round"/><path d="M${(x+hx)/2+(hx-x)*.1} 131 L${hx} 152" stroke="${sk}" stroke-width="11" stroke-linecap="round"/><circle cx="${hx}" cy="154" r="8" fill="${sk}" stroke="${ln}" stroke-width="2.5"/></g>`;
  const leg=(c,x,fx)=>`<g class="k-leg ${c}"><path d="M${x} 166 L${fx} 210" stroke="${sk}" stroke-width="12" stroke-linecap="round"/>${g?'':`<path d="M${x} 162 L${x+(fx-x)*.45} 184" stroke="${bot}" stroke-width="16" stroke-linecap="round"/>`}<ellipse cx="${fx+(fx<100?-5:5)}" cy="214" rx="13" ry="7" fill="${ln}"/></g>`;
  const body=g?`<path d="M80 100 Q100 94 120 100 L136 178 Q100 186 64 178 Z" fill="${top}" stroke="${ln}" stroke-width="3" stroke-linejoin="round"/><path d="M72 150 Q100 156 128 150" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`
    :`<rect x="76" y="98" width="48" height="66" rx="16" fill="${top}" stroke="${ln}" stroke-width="3"/><rect x="77" y="150" width="46" height="18" rx="6" fill="${bot}" stroke="${ln}" stroke-width="3"/>`;
  const hairB=g?`<path d="M64 58 Q60 104 74 112 L80 70Z M136 58 Q140 104 126 112 L120 70Z" fill="${hair}" stroke="${ln}" stroke-width="2.5"/>`:'';
  const hairT=g?`<path d="M66 60 Q68 24 100 24 Q132 24 134 60 Q120 40 100 44 Q80 40 66 60Z" fill="${hair}" stroke="${ln}" stroke-width="2.5"/><path d="M122 30 l14 -8 l-2 16 Z M122 30 l-6 -12 l14 4Z" fill="#ff5a4e" stroke="${ln}" stroke-width="2"/>`
    :`<path d="M66 58 Q64 26 100 24 Q134 24 134 56 Q124 40 110 42 Q104 34 96 42 Q78 38 66 58Z" fill="${hair}" stroke="${ln}" stroke-width="2.5"/>`;
  return `<svg class="kid" viewBox="28 8 144 222" aria-hidden="true"><g class="k-all"><g class="k-z"><text x="140" y="40" font-size="22" font-weight="700" fill="${ln}">z</text><text x="156" y="22" font-size="16" font-weight="700" fill="${ln}">z</text></g>
  ${leg('k-legL',90,84)}${leg('k-legR',110,116)}${hairB}${body}${arm('k-armL',80,60)}${arm('k-armR',120,140)}
  <g class="k-head"><circle cx="100" cy="62" r="34" fill="${sk}" stroke="${ln}" stroke-width="3"/>${hairT}<g class="k-eyes"><circle cx="88" cy="64" r="4.5" fill="${ln}"/><circle cx="112" cy="64" r="4.5" fill="${ln}"/></g><g class="k-eyesc" stroke="${ln}" stroke-width="3" fill="none" stroke-linecap="round"><path d="M83 65 q5 4 10 0 M107 65 q5 4 10 0"/></g><circle cx="80" cy="74" r="5" fill="#ff8a80" opacity=".6"/><circle cx="120" cy="74" r="5" fill="#ff8a80" opacity=".6"/><path d="M90 78 q10 9 20 0" stroke="${ln}" stroke-width="3" fill="none" stroke-linecap="round"/></g></g></svg>`}
// şarkı sahnesi: masal sahnesi gibi arka plan + resim; hareketli satırda çocuk figürü dans eder
const SG_NOTE='<svg class="sg-n" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="6.5" cy="18" r="3" fill="currentColor"/><circle cx="16.5" cy="16" r="3" fill="currentColor"/></svg>';
function showLine(i,bounce){const l=song.lines[i],{p,f}=linePic(l);sgAt=i;
  const st=$('sgStage'),bg=bgSvg(sceneBg(p.id)),notes=bounce?`<span class="sg-ns">${SG_NOTE}${SG_NOTE}${SG_NOTE}</span>`:'';
  if(l.mv){st.className='tstage scene sgstage act-on'+(bounce?' live':'');st.innerHTML=`${bg}${notes}<div class="act"><div class="act-m kidbox${bounce?' mv-'+l.mv:''}" id="actM">${kidSvg()}</div><div class="act-p">${svgOf(p)}</div><b class="act-l" id="actL">${bounce?'Sen de: ':''}${MOVES[l.mv]}</b></div>`;paintWith(st.querySelector('.act-p'),f)}
  else{st.className='tstage scene sgstage'+(bounce?' live':'');st.innerHTML=`${bg}${notes}<div class="main">${svgOf(p)}</div><span class="sg-mas" id="sgMas"></span>`;paintWith(st.querySelector('.main'),f);if(!mascotInto($('sgMas')))$('sgMas').remove()}
  const w=l.t.split(/\s+/);$('sgNow').innerHTML=w.map((x,k)=>`<span data-w="${k}">${esc(x)}</span>`).join(' ');$('sgNowTr').textContent=l.tr;
  $('sgKar').classList.toggle('on',!!bounce);
  $('sgProg').querySelectorAll('i').forEach(x=>{const k=+x.dataset.i;x.className=k<i?'done':k===i?'now':''});
  $('sgLines').querySelectorAll('li').forEach(li=>li.classList.toggle('on',+li.dataset.i===i&&bounce))}
// karaoke: kelimeler sırayla parlar
function sgWords(tok,dur){const ws=[...$('sgNow').querySelectorAll('span')];const per=Math.max(260,dur/Math.max(1,ws.length));ws.forEach((x,k)=>setTimeout(()=>{if(tok===songTok)x.classList.add('lit')},k*per))}
function playSong(from=0){
  const tok=++songTok;let i=from;$('sgPlay').textContent='Durdur ■';$('song').classList.add('playing');
  const next=()=>{if(tok!==songTok)return;
    if(i>=song.lines.length){if(sgLoop){i=0;return next()}$('sgPlay').textContent='Tekrar çal ▸';$('song').classList.remove('playing');showLine(song.lines.length-1,false);giveStar();day().lis++;questDo('art');save();celebrate(()=>toast('Şarkı bitti! +1 yıldız'));return}
    const l=song.lines[i];showLine(i,true);playMotif(i);
    setTimeout(()=>{if(tok!==songTok)return;let fired=false;sgWords(tok,600+l.t.split(' ').length*380);const go=()=>{if(fired||tok!==songTok)return;fired=true;if(l.mv){const L=$('actL'),m=/^num(\d)$/.exec(l.pic),n=m?+m[1]:4;if(L)L.classList.add('now');for(let k=0;k<n;k++){tone(k%2?523:784,k*.6,.15,'triangle',.07);if(m)setTimeout(()=>{if(tok===songTok&&$('actL'))$('actL').textContent=Array.from({length:k+1},(_,j)=>j+1).join(' · ')},k*600)}setTimeout(()=>{i++;next()},Math.max(2500,n*600+900))}else{i++;setTimeout(next,350)}};
      say(l.t,{rate:.85,pitch:1.35,end:go});setTimeout(go,1500+l.t.split(' ').length*520)},700)};
  next();
}
const sgStop=()=>{songTok++;stopSpeech();$('sgPlay').textContent='Çal ▸';$('song').classList.remove('playing')};
$('sgPlay').onclick=()=>{if($('sgPlay').textContent.startsWith('Durdur')){sgStop();showLine(sgAt,false);return}SFX.tap();playSong($('sgPlay').textContent.startsWith('Tekrar')?0:sgAt)};
const sgJump=d=>{SFX.tap();const i=Math.max(0,Math.min(song.lines.length-1,sgAt+d)),pl=$('song').classList.contains('playing');if(pl)playSong(i);else{showLine(i,true);say(song.lines[i].t,{rate:.85,pitch:1.35})}};
$('sgPrev').onclick=()=>sgJump(-1);$('sgNext').onclick=()=>sgJump(1);
$('sgLoop').onclick=()=>{sgLoop=!sgLoop;SFX.tap();$('sgLoop').setAttribute('aria-pressed',sgLoop);$('sgLoop').classList.toggle('sel',sgLoop);toast(sgLoop?'Şarkı tekrar tekrar çalacak':'Tekrar kapalı')};
$('sgLines').addEventListener('click',e=>{const li=e.target.closest('li');if(!li)return;sgStop();const i=+li.dataset.i;showLine(i,true);say(song.lines[i].t,{rate:.85,pitch:1.35})});
let story=null,spage=0;
function openStory(id){story=STORIES.find(s=>s.id===id);spage=0;show('story');$('syTitle').innerHTML=`${story.title}<small>${story.tr}</small>`;renderPage(age()<7)}
function renderPage(read){
  const pg=story.pages[spage];
  $('syStage').className='vis stage'+(pg.pics.length===1?' one':'');
  $('syStage').innerHTML=pg.pics.map(id=>svgOf(byId(id))).join('');
  $('syStage').querySelectorAll('svg').forEach((s,i)=>paintWith(s,colorOf(byId(pg.pics[i]))));
  $('sySent').innerHTML=pg.t.split(' ').map(w=>`<button data-w="${esc(w.replace(/[^A-Za-z']/g,''))}">${esc(w)}</button>`).join('');
  $('syTr').textContent=pg.tr;
  $('syDots').innerHTML=story.pages.map((_,j)=>`<i class="${j<=spage?'on':''}"></i>`).join('');
  $('syPrev').style.visibility=spage?'visible':'hidden';$('syNext').textContent=spage===story.pages.length-1?'Bitir ✓':'İleri ▸';
  if(read)readPage();
}
function readPage(){const bs=$('sySent').querySelectorAll('button');bs.forEach(b=>b.classList.add('on'));say(story.pages[spage].t,{end:()=>bs.forEach(b=>b.classList.remove('on'))})}
$('sySent').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!b.dataset.w)return;b.classList.add('on');setTimeout(()=>b.classList.remove('on'),600);const p=PICS.find(x=>x.en===b.dataset.w.toLowerCase());p?sayWord(p):say(b.dataset.w)});
$('syRead').onclick=readPage;
$('syPrev').onclick=()=>{if(spage>0){spage--;SFX.flip();renderPage(age()<7)}};
$('syNext').onclick=()=>{if(spage<story.pages.length-1){spage++;SFX.flip();renderPage(age()<7);return}
  giveStar();day().lis++;questDo('art');dayDo('story');save();celebrate(()=>{toast('Hikâye bitti! +1 yıldız');show('listen')})};

// =============== ebeveyn kilidi ===============
let ga=0,gIn='',gWrong=0,gLockUntil=0,gateCb=null,gateTimer=null;
const NW=['sıfır','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz'];
function openGate(next,why){gateNext=typeof next==='string'?next:null;gateCb=typeof next==='function'?next:null;
  const a=6+Math.floor(Math.random()*4),b=6+Math.floor(Math.random()*4);ga=a*b;gIn='';
  $('gQ').textContent=`${NW[a]} kere ${NW[b]} kaç eder?`;$('gWhy').textContent=why||'Bu bölüm ebeveynler içindir. Devam etmek için soruyu yanıtlayın.';
  $('gPad').innerHTML=shuf([0,1,2,3,4,5,6,7,8,9]).map(n=>`<button data-n="${n}">${n}</button>`).join('')+'<button data-n="del" class="gdel" aria-label="Sil">⌫</button>';
  gDisp();$('gErr').textContent='';show('gate');gLockTick()}
function gDisp(){$('gA').textContent=gIn||'·'}
function gLockTick(){clearInterval(gateTimer);const left=()=>Math.ceil((gLockUntil-Date.now())/1000);
  const upd=()=>{const l=left();$('gPad').classList.toggle('lock',l>0);$('gOk').disabled=l>0;if(l>0)$('gErr').textContent=`Çok fazla hatalı deneme. ${l} saniye bekleyin.`;else{clearInterval(gateTimer);if(gWrong>=3){gWrong=0;$('gErr').textContent=''}}};upd();if(left()>0)gateTimer=setInterval(upd,1000)}
$('gPad').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||Date.now()<gLockUntil)return;if(b.dataset.n==='del')gIn=gIn.slice(0,-1);else if(gIn.length<3)gIn+=b.dataset.n;gDisp()});
$('toParent').onclick=()=>openGate('parent');
$('stopParent').onclick=()=>openGate('parent');
$('nightParent').onclick=()=>openGate(()=>{show('night');$('nightParent').hidden=true;$('nightOpts').hidden=false},'Uyku saati geldi. Devam edip etmeyeceğine bir ebeveyn karar versin.');
$('gBack').onclick=()=>{gateCb=null;goBack('home')};
const gateOk=()=>{if(Date.now()<gLockUntil)return;
  if(+gIn===ga&&gIn!==''){gWrong=0;const cb=gateCb;gateCb=null;if(cb){goBack('home');setTimeout(cb,50)}else show(gateNext||'parent');return}
  gWrong++;gIn='';gDisp();if(gWrong>=3){gLockUntil=Date.now()+60000;gLockTick()}else $('gErr').textContent='Yanıt doğru değil.'};
// izin isteyen ya da dışarı paylaşan işlemler için ebeveyn onayı (oturum boyunca bir kez)
const gatePass=new Set();
function withGate(kind,why,fn){if(gatePass.has(kind))return fn();openGate(()=>{gatePass.add(kind);fn()},why)}
$('gOk').onclick=gateOk;

// =============== ebeveyn paneli ===============
const DAYTR=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
function week(){const out=[];for(let i=6;i>=0;i--){const k=dkOff(i),d=new Date();d.setDate(d.getDate()-i);out.push({k,lab:DAYTR[d.getDay()],v:P.days[k]||{sec:0,wins:0,col:0,drw:0,lis:0,words:[]}})}return out}
// =============== duygu sorusu (günde bir kez, isteğe bağlı) ===============
const MOODS=[['happy','Mutlu','😊'],['excited','Heyecanlı','🤩'],['tired','Yorgun','😴'],['sad','Üzgün','😢'],['angry','Kızgın','😠']];
const MOOD_R={happy:['Ne güzel! Hadi yolculuğa!','Yay! Let us play!'],excited:['Harika! Enerjin yolculuğa yeter!','Wow! Let us go!'],
  tired:['Yorgun hissetmek normal. Sakin bir masal dinleyelim mi?','Let us take it easy.'],sad:['Üzgün hissetmek normal. İstersen bir büyüğüne sarıl, ona anlat. Birlikte nefes alalım mı?','I am here with you.'],
  angry:['Kızgın hissetmek normal. Birlikte yavaşça nefes alalım mı?','Let us breathe together.']};
function moodAsk(){if(!P||P.noMood||scr!=='journey'||overlayOpen())return;P.mood=P.mood||{};if(P.mood[dk()]!==undefined)return;
  // ilk gün sorma: kurulum günü yeterince yoğun
  if(!Object.keys(P.days).some(k=>k!==dk()))return;
  $('jrBox').innerHTML=`<h2>Bugün nasıl hissediyorsun?</h2><p class="small">Doğru ya da yanlış cevap yok.</p><div class="md-opts">${MOODS.map(([k,t,e])=>`<button data-md="${k}"><span aria-hidden="true">${e}</span><b>${t}</b></button>`).join('')}</div><button class="btn sm" data-md="skip">Şimdi değil</button>`;
  $('jrDlg').classList.add('on');setTimeout(()=>sayTr('Bugün nasıl hissediyorsun?'),300)}
$('jrBox').addEventListener('click',e=>{const b=e.target.closest('[data-md],[data-mg]');if(!b)return;
  if(b.dataset.mg){$('jrDlg').classList.remove('on');SFX.tap();if(b.dataset.mg==='calm')show('calm');else if(b.dataset.mg==='tale'){const t=shuf(TALES.filter(x=>!x.ser))[0]||TALES[0];openTale(t.id)}return}
  const k=b.dataset.md;P.mood=P.mood||{};P.mood[dk()]=k==='skip'?'':k;const ks=Object.keys(P.mood).sort();while(ks.length>21)delete P.mood[ks.shift()];save();SFX.tap();
  if(k==='skip'||k==='happy'||k==='excited'){$('jrDlg').classList.remove('on');if(MOOD_R[k])guide(MOOD_R[k][1],MOOD_R[k][0]);return}
  const r=MOOD_R[k];$('jrBox').innerHTML=`<div class="md-big" aria-hidden="true">${MOODS.find(m=>m[0]===k)[2]}</div><p class="md-say">${r[0]}</p><div class="tools">${k==='tired'?'<button class="btn" data-mg="tale">Masal dinle</button>':'<button class="btn" data-mg="calm">Birlikte nefes</button>'}<button class="btn sm" data-mg="go">Yolculuğa devam</button></div>`;sayTr(r[0])});
const moodTxt=k=>{const m=MOODS.find(x=>x[0]===k);return m?m[2]+' '+m[1]:'—'};

// =============== sofra kartı: akşam yemeğinde konuşmak için ===============
function sofraData(){for(let i=0;i<3;i++){const d=P.days[dkOff(i)];const ids=d?[...new Set([...(d.pics||[]),...(d.words||[])])].map(byId).filter(p=>p&&p.th!=='numbers'):[];if(ids.length)return {i,ws:shuf(ids).slice(0,3)}}return null}
function renderSofra(){const el=$('pSof');if(!el||!P)return;const sd=sofraData(),nm=prof().name||'Çocuğunuz';
  const OPEN=['Bugün en çok hangi resmi boyamak hoşuna gitti?','Masaldaki kahraman ne yaptı, sen olsan ne yapardın?','Bugün en sevdiğin renk hangisiydi, neden?','Oyun arkadaşın '+budName()+' bugün ne dedi?'];
  const oq=OPEN[new Date().getDate()%OPEN.length];
  if(!sd){el.innerHTML=`<h3>Sofra kartı</h3><p class="small" style="margin:0">${esc(nm)} oynadıkça burada akşam yemeğinde konuşabileceğiniz kelimeler ve bir soru çıkar.</p>`;return}
  const w=sd.ws[0],when=['Bugün','Dün','Geçen gün'][sd.i],md=P.mood&&P.mood[dk()];
  el.innerHTML=`<h3>Sofra kartı <small>${when} öğrendikleri</small></h3>
   <div class="sof-w">${sd.ws.map(p=>`<button data-sof="${p.id}"><b lang="en">${esc(p.en)}</b><small>${esc(p.tr)}</small></button>`).join('')}</div>
   <p class="sof-q"><b>Sorun:</b> "${esc(cap(w.tr))} İngilizce nasıl söyleniyordu?" <small>(cevap: <span lang="en">${esc(w.en)}</span>)</small></p>
   <p class="sof-q"><b>Sohbet:</b> ${esc(oq)}</p>
   ${md?`<p class="small" style="margin:4px 0 0">Bugün kendini <b>${moodTxt(md)}</b> hissettiğini söyledi.</p>`:''}
   ${(()=>{const L=(P.feelLoop||[]).filter(x=>x.d===dk());const x=L[L.length-1];if(!x)return '';const F=id=>{const f=FEELS.find(z=>z.id===id);return f?f.tr:id};return `<p class="small fl-loop" style="margin:4px 0 0">Duygu döngüsü: <b>${esc(F(x.b))}</b> → 🎈 balon nefesi → <b>${esc(F(x.a))}</b></p>`})()}
   ${P.mood&&Object.keys(P.mood).length?`<div class="sof-md" aria-label="Son 7 günün duyguları">${[6,5,4,3,2,1,0].map(i=>{const k=P.mood[dkOff(i)];const m=MOODS.find(x=>x[0]===k);return `<span title="${dkOff(i)}">${m?m[2]:'·'}</span>`}).join('')}</div>`:''}
   <div class="tools" style="justify-content:flex-start"><button class="btn sm" id="sofShare">Paylaş / kopyala</button></div>`;
  el.querySelectorAll('[data-sof]').forEach(b=>b.onclick=()=>sayWord(byId(b.dataset.sof)));
  $('sofShare').onclick=async()=>{const t=`${nm} ${when.toLowerCase()} şu kelimeleri öğrendi: ${sd.ws.map(p=>p.en+' ('+p.tr+')').join(', ')}. Soru: "${cap(w.tr)} İngilizce nasıl söyleniyordu?" ${oq}`;
    try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==='AbortError')return}
    try{await navigator.clipboard.writeText(t);toast('Kopyalandı')}catch(e){toast(t)}}}

// =============== veri koruması: kalıcı depolama + yedek hatırlatması ===============
try{if(navigator.storage&&navigator.storage.persist&&!S.get('persistAsk')){S.set('persistAsk',1);navigator.storage.persisted().then(p=>p||navigator.storage.persist()).catch(()=>{})}}catch(e){}
function renderBakCard(){const el=$('pBak');if(!el||!P)return;const lb=S.get('lastBak'),days=lb?Math.floor((Date.now()-lb)/864e5):null,used=Object.keys(P.days).length;
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)&&!standalone();
  const need=(!lb&&used>=3)||(days!==null&&days>=30);
  if(!need&&!ios){el.hidden=true;return}el.hidden=false;
  el.innerHTML=`<h3>Kayıtları koruyun</h3>${need?`<p style="margin:0 0 8px">${!lb?'Henüz hiç yedek almadınız.':`Son yedek <b>${days} gün</b> önce alındı.`} Günlük, yıldızlar ve ilerleme yalnızca bu telefonda duruyor; bir yedek dosyası saklamanızı öneririz.</p><button class="btn sm" id="bakNow">Şimdi yedekle</button>`:''}
   ${ios?`<p class="small" style="margin:8px 0 0">iPhone/iPad'de Safari, ana ekrana eklenmemiş sitelerin kayıtlarını uzun süre açılmazsa silebilir. <b>Paylaş → Ana Ekrana Ekle</b> ile ekleyin; kayıtlar korunur.</p>`:''}`;
  const b=$('bakNow');if(b)b.onclick=()=>$('sBak').click()}

// =============== masal sonrası: resimli anlama + sahneleri sıralama (yeniden anlatma) ===============
function taleRecall(t){const sc=(t.scenes||[]).filter(x=>byId(x.p));if(sc.length<3)return;const inT=new Set(sc.map(x=>x.p).concat(...sc.map(x=>x.side||[])));
  const who=sc[0].p,dis=shuf(agePics().filter(p=>!inT.has(p.id)&&p.th!=='numbers'&&p.th!=='shapes')).slice(0,2).map(p=>p.id);
  // sıralama için farklı resimli üç sahne: baş, orta, son
  const uniq=[];sc.forEach(x=>{if(!uniq.some(y=>y.p===x.p))uniq.push(x)});if(uniq.length<3)return;const seq=[uniq[0],uniq[Math.floor((uniq.length-1)/2)],uniq[uniq.length-1]];
  const box=$('jrBox');let step=0;
  const q1=()=>{const opts=shuf([who,...dis]);box.innerHTML=`<h2>Masalda hangisi vardı?</h2><p class="small">Doğru resme dokun.</p><div class="jk-opts">${opts.map(id=>`<button data-rc1="${id}" aria-label="seçenek">${wVis(id)}</button>`).join('')}</div>`;paintVis(box);$('jrDlg').classList.add('on');setTimeout(()=>sayTr('Masalda hangisi vardı?'),250);
    box.querySelectorAll('[data-rc1]').forEach(b=>b.onclick=()=>{if(b.dataset.rc1===who){SFX.ok();b.classList.add('ok');say(wEn(who)+'!');setTimeout(q2,1100)}else{SFX.no();nope(b)}})};
  const q2=()=>{let n=0;const order=shuf([0,1,2]);box.innerHTML=`<h2>Masalı sırala</h2><p class="small">Önce ne oldu? Resimlere sırayla dokun: 1, 2, 3</p><div class="tq-seq">${order.map(i=>`<button data-sq="${i}"><span class="tq-n"></span>${wVis(seq[i].p)}</button>`).join('')}</div>`;paintVis(box);
    setTimeout(()=>sayTr('Önce ne oldu? Resimlere sırayla dokun.'),200);
    box.querySelectorAll('[data-sq]').forEach(b=>b.onclick=()=>{if(b.classList.contains('ok'))return;const i=+b.dataset.sq;if(i===n){SFX.ok();b.classList.add('ok');b.querySelector('.tq-n').textContent=n+1;sayTr(seq[i].n.split(/[.!?]/)[0]);n++;if(n===3)setTimeout(fin,1800)}else{SFX.no();shake(b)}})};
  const fin=()=>{P.tq=P.tq||{};const first=!P.tq[t.id];P.tq[t.id]=dk();if(first)giveStar();save();SFX.win();box.innerHTML=`<div class="md-big" aria-hidden="true">📖</div><h2>${praise('mem')}</h2><p class="small">Masalı baştan sona sen anlattın!${first?' +1 yıldız':''}</p><div class="tools"><button class="btn big" data-buy="x">Tamam</button></div>`;guide('You told the story!','Masalı sen anlattın!')};
  q1()}
document.addEventListener('click',e=>{if(e.target.closest('#tlRecall')&&tl&&tl.t){SFX.tap();taleRecall(tl.t)}});

// =============== Umi diyor ki: komutu duy, bedeninle yap (ekransız hareket) ===============
const MOVES=[['jump','Jump!','Zıpla!','🦘','mv-jump'],['clap','Clap your hands!','Ellerini çırp!','👏','mv-shake'],['nose','Touch your nose!','Burnuna dokun!','👃','mv-pulse'],['turn','Turn around!','Kendi etrafında dön!','🔄','mv-turn'],
  ['stomp','Stomp your feet!','Ayaklarını yere vur!','🦶','mv-jump'],['wave','Wave hello!','El salla!','👋','mv-wave'],['head','Touch your head!','Başına dokun!','🙆','mv-pulse'],['sit','Sit down!','Otur!','🪑','mv-down'],
  ['stand','Stand up!','Ayağa kalk!','🧍','mv-up'],['arms','Arms up!','Kollarını kaldır!','🙌','mv-up'],['toes','Touch your toes!','Ayak parmaklarına dokun!','🦶','mv-down'],['freeze','Freeze!','Donup kal!','❄️','mv-freeze']];
let mv=null;
function openMove(){stopSpeech();mv={i:0,n:age()<=4?6:8,list:[],tok:(mv&&mv.tok||0)+1};const tricky=age()>=5;
  const pool=shuf(MOVES);for(let i=0;i<mv.n;i++)mv.list.push({m:pool[i%pool.length],says:!tricky||i<2||Math.random()>.3});show('move');
  const av=$('mvAv');av.innerHTML='';budAv(av);$('mvGo').hidden=false;$('mvCard').hidden=true;$('mvRule').textContent=tricky?'"Umi says" derse yap! Demezse kıpırdama!':'Umi ne derse yap!';
  setTimeout(()=>guide(tricky?'Umi says... Listen carefully!':'Do what Umi says!',tricky?'Umi "Umi says" derse yap, demezse kıpırdama!':'Umi ne derse bedeninle yap!'),300)}
function moveStep(){if(!mv||scr!=='move')return;const tok=mv.tok;if(mv.i>=mv.list.length){const first=!(P.mvd===dk());P.mvd=dk();if(first)giveStar();save();SFX.win();$('mvCard').hidden=false;$('mvIc').textContent='⭐';$('mvEn').textContent='Great moving!';$('mvTr').textContent='Harika hareket ettin!'+(first?' +1 yıldız':'');$('mvAv').className='mv-av mv-jump';$('mvGo').hidden=false;$('mvGo').textContent='Bir daha ▸';guide('Great moving!','Harika hareket ettin!');mv.i=0;mv.list=shuf(mv.list);return}
  const it=mv.list[mv.i],[id,en,tr,ic,cls]=it.m;$('mvCard').hidden=false;$('mvCard').classList.toggle('trap',!it.says);$('mvIc').textContent=ic;$('mvEn').textContent=(it.says?'Umi says: ':'')+en;$('mvTr').textContent=tr;
  $('mvAv').className='mv-av '+(it.says?cls:'');$('mvStep').textContent=`${mv.i+1} / ${mv.list.length}`;
  say((it.says?'Umi says, ':'')+en,{end:()=>{if(!mv||mv.tok!==tok||scr!=='move')return;
    if(age()<=4&&VS.mode!=='en')sayTr(tr);
    setTimeout(()=>{if(!mv||mv.tok!==tok||scr!=='move')return;if(!it.says){$('mvTr').textContent='Umi "Umi says" demedi! Kıpırdamadın mı? 😄';say('Umi did not say!',{end:()=>setTimeout(next,900)})}else next()},it.says?3800:2600)}});
  const next=()=>{if(!mv||mv.tok!==tok)return;mv.i++;moveStep()}}

// =============== kendi masalını yap: 3 resim seç, kısa İngilizce masal ===============
let ms=null;
const LIVING=['pets','birds','farm','sea','bugs','wild','dino','family','helpers','makers','explorers'];
function msPool(){const seen=new Set([...(P.done||[]),...Object.keys(P.stickers||{}),...(P.learned||[])]);const ps=agePics().filter(p=>p.th!=='numbers'&&p.th!=='shapes'&&!/^c:/.test(p.id));
  const pick=(arr,n)=>{const f=arr.filter(p=>seen.has(p.id));return shuf(f.length>=n?f:arr).slice(0,n)};
  return {hero:pick(ps.filter(p=>LIVING.includes(p.th)),6),rest:pick(ps,9)}}
function openMyStory(){const pl=msPool();ms={pick:[],hero:pl.hero,pool:pl.rest};show('mystory');msRender()}
function msRender(){const box=$('msBody');
  const step=ms.pick.length?2:1,list=step===1?ms.hero:ms.pool.filter(p=>p.id!==ms.pick[0]);
  box.innerHTML=`<p class="intro">${step===1?'Masalının <b>kahramanı</b> kim olsun?':'Şimdi masala katılacak <b>iki resim</b> seç!'}</p><div class="ms-pick">${list.map(p=>{const i=ms.pick.indexOf(p.id);return `<button data-mp="${p.id}" class="${i>=0?'on':''}" aria-label="${esc(p.en)}">${i>=0?`<span class="tq-n">${i+1}</span>`:''}${svgOf(p)}<small lang="en">${esc(p.en)}</small></button>`}).join('')}</div>
   <div class="tools"><button class="btn big" id="msGo"${ms.pick.length<3?' disabled':''}>Masalımı anlat ▸</button></div>`;
  box.querySelectorAll('[data-mp]').forEach(b=>{const p=byId(b.dataset.mp);paintWith(b,P.fills[p.id]&&Object.keys(P.fills[p.id]).length?P.fills[p.id]:tFill(p));
    b.onclick=()=>{const id=b.dataset.mp,i=ms.pick.indexOf(id);if(i>0)ms.pick.splice(i,1);else if(i<0&&ms.pick.length<3){ms.pick.push(id);sayWord(byId(id))}SFX.tap();msRender();if(ms.pick.length===1&&i<0)setTimeout(()=>guide('Now choose two more!','Şimdi iki resim daha seç!'),900)}});
  if(ms.pick.length)box.querySelector('.ms-pick').insertAdjacentHTML('beforebegin',`<p class="small">Kahraman: <b lang="en">${esc(byId(ms.pick[0]).en)}</b> <button class="btn sm" id="msBack">Değiştir</button></p>`);
  {const bk=$('msBack');if(bk)bk.onclick=()=>{ms.pick=[];SFX.tap();msRender()}}
  $('msGo').onclick=()=>{SFX.tap();msTell()};setTimeout(()=>{if(!ms.pick.length)guide('Who is your hero?','Masalının kahramanı kim olsun?')},200)}
function msLines(a,b,c){const A=x=>`${art(x.en)} ${x.en}`,T=x=>x.en;
  return [[`Once upon a time, there was ${A(a)}.`,`Bir zamanlar bir ${a.tr} varmış.`,[a]],[`One day, the ${T(a)} found ${A(b)}!`,`Bir gün ${a.tr} bir ${b.tr} bulmuş!`,[a,b]],
    [`Then the ${T(a)} met ${A(c)}.`,`Sonra bir ${c.tr} ile karşılaşmış.`,[a,c]],[`The ${T(a)} and the ${T(c)} played with the ${T(b)}. They were very happy!`,`${cap(a.tr)} ve ${c.tr}, ${b.tr} ile oynamışlar. Çok mutlu olmuşlar!`,[a,b,c]],[`The end!`,`Son!`,[a,b,c]]]}
function msFill(p){return P.fills[p.id]&&Object.keys(P.fills[p.id]).length?P.fills[p.id]:tFill(p)}
function msTell(){ageSig('mystory');const [a,b,c]=ms.pick.map(byId),L=msLines(a,b,c);let i=0;const tok=ms.tok=(ms.tok||0)+1;const box=$('msBody');
  const step=()=>{if(!ms||ms.tok!==tok||scr!=='mystory')return;const [en,tr,ps]=L[i];
    box.innerHTML=`<div class="ms-scene">${ps.map(p=>`<span data-ms="${p.id}">${svgOf(p)}</span>`).join('')}</div><p class="ms-en" lang="en">${esc(en)}</p><p class="ms-tr">${esc(tr)}</p><p class="small" style="text-align:center">${i+1} / ${L.length}</p>
      <div class="tools">${i<L.length-1?'<button class="btn big" id="msNext">Sonra ▸</button>':'<button class="fin" id="msSave">'+FIN_HTML+'</button><button class="btn" id="msAgain">Yeni masal</button>'}</div>`;
    box.querySelectorAll('[data-ms]').forEach(e=>paintWith(e,msFill(byId(e.dataset.ms))));
    if(VS.mode==='en')say(en);else guide(en,tr);
    const n=$('msNext');if(n)n.onclick=()=>{SFX.tap();i++;step()};
    const sv=$('msSave');if(sv)sv.onclick=async()=>{sv.disabled=true;try{const img=await msImage([a,b,c]);P.msd=P.msd||0;P.msd++;save();finishArt('story',img,{w:a.id,ms:1},{after:()=>guide('What a great story!','Ne güzel bir masal!')})}catch(e){toast('Kaydedilemedi')}};
    const ag=$('msAgain');if(ag)ag.onclick=()=>{SFX.tap();openMyStory()}};
  step()}
async function msImage(ps){const W=720,H=720,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#fffdf5';x.fillRect(0,0,W,H);
  x.fillStyle='#1d2a6b';x.font='bold 40px sans-serif';x.textAlign='center';x.fillText('My Story',W/2,70);x.font='28px sans-serif';x.fillText(`${ps[0].en} · ${ps[1].en} · ${ps[2].en}`,W/2,680);
  const pos=[[60,120,360],[400,150,260],[400,410,260]];
  for(let i=0;i<3;i++){const d=document.createElement('div');d.innerHTML=svgOf(ps[i]);paintWith(d,msFill(ps[i]));const sv=d.querySelector('svg');sv.setAttribute('xmlns','http://www.w3.org/2000/svg');sv.setAttribute('width','300');sv.setAttribute('height','300');
    const im=new Image();await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sv.outerHTML)});const [px,py,sz]=pos[i];x.drawImage(im,px,py,sz,sz)}
  return c.toDataURL('image/jpeg',.85)}

function renderPJr(){const el=$('pJr');if(!el||!P)return;const L=UL(),s=jrSt(),g=gnL();
  el.innerHTML=`<h3>Yolculuk <small>${L.filter(jrCh).length} / ${L.length} bölüm</small></h3><div class="pjr">${L.map((u,i)=>{const op=jrOpenCh(L,i),q=s.q[u.id],n=jrN(u,i);if(!op&&!n)return '';
    return `<div class="pjr-r"><span class="pjr-n">${i+1}</span><div><b lang="en">${esc(u.en)}</b> <small>${esc(u.tr)}</small><div class="pjr-d">${jrOrder(i).slice(0,5).map(k=>`<i class="${jrDone(u,k)?'on':''}" title="${JR_K[k].t}"></i>`).join('')}${jrCh(u)?'<em>Sandık açıldı</em>':''}</div>${q?`<small>Anahtar oyunu: ilk denemede ${q.ok}/${q.n}</small>`:''}</div>${jrCh(u)?`<button class="btn sm" data-pjc="${i}">Karne</button>`:''}</div>`}).join('')}</div>
   <p class="small" style="margin:8px 0 0">Günlükte <b>${g.length}</b> sayfa, <b>${g.filter(x=>x.b!=null).length}</b> rozet${jrStreak()?` · son 7 günde <b>${jrStreak()}</b> gün oynadı`:''}.</p>`}
$('pJr').addEventListener('click',e=>{const b=e.target.closest('[data-pjc]');if(!b)return;SFX.tap();famCardMake(UL()[+b.dataset.pjc])});
// =============== 3 saniyede özet: bu hafta öne çıkanlar + bugün birlikte 2 dakika ===============
const togN=()=>Ozet.together(P&&P.tg,wkKey());
const TOGL={talk:['💬','Birlikte Konuşun'],guess:['✏️','Çiz, Tahmin Et']};
function renderHl(){const el=$('pHl');if(!el||!P)return;const r=weekReport(),G={};Object.entries(GDEF).forEach(([k,v])=>{G[k]={tr:v.tr}});
  const h=Ozet.highlights({days:weekRange(0),gdef:G,words:r.words.filter(id=>{const p=byId(id);return p&&p.th!=='numbers'}),together:togN(),name:(prof()||{}).name||'Çocuğunuz'}),alt=h.suggest==='talk'?'guess':'talk';
  el.innerHTML=`<div class="hl-m"><h3>Bu hafta öne çıkanlar</h3><p class="hl-l">${esc(h.line)}</p>${h.top?`<div class="hl-top"><span aria-hidden="true">${h.top.ic}</span><b>${esc(h.top.t)}</b></div>`:''}${h.words.length?`<div class="hl-w" aria-label="Yeni kelimeler">${h.words.map(id=>{const p=byId(id);return `<button data-hw="${id}" aria-label="${esc(p.en)}: dinle">${svgOf(p)}<b lang="en">${esc(p.en)}</b></button>`}).join('')}</div>`:''}${h.tg?`<p class="hl-tg">👪 ${esc(h.tg)}</p>`:''}${(()=>{const m=PlaySun.minutes(day().sec,P.limit*60);return `<p class="hl-min" id="hlMin">⏱ Bugün ${m.used} dk oynandı · ${m.left} dk kaldı <small>(günlük sınır ${m.limit} dk; çocuk bunu rakamla değil batan güneşle görür)</small></p>`})()}</div>
   <div class="hl-go"><button class="btn big" id="hlGo" data-tg="${h.suggest}"><span aria-hidden="true">${TOGL[h.suggest][0]}</span><span class="hl-gt">Bugün birlikte 2 dakika<small>${TOGL[h.suggest][1]}</small></span></button><button class="link" id="hlAlt" data-tg="${alt}">ya da ${TOGL[alt][1]}</button></div>`;
  el.querySelectorAll('[data-hw]').forEach(b=>paintC(b,byId(b.dataset.hw)))}
$('pHl').addEventListener('click',e=>{const w=e.target.closest('[data-hw]');if(w){sayWord(byId(w.dataset.hw));return}const b=e.target.closest('[data-tg]');if(!b)return;SFX.tap();togStart(b.dataset.tg)});
// kum saati: 2 dakika dolunca oyun kesilmez, yalnızca nazikçe söylenir; ekrandan çıkılınca sessizce kapanır
let TOG=null;
function togStart(k){togStop();if(k==='talk')show('talk');else openGuess();const ms=Ozet.TOG_MS,el=document.createElement('div');el.className='tog';el.setAttribute('role','timer');el.setAttribute('aria-label','Birlikte 2 dakika');
  el.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" class="tog-b"/><circle cx="20" cy="20" r="16" class="tog-f" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/><path d="M14 11h12M14 29h12M15 11c0 6 10 6 10 9s-10 3-10 9M25 11c0 6-10 6-10 9s10 3 10 9" class="tog-h"/></svg><b>2 dk</b>';
  document.body.appendChild(el);const scrK=k==='talk'?'talk':'guess';TOG={k,scr:scrK,t0:Date.now(),ms,el,done:false};
  TOG.iv=setInterval(()=>{const T=TOG;if(!T)return;if(scr!==T.scr){togStop();return}const f=Math.min(1,(Date.now()-T.t0)/T.ms);
    T.el.querySelector('.tog-f').setAttribute('stroke-dashoffset',String(100-f*100));if(!T.done){const left=Math.ceil((T.ms-(Date.now()-T.t0))/60000);T.el.querySelector('b').textContent=f>=1?'✓':left+' dk'}
    if(f>=1)togDone(T.k)},Math.min(1000,Math.max(100,ms/40)))}
function togDone(k){const T=TOG;if(!T||T.done||T.k!==k)return;T.done=true;P.tg=Ozet.addTogether(P.tg,wkKey());save();T.el.classList.add('ok');T.el.querySelector('b').textContent='✓';
  toast('2 dakika tamam, harikaydınız!');setTimeout(()=>{if(TOG===T)togStop()},5000)}
function togStop(){if(!TOG)return;clearInterval(TOG.iv);TOG.el.remove();TOG=null}
function renderParent(){
  if(!P&&profiles&&profiles.length)load(profiles.some(x=>x.id===pid)?pid:profiles[0].id);
  const p=prof(),w=week();
  renderAccount();renderBed();renderVoiceSet();renderAppInfo();renderPaintSet();try{renderPJr()}catch(e){}try{renderHl()}catch(e){}try{renderSofra()}catch(e){}try{renderP4()}catch(e){}try{renderBakCard()}catch(e){}try{renderErrLog()}catch(e){}
  {const A=AP();$('ageProg').innerHTML=`<h3>${age()} yaş programı · ${A.world} <small>(${A.months})</small></h3><p class="small" style="margin:0 0 6px">Bu yaşın odağı: <b>${A.focus}</b></p><div class="goals">${A.goals.map(([k,v])=>`<div><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('')}</div><h3 style="margin-top:10px">Uygulama bu yaşta neyi değiştiriyor?</h3><ul class="small">${A.changes.map(c=>`<li>${esc(c)}</li>`).join('')}</ul><p class="small" style="opacity:.75">Yaş bantları MEB okul öncesi programının 36–48, 48–60 ve 60–72 ay ayrımını izler. Her çocuk kendi hızında gelişir; yaşı panelden ya da ana ekrandan değiştirebilirsiniz.</p>`}
  $('pProfs').innerHTML=profiles.map(x=>`<button class="pr${x.id===pid?' cur':''}" data-pid="${x.id}">${avHtml(x.av)}<b>${esc(x.name||'Çocuk')}</b><span>${AGE[x.age].label}</span></button>`).join('');
  $('pDel').hidden=profiles.length<2;$('pAdd').hidden=profiles.length>=4;
  renderWeekAll();$('wkTitle').textContent=`${p.name||'Çocuğunuz'} · son 7 gün`;
  const words=[...new Set(w.flatMap(d=>d.v.words))];renderLoop();renderHeard();renderAgeSug();
  $('pWords').textContent=words.length;$('pWins').textContent=w.reduce((s,d)=>s+d.v.wins,0);$('pDone').textContent=w.reduce((s,d)=>s+d.v.col,0);
  $('pStreak').textContent=P.garden||0;$('pStk').textContent=`${Object.keys(P.stickers||{}).length+(P.gifts||[]).length} / ${PICS.length+GIFTS.length}`;$('pUnitsH').innerHTML=age()<7?'Kelime yolu <small style="font-weight:600;opacity:.7">(okul öncesi)</small>':'Okul yolu <small style="font-weight:600;opacity:.7">(MEB 2. sınıf İngilizce üniteleri)</small>';$('pUnits').innerHTML=UL().map(u=>`<li class="${uSt()[u.id]?'ok':''}"><b>${u.no}. ${esc(u.en)} <small>${esc(u.tr)}</small></b><span class="bar"><i style="width:${uProg(u)/u.words.length*100}%"></i></span><span>${uProg(u)}/${u.words.length} kelime gördü · ${uMast(u)} kelimeyi öğrendi${uSt()[u.id]?' · ünite bitti ✓':''}</span></li>`).join('');$('pEve').innerHTML=eveningCard();
  const mx=Math.max(P.limit*60,...w.map(d=>d.v.sec));
  $('pWeek').innerHTML=w.map(d=>`<div><span>${d.lab}</span><i style="width:${Math.max(1,d.v.sec/mx*100)}%"></i><span>${Math.round(d.v.sec/60)} dk</span></div>`).join('');
  $('pList').innerHTML=words.length?words.map(id=>{const x=byId(id);return x?`<li><b>${x.en}</b> · ${x.tr}</li>`:''}).join(''):'<li>Bu hafta henüz yeni kelime yok.</li>';
  const miss=Object.entries(P.miss).sort((a,b)=>b[1]-a[1]).slice(0,6);
  $('pMiss').innerHTML=miss.length?miss.map(([id,n])=>{const x=byId(id);return x?`<li><b>${x.en}</b> · ${x.tr} (${n})</li>`:''}).join(''):'<li>Şimdilik zorlandığı kelime yok.</li>';
  $('pAge').innerHTML=Object.keys(AGE).map(k=>`<button data-a="${k}"${+k===p.age?' class="sel"':''}>${AGE[k].label}</button>`).join('');
  $('pGames').textContent=`${cfg().desc}. Sürpriz oyunlar: ${cfg().g.map(x=>GNAME[x]).join(', ')}.`;
  const recL=AGE_LIMIT[p.age];$('seg').innerHTML=[15,20,30,40,50,60].map(m=>`<button data-m="${m}"${m===P.limit?' class="sel"':''}>${m} dk${m===recL?' ✓':''}</button>`).join('')+`<span class="small" style="margin:0">✓ = yaşına önerilen</span>`;
  $('pSfx').innerHTML=`<span style="min-width:7.5em">Oyun efektleri</span><button data-s="1"${sfxOn?' class="sel"':''}>Açık</button><button data-s="0"${sfxOn?'':' class="sel"'}>Kapalı</button>`;
  $('pMic').innerHTML=`<span style="min-width:7.5em">Mikrofon</span><button data-mc="1"${micOn?' class="sel"':''}>Açık</button><button data-mc="0"${micOn?'':' class="sel"'}>Kapalı</button>`;
  renderHwMaker();$('tTheme').innerHTML=THEMES.map(t=>`<option value="${t.id}">${GROUPS.find(g=>g.id===t.g).tr} › ${t.tr} (${PICS.filter(x=>x.th===t.id).length} resim)</option>`).join('');
  $('prSel').innerHTML=THEMES.map(t=>`<optgroup label="${t.tr}">${PICS.filter(x=>x.th===t.id).map(x=>`<option value="${x.id}">${x.tr} · ${x.en}</option>`).join('')}</optgroup>`).join('');{const l=lastPainted();if(l&&$('prSel').querySelector(`option[value="${l}"]`))$('prSel').value=l}
}
$('pProfs').addEventListener('click',e=>{const b=e.target.closest('.pr');if(!b||b.dataset.pid===pid)return;load(b.dataset.pid);SFX.ok();toast(`${prof().name||'Profil'} seçildi`);renderParent()});
$('pAdd').onclick=()=>openSetup('new');$('pEdit').onclick=()=>openSetup('edit');
let delArm=false;
$('pDel').onclick=()=>{if(profiles.length<2)return;if(!delArm){delArm=true;$('pDel').textContent='Emin misiniz? Tekrar dokunun';setTimeout(()=>{delArm=false;$('pDel').textContent='Bu profili sil'},4000);return}
  gnPurge(pid);try{localStorage.removeItem(ML_KEY());localStorage.removeItem('bds_p_'+pid);localStorage.removeItem('bds_g_'+pid)}catch(e){}profiles=profiles.filter(x=>x.id!==pid);S.set('profiles',profiles);delArm=false;$('pDel').textContent='Bu profili sil';load(profiles[0].id);renderParent()};
$('pAge').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;prof().age=+b.dataset.a;S.set('profiles',profiles);applyAgeLimit();renderParent()});
$('seg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!b.dataset.m)return;P.limit=+b.dataset.m;P.limitCustom=P.limit!==AGE_LIMIT[age()];save();renderParent()});
$('pSfx').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sfxOn=b.dataset.s==='1';S.set('sfx',sfxOn);renderParent();SFX.ok()});
$('pMic').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;micOn=b.dataset.mc==='1';S.set('mic',micOn);renderParent()});
$('pCard').onclick=()=>{SFX.tap();wkCardOpen()};
$('pCopy').onclick=()=>{const p=prof(),w=week(),words=[...new Set(w.flatMap(d=>d.v.words))].map(byId).filter(Boolean);
  const miss=Object.entries(P.miss).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([id])=>byId(id)).filter(Boolean);
  copyText(`Boya Duy Söyle · ${p.name||'Çocuğum'} · son 7 gün\nToplam süre: ${Math.round(w.reduce((s,d)=>s+d.v.sec,0)/60)} dk\nKazanılan oyun: ${w.reduce((s,d)=>s+d.v.wins,0)}\nBoyanan resim: ${w.reduce((s,d)=>s+d.v.col,0)}\nÇizim: ${w.reduce((s,d)=>s+d.v.drw,0)} · Şarkı/hikâye: ${w.reduce((s,d)=>s+d.v.lis,0)}\nYeni kelimeler: ${words.map(x=>`${x.en} (${x.tr})`).join(', ')||'-'}\nTekrar edilecekler: ${miss.map(x=>`${x.en} (${x.tr})`).join(', ')||'-'}`)};
const printNow=html=>{$('printArea').innerHTML=html;try{window.print()}catch(e){}};
$('tPrint').onclick=()=>{const t=THEMES.find(x=>x.id===$('tTheme').value),items=PICS.filter(x=>x.th===t.id);SFX.tap();
  outOpen({title:'Çalışma kağıdı',name:`calisma-${t.id}.png`,text:`${t.en} / ${t.tr}\n`+items.map(x=>`${x.en} - ${x.tr}`).join('\n'),svg:outSheet(t),html:`<h1 style="margin:4mm 0">${t.en} · ${t.tr}</h1><p>Adı: ______________________</p><div class="ws">${items.map(x=>`<div>${svgOf(x)}<div class="trc">${x.en}</div><div>${x.tr}</div></div>`).join('')}</div>`})};
$('prBtn').onclick=()=>{const x=byId($('prSel').value);if(!x)return;SFX.tap();outOpen({title:'Tek sayfa',name:`boyama-${x.id}.png`,text:`${x.en} · ${x.tr}`,...outOne(x,false)})};
$('prPh').onclick=()=>DB.get('phl|'+pid).then(u=>{if(!u){toast('Henüz fotoğraftan boyama yapılmadı');return}SFX.tap();outOpen({title:'Fotoğrafın boyama sayfası',name:'foto-boyama.png',text:'Fotoğrafımı boyuyorum',...outPhoto(u)})}).catch(()=>toast('Boyama sayfası bulunamadı'));
$('prBtn2').onclick=()=>{const x=byId($('prSel').value);if(!x)return;SFX.tap();outOpen({title:'Boyanmış hali',name:`boyanmis-${x.id}.png`,text:`${x.en} · ${x.tr}`,...outOne(x,true)})};
// ---- Öğretmen çıktıları: her çıktı için Yazdır / Resim olarak indir / Paylaş (A4 oranlı görsel) ----
const A4W=1240,A4H=1754;
function a4Svg(title,body){const T=(x,y,t,fs,o='')=>`<text x="${x}" y="${y}" font-family="Fredoka,sans-serif" font-weight="700" font-size="${fs}" ${/fill=/.test(o)?'':'fill="#1d2a6b" '}text-anchor="middle" ${o}>${esc(t)}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${A4W}" height="${A4H}" viewBox="0 0 ${A4W} ${A4H}"><rect width="${A4W}" height="${A4H}" fill="#fff"/>${T(A4W/2,120,title,64)}${body(T)}${T(A4W/2,A4H-40,'Boya · Duy · Söyle',26,'opacity=".45"')}</svg>`}
const picAt=(html,x,y,s)=>html.replace(/^<svg/,`<svg x="${x}" y="${y}" width="${s}" height="${s}"`).replace(/ role="img" aria-label="[^"]*"/,'');
function outSheet(t){const items=PICS.filter(x=>x.th===t.id),n=items.length,cols=n<=6?2:3,rows=Math.ceil(n/cols),top=260,cw=(A4W-120)/cols,ch=(A4H-top-90)/rows,fm=cols===2?84:62,s=Math.min(cw-60,ch-90-fm*.75);
  return a4Svg(`${t.en} · ${t.tr}`,T=>`<text x="80" y="200" font-family="Fredoka,sans-serif" font-size="38" fill="#1d2a6b">Adı: ______________________</text>`+items.map((x,i)=>{const cx=60+(i%cols)*cw,cy=top+Math.floor(i/cols)*ch;
    return `<rect x="${cx+8}" y="${cy+8}" width="${cw-16}" height="${ch-16}" rx="28" fill="none" stroke="#ccd" stroke-width="3"/>`+picAt(svgOf(x),cx+(cw-s)/2,cy+18,s)+T(cx+cw/2,cy+ch-66,x.en,Math.round(Math.min(fm,(cw-56)/(x.en.length*.66))),'fill="none" stroke="#6f7bc4" stroke-width="2.2" stroke-dasharray="5 4" letter-spacing="2"')+T(cx+cw/2,cy+ch-22,x.tr,28,'opacity=".75"')}).join(''))}
function outOne(x,painted){let h=svgOf(x);if(painted){const d=document.createElement('div');d.innerHTML=h;paint(d,x);const sv=d.querySelector('svg');if(sv&&picStamps(x.id).length)sv.insertAdjacentHTML('beforeend',Damga.layer(picStamps(x.id)));h=d.innerHTML}
  return {svg:a4Svg(`${x.en} · ${x.tr}`,()=>picAt(h,70,220,1100)),html:`<div class="one"><h1 style="font-size:48px;margin:20px 0">${x.en} · ${x.tr}</h1>${h}</div>`}}
function outPhoto(u){return {svg:a4Svg('Fotoğrafımı boyuyorum',()=>`<image x="70" y="200" width="1100" height="1460" preserveAspectRatio="xMidYMid meet" href="${u}" xlink:href="${u}"/>`),html:`<div class="one"><h1 style="font-size:40px;margin:20px 0">Fotoğrafımı boyuyorum</h1><img src="${u}" style="max-width:100%;max-height:85vh"></div>`}}
let outCur=null;
function outOpen(o){outCur=o;const box=$('jrBox');box.innerHTML=`<h2>${esc(o.title)}</h2><div class="out-pv">${o.svg.replace(/^<svg xmlns="[^"]+" xmlns:xlink="[^"]+" width="\d+" height="\d+"/,'<svg role="img" aria-label="Önizleme"')}</div><div class="tools"><button class="btn" id="outPr">Yazdır</button><button class="btn" id="outDl">Resim olarak indir</button><button class="btn" id="outSh">Paylaş</button><button class="btn sm" id="outX">Kapat</button></div>`;
  box.dataset.k='out';$('jrDlg').classList.add('on')}
$('jrBox').addEventListener('click',async e=>{const box=$('jrBox');if(box.dataset.k!=='out')return;const b=e.target.closest('#outPr,#outDl,#outSh,#outX');if(!b||!outCur)return;SFX.tap();const o=outCur,close=()=>{$('jrDlg').classList.remove('on');box.dataset.k=''};
  if(b.id==='outX'){close();return}
  if(b.id==='outPr'&&!noFiles){close();printNow(o.html);return}
  try{const blob=await svgPng(o.svg,A4W,A4H);
    if(b.id==='outSh'){const r=await shareOrSave(blob,o.name,o.text);if(r!=='cancel'){toast(r==='shared'?'Paylaşıldı ✓':'Resim indirildi ✓');close()}return}
    const url=URL.createObjectURL(blob);dlUrl(url,o.name);setTimeout(()=>URL.revokeObjectURL(url),4000);toast(b.id==='outPr'?'Yazdırma burada açılmıyor; resmi indirdik, oradan yazdırabilirsiniz ✓':'Resim indirildi ✓');close()}catch(x){toast('Resim oluşturulamadı')}});
// en son boyanan resim: P.done'un sonu ya da dolgusu olan son resim
const lastPainted=()=>{if(!P)return null;const d=(P.done||[]).slice(-1)[0];if(d&&byId(d))return d;const f=Object.keys(P.fills||{}).filter(k=>Object.keys(P.fills[k]||{}).length&&byId(k));return f.slice(-1)[0]||null};
$('tCopy').onclick=()=>{const t=THEMES.find(x=>x.id===$('tTheme').value);copyText(`${t.en} / ${t.tr}\n`+PICS.filter(x=>x.th===t.id).map(x=>`${x.en} - ${x.tr}`).join('\n'))};
let arm=false;
$('reset').onclick=()=>{if(!arm){arm=true;$('reset').textContent='Emin misiniz? Silmek için tekrar dokunun';setTimeout(()=>{arm=false;$('reset').textContent='Bu profilin tüm ilerlemesini sil'},4000);return}
  const lim=P.limit;P=blankP();P.limit=lim;save();gnPurge(pid);try{localStorage.removeItem(ML_KEY());localStorage.removeItem('bds_g_'+pid)}catch(e){}arm=false;$('reset').textContent='Silindi';renderParent()};

// =============== süre takibi ===============
const overLimit=()=>P&&day().sec>=P.limit*60;
const HUBS=['hub','journey','home','path','games','tales','atelier','listen','album','values','gallery','unit'];
function lastCall(){toast('Süre doldu: bu son etkinlik. Bitirince vedalaşacağız.');guide('This is the last one. Finish it!','Bu son etkinliğimiz. Bitirince '+budName()+' ile vedalaşacağız.')}
setInterval(()=>{
  if(!P||document.visibilityState!=='visible'||!KIDS.includes(scr))return;
  day().sec+=5;restTick();
  const left=P.limit*60-day().sec;
  if(left<=120&&left>0&&!day().warn){day().warn=true;warnNow()}
  save();
  if(scr==='home'||scr==='journey')updTimer();
  applyCalm();
  if(isNight()){show('night');return}
  if(overLimit()){const d=day();
    // yumuşak bitiş: etkinliğin ortasında kesme; en fazla 3 dakika bitirme payı, sonra vedalaşma
    if(HUBS.includes(scr)||(d.grace&&d.sec>=d.grace)){stopSpeech();show('stop')}
    else if(!d.grace){d.grace=d.sec+180;save();lastCall()}}
},5000);

// =============== otomatik güncelleme ===============
const BUILD=(document.querySelector('meta[name=bds-build]')||{}).content||'dev';
// ---- TEST AŞAMASI: telefona yükle + güncelleme düğmeleri (mağazaya çıkarken kaldırılacak) ----
let checkUpd=m=>{if(m)toast('Güncelleme kontrolü yalnızca yayın adresinde çalışır')},instEv=null;
const NATIVE=window.isNativeApp?isNativeApp():false;
const standalone=()=>NATIVE||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();if(NATIVE)return;instEv=e;if(!standalone()&&!S.get('instHide',false))$('inst').hidden=false});
window.addEventListener('appinstalled',()=>{$('inst').hidden=true;toast('Uygulama telefona yüklendi')});
const doInstall=async()=>{if(instEv){instEv.prompt();try{const r=await instEv.userChoice;if(r.outcome==='accepted')$('inst').hidden=true}catch(e){}instEv=null}else toast(standalone()?'Uygulama zaten yüklü':'Tarayıcı menüsünden "Ana ekrana ekle"yi seçin')};
$('instGo').onclick=doInstall;$('instX').onclick=()=>{$('inst').hidden=true;S.set('instHide',true)};
$('updGo').onclick=async()=>{$('updGo').textContent='Yükleniyor…';try{const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.update()))}catch(e){}location.reload()};
$('appInst').onclick=doInstall;$('appChk').onclick=()=>checkUpd(true);$('appReload').onclick=()=>location.reload();
// =============== hata kaydı: telefonda tutulur, ebeveyn isterse kopyalayıp paylaşır ===============
const ERRK='errlog';const errL=()=>S.get(ERRK)||[];
function logErr(m,src){try{const l=errL();const t=String(m||'').slice(0,220);if(l.length&&l[l.length-1].m===t){l[l.length-1].n=(l[l.length-1].n||1)+1}else l.push({t:Date.now(),m:t,s:scr||'',v:BUILD,src:String(src||'').split('/').pop().slice(0,60)});while(l.length>30)l.shift();S.set(ERRK,l)}catch(e){}}
window.addEventListener('error',e=>logErr(e.message,(e.filename||'')+':'+(e.lineno||'')));
window.addEventListener('unhandledrejection',e=>logErr('Promise: '+(e.reason&&e.reason.message||e.reason)));
function renderErrLog(){const el=$('errInfo');if(!el)return;const l=errL();
  el.innerHTML=l.length?`Kayıtlı <b>${l.length}</b> teknik hata var (son: ${new Date(l[l.length-1].t).toLocaleDateString('tr-TR')}). <button class="btn sm" id="errCopy">Kopyala / paylaş</button> <button class="btn sm" id="errClr">Temizle</button>`:'Kayıtlı teknik hata yok. Bir sorun olursa burada görünür; hiçbir şey sizin onayınız olmadan gönderilmez.';
  if(!l.length)return;
  $('errCopy').onclick=async()=>{const t='Boya Duy Söyle hata kaydı\n'+l.map(x=>`${new Date(x.t).toISOString()} [${x.v}] ${x.s} ${x.src||''} ${x.m}${x.n>1?' ×'+x.n:''}`).join('\n');
    try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(t);toast('Kopyalandı')}catch(e){toast('Kopyalanamadı')}};
  $('errClr').onclick=()=>{S.set(ERRK,[]);renderErrLog()}}
const renderAppInfo=()=>{$('appInfo').textContent=`Sürüm ${BUILD} · ${standalone()?'Telefona yüklü olarak çalışıyor':'Tarayıcıda çalışıyor'} · Yeni sürüm olunca ekranın altında "Güncelle" çıkar.`};
$('ver').textContent='Sürüm '+BUILD;
// ebeveyn paneli sekmeleri: Özet · Gelişim · Plan · Okul
function pTab(t){$('parent').dataset.pt=t;$('pTabs').querySelectorAll('[data-pt]').forEach(b=>{const on=b.dataset.pt===t;b.classList.toggle('sel',on);b.setAttribute('aria-selected',on)});window.scrollTo(0,0)}
$('pTabs').addEventListener('click',e=>{const b=e.target.closest('[data-pt]');if(!b)return;SFX.tap();pTab(b.dataset.pt)});pTab('ozet');
// çevrimdışı hazır göstergesi: uygulama dosyaları önbellekteyse internetsiz de açılır
setTimeout(async()=>{try{if(!window.caches||!(await caches.has('bds')))return;const c=await caches.open('bds'),need=['index.html','app.js','data.js','styles.css','fonts/fredoka-latin.woff2'];const ok=(await Promise.all(need.map(u=>c.match(u,{ignoreSearch:true})))).every(Boolean);if(ok)$('ver').textContent='Sürüm '+BUILD+' · İnternetsiz kullanıma hazır ✓'}catch(e){}},4000);if(noFiles)$('prNote').hidden=false;
// native pakette service worker yok: dosyalar uygulamanın içinde, güncellemeyi mağaza yapar
try{if(!NATIVE&&'serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')&&!/claude/.test(location.hostname)){
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')r.update().catch(()=>{})});
  }).catch(()=>{});
  checkUpd=(manual)=>fetch('index.html',{cache:'no-store'}).then(r=>r.text()).then(t=>{const m=t.match(/name="bds-build" content="([^"]+)"/);if(m&&m[1]!==BUILD){pending=m[1];$('updV').textContent=`${BUILD} → ${m[1]}`;$('upd').classList.add('on')}else if(manual)toast('Uygulama güncel · '+BUILD)}).catch(()=>{if(manual)toast('Kontrol edilemedi, internet bağlantısına bakın')});const check=()=>checkUpd(false);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});
  setInterval(check,60000);
}}catch(e){}


// =============== yaş çubuğu ve süre ayarı ===============
function applyAgeLimit(){if(P&&!P.limitCustom){P.limit=AGE_LIMIT[age()]||50;save()}}
function renderAgeBar(){
  $('ageBar').innerHTML=`<span>Yaş</span><div>${Object.keys(AGE).map(k=>`<button data-age="${k}"${+k===age()?' class="sel"':''}>${k}${+k===7?'<small>1. sınıf</small>':'<small>yaş</small>'}</button>`).join('')}</div>`;
}
$('ageBar').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=+b.dataset.age;if(a===age())return;
  // yaş değişince süre sınırı da değişir: ebeveyn onayı gerekir
  openGate(()=>{prof().age=a;fitMascot(prof());S.set('profiles',profiles);applyAgeLimit();SFX.ok();show('home');renderHome();showAgeWelcome()})});

// =============== kavgasız kapanış ===============
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
function isNight(){if(!P||!P.bed)return false;if(P.bedSkip&&Date.now()<P.bedSkip)return false;const [h,m]=P.bed.split(':').map(Number),b=h*60+m,n=nowMin();return n>=b||n<7*60}
let warnT=0;
function warnNow(){setAv($('warnAv'),prof().av);$('warn').classList.add('on');[784,659].forEach((f,i)=>tone(f,i*.2,.3,'sine',.12));setTimeout(()=>guide('The sun is setting. Finish your picture.','Güneş batıyor! Son resmini bitirelim.'),500);clearTimeout(warnT);warnT=setTimeout(()=>$('warn').classList.remove('on'),6000)}
$('warn').onclick=()=>$('warn').classList.remove('on');
// bugünün kelimeleri (boyanan + oyunda görülen) ve renkleri (boyamalar + çizimlerin baskın renkleri)
function todayWords(){if(!P)return [];const d=P.days[dk()]||{};return [...new Set([...(d.pics||[]),...(d.words||[])])].map(byId).filter(Boolean)}
function todayColors(){if(!P)return [];const d=P.days[dk()]||{},n={};
  (d.pics||[]).forEach(id=>Object.values(P.fills[id]||{}).forEach(h=>{const c=PAL.find(x=>x.c.toLowerCase()===String(h).toLowerCase());if(c&&c.en!=='white')n[c.en]=(n[c.en]||0)+1}));
  gnL().filter(e=>e.d===dk()&&e.col).forEach(e=>e.col.forEach(en=>{if(PAL.some(x=>x.en===en))n[en]=(n[en]||0)+2}));
  return Object.entries(n).sort((a,b)=>b[1]-a[1]).map(([en])=>PAL.find(x=>x.en===en)).slice(0,4)}
// kapanış görevi: bugünün kelime/renklerinden (gorev.js); hiç yoksa sabit listeden
function missionToday(){const L=Gorev.pool({words:todayWords(),colors:todayColors(),age:age()}),m=Gorev.pick(L,dk()+'|'+pid);if(m)return m;
  let h=0;for(const ch of dk()+pid)h=(h*31+ch.charCodeAt(0))%9973;return MISSIONS[h%MISSIONS.length]}
function msIcon(m){const el=$('msIc');if(!el)return;const ic=m&&m.ic;el.hidden=!ic;if(!ic){el.innerHTML='';return}
  if(ic.c){el.innerHTML=`<i class="ms-dot" style="background:${ic.c}"></i>`;return}const p=byId(ic.p);if(!p){el.hidden=true;return}el.innerHTML=svgOf(p);paintWith(el,defaultFill(p))}
function renderStop(){
  if(!P)return;const st=$('stopAv');st.innerHTML='';budAv(st);st.className='wave sleepy';const rit=ritStart();if(!rit)breathe();const m=missionToday();$('msT').textContent=m.t;$('msEn').textContent=m.en;msIcon(m);msFriend(m);
  const d=P.days[dk()]||{},ids=[...new Set([...(d.pics||[]),...(d.words||[])])].map(byId).filter(Boolean);
  $('stopSum').innerHTML=ids.length?`Harika çalıştın! Bugün <b>${ids.length}</b> kelimeyle oynadın:`:'Harika çalıştın. <b lang="en">Bye bye! See you tomorrow!</b>';
  $('stopWords').innerHTML=ids.slice(0,8).map(x=>`<button data-sw="${x.id}">${esc(x.en)}</button>`).join('');
  stopNext();stopMs();if(rit)return;stopBye()}
// süre bitişinin eski vedası: ritüel bitince (ya da ritüel yoksa) çalar
function stopBye(){const m=missionToday();
  [523,659,784,659,523].forEach((f,i)=>tone(f,i*.18,.3,'triangle',.12,0,true));
  setTimeout(()=>guide(`Bye bye${prof().name?', '+prof().name:''}! See you tomorrow!`,`Bugünlük bu kadar! ${budName()} uyumaya gidiyor. Yarın görüşürüz.${nextFor()?'':' Uyumadan önce yarın ne boyayacağımızı seç!'} Görevin: ${m.t}`,m.en),1000);
}
// kapanış ritüeli: üç derin nefes (yavaşlama), sonra yarının planı
function breathe(){const b=$('stopBr');if(!b)return;clearInterval(breathe.t);let n=0;b.hidden=false;b.classList.add('in');$('stopBrT').textContent='Nefes al…';
  breathe.t=setInterval(()=>{n++;if(n>=6){clearInterval(breathe.t);b.classList.remove('in');$('stopBrT').textContent='Aferin, şimdi sakinsin.';return}const inh=n%2===0;b.classList.toggle('in',inh);$('stopBrT').textContent=inh?'Nefes al…':'Nefes ver…'},3500)}
function stopMs(){const done=P.missions&&P.missions[dk()];$('msDone').textContent=done?'Görev tamam ✓':'Görevi yaptık ✓';$('msDone').disabled=!!done}
$('msDone').onclick=()=>{P.missions=P.missions||{};if(P.missions[dk()])return;P.missions[dk()]=true;vtAdd('bird','','mission',missionToday().t);{const f=missionFriend(missionToday());if(f){P.frDone={id:f,d:dk()};const b=$('msFr');if(b&&window.BDS_FRIENDS_PACK08){b.innerHTML=friendSvg(f,'happy',{uid:'ms'});b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop')}}}giveStar();SFX.win();toast('Süper! İyilik ağacına bir kuş kondu 🐦 +1 yıldız');say('Great job! You are a star!');stopMs()};
function renderBed(){
  $('pBed').innerHTML=['','19:30','20:00','20:30','21:00'].map(t=>`<button data-bed="${t}"${(P.bed||'')===t?' class="sel"':''}>${t||'Kapalı'}</button>`).join('');
  $('pBedT').hidden=!P.bed;const on=bedFree();$('pBedOn').hidden=!on;$('pBedSt').hidden=!on;
  if(on)$('pBedSt').textContent=`Uyku ekranı ${new Date(P.bedSkip).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})} saatine kadar kapalı.`;
}
// ebeveyn kararı: uyku ekranı belirli süre ya da sabaha kadar açılmaz
const bedFree=()=>!!(P&&P.bedSkip&&Date.now()<P.bedSkip);
function nextMorning(){const d=new Date();if(d.getHours()>=7)d.setDate(d.getDate()+1);d.setHours(7,0,0,0);return d.getTime()}
function bedAllow(k){if(!P)return;P.bedSkip=k==='night'?nextMorning():Date.now()+(+k)*60e3;save();try{renderBed()}catch(e){}
  toast(k==='night'?'Bu gece uyku ekranı çıkmayacak 🌙':k==='60'?'Bir saat daha açık':'30 dakika daha açık')}
$('pBed').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;P.bed=b.dataset.bed;P.bedSkip=0;save();renderBed()});
$('pBedSkip').onclick=()=>bedAllow('30');$('pBedNight').onclick=()=>bedAllow('night');$('pBedOn').onclick=()=>{P.bedSkip=0;save();renderBed();toast('Uyku saati yeniden açık')};
$('nightOpts').addEventListener('click',e=>{const b=e.target.closest('[data-ngt]');if(!b)return;SFX.tap();const k=b.dataset.ngt;$('nightOpts').hidden=true;$('nightParent').hidden=false;
  if(k==='no')return;if(k==='set'){show('settings');return}bedAllow(k);show('journey')});

// =============== karşılama, kayıt, giriş ===============
function renderWelcome(){
  const pos=[[6,40,'lion',0],[150,10,'bunny',.4],[286,52,'panda',.8],[60,140,'dino',1.2],[210,150,'unicorn',1.6],[130,120,'robot',.2]];
  $('wSky').innerHTML=`<svg class="sun" viewBox="0 0 100 100"><circle cx="50" cy="50" r="36" fill="#fdd835"/></svg><i class="cl" style="left:8%;top:30%;width:90px"></i><i class="cl" style="right:6%;top:62%;width:70px"></i>`+pos.map(([x,y,id,d])=>`<div class="fl" style="left:calc(${x}/380*100%);top:${y}px;animation-delay:-${d}s">${avHtml(id)}</div>`).join('');
}
const normTel=t=>{let d=String(t).replace(/\D/g,'');if(d.startsWith('90')&&d.length===12)d='0'+d.slice(2);if(d.length===10&&d[0]==='5')d='0'+d;return /^05\d{9}$/.test(d)?d:''};
const fmtTel=d=>d?`${d.slice(0,4)} ${d.slice(4,7)} ${d.slice(7,9)} ${d.slice(9)}`:'';
const okMail=m=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m);
async function hashPw(pw,salt){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+'|'+pw));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const ch of salt+'|'+pw)h=((h<<5)+h+ch.charCodeAt(0))|0;return 'f'+(h>>>0).toString(16)}}
// Hesaplar yalnızca sunucu adresi (config.js → BDS_API) girildiğinde açılır. Sunucu yoksa uygulama doğrudan
// çocuk profiliyle başlar, kayıt/giriş ekranları gösterilmez; eski yerel hesap kaydı panelden silinebilir.
const ACCOUNTS=!!String(window.BDS_API||'').trim();
if(!ACCOUNTS){$('wReg').hidden=true;$('wLogin').hidden=true;const a=document.querySelector('.w-acc');if(a)a.hidden=true}
{const w=$('wBobo');if(w){w.innerHTML=svgOf(byId('bear')||PICS[0]);paintWith(w,defaultFill(byId('bear')||PICS[0]))}}
$('wReg').onclick=()=>{SFX.tap();show('register')};$('wLogin').onclick=()=>{SFX.tap();show('login')};
$('wGuest').onclick=()=>{SFX.tap();S.set('session',false);if(profiles&&profiles.length){profiles.length>1?show('who'):(load(profiles[0].id),show(homeScr()))}else openSetup('new')};
$('rLegal').onclick=()=>$('legal').classList.add('on');document.querySelectorAll('[data-legal]').forEach(b=>b.onclick=()=>$('legal').classList.add('on'));$('legalOk').onclick=()=>$('legal').classList.remove('on');
$('regForm').addEventListener('submit',async e=>{e.preventDefault();const err=$('rErr');
  const name=$('rName').value.trim(),mail=$('rMail').value.trim().toLowerCase(),tel=normTel($('rTel').value),pw=$('rPw').value;
  if(name.length<2)return err.textContent='Lütfen adınızı yazın.';
  if(!okMail(mail))return err.textContent='E-posta adresi geçerli görünmüyor.';
  if(!tel)return err.textContent='Telefonu 05XX XXX XX XX biçiminde yazın.';
  if(pw.length<8)return err.textContent='Şifre en az 8 karakter olmalı.';
  if(!$('rKvkk').checked)return err.textContent='Devam etmek için aydınlatma metnini onaylayın.';
  err.textContent='';
  if(API){const btn=$('regForm').querySelector('[type=submit]');btn.disabled=true;err.textContent='Hesap oluşturuluyor…';
    const r=await api('POST','/api/register',{name,email:mail,phone:tel,password:pw,kvkk:true,mkt:$('rMkt').checked});btn.disabled=false;
    if(!r.ok)return err.textContent=r.msg;err.textContent='';
    S.set('token',r.data.token);S.set('account',{name,mail,tel,cloud:true,mkt:$('rMkt').checked,created:new Date().toISOString()});S.set('session',true);
    await syncNow(true)}
  else{const salt=Math.random().toString(36).slice(2,10);S.set('account',{name,mail,tel,salt,hash:await hashPw(pw,salt),mkt:$('rMkt').checked,created:new Date().toISOString()});S.set('session',true)}
  $('regForm').reset();SFX.ok();toast(`Hoş geldiniz ${name.split(' ')[0]}!`);afterAuth();
});
function afterAuth(){profiles=S.get('profiles',null);if(!profiles||!profiles.length)openSetup('new');else if(profiles.length>1)show('who');else{load(pid&&profiles.some(x=>x.id===pid)?pid:profiles[0].id);show(homeScr())}}
$('logForm').addEventListener('submit',async e=>{e.preventDefault();const id=$('lId').value.trim().toLowerCase(),err=$('lErr'),pw=$('lPw').value;
  if(API){if(!id||!pw)return err.textContent='E-posta/telefon ve şifreyi yazın.';const btn=$('logForm').querySelector('[type=submit]');btn.disabled=true;err.textContent='Giriş yapılıyor…';
    const r=await api('POST','/api/login',{id,password:pw});btn.disabled=false;if(!r.ok)return err.textContent=r.msg;
    const u=r.data.user;S.set('token',r.data.token);S.set('account',{name:u.name,mail:u.email,tel:u.phone,cloud:true,mkt:u.mkt,created:new Date(u.created).toISOString()});S.set('session',true);
    err.textContent='Verileriniz getiriliyor…';await syncNow(true);err.textContent='';$('logForm').reset();SFX.ok();toast(`Tekrar hoş geldiniz ${u.name.split(' ')[0]}!`);afterAuth();return}
  const a=S.get('account',null);
  if(!a)return err.textContent='Bu telefonda kayıtlı hesap yok. Önce kayıt olun.';
  const match=id===a.mail||(normTel(id)&&normTel(id)===a.tel);
  if(!match||await hashPw(pw,a.salt)!==a.hash)return err.textContent='E-posta/telefon ya da şifre hatalı.';
  err.textContent='';S.set('session',true);$('logForm').reset();SFX.ok();toast(`Tekrar hoş geldiniz ${a.name.split(' ')[0]}!`);afterAuth();
});
// ---- şifre sıfırlama ----
let rsStep=1;
$('lForgot').onclick=()=>{SFX.tap();rsStep=1;$('rsStep2').hidden=true;$('rsBtn').textContent='Kod gönder';$('rsErr').textContent='';
  $('rsInfo').textContent=API?'Hesabınızın e-posta adresini yazın; size 6 haneli bir kod gönderelim.':'Bu sürümde hesap yalnızca bu telefonda saklanıyor; şifre sıfırlama için bulut hesabı gerekir. Şifrenizi hatırlamıyorsanız uygulamayı misafir olarak kullanmaya devam edebilirsiniz; çocuk profilleri silinmez.';
  $('rsMail').value=$('lId').value.includes('@')?$('lId').value:'';$('rsBtn').hidden=!API;show('pwreset')};
$('rsForm').addEventListener('submit',async e=>{e.preventDefault();const err=$('rsErr'),mail=$('rsMail').value.trim().toLowerCase();if(!API)return;
  if(!okMail(mail))return err.textContent='E-posta adresi geçerli görünmüyor.';
  if(rsStep===1){err.textContent='Gönderiliyor…';const r=await api('POST','/api/reset/request',{email:mail});if(!r.ok)return err.textContent=r.msg;
    rsStep=2;$('rsStep2').hidden=false;$('rsBtn').textContent='Şifreyi değiştir';err.textContent='';$('rsInfo').textContent='Bu adrese kayıtlı bir hesap varsa kod gönderildi. Gelen kutunuzu ve gereksiz klasörünü kontrol edin.';return}
  const code=$('rsCode').value.trim(),pw=$('rsPw').value;if(!/^\d{6}$/.test(code))return err.textContent='6 haneli kodu yazın.';if(pw.length<8)return err.textContent='Şifre en az 8 karakter olmalı.';
  err.textContent='Kontrol ediliyor…';const r=await api('POST','/api/reset/confirm',{email:mail,code,password:pw});if(!r.ok)return err.textContent=r.msg;
  S.set('token',r.data.token);const me=await api('GET','/api/me');if(me.ok){const u=me.data.user;S.set('account',{name:u.name,mail:u.email,tel:u.phone,cloud:true,mkt:u.mkt,created:new Date(u.created).toISOString()})}
  S.set('session',true);await syncNow(true);$('rsForm').reset();SFX.ok();toast('Şifreniz değiştirildi');afterAuth()});
// ---- bulut eşitleme ----
const API=String(window.BDS_API||'').replace(/\/+$/,'');
async function api(m,p,b){const tok=S.get('token',null);const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),12000);
  try{const r=await fetch(API+p,{method:m,headers:Object.assign({'Content-Type':'application/json'},tok?{Authorization:'Bearer '+tok}:{}),body:b?JSON.stringify(b):undefined,signal:ctl.signal});clearTimeout(to);
    let d={};try{d=await r.json()}catch(e){}
    if(r.status===401&&tok&&!/\/api\/(login|register|reset)/.test(p)){S.set('token',null);toast('Oturumun süresi doldu; tekrar giriş yapın. Veriler bu telefonda duruyor.')}
    return {ok:r.ok,status:r.status,data:d,msg:d.message||('Sunucu hatası ('+r.status+')')}}
  catch(e){clearTimeout(to);return {ok:false,status:0,data:{},msg:'Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edin.'}}}
const cloudOn=()=>!!(API&&S.get('token',null));
let syncTmr=null,syncing=false;
function syncSoon(){if(!cloudOn())return;clearTimeout(syncTmr);syncTmr=setTimeout(()=>syncNow(false),15000)}
async function syncNow(force){if(!cloudOn()||syncing)return false;syncing=true;
  try{const T=JSON.parse(localStorage.getItem('bds_syncT')||'{}'),sent=S.get('syncSent',{}),items=[];
    const keys=['profiles',...((S.get('profiles',[])||[]).map(x=>'p_'+x.id))];
    for(const k of keys){const raw=localStorage.getItem('bds_'+k);if(raw==null)continue;const t=T[k]||1;if(force||t>(sent[k]||0))items.push({k,v:raw,t})}
    const r=await api('PUT','/api/sync',{items});if(!r.ok){syncing=false;return false}
    let changed=false;
    let needPush=false;
    for(const it of r.data.items||[]){const lt=T[it.k]||0;
      if(it.k==='profiles'){let sv=[],lv=[];try{sv=JSON.parse(it.v)||[]}catch(e){}try{lv=JSON.parse(localStorage.getItem('bds_profiles')||'[]')||[]}catch(e){}
        const ids=new Set(sv.map(x=>x.id)),extra=lv.filter(x=>!ids.has(x.id));
        if(it.t>lt){const merged=sv.map(x=>x);extra.forEach(x=>merged.push(x));localStorage.setItem('bds_profiles',JSON.stringify(merged));T.profiles=extra.length?Date.now():it.t;changed=true;if(extra.length)needPush=true}
        else if(sv.some(x=>!lv.some(y=>y.id===x.id))){const merged=lv.concat(sv.filter(x=>!lv.some(y=>y.id===x.id)));localStorage.setItem('bds_profiles',JSON.stringify(merged));T.profiles=Date.now();changed=true;needPush=true}
        sent[it.k]=Math.max(sent[it.k]||0,it.t);continue}
      if(it.t>lt){localStorage.setItem('bds_'+it.k,it.v);T[it.k]=it.t;changed=true}sent[it.k]=Math.max(sent[it.k]||0,it.t)}
    for(const it of items)sent[it.k]=Math.max(sent[it.k]||0,it.t);
    localStorage.setItem('bds_syncT',JSON.stringify(T));localStorage.setItem('bds_syncSent',JSON.stringify(sent));localStorage.setItem('bds_syncAt',JSON.stringify(Date.now()));
    if(changed){profiles=S.get('profiles',profiles)||profiles;if(pid&&profiles&&profiles.some(x=>x.id===pid)){P=Object.assign(blankP(),S.get('p_'+pid,{}))}if(scr==='home')renderHome();if(scr==='parent')renderParent()}
    syncing=false;if(needPush)setTimeout(()=>syncNow(false),300);return true}catch(e){syncing=false;return false}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&cloudOn()){clearTimeout(syncTmr);syncNow(false)}});
const ago=t=>{if(!t)return 'henüz yok';const m=Math.round((Date.now()-t)/60000);return m<1?'az önce':m<60?m+' dk önce':Math.round(m/60)+' saat önce'};
let accArm=false;
function renderAccount(){
  const a=S.get('account',null);$('accCard').hidden=!ACCOUNTS&&!a;
  if(!ACCOUNTS){if(a){$('accCard').innerHTML=`<h3>Ebeveyn hesabı</h3><p style="margin:0;font-size:15px">Bu telefonda daha önce oluşturulmuş bir hesap kaydı var (${esc(a.mail)}). Hesaplar, çoklu cihaz desteğiyle birlikte yenilenecek; çocuk profilleri bundan etkilenmez.</p><div class="tools" style="justify-content:flex-start"><button class="btn sm" id="accDel">Hesap kaydını sil</button></div>`;
    $('accDel').onclick=()=>{if(!accArm){accArm=true;$('accDel').textContent='Emin misiniz? Tekrar dokunun';setTimeout(()=>{accArm=false;const b=$('accDel');if(b)b.textContent='Hesap kaydını sil'},4000);return}
      try{localStorage.removeItem('bds_account');localStorage.removeItem('bds_session')}catch(e){}accArm=false;toast('Hesap kaydı silindi; çocuk profilleri duruyor');renderAccount()}}return}
  if(!a){$('accCard').innerHTML=`<h3>Ebeveyn hesabı</h3><p style="margin:0;font-size:15px">Şu an misafir olarak kullanıyorsunuz. ${API?'Hesap oluşturursanız ilerleme buluta yedeklenir; başka telefondan da giriş yapabilirsiniz.':'Hesap oluşturursanız ilerleme bu telefonda korunur.'}</p><div class="tools" style="justify-content:flex-start"><button class="btn sm" data-go="register">Hesap oluştur</button>${API?'<button class="btn sm" data-go="login">Giriş yap</button>':''}</div>`;return}
  const cloud=a.cloud&&API,on=cloudOn();
  $('accCard').innerHTML=`<h3>Ebeveyn hesabı</h3><div class="acc"><span class="av">${esc(a.name[0]||'?').toUpperCase()}</span><div><b>${esc(a.name)}</b><br>${esc(a.mail)}<br>${esc(fmtTel(a.tel||''))}</div></div>
   <p class="small">${cloud?(on?`<svg class="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 2A3 3 0 0 0 7 18z"/></svg> Bulut yedekleme açık · son eşitleme: ${ago(S.get('syncAt',0))}. Çocuk ses kayıtları, çizimler ve fotoğraflar buluta gönderilmez.`:'<svg class="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 2A3 3 0 0 0 7 18z"/></svg> Bulut hesabı · oturum kapalı. Eşitlemek için tekrar giriş yapın.'):'Hesap bu telefonda saklanıyor.'} · Kampanya iletisi: ${a.mkt?'izin verildi':'izin yok'}</p>
   <div class="tools" style="justify-content:flex-start">${cloud&&on?'<button class="btn sm" id="accSync">Şimdi eşitle</button><button class="btn sm" id="accExp">Verilerimi indir</button>':''}${cloud&&!on?'<button class="btn sm" data-go="login">Giriş yap</button>':''}<button class="btn sm" id="accMkt">${a.mkt?'İleti iznini geri al':'İleti izni ver'}</button><button class="btn sm" id="accOut">Çıkış yap</button><button class="btn sm" id="accDel">Hesabı sil</button></div>
   <div id="accDelBox" hidden class="small"><p>${cloud?'Hesabınız ve buluttaki bütün verileriniz kalıcı olarak silinir. Onay için şifrenizi yazın.':'Hesap bilgileri bu telefondan silinir; çocuk profilleri durur.'}</p>${cloud?'<input class="inp" id="accDelPw" type="password" autocomplete="current-password" placeholder="Şifre">':''}<div class="tools" style="justify-content:flex-start"><button class="btn sm" id="accDelGo">Kalıcı olarak sil</button></div><div class="err" id="accErr"></div></div>`;
  if($('accSync'))$('accSync').onclick=async()=>{$('accSync').textContent='Eşitleniyor…';const ok=await syncNow(true);toast(ok?'Eşitlendi ✓':'Eşitlenemedi; bağlantıyı kontrol edin');renderAccount()};
  if($('accExp'))$('accExp').onclick=async()=>{const r=await api('GET','/api/export');if(!r.ok)return toast(r.msg);const u=URL.createObjectURL(new Blob([JSON.stringify(r.data,null,2)],{type:'application/json'})),x=document.createElement('a');x.href=u;x.download='boya-duy-soyle-verilerim.json';document.body.appendChild(x);x.click();x.remove();setTimeout(()=>URL.revokeObjectURL(u),3000)};
  $('accMkt').onclick=async()=>{a.mkt=!a.mkt;if(cloud&&on){const r=await api('PUT','/api/me',{mkt:a.mkt});if(!r.ok){a.mkt=!a.mkt;return toast(r.msg)}}S.set('account',a);renderAccount()};
  $('accOut').onclick=async()=>{if(cloud&&on){await syncNow(false);await api('POST','/api/logout')}S.set('token',null);S.set('session',false);toast('Çıkış yapıldı');show('welcome')};
  $('accDel').onclick=()=>{$('accDelBox').hidden=!$('accDelBox').hidden};
  $('accDelGo').onclick=async()=>{if(cloud){if(!on)return $('accErr').textContent='Silmek için önce giriş yapın.';const r=await api('DELETE','/api/account',{password:$('accDelPw').value});if(!r.ok)return $('accErr').textContent=r.msg}
    ['bds_account','bds_session','bds_token','bds_syncSent','bds_syncAt'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});toast(cloud?'Hesabınız ve buluttaki verileriniz silindi':'Hesap bilgileri silindi; çocuk profilleri bu telefonda duruyor');renderAccount()};
}

// =============== her alt ekranda ana sayfa düğmesi ===============
const MAPB='<button class="mapb" data-go="journey" aria-label="Haritaya dön"><span aria-hidden="true">🗺️</span><b>Harita</b></button>';
// bölge ekranlarında geri oku gereksiz: harita düğmesi zaten bir üst seviye
const REGION_SCR=['home','atelier','mtrace','tales','values','listen','album','games','path'];
const HOMEB='<button class="round homeb" data-go="journey" aria-label="Ana sayfa"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M6 9v11h12V9"/></svg></button>';
const BACKB=go=>`<button class="round bk" data-go="${go}" aria-label="Geri"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>`;
{const t=document.querySelector('#home .top');if(t)t.insertAdjacentHTML('afterbegin',MAPB)}
document.querySelectorAll('.scr').forEach(sec=>{if(['home','journey','hub','welcome','setup','wiz','who','gate','stop','night','duel'].includes(sec.id))return;
  let h=sec.querySelector('.hdr');if(!h){h=document.createElement('div');h.className='hdr';sec.prepend(h)}
  const f=h.firstElementChild;
  if(f&&f.matches('.round[data-go]'))f.classList.add('bk');else h.insertAdjacentHTML('afterbegin',BACKB(TABS.includes(sec.id)?'home':'home'));
  if(KIDS.includes(sec.id)){h.insertAdjacentHTML('afterbegin',MAPB);if(REGION_SCR.includes(sec.id))h.querySelectorAll('.bk').forEach(b=>b.hidden=true)}
  else if(!h.querySelector('.homeb'))h.insertAdjacentHTML('beforeend',HOMEB)});
document.addEventListener('click',e=>{if(e.target.closest('.mapb')&&P&&young())try{guide('Map!','Harita')}catch(x){}},true);

// =============== yardımcı: tohumlu rastgele ===============
const seeded=str=>{let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
const sshuf=(a,r)=>a.map(x=>[r(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
// '2026-H50' → '7–13 Aralık' (ebeveyn hafta numarası yerine tarihi görsün)
const AYLAR=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
function wkLabel(w){const m=/^(\d{4})-H(\d+)$/.exec(w||'');if(!m)return w||'';const y=+m[1],n=+m[2],j4=new Date(Date.UTC(y,0,4)),d=j4.getUTCDay()||7,mon=new Date(j4);mon.setUTCDate(j4.getUTCDate()-d+1+(n-1)*7);const sun=new Date(mon);sun.setUTCDate(mon.getUTCDate()+6);
  return mon.getUTCMonth()===sun.getUTCMonth()?`${mon.getUTCDate()}–${sun.getUTCDate()} ${AYLAR[sun.getUTCMonth()]}`:`${mon.getUTCDate()} ${AYLAR[mon.getUTCMonth()]} – ${sun.getUTCDate()} ${AYLAR[sun.getUTCMonth()]}`}
function wk(d=new Date()){const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const n=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-n);const y=new Date(Date.UTC(t.getUTCFullYear(),0,1));return t.getUTCFullYear()+'-H'+String(Math.ceil(((t-y)/864e5+1)/7)).padStart(2,'0')}

// =============== birlikte konuş ===============
function talkPlan(){
  const r=seeded(dk()+'|'+pid);
  const recent=[...new Set(Object.values(P.days).flatMap(d=>d.words||[]))].map(byId).filter(Boolean);
  const pool=[...recent,...PICS.filter(p=>p.th===P.theme)].filter((p,i,a)=>a.indexOf(p)===i&&PRON[p.en]);
  // önce zamanı gelen kelimeler; gün boyunca aynı kart kalır
  if(!P.tw||P.tw.d!==dk()){const due=loopDue().filter(id=>PRON[(byId(id)||{}).en]);{const wk=new Set(weekReport().words);P.tw={d:dk(),ids:WordLoop.talkWords(due,[...sshuf(pool.filter(p=>wk.has(p.id)),r),...sshuf(pool.filter(p=>!wk.has(p.id)),r)].map(p=>p.id),3)}};save()}
  let words=P.tw.ids.map(byId).filter(Boolean);if(words.length<3)words=words.concat(sshuf(pool,r).filter(p=>!words.includes(p))).slice(0,3);
  const animals=PICS.filter(p=>p.sound);const an=sshuf(words.filter(w=>w.sound).concat(animals),r)[0];
  const col=sshuf(PAL,r)[0];
  const qs=sshuf(TALK,r).slice(0,3).map(q=>{const w=q.animal?an:words[0];
    const f=t=>t.replace('{w}',w.en).replace('{p}',PRON[w.en]).replace('{T}',cap(w.tr)).replace('{t}',w.tr).replace('{c}',col.en).replace('{cp}',PRON[col.en]).replace('{Ct}',cap(col.tr));
    return{en:f(q.en),pr:f(q.pr),tr:f(q.tr),when:q.when}});
  return{words,qs};
}
function renderTalk(){
  if(!P)return;const {words,qs}=talkPlan();P.talk=P.talk||{};
  const stg=id=>WordLoop.STAGES[WordLoop.stage(srs()[id])]||null;
  $('tWords').innerHTML=words.map(w=>`<button data-tw="${w.id}">${(s=>s?`<em class="wst" title="${s.tr}" aria-label="${s.tr}">${s.ic}</em>`:'')(stg(w.id))}${svgOf(w)}<b>${w.en}</b><i>okunuşu: ${PRON[w.en]}</i><small>${w.tr}</small></button>`).join('');
  $('tWords').querySelectorAll('button').forEach(b=>paintC(b,byId(b.dataset.tw)));
  // "evde söyledi": çocuk kelimeyi gün içinde kendiliğinden söylediyse ebeveyn işaretler (günde bir kez)
  P.said=P.said||{};$('tSaid').innerHTML=words.map(w=>{const on=P.said[dk()+'|'+w.id];return `<button class="btn sm said${on?' on':''}" data-said="${w.id}"${on?' aria-pressed="true"':''}>${on?'✓ ':''}“${w.en}” dedi</button>`}).join('');
  $('tSaid').onclick=e=>{const b=e.target.closest('[data-said]');if(!b)return;const id=b.dataset.said,k=dk()+'|'+id;if(P.said[k])return;P.said[k]=1;wordHit(id,false);SFX.ok();toast(`Harika! “${byId(id).en}” kelime yolculuğunda bir adım ilerledi.`);renderTalk()};
  $('tQs').innerHTML=qs.map((q,i)=>`<div class="tq"><div><b>${esc(q.en)}</b><i>${esc(q.pr)}</i><span>${esc(q.tr)}</span><small>Ne zaman: ${esc(q.when)}</small></div><button class="round" data-tq="${i}" aria-label="Dinle"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M17 8a5 5 0 0 1 0 8"/></svg></button></div>`).join('');
  $('tQs').onclick=e=>{const b=e.target.closest('[data-tq]');if(b)say(qs[+b.dataset.tq].en,{rate:.75})};
  const n=[...Array(7)].filter((_,i)=>P.talk[dkOff(i)]).length;
  $('tStat').textContent=`Son 7 günde ${n} gün birlikte konuştunuz.`;
  $('tDone').textContent=P.talk[dk()]?'Bugün konuştunuz ✓':'Bugün konuştuk ✓';$('tDone').disabled=!!P.talk[dk()];
}
$('tWords').addEventListener('click',e=>{const b=e.target.closest('[data-tw]');if(b)sayWord(byId(b.dataset.tw))});
$('tDone').onclick=()=>{P.talk=P.talk||{};if(P.talk[dk()])return;P.talk[dk()]=true;giveStar();save();SFX.win();toast('Harika! Çocuğunuza +1 yıldız');renderTalk()};

// =============== sesli karne ===============
const DB={db:null,
  open(){if(this.db)return Promise.resolve(this.db);return new Promise((res,rej)=>{try{const r=indexedDB.open('bds',1);r.onupgradeneeded=()=>r.result.createObjectStore('rec');r.onsuccess=()=>{this.db=r.result;res(r.result)};r.onerror=()=>rej(r.error)}catch(e){rej(e)}})},
  tx(mode,fn){return this.open().then(d=>new Promise((res,rej)=>{const t=d.transaction('rec',mode),st=t.objectStore('rec');const q=fn(st);t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)}))},
  put(k,v){return this.tx('readwrite',s=>s.put(v,k))},get(k){return this.tx('readonly',s=>s.get(k))},
  keys(){return this.tx('readonly',s=>s.getAllKeys())},del(k){return this.tx('readwrite',s=>s.delete(k))}};
let recState=null,playing=null;
function stopRec(){if(recState){try{recState.mr.state!=='inactive'&&recState.mr.stop()}catch(e){}}if(playing){try{playing.pause()}catch(e){}playing=null}}
function weekWords(w){P.vw=P.vw||{};if(!P.vw[w]){const r=seeded(w+'|'+pid);const learnedP=P.learned.map(byId).filter(Boolean);const pool=(learnedP.length>=5?learnedP:[...learnedP,...PICS.filter(p=>p.th===P.theme),...PICS]).filter((p,i,a)=>a.indexOf(p)===i&&!/ /.test(p.en));P.vw[w]=sshuf(pool,r).slice(0,5).map(p=>p.id);save()}return P.vw[w]}
const playBlob=b=>new Promise(res=>{stopRec();if(!b)return res();const u=URL.createObjectURL(b.blob||b),a=new Audio(u);playing=a;a.onended=a.onerror=()=>{URL.revokeObjectURL(u);playing=null;res()};a.play().catch(()=>{playing=null;res()})});
async function renderVoice(){
  if(!P)return;const w=wk(),ids=weekWords(w);$('vWeek').textContent=wkLabel(w);$('vErr').textContent='';
  let keys=[];try{keys=await DB.keys()}catch(e){$('vErr').textContent='Bu tarayıcı kayıtları saklayamıyor.'}
  const mine=keys.filter(k=>k.startsWith(pid+'|'));
  const firstOf=id=>mine.filter(k=>k.endsWith('|'+id)&&!k.includes('|'+w+'|')).sort()[0];
  $('vList').innerHTML=ids.map(id=>{const p=byId(id),has=mine.includes(`${pid}|${w}|${id}`),old=firstOf(id);
    return `<div class="vr" data-id="${id}">${svgOf(p)}<div class="w"><b>${p.en}</b><small>${p.tr} · ${PRON[p.en]||''}</small></div><button class="round" data-a="model" aria-label="Doğru söyleniş"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M17 8a5 5 0 0 1 0 8"/></svg></button><button class="round rec" data-a="rec" aria-label="Kaydet"><svg width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="currentColor"/></svg></button>${has?`<button class="round has" data-a="play" aria-label="Bu haftaki kaydı dinle">▶</button>`:''}${old?`<button class="round old" data-a="old" data-k="${esc(old)}" aria-label="İlk kaydı dinle"><small style="font-size:11px;font-weight:700">İLK</small></button>`:''}</div>`}).join('');
  $('vList').querySelectorAll('.vr').forEach(r=>paintC(r,byId(r.dataset.id)));
  const weeks=[...new Set(mine.map(k=>k.split('|')[1]))].filter(x=>x!==w).sort().reverse();
  $('vPast').innerHTML=weeks.length?weeks.map(x=>`<div class="vp"><span>${wkLabel(x)} · ${mine.filter(k=>k.includes('|'+x+'|')).length} kayıt</span><button class="btn sm" data-wk="${x}">▶ Dinle</button></div>`).join(''):'<p class="small">Henüz önceki hafta yok. Her hafta kaydedin, birkaç hafta sonra farkı duyacaksınız.</p>';
}
$('vList').addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const id=b.closest('.vr').dataset.id,p=byId(id),w=wk(),key=`${pid}|${w}|${id}`;
  if(b.dataset.a==='model'){stopRec();sayWord(p);return}
  if(b.dataset.a==='play'){playBlob(await DB.get(key));return}
  if(b.dataset.a==='old'){playBlob(await DB.get(b.dataset.k));return}
  if(recState){stopRec();return}
  if(!navigator.mediaDevices||!window.MediaRecorder){$('vErr').textContent='Bu cihaz ses kaydını desteklemiyor.';return}
  if(!gatePass.has('mic')&&!recState){withGate('mic','Sesli karne için mikrofon izni istenecek. Lütfen bir ebeveyn onaylasın.',()=>{const ba=b.dataset.a;setTimeout(()=>{const x=$('vList').querySelector(`.vr[data-id="${id}"] [data-a="${ba}"]`);if(x)x.click()},120)});return}
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(err){$('vErr').textContent=noFiles?'Mikrofon bu tarayıcıda kapalı; Umi dinlemeden devam eder.':'Mikrofon izni verilmedi. Tarayıcı ayarlarından izin verebilirsiniz.';return}
  try{speechSynthesis.cancel()}catch(_){}
  stopSpeech();
  const mr=new MediaRecorder(stream),chunks=[];recState={mr,stream};b.classList.add('live');$('vErr').textContent=`Kayıt: "${p.en}" (3 saniye)`;
  mr.ondataavailable=ev=>{if(ev.data.size)chunks.push(ev.data)};
  mr.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());recState=null;b.classList.remove('live');
    const blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'});if(blob.size<500){$('vErr').textContent='Ses alınamadı, tekrar deneyin.';return}
    try{await DB.put(key,{blob,t:Date.now(),word:p.en});$('vErr').textContent='Kaydedildi ✓';SFX.ok();const d=day();if(!d.rec){d.rec=1;questDo('art');save()}}catch(err){$('vErr').textContent='Kayıt saklanamadı.'}renderVoice()};
  mr.start();setTimeout(()=>{if(mr.state==='recording')mr.stop()},3000);
});
async function playWeek(w){const ids=weekWords(w),list=[];for(const id of ids){const r=await DB.get(`${pid}|${w}|${id}`).catch(()=>null);if(r)list.push(r)}
  if(!list.length){toast('Bu hafta henüz kayıt yok');return}
  for(const r of list){if(scr!=='voice')return;await new Promise(res=>say(r.word,{rate:.8,end:res}));await new Promise(res=>setTimeout(res,200));await playBlob(r);await new Promise(res=>setTimeout(res,350))}}
$('vPlayAll').onclick=()=>playWeek(wk());
$('vPast').addEventListener('click',e=>{const b=e.target.closest('[data-wk]');if(b)playWeek(b.dataset.wk)});
$('vShare').onclick=async()=>{if(!gatePass.has('share'))return withGate('share','Kayıtları paylaşmak için ebeveyn onayı gerekir.',()=>$('vShare').click());const w=wk(),files=[];for(const id of weekWords(w)){const r=await DB.get(`${pid}|${w}|${id}`).catch(()=>null);if(r){const ext=(r.blob.type||'').includes('mp4')?'m4a':'webm';files.push(new File([r.blob],`${prof().name||'cocuk'}-${r.word}-${w}.${ext}`,{type:r.blob.type||'audio/webm'}))}}
  if(!files.length){toast('Paylaşmak için önce kayıt yapın');return}
  try{if(navigator.canShare&&navigator.canShare({files})){await navigator.share({files,title:'Sesli karne',text:`${prof().name||'Çocuğumun'} bu haftaki İngilizce kelimeleri 🎧`});return}}catch(e){if(e&&e.name==='AbortError')return}
  toast('Bu cihazda dosya paylaşımı desteklenmiyor')};


// =============== konuşan ses ayarları ===============
const saveVS=()=>{S.set('voiceSet',VS);pickVoice()};
// ses listesi: yapımda çıkarılan audio/manifest.json + bu telefonda toplanan eksik cümleler (audio_id, en_text, tr_text, character, tone)
function audioManifest(){return (noFiles?Promise.resolve([]):fetch('audio/manifest.json',{cache:'no-cache'}).then(r=>r.ok?r.json():[]).catch(()=>[])).then(b=>SesFx.merge(Array.isArray(b)?b:[],S.get('voxMiss',[])))}
function dlJson(o,name){const blob=new Blob([JSON.stringify(o,null,1)],{type:'application/json'});const u=URL.createObjectURL(blob),x=document.createElement('a');x.href=u;x.download=name;document.body.appendChild(x);x.click();x.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}
window.bdsAudioManifest=()=>audioManifest().then(l=>{try{console.table(l.slice(0,30))}catch(e){}return l});
function renderVoiceSet(){
  const v=voicesAll(),en=v.filter(x=>/^en/i.test(x.lang)),tr=v.filter(x=>/^tr/i.test(x.lang));
  $('vsMode').innerHTML=[['grow','Kademeli (önerilen)'],['both','Türkçe + İngilizce'],['en','Sadece İngilizce'],['tr','Sadece Türkçe']].map(([k,t])=>`<button data-vm="${k}"${VS.mode===k?' class="sel"':''}>${t}</button>`).join('');
  const opt=(list,sel)=>`<option value="">Otomatik (en iyisi)</option>`+list.map(x=>`<option value="${esc(x.voiceURI)}"${x.voiceURI===sel?' selected':''}>${esc(x.name)} · ${esc(x.lang)}</option>`).join('');
  $('vsEn').innerHTML=opt(en,VS.en);$('vsTr').innerHTML=tr.length?opt(tr,VS.tr):'<option value="">Bu telefonda Türkçe ses bulunamadı</option>';
  $('vsRate').innerHTML=[['slow','Yavaş'],['normal','Normal']].map(([k,t])=>`<button data-vr="${k}"${VS.rate===k?' class="sel"':''}>${t}</button>`).join('');
  {const n=Object.keys(VOX).length,m=S.get('voxMiss',[]).length;$('vsVox').innerHTML=n?`<b>Gerçek ses kayıtları açık:</b> ${n} cümle kayıtlı. Kaydı olmayan ${m} cümle telefonun sesiyle okunuyor.${m?' <button class="btn sm" id="vsMissDl">Eksik cümleleri indir</button>':''}`:`<b>Gerçek ses kayıtları:</b> henüz yüklenmedi; bütün konuşmalar telefonun kendi sesiyle yapılıyor.${m?` Kullanım sırasında ${m} cümle toplandı. <button class="btn sm" id="vsMissDl">Listeyi indir</button>`:''}`;
   $('vsVox').insertAdjacentHTML('beforeend',' <button class="btn sm" id="vsManDl">Ses listesini indir (JSON)</button>');$('vsManDl').onclick=()=>audioManifest().then(l=>dlJson(l,'ses-listesi-manifest.json'));
   const d=$('vsMissDl');if(d)d.onclick=()=>{const blob=new Blob([JSON.stringify(S.get('voxMiss',[]),null,1)],{type:'application/json'});const u=URL.createObjectURL(blob),x=document.createElement('a');x.href=u;x.download='eksik-sesler.json';document.body.appendChild(x);x.click();x.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}}
  $('vsNote').textContent=`Bu telefonda ${en.length} İngilizce, ${tr.length} Türkçe ses var. Daha doğal sesler için telefonun ayarlarında "Metin okuma" bölümünden Google ya da Apple'ın gelişmiş seslerini indirebilirsiniz.`;
}
$('vsMode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;VS.mode=b.dataset.vm;saveVS();renderVoiceSet();guide('Pop the red balloons!','Kırmızı balonları patlat!')});
$('vsRate').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;VS.rate=b.dataset.vr;saveVS();renderVoiceSet();say('Hello! Let\'s color!')});
$('vsEn').onchange=()=>{VS.en=$('vsEn').value;saveVS();say('Hello! I am your English voice.')};
$('vsTr').onchange=()=>{VS.tr=$('vsTr').value;saveVS();sayTr('Merhaba! Ben Türkçe sesim.')};
$('vsEnT').onclick=()=>say('Hello! A red apple!');$('vsTrT').onclick=()=>sayTr('Merhaba! Hadi birlikte boyayalım.');

// =============== galeriye fotoğraf ===============
function squareJpeg(file,size=360){return new Promise(res=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d'),m=Math.min(im.width,im.height);x.fillStyle='#fff';x.fillRect(0,0,size,size);x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,size,size);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.75))};im.onerror=()=>{URL.revokeObjectURL(u);res(null)};im.src=u})}
function addGallery(img){addDiary(img)}

// =============== ev avı ===============
let hunt=null;
const shapeIcon=id=>{const p=byId(id);return svgOf(p)};
function huntTasks(){
  const m=missionToday(),mc=m&&m.k==='color'?m.key.slice(2):null,tc=todayColors().filter(c=>c.en!==mc&&c.en!=='brown');
  const col=tc[0]||shuf(PAL.filter(c=>c.en!=='brown'&&c.en!==mc&&c.en!=='white'))[0],shp=shuf(PICS.filter(p=>p.th==='shapes'&&['circle','triangle','triangle','rectangle','heart'].includes(p.id))).slice(0,1);
  const tw=shuf(todayWords().filter(p=>!(m&&m.key==='w:'+p.id))).map(p=>Gorev.thing(p)).find(Boolean),th=tw||shuf(HUNT_THINGS)[0];
  const t=[{k:'c',c:col,en:`Find something ${col.en}!`,tr:`Evde ${col.tr} (${col.en}) bir şey bul!`,target:col.en},
           {k:'s',p:shp[0],en:`Find something like a ${shp[0].en}!`,tr:`${cap(shp[0].tr)} şeklinde bir şey bul!`,target:shp[0].en},
           tw&&byId(tw.p)?{k:'w',p:byId(tw.p),en:`Find ${tw.en}!`,tr:`${cap(tw.tr)} bul! (${tw.target})`,target:tw.target}:{k:'t',th,en:`Find ${th.en}!`,tr:`${cap(th.tr)} bul!`,target:th.en}];
  return age()<=3?(tw?[t[0],t[2]]:shuf(t).slice(0,2)):t;
}
function openHunt(){hunt={tasks:huntTasks(),i:0};show('hunt');huntStep()}
function huntStep(){
  stopGame();const t=hunt.tasks[hunt.i];$('hnStep').textContent=`${hunt.i+1} / ${hunt.tasks.length}`;
  $('hnVis').innerHTML=t.k==='c'?`<i class="blob" style="background:${t.c.c}"></i>`:t.k==='s'||t.k==='w'?svgOf(t.p):`<svg viewBox="0 0 100 100"><circle cx="44" cy="44" r="28" fill="#fff" stroke="#1d2a6b" stroke-width="7"/><path d="M64 64l22 22" stroke="#1d2a6b" stroke-width="10" stroke-linecap="round"/><text x="44" y="54" text-anchor="middle" font-size="30" font-weight="700" fill="#ff5a4e">?</text></svg>`;
  if(t.k==='s')paintC($('hnVis'),t.p);else if(t.k==='w')paintWith($('hnVis'),defaultFill(t.p));
  {const sc=$('hnScene');if(!sc.dataset.bg){sc.insertAdjacentHTML('afterbegin',bgSvg('home'));sc.dataset.bg=1}}
  $('hnSteps').innerHTML=hunt.tasks.map((x,j)=>{const ic=x.k==='c'?`<i class="hs-c" style="background:${x.c.c}"></i>`:x.k==='s'||x.k==='w'?`<i class="hs-p" data-j="${j}">${svgOf(x.p)}</i>`:'<i class="hs-q">?</i>';return `<span class="${j<hunt.i?'done':j===hunt.i?'now':''}">${ic}<small>${j<hunt.i?'✓':j+1}</small></span>`}).join('');
  $('hnSteps').querySelectorAll('.hs-p').forEach(e=>{const x=hunt.tasks[+e.dataset.j];if(!x)return;if(x.k==='s')paintC(e,x.p);else paintWith(e,defaultFill(x.p))});
  $('hnVis').classList.remove('hpop');void $('hnVis').offsetWidth;$('hnVis').classList.add('hpop');
  $('hnEn').textContent=t.en;$('hnTr').textContent=t.tr;
  // zamansız: geri sayım, halka ya da "acele et" hatırlatması yok; ilerleme yalnız üstteki adım noktalarında
  setTimeout(()=>guide('',t.tr,t.en),300);
}
$('hnSay').onclick=()=>{if(!hunt)return;const t=hunt.tasks[hunt.i];guide('',t.tr,t.en)};
function huntNext(){if(!hunt)return;SFX.ok();const t=hunt.tasks[hunt.i];say(`Yes! ${t.target}!`);hunt.i++;
  if(hunt.i>=hunt.tasks.length){if(P.vtHunt!==dk()){P.vtHunt=dk();vtAdd('bird','','mission','Ev Avı')}pic=shuf(PICS.filter(p=>p.th===P.theme&&ageOK(p)))[0]||pic;setTimeout(()=>win(),900)}else setTimeout(huntStep,1200)}
$('hnFound').onclick=huntNext;
$('hnPhoto').onchange=async e=>{const f=e.target.files[0];if(!f)return;const img=await squareJpeg(f);if(img){addGallery(img);toast('Fotoğraf galeriye eklendi')}e.target.value='';huntNext()};

// =============== birlikte oyna (iki kişilik) ===============
let duel=null;
function openDuel(){duel={s:[0,0],r:0,need:5,busy:false,frozen:[0,0]};show('duel');duelRound()}
function duelRound(){
  duel.busy=false;const n=4,kind=shuf(age()<=3?['c','p']:['c','p','s'])[0];let items,target,label,tr;
  if(kind==='c'){items=shuf(PAL).slice(0,n);target=items[0];label=target.en;tr=target.tr}
  else{const pool=PICS.filter(p=>kind==='s'?p.th==='shapes':p.th!=='shapes');items=shuf(pool).slice(0,n);target=items[0];label=target.en;tr=target.tr}
  duel.target=target;duel.kind=kind;
  const html=list=>list.map((x,i)=>`<button data-i="${PAL.includes(x)?'c'+PAL.indexOf(x):x.id}">${kind==='c'?`<i class="sw" style="background:${x.c}"></i>`:svgOf(x)}</button>`).join('');
  ['dTop','dBot'].forEach((id,pl)=>{const el=$(id);{const sc=duel.s[pl===0?1:0];el.innerHTML=`<div class="dsc"><span class="dteam">${pl?'Kırmızı takım':'Mavi takım'}</span><em class="dst" aria-label="${sc} puan">${Array.from({length:duel.need},(_,j)=>`<i class="${j<sc?'on':''}">★</i>`).join('')}</em><b>${sc}</b></div><div class="dop">${html(shuf(items))}</div>`}el.classList.remove('frozen');if(kind!=='c')el.querySelectorAll('button').forEach(b=>paintC(b,byId(b.dataset.i)))});
  $('dTarget').innerHTML=`${kind==='c'?'Find':'Find the'} <span style="color:var(--acc-ink)">${label}</span>!<small>${cap(tr)} hangisi? İlk bulan kazanır!</small>`;
  setTimeout(()=>guide('Find','Bul bakalım!',label),250);
}
function duelTap(pl,b){
  if(duel.busy||!b)return;const id=b.dataset.i,ok=duel.kind==='c'?id==='c'+PAL.indexOf(duel.target):id===duel.target.id;
  const el=$(pl===1?'dTop':'dBot');
  if(!ok){SFX.no();el.classList.add('frozen');setTimeout(()=>el.classList.remove('frozen'),900);return}
  duel.busy=true;b.classList.add('ok');duel.s[pl]++;SFX.ok();
  const team=pl===1?'Blue team':'Red team';
  if(duel.s[pl]>=duel.need){giveStar();day().wins++;questDo('win');dayDo('game');save();SFX.win();
    $('dTarget').innerHTML=`${pl===1?'Mavi':'Kırmızı'} takım kazandı!<small>${duel.s[1]} – ${duel.s[0]}</small><button class="btn big" id="dAgain">Tekrar oyna</button>`;
    $('dAgain').onclick=()=>{SFX.tap();openDuel()};say(`${team} wins! Great game!`);
    ['dTop','dBot'].forEach((id,i)=>$(id).querySelector('.dsc b').textContent=duel.s[i===0?1:0]);return}
  say(`${team}! ${duel.target.en}!`);setTimeout(duelRound,1300);
}
$('dTop').addEventListener('click',e=>duelTap(1,e.target.closest('.dop button')));
$('dBot').addEventListener('click',e=>duelTap(0,e.target.closest('.dop button')));
$('dSay').onclick=()=>duel&&duel.target&&guide('Find','Bul bakalım!',duel.target.en);
$('toDstory').onclick=()=>{SFX.tap();openDstory('river')};$('toMystory').onclick=()=>{SFX.tap();openMyStory()};$('toDsSpace').onclick=()=>{SFX.tap();openDstory('space')};$('toDsPicnic').onclick=()=>{SFX.tap();openDstory('picnic')};

// =============== tatmin edici efektler ===============
let plinkN=0;
const plink=(prog=0)=>tone(520+prog*700,0,.18,'sine',.14,(520+prog*700)*1.5);
function sparkle(svg,x,y,color){const ns='http://www.w3.org/2000/svg';for(let i=0;i<7;i++){const a=i/7*Math.PI*2,c=document.createElementNS(ns,'circle');c.setAttribute('cx',x+Math.cos(a)*22);c.setAttribute('cy',y+Math.sin(a)*22);c.setAttribute('r',6);c.setAttribute('fill',i%2?'#fdd835':color);c.setAttribute('class','spark');c.style.transformOrigin=`${x}px ${y}px`;svg.appendChild(c);setTimeout(()=>c.remove(),750)}}
const svgPt=(svg,e)=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*300/r.height]};
const colorName=c=>{const p=PAL.find(x=>x.c===c);return p||(c==='#1d2a6b'?{en:'dark blue',tr:'lacivert'}:c==='#ffffff'?{en:'white',tr:'beyaz'}:null)};
function pickChips(el,cur,onPick,filter){el.innerHTML=PICS.filter(filter||(()=>true)).map(p=>`<button data-l="${p.id}"${p.id===cur?' class="sel"':''}>${svgOf(p)}${p.en}</button>`).join('');el.querySelectorAll('button').forEach(b=>paintWith(b,defaultFill(byId(b.dataset.l))));el.onclick=e=>{const b=e.target.closest('button');if(b){SFX.tap();onPick(b.dataset.l)}};const s=el.querySelector('.sel');if(s)requestAnimationFrame(()=>hCenter(el,s))}
const nextPic=(doneKey)=>{P[doneKey]=P[doneKey]||[];const left=PICS.filter(p=>!P[doneKey].includes(p.id));return(left[0]||PICS[0]).id};

// =============== sayıyla boya ===============
let nm=null;
function openNum(id){show('num');id=id||nextPic('numDone');const p=byId(id);pickChips($('nmPick'),id,openNum);
  const f=defaultFill(p),keys=keysOf(p);
  if(new Set(keys.map(k=>f[k])).size<Math.min(3,keys.length)){const alt=shuf(PAL.filter(c=>c.c!==f[p.main]));let j=0;keys.forEach(k=>{if(k!==p.main&&new Set(keys.map(q=>f[q])).size<Math.min(3,keys.length))f[k]=alt[j++%alt.length].c})}
  const cols=[...new Set(keys.map(k=>f[k]))];
  nm={p,f,cols,num:Object.fromEntries(keys.map(k=>[k,cols.indexOf(f[k])+1])),sel:1,filled:new Set(),total:keys.length};
  $('nmPage').innerHTML=svgOf(p);const svg=$('nmPage').querySelector('svg');svg.querySelectorAll('.r').forEach(r=>r.setAttribute('fill','#fff'));
  const ns='http://www.w3.org/2000/svg',g=document.createElementNS(ns,'g');svg.appendChild(g);
  // renk köprüsü (renk-kopru.js): her bölgede rengin noktası; 5–7 yaşta içinde rakam, 3–4 yaşta yalnızca renk
  svg.querySelectorAll('.r').forEach(r=>{let bb;try{bb=r.getBBox()}catch(e){return}const n=nm.num[r.dataset.k],L=Kopru.label(bb,n,nm.cols[n-1],age());
    const t=document.createElementNS(ns,'g');t.setAttribute('class','nl nl-g');t.dataset.k=r.dataset.k;
    t.innerHTML=`<circle class="nl-dot" cx="${L.cx.toFixed(1)}" cy="${L.cy.toFixed(1)}" r="${L.r.toFixed(1)}" fill="${L.fill}"/>${L.text?`<text x="${L.cx.toFixed(1)}" y="${L.cy.toFixed(1)}" style="font-size:${L.fs}px;fill:${L.ink}">${L.text}</text>`:''}`;g.appendChild(t)});
  renderNumPal();hlNum();$('nmPct').textContent='0%';guide('Color by number!','Numarayı seç, aynı numaralı yerleri boya!');
}
function renderNumPal(){$('nmPal').innerHTML=nm.cols.map((c,i)=>{const n=i+1,left=Object.entries(nm.num).some(([k,v])=>v===n&&!nm.filled.has(k));return Kopru.palBtn(n,c,{age:age(),sel:n===nm.sel,done:!left,name:(colorName(c)||{}).en})}).join('')}
function hlNum(){$('nmPage').querySelectorAll('.r').forEach(r=>{if(!nm.filled.has(r.dataset.k))r.classList.toggle('hl',nm.num[r.dataset.k]===nm.sel)})}
$('nmPal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;nm.sel=+b.dataset.n;renderNumPal();hlNum();const cn=colorName(nm.cols[nm.sel-1]);cn?sayColor(cn):SFX.tap()});
$('nmPage').addEventListener('click',e=>{if(!nm)return;const r=e.target.closest('.r');if(!r)return;const k=r.dataset.k;if(nm.filled.has(k))return;const svg=$('nmPage').querySelector('svg');
  if(nm.num[k]!==nm.sel){SFX.no();const t=svg.querySelector(`.nl[data-k="${k}"]`);if(t){t.classList.remove('nl-no');void t.getBBox();t.classList.add('nl-no');setTimeout(()=>t.classList.remove('nl-no'),500)}return}
  nm.filled.add(k);r.classList.remove('hl');r.setAttribute('fill',nm.f[k]);const t=svg.querySelector(`.nl[data-k="${k}"]`);if(t)t.remove();
  const pr=nm.filled.size/nm.total;plink(pr);const [x,y]=svgPt(svg,e);sparkle(svg,x,y,nm.f[k]);$('nmPct').textContent=Math.round(pr*100)+'%';renderNumPal();
  const left=Object.entries(nm.num).filter(([kk,v])=>v===nm.sel&&!nm.filled.has(kk)).length;if(!left){const nx=nm.cols.findIndex((c,i)=>Object.entries(nm.num).some(([kk,v])=>v===i+1&&!nm.filled.has(kk)));if(nx>=0){nm.sel=nx+1;renderNumPal();hlNum()}}
  if(nm.filled.size===nm.total){P.numDone=P.numDone||[];if(!P.numDone.includes(nm.p.id))P.numDone.push(nm.p.id);P.fills[nm.p.id]=Object.assign({},nm.f);if(!P.done.includes(nm.p.id))P.done.push(nm.p.id);day().col++;questDo('col');dayDo('art');learn(nm.p.id);save();
    $('nmPage').classList.add('celebrate');setTimeout(()=>$('nmPage').classList.remove('celebrate'),1500);guide('Wow!','Harika!',`${cap(nm.p.en)}!`);pic=nm.p;setTimeout(()=>win({stay:true}),1500)}
});

// =============== piksel boya ===============
let px=null;const pxCache={};
function pixGrid(p,n){const key=p.id+n;if(pxCache[key])return Promise.resolve(pxCache[key]);
  return new Promise(res=>{const div=document.createElement('div');div.innerHTML=svgOf(p);paintWith(div,defaultFill(p));const s=div.firstChild;s.setAttribute('xmlns','http://www.w3.org/2000/svg');s.setAttribute('width','300');s.setAttribute('height','300');
    const img=new Image(),u=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(s)],{type:'image/svg+xml'}));
    img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=300;const x=c.getContext('2d');x.drawImage(img,0,0,300,300);URL.revokeObjectURL(u);const d=x.getImageData(0,0,300,300).data;
      const CAND=[...PAL.map(q=>q.c),'#1d2a6b','#ffffff',SKIN,'#5d4037','#d7a15a','#b5361b','#e0e0e0','#ce93d8','#26a69a','#556b2f','#fbc02d','#f8d5b0'].map(h=>[h,parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);
      const cells=[],cnt={};
      for(let j=0;j<n;j++)for(let i=0;i<n;i++){const sx=Math.floor((i+.5)*300/n),sy=Math.floor((j+.5)*300/n),o=(sy*300+sx)*4;if(d[o+3]<128){cells.push(null);continue}
        let best=null,bd=1e9;for(const cc of CAND){const dd=(cc[1]-d[o])**2+(cc[2]-d[o+1])**2+(cc[3]-d[o+2])**2;if(dd<bd){bd=dd;best=cc[0]}}
        if(best==='#ffffff'){cells.push(null);continue}cells.push(best);cnt[best]=(cnt[best]||0)+1}
      const cols=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]);const g={n,cols,cells:cells.map(c=>c?cols.indexOf(c)+1:0)};pxCache[key]=g;res(g)};
    img.onerror=()=>{URL.revokeObjectURL(u);res(null)};img.src=u})}
async function openPix(id){show('pix');id=id||nextPic('pixDone');const p=byId(id);pickChips($('pxPick'),id,openPix,x=>x.th!=='shapes'||['heart','star','triangle'].includes(x.id));
  const n=age()<=4?16:age()<=6?20:24;const g=await pixGrid(p,n);if(!g||scr!=='pix')return;
  const W=canvasSide(),dpr=Math.min(2,window.devicePixelRatio||1);
  const wrap=$('pxWrap');wrap.style.width=wrap.style.height=W+'px';const c=$('pxC');c.width=c.height=Math.round(W*dpr);
  px={p,g,W,dpr,c,x:c.getContext('2d'),fill:g.cells.map(()=>false),sel:1,total:g.cells.filter(Boolean).length,done:0};
  renderPixPal();drawPix();$('pxPct').textContent='0%';guide('Pixel time!','Numarayı seç, parmağını karelerde gezdir!');
}
function drawPix(final){const {g,c,x}=px,n=g.n,cs=c.width/n;x.clearRect(0,0,c.width,c.width);x.textAlign='center';x.textBaseline='middle';x.font=`600 ${Math.floor(cs*.5)}px Fredoka, sans-serif`;
  g.cells.forEach((v,i)=>{const cx=(i%n)*cs,cy=Math.floor(i/n)*cs;if(!v)return;if(px.fill[i]){x.fillStyle=g.cols[v-1];x.fillRect(cx,cy,cs+.5,cs+.5);return}
    const K=Kopru.cell(g.cols[v-1],v===px.sel,age());x.fillStyle=K.bg;x.fillRect(cx+1,cy+1,cs-2,cs-2);if(K.num&&cs>14){x.fillStyle=K.fg;x.fillText(v,cx+cs/2,cy+cs/2+1)}});
  if(!final){x.strokeStyle='rgba(29,42,107,.08)';x.lineWidth=1;for(let i=0;i<=n;i++){x.beginPath();x.moveTo(i*cs,0);x.lineTo(i*cs,c.width);x.stroke();x.beginPath();x.moveTo(0,i*cs);x.lineTo(c.width,i*cs);x.stroke()}}}
function renderPixPal(){$('pxPal').innerHTML=px.g.cols.map((col,i)=>{const n=i+1,left=px.g.cells.some((v,j)=>v===n&&!px.fill[j]);return Kopru.palBtn(n,col,{age:age(),sel:n===px.sel,done:!left,name:(colorName(col)||{}).en})}).join('')}
$('pxPal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!px)return;px.sel=+b.dataset.n;renderPixPal();drawPix();const cn=colorName(px.g.cols[px.sel-1]);cn?sayColor(cn):SFX.tap()});
{const c=$('pxC');let down=false;
  const hit=e=>{if(!px)return;const r=c.getBoundingClientRect(),n=px.g.n,i=Math.floor((e.clientX-r.left)/r.width*n),j=Math.floor((e.clientY-r.top)/r.height*n);if(i<0||j<0||i>=n||j>=n)return;const k=j*n+i;
    if(px.g.cells[k]===px.sel&&!px.fill[k]){px.fill[k]=true;px.done++;if(px.done%3===1)plink(px.done/px.total);const x=px.x,cs=c.width/n;x.fillStyle=px.g.cols[px.sel-1];x.fillRect(i*cs,j*cs,cs+.5,cs+.5);$('pxPct').textContent=Math.round(px.done/px.total*100)+'%';
      if(!px.g.cells.some((v,q)=>v===px.sel&&!px.fill[q])){SFX.ok();const nx=px.g.cols.findIndex((col,q)=>px.g.cells.some((v,w)=>v===q+1&&!px.fill[w]));if(nx>=0){px.sel=nx+1;drawPix()}renderPixPal()}
      if(px.done===px.total)pixDone()}};
  c.addEventListener('pointerdown',e=>{e.preventDefault();down=true;try{c.setPointerCapture(e.pointerId)}catch(_){}hit(e)});
  c.addEventListener('pointermove',e=>{if(down)hit(e)});['pointerup','pointercancel'].forEach(t=>c.addEventListener(t,()=>down=false));}
function pixDone(){drawPix(true);$('pxWrap').classList.add('celebrate');setTimeout(()=>$('pxWrap').classList.remove('celebrate'),1500);P.pixDone=P.pixDone||[];if(!P.pixDone.includes(px.p.id))P.pixDone.push(px.p.id);learn(px.p.id);questDo('art');dayDo('art');save();
  guide('Amazing!','Muhteşem!',`${cap(px.p.en)}!`);pic=px.p;setTimeout(()=>win({stay:true}),1500)}

// =============== nokta birleştir ===============
let dt=null;
function openDots(id){show('dots');id=id||nextPic('dotDone');const p=byId(id);pickChips($('dtPick'),id,openDots);
  const N={3:6,4:8,5:10,6:14,7:18}[age()]||10;
  $('dtPage').innerHTML=svgOf(p);const svg=$('dtPage').querySelector('svg'),ns='http://www.w3.org/2000/svg';paintWith(svg,defaultFill(p));
  let el=svg.querySelector(`.r[data-k="${p.main}"]`);if(!el||el.getAttribute('transform'))el=[...svg.querySelectorAll('.r')].find(x=>!x.getAttribute('transform'))||el;
  let len=0;try{len=el.getTotalLength()}catch(e){}
  const pts=[...Array(N)].map((_,i)=>{const q=el.getPointAtLength(len*i/N);return[q.x,q.y]});
  const art=svg.querySelector('g');art.style.transition='opacity 1s';art.style.opacity=0;
  const ctx=document.createElementNS(ns,'g');ctx.innerHTML=[...art.children].filter(x=>x!==el).map(x=>x.outerHTML).join('');ctx.setAttribute('fill','none');ctx.setAttribute('stroke','#1d2a6b');ctx.setAttribute('stroke-width','4');ctx.setAttribute('opacity','.18');ctx.querySelectorAll('*').forEach(x=>{x.removeAttribute('fill')});svg.appendChild(ctx);
  const lines=document.createElementNS(ns,'g');svg.appendChild(lines);const dg=document.createElementNS(ns,'g');svg.appendChild(dg);
  dg.innerHTML=pts.map(([x,y],i)=>{const ox=x<150?-16:16,oy=y<150?-14:16;return `<g class="dt${i===0?' next':''}" data-i="${i}"><circle cx="${x}" cy="${y}" r="22" fill="transparent"/><circle class="v" cx="${x}" cy="${y}" r="9" fill="#1d2a6b"/><text x="${x+ox}" y="${y+oy}" font-size="18" font-weight="700" fill="#ff5a4e" text-anchor="middle" dominant-baseline="central" style="font-family:Fredoka,sans-serif;pointer-events:none">${i+1}</text></g>`}).join('');
  dt={p,pts,k:0,svg,lines,dg,art,N};$('dtCnt').textContent=`0 / ${N}`;$('dtInfo').textContent="1'den başla, sırayla dokun!";
  guide('Connect the dots!','Noktaları sırayla birleştir! Bir numaradan başla.');
}
$('dtPage').addEventListener('click',e=>{if(!dt)return;const g=e.target.closest('.dt');if(!g)return;const i=+g.dataset.i;
  if(i!==dt.k){SFX.no();shake(g);return}
  const ns='http://www.w3.org/2000/svg';if(i>0){const [a,b]=[dt.pts[i-1],dt.pts[i]],l=document.createElementNS(ns,'line');l.setAttribute('x1',a[0]);l.setAttribute('y1',a[1]);l.setAttribute('x2',b[0]);l.setAttribute('y2',b[1]);l.setAttribute('stroke','#ff5a4e');l.setAttribute('stroke-width','6');l.setAttribute('stroke-linecap','round');dt.lines.appendChild(l)}
  g.classList.remove('next');g.querySelector('.v').setAttribute('fill','#43a047');say(NUMEN[i]||String(i+1),{rate:.95});plink(i/dt.N);dt.k++;$('dtCnt').textContent=`${dt.k} / ${dt.N}`;
  if(dt.k<dt.N){const nx=dt.dg.querySelector(`.dt[data-i="${dt.k}"]`);if(nx)nx.classList.add('next');return}
  const a=dt.pts[dt.N-1],b=dt.pts[0],l=document.createElementNS(ns,'line');l.setAttribute('x1',a[0]);l.setAttribute('y1',a[1]);l.setAttribute('x2',b[0]);l.setAttribute('y2',b[1]);l.setAttribute('stroke','#ff5a4e');l.setAttribute('stroke-width','6');l.setAttribute('stroke-linecap','round');dt.lines.appendChild(l);
  setTimeout(()=>{dt.art.style.opacity=1;dt.dg.style.transition=dt.lines.style.transition='opacity .8s';dt.dg.style.opacity=0;dt.lines.style.opacity=0;sparkle(dt.svg,150,150,'#ff5a4e');SFX.mix();$('dtInfo').textContent=`Bu bir ${dt.p.tr}! It is a ${dt.p.en}!`;
    guide('It is','Bu bir '+dt.p.tr+'!',`a ${dt.p.en}!`);P.dotDone=P.dotDone||[];if(!P.dotDone.includes(dt.p.id))P.dotDone.push(dt.p.id);learn(dt.p.id);questDo('art');dayDo('art');save();pic=dt.p;const P0=dt.p,svg=dt.svg;
    setTimeout(()=>{if(!svg.isConnected)return;aliveGo($('dtPage'),svg,Alive.motionFor(P0),()=>{if(svg.isConnected)win({stay:true})},{replay:true,onReplay:()=>say(P0.en)})},1300)},500);
});


// =============== kutlamalar ===============
const NS='http://www.w3.org/2000/svg';
const PRINCESS=`<svg viewBox="0 0 200 240"><path d="M100 118L36 232H164Z" fill="#f48fb1" stroke="#1d2a6b" stroke-width="5" stroke-linejoin="round"/><path d="M64 190h72" stroke="#fff" stroke-width="5" opacity=".7"/><circle cx="100" cy="86" r="50" fill="#fbc02d" stroke="#1d2a6b" stroke-width="5"/><circle cx="100" cy="92" r="38" fill="#f1c27d" stroke="#1d2a6b" stroke-width="5"/><path d="M70 50L80 20 100 42 120 20 130 50Z" fill="#fdd835" stroke="#1d2a6b" stroke-width="5" stroke-linejoin="round"/><circle cx="100" cy="40" r="5" fill="#e53935"/><circle cx="86" cy="90" r="5" fill="#1d2a6b"/><circle cx="114" cy="90" r="5" fill="#1d2a6b"/><path d="M90 106q10 9 20 0" fill="none" stroke="#1d2a6b" stroke-width="4" stroke-linecap="round"/><circle cx="78" cy="102" r="6" fill="#ff8a80" opacity=".6"/><circle cx="122" cy="102" r="6" fill="#ff8a80" opacity=".6"/><path d="M146 150L176 100" stroke="#1d2a6b" stroke-width="5" stroke-linecap="round"/><path d="${starP(178,96,18,8)}" fill="#fdd835" stroke="#1d2a6b" stroke-width="4" stroke-linejoin="round"/></svg>`;
const ROCKET=`<svg viewBox="0 0 160 260"><path d="M60 200q20 60 40 0q-8 30-20 44q-12-14-20-44Z" fill="#fb8c00"><animate attributeName="opacity" values="1;.5;1" dur=".2s" repeatCount="indefinite"/></path><path d="M80 10C120 50 124 120 112 200H48C36 120 40 50 80 10Z" fill="#eceff1" stroke="#1d2a6b" stroke-width="6" stroke-linejoin="round"/><path d="M48 160L20 210 50 196ZM112 160L140 210 110 196Z" fill="#e53935" stroke="#1d2a6b" stroke-width="6" stroke-linejoin="round"/><circle cx="80" cy="90" r="20" fill="#4dd0e1" stroke="#1d2a6b" stroke-width="6"/><path d="M62 40q18-20 36 0" fill="#e53935" stroke="#1d2a6b" stroke-width="5"/></svg>`;
const CARP=()=>{const p=byId('car');const d=document.createElement('div');d.innerHTML=svgOf(p);paintWith(d,{roof:'#e53935',body:'#e53935',win:'#90caf9',w1:'#263238',w2:'#263238'});return d.innerHTML};
const CELE=[
 {id:'princess',tr:'Prenses',icon:()=>PRINCESS,run:st=>{st.innerHTML=`<div class="act a-float">${PRINCESS}</div>`+twinkles(14);magic()},line:'You are a superstar!'},
 {id:'car',tr:'Yarış arabası',icon:CARP,run:st=>{st.innerHTML=speedLines()+`<div class="act a-car">${CARP()}</div>`;vroom()},line:'Vroom vroom! You did it!'},
 {id:'rocket',tr:'Roket',icon:()=>ROCKET,run:st=>{st.innerHTML=`<div class="act a-rocket" style="width:min(36vw,170px)">${ROCKET}</div>`+twinkles(10);whoosh()},line:'Three, two, one, blast off!'},
 {id:'unicorn',tr:'Tek boynuz',icon:()=>avHtml('unicorn'),run:st=>{st.innerHTML=`<div class="act" style="width:120vw;opacity:.85;transform:translate(-50%,-40%)">${svgOf(byId('rainbow'))}</div><div class="act a-fly">${avHtml('unicorn')}</div>`+twinkles(10);paintWith(st,NAT.rainbow);magic()},line:'Magic! You are amazing!'},
 {id:'dino',tr:'Dinozor dansı',icon:()=>avHtml('dino'),run:st=>{st.innerHTML=`<div class="act a-dance">${avHtml('dino')}</div>`;stomp()},line:'Roar! Dance party!'},
 {id:'balloons',tr:'Balon şöleni',icon:()=>{const d=document.createElement('div');d.innerHTML=svgOf(byId('balloon'));paintWith(d,NAT.balloon);return d.innerHTML},run:st=>{st.innerHTML=[...Array(14)].map((_,i)=>`<div class="bl" style="left:${(i*7+Math.random()*5)%96}%;animation-delay:${(i%7)*.18}s">${balloonSvg(PAL[i%8].c)}</div>`).join('');[0,.3,.6,.9].forEach(t=>setTimeout(SFX.pop,t*1000+600))},line:'Pop pop! Hooray!'},
 {id:'fireworks',tr:'Havai fişek',icon:()=>`<svg viewBox="0 0 100 100">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M50 50L${50+40*Math.cos(i*Math.PI/4)} ${50+40*Math.sin(i*Math.PI/4)}" stroke="${PAL[i].c}" stroke-width="7" stroke-linecap="round"/>`).join('')}<circle cx="50" cy="50" r="9" fill="#fdd835" stroke="#1d2a6b" stroke-width="4"/></svg>`,run:st=>{st.innerHTML='';fireworks=true;[0,.5,1,1.5,2].forEach(t=>setTimeout(()=>{burst(.2+Math.random()*.6,.2+Math.random()*.4);tone(180,0,.25,'triangle',.18,60,true)},t*1000))},line:'Boom! Wonderful!'},
 {id:'robot',tr:'Robot dansı',icon:()=>avHtml('robot'),run:st=>{st.classList.add('disco');st.innerHTML=`<div class="act a-dance">${avHtml('robot')}</div>`;[523,659,523,784,523,659,880].forEach((f,i)=>tone(f,i*.2,.16,'triangle',.06,0,true))},line:'Beep boop! Great job!'}
];
const twinkles=n=>[...Array(n)].map(()=>`<svg class="tw" style="left:${Math.random()*92}%;top:${Math.random()*85}%;animation-delay:${Math.random()}s" viewBox="0 0 40 40"><path d="${starP(20,20,18,7)}" fill="#fdd835" stroke="#fff" stroke-width="2"/></svg>`).join('');
const speedLines=()=>[...Array(8)].map((_,i)=>`<i class="speed" style="top:${35+i*4}%;left:${(i*13)%60}%;width:${60+i*12}px;animation-delay:${i*.07}s"></i>`).join('');
const magic=()=>[1047,1319,1568,2093,1568,2093].forEach((f,i)=>tone(f,i*.12,.3,'sine',.08,0,true));
const vroom=()=>{tone(90,0,1.2,'triangle',.07,260,true);tone(260,1.2,1,'triangle',.06,80,true)};
const whoosh=()=>{tone(120,0,2,'triangle',.05,900,true);[0,.4,.8].forEach(t=>tone(880-t*200,t,.15,'sine',.1,0,true))};
const stomp=()=>[0,.5,1,1.5,2].forEach(t=>tone(70,t,.25,'triangle',.25,40,true));
// yeni, daha şaşırtıcı kutlamalar
const boing=()=>{tone(170,0,.35,'sine',.22,520,true);tone(520,.3,.35,'sine',.18,150,true)};
const slideW=()=>tone(320,0,1.4,'sine',.16,1500,true);
const giggle=()=>[0,.12,.24,.36,.48,.6].forEach((t,i)=>tone(720+(i%2)*180,t,.09,'sine',.12,950,true));
const achoo=()=>{tone(300,0,.5,'sine',.13,420,true);tone(330,.7,.5,'sine',.13,480,true);tone(950,1.5,.35,'triangle',.16,90,true);tone(140,1.52,.3,'triangle',.12,60,true)};
const whack=()=>tone(160,0,.12,'triangle',.25,60,true);
const tune=(ns,st=.18)=>ns.forEach((f,i)=>f&&tone(f,i*st,st*.9,'triangle',.12,0,true));
let celeIv=[];
const PINATA=`<svg viewBox="0 0 200 230"><path d="M100 0V34" stroke="#1d2a6b" stroke-width="4"/><path d="${starP(100,128,92,42)}" fill="#ff7043" stroke="#1d2a6b" stroke-width="6" stroke-linejoin="round"/><path d="M38 112H162M50 148H150" stroke="#fdd835" stroke-width="12"/><circle cx="82" cy="120" r="7" fill="#1d2a6b"/><circle cx="118" cy="120" r="7" fill="#1d2a6b"/><path d="M84 140q16 12 32 0" stroke="#1d2a6b" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
const candy=i=>i%3?`<svg viewBox="0 0 60 30"><path d="M18 15L4 4V26ZM42 15L56 4V26Z" fill="${PAL[i%7].c}" stroke="#1d2a6b" stroke-width="2.5"/><circle cx="30" cy="15" r="12" fill="${PAL[(i+3)%7].c}" stroke="#1d2a6b" stroke-width="2.5"/></svg>`:`<svg viewBox="0 0 40 40"><path d="${starP(20,21,18,7.5)}" fill="#fdd835" stroke="#1d2a6b" stroke-width="2.5"/></svg>`;
CELE.push(
 {id:'kid',tr:'Dans partisi',icon:()=>kidSvg(),run:st=>{st.classList.add('disco');st.innerHTML=`<div class="act kidbox c-kid mv-jump">${kidSvg()}</div>`+twinkles(12);const k=st.querySelector('.c-kid'),mv=['mv-jump','mv-clap','mv-spin','mv-wave','mv-stomp','mv-hop'];let i=0;
   celeIv.push(setInterval(()=>{if(!k.isConnected)return;k.classList.remove(...mv);k.classList.add(mv[++i%mv.length])},850));tune([523,659,784,659,523,659,784,1047,880,784,880,1047,1319],.2)},line:'Dance party! Yeah!',dur:5200},
 {id:'sneeze',tr:'Hapşu!',run:st=>{st.innerHTML=`<div class="act c-snz"><div class="snz-m" id="snzM"></div></div><b class="snz-t">Ha… ha…</b>`;budAv(st.querySelector('#snzM'));achoo();
   setTimeout(()=>{const a=st.querySelector('.c-snz');if(!a)return;a.classList.add('boom');st.querySelector('.snz-t').textContent='HAPŞUUU!';if(window.burst){window.burst(.5,.42);setTimeout(()=>window.burst(.5,.42),120)}},1500);
   setTimeout(()=>{const t=st.querySelector('.snz-t');if(t){t.textContent='Çok yaşa!';giggle()}},2700)},line:'Bless you! Ha ha ha!',lineAt:2800,dur:5200},
 {id:'pinata',tr:'Piñata',run:st=>{st.innerHTML=`<div class="act c-pin">${PINATA}</div>`;
   [0,.7,1.4].forEach(t=>setTimeout(()=>{const p=st.querySelector('.c-pin');if(!p)return;p.classList.remove('hit');void p.offsetWidth;p.classList.add('hit');whack()},t*1000+300));
   setTimeout(()=>{const p=st.querySelector('.c-pin');if(!p)return;p.classList.add('break');SFX.pop();tune([784,988,1175,1568],.1);
     st.insertAdjacentHTML('beforeend',[...Array(20)].map((_,i)=>`<div class="candy" style="left:${6+Math.random()*86}%;animation-delay:${(Math.random()*.5).toFixed(2)}s;--r:${Math.round(Math.random()*720-360)}deg">${candy(i)}</div>`).join(''));if(window.burst)window.burst(.5,.38)},2300)},line:'Wow! Candy rain!',lineAt:2500,dur:5400},
 {id:'cake',tr:'Pasta',run:st=>{const nm=esc(((prof()||{}).name||'').slice(0,10));st.innerHTML=`<div class="act c-cake"><svg viewBox="0 0 240 230"><g class="flames">${[70,100,130,160].map(x=>`<path d="M${x} 52q-9-14 0-28q9 13 0 28Z" fill="#ffb300" stroke="#e65100" stroke-width="2"/>`).join('')}</g>${[70,100,130,160].map((x,i)=>`<rect x="${x-5}" y="52" width="10" height="34" rx="3" fill="${PAL[i+3].c}" stroke="#1d2a6b" stroke-width="3"/>`).join('')}<rect x="30" y="86" width="180" height="56" rx="12" fill="#f8bbd0" stroke="#1d2a6b" stroke-width="5"/><path d="M34 104q13 14 26 0t26 0 26 0 26 0 26 0 26 0 26 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><rect x="16" y="140" width="208" height="62" rx="12" fill="#8d6e63" stroke="#1d2a6b" stroke-width="5"/><text x="120" y="182" text-anchor="middle" font-size="28" font-weight="700" fill="#fff" font-family="Fredoka, sans-serif">${nm}</text><rect x="6" y="200" width="228" height="14" rx="7" fill="#eceff1" stroke="#1d2a6b" stroke-width="4"/></svg></div>`+twinkles(8);
   tune([523,659,784,1047,0,784,1047,0,880,784,659,784,1047],.2);setTimeout(()=>{const f=st.querySelector('.flames');if(f){f.classList.add('out');tone(500,0,.5,'triangle',.05,150,true)}if(window.burst){window.burst(.3,.4);window.burst(.7,.4)}},3000)},line:'Hip hip hooray!',lineAt:3200,dur:5200},
 {id:'giant',tr:'Dev maskot',run:st=>{st.innerHTML=`<div class="act c-giant"><div class="gm-m" id="gM"></div><svg class="glasses" viewBox="0 0 120 40"><circle cx="30" cy="20" r="16" fill="rgba(255,255,255,.35)" stroke="#1d2a6b" stroke-width="5"/><circle cx="90" cy="20" r="16" fill="rgba(255,255,255,.35)" stroke="#1d2a6b" stroke-width="5"/><path d="M46 20h28" stroke="#1d2a6b" stroke-width="5"/></svg></div>`+twinkles(6);budAv(st.querySelector('#gM'));boing();setTimeout(boing,900);setTimeout(giggle,1900)},line:'Boing boing! Ha ha!',lineAt:1300,dur:4600},
 {id:'slide',tr:'Gökkuşağı kaydırağı',run:st=>{st.innerHTML=`<div class="act c-rb">${svgOf(byId('rainbow'))}</div><div class="c-slider kidbox mv-wave">${kidSvg()}</div>`+twinkles(10);paintWith(st.querySelector('.c-rb'),NAT.rainbow);slideW();setTimeout(giggle,1600)},line:'Wheee!',lineAt:300,dur:4400}
);
// konfeti motoru
let cf=null,fireworks=false;
function confettiStart(){if(reducedMotion())return;const c=$('confetti'),dpr=Math.min(2,devicePixelRatio||1);c.width=innerWidth*dpr;c.height=innerHeight*dpr;const x=c.getContext('2d');const cols=['#e53935','#fdd835','#43a047','#1e88e5','#8e24aa','#f06292','#fb8c00','#fff'];
  const parts=[];const add=(px,py,n,sp)=>{for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(sp||1)*(4+Math.random()*9)*dpr;parts.push({x:px*c.width,y:py*c.height,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(sp?0:6*dpr),r:Math.random()*6,vr:(Math.random()-.5)*.4,w:(6+Math.random()*7)*dpr,h:(4+Math.random()*5)*dpr,c:cols[i%cols.length],life:1})}};
  window.burst=(px,py)=>add(px,py,70,1.1);add(.5,.45,140);for(let i=0;i<60;i++)parts.push({x:Math.random()*c.width,y:-Math.random()*c.height*.5,vx:(Math.random()-.5)*2*dpr,vy:(2+Math.random()*3)*dpr,r:0,vr:(Math.random()-.5)*.3,w:8*dpr,h:5*dpr,c:cols[i%cols.length],life:1});
  let raf2=0;const tick=()=>{x.clearRect(0,0,c.width,c.height);for(const p of parts){p.vy+=.18*dpr;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()}raf2=requestAnimationFrame(tick)};tick();
  cf={stop:()=>{cancelAnimationFrame(raf2);x.clearRect(0,0,c.width,c.height)}}}
window.burst=()=>{};
let celeCb=null,celeT=0,celeAuto=0,celeAt=0;
// sakin teknoloji: şansla seçim yok; kutlama sahneleri sırayla, doğrudan oynar ve dokununca kapanır
function celebrate(cb){
  if($('cele').classList.contains('on')){cb&&cb();return}
  celeCb=cb;const o=CELE[(P&&P.celeI||0)%CELE.length];if(P){P.celeI=(P.celeI||0)+1;save()}
  $('cStage').innerHTML='';$('cStage').className='cstage';$('cele').classList.add('on');confettiStart();runCele(o.id);
}
function runCele(id){
  clearTimeout(celeAuto);const o=CELE.find(c=>c.id===id);const st=$('cStage');o.run(st);
  st.insertAdjacentHTML('beforeend',`<div class="msg">${['Süpersin!','Harikasın!','Bravo!','Muhteşem!'][Math.floor(Math.random()*4)]}</div>`);
  if(window.burst)[.3,.8].forEach((t,i)=>setTimeout(()=>window.burst(.25+i*.5,.35),t*1000));
  if(o.line)setTimeout(()=>{if($('cele').classList.contains('on'))say(o.line,{rate:.9,pitch:1.3})},o.lineAt||500);celeAt=Date.now();
  clearTimeout(celeT);celeT=setTimeout(endCele,o.dur||3800);
}
function endCele(){clearTimeout(celeT);clearTimeout(celeAuto);celeIv.forEach(clearInterval);celeIv=[];if(cf){cf.stop();cf=null}$('cele').classList.remove('on');$('cStage').innerHTML='';$('cStage').className='cstage';const cb=celeCb;celeCb=null;if(cb)cb()}
function skipCele(){endCele()}
$('cStage').parentElement.addEventListener('click',()=>{if(Date.now()-celeAt>900)endCele()});

// =============== boyama şekli: dokun / parmak / karışık ===============
const PMODES=[['tap','Dokun-doldur','Bölgeye dokununca içi dolar. 3–4 yaş için en kolayı.'],['mix','Karışık','Parmakla boyar; hızlıca dokunursa içi tek seferde dolar. Çoğu çocuk için önerilen.'],['finger','Sadece parmakla','Çocuk bölgeyi parmağıyla doldurur; çizgi dışına taşmaz. El-göz koordinasyonu ve kalem tutmaya hazırlık için.']];
const paintMode=()=>P.paintMode||(age()<=3?'tap':age()>=6?'finger':'mix');
function renderPaintSet(){const m=paintMode();$('pPaint').innerHTML=PMODES.map(([k,t])=>`<button data-pm="${k}"${m===k?' class="sel"':''}>${t}</button>`).join('');$('pPaintD').textContent=PMODES.find(x=>x[0]===m)[2]}
$('pPaint').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;P.paintMode=b.dataset.pm;save();renderPaintSet()});
let fp=null;
function regionPaths(svgEl){
  return [...svgEl.querySelectorAll('.r')].map(el=>{const t=el.tagName.toLowerCase(),g=a=>+el.getAttribute(a)||0;let p=new Path2D();
    if(t==='path')p=new Path2D(el.getAttribute('d'));else if(t==='circle')p.arc(g('cx'),g('cy'),g('r'),0,Math.PI*2);else if(t==='ellipse')p.ellipse(g('cx'),g('cy'),g('rx'),g('ry'),0,0,Math.PI*2);else if(t==='rect'){if(p.roundRect)p.roundRect(g('x'),g('y'),g('width'),g('height'),g('rx'));else p.rect(g('x'),g('y'),g('width'),g('height'))}
    const tf=el.getAttribute('transform');if(tf){const m=tf.match(/rotate\(([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\)/);if(m){const q=new Path2D();q.addPath(p,new DOMMatrix().translate(+m[2],+m[3]).rotate(+m[1]).translate(-m[2],-m[3]));p=q}}
    return{k:el.dataset.k,p}})}
function setupFinger(host=$('page'),p=pic,onDone=finish){
  const W=host.clientWidth-16||320,dpr=Math.min(2,devicePixelRatio||1),Pp=Math.round(W*dpr),s=Pp/300;
  host.innerHTML=`<div class="fpage"><svg class="fbot" viewBox="0 0 300 300"><g stroke="none">${p.svg}</g></svg><canvas></canvas><svg class="ftop" viewBox="0 0 300 300"><g fill="none" stroke="#1d2a6b" stroke-width="6" stroke-linejoin="round">${p.svg}</g></svg></div>`;
  const bot=host.querySelector('.fbot'),top=host.querySelector('.ftop'),c=host.querySelector('canvas');c.width=c.height=Pp;
  paintWith(bot,P.fills[p.id]);texPaint(bot,p);top.querySelectorAll('.r').forEach(r=>r.setAttribute('fill','none'));
  const regs=regionPaths(bot);const ctx=c.getContext('2d'),tmp=document.createElement('canvas');tmp.width=tmp.height=Pp;const tx=tmp.getContext('2d');
  // düşük çözünürlüklü sahiplik haritası: her pikselin en üstteki bölgesi
  const M=100,mk=document.createElement('canvas');mk.width=mk.height=M;const mx=mk.getContext('2d',{willReadFrequently:true}),own=new Int16Array(M*M).fill(-1);
  regs.forEach((r,i)=>{mx.setTransform(1,0,0,1,0,0);mx.clearRect(0,0,M,M);mx.setTransform(M/300,0,0,M/300,0,0);mx.fill(r.p);const d=mx.getImageData(0,0,M,M).data;for(let j=0;j<M*M;j++)if(d[j*4+3]>128)own[j]=i});
  const cnt=regs.map((_,i)=>own.reduce((a,v)=>a+(v===i),0));
  const later=i=>regs.slice(i+1);
  const which=(x,y)=>{for(let i=regs.length-1;i>=0;i--){ctx.setTransform(s,0,0,s,0,0);if(ctx.isPointInPath(regs[i].p,x,y)){ctx.setTransform(1,0,0,1,0,0);return i}}ctx.setTransform(1,0,0,1,0,0);return -1};
  const brush=(age()<=4?38:age()<=5?30:22)*s;
  fp={c,ctx,tx,tmp,regs,own,cnt,M,s,Pp,bot,later,p,onDone,done:false};P.fills[p.id]=P.fills[p.id]||{};
  let down=null;
  const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*Pp/r.width,(e.clientY-r.top)*Pp/r.height]};
  const seg=(i,a,b)=>{tx.setTransform(1,0,0,1,0,0);tx.clearRect(0,0,Pp,Pp);tx.globalCompositeOperation='source-over';tx.lineCap='round';tx.lineJoin='round';tx.strokeStyle=cur.c;tx.lineWidth=brush;tx.beginPath();tx.moveTo(...a);tx.lineTo(...b);tx.stroke();
    tx.globalCompositeOperation='destination-in';tx.setTransform(s,0,0,s,0,0);tx.fill(regs[i].p);tx.globalCompositeOperation='destination-out';later(i).forEach(r=>tx.fill(r.p));tx.setTransform(1,0,0,1,0,0);tx.globalCompositeOperation='source-over';ctx.drawImage(tmp,0,0)};
  c.onpointerdown=e=>{e.preventDefault();const q=pt(e),i=which(...q);if(i<0)return;const k=regs[i].k;if(eraseOn&&p===pic){if(P.fills[p.id][k]){pSnap();delete P.fills[p.id][k];save();SFX.pop();setupFinger(host,p,onDone)}return}if(P.fills[p.id][k]===cur.c&&paintMode()!=='finger'){return}
    down={i,last:q,t:performance.now(),start:q,moved:0};try{c.setPointerCapture(e.pointerId)}catch(_){}if(paintMode()==='finger')seg(i,q,[q[0]+.1,q[1]+.1])};
  c.onpointermove=e=>{if(!down)return;const q=pt(e);down.moved+=Math.hypot(q[0]-down.last[0],q[1]-down.last[1]);if(paintMode()!=='finger'&&down.moved<8*s&&performance.now()-down.t<220)return;seg(down.i,down.last,q);down.last=q};
  c.onpointerup=c.onpointercancel=e=>{if(!down)return;const d=down;down=null;
    if(paintMode()==='mix'&&d.moved<8*s&&performance.now()-d.t<350){snap(d.i,e);return}
    const cov=coverage(d.i);if(cov>=(age()<=4?.5:age()<=5?.6:.7))snap(d.i,e);else if(cov>.05)tone(400+cov*600,0,.08,'sine',.06)};
}
function coverage(i){const {M,own,cnt,c}=fp,t=document.createElement('canvas');t.width=t.height=M;const x=t.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,M,M);const d=x.getImageData(0,0,M,M).data;let n=0;for(let j=0;j<M*M;j++)if(own[j]===i&&d[j*4+3]>40)n++;return cnt[i]?n/cnt[i]:1}
function snap(i,e){const {regs,ctx,tx,tmp,s,Pp,bot}=fp,k=regs[i].k;
  if(fp.p===pic)pSnap();P.fills[fp.p.id][k]=cur.c;{const T=texOf(fp.p.id),t=fp.p===pic?texCur():null;if(t)T[k]=t;else delete T[k]}save();bot.querySelectorAll(`.r[data-k="${k}"]`).forEach(el=>el.setAttribute('fill',cur.c));texPaint(bot,fp.p);
  tx.setTransform(1,0,0,1,0,0);tx.clearRect(0,0,Pp,Pp);tx.setTransform(s,0,0,s,0,0);tx.fillStyle='#000';tx.fill(regs[i].p);tx.globalCompositeOperation='destination-out';fp.later(i).forEach(r=>tx.fill(r.p));tx.globalCompositeOperation='source-over';tx.setTransform(1,0,0,1,0,0);
  ctx.globalCompositeOperation='destination-out';ctx.drawImage(tmp,0,0);ctx.globalCompositeOperation='source-over';
  const done=keysOf(fp.p).filter(q=>P.fills[fp.p.id][q]).length;plink(done/keysOf(fp.p).length);
  if(e){const r=fp.c.getBoundingClientRect();sparkle(bot,(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*300/r.height,cur.c)}
  if(!fp.done&&keysOf(fp.p).every(q=>P.fills[fp.p.id][q])){fp.done=true;fp.onDone()}
}


// =============== masal modu ===============
const tpic=id=>TPICS.find(p=>p.id===id)||byId(id);
const WTR={hello:'merhaba',red:'kırmızı','candy house':'şeker ev',rabbit:'tavşan'};
const wordTr=w=>WTR[w]||((TPICS.concat(PICS)).find(p=>p.en===w)||{}).tr||'';
const tFill=p=>Object.assign(defaultFill(p),NAT[p.id]||{});
let tl=null;
const TCOL=['#ff8a65','#4fc3f7','#81c784','#ba68c8','#ffb74d','#f06292','#4db6ac','#9575cd'];
const tCol=t=>{const v=VALUES.find(y=>y.id===(t.vals||[])[0]);return v?v.color:TCOL[[...t.id].reduce((s,c)=>s+c.charCodeAt(0),0)%TCOL.length]};
const tLen=t=>t.scenes.length+(t.ends?t.ends[0].scenes.length:0),tMin=t=>Math.max(2,Math.round(tLen(t)*1.2));
const PLAY_I='<svg width="20" height="20" viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>',BRUSH_I='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4l6 6-8.5 8.5a3 3 0 0 1-2.1.9H5v-4.4a3 3 0 0 1 .9-2.1z"/><path d="M12.5 5.5l6 6"/></svg>';
function taleCard(t,later){const done=(P.talesDone||[]).includes(t.id);
  return `<button data-tale="${t.id}" class="tp${later?' later':''}${done?' done':''}" style="--tc:${tCol(t)}"><span class="tp-c">${svgOf(tpic(t.cover))}${done?'<em class="tp-ok" aria-label="okundu">✓</em>':''}${t.ends?'<em class="tp-b">Sonu sende</em>':''}${later?`<em class="tp-b">${t.age}+ yaş</em>`:''}</span><b>${esc(t.title)}</b><small>${tMin(t)} dk · ${t.age}+ yaş</small></button>`}
function taleHero(t){const vals=(t.vals||[]).map(v=>{const x=VALUES.find(y=>y.id===v);return x?`<i>${esc(x.tr)}</i>`:''}).join('');
  return `<div class="thero" style="--tc:${tCol(t)}"><span class="th-c" data-tale="${t.id}">${svgOf(tpic(t.cover))}</span><div class="th-t"><small>Bugünün masalı</small><b>${esc(t.title)}</b><span class="th-en" lang="en">${esc(t.en)}</span><span class="th-m">${vals}<i>${tMin(t)} dk</i></span><div class="th-b"><button class="btn big" data-tale-go="${t.id}" data-tm="listen">${PLAY_I} Dinle</button><button class="btn" data-tale-go="${t.id}" data-tm="paint">${BRUSH_I} Boyayarak oku</button></div></div></div>`}
function renderTales(){P.talesDone=P.talesDone||[];renderBoboStrip();try{renderPtShelf()}catch(e){}const c=P.tcat||'all',a=age();
  $('taleCats').innerHTML=TCAT.map(x=>{const n=TALES.filter(t=>(x.id==='all'||t.cat===x.id)&&!isLocked(t)).length;return `<button data-tc="${x.id}"${x.id===c?' class="sel"':''}>${x.tr}<small>${n}</small></button>`}).join('');
  const L=TALES.filter(t=>(c==='all'||t.cat===c)&&!isLocked(t)),ord=(x,y)=>((P.talesDone.includes(x.id)?1:0)-(P.talesDone.includes(y.id)?1:0))||(y.age-x.age),mine=L.filter(t=>t.age<=a).sort(ord),later=L.filter(t=>t.age>a);
  const hero=c==='all'?nextTale(null):null,nd=mine.filter(t=>!P.talesDone.includes(t.id)).length;
  let h=hero?taleHero(hero):'';
  if(c==='all'){h+=TCAT.filter(x=>x.id!=='all').map(x=>{const S=mine.filter(t=>t.cat===x.id);return S.length?`<h3 class="tsh">${x.tr}<small>${S.length} masal</small></h3><div class="tshelf">${S.map(t=>taleCard(t,false)).join('')}</div>`:''}).join('')}
  else h+=`<h3 class="tsh">${TCAT.find(x=>x.id===c).tr}<small>${nd?nd+' yeni':'hepsini okudun'}</small></h3><div class="tgrid">${mine.map(t=>taleCard(t,false)).join('')}</div>`;
  if(later.length&&!(a<=3&&ageBand()==='mini'))h+=`<h3 class="tsh">Biraz büyüyünce<small>daha uzun masallar</small></h3><div class="tshelf">${later.map(t=>taleCard(t,true)).join('')}</div>`;
  $('taleList').innerHTML=h;
  $('taleList').querySelectorAll('[data-tale]').forEach(b=>paintWith(b.classList.contains('th-c')?b:b.querySelector('.tp-c'),tFill(tpic(TALES.find(t=>t.id===b.dataset.tale).cover))));
  try{AgeFit.arrange($('taAll')||$('tales'),layOf('tales',ageBand()))}catch(e){}
}
$('taleCats').addEventListener('click',e=>{const b=e.target.closest('[data-tc]');if(!b)return;SFX.tap();P.tcat=b.dataset.tc;save();renderTales()});
function nextTale(cur){const a=age(),pool=TALES.filter(t=>t.age<=a&&t!==cur).sort((x,y)=>y.age-x.age);return pool.find(t=>!(P.talesDone||[]).includes(t.id))||pool[0]}
$('taleList').addEventListener('click',e=>{const g=e.target.closest('[data-tale-go]');if(g){SFX.tap();openTale(g.dataset.taleGo,g.dataset.tm);return}const b=e.target.closest('[data-tale]');if(!b)return;SFX.tap();const t=TALES.find(x=>x.id===b.dataset.tale);if(t.age>age())toast(`Bu masal ${t.age}+ yaş için; birlikte dinleyebilirsiniz`);openTale(t.id)});
$('tlPal').innerHTML=PAL.map((c,i)=>`<button style="background:${c.c}" data-i="${i}" aria-label="${c.en}"></button>`).join('');
$('tlPal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=PAL[+b.dataset.i];$('tlPal').querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));sayColor(cur)});
function openTale(id,mode){const t=TALL().find(x=>x.id===id);tl={t,i:0,ended:false,mode:mode||(t.ser?'paint':''),auto:true,list:t.scenes.map((s,i)=>({s,k:String(i)}))};show('tale');$('tlTitle').innerHTML=`${t.title}<small>${t.en}</small>`;
  $('tale').classList.remove('covered');if(tl.mode){$('tlCover').hidden=true;taleScene();return}
  const vals=(t.vals||[]).map(v=>{const x=VALUES.find(y=>y.id===v);return x?`<i style="--vc:${x.color}">${esc(x.tr)}</i>`:''}).join('');
  $('tlCover').hidden=false;$('tale').classList.add('covered');
  $('tlCover').innerHTML=`<div class="tcv" style="--tc:${tCol(t)}"><span class="tcv-c">${svgOf(tpic(t.cover))}</span><b>${esc(t.title)}</b><span class="tcv-en" lang="en">${esc(t.en)}</span><span class="tcv-m">${vals}<i>${tMin(t)} dk · ${tLen(t)} sahne</i>${t.ends?'<i>Sonunu sen seç</i>':''}</span>${t.lesson?`<p>${esc(t.lesson)}</p>`:''}<div class="tcv-b"><button class="btn big" data-tm="listen">${PLAY_I} Dinle</button><button class="btn" data-tm="paint">${BRUSH_I} Boyayarak oku</button></div><small>Dinle: resimler renkli, masal kendiliğinden ilerler. Boyayarak oku: her sahneyi sen boyarsın.</small></div>`;
  paintWith($('tlCover').querySelector('.tcv-c'),tFill(tpic(t.cover)));setTimeout(()=>{if(scr==='tale'&&!tl.mode)sayTr(t.title)},300)}
$('tlCover').addEventListener('click',e=>{const b=e.target.closest('[data-tm]');if(!b||!tl)return;SFX.tap();tl.mode=b.dataset.tm;$('tlCover').hidden=true;$('tale').classList.remove('covered');taleScene()});
const SEA_P=['fish','whale','dolphin','octopus','crab','starfish','jellyfish','seahorse','ship','boat','sailboat','submarine','shell','sandcastle','captain','diver','canoe','bucket','palm'],NIGHT_P=['moon','star','planet','rocket','comet','ufo','earth','astronaut','fireworks','owl','bed'],SNOW_P=['snowflake','snowman','penguin','cocoa','coat','scarf','gloves','pinetree'],HOME_P=['house','pot','soap','blocks','baby','mom','dad','grandma','grandpa','table','chair','bathtub','teddy','cake','candles','gift','apple','bread','soup','hoca','pinocchio','shoe','girl','boy','doll','book'];
const sceneBg=id=>SEA_P.includes(id)?'sea':NIGHT_P.includes(id)?'night':SNOW_P.includes(id)?'snow':HOME_P.includes(id)?'home':'meadow';
function bgSvg(k){const cl=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".92"><ellipse cx="0" cy="0" rx="34" ry="16"/><ellipse cx="22" cy="-10" rx="22" ry="18"/><ellipse cx="-16" cy="-6" rx="18" ry="14"/></g>`;
  const B={meadow:`<rect width="400" height="300" fill="url(#gsk)"/><circle cx="340" cy="56" r="30" fill="#ffe082"/><circle cx="340" cy="56" r="44" fill="#ffe082" opacity=".3"/>${cl(80,60,1)}${cl(230,40,.8)}<path d="M0 220Q90 170 200 210T400 200V300H0Z" fill="#a5d6a7"/><path d="M0 250Q120 215 240 245T400 235V300H0Z" fill="#81c784"/>`,
   sea:`<rect width="400" height="300" fill="url(#gsk)"/><circle cx="60" cy="56" r="28" fill="#ffe082"/>${cl(260,50,.9)}<path d="M0 200Q50 188 100 200T200 200T300 200T400 200V300H0Z" fill="#4fc3f7"/><path d="M0 230Q50 218 100 230T200 230T300 230T400 230V300H0Z" fill="#29b6f6"/><path d="M0 262Q60 252 120 262T240 262T400 260V300H0Z" fill="#ffe0b2"/>`,
   night:`<rect width="400" height="300" fill="url(#gnt)"/><circle cx="320" cy="60" r="26" fill="#fff9c4"/><circle cx="332" cy="52" r="24" fill="#283593"/>${[[40,40],[110,80],[180,30],[250,90],[380,120],[70,130],[220,60]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#fff"/>`).join('')}<path d="M0 230Q100 190 220 225T400 215V300H0Z" fill="#3949ab"/><path d="M0 260Q120 230 260 255T400 250V300H0Z" fill="#303f9f"/>`,
   snow:`<rect width="400" height="300" fill="url(#gsn)"/>${cl(90,60,.9)}${cl(300,46,.8)}${[[30,90],[120,140],[200,100],[280,150],[360,90],[60,170],[330,180]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#fff"/>`).join('')}<path d="M0 220Q100 180 210 215T400 205V300H0Z" fill="#fff"/><path d="M0 255Q130 225 250 250T400 245V300H0Z" fill="#e3f2fd"/>`,
   home:`<rect width="400" height="300" fill="#ffe8cc"/><rect x="0" y="0" width="400" height="230" fill="#fff1dc"/><g fill="#ffd9a8">${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${i*52+10}" y="0" width="20" height="230" opacity=".35"/>`).join('')}</g><rect x="270" y="40" width="90" height="80" rx="8" fill="#b3e5fc" stroke="#c58b4e" stroke-width="8"/><path d="M315 40v80M270 80h90" stroke="#c58b4e" stroke-width="5"/><rect y="230" width="400" height="70" fill="#d7a26a"/><path d="M0 230h400" stroke="#b9803f" stroke-width="5"/>`};
  return `<svg class="tbg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="gsk" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#e6f7ff"/></linearGradient><linearGradient id="gnt" x2="0" y2="1"><stop offset="0" stop-color="#1a237e"/><stop offset="1" stop-color="#5c6bc0"/></linearGradient><linearGradient id="gsn" x2="0" y2="1"><stop offset="0" stop-color="#b3d4f5"/><stop offset="1" stop-color="#eef6ff"/></linearGradient></defs>${B[k]||B.meadow}</svg>`}
const narKey=(tid,k)=>`nar|${tid}|${k}`;
async function narrateScene(sc,k){const tok=++tl.tok;let r=null;try{r=await DB.get(narKey(tl.t.id,k))}catch(e){}
  if(tok!==tl.tok||scr!=='tale')return;
  $('tlBadge').hidden=!r;
  const it=tl.list[tl.i],done=()=>{if(tok!==tl.tok||scr!=='tale'||tl.mode!=='listen'||!tl.auto||tl.list[tl.i]!==it)return;setTimeout(()=>{if(tok===tl.tok&&scr==='tale'&&tl.auto&&tl.list[tl.i]===it&&!$('tlNext').hidden&&$('tlQ').hidden)$('tlNext').click()},1800)};
  if(r){stopSpeech();await playBlob(r);if(tok===tl.tok&&scr==='tale'&&VS.mode!=='tr')setTimeout(()=>readAlong(sc,{end:done}),250);else done()}
  else if(VS.mode==='en')readAlong(sc,{end:done});else sayTr(sc.n,{end:()=>{if(tok===tl.tok&&scr==='tale')readAlong(sc,{end:done})}})}
$('tlPrev').onclick=()=>{if(!tl||tl.i<1)return;SFX.tap();tl.tok++;stopRec();tl.i--;taleScene();window.scrollTo(0,0)};
$('tlAuto').onclick=()=>{if(!tl)return;tl.auto=!tl.auto;SFX.tap();$('tlAuto').classList.toggle('off',!tl.auto);$('tlAuto').setAttribute('aria-pressed',tl.auto);toast(tl.auto?'Masal kendiliğinden ilerleyecek':'Sayfayı sen çevireceksin')};
function taleScene(){
  const {t,i}=tl,it=tl.list[i],sc=it.s,p=tpic(sc.p),pp=Object.assign({},p,{id:'tl_'+t.id+'_'+it.k});P.fills[pp.id]={};tl.pp=pp;tl.colored=false;tl.tok=(tl.tok||0);
  const total=tl.list.length+(t.ends&&!tl.ended?t.ends[0].scenes.length:0);
  $('tlDots').innerHTML=Array.from({length:total},(_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('');
  const listen=tl.mode==='listen';$('tlStage').className='vis tstage scene bg-'+sceneBg(sc.p)+(listen?' live':'');
  const sd=sc.side||[];$('tlStage').innerHTML=bgSvg(sceneBg(sc.p))+sd.slice(0,1).map(id=>`<div class="side sl" data-s="${id}">${svgOf(tpic(id))}</div>`).join('')+`<div class="main" id="tlMain"></div>`+sd.slice(1,2).map(id=>`<div class="side sr" data-s="${id}">${svgOf(tpic(id))}</div>`).join('');
  $('tlStage').querySelectorAll('.side').forEach(d=>paintWith(d,tFill(tpic(d.dataset.s))));
  const w=sc.w,wt=wordTr(w);
  const gs=t.ser&&i===0&&boSt().guess[t.id];
  $('tlNarr').innerHTML=`<span class="nbadge" id="tlBadge" hidden><svg class="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg> Anne/baba sesiyle</span>${gs?`<span class="guess">Dünkü tahminin: “${esc(gs)}”. Bakalım!</span>`:''}<p>${esc(sc.n)}</p><div class="en"><span class="kws" lang="en">${sc.en.split(' ').map(w=>`<span class="kw">${esc(w)}</span>`).join(' ')}</span><button id="tlEn" aria-label="İngilizcesini dinle"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/></svg></button><button class="btn sm" id="tlYou">Sen oku</button></div><span class="w">Yeni kelime: <b>${esc(w)}</b>${wt?' = '+esc(wt):''}${PRON[w]?' · okunuşu: '+esc(PRON[w]):''}</span>`;
  $('tlEn').onclick=()=>{stopRec();readAlong(sc)};
  $('tlQ').hidden=true;$('tlQ').innerHTML='';$('tlNext').hidden=true;$('tlPal').hidden=false;$('tlHint').textContent='Şimdi resmi boya! Boyayınca masal devam edecek.';$('tlSkip').hidden=false;
  if(!$('tlPal').querySelector('.sel')){const b=$('tlPal').querySelector(`[data-i="${PAL.indexOf(cur)}"]`)||$('tlPal').firstChild;b.classList.add('sel')}
  const host=$('tlMain');$('tlPrev').hidden=!(listen&&i>0);$('tlAuto').hidden=!listen;$('tlAuto').classList.toggle('off',!tl.auto);
  if(listen){$('tlPal').hidden=true;$('tlSkip').hidden=true;$('tlHint').textContent='';host.innerHTML=svgOf(p);paintWith(host,tFill(p));tl.colored=true;host.onclick=null;const id=(PICS.find(x=>x.en===sc.w)||{}).id;if(id)learn(id);sceneGo(sc)}
  else if(paintMode()==='tap'){host.innerHTML=svgOf(pp);paintWith(host,{});host.onclick=e=>{const r=e.target.closest('.r');if(!r||tl.colored)return;r.setAttribute('fill',cur.c);P.fills[pp.id][r.dataset.k]=cur.c;SFX.paint();juice(e,cur.c);const svg=host.querySelector('svg');const [x,y]=svgPt(svg,e);sparkle(svg,x,y,cur.c);if(keysOf(pp).every(k=>P.fills[pp.id][k]))sceneColored()}}
  else{host.onclick=null;setupFinger(host,pp,sceneColored)}
  setTimeout(()=>{if(scr==='tale'&&tl.list[tl.i]===it)narrateScene(sc,it.k)},350);
}
const skipFree=()=>P.skipPaint==='free';
$('tlSkip').onclick=()=>{if(tl.colored)return;SFX.tap();const it=tl.list[tl.i],go=()=>{if(tl.list[tl.i]===it)sceneColored(true)};
  if(skipFree())go();else{stopRec();openGate(go,'Çocuk bu resmi boyamadan masala devam etmek istiyor. Onaylıyorsanız soruyu yanıtlayın. (Ayarlar → Oyun bölümünden çocuğun serbestçe geçmesine izin verebilirsiniz.)')}};
$('tlReplay').onclick=()=>{const it=tl.list[tl.i];if(it)narrateScene(it.s,it.k)};
function sceneColored(skip){
  if(tl.colored)return;tl.colored=true;$('tlSkip').hidden=true;const sc=tl.list[tl.i].s;if(skip===true){$('tlPal').hidden=true;$('tlHint').textContent='';sceneGo(sc);return}$('tlMain').classList.add('ok');setTimeout(()=>{const m=$('tlMain');if(m)m.classList.remove('ok')},1200);
  SFX.ok();$('tlPal').hidden=true;$('tlHint').textContent='';const id=(PICS.find(p=>p.en===sc.w)||{}).id;if(id)learn(id);
  setTimeout(()=>{if(!playing)guide('Great coloring!','Harika boyadın!',sc.w)},300);
  sceneGo(sc)}
function sceneGo(sc){
  if(sc.q){const q=sc.q,order=shuf(q.a.map((a,j)=>j));$('tlQ').hidden=false;
    $('tlQ').innerHTML=`<b>${esc(q.t)}</b>${order.map(j=>`<button class="opt" data-j="${j}">${esc(q.a[j])}</button>`).join('')}<p id="tlFb"></p>`;
    setTimeout(()=>{if(!playing)sayTr(q.t+' '+order.map((j,k)=>(k?' ya da ':'')+q.a[j]).join(''))},2600);
    $('tlQ').onclick=e=>{const b=e.target.closest('.opt');if(!b||!$('tlNext').hidden)return;const j=+b.dataset.j;
      if(j===q.ok){b.classList.add('good');$('tlFb').textContent=q.y;SFX.ok();sayTr(q.y);$('tlNext').hidden=false;giveStar()}
      else{b.classList.add('bad');$('tlFb').textContent=q.n;tone(330,0,.25,'sine',.1);sayTr(q.n)}}}
  else $('tlNext').hidden=false;
}
function chooseEnd(){const t=tl.t;$('tlStage').className='vis tstage';$('tlPrev').hidden=true;$('tlPal').hidden=true;$('tlSkip').hidden=true;$('tlHint').textContent='';$('tlNext').hidden=true;
  $('tlStage').innerHTML=t.ends.map((e,j)=>`<div class="side endc" data-j="${j}">${svgOf(tpic(e.scenes[0].p))}</div>`).join('');
  $('tlStage').querySelectorAll('.endc').forEach(d=>paintWith(d,tFill(tpic(t.ends[+d.dataset.j].scenes[0].p))));
  $('tlNarr').innerHTML='<p><b>Masalın sonunu sen seç!</b></p><div class="en">How does the story end? You choose!</div>';
  $('tlQ').hidden=false;$('tlQ').innerHTML=`<b>Sence masal nasıl bitsin?</b>${t.ends.map((e,j)=>`<button class="opt" data-end="${j}">${esc(e.label)}</button>`).join('')}`;
  $('tlQ').onclick=e=>{const b=e.target.closest('[data-end]');if(!b)return;const j=+b.dataset.end;SFX.ok();tl.ended=true;tl.endJ=j;
    t.ends[j].scenes.forEach((s,k)=>tl.list.push({s,k:'e'+j+'_'+k}));taleScene();window.scrollTo(0,0)};
  sayTr('Masalın sonunu sen seç! '+t.ends.map((e,j)=>(j?' ya da ':'')+e.label).join(''));
}
$('tlStage').addEventListener('click',e=>{const d=e.target.closest('.endc');if(d){const b=$('tlQ').querySelector(`[data-end="${d.dataset.j}"]`);if(b)b.click()}});
$('tlNext').onclick=()=>{SFX.tap();tl.tok++;stopRec();tl.i++;if(tl.i<tl.list.length){taleScene();window.scrollTo(0,0);return}if(tl.t.ends&&!tl.ended){chooseEnd();return}finishTale()};
function finishTale(){dayDo('story');day().tl=(day().tl||0)+1;const t=tl.t;
  if(t&&(t.vals||[]).length){vstate();if(P.vtTaleD!==dk()){P.vtTale={};P.vtTaleD=dk()}const kk=t.id;if(!P.vtTale[kk]){P.vtTale[kk]=1;vtAdd('flower',t.vals[0],'tale');setTimeout(()=>toast('İyilik ağacında bir çiçek açtı! 🌸'),1600)}}$('tlStage').className='vis tstage';$('tlPrev').hidden=true;$('tlAuto').hidden=true;if(t.ser)return boboEnd(t);P.talesDone=P.talesDone||[];if(!P.talesDone.includes(t.id))P.talesDone.push(t.id);day().lis++;questDo('art');save();
  $('tlQ').hidden=false;$('tlQ').innerHTML=`<b>Masal bitti!</b><div class="moral">Masalın dersi: ${esc(t.moral)}</div>${(t.vals||[]).length?`<div class="vtags">${t.vals.map(v=>{const x=VALUES.find(y=>y.id===v);return x?`<button class="vtag" data-val="${x.id}" style="--vc:${x.color}">${esc(x.tr)}</button>`:''}).join('')}</div>`:''}`;$('tlNext').hidden=true;if(!t.ser&&(t.scenes||[]).length>=3)$('tlQ').insertAdjacentHTML('beforeend','<div class="tools"><button class="btn big" id="tlRecall">Masalı hatırla ▸</button></div>');
  {const nt=nextTale(t);$('tlQ').insertAdjacentHTML('beforeend',`<div class="tools"><button class="btn" data-tl-act="list">Masal listesi</button>${nt?`<button class="btn big" data-tl-next="${nt.id}">Sıradaki masal ▸<small style="display:block;font-size:12px">${esc(nt.title)}</small></button>`:''}</div>`)}
  $('tlQ').onclick=e=>{const b=e.target.closest('[data-val]');if(b){SFX.tap();openValue(b.dataset.val);return}const n=e.target.closest('[data-tl-next]');if(n){SFX.tap();tl.skipWin=true;openTale(n.dataset.tlNext);return}if(e.target.closest('[data-tl-act]')){SFX.tap();tl.skipWin=true;show('tales')}};
  const L=tl.list.slice(-4);
  $('tlStage').innerHTML=L.map((it,i)=>`<div class="side" data-i="${i}">${svgOf(tpic(it.s.p))}</div>`).join('');
  $('tlStage').querySelectorAll('.side').forEach(d=>{const it=L[+d.dataset.i];paintWith(d,P.fills['tl_'+t.id+'_'+it.k]||tFill(tpic(it.s.p)))});
  pic=PICS.find(p=>tl.list.some(it=>it.s.p===p.id))||PICS[0];
  let fired=false;const T0=tl;const go=()=>{if(fired)return;fired=true;if(scr==='tale'&&tl===T0&&!T0.skipWin)win({stay:true})};sayTr('Masal bitti! Masalın dersi: '+t.moral,{end:go});setTimeout(go,9000);
}

// =============== masalları kendi sesinle oku ===============
let narT=null;
function renderNarrate(){
  if(!narT){$('nrTitle').textContent='Masalları kendi sesinle oku';$('nrList').innerHTML=TALL().map(t=>`<button class="btn sm nrt" data-nt="${t.id}">${esc(t.title)}</button>`).join('');$('nrScenes').innerHTML='';$('nrBack').hidden=true;return}
  const t=TALL().find(x=>x.id===narT);$('nrTitle').textContent=t.title;$('nrList').innerHTML='';$('nrBack').hidden=false;
  const rows=t.scenes.map((s,i)=>({s,k:String(i),lab:(i+1)+'. sahne'}));(t.ends||[]).forEach((e,j)=>e.scenes.forEach((s,k)=>rows.push({s,k:'e'+j+'_'+k,lab:'Son: '+e.label})));
  DB.keys().catch(()=>[]).then(keys=>{
    $('nrScenes').innerHTML=rows.map(r=>{const has=keys.includes(narKey(t.id,r.k));return `<div class="nrow" data-k="${r.k}"><small>${esc(r.lab)}</small><p>${esc(r.s.n)}</p><div class="tools" style="justify-content:flex-start;margin-top:6px"><button class="btn sm" data-na="rec">● Kaydet</button>${has?'<button class="btn sm" data-na="play">▶ Dinle</button><button class="btn sm" data-na="del">Sil</button>':''}${has?'<span class="ok small">✓ kayıtlı</span>':''}</div></div>`}).join('')});
}
$('nrList').addEventListener('click',e=>{const b=e.target.closest('[data-nt]');if(b){narT=b.dataset.nt;renderNarrate()}});
$('nrBack').onclick=()=>{stopRec();narT=null;renderNarrate()};
$('nrScenes').addEventListener('click',async e=>{const b=e.target.closest('[data-na]');if(!b)return;const k=b.closest('.nrow').dataset.k,key=narKey(narT,k);
  if(b.dataset.na==='play'){playBlob(await DB.get(key));return}
  if(b.dataset.na==='del'){await DB.del(key).catch(()=>{});renderNarrate();return}
  if(recState){stopRec();return}
  if(!navigator.mediaDevices||!window.MediaRecorder){$('nrErr').textContent='Bu cihaz ses kaydını desteklemiyor.';return}
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(err){$('nrErr').textContent=noFiles?'Mikrofon bu tarayıcıda kapalı; Umi dinlemeden devam eder.':'Mikrofon izni verilmedi.';return}
  const mr=new MediaRecorder(stream),chunks=[];recState={mr,stream};b.textContent='■ Bitir';b.classList.add('live');$('nrErr').textContent='Kaydediliyor… Metni okuyun, bitince "Bitir"e basın (en fazla 40 sn).';
  mr.ondataavailable=ev=>{if(ev.data.size)chunks.push(ev.data)};
  mr.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());recState=null;const blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'});
    if(blob.size<500){$('nrErr').textContent='Ses alınamadı, tekrar deneyin.';renderNarrate();return}
    try{await DB.put(key,{blob,t:Date.now()});$('nrErr').textContent='Kaydedildi ✓ Masal artık bu sahnede sizin sesinizle anlatılacak.';SFX.ok()}catch(err){$('nrErr').textContent='Kayıt saklanamadı.'}renderNarrate()};
  mr.start();setTimeout(()=>{if(mr.state==='recording')mr.stop()},40000);
});

// =============== değerler eğitimi ===============
const valOf=id=>VALUES.find(v=>v.id===id);
const weekVal=()=>{const d=new Date(),n=Math.floor((d-new Date(d.getFullYear(),0,1))/864e5/7);return VALUES[n%VALUES.length]};
function vstate(){P.vl=P.vl||{};P.vf=P.vf||{};P.vfd=P.vfd||{};P.feel=P.feel||{};Agac.migrate(P);return P}
// İyilik Ağacı'na yeni öğe (agac.js): değerler köşesine dönünce yumuşakça açılır
function vtAdd(k,v,src,t){vstate();Agac.add(P,{k,v,src,d:dk(),t});if(k==='leaf')stkGet('acorn_sprout');save();boboCheer(src==='calm'?'breathing_calm':'celebrate_dance')}
const LEAF_I='<svg class="ico" width="18" height="18" viewBox="0 0 24 24"><path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z" fill="#43a047"/><path d="M5 19L14 10" stroke="#1b5e20" stroke-width="2" stroke-linecap="round"/></svg>',APPLE_I='<svg class="ico" width="18" height="18" viewBox="0 0 24 24"><path d="M12 7c-3-2-8-1-8 5 0 5 3 9 5 9 1 0 2-.6 3-.6s2 .6 3 .6c2 0 5-4 5-9 0-6-5-7-8-5z" fill="#e53935"/><path d="M12 7c0-2 1-4 3-5" stroke="#5d4037" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M13 5c2-1 4 0 4 0s-1 2-4 1" fill="#43a047"/></svg>';
function treeSVG(leaves,fruits,overlay){const st=leaves+fruits*2,g=Math.min(1,.55+st*.03),th0=90*g,cy=282-th0-48-20*g,r=seeded('tree2'),pts=[];for(let i=0;i<70;i++){const a=r()*Math.PI*2,d=Math.sqrt(r())*.9;pts.push([150+Math.cos(a)*d*100*g,cy+Math.sin(a)*d*66*g])}
  const blob=(x,y,rr,c)=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="${c}"/>`;
  const canopy=[[150,cy-30*g,58],[100,cy+4*g,50],[200,cy+4*g,50],[125,cy-44*g,40],[178,cy-40*g,44],[150,cy+20*g,54]].map(([x,y,rr])=>[150+(x-150)*g,y,rr*g]);
  const dark=canopy.map(([x,y,rr])=>blob(x.toFixed(1),(y+6).toFixed(1),rr.toFixed(1),'#2e7d32')).join(''),light=canopy.map(([x,y,rr])=>blob(x.toFixed(1),y.toFixed(1),rr.toFixed(1),'#66bb6a')).join(''),hi=canopy.slice(0,3).map(([x,y,rr])=>blob((x-rr*.3).toFixed(1),(y-rr*.35).toFixed(1),(rr*.42).toFixed(1),'#a5d6a7')).join('');
  const lv=pts.slice(0,Math.min(leaves,40)).map(([x,y],i)=>`<path d="M${x.toFixed(1)} ${y.toFixed(1)}c5-7 13-7 16-5-3 7-11 9-16 5z" fill="${['#c5e1a5','#8bc34a','#aed581','#dcedc8'][i%4]}" stroke="#33691e" stroke-width="1.2"/>`).join('');
  const fr=pts.slice(40).concat(pts.slice(0,40).reverse()).slice(0,Math.min(fruits,20)).map(([x,y])=>`<g transform="translate(${(x+2).toFixed(1)} ${(y+4).toFixed(1)})"><circle r="8" fill="#e53935" stroke="#8e0000" stroke-width="1.6"/><circle cx="-3" cy="-3" r="2.4" fill="#fff" opacity=".6"/><path d="M0-8v-4" stroke="#5d4037" stroke-width="2"/></g>`).join('');
  const th=(90*g).toFixed(1);
  return `<svg viewBox="0 0 300 300" class="vtree"><defs><radialGradient id="vtg" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#e8f5e9"/><stop offset="1" stop-color="#c8e6c9" stop-opacity="0"/></radialGradient></defs><circle cx="150" cy="140" r="140" fill="url(#vtg)"/><ellipse cx="150" cy="282" rx="120" ry="13" fill="#a5d6a7"/><ellipse cx="150" cy="280" rx="70" ry="8" fill="#81c784"/>
  <path d="M138 282c5-30 4-${th} 2-${(+th+48).toFixed(1)}h22c-2 ${(+th*.5).toFixed(1)}-3 ${(+th+10).toFixed(1)} 2 ${(+th+48).toFixed(1)}z" fill="#8d6e63" stroke="#4e342e" stroke-width="3" stroke-linejoin="round"/><path d="M150 ${(232-th*.6).toFixed(1)}l-30-24M151 ${(246-th*.5).toFixed(1)}l28-22" stroke="#6d4c41" stroke-width="7" stroke-linecap="round"/>
  ${dark}${light}${hi}${overlay!=null?overlay:lv+fr}${st?'':'<text x="150" y="40" text-anchor="middle" font-size="15" font-weight="700" fill="#1b5e20">İlk yaprağını kazan!</text>'}</svg>`}
function renderValues(){vstate();terraMove(false);setTimeout(renderTerrarium,0);const L=Object.keys(P.vl).length,F=Object.values(P.vf).reduce((a,b)=>a+b,0),wv=weekVal(),wn=wv.scen.filter((_,i)=>P.vl[wv.id+'_'+i]).length;
  {const VT=P.vt,G=Agac.geo(VT),from=reducedMotion()?VT.length:Math.min(P.vtSeen==null?VT.length:P.vtSeen,VT.length),fresh=VT.length-from,n=k=>Agac.count(VT,k);
   $('vTree').innerHTML=`<div class="vt-wrap" id="vtWrap">${window.BDS_CALM_PACK06?tree06(VT,from):treeSVG(G.leaves,G.fruits,Agac.layer(VT,{from,color:v=>v==='calm'?'#80deea':(valOf(v)||{}).color}))}<div class="vt-badge" id="vtBadge" hidden></div></div><div class="vt-s"><span>${LEAF_I}<b>${n('leaf')}</b> yaprak</span><span>${APPLE_I}<b>${n('fruit')}</b> meyve</span><span><i aria-hidden="true">🌸</i><b>${n('flower')}</b> çiçek</span><span><i aria-hidden="true">🐦</i><b>${n('bird')}</b> kuş</span></div><p class="small vt-h">"Ne yapardın?" sorularıyla yaprak, evdeki iyiliklerle meyve, değer masallarıyla çiçek, ekran dışı görevlerle kuş gelir. Ağaçtakilere dokun!</p>`;
   if(P.vtSeen!==VT.length){P.vtSeen=VT.length;save()}
   if(fresh>0){for(let i=0;i<Math.min(fresh,6);i++)setTimeout(()=>{try{SFX.pop()}catch(e){}},400+i*450);setTimeout(()=>{if(scr==='values')guide('Look! Your tree is growing!','Bak! İyilik ağacın büyüyor!')},600)}}
  $('vWeekV').innerHTML=`<div class="vhero" style="--vc:${wv.color}"><span class="vh-i">${svgOf(tpic(wv.icon))}</span><div class="vh-t"><small>Haftanın değeri</small><b>${esc(wv.tr)}</b><span lang="en">“${esc(wv.phrase.en)}”</span><span class="vh-p">${wv.scen.map((_,i)=>`<i class="${P.vl[wv.id+'_'+i]?'on':''}"></i>`).join('')}<em>${wn}/${wv.scen.length} görev</em></span><button class="btn big" data-val="${wv.id}">Başla ▸</button></div></div>`;
  $('vWeekV').querySelectorAll('.vh-i').forEach(d=>paintWith(d,tFill(tpic(wv.icon))));
  const fc=document.querySelector('#values .vcorner');if(fc&&!fc.dataset.v2){fc.dataset.v2=1;fc.innerHTML=`<button class="vcbtn vc-f" data-go="feel"><span class="vc-i">${faceSVG(FEELS[0])}</span><b>Duygular köşesi</b><i lang="en">How do you feel?</i></button><button class="vcbtn vc-c" id="fCalmLink" data-go="calm"><span class="vc-i">${svgOf(byId('balloon')||PICS[0])}</span><b>Balon nefesi</b><i lang="en">Calm down</i></button>`;paintC(fc.querySelector('.vc-c .vc-i'),byId('balloon')||PICS[0])}
  $('vGroups').innerHTML=VGROUPS.map(g=>`<h3 class="vgh">${esc(g.tr)}<small>${esc(g.d)}</small></h3><div class="vgrid">${VALUES.filter(v=>v.g===g.id).map(v=>{const n=v.scen.filter((_,i)=>P.vl[v.id+'_'+i]).length;return `<button class="vcard${n===v.scen.length?' full':''}" data-val="${v.id}" style="--vc:${v.color}"><span class="vi" data-ic="${v.icon}">${svgOf(tpic(v.icon))}</span><b>${esc(v.tr)}</b><i lang="en">${esc(v.en)}</i><span class="vc-p">${v.scen.map((_,i)=>`<em class="${P.vl[v.id+'_'+i]?'on':''}"></em>`).join('')}${P.vf[v.id]?`<u>${APPLE_I}${P.vf[v.id]}</u>`:''}</span></button>`}).join('')}</div>`).join('');
  $('vGroups').querySelectorAll('.vi').forEach(d=>paintWith(d,tFill(tpic(d.dataset.ic))));
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-val]');if(b&&!b.closest('#tlQ')){SFX.tap();openValue(b.dataset.val)}});
let curVal=null;
function openValue(id){curVal=valOf(id);if(!curVal)return;show('value');renderValue()}
function renderValue(){const v=curVal;vstate();
  $('vlTitle').innerHTML=`${esc(v.tr)}<small>${esc(v.en)}</small>`;
  const tales=TALES.filter(t=>(t.vals||[]).includes(v.id));
  const done=!!P.vfd[dk()+'|'+v.id],M=prof()||{};
  $('vlBody').innerHTML=`<div class="vhero vh2" style="--vc:${v.color}"><span class="vh-i">${svgOf(tpic(v.icon))}</span><div class="vh-t"><p>${esc(v.desc)}</p><div class="vh-say"><span><small>İngilizce söyleyelim</small><b lang="en">${esc(v.phrase.en)}</b><i>${esc(v.phrase.tr)}</i></span><button class="round" id="vlSay" aria-label="Dinle"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8"/></svg></button></div></div></div>
  <h3 class="vstep"><em>1</em>Ne yapardın?</h3>${v.scen.map((s,i)=>{const ok=P.vl[v.id+'_'+i];const ord=seeded(v.id+i)()<.5?[0,1]:[1,0];return `<div class="card vsc${ok?' solved':''}" data-si="${i}"><div class="vsrow"><span class="vi sm" data-ic="${s.pic}">${svgOf(tpic(s.pic))}</span><p>${esc(s.t)}</p></div><div class="vopts">${ord.map((j,k)=>`<button class="opt${ok&&j===s.ok?' good':''}" data-j="${j}"><em>${'AB'[k]}</em><span>${esc(s.a[j])}</span></button>`).join('')}</div><div class="fb">${ok?`<span class="fb-av" data-av="1"></span><p>${LEAF_I} ${esc(s.y)}</p>`:''}</div></div>`}).join('')}
  ${tales.length?`<h3 class="vstep"><em>2</em>Masalını dinle</h3><div class="tshelf vtales">${tales.map(t=>taleCard(t,t.age>age())).join('')}</div>`:''}
  <h3 class="vstep"><em>${tales.length?3:2}</em>Evde yapalım</h3><div class="card vtask${done?' done':''}" style="--vc:${v.color}"><span class="vt-st">${done?APPLE_I:'<svg width="34" height="34" viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.7-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.3l7.1-.7z" fill="#ffca28" stroke="#f57f17" stroke-width="1.2" stroke-linejoin="round"/></svg>'}</span><div><small>Bugünün görevi</small><p>${esc(v.task.t)}</p><p class="small" lang="en">${esc(v.task.en)}</p></div><button class="btn big" id="vlDone" ${done?'disabled':''}>${done?'Bugün yaptık ✓':'Yaptık ✓'}</button></div>
  <details class="card vpar"><summary>Ebeveyne not</summary><p>${esc(v.parent)}</p></details>`;
  $('vlBody').querySelectorAll('.vi').forEach(d=>paintWith(d,tFill(tpic(d.dataset.ic||v.icon))));
  $('vlBody').querySelectorAll('.vh-i').forEach(d=>paintWith(d,tFill(tpic(v.icon))));
  $('vlBody').querySelectorAll('.vtales [data-tale]').forEach(b=>paintWith(b.querySelector('.tp-c'),tFill(tpic(TALES.find(t=>t.id===b.dataset.tale).cover))));
  $('vlBody').querySelectorAll('.fb-av').forEach(el=>setAv(el,M.m||M.av));
  $('vlSay').onclick=()=>say(v.phrase.en);
  $('vlDone').onclick=()=>{if(P.vfd[dk()+'|'+v.id])return;P.vfd[dk()+'|'+v.id]=1;vstate();P.vf[v.id]=(P.vf[v.id]||0)+1;vtAdd('fruit',v.id,'home');giveStar();questDo('art');boboEv('value');dayDo('story');save();SFX.win();toast('İyilik ağacına bir meyve eklendi! +1 yıldız');renderValue()};
  setTimeout(()=>{if(scr==='value')guide(v.phrase.en,v.tr+'. '+v.desc,'')},300);
}
$('vlBody').addEventListener('click',e=>{const to=e.target.closest('[data-tale-open],.vtales [data-tale]');if(to){SFX.tap();openTale(to.dataset.taleOpen||to.dataset.tale);return}
  const b=e.target.closest('.vsc .opt');if(!b)return;const card=b.closest('.vsc'),i=+card.dataset.si,s=curVal.scen[i],j=+b.dataset.j,fb=card.querySelector('.fb');
  if(card.querySelector('.good'))return;
  if(j===s.ok){b.classList.add('good');card.classList.add('solved');fb.innerHTML=`<span class="fb-av"></span><p>${LEAF_I} ${esc(s.y)}</p>`;{const M=prof()||{};setAv(fb.querySelector('.fb-av'),M.m||M.av)}SFX.ok();sayTr(s.y);const k=curVal.id+'_'+i;if(!P.vl[k]){P.vl[k]=1;vtAdd('leaf',curVal.id,'scen');giveStar();save();toast('İyilik ağacına bir yaprak eklendi!')}}
  else{b.classList.add('bad');fb.innerHTML=`<p class="no">${esc(s.n)}</p>`;tone(330,0,.25,'sine',.1);sayTr(s.n);setTimeout(()=>b.classList.remove('bad'),1500)}});
// duygular köşesi
const FEELS=[{id:'happy',tr:'mutlu',c:'#fdd835',m:'M110 185q40 40 80 0',b:''},{id:'sad',tr:'üzgün',c:'#64b5f6',m:'M110 205q40-35 80 0',b:'<path d="M105 120l30 8M195 120l-30 8" stroke="#333" stroke-width="6" stroke-linecap="round"/><path d="M118 165q-6 14 0 20q6-6 0-20" fill="#1e88e5"/>'},{id:'angry',tr:'kızgın',c:'#ef5350',m:'M115 200h70',b:'<path d="M100 115l38 15M200 115l-38 15" stroke="#333" stroke-width="8" stroke-linecap="round"/>'},{id:'scared',tr:'korkmuş',c:'#ce93d8',m:'M120 195q15-15 30 0t30 0',b:'<path d="M105 112l30-8M195 112l-30-8" stroke="#333" stroke-width="6" stroke-linecap="round"/>'},{id:'surprised',tr:'şaşkın',c:'#ffb74d',m:'',b:'<ellipse cx="150" cy="195" rx="14" ry="20" fill="#5d2b2b"/>'},{id:'sleepy',tr:'uykulu',c:'#90a4ae',m:'M130 195q20 10 40 0',b:'<text x="205" y="95" font-size="34" font-weight="700" fill="#455a64">z</text><text x="228" y="70" font-size="24" font-weight="700" fill="#455a64">z</text>'}];
const faceSVG=f=>{const eyes=f.id==='sleepy'?'<path d="M110 145q15 10 30 0M160 145q15 10 30 0" stroke="#333" stroke-width="6" fill="none" stroke-linecap="round"/>':f.id==='surprised'||f.id==='scared'?'<circle cx="125" cy="145" r="14" fill="#fff" stroke="#333" stroke-width="4"/><circle cx="175" cy="145" r="14" fill="#fff" stroke="#333" stroke-width="4"/><circle cx="125" cy="147" r="6" fill="#333"/><circle cx="175" cy="147" r="6" fill="#333"/>':'<circle cx="125" cy="145" r="9" fill="#333"/><circle cx="175" cy="145" r="9" fill="#333"/>';
  return `<svg viewBox="0 0 300 300"><circle cx="150" cy="155" r="110" fill="${f.c}" stroke="#333" stroke-width="5"/>${eyes}${f.b}${f.m?`<path d="${f.m}" stroke="#333" stroke-width="7" fill="none" stroke-linecap="round"/>`:''}</svg>`};
let feelG=null;
function renderFeel(){feelAfter=null;$('fInv').hidden=true;{const c=$('fCalm');if(c&&!c.dataset.ic){c.dataset.ic=1;c.innerHTML=`<span class="bic">${svgOf(byId('balloon'))}</span>Balon nefesi`;paintWith(c,defaultFill(byId('balloon')))}}vstate();feelG={n:0,target:null};$('fCheck').innerHTML=FEELS.map(f=>`<button class="fface" data-fc="${f.id}">${faceSVG(f)}<b>${f.tr}</b><i>${f.id}</i></button>`).join('');
  const today=P.feel[dk()];$('fToday').textContent=today?`Bugün "${FEELS.find(f=>f.id===today).tr}" hissettin. İstersen değiştirebilirsin.`:'';
  try{renderCompass()}catch(e){}
  $('fGame').innerHTML=`<div class="fprev"><div class="fp-f">${FEELS.slice(0,3).map(f=>faceSVG(f)).join('')}</div><p><b>Doğru yüzü bul!</b><span>6 duyguyu tanı, yıldız kazan.</span></p></div>`;$('fStart').hidden=false}
$('fCheck').addEventListener('click',e=>{const b=e.target.closest('[data-fc]');if(!b)return;const f=FEELS.find(x=>x.id===b.dataset.fc);vstate();P.feel[dk()]=f.id;save();SFX.tap();
  const tip={happy:'Ne güzel! Mutluluğunu kiminle paylaşmak istersin?',sad:'Üzülmek normaldir. Bir büyüğüne sarılıp anlatabilirsin.',angry:'Kızmak normaldir. Hadi balon nefesiyle sakinleşelim mi?',scared:'Korkunca güvendiğin bir büyüğünün yanına gidebilirsin.',surprised:'Vay! Seni ne şaşırttı? Bir büyüğüne anlat.',sleepy:'Uykun gelmiş. Belki biraz dinlenme zamanıdır.'}[f.id];
  if(feelAfter){const b4=feelAfter;feelAfter=null;feelLoopSave(b4,f.id);const ok=['happy','surprised','sleepy'].includes(f.id);
    const t=ok?`Nefes iyi geldi! Önce ${FEELS.find(x=>x.id===b4).tr}, şimdi ${f.tr}.`:'Bazen duygular yavaş geçer, bu normal. Bir büyüğüne sarılıp anlatabilirsin.';
    $('fToday').textContent=t;$('fInv').hidden=true;$('fCalm').classList.remove('pulse');guide(ok?'You feel better!':`I feel ${f.id}.`,t,'');return}
  $('fToday').textContent=tip;$('fCalm').classList.remove('pulse');
  if(FEEL_INV.includes(f.id))feelInvite(f);else{$('fInv').hidden=true;guide(`I feel ${f.id}.`,tip,'')}});
// Duygular → Balon Nefesi köprüsü: üzgün / kızgın / korkmuş seçilince Umi şefkatle belirip 3 balon nefesine davet eder (tek dokunuş);
// nefes bitince "Şimdi nasıl hissediyorsun?" diye geri döner ve önce → sonra ebeveyn özetine yazılır (yargısız, puansız).
const FEEL_INV=['sad','angry','scared'];let feelAfter=null,calmFrom=null;
function feelInvite(f){const v=$('fInv'),av=$('fInvAv');av.innerHTML=boboHtml();paintWith(av,defaultFill(byId('bear')||PICS[0]));
  const lead={sad:'Üzgün olman çok normal.',angry:'Kızmak normaldir.',scared:'Korkunca yanında olurum.'}[f.id];$('fInvT').textContent=`${lead} Birlikte 3 balon nefesi yapalım mı?`;
  v.hidden=false;v.classList.remove('f-in');void v.offsetWidth;v.classList.add('f-in');guide('Shall we take 3 balloon breaths together?',`${lead} Birlikte 3 balon nefesi yapalım mı?`)}
$('fInvGo').onclick=()=>{SFX.tap();calmFrom=P.feel&&P.feel[dk()]||'sad';$('fInv').hidden=true;show('calm');setTimeout(()=>{if(scr==='calm'&&!$('cGo').hidden)$('cGo').click()},500)};
$('cAfter').onclick=()=>{SFX.tap();feelAsk()};
$('fInvNo').onclick=()=>{SFX.tap();$('fInv').hidden=true;guide('OK!','Tamam. İstersen balon nefesi hep burada.')};
function feelLoopSave(b,a){vstate();P.feelLoop=(P.feelLoop||[]).concat({d:dk(),b,a}).slice(-14);save()}
function feelAsk(){const b=calmFrom;calmFrom=null;if(!b)return;$('cAfter').hidden=true;show('feel');feelAfter=b;$('fInv').hidden=true;
  $('fToday').textContent=`Nefesten önce ${FEELS.find(x=>x.id===b).tr} hissediyordun. Şimdi nasılsın?`;guide('How do you feel now?','Şimdi nasıl hissediyorsun?')}
function feelRound(){if(scr!=='feel')return;if(feelG.n>=6){SFX.win();giveStar();save();$('fGame').innerHTML='<p class="big">Bütün duyguları tanıdın! ★</p>';$('fStart').hidden=false;return}
  const opts=shuf(FEELS.slice()).slice(0,3),t=opts[Math.floor(Math.random()*3)];feelG.target=t;
  $('fGame').innerHTML=`<p class="big">${esc(t.tr)} yüzü bul! <small>Find ${t.id}!</small></p><div class="fopts">${opts.map(f=>`<button class="fface" data-fg="${f.id}">${faceSVG(f)}</button>`).join('')}</div><div class="dots">${Array.from({length:6},(_,j)=>`<i class="${j<feelG.n?'on':''}"></i>`).join('')}</div>`;
  guide(`Find ${t.id}!`,`${t.tr} yüzü bul!`,'')}
$('fStart').onclick=()=>{feelG={n:0};$('fStart').hidden=true;feelRound()};
$('fGame').addEventListener('click',e=>{const b=e.target.closest('[data-fg]');if(!b||!feelG.target)return;
  if(b.dataset.fg===feelG.target.id){SFX.ok();b.classList.add('good');feelG.n++;feelG.target=null;say(feelG.n%2?'Yes! '+b.dataset.fg:'Great!');setTimeout(feelRound,900)}
  else{SFX.no();b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),600)}});
// sakinleşme köşesi: balon nefesi
let calmTok=0;
function renderCalm(){calmTok++;$('cBall').className='cball';$('cTxt').innerHTML='Hazır olunca başla.<small>Ready?</small>';$('cGo').hidden=false;$('cCount').textContent=''}
$('cGo').onclick=()=>{const tok=++calmTok;$('cGo').hidden=true;$('cAfter').hidden=true;let c=0;const step=()=>{if(tok!==calmTok||scr!=='calm')return;
  if(c>=6){$('cBall').className='cball';$('cTxt').innerHTML='Aferin, sakinleştin!<small>I feel calm.</small>';sayTr('Aferin, sakinleştin!');$('cGo').hidden=false;$('cGo').textContent='Tekrar';if(calmFrom){const k=$('cAfter');if(k)k.hidden=false;setTimeout(()=>{if(scr==='calm'&&calmFrom)guide('How do you feel now?','Şimdi nasıl hissediyorsun?')},1200)}const d=day();if(!d.calm){d.calm=1;giveStar();save()}return}
  const inn=c%2===0;$('cBall').className='cball '+(inn?'in':'out');$('cTxt').innerHTML=inn?'Burnundan nefes al, balonu şişir…<small>Breathe in</small>':'Ağzından yavaşça ver…<small>Breathe out</small>';$('cCount').textContent=(Math.floor(c/2)+1)+' / 3';
  guide(inn?'Breathe in.':'Breathe out.',inn?'Nefes al':'Nefes ver','');c++;setTimeout(step,4200)};step()};

// =============== fotoğraftan boyama sayfası (cihazda işlenir) ===============
const PH={img:null,level:1,mode:'free',W:0,H:0,comp:null,line:null,nComp:0,compCl:null,cent:null,fill:null,pix:null,labels:[],undo:[],sel:0,started:false,done:false,cur:'#e53935'};
const PH_PAL=['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa','#f06292','#8d5a3b','#ffd7b5','#90caf9','#aed581','#9e9e9e','#212121','#ffffff'];
function phReset(){PH.started=false;PH.done=false;$('phPick').hidden=false;$('phEdit').hidden=true;$('phErr').textContent=''}
function renderPhoto(){if(!PH.img)phReset();else phShowEdit()}
async function phLoad(file){if(!file)return;$('phErr').textContent='Fotoğraf hazırlanıyor…';
  try{let img;if(window.createImageBitmap){try{img=await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){img=await createImageBitmap(file)}}
    else{img=await new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{res(im)};im.onerror=rej;im.src=u})}
    PH.img=img;PH.started=false;PH.done=false;$('phErr').textContent='';phBuild();phShowEdit()}
  catch(e){$('phErr').textContent='Bu fotoğraf açılamadı. Başka bir fotoğraf deneyin.'}}
['phCam','phFile'].forEach(id=>$(id).addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];e.target.value='';phLoad(f)}));
// boyarken fotoğraf sayfası, palet ve araçlar tek ekranda: tuvalin en fazla yüksekliği kalan alana göre (telefon)
function phFit(){const c=$('phC');if(!c||scr!=='photo')return;c.style.maxHeight='';if(SPLIT_MQ.matches||!PH.started){c.style.width='';return}
  const top=c.getBoundingClientRect().top+(document.scrollingElement.scrollTop||0),d=$('phDock'),H=(window.visualViewport?visualViewport.height:innerHeight)-top-(d?d.offsetHeight:0)-34;
  const h=Math.max(200,H);c.style.maxHeight=h+'px';c.style.width='auto';c.style.maxWidth='100%';c.style.margin='0 auto'}
function phShowEdit(){$('phPick').hidden=true;$('phEdit').hidden=false;
  $('phSet').hidden=PH.started;$('phPal').hidden=!PH.started;$('phTools').hidden=!PH.started;
  requestAnimationFrame(phFit);
  document.querySelectorAll('#phLevel button').forEach(b=>b.classList.toggle('sel',+b.dataset.l===PH.level));
  document.querySelectorAll('#phMode button').forEach(b=>b.classList.toggle('sel',b.dataset.m===PH.mode));
  phPalette();phRender()}
// --- görüntü işleme ---
function phBuild(){
  const lv=PH.level,maxS=[240,300,360][lv],k=[4,6,9][lv],blurR=[3,2,1][lv],maj=[4,3,2][lv];
  const iw=PH.img.width,ih=PH.img.height,sc=maxS/Math.max(iw,ih),W=Math.max(40,Math.round(iw*sc)),H=Math.max(40,Math.round(ih*sc));
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.drawImage(PH.img,0,0,W,H);
  const d=x.getImageData(0,0,W,H).data,N=W*H;let r=new Float32Array(N),g=new Float32Array(N),b=new Float32Array(N);
  for(let i=0;i<N;i++){r[i]=d[i*4];g[i]=d[i*4+1];b[i]=d[i*4+2]}
  const box=(a)=>{const t=new Float32Array(N);for(let y=0;y<H;y++){let s=0,c=0;for(let xx=-blurR;xx<=blurR;xx++){if(xx>=0&&xx<W){s+=a[y*W+xx];c++}}for(let xx=0;xx<W;xx++){t[y*W+xx]=s/c;const o=xx-blurR,n=xx+blurR+1;if(o>=0){s-=a[y*W+o];c--}if(n<W){s+=a[y*W+n];c++}}}
    const u=new Float32Array(N);for(let xx=0;xx<W;xx++){let s=0,c=0;for(let yy=-blurR;yy<=blurR;yy++){if(yy>=0&&yy<H){s+=t[yy*W+xx];c++}}for(let yy=0;yy<H;yy++){u[yy*W+xx]=s/c;const o=yy-blurR,n=yy+blurR+1;if(o>=0){s-=t[o*W+xx];c--}if(n<H){s+=t[n*W+xx];c++}}}return u};
  for(let it=0;it<2;it++){r=box(r);g=box(g);b=box(b)}
  // k-ortalamalar
  const samp=[];for(let i=0;i<N;i+=3)samp.push(i);
  const cent=[];const dist2=(i,c)=>{const dr=r[i]-c[0],dg=g[i]-c[1],db=b[i]-c[2];return dr*dr*.3+dg*dg*.59+db*db*.11};
  cent.push([r[samp[0]],g[samp[0]],b[samp[0]]]);
  while(cent.length<k){let best=-1,bi=0;for(let j=0;j<samp.length;j+=4){const i=samp[j];let m=1e12;for(const c of cent)m=Math.min(m,dist2(i,c));if(m>best){best=m;bi=i}}cent.push([r[bi],g[bi],b[bi]])}
  for(let it=0;it<8;it++){const acc=cent.map(()=>[0,0,0,0]);for(const i of samp){let m=1e12,mi=0;for(let c=0;c<k;c++){const v=dist2(i,cent[c]);if(v<m){m=v;mi=c}}const a=acc[mi];a[0]+=r[i];a[1]+=g[i];a[2]+=b[i];a[3]++}
    acc.forEach((a,c)=>{if(a[3])cent[c]=[a[0]/a[3],a[1]/a[3],a[2]/a[3]]})}
  let lab=new Uint8Array(N);for(let i=0;i<N;i++){let m=1e12,mi=0;for(let c=0;c<k;c++){const v=dist2(i,cent[c]);if(v<m){m=v;mi=c}}lab[i]=mi}
  // çoğunluk filtresi: küçük gürültüleri temizle
  const cnt=new Uint16Array(k);
  for(let it=0;it<maj;it++){const nl=new Uint8Array(N);for(let y=0;y<H;y++)for(let xx=0;xx<W;xx++){cnt.fill(0);for(let dy=-1;dy<=1;dy++){const yy=y+dy;if(yy<0||yy>=H)continue;for(let dx=-1;dx<=1;dx++){const x2=xx+dx;if(x2<0||x2>=W)continue;cnt[lab[yy*W+x2]]++}}
      let m=0,mi=lab[y*W+xx];for(let c=0;c<k;c++)if(cnt[c]>m){m=cnt[c];mi=c}nl[y*W+xx]=cnt[lab[y*W+xx]]>=4?lab[y*W+xx]:mi}lab=nl}
  // bölgeler
  const minA=Math.round(N/[160,300,520][lv]);let comp,nC,sizes;
  const label=()=>{comp=new Int32Array(N).fill(-1);nC=0;sizes=[];const st=new Int32Array(N);for(let i=0;i<N;i++){if(comp[i]>=0)continue;let sp=0;st[sp++]=i;comp[i]=nC;let sz=0;const L=lab[i];
      while(sp){const p=st[--sp];sz++;const px=p%W;const nb=[px>0?p-1:-1,px<W-1?p+1:-1,p-W,p+W];for(const q of nb){if(q<0||q>=N||comp[q]>=0||lab[q]!==L)continue;comp[q]=nC;st[sp++]=q}}sizes.push(sz);nC++}};
  const thinOf=()=>{const bc=new Float32Array(nC);for(let i=0;i<N;i++){const px=i%W,c=comp[i];if((px>0&&comp[i-1]!==c)||(px<W-1&&comp[i+1]!==c)||(i>=W&&comp[i-W]!==c)||(i<N-W&&comp[i+W]!==c))bc[c]++}
    return sizes.map((s,c)=>bc[c]?s/(bc[c]/2):1e9)};
  for(let pass=0;pass<5;pass++){label();let changed=false;const thin=thinOf();
    const nbc=new Map();for(let i=0;i<N;i++){const c=comp[i];if(sizes[c]>=minA&&!(thin[c]<[7,5.5,4.5][lv]&&sizes[c]<N/8))continue;const px=i%W;for(const q of [px>0?i-1:-1,px<W-1?i+1:-1,i-W,i+W]){if(q<0||q>=N)continue;const c2=comp[q];if(c2===c)continue;let m=nbc.get(c);if(!m){m=new Map();nbc.set(c,m)}m.set(lab[q],(m.get(lab[q])||0)+1)}}
    const to=new Map();nbc.forEach((m,c)=>{let best=-1,bl=0;m.forEach((v,l)=>{if(v>best){best=v;bl=l}});to.set(c,bl)});
    if(to.size){for(let i=0;i<N;i++){const t=to.get(comp[i]);if(t!==undefined){lab[i]=t;changed=true}}}if(!changed)break}
  label();
  const line=new Uint8Array(N);for(let y=0;y<H;y++)for(let xx=0;xx<W;xx++){const i=y*W+xx;if(xx===0||y===0||xx===W-1||y===H-1){line[i]=1;continue}if(comp[i]!==comp[i+1]){line[i]=1;if(lv===0)line[i+1]=1}if(comp[i]!==comp[i+W]){line[i]=1;if(lv===0)line[i+W]=1}}
  // her bölgenin içi ve numara yeri (uzaklık dönüşümü)
  const dt=new Float32Array(N);for(let i=0;i<N;i++)dt[i]=line[i]?0:1e6;
  for(let y=0;y<H;y++)for(let xx=0;xx<W;xx++){const i=y*W+xx;if(!dt[i])continue;let v=dt[i];if(xx>0)v=Math.min(v,dt[i-1]+1);if(y>0){v=Math.min(v,dt[i-W]+1);if(xx>0)v=Math.min(v,dt[i-W-1]+1.4);if(xx<W-1)v=Math.min(v,dt[i-W+1]+1.4)}dt[i]=v}
  for(let y=H-1;y>=0;y--)for(let xx=W-1;xx>=0;xx--){const i=y*W+xx;if(!dt[i])continue;let v=dt[i];if(xx<W-1)v=Math.min(v,dt[i+1]+1);if(y<H-1){v=Math.min(v,dt[i+W]+1);if(xx<W-1)v=Math.min(v,dt[i+W+1]+1.4);if(xx>0)v=Math.min(v,dt[i+W-1]+1.4)}dt[i]=v}
  const pix=Array.from({length:nC},()=>[]);const best=new Float32Array(nC),bestI=new Int32Array(nC);const ccl=new Uint8Array(nC);
  for(let i=0;i<N;i++){const c=comp[i];ccl[c]=lab[i];if(!line[i])pix[c].push(i);if(dt[i]>best[c]){best[c]=dt[i];bestI[c]=i}}
  PH.labels=[];for(let c=0;c<nC;c++)if(best[c]>=3&&pix[c].length>=minA*.5)PH.labels.push({c,x:bestI[c]%W,y:Math.floor(bestI[c]/W),r:best[c]});
  // canlı çocuk renkleri: doygunluğu artır
  PH.cent=cent.map(([R0,G0,B0])=>{const m=(R0+G0+B0)/3,f=1.35;const cl=v=>Math.max(0,Math.min(255,Math.round(m+(v-m)*f)));return `rgb(${cl(R0)},${cl(G0)},${cl(B0)})`});
  Object.assign(PH,{W,H,comp,line,nComp:nC,compCl:ccl,pix,fill:new Array(nC).fill(null),undo:[],sel:0});
  // sayı modunda numarasız küçük bölgeler kendiliğinden boyanır
  if(PH.mode==='num'){const has=new Set(PH.labels.map(l=>l.c));for(let c=0;c<nC;c++)if(!has.has(c))PH.fill[c]=PH.cent[ccl[c]]}
}
function phRender(){const cv=$('phC');if(!PH.comp)return;const {W,H}=PH,S2=2;cv.width=W*S2;cv.height=H*S2;
  const o=document.createElement('canvas');o.width=W;o.height=H;const ox=o.getContext('2d'),id=ox.createImageData(W,H),d=id.data;
  const cache={};const rgb=s=>{if(cache[s])return cache[s];const t=document.createElement('canvas').getContext('2d');t.fillStyle=s;const h=t.fillStyle;let v;if(h[0]==='#')v=[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];else{const m=h.match(/\d+/g);v=[+m[0],+m[1],+m[2]]}return cache[s]=v};
  for(let i=0,N=W*H;i<N;i++){let c;if(PH.line[i])c=[29,42,107];else{const f=PH.fill[PH.comp[i]];c=f?rgb(f):[255,255,255]}d[i*4]=c[0];d[i*4+1]=c[1];d[i*4+2]=c[2];d[i*4+3]=255}
  ox.putImageData(id,0,0);const x=cv.getContext('2d');x.imageSmoothingEnabled=true;x.drawImage(o,0,0,W*S2,H*S2);
  if(PH.mode==='num'){x.textAlign='center';x.textBaseline='middle';x.fillStyle='#1d2a6b';
    for(const l of PH.labels){if(PH.fill[l.c])continue;const fs=Math.max(9,Math.min(26,l.r*1.5))*S2/2;x.font=`700 ${fs}px Fredoka, sans-serif`;x.fillText(String(PH.compCl[l.c]+1),l.x*S2,l.y*S2+1)}}
}
function phPalette(){const P2=$('phPal');
  if(PH.mode==='num'){const used=new Set(PH.labels.map(l=>PH.compCl[l.c]));const left=c=>PH.labels.filter(l=>PH.compCl[l.c]===c&&!PH.fill[l.c]).length;
    P2.innerHTML=PH.cent.map((c,i)=>used.has(i)?`<button class="phn${PH.sel===i?' sel':''}${left(i)?'':' fin'}" data-n="${i}" style="background:${c}"><b>${i+1}</b></button>`:'').join('')}
  else P2.innerHTML=PH_PAL.map(c=>`<button data-c="${c}" style="background:${c}"${PH.cur===c?' class="sel"':''} aria-label="renk"></button>`).join('')}
$('phPal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SFX.tap();if(b.dataset.n!==undefined){PH.sel=+b.dataset.n;say(NUMEN[PH.sel]||'')}else{PH.cur=b.dataset.c;const pc=PAL.find(p=>p.c===PH.cur);if(pc)sayColor(pc)}phPalette()});
$('phC').addEventListener('click',e=>{if(!PH.started||PH.done||!PH.comp)return;const cv=$('phC'),rc=cv.getBoundingClientRect(),W=PH.W,H=PH.H;
  let px=Math.floor((e.clientX-rc.left)/rc.width*W),py=Math.floor((e.clientY-rc.top)/rc.height*H);let i=py*W+px;
  if(px<0||py<0||px>=W||py>=H)return;
  if(PH.line[i]){let found=-1;for(let rr2=1;rr2<6&&found<0;rr2++)for(let dy=-rr2;dy<=rr2&&found<0;dy++)for(let dx=-rr2;dx<=rr2;dx++){const x2=px+dx,y2=py+dy;if(x2<0||y2<0||x2>=W||y2>=H)continue;const j=y2*W+x2;if(!PH.line[j]){found=j;break}}if(found<0)return;i=found}
  const c=PH.comp[i];
  if(PH.mode==='num'){if(PH.fill[c])return;if(PH.compCl[c]!==PH.sel){SFX.no();toast(`Bu bölge ${PH.compCl[c]+1} numara`);return}PH.undo.push([c,null]);PH.fill[c]=PH.cent[PH.sel];SFX.paint(String(PH.cent[PH.sel]));phRender();phPalette();
    if(PH.labels.every(l=>PH.fill[l.c]))phFinish();return}
  PH.undo.push([c,PH.fill[c]]);PH.fill[c]=PH.cur;SFX.paint(String(PH.cur));phRender()});
document.querySelectorAll('#phLevel button').forEach(b=>b.onclick=()=>{PH.level=+b.dataset.l;SFX.tap();phBuild();phShowEdit()});
document.querySelectorAll('#phMode button').forEach(b=>b.onclick=()=>{PH.mode=b.dataset.m;SFX.tap();phBuild();phShowEdit()});
$('phStart').onclick=()=>{SFX.ok();PH.started=true;phShowEdit();guide(PH.mode==='num'?'Pick a number and color!':'Pick a color and tap!',PH.mode==='num'?'Bir numara seç, aynı numaralı yerlere dokun!':'Bir renk seç, boyamak istediğin yere dokun!','')};
$('phOther').onclick=()=>{PH.img=null;PH.comp=null;phReset()};
$('phUndo').onclick=()=>{const u=PH.undo.pop();if(!u)return;PH.fill[u[0]]=u[1];SFX.tap();phRender();phPalette()};
$('phClear').onclick=()=>{phBuild();PH.started=true;phShowEdit()};
$('phDone').onclick=()=>phFinish();
function phSnap(lineOnly){const {W,H}=PH,S3=3,cv=document.createElement('canvas');cv.width=W*S3;cv.height=H*S3;const x=cv.getContext('2d');
  if(lineOnly){const keep=PH.fill;PH.fill=new Array(PH.nComp).fill(null);const m=PH.mode;phRender();x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage($('phC'),0,0,cv.width,cv.height);PH.fill=keep;phRender();return cv}
  x.drawImage($('phC'),0,0,cv.width,cv.height);return cv}
function phFinish(){if(PH.done)return;PH.done=true;const cv=phSnap(false),t=document.createElement('canvas');const s=360/Math.max(cv.width,cv.height);t.width=Math.round(cv.width*s);t.height=Math.round(cv.height*s);
  t.getContext('2d').drawImage(cv,0,0,t.width,t.height);addDiary(t.toDataURL('image/jpeg',.75),{ph:1});giveStar();save();
  try{const L=phSnap(true),k=Math.min(1,1400/Math.max(L.width,L.height)),z=document.createElement('canvas');z.width=Math.round(L.width*k);z.height=Math.round(L.height*k);z.getContext('2d').drawImage(L,0,0,z.width,z.height);DB.put('phl|'+pid,z.toDataURL('image/png')).catch(()=>{})}catch(e){}
  celebrate(()=>{toast('Sanat Duvarına asıldı! ★');say('Beautiful!');PH.done=false})}
const dlUrl=(url,fn)=>{const a=document.createElement('a');a.href=url;a.download=fn;document.body.appendChild(a);a.click();a.remove()};

if(HARVEST){window.bdsDbg={show:x=>show(x),openTale:x=>openTale(x),paint:m=>{P.paintMode=m;save()}};window.bdsAll=()=>PICS;window.bdsSync=()=>syncNow(true);window.bdsSay=t=>say(t);window.bdsSayTr=t=>sayTr(t);window.bdsSetTheme=t=>{P.theme=t;pic=PICS.find(p=>p.th===t)};window.bdsFill=p=>defaultFill(p);window.bdsPH=()=>({n:PH.nComp,sz:PH.pix.map((p,c)=>[p.length,PH.compCl[c]]),W:PH.W,H:PH.H,labels:PH.labels.map(l=>[l.x,l.y,PH.compCl[l.c]])});}
// =============== oyun arkadaşı: dünü hatırla, gizemli resim, yarın ne boyayalım, sürpriz ===============
const dn=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
const budName=()=>{const M=myMascot();return M?M.name:'Umi'};
const budAv=el=>{if(!mascotInto(el))setAv(el,prof().av)};
const buddy={r:null,said:-1};
const kidN=()=>prof().name&&!prof().auto?', '+prof().name:'';
const grpOf=p=>GROUPS.find(g=>g.subs.some(s=>s.id===p.th));
// dünkü (ya da en yakın önceki) oyun gününde boyanan/öğrenilen resimler
function lastDay(){for(let i=1;i<=7;i++){const d=P.days[dkOff(i)];if(!d)continue;const ids=[...new Set([...(d.pics||[]),...(d.words||[])])].filter(id=>{const p=byId(id);return p&&ageOK(p)});if(ids.length)return{i,ids,d}}return null}
function missionOf(key){let h=0;for(const ch of key+pid)h=(h*31+ch.charCodeAt(0))%9973;return MISSIONS[h%MISSIONS.length]}
function pickMys(gid){const g=gid&&GROUPS.find(x=>x.id===gid),inG=p=>!g||g.subs.some(s=>s.id===p.th);
  const L=agePics().filter(p=>p.th!=='numbers'),a=L.filter(p=>inG(p)&&!P.done.includes(p.id)),b=L.filter(inG);
  return (shuf(a.length?a:b.length?b:L)[0]||PICS[0]).id}
function ensureMys(){const m=P.mys;if(!m||!byId(m.id)||!ageOK(byId(m.id))){P.mys={n:m&&m.n>dn()?m.n:dn(),id:pickMys(P.next&&P.next.n>=dn()?P.next.g:'')};save()}return P.mys}
function boxesToday(){if(!P.boxes||P.boxes.n!==dn()){const gs=shuf(GROUPS.filter(g=>ageSubs(g).length)).slice(0,3).map(g=>g.id);P.boxes={n:dn(),g:gs};save()}return P.boxes.g}
const boxSvg=c=>`<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#1d2a6b" stroke-width="4" stroke-linejoin="round"><rect x="14" y="40" width="72" height="50" rx="6" fill="${c}"/><rect x="8" y="28" width="84" height="16" rx="5" fill="${c}"/><rect x="44" y="28" width="12" height="62" fill="#fdd835"/><path d="M50 28c-20-22-34-6-20 0zM50 28c20-22 34-6 20 0z" fill="#fdd835"/></g><text x="50" y="74" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" stroke="none">?</text></svg>`;
const nextFor=()=>P.next&&P.next.n===dn()+1?P.next:null;
// 3 kapalı kutu: birini seç, yarın o konu açılsın
function boxesHtml(){const nx=nextFor();
  if(nx){const g=GROUPS.find(x=>x.id===nx.g);return `<div class="bx-done"><span class="gi" data-ic="${g.icon}">${svgOf(byId(g.icon))}</span><span>Yarın <b>${esc(g.tr)}</b> boyayacağız!</span></div>`}
  return `<div class="bxs">${boxesToday().map((id,i)=>{const g=GROUPS.find(x=>x.id===id);return `<button data-box="${id}" class="bx-open" style="--bc:${['#ffe0dc','#dcecff','#dff3df'][i]}" aria-label="Yarın ${esc(g.tr)}"><span class="gi" data-ic="${g.icon}">${svgOf(byId(g.icon))}</span><b>${esc(g.tr)}</b></button>`}).join('')}</div>`}
function pickBox(el,gid,after){const g=GROUPS.find(x=>x.id===gid);P.next={n:dn()+1,g:gid};
  if(P.mys&&P.mys.n>dn())P.mys.id=pickMys(gid);save();SFX.gift();
  el.classList.add('open');el.innerHTML=`<span class="gi">${svgOf(byId(g.icon))}</span><b>${esc(g.tr)}</b>`;paintC(el.querySelector('.gi'),byId(g.icon));
  guide(`Tomorrow: ${g.en.toLowerCase()}!`,`Yarın ${g.tr} boyayacağız!`);setTimeout(after,1600)}
function bindBoxes(root,after){root.querySelectorAll('.gi[data-ic]').forEach(x=>paintC(x,byId(x.dataset.ic)));root.querySelectorAll('[data-box]').forEach(b=>b.onclick=()=>{root.querySelectorAll('[data-box]').forEach(x=>x.disabled=true);pickBox(b,b.dataset.box,after)})}

function renderBuddy(){const el=$('buddy');if(!el||!P)return;if(P.noBuddy){el.innerHTML='';el.className='buddy';return}const t=dn(),y=P.days[dkOff(1)];
  const top=(txt)=>`<div class="bd-av" id="bdAv"></div><div class="bd-b"><small>${esc(budName())}</small><p>${txt}</p></div>`;
  let h='',mode='';
  // 1) gerçek dünyaya köprü: dünkü ekran dışı görevi sor
  if(P.bridge!==t&&y&&!(P.missions&&P.missions[dkOff(1)])&&(y.sec>60||y.col)){const m=missionOf(dkOff(1));mode='bridge';
    h=top(`Dün sana bir görev vermiştim: <b>${esc(m.t)}</b> Yaptın mı?`)+`<div class="bd-act"><button class="btn" data-br="1">Yaptım!</button><button class="btn sm" data-br="0">Henüz değil</button></div>`}
  // 2) maskot dünü hatırlar: dün boyadığı/öğrendiği bir resim
  else if(P.recall!==t&&(()=>{const L=lastDay();if(!L)return false;const id=shuf(L.ids)[0],p=byId(id);
      const others=shuf(agePics().filter(x=>x.id!==id&&x.en[0]!==p.en[0]&&x.th!=='numbers')).slice(0,2);if(others.length<2)return false;
      mode='recall';buddy.r={id,when:L.i===1?'Dün':'Geçen sefer'};
      h=top(`${buddy.r.when} <b>${esc(p.tr)}</b> ${L.d.pics&&L.d.pics.includes(id)?'boyamıştın':'öğrenmiştin'}! Hatırlıyor musun? Hangisi <b lang="en">${esc(p.en)}</b>?`)+`<div class="bd-pics">${shuf([p,...others]).map(x=>`<button class="pic" data-rc="${x.id}">${svgOf(x)}</button>`).join('')}</div>`;return true})()){}
  // 3) günün gizemli resmi
  else{const m=ensureMys(),p=byId(m.id);
    if(m.n<=t){mode='mys';h=top(`<b>Günün gizemli resmi</b> açıldı! Bugün onu birlikte boyayalım mı?`)+`<div class="bd-mys"><button class="pic" data-mys="${p.id}">${svgOf(p)}<b>${esc(p.en)}</b><span>${esc(p.tr)}</span></button><button class="btn big" data-mys="${p.id}" aria-label="Boya">${qBtn('🖍️','Boya')}</button></div>`}
    else{mode='tom';h=top(nextFor()?`Yarın yeni bir gizemli resim açılıyor. Bakalım ne olacak?`:`Yarın yeni bir gizemli resim açılıyor! <b>Yarın ne boyayalım?</b> Birini seç.`)+`<div class="bd-mys"><span class="sil" aria-label="gizli resim">${svgOf(p)}<i>?</i></span>${boxesHtml()}</div>`}}
  el.className='buddy bd-'+mode;el.innerHTML=h;budAv($('bdAv'));
  el.querySelectorAll('.bd-pics .pic').forEach(b=>paintC(b,byId(b.dataset.rc)));
  el.querySelectorAll('[data-mys].pic').forEach(b=>paint(b,byId(b.dataset.mys)));
  bindBoxes(el,renderBuddy);
}
function buddyHello(){if(!P||buddy.said===dn()||!$('buddy'))return;const c=$('buddy').className;buddy.said=dn();
  if(/bridge/.test(c))return setTimeout(()=>guide('Did you do your mission?',`Merhaba${kidN()}! Dünkü görevini yaptın mı?`),600);
  if(/recall/.test(c)&&buddy.r){const p=byId(buddy.r.id);return setTimeout(()=>guide(`Where is the ${p.en}?`,`Merhaba${kidN()}! Ben ${budName()}. ${buddy.r.when} ${p.tr} vardı, hatırlıyor musun? Hangisi?`),600)}
  if(/mys/.test(c))return setTimeout(()=>guide('Mystery picture!',`Merhaba${kidN()}! Günün gizemli resmi açıldı!`),600)}
$('buddy').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.br!==undefined){P.bridge=dn();if(b.dataset.br==='1'){P.missions=P.missions||{};P.missions[dkOff(1)]=true;giveStar();SFX.win();toast(praise('mem')+' +1 yıldız');guide('Great job! You are a star!','Aferin sana!')}else{SFX.tap();guide("Let's try today!",'Sorun değil, bugün birlikte deneriz!')}save();renderBuddy();return}
  if(b.dataset.rc){const r=buddy.r;if(!r)return;if(b.dataset.rc===r.id){P.recall=dn();learn(r.id);giveStar();SFX.win();b.classList.add('ok');guide(`Yes! ${cap(byId(r.id).en)}! You remembered!`,'Evet! Hatırladın!');toast('Hatırladın! +1 yıldız');setTimeout(()=>{renderBuddy();$('starN').textContent=P.stars},1800)}
    else{SFX.no();nope(b);missed(r.id);say(byId(r.id).en)}return}
  if(b.dataset.mys){openPic(b.dataset.mys);return}});

$('quest').addEventListener('click',e=>{if(!e.target.closest('#garden'))return;SFX.tap();const n=P.garden||0;
  guide(n?`Your garden has ${n} ${n===1?'flower':'flowers'}!`:'Plant your garden!',n?`Bahçende ${n} çiçek var! Her gün görevleri bitirince yeni bir çiçek açar. Bahçen hiç kurumaz.`:'Bugünün üç görevini bitir, bahçende ilk filiz çıksın!')});
// boyama bitince: gizemli resim, günlük resim listesi, günde bir kez sürpriz
function afterFinish(){const d=day();d.pics=d.pics||[];if(!d.pics.includes(pic.id))d.pics.push(pic.id);
  let mysNow=false;const m=P.mys;if(m&&m.id===pic.id&&m.n<=dn()){mysNow=true;P.mysOk=(P.mysOk||0)+1;const nx=nextFor();P.mys={n:dn()+1,id:pickMys(nx?nx.g:'')}}
  save();return mysNow}
// sakin teknoloji: rastgele ödül ya da kutu açma yok; her 3 bitmiş resimde bir (günde en çok bir) sıradaki çizim hediye edilir
function maybeGift(force){if(P.noGift)return false;if(P.gift===dn()&&!force)return false;if(!force){P.finN=(P.finN||0)+1;save();if(P.finN%3)return false}
  P.gift=dn();P.gifts=P.gifts||[];const left=GIFTS.filter(g=>!P.gifts.includes(g.id)),g=(left.length?left:GIFTS)[0];if(!P.gifts.includes(g.id))P.gifts.push(g.id);save();
  const o=$('surp');$('spAv').innerHTML=svgOf(byId('bear')||PICS[0]);paintWith($('spAv'),defaultFill(byId('bear')||PICS[0]));$('spAv').classList.add('sp-bobo');$('spGift').innerHTML=giftSvg(g);$('spGift').className='sp-gift open sp-draw';$('spTxt').innerHTML=`<b>Umi:</b> Harika boyadın! Çıkartmaların için bunu getirdim: <b lang="en">${esc(g.en)}</b> · ${esc(g.tr)}<br><small>Sanat Duvarı → Çıkartmalarım → "Sürprizler" sayfasına eklendi.</small>`;$('spOk').hidden=false;o.classList.add('on');SFX.gift();
  setTimeout(()=>guide(`Great colouring! I brought you a ${g.en} sticker!`,`Harika boyadın! Çıkartmaların için bir ${g.tr} getirdim!`),300);
  $('spGift').onclick=()=>{SFX.tap();say(`A ${g.en}!`)};
  return true}
$('spOk').onclick=()=>{$('surp').classList.remove('on');stopSpeech()};

// akşam ebeveyn özeti: bugün ne öğrendi + akşam yemeğinde sorulacak tek soru
function eveningCard(){const d=P.days[dk()]||{words:[],pics:[]},ids=[...new Set([...(d.pics||[]),...(d.words||[])])].map(byId).filter(Boolean);
  const nm=prof().name||'Çocuğunuz';
  if(!ids.length)return `<h3>Bu akşam</h3><p class="small" style="margin:0">${esc(nm)} bugün henüz oynamadı. Oynadığı gün burada öğrendiği kelimeler ve akşam sorabileceğiniz tek bir soru çıkar.</p>`;
  const p=ids.find(x=>P.fills[x.id]&&P.fills[x.id][x.main]&&!x.nc)||ids[0],c=P.fills[p.id]&&PAL.find(k=>k.c===P.fills[p.id][p.main]);
  const q=c?{en:`What color is your ${p.en}?`,tr:`${p.tr[0].toLocaleUpperCase('tr')+p.tr.slice(1)} ne renkti?`,a:`${c.en} (${c.tr})`}:{en:`Can you show me ${/^[aeiou]/.test(p.en)?'an':'a'} ${p.en}?`,tr:`Bana bir ${p.tr} gösterir misin?`,a:`${p.en}`};
  const ms=missionToday();
  return `<h3>Bu akşam · ${esc(nm)} bugün</h3><ul class="words">${ids.slice(0,10).map(x=>`<li><b>${esc(x.en)}</b> · ${esc(x.tr)}</li>`).join('')}</ul>
  <div class="eve-q"><small>Akşam yemeğinde sorun:</small><b lang="en">“${esc(q.en)}”</b><span>${esc(q.tr)} · beklenen cevap: <b>${esc(q.a)}</b></span></div>
  <p class="small" style="margin:6px 0 0">Bugünün ekran dışı görevi: <b>${esc(ms.t)}</b> Yarın ${esc(budName())} bunu soracak.</p>`}

function stopNext(){const nb=$('stopNext'),bn=boboNext();nb.innerHTML=`<small>${nextFor()?'Yarının konusu seçildi':'Uyumadan önce: yarın ne boyayalım?'}</small>${boxesHtml()}${bn.ep?`<p class="bo-tom">Yarın Umi'nin ${bn.ok?'yeni bölümleri seni bekliyor':bn.ep.no+'. bölümü açılıyor'}!</p>`:''}`;bindBoxes(nb,stopNext)}
$('stopWords').addEventListener('click',e=>{const b=e.target.closest('[data-sw]');if(!b)return;SFX.tap();sayWord(byId(b.dataset.sw))});

// =============== Umi dizisi: her gün bir yeni bölüm ===============
const TALL=()=>TALES.concat(BOBO);
const boSt=()=>{P.bobo=P.bobo||{done:[],last:-1,guess:{}};return P.bobo};
// sıradaki bölüm: bugün açık mı? (günde bir yeni bölüm; eskiler hep açık)
function boboNext(){const b=boSt(),k=BOBO.findIndex(t=>!b.done.includes(t.id));if(k<0)return{k:-1,ok:false,ep:null};return{k,ok:k===0||b.last<dn(),ep:BOBO[k]}}
const silHtml=id=>`<span class="sil" aria-label="gizli resim">${svgOf(tpic(id))}<i>?</i></span>`;
function renderBoboBanner(){const el=$('boboNew');if(!el)return;const b=boSt(),{k,ok,ep}=boboNext();
  if(k<0){el.innerHTML='';el.hidden=true;return}el.hidden=false;
  const g=b.guess[ep.id];
  if(ok){el.className='bobo-new on';el.innerHTML=`<span class="bn-i">${svgOf(tpic(ep.cover))}</span><span class="bn-t"><small>${esc(ep.sez)} · ${ep.no}. bölüm</small><b>${esc(ep.title)}</b>${g?`<i>Dün tahminin: “${esc(g)}”. Bakalım doğru mu?</i>`:'<i>Yeni bölüm açıldı!</i>'}</span><em>Yeni</em>`;el.dataset.ep=ep.id;paintWith(el.querySelector('.bn-i'),tFill(tpic(ep.cover)))}
  else{el.className='bobo-new';el.innerHTML=`${silHtml(ep.cover)}<span class="bn-t"><small>${esc(ep.sez)}</small><b>${ep.no}. bölüm yarın açılıyor</b><i>${g?`Senin tahminin: “${esc(g)}”`:'Bakalım Umi\'ye neler olacak?'}</i></span>`;el.dataset.ep=''}}
$('boboNew').addEventListener('click',()=>{const id=$('boboNew').dataset.ep;SFX.tap();if(id)openTale(id);else{say('See you tomorrow!');toast('Yeni bölüm yarın açılacak!')}});
function renderBoboStrip(){const el=$('boboStrip');if(!el)return;const b=boSt(),{k,ok}=boboNext();
  el.innerHTML=`<div class="bs-h"><b>${esc((BOBO[k]||BOBO[BOBO.length-1]).sez)}</b><small>Her gün yeni bir bölüm · ${b.done.length}/${BOBO.length}</small></div><div class="bs-l">${BOBO.map((t,i)=>{const done=b.done.includes(t.id),open=done||(i===k&&ok);
    return `<button data-bo="${t.id}" class="${done?'done':open?'now':'lk'}" aria-label="${t.no}. bölüm ${esc(t.title)}${open?'':' (kilitli)'}">${open?`<span class="bs-i">${svgOf(tpic(t.cover))}</span>`:silHtml(t.cover)}<b>${t.no}</b>${done?'<em>✓</em>':open?'<em class="nw">Yeni</em>':''}</button>`}).join('')}</div>`;
  el.querySelectorAll('.bs-i').forEach(s=>paintWith(s,tFill(tpic(BOBO.find(t=>t.id===s.parentNode.dataset.bo).cover))));
  {const c=el.querySelector('.now')||el.querySelector('.done:last-of-type'),l=el.querySelector('.bs-l');if(c&&l)hCenter(l,c)}}
$('boboStrip').addEventListener('click',e=>{const b=e.target.closest('[data-bo]');if(!b)return;if(b.classList.contains('lk')){SFX.no();toast(boboNext().ep&&boboNext().ep.id===b.dataset.bo?'Bu bölüm yarın açılacak!':'Önce önceki bölümleri izle!');return}SFX.tap();openTale(b.dataset.bo)});
// bölüm sonu: yarına merak (tahmin sorusu + yarının gölge resmi)
function boboEnd(t){const b=boSt(),first=!b.done.includes(t.id);if(first){b.done.push(t.id);b.last=dn()}day().lis++;questDo('art');dayDo('story');save();
  const nx=BOBO[BOBO.indexOf(t)+1],c=t.cliff;
  $('tlPal').hidden=true;$('tlSkip').hidden=true;$('tlHint').textContent='';$('tlNext').hidden=true;
  $('tlStage').innerHTML=c.next?`<div class="main cliffpic">${silHtml(c.next)}</div>`:`<div class="main" id="tlMain">${svgOf(tpic('trex'))}</div>`;
  if(!c.next)paintWith($('tlStage'),tFill(tpic('trex')));
  $('tlNarr').innerHTML=`<p>${esc(c.n)}</p><div class="en">${esc(c.en)}</div>${nx?`<span class="w">Devamı yarın: <b>${nx.no}. bölüm · ${esc(nx.title)}</b></span>`:''}`;
  const tools=`<div class="tools"><button class="btn" data-bo-act="list">Bölümler</button><button class="btn big" data-bo-act="home">Ana sayfa</button></div>`;
  $('tlQ').hidden=false;
  if(c.a&&c.a.length&&nx){const g=b.guess[nx.id];
    $('tlQ').innerHTML=`<b>${esc(c.t)}</b>${c.a.map((a,j)=>`<button class="opt${g===a?' good':''}" data-gs="${j}">${esc(a)}</button>`).join('')}<p id="tlFb">${g?'Tahminini yarın göreceğiz!':''}</p>${tools}`;
    setTimeout(()=>{if(scr==='tale')guide('See you tomorrow!',c.n+' '+c.t+' '+c.a.join(' mı, ')+' mı?')},400)}
  else{$('tlQ').innerHTML=`<b>Dizi bitti! Bütün bölümleri izledin.</b>${tools}`;setTimeout(()=>{if(scr==='tale'){guide('The end! You are a star!',c.n);if(first){giveStar(3);SFX.win();toast('Diziyi bitirdin! +3 yıldız')}}},400)}
  $('tlQ').onclick=e=>{const o=e.target.closest('[data-gs]');if(o&&nx){b.guess[nx.id]=c.a[+o.dataset.gs];save();$('tlQ').querySelectorAll('[data-gs]').forEach(x=>x.classList.toggle('good',x===o));$('tlFb').textContent='Güzel tahmin! Yarın göreceğiz.';SFX.ok();sayTr('Güzel tahmin! Yarın göreceğiz.');return}
    const a=e.target.closest('[data-bo-act]');if(a){SFX.tap();tl.skipWin=true;show(a.dataset.boAct==='list'?'tales':'home')}};
}

// =============== ayarlar ===============
function segHtml(id,opts,cur,attr){$(id).innerHTML=opts.map(([v,t])=>`<button data-${attr}="${v}"${String(cur)===String(v)?' class="sel"':''}>${t}</button>`).join('')}
function renderSettings(){
  segHtml('sRest',[[0,'Kapalı'],[10,'10 dk'],[15,'15 dk'],[20,'20 dk'],[30,'30 dk']],P.rest===undefined?20:P.rest,'rs');
  segHtml('sTheme',[['auto','Otomatik'],['light','Açık'],['dark','Koyu']],UI.theme,'th');
  segHtml('sFont',[['n','Normal'],['l','Büyük']],UI.font,'fs');
  segHtml('sMotion',[['auto','Normal'],['r','Azaltılmış']],UI.motion,'mo');
  $('sVib').innerHTML=`<span style="min-width:7.5em">Titreşim</span><button data-vb="1"${UI.vib?' class="sel"':''}>Açık</button><button data-vb="0"${UI.vib?'':' class="sel"'}>Kapalı</button>`;
  $('sGift').innerHTML=`<span style="min-width:7.5em">Sürpriz hediye</span><button data-gf="1"${P.noGift?'':' class="sel"'}>Açık</button><button data-gf="0"${P.noGift?' class="sel"':''}>Kapalı</button>`;
  segHtml('sSkip',[['gate','Ebeveyne sorsun'],['free','Çocuk serbestçe geçsin']],skipFree()?'free':'gate','sk');
  $('sSkipD').textContent=skipFree()?'Çocuk masallarda ve Umi bölümlerinde resmi boyamadan "Boyamadan geç" ile devam edebilir.':'Çocuk "Boyamadan geç"e bastığında ebeveyn kapısı açılır; masal ancak siz onaylarsanız boyamadan devam eder.';
  $('sNav').innerHTML=`<span style="min-width:7.5em">3–4 yaşta yazısız ekran</span><button data-nv="1"${P.fullNav?'':' class="sel"'}>Açık</button><button data-nv="0"${P.fullNav?' class="sel"':''}>Kapalı</button>`;
  $('sCalm').innerHTML=`<span style="min-width:7.5em">Akşam sakin modu</span><button data-cm="1"${P.noCalm?'':' class="sel"'}>Açık</button><button data-cm="0"${P.noCalm?' class="sel"':''}>Kapalı</button>`;
  $('sMood').innerHTML=`<span style="min-width:7.5em">Duygu sorusu</span><button data-mdq="1"${P.noMood?'':' class="sel"'}>Açık</button><button data-mdq="0"${P.noMood?' class="sel"':''}>Kapalı</button>`;
  {const t=$('sSfxTop');if(t){t.innerHTML=`<i aria-hidden="true">${sfxOn?'🔔':'🔕'}</i> <span>Efekt sesleri<small>Konuşma ve şarkılar etkilenmez</small></span> <b>${sfxOn?'Açık':'Kapalı'}</b>`;t.setAttribute('aria-pressed',sfxOn?'true':'false');t.classList.toggle('off',!sfxOn)}}
  $('sBuddy').innerHTML=`<span style="min-width:7.5em">Oyun arkadaşı kartı</span><button data-bd="1"${P.noBuddy?'':' class="sel"'}>Açık</button><button data-bd="0"${P.noBuddy?' class="sel"':''}>Kapalı</button>`;
}
$('settings').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;let hit=true;
  if(d.rs!==undefined){P.rest=+d.rs;restAcc=0;save()}
  else if(d.th){UI.theme=d.th;saveUI()}else if(d.fs){UI.font=d.fs;saveUI()}else if(d.mo){UI.motion=d.mo;saveUI()}
  else if(d.vb!==undefined){UI.vib=d.vb==='1';saveUI();if(UI.vib)vib('ok')}
  else if(d.sk){P.skipPaint=d.sk;save()}else if(d.gf!==undefined){P.noGift=d.gf==='0';save()}else if(d.bd!==undefined){P.noBuddy=d.bd==='0';save()}else if(d.mdq!==undefined){P.noMood=d.mdq==='0';save()}else if(d.cm!==undefined){P.noCalm=d.cm==='0';save();applyCalm()}else if(d.nv!==undefined){P.fullNav=d.nv==='0';save();applyAgeLook()}
  else if(b.id==='sSfxTop'){sfxOn=!sfxOn;S.set('sfx',sfxOn);if(sfxOn)FX.play('ok');renderSettings();return}
  else if(d.sg){const t=$('sg-'+d.sg);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});hit=false}
  else hit=false;
  if(hit){SFX.tap();renderSettings()}});
$('toSet').onclick=()=>openGate('settings');
$('toSet2').onclick=()=>{SFX.tap();show('settings')};
$('toReport').onclick=()=>{SFX.tap();show('parent')};
// yedekle / geri yükle (yalnızca bu uygulamanın kayıtları; oturum ve hesap bilgisi dosyaya girmez)
const BAK_SKIP=/^bds_(session|account|syncT|voxMiss)/;
$('sBak').onclick=async()=>{const data={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^bds_/.test(k)&&!BAK_SKIP.test(k))data[k]=localStorage.getItem(k)}
  try{const ks=(await DB.keys())||[];for(const k of ks)if(typeof k==='string'&&k.startsWith('gi|')){const v=await DB.get(k);if(typeof v==='string')data['bds_DB_'+k]=v}}catch(e){}
  const d=new Date(),name=`boya-duy-soyle-yedek-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;
  const u=URL.createObjectURL(new Blob([JSON.stringify({app:'boya-duy-soyle',v:1,at:d.toISOString(),data})],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('Yedek dosyası indirildi')};
$('sRes').onclick=()=>$('sResF').click();
$('sBak').addEventListener('click',()=>{S.set('lastBak',Date.now());setTimeout(()=>{try{renderBakCard()}catch(e){}},300)});
$('sResF').onchange=async()=>{const f=$('sResF').files[0];$('sResF').value='';if(!f)return;
  try{const j=JSON.parse(await f.text());if(j.app!=='boya-duy-soyle'||!j.data||typeof j.data!=='object')throw 0;
    const ks=Object.keys(j.data).filter(k=>/^bds_/.test(k)&&!BAK_SKIP.test(k)&&typeof j.data[k]==='string');if(!ks.some(k=>k==='bds_profiles'))throw 0;
    if(!confirm('Bu cihazdaki profiller ve ilerleme, yedekteki bilgilerle değiştirilecek. Devam edilsin mi?'))return;
    for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(/^bds_(p_|profiles|pid)/.test(k))localStorage.removeItem(k)}
    for(const k of ks){if(k.startsWith('bds_DB_')){try{await DB.put(k.slice(7),j.data[k])}catch(e){}}else localStorage.setItem(k,j.data[k])}toast('Yedek yüklendi');setTimeout(()=>location.reload(),700)}
  catch(e){toast('Bu dosya geçerli bir Boya Duy Söyle yedeği değil')}};
// göz molası: kesintisiz oyun süresi seçilen dakikaya ulaşınca kısa mola
let restAcc=0,restT=0;
const RESTS=[{tr:'Pencereden uzağa bak, en uzaktaki şeyi bul!',en:'Look far away!'},{tr:'Kollarını kocaman aç ve gerin!',en:'Stretch up high!'},{tr:'Beş kere zıpla: one, two, three, four, five!',en:'Jump five times!'},{tr:'Gözlerini kapat, üç derin nefes al.',en:'Close your eyes. Breathe.'}];
function restTick(){const m=P.rest===undefined?20:P.rest;if(!m||$('rest').classList.contains('on'))return;restAcc+=5;if(restAcc>=m*60){restAcc=0;showRest()}}
function showRest(){const r=shuf(RESTS)[0];$('rsAv').innerHTML='';budAv($('rsAv'));$('rsTxt').textContent=r.tr;$('rsEn').textContent=r.en;let n=20;$('rsOk').disabled=true;$('rsOk').textContent=`${n} saniye`;$('rest').classList.add('on');stopSpeech();
  setTimeout(()=>guide(r.en,'Mola zamanı! '+r.tr),400);clearInterval(restT);restT=setInterval(()=>{n--;if(n<=0){clearInterval(restT);$('rsOk').disabled=false;$('rsOk').textContent='Devam edelim!';SFX.ok()}else $('rsOk').textContent=`${n} saniye`},1000)}
$('rsOk').onclick=()=>{$('rest').classList.remove('on');SFX.tap()};

// =============== telaffuz: söyle, yıldızla geri bildirim al ===============
const canMic=()=>micOn&&!!(window.SpeechRecognition||window.webkitSpeechRecognition)&&!noFiles;
function sayCheck(word,out,onDone){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR||rec||!out)return;
  if(!navigator.onLine){out.innerHTML='<small>Mikrofon için internet gerekir.</small>';return}stopSpeech();
  try{rec=new SR();rec.lang='en-US';rec.interimResults=false;rec.maxAlternatives=5}catch(e){rec=null;return}
  out.innerHTML='<span class="pr-l">Dinliyorum… söyle bakalım!</span>';
  rec.onresult=e=>{const alts=[...e.results[0]].map(a=>a.transcript.toLowerCase().trim()),w=word.toLowerCase();
    const best=Math.min(...alts.map(a=>Math.min(lev(a,w),...a.split(/\s+/).map(x=>lev(x,w)))));
    const st=alts.some(a=>a===w||a.split(/\s+/).includes(w)||a.includes(w))?3:best<=Math.max(1,Math.floor(w.length/4))?2:1;
    out.innerHTML=`<span class="pr-s">${'★'.repeat(st)}<i>${'★'.repeat(3-st)}</i></span><b>${st===3?'Mükemmel!':st===2?'Çok iyi!':'Bir daha deneyelim'}</b><small>Duyduğum: “${esc(alts[0]||'…')}”</small>`;
    if(st===3){SFX.ok();say('Perfect!')}else if(st===2){SFX.star();say('Very good! Again!')}else say(`Listen: ${word}. Now you!`);
    P.pron=P.pron||{};P.pron[w]=Math.max(P.pron[w]||0,st);if(st>=2)giveStar();save();onDone&&onDone(st)};
  rec.onerror=e=>{out.innerHTML=`<small>${e.error==='not-allowed'?'Mikrofon izni yok. Ayarlardan açabilirsiniz.':'Duyamadım, tekrar dene!'}</small>`};
  rec.onend=()=>{rec=null;document.querySelectorAll('.pr-mic.live').forEach(b=>b.classList.remove('live'))};
  try{rec.start()}catch(e){rec=null}}
// =============== okul yolu (MEB 2. sınıf üniteleri), aralıklı tekrar, maskotla sohbet ===============
const LVL=[['Hiç bilmiyor','İngilizceyle yeni tanışıyor'],['Birkaç kelime biliyor','Renkler, sayılar gibi birkaç kelime'],['Okulda öğreniyor','Kelimeleri tanıyor, kısa cümleleri anlıyor']];
const lvl=()=>{const p=prof();return p&&p.lv!==undefined?p.lv:1};
const nChoice=()=>age()<=3?2:[2,3,4][lvl()];
const COLW=id=>PAL.find(c=>'c:'+c.en===id);
const wOk=id=>id.startsWith('c:')?!!COLW(id):!!byId(id);
const wEn=id=>id.startsWith('c:')?id.slice(2):byId(id).en;
// ebeveyn paneli: küçük çocuğun kendi bulduğu "büyük" etkinlik → öne alma önerisi (karar ebeveynde)
function renderAgeSug(){const el=$('pAgeSug');if(!el||!P)return;const b=ageBand(),pins=(P.agePin||[]).map(k=>AgeFit.SHELF.find(x=>x.k===k)).filter(Boolean),s=AgeFit.suggest(b,P.sig||{},P.agePin,P.ageNope);
  if(b!=='mini'||(!s&&!pins.length)){el.hidden=true;el.innerHTML='';return}const nm=cardName()||'Çocuğunuz';el.hidden=false;
  el.innerHTML=`<h3>Yaşına göre düzen</h3>${s?`<p class="small" style="margin:0 0 8px">${esc(nm)}, <b>${s.t}</b> etkinliğini kendisi buldu ve ${P.sig[s.k]} kez bitirdi. Renk Tepesi'nde öne alınsın mı?</p><div class="tools" style="justify-content:flex-start"><button class="btn sm" data-apin="${s.k}">Öne al</button><button class="btn sm ghost" data-anope="${s.k}">Şimdilik değil</button></div>`:''}
   ${pins.length?`<p class="small" style="margin:8px 0 4px">Öne alınanlar:</p><div class="tools" style="justify-content:flex-start">${pins.map(x=>`<button class="btn sm ghost" data-aunpin="${x.k}" aria-label="${x.t} öne alınmasın">${x.ic} ${x.t} ✕</button>`).join('')}</div>`:''}`}
$('pAgeSug').addEventListener('click',e=>{const t=e.target.closest('[data-apin],[data-anope],[data-aunpin]');if(!t)return;SFX.tap();
  if(t.dataset.apin){P.agePin=[...new Set([...(P.agePin||[]),t.dataset.apin])];toast('Renk Tepesi\'nde öne alındı')}
  else if(t.dataset.anope)P.ageNope=[...new Set([...(P.ageNope||[]),t.dataset.anope])];
  else P.agePin=(P.agePin||[]).filter(k=>k!==t.dataset.aunpin);save();renderAgeSug()});
// ebeveyn paneli: Gördü → Tanıdı → Öğrendi
function renderLoop(){const el=$('pLoop');if(!el||!P)return;loopDue();const s=WordLoop.summary(srs(),dn(),id=>id.startsWith('c:')?!!COLW(id):!!byId(id));
  const li=id=>`<li lang="en">${esc(wEn(id))}</li>`;
  el.innerHTML=`<h3>Kelime yolculuğu</h3><p class="small" style="margin:0 0 8px">👀 <b>Gördü:</b> boyamada, masalda ya da derste karşılaştı. 👂 <b>Tanıdı:</b> oyunda ilk denemede buldu. ⭐ <b>Öğrendi:</b> başka bir günde yine tanıdı.</p>
   <div class="wl-cols">${WordLoop.STAGES.map(g=>{const L=s[g.k];return `<div class="wl-col wl-${g.k}"><b>${g.ic} ${g.tr}</b><span class="wl-n">${L.length}</span><ul class="words">${L.slice(0,12).map(li).join('')}${L.length>12?`<li>+${L.length-12}</li>`:''}</ul></div>`}).join('')}</div>
   ${s.week.length?`<p class="small"><b>Bu hafta öğrendikleri:</b> <span lang="en">${s.week.map(id=>esc(wEn(id))).join(', ')}</span></p>`:''}
   <p class="small" style="margin-bottom:0">Oyun Adası ve "Birlikte Konuşun" kartı, tekrar zamanı gelen kelimeleri kendiliğinden geri getirir. Çocuğunuz bir kelimeyi evde söylerse konuşma kartında "dedi" düğmesine dokunun.</p>`}
const wTr=id=>id.startsWith('c:')?COLW(id).tr:byId(id).tr;
const wSay=(id,o)=>say(wEn(id),o);
const wVis=id=>id.startsWith('c:')?`<span class="blob" style="background:${COLW(id).c}"></span>`:`<span class="wv" data-pic="${id}">${svgOf(byId(id))}</span>`;
const paintVis=root=>root.querySelectorAll('[data-pic]').forEach(e=>paintC(e,byId(e.dataset.pic)));
const TOUCH_TR={eye:'gözüne',ear:'kulağına',nose:'burnuna',mouth:'ağzına',hand:'eline',foot:'ayağına',tooth:'dişine'};
// İngilizce çoğul: düzensizler sözlükten; zaten çoğul olan kelimeler (socks, glasses, scissors…) olduğu gibi kalır
const PL_IRR={fish:'fish',sheep:'sheep',deer:'deer',moose:'moose',shrimp:'shrimp',salmon:'salmon',starfish:'starfish',jellyfish:'jellyfish',goldfish:'goldfish',triceratops:'triceratops',
 mouse:'mice',goose:'geese',tooth:'teeth',foot:'feet',child:'children',person:'people',man:'men',woman:'women',ox:'oxen',
 wolf:'wolves',leaf:'leaves',scarf:'scarves',knife:'knives',wife:'wives',loaf:'loaves',calf:'calves',half:'halves',shelf:'shelves',
 tomato:'tomatoes',potato:'potatoes',mango:'mangoes',hero:'heroes',volcano:'volcanoes',domino:'dominoes',cactus:'cacti',octopus:'octopuses',bus:'buses',
 snowman:'snowmen',fireman:'firemen',policeman:'policemen',postman:'postmen',spaceman:'spacemen'};
const PL_ALREADY=/(grapes|peas|blocks|slices|meatballs|trousers|shorts|jeans|pants|pajamas|socks|gloves|mittens|glasses|sunglasses|goggles|scissors|crayons|skates|fireworks|candles|headphones|binoculars|stairs|clothes|noodles|chips|sweets|cookies)$/;
const plur=w=>{if(PL_ALREADY.test(w))return w;const i=w.lastIndexOf(' '),h=w.slice(0,i+1),t=w.slice(i+1);
  if(PL_IRR[t])return h+PL_IRR[t];return h+(/(ch|sh|ss|s|x|z)$/.test(t)?t+'es':/[^aeiou]y$/.test(t)?t.slice(0,-1)+'ies':t+'s')};
const artOf=w=>PLURAL.has(w)?'':/^[aeiou]/.test(w)?'an ':'a ';
// aralıklı tekrar: 0..5. kutu, sonraki tekrar 1, 2, 4, 7, 14, 30 gün sonra
const SRS_GAP=[1,2,4,7,14,30];
const srs=()=>P.srs||(P.srs={});
// basamak kuralları kelime-dongu.js'te: aynı gün ikinci kez ilerlemez, yanlış yalnızca bir basamak indirir
function srsSeen(id){const s=srs();if(!s[id])s[id]=WordLoop.seen(null,dn())}
function srsOk(id){const s=srs();s[id]=WordLoop.ok(s[id],dn())}
function srsBad(id){const s=srs();s[id]=WordLoop.miss(s[id],dn())||{b:0,d:dn()+1}}
// oyunda hedef kelime: ilk denemede doğruysa bir basamak ilerler, yanlış denendiyse bir basamak geri
function wordHit(id,wrong){if(!id||!P)return;if(wrong){if(srs()[id]){srsBad(id);save()}return}learn(id);srsOk(id);save()}
// zamanı gelen resimli kelimeler (renkler hariç), yaşa uygun olanlar
function loopDue(){try{if(!P)return [];(P.learned||[]).forEach(id=>{if(!srs()[id]&&byId(id))srsSeen(id)});return WordLoop.due(srs(),dn(),id=>!id.startsWith('c:')&&!!byId(id)&&ageOK(byId(id)))}catch(e){return []}}
const srsDue=()=>Object.keys(srs()).filter(id=>srs()[id].d<=dn()&&wOk(id));
const mastered=id=>((srs()[id]||{}).b||0)>=2;
const uSt=()=>P.units||(P.units={});
const UL=()=>age()<7?PRE_UNITS:UNITS,UOF=u=>u&&u.pre?PRE_UNITS:UNITS,UALL=()=>UNITS.concat(PRE_UNITS);
function uOpen(u){const L=UOF(u),i=L.indexOf(u);if(lvl()===2)return true;if(lvl()===1&&i<3)return true;return i===0||!!uSt()[L[i-1].id]}
const uProg=u=>u.words.filter(w=>srs()[w]).length;
const uMast=u=>u.words.filter(mastered).length;
const uIcon=u=>u.icon||u.words[0];
const uNow=()=>{const L=UL();return L.find(u=>uOpen(u)&&!uSt()[u.id])||L[L.length-1]};
// ana sayfa kartı
function renderPathCard(){const el=$('pathCard');if(!el||!P)return;const u=uNow(),due=srsDue().length;
  el.innerHTML=`<span class="pc-i">${wVis(uIcon(u))}</span><span class="pc-t"><small>${age()<7?'Kelime yolum':'Okul yolum'} · ${u.no}. adım</small><b lang="en">${u.en}</b><i>${esc(u.tr)}</i><span class="bar"><i style="width:${uProg(u)/u.words.length*100}%"></i></span></span>${due?`<em>Tekrar: ${due}</em>`:''}`;paintVis(el)}
$('pathCard').addEventListener('click',()=>{SFX.tap();show('path')});
function renderPath(){const due=srsDue();const pre=age()<7;$('ptIntro').textContent=pre?'Okul öncesi kelime yolu: renkler, ailem, hayvanlar, oyuncaklar… Her adım: kelimelerle tanış, dinle ve bul, oyun arkadaşınla konuş.':'Okuldaki İngilizce dersinin ünite sırası (MEB 2. sınıf). Her ders: kelimelerle tanış, dinle ve bul, oyun arkadaşınla konuş.';const h=$('path').querySelector('.hdr h2');if(h)h.firstChild.textContent=pre?'Kelime yolum':'Okul yolum';
  $('ptRev').innerHTML=due.length?`<button class="btn big" id="ptRevB">Tekrar zamanı! ${due.length} kelime</button><p class="small">Unutmaya başladığın kelimeler. Kısa bir tekrar, kalıcı olmalarını sağlar.</p>`:'<p class="small" style="margin:0">Bugün tekrar edilecek kelime yok. Yeni bir ünite seç!</p>';
  $('ptList').innerHTML=[1,2].map(t=>`<h3 class="sec">${age()<7?(t===1?'Başlangıç':'Biraz daha'):t+'. dönem'}</h3>`+UL().filter(u=>u.term===t).map(u=>{const op=uOpen(u),ok=uSt()[u.id],pr=uProg(u);
    return `<button class="unit${ok?' done':''}${op?'':' lk'}" data-unit="${u.id}"><span class="un-i">${wVis(uIcon(u))}</span><span class="un-t"><small>${u.pre?'Adım':'Ünite'} ${u.no}</small><b lang="en">${esc(u.en)}</b><i>${esc(u.tr)} · ${pr}/${u.words.length} kelime${UL().includes(u)?` · yolculuk ${jrN(u,UL().indexOf(u))}/5${jrCh(u)?' ✓':''}`:''}</i><span class="bar"><i style="width:${pr/u.words.length*100}%"></i></span></span>${ok?'<em>✓</em>':op?'':'<em class="lk">Kilitli</em>'}</button>`}).join('')).join('');
  paintVis($('ptList'))}
$('path').addEventListener('click',e=>{if(e.target.closest('#ptRevB')){SFX.tap();openReview();return}const b=e.target.closest('[data-unit]');if(!b)return;const u=UALL().find(x=>x.id===b.dataset.unit);
  if(!uOpen(u)){SFX.no();toast('Önce bir önceki üniteyi bitir!');return}SFX.tap();openUnit(u)});
// ders: tanış → dinle ve bul → konuş → bitti
// ders kartı: renklerde o renge boyanmış örnek nesneler, isimlerde ilk harf + kısa cümle
const UN_EX=['balloon','car','ball','flower','star','fish'];
const aAn=w=>/^[aeiou]/i.test(w)?'an':'a';
function unCard(id){const col=id.startsWith('c:'),en=wEn(id),c=col?COLW(id).c:null;
  const ex=col?UN_EX.filter(byId).slice(0,3):[];
  return `<div class="un-card un2${col?' col':''}"${col?` style="--uc:${c}"`:''}><button class="un-vis" data-un="hear" aria-label="Tekrar dinle">${wVis(id)}</button>
   <div class="un-w"><b lang="en">${esc(en)}</b>${col?'':`<i class="un-l" lang="en">${esc(en[0].toUpperCase())}${esc(en[0].toLowerCase())}</i>`}</div><span>${esc(wTr(id))}</span>
   ${col?`<div class="un-ex">${ex.map(e=>`<span class="un-x" data-ex="${e}">${svgOf(byId(e))}<small lang="en">${esc(en)} ${esc(byId(e).en)}</small></span>`).join('')}</div>`:`<p class="un-s" lang="en">This is ${aAn(en)} <b>${esc(en)}</b>.</p>`}</div>`}
function unCardPaint(B,id){if(!id.startsWith('c:'))return;const c=COLW(id).c;B.querySelectorAll('[data-ex]').forEach(e=>{const p=byId(e.dataset.ex),f=Object.assign({},colorOf(p));f[p.main]=c;paintWith(e,f)})}
let LS=null;
function openUnit(u){const n=age()<=3?4:6,fresh=u.words.filter(w=>!srs()[w]),weak=u.words.filter(w=>srs()[w]&&!mastered(w));
  let ws=fresh.concat(shuf(weak)).slice(0,n);if(ws.length<3)ws=shuf(u.words).slice(0,n);
  LS={u,ws,steps:['learn','find','chat','done'],s:0,i:0,miss:0,tries:0};show('unit');unRender()}
function openReview(){const ws=shuf(srsDue()).slice(0,8);if(!ws.length)return;LS={u:null,ws,steps:['find','done'],s:0,i:0,miss:0,tries:0,rev:true};show('unit');unRender()}
const unStep=()=>LS.steps[LS.s];
function unNext(){LS.s++;LS.i=0;LS.tries=0;unRender()}
function unRender(){if(!LS)return;const st=unStep(),u=LS.u;
  $('unTitle').innerHTML=LS.rev?'Tekrar zamanı<small>Review</small>':`${u.pre?'Adım':'Ünite'} ${u.no} · <span lang="en">${esc(u.en)}</span><small>${esc(u.tr)}</small>`;
  $('unDots').innerHTML=LS.steps.map((x,j)=>`<i class="${j<=LS.s?'on':''}">${{learn:'Tanış',find:'Dinle ve bul',chat:'Konuş',done:'Bitti'}[x]}</i>`).join('');
  const B=$('unBody');
  if(st==='learn'){const id=LS.ws[LS.i];srsSeen(id);if(!id.startsWith('c:'))learn(id);
    B.innerHTML=`${unCard(id)}<p class="small" style="text-align:center">${LS.i+1} / ${LS.ws.length}</p>${canMic()&&!id.startsWith('c:')?`<div class="pr-row"><button class="btn pr-mic" data-un="say"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg> Sen söyle</button><div class="pr-out" id="prOut"></div></div>`:''}<div class="tools"><button class="btn" data-un="hear">Tekrar dinle</button><button class="btn big" data-un="next">İleri ▸</button></div>`;
    paintVis(B);unCardPaint(B,id);setTimeout(()=>{if(scr==='unit')listenLock($('unit'),d=>guide('',`${wTr(id)}:`,wEn(id),{end:d}),wEn(id)+wTr(id))},250)}
  else if(st==='find'){const id=LS.ws[LS.i],col=id.startsWith('c:');
    const pool=(LS.u?LS.u.words:LS.ws.concat(agePics().map(p=>p.id))).filter(w=>w!==id&&w.startsWith('c:')===col&&wEn(w)!==wEn(id)&&wOk(w));
    const opts=shuf([id,...shuf([...new Set(pool)]).slice(0,nChoice()-1)]);LS.opts=opts;LS.first=true;
    B.innerHTML=`<div class="un-q"><button class="round" data-un="hear" aria-label="Tekrar dinle"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/></svg></button><b>Dinle ve dokun!</b></div><div class="un-opts n${opts.length}">${opts.map(w=>`<button data-pick="${w}">${wVis(w)}</button>`).join('')}</div><p class="small" style="text-align:center">${LS.i+1} / ${LS.ws.length}</p>`;
    paintVis(B);setTimeout(()=>{if(scr==='unit')listenLock($('unit'),d=>findSay(id,d),wEn(id)+' Hangisi?')},300)}
  else if(st==='chat')chatStart();
  else{const N=LS.ws.length,ok=Math.max(0,N-LS.miss),stars=LS.miss===0?3:LS.miss<=2?2:1;
    if(!LS.paid){LS.paid=true;giveStar(stars);hwDone(ok,N,stars);day().wins++;questDo('win');if(LS.u&&LS.u.words.every(w=>srs()[w]))uSt()[LS.u.id]=dn();ageSig('path');if(LS.u)jrMark(LS.u.id,'learn');save()}
    const u=LS.u,full=u&&uSt()[u.id],nx=u&&UOF(u)[UOF(u).indexOf(u)+1],pk=u&&u.words.find(w=>!w.startsWith('c:'));
    B.innerHTML=`<div class="un-done"><div class="sp-av" id="unAv"></div><div class="un-stars">${'★'.repeat(stars)}<span>${'★'.repeat(3-stars)}</span></div><h2>${LS.rev?'Tekrar bitti!':full?'Ünite tamam!':'Ders bitti!'}</h2><p>${ok} / ${N} kelimeyi ilk denemede buldun. +${stars} yıldız</p>${u?`<p class="small">Bu ünitede ${uProg(u)} / ${u.words.length} kelimeyle tanıştın${uMast(u)?`, ${uMast(u)} tanesi artık kalıcı`:''}. ${full?'Kelimeler birkaç gün sonraki kısa tekrarlarla kalıcı olacak.':'Bir ders daha yaparsan ünite tamamlanır.'}</p>`:''}
      <div class="tools">${pk?`<button class="btn" data-un="paint">Bir resim boya</button>`:''}${u&&ACT_SONGS.find(a=>a.unit===u.id||PRE_SONG[a.id]===u.id)?`<button class="btn" data-un="song">Şarkısını söyle</button>`:''}${u&&u.words.filter(w=>!w.startsWith('c:')&&byId(w)).length>=3?`<button class="btn" data-un="play">Ünite oyunu</button>`:''}<button class="btn" data-un="path">Okul yolu</button>${u&&!full?'<button class="btn big" data-un="again">Bir ders daha</button>':nx&&uOpen(nx)?`<button class="btn big" data-un="nextu">Ünite ${nx.no} ▸</button>`:''}</div></div>`;
    budAv($('unAv'));SFX.win();setTimeout(()=>guide('Great job!',full?'Harika! Bu üniteyi bitirdin!':'Harika! Ders bitti!'),300)}}
function findSay(id,end){const o=end?{end}:{};if(id.startsWith('c:'))guide(`Find ${wEn(id)}!`,`${wTr(id)} rengini bul!`,'',o);else guide(`Where is the ${wEn(id)}?`,'Hangisi?','',o)}
$('unBody').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!LS)return;const a=b.dataset.un,st=unStep();
  if(a==='say'){if(rec)return;b.classList.add('live');sayCheck(wEn(LS.ws[LS.i]),$('prOut'));return}
  if(a==='hear'){SFX.tap();if(st==='learn')wSay(LS.ws[LS.i]);else if(st==='find')findSay(LS.ws[LS.i]);return}
  if(a==='next'){SFX.tap();LS.i++;if(LS.i>=LS.ws.length)unNext();else unRender();return}
  if(a==='path'){SFX.tap();show('path');return}
  if(a==='song'){SFX.tap();openSong(ACT_SONGS.find(x=>x.unit===LS.u.id||PRE_SONG[x.id]===LS.u.id).id);return}
  if(a==='play'){SFX.tap();startRun(null,{from:'unit',pool:LS.u.words.filter(w=>!w.startsWith('c:')&&byId(w)),games:['bpop','gpick','paint','count']});return}
  if(a==='again'){SFX.tap();openUnit(LS.u);return}
  if(a==='nextu'){SFX.tap();openUnit(UOF(LS.u)[UOF(LS.u).indexOf(LS.u)+1]);return}
  if(a==='paint'){SFX.tap();openPic(shuf(LS.u.words.filter(w=>!w.startsWith('c:')))[0]);return}
  if(b.dataset.pick&&st==='find'){const id=LS.ws[LS.i];
    if(b.dataset.pick===id){if(LS.first)srsOk(id);if(!id.startsWith('c:'))learn(id);else save();b.classList.add('ok');SFX.ok();say(`Yes! ${cap(wEn(id))}!`);
      $('unBody').querySelectorAll('[data-pick]').forEach(x=>x.disabled=true);setTimeout(()=>{if(scr!=='unit')return;LS.i++;if(LS.i>=LS.ws.length)unNext();else unRender()},1300)}
    else{if(LS.first){LS.first=false;LS.miss++;srsBad(id);missed(id.startsWith('c:')?null:id);save()}SFX.no();nope(b);setTimeout(()=>wSay(id),400)}}
  if(b.dataset.ch!==undefined)chatPick(b);
  if(a==='said')chatSaid()});
// maskotla sohbet: soru → cevabı seç → yüksek sesle söyle
function chatTurns(){const u=LS.u,name=prof().name,ws=LS.ws.filter(w=>!w.startsWith('c:')),T=[];
  const what=(id,others)=>{const p=byId(id),pl=PLURAL.has(p.en)||p.pl,o=shuf(others.filter(x=>x!==id))[0],op=byId(o)||PICS[0];
    const A=w=>pl?`They're ${w}.`:`It's ${artOf(w)}${w}.`;return{q:pl?'What are these?':"What's this?",tr:pl?'Bunlar ne?':'Bu ne?',vis:id,opts:[A(p.en),pl?`They're ${op.en}.`:`It's ${artOf(op.en)}${op.en}.`],ok:0,key:p.en}};
  const pool=u?u.words.filter(w=>!w.startsWith('c:')):[];
  if(u.chat==='hello'){T.push({q:'Hello!',tr:'Merhaba!',opts:['Hello!','Thank you!'],ok:0,key:'hello'});
    if(name)T.push({q:"What's your name?",tr:'Adın ne?',opts:[`I'm ${name}.`,"I'm fine."],ok:0,key:name.toLowerCase()});
    T.push({q:'How are you?',tr:'Nasılsın?',opts:["I'm fine, thank you.",`I'm ${NUMEN[age()-1]}.`],ok:0,key:'fine'});
    T.push({q:'How old are you?',tr:'Kaç yaşındasın?',opts:[`I'm ${NUMEN[age()-1]}.`,"I'm fine."],ok:0,key:NUMEN[age()-1]});
    T.push({q:'Goodbye!',tr:'Hoşça kal!',opts:['Bye bye!','Hello!'],ok:0,key:'bye'})}
  else if(u.chat==='count'){const things=[['apple','apples'],['star','stars'],['balloon','balloons'],['duck','ducks']],mx=age()<=4?5:10;
    shuf(things).slice(0,3).forEach(([id,pl])=>{const n=1+Math.floor(Math.random()*mx),o=shuf([...Array(mx)].map((_,i)=>i+1).filter(x=>x!==n))[0];
      T.push({q:`How many ${pl}?`,tr:'Kaç tane?',count:[id,n],opts:[`${cap(NUMEN[n-1])}!`,`${cap(NUMEN[o-1])}!`],ok:0,key:NUMEN[n-1]})})}
  else if(u.chat==='colour'){shuf(['balloon','ball','car','flower','heart']).slice(0,3).forEach(id=>{const c=shuf(PAL)[0],o=shuf(PAL.filter(x=>x!==c))[0];
    T.push({q:'What colour is it?',tr:'Ne renk?',vis:id,fill:c.c,opts:[`It's ${c.en}.`,`It's ${o.en}.`],ok:0,key:c.en})})}
  else if(u.chat==='touch'){shuf(u.words).slice(0,2).forEach(id=>{const p=byId(id);T.push({q:`Touch your ${p.en}!`,tr:`${p.tr} nerede? Göster!`,pick:shuf([id,...shuf(u.words.filter(x=>x!==id)).slice(0,2)]),ok:id,key:p.en,touch:true})});T.push(what(shuf(ws)[0],pool))}
  else if(u.chat==='like'){shuf(ws).slice(0,2).forEach(id=>{const p=byId(id);T.push({q:`Do you like ${plur(p.en)}?`,tr:`${p.tr} sever misin?`,vis:id,opts:['Yes, I do.',"No, I don't."],ok:-1,key:'yes|no'})});T.push(what(shuf(ws)[0],pool))}
  else shuf(ws).slice(0,3).forEach(id=>T.push(what(id,pool)));
  return T}
function chatStart(){LS.T=chatTurns();LS.t=0;chatTurn()}
function chatTurn(){const t=LS.T[LS.t];if(!t){unNext();return}const B=$('unBody');LS.picked=null;
  let vis='';if(t.count){const p=byId(t.count[0]);vis=`<div class="ch-cnt">${Array(t.count[1]).fill(0).map(()=>`<span class="wv sm" data-pic="${p.id}">${svgOf(p)}</span>`).join('')}</div>`}
  else if(t.vis)vis=`<div class="ch-vis">${svgOf(byId(t.vis))}</div>`;
  const opts=t.pick?`<div class="un-opts n${t.pick.length}">${t.pick.map(w=>`<button data-ch="${w}">${wVis(w)}</button>`).join('')}</div>`:`<div class="ch-opts">${(LS.order=shuf(t.opts.map((_,j)=>j))).map(j=>`<button class="opt" data-ch="${j}" lang="en">${esc(t.opts[j])}</button>`).join('')}</div>`;
  B.innerHTML=`<div class="chat"><div class="ch-m"><div class="bd-av" id="chAv"></div><div class="bd-b"><small>${esc(budName())}</small><p lang="en"><b>${esc(t.q)}</b></p><p class="small">${esc(t.tr)}</p></div></div>${vis}<div id="chArea">${opts}</div><p class="small" style="text-align:center">${LS.t+1} / ${LS.T.length}</p></div>`;
  budAv($('chAv'));paintVis(B);if(t.vis){const v=B.querySelector('.ch-vis');if(t.fill)paintWith(v,Object.fromEntries(keysOf(byId(t.vis)).map(k=>[k,t.fill])));else paintC(v,byId(t.vis))}
  setTimeout(()=>{if(scr!=='unit')return;say(t.q,{end:()=>{if(scr==='unit'&&(lvl()===0||age()<=4)&&VS.mode!=='en')sayTr(t.tr)}})},300)}
function chatPick(b){const t=LS.T[LS.t];if(LS.picked)return;const v=b.dataset.ch;
  const good=t.pick?v===t.ok:(t.ok<0||+v===t.ok);
  if(!good){SFX.no();shake(b);say(t.q);return}
  SFX.ok();b.classList.add('ok');LS.picked=t.pick?null:t.opts[+v];const ans=t.touch?null:LS.picked;
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition,live=micOn&&!!SR&&!noFiles&&!t.touch;
  $('chArea').innerHTML=t.touch?`<p class="ch-say">Şimdi kendi <b>${TOUCH_TR[t.ok]||esc(byId(t.ok).tr)}</b> dokun!</p><div class="tools"><button class="btn big" data-un="said">Dokundum!</button></div>`
    :`<p class="ch-say"><b lang="en">${esc(ans)}</b><span>Şimdi sen söyle!</span></p>${live?'<button class="mic" id="chMic" aria-label="Mikrofon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><div class="heard" id="chHeard">Bas, sonra söyle!</div>':''}<div class="tools"><button class="btn" data-un="model">Tekrar dinle</button><button class="btn big" data-un="said">Söyledim!</button></div>`;
  if(t.touch){say(`Touch your ${byId(t.ok).en}!`)}else{say(ans,{end:()=>{if(scr==='unit'&&!live)sayTr('Şimdi sen söyle!')}})}
  const m=$('unBody').querySelector('[data-un="model"]');if(m)m.onclick=e=>{e.stopPropagation();SFX.tap();say(ans)};
  if(live)$('chMic').onclick=()=>{if(rec)return;stopSpeech();try{rec=new SR();rec.lang='en-US';rec.interimResults=false;rec.maxAlternatives=5}catch(e){rec=null;return}
    $('chMic').classList.add('live');$('chHeard').textContent='Dinliyorum…';let tries=LS.tries||0;
    rec.onresult=e=>{const alts=[...e.results[0]].map(a=>a.transcript.toLowerCase().trim());$('chHeard').textContent='Duyduğum: '+(alts[0]||'…');
      if(t.key.split('|').some(k=>heardOk(alts,k)))chatSaid();else{LS.tries=++tries;if(tries>=3)chatSaid();else{SFX.no();say(ans)}}};
    rec.onerror=()=>{$('chHeard').textContent='Duyamadım, tekrar dene!'};rec.onend=()=>{const x=$('chMic');if(x)x.classList.remove('live');rec=null};try{rec.start()}catch(e){rec=null}}}
function chatSaid(){if(!LS||LS.saidT===LS.t)return;LS.saidT=LS.t;LS.tries=0;SFX.ok();say(shuf(['Great!','Well done!','Super!','Good job!'])[0]);setTimeout(()=>{if(scr!=='unit')return;LS.t++;chatTurn()},1200)}
// sesli okuma: İngilizce cümle okunurken kelimeler sırayla parlar; "Sen oku" çocuğa tempo verir
let raTok=0;
function readAlong(sc,o={}){const ws=[...document.querySelectorAll('#tlNarr .kw')],t=++raTok;if(!ws.length)return say(sc.en,o);
  const rf=(age()<=4?.72:.82)*RF();let i=0;
  const step=()=>{if(t!==raTok)return;ws.forEach((w,j)=>w.classList.toggle('on',j===i));if(i<ws.length){const d=(240+75*ws[i].textContent.length)/rf;i++;setTimeout(step,d)}};
  say(sc.en,{keep:true,end:()=>{if(t!==raTok)return;raTok++;ws.forEach(w=>w.classList.remove('on'));if(o.end)o.end()}});setTimeout(step,200)}
function youRead(){const ws=[...document.querySelectorAll('#tlNarr .kw')],t=++raTok;stopSpeech();sayTr('Şimdi sen oku! Parlayan kelimeyi söyle.',{end:()=>{let i=0;
  const step=()=>{if(t!==raTok)return;ws.forEach((w,j)=>w.classList.toggle('you',j===i));if(i<ws.length){i++;setTimeout(step,900+90*ws[i-1].textContent.length)}else{SFX.ok();toast('Harika okudun!');say('Great reading!')}};step()}})}
$('tlNarr').addEventListener('click',e=>{const k=e.target.closest('.kw');if(k){raTok++;document.querySelectorAll('#tlNarr .kw').forEach(w=>w.classList.remove('on','you'));k.classList.add('on');say(k.textContent.replace(/[^A-Za-z'-]/g,''));return}
  if(e.target.closest('#tlYou')){SFX.tap();youRead()}});

// =============== öğretmen ödevi: sunucusuz bağlantı (öğretmen → veli → çocuk → veli → öğretmen) ===============
const WEB_URL=/^https?:$/.test(location.protocol)?location.origin+location.pathname:'https://billowing-art-1395.evren-zak.workers.dev/';
const b64e=s=>{const b=new TextEncoder().encode(s);let t='';b.forEach(x=>t+=String.fromCharCode(x));return btoa(t).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const b64d=s=>{const t=atob(s.replace(/-/g,'+').replace(/_/g,'/'));return new TextDecoder().decode(Uint8Array.from(t,c=>c.charCodeAt(0)))};
const clean=(v,n)=>String(v||'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,n);
function hwParse(code){try{const j=JSON.parse(b64d(code));const u=UNITS.find(x=>x.id===j.u);if(!u)return null;return{u:u.id,from:clean(j.f,40),due:/^\d{4}-\d{2}-\d{2}$/.test(j.d||'')?j.d:'',id:clean(j.i,12)||String(Date.now())}}catch(e){return null}}
// açılışta adresteki #odev=… okunur, profil yüklenince o profile verilir
(function(){const m=/^#odev=([A-Za-z0-9_-]{4,400})$/.exec(location.hash||'');if(!m)return;const hw=hwParse(m[1]);try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}if(hw)S.set('hwPend',hw)})();
function hwTake(){const hw=S.get('hwPend',null);if(!hw||!P)return;S.set('hwPend',null);if(P.hw&&P.hw.id===hw.id)return;P.hw=Object.assign(hw,{got:dk(),done:null,sent:false});save();
  const u=UNITS.find(x=>x.id===hw.u);setTimeout(()=>{toast(`Öğretmenin ödevi geldi: Ünite ${u.no}`);sayTr('Öğretmeninden bir ödev geldi! Haritadaki yıldıza dokun.');if(scr==='journey')renderWorld()},800)}
const fmtDue=d=>{if(!d)return'';const [y,m,g]=d.split('-').map(Number);return `${g} ${['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'][m-1]}`};
// ---- Ödev Yıldızı: haritada yazısız altın yıldız; bitince yeşil ✓ yıldız ve veliye paylaşılabilir özet kartı ----
function hwStarSvg(done){return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3.5l6 12.3 13.5 2-9.8 9.5 2.3 13.4L24 34.4l-12 6.3 2.3-13.4-9.8-9.5 13.5-2z" fill="${done?'#66bb6a':'#ffca28'}" stroke="#1d2a6b" stroke-width="2.6" stroke-linejoin="round"/>${done?'<path d="M16 24.5l5.5 5.5L32.5 19" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>':'<circle cx="19.5" cy="22" r="2" fill="#1d2a6b"/><circle cx="28.5" cy="22" r="2" fill="#1d2a6b"/><path d="M19.5 27.5q4.5 3.5 9 0" fill="none" stroke="#1d2a6b" stroke-width="2.2" stroke-linecap="round"/>'}</svg>`}
function hwStar(){const hw=P.hw;if(!hw)return;const u=UNITS.find(x=>x.id===hw.u);if(!u)return;SFX.tap();
  if(!hw.done){guide('Your teacher sent you homework!','Öğretmeninden bir ödev var! Hadi başlayalım.');openUnit(u);LS.hw=true;return}
  openGate(()=>hwSummary(),'Ödev özetini paylaşmak için ebeveyn onayı gerekir.')}
function hwText(hw,u){const r=hw.done;return `${prof().name||'Öğrenciniz'} · ${hw.from?hw.from+' ':''}ödevi tamamlandı ✓\nÜnite ${u.no}: ${u.en} (${u.tr})\nİlk denemede ${r.first}/${r.n} kelime, ${r.stars} yıldız · ${r.d}\n— Boya Duy Söyle`}
function hwCardSvg(hw,u){const r=hw.done,p=prof(),W=720,H=900,ws=u.words.slice(0,8),T=(x,y,t,fs,o='')=>`<text x="${x}" y="${y}" font-family="Fredoka,sans-serif" font-weight="700" font-size="${fs}" fill="#1d2a6b" ${o}>${esc(t)}</text>`;
  const av=avHtml(p.av).replace(/^<svg/,'<svg x="40" y="44" width="130" height="130"'),star=hwStarSvg(true).replace('<svg ','<svg x="560" y="40" width="120" height="120" ');
  const pics=ws.map((id,i)=>{const q=byId(id);if(!q)return '';const d=document.createElement('div');d.innerHTML=svgOf(q);paintWith(d,defaultFill(q));const x=40+(i%4)*165,y=470+Math.floor(i/4)*190;
    return `<rect x="${x}" y="${y}" width="150" height="176" rx="20" fill="#fff" stroke="#1d2a6b" stroke-width="3"/>`+d.innerHTML.replace(/^<svg/,`<svg x="${x+15}" y="${y+8}" width="120" height="120"`)+T(x+75,y+160,q.en,26,'text-anchor="middle"')}).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" rx="36" fill="#fff6e0"/><rect x="14" y="14" width="${W-28}" height="${H-28}" rx="28" fill="none" stroke="#ffca28" stroke-width="8"/>${av}${star}`+
    T(190,100,(p.auto?'':p.name)||'Bravo!',46)+T(190,148,'Ödev tamam! ✓',34)+T(40,240,`Ünite ${u.no}: ${u.en}`,40)+T(40,286,`(${u.tr})`,28,'opacity=".75"')+
    T(40,350,`İlk denemede ${r.first}/${r.n} kelime · ★ ${r.stars}`,32)+T(40,400,`${fmtDue(r.d)||r.d}${hw.from?' · '+hw.from:''}`,28,'opacity=".75"')+T(40,450,'Öğrendiği kelimeler:',28)+pics+T(W/2,H-34,'Boya · Duy · Söyle',26,'text-anchor="middle" opacity=".6"')+'</svg>'}
// görsel üret (svg → png) ve paylaş/indir: telefonda paylaşım menüsü, yoksa indir + metni kopyala
function svgPng(svg,w,h){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);c.toBlob(b=>b?res(b):rej(new Error('blob')),'image/png')};im.onerror=rej;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})}
async function shareOrSave(blob,name,text){const f=new File([blob],name,{type:blob.type||'image/png'});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text});return 'shared'}}catch(e){if(e&&e.name==='AbortError')return 'cancel'}
  const u=URL.createObjectURL(blob);dlUrl(u,name);setTimeout(()=>URL.revokeObjectURL(u),4000);if(text)copyText(text);return 'saved'}
async function hwSummary(){const hw=P.hw;if(!hw||!hw.done)return;const u=UNITS.find(x=>x.id===hw.u);if(!u)return;const box=$('jrBox'),svg=hwCardSvg(hw,u);
  box.innerHTML=`<h2>Ödev özeti</h2><div class="hw-sum">${svg.replace(/^<svg xmlns="[^"]+" width="\d+" height="\d+"/,'<svg')}</div><div class="tools"><button class="btn big" id="hwShare">Paylaş</button><button class="btn" id="hwDl">Resim olarak indir</button><button class="btn sm" id="hwX">Kapat</button></div>`;
  box.dataset.k='hw';$('jrDlg').classList.add('on')}
$('jrBox').addEventListener('click',async e=>{const box=$('jrBox');if(box.dataset.k!=='hw')return;const b=e.target.closest('#hwShare,#hwDl,#hwX');if(!b)return;SFX.tap();const hw=P.hw,u=hw&&UNITS.find(x=>x.id===hw.u);
  if(b.id==='hwX'||!u){$('jrDlg').classList.remove('on');box.dataset.k='';return}
  try{const blob=await svgPng(hwCardSvg(hw,u),720,900),name=`odev-unite-${u.no}-${hw.done.d}.png`;let r;
    if(b.id==='hwDl'){const url=URL.createObjectURL(blob);dlUrl(url,name);setTimeout(()=>URL.revokeObjectURL(url),4000);r='saved'}else r=await shareOrSave(blob,name,hwText(hw,u));
    if(r!=='cancel'){hw.sent=true;save();toast(r==='shared'?'Paylaşıldı ✓':'Özet kartı indirildi ✓');$('jrDlg').classList.remove('on');box.dataset.k='';if(scr==='journey')renderWorld()}}catch(x){toast('Özet kartı oluşturulamadı')}});
function renderHwCard(){const el=$('hwCard');if(!el)return;const hw=P&&P.hw;if(!hw||hw.sent){el.hidden=true;return}el.hidden=false;const u=UNITS.find(x=>x.id===hw.u);
  el.className='hwcard'+(hw.done?' done':'');
  el.innerHTML=`<span class="pc-i">${wVis(uIcon(u))}</span><span class="pc-t"><small>${hw.done?'Ödev tamam!':'Öğretmenin ödevi'}${hw.from?' · '+esc(hw.from):''}</small><b>Ünite ${u.no}: <span lang="en">${esc(u.en)}</span></b><i>${hw.done?'Öğretmene bildirmek için dokun (ebeveyn)':hw.due?'Son gün: '+fmtDue(hw.due):'Hadi başlayalım!'}</i></span><em>${hw.done?'Bildir':'Ödev'}</em>`;paintVis(el)}
$('hwCard').addEventListener('click',()=>{const hw=P.hw;if(!hw)return;SFX.tap();const u=UNITS.find(x=>x.id===hw.u);
  if(!hw.done){openUnit(u);LS.hw=true;return}
  openGate(()=>{show('journey');setTimeout(hwSummary,300)},'Ödev sonucunu öğretmene göndermek için ebeveyn onayı gerekir.')});
function hwDone(first,n,stars){const hw=P.hw;if(!hw||hw.done||!LS||!LS.u||LS.u.id!==hw.u)return;hw.done={first,n,stars,d:dk()};save()}
function renderHwMaker(){$('hwUnit').innerHTML=UNITS.map(u=>`<option value="${u.id}">Ünite ${u.no}: ${u.en} (${u.tr})</option>`).join('')}
$('hwMake').onclick=()=>{const from=clean($('hwFrom').value,40),due=$('hwDue').value||'';const code=b64e(JSON.stringify({u:$('hwUnit').value,f:from,d:due,i:Date.now().toString(36)}));
  const url=WEB_URL+'#odev='+code,u=UNITS.find(x=>x.id===$('hwUnit').value);
  const msg=`Sevgili veliler, bu haftanın İngilizce ödevi: Ünite ${u.no} ${u.en} (${u.tr}).${due?' Son gün: '+fmtDue(due)+'.':''} Bağlantıyı çocuğunuzun telefonunda/tabletinde açın, ödev ana sayfada görünecek. Bitince "Bildir"e dokunup sonucu bana gönderebilirsiniz.\n${url}`;
  $('hwOut').innerHTML=`<a href="${esc(url)}" target="_blank" rel="noopener">${esc(url.slice(0,60))}…</a>`;
  if(navigator.share)navigator.share({text:msg}).catch(()=>copyText(msg));else copyText(msg);SFX.ok()};

// =============== ebeveyn hatırlatması: mağaza sürümünde yerel bildirim, web'de takvime ekle ===============
const LN=(()=>{try{return window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.LocalNotifications||null}catch(e){return null}})();
const REM_TXT='Bugün ne öğrendi? Ebeveyn panelinde bu akşamın sorusu sizi bekliyor.';
async function remApply(){if(!LN)return false;try{await LN.cancel({notifications:[{id:7}]})}catch(e){}if(!UI.rem)return true;
  try{const p=await LN.requestPermissions();if(p&&p.display&&p.display!=='granted'){toast('Bildirim izni verilmedi');return false}
    const [h,m]=UI.rem.split(':').map(Number);await LN.schedule({notifications:[{id:7,title:'Boya Duy Söyle',body:REM_TXT,schedule:{on:{hour:h,minute:m},allowWhileIdle:true}}]});return true}catch(e){return false}}
// ---- haftalık veli raporu ----
const wkKey=()=>Math.floor((dn()+3)/7);
function weekRange(off){const out=[];for(let i=6+off;i>=off;i--)out.push(P.days[dkOff(i)]||{sec:0,wins:0,col:0,lis:0,words:[]});return out}
function weekReport(){const a=weekRange(0),b=weekRange(7),sum=(L,f)=>L.reduce((s,d)=>s+(d[f]||0),0);
  return{min:Math.round(sum(a,'sec')/60),pmin:Math.round(sum(b,'sec')/60),days:a.filter(d=>d.sec>60).length,words:[...new Set(a.flatMap(d=>d.words||[]))],pw:[...new Set(b.flatMap(d=>d.words||[]))].length,
    wins:sum(a,'wins'),col:sum(a,'col'),pr:Object.values(P.pron||{}).filter(x=>x>=3).length,lv:Object.values(P.glv||{}).reduce((s,x)=>s+x-1,0)}}
function weekText(){const r=weekReport(),n=(prof()||{}).name||'Çocuğunuz';return r.days?`${n} bu hafta ${r.days} gün oynadı, ${r.words.length} yeni kelimeyle tanıştı ve ${r.wins} oyun kazandı.`:`${n} bu hafta henüz oynamadı. Birlikte 10 dakika boyamaya ne dersiniz?`}
function renderWeekAll(){renderWeek();renderSkills();renderPlanEd()}
function renderPlanEd(){const el=$('pPlan');if(!el||!P)return;const g=(prof()||{}).g,G=P.goals||[],I=P.ints||[];
  el.innerHTML=`<h3>Öğrenme planı</h3><p class="small" style="margin:0 0 6px">Ana sayfadaki "Senin için" rafı bu seçimlere göre hazırlanır.</p><label class="f">Hedefler</label><div class="pl-c">${GOALS.map(([id,t])=>`<button data-pg="${id}" class="${G.includes(id)?'sel':''}" aria-pressed="${G.includes(id)}">${t}</button>`).join('')}</div><label class="f">İlgi alanları</label><div class="pl-c">${INTS.map(x=>`<button data-pi="${x[0]}" class="${I.includes(x[0])?'sel':''}" aria-pressed="${I.includes(x[0])}">${intLabel(x)}</button>`).join('')}</div>`}
$('pPlan').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!P)return;SFX.tap();if(b.dataset.pg)P.goals=tog(P.goals||[],b.dataset.pg);else if(b.dataset.pi)P.ints=tog(P.ints||[],b.dataset.pi);else return;save();renderPlanEd()});
// ---- Haftalık Gelişim Kartı: tamamen cihazda (Canvas) üretilen paylaşılabilir PNG; fotoğraf, soyad, yaş yok ----
// Türkçe ilgi eki: Ela → Ela'nın, Can → Can'ın, Ömer → Ömer'in, Duru → Duru'nun
const trGen=n=>{const v=(n.toLocaleLowerCase('tr').match(/[aıoueiöü]/g)||['e']).pop(),k=/[aıoueiöü]$/.test(n.toLocaleLowerCase('tr'))?'n':'',m={a:'ı',ı:'ı',o:'u',u:'u',e:'i',i:'i',ö:'ü',ü:'ü'}[v];return `${n}'${k}${m}n`};
const cardName=()=>{const p=prof();if(!p||p.auto)return '';return String(p.name||'').trim().split(/\s+/)[0]||''};
function wkCardData(){const r=weekReport(),a=weekRange(0),from=Date.now()-7*864e5;
  const drw=gnL().filter(e=>e.t>=from).length,tl=a.reduce((s,d)=>s+(d.tl||0),0);
  return {words:r.words.length,ws:r.words.map(byId).filter(p=>p&&p.th!=='numbers').slice(0,6),draw:drw+r.col,tales:tl,days:r.days}}
const svgImg=svg=>new Promise(res=>{const im=new Image();const s=new XMLSerializer().serializeToString(new DOMParser().parseFromString(svg,'image/svg+xml').documentElement);
  im.onload=()=>res(im);im.onerror=()=>res(null);im.src=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}))});
const picSvg=p=>{const d=document.createElement('div');d.innerHTML=svgOf(p);paintWith(d,defaultFill(p));const s=d.querySelector('svg');s.setAttribute('xmlns','http://www.w3.org/2000/svg');return s.outerHTML};
async function wkCardMake(o={}){const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),F='Fredoka,"Trebuchet MS",sans-serif',D=wkCardData();
  try{await Promise.all(['500 40px Fredoka','700 40px Fredoka'].map(f=>document.fonts.load(f)))}catch(e){}
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#fff4d1');g.addColorStop(.55,'#e3f4ff');g.addColorStop(1,'#ffe3ef');x.fillStyle=g;x.fillRect(0,0,W,H);
  // yumuşak süs: noktalar ve güneş
  x.fillStyle='#ffd54f';x.beginPath();x.arc(W-120,130,70,0,7);x.fill();[[90,220,'#a5d6a7'],[160,1180,'#f8bbd0'],[960,1080,'#b3e5fc'],[880,330,'#ffe082']].forEach(([a,b2,col])=>{x.fillStyle=col;x.beginPath();x.arc(a,b2,26,0,7);x.fill()});
  const rr=(X,Y,w,h,r,fill,st)=>{x.beginPath();if(x.roundRect)x.roundRect(X,Y,w,h,r);else x.rect(X,Y,w,h);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=6;x.stroke()}};
  x.textAlign='center';x.fillStyle='#1d2a6b';x.font=`600 44px ${F}`;x.fillText('Boya · Duy · Söyle',W/2,120);
  const nm=o.name===false?'':cardName();x.font=`700 76px ${F}`;x.fillText(nm?`${trGen(nm)} haftası`:'Küçük ressamımızın haftası',W/2,230);
  const bear=byId('bear')||PICS[0],bi=await svgImg(picSvg(bear));if(bi)x.drawImage(bi,70,1040,230,230);
  const M=myMascot();if(M){const mi=await svgImg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">${mascotSvg(M)}</svg>`);if(mi)x.drawImage(mi,W-300,1040,230,230)}
  // üç büyük sayı
  const st=[[D.words,'yeni İngilizce','kelime','#43a047'],[D.draw,'çizim ve','boyama','#1e88e5'],[D.tales,'masal','','#e53935']];
  st.forEach(([n,a1,a2,col],i)=>{const X=70+i*320,Y=300;rr(X,Y,300,300,40,'#fff','#1d2a6b');x.fillStyle=col;x.font=`700 130px ${F}`;x.fillText(String(n),X+150,Y+160);x.fillStyle='#1d2a6b';x.font=`500 38px ${F}`;x.fillText(a1,X+150,Y+225);if(a2)x.fillText(a2,X+150,Y+268)});
  // kelimeler
  x.fillStyle='#1d2a6b';
  if(D.ws.length){x.font=`600 44px ${F}`;x.fillText('Bu hafta tanıştığı kelimeler',W/2,690);
    const n=D.ws.length,cw=150,gap=18,row=Math.min(n,3),Y0=730;
    for(let i=0;i<n;i++){const r2=Math.floor(i/3),k=i%3,inRow=Math.min(3,n-r2*3),X=W/2-(inRow*cw+(inRow-1)*gap)/2+k*(cw+gap),Y=Y0+r2*150;
      rr(X,Y,cw,135,28,'#fff','#1d2a6b');const im=await svgImg(picSvg(D.ws[i]));if(im)x.drawImage(im,X+35,Y+6,80,80);x.fillStyle='#1d2a6b';x.font=`600 32px ${F}`;x.fillText(D.ws[i].en,X+cw/2,Y+120)}}
  else{x.font=`600 48px ${F}`;x.fillText(D.days?'Harika bir hafta oldu!':'Bu hafta birlikte başlayalım!',W/2,780);x.font=`500 38px ${F}`;x.fillText('Her gün 10 dakika boyamak yeter.',W/2,845)}
  const end=new Date(),st0=new Date(Date.now()-6*864e5),fm=d=>d.toLocaleDateString('tr-TR',{day:'numeric',month:'long'});
  x.fillStyle='#4a5590';x.font=`500 34px ${F}`;x.fillText(`${fm(st0)} – ${fm(end)}`,W/2,1110);x.font=`500 30px ${F}`;x.fillText('reklamsız · çevrimdışı · çocuk dostu',W/2,1160);
  return c}
async function wkCardOpen(){let name=true;const draw=async()=>{const c=await wkCardMake({name});const url=c.toDataURL('image/png');
    $('jrBox').innerHTML=`<h2>Haftalık gelişim kartı</h2><img class="fam-img" id="wkImg" src="${url}" alt="Haftalık gelişim kartı"><label class="wk-nm"><input type="checkbox" id="wkNm"${name?' checked':''}${cardName()?'':' disabled'}> İsim görünsün</label><p class="small">Kart bu telefonda hazırlandı; hiçbir yere gönderilmedi. Fotoğraf, soyad ya da yaş içermez.</p><div class="tools"><button class="btn" id="wkX">Kapat</button><button class="btn big" id="wkGo">Paylaş / kaydet</button></div>`;
    $('jrDlg').classList.add('on');$('wkX').onclick=()=>$('jrDlg').classList.remove('on');$('wkNm').onchange=e=>{name=e.target.checked;draw()};
    $('wkGo').onclick=()=>new Promise(res=>c.toBlob(res,'image/png')).then(async bl=>{const fn=`haftalik-kart-${dk()}.png`;try{const f=new File([bl],fn,{type:'image/png'});
      if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Boya Duy Söyle · haftalık kart'});return}}catch(e){if(e&&e.name==='AbortError')return}
      const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=fn;document.body.appendChild(a);a.click();a.remove();toast('Kart indirildi')})};
  await draw()}
function renderWeek(){const el=$('pWk');if(!el||!P)return;const r=weekReport(),d=r.min-r.pmin,ws=r.words.map(byId).filter(Boolean).slice(0,10);
  el.innerHTML=`<h3>Haftalık rapor</h3><p style="margin:2px 0 8px"><b>${esc(weekText())}</b></p>
  <div class="wk-g"><div><b>${r.min} dk</b><span>bu hafta${r.pmin||r.min?` · geçen hafta ${r.pmin} dk`:''}${d?` <em class="${d>0?'up':'dn'}">${d>0?'▲':'▼'} ${Math.abs(d)}</em>`:''}</span></div><div><b>${r.words.length}</b><span>yeni kelime${r.pw?` · geçen hafta ${r.pw}`:''}</span></div><div><b>${r.col}</b><span>boyanan resim</span></div><div><b>${r.pr}</b><span>kelimeyi kusursuz söyledi</span></div></div>
  ${ws.length?`<p class="small" style="margin:8px 0 4px">Bu hafta tanıştığı kelimeler:</p><div class="wk-w">${ws.map(p=>`<span lang="en">${esc(p.en)}</span>`).join('')}</div>`:''}
  ${wkLoopHtml()}
  <div class="tools" style="justify-content:flex-start"><button class="btn sm" id="wkShare">Raporu paylaş</button><button class="btn sm" id="wkCard">🖼️ Görsel kart</button>${wkCardIds().length?'<button class="btn sm" id="wkWords">🖨️ Kelime kartları</button>':''}</div>`;
  $('wkShare').onclick=async()=>{const t=`Boya Duy Söyle · haftalık rapor\n${weekText()}\nSüre: ${r.min} dk · Boyanan resim: ${r.col}${ws.length?'\nKelimeler: '+ws.map(p=>p.en).join(', '):''}`;try{if(navigator.share){await navigator.share({text:t});return}}catch(e){}copyText(t)};
  $('wkCard').onclick=()=>{SFX.tap();wkCardOpen()};
  if($('wkWords'))$('wkWords').onclick=()=>{SFX.tap();wkWordsOpen()};
  P.wkSeen=wkKey();save();const L=$('toParent');if(L)L.classList.remove('dot')}
function wkBadge(){const L=$('toParent');if(!L||!P)return;const g=new Date().getDay();L.classList.toggle('dot',(g===0||g===1)&&P.wkSeen!==wkKey()&&weekReport().days>0)}
let wkSched=false;
async function wkApply(force){if(!LN||(wkSched&&!force))return;wkSched=true;try{await LN.cancel({notifications:[{id:8}]})}catch(e){}if(!UI.wk)return;
  try{if(force){const p=await LN.requestPermissions();if(p&&p.display&&p.display!=='granted'){toast('Bildirim izni verilmedi');return}}
    await LN.schedule({notifications:[{id:8,title:'Haftalık rapor hazır',body:weekText()+' Ayrıntılar ebeveyn panelinde.',schedule:{on:{weekday:1,hour:19,minute:0},allowWhileIdle:true}}]})}catch(e){}}
function renderRem(){$('sWk').innerHTML=`<span style="min-width:7.5em">Haftalık rapor</span><button data-wk="1"${UI.wk?' class="sel"':''}>Açık</button><button data-wk="0"${UI.wk?'':' class="sel"'}>Kapalı</button>`;
  $('sWkD').textContent=LN?'Açıkken her pazar 19:00\'da size haftanın kısa özeti bildirim olarak gelir.':'Her pazar ve pazartesi ebeveyn panelinde haftalık rapor kartı hazır olur; kilit simgesinde küçük bir nokta görünür. (Bildirim, telefon uygulamasında gelir.)';segHtml('sRem',[['','Kapalı'],['17:30','17:30'],['18:30','18:30'],['19:30','19:30']],UI.rem||'','rm');
  $('sRemD').textContent=LN?'Telefonunuza her gün seçtiğiniz saatte tek bir nazik bildirim gelir; çocuğa değil, size. Ödül ya da baskı içermez.':'Web sürümü kapalıyken bildirim gönderemez. "Takvime ekle" ile telefonunuzun takviminde her gün aynı saatte bir hatırlatıcı oluşturabilirsiniz.';
  $('sIcs').hidden=!!LN||!UI.rem}
$('sWk').addEventListener('click',e=>{const b=e.target.closest('[data-wk]');if(!b)return;e.stopPropagation();UI.wk=b.dataset.wk==='1';saveUI();SFX.tap();renderRem();if(LN)wkApply(true).then(()=>{if(UI.wk)toast('Haftalık rapor her pazar 19:00\'da gelecek')})});
$('sRem').addEventListener('click',async e=>{const b=e.target.closest('[data-rm]');if(!b)return;e.stopPropagation();UI.rem=b.dataset.rm;saveUI();SFX.tap();renderRem();if(LN&&await remApply()&&UI.rem)toast(`Her gün ${UI.rem}'da hatırlatılacak`)});
$('sIcs').onclick=()=>{const [h,m]=(UI.rem||'18:30').split(':'),d=new Date(),p=n=>String(n).padStart(2,'0'),st=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${h}${m}00`,now=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Boya Duy Soyle//TR','BEGIN:VEVENT','UID:hatirlatma-'+Date.now()+'@boyaduysoyle','DTSTAMP:'+now,'DTSTART:'+st,'DURATION:PT10M','RRULE:FREQ=DAILY','SUMMARY:Boya Duy Söyle: bu akşamın sorusu','DESCRIPTION:'+REM_TXT,'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:'+REM_TXT,'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const u=URL.createObjectURL(new Blob([ics],{type:'text/calendar'})),a=document.createElement('a');a.href=u;a.download='boya-duy-soyle-hatirlatma.ics';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('Takvim dosyası indirildi; açıp kaydedin')};

// =============== oyun dünyası ===============
function renderGames(){const L=cfg().g.filter(g=>GDEF[g]&&GAMES[g]);
  const card=g=>{const d=GDEF[g],l=glv(g);return `<button data-gm="${g}"><span class="gm-i${d.ico?' gm-pk':''}">${d.ico?jbClean(d.ico()):svgOf(byId(d.ic)||PICS[0])}</span><b>${d.tr}</b><small lang="en">${d.en}</small>${d.lv?`<span class="gm-lv" aria-label="Seviye ${l}">${[1,2,3].map(i=>`<i class="${i<=l?'on':''}">★</i>`).join('')}</span>`:''}${d.nw?'<em>Yeni</em>':''}</button>`};
  const ab=ageBand(),rk=g=>AgeFit.rank(ab,g),cr=c=>Math.min(99,...L.filter(g=>(GDEF[g].cat||'ing')===c).map(rk));
  $('gmList').innerHTML=GCAT.slice().sort((a,b)=>cr(a[0])-cr(b[0])).map(([c,t])=>{const G=L.filter(g=>(GDEF[g].cat||'ing')===c).sort((x,y)=>(rk(x)-rk(y))||(GDEF[y].nw?1:0)-(GDEF[x].nw?1:0));return G.length?`<h3>${t} <small>${G.length} oyun</small></h3><div class="gm-g">${G.map(card).join('')}</div>`:''}).join('');
  $('gmList').querySelectorAll('[data-gm]').forEach(b=>{if(!GDEF[b.dataset.gm].ico)paintC(b.querySelector('.gm-i'),byId(GDEF[b.dataset.gm].ic)||PICS[0])})}
RENDER.games=renderGames;RENDER.journey=renderJourney;
$('gmList').addEventListener('click',e=>{const b=e.target.closest('[data-gm]');if(!b)return;SFX.tap();if(GDEF[b.dataset.gm]&&GDEF[b.dataset.gm].scr){GAMES[b.dataset.gm]();return}startRun(b.dataset.gm,{from:'hub'})});
$('gmMix').onclick=()=>{SFX.tap();surprise()};
$('toGames').onclick=()=>{SFX.tap();show('games')};
// ---- Senin için: hedef ve ilgi alanlarına göre kişisel raf ----
const GOAL_GO={ing:{t:'Kelime oyunu',s:'5 görevlik tur',ic:'balloon',go:()=>startRun(null,{from:'foryou',games:['bpop','feed','gpick','paint'].filter(g=>GAMES[g]&&cfg().g.concat('gpick').includes(g)),pool:fyPool().map(p=>p.id)})},
 okul:{t:age()<7?'Kelime yolum':'Okul yolum',s:'Sıradaki adım',ic:'backpack',go:()=>show('path')},
 harf:{t:'Harfler ve sayılar',s:'Harf ve sayı oyunları',ic:'pencil',go:()=>startRun(null,{from:'foryou',games:['bubble','letter','trace','count','add','more','pattern'].filter(g=>GAMES[g]&&cfg().g.includes(g))})},
 boya:{t:'Atölye',s:'Serbest boyama',ic:'crayons',go:()=>tabGo('atelier')},
 deger:{t:'Duygular',s:'Duygu oyunu ve değerler',ic:'heart',go:()=>GAMES.feel&&cfg().g.includes('feel')?startRun('feel',{from:'foryou'}):tabGo('values')},
 masal:{t:'Masal zamanı',s:'Sesli masallar',ic:'moon',go:()=>tabGo('tales')}};
// sesli menü: okuyamayan çocuk için sekme adı Türkçe ve İngilizce söylenir (6 yaşa kadar)
const TAB_V={journey:['Journey','Yolculuk'],home:['Colouring','Boyama'],atelier:['Art studio','Atölye'],tales:['Stories','Masallar'],values:['Kindness','Değerler'],listen:['Listen','Dinle'],album:['My art wall','Sanat Duvarım'],games:['Games','Oyunlar']};
function tabSay(t){const v=TAB_V[t];if(!v||!P||age()>6||t===scr)return;try{guide(v[0]+'!',v[1])}catch(e){}}
// bölgeye git: gezinme yalnız haritadan (ve harita içi kısayollardan)
const tabGo=t=>{JR.back=false;JR.pend=null;tabSay(t);show(t,{tab:1})};
document.addEventListener('bds-go',e=>{if(e.detail)tabGo(e.detail)});
function fyPool(){const I=(P.ints||[]).map(k=>INTS.find(x=>x[0]===k)).filter(Boolean),th=I.flatMap(x=>x[3]);const L=agePics().filter(p=>th.includes(p.th));return L.length>=4?L:[]}
function renderForYou(){const el=$('forYou');if(!el||!P)return;const G=(P.goals||[]).filter(g=>GOAL_GO[g]);
  // raf hiç boş kalmasın: seçilen hedeflerin yanına yaşa uygun öneriler eklenir, en az 4 kart
  for(const g of (age()<5?['masal','boya','ing']:['masal','harf','deger','boya']))if(G.length>=2)break;else if(!G.includes(g))G.push(g);
  let pool=fyPool();if(!pool.length)pool=agePics().filter(p=>p.th!=='numbers');el.hidden=false;
  const un=pool.filter(p=>!hasFill(p)),paint=shuf(un.length>=2?un:pool).slice(0,Math.max(2,5-G.length));
  el.innerHTML=`<h3>Senin için</h3><div class="fy-l">${G.map(g=>{const d=GOAL_GO[g];return `<button class="fy fy-g" data-fy="${g}"><span class="fy-i">${svgOf(byId(d.ic)||PICS[0])}</span><b>${d.t}</b><small>${d.s}</small></button>`}).join('')}${paint.map(p=>`<button class="fy fy-p" data-fp="${p.id}"><span class="fy-i">${svgOf(p)}</span><b lang="en">${esc(p.en)}</b><small>Boya</small></button>`).join('')}</div>`;
  el.querySelectorAll('.fy-g .fy-i').forEach(s=>paintC(s,byId(GOAL_GO[s.parentNode.dataset.fy].ic)||PICS[0]))}
$('forYou').addEventListener('click',e=>{const b=e.target.closest('.fy');if(!b)return;SFX.tap();if(b.dataset.fp)openPic(b.dataset.fp);else{try{GOAL_GO[b.dataset.fy].go()}catch(x){show('games')}}});

// ---- Ebeveyn: beceri haritası, gelişim adımları ve evde öneriler ----
const SKILLS=[
 {id:'kel',t:'Kelime bilgisi',ic:'book',pts:()=>(P.learned||[]).length*2,next:['İlk 10 kelimeyi öğrenmek','Renkleri ve hayvanları İngilizce söylemek','Bir ünitedeki tüm kelimeleri tanımak','Kelimeleri farklı günlerde hatırlamak','Kelimelerle kısa cümle kurmak'],ev:'Evde gördüğünüz nesneleri İngilizce sorun: "What is this?" Doğru söyleyince alkışlayın.'},
 {id:'din',t:'Dinleme ve konuşma',ic:'ear',pts:()=>cw('ing')+Object.keys(P.pron||{}).length*2,next:['Dinleyip doğru resmi bulmak','Kısa komutları anlamak (Show me…)','Kelimeyi yüksek sesle tekrar etmek','Telaffuzda 2 yıldız almak','Basit soruya cevap vermek'],ev:'Arabada ya da yemekte bir İngilizce şarkıyı birlikte söyleyin; çocuk hareketleri yapsın.'},
 {id:'harf',t:'Harfler ve okuma',ic:'pencil',pts:()=>cw('harf'),next:['Harfleri tanımak','Harf seslerini duymak','Kelimenin ilk harfini bulmak','Harfi çizerek yazmak','Kısa kelime okumak'],ev:'Tabelalarda ve kitap kapaklarında tanıdığı harfleri birlikte avlayın.'},
 {id:'mat',t:'Sayılar ve düşünme',ic:'blocks',pts:()=>cw('mat'),next:['1–5 arası saymak','Çok ve az olanı ayırt etmek','Örüntüyü tamamlamak','1–10 arası saymak ve toplamak','Basit problemleri çözmek'],ev:'Sofrayı kurarken tabakları birlikte sayın: "One, two, three!" Kim daha çok bezelye aldı, karşılaştırın.'},
 {id:'duy',t:'Duygular ve değerler',ic:'heart',pts:()=>cw('duygu')+Object.keys(P.feel||{}).length*2,next:['Duyguları yüzlerden tanımak','Kendi duygusunu söylemek','Bir olayın nasıl hissettirdiğini tahmin etmek','Sakinleşme yollarını bilmek','Arkadaşına empatiyle yaklaşmak'],ev:'Akşam "Bugün seni en çok ne mutlu etti?" diye sorun ve sizin cevabınızı da paylaşın.'},
 {id:'bil',t:'Bilim ve dünya',ic:'earth',pts:()=>cw('bilim')+(P.gw&&P.gw.where||0),next:['Hayvanların yaşadığı yerleri bilmek','Hava durumunu söylemek','Bitkilerin nasıl büyüdüğünü anlamak','Yer bildiren kelimeler (on, under, in)','Neden-sonuç ilişkisi kurmak'],ev:'Bir saksıya fasulye ekip her gün birlikte bakın; büyümeyi İngilizce anlatın: "It is growing!"'},
 {id:'yar',t:'Yaratıcılık',ic:'crayons',pts:()=>(P.done||[]).length+(P.mixes||[]).length*2,next:['İlk resmini boyamak','Renkleri isimleriyle seçmek','Kendi renk karışımını yapmak','Bir sahneyi baştan sona boyamak','Boyadığı resmi İngilizce anlatmak'],ev:'Boyadığı resmi buzdolabına asın ve İngilizce anlatmasını isteyin: "Tell me about it!"'}];
const cw=c=>Object.entries(P.gw||{}).reduce((s,[g,n])=>s+((GDEF[g]&&(GDEF[g].cat||'ing'))===c?n:0),0);
const SK_T=[0,6,18,40,80],SK_N=['Başlıyor','Gelişiyor','İyi','Çok iyi','Uzman'];
function renderSkills(){const el=$('pSkill');if(!el||!P)return;
  const R=SKILLS.map(s=>{const p=s.pts();let l=0;while(l<4&&p>=SK_T[l+1])l++;const nx=l<4?SK_T[l+1]:SK_T[4],pv=SK_T[l],pc=l>=4?100:Math.round((p-pv)/(nx-pv)*100);return {s,p,l,pc}});
  const low=R.slice().sort((x,y)=>x.l-y.l||x.p-y.p)[0];
  el.innerHTML=`<h3>Beceri haritası</h3><p class="small" style="margin:0 0 8px">Oynadıkça dolar. Her alanda sıradaki gelişim adımı ve evde deneyebileceğiniz bir öneri var.</p>
  <div class="sk-l">${R.map(({s,l,pc})=>`<details class="sk"><summary><span class="sk-i">${svgOf(byId(s.ic)||PICS[0])}</span><span class="sk-t"><b>${s.t}</b><small>${SK_N[l]} · ${l+1}/5</small><span class="sk-b"><i style="width:${Math.max(4,(l*20+pc/5))}%"></i></span></span></summary><p><b>Sıradaki adım:</b> ${s.next[Math.min(l,4)]}</p><p><b>Evde deneyin:</b> ${s.ev}</p></details>`).join('')}</div>
  <p class="sk-tip"><b>Bu hafta önerimiz:</b> ${low.s.t}. ${low.s.ev}</p>`;
  el.querySelectorAll('.sk-i').forEach((x,i)=>paintC(x,byId(R[i].s.ic)||PICS[0]))}
function renderGamesCard(){const el=$('toGames');if(!el||!P)return;const L=cfg().g.filter(g=>GDEF[g]&&GDEF[g].lv),st=L.reduce((a,g)=>a+glv(g),0);
  el.innerHTML=`<span class="gc-i">${['balloon','banana','fish'].map(id=>byId(id)?`<span>${svgOf(byId(id))}</span>`:'').join('')}</span><span class="gc-t"><small>Oyun dünyası</small><b>${L.length+cfg().g.length-L.length} oyun</b><i>${st} / ${L.length*3} seviye yıldızı</i></span><em>Oyna</em>`;
  el.querySelectorAll('.gc-i>span').forEach((s,i)=>paintC(s,byId(['balloon','banana','fish'][i])))}

window.addEventListener('offline',()=>toast('İnternet yok. Boyama, oyunlar, masallar ve şarkılar çalışmaya devam eder.'));
window.addEventListener('online',()=>toast('İnternet geri geldi.'));
// =============== yolculuk: bölüm haritası (adım adım ilerleyen macera yolu) ===============
// her ünite bir bölüm: Tanış → Boya → Oyna → Çiz → Söyle → Hazine sandığı. Etkinlik bitince durak işaretlenir.
const JR_SCN={p1:'meadow',p2:'home',p3:'meadow',p4:'home',p5:'home',p6:'meadow',p7:'snow',p8:'snow',p9:'night',p10:'night',u1:'home',u2:'meadow',u3:'home',u4:'night',u5:'meadow',u6:'meadow',u7:'home',u8:'sea',u9:'meadow',u10:'meadow'};
// bölüm masalı: girişte kısa bir dert, sandıkta mutlu son (bu uygulama için yazıldı)
const JR_TALE={
 p1:['Gökkuşağının renkleri kaybolmuş! Her durakta bir rengi geri getirelim.','Gökkuşağı yeniden rengârenk! Teşekkürler!'],
 p2:['Bugün büyük aile pikniği var. Herkesi tek tek çağıralım!','Bütün aile piknikte buluştu. Ne güzel bir gün!'],
 p3:['Çiftlikte horoz sesini kaybetmiş! Hayvanlara sorarak sesini bulalım.','Horoz yine ötüyor: kukuriku! Çiftlik sana teşekkür ediyor.'],
 p4:['Oyuncak kutusu dağılmış. Oyuncakları yerine yerleştirelim!','Oyuncak kutusu tertemiz. Haydi şimdi oyun zamanı!'],
 p5:['Ayıcık çok acıkmış! Ona lezzetli bir sofra hazırlayalım.','Ayıcık karnını doyurdu ve sana kocaman sarıldı!'],
 p6:['Maskotumuz dans etmek istiyor. Vücudumuzu tanıyarak ısınalım!','Kollar, ayaklar, eller hazır. Dans başlasın!'],
 p7:['Bulutlar karıştı: güneş mi, yağmur mu, kar mı? Havayı çözelim!','Gökkuşağı çıktı! Hava artık çok güzel.'],
 p8:['Kar yağıyor ama giysiler kayıp! Dışarı çıkmak için hazırlanalım.','Sıkı sıkı giyindin. Hadi kardan adam yapalım!'],
 p9:['Uzay roketi kalkmak için geri sayıma hazır. Saymayı öğrenelim!','5, 4, 3, 2, 1... Roket uçtu! Bravo!'],
 p10:['Şekiller şatosunun kapısı kilitli. Anahtar şekilleri bulalım!','Şato kapısı açıldı! İçeride bir hazine var.'],
 u1:['Kelime kutusu devrildi! Kelimeleri tek tek toplayalım.','Bütün kelimeler kutuya döndü. Harika iş!'],
 u2:['Yeni okulda yeni arkadaşlar! Herkesle tanışalım.','Artık çok arkadaşın var. Hello, friends!'],
 u3:['Sınıfta ders başlamak üzere ama eşyalar saklanmış!','Her şey yerinde, ders başlayabilir!'],
 u4:['Balonlar uçup gidiyor! Sayarak hepsini yakalayalım.','On balonun hepsi geri geldi. Süper sayış!'],
 u5:['Ressamın boyaları karışmış. Renkleri ayıralım!','Ressam tablosunu bitirdi. Çok güzel olmuş!'],
 u6:['Parkta oyun zamanı! Ama önce oyuncakları bulmalıyız.','Parkta herkes oynuyor. Ne eğlenceli!'],
 u7:['Robot arkadaşımız vücudunu tanımak istiyor. Ona yardım edelim!','Robot artık göz, kulak, el ve ayağı biliyor!'],
 u8:['Evcil hayvanlar dükkânında kapılar açık kalmış!','Bütün minikler yuvasına döndü. Aferin!'],
 u9:['Meyve bahçesinde hasat günü! Sepetleri dolduralım.','Sepetler dopdolu. Afiyet olsun!'],
 u10:['Hayvanat bahçesinde hayvanlar saklambaç oynuyor!','Herkesi buldun! Hayvanlar sana el sallıyor.']};
const JR_K={learn:{t:'Tanış',en:'Meet',q:'win'},paint:{t:'Boya',en:'Colour',q:'col'},play:{t:'Oyna',en:'Play',q:'win'},draw:{t:'Çiz',en:'Draw',q:'art'},trace:{t:'İz sür',en:'Trace',q:'art'},song:{t:'Söyle',en:'Sing',q:'art'},tale:{t:'Masal',en:'Story',q:'art'},hunt:{t:'Ev avı',en:'Hunt',q:'win'},chest:{t:'Sandık',en:'Treasure',q:''}};
// bölümün durakları: 3 yaşta "Çiz" yerine "İz sür"; 5. durak bölümden bölüme değişir (şarkı, masal, ev avı)
function jrOrder(ci){const v=['song','tale','song','hunt'][ci%4];return ['learn','paint','play',age()<=3?'trace':'draw',v==='hunt'&&!AP().fam.includes('hunt')?'tale':v,'chest']}
const jrSt=()=>{const s=P.jr||(P.jr={d:{},ch:{},seen:{}});s.q=s.q||{};s.days=s.days||[];return s};
const jrDone=(u,k)=>!!((jrSt().d[u.id]||{})[k]);
const jrCh=u=>!!jrSt().ch[u.id];
const jrN=(u,ci)=>jrOrder(ci).filter(k=>k!=='chest'&&jrDone(u,k)).length;
function jrOpenCh(L,i){return i===0||jrCh(L[i-1])||uOpen(L[i])}
const jrPaintable=id=>{const p=byId(id);return p&&keysOf(p).length?p:null};
function jrPic(u){const w=u.words.map(jrPaintable).find(Boolean);return w||byId(u.words.includes('c:red')||u.id==='u5'?'balloon':'star')||PICS[0]}
const jrStepsOk=p=>{try{const n=stepsOf(p).length;return n>=3&&n<=10}catch(e){return false}};
function jrDrawPic(u,i){const ws=u.words.map(byId).filter(Boolean);return ws.find(p=>STEP_PICS.includes(p.id))||ws.find(jrStepsOk)||byId(STEP_PICS[i%STEP_PICS.length])}
function jrSong(u,i){const all=SONGS.concat(ACT_SONGS);const pre=Object.entries(PRE_SONG).find(([,v])=>v===u.id);
  return (pre&&all.find(s=>s.id===pre[0]))||all.find(s=>s.unit===u.id)||SONGS[i%SONGS.length]}
function jrTale(i){const L=TALES.filter(t=>!t.ser&&t.scenes&&t.scenes.length),nd=L.filter(t=>!(P.talesDone||[]).includes(t.id));const A=nd.length?nd:L;return A[(i*3)%A.length]}
const JR_ICO={play:'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="14" width="40" height="22" rx="11" fill="#7c4dff" stroke="#1d2a6b" stroke-width="3"/><path d="M14 20v10M9 25h10" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="31" cy="22" r="3" fill="#ffd84d"/><circle cx="37" cy="28" r="3" fill="#ff5a4e"/></svg>',
 song:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M18 36V10l22-5v26" fill="none" stroke="#1d2a6b" stroke-width="4" stroke-linejoin="round"/><circle cx="12" cy="36" r="7" fill="#ff5a4e" stroke="#1d2a6b" stroke-width="3"/><circle cx="34" cy="31" r="7" fill="#29b6f6" stroke="#1d2a6b" stroke-width="3"/></svg>',
 tale:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 10h15a4 4 0 0 1 3 2 4 4 0 0 1 3-2h15v28H27a4 4 0 0 0-3 2 4 4 0 0 0-3-2H6z" fill="#fff" stroke="#1d2a6b" stroke-width="3" stroke-linejoin="round"/><path d="M24 12v28" stroke="#1d2a6b" stroke-width="3"/><path d="M10 17h9M10 23h9M29 17h9M29 23h9" stroke="#ff8a65" stroke-width="3" stroke-linecap="round"/></svg>',
 hunt:'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="20" cy="20" r="13" fill="#e3f2fd" stroke="#1d2a6b" stroke-width="4"/><path d="M30 30l12 12" stroke="#1d2a6b" stroke-width="6" stroke-linecap="round"/><circle cx="20" cy="20" r="5" fill="#ffd84d"/></svg>',
 trace:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 32l8-14 8 14 8-14 8 14" fill="none" stroke="#1d2a6b" stroke-width="4" stroke-dasharray="5 5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="32" r="4" fill="#43a047"/><path d="M34 6l8 8-14 14h-8v-8z" fill="#ffb74d" stroke="#1d2a6b" stroke-width="3" stroke-linejoin="round"/></svg>',
 lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>',
 ok:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 key:'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="14" cy="24" r="9" fill="none" stroke="currentColor" stroke-width="5"/><path d="M23 24h20M36 24v8M42 24v6" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>',
 brush:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 3l2.4 5 5.6.6-4.2 3.8 1.2 5.6L12 15.2 7 18l1.2-5.6L4 8.6 9.6 8z" fill="#ffd84d"/></svg>',
 sprout:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22v-9" stroke="#2e7d32" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M12 13C12 8 8 5 3 5c0 5 4 8 9 8z" fill="#66bb6a" stroke="#2e7d32" stroke-width="1.6"/><path d="M12 11c0-4 3-7 8-7 0 4-3 7-8 7z" fill="#9ccc65" stroke="#2e7d32" stroke-width="1.6"/></svg>',
 fire:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3-1-4 1-7 1-10z" fill="#ff7043" stroke="#bf360c" stroke-width="1.4" stroke-linejoin="round"/></svg>',
 find:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M16 16l5 5"/></svg>',
 flag:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 22V3" stroke="#1d2a6b" stroke-width="2.4" stroke-linecap="round"/><path d="M5 4h12l-3 4 3 4H5z" fill="#ff5a4e" stroke="#1d2a6b" stroke-width="1.8" stroke-linejoin="round"/></svg>'};
function chestSvg(open){return `<svg viewBox="0 0 120 110" class="chest${open?' open':''}" aria-hidden="true"><ellipse cx="60" cy="102" rx="46" ry="6" fill="#000" opacity=".12"/>
 ${open?'<g class="ch-glow"><circle cx="60" cy="48" r="34" fill="#fff59d" opacity=".7"/><path d="M60 6l5 14 14-5-9 12 13 7-15 1 2 15-10-11-10 11 2-15-15-1 13-7-9-12 14 5z" fill="#ffd84d"/></g>':''}
 <rect x="14" y="50" width="92" height="48" rx="8" fill="#c77d3a" stroke="#1d2a6b" stroke-width="4"/><rect x="14" y="62" width="92" height="8" fill="#a35f25"/><rect x="52" y="50" width="16" height="48" fill="#ffd84d" stroke="#1d2a6b" stroke-width="3"/>
 <g class="ch-lid"><path d="M14 52V40a20 20 0 0 1 20-20h52a20 20 0 0 1 20 20v12z" fill="#e08e45" stroke="#1d2a6b" stroke-width="4"/><rect x="52" y="20" width="16" height="32" fill="#ffd84d" stroke="#1d2a6b" stroke-width="3"/></g>
 <rect x="54" y="60" width="12" height="14" rx="3" fill="#fff" stroke="#1d2a6b" stroke-width="3"/></svg>`}
function jrIcon(u,k,i){
  if(k==='learn')return wVis(uIcon(u));
  if(k==='paint'){const p=jrPic(u);return `<span class="jn-p" data-jp="${p.id}">${svgOf(p)}</span>`}
  if(k==='draw'){const p=jrDrawPic(u,i);return `<span class="jn-sk">${svgOf(p)}</span>`}
  if(k==='chest')return chestSvg(jrCh(u));
  return JR_ICO[k]}
function jrIdx(){const L=UL();if(JR.vpid!==pid){JR.vpid=pid;JR.view=null}if(JR.view!=null&&L[JR.view]&&jrOpenCh(L,JR.view))return JR.view;
  let i=L.findIndex((u,j)=>jrOpenCh(L,j)&&!jrCh(u));if(i<0)i=L.length-1;return i}
// seri: yolculukta en az bir durak geçilen ardışık günler
// son 7 günde kaç gün oynandı: hiç sıfırlanmaz, kaçan gün için azarlamaz
function jrStreak(){const s=jrSt().days;let n=0;for(let i=0;i<7;i++)if(s.includes(dkOff(i)))n++;return n}
// canlı sahne: bölümün kelimeleri haritada dolaşır; dokununca İngilizcesini söyler
function jrCritters(u){const scn=JR_SCN[u.id]||'meadow';let ps=u.words.map(jrPaintable).filter(Boolean).filter(p=>p.th!=='numbers').slice(0,3);if(!ps.length)ps=['balloon','kite','star'].map(byId).filter(Boolean);
  return ps.map((p,i)=>`<button class="jr-crit ${scn==='sea'?'swim':scn==='night'||/^c:|balloon|kite|star/.test(p.id)?'fly':'walk'}" data-cw="${p.id}" style="--i:${i}" aria-label="${esc(p.en)}" tabindex="-1">${svgOf(p)}</button>`).join('')}
// =============== Masalın içine çiz: "Umi ve Nehir" ===============
// Çocuğun çizimi (ne kadar amatör olursa olsun) sahneye olduğu yerde yerleşir; Umi onu kullanarak yoluna devam eder.
function drawPad(c,opt={}){const x=c.getContext('2d');let down=false,lp=null,used=false,cur=null;const strokes=[];const dpr=Math.min(2,devicePixelRatio||1);
  const fit=()=>{const r=c.getBoundingClientRect();if(!r.width)return;c.width=Math.round(r.width*dpr);c.height=Math.round(r.height*dpr);x.lineCap='round';x.lineJoin='round'};fit();
  const pt=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
  const line=(a,b)=>{const col=opt.color(),w=(opt.width?opt.width():7)*dpr;x.strokeStyle=col;x.lineWidth=w;brushSeg(x,a,b,col,w,opt.brush?opt.brush():'pen',dpr)};
  c.onpointerdown=e=>{e.preventDefault();down=true;used=true;lp=pt(e);cur=[lp];try{c.setPointerCapture(e.pointerId)}catch(_){}line(lp,[lp[0]+.1,lp[1]+.1]);opt.onDraw&&opt.onDraw()};
  c.onpointermove=e=>{if(!down)return;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];for(const ev of (evs.length?evs:[e])){const q=pt(ev);line(lp,q);lp=q;if(cur)cur.push(q)}};
  c.onpointerup=c.onpointercancel=()=>{down=false;if(cur&&cur.length){strokes.push(cur);cur=null;opt.onStroke&&opt.onStroke(strokes)}};
  return {clear(){x.clearRect(0,0,c.width,c.height);used=false;strokes.length=0},get used(){return used},get strokes(){return strokes},url:()=>c.toDataURL('image/png'),fit}}
const DS_STOPS=[
 {bg:'river',say:['Umi nehrin kenarına gelmiş. Karşıya geçmek istiyor ama su çok derin! Ona ne çizelim?','Umi wants to cross the river!'],
  ch:[{w:'bridge',tr:'köprü',hint:'M70 205Q200 120 330 205'},{w:'boat',tr:'kayık',hint:'M140 200h120l-18 30h-84z'}],act:'cross',
  done:w=>[`Umi senin ${w.tr==='köprü'?'köprünle':'kayığınla'} karşıya geçti!`,`Thank you for the ${w.w}!`]},
 {bg:'night',say:['Hava karardı. Umi yolunu göremiyor. Gökyüzüne ne çizelim?','It is dark! Umi cannot see.'],
  ch:[{w:'moon',tr:'ay',hint:'M300 40a34 34 0 1 0 1 0'},{w:'star',tr:'yıldız',hint:'M300 30l10 22 24 2-18 16 6 24-22-12-22 12 6-24-18-16 24-2z'}],act:'light',
  done:w=>[`Senin ${w.tr==='ay'?'ayın':'yıldızın'} her yeri aydınlattı! Umi yolunu buldu.`,`What a bright ${w.w}!`]},
 {bg:'meadow',say:['Umi arkadaşı Kedi\'ye gelmiş. Kedi biraz üzgün. Ona ne çizelim?','Cat is sad. Let\'s draw a present!'],
  ch:[{w:'flower',tr:'çiçek',hint:'M250 200v-40m0 0a14 14 0 1 0 0-28 14 14 0 1 0 0 28'},{w:'cake',tr:'pasta',hint:'M220 205h70v-34h-70zM228 171v-14h54v14'}],act:'happy',fr:'cat',
  done:w=>[`Kedi ${w.tr==='çiçek'?'çiçeğe':'pastaya'} bayıldı! Artık çok mutlu.`,`Cat loves the ${w.w}! Thank you!`]}
];
const DS_TALES={
 river:{tr:'Umi ve Nehir',en:'Umi and the River',stops:DS_STOPS,end:['Umi senin çizimlerinle evine döndü.','You helped Umi with your drawings!']},
 space:{tr:'Umi\'nin Uzay Macerası',en:'Umi in Space',end:['Umi uzaydan yeni bir arkadaşla döndü!','Umi made a friend in space!'],stops:[
  {bg:'launch',say:['Umi uzaya gitmek istiyor! Onu uçuracak ne çizelim?','Umi wants to go to space!'],
   ch:[{w:'rocket',tr:'roket',hint:'M200 220v-90q20-50 40 0v90zM200 190l-18 30h18M240 190l18 30h-18'},{w:'ufo',tr:'uçan daire',hint:'M150 190q70-40 140 0q-70 26-140 0M190 180q30-40 60 0'}],act:'launch',
   done:w=>[`Üç, iki, bir... Umi senin ${w.tr==='roket'?'roketinle':'uçan dairenle'} uzaya uçtu!`,`Blast off! Thank you for the ${w.w}!`]},
  {bg:'space',say:['Uzay çok karanlık! Umi yolunu göremiyor. Ne çizelim?','It is so dark in space!'],
   ch:[{w:'star',tr:'yıldız',hint:'M300 30l10 22 24 2-18 16 6 24-22-12-22 12 6-24-18-16 24-2z'},{w:'moon',tr:'ay',hint:'M300 40a34 34 0 1 0 1 0'}],act:'light',
   done:w=>[`Senin ${w.tr==='ay'?'ayın':'yıldızın'} uzayı aydınlattı!`,`What a bright ${w.w}!`]},
  {bg:'planet',say:['Umi bir gezegene indi. Küçük uzaylı çok üzgün. Ona ne çizelim?','The little alien is sad.'],
   ch:[{w:'flower',tr:'çiçek',hint:'M250 200v-40m0 0a14 14 0 1 0 0-28 14 14 0 1 0 0 28'},{w:'ball',tr:'top',hint:'M230 190a22 22 0 1 0 44 0a22 22 0 1 0-44 0'}],act:'happy',fr:'alien',
   done:w=>[`Uzaylı ${w.tr==='çiçek'?'çiçeğe':'topa'} bayıldı! Umi ile arkadaş oldular.`,`The alien loves the ${w.w}!`]}]},
 picnic:{tr:'Umi\'nin Pikniği',en:'Umi\'s Picnic',end:['Ne güzel bir piknik oldu! Hepsi senin sayende.','What a lovely picnic!'],stops:[
  {bg:'cloudy',say:['Bugün piknik günü ama hava çok bulutlu! Ne çizelim?','It is picnic day, but it is cloudy!'],
   ch:[{w:'sun',tr:'güneş',hint:'M300 70a26 26 0 1 0 1 0'},{w:'rainbow',tr:'gökkuşağı',hint:'M90 170Q200 20 310 170'}],act:'sunny',
   done:w=>[`Senin ${w.tr==='güneş'?'güneşin':'gökkuşağın'} bulutları kovaladı! Hava açtı.`,`Hooray! The ${w.w} is here!`]},
  {bg:'picnic',say:['Piknik sepeti bomboş! İçine ne çizelim?','The picnic basket is empty!'],
   ch:[{w:'apple',tr:'elma',hint:'M200 200a22 22 0 1 0 1 0M200 178q4-14 14-16'},{w:'cake',tr:'pasta',hint:'M170 210h70v-34h-70zM178 176v-14h54v14'}],act:'yum',
   done:w=>[`Mmm! Umi ${w.tr==='elma'?'elmayı':'pastayı'} çok sevdi.`,`Yummy ${w.w}!`]},
  {bg:'meadow',say:['Bir kuş geldi. Konacak bir yer arıyor. Ne çizelim?','A little bird needs a home.'],
   ch:[{w:'tree',tr:'ağaç',hint:'M270 220v-60M270 160a34 34 0 1 0 1 0'},{w:'nest',tr:'yuva',hint:'M240 190q30 30 60 0q-30 10-60 0'}],act:'happy',fr:'bird',
   done:w=>[`Kuş senin ${w.tr==='ağaç'?'ağacına':'yuvana'} kondu ve şarkı söyledi!`,`Tweet tweet! The bird loves the ${w.w}!`]}]}};
const DS_ALIEN='<svg viewBox="0 0 100 100"><path d="M50 10v14M50 10a5 5 0 1 0 0.1 0" stroke="#1d2a6b" stroke-width="4" fill="#fdd835"/><ellipse cx="50" cy="52" rx="30" ry="28" fill="#81c784" stroke="#1d2a6b" stroke-width="5"/><circle cx="38" cy="48" r="7" fill="#fff" stroke="#1d2a6b" stroke-width="3"/><circle cx="62" cy="48" r="7" fill="#fff" stroke="#1d2a6b" stroke-width="3"/><circle cx="38" cy="49" r="3" fill="#1d2a6b"/><circle cx="62" cy="49" r="3" fill="#1d2a6b"/><path d="M40 66q10 6 20 0" stroke="#1d2a6b" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M30 78l-6 14M70 78l6 14" stroke="#1d2a6b" stroke-width="5" stroke-linecap="round"/></svg>';
const dsFrHtml=k=>k==='alien'?DS_ALIEN:svgOf(byId(k)||PICS[0]);
let ds=null;
function dsScene(k){if(k==='river')return `<svg class="tbg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="400" height="300" fill="#bfe6ff"/><circle cx="330" cy="54" r="28" fill="#ffe082"/><path d="M0 170Q100 150 200 168T400 160V300H0Z" fill="#a5d6a7"/><path d="M130 172Q200 160 270 172L300 300H100Z" fill="#4fc3f7"/><path d="M150 210q15-6 30 0M210 240q15-6 30 0M170 270q15-6 30 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
  const W=b=>`<svg class="tbg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${b}</svg>`,stars=n=>[...Array(n)].map((_,i)=>`<circle cx="${(i*73)%400}" cy="${(i*41)%190}" r="${1.4+(i%3)}" fill="#fff" opacity=".85"/>`).join('');
  if(k==='launch')return W(`<rect width="400" height="300" fill="#3949ab"/>${stars(14)}<path d="M0 230Q200 200 400 230V300H0Z" fill="#8d6e63"/><rect x="180" y="222" width="80" height="10" rx="4" fill="#607d8b"/>`);
  if(k==='space')return W(`<rect width="400" height="300" fill="#141b4d"/>${stars(30)}<circle cx="80" cy="230" r="40" fill="#ff8a65"/><ellipse cx="80" cy="230" rx="62" ry="12" fill="none" stroke="#ffcc80" stroke-width="5"/>`);
  if(k==='planet')return W(`<rect width="400" height="300" fill="#311b92"/>${stars(18)}<path d="M0 200Q200 160 400 200V300H0Z" fill="#ba68c8"/><circle cx="90" cy="240" r="12" fill="#9c27b0"/><circle cx="300" cy="260" r="16" fill="#9c27b0"/>`);
  if(k==='cloudy')return W(`<rect width="400" height="300" fill="#b0bec5"/><g class="ds-cloud" fill="#eceff1"><ellipse cx="120" cy="70" rx="70" ry="28"/><ellipse cx="300" cy="90" rx="80" ry="30"/><ellipse cx="210" cy="50" rx="60" ry="22"/></g><path d="M0 220Q100 180 200 210T400 200V300H0Z" fill="#a5d6a7"/>`);
  if(k==='picnic')return bgSvg('meadow').replace('</svg>','<path d="M110 250l70-26 100 12-60 30z" fill="#ef9a9a" stroke="#e53935" stroke-width="3"/><path d="M150 236h80l-8 36h-64z" fill="#d7a86e" stroke="#8d6e63" stroke-width="4"/><path d="M160 236q30-36 60 0" fill="none" stroke="#8d6e63" stroke-width="5"/></svg>');
  return bgSvg(k)}
function openDstory(k){k=DS_TALES[k]?k:'river';const T=DS_TALES[k];ds={k,T,i:0,pics:[],words:[],br:'pen'};show('dstory');const h=document.querySelector('#dstory h2');if(h)h.textContent=T.tr;dsRender()}
function dsRender(){const L=ds.T.stops,st=L[ds.i],b=$('dsBody');if(!st)return dsEnd();
  b.innerHTML=`<div class="ds-prog">${L.map((_,j)=>`<i class="${j<ds.i?'on':j===ds.i?'now':''}"></i>`).join('')}</div>
   <div class="ds-scene ds-${st.bg}" id="dsScene">${dsScene(st.bg)}<span class="ds-bobo" id="dsBobo">${svgOf(byId('bear')||PICS[0])}</span>${st.fr?`<span class="ds-friend" id="dsFr">${dsFrHtml(st.fr)}</span>`:''}<svg class="ds-hint" id="dsHint" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" hidden><path d="" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/></svg><canvas id="dsC" aria-label="Çizim alanı"></canvas></div>
   <p class="ds-say" id="dsSay">${esc(st.say[0])}</p>
   <div class="ds-ch" id="dsCh">${st.ch.map((c,j)=>`<button data-dc="${j}"><span class="ds-ci">${byId(c.w)?svgOf(byId(c.w)):dsWordIc(c.w)}</span><b lang="en">${c.w}</b><small>${c.tr}</small></button>`).join('')}</div>
   <div class="ds-tools" id="dsTools" hidden>${dsPal(st.bg).map((c,j)=>`<button class="ds-col${j?'':' sel'}" data-dcol="${c}" style="background:${c}" aria-label="renk"></button>`).join('')}<button class="btn sm" id="dsClr">Sil</button><button class="btn big" id="dsDone" disabled>Bitti ✓</button><div class="dbr" id="dsBr" role="group" aria-label="Fırça">${brRow(ds.br||'pen',dsPal(st.bg)[0])}</div></div>`;
  b.querySelectorAll('.ds-ci').forEach(s=>{const p=byId(s.parentNode.querySelector('b').textContent);if(p)paintWith(s,colorOf(p))});
  paintWith($('dsBobo'),defaultFill(byId('bear')||PICS[0]));if($('dsFr')&&byId(st.fr))paintWith($('dsFr'),defaultFill(byId(st.fr)));
  ds.col=dsPal(st.bg)[0];ds.pad=drawPad($('dsC'),{color:()=>ds.col,brush:()=>ds.br||'pen',width:()=>age()<=4?9:7,onDraw:()=>{$('dsDone').disabled=false}});$('dsC').style.pointerEvents='none';
  guide(st.say[1],st.say[0])}
const dsWordIc=w=>w==='bridge'?'<svg viewBox="0 0 100 100"><path d="M8 70Q50 20 92 70" fill="none" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/><path d="M8 70h84" stroke="#1d2a6b" stroke-width="5"/><path d="M30 52v18M50 45v25M70 52v18" stroke="#1d2a6b" stroke-width="4"/></svg>':w==='moon'?'<svg viewBox="0 0 100 100"><path d="M64 16a36 36 0 1 0 20 58A30 30 0 0 1 64 16z" fill="#fff59d" stroke="#1d2a6b" stroke-width="5"/></svg>':w==='nest'?'<svg viewBox="0 0 100 100"><path d="M14 52q36 40 72 0z" fill="#a1887f" stroke="#1d2a6b" stroke-width="5" stroke-linejoin="round"/><path d="M20 60l60-4M24 68l52 2" stroke="#6d4c41" stroke-width="3"/><ellipse cx="40" cy="48" rx="9" ry="11" fill="#e3f2fd" stroke="#1d2a6b" stroke-width="3"/><ellipse cx="58" cy="48" rx="9" ry="11" fill="#e3f2fd" stroke="#1d2a6b" stroke-width="3"/></svg>':'';
$('dsBody').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!ds)return;const st=ds.T.stops[ds.i];
  if(b.dataset.dc!==undefined){SFX.tap();const c=st.ch[+b.dataset.dc];ds.cur=c;if(byId(c.w))learn(c.w);ds.words.push(c.w);
    $('dsCh').hidden=true;$('dsTools').hidden=false;$('dsC').style.pointerEvents='auto';const h=$('dsHint');h.removeAttribute('hidden');h.querySelector('path').setAttribute('d',c.hint);
    $('dsSay').textContent=`Bir ${c.tr} çiz! İstediğin gibi olabilir.`;guide(`Draw a ${c.w}!`,`Hadi bir ${c.tr} çiz! İstediğin gibi olabilir.`);return}
  if(b.dataset.dcol){SFX.tap();ds.col=b.dataset.dcol;$('dsTools').querySelectorAll('.ds-col').forEach(x=>x.classList.toggle('sel',x===b));brTint($('dsBr'),ds.col);return}
  if(b.dataset.bru){ds.br=brPick($('dsBr'),b.dataset.bru);return}
  if(b.id==='dsClr'){SFX.tap();ds.pad.clear();$('dsDone').disabled=true;return}
  if(b.id==='dsDone'){if(!ds.pad.used)return;SFX.ok();$('dsHint').setAttribute('hidden','');$('dsTools').hidden=true;$('dsC').style.pointerEvents='none';ds.pics[ds.i]={bg:st.bg,img:dsSmall($('dsC')),w:ds.cur.w,act:st.act,fr:st.fr||'',line:st.done(ds.cur)[0]};
    const [tr,en]=st.done(ds.cur);$('dsScene').classList.add('act-'+st.act);{const k=Alive.dsMotion(ds.cur.w);if(k)Alive.play($('dsScene'),$('dsC'),{kind:k,reduced:reducedMotion(),keep:true,stars:reducedMotion()?4:8})}$('dsSay').textContent=tr;guide(en,tr);giveStar(1);
    setTimeout(()=>{const n=document.createElement('div');n.className='tools';n.innerHTML=`<button class="btn big" id="dsNext">${ds.i<ds.T.stops.length-1?'Devam ▸':'Masalın sonu ▸'}</button>`;$('dsBody').append(n)},1800);return}
  if(b.id==='dsNext'){SFX.tap();ds.i++;dsRender();return}
  if(b.id==='dsAlb'){SFX.tap();show('album',{tab:1});return}
  if(b.id==='dsAgain'){SFX.tap();openDstory(ds.k)}});
// koyu sahnelerde (gece, uzay) çizgi görünsün diye açık renkle başlanır
const DS_DARK=['night','space','launch','planet'],dsPal=bg=>DS_DARK.includes(bg)?['#fdd835','#ffffff','#ff8a65','#81d4fa','#a5d6a7','#f48fb1']:['#1d2a6b','#e53935','#fb8c00','#fdd835','#43a047','#8d6e63'];
// masal çizimleri küçük saydam PNG olarak saklanır (yeniden canlandırma için az yer kaplar)
function dsSmall(c){const t=document.createElement('canvas');t.width=320;t.height=240;t.getContext('2d').drawImage(c,0,0,320,240);return t.toDataURL('image/png')}
function dsEnd(){dayDo('story');day().tl=(day().tl||0)+1;P.dsN=(P.dsN||0)+1;P.dsDone=P.dsDone||{};P.dsDone[ds.k]=(P.dsDone[ds.k]||0)+1;save();const T=ds.T,me=ds;
  dsImage().then(u=>{const t=addDiary(u,{w:me.words[0]||'',ds:me.k});artSave(t,{ds:me.k,pics:me.pics});toast('Çizimlerin Sanat Duvarına asıldı')}).catch(()=>toast('Kaydedilemedi'));
  $('dsBody').innerHTML=`<h3 class="ds-end">Senin masalın: ${esc(T.tr)}</h3><div class="ds-strip">${ds.pics.map(p=>`<div class="ds-mini ds-${p.bg}">${dsScene(p.bg)}<img src="${p.img}" alt=""></div>`).join('')}</div>
   <p class="ds-say">${esc(T.end[0])} Words: <b lang="en">${ds.words.join(', ')}</b></p><div class="tools"><button class="btn big" id="dsAlb">📒 Çizimlerime bak</button><button class="btn" id="dsAgain">Yeniden çiz</button></div>`;
  guide('The end! '+T.end[1],'Masal bitti! '+T.end[0])}
async function dsImage(){const W=900,H=300,c=document.createElement('canvas');c.width=W;c.height=H+70;const x=c.getContext('2d');x.fillStyle='#fffdf5';x.fillRect(0,0,W,H+70);
  for(let i=0;i<ds.pics.length;i++){const p=ds.pics[i],d=document.createElement('div');d.innerHTML=dsScene(p.bg);const sv=d.querySelector('svg');sv.setAttribute('xmlns','http://www.w3.org/2000/svg');sv.setAttribute('width','400');sv.setAttribute('height','300');
    const ld=src=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=src});
    const bg=await ld('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sv.outerHTML)),dr=await ld(p.img);x.drawImage(bg,i*300+6,6,288,216);x.drawImage(dr,i*300+6,6,288,216)}
  x.fillStyle='#1d2a6b';x.font='bold 30px sans-serif';x.textAlign='center';x.fillText(ds.T.en,W/2,H-30);x.font='24px sans-serif';x.fillText(ds.words.join(' · '),W/2,H+20);
  return c.toDataURL('image/jpeg',.85)}

// =============== Adım Adım Çiz (sihirli iz) ===============
// Her nesne 4–5 basit şekil adımıyla çizilir; o adımın şekli kesik çizgiyle parlar, çocuğun çizgisi şekle yumuşakça çekilir (3–4 yaşta daha güçlü).
// Bitince çizim canlanır, İngilizce adı söylenir ve günlüğe kaydedilir. Yanlış uyarısı yok; her adımda "Devam" serbest.
const MZ=[
 {id:'cat',en:'cat',tr:'Kedi',k:'blink',say:'Meow! Meow!',steps:[
  ['Büyük bir daire: kafası','A big circle','M60 112a40 40 0 1 0 80 0a40 40 0 1 0-80 0'],
  ['İki üçgen kulak','Two triangle ears','M66 92L70 52L94 76M106 76L130 52L134 92'],
  ['İki göz','Two eyes','M80 104a6 6 0 1 0 12 0a6 6 0 1 0-12 0M108 104a6 6 0 1 0 12 0a6 6 0 1 0-12 0'],
  ['Burun ve gülen ağız','A nose and a smile','M95 118h10l-5 6zM100 124q-6 9-13 3M100 124q6 9 13 3'],
  ['Bıyıklar','Whiskers','M56 116l24 4M56 130l24-4M144 116l-24 4M144 130l-24-4']]},
 {id:'rocket',en:'rocket',tr:'Roket',k:'fly',say:'Three, two, one, blast off!',steps:[
  ['Uzun bir gövde','A long body','M80 150V82q20-56 40 0v68z'],
  ['Yuvarlak pencere','A round window','M88 96a12 12 0 1 0 24 0a12 12 0 1 0-24 0'],
  ['İki kanat','Two wings','M80 118l-24 36h24M120 118l24 36h-24'],
  ['Ateş','Fire','M86 154q14 36 28 0']]},
 {id:'car',en:'car',tr:'Araba',k:'go',say:'Vroom vroom!',steps:[
  ['Uzun bir dikdörtgen','A long rectangle','M28 104h144v30H28z'],
  ['Tavan','The roof','M56 104l20-30h50l20 30'],
  ['İki tekerlek','Two wheels','M48 136a16 16 0 1 0 32 0a16 16 0 1 0-32 0M120 136a16 16 0 1 0 32 0a16 16 0 1 0-32 0'],
  ['Pencereler','Windows','M80 100l9-20h10v20zM106 100V80h16l12 20z']]},
 {id:'butterfly',en:'butterfly',tr:'Kelebek',k:'flap',say:'Flap, flap, flap!',steps:[
  ['Düz bir çizgi: gövdesi','A straight line','M100 64v86'],
  ['Üst kanatlar','Top wings','M100 92C72 42 28 58 48 96C58 112 90 106 100 96M100 92C128 42 172 58 152 96C142 112 110 106 100 96'],
  ['Alt kanatlar','Bottom wings','M100 106C72 110 54 140 74 152C90 158 98 132 100 116M100 106C128 110 146 140 126 152C110 158 102 132 100 116'],
  ['İki anten','Two feelers','M100 66q-8-22-20-28M100 66q8-22 20-28'],
  ['Benekler','Spots','M64 84a6 6 0 1 0 12 0a6 6 0 1 0-12 0M124 84a6 6 0 1 0 12 0a6 6 0 1 0-12 0']]},
 {id:'house',en:'house',tr:'Ev',k:'light',say:'Welcome home!',steps:[
  ['Bir kare: duvarlar','A square','M52 100h96v72H52z'],
  ['Bir üçgen: çatı','A triangle roof','M40 102L100 46l60 56'],
  ['Kapı','A door','M86 172v-38h28v38'],
  ['Pencere','A window','M120 110h20v20h-20zM130 110v20M120 120h20'],
  ['Baca','A chimney','M128 70V50h14v33']]}
];
const MZ_COL=['#1d2a6b','#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa'];
const MZ_FX={
 blink:'<ellipse class="mz-lid" cx="86" cy="104" rx="10" ry="10"/><ellipse class="mz-lid" cx="114" cy="104" rx="10" ry="10"/><g class="mz-bub"><path d="M140 40h52v26h-34l-8 8v-8h-10z" fill="#fff" stroke="#1d2a6b" stroke-width="3"/><text x="166" y="58" text-anchor="middle" font-size="14" font-weight="800" fill="#1d2a6b">Meow!</text></g>',
 fly:'<path class="mz-flame" d="M86 156q14 40 28 0q-6 10-14 4q-8 6-14-4z" fill="#ff9800" stroke="#e53935" stroke-width="3"/>',
 go:'<path class="mz-lines" d="M4 100h18M0 116h22M6 132h14" stroke="#1d2a6b" stroke-width="4" stroke-linecap="round"/>',
 flap:'<g class="mz-spark"><path d="M30 40l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="#fdd835"/><path d="M168 150l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#ff80ab"/></g>',
 light:'<rect class="mz-win" x="121" y="111" width="18" height="18" fill="#ffd54f"/><g class="mz-smoke" fill="#cfd8dc"><circle cx="135" cy="42" r="6"/><circle cx="142" cy="30" r="8"/><circle cx="150" cy="16" r="10"/></g>'};
let mz=null;
function renderMtrace(){const b=$('mzBody');if(mz&&mz.on)return;
  b.innerHTML=`<p class="mz-tip">Bir resim seç. Adım adım birlikte çizelim!</p><div class="mz-pick">${MZ.map(o=>`<button data-mz="${o.id}" aria-label="${o.tr}"><svg viewBox="0 0 200 200" aria-hidden="true"><path d="${o.steps.map(s=>s[2]).join('')}" fill="none" stroke="#1d2a6b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><b lang="en">${o.en}</b><small>${o.tr}${(P.mz||{})[o.id]?' ✓':''}</small></button>`).join('')}</div>`;
  guide('Pick a picture to draw!','Bir resim seç, adım adım çizelim!')}
function openMtrace(id){const o=MZ.find(x=>x.id===id);if(!o)return;const young=age()<=4;
  mz={on:1,o,i:0,col:'#1d2a6b',br:'pen',young,tol:young?.13:.065,pull:young?.7:.35,need:young?.5:.68};show('mtrace',{tab:1});
  $('mzBody').innerHTML=`<div class="mz-prog">${o.steps.map((_,j)=>`<i data-mi="${j}"></i>`).join('')}</div><p class="mz-say" id="mzSay"></p>
   <div class="mz-stage" id="mzArt"><svg class="mz-g" id="mzG" viewBox="0 0 200 200" aria-hidden="true"></svg><canvas id="mzC" class="mz-art" aria-label="Çizim alanı"></canvas><svg class="mz-fx" id="mzFx" viewBox="0 0 200 200" aria-hidden="true"></svg></div>
   <div class="mz-tools" id="mzTools">${MZ_COL.map((c,j)=>`<button class="ds-col${j?'':' sel'}" data-mcol="${c}" style="background:${c}" aria-label="renk"></button>`).join('')}<button class="btn big" id="mzNext">Devam ▸</button><div class="dbr" id="mzBr" role="group" aria-label="Fırça">${brRow('pen','#1d2a6b')}</div></div>`;
  const c=$('mzC'),r=c.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);c.width=c.height=Math.round((r.width||300)*dpr);
  mz.x=c.getContext('2d');mz.x.lineCap=mz.x.lineJoin='round';mz.k=c.width/200;mzStep()}
function mzStep(){const o=mz.o,s=o.steps[mz.i];$('mzBody').querySelectorAll('[data-mi]').forEach((e,j)=>e.className=j<mz.i?'on':j===mz.i?'now':'');
  const rm=reducedMotion();$('mzG').innerHTML=`<path id="mzPath" d="${s[2]}" fill="none" stroke="#ff5a4e" stroke-width="${mz.young?9:6}" stroke-dasharray="9 9" stroke-linecap="round" stroke-linejoin="round" opacity=".75"${rm?'':' class="mz-march"'}/>${rm?'':`<circle r="7" fill="#ffd54f" stroke="#1d2a6b" stroke-width="2"><animateMotion dur="2.6s" repeatCount="indefinite" path="${s[2]}"/></circle>`}`;
  const p=$('mzPath'),L=p.getTotalLength(),n=Math.max(30,Math.round(L/3));mz.g=[];for(let i=0;i<=n;i++){const q=p.getPointAtLength(L*i/n);mz.g.push([q.x*mz.k,q.y*mz.k])}
  mz.hit=new Uint8Array(mz.g.length);mz.drew=false;$('mzNext').disabled=true;$('mzNext').textContent=mz.i<o.steps.length-1?'Devam ▸':'Bitti ✓';
  $('mzSay').innerHTML=`<b>${mz.i+1}/${o.steps.length}</b> · ${esc(s[0])}`;guide(s[1]+'!',s[0]+'!')}
function mzSnap(p){let best=null,bd=1e18;for(const q of mz.g){const d=(q[0]-p[0])**2+(q[1]-p[1])**2;if(d<bd){bd=d;best=q}}
  const tol=mz.tol*200*mz.k,d=Math.sqrt(bd);if(d>tol)return p;const f=mz.pull*(1-d/tol*.5);return [p[0]+(best[0]-p[0])*f,p[1]+(best[1]-p[1])*f]}
function mzMark(p){const R=(mz.young?.075:.05)*200*mz.k,R2=R*R;for(let i=0;i<mz.g.length;i++){if(mz.hit[i])continue;const q=mz.g[i];if((q[0]-p[0])**2+(q[1]-p[1])**2<R2)mz.hit[i]=1}}
const mzCov=()=>mz.hit.reduce((a,b)=>a+b,0)/mz.hit.length;
function mzSeg(a,b){const x=mz.x,w=(mz.young?9:7)*mz.k*.9;x.strokeStyle=mz.col;x.lineWidth=w;brushSeg(x,a,b,mz.col,w,mz.br,mz.k/1.6);mzMark(b)}
function mzDone(auto){if(!mz||mz.busy)return;mz.busy=1;SFX.ok();if(UI.vib&&navigator.vibrate)try{navigator.vibrate(12)}catch(e){}
  const pr=$('mzBody').querySelector(`[data-mi="${mz.i}"]`);if(pr)pr.className='on';
  setTimeout(()=>{if(!mz)return;mz.busy=0;mz.i++;if(mz.i<mz.o.steps.length){mzStep();if(auto)toast('Harika! Sıradaki adım')}else mzFinish()},auto?650:150)}
function mzAnimate(a,o){a=a||$('mzArt');o=o||mz.o;a.querySelector('.mz-fx').innerHTML=MZ_FX[o.k]||'';a.classList.remove('mz-play');void a.offsetWidth;a.classList.add('mz-play','mz-'+o.k);
  if(sfxOn){if(o.k==='fly')whoosh();else if(o.k==='go')vroom();else if(o.k==='blink'){tone(760,.2,.42,'triangle',.06,480,true);tone(820,.9,.38,'triangle',.05,520,true)}else magic()}
  setTimeout(()=>{say(o.en);setTimeout(()=>say(o.say),1300)},300);setTimeout(()=>a.classList.remove('mz-play'),3400)}
function mzFinish(){const o=mz.o;$('mzG').innerHTML='';mz.done=1;P.mz=P.mz||{};P.mz[o.id]=(P.mz[o.id]||0)+1;if(byId(o.id))learn(o.id);giveStar(1);save();
  const t=document.createElement('canvas');t.width=t.height=360;const x=t.getContext('2d');x.fillStyle='#fffdf5';x.fillRect(0,0,360,360);x.drawImage($('mzC'),0,0,360,360);
  try{addDiary(t.toDataURL('image/jpeg',.85),{w:o.id,mz:o.id})}catch(e){}
  $('mzSay').innerHTML=`<b lang="en">${o.en}</b> · Harika çizdin! Çizimin Sanat Duvarına asıldı.`;
  $('mzTools').innerHTML=`<button class="btn big" id="mzReplay">▶ Tekrar canlandır</button><button class="btn" id="mzMore">Başka çiz</button>`;mzAnimate()}
$('mzBody').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.mz){SFX.tap();openMtrace(b.dataset.mz);return}
  if(b.dataset.mcol){SFX.tap();mz.col=b.dataset.mcol;$('mzTools').querySelectorAll('.ds-col').forEach(x=>x.classList.toggle('sel',x===b));brTint($('mzBr'),mz.col);return}
  if(b.dataset.bru){mz.br=brPick($('mzBr'),b.dataset.bru);return}
  if(b.id==='mzNext'){mzDone(false);return}
  if(b.id==='mzReplay'){mzAnimate();return}
  if(b.id==='mzMore'){SFX.tap();mz=null;renderMtrace()}});
{const ptr=e=>{const c=$('mzC'),r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};let down=false,lp=null,sm=null;
  $('mzBody').addEventListener('pointerdown',e=>{if(e.target.id!=='mzC'||!mz||mz.done||mz.busy)return;e.preventDefault();down=true;const s=mzSnap(ptr(e));lp=sm=s;try{e.target.setPointerCapture(e.pointerId)}catch(_){}mzSeg(s,[s[0]+.1,s[1]+.1]);juice(e,mz.col)});
  $('mzBody').addEventListener('pointermove',e=>{if(!down||!mz)return;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];
    for(const ev of (evs.length?evs:[e])){const raw=mzSnap(ptr(ev));sm=[sm[0]+(raw[0]-sm[0])*.55,sm[1]+(raw[1]-sm[1])*.55];if(Math.hypot(sm[0]-lp[0],sm[1]-lp[1])<.8)continue;mzSeg(lp,sm);lp=sm}});
  const up=()=>{if(!down||!mz)return;down=false;mz.drew=true;$('mzNext').disabled=false;if(mzCov()>=mz.need)mzDone(true)};
  $('mzBody').addEventListener('pointerup',up);$('mzBody').addEventListener('pointercancel',up)}

// =============== Ebeveyn çizer, çocuk tahmin eder (ortak oyun) ===============
// Uygulama ebeveyne gizlice bir kelime gösterir, ebeveyn çizer, çocuk resimlerden tahmin eder; sonra roller değişir. Süre baskısı yok.
const GS_WORDS=['cat','dog','fish','sun','house','tree','car','apple','ball','star','heart','flower','boat','bird','moon','cake','banana','bus'];
let gs=null;
function openGuess(){const pool=Ozet.guessPool(GS_WORDS.filter(id=>byId(id)),weekReport().words,shuf);gs={r:0,pool,score:0,who:'parent'};show('guess');gsTurn()}
function gsTurn(){if(gs.r>=6)return gsEnd();gs.who=gs.r<3?'parent':'kid';gs.w=byId(gs.pool[gs.r%gs.pool.length]);const b=$('gsBody');
  if(gs.who==='parent')b.innerHTML=`<div class="gs-role"><span>👪</span><b>${gs.r+1}/6 · Ebeveyn çizer</b><small>Çocuğunuz ekrana bakmasın! Gizli kelimeyi görmek için düğmeye basın.</small></div><div class="tools"><button class="btn big" id="gsPeek">Gizli kelimeyi göster</button></div>`;
  else b.innerHTML=`<div class="gs-role"><span>🧒</span><b>${gs.r+1}/6 · Sen çiz, ebeveynin tahmin etsin!</b><small>Ekranı kendine çevir. Resme bak, sonra çiz.</small></div><div class="tools"><button class="btn big" id="gsPeek">Resmime bak</button></div>`;
  guide(gs.who==='parent'?'Parent, your turn to draw!':'Your turn to draw!',gs.who==='parent'?'Sıra ebeveynde! Çocuk bakmasın.':'Şimdi sıra sende! Sen çiz, ebeveynin tahmin etsin.')}
function gsDraw(){const b=$('gsBody');
  b.innerHTML=`<p class="gs-tip">${gs.who==='parent'?'Çizin! Bitince çocuğunuza gösterin.':`Bir <b>${esc(gs.w.tr)}</b> çiz! Bitince ebeveynine göster.`}</p><div class="gs-pad"><canvas id="gsC" aria-label="Çizim alanı"></canvas></div><div class="tools"><button class="btn sm" id="gsClr">Sil</button><button class="btn big" id="gsShow" disabled>Bitti, tahmin zamanı!</button></div>`;
  if(gs.who==='kid'){$('gsC').closest('.gs-pad').insertAdjacentHTML('beforebegin',liveGuessHtml());boboInto($('lgBb'),'curious_peek')}
  gs.pad=drawPad($('gsC'),{color:()=>'#1d2a6b',width:()=>6,onDraw:()=>{$('gsShow').disabled=false},onStroke:st=>{if(gs.who==='kid')liveGuess(st)}})}
function gsAsk(){const b=$('gsBody'),img=gs.pad.url();
  if(gs.who==='parent'){const opts=shuf([gs.w,...shuf(GS_WORDS.filter(id=>id!==gs.w.id&&byId(id))).slice(0,2).map(byId)]);
    b.innerHTML=`<p class="gs-tip">Bu ne olabilir? Tahmin et!</p><div class="gs-pad"><img src="${img}" alt="çizim"></div><div class="gs-opts">${opts.map(p=>`<button data-gw="${p.id}"><span>${svgOf(p)}</span><b lang="en">${p.en}</b></button>`).join('')}</div>`;
    b.querySelectorAll('[data-gw] span').forEach(s=>paintWith(s,colorOf(byId(s.parentNode.dataset.gw))));guide('What is it?','Bu ne olabilir? Tahmin et!')}
  else{b.innerHTML=`<p class="gs-tip">Ebeveyn: Sesli tahmin edin! İngilizcesini birlikte söyleyin.</p><div class="gs-pad"><img src="${img}" alt="çizim"></div><div class="tools"><button class="btn big" id="gsGot">Bildim ✓</button><button class="btn" id="gsRev">Göster</button></div>`}}
function gsReveal(ok){const w=gs.w;if(ok)gs.score++;learn(w.id);SFX[ok?'ok':'tap']();
  $('gsBody').innerHTML=`<div class="gs-rev"><span id="gsRi">${svgOf(w)}</span><b lang="en">${w.en}</b><small>${w.tr}</small><p>${ok?'Bildin! Harika!':'Neredeyse! Bu bir '+esc(w.tr)+'.'}</p></div><div class="tools"><button class="btn big" id="gsNx">${gs.r===2?'Roller değişiyor ▸':gs.r>=5?'Sonuç ▸':'Sıradaki ▸'}</button></div>`;
  paintWith($('gsRi'),colorOf(w));say(ok?`Yes! It's a ${w.en}!`:`It's a ${w.en}!`)}
function gsEnd(){giveStar(2);togDone('guess');ageSig('guess');P.gsN=(P.gsN||0)+1;save();$('gsBody').innerHTML=`<div class="gs-rev"><span>🎉</span><b>${gs.score} / 6 bildiniz!</b><p>Ailecek 6 resim çizdiniz ve ${gs.score} tanesini bildiniz. Kazanan hep birlikte gülmek!</p></div><div class="tools"><button class="btn big" id="gsAgain">Yeniden oyna</button></div>`;
  guide('Great family game!','Harika bir aile oyunuydu!')}
$('gsBody').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!gs)return;
  if(b.id==='gsPeek'){SFX.tap();const w=gs.w;$('gsBody').innerHTML=`<div class="gs-rev gs-secret"><span id="gsRi">${svgOf(w)}</span><b lang="en">${w.en}</b><small>${w.tr}</small></div><div class="tools"><button class="btn big" id="gsGo">Çizmeye başla</button></div>`;paintWith($('gsRi'),colorOf(w));if(gs.who==='kid')say(`Shh! A ${w.en}.`);return}
  if(b.id==='gsGo'){SFX.tap();gsDraw();return}
  if(b.id==='gsClr'){SFX.tap();gs.pad.clear();$('gsShow').disabled=true;liveGuessReset();return}
  if(b.id==='gsShow'){SFX.tap();gsAsk();return}
  if(b.dataset.gw){const ok=b.dataset.gw===gs.w.id;if(!ok){b.classList.add('ruled');b.disabled=true;SFX.no();say('Try again!');if(gs.miss){gsReveal(false)}gs.miss=true;return}gs.miss=false;gsReveal(true);return}
  if(b.id==='gsGot'){gsReveal(true);return}if(b.id==='gsRev'){gsReveal(false);return}
  if(b.id==='gsNx'){gs.r++;gs.miss=false;gsTurn();return}
  if(b.id==='gsAgain'){openGuess()}});

// =============== Umi'nin Serüven Haritası: tek dünya gezinmesi ===============
// Her köşe haritada bir yer: yeni özellikler sekme değil, buraya bir durak olarak eklenir.
const WM_ST='stroke="#1d2a6b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
const WM=[
 {id:'tales',tr:'Masal Ormanı',en:'Story Forest',sky:'#d7f0ff',svg:`<path d="M0 104q45-14 90-4t90-2v32H0z" fill="#9ed36a" ${WM_ST}/>
  <path d="M30 100V74" ${WM_ST}/><path d="M30 34l-20 30h12l-14 18h44l-14-18h12z" fill="#43a047" ${WM_ST}/>
  <path d="M150 100V70" ${WM_ST}/><path d="M150 26l-22 32h13l-15 20h48l-15-20h13z" fill="#2e7d32" ${WM_ST}/>
  <path d="M64 96l26-8 26 8V70l-26-6-26 6z" fill="#fff" ${WM_ST}/><path d="M90 64v24" ${WM_ST}/><path d="M70 74h12M70 81h12M98 74h12M98 81h12" stroke="#7a86c2" stroke-width="3" stroke-linecap="round"/>
  <path d="M112 104q0-12 12-12t12 12z" fill="#ef5350" ${WM_ST}/><path d="M121 104v8h6v-8" fill="#fff" ${WM_ST}/><circle cx="119" cy="98" r="2.5" fill="#fff"/><circle cx="128" cy="96" r="2" fill="#fff"/>`},
 {id:'home',tr:'Renk Tepesi',en:'Colour Hill',sky:'#fff3d6',svg:`<path d="M0 116q50-70 100-70t80 46v38H0z" fill="#a5d6a7" ${WM_ST}/>
  <path d="M30 70a60 60 0 0 1 120 0" fill="none" stroke="#ef5350" stroke-width="8"/><path d="M40 70a50 50 0 0 1 100 0" fill="none" stroke="#ffca28" stroke-width="8"/><path d="M50 70a40 40 0 0 1 80 0" fill="none" stroke="#42a5f5" stroke-width="8"/>
  <path d="M108 96l26-34 8 6-24 34z" fill="#ffb300" ${WM_ST}/><path d="M108 96q-8 4-6 12 8 2 12-6z" fill="#e53935" ${WM_ST}/>
  <circle cx="44" cy="102" r="7" fill="#ab47bc" ${WM_ST}/><circle cx="64" cy="108" r="6" fill="#ff7043" ${WM_ST}/><circle cx="150" cy="110" r="6" fill="#26c6da" ${WM_ST}/>`},
 {id:'values',tr:'İyilik Bahçesi',en:'Kindness Garden',sky:'#ffe4ec',svg:`<path d="M0 104q90-12 180 0v26H0z" fill="#9ed36a" ${WM_ST}/>
  <path d="M90 104V66" ${WM_ST} stroke-width="6"/><path d="M90 74C62 56 50 30 70 22c10-4 18 2 20 10 2-8 10-14 20-10 20 8 8 34-20 52z" fill="#ec407a" ${WM_ST}/>
  <path d="M30 104V88" ${WM_ST}/><circle cx="30" cy="82" r="8" fill="#ffca28" ${WM_ST}/><circle cx="30" cy="82" r="3" fill="#fb8c00"/>
  <path d="M150 104V86" ${WM_ST}/><circle cx="150" cy="80" r="8" fill="#ab47bc" ${WM_ST}/><circle cx="150" cy="80" r="3" fill="#fff59d"/>
  <path d="M124 104V92" ${WM_ST}/><circle cx="124" cy="88" r="6" fill="#42a5f5" ${WM_ST}/><path d="M50 104V94" ${WM_ST}/><circle cx="50" cy="90" r="6" fill="#ff7043" ${WM_ST}/>`},
 {id:'games',tr:'Oyun Adası',en:'Play Island',sky:'#d6f5ff',svg:`<path d="M22 40V22l12-3v17" fill="none" ${WM_ST} stroke-width="3"/><ellipse cx="19" cy="41" rx="4.5" ry="3.5" fill="#1d2a6b"/><ellipse cx="31" cy="37" rx="4.5" ry="3.5" fill="#1d2a6b"/><path d="M0 96q20-6 40 0t40 0 40 0 40 0 20 0v34H0z" fill="#4fc3f7" ${WM_ST}/>
  <path d="M34 98q56-34 112 0z" fill="#ffe082" ${WM_ST}/><path d="M96 82q-4-26 8-46" fill="none" ${WM_ST} stroke-width="6"/>
  <path d="M104 36q-22-10-36 4 18-2 36-4zM104 36q22-12 38 2-20-2-38-2zM104 36q-6-20 10-28-2 16-10 28zM104 36q-24 6-26 24 12-14 26-24z" fill="#66bb6a" ${WM_ST}/>
  <circle cx="64" cy="84" r="9" fill="#fff" ${WM_ST}/><path d="M56 80q8 4 16 0M64 75v18" stroke="#ef5350" stroke-width="3" fill="none"/>
  <path d="M150 64l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#ffca28" ${WM_ST}/>`}
];
// Umi'nin Yaşayan Kasabası (Paket 1 town-map.svg): yatay kaydırılan tek sahne, 5 durak = 5 ekran.
// Duraklar şeffaf düğmelerdir (data-wm = açılan ekran); 3–4 yaşta tabela yok, ilk dokunuş adını söyler.
function renderWorld(){const el=$('wMap');if(!el||!P)return;const last=TOWN().some(w=>w.id===P.wmLast)?P.wmLast:townStart();
  const tod=TimeOfDay.part(new Date());el.dataset.tod=tod;el.classList.toggle('calm',isCalm());el.classList.add('town-on');
  const pc=(v,t)=>(v/t*100).toFixed(2)+'%',big=young();
  el.innerHTML=`<div class="wm-row town" id="wTown"><div class="tw-in" id="twIn">${townMapSvg()}${townSeasonHtml()}${townFriendsHtml()}
   ${TOWN().map(w=>{const b=w.box;return `<button class="wm-p tw-lm" data-wm="${w.id}" data-lm="${w.lm}" style="left:${pc(b[0],1600)};top:${pc(b[1],720)};width:${pc(b[2],1600)};height:${pc(b[3],720)}" aria-label="${w.tr}">${w.id==='games'?`<svg class="tw-isle" viewBox="0 18 180 112" aria-hidden="true">${Gentle.isleSvg(P.isle||0)}</svg>`:''}<b>${w.tr}<small lang="en">${w.en}</small></b></button>`}).join('')}
   ${townSpots().map(sp=>`<button class="tw-sp${big?' big':''}" data-spot="${sp.id}" style="left:${pc(sp.x,1600)};top:${pc(sp.y,720)}" aria-label="${sp.trPlace}"></button>`).join('')}
   ${window.BDS_TERRARIUM_CONFIG?`<button class="tw-ter" id="wmTer" style="left:${pc(1050,1600)};top:${pc(170,720)}" aria-label="Benim Canlı Teraryumum"><span aria-hidden="true">${uiIc('terrarium')||'🌱'}</span><b>Teraryum<small lang="en">Terrarium</small></b></button>`:''}<button class="tw-ter tw-shop" id="wmTailor" style="left:${pc(258,1600)};top:${pc(112,720)}" aria-label="Masal Terzisi ve Kuaför"><span aria-hidden="true">${uiIc('tailor')||'✂️'}</span><b>Terzi<small lang="en">Tailor</small></b></button><button class="tw-ter tw-shop" id="wmGarage" style="left:${pc(townGarageAt()[0],1600)};top:${pc(townGarageAt()[1],720)}" aria-label="Umi'nin Sihirli Garajı"><span aria-hidden="true">${uiIc('garage')||'🔧'}</span><b>Garaj<small lang="en">Garage</small></b></button><button class="wm-bobo" id="wmBobo" aria-label="Umi">${boboHtml()}</button><button class="wm-hanger" id="jrDolap" aria-label="Umi'nin Dolabı"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 9a3.5 3.5 0 1 1 3.5 3.5c-1.6 0-3.5 1.2-3.5 3v1.2M20 16.7 6.5 26.5c-1.6 1.2-.8 3.5 1.2 3.5h24.6c2 0 2.8-2.3 1.2-3.5L20 16.7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>`;
  townAtmo(el);townCreatures();
  boboInto($('wmBobo'),townBoboPose());jrDolapDot();todGreet(tod);wmExtras(tod,last);
  requestAnimationFrame(()=>wmPlace(last,false));clearTimeout(renderWorld.t);renderWorld.t=setTimeout(boboReveal,900)}
// günün saati: sabah/akşam karşılaması günde bir kez; dönem değişince harita kendini yeniler
function todGreet(tod){if(!TimeOfDay.shouldGreet(P.todG,dk(),tod))return;P.todG=TimeOfDay.greetKey(dk(),tod);save();const g=TimeOfDay.PARTS[tod];
  clearTimeout(todGreet.t);todGreet.t=setTimeout(()=>{if(scr!=='journey')return;try{guide(g.en,g.tr)}catch(e){}const b=$('wmBobo');if(b){b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop')}},700)}
setInterval(()=>{try{const el=$('wMap');if(el&&P&&scr==='journey'&&el.dataset.tod!==TimeOfDay.part(new Date()))renderWorld()}catch(e){}},60000);
// ---- Bugünün Mini Sırrı, Keşif Kavanozu ve Haritada benim izim (sir.js) ----
// günün sırrı (sir.js) kasabanın 6 saklanma noktasından birinde durur: bölge + yuva → nokta (her gün aynı)
function wmAt(region,x,y){const box=$('twIn'),S=townSpots();if(!box||!S.length)return null;const sp=S[Secret.hash(region+'|'+x+'|'+y)%S.length];wmAt.spot=sp.id;
  return [sp.x/1600*box.clientWidth,sp.y/720*box.clientHeight,box.clientWidth]}
function wmExtras(tod,last){const M=$('wMap'),row=M&&(M.querySelector('.tw-in')||M.querySelector('.wm-row'));if(!row||!P)return;
  const jar=(P.jar&&P.jar.ids)||[];M.insertAdjacentHTML('beforeend',`<button class="wm-jar${jar.length>=Secret.ITEMS.length?' full':''}" id="wmJar" aria-label="Keşif kavanozu: ${jar.length} buluntu"><svg viewBox="0 0 28 32" aria-hidden="true"><rect x="7" y="2" width="14" height="5" rx="2" fill="#a1887f" stroke="#1d2a6b" stroke-width="1.8"/><path d="M6 8h16c2 0 3 2 3 4v14c0 3-2 4-4 4H7c-2 0-4-1-4-4V12c0-2 1-4 3-4z" fill="#e3f6ff" fill-opacity=".85" stroke="#1d2a6b" stroke-width="1.8"/>${jar.slice(-4).map((id,i)=>`<g transform="translate(${5+(i%2)*9} ${12+Math.floor(i/2)*8}) scale(.4)">${(Secret.byId(id)||{}).svg||''}</g>`).join('')}</svg><b>${jar.length}</b></button>`);
  const sec=P.secF===dk()?null:Secret.today(dk(),pid,tod,last),mk=Secret.mark(gnL(),dkOff(1),P.days[dkOff(1)]),big=young();
  if(sec)row.insertAdjacentHTML('beforeend',`<button class="wm-sec sec-${sec.item.a}${big?' big':''}" id="wmSec" data-sec="${sec.item.id}" aria-label="Gizli bir şey var!">${Secret.svg(sec.item.id)}</button>`);
  {const hw=P.hw;if(hw&&!hw.sent&&UNITS.some(x=>x.id===hw.u))M.insertAdjacentHTML('beforeend',`<button class="wm-hw${hw.done?' ok':''}" id="wmHw" aria-label="${hw.done?'Ödev tamam! Veliye özet':'Öğretmenin ödevi'}">${hwStarSvg(!!hw.done)}</button>`)}
  if(mk)M.insertAdjacentHTML('beforeend',`<button class="wm-mark" id="wmMark" aria-label="Dünkü resmin"><span class="wm-mk-in"></span></button>`);
  if(mk){const b=$('wmMark').querySelector('.wm-mk-in');b._mk=mk;if(mk.kind==='art'){const e=gnL().find(z=>z.t===mk.t);if(e)gnImg(e).then(u=>{if(u)b.innerHTML=`<img src="${u}" alt="">`})}else{const p=byId(mk.id);if(p){b.innerHTML=svgOf(p);paint(b,p)}}}
  const place=()=>{if(sec){const a=wmAt(sec.region,sec.x,sec.y),e=$('wmSec');if(a&&e){e.style.transform=`translate(${a[0]}px,${a[1]}px) translate(-50%,-50%)`;/* günün gizli buluntusu bir sır noktasında saklanır: o noktanın düğmesi yerini ona bırakır */row.querySelectorAll('[data-spot]').forEach(b=>b.hidden=b.dataset.spot===wmAt.spot)}}
    if(mk){const j=$('wmJar'),e=$('wmMark');if(j&&e)e.style.setProperty('--mkx',(j.offsetLeft+j.offsetWidth+12)+'px')}
    {const h=$('wmHw'),a=$('wmMark')||$('wmJar');if(h&&a)h.style.setProperty('--hwx',(a.offsetLeft+a.offsetWidth+12)+'px')}};
  requestAnimationFrame(place);clearTimeout(wmExtras.t);wmExtras.t=setTimeout(place,400)}
window.addEventListener('resize',()=>{try{if(scr==='journey'&&($('wmSec')||$('wmMark')))renderWorld()}catch(e){}});
function secFound(b){if(!b||b.classList.contains('found'))return;const it=Secret.byId(b.dataset.sec);if(!it)return;
  P.secF=dk();const r=Secret.jarAdd(P.jar,it.id);P.jar=r.jar;save();b.classList.add('found');
  b.insertAdjacentHTML('beforeend',`<span class="wm-sec-l" lang="en">${it.en}!</span>`);FX.play('win');try{say(it.en)}catch(e){}
  const bo=$('wmBobo');if(bo){boboInto(bo,'curious_peek');bo.classList.remove('hop');void bo.offsetWidth;bo.classList.add('hop');clearTimeout(secFound.t);secFound.t=setTimeout(()=>{if(bo.isConnected)boboInto(bo)},2600)}
  setTimeout(()=>{try{guide('You found it!','Buldun!')}catch(e){}},900);
  setTimeout(()=>{if(b.isConnected)b.remove();const j=$('wmJar');if(j){const L=P.jar.ids;j.querySelector('b').textContent=L.length;j.classList.remove('pop');void j.offsetWidth;j.classList.add('pop');j.setAttribute('aria-label',`Keşif kavanozu: ${L.length} buluntu`);if(r.full)j.classList.add('full')}
    if(r.full&&r.fresh)setTimeout(()=>{SFX.win();toast('Kavanoz doldu! Bütün sırları buldun!');try{guide('Wow! You found them all!','Vay! Hepsini buldun!')}catch(e){}},700)},reducedMotion()?600:1800)}
function openJar(){const L=(P.jar&&P.jar.ids)||[];SFX.tap();
  $('jrBox').innerHTML=`<h2>Keşif kavanozum</h2><p class="small">Her gün haritada bir sır saklanıyor. Bulduklarını buraya koyuyoruz.</p><div class="jar-g">${Secret.ITEMS.map(it=>L.includes(it.id)?`<button data-jit="${it.id}" aria-label="${it.en}">${Secret.svg(it.id)}<b lang="en">${it.en}</b></button>`:`<span class="jar-q" aria-label="henüz bulunmadı">?<small>${Secret.WHEN_TR[it.when]||''}</small></span>`).join('')}</div><button class="btn sm" id="jarX">Kapat</button>`;
  $('jrDlg').classList.add('on');guide(L.length?`You found ${L.length}!`:'Find a secret on the map!',L.length?`${L.length} sır buldun!`:'Haritada bir sır ara!')}
function openMark(mk){if(!mk)return;SFX.tap();const box=$('jrBox');
  const done=html=>{box.innerHTML=`<h2>Dünkü resmin</h2><div class="aw-pop on mk-pop">${html}</div><button class="btn sm" id="jarX">Kapat</button>`;$('jrDlg').classList.add('on');try{guide('Look! Your picture!','Bak! Senin resmin!')}catch(e){}};
  if(mk.kind==='art'){const e=gnL().find(z=>z.t===mk.t);if(!e)return;gnImg(e).then(u=>done(`<img src="${u||''}" alt="Dünkü resmin">`))}
  else{const p=byId(mk.id);if(!p)return;done(svgOf(p));paint(box.querySelector('.mk-pop'),p)}}
$('jrBox').addEventListener('click',e=>{const j=e.target.closest('[data-jit]');if(j){const it=Secret.byId(j.dataset.jit);try{say(it.en)}catch(x){}return}if(e.target.closest('#jarX')){SFX.tap();$('jrDlg').classList.remove('on')}});
function wmPlace(id,anim){const el=$('wMap'),b=$('wmBobo'),t=el&&el.querySelector(`[data-wm="${id}"]`);if(!b||!t)return;
  // Umi durağın sağ alt köşesinde, simgenin ortasını kapatmadan durur (orta her zaman durağa dokunur); dolap Umi'nin başının üstünde
  const bx=Math.max(t.offsetLeft+t.offsetWidth-b.offsetWidth*.4,t.offsetLeft+t.offsetWidth*.5+22),by=t.offsetTop+t.offsetHeight-b.offsetHeight*.85;
  b.classList.toggle('hop',!!anim);if(!anim){b.style.transition='none';requestAnimationFrame(()=>requestAnimationFrame(()=>{b.style.transition=''}))}b.style.transform=`translate(${bx}px,${by}px)`;{const h=$('jrDolap');if(h)h.style.transform=`translate(${bx+(b.offsetWidth-h.offsetWidth)/2}px,${by-h.offsetHeight+6}px)`}if(!anim)hCenter(el.querySelector('.wm-row'),t)}
$('jrAlb').onclick=()=>{SFX.tap();guide('My art wall','Sanat Duvarım');show('album',{tab:1})};$('jrFamily').onclick=()=>{SFX.tap();openFamily()};
const young=()=>age()<=4;
$('wMap').addEventListener('click',e=>{if(e.target.closest('#wmTer')){SFX.tap();try{guide('My living terrarium','Benim canlı teraryumum')}catch(x){}show('terra');return}{const s=e.target.closest('#wmSec');if(s){secFound(s);return}}if(e.target.closest('#wmJar')){openJar();return}if(e.target.closest('#wmHw')){hwStar();return}{const m=e.target.closest('#wmMark');if(m){openMark(m.querySelector('.wm-mk-in')._mk);return}}if(e.target.closest('#jrDolap')){SFX.tap();guide('My wardrobe',"Umi'nin Dolabı");wearShop();return}{const sp=e.target.closest('[data-spot]');if(sp){townSecret(sp);return}}{const ss=e.target.closest('[data-season]');if(ss){townSeasonTap(ss);return}}{const sg=e.target.closest('[data-ssngo]');if(sg){ssnGo(sg);return}}{const sa=e.target.closest('[data-ssnart]');if(sa){ssnArtTap(sa);return}}{const fr=e.target.closest('[data-friend]');if(fr){friendTap(fr);return}}if(townCreatureTap(e))return;const t=e.target.closest('[data-wm]');if(!t)return;const w=TOWN().find(x=>x.id===t.dataset.wm);if(!w)return;FX.region(w.fx||t.dataset.wm);
  if(t.classList.contains('go'))return;
  // 3–4 yaş: ilk dokunuş bölgenin adını söyler (yanlış dokunma affedilir), ikinci dokunuş açar
  if(young()&&!t.classList.contains('armed')){$('wMap').querySelectorAll('.armed').forEach(x=>x.classList.remove('armed'));t.classList.add('armed');wmPlace(w.id,true);try{guide(w.en,w.tr)}catch(x){}clearTimeout(t._ar);t._ar=setTimeout(()=>t.classList.remove('armed'),5000);return}
  t.classList.remove('armed');t.classList.add('go');P.wmLast=w.id;save();wmPlace(w.id,true);try{guide(w.en,w.tr)}catch(x){}
  setTimeout(()=>{t.classList.remove('go');show(w.id,{tab:1})},650)});
// Aileyle Oyna: ebeveynle birlikte oynanan oyunlar tek bir resimli köşede (ana ekranda metin kalabalığı yok)
const FAMG=[{k:'talk',go:()=>show('talk'),ic:'💬',t:'Konuşalım',en:"Let's talk"},{k:'voice',go:()=>show('voice'),ic:'🎙️',t:'Sesli karne',en:'My voice'},{k:'hunt',go:()=>openHunt(),ic:'🔍',t:'Ev avı',en:'Home hunt'},{k:'duel',go:()=>openDuel(),ic:'🤝',t:'Birlikte oyna',en:'Play together'},{k:'guess',go:()=>openGuess(),ic:'✏️',t:'Çiz, tahmin et',en:'Draw and guess'},{k:'tell',go:()=>openTell(),ic:'🗣️',t:'Anlat, çiz',en:'Tell and draw'}];
// Aileyle Oyna: ortak oyunlar yalnızca bu pencerede (çocuk haritasında kart yok)
function openFamily(){const L=FAMG;
  $('jrBox').innerHTML=`<h2>👪 Aileyle Oyna</h2><p class="small">Bir büyüğünle birlikte oyna!</p><div class="fam-g">${L.map(g=>`<button data-fg="${g.k}" aria-label="${g.t}"><span aria-hidden="true">${g.ic}</span><b>${g.t}</b></button>`).join('')}</div><button class="btn sm" id="famX">Kapat</button>`;
  $('jrDlg').classList.add('on');guide("Let's play together! Pick a game.",'Aileyle oynayalım! Bir oyun seç.')}
$('jrBox').addEventListener('click',e=>{const b=e.target.closest('[data-fg],#famX');if(!b)return;$('jrDlg').classList.remove('on');SFX.tap();if(b.id==='famX')return;const g=FAMG.find(x=>x.k===b.dataset.fg);try{say(g.en)}catch(x){}g.go()});
// önce oyna: çocuk ilk etkinliğini bitirince ebeveyne 1 dakikalık plan daveti
function playedAny(){return Object.values(P.days||{}).some(d=>(d.col||0)+(d.wins||0)+(d.drw||0)+(d.lis||0)>0||(d.sec||0)>=180)}
function renderPlanAsk(){const el=$('jrPlan');if(!el)return;const on=!!(P.planAsk&&!P.planDone&&P.planSnz!==dk()&&playedAny());el.hidden=!on;
  if(on)el.innerHTML=`<span class="jp-i" aria-hidden="true">👪</span><span class="jp-t"><b>Ebeveyn için: 1 dakika</b><small>Hedef, sevdiği konular ve günlük süreyle öğrenme planını kişiselleştirin.</small></span><button class="btn sm" id="jpGo">Başla</button><button class="link jp-x" id="jpX" aria-label="Daha sonra">✕</button>`}
$('jrPlan').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SFX.tap();if(b.id==='jpX'){P.planSnz=dk();save();renderPlanAsk()}else if(b.id==='jpGo')openGate(()=>openPlanWiz(),'Öğrenme planını bir ebeveyn hazırlasın.')});
// =============== Bugünün Yolculuğu: 3 adımlık sakin günlük akış (çiz/boya → mini oyun → masal/değer) ===============
// Geri sayım, ceza ve seri yok. Gün değişince şerit sessizce yenilenir. Adım, o türden herhangi bir etkinlik bitince dolar.
const DQ_KINDS=['art','game','story'];
const DQ_SAY={art:["Let's draw!",'Hadi çizelim!'],game:["Let's play!",'Hadi oynayalım!'],story:['Story time!','Masal zamanı!']};
const DQ_GIC={bpop:'🎈',balloons:'🎈',stars:'⭐',find:'🔎',memory:'🃏',shapes:'🔷',more:'⚖️',pattern:'🔁',feel:'😊',habitat:'🏡',feed:'🍌',paint:'🖍️',count:'🔢',odd:'🐸',add:'➕',bubble:'🫧',where:'📦',letter:'🔤',trace:'✍️',spell:'🔡',read:'📖',speak:'🗣️',gpick:'🎯'};
function dqPlan(){const d=dk();if(P.dayq&&P.dayq.d===d&&P.dayq.v===1)return P.dayq;
  const r=seeded(d+'|'+pid),pick=a=>a[Math.floor(r()*a.length)],young=age()<=4;
  const pics=agePics().filter(p=>p.th!=='numbers'),mzs=MZ.filter(o=>!young||!o.hard);
  const art=pick(young?['color','mtrace']:['color','mtrace','draw']);
  const games=(cfg().g||[]).filter(g=>GAMES[g]);
  const story=pick(young?['tale','dstory']:['tale','dstory','value']);
  P.dayq={d,v:1,s:[{k:'art',o:art,id:art==='color'?(pick(pics)||PICS[0]).id:art==='mtrace'?(pick(mzs)||MZ[0]).id:''},{k:'game',o:pick(games)||'balloons'},{k:'story',o:story,id:story==='dstory'?pick(Object.keys(DS_TALES)):''}],done:[0,0,0],cel:0};
  save();return P.dayq}
function dqIcon(s){
  if(s.k==='art'){const p=s.o==='draw'?null:byId(s.id);return p?{svg:svgOf(p),fill:defaultFill(p)}:{emo:'🎨'}}
  if(s.k==='game')return {emo:DQ_GIC[s.o]||'🎲'};
  return {emo:s.o==='value'?'🌱':s.o==='dstory'?'🚀':'📖'}}
function renderDayQ(){const el=$('dayQ');if(!el||!P)return;const q=dqPlan(),nx=q.done.indexOf(0);
  el.innerHTML=`<b class="dq-h">Bugünün yolculuğu</b><div class="dq-row">${q.s.map((s,i)=>{const ic=dqIcon(s);
    return `${i?'<i class="dq-ln'+(q.done[i-1]?' on':'')+'" aria-hidden="true"></i>':''}<button class="dq-s${q.done[i]?' done':''}${i===nx?' next':''}" data-dq="${i}" aria-label="${i+1}. adım: ${DQ_SAY[s.k][1]}${q.done[i]?' (tamam)':''}"><span class="dq-i">${ic.svg||`<em>${ic.emo}</em>`}</span>${q.done[i]?'<i class="dq-ok" aria-hidden="true">✓</i>':''}</button>`}).join('')}</div>
    <span class="dq-bobo" aria-hidden="true"></span>`;
  q.s.forEach((s,i)=>{const ic=dqIcon(s);if(ic.fill)paintWith(el.querySelector(`[data-dq="${i}"] .dq-i`),ic.fill)});
  el.classList.toggle('all',nx<0);
  if(nx<0&&!q.cel){q.cel=1;save();dqCele()}}
function dqCele(){const el=$('dayQ'),b=el.querySelector('.dq-bobo'),bear=byId('bear')||PICS[0];b.innerHTML=svgOf(bear);paintWith(b,defaultFill(bear));
  el.classList.add('cele');SFX.win();setTimeout(()=>guide('Hooray! You did all three!','Yaşasın! Bugünün yolculuğunu tamamladın!'),300);
  if(!reducedMotion())for(let i=0;i<10;i++){const s=document.createElement('i');s.className='dq-sp';s.style.left=(8+Math.random()*84)+'%';s.style.animationDelay=(i*.08)+'s';el.appendChild(s)}
  setTimeout(()=>{el.classList.remove('cele');el.querySelectorAll('.dq-sp').forEach(x=>x.remove())},3200)}
function dqGo(i){const q=dqPlan(),s=q.s[i];if(!s)return;try{guide(DQ_SAY[s.k][0],DQ_SAY[s.k][1])}catch(e){}
  if(s.k==='art'){if(s.o==='color')openPic(s.id);else if(s.o==='mtrace')openMtrace(s.id);else openDraw('free');return}
  if(s.k==='game'){startRun(s.o,{from:'day'});return}
  if(s.o==='dstory')return openDstory(s.id||'river');
  if(s.o==='value')return tabGo('values');
  const t=nextTale(null);if(t)openTale(t.id);else tabGo('tales')}
// tamamlanma: o türden bir etkinlik bitince ilgili adım dolar (sıra zorunlu değil)
function dayDo(k){try{if(!P)return;boboEv(k);const q=dqPlan(),i=DQ_KINDS.indexOf(k);if(i<0||q.done[i])return;q.done[i]=1;save()}catch(e){}}
$('dayQ').addEventListener('click',e=>{const b=e.target.closest('[data-dq]');if(!b)return;SFX.tap();dqGo(+b.dataset.dq)});
function renderJourney(){if(!P)return;applyAgeLook();renderDayQ();vtRemind();JR.back=false;JR.pend=null;const L=UL(),ci=jrIdx(),u=L[ci];JR.view=ci;const O=jrOrder(ci);
  const p=prof();setAv($('jrAv'),p.av);$('jrName').textContent=(p.auto?'':p.name)||'Merhaba!';$('jrStars').textContent=P.stars;meBadge(p);
  $('jrNo').textContent=`Bölüm ${ci+1} / ${L.length}`;$('jrEn').textContent=u.en;$('jrTr').textContent=u.tr;
  $('jrPrev').disabled=ci===0;$('jrNext').disabled=ci>=L.length-1;
  $('jrNext').classList.toggle('lk',ci<L.length-1&&!jrOpenCh(L,ci+1));
  const done=jrN(u,ci);
  $('jrProg').innerHTML=O.slice(0,5).map(k=>`<i class="${jrDone(u,k)?'on':''}"></i>`).join('')+`<small>${done}/5</small>`;
  $('jrDots').innerHTML=L.map((x,j)=>`<i class="${j===ci?'sel ':''}${jrCh(x)?'ok ':''}${jrOpenCh(L,j)?'':'lk'}"></i>`).join('');$('jrDots').setAttribute('role','img');$('jrDots').setAttribute('aria-label',`Bölüm ${ci+1} / ${L.length}`);
  // seri göstergesi çocuk haritasında yok (sakin teknoloji); ebeveyn özetinde duruyor
  const st=jrStreak();$('jrStreak').hidden=true;$('jrStreak').innerHTML=`${JR_ICO.sprout}<b>${st}</b><small>/7</small>`;$('jrStreak').setAttribute('aria-label',`Bu hafta ${st} gün yolculuktaydın`);$('jrStreak').title=`Bu hafta ${st} gün`;
  const cur=O.findIndex(k=>k==='chest'?!jrCh(u):!jrDone(u,k));
  const M=$('jrMap');M.dataset.scn=JR_SCN[u.id]||'meadow';
  // renklenen dünya: bölüm gri başlar, her durakla renk gelir
  M.style.setProperty('--gs',jrCh(u)?0:((1-done/5)*.85).toFixed(2));
  M.innerHTML=bgSvg(JR_SCN[u.id]||'meadow')+jrCritters(u)+'<svg class="jr-road" aria-hidden="true"></svg>'+O.map((k,i)=>{const d=k==='chest'?jrCh(u):jrDone(u,k),lk=cur>=0&&i>cur,now=i===cur;
    const K=JR_K[k];return `<button class="jn jn-${k}${d?' done':''}${lk?' lk':''}${now?' now':''}" data-k="${k}" aria-label="${K.t}${d?' (bitti)':lk?' (kilitli)':''}">${now?`<i class="jn-flag">${JR_ICO.flag}<span>Bugün</span></i>`:''}<span class="jn-c">${jrIcon(u,k,ci)}</span>${d&&k!=='chest'?`<i class="jn-ok">${JR_ICO.ok}</i>`:''}${lk?`<i class="jn-lk">${JR_ICO.lock}</i>`:''}<b>${K.t}<small lang="en">${K.en}</small></b></button>`}).join('')+jrDecoHtml(u)+'<button class="jr-mas" id="jrMas" aria-label="Oyun arkadaşım"></button><div class="jr-say" id="jrSay" hidden></div><button class="jr-dbtn" id="jrDeco" aria-label="Yıldızlarla süsle">'+JR_ICO.brush+'<b>Süsle</b></button>';
  M.querySelectorAll('[data-jp]').forEach(e=>paintWith(e,colorOf(byId(e.dataset.jp))));M.querySelectorAll('[data-cw]').forEach(e=>paintWith(e,colorOf(byId(e.dataset.cw))));paintVis(M);
  if(!mascotInto($('jrMas')))$('jrMas').innerHTML=avHtml(p.av);
  M.classList.toggle('fin',cur<0);JR.scroll=true;
  requestAnimationFrame(jrLayout);
  // ana sayfanın günlük parçaları (maskotun sözü, görevler, süre) yolculukta da görünür
  $('jrBud').append($('buddy'));$('jrDay').append($('forYou'),$('quest'),$('pSun'));
  try{renderQuest();updTimer();hwTake();renderBuddy();renderForYou()}catch(e){}
  renderPlanAsk();try{renderWorld()}catch(e){}
  // öğretmenin ödevi varsa yolculukta da görünsün
  {const hw=$('jrHw');try{renderHwCard()}catch(e){}hw.hidden=$('hwCard').hidden;hw.innerHTML=hw.hidden?'':$('hwCard').innerHTML}
  // yeni Umi bölümü: başlıkta küçük bir davet
  {const t=$('jrToday');try{const {k,ok,ep}=boboNext();t.hidden=!(k>=0&&ok);if(!t.hidden){t.innerHTML=`<span class="bn-i">${svgOf(tpic(ep.cover))}</span><b>Yeni Umi</b>`;t.dataset.ep=ep.id;t.setAttribute('aria-label','Yeni Umi bölümü: '+ep.title);paintWith(t.querySelector('.bn-i'),tFill(tpic(ep.cover)))}}catch(e){t.hidden=true}}
  // bölüm masalı: ilk girişte kısa dert, sandık açılınca mutlu son
  const s=jrSt(),tale=JR_TALE[u.id];let spoke=false;
  if(tale&&!s.seen[u.id]&&cur===0){s.seen[u.id]=1;save();jrBubble(tale[0],`Welcome to ${u.en}!`);spoke=true}
  else if(JR.just&&JR.just.startsWith(u.id+'|')){const k=JR.just.split('|')[1];JR.just=null;const n=M.querySelector(`.jn-${k}`);if(n)n.classList.add('pop');
    const nx=O[cur];jrBubble(nx==='chest'?'Bütün durakları geçtin! Hazine sandığını aç!':`Süper! Sıradaki durak: ${JR_K[nx]?JR_K[nx].t:''}`,nx==='chest'?'Open the treasure!':'Well done!');spoke=true}
  try{renderJrFam(u)}catch(e){}
  $('jrDeco').onclick=()=>{SFX.tap();jrDecoShop()};
  if(isCalm()&&!spoke&&!JR.calmSaid){JR.calmSaid=1;jrBubble('Akşam oldu. Şimdi sakin oyunlar ve masal zamanı.','Good evening!');spoke=true}
  if(!spoke)try{buddyHello()}catch(e){}
  if(!spoke)setTimeout(moodAsk,600)
}
function jrBubble(tr,en){const b=$('jrSay');if(!b)return;jrBubble.last=[en,tr];b.innerHTML=`<b>${esc(budName())}</b><span class="jr-st">${esc(tr)}</span><button class="jr-hear" data-hear="1" aria-label="Dinle">🔊</button>`;b.hidden=false;guide(en,tr);clearTimeout(jrBubble.t);jrBubble.t=setTimeout(()=>{if($('jrSay'))$('jrSay').hidden=true},9000)}
// =============== yıldızlarla dünyayı süsle ===============
const DECO=[['flower','flower','çiçek',3,'<circle cx="24" cy="18" r="6" fill="#ffd84d"/><g fill="#ff7aa8" stroke="#1d2a6b" stroke-width="2"><circle cx="24" cy="8" r="6"/><circle cx="34" cy="16" r="6"/><circle cx="30" cy="27" r="6"/><circle cx="18" cy="27" r="6"/><circle cx="14" cy="16" r="6"/></g><circle cx="24" cy="18" r="5" fill="#ffd84d" stroke="#1d2a6b" stroke-width="2"/><path d="M24 30v16" stroke="#2e7d32" stroke-width="3"/>'],
  ['tree','tree','ağaç',5,'<path d="M24 30v16" stroke="#6d4c41" stroke-width="6"/><circle cx="24" cy="20" r="15" fill="#66bb6a" stroke="#1d2a6b" stroke-width="2.5"/><circle cx="18" cy="16" r="3" fill="#e53935"/><circle cx="29" cy="23" r="3" fill="#e53935"/>'],
  ['rainbow','rainbow','gökkuşağı',8,'<g fill="none" stroke-width="5"><path d="M4 40a20 20 0 0 1 40 0" stroke="#e53935"/><path d="M9 40a15 15 0 0 1 30 0" stroke="#ffb300"/><path d="M14 40a10 10 0 0 1 20 0" stroke="#43a047"/><path d="M19 40a5 5 0 0 1 10 0" stroke="#1e88e5"/></g>'],
  ['house','house','ev',10,'<path d="M8 22L24 8l16 14v22H8z" fill="#ffcc80" stroke="#1d2a6b" stroke-width="2.5"/><path d="M4 24L24 6l20 18" fill="none" stroke="#e53935" stroke-width="4" stroke-linecap="round"/><rect x="20" y="30" width="9" height="14" fill="#8d6e63" stroke="#1d2a6b" stroke-width="2"/><rect x="12" y="25" width="6" height="6" fill="#81d4fa" stroke="#1d2a6b" stroke-width="1.5"/>'],
  ['balloon','balloon','sıcak hava balonu',12,'<path d="M24 4a14 14 0 0 1 14 14c0 8-8 14-10 18h-8c-2-4-10-10-10-18A14 14 0 0 1 24 4z" fill="#ff7043" stroke="#1d2a6b" stroke-width="2.5"/><path d="M24 4c-5 5-5 27 0 32M24 4c5 5 5 27 0 32" fill="none" stroke="#ffd84d" stroke-width="2"/><rect x="19" y="39" width="10" height="7" rx="2" fill="#8d6e63" stroke="#1d2a6b" stroke-width="2"/>'],
  ['castle','castle','kale',15,'<path d="M6 46V16h6v5h6v-5h12v5h6v-5h6v30z" fill="#b0bec5" stroke="#1d2a6b" stroke-width="2.5"/><rect x="19" y="32" width="10" height="14" rx="5" fill="#6d4c41" stroke="#1d2a6b" stroke-width="2"/><path d="M24 16V4l8 3-8 3" fill="#e53935" stroke="#1d2a6b" stroke-width="1.5"/>']];
const DSLOT={v:[[.2,.25],[.84,.55],[.16,.6],[.82,.84],[.3,.93],[.86,.14]],h:[[.18,.86],[.36,.18],[.6,.88],[.72,.16],[.9,.88],[.04,.2]]};
const jrDeco=u=>{P.deco=P.deco||{};return P.deco[u.id]=P.deco[u.id]||[]};
const jrDecoHtml=u=>jrDeco(u).map((id,i)=>{const d=DECO.find(x=>x[0]===id);return d?`<button class="jr-dc" data-dc="${id}" data-i="${i}" aria-label="${d[1]}" lang="en"><svg viewBox="0 0 48 48" aria-hidden="true">${d[4]}</svg></button>`:''}).join('');
function jrDecoShop(tab){if(tab==='wear')return wearShop(true);const u=UL()[JR.view];if(!u)return;const have=jrDeco(u),full=have.length>=6;
  $('jrBox').innerHTML=`${shopTabs('deco')}<h2>Dünyanı süsle</h2><p class="small">Yıldızlarınla bu bölüme süs koy. Sende <b>★ ${P.stars}</b> var.</p>${full?'<p class="small"><b>Bu bölüm dolu! Başka bölümü de süsleyebilirsin.</b></p>':''}
   <div class="dc-shop">${DECO.map(([id,en,tr,c,svg])=>`<button data-buy="${id}"${full||P.stars<c?' disabled':''}><svg viewBox="0 0 48 48" aria-hidden="true">${svg}</svg><b lang="en">${en}</b><small>${tr}</small><i>★ ${c}</i></button>`).join('')}</div>
   <button class="btn sm" data-buy="x">Kapat</button>`;$('jrDlg').classList.add('on')}
$('jrBox').addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(!b||b.disabled)return;const id=b.dataset.buy;$('jrDlg').classList.remove('on');if(id==='x'){SFX.tap();return}
  const d=DECO.find(x=>x[0]===id),u=UL()[JR.view];if(!d||!u||P.stars<d[3])return;P.stars-=d[3];jrDeco(u).push(id);save();SFX.win();renderJourney();
  const el=[...$('jrMap').querySelectorAll('.jr-dc')].pop();if(el)el.classList.add('pop');guide(`A ${d[1]}!`,`Dünyana bir ${d[2]} koydun!`,d[1])});
const shopTabs=k=>`<div class="shop-t" role="tablist"><button data-shop="deco" class="${k==='deco'?'sel':''}">Dünyanı süsle</button><button data-shop="wear" class="${k==='wear'?'sel':''}">Umi'nin Dolabı</button></div>`;
// Umi'nin Dolabı: açılmış eşyalar dokununca takılır/çıkar; kilitliler gölge + resimli ipucu (fiyat yok)
function wearShop(tabs){const W=P.wear=P.wear||{own:[],on:{}},M=myMascot(),b=lifeSt();b.fresh=0;save();jrDolapDot();
  const sv=(id,c)=>`<svg viewBox="-62 -100 124 160" aria-hidden="true">${WEAR_SVG[id](c)}</svg>`;
  $('jrBox').innerHTML=`${tabs?shopTabs('wear'):''}<h2 class="dl-h"><span aria-hidden="true">👕</span> Umi'nin Dolabı</h2><div class="dl-prev"><span class="dl-bobo" id="dlBobo"></span>${M?'<span class="wr-prev" id="wrPrev"></span>':''}</div>
   <div class="dc-shop dl-grid">${BoboLife.ITEMS.map(it=>{const own=W.own.includes(it.id),on=W.on[it.s]===it.id;
     return own?`<button data-wr="${it.id}" class="${on?'on':''}" aria-pressed="${on}" aria-label="${it.tr}">${sv(it.id,wearCol(it.id))}<b lang="en">${it.en}</b><small>${it.tr}</small><i>${on?'Takılı ✓':'Tak'}</i></button>`
       :`<button class="dl-lk" data-lk="${it.id}" aria-label="Kilitli: ${it.hint}"><span class="dl-sh">${sv(it.id)}</span><span class="dl-ic" aria-hidden="true">${it.ic}</span><small>${it.hint}</small></button>`}).join('')}</div>
   ${boboAccRow()}<button class="btn sm" data-buy="x">Kapat</button>`;
  boboInto($('dlBobo'));if(M)mascotInto($('wrPrev'));$('jrDlg').classList.add('on')}
$('jrBox').addEventListener('click',e=>{const t=e.target.closest('[data-shop]');if(t){SFX.tap();jrDecoShop(t.dataset.shop);return}
  const lk=e.target.closest('[data-lk]');if(lk){const it=BoboLife.item(lk.dataset.lk);if(it){SFX.tap();guide(it.he,it.hint)}return}
  const b=e.target.closest('[data-wr]');if(!b)return;const it=BoboLife.item(b.dataset.wr),W=P.wear;if(!it||!W||!W.own.includes(it.id))return;
  W.on[it.s]=W.on[it.s]===it.id?null:it.id;if(W.on[it.s]&&P.bobo01)delete P.bobo01[{t:'head',n:'neck',e:'eyes'}[it.s]];SFX.tap();if(W.on[it.s])say(`${cap(it.en)}!`);
  save();wearShop(!!$('jrBox').querySelector('.shop-t'));try{mascotInto($('jrMas'));boboInto($('wmBobo'))}catch(e){}});
// ---- yaşayan Umi: sayaçlar, keşif anı, dokunma tepkileri ----
function lifeSt(){const b=P.life=P.life||{};if(!b.c){const D=Object.values(P.days||{}),sum=f=>D.reduce((s,d)=>s+(f(d)||0),0);
    b.c={story:sum(d=>(d.lis||0)+(d.tl||0)),art:sum(d=>(d.col||0)+(d.drw||0)),game:sum(d=>d.wins),value:Object.keys(P.vf||{}).length,look:0}}
  b.pend=b.pend||[];return b}
function boboCheck(){const b=lifeSt(),W=P.wear=P.wear||{own:[],on:{}};W.on=W.on||{};
  const nw=BoboLife.check(Object.assign({},b.c,{days:Object.keys(P.days||{}).length}),W.own);
  nw.forEach(id=>{W.own.push(id);b.pend.push(id)});if(nw.length){b.fresh=1;save();jrDolapDot()}return nw}
function boboEv(k){try{if(!P)return;const b=lifeSt();b.c[k]=(b.c[k]||0)+1;if(['story','art','game'].includes(k))b.last={k,d:dk()};boboCheck()}catch(e){}}
function jrDolapDot(){const d=$('jrDolap');if(d&&P)d.classList.toggle('new',!!(P.life&&P.life.fresh))}
// haritaya dönünce: Umi bulduğu eşyayı gösterir, takar ve nedenini söyler (kutu yok, içerik belli)
function boboReveal(){try{if(scr!=='journey'||!P)return;const b=lifeSt();boboCheck();if(!b.pend.length)return;const bo=$('wmBobo'),row=$('wMap')&&$('wMap').querySelector('.wm-row');if(!bo||!row)return;
  const id=b.pend.shift(),it=BoboLife.item(id);save();if(!it)return;
  const fin=()=>{wearOn()[it.s]=id;save();boboInto(bo);try{mascotInto($('jrMas'))}catch(x){}bo.classList.remove('b-hug');void bo.offsetWidth;bo.classList.add('b-hug');setTimeout(()=>bo.classList.remove('b-hug'),900);
    [523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.25,'sine',.1));guide(it.why.en,it.why.tr);jrDolapDot()};
  if(reducedMotion())return fin();
  const g=document.createElement('span');g.className='wm-find';g.setAttribute('aria-hidden','true');g.innerHTML=`<svg viewBox="-62 -100 124 160">${WEAR_SVG[id](wearCol(id))}</svg>`;
  g.style.transform=bo.style.transform;row.append(g);tone(880,0,.3,'sine',.08,1320);setTimeout(()=>{g.remove();fin()},1300)}catch(e){}}
const BT={t:[],n:0,last:'',laughed:false,said:false};
const BSFX={giggle:()=>[880,988,1175].forEach((f,i)=>tone(f,i*.07,.09,'sine',.08)),laugh:()=>[880,988,1175,988,1175,1319].forEach((f,i)=>tone(f,i*.08,.1,'sine',.08)),
  jump:()=>tone(260,0,.25,'sine',.12,780),spin:()=>tone(400,0,.4,'triangle',.08,1200),sneeze:()=>{tone(700,0,.15,'sine',.06,900);tone(220,.22,.12,'triangle',.08,120)},
  yawn:()=>tone(520,0,.7,'sine',.07,260),tired:()=>tone(600,0,.5,'sine',.07,300),stretch:()=>tone(300,0,.5,'sine',.08,600)};
// Umi'nin cebinden kelime: günde bir kez, tekrar zamanı gelen bir resmi gösterir (soru yok, yanlış yok)
function boboPocket(m,w){if(!w)return;const row=$('wMap')&&$('wMap').querySelector('.wm-row');m.className=m.className.replace(/\bb-\w+/g,'').trim();void m.offsetWidth;m.classList.add('b-hug');setTimeout(()=>m.classList.remove('b-hug'),900);
  if(row){const g=document.createElement('span');g.className='wm-pocket';g.setAttribute('aria-hidden','true');g.innerHTML=svgOf(w);paintWith(g,defaultFill(w));g.style.transform=m.style.transform;row.append(g);setTimeout(()=>g.remove(),3600)}
  [659,784,988].forEach((f,i)=>tone(f,i*.08,.18,'sine',.09));guide(`Look what I found! ${cap(w.en)}!`,'Bak, cebimde ne var?',w.en);boboPocket.last=w.id}
function boboTap(m){if(!P)return;let r;
  // günün ilk dokunuşu: ruh hali ya da son etkinliği hatırlama; sonra gıdıklama
  if(!BT.said){BT.said=true;const L=lifeSt(),due=L.pocket!==dk()?loopDue():[];if(due.length){L.pocket=dk();save();return boboPocket(m,byId(due[0]))}r=BoboLife.mood(nowMin(),L.last,dk());BT.last=r.k}else r=BoboLife.tap(BT,Date.now());
  const k='b-'+r.k;m.className=m.className.replace(/\bb-\w+/g,'').trim();void m.offsetWidth;m.classList.add(k);clearTimeout(m._bt);m._bt=setTimeout(()=>m.classList.remove(k),r.k==='laugh'||r.k==='yawn'||r.k==='tired'?1400:800);
  (BSFX[r.k]||SFX.pop)();guide(r.en,r.tr);boboTap.last=r;
  // çok dokununca Umi yorulur ve bir bölgeyi gösterir: dokunmayı oyuna çevirir
  if(r.point){const ids=TOWN().map(w=>w.id).filter(x=>x!==P.wmLast),id=ids[Math.floor(Math.random()*ids.length)],t=$('wMap').querySelector(`[data-wm="${id}"]`);
    if(t){setTimeout(()=>wmPlace(id,true),700);t.classList.add('beck');setTimeout(()=>t.classList.remove('beck'),3500)}}}
function jrLayout(){const M=$('jrMap');if(!M||scr!=='journey')return;const W=M.clientWidth,H=M.clientHeight;if(!W||!H)return;
  const ns=[...M.querySelectorAll('.jn')],n=ns.length,hor=W>H*1.2;M.classList.toggle('hor',hor);M.classList.toggle('short',H<360);
  M.querySelectorAll('.jr-dc').forEach(b=>{const sl=DSLOT[hor?'h':'v'][+b.dataset.i]||[.5,.5];b.style.left=(W*sl[0])+'px';b.style.top=(H*sl[1])+'px'});
  const XS=[.5,.76,.5,.24,.5,.76],YS=[.64,.34,.66,.36,.64,.4];
  const pts=ns.map((_,i)=>hor?[W*(.08+.84*i/(n-1)),H*YS[i]]:[W*XS[i],H*(.2+.68*i/(n-1))]);
  ns.forEach((b,i)=>{b.style.left=pts[i][0]+'px';b.style.top=pts[i][1]+'px'});
  const seg=(a,b)=>hor?`C${(a[0]+b[0])/2} ${a[1]} ${(a[0]+b[0])/2} ${b[1]} ${b[0]} ${b[1]}`:`C${a[0]} ${(a[1]+b[1])/2} ${b[0]} ${(a[1]+b[1])/2} ${b[0]} ${b[1]}`;
  const path=k=>pts.slice(0,k+1).reduce((s,p,i)=>i?s+seg(pts[i-1],p):`M${p[0]} ${p[1]}`,'');
  const cur=ns.findIndex(b=>b.classList.contains('now')),dn=cur<0?n-1:cur;
  const R=M.querySelector('.jr-road');R.setAttribute('viewBox',`0 0 ${W} ${H}`);
  R.innerHTML=`<path d="${path(n-1)}" class="rd-b"/><path d="${path(n-1)}" class="rd-d"/>${dn>0?`<path d="${path(dn)}" class="rd-on"/>`:''}`;
  // maskot yolda yürür: bir önceki durakla şimdiki durağın arasında durur
  const m=$('jrMas');if(m){const s=m.offsetWidth||70,k=cur<0?n-1:cur;let c;
    if(k>0)c=[(pts[k-1][0]+pts[k][0])/2,(pts[k-1][1]+pts[k][1])/2];else c=hor?[pts[0][0],pts[0][1]+(pts[0][1]>H/2?-90:90)]:[pts[0][0]-100,pts[0][1]];
    m.style.left=Math.min(W-s,Math.max(0,c[0]-s/2))+'px';m.style.top=Math.min(H-s,Math.max(0,c[1]-s/2))+'px'}
  // dikey haritada sıradaki durak ekranın altında kaldıysa ona kaydır
  if(JR.scroll){JR.scroll=false;const nw=ns[cur<0?n-1:cur];if(nw&&!hor){const r=nw.getBoundingClientRect();if(r.bottom>innerHeight-100)scrollTo({top:scrollY+r.top-innerHeight*.45,behavior:'smooth'})}}}
addEventListener('resize',()=>{if(scr==='journey')jrLayout()});
function jrGo(k){const L=UL(),ci=JR.view,u=L[ci];if(!u)return;
  if(k==='chest')return jrChest(u);
  JR.pend={u:u.id,k,q:JR_K[k].q};JR.back=true;
  if(k==='learn')openUnit(u);
  else if(k==='paint')openPic(jrPic(u).id);
  else if(k==='play'){const pool=u.words.filter(w=>byId(w));startRun(null,{pool:pool.length>=3?pool:null,from:'journey'})}
  else if(k==='draw')openLesson(jrDrawPic(u,ci).id);
  else if(k==='trace')openLines();
  else if(k==='song')openSong(jrSong(u,ci).id);
  else if(k==='tale')openTale(jrTale(ci).id);
  else if(k==='hunt')openHunt()}
// ailecek görev: ekrandan uzaklaştıran, bir büyükle yapılan küçük gerçek dünya görevi
function jrFamTask(u){const ws=u.words.filter(w=>wEn(w));const w=ws[(u.id.length+ws.length)%Math.max(1,ws.length)]||ws[0];if(!w)return null;const en=wEn(w),tr=wTr(w);
  return /^c:/.test(w)?{w,en,tr:`Evde ${tr} renkli üç şey bulun ve her birine dokunup birlikte "${en}" deyin.`}:{w,en,tr:`Bir büyüğünle evde ${tr} bul (ya da kâğıda çiz) ve birlikte "${en}" deyin.`}}
function renderJrFam(u){const el=$('jrFam');if(!el)return;const t=jrFamTask(u),s=jrSt();s.fam=s.fam||{};if(!t){el.hidden=true;return}el.hidden=false;const done=s.fam[u.id];
  el.innerHTML=`<span class="jf-i" aria-hidden="true"><svg viewBox="0 0 48 48"><circle cx="17" cy="11" r="7" fill="#ffcc80" stroke="#1d2a6b" stroke-width="2"/><path d="M6 44V30a11 11 0 0 1 22 0v14z" fill="#42a5f5" stroke="#1d2a6b" stroke-width="2"/><circle cx="35" cy="22" r="5.5" fill="#ffcc80" stroke="#1d2a6b" stroke-width="2"/><path d="M27 44v-8a8 8 0 0 1 16 0v8z" fill="#ff7043" stroke="#1d2a6b" stroke-width="2"/><path d="M26 34l-4-4" stroke="#1d2a6b" stroke-width="2.5" stroke-linecap="round"/></svg></span><div><small>Ailecek görev</small><p>${esc(t.tr)}</p></div><button class="btn sm" id="jfDone"${done?' disabled':''} aria-label="${done?'Yaptık':'Yaptık!'}">${qBtn(done?'✅':'👍',done?'Yaptık ✓':'Yaptık!')}</button>`;
  el.querySelector('p').onclick=()=>sayTr(t.tr);
  $('jfDone').onclick=()=>{if(s.fam[u.id])return;s.fam[u.id]=dk();giveStar();save();SFX.win();guide(`Great teamwork! ${t.en}!`,'Harika ekip çalışması! +1 yıldız');renderJrFam(u);$('jrStars').textContent=P.stars}}
function jrMark(uid,k){const s=jrSt();(s.d[uid]=s.d[uid]||{})[k]=1;if(!s.days.includes(dk())){s.days.push(dk());if(s.days.length>60)s.days.shift()}}
// etkinlik bitince (questDo çağrısı) yolculuktaki durak işaretlenir
function jrHit(q){const p=JR.pend;if(!p||p.q!==q||!P)return;jrMark(p.u,p.k);JR.pend=null;JR.just=p.u+'|'+p.k;save()}
// sandığın anahtarı: bölümün kelimelerinden 3 soruluk küçük oyun, sonra sandık açılır
function jrKey(u){const ws=[...new Set(u.words.filter(w=>wEn(w)))];const tg=shuf(ws).slice(0,3),no=adK(3,4)-1;const K={u,tg,i:0,first:0,miss:false};
  const round=()=>{const w=K.tg[K.i],opts=shuf([w,...shuf(ws.filter(x=>x!==w&&wEn(x)!==wEn(w))).slice(0,no)]);K.miss=false;
    $('jrBox').innerHTML=`<h2>Sandığın anahtarı</h2><p class="jk-q">Dinle ve doğru resme dokun!</p><div class="jk-keys">${K.tg.map((_,j)=>`<i class="${j<K.i?'on':''}">${JR_ICO.key}</i>`).join('')}</div>
     <button class="round jk-hear" id="jkHear" aria-label="Tekrar dinle"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M17 8a5 5 0 0 1 0 8"/></svg></button>
     <div class="jk-opts">${opts.map(x=>`<button data-jk="${x}" aria-label="seçenek">${wVis(x)}</button>`).join('')}</div>`;
    paintVis($('jrBox'));$('jrDlg').classList.add('on');setTimeout(()=>say(wEn(w)),250);
    $('jkHear').onclick=()=>say(wEn(w));
    $('jrBox').querySelectorAll('[data-jk]').forEach(b=>b.onclick=()=>{if(b.dataset.jk===w){if(!K.miss)K.first++;SFX.ok();b.classList.add('ok');say('Yes!');K.i++;setTimeout(()=>K.i>=K.tg.length?done():round(),800)}
      else{K.miss=true;SFX.no();nope(b);setTimeout(()=>say(wEn(w)),400)}})};
  const done=()=>{const s=jrSt();s.q[u.id]={ok:K.first,n:K.tg.length,d:dk()};save();jrOpen(u)};
  if(tg.length<2)return jrOpen(u);round()}
function jrChest(u){if(jrCh(u)){SFX.tap();const t=JR_TALE[u.id];jrBubble(t?t[1]:'Bu sandığı açmıştın!','You did it!');return}SFX.tap();jrKey(u)}
function jrOpen(u){const s=jrSt();s.ch[u.id]=dn();if(!uSt()[u.id])uSt()[u.id]=dn();P.garden=(P.garden||0)+1;
  const sticker=u.words.map(byId).filter(Boolean).find(p=>!P.stickers[p.id]);if(sticker)P.stickers[sticker.id]=Object.assign({},colorOf(sticker));
  giveStar(3);save();SFX.win();
  const L=UL(),nx=L[JR.view+1],t=JR_TALE[u.id],q=s.q[u.id];
  $('jrBox').innerHTML=`<div class="jr-chest">${chestSvg(true)}</div><h2>Hazine senin!</h2><p class="jr-end">${esc(t?t[1]:'Bölümü bitirdin!')}</p>
   <ul class="jr-loot"><li><b>+3</b> yıldız</li><li>Bahçene <b>1 çiçek</b></li>${q?`<li>Anahtar oyunu: <b>${q.ok} / ${q.n}</b> ilk denemede</li>`:''}${sticker?`<li class="jr-stk">${svgOf(sticker)}<span>Yeni çıkartma: <b lang="en">${esc(sticker.en)}</b></span></li>`:''}</ul>
   <div class="tools"><button class="btn" id="jrCard">Aileme göster</button>${nx?`<button class="btn big" id="jrOn">Sıradaki bölüm ▸</button>`:`<button class="btn big" id="jrOn">Yolculuğu bitirdin!</button>`}</div>`;
  if(sticker)paintWith($('jrBox').querySelector('.jr-stk'),P.stickers[sticker.id]);
  $('jrDlg').classList.add('on');say(`Hooray! You finished ${u.en}!`);
  $('jrOn').onclick=()=>{SFX.tap();$('jrDlg').classList.remove('on');if(nx)JR.view=JR.view+1;renderJourney()};
  $('jrCard').onclick=()=>{SFX.tap();famCard(u)};
  $('jrBox').querySelector('.jr-chest').classList.add('burst')}
$('jrMap').addEventListener('click',e=>{const c=e.target.closest('[data-cw]');if(c){const p=byId(c.dataset.cw);c.classList.remove('hop');void c.offsetWidth;c.classList.add('hop');sayWord(p);return}
  const b=e.target.closest('.jn');if(!b)return;
  if(b.classList.contains('lk')){SFX.no();const nx=$('jrMap').querySelector('.jn.now');if(nx){nx.classList.add('wig');setTimeout(()=>nx.classList.remove('wig'),700);const K=JR_K[nx.dataset.k];guide(`First, ${K.en.toLowerCase()}!`,`Önce ${K.t} durağı!`)}return}
  SFX.tap();jrGo(b.dataset.k)});
$('jrEn').onclick=()=>{const u=UL()[JR.view];if(u)guide(u.en,u.tr)};
$('jrPrev').onclick=()=>{if(JR.view>0){SFX.tap();JR.view--;renderJourney()}};
$('jrMap').addEventListener('click',e=>{const b=e.target.closest('.jr-dc');if(!b)return;e.stopPropagation();b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');say(b.getAttribute('aria-label'))},true);
$('mvGo').onclick=()=>{SFX.tap();$('mvGo').hidden=true;mv.tok++;moveStep()};
$('jrNext').onclick=()=>{const L=UL();if(JR.view>=L.length-1)return;if(!jrOpenCh(L,JR.view+1)){SFX.no();guide('Open the treasure first!','Bu bölümü açmak için sandığı aç!');return}SFX.tap();JR.view++;renderJourney()};
// bölüm noktaları yalnız gösterge: küçük çocuk parmağı için hedef değil; gezinme önceki/sonraki oklarıyla
$('jrMe').onclick=()=>{SFX.tap();show('who')};
$('jrPar').onclick=()=>openGate('parent');
$('jrHw').onclick=()=>$('hwCard').click();
document.addEventListener('click',e=>{const h=e.target.closest('#jrSay [data-hear]');if(h&&jrBubble.last){SFX.tap();guide(...jrBubble.last);return}if(e.target.closest('#jrChHear')){SFX.tap();const L=UL(),u=L[JR.view==null?jrIdx():JR.view];if(u)guide(u.en,u.tr)}});
$('jrToday').onclick=()=>{const id=$('jrToday').dataset.ep;if(id){SFX.tap();openTale(id)}};
$('jrDlg').addEventListener('click',e=>{if(e.target.id==='jrDlg'){$('jrDlg').classList.remove('on');renderJourney()}});
// ---- adım adım çizim dersi: Bak → Birlikte çiz → Kendin boya; seçtiklerim (favoriler) ----
const ST_STG=[['look','Bak'],['draw','Birlikte çiz'],['paint','Kendin boya']];
const favs=()=>P.favs||(P.favs=[]);
function stepList(){const f=favs().filter(byId),L=f.concat(STEP_PICS.filter(x=>!f.includes(x)));if(dw.lesson&&!L.includes(dw.lesson))L.unshift(dw.lesson);return L}
function renderStPick(){$('stPick').innerHTML=stepList().map(id=>`<button data-l="${id}"${favs().includes(id)?' class="fav"':''}>${svgOf(byId(id))}${byId(id).en}</button>`).join('');
  $('stPick').querySelectorAll('button').forEach(b=>{paintWith(b,defaultFill(byId(b.dataset.l)));b.classList.toggle('sel',b.dataset.l===dw.lesson)});
  const s=$('stPick').querySelector('.sel');if(s)requestAnimationFrame(()=>hCenter($('stPick'),s))}
function openLesson(id){dw.lesson=id;openDraw('steps')}
// tuvalin görünen boyu aşamaya göre (Bak: araç yok, büyük tuval; Birlikte çiz / Kendin boya: palet + araçlar) ayarlanır;
// piksel tamponu açılışta tam boyutta kurulur, çizgiler yalnız ölçeklenir (dokunma noktası getBoundingClientRect ile eşlenir)
function dwFit(){const w=$('dwWrap');if(scr!=='draw'||!w)return;const W=fitSide(w,$('dwDock'));w.style.width=w.style.height=W+'px'}
function renderStages(){const k=ST_STG.findIndex(s=>s[0]===dw.stage);$('draw').dataset.st=dw.stage||'look';requestAnimationFrame(dwFit);
  $('stStg').innerHTML=ST_STG.map(([s,t],i)=>`<li class="${i<k?'ok':i===k?'now':''}"><i>${i<k?JR_ICO.ok:i+1}</i><span>${t}</span></li>`).join('');
  const f=$('stFav');f.classList.toggle('on',favs().includes(dw.lesson));f.setAttribute('aria-pressed',favs().includes(dw.lesson))}
// "Bak": maskot öğretmen parça parça çizer (çizgiler kendiliğinden belirir)
function stLook(){dw.stage='look';dw.step=0;dw.ctx.clearRect(0,0,dw.Pp,dw.Pp);const p=byId(dw.lesson),st=dw.steps;
  const D=1.15;$('dwGuide').innerHTML=`<svg viewBox="0 0 300 300" class="demo"><g fill="none" stroke="#1d2a6b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${st.map((s,i)=>`<g style="--d:${(i*D).toFixed(2)}s">${s.html}</g>`).join('')}</g></svg><span class="dm-mas" id="dmMas"></span>`;
  if(!mascotInto($('dmMas')))$('dmMas').remove();
  $('stDots').innerHTML='';$('stInfo').innerHTML=`İzle: ${esc(budName())} ${esc(p.tr)} çiziyor<small>Watch me draw a ${esc(p.en)}!</small>`;
  $('stNext').textContent='Ben de çizeyim ▸';$('stNext').classList.remove('fin');$('stPrev').textContent='Tekrar izle';$('stHide').hidden=true;$('dwPal').classList.add('dim');
  guide(`Watch me draw a ${p.en}!`,`İzle, ${p.tr} çiziyorum!`);renderStages();
  clearTimeout(stLook.t);stLook.t=setTimeout(()=>{if(scr==='draw'&&dw.stage==='look')guide('Now you try!','Şimdi sıra sende!')},Math.min(9000,st.length*D*1000+900))}
function stPaint(){dw.stage='paint';const p=byId(dw.lesson);$('dwGuide').innerHTML=`<svg viewBox="0 0 300 300"><g fill="none" stroke="#1d2a6b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" opacity=".18">${dw.steps.map(s=>s.html).join('')}</g></svg>`;$('stDots').innerHTML='';$('stHide').hidden=true;$('dwPal').classList.remove('dim');
  $('stInfo').innerHTML=`Şimdi kendin boya!<small>Colour your ${esc(p.en)}!</small>`;$('stNext').innerHTML=FIN_HTML;$('stNext').classList.add('fin');$('stPrev').textContent='◂ Geri';
  guide(`Colour your ${p.en}!`,'Şimdi renkleri seç ve kendin boya!');renderStages()}
$('stFav').onclick=()=>{const f=favs(),i=f.indexOf(dw.lesson);if(i>=0){f.splice(i,1);toast('Seçtiklerimden çıkarıldı')}else{f.unshift(dw.lesson);if(f.length>12)f.pop();toast('Seçtiklerime eklendi');say('I love it!')}SFX.tap();save();renderStages();renderStPick()};
function renderFavShelf(){const el=$('atFav');if(!el)return;const f=favs().filter(byId);el.hidden=!f.length;if(!f.length){el.innerHTML='';return}
  el.innerHTML=`<h3 class="sec">Benim seçtiklerim <small>kalp verdiğin çizimler</small></h3><div class="favs">${f.map(id=>`<button data-fl="${id}" aria-label="${esc(byId(id).en)} çiz"><span class="fv-sk">${svgOf(byId(id))}</span><b lang="en">${esc(byId(id).en)}</b><i>${esc(byId(id).tr)}</i></button>`).join('')}</div>`}
$('atFav').addEventListener('click',e=>{const b=e.target.closest('[data-fl]');if(!b)return;SFX.tap();openLesson(b.dataset.fl)});
// =============== Günlüğüm: çizim defteri (kâğıt resimleri, etiket, rozet, sesli not, haftalık görev) ===============
const WK_TASK=[
 {tr:'Evdeki kırmızı bir şeyi çiz',en:'Draw something red',w:'apple'},{tr:'En sevdiğin hayvanı çiz',en:'Draw your favourite animal',w:'cat'},
 {tr:'Ailenden birini çiz',en:'Draw someone in your family',w:'mom'},{tr:'Pencereden gördüğün şeyi çiz',en:'Draw what you see from the window',w:'tree'},
 {tr:'Bugün yediğin bir yiyeceği çiz',en:'Draw something you ate today',w:'banana'},{tr:'Hayalindeki evi çiz',en:'Draw your dream house',w:'house'},
 {tr:'Gökyüzünü çiz: güneş, bulut ya da yıldız',en:'Draw the sky',w:'sun'},{tr:'En sevdiğin oyuncağı çiz',en:'Draw your favourite toy',w:'ball'},
 {tr:'Mavi bir şey çiz',en:'Draw something blue',w:'fish'},{tr:'Bir araba ya da otobüs çiz',en:'Draw a car or a bus',w:'car'},
 {tr:'Kendini çiz!',en:'Draw yourself!',w:'girl'},{tr:'Bir çiçek bahçesi çiz',en:'Draw a flower garden',w:'flower'}];
const wkNo=()=>{const d=new Date(),j=new Date(d.getFullYear(),0,1);return d.getFullYear()*100+Math.floor(((d-j)/864e5+j.getDay()+6)/7)};
const wkTask=()=>WK_TASK[wkNo()%WK_TASK.length];
const gnL=()=>S.get('g_'+pid,[]);const gnS=g=>{if(!S.set('g_'+pid,g)){g=g.slice(0,6);S.set('g_'+pid,g)}};
const ROS=c=>`<svg viewBox="0 0 60 70" class="ros" aria-hidden="true"><path d="M18 40l-8 26 12-6 6 10 4-26zM42 40l8 26-12-6-6 10-4-26z" fill="${c}" stroke="#1d2a6b" stroke-width="2.5"/><g transform="translate(30 30)">${Array.from({length:12},(_,i)=>`<circle r="7" cx="${(19*Math.cos(i*Math.PI/6)).toFixed(1)}" cy="${(19*Math.sin(i*Math.PI/6)).toFixed(1)}" fill="${c}" stroke="#1d2a6b" stroke-width="2"/>`).join('')}<circle r="19" fill="#fff" stroke="#1d2a6b" stroke-width="3"/><path d="M0-10l3 6.5 7 .8-5.2 4.8 1.4 7L0 5.6-6.2 9.1l1.4-7L-10-2.7l7-.8z" fill="#ffd84d" stroke="#1d2a6b" stroke-width="1.6"/></g></svg>`;
const ROS_C=['#ff7043','#42a5f5','#66bb6a','#ab47bc','#ffca28','#ec407a'];
let gnPg=0,gnLab=false,gnRec=null,gnArm=false,chwPend=false;
const GN_MAX=100,GN_C={},gnKey=t=>'gi|'+pid+'|'+t;
const gnImg=x=>x.img?Promise.resolve(x.img):GN_C[x.t]?Promise.resolve(GN_C[x.t]):DB.get(gnKey(x.t)).then(v=>{if(v)GN_C[x.t]=v;return v}).catch(()=>null);
function gnDrop(id,t){DB.del('gi|'+id+'|'+t).catch(()=>{});DB.del('gr|'+id+'|'+t).catch(()=>{});DB.del('gn|'+id+'|'+t).catch(()=>{})}
function gnPurge(id){DB.keys().then(ks=>(ks||[]).filter(k=>typeof k==='string'&&(k.startsWith('gi|'+id+'|')||k.startsWith('gn|'+id+'|')||k.startsWith('gr|'+id+'|'))).forEach(k=>DB.del(k).catch(()=>{}))).catch(()=>{})}
// eski kayıtlar resmi telefon hafızasında (localStorage) tutuyordu: IndexedDB'ye taşı
function gnMig(){const g=gnL();g.filter(x=>x.img&&x.t).forEach(x=>{const im=x.img,me=pid;DB.put('gi|'+me+'|'+x.t,im).then(()=>{if(me!==pid)return;const h=gnL(),y=h.find(z=>z.t===x.t);if(y&&y.img){GN_C[y.t]=y.img;delete y.img;gnS(h)}}).catch(()=>{})})}
// ---- Bitti ✓ döngüsü: emeği kutla, Sanat Duvarı'na as, sonra iki resimli kart (yol.js) ----
function artPut(img,meta,prev){if(prev&&gnL().some(z=>z.t===prev)){gnS(gnL().filter(z=>z.t!==prev));gnDrop(pid,prev);delete GN_C[prev]}return addDiary(img,meta||{})}
// o.live: eser teraryumda canlandıysa (Magic Loop kaydı) iki kart yerine tek büyük "Masala götür" kartı açılır
function finishArt(kind,img,meta,o={}){const t=o.t||artPut(img,meta,o.prev),lv=o.live||null;SFX.ok();toast('Sanat Duvarına asıldı! ★');
  if(lv&&t){try{const g=gnL(),x=g.find(z=>z.t===t);if(x&&x.ml!==lv.id){x.ml=lv.id;gnS(g)}}catch(e){}}
  celebrate(()=>{try{if(o.after)o.after()}catch(e){}setTimeout(()=>lv?liveCard(lv,kind):nextCards(kind),reducedMotion()?200:700)});return t}
// Kesintisiz döngü: Bitti → eser teraryumda canlandı → Masala götür (3–4 yaş tek seçenek, 5–7 yaş iki)
function liveCard(lv,kind){if(!KIDS.includes(scr)){return}const box=$('jrBox'),y=young();
  box.innerHTML=`<div class="lv-card"><div class="lv-pic"><img class="cr-anim cr-${['fly','float','swim','sway','hop'].includes(lv.animType)?lv.animType:'hop'}" src="${esc(lv.svgDataUrl)}" alt=""><span class="lv-leaf" aria-hidden="true">🌿</span></div>
    <p class="lv-t"><b>Teraryumda canlandı!</b><small lang="en">It came alive!</small></p>
    <div class="lv-go${y?' one':''}"><button class="lv-b lv-tale" data-lv="tale" aria-label="Masala götür"><span aria-hidden="true">📖</span><b>Masala götür</b></button>${y?'':`<button class="lv-b lv-terra" data-lv="terra" aria-label="Teraryuma bak"><span aria-hidden="true">🌿</span><b>Teraryuma bak</b></button>`}</div>
    <button class="round nx-x" id="lvX" aria-label="Kapat">✕</button></div>`;
  box.dataset.k='live';box.dataset.nk=kind;liveCard.cur=lv;$('jrDlg').classList.add('on');
  const w=lv.wordEn||'friend';guide(`Your ${w} is alive! Shall we take it into a story?`,`${cap(lv.wordTr||'Eserin')} teraryumda canlandı! Masala götürelim mi?`)}
$('jrBox').addEventListener('click',e=>{const box=$('jrBox');if(box.dataset.k!=='live')return;const lv=liveCard.cur;const b=e.target.closest('[data-lv],#lvX');if(!b)return;
  box.dataset.k='';$('jrDlg').classList.remove('on');SFX.tap();if(b.id==='lvX'||!lv)return;if(b.dataset.lv==='tale')liveTale(lv);else show('terra')});
function svgJpeg(svg,px){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,px,px);x.drawImage(im,0,0,px,px);res(c.toDataURL('image/jpeg',.85))};im.onerror=rej;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})}
function nextCards(kind){const N=Yol.next(kind);if(!N||!KIDS.includes(scr))return;const box=$('jrBox');
  box.innerHTML=`<div class="nx-g">${['again','idea'].map(w=>{const c=N[w];return `<button class="nx-c nx-${w}" data-nx="${c.k}" aria-label="${esc(c.tr)}"><span class="nx-i" data-ic="${c.ic}">${svgOf(byId(c.ic)||PICS[0])}</span><b>${esc(c.tr)}</b>${w==='idea'?`<i class="nx-bb" aria-hidden="true">${boboHtml()}</i>`:'<i class="nx-re" aria-hidden="true">↻</i>'}</button>`}).join('')}</div><button class="nx-adv" data-nx="adv" aria-label="Sıradaki Macera"><span class="nx-ai" aria-hidden="true">${svgOf(byId('boat')||PICS[0])}</span><span class="nx-at"><b>Sıradaki Macera</b><small>Umi'yle oyna</small></span><i aria-hidden="true">▸</i></button><button class="round nx-x" id="nxX" aria-label="Kapat"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
  box.querySelectorAll('.nx-i').forEach(e=>paintWith(e,defaultFill(byId(e.dataset.ic)||PICS[0])));box.querySelectorAll('.nx-ai').forEach(e=>paintWith(e,defaultFill(byId('boat')||PICS[0])));box.querySelectorAll('.nx-bb').forEach(e=>paintWith(e,defaultFill(byId('bear')||PICS[0])));
  box.dataset.k='next';box.dataset.nk=kind;$('jrDlg').classList.add('on');guide(N.idea.en,'Bir daha mı, yoksa Umi\'nin önerisi mi?')}
function nextGo(k,from){$('jrDlg').classList.remove('on');SFX.tap();
  if(tkgaNext(k))return;
  if(k==='adv'){if(from==='story')show('tales',{tab:1});else advGo(null);return}
  if(k==='mix'){mixSel=[];show('mix');renderMix()}else if(k==='lines'){const i=LINES.indexOf(lnCur);if(scr==='lines')startLine(LINES[(i+1)%LINES.length]);else openLines()}
  else if(k==='story')openMyStory();else if(k==='free')openDraw('free');else if(k==='tales')show('tales',{tab:1});else if(k==='color')show('home',{tab:1})}
$('jrBox').addEventListener('click',e=>{const box=$('jrBox');if(box.dataset.k!=='next')return;const c=e.target.closest('[data-nx]');if(c){box.dataset.k='';nextGo(c.dataset.nx,box.dataset.nk);return}
  if(e.target.closest('#nxX')){box.dataset.k='';$('jrDlg').classList.remove('on');SFX.tap();if(box.dataset.nk==='lines'&&scr==='lines'){const i=LINES.indexOf(lnCur);startLine(LINES[(i+1)%LINES.length])}}});
// ---- Umi'nin İşaret Parmağı: yaratıcı ekranlarda 12 sn dokunulmazsa sıradaki mantıklı düğme nazikçe parlar (yol.js) ----
const IDLE={t:null,on:false};
function idleState(){const s={screen:scr};
  if(scr==='color'){s.done=$('done').classList.contains('on');s.filled=!!(pic&&P.fills[pic.id]&&Object.keys(P.fills[pic.id]).length)}
  else if(scr==='draw'){s.steps=dw.mode==='steps';s.ink=!$('dwLook').disabled}
  else if(scr==='mix'){s.sel=mixSel.length;s.result=!$('mixDone').hidden}
  else if(scr==='mystory'){s.next=!!$('msNext');s.save=!!$('msSave')}
  else if(scr==='garage'&&GA){s.ga=GA.stage;s.key=GA.key;s.care=GA.car?Garaj.step(GA.car):null}return s}
function idleFire(){IDLE.t=null;if(!P||document.visibilityState!=='visible'||document.querySelector('.modal.on,#cele.on'))return idleArm();
  const sel=Yol.idleTarget(idleState());if(!sel)return idleArm();const el=[...document.querySelectorAll('.scr.on '+sel)].find(e=>e.offsetParent&&!e.disabled);if(!el)return idleArm();
  IDLE.on=true;Gentle.glow(el,{bobo:boboHtml('gentle_help')});const bb=el.querySelector('.gl-bb');if(bb)paintWith(bb,defaultFill(byId('bear')||PICS[0]));el.classList.add('idle-pt');
  if(young())idleHand(el)}
// Gölge Parmak (Sprint 1): 3–4 yaşta yarı saydam bir el hedefe doğru süzülüp iki kez dokunur. Yazı yok; dokununca kaybolur.
function idleHand(el){document.querySelectorAll('.gp-hand').forEach(h=>h.remove());const r=el.getBoundingClientRect();if(!r.width)return;
  const h=document.createElement('i');h.className='gp-hand';h.setAttribute('aria-hidden','true');h.textContent='👆';
  h.style.left=Math.round(r.left+r.width/2-28)+'px';h.style.top=Math.round(Math.min(innerHeight-70,r.top+r.height*.55))+'px';document.body.appendChild(h)}
function idleArm(){clearTimeout(IDLE.t);let a=null;try{a=P?age():null}catch(e){}IDLE.t=setTimeout(idleFire,Yol.idleMs(a))}
function idleReset(){if(IDLE.on){IDLE.on=false;document.querySelectorAll('.idle-pt').forEach(e=>{e.classList.remove('idle-pt');Gentle.unglow(e.parentElement||document.body)});document.querySelectorAll('.gp-hand').forEach(h=>h.remove())}idleArm()}
['pointerdown','keydown'].forEach(k=>document.addEventListener(k,idleReset,true));idleArm();
function addDiary(img,o={}){const g=gnL(),t=Date.now(),me=pid;GN_C[t]=img;g.unshift(Object.assign({d:dk(),t},o));
  DB.put(gnKey(t),img).catch(()=>{const h=S.get('g_'+me,[]),y=h.find(z=>z.t===t);if(y){y.img=img;S.set('g_'+me,h)}});
  while(g.length>GN_MAX){const r=g.pop();gnDrop(pid,r.t)}
  if(g.length>=GN_MAX-10)setTimeout(()=>toast(`Sanat Duvarın dolmak üzere (${g.length} / ${GN_MAX}). Yer açılması için en eski sayfalar silinecek.`),1400);
  gnS(g);day().drw++;questDo('art');dayDo('art');save();return t}
function renderGallery(){const g=gnL();let mig=false;g.forEach((x,i)=>{if(!x.t){x.t=(Date.parse(x.d)||Date.now())-i;mig=true}});if(mig)gnS(g);gnMig();if($('gCnt'))$('gCnt').textContent=`${g.length} / ${GN_MAX}`;const T=wkTask(),wk=wkNo(),chDone=g.some(x=>x.ch===wk)||(P.chw===wk);
  gnPg=Math.max(0,Math.min(gnPg,g.length-1));
  const task=`<div class="gn-task${chDone?' ok':''}"><span class="gn-ti">${svgOf(byId(T.w)||PICS[0])}</span><div><small>Haftanın çizim görevi</small><b>${esc(T.tr)}</b><i lang="en">${esc(T.en)}</i></div>
   ${chDone?`<em>${JR_ICO.ok} Tamam</em>`:`<div class="gn-tb"><label class="btn sm">Kâğıda çizdim<input type="file" accept="image/*" capture="environment" id="gChw" hidden></label><button class="btn sm" id="gChwD" aria-label="Ekranda çiz">${qBtn('✏️','Ekranda çiz')}</button></div>`}</div>`;
  const add=`<div class="tools gn-add"><label class="btn"><svg class="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg> Kâğıttaki resmimi ekle<input type="file" accept="image/*" capture="environment" id="gFile" hidden></label><button class="btn" id="gDraw" aria-label="Yeni çizim">${qBtn('🖍️','Yeni çizim')}</button></div>`;
  if(!g.length){$('galTop').innerHTML=task+add;$('galView').innerHTML=`<div class="nb nb-empty"><div class="nb-pg"><b>Defterin boş</b><p>Kâğıda çizdiğin resmin fotoğrafını ekle ya da ekranda çiz. Her sayfa bir anı olur!</p></div></div>`;gnBind();return}
  const two=matchMedia('(min-width:760px)').matches,pg=i=>{const x=g[i];if(!x)return`<div class="nb-pg nb-blank"></div>`;const w=x.w&&byId(x.w),dd=new Date(x.t||Date.parse(x.d)||Date.now());
    return `<div class="nb-pg" data-pg="${i}"><span class="nb-date">${dd.toLocaleDateString('tr-TR',{day:'numeric',month:'long'})}</span>
     <div class="nb-ph${x.p?' paper':''}"><i class="tape"></i><img data-gt="${x.t}" alt="${w?esc(w.en):'resim'} ${i+1}"></div>
     ${w?`<button class="nb-lab" data-gn="say" lang="en">${esc(w.en)}<small lang="tr">${esc(x.n||w.tr)}</small></button>`:x.n?`<button class="nb-lab own" data-gn="lab">${esc(x.n)}<small>Adını değiştir</small></button>`:`<button class="nb-lab none" data-gn="lab">+ Adını koy</button>`}
     ${x.b!=null?`<span class="nb-ros">${ROS(ROS_C[x.b%ROS_C.length])}</span>`:''}
     <div class="nb-act">${x.v?`<button class="round" data-gn="play" aria-label="Sesli notu dinle">${JR_ICO.song}</button>`:''}${canRecord()?`<button class="round${gnRec?' rec':''}" data-gn="rec" aria-label="${x.v?'Sesli notu yeniden kaydet':'Resmini anlat, sesini kaydet'}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>`:''}
      <button class="round" data-gn="paint" aria-label="Bu resmi ekranda boya"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4l6 6-9 9H5v-6z"/></svg></button>
      <button class="round" data-gn="del" aria-label="Sayfayı sil"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg></button></div></div>`};
  const a=two?gnPg-gnPg%2:gnPg,per=two?2:1;
  $('galTop').innerHTML=task+szCard()+add;$('galView').innerHTML=`<div class="nb${two?' two':''}" id="nbBook">${pg(a)}${two?pg(a+1):''}</div>
   <div class="nb-nav"><button class="round" id="gnPrev" aria-label="Önceki sayfa"${a<=0?' disabled':''}>◂</button><span>${a+1}${two&&g[a+1]?'–'+(a+2):''} / ${g.length}</span><button class="round" id="gnNext" aria-label="Sonraki sayfa"${a+per>=g.length?' disabled':''}>▸</button></div>
   ${gnLab?`<div class="nb-labs" id="gnLabs"><b>Bu resimde ne var?</b><label class="gn-nm"><span>Resmine ne ad verdin?</span><input id="gnName" maxlength="24" autocomplete="off" enterkeyhint="done" placeholder="ör. kedi, güneş, elma" value="${esc(g[gnPg]&&g[gnPg].n||'')}"></label><div class="gn-match" id="gnMatch" aria-live="polite"></div><small class="gn-or">ya da resimlerden seç:</small><div class="chips">${gnLabWords().map(p=>`<button data-gw="${p.id}">${svgOf(p)}<span lang="en">${esc(p.en)}</span></button>`).join('')}</div></div>`:''}
   <div class="nb-thumbs">${g.map((x,i)=>`<button data-gi="${i}" class="${i===gnPg?'sel':''}"><img data-gt="${x.t}" loading="lazy" alt="sayfa ${i+1}"></button>`).join('')}</div>`;
  $('galView').querySelectorAll('.gn-ti,[data-gw]').forEach(b=>paintWith(b,colorOf(byId(b.dataset.gw||T.w)||PICS[0])));
  $('galView').querySelectorAll('img[data-gt]').forEach(im=>{const x=g.find(z=>String(z.t)===im.dataset.gt);if(x)gnImg(x).then(v=>{if(v)im.src=v})});
  if(g.length>=GN_MAX-10)$('galView').insertAdjacentHTML('afterbegin',`<p class="gn-full">Sanat Duvarın neredeyse dolu (${g.length} / ${GN_MAX}). Yeni sayfa eklenince en eski sayfa silinir.</p>`);
  gnBind()}
const canRecord=()=>!!(navigator.mediaDevices&&window.MediaRecorder);
function gnLabWords(){const ids=[...new Set(P.learned.concat(agePics().map(p=>p.id)))].map(byId).filter(p=>p&&p.th!=='numbers'&&p.th!=='shapes');return ids.slice(0,18)}
// Defterim sözlük bağı: yazılan Türkçe ad kelime havuzunda bulunursa İngilizcesi hemen gösterilir; kaydedince sayfa kişisel resimli sözlüğe girer
function gnMatchUpd(){const i=$('gnName'),o=$('gnMatch');if(!i||!o)return;const t=i.value.trim();const m=t&&window.Sozluk?Sozluk.match(t,PICS.filter(p=>ageOK(p)||P.learned.includes(p.id))):null;const p=m&&byId(m.id);
  o.innerHTML=!t?'':p?`<button class="gn-hit" data-gw="${p.id}" data-nm="${esc(t)}"><span class="gn-hi">${svgOf(p)}</span><span><b lang="tr">${esc(t)}</b> <i aria-hidden="true">→</i> <b lang="en">${esc(p.en)}</b><small>Kaydet ✓</small></span></button>`
   :`<button class="btn sm gn-own" data-gname="${esc(t)}">“${esc(t)}” adıyla kaydet</button><small class="gn-miss">Bu kelimeyi sözlükte bulamadım; adı yine de senin!</small>`;
  const h=o.querySelector('.gn-hi');if(h)paintWith(h,colorOf(p))}
function gnBind(){const v=$('galView');{const i=$('gnName');if(i){i.addEventListener('input',gnMatchUpd);i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const b=$('gnMatch').querySelector('button');if(b)b.click()}});gnMatchUpd()}}
  const f=$('gFile');if(f)f.onchange=async ev=>{const fl=ev.target.files[0];ev.target.value='';if(!fl)return;const img=await squareJpeg(fl);if(img){addDiary(img,{p:1});gnPg=0;gnLab=true;SFX.ok();toast('Resmin Sanat Duvarına asıldı ★');guide('What is it?','Bu resimde ne var? Adını koyalım!');renderGallery()}else toast('Fotoğraf açılamadı')};
  const c=$('gChw');if(c)c.onchange=async ev=>{const fl=ev.target.files[0];ev.target.value='';if(!fl)return;const img=await squareJpeg(fl);if(!img){toast('Fotoğraf açılamadı');return}const wk=wkNo();addDiary(img,{p:1,ch:wk,w:wkTask().w,b:gnL().length});P.chw=wk;giveStar(2);save();gnPg=0;SFX.win();toast('Haftanın görevi tamam! +2 yıldız ve rozet');say('Amazing! You did the challenge!');renderGallery()};
  const d=$('gChwD');if(d)d.onclick=()=>{SFX.tap();chwPend=true;openDraw('free');toast('Çizimini bitirince ✓ düğmesine bas')};
  const n=$('gDraw');if(n)n.onclick=()=>{SFX.tap();openDraw('free')};
  {const z=$('gSz');if(z)z.onclick=()=>{SFX.tap();szOpen()}}
  const pr=$('gnPrev'),nx=$('gnNext'),two=v.querySelector('.nb.two')?2:1;
  if(pr)pr.onclick=()=>{gnPg=Math.max(0,gnPg-two);gnLab=false;SFX.page?SFX.page():SFX.tap();flip(-1)};
  if(nx)nx.onclick=()=>{gnPg=gnPg-gnPg%two+two;gnLab=false;SFX.page?SFX.page():SFX.tap();flip(1)}}
function flip(dir){renderGallery();const b=$('nbBook');if(b){b.classList.add(dir>0?'fl-n':'fl-p');setTimeout(()=>b&&b.classList.remove('fl-n','fl-p'),450)}}
$('galView').addEventListener('click',async e=>{const t=e.target.closest('[data-gi]');if(t){gnPg=+t.dataset.gi;gnLab=false;SFX.tap();renderGallery();return}
  const gn=e.target.closest('[data-gname]');if(gn){const g=gnL(),x=g[gnPg];if(!x)return;x.n=gn.dataset.gname.slice(0,24);delete x.w;gnS(g);gnLab=false;SFX.ok();toast(`Resminin adı: ${x.n}`);renderGallery();return}
  const w=e.target.closest('[data-gw]');if(w){const g=gnL(),x=g[gnPg];if(!x)return;x.w=w.dataset.gw;if(w.dataset.nm)x.n=w.dataset.nm.slice(0,24);else delete x.n;let first=false;if(x.b==null){x.b=gnPg+g.length;first=true}gnS(g);gnLab=false;const p=byId(x.w);learn(x.w);if(first){giveStar();toast(`Rozet kazandın! Bu bir ${p.tr}.`)}save();SFX.win();say(`It is ${aAn(p.en)} ${p.en}!`);renderGallery();return}
  const b=e.target.closest('[data-gn]');if(!b)return;const pg=b.closest('[data-pg]');if(pg)gnPg=+pg.dataset.pg;const g=gnL(),x=g[gnPg];if(!x)return;const k=b.dataset.gn;
  if(k==='lab'){SFX.tap();gnLab=true;renderGallery();const L=$('gnLabs');if(L)L.scrollIntoView({block:'nearest',behavior:'smooth'});guide('What is it?','Bu resimde ne var?')}
  else if(k==='say'){SFX.tap();const p=byId(x.w);if(p)say(`It is ${aAn(p.en)} ${p.en}!`)}
  else if(k==='paint'){SFX.tap();try{const bl=await (await fetch(await gnImg(x))).blob();show('photo');phLoad(bl)}catch(er){toast('Resim açılamadı')}}
  else if(k==='play'){SFX.tap();try{const r=await DB.get('gn|'+pid+'|'+x.t);if(r)playBlob(r);else toast('Sesli not bulunamadı')}catch(er){}}
  else if(k==='rec')gnRecord(x);
  else if(k==='del'){if(!gnArm){gnArm=true;b.classList.add('arm');toast('Silmek için tekrar dokun');setTimeout(()=>{gnArm=false;b.classList.remove('arm')},3000);return}
    gnArm=false;g.splice(gnPg,1);gnS(g);gnDrop(pid,x.t);SFX.tap();renderGallery()}});
// sesli not: çocuk resmini 10 saniyede anlatır (yalnızca bu cihazda saklanır)
async function gnRecord(x){if(gnRec){try{gnRec.stop()}catch(e){}return}
  let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast('Mikrofon açılamadı');return}
  const ch=[],r=new MediaRecorder(st);gnRec=r;r.ondataavailable=ev=>ev.data.size&&ch.push(ev.data);
  r.onstop=async()=>{st.getTracks().forEach(t=>t.stop());gnRec=null;const blob=new Blob(ch,{type:r.mimeType||'audio/webm'});
    try{await DB.put('gn|'+pid+'|'+x.t,blob);const g=gnL(),y=g.find(z=>z.t===x.t);if(y){y.v=1;gnS(g)}SFX.ok();toast('Sesli not kaydedildi')}catch(e){toast('Kaydedilemedi')}if(scr==='gallery')renderGallery()};
  r.start();SFX.tap();toast('Kayıt başladı: resmini anlat! (10 sn)');renderGallery();setTimeout(()=>{if(gnRec===r)try{r.stop()}catch(e){}},10000)}

// =============== aile karnesi: bölüm bitince paylaşılabilir kart ===============
function famCard(u){openGate(()=>famCardMake(u),'Kartı paylaşmak için lütfen bir ebeveyn devam etsin.')}
async function famCardMake(u){const p=prof(),c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,1350);g.addColorStop(0,'#fff6d6');g.addColorStop(1,'#ffe0ec');x.fillStyle=g;x.fillRect(0,0,1080,1350);
  x.strokeStyle='#1d2a6b';x.lineWidth=14;x.strokeRect(40,40,1000,1270);x.strokeStyle='#ffd84d';x.lineWidth=8;x.strokeRect(66,66,948,1218);
  const F='Fredoka,"Trebuchet MS",sans-serif';x.fillStyle='#1d2a6b';x.textAlign='center';
  x.font=`600 46px ${F}`;x.fillText('Boya · Duy · Söyle',540,150);
  x.font=`700 96px ${F}`;x.fillText('Tebrikler',540,290);x.fillStyle='#d63a30';x.font=`700 84px ${F}`;x.fillText((cardName()||'Küçük ressam')+'!',540,390);
  const M=myMascot();if(M){try{const im=new Image();const s=new XMLSerializer().serializeToString(new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">${mascotSvg(M)}</svg>`,'image/svg+xml').documentElement);
    im.src=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}));await new Promise(r=>{im.onload=r;im.onerror=r});x.drawImage(im,390,420,300,300)}catch(e){}}
  x.fillStyle='#1d2a6b';x.font=`500 44px ${F}`;x.fillText(`Bölüm ${u.no} tamamlandı`,540,790);
  x.font=`700 70px ${F}`;x.fillText(u.en,540,880);x.font=`500 44px ${F}`;x.fillText(u.tr,540,940);
  const ws=u.words.map(w=>wEn(w)).filter(Boolean).slice(0,10);x.font=`500 38px ${F}`;x.fillStyle='#3d4a8a';
  const lines=[];let cur='';ws.forEach(w=>{if((cur+' · '+w).length>34){lines.push(cur);cur=w}else cur=cur?cur+' · '+w:w});if(cur)lines.push(cur);
  x.fillText('Öğrendiği kelimeler:',540,1030);lines.slice(0,3).forEach((l,i)=>x.fillText(l,540,1090+i*54));
  x.font=`500 34px ${F}`;x.fillStyle='#6a6f8f';x.fillText(new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'}),540,1250);
  const url=c.toDataURL('image/png');
  $('jrBox').innerHTML=`<h2>Aile karnesi</h2><img class="fam-img" src="${url}" alt="Bölüm karnesi"><div class="tools"><button class="btn" id="fcClose">Kapat</button><button class="btn big" id="fcShare">Paylaş / kaydet</button></div>`;$('jrDlg').classList.add('on');
  $('fcClose').onclick=()=>{$('jrDlg').classList.remove('on');if(scr==='journey')renderJourney()};
  $('fcShare').onclick=async()=>{try{const bl=await (await fetch(url)).blob(),f=new File([bl],`karne-${u.id}.png`,{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Boya Duy Söyle karnesi'});return}}catch(e){if(e&&e.name==='AbortError')return}
    const a=document.createElement('a');a.href=url;a.download=`karne-${u.id}.png`;document.body.appendChild(a);a.click();a.remove();toast('Kart indirildi')}}

// =============== kardeşle birlikte çiz: sırayla aynı sayfaya ===============
function openDuo(){const me=prof(),o=(profiles||[]).filter(x=>x.id!==me.id)[0];
  const pl=[{n:me.name||'Ben',av:me.av},o?{n:o.name||'Kardeşim',av:o.av}:{n:'Ailem',av:null}];
  openDraw('free');duo={pl,turn:0,left:20,tk:0};$('dwTitle').textContent='Birlikte çiz';duoTick();guide(`${pl[0].n}, you start!`,`İlk sıra ${pl[0].n}'da! Sonra ${pl[1].n}.`)}
function duoBar(){const b=$('duoBar');if(!duo){b.hidden=true;b.innerHTML='';return}const d=duo;b.hidden=false;
  b.innerHTML=d.pl.map((p,i)=>`<span class="du-p${i===d.turn?' on':''}"><span class="du-av">${p.av?avHtml(p.av):'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" fill="#ff5a4e"/></svg>'}</span><b>${esc(p.n)}</b>${i===d.turn?`<em>${d.left} sn</em>`:''}</span>`).join('<i class="du-x">⇄</i>')}
function duoTick(){if(!duo)return;const t=++duo.tk;duoBar();const step=()=>{if(!duo||duo.tk!==t||scr!=='draw'){if(scr!=='draw')duo=null;duoBar();return}
  duo.left--;if(duo.left<=0){duo.turn=1-duo.turn;duo.left=20;SFX.ok();const n=duo.pl[duo.turn].n;say(`Your turn, ${n}!`);toast(`Sıra ${n}'da!`)}duoBar();setTimeout(step,1000)};setTimeout(step,1000)}
// =============== başlangıç ===============
$('rNote').textContent=API?'Hesabınız güvenli sunucumuzda tutulur; başka telefondan giriş yapabilir, şifrenizi e-postayla sıfırlayabilirsiniz. Çocuk ses kayıtları, çizimler ve fotoğraflar telefondan çıkmaz.':'Bu sürümde hesabınız yalnızca bu telefonda saklanır.';
if(cloudOn())setTimeout(()=>syncNow(false),1500);
const acc0=S.get('account',null);
if((!profiles||!profiles.length)&&(!acc0||!ACCOUNTS))show('welcome');
else if(ACCOUNTS&&acc0&&!S.get('session',false))show('welcome');
else if(!profiles||!profiles.length)openSetup('new');
else if(profiles.length>1)show('who');
else{load(profiles[0].id);show(location.hash==='#tales'?'tales':location.hash==='#home'?'home':location.hash==='#map'?'journey':homeScr())}

// ---- İyilik Ağacı: dokununca hangi iyilikten büyüdüğünü gösteren sıcak rozet ----
$('vTree').addEventListener('click',e=>{const sv=e.target.closest('svg.vtree'),bd=$('vtBadge');if(!sv||!bd||!P)return;const og=sv.classList.contains('vtree06')?(e.target.closest('.vt-it')||vt06Near(sv,e)):null,i=sv.classList.contains('vtree06')?(og?+og.dataset.i:-1):Agac.nearest(P.vt,...svgPt(sv,e),34);
  sv.querySelectorAll('.vt-sel').forEach(g=>g.classList.remove('vt-sel'));if(i<0){bd.hidden=true;return}
  const it=P.vt[i],V=valOf(it.v),b=Agac.badge(it,V?{[it.v]:V}:{},fmtDue),g=sv.querySelector(`.vt-it[data-i="${i}"]`);if(g)g.classList.add('vt-sel');
  bd.style.setProperty('--vc',b.color);bd.innerHTML=`<span class="vb-i">${V?svgOf(tpic(V.icon)):`<b>${b.emo}</b>`}</span><span class="vb-t"><b>${esc(b.name)} <i aria-hidden="true">${b.calm?'🌸':b.emo}</i></b><small>${esc(b.text)}</small>${b.day?`<em>${esc(b.day)}</em>`:''}</span>`;
  {const ic=bd.querySelector('.vb-i');if(V&&ic)paintWith(ic,tFill(tpic(V.icon)))}
  const r=sv.getBoundingClientRect(),W=$('vtWrap').getBoundingClientRect(),gb=og&&og.getBoundingClientRect(),[x,y]=og?[0,0]:svgPt(sv,e),px=gb?gb.left+gb.width/2-W.left:r.left-W.left+x*r.width/300,py=gb?gb.top+gb.height/2-W.top:r.top-W.top+y*r.height/300;
  bd.style.left=Math.max(8,Math.min(W.width-228,px-110))+'px';bd.style.top=Math.max(4,py-96)+'px';bd.hidden=false;bd.classList.remove('pop');void bd.offsetWidth;bd.classList.add('pop');SFX.pop();
  try{if(V)guide(V.en,V.tr);else if(b.calm)guide('You calmed down. A calm flower!','Sakinleştin, bir çiçek açtı.');else sayTr('Görev kuşu')}catch(x){}});
// ---- Fikir A: dünden bugüne köprü; dün görev yaptıysa Umi haritada hatırlatır ----
function vtRemind(){if(!P||P.vtRem===dk())return;vstate();const lb=Agac.lastBird(P.vt,dkOff(1));if(!lb)return;P.vtRem=dk();save();
  setTimeout(()=>{if(scr==='journey'&&!document.querySelector('.modal.on'))guide('Yesterday you did your mission!','Dün ekran dışı görevini yaptın! Kuşun İyilik Ağacında seni bekliyor.')},2600)}
// ---- Fikir B: Sanat Duvarım'da yarım kalan boyamalar (en çok 3), tek dokunuşla devam ----
function halfList(){if(!P||!P.fills)return [];return Object.keys(P.fills).filter(id=>{const p=byId(id);return p&&p.th!=='numbers'&&!(P.done||[]).includes(id)&&Object.keys(P.fills[id]||{}).length}).slice(-3).reverse()}
function renderHalf(){const el=$('halfRow');if(!el||!P)return;const L=halfList();el.hidden=!L.length||P.albTop==='st';if(!L.length){el.innerHTML='';return}const yg=young();
  el.innerHTML=`<h3 class="half-h"><span aria-hidden="true">🖍️</span> <span class="half-ht">Yarım kalanlar</span></h3><div class="half-g">${L.map(id=>{const p=byId(id),f=Math.min(1,Object.keys(P.fills[id]).length/Math.max(1,nKeys(p))),pc=Math.round(f*100);
    return `<button class="half-c" data-half="${id}" aria-label="Devam et: ${esc(p.tr)}"><span class="half-i">${svgOf(p)}</span>${yg?'':`<span class="half-p" aria-hidden="true"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="#fff" stroke="#e0e0e0" stroke-width="4"/><circle cx="18" cy="18" r="15" fill="none" stroke="#43a047" stroke-width="4" stroke-dasharray="${(94.2*f).toFixed(1)} 94.2" transform="rotate(-90 18 18)" stroke-linecap="round"/></svg><b>${pc}%</b></span>`}</button>`}).join('')}</div>`;
  el.querySelectorAll('[data-half]').forEach(b=>paintWith(b.querySelector('.half-i'),P.fills[b.dataset.half]))}
$('halfRow').addEventListener('click',e=>{const b=e.target.closest('[data-half]');if(!b)return;SFX.tap();openPic(b.dataset.half)});

// ---- Çocuğumun Kartpostalı: ebeveyn onayıyla eseri sıcak bir tebrik kartına çevir, PNG indir ya da paylaş ----
const PC_W=1200,PC_H=900,PC_FR=[{id:'sun',tr:'Güneş',bg:'#fff3d6',ed:'#ffb300'},{id:'flower',tr:'Çiçek',bg:'#fde4ee',ed:'#ec407a'},{id:'star',tr:'Yıldız',bg:'#e3ecff',ed:'#3f51b5'}];
let pcCur=null;
function pcDeco(f){const r=Agac.hash(f.id);let o='';const n=22;
  for(let i=0;i<n;i++){const t=i/n,side=i%4,x=side<2?40+((t*7919+r%97)%1)*1120:side===2?42:PC_W-42,y=side===0?42:side===1?PC_H-42:60+((t*4099+r%53)%1)*780;
    o+=f.id==='sun'?`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="15" fill="#ffca28" stroke="#f57f17" stroke-width="3"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0-21v-9" transform="rotate(${a})" stroke="#f57f17" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>`
     :f.id==='flower'?`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">${[0,72,144,216,288].map(a=>`<ellipse rx="9" ry="15" cy="-13" transform="rotate(${a})" fill="${['#f48fb1','#ce93d8','#ffab91'][i%3]}" stroke="#ad1457" stroke-width="2"/>`).join('')}<circle r="7" fill="#ffd54f" stroke="#ad1457" stroke-width="2"/></g>`
     :`<path transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(1.5)" d="M0-14l4 9 10 1-7.5 7 2 10L0 8l-8.5 5 2-10L-14-4l10-1z" fill="${['#ffd54f','#90caf9','#fff'][i%3]}" stroke="#283593" stroke-width="1.6" stroke-linejoin="round"/>`}return o}
function pcSvg(img,e,f){const p=prof()||{},nm=p.auto?'':(p.name||''),w=e.w&&byId(e.w),T=(x,y,t,fs,o='')=>`<text x="${x}" y="${y}" font-family="Fredoka,sans-serif" font-weight="700" font-size="${fs}" fill="#1d2a6b" ${o}>${esc(t)}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${PC_W}" height="${PC_H}" viewBox="0 0 ${PC_W} ${PC_H}"><rect width="${PC_W}" height="${PC_H}" fill="${f.bg}"/>
  <rect x="18" y="18" width="${PC_W-36}" height="${PC_H-36}" rx="36" fill="none" stroke="${f.ed}" stroke-width="10"/>${pcDeco(f)}
  <g transform="rotate(-2.5 400 450)"><rect x="96" y="126" width="620" height="660" rx="14" fill="#fff" stroke="#1d2a6b" stroke-width="4"/><image x="126" y="156" width="560" height="560" preserveAspectRatio="xMidYMid meet" href="${img}" xlink:href="${img}"/>${w?T(406,762,w.en,34,'text-anchor="middle"'):''}</g>
  ${T(790,280,'Sevgilerle,',62)}${nm?T(790,370,nm,74):''}${T(790,nm?440:370,`${p.age||5} yaş`,44,'opacity=".8"')}
  <path d="M790 ${nm?482:412}h320" stroke="${f.ed}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14"/>
  ${T(790,nm?560:490,new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'}),32,'opacity=".75"')}
  ${T(950,800,'Boya · Duy · Söyle',30,'text-anchor="middle" opacity=".65"')}</svg>`}
async function pcOpen(e){const img=await gnImg(e);if(!img){toast('Resim bulunamadı');return}pcCur={e,img,f:pcCur&&pcCur.f||'sun'};pcRender()}
function pcRender(){const box=$('jrBox'),c=pcCur,f=PC_FR.find(x=>x.id===c.f)||PC_FR[0];
  box.innerHTML=`<h2>Kartpostal</h2><div class="pc-pv">${pcSvg(c.img,c.e,f).replace(/^<svg xmlns="[^"]+" xmlns:xlink="[^"]+" width="\d+" height="\d+"/,'<svg role="img" aria-label="Kartpostal önizleme"')}</div>
   <div class="pc-fr" role="group" aria-label="Çerçeve">${PC_FR.map(x=>`<button data-pcf="${x.id}" class="${x.id===f.id?'on':''}" aria-pressed="${x.id===f.id}" style="--pc:${x.ed};--pb:${x.bg}"><i aria-hidden="true"></i>${x.tr}</button>`).join('')}</div>
   <div class="tools"><button class="btn big" id="pcShare">Paylaş</button><button class="btn" id="pcDl">PNG indir</button><button class="btn" id="pcX">Kapat</button></div>
   <p class="small">WhatsApp ve diğer uygulamalara telefonun paylaşım menüsünden gönderilir; resim hiçbir sunucuya yüklenmez.</p>`;
  box.dataset.k='pc';$('jrDlg').classList.add('on')}
$('jrBox').addEventListener('click',async ev=>{const box=$('jrBox');
  if(ev.target.closest('#awPc')){const x=box._e;if(!x)return;awTok++;$('jrDlg').classList.remove('on');SFX.tap();const back=scr;
    openGate(()=>{show(back==='gate'?'album':back,{tab:1});setTimeout(()=>pcOpen(x),250)},'Kartpostalı bir ebeveyn hazırlasın.');return}
  if(box.dataset.k!=='pc'||!pcCur)return;const fb=ev.target.closest('[data-pcf]');if(fb){SFX.tap();pcCur.f=fb.dataset.pcf;pcRender();return}
  const b=ev.target.closest('#pcShare,#pcDl,#pcX');if(!b)return;SFX.tap();const close=()=>{$('jrDlg').classList.remove('on');box.dataset.k=''};
  if(b.id==='pcX'){close();return}
  try{const f=PC_FR.find(x=>x.id===pcCur.f)||PC_FR[0],blob=await svgPng(pcSvg(pcCur.img,pcCur.e,f),PC_W,PC_H),p=prof()||{},name=`kartpostal-${pcCur.e.d||dk()}.png`,txt=`${p.auto||!p.name?'Küçük ressamımızdan':p.name+'’den'} sevgilerle 💛 — Boya · Duy · Söyle`;
    if(b.id==='pcDl'){const u=URL.createObjectURL(blob);dlUrl(u,name);setTimeout(()=>URL.revokeObjectURL(u),4000);toast('Kartpostal indirildi ✓');close();return}
    const r=await shareOrSave(blob,name,txt);if(r!=='cancel'){toast(r==='shared'?'Kartpostal gönderildi ✓':'Kartpostal indirildi ✓');close()}}catch(x){toast('Kartpostal oluşturulamadı')}});

// =============== Benim Sözlüğüm: çocuğun kendi çizimleriyle "Hangisi apple?" ===============
// Defterim'de İngilizce adı olan 3+ farklı çizim olunca açılır. Hatasız öğrenme: yanlış kart sönükleşir, doğru bulunana kadar devam;
// 5 tur, 3–4 yaşta 3 kart, 5–7 yaşta 4 kart (2×2 büyük kart). Günde bir kez yıldız.
const szList=()=>{const s=new Set();return gnL().filter(x=>x.w&&byId(x.w)&&!s.has(x.w)&&s.add(x.w))};
function szCard(){const L=szList();if(L.length<3)return '';
  return `<button class="gn-sz" id="gSz"><span class="gn-szi" aria-hidden="true">📖</span><span><b>Benim Sözlüğüm</b><small>${L.length} kelime · kendi resimlerinle oyna</small></span><i aria-hidden="true">▸</i></button>`}
let sz=null;
function szOpen(){const L=szList();if(L.length<3)return;sz={L,r:0,n:5,last:null};szRound()}
function szRound(){const box=$('jrBox');box.dataset.k='sz';$('jrDlg').classList.add('on');
  if(sz.r>=sz.n){const st=P.szD!==dk();if(st){P.szD=dk();giveStar();save()}SFX.win();
    box.innerHTML=`<h2>Benim Sözlüğüm</h2><div class="sz-end" aria-hidden="true">★</div><p class="sz-q">Kendi resimlerinle ${sz.n} kelime buldun!</p><div class="tools"><button class="btn big" id="szAgain">Bir daha</button><button class="btn" id="szX">Kapat</button></div>`;
    guide('You know your own words!','Kendi sözlüğünü çok iyi biliyorsun!');return}
  const k=Math.min(age()<=4?3:4,sz.L.length),pool=sz.L.filter(x=>x.w!==sz.last),tg=shuf(pool)[0],opts=shuf([tg,...shuf(sz.L.filter(x=>x.w!==tg.w)).slice(0,k-1)]),p=byId(tg.w);sz.tg=tg.w;sz.last=tg.w;
  box.innerHTML=`<h2>Benim Sözlüğüm</h2><p class="sz-q"><button class="round" id="szSay" aria-label="Tekrar dinle">🔊</button><span>Hangisi <b lang="en">${esc(p.en)}</b>?</span></p>
   <div class="sz-g k${k}">${opts.map(x=>`<button data-sz="${x.w}" aria-label="resim"><img data-szt="${x.t}" alt=""></button>`).join('')}</div>
   <div class="sz-dots" aria-label="${sz.r+1} / ${sz.n}">${Array.from({length:sz.n},(_,i)=>`<i class="${i<sz.r?'ok':i===sz.r?'now':''}"></i>`).join('')}</div><div class="tools"><button class="btn sm" id="szX">Kapat</button></div>`;
  box.querySelectorAll('img[data-szt]').forEach(im=>{const x=sz.L.find(z=>String(z.t)===im.dataset.szt);if(x)gnImg(x).then(v=>{if(v)im.src=v})});
  guide(`Which one is the ${p.en}?`,`Hangisi ${p.en}? (${p.tr})`,p.en)}
$('jrBox').addEventListener('click',e=>{const box=$('jrBox');if(box.dataset.k!=='sz'||!sz)return;
  if(e.target.closest('#szX')){SFX.tap();$('jrDlg').classList.remove('on');box.dataset.k='';sz=null;return}
  if(e.target.closest('#szAgain')){SFX.tap();szOpen();return}
  if(e.target.closest('#szSay')){const p=byId(sz.tg);if(p)say(p.en);return}
  const b=e.target.closest('[data-sz]');if(!b||b.disabled||box.classList.contains('busy'))return;const p=byId(sz.tg);
  if(b.dataset.sz===sz.tg){SFX.ok();b.classList.add('ok');say(`Yes! ${p.en}!`);sz.r++;box.classList.add('busy');setTimeout(()=>{box.classList.remove('busy');if(sz&&box.dataset.k==='sz')szRound()},1100)}
  else{SFX.no();b.disabled=true;b.classList.add('ruled');say(`Try again! Where is the ${p.en}?`)}});

// ---- Serbest Çiz taşınabilir damgalar: tuvale basılmaz, üstünde nesne olarak durur (dw.st, 0..1 koordinat) ----
// tepsiden seçmek TEK damga ekler; damga sürüklenir ya da seçiliyken tuvalde bir yere dokununca oraya gider; silgiyle dokununca kalkar.
// Kaydetme, Umi Baksın ve renk özeti dwFlat() ile çizim + damgaları birleştirir.
function dwStSrc(o){const im=stampImg(o.id,o.c);return im&&im.src||''}
function dwStRender(fresh){const L=$('dwSt');if(!L)return;const on=dw.tool==='stamp';$('dwWrap').classList.toggle('st-on',on);$('dwWrap').classList.toggle('st-er',dw.tool==='eraser');
  L.innerHTML=(dw.st||[]).map((o,i)=>`<img data-i="${i}" src="${dwStSrc(o)}" alt="" draggable="false" class="${on&&i===dw.stSel?'sel':''}${i===fresh?' stp-new':''}" style="left:${(o.x*100).toFixed(2)}%;top:${(o.y*100).toFixed(2)}%;width:${(o.s*100).toFixed(2)}%;height:${(o.s*100).toFixed(2)}%">`).join('')}
function dwStAdd(){if(!dw.stamp)return;dw.st=dw.st||[];if(dw.st.length>=Damga.MAX){SFX.tap();toast('Resmin çok süslü oldu!');return}
  const z=age()<=4?.3:.24,[x,y]=Damga.spot(dw.st.map(o=>({x:o.x*300,y:o.y*300,s:o.s*300})),z*300),D=/^m:/.test(dw.stamp)?Damga.byK(dw.stamp.slice(2)):null;
  pushUndo();dw.st.push({id:dw.stamp,c:D&&D.fixed?'':dw.color,x:x/300,y:y/300,s:z});dw.stSel=dw.st.length-1;dwStRender(dw.stSel);
  if(dw.mode!=='steps'){$('dwLook').disabled=false;bbHide()}SFX.stamp?SFX.stamp():SFX.pop();
  const w=$('dwWrap');if(D){stampLabel(w,x/300*w.clientWidth,y/300*w.clientHeight,Damga.word(D.k));try{say(Damga.word(D.k))}catch(_){}}else sayWord(byId(dw.stamp));
  if(!P.stpTip){P.stpTip=1;save();setTimeout(()=>guide('Move it!','Damgayı parmağınla istediğin yere kaydır!'),900)}}
function dwFlat(){const c=$('dwC');if(!dw.st||!dw.st.length)return c;const t=document.createElement('canvas');t.width=t.height=dw.Pp;const x=t.getContext('2d');x.drawImage(c,0,0);
  dw.st.forEach(o=>{const im=stampImg(o.id,o.c),z=o.s*dw.Pp;try{if(im&&im.complete&&im.naturalWidth)x.drawImage(im,o.x*dw.Pp-z/2,o.y*dw.Pp-z/2,z,z)}catch(_){}});return t}
{const L=$('dwSt');let dg=null;
  L.addEventListener('pointerdown',e=>{const im=e.target.closest('img[data-i]');if(!im)return;const i=+im.dataset.i;e.preventDefault();e.stopPropagation();
    if(dw.tool==='eraser'){pushUndo();dw.st.splice(i,1);dw.stSel=-1;dwStRender();SFX.pop();return}
    if(dw.tool!=='stamp')return;const r=$('dwWrap').getBoundingClientRect(),o=dw.st[i];dw.stSel=i;dg={i,id:e.pointerId,r,dx:o.x-(e.clientX-r.left)/r.width,dy:o.y-(e.clientY-r.top)/r.height,moved:false};
    try{L.setPointerCapture(e.pointerId)}catch(_){}dwStRender();SFX.tap()});
  L.addEventListener('pointermove',e=>{if(!dg||e.pointerId!==dg.id)return;e.preventDefault();const o=dw.st[dg.i];if(!o)return;if(!dg.moved){dg.moved=true;pushUndo()}
    o.x=Math.max(0,Math.min(1,(e.clientX-dg.r.left)/dg.r.width+dg.dx));o.y=Math.max(0,Math.min(1,(e.clientY-dg.r.top)/dg.r.height+dg.dy));
    const im=L.querySelector(`img[data-i="${dg.i}"]`);if(im){im.style.left=(o.x*100).toFixed(2)+'%';im.style.top=(o.y*100).toFixed(2)+'%'}});
  const up=()=>{if(dg&&dg.moved)SFX.pop();dg=null};L.addEventListener('pointerup',up);L.addEventListener('pointercancel',up)}

// =============== Paket 1 + Paket 2 köprüleri (src/assets-pack → paket.js) ===============
// Hepsi işlev bildirimi: uygulama açılırken (blok sonundan önce) çağrılsalar da hazırdırlar.
// ---- Yaşayan Kasaba: 5 durak, 6 saklanma noktası, atmosfer, bahçede gezinen boyalı dostlar ----
function TOWN(){if(TOWN.c)return TOWN.c;const C=window.BDS_TOWN_MAP_CONFIG;
  // durakların dokunma kutuları (svg 1600×720 koordinatı): bina + kapısı; boyalı dostların yuvalarını örtmez
  const BOX=window.BDS_TOWN_PACK02?TOWN02_BOX:{atelier:[95,195,230,335],treehouse:[370,80,320,330],garden:[775,262,175,215],playground:[1060,300,280,170],museum:[1345,335,205,205]};
  const FXR={atelier:'home',treehouse:'tales',garden:'values',playground:'games',museum:'home'};
  const L=C?C.TOWN_LANDMARKS:[{id:'atelier',targetScreen:'atelier',trName:'Boya Atölyesi',enName:'Paint Atelier'},{id:'treehouse',targetScreen:'tales',trName:'Masal Ağaç Evi',enName:'Storybook Treehouse'},{id:'garden',targetScreen:'values',trName:'İyilik Bahçesi',enName:'Kindness Garden'},{id:'playground',targetScreen:'games',trName:'Oyun Meydanı',enName:'Sunny Playground'},{id:'museum',targetScreen:'album',trName:'Sanat Müzesi',enName:'Art Museum'}];
  const S2=window.BDS_TOWN_PACK02?Object.fromEntries(window.BDS_TOWN_PACK02.TOWN_STOPS_6.map(x=>[TOWN02_LM[x.id],x])):{};
  return TOWN.c=L.map(l=>{const s2=S2[l.id];return {id:l.targetScreen,lm:l.id,tr:s2?s2.trName:l.trName,en:s2?s2.enName:l.enName,box:BOX[l.id],fx:FXR[l.id],line:s2?[s2.lineEn,s2.lineTr]:[l.boboLineEn,l.boboLineTr]}})}
function townStart(){const C=window.BDS_TOWN_MAP_CONFIG,R=C?C.TOWN_AGE_RULES[young()?'mini':'big']:{initialScrollLandmarkId:'atelier'},w=TOWN().find(x=>x.lm===R.initialScrollLandmarkId);return w?w.id:'atelier'}
function townSpots(){const P2=window.BDS_TOWN_PACK02;if(P2)return townSpots02();const C=window.BDS_TOWN_MAP_CONFIG;return C?C.TOWN_SECRET_SPOTS:[]}
// zaman.js + sure.js → 4 resimli kitap atmosferi (Sabah, Öğle, Gün Batımı, Gece)
function townAtmoId(){let sun='high';try{if(P&&P.limit)sun=PlaySun.phase(day().sec,P.limit*60)}catch(e){}
  const hh=new Date().getHours(),ctx={timePart:(hh>=20||hh<6)&&window.BDS_TOWN_PACK02?'night':isCalm()?'evening':TimeOfDay.part(new Date()),sunPhase:sun},P2=window.BDS_TOWN_PACK02;if(P2)return P2.resolveTownAtmosphere(ctx).id;
  const T=window.BDS_THEME_TOKENS;if(!T)return 'day';return T.resolveAtmosphere(ctx).id}
function townAtmo(el){const T=window.BDS_THEME_TOKENS;if(!T||!el)return;const atm=T.ATMOSPHERES[townAtmoId()]||T.ATMOSPHERES.day;T.applyAtmosphereVars(el,atm.id);el.dataset.atm=atm.id;
  const sv=el.querySelector('.tw-svg');if(!sv)return;const set=(q,a,v)=>{const n=sv.querySelector(q);if(n)n.setAttribute(a,String(v))};
  set('#layer-moon-stars','opacity',atm.moonOpacity);set('#layer-fireflies','opacity',atm.firefliesOpacity);set('#layer-lantern-glow','opacity',atm.lanternGlowOpacity);
  set('#layer-sun','opacity',atm.sunPos.opacity);['#town-sun-disc','#town-sun-halo'].forEach(q=>{set(q,'cx',atm.sunPos.cx);set(q,'cy',atm.sunPos.cy)})}
setInterval(()=>{try{const el=$('wMap');if(el&&P&&scr==='journey'&&el.dataset.atm&&el.dataset.atm!==townAtmoId())renderWorld()}catch(e){}},30000);
// İyilik Bahçesi katmanı: çocuğun boyadığı eserler hareket tipine göre çayır / gölet / gökyüzü yuvalarında
function townCreatures(){const box=$('twIn'),L=box&&box.querySelector('#garden-creatures-layer'),C=window.BDS_TOWN_MAP_CONFIG;if(!L||!C)return;
  const pl=C.assignCreaturesToSlots(mlLoad());townCreatures.list=pl;
  L.innerHTML=pl.map(({creation:c,slot},i)=>`<image class="tw-cr cr-${({fly:'fly',shine:'fly',swim:'swim',sail:'swim'})[c.motion]||'hop'}" data-cr="${i}" href="${c.svgDataUrl}" x="${slot.x-42}" y="${slot.y-42}" width="84" height="84" style="animation-delay:${(i*.37%1.6).toFixed(2)}s"/>`).join('')}
function townCreatureTap(e){const box=$('twIn'),L=townCreatures.list;if(!box||!L||!L.length||!e.clientX)return false;const r=box.getBoundingClientRect();if(!r.width)return false;
  const x=(e.clientX-r.left)/r.width*1600,y=(e.clientY-r.top)/r.height*720,hit=L.find(({slot})=>Math.abs(slot.x-x)<=46&&Math.abs(slot.y-y)<=46);if(!hit)return false;
  const c=hit.creation,col=(c.dominantColors||[])[0]||'';SFX.pop();guide(`Look! Your ${col?col+' ':''}${c.wordEn}!`,`Bak! Senin ${c.wordTr}!`);
  const im=box.querySelector(`.tw-cr[data-cr="${L.indexOf(hit)}"]`);if(im){im.classList.remove('cr-jump');void im.getBoundingClientRect();im.classList.add('cr-jump');setTimeout(()=>im.classList.remove('cr-jump'),1300)}return true}
// sir.js: 6 saklanma noktası; dokununca sürpriz görsel zıplar ve İngilizce cümlesi söylenir
function townSecret(b){const sp=townSpots().find(x=>x.id===b.dataset.spot),box=$('twIn');if(!sp||!box)return;stkGet('lighthouse_glow');SFX.ok();boboCheer('curious_peek');guide(sp.enReveal,sp.trReveal);friendPop('pip_hedgehog','happy');
  const pool=Secret.ITEMS.filter(it=>(sp.sirPool||[]).includes(it.id)),it=(pool.length?pool:Secret.ITEMS)[Math.floor(Math.random()*(pool.length||Secret.ITEMS.length))];
  box.querySelectorAll('.tw-pop').forEach(x=>x.remove());const s=document.createElement('span');s.className='tw-pop';s.setAttribute('aria-hidden','true');
  s.style.left=(sp.x/16)+'%';s.style.top=(sp.y/7.2)+'%';s.innerHTML=it?Secret.svg(it.id):'';box.appendChild(s);setTimeout(()=>s.remove(),reducedMotion()?1200:1800)}
// ---- Magic Loop (magic-loop-bridge.js): boyanan eser bds_paintedCreations_v1_<profil> altında saklanır ----
function ML_KEY(){return 'bds_paintedCreations_v1_'+pid}
function mlLoad(){const M=window.BDS_MAGIC_LOOP;if(!M||!pid)return [];return M.loadPaintedCreations(pid).filter(c=>c&&c.svgDataUrl)}
const ML_ANIM={fly:'fly',sail:'swim',hop:'hop',drive:'hop',grow:'sway',shine:'float',wiggle:'hop'},ML_MOTION={fly:'fly',float:'fly',swim:'swim',sway:'grow',hop:'hop'};
function mlTpl(p){const k=window.Kitap&&Kitap.tplOf(p.id);if(k)return Object.assign({},k,{id:p.id});
  return {id:p.id,wordEn:p.en,wordTr:p.tr,animType:ML_ANIM[Alive.motionFor(p)]||'hop',pivotX:200,pivotY:340,storyRole:'companion'}}
function mlSvg(p){const d=document.createElement('div');d.innerHTML=svgOf(p);paint(d,p);const sv=d.querySelector('svg');if(!sv)return '';
  if(picStamps(p.id).length)sv.insertAdjacentHTML('beforeend',Damga.layer(picStamps(p.id)));sv.setAttribute('xmlns','http://www.w3.org/2000/svg');sv.setAttribute('width','240');sv.setAttribute('height','240');return sv.outerHTML}
function mlFromPic(p){stkPic(p);const M=window.BDS_MAGIC_LOOP;if(!M||!p||!pid||!P)return null;try{
  const f=P.fills[p.id]||{},T=(P.fillT||{})[p.id]||{},fills={};Object.keys(f).forEach(k=>{if(f[k])fills[k]={hex:f[k],brush:T[k]||'flat'}});
  const rec=M.buildPaintedCreationRecord({template:mlTpl(p),fills,svgMarkup:mlSvg(p),age:age()});
  rec.id='pc_'+p.id;rec.picId=p.id;rec.motion=ML_MOTION[rec.animType]||'hop';M.savePaintedCreation(pid,rec);return rec}catch(e){return null}}
// Serbest Çiz → "Umi Baksın": çizim de teraryuma katılır (Umi'nin bobo-bak.js cümlesi aynen kalır)
function mlFromDraw(r){const M=window.BDS_MAGIC_LOOP;if(!M||!pid||!r||r.empty)return null;try{
  const les=dw.mode==='steps'&&dw.lesson&&byId(dw.lesson),cols=(r.colors||[]).map(c=>Array.isArray(c)?c[0]:c).filter(c=>M.BOBO_COLOR_TABLE.some(t=>t.en===c));
  const t=document.createElement('canvas');t.width=t.height=200;const x=t.getContext('2d');x.drawImage(dwFlat(),0,0,200,200);
  const pr=M.generateNaturalPraise({wordEn:les?les.en:'drawing',wordTr:les?les.tr:'resim',dominantColors:cols,age:age()}),anim=les?(ML_ANIM[Alive.motionFor(les)]||'hop'):'hop';
  const rec={id:dw.mlId||(dw.mlId='pc_draw_'+Date.now()),wordEn:les?les.en:'drawing',wordTr:les?les.tr:'resim',dominantColors:cols.slice(0,2),svgDataUrl:t.toDataURL('image/png'),createdAt:Date.now(),
    animType:anim,motion:ML_MOTION[anim]||'hop',pivotX:200,pivotY:340,storyRole:'companion',praiseEn:pr.en,praiseTr:pr.tr};
  M.savePaintedCreation(pid,rec);return rec}catch(e){return null}}
$('dTerra').onclick=()=>{if(!pic)return;const rec=mlFromPic(pic);SFX.ok();if(rec)guide(rec.praiseEn,rec.praiseTr);P.wmLast='values';save();show('values');
  setTimeout(()=>{const c=$('vTerraC');if(c)c.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'center'});const im=c&&c.querySelector(`.ter-cr[data-ml="${rec&&rec.id}"] image`);if(im){im.classList.add('cr-jump');setTimeout(()=>im.classList.remove('cr-jump'),1300)}},350)};
// ---- Benim Canlı Teraryumum (terrarium-scene.svg): İyilik Ağacı'nın yanında, 3 bakım öğesiyle ----
function renderTerrarium(){const box=$('vTerra'),C=window.BDS_TERRARIUM_CONFIG;if(!box||!C||!window.BDS_SCENES)return;terSayHide();
  box.innerHTML=terSceneSvg();const sv=box.querySelector('svg'),L=sv&&sv.querySelector('#terrarium-creatures-layer');if(!L)return;
  sv.removeAttribute('width');sv.removeAttribute('height');
  terDecor(sv);
  // telefonda 3–4 yaş: sahne ekrandan geniş (kaydırılır), hedefler 96 px kalır; ilk açılışta ortadan başlar
  const list=mlLoad(),pl=C.placeCreationsInTerrarium(list);renderTerrarium.list=pl;
  L.innerHTML=pl.map(({creation:c,slot},i)=>{const z=Math.round(400*slot.scale),ox=Math.round((c.pivotX||200)/400*z),oy=Math.round((c.pivotY||340)/400*z),a=['fly','float','swim','sway','hop'].includes(c.animType)?c.animType:'hop';
    return `<g class="ter-cr" data-ml="${esc(c.id)}" data-i="${i}" role="button" tabindex="0" aria-label="${esc(c.wordTr)}"><image class="cr-anim cr-${a}" href="${c.svgDataUrl}" x="${slot.x-z/2}" y="${slot.y-z/2}" width="${z}" height="${z}" style="transform-origin:${ox}px ${oy}px;animation-delay:${(i*.41%1.8).toFixed(2)}s"/></g>`}).join('');
  terGifts(L,pl);
  // telefonda 3–4 yaş: sahne ekrandan geniş (kaydırılır), hedefler 96 px kalır; ilk açılışta en yeni eser ortada
  if(box.scrollWidth>box.clientWidth+4)requestAnimationFrame(()=>{const c=box.querySelector('.ter-cr'),br=box.getBoundingClientRect();let x=(box.scrollWidth-box.clientWidth)/2;
    if(c){const r=c.getBoundingClientRect();x=box.scrollLeft+r.left+r.width/2-br.left-box.clientWidth/2}box.scrollLeft=Math.max(0,Math.min(box.scrollWidth-box.clientWidth,x))});
  C.TERRARIUM_CARE_ITEMS.forEach(it=>{const g=sv.querySelector('#'+it.svgId);if(g&&young()&&!g.querySelector('.ter-hit')){try{const bb=g.getBBox(),r=TER_HIT/2;g.insertAdjacentHTML('afterbegin',`<circle class="ter-hit" cx="${(bb.x+bb.width/2).toFixed(1)}" cy="${(bb.y+bb.height/2).toFixed(1)}" r="${r}" fill="#000" fill-opacity="0"/>`)}catch(e){}}if(g){g.classList.add('ter-care');g.setAttribute('role','button');g.setAttribute('tabindex','0');g.setAttribute('aria-label',it.trName);g.dataset.care=it.id}});
  if(!pl.length)box.insertAdjacentHTML('beforeend',`<div class="ter-empty"><p>Boyadığın resimler burada canlanacak!</p><button class="btn sm" data-go="home">🖍️ Boyamaya git</button></div>`)}
function terCare(id){const C=window.BDS_TERRARIUM_CONFIG,it=C&&C.TERRARIUM_CARE_ITEMS.find(x=>x.id===id),sv=$('vTerra')&&$('vTerra').querySelector('svg');if(!it||!sv)return;
  const crs=[...sv.querySelectorAll('.ter-cr image')],pulse=(cls,ms)=>crs.forEach((im,i)=>{im.classList.remove(cls);void im.getBoundingClientRect();setTimeout(()=>im.classList.add(cls),i*60);setTimeout(()=>im.classList.remove(cls),ms+i*60)});
  if(it.reactionType==='water_bloom'){SFX.mix();const B=sv.querySelector('#terrarium-bloom-layer');if(B){const cols=['#F07468','#F8C957','#A68CE0','#E77AA4','#68B5E8'];
      B.insertAdjacentHTML('beforeend',[0,1,2,3,4].map(i=>{const x=90+Math.round(Math.random()*620),y=300+Math.round(Math.random()*120);return `<g class="ter-bloom" transform="translate(${x} ${y})"><path d="M0 0V-22" stroke="#589361" stroke-width="4" stroke-linecap="round"/>${[0,72,144,216,288].map(a=>`<circle cx="${(Math.cos(a*Math.PI/180)*8).toFixed(1)}" cy="${(-26+Math.sin(a*Math.PI/180)*8).toFixed(1)}" r="6.5" fill="${cols[i]}"/>`).join('')}<circle cy="-26" r="5" fill="#FFE07D"/></g>`}).join(''));
      [...B.querySelectorAll('.ter-bloom')].slice(0,-15).forEach(x=>x.remove())}pulse('cr-sway2',1400)}
  else if(it.reactionType==='feed_bounce'){SFX.ok();pulse('cr-jump',1300)}
  else{[784,988,1175,1319,1568].forEach((f,i)=>tone(f,i*.12,.5,'sine',.08));pulse('cr-dance',2000)}
  guide(it.enMessage,it.trMessage)}
$('vTerra').addEventListener('click',e=>{const c=e.target.closest('[data-care]');if(c){terCare(c.dataset.care);return}const dc=e.target.closest('[data-dec]');if(dc&&!e.target.closest('.ter-cr')){terDecSay(dc);return}
  const g=e.target.closest('.ter-cr');if(g){const L=renderTerrarium.list||[],x=L[+g.dataset.i];if(!x)return;const c2=x.creation;SFX.pop();if(!terGiftSay(c2))guide(c2.praiseEn||`Look! Your ${c2.wordEn}!`,c2.praiseTr||`Bak! Senin ${c2.wordTr}!`);
    const im=g.querySelector('image');if(im){im.classList.remove('cr-jump');void im.getBoundingClientRect();im.classList.add('cr-jump');setTimeout(()=>im.classList.remove('cr-jump'),1300)}}});
$('vTerra').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('[data-care],.ter-cr,[data-dec]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
// ---- Sanat Müzesi (album): Magic Loop eserleri çerçeveli duvarda ----
// Sanat Müzesi ayrı şerit değil: canlı eserler duvarda 🌿 ile işaretli (artLive); eski kayıtlar teraryumda
function renderMuseum(){const box=$('mlMuseum');if(!box)return;const L=mlLoad();box.hidden=!L.length;if(!L.length){box.innerHTML='';return}
  box.innerHTML=`<h3><span aria-hidden="true">🖼️</span> Sanat Müzem <small lang="en">My Art Museum</small></h3><div class="ml-row">${L.map(c=>`<button class="ml-fr" data-ml="${esc(c.id)}" aria-label="${esc(c.wordTr)}"><img src="${c.svgDataUrl}" alt=""><b lang="en">${esc(c.wordEn)}</b></button>`).join('')}</div>`}
if($('mlMuseum'))$('mlMuseum').addEventListener('click',e=>{const b=e.target.closest('[data-ml]');if(!b)return;const c=mlLoad().find(x=>x.id===b.dataset.ml);if(!c)return;SFX.pop();guide(c.praiseEn||`Look! Your ${c.wordEn}!`,c.praiseTr||`Bak! Senin ${c.wordTr}!`)});
// ---- 5 dokusal fırça (brush-textures.js): boyamada bölgeye desen, Serbest Çiz'de kalem deseni ----
// 3 yaşta ilk 3 doku (pastel, suluboya, parıltı), 4+ yaşta 5 doku; "Düz" her zaman ilk seçenek
const TEX_TR={crayon:'Pastel',watercolor:'Suluboya',sparkle:'Parıltı',polka:'Puantiye',rainbow:'Gökkuşağı'};
function texList(){const BT=window.BDS_BRUSH_TEXTURES;return BT?BT.BRUSH_TEXTURES.filter(b=>age()>=b.minAge):[]}
function texOf(id){P.fillT=P.fillT||{};return P.fillT[id]=P.fillT[id]||{}}
function texCur(){const t=texCur.v;return t&&texList().some(b=>b.id===t)?t:null}
function texPaint(root,p){const BT=window.BDS_BRUSH_TEXTURES,T=P&&P.fillT&&p&&P.fillT[p.id];if(!BT||!T||!root||!Object.keys(T).length)return;const f=P.fills[p.id]||{};
  (root.tagName&&root.tagName.toLowerCase()==='svg'?[root]:root.querySelectorAll('svg')).forEach(sv=>{if(!sv.querySelector('.r'))return;if(!sv.dataset.tx)sv.dataset.tx='bt'+(texPaint.n=(texPaint.n||0)+1);
    sv.querySelectorAll('.r').forEach(r=>{const k=r.dataset.k;if(T[k]&&f[k])BT.applyTextureToSvgRegion(sv,r,T[k],f[k],sv.dataset.tx)})})}
function texCanvas(ctx,tex,col){const BT=window.BDS_BRUSH_TEXTURES;if(!BT)return col;const c=texCanvas.c=texCanvas.c||{},k=tex+'|'+col;if(!c[k])c[k]=BT.createCanvasBrushPattern(ctx,tex,col);return c[k]||col}
function texSw(id,col,pre){const BT=window.BDS_BRUSH_TEXTURES;if(!id||!BT)return `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="3" y="3" width="34" height="34" rx="10" fill="${col}"/></svg>`;
  return `<svg viewBox="0 0 40 40" aria-hidden="true"><defs>${BT.buildBrushDefsSvg(col,pre)}</defs><rect x="3" y="3" width="34" height="34" rx="10" fill="${BT.resolveRegionFill(id,col,pre)}"/></svg>`}
function texBtnHtml(){if(!texList().length)return '';const on=!!dw.tex;return `<button id="dwTexB" class="${on?'sel':''}" aria-pressed="${on}" aria-label="Doku"><span class="tx-ic" aria-hidden="true">${texSw(dw.tex,dw.color,'tbd')}</span><small>Doku</small></button>`}
// ortak tepsi: k='p' boyama, k='dw' serbest çizim
function texTray(on,k='p'){const tray=$(k==='dw'?'dwTexes':'pTexes'),btn=k==='dw'?$('dwTexB'):$('pTex');if(!tray)return;tray.hidden=!on;if(btn){btn.classList.toggle(k==='dw'?'sel':'on',!!on||(k==='dw'&&!!dw.tex));btn.setAttribute('aria-pressed',on?'true':'false')}
  if(!on)return;const col=k==='dw'?dw.color:(cur&&cur.c)||'#e53935',sel=k==='dw'?dw.tex:texCur(),L=texList();tray.classList.toggle('big',ptools().big);
  tray.innerHTML=[{id:null}].concat(L).map(b=>`<button data-tx="${b.id||''}" class="${(b.id||null)===(sel||null)?'sel':''}" aria-label="${b.id?TEX_TR[b.id]:'Düz boya'}">${texSw(b.id,col,'tt'+k+(b.id||'f'))}<small>${b.id?TEX_TR[b.id]:'Düz'}</small></button>`).join('');
  if(k==='p'){if(stampOn)setStamp(false);if(eraseOn)setErase(false)}}
function texPick(k,id){const B=texList().find(b=>b.id===id);SFX.tap();if(k==='dw'){dw.tex=B?B.id:null;dw.tool='pen';renderDTools();texTray(true,'dw')}else{texCur.v=B?B.id:null;texTray(true,'p');texIcon()}
  if(B)guide(B.enName,B.trName);else guide('Flat paint','Düz boya')}
function texIcon(){const i=$('pTex')&&$('pTex').querySelector('.tx-ic');if(i)i.innerHTML=texSw(texCur(),(cur&&cur.c)||'#e53935','tbp')}
$('pTex').onclick=()=>{SFX.tap();const on=$('pTexes').hidden;texTray(on,'p');texIcon();if(on)guide('Magic paints!','Dokulu boyalar! Birini seç, sonra resme dokun.')};
$('pTexes').addEventListener('click',e=>{const b=e.target.closest('[data-tx]');if(b)texPick('p',b.dataset.tx||null)});
$('dwTexes').addEventListener('click',e=>{const b=e.target.closest('[data-tx]');if(b)texPick('dw',b.dataset.tx||null)});
$('pal').addEventListener('click',()=>{setTimeout(()=>{if(!$('pTexes').hidden)texTray(true,'p');texIcon()},0)});
try{texIcon()}catch(e){} // Doku düğmesi ilk açılışta da simgeli olsun (3–4 yaşta yazı gizli, simgesiz düğme boş görünüyordu)
$('dwPal').addEventListener('click',()=>{setTimeout(()=>{if(!$('dwTexes').hidden)texTray(true,'dw');const b=$('dwTexB');if(b)b.querySelector('.tx-ic').innerHTML=texSw(dw.tex,dw.color,'tbd')},0)});
// ---- Umi'nin 8 aksesuarı (P.boboAcc): dolapta, haritada ve tüm ekranlarda aynı ----
function boboAccRow(){if(window.BDS_BOBO_PACK01)return b01Row();const B=window.BDS_BOBO_CHARACTER;if(!B)return '';const cur=P.boboAcc||'yellow_scarf';
  return `<h3 class="dl-h2">Umi'nin aksesuarı</h3><div class="dl-grid bacc">${B.BOBO_ACCESSORIES.map(a=>`<button data-bacc="${a.id}" class="${cur===a.id?'on':''}" aria-pressed="${cur===a.id}" aria-label="${a.labelTr}"><span class="bacc-pv">${B.renderBoboSvg({pose:'idle_wave',accessory:a.id,uid:'ba_'+a.id})}</span><small>${a.labelTr}</small></button>`).join('')}</div>`}
$('jrBox').addEventListener('click',e=>{const b=e.target.closest('[data-bacc]');if(!b)return;const B=window.BDS_BOBO_CHARACTER,a=B&&B.BOBO_ACCESSORIES.find(x=>x.id===b.dataset.bacc);if(!a)return;
  P.boboAcc=a.id;save();SFX.tap();if(a.id!=='none')say(a.labelEn+'!');$('jrBox').querySelectorAll('[data-bacc]').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
  try{boboInto($('dlBobo'));boboInto($('wmBobo'))}catch(x){}});

// =============== Paket 3: 20 oynanabilir etkileşimli masal (story-engine.js + story-scenes.js) ===============
// Masal Ağaç Evi (tales) rafı; akşam / oyun güneşi batarken 5 Uyku Masalı en üstte. Masalda çocuğun boyadığı eser kahraman olur,
// Umi her dokunuşta pozunu değiştirir; 3–4 yaş kısa metin + 2 dokunma noktası, 5–7 yaş zengin metin + 3 nokta + 2 seçenekli karar.
// Bitince İyilik Ağacı'na değer yaprağı (agac.js) eklenir.
const PT_CAT={friendship:'🤝',courage:'🦁',nature:'🌱',bedtime:'🌙'};
// paketin değer kimlikleri → İyilik Ağacı'ndaki MEB değerleri (eşi yoksa yaprak yine açılır, adı masaldan gelir)
const PT_VAL={paylasma:'dostluk',yardimseverlik:'yardim',empati:'duyarlilik',sabir:'sabir',saygi:'saygi',sevgi:'sevgi',sorumluluk:'sorumluluk',durustluk:'durustluk',sefkat:'merhamet',doga_sevgisi:'duyarlilik',nezaket:'saygi',comertlik:'dostluk',is_birligi:'dostluk',azim:'caliskanlik',merak:'estetik',guven:'aile',huzur:'saglikli',dinginlik:'saglikli',sukunet:'saglikli',cesaret:'caliskanlik'};
function ptSun(){let sun='high';try{if(P&&P.limit)sun=PlaySun.phase(day().sec,P.limit*60)}catch(e){}return sun}
function ptTimePart(){try{return TimeOfDay.part()}catch(e){return 'day'}}
function ptBedFirst(){const s=ptSun();return s==='set'||s==='done'||ptTimePart()==='evening'}
// stüdyo masalları (studio-drops/<drop>/*.json → studio-manifest.js) rafa eklenir
try{if(window.BDS_STUDIO&&BDS_STUDIO.tales&&window.BDS_PLAYABLE_TALES&&BDS_PLAYABLE_TALES.registerTales)BDS_PLAYABLE_TALES.registerTales(BDS_STUDIO.tales)}catch(e){}
function ptList(){const E=window.BDS_STORY_ENGINE;return E?E.getRecommendedTales({sunPhase:ptSun(),timePart:ptTimePart()}):[]}
function renderPtShelf(){const el=$('ptShelf');if(!el)return;const L=ptList();if(!L.length){el.innerHTML='';return}const bed=ptBedFirst(),done=P.ptDone||{};
  el.innerHTML=`<h3 class="tsh">${bed?'🌙 Uyku vakti masalları':'🎭 Oyna-dinle masalları'}<small lang="en">${bed?'Calm bedtime tales':'Tap, choose, play!'}</small></h3>
  <div class="tshelf pt-row">${L.map(t=>`<button class="pt-card${t.isBedtime?' bed':''}${done[t.id]?' done':''}" data-pt-tale="${t.id}" style="--lc:${t.leafColor}" aria-label="${esc(t.titleTr)}"><span class="pt-ic" aria-hidden="true">${PT_CAT[t.category]||'📖'}</span><b>${esc(t.titleTr)}</b><small lang="en">${esc(t.titleEn)}</small>${done[t.id]?'<i aria-hidden="true">✓</i>':''}</button>`).join('')}</div>`}
$('ptShelf').addEventListener('click',e=>{const b=e.target.closest('[data-pt-tale]');if(!b)return;SFX.tap();openPtale(b.dataset.ptTale)});
const PT={s:null};
const svgUrl=sv=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sv);
function ptBoboUrl(pose){const V=window.Varlik;if(V&&V.has('bobo/'+pose))return V.url('bobo/'+pose);try{return svgUrl(boboCode(pose))}catch(e){return null}}
// masal sahnesi: stüdyo arka planı (studio-drops/scene/<sahne>) varsa resimli, yoksa koddaki çizim; Umi ve kahraman yuvaları aynı yerde
function ptSceneFb(id){const S=window.BDS_STORY_SCENES,fb=(PT.s&&PT.s.tale.fallbackScenes)||{};return S.STORY_SCENES[id]?id:(fb[id]&&S.STORY_SCENES[fb[id]]?fb[id]:'sunny_meadow')}
function ptSceneSvg(id,o){const S=window.BDS_STORY_SCENES,V=window.Varlik,k='scene/'+id;{const pk=pk03For(id);if(pk)return pk03Svg(id,pk,o)}if(!(V&&V.has(k)))return S.renderStorySceneSvg(ptSceneFb(id),o).replace(/data-story-scene="[^"]*"/,`data-story-scene="${esc(id)}"`);
  const sc=S.getStoryScene(ptSceneFb(id)),{x:hx,y:hy,size:hs}=sc.heroSlot,{x:bx,y:by,size:bs}=sc.boboSlot,c=o.creation;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" data-story-scene="${esc(id)}" data-studio="1" role="img" aria-label="${esc(sc.trName)}">${V.svgImage(k,{w:800,h:450,fit:'slice'})}
    <g data-story-bobo-slot transform="translate(${bx}, ${by})">${o.boboSvgDataUrl?`<image href="${o.boboSvgDataUrl}" x="${-bs/2}" y="${-bs/2}" width="${bs}" height="${bs}"/>`:''}</g>
    <g data-story-hero-slot transform="translate(${hx}, ${hy})">${c&&c.svgDataUrl?`<image href="${c.svgDataUrl}" x="${-hs/2}" y="${-hs/2}" width="${hs}" height="${hs}" data-creation-id="${esc(c.id||'')}"/>`:''}</g></svg>`}
function openPtale(id,o={}){PT.gate=null;PT.got=[];const E=window.BDS_STORY_ENGINE;if(!E)return;
  PT.dim='warm';PT.s=E.createStorySession(id,{age:age(),paintedCreations:o.hero?[o.hero]:mlLoad()});{const V=window.Varlik,k=PT.s.tale.heroFallback;if(!PT.s.heroCreation&&k&&V&&V.has(k))PT.s.heroCreation={svgDataUrl:V.url(k),animType:'float',studio:1}}if(o.hero&&o.hero.id)artTripAdd(o.hero.id,'tale');PT.uid=(PT.uid||0)+1;
  show('ptale');$('ptTitle').textContent=PT.s.tale.titleTr;$('ptDone').hidden=true;
  ptRenderScene();ptRenderPage(true)}
// sahne: resimli kitap svg + çocuğun eseri (data-story-hero-slot) + Umi (data-story-bobo-slot)
function ptRenderScene(){const S=window.BDS_STORY_SCENES,s=PT.s;if(!S||!s)return;
  PT.sid=ptSid();$('ptStage').innerHTML=ptSceneSvg(PT.sid,{uid:'ps'+PT.uid,creation:s.heroCreation,boboSvgDataUrl:ptBoboUrl(s.boboPose)}).replace(' role="img"',' role="group"')+'<div class="pt-hs" id="ptHs"></div>';
  ptVk();
  if(s.heroCreation){const h=$('ptStage').querySelector('[data-story-hero-slot] image');if(h)h.classList.add('pt-hero','cr-anim','cr-'+(['fly','float','swim','sway','hop'].includes(s.heroCreation.animType)?s.heroCreation.animType:'hop'))}}
if(window.Varlik)Varlik.onBroken(k=>{if(scr==='ptale'&&PT.s&&(k.startsWith('scene/')||k.startsWith('bobo/')))ptRenderScene()});
// stüdyo Umi'si bozuk çıkarsa (data-vk) Varlik yedeğe geçer ve sahne koddaki Umi ile yeniden çizilir
function ptVk(){const V=window.Varlik,s=PT.s,im=$('ptStage')&&$('ptStage').querySelector('[data-story-bobo-slot] image');if(!im||!s)return;if(V&&V.has('bobo/'+s.boboPose))im.setAttribute('data-vk','bobo/'+s.boboPose);else im.removeAttribute('data-vk')}
function ptPose(){const s=PT.s,g=$('ptStage').querySelector('[data-story-bobo-slot]');if(!g||!s)return;const u=ptBoboUrl(s.boboPose),im=g.querySelector('image');if(im&&u){im.setAttribute('href',u);ptVk();g.classList.remove('pt-pop');void g.getBoundingClientRect();g.classList.add('pt-pop')}g.dataset.pose=s.boboPose}
// sayfa kendi sahnesini seçebilir (stüdyo masalları); sıcak noktalar o sahneye aitse yalnız orada görünür
function ptSid(){const s=PT.s;if(!s)return null;const pg=s.tale.pages[s.pageIndex]||{};return pg.sceneId||s.tale.sceneId}
function ptSpots(){const id=ptSid();ptScSpots(id);const s=PT.s,sc=(s.tale.hotspots||[]).some(h=>h._sc&&h.sceneId===id);
  return window.BDS_STORY_ENGINE.getAgeHotspots(Object.assign({},s.tale,{hotspots:(s.tale.hotspots||[]).filter(h=>(h.sceneId===id||(!h.sceneId&&!sc))&&(h.page==null||h.page===s.pageIndex))}),s.age)}
// stüdyo sahne görseli geldiyse (Sprint 3 · adım 4): masalın genel noktaları koddaki çizime göre yerleştirildiği için
// o sahnede yerine görselin kendi noktaları (drop.json) kullanılır. Masal o sahneye özel nokta taşıyorsa (drop masalları) dokunulmaz.
function ptScSpots(id){const s=PT.s,V=window.Varlik,k='scene/'+id;if(s&&id&&pk03For(id)){pk03Spots(id);return}if(!s||!id||!(V&&V.has(k)))return;const H=s.tale.hotspots||[];
  if(H.some(h=>h.sceneId===id))return;const sp=V.spots(k).map(vkSp).filter(h=>h&&h.wordEn&&h.xPercent>=0&&h.xPercent<=100&&h.yPercent>=0&&h.yPercent<=100).slice(0,3);if(!sp.length)return;
  // masalın kendi noktası aynı kelimeyi taşıyorsa (meadow_sun ↔ sun) anlatımı korunur, yalnız yeri görseldekine taşınır
  const tok=x=>String(x||'').toLowerCase().split(/[_\s-]+/).filter(Boolean),used=new Set();
  const add=sp.map(h=>{const w=tok(h.wordEn).concat(tok(h.id)),m=H.find(t=>!t.sceneId&&!used.has(t.id)&&tok(t.id).concat(tok(t.wordEn)).some(x=>w.includes(x)));
    if(m){used.add(m.id);return Object.assign({},m,{id:'sc_'+id+'_'+m.id,sceneId:id,_sc:1,xPct:h.xPercent,yPct:h.yPercent,wordEn:m.wordEn||h.wordEn,wordTr:m.wordTr||h.wordTr})}
    return {id:'sc_'+id+'_'+h.id,sceneId:id,_sc:1,xPct:h.xPercent,yPct:h.yPercent,wordEn:h.wordEn,wordTr:h.wordTr,trLabel:cap(h.wordTr||h.wordEn),enChunk:`Look! ${cap(h.wordEn)}!`,reactionTr:`Bak, ${h.wordTr||h.wordEn}!`}});
  PT.s=Object.assign({},s,{tale:Object.assign({},s.tale,{hotspots:H.concat(add)})})}
function ptText(){const E=window.BDS_STORY_ENGINE,s=PT.s;return E.getAgeText(s.tale.pages[s.pageIndex],s.age)}
function ptRenderPage(first){const E=window.BDS_STORY_ENGINE,s=PT.s,t=ptText(),young=s.age<=4;
  $('ptDots').innerHTML=s.tale.pages.map((_,i)=>`<i class="${i<s.pageIndex?'ok':i===s.pageIndex?'on':''}"></i>`).join('');
  $('ptText').innerHTML=`<b lang="en">${esc(t.en)}</b><span>${esc(t.tr)}</span>`;
  // dokunma noktaları: sayfa sayfa değil masal boyunca açık kalır (yaşa göre 2 ya da 3)
  if(PT.sid!==ptSid())ptRenderScene();
  $('ptHs').innerHTML=ptSpots().map(h=>`<button class="pt-spot${young?' big':''}${s.discoveredHotspots.includes(h.id)?' found':''}" data-hs="${h.id}" style="left:${h.xPct}%;top:${h.yPct}%" aria-label="${esc(h.trLabel)}"><span aria-hidden="true">✨</span></button>`).join('');
  // karar: 5–7 yaşta orta sayfada 2 seçenek; seçmeden ilerlenmez
  const ask=!young&&s.pageIndex===(s.tale.choicePage!=null?s.tale.choicePage:1)&&(s.tale.choices||[]).length;
  $('ptChoices').hidden=!ask;$('ptChoices').innerHTML=ask?`<p class="small">Sence ne yapalım?</p>`+s.tale.choices.map(c=>`<button class="pt-cho${s.selectedChoiceId===c.id?' sel':''}" data-ch="${c.id}"><b>${esc(c.labelTr)}</b><small lang="en">${esc(c.labelEn)}</small></button>`).join(''):'';
  const last=s.pageIndex>=s.totalPages-1;$('ptNext').innerHTML=qBtn(last?'✅':'➡️',last?'Masalı bitir':'İleri');$('ptNext').setAttribute('aria-label',last?'Masalı bitir':'İleri');$('ptNext').disabled=!!(ask&&!s.selectedChoiceId);$('ptNext').hidden=false;
  // öğrenme-kilitli engel: 3–4 yaşta orta sayfada, 5–7 yaşta son sayfada; doğru İngilizce seçim yolu açar, sonra ilerlenir
  const gp=young?Math.min(1,s.totalPages-1):s.totalPages-1,gh=$('ptGate');
  if(gh){if(s.pageIndex===gp&&s.totalPages>1){if(!PT.gate||PT.gate.tid!==s.taleId){PT.gate={tid:s.taleId,G:gatePlan({young,words:mlLoad().map(c=>c.wordEn)}),ok:false}}
      gh.hidden=false;if(!PT.gate.ok){$('ptNext').disabled=true;gateMount(gh,PT.gate.G,{onDone:()=>{PT.gate.ok=true;$('ptNext').disabled=!!(ask&&!PT.s.selectedChoiceId)},quietAsk:true})}}
    else gh.hidden=true}
  ptPose();
  const read=()=>guide(t.en,t.tr,'',PT.gate&&!PT.gate.ok&&!$('ptGate').hidden?{end:()=>setTimeout(()=>gateAsk(PT.gate.G),300)}:undefined);
  if(first&&s.heroIntroEn)guide(s.heroIntroEn,s.heroIntroTr,'',{end:()=>setTimeout(read,400)});else read()}
$('ptStage').addEventListener('click',e=>{const b=e.target.closest('[data-hs]');if(!b||!PT.s)return;const E=window.BDS_STORY_ENGINE;
  PT.s=E.tapHotspot(PT.s,b.dataset.hs);const h=PT.s.tale.hotspots.find(x=>x.id===b.dataset.hs);b.classList.add('found');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');
  SFX.pop();ptPose();if(h&&h._dim&&pk03Dim())return;if(h)setTimeout(()=>wcFromHotspot(h),900);if(h){guide(h.enChunk,h.reactionTr);const hid=heard(h.wordEn,h.wordTr||h.trLabel,'tale',[h.id]);if(hid)(PT.got=PT.got||[]).push(hid)}});
$('ptChoices').addEventListener('click',e=>{const b=e.target.closest('[data-ch]');if(!b||!PT.s)return;PT.s=window.BDS_STORY_ENGINE.chooseBranch(PT.s,b.dataset.ch);SFX.ok();
  $('ptChoices').querySelectorAll('[data-ch]').forEach(x=>x.classList.toggle('sel',x===b));$('ptNext').disabled=false;ptPose();guide(PT.s.reactionEn,PT.s.reactionTr)});
$('ptSay').onclick=()=>{if(!PT.s)return;SFX.tap();if(PT.s.completed&&PT.s.kindnessLeaf)say(PT.s.kindnessLeaf.messageEn);else{const t=ptText();guide(t.en,t.tr)}};
$('ptNext').onclick=()=>{if(!PT.s||PT.s.completed||$('ptNext').disabled)return;SFX.flip();PT.s=window.BDS_STORY_ENGINE.advancePage(PT.s);
  if(PT.s.completed)ptFinish();else ptRenderPage(false)};
function ptFinish(){const s=PT.s,L=s.kindnessLeaf;ptPose();$('ptNext').hidden=true;$('ptChoices').hidden=true;$('ptDots').querySelectorAll('i').forEach(i=>i.className='ok');
  stkGet('golden_star');P.ptDone=P.ptDone||{};const again=P.ptDone[s.taleId]===dk();P.ptDone[s.taleId]=dk();
  // İyilik Ağacı: aynı masal aynı gün bir kez yaprak verir
  if(L&&!again)vtAdd('leaf',PT_VAL[L.valueId]||'','tale',`${L.valueTr} · ${s.tale.titleTr}`);
  try{dayDo('story')}catch(e){}save();
  $('ptText').innerHTML=`<b lang="en">${esc(L?L.messageEn:'The end!')}</b><span>${esc(L?L.messageTr:'Masal bitti!')}</span>`;
  $('ptDone').innerHTML=`<span class="pt-leaf" style="--lc:${L?L.leafColor:'#7FB685'}" aria-hidden="true"><svg viewBox="-12 -12 24 24"><path d="M-8 2c5-7 13-7 16-5-3 7-11 9-16 5z" fill="var(--lc)" stroke="#33691e" stroke-width="1.2"/></svg></span><div><b>${L?esc(L.valueTr)+' yaprağı':'Masal bitti'}</b><small>${again?'Bu masalın yaprağı bugün zaten açtı.':'İyilik Ağacına eklendi.'}</small></div><div class="tools"><button class="btn" data-go="values">🌳 Ağaca bak</button><button class="btn" data-go="tales">📚 Başka masal</button></div>`;
  {const g=ptGift();if(g)$('ptDone').insertAdjacentHTML('afterbegin',g)}
  $('ptDone').hidden=false;SFX.ok();if(L)say(L.messageEn)}

// =============== Paket 4a: Umi'yi Uyut (sure.js 'done' → sert kilit yerine 3 adımlı ağlatmayan kapanış) ===============
function ritIc(id){const V=window.Varlik,k={pajamas:'bobo/bedtime_pajama',blanket:'bedtime/star_quilt',dim_lamp:'bedtime/star_lantern'}[id];if(k&&V&&V.has(k))return `<img class="rit-pic" src="${esc(V.url(k))}" alt="">`;return {pajamas:'👕',blanket:'🛏️',dim_lamp:'💡'}[id]}
function ritStart(){const R=window.BDS_BEDTIME_RITUAL,box=$('stopRit');if(!R||!box||!window.BDS_SCENES)return false;
  if(P.ritD===dk()){box.hidden=true;$('stop').classList.remove('rit-on');return false}
  ritStart.s=R.createBedtimeRitualSession();box.hidden=false;$('stop').classList.add('rit-on');
  $('ritSv').innerHTML=BDS_SCENES.bedtime.replace(' role="img"',' role="img" class="rit-svg"');R.applyRitualToSvg($('ritSv').querySelector('svg'),ritStart.s);ritRender();
  setTimeout(()=>guide(ritStart.s.lastMessageEn,ritStart.s.lastMessageTr),700);return true}
function ritRender(){const R=window.BDS_BEDTIME_RITUAL,s=ritStart.s,next=R.BEDTIME_RITUAL_STEPS.find(x=>!s.completedStepIds.includes(x.id));ritBobo();
  $('ritT').innerHTML=`<b lang="en">${esc(s.lastMessageEn)}</b><span>${esc(s.lastMessageTr)}</span>`;
  $('ritSteps').innerHTML=R.BEDTIME_RITUAL_STEPS.map(x=>{const d=s.completedStepIds.includes(x.id),on=next&&next.id===x.id;return `<button class="rit-b${d?' done':''}${on?' next':''}" data-rit="${x.id}"${!on?' disabled':''} aria-label="${esc(x.actionTr)}"><span aria-hidden="true">${d?'✓':ritIc(x.id)||x.stepNo}</span><b>${esc(x.actionTr)}</b><small lang="en">${esc(x.actionEn)}</small></button>`}).join('')}
$('ritSteps').addEventListener('click',e=>{const b=e.target.closest('[data-rit]');if(!b||b.disabled||!ritStart.s)return;const R=window.BDS_BEDTIME_RITUAL;
  ritStart.s=R.completeRitualStep(ritStart.s,b.dataset.rit);R.applyRitualToSvg($('ritSv').querySelector('svg'),ritStart.s);SFX.pop();ritRender();
  if(ritStart.s.isAllAsleep){P.ritD=dk();save();[392,330,262].forEach((f,i)=>tone(f,i*.35,.6,'sine',.08,0,true));
    const fin=()=>{if(scr==='stop'&&$('stop').classList.contains('rit-on')){$('stop').classList.remove('rit-on');$('stopRit').classList.add('asleep');stopBye()}};
    const W=ritWords(),minT=Date.now()+(W.length?2500+W.length*1800:0),bye=()=>say(ritStart.s.lastMessageEn,{end:()=>setTimeout(fin,Math.max(600,minT-Date.now()))});
    if(W.length){ritWordsShow(W);setTimeout(()=>say(`Today's words: ${W.map(q=>q.en).join(', ')}.`,{end:()=>setTimeout(bye,500)}),900);setTimeout(fin,6000+W.length*2500)}
    else{bye();setTimeout(fin,6000)}}
  else say(ritStart.s.lastMessageEn)});

// =============== Paket 4b: Duygu Pusulası (EMOTION_COMPASS) → Nefes Balonu / Öfke Karalama → Gökkuşağı ===============
function renderCompass(){const R=window.BDS_EMOTION_REGULATION,el=$('eComp');if(!R||!el)return;$('eTool').hidden=true;$('eTool').innerHTML='';
  el.innerHTML=R.EMOTION_COMPASS.map(x=>`<button class="ec-b" data-ec="${x.id}" style="--ec:${x.colorHex}" aria-label="${esc(x.trName)}"><span class="ec-dot${ecWx(x.id)?' ec-wx':''}" aria-hidden="true">${ecWx(x.id)}</span><b>${esc(x.trName)}</b><small lang="en">${esc(x.enName)}</small></button>`).join('')}
$('eComp').addEventListener('click',e=>{const b=e.target.closest('[data-ec]');if(!b)return;const R=window.BDS_EMOTION_REGULATION,x=R.EMOTION_COMPASS.find(q=>q.id===b.dataset.ec);if(!x)return;
  SFX.tap();$('eComp').querySelectorAll('[data-ec]').forEach(q=>q.classList.toggle('sel',q===b));ecOpen(x)});
function ecBobo(pose){const el=$('eTool').querySelector('.ec-bobo');if(!el)return;if(pose==='gentle_help'&&ecOpen.b&&!ecOpen.b.isDone&&window.BDS_BOBO_PACK01)pose='breathing_calm';el.innerHTML=boboPainted(pose)}
function ecOpen(x){const R=window.BDS_EMOTION_REGULATION,T=$('eTool');T.hidden=false;clearTimeout(ecOpen.t);
  const head=`<div class="ec-hd"><span class="ec-bobo" aria-hidden="true"></span><p><b lang="en">${esc(x.boboEn)}</b><span>${esc(x.boboTr)}</span></p></div>`;
  if(x.toolId==='breath_balloon'){ecOpen.b=R.createBreathSession(age());const C=R.BREATH_BALLOON_CONFIG.cues;
    T.innerHTML=head+`<button class="ec-bal${window.BDS_CALM_PACK06?' ec-bal06':''}" id="ecBal" aria-label="Nefes balonu: basılı tut, nefes al; bırak, nefes ver">${ecBalSvg(false)}</button><p class="ec-cue" id="ecCue" aria-live="polite">${esc(C.idleTr)}</p><div class="ec-n" id="ecN">${'<i></i>'.repeat(ecOpen.b.totalCycles)}</div>`;
    ecBal()}
  else if(x.toolId==='scribble_rainbow'){const C=R.SCRIBBLE_RAINBOW_CONFIG;
    T.innerHTML=head+`<canvas class="ec-cv" id="ecCv" width="640" height="360" aria-label="Karalama tuvali"></canvas><p class="ec-cue" id="ecCue">${esc(C.promptTr)}</p><div class="tools"><button class="btn big" id="ecBroom"><span aria-hidden="true">🧹</span> ${esc(C.broomActionTr)}</button></div>`;
    ecScribble()}
  else{T.innerHTML=head+`<div class="tools"><button class="btn big" data-go="draw">🎨 Resim yap</button><button class="btn big" id="ecDance">💃 Dans et</button></div>`;
    $('ecDance').onclick=()=>{SFX.ok();ecBobo('celebrate_dance');say('Dance, dance, dance!')}}
  ecBobo(x.boboPose);guide(x.boboEn,x.boboTr)}
// nefes balonu: basılı tut → 4 sn şişer (nefes al), bırak → 4 sn iner (nefes ver); 3–4 yaş 2, 5–7 yaş 3 nefes. Süre baskısı yok: kısa basış da sayılır.
function ecBal(){const R=window.BDS_EMOTION_REGULATION,C=R.BREATH_BALLOON_CONFIG,b=$('ecBal');let t0=0;
  const cue=(en,tr)=>{$('ecCue').textContent=tr;say(en)};
  const down=e=>{e.preventDefault();if(ecOpen.b.isDone)return;t0=Date.now();b.classList.add('in');b.innerHTML=ecBalSvg(true);cue(C.cues.inhaleEn,C.cues.inhaleTr)};
  const up=()=>{if(!t0||ecOpen.b.isDone)return;const held=Date.now()-t0;t0=0;b.classList.remove('in');b.innerHTML=ecBalSvg(false);
    if(held<600){$('ecCue').textContent=C.cues.idleTr;return}
    ecOpen.b=R.advanceBreathCycle(ecOpen.b);$('ecN').querySelectorAll('i').forEach((i,k)=>i.classList.toggle('ok',k<ecOpen.b.completedCycles));ecBobo(ecOpen.b.boboPose);
    if(ecOpen.b.isDone){SFX.ok();$('ecCue').textContent=C.cues.doneTr;say(C.cues.doneEn);b.classList.add('done');calmFlower('bal')}else cue(C.cues.exhaleEn,C.cues.exhaleTr)};
  b.addEventListener('pointerdown',down);b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up);b.addEventListener('pointercancel',up);
  b.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat&&!t0)down(e)});b.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')up()})}
// öfke karalama: fırtına renkleriyle özgürce karala, Sihirli Süpürge tuvali gökkuşağına çevirir
function ecScribble(){const R=window.BDS_EMOTION_REGULATION,C=R.SCRIBBLE_RAINBOW_CONFIG,c=$('ecCv'),x=c.getContext('2d');let last=null,n=0,col=0;
  x.fillStyle='#FFF9EE';x.fillRect(0,0,c.width,c.height);
  const pt=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
  c.addEventListener('pointerdown',e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(_){}last=pt(e);col=(col+1)%C.stormColors.length});
  c.addEventListener('pointermove',e=>{if(!last)return;const p=pt(e);x.strokeStyle=C.stormColors[col];x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(...last);x.lineTo(...p);x.stroke();last=p;if(++n%25===0)SFX.tap()});
  const end=()=>{last=null};c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);
  $('ecBroom').onclick=()=>{if(!R.sweepCanvasToRainbow(c))return;c.classList.add('swept');SFX.ok();ecBobo('proud_clap');$('ecCue').textContent=C.afterSweepTr;say(C.afterSweepEn);calmFlower('rain')}}

// =============== Paket 4c: ebeveyn kapısı arkası: akşam sohbet kartı, birlikte oyunlar, haftalık hatıra kartı (PNG) ===============
function renderP4(){const D=window.BDS_DINNER_CARDS,K=window.BDS_COPLAY_KEEPSAKE;if(!P)return;
  if(D&&$('pDin')){const c=D.getTodayDinnerCard(),fr=dinFrame(c);$('pDin').innerHTML=`<h3>Akşam sohbet kartı <small>${c.day}. gün · ${esc(c.valueTr)}</small></h3>
    <div class="din-card${fr?' din-fr':''}"${fr?` data-theme="${fr.id}"`:''}>${fr?fr.svg:''}<div class="din-in"><p class="din-q">“${esc(c.tableQuestionTr)}”</p><p class="small"><b>1 dakikalık oyun:</b> ${esc(c.oneMinGameTr)}</p><p class="small"><b>İngilizce kalıp:</b> <span lang="en">${esc(c.chunkEn)}</span> · <b>Kelime:</b> <span lang="en">${esc(c.wordEn)}</span> (${esc(c.wordTr)})</p></div></div><p class="small din-tip">💡 ${esc(c.parentTipTr)}</p>`}
  if(K&&$('pCop'))$('pCop').innerHTML=`<h3>Birlikte oyna <small>ekran dışı aile oyunları</small></h3>${K.COPLAY_GAMES.map(g=>`<details class="cop-g"><summary><b>${esc(g.titleTr)}</b><small>${esc(g.duration)} · ${esc(g.ageRange)}</small></summary><ol>${g.howToPlayTr.map(h=>`<li>${esc(h.replace(/Paket \d[’']de /,''))}</li>`).join('')}</ol>${(g.samplePrompts||[]).length?`<p class="small">${g.samplePrompts.map(p=>`<span lang="en">${esc(p.en)}</span> (${esc(p.tr)})`).join(' · ')}</p>`:''}</details>`).join('')}`;
  if(K&&$('pKeep'))$('pKeep').innerHTML=`<h3>Haftalık hatıra kartı <small>tamamen bu cihazda üretilir</small></h3><p class="small">Boyadığı resimler, öğrendiği İngilizce kalıplar ve akşam sohbet sorusu tek bir kartta. Hiçbir veri gönderilmez.</p><div class="tools" style="justify-content:flex-start"><button class="btn sm" id="pKeepGo">🖼️ Hatıra kartı hazırla (PNG)</button>${window.BDS_CALM_PACK06?'<button class="btn sm" id="pPostGo">💌 Kartpostal (son resmi)</button>':''}</div><div class="keep-prev" id="pKeepPrev"></div>`}
document.addEventListener('click',e=>{if(e.target.closest('#pPostGo'))keepsakeMake('post');else if(e.target.closest('#pKeepGo'))keepsakeMake();else if(e.target.closest('#pKeepSave'))keepsakeSave(e.target.closest('#pKeepSave').dataset.fn)});
// paylaş (telefon) ya da indir: haftalık kartla aynı yol; dosya cihazdan çıkmadan önce ebeveyn onaylar
async function keepsakeSave(fn){const url=keepsakeMake.url;if(!url)return;SFX.tap();const bl=await (await fetch(url)).blob();
  try{const f=new File([bl],fn,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Boya Duy Söyle · hatıra kartı'});return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=fn;document.body.appendChild(a);a.click();a.remove();toast('Hatıra kartı indirildi')}
async function keepsakeMake(kind){const K=window.BDS_COPLAY_KEEPSAKE,D=window.BDS_DINNER_CARDS,b=$(kind==='post'?'pPostGo':'pKeepGo');if(!K||!b)return;SFX.tap();b.disabled=true;
  try{const vt=Agac.migrate(P);
    const url=window.BDS_CALM_PACK06&&(kind==='post'||mlLoad().length)?await frame06(kind):await K.renderWeeklyKeepsakeCanvas({childName:prof().name||'Minik Sanatçı',creations:mlLoad(),dinnerCard:D?D.getTodayDinnerCard():undefined,
      completedTalesCount:Object.keys(P.ptDone||{}).length,leavesCount:vt.filter(x=>x.k==='leaf').length});
    if(!url)throw new Error('kart üretilemedi');keepsakeMake.url=url;
    const nm=(prof().name||'cocuk').replace(/[çÇğĞıİöÖşŞüÜ]/g,c=>({ç:'c',Ç:'C',ğ:'g',Ğ:'G',ı:'i',İ:'I',ö:'o',Ö:'O',ş:'s',Ş:'S',ü:'u',Ü:'U'})[c]).replace(/[^\w-]+/g,'-');
    $('pKeepPrev').innerHTML=`<img src="${url}" alt="Haftalık hatıra kartı önizlemesi"><div class="tools" style="justify-content:flex-start"><button class="btn sm" id="pKeepSave" data-fn="hatira-karti-${nm}-${dk()}.png">⬇️ Paylaş / PNG kaydet</button></div>`;toast('Hatıra kartı hazır ✓')}
  catch(err){toast('Kart hazırlanamadı, tekrar dener misiniz?')}finally{b.disabled=false}}

// ---- Teraryum haritadan da açılır: aynı kart (#vTerraC) kendi ekranına taşınır, Değerler'e dönünce yerine geri gelir ----
function terraMove(toTerra){const c=$('vTerraC'),h=$('terraHost');if(!c||!h)return;
  if(!terraMove.home)terraMove.home={p:c.parentNode,n:c.nextElementSibling};
  if(toTerra){if(c.parentNode!==h)h.appendChild(c)}else if(c.parentNode===h){const H=terraMove.home;H.p.insertBefore(c,H.n&&H.n.parentNode===H.p?H.n:null)}}
function renderTerra(){terraMove(true);renderTerrarium()}

// =============== Canlı tahmin (tahmin.js): çocuk çizdikçe Umi'nin balonunda aşamalı tahmin, süre yok ===============
function liveGuessHtml(){return `<div class="lg" id="lgBox"><span class="lg-bb" id="lgBb" aria-hidden="true"></span><p class="lg-t" id="lgT" aria-live="polite"><b lang="en">I'm watching…</b><span>Çiz bakalım, ben tahmin edeyim!</span></p></div>`}
function liveGuessReset(){const t=$('lgT');if(!t)return;liveGuess.last='';t.innerHTML='<b lang="en">I\'m watching…</b><span>Çiz bakalım, ben tahmin edeyim!</span>';boboInto($('lgBb'),'curious_peek')}
function liveGuess(st){const T=window.Tahmin,t=$('lgT');if(!T||!t)return;const g=T.guess(st,{words:GS_WORDS,name:w=>{const p=byId(w);return p?p.tr.toLocaleLowerCase('tr'):w}});if(!g)return;
  const key=g.stage+'|'+(g.word||g.shape);t.innerHTML=`<b lang="en">${esc(g.en)}</b><span>${esc(g.tr)}</span>`;$('lgBox').dataset.stage=g.stage;$('lgBox').dataset.word=g.word||'';
  if(key===liveGuess.last)return;liveGuess.last=key;boboInto($('lgBb'),g.stage>=3?'surprised':'thinking');
  const now=Date.now();if(now-(liveGuess.t||0)>1200||g.stage>=3){liveGuess.t=now;try{say(g.en)}catch(e){}}}

// =============== Anlat-Çiz: ebeveyn tarif kartından adım adım anlatır, çocuk çizer, "Göster!" ile yan yana ===============
// Hedef şekil yeni bir görsel değil: tarifteki daire/kare/üçgen/çizgilerden kodla kurulur (200×200).
const TELL=[
 {id:'sun',tr:'Güneş',en:'sun',st:[['Ortaya büyük bir daire çiz.','Draw a big circle.',[['c',100,100,42]]],['Dairenin etrafına kısa çizgiler çiz.','Draw short lines around it.',[0,1,2,3,4,5,6,7].map(i=>{const a=i/8*Math.PI*2;return ['l',100+52*Math.cos(a),100+52*Math.sin(a),100+78*Math.cos(a),100+78*Math.sin(a)]})]]},
 {id:'tree',tr:'Ağaç',en:'tree',st:[['Uzun, ince bir dikdörtgen çiz.','Draw a tall rectangle.',[['r',88,112,24,78]]],['Üstüne kocaman bir daire koy.','Put a big circle on top.',[['c',100,78,52]]]]},
 {id:'house',tr:'Ev',en:'house',st:[['Büyük bir kare çiz.','Draw a big square.',[['r',50,95,100,90]]],['Karenin üstüne bir üçgen koy.','Put a triangle on top.',[['p',40,95,100,35,160,95]]],['Ortaya küçük bir kapı çiz.','Draw a small door.',[['r',88,140,24,45]]]]},
 {id:'snowman',tr:'Kardan adam',en:'snowman',st:[['Altta büyük bir daire çiz.','Draw a big circle at the bottom.',[['c',100,138,48]]],['Üstüne daha küçük bir daire koy.','Put a small circle on top.',[['c',100,62,30]]],['Küçük dairenin içine iki göz yap.','Draw two eyes.',[['c',90,56,4],['c',110,56,4]]]]},
 {id:'boat',tr:'Tekne',en:'boat',st:[['Altta geniş bir yamuk çiz.','Draw a wide boat shape.',[['p',30,120,170,120,145,160,55,160]]],['Ortasına uzun bir çubuk çiz.','Draw a tall stick.',[['l',100,120,100,38]]],['Çubuğun yanına üçgen yelken çiz.','Draw a triangle sail.',[['p',104,44,104,112,152,112]]]]},
 {id:'fish',tr:'Balık',en:'fish',st:[['Yatay bir oval çiz.','Draw a long oval.',[['e',90,100,56,32]]],['Arkasına üçgen bir kuyruk çiz.','Draw a triangle tail.',[['p',144,100,184,70,184,130]]],['Önüne küçük bir göz yap.','Draw a little eye.',[['c',66,92,5]]]]},
 {id:'car',tr:'Araba',en:'car',st:[['Uzun bir dikdörtgen çiz.','Draw a long rectangle.',[['r',28,100,144,44]]],['Üstüne küçük bir kare koy.','Put a small box on top.',[['r',64,68,72,32]]],['Altına iki tekerlek çiz.','Draw two wheels.',[['c',64,148,16],['c',136,148,16]]]]},
 {id:'robot',tr:'Robot',en:'robot',st:[['Büyük bir kare çiz.','Draw a big square.',[['r',50,52,100,100]]],['İçine iki küçük kare göz yap.','Draw two square eyes.',[['r',70,76,18,18],['r',112,76,18,18]]],['Altına düz bir ağız çiz.','Draw a straight mouth.',[['l',76,126,124,126]]],['Tepesine bir anten koy.','Add an antenna.',[['l',100,52,100,28],['c',100,24,6]]]]}];
let tlx=null;
function tellSvg(R,upto){const n=upto==null?R.st.length:upto,sh=[].concat(...R.st.slice(0,n).map(x=>x[2]));
  return `<svg viewBox="0 0 200 200" class="tl-svg" role="img" aria-label="${esc(R.tr)} tarifi"><g fill="none" stroke="#1d2a6b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${sh.map(([t,...a])=>t==='c'?`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}"/>`:t==='e'?`<ellipse cx="${a[0]}" cy="${a[1]}" rx="${a[2]}" ry="${a[3]}"/>`:t==='r'?`<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" rx="3"/>`:t==='l'?`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${a[2].toFixed(1)}" y2="${a[3].toFixed(1)}"/>`:`<polygon points="${a.join(' ')}"/>`).join('')}</g></svg>`}
function openTell(){const L=young()?TELL.filter(r=>r.st.length<=3):TELL,seen=P.tlSeen||[];const pool=L.filter(r=>!seen.includes(r.id));const R=(pool.length?pool:L)[Math.floor(Math.random()*(pool.length||L.length))];
  P.tlSeen=seen.concat(R.id).slice(-5);save();tlx={R,k:0};show('tell');tellIntro()}
function tellIntro(){$('tcBody').innerHTML=`<div class="gs-role"><span aria-hidden="true">👪</span><b>Ebeveyn anlatır, çocuk çizer</b><small>Tarif kartını çocuğa göstermeden sesli okuyun. Çocuk çizince “Sonraki adım”a basın. Acele yok!</small></div><div class="tools"><button class="btn big" id="tcGo">Başlayalım</button></div>`;
  guide("Listen and draw!",'Ebeveynin anlatsın, sen çiz! Ne çıkacak bakalım?')}
function tellStep(){const R=tlx.R,st=R.st[tlx.k],last=tlx.k===R.st.length-1;
  $('tcCard').innerHTML=`<small>Adım ${tlx.k+1}/${R.st.length} · Ebeveyn okur</small><b>${esc(st[0])}</b><span lang="en">${esc(st[1])}</span>${last?'':`<button class="btn sm" id="tcNext">Sonraki adım ▸</button>`}`;
  $('tcShow').disabled=!(last&&tlx.pad&&tlx.pad.used);try{say(st[1])}catch(e){}}
function tellDraw(){$('tcBody').innerHTML=`<div class="tl-card card" id="tcCard" aria-live="polite"></div><div class="gs-pad"><canvas id="tcC" aria-label="Çizim alanı"></canvas></div><div class="tools"><button class="btn sm" id="tcClr">Sil</button><button class="btn big" id="tcShow" disabled>Göster!</button></div>`;
  tlx.pad=drawPad($('tcC'),{color:()=>'#1d2a6b',width:()=>6,onDraw:()=>{if(tlx.k===tlx.R.st.length-1)$('tcShow').disabled=false}});tellStep()}
function tellShow(){const R=tlx.R,img=tlx.pad.url();tlx.done=true;giveStar(1);P.tlN=(P.tlN||0)+1;if(byId(R.id))learn(R.id);save();SFX.ok();
  $('tcBody').innerHTML=`<div class="tl-cmp"><figure><img src="${img}" alt="Çocuğun çizimi"><figcaption>Senin çizimin</figcaption></figure><figure>${tellSvg(R)}<figcaption>Tarif kartı</figcaption></figure></div><p class="tl-ok"><b lang="en">A ${esc(R.en)}!</b> <span>Bak, ikisi de bir ${esc(R.tr.toLocaleLowerCase('tr'))}! Hangi farkları görüyorsunuz?</span></p><div class="tools"><button class="btn big" id="tcAgain">Yeni tarif</button><button class="btn" id="tcSwap">Rol değiştir</button><button class="btn" data-go="journey">Bitti</button></div>`;
  guide(`Look! A ${R.en}!`,`İşte senin ${R.tr.toLocaleLowerCase('tr')} çizimin ve tarif kartı yan yana!`)}
$('tcBody').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!tlx)return;
  if(b.id==='tcGo'){SFX.tap();tellDraw()}else if(b.id==='tcNext'){SFX.tap();tlx.k=Math.min(tlx.R.st.length-1,tlx.k+1);tellStep()}
  else if(b.id==='tcClr'){SFX.tap();tlx.pad.clear();$('tcShow').disabled=true}else if(b.id==='tcShow'){if(!b.disabled)tellShow()}
  else if(b.id==='tcAgain'){SFX.tap();openTell()}
  else if(b.id==='tcSwap'){SFX.tap();$('tcBody').innerHTML=`<div class="gs-role"><span aria-hidden="true">🧒</span><b>Şimdi sen anlat!</b><small>Bir şekil düşün ve ebeveynine adım adım anlat: “Bir daire çiz… üstüne üçgen koy…” Ebeveynin kâğıda çizsin, sonra birlikte bakın!</small></div><div class="tools"><button class="btn big" id="tcAgain">Yeni tarif</button><button class="btn" data-go="journey">Bitti</button></div>`;guide('Now you tell!','Şimdi sen anlat, ebeveynin çizsin!')}});
RENDER.tell=()=>{if(!tlx)openTell()};

// =============== Öğrenme-kilitli engel: doğru İngilizce renk + nesne seçimi sahnedeki engeli çözer ===============
// Nehir → tekne, yol → araç. Yanlış seçimde ceza yok: seçenek solar, doğru olan nazikçe parlar (hatasız öğrenme).
// 3–4 yaş: aynı araç 2 renkte (yalnız renk). 5–7 yaş: 3–4 seçenek, renk VE nesne birlikte ("a red boat" ≠ "a red car").
const OBST={river:{veh:['boat','canoe','ship'],en:'Umi wants to cross the river!',tr:'Umi nehrin karşısına geçmek istiyor!'},
  road:{veh:['car','bus','tractor','truck','train'],en:'Umi wants to ride to the park!',tr:'Umi yolun sonundaki parka gitmek istiyor!'}};
const OB_COL=['red','blue','yellow','green','orange','purple','pink'];
function gatePlan(o={}){const kind=o.kind&&OBST[o.kind]?o.kind:(Math.random()<.5?'river':'road'),K=OBST[kind],y=!!o.young,n=Math.max(2,Math.min(4,o.n||(y?2:3)));
  const vs=K.veh.filter(id=>byId(id)),pref=(o.words||[]).filter(w=>vs.includes(w)),p=byId(pref[0]||shuf(vs)[0]);
  const cols=shuf(OB_COL).map(e=>PAL.find(x=>x.en===e)).filter(Boolean),c=cols[0],opts=[{p,c}];
  if(y)cols.slice(1,n).forEach(x=>opts.push({p,c:x}));
  else{const oth=shuf(vs.filter(v=>v!==p.id)).map(byId);opts.push({p:oth[0]||p,c:oth[0]?c:cols[2]});opts.push({p,c:cols[1]});if(n>3)opts.push({p:oth[1]||oth[0]||p,c:cols[3]})}
  return {kind,ans:0,opts:shuf(opts.slice(0,n).map((x,i)=>Object.assign({ok:i===0},x))),young:y}}
const gateLbl=(x,y)=>y?x.c.en:`${art(x.c.en)} ${x.c.en} ${x.p.en}`;
function gateQ(G){const a=G.opts.find(x=>x.ok),K=OBST[G.kind];
  return G.young?{en:`${K.en} Find the ${a.c.en} ${a.p.en}!`,tr:`${K.tr} ${cap(a.c.tr)} ${a.p.tr} hangisi?`}:{en:`${K.en} Find ${art(a.c.en)} ${a.c.en} ${a.p.en}!`,tr:`${K.tr} ${cap(a.c.tr)} ${a.p.tr} hangisi?`}}
function gateFill(p,col){const f=Object.assign({},defaultFill(p)),k=keysOf(p),m=p.main&&k.includes(p.main)?[p.main]:k;m.forEach(q=>f[q]=col);return f}
function gateAsk(G){const q=gateQ(G);guide(q.en,q.tr)}
function gateMount(host,G,o={}){const q=gateQ(G);
  host.innerHTML=`<div class="ob ob-${G.kind}" data-ob="${G.kind}"><span class="ob-band" aria-hidden="true"></span><span class="ob-bb" aria-hidden="true"></span><span class="ob-veh" aria-hidden="true"></span></div>
   <p class="ob-q"><b lang="en">${esc(q.en)}</b><span>${esc(q.tr)}</span></p>
   <div class="ob-opts" role="group" aria-label="Seçenekler">${G.opts.map((x,i)=>`<button class="ob-o" data-ob-i="${i}" aria-label="${esc(gateLbl(x,G.young))}"><span class="ob-pic"></span><b lang="en">${esc(gateLbl(x,G.young))}</b></button>`).join('')}</div>`;
  host.querySelectorAll('.ob-o').forEach(b=>{const x=G.opts[+b.dataset.obI],e=b.querySelector('.ob-pic');e.innerHTML=svgOf(x.p);paintWith(e,gateFill(x.p,x.c.c))});
  boboInto(host.querySelector('.ob-bb'),'thinking');let wrong=0,done=false;
  host.onclick=e=>{const b=e.target.closest('.ob-o');if(!b||b.disabled||done)return;const x=G.opts[+b.dataset.obI];
    if(x.ok){done=true;const ob=host.querySelector('.ob'),v=host.querySelector('.ob-veh');v.innerHTML=svgOf(x.p);paintWith(v,gateFill(x.p,x.c.c));ob.classList.add('open');b.classList.add('sel');
      host.querySelectorAll('.ob-o').forEach(z=>z.disabled=true);boboInto(host.querySelector('.ob-bb'),'happy_jump');SFX.ok();
      const w=`${cap(art(x.c.en))} ${x.c.en} ${x.p.en}`;say(`${w}! Thank you! Here we go!`);setTimeout(()=>{try{o.onDone&&o.onDone({wrong,p:x.p,c:x.c})}catch(_){}},1400)}
    else{wrong++;if(wrong===1&&o.onMiss)o.onMiss(x);b.disabled=true;b.classList.add('off');SFX.no();if(typeof nope==='function')nope(b);say(`This is ${G.young?x.c.en:gateLbl(x,false)}.`);
      const ok=host.querySelector(`.ob-o[data-ob-i="${G.opts.findIndex(z=>z.ok)}"]`);if(ok){ok.classList.remove('hint');void ok.offsetWidth;ok.classList.add('hint')}}};
  if(!o.quietAsk)gateAsk(G)}
// Oyun Meydanı: "Yolu aç" (seviye 1: 2 renk, 2: renk + nesne 3 seçenek, 3: 4 seçenek)
function gateGame(){const lv=glv('gate'),A=arena('plain');const G=gatePlan({young:young()&&lv<3,n:[2,3,4][lv-1],words:run&&run.tw?[run.tw]:[]});const q=gateQ(G);setQ('Yolu aç',q.en,q.tr);
  gateMount(A,G,{quietAsk:true,onMiss:x=>{const a=G.opts.find(z=>z.ok);missed(a.p.id)},onDone:r=>{wordHit(r.p.id,r.wrong>0);win()}})}

// ---- Sıradaki Macera: bitirdiğin şeyle aynı konudan farklı bir etkinlik ----
function advPool(id){const base=agePics().filter(q=>q.th!=='numbers'&&q.th!=='shapes'),p=id&&byId(id);
  let L=[];if(p){L=[p.id,...shuf(base.filter(q=>q.id!==p.id&&q.th===p.th)).slice(0,3).map(q=>q.id)]}
  try{WordLoop.priority&&WordLoop.priority(advSrc()).forEach(w=>{if(byId(w)&&!L.includes(w)&&L.length<4)L.push(w)})}catch(e){}
  shuf(base).forEach(q=>{if(L.length<4&&!L.includes(q.id))L.push(q.id)});return L}
function advSrc(){const P2=P||{},en={};agePics().forEach(q=>{en[q.en]=q.id});
  const painted=[];try{mlLoad().forEach(c=>{const id=en[c.wordEn];if(id)painted.push({id,t:c.createdAt})})}catch(e){}
  Object.entries(P2.paintT||{}).forEach(([id,t])=>{if(typeof t==='number')painted.push({id,t})});
  // masalda, teraryumda, atölyede dokunup duyulan kelimeler de 48 saat içinde oyunda bir kez daha çıkar
  Object.entries(P2.heardT||{}).forEach(([id,t])=>{if(typeof t==='number')painted.push({id,t})});
  return {painted,missed:P2.miss1||{},valid:id=>{const q=byId(id);return !!q&&ageOK(q)&&q.th!=='numbers'&&q.th!=='shapes'}}}
function wordPri(){try{return WordLoop.priority(advSrc())}catch(e){return []}}
$('dAdv').onclick=()=>{if(pic)advGo(pic.id)};
function advGames(){const G=['gate','paint','feed','bpop','gpick','count'];return G.filter(g=>GAMES[g]&&(cfg().g.includes(g)||g==='gpick'))}
function advGo(id){SFX.tap();$('done').classList.remove('on');startRun(null,{from:'next',pool:advPool(id),games:advGames()})}

// ---- sakinleşme ödülü: nefes balonu / öfke→gökkuşağı bitince İyilik Ağacı'na bir çiçek (her alıştırma günde en çok 1) ----
function calmFlower(ex){if(P)stkGet(ex==='bal'?'friend_hug':'rainbow_arc');if(!P)return false;P.calmD=P.calmD||{};const k=ex+'|'+dk();if(P.calmD[k])return false;
  Object.keys(P.calmD).forEach(x=>{if(!x.endsWith('|'+dk()))delete P.calmD[x]});P.calmD[k]=1;
  vtAdd('flower','calm','calm',ex==='bal'?'Nefes balonu':'Öfke → gökkuşağı');toast('🫧 Sakinleşme çiçeği İyilik Ağacı\'nda açtı');return true}

// ---- Odak kartı: Umi'nin önerdiği tek büyük başlangıç + "Tümünü Gör" (3–4 yaşta liste kapalı başlar) ----
const fcOpen={};
function fcHtml(o){return `<button class="fc-card" id="${o.id}" aria-label="${esc("Umi'nin önerisi: "+o.t)}"><span class="fc-ic" aria-hidden="true">${o.ic}</span><span class="fc-tx"><em>Umi'nin önerisi</em><b>${esc(o.t)}</b>${o.s?`<small>${esc(o.s)}</small>`:''}</span><span class="fc-go" aria-hidden="true">▸</span><i class="fc-bb" aria-hidden="true">${boboHtml()}</i></button>
  <button class="btn fc-tg" id="${o.id}T" aria-controls="${o.box}" aria-expanded="false" aria-label="Tümünü Gör">${qBtn('👀','Tümünü Gör')}</button>`}
function fcMount(key,host,box,o){const H=$(host),B=$(box);if(!H||!B)return;if(!o){H.innerHTML='';B.hidden=false;return}
  if(fcOpen[key]==null)fcOpen[key]=!young();H.innerHTML=fcHtml(Object.assign({box},o));
  const set=v=>{fcOpen[key]=v;B.hidden=!v;const t=$(o.id+'T');t.setAttribute('aria-expanded',v?'true':'false');t.innerHTML=qBtn(v?'🔼':'👀',v?'Daha az göster':'Tümünü Gör');t.setAttribute('aria-label',v?'Daha az göster':'Tümünü Gör')};set(fcOpen[key]);
  H.querySelectorAll('.fc-bb').forEach(e=>paintWith(e,defaultFill(byId('bear')||PICS[0])));if(o.paint)o.paint(H.querySelector('.fc-ic'));
  $(o.id).onclick=()=>{SFX.tap();o.go()};$(o.id+'T').onclick=()=>{SFX.tap();set(!fcOpen[key]);if(fcOpen[key])B.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'start'})}}
function gmPick(){const L=cfg().g.filter(g=>GDEF[g]&&GAMES[g]);if(!L.length)return null;const ab=ageBand(),top=L.slice().sort((x,y)=>AgeFit.rank(ab,x)-AgeFit.rank(ab,y)).slice(0,3);
  const n=Math.floor(Date.now()/864e5);return top[n%top.length]}
function renderGmFocus(){const g=gmPick();if(!g){fcMount('games','gmFocus','gmAll',null);return}const d=GDEF[g],ic=byId(d.ic)||PICS[0];
  fcMount('games','gmFocus','gmAll',{id:'gmFc',t:d.tr,s:d.d||d.en,ic:svgOf(ic),paint:e=>paintC(e,ic),go:()=>GDEF[g].scr?GAMES[g]():startRun(g,{from:'hub'})});$('gmFc').dataset.g=g}
function taPick(){try{const L=ptList();if(!L.length)return null;const done=P.ptDone||{},bed=ptBedFirst();return L.find(t=>!done[t.id]&&(!bed||t.isBedtime))||L.find(t=>!done[t.id])||L[0]}catch(e){return null}}
function renderTaFocus(){const t=taPick();if(!t){fcMount('tales','taFocus','taAll',null);return}
  fcMount('tales','taFocus','taAll',{id:'taFc',t:t.titleTr,s:t.isBedtime?'Sakin bir uyku masalı':'Dokun, seç, oyna!',ic:`<b class="fc-emo">${PT_CAT[t.category]||'📖'}</b>`,go:()=>openPtale(t.id)});$('taFc').dataset.t=t.id}
{const rg=RENDER.games;RENDER.games=(...a)=>{const r=rg(...a);try{renderGmFocus()}catch(e){}return r}}
{const rt=RENDER.tales;if(rt)RENDER.tales=(...a)=>{const r=rt(...a);try{renderTaFocus()}catch(e){}return r}}
// ---- Karşılama: ebeveyne 3 kısa tanıtım kartı (Hemen Başla'yı asla engellemez; Atla) + panelde "Neler farklı?" ----
const INTRO=[
  {ic:'🦸',t:'Çocuğunuz masalın kahramanı',s:'Boyadığı resim Magic Loop ile canlanır: teraryumda yaşar, masallarda kahraman olur.'},
  {ic:'🌙',t:"Umi'yi Uyut",s:'Akşamları sakin bir uyku ritüeli: Umi esner, ekran yumuşakça kararır, gün güzelce kapanır.'},
  {ic:'🍽️',t:'Akşam Sofrası Kartı',s:'Her akşam bir sofra sorusu, 1 dakikalık oyun ve tek bir İngilizce kalıp: ekran dışında konuşun.'}];
// ilk açılış (Sprint 4 · 4): ebeveynin ilk 15 saniyesi için güven vaadi; ürün kartları "Neler farklı?"da kalır
const INTRO_VAL=[
  {ic:'🚫',t:'Reklam yok, satın alma yok',s:'Çocuğunuz hiçbir zaman reklam, fiyat ya da ödeme ekranı görmez.'},
  {ic:'🔒',t:'Takip yok',s:'Hesap gerekmez. Resimler, kelimeler ve ses kayıtları yalnız bu cihazda kalır.'},
  {ic:'🌙',t:'Sakin oyun',s:'Geri sayım ve seri baskısı yok. Oyun Güneşi batınca Umi uyur, gün yumuşakça kapanır.'}];
const introHtml=(L=INTRO)=>`<div class="in-g">${L.map((c,i)=>`<article class="in-c"><span class="in-i" aria-hidden="true">${c.ic}</span><b>${esc(c.t)}</b><small>${esc(c.s)}</small><i class="in-n" aria-hidden="true">${i+1}/3</i></article>`).join('')}</div>`;
function renderIntro(){const el=$('wIntro');if(!el)return;let seen=false;try{seen=localStorage.getItem('bds-intro')==='1'}catch(e){}
  if(seen){el.hidden=true;el.innerHTML='';return}
  el.innerHTML=`<div class="in-h"><b>Ebeveynler için 3 kısa not</b><button class="link in-skip" id="wIntroX">Atla</button></div>${introHtml(INTRO_VAL)}`;el.hidden=false;
  $('wIntroX').onclick=()=>{SFX.tap();introSeen();el.hidden=true}}
function introSeen(){try{localStorage.setItem('bds-intro','1')}catch(e){}}
{const g=$('wGuest'),og=g.onclick;g.onclick=e=>{introSeen();return og&&og.call(g,e)}}
$('pNewB').onclick=()=>{SFX.tap();const box=$('jrBox');box.dataset.k='intro';box.innerHTML=`<h3 style="margin:0 0 8px">Neler farklı?</h3>${introHtml()}<button class="btn big" id="inOk" style="width:100%;margin-top:10px">Tamam</button>`;$('jrDlg').classList.add('on');$('inOk').onclick=()=>{SFX.tap();box.dataset.k='';$('jrDlg').classList.remove('on')}};
{const rw=RENDER.welcome;RENDER.welcome=(...a)=>{const r=rw?rw(...a):undefined;try{renderIntro()}catch(e){}return r}}
try{if(scr==='welcome')renderIntro();else if(scr==='tales')renderTaFocus();else if(scr==='games')renderGmFocus()}catch(e){}

// =============== Masal Terzisi & Kuaför (terzi-kuafor.js) ===============
// 3 aşama: Kuaför Koltuğu (şampuan → durula → kurut → tara, sonra uzat/kısalt + renkli tutam) → Masal Terzisi (kostüm + doku) → Bitti ✓
// Bitti: kartpostal Sanat Duvarı'na asılır, karakter Magic Loop'a kahraman olarak girer, "Bu kostümle masala gir" kartı çıkar.
let TK=null;
const TK_COL=()=>PAL.filter(c=>(young()?['red','yellow','green','blue','purple','pink']:['red','orange','yellow','green','blue','purple','pink','sky blue']).includes(c.en));
const TK_TEX=()=>young()?Terzi.TEX.filter(t=>t.id==='flat'||t.id==='sparkle'):Terzi.TEX;
const TK_HAIR=['#6d4c41','#263238','#fdd835','#fb8c00','#f06292','#8e24aa'];
function openTailor(){TK={stage:'pick',L:null,part:'dress',rub:0,said:''};show('tailor');tkRender()}
function tkSay(ph){if(!ph)return;TK.said=ph.en;const el=$('tkSay');if(el){el.innerHTML=`<b lang="en">${esc(ph.en)}</b><span>${esc(ph.tr)}</span>`;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}try{say(ph.en)}catch(e){}}
function tkSvg(){return tkLookSvg(TK.L,{uid:'tks',cls:'tk-svg',label:'Senin karakterin',hand:TK.stage==='hair'?'hand_tailor_comb':TK.stage==='done'?'hand_star_wand':null,anim:!reducedMotion()})}
function tkStageUpd(){const st=$('tkStage');if(st)st.innerHTML=tkSvg()}
const tkSteps=()=>`<ol class="tk-steps" aria-label="Aşamalar">${[['hair','✂️','Kuaför'],['dress','👗','Terzi'],['done','🖼️','Bitti']].map(([k,ic,t],i)=>`<li class="${TK.stage===k?'on':''}${['hair','dress','done'].indexOf(TK.stage)>i?' ok':''}"><span aria-hidden="true">${ic}</span><b>${t}</b></li>`).join('')}</ol>`;
function tkRender(){const B=$('tkBody');if(!B||!TK)return;const y=young();$('tkDone').hidden=TK.stage!=='dress';
  if(TK.stage==='pick'){B.innerHTML=`<p class="tk-lead">Kimi süsleyelim? <span lang="en">Who shall we dress up?</span></p><div class="tk-heads">${Terzi.HEADS.map(h=>`<button class="tk-hd" data-tkh="${h.id}" aria-label="${esc(h.tr)}">${tkLookSvg(Terzi.newLook(h.id),{uid:'th'+h.id})}<b>${esc(h.tr)}</b></button>`).join('')}</div>`;return}
  const st=TK.L.hair.step;
  let tools='';
  if(TK.stage==='hair'){tools=st<4?tkCareHtml(st,y):'';
    if(st>=4)tools+=`<div class="tk-row" role="group" aria-label="Saç boyu"><button class="tk-c tk-len" data-tkl="-1" aria-label="Kısalt"><span aria-hidden="true">✂️</span><b>Kısalt</b></button><button class="tk-c tk-len" data-tkl="1" aria-label="Uzat"><span aria-hidden="true">🌱</span><b>Uzat</b></button></div>
      <div class="tk-row tk-cols" role="group" aria-label="Saç rengi">${TK_HAIR.map(c=>`<button class="tk-col${TK.L.hair.col===c?' sel':''}" data-tkhc="${c}" style="--c:${c}" aria-label="Saç rengi"></button>`).join('')}</div>
      <div class="tk-row tk-cols" role="group" aria-label="Renkli tutam"><span class="tk-lb" aria-hidden="true">🎀</span>${TK_COL().map(c=>`<button class="tk-col" data-tkst="${c.en}" style="--c:${c.c}" aria-label="${esc(c.tr)} tutam"></button>`).join('')}</div>
      <button class="btn big tk-next" id="tkToDress">Terziye geç ▸</button>`}
  else if(TK.stage==='dress'){const P=Terzi.PARTS[TK.part],cur=TK.L.out[TK.part];
    tools=`<div class="tk-tabs" role="tablist" aria-label="Kostüm parçası">${Terzi.ORDER.map(k=>`<button role="tab" class="tk-tab${TK.part===k?' sel':''}" aria-selected="${TK.part===k}" data-tkp="${k}" aria-label="${esc(Terzi.PARTS[k].tr)}"><span aria-hidden="true">${Terzi.PARTS[k].ic}</span><b>${esc(Terzi.PARTS[k].tr)}</b></button>`).join('')}</div>
     <div class="tk-row" role="group" aria-label="${esc(P.tr)}">${Terzi.itemsFor(TK.part,y).map(it=>`<button class="tk-c${cur.id===it.id?' sel':''}" data-tki="${it.id}" aria-label="${esc(it.tr)}" aria-pressed="${cur.id===it.id}">${it.id==='none'?'<span aria-hidden="true">🚫</span>':`<span class="tk-mini" aria-hidden="true">${tkMini(TK.part,it.id)}</span>`}<b>${esc(cap(it.tr))}</b></button>`).join('')}</div>
     <div class="tk-row tk-cols" role="group" aria-label="Renk">${TK_COL().map(c=>`<button class="tk-col${cur.c===c.c?' sel':''}" data-tkc="${c.en}" style="--c:${c.c}" aria-label="${esc(c.tr)}"></button>`).join('')}</div>
     <div class="tk-row" role="group" aria-label="Doku">${TK_TEX().map(t=>`<button class="tk-c tk-tx${cur.t===t.id?' sel':''}" data-tkx="${t.id}" aria-label="${esc(t.tr)}" aria-pressed="${cur.t===t.id}"><span class="tk-sw" aria-hidden="true">${tkSwatch(t.id,cur.c)}</span><b>${esc(t.tr)}</b></button>`).join('')}</div>
     ${y?'<button class="btn big tk-ready" id="tkReady"><span aria-hidden="true">✨</span> Hazır kostüm</button>':''}`}
  else if(TK.stage==='done')tools=`<div class="tk-end"><button class="btn big" id="tkTale"><span aria-hidden="true">🏰</span> Bu kostümle masala gir</button><button class="btn" id="tkNew"><span aria-hidden="true">✂️</span> Yeni kostüm</button></div>`;
  B.innerHTML=`${tkSteps()}<div class="tk-wrap"><div class="tk-stage${TK.stage==='hair'&&st<4?' rub':''}" id="tkStage">${tkSvg()}</div><div class="tk-side"><p class="tk-say" id="tkSay" aria-live="polite">${TK.said?`<b lang="en">${esc(TK.said)}</b>`:''}</p>${tools}</div></div>`;
  tkRub()}
function tkSwatch(t,c){const BT=window.BDS_BRUSH_TEXTURES;if(!BT||t==='flat')return `<svg viewBox="0 0 40 40"><rect x="3" y="3" width="34" height="34" rx="10" fill="${c}" stroke="#1d2a6b" stroke-width="2"/></svg>`;
  const pre='tkw'+t;return `<svg viewBox="0 0 40 40"><defs>${BT.buildBrushDefsSvg(c,pre)}</defs><rect x="3" y="3" width="34" height="34" rx="10" fill="${BT.resolveRegionFill(t,c,pre)}" stroke="#1d2a6b" stroke-width="2"/></svg>`}
// küçük önizleme: yalnız o parçayı giymiş karakterden kırpılmış görünüm
function tkMini(part,id){const L=Terzi.newLook(TK.L.head);L.hair=Object.assign({},TK.L.hair,{foam:0,wet:false});L.out=JSON.parse(JSON.stringify(TK.L.out));L.out[part]=Object.assign({},L.out[part],{id});
  if(tk04On(L)){const v4={dress:'105 180 190 190',cape:'105 160 190 190',shoes:'110 295 180 80',crown:'105 20 190 140',flower:'140 220 120 110'}[part];return tk04Svg(L,{uid:'tm'+part+id}).replace('viewBox="0 0 400 400"',`viewBox="${v4}"`)}
  const vb={dress:'60 160 180 200',cape:'60 160 180 200',shoes:'100 300 100 70',crown:'80 0 140 80',flower:'150 160 90 110'}[part];return Terzi.svg(L,{uid:'tm'+part+id}).replace('viewBox="0 0 300 400"',`viewBox="${vb}"`)}
// ovma: parmakla sürtünce etkin kuaför adımı ilerler
function tkRub(){const st=$('tkStage');if(!st||TK.stage!=='hair')return;let last=null;
  const prog=d=>{const H=TK.L.hair,s=Terzi.HAIR_STEPS[H.step];if(!s)return;TK.rub+=d;
    if(s.id==='shampoo'){const f=Math.min(14,Math.floor(TK.rub/45));if(f!==H.foam){H.foam=f;tkStageUpd();if(f%4===1)SFX.pop()}if(f>=14)tkStepDone()}
    else if(s.id==='rinse'){H.wet=true;const f=Math.max(0,14-Math.floor(TK.rub/45));if(f!==H.foam){H.foam=f;tkStageUpd()}if(f<=0)tkStepDone()}
    else if(TK.rub>=(s.id==='dry'?520:420))tkStepDone()};
  st.onclick=e=>{if(TK.stage==='hair'&&TK.L.hair.step>=4)tkDyeTap(e)};
  st.onpointerdown=e=>{if(TK.stage!=='hair'||TK.L.hair.step>=4)return;{const cur=Bakim.HAIR[TK.L.hair.step];if(cur&&TK.key!==cur.id){guide(cur.ask.en,cur.ask.tr);return}}e.preventDefault();try{st.setPointerCapture(e.pointerId)}catch(_){}last=[e.clientX,e.clientY];
    if(young()){tkStepDone(true);last=null}};
  st.onpointermove=e=>{if(!last)return;const d=Math.hypot(e.clientX-last[0],e.clientY-last[1]);last=[e.clientX,e.clientY];if(d>0)prog(d)};
  st.onpointerup=st.onpointercancel=()=>{last=null}}
function tkStepDone(){const H=TK.L.hair,s=Terzi.HAIR_STEPS[H.step];if(!s)return;
  if(s.id==='shampoo')H.foam=14;if(s.id==='rinse'){H.foam=0;H.wet=true}if(s.id==='dry')H.wet=false;if(s.id==='comb')H.combed=true;
  H.step++;TK.rub=0;TK.key=null;SFX.ok();tkSay(Terzi.hairPhrase(s.id));tkRender();if(H.step>=4)setTimeout(()=>{if(TK&&TK.stage==='hair')guide('Now make it long or short!','Şimdi saçı uzat ya da kısalt, renkli tutam ekle!')},1400)}
$('tkBody').addEventListener('click',e=>{if(!TK)return;const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.tkh){SFX.tap();TK.L=Terzi.newLook(b.dataset.tkh);TK.stage='hair';TK.said='';tkRender();guide('Welcome to the salon! Shampoo first!','Kuaföre hoş geldin! Önce şampuan!');return}
  if(b.id==='tkAsk'){SFX.tap();const cur=Bakim.HAIR[TK.L.hair.step];if(cur)guide(cur.ask.en,cur.ask.tr);return}
  if(b.dataset.tkt){const H=TK.L.hair,cur=Bakim.HAIR[H.step],k=b.dataset.tkt;if(!cur)return;
    if(k!==cur.id){SFX.tap();b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');tkSay(Bakim.NOPE);setTimeout(()=>{if(TK&&!TK.key&&TK.L.hair.step===H.step)guide(cur.ask.en,cur.ask.tr)},900);return}
    if(TK.key===k){if(young())tkStepDone();return}
    TK.key=k;SFX.ok();try{heard(cur.en,cur.tr,'tailor')}catch(x){}if(young()){tkStepDone();return}tkRender();tkSay(cur.got);return}
  if(b.dataset.tkl){const H=TK.L.hair,n=Math.max(0,Math.min(3,H.len+(+b.dataset.tkl)));if(n===H.len){nope(b);return}H.len=n;SFX.tap();tkStageUpd();tkSay(Terzi.hairPhrase('len',n));return}
  if(b.dataset.tkhc){TK.L.hair.col=b.dataset.tkhc;SFX.tap();tkRender();tkSay({en:'New hair colour!',tr:'Yeni saç rengi!'});return}
  if(b.dataset.tkst&&tk04On(TK.L)){const c=PAL.find(x=>x.en===b.dataset.tkst);if(!c)return;TK.dyeC=c.c;SFX.tap();$('tkBody').querySelectorAll('[data-tkst]').forEach(x=>x.classList.toggle('sel',x===b));tkSay({en:`${cap(c.en)}! Now tap the hair!`,tr:`${cap(c.tr)}! Şimdi saça dokun!`});return}
  if(b.dataset.tkst){const c=PAL.find(x=>x.en===b.dataset.tkst),H=TK.L.hair;if(!c)return;H.streaks.push(c.c);if(H.streaks.length>5)H.streaks.shift();SFX.pop();tkStageUpd();tkSay(Terzi.hairPhrase('streak',c));return}
  if(b.id==='tkToDress'){SFX.tap();TK.stage='dress';TK.part='dress';tkRender();guide('Now the costume! Pick a dress, a cape and a crown.','Şimdi kostüm! Kıyafet, pelerin ve taç seç.');return}
  if(b.dataset.tkp){SFX.tap();TK.part=b.dataset.tkp;tkRender();return}
  const cur=TK.L.out[TK.part],colOf=hex=>PAL.find(x=>x.c===hex);
  if(b.dataset.tki){cur.id=b.dataset.tki;SFX.tap();tkRender();tkSay(Terzi.phrase(TK.part,cur.id,colOf(cur.c),cur.t));{const it=Terzi.itemOf(TK.part,cur.id);if(it&&cur.id!=='none')heard(it.en,it.tr,'tailor',[cur.id])}return}
  if(b.dataset.tkc){const c=PAL.find(x=>x.en===b.dataset.tkc);cur.c=c.c;if(cur.id==='none'){const it=Terzi.itemsFor(TK.part,young()).find(x=>x.id!=='none');if(it)cur.id=it.id}SFX.tap();tkRender();tkSay(Terzi.phrase(TK.part,cur.id,c,cur.t));return}
  if(b.dataset.tkx){cur.t=b.dataset.tkx;if(cur.id==='none'){const it=Terzi.itemsFor(TK.part,young()).find(x=>x.id!=='none');if(it)cur.id=it.id}SFX.ok();tkRender();tkSay(Terzi.phrase(TK.part,cur.id,colOf(cur.c),cur.t));return}
  if(b.id==='tkTale'){SFX.tap();tkTale();return}if(b.id==='tkNew'){SFX.tap();openTailor();return}
  if(b.id==='tkReady'){Terzi.ready(TK.L,TK_COL());SFX.ok();tkRender();const d=TK.L.out.dress;tkSay(Terzi.phrase('dress',d.id,colOf(d.c),d.t));return}});
// renk adı (Magic Loop'un BOBO_COLOR_TABLE adları)
function mlColors(hexes){const M=window.BDS_MAGIC_LOOP,ok=c=>!M||M.BOBO_COLOR_TABLE.some(t=>t.en===c);return [...new Set(hexes.map(h=>(PAL.find(x=>x.c===h)||{}).en).filter(c=>c&&ok(c)))].slice(0,2)}
function tkRecord(){const M=window.BDS_MAGIC_LOOP;if(!M||!pid)return null;try{const cols=mlColors(Terzi.colors(TK.L));
  const pr=M.generateNaturalPraise({wordEn:'hero',wordTr:'kahraman',dominantColors:cols,age:age()});
  const rec={id:'pc_tailor_'+Date.now(),wordEn:'hero',wordTr:'kostümlü kahraman',dominantColors:cols,svgDataUrl:svgUrl(tkLookSvg(TK.L,{uid:'tml'})),createdAt:Date.now(),
    animType:'hop',motion:'hop',pivotX:200,pivotY:340,storyRole:'hero',praiseEn:pr.en,praiseTr:pr.tr,src:'tailor'};M.savePaintedCreation(pid,rec);return rec}catch(e){return null}}
$('tkDone').onclick=async()=>{if(!TK||TK.stage!=='dress')return;const b=$('tkDone');b.disabled=true;SFX.tap();
  try{const img=await svgJpeg(tkLookSvg(TK.L,{uid:'tkp',bg:1,hand:'hand_star_wand'}),600);TK.rec=tkRecord();TK.stage='done';P.tkN=(P.tkN||0)+1;save();dayDo('art');tkRender();
    finishArt('tailor',img,{tk:1,ml:TK.rec&&TK.rec.id},{live:TK.rec,after:()=>{const d=TK.L.out.dress;guide('What a beautiful costume! Let us go into a story!','Harika bir kostüm! Haydi bu kostümle masala girelim!')}})}
  catch(e){toast('Kaydedilemedi, bir daha dene')}finally{b.disabled=false}};
// kostümlü kahramanla masala gir (Masal Ağaç Evi)
function tkTale(){const t=taPick();if(!t){show('tales',{tab:1});return}openPtale(t.id,TK&&TK.rec?{hero:TK.rec}:{})}
RENDER.tailor=()=>{if(!TK)openTailor()};

// =============== Umi'nin Sihirli Garajı (sihirli-garaj.js) ===============
// 3 aşama: Yıka & Tamir Et (sünger → su, anahtar) → Modifiye Et & Boya → Mini Test Pisti (öğrenme kilitli engeller) → Bitti ✓
let GA=null;
const GA_COL=()=>PAL.filter(c=>(young()?['red','orange','yellow','green','blue','pink']:['red','orange','yellow','green','blue','purple','pink','black']).includes(c.en));
function openGarage(){GA={stage:'pick',car:null,tool:'sponge',said:'',spin:0};show('garage');gaRender()}
function gaSay(ph){if(!ph)return;GA.said=ph.en;const el=$('gaSay');if(el){el.innerHTML=`<b lang="en">${esc(ph.en)}</b><span>${esc(ph.tr)}</span>`;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}try{say(ph.en)}catch(e){}}
const gaSvg=o=>Garaj.svg(GA.car,Object.assign({uid:'gas',cls:'ga-svg',spin:GA.spin,label:'Senin aracın'},o||{}));
function gaStageUpd(){const st=$('gaStage');if(st)st.innerHTML=gaSvg()}
const gaSteps=()=>`<ol class="tk-steps" aria-label="Aşamalar">${[['wash','🧽','Yıka'],['mod','🎨','Süsle'],['track','🏁','Pist']].map(([k,ic,t],i)=>`<li class="${GA.stage===k?'on':''}${['wash','mod','track','done'].indexOf(GA.stage)>i?' ok':''}"><span aria-hidden="true">${ic}</span><b>${t}</b></li>`).join('')}</ol>`;
function gaRender(){const B=$('gaBody');if(!B||!GA)return;const y=young();$('gaDone').hidden=GA.stage!=='done';
  if(GA.stage==='pick'){B.innerHTML=`<p class="tk-lead">Garaja hangi araç gelsin? <span lang="en">Which car comes to the garage?</span></p><div class="ga-picks">${Garaj.VEH.map(v=>`<button class="ga-pk" data-gav="${v.id}" aria-label="${esc(v.tr)}">${gaPickPic(v)}<b>${esc(cap(v.tr))}</b></button>`).join('')}</div>`;return}
  if(GA.stage==='track'||GA.stage==='done'||GA.stage==='hung'){B.innerHTML=`${gaSteps()}<p class="tk-say" id="gaSay" aria-live="polite">${GA.said?`<b lang="en">${esc(GA.said)}</b>`:''}</p>${gaTrackHtml()}<div class="pt-gate ga-gate" id="gaGate" hidden></div>${GA.stage==='hung'?`<div class="tk-end"><button class="btn big" id="gaTerra"><span aria-hidden="true">🌿</span> Teraryumda gör</button><button class="btn" id="gaNew"><span aria-hidden="true">🚗</span> Yeni araç</button><button class="btn" id="gaPrint"><span aria-hidden="true">🖨️</span> Evde boya</button></div>`:''}`;gaTrackGo();return}
  const c=GA.car,dirty=Garaj.dirty(c),fx=Garaj.fixed(c);let tools='';
  if(GA.stage==='wash'){const st=gaStep(),C=Garaj.CARE,si=C.findIndex(k=>k.id===st),T=C[si];
    tools=ga05Strip(st)+`<ol class="ga-care" aria-label="Bakım adımları">${C.map((k,n)=>`<li class="${n<si||st==='done'?'ok':n===si?'now':''}" aria-label="${n<si||st==='done'?esc(k.tr)+' (bitti)':(n+1)+'. adım'}"><span aria-hidden="true">${n<si||st==='done'?k.ic:n===si?'👂':''}</span></li>`).join('')}</ol>`+
      (st==='done'?`<p class="tk-hint">Tertemiz, kupkuru ve sağlam!</p><button class="btn big tk-next" id="gaToMod">Süslemeye geç ▸</button>`:
      `<div class="tk-tools ga-keys" role="group" aria-label="Aletler">${GA.opts.map(k=>`<button class="tk-t${GA.key===k.id?' on':''}" data-gak="${k.id}" aria-label="${esc(cap(k.tr))}"><span aria-hidden="true">${k.ic}</span>${GA.key===k.id?`<b lang="en">${esc(k.en)}</b>`:''}</button>`).join('')}</div>
      <button class="tk-again" id="gaAsk" aria-label="Umi ne istedi? Bir daha dinle"><span aria-hidden="true">${uiIc('sound')||'🔊'}</span></button>
      <p class="tk-hint">${GA.key?(st==='sponge'?(y?'Çamura dokun!':'Süngerle çamuru ovala!'):st==='water'?'Köpüklere dokun, durula!':st==='towel'?'Damlaları sil, kurula!':'Gevşek tekerleğe dokun, sık!'):'Umi hangi aleti istiyor? Dinle ve bul!'}</p>`)}
  else{tools=`<div class="tk-row tk-cols" role="group" aria-label="Gövde rengi">${GA_COL().map(k=>`<button class="tk-col${c.c===k.c?' sel':''}" data-gac="${k.en}" style="--c:${k.c}" aria-label="${esc(k.tr)}"></button>`).join('')}</div>
     <div class="tk-row" role="group" aria-label="Doku">${TK_TEX().map(t=>`<button class="tk-c tk-tx${c.t===t.id?' sel':''}" data-gax="${t.id}" aria-label="${esc(t.tr)}" aria-pressed="${c.t===t.id}"><span class="tk-sw" aria-hidden="true">${tkSwatch(t.id,c.c)}</span><b>${esc(t.tr)}</b></button>`).join('')}</div>
     <div class="tk-row" role="group" aria-label="Parçalar">${Garaj.MODS.filter(m=>!y||m.y).map(m=>`<button class="tk-c${c.mods[m.id]?' sel':''}" data-gam="${m.id}" aria-pressed="${!!c.mods[m.id]}" aria-label="${esc(m.tr)}"><span aria-hidden="true">${m.ic}</span><b>${esc(m.tr)}</b></button>`).join('')}</div>
     <div class="tk-row" role="group" aria-label="Damgalar">${Garaj.STAMPS.map(s=>`<button class="tk-c${GA.stamp===s.id?' sel':''}" data-gas="${s.id}" aria-label="${s.id==='star'?'Yıldız damgası':'Alev damgası'}"><span aria-hidden="true">${s.ic}</span><b>${s.id==='star'?'Yıldız':'Alev'}</b></button>`).join('')}</div>
     <button class="btn big tk-next" id="gaToTrack">Piste çık 🏁</button>`}
  B.innerHTML=`${gaSteps()}<div class="tk-wrap"><div class="ga-stage${GA.stage==='wash'?' rub t-'+GA.tool:''}${GA.stamp?' stamping':''}" id="gaStage">${gaSvg()}</div><div class="tk-side"><p class="tk-say" id="gaSay" aria-live="polite">${GA.said?`<b lang="en">${esc(GA.said)}</b>`:''}</p>${tools}</div></div>`;
  gaRub()}
// ekran noktası → araç gövdesi koordinatı
function gaPt(e){const sv=$('gaStage').querySelector('svg');let x,y;const M=sv.getScreenCTM&&sv.getScreenCTM();if(M&&sv.createSVGPoint){const q=sv.createSVGPoint();q.x=e.clientX;q.y=e.clientY;const r=q.matrixTransform(M.inverse());x=r.x;y=r.y}else{const r=sv.getBoundingClientRect();x=(e.clientX-r.left)/r.width*400-30;y=(e.clientY-r.top)/r.height*210}return [x,y-Garaj.bodyDy(GA.car)]}
function gaRub(){const st=$('gaStage');if(!st)return;let down=false;
  const hit=e=>{const c=GA.car;if(GA.stage!=='wash')return;const st=Garaj.step(c);if(GA.key!==st)return;const [x,y]=gaPt(e);gaApply(st,x,y)};
  st.onpointerdown=e=>{e.preventDefault();down=true;try{st.setPointerCapture(e.pointerId)}catch(_){}
    if(GA.stage==='wash'&&Garaj.step(GA.car)==='wrench'){if(GA.key==='wrench')gaTurn();else gaAskNow();return}
    if(GA.stage==='mod'&&GA.stamp){const [x,y]=gaPt(e);gaStamp(x,y);return}hit(e)};
  st.onpointermove=e=>{if(down&&GA.stage==='wash')hit(e)};st.onpointerup=st.onpointercancel=()=>{down=false}}
function gaTurn(){const c=GA.car;if(!Garaj.turn(c))return;GA.spin+=120;SFX.tap();
  const w=$('gaStage').querySelector('.ga-wheel.loose');if(w){w.style.transition='transform .35s';const t=w.getAttribute('transform').replace(/rotate\([^)]*\)/,`rotate(${GA.spin+18})`);w.setAttribute('transform',t)}
  if(Garaj.fixed(c)){setTimeout(()=>{SFX.ok();gaSay(Garaj.LINES.fixed);gaRender()},380)}else gaSay(Garaj.LINES.turn)}
// ---- bakım zinciri (Sprint 1): köpürt → durula → kurula → tamir; her adımın aleti İngilizce adıyla bulunur (kelime = anahtar) ----
// sıradaki adım; yeni adıma geçilince seçenekler bir kez karıştırılır ve Umi aleti İngilizce sorar
function gaStep(){const c=GA.car;let st=Garaj.step(c);if(st==='towel'&&!c.soaked){Garaj.soak(c,{young:young()});st=Garaj.step(c)}
  if(st!==GA.st){GA.st=st;GA.key=null;GA.opts=st==='done'?[]:Garaj.choices(st,{young:young()});if(st!=='done')setTimeout(gaAskNow,GA.said?900:250)}return st}
function gaAskNow(){if(!GA||GA.stage!=='wash'||GA.key)return;const T=Garaj.CARE.find(k=>k.id===GA.st);if(T)gaSay(T.ask)}
// sahnede bir noktaya alet uygula (x,y araç koordinatı; null → sıradaki ilk leke/damla)
function gaApply(st,x,y){const c=GA.car,L=Garaj.LINES;if(x==null){const q=st==='towel'?(c.drops||[]).find(d=>d.s==='wet'):c.mud.find(m=>m.s===(st==='sponge'?'mud':'foam'));if(!q)return;x=q.x;y=q.y}
  if(st==='sponge'||st==='water'){const m=Garaj.rub(c,st,x,y);if(!m)return;gaStageUpd();if(m.s==='foam'){SFX.pop();if(GA.said!==L.scrub.en)gaSay(L.scrub)}else{SFX.ok();if(GA.said!==L.rinse.en)gaSay(L.rinse)}}
  else if(st==='towel'){if(!Garaj.dry(c,x,y))return;gaStageUpd();SFX.tap();if(GA.said!==L.dry.en)gaSay(L.dry)}else return;
  const nx=Garaj.step(c);if(nx!==st){clearTimeout(GA.nt);GA.nt=setTimeout(()=>{if(!GA||GA.stage!=='wash')return;if(nx==='towel'&&!c.soaked){Garaj.soak(c,{young:young()});gaSay(L.wet)}else if(nx==='wrench')gaSay(L.dried);gaRender()},500)}}
function gaStamp(x,y){const c=GA.car;c.stamps.push({k:GA.stamp,x:Math.max(60,Math.min(300,x)),y:Math.max(70,Math.min(140,y))});if(c.stamps.length>8)c.stamps.shift();SFX.pop();gaStageUpd();gaSay(Garaj.STAMPS.find(s=>s.id===GA.stamp))}
$('gaBody').addEventListener('click',e=>{if(!GA)return;const b=e.target.closest('button');if(!b||b.disabled)return;const c=GA.car;
  if(b.id==='gaTerra'){SFX.tap();gaToTerra();return}if(b.id==='gaPrint'){SFX.tap();gaPrint();return}if(b.id==='gaNew'){SFX.tap();openGarage();return}
  if(b.dataset.gav){SFX.tap();GA.car=Garaj.newCar(b.dataset.gav,{young:young()});GA.stage='wash';GA.tool='sponge';GA.said='';GA.st=null;GA.key=null;gaRender();gaSay(Garaj.LINES.wash);return}
  if(b.id==='gaAsk'){SFX.tap();const T=Garaj.CARE.find(k=>k.id===GA.st);if(T)guide(T.ask.en,T.ask.tr);return}
  if(b.dataset.gak){const k=b.dataset.gak,st=Garaj.step(c),T=Garaj.CARE.find(x=>x.id===st);if(!T)return;
    if(k!==st){SFX.tap();b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');gaSay(Garaj.LINES.nope);setTimeout(()=>{if(GA&&!GA.key)guide(T.ask.en,T.ask.tr)},900);return}
    if(GA.key===k){if(k==='wrench'){gaTurn();return}if(young())gaApply(k,null,null);return}  // 3–4 yaş: alete yeniden dokunmak sıradaki lekeyi temizler
    GA.key=k;GA.tool=k;SFX.ok();gaRender();gaSay(T.got);try{heard(T.en,T.tr,'garage')}catch(e){}return}
  if(b.id==='gaToMod'){SFX.tap();GA.stage='mod';gaRender();guide('Now make it cool! Pick a colour and big wheels!','Şimdi süsle! Renk seç, dev tekerlek tak!');return}
  if(b.dataset.gac){const k=PAL.find(x=>x.en===b.dataset.gac);c.c=k.c;SFX.tap();gaRender();gaSay(Garaj.colorPhrase(c,k));return}
  if(b.dataset.gax){c.t=b.dataset.gax;SFX.ok();gaRender();gaSay(Garaj.colorPhrase(c,PAL.find(x=>x.c===c.c)||{en:'',tr:''}));return}
  if(b.dataset.gam){const m=Garaj.MODS.find(x=>x.id===b.dataset.gam);c.mods[m.id]=!c.mods[m.id];SFX.tap();gaRender();if(c.mods[m.id])gaSay({en:m.en,tr:m.say});return}
  if(b.dataset.gas){if(young()){GA.stamp=b.dataset.gas;gaStamp(100+Math.random()*180,90+Math.random()*40);GA.stamp=null;gaRender();return}GA.stamp=GA.stamp===b.dataset.gas?null:b.dataset.gas;SFX.tap();gaRender();if(GA.stamp)toast('Aracın üstüne dokun, damga bas!');return}
  if(b.id==='gaToTrack'){SFX.tap();GA.stage='track';GA.stamp=null;GA.ti=0;GA.pos=4;gaRender();return}});
// test pisti: tepeler + köprü; araç kendiliğinden ilerler, engelde durur (süre yok)
function gaTrackHtml(){const T=Garaj.track(young()?2:3);GA.T=T;return `<div class="ga-track${window.BDS_GARAGE_PACK05?' ga-track05':''}" id="gaTrack">${ga05Track()}<svg class="ga-hill" viewBox="0 0 960 220" preserveAspectRatio="none" aria-hidden="true"><rect width="960" height="220" fill="#bbdefb"/><path d="${T.hill}" fill="#9ccc65" stroke="#1d2a6b" stroke-width="4"/>
  <rect x="${T.bridge.x}" y="150" width="${T.bridge.w}" height="70" fill="#4fc3f7"/><path d="M${T.bridge.x-10} 150 H${T.bridge.x+T.bridge.w+10}" stroke="#8d6e63" stroke-width="12"/><path d="M${T.bridge.x} 150 q${T.bridge.w/2} -40 ${T.bridge.w} 0" fill="none" stroke="#8d6e63" stroke-width="6"/>
  <path d="M930 60v90" stroke="#1d2a6b" stroke-width="5"/><path d="M930 60h-40v24h40" fill="#fff" stroke="#1d2a6b" stroke-width="4"/><path d="M890 60h10v12h-10zM910 60h10v12h-10zM900 72h10v12h-10zM920 72h10v12h-10z" fill="#1d2a6b"/></svg>
  ${T.stops.map((s,i)=>`<span class="ga-stop${i<GA.ti?' open':''}" style="left:${s}%" aria-hidden="true">${i<GA.ti?'✓':'🚧'}</span>`).join('')}
  <div class="ga-runner" id="gaRun" style="left:${GA.pos}%"><span class="ga-bobo" aria-hidden="true">${boboHtml()}</span>${ga05On(GA.car.type)?ga05Svg(GA.car.type,{car:GA.car,washStage:'clean',uid:'gar',cls:'ga-mini'}):Garaj.svg(GA.car,{uid:'gar',noMud:1,cls:'ga-mini'})}</div></div>`}
function gaTrackGo(){const r=$('gaRun');if(!r||!GA)return;if(GA.stage==='done'||GA.stage==='hung'){r.style.left='calc(100% - 130px)';{const yb=ga05Bottom(92);if(yb)r.style.bottom=yb}r.classList.add('ga-win');return}const T=GA.T,i=GA.ti;
  if(i===0&&GA.pos<5)gaSay(Garaj.LINES.go);const to=i<T.stops.length?T.stops[i]-8:88;
  requestAnimationFrame(()=>{r.style.transition=reducedMotion()?'none':'left 1.6s ease-in-out, bottom 1.6s ease-in-out';r.style.left=i<T.stops.length?`max(0px,calc(${T.stops[i]}% - 128px))`:'calc(100% - 130px)';
    {const yb=ga05Bottom(i<T.stops.length?Math.max(4,T.stops[i]-6):92);if(yb)r.style.bottom=yb}});GA.pos=to;SFX.tap();
  clearTimeout(GA.tt);GA.tt=setTimeout(()=>{if(!GA||scr!=='garage')return;if(i>=T.stops.length){gaFinish();return}
    const G=gatePlan({kind:i%2?'river':'road',young:young(),n:young()?2:3});GA.G=G;const gh=$('gaGate');gh.hidden=false;
    gateMount(gh,G,{onMiss:x=>{const a=G.opts.find(z=>z.ok);missed(a.p.id)},onDone:r2=>{wordHit(r2.p.id,r2.wrong>0);GA.ti++;gh.hidden=true;gh.innerHTML='';const st=$('gaTrack').querySelectorAll('.ga-stop')[i];if(st){st.classList.add('open');st.textContent='✓'}gaTrackGo()}})},reducedMotion()?200:1700)}
function gaFinish(){GA.stage='done';SFX.win&&SFX.win();gaSay(Garaj.LINES.finish);{const a=document.querySelector('#gaTrack [data-trk="track_finish_arch"]');if(a){a.classList.add('ga05-win');ga05Confetti()}}$('gaDone').hidden=false;const r=$('gaRun');if(r)r.classList.add('ga-win');try{giveStar(1)}catch(e){}}
$('gaDone').onclick=async()=>{if(!GA||GA.stage!=='done')return;const b=$('gaDone');b.disabled=true;SFX.tap();
  try{const inner=Garaj.svg(GA.car,{uid:'gap',noMud:1}).replace('<svg ','<svg x="10" y="120" width="400" height="210" ');const sv=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 420"><rect width="420" height="420" fill="#e3f2fd"/><circle cx="350" cy="70" r="34" fill="#ffd54f"/><path d="M0 318 H420 V420 H0Z" fill="#9ccc65"/>${inner}</svg>`;
    const img=await svgJpeg(sv,600);P.gaN=(P.gaN||0)+1;save();dayDo('art');$('gaDone').hidden=true;GA.stage='hung';gaRender();
    GA.rec=gaRecord();GA.gnT=finishArt('garage',img,{ga:1,ml:GA.rec&&GA.rec.id},{live:GA.rec,after:()=>guide('Your car is on the art wall!','Aracın Sanat Duvarı\'nda!')})}
  catch(e){toast('Kaydedilemedi, bir daha dene')}finally{b.disabled=false}};
function gaRecord(){const M=window.BDS_MAGIC_LOOP;if(!M||!pid||!GA||!GA.car)return null;try{const V=Garaj.vehOf(GA.car),cols=mlColors([GA.car.c]);
    const pr=M.generateNaturalPraise({wordEn:V.en,wordTr:V.tr,dominantColors:cols,age:age()});const rec={id:'pc_garage_'+Date.now(),wordEn:V.en,wordTr:V.tr,dominantColors:cols,svgDataUrl:svgUrl(Garaj.svg(GA.car,{uid:'gml',noMud:1})),createdAt:Date.now(),animType:'hop',motion:'hop',pivotX:200,pivotY:340,storyRole:'companion',praiseEn:pr.en,praiseTr:pr.tr,src:'garage'};
    M.savePaintedCreation(pid,rec);return rec}catch(e){return null}}
// araç Bitti'de zaten teraryuma girdi; düğme yalnızca oraya götürür (eski kayıtsız durumda kaydeder)
function gaToTerra(){if(GA&&GA.car&&!GA.rec){GA.rec=gaRecord();if(GA.rec&&GA.gnT){const g=gnL(),x=g.find(z=>z.t===GA.gnT);if(x){x.ml=GA.rec.id;gnS(g)}}}show('terra')}
RENDER.garage=()=>{if(!GA)openGarage()};
// Bitti sonrası kartlar: tailor/garage
function tkgaNext(k){if(k==='tailor'){openTailor();return true}if(k==='herotale'){tkTale();return true}if(k==='garage'){openGarage();return true}if(k==='terra'){gaToTerra();return true}return false}

GDEF.garage={cat:'ing',tr:'Sihirli Garaj',en:'Magic Garage',ic:'firetruck',nw:1,scr:1,d:'Yıka, tamir et, süsle ve piste çık'};GAMES.garage=()=>{run=null;runBar();openGarage()};
// kasaba haritası kısayolları: Atölye yanında Terzi, Oyun Meydanı yanında Garaj (yeni bina çizilmez, küçük tabela)
$('wMap').addEventListener('click',e=>{const b=e.target.closest('#wmTailor,#wmGarage');if(!b)return;e.stopImmediatePropagation();SFX.tap();
  if(b.id==='wmTailor'){try{guide('The story tailor and salon','Masal Terzisi ve Kuaför')}catch(x){}openTailor()}else{try{guide("Umi's magic garage","Umi'nin Sihirli Garajı")}catch(x){}openGarage()}},true);

// ---- Ressam Umi (drop-01 bobo.painter_wave): stüdyo görseli varsa o, yoksa kodla çizilmiş bereli Umi; dokunma noktaları kelime söyler ----
function painterCode(){const B=window.BDS_BOBO_CHARACTER;if(!B)return boboHtml('proud_clap');
  const sv=B.renderBoboSvg({pose:'proud_clap',accessory:'artist_beret',uid:'bpw'+(++boboUid),className:'bobo2'});
  const brush='<g class="bp-brush" transform="translate(150 196) rotate(-28)"><rect x="-6" y="-4" width="12" height="62" rx="6" fill="#a1683a" stroke="#1d2a6b" stroke-width="3"/><rect x="-8" y="-18" width="16" height="16" rx="3" fill="#cfd8dc" stroke="#1d2a6b" stroke-width="3"/><path d="M-8 -18 Q0 -46 8 -18Z" fill="#e53935" stroke="#1d2a6b" stroke-width="3"/></g>';
  return sv.replace(/<\/svg>\s*$/,brush+'</svg>')}
const PAINTER_SP=[{id:'beret',xPercent:45,yPercent:24,wordEn:'beret',wordTr:'bere'},{id:'paintbrush',xPercent:51,yPercent:63,wordEn:'paintbrush',wordTr:'fırça'}];
const vkSp=h=>h&&{id:h.id,xPercent:h.xPercent!=null?h.xPercent:h.x,yPercent:h.yPercent!=null?h.yPercent:h.y,wordEn:h.wordEn||h.en,wordTr:h.wordTr||h.tr};
function renderPainter(){const el=$('atPainter');if(!el)return;const V=window.Varlik,k='bobo/painter_wave';
  const sp=(V&&V.spots(k).length?V.spots(k):PAINTER_SP).map(vkSp).filter(h=>h&&h.wordEn&&h.xPercent>=0&&h.xPercent<=100&&h.yPercent>=0&&h.yPercent<=100).slice(0,4);
  const pic=V?V.img(k,{cls:'bp-img',alt:'',yedek:painterCode}):painterCode();
  el.innerHTML=`<div class="bp-pic" data-studio="${V&&V.has(k)?1:0}">${pic}${sp.map(h=>`<button class="bp-spot" data-bpw="${esc(h.id)}" style="left:${h.xPercent}%;top:${h.yPercent}%" aria-label="${esc(h.wordTr)} · ${esc(h.wordEn)}"><span aria-hidden="true">✨</span></button>`).join('')}</div><div class="bp-txt"><b>Ressam Umi</b><span>Bereye ve fırçaya dokun, Umi İngilizcesini söylesin.</span></div>`;
  el.querySelectorAll('[data-bpw]').forEach(b=>b.onclick=()=>{const h=sp.find(x=>x.id===b.dataset.bpw);if(!h)return;SFX.tap();b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');guide(cap(h.wordEn)+'!',cap(h.wordTr)+'!');heard(h.wordEn,h.wordTr,'painter',[h.id])})}

// ---- Garaj · stüdyo görselleri (drop-01): itfaiye seçim kartı, evde boyama sayfası ----
function gaPickPic(v){const code=()=>ga05On(v.id)?ga05Svg(v.id,{washStage:'clean',uid:'gp'+v.id}):Garaj.svg(Garaj.newCar(v.id,{seed:3}),{uid:'gp'+v.id,noMud:1});const V=window.Varlik;
  return v.id==='firetruck'&&V&&V.has('garage/firetruck_hero_svg')?V.img('garage/firetruck_hero_svg',{cls:'ga-hero',alt:'',yedek:code}):code()}
// çocuğun kendi aracının çizgi hali (dolgular beyaz); itfaiyede stüdyo çizgi şablonu varsa o
function gaLineSvg(car){return Garaj.svg(car,{uid:'gln',noMud:1}).replace(/fill="(?!none)[^"]*"/g,'fill="#fff"').replace(/fill-opacity="[^"]*"/g,'')}
function gaPrint(){if(!GA||!GA.car)return;const car=GA.car,V=Garaj.vehOf(car),W=window.Varlik,k='garage/firetruck_lineart',st=car.type==='firetruck'&&W&&W.has(k);
  const title=`${cap(V.en)} · ${cap(V.tr)}`;let body,html;
  if(st){const u=W.url(k);body=()=>`<image x="70" y="220" width="1100" height="1100" preserveAspectRatio="xMidYMid meet" href="${esc(u)}" xlink:href="${esc(u)}"/>`;html=`<div class="one"><h1 style="font-size:48px;margin:20px 0">${esc(title)}</h1><img src="${esc(u)}" style="max-width:100%;max-height:85vh"></div>`}
  else{const ln=gaLineSvg(car);body=()=>ln.replace(/^<svg/,'<svg x="70" y="360" width="1100" height="660"').replace(/ role="img" aria-label="[^"]*"/,'');html=`<div class="one"><h1 style="font-size:48px;margin:20px 0">${esc(title)}</h1>${ln}</div>`}
  withGate('print','Boyama sayfasını yazdırmak ya da paylaşmak için lütfen bir ebeveyn onaylasın.',()=>outOpen({title:'Evde boya',name:`garaj-${car.type}.png`,text:title,svg:a4Svg(title,body),html}))}

// ---- Teraryum kasaba öğeleri (drop-01 terrarium.elements_3x2): kodla çizilir, stüdyo hücresi gelirse o görünür; dokununca kelime ----
const TER_DEC=[
 {id:'mushroom_cottage',en:'mushroom house',tr:'mantar ev',b:[22,196,84,84],d:`<path d="M30 236 Q64 186 98 236Z" fill="#e8574c" stroke="#3D322C" stroke-width="3"/><circle cx="50" cy="222" r="6" fill="#fff"/><circle cx="72" cy="212" r="5" fill="#fff"/><circle cx="86" cy="228" r="4" fill="#fff"/><rect x="44" y="236" width="40" height="40" rx="8" fill="#fff3e0" stroke="#3D322C" stroke-width="3"/><path d="M58 276 V258 a6 6 0 0 1 12 0 V276" fill="#a1683a" stroke="#3D322C" stroke-width="2.5"/><circle cx="76" cy="250" r="4" fill="#90caf9" stroke="#3D322C" stroke-width="2"/>`},
 {id:'apple_tree',en:'apple tree',tr:'elma ağacı',b:[352,150,96,116],d:`<rect x="392" y="214" width="16" height="50" rx="5" fill="#8C5E3C" stroke="#3D322C" stroke-width="3"/><circle cx="400" cy="192" r="40" fill="#7fb685" stroke="#3D322C" stroke-width="3"/><circle cx="384" cy="184" r="6" fill="#e53935" stroke="#3D322C" stroke-width="2"/><circle cx="412" cy="176" r="6" fill="#e53935" stroke="#3D322C" stroke-width="2"/><circle cx="404" cy="206" r="6" fill="#e53935" stroke="#3D322C" stroke-width="2"/>`},
 {id:'rainbow_cloud',en:'rainbow cloud',tr:'gökkuşağı bulutu',b:[420,150,110,90],d:`${['#F07468','#F8C957','#7FB685','#68B5E8','#A68CE0'].map((c,i)=>`<path d="M${434+i*6} 228 A${42-i*6} ${42-i*6} 0 0 1 ${518-i*6} 228" fill="none" stroke="${c}" stroke-width="6"/>`).join('')}<path d="M424 236 a14 14 0 0 1 16 -18 a18 18 0 0 1 32 4 a12 12 0 0 1 8 18 Z" fill="#fff" stroke="#3D322C" stroke-width="2.6"/><path d="M490 236 a12 12 0 0 1 14 -14 a14 14 0 0 1 24 6 a10 10 0 0 1 2 8 Z" fill="#fff" stroke="#3D322C" stroke-width="2.6"/>`},
 {id:'wildflowers',en:'wildflowers',tr:'kır çiçekleri',b:[722,430,74,62],d:`${[[736,462,'#E77AA4'],[756,450,'#F8C957'],[776,466,'#A68CE0'],[748,478,'#68B5E8']].map(([x,y,c])=>`<path d="M${x} ${y+6} V492" stroke="#589361" stroke-width="3"/>${[0,72,144,216,288].map(a=>`<circle cx="${(x+Math.cos(a*Math.PI/180)*6).toFixed(1)}" cy="${(y+Math.sin(a*Math.PI/180)*6).toFixed(1)}" r="5" fill="${c}" stroke="#3D322C" stroke-width="1.6"/>`).join('')}<circle cx="${x}" cy="${y}" r="3.5" fill="#fff59d"/>`).join('')}`},
 {id:'pond',en:'pond',tr:'gölet',b:[402,358,286,124],d:`<ellipse cx="545" cy="419" rx="140" ry="60" fill="#000" fill-opacity="0"/>`,hit:1}];
// 3–4 yaşta dokunma alanı: tablette ≈96px (sahne biriminde 116); telefonda sahne küçülür, alan en az ≈60px olacak kadar büyür (en çok 150)
let TER_HIT=116;
function terHitFor(sv){const w=sv&&sv.getBoundingClientRect?sv.getBoundingClientRect().width:0;TER_HIT=w>0?Math.round(Math.min(150,Math.max(116,100/(w/800)))):116;return TER_HIT}
function terDecWords(){const V=window.Varlik,W={};['terrarium/elements_3x2','terrarium/night_garden_3x2'].forEach(k=>(V?V.spots(k):[]).map(vkSp).forEach(h=>{if(h&&h.id&&h.wordEn)W[h.id]=h}));return W}
// gece bahçesi (drop-02 terrarium.night_garden_3x2): akşam sakin saatte gündüz süsleri aynı yerde gece karşılıklarına döner

function terNight(){const V=window.Varlik;return !!(V&&isCalm()&&['sleeping_owl','star_lantern','firefly_jar','moonflowers'].every(id=>V.has('terrarium/'+id)))}
function terDecor(sv){if(!sv||sv.querySelector('#terrarium-decor-layer'))return;terHitFor(sv);const cr=sv.querySelector('#terrarium-creatures-layer');if(!cr)return;const V=window.Varlik,W=terDecWords();
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('id','terrarium-decor-layer');
  const nt=terNight();if(nt){g.setAttribute('data-night','1');if(!sv.classList.contains('ter-v2'))terNightSky(sv)}
  g.innerHTML=TER_DEC.map(d0=>{const d=nt&&TER_NIGHT[d0.id]?Object.assign({},d0,{id:TER_NIGHT[d0.id]}):d0,w=W[d.id]||d,k='terrarium/'+d.id,st=!d.hit&&V&&V.has(k);const [x,y,bw,bh]=d.b;
    const q=young()?Math.max(0,(TER_HIT-Math.min(bw,bh))/2):0;
    return `<g class="ter-dec" data-dec="${d.id}" data-en="${esc(w.wordEn||d.en)}" data-tr="${esc(w.wordTr||d.tr)}" role="button" tabindex="0" aria-label="${esc(w.wordTr||d.tr)}"${st?' data-studio="1"':''}><rect class="ter-hit" x="${x-q}" y="${y-q}" width="${bw+2*q}" height="${bh+2*q}" fill="#000" fill-opacity="0"/>${st?V.svgImage(k,{x,y,w:bw,h:bh}):d.d}</g>`}).join('');
  cr.parentNode.insertBefore(g,cr)}
function terDecSay(el){SFX.pop();guide(cap(el.dataset.en)+'!',cap(el.dataset.tr)+'!');heard(el.dataset.en,el.dataset.tr,'terra',[el.dataset.dec]);el.classList.remove('ter-pop');void el.getBoundingClientRect();el.classList.add('ter-pop');setTimeout(()=>el.classList.remove('ter-pop'),700)}

// 3–4 yaşta yazıya dayalı gezinme yok: düğme simge + yazı taşır, html.quiet yazıyı gizler, simge büyür
function qBtn(ic,tx){return `<span class="qic" aria-hidden="true">${ic}</span><span class="qtx">${esc(tx)}</span>`}

// ---- Duyulan kelimeler (Sprint 2): dokunup duyulan her kelime tek yoldan deftere işlenir ----
// Resimli sözlükte karşılığı olan kelime: aralıklı tekrara "görüldü" olarak girer, günün kelimelerine (veli raporu) eklenir,
// 48 saat içinde oyun turunda öncelikli çıkar. Karşılığı yoksa (fener, bere…) "masallarda duyduğu kelimeler" listesine yazılır.
const HEARD_MAX=60;
// adaylar: verilen İngilizce kelime, sonra kimliğin tamamı, sonra kimliğin parçaları (sondan başa: sea_star → star)
function wordCand(en,alt){const out=[en];(alt||[]).forEach(a=>{if(!a)return;const t=String(a).toLowerCase().split(/[_\s-]+/).filter(Boolean);out.push(t.join(' '));t.slice().reverse().forEach(x=>out.push(x))});return out}
function wordRes(c){for(const w of c){if(!w)continue;const x=String(w).toLowerCase().replace(/_/g,' ').replace(/[!.?]/g,'').trim();if(!x)continue;
  const p=PICS.find(q=>q.en===x||q.id===x)||(x.endsWith('s')&&PICS.find(q=>q.en===x.slice(0,-1)))||null;if(p)return p}return null}
function heard(en,tr,src,alt){try{if(!P||!(en||(alt&&alt.length)))return null;const now=Date.now(),p=wordRes(wordCand(en,alt));
  if(p){srsSeen(p.id);const d=day();if(!d.words.includes(p.id))d.words.push(p.id);P.heardT=P.heardT||{};P.heardT[p.id]=now;
    const ids=Object.keys(P.heardT);if(ids.length>HEARD_MAX)ids.sort((a,b)=>P.heardT[a]-P.heardT[b]).slice(0,ids.length-HEARD_MAX).forEach(k=>delete P.heardT[k])}
  else{if(!en)return null;const k=String(en).toLowerCase().replace(/_/g,' ').trim();if(!k)return null;P.heardX=P.heardX||{};const r=P.heardX[k]||{en:k,n:0};r.n++;r.t=now;r.src=src;if(tr)r.tr=tr;P.heardX[k]=r;
    const ks=Object.keys(P.heardX);if(ks.length>HEARD_MAX)ks.sort((a,b)=>P.heardX[a].t-P.heardX[b].t).slice(0,ks.length-HEARD_MAX).forEach(x=>delete P.heardX[x])}
  save();return p?p.id:null}catch(e){return null}}
// son 7 günde duyulan, sözlükte resmi olmayan kelimeler (veli raporu için)
function heardWeek(){const from=Date.now()-7*864e5;return Object.values((P&&P.heardX)||{}).filter(r=>r.t>=from).sort((a,b)=>b.n-a.n||b.t-a.t)}

const HEARD_SRC={tale:'masal',painter:'atölye',terra:'teraryum',tailor:'terzi'};
function renderHeard(){const el=$('pHeard');if(!el||!P)return;const L=heardWeek().slice(0,12);el.hidden=!L.length;if(!L.length){el.innerHTML='';return}
  el.innerHTML=`<h3>Masallarda ve oyunda duyduğu kelimeler</h3><p class="small" style="margin:0 0 8px">Resimli sözlükte henüz olmayan, dokunup dinlediği kelimeler. Evde bir kez birlikte söyleyebilirsiniz.</p><ul class="hw-l">${L.map(r=>`<li><b lang="en">${esc(r.en)}</b>${r.tr?` <span>${esc(r.tr)}</span>`:''} <small>${esc(HEARD_SRC[r.src]||'')}${r.n>1?` · ${r.n} kez`:''}</small></li>`).join('')}</ul>`}

// boyama Bitti paneli: eser teraryumda canlandı kartı (Sprint 2); 3–4 yaşta tek seçenek "Masala götür"
function dLiveShow(ml){const L=$('dLive');if(!L)return;L.hidden=!ml;if(!ml)return;const im=$('dLiveImg'),a=['fly','float','swim','sway','hop'].includes(ml.animType)?ml.animType:'hop';
  im.src=ml.svgDataUrl;im.className='cr-anim cr-'+a;dLive.cur=ml;const y=young();$('dLiveGo').classList.toggle('one',y);$('dTerra').hidden=y}
function dLive(){}
$('dTale').onclick=()=>{const ml=dLive.cur||(pic&&mlLoad().find(c=>c.picId===pic.id));SFX.tap();$('done').classList.remove('on');if(ml)liveTale(ml);else show('tales',{tab:1})};

// ---- Masaldan dönüş hatırası (Sprint 2 · adım 3): kahraman, masalda dokunulan bir kelimenin resmini teraryuma getirir ----
// Seçim: masalda en son dokunulan sözlük kelimesi; hiç dokunulmadıysa masalın ilk eşleşen dokunma noktası.
function ptGiftPick(s){const got=(PT.got||[]).filter(id=>byId(id));if(got.length)return byId(got[got.length-1]);
  const t=s.tale;for(const h of (t.hotspots||[])){const q=wordRes(wordCand(h.wordEn,[h.id]));if(q)return q}return byId('star')}
function ptGift(){try{const s=PT.s,h=s&&s.heroCreation,M=window.BDS_MAGIC_LOOP;if(!h||!h.id||!M||!pid)return '';const rec=mlLoad().find(c=>c.id===h.id);if(!rec)return '';
  const q=ptGiftPick(s);if(!q)return '';rec.gift={id:q.id,en:q.en,tr:q.tr,tale:s.tale.titleTr,t:Date.now()};M.savePaintedCreation(pid,rec);
  const nm=rec.wordTr||'Kahramanın';setTimeout(()=>guide(`Your ${rec.wordEn||'friend'} brought a ${q.en} home!`,`${cap(nm)} masaldan ${q.tr} getirdi! Teraryumda seni bekliyor.`),1800);
  return `<div class="pt-gift"><span class="pt-gift-i" data-ic="${q.id}" aria-hidden="true">${svgOf(q)}</span><div><b>${esc(cap(nm))} masaldan <span lang="en">${esc(q.en)}</span> getirdi!</b><small>Teraryumda yanında duruyor.</small></div><button class="btn sm" data-go="terra" aria-label="Teraryumda gör"><span aria-hidden="true">🌿</span> Gör</button></div>`}catch(e){return ''}}
function terGifts(L,pl){try{const gs=pl.map(({creation:c,slot},i)=>{const q=c.gift&&byId(c.gift.id);if(!q)return '';const z=Math.round(400*slot.scale),w=Math.round(z*.42);
    return `<g class="ter-gift" data-i="${i}" data-ic="${q.id}" aria-hidden="true">${svgOf(q).replace(/^<svg/,`<svg x="${Math.round(slot.x+z*.18)}" y="${Math.round(slot.y-z*.62)}" width="${w}" height="${w}"`).replace(/ role="img" aria-label="[^"]*"/,'')}</g>`}).join('');
  if(!gs)return;L.insertAdjacentHTML('beforeend',gs);L.querySelectorAll('.ter-gift').forEach(g=>paintWith(g,defaultFill(byId(g.dataset.ic)||PICS[0])))}catch(e){}}
function terGiftSay(c){const q=c.gift&&byId(c.gift.id);if(!q)return false;guide(`Your ${c.wordEn} found a ${q.en} in the story!`,`${cap(c.wordTr||'Eserin')} masaldan ${q.tr} getirdi!`);heard(q.en,q.tr,'terra',[q.id]);terSayShow(q);return true}

// ---- Söyle halkası (Sprint 3 · adım 1): hatıra kelimesini çocuk da söyler ----
// Mikrofon açıksa mevcut sesletim denetimi (yıldız), değilse "birlikte söyleyelim" yankısı. Başarısızlık yok: her deneme övülür.
const SAID_MAX=60;
function said(id,st){try{if(!P||!id)return;P.saidT=P.saidT||{};const o=P.saidT[id]||{n:0,st:0};o.n++;o.t=Date.now();o.st=Math.max(o.st||0,st||0);P.saidT[id]=o;
  const ks=Object.keys(P.saidT);if(ks.length>SAID_MAX)ks.sort((a,b)=>P.saidT[a].t-P.saidT[b].t).slice(0,ks.length-SAID_MAX).forEach(k=>delete P.saidT[k]);save()}catch(e){}}
function terSayShow(q){const B=$('terSay');if(!B||!q)return;const mic=canMic();terSayShow.q=q;B.hidden=false;
  B.innerHTML=`<span class="ts-pic" data-ic="${q.id}" aria-hidden="true">${svgOf(q)}</span><div class="ts-t"><b lang="en">${esc(cap(q.en))}</b><small>Sen de söyle!</small><div class="ts-out" id="tsOut" aria-live="polite"></div></div>`+
    `<button class="btn ts-go${mic?' pr-mic':''}" id="tsGo" aria-label="${mic?'Mikrofona söyle':'Birlikte söyleyelim'}"><span class="qic" aria-hidden="true">${mic?'🎤':'🗣️'}</span><span class="qtx">${mic?'Söyle':'Birlikte'}</span></button>`+
    `<button class="round ts-x" id="tsX" aria-label="Kapat">✕</button>`;
  paintWith(B.querySelector('.ts-pic'),defaultFill(q));
  setTimeout(()=>{if(terSayShow.q===q&&!B.hidden)guide(`Now you! Say: ${q.en}.`,`Şimdi sen söyle: ${q.en}!`)},2600)}
function terSayGo(){const q=terSayShow.q,out=$('tsOut'),b=$('tsGo');if(!q||!out)return;SFX.tap();
  if(canMic()){b&&b.classList.add('live');sayCheck(q.en,out,st=>{said(q.id,st);terSayCheer()});return}
  // yankı: Umi yavaşça söyler, çocuk birlikte söyler, kısa bir bekleyişten sonra övgü
  say(q.en);out.innerHTML='<span class="pr-l">Birlikte: <b lang="en">'+esc(q.en)+'</b>!</span>';
  clearTimeout(terSayGo.t);terSayGo.t=setTimeout(()=>{said(q.id,0);SFX.star();guide('Great saying!','Harika söyledin!');out.innerHTML='<span class="pr-s">★</span>';terSayCheer()},2200)}
function terSayCheer(){const g=document.querySelector('#vTerra .ter-gift');if(g){g.classList.remove('ter-pop');void g.getBoundingClientRect();g.classList.add('ter-pop');setTimeout(()=>g.classList.remove('ter-pop'),700)}}
function terSayHide(){const B=$('terSay');if(B){B.hidden=true;B.innerHTML=''}terSayShow.q=null;clearTimeout(terSayGo.t)}
$('terSay').addEventListener('click',e=>{if(e.target.closest('#tsGo'))terSayGo();else if(e.target.closest('#tsX')){SFX.tap();terSayHide()}});

// ---- Uyku öncesi "bugünün 3 kelimesi" (Sprint 3 · adım 2): o gün duyulan/söylenen/boyanan kelimelerden 3'ü, resimleriyle, sakin ----
// Soru yok, süre yok; o gün hiç kelime yoksa adım görünmez. Sıra: bugün söylenen, bugün duyulan (en yeni), günün kelimeleri.
function ritWords(){try{if(!P)return [];const t0=new Date();t0.setHours(0,0,0,0);const from=t0.getTime(),ids=[];const add=id=>{if(id&&!ids.includes(id)&&byId(id))ids.push(id)};
  const rec=o=>Object.entries(o||{}).map(([k,v])=>[k,typeof v==='number'?v:v&&v.t]).filter(x=>x[1]>=from).sort((a,b)=>b[1]-a[1]).forEach(x=>add(x[0]));
  rec(P.saidT);rec(P.heardT);const d=P.days&&P.days[dk()];(d&&d.words||[]).slice().reverse().forEach(add);return ids.slice(0,3).map(byId)}catch(e){return []}}
function ritWordsShow(W){const el=$('ritSteps');if(!el)return;el.innerHTML=`<div class="rit-w" aria-label="Bugünün kelimeleri">${W.map((q,i)=>`<span class="rit-wi" style="--d:${(i*1.1).toFixed(1)}s" data-ic="${q.id}"><span class="rit-wp" aria-hidden="true">${svgOf(q)}</span><b lang="en">${esc(q.en)}</b></span>`).join('')}</div>`;
  el.querySelectorAll('.rit-wi').forEach(x=>paintWith(x.querySelector('.rit-wp'),defaultFill(byId(x.dataset.ic))));$('ritT').innerHTML=`<b lang="en">Today's words</b><span>Bugün duyduğun kelimeler</span>`}

// ---- Ebeveyn: Boya → Duy → Söyle halkası haftalık özeti + bu haftanın kelime kartları (Sprint 3 · adım 3) ----
const wkFrom=()=>Date.now()-7*864e5;
const wkIdsOf=o=>Object.entries(o||{}).map(([k,v])=>[k,typeof v==='number'?v:v&&v.t]).filter(x=>x[1]>=wkFrom()&&byId(x[0])).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
function wkLoop(){const said=wkIdsOf(P&&P.saidT),hrd=wkIdsOf(P&&P.heardT),gifts=mlLoad().filter(c=>c.gift&&c.gift.t>=wkFrom());return {said,hrd,gifts}}
function wkLoopHtml(){try{const L=wkLoop();if(!L.said.length&&!L.hrd.length&&!L.gifts.length)return '';const nm=x=>esc(byId(x).en);
  return `<div class="wk-loop"><p class="small" style="margin:10px 0 4px"><b>Boya → Duy → Söyle</b></p><ul class="hw-l">`+
    (L.hrd.length?`<li><b>${L.hrd.length}</b> kelimeyi masalda ve oyunda dokunup duydu <small lang="en">${L.hrd.slice(0,5).map(nm).join(', ')}</small></li>`:'')+
    (L.said.length?`<li><b>${L.said.length}</b> kelimeyi kendi söyledi <small lang="en">${L.said.slice(0,5).map(nm).join(', ')}</small></li>`:'')+
    (L.gifts.length?`<li><b>${L.gifts.length}</b> masal hatırası teraryuma geldi <small>${L.gifts.slice(0,3).map(c=>esc(c.gift.tr||'')).join(', ')}</small></li>`:'')+`</ul></div>`}catch(e){return ''}}
// kart sırası: söyledikleri, duydukları, haftanın kelimeleri; en çok 6 (A4'te 2×3, büyük resim + yazı)
function wkCardIds(){if(!P)return [];const L=wkLoop(),r=weekReport(),out=[];[...L.said,...L.hrd,...r.words].forEach(id=>{if(byId(id)&&!out.includes(id))out.push(id)});return out.slice(0,6)}
function outCards(items,title){const cols=2,rows=Math.ceil(items.length/cols),top=200,cw=(A4W-120)/cols,ch=(A4H-top-90)/Math.max(rows,2),s=Math.min(cw-80,ch-140);
  return a4Svg(title,T=>items.map((x,i)=>{const cx=60+(i%cols)*cw,cy=top+Math.floor(i/cols)*ch;
    return `<rect x="${cx+10}" y="${cy+10}" width="${cw-20}" height="${ch-20}" rx="34" fill="none" stroke="#9aa3d8" stroke-width="4" stroke-dasharray="14 10"/>`+picAt(svgOf(x),cx+(cw-s)/2,cy+26,s)+T(cx+cw/2,cy+ch-74,x.en,Math.round(Math.min(72,(cw-60)/(x.en.length*.6))))+T(cx+cw/2,cy+ch-32,x.tr,30,'opacity=".7"')}).join(''))}
function wkCardsOut(){const items=wkCardIds().map(byId).filter(Boolean),title='Bu haftanın kelimeleri';
  return {title:'Kelime kartları',name:'kelime-kartlari.png',text:title+'\n'+items.map(x=>`${x.en} - ${x.tr}`).join('\n'),svg:outCards(items,title),
    html:`<h1 style="margin:4mm 0">${title}</h1><div class="ws">${items.map(x=>`<div>${svgOf(x)}<div class="trc">${x.en}</div><div>${x.tr}</div></div>`).join('')}</div>`}}
function wkWordsOpen(){if(!wkCardIds().length)return;outOpen(wkCardsOut())}

// =============== Paket 01 (bobo-pack01.js): 12 poz + 5 ankraj yuvası (outfit, pouch, neck, head, hand) ===============
// Çocuğun seçtiği eşyalar P.bobo01'de; seçilmemiş yuvalar bağlama göre dolar (uykuda başlık, alkışta fırça, kesede son eser)

// Paket 1'in pakette karşılığı olmayan iki eşyası dolap çizimiyle (WEAR_SVG) aynı yuvaya oturur


function b01On(){if(!P)return {};if(P.bobo01)return P.bobo01;return Object.assign({},B01_OLD[P.boboAcc||'yellow_scarf']||{})}
function b01Slots(pose){const on=Object.assign({},b01On()),w=(P&&P.wear&&P.wear.on)||{};
  if(B01_SLEEP.includes(pose)&&!on.head&&!w.t)on.head='sleep_cap';
  if(pose==='pajama_ready'&&!on.hand)on.hand='star_pillow';
  if(pose==='proud_clap'&&!on.hand)on.hand='wooden_paintbrush';
  return on}
// kese: çocuğun son boyadığı eser Umi'nin cebinden bakar (Magic Loop); çocuk kese eşyası seçtiyse o
function b01Pouch(){const now=Date.now(),c=b01Pouch.c;if(c&&c.p===pid&&now-c.t<4000)return c.u;let u='';
  try{const L=mlLoad(),x=L[L.length-1];if(x&&typeof x.svgDataUrl==='string'&&/^data:image\/(png|webp|jpeg|svg\+xml)[;,]/.test(x.svgDataUrl)&&x.svgDataUrl.length<300000)u=x.svgDataUrl}catch(e){}
  b01Pouch.c={p:pid,t:now,u};return u}
function b01Svg(pose){return guideArt(b01SvgRaw(pose),'b01')}
function b01SvgRaw(pose){const B=window.BDS_BOBO_PACK01;if(!B.BOBO_POSES_12.some(x=>x.id===pose))pose='idle_wave';
  const sl=b01Slots(pose),w=(P&&P.wear&&P.wear.on)||{},night=B01_SLEEP.includes(pose)||!!(document.body&&document.body.classList.contains('calm'));
  const xh=B01_X[sl.head]?B01_X[sl.head].w:null,xe=B01_X[sl.eyes]?B01_X[sl.eyes].w:null,rs=Object.assign({},sl);if(xh)delete rs.head;
  let sv=B.renderBoboPose(pose,{slots:rs,animated:!reducedMotion(),nightMode:night,uid:'b1'+(++boboUid)});
  sv=sv.replace('<svg ','<svg class="bobo2 bobo01" ');
  // dolapta kazanılmış eski eşyalar (P.wear) yeni Umi'nin yuvalarına oturur; aynı yuvada yeni eşya varsa o kalır
  const wg=(sl2,dy,sc,x)=>{const id=x||w[sl2];return id&&WEAR_SVG[id]?`<g class="bw bw-${id}" transform="translate(0 ${dy}) scale(${sc})">${WEAR_SVG[id](wearCol(id))}</g>`:''};
  const hx=(xh?wg('t',-6,.95,xh):!sl.head?wg('t',-6,.95):'')+(xe?wg('e',36,.95,xe):wg('e',36,.95));if(hx)sv=sv.replace(/(<g data-slot="head"[^>]*>)/,'$1'+hx);
  if(!sl.neck&&pose!=='sleeping_blanket'){const nx=wg('n',-4,.95);if(nx)sv=sv.replace(/(<g data-slot="neck"[^>]*>)/,'$1'+nx)}
  if(!sl.pouch&&!B01_SLEEP.includes(pose)&&pose!=='breathing_calm'){const u=b01Pouch();if(u)sv=sv.replace(/(<g data-slot="pouch"[^>]*>)/,`$1<image class="b01-cr" href="${esc(u)}" x="-24" y="-32" width="48" height="48"/>`)}
  return sv}
// kısa kutlama: köşede Umi belirir, 2,6 sn sonra kaybolur (dokunmayı engellemez)
function boboCheer(pose){try{if(!window.BDS_BOBO_PACK01||!P||!document.body)return;let el=byId0('bbCheer');if(el)el.remove();
  el=document.createElement('div');el.id='bbCheer';el.className='bb-cheer';el.setAttribute('aria-hidden','true');el.dataset.pose=pose;el.innerHTML=boboCode(pose);document.body.appendChild(el);
  clearTimeout(boboCheer.t);boboCheer.t=setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),400)},2600)}catch(e){}}
function byId0(id){return document.getElementById(id)}
// dolap: 5 yuvalı eşya rafı (her şey açık, kilit yok); aynı yuvadan ikinci dokunuş çıkarır
function b01Row(){const B=window.BDS_BOBO_PACK01,on=b01On(),slots=['head','neck','outfit','hand','pouch'];
  const bt=(id,sl,tr,pv)=>{const sel=on[sl]===id;return `<button data-b01="${id}" data-sl="${sl}" class="${sel?'on':''}" aria-pressed="${sel}" aria-label="${esc(tr)}"><span class="bacc-pv">${pv}</span><small>${esc(tr)}</small></button>`};
  const xs=id=>{const x=B01_X[id];return `<svg viewBox="-62 -100 124 160" aria-hidden="true">${WEAR_SVG[x.w](wearCol(x.w))}</svg>`};
  return `<h3 class="dl-h2">Umi'nin eşyaları</h3><div class="dl-grid bacc b01g">${slots.map(sl=>B.BOBO_ACCESSORIES_12.filter(a=>a.slot===sl).map(a=>bt(a.id,sl,a.labelTr,B.renderAccessoryStandaloneSvg(a.id).replace(' role="img"',' aria-hidden="true"'))).join('')+Object.keys(B01_X).filter(id=>B01_X[id].slot===sl).map(id=>bt(id,sl,B01_X[id].tr,xs(id))).join('')).join('')}${bt('sunglasses','eyes',B01_X.sunglasses.tr,xs('sunglasses'))}</div>`}
$('jrBox').addEventListener('click',e=>{const b=e.target.closest('[data-b01]');if(!b||!P)return;const B=window.BDS_BOBO_PACK01,X=B01_X[b.dataset.b01],a=X?{id:b.dataset.b01,slot:X.slot,wordEn:X.en,wordTr:X.tr}:B&&B.BOBO_ACCESSORIES_12.find(x=>x.id===b.dataset.b01);if(!a)return;
  const on=P.bobo01=b01On(),W=P.wear=P.wear||{own:[],on:{}};W.on=W.on||{};
  if(on[a.slot]===a.id)delete on[a.slot];else{on[a.slot]=a.id;const old={head:'t',neck:'n',eyes:'e'}[a.slot];if(old)W.on[old]=null;say(cap(a.wordEn)+'!');try{heard(a.wordEn,a.wordTr,'closet')}catch(x){}}
  save();SFX.tap();$('jrBox').querySelectorAll(`[data-sl="${a.slot}"]`).forEach(x=>{const s2=on[a.slot]===x.dataset.b01;x.classList.toggle('on',s2);x.setAttribute('aria-pressed',s2)});
  $('jrBox').querySelectorAll('[data-wr]').forEach(x=>{const it=BoboLife.item(x.dataset.wr);if(it&&!W.on[it.s]&&x.classList.contains('on')){x.classList.remove('on');x.setAttribute('aria-pressed','false');const i=x.querySelector('i');if(i)i.textContent='Tak'}});
  try{boboInto($('dlBobo'));boboInto($('wmBobo'))}catch(x){}});
// uyku ritüeli: Umi esner → pijamasını giyer → yorganın altında uyur
function ritBobo(){const el=byId0('ritBb'),s=ritStart.s;if(!el||!s||!window.BDS_BOBO_PACK01)return;const d=s.completedStepIds||[];
  const pose=s.isAllAsleep?'sleeping_blanket':d.includes('pajamas')?'pajama_ready':'sleepy_yawn';if(el.dataset.pose===pose)return;el.dataset.pose=pose;el.innerHTML=boboCode(pose)}

// gece bahçesinde gök de akşama döner: gökyüzü/tepe renkleri (CSS değişkenleri), güneş → hilal ay, birkaç sakin yıldız
function terNightSky(sv){if(!sv||sv.classList.contains('ter-night'))return;sv.classList.add('ter-night');
  [['--bds-sky-top','#2E3270'],['--bds-sky-mid','#5D5A9E'],['--bds-sky-bottom','#B9A6D6'],['--bds-hill-far','#7C9A8E'],['--bds-hill-near','#5D8A6E']].forEach(([k,v])=>sv.style.setProperty(k,v));
  const disc=sv.querySelector('circle[cx="116"][cy="84"][r="28"]'),glow=sv.querySelector('circle[cx="116"][cy="84"][r="68"]');
  if(glow)glow.setAttribute('opacity','.55');if(disc){disc.setAttribute('fill','#F6EFD2');disc.setAttribute('mask','url(#terMoonM)');disc.insertAdjacentHTML('beforebegin','<mask id="terMoonM"><circle cx="116" cy="84" r="32" fill="#fff"/><circle cx="130" cy="75" r="24" fill="#000"/></mask>')}
  const st=document.createElementNS('http://www.w3.org/2000/svg','g');st.setAttribute('class','ter-stars');st.setAttribute('aria-hidden','true');
  st.innerHTML=[[210,40,4],[380,34,3],[440,120,3.4],[610,40,4.2],[300,150,2.6],[560,150,3]].map(([x,y,r],i)=>`<path d="M${x} ${y-r*2}L${x+r*.6} ${y-r*.6}L${x+r*2} ${y}L${x+r*.6} ${y+r*.6}L${x} ${y+r*2}L${x-r*.6} ${y+r*.6}L${x-r*2} ${y}L${x-r*.6} ${y-r*.6}Z" fill="#FFF3C4" style="animation-delay:${i*.7}s"/>`).join('');
  (disc||sv.firstElementChild).parentNode.insertBefore(st,(disc&&disc.nextElementSibling)||null)}

// =============== Paket 02 (studio-paketler.js · BDS_TOWN_PACK02): 4 atmosferli Yaşayan Kasaba, 6 durak, 5 sır ===============
// zaman.js (günün bölümü) + sure.js (Oyun Güneşi) → sabah / öğle / gün batımı / gece; duraklar ve sırlar aynı şeffaf düğmelerle açılır

// durak resimlerinin ölçülen kutuları (1600×720), 3–4 yaş için en az 150 birime büyütülür

// sır noktaları: paketteki 5 sürpriz → sir.js havuzu (dokununca İngilizce kelime + küçük görsel)

function townSpots02(){if(townSpots02.c)return townSpots02.c;const P2=window.BDS_TOWN_PACK02;
  return townSpots02.c=P2.TOWN_SECRETS_5.map(z=>{const m=TOWN02_SEC[z.id]||{x:z.xPercent*16,y:z.yPercent*7.2,pool:[]};return {id:z.id,x:m.x,y:m.y,trPlace:cap(z.wordTr),enPlace:cap(z.wordEn),trReveal:z.reactionTr,enReveal:`Look! A ${z.wordEn}!`.replace(/A ([aeiou])/i,'An $1'),sirPool:m.pool}})}
function townMapSvg(){const P2=window.BDS_TOWN_PACK02;
  if(!P2)return window.BDS_SCENES?BDS_SCENES.town.replace('<svg ','<svg class="tw-svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice" '):'';
  return P2.renderLivingTownMapSvg(townAtmoId(),{animated:!reducedMotion(),uid:'tw'}).replace('<svg ','<svg class="tw-svg tw-svg02" aria-hidden="true" preserveAspectRatio="xMidYMid slice" ').replace(' role="img"','')
    // boyalı dostların İyilik Bahçesi katmanı (townCreatures) yeni haritada da yerini bulsun
    .replace('<!-- Atmosphere Living Particles -->','<g id="garden-creatures-layer"></g><!-- Atmosphere Living Particles -->')}
function townGarageAt(){return window.BDS_TOWN_PACK02?[1456,345]:[1480,650]}
// atmosferin önerdiği Umi pozu: sabah/öğle karşılama (el sallar), gün batımı esner, gece uyur
function townBoboPose(){const P2=window.BDS_TOWN_PACK02;if(!P2)return undefined;const a=P2.TOWN_ATMOSPHERES_4[townAtmoId()];return a&&(a.id==='sunset'||a.id==='night')?a.boboPose:undefined}

// =============== Paket 03a / 03b (BDS_SCENES_03A / 03B): macera ve uyku masal sahneleri ===============
// Gündüz: anlamca örtüşen kod sahnelerinin yerine 16:9 resimli kitap sahnesi (stüdyo resmi gelirse o önce). Uyku masalları: masal başına
// bir uyku sahnesi + Dim-to-Sleep (lambaya / yıldıza dokununca ışık bir kademe kısılır: warm → dim → sleep). Umi ve çocuğun eseri sahnenin
// bobo-slot ve magic-loop-hero-slot yataklarına oturur; dokunma noktaları sahnenin kendi çift dilli noktalarıdır.


function pk03For(id){const s=PT.s,t=s&&s.tale;if(!t)return null;
  if(window.BDS_SCENES_03B&&PK03_BED[t.id])return {b:1,sc:PK03_BED[t.id]};
  const V=window.Varlik;if(V&&V.has('scene/'+id))return null;
  if(window.BDS_SCENES_03A&&PK03_DAY[id]&&!(t.hotspots||[]).some(h=>h.sceneId===id&&!h._sc))return {b:0,sc:PK03_DAY[id]};return null}
function pk03Meta(pk){const B=pk.b?window.BDS_SCENES_03B:window.BDS_SCENES_03A;return (pk.b?B.BEDTIME_SCENES_4:B.ADVENTURE_SCENES_4).find(x=>x.id===pk.sc)}
function pk03Svg(id,pk,o){const B=pk.b?window.BDS_SCENES_03B:window.BDS_SCENES_03A,m=pk03Meta(pk),an=!reducedMotion(),u='pk'+(PT.uid||0);
  const inner=pk.b?B.renderBedtimeSceneSvg(pk.sc,{dimLevel:PT.dim||'warm',animated:an,uid:u}):B.renderAdventureSceneSvg(pk.sc,{animated:an,uid:u});
  const sb=m.slots.bobo,sh=m.slots.hero,bs=Math.round(sb.width/2),hs=Math.round(sh.width/2),c=o.creation;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" data-story-scene="${esc(id)}" data-scene-pack="${pk.b?'03b':'03a'}" data-pack-scene="${pk.sc}"${pk.b?` data-dim="${PT.dim||'warm'}"`:''} role="img" aria-label="${esc(m.trName)}">${inner.replace('<svg ','<svg width="800" height="450" ').replace(/ role="img" aria-label="[^"]*"/,' aria-hidden="true"')}
    <g data-story-bobo-slot transform="translate(${sb.x/2}, ${sb.y/2})">${o.boboSvgDataUrl?`<image href="${o.boboSvgDataUrl}" x="${-bs/2}" y="${-bs/2}" width="${bs}" height="${bs}"/>`:''}</g>
    <g data-story-hero-slot transform="translate(${sh.x/2}, ${sh.y/2})">${c&&c.svgDataUrl?`<image href="${c.svgDataUrl}" x="${-hs/2}" y="${-hs/2}" width="${hs}" height="${hs}" data-creation-id="${esc(c.id||'')}"/>`:''}</g></svg>`}
// sahnenin kendi noktaları (en çok 3; 3–4 yaşta motor ilk 2'yi gösterir); masalın aynı kelimeli noktası varsa anlatımı korunur
function pk03Spots(id){const s=PT.s,H=s.tale.hotspots||[];if(H.some(h=>h.sceneId===id))return;const pk=pk03For(id),m=pk03Meta(pk);if(!m)return;
  const dimIds=pk.b?[...pk03Svg(id,pk,{}).matchAll(/data-hotspot-id="([a-z0-9_]+)" data-dimmable="true"/g)].map(x=>x[1]):[];
  // uyku sahnesinde ışık kısıcı nokta önce gelir ki 3–4 yaşta da görünsün
  const L=m.hotspots.slice().sort((a,b)=>(dimIds.includes(b.id)?1:0)-(dimIds.includes(a.id)?1:0)).slice(0,3);
  const tok=x=>String(x||'').toLowerCase().split(/[_\s-]+/).filter(Boolean),used=new Set();
  const add=L.map(h=>{const w=tok(h.wordEn).concat(tok(h.id)),mt=H.find(t=>!t.sceneId&&!used.has(t.id)&&tok(t.id).concat(tok(t.wordEn)).some(x=>w.includes(x)&&x.length>2)),dim=dimIds.includes(h.id)?{_dim:1}:{};
    if(mt){used.add(mt.id);return Object.assign({},mt,{id:'sc_'+id+'_'+mt.id,sceneId:id,_sc:1,xPct:h.xPercent,yPct:h.yPercent,wordEn:mt.wordEn||h.wordEn,wordTr:mt.wordTr||h.wordTr},dim)}
    return Object.assign({id:'sc_'+id+'_'+h.id,sceneId:id,_sc:1,xPct:h.xPercent,yPct:h.yPercent,wordEn:h.wordEn,wordTr:h.wordTr,trLabel:cap(h.wordTr||h.wordEn),
      enChunk:`Look! The ${h.wordEn}!`,reactionTr:h.reactionTr||`Bak, ${h.wordTr}!`},dim)});
  PT.s=Object.assign({},s,{tale:Object.assign({},s.tale,{hotspots:H.concat(add)})})}
// Dim-to-Sleep: ışık kısıcıya dokununca sahne bir kademe kararır (Umi ve eser yerinde kalır); en karanlıkta İyi geceler
function pk03Dim(){const st=$('ptStage'),old=st&&st.querySelector('svg[data-scene-pack="03b"]');if(!old||!PT.s)return false;stkGet('magic_lantern');
  const N={warm:'dim',dim:'sleep',sleep:'sleep'},cur=PT.dim||'warm',nx=N[cur];PT.dim=nx;const s=PT.s;
  const tmp=document.createElement('div');tmp.innerHTML=ptSceneSvg(PT.sid,{uid:'ps'+PT.uid,creation:s.heroCreation,boboSvgDataUrl:ptBoboUrl(s.boboPose)});old.replaceWith(tmp.firstElementChild);
  if(s.heroCreation){const h=st.querySelector('[data-story-hero-slot] image');if(h)h.classList.add('pt-hero','cr-anim','cr-'+(['fly','float','swim','sway','hop'].includes(s.heroCreation.animType)?s.heroCreation.animType:'hop'))}
  if(cur==='sleep')guide('Sweet dreams.','Tatlı rüyalar.');else if(nx==='dim')guide('Lights down… sleepy time.','Işığı kıstık… uyku vakti.');else guide('Goodnight, little light.','İyi geceler, küçük ışık.');
  try{heard('goodnight','iyi geceler','tale',['goodnight'])}catch(e){}return true}

// =============== Paket 04 (BDS_TAILOR_PACK04): Masal Terzisi & Kuaför · Umi 5 yuva + ayakkabı + 4 kumaş dokusu ===============
// "Umi" seçilince karakter Paket 01 Umi'sidir; kostümler Umi'nin yuvalarına sözleşmedeki sırayla oturur:
// gövde → ayakkabı → kıyafet → kese → pelerin (boyun) → saç / taç (baş) → el. Diğer karakterler (kahraman, tavşan, kedi) eski çizimle kalır.



function tk04On(L){return !!(L&&L.head==='bobo'&&window.BDS_TAILOR_PACK04&&window.BDS_BOBO_PACK01)}
function tkLookSvg(L,o={}){return tk04On(L)?tk04Svg(L,o):Terzi.svg(L,o)}
function tk04Svg(L,o={}){const T=window.BDS_TAILOR_PACK04,B=window.BDS_BOBO_PACK01,u=String(o.uid||'tk4').replace(/[^a-z0-9]/gi,''),O=L.out||{},hr=L.hair||{};
  const dy=hr.dye||{},fr=(part,id,col,tex)=>{if(!id)return '';const uu=u+'_'+part;return `<defs>${T.renderTailorPatternDefs(uu,col)}</defs>`+T.renderTailorLayerFragment(id,{color:col,strandColors:part==='hair'?Object.assign({strand_left:col,strand_top:col,strand_right:col},dy):undefined,texture:TK04_TEX[tex]||'solid',u:uu})};
  const of=part=>{const c=O[part]||{};return fr(part,(TK04[part]||{})[c.id],c.c,c.t)};
  const crown=O.crown||{},p01=TK04_P01[crown.id],hairId=TK04_HAIR[Math.max(0,Math.min(3,hr.len|0))];
  let sv=B.renderBoboPose(o.pose||'idle_wave',{slots:p01?{head:p01}:{},animated:!!o.anim,uid:'tk'+u});
  const before=(slot,html)=>{if(html)sv=sv.replace(`<g data-slot="${slot}"`,html+`<g data-slot="${slot}"`)};
  before('outfit',fr('shoes',(TK04.shoes)[(O.shoes||{}).id],(O.shoes||{}).c,(O.shoes||{}).t)+of('dress'));
  before('pouch',of('flower'));before('neck',of('cape'));
  before('head',(hairId?fr('hair',hairId,hr.wet?'#5d4037':hr.col||'#6d4c41','flat'):'')+of('crown'));
  if(o.hand)before('hand',fr('hand',o.hand,'#F2CC8F','flat'));
  // kuaför adımları: köpük ve ıslak damlalar başın üstünde
  let fx='';const n=Math.min(14,hr.foam|0);for(let i=0;i<n;i++){const a=i*2.399,r=16+(i*7)%46;fx+=`<circle cx="${(200+Math.cos(a)*r*1.3).toFixed(1)}" cy="${(98+Math.sin(a)*r*.6).toFixed(1)}" r="${9+(i%3)*4}" fill="#fff" stroke="#bfe3f5" stroke-width="2" opacity=".95"/>`}
  if(hr.wet)fx+=[[150,140],[250,132],[172,176],[232,170]].map(([x,y])=>`<path d="M${x} ${y-12}q8 12 0 16q-8-4 0-16z" fill="#81d4fa" stroke="#3D322C" stroke-width="1.6"/>`).join('');
  if(o.bg)fx=`<rect width="400" height="400" fill="#FFF9EC"/>`+fx;
  sv=sv.replace('<svg ',`<svg class="${o.cls||'tk04'}" data-tk04="1" `).replace(/aria-label="[^"]*"/,`aria-label="${esc(o.label||'Umi')}"`);
  return o.bg?sv.replace(/(<svg [^>]*>)/,'$1<rect width="400" height="400" fill="#FFF9EC"/>').replace(/<\/svg>\s*$/,fx.replace('<rect width="400" height="400" fill="#FFF9EC"/>','')+'</svg>'):sv.replace(/<\/svg>\s*$/,fx+'</svg>')}

// =============== Paket 05 (BDS_GARAGE_PACK05): Sihirli Garaj · 5 araç, 3 aşamalı yıkama, köprülü macera pisti ===============
// Yıkama oyunu (çamuru ovala, durula, kurula, tamir et) aynı kalır; çocuk ilerledikçe 3 aşama şeridinde araç Çamurlu → Köpüklü → Tertemiz olur.
// Pist: paketin köprü + gökkuşağı rampası + kutlama takı sahnesi; noktalara dokununca İngilizcesi söylenir. Araç kartları ve pistteki araç paketten çizilir.

function ga05On(type){return !!(window.BDS_GARAGE_PACK05&&GA05[type])}
function ga05Svg(type,o={}){const G=window.BDS_GARAGE_PACK05,c=o.car,m=(c&&c.mods)||{};
  const sv=G.renderGarageVehicleSvg(GA05[type],{bodyColor:c&&c.c,washStage:o.washStage||'clean',wheelStyle:m.big?'monster':undefined,topAddon:c?(m.siren?'siren':m.wing?'wings':m.rocket?'flag':'none'):undefined,animated:!reducedMotion(),uid:'g5'+String(o.uid||'').replace(/[^a-z0-9]/gi,'')});
  return sv.replace('<svg ',`<svg class="${o.cls||'ga05'}" data-ga05="${GA05[type]}" `).replace(/ role="img" aria-label="[^"]*"/,' aria-hidden="true"')}

function ga05Strip(st){if(!GA||!GA.car||!ga05On(GA.car.type))return '';const now=st==='sponge'?0:st==='water'||st==='towel'?1:2;
  return `<div class="ga-w3" aria-label="Yıkama: ${GA05_W3[now][1]}">${GA05_W3.map(([w,tr,en],i)=>`<span class="ga-w3i${i<now?' ok':i===now?' now':''}" data-w3="${w}" aria-hidden="true">${ga05Svg(GA.car.type,{car:GA.car,washStage:w,uid:'w3'+w})}<b lang="en">${en}</b><small>${tr}</small></span>`).join('<i aria-hidden="true">›</i>')}</div>`}
// pist sahnesi: sürüş yolunun bulunduğu alt bant gösterilir (viewBox kırpma); noktalar aynı kırpmaya göre yerleşir

function ga05Track(){const G=window.BDS_GARAGE_PACK05;if(!G)return '';const [x0,y0,w,h]=GA05_VB,big=young();
  const sv=G.renderAdventureTrackSvg({animated:!reducedMotion(),uid:'trk05'}).replace('viewBox="0 0 1600 900"',`viewBox="${GA05_VB.join(' ')}" preserveAspectRatio="xMidYMax slice"`).replace('<svg ','<svg class="ga-trk05" ').replace(/ role="img" aria-label="[^"]*"/,' aria-hidden="true"');
  return sv+G.TRACK_HOTSPOTS_5.map(t=>{const y=(t.yPercent/100*900-y0)/h*100;return y<4||y>96?'':`<button class="ga-tspot${big?' big':''}" data-trk="${t.id}" style="left:${t.xPercent}%;top:${y.toFixed(1)}%" aria-label="${esc(t.wordTr)}"><span aria-hidden="true">✨</span></button>`}).join('')}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-trk]');if(!b||!window.BDS_GARAGE_PACK05)return;const t=window.BDS_GARAGE_PACK05.TRACK_HOTSPOTS_5.find(x=>x.id===b.dataset.trk);if(!t)return;
  e.stopPropagation();SFX.pop();b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');guide(`Look! The ${t.wordEn}!`,t.reactionTr);try{heard(t.wordEn,t.wordTr,'garage',[t.id])}catch(x){}});

// =============== Paket 06 (BDS_CALM_PACK06): büyüyen İyilik Ağacı, Nefes Balonu sahnesi, hatıra çerçeveleri ===============
// Ağaç: toplam iyilik sayısına göre 4 evre (fidan → ışıltılı ağaç); son yapraklar, çiçekler, meyveler, kuşlar ve sakinleşme damlaları
// paketin yerlerine oturur. Rozet, "yeni" açılışı ve dokunma (vt-it / vt-sel) eski ağaçla aynı çalışır.


function tree06Stage(n){return n<4?1:n<10?2:n<20?3:4}

function tree06(VT,from){const C=window.BDS_CALM_PACK06,st=tree06Stage(VT.length),cs=TREE06_CS[st],kindOf=x=>x.k==='flower'&&x.v==='calm'?'calm_drop':x.k;
  const by={};VT.forEach((x,i)=>{const k=kindOf(x);if(TREE06_PTS[k])(by[k]=by[k]||[]).push(i)});
  let orn='',d=0;for(const k in TREE06_PTS){const L=(by[k]||[]).slice(-TREE06_PTS[k].length);L.forEach((i,n)=>{const [x,y]=TREE06_PTS[k][n],fresh=i>=from;
    orn+=`<g class="vt-it vt-${k==='calm_drop'?'flower vt-calm':k}${fresh?' vt-new':''}" data-i="${i}"${fresh?` style="--d:${(d++*.25).toFixed(2)}s"`:''}><g transform="translate(${x},${y})"><g class="vt-in">${C.renderTreeOrnamentFragment(k,0,0,+(TREE06_SC[k]*1.35/cs).toFixed(3))}</g></g></g>`})}
  return C.renderKindnessTreeSvg({stage:st,leaves:0,flowers:0,fruits:0,birds:0,calmDrops:0,animated:!reducedMotion(),uid:'vt6'})
    .replace('<svg ',`<svg class="vtree vtree06" data-stage="${st}" `).replace(/ role="img" aria-label="[^"]*"/,` role="group" aria-label="İyilik Ağacı, ${st}. evre"`)
    .replace('<g data-tree-layer="leaves"></g>',`<g data-tree-layer="vt">${orn}</g><g data-tree-layer="leaves"></g>`)}
// Nefes Balonu: paketin 5,2 sn ritimli balon sahnesi; Umi sepette sakin nefes pozunda (basılı tutunca "nefes al", bırakınca "ver")
function ecBalSvg(holding){const C=window.BDS_CALM_PACK06,R=window.BDS_EMOTION_REGULATION;if(!C)return R.renderBreathBalloonSvg({scale:.72,holding,uid:'ebl'});
  const bb=boboCode('breathing_calm').replace('<svg ','<svg x="236" y="352" width="128" height="128" ');
  return C.renderBreathBalloonSvg({phase:holding?'inhale':'exhale',animated:!reducedMotion(),uid:'ebl6'}).replace(/ role="img" aria-label="[^"]*"/,' aria-hidden="true"')
    .replace('<g data-slot="bobo-basket-slot" data-anchor="300,446">',`<g data-slot="bobo-basket-slot" data-anchor="300,446">${bb}`)}
// hatıra çerçeveleri (ebeveyn kapısı arkası): haftanın 4 eseri 2×2 galeride ya da son eser kartpostalda; PNG tamamen cihazda üretilir
function svgPngUrl(svg,w,h){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#FFFDF7';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);res(c.toDataURL('image/png'))};im.onerror=rej;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})}
function frame06(kind){const C=window.BDS_CALM_PACK06,L=mlLoad().slice(-4).reverse(),nm=esc(prof().name||'Minik Sanatçı'),img=(c,x,y,w,h)=>c?`<image href="${c.svgDataUrl}" x="${x+12}" y="${y+12}" width="${w-24}" height="${h-24}" preserveAspectRatio="xMidYMid meet"/>`:'';
  const T=(x,y,t,sz,wt)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-size="${sz}" font-weight="${wt||700}" fill="#3D322C">${t}</text>`;
  const words=heardWeek().slice(0,3).map(r=>esc(r.en||'')).filter(Boolean).join(' · ');
  if(kind==='post'){const c=L[0];return svgPngUrl(C.renderParentPostcardFrameSvg({uid:'pc6'}).replace('<g data-slot="child-artwork-slot" data-rect="120,86,840,460">','<g data-slot="child-artwork-slot" data-rect="120,86,840,460">'+img(c,120,86,840,460))
    .replace('<g data-slot="postcard-caption-slot" data-rect="120,572,660,92">','<g data-slot="postcard-caption-slot" data-rect="120,572,660,92">'+T(450,612,`${nm} boyadı`,36)+T(450,652,c?esc(cap(c.wordEn||'')):'',28,600)),1080,720)}
  let sv=C.renderWeeklyKeepsakeFrameSvg({uid:'wk6'});[[1,96,180,420,340],[2,564,180,420,340],[3,96,560,420,340],[4,564,560,420,340]].forEach(([n,x,y,w,h])=>{sv=sv.replace(`<g data-slot="weekly-slot-${n}" data-rect="${x},${y},${w},${h}">`,`<g data-slot="weekly-slot-${n}" data-rect="${x},${y},${w},${h}">`+img(L[n-1],x,y,w,h))});
  sv=sv.replace('<g data-slot="weekly-header-slot" data-rect="180,66,720,84">','<g data-slot="weekly-header-slot" data-rect="180,66,720,84">'+T(540,122,`${nm} · bu haftanın eserleri`,38))
    .replace('<g data-slot="weekly-footer-slot" data-rect="180,934,720,86">','<g data-slot="weekly-footer-slot" data-rect="180,934,720,86">'+T(540,988,words?`English: ${words}`:'Her deneme bir eser!',30,600));
  return svgPngUrl(sv,1080,1080)}

// =============== Paket 07 (BDS_SEASONS_PACK07): mevsim / şenlik katmanı · Paket 08 (BDS_FRIENDS_PACK08): Umi'nin dostları ===============
// Kasaba haritasının üstüne tarihe göre (resolveSeasonByDate) şeffaf mevsim katmanı; 23 Nisan haftasında Çocuk Şenliği. Katman dokunmayı engellemez,
// mevsimin gizli noktası ayrı bir şeffaf düğmedir (sır noktalarıyla aynı boyut kuralı).
function townSeason(){const S=window.BDS_SEASONS_PACK07;return S?S.resolveSeasonByDate(new Date()):null}
function townSeasonHtml(){const S=window.BDS_SEASONS_PACK07,z=townSeason();if(!S||!z||!window.BDS_TOWN_PACK02)return '';const h=z.hotspot,big=young(),art=ssnArt(z);
  return `<div class="tw-season" data-season-id="${z.id}" aria-hidden="true">${S.renderSeasonalOverlaySvg(z.id,{animated:!reducedMotion(),uid:'ssn'}).replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ').replace(/ role="img" aria-label="[^"]*"/,'')}</div>`+
    (h?`<button class="tw-sp tw-ssn${big?' big':''}" data-season="${h.id}" style="left:${h.xPercent}%;top:${h.yPercent}%" aria-label="${esc(cap(h.wordTr))}"></button>`:'')+
    (h&&art?`<button class="tw-ssn-art${big?' big':''}" data-ssnart="${esc(art.id)}" style="left:${h.xPercent}%;top:${Math.max(8,h.yPercent-12)}%" aria-label="${esc(art.tr)}"><img src="${esc(art.u)}" alt=""></button>`:'')}
function townSeasonTap(b){const z=townSeason(),h=z&&z.hotspot;if(!h)return;SFX.ok();b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');
  guide(`Look! A ${h.wordEn}!`.replace(/A ([aeiou])/i,'An $1'),h.reactionTr);try{heard(h.wordEn,h.wordTr,'town',[h.id])}catch(e){}friendPop('pip_hedgehog','happy');ssnOffer(b)}
// Umi'nin dostları kendi duraklarının yanında: Pipo (Masal Ağaç Evi), Lulu (Boya Atölyesi), Toto (İyilik Bahçesi). Dokununca kısa iki dilli
// cümle söyler (her gün sırayla); akşam/gece uykuludur. Dokunma alanı 3–4 yaşta 96 px.



function friendNight(){try{const a=townAtmoId();return a==='night'||a==='sunset'}catch(e){return false}}
function friendSvg(id,pose,o={}){const F=window.BDS_FRIENDS_PACK08;return F.renderFriendPose(id,pose,{animated:!reducedMotion(),nightMode:friendNight(),uid:'f'+(o.uid||'m')}).replace(/ role="img" aria-label="[^"]*"/,' aria-hidden="true"')}
function townFriendsHtml(){const F=window.BDS_FRIENDS_PACK08;if(!F||!window.BDS_TOWN_PACK02)return '';const pose=friendNight()?'sleepy':'idle',big=young();
  return F.FRIENDS_3.map(f=>{const at=FRIEND_AT[f.id];if(!at)return '';return `<button class="tw-fr${big?' big':''}" data-friend="${f.id}" style="left:${(at[0]/16).toFixed(2)}%;top:${(at[1]/7.2).toFixed(2)}%" aria-label="${esc(f.trName)}">${friendSvg(f.id,pose)}</button>`}).join('')}
function friendTap(b){if(b.dataset.friend==='pip_hedgehog')stkGet('pipo_berry');const id=b.dataset.friend,night=friendNight(),L=night?[FRIEND_SLEEP[id]]:FRIEND_LINES[id];if(!L)return;
  // dostun verdiği ekran dışı görev yapıldıysa ilk dokunuşta teşekkür eder (bir kez)
  if(P.frDone&&P.frDone.id===id&&!P.frDone.th){P.frDone.th=1;save();SFX.ok();guide('Thank you for doing my mission!','Görevimi yaptın, teşekkür ederim!');if(!night)friendPop(id,'happy',b);return}
  P.frN=P.frN||{};const n=(P.frN[id]=(P.frN[id]||0)+1);save();
  const [en,tr]=L[(n-1)%L.length];SFX.tap();guide(en,tr);if(!night)friendPop(id,'happy',b)}
function friendPop(id,pose,b){b=b||document.querySelector(`#twIn [data-friend="${id}"]`);if(!b||!window.BDS_FRIENDS_PACK08||friendNight())return;b.innerHTML=friendSvg(id,pose,{uid:'p'});b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');
  clearTimeout(friendPop[id]);friendPop[id]=setTimeout(()=>{if(b.isConnected)b.innerHTML=friendSvg(id,'idle')},2400)}

// büyüyen ağaçta parmak tam süse değmese de en yakın süs (44 px içinde) seçilir
function vt06Near(sv,e){let best=null,bd=44;sv.querySelectorAll('.vt-it').forEach(g=>{const r=g.getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-e.clientX,r.top+r.height/2-e.clientY);if(d<bd){bd=d;best=g}});return best}

// =============== Sprint 4 · 1: Kuaför bakım zinciri (bakim.js) + Umi'nin saç tutamlarını boyama ===============
// Garajdaki gibi Umi aleti İngilizce ister (şampuan, duş, saç kurutma makinesi, tarak); çocuk dinleyip bulur, sonra saçı ovalar.
// 3–4 yaşta 2 seçenek ve doğru alete dokunmak adımı bitirir. Adım şeridi cevabı göstermez (yalnız 👂 ve bitenler).
function tkCareHtml(st,y){const H4=Bakim.HAIR,cur=H4[st];
  if(TK.optSt!==st){TK.optSt=st;TK.key=null;TK.opts=Bakim.choices(H4,cur.id,{young:y});setTimeout(()=>{if(TK&&TK.stage==='hair'&&TK.L.hair.step===st&&!TK.key)guide(cur.ask.en,cur.ask.tr)},st?1300:350)}
  return `<ol class="ga-care tk-care" aria-label="Kuaför adımları">${H4.map((k,n)=>`<li class="${n<st?'ok':n===st?'now':''}" aria-label="${n<st?esc(cap(k.tr))+' (bitti)':(n+1)+'. adım'}"><span aria-hidden="true">${n<st?k.ic:n===st?'👂':''}</span></li>`).join('')}</ol>
    <div class="tk-tools ga-keys" role="group" aria-label="Kuaför araçları">${TK.opts.map(k=>`<button class="tk-t${TK.key===k.id?' on':''}" data-tkt="${k.id}" aria-label="${esc(cap(k.tr))}"><span aria-hidden="true">${k.ic}</span>${TK.key===k.id?`<b lang="en">${esc(k.en)}</b>`:''}</button>`).join('')}</div>
    <button class="tk-again" id="tkAsk" aria-label="Umi ne istedi? Bir daha dinle"><span aria-hidden="true">${uiIc('sound')||'🔊'}</span></button>
    <p class="tk-hint" id="tkHint">${TK.key?(y?'Saça dokun!':'Parmağınla saçı ovala!'):'Umi hangi aleti istiyor? Dinle ve bul!'}</p>`}
// saç boyama (Paket 04 tutamları): renkli tutam rengini seç, sonra saçın bir tutamına dokun; 3–4 yaşta sahneye dokunmak sıradaki tutamı boyar

function tkDyeTap(e){if(!tk04On(TK.L)||!TK.dyeC)return;const H=TK.L.hair;H.dye=H.dye||{};let r=e.target.closest&&e.target.closest('[data-dye-region]'),k=r&&r.dataset.dyeRegion;
  if(!k&&young()){const have=[...document.querySelectorAll('#tkStage [data-dye-region]')].map(x=>x.dataset.dyeRegion);k=TK_DYE_ORDER.find(z=>have.includes(z)&&H.dye[z]!==TK.dyeC)||have[0]}
  if(!k)return;H.dye[k]=TK.dyeC;SFX.pop();tkStageUpd();const c=PAL.find(x=>x.c===TK.dyeC);if(c){tkSay({en:`${cap(c.en)} hair!`,tr:`${cap(c.tr)} saç!`});try{heard(c.en,c.tr,'tailor')}catch(x){}}}

// =============== Sprint 4 · 2: pistte gerçek yol (Paket 05 sürüş yolu) + varış kutlaması ===============
// Araç pistteki yolu izler: ilerlediği yüzdeye karşılık gelen yol noktası bulunur, aracın tekeri yolun üstüne oturur (köprü, rampa).
function ga05Bottom(xPct){const sv=document.querySelector('#gaTrack svg.ga-trk05'),pa=sv&&sv.querySelector('[id$="_drive_path"]');if(!pa||!pa.getTotalLength)return null;
  const tx=Math.max(0,Math.min(100,xPct))/100*1600,L=pa.getTotalLength();let lo=0,hi=L;for(let k=0;k<22;k++){const m=(lo+hi)/2;if(pa.getPointAtLength(m).x<tx)lo=m;else hi=m}
  const y=pa.getPointAtLength((lo+hi)/2).y,[,y0,,h]=GA05_VB,yp=(y-y0)/h*100;return `${Math.max(2,Math.min(80,100-yp-3)).toFixed(1)}%`}
// kutlama takında konfeti (hareket azaltılınca yalnız takın parlaması)
function ga05Confetti(){const T=$('gaTrack');if(!T||reducedMotion())return;const C=['#E07A5F','#F2CC8F','#81B29A','#6BA3BE','#B8A1D9'];
  const w=document.createElement('div');w.className='ga-conf';w.setAttribute('aria-hidden','true');
  w.innerHTML=Array.from({length:18},(_,i)=>`<i style="left:${84+((i*37)%12)}%;background:${C[i%5]};animation-delay:${(i%6)*.12}s;--dx:${((i*53)%40)-20}px"></i>`).join('');T.appendChild(w);setTimeout(()=>w.remove(),2600)}

// =============== Sprint 4 · 4: "Aile paketi" bilgi sayfası (ebeveyn paneli, ücret bayrağı kapalıyken görünmez) ===============
// Şeffaf taslak: ne ücretsiz, ne ücretli, nasıl iptal edilir. Satın alma düğmesi yok (mağaza sürümünde, yalnız ebeveyn kapısı arkasında).
function aileHtml(){const H=window.Haklar,sahip=H&&H.paketler().some(p=>p.sahip);
  return `<h3>Aile paketi <small>şeffaf bilgi</small></h3>
  <div class="aile-g"><section><b>Ücretsiz, her zaman</b><ul><li>Boyama, çizim ve fotoğraftan boyama</li><li>Yaşayan Kasaba, Umi ve dostları</li><li>Günlük kelimeler, uyku ritüeli, İyilik Ağacı</li><li>Ebeveyn paneli ve haftalık hatıra kartı</li></ul></section>
  <section><b>Aile paketiyle</b><ul><li>Ek masal ve boyama setleri</li><li>Yeni mevsim ve şenlik paketleri</li><li>Kardeşler için birden çok profil</li></ul></section>
  <section><b>Nasıl iptal edilir?</b><ul><li>Telefonunuzun uygulama mağazasında Abonelikler bölümünden, tek dokunuşla</li><li>İptal edince çocuğunuzun resimleri ve ilerlemesi silinmez</li></ul></section></div>
  <p class="small">${sahip?'Aile paketi bu cihazda etkin.':'Satın alma yalnız mağaza sürümünde ve yalnız bu ebeveyn bölümünden yapılabilir.'} Çocuk ekranında fiyat ya da ödeme düğmesi hiçbir zaman yer almaz.</p>`}
function renderAile(){const el=$('pAile');if(!el)return;const on=!!(window.Haklar&&window.Haklar.acik('ucret'));el.hidden=!on;el.innerHTML=on?aileHtml():''}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#pTabs [data-pt="plan"]'))setTimeout(renderAile,0)});

// =============== Sprint 4 · A: Dostların Görevi ===============
// Günün ekran dışı görevini bir dost verir: renk görevi → Lulu (ressam), bul/keşfet → Pipo, diğerleri (iyilik, sakinlik) → Toto.
// Görev kartında dost görünür; yapılınca sevinir, ağaca kuş konar (vtAdd), kasabada o dosta dokununca teşekkür eder.
function missionFriend(m){if(!m||!window.BDS_FRIENDS_PACK08)return null;const k=String(m.key||'');return k.startsWith('c:')?'lulu_owl':k.startsWith('w:')?'pip_hedgehog':'toto_turtle'}
function msFriend(m){const b=$('msFr');if(!b)return;const f=missionFriend(m);if(!f){b.hidden=true;return}const F=window.BDS_FRIENDS_PACK08.FRIENDS_3.find(x=>x.id===f),done=P.missions&&P.missions[dk()];
  b.hidden=false;b.dataset.friend=f;b.innerHTML=friendSvg(f,done?'happy':'idle',{uid:'ms'});b.setAttribute('aria-label',`${F.trName.split(' ').pop()}'nun görevi`)}

// =============== Sprint 4 · B: Mevsim boyaması ===============
// Mevsim noktasına dokununca kısa süre "boya" düğmesi belirir; o mevsimin resmi boyanır. Boyanan eser o mevsim boyunca kasabada
// noktanın üstünde asılı durur (Magic Loop kaydı 'pc_<resim>'); dokununca adını söyler. Kayıt yoksa ya da mevsim değişince kaybolur.
const SSN_PIC={spring_blossoms:'flower',summer_festival:'icecream',autumn_leaves:'leaf',winter_lanterns:'snowman',celebration_23_nisan:'balloon'};
function ssnOffer(b){const z=townSeason(),id=z&&SSN_PIC[z.id],p=id&&byId(id),box=$('twIn');if(!p||!box)return;box.querySelectorAll('.tw-ssn-go').forEach(x=>x.remove());
  const g=document.createElement('button');g.className='tw-ssn-go'+(young()?' big':'');g.dataset.ssngo=p.id;g.setAttribute('aria-label',`${p.tr} boya`);g.style.left=b.style.left;g.style.top=`calc(${b.style.top} - 64px)`;
  g.innerHTML=`<span class="tw-ssn-pv" aria-hidden="true">${svgOf(p)}</span><i aria-hidden="true">🎨</i>`;box.appendChild(g);paintWith(g.querySelector('.tw-ssn-pv'),defaultFill(p));
  setTimeout(()=>guide(`Let's paint a ${p.en}!`.replace(/a ([aeiou])/i,'an $1'),`Bir ${p.tr} boyayalım mı?`),1800);clearTimeout(ssnOffer.t);ssnOffer.t=setTimeout(()=>{if(g.isConnected)g.remove()},9000)}
function ssnGo(g){const z=townSeason();if(!z)return;SFX.tap();P.ssnPaint={s:z.id,pic:g.dataset.ssngo,t:Date.now()};save();openPic(g.dataset.ssngo)}
function ssnArt(z){const S=P&&P.ssnPaint;if(!S||S.s!==z.id)return null;const r=mlLoad().find(c=>c.id==='pc_'+S.pic&&(c.createdAt||0)>=S.t-1000);const p=byId(S.pic);
  return r&&p?{id:r.id,u:r.svgDataUrl,en:p.en,tr:p.tr}:null}
function ssnArtTap(b){const z=townSeason(),a=z&&ssnArt(z);if(!a)return;SFX.pop();b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');guide(`My ${a.en}!`,`Benim ${a.tr} resmim!`)}

// =============== Paket 09 (BDS_TERRARIUM_V2_PACK09): Canlı Teraryum 2.0 (gündüz / akşam) + 3 bakım aracı ===============
// Paketin 16:9 sahnesi eski 800×500 sahnenin arka planı olur (aynı bölge mantığı); canlılar, süsler, çiçek açma katmanı ve bakım tepkileri
// (water_bloom / feed_bounce / chime_dance) eski kimliklerle çalışmaya devam eder. Akşam sakin saatte sahne "twilight" olur.
function terSceneSvg(){const old=BDS_SCENES.terrarium,T=window.BDS_TERRARIUM_V2_PACK09;
  if(!T)return old.replace('<svg ','<svg class="ter-svg" ').replace(' role="img"',' role="group"');
  const doc=new DOMParser().parseFromString(old,'image/svg+xml'),pick=q=>{const n=doc.querySelector(q);return n?n.outerHTML:''},mode=isCalm()?'twilight':'day';
  const v2=T.renderTerrariumV2Svg(mode,{animated:!reducedMotion(),uid:'tv2'}).replace(/^<svg[^>]*>/,'<svg x="0" y="0" width="800" height="500" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">');
  const care=T.CARE_PROPS_3.map(c=>{const s=104,x=Math.round(c.xPct*8-s/2),y=Math.round(c.yPct*5-s/2);
    return `<g id="care-${c.id.replace(/_/g,'-')}" data-care-v2="${c.id}"><rect class="care-hit" x="${x}" y="${y}" width="${s}" height="${s}" rx="22" fill="#000" fill-opacity="0"/>${T.renderCarePropSvg(c.id,{uid:'cp'}).replace(/^<svg/,`<svg x="${x}" y="${y}" width="${s}" height="${s}"`).replace(/ role="img"/,'').replace(/ aria-label="[^"]*"/,' aria-hidden="true"')}</g>`}).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" class="ter-svg ter-v2" data-mode="${mode}" viewBox="0 0 800 500" role="group" aria-label="Benim canlı teraryumum">${pick('defs')}${v2}${pick('#terrarium-bloom-layer')}${care}${pick('#terrarium-creatures-layer')}</svg>`}

// Umi Renk Zarı (Paket 09): uyumlu bir renk önerir, paletteki rengi seçer ve İngilizcesini söyler
function diceRoll(b){const C=window.BDS_COLORING_V2_PACK09;if(!C)return;const r=C.pickBoboColorDiceRoll();cur={c:r.hex,en:r.nameEn,tr:r.nameTr,mine:1};SFX.pop();
  b.classList.remove('roll');void b.offsetWidth;b.classList.add('roll');$('pal').querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));try{boboCol(r.hex)}catch(e){}
  guide(r.cueEn,r.cueTr);try{heard(r.nameEn,r.nameTr,'color')}catch(e){}}

// =============== Paket 10 (BDS_EMOTION_DINNER_PACK10 + BDS_UI_ICONS_PACK10): duygu madalyonları, sofra kart çerçevesi, resimli kitap ikonları ===============
let uiIcN=0;
function uiIc(id){const I=window.BDS_UI_ICONS_PACK10;if(!I||!I.STORYBOOK_ICONS_16.some(x=>x.id===id))return '';
  return I.renderStorybookIconSvg(id,{uid:'ui'+(++uiIcN),withBadgeBg:false}).replace('<svg ',`<svg class="ui-ic" data-ui-ic="${id}" `).replace(/ role="img"/,'').replace(/ aria-label="[^"]*"/,' aria-hidden="true"')}
function ecWx(id){const E=window.BDS_EMOTION_DINNER_PACK10;if(!E||!E.EMOTION_WEATHER_6.some(x=>x.compassId===id||x.id===id))return '';
  return E.renderEmotionWeatherSvg(id,{uid:'ecw'+id}).replace(/ role="img"/,'').replace(/ aria-label="[^"]*"/,' aria-hidden="true"')}
function dinFrame(c){const E=window.BDS_EMOTION_DINNER_PACK10;if(!E||!c)return null;const t=E.resolveDinnerThemeByValueId(c.valueId);
  return {id:t.id,svg:E.renderDinnerCardFrameSvg(t.id,{uid:'dc'}).replace('<svg ','<svg class="din-bg" ').replace(/ role="img"/,'').replace(/ aria-label="[^"]*"/,' aria-hidden="true"')}}
// açılışta sabit düğmeler: geri, ebeveyn alanı, Sanat Duvarı, bölümü dinle
(function(){if(!window.BDS_UI_ICONS_PACK10)return;const set=(el,id)=>{if(!el)return;const h=uiIc(id);if(!h)return;const sp=el.querySelector('svg,span[aria-hidden="true"]');if(sp)sp.outerHTML=`<span class="ui-ic-w" aria-hidden="true">${h}</span>`;else el.insertAdjacentHTML('afterbegin',`<span class="ui-ic-w" aria-hidden="true">${h}</span>`)};
  document.querySelectorAll('button.round[aria-label="Geri"]').forEach(b=>set(b,'back'));set($('jrPar'),'parent');set($('jrAlb'),'sticker');
  {const h=$('jrChHear');if(h&&/🔊/.test(h.textContent)){h.innerHTML=`<span class="ui-ic-w" aria-hidden="true">${uiIc('sound')}</span>`}}})();

// =============== Paket 11 (BDS_STICKERS_PACK11 + BDS_WORD_CARDS_PACK11): 24 çıkartmalı Masal Albümü + 12 Resimli Sözlük kartı ===============
// Çıkartmalar oyunun doğal anlarında kendiliğinden açılır (sayaç, sıralama, baskı yok); açılmayanlar silik siluet, dokununca nasıl açılacağı söylenir.
function stkHas(id){return !!(P&&P.stk&&P.stk[id])}
function stkGet(id){try{const S=window.BDS_STICKERS_PACK11;if(!S||!P||stkHas(id))return;const st=S.STICKER_ALBUM_24.find(x=>x.id===id);if(!st)return;
  P.stk=P.stk||{};P.stk[id]=Date.now();save();setTimeout(()=>{try{toast(`Yeni çıkartma: ${st.trName} ✨`)}catch(e){}},600)}catch(e){}}
function stkPic(p){if(!p||!P)return;stkGet('bobo_wave');const f=P.fills&&P.fills[p.id];if(f&&new Set(Object.values(f).filter(Boolean)).size>=3)stkGet('lulu_brush');if(/rocket/.test(p.id))stkGet('star_rocket')}
// diğer anlar: teraryum ziyareti / uçan canlı / sulama / çan, uyku masalı, sahneler, sofra kartı, terzi kıyafeti, garaj itfaiye, sabah / akşam kasaba
document.addEventListener('click',e=>{const t=e.target;if(!t.closest||!P)return;const c=t.closest('[data-care]');if(c){if(c.dataset.care==='watering_can'||/water/.test(c.dataset.care))stkGet('clover_leaf');if(/chime/.test(c.dataset.care))stkGet('music_note')}
  if(t.closest('[data-tki]'))stkGet('story_crown');if(t.closest('#gaToMod')&&GA&&GA.car&&GA.car.type==='firetruck')stkGet('red_firetruck')},true);
function stkMoments(){try{if(!P)return;if(scr==='terra'||scr==='values'){stkGet('toto_shell');if((renderTerrarium.list||[]).some(x=>x.creation&&/fly|float/.test(x.creation.animType)))stkGet('blue_butterfly')}
  if(scr==='journey'){const a=$('wMap')&&$('wMap').dataset.atm;if(a==='morning')stkGet('smiling_sun');if(a==='night'||a==='sunset')stkGet('crescent_moon')}
  if(scr==='parent'&&$('pDin')&&$('pDin').textContent)stkGet('warm_heart');
  if(scr==='ptale'&&PT.s){if(PT.s.tale.isBedtime)stkGet('bobo_sleep');const sv=$('ptStage')&&$('ptStage').querySelector('svg[data-pack-scene]'),k=sv&&sv.dataset.packScene;
    const M={lighthouse_cove:'paper_boat',rainbow_bridge:'hot_balloon',lantern_tent:'camping_tent',sharing_picnic:'kindness_apple'};if(M[k])stkGet(M[k])}}catch(e){}}
setInterval(stkMoments,1500);
function renderStkBoard(on){const w=$('stkWrap'),S=window.BDS_STICKERS_PACK11;if(!w)return;if(!on||!S||!P){w.hidden=true;w.innerHTML='';return}
  let sv=S.renderStickerBoardSvg({uid:'sb'}).replace('<svg ','<svg class="stk-board" ').replace(/ role="img"/,' role="group"').replace(/ aria-label="[^"]*"/,' aria-label="Çıkartma panom"');
  S.STICKER_ALBUM_24.forEach(st=>{const have=stkHas(st.id),art=S.renderStickerSvg(st.id,{uid:'sk'+st.id}).replace(/^<svg/,`<svg x="-64" y="-64" width="128" height="128" class="stk-art${have?'':' stk-lock'}"`).replace(/ role="img"/,'').replace(/ aria-label="[^"]*"/,' aria-hidden="true"');
    sv=sv.replace(new RegExp(`(<g data-sticker-slot="${st.id}"[^>]*>)`),`$1<g class="stk-slot${have?' on':''}" data-stk="${st.id}" role="button" tabindex="0" aria-label="${esc(st.trName)}${have?'':' (henüz açılmadı)'}"><circle r="64" fill="#000" fill-opacity="0"/>${art}</g>`)});
  const W=window.BDS_WORD_CARDS_PACK11;
  w.hidden=false;w.innerHTML=`<h3 class="stk-h"><span aria-hidden="true">⭐</span> Çıkartma Panom <small lang="en">My Sticker Board</small></h3>${sv}`+
    (W?`<h3 class="stk-h"><span aria-hidden="true">🔤</span> Resimli Sözlük <small lang="en">Picture Dictionary</small></h3><div class="wc-row">${W.WORD_CARDS_12.map(c=>`<button class="wc-mini" data-wc="${c.id}" aria-label="${esc(c.wordTr)}">${W.renderWordCardIllustrationSvg(c.id,{uid:'wm'+c.id}).replace(/ role="img"/,'').replace(/ aria-label="[^"]*"/,' aria-hidden="true"')}<b lang="en">${esc(c.wordEn)}</b></button>`).join('')}</div>`:'')}
document.addEventListener('click',e=>{const s=e.target.closest&&e.target.closest('[data-stk]');if(s){const S=window.BDS_STICKERS_PACK11,st=S&&S.STICKER_ALBUM_24.find(x=>x.id===s.dataset.stk);if(!st)return;SFX.tap();
    if(stkHas(st.id))guide(st.enName+'!',st.trName+'!');else guide('Not yet. Keep playing!',st.unlockHintTr);return}
  const c=e.target.closest&&e.target.closest('[data-wc]');if(c){wcOpen(c.dataset.wc);return}
  if(e.target.closest&&e.target.closest('#wcClose')){const o=$('wcOv');if(o)o.remove();return}
  const sp=e.target.closest&&e.target.closest('#wcSay');if(sp){const W=window.BDS_WORD_CARDS_PACK11,x=W&&W.WORD_CARDS_12.find(q=>q.id===sp.dataset.id);if(x){SFX.tap();say(`${x.wordEn}. ${x.phraseEn}`)}}});
// büyük kelime kartı: resim + İngilizce / Türkçe ad + sesli okuma; masal noktası bu kelimeyi taşıyorsa (apple tree → apple) kendiliğinden açılır
function wcFind(word){const W=window.BDS_WORD_CARDS_PACK11;if(!W||!word)return null;const toks=String(word).toLowerCase().split(/[^a-zçğıöşü]+/).filter(Boolean);
  return W.WORD_CARDS_12.find(c=>toks.includes(c.id)||toks.includes(c.wordEn.toLowerCase()))||null}
function wcFromHotspot(h){if(scr!=='ptale')return;const c=wcFind(h.wordEn)||wcFind(h.id);if(c)wcOpen(c.id,true)}
function wcOpen(id,fromTale){const W=window.BDS_WORD_CARDS_PACK11,c=W&&W.WORD_CARDS_12.find(x=>x.id===id);if(!c)return;const old=$('wcOv');if(old)old.remove();
  const o=document.createElement('div');o.id='wcOv';o.className='wc-ov';o.setAttribute('role','dialog');o.setAttribute('aria-label',`Kelime kartı: ${c.wordTr}`);
  o.innerHTML=`<div class="wc-card" style="--wc:${c.accent}">${W.renderWordCardIllustrationSvg(c.id,{uid:'wo'+c.id}).replace(/ role="img"/,'').replace(/ aria-label="[^"]*"/,' aria-hidden="true"')}
    <p class="wc-w"><b lang="en">${esc(c.wordEn)}</b><span>${esc(c.wordTr)}</span></p><p class="wc-p" lang="en">${esc(c.phraseEn)}</p>
    <div class="wc-b"><button class="btn big" id="wcSay" data-id="${c.id}" aria-label="Sesli oku"><span aria-hidden="true">${uiIc('sound')||'🔊'}</span></button><button class="btn" id="wcClose" aria-label="Kapat">✓</button></div></div>`;
  if(fromTale){o.classList.add('wc-peek');clearTimeout(wcOpen.t);wcOpen.t=setTimeout(()=>{if(o.isConnected)o.remove()},6500)}
  document.body.appendChild(o);if(!fromTale)say(c.wordEn);try{heard(c.wordEn,c.wordTr,fromTale?'tale':'dict',[c.id])}catch(e){}}

// =============== Paket 12 (BDS_ONBOARDING_PACK12): açılış sahnesi, 3–4 / 5–7 yaş kartları, ebeveyn kapısı çerçevesi ===============
// (uygulama ikonu ve Android açılış görseli: tools/ikon-uret.mjs → icon-*.png, android mipmap / drawable splash)
const clean12=sv=>sv.replace(/ role="img"/,'').replace(/ aria-label="[^"]*"/,' aria-hidden="true"');
function ageArt(k){const O=window.BDS_ONBOARDING_PACK12;if(!O)return '';return `<i class="age-art" aria-hidden="true">${clean12(O.renderAgeProfileCardSvg(k<=4?'3-4':'5-7',{uid:'ag'+k}))}</i>`}
(function(){const O=window.BDS_ONBOARDING_PACK12;if(!O)return;
  const hw=document.querySelector('#welcome .hero-w');if(hw&&!hw.querySelector('.w-splash')&&!window.BDS_SPLASH_V2_PACK40)hw.insertAdjacentHTML('afterbegin',`<div class="w-splash" aria-hidden="true">${clean12(O.renderSplashSceneSvg({uid:'spl'})).replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')}</div>`);
  const gb=document.querySelector('#gate .box');if(gb&&!gb.querySelector('.g-frame')){gb.classList.add('g-framed');gb.insertAdjacentHTML('afterbegin',`<div class="g-frame" aria-hidden="true">${clean12(O.renderParentGateFrameSvg({uid:'pg'})).replace('<svg ','<svg preserveAspectRatio="none" ')}</div>`)}})();

// =============== Paket 13–15: Meslekler Dünyası, canlı karakter hareketi + gıdıklama, 8 neşeli meslek hikâyesi ===============
// Paket 14: MOTION_KEYFRAMES_CSS açılışta bir kez eklenir. Rig'li karakterler (data-rig gruplu) sınıfla canlanır;
// rig'siz eski çizimler (kasaba dostları, Umi) aynı keyframe'lerle kapsayıcıdan sallanır. Azaltılmış harekette hiçbiri oynamaz.
function mo14(){return window.BDS_MOTION_PACK14}
(function(){const M=mo14();if(!M||document.getElementById('bdsMotionCss'))return;const s=document.createElement('style');s.id='bdsMotionCss';
  s.textContent=M.MOTION_KEYFRAMES_CSS+`.bds-fx-giggle_wiggle{animation:bdsGiggle .45s ease-in-out 3}.bds-fx-joy_bounce{animation:bdsBounce .92s cubic-bezier(.34,1.56,.64,1) 2}.bds-fx-curious_lean{animation:bdsCurious 1.6s ease-in-out 1}.bds-fx-tool_action{animation:bdsGiggle .72s ease-in-out 2}html.bds-still .bds-motion-root *,html.bds-still [class*="bds-fx-"]{animation:none!important}@media (prefers-reduced-motion:reduce){[class*="bds-fx-"]{animation:none!important}}`;
  document.head.appendChild(s)})();
const MO_IDS=['idle_alive','joy_bounce','clap_dance','giggle_wiggle','curious_lean','tool_action','warm_hug','sleepy_yawn'];
function moStill(){const r=reducedMotion();document.documentElement.classList.toggle('bds-still',r);return r}
function motion(el,m){if(!el)return;el.classList.add('bds-motion-root');MO_IDS.forEach(x=>el.classList.remove('bds-m-'+x));if(!moStill())el.classList.add('bds-m-'+(MO_IDS.includes(m)?m:'idle_alive'));el.dataset.motion=m}
// gıdıklama bölgesi: paket svg'si data-tap-zone taşıyorsa o, alet grubu 'tool', yoksa dokunulan yükseklikten kulak / baş / karın
function tickleZone(e,host){const z=e.target.closest&&e.target.closest('[data-tap-zone]');if(z)return z.dataset.tapZone;if(e.target.closest&&e.target.closest('[data-rig="tool"]'))return 'tool';
  const r=host.getBoundingClientRect(),y=((e.clientY||r.top+r.height*.7)-r.top)/Math.max(1,r.height);return y<.24?'ears':y<.5?'head':'belly'}
function tickle(host,e,o={}){const M=mo14();if(!M||!host)return null;const zone=o.zone||tickleZone(e,host),T=M.TICKLE_REACTIONS_4.find(x=>x.zone===zone)||M.TICKLE_REACTIONS_4[0];
  clearTimeout(host._mt);
  if(host.querySelector('[data-rig]')){motion(host,T.motion);host._mt=setTimeout(()=>motion(host,host.dataset.idle||'idle_alive'),1600)}
  else if(!moStill()){MO_IDS.forEach(x=>host.classList.remove('bds-fx-'+x));void host.getBoundingClientRect();host.classList.add('bds-fx-'+T.motion);host._mt=setTimeout(()=>host.classList.remove('bds-fx-'+T.motion),1600)}
  if(o.say!==false){jbBubble(host,T.reactionTr);guide(T.reactionEn,T.reactionTr)}
  return T}
// diğer ekranlardaki karakterler (kasaba dostları, haritadaki ve ekranlardaki Umi): dokununca görsel kıkırdama; kendi sesleri ve işleri aynen sürer
document.addEventListener('pointerdown',e=>{if(!mo14()||!e.target.closest)return;if(e.target.closest('#jobs,#world'))return;
  const h=e.target.closest('.tw-fr,.wm-bobo,.jr-bobo,.bobo-st,.bobo2');if(h)tickle(h,e,{say:false})},true);
function jbBubble(host,txt){if(!host||!txt)return;const st=host.closest('.jb-stage');if(!st)return;st.querySelectorAll('.jb-bub').forEach(b=>b.remove());
  const r=host.getBoundingClientRect(),s=st.getBoundingClientRect(),d=document.createElement('div');d.className='jb-bub';d.textContent=txt;
  const top=(r.top-s.top)/s.height*100;d.style.left=Math.min(84,Math.max(16,(r.left+r.width/2-s.left)/s.width*100)).toFixed(1)+'%';
  if(top<22){d.classList.add('below');d.style.top=Math.min(80,(r.bottom-s.top)/s.height*100+2).toFixed(1)+'%'}else d.style.top=(top-2).toFixed(1)+'%';st.appendChild(d);setTimeout(()=>d.remove(),1800)}

// ---- Paket 13: Meslekler ekranı (8 kostüm, 4 atölye, alet + sahne noktaları) ----
const JB_FRIEND={cozy_clinic:'pipo',warm_bakery:'lulu',star_station:'toto',captain_deck:'pipo'};
let JB=null;
function jbOn(){return !!(window.BDS_PROFESSIONS_PACK13&&window.BDS_WORKSHOPS_PACK13&&mo14())}
function jbProfs(){return jbOn()?BDS_PROFESSIONS_PACK13.PROFESSIONS_8:[]}
function jbProf(id){const L=jbProfs();return L.find(p=>p.id===id)||L[0]}
function jbWs(id){return BDS_WORKSHOPS_PACK13.WORKSHOPS_4.find(w=>w.id===id)||BDS_WORKSHOPS_PACK13.WORKSHOPS_4[0]}
const jbClean=s=>String(s).replace(/<style[^]*?<\/style>/g,'').replace(/ role="img"/,' aria-hidden="true" focusable="false"').replace(/ aria-label="[^"]*"/,'').replace(/ class="bds-motion-root[^"]*"/,'');
const FR_NAME={bobo:['Umi','Umi'],pipo:['Kirpi Pipo','Pipo the hedgehog'],lulu:['Baykuş Lulu','Lulu the owl'],toto:['Kaplumbağa Toto','Toto the turtle']};
// kind: 'bobo' = Paket 13 meslek kostümlü Umi (id = meslek), 'fr' = Paket 14 rig'li karakter (id = bobo|pipo|lulu|toto)
function jbCharHtml(kind,id,idle,uid,pos){let svg=kind==='bobo'?BDS_PROFESSIONS_PACK13.renderProfessionBoboSvg(id,{uid,animated:false}):mo14().renderAnimatedRiggedCharacterSvg(id,'idle_alive',{uid});if(kind==='bobo'||id==='bobo')svg=guideArt(svg,'rig');
  const isB=kind==='bobo'||id==='bobo',nm=kind==='bobo'?jbProf(id).trName.replace(/\bUmi\b/,guideName()):id==='bobo'?guideName():(FR_NAME[id]||[id])[0];
  const st=pos?` style="left:${pos.x}%;top:${pos.y}%;bottom:auto;width:${pos.w}%;transform:translate(-50%,-62%)"`:'';
  return `<button class="jb-ch jb-${isB&&!pos?'bobo':'fr'} bds-motion-root${moStill()?'':' bds-m-'+idle}" data-jbch="${isB?'bobo':esc(id)}" data-idle="${idle}" aria-label="${esc(nm)}: gıdıkla"${st}>${jbClean(svg)}</button>`}
// sahne: 16:9 atölye + bobo-slot (480,580) / friend-slot (780,580) çapaları + sahne noktaları
// o.scene verilirse hazır 16:9 sahne (Paket 16–21), yoksa Paket 13 atölyesi; o.prof yoksa Umi Paket 14'ün rig'li Umi'si
const STG_HS={};let STG_N=0;
function jbStage(o){const uid='jb'+(++STG_N),y=young();let sc=o.scene,hs=o.hs||[];
  if(!sc){const W=jbWs(o.ws);sc=BDS_WORKSHOPS_PACK13.renderWorkshopSceneSvg(W.id,{uid});hs=W.hotspots;o.ws=W.id}
  hs.forEach(h=>STG_HS[h.id]=h);
  const ch=o.chars?o.chars.map((c,i)=>jbCharHtml('fr',c.id,c.m||'idle_alive',uid+'c'+i,c)).join(''):
    (o.prof?jbCharHtml('bobo',o.prof,o.boboMotion||'idle_alive',uid+'b'):o.noBobo?'':jbCharHtml('fr','bobo',o.boboMotion||'idle_alive',uid+'b',null))+(o.friend?jbCharHtml('fr',o.friend,o.friendMotion||'idle_alive',uid+'f'):'');
  const lab=(sc.match(/^<svg[^>]*aria-label="([^"]*)"/)||[])[1]||'';
  return `<div class="jb-stage${o.cls?' '+o.cls:''}" data-ws="${o.ws||''}" data-scene="${esc(lab)}">${jbClean(sc)}${o.extra||''}${ch}
    ${hs.map(h=>`<button class="jb-hs${y?' big':''}" data-jbhs="${h.id}" style="left:${h.xPct!=null?h.xPct:h.xPercent}%;top:${h.yPct!=null?h.yPct:h.yPercent}%" aria-label="${esc(h.wordTr)}"><span aria-hidden="true">✨</span></button>`).join('')}</div>`}
function openJobs(id){if(!jbOn())return;JB={mode:'play',prof:id||(P.jobLast)||jbProfs()[0].id,uid:0};show('jobs')}
function jbRender(){const b=$('jbBody');if(!b||!JB)return;moStill();
  if(JB.mode==='tale'){jbTaleRender();return}
  const p=jbProf(JB.prof),y=young(),T=jbTales().find(t=>t.professionId===p.id);$('jbTitle').textContent='Meslekler';
  b.innerHTML=`${jbStage({ws:p.workshopId,prof:p.id,friend:JB_FRIEND[p.workshopId]})}
    <div class="jb-acts"><button class="btn jb-tool" id="jbTool" aria-label="${esc(p.toolTr)}"><span class="jb-tl" aria-hidden="true">${jbClean(BDS_PROFESSIONS_PACK13.renderProfessionToolSvg(p.id,{uid:'jbt'+JB.uid}))}</span><span class="qtx">${esc(p.toolTr)}</span></button>
    ${T?`<button class="btn jb-read" id="jbRead" data-pj="${T.id}" aria-label="Hikâyesini dinle">${qBtn('📖','Hikâyesini dinle')}</button>`:''}</div>
    <div class="jb-pick${y?' big':''}" role="group" aria-label="Meslek seç">${jbProfs().map(q=>`<button class="jb-pk${q.id===p.id?' on':''}" data-jbp="${q.id}" style="--ac:${q.accent}" aria-label="${esc(q.trName)}"${q.id===p.id?' aria-current="true"':''}><span class="jb-pk-i" aria-hidden="true">${jbClean(BDS_PROFESSIONS_PACK13.renderProfessionToolSvg(q.id,{uid:'jbk'+q.id}))}</span><b>${esc(q.trName)}</b><small lang="en">${esc(q.enName)}</small></button>`).join('')}</div>`}
function jbPick(id){const p=jbProf(id);JB.prof=p.id;P.jobLast=p.id;P.jobSeen=P.jobSeen||{};P.jobSeen[p.id]=dk();save();SFX.ok();jbRender();
  const bo=$('jbBody').querySelector('[data-jbch="bobo"]');motion(bo,'joy_bounce');setTimeout(()=>motion(bo,'idle_alive'),1600);guide(`I am ${p.enName}!`,`Ben ${p.trName}!`);try{heard(p.enName.replace(/ Umi$/,'').toLowerCase(),p.trName,'jobs')}catch(e){}}
function jbTool(){const p=jbProf(JB.prof),bo=$('jbBody').querySelector('[data-jbch="bobo"]');SFX.pop();motion(bo,'tool_action');clearTimeout(bo._mt);bo._mt=setTimeout(()=>motion(bo,'idle_alive'),1600);jbBubble(bo,p.phraseTr);guide(p.phraseEn,p.phraseTr)}
function jbHot(b){const h=STG_HS[b.dataset.jbhs];if(!h)return;SFX.pop();b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop','found');
  const ch=b.closest('.jb-stage').querySelectorAll('.jb-ch');ch.forEach(c=>{motion(c,'joy_bounce');clearTimeout(c._mt);c._mt=setTimeout(()=>motion(c,c.dataset.idle||'idle_alive'),1600)});
  jbBubble(b,h.funTr);guide(`Look! ${cap(h.wordEn)}!`,h.funTr);try{heard(h.wordEn,h.wordTr,'jobs',[h.id])}catch(e){}}
$('jbBody').addEventListener('click',e=>{if(!JB)return;const t=e.target;
  {const k=t.closest('[data-jbp]');if(k){jbPick(k.dataset.jbp);return}}
  if(t.closest('#jbTool')){jbTool();return}
  {const r=t.closest('[data-pj]');if(r){SFX.tap();openPjTale(r.dataset.pj);return}}
  {const w=t.closest('[data-wdgo]');if(w){SFX.tap();openWorld(w.dataset.wdgo);return}}
  {const h=t.closest('[data-jbhs]');if(h){jbHot(h);return}}
  {const c=t.closest('[data-jbch]');if(c){SFX.pop();tickle(c,e);return}}
  if(JB.mode==='tale')jbTaleClick(e)});
RENDER.jobs=()=>{if(!JB)openJobs();else jbRender()};
KIDS.push('jobs');
GDEF.jobs={cat:'dunya',tr:'Meslekler',en:'Jobs',ic:'bear',nw:1,scr:1,d:'Umi kostüm giyer, atölyede oynar'};GAMES.jobs=()=>{run=null;runBar();openJobs()};
if(!jbOn()){delete GDEF.jobs;delete GAMES.jobs}else Object.values(AGE).forEach(a=>{if(a.g&&!a.g.includes('jobs'))a.g.splice(a.g.indexOf('garage')+1,0,'jobs')});

// ---- Paket 15: Meslek Maceraları rafı + canlı oynatıcı (4 sahne, mini-eylem, 5–7 yaşta 2 komik seçim) ----
// üç hikâye ailesi tek oynatıcıda: job (Paket 15, meslek atölyesi), fest (Paket 18, kukla sahnesi), explore (Paket 21, çiftlik/okyanus/uzay sahnesi)
function jbTales(){if(!jbOn())return [];const L=[],a=(arr,fam)=>(arr||[]).forEach(t=>L.push(Object.assign({fam},t)));
  a(window.BDS_PROFESSION_TALES_PACK15&&BDS_PROFESSION_TALES_PACK15.PROFESSION_TALES_8,'job');
  a(window.BDS_PUPPET_THEATER_PACK18&&BDS_PUPPET_THEATER_PACK18.CARNIVAL_TALES_6,'fest');
  a(window.BDS_SPACE_EXPLORER_PACK21&&BDS_SPACE_EXPLORER_PACK21.EXPLORER_TALES_6,'explore');
  a(window.BDS_PARTY_PACK24&&BDS_PARTY_PACK24.PARTY_ROUTINE_TALES_6,'party');a(window.BDS_NATURE_PASSPORT_PACK27&&BDS_NATURE_PASSPORT_PACK27.NATURE_RAINBOW_TALES_6,'nature');a(window.BDS_SCIENCE_PACK30&&BDS_SCIENCE_PACK30.GRAND_DISCOVERY_TALES_6,'grand');
  if(typeof wtNorm==='function'){(window.BDS_WONDERLAND_PACK33?BDS_WONDERLAND_PACK33.WONDERLAND_TALES_6:[]).forEach(t=>L.push(wtNorm(t,'wonder')));(window.BDS_FESTIVAL_WORLD_PACK36?BDS_FESTIVAL_WORLD_PACK36.FESTIVAL_WORLD_TALES_6:[]).forEach(t=>L.push(wtNorm(t,'festw')))}
  if(typeof mpNorm==='function')(window.BDS_MAKER_PLAY_PACK39?BDS_MAKER_PLAY_PACK39.MAKER_PLAY_TALES_6:[]).forEach(t=>L.push(mpNorm(t)));return L}
// Paket 24 / 27 / 30 hikâyelerinin stageType'ı → [dünya, sahne]
const PJ_ST={bath:['routine','bubble_bath'],bedroom:['routine','cozy_bedroom'],park:['park','treehouse_park'],party:['party','party_garden'],party_evening:['party','party_evening'],
  camp_night:['camp','starlight_fire'],camp_day:['camp','pine_clearing'],rainbow:['weather','rainbow_hill'],snow:['weather','snowy_meadow'],passport:['passport','passport_desk'],kite:['passport','kite_hill'],
  dino_valley:['dino','sunny_valley'],dino_camp:['dino','fossil_camp'],train_bridge:['train','bridge_meadow'],harbor:['train','harbor_station'],greenhouse:['science','glass_greenhouse'],science_bench:['science','discovery_bench']};
const PJ_FAM={job:['🧑‍🚒 Meslek Maceraları','Job adventures','#E07A5F'],fest:['🎭 Şenlik Masalları','Carnival tales','#B388D8'],explore:['🔭 Keşif Masalları','Explorer tales','#6BA3BE'],
  party:['🎂 Rutin ve Parti Masalları','Routine and party tales','#F2CC8F'],wonder:['❄️ Kış, Çayır ve Şato Masalları','Winter, meadow and castle tales','#6FA9DC'],festw:['🏖️ Plaj, Lunapark ve Dünya Masalları','Beach, fair and world tales','#F29B59'],maker:['🥐 Fırın, Spor ve El Sanatları Masalları','Bakery, sports and craft tales','#E3A45B'],nature:['🏕️ Doğa Masalları','Nature tales','#81B29A'],grand:['🦕 Büyük Keşif Masalları','Grand discovery tales','#E0A458']};
function pjCover(t){const u={uid:'pjc'};if(t.fam==='wonder')return BDS_WONDERLAND_PACK33.renderWonderlandCoverSvg(t.id,'pjc');if(t.fam==='festw')return BDS_FESTIVAL_WORLD_PACK36.renderFestivalWorldCoverSvg(t.id,'pjc');if(t.fam==='maker')return BDS_MAKER_PLAY_PACK39.renderMakerPlayCoverSvg(t.id);if(t.fam==='party')return BDS_PARTY_PACK24.renderPartyRoutineCoverSvg(t.id,u);if(t.fam==='nature')return BDS_NATURE_PASSPORT_PACK27.renderNatureRainbowCoverSvg(t.id,u);if(t.fam==='grand')return BDS_SCIENCE_PACK30.renderGrandDiscoveryCoverSvg(t.id,u);if(t.fam==='fest')return BDS_PUPPET_THEATER_PACK18.renderCarnivalTaleCoverSvg(t.id,u);if(t.fam==='explore')return BDS_SPACE_EXPLORER_PACK21.renderExplorerTaleCoverSvg(t.id,u);return BDS_PROFESSION_TALES_PACK15.renderTaleIllustrationBadgeSvg(t.id,u)}
// keşif hikâyesinin sahnesi: aynı diyarın 1. hikâyesi 1. sahnede, 2. hikâyesi 2. sahnede
function pjRealmScene(t){const L=jbTales().filter(x=>x.fam==='explore'&&x.realm===t.realm),i=Math.max(0,L.findIndex(x=>x.id===t.id))%2,u={uid:'pjs'};
  if(t.realm==='farm'&&window.BDS_FARM_PACK19){const S=BDS_FARM_PACK19.FARM_SCENES_2[i];return {scene:BDS_FARM_PACK19.renderFarmSceneSvg(S.id,u),hs:S.hotspots}}
  if(t.realm==='ocean'&&window.BDS_OCEAN_PACK20)return {scene:BDS_OCEAN_PACK20.renderOceanSceneSvg(BDS_OCEAN_PACK20.OCEAN_SCENES_2[i].id,u)};
  if(window.BDS_SPACE_EXPLORER_PACK21)return {scene:BDS_SPACE_EXPLORER_PACK21.renderSpaceSceneSvg(BDS_SPACE_EXPLORER_PACK21.SPACE_SCENES_2[i].id,u)};return {}}
function pjStage(t,s){const o={friend:t.coStarFriendId,boboMotion:s.boboMotion,friendMotion:s.friendMotion};
  if(t.fam==='job')return Object.assign(o,{ws:t.workshopId,prof:t.professionId});
  if(t.fam==='fest'){const P18=BDS_PUPPET_THEATER_PACK18;return Object.assign(o,{scene:P18.renderPuppetStageSvg(t.backdropId,{uid:'pjp',curtainsOpen:true}),cls:'jb-theater',
    extra:t.propId?`<div class="jb-prop${JB.acted[JB.pg]?' on':''}" aria-hidden="true">${jbClean(P18.renderStorySurpriseSvg(t.propId,{uid:'pjq'}))}</div>`:''})}
  if(t.wd&&t.sc&&wdPk(t.wd))return Object.assign(o,{scene:wdSc2(t.wd,t.sc)});
  {const st=PJ_ST[t.stageType];if(st&&wdPk(st[0]))return Object.assign(o,{scene:wdSc(st[0],st[1])})}
  return Object.assign(o,pjRealmScene(t))}
function pjCard(t,done){return `<button class="pt-card pj-card${done[t.id]?' done':''}" data-pj="${t.id}" data-pj-fam="${t.fam}" style="--lc:${t.accent||PJ_FAM[t.fam][2]}" aria-label="${esc(t.titleTr)}"><span class="pj-cv" aria-hidden="true">${jbClean(pjCover(t))}</span><b>${esc(t.titleTr)}</b><small lang="en">${esc(t.titleEn)}</small>${done[t.id]?'<i aria-hidden="true">✓</i>':''}</button>`}
function renderPjShelf(){const el=$('pjShelf');if(!el)return;const L=jbTales();if(!L.length){el.innerHTML='';return}const done=P.pjDone||{};
  el.innerHTML=Object.keys(PJ_FAM).map(f=>{const T=L.filter(t=>t.fam===f);return T.length?`<h3 class="tsh">${PJ_FAM[f][0]}<small lang="en">${PJ_FAM[f][1]}</small></h3><div class="tshelf pt-row">${T.map(t=>pjCard(t,done)).join('')}</div>`:''}).join('')}
$('pjShelf').addEventListener('click',e=>{const b=e.target.closest('[data-pj]');if(!b)return;SFX.tap();openPjTale(b.dataset.pj)});
{const _rt=RENDER.tales;RENDER.tales=()=>{_rt();try{renderPjShelf()}catch(e){}}}
function openPjTale(id){if(!jbOn())return;const t=jbTales().find(x=>x.id===id);if(!t)return;JB={mode:'tale',prof:t.professionId,tale:t,pg:0,acted:{},choice:null,uid:(JB&&JB.uid)||0};show('jobs')}
function jbPage(){const t=JB.tale,s=t.scenes[JB.pg],y=age()<=4;return {s,en:y?s.age34En:s.age57En,tr:y?s.age34Tr:s.age57Tr}}
function jbTaleRender(first){const t=JB.tale,{s,en,tr}=jbPage(),y=young(),last=JB.pg>=t.scenes.length-1,ask=last&&!y&&(t.choices||[]).length&&!JB.fin;
  $('jbTitle').textContent=t.titleTr;
  $('jbBody').innerHTML=`${jbStage(pjStage(t,s))}
    <div class="pt-dots jb-dots">${t.scenes.map((_,i)=>`<i class="${i<JB.pg||JB.fin?'ok':i===JB.pg?'on':''}"></i>`).join('')}</div>
    <div class="jb-text" id="jbText">${JB.fin?`<b lang="en">${esc(JB.fin.en)}</b><span>${esc(JB.fin.tr)}</span>`:`<b lang="en">${esc(en)}</b><span>${esc(tr)}</span>`}</div>
    ${JB.fin?`<div class="jb-fin"><div><b>${esc(t.valueTr)} yaprağı</b><small>${JB.fin.again?'Bu hikâyenin yaprağı bugün zaten açtı.':'İyilik Ağacına eklendi.'}</small></div><div class="tools"><button class="btn" data-go="values">🌳 Ağaca bak</button><button class="btn" data-go="tales">📚 Başka masal</button>${t.fam==='job'?`<button class="btn" data-jbp="${t.professionId}">🎭 Atölyede oyna</button>`:`<button class="btn" data-wdgo="${t.wd?t.wd:t.fam==='fest'?'theater':t.fam==='explore'?t.realm:(PJ_ST[t.stageType]||['games'])[0]}">${t.fam==='fest'?'🎭 Tiyatroya git':'🔭 Oyuna git'}</button>`}</div></div>`:
    `<button class="btn jb-act${JB.acted[JB.pg]?' done':''}" id="jbAct">${qBtn('✨',s.interactiveActionTr)}</button>
    ${ask?`<div class="pt-choices jb-cho"><p class="small">Sence ne yapalım?</p>${t.choices.map(c=>`<button class="pt-cho${JB.choice===c.id?' sel':''}" data-jbc="${c.id}"><b>${esc(c.labelTr)}</b>${c.labelEn?`<small lang="en">${esc(c.labelEn)}</small>`:''}</button>`).join('')}</div>`:''}
    <div class="jb-nav"><button class="round" id="jbSay" aria-label="Tekrar dinle">${uiIc('sound')||'🔊'}</button><button class="btn jb-next" id="jbNext" aria-label="${last?'Hikâyeyi bitir':'İleri'}"${ask&&!JB.choice?' disabled':''}>${qBtn(last?'✅':'➡️',last?'Hikâyeyi bitir':'İleri')}</button></div>`}`;
  if(JB.fin)return;
  if(first!==false)guide(en,tr)}
function jbTaleClick(e){const t=e.target;
  if(t.closest('#jbAct')){const {s}=jbPage();JB.acted[JB.pg]=1;SFX.ok();t.closest('#jbAct').classList.add('done');{const pr=$('jbBody').querySelector('.jb-prop');if(pr)pr.classList.add('on')}const m=JB.pg%2?'giggle_wiggle':'joy_bounce';
    $('jbBody').querySelectorAll('.jb-ch').forEach(c=>{motion(c,m);clearTimeout(c._mt);c._mt=setTimeout(()=>motion(c,c.dataset.idle||'idle_alive'),1600)});
    jbBubble($('jbBody').querySelector('[data-jbch="bobo"]'),s.funnyTwistTr);guide('Wow!',s.funnyTwistTr);return}
  {const c=t.closest('[data-jbc]');if(c){const ch=JB.tale.choices.find(x=>x.id===c.dataset.jbc);JB.choice=ch.id;SFX.ok();$('jbBody').querySelectorAll('[data-jbc]').forEach(x=>x.classList.toggle('sel',x===c));$('jbNext').disabled=false;
    const bo=$('jbBody').querySelector('[data-jbch="bobo"]');motion(bo,'clap_dance');clearTimeout(bo._mt);bo._mt=setTimeout(()=>motion(bo,bo.dataset.idle),1600);guide(ch.replyEn,ch.replyTr);return}}
  if(t.closest('#jbSay')){SFX.tap();const p=jbPage();guide(p.en,p.tr);return}
  if(t.closest('#jbNext')){const n=t.closest('#jbNext');if(n.disabled)return;SFX.flip();if(JB.pg>=JB.tale.scenes.length-1){jbTaleFinish();return}JB.pg++;jbTaleRender()}}
function jbTaleFinish(){const t=JB.tale;P.pjDone=P.pjDone||{};const again=P.pjDone[t.id]===dk();P.pjDone[t.id]=dk();stkGet('golden_star');
  if(!again)vtAdd('leaf','','tale',`${t.valueTr} · ${t.titleTr}`);try{dayDo('story')}catch(e){}save();
  JB.fin={en:'The end! What a happy team!',tr:'Masal bitti! Ne neşeli bir ekip!',again};jbTaleRender(false);SFX.ok();
  $('jbBody').querySelectorAll('.jb-ch').forEach(c=>{motion(c,'clap_dance');c.dataset.idle='clap_dance'});say(JB.fin.en)}


// =============== Paket 16–21: Dünya ekranları (Orman Müzik Grubu, Neşeli Mutfak, Kukla Tiyatrosu, Güneşli Çiftlik, Okyanus Altı, Uzay Yolculuğu) ===============
// Hepsi aynı #world ekranında: 16:9 paket sahnesi + Paket 14 rig'li karakterler (gıdıklanır) + altta büyük resimli düğmeler.
// Paketlerin Web Audio tınıları app.js'in tek AudioContext'ini kullanır ve ses kapalıyken çalmaz (BDS_SES; tools/kod-paket-cevir.mjs).
window.BDS_SES={on:()=>!!sfxOn,ctx:()=>actx()};
const WD_DEF={band:['BDS_MUSIC_BAND_PACK16','Orman Müzik Grubu','Forest band','bear'],kitchen:['BDS_KITCHEN_PACK17','Neşeli Mutfak','Happy kitchen','cake'],
  theater:['BDS_PUPPET_THEATER_PACK18','Kukla Tiyatrosu','Puppet theater','balloon'],farm:['BDS_FARM_PACK19','Güneşli Çiftlik','Sunny farm','sheep'],
  ocean:['BDS_OCEAN_PACK20','Okyanus Altı','Under the sea','fish'],space:['BDS_SPACE_EXPLORER_PACK21','Uzay Yolculuğu','Space trip','sun']};
const WD_GDESC={band:'8 enstrüman, "Bu kimin sesi?"',kitchen:'Malzeme seç, pişir, dostlarına ikram et',theater:'Perdeyi aç, masal çarkını çevir, sen anlat',farm:'Hayvanları sev, besle, sesini dinle',ocean:'Deniz canlıları ve 6 gizli hazine',space:'8 gezegen, roket ve ay arabası'};
let WD=null;
const wdPk=k=>window[WD_DEF[k][0]];
const wdOn=k=>!!(wdPk(k)&&mo14());
const wdFrN=id=>(FR_NAME[id]||[id,id]);
function wdSvg(sv,cls){return `<span class="${cls||'wd-i'}" aria-hidden="true">${jbClean(sv)}</span>`}
function wdBtn(attr,sv,tr,en,on){return `<button class="wd-b${on?' on':''}" ${attr} aria-label="${esc(tr)}">${wdSvg(sv)}<b>${esc(tr)}</b>${en?`<small lang="en">${esc(en)}</small>`:''}</button>`}
function wdAnim(el,m,ms){if(!el)return;clearTimeout(el._mt);if(el.querySelector('[data-rig]')){motion(el,m);el._mt=setTimeout(()=>motion(el,el.dataset.idle||'idle_alive'),ms||1600);return}
  if(moStill())return;MO_IDS.forEach(x=>el.classList.remove('bds-fx-'+x));void el.getBoundingClientRect();el.classList.add('bds-fx-'+m);el._mt=setTimeout(()=>el.classList.remove('bds-fx-'+m),ms||1600)}
function wdChars(m){document.querySelectorAll('#wdBody .jb-ch').forEach(c=>wdAnim(c,m))}
function wdHearts(host,ch){const st=$('wdBody').querySelector('.jb-stage');if(!st||moStill())return;const r=(host||st).getBoundingClientRect(),s=st.getBoundingClientRect();
  for(let i=0;i<5;i++){const d=document.createElement('span');d.className='wd-heart';d.textContent=ch||'♥';d.style.left=((r.left-s.left+r.width*(.2+.15*i))/s.width*100).toFixed(1)+'%';d.style.top=((r.top-s.top+r.height*.2)/s.height*100).toFixed(1)+'%';d.style.animationDelay=(i*.08)+'s';st.appendChild(d);setTimeout(()=>d.remove(),1400)}}
function wdSay(en,tr){try{guide(en,tr)}catch(e){}}
function openWorld(k){if(!wdPk(k)&&mo14()){pk2().then(()=>{if(wdPk(k))openWorld(k)});return}if(!wdOn(k))return;WD={k,uid:0};show('world');const d=WD_DEF[k];wdSay(d[2]+'!',d[1])}
function wdRender(){const b=$('wdBody');if(!b||!WD)return;moStill();$('wdTitle').textContent=WD_DEF[WD.k][1];WD_FN[WD.k][0](b)}
function wdTalesRow(filter){const L=jbTales().filter(filter),done=P.pjDone||{};return L.length?`<div class="wd-tales"><h3 class="tsh">📖 Masalları<small lang="en">Stories</small></h3><div class="tshelf pt-row">${L.map(t=>pjCard(t,done)).join('')}</div></div>`:''}
const wdY=()=>young()?' big':'';

// ---- Paket 16: Orman Müzik Grubu + "Bu Kimin Sesi?" ----
function wdBand(b){const M=wdPk('band'),calm=isCalm(),S=M.CONCERT_SCENES_2.find(x=>x.mode===(calm?'night':'day'))||M.CONCERT_SCENES_2[0];WD.calm=calm;
  const chars=S.bandSlots.map(s=>({id:s.charId,x:s.xPercent,y:s.yPercent,w:17,m:calm?'sleepy_yawn':'idle_alive'}));
  let low;if(WD.quiz){const Q=WD.quiz,c=M.SOUND_QUIZ_CARDS_4[Q.i];
    low=`<div class="wd-quiz"><div class="jb-text"><b lang="en">${esc(c.clueEn)}</b><span>${esc(c.clueTr)}</span></div>
      <div class="wd-row${wdY()}" role="group" aria-label="Bu kimin sesi?">${Q.opts.map(id=>{const q=M.SOUND_QUIZ_CARDS_4.find(x=>x.id===id);return wdBtn(`data-qz="${id}"`,M.renderSoundQuizSvg(id,{uid:'qz'+id}),q.trName,q.enName,Q.ok&&id===c.id)}).join('')}</div>
      <div class="jb-nav"><button class="round" id="wdQAgain" aria-label="Bir daha dinle">${uiIc('sound')||'🔊'}</button>${Q.ok?`<button class="btn jb-next" id="wdQNext">${qBtn(Q.i<M.SOUND_QUIZ_CARDS_4.length-1?'➡️':'🎵',Q.i<M.SOUND_QUIZ_CARDS_4.length-1?'Sıradaki ses':'Konsere dön')}</button>`:''}</div></div>`}
  else low=`<div class="wd-row${wdY()}" role="group" aria-label="Enstrümanlar">${M.INSTRUMENTS_8.map(i=>wdBtn(`data-inst="${i.id}" style="--ac:${i.accent}"`,M.renderInstrumentSvg(i.id,{uid:'in'+i.id}),i.trName,i.enName)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdQuiz">${qBtn('🎵','Bu kimin sesi?')}</button></div>`;
  b.innerHTML=jbStage({scene:M.renderConcertSceneSvg(S.id,{uid:'cs'}),hs:S.hotspots,chars})+low}
function wdQuizStart(i){const M=wdPk('band'),L=M.SOUND_QUIZ_CARDS_4,c=L[i],n=young()?2:L.length,others=shuf(L.filter(x=>x.id!==c.id)).slice(0,n-1).map(x=>x.id);
  WD.quiz={i,ok:false,opts:shuf([c.id].concat(others))};wdRender();wdQuizCue()}
function wdQuizCue(){const M=wdPk('band'),c=M.SOUND_QUIZ_CARDS_4[WD.quiz.i];try{M.playSoundQuizCue(c.id)}catch(e){}setTimeout(()=>{if(WD&&WD.quiz)wdSay(c.clueEn,c.clueTr)},900)}
function wdBandClick(e){const M=wdPk('band'),t=e.target;
  {const ib=t.closest('[data-inst]');if(ib){const i=M.INSTRUMENTS_8.find(x=>x.id===ib.dataset.inst);try{M.playInstrumentNote(i.id,{lullaby:WD.calm})}catch(x){}
    const ch=$('wdBody').querySelector(`[data-jbch="${i.assignedDefault}"]`);wdAnim(ch,WD.calm?'warm_hug':'clap_dance');jbBubble(ch,i.soundWordTr);wdAnim(ib,'joy_bounce',900);
    setTimeout(()=>{try{say(i.enName)}catch(x){}},450);try{heard(i.enName,i.trName,'band',[i.id])}catch(x){}return}}
  if(t.closest('#wdQuiz')){SFX.tap();wdQuizStart(0);return}
  if(t.closest('#wdQAgain')){SFX.tap();wdQuizCue();return}
  if(t.closest('#wdQNext')){SFX.tap();const n=WD.quiz.i+1;if(n<M.SOUND_QUIZ_CARDS_4.length)wdQuizStart(n);else{WD.quiz=null;wdRender();wdSay('What a concert!','Ne güzel konser!')}return}
  {const q=t.closest('[data-qz]');if(q&&WD.quiz&&!WD.quiz.ok){const c=M.SOUND_QUIZ_CARDS_4[WD.quiz.i];
    if(q.dataset.qz===c.id){WD.quiz.ok=true;SFX.ok();wdRender();wdChars('joy_bounce');wdSay(`Yes! The ${c.enName}!`,`Evet! ${c.trName}!`);try{heard(c.enName,c.trName,'band',[c.id])}catch(x){}}
    else{wdAnim(q,'curious_lean',900);try{M.playSoundQuizCue(c.id)}catch(x){}wdSay('Listen again!','Bir daha dinle!')}return}}}

// ---- Paket 17: Neşeli Mutfak & Piknik ----
const WD_GUESTS=['pipo','lulu','toto'];
function wdKitchen(b){const M=wdPk('kitchen');WD.sc=WD.sc||'cozy_kitchen';WD.ing=WD.ing||[];WD.guest=WD.guest||'pipo';const S=M.KITCHEN_SCENES_2.find(x=>x.id===WD.sc);
  const bowl=WD.ing.map(id=>wdSvg(M.renderIngredientSvg(id,{uid:'bw'+id}),'wd-bw')).join('')+(WD.tool?wdSvg(M.renderKitchenToolSvg(WD.tool,{uid:'bwt'}),'wd-bw wd-bwt'):'');
  b.innerHTML=jbStage({scene:M.renderKitchenSceneSvg(S.id,{uid:'ks'}),hs:S.hotspots,friend:WD.guest})+
    `<div class="wd-bowl" aria-live="polite"><span class="wd-bowl-l" aria-hidden="true">🥣</span>${bowl||'<span class="small">Malzeme seç</span>'}</div>
    <div class="wd-row${wdY()}" role="group" aria-label="Malzemeler">${M.INGREDIENTS_12.map(i=>wdBtn(`data-ing="${i.id}"`,M.renderIngredientSvg(i.id,{uid:'ig'+i.id}),i.trName,i.enName,WD.ing.includes(i.id))).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Mutfak aletleri">${M.KITCHEN_TOOLS_4.map(t=>wdBtn(`data-ktool="${t.id}"`,M.renderKitchenToolSvg(t.id,{uid:'kt'+t.id}),t.trName,t.enName,WD.tool===t.id)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdServe"${WD.ing.length?'':' disabled'}>${qBtn('🍽️',wdFrN(WD.guest)[0]+' tadına baksın')}</button><button class="btn wd-act" id="wdScene">${WD.sc==='cozy_kitchen'?qBtn('🧺','Pikniğe çık'):qBtn('🏠','Mutfağa dön')}</button></div>`}
function wdKitchenClick(e){const M=wdPk('kitchen'),t=e.target;
  {const ib=t.closest('[data-ing]');if(ib){const i=M.INGREDIENTS_12.find(x=>x.id===ib.dataset.ing),k=WD.ing.indexOf(i.id);SFX.pop();
    if(k>=0)WD.ing.splice(k,1);else{WD.ing.push(i.id);if(WD.ing.length>3)WD.ing.shift();wdSay(`${i.enName}! ${i.wordEn}!`,`${i.trName}, ${i.wordTr.toLocaleLowerCase('tr')}!`);try{heard(i.enName,i.trName,'kitchen',[i.id])}catch(x){}}
    wdRender();return}}
  {const tb=t.closest('[data-ktool]');if(tb){const k=M.KITCHEN_TOOLS_4.find(x=>x.id===tb.dataset.ktool);WD.tool=k.id;SFX.pop();wdRender();wdAnim($('wdBody').querySelector('[data-jbch="bobo"]'),'tool_action');wdSay(k.verbEn,k.verbTr);return}}
  if(t.closest('#wdServe')){if(!WD.ing.length)return;const r=M.evaluateRecipeTaste(WD.ing.slice(),WD.tool||'mixing_bowl'),g=$('wdBody').querySelector(`[data-jbch="${WD.guest}"]`);SFX.ok();
    wdAnim(g,r.motion,2200);jbBubble(g,r.replyTr);if(r.particle==='hearts')wdHearts(g,'♥');wdSay(r.replyEn,r.replyTr);
    P.kitchenN=(P.kitchenN||0)+1;save();WD.ing=[];WD.tool=null;const gi=WD_GUESTS.indexOf(WD.guest);setTimeout(()=>{if(!WD||WD.k!=='kitchen'||scr!=='world')return;WD.guest=WD_GUESTS[(gi+1)%3];wdRender()},2600);
    $('wdBody').querySelector('.wd-bowl').innerHTML='<span class="wd-bowl-l" aria-hidden="true">🥣</span><span class="small">Afiyet olsun!</span>';$('wdServe').disabled=true;return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='cozy_kitchen'?'garden_picnic':'cozy_kitchen';wdRender();const S=M.KITCHEN_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

// ---- Paket 18: Kadife Kukla Tiyatrosu + Masal Çarkı (Kim? Nerede? Sürpriz ne?) ----
function wdTheater(b){const M=wdPk('theater');WD.bd=WD.bd||M.THEATER_BACKDROPS_4[0].id;const bd=M.THEATER_BACKDROPS_4.find(x=>x.id===WD.bd),pr=WD.prop&&M.STORY_SURPRISES_6.find(x=>x.id===WD.prop);
  const extra=WD.open&&pr?`<div class="jb-prop on wd-propst" aria-hidden="true">${jbClean(M.renderStorySurpriseSvg(pr.id,{uid:'tp'}))}</div>`:'';
  b.innerHTML=jbStage({scene:M.renderPuppetStageSvg(bd.id,{uid:'th',curtainsOpen:!!WD.open}),cls:'jb-theater'+(WD.open?' open':''),noBobo:!WD.open,friend:WD.open?(WD.who||'lulu'):null,extra})+
    (WD.open?`${WD.spun?`<div class="wd-wheel"><div class="wd-wh"><i aria-hidden="true">👤</i><b>${esc(wdFrN(WD.who)[0])}</b><small>Kim?</small></div><div class="wd-wh"><i aria-hidden="true">🏰</i><b>${esc(bd.trName)}</b><small>Nerede?</small></div><div class="wd-wh">${wdSvg(M.renderStorySurpriseSvg(pr.id,{uid:'tw'}),'wd-whi')}<b>${esc(pr.trName)}</b><small>Sürpriz ne?</small></div></div>
      <div class="jb-text"><b>${esc(bd.promptTr)}</b><span>Şimdi sen anlat: kim, nerede, ne oldu?</span></div>`:''}
      <div class="jb-acts"><button class="btn wd-act" id="wdSpin">${qBtn('🎡',WD.spun?'Çarkı yine çevir':'Masal Çarkı')}</button>${WD.spun?`<button class="btn wd-act" id="wdTold">${qBtn('🗣️','Ben anlattım!')}</button>`:''}</div>`
    :`<div class="jb-acts"><button class="btn wd-act wd-curtain" id="wdCurtain">${qBtn('🎭','Perdeyi aç')}</button></div>`)+
    wdTalesRow(t=>t.fam==='fest')}
function wdTheaterClick(e){const M=wdPk('theater'),t=e.target;
  if(t.closest('#wdCurtain')){SFX.ok();WD.open=true;wdRender();wdChars('joy_bounce');wdSay('The curtain opens!','Perde açılıyor!');return}
  if(t.closest('#wdSpin')){SFX.flip&&SFX.flip();const who=shuf(WD_GUESTS)[0],bd=shuf(M.THEATER_BACKDROPS_4)[0],pr=shuf(M.STORY_SURPRISES_6)[0];WD.who=who;WD.bd=bd.id;WD.prop=pr.id;WD.spun=true;wdRender();wdChars('curious_lean');
    wdSay(`${wdFrN(who)[1]}, in the ${bd.enName}. Surprise! ${pr.enName}!`,`${wdFrN(who)[0]}, ${bd.trName}. ${pr.sparkTr}`);try{heard(pr.enName,pr.trName,'theater',[pr.id])}catch(x){}return}
  if(t.closest('#wdTold')){SFX.win?SFX.win():SFX.ok();wdChars('clap_dance');wdHearts(null,'★');P.toldN=(P.toldN||0)+1;save();wdSay('What a wonderful story!','Ne güzel anlattın! Alkışlar senin için!');return}}

// ---- Paket 19: Güneşli Çiftlik (8 hayvan, 4 bakım aracı; her hayvanın sevdiği bakım) ----
function wdFarm(b){const M=wdPk('farm');WD.sc=WD.sc||'morning_barn';WD.an=WD.an||M.FARM_ANIMALS_8[0].id;const S=M.FARM_SCENES_2.find(x=>x.id===WD.sc),a=M.FARM_ANIMALS_8.find(x=>x.id===WD.an);
  const star=`<button class="wd-it wd-star" data-an="${a.id}" style="left:68%;top:60%;width:22%" aria-label="${esc(a.trName)}">${jbClean(M.renderFarmAnimalSvg(a.id,{uid:'fa'}))}</button>`;
  b.innerHTML=jbStage({scene:M.renderFarmSceneSvg(S.id,{uid:'fs'}),hs:S.hotspots,extra:star})+
    `<div class="wd-row${wdY()}" role="group" aria-label="Hayvanlar">${M.FARM_ANIMALS_8.map(x=>wdBtn(`data-an="${x.id}"`,M.renderFarmAnimalSvg(x.id,{uid:'fp'+x.id}),x.trName,x.enName,x.id===a.id)).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Bakım">${M.FARM_CARE_PROPS_4.map(c=>wdBtn(`data-fcare="${c.id}"`,M.renderFarmCarePropSvg(c.id,{uid:'fc'+c.id}),c.trName,c.enName,WD.hint&&c.id===a.favCare)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='morning_barn'?qBtn('🦆','Ördek göletine git'):qBtn('🏡','Ahıra dön')}</button></div>`+wdTalesRow(t=>t.realm==='farm')}
function wdFarmClick(e){const M=wdPk('farm'),t=e.target;
  {const ab=t.closest('[data-an]');if(ab){const a=M.FARM_ANIMALS_8.find(x=>x.id===ab.dataset.an);if(WD.an!==a.id){WD.an=a.id;WD.hint=false;wdRender()}
    try{M.playFarmAnimalCue(a.id)}catch(x){}const st=$('wdBody').querySelector('.wd-star');wdAnim(st,'joy_bounce',1000);jbBubble(st,a.soundTr);wdSay(`${a.enName}! ${a.soundEn}`,a.factTr);try{heard(a.enName,a.trName,'farm',[a.id])}catch(x){}return}}
  {const cb=t.closest('[data-fcare]');if(cb){const a=M.FARM_ANIMALS_8.find(x=>x.id===WD.an),c=M.FARM_CARE_PROPS_4.find(x=>x.id===cb.dataset.fcare),st=$('wdBody').querySelector('.wd-star');
    if(c.id===a.favCare){SFX.ok();WD.hint=false;wdRender();const s2=$('wdBody').querySelector('.wd-star');wdAnim(s2,'joy_bounce',1600);wdHearts(s2,'♥');wdAnim($('wdBody').querySelector('[data-jbch="bobo"]'),'clap_dance');
      jbBubble(s2,c.verbTr);wdSay(`Yummy! Thank you!`,`${a.trName} çok sevindi!`);P.farmLove=P.farmLove||{};P.farmLove[a.id]=(P.farmLove[a.id]||0)+1;save();try{heard(c.enName,c.trName,'farm',[c.id])}catch(x){}}
    else{SFX.pop();wdAnim(st,'curious_lean',1200);WD.hint=true;wdSay('Hmm, something else?','Hımm, başka bir şey mi istiyor?');$('wdBody').querySelectorAll('[data-fcare]').forEach(x=>x.classList.toggle('on',x.dataset.fcare===a.favCare))}return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='morning_barn'?'duck_pond':'morning_barn';wdRender();const S=M.FARM_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

// ---- Paket 20: Okyanus Altı Keşif (8 canlı + 6 gizli hazine; 6/6 kutlama) ----
const OC_AT=[[16,30],[38,22],[62,30],[84,24],[24,58],[50,52],[74,60],[90,50]],OC_TR=[[8,84],[30,90],[47,80],[64,88],[80,82],[95,72]];
function wdOcean(b){const M=wdPk('ocean');WD.sc=WD.sc||(isCalm()?'twilight_lagoon':'coral_reef');P.oceanTr=P.oceanTr||[];
  const cr=M.SEA_CREATURES_8.map((c,i)=>`<button class="wd-it wd-swim" data-sea="${c.id}" style="left:${OC_AT[i][0]}%;top:${OC_AT[i][1]}%;width:13%;animation-delay:${(i*.37).toFixed(2)}s" aria-label="${esc(c.trName)}">${jbClean(M.renderSeaCreatureSvg(c.id,{uid:'sc'+c.id}))}</button>`).join('');
  const tr=M.OCEAN_TREASURES_6.map((x,i)=>P.oceanTr.includes(x.id)?'':`<button class="wd-it wd-tr" data-otr="${x.id}" style="left:${OC_TR[i][0]}%;top:${OC_TR[i][1]}%;width:9%" aria-label="Gizli hazine">${jbClean(M.renderOceanTreasureSvg(x.id,{uid:'ot'+x.id}))}</button>`).join('');
  const all=P.oceanTr.length>=M.OCEAN_TREASURES_6.length;
  b.innerHTML=jbStage({scene:M.renderOceanSceneSvg(WD.sc,{uid:'os'}),noBobo:true,extra:cr+tr})+
    `<div class="wd-tray" aria-label="Hazine sandığı: ${P.oceanTr.length} / 6"><b class="wd-cnt">${P.oceanTr.length} / 6</b>${M.OCEAN_TREASURES_6.map(x=>P.oceanTr.includes(x.id)?wdSvg(M.renderOceanTreasureSvg(x.id,{uid:'oy'+x.id}),'wd-trs got'):'<span class="wd-trs" aria-hidden="true">?</span>').join('')}</div>
    <div class="jb-acts">${all?`<button class="btn wd-act" id="wdHide">${qBtn('🫧','Hazineleri yeniden sakla')}</button>`:''}<button class="btn wd-act" id="wdScene">${WD.sc==='coral_reef'?qBtn('🌙','Akşam lagününe yüz'):qBtn('🐠','Mercan resifine dön')}</button></div>`+wdTalesRow(t=>t.realm==='ocean')}
function wdOceanClick(e){const M=wdPk('ocean'),t=e.target;
  {const sb=t.closest('[data-sea]');if(sb){const c=M.SEA_CREATURES_8.find(x=>x.id===sb.dataset.sea);try{M.playOceanBubbleCue(c.freqHz)}catch(x){}wdAnim(sb,'joy_bounce',1100);jbBubble(sb,c.factTr);wdSay(`${c.enName}!`,`${c.trName}! ${c.soundTr}`);try{heard(c.enName,c.trName,'ocean',[c.id])}catch(x){}return}}
  {const tb=t.closest('[data-otr]');if(tb){const x=M.OCEAN_TREASURES_6.find(q=>q.id===tb.dataset.otr);if(!P.oceanTr.includes(x.id))P.oceanTr.push(x.id);save();SFX.ok();try{M.playOceanBubbleCue(660)}catch(q){}
    const all=P.oceanTr.length>=M.OCEAN_TREASURES_6.length;wdRender();const st=$('wdBody').querySelector('.jb-stage');wdHearts(null,'✦');
    if(all){wdSay('You found all six treasures!','Altı hazinenin hepsini buldun!');st.classList.add('wd-party');stkGet('golden_star')}else wdSay(`${x.enName}!`,x.funTr);try{heard(x.enName,x.trName,'ocean',[x.id])}catch(q){}return}}
  if(t.closest('#wdHide')){SFX.tap();P.oceanTr=[];save();wdRender();wdSay('The treasures are hiding again!','Hazineler yeniden saklandı!');return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='coral_reef'?'twilight_lagoon':'coral_reef';wdRender();const S=M.OCEAN_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

// ---- Paket 21: Uzay Yolculuğu (8 gezegen, roket + ay arabası) ----
const SP_AT=[[12,24],[30,40],[45,18],[60,38],[76,20],[90,40],[22,68],[86,72]];
function wdSpace(b){const M=wdPk('space');WD.sc=WD.sc||'star_meadow';P.spaceSeen=P.spaceSeen||[];
  const pl=M.SOLAR_PLANETS_8.map((p,i)=>`<button class="wd-it wd-orb" data-pl="${p.id}" style="left:${SP_AT[i][0]}%;top:${SP_AT[i][1]}%;width:${p.id==='sun'||p.id==='jupiter'?14:11}%;animation-delay:${(i*.5).toFixed(1)}s" aria-label="${esc(p.trName)}">${jbClean(M.renderPlanetSvg(p.id,{uid:'pl'+p.id}))}</button>`).join('');
  const gear=`<div class="wd-gear wd-rocket" aria-hidden="true">${jbClean(M.renderSpaceGearSvg('star_rocket',{uid:'gr'}))}</div><div class="wd-gear wd-rover" aria-hidden="true">${jbClean(M.renderSpaceGearSvg('moon_rover',{uid:'gv'}))}</div>`;
  b.innerHTML=jbStage({scene:M.renderSpaceSceneSvg(WD.sc,{uid:'ss'}),chars:[{id:'bobo',x:52,y:80,w:16}],extra:pl+gear})+
    `<div class="wd-tray"><b class="wd-cnt">🪐 ${P.spaceSeen.length} / 8</b><span class="small">gezegen ziyaret edildi</span></div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Uzay araçları">${M.SPACE_GEAR_2.map(g=>wdBtn(`data-gear="${g.id}"`,M.renderSpaceGearSvg(g.id,{uid:'gb'+g.id}),g.trName,g.enName)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='star_meadow'?qBtn('🌕','Ay pikniğine git'):qBtn('✨','Yıldız tarlasına dön')}</button></div>`+wdTalesRow(t=>t.realm==='space')}
function wdSpaceClick(e){const M=wdPk('space'),t=e.target;
  {const pb=t.closest('[data-pl]');if(pb){const p=M.SOLAR_PLANETS_8.find(x=>x.id===pb.dataset.pl);try{M.playSpaceChimeCue(p.freqHz)}catch(x){}wdAnim(pb,'joy_bounce',1100);jbBubble(pb,p.factTr);
    wdAnim($('wdBody').querySelector('[data-jbch="bobo"]'),'curious_lean');wdSay(`${p.enName}!`,`${p.trName}! ${p.factTr}`);try{heard(p.enName,p.trName,'space',[p.id])}catch(x){}
    if(!P.spaceSeen.includes(p.id)){P.spaceSeen.push(p.id);save();const c=$('wdBody').querySelector('.wd-cnt');if(c)c.textContent=`🪐 ${P.spaceSeen.length} / 8`;if(P.spaceSeen.length===8){stkGet('star_rocket');wdHearts(null,'★')}}return}}
  {const gb=t.closest('[data-gear]');if(gb){const g=M.SPACE_GEAR_2.find(x=>x.id===gb.dataset.gear),el=$('wdBody').querySelector(g.id==='star_rocket'?'.wd-rocket':'.wd-rover');SFX.ok();try{M.playSpaceChimeCue(g.id==='star_rocket'?392:330)}catch(x){}
    if(el&&!moStill()){el.classList.remove('go');void el.getBoundingClientRect();el.classList.add('go')}jbBubble(el,g.actionTr);wdChars('joy_bounce');wdSay(g.id==='star_rocket'?'Three, two, one... blast off!':'Bounce, bounce! Moon rover!',g.actionTr);try{heard(g.enName,g.trName,'space',[g.id])}catch(x){}return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='star_meadow'?'moon_picnic':'star_meadow';wdRender();const S=M.SPACE_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

$('wdBody').addEventListener('click',e=>{if(!WD||!e.target.closest)return;const t=e.target;
  {const r=t.closest('[data-pj]');if(r){SFX.tap();openPjTale(r.dataset.pj);return}}
  {const h=t.closest('[data-jbhs]');if(h){jbHot(h);return}}
  WD_FN[WD.k][1](e);
  if(e.defaultPrevented)return;{const c=t.closest('[data-jbch]');if(c&&!t.closest('#wdBody .wd-b')){SFX.pop();tickle(c,e)}}});
RENDER.world=()=>{if(!WD)show('games');else wdRender()};
KIDS.push('world');
// =============== Paket 22–30: Rutin, Oyun Parkı, Doğum Günü, Doğa Kampı, Gökkuşağı Laboratuvarı, Doğa Pasaportu, Dinozor Vadisi, Masal Treni, Bilim Bahçesi ===============
Object.assign(WD_DEF,{routine:['BDS_ROUTINE_PACK22','Sabah-Akşam Rutini','My routine','sun'],park:['BDS_PLAY_PARK_PACK23','Oyun Parkı','Play park','star'],party:['BDS_PARTY_PACK24','Doğum Günü Şenliği','Birthday party','balloon'],
  camp:['BDS_CAMP_PACK25','Doğa Kampı','Nature camp','apple'],weather:['BDS_WEATHER_PACK26','Gökkuşağı Laboratuvarı','Rainbow lab','sun'],passport:['BDS_NATURE_PASSPORT_PACK27','Doğa Pasaportu','Nature passport','star'],
  dino:['BDS_DINO_PACK28','Dinozor Vadisi','Dino valley','turtle'],train:['BDS_TRAIN_PACK29','Masal Treni','Story train','duck'],science:['BDS_SCIENCE_PACK30','Bilim Bahçesi','Science garden','apple']});
Object.assign(WD_GDESC,{routine:'Diş, banyo, pijama: madalyonlu rutin',park:'Noktaları say, şekli bul',party:'Mumları üfle, balonları uçur',camp:'8 kamp aracı, 6 orman hazinesi',weather:'Hava durumu ve renk karıştırma',passport:'8 pul ve uçurtma tepesi',
  dino:'6 dost dinozor, fosil kazısı',train:'Vagonları birleştir, geziye çık',science:'Tohumdan ayçiçeğine'});
const WD_ICO={band:()=>wdPk('band').renderInstrumentSvg('xylophone',{uid:'gi1'}),kitchen:()=>wdPk('kitchen').renderIngredientSvg('strawberry',{uid:'gi2'}),theater:()=>wdPk('theater').renderStorySurpriseSvg('rainbow_train',{uid:'gi3'}),
  farm:()=>wdPk('farm').renderFarmAnimalSvg('sheep',{uid:'gi4'}),ocean:()=>wdPk('ocean').renderSeaCreatureSvg('whale',{uid:'gi5'}),space:()=>wdPk('space').renderPlanetSvg('saturn',{uid:'gi6'}),
  routine:()=>wdPk('routine').renderRoutineStepSvg('toothbrush',{uid:'gi7'}),park:()=>wdPk('park').renderShapeFriendSvg('star',{uid:'gi8'}),party:()=>wdPk('party').renderPartyItemSvg('birthday_cake',{uid:'gi9'}),
  camp:()=>wdPk('camp').renderCampGearSvg('tent',{uid:'gi10'}),weather:()=>wdPk('weather').renderWeatherFriendSvg('rainbow',{uid:'gi11'}),passport:()=>wdPk('passport').renderExplorerStampSvg('kite_flyer',{uid:'gi12'}),
  dino:()=>wdPk('dino').renderFriendlyDinoSvg('baby_rex',{uid:'gi13'}),train:()=>wdPk('train').renderTrainCarSvg('engine',{uid:'gi14'}),science:()=>wdPk('science').renderPlantStageSvg('sunflower',{uid:'gi15'})};
const WD_FN={band:[wdBand,wdBandClick],kitchen:[wdKitchen,wdKitchenClick],theater:[wdTheater,wdTheaterClick],farm:[wdFarm,wdFarmClick],ocean:[wdOcean,wdOceanClick],space:[wdSpace,wdSpaceClick]};
const wdSc=(k,id)=>wdPk(k)[{routine:'renderHomeSceneSvg',park:'renderPlaySceneSvg',party:'renderPartySceneSvg',camp:'renderCampSceneSvg',weather:'renderSkySceneSvg',passport:'renderFestivalSceneSvg',dino:'renderDinoSceneSvg',train:'renderTravelSceneSvg',science:'renderScienceSceneSvg'}[k]](id,{uid:'s'+k});
const wdBo=()=>$('wdBody').querySelector('[data-jbch="bobo"]');
const wdCue=(fn,...a)=>{try{fn(...a)}catch(e){}};
// gizli öğe avı (kamp ve fosil kazısı): sahnede saklı, bulunan sandığa geçer, hepsi bulununca kutlama
function huntExtra(key,items,render,spots){P[key]=P[key]||[];return items.map((x,i)=>P[key].includes(x.id)?'':`<button class="wd-it wd-tr" data-hunt="${x.id}" style="left:${spots[i][0]}%;top:${spots[i][1]}%;width:9%" aria-label="Gizli hazine">${jbClean(render(x.id))}</button>`).join('')}
function huntTray(key,items,render){const n=(P[key]||[]).length;return `<div class="wd-tray" aria-label="Bulunanlar: ${n} / ${items.length}"><b class="wd-cnt">${n} / ${items.length}</b>${items.map(x=>(P[key]||[]).includes(x.id)?wdSvg(render(x.id),'wd-trs got'):'<span class="wd-trs" aria-hidden="true">?</span>').join('')}</div>`}
function huntTap(b,key,items,line,done){const x=items.find(q=>q.id===b.dataset.hunt);if(!x)return;P[key]=P[key]||[];if(!P[key].includes(x.id))P[key].push(x.id);save();SFX.ok();wdRender();wdHearts(null,'✦');
  if(P[key].length>=items.length){wdChars('clap_dance');done()}else line(x);try{heard(x.enName,x.trName,WD.k,[x.id])}catch(e){}}
// Doğa Pasaportu (Paket 27): pullar oyunun doğal anlarında kazanılır
const STAMP_HINT={tent_builder:"Doğa Kampı'nda çadır kur",bird_watcher:'Kampta dürbünle bak',rainbow_painter:"Gökkuşağı Laboratuvarı'nda gökkuşağına dokun",color_wizard:'Üç yeni renk karıştır',
  firefly_friend:'Kampta ateşböceği kavanozuna dokun',snow_sculptor:'Karlı havaya dokun',kite_flyer:"Uçurtma Tepesi'nde uçurtma uçur",forest_keeper:'Kampta 6 orman hazinesini bul'};
function stampGet(id){const M=window.BDS_NATURE_PASSPORT_PACK27;if(!M||!P)return;P.passport=P.passport||{};if(P.passport[id])return;const st=M.EXPLORER_STAMPS_8.find(x=>x.id===id);if(!st)return;
  P.passport[id]=dk();save();wdCue(M.playStampUnlockCue);setTimeout(()=>{try{toast(`Pasaporta yeni pul: ${st.trName} ✨`)}catch(e){}},700)}

// ---- Paket 22: Sabah-Akşam Rutini (8 adım, 4 madalyon) ----
function rtnDay(){P.rtn=P.rtn&&P.rtn.d===dk()?P.rtn:{d:dk(),s:{}};return P.rtn.s}
function wdRoutine(b){const M=wdPk('routine');if(!WD.per)WD.per=isCalm()||nowMin()>=17*60?'evening':'morning';const done=rtnDay(),steps=M.ROUTINE_STEPS_8.filter(s=>s.period==='both'||s.period===WD.per);P.rtnBadge=P.rtnBadge||{};
  b.innerHTML=jbStage({scene:wdSc('routine',WD.per==='evening'?'cozy_bedroom':'bubble_bath'),friend:WD.per==='evening'?'lulu':'pipo',friendMotion:WD.per==='evening'?'sleepy_yawn':'idle_alive'})+
    `<div class="wd-row${wdY()}" role="group" aria-label="${WD.per==='evening'?'Akşam':'Sabah'} rutini">${steps.map((s,i)=>wdBtn(`data-rstep="${s.id}"`,M.renderRoutineStepSvg(s.id,{uid:'rs'+s.id}),`${i+1}. ${s.verbTr}`,s.enName,done[s.id])).join('')}</div>
    <div class="wd-tray" aria-label="Madalyonlar"><b class="wd-cnt" aria-hidden="true">🏅</b>${M.ROUTINE_BADGES_4.map(x=>P.rtnBadge[x.id]?`<span class="wd-trs got" title="${esc(x.trName)}">${jbClean(M.renderRoutineBadgeSvg(x.id,{uid:'rb'+x.id}))}</span>`:'<span class="wd-trs" aria-hidden="true">?</span>').join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdPer">${WD.per==='morning'?qBtn('🌙','Akşam rutini'):qBtn('☀️','Sabah rutini')}</button></div>`+wdTalesRow(t=>t.fam==='party'&&/bath|bedroom/.test(t.stageType))}
function wdRoutineClick(e){const M=wdPk('routine'),t=e.target;
  {const sb=t.closest('[data-rstep]');if(sb){const s=M.ROUTINE_STEPS_8.find(x=>x.id===sb.dataset.rstep),done=rtnDay(),nb=!P.rtnBadge[s.badgeId];done[s.id]=1;if(nb)P.rtnBadge[s.badgeId]=dk();save();wdRender();
    wdCue(M.playRoutineCheerCue,s.freqHz);const bo=wdBo();wdAnim(bo,s.motion);jbBubble(bo,s.cheerTr);wdSay(`${s.enName}!`,`${s.verbTr} ${s.cheerTr}`);try{heard(s.enName,s.trName,'routine',[s.id])}catch(x){}
    if(nb){const bd=M.ROUTINE_BADGES_4.find(x=>x.id===s.badgeId);wdHearts(null,'★');setTimeout(()=>{try{toast(`Yeni madalyon: ${bd.trName} 🏅`)}catch(x){}},600)}
    const all=M.ROUTINE_STEPS_8.filter(x=>x.period==='both'||x.period===WD.per).every(x=>done[x.id]);if(all)setTimeout(()=>{if(WD&&WD.k==='routine'){wdChars('clap_dance');wdSay('All done! Great job!','Rutin tamam! Harikasın!')}},2200);return}}
  if(t.closest('#wdPer')){SFX.tap();WD.per=WD.per==='morning'?'evening':'morning';wdRender();wdSay(WD.per==='morning'?'Good morning!':'Good night routine!',WD.per==='morning'?'Günaydın! Sabah rutini.':'Akşam rutini.');return}}

// ---- Paket 23: Oyun Parkı (1–10 noktalı sayma balonları + şekil bul) ----
function wdPark(b){const M=wdPk('park');WD.pm=WD.pm||'count';
  if(WD.pm==='count'){const N=young()?5:10;WD.next=WD.next||1;const L=M.NUMBER_BALLOONS_10.slice(0,N),T=L[WD.next-1];
    const bl=L.map((x,i)=>x.n<WD.next?'':`<button class="wd-it wd-swim wd-bal" data-num="${x.n}" style="left:${(8+i*(84/(N-1))).toFixed(1)}%;top:${i%2?44:24}%;width:${N>5?9:12}%;animation-delay:${(i*.3).toFixed(1)}s" aria-label="Balon">${jbClean(M.renderNumberBalloonSvg(x.n,{uid:'nb'+x.n}))}</button>`).join('');
    b.innerHTML=jbStage({scene:wdSc('park','treehouse_park'),chars:[{id:'bobo',x:30,y:84,w:15},{id:'pipo',x:70,y:86,w:13}],extra:bl})+
      (T?`<div class="jb-text"><b lang="en">Find ${T.enName.toLowerCase()}!</b><span>${esc(T.trName)} noktalı balonu bul ve say!</span></div>`:`<div class="jb-text"><b lang="en">You counted to ${N}!</b><span>${N}'e kadar saydın!</span></div><div class="jb-acts"><button class="btn wd-act" id="wdAgain">${qBtn('🎈','Yeniden say')}</button></div>`)}
  else{const L=M.SHAPE_FRIENDS_6;if(!WD.shape||!WD.opts){WD.shape=shuf(L)[0].id;WD.opts=shuf([WD.shape].concat(shuf(L.filter(x=>x.id!==WD.shape)).slice(0,young()?2:5).map(x=>x.id)))}const T=L.find(x=>x.id===WD.shape);
    b.innerHTML=jbStage({scene:wdSc('park','wooden_puzzle'),chars:[{id:'bobo',x:14,y:80,w:15},{id:'lulu',x:86,y:80,w:13}]})+
      `<div class="jb-text"><b lang="en">Find the ${T.enName.toLowerCase()}!</b><span>${esc(T.trName)} hangisi? ${esc(T.clueTr)}</span></div>
      <div class="wd-row${wdY()}" role="group" aria-label="Şekiller">${WD.opts.map(id=>{const q=L.find(x=>x.id===id);return wdBtn(`data-shape="${id}"`,M.renderShapeFriendSvg(id,{uid:'sh'+id}),q.trName,q.enName)}).join('')}</div>`}
  b.innerHTML+=`<div class="jb-acts"><button class="btn wd-act" id="wdPm">${WD.pm==='count'?qBtn('🔺','Şekil bul'):qBtn('🎈','Balon say')}</button></div>`+wdTalesRow(t=>t.fam==='party'&&t.stageType==='park')}
function wdParkAsk(){const M=wdPk('park');if(WD.pm==='count'){const T=M.NUMBER_BALLOONS_10[WD.next-1];if(T&&WD.next<=(young()?5:10))wdSay(`Find ${T.enName.toLowerCase()}!`,`${T.trName} noktalı balonu bul!`)}else{const T=M.SHAPE_FRIENDS_6.find(x=>x.id===WD.shape);wdSay(`Find the ${T.enName.toLowerCase()}!`,`${T.trName} hangisi?`)}}
function wdParkClick(e){const M=wdPk('park'),t=e.target;
  {const nb=t.closest('[data-num]');if(nb){const n=+nb.dataset.num,x=M.NUMBER_BALLOONS_10[n-1];
    if(n===WD.next){wdCue(M.playCountNote,x.freqHz);SFX.pop();WD.next++;wdRender();wdAnim(wdBo(),'joy_bounce');try{say(x.enName)}catch(q){}try{heard(x.enName,x.trName,'park',['n'+n])}catch(q){}
      if(WD.next>(young()?5:10)){wdChars('clap_dance');wdHearts(null,'★');setTimeout(()=>wdSay(`You counted to ${young()?5:10}!`,`${young()?5:10}'e kadar saydın!`),700)}else setTimeout(()=>{if(WD&&WD.k==='park')wdParkAsk()},900)}
    else{wdAnim(nb,'curious_lean',900);const T=M.NUMBER_BALLOONS_10[WD.next-1];wdSay(`That is ${x.enName.toLowerCase()}. Find ${T.enName.toLowerCase()}!`,`Bu ${x.trName.toLocaleLowerCase('tr')}. ${T.trName} noktalı balonu bul!`);
      const g=$('wdBody').querySelector(`[data-num="${WD.next}"]`);if(g){g.classList.add('hint');setTimeout(()=>g.classList.remove('hint'),1800)}}return}}
  if(t.closest('#wdAgain')){SFX.tap();WD.next=1;wdRender();wdParkAsk();return}
  {const sb=t.closest('[data-shape]');if(sb){const L=M.SHAPE_FRIENDS_6,q=L.find(x=>x.id===sb.dataset.shape),T=L.find(x=>x.id===WD.shape);
    if(q.id===T.id){SFX.ok();wdAnim(sb,'joy_bounce');wdChars('joy_bounce');jbBubble(wdBo(),T.clueTr);wdSay(`Yes! The ${T.enName.toLowerCase()}!`,`Evet! ${T.trName}!`);try{heard(T.enName,T.trName,'park',[T.id])}catch(x){}
      WD.shape=null;WD.opts=null;setTimeout(()=>{if(WD&&WD.k==='park'&&WD.pm==='shape'){wdRender();wdParkAsk()}},2400)}
    else{wdAnim(sb,'curious_lean',900);wdSay(`That is a ${q.enName.toLowerCase()}. Find the ${T.enName.toLowerCase()}!`,`Bu ${q.trName.toLocaleLowerCase('tr')}. ${T.trName} hangisi?`)}return}}
  if(t.closest('#wdPm')){SFX.tap();WD.pm=WD.pm==='count'?'shape':'count';WD.next=1;WD.shape=null;WD.opts=null;wdRender();wdParkAsk();return}}

// ---- Paket 24: Doğum Günü Şenliği (mum üfleme + 8 parti öğesi) ----
const PARTY_MO={balloon_bunch:'joy_bounce',gift_box:'curious_lean',party_hat:'clap_dance',confetti_popper:'joy_bounce',pinata_star:'giggle_wiggle',lemonade_jug:'warm_hug',friendship_banner:'clap_dance'};
function wdParty(b){const M=wdPk('party');if(WD.lit==null)WD.lit=true;
  const cake=`<button class="wd-it wd-cake" data-pitem="birthday_cake" style="left:50%;top:62%;width:19%" aria-label="Mumlu pasta">${jbClean(M.renderPartyItemSvg('birthday_cake',{uid:'pk',candlesLit:WD.lit}))}</button>`;
  b.innerHTML=jbStage({scene:wdSc('party',isCalm()?'party_evening':'party_garden'),chars:[{id:'bobo',x:24,y:70,w:17},{id:'pipo',x:74,y:72,w:14},{id:'lulu',x:90,y:68,w:12}],extra:cake})+
    `<div class="wd-row${wdY()}" role="group" aria-label="Parti">${M.PARTY_ITEMS_8.map(x=>wdBtn(`data-pitem="${x.id}"`,M.renderPartyItemSvg(x.id,{uid:'pi'+x.id}),x.actionTr,x.enName)).join('')}</div>
    ${WD.lit?'':`<div class="jb-acts"><button class="btn wd-act" id="wdRelight">${qBtn('🕯️','Mumları yeniden yak')}</button></div>`}`+wdTalesRow(t=>t.fam==='party'&&/party/.test(t.stageType))}
function wdPartyClick(e){const M=wdPk('party'),t=e.target;
  {const ib=t.closest('[data-pitem]');if(ib){const x=M.PARTY_ITEMS_8.find(q=>q.id===ib.dataset.pitem);
    if(x.id==='birthday_cake'){if(!WD.lit){wdSay('Light the candles again?','Mumları yeniden yakalım mı?');return}WD.lit=false;wdRender();wdCue(M.playPartyFanfareCue);wdChars('joy_bounce');wdHearts($('wdBody').querySelector('.wd-cake'),'✦');
      jbBubble(wdBo(),x.cheerTr);wdSay('Happy birthday!',x.cheerTr);P.partyN=(P.partyN||0)+1;save();try{heard('birthday cake','doğum günü pastası','party',['birthday_cake'])}catch(q){}return}
    SFX.pop();wdChars(PARTY_MO[x.id]||'joy_bounce');if(x.id==='confetti_popper'||x.id==='balloon_bunch')wdHearts(null,x.id==='confetti_popper'?'✦':'🎈');jbBubble(wdBo(),x.cheerTr);wdSay(`${x.enName}!`,`${x.actionTr} ${x.cheerTr}`);try{heard(x.enName,x.trName,'party',[x.id])}catch(q){}return}}
  if(t.closest('#wdRelight')){SFX.tap();WD.lit=true;wdRender();wdSay('Make a wish!','Bir dilek tut ve üfle!');return}}

// ---- Paket 25: Doğa Kampı (8 araç, 6 orman hazinesi) ----
const CAMP_TR=[[9,84],[27,90],[43,82],[59,90],[75,84],[93,74]],CAMP_ST={tent:'tent_builder',binoculars:'bird_watcher',firefly_jar:'firefly_friend'};
function wdCamp(b){const M=wdPk('camp');WD.sc=WD.sc||(isCalm()?'starlight_fire':'pine_clearing');const R=id=>M.renderWoodlandFindSvg(id,{uid:'wf'+id});
  b.innerHTML=jbStage({scene:wdSc('camp',WD.sc),friend:'toto',extra:huntExtra('campFind',M.WOODLAND_FINDS_6,R,CAMP_TR)})+huntTray('campFind',M.WOODLAND_FINDS_6,R)+
    `<div class="wd-row${wdY()}" role="group" aria-label="Kamp araçları">${M.CAMP_GEAR_8.map(g=>wdBtn(`data-cgear="${g.id}"`,M.renderCampGearSvg(g.id,{uid:'cg'+g.id}),g.trName,g.enName)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='pine_clearing'?qBtn('🔥','Yıldızlı kamp ateşi'):qBtn('🌲','Güneşli çamlık')}</button></div>`+wdTalesRow(t=>t.fam==='nature'&&/camp/.test(t.stageType))}
function wdCampClick(e){const M=wdPk('camp'),t=e.target;
  {const gb=t.closest('[data-cgear]');if(gb){const g=M.CAMP_GEAR_8.find(x=>x.id===gb.dataset.cgear);wdCue(M.playCampNatureCue,g.freqHz);const bo=wdBo();wdAnim(bo,g.motion);jbBubble(bo,g.cheerTr);wdSay(`${g.enName}!`,`${g.actionTr} ${g.cheerTr}`);
    if(CAMP_ST[g.id])stampGet(CAMP_ST[g.id]);try{heard(g.enName,g.trName,'camp',[g.id])}catch(x){}return}}
  {const hb=t.closest('[data-hunt]');if(hb){huntTap(hb,'campFind',M.WOODLAND_FINDS_6,x=>wdSay(`${x.enName}!`,`${x.trName}! ${x.factTr}`),()=>{stampGet('forest_keeper');wdSay('You found all the forest treasures!','Bütün orman hazinelerini buldun!')});return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='pine_clearing'?'starlight_fire':'pine_clearing';wdRender();const S=M.CAMP_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

// ---- Paket 26: Gökkuşağı Laboratuvarı (6 hava durumu arkadaşı + ana renk karıştırıcı) ----
function wdWeather(b){const M=wdPk('weather');WD.wx=WD.wx||'sunny';WD.mix=WD.mix||[];const W=M.WEATHER_FRIENDS_6.find(x=>x.id===WD.wx),jar=id=>M.COLOR_JARS_6.find(x=>x.id===id);
  const star=`<button class="wd-it wd-star" data-wx="${W.id}" style="left:74%;top:30%;width:19%" aria-label="${esc(W.trName)}">${jbClean(M.renderWeatherFriendSvg(W.id,{uid:'wx'}))}</button>`+
    (WD.res?`<div class="wd-mixres" aria-hidden="true">${jbClean(M.renderColorJarSvg(WD.res,{uid:'mr'}))}</div>`:'');
  b.innerHTML=jbStage({scene:wdSc('weather',WD.wx==='snowy'?'snowy_meadow':'rainbow_hill'),friend:'lulu',extra:star})+
    `<div class="wd-row${wdY()}" role="group" aria-label="Hava durumu">${M.WEATHER_FRIENDS_6.map(x=>wdBtn(`data-wx="${x.id}"`,M.renderWeatherFriendSvg(x.id,{uid:'wf'+x.id}),x.trName,x.enName,x.id===W.id)).join('')}</div>
    <h3 class="tsh">🎨 Renk karıştırıcı<small lang="en">Mix two colors</small></h3>
    <div class="wd-bowl wd-mix" aria-live="polite"><span class="wd-bowl-l" aria-hidden="true">🧪</span>${WD.mix.map(id=>wdSvg(M.renderColorJarSvg(id,{uid:'mx'+id}),'wd-bw')).join('<b aria-hidden="true">+</b>')}${WD.res&&!WD.mix.length?`<span class="small">${esc(WD.resTr||'')}</span>`:WD.mix.length?'':'<span class="small">İki renk seç</span>'}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Ana renkler">${M.COLOR_JARS_6.filter(x=>x.primary).map(x=>wdBtn(`data-jar="${x.id}"`,M.renderColorJarSvg(x.id,{uid:'cj'+x.id}),x.trName,x.enName,WD.mix.includes(x.id))).join('')}
      ${M.WEATHER_GEAR_2.map(g=>wdBtn(`data-wgear="${g.id}"`,M.renderWeatherGearSvg(g.id,{uid:'wg'+g.id}),g.trName,g.enName)).join('')}</div>`+wdTalesRow(t=>t.fam==='nature'&&/rainbow|snow/.test(t.stageType))}
function wdWeatherClick(e){const M=wdPk('weather'),t=e.target,jar=id=>M.COLOR_JARS_6.find(x=>x.id===id);
  {const wb=t.closest('[data-wx]');if(wb){const W=M.WEATHER_FRIENDS_6.find(x=>x.id===wb.dataset.wx);WD.wx=W.id;wdRender();wdCue(M.playWeatherChimeCue,W.freqHz);const st=$('wdBody').querySelector('.wd-star');wdAnim(st,'joy_bounce',1100);jbBubble(st,W.soundTr);
    wdSay(`${W.enName}!`,W.tipTr);if(W.id==='rainbow')stampGet('rainbow_painter');if(W.id==='snowy')stampGet('snow_sculptor');try{heard(W.enName,W.trName,'weather',[W.id])}catch(x){}return}}
  {const jb=t.closest('[data-jar]');if(jb){const c=jar(jb.dataset.jar);wdCue(M.playWeatherChimeCue,c.freqHz);if(WD.mix.length>=2)WD.mix=[];WD.mix.push(c.id);WD.res=null;
    if(WD.mix.length===2){const [a,b2]=WD.mix,r=M.mixPrimaryColors(a,b2),R=jar(r.resultId);WD.res=r.resultId;WD.resTr=r.cheerTr;WD.mix=[];wdRender();
      if(a!==b2){SFX.ok();wdChars('joy_bounce');wdSay(`${jar(a).enName} and ${jar(b2).enName} make ${R.enName.toLowerCase()}!`,r.cheerTr);P.mixes=P.mixes||[];if(!R.primary&&!P.mixes.includes(R.id)){P.mixes.push(R.id);save()}if((P.mixes||[]).length>=3)stampGet('color_wizard');try{heard(R.enName,R.trName,'weather',[R.id])}catch(x){}}
      else wdSay('Same color! Try another one.',r.cheerTr)}
    else{wdRender();try{say(c.enName)}catch(x){}}return}}
  {const gb=t.closest('[data-wgear]');if(gb){const g=M.WEATHER_GEAR_2.find(x=>x.id===gb.dataset.wgear);SFX.pop();const bo=wdBo();wdAnim(bo,'warm_hug');jbBubble(bo,g.tipTr);wdSay(`${g.enName}!`,g.tipTr);try{heard(g.enName,g.trName,'weather',[g.id])}catch(x){}return}}}

// ---- Paket 27: Doğa Pasaportu (8 pul) + Uçurtma Tepesi ----
const KITE_SVG='<svg viewBox="0 0 120 200" aria-hidden="true"><path d="M60 6 L104 60 L60 118 L16 60 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/><path d="M60 6 L60 118 M16 60 L104 60" stroke="#F2CC8F" stroke-width="5"/><path d="M60 118 C48 138 72 150 58 168 C46 182 66 190 60 198" fill="none" stroke="#3D322C" stroke-width="3"/><path d="M50 150 l10 6 -10 6z M64 176 l10 6 -10 6z" fill="#81B29A"/></svg>';
function wdPassport(b){const M=wdPk('passport');WD.sc=WD.sc||'kite_hill';P.passport=P.passport||{};const n=M.EXPLORER_STAMPS_8.filter(x=>P.passport[x.id]).length;
  b.innerHTML=jbStage({scene:wdSc('passport',WD.sc),friend:'pipo',extra:WD.sc==='kite_hill'?`<div class="wd-kite${WD.kite?' go':''}" aria-hidden="true">${KITE_SVG}</div>`:''})+
    `<div class="jb-acts">${WD.sc==='kite_hill'?`<button class="btn wd-act" id="wdKite">${qBtn('🪁','Uçurtma uçur')}</button>`:''}<button class="btn wd-act" id="wdScene">${WD.sc==='kite_hill'?qBtn('📔','Pasaport masası'):qBtn('🪁','Uçurtma tepesi')}</button></div>
    <h3 class="tsh">📔 Doğa Pasaportum<small>${n} / 8</small></h3>
    <div class="wd-row wd-stamps${wdY()}" role="group" aria-label="Pullar">${M.EXPLORER_STAMPS_8.map(x=>`<button class="wd-b wd-stamp${P.passport[x.id]?' on':' off'}" data-stamp="${x.id}" aria-label="${esc(x.trName)}${P.passport[x.id]?'':': henüz yok'}">${wdSvg(M.renderExplorerStampSvg(x.id,{uid:'ps'+x.id}))}<b>${esc(x.trName)}</b><small>${P.passport[x.id]?esc(x.enName):esc(STAMP_HINT[x.id]||'')}</small></button>`).join('')}</div>`+wdTalesRow(t=>t.fam==='nature'&&/kite|passport/.test(t.stageType))}
function wdPassportClick(e){const M=wdPk('passport'),t=e.target;
  {const sb=t.closest('[data-stamp]');if(sb){const x=M.EXPLORER_STAMPS_8.find(q=>q.id===sb.dataset.stamp);if(P.passport[x.id]){wdCue(M.playStampUnlockCue);wdAnim(sb,'joy_bounce',900);wdSay(`${x.enName}!`,x.cheerTr)}else{wdAnim(sb,'curious_lean',900);wdSay('Not yet. Keep exploring!',STAMP_HINT[x.id]||'')}return}}
  if(t.closest('#wdKite')){SFX.ok();WD.kite=true;wdRender();wdChars('joy_bounce');stampGet('kite_flyer');wdSay('Up, up, up! Fly, kite, fly!','Uçurtma göklerde süzülüyor!');setTimeout(()=>{if(WD&&WD.k==='passport'){WD.kite=false}},4000);return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='kite_hill'?'passport_desk':'kite_hill';wdRender();const S=M.FESTIVAL_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

// ---- Paket 28: Dost Dinozorlar Vadisi (6 dinozor + sevdiği ikram, fosil kazısı 6 bulgu) ----
const DINO_TR=[[10,82],[26,90],[42,80],[58,90],[74,84],[90,76]];
function wdDino(b){const M=wdPk('dino');WD.sc=WD.sc||'sunny_valley';WD.dn=WD.dn||'bronto';const d=M.FRIENDLY_DINOS_6.find(x=>x.id===WD.dn),R=id=>M.renderDinoFindSvg(id,{uid:'df'+id});
  const star=`<button class="wd-it wd-star" data-dino="${d.id}" style="left:68%;top:${WD.sc==='fossil_camp'?44:56}%;width:22%" aria-label="${esc(d.trName)}">${jbClean(M.renderFriendlyDinoSvg(d.id,{uid:'dn'}))}</button>`;
  b.innerHTML=jbStage({scene:wdSc('dino',WD.sc),extra:star+(WD.sc==='fossil_camp'?huntExtra('dinoFind',M.DINO_FINDS_6,R,DINO_TR):'')})+(WD.sc==='fossil_camp'?huntTray('dinoFind',M.DINO_FINDS_6,R):'')+
    `<div class="wd-row${wdY()}" role="group" aria-label="Dinozorlar">${M.FRIENDLY_DINOS_6.map(x=>wdBtn(`data-dino="${x.id}"`,M.renderFriendlyDinoSvg(x.id,{uid:'dp'+x.id}),x.trName,x.enName,x.id===d.id)).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="İkramlar">${M.DINO_TREATS_2.map(x=>wdBtn(`data-dtreat="${x.id}"`,M.renderDinoTreatSvg(x.id,{uid:'dt'+x.id}),x.trName,x.enName,WD.hint&&x.id===d.favTreat)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='sunny_valley'?qBtn('🦴','Fosil kazısına git'):qBtn('🌋','Güneşli vadiye dön')}</button></div>`+wdTalesRow(t=>t.fam==='grand'&&/dino/.test(t.stageType))}
function wdDinoClick(e){const M=wdPk('dino'),t=e.target;
  {const db=t.closest('[data-dino]');if(db){const d=M.FRIENDLY_DINOS_6.find(x=>x.id===db.dataset.dino);if(WD.dn!==d.id){WD.dn=d.id;WD.hint=false;wdRender()}wdCue(M.playDinoCheerCue,d.freqHz);const st=$('wdBody').querySelector('.wd-star');wdAnim(st,'joy_bounce',1000);jbBubble(st,d.soundTr);
    wdSay(`${d.enName}!`,d.factTr);try{heard(d.enName,d.trName,'dino',[d.id])}catch(x){}return}}
  {const tb=t.closest('[data-dtreat]');if(tb){const d=M.FRIENDLY_DINOS_6.find(x=>x.id===WD.dn),tr=M.DINO_TREATS_2.find(x=>x.id===tb.dataset.dtreat);
    if(tr.id===d.favTreat){WD.hint=false;wdRender();wdCue(M.playDinoCheerCue,d.freqHz);const st=$('wdBody').querySelector('.wd-star');wdAnim(st,'joy_bounce',1600);wdHearts(st,'♥');wdAnim(wdBo(),'clap_dance');jbBubble(st,tr.verbTr);
      wdSay('Yummy! Thank you!',`${d.trName} çok mutlu!`);P.dinoLove=P.dinoLove||{};P.dinoLove[d.id]=(P.dinoLove[d.id]||0)+1;save();try{heard(tr.enName,tr.trName,'dino',[tr.id])}catch(x){}}
    else{SFX.pop();wdAnim($('wdBody').querySelector('.wd-star'),'curious_lean',1200);WD.hint=true;wdSay('Hmm, something else?','Hımm, başka bir şey mi istiyor?');$('wdBody').querySelectorAll('[data-dtreat]').forEach(x=>x.classList.toggle('on',x.dataset.dtreat===d.favTreat))}return}}
  {const hb=t.closest('[data-hunt]');if(hb){huntTap(hb,'dinoFind',M.DINO_FINDS_6,x=>wdSay(`${x.enName}!`,x.funTr),()=>wdSay('You found all the fossils!','Bütün fosilleri buldun!'));return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='sunny_valley'?'fossil_camp':'sunny_valley';wdRender();const S=M.DINO_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

// ---- Paket 29: Masal Treni (vagonları birleştir) + 6 gezi aracı + istasyon ----
function wdTrain(b){const M=wdPk('train');WD.sc=WD.sc||'bridge_meadow';WD.cars=WD.cars||['engine'];
  const train=`<div class="wd-train${WD.go?' go':''}" aria-hidden="true">${WD.cars.map((id,i)=>`<span class="wd-car">${jbClean(M.renderTrainCarSvg(id,{uid:'tc'+i}))}</span>`).join('')}</div>`+
    (WD.veh?`<div class="wd-veh go" aria-hidden="true">${jbClean(M.renderTravelVehicleSvg(WD.veh,{uid:'tv'}))}</div>`:'');
  b.innerHTML=jbStage({scene:wdSc('train',WD.sc),chars:[{id:'bobo',x:12,y:52,w:13},{id:'toto',x:88,y:54,w:11}],extra:train})+
    `<div class="jb-acts"><button class="btn wd-act" id="wdGo">${qBtn('🚂','Tren yola çıksın')}</button><button class="btn wd-act" id="wdNewTrain">${qBtn('🔄','Yeni tren')}</button><button class="btn wd-act" id="wdScene">${WD.sc==='bridge_meadow'?qBtn('⚓','Liman istasyonu'):qBtn('🌉','Taş köprü')}</button></div>
    <div class="wd-row${wdY()}" role="group" aria-label="Vagonlar">${M.TRAIN_CARS_6.map(x=>wdBtn(`data-car="${x.id}"`,M.renderTrainCarSvg(x.id,{uid:'tb'+x.id}),x.trName,x.enName,WD.cars.includes(x.id))).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Gezi araçları">${M.TRAVEL_VEHICLES_6.map(x=>wdBtn(`data-veh="${x.id}"`,M.renderTravelVehicleSvg(x.id,{uid:'vb'+x.id}),x.trName,x.enName,WD.veh===x.id)).join('')}${M.STATION_PROPS_2.map(x=>wdBtn(`data-sprop="${x.id}"`,M.renderStationPropSvg(x.id,{uid:'sp'+x.id}),x.actionTr,x.enName)).join('')}</div>`+
    wdTalesRow(t=>t.fam==='grand'&&/train|harbor/.test(t.stageType))}
function wdTrainClick(e){const M=wdPk('train'),t=e.target;
  {const cb=t.closest('[data-car]');if(cb){const c=M.TRAIN_CARS_6.find(x=>x.id===cb.dataset.car);SFX.pop();if(c.id!=='engine'){const k=WD.cars.indexOf(c.id);if(k>=0)WD.cars.splice(k,1);else if(WD.cars.length<6)WD.cars.push(c.id)}WD.go=false;wdRender();
    try{say(c.enName)}catch(x){}jbBubble(wdBo(),c.cheerTr);try{heard(c.enName,c.trName,'train',[c.id])}catch(x){}return}}
  if(t.closest('#wdGo')){wdCue(M.playTrainWhistleCue,'whistle');WD.go=true;wdRender();wdChars('joy_bounce');wdSay('Choo choo! All aboard!',M.TRAIN_CARS_6[0].cheerTr);setTimeout(()=>{if(WD&&WD.k==='train'&&WD.go){WD.go=false;wdRender()}},3600);return}
  if(t.closest('#wdNewTrain')){SFX.tap();WD.cars=['engine'];WD.go=false;wdRender();wdSay('A new train!','Yeni bir tren kuralım!');return}
  {const vb=t.closest('[data-veh]');if(vb){const v=M.TRAVEL_VEHICLES_6.find(x=>x.id===vb.dataset.veh);WD.veh=v.id;wdRender();SFX.ok();const el=$('wdBody').querySelector('.wd-veh');jbBubble(el,v.soundTr);wdSay(`${v.enName}!`,`${v.soundTr} ${v.tipTr}`);try{heard(v.enName,v.trName,'train',[v.id])}catch(x){}return}}
  {const pb=t.closest('[data-sprop]');if(pb){const x=M.STATION_PROPS_2.find(q=>q.id===pb.dataset.sprop);wdCue(M.playTrainWhistleCue,'bell');wdAnim(wdBo(),'clap_dance');if(x.id==='golden_ticket')wdSay('Ticket, please! All aboard!','Biletin onaylandı, haydi binelim!');else wdSay('Ding ding!','İstasyon zili çaldı!');return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='bridge_meadow'?'harbor_station':'bridge_meadow';wdRender();const S=M.TRAVEL_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}

// ---- Paket 30: Küçük Bilim Bahçesi (tohum → filiz → tomurcuk → ayçiçeği) + 4 bilim aracı ----
function wdScience(b){const M=wdPk('science');WD.sc=WD.sc||'glass_greenhouse';const st=Math.max(1,Math.min(4,P.plant||1)),S=M.PLANT_STAGES_4[st-1];
  const pot=`<button class="wd-it wd-star wd-plant" data-plant style="left:64%;top:56%;width:22%" aria-label="${esc(S.trName)}">${jbClean(M.renderPlantStageSvg(S.id,{uid:'ps'}))}</button>`;
  b.innerHTML=jbStage({scene:wdSc('science',WD.sc),cls:WD.prism?'wd-prism':'',friend:'lulu',extra:pot})+
    `<div class="wd-tray" aria-label="Büyüme: ${st} / 4"><b class="wd-cnt">🌱 ${st} / 4</b>${M.PLANT_STAGES_4.map(x=>`<span class="wd-trs${x.step<=st?' got':''}">${jbClean(M.renderPlantStageSvg(x.id,{uid:'pt'+x.id}))}</span>`).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Bilim araçları">${M.SCIENCE_TOOLS_4.map(x=>wdBtn(`data-sci="${x.id}"`,M.renderScienceToolSvg(x.id,{uid:'st'+x.id}),x.actionTr,x.enName)).join('')}</div>
    <div class="jb-acts">${st===4?`<button class="btn wd-act" id="wdReplant">${qBtn('🌱','Yeni tohum ek')}</button>`:''}<button class="btn wd-act" id="wdScene">${WD.sc==='glass_greenhouse'?qBtn('🔬','Keşif masası'):qBtn('🌻','Cam sera')}</button></div>`+wdTalesRow(t=>t.fam==='grand'&&/greenhouse|science/.test(t.stageType))}
function wdScienceClick(e){const M=wdPk('science'),t=e.target;
  {const sb=t.closest('[data-sci]');if(sb){const x=M.SCIENCE_TOOLS_4.find(q=>q.id===sb.dataset.sci),st=Math.max(1,Math.min(4,P.plant||1));
    if(x.id==='watering_can'){if(st<4){P.plant=st+1;save();wdRender();wdCue(M.playScienceSparkCue);const S=M.PLANT_STAGES_4[st],pl=$('wdBody').querySelector('.wd-plant');wdAnim(pl,'joy_bounce',1200);jbBubble(pl,S.cheerTr);wdSay(`${S.enName}!`,S.cheerTr);try{heard(S.enName,S.trName,'science',[S.id])}catch(q){}
        if(st+1===4){wdChars('clap_dance');wdHearts(pl,'✿')}}else{wdAnim(wdBo(),'joy_bounce');wdSay('Our sunflower is all grown!','Ayçiçeğimiz kocaman oldu!')}return}
    WD.prism=x.id==='prism';wdRender();wdCue(M.playScienceSparkCue,x.id==='magnet'?392:x.id==='prism'?659.25:440);const bo=wdBo();wdAnim(bo,x.id==='balance_scale'?'curious_lean':'tool_action');jbBubble(bo,x.cheerTr);wdSay(`${x.enName}!`,`${x.actionTr} ${x.cheerTr}`);try{heard(x.enName,x.trName,'science',[x.id])}catch(q){}
    if(WD.prism)setTimeout(()=>{if(WD&&WD.k==='science'){WD.prism=false;const s2=$('wdBody').querySelector('.jb-stage');if(s2)s2.classList.remove('wd-prism')}},2500);return}}
  {const pb=t.closest('[data-plant]');if(pb){const S=M.PLANT_STAGES_4[Math.max(1,Math.min(4,P.plant||1))-1];wdAnim(pb,'joy_bounce',900);wdSay(`${S.enName}!`,S.cheerTr);return}}
  if(t.closest('#wdReplant')){SFX.tap();P.plant=1;save();wdRender();wdSay('A tiny new seed!','Minicik yeni bir tohum ektik!');return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='glass_greenhouse'?'discovery_bench':'glass_greenhouse';wdRender();const S=M.SCIENCE_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.enName,S.trName);return}}
Object.assign(WD_FN,{routine:[wdRoutine,wdRoutineClick],park:[wdPark,wdParkClick],party:[wdParty,wdPartyClick],camp:[wdCamp,wdCampClick],weather:[wdWeather,wdWeatherClick],passport:[wdPassport,wdPassportClick],dino:[wdDino,wdDinoClick],train:[wdTrain,wdTrainClick],science:[wdScience,wdScienceClick]});

// =============== Paket 31–36: Kış Harikalar Diyarı, Kelebek Çayırı, Oyuncakçı & Masal Şatosu, Güneşli Plaj, Pastel Lunapark, Ağaç Ev Kütüphanesi & Dünya Meydanı ===============
// Bu paketlerin çizim işlevleri uid'i dize olarak alır (renderX(id, 'uid')).
Object.assign(WD_DEF,{winter:['BDS_WINTER_PACK31','Kış Harikalar Diyarı','Winter wonderland','star'],meadow:['BDS_MEADOW_PACK32','Kelebek Çayırı','Butterfly meadow','apple'],toyshop:['BDS_WONDERLAND_PACK33','Oyuncakçı ve Masal Şatosu','Toy shop and castle','bear'],
  beach:['BDS_BEACH_PACK34','Güneşli Plaj','Sunny beach','fish'],carnival:['BDS_CARNIVAL_PACK35','Pastel Lunapark','Pastel fair','balloon'],library:['BDS_FESTIVAL_WORLD_PACK36','Ağaç Ev Kütüphanesi','Treehouse library','sun']});
Object.assign(WD_GDESC,{winter:'Kardan adamı giydir, kış dostlarıyla oyna',meadow:'Böcekleri gözlemle, sonra özgür bırak',toyshop:'Oyuncaklar ve köpük üfleyen dost ejderha',beach:'Kumdan kale kur, plajda oyna',carnival:'Altın biletle 6 oyun ve ödül',library:'Kitaplar ve dünya dostluk meydanı'});
Object.assign(WD_ICO,{winter:()=>wdPk('winter').renderWinterFriendSvg('baby_penguin','gi16'),meadow:()=>wdPk('meadow').renderMeadowBugSvg('monarch_butterfly','gi17'),toyshop:()=>wdPk('toyshop').renderCastleItemSvg('friendly_dragon','gi18'),
  beach:()=>wdPk('beach').renderSandcastlePartSvg('main_tower','gi19'),carnival:()=>wdPk('carnival').renderCarnivalRideSvg('ferris_wheel','gi20'),library:()=>wdPk('library').renderLibraryItemSvg('popup_storybook','gi21')});
const WD_SC2={winter:'renderWinterSceneSvg',meadow:'renderMeadowSceneSvg',toyshop:'renderWonderlandSceneSvg',beach:'renderBeachSceneSvg',carnival:'renderCarnivalSceneSvg',library:'renderWorldSceneSvg'};
const wdSc2=(k,id)=>wdPk(k)[WD_SC2[k]](id,'s'+k);
const wdTr=x=>x.tr,wdEn=x=>x.en;
// sahnede büyük gösterilen öğe (dokununca tekrar konuşur)
const wdBig=(attr,sv,lab,st,cls)=>`<button class="wd-it wd-star${cls?' '+cls:''}" ${attr} style="${st}" aria-label="${esc(lab)}">${jbClean(sv)}</button>`;

// ---- Paket 31: Kış Harikalar Diyarı (Kardan Adam Atölyesi: 6 parça aç/kapat) ----
// kardan adam gövdesi koddadır; parçalar baş / boyun / gövde / kollar yuvalarına oturur (başta tek parça)
const SNOW_BASE='<svg viewBox="0 0 400 400" aria-hidden="true"><ellipse cx="200" cy="384" rx="120" ry="12" fill="#3D322C" opacity=".12"/><g fill="#FFFDF7" stroke="#3D322C" stroke-width="6"><circle cx="200" cy="300" r="88"/><circle cx="200" cy="186" r="66"/><circle cx="200" cy="96" r="50"/></g><circle cx="182" cy="88" r="6" fill="#3D322C"/><circle cx="218" cy="88" r="6" fill="#3D322C"/><path d="M182 112 q18 14 36 0" fill="none" stroke="#3D322C" stroke-width="5" stroke-linecap="round"/></svg>';
const SNOW_AT={cozy_beanie:[50,3,38],star_tophat:[50,-4,40],carrot_scarf:[50,24,44],heart_sweater:[50,34,46],star_buttons:[50,62,28],twig_mittens:[50,30,92]};
function wdWinter(b){const M=wdPk('winter');WD.sc=WD.sc||(isCalm()?'aurora_ice_rink':'snowy_cabin_meadow');WD.on=WD.on||{};
  const parts=M.SNOWMAN_PARTS_6.filter(p=>WD.on[p.id]).map(p=>{const a=SNOW_AT[p.id]||[50,50,30];return `<span class="wd-sp" style="left:${a[0]}%;top:${a[1]}%;width:${a[2]}%">${jbClean(M.renderSnowmanPartSvg(p.id,'sm'+p.id))}</span>`}).join('');
  const snowman=`<button class="wd-it wd-build wd-snowman" data-snowman style="left:74%;top:50%;width:30%" aria-label="Kardan adam">${SNOW_BASE}${parts}</button>`+(WD.fr?wdBig(`data-wfr="${WD.fr}"`,M.renderWinterFriendSvg(WD.fr,'wfb'),M.WINTER_FRIENDS_6.find(x=>x.id===WD.fr).tr,'left:10%;top:64%;width:14%'):'');
  b.innerHTML=jbStage({scene:wdSc2('winter',WD.sc),chars:[{id:'bobo',x:30,y:72,w:17},{id:'toto',x:48,y:76,w:13}],extra:snowman})+
    `<h3 class="tsh">⛄ Kardan adamı giydir<small lang="en">Dress the snowman</small></h3>
    <div class="wd-row${wdY()}" role="group" aria-label="Kardan adam parçaları">${M.SNOWMAN_PARTS_6.map(p=>wdBtn(`data-spart="${p.id}"`,M.renderSnowmanPartSvg(p.id,'sb'+p.id),p.tr,p.en,WD.on[p.id])).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Kış dostları">${M.WINTER_FRIENDS_6.map(x=>wdBtn(`data-wfr="${x.id}"`,M.renderWinterFriendSvg(x.id,'wf'+x.id),x.tr,x.en,WD.fr===x.id)).join('')}${M.WINTER_TREATS_2.map(x=>wdBtn(`data-wtr="${x.id}"`,M.renderWinterTreatSvg(x.id,'wt'+x.id),x.tr,x.en)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='snowy_cabin_meadow'?qBtn('⛸️','Kuzey ışıkları pisti'):qBtn('🏡','Kar çayırı')}</button></div>`+wdTalesRow(t=>t.wd==='winter')}
function wdWinterClick(e){const M=wdPk('winter'),t=e.target;
  {const pb=t.closest('[data-spart]');if(pb){const p=M.SNOWMAN_PARTS_6.find(x=>x.id===pb.dataset.spart),on=!WD.on[p.id];if(on&&p.slot==='head')M.SNOWMAN_PARTS_6.forEach(x=>{if(x.slot==='head')delete WD.on[x.id]});
    if(on)WD.on[p.id]=1;else delete WD.on[p.id];wdRender();wdCue(M.playWinterBellCue,p.noteFreq);const sm=$('wdBody').querySelector('.wd-snowman');wdAnim(sm,on?'joy_bounce':'curious_lean',900);
    if(on){jbBubble(sm,p.cheerTr);wdSay(`${p.en}!`,p.cheerTr);try{heard(p.en,p.tr,'winter',[p.id])}catch(x){}if(M.SNOWMAN_PARTS_6.every(x=>x.slot==='head'||WD.on[x.id])){wdChars('clap_dance');wdHearts(sm,'❄')}}return}}
  {const fb=t.closest('[data-wfr]');if(fb){const x=M.WINTER_FRIENDS_6.find(q=>q.id===fb.dataset.wfr);WD.fr=x.id;wdRender();wdCue(M.playWinterBellCue,x.noteFreq);const st=$('wdBody').querySelector(`.wd-star[data-wfr]`);wdAnim(st,'joy_bounce',1000);jbBubble(st,x.soundTr);wdSay(`${x.en}!`,x.soundTr);try{heard(x.en,x.tr,'winter',[x.id])}catch(q){}return}}
  {const tb=t.closest('[data-wtr]');if(tb){const x=M.WINTER_TREATS_2.find(q=>q.id===tb.dataset.wtr);wdCue(M.playWinterBellCue,880);wdChars('warm_hug');wdHearts(null,'❄');jbBubble(wdBo(),x.cheerTr);wdSay(`${x.en}!`,x.cheerTr);return}}
  if(t.closest('[data-snowman]')){const sm=t.closest('[data-snowman]');wdAnim(sm,'giggle_wiggle',900);wdSay('Hello, snowman!','Merhaba kardan adam!');return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='snowy_cabin_meadow'?'aurora_ice_rink':'snowy_cabin_meadow';wdRender();const S=M.WINTER_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}

// ---- Paket 32: Kelebek Çayırı (6 böcek, Gözlemle & Bırak kavanozu, 6 bahçe keşfi) ----
const MB_AT=[[16,34],[34,22],[54,30],[74,24],[26,62],[82,58]];
function wdMeadow(b){const M=wdPk('meadow');WD.sc=WD.sc||(isCalm()?'firefly_clover_twilight':'butterfly_flower_meadow');const night=WD.sc==='firefly_clover_twilight';
  const bugs=M.MEADOW_BUGS_6.map((x,i)=>x.id===WD.jar?'':`<button class="wd-it wd-swim${night&&x.id==='glow_firefly'?' wd-glow':''}${WD.free===x.id?' wd-free':''}" data-bug="${x.id}" style="left:${MB_AT[i][0]}%;top:${MB_AT[i][1]}%;width:11%;animation-delay:${(i*.4).toFixed(1)}s" aria-label="${esc(x.tr)}">${jbClean(M.renderMeadowBugSvg(x.id,'mb'+x.id))}</button>`).join('');
  const jb=WD.jar&&M.MEADOW_BUGS_6.find(x=>x.id===WD.jar);
  b.innerHTML=jbStage({scene:wdSc2('meadow',WD.sc),friend:'lulu',extra:bugs+(WD.find?wdBig(`data-gfind="${WD.find}"`,M.renderGardenFindSvg(WD.find,'gfb'),M.GARDEN_FINDS_6.find(x=>x.id===WD.find).tr,'left:52%;top:72%;width:13%'):'')})+
    (jb?`<div class="wd-jar"><span class="wd-jar-i" aria-hidden="true">${jbClean(M.renderGardenToolSvg('observation_jar','oj'))}<span class="wd-jar-bug">${jbClean(M.renderMeadowBugSvg(jb.id,'ojb'))}</span></span>
      <div class="jb-text"><b lang="en">${esc(jb.en)}</b><span>${esc(jb.factTr)}</span></div><button class="btn wd-act" id="wdFree">${qBtn('🦋','Özgür bırak')}</button></div>`:
      `<div class="jb-text"><b lang="en">Look closely!</b><span>Bir böceğe dokun: kavanozda yakından bak, sonra çayıra geri bırak.</span></div>`)+
    `<div class="wd-row wd-tools${wdY()}" role="group" aria-label="Bahçe keşifleri">${M.GARDEN_FINDS_6.map(x=>wdBtn(`data-gfind="${x.id}"`,M.renderGardenFindSvg(x.id,'gf'+x.id),x.tr,x.en,WD.find===x.id)).join('')}${wdBtn('data-basket="1"',M.renderGardenToolSvg('flower_basket','fb'),M.GARDEN_TOOLS_2[1].tr,M.GARDEN_TOOLS_2[1].en)}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${night?qBtn('🌼','Güneşli çayır'):qBtn('✨','Ateşböceği akşamı')}</button></div>`+wdTalesRow(t=>t.wd==='meadow')}
function wdMeadowClick(e){const M=wdPk('meadow'),t=e.target;
  {const bb=t.closest('[data-bug]');if(bb){const x=M.MEADOW_BUGS_6.find(q=>q.id===bb.dataset.bug);wdCue(M.playMeadowFlutterCue,x.noteFreq);if(x.id==='glow_firefly'&&WD.sc==='firefly_clover_twilight'){wdAnim(bb,'warm_hug',1200);wdHearts(bb,'✦')}
    WD.jar=x.id;WD.free=null;wdRender();wdAnim(wdBo(),'curious_lean');wdSay(`${x.en}!`,x.factTr);try{heard(x.en,x.tr,'meadow',[x.id])}catch(q){}P.bugsSeen=P.bugsSeen||[];if(!P.bugsSeen.includes(x.id)){P.bugsSeen.push(x.id);save()}return}}
  if(t.closest('#wdFree')){const x=M.MEADOW_BUGS_6.find(q=>q.id===WD.jar);WD.free=WD.jar;WD.jar=null;SFX.ok();wdRender();wdChars('joy_bounce');wdSay('Bye-bye! Fly free!',M.GARDEN_TOOLS_2[0].cheerTr);P.bugsFreed=(P.bugsFreed||0)+1;save();return}
  {const fb=t.closest('[data-gfind]');if(fb){const x=M.GARDEN_FINDS_6.find(q=>q.id===fb.dataset.gfind);WD.find=x.id;wdRender();wdCue(M.playMeadowFlutterCue,784);const st=$('wdBody').querySelector('.wd-star[data-gfind]');wdAnim(st,'joy_bounce',900);jbBubble(st,x.cheerTr);wdSay(`${x.en}!`,x.cheerTr);try{heard(x.en,x.tr,'meadow',[x.id])}catch(q){}return}}
  if(t.closest('[data-basket]')){wdAnim(wdBo(),'clap_dance');wdHearts(null,'✿');wdSay('A basket of flowers!',M.GARDEN_TOOLS_2[1].cheerTr);return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='butterfly_flower_meadow'?'firefly_clover_twilight':'butterfly_flower_meadow';WD.jar=null;wdRender();const S=M.MEADOW_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}

// ---- Paket 33: Oyuncakçı Dükkânı & Masal Şatosu (köpük üfleyen dost ejderha) ----
const TOY_FX={spinning_top:'wd-spin',rocking_horse:'wd-rock',music_box:'wd-rock',wish_lantern:'wd-up'};
function wdToyshop(b){const M=wdPk('toyshop');WD.sc=WD.sc||'wooden_toyshop_window';const all=M.CLASSIC_TOYS_4.concat(M.CASTLE_ITEMS_4),it=WD.it&&all.find(x=>x.id===WD.it);
  const big=it?wdBig(`data-toy="${it.id}"`,M.CLASSIC_TOYS_4.includes(it)?M.renderClassicToySvg(it.id,'tyb'):M.renderCastleItemSvg(it.id,'cib'),it.tr,'left:72%;top:54%;width:24%',TOY_FX[it.id]||''):'';
  b.innerHTML=jbStage({scene:wdSc2('toyshop',WD.sc),chars:[{id:'bobo',x:24,y:72,w:17},{id:'pipo',x:43,y:76,w:13}],extra:big})+
    `<div class="wd-row${wdY()}" role="group" aria-label="Oyuncaklar">${M.CLASSIC_TOYS_4.map(x=>wdBtn(`data-toy="${x.id}"`,M.renderClassicToySvg(x.id,'ty'+x.id),x.tr,x.en,WD.it===x.id)).join('')}${M.CASTLE_ITEMS_4.map(x=>wdBtn(`data-toy="${x.id}"`,M.renderCastleItemSvg(x.id,'ci'+x.id),x.tr,x.en,WD.it===x.id)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='wooden_toyshop_window'?qBtn('🏰','Bulut şatoya git'):qBtn('🧸','Oyuncakçıya dön')}</button></div>`+wdTalesRow(t=>t.wd==='toyshop')}
function wdBubbles(n){const st=$('wdBody').querySelector('.jb-stage');if(!st||moStill())return;for(let i=0;i<(n||8);i++){const d=document.createElement('span');d.className='wd-bubble';d.style.left=(50+Math.random()*30)+'%';d.style.top=(40+Math.random()*25)+'%';d.style.animationDelay=(i*.12)+'s';d.style.setProperty('--s',(.6+Math.random()*.9).toFixed(2));st.appendChild(d);setTimeout(()=>d.remove(),2600)}}
function wdToyshopClick(e){const M=wdPk('toyshop'),t=e.target,all=M.CLASSIC_TOYS_4.concat(M.CASTLE_ITEMS_4);
  {const tb=t.closest('[data-toy]');if(tb){const x=all.find(q=>q.id===tb.dataset.toy);WD.it=x.id;wdRender();wdCue(M.playMusicBoxCue,x.noteFreq);const st=$('wdBody').querySelector('.wd-star');if(!TOY_FX[x.id])wdAnim(st,'joy_bounce',1000);
    if(x.id==='friendly_dragon')wdBubbles(10);if(x.id==='star_paper_crown'||x.id==='cloud_cape')wdAnim(wdBo(),'clap_dance');jbBubble(st,x.cheerTr);wdSay(`${x.en}!`,x.cheerTr);try{heard(x.en,x.tr,'toyshop',[x.id])}catch(q){}return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='wooden_toyshop_window'?'cloud_castle_courtyard':'wooden_toyshop_window';WD.it=null;wdRender();const S=M.WONDERLAND_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}

// ---- Paket 34: Güneşli Plaj & Kumdan Kale Atölyesi (6 parça birleşir) ----
const SAND_AT={star_turret:[[16,30,36],[84,30,36]],main_tower:[[50,8,66]],shell_gate:[[50,44,32]],starfish_badge:[[50,22,20]],waving_flag:[[50,-22,32]],wood_bridge:[[50,64,84]]};
const SAND_Z=['star_turret','main_tower','shell_gate','starfish_badge','waving_flag','wood_bridge'];
function wdBeach(b){const M=wdPk('beach');WD.sc=WD.sc||(isCalm()?'sunset_lighthouse_beach':'sunny_sand_bay');WD.on=WD.on||{};const n=Object.keys(WD.on).length;
  const castle=`<button class="wd-it wd-build wd-castle" data-castle style="left:38%;top:50%;width:38%" aria-label="Kumdan kale: ${n} / 6">${n?'':'<span class="wd-sandpile" aria-hidden="true"></span>'}${SAND_Z.filter(id=>WD.on[id]).map(id=>SAND_AT[id].map(a=>`<span class="wd-sp" style="left:${a[0]}%;top:${a[1]}%;width:${a[2]}%">${jbClean(M.renderSandcastlePartSvg(id,'sc'+id+a[0]))}</span>`).join('')).join('')}</button>`+
    (WD.it?wdBig(`data-bitem="${WD.it}"`,M.renderBeachItemSvg(WD.it,'bib'),M.BEACH_ITEMS_6.find(x=>x.id===WD.it).tr,'left:86%;top:76%;width:13%'):'');
  b.innerHTML=jbStage({scene:wdSc2('beach',WD.sc),chars:[{id:'bobo',x:70,y:74,w:15},{id:'pipo',x:92,y:42,w:9}],extra:castle})+
    `<h3 class="tsh">🏰 Kumdan kale atölyesi<small>${n} / 6</small></h3>
    <div class="wd-row${wdY()}" role="group" aria-label="Kale parçaları">${M.SANDCASTLE_PARTS_6.map(p=>wdBtn(`data-sand="${p.id}"`,M.renderSandcastlePartSvg(p.id,'sb'+p.id),p.tr,p.en,WD.on[p.id])).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Plaj">${M.BEACH_ITEMS_6.map(x=>wdBtn(`data-bitem="${x.id}"`,M.renderBeachItemSvg(x.id,'bi'+x.id),x.tr,x.en,WD.it===x.id)).join('')}${M.BEACH_TREATS_2.map(x=>wdBtn(`data-btreat="${x.id}"`,M.renderBeachTreatSvg(x.id,'bt'+x.id),x.tr,x.en)).join('')}</div>
    <div class="jb-acts">${n?`<button class="btn wd-act" id="wdWave">${qBtn('🌊','Dalgalar düzlesin')}</button>`:''}<button class="btn wd-act" id="wdScene">${WD.sc==='sunny_sand_bay'?qBtn('🌅','Deniz feneri plajı'):qBtn('☀️','Güneşli koy')}</button></div>`+wdTalesRow(t=>t.wd==='beach')}
function wdBeachClick(e){const M=wdPk('beach'),t=e.target;
  {const sb=t.closest('[data-sand]');if(sb){const p=M.SANDCASTLE_PARTS_6.find(x=>x.id===sb.dataset.sand),on=!WD.on[p.id];if(on)WD.on[p.id]=1;else delete WD.on[p.id];wdRender();wdCue(M.playBeachWaveCue,p.noteFreq);
    const c=$('wdBody').querySelector('.wd-castle');wdAnim(c,on?'joy_bounce':'curious_lean',900);if(on){jbBubble(c,p.cheerTr);wdSay(`${p.en}!`,p.cheerTr);try{heard(p.en,p.tr,'beach',[p.id])}catch(x){}
      if(Object.keys(WD.on).length===6){wdChars('clap_dance');wdHearts(c,'★');P.castles=(P.castles||0)+1;save();setTimeout(()=>wdSay('What a beautiful sandcastle!','Ne güzel bir kumdan kale!'),1600)}}return}}
  {const ib=t.closest('[data-bitem]');if(ib){const x=M.BEACH_ITEMS_6.find(q=>q.id===ib.dataset.bitem);WD.it=x.id;wdRender();wdCue(M.playBeachWaveCue,x.noteFreq);const st=$('wdBody').querySelector('.wd-star[data-bitem]');wdAnim(st,'joy_bounce',1000);jbBubble(st,x.soundTr);wdSay(`${x.en}!`,x.soundTr);try{heard(x.en,x.tr,'beach',[x.id])}catch(q){}return}}
  {const tb=t.closest('[data-btreat]');if(tb){const x=M.BEACH_TREATS_2.find(q=>q.id===tb.dataset.btreat);wdChars('warm_hug');jbBubble(wdBo(),x.cheerTr);wdSay(`${x.en}!`,x.cheerTr);return}}
  if(t.closest('#wdWave')){wdCue(M.playBeachWaveCue,392);WD.on={};wdRender();wdSay('Swoosh! The waves came. Let us build again!','Dalgalar geldi, kumu düzledi. Yeniden kuralım!');return}
  if(t.closest('[data-castle]')){wdAnim(t.closest('[data-castle]'),'giggle_wiggle',900);return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='sunny_sand_bay'?'sunset_lighthouse_beach':'sunny_sand_bay';wdRender();const S=M.BEACH_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}

// ---- Paket 35: Pastel Lunapark & Sirk (Altın Bilet → 6 oyun → ödül; fırıldakla nefes) ----
function wdCarnival(b){const M=wdPk('carnival');WD.sc=WD.sc||(isCalm()?'lantern_circus_evening':'pastel_fairground_day');WD.rides=WD.rides||{};const n=Object.keys(WD.rides).length,R=WD.ride&&M.CARNIVAL_RIDES_6.find(x=>x.id===WD.ride);
  const big=(R?wdBig(`data-ride="${R.id}"`,M.renderCarnivalRideSvg(R.id,'crb'),R.tr,'left:72%;top:50%;width:26%',R.id==='ferris_wheel'?'wd-slowspin':''):'')+
    (WD.pin?`<div class="wd-pin go" aria-hidden="true">${jbClean(M.renderCarnivalPropSvg('paper_pinwheel','pw'))}</div>`:'')+(WD.prize?wdBig(`data-prize="${WD.prize}"`,M.renderCarnivalPrizeSvg(WD.prize,'pz'),M.CARNIVAL_PRIZES_2.find(x=>x.id===WD.prize).tr,'left:50%;top:26%;width:14%'):'');
  b.innerHTML=jbStage({scene:wdSc2('carnival',WD.sc),chars:[{id:'bobo',x:24,y:72,w:17},{id:'toto',x:43,y:76,w:13}],extra:big})+
    (WD.tk?`<h3 class="tsh">🎡 Şenlik oyunları<small>${n} / 6</small></h3>`:`<div class="jb-acts"><button class="btn wd-act wd-curtain${WD.tkHint?' wd-pulse':''}" id="wdTicket">${wdSvg(M.renderCarnivalPropSvg('golden_ticket','gt'),'wd-tki')}<span class="qtx">Altın bileti göster</span></button></div>`)+
    `<div class="wd-row${wdY()}" role="group" aria-label="Lunapark oyunları">${M.CARNIVAL_RIDES_6.map(x=>wdBtn(`data-ride="${x.id}"`,M.renderCarnivalRideSvg(x.id,'cr'+x.id),x.tr,x.en,WD.rides[x.id])).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Şenlik">${M.CARNIVAL_PROPS_6.filter(x=>x.id!=='golden_ticket').map(x=>wdBtn(`data-cprop="${x.id}"`,M.renderCarnivalPropSvg(x.id,'cp'+x.id),x.tr,x.en)).join('')}</div>
    <div class="jb-acts">${n>=6?`<button class="btn wd-act" id="wdTkAgain">${qBtn('🎟️','Yeni bilet')}</button>`:''}<button class="btn wd-act" id="wdScene">${WD.sc==='pastel_fairground_day'?qBtn('🎪','Fenerli sirk akşamı'):qBtn('🎠','Güneşli lunapark')}</button></div>`+wdTalesRow(t=>t.wd==='carnival')}
function wdCarnivalClick(e){const M=wdPk('carnival'),t=e.target;
  if(t.closest('#wdTicket')){WD.tk=true;WD.tkHint=false;SFX.ok();wdCue(M.playCarouselCue,659.25);wdRender();wdChars('joy_bounce');wdSay('Here is my golden ticket!',M.CARNIVAL_PROPS_6.find(x=>x.id==='golden_ticket').cheerTr);return}
  {const rb=t.closest('[data-ride]');if(rb){const x=M.CARNIVAL_RIDES_6.find(q=>q.id===rb.dataset.ride);if(!WD.tk){WD.tkHint=true;wdRender();wdSay('Show your golden ticket first!','Önce altın biletini göster!');return}
    WD.ride=x.id;WD.rides[x.id]=1;WD.prize=null;wdRender();wdCue(M.playCarouselCue,x.noteFreq);const st=$('wdBody').querySelector('.wd-star[data-ride]');if(x.id!=='ferris_wheel')wdAnim(st,'joy_bounce',1000);jbBubble(st,x.cheerTr);wdSay(`${x.en}!`,x.cheerTr);try{heard(x.en,x.tr,'carnival',[x.id])}catch(q){}
    if(Object.keys(WD.rides).length===6){const pz=M.CARNIVAL_PRIZES_2[(P.carnPrizes||0)%2];setTimeout(()=>{if(!WD||WD.k!=='carnival')return;WD.prize=pz.id;P.carnPrizes=(P.carnPrizes||0)+1;save();wdRender();wdChars('clap_dance');wdHearts(null,'★');wdSay('You won a prize!',pz.cheerTr)},1800)}return}}
  {const pb=t.closest('[data-cprop]');if(pb){const x=M.CARNIVAL_PROPS_6.find(q=>q.id===pb.dataset.cprop);wdCue(M.playCarouselCue,x.noteFreq);
    if(x.id==='paper_pinwheel'){WD.pin=true;wdRender();wdAnim(wdBo(),'warm_hug',3000);wdSay('Breathe in slowly... and blow!','Burnundan yavaşça nefes al... ve fırıldağa üfle!');setTimeout(()=>{if(WD&&WD.k==='carnival'){WD.pin=false;const p2=$('wdBody').querySelector('.wd-pin');if(p2)p2.remove()}},5200);return}
    if(x.id==='confetti_box')wdHearts(null,'✦');wdChars(x.id==='unicycle_bear'?'clap_dance':'joy_bounce');jbBubble(wdBo(),x.cheerTr);wdSay(`${x.en}!`,x.cheerTr);try{heard(x.en,x.tr,'carnival',[x.id])}catch(q){}return}}
  {const zb=t.closest('[data-prize]');if(zb){const x=M.CARNIVAL_PRIZES_2.find(q=>q.id===zb.dataset.prize);wdAnim(zb,'joy_bounce',900);wdSay(`${x.en}!`,x.cheerTr);return}}
  if(t.closest('#wdTkAgain')){SFX.tap();WD.rides={};WD.tk=false;WD.ride=null;WD.prize=null;wdRender();wdSay('A new golden ticket!','Yeni bir altın bilet!');return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='pastel_fairground_day'?'lantern_circus_evening':'pastel_fairground_day';wdRender();const S=M.CARNIVAL_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}

// ---- Paket 36: Ağaç Ev Kütüphanesi & Dünya Dostluk Meydanı (dönen yerküre selamları) ----
const GLOBE_HI=[['Merhaba!','Türkçe'],['Hello!','İngilizce'],['Konnichiwa!','Japonca'],['Hola!','İspanyolca']];
function wdLibrary(b){const M=wdPk('library');WD.sc=WD.sc||'treehouse_book_nook';const all=M.LIBRARY_ITEMS_4.concat(M.WORLD_FRIENDS_4),it=WD.it&&all.find(x=>x.id===WD.it);
  const big=it?wdBig(`data-lib="${it.id}"`,M.LIBRARY_ITEMS_4.includes(it)?M.renderLibraryItemSvg(it.id,'lib'):M.renderWorldFriendSvg(it.id,'wfb'),it.tr,'left:66%;top:56%;width:20%',it.id==='colorful_globe'?'wd-slowspin':''):'';
  b.innerHTML=jbStage({scene:wdSc2('library',WD.sc),chars:[{id:'bobo',x:30,y:70,w:16},{id:'pipo',x:46,y:74,w:11},{id:'lulu',x:86,y:66,w:11}],extra:big})+
    `<div class="wd-row${wdY()}" role="group" aria-label="Kütüphane">${M.LIBRARY_ITEMS_4.map(x=>wdBtn(`data-lib="${x.id}"`,M.renderLibraryItemSvg(x.id,'li'+x.id),x.tr,x.en,WD.it===x.id)).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Dünya dostları">${M.WORLD_FRIENDS_4.map(x=>wdBtn(`data-lib="${x.id}"`,M.renderWorldFriendSvg(x.id,'wo'+x.id),x.tr,x.en,WD.it===x.id)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='treehouse_book_nook'?qBtn('🌍','Dünya meydanı'):qBtn('📚','Ağaç ev kütüphanesi')}</button></div>`+wdTalesRow(t=>t.wd==='library')}
function wdLibraryClick(e){const M=wdPk('library'),t=e.target,all=M.LIBRARY_ITEMS_4.concat(M.WORLD_FRIENDS_4);
  {const lb=t.closest('[data-lib]');if(lb){const x=all.find(q=>q.id===lb.dataset.lib);WD.it=x.id;wdRender();wdCue(M.playStoryChimeCue,x.noteFreq);const st=$('wdBody').querySelector('.wd-star');
    if(x.id==='colorful_globe'){const g=GLOBE_HI[WD.gi=((WD.gi==null?-1:WD.gi)+1)%GLOBE_HI.length];jbBubble(st,`${g[0]} (${g[1]})`);wdChars('joy_bounce');wdSay(g[0]==='Merhaba!'?'Hello in Turkish: Merhaba!':g[0]==='Hello!'?'Hello!':`${g[0]} That means hello!`,`${g[1]} "merhaba": ${g[0]}`);return}
    if(x.id!=='colorful_globe')wdAnim(st,'joy_bounce',1000);jbBubble(st,x.cheerTr);wdSay(`${x.en}!`,x.cheerTr);try{heard(x.en,x.tr,'library',[x.id])}catch(q){}return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='treehouse_book_nook'?'friendship_world_plaza':'treehouse_book_nook';WD.it=null;wdRender();const S=M.WORLD_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}
Object.assign(WD_FN,{winter:[wdWinter,wdWinterClick],meadow:[wdMeadow,wdMeadowClick],toyshop:[wdToyshop,wdToyshopClick],beach:[wdBeach,wdBeachClick],carnival:[wdCarnival,wdCarnivalClick],library:[wdLibrary,wdLibraryClick]});

// ---- Paket 33 + 36 hikâyeleri: metinleri yalnız Türkçe gelir; her sayfaya kısa İngilizce cümle (sayfa içeriğinden) eklenir ----
const W_TALE={snowman_missing_carrot:['winter','snowy_cabin_meadow','Paylaşma ve Sıcaklık',['It is snowing! Let us roll a snowball!','The snowman needs a carrot nose!','Hot cocoa for everyone!','Let us dance in the snow!']],
  aurora_skating_night:['winter','aurora_ice_rink','Cesaret ve Yardım',['Look at the bright lights in the sky!','Toto is skating. Hold my hand!','We drew a heart on the ice!','Let us share the star cookies!']],
  ladybug_seven_spots:['meadow','butterfly_flower_meadow','Doğaya Sevgi',['Hello, little ladybug! Let us count the spots.','A bee and a daisy!','Look at the shiny dewdrop!','A party at the mushroom house!']],
  firefly_lantern_parade:['meadow','firefly_clover_twilight','Sabır ve Doğaya Saygı',['Look! Little fireflies are glowing!','Slow and happy snail!','Look at the butterfly, then let it go!','Good night, fireflies!']],
  wooden_toyshop_symphony:['toyshop','wooden_toyshop_window','Paylaşma ve Düzen',['Welcome to the toy shop!','The top is spinning!','Let us share the teddy bear!','Time to tidy up the toys!']],
  bubble_dragon_castle:['toyshop','cloud_castle_courtyard','İyilik ve Paylaşma',['Hello, friendly dragon!','Big rainbow bubbles!','A star crown for my friend!','Up goes the wish lantern!']],
  sandcastle_crab_king:['beach','sunny_sand_bay','Doğayı Korumak',['Let us build a sandcastle!','Hello, little crab!','Listen to the seashell!','Goodbye, waves! See you soon!']],
  seagull_striped_ball:['beach','sunset_lighthouse_beach','Teşekkür Etmek',['Bounce, beach ball, bounce!','Thank you, seagull!','Let us sit under the umbrella!','Bye-bye, starfish!']],
  pastel_ferris_view:['carnival','pastel_fairground_day','Sabır ve Sıra',['Here is my golden ticket!','Up, up on the Ferris wheel!','Throw the ring! Pop, pop, popcorn!','A hug for the plush star!']],
  unicycle_bear_circus:['carnival','lantern_circus_evening','Cesaret ve Alkış',['The circus is starting!','The bear is juggling balls!','One, two, three! Hooray!','Confetti party! Let us dance!']],
  treehouse_popup_book:['library','treehouse_book_nook','Kitap Sevgisi',['Let us read in the treehouse!','The pop-up book opens!','Let us tell a story together!','Put the book back on the shelf.']],
  world_friendship_festival:['library','friendship_world_plaza','Dünya Dostluğu',['Spin the colorful globe!','A lantern and a nesting doll!','Shake, shake the maracas!','Hand in hand, we sing together!']]};
const WT_BM=['curious_lean','joy_bounce','warm_hug','clap_dance'],WT_FM=['idle_alive','giggle_wiggle','curious_lean','joy_bounce'];
function wtNorm(t,fam){const m=W_TALE[t.id]||['library','treehouse_book_nook','Dostluk',[]],fr=(/Toto/.test(t.heroCue)?'toto':/Lulu/.test(t.heroCue)?'lulu':'pipo');
  return Object.assign({},t,{fam,wd:m[0],sc:m[1],valueTr:m[2],coStarFriendId:fr,accent:t.accent,
    scenes:t.scenes.map((s,i)=>({speaker:'',boboMotion:WT_BM[i%4],friendMotion:WT_FM[i%4],age34Tr:s.age34,age57Tr:s.age57,age34En:m[3][i]||t.titleEn,age57En:m[3][i]||t.titleEn,interactiveActionTr:s.actionHint,funnyTwistTr:s.dialogue})),
    choices:(t.choices||[]).map(c=>({id:c.id,labelTr:c.labelTr,replyTr:c.rewardTr,replyEn:'Great choice!'}))})}

// =============== Paket 37–39: Sıcak Fırın & Pastane, Spor & Hareket Olimpiyatları, El Sanatları & Origami Atölyesi ===============
// Bu paketlerin çizim işlevleri yalnız kimlik alır (renderX(id)).
Object.assign(WD_DEF,{bakery:['BDS_BAKERY_PACK37','Sıcak Fırın ve Pastane','Warm bakery','cake'],sports:['BDS_SPORTS_PACK38','Spor ve Hareket Olimpiyatları','Sports day','star'],crafts:['BDS_MAKER_PLAY_PACK39','El Sanatları Masası','Craft table','star']});
Object.assign(WD_GDESC,{bakery:'Simit, kapkek, kurabiye: fırıncı Umi',sports:'6 oyun, su molası ve Dostluk Kupası',crafts:'Adım adım origami ve atölye araçları'});
Object.assign(WD_ICO,{bakery:()=>wdPk('bakery').renderBakeryTreatSvg('berry_cupcake'),sports:()=>wdPk('sports').renderSportGameSvg('soccer_ball'),crafts:()=>wdPk('crafts').renderOrigamiCraftSvg('paper_crane')});
Object.assign(WD_SC2,{bakery:'renderBakerySceneSvg',sports:'renderSportSceneSvg',crafts:'renderCraftSceneSvg'});

// ---- Paket 37: Sıcak Fırın & Pastane (6 ürün, 6 fırıncı aracı, hediye kutusu) ----
function wdBakery(b){const M=wdPk('bakery');WD.sc=WD.sc||'warm_morning_bakery';const T=WD.tr&&M.BAKERY_TREATS_6.find(x=>x.id===WD.tr);
  const big=T?wdBig(`data-btr="${T.id}"`,M.renderBakeryTreatSvg(T.id),T.tr,'left:72%;top:58%;width:18%',WD.hot?'wd-steam':''):'';
  b.innerHTML=jbStage({scene:wdSc2('bakery',WD.sc),chars:[{id:'bobo',x:26,y:72,w:17},{id:'lulu',x:44,y:76,w:12}],extra:big})+
    `<div class="wd-row${wdY()}" role="group" aria-label="Fırın ürünleri">${M.BAKERY_TREATS_6.map(x=>wdBtn(`data-btr="${x.id}"`,M.renderBakeryTreatSvg(x.id),x.tr,x.en,WD.tr===x.id)).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Fırıncı araçları">${M.BAKERY_TOOLS_6.map(x=>wdBtn(`data-btool="${x.id}"`,M.renderBakeryToolSvg(x.id),x.action,x.en)).join('')}${M.BAKERY_EXTRAS_2.map(x=>wdBtn(`data-bext="${x.id}"`,M.renderBakeryExtraSvg(x.id),x.tr,x.en)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='warm_morning_bakery'?qBtn('🌿','Bahçe terası'):qBtn('🥖','Sabah fırını')}</button></div>`+wdTalesRow(t=>t.wd==='bakery')}
function wdBakeryClick(e){const M=wdPk('bakery'),t=e.target;
  {const tb=t.closest('[data-btr]');if(tb){const x=M.BAKERY_TREATS_6.find(q=>q.id===tb.dataset.btr);WD.tr=x.id;WD.hot=false;wdRender();wdCue(M.playBakeryDingCue,x.noteFreq);const st=$('wdBody').querySelector('.wd-star');wdAnim(st,'joy_bounce',1000);wdAnim(wdBo(),'joy_bounce');jbBubble(st,x.storyCue);wdSay(`${x.en}!`,`${x.tr}: ${x.storyCue}`);try{heard(x.en,x.tr,'bakery',[x.id])}catch(q){}return}}
  {const ob=t.closest('[data-btool]');if(ob){const x=M.BAKERY_TOOLS_6.find(q=>q.id===ob.dataset.btool);wdCue(M.playBakeryDingCue,x.noteFreq);
    if(x.id==='oven_peel'&&WD.tr){WD.hot=true;wdRender();const T=M.BAKERY_TREATS_6.find(q=>q.id===WD.tr);wdChars('clap_dance');jbBubble($('wdBody').querySelector('.wd-star'),'Çın çın! Fırından taze çıktı!');wdSay(`Fresh from the oven! ${T.en}!`,`Çın çın! ${T.tr} fırından taze çıktı!`);return}
    const bo=wdBo();wdAnim(bo,'tool_action');jbBubble(bo,x.action);wdSay(`${x.en}!`,x.action);try{heard(x.en,x.tr,'bakery',[x.id])}catch(q){}return}}
  {const xb=t.closest('[data-bext]');if(xb){const x=M.BAKERY_EXTRAS_2.find(q=>q.id===xb.dataset.bext);wdCue(M.playBakeryDingCue,x.noteFreq);const fr=$('wdBody').querySelector('[data-jbch="lulu"]');wdAnim(fr,'warm_hug',1800);wdHearts(fr,'♥');jbBubble(fr,x.subtitle||x.tr);
    wdSay(x.id==='ribbon_pastry_box'?'A gift for my friend!':`${x.en}!`,x.subtitle||x.tr);if(x.id==='ribbon_pastry_box'){P.bakeGifts=(P.bakeGifts||0)+1;save()}return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='warm_morning_bakery'?'garden_pastry_terrace':'warm_morning_bakery';wdRender();const S=M.BAKERY_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}

// ---- Paket 38: Spor & Hareket (6 oyun; puan yok: hepsi denenince Dostluk Kupası / Gökkuşağı Madalyası; su molası) ----
function wdSports(b){const M=wdPk('sports');WD.sc=WD.sc||'sunny_grass_field';WD.tried=WD.tried||{};const n=Object.keys(WD.tried).length,G=WD.g&&M.SPORTS_GAMES_6.find(x=>x.id===WD.g);
  const big=(G?wdBig(`data-sgame="${G.id}"`,M.renderSportGameSvg(G.id),G.tr,'left:72%;top:56%;width:20%'):'')+(WD.medal?wdBig(`data-medal="${WD.medal}"`,M.renderSportMedalSvg(WD.medal),M.SPORTS_MEDALS_2.find(x=>x.id===WD.medal).tr,'left:50%;top:24%;width:14%'):'');
  b.innerHTML=jbStage({scene:wdSc2('sports',WD.sc),chars:[{id:'bobo',x:26,y:72,w:16},{id:'pipo',x:42,y:76,w:11},{id:'toto',x:56,y:78,w:11}],extra:big})+
    `<h3 class="tsh">🏅 Hareket oyunları<small>${n} / 6</small></h3>
    <div class="wd-row${wdY()}" role="group" aria-label="Oyunlar">${M.SPORTS_GAMES_6.map(x=>wdBtn(`data-sgame="${x.id}"`,M.renderSportGameSvg(x.id),x.tr,x.en,WD.tried[x.id])).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Ekipman">${M.SPORTS_GEAR_6.map(x=>wdBtn(`data-sgear="${x.id}"`,M.renderSportGearSvg(x.id),x.tr,x.en)).join('')}</div>
    <div class="jb-acts">${n>=6?`<button class="btn wd-act" id="wdSpAgain">${qBtn('🔄','Yeniden oyna')}</button>`:''}<button class="btn wd-act" id="wdScene">${WD.sc==='sunny_grass_field'?qBtn('🌈','Gökkuşağı parkuru'):qBtn('⚽','Güneşli saha')}</button></div>`+wdTalesRow(t=>t.wd==='sports')}
function wdSportsClick(e){const M=wdPk('sports'),t=e.target;
  {const gb=t.closest('[data-sgame]');if(gb){const x=M.SPORTS_GAMES_6.find(q=>q.id===gb.dataset.sgame);WD.g=x.id;WD.tried[x.id]=1;WD.medal=null;wdRender();wdCue(M.playSportCheerCue,x.noteFreq);const st=$('wdBody').querySelector('.wd-star[data-sgame]');wdAnim(st,'joy_bounce',1000);
    wdChars(x.id==='yoga_mat'?'warm_hug':x.id==='jump_rope'?'joy_bounce':'clap_dance');jbBubble(st,x.moveCue);wdSay(`${x.en}! Let us move!`,x.moveCue);try{heard(x.en,x.tr,'sports',[x.id])}catch(q){}
    if(Object.keys(WD.tried).length===6){const md=M.SPORTS_MEDALS_2[(P.sportCups||0)%2];setTimeout(()=>{if(!WD||WD.k!=='sports')return;WD.medal=md.id;P.sportCups=(P.sportCups||0)+1;save();wdRender();wdChars('clap_dance');wdHearts(null,'★');wdSay('Everyone played together! Friendship for all!',`${md.tr}: ${md.subtitle}`)},1800)}return}}
  {const qb=t.closest('[data-sgear]');if(qb){const x=M.SPORTS_GEAR_6.find(q=>q.id===qb.dataset.sgear);wdCue(M.playSportCheerCue,x.noteFreq);const bo=wdBo();wdAnim(bo,x.id==='water_bottle'?'warm_hug':x.id==='mini_trampoline'?'joy_bounce':'tool_action');jbBubble(bo,x.tip);
    wdSay(x.id==='water_bottle'?'Water break! Drink some water.':`${x.en}!`,x.tip);try{heard(x.en,x.tr,'sports',[x.id])}catch(q){}return}}
  {const mb=t.closest('[data-medal]');if(mb){const x=M.SPORTS_MEDALS_2.find(q=>q.id===mb.dataset.medal);wdAnim(mb,'joy_bounce',900);wdSay(`${x.en}!`,x.subtitle);return}}
  if(t.closest('#wdSpAgain')){SFX.tap();WD.tried={};WD.g=null;WD.medal=null;wdRender();wdSay('Let us play again!','Haydi yeniden oynayalım!');return}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='sunny_grass_field'?'rainbow_obstacle_park':'sunny_grass_field';wdRender();const S=M.SPORTS_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}

// ---- Paket 39: El Sanatları Masası (origami 3 adımda sesli katlanır; 4 atölye aracı) ----
const FOLD_STEPS=[['Fold the paper in half!','Kağıdı ikiye katla!'],['Fold the corners!','Köşeleri içe katla!'],['Open it up! Ta-da!','Aç bakalım! İşte oldu!']];
const FOLD_SHAPE=['<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="6" y="6" width="188" height="188" rx="44" fill="#FFFDF7" stroke="#F2CC8F" stroke-width="6"/><rect x="36" y="36" width="128" height="128" rx="6" fill="#FDE3EA" stroke="#3D322C" stroke-width="6"/></svg>','<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="6" y="6" width="188" height="188" rx="44" fill="#FFFDF7" stroke="#F2CC8F" stroke-width="6"/><path d="M36 150 L164 150 L100 50 Z" fill="#FDE3EA" stroke="#3D322C" stroke-width="6" stroke-linejoin="round"/></svg>','<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="6" y="6" width="188" height="188" rx="44" fill="#FFFDF7" stroke="#F2CC8F" stroke-width="6"/><path d="M50 140 L150 140 L100 70 Z" fill="#FDE3EA" stroke="#3D322C" stroke-width="6" stroke-linejoin="round"/><path d="M100 70 L100 140" stroke="#3D322C" stroke-width="4"/></svg>'];
function wdCrafts(b){const M=wdPk('crafts');WD.sc=WD.sc||'sunny_craft_table';const O=WD.or&&M.ORIGAMI_CRAFTS_4.find(x=>x.id===WD.or),st=WD.st||0,done=O&&st>=3;
  const big=O?`<button class="wd-it wd-star${done&&O.id==='paper_boat'&&WD.sc==='paper_boat_stream'?' wd-float':''}" data-fold style="left:70%;top:56%;width:20%" aria-label="${esc(O.tr)}">${done?jbClean(M.renderOrigamiCraftSvg(O.id)):FOLD_SHAPE[st]}</button>`:'';
  b.innerHTML=jbStage({scene:wdSc2('crafts',WD.sc),chars:[{id:'bobo',x:26,y:72,w:16},{id:'lulu',x:44,y:76,w:12}],extra:big})+
    (O?`<div class="jb-text"><b lang="en">${done?esc(O.en)+'!':esc(FOLD_STEPS[st][0])}</b><span>${done?esc(O.foldTip):`Adım ${st+1} / 3: ${esc(FOLD_STEPS[st][1])}`}</span></div>
      <div class="jb-acts">${done?'':`<button class="btn wd-act" id="wdFold">${qBtn('📄','Katla')}</button>`}</div>`:`<div class="jb-text"><b lang="en">Let us make origami!</b><span>Bir origami seç, Umi ile adım adım katlayalım.</span></div>`)+
    `<div class="wd-row${wdY()}" role="group" aria-label="Origami">${M.ORIGAMI_CRAFTS_4.map(x=>wdBtn(`data-ori="${x.id}"`,M.renderOrigamiCraftSvg(x.id),x.tr,x.en,WD.or===x.id)).join('')}</div>
    <div class="wd-row wd-tools${wdY()}" role="group" aria-label="Atölye araçları">${M.CRAFT_TOOLS_4.map(x=>wdBtn(`data-ctool="${x.id}"`,M.renderCraftToolSvg(x.id),x.tr,x.en)).join('')}</div>
    <div class="jb-acts"><button class="btn wd-act" id="wdScene">${WD.sc==='sunny_craft_table'?qBtn('⛵','Kağıt tekne deresi'):qBtn('✂️','El sanatları masası')}</button></div>`+wdTalesRow(t=>t.wd==='crafts')}
function wdCraftsClick(e){const M=wdPk('crafts'),t=e.target;
  {const ob=t.closest('[data-ori]');if(ob){const x=M.ORIGAMI_CRAFTS_4.find(q=>q.id===ob.dataset.ori);WD.or=x.id;WD.st=0;wdRender();wdCue(M.playCraftSparkleCue,x.noteFreq);wdSay(`Let us fold a ${x.en.replace(/^Origami /,'').toLowerCase()}! ${FOLD_STEPS[0][0]}`,`${x.tr} katlayalım. ${FOLD_STEPS[0][1]}`);return}}
  if(t.closest('#wdFold')||(t.closest('[data-fold]')&&WD.st<3)){const x=M.ORIGAMI_CRAFTS_4.find(q=>q.id===WD.or);if(!x)return;WD.st=(WD.st||0)+1;SFX.pop();wdRender();const st=$('wdBody').querySelector('.wd-star');wdAnim(st,'joy_bounce',800);
    if(WD.st>=3){wdCue(M.playCraftSparkleCue,x.noteFreq*1.5);wdChars('clap_dance');wdHearts(st,'✦');jbBubble(st,x.foldTip);wdSay(`${x.en}! Ta-da!`,x.foldTip);P.origami=P.origami||[];if(!P.origami.includes(x.id)){P.origami.push(x.id);save()}try{heard(x.en,x.tr,'crafts',[x.id])}catch(q){}}
    else{wdCue(M.playCraftSparkleCue,x.noteFreq);wdSay(FOLD_STEPS[WD.st][0],FOLD_STEPS[WD.st][1])}return}
  if(t.closest('[data-fold]')){const x=M.ORIGAMI_CRAFTS_4.find(q=>q.id===WD.or);wdAnim(t.closest('[data-fold]'),'joy_bounce',900);wdSay(`${x.en}!`,x.foldTip);return}
  {const cb=t.closest('[data-ctool]');if(cb){const x=M.CRAFT_TOOLS_4.find(q=>q.id===cb.dataset.ctool);wdCue(M.playCraftSparkleCue,x.noteFreq);const bo=wdBo();wdAnim(bo,'tool_action');jbBubble(bo,x.tip);wdSay(`${x.en}!`,x.tip);try{heard(x.en,x.tr,'crafts',[x.id])}catch(q){}return}}
  if(t.closest('#wdScene')){SFX.tap();WD.sc=WD.sc==='sunny_craft_table'?'paper_boat_stream':'sunny_craft_table';wdRender();const S=M.CRAFT_SCENES_2.find(x=>x.id===WD.sc);wdSay(S.en,S.tr);return}}
Object.assign(WD_FN,{bakery:[wdBakery,wdBakeryClick],sports:[wdSports,wdSportsClick],crafts:[wdCrafts,wdCraftsClick]});

// ---- Paket 39 hikâyeleri: yalnız Türkçe, her sayfada 2 seçenek → ilk seçenek mini eylem, son sayfanın seçenekleri karar; İngilizce sayfa cümleleri eklenir ----
Object.assign(W_TALE,{tale_warm_simit_morning:['bakery','warm_morning_bakery','Paylaşma',['Good morning, bakery! Let us make dough.','Roll, roll! A big ring of simit!','Ding ding! The simits are ready!','Let us share breakfast with friends!']],
  tale_berry_cupcake_box:['bakery','garden_pastry_terrace','Sevgiyle Hediye',['Whisk, whisk! Pink fluffy cream!','Pink stars on the cupcakes!','A gift box with a ribbon!','Thank you! A big hug!']],
  tale_friendship_cup:['sports','sunny_grass_field','Centilmenlik',['Stretch up high! Let us warm up!','Pass the ball to your friend!','Are you okay? Let me help you up!','A friendship cup for everyone!']],
  tale_rainbow_parkour:['sports','rainbow_obstacle_park','Denge ve Sabır',['One, two, three! Jump the rope!','Ride the scooter slowly!','Bounce, bounce! Now breathe slowly.','Hooray! We all finished together!']],
  tale_origami_paper_boat:['crafts','paper_boat_stream','Sabırla Üretmek',['Fold the square paper!','A hat turns into a boat!','Float, little boat, float!','The boat is home safe!']],
  tale_pompom_crane_workshop:['crafts','sunny_craft_table','Yaratıcılık',['Our craft table is ready!','A pink paper crane!','Soft and colorful pompoms!','Look at our little art show!']]});
function mpNorm(t){const m=W_TALE[t.id]||['crafts','sunny_craft_table','Yaratıcılık',[]],sc=t.scenes||[],last=sc[sc.length-1]||{choices:[]};
  return {id:t.id,fam:'maker',wd:m[0],sc:m[1],valueTr:m[2],titleTr:t.tr,titleEn:t.en,accent:t.accent,coStarFriendId:t.packTheme==='sports'?'pipo':t.packTheme==='bakery'?'lulu':'toto',
    scenes:sc.map((s,i)=>({speaker:'',boboMotion:WT_BM[i%4],friendMotion:WT_FM[i%4],age34Tr:s.text34,age57Tr:s.text57,age34En:m[3][i]||t.en,age57En:m[3][i]||t.en,interactiveActionTr:(s.choices[0]||{}).label||'',funnyTwistTr:(s.choices[0]||{}).feedback||''})),
    choices:(last.choices||[]).map((c,i)=>({id:'c'+i,labelTr:c.label,replyTr:c.feedback,replyEn:'Great choice!'}))}}

function wdRegister(){Object.keys(WD_DEF).forEach(k=>{if(!wdOn(k)||GDEF[k])return;const d=WD_DEF[k];GDEF[k]={cat:'dunya',tr:d[1],en:d[2],ic:d[3],ico:WD_ICO[k]&&(()=>{try{return WD_ICO[k]()}catch(e){return ''}}),nw:1,scr:1,d:WD_GDESC[k]};GAMES[k]=()=>{run=null;runBar();openWorld(k)};
  Object.values(AGE).forEach(a=>{if(a.g&&!a.g.includes(k)){const j=a.g.indexOf('jobs');a.g.splice(j>=0?j+1:a.g.length,0,k)}})})}
// Paket 16–21 açılışı yavaşlatmasın diye ayrı dosyada (studio-paketler-2.js): Oyunlar / Masallar / Meslekler ekranına girilince bir kez yüklenir
let PK2=null;
function pk2(){if(window.BDS_MUSIC_BAND_PACK16||window.BDS_SPACE_EXPLORER_PACK21)return Promise.resolve();if(PK2)return PK2;
  PK2=new Promise(res=>{const sc=document.createElement('script');sc.src='studio-paketler-2.js';sc.onload=sc.onerror=()=>res();document.head.appendChild(sc)}).then(()=>{wdRegister();
    if(scr==='games')renderGames();if(scr==='tales')try{renderPjShelf()}catch(e){}});return PK2}
wdRegister();
{const _g=RENDER.games;RENDER.games=()=>{_g();pk2()};const _t=RENDER.tales;RENDER.tales=()=>{_t();pk2()};const _j=RENDER.jobs;RENDER.jobs=()=>{_j();pk2()}}


// =============== Umi & Babi: ikiz rehberler (2026-12-18) ===============
// Umi (kız): mevcut karakter çizimi + mercan rengi çiçek toka (başla birlikte hareket eder).
// Babi (erkek): aynı tür karakter, daha koyu bal rengi tüy (yalnız çizimde renk süzgeci) + yıldızlı yeşil fular. Cinsiyet kalıbı rengi (pembe/mavi) yok.
// Seçili rehber profilde (prof().m = 'umi' | 'babi'); eski maskotlu profillerde rehber Umi'dir.
const guideId=()=>{try{const M=myMascot();return M&&M.id==='babi'?'babi':'umi'}catch(e){return 'umi'}};
const guideName=g=>(GUIDE_M[g||guideId()]||GUIDE_M.umi).name;
const UMI_CLIP='<g class="umi-clip" aria-hidden="true"><g stroke="#3D322C" stroke-width="3">'+[0,72,144,216,288].map(a=>`<circle cx="${(Math.cos(a*Math.PI/180)*11).toFixed(1)}" cy="${(Math.sin(a*Math.PI/180)*11).toFixed(1)}" r="9" fill="#E86F5C"/>`).join('')+'</g><circle r="7" fill="#F6C453" stroke="#3D322C" stroke-width="3"/></g>';
const BABI_SCARF='<g class="babi-scarf" aria-hidden="true"><path d="M-46 -6 Q0 14 46 -6 L30 10 Q0 22 -30 10 Z" fill="#3FA796" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/><path d="M-4 12 L10 44 L22 14 Z" fill="#3FA796" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/><path d="M8 18l2.4 5 5.4.6-4 3.6 1.1 5.3-4.9-2.7-4.9 2.7 1.1-5.3-4-3.6 5.4-.6z" fill="#FFFDF7"/></g>';
// bir <g> grubunun kapanışını bulup içine ekler (iç içe grupları sayar)
function svgGEnd(s,from){let d=0;const re=/<g\b[^>]*?(\/?)>|<\/g>/g;re.lastIndex=from;let m;while((m=re.exec(s))){if(m[0].startsWith('</'))d--;else if(!m[1])d++;if(d===0)return m.index}return -1}
function svgInG(s,attr,content,atStart){const i=s.indexOf(attr);if(i<0)return null;const gs=s.lastIndexOf('<g',i);if(gs<0)return null;
  if(atStart)return s.slice(0,gs)+content+s.slice(gs);const e=svgGEnd(s,gs);return e<0?null:s.slice(0,e)+content+s.slice(e)}
// kind: 'b01' = Paket 01 pozu (baş / boyun yuvaları), 'rig' = Paket 13/14 rig'li karakter (head / body grupları); ikisi de 400×400
function guideArt(svg,kind,g){g=g||guideId();if(!svg)return svg;let out=null;
  if(g==='babi'){out=kind==='b01'?svgInG(svg,'data-slot="neck"',`<g transform="translate(0 4)">${BABI_SCARF}</g>`):svgInG(svg,'data-rig="head"',`<g transform="translate(200 228)">${BABI_SCARF}</g>`,true);
    out=(out||svg).replace(/<svg\b/,'<svg data-guide="babi"')}
  else out=kind==='b01'?svgInG(svg,'data-slot="head"',`<g transform="translate(40 14)">${UMI_CLIP}</g>`):svgInG(svg,'data-rig="head"',`<g transform="translate(240 140)">${UMI_CLIP}</g>`);
  return out||svg}
// profil resmi / maskot yeri için 300×300 iç içerik (data4.js mascotSvg buradan çizer)
window.guideSvg300=function(id){try{if(window.BDS_BOBO_PACK01){const sv=guideArt(b01SvgRaw('idle_wave'),'b01',id);return sv.replace(/^<svg[^>]*>/,`<svg x="0" y="0" width="300" height="300" viewBox="0 0 400 400"${id==='babi'?' data-guide="babi"':''}>`)}}catch(e){}
  const b=AVATARS.find(x=>x.id==='bear');return b?b.svg:''};
// Rehberi gösteren büyük düğme (ana ekran, karşılama, sihirbaz)
function guideBtn(g,attr,cls){const pose=g==='babi'?'happy_jump':'idle_wave';let sv='';try{sv=guideArt(b01SvgRaw(pose),'b01',g)}catch(e){sv=window.guideSvg300(g)}
  return `<button class="guide-b ${cls||''} g-${g}" ${attr||''} aria-label="${guideName(g)}"><span class="guide-art" aria-hidden="true">${jbClean(sv)}</span><b>${guideName(g)}</b></button>`}


// =============== Paket 40–42: uygulama kabuğu (giriş sahnesi, profil/yaş, ebeveyn kapısı, Canlı Masal Ana Ekranı + alt çubuk) ===============
const SP40=()=>window.BDS_SPLASH_V2_PACK40,PG41=()=>window.BDS_PROFILE_GATE_PACK41,HH42=()=>window.BDS_HOME_HUB_PACK42;
function homeScr(){return window.BDS_HOME_HUB_PACK42&&document.getElementById('hub')?'hub':'journey'}
function atmNow(){if(P&&P.atm&&P.atm.d===dk())return P.atm.t;const h=new Date().getHours();if(isCalm())return 'night';return h<11?'morning':h<17?'day':h<20?'sunset':'night'}
const ATM=[['morning','🌅','Sabah'],['day','🌈','Gündüz'],['sunset','🏮','Akşam'],['night','🌙','Gece']];
const atmB=t=>{const S=SP40();return S&&(S.SPLASH_BACKDROPS_4.find(x=>x.timeOfDay===t)||S.SPLASH_BACKDROPS_4[1])};
const cl42=sv=>jbClean(String(sv||'')).replace(/<svg\b/,'<svg preserveAspectRatio="xMidYMid slice"');

// ---- Paket 40: Sinematik Giriş (ilk açılış = karşılama ekranı) ----
function renderSplash40(){const S=SP40(),hw=document.querySelector('#welcome .hero-w');if(!S||!hw)return;const B=atmB(atmNow());
  hw.classList.add('w40');let bg=hw.querySelector('.w40-bg');if(!bg){hw.insertAdjacentHTML('afterbegin','<div class="w40-bg" aria-hidden="true"></div><div class="w40-emb" aria-hidden="true"></div><p class="w40-hi"></p>');bg=hw.querySelector('.w40-bg')}
  bg.innerHTML=cl42(S.renderSplashBackdropSvg(B.id,'w40'));hw.querySelector('.w40-emb').innerHTML=jbClean(S.renderSplashBrandElementSvg('brand_wordmark_emblem','w40e'));hw.querySelector('.w40-hi').textContent=B.greetingTr;
  const tw=$('wBobo');if(tw){tw.classList.add('w40-twins');tw.innerHTML=['umi','babi'].map(g=>guideBtn(g,`data-wguide="${g}"`)).join('');tw.removeAttribute('aria-hidden')}
  const g=$('wGuest');if(g&&!g.dataset.w40){g.dataset.w40=1;g.classList.add('w40-go');g.innerHTML=`<span>Maceraya Başla</span><small>Kayıtsız dene · 15 saniyede oyunda</small>`}}
{const _w=RENDER.welcome;RENDER.welcome=()=>{_w();try{renderSplash40()}catch(e){}}}
$('wBobo')&&$('wBobo').addEventListener('click',e=>{const b=e.target.closest('[data-wguide]');if(!b)return;SFX.pop();const g=b.dataset.wguide;wdAnim(b,'joy_bounce',900);guide(`Hello! I am ${guideName(g)}.`,`Merhaba! Ben ${guideName(g)}.`)});
{const g=$('wGuest');if(g)g.addEventListener('click',()=>{try{const S=SP40();if(S)wdCue(S.playWelcomeArpeggio)}catch(e){}},true)}

// ---- Paket 41: yaş dünyası kartları (sihirbaz), profil resimleri, ebeveyn kapısı fener kilidi ----
function wzAgeCards(){const G=PG41(),b=$('wzBody');if(!G||!b||!b.querySelector('[data-age]')||b.querySelector('.aw41'))return;b.querySelectorAll('.age-art').forEach(x=>x.remove());
  const card=(id,first)=>{const c=G.AGE_WORLD_CARDS_2.find(x=>x.id===id),f=b.querySelector(`[data-age="${first}"]`);if(c&&f)f.insertAdjacentHTML('beforebegin',`<div class="aw41" aria-hidden="true">${jbClean(G.renderAgeWorldCardSvg(c.id,'aw'+first))}<span><b>${esc(c.titleTr)}</b><small>${esc(c.subtitleTr)}</small></span></div>`)};
  card('age_world_3_4_deluxe',3);card('age_world_5_7_deluxe',5)}
{const _r=wzRender;wzRender=function(){_r();try{wzAgeCards()}catch(e){}}}
{const gb=document.querySelector('#gate .box');if(gb&&PG41()&&!gb.querySelector('.g41')){gb.querySelectorAll('.g-frame').forEach(x=>x.remove());gb.classList.remove('g-framed');
  gb.insertAdjacentHTML('afterbegin',`<div class="g41" aria-hidden="true">${jbClean(PG41().renderGateStateSvg('parent_gate_lantern_lock','g41'))}</div>`)}}
{const pb=$('parent');if(pb&&PG41()&&!pb.querySelector('.pd41')){const h=pb.querySelector('.hdr');if(h)h.insertAdjacentHTML('afterend',`<div class="pd41" aria-hidden="true">${cl42(PG41().renderGateStateSvg('parent_dashboard_banner','pd41'))}</div>`)}}

// ---- Paket 42: Canlı Masal Ana Ekranı ----
const PORTAL_GO={coloring:'home',stories:'tales',town:'journey',workshops:'atelier',music:'listen',bedtime:'calm'};
function hubDaily(){const L=[['tales','Bugün yeni bir masal dinleyelim!','A new story today!'],['home','Bugün bir resim boyayalım!','Let us paint a picture!'],['games','Bugün bir keşif dünyasına gidelim!','Let us explore a new world!'],['journey','Bugün kasabayı gezelim!','Let us visit the town!'],['listen','Bugün bir şarkı söyleyelim!','Let us sing a song!']];
  const n=[...dk()].reduce((a,c)=>a+c.charCodeAt(0),0);return L[n%L.length]}
function renderHub(){const H=HH42(),S=SP40();if(!H||!P)return;applyAgeLook();const p=prof()||{},t=atmNow(),B=atmB(t),g=guideId(),D=hubDaily(),y=young();
  $('hubTop').innerHTML=`<button class="hub-me" id="hubMe" aria-label="Profil: ${esc(p.name||'')}"><span class="av">${avHtml(p.av)}</span><b>${esc(p.name||'')}</b></button>
    <div class="hub-atm" role="group" aria-label="Zaman atmosferi">${ATM.map(([k,ic,tr])=>`<button data-atm="${k}"${k===t?' class="on" aria-current="true"':''} aria-label="${tr}"><span aria-hidden="true">${ic}</span></button>`).join('')}</div>
    <button class="hub-par" id="hubPar" aria-label="Ebeveyn Köşesi">${jbClean(H.renderHomeWidgetSvg('home_parent_corner_card','hp'))}</button>`;
  $('hubHero').innerHTML=`<div class="hub-bg" aria-hidden="true">${B?cl42(S.renderSplashBackdropSvg(B.id,'hb')):''}</div><div class="hub-twins">${['umi','babi'].map(x=>guideBtn(x,`data-hguide="${x}"`,x===g?'sel':'')).join('')}</div>`;
  $('hubDaily').innerHTML=`<button class="hub-day" data-go2="${D[0]}"><span class="hub-day-bg" aria-hidden="true">${cl42(H.renderHomeWidgetSvg('home_daily_banner_ribbon','hd'))}</span><span class="hub-day-t"><small>Günün Macerası</small><b>${esc(D[1])}</b></span></button>`;
  $('hubPortals').innerHTML=H.HOME_PORTALS_6.map(x=>`<button class="hub-pt" data-portal="${x.id}" data-route="${x.routeHint}" style="--ac:${x.accent};--sf:${x.surface}" aria-label="${esc(x.tr)}"><span class="hub-pt-i" aria-hidden="true">${jbClean(H.renderHomePortalSvg(x.id,'p'+x.id))}</span><b>${esc(x.tr)}</b>${y?'':`<small>${esc(x.subtitleTr)}</small>`}</button>`).join('');
  $('hubWidgets').innerHTML=`<button class="hub-w" id="hubMood" aria-label="Duygu Pusulası">${jbClean(H.renderHomeWidgetSvg('home_mood_compass_widget','hm'))}<b>Bugün nasılsın?</b></button><button class="hub-w" id="hubMoon" aria-label="Akşam sakin modu">${jbClean(H.renderHomeWidgetSvg('home_bedtime_moon_dock','hn'))}<b>Sakin mod</b></button>`}
RENDER.hub=()=>{renderHub();const g=guideId(),h=new Date().getHours();if(!renderHub.said||renderHub.said!==dk()){renderHub.said=dk();setTimeout(()=>{if(scr==='hub')guide(`Hello! I am ${guideName(g)}. Let us play!`,`Merhaba! Ben ${guideName(g)}. Haydi oynayalım!`)},500)}};
$('hub')&&$('hub').addEventListener('click',e=>{const t=e.target;
  {const pb=t.closest('[data-portal]');if(pb){const x=HH42().HOME_PORTALS_6.find(q=>q.id===pb.dataset.portal);wdCue(HH42().playPortalTapCue,x.noteFreq);wdAnim(pb,'joy_bounce',600);try{guide(x.en,x.tr)}catch(q){}setTimeout(()=>show(PORTAL_GO[x.routeHint]||'journey'),250);return}}
  {const db=t.closest('[data-go2]');if(db){SFX.tap();show(db.dataset.go2);return}}
  {const gb=t.closest('[data-hguide]');if(gb){const g=gb.dataset.hguide,pf=prof();SFX.pop();if(pf&&pf.m!==g&&MSC(g)){pf.m=g;if(!pf.av||GUIDE_M[pf.av]||MSC(pf.av))pf.av=g;S.set('profiles',profiles)}renderHub();const b2=$('hub').querySelector(`[data-hguide="${g}"]`);wdAnim(b2,'joy_bounce',900);guide(`Hello! I am ${guideName(g)}.`,`Merhaba! Ben ${guideName(g)}, senin rehberin.`);return}}
  {const ab=t.closest('[data-atm]');if(ab){SFX.tap();P.atm={d:dk(),t:ab.dataset.atm};save();renderHub();return}}
  if(t.closest('#hubPar')){SFX.tap();openGate('parent');return}
  if(t.closest('#hubMe')){SFX.tap();show((profiles||[]).length>1?'who':'album');return}
  if(t.closest('#hubMood')){SFX.tap();show('feel');return}
  if(t.closest('#hubMoon')){SFX.tap();show('calm');return}});


// ---- alt gezinme çubuğu: Keşfet · Boya · Masallar · Oyunlar · Uyku (başparmak bölgesi, sabit) ----
const NAV=[['hub','🧭','Keşfet'],['home','🖍️','Boya'],['tales','📚','Masallar'],['games','🎮','Oyunlar'],['calm','🌙','Uyku']];
const NAV_ON=['hub','home','tales','games','calm'];
function navSync(){const n=$('navBar');if(!n)return;const on=!!(P&&HH42()&&NAV_ON.includes(scr));n.hidden=!on;document.body.classList.toggle('has-nav',on);
  n.querySelectorAll('[data-nav]').forEach(b=>{const a=b.dataset.nav===scr||(b.dataset.nav==='hub'&&scr==='journey');b.classList.toggle('on',a);if(a)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}
{const n=$('navBar');if(n){n.innerHTML=NAV.map(([k,ic,tr])=>`<button data-nav="${k}" aria-label="${tr}">${qBtn(ic,tr)}</button>`).join('');
  n.addEventListener('click',e=>{const b=e.target.closest('[data-nav]');if(!b)return;SFX.tap();if(b.dataset.nav===scr&&scr!=='hub')return;show(b.dataset.nav==='hub'?homeScr():b.dataset.nav)})}}
{const _sh=show;show=function(id,o){const r=_sh(id,o);try{navSync()}catch(e){}return r}}
navSync();if(scr==='welcome')try{renderSplash40()}catch(e){}if(scr==='hub')try{RENDER.hub()}catch(e){}

}