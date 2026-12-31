// kukla.js — Sprint 6: Kukla Tiyatrosu. Çocuk en çok 3 kukla seçer (kendi kahramanı, kostümlü Umi/Babi, esnaf, deniz dostları, kendi resimleri),
// sahnede sürükler, dokununca kukla konuşur (iki dilli), "Gölge" modunda ışığa yaklaşan kukla büyür / uzaklaşan küçülür (big / small),
// "Dans" ve "Selam" ile hep birlikte oynar; "Perde" ile gösteri alkışla biter ve kahramanın günlüğüne yazılır. Süre / puan yok.
// Görseller: studio-kahraman.js (kostümler, sahne), studio-kasaba-2.js (esnaf), kesif-svg.js (deniz dostları) — hepsi gecikmeli.
(function(){
  if(typeof P==='undefined')return;
  const ld=(flag,src)=>window[flag]?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
  const loadAll=()=>Promise.all([ld('BDS_KAHRAMAN','studio-kahraman.js'),ld('BDS_KASABA2','studio-kasaba-2.js'),ld('BDS_KESIF_SVG','kesif-svg.js')].map(p=>p.catch(()=>null)));
  if(typeof KIDS!=='undefined'&&!KIDS.includes('kukla'))KIDS.push('kukla');
  const LINES=[['Hello!','Merhaba!'],['I am happy!','Mutluyum!'],['Look at me!','Bana bak!'],['Let us play!','Hadi oynayalım!'],['I can jump!','Zıplayabilirim!'],['Thank you!','Teşekkürler!']];
  const NAME_EN={baker:'baker bear',tailor:'tailor rabbit',mechanic:'mechanic fox',librarian:'librarian owl'};
  // kukla kataloğu (görseller yüklendikten sonra)
  function catalog(){const L=[],H=window.BDS_KAHRAMAN_API&&BDS_KAHRAMAN_API.hero&&BDS_KAHRAMAN_API.hero();
    if(H){const u=BDS_KAHRAMAN_API.heroUrl&&BDS_KAHRAMAN_API.heroUrl();if(u)L.push({id:'hero',img:u,en:H.name[0],tr:H.name[1],me:1})}
    const K=window.BDS_KAHRAMAN;if(K)Object.keys(K.kost).forEach(k=>L.push({id:'k_'+k,svg:K.kost[k],en:k.startsWith('umi')?'Umi':'Babi',tr:k.startsWith('umi')?'Umi':'Babi'}));
    const E=window.BDS_KASABA2;if(E)['baker','tailor','mechanic','librarian'].forEach(k=>{if(E.char[k+'_wave'])L.push({id:'e_'+k,svg:E.char[k+'_wave'],en:NAME_EN[k],tr:(E.names||{})[k]||k})});
    const S=window.BDS_KESIF_SVG;if(S&&typeof KESIF!=='undefined'){const g=(KESIF.find(c=>c.id==='denizalti')||{gruplar:[]}).gruplar[0];if(g)g.kartlar.forEach(k=>{if(S.kart[k.id])L.push({id:'s_'+k.id,svg:S.kart[k.id],en:k.en,tr:k.tr})});
      // Sprint 15: Kütüphane & Kukla odasının kukla dostları (Studio S21)
      const ku=KESIF.find(c=>c.id==='kutuphane'),pg=ku&&ku.gruplar.find(x=>x.kartlar.some(k=>/^stk_pup_/.test(k.id)));if(pg)pg.kartlar.forEach(k=>{if(S.kart[k.id])L.push({id:'s_'+k.id,svg:S.kart[k.id],en:k.en,tr:k.tr})})}
    return L}
  let KK=null;
  const art=(x,cls)=>x.img?`<img class="${cls||''}" alt="" src="${x.img}">`:String(x.svg||'').replace(/^<svg /,`<svg class="${cls||''}" data-f3g="${esc(x.id)}" aria-hidden="true" `);
  document.body.insertAdjacentHTML('beforeend',`<section class="scr" id="kukla"><div class="hdr">${typeof MAPB!=='undefined'?MAPB:''}<h2>Kukla Tiyatrosu</h2></div><div id="kkBody"></div></section>`);
  const $k=id=>document.getElementById(id);
  // 1) kukla seçimi
  async function pick(){KK={sel:[],arts:[]};$k('kkBody').innerHTML='<p class="kk-load">…</p>';await loadAll();
    let arts=[];try{for(const a of (gnL()||[]).slice(0,3)){const u=await gnImg(a);if(u)arts.push({id:'a_'+a.t,img:u,en:'my picture',tr:'resmim'})}}catch(e){}
    KK.cat=catalog().concat(arts);
    $k('kkBody').innerHTML=`<section class="ks-card"><div class="ks-gh"><span><h3>Kuklalarını seç</h3><small>En çok 3 kukla seç, sonra perdeyi aç!</small></span><span class="ks-cnt" id="kkN">0/3</span></div>
      <div class="kk-grid">${KK.cat.map(x=>`<button class="kk-opt${x.me?' kk-me':''}" data-kk="${esc(x.id)}" aria-label="${esc(x.tr)}"><span class="kk-art">${art(x)}</span><b>${esc(x.tr)}</b></button>`).join('')}</div>
      <button class="kk-go" id="kkGoStage" aria-label="Perdeyi aç" disabled>${qBtn('🎭','Perdeyi aç!')}</button></section>`;
    guide('Choose your puppets!','Kuklalarını seç! En çok üç tane.')}
  // 2) sahne
  function stage(){const K=window.BDS_KAHRAMAN||{sahne:{}};KK.items=KK.sel.map((id,i)=>Object.assign({},KK.cat.find(x=>x.id===id),{x:20+i*30,y:62,s:1}));KK.shadow=false;KK.task=null;
    $k('kkBody').innerHTML=`<div class="kk-stage" id="kkStage"><span class="kk-bg" aria-hidden="true">${String(K.sahne.puppet||K.sahne.story||'').replace(/^<svg /,'<svg preserveAspectRatio="xMidYMid slice" ')}</span><span class="kk-lamp" aria-hidden="true">💡</span>
      ${KK.items.map((x,i)=>`<button class="kk-p" data-kki="${i}" style="left:${x.x}%;top:${x.y}%" aria-label="${esc(x.tr)}"><span class="kk-say" hidden></span>${art(x,'kk-pa')}</button>`).join('')}
      <span class="kk-cur kk-l" aria-hidden="true"></span><span class="kk-cur kk-r" aria-hidden="true"></span></div>
      <p class="kk-task" id="kkTask" aria-live="polite"></p>
      <div class="kk-ctl"><button class="kk-b" data-kkb="shadow">${qBtn('💡','Gölge')}</button><button class="kk-b" data-kkb="dance">${qBtn('💃','Dans')}</button><button class="kk-b" data-kkb="hello">${qBtn('👋','Selam')}</button><button class="kk-b" data-kkb="end">${qBtn('🎭','Perde')}</button></div>`;
    setTimeout(()=>{const s=$k('kkStage');if(s)s.classList.add('open')},60);SFX.win();guide('The show begins! Move your puppets.','Gösteri başlıyor! Kuklalarını sürükle, dokun, konuştur.');bind()}
  function place(i){const x=KK.items[i],b=$k('kkStage').querySelector(`[data-kki="${i}"]`);if(!b)return;b.style.left=x.x+'%';b.style.top=x.y+'%';
    const sc=KK.shadow?Math.max(.6,Math.min(1.8,1.9-x.y/55)):1;x.s=sc;b.style.setProperty('--s',sc.toFixed(2))}
  function talk(i){const x=KK.items[i],b=$k('kkStage').querySelector(`[data-kki="${i}"]`);if(!b)return;const l=LINES[Math.floor(Math.random()*LINES.length)];const q=b.querySelector('.kk-say');
    q.textContent=l[0];q.hidden=false;clearTimeout(q._t);q._t=setTimeout(()=>{q.hidden=true},1800);b.classList.remove('kk-bounce');void b.offsetWidth;b.classList.add('kk-bounce');SFX.pop();
    guide(`${x.en.replace(/^./,m=>m.toUpperCase())} says: ${l[0]}`,`${x.tr}: ${l[1]}`)}
  function newTask(){if(!KK||!KK.shadow)return;const t=Math.random()<.5?'big':'small',i=Math.floor(Math.random()*KK.items.length),x=KK.items[i];KK.task={t,i};
    $k('kkTask').textContent=t==='big'?`${x.tr} ışığa yaklaşsın: kocaman gölge! (big)`:`${x.tr} ışıktan uzaklaşsın: minicik gölge! (small)`;guide(t==='big'?`Make the ${x.en} big!`:`Make the ${x.en} small!`,$k('kkTask').textContent)}
  function checkTask(i){const T=KK.task;if(!T||T.i!==i)return;const s=KK.items[i].s;if((T.t==='big'&&s>=1.45)||(T.t==='small'&&s<=.8)){SFX.ok();try{heard(T.t,T.t==='big'?'büyük':'küçük','kukla')}catch(e){}
    guide(T.t==='big'?'Big! A big shadow!':'Small! A tiny shadow!',T.t==='big'?'Kocaman bir gölge! Big!':'Minicik bir gölge! Small!');KK.done=(KK.done||0)+1;KK.task=null;$k('kkTask').textContent='Harika! 👏';setTimeout(newTask,2200)}}
  function bind(){const st=$k('kkStage');let d=null;
    st.addEventListener('pointerdown',e=>{const b=e.target.closest('.kk-p');if(!b)return;e.preventDefault();d={i:+b.dataset.kki,m:false,sx:e.clientX,sy:e.clientY};try{b.setPointerCapture(e.pointerId)}catch(_){}});
    st.addEventListener('pointermove',e=>{if(!d)return;if(Math.hypot(e.clientX-d.sx,e.clientY-d.sy)>6)d.m=true;if(!d.m)return;const r=st.getBoundingClientRect(),x=KK.items[d.i];
      x.x=Math.max(4,Math.min(96,(e.clientX-r.left)/r.width*100));x.y=Math.max(22,Math.min(88,(e.clientY-r.top)/r.height*100));place(d.i)});
    const up=()=>{if(!d)return;const D=d;d=null;if(!D.m)talk(D.i);else checkTask(D.i)};st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up)}
  function end(){const st=$k('kkStage');if(st)st.classList.remove('open');SFX.win();const n=KK.items.map(x=>x.tr).join(', ');
    try{P.heroLog=P.heroLog||[];P.heroLog.unshift({d:dk(),en:'We played a puppet show!',tr:'Kukla gösterisi yaptık: '+n});P.heroLog=P.heroLog.slice(0,30);P.kkN=(P.kkN||0)+1;save()}catch(e){}
    setTimeout(()=>{$k('kkBody').insertAdjacentHTML('beforeend',`<section class="ks-card kk-end"><h3>Bravo! 👏</h3><p>Ne güzel bir gösteriydi!</p><div class="kk-ctl"><button class="kk-b" id="kkAgain">${qBtn('🔁','Yeniden')}</button><button class="kk-b" data-go="home0">${qBtn('🏠','Kasaba')}</button></div></section>`);
      guide('Bravo! What a great show!','Bravo! Ne güzel bir gösteriydi!');try{celebrate(()=>{})}catch(e){}},900)}
  $('kukla').addEventListener('click',e=>{const t=e.target;
    const o=t.closest('[data-kk]');if(o){const id=o.dataset.kk,i=KK.sel.indexOf(id);if(i>=0)KK.sel.splice(i,1);else if(KK.sel.length<3)KK.sel.push(id);else{SFX.tap();guide('Three puppets!','En çok üç kukla!');return}
      SFX.pop();o.classList.toggle('on',KK.sel.includes(id));$k('kkN').textContent=KK.sel.length+'/3';$k('kkGoStage').disabled=!KK.sel.length;const x=KK.cat.find(q=>q.id===id);if(KK.sel.includes(id))guide(x.en,x.tr);return}
    if(t.closest('#kkGoStage')){if(KK.sel.length)stage();return}
    const b=t.closest('[data-kkb]');if(b){const k=b.dataset.kkb,st=$k('kkStage');SFX.tap();
      if(k==='shadow'){KK.shadow=!KK.shadow;st.classList.toggle('shadow',KK.shadow);b.classList.toggle('on',KK.shadow);KK.items.forEach((_,i)=>place(i));
        if(KK.shadow){guide('Shadow time! Move near the light.','Gölge zamanı! Kuklayı ışığa yaklaştır: büyür; uzaklaştır: küçülür.');setTimeout(newTask,1800)}else{KK.task=null;$k('kkTask').textContent=''}}
      else if(k==='dance'){st.classList.remove('dance');void st.offsetWidth;st.classList.add('dance');guide('Dance, dance!','Dans edelim!');setTimeout(()=>st.classList.remove('dance'),2400)}
      else if(k==='hello'){KK.items.forEach((_,i)=>setTimeout(()=>talk(i),i*600))}
      else if(k==='end')end();return}
    if(t.closest('#kkAgain')){SFX.tap();pick()}});
  SHOW_HOOKS.push(id=>{if(id==='kukla')pick();if(id==='atelier')card()});
  function card(){const m=$('atMenu');if(!m||$('kkGo'))return;m.insertAdjacentHTML('beforebegin',`<button class="mv-card md-card" id="kkGo"><span class="mv-ci" aria-hidden="true">🎭</span><span class="mv-ct"><b>Kukla Tiyatrosu</b><small>Kuklalarını seç, sahnede oynat, gölge yap!</small></span></button>`)}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#kkGo')){SFX.tap();show('kukla')}});
  window.BDS_KUKLA={catalog,pick,get state(){return KK}};
})();
