// kayit.js: ebeveyn araçları (Sprint 7). app.js'e yalnız window.BDS_APP köprüsüyle bağlanır (kabuk.js deseni).
//  1) Kayıt Stüdyosu: ailenin kendi sesiyle seslendirme. audio/manifest.json'daki cümleler öncelik sırasıyla (rehber → övgü → uyku → …) gelir;
//     Kaydet → Dinle → Tekrar. Kayıt cihazda (IndexedDB) kalır ve uygulama o cümleyi hemen telefonun sesi yerine bu kayıtla söyler.
//     "Kayıtları indir" hepsini <audio_id>.<dil>.<uzantı> adlarıyla tek .zip yapar; tools/ses-ice-aktar.mjs bunları uygulamaya (herkes için) alır.
//  2) Aile Deneme Kartı: gerçek çocuk denemeleri için yalnız bu cihazda tutulan kullanım özeti (hangi ekranda ne kadar, hangi kapıya hiç gidilmedi).
(function(){'use strict';
const A=window.BDS_APP;if(!A)return;
const $=id=>document.getElementById(id);const esc=A.esc,SFX=A.SFX;
const P=()=>A.P;

// ---------------- 1) Kayıt Stüdyosu ----------------
// öncelik: çocuğun en sık duyduğu sesler önce (rehber, övgü, uyku), sonra kısa cümleler
const GROUPS=[['oncelik','Öncelikli'],['ovgu','Övgüler'],['uyku','Uyku'],['masal','📖 Masal oku'],['tum','Tümü']];
// Sprint 8 · Aile Masal Sesi: bir masalı sayfa sayfa kendi sesinizle okuyun; masal açılınca o sayfalar sizin sesinizle okunur (klasik masallar sayfa metnini sayTr ile okur)
const TALE_L=()=>{try{return (typeof TALES!=='undefined'?TALES:[]).concat(typeof BOBO!=='undefined'?BOBO:[]).filter(t=>t.scenes&&t.scenes.length)}catch(e){return []}};
const RANK=e=>(e.character==='guide'?0:e.tone==='övgü'?1:e.tone==='uykulu'?2:e.character==='mascot'?3:e.character==='bobo'?4:5);
let MAN=null,ST={g:'oncelik',lang:'tr',i:0,rec:null,list:[]};
async function manLoad(){if(MAN)return MAN;try{const r=await fetch('audio/manifest.json',{cache:'force-cache'});MAN=r.ok?await r.json():[]}catch(e){MAN=[]}return MAN}
function listFor(g,lang){if(g==='masal'){const t=TALE_L().find(x=>x.id===ST.tale);if(!t)return [];const byTr=new Map((MAN||[]).filter(e=>e.tr_text).map(e=>[e.tr_text,e.audio_id]));
    return t.scenes.map((sc,i)=>({id:byTr.get(String(sc.n).trim().replace(/\s+/g,' '))||`masal_${t.id}_${i+1}`,lang:'tr',t:sc.n,k:A.vKey('tr',sc.n),ch:'narrator',tone:`${t.title} · ${i+1}. sayfa`,r:0})).filter(x=>x.t)}
  const tx=e=>lang==='en'?e.en_text:e.tr_text;let L=(MAN||[]).filter(e=>tx(e));
  if(g==='ovgu')L=L.filter(e=>e.tone==='övgü');else if(g==='uyku')L=L.filter(e=>e.tone==='uykulu');else if(g==='oncelik')L=L.filter(e=>RANK(e)<=3);
  return L.map(e=>({id:e.audio_id,lang,t:tx(e),k:A.vKey(lang,tx(e)),ch:e.character,tone:e.tone,r:RANK(e)})).sort((a,b)=>a.r-b.r||a.t.length-b.t.length)}
const CH={guide:'Rehber (Umi / Babi)',bobo:'Umi',mascot:'Oyun arkadaşı',narrator:'Anlatıcı'};
function stRender(){const o=$('kayit');if(!o)return;const L=ST.list,done=L.filter(x=>A.vrec.has(x.k)).length,cur=L[ST.i];
  o.innerHTML=`<div class="ky-box"><div class="ky-top"><h2>🎙️ Kayıt Stüdyosu</h2><button class="btn sm" id="kyClose">Kapat</button></div>
    <p class="small">Kendi sesinizle seslendirin. Kayıtlar bu cihazda kalır ve uygulama bu cümleleri hemen sizin sesinizle söyler. Sessiz bir oda, hep aynı mesafe, her cümleye 1 saniye sessizlikle başlayın.</p>
    <div class="seg ky-g" role="group" aria-label="Liste">${GROUPS.map(([k,t])=>`<button data-kyg="${k}"${k===ST.g?' class="on"':''}>${t}</button>`).join('')}</div>
    <div class="seg ky-l" role="group" aria-label="Dil"><button data-kyl="tr"${ST.lang==='tr'?' class="on"':''}>Türkçe</button><button data-kyl="en"${ST.lang==='en'?' class="on"':''}>İngilizce</button></div>
    <p class="ky-prog" id="kyProg"><b>${done}</b> / ${L.length} kayıtlı <span class="ky-bar"><i style="width:${L.length?Math.round(done/L.length*100):0}%"></i></span></p>
    ${ST.g==='masal'?`<div class="ky-tales" role="group" aria-label="Masal seç">${TALE_L().map(t=>`<button class="btn sm${t.id===ST.tale?' on':''}" data-kyt="${esc(t.id)}">${esc(t.title)}</button>`).join('')}</div>${ST.tale?'':'<p>Okumak istediğiniz masalı seçin. Kayıtlar yalnız bu cihazda kalır; masal açılınca sayfalar sizin sesinizle okunur.</p>'}`:''}
    ${cur?`<div class="ky-card${A.vrec.has(cur.k)?' ok':''}"><small>${esc(CH[cur.ch]||cur.ch)} · ${esc(cur.tone||'')} · ${ST.i+1}. cümle</small><p class="ky-t" lang="${cur.lang}">${esc(cur.t)}</p>
      <div class="ky-act"><button class="btn big ky-rec${ST.rec?' on':''}" id="kyRec">${ST.rec?'⏹️ Durdur':'🎙️ Kaydet'}</button><button class="btn" id="kyPlay"${A.vrec.has(cur.k)?'':' disabled'}>▶ Dinle</button><button class="btn" id="kyDel"${A.vrec.has(cur.k)?'':' disabled'}>↺ Sil</button></div>
      <div class="ky-nav"><button class="btn sm" id="kyPrev"${ST.i?'':' disabled'}>◀ Önceki</button><button class="btn sm" id="kyNext">Sonraki ▶</button><button class="btn sm" id="kySkipDone">Kaydedilmemiş ilk cümle</button></div></div>`:'<p>Bu listede cümle yok.</p>'}
    <p class="small" id="kyMsg" aria-live="polite"></p>
    <div class="tools" style="justify-content:flex-start"><button class="btn sm" id="kyZip">⬇️ Kayıtları indir (.zip)</button></div>
    <p class="small">İndirdiğiniz dosyayı geliştirici bilgisayarında <code>node tools/ses-ice-aktar.mjs &lt;klasör&gt;</code> ile uygulamaya ekleyin; böylece sesleriniz herkesin uygulamasında çalar.</p></div>`}
async function stOpen(){let o=$('kayit');if(!o){document.body.insertAdjacentHTML('beforeend','<div id="kayit" class="kayit" role="dialog" aria-modal="true" aria-label="Kayıt Stüdyosu"></div>');o=$('kayit')}
  o.classList.add('on');o.innerHTML='<div class="ky-box"><p>Cümle listesi yükleniyor…</p></div>';await manLoad();ST.list=listFor(ST.g,ST.lang);ST.i=Math.max(0,ST.list.findIndex(x=>!A.vrec.has(x.k)));stRender()}
function stClose(){stStop(true);const o=$('kayit');if(o){o.classList.remove('on');o.innerHTML=''}}
function msg(t){const m=$('kyMsg');if(m)m.textContent=t}
async function stStart(){const cur=ST.list[ST.i];if(!cur||ST.rec)return;let stream;
  try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true,autoGainControl:true}})}catch(e){msg('Mikrofon izni verilmedi ya da bu cihazda mikrofon yok.');return}
  const type=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t))||'';
  let mr;try{mr=new MediaRecorder(stream,type?{mimeType:type}:undefined)}catch(e){stream.getTracks().forEach(t=>t.stop());msg('Bu cihaz ses kaydını desteklemiyor.');return}
  const parts=[];mr.ondataavailable=e=>{if(e.data&&e.data.size)parts.push(e.data)};
  mr.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());const keep=ST.rec&&!ST.rec.cancel;ST.rec=null;if(!keep||!parts.length){stRender();return}
    const bl=new Blob(parts,{type:mr.mimeType||type||'audio/webm'}),ext=/mp4/.test(bl.type)?'m4a':/ogg/.test(bl.type)?'ogg':'webm';
    try{await A.vrec.add(cur.k,{id:cur.id,lang:cur.lang,ext,t:Date.now()},bl);SFX.ok();stRender();msg('Kaydedildi. ▶ Dinle ile kontrol edin.')}catch(e){stRender();msg('Kayıt saklanamadı (depolama dolu olabilir).')}};
  ST.rec={mr,cancel:false};mr.start();SFX.tap();stRender();msg('Kaydediyor… Bitince ⏹️ Durdur.');
  ST.rec.to=setTimeout(()=>stStop(),20000)}
