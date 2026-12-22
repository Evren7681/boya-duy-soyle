// meydan.js: Sprint 12 "Meydan okuma ve bağ". app.js, kabuk.js ve kitler.js'ten sonra yüklenir; app.js'in üst düzey adlarını doğrudan kullanır.
//  1) Kelime Sandığı: Terzi & Kuaför ve Boyama ekranının üst çubuğunda günde bir sandık; rehber İngilizce bir kelime söyler, doğru resme dokununca açılır.
//  2) İz kapıları: Sanat Duvarı'nda bir resmi açınca izleri (🏁 pist, 🌿 teraryum, 📖 masal) dokunulabilir kapı olur; teraryumda eser parlar.
//  3) Gölge Tiyatrosu (öneri A): çocuğun eseri duvarda gölge; fener yaklaşınca gölge büyür, uzaklaşınca küçülür: big / small / near / far.
//  4) Hikâye Zarı (öneri B): üç resimli zar (kahraman, yer, nesne); rehber üç kelimeyi söyler, aile telefonu bırakıp birlikte masal uydurur.
// Kaybetmek yok, süre yok, puan yok. Yanlış seçimde yalnız o şeyin adı söylenir. Dokunulan her hedef ≥ 96 px.
'use strict';
(function(){
const ov=(id,label)=>{let o=$(id);if(!o){document.body.insertAdjacentHTML('beforeend',`<div id="${id}" class="ruya md-ov" role="dialog" aria-modal="true" aria-label="${label}"></div>`);o=$(id)}return o};
const close=id=>{const o=$(id);if(o){o.classList.remove('on');o.innerHTML=''}};
const art=w=>/^[aeiou]/i.test(w)?'an':'a';
const pic=(p,cls)=>`<span class="${cls||'md-pic'}" data-mdp="${p.id}" aria-hidden="true">${svgOf(p)}</span>`;
const paintAll=root=>root.querySelectorAll('[data-mdp]').forEach(e=>{try{paintWith(e,defaultFill(byId(e.dataset.mdp)))}catch(x){}});
// yalnız tek kelimelik, kısa temel sözcükler ("cloud whale" gibi masal varlıkları ve bayrak gibi semboller sandığa girmez)
const okWord=p=>p&&p.th!=='numbers'&&p.th!=='shapes'&&!p.id.startsWith('c:')&&/^[a-z]{2,9}$/.test(p.en||'')&&!/flag/.test(p.id);

// ---------------- 1) Kelime Sandığı ----------------
const KS_SCR=['tailor','color'];
function ksPool(){const due=(()=>{try{return loopDue()}catch(e){return []}})().map(x=>typeof x==='string'?x:x&&x.id).map(byId).filter(okWord);
  const known=(P.learned||[]).map(byId).filter(okWord),base=(()=>{try{return agePics()}catch(e){return PICS}})().filter(okWord);
  return {due,all:[...new Set([...known,...base])]}}
function ksOpenable(s){if(!P||!KS_SCR.includes(s))return false;const k=P.ks||{};return !(k.d===dk()&&(k.done||[]).includes(s))}
function ksBtn(s){const sec=$(s),h=sec&&sec.querySelector('.hdr');if(!h)return;let b=h.querySelector('.ks-btn');if(!ksOpenable(s)){if(b)b.remove();return}
  if(b)return;const sv=typeof pkv==='function'&&pkv('STICKER_MAGIC_PACK51','renderAlbumSceneSvg','scene_glowing_treasure_chest','ksb');
  h.insertAdjacentHTML('beforeend',`<button class="round ks-btn" data-ks="${s}" aria-label="Kelime sandığı">${sv?`<span class="ks-sv" aria-hidden="true">${sv}</span>`:'<span aria-hidden="true">🧰</span>'}</button>`)}
let KS=null;
function ksStart(s){const {due,all}=ksPool();const tgt=due[0]||all[Math.floor(Math.random()*all.length)];if(!tgt)return;const n=young()?2:3;
  const oth=all.filter(p=>p.id!==tgt.id).sort(()=>Math.random()-.5).slice(0,n-1),opts=[tgt,...oth].sort(()=>Math.random()-.5);KS={s,tgt,miss:0};
  const o=ov('ksOv','Kelime sandığı');o.innerHTML=`<div class="md-box"><div class="ks-chest" id="ksChest" aria-hidden="true">🧰</div><p class="md-q"><b lang="en">Find the ${esc(tgt.en)}!</b><span>${esc(tgt.tr)} hangisi?</span></p>
    <div class="md-opts">${opts.map(p=>`<button class="md-o" data-kso="${p.id}" aria-label="${esc(p.en)}">${pic(p)}</button>`).join('')}</div>
    <button class="btn md-x" id="ksX" aria-label="Kapat">${qBtn('✖️','Kapat')}</button></div>`;paintAll(o);o.classList.add('on');
  guide(`Find the ${tgt.en}!`,`${tgt.tr} hangisi? Bul, sandık açılsın!`)}
function ksPick(id){if(!KS)return;const p=byId(id);if(id!==KS.tgt.id){KS.miss++;SFX.tap();try{say(p.en)}catch(e){}const b=document.querySelector(`[data-kso="${id}"]`);if(b){b.classList.remove('md-no');void b.offsetWidth;b.classList.add('md-no')}
    if(KS.miss>=2){const r=document.querySelector(`[data-kso="${KS.tgt.id}"]`);if(r)r.classList.add('md-hint')}return}
  SFX.win&&SFX.win();try{wordHit(id,KS.miss>0)}catch(e){}try{giveStar(1)}catch(e){}const c=$('ksChest');if(c){c.textContent='🎁';c.classList.add('open')}
  P.ks=P.ks&&P.ks.d===dk()?P.ks:{d:dk(),done:[]};P.ks.done.push(KS.s);save();guide(`Yes! The ${KS.tgt.en}! The chest is open!`,`Evet! ${KS.tgt.tr}! Sandık açıldı!`);
  document.querySelectorAll('[data-kso]').forEach(b=>b.disabled=true);const s=KS.s;KS=null;setTimeout(()=>{close('ksOv');ksBtn(s)},2600)}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const b=t.closest('[data-ks]');if(b){SFX.pop();ksStart(b.dataset.ks);return}
  const o=t.closest('[data-kso]');if(o){ksPick(o.dataset.kso);return}if(t.closest('#ksX')){SFX.tap();KS=null;close('ksOv')}});
