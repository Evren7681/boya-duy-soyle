// Varlık çözücü (Asset Resolver): stüdyoda üretilen görseller (src/assets-pack/studio-drops/ → studio/) varsa onları,
// yoksa ya da dosya bozuksa koddaki SVG çizimi kullanır. Uygulama hiçbir zaman boş kalmaz.
// Dizin: studio-manifest.js → window.BDS_STUDIO = {v, items:{'bobo/idle_wave':{u,w,h,t}}} (tools/studio-tara.mjs üretir).
// Saf modül: kural ve metin üretir; tek DOM işi bozuk dosyada yedeğe geçmektir.
(function(){
  const G=typeof window!=='undefined'?window:self;
  const items=()=>(G.BDS_STUDIO&&G.BDS_STUDIO.items)||{};
  const bad=new Set(),yedek=new Map(),dinle=[];let n=0;
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const get=k=>bad.has(k)?null:(items()[k]||null);
  const has=k=>!!get(k);
  const url=k=>{const a=get(k);return a?a.u:null};
  const size=k=>{const a=get(k);return a?{w:a.w,h:a.h}:null};
  const keys=alan=>Object.keys(items()).filter(k=>!bad.has(k)&&(!alan||k.startsWith(alan+'/')));
  const yed=(o,id)=>{if(o.yedek){yedek.set(id,o.yedek)}};
  const yHtml=f=>typeof f==='function'?f():(f||'');
  // <img>: görsel yoksa yedek döner
  function img(k,o={}){const a=get(k);if(!a)return yHtml(o.yedek);const id='vk'+(++n);yed(o,id);
    return `<img class="vk${o.cls?' '+esc(o.cls):''}" src="${esc(a.u)}" width="${a.w}" height="${a.h}" alt="${esc(o.alt||'')}" data-vk="${esc(k)}" data-vid="${id}" decoding="async" draggable="false">`}
  // svg içine gömülü <image> (masal sahnesi gibi); yoksa ''
  function svgImage(k,o={}){const a=get(k);if(!a)return '';const w=o.w||a.w,h=o.h||a.h;
    return `<image class="vk" href="${esc(a.u)}" x="${o.x||0}" y="${o.y||0}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid ${o.fit||'meet'}" data-vk="${esc(k)}"/>`}
  // tek başına svg sarmalı (Bobo gibi): koddaki çizimle aynı viewBox, üstüne ek katman (aksesuar) eklenebilir
  function svgWrap(k,o={}){const a=get(k);if(!a)return yHtml(o.yedek);const id='vk'+(++n);yed(o,id);const vb=o.vb||`0 0 ${a.w} ${a.h}`,[,,W,H]=vb.split(/\s+/).map(Number);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"${o.cls?` class="${esc(o.cls)}"`:''} role="img" aria-label="${esc(o.label||'')}" data-vk-host="${id}">${svgImage(k,{w:W,h:H})}${o.extra||''}</svg>`}
  // bozuk dosya bildirimi (app.js yeniden çizer)
  const onBroken=f=>{dinle.push(f)};
  function broken(k){if(bad.has(k))return;bad.add(k);dinle.forEach(f=>{try{f(k)}catch(e){}})}
  if(G.document&&G.document.addEventListener)G.document.addEventListener('error',e=>{const t=e.target;if(!t||!t.getAttribute)return;const k=t.getAttribute('data-vk');if(!k)return;
    const host=t.closest&&t.closest('[data-vk-host]'),id=host?host.getAttribute('data-vk-host'):t.getAttribute('data-vid');bad.add(k);const f=id&&yedek.get(id);
    if(f){const el=host||t,tmp=G.document.createElement('div');tmp.innerHTML=yHtml(f);const nu=tmp.firstElementChild;if(nu&&el.parentNode)el.parentNode.replaceChild(nu,el);else if(el.remove)el.remove()}
    else if(!host)t.remove();
    dinle.forEach(fn=>{try{fn(k)}catch(x){}})},true);
  // yuva bilgisi (drop.json): dosya henüz gelmemiş olsa da dokunma noktaları ve kelimeler kullanılabilir
  const slot=k=>{const S=(G.BDS_STUDIO&&G.BDS_STUDIO.slots)||{},a=items()[k];return S[k]||(a&&a.hs?{hs:a.hs}:null)};
  const spots=k=>{const s=slot(k);return (s&&s.hs)||[]};
  G.Varlik={has,url,size,keys,img,svgImage,svgWrap,slot,spots,onBroken,broken,_bad:bad};
})();