function stStop(cancel){if(!ST.rec)return;clearTimeout(ST.rec.to);ST.rec.cancel=!!cancel;try{ST.rec.mr.state!=='inactive'&&ST.rec.mr.stop()}catch(e){}}
async function stPlay(){const cur=ST.list[ST.i];if(!cur)return;try{const bl=await A.vrec.get(cur.k);if(!bl)return;const u=URL.createObjectURL(bl),a=new Audio(u);a.onended=()=>URL.revokeObjectURL(u);a.play().catch(()=>{})}catch(e){}}
// ---- .zip (sıkıştırmasız, STORE): <audio_id>.<dil>.<uzantı> ----
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0};
function zipStore(files){const enc=new TextEncoder(),parts=[],cen=[];let off=0;
  for(const f of files){const nm=enc.encode(f.name),d=f.data,crc=crc32(d),h=new DataView(new ArrayBuffer(30));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(8,0,true);h.setUint32(14,crc,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,nm.length,true);
    parts.push(new Uint8Array(h.buffer),nm,d);const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint32(16,crc,true);
    c.setUint32(20,d.length,true);c.setUint32(24,d.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);cen.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+d.length}
  const cs=cen.reduce((a,b)=>a+b.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
  return new Blob([...parts,...cen,new Uint8Array(e.buffer)],{type:'application/zip'})}
async function stZip(){const all=A.vrec.all(),ks=Object.keys(all);if(!ks.length){msg('Henüz kayıt yok.');return}msg('Hazırlanıyor…');const files=[];
  for(const k of ks){const m=all[k];try{const bl=await A.vrec.get(k);if(bl)files.push({name:`${m.id}.${m.lang}.${m.ext||'webm'}`,data:new Uint8Array(await bl.arrayBuffer())})}catch(e){}}
  const z=zipStore(files),u=URL.createObjectURL(z),a=document.createElement('a');a.href=u;a.download=`seslendirme-${files.length}.zip`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);
  msg(`${files.length} kayıt indirildi.`);window.__kyZip=files.map(f=>f.name)}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest||!t.closest('#kayit'))return;const b=t.closest('button');if(!b||b.disabled)return;
  if(b.id==='kyClose')return stClose();
  if(b.dataset.kyt){if(ST.rec)return;ST.tale=b.dataset.kyt;ST.list=listFor('masal','tr');ST.i=Math.max(0,ST.list.findIndex(x=>!A.vrec.has(x.k)));SFX.tap();return stRender()}
  if(b.dataset.kyg||b.dataset.kyl){if(ST.rec)return;if(b.dataset.kyg)ST.g=b.dataset.kyg;if(b.dataset.kyl)ST.lang=b.dataset.kyl;ST.list=listFor(ST.g,ST.lang);ST.i=Math.max(0,ST.list.findIndex(x=>!A.vrec.has(x.k)));SFX.tap();return stRender()}
  if(b.id==='kyRec')return ST.rec?stStop():stStart();
  if(b.id==='kyPlay')return stPlay();
  if(b.id==='kyDel'){const cur=ST.list[ST.i];if(cur)A.vrec.del(cur.k).then(stRender);return}
  if(b.id==='kyPrev'&&!ST.rec){ST.i=Math.max(0,ST.i-1);return stRender()}
  if(b.id==='kyNext'&&!ST.rec){ST.i=Math.min(ST.list.length-1,ST.i+1);return stRender()}
  if(b.id==='kySkipDone'&&!ST.rec){const j=ST.list.findIndex(x=>!A.vrec.has(x.k));if(j>=0)ST.i=j;return stRender()}
  if(b.id==='kyZip')return stZip()});