SHOW_HOOKS.push(id=>{if(KS_SCR.includes(id))setTimeout(()=>ksBtn(id),120)});

// ---------------- 2) İz kapıları (Sanat Duvarı → pist / teraryum / masal) ----------------
let GLOW=null;
if(typeof openArt==='function'){const _oa=openArt;openArt=async function(t){const r=await _oa.apply(this,arguments);try{izRow(t)}catch(e){}return r}}
function izRow(t){const box=$('jrBox');if(!box||box.dataset.k!=='fd')return;const e=box._e;if(!e||box.querySelector('.iz-row'))return;const lv=artLive(e),T=artTrips(e,lv);if(!T.length)return;
  const L={track:['🏁','Piste git','garage'],terra:['🌿','Teraryuma git','terra'],tale:['📖','Masallara git','tales']};
  const pop=box.querySelector('#awPop');(pop||box.querySelector('h2')).insertAdjacentHTML('afterend',`<div class="iz-row" role="group" aria-label="Bu resim nerelere gitti">${T.map(([k])=>`<button class="iz-b" data-iz="${k}"${k==='terra'&&lv?` data-izml="${esc(lv.id)}"`:''} aria-label="${L[k][1]}">${qBtn(L[k][0],L[k][1])}</button>`).join('')}</div>`)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-iz]');if(!b)return;SFX.tap();$('jrDlg').classList.remove('on');const k=b.dataset.iz;
  if(k==='track'){try{openGarage()}catch(x){show('garage')}return}if(k==='terra'){GLOW=b.dataset.izml||null;show('terra');return}show('tales')});
SHOW_HOOKS.push(id=>{if(id!=='terra'||!GLOW)return;const g=GLOW;GLOW=null;setTimeout(()=>{const el=document.querySelector(`#vTerra .ter-cr[data-ml="${CSS.escape(g)}"]`);if(!el)return;el.classList.add('iz-glow');
  try{el.scrollIntoView({block:'nearest',inline:'center'})}catch(x){}setTimeout(()=>el.classList.remove('iz-glow'),4000)},300)});

