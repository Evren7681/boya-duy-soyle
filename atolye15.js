// atolye15.js — Sprint 15 "Kasabada yaşayan anılar" (seçim: F1 · B1 · A · B; kullanıcı Claude'a bıraktı, çocuk ve ebeveyn psikolojisine göre).
//  · F1 Minik Doğa Fotoğrafçısı (Keşif ve hikâye rafı): ortada sabit kare, hayvan sakin sakin geçer; kare içindeyken deklanşör → Doğa Albümü.
//    Süre yok, kaçırma yok: hayvan yeniden gelir. Hareket azaltılmışsa hayvan kayarak değil, adım adım yer değiştirir.
//  · B1 Mektup Yaz: çocuk bir resmini (Sanat Duvarı ya da bildiği bir kelime resmi) bir kasaba dostuna gönderir; ertesi gün ana ekranda zarf bekler,
//    dokununca dostun resimli ve sesli cevabı açılır. Zarf açılmazsa kaybolmaz. Her şey bu cihazda (P.at15.mail).
//  · A Kasaba Günlüğü: uyku ekranında o günün 1–2 anısı (müze buluntusu, okunan kitap, fotoğraf, mektup); ebeveyn panelinde akşam sohbet sorusu.
//  · B Birlikte Oku: ebeveyn panelinde kitap sayfalarını kendi sesiyle kaydeder (IndexedDB, yalnız bu cihaz); Kütüphane Köşesi'nde "Ailem okusun".
// Görseller Studio S20/S23 (atolye15-svg.js, gecikmeli; tools/atolye15.mjs). app.js adlarını doğrudan kullanır.
(function(){
  const A7=window.BDS_AT7;if(!A7||typeof P==='undefined')return;const H=A7.h;
  let sP=null;const load=()=>window.BDS_AT15_SVG?Promise.resolve():(sP=sP||new Promise((ok,no)=>{const s=document.createElement('script');s.src='atolye15-svg.js';s.onload=ok;s.onerror=()=>{sP=null;no()};document.head.appendChild(s)}));
  const l14=()=>window.BDS_AT14&&BDS_AT14.load?BDS_AT14.load().catch(()=>{}):Promise.resolve();
  const art=H.art,bg=H.bg,sh=H.sh,body=H.body,$a=id=>document.getElementById(id);
  const st=()=>{if(!P)return {};P.at15=P.at15||{};const s=P.at15;s.al=s.al||[];s.mail=s.mail||[];s.gun=s.gun||{};s.ro=s.ro||{};return s};
  const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
  let S=null;
  const room=(k,i,tr,en,open)=>A7.addRoom({k,i,tr,en,raf:'kesfet',open:()=>{Promise.all([load(),l14()]).then(()=>{S=null;open()}).catch(()=>{S=null;open()})},load});
  const back=`<button class="a7-b" data-a7="menu">${qBtn('🏘️','Atölyeler')}</button>`;

  // ---------- A · günün anıları (başka atölyeler de yazar: BDS_GUN.add) ----------
  function gunAdd(k,en,tr,a){try{const g=st().gun,d=dk();Object.keys(g).forEach(x=>{if(x!==d)delete g[x]});const L=g[d]=g[d]||[];
    if(!L.some(x=>x.k===k&&x.en===en))L.push({k,en,tr,a:a||'',t:Date.now()});if(L.length>6)L.shift();
    const W=st().wk=st().wk||[];if(!W.some(x=>x.d===d&&x.k===k&&x.en===en))W.push({d,k,en,tr,a:a||''});while(W.length>40)W.shift();save();
    // Sprint 19 (B): kardeş bilmecesi; aynı cihazdaki diğer çocuk profili bu anıdan soru görebilir (yalnız bu cihazda)
    if(/^(muze|foto|tamir)$/.test(k)&&a){try{const nm=((typeof prof==='function'&&prof())||{}).name||'';const S=JSON.parse(localStorage.getItem('bds_sibmem')||'[]').filter(x=>x&&x.t>Date.now()-4*864e5);S.push({p:pid,n:nm,k,en,tr,a,t:Date.now()});localStorage.setItem('bds_sibmem',JSON.stringify(S.slice(-12)))}catch(e){}}}catch(e){}}// Sprint 18: haftalık anılar → Benim Haftam
  const today=()=>(st().gun||{})[dk()]||[];
  // Sprint 24 (B): Keşif odası oyunu bitince (kitler.js odaKazan) k:'oda', tr = odanın adı; soru kitler.js BDS_ODA_Q'dan
  const GTXT={oda:m=>[`Today you played and learned: ${m.en}!`,`Bugün ${m.tr} oyununu oynadın!`,((window.BDS_ODA_Q||{})[m.tr])||`Bugün ${m.tr} oyununda en çok neyi sevdin?`],muze:m=>[`Today you found a ${m.en} in the museum!`,`Bugün müzede bir ${m.tr} buldun!`,`Bugün müzede ne buldun? (${m.tr}) Ne kadar büyüktü, rengi neydi?`],
    kitap:m=>[`Today we read "${m.en}".`,`Bugün "${m.tr}" kitabını okuduk.`,`"${m.tr}" kitabında en çok neyi sevdin? Sonu nasıl bitiyordu?`],
    foto:m=>[`Today you took a photo of a ${m.en}!`,`Bugün bir ${m.tr} fotoğrafı çektin!`,`Bugün hangi hayvanın fotoğrafını çektin? (${m.tr}) O ne yapıyordu?`],
    posta:m=>['Today you delivered letters!','Bugün mektupları evlerine ulaştırdın!','Bugün postanede hangi renk kapılara mektup götürdün?'],
    senlik:m=>['Today you made a carnival!','Bugün bir şenlik kurdun!','Bugün şenlik meydanına neler koydun? En çok hangisini sevdin?'],
    tamir:m=>[`Today you fixed a ${m.en}!`,`Bugün bir ${m.tr} tamir ettin!`,`Bugün hangi oyuncağı tamir ettin? (${m.tr}) Hangi aleti kullandın?`],
    mektup:m=>[`Today you sent a letter to ${m.en}!`,`Bugün ${m.tr} dostuna mektup gönderdin!`,`Mektubunda ne vardı? ${cap(m.tr)} cevap verince ne diyecek sence?`]};
  function gunLines(){const L=today().slice().reverse();return L.filter(m=>GTXT[m.k]).slice(0,2).map(m=>({m,t:GTXT[m.k](m)}))}
  function stopCard(){const box=document.querySelector('#stop .box');if(!box||!P)return;let c=$a('stopGun');const G=gunLines();
    if(!G.length){if(c)c.remove();return}
    if(!c){const at=$a('stopWords');(at||box.lastElementChild).insertAdjacentHTML('afterend','<section class="gun-c" id="stopGun" aria-label="Kasaba günlüğü"></section>');c=$a('stopGun')}
    const draw=()=>{c.innerHTML=`<span class="gun-umi" aria-hidden="true">${art('c_umi_photo')||''}</span><div class="gun-t"><b lang="en">${esc(G[0].t[0])}</b><span>${esc(G[0].t[1])}</span></div>
      <div class="gun-ims">${G.map(x=>`<span class="gun-im" aria-hidden="true">${art(x.m.a)||(x.m.k==='oda'&&typeof byId==='function'&&byId(x.m.a)?svgOf(byId(x.m.a)):'')}</span>`).join('')}</div>
      <button class="gun-say" id="gunSay" aria-label="Umi anlatsın">${qBtn('🔊','Dinle')}</button>`};draw();
    if(!window.BDS_AT15_SVG||!window.BDS_AT14_SVG)Promise.all([load(),l14()]).then(()=>{if($a('stopGun'))draw()}).catch(()=>{})}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#gunSay')){const G=gunLines();if(G[0]){SFX.tap();guide(G[0].t[0],G[0].t[1])}}});
  function parGun(){const wk=$('pWk');if(!wk||!P)return;let c=$a('pGun');const G=gunLines();
    if(!c){wk.insertAdjacentHTML('beforebegin','<div class="card" id="pGun" data-pt="ozet"></div>');c=$a('pGun')}
    c.innerHTML=`<h3>Bu akşamın sohbet sorusu</h3>${G.length?`<p class="gun-q">${esc(G[0].t[2])}</p><p class="small" style="margin:0">Bugün kasabada: ${G.map(x=>esc(x.t[1])).join(' · ')}</p>`:'<p class="small" style="margin:0">Bugün atölyelerde bir anı birikince burada çocuğunuzla konuşabileceğiniz bir soru çıkar.</p>'}`}

  // ---------- F1 · Minik Doğa Fotoğrafçısı ----------
  const AN=[['a_hedgehog','hedgehog','kirpi'],['a_duck','duckling','ördek yavrusu'],['a_robin','robin','kızılgerdan'],['a_squirrel','squirrel','sincap'],['a_jay','blue jay','alakarga'],['a_owl','baby owl','baykuş yavrusu']];
  const SC=['s_meadow','s_pond','s_tower'];let raf=0,hop=0;
  function foto(){H.title('Doğa Fotoğrafçısı');const y=young();S={k:'foto',L:sh(AN).slice(0,y?3:4),n:0,x:-15,dir:1,sp:y?.11:.16,busy:false};
    body().innerHTML=`<div class="a7-stage a15-stage" id="a15St">${bg(SC[0])}<span class="a15-an" id="a15An" aria-hidden="true"></span>
      <span class="a15-frame" id="a15Fr" aria-hidden="true"><i></i></span><span class="a15-flash" id="a15Fl" aria-hidden="true"></span>
      <span class="a7-ch a7-chR a15-umi">${art('c_umi_photo')}</span><span class="a14-bub a15-bub" id="a15Bub"></span></div>
      <div class="a15-shw"><button class="a15-shut" id="a15Shut" aria-label="Fotoğraf çek">${art('g_camera')}</button></div>
      <section class="ks-card a15-alb"><h3>Doğa Albümüm <small lang="en">My nature album</small></h3><div class="a15-ag" id="a15Ag"></div></section><div class="a7-row">${back}</div>`;
    album();fNext()}
  function album(){const A=st().al;$a('a15Ag').innerHTML=AN.map(a=>A.includes(a[0])?`<span class="a15-ph on" title="${esc(cap(a[2]))}">${art(a[0])}<b>${esc(cap(a[2]))}</b></span>`:`<span class="a15-ph" aria-label="henüz bulunmadı"><i aria-hidden="true">?</i></span>`).join('')}
  function fNext(){const a=S.L[S.n];if(!a)return fEnd();S.x=-15;S.dir=1;S.busy=false;const st0=$a('a15St');if(st0){const old=st0.querySelector('.a7-bg');if(old)old.outerHTML=bg(SC[S.n%SC.length])}
    $a('a15An').innerHTML=art(a[0]);bub('Hold still… here comes a friend!','Kıpırdama… bir dost geliyor!');guide('Here comes a friend! Take a photo when it is in the frame.','Bir dost geliyor! Karenin içine gelince fotoğrafını çek.');run()}
  function bub(en,tr){const b=$a('a15Bub');if(b)b.innerHTML=`<b>${esc(en)}</b><small>${esc(tr)}</small>`}
  function place(){const e=$a('a15An');if(e)e.style.left=S.x+'%'}
  function run(){cancelAnimationFrame(raf);clearInterval(hop);if(RM()){const P3=[15,50,85];let i=0;S.x=P3[0];place();hop=setInterval(()=>{if(!S||S.k!=='foto'||scr!=='at7'){clearInterval(hop);return}if(S.busy)return;i=(i+1)%3;S.x=P3[i];place()},2200);return}
    let t0=performance.now();const step=t=>{if(!S||S.k!=='foto'||scr!=='at7')return;const dt=Math.min(64,t-t0);t0=t;if(!S.busy){S.x+=S.dir*S.sp*dt/16;if(S.x>105){S.dir=-1;$a('a15An').classList.add('flip')}if(S.x<-5){S.dir=1;$a('a15An').classList.remove('flip')}place()}raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}
  const inFrame=()=>Math.abs(S.x-50)<(young()?17:13);
  function shoot(){if(!S||S.k!=='foto'||S.busy)return;const a=S.L[S.n];SFX.tap();const fl=$a('a15Fl');fl.classList.remove('on');void fl.offsetWidth;fl.classList.add('on');
    if(!inFrame()){bub('Wait… it is coming!','Bekle… geliyor!');guide('Wait for it… it is coming into the frame!','Biraz bekle… karenin içine geliyor!');return}
    S.busy=true;SFX.ok();const A=st().al;const first=!A.includes(a[0]);if(first)A.push(a[0]);save();album();bub(`Click! A ${a[1]}!`,`Çek! Bir ${a[2]}!`);
    guide(`Click! What a lovely ${a[1]}!`,`Çek! Ne tatlı bir ${a[2]}!`);try{H.hw(a[1],a[2],'foto',a[0])}catch(e){}gunAdd('foto',a[1],a[2],a[0]);
    const ph=document.querySelector(`.a15-ag .a15-ph.on[title="${CSS.escape(cap(a[2]))}"]`);if(ph){ph.classList.add('pop');setTimeout(()=>ph.classList.remove('pop'),700)}
    S.n++;setTimeout(()=>{if(S&&S.k==='foto')fNext()},1600)}
  function fEnd(){cancelAnimationFrame(raf);clearInterval(hop);$a('a15Shut').disabled=true;SFX.win();guide('What a beautiful album! You are a little nature photographer!','Ne güzel bir albüm! Sen minik bir doğa fotoğrafçısısın!');try{celebrate(()=>{})}catch(e){}
    const first=H.badge('foto');H.done(first?'m_foto':'','Minik doğa fotoğrafçısı','Little nature photographer','foto',()=>foto())}

  // ---------- B1 · Mektup Yaz → ertesi gün ana ekranda zarf ----------
  const FRS=[['fr_owl','Owl','Baykuş','I put it in my nest!','Yuvama astım!'],['fr_hedgehog','Hedgehog','Kirpi','It made me smile!','Beni gülümsetti!'],['fr_squirrel','Squirrel','Sincap','I showed it to my friends!','Arkadaşlarıma gösterdim!'],
    ['fr_duck','Duckling','Ördek','Quack! I love it!','Vak vak! Çok sevdim!'],['fr_robin','Robin','Kızılgerdan','I sang a song for you!','Sana bir şarkı söyledim!']];
  async function picks(){const out=[];try{for(const g of (gnL()||[]).slice(-6).reverse()){const u=await gnImg(g);const p=g.w&&byId(g.w);if(u)out.push({k:'g'+g.t,img:u,en:p?p.en:'',tr:p?p.tr:''})}}catch(e){}
    if(out.length<3){const ids=[...new Set((P.learned||[]).slice(-6).concat(['flower','sun','house']))].map(byId).filter(Boolean);for(const p of ids){if(out.length>=6)break;out.push({k:'p'+p.id,pic:p.id,en:p.en,tr:p.tr})}}return out}
  // Sprint 16 · A: kardeş mektubu — aynı cihazdaki öbür çocuk profiline; profiller arası ortak kutu (localStorage, cihaz dışına çıkmaz)
  const SIBK='bds_sibmail';const sibL=()=>{try{return JSON.parse(localStorage.getItem(SIBK)||'[]')}catch(e){return []}};const sibS=L=>{try{localStorage.setItem(SIBK,JSON.stringify(L.slice(-12)))}catch(e){try{localStorage.setItem(SIBK,JSON.stringify(L.slice(-12).map(x=>Object.assign({},x,{img:''}))))}catch(_){}}};
  const sibs=()=>(typeof profiles!=='undefined'&&profiles?profiles:[]).filter(p=>p&&p.id!==pid);
  const myName=()=>{try{return ((profiles||[]).find(p=>p.id===pid)||{}).name||''}catch(e){return ''}};
  const thumb=m=>m.img?`<img alt="" src="${m.img}">`:m.pic?svgOf(byId(m.pic)):'';
  async function mektup(){H.title('Mektup Yaz');S={k:'mektup',pic:null,fr:null,L:[]};body().innerHTML='<p class="kk-load">…</p>';S.L=await picks();if(!S||S.k!=='mektup')return;
    body().innerHTML=`<h3 class="a15-h">1 · Resmini seç <small lang="en">Pick your picture</small></h3><div class="a15-pk" id="a15Pk">${S.L.map((m,i)=>`<button class="a15-pc" data-mp="${i}" aria-label="${esc(m.tr||'resmim')}">${thumb(m)}</button>`).join('')}</div>
      <h3 class="a15-h">2 · Kime gitsin? <small lang="en">Who is it for?</small></h3><div class="a15-pk a15-fr">${sibs().map(p=>`<button class="a15-pc a15-sib" data-msib="${esc(p.id)}" aria-label="${esc(p.name)}"><span class="a15-av" aria-hidden="true">${esc(String(p.name||'?').charAt(0).toUpperCase())}</span><b>${esc(p.name)}</b></button>`).join('')}${FRS.map((f,i)=>`<button class="a15-pc" data-mf="${i}" aria-label="${f[2]}">${art(f[0])}<b>${f[2]}</b></button>`).join('')}</div>
      <div class="a7-row"><button class="a7-b a15-send" id="a15Send" disabled>${qBtn('✉️','Mektubu gönder')}</button>${back}</div>`;
    guide('Pick a picture and a friend. Your letter will go to them!','Bir resim ve bir dost seç. Mektubun ona gidecek!')}
  function mSel(){const ok=S.pic!=null&&(S.fr!=null||S.sib);$a('a15Send').disabled=!ok}
  function mSend(){if(S&&S.k==='mektup'&&S.pic!=null&&S.sib)return sibSend();if(!S||S.k!=='mektup'||S.pic==null||S.fr==null)return;const m=S.L[S.pic],f=FRS[S.fr],M=st().mail;
    M.push({id:Date.now(),d:dk(),f:S.fr,img:m.img||'',pic:m.pic||'',en:m.en||'',tr:m.tr||'',read:false});while(M.length>20)M.shift();save();
    gunAdd('mektup',f[1],f[2],f[0]);try{H.hw('letter','mektup','mektup')}catch(e){}SFX.win();
    body().innerHTML=`<div class="a7-stage a7-short a15-sent">${bg('s_post')||''}<span class="a15-env" aria-hidden="true"><svg viewBox="0 0 90 60"><rect x="3" y="3" width="84" height="54" rx="6" fill="#ffd84d" stroke="#1d2a6b" stroke-width="4"/><path d="M3 6 L45 34 L87 6" fill="none" stroke="#1d2a6b" stroke-width="4"/></svg></span><span class="a7-ch a7-chL">${art('c_umi_post')}</span></div>
      <section class="ks-card a15-ok"><b>Mektubun yola çıktı!</b><span lang="en">Your letter is on its way!</span><small>${esc(f[2])} yarın cevap yazacak. Ana ekranda zarfı bekle.</small></section><div class="a7-row">${back}</div>`;
    guide(`Your letter is on its way to ${f[1]}! Come back tomorrow for the answer.`,`Mektubun ${f[2]} dostuna gidiyor! Cevabı yarın gelecek.`);S=null}
  function sibSend(){const m=S.L[S.pic],to=sibs().find(p=>p.id===S.sib);if(!to)return;const L=sibL(),nm=myName();
    L.push({id:Date.now(),to:to.id,from:pid,fromName:nm,img:m.img||'',pic:m.pic||'',en:m.en||'',tr:m.tr||'',read:false});sibS(L);
    const M=st().mail;M.push({id:Date.now(),d:dk(),sib:to.name,img:'',pic:m.pic||'',en:m.en||'',tr:m.tr||'',read:true});while(M.length>20)M.shift();save();
    gunAdd('mektup',to.name,to.name,'i_mektup');SFX.win();
    body().innerHTML=`<section class="ks-card a15-ok"><b>Mektubun ${esc(to.name)} için bekliyor!</b><span lang="en">Your letter is waiting for ${esc(to.name)}!</span><small>${esc(to.name)} uygulamayı açınca ana ekranda zarfı bulacak.</small></section><div class="a7-row">${back}</div>`;
    guide(`Your letter is waiting for ${to.name}!`,`Mektubun ${to.name} için bekliyor! Açınca ana ekranda bulacak.`);S=null}
  const sibReady=()=>sibL().filter(x=>x.to===pid&&!x.read);
  const ready=()=>sibReady().map(x=>Object.assign({sibling:1},x)).concat(st().mail.filter(m=>!m.read&&m.d!==dk()&&!m.sib));
  function hubMail(){if(!P)return;let c=$a('hubMail');const R=ready();if(!R.length){if(c)c.remove();return}
    // kasaba haritasının hemen altı: 3–4 yaş ilk bakışta görsün
    const at=$a('hubDaily')||$a('hubHero')||$a('hubKesif')||$('hubKahraman')||$('hubTema');if(!at)return;
    if(!c){at.insertAdjacentHTML('beforebegin','<button class="hub-mail" id="hubMail" aria-label="Sana bir mektup var"></button>');c=$a('hubMail')}
    c.innerHTML=`<span class="hm-env" aria-hidden="true"><svg viewBox="0 0 90 60"><rect x="3" y="3" width="84" height="54" rx="6" fill="#ffd84d" stroke="#1d2a6b" stroke-width="4"/><path d="M3 6 L45 34 L87 6" fill="none" stroke="#1d2a6b" stroke-width="4"/></svg></span><span class="hk-t"><small lang="en">A letter for you!</small><b>Sana bir mektup var</b></span>`}
  function mOpen(){const m=ready()[0];if(!m)return;if(m.sibling)return sibOpen(m);const f=FRS[m.f]||FRS[0];Promise.all([load(),l14()]).then(()=>{
    const en=m.en?`Thank you for the ${m.en}! ${f[3]}`:`Thank you for your picture! ${f[3]}`,tr=m.tr?`${cap(m.tr)} için teşekkürler! ${f[4]}`:`Resmin için teşekkürler! ${f[4]}`;
    let o=$a('mailOv');if(!o){document.body.insertAdjacentHTML('beforeend','<div class="mail-ov" id="mailOv" role="dialog" aria-modal="true" aria-label="Mektup"></div>');o=$a('mailOv')}
    o.innerHTML=`<div class="mail-card"><span class="mail-fr" aria-hidden="true">${art(f[0])}</span><span class="mail-pic" aria-hidden="true">${thumb(m)}</span>
      <b lang="en">${esc(en)}</b><span>${esc(tr)}</span><small>${esc(f[2])} dostundan</small>
      <div class="mail-row"><button class="mail-b" id="mailSay" aria-label="Tekrar dinle">${qBtn('🔊','Dinle')}</button><button class="mail-b mail-ok" id="mailOk" aria-label="Tamam">${qBtn('✓','Tamam')}</button></div></div>`;
    o.hidden=false;m.read=true;m.rt=Date.now();save();SFX.pop();guide(en,tr);o._t=[en,tr];try{heard('letter','mektup','mektup')}catch(e){}}).catch(()=>{})}
  function sibOpen(m){const nm=m.fromName||'Kardeşin',en=m.en?`A ${m.en} picture from ${nm}!`:`A picture from ${nm}!`,tr=m.tr?`${nm} sana bir ${m.tr} resmi gönderdi!`:`${nm} sana bir resim gönderdi!`;
    let o=$a('mailOv');if(!o){document.body.insertAdjacentHTML('beforeend','<div class="mail-ov" id="mailOv" role="dialog" aria-modal="true" aria-label="Mektup"></div>');o=$a('mailOv')}
    o.innerHTML=`<div class="mail-card"><span class="a15-av mail-av" aria-hidden="true">${esc(String(nm).charAt(0).toUpperCase())}</span><span class="mail-pic" aria-hidden="true">${thumb(m)}</span>
      <b lang="en">${esc(en)}</b><span>${esc(tr)}</span><small>${esc(nm)} sevgiyle gönderdi</small>
      <div class="mail-row"><button class="mail-b" id="mailSay" aria-label="Tekrar dinle">${qBtn('🔊','Dinle')}</button><button class="mail-b mail-ok" id="mailOk" aria-label="Tamam">${qBtn('✓','Tamam')}</button></div></div>`;
    o.hidden=false;const L=sibL();const x=L.find(y=>y.id===m.id);if(x){x.read=true;x.rt=Date.now();sibS(L)}SFX.pop();guide(en,tr);o._t=[en,tr]}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
    if(t.closest('#hubMail')){SFX.tap();return mOpen()}
    if(t.closest('#mailOk')){const o=$a('mailOv');if(o)o.hidden=true;SFX.tap();hubMail();return}
    if(t.closest('#mailSay')){const o=$a('mailOv');if(o&&o._t)guide(o._t[0],o._t[1]);return}});
  function parMail(){const wk=$('pWk');if(!wk||!P)return;let c=$a('pMail');if(!c){wk.insertAdjacentHTML('afterend','<div class="card" id="pMail" data-pt="ozet"></div>');c=$a('pMail')}
    const from=Date.now()-7*864e5,L=st().mail.filter(m=>m.id>=from);
    c.innerHTML=`<h3>Bu hafta giden mektuplar</h3>${L.length?`<ul class="a15-pl">${L.slice().reverse().map(m=>`<li><b>${esc(m.sib||(FRS[m.f]||FRS[0])[2])}</b> ${m.sib?'kardeşine':'dostuna'} ${m.tr?esc(m.tr)+' resmi':'bir resim'} <span class="small">${m.read?'· cevabı okundu':m.d===dk()?'· cevap yarın gelecek':'· cevap ana ekranda bekliyor'}</span></li>`).join('')}</ul>`:'<p class="small" style="margin:0">Çocuğunuz Atölyeler → Keşif ve hikâye → Mektup Yaz ile bir resmini kasaba dostuna gönderebilir; ertesi gün cevabı gelir. Her şey bu cihazda kalır.</p>'}`}

  // ---------- B · Birlikte Oku: ebeveyn sayfa sayfa kaydeder ----------
  const books=()=>(typeof STORIES!=='undefined'?STORIES:[]).filter(s=>{try{return !isLocked(s)}catch(e){return true}}).slice(0,8);
  const roKey=(b,i)=>`ro|${pid}|${b}|${i}`;let RO={b:null,i:0,mr:null,stream:null,tm:0};
  const roHas=b=>(st().ro[b]||[]).length>0;
  function parRo(){const at=$a('pMail')||$('pWk');if(!at||!P)return;let c=$a('pRo');if(!c){at.insertAdjacentHTML('afterend','<div class="card" id="pRo" data-pt="ozet"></div>');c=$a('pRo')}
    const B=books();if(!RO.b||!B.find(x=>x.id===RO.b))RO.b=(B[0]||{}).id;const b=B.find(x=>x.id===RO.b);if(!b){c.innerHTML='';return}
    const pg=b.pages[RO.i]||b.pages[0],have=st().ro[b.id]||[],can=typeof canRecord==='function'?canRecord():!!(navigator.mediaDevices&&window.MediaRecorder);
    c.innerHTML=`<h3>Birlikte oku: kitabı kendi sesinizle okuyun</h3><p class="small" style="margin:0 0 8px">Kaydınız yalnız bu cihazda saklanır, hiçbir yere gönderilmez. Çocuğunuz Kütüphane Köşesi'nde "Ailem okusun" ile dinler.</p>
      <label class="small" for="roBook">Kitap</label> <select id="roBook">${B.map(x=>`<option value="${x.id}"${x.id===b.id?' selected':''}>${esc(x.tr)} · ${esc(x.title)}</option>`).join('')}</select>
      <div class="ro-pg"><b>Sayfa ${RO.i+1} / ${b.pages.length}</b><p lang="en">${esc(pg.t)}</p><p>${esc(pg.tr)}</p></div>
      ${can?`<div class="tools" style="justify-content:flex-start"><button class="btn sm" id="roRec">${RO.mr?'■ Bitir':'● Bu sayfayı kaydet'}</button><button class="btn sm ghost" id="roPlay"${have.includes(RO.i)?'':' disabled'}>▶ Dinle</button><button class="btn sm ghost" id="roNext">Sonraki sayfa ›</button></div>`:'<p class="small">Bu cihaz ses kaydını desteklemiyor.</p>'}
      <p class="small" id="roMsg" style="margin:6px 0 0">${have.length?`${have.length} / ${b.pages.length} sayfa kayıtlı.`:'Henüz kayıt yok.'}</p>`}
  async function roStart(){if(RO.mr)return roStop();let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){const m=$a('roMsg');if(m)m.textContent='Mikrofona izin verilmedi.';return}
    const ch=[];let mr;try{mr=new MediaRecorder(stream)}catch(e){stream.getTracks().forEach(t=>t.stop());return}RO.mr=mr;RO.stream=stream;const b=RO.b,i=RO.i;
    mr.ondataavailable=ev=>ev.data&&ev.data.size&&ch.push(ev.data);
    mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());RO.mr=null;clearTimeout(RO.tm);const blob=new Blob(ch,{type:mr.mimeType||'audio/webm'});
      DB.put(roKey(b,i),blob).then(()=>{const r=st().ro[b]=st().ro[b]||[];if(!r.includes(i))r.push(i);save();parRo()}).catch(()=>{const m=$a('roMsg');if(m)m.textContent='Kayıt saklanamadı.'})};
    mr.start();RO.tm=setTimeout(roStop,25000);parRo()}
  function roStop(){try{RO.mr&&RO.mr.state!=='inactive'&&RO.mr.stop()}catch(e){}}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
    if(t.closest('#roRec'))return roStart();if(t.closest('#roNext')){const b=books().find(x=>x.id===RO.b);RO.i=b?(RO.i+1)%b.pages.length:0;return parRo()}
    if(t.closest('#roPlay')){DB.get(roKey(RO.b,RO.i)).then(v=>v&&playBlob(v)).catch(()=>{});return}});
  document.addEventListener('change',e=>{if(e.target&&e.target.id==='roBook'){RO.b=e.target.value;RO.i=0;parRo()}});
  // Kütüphane Köşesi (atolye14) bunları sorar: bu kitapta aile sesi var mı, şu sayfayı çal
  const fam={has:roHas,play:(b,i)=>(st().ro[b]||[]).includes(i)?DB.get(roKey(b,i)).then(v=>v?playBlob(v).then(()=>true):false).catch(()=>false):Promise.resolve(false)};

  // ---------- olaylar ----------
  $('at7').addEventListener('click',e=>{const t=e.target;let b;
    if(t.closest('#a15Shut'))return shoot();
    if((b=t.closest('[data-mp]'))&&S&&S.k==='mektup'){S.pic=+b.dataset.mp;SFX.tap();document.querySelectorAll('[data-mp]').forEach(x=>x.classList.toggle('on',x===b));const m=S.L[S.pic];if(m&&m.en)guide(cap(m.en)+'!',cap(m.tr)+'!');return mSel()}
    if((b=t.closest("[data-msib]"))&&S&&S.k==='mektup'){S.sib=b.dataset.msib;S.fr=null;SFX.tap();document.querySelectorAll("[data-mf],[data-msib]").forEach(x=>x.classList.toggle('on',x===b));const p=sibs().find(x=>x.id===S.sib);if(p)guide(p.name+'!',p.name+'!');return mSel()}
    if((b=t.closest('[data-mf]'))&&S&&S.k==='mektup'){S.fr=+b.dataset.mf;S.sib=null;SFX.tap();document.querySelectorAll("[data-mf],[data-msib]").forEach(x=>x.classList.toggle('on',x===b));const f=FRS[S.fr];guide(f[1]+'!',f[2]+'!');return mSel()}
    if(t.closest('#a15Send'))return mSend()});
  room('foto','i_foto','Doğa Fotoğrafçısı','Nature photographer',foto);room('mektup','i_mektup','Mektup Yaz','Write a letter',mektup);
  [['foto','m_foto','Minik doğa fotoğrafçısı'],['mektup','m_bird','Kuş dostu']].forEach(b=>A7.addBadge(b));
  A7.addMilestone({n:400,k:'k_400',tr:'400 boyama tacı',en:'400 pictures'});
  SHOW_HOOKS.push(id=>{if(id==='hub')hubMail();if(id==='stop')stopCard();if(id==='parent'){parGun();parMail();parRo()}if(id!=='at7'){cancelAnimationFrame(raf);clearInterval(hop)}if(id!=='parent')roStop()});
  window.BDS_GUN={add:gunAdd,today,lines:gunLines};window.BDS_FAM=fam;
  window.BDS_AT15={load,get state(){return S},st,place:x=>{if(S){S.x=x;place()}},inFrame:()=>S&&inFrame(),hubMail,mOpen,FRS,AN};
})();
