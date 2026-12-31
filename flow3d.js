// flow3d.js · 3D görsel paketi (Google Flow, src/assets-pack/flow-3d-v1/): kasaba haritası, oda sahneleri, canlı karakter kartları, olay hareketleri.
//  · Kasaba: Harita (journey) ekranında, mevcut serüven haritasının ALTINDA "Masal Kasabası" (#k3d). Dokunma alanları manifest'teki yüzdelerle
//    yerleşir (resmin en-boy oranı korunduğu için her boyda binalarla hizalı); alan 56 px'ten küçükse aynı merkezde 56 px'e büyür.
//    Bina → kendi odası: fırın (atölye firin), terzi (#tailor), garaj (#garage), kütüphane (atölye kitap), ağaç ev (Keşif agacev), tiyatro (Kukla Tiyatrosu).
//  · Mekânlar: fırın, terzi, garaj, kütüphane ve tiyatro açılınca üstte sahne bandı (.s3d) + o mekânın canlı karakteri; sayfa zemini de sahne (soluk).
//    Mevcut oyunlar ve düğmeler aynı yerde kalır (bant ekranın başına eklenir, hiçbir şeyi kaplamaz).
//  · Masallar / odalar / uyku: konusu uyan masalın sahne arka planı, Keşif odası penceresi, uyku ritüelinin zemini (SAHNE_HEDEF tablosu).
//  · Canlı karakter: kapak resmi görünür; dokununca video (sessiz) bu kartın içinde oynar. Aynı anda tek video. "Hareketi azalt" (uygulama ayarı ya da
//    cihaz) açıksa video yok, kapak hafifçe zıplamaz da. Ses uygulamanın kendi seslendirmesi (guide).
//  · Olaylar: doğru cevap → aferin, yanlış → tekrar-dene (videosu gelene kadar SAKİN DURAN resim, merhaba değil), dinleme → dinle, uyku → uyku,
//    çıkış → gule-gule. Hareket dosyası yoksa merhaba oynar. Köşe kartı (#u3d) dokunulmaz (pointer-events yok), 3 sn sonra kaybolur.
//  · Dosyalar açılışta inmez: manifest ve kapaklar ekran açılınca, video dokununca. Çevrimdışı: sw.js küçükleri kurulumda, gerisini görüldükçe önbelleğe alır.
// Kod paketteki canli-karakter.js'i ÇALIŞTIRMAZ (dış paket kodu); aynı davranış burada yeniden yazıldı. Ağ: yalnız kendi sitemizdeki dosyalar.
(function(){'use strict';
  if(typeof P==='undefined'||typeof SHOW_HOOKS==='undefined')return;
  const KOK='src/assets-pack/flow-3d-v1/';const $a=id=>document.getElementById(id);
  const esc_=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let M=null,mP=null;const yukle=()=>M?Promise.resolve(M):(mP=mP||fetch(KOK+'manifest.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>(M=j)).catch(e=>{mP=null;throw e}));
  const sade=()=>{try{return typeof reducedMotion==='function'?reducedMotion():matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
  const kar=id=>M&&M.karakterler.find(k=>k.id===id);const sahne=id=>M&&M.sahneler.find(s=>s.id===id&&!(M.bekleyenSahneler||[]).includes(id));
  // ---------- canlı karakter ----------
  let calan=null;/* {dur, el} : aynı anda tek video */
  function kartHtml(id,cls){const c=kar(id);if(!c)return '';const a=c.animasyonlar.merhaba;
    return `<button type="button" class="c3d${cls?' '+cls:''}" data-c3d="${esc_(id)}" aria-label="${esc_(c.tr)}: dokun, canlansın"><img src="${KOK+a.kapak}" alt="" loading="lazy" decoding="async"><span class="c3d-ad">${esc_(c.tr)}</span></button>`}
  function dur(){if(!calan)return;const {v,el,url}=calan;calan=null;try{v.pause();v.removeAttribute('src');v.load()}catch(e){}v.remove();if(url)try{URL.revokeObjectURL(url)}catch(e){}if(el)el.classList.remove('oynuyor')}
  function oynat(el,hareket){const c=kar(el.dataset.c3d);if(!c)return;const a=c.animasyonlar[hareket]||c.animasyonlar.merhaba;
    if(calan&&calan.el===el&&calan.h===(c.animasyonlar[hareket]?hareket:'merhaba'))return;/* aynı kart aynı hareketi oynarken tekrar dokunuş: baştan başlatma, takılma olmasın */
    dur();if(sade())return;
    const v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.poster=KOK+a.kapak;v.setAttribute('aria-hidden','true');v.disablePictureInPicture=true;
    /* video önce bütünüyle alınır, sonra cihazdaki kopyadan oynar: canlı sunucu parça isteğine (Range) bütün dosyayı döndürüyor, iPhone o zaman
       videoyu açmayabilir. Çevrimdışında dosya önbellekten gelir. */
    const me={v,el,h:c.animasyonlar[hareket]?hareket:'merhaba',url:null};calan=me;el.classList.add('oynuyor');el.append(v);v.dataset.src=KOK+a.video;
    const bit=()=>{if(calan===me)dur()};v.onended=bit;v.onerror=bit;
    fetch(KOK+a.video).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{if(calan!==me)return;me.url=URL.createObjectURL(b);v.src=me.url;const p=v.play();if(p&&p.catch)p.catch(bit)}).catch(bit)}
  document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-c3d]');if(!el)return;try{SFX.tap()}catch(q){}
    oynat(el,'merhaba');const c=kar(el.dataset.c3d);/* Sprint 40: karakter kelime öğretir (atolye40.js) */if(c&&typeof window.BDS_3D_KELIME==='function'&&window.BDS_3D_KELIME(c.id))return;if(c)try{guide(`Hello! I am ${c.en}.`,`Merhaba! Ben ${c.tr}.`)}catch(q){}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)dur()});
  // ---------- olaylar (köşe kartı) ----------
  const OLAY={dogru:'aferin',yanlis:'tekrar-dene',dinle:'dinle',uyku:'uyku',cikis:'gule-gule'};let kT=0,sonO=0;
  function olay(ad,kim){const h=OLAY[ad];if(!h)return;const now=Date.now();if(now-sonO<1200&&ad!=='yanlis')return;sonO=now;
    yukle().then(()=>{const id=kim||((typeof guideId==='function'&&guideId()==='babi')?'babi':'umi'),c=kar(id);if(!c)return;let k=$a('u3d');
      if(!k){document.body.insertAdjacentHTML('beforeend','<div class="u3d" id="u3d" aria-hidden="true"></div>');k=$a('u3d')}clearTimeout(kT);
      const var_=!!c.animasyonlar[h];
      if(ad==='yanlis'&&!var_){/* tekrar-dene videosu yok: merhaba değil, sakin duran tam boy resim */dur();k.className='u3d on sakin';k.innerHTML=c.tamBoy?`<img src="${KOK+c.tamBoy}" alt="">`:'';}
      else{k.className='u3d on';k.innerHTML=kartHtml(id,'c3d-kose');const el=k.querySelector('[data-c3d]');if(el){el.tabIndex=-1;oynat(el,h)}}
      kT=setTimeout(()=>{const x=$a("u3d");if(x){if(calan&&x.contains(calan.el))dur();x.className='u3d'}},3200)}).catch(()=>{})}
  function sar(ad,fn){try{const o=window[ad];if(typeof o!=='function'||o.__f3d)return;const y=function(){const r=o.apply(this,arguments);try{fn.apply(this,arguments)}catch(e){}return r};y.__f3d=1;/* üst düzey function bildirimleri window'da: global ad üzerinden çağrılar sarılı hâli kullanır */window[ad]=y}catch(e){}}
  sar('roundWin',()=>olay('dogru'));
  /* yanlış dokunuş: oyunlar SFX.no çalar (nope const olduğu için sarılamaz) */if(typeof SFX!=='undefined'&&typeof SFX.no==='function'&&!SFX.no.__f3d){const o=SFX.no;SFX.no=function(){const r=o.apply(this,arguments);try{olay('yanlis')}catch(e){}return r};SFX.no.__f3d=1}
  sar('openTale',(id,mode)=>{if(mode==='listen')olay('dinle')});
  SHOW_HOOKS.push(id=>{if(id==='stop')setTimeout(()=>olay('uyku'),600);if(id==='who')olay('cikis');if(id!=='journey'){/* ekran değişince oynayan video durur */if(calan&&!($a('u3d')&&$a('u3d').contains(calan.el)))dur()}});
  // ---------- kasaba haritası ----------
  const HEDEF={'firin-ayi':()=>at7('firin'),'terzi-tavsan':()=>gitF('openTailor','tailor'),'garaj-tilki':()=>gitF('openGarage','garage'),'kutuphane-baykus':()=>at7('kitap'),
    'agac-ev':()=>{show('kesif');setTimeout(()=>{try{BDS_KESIF_API.open('agacev')}catch(e){}},60)},'tiyatro':()=>show('kukla')};
  function at7(k){/* kasaba-raf.js ile aynı yol: önce ekran, menü çizildikten sonra oda */try{show('at7')}catch(e){return}const go=()=>{try{if(window.BDS_AT7&&scr==='at7')BDS_AT7.open(k)}catch(e){}};setTimeout(()=>{(window.BDS_AT8?BDS_AT8.load():Promise.resolve()).then(()=>setTimeout(go,60)).catch(go)},250)}
  function gitF(fn,scr){try{if(typeof window[fn]==='function')return window[fn]()}catch(e){}show(scr)}
  const hedefVar=id=>{if(id==='tiyatro')return !!$a('kukla');if(id==='agac-ev')return typeof KESIF!=='undefined'&&KESIF.some(c=>c.id==='agacev');return true};
  /* Sprint 44: etiket çakışması: Terzi kısa ad, Garaj'ın etiketi binanın üstünde (Terzi ile Garaj resimde yan yana) */
  const K3_KISA={'terzi-tavsan':'Terzi'},K3_UST={'garaj-tilki':1};
  function kasaba(){const j=$a('journey');if(!j||!M)return;let c=$a('k3d');const s=sahne('masal-kasabasi');if(!s){if(c)c.remove();return}
    if(!c){const at=$a('wMap');/* 2026-12-29 (Stitch düzeni): 3D kasaba serüven haritasının üstünde */(at||j.lastElementChild).insertAdjacentHTML(at?'beforebegin':'afterend','<section class="k3d-w" id="k3d" aria-label="Masal Kasabası"></section>');c=$a('k3d')}
    if(c.dataset.ok&&c.dataset.genc===(genc()?'1':'0'))return;c.dataset.ok=1;
    const alan=M.kasabaDokunmaAlanlari.filter(a=>sahne(a.sahne)&&HEDEF[a.sahne]&&hedefVar(a.sahne));
    const y=genc();c.dataset.genc=y?1:0;
    /* 3–4 yaş: binalar resmin üstünde birbirine yakın (56–95 px); dokunma hedefi ≥ 96 px kuralı için resmin altında resimli büyük bina düğmeleri */
    c.innerHTML=`<h3 class="k3d-h"><span aria-hidden="true">🏡</span> Masal Kasabası <small lang="en">Story Town</small></h3>
      <div class="k3d"><img src="${KOK+s.resim}" alt="Masal Kasabası" decoding="async">${y?'':alan.map(a=>{const z=sahne(a.sahne);
        return `<button type="button" class="k3d-b${K3_UST[a.sahne]?' ust':''}" data-k3d="${esc_(a.sahne)}" style="left:${a.x+a.w/2}%;top:${a.y+a.h/2}%;width:max(56px,${a.w}%);height:max(56px,${a.h}%)" aria-label="${esc_(z.tr)}"><span class="k3d-l">${esc_(K3_KISA[a.sahne]||z.tr)}</span></button>`}).join('')}</div>
      ${y?`<div class="k3d-t">${alan.map(a=>{const z=sahne(a.sahne);return `<button type="button" class="k3d-tb" data-k3d="${esc_(a.sahne)}" aria-label="${esc_(z.tr)}"><img src="${KOK+z.resim}" alt="" loading="lazy" decoding="async"><span class="qtx">${esc_(z.tr)}</span></button>`}).join('')}</div>`:''}
      <h3 class="k3d-h"><span aria-hidden="true">✨</span> Kasaba dostları <small>Dokun, canlansın</small></h3>
      <div class="c3d-l">${M.karakterler.map(k=>kartHtml(k.id)).join('')}</div>`}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-k3d]');if(!b)return;const z=sahne(b.dataset.k3d);try{SFX.tap();if(z)guide(z.en,z.tr)}catch(q){}
    dur();const f=HEDEF[b.dataset.k3d];if(f)setTimeout(f,200)});
  // ---------- mekân sahneleri ----------
  const genc=()=>{try{return (typeof age==='function'?age():5)<=4}catch(e){return false}};
  const MEKAN={tailor:['terzi-tavsan','terzi-tavsan'],garage:['garaj-tilki','garajci-tilki'],kukla:['tiyatro',null],'at7:firin':['firin-ayi','firinci-ayi','firin'],'at7:kitap':['kutuphane-baykus','kutuphaneci-baykus']};
  function bant(scr,key){const r=$a(scr);if(!r||!M)return;const m=MEKAN[key];let b=r.querySelector(':scope > .s3d');
    if(!m){if(b)b.remove();r.classList.remove('bg3d');r.style.removeProperty('--bg3d');return}const s=sahne(m[0]);if(!s)return;
    if(b&&b.dataset.k===key){if(b!==r.lastElementChild)r.append(b);return}if(b)b.remove();
    /* bant ekranın SONUNDA: oyun alanı (terzi sahnesi, garaj) yerinden oynamaz; sahne zaten ekranın zemini */
    r.insertAdjacentHTML('beforeend',`<div class="s3d" data-k="${esc_(key)}"><img class="s3d-i" src="${KOK+s.resim}" alt="${esc_(s.tr)}" loading="lazy" decoding="async">${m[1]?kartHtml(m[1],'c3d-bant'):''}</div>`);/* .138: sahne resmi gelmezse (çevrimdışı, eksik dosya) bozuk kutu kalmaz: resim kalkar, kartı yoksa bant da */{const bb=r.lastElementChild,ii=bb&&bb.querySelector('.s3d-i');if(ii)ii.onerror=()=>{ii.remove();if(!bb.querySelector('.c3d'))bb.remove()}}/* Sprint 44: karaktersiz zemin varsa sayfa zemini o (fırın) */const zz=m[2]&&M&&(M.zeminler||[]).find(z=>z.id===m[2]);r.classList.add('bg3d');r.style.setProperty('--bg3d',`url("${KOK+(zz?zz.resim:s.resim)}")`)}
  let a7k=null;
  function at7Bant(){const r=$a('at7');if(!r)return;const k=a7k&&MEKAN['at7:'+a7k]?'at7:'+a7k:null;bant('at7',k)}
  if(window.BDS_AT7&&typeof BDS_AT7.open==='function'){const o=BDS_AT7.open;BDS_AT7.open=function(k){a7k=k;const r=o.apply(this,arguments);yukle().then(at7Bant,()=>{});return r};
    const mn=BDS_AT7.menu;if(typeof mn==='function')BDS_AT7.menu=function(){a7k=null;const r=mn.apply(this,arguments);at7Bant();return r}}
  /* menüdeki oda kapısı (data-a7) içeriden açar: dokunuşu yakalayıp hangi oda olduğunu öğren; menü başlığı geri gelince bant kalkar */
  document.addEventListener('click',e=>{const d=e.target.closest&&e.target.closest('#at7 [data-a7]');if(d){a7k=d.dataset.a7;setTimeout(()=>yukle().then(at7Bant,()=>{}),60)}},true);
  {const h=$a('a7H');if(h)new MutationObserver(()=>{if(/Kasaba Atölyeleri/.test(h.textContent)){a7k=null;at7Bant()}else yukle().then(at7Bant,()=>{})}).observe(h,{childList:true,characterData:true,subtree:true})}
  // ---------- masallar, Keşif odaları, uyku ----------
  /* konusu uyan yerler (yalnız bunlar; uymayan masala sahne konmadı) */
  const MASAL={/* Sprint 40: "Paylaşan Umi" metni kanguru Umi'ye uyarlandı */bobo:'orman-piknigi',duvar:'gokkusagi-koprusu',b3:'oyuncak-tren',b7:'yagmurlu-gun',b11:'ciftlik',b12:'yildiz-tepesi',b15:'kar-koyu',b21:'senlik',turn:'oyun-parki'};
  const ODA={agacev:'agac-ev',denizalti:'okyanus',uzay:'uzay',senlik:'senlik',orkestra:'muzik-odasi',meslek:'mutfak',ekspres:'oyuncak-tren',gozlem:'orman-kampi',doga:'cicek-bahcesi',esnaf:'pazar',liman:'plaj',balon:'sicak-balon'};
  const UYKU='uyku-bahcesi';
  /* Flow sürüm 8: boyarken karaktersiz zemin (manifest zeminler[].masallar), çizim 3D karakterlerin üstüne binmesin; karakterli sahne masal bitince ödül */
  const zemin=id=>M&&(M.zeminler||[]).find(z=>(z.masallar||[]).includes(id));
  function masalBg(){try{if(!tl||!tl.t||!$a('tlMain'))return;const k=MASAL[tl.t.id],z=zemin(tl.t.id);const s=z||(k&&sahne(k)),st=$a('tlStage');if(!s||!st)return;
    const eski=st.querySelector(':scope > svg.tbg, :scope > img.tbg');const y=`<img class="tbg t3d${z?' zemin':''}" src="${KOK+s.resim}" alt="" decoding="async">`;if(eski)eski.outerHTML=y;else st.insertAdjacentHTML('afterbegin',y)}catch(e){}}
  if(typeof taleScene==='function'){const o=taleScene;taleScene=function(){const r=o.apply(this,arguments);if(tl&&tl.t&&MASAL[tl.t.id])yukle().then(masalBg,()=>{});return r}}
  function odaPencere(){const r=$a('ksRoom');if(!r||r.hidden||!M)return;const k=(M.kesifOdalari||ODA)[r.dataset.room]||ODA[r.dataset.room],s=k&&sahne(k);const w=r.querySelector('.ks-scene .ks-win');if(!s||!w||w.querySelector('.ks3d'))return;
    w.innerHTML=`<img class="ks3d" src="${KOK+s.resim}" alt="${esc_(s.tr)}" decoding="async">`}
  {const r=$a('ksRoom'),b=$a('ksBody');if(b)new MutationObserver(()=>{yukle().then(odaPencere,()=>{})}).observe(b,{childList:true})}
  /* Keşif kapıları: simge yerine odanın resmi (kapi/, 480×270); resim yoksa simge kalır. Yeni dünyalardan biri günün odası olarak büyük */
  function kapilar(){const w=$a('ksDoorsW');if(!w||!M)return;const K=M.kesifKapi||[];
    w.querySelectorAll('.ks-door[data-kscat]').forEach(d=>{const i=d.querySelector('.ks-di');if(!i||!K.includes(d.dataset.kscat)||i.querySelector('.f3k'))return;
      const im=document.createElement('img');im.className='f3k';im.alt='';im.loading='lazy';im.decoding='async';im.src=KOK+'kapi/'+d.dataset.kscat+'.webp';i.append(im);d.classList.add('kapi3')});
    const y=[...w.querySelectorAll('.ks-yeni .ks-door')];if(y.length&&!w.querySelector('.gunun')){const g=y[Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)%y.length];g.classList.add('gunun')}}
  {const w=$a('kesif');if(w)new MutationObserver(()=>{if($a('ksDoorsW'))yukle().then(kapilar,()=>{})}).observe(w,{childList:true,subtree:true})}
  // ---------- Flow 3D kart resimleri (manifest kartlar): oyun, şarkı, atölye, kasaba atölyesi, değer, konu, araç ----------
  const YER=[['games','gm','.gm-i','oyun'],['listen','song','.ic','sarki'],['atelier','at','.ic','atolye'],['at7','a7','.a7-ri','kasaba'],['values','val','.vi','deger'],['home','gr','.gi','grup']];
  const resim=(g,k)=>M&&M.kartlar&&M.kartlar[g]&&M.kartlar[g][k];
  function kartlar(id){for(const [ek,d,ic,g] of YER){if(ek!==id)continue;const r=$a(ek);if(!r)continue;
      r.querySelectorAll(`[data-${d}]`).forEach(b=>{const y=resim(g,b.dataset[d]);if(!y)return;const e=b.querySelector(ic);if(!e||e.querySelector(':scope > .f3k'))return;
        e.classList.add('kr3');const im=document.createElement('img');im.className='f3k';im.alt='';im.loading='lazy';im.decoding='async';im.src=KOK+y;e.append(im)})}
    if(id==='garage')document.querySelectorAll('#garage .ga-pk[data-gav]').forEach(b=>{const y=resim('arac',b.dataset.gav);if(!y||b.querySelector('.ga-3'))return;const im=document.createElement('img');im.className='ga-3';im.alt='';im.decoding='async';
      im.onload=()=>b.classList.add('ga3');im.onerror=()=>im.remove();im.src=KOK+y;b.prepend(im)})}
  {const EK=['games','listen','atelier','at7','values','home','garage'];for(const id of EK){const r=$a(id);let t=0;if(r)new MutationObserver(()=>{if(typeof scr==='undefined'||scr!==id)return;clearTimeout(t);t=setTimeout(()=>yukle().then(()=>kartlar(id),()=>{}),40)}).observe(r,{childList:true,subtree:true})}
    SHOW_HOOKS.push(id=>{if(EK.includes(id))yukle().then(()=>kartlar(id),()=>{});yukle().then(()=>ekran(id),()=>{})})}
  /* kelime resmi: boyanmış çizimin içine <image> (yerleşim değişmez). Boyama sayfası ve çizim listesi çizgi kalır */
  const KES={pk_cat:'cat',pk_elephant:'elephant',pk_butterfly:'butterfly',pk_turtle:'turtle',pk_bird:'bird',pk_fox:'fox',pk_rocket:'rocket',pk_boat:'boat',pk_train:'train',pk_hot_air_balloon:'hotair',pk_submarine:'submarine',pk_sunflower:'sunflower',v2_happy_turtle:'turtle',v2_garden_butterfly:'butterfly',v2_meadow_fox:'fox',v2_hot_air_balloon:'hotair',v2_submarine_explorer:'submarine',v2_star_rocket:'rocket'};/* aynı şeyin ikinci çizimi */
  const kel=(root,p)=>{const y=p.y||resim('kelime',KES[p.id]||p.id);if(!y||!root)return;const s=root.matches&&root.matches('svg')?root:root.querySelector('svg[viewBox="0 0 300 300"]');if(!s||s.querySelector('.kel3')||s.closest('#color,#grid,#gallery,.artwall'))return;
    const i=document.createElementNS('http://www.w3.org/2000/svg','image');i.setAttribute('class','kel3');i.setAttribute('href',KOK+y);i.setAttribute('width',300);i.setAttribute('height',300);i.addEventListener('load',()=>s.classList.add('kl3'));i.addEventListener('error',()=>i.remove());s.append(i);adilSor(s)};
  /* adalet: bir sorunun seçeneklerinden biri bile resimsizse hepsi çizim kalır (yeni resim cevabı ele vermesin) */
  const AD=new Set();let adT=0;const S3='svg[viewBox="0 0 300 300"]';
  function adil(){adT=0;for(const g of AD){if(!g.isConnected)continue;const L=[...g.querySelectorAll(S3)].filter(x=>x.querySelector('.r')||x.querySelector('.kel3'));const k=L.filter(x=>x.querySelector('.kel3')).length;const H=L.map(x=>{const i=x.querySelector('.kel3');return i&&i.getAttribute('href')}),A=L.map(x=>x.dataset.pid),ay=g.matches('#arena,.arena')&&H.some((h,i)=>h&&H.some((q,j)=>j!==i&&q===h&&A[i]!==A[j]));g.classList.toggle('duz3',k>0&&k<L.length||ay)}AD.clear()}
  const adilSor=el=>{const ar=el.closest('#arena,.arena,#foods,.tiles');const b=el.closest('button'),pr=b&&b.parentElement;const g=ar||(pr&&pr.querySelectorAll(':scope>button').length>1&&pr.querySelectorAll(':scope>button').length<=6?pr:null);if(g){AD.add(g);if(!adT){adT=1;Promise.resolve().then(adil)}}};
  {const fn=$a('fun');if(fn)new MutationObserver(()=>{const g=$a('arena');if(g&&g.querySelector('.kel3')){AD.add(g);if(!adT){adT=1;Promise.resolve().then(adil)}}}).observe(fn,{childList:true,subtree:true})}
  /* altı duygu: app.js faceSVG çizer (data-dy), Umi'nin 3D yüzü üstüne konur */
  const DY={happy:'mutlu',sad:'uzgun',angry:'kizgin',scared:'korkmus',surprised:'saskin',sleepy:'uykulu'};
  const OD={gStar:'kolye',gRain:'gokkusagi',gCrown:'tac',gMedal:'madalya',gHeart:'kalp',gRocket:'roket',gTrophy:'kupa'};
  const yz=()=>{try{return guideId()==='babi'?'babi':'umi'}catch(e){return 'umi'}};
  const duygu=r=>r.querySelectorAll('svg[data-dy]').forEach(s=>{const k=s.dataset.dy,y=k==='gCake'?resim('kelime','cake'):OD[k]?resim('odul',OD[k]):resim('yuz',yz()+'_'+k)||resim('duygu',DY[k]);if(y)kel(s,{y})});
  for(const id of ['fun','feel','values','album','spGift']){const r=$a(id);if(r){const f=()=>{if(r.querySelector('svg[data-dy]:not(:has(.kel3))'))yukle().then(()=>duygu(r),()=>{})};new MutationObserver(f).observe(r,{childList:true,subtree:true});f()}}
  /* mini hikâyeler ve küçüklerin adımları: konu resmi */
  const HK={fish:'balik',picnic:'piknik',rainbow:'gokkusagi',shapes:'ev_yap',bayram:'hediye',breakfast:'kahvalti',rainyday:'yagmur',kite:'ucurtma',farm:'ciftlik',bathbed:'banyo'},AK={p1:'renkler',p2:'aile',p3:'hayvanlar',p4:'oyuncaklar',p5:'yiyecekler',p6:'beden',p7:'hava',p8:'giysiler',p9:'sayilar',p10:'sekiller',u4:'sayilar',u5:'renkler',u7:'beden',u10:'hayvanlar'};
  function hikaye(){const r=$a('storyMenu');if(r)r.querySelectorAll('[data-story] > .ic').forEach(e=>{const y=resim('kavram',HK[e.parentNode.dataset.story]);if(!y||e.querySelector(':scope > .f3k'))return;e.classList.add('kr3');const im=document.createElement('img');im.className='f3k';im.alt='';im.loading='lazy';im.decoding='async';im.src=KOK+y;e.append(im)})}
  function adim(){const h=$a('unTitle');if(!h||h.querySelector('.un-3')||typeof LS==='undefined'||!LS||!LS.u)return;const y=resim('kavram',AK[LS.u.id]);if(!y)return;const im=document.createElement('img');im.className='un-3';im.alt='';im.decoding='async';im.onerror=()=>im.remove();im.src=KOK+y;h.prepend(im)}
  {const a=$a('storyMenu'),b=$a('unTitle');if(a)new MutationObserver(()=>yukle().then(hikaye,()=>{})).observe(a,{childList:true});if(b)new MutationObserver(()=>yukle().then(adim,()=>{})).observe(b,{childList:true})}
  /* oyun dünyaları: ilk sahnenin arkasına 3D zemin. Yalnız çizimle aynı sahnede (filter kimliği); akşam, ay pikniği gibi sahneler çizim kalır. Tiyatro (perde) ve tren (ray yolu) bilerek yok */
  const DUNYA={ks_cozy_kitchen:'kitchen',os_coral_reef:'ocean',ss_star_meadow:'space',fs_morning_barn:'farm',sbeach_sunny_sand_bay:'beach',swinter_snowy_cabin_meadow:'winter',p39_scene_table:'crafts',sscience_glass_greenhouse:'science',stoyshop_wooden_toyshop_window:'zeminler/oyuncak-atolyesi.webp',cs_day_meadow:'band',scamp_pine_clearing:'camp',spark_treehouse_park:'park',sroutine_bubble_bath:'zeminler/banyo.webp'};
  function dunya(r){r.querySelectorAll('.jb-stage:not([data-f3])').forEach(st=>{st.dataset.f3='1';const sv=st.querySelector(':scope > svg'),f=sv&&sv.querySelector('filter[id$="_paper"]'),k=f&&DUNYA[f.id.slice(0,-6)],y=k&&(k.includes('/')?k:resim('oyunzemin',k));
      if(y){const im=document.createElement('img');im.className='dn3';im.alt='';im.decoding='async';im.onerror=()=>im.remove();im.src=KOK+y;sv.after(im)}});
    if(typeof umi3dOk==='function'&&umi3dOk(''))r.querySelectorAll('.jb-ch[data-jbch="bobo"]:not([data-f3])').forEach(b=>{b.dataset.f3='1';/* meslek kostümlü Umi çizim kalır */if(!(b.getAttribute('aria-label')||'').startsWith(guideName()+':'))return;const im=document.createElement('img');im.className='um3';im.alt='';im.decoding='async';im.onload=()=>b.classList.add('um3-v');im.onerror=()=>im.remove();im.src=UMI3D[typeof guideId==='function'&&guideId()==='babi'?'babi':'umi'];b.append(im)})}
  for(const id of ['wdBody','jbBody']){const r=$a(id);if(r)new MutationObserver(()=>{if(r.querySelector('.jb-stage:not([data-f3])'))yukle().then(()=>dunya(r),()=>{})}).observe(r,{childList:true,subtree:true})}
  window.BDS_KEL3=(root,p)=>{if(M)kel(root,p);else yukle().then(()=>kel(root,p),()=>{})};
  /* dikey ekran zemini (telefon): ortası boş resim; kartlar üstünde. Geniş ekranda düz renk kalır */
  const EKR={fun:'games',world:'games',feel:'values',calm:'values',story:'tales',unit:'listen',tema:'home',at7:'workshop',journey:'path',garage:'workshop',tailor:'workshop',kukla:'kahraman',pix:'num',dots:'num',guess:'draw',tell:'draw',mtrace:'draw',dstory:'mystory',move:'song',tale:'tales',value:'values',kraf:'kraf'};// kendi resmi olmayan ekran yakınının zeminini kullanır
  function ekran(id){let z=$a('zemin3');const y=resim('ekran',EKR[id]||id);if(!y||(typeof scr!=='undefined'&&scr!==id)){if(!y&&z)z.hidden=true;return}
    if(!z){document.body.insertAdjacentHTML('afterbegin','<div id="zemin3" aria-hidden="true"></div>');z=$a('zemin3')}z.hidden=false;const u=`url("${KOK+y}")`;if(z.dataset.y!==y){z.dataset.y=y;z.style.backgroundImage=u}}
  // ---------- masal kapakları (manifest masalKapaklari; yoksa masalın sahnesi, o da yoksa eski çizim kalır) ----------
  const kapak=id=>{if(!M||!id)return null;const k=(M.masalKapaklari||{})[id];if(k)return k;const s=MASAL[id]&&sahne(MASAL[id]);return s?s.resim:null};
  function kapakKoy(el,id,cls){const k=kapak(id);if(!k||!el||el.querySelector(':scope > img.mk3d'))return;el.classList.add('mk3d-v');if(cls)el.classList.add(cls);
    /* eski çizim silinmez, gizlenir: resim gelmezse (çevrimdışı, görülmemiş) çizim geri döner */
    const im=document.createElement('img');im.className='mk3d';im.alt='';im.loading='lazy';im.decoding='async';im.onerror=()=>{im.remove();el.classList.remove('mk3d-v')};im.src=KOK+k;el.prepend(im)}
  function kapaklar(){const r=$a('tales');if(!r||!M)return;
    r.querySelectorAll('[data-pj] > .pj-cv').forEach(e=>kapakKoy(e,e.parentNode.dataset.pj));
    r.querySelectorAll('[data-pt-tale] > .pt-ic').forEach(e=>{if(!kapak(e.parentNode.dataset.ptTale))return;e.parentNode.classList.add('mk3d-k');kapakKoy(e,e.parentNode.dataset.ptTale)});
    r.querySelectorAll('.tp[data-tale] > .tp-c').forEach(e=>kapakKoy(e,e.parentNode.dataset.tale));
    r.querySelectorAll('.th-c[data-tale]').forEach(e=>kapakKoy(e,e.dataset.tale));
    r.querySelectorAll('[data-bo] > .bs-i').forEach(e=>kapakKoy(e,e.parentNode.dataset.bo))}
  /* Umi'nin Büyük Yolculuğu: ana sayfa ve Harita davetinde bölüm kapağı */
  const yolKapak=()=>['boboNew','jrToday'].forEach(id=>{const b=$a(id),e=b&&b.dataset.ep&&b.querySelector('.bn-i');if(e)kapakKoy(e,b.dataset.ep)});
  for(const id of ['boboNew','jrToday']){const b=$a(id);if(b)new MutationObserver(()=>yukle().then(yolKapak,()=>{})).observe(b,{childList:true})}
  /* oyun dünyası, Meslekler, Keşif: buradaki masal kartları da kapağını alır */
  const pjKapak=r=>r.querySelectorAll('[data-pj] > .pj-cv:not(.mk3d-v)').forEach(e=>kapakKoy(e,e.parentNode.dataset.pj));
  for(const id of ['wdBody','jbBody','ksBody']){const r=$a(id);if(r)new MutationObserver(()=>{if(r.querySelector('[data-pj] > .pj-cv:not(.mk3d-v)'))yukle().then(()=>pjKapak(r),()=>{})}).observe(r,{childList:true,subtree:true})}
  {const r=$a('tales');let t=0;if(r)new MutationObserver(()=>{if(typeof scr!=='undefined'&&scr!=='tales')return;clearTimeout(t);t=setTimeout(()=>yukle().then(kapaklar,()=>{}),30)}).observe(r,{childList:true,subtree:true})}
  /* masal sonu ödülü: karakterli sahne (ya da kapak) tam açılır */
  function masalOdul(){try{const q=$a('tlQ');if(!q||!tl||!tl.t||!q.querySelector('.moral')||q.querySelector('.mo3d'))return;const s=MASAL[tl.t.id]&&sahne(MASAL[tl.t.id]),k=s?s.resim:kapak(tl.t.id);if(!k)return;
    q.insertAdjacentHTML('afterbegin',`<img class="mo3d" src="${KOK+k}" alt="" decoding="async">`);const i=q.querySelector('.mo3d');i.onerror=()=>i.remove()}catch(e){}}
  {const q=$a('tlQ');if(q)new MutationObserver(()=>{if(q.querySelector('.moral'))yukle().then(masalOdul,()=>{})}).observe(q,{childList:true})}
  function uyku(){const s=sahne(UYKU),r=$a('stop');if(!s||!r)return;r.classList.add('bg3d','uyku3d');r.style.setProperty('--bg3d',`url("${KOK+s.resim}")`)}
  /* Umi'yi Uyut: tek resimden (umi-uyuyor) üç adım. 0 = pencere köşesi + uyanık Umi · 1 pijama = yakın plan · 2 yorgan = yatak bütün · 3 lamba = oda kararır, Zzz.
     Eski çizim (katman opaklıkları) altta aynen çalışır; resim gelmezse görünen odur. */
  function ritUyku(){const h=$a('ritSv'),s=typeof ritStart==='function'&&ritStart.s;if(!h||!s||!M)return;const z=sahne('umi-uyuyor'),u=kar('umi');if(!z||!u)return;
    let k=h.querySelector(':scope > .rit3');if(!k){h.insertAdjacentHTML('beforeend',`<div class="rit3" hidden aria-hidden="true"><img class="rit3-o" src="${KOK+z.resim}" alt="" decoding="async"><img class="rit3-u" src="${KOK+u.tamBoy}" alt="" decoding="async"><i class="rit3-g"></i><b class="rit3-z">z<i>z</i><i>z</i></b></div>`);k=h.querySelector(':scope > .rit3');
      const o=k.querySelector('.rit3-o'),ok=()=>{k.hidden=false;$a('stopRit').classList.add('r3')};o.onerror=()=>{k.remove();$a('stopRit').classList.remove('r3')};if(o.complete&&o.naturalWidth)ok();else o.onload=ok}
    k.dataset.adim=s.isAllAsleep?3:(s.completedStepIds||[]).length}
  {const r=$a('ritSteps');if(r)new MutationObserver(()=>yukle().then(ritUyku,()=>{})).observe(r,{childList:true})}
  function gece(){const s=sahne('umi-uyuyor'),b=document.querySelector('#night .box');if(!s||!b||b.querySelector('.gece3'))return;b.insertAdjacentHTML('afterbegin',`<img class="gece3" src="${KOK+s.resim}" alt="" decoding="async">`);const i=b.querySelector('.gece3');i.onerror=()=>i.remove()}
  // ---------- karşılama ve ödül: Umi / Babi tam boy (şeffaf) ----------
  function karsila(){const h=document.querySelector('#hubHi .hub-hi');if(!h||h.querySelector('.r3d')||!M)return;const id=(typeof guideId==='function'&&guideId()==='babi')?'babi':'umi',c=kar(id);if(!c||!c.tamBoy)return;
    h.insertAdjacentHTML('afterbegin',`<img class="r3d" src="${KOK+c.tamBoy}" alt="" aria-hidden="true" decoding="async">`)}
  function odul(){const w=document.querySelector('#win .box');if(!w||!M)return;const id=(typeof guideId==='function'&&guideId()==='babi')?'babi':'umi',c=kar(id);if(!c||!c.tamBoy)return;
    let i=w.querySelector('.w3d');if(!i){w.insertAdjacentHTML('afterbegin',`<img class="w3d" src="${KOK+c.tamBoy}" alt="" aria-hidden="true" decoding="async">`);return}if(!i.src.endsWith(c.tamBoy))i.src=KOK+c.tamBoy}
  {const w=$a('win');if(w)new MutationObserver(()=>{if(w.classList.contains('on'))yukle().then(odul,()=>{})}).observe(w,{attributes:true,attributeFilter:['class']})}
  // ---------- ekran kancaları ----------
  SHOW_HOOKS.push(id=>{const f={journey:kasaba,tailor:()=>bant('tailor','tailor'),garage:()=>bant('garage','garage'),kukla:()=>bant('kukla','kukla'),stop:()=>{uyku();ritUyku()},night:gece,tales:kapaklar,hub:()=>setTimeout(karsila,300),kesif:()=>{kapilar();setTimeout(odaPencere,200)}}[id];
    if(f)yukle().then(f,()=>{});if(id==='at7')setTimeout(()=>yukle().then(at7Bant,()=>{}),50)});
  if(typeof scr!=='undefined'&&scr==='stop')yukle().then(()=>{uyku();ritUyku()},()=>{});if(typeof scr!=='undefined'&&scr==='night')yukle().then(gece,()=>{});if(typeof scr!=='undefined'&&scr==='journey')yukle().then(kasaba,()=>{});if(typeof scr!=='undefined'&&scr==='hub')yukle().then(()=>setTimeout(karsila,300),()=>{});
  window.BDS_3D={KOK,yukle,olay,oynat,dur,calan:()=>calan&&{id:calan.el.dataset.c3d,h:calan.h},MASAL,ODA,UYKU,kapak,zemin,HEDEF,MEKAN,kasaba,manifest:()=>M};
})();
