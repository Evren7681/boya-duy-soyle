// atolye31.js · Sprint 31: kahramana çizilen hediyeler (atolye29 #dwGift → Sanat Duvarı kaydı meta.hd = kahraman, meta.hg = [en,tr] hediye)
//  · U1 Uyku ekranı: bugünkü hediye #stopFav kartının içinde küçük resim (.sf-hd); dokununca Umi "The fox loves your crown!" der.
//  · 3  Sanat Duvarı (Albüm içindeki #myArt'ın üstü): "Kahramanlarıma hediyelerim" şeridi (#hdStrip), dokunulan hediye büyür. Yalnız hediye varsa.
//  · A  Ana ekran (#hub): ertesi gün kahraman teşekkür eder (#hubTy31): çocuğun çizimi + "Thank you for my crown!" (P.at31.ty = teşekkür edilen hediye).
//  · B  Ebeveyn "Bu hafta": kahramanın haftalık yolculuğu (.pbh-yol): masal seçimi → boyama → hediye.
(function(){'use strict';
  const $a=id=>document.getElementById(id);const tcap=s=>{s=String(s||'');return s?s.charAt(0).toLocaleUpperCase('tr')+s.slice(1):s};
  const hediyeler=()=>{try{return gnL().filter(x=>x&&x.hd&&byId(x.hd))}catch(e){return []}};
  const hg=x=>Array.isArray(x.hg)&&x.hg.length===2?x.hg:['a gift','hediye'];
  const enAd=x=>String(hg(x)[0]).replace(/^(a|an) /,'');
  const resim=(el,x)=>{try{gnImg(x).then(u=>{if(u&&el)el.src=u}).catch(()=>{})}catch(e){}};
  // ---------- U1 uyku ekranı ----------
  function stopHd(){const c=$a('stopFav');if(!c)return;const id=c.dataset.id,x=hediyeler().find(z=>z.hd===id&&z.d===dk());const o=c.querySelector('.sf-hd');
    if(!x){if(o)o.remove();c.classList.remove('hd');return}if(o&&o.dataset.t===String(x.t))return;if(o)o.remove();const p=byId(id);
    c.insertAdjacentHTML('beforeend',`<span class="sf-hd" data-t="${x.t}"><img alt=""><small>${esc(tcap(p.tr))} için ${esc(hg(x)[1])}</small></span>`);resim(c.querySelector('.sf-hd img'),x);c.classList.add('hd');
    c.setAttribute('aria-label',c.getAttribute('aria-label').replace(/ Hediyen:.*$/,'')+` Hediyen: ${hg(x)[1]}`)}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#stopFav.hd');if(!b)return;const x=hediyeler().find(z=>z.hd===b.dataset.id&&z.d===dk());if(!x)return;const p=byId(x.hd);
    setTimeout(()=>{try{guide(`The ${p.en} loves your ${enAd(x)}!`,`${tcap(p.tr)} ${hg(x)[1]} hediyeni çok sevdi!`)}catch(q){}},2600)});
  // ---------- 3 Sanat Duvarı şeridi ----------
  function serit(){const w=$a('myArt');if(!w)return;let c=$a('hdStrip');const L=hediyeler().slice(0,8);if(!L.length){if(c)c.remove();return}/* Sanat Duvarı Albüm'ün içinde (show('gallery') → album) */
    const k=L.map(x=>x.t).join(',');if(c&&c.dataset.k===k&&c.nextElementSibling===w)return;if(c)c.remove();w.insertAdjacentHTML('beforebegin','<section class="hd-strip" id="hdStrip" aria-label="Kahramanlarıma hediyelerim"></section>');c=$a('hdStrip')
    c.dataset.k=k;c.innerHTML=`<h3><span aria-hidden="true">🎁</span> Kahramanlarıma hediyelerim <small lang="en">My gifts</small></h3><div class="hd-row">${L.map(x=>{const p=byId(x.hd);return `<button class="hd-it" data-hdt="${x.t}" aria-label="${esc(tcap(p.tr))} için ${esc(hg(x)[1])}"><img alt=""><small>${esc(tcap(p.tr))}</small></button>`}).join('')}</div>`;
    c.querySelectorAll('.hd-it').forEach(b=>resim(b.querySelector('img'),L.find(x=>String(x.t)===b.dataset.hdt)))}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.hd-it');if(!b)return;SFX.pop();const on=!b.classList.contains('big');document.querySelectorAll('.hd-it.big').forEach(z=>z.classList.remove('big'));b.classList.toggle('big',on);
    if(on){const x=hediyeler().find(z=>String(z.t)===b.dataset.hdt);if(x){const p=byId(x.hd);try{guide(`Your ${enAd(x)} for the ${p.en}!`,`${tcap(p.tr)} için ${hg(x)[1]}!`)}catch(q){}}}});
  // ---------- A ertesi sabah teşekkür ----------
  const tesekkur=()=>{const D=new Set([1,2,3].map(dkOff)),ty=(P&&P.at31&&P.at31.ty)||[];return hediyeler().find(x=>D.has(x.d)&&!ty.includes(x.t))||null};
  function hubTy(){if(typeof scr==='undefined'||scr!=='hub'||!P)return;let c=$a('hubTy31');const x=tesekkur();if(!x){if(c)c.remove();return}const p=byId(x.hd);
    const at=$a('hubOda')||$a('hubHero');if(!at)return;if(!c){at.insertAdjacentHTML('afterend','<button class="hub-ty31" id="hubTy31"></button>');c=$a('hubTy31')}if(c.dataset.t===String(x.t))return;c.dataset.t=x.t;
    c.setAttribute('aria-label',`${tcap(p.tr)} teşekkür ediyor: ${hg(x)[1]} için`);
    c.innerHTML=`<span class="ty-i"><img alt=""></span><span class="ty-t"><b lang="en">Thank you for my ${esc(enAd(x))}!</b><small>${esc(tcap(p.tr))}: ${esc(hg(x)[1])} için teşekkürler!</small></span><span aria-hidden="true">💛</span>`;resim(c.querySelector('img'),x)}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#hubTy31');if(!b)return;const x=hediyeler().find(z=>String(z.t)===b.dataset.t);if(!x)return;const p=byId(x.hd);SFX.pop();
    try{guide(`Thank you for my ${enAd(x)}! I love it!`,`${tcap(p.tr)} diyor ki: ${hg(x)[1]} için teşekkürler, çok sevdim!`)}catch(q){}try{heard(p.en,p.tr,'oyun')}catch(q){}
    try{P.at31=P.at31||{};P.at31.ty=(P.at31.ty||[]).concat(x.t).slice(-30);save()}catch(q){}b.classList.add('on');setTimeout(()=>{if(b.isConnected)b.remove()},2500)});
  // ---------- B ebeveyn: haftalık kahraman yolculuğu ----------
  const GUN=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];const gunAd=d=>{const [y,m,g]=String(d).split('-').map(Number);return GUN[new Date(y,m-1,g).getDay()]};
  function yolculuk(){if(!P)return [];const H=[0,1,2,3,4,5,6].map(dkOff),HS=new Set(H),E=[];
    ((P.at27&&P.at27.sec)||[]).filter(x=>HS.has(x.d)).forEach(x=>{const p=byId(x.id);if(p)E.push({d:x.d,k:'masal',t:`masalda ${p.tr} seçildi`})});
    const by=P.at29&&P.at29.by;if(by&&HS.has(by.d)){const p=byId(by.id);if(p)E.push({d:by.d,k:'boya',t:`${p.tr} boyandı`})}
    hediyeler().filter(x=>HS.has(x.d)).forEach(x=>{const p=byId(x.hd);E.push({d:x.d,k:'hd',t:`${p.tr} için ${hg(x)[1]} çizildi`})});
    const tek=[],seen=new Set();E.sort((a,b)=>H.indexOf(b.d)-H.indexOf(a.d)).forEach(e=>{const k=e.d+e.t;if(!seen.has(k)){seen.add(k);tek.push(e)}});return tek.slice(-6)}
  function pYol(){const b=$a('pBuHafta');if(!b)return;let c=b.querySelector('.pbh-yol');const E=yolculuk();if(E.length<2){if(c)c.remove();return}
    const html=`<span class="small">Kahramanın haftası:</span> ${E.map(e=>`<b>${gunAd(e.d)}</b> ${esc(e.t)}`).join(' → ')}`;if(c&&c.innerHTML===html)return;
    if(!c){const i=b.querySelector('.pbh-i');(i||b.lastElementChild||b).insertAdjacentHTML('afterend','<p class="pbh-yol"></p>');c=b.querySelector('.pbh-yol')}c.innerHTML=html}
  SHOW_HOOKS.push(id=>{if(id==='stop')setTimeout(stopHd,260);if(id==='album'||id==='gallery'){setTimeout(serit,80);setTimeout(serit,500)}if(id==='hub'){setTimeout(hubTy,220);setTimeout(hubTy,900)}if(id==='parent'){setTimeout(pYol,420);setTimeout(pYol,1100)}});
  window.BDS_AT31={hediyeler,tesekkur,yolculuk,stopHd,serit,hubTy,pYol};
})();
