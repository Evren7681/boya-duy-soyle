(function(){if(window.__EKB)return;window.__EKB=1;var N=["BDS_EMOTION_REGULATION","BDS_TERRARIUM_CONFIG","BDS_TOWN_MAP_CONFIG","BDS_BOBO_CHARACTER","BDS_THEME_TOKENS","BDS_FRIENDS_PACK08","BDS_SEASONS_PACK07","BDS_TOWN_PACK02"],st=0;function L(){if(st!==2){st=2;try{var x=new XMLHttpRequest;x.open("GET","acilis-ek.js",!1),x.send(),(x.status===200||x.status===0)&&(0,eval)(x.responseText)}catch{}}}N.forEach(function(n){Object.defineProperty(window,n,{configurable:!0,enumerable:!0,get:function(){L();var d=Object.getOwnPropertyDescriptor(window,n);return d&&"value"in d?d.value:void 0},set:function(v){Object.defineProperty(window,n,{value:v,writable:!0,configurable:!0,enumerable:!0})}})}),window.addEventListener("load",function(){setTimeout(function(){if(!st){st=1;var s=document.createElement("script");s.src="acilis-ek.js",s.onload=function(){st=2},document.head.appendChild(s)}},2500)})})(),(function(){"use strict";const STORYBOOK_OUTLINE="#3D322C",BRUSH_TEXTURES=Object.freeze([{id:"crayon",trName:"Pastel Boya",enName:"Wax Crayon",shortDescTr:"Ka\u011F\u0131t p\xFCt\xFCrl\xFC mum pastel dokusu",minAge:3,kind:"pattern",filterIdSuffix:"crayon_grain"},{id:"watercolor",trName:"Suluboya",enName:"Watercolor",shortDescTr:"Yumu\u015Fak ge\xE7i\u015Fli yar\u0131 saydam suluboya",minAge:3,kind:"pattern",filterIdSuffix:"watercolor_soft"},{id:"sparkle",trName:"Par\u0131lt\u0131 / Sim",enName:"Magic Sparkle",shortDescTr:"Alt\u0131n ve g\xFCm\xFC\u015F y\u0131ld\u0131z par\u0131lt\u0131l\u0131 sihirli boya",minAge:3,kind:"pattern",filterIdSuffix:null},{id:"polka",trName:"Puantiye Rulo",enName:"Polka Roller",shortDescTr:"Sevimli krem noktal\u0131 desen rulosu",minAge:4,kind:"pattern",filterIdSuffix:null},{id:"rainbow",trName:"G\xF6kku\u015Fa\u011F\u0131 Rulosu",enName:"Rainbow Roller",shortDescTr:"Mercan, bal sar\u0131s\u0131, ada\xE7ay\u0131 ve g\xF6k mavisi ge\xE7i\u015Fi",minAge:4,kind:"gradient",filterIdSuffix:null}]),RAINBOW_STOPS=Object.freeze([{offset:"0%",color:"#F07468"},{offset:"25%",color:"#F8C957"},{offset:"52%",color:"#7FB685"},{offset:"77%",color:"#68B5E8"},{offset:"100%",color:"#A68CE0"}]);function sanitizeHex(hex){return/^#[0-9a-fA-F]{3,8}$/.test(String(hex||""))?hex:"#F07468"}function brushFillId(brushId,colorHex,prefix="bds_tex"){const safeColor=sanitizeHex(colorHex).replace("#","").toLowerCase();return`${prefix}_${brushId}_${safeColor}`}function buildBrushDefsSvg(colorHex="#F07468",prefix="bds_tex"){const hex=sanitizeHex(colorHex),cKey=hex.replace("#","").toLowerCase();return`
    <!-- 1. Ka\u011F\u0131t p\xFCt\xFCrl\xFC pastel boya -->
    <pattern id="${prefix}_crayon_${cKey}" width="18" height="18" patternUnits="userSpaceOnUse">
      <rect width="18" height="18" fill="${hex}" fill-opacity="0.93"/>
      <path d="M0 4 Q5 2 9 4.5 T18 4" fill="none" stroke="#FFF9EE" stroke-width="1.4" stroke-opacity="0.28"/>
      <path d="M0 10 Q4 12.5 9 10 T18 10.5" fill="none" stroke="#3D322C" stroke-width="1.0" stroke-opacity="0.11"/>
      <path d="M0 15.5 Q6 14 12 16 T18 15" fill="none" stroke="#FFF9EE" stroke-width="1.1" stroke-opacity="0.22"/>
      <circle cx="3" cy="3" r="1.2" fill="#FFF9EE" fill-opacity="0.34"/>
      <circle cx="13" cy="7" r="1.3" fill="#FFF9EE" fill-opacity="0.28"/>
      <circle cx="7" cy="14" r="1.1" fill="#3D322C" fill-opacity="0.10"/>
      <circle cx="15" cy="15" r="0.9" fill="#FFF9EE" fill-opacity="0.32"/>
    </pattern>

    <!-- 2. Yar\u0131 saydam katmanl\u0131 suluboya -->
    <pattern id="${prefix}_watercolor_${cKey}" width="64" height="64" patternUnits="userSpaceOnUse">
      <rect width="64" height="64" fill="#FFF9EE"/>
      <rect width="64" height="64" fill="${hex}" fill-opacity="0.46"/>
      <circle cx="18" cy="20" r="24" fill="${hex}" fill-opacity="0.26"/>
      <circle cx="50" cy="44" r="22" fill="${hex}" fill-opacity="0.22"/>
      <ellipse cx="42" cy="14" rx="20" ry="12" fill="#FFF9EE" fill-opacity="0.30"/>
      <ellipse cx="14" cy="52" rx="18" ry="11" fill="#FFF9EE" fill-opacity="0.24"/>
      <circle cx="32" cy="34" r="15" fill="${hex}" fill-opacity="0.15"/>
    </pattern>

    <!-- 3. Alt\u0131n & g\xFCm\xFC\u015F y\u0131ld\u0131z par\u0131lt\u0131l\u0131 sihirli boya -->
    <pattern id="${prefix}_sparkle_${cKey}" width="32" height="32" patternUnits="userSpaceOnUse">
      <rect width="32" height="32" fill="${hex}"/>
      <path d="M8 2 C8.5 5.6 10.4 7.5 14 8 C10.4 8.5 8.5 10.4 8 14 C7.5 10.4 5.6 8.5 2 8 C5.6 7.5 7.5 5.6 8 2 Z" fill="#FFF4B8" fill-opacity="0.96"/>
      <path d="M24 16 C24.4 18.6 25.8 20 28.4 20.4 C25.8 20.8 24.4 22.2 24 24.8 C23.6 22.2 22.2 20.8 19.6 20.4 C22.2 20 23.6 18.6 24 16 Z" fill="#F1F5F9" fill-opacity="0.92"/>
      <circle cx="24" cy="7" r="1.7" fill="#FFE066" fill-opacity="0.90"/>
      <circle cx="10" cy="25" r="1.5" fill="#FFFFFF" fill-opacity="0.86"/>
      <circle cx="17" cy="13" r="1.0" fill="#FFF9EE" fill-opacity="0.78"/>
    </pattern>

    <!-- 4. Sevimli puantiye rulosu -->
    <pattern id="${prefix}_polka_${cKey}" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="${hex}"/>
      <circle cx="6.5" cy="6.5" r="3.6" fill="#FFF9EE" fill-opacity="0.52"/>
      <circle cx="18.5" cy="18.5" r="3.6" fill="#FFF9EE" fill-opacity="0.52"/>
      <circle cx="18.5" cy="6.5" r="1.5" fill="#FFF9EE" fill-opacity="0.30"/>
      <circle cx="6.5" cy="18.5" r="1.5" fill="#FFF9EE" fill-opacity="0.30"/>
    </pattern>

    <!-- 5. G\xF6kku\u015Fa\u011F\u0131 ge\xE7i\u015Fli rulo -->
    <linearGradient id="${prefix}_rainbow_${cKey}" x1="0%" y1="0%" x2="100%" y2="100%">
      ${RAINBOW_STOPS.map(s=>`<stop offset="${s.offset}" stop-color="${s.color}"/>`).join("")}
    </linearGradient>
  `}function buildBrushFiltersSvg(prefix="bds_tex"){return`
    <filter id="${prefix}_crayon_grain" x="-4%" y="-4%" width="108%" height="108%">
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="${prefix}_watercolor_soft" x="-6%" y="-6%" width="112%" height="112%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" result="soft"/>
      <feMerge>
        <feMergeNode in="soft"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  `}function resolveRegionFill(brushId,colorHex,prefix="bds_tex"){const safeHex=sanitizeHex(colorHex);return!brushId||brushId==="flat"||!BRUSH_TEXTURES.some(b=>b.id===brushId)?safeHex:`url(#${brushFillId(brushId,safeHex,prefix)})`}function applyTextureToSvgRegion(svgEl,regionEl,brushId,colorHex,prefix="bds_tex"){if(!svgEl||!regionEl)return;const safeHex=sanitizeHex(colorHex),NS="http://www.w3.org/2000/svg";let defs=svgEl.querySelector("defs[data-bds-textures]");defs||(defs=document.createElementNS(NS,"defs"),defs.setAttribute("data-bds-textures","1"),svgEl.prepend(defs));const targetId=brushFillId(brushId,safeHex,prefix);defs.querySelector(`#${targetId}`)||defs.insertAdjacentHTML("beforeend",buildBrushDefsSvg(safeHex,prefix)),regionEl.setAttribute("fill",resolveRegionFill(brushId,safeHex,prefix)),regionEl.setAttribute("data-fill-hex",safeHex),regionEl.setAttribute("data-fill-brush",brushId)}function createCanvasBrushPattern(ctx,brushId,colorHex="#F07468"){if(!ctx||typeof document>"u")return sanitizeHex(colorHex);const hex=sanitizeHex(colorHex);if(brushId==="rainbow"){const g=ctx.createLinearGradient(0,0,ctx.canvas?.width||320,ctx.canvas?.height||320);return g.addColorStop(0,"#F07468"),g.addColorStop(.25,"#F8C957"),g.addColorStop(.52,"#7FB685"),g.addColorStop(.77,"#68B5E8"),g.addColorStop(1,"#A68CE0"),g}const tile=document.createElement("canvas"),size=brushId==="watercolor"?48:brushId==="sparkle"?32:20;tile.width=size,tile.height=size;const t=tile.getContext("2d");if(!t)return hex;if(brushId==="crayon")t.fillStyle=hex,t.globalAlpha=.92,t.fillRect(0,0,size,size),t.fillStyle="#FFF9EE",t.globalAlpha=.28,[[3,4,1.3],[11,2,1.1],[16,9,1.4],[6,15,1.2],[14,17,1]].forEach(([x,y,r])=>{t.beginPath(),t.arc(x,y,r,0,Math.PI*2),t.fill()}),t.fillStyle="#3D322C",t.globalAlpha=.1,t.fillRect(0,9,size,1.2);else if(brushId==="watercolor")t.fillStyle="#FFF9EE",t.fillRect(0,0,size,size),t.fillStyle=hex,t.globalAlpha=.45,t.fillRect(0,0,size,size),t.globalAlpha=.25,t.beginPath(),t.arc(14,16,16,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(38,34,15,0,Math.PI*2),t.fill(),t.fillStyle="#FFF9EE",t.globalAlpha=.26,t.beginPath(),t.ellipse(32,12,14,8,0,0,Math.PI*2),t.fill();else if(brushId==="sparkle"){t.fillStyle=hex,t.fillRect(0,0,size,size);const drawStar=(cx,cy,r,fill)=>{t.fillStyle=fill,t.beginPath(),t.moveTo(cx,cy-r),t.quadraticCurveTo(cx,cy,cx+r,cy),t.quadraticCurveTo(cx,cy,cx,cy+r),t.quadraticCurveTo(cx,cy,cx-r,cy),t.quadraticCurveTo(cx,cy,cx,cy-r),t.fill()};drawStar(8,8,5.5,"#FFF4B8"),drawStar(23,21,4.5,"#F1F5F9"),t.fillStyle="#FFE066",t.beginPath(),t.arc(24,7,1.6,0,Math.PI*2),t.fill()}else brushId==="polka"&&(t.fillStyle=hex,t.fillRect(0,0,size,size),t.fillStyle="#FFF9EE",t.globalAlpha=.5,t.beginPath(),t.arc(5,5,3,0,Math.PI*2),t.arc(15,15,3,0,Math.PI*2),t.fill());return ctx.createPattern(tile,"repeat")||hex}typeof window<"u"&&(window.BDS_BRUSH_TEXTURES={STORYBOOK_OUTLINE,BRUSH_TEXTURES,RAINBOW_STOPS,brushFillId,buildBrushDefsSvg,buildBrushFiltersSvg,resolveRegionFill,applyTextureToSvgRegion,createCanvasBrushPattern})})(),(function(){"use strict";const{buildBrushDefsSvg,resolveRegionFill}=window.BDS_BRUSH_TEXTURES,TEMPLATE_STROKE="#3D322C",TEMPLATE_CATEGORIES=Object.freeze([{id:"friends",trName:"Canl\u0131 Dostlar",enName:"Living Friends",count:6},{id:"vehicles",trName:"Ara\xE7lar ve Ke\u015Fif",enName:"Vehicles & Discovery",count:5},{id:"nature",trName:"Do\u011Fa ve Sihirli Yap\u0131lar",enName:"Nature & Magic",count:4}]),COLORING_TEMPLATES=Object.freeze([{id:"cat",category:"friends",wordEn:"cat",wordTr:"kedi",viewBox:"0 0 400 400",animType:"hop",pivotX:200,pivotY:325,storyRole:"companion",regions:[{id:"cat_tail",labelEn:"tail",labelTr:"kuyruk",complexity:"basic",defaultFill:"#FFFDF7",d:"M266 296 C322 294 344 236 318 206 C304 192 288 204 296 220 C308 242 296 268 260 272 Z"},{id:"cat_body",labelEn:"body",labelTr:"g\xF6vde",complexity:"basic",defaultFill:"#FFFDF7",d:"M134 224 C118 286 138 334 200 334 C262 334 282 286 266 224 C248 206 152 206 134 224 Z"},{id:"cat_belly",labelEn:"belly patch",labelTr:"kar\u0131n",complexity:"detail",mergeInto:"cat_body",defaultFill:"#FFF9EE",d:"M162 252 C154 294 170 322 200 322 C230 322 246 294 238 252 C226 238 174 238 162 252 Z"},{id:"cat_ear_l",labelEn:"left ear",labelTr:"sol kulak",complexity:"basic",defaultFill:"#FFFDF7",d:"M122 142 C110 104 114 78 128 74 C146 72 162 94 170 116 Z"},{id:"cat_ear_r",labelEn:"right ear",labelTr:"sa\u011F kulak",complexity:"basic",defaultFill:"#FFFDF7",d:"M278 142 C290 104 286 78 272 74 C254 72 238 94 230 116 Z"},{id:"cat_head",labelEn:"head",labelTr:"ba\u015F",complexity:"basic",defaultFill:"#FFFDF7",d:"M200 108 C144 108 114 142 118 184 C122 218 156 234 200 234 C244 234 278 218 282 184 C286 142 256 108 200 108 Z"},{id:"cat_collar",labelEn:"collar",labelTr:"tasma",complexity:"detail",mergeInto:"cat_body",defaultFill:"#FFF9EE",d:"M148 224 C178 242 222 242 252 224 L246 244 C218 260 182 260 154 244 Z"},{id:"cat_bell",labelEn:"bell",labelTr:"\xE7\u0131ng\u0131rak",complexity:"detail",mergeInto:"cat_collar",defaultFill:"#FFF9EE",d:"M200 248 C188 248 184 268 200 272 C216 268 212 248 200 248 Z"}],detailsSvg:`
      <ellipse cx="172" cy="172" rx="9" ry="11" fill="#3D322C"/><ellipse cx="228" cy="172" rx="9" ry="11" fill="#3D322C"/>
      <circle cx="175" cy="168" r="3.4" fill="#FFF"/><circle cx="231" cy="168" r="3.4" fill="#FFF"/>
      <ellipse cx="146" cy="190" rx="11" ry="7" fill="#F07468" opacity="0.35"/><ellipse cx="254" cy="190" rx="11" ry="7" fill="#F07468" opacity="0.35"/>
      <path d="M192 186 C196 182 204 182 208 186 C206 193 202 196 200 196 C198 196 194 193 192 186 Z" fill="#E77AA4" stroke="#3D322C" stroke-width="2.6"/>
      <path d="M200 196 C196 206 184 208 178 202 M200 196 C204 206 216 208 222 202" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M98 178 C114 180 126 182 138 184 M96 194 C112 194 126 193 138 192 M302 178 C286 180 274 182 262 184 M304 194 C288 194 274 193 262 192" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
    `},{id:"elephant",category:"friends",wordEn:"elephant",wordTr:"fil",viewBox:"0 0 400 400",animType:"hop",pivotX:200,pivotY:335,storyRole:"hero",regions:[{id:"ele_ear_l",labelEn:"left ear",labelTr:"sol kulak",complexity:"basic",defaultFill:"#FFFDF7",d:"M122 134 C60 112 44 202 86 238 C112 256 138 230 136 182 Z"},{id:"ele_ear_r",labelEn:"right ear",labelTr:"sa\u011F kulak",complexity:"basic",defaultFill:"#FFFDF7",d:"M278 134 C340 112 356 202 314 238 C288 256 262 230 264 182 Z"},{id:"ele_body",labelEn:"body",labelTr:"g\xF6vde",complexity:"basic",defaultFill:"#FFFDF7",d:"M128 214 C112 288 134 340 200 340 C266 340 288 288 272 214 Z"},{id:"ele_head",labelEn:"head and trunk",labelTr:"ba\u015F ve hortum",complexity:"basic",defaultFill:"#FFFDF7",d:"M200 104 C144 104 120 144 126 190 C130 222 158 236 184 236 C182 272 204 298 232 288 C246 282 244 260 228 260 C216 260 212 248 216 236 C244 234 270 218 274 190 C280 144 256 104 200 104 Z"},{id:"ele_hat",labelEn:"party hat",labelTr:"\u015Fapka",complexity:"detail",mergeInto:"ele_head",defaultFill:"#FFF9EE",d:"M162 110 C176 74 188 56 200 48 C212 56 224 74 238 110 C214 102 186 102 162 110 Z"},{id:"ele_blanket",labelEn:"belly heart",labelTr:"kalp desen",complexity:"detail",mergeInto:"ele_body",defaultFill:"#FFF9EE",d:"M200 308 C178 292 168 274 180 264 C190 256 198 264 200 270 C202 264 210 256 220 264 C232 274 222 292 200 308 Z"}],detailsSvg:`
      <ellipse cx="172" cy="174" rx="8.5" ry="10.5" fill="#3D322C"/><ellipse cx="228" cy="174" rx="8.5" ry="10.5" fill="#3D322C"/>
      <circle cx="175" cy="170" r="3.2" fill="#FFF"/><circle cx="231" cy="170" r="3.2" fill="#FFF"/>
      <ellipse cx="152" cy="196" rx="11" ry="7" fill="#F07468" opacity="0.35"/><ellipse cx="248" cy="196" rx="11" ry="7" fill="#F07468" opacity="0.35"/>
      <path d="M192 252 Q204 254 212 248 M198 268 Q210 270 218 264" fill="none" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
      <circle cx="200" cy="44" r="9" fill="#F8C957" stroke="#3D322C" stroke-width="3.2"/>
    `},{id:"butterfly",category:"friends",wordEn:"butterfly",wordTr:"kelebek",viewBox:"0 0 400 400",animType:"fly",pivotX:200,pivotY:200,storyRole:"companion",regions:[{id:"bf_wing_tl",labelEn:"top left wing",labelTr:"\xFCst sol kanat",complexity:"basic",defaultFill:"#FFFDF7",d:"M190 174 C146 82 54 88 64 176 C70 222 134 220 186 200 Z"},{id:"bf_wing_tr",labelEn:"top right wing",labelTr:"\xFCst sa\u011F kanat",complexity:"basic",defaultFill:"#FFFDF7",d:"M210 174 C254 82 346 88 336 176 C330 222 266 220 214 200 Z"},{id:"bf_wing_bl",labelEn:"bottom left wing",labelTr:"alt sol kanat",complexity:"basic",defaultFill:"#FFFDF7",d:"M186 206 C122 214 86 278 124 308 C156 332 186 290 192 238 Z"},{id:"bf_wing_br",labelEn:"bottom right wing",labelTr:"alt sa\u011F kanat",complexity:"basic",defaultFill:"#FFFDF7",d:"M214 206 C278 214 314 278 276 308 C244 332 214 290 208 238 Z"},{id:"bf_spot_l",labelEn:"left wing spot",labelTr:"sol kanat bene\u011Fi",complexity:"detail",mergeInto:"bf_wing_tl",defaultFill:"#FFF9EE",d:"M122 138 C100 138 96 172 118 178 C140 184 146 142 122 138 Z"},{id:"bf_spot_r",labelEn:"right wing spot",labelTr:"sa\u011F kanat bene\u011Fi",complexity:"detail",mergeInto:"bf_wing_tr",defaultFill:"#FFF9EE",d:"M278 138 C300 138 304 172 282 178 C260 184 254 142 278 138 Z"},{id:"bf_body",labelEn:"body",labelTr:"g\xF6vde",complexity:"basic",defaultFill:"#FFF9EE",d:"M200 116 C214 116 216 158 214 218 C212 276 208 308 200 308 C192 308 188 276 186 218 C184 158 186 116 200 116 Z"}],detailsSvg:`
      <path d="M192 122 C178 88 158 76 146 84 M208 122 C222 88 242 76 254 84" fill="none" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
      <circle cx="146" cy="84" r="6" fill="#F8C957" stroke="#3D322C" stroke-width="3"/><circle cx="254" cy="84" r="6" fill="#F8C957" stroke="#3D322C" stroke-width="3"/>
      <circle cx="194" cy="140" r="3.6" fill="#3D322C"/><circle cx="206" cy="140" r="3.6" fill="#3D322C"/>
      <path d="M194 152 Q200 158 206 152" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
    `},{id:"turtle",category:"friends",wordEn:"turtle",wordTr:"kaplumba\u011Fa",viewBox:"0 0 400 400",animType:"swim",pivotX:200,pivotY:265,storyRole:"companion",regions:[{id:"tur_legs",labelEn:"flippers",labelTr:"ayaklar",complexity:"basic",defaultFill:"#FFFDF7",d:"M110 264 C94 298 112 318 140 314 C156 312 162 290 156 268 Z M234 268 C228 290 234 312 250 314 C278 318 296 298 280 264 Z"},{id:"tur_head",labelEn:"head",labelTr:"ba\u015F",complexity:"basic",defaultFill:"#FFFDF7",d:"M272 216 C298 184 344 186 350 222 C354 252 324 268 286 262 Z"},{id:"tur_shell",labelEn:"shell",labelTr:"kabuk",complexity:"basic",defaultFill:"#FFFDF7",d:"M78 262 C82 162 146 128 200 128 C256 128 308 168 302 262 C256 276 124 276 78 262 Z"},{id:"tur_patch_c",labelEn:"center shell patch",labelTr:"orta kabuk deseni",complexity:"detail",mergeInto:"tur_shell",defaultFill:"#FFF9EE",d:"M164 176 C182 160 218 160 236 176 C244 202 238 228 220 238 C196 244 174 238 162 224 C154 208 156 190 164 176 Z"},{id:"tur_rim",labelEn:"shell rim",labelTr:"kabuk kenar\u0131",complexity:"detail",mergeInto:"tur_shell",defaultFill:"#FFF9EE",d:"M74 252 C132 264 252 264 306 252 C308 268 294 278 272 280 C216 286 154 286 106 280 C84 278 72 268 74 252 Z"}],detailsSvg:`
      <ellipse cx="322" cy="216" rx="7" ry="8.5" fill="#3D322C"/><circle cx="324" cy="213" r="2.6" fill="#FFF"/>
      <ellipse cx="318" cy="234" rx="8" ry="5" fill="#F07468" opacity="0.38"/>
      <path d="M312 242 Q328 250 340 240" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M84 252 C64 250 56 262 68 268" fill="none" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
    `},{id:"bird",category:"friends",wordEn:"bird",wordTr:"ku\u015F",viewBox:"0 0 400 400",animType:"fly",pivotX:200,pivotY:220,storyRole:"companion",regions:[{id:"bird_tail",labelEn:"tail feathers",labelTr:"kuyruk",complexity:"basic",defaultFill:"#FFFDF7",d:"M122 224 C84 214 58 232 62 254 C74 268 98 268 128 256 Z"},{id:"bird_body",labelEn:"body",labelTr:"g\xF6vde",complexity:"basic",defaultFill:"#FFFDF7",d:"M120 222 C116 142 178 108 238 118 C286 126 308 172 296 226 C284 276 230 296 176 290 C138 286 122 260 120 222 Z"},{id:"bird_wing",labelEn:"wing",labelTr:"kanat",complexity:"basic",defaultFill:"#FFF9EE",d:"M158 196 C194 176 244 188 248 224 C250 254 206 268 164 254 C146 248 144 208 158 196 Z"},{id:"bird_crest",labelEn:"crest",labelTr:"tepe t\xFCy\xFC",complexity:"detail",mergeInto:"bird_body",defaultFill:"#FFF9EE",d:"M198 118 C192 88 214 78 224 94 C236 80 252 94 240 118 Z"},{id:"bird_beak",labelEn:"beak",labelTr:"gaga",complexity:"detail",mergeInto:"bird_wing",defaultFill:"#FFF9EE",d:"M294 174 C318 174 338 184 342 194 C332 206 312 208 292 202 Z"}],detailsSvg:`
      <ellipse cx="262" cy="170" rx="8" ry="9.5" fill="#3D322C"/><circle cx="265" cy="166" r="3" fill="#FFF"/>
      <ellipse cx="250" cy="190" rx="10" ry="6.5" fill="#F07468" opacity="0.38"/>
      <path d="M188 290 L182 328 M182 328 L168 334 M182 328 L194 334 M228 288 L234 328 M234 328 L220 334 M234 328 L248 334" fill="none" stroke="#3D322C" stroke-width="4.2" stroke-linecap="round"/>
    `},{id:"fox",category:"friends",wordEn:"fox",wordTr:"tilki",viewBox:"0 0 400 400",animType:"hop",pivotX:200,pivotY:325,storyRole:"hero",regions:[{id:"fox_tail",labelEn:"fluffy tail",labelTr:"kabar\u0131k kuyruk",complexity:"basic",defaultFill:"#FFFDF7",d:"M252 292 C318 302 356 246 336 196 C322 172 288 188 278 226 C272 252 260 272 246 278 Z"},{id:"fox_tail_tip",labelEn:"tail tip",labelTr:"kuyruk ucu",complexity:"detail",mergeInto:"fox_tail",defaultFill:"#FFF9EE",d:"M316 184 C334 184 346 202 340 226 C322 224 306 214 298 198 C302 188 308 184 316 184 Z"},{id:"fox_body",labelEn:"body",labelTr:"g\xF6vde",complexity:"basic",defaultFill:"#FFFDF7",d:"M136 226 C122 284 142 332 200 332 C258 332 278 284 264 226 Z"},{id:"fox_ear_l",labelEn:"left ear",labelTr:"sol kulak",complexity:"basic",defaultFill:"#FFFDF7",d:"M116 140 C102 96 108 66 126 64 C146 64 166 90 174 116 Z"},{id:"fox_ear_r",labelEn:"right ear",labelTr:"sa\u011F kulak",complexity:"basic",defaultFill:"#FFFDF7",d:"M284 140 C298 96 292 66 274 64 C254 64 234 90 226 116 Z"},{id:"fox_head",labelEn:"head",labelTr:"ba\u015F",complexity:"basic",defaultFill:"#FFFDF7",d:"M200 106 C140 106 106 146 114 184 C122 214 166 238 200 238 C234 238 278 214 286 184 C294 146 260 106 200 106 Z"},{id:"fox_cheeks",labelEn:"cheeks",labelTr:"yanaklar",complexity:"detail",mergeInto:"fox_head",defaultFill:"#FFF9EE",d:"M116 182 C146 176 174 196 200 236 C162 236 122 214 116 182 Z M284 182 C254 176 226 196 200 236 C238 236 278 214 284 182 Z"}],detailsSvg:`
      <ellipse cx="168" cy="172" rx="8" ry="10" fill="#3D322C"/><ellipse cx="232" cy="172" rx="8" ry="10" fill="#3D322C"/>
      <circle cx="171" cy="168" r="3" fill="#FFF"/><circle cx="235" cy="168" r="3" fill="#FFF"/>
      <ellipse cx="200" cy="212" rx="9" ry="7" fill="#3D322C"/>
      <path d="M188 224 Q200 232 212 224" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
    `},{id:"rocket",category:"vehicles",wordEn:"rocket",wordTr:"roket",viewBox:"0 0 400 400",animType:"fly",pivotX:200,pivotY:205,storyRole:"vehicle",regions:[{id:"rkt_fin_l",labelEn:"left fin",labelTr:"sol kanat\xE7\u0131k",complexity:"basic",defaultFill:"#FFFDF7",d:"M144 236 C104 256 92 292 104 316 C122 308 142 294 154 282 Z"},{id:"rkt_fin_r",labelEn:"right fin",labelTr:"sa\u011F kanat\xE7\u0131k",complexity:"basic",defaultFill:"#FFFDF7",d:"M256 236 C296 256 308 292 296 316 C278 308 258 294 246 282 Z"},{id:"rkt_body",labelEn:"rocket body",labelTr:"roket g\xF6vdesi",complexity:"basic",defaultFill:"#FFFDF7",d:"M200 54 C154 98 140 176 146 284 L254 284 C260 176 246 98 200 54 Z"},{id:"rkt_nose",labelEn:"nose cone",labelTr:"burun",complexity:"basic",defaultFill:"#FFF9EE",d:"M200 54 C178 76 164 102 156 128 C184 120 216 120 244 128 C236 102 222 76 200 54 Z"},{id:"rkt_window",labelEn:"window",labelTr:"pencere",complexity:"detail",mergeInto:"rkt_body",defaultFill:"#FFF9EE",d:"M200 154 C176 154 166 172 166 188 C166 208 180 222 200 222 C220 222 234 208 234 188 C234 172 224 154 200 154 Z"},{id:"rkt_flame",labelEn:"flame",labelTr:"alev",complexity:"detail",mergeInto:"rkt_nose",defaultFill:"#FFF9EE",d:"M168 284 C160 322 182 350 200 364 C218 350 240 322 232 284 Z"}],detailsSvg:`
      <circle cx="200" cy="188" r="22" fill="none" stroke="#3D322C" stroke-width="3.2" opacity="0.5"/>
      <path d="M188 182 C192 174 202 172 210 176" fill="none" stroke="#FFF" stroke-width="4" stroke-linecap="round"/>
      <path d="M90 116 L94 126 L104 128 L95 134 L97 144 L90 138 L83 144 L85 134 L76 128 L86 126 Z" fill="#F8C957" stroke="#3D322C" stroke-width="2.4"/>
      <circle cx="312" cy="128" r="6" fill="#F8C957" stroke="#3D322C" stroke-width="2.4"/>
    `},{id:"boat",category:"vehicles",wordEn:"boat",wordTr:"yelkenli tekne",viewBox:"0 0 400 400",animType:"swim",pivotX:200,pivotY:285,storyRole:"vehicle",regions:[{id:"boat_sail_l",labelEn:"big sail",labelTr:"b\xFCy\xFCk yelken",complexity:"basic",defaultFill:"#FFFDF7",d:"M198 76 C142 118 112 184 106 234 C142 226 174 226 198 232 Z"},{id:"boat_sail_r",labelEn:"small sail",labelTr:"k\xFC\xE7\xFCk yelken",complexity:"basic",defaultFill:"#FFF9EE",d:"M210 104 C252 138 278 186 286 232 C258 226 232 226 210 232 Z"},{id:"boat_flag",labelEn:"flag",labelTr:"bayrak",complexity:"detail",mergeInto:"boat_sail_r",defaultFill:"#FFF9EE",d:"M200 62 C222 56 244 62 254 72 C240 82 220 84 200 82 Z"},{id:"boat_hull",labelEn:"boat hull",labelTr:"tekne g\xF6vdesi",complexity:"basic",defaultFill:"#FFFDF7",d:"M72 248 C134 258 266 258 328 248 C316 296 284 324 200 324 C116 324 84 296 72 248 Z"},{id:"boat_stripe",labelEn:"stripe",labelTr:"\u015Ferit",complexity:"detail",mergeInto:"boat_hull",defaultFill:"#FFF9EE",d:"M82 276 C142 286 258 286 318 276 L312 294 C254 304 146 304 88 294 Z"}],detailsSvg:`
      <path d="M204 60 L204 252" stroke="#3D322C" stroke-width="6" stroke-linecap="round"/>
      <circle cx="152" cy="272" r="8" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <circle cx="248" cy="272" r="8" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <path d="M62 336 Q96 322 130 336 T198 336 T266 336 T338 336" fill="none" stroke="#68B5E8" stroke-width="5" stroke-linecap="round"/>
    `},{id:"train",category:"vehicles",wordEn:"train",wordTr:"tren",viewBox:"0 0 400 400",animType:"hop",pivotX:200,pivotY:300,storyRole:"vehicle",regions:[{id:"trn_chimney",labelEn:"chimney",labelTr:"baca",complexity:"detail",mergeInto:"trn_boiler",defaultFill:"#FFF9EE",d:"M252 130 L294 130 L286 184 L260 184 Z"},{id:"trn_cabin",labelEn:"cabin",labelTr:"kabin",complexity:"basic",defaultFill:"#FFFDF7",d:"M84 144 C84 134 176 134 176 144 L176 286 L84 286 Z"},{id:"trn_roof",labelEn:"roof",labelTr:"\xE7at\u0131",complexity:"detail",mergeInto:"trn_cabin",defaultFill:"#FFF9EE",d:"M70 146 C96 122 164 122 190 146 Z"},{id:"trn_boiler",labelEn:"engine",labelTr:"lokomotif",complexity:"basic",defaultFill:"#FFFDF7",d:"M176 184 L310 184 C326 184 334 202 334 234 L334 286 L176 286 Z"},{id:"trn_wheels",labelEn:"wheels",labelTr:"tekerlekler",complexity:"basic",defaultFill:"#FFF9EE",d:"M126 266 C100 266 94 316 126 322 C158 316 152 266 126 266 Z M224 274 C202 274 198 316 224 322 C250 316 246 274 224 274 Z M296 274 C274 274 270 316 296 322 C322 316 318 274 296 274 Z"}],detailsSvg:`
      <rect x="104" y="166" width="52" height="46" rx="10" fill="#E6F5FF" stroke="#3D322C" stroke-width="3.6"/>
      <path d="M278 118 C272 94 300 84 312 96 C326 84 352 94 344 114 C334 128 296 126 278 118 Z" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <circle cx="126" cy="294" r="10" fill="#3D322C" opacity="0.25"/><circle cx="224" cy="298" r="8" fill="#3D322C" opacity="0.25"/><circle cx="296" cy="298" r="8" fill="#3D322C" opacity="0.25"/>
      <path d="M56 326 L348 326" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round"/>
    `},{id:"hot_air_balloon",category:"vehicles",wordEn:"hot air balloon",wordTr:"s\u0131cak hava balonu",viewBox:"0 0 400 400",animType:"float",pivotX:200,pivotY:195,storyRole:"vehicle",regions:[{id:"hab_left",labelEn:"left panel",labelTr:"sol dilim",complexity:"basic",defaultFill:"#FFFDF7",d:"M198 56 C126 56 88 114 96 176 C104 226 144 256 172 272 L182 272 C158 220 152 134 198 56 Z"},{id:"hab_center",labelEn:"center panel",labelTr:"orta dilim",complexity:"basic",defaultFill:"#FFF9EE",d:"M200 56 C154 134 160 220 182 272 L218 272 C240 220 246 134 200 56 Z"},{id:"hab_right",labelEn:"right panel",labelTr:"sa\u011F dilim",complexity:"basic",defaultFill:"#FFFDF7",d:"M202 56 C248 134 242 220 218 272 L228 272 C256 256 296 226 304 176 C312 114 274 56 202 56 Z"},{id:"hab_band",labelEn:"ribbon band",labelTr:"ku\u015Fak",complexity:"detail",mergeInto:"hab_center",defaultFill:"#FFF9EE",d:"M98 168 C156 182 244 182 302 168 L298 194 C242 208 158 208 102 194 Z"},{id:"hab_basket",labelEn:"basket",labelTr:"sepet",complexity:"basic",defaultFill:"#FFF9EE",d:"M166 304 L234 304 L226 352 C210 356 190 356 174 352 Z"}],detailsSvg:`
      <path d="M174 272 L176 304 M226 272 L224 304 M200 272 L200 304" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M170 320 L230 320 M172 336 L228 336" stroke="#3D322C" stroke-width="2.4" opacity="0.55"/>
    `},{id:"submarine",category:"vehicles",wordEn:"submarine",wordTr:"denizalt\u0131",viewBox:"0 0 400 400",animType:"swim",pivotX:200,pivotY:235,storyRole:"vehicle",regions:[{id:"sub_tower",labelEn:"tower",labelTr:"kule",complexity:"basic",defaultFill:"#FFFDF7",d:"M164 166 C164 134 226 134 226 166 L226 196 L164 196 Z"},{id:"sub_hull",labelEn:"hull",labelTr:"g\xF6vde",complexity:"basic",defaultFill:"#FFFDF7",d:"M78 242 C78 194 140 182 214 182 C288 182 332 202 332 242 C332 284 282 302 212 302 C142 302 78 290 78 242 Z"},{id:"sub_prop",labelEn:"propeller",labelTr:"pervane",complexity:"detail",mergeInto:"sub_tower",defaultFill:"#FFF9EE",d:"M62 214 C48 214 48 242 66 242 C48 242 48 270 62 270 C74 268 78 254 78 242 C78 230 74 216 62 214 Z"},{id:"sub_win_1",labelEn:"front window",labelTr:"\xF6n pencere",complexity:"detail",mergeInto:"sub_hull",defaultFill:"#FFF9EE",d:"M252 220 C234 220 230 258 252 262 C274 258 270 220 252 220 Z"},{id:"sub_win_2",labelEn:"middle window",labelTr:"orta pencere",complexity:"detail",mergeInto:"sub_hull",defaultFill:"#FFF9EE",d:"M190 220 C172 220 168 258 190 262 C212 258 208 220 190 220 Z"}],detailsSvg:`
      <path d="M196 140 L196 104 C196 92 212 92 224 94" fill="none" stroke="#3D322C" stroke-width="7" stroke-linecap="round"/>
      <circle cx="114" cy="156" r="8" fill="#E6F5FF" stroke="#3D322C" stroke-width="2.6"/>
      <circle cx="96" cy="128" r="12" fill="#E6F5FF" stroke="#3D322C" stroke-width="2.6"/>
      <circle cx="132" cy="112" r="6" fill="#E6F5FF" stroke="#3D322C" stroke-width="2.4"/>
    `},{id:"sunflower",category:"nature",wordEn:"sunflower",wordTr:"ay\xE7i\xE7e\u011Fi",viewBox:"0 0 400 400",animType:"sway",pivotX:200,pivotY:355,storyRole:"companion",regions:[{id:"sf_stem",labelEn:"stem and leaves",labelTr:"g\xF6vde ve yapraklar",complexity:"basic",defaultFill:"#FFFDF7",d:"M192 232 L208 232 L210 356 L190 356 Z M192 288 C144 268 118 286 126 310 C142 328 176 320 192 308 Z M208 278 C256 258 282 276 274 300 C258 318 224 310 208 298 Z"},{id:"sf_petals_outer",labelEn:"petals",labelTr:"yaprak ta\xE7lar\u0131",complexity:"basic",defaultFill:"#FFFDF7",d:"M200 54 C216 54 226 86 222 108 C242 94 274 88 284 102 C292 116 274 142 256 154 C280 156 306 172 302 188 C298 204 270 210 248 206 C264 224 272 252 258 264 C244 274 218 258 204 242 C196 264 176 280 162 272 C148 264 152 234 162 214 C140 220 112 214 106 198 C100 182 122 162 144 156 C126 144 112 118 122 104 C132 90 164 96 182 110 C176 88 184 54 200 54 Z"},{id:"sf_center",labelEn:"flower face",labelTr:"\xE7i\xE7ek g\xF6be\u011Fi",complexity:"basic",defaultFill:"#FFF9EE",d:"M200 118 C162 118 142 146 144 176 C146 208 170 228 200 228 C230 228 254 208 256 176 C258 146 238 118 200 118 Z"}],detailsSvg:`
      <circle cx="182" cy="168" r="6.5" fill="#3D322C"/><circle cx="218" cy="168" r="6.5" fill="#3D322C"/>
      <circle cx="184" cy="165" r="2.2" fill="#FFF"/><circle cx="220" cy="165" r="2.2" fill="#FFF"/>
      <ellipse cx="166" cy="184" rx="9" ry="5.5" fill="#F07468" opacity="0.38"/><ellipse cx="234" cy="184" rx="9" ry="5.5" fill="#F07468" opacity="0.38"/>
      <path d="M186 190 Q200 202 214 190" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
    `},{id:"mushroom_house",category:"nature",wordEn:"mushroom house",wordTr:"mantar ev",viewBox:"0 0 400 400",animType:"sway",pivotX:200,pivotY:345,storyRole:"hero",regions:[{id:"mh_wall",labelEn:"house wall",labelTr:"ev duvar\u0131",complexity:"basic",defaultFill:"#FFFDF7",d:"M126 206 L274 206 C284 268 292 326 276 344 L124 344 C108 326 116 268 126 206 Z"},{id:"mh_cap",labelEn:"mushroom roof",labelTr:"mantar \xE7at\u0131",complexity:"basic",defaultFill:"#FFFDF7",d:"M62 212 C72 106 140 66 200 66 C260 66 328 106 338 212 C264 226 136 226 62 212 Z"},{id:"mh_spots",labelEn:"roof spots",labelTr:"\xE7at\u0131 benekleri",complexity:"detail",mergeInto:"mh_cap",defaultFill:"#FFF9EE",d:"M132 134 C112 134 108 166 130 170 C152 174 154 134 132 134 Z M214 102 C194 102 192 134 214 138 C236 142 236 102 214 102 Z M276 148 C258 148 256 178 276 182 C296 184 296 148 276 148 Z"},{id:"mh_door",labelEn:"door",labelTr:"kap\u0131",complexity:"basic",defaultFill:"#FFF9EE",d:"M172 344 L172 268 C172 246 228 246 228 268 L228 344 Z"},{id:"mh_window",labelEn:"round window",labelTr:"pencere",complexity:"detail",mergeInto:"mh_door",defaultFill:"#FFF9EE",d:"M246 248 C230 248 228 276 246 278 C264 276 262 248 246 248 Z"}],detailsSvg:`
      <circle cx="214" cy="302" r="5" fill="#3D322C"/>
      <path d="M246 248 L246 278 M232 263 L260 263" stroke="#3D322C" stroke-width="2.6"/>
      <path d="M90 344 C132 338 268 338 310 344" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
    `},{id:"rainbow_cloud",category:"nature",wordEn:"rainbow cloud",wordTr:"g\xF6kku\u015Fa\u011F\u0131 bulutu",viewBox:"0 0 400 400",animType:"float",pivotX:200,pivotY:215,storyRole:"companion",regions:[{id:"rc_arc_1",labelEn:"outer rainbow band",labelTr:"d\u0131\u015F g\xF6kku\u015Fa\u011F\u0131 \u015Feridi",complexity:"basic",defaultFill:"#FFFDF7",d:"M62 246 C62 126 124 72 200 72 C276 72 338 126 338 246 L306 246 C306 148 258 104 200 104 C142 104 94 148 94 246 Z"},{id:"rc_arc_2",labelEn:"middle rainbow band",labelTr:"orta g\xF6kku\u015Fa\u011F\u0131 \u015Feridi",complexity:"basic",defaultFill:"#FFF9EE",d:"M94 246 C94 148 142 104 200 104 C258 104 306 148 306 246 L274 246 C274 170 240 136 200 136 C160 136 126 170 126 246 Z"},{id:"rc_arc_3",labelEn:"inner rainbow band",labelTr:"i\xE7 g\xF6kku\u015Fa\u011F\u0131 \u015Feridi",complexity:"detail",mergeInto:"rc_arc_2",defaultFill:"#FFFDF7",d:"M126 246 C126 170 160 136 200 136 C240 136 274 170 274 246 L242 246 C242 192 222 168 200 168 C178 168 158 192 158 246 Z"},{id:"rc_cloud_l",labelEn:"left cloud",labelTr:"sol bulut",complexity:"basic",defaultFill:"#FFFDF7",d:"M48 264 C44 234 72 216 96 226 C112 204 150 212 156 240 C172 246 172 280 148 286 L68 286 C52 286 48 276 48 264 Z"},{id:"rc_cloud_r",labelEn:"right cloud",labelTr:"sa\u011F bulut",complexity:"basic",defaultFill:"#FFFDF7",d:"M244 264 C240 234 268 216 292 226 C308 204 346 212 352 240 C368 246 368 280 344 286 L264 286 C248 286 244 276 244 264 Z"}],detailsSvg:`
      <circle cx="96" cy="256" r="4.5" fill="#3D322C"/><circle cx="124" cy="256" r="4.5" fill="#3D322C"/>
      <path d="M104 266 Q110 272 116 266" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
      <circle cx="292" cy="256" r="4.5" fill="#3D322C"/><circle cx="320" cy="256" r="4.5" fill="#3D322C"/>
      <path d="M300 266 Q306 272 312 266" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
    `},{id:"apple_tree",category:"nature",wordEn:"apple tree",wordTr:"elma a\u011Fac\u0131",viewBox:"0 0 400 400",animType:"sway",pivotX:200,pivotY:350,storyRole:"companion",regions:[{id:"at_trunk",labelEn:"tree trunk",labelTr:"a\u011Fa\xE7 g\xF6vdesi",complexity:"basic",defaultFill:"#FFFDF7",d:"M162 350 C174 308 176 264 172 226 L228 226 C224 264 228 308 242 350 C216 344 184 344 162 350 Z"},{id:"at_canopy",labelEn:"leaves",labelTr:"yapraklar",complexity:"basic",defaultFill:"#FFFDF7",d:"M86 196 C64 150 100 94 152 104 C172 56 242 52 268 96 C320 94 346 144 324 192 C334 228 296 258 254 252 C226 268 174 268 146 252 C104 256 76 228 86 196 Z"},{id:"at_apple_1",labelEn:"left apple",labelTr:"sol elma",complexity:"detail",mergeInto:"at_canopy",defaultFill:"#FFF9EE",d:"M146 154 C128 154 126 188 146 192 C166 188 164 154 146 154 Z"},{id:"at_apple_2",labelEn:"top apple",labelTr:"\xFCst elma",complexity:"detail",mergeInto:"at_canopy",defaultFill:"#FFF9EE",d:"M216 112 C198 112 196 146 216 150 C236 146 234 112 216 112 Z"},{id:"at_apple_3",labelEn:"right apple",labelTr:"sa\u011F elma",complexity:"detail",mergeInto:"at_canopy",defaultFill:"#FFF9EE",d:"M262 178 C244 178 242 212 262 216 C282 212 280 178 262 178 Z"}],detailsSvg:`
      <path d="M146 154 L148 144 M216 112 L218 102 M262 178 L264 168" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="200" cy="284" rx="11" ry="14" fill="#3D322C" opacity="0.22"/>
      <path d="M114 350 C162 342 238 342 286 350" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
    `}]);function getTemplateById(id){return COLORING_TEMPLATES.find(t=>t.id===id)||COLORING_TEMPLATES[0]}function renderTemplateSvg(templateOrId,{fills={},age=5,uid="tpl",includeDefs=!0}={}){const tpl=typeof templateOrId=="string"?getTemplateById(templateOrId):templateOrId,simplify=age<=4,uniqueHexes=new Set;Object.values(fills||{}).forEach(f=>{f&&f.hex&&uniqueHexes.add(f.hex)});const defsMarkup=includeDefs?`<defs data-bds-textures="1">${[...uniqueHexes].map(hex=>buildBrushDefsSvg(hex,uid)).join("")}</defs>`:"",regionsMarkup=tpl.regions.map(reg=>{const effectiveRegionId=simplify&&reg.complexity==="detail"&&reg.mergeInto?reg.mergeInto:reg.id,fillObj=fills[effectiveRegionId]||fills[reg.id],fillAttr=fillObj?resolveRegionFill(fillObj.brush,fillObj.hex,uid):reg.defaultFill;return`<path
        d="${reg.d}"
        fill="${fillAttr}"
        stroke="${TEMPLATE_STROKE}"
        stroke-width="4.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        data-region-id="${reg.id}"
        data-target-region="${effectiveRegionId}"
        data-label-en="${reg.labelEn}"
        data-label-tr="${reg.labelTr}"
        data-complexity="${reg.complexity}"
      />`}).join(`
`);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${tpl.viewBox}" data-template-id="${tpl.id}" data-anim-type="${tpl.animType}" role="img" aria-label="${tpl.wordTr}">${defsMarkup}${regionsMarkup}<g pointer-events="none">${tpl.detailsSvg}</g></svg>`}typeof window<"u"&&(window.BDS_COLORING_TEMPLATES={TEMPLATE_STROKE,TEMPLATE_CATEGORIES,COLORING_TEMPLATES,getTemplateById,renderTemplateSvg})})(),(function(){"use strict";const PAINTED_CREATIONS_KEY_PREFIX="bds_paintedCreations_v1_",BOBO_COLOR_TABLE=Object.freeze([{en:"red",tr:"k\u0131rm\u0131z\u0131",rgb:[240,116,104]},{en:"orange",tr:"turuncu",rgb:[245,155,86]},{en:"yellow",tr:"sar\u0131",rgb:[248,201,87]},{en:"green",tr:"ye\u015Fil",rgb:[127,182,133]},{en:"blue",tr:"mavi",rgb:[104,181,232]},{en:"purple",tr:"mor",rgb:[166,140,224]},{en:"pink",tr:"pembe",rgb:[231,122,164]},{en:"brown",tr:"kahverengi",rgb:[168,116,79]},{en:"black",tr:"siyah",rgb:[61,50,44]}]);function hexToRgb(hex){const clean=String(hex||"").replace("#",""),full=clean.length===3?clean.split("").map(c=>c+c).join(""):clean;if(full.length!==6)return null;const n=parseInt(full,16);return Number.isNaN(n)?null:[n>>16&255,n>>8&255,n&255]}function nearestColorName(hex){const rgb=hexToRgb(hex);if(!rgb)return{en:"colorful",tr:"renkli"};let best=BOBO_COLOR_TABLE[0],bestDist=1/0;for(const c of BOBO_COLOR_TABLE){const d=(c.rgb[0]-rgb[0])**2+(c.rgb[1]-rgb[1])**2+(c.rgb[2]-rgb[2])**2;d<bestDist&&(bestDist=d,best=c)}return{en:best.en,tr:best.tr}}function extractDominantColors(fills={}){const entries=Object.values(fills||{}).filter(Boolean);if(entries.length===0)return{dominantColors:[],dominantColorsTr:[],usedRainbow:!1,usedSparkle:!1};const usedRainbow=entries.some(e=>e.brush==="rainbow"),usedSparkle=entries.some(e=>e.brush==="sparkle"),counts=new Map;for(const item of entries){if(item.brush==="rainbow"){counts.set("rainbow",(counts.get("rainbow")||0)+1.5);continue}const named=nearestColorName(item.hex);counts.set(named.en,(counts.get(named.en)||0)+1)}const sortedEn=[...counts.entries()].sort((a,b)=>b[1]-a[1]).slice(0,2).map(([k])=>k),trMap={rainbow:"g\xF6kku\u015Fa\u011F\u0131"};return BOBO_COLOR_TABLE.forEach(c=>{trMap[c.en]=c.tr}),{dominantColors:sortedEn,dominantColorsTr:sortedEn.map(en=>trMap[en]||"renkli"),usedRainbow,usedSparkle}}function generateNaturalPraise({wordEn="friend",wordTr="dost",dominantColors=[],dominantColorsTr=[],usedSparkle=!1,age=5}={}){const cleanEn=String(wordEn).trim(),cleanTr=String(wordTr).trim(),colorsEn=dominantColors.filter(Boolean).slice(0,2),trLookup={red:"k\u0131rm\u0131z\u0131",orange:"turuncu",yellow:"sar\u0131",green:"ye\u015Fil",blue:"mavi",purple:"mor",pink:"pembe",brown:"kahverengi",black:"siyah",rainbow:"g\xF6kku\u015Fa\u011F\u0131"},colorsTr=dominantColorsTr.length>0?dominantColorsTr.slice(0,2):colorsEn.map(c=>trLookup[c]||"renkli");if(colorsEn.length===0)return{en:`Let us paint the ${cleanEn} together!`,tr:`Hadi ${cleanTr} resmini birlikte boyayal\u0131m!`,shortEn:cleanEn};const adjEn=colorsEn.length===2?`${colorsEn[0]} and ${colorsEn[1]}`:colorsEn[0],adjTr=colorsTr.length===2?`${colorsTr[0]} ve ${colorsTr[1]}`:colorsTr[0],capTr=adjTr[0].toLocaleUpperCase("tr")+adjTr.slice(1),article=/^[aeiou]/i.test(adjEn)?"An":"A";if(age<=4)return{en:`${article} ${adjEn} ${cleanEn}! Yay!`,tr:`${capTr} bir ${cleanTr}! Ya\u015Fas\u0131n!`,shortEn:`${adjEn} ${cleanEn}`};const tailEn=usedSparkle?`Look how your ${cleanEn} sparkles!`:`What a happy ${cleanEn}!`,tailTr=usedSparkle?`Bak, ${cleanTr} \u0131\u015F\u0131l \u0131\u015F\u0131l parl\u0131yor!`:`Ne ne\u015Feli bir ${cleanTr}!`;return{en:`${article} ${adjEn} ${cleanEn}! ${tailEn}`,tr:`${capTr} bir ${cleanTr}! ${tailTr}`,shortEn:`${adjEn} ${cleanEn}`}}function serializeSvgToDataUrl(svgMarkup){const clean=String(svgMarkup||"").trim();return clean?`data:image/svg+xml;charset=utf-8,${encodeURIComponent(clean)}`:""}function buildPaintedCreationRecord({template,fills,svgMarkup,age=5,createdAt=Date.now()}){const{dominantColors,dominantColorsTr,usedSparkle}=extractDominantColors(fills),praise=generateNaturalPraise({wordEn:template.wordEn,wordTr:template.wordTr,dominantColors,dominantColorsTr,usedSparkle,age});return{id:`pc_${template.id}_${createdAt}`,templateId:template.id,wordEn:template.wordEn,wordTr:template.wordTr,dominantColors,svgDataUrl:serializeSvgToDataUrl(svgMarkup),createdAt,animType:template.animType||"hop",pivotX:template.pivotX??200,pivotY:template.pivotY??220,storyRole:template.storyRole||"companion",praiseEn:praise.en,praiseTr:praise.tr}}function loadPaintedCreations(profileId="default",storage=typeof localStorage<"u"?localStorage:null){if(!storage)return[];try{const raw=storage.getItem(PAINTED_CREATIONS_KEY_PREFIX+profileId),parsed=raw?JSON.parse(raw):[];return Array.isArray(parsed)?parsed:[]}catch{return[]}}function savePaintedCreation(profileId="default",record,{maxItems=18,storage=typeof localStorage<"u"?localStorage:null}={}){const list=loadPaintedCreations(profileId,storage),next=[record,...list.filter(item=>item.id!==record.id)].slice(0,maxItems);if(storage)try{storage.setItem(PAINTED_CREATIONS_KEY_PREFIX+profileId,JSON.stringify(next))}catch{try{storage.setItem(PAINTED_CREATIONS_KEY_PREFIX+profileId,JSON.stringify(next.slice(0,8)))}catch{}}return next}function pickStoryCreation(creations=[],{wordEn,storyRole}={}){if(!Array.isArray(creations)||creations.length===0)return null;if(wordEn){const exact=creations.find(c=>String(c.wordEn).toLowerCase()===String(wordEn).toLowerCase());if(exact)return exact}if(storyRole){const byRole=creations.find(c=>c.storyRole===storyRole);if(byRole)return byRole}return creations[0]}function injectCreationIntoStorySvg(storySvgEl,creation,{slotSelector="[data-story-hero-slot]",size=136}={}){if(!storySvgEl||!creation||!creation.svgDataUrl)return null;const slot=storySvgEl.querySelector(slotSelector);if(!slot)return null;const NS="http://www.w3.org/2000/svg";for(;slot.firstChild;)slot.removeChild(slot.firstChild);const img=document.createElementNS(NS,"image");img.setAttribute("href",creation.svgDataUrl),img.setAttribute("width",String(size)),img.setAttribute("height",String(size)),img.setAttribute("x",String(-size/2)),img.setAttribute("y",String(-size/2)),img.setAttribute("data-creation-id",creation.id),slot.appendChild(img);const mainColor=creation.dominantColors?.[0]||"colorful";return{injectedId:creation.id,enLine:`Look! Your ${mainColor} ${creation.wordEn} came to help!`,trLine:`Bak! Senin boyad\u0131\u011F\u0131n ${creation.wordTr} masala yard\u0131ma geldi!`}}typeof window<"u"&&(window.BDS_MAGIC_LOOP={PAINTED_CREATIONS_KEY_PREFIX,BOBO_COLOR_TABLE,nearestColorName,extractDominantColors,generateNaturalPraise,serializeSvgToDataUrl,buildPaintedCreationRecord,loadPaintedCreations,savePaintedCreation,pickStoryCreation,injectCreationIntoStorySvg})})(),(function(){"use strict";const BEDTIME_RITUAL_STEPS=Object.freeze([{id:"pajamas",stepNo:1,actionTr:"Y\u0131ld\u0131zl\u0131 pijamas\u0131n\u0131 ve uyku \u015Fapkas\u0131n\u0131 giydir",actionEn:"Put on starry pajamas",boboSaysTr:"Mmm, y\u0131ld\u0131zl\u0131 pijamam ve \u015Fapkam \xE7ok yumu\u015Fac\u0131k\u2026",boboSaysEn:"My starry pajamas are so soft\u2026",svgTargetId:"ritual-pajama-layer"},{id:"blanket",stepNo:2,actionTr:"Y\u0131ld\u0131zl\u0131 yorgan\u0131n\u0131 \xFCst\xFCne \xF6rt",actionEn:"Tuck in the starry blanket",boboSaysTr:"S\u0131cac\u0131k oldu\u2026 Te\u015Fekk\xFCr ederim can\u0131m arkada\u015F\u0131m\u2026",boboSaysEn:"So warm and cozy\u2026 Thank you, friend\u2026",svgTargetId:"ritual-blanket-layer"},{id:"dim_lamp",stepNo:3,actionTr:"Gece lambas\u0131n\u0131 k\u0131s ve iyi geceler de",actionEn:"Dim the lamp and say good night",boboSaysTr:"\u0130yi geceler\u2026 Yar\u0131n yeni renklerle g\xF6r\xFC\u015F\xFCr\xFCz\u2026",boboSaysEn:"Good night! See you tomorrow!",svgTargetId:"ritual-lamp-glow"}]),BEDTIME_CLOSING_COPY=Object.freeze({introTr:"Oyun g\xFCne\u015Fi uyudu! \u015Eimdi 3 ad\u0131mda Umi\u2019yi m\u0131\u015F\u0131l m\u0131\u015F\u0131l uyutal\u0131m.",introEn:"The play sun is sleeping! Let us tuck Umi into bed.",doneTr:"Umi m\u0131\u015F\u0131l m\u0131\u015F\u0131l uyudu! Harika oynad\u0131n, yar\u0131n yeni renklerle g\xF6r\xFC\u015F\xFCr\xFCz.",doneEn:"Umi is fast asleep! Good night, see you tomorrow!"});function createBedtimeRitualSession(){return{completedStepIds:[],isAllAsleep:!1,lastMessageTr:BEDTIME_CLOSING_COPY.introTr,lastMessageEn:BEDTIME_CLOSING_COPY.introEn}}function completeRitualStep(session,stepId){const step=BEDTIME_RITUAL_STEPS.find(s=>s.id===stepId);if(!step)return session;const nextIds=session.completedStepIds.includes(stepId)?session.completedStepIds:[...session.completedStepIds,stepId],isAllAsleep=nextIds.length>=BEDTIME_RITUAL_STEPS.length;return{completedStepIds:nextIds,isAllAsleep,lastMessageTr:isAllAsleep?BEDTIME_CLOSING_COPY.doneTr:step.boboSaysTr,lastMessageEn:isAllAsleep?BEDTIME_CLOSING_COPY.doneEn:step.boboSaysEn}}function applyRitualToSvg(svgRoot,session){if(!svgRoot)return;const has=id=>session.completedStepIds.includes(id),setOp=(id,val)=>{const el=svgRoot.querySelector(`#${id}`);el&&el.setAttribute("opacity",String(val))};setOp("ritual-pajama-layer",has("pajamas")?1:0),setOp("ritual-blanket-layer",has("blanket")?1:.22),setOp("ritual-lamp-glow",has("dim_lamp")?.24:1),setOp("ritual-stars-layer",has("dim_lamp")?1:.55),setOp("ritual-night-veil",has("dim_lamp")?.28:0),setOp("ritual-eyes-awake",session.isAllAsleep?0:1),setOp("ritual-eyes-asleep",session.isAllAsleep?1:0),setOp("ritual-zzz-layer",session.isAllAsleep?1:0)}typeof window<"u"&&(window.BDS_BEDTIME_RITUAL={BEDTIME_RITUAL_STEPS,BEDTIME_CLOSING_COPY,createBedtimeRitualSession,completeRitualStep,applyRitualToSvg})})(),window.BDS_SCENES=Object.assign(window.BDS_SCENES||{},{town:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 720" width="1600" height="720" role="img" aria-label="Umi'nin Ya\u015Fayan Kasabas\u0131 Haritas\u0131">
  <defs>
    <!-- G\xF6ky\xFCz\xFC (theme-tokens.js CSS de\u011Fi\u015Fkenleriyle canl\u0131 g\xFCncellenir) -->
    <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color: var(--bds-sky-top, #BDE4FF)"/>
      <stop offset="56%" style="stop-color: var(--bds-sky-mid, #E6F5FF)"/>
      <stop offset="100%" style="stop-color: var(--bds-sky-bottom, #FFF6DC)"/>
    </linearGradient>

    <!-- G\xFCne\u015F ve fener \u0131\u015F\u0131klar\u0131 -->
    <radialGradient id="sunHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF7C2" stop-opacity="0.95"/>
      <stop offset="45%" stop-color="#FFE066" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#FFE066" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="lanternAura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFE07D" stop-opacity="0.95"/>
      <stop offset="55%" stop-color="#F8C957" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#F8C957" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="fireflyGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF7B2" stop-opacity="1"/>
      <stop offset="55%" stop-color="#F8C957" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#F8C957" stop-opacity="0"/>
    </radialGradient>

    <!-- Katmanl\u0131 tepeler -->
    <linearGradient id="farHillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color: var(--bds-hill-far, #B8D9B5)"/>
      <stop offset="100%" stop-color="#8BB88B"/>
    </linearGradient>
    <linearGradient id="midHillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color: var(--bds-hill-mid, #98C794)"/>
      <stop offset="100%" stop-color="#6EA373"/>
    </linearGradient>
    <linearGradient id="nearHillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color: var(--bds-hill-near, #7FB685)"/>
      <stop offset="100%" stop-color="#589361"/>
    </linearGradient>

    <!-- Yol, g\xF6let, ah\u015Fap ve \xE7at\u0131lar -->
    <linearGradient id="pathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F7E8CC"/>
      <stop offset="50%" stop-color="#FFF5E1"/>
      <stop offset="100%" stop-color="#F3DFBE"/>
    </linearGradient>
    <linearGradient id="pondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#9BD6F7"/>
      <stop offset="60%" stop-color="#68B5E8"/>
      <stop offset="100%" stop-color="#4893C8"/>
    </linearGradient>
    <linearGradient id="barkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#9A6843"/>
      <stop offset="48%" stop-color="#B98256"/>
      <stop offset="100%" stop-color="#7B4E2E"/>
    </linearGradient>
    <linearGradient id="canopyGrad" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stop-color="#9CD197"/>
      <stop offset="55%" stop-color="#71AC76"/>
      <stop offset="100%" stop-color="#4C8558"/>
    </linearGradient>
    <linearGradient id="creamWall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFDF7"/>
      <stop offset="100%" stop-color="#F5E6CC"/>
    </linearGradient>
    <linearGradient id="coralRoof" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F79083"/>
      <stop offset="100%" stop-color="#D9574B"/>
    </linearGradient>
    <linearGradient id="rainbowRoof" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F07468"/>
      <stop offset="28%" stop-color="#F8C957"/>
      <stop offset="56%" stop-color="#7FB685"/>
      <stop offset="82%" stop-color="#68B5E8"/>
      <stop offset="100%" stop-color="#A68CE0"/>
    </linearGradient>
    <linearGradient id="woodWarm" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#DFAA74"/>
      <stop offset="100%" stop-color="#B87E49"/>
    </linearGradient>
    <radialGradient id="cloudSoft" cx="45%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#F5F1E6" stop-opacity="0.88"/>
    </radialGradient>
  </defs>

  <!-- 1. G\xD6KY\xDCZ\xDC KATMANI -->
  <rect width="1600" height="720" fill="url(#skyGrad)"/>

  <!-- Gece Y\u0131ld\u0131zlar\u0131 ve Hilal Ay (gece/g\xFCn bat\u0131m\u0131nda a\xE7\u0131l\u0131r) -->
  <g id="layer-moon-stars" opacity="0">
    <path d="M1380 84 C1352 94 1344 132 1368 152 C1390 170 1424 162 1436 138 C1412 146 1388 134 1384 112 C1381 101 1382 91 1380 84 Z"
          fill="#FFE89E" stroke="#24305E" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="150" cy="76" r="3" fill="#FFF7C2"/>
    <circle cx="340" cy="54" r="2.4" fill="#FFF7C2"/>
    <circle cx="620" cy="68" r="3.2" fill="#FFF7C2"/>
    <circle cx="940" cy="58" r="2.6" fill="#FFF7C2"/>
    <circle cx="1140" cy="84" r="3.1" fill="#FFF7C2"/>
    <circle cx="1265" cy="60" r="2.5" fill="#FFF7C2"/>
    <circle cx="1495" cy="96" r="3" fill="#FFF7C2"/>
  </g>

  <!-- Oyun G\xFCne\u015Fi (zaman.js + sure.js ile konumu ve rengi hareket eder) -->
  <g id="layer-sun">
    <circle id="town-sun-halo" cx="230" cy="118" r="88" fill="url(#sunHalo)"/>
    <circle id="town-sun-disc" cx="230" cy="118" r="40" fill="#FFE066" stroke="#24305E" stroke-width="2.8"/>
    <path d="M217 116 Q223 110 229 116 M235 116 Q241 110 247 116" fill="none" stroke="#24305E" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/>
    <path d="M224 126 Q232 132 240 126" fill="none" stroke="#24305E" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/>
  </g>

  <!-- Yumu\u015Fak Resimli Kitap Bulutlar\u0131 -->
  <g id="layer-clouds">
    <path d="M360 124 C360 104 384 94 402 104 C414 82 454 82 468 104 C488 98 510 112 508 130 C506 144 490 148 474 148 L384 148 C368 148 360 138 360 124 Z"
          fill="url(#cloudSoft)" stroke="#24305E" stroke-width="2.2" stroke-opacity="0.28"/>

    <!-- Gizli S\xFCrpriz #1: Pofuduk Bulut (sir.js) -->
    <g id="secret-cloud" data-secret="secret-cloud" cursor="pointer">
      <path d="M742 132 C742 108 770 96 792 108 C808 80 858 80 874 108 C898 102 924 118 920 138 C918 154 898 158 880 158 L770 158 C752 158 742 148 742 132 Z"
            fill="url(#cloudSoft)" stroke="#24305E" stroke-width="2.6" stroke-opacity="0.45"/>
      <circle cx="816" cy="128" r="2.6" fill="#24305E" opacity="0.45"/>
      <circle cx="844" cy="128" r="2.6" fill="#24305E" opacity="0.45"/>
      <path d="M825 135 Q830 140 835 135" fill="none" stroke="#24305E" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
    </g>

    <path d="M1110 134 C1110 116 1134 106 1152 116 C1164 96 1200 96 1212 116 C1232 112 1250 124 1248 140 C1246 152 1232 156 1218 156 L1132 156 C1118 156 1110 146 1110 134 Z"
          fill="url(#cloudSoft)" stroke="#24305E" stroke-width="2.2" stroke-opacity="0.28"/>
  </g>

  <!-- 2. UZAK VE ORTA TEPELER (PARALAKS DER\u0130NL\u0130K) -->
  <path d="M0 370 C190 290 360 300 540 355 C730 412 910 295 1130 320 C1310 340 1460 285 1600 330 L1600 720 L0 720 Z"
        fill="url(#farHillGrad)"/>
  <path d="M0 430 C220 355 420 385 650 420 C880 455 1070 352 1310 382 C1440 398 1530 380 1600 400 L1600 720 L0 720 Z"
        fill="url(#midHillGrad)"/>
  <path d="M0 498 C250 452 490 486 780 472 C1060 458 1310 476 1600 458 L1600 720 L0 720 Z"
        fill="url(#nearHillGrad)"/>

  <!-- Arka Plan Organik A\u011Fa\xE7 K\xFCmeleri -->
  <g opacity="0.88">
    <path d="M62 420 L62 355" stroke="#7B4E2E" stroke-width="8" stroke-linecap="round"/>
    <path d="M32 358 C24 318 62 292 86 314 C104 330 96 368 62 368 C44 368 35 366 32 358 Z" fill="#82B686" stroke="#24305E" stroke-width="2.4"/>
    <path d="M1010 386 L1010 326" stroke="#7B4E2E" stroke-width="7" stroke-linecap="round"/>
    <path d="M982 328 C974 294 1012 274 1034 294 C1050 310 1040 340 1010 340 C992 340 985 336 982 328 Z" fill="#8CC18E" stroke="#24305E" stroke-width="2.4"/>
    <path d="M1546 410 L1546 340" stroke="#7B4E2E" stroke-width="8" stroke-linecap="round"/>
    <path d="M1516 346 C1508 308 1546 286 1572 308 C1588 324 1578 358 1546 358 C1528 358 1520 354 1516 346 Z" fill="#7AB37E" stroke="#24305E" stroke-width="2.4"/>
  </g>

  <!-- 3. KIVRIMLI TA\u015ELI KASABA YOLU -->
  <path d="M170 540 C285 605 420 572 520 518 C625 462 720 622 870 618 C1010 614 1075 498 1190 502 C1295 506 1350 574 1455 568"
        fill="none" stroke="#D9C39F" stroke-width="58" stroke-linecap="round"/>
  <path d="M170 540 C285 605 420 572 520 518 C625 462 720 622 870 618 C1010 614 1075 498 1190 502 C1295 506 1350 574 1455 568"
        fill="none" stroke="url(#pathGrad)" stroke-width="46" stroke-linecap="round"/>
  <!-- Yol ta\u015Flar\u0131 -->
  <g fill="#E6D2B2" opacity="0.85">
    <ellipse cx="265" cy="575" rx="11" ry="6"/>
    <ellipse cx="362" cy="572" rx="13" ry="6.5"/>
    <ellipse cx="468" cy="542" rx="10" ry="5.5"/>
    <ellipse cx="645" cy="545" rx="12" ry="6"/>
    <ellipse cx="755" cy="605" rx="13" ry="6.5"/>
    <ellipse cx="965" cy="596" rx="11" ry="6"/>
    <ellipse cx="1108" cy="518" rx="12" ry="6"/>
    <ellipse cx="1275" cy="532" rx="13" ry="6"/>
    <ellipse cx="1378" cy="564" rx="11" ry="6"/>
  </g>

  <!-- ========================================================= -->
  <!-- DURAK 1: BOYA AT\xD6LYES\u0130 (#landmark-atelier)                -->
  <!-- ========================================================= -->
  <g id="landmark-atelier" data-landmark="atelier" cursor="pointer">
    <ellipse cx="205" cy="528" rx="118" ry="22" fill="#24305E" opacity="0.14"/>
    <!-- F\u0131r\xE7a \u015Fekilli baca -->
    <path d="M132 330 L132 256 L154 256 L154 330 Z" fill="#DFAA74" stroke="#24305E" stroke-width="3.2"/>
    <rect x="129" y="246" width="28" height="14" rx="4" fill="#CBD5E1" stroke="#24305E" stroke-width="3"/>
    <path d="M131 246 C125 224 143 198 152 194 C156 214 162 228 155 246 Z" fill="#68B5E8" stroke="#24305E" stroke-width="3" stroke-linejoin="round"/>
    <!-- F\u0131r\xE7a ucundan g\xF6ky\xFCz\xFCne yumu\u015Fak boya bulutu -->
    <path d="M148 188 C138 164 166 150 182 158 C194 144 218 152 212 170 C206 184 176 184 148 188 Z" fill="#9BD6F7" opacity="0.62"/>

    <!-- Krem ev duvar\u0131 -->
    <path d="M114 398 L296 398 L292 522 C292 526 118 526 118 522 Z" fill="url(#creamWall)" stroke="#24305E" stroke-width="3.6" stroke-linejoin="round"/>
    <!-- Duvar boya s\u0131\xE7ramalar\u0131 -->
    <circle cx="138" cy="436" r="10" fill="#F07468" opacity="0.82"/>
    <circle cx="152" cy="452" r="5.5" fill="#F8C957" opacity="0.9"/>
    <circle cx="272" cy="434" r="9" fill="#68B5E8" opacity="0.82"/>
    <circle cx="262" cy="454" r="5" fill="#7FB685" opacity="0.85"/>

    <!-- G\xF6kku\u015Fa\u011F\u0131 \u015Feritli \xE7at\u0131 -->
    <path d="M92 404 C122 350 162 316 205 304 C248 316 288 350 318 404 C260 396 150 396 92 404 Z"
          fill="url(#rainbowRoof)" stroke="#24305E" stroke-width="3.6" stroke-linejoin="round"/>

    <!-- Yuvarlak renkli kap\u0131 -->
    <path d="M178 522 L178 446 C178 428 232 428 232 446 L232 522 Z" fill="#F8C957" stroke="#24305E" stroke-width="3.4"/>
    <circle cx="220" cy="482" r="4.5" fill="#24305E"/>

    <!-- Pencere + s\u0131cak gece \u0131\u015F\u0131\u011F\u0131 -->
    <rect x="128" y="462" width="34" height="36" rx="10" fill="#FFF3B8" stroke="#24305E" stroke-width="3"/>
    <path d="M145 462 L145 498 M128 480 L162 480" stroke="#24305E" stroke-width="2.6"/>

    <!-- Kap\u0131 \xF6n\xFCnde boya kavanozlar\u0131 -->
    <rect x="248" y="492" width="18" height="24" rx="4" fill="#F07468" stroke="#24305E" stroke-width="2.6"/>
    <rect x="270" y="496" width="18" height="20" rx="4" fill="#68B5E8" stroke="#24305E" stroke-width="2.6"/>
    <path d="M254 492 L248 468 M278 496 L284 472" stroke="#8C5E3C" stroke-width="3.6" stroke-linecap="round"/>
  </g>

  <!-- Gizli S\xFCrpriz #2: Mercan Posta Kutusu (sir.js) -->
  <g id="secret-mailbox" data-secret="secret-mailbox" cursor="pointer">
    <path d="M342 544 L342 488" stroke="#7B4E2E" stroke-width="7" stroke-linecap="round"/>
    <path d="M322 488 L322 466 C322 454 362 454 362 466 L362 488 Z" fill="#F07468" stroke="#24305E" stroke-width="3"/>
    <path d="M362 474 L376 462 L376 470 L362 478" fill="#F8C957" stroke="#24305E" stroke-width="2.4" stroke-linejoin="round"/>
  </g>

  <!-- ========================================================= -->
  <!-- DURAK 2: MASAL A\u011EA\xC7 EV\u0130 (#landmark-treehouse)             -->
  <!-- ========================================================= -->
  <g id="landmark-treehouse" data-landmark="treehouse" cursor="pointer">
    <ellipse cx="520" cy="472" rx="112" ry="20" fill="#24305E" opacity="0.14"/>
    <!-- G\xF6vde ve k\xF6kler -->
    <path d="M446 472 C474 446 480 370 474 282 L566 282 C560 370 568 446 598 472 C558 464 486 464 446 472 Z"
          fill="url(#barkGrad)" stroke="#24305E" stroke-width="3.6" stroke-linejoin="round"/>
    <!-- Organik dev yaprak tac\u0131 -->
    <path d="M366 246 C344 196 382 140 434 148 C452 94 532 76 584 106 C644 92 700 138 688 194 C714 232 686 290 634 294 C598 318 456 318 416 294 C382 292 362 272 366 246 Z"
          fill="url(#canopyGrad)" stroke="#24305E" stroke-width="3.6" stroke-linejoin="round"/>
    <!-- Ta\xE7 i\xE7i renkli sonbahar/\xE7i\xE7ek yapraklar\u0131 -->
    <circle cx="430" cy="182" r="9" fill="#F8C957"/>
    <circle cx="614" cy="168" r="10" fill="#F07468"/>
    <circle cx="545" cy="126" r="8" fill="#FFF9EE" opacity="0.85"/>
    <circle cx="472" cy="134" r="7" fill="#F7B385"/>

    <!-- A\u011Fa\xE7 \xFCst\xFC ah\u015Fap kul\xFCbe -->
    <path d="M462 288 L462 208 L578 208 L578 288 Z" fill="url(#woodWarm)" stroke="#24305E" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M446 212 C480 176 560 176 594 212 Z" fill="url(#coralRoof)" stroke="#24305E" stroke-width="3.4" stroke-linejoin="round"/>
    <!-- Yuvarlak kitapl\u0131k penceresi -->
    <circle cx="520" cy="246" r="21" fill="#FFF3B8" stroke="#24305E" stroke-width="3.2"/>
    <path d="M520 225 L520 267 M499 246 L541 246" stroke="#24305E" stroke-width="2.6"/>

    <!-- Alt kap\u0131 ve k\u0131vr\u0131ml\u0131 merdiven -->
    <path d="M498 468 L498 408 C498 392 542 392 542 408 L542 468 Z" fill="#F8C957" stroke="#24305E" stroke-width="3.2"/>
    <path d="M482 404 C446 378 438 326 462 292" fill="none" stroke="#8C5E3C" stroke-width="10" stroke-linecap="round"/>
    <path d="M482 404 C446 378 438 326 462 292" fill="none" stroke="#DFAA74" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 10"/>

    <!-- As\u0131l\u0131 S\u0131cak Fenerler -->
    <g id="layer-lantern-glow">
      <circle cx="418" cy="312" r="34" fill="url(#lanternAura)"/>
      <circle cx="622" cy="314" r="34" fill="url(#lanternAura)"/>
    </g>
    <path d="M418 282 L418 300 M622 282 L622 302" stroke="#24305E" stroke-width="2.6"/>
    <rect x="408" y="300" width="20" height="24" rx="8" fill="#FFE07D" stroke="#24305E" stroke-width="2.8"/>
    <rect x="612" y="302" width="20" height="24" rx="8" fill="#FFE07D" stroke="#24305E" stroke-width="2.8"/>
  </g>

  <!-- Gizli S\xFCrpriz #3: A\u011Fa\xE7 Kovu\u011Fu (sir.js) -->
  <g id="secret-hollow" data-secret="secret-hollow" cursor="pointer">
    <ellipse cx="520" cy="348" rx="16" ry="20" fill="#4E311E" stroke="#24305E" stroke-width="2.8"/>
    <circle cx="514" cy="346" r="2.6" fill="#FFE07D"/>
    <circle cx="526" cy="346" r="2.6" fill="#FFE07D"/>
  </g>

  <!-- ========================================================= -->
  <!-- DURAK 3: \u0130Y\u0130L\u0130K BAH\xC7ES\u0130 (#landmark-garden)                -->
  <!-- ========================================================= -->
  <g id="landmark-garden" data-landmark="garden" cursor="pointer">
    <!-- \u0130yilik A\u011Fac\u0131 (agac.js ile e\u015Fle\u015Fir) -->
    <path d="M842 478 C846 432 848 394 844 356 L868 356 C864 394 868 434 876 478 Z"
          fill="url(#barkGrad)" stroke="#24305E" stroke-width="3.4"/>
    <path d="M776 346 C762 302 798 258 844 268 C876 238 934 256 936 306 C960 330 942 374 902 376 C874 392 814 390 790 374 C774 368 770 358 776 346 Z"
          fill="url(#canopyGrad)" stroke="#24305E" stroke-width="3.4" stroke-linejoin="round"/>
    <!-- \u0130yilik meyveleri ve \xE7i\xE7ekleri -->
    <circle cx="814" cy="322" r="10" fill="#F07468" stroke="#24305E" stroke-width="2.4"/>
    <circle cx="888" cy="306" r="10" fill="#F07468" stroke="#24305E" stroke-width="2.4"/>
    <circle cx="852" cy="284" r="9" fill="#F8C957" stroke="#24305E" stroke-width="2.4"/>
    <circle cx="914" cy="346" r="8.5" fill="#FFF9EE" stroke="#24305E" stroke-width="2.2"/>
    <circle cx="834" cy="356" r="8.5" fill="#FFF9EE" stroke="#24305E" stroke-width="2.2"/>

    <!-- Nil\xFCferli Bah\xE7e G\xF6leti -->
    <path d="M744 552 C744 514 824 502 894 514 C964 526 986 566 942 590 C896 614 786 608 756 584 C746 574 744 564 744 552 Z"
          fill="url(#pondGrad)" stroke="#24305E" stroke-width="3.2"/>
    <!-- Nil\xFCfer yapra\u011F\u0131 ve \xE7i\xE7e\u011Fi -->
    <ellipse cx="810" cy="560" rx="22" ry="11" fill="#7FB685" stroke="#24305E" stroke-width="2.4"/>
    <path d="M802 558 C806 544 814 544 818 558 Z" fill="#F7B385" stroke="#24305E" stroke-width="2"/>
  </g>

  <!-- Gizli S\xFCrpriz #4: Ah\u015Fap G\xF6let K\xF6pr\xFCs\xFC Alt\u0131 (sir.js) -->
  <g id="secret-bridge" data-secret="secret-bridge" cursor="pointer">
    <path d="M862 544 C888 516 926 516 952 544 L944 562 C922 540 892 540 870 562 Z"
          fill="url(#woodWarm)" stroke="#24305E" stroke-width="3" stroke-linejoin="round"/>
    <path d="M870 536 C892 514 922 514 944 536" fill="none" stroke="#8C5E3C" stroke-width="4" stroke-linecap="round"/>
  </g>

  <!-- Gizli S\xFCrpriz #5: \xC7i\xE7ekli Bah\xE7e \xC7al\u0131s\u0131 (sir.js) -->
  <g id="secret-bush" data-secret="secret-bush" cursor="pointer">
    <path d="M674 520 C670 492 698 474 720 488 C734 472 764 484 764 510 C772 522 760 536 742 536 L690 536 C678 536 674 528 674 520 Z"
          fill="#6FA874" stroke="#24305E" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="702" cy="508" r="5" fill="#F8C957"/>
    <circle cx="734" cy="502" r="5.5" fill="#F07468"/>
    <circle cx="748" cy="522" r="4.5" fill="#FFF9EE"/>
  </g>

  <!-- MAGIC LOOP KATMANI: \xC7ocu\u011Fun boyad\u0131\u011F\u0131 canl\u0131lar (paintedCreations) burada dola\u015F\u0131r -->
  <g id="garden-creatures-layer" data-magic-loop="paintedCreations"></g>

  <!-- ========================================================= -->
  <!-- DURAK 4: OYUN MEYDANI (#landmark-playground)              -->
  <!-- ========================================================= -->
  <g id="landmark-playground" data-landmark="playground" cursor="pointer">
    <ellipse cx="1165" cy="466" rx="116" ry="20" fill="#24305E" opacity="0.13"/>
    <!-- Ah\u015Fap kule ve kayd\u0131rak -->
    <path d="M1088 456 L1088 352 L1146 352 L1146 456" fill="none" stroke="#8C5E3C" stroke-width="8" stroke-linecap="round"/>
    <rect x="1082" y="346" width="70" height="44" rx="8" fill="url(#woodWarm)" stroke="#24305E" stroke-width="3.2"/>
    <path d="M1072 350 L1117 312 L1162 350 Z" fill="url(#coralRoof)" stroke="#24305E" stroke-width="3.2" stroke-linejoin="round"/>
    <!-- Kayd\u0131rak -->
    <path d="M1146 382 C1176 386 1190 434 1222 454" fill="none" stroke="#F8C957" stroke-width="14" stroke-linecap="round"/>
    <path d="M1146 382 C1176 386 1190 434 1222 454" fill="none" stroke="#24305E" stroke-width="3.2" stroke-linecap="round"/>
    <!-- Sal\u0131ncak -->
    <path d="M1230 456 L1254 366 L1278 456 M1254 366 L1312 366 L1330 456" fill="none" stroke="#8C5E3C" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M1274 366 L1274 426 M1294 366 L1294 426" stroke="#24305E" stroke-width="2.4"/>
    <rect x="1268" y="424" width="32" height="8" rx="4" fill="#68B5E8" stroke="#24305E" stroke-width="2.4"/>
    <!-- \u015Eenlik bayraklar\u0131 -->
    <path d="M1152 346 Q1204 374 1254 366" fill="none" stroke="#24305E" stroke-width="2.2"/>
    <polygon points="1174,358 1188,364 1178,376" fill="#F07468"/>
    <polygon points="1202,366 1216,368 1208,382" fill="#F8C957"/>
    <polygon points="1228,366 1242,366 1236,380" fill="#68B5E8"/>
  </g>

  <!-- ========================================================= -->
  <!-- DURAK 5: SANAT M\xDCZES\u0130 (#landmark-museum)                  -->
  <!-- ========================================================= -->
  <g id="landmark-museum" data-landmark="museum" cursor="pointer">
    <ellipse cx="1444" cy="542" rx="108" ry="20" fill="#24305E" opacity="0.14"/>
    <!-- Ta\u015F ve krem m\xFCze evi -->
    <rect x="1364" y="416" width="160" height="118" rx="12" fill="url(#creamWall)" stroke="#24305E" stroke-width="3.6"/>
    <!-- Mercan kiremit \xE7at\u0131 -->
    <path d="M1344 424 L1444 342 L1544 424 Z" fill="url(#coralRoof)" stroke="#24305E" stroke-width="3.6" stroke-linejoin="round"/>
    <circle cx="1444" cy="388" r="14" fill="#FFF3B8" stroke="#24305E" stroke-width="2.8"/>
    <!-- Kemerli galeri kap\u0131s\u0131 -->
    <path d="M1422 534 L1422 472 C1422 454 1466 454 1466 472 L1466 534 Z" fill="url(#woodWarm)" stroke="#24305E" stroke-width="3.2"/>
    <!-- Duvar \xE7er\xE7eveleri -->
    <rect x="1378" y="446" width="32" height="36" rx="4" fill="#FFF9EE" stroke="#F8C957" stroke-width="4"/>
    <circle cx="1394" cy="462" r="8" fill="#68B5E8"/>
    <rect x="1478" y="446" width="32" height="36" rx="4" fill="#FFF9EE" stroke="#F8C957" stroke-width="4"/>
    <path d="M1484 472 Q1494 452 1504 472 Z" fill="#7FB685"/>
  </g>

  <!-- Gizli S\xFCrpriz #6: M\xFCze \xD6n\xFC \u015E\xF6vale (sir.js) -->
  <g id="secret-easel" data-secret="secret-easel" cursor="pointer">
    <path d="M1332 548 L1344 492 L1356 548 M1324 532 L1364 532" stroke="#8C5E3C" stroke-width="4" stroke-linecap="round"/>
    <rect x="1326" y="494" width="36" height="30" rx="4" fill="#FFF9EE" stroke="#24305E" stroke-width="2.6"/>
    <path d="M1332 518 Q1344 502 1356 518" fill="none" stroke="#F07468" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="1350" cy="504" r="3.5" fill="#F8C957"/>
  </g>

  <!-- 4. GECE ATE\u015E B\xD6CEKLER\u0130 KATMANI (sunset/night fazlar\u0131nda parlar) -->
  <g id="layer-fireflies" opacity="0" pointer-events="none">
    <circle cx="430" cy="442" r="10" fill="url(#fireflyGlow)"/>
    <circle cx="662" cy="422" r="9" fill="url(#fireflyGlow)"/>
    <circle cx="812" cy="454" r="11" fill="url(#fireflyGlow)"/>
    <circle cx="944" cy="482" r="9" fill="url(#fireflyGlow)"/>
    <circle cx="1118" cy="436" r="10" fill="url(#fireflyGlow)"/>
    <circle cx="1338" cy="448" r="9" fill="url(#fireflyGlow)"/>
  </g>
</svg>`,bedtime:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" role="img" aria-label="Umi'yi Uyut \u2014 A\u011Flatmayan Ekran Kapan\u0131\u015F\u0131 Sahnesi">
  <defs>
    <linearGradient id="br_wall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#222C5A"/>
      <stop offset="62%" stop-color="#34417D"/>
      <stop offset="100%" stop-color="#4A548E"/>
    </linearGradient>
    <linearGradient id="br_window_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#141B3D"/>
      <stop offset="100%" stop-color="#354484"/>
    </linearGradient>
    <radialGradient id="br_lamp_aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFE699" stop-opacity="0.88"/>
      <stop offset="58%" stop-color="#F8C957" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#F8C957" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="br_wood" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#A8744F"/>
      <stop offset="100%" stop-color="#805334"/>
    </linearGradient>
    <linearGradient id="br_quilt" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8B82D6"/>
      <stop offset="55%" stop-color="#6E6AA8"/>
      <stop offset="100%" stop-color="#585492"/>
    </linearGradient>
    <linearGradient id="br_bear_fur" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E7B37E"/>
      <stop offset="100%" stop-color="#C98D56"/>
    </linearGradient>
  </defs>

  <!-- Cozy bedtime room wall & wooden floor -->
  <rect width="800" height="480" fill="url(#br_wall)"/>
  <rect x="0" y="368" width="800" height="112" fill="#544267"/>
  <line x1="0" y1="368" x2="800" y2="368" stroke="#2A203A" stroke-width="3.5"/>

  <!-- Arched storybook night window -->
  <path d="M510 256 L510 108 C510 52 696 52 696 108 L696 256 Z" fill="url(#br_window_sky)" stroke="#F6EBD6" stroke-width="7" stroke-linejoin="round"/>
  <!-- Crescent moon -->
  <path d="M626 98 C598 106 588 134 602 156 C614 176 644 180 660 162 C640 168 620 156 616 138 C612 120 618 108 626 98 Z" fill="#FFF2B2"/>
  <g id="ritual-stars-layer" opacity="0.55">
    <path d="M548 112 L552 122 L562 126 L552 130 L548 140 L544 130 L534 126 L544 122 Z" fill="#FFE89E"/>
    <circle cx="576" cy="184" r="3.4" fill="#FFF6C4"/>
    <circle cx="662" cy="120" r="3.2" fill="#FFF6C4"/>
    <circle cx="654" cy="212" r="2.8" fill="#FFF6C4"/>
    <circle cx="542" cy="214" r="2.6" fill="#FFF6C4"/>
  </g>
  <line x1="603" y1="66" x2="603" y2="256" stroke="#F6EBD6" stroke-width="4.5" opacity="0.6"/>
  <line x1="510" y1="170" x2="696" y2="170" stroke="#F6EBD6" stroke-width="4.5" opacity="0.6"/>

  <!-- Soft bedside table & interactive glowing lamp -->
  <g id="ritual-lamp-group">
    <circle id="ritual-lamp-glow" cx="122" cy="232" r="118" fill="url(#br_lamp_aura)" opacity="1"/>
    <rect x="74" y="302" width="96" height="82" rx="14" fill="url(#br_wood)" stroke="#3D322C" stroke-width="3.2"/>
    <circle cx="122" cy="342" r="6" fill="#F8C957" stroke="#3D322C" stroke-width="2.2"/>
    <path d="M122 262 L122 302" stroke="#3D322C" stroke-width="5" stroke-linecap="round"/>
    <path d="M94 264 L150 264 L138 214 L106 214 Z" fill="#F8C957" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
  </g>

  <!-- Cozy wooden bed frame -->
  <g id="ritual-bed">
    <!-- Headboard -->
    <rect x="218" y="216" width="248" height="162" rx="28" fill="url(#br_wood)" stroke="#3D322C" stroke-width="4"/>
    <!-- Pillow -->
    <ellipse cx="342" cy="264" rx="92" ry="38" fill="#FFF9EE" stroke="#3D322C" stroke-width="3.4"/>
    <!-- Bed base -->
    <rect x="200" y="328" width="286" height="72" rx="18" fill="url(#br_wood)" stroke="#3D322C" stroke-width="4"/>
    <!-- Mattress edge -->
    <rect x="210" y="302" width="266" height="36" rx="14" fill="#FFF9EE" stroke="#3D322C" stroke-width="3.2"/>
  </g>

  <!-- Umi sitting/resting in bed -->
  <g id="ritual-bobo-character">
    <!-- Ears -->
    <circle cx="294" cy="204" r="24" fill="url(#br_bear_fur)" stroke="#3D322C" stroke-width="3.6"/>
    <circle cx="294" cy="204" r="12" fill="#F5C6AA"/>
    <circle cx="390" cy="204" r="24" fill="url(#br_bear_fur)" stroke="#3D322C" stroke-width="3.6"/>
    <circle cx="390" cy="204" r="12" fill="#F5C6AA"/>
    <!-- Torso -->
    <path d="M276 322 C276 276 300 258 342 258 C384 258 408 276 408 322 Z" fill="url(#br_bear_fur)" stroke="#3D322C" stroke-width="3.6"/>
    <!-- Pajama shirt (Step 1 toggles opacity from 0 to 1) -->
    <g id="ritual-pajama-layer" opacity="0">
      <path d="M274 324 C274 276 300 262 342 262 C384 262 410 276 410 324 Z" fill="#68B5E8" stroke="#3D322C" stroke-width="3.4"/>
      <circle cx="312" cy="292" r="5" fill="#FFF2B2"/>
      <circle cx="342" cy="304" r="5" fill="#FFF2B2"/>
      <circle cx="372" cy="292" r="5" fill="#FFF2B2"/>
      <!-- Sleep cap -->
      <path d="M294 206 C312 162 374 162 396 206 C370 198 318 198 294 206 Z" fill="#68B5E8" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="396" cy="178" r="10" fill="#FFF9EE" stroke="#3D322C" stroke-width="2.6"/>
    </g>
    <!-- Head -->
    <ellipse cx="342" cy="236" rx="58" ry="48" fill="url(#br_bear_fur)" stroke="#3D322C" stroke-width="3.6"/>
    <ellipse cx="342" cy="252" rx="28" ry="20" fill="#FFF5E4"/>
    <ellipse cx="342" cy="244" rx="9" ry="6.5" fill="#3D322C"/>
    <!-- Rosy cheeks -->
    <ellipse cx="302" cy="248" rx="10" ry="6.5" fill="#F07468" opacity="0.38"/>
    <ellipse cx="382" cy="248" rx="10" ry="6.5" fill="#F07468" opacity="0.38"/>
    <!-- Awake sleepy eyes (visible until lamp dimmed / all asleep) -->
    <g id="ritual-eyes-awake" opacity="1">
      <path d="M312 232 Q322 224 332 232" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M352 232 Q362 224 372 232" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M332 258 Q342 266 352 258" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
    </g>
    <!-- Deep sleep closed eyes -->
    <g id="ritual-eyes-asleep" opacity="0">
      <path d="M310 232 Q322 242 334 232" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M350 232 Q362 242 374 232" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M334 258 Q342 262 350 258" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
    </g>
  </g>

  <!-- Starry Quilt Blanket (Step 2 pulls blanket smoothly up over Umi) -->
  <g id="ritual-blanket-layer" opacity="0.22">
    <path d="M206 312 C258 292 426 292 478 312 L482 384 C418 394 266 394 202 384 Z" fill="url(#br_quilt)" stroke="#3D322C" stroke-width="3.6" stroke-linejoin="round"/>
    <!-- Scalloped cream quilt fold -->
    <path d="M208 312 C264 294 420 294 476 312 L476 330 C420 314 264 314 208 330 Z" fill="#FFF9EE" stroke="#3D322C" stroke-width="2.6"/>
    <!-- Golden stars on quilt -->
    <path d="M276 346 L279 354 L288 356 L279 359 L276 367 L273 359 L264 356 L273 354 Z" fill="#FFE89E"/>
    <path d="M346 342 L349 351 L358 353 L349 356 L346 364 L343 356 L334 353 L343 351 Z" fill="#FFE89E"/>
    <path d="M416 348 L419 356 L428 358 L419 361 L416 369 L413 361 L404 358 L413 356 Z" fill="#FFE89E"/>
  </g>

  <!-- Soft floating Zzz (appears when all 3 steps complete) -->
  <g id="ritual-zzz-layer" opacity="0">
    <text x="418" y="194" font-family="Outfit, sans-serif" font-size="22" font-weight="700" fill="#FFF2B2">z</text>
    <text x="440" y="168" font-family="Outfit, sans-serif" font-size="28" font-weight="700" fill="#FFF2B2">z</text>
    <text x="466" y="138" font-family="Outfit, sans-serif" font-size="34" font-weight="700" fill="#FFE066">Z</text>
  </g>

  <!-- Gentle dimming veil when lamp is turned down -->
  <rect id="ritual-night-veil" width="800" height="480" fill="#0F1430" opacity="0" pointer-events="none"/>
</svg>`});
