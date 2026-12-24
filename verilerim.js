// verilerim.js — Sprint 6 (ebeveyn, Ayarlar → Veri ve gizlilik): Verilerim kartı.
//  · her profil için özet (eser, kelime, keşif) + yalnız o profili dışa aktarma (profil dosyası başka cihazda yeni profil olarak eklenir)
//  · güvenli geri yükleme: dosya önce denetlenir, içindekiler önizlenir, onaydan sonra yüklenir; bozuk / yabancı dosya reddedilir
//  · Anı kutusu: eserler + öğrenilen kelimeler + günlük tek bir çevrimdışı HTML dosyasında (internet gerekmez)
//  · içerik paketleri: ebeveynin kapattığı paket çocuk ekranından tamamen kalkar (çocuğun eserleri silinmez)
// app.js adlarını doğrudan kullanır (S, DB, P, pid, profiles, byId, gnImg, errL, toast, esc). Veri dışarı gönderilmez; her şey cihazda dosya olarak iner.
(function(){
  if(typeof S==='undefined'||typeof DB==='undefined')return;
  const MAX=60*1024*1024,APP='boya-duy-soyle';
  const PAK=[['kesif','Keşif Merkezi','Kategoriler ve keşif kartları'],['kukla','Kukla Tiyatrosu','Kukla seçimi, sahne, gölge'],['kahraman','Kahramanım ve Sahne','Kendi kahramanı, drama, Çiz bakalım'],['tema','Haftanın teması','Okyanus / Dinozor haftası'],['at7','Kasaba Atölyeleri','Fırın, Veteriner, Mevsimler, Yarışma, Geri Dönüşüm, Trafik, Mühendis, Doktor, Sağlıklı Gün']];
  const off=()=>S.get('pakOff',[]);
  function applyPak(){const o=off();PAK.forEach(([k])=>document.documentElement.classList.toggle('pk-off-'+k,o.includes(k)))}
  applyPak();
  // ---------- yardımcılar ----------
  const dl=(name,txt,type)=>{const u=URL.createObjectURL(new Blob([txt],{type}));const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)};
  const ymd=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
  const slug=s=>String(s||'cocuk').toLocaleLowerCase('tr').replace(/[^a-z0-9ğüşıöç]+/g,'-').replace(/^-|-$/g,'')||'cocuk';
  const pdata=id=>id===pid&&P?P:S.get('p_'+id,null);
  const gal=id=>S.get('g_'+id,[]);
  function stat(id){const p=pdata(id)||{};return {art:gal(id).length,words:(p.learned||[]).length,kesif:Object.keys(p.kesif||{}).length}}
  async function imgs(id){const o={};try{const ks=(await DB.keys())||[];for(const k of ks)if(typeof k==='string'&&k.startsWith('gi|'+id+'|')){const v=await DB.get(k);if(typeof v==='string')o[k.split('|')[2]]=v}}catch(e){}return o}
  // ---------- kart ----------
  function render(){const at=document.getElementById('sBak');const card=at&&at.closest('.card');if(!card||!Array.isArray(profiles))return;let el=document.getElementById('vrCard');
    if(!el){card.insertAdjacentHTML('afterend','<div class="card vr-card" id="vrCard"></div>');el=document.getElementById('vrCard')}
    const e=errL(),o=off();
    el.innerHTML=`<h3>Verilerim</h3><p class="small" style="margin:0 0 8px">Her şey bu cihazda durur; aşağıdaki dosyalar yalnız sizin bilgisayarınıza / telefonunuza iner.</p>
      <div class="vr-list">${profiles.map(x=>{const s=stat(x.id);return `<div class="vr-p"><span><b>${esc(x.name)}</b><small>${s.art} eser · ${s.words} kelime · ${s.kesif} keşif</small></span>
        <span class="vr-bt"><button class="btn sm" data-vrexp="${esc(x.id)}">Profili dışa aktar</button><button class="btn sm" data-vrani="${esc(x.id)}">Anı kutusu</button></span></div>`}).join('')}</div>
      <div class="vr-prev" id="vrPrev" hidden></div>
      <h4 class="vr-h">İçerik paketleri</h4><p class="small" style="margin:0 0 6px">Kapattığınız bölüm çocuğun ekranından tamamen kalkar; yaptığı eserler silinmez.</p>
      <div class="vr-pak">${PAK.map(([k,t,d])=>`<label class="vr-pk"><input type="checkbox" data-vrpak="${k}" ${o.includes(k)?'':'checked'}><span><b>${t}</b><small>${d}</small></span></label>`).join('')}</div>
      <h4 class="vr-h">Çevrimdışı ve hız</h4><div class="vr-off" id="vrSag"><p class="small" style="margin:0">Cihaz bilgisi hesaplanıyor…</p></div><div class="vr-off" id="vrOff"><p class="small" style="margin:0">Denetleniyor…</p></div>
      <label class="vr-pk"><input type="checkbox" id="vrHafif" ${S.get('hafif',0)===1||localStorage.getItem('bds_hafif')==='1'?'checked':''}><span><b>Hafif mod</b><small>Eski telefonlar için: süs animasyonları ve gölgeler kapanır, oyunlar aynen kalır.${localStorage.getItem('bds_yavas')==='1'&&localStorage.getItem('bds_hafif')!=='1'?' <b>Bu telefon yavaş görünüyor; açmanızı öneririz.</b>':''}</small></span></label>
      <p class="small" style="margin:10px 0 0">Teknik hata kaydı: <b>${e.length}</b> kayıt (en çok 50, sürüm ve ekran adıyla; Hakkında bölümünden kopyalanabilir).</p>`}
  // ---------- dışa aktarma ----------
  async function exportProf(id){const x=profiles.find(q=>q.id===id);if(!x)return;const data={profile:x,p:pdata(id),g:gal(id),img:await imgs(id)};
    dl(`boya-duy-soyle-${slug(x.name)}-${ymd()}.json`,JSON.stringify({app:APP,v:2,kind:'profil',at:new Date().toISOString(),data}),'application/json');toast('Profil dosyası indirildi')}
  // ---------- anı kutusu (çevrimdışı HTML) ----------
  async function memoryBox(id){const x=profiles.find(q=>q.id===id);if(!x)return;const p=pdata(id)||{},g=gal(id).slice(0,60),im=await imgs(id);
    const W=(p.learned||[]).map(w=>{const q=typeof byId==='function'&&byId(w);return q?[q.en||q.id,q.tr||'']:[w,'']}).slice(0,200);
    const H=(p.heroLog||[]).slice(0,30);const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const arts=[];for(const a of g){const src=im[a.t]||a.img;if(src&&/^data:image\//.test(src))arts.push(`<figure><img alt="" src="${E(src)}"><figcaption>${E(a.d||'')}${a.w?' · '+E(a.w):''}</figcaption></figure>`)}
    const html=`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${E(x.name)} · Anı kutusu</title>
<style>body{font-family:system-ui,sans-serif;margin:0;background:#FFF9EC;color:#1d2a6b}header{background:#BFE3F5;padding:24px;text-align:center;border-bottom:4px solid #2B2A4C}h1{margin:0}main{max-width:960px;margin:auto;padding:16px}
section{background:#fffdf8;border:3px solid #2B2A4C;border-radius:20px;padding:14px;margin:14px 0}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px}figure{margin:0;background:#fff;border:2px solid #CFCFD8;border-radius:14px;padding:6px}
img{width:100%;height:auto;display:block;border-radius:10px}figcaption{font-size:13px;text-align:center;margin-top:4px}ul{columns:3 160px;padding-left:18px}li{margin:2px 0}small{color:#4b4a68}</style></head>
<body><header><h1>${E(x.name)} · Anı kutusu</h1><small>Boya · Duy · Söyle · ${E(new Date().toLocaleDateString('tr-TR'))}</small></header><main>
<section><h2>Eserler (${arts.length})</h2>${arts.length?`<div class="g">${arts.join('')}</div>`:'<p>Henüz kayıtlı eser yok.</p>'}</section>
<section><h2>Öğrenilen kelimeler (${W.length})</h2>${W.length?`<ul>${W.map(([en,tr])=>`<li><b lang="en">${E(en)}</b>${tr?' · '+E(tr):''}</li>`).join('')}</ul>`:'<p>Henüz kelime yok.</p>'}</section>
${H.length?`<section><h2>Günlük</h2><ul>${H.map(h=>`<li>${E(h.d||'')} · ${E(h.tr||'')}</li>`).join('')}</ul></section>`:''}
<p><small>Bu dosya internet olmadan açılır; hiçbir yere bağlanmaz.</small></p></main></body></html>`;
    dl(`ani-kutusu-${slug(x.name)}-${ymd()}.html`,html,'text/html');toast('Anı kutusu indirildi')}
  // ---------- güvenli geri yükleme ----------
  let pend=null;
  function check(j){if(!j||j.app!==APP||!j.data||typeof j.data!=='object')return 'Bu dosya bir Boya Duy Söyle yedeği değil.';
    if(j.kind==='profil'){const d=j.data;if(!d.profile||typeof d.profile.name!=='string'||!d.p||typeof d.p!=='object'||!Array.isArray(d.p.learned||[]))return 'Profil dosyası eksik ya da bozuk.';return ''}
    const ks=Object.keys(j.data);if(!ks.length||ks.some(k=>!/^bds_/.test(k)||typeof j.data[k]!=='string'))return 'Yedek dosyasında beklenmeyen bilgi var.';
    let pr;try{pr=JSON.parse(j.data.bds_profiles)}catch(e){return 'Yedekte profil listesi okunamadı.'}if(!Array.isArray(pr)||!pr.length||pr.some(x=>!x||typeof x.id!=='string'||!/^[\w-]{1,40}$/.test(x.id)))return 'Yedekteki profil listesi bozuk.';
    for(const x of pr){const v=j.data['bds_p_'+x.id];if(v){try{JSON.parse(v)}catch(e){return 'Yedekteki "'+x.name+'" profili bozuk.'}}}return ''}
  function summary(j){if(j.kind==='profil'){const d=j.data;return [`<b>${esc(d.profile.name)}</b> profili (${(d.g||[]).length} eser, ${(d.p.learned||[]).length} kelime)`,'Yeni profil olarak eklenir; bu cihazdaki profiller değişmez.']}
    const pr=JSON.parse(j.data.bds_profiles);return [pr.map(x=>{let p={};try{p=JSON.parse(j.data['bds_p_'+x.id]||'{}')}catch(e){}let g=[];try{g=JSON.parse(j.data['bds_g_'+x.id]||'[]')}catch(e){}return `<b>${esc(x.name||'?')}</b> (${g.length} eser, ${(p.learned||[]).length} kelime)`}).join('<br>'),'Bu cihazdaki profiller ve ilerleme yedektekiyle <b>değiştirilir</b>.']}
  async function pickFile(f){const box=document.getElementById('vrPrev');if(!box)return;try{window.BDS_AYAR&&BDS_AYAR.ac('sg-data')}catch(e){}box.hidden=false;pend=null;
    const bad=m=>{box.innerHTML=`<p class="vr-bad">⚠️ ${esc(m)} Hiçbir şey değiştirilmedi.</p><button class="btn sm" data-vrno>Tamam</button>`};
    if(f.size>MAX)return bad('Dosya çok büyük.');let j;try{j=JSON.parse(await f.text())}catch(e){return bad('Dosya okunamadı.')}
    const m=check(j);if(m)return bad(m);pend=j;const [a,b]=summary(j);
    box.innerHTML=`<p style="margin:0 0 6px"><b>Yedek önizlemesi</b> · ${esc(j.at?new Date(j.at).toLocaleDateString('tr-TR'):'tarih yok')}</p><p class="small" style="margin:0 0 6px">${a}</p><p class="small" style="margin:0 0 8px">${b}</p>
      <div class="tools" style="justify-content:flex-start;margin:0"><button class="btn sm" data-vrok>Yükle</button><button class="btn sm" data-vrno>Vazgeç</button></div>`;
    box.scrollIntoView&&box.scrollIntoView({block:'nearest'})}
  async function apply(){const j=pend;pend=null;if(!j)return;
    if(j.kind==='profil'){const d=j.data,id='p'+Date.now().toString(36);const pr=Object.assign({},d.profile,{id});profiles.push(pr);S.set('profiles',profiles);S.set('p_'+id,d.p);S.set('g_'+id,(d.g||[]).filter(x=>x&&typeof x==='object'));
      for(const [t,v] of Object.entries(d.img||{}))if(/^\d+$/.test(t)&&typeof v==='string'&&/^data:image\//.test(v)){try{await DB.put('gi|'+id+'|'+t,v)}catch(e){}}toast('Profil eklendi');setTimeout(()=>location.reload(),700);return}
    const ks=Object.keys(j.data).filter(k=>!BAK_SKIP.test(k));
    for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(/^bds_(p_|g_|profiles|pid)/.test(k))localStorage.removeItem(k)}
    for(const k of ks){if(k.startsWith('bds_DB_')){try{await DB.put(k.slice(7),j.data[k])}catch(e){}}else localStorage.setItem(k,j.data[k])}toast('Yedek yüklendi');setTimeout(()=>location.reload(),700)}
  const rf=document.getElementById('sResF');if(rf)rf.onchange=()=>{const f=rf.files[0];rf.value='';if(f)pickFile(f)};
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest||!t.closest('#settings'))return;
    const x=t.closest('[data-vrexp]');if(x)return exportProf(x.dataset.vrexp);const a=t.closest('[data-vrani]');if(a)return memoryBox(a.dataset.vrani);
    if(t.closest('[data-vrok]'))return apply();if(t.closest('[data-vrno]')){pend=null;const b=document.getElementById('vrPrev');b.hidden=true;b.innerHTML=''}});
  document.addEventListener('change',e=>{const c=e.target.closest&&e.target.closest('[data-vrpak]');if(!c)return;const o=off().filter(k=>k!==c.dataset.vrpak);if(!c.checked)o.push(c.dataset.vrpak);S.set('pakOff',o);applyPak()});
  SHOW_HOOKS.push(id=>{if(id==='settings')render();const o=off();if((id==='kesif'&&o.includes('kesif'))||(id==='kukla'&&o.includes('kukla'))||(id==='kahraman'&&o.includes('kahraman'))||(id==='tema'&&o.includes('tema'))||(id==='at7'&&o.includes('at7')))setTimeout(()=>show('hub'),0)});
  // ---------- öneri A: çevrimdışı hazır mı? (önbellekte kaç dosya var; "Hepsini şimdi indir") ----------
  async function offList(){try{const t=await (await fetch('sw.js',{cache:'no-store'})).text();const m=t.match(/CORE\s*=\s*\[([\s\S]*?)\]/);if(!m)return [];return [...m[1].matchAll(/["']([^"']+)["']/g)].map(x=>x[1]).filter(u=>u!=='./')}catch(e){return []}}
  async function offState(){if(!('caches' in window))return {ok:0,n:0,na:1};const L=await offList();if(!L.length)return {ok:0,n:0,na:1};let ok=0;
    for(const u of L){try{if(await caches.match(u))ok++}catch(e){}}return {ok,n:L.length,L}}
  async function offRender(){const el=document.getElementById('vrOff');if(!el)return;const st=await offState();if(!document.getElementById('vrOff'))return;
    if(st.na){el.innerHTML='<p class="small" style="margin:0">Bu tarayıcı çevrimdışı önbelleği desteklemiyor.</p>';return}
    const full=st.ok>=st.n;el.innerHTML=`<p class="small" style="margin:0 0 6px">${full?'✅ <b>Çevrimdışı hazır</b>: her şey bu telefonda, internet olmadan da çalışır.':`⏳ ${st.ok} / ${st.n} dosya bu telefonda. Yolculuktan önce hepsini indirebilirsiniz.`}</p>${full?'':'<button class="btn sm" id="vrOffGo">Hepsini şimdi indir</button>'}`}
  async function offDownload(){const el=document.getElementById('vrOff');const st=await offState();if(st.na)return;const ks=(await caches.keys()).filter(k=>/^bds/.test(k)).sort();const c=await caches.open(ks[ks.length-1]||'bds');const miss=[];for(const u of st.L){try{if(!(await caches.match(u)))miss.push(u)}catch(e){}}
    let i=0;for(const u of miss){try{const r=await fetch(u,{cache:'reload'});if(r.ok)await c.put(u,r)}catch(e){}i++;if(el&&i%5===0)el.innerHTML=`<p class="small" style="margin:0">İndiriliyor… ${st.ok+i} / ${st.n}</p>`}
    toast('İndirme bitti');offRender()}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#vrOffGo'))offDownload()});
  // öneri B: cihaz sağlık kartı (kaplanan yer, boş yer, son açılış süreleri; yalnız telefonda hesaplanır)
  const MB=n=>n>=1048576?(n/1048576).toFixed(n>=104857600?0:1)+' MB':Math.max(1,Math.round(n/1024))+' KB';
  async function sagRender(){const el=document.getElementById('vrSag');if(!el)return;let u=null,q=null;try{if(navigator.storage&&navigator.storage.estimate){const e=await navigator.storage.estimate();u=e.usage;q=e.quota}}catch(x){}
    let ls=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);ls+=(k.length+(localStorage.getItem(k)||'').length)*2}}catch(x){}
    let A=[];try{A=JSON.parse(localStorage.getItem('bds_acilis')||'[]')}catch(x){}const ort=A.length?A.reduce((a,b)=>a+b,0)/A.length:0;
    const free=u!=null&&q!=null?q-u:null,low=free!=null&&free<50*1048576;if(!document.getElementById('vrSag'))return;
    el.innerHTML=`<p class="small" style="margin:0 0 4px"><b>Cihaz sağlığı</b> (yalnız bu telefonda hesaplanır, hiçbir yere gönderilmez)</p>
      <ul class="vr-sag"><li>Uygulamanın kapladığı yer: <b>${u!=null?MB(u):'bilinmiyor'}</b> (kayıtlar ${MB(ls)})</li>${free!=null?`<li>Kullanılabilir boş yer: <b>${MB(free)}</b></li>`:''}
      ${A.length?`<li>Son açılışlar: ortalama <b>${(ort/1000).toFixed(1)} sn</b> (${A.length} açılış)</li>`:''}</ul>${low?'<p class="vr-bad" style="margin:6px 0 0">⚠️ Telefonda yer azalıyor. Eserler kaybolmasın diye yukarıdan bir yedek alın.</p>':''}`}
  SHOW_HOOKS.push(id=>{if(id==='settings')setTimeout(sagRender,60)});
  document.addEventListener('change',e=>{if(e.target&&e.target.id==='vrHafif'){if(window.BDS_GEC&&BDS_GEC.hafif)BDS_GEC.hafif(e.target.checked);render()}});
  SHOW_HOOKS.push(id=>{if(id==='settings')setTimeout(offRender,50)});
  window.BDS_VERI={check,summary,render,applyPak,exportProf,memoryBox,pickFile,offState,offDownload,sagRender};
})();
