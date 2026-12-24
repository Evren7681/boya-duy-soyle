// atolye17.js — Sprint 17 "Düzen, derinlik ve hız" (tasarım seçimi Claude'a bırakıldı; 6 uzman gözüyle).
//  · S17-2 Kasaba Bilmecesi: ana ekranda günde bir kez, çocuğun kendi anısından tek soru ("Kirpi hangisi? Onun fotoğrafını çekmiştin!").
//    Resimli seçenekler (3–4 yaş 2, 5–7 yaş 3); ilk yanlışta doğru seçenek parlar (hatasız öğrenme). Doğru cevap kelimeyi aralıklı tekrara yazar.
//    Kaynaklar: Müzem (BDS_AT14), Doğa Albümü (BDS_AT15), tamir edilen oyuncaklar (BDS_AT16). Anı yoksa kart çıkmaz.
//  · B Aile Görev Kartı (ebeveyn paneli, Plan): haftada bir ekran dışı görev, son gidilen atölyeye bağlı; "Yaptık" → İyilik Ağacı'na yaprak.
(function(){
  const A7=window.BDS_AT7;if(!A7||typeof P==='undefined')return;const H=A7.h;const $a=id=>document.getElementById(id);
  const st=()=>{if(!P)return {};P.at17=P.at17||{};return P.at17};
  const day=()=>Math.floor(Date.now()/864e5);
  // ---------- S17-2 Kasaba Bilmecesi ----------
  function pool(){const out=[];try{const A=window.BDS_AT14;if(A&&A.FOS){const mz=A.st().mz||[];mz.forEach(k=>{const f=A.FOS.find(x=>x[0]===k);if(f)out.push({src:'muze',k,en:f[1],tr:f[2],L:A.FOS.map(x=>({k:x[0],en:x[1],tr:x[2]}))})})}}catch(e){}
    try{const A=window.BDS_AT15;if(A&&A.AN){(A.st().al||[]).forEach(k=>{const f=A.AN.find(x=>x[0]===k);if(f)out.push({src:'foto',k,en:f[1],tr:f[2],L:A.AN.map(x=>({k:x[0],en:x[1],tr:x[2]}))})})}}catch(e){}
    try{const A=window.BDS_AT16;if(A&&A.TOYS){const seen={};(A.st().fx||[]).forEach(x=>{if(seen[x.k])return;seen[x.k]=1;out.push({src:'tamir',k:x.k,en:x.en,tr:x.tr,L:A.TOYS.map(t=>({k:t.k,en:t.en,tr:t.tr}))})})}}catch(e){}
    return out}
  const QT={muze:['You found it in the museum!','Onu müzede bulmuştun!'],foto:['You took its photo!','Onun fotoğrafını çekmiştin!'],tamir:['You fixed it!','Onu tamir etmiştin!']};
  let Q=null;
  function build(){const L=pool();if(!L.length)return null;const it=L[(day()+L.length)%L.length],n=young()?2:3;
    const others=it.L.filter(x=>x.k!==it.k);const pick=[];for(let i=0;i<others.length&&pick.length<n-1;i++)pick.push(others[(day()+i*3)%others.length]);
    const opts=[...new Set([it].concat(pick).map(x=>x.k))].map(k=>it.L.find(x=>x.k===k)||it);const sh=H.sh(opts);
    return {it,opts:sh,tries:0,done:false,en:`Where is the ${it.en}? ${QT[it.src][0]}`,tr:`${cap(it.tr)} hangisi? ${QT[it.src][1]}`}}
  const loads=()=>Promise.all(['BDS_AT14','BDS_AT15','BDS_AT16'].map(n=>window[n]&&window[n].load?window[n].load().catch(()=>{}):null));
  function hubQuiz(){if(!P||typeof scr==='undefined'||scr!=='hub')return;let c=$a('hubQuiz');
    if(st().qd===dk()){if(c)c.remove();return}if(!Q||Q.d!==dk())Q=build();if(!Q){if(c)c.remove();return}Q.d=dk();
    loads().then(()=>{if(scr!=='hub')return;c=$a('hubQuiz');const at=$a('hubDaily')||$a('hubHero');if(!at)return;
      if(!c){at.insertAdjacentHTML('beforebegin','<section class="hub-quiz" id="hubQuiz" aria-label="Kasaba bilmecesi"></section>');c=$a('hubQuiz')}draw();
      if(!Q.spoke){Q.spoke=1;setTimeout(()=>{if(scr==='hub'&&$a('hubQuiz')&&!Q.done)guide(Q.en,Q.tr)},2600)}})}
  function draw(){const c=$a('hubQuiz');if(!c||!Q)return;
    if(Q.done){c.innerHTML=`<div class="hq-top"><span class="hq-ic" aria-hidden="true">${H.art(Q.it.k)}</span><div class="hq-t"><b lang="en">Yes! A ${esc(Q.it.en)}!</b><small>Evet! ${esc(cap(Q.it.tr))}! Yarın yeni bir bilmece var.</small></div></div>`;return}
    c.innerHTML=`<div class="hq-top"><button class="hq-say" id="hqSay" aria-label="Soruyu dinle">${qBtn('🔊','Dinle')}</button><div class="hq-t"><b lang="en">${esc(Q.en)}</b><small>${esc(Q.tr)}</small></div></div>
      <div class="hq-opts">${Q.opts.map((o,i)=>`<button class="hq-o" data-hq="${i}" aria-label="${esc(cap(o.tr))}">${H.art(o.k)}</button>`).join('')}</div>`}
  function answer(i){if(!Q||Q.done)return;const o=Q.opts[i],b=document.querySelector(`[data-hq="${i}"]`);if(!o||!b)return;
    if(o.k===Q.it.k){Q.done=true;SFX.ok();st().qd=dk();st().qn=(st().qn||0)+1;save();guide(`Yes! A ${Q.it.en}! You remembered!`,`Evet! ${cap(Q.it.tr)}! Hatırladın!`);
      try{H.hw(Q.it.en,Q.it.tr,'bilmece',Q.it.k)}catch(e){}b.classList.add('ok');setTimeout(draw,900);setTimeout(()=>{const c=$a('hubQuiz');if(c)c.classList.add('bye')},4200);return}
    SFX.tap();Q.tries++;b.classList.add('dim');b.disabled=true;guide('Look again! You can do it.','Bir daha bak! Yapabilirsin.');
    const r=Q.opts.findIndex(x=>x.k===Q.it.k),rb=document.querySelector(`[data-hq="${r}"]`);if(rb)rb.classList.add('glow')}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;let b;
    if(t.closest('#hqSay')&&Q){SFX.tap();guide(Q.en,Q.tr);return}if((b=t.closest('[data-hq]')))return answer(+b.dataset.hq)});
  // ---------- B Aile Görev Kartı ----------
  const TASKS={muze:['Evde küçük bir "hazine" saklayın, çocuğunuz bulsun; bulduğu şeyin adını İngilizce söyleyin.','treasure'],
    posta:['Birlikte bir kart hazırlayıp bir yakınınıza verin.','card, letter'],kitap:['Bu akşam bir kitabı birlikte okuyun; resimlerdeki şeyleri İngilizce sayın.','book, one, two, three'],
    foto:['Pencereden ya da parkta kuş, kedi, köpek arayın; görünce adını söyleyin.','bird, cat, dog'],mektup:['Bir resim çizip ailede birine hediye edin.','gift, picture'],
    senlik:['Evde küçük bir şenlik: tencere kapağıyla davul çalın, birlikte dans edin.','drum, dance'],tamir:['Bozuk bir oyuncağı birlikte onarın; kullandığınız aletin adını söyleyin.','fix, tool'],
    _:['Birlikte bir resim boyayın; kullandığınız renkleri İngilizce söyleyin.','red, blue, yellow']};
  const RT={muze:'Müze Atölyesi',posta:'Gökkuşağı Postanesi',kitap:'Kütüphane Köşesi',foto:'Doğa Fotoğrafçısı',mektup:'Mektup Yaz',senlik:'Şenlik Meydanı',tamir:'Oyuncak Tamiri'};
  const wk=()=>Math.floor((Date.now()/864e5+3)/7);
  function gorev(){const s=st();if(!s.gw||s.gw.w!==wk()){const vc=(A7.st().vc)||{};const k=Object.keys(TASKS).filter(x=>x!=='_'&&vc[x]).sort((a,b)=>vc[b]-vc[a])[0]||'_';s.gw={w:wk(),k,done:0};save()}return s.gw}
  function parGorev(){const pl=$('pPlan');if(!pl||!P)return;let c=$a('pGorev');if(!c){pl.insertAdjacentHTML('beforebegin','<div class="card" id="pGorev" data-pt="plan"></div>');c=$a('pGorev')}
    const g=gorev(),T=TASKS[g.k]||TASKS._;
    c.innerHTML=`<h3>Bu haftanın aile görevi</h3><p style="margin:0 0 6px">${esc(T[0])}</p><p class="small" style="margin:0 0 8px">İngilizce kelimeler: <b lang="en">${esc(T[1])}</b>${RT[g.k]?` · ${esc(RT[g.k])} atölyesinden`:''}</p>
      ${g.done?'<span class="a8-ok">✓ Yapıldı, İyilik Ağacı\'na yaprak eklendi</span>':'<button class="btn sm" id="pGorevOk">Yaptık ✓</button>'}`}
  document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#pGorevOk'))return;const g=gorev();if(g.done)return;g.done=1;try{vtAdd('leaf','green','mission')}catch(x){save()}SFX.ok();parGorev()});
  SHOW_HOOKS.push(id=>{if(id==='hub')setTimeout(hubQuiz,60);if(id==='parent')parGorev()});
  if(typeof scr!=='undefined'&&scr==='hub')setTimeout(hubQuiz,300);
  window.BDS_AT17={pool,get quiz(){return Q},hubQuiz,reset:()=>{Q=null;delete st().qd},gorev,TASKS};
})();
