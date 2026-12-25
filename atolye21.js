// atolye21.js — Sprint 21 "Masalda kelimeler, kardeşten teşekkür" (seçimler: T1 · M1 · E1 · A · B).
//  · S21-1 (T1) Masal okuyucusunda kelimeye dokun: 5–7 yaşta #tlNarr .kw kelimesi söylenir; sahnenin kelimesi (sc.w) ana resmi parlatır.
//    3–4 yaşta yazıya dokunma yok; dinleme modunda ana resme dokununca kelime söylenir.
//  · A Kelime avı: 5–7 yaşta masal bitince masaldan 3 cümle; Umi bir kelime söyler, çocuk bulur (süre yok; 2 denemede ipucu).
//  · S21-2 (M1, E1) Hediye kitabın sonunda kardeşe teşekkür çizimi (4 renk, kalın fırça); göndericinin ana ekranında zarf, açınca çizim.
//    Çizim IndexedDB 'ty|alıcı|zaman', liste localStorage 'bds_thanks' (yalnız bu cihaz).
//  · B Teşekkür duvarı: Hazinem'de gelen teşekkür çizimleri (sayı yok).
(function(){
  if(typeof P==='undefined')return;const $a=id=>document.getElementById(id);
  const st=()=>{if(!P)return {};P.at21=P.at21||{};return P.at21};
  const sayW=w=>{try{say(w)}catch(e){}};
  const keyOf=sc=>{try{const p=sc&&sc.w&&byId(sc.w);return p?p.en.toLowerCase():''}catch(e){return ''}};
  const clean=w=>String(w||'').replace(/[^A-Za-z'-]/g,'').toLowerCase();
  function glow(el){if(!el)return;el.classList.remove('kw-glow');void el.offsetWidth;el.classList.add('kw-glow');setTimeout(()=>el.classList.remove('kw-glow'),1300)}
  // ---------- S21-1 masalda kelimeler ----------
  function markKeys(){if(typeof tl==='undefined'||!tl||!tl.list)return;const it=tl.list[tl.i];const k=keyOf(it&&it.s),N=$a('tlNarr');if(!N)return;
    N.classList.toggle('kw-tap',!young());N.querySelectorAll('.kws .kw').forEach(w=>{w.classList.toggle('key',!!k&&clean(w.textContent)===k.split(' ').pop());if(!young()){w.setAttribute('role','button');w.tabIndex=0}})}
  {const N=$a('tlNarr');if(N)new MutationObserver(()=>{try{markKeys()}catch(e){}}).observe(N,{childList:true})}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest||typeof scr==='undefined'||scr!=='tale'||typeof tl==='undefined'||!tl)return;
    const w=t.closest('#tlNarr .kws .kw');if(w&&!young()){const c=clean(w.textContent);if(!c)return;SFX.tap();sayW(c);if(w.classList.contains('key')){glow($a('tlMain'));try{const p=byId(tl.list[tl.i].s.w);if(p)heard(p.en,p.tr,'masal')}catch(x){}}return}
    if(young()&&tl.mode==='listen'&&t.closest('#tlMain')){const k=keyOf(tl.list[tl.i]&&tl.list[tl.i].s);if(k){sayW(k);glow($a('tlMain'))}}});
  document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.matches&&e.target.matches('#tlNarr.kw-tap .kw')){e.preventDefault();e.target.click()}});
  // ---------- A kelime avı (Sprint 22: Kütüphane kitapları da kullanır; bulunan kelimeler P.at21.hw → Kelime Rafım büyüteci) ----------
  let HN=null;
  // S: [{en, k}] cümle + o cümlenin anahtar kelimesi; at: kutunun ekleneceği öğe (afterend) ya da içine eklenecek kap
  function huntBox(at,S,mode){if(young()||!at)return false;const has=s=>s.k&&String(s.en).split(' ').some(w=>clean(w)===s.k);const H=S.filter(has);if(S.length<2||!H.length)return false;
    const old=$a('khBox');if(old)old.remove();const day=Math.floor(Date.now()/864e5),tg=H[day%H.length],pick=[tg].concat(S.filter(s=>s!==tg).slice(0,2)).sort((a,b)=>S.indexOf(a)-S.indexOf(b)),k=tg.k;
    HN={k,miss:0,done:false};const html=`<div class="kh-box" id="khBox"><b lang="en">Word hunt: find "${esc(k)}"!</b><small>Kelime avı: "${esc(k)}" kelimesini bul ve dokun.</small>
      ${pick.map((s,i)=>`<p class="kh-s" lang="en">${String(s.en).split(' ').map((w,j)=>clean(w)?`<button class="kh-w" data-khw="${i}_${j}">${esc(w)}</button>`:esc(w)).join(' ')}</p>`).join('')}</div>`;
    if(mode==='after')at.insertAdjacentHTML('afterend',html);else at.insertAdjacentHTML('beforeend',html);
    setTimeout(()=>{if($a('khBox')&&HN&&!HN.done)guide(`Word hunt! Can you find the word ${k}?`,`Kelime avı! "${k}" kelimesini bulabilir misin?`)},2400);return true}
  function hunt(){if(young()||typeof tl==='undefined'||!tl||!tl.t||tl.t.ser)return;const Q=$a('tlQ');if(!Q)return;
    huntBox(Q,tl.list.map(x=>x.s).filter(s=>s&&s.en&&keyOf(s)).map(s=>({en:s.en,k:keyOf(s).split(' ').pop()})),'in')}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-khw]');if(!b||!HN||HN.done)return;const c=clean(b.textContent);
    if(c===HN.k){HN.done=true;SFX.ok();b.classList.add('ok');const s=st();s.hn=(s.hn||0)+1;s.hw=s.hw||[];if(!s.hw.includes(HN.k))s.hw.push(HN.k);save();guide(`You found it! ${HN.k}!`,`Buldun! ${HN.k}!`);return}
    SFX.tap();HN.miss++;sayW(c);guide(`This says ${c}. Look for ${HN.k}!`,`Bu "${c}" diyor. "${HN.k}" kelimesini arayalım!`);
    if(HN.miss>=2)document.querySelectorAll('#khBox .kh-w').forEach(x=>{if(clean(x.textContent)===HN.k)x.classList.add('hint')})});
  try{if(typeof finishTale==='function'){const o=finishTale;finishTale=function(){const r=o.apply(this,arguments);try{hunt()}catch(e){}return r}}}catch(e){}
  // ---------- S21-2 teşekkür çizimi (M1) ----------
  const TK='bds_thanks',tL=()=>{try{return JSON.parse(localStorage.getItem(TK)||'[]')}catch(e){return []}},tS=L=>{try{localStorage.setItem(TK,JSON.stringify(L.slice(-40)))}catch(e){}};
  const COL=['#e8453c','#2f6fd6','#f2c21b','#2e9d57'];let TY=null;
  function tyUi(b){const at=$a('a14Read');if(!at||!b||!b.gift||!b.fromPid)return;let w=$a('a14Ty');if(!w){at.insertAdjacentHTML('afterend','<div class="a14-ty" id="a14Ty"></div>');w=$a('a14Ty')}
    const sent=tL().some(x=>x.from===pid&&x.to===b.fromPid&&x.bk===b.id);
    if(sent){w.innerHTML=`<p class="ty-ok"><b lang="en">Thank you sent!</b><small>Teşekkürün ${esc(b.fromName)} için yola çıktı.</small></p>`;return}
    TY={to:b.fromPid,toName:b.fromName,bk:b.id,col:COL[0],drawn:false};
    w.innerHTML=`<b lang="en">Say thank you to ${esc(b.fromName)}!</b><small>${esc(b.fromName)} için bir teşekkür resmi çiz.</small>
      <canvas id="tyC" width="320" height="220" aria-label="Teşekkür çizimi alanı"></canvas>
      <div class="ty-row">${COL.map((c,i)=>`<button class="ty-c${i?'':' on'}" data-tyc="${i}" style="background:${c}" aria-label="Renk ${i+1}"></button>`).join('')}<button class="a7-b ty-send" id="tySend" aria-label="Gönder">${qBtn('💌','Gönder')}</button></div>`;
    const c=$a('tyC'),x=c.getContext('2d');x.fillStyle='#fffdf7';x.fillRect(0,0,c.width,c.height);x.lineCap=x.lineJoin='round';x.lineWidth=14;let d=null;
    const pt=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
    c.addEventListener('pointerdown',e=>{d=pt(e);try{c.setPointerCapture(e.pointerId)}catch(q){}x.strokeStyle=TY.col;x.beginPath();x.arc(d[0],d[1],7,0,7);x.fillStyle=TY.col;x.fill();TY.drawn=true});
    c.addEventListener('pointermove',e=>{if(!d)return;const p=pt(e);x.strokeStyle=TY.col;x.beginPath();x.moveTo(d[0],d[1]);x.lineTo(p[0],p[1]);x.stroke();d=p});
    const up=()=>{d=null};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
    setTimeout(()=>{if($a('tyC'))guide(`Draw a thank you picture for ${b.fromName}!`,`${b.fromName} için bir teşekkür resmi çiz!`)},2000)}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const cb=t.closest('[data-tyc]');
    if(cb&&TY){TY.col=COL[+cb.dataset.tyc];document.querySelectorAll('[data-tyc]').forEach(x=>x.classList.toggle('on',x===cb));SFX.tap();return}
    if(t.closest('#tySend')&&TY){const c=$a('tyC');if(!c)return;if(!TY.drawn){guide('Draw something first!','Önce bir şey çiz!');return}
      const img=c.toDataURL('image/png'),tt=Date.now(),nm=((typeof prof==='function'&&prof())||{}).name||'Kardeşin',to=TY.to,bk=TY.bk,tn=TY.toName;
      DB.put(`ty|${to}|${tt}`,img).then(()=>{const L=tL();L.push({to,from:pid,fromName:String(nm).slice(0,14),bk,t:tt,seen:false});tS(L);SFX.ok();
        guide(`Lovely! ${tn} will get your thank you.`,`Çok güzel! ${tn} teşekkürünü alacak.`);const b=(window.BDS_MY_BOOKS?BDS_MY_BOOKS():[]).find(x=>x.id===bk);if(b)tyUi(b)}).catch(()=>{});return}});
  // ---------- E1 ana ekran zarfı ----------
  const mine=()=>tL().filter(x=>x.to===pid);
  function hubTy(){if(!P||typeof scr==='undefined'||scr!=='hub')return;let c=$a('hubTy');const R=mine().filter(x=>!x.seen);if(!R.length){if(c)c.remove();return}
    const at=$a('hubMail')||$a('hubDaily')||$a('hubHero');if(!at)return;
    if(!c){at.insertAdjacentHTML('beforebegin','<button class="hub-mail hub-ty" id="hubTy" aria-label="Sana bir teşekkür var"></button>');c=$a('hubTy')}
    c.innerHTML=`<span class="hm-env" aria-hidden="true"><svg viewBox="0 0 90 60"><rect x="3" y="3" width="84" height="54" rx="6" fill="#ffd1e3" stroke="#1d2a6b" stroke-width="4"/><path d="M3 6 L45 34 L87 6" fill="none" stroke="#1d2a6b" stroke-width="4"/><path d="M45 44c-6-6-12-8-12-13a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 5-6 7-12 13z" fill="#e8453c"/></svg></span><span class="hk-t"><small lang="en">A thank you from ${esc(R[0].fromName)}!</small><b>${esc(R[0].fromName)} sana teşekkür etti</b></span>`}
  async function tyOpen(){const m=mine().filter(x=>!x.seen)[0];if(!m)return;let img='';try{img=await DB.get(`ty|${pid}|${m.t}`)}catch(e){}
    let o=$a('tyOv');if(!o){document.body.insertAdjacentHTML('beforeend','<div class="mail-ov" id="tyOv" role="dialog" aria-modal="true" aria-label="Teşekkür"></div>');o=$a('tyOv')}
    const en=`${m.fromName} says thank you!`,tr=`${m.fromName} teşekkür etti!`;
    o.innerHTML=`<div class="mail-card"><span class="ty-img">${img?`<img src="${img}" alt="${esc(m.fromName)} teşekkür çizimi">`:''}</span><b lang="en">${esc(en)}</b><span>${esc(tr)}</span>
      <div class="mail-row"><button class="mail-b" id="tySay" aria-label="Tekrar dinle">${qBtn('🔊','Dinle')}</button><button class="mail-b mail-ok" id="tyOk" aria-label="Tamam">${qBtn('✓','Tamam')}</button></div></div>`;
    o.hidden=false;const L=tL();const x=L.find(y=>y.t===m.t&&y.to===m.to);if(x){x.seen=true;tS(L)}SFX.pop();guide(en,tr);o._t=[en,tr];try{heard('thank you','teşekkürler','kardes')}catch(e){}}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;if(t.closest('#hubTy')){SFX.tap();tyOpen();return}
    if(t.closest('#tySay')){const o=$a('tyOv');if(o&&o._t)guide(o._t[0],o._t[1]);return}if(t.closest('#tyOk')){const o=$a('tyOv');if(o)o.hidden=true;SFX.tap();hubTy()}});
  // ---------- B teşekkür duvarı (Hazinem) ----------
  async function wall(){const h=$a('hazine');if(!h||h.hidden||!P)return;const L=mine().slice(-8).reverse();let c=$a('hzTy');if(!L.length){if(c)c.remove();return}
    if(!c){const at=$a('hzJar')||$a('hzRaf')||h.querySelector('.hz-h');at.insertAdjacentHTML('afterend','<section class="hz-ty" id="hzTy" aria-label="Teşekkür duvarım"></section>');c=$a('hzTy')}
    const imgs=await Promise.all(L.map(x=>DB.get(`ty|${pid}|${x.t}`).catch(()=>'')));if(!$a('hzTy'))return;
    c.innerHTML=`<b>Teşekkür duvarım <small lang="en">My thank-you wall</small></b><div class="ty-wall">${L.map((x,i)=>`<figure>${imgs[i]?`<img src="${imgs[i]}" alt="${esc(x.fromName)} teşekkür çizimi">`:''}<figcaption>${esc(x.fromName)}</figcaption></figure>`).join('')}</div>`}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#albTop [data-at]'))setTimeout(wall,120)});
  SHOW_HOOKS.push(id=>{if(id==='hub')setTimeout(hubTy,90);if(id==='album')setTimeout(wall,150);if(id==='tale')setTimeout(markKeys,60)});
  if(typeof scr!=='undefined'&&scr==='hub')setTimeout(hubTy,400);
  window.BDS_AT21={markKeys,hunt,huntBox,tyUi,hubTy,wall,get hunted(){return HN},found:()=>((P&&P.at21&&P.at21.hw)||[])};
})();
