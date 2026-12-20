// teraryum.js: Canlı Teraryum'un saf parçaları (DOM'a dokunmaz): kasaba süsleri (drop-01 elements_3x2 kodla çizimi) ve
// sahne SVG'si (Paket 09 Teraryum 2.0 gündüz / akşam + 3 bakım aracı; paket yoksa eski 800×500 sahne). Ekranın davranışı app.js'tedir.
// Sprint 6: app.js bölmenin ilk "saf modül" adımı (bakim.js deseni).
(function(){'use strict';
const DEC=[
 {id:'mushroom_cottage',en:'mushroom house',tr:'mantar ev',b:[22,196,84,84],d:`<path d="M30 236 Q64 186 98 236Z" fill="#e8574c" stroke="#3D322C" stroke-width="3"/><circle cx="50" cy="222" r="6" fill="#fff"/><circle cx="72" cy="212" r="5" fill="#fff"/><circle cx="86" cy="228" r="4" fill="#fff"/><rect x="44" y="236" width="40" height="40" rx="8" fill="#fff3e0" stroke="#3D322C" stroke-width="3"/><path d="M58 276 V258 a6 6 0 0 1 12 0 V276" fill="#a1683a" stroke="#3D322C" stroke-width="2.5"/><circle cx="76" cy="250" r="4" fill="#90caf9" stroke="#3D322C" stroke-width="2"/>`},
 {id:'apple_tree',en:'apple tree',tr:'elma ağacı',b:[352,150,96,116],d:`<rect x="392" y="214" width="16" height="50" rx="5" fill="#8C5E3C" stroke="#3D322C" stroke-width="3"/><circle cx="400" cy="192" r="40" fill="#7fb685" stroke="#3D322C" stroke-width="3"/><circle cx="384" cy="184" r="6" fill="#e53935" stroke="#3D322C" stroke-width="2"/><circle cx="412" cy="176" r="6" fill="#e53935" stroke="#3D322C" stroke-width="2"/><circle cx="404" cy="206" r="6" fill="#e53935" stroke="#3D322C" stroke-width="2"/>`},
 {id:'rainbow_cloud',en:'rainbow cloud',tr:'gökkuşağı bulutu',b:[420,150,110,90],d:`${['#F07468','#F8C957','#7FB685','#68B5E8','#A68CE0'].map((c,i)=>`<path d="M${434+i*6} 228 A${42-i*6} ${42-i*6} 0 0 1 ${518-i*6} 228" fill="none" stroke="${c}" stroke-width="6"/>`).join('')}<path d="M424 236 a14 14 0 0 1 16 -18 a18 18 0 0 1 32 4 a12 12 0 0 1 8 18 Z" fill="#fff" stroke="#3D322C" stroke-width="2.6"/><path d="M490 236 a12 12 0 0 1 14 -14 a14 14 0 0 1 24 6 a10 10 0 0 1 2 8 Z" fill="#fff" stroke="#3D322C" stroke-width="2.6"/>`},
 {id:'wildflowers',en:'wildflowers',tr:'kır çiçekleri',b:[722,430,74,62],d:`${[[736,462,'#E77AA4'],[756,450,'#F8C957'],[776,466,'#A68CE0'],[748,478,'#68B5E8']].map(([x,y,c])=>`<path d="M${x} ${y+6} V492" stroke="#589361" stroke-width="3"/>${[0,72,144,216,288].map(a=>`<circle cx="${(x+Math.cos(a*Math.PI/180)*6).toFixed(1)}" cy="${(y+Math.sin(a*Math.PI/180)*6).toFixed(1)}" r="5" fill="${c}" stroke="#3D322C" stroke-width="1.6"/>`).join('')}<circle cx="${x}" cy="${y}" r="3.5" fill="#fff59d"/>`).join('')}`},
 {id:'pond',en:'pond',tr:'gölet',b:[402,358,286,124],d:`<ellipse cx="545" cy="419" rx="140" ry="60" fill="#000" fill-opacity="0"/>`,hit:1}];
// o: {scenes: BDS_SCENES, v2: BDS_TERRARIUM_V2_PACK09, calm: akşam sakin saati, still: azaltılmış hareket}
function sahne(o={}){const old=o.scenes.terrarium,T=o.v2;
  if(!T)return old.replace('<svg ','<svg class="ter-svg" ').replace(' role="img"',' role="group"');
  const doc=new DOMParser().parseFromString(old,'image/svg+xml'),pick=q=>{const n=doc.querySelector(q);return n?n.outerHTML:''},mode=o.calm?'twilight':'day';
  const v2=T.renderTerrariumV2Svg(mode,{animated:!o.still,uid:'tv2'}).replace(/^<svg[^>]*>/,'<svg x="0" y="0" width="800" height="500" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">');
  const care=T.CARE_PROPS_3.map(c=>{const s=104,x=Math.round(c.xPct*8-s/2),y=Math.round(c.yPct*5-s/2);
    return `<g id="care-${c.id.replace(/_/g,'-')}" data-care-v2="${c.id}"><rect class="care-hit" x="${x}" y="${y}" width="${s}" height="${s}" rx="22" fill="#000" fill-opacity="0"/>${T.renderCarePropSvg(c.id,{uid:'cp'}).replace(/^<svg/,`<svg x="${x}" y="${y}" width="${s}" height="${s}"`).replace(/ role="img"/,'').replace(/ aria-label="[^"]*"/,' aria-hidden="true"')}</g>`}).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" class="ter-svg ter-v2" data-mode="${mode}" viewBox="0 0 800 500" role="group" aria-label="Benim canlı teraryumum">${pick('defs')}${v2}${pick('#terrarium-bloom-layer')}${care}${pick('#terrarium-creatures-layer')}</svg>`}

if(typeof window!=='undefined')window.Teraryum={DEC,sahne};
})();
