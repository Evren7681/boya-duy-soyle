// atolye22.js — Sprint 22 (seçimler: K1 · Ç1 · S1 · A · B).
//  · S22-3 Kütüphane kitabının sonunda kelime avı (5–7 yaş; Benim Haftam'da çocuğun kendi kelimeleri): BDS_AT21.huntBox.
//  · S22-4 (K1) Teşekkür duvarındaki çizime kalp → teşekkürü gönderen kardeşin ana ekranında uçan kalp (#hubLove). localStorage bds_love.
//  · B (S1) Kardeş sabahı: günün ilk ana ekranında kardeşin dünkü tek anısı ince şeritte (#hubSib); dokununca Umi okur ve şerit kapanır.
(function(){
  if(typeof P==='undefined')return;const $a=id=>document.getElementById(id);
  const st=()=>{if(!P)return {};P.at22=P.at22||{};return P.at22};
  // ---------- S22-3 kitapta kelime avı ----------
  const clean=w=>String(w||'').replace(/[^A-Za-z'-]/g,'').toLowerCase();
  function pgKey(pg){try{if(pg.w)return clean(String(pg.w).split(' ').pop());const id=(pg.pics||[])[0];if(!id||id==='star'||id==='heart')return '';const p=byId(id);return p?clean(p.en.split(' ').pop()):''}catch(e){return ''}}
  function bookHunt(b){const A=window.BDS_AT21,at=$a('a14Read');if(!A||!A.huntBox||!at||!b||b.gift||young())return false;// hediye kitapta önce teşekkür (tek görev)
    const S=b.pages.map(pg=>({en:pg.t,k:pgKey(pg)})).filter(s=>s.en);return A.huntBox($a('a14Gf')||$a('a14Fv')||$a('a14Ty')||at,S,'after')}
  // ---------- S22-4 sevgi kalbi (K1) ----------
  const LK='bds_love',lL=()=>{try{return JSON.parse(localStorage.getItem(LK)||'[]')}catch(e){return []}},lS=L=>{try{localStorage.setItem(LK,JSON.stringify(L.slice(-30)))}catch(e){}};
  const tL=()=>{try{return JSON.parse(localStorage.getItem('bds_thanks')||'[]')}catch(e){return []}};
  function wallHearts(){const W=$a('hzTy');if(!W)return;const L=tL().filter(x=>x.to===pid).slice(-8).reverse();const sent=lL().filter(x=>x.from===pid);
    W.querySelectorAll('figure').forEach((f,i)=>{const x=L[i];if(!x||f.querySelector('[data-tylove]'))return;const on=sent.some(y=>y.tt===x.t);
      f.insertAdjacentHTML('beforeend',`<button class="ty-love${on?' on':''}" data-tylove="${x.t}" aria-label="${esc(x.fromName)} için kalp gönder"><span aria-hidden="true">❤️</span></button>`)})}
  {const mo=new MutationObserver(()=>{try{wallHearts()}catch(e){}});const watch=()=>{const h=$a('hazine');if(h&&!h._lv){h._lv=1;mo.observe(h,{childList:true,subtree:true})}};SHOW_HOOKS.push(id=>{if(id==='album')setTimeout(watch,50)})}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const b=t.closest('[data-tylove]');if(!b||!P)return;const tt=+b.dataset.tylove,x=tL().find(y=>y.t===tt&&y.to===pid);if(!x)return;
    const L=lL();if(!L.some(y=>y.from===pid&&y.tt===tt)){const nm=((typeof prof==='function'&&prof())||{}).name||'Kardeşin';L.push({to:x.from,from:pid,fromName:String(nm).slice(0,14),tt,t:Date.now(),seen:false});lS(L)}
    b.classList.add('on');SFX.ok();guide(`You sent love to ${x.fromName}!`,`${x.fromName} için bir kalp gönderdin!`)});
  function hubLove(){if(!P||typeof scr==='undefined'||scr!=='hub')return;let c=$a('hubLove');const R=lL().filter(x=>x.to===pid&&!x.seen);if(!R.length){if(c)c.remove();return}
    const at=$a('hubTy')||$a('hubMail')||$a('hubDaily')||$a('hubHero');if(!at)return;
    if(!c){at.insertAdjacentHTML('beforebegin','<button class="hub-love" id="hubLove"></button>');c=$a('hubLove')}
    c.setAttribute('aria-label',`${R[0].fromName} sana sevgi gönderdi`);c.innerHTML=`<span class="hl-h" aria-hidden="true">❤️</span><span class="hk-t"><small lang="en">${esc(R[0].fromName)} sent you love!</small><b>${esc(R[0].fromName)} sana sevgi gönderdi</b></span>`}
  document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#hubLove'))return;const L=lL(),R=L.filter(x=>x.to===pid&&!x.seen);if(!R.length)return;
    R.forEach(x=>x.seen=true);lS(L);SFX.pop();guide(`${R[0].fromName} sent you love!`,`${R[0].fromName} sana sevgi gönderdi!`);try{heard('love','sevgi','kardes')}catch(x){}
    const c=$a('hubLove');if(c){c.classList.add('bye');setTimeout(()=>{const d=$a('hubLove');if(d)d.remove()},900)}});
  // ---------- B kardeş sabahı (S1) ----------
  const TX={foto:x=>[`Yesterday ${x.n} took a photo of a ${x.en}!`,`${x.n} dün bir ${x.tr} fotoğrafı çekti!`],muze:x=>[`Yesterday ${x.n} found a ${x.en} in the museum!`,`${x.n} dün müzede bir ${x.tr} buldu!`],
    tamir:x=>[`Yesterday ${x.n} fixed a ${x.en}!`,`${x.n} dün bir ${x.tr} tamir etti!`]};
  function sibMem(){const d=new Date();d.setHours(0,0,0,0);const t0=d.getTime(),y0=t0-864e5;
    try{return JSON.parse(localStorage.getItem('bds_sibmem')||'[]').filter(x=>x&&x.p!==pid&&x.n&&TX[x.k]&&x.t>=y0&&x.t<t0).pop()||null}catch(e){return null}}
  function hubSib(){if(!P||typeof scr==='undefined'||scr!=='hub')return;let c=$a('hubSib');if(st().sd===dk()){if(c&&!c._open)c.remove();return}const m=sibMem();if(!m){if(c)c.remove();return}
    const hub=$a('hub'),at=hub&&(hub.querySelector('.hub-map,#hubMap')||hub.firstElementChild);if(!at)return;const [en,tr]=TX[m.k](m);
    if(!c){at.insertAdjacentHTML('beforebegin','<button class="hub-sib" id="hubSib"></button>');c=$a('hubSib')}c._open=1;c._t=[en,tr];st().sd=dk();save();
    c.setAttribute('aria-label',tr);c.innerHTML=`<span class="hs-av" aria-hidden="true">${esc(String(m.n).charAt(0).toUpperCase())}</span><span class="hk-t"><small lang="en">${esc(en)}</small><b>${esc(tr)}</b></span>`}
  document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#hubSib'))return;const c=$a('hubSib');if(!c)return;SFX.tap();if(c._t)guide(c._t[0],c._t[1]);c.classList.add('bye');setTimeout(()=>{const d=$a('hubSib');if(d)d.remove()},900)});
  SHOW_HOOKS.push(id=>{if(id==='hub')setTimeout(()=>{hubLove();hubSib()},110)});
  if(typeof scr!=='undefined'&&scr==='hub')setTimeout(()=>{hubLove();hubSib()},450);
  window.BDS_AT22={bookHunt,hubLove,hubSib,wallHearts,sibMem};
})();