// ---------------- 2) Aile Deneme Kartı: yalnız bu cihazda, ebeveyn panelinde ----------------
// her ekranda geçen süre ve açılış sayısı (bugün ve 7 gün); ana ekran kapılarından hiç açılmayanlar; son oturumun bittiği ekran
const SCR_TR={hub:'Ana ekran',home:'Boya',tales:'Masallar',tale:'Masal',games:'Oyunlar',fun:'Oyun',journey:'Kasaba haritası',atelier:'Atölye',draw:'Çizim',color:'Boyama',listen:'Dinle ve söyle',
  calm:'Sakin köşe',feel:'Duygular',values:'Değerler',album:'Sanat Duvarı',garage:'Garaj',tailor:'Terzi',terra:'Teraryum',world:'Keşif dünyası',stop:'Kapanış',jobs:'Meslekler',pt:'Etkileşimli masal'};
const ADULT=['settings','parent','gate','welcome','wiz','setup','who','report'];
let cur=null;
const dkey=()=>A.dk();
function useLog(){const p=P();if(!p)return null;p.useLog=p.useLog||{};return p.useLog}
function flush(){if(!cur)return;const L=useLog();if(!L){cur=null;return}const ms=Math.min(30*60e3,Date.now()-cur.t);const d=L[cur.d]=L[cur.d]||{};const r=d[cur.s]=d[cur.s]||[0,0];r[1]+=Math.round(ms/1000);
  const ks=Object.keys(L).sort();while(ks.length>14)delete L[ks.shift()];cur=null}
