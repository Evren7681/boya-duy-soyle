// sir.js: Bobo ile Bugünün Mini Sırrı + Keşif Kavanozu + Haritada benim izim (saf hesap ve küçük SVG'ler)
// Seri yok, geri sayım yok: bulunmayan sır ertesi gün sessizce yenilenir; kavanoz yalnızca dolar.
(function(){
  const S='stroke="#1d2a6b" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  const ITEMS=[
    {id:'ladybug',en:'ladybug',tr:'uğur böceği',when:'any',a:'hop',svg:`<circle cx="12" cy="14" r="7" fill="#e53935" ${S}/><path d="M12 7v14" ${S}/><circle cx="12" cy="6.5" r="3" fill="#1d2a6b"/><circle cx="9" cy="12" r="1.4" fill="#1d2a6b"/><circle cx="15" cy="12" r="1.4" fill="#1d2a6b"/><circle cx="9.5" cy="17" r="1.2" fill="#1d2a6b"/><circle cx="14.5" cy="17" r="1.2" fill="#1d2a6b"/>`},
    {id:'snail',en:'snail',tr:'salyangoz',when:'any',a:'hop',svg:`<path d="M3 19h15c2 0 3-1 3-3" fill="none" ${S}/><circle cx="11" cy="13" r="6" fill="#ffb74d" ${S}/><path d="M11 13a2.5 2.5 0 1 1 2.5 2.5" fill="none" ${S}/><path d="M19 16l1-4M21 16l1.5-3.5" ${S}/>`},
    {id:'mushroom',en:'mushroom',tr:'mantar',when:'any',a:'glow',svg:`<path d="M4 12a8 7 0 0 1 16 0z" fill="#ef5350" ${S}/><path d="M9 12v7h6v-7" fill="#fff3e0" ${S}/><circle cx="9" cy="9" r="1.3" fill="#fff"/><circle cx="14.5" cy="8" r="1.5" fill="#fff"/>`},
    {id:'shell',en:'shell',tr:'deniz kabuğu',when:'any',a:'glow',svg:`<path d="M4 18q8-16 16 0z" fill="#ffab91" ${S}/><path d="M12 18V9M8 18l-1-5M16 18l1-5" ${S}/>`},
    {id:'bird',en:'bird',tr:'kuş',when:'any',a:'fly',svg:`<ellipse cx="11" cy="14" rx="7" ry="5" fill="#42a5f5" ${S}/><circle cx="16" cy="10" r="3.5" fill="#42a5f5" ${S}/><path d="M19 10l3 1-3 1" fill="#ffb300" ${S}/><circle cx="16.5" cy="9.5" r=".9" fill="#1d2a6b"/><path d="M8 13q3 3 6 0" fill="none" ${S}/>`},
    {id:'rabbit',en:'rabbit',tr:'tavşan',when:'any',a:'hop',svg:`<ellipse cx="9" cy="5.5" rx="2" ry="4.5" fill="#fff" ${S}/><ellipse cx="15" cy="5.5" rx="2" ry="4.5" fill="#fff" ${S}/><circle cx="12" cy="15" r="6.5" fill="#fff" ${S}/><circle cx="10" cy="14" r=".9" fill="#1d2a6b"/><circle cx="14" cy="14" r=".9" fill="#1d2a6b"/><circle cx="12" cy="16.5" r="1" fill="#f48fb1"/>`},
    {id:'apple',en:'apple',tr:'elma',when:'any',a:'hop',svg:`<path d="M12 8c-4-2-8 0-8 5 0 5 4 9 8 7 4 2 8-2 8-7 0-5-4-7-8-5z" fill="#e53935" ${S}/><path d="M12 8c0-2 1-4 3-5" fill="none" ${S}/><path d="M13 6c2-2 5-1 5-1-1 2-3 3-5 1z" fill="#66bb6a" ${S}/>`},
    {id:'fish',en:'fish',tr:'balık',when:'any',a:'hop',svg:`<path d="M5 12q7-8 14 0-7 8-14 0z" fill="#ff8a65" ${S}/><path d="M5 12L1 8v8z" fill="#ff8a65" ${S}/><circle cx="15" cy="11" r="1" fill="#1d2a6b"/>`},
    {id:'butterfly',en:'butterfly',tr:'kelebek',when:'morning',a:'fly',svg:`<path d="M11.5 12C8 4 2 5 3 11c.6 3 4.5 3.5 8.5 1zM12.5 12C16 4 22 5 21 11c-.6 3-4.5 3.5-8.5 1zM11.5 13c-4 1-7 5-4.5 7 2 1.6 4-2 4.5-6zM12.5 13c4 1 7 5 4.5 7-2 1.6-4-2-4.5-6z" fill="#ba68c8" ${S}/><path d="M12 8v12" ${S}/>`},
    {id:'rainbow',en:'rainbow',tr:'gökkuşağı',when:'morning',a:'glow',svg:`<path d="M3 18a9 9 0 0 1 18 0" fill="none" stroke="#e53935" stroke-width="2.4"/><path d="M5.5 18a6.5 6.5 0 0 1 13 0" fill="none" stroke="#fdd835" stroke-width="2.4"/><path d="M8 18a4 4 0 0 1 8 0" fill="none" stroke="#42a5f5" stroke-width="2.4"/>`},
    {id:'bee',en:'bee',tr:'arı',when:'day',a:'fly',svg:`<ellipse cx="12" cy="14" rx="7" ry="5" fill="#fdd835" ${S}/><path d="M10 9.5v9M14 9.5v9" stroke="#1d2a6b" stroke-width="2"/><ellipse cx="10" cy="7" rx="3" ry="2.4" fill="#e3f2fd" ${S}/><ellipse cx="15" cy="7" rx="3" ry="2.4" fill="#e3f2fd" ${S}/>`},
    {id:'firefly',en:'firefly',tr:'ateşböceği',when:'evening',a:'glow',svg:`<circle cx="12" cy="15" r="6" fill="#fff59d" opacity=".55"/><ellipse cx="12" cy="15" rx="3" ry="3.6" fill="#ffee58" ${S}/><ellipse cx="12" cy="9" rx="2.6" ry="2.4" fill="#5c6bc0" ${S}/><path d="M9.5 8L7 5M14.5 8L17 5" ${S}/>`},
    {id:'star',en:'star',tr:'yıldız',when:'evening',a:'glow',svg:`<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" fill="#ffd54f" ${S}/>`},
    {id:'owl',en:'owl',tr:'baykuş',when:'evening',a:'hop',svg:`<path d="M5 6l3 3h8l3-3v11a7 6 0 0 1-14 0z" fill="#a1887f" ${S}/><circle cx="9" cy="12" r="2.6" fill="#fff" ${S}/><circle cx="15" cy="12" r="2.6" fill="#fff" ${S}/><circle cx="9" cy="12" r="1" fill="#1d2a6b"/><circle cx="15" cy="12" r="1" fill="#1d2a6b"/><path d="M11 15l1 1.5 1-1.5z" fill="#ffb300" ${S}/>`}
  ];
  // bölge resimlerinde saklanma yerleri (harita kartı çizimi: viewBox 0 18 180 112); sol alt köşe "benim izim" için boş bırakılır
  // yerler kartın orta noktasından (dokunma merkezi) uzakta: üst bant ya da sağ kenar
  const SLOTS={tales:[[164,84],[112,50],[160,40]],home:[[166,84],[120,40],[164,62]],values:[[164,86],[122,46],[72,38]],games:[[166,84],[164,52],[66,44]]};
  const REGIONS=Object.keys(SLOTS);
  const hash=str=>{let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
  const fits=(it,tod)=>it.when==='any'||it.when===tod;
  // günün sırrı: gün + profil + dönem; aynı dönemde hep aynı yer ve nesne
  // avoid: Bobo'nun durduğu bölge; sır Bobo'nun altında kalmasın diye bir sonraki bölgeye geçer
  function today(dayKey,pid,tod,avoid){const h=hash(dayKey+'|'+pid+'|'+tod),L=ITEMS.filter(it=>fits(it,tod));
    let ri=(h>>>8)%REGIONS.length;if(REGIONS[ri]===avoid)ri=(ri+1)%REGIONS.length;
    const item=L[h%L.length],region=REGIONS[ri],sl=SLOTS[region],slot=sl[(h>>>16)%sl.length];return {item,region,x:slot[0],y:slot[1]}}
  // kavanoz: yalnızca dolar
  function jarAdd(jar,id){const J={ids:((jar&&jar.ids)||[]).slice(),n:((jar&&jar.n)||0)+1};const fresh=!J.ids.includes(id);if(fresh)J.ids.push(id);return {jar:J,fresh,full:J.ids.length>=ITEMS.length}}
  const byId=id=>ITEMS.find(x=>x.id===id)||null;
  function svg(id){const it=byId(id);return it?`<svg viewBox="0 0 24 24" aria-hidden="true">${it.svg}</svg>`:''}
  const WHEN_TR={any:'',morning:'Sabah görünür',day:'Gündüz görünür',evening:'Akşam görünür'};
  // dünün izi: dünkü son eser; çizim/masal yoksa dün boyanan son resim
  function mark(entries,yKey,yDay){const e=(entries||[]).find(z=>z&&z.d===yKey&&(z.fd||z.mz||z.ds||z.ph||z.mx||z.ln||z.ms));
    if(e)return {kind:'art',t:e.t,region:e.ds?'tales':'home'};
    const pics=(yDay&&yDay.pics)||[];if(pics.length)return {kind:'pic',id:pics[pics.length-1],region:'home'};return null}
  window.Secret={ITEMS,SLOTS,REGIONS,today,jarAdd,byId,svg,WHEN_TR,mark,hash};
})();
