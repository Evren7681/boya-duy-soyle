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
  const WT={muze:m=>[`You found a ${m.en} in the museum.`,`Müzede bir ${m.tr} buldun.`],kitap:m=>[`You read "${m.en}".`,`"${m.tr}" kitabını okudun.`],
    foto:m=>[`You took a photo of a ${m.en}.`,`Bir ${m.tr} fotoğrafı çektin.`],posta:()=>['You delivered letters.','Mektupları evlerine ulaştırdın.'],
    senlik:()=>['You made a carnival.','Bir şenlik kurdun.'],tamir:m=>[`You fixed a ${m.en}.`,`Bir ${m.tr} tamir ettin.`],
    mektup:m=>[`You sent a letter to ${m.en}.`,`${cap(m.tr)} dostuna mektup gönderdin.`],bilmece:m=>[`You solved a riddle: ${m.en}!`,`Bir bilmece bildin: ${m.tr}!`]};
  function weekBook(w){const pages=[],seen={};
    const mem=((P.at15&&P.at15.wk)||[]).filter(x=>x&&x.d&&wkOf(x.d)===w&&WT[x.k]);
    mem.forEach(m=>{const key=m.k+'|'+m.en;if(seen[key]||pages.length>=6)return;seen[key]=1;const [t,tr]=WT[m.k](m);pages.push(m.a?{art:m.a,t,tr}:{pics:['star'],t,tr})});
    const pics=[];Object.keys(P.days||{}).filter(d=>wkOf(d)===w).sort().forEach(d=>((P.days[d]||{}).pics||[]).forEach(id=>{if(!pics.includes(id))pics.push(id)}));
    pics.map(id=>{try{return byId(id)}catch(e){return null}}).filter(p=>p&&p.th!=='numbers'&&p.th!=='letters').slice(-3).forEach(p=>{if(pages.length<8)pages.push({pics:[p.id],t:`You colored a ${p.en}.`,tr:`Bir ${p.tr} boyadın.`})});
    if(pages.length<2)return null;const nm=((typeof prof==='function'&&prof())||{}).name||'';
    const coverPic=(pages.find(p=>p.pics&&p.pics[0]!=='star')||{}).pics,coverArt=(pages.find(p=>p.art)||{}).art;
    return {id:'week_'+w,w,mine:true,title:'My Week',tr:'Benim Haftam',date:wLabel(w),cover:coverPic?coverPic[0]:'star',coverArt:coverPic?null:coverArt||null,
      pages:[{pics:['star'],t:nm?`My week. A book about ${nm}.`:'My week. A book about me.',tr:nm?`Benim haftam. ${nm} hakkında bir kitap.`:'Benim haftam. Benim hakkımda bir kitap.'}].concat(pages,[{pics:['heart'],t:'What a wonderful week!',tr:'Ne güzel bir haftaydı!'}])}}
  function myBooks(){if(!P)return [];const s=st(),w=curW();
    const b=weekBook(w);if(b)s.wb[w]=b;
    if(!s.wb[w-1]&&!s.bf){s.bf=1;const p=weekBook(w-1);if(p)s.wb[w-1]=p}// bir kerelik: geçen haftanın kitabı
    return Object.keys(s.wb).map(Number).sort((a,b)=>b-a).map(k=>s.wb[k])}
  window.BDS_MY_BOOKS=myBooks;
  // ---------- S18-3 Bilmece Kavanozu (D2) ----------
  const solved=()=>((P&&P.at17&&P.at17.qs)||[]);
  function jarSvg(n){const N=Math.min(n,15),stars=[];for(let i=0;i<N;i++){const r=i%3,row=Math.floor(i/3),x=45+r*30+(row%2?8:-4),y=150-row*23;stars.push(`<path transform="translate(${x} ${y}) scale(1.25)" d="M0-12 3.5-4 12-3.6 5.4 2 7.4 10.6 0 6 -7.4 10.6 -5.4 2 -12-3.6 -3.5-4Z" fill="#ffd84d" stroke="#b8860b" stroke-width="2"/>`)}
    return `<svg viewBox="0 0 150 175" aria-hidden="true"><rect x="46" y="6" width="58" height="16" rx="6" fill="#c98a4b" stroke="#1d2a6b" stroke-width="4"/><path d="M40 24h70c0 10 14 14 14 34v94c0 10-8 16-18 16H44c-10 0-18-6-18-16V58c0-20 14-24 14-34Z" fill="#e8f4ff" fill-opacity=".85" stroke="#1d2a6b" stroke-width="5"/>${stars.join('')}<path d="M38 60v80" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/></svg>`}
  let jarT=0;
  async function jar(){const h=$a('hazine');if(!h||h.hidden||!P)return;try{await Promise.all(['BDS_AT14','BDS_AT15','BDS_AT16'].map(n=>window[n]&&window[n].load?window[n].load().catch(()=>{}):null))}catch(e){}
    const hz=$a('hazine');if(!hz)return;let c=$a('hzJar');if(!c){const at=$a('hzRaf');(at||hz.querySelector('.hz-h')).insertAdjacentHTML('afterend','<section class="hz-jar" id="hzJar" aria-label="Bilmece kavanozum"></section>');c=$a('hzJar')}
    const L=solved(),n=L.length,y=young(),A=window.BDS_AT17,last=L.slice(-8).reverse();
    c.innerHTML=`<div class="jar-v">${jarSvg(n)}${!y&&n?`<b class="jar-n">${n}</b>`:''}</div><div class="jar-t"><b>Bilmece kavanozum <small lang="en">My riddle jar</small></b>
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
  window.BDS_AT18={myBooks,weekBook,jar,kapi,sofraQ,curW};
})();