// ---------------- 3) Gölge Tiyatrosu ----------------
let GG=null;
function ggArts(){const L=[];try{mlLoad().slice(0,4).forEach(c=>L.push({src:c.svgDataUrl,en:c.wordEn,tr:c.wordTr}))}catch(e){}return L}
async function ggOpen(){let L=ggArts();if(!L.length){try{const g=gnL().slice(0,3);for(const x of g){const u=await gnImg(x);if(u)L.push({src:u,en:'picture',tr:'resim'})}}catch(e){}}
  GG={L,i:0,d:1};const o=ov('golge','Gölge Tiyatrosu');
  o.innerHTML=`<div class="gg-wall" id="ggWall"><div class="gg-lamp" id="ggLamp" aria-hidden="true">🔦</div><div class="gg-sh" id="ggSh" aria-hidden="true">${L.length?`<img alt="" src="${L[0].src}">`:`<span>${svgOf(byId('cat')||PICS[0])}</span>`}</div></div>
    ${L.length>1?`<div class="gg-pick">${L.map((x,i)=>`<button class="gg-th${i?'':' on'}" data-ggi="${i}" aria-label="${esc(x.tr)}"><img alt="" src="${x.src}"></button>`).join('')}</div>`:''}
    <div class="gg-ctl"><button class="btn big gg-b" data-ggd="-1" aria-label="Feneri yaklaştır">${qBtn('🔦','Yaklaştır')}</button><button class="btn big gg-b" data-ggd="1" aria-label="Feneri uzaklaştır">${qBtn('🌙','Uzaklaştır')}</button></div>
    <button class="btn md-x" id="ggX" aria-label="Kapat">${qBtn('✖️','Kapat')}</button>`;o.classList.add('on');ggPaint(false);
  guide('Shadow theater! Move the light.','Gölge tiyatrosu! Feneri oynat.')}
function ggPaint(talk){if(!GG)return;const s=$('ggSh'),l=$('ggLamp');if(!s)return;const sc=[1.7,1,.55][GG.d];s.style.transform=`scale(${sc})`;if(l)l.dataset.d=GG.d;
  if(!talk)return;const w=GG.d===0?['near','big','Near! Big shadow!','Yakın! Kocaman gölge!']:GG.d===2?['far','small','Far! Small shadow!','Uzak! Minicik gölge!']:null;
  if(w){guide(w[2],w[3]);try{heard(w[0],GG.d===0?'yakın':'uzak','golge');heard(w[1],GG.d===0?'büyük':'küçük','golge')}catch(e){}}}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;if(t.closest('#ggGo')){SFX.tap();ggOpen();return}if(!GG)return;
  const d=t.closest('[data-ggd]');if(d){SFX.pop();GG.d=Math.max(0,Math.min(2,GG.d+(+d.dataset.ggd)));ggPaint(true);return}
  const th=t.closest('[data-ggi]');if(th){SFX.tap();GG.i=+th.dataset.ggi;const x=GG.L[GG.i];const im=$('ggSh').querySelector('img');if(im)im.src=x.src;document.querySelectorAll('.gg-th').forEach(b=>b.classList.toggle('on',b===th));
    if(x.en&&x.en!=='picture')guide(`A ${x.en} shadow!`,`Bir ${x.tr} gölgesi!`);return}
  if(t.closest('#ggX')){SFX.tap();GG=null;close('golge')}});

