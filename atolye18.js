// atolye18.js — Sprint 18 "Kendi hikâyem" (seçimler: D2 kavanoz · H1 Benim kitaplarım rafı · K1 küçük resimlerle kapı seçimi · A · B).
//  · A Benim Haftam: her hafta Kütüphane'de çocuğun kendi kitabı (o haftanın anıları + boyadığı resimler). Hafta bitince kitap donar, silinmez (P.at18.wb).
//  · S18-3 Bilmece Kavanozu (Hazinem): doğru bilinen her bilmece kavanoza yıldız olur; altında son bilmecelerin resimleri, dokununca Umi söyler.
//  · B Akşam Bilmece Sofrası: Sofra kartında ebeveynin yüksek sesle soracağı bilmece; cevap yalnız ebeveyn tarafında.
//  · S18-4 Ebeveyn 3–4 yaş "Bugün için" kapılarını seçer (P.at7.today), seçilmezse kendiliğinden.
(function(){
  const A7=window.BDS_AT7;if(!A7||typeof P==='undefined')return;const H=A7.h;const $a=id=>document.getElementById(id);
  const st=()=>{if(!P)return {};P.at18=P.at18||{};P.at18.wb=P.at18.wb||{};return P.at18};
  const dayNum=d=>{const [y,m,dd]=String(d).split('-').map(Number);return Math.floor(Date.UTC(y,m-1,dd)/864e5)};
  const wkOf=d=>Math.floor((dayNum(d)+3)/7),curW=()=>wkOf(dk());
  const MON=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  const wLabel=w=>{const t=new Date((w*7-3)*864e5);return `${t.getUTCDate()} ${MON[t.getUTCMonth()]}`};
  // ---------- A · Benim Haftam ----------
  // Sprint 25: Keşif odası oyunları (atolye15 k:'oda'; en = kelime, tr = oda adı, a = PICS kimliği); kitapta en fazla 2 oda sayfası
  const WT={oda:m=>[`You played with the ${m.en} in the discovery rooms.`,`Keşif'te ${m.tr} oyununu oynadın.`],muze:m=>[`You found a ${m.en} in the museum.`,`Müzede bir ${m.tr} buldun.`],kitap:m=>[`You read "${m.en}".`,`"${m.tr}" kitabını okudun.`],
    foto:m=>[`You took a photo of a ${m.en}.`,`Bir ${m.tr} fotoğrafı çektin.`],posta:()=>['You delivered letters.','Mektupları evlerine ulaştırdın.'],
    senlik:()=>['You made a carnival.','Bir şenlik kurdun.'],tamir:m=>[`You fixed a ${m.en}.`,`Bir ${m.tr} tamir ettin.`],
    mektup:m=>[`You sent a letter to ${m.en}.`,`${cap(m.tr)} dostuna mektup gönderdin.`],bilmece:m=>[`You solved a riddle: ${m.en}!`,`Bir bilmece bildin: ${m.tr}!`]};
  function weekBook(w){const pages=[],seen={};
    const mem=((P.at15&&P.at15.wk)||[]).filter(x=>x&&x.d&&wkOf(x.d)===w&&WT[x.k]);
    let odaN=0;mem.forEach(m=>{const key=m.k+'|'+m.en;if(seen[key]||pages.length>=6)return;if(m.k==='oda'){if(odaN>=2)return;odaN++}seen[key]=1;const [t,tr]=WT[m.k](m);pages.push(m.k==='oda'?{pics:[m.a||'star'],t,tr,w:m.en}:m.a?{art:m.a,t,tr,w:m.en}:{pics:['star'],t,tr})});
    const pics=[];Object.keys(P.days||{}).filter(d=>wkOf(d)===w).sort().forEach(d=>((P.days[d]||{}).pics||[]).forEach(id=>{if(!pics.includes(id))pics.push(id)}));
    pics.map(id=>{try{return byId(id)}catch(e){return null}}).filter(p=>p&&p.th!=='numbers'&&p.th!=='letters').slice(-3).forEach(p=>{if(pages.length<8)pages.push({pics:[p.id],t:`You colored a ${p.en}.`,tr:`Bir ${p.tr} boyadın.`})});
    if(pages.length<2)return null;const nm=((typeof prof==='function'&&prof())||{}).name||'';
    const coverPic=(pages.find(p=>p.pics&&p.pics[0]!=='star')||{}).pics,coverArt=(pages.find(p=>p.art)||{}).art;
    return {id:'week_'+w,w,mine:true,title:'My Week',tr:'Benim Haftam',date:wLabel(w),cover:coverPic?coverPic[0]:'star',coverArt:coverPic?null:coverArt||null,
      pages:[{pics:['star'],t:nm?`My week. A book about ${nm}.`:'My week. A book about me.',tr:nm?`Benim haftam. ${nm} hakkında bir kitap.`:'Benim haftam. Benim hakkımda bir kitap.'}].concat(pages,[{pics:['heart'],t:'What a wonderful week!',tr:'Ne güzel bir haftaydı!'}])}}
  const favCover=b=>{const p=b&&b.fav!=null&&b.pages[b.fav];if(!p)return b;if(p.art){b.coverArt=p.art;b.cover='star'}else if(p.pics){b.cover=p.pics[0];b.coverArt=null}return b};
  const GK='bds_giftbook',gL=()=>{try{return JSON.parse(localStorage.getItem(GK)||'[]')}catch(e){return []}};
  function myBooks(){if(!P)return [];const s=st(),w=curW();
    const b=weekBook(w);if(b){const old=s.wb[w];if(old&&old.fav!=null)b.fav=old.fav;s.wb[w]=favCover(b)}
    if(!s.wb[w-1]&&!s.bf){s.bf=1;const p=weekBook(w-1);if(p)s.wb[w-1]=p}// bir kerelik: geçen haftanın kitabı
    const own=Object.keys(s.wb).map(Number).sort((a,b)=>b-a).map(k=>s.wb[k]);
    const gifts=gL().filter(g=>g&&g.to===pid&&g.book).map(g=>Object.assign({},g.book,{gift:true,mine:true,fromName:g.fromName,fromPid:g.from,date:'Kardeşimden · '+g.fromName}));
    return own.concat(gifts)}
  window.BDS_MY_BOOKS=myBooks;
  // ---------- S18-3 Bilmece Kavanozu (D2) ----------
  const solved=()=>((P&&P.at17&&P.at17.qs)||[]);
  function jarSvg(n){const N=Math.min(n,15),stars=[];for(let i=0;i<N;i++){const r=i%3,row=Math.floor(i/3),x=45+r*30+(row%2?8:-4),y=150-row*23;stars.push(`<path transform="translate(${x} ${y}) scale(1.25)" d="M0-12 3.5-4 12-3.6 5.4 2 7.4 10.6 0 6 -7.4 10.6 -5.4 2 -12-3.6 -3.5-4Z" fill="#ffd84d" stroke="#b8860b" stroke-width="2"/>`)}
    return `<svg viewBox="0 0 150 175" aria-hidden="true"><rect x="46" y="6" width="58" height="16" rx="6" fill="#c98a4b" stroke="#1d2a6b" stroke-width="4"/><path d="M40 24h70c0 10 14 14 14 34v94c0 10-8 16-18 16H44c-10 0-18-6-18-16V58c0-20 14-24 14-34Z" fill="#e8f4ff" fill-opacity=".85" stroke="#1d2a6b" stroke-width="5"/>${stars.join('')}<path d="M38 60v80" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/></svg>`}
  let jarT=0;
  async function jar(){const h=$a('hazine');if(!h||h.hidden||!P)return;try{await Promise.all(['BDS_AT14','BDS_AT15','BDS_AT16'].map(n=>window[n]&&window[n].load?window[n].load().catch(()=>{}):null))}catch(e){}
    const hz=$a('hazine');if(!hz)return;let c=$a('hzJar');if(!c){const at=$a('hzRaf');(at||hz.querySelector('.hz-h')).insertAdjacentHTML('afterend','<section class="hz-jar" id="hzJar" aria-label="Bilmece kavanozum"></section>');c=$a('hzJar')}
    const L=solved(),n=L.length,y=young(),A=window.BDS_AT17,last=L.slice(-8).reverse(),full=Math.floor(n/15),s18=st(),fresh=full>(s18.jc||0);if(fresh){s18.jc=full;save()}
    // Sprint 19 (J1): dolu kavanozlar rafta yan yana; yenisi 15'ten sonra baştan dolar
    const shelf=full?`<div class="jar-shelf" role="img" aria-label="Dolu kavanoz: ${full}">${Array.from({length:Math.min(full,8)},(x,i)=>`<span class="jar-mini${fresh&&i===Math.min(full,8)-1?' new':''}">${jarSvg(15)}</span>`).join('')}${!y&&full>8?`<b class="jar-more">+${full-8}</b>`:''}</div>`:'';
    c.innerHTML=`<div class="jar-v">${jarSvg(n%15)}${!y&&n?`<b class="jar-n">${n}</b>`:''}</div><div class="jar-t"><b>Bilmece kavanozum <small lang="en">My riddle jar</small></b>${shelf}
      ${n?`<div class="jar-l">${last.map((x,i)=>`<button class="jar-i" data-jr="${i}" aria-label="${esc(cap(x.tr))}">${A&&A.icoFor?A.icoFor(x):H.art(x.k)}</button>`).join('')}</div>`:'<p class="small">Bilmece bildikçe kavanoz yıldızla dolar.</p>'}</div>`;c._L=last}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const b=t.closest('[data-jr]');if(b){const c=$a('hzJar'),x=c&&c._L&&c._L[+b.dataset.jr];if(x){SFX.tap();guide(cap(x.en)+'!',cap(x.tr)+'!')}return}
    if(t.closest('#albTop [data-at]')){clearTimeout(jarT);jarT=setTimeout(jar,60)}});
  // ---------- B · Akşam Bilmece Sofrası ----------
  const HINT={muze:'Müzede topraktan çıkardın',foto:'Fotoğrafını çektin',tamir:'Onu tamir ettin',senlik:'Şenlik meydanına koydun',posta:'O renk kapıya mektup götürdün',kitap:'Kütüphanede okuduğun kitabın kapağındaydı',boya:'Onu sen boyadın'};
  async function sofraQ(){const el=$a('pSof');if(!el||!P)return;const A=window.BDS_AT17;if(!A)return;
    try{await Promise.all(['BDS_AT14','BDS_AT15','BDS_AT16'].map(n=>window[n]&&window[n].load?window[n].load().catch(()=>{}):null))}catch(e){}
    const today=solved().filter(x=>x.d===dk()),L=A.pool(),day=Math.floor(Date.now()/864e5);const it=today.length?today[today.length-1]:L.length?L[day%L.length]:null;
    let q=$a('pSofQ');if(!it){if(q)q.remove();return}if(!q){el.insertAdjacentHTML('beforeend','<div class="sof-bq" id="pSofQ"></div>');q=$a('pSofQ')}
    q.innerHTML=`<p style="margin:8px 0 4px"><b>🧩 Akşam bilmecesi</b> <small>(yüksek sesle sorun; çocuk ekrana bakmadan cevaplasın)</small></p>
      <p style="margin:0 0 4px">"${esc(HINT[it.src]||'Bugün onu gördün')}. Ne olduğunu hatırlıyor musun? İngilizcesi neydi?"</p>
      <p class="small" style="margin:0">Cevap: <b>${esc(cap(it.tr))}</b> · <b lang="en">${esc(it.en)}</b></p>`}
  try{if(typeof renderSofra==='function'){const o=renderSofra;renderSofra=function(){const r=o.apply(this,arguments);try{sofraQ()}catch(e){}return r}}}catch(e){}
  // ---------- S18-4 · Ebeveyn: 3–4 yaş "Bugün için" kapıları (K1) ----------
  async function kapi(){const pl=$a('pPlan');if(!pl||!P)return;try{await A7.loadAll()}catch(e){}if(!$a('pPlan'))return;let c=$a('pKapi');
    if(!c){const at=$a('pGorev')||pl;at.insertAdjacentHTML('beforebegin','<div class="card" id="pKapi" data-pt="plan"></div>');c=$a('pKapi')}
    const T=A7.st().today||[],L=A7.roomList();
    c.innerHTML=`<h3>3–4 yaş: "Bugün için" kapıları</h3><p class="small" style="margin:0 0 8px">Küçük çocuğunuzun atölyelerde ilk gördüğü 4 kapıyı seçin. Seçmezseniz Umi kendisi önerir.</p>
      <div class="pk-g" role="group" aria-label="Atölye seç (en çok 4)">${L.map(r=>{const on=T.includes(r.k);return `<button class="pk-r${on?' on':''}" data-kapi="${r.k}" aria-pressed="${on}" aria-label="${esc(r.tr)}"><span aria-hidden="true">${H.art(r.i)}</span><small>${esc(r.tr)}</small></button>`}).join('')}</div>
      <p class="small" style="margin:8px 0 0">${T.length?`${T.length}/4 seçili · <button class="btn sm" id="pKapiAuto">Umi seçsin</button>`:'Şu an Umi seçiyor.'}</p>`}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const b=t.closest('[data-kapi]'),au=t.closest('#pKapiAuto');if((b||au)&&!P)return;const s=(b||au)?A7.st():null;
    if(b){const k=b.dataset.kapi,T=s.today=(s.today||[]).slice();const i=T.indexOf(k);if(i>=0)T.splice(i,1);else{if(T.length>=4)T.shift();T.push(k)}save();SFX.tap();kapi();return}
    if(au){delete s.today;save();SFX.tap();kapi()}
    if(t.closest('#pTabs [data-pt="plan"]'))setTimeout(kapi,30)});
  SHOW_HOOKS.push(id=>{if(id==='album')setTimeout(jar,80);if(id==='parent')setTimeout(()=>{kapi();sofraQ()},80)});
  // ---------- S19-1 · Benim Haftam çıktısı (Y1: kitap gibi, her yaprakta 2 sayfa) ----------
  const inner=x=>String(x||'').replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,''),vbOf=x=>(String(x).match(/viewBox="([^"]+)"/)||[,'0 0 300 300'])[1];
  const wrapT=(t,n)=>{const W=String(t).split(' '),L=[];let c='';W.forEach(w=>{if((c+' '+w).trim().length>n){if(c)L.push(c);c=w}else c=(c+' '+w).trim()});if(c)L.push(c);return L.slice(0,3)};
  function pgArt(pg){try{if(pg.art)return H.art(pg.art);const p=byId((pg.pics||[])[0]);return p?svgOf(p):''}catch(e){return ''}}
  function bookSvg(b){const nm=((typeof prof==='function'&&prof())||{}).name||'',PG=b.pages,sheets=Math.ceil(PG.length/2),SH=620,H=120+sheets*SH+60;
    const page=(pg,x,y)=>{const a=pgArt(pg),en=wrapT(pg.t,30),tr=wrapT(pg.tr,34);
      return `<g transform="translate(${x},${y})"><rect width="500" height="580" rx="22" fill="#fff" stroke="#1d2a6b" stroke-width="4"/><svg x="110" y="30" width="280" height="280" viewBox="${vbOf(a)}">${inner(a)}</svg>
        ${en.map((l,i)=>`<text x="250" y="${360+i*34}" text-anchor="middle" font-size="27" font-weight="700" fill="#1d2a6b">${esc(l)}</text>`).join('')}
        ${tr.map((l,i)=>`<text x="250" y="${370+en.length*34+i*30}" text-anchor="middle" font-size="23" fill="#3a3f63">${esc(l)}</text>`).join('')}</g>`};
    const body=[];for(let k=0;k<sheets;k++){const y=120+k*SH;body.push(page(PG[k*2],40,y));if(PG[k*2+1])body.push(page(PG[k*2+1],560,y));body.push(`<text x="550" y="${y+600}" text-anchor="middle" font-size="16" fill="#3a3f63">${k*2+1}${PG[k*2+1]?'–'+(k*2+2):''}</text>`)}
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="${H}" viewBox="0 0 1100 ${H}" font-family="Fredoka, Trebuchet MS, sans-serif"><rect width="1100" height="${H}" fill="#fffdf7"/>
      <text x="40" y="62" font-size="40" font-weight="700" fill="#1d6b3e">Benim Haftam · ${esc(b.date||'')}</text><text x="40" y="98" font-size="20" fill="#3a3f63">${esc(nm?nm+' hakkında bir kitap':'Benim hakkımda bir kitap')} · My Week</text>${body.join('')}
      <text x="40" y="${H-24}" font-size="16" fill="#3a3f63">Yalnız bu telefonda hazırlandı, hiçbir yere gönderilmedi. · Boya Duy Söyle</text></svg>`}
  const loads3=()=>Promise.all(['BDS_AT14','BDS_AT15','BDS_AT16'].map(n=>window[n]&&window[n].load?window[n].load().catch(()=>{}):null)).then(()=>A7.loadAll()).catch(()=>{});
  async function parHafta(){const at=$a('pAy')||$a('pWk');if(!at||!P)return;let c=$a('pHafta');if(!c){at.insertAdjacentHTML('afterend','<div class="card" id="pHafta" data-pt="ozet"></div>');c=$a('pHafta')}
    const L=myBooks().filter(x=>!x.gift),b=L[0],kv=st().kv||{},nk=Object.values(kv).reduce((a,x)=>a+x.length,0),can=typeof canRecord==='function'?canRecord():!!(navigator.mediaDevices&&window.MediaRecorder);
    c.innerHTML=`<h3>Haftanın kitabı: Benim Haftam</h3>${b?`<p class="small" style="margin:0 0 8px">${esc(b.date||'')} haftası · ${b.pages.length} sayfa. Çocuğunuzun bu hafta yaptıklarından kendiliğinden oluşur; Kütüphane'de "Benim kitaplarım" rafındadır.</p>
      <div class="tools" style="justify-content:flex-start"><button class="btn sm" id="phPrint">🖨️ Yazdır</button><button class="btn sm ghost" id="phPng">🖼️ Resim olarak kaydet</button>${L.length>1?`<select id="phBook" aria-label="Kitap seç">${L.map((x,i)=>`<option value="${i}">${esc(x.date||x.tr)}</option>`).join('')}</select>`:''}</div>`:'<p class="small" style="margin:0 0 8px">Çocuğunuz bu hafta oynadıkça (boyama, atölyeler) kitap kendiliğinden oluşur.</p>'}
      <label class="ph-kid"><input type="checkbox" id="phKid"${P.kidRec?' checked':''}${can?'':' disabled'}> 5–7 yaş: çocuğum kitabını kendi sesiyle okuyup kaydedebilsin</label>
      <p class="small" style="margin:4px 0 0">${can?'Kayıtlar yalnız bu cihazda saklanır, hiçbir yere gönderilmez.':'Bu cihaz ses kaydını desteklemiyor.'}${nk?` · ${nk} sayfa kayıtlı <button class="btn sm ghost" id="phKidDel">Kayıtları sil</button>`:''}</p>`}
  const selBook=()=>{const L=myBooks().filter(x=>!x.gift),i=+(($a('phBook')||{}).value||0);return L[i]||L[0]};
  document.addEventListener('click',async e=>{const t=e.target;if(!t.closest)return;
    if(t.closest('#phPrint')){const b=selBook();if(!b)return;const w=window.open('','_blank');if(!w){try{toast('Yazdırma penceresi açılamadı')}catch(x){}return}await loads3();
      w.document.write(`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Benim Haftam</title><style>body{margin:16px}svg{width:100%;height:auto}</style></head><body>${bookSvg(b)}</body></html>`);w.document.close();setTimeout(()=>{try{w.print()}catch(x){}},300);return}
    if(t.closest('#phPng')){const b=selBook();if(!b)return;await loads3();const sv=bookSvg(b),Hh=+(sv.match(/height="(\d+)"/)||[0,900])[1];
      svgPng(sv,1100,Hh).then(blob=>{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='benim-haftam-'+(b.w||'')+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);try{toast('Kitap resim olarak kaydedildi')}catch(x){}}).catch(()=>{try{toast('Kaydedilemedi')}catch(x){}});return}
    if(t.closest('#phKidDel')){const kv=st().kv||{};await Promise.all(Object.keys(kv).flatMap(bk=>kv[bk].map(i=>DB.del(kvKey(bk,i)).catch(()=>{}))));st().kv={};save();parHafta();return}
    if(t.closest('#a14Mic'))return kvRec()});
  document.addEventListener('change',e=>{if(e.target&&e.target.id==='phKid'){P.kidRec=!!e.target.checked;save();parHafta()}});
  // ---------- A · Sen de oku (S1: her sayfada büyük mikrofon) ----------
  const kvKey=(b,i)=>`kv|${pid}|${b}|${i}`;let KV={b:null,i:0,mr:null};
  const kvOn=b=>!!(b&&b.mine&&!b.gift&&P&&P.kidRec&&!young()&&(typeof canRecord==='function'?canRecord():!!(navigator.mediaDevices&&window.MediaRecorder)));
  const kvHas=(b,i)=>((st().kv||{})[b]||[]).includes(i);
  function kvUi(b,i){KV.b=b;KV.i=i;let w=$a('a14Kv');const at=$a('a14Read');if(!at)return;if(!kvOn(b)){if(w)w.remove();return}
    if(!w){at.insertAdjacentHTML('afterend','<div class="a14-kv" id="a14Kv"></div>');w=$a('a14Kv')}const rec=!!KV.mr,has=kvHas(b.id,i);
    w.innerHTML=`<button class="a7-b a14-mic${rec?' rec':''}" id="a14Mic" aria-label="${rec?'Kaydı bitir':'Bu sayfayı sen oku'}">${qBtn(rec?'⏹️':'🎤',rec?'Bitir':'Sen oku')}</button>${has&&!rec?'<span class="a14-kvok" aria-hidden="true">⭐</span>':''}`}
  async function kvRec(){if(KV.mr){try{KV.mr.state!=='inactive'&&KV.mr.stop()}catch(e){}return}const b=KV.b,i=KV.i;if(!kvOn(b))return;let stream;
    try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){guide('Ask a grown-up to turn on the microphone.','Mikrofonu açması için bir büyüğe sor.');return}
    const ch=[];let mr;try{mr=new MediaRecorder(stream)}catch(e){stream.getTracks().forEach(t=>t.stop());return}KV.mr=mr;
    mr.ondataavailable=ev=>ev.data&&ev.data.size&&ch.push(ev.data);
    mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());KV.mr=null;clearTimeout(KV.tm);const blob=new Blob(ch,{type:mr.mimeType||'audio/webm'});
      DB.put(kvKey(b.id,i),blob).then(()=>{const s=st();s.kv=s.kv||{};const r=s.kv[b.id]=s.kv[b.id]||[];if(!r.includes(i))r.push(i);save();kvUi(b,i);SFX.ok();
        playBlob(blob).then(()=>guide('You read it beautifully!','Çok güzel okudun!'))}).catch(()=>kvUi(b,i))};
    SFX.tap();mr.start();KV.tm=setTimeout(()=>{try{mr.state!=='inactive'&&mr.stop()}catch(e){}},12000);kvUi(b,i)}
  window.BDS_KIDVOICE={ui:kvUi,has:(b,i)=>kvOn({mine:1,id:b})&&kvHas(b,i),play:(b,i)=>DB.get(kvKey(b,i)).then(v=>v?playBlob(v).then(()=>true):false).catch(()=>false)};
  SHOW_HOOKS.push(id=>{if(id==='parent')setTimeout(parHafta,120);if(id!=='at7'&&KV.mr){try{KV.mr.stop()}catch(e){}}});
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#pTabs [data-pt="ozet"]'))setTimeout(parHafta,40)});
  // ---------- Sprint 20 · A kapak seçimi, S20-1 kardeşe hediye (H1), B uyku öncesi kitap sayfası ----------
  function setCover(b,i){if(!b||b.gift||!b.pages[i])return b;const s=st(),k=b.w;if(k==null||!s.wb[k])return b;s.wb[k].fav=i;favCover(s.wb[k]);save();return s.wb[k]}
  const sibs=()=>(typeof profiles!=='undefined'?profiles:[]).filter(x=>x&&x.id!==pid).slice(0,3);
  function giftUi(b){const at=$a('a14Read');if(!at||!b||b.gift)return;let w=$a('a14Gf');const S2=sibs();if(!S2.length){if(w)w.remove();return}
    if(!w){($a('a14Kv')||at).insertAdjacentHTML('afterend','<div class="a14-gf" id="a14Gf"></div>');w=$a('a14Gf')}const sent=gL().filter(g=>g.from===pid&&g.book&&g.book.w===b.w).map(g=>g.to);
    w.innerHTML=S2.map(x=>`<button class="a7-b a14-gb${sent.includes(x.id)?' on':''}" data-gift="${esc(x.id)}" aria-label="${esc(x.name||'Kardeşim')} için hediye et">${qBtn('🎁',(x.name||'Kardeşim').slice(0,12))}</button>`).join('')}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const g=t.closest('[data-gift]');if(!g||!P)return;const to=g.dataset.gift,L=myBooks().filter(x=>!x.gift),
    sel=document.querySelector('#a14My .a14-cov.on'),b=(sel&&L.find(x=>x.id===sel.dataset.kb))||L[0];if(!b)return;
    const nm=((typeof prof==='function'&&prof())||{}).name||'Kardeşin',copy={id:'gift_'+pid+'_'+b.w,w:b.w,title:b.title,tr:'Benim Haftam',cover:b.cover,coverArt:b.coverArt,pages:b.pages};
    const G=gL().filter(x=>!(x.to===to&&x.book&&x.book.id===copy.id));G.push({to,from:pid,fromName:String(nm).slice(0,14),book:copy,t:Date.now()});
    try{localStorage.setItem(GK,JSON.stringify(G.slice(-12)))}catch(x){}SFX.ok();g.classList.add('on');const tn=(sibs().find(x=>x.id===to)||{}).name||'';
    guide(`What a kind gift! ${tn} will find your book in the library.`,`Ne güzel bir hediye! ${tn} kitabını kütüphanede bulacak.`)});
  function stopBook(){const box=document.querySelector('#stop .box');if(!box||!P)return;let c=$a('stopBook');const b=myBooks().filter(x=>!x.gift)[0];
    if(!b){if(c)c.remove();return}const C=b.pages.filter((p,i)=>i>0&&i<b.pages.length-1),pg=C[Math.floor(Date.now()/864e5)%C.length]||b.pages[0];
    if(!c){const at=$a('stopGun')||$a('stopWords');(at||box.lastElementChild).insertAdjacentHTML('afterend','<section class="gun-c st-book" id="stopBook" aria-label="Bu haftanın kitabı"></section>');c=$a('stopBook')}
    c._pg=pg;const draw=()=>{c.innerHTML=`<span class="gun-im" aria-hidden="true">${pgArt(pg)}</span><div class="gun-t"><b lang="en">${esc(pg.t)}</b><span>${esc(pg.tr)}</span></div><button class="gun-say" id="stopBookSay" aria-label="Umi okusun">${qBtn('📖','Umi okusun')}</button>`};draw();
    loads3().then(()=>{if($a('stopBook'))draw()})}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#stopBookSay')){const c=$a('stopBook');if(c&&c._pg){SFX.tap();guide(c._pg.t,c._pg.tr)}}});
  SHOW_HOOKS.push(id=>{if(id==='stop')setTimeout(stopBook,120)});
  window.BDS_AT18={myBooks,weekBook,jar,kapi,sofraQ,curW,bookSvg,parHafta,setCover,giftUi,stopBook};
})();