A.hooks.show.push(id=>{flush();const p=P();if(!p||ADULT.includes(id))return;const L=useLog(),d=L[dkey()]=L[dkey()]||{},r=d[id]=d[id]||[0,0];r[0]++;p.useLast=id;cur={s:id,t:Date.now(),d:dkey()};A.save()});
// gizlenince yalnız bellekte toplanır (saklama bir sonraki olağan kayıtta olur; sayfa kapanırken profil verisinin üstüne yazılmaz)
document.addEventListener('visibilitychange',()=>{if(document.hidden){flush()}else if(P()&&!ADULT.includes(A.scr))cur={s:A.scr,t:Date.now(),d:dkey()}});
function week(){const L=useLog()||{},from=Date.now()-7*864e5,o={};for(const [d,v] of Object.entries(L)){const t=new Date(d.replace(/-(\d)(?!\d)/g,'-0$1')).getTime();if(isFinite(t)&&t<from)continue;for(const [s,[n,sec]] of Object.entries(v)){const r=o[s]=o[s]||[0,0];r[0]+=n;r[1]+=sec}}return o}
const fmt=s=>s<60?`${s} sn`:`${Math.round(s/60)} dk`;
function cardHtml(){flush();const W=week(),rows=Object.entries(W).filter(([s])=>SCR_TR[s]).sort((a,b)=>b[1][1]-a[1][1]),p=P()||{};
  const portals={home:'Boya',tales:'Masallar',journey:'Kasaba',atelier:'Atölyeler',listen:'Müzik',calm:'Uyku'},never=Object.keys(portals).filter(s=>!W[s]).map(s=>portals[s]);
  if(!rows.length)return '<h3>Aile Deneme Kartı</h3><p class="small">Çocuğunuz oynadıkça burada son 7 günün kısa özeti çıkar: en çok nerede vakit geçirdi, nereye hiç gitmedi. Bilgi yalnız bu cihazda tutulur, hiçbir yere gönderilmez.</p>';
  return `<h3>Aile Deneme Kartı <small>son 7 gün, yalnız bu cihazda</small></h3>
    <ol class="ad-l">${rows.slice(0,6).map(([s,[n,sec]])=>`<li><b>${esc(SCR_TR[s])}</b><span>${fmt(sec)} · ${n} kez</span></li>`).join('')}</ol>
    ${never.length?`<p class="small">Hiç açılmayan kapılar: <b>${esc(never.join(', '))}</b>. Birlikte bir kez deneyebilirsiniz.</p>`:''}
    ${p.useLast&&SCR_TR[p.useLast]?`<p class="small">Son oturum burada bitti: <b>${esc(SCR_TR[p.useLast])}</b></p>`:''}
    <p class="small">Deneme ailesiyseniz bu kartın ekran görüntüsünü bize iletebilirsiniz; uygulama bu bilgiyi kendisi göndermez.</p>`}
