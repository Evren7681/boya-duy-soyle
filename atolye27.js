// atolye27.js — Sprint 27 (seçimler: usta odalar · M1 · deneme · A · B). Oda zorlukları ve takımyıldız adı kitler.js'te, kardeşin ezgisi atolye26.js'te.
//  · M1 Masal sonunda Umi'nin sorusu: masal bitince (finishTale, atolye21'in kelime avından sonra) masaldan iki resim, "Who did you like?".
//    3–4 yaşta kelime avı yok, yalnız bu soru; 5–7 yaşta kelime avının ardından. Seçince Umi kelimeyi tekrar eder (heard 'masal'); doğru/yanlış yok.
(function(){
  if(typeof P==='undefined'||typeof finishTale!=='function')return;const $a=id=>document.getElementById(id);
  const boya=(root,p)=>{try{if(root&&p&&p.svg)paintWith(root,colorOf(p))}catch(e){}};/* resimler beyaz çizgi kalmasın: uygulamanın renkleri */
  function secenek(){try{const L=[],ids=[];(tl.list||[]).forEach(x=>{const s=x&&x.s;if(!s)return;const p=(s.w&&byId(s.w))||(s.p&&tpic(s.p));if(p&&p.en&&p.svg&&!ids.includes(p.id)&&!/^tl_/.test(p.id)){ids.push(p.id);L.push(p)}});
    if(L.length<2)return null;const r=n=>Math.floor(Math.random()*n);/* app.js rnd() başka imzalı */const a=r(L.length);let b=r(L.length-1);if(b>=a)b++;return [L[a],L[b]]}catch(e){return null}}
  function soru(){if(typeof tl==='undefined'||!tl||!tl.t||tl.t.ser)return;const Q=$a('tlQ');if(!Q||$a('tlSoru'))return;const C=secenek();if(!C)return;
    const at=Q.querySelector('.tools');const html=`<div class="tl-soru" id="tlSoru" role="group" aria-label="Kimi sevdin?"><p class="tl-soruh"><span aria-hidden="true">💬</span> <b lang="en">Who did you like?</b> <small>Kimi sevdin?</small></p>
      <div class="tl-sorur">${C.map(p=>`<button class="tl-sorub" data-tlsoru="${esc(p.id)}" aria-label="${esc(p.en)}"><span class="tl-sorui" aria-hidden="true">${svgOf(p)}</span><b lang="en">${esc(p.en)}</b><small>${esc(p.tr)}</small></button>`).join('')}</div></div>`;
    if(at)at.insertAdjacentHTML('beforebegin',html);else Q.insertAdjacentHTML('beforeend',html);$a('tlSoru').querySelectorAll('[data-tlsoru]').forEach((b,i)=>boya(b.querySelector('.tl-sorui'),C[i]));mic($a('tlSoru'));
    // kutlama (#cele) ve "Sonuna kadar devam ettin!" penceresi (#win) açıkken soru görünmez: kapanınca sor; masaldan çıkılırsa hiç sorma
    let n=0;const sor=()=>{if(!$a('tlSoru')||scr!=='tale')return;if(document.querySelector('#cele.on,#win.on')&&n++<600){setTimeout(sor,300);return}try{guide(`Who did you like? The ${C[0].en} or the ${C[1].en}?`,`Kimi sevdin? ${C[0].tr} mı, ${C[1].tr} mı?`)}catch(e){}};setTimeout(sor,1200)}
  {const o=finishTale;finishTale=function(){const r=o.apply(this,arguments);try{setTimeout(soru,60)}catch(e){}return r}}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tlsoru]');if(!b)return;const p=byId(b.dataset.tlsoru)||tpic(b.dataset.tlsoru);const box=$a('tlSoru');if(box)box.remove();if(!p)return;SFX.ok();
    try{guide(`You like the ${p.en}! ${p.en}!`,`${p.tr} sevdin!`)}catch(x){}try{heard(p.en,p.tr,'masal')}catch(x){}try{wctx(p.id,'masal')}catch(x){}
    // Sprint 28: seçilen kahraman hatırlanır (P.at27.fav son seçim, P.at27.sec haftalık liste) → masal kapağında selam (K1), Hazinem'de haftanın favorisi (B)
    try{P.at27=P.at27||{};P.at27.fav={id:p.id,d:dk()};const L=P.at27.sec=(P.at27.sec||[]);L.push({id:p.id,d:dk()});P.at27.sec=L.slice(-40);save()}catch(x){}});
  // ---------- Sprint 28 K1: masal kapağında sevdiği kahramanın selamı ----------
  const hafta=()=>new Set([0,1,2,3,4,5,6].map(dkOff));
  const favP=()=>{try{const f=P&&P.at27&&P.at27.fav;if(!f||!hafta().has(f.d))return null;return byId(f.id)||tpic(f.id)}catch(e){return null}};
  function selam(){const c=$a('tlCover');if(!c||c.hidden||$a('tlSelam'))return;const p=favP();if(!p||!p.svg)return;const v=c.querySelector('.tcv')||c;
    v.insertAdjacentHTML('afterbegin',`<button class="tl-selam" id="tlSelam" aria-label="${esc(p.tr)} sana merhaba diyor"><span class="tl-selami" aria-hidden="true">${svgOf(p)}</span><span class="tl-selamb"><b lang="en">Hello!</b></span></button>`);boya($a('tlSelam').querySelector('.tl-selami'),p)}
  if(typeof openTale==='function'){const o=openTale;openTale=function(){const r=o.apply(this,arguments);try{setTimeout(selam,40)}catch(e){}return r}}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#tlSelam');if(!b)return;e.stopPropagation();const p=favP();if(!p)return;SFX.pop();b.classList.add('on');
    try{guide(`The ${p.en} says hello! Hello, friend!`,`${p.tr} sana merhaba diyor!`)}catch(x){}try{heard(p.en,p.tr,'masal')}catch(x){}},true);
  // ---------- Sprint 28 B: Hazinem'de haftanın favorisi ----------
  function haftaFav(){try{const H=hafta(),L=((P&&P.at27&&P.at27.sec)||[]).filter(x=>H.has(x.d));if(!L.length)return null;const n={};L.forEach(x=>n[x.id]=(n[x.id]||0)+1);const id=Object.keys(n).sort((a,b)=>n[b]-n[a])[0];return byId(id)||tpic(id)}catch(e){return null}}
  function hzFav(){const z=$a('a7Hz');if(!z)return;let c=$a('hzFav');const p=haftaFav();if(!p||!p.svg){if(c)c.remove();return}if(c&&c.dataset.id===p.id)return;
    if(!c){const at=$a('a7Pas');(at||z).insertAdjacentHTML(at?'afterend':'afterbegin','<div class="hz-fav" id="hzFav"></div>');c=$a('hzFav')}
    c.dataset.id=p.id;c.innerHTML=`<span class="hz-favi" aria-hidden="true">${svgOf(p)}</span><span><small>Bu haftanın favorin</small><b lang="en">${esc(p.en)}</b> <small>${esc(p.tr)}</small></span>`;boya(c.querySelector('.hz-favi'),p)}
  {const mo=new MutationObserver(()=>{try{hzFav()}catch(e){}});SHOW_HOOKS.push(id=>{if(id==='album')setTimeout(()=>{const h=$a('hazine');if(h&&!h._fav){h._fav=1;mo.observe(h,{childList:true,subtree:true})}hzFav()},80)})}
  // ---------- Sprint 28 A: sesle seçim (5–7 yaş; ebeveyn mikrofonu açtıysa) ----------
  // Umi'nin iki seçenekli sorularında (#tlSoru masal, #k3Soru Keşif) "🎤 Söyle": çocuk kelimeyi söyler, en yakın seçenek seçilir; anlaşılmazsa nazik tekrar, düğmeler her zaman çalışır.
  let REC=null;
  function mic(box){try{if(!box||young()||box.querySelector('.ses-mic'))return;if(typeof canMic==='function'?!canMic():true)return;
    box.insertAdjacentHTML('beforeend','<div class="tools ses-row"><button class="btn big ses-mic" aria-label="Söyle">'+qBtn('🎤','Söyle')+'</button></div>')}catch(e){}}
  function dinle(box){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR||REC)return;const B=[...box.querySelectorAll('[data-tlsoru],[data-k3soru]')];if(!B.length)return;
    try{stopSpeech()}catch(e){}try{REC=new SR();REC.lang='en-US';REC.interimResults=false;REC.maxAlternatives=5}catch(e){REC=null;return}
    const mb=box.querySelector('.ses-mic');if(mb)mb.classList.add('on');
    REC.onresult=e=>{const alts=[...e.results[0]].map(a=>String(a.transcript||'').toLowerCase().trim());let best=null,bd=99;
      B.forEach(b=>{const w=String(b.getAttribute('aria-label')||'').toLowerCase();const words=w.split(/\s+/);alts.forEach(a=>{const d=Math.min(lev(a,w),...a.split(/\s+/).flatMap(x=>words.map(y=>lev(x,y))));if(d<bd){bd=d;best=b}})});
      const tol=best?Math.max(1,Math.floor(String(best.getAttribute('aria-label')).length/4)):0;
      if(best&&bd<=tol){try{said&&byId(best.dataset.tlsoru||'')&&said(best.dataset.tlsoru,3)}catch(x){}best.click()}else{try{guide('I did not catch that. Say it again, or tap!','Tam duyamadım. Bir daha söyle ya da dokun!')}catch(x){}}};
    REC.onend=()=>{REC=null;if(mb)mb.classList.remove('on')};REC.onerror=()=>{REC=null;if(mb)mb.classList.remove('on')};try{REC.start()}catch(e){REC=null}}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.ses-mic');if(!b)return;const box=b.closest('#tlSoru,#k3Soru');if(!box)return;SFX.tap();dinle(box)});
  /* Sprint 29: sevilen kahraman (son seçim bu haftaysa o, yoksa haftanın favorisi); uyku, boyama, Kelime Rafım ve ebeveyn kartı bunu okur */
  const sevilen=()=>{const p=favP()||haftaFav();return p&&p.svg?p:null};
  window.BDS_AT27={soru,selam,mic,haftaFav,sevilen};
})();
