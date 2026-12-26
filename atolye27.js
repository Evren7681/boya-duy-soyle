// atolye27.js — Sprint 27 (seçimler: usta odalar · M1 · deneme · A · B). Oda zorlukları ve takımyıldız adı kitler.js'te, kardeşin ezgisi atolye26.js'te.
//  · M1 Masal sonunda Umi'nin sorusu: masal bitince (finishTale, atolye21'in kelime avından sonra) masaldan iki resim, "Who did you like?".
//    3–4 yaşta kelime avı yok, yalnız bu soru; 5–7 yaşta kelime avının ardından. Seçince Umi kelimeyi tekrar eder (heard 'masal'); doğru/yanlış yok.
(function(){
  if(typeof P==='undefined'||typeof finishTale!=='function')return;const $a=id=>document.getElementById(id);
  function secenek(){try{const L=[],ids=[];(tl.list||[]).forEach(x=>{const s=x&&x.s;if(!s)return;const p=(s.w&&byId(s.w))||(s.p&&tpic(s.p));if(p&&p.en&&p.svg&&!ids.includes(p.id)&&!/^tl_/.test(p.id)){ids.push(p.id);L.push(p)}});
    if(L.length<2)return null;const r=n=>Math.floor(Math.random()*n);/* app.js rnd() başka imzalı */const a=r(L.length);let b=r(L.length-1);if(b>=a)b++;return [L[a],L[b]]}catch(e){return null}}
  function soru(){if(typeof tl==='undefined'||!tl||!tl.t||tl.t.ser)return;const Q=$a('tlQ');if(!Q||$a('tlSoru'))return;const C=secenek();if(!C)return;
    const at=Q.querySelector('.tools');const html=`<div class="tl-soru" id="tlSoru" role="group" aria-label="Kimi sevdin?"><p class="tl-soruh"><span aria-hidden="true">💬</span> <b lang="en">Who did you like?</b> <small>Kimi sevdin?</small></p>
      <div class="tl-sorur">${C.map(p=>`<button class="tl-sorub" data-tlsoru="${esc(p.id)}" aria-label="${esc(p.en)}"><span class="tl-sorui" aria-hidden="true">${svgOf(p)}</span><b lang="en">${esc(p.en)}</b><small>${esc(p.tr)}</small></button>`).join('')}</div></div>`;
    if(at)at.insertAdjacentHTML('beforebegin',html);else Q.insertAdjacentHTML('beforeend',html);
    // kutlama (#cele) ve "Sonuna kadar devam ettin!" penceresi (#win) açıkken soru görünmez: kapanınca sor; masaldan çıkılırsa hiç sorma
    let n=0;const sor=()=>{if(!$a('tlSoru')||scr!=='tale')return;if(document.querySelector('#cele.on,#win.on')&&n++<600){setTimeout(sor,300);return}try{guide(`Who did you like? The ${C[0].en} or the ${C[1].en}?`,`Kimi sevdin? ${C[0].tr} mı, ${C[1].tr} mı?`)}catch(e){}};setTimeout(sor,1200)}
  {const o=finishTale;finishTale=function(){const r=o.apply(this,arguments);try{setTimeout(soru,60)}catch(e){}return r}}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tlsoru]');if(!b)return;const p=byId(b.dataset.tlsoru)||tpic(b.dataset.tlsoru);const box=$a('tlSoru');if(box)box.remove();if(!p)return;SFX.ok();
    try{guide(`You like the ${p.en}! ${p.en}!`,`${p.tr} sevdin!`)}catch(x){}try{heard(p.en,p.tr,'masal')}catch(x){}try{wctx(p.id,'masal')}catch(x){}});
  window.BDS_AT27={soru};
})();