A.hooks.show.push(id=>{if(id!=='parent')return;const pb=$('parent');if(!pb)return;let c=$('pDeneme');
  // panelin en altına: üstteki özet kartları ilk bakışta görünür kalır
  if(!c){pb.insertAdjacentHTML('beforeend','<div class="card" id="pDeneme"></div><div class="card" id="pKayit"><h3>🎙️ Kayıt Stüdyosu</h3><p class="small">Uygulamayı kendi sesinizle seslendirin: en sık duyulan cümleler önce gelir. Kayıtlar bu cihazda kalır, uygulama hemen sizin sesinizle konuşur.</p><div class="tools" style="justify-content:flex-start"><button class="btn sm" id="pKayitGo">Stüdyoyu aç</button></div></div>');c=$('pDeneme')}
  c.innerHTML=cardHtml();const k=$('pKayit');if(k){const n=Object.keys(A.vrec.all()).length;const s=k.querySelector('.ky-n');if(s)s.remove();if(n)k.querySelector('h3').insertAdjacentHTML('beforeend',`<small class="ky-n"> · ${n} kayıt</small>`)}});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#pKayitGo')){SFX.tap();stOpen()}});

// ---------------- 3) Aile Telsizi (Sprint 9): ebeveyn kısa sesli mesaj bırakır; çocuk ana ekranda 💌 zarfa dokununca dinler. Mesaj cihazda kalır. ----------------
let TEL=null;
async function telStart(){if(TEL)return;let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){telMsg('Mikrofon izni verilmedi ya da mikrofon yok.');return}
  const type=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t))||'';
  let mr;try{mr=new MediaRecorder(stream,type?{mimeType:type}:undefined)}catch(e){stream.getTracks().forEach(t=>t.stop());telMsg('Bu cihaz ses kaydını desteklemiyor.');return}
  const parts=[];mr.ondataavailable=e=>{if(e.data&&e.data.size)parts.push(e.data)};
  mr.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());TEL=null;if(!parts.length){telRender();return}const p=P(),k=String(A.dk()+'|'+Date.now());
    try{const old=p.telsiz&&p.telsiz.k;await A.DB.put('tel|'+k,new Blob(parts,{type:mr.mimeType||type||'audio/webm'}));if(old)A.DB.del('tel|'+old).catch(()=>{});p.telsiz={k,t:Date.now()};A.save();SFX.ok();telRender();telMsg('Mesaj hazır! Çocuğunuz ana ekranda 💌 zarfa dokununca dinleyecek.')}catch(e){telRender();telMsg('Mesaj saklanamadı.')}};
  TEL={mr};mr.start();SFX.tap();telRender();telMsg('Kaydediyor… (en çok 30 sn)');TEL.to=setTimeout(()=>telStop(),30000)}
