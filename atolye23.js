// atolye23.js — Sprint 23 (K1 · H1 · A · B) + Sprint 24 (H1 genişleme, gök dolsun). Oda oyunları kitler.js MINI'de.
//  · Ebeveyn paneli "Haftanın kartları" (#pKamp, Benim Haftam'ın altında): bu hafta biten oda oyunlarından paketlerin kendi kartları, çocuğun adıyla:
//    Yıldızlı Kamp (112, P.at23.cs), Yıldız Treni bileti (103, P.at24.tr), Minik Marangoz (106, P.at24.mr), Yaprak Defteri (109, P.at24.yp).
//    Sekmeler yalnız bu hafta kartı olanlar; Yazdır / Resim olarak kaydet. Kartlar yalnız bu cihazda hazırlanır.
//  · Gökyüzüm (#stopSky, uyku ekranı .gun-c): bu hafta birleştirilen bütün takımyıldızlar aynı gökte (yoksa en sonuncusu); boş yer gösterilmez.
//    Dokununca sırayla parlar, Umi adlarını söyler.
(function(){
  if(typeof P==='undefined')return;const $a=id=>document.getElementById(id);
  const cs=()=>((P&&P.at23&&P.at23.cs)||[]);
  const a24=k=>((P&&P.at24&&P.at24[k])||[]);
  const hafta=L=>{const D=new Set([0,1,2,3,4,5,6].map(dkOff));return L.filter(x=>D.has(x.d))};// dk biçimi sıfırsız (2026-12-9): karşılaştırma değil küme
  const wk=()=>hafta(cs());
  const K=n=>window['BDS_PACK'+n];
  const nm=()=>{try{return ((typeof prof==='function'&&prof())||{}).name||''}catch(e){return ''}};
  const trDate=d=>{try{const [y,m,g]=String(d).split('-').map(Number);return new Date(y,m-1,g).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'})}catch(e){return d}};
  const totalStars=()=>{try{return Math.max(1,(P&&P.stars)|0)}catch(e){return 1}};
  // [anahtar, başlık, dosya adı, w, h, kayıtlar, çizim, açıklama]
  const KART=[
    ['kamp','Yıldızlı Kamp','yildizli-kamp',1200,800,()=>wk(),x=>K(112)&&K(112).buildStarryCampCardSvg({childName:nm()||'Minik Yıldız Kâşifi',gearId:x.g,constellationId:x.c,totalStars:wk().length||1,dateLabel:trDate(x.d)}),
      (L,x)=>{const c=K(112)&&K(112).CAMP_CONSTELLATIONS_4.find(q=>q.id===x.c);return `Bu hafta ${L.length} takımyıldız birleştirildi${c?' · son: '+esc(c.nameTr):''}.`}],
    ['tren','Yıldız Treni bileti','yildiz-treni',1280,720,()=>hafta(a24('tr')),x=>K(103)&&K(103).buildStarTrainTicketSvg({childName:nm()||'Minik Kâşif',carId:x.car,stopId:x.stop,visitedCount:4}),
      L=>`Bu hafta ${L.length} kez dört gece durağının hepsi gezildi.`],
    ['marangoz','Minik Marangoz','minik-marangoz',1200,800,()=>hafta(a24('mr')),x=>K(106)&&K(106).buildTinyCarpenterCardSvg({childName:nm()||'Minik Kâşif',toyId:x.toy,glazeId:x.glaze,toysBuiltCount:hafta(a24('mr')).length,totalStars:totalStars(),dateLabel:trDate(x.d)}),
      L=>`Bu hafta ${L.length} ahşap oyuncak yapıldı.`],
    ['yaprak','Yaprak Defteri','yaprak-defteri',1200,800,()=>hafta(a24('yp')),x=>K(109)&&K(109).buildHerbariumPageSvg({childName:nm()||'Minik Doğa Kâşifi',pressedLeaves:x.lv,stampId:x.st,totalStars:totalStars(),dateLabel:trDate(x.d)}),
      L=>`Bu hafta ${L.length} defter sayfası damgalandı.`]];
  // Sprint 29 B: masal sonlarında en çok seçilen kahramanın boş çizgi boyama sayfası (çocuğun adı + İngilizce adı), kâğıtta boyamak için
  const favId=()=>{try{const p=window.BDS_AT27&&BDS_AT27.haftaFav&&BDS_AT27.haftaFav();return p&&p.svg?p.id:null}catch(e){return null}};
  const favL=()=>{const id=favId();return id?hafta((P&&P.at27&&P.at27.sec)||[]).filter(x=>x.id===id):[]};
  const xe=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function favSvg(x){const p=byId(x.id);if(!p||!p.svg)return '';const n=nm();
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900"><rect width="1200" height="900" fill="#fff"/><rect x="30" y="30" width="1140" height="840" rx="40" fill="none" stroke="#1d2a6b" stroke-width="6" stroke-dasharray="18 14"/>`
      +`<text x="600" y="120" text-anchor="middle" font-family="Arial,sans-serif" font-size="64" font-weight="700" fill="#1d2a6b">${xe(p.en)}</text><text x="600" y="172" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" fill="#55608f">${xe(p.tr)}</text>`
      +`<g transform="translate(375 200) scale(1.5)"><g fill="#fff" stroke="#1d2a6b" stroke-width="6" stroke-linejoin="round">${p.svg}</g></g>`
      +`<text x="600" y="820" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" fill="#1d2a6b">${n?xe(n)+' · ':''}My favourite · Benim favorim</text></svg>`}
  KART.push(['fav','Favori kahraman','favori-kahraman',1200,900,favL,favSvg,L=>{const p=byId(L[0].id);return `Bu hafta masal sonlarında en çok ${p?esc(p.tr):'bir kahraman'} seçildi (${L.length} kez). Boş çizgi sayfayı yazdırıp birlikte boyayabilirsiniz.`}]);
  // Sprint 32 B: kahraman defteri sayfası (haftanın kahramanı boyandıysa ya da ona hediye çizildiyse): boyalı resim, anılar, çocuğun hediye çizimleri
  const kdHd=id=>{try{return gnL().filter(x=>x&&x.hd===id).slice(0,3)}catch(e){return []}};
  const kdL=()=>{const id=favId();if(!id)return [];const ok=kdHd(id).length||(P.done&&P.done.includes(id));return ok?favL():[]};
  function kdSvg(x){const p=byId(x.id);if(!p||!p.svg)return '';const n=nm();let g=p.svg;try{const d=document.createElement('div');d.innerHTML=svgOf(p);paintWith(d,(P.done&&P.done.includes(p.id)&&P.fills[p.id]&&Object.keys(P.fills[p.id]).length)?P.fills[p.id]:colorOf(p));g=d.querySelector('svg g').innerHTML}catch(e){}
    let A=[];try{A=(window.BDS_AT32&&BDS_AT32.anilar)?BDS_AT32.anilar((BDS_AT32.kahramanlar().find(k=>k.id===p.id))||{id:p.id,secim:[]}):[]}catch(e){}
    const H=kdHd(p.id).map(h=>GN_C[h.t]).filter(Boolean);
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 900" width="1200" height="900"><rect width="1200" height="900" fill="#fffaf0"/><rect x="30" y="30" width="1140" height="840" rx="40" fill="none" stroke="#f0b94a" stroke-width="8"/>`
      +`<text x="600" y="105" text-anchor="middle" font-family="Arial,sans-serif" font-size="52" font-weight="700" fill="#1d2a6b">${xe(n?n+' · ':'')}My hero book</text><text x="600" y="150" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" fill="#55608f">Kahraman defterim</text>`
      +`<g transform="translate(90 200) scale(1.3)"><g stroke="#1d2a6b" stroke-width="6" stroke-linejoin="round">${g}</g></g><text x="285" y="640" text-anchor="middle" font-family="Arial,sans-serif" font-size="56" font-weight="700" fill="#1d2a6b">${xe(p.en)}</text><text x="285" y="685" text-anchor="middle" font-family="Arial,sans-serif" font-size="32" fill="#55608f">${xe(p.tr)}</text>`
      +A.slice(0,5).map((a,i)=>`<text x="560" y="${240+i*58}" font-family="Arial,sans-serif" font-size="30" fill="#1d2a6b">${xe(a.ic+' '+a.tr)}</text>`).join('')
      +H.map((u,i)=>`<image x="${560+i*190}" y="560" width="170" height="170" href="${u}" xlink:href="${u}"/><rect x="${560+i*190}" y="560" width="170" height="170" rx="14" fill="none" stroke="#f0b94a" stroke-width="5"/>`).join('')
      +`</svg>`}
  KART.push(['kd','Kahraman defteri','kahraman-defteri',1200,900,kdL,kdSvg,L=>{const p=byId(L[0].id);return `${p?esc(p.tr):'Kahraman'} için çocuğunuzun defter sayfası: boyadığı resim ve ona çizdiği hediyeler. Büyükanneye göndermek için yazdırabilir ya da kaydedebilirsiniz.`}]);
  // Sprint 34 B: aile masalı boyama sayfası: iki kardeşin kahramanları yan yana, boş çizgi, iki çocuğun adı (BDS_AT34.ikili)
  const alI=()=>{try{return window.BDS_AT34&&BDS_AT34.ikili?BDS_AT34.ikili():null}catch(e){return null}};
  const alL=()=>{const I=alI();return I?[{id:I.a.id+'|'+I.b.id,d:dk(),I}]:[]};
  function alSvg(x){const I=x.I||alI();if(!I)return '';const g=(p,tx)=>`<g transform="translate(${tx} 230) scale(1.45)"><g fill="#fff" stroke="#1d2a6b" stroke-width="6" stroke-linejoin="round">${p.svg}</g></g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900"><rect width="1200" height="900" fill="#fff"/><rect x="30" y="30" width="1140" height="840" rx="40" fill="none" stroke="#1d2a6b" stroke-width="6" stroke-dasharray="18 14"/>`
      +`<text x="600" y="115" text-anchor="middle" font-family="Arial,sans-serif" font-size="56" font-weight="700" fill="#1d2a6b">${xe('The '+I.a.en+' and the '+I.b.en)}</text><text x="600" y="168" text-anchor="middle" font-family="Arial,sans-serif" font-size="32" fill="#55608f">${xe(I.a.tr+' ve '+I.b.tr)}</text>`
      +g(I.a,120)+g(I.b,645)+`<text x="337" y="790" text-anchor="middle" font-family="Arial,sans-serif" font-size="36" fill="#1d2a6b">${xe(I.nm)}</text><text x="862" y="790" text-anchor="middle" font-family="Arial,sans-serif" font-size="36" fill="#1d2a6b">${xe(I.snm)}</text></svg>`}
  KART.push(['aile','Aile masalı','aile-masali',1200,900,alL,alSvg,L=>`${esc(L[0].I.nm)} ve ${esc(L[0].I.snm)} için iki kahramanlı boş boyama sayfası: ${esc(L[0].I.a.tr)} ve ${esc(L[0].I.b.tr)}. Kâğıtta birlikte boyayabilirler.`]);
  let SEC=null;
  const vars=()=>KART.filter(k=>k[5]().length);
  const sonu=k=>k[5]().slice(-1)[0];
  function svgOfK(k){const x=sonu(k);if(!x)return '';try{return k[6](x)||''}catch(e){return ''}}
  async function parKamp(){const at=$a('pHafta')||$a('pAy')||$a('pWk');if(!at||!P)return;let c=$a('pKamp');
    if(!c){at.insertAdjacentHTML('afterend','<div class="card" id="pKamp" data-pt="ozet"></div>');c=$a('pKamp')}
    const V=vars();if(!V.length){c.innerHTML='<h3>Haftanın kartları</h3><p class="small" style="margin:0">Çocuğunuz Keşif Odaları\'nda Yıldızlı Kamp\'ta bir takımyıldız birleştirince, Yıldız Treni\'nde dört durağı gezince, Marangoz\'da oyuncak yapınca ya da Yaprak Defteri\'ne sayfa basınca bu haftanın kartları burada hazırlanır.</p>';return}
    try{await pk4()}catch(e){}
    if(!SEC||!V.some(k=>k[0]===SEC))SEC=V.slice().sort((a,b)=>(sonu(b).t||0)-(sonu(a).t||0))[0][0];const k=V.find(q=>q[0]===SEC);
    c.innerHTML=`<h3>Haftanın kartları</h3>${V.length>1?`<div class="pk-sek" role="group" aria-label="Kart seç">${V.map(q=>`<button class="btn sm${q[0]===SEC?'':' ghost'}" data-pkt="${q[0]}" aria-pressed="${q[0]===SEC}">${esc(q[1])}</button>`).join('')}</div>`:''}
      <p class="small" style="margin:0 0 8px"><b>${esc(k[1])}</b> · ${k[7](k[5](),sonu(k))} Kart yalnız bu cihazda hazırlanır, hiçbir yere gönderilmez.</p>
      <div class="pk-kart" aria-hidden="true">${svgOfK(k)}</div>
      <div class="tools" style="justify-content:flex-start"><button class="btn sm" id="pkPrint">🖨️ Yazdır</button><button class="btn sm ghost" id="pkPng">🖼️ Resim olarak kaydet</button></div>`}
  const secili=()=>vars().find(q=>q[0]===SEC)||vars()[0];
  document.addEventListener('click',async e=>{const t=e.target;if(!t.closest)return;
    const sb=t.closest('[data-pkt]');if(sb){SEC=sb.dataset.pkt;parKamp().catch(()=>{});return}
    if(t.closest('#pkPrint')){const k=secili();if(!k)return;await pk4().catch(()=>{});const sv=svgOfK(k);if(!sv)return;const w=window.open('','_blank');if(!w){try{toast('Yazdırma penceresi açılamadı')}catch(q){}return}
      w.document.write(`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>${esc(k[1])}</title><style>body{margin:16px}svg{width:100%;height:auto}</style></head><body>${sv}</body></html>`);w.document.close();setTimeout(()=>{try{w.print()}catch(q){}},300);return}
    if(t.closest('#pkPng')){const k=secili();if(!k)return;await pk4().catch(()=>{});const sv=svgOfK(k),x=sonu(k);if(!sv)return;
      svgPng(sv,k[3],k[4]).then(blob=>{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=k[2]+'-'+x.d+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);try{toast('Kart resim olarak kaydedildi')}catch(q){}}).catch(()=>{try{toast('Kaydedilemedi')}catch(q){}});return}});
  // ---------- Gökyüzüm (uyku ekranı): haftanın bütün takımyıldızları ----------
  function skyList(){const k=K(112);if(!k)return [];const L=wk(),src=L.length?L:cs().slice(-1),ids=[];src.forEach(x=>{if(!ids.includes(x.c))ids.push(x.c)});return ids.map(id=>k.CAMP_CONSTELLATIONS_4.find(q=>q.id===id)).filter(Boolean)}
  function skySvg(C){let ox=0;const parts=C.map((c,i)=>{const P2=[];for(const p of c.points)if(!P2.some(q=>q[0]===p[0]&&q[1]===p[1]))P2.push(p);const cl=c.points.length>P2.length;
      const xs=P2.map(p=>p[0]),ys=P2.map(p=>p[1]),x0=Math.min(...xs)-12,w=Math.max(...xs)-x0+12,col=esc(c.color||'#fbe082'),dx=ox-x0;ox+=w;
      const pts=P2.concat(cl?[P2[0]]:[]).map(p=>(p[0]+dx)+','+p[1]).join(' ');
      return `<g class="sky-c" data-i="${i}"><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>${P2.map(p=>`<circle cx="${p[0]+dx}" cy="${p[1]}" r="3.2" fill="${col}"/>`).join('')}</g>`});
    const ys=C.flatMap(c=>c.points.map(p=>p[1])),y0=Math.min(...ys)-14,h=Math.max(...ys)-y0+14;
    return `<svg viewBox="0 ${y0} ${Math.max(ox,60)} ${h}" aria-hidden="true">${parts.join('')}</svg>`}
  // Sprint 27 B: çocuğun verdiği ad (P.at23.ad[c]) varsa gökte o adla
  const adOf=c=>((P&&P.at23&&P.at23.ad)||{})[c.id]||'';const enN=c=>adOf(c)||c.nameEn,trN=c=>adOf(c)?adOf(c)+' ('+c.nameTr+')':c.nameTr;
  async function stopSky(){const box=document.querySelector('#stop .box');if(!box||!P)return;let c=$a('stopSky');if(!cs().length){if(c)c.remove();return}
    try{await pk4()}catch(e){}const C=skyList();if(!C.length){if(c)c.remove();return}
    if(!c){const at=$a('stopGun')||$a('stopWords');(at||box.lastElementChild).insertAdjacentHTML('afterend','<button class="gun-c stop-sky" id="stopSky"></button>');c=$a('stopSky')}
    c.dataset.c=C.map(x=>x.id).join(',');c.classList.toggle('cok',C.length>1);c.setAttribute('aria-label','Senin yıldızların: '+C.map(trN).join(', '));
    c.innerHTML=`<span class="sky-g">${skySvg(C)}</span><span class="gun-t"><b lang="en">These are your stars: ${esc(C.map(enN).join(', '))}</b><span>Bunlar senin yıldızların: ${esc(C.map(trN).join(', '))}</span></span>`}
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#stopSky');if(!b)return;const k=K(112);if(!k)return;const C=String(b.dataset.c||'').split(',').map(id=>k.CAMP_CONSTELLATIONS_4.find(q=>q.id===id)).filter(Boolean);if(!C.length)return;
    SFX.tap();const G=[...b.querySelectorAll('.sky-c')];G.forEach((g,i)=>{setTimeout(()=>{G.forEach(x=>x.classList.remove('on'));g.classList.add('on')},i*900)});setTimeout(()=>G.forEach(x=>x.classList.remove('on')),G.length*900+600);
    const en=C.map(x=>adOf(x)||'the '+x.nameEn).join(', '),tr=C.map(trN).join(', ');
    guide(C.length>1?`These are your stars: ${en}. They shine for you tonight.`:`These are your stars. ${adOf(C[0])||'The '+C[0].nameEn} shines for you tonight.`,C.length>1?`Bunlar senin yıldızların: ${tr}. Bu gece senin için parlıyorlar.`:`Bunlar senin yıldızların. ${trN(C[0])} bu gece senin için parlıyor.`);try{heard('star','yıldız','kamp')}catch(x){}});
  SHOW_HOOKS.push(id=>{if(id==='parent')setTimeout(()=>parKamp().catch(()=>{}),180);if(id==='stop')setTimeout(()=>stopSky().catch(()=>{}),60)});
  window.BDS_AT23={parKamp,stopSky,cs};
})();