// ---------------- 4) Hikâye Zarı ----------------
const ZAR={kahraman:['cat','dog','bear','lion','elephant','monkey','duck','frog','owl','turtle','fish','bee'],yer:['house','tree','boat','bus','train','moon','rainbow','flower'],nesne:['umbrella','ball','balloon','kite','cake','book','hat','cup','apple','star']};
const zarPick=a=>{const L=a.map(byId).filter(Boolean);return L[Math.floor(Math.random()*L.length)]};
let ZR=null;
function zarOpen(){const o=ov('zar','Hikâye Zarı');o.innerHTML=`<div class="md-box zar-box"><h3 class="md-h"><span aria-hidden="true">🎲</span> Hikâye Zarı</h3>
    <div class="zar-row" id="zarRow">${['kahraman','yer','nesne'].map(k=>`<div class="zar-d" data-zk="${k}"><span class="zar-q" aria-hidden="true">?</span><small>${k==='kahraman'?'Kahraman':k==='yer'?'Yer':'Nesne'}</small></div>`).join('')}</div>
    <p class="md-q" id="zarTxt"><span>Zarları at, üç şeyle ailecek bir masal uydurun.</span></p>
    <button class="btn big" id="zarAt" aria-label="Zarları at">${qBtn('🎲','Zarları at')}</button>
    <p class="small zar-tip" id="zarTip" hidden>Şimdi telefonu bırakın: sırayla birer cümle söyleyerek masalı birlikte anlatın. İngilizce kelimeleri masalın içinde kullanın!</p>
    <button class="btn md-x" id="zarX" aria-label="Kapat">${qBtn('✖️','Kapat')}</button></div>`;o.classList.add('on');ZR={};guide('Story dice! Roll the dice!','Hikâye zarı! Zarları at!')}
function zarAt(){const R={kahraman:zarPick(ZAR.kahraman),yer:zarPick(ZAR.yer),nesne:zarPick(ZAR.nesne)};ZR=R;const row=$('zarRow');if(!row)return;SFX.mix&&SFX.mix();
  row.querySelectorAll('.zar-d').forEach((d,i)=>{const p=R[d.dataset.zk];d.classList.remove('roll');void d.offsetWidth;if(!reducedMotion())d.classList.add('roll');
    setTimeout(()=>{d.innerHTML=`${pic(p,'zar-p')}<b lang="en">${esc(p.en)}</b><small>${esc(p.tr)}</small>`;paintAll(d)},reducedMotion()?0:350+i*250)});
  const a=R.kahraman,b=R.yer,c=R.nesne,en0=`${art(a.en)} ${a.en}, ${art(b.en)} ${b.en} and ${art(c.en)} ${c.en}! Tell a story together!`,en=en0[0].toUpperCase()+en0.slice(1);
  setTimeout(()=>{const t=$('zarTxt');if(t)t.innerHTML=`<b lang="en">${esc(en)}</b><span>${esc(a.tr)}, ${esc(b.tr)} ve ${esc(c.tr)}! Birlikte bir masal anlatın!</span>`;const tip=$('zarTip');if(tip)tip.hidden=false;
    const z=$('zarAt');if(z)z.innerHTML=qBtn('🎲','Bir daha at');guide(en,`${a.tr}, ${b.tr} ve ${c.tr}! Birlikte bir masal anlatın!`);[a,b,c].forEach(p=>{try{heard(p.en,p.tr,'zar')}catch(e){}})},reducedMotion()?50:1200)}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;if(t.closest('#zarGo')){SFX.tap();zarOpen();return}if(t.closest('#zarAt')){zarAt();return}if(t.closest('#zarX')){SFX.tap();ZR=null;close('zar')}});

// giriş kartları: Atölye'de Gölge Tiyatrosu, Dinle ekranında Hikâye Zarı (ekransız aile oyunu, "Umi diyor ki" kartının yanında)
function cards(id){if(id==='atelier'){const m=$('atMenu');if(m&&!$('ggGo'))m.insertAdjacentHTML('beforebegin',`<button class="mv-card md-card" id="ggGo"><span class="mv-ci" aria-hidden="true">🔦</span><span><small>Resmin gölge oluyor</small><b>Gölge Tiyatrosu</b><i lang="en">Shadow theater</i></span><em>Oyna</em></button>`)}
  if(id==='listen'){const m=$('toMove');if(m&&!$('zarGo'))m.insertAdjacentHTML('afterend',`<button class="mv-card md-card" id="zarGo"><span class="mv-ci" aria-hidden="true">🎲</span><span><small>Ailecek masal uydurun</small><b>Hikâye Zarı</b><i lang="en">Story dice</i></span><em>Oyna</em></button>`)}}
SHOW_HOOKS.push(id=>setTimeout(()=>cards(id),60));
window.BDS_MEYDAN={ksStart,ksOpenable,ggOpen,zarOpen,zarAt,get ZR(){return ZR},get GG(){return GG},ZAR};
})();