function telStop(){if(!TEL)return;clearTimeout(TEL.to);try{TEL.mr.state!=='inactive'&&TEL.mr.stop()}catch(e){}}
function telMsg(t){const m=$('telMsg');if(m)m.textContent=t}
function telRender(){const c=$('pTelsiz');if(!c)return;const p=P()||{},T=p.telsiz;
  c.innerHTML=`<h3>📻 Aile Telsizi</h3><p class="small">Çocuğunuza kısa bir sesli mesaj bırakın ("Seni seviyorum, akşam görüşürüz!"). Uygulamayı bir sonraki açışında ana ekranda 💌 zarf belirir. Mesaj bu cihazda kalır.</p>
    <div class="tools" style="justify-content:flex-start"><button class="btn sm${TEL?' ky-rec on':''}" id="telRec">${TEL?'⏹️ Durdur':'🎙️ Mesaj kaydet'}</button>${T?`<button class="btn sm" id="telPlay">▶ Dinle</button><button class="btn sm" id="telDel">Sil</button>`:''}</div>
    <p class="small" id="telMsg" aria-live="polite">${T?(T.heard?'Çocuğunuz mesajı dinledi ✓':'Mesaj bekliyor: çocuğunuz henüz dinlemedi.'):''}</p>`}
document.addEventListener('click',async e=>{const t=e.target;if(!t.closest)return;
  if(t.closest('#telRec'))return TEL?telStop():telStart();
  if(t.closest('#telPlay')){const p=P();try{const bl=await A.DB.get('tel|'+p.telsiz.k);if(bl){const u=URL.createObjectURL(bl),a=new Audio(u);a.onended=()=>URL.revokeObjectURL(u);a.play().catch(()=>{})}}catch(x){}return}
  if(t.closest('#telDel')){const p=P();if(p.telsiz){A.DB.del('tel|'+p.telsiz.k).catch(()=>{});delete p.telsiz;A.save();telRender()}return}});

// ---------------- 4) Deneme haftası (Sprint 9): deneme aileleri için 7 gün, günde tek dokunuşluk soru + isteğe bağlı not; "Özeti kopyala" düz metin ----------------
const DN_M=[['😕','Pek değil'],['🙂','İyiydi'],['😍','Çok sevdi']];
function dnRender(){const c=$('pDeneme7');if(!c)return;const p=P()||{},D=p.deneme,today=A.dk();
  if(!D){c.innerHTML='<h3>🧪 Deneme haftası</h3><p class="small">Uygulamayı deneyen bir aileyseniz 7 gün boyunca her gün tek bir soruyu yanıtlayın; sonunda özeti kopyalayıp geliştiriciye iletin. Hiçbir şey otomatik gönderilmez.</p><div class="tools" style="justify-content:flex-start"><button class="btn sm" id="dnStart">Deneme haftasını başlat</button></div>';return}
  const days=Object.keys(D.days||{}),t=D.days[today]||{};
  c.innerHTML=`<h3>🧪 Deneme haftası <small>${Math.min(7,days.length)} / 7 gün</small></h3><p class="small">Bugün çocuğunuz ne kadar keyif aldı?</p>${(()=>{const dd=(p.days||{})[today]||{};return `<p class="small dn-oto" style="margin:0 0 6px">Bugün kendiliğinden kaydedilen: ${Math.round((dd.sec||0)/60)} dk, ${(dd.pics||[]).length} resim, ${dd.tl||0} masal (özete eklenir)</p>`})()}
    <div class="seg dn-m" role="group" aria-label="Bugünün keyfi">${DN_M.map((m,i)=>`<button data-dnm="${i+1}"${t.m===i+1?' class="on" aria-pressed="true"':''}><span aria-hidden="true">${m[0]}</span> ${m[1]}</button>`).join('')}</div>
    <textarea id="dnNot" rows="2" maxlength="300" placeholder="İsteğe bağlı kısa not: ne sevdi, nerede takıldı?">${esc(t.n||'')}</textarea>
    <div class="tools" style="justify-content:flex-start"><button class="btn sm" id="dnSave">Notu kaydet</button><button class="btn sm" id="dnCopy"${days.length?'':' disabled'}>📋 Özeti kopyala</button></div>
    <textarea id="dnOut" rows="6" readonly hidden></textarea><p class="small" id="dnMsg" aria-live="polite"></p>`}
function dnText(){const p=P()||{},D=p.deneme||{days:{}},ks=Object.keys(D.days).sort();flush();const W=week();
  const L=[`Boya · Duy · Söyle deneme özeti (${ks[0]||'-'} → ${ks[ks.length-1]||'-'}), çocuk ${A.age()} yaş`];
  // Sprint 27: her güne uygulamanın kendi kaydından kısa bilgi (süre, boyanan resim, masal); aile bir şey yazmadan dolar, yalnız bu cihazda
  const oto=k=>{const dd=(p.days||{})[k]||{};return `${Math.round((dd.sec||0)/60)} dk, ${(dd.pics||[]).length} resim, ${dd.tl||0} masal`};
  for(const k of ks){const d=D.days[k];L.push(`${k}: ${d.m?DN_M[d.m-1][0]+' '+DN_M[d.m-1][1]:'-'}${d.n?' · '+d.n.replace(/\s+/g,' '):''} · (${oto(k)})`)}
  const top=Object.entries(W).filter(([s])=>SCR_TR[s]).sort((a,b)=>b[1][1]-a[1][1]).slice(0,5).map(([s,[n,sec]])=>`${SCR_TR[s]} ${fmt(sec)}`);
  if(top.length)L.push('En çok vakit: '+top.join(', '));const portals={home:'Boya',tales:'Masallar',journey:'Kasaba',atelier:'Atölyeler',listen:'Müzik',calm:'Uyku'},never=Object.keys(portals).filter(s=>!W[s]).map(s=>portals[s]);
  if(never.length)L.push('Hiç açılmayan: '+never.join(', '));return L.join('\n')}
document.addEventListener('click',async e=>{const t=e.target;if(!t.closest||!t.closest('#pDeneme7'))return;const p=P();if(!p)return;
  if(t.closest('#dnStart')){SFX.tap();p.deneme={start:A.dk(),days:{}};A.save();return dnRender()}
  const m=t.closest('[data-dnm]');if(m){SFX.tap();const d=p.deneme.days[A.dk()]=p.deneme.days[A.dk()]||{};d.m=+m.dataset.dnm;A.save();return dnRender()}
  if(t.closest('#dnSave')){const d=p.deneme.days[A.dk()]=p.deneme.days[A.dk()]||{};d.n=($('dnNot').value||'').slice(0,300);A.save();SFX.ok();dnRender();const g=$('dnMsg');if(g)g.textContent='Kaydedildi.';return}
  if(t.closest('#dnCopy')){const tx=dnText(),o=$('dnOut');o.hidden=false;o.value=tx;let ok=false;try{await navigator.clipboard.writeText(tx);ok=true}catch(x){}o.select();const g=$('dnMsg');if(g)g.textContent=ok?'Özet kopyalandı; mesaj uygulamasına yapıştırabilirsiniz.':'Özeti seçip kopyalayabilirsiniz.'}});
A.hooks.show.push(id=>{if(id!=='parent')return;const pb=$('parent');if(!pb)return;
  if(!$('pTelsiz'))pb.insertAdjacentHTML('beforeend','<div class="card" id="pTelsiz"></div>');if(!$('pDeneme7'))pb.insertAdjacentHTML('beforeend','<div class="card" id="pDeneme7"></div>');telRender();dnRender()});

window.BDS_KAYIT={dnText,telStop,open:stOpen,close:stClose,listFor,get ST(){return ST},zipStore,crc32,week,flush};
})();
