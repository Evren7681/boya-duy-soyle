window.__EK_studio_ek_js||(window.__EK_studio_ek_js=1,(function(){"use strict";const TOWN_INK="#3D322C",TOWN_STOPS_6=Object.freeze([{id:"paint_studio",assetSlot:"town.stop.paint_studio",trName:"Boya At\xF6lyesi",enName:"Paint Studio",xPercent:13,yPercent:56,targetScreen:"boyama",ageMode:"all",boboPose:"idle_wave",microLifeTr:"\xC7at\u0131daki renkli f\u0131r\xE7a r\xFCzg\xE2rda hafif\xE7e sallan\u0131r",lineTr:"Boya At\xF6lyesi haz\u0131r! Bug\xFCn hangi rengi se\xE7elim?",lineEn:"The Paint Studio is open! Which color shall we choose?"},{id:"story_treehouse",assetSlot:"town.stop.story_treehouse",trName:"Masal A\u011Fa\xE7 Evi",enName:"Story Treehouse",xPercent:30,yPercent:44,targetScreen:"masal",ageMode:"all",boboPose:"curious_peek",microLifeTr:"Daldan sarkan s\u0131cak fener usulca sallan\u0131r",lineTr:"A\u011Fa\xE7 evin feneri yan\u0131yor, yeni bir masal dinleyelim mi?",lineEn:"The treehouse lantern is glowing\u2014shall we play a story?"},{id:"kindness_terrarium",assetSlot:"town.stop.kindness_terrarium",trName:"\u0130yilik Bah\xE7esi & Teraryum",enName:"Kindness Terrarium",xPercent:48,yPercent:58,targetScreen:"teraryum",ageMode:"all",boboPose:"proud_clap",microLifeTr:"Bah\xE7edeki pastel r\xFCzg\xE2r g\xFCl\xFC yava\u015F\xE7a d\xF6ner",lineTr:"Bak! Boyad\u0131\u011F\u0131n dostlar \u0130yilik Bah\xE7esi\u2019nde seni bekliyor!",lineEn:"Look! Your painted friends are waiting in the garden!"},{id:"play_square",assetSlot:"town.stop.play_square",trName:"Oyun Meydan\u0131",enName:"Play Square",xPercent:65,yPercent:47,targetScreen:"oyun",ageMode:"all",boboPose:"happy_jump",microLifeTr:"Meydandaki pastel bayraklar esintide dalgalan\u0131r",lineTr:"Oyun Meydan\u0131\u2019nda renkli s\xFCrprizler ve m\xFCzik var!",lineEn:"Playful games and cheerful colors await in the square!"},{id:"art_museum",assetSlot:"town.stop.art_museum",trName:"Sanat M\xFCzesi",enName:"Art Museum",xPercent:79,yPercent:58,targetScreen:"muze",ageMode:"all",boboPose:"celebrate_dance",microLifeTr:"Kubbe \xFCst\xFCndeki y\u0131ld\u0131z bayra\u011F\u0131 par\u0131ldar",lineTr:"Senin b\xFCt\xFCn harika resimlerin Sanat M\xFCzesi\u2019nde parl\u0131yor!",lineEn:"All your wonderful paintings shine in the Art Museum!"},{id:"magic_garage",assetSlot:"town.stop.magic_garage",trName:"Sihirli Garaj",enName:"Magic Garage",xPercent:91,yPercent:52,targetScreen:"garaj",ageMode:"all",boboPose:"surprised",microLifeTr:"Garaj bacas\u0131ndan minik pastel boya bulut\xE7uklar\u0131 \xE7\u0131kar",lineTr:"D\xFCt d\xFC\xFCt! Sihirli Garaj\u2019da ara\xE7 y\u0131kay\u0131p boyayal\u0131m m\u0131?",lineEn:"Beep beep! Ready to wash and paint in the Magic Garage?"}]),TOWN_SECRETS_5=Object.freeze([{id:"secret_hollow_bunny",xPercent:26,yPercent:60,wordEn:"little bunny",wordTr:"minik tav\u015Fan",reactionTr:"A\u011Fa\xE7 kovu\u011Fundan utanga\xE7 bir tav\u015Fan el sallad\u0131!"},{id:"secret_pond_frog",xPercent:43,yPercent:77,wordEn:"happy frog",wordTr:"ne\u015Feli kurba\u011Fa",reactionTr:"Vrak! Nil\xFCfer yapra\u011F\u0131ndaki kurba\u011Fa z\u0131plad\u0131!"},{id:"secret_cloud_rainbow",xPercent:56,yPercent:20,wordEn:"rainbow cloud",wordTr:"g\xF6kku\u015Fa\u011F\u0131 bulutu",reactionTr:"Buluta dokundun, g\xF6ky\xFCz\xFCnde mini g\xF6kku\u015Fa\u011F\u0131 a\xE7t\u0131!"},{id:"secret_garden_firefly",xPercent:72,yPercent:76,wordEn:"firefly",wordTr:"ate\u015Fb\xF6ce\u011Fi",reactionTr:"Alt\u0131n ate\u015Fb\xF6ce\u011Fi \xE7i\xE7eklerin \xFCst\xFCnde dans etti!"},{id:"secret_garage_horn",xPercent:92,yPercent:68,wordEn:"horn",wordTr:"korna",reactionTr:"D\xFCt d\xFC\xFCt! Garaj\u0131n kap\u0131s\u0131ndan ne\u015Feli bir korna sesi geldi!"}]);function renderStopArtwork(stopId,{u="t02",nightGlow=!1,animated=!0}={}){const winFill=nightGlow?"#F8DC98":"#DDF0F8",glowAura=nightGlow?'<circle cx="0" cy="12" r="54" fill="#F2CC8F" opacity="0.22"/>':"";switch(stopId){case"paint_studio":return`<g data-town-stop="paint_studio">
        ${glowAura}
        <!-- Cozy terracotta-roofed artist studio -->
        <path d="M-78 44 L-72 -18 L72 -18 L78 44 C78 52 70 56 60 56 L-60 56 C-70 56 -78 52 -78 44 Z"
          fill="#FFF8EA" stroke="${TOWN_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M-92 -12 C-66 -58 66 -58 92 -12 C94 -4 84 0 74 -4 L-74 -4 C-84 0 -94 -4 -92 -12 Z"
          fill="url(#${u}_coral)" stroke="${TOWN_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <!-- Arched wooden door & sunny window -->
        <path d="M-16 56 L-16 14 C-16 -2 16 -2 16 14 L16 56 Z" fill="#C98A54" stroke="${TOWN_INK}" stroke-width="4"/>
        <circle cx="-46" cy="16" r="15" fill="${winFill}" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <circle cx="46" cy="16" r="15" fill="${winFill}" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <!-- Palette roof sign + gently swaying brush micro-life -->
        <g transform="translate(0, -48)" class="${animated?`${u}_sway`:""}">
          <path d="M-26 2 C-30 -16 8 -26 26 -10 C34 -2 24 14 6 12 C-2 10 -4 18 -14 16 C-24 14 -24 8 -26 2 Z"
            fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <circle cx="-12" cy="-6" r="4.5" fill="#E07A5F"/>
          <circle cx="2" cy="-11" r="4.5" fill="#6BA3BE"/>
          <circle cx="15" cy="-4" r="4.5" fill="#81B29A"/>
          <circle cx="6" cy="4" r="4" fill="#B8A1D9"/>
        </g>
      </g>`;case"story_treehouse":return`<g data-town-stop="story_treehouse">
        ${glowAura}
        <!-- Organic storybook oak trunk -->
        <path d="M-26 68 C-20 26 -18 -4 -24 -34 L24 -34 C18 -4 20 26 30 68 Z"
          fill="#B37D52" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <!-- Lush sage foliage canopy -->
        <path d="M-86 -34 C-102 -78 -56 -112 -14 -100 C8 -124 58 -118 72 -84 C104 -74 102 -28 68 -16 L-64 -16 C-86 -16 -84 -24 -86 -34 Z"
          fill="url(#${u}_sage)" stroke="${TOWN_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <!-- Cozy wooden cabin tucked inside tree -->
        <path d="M-42 -10 L-38 -58 L38 -58 L42 -10 Z" fill="#F6E2C0" stroke="${TOWN_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M-54 -54 L0 -90 L54 -54 Z" fill="url(#${u}_coral)" stroke="${TOWN_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="0" cy="-34" r="14" fill="${winFill}" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <!-- Wooden rope ladder -->
        <path d="M-12 -10 L-12 58 M12 -10 L12 58 M-12 6 L12 6 M-12 22 L12 22 M-12 38 L12 38"
          stroke="${TOWN_INK}" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Hanging glowing lantern micro-life -->
        <g transform="translate(66, -16)" class="${animated?`${u}_lantern`:""}">
          <path d="M0 0 L0 16" stroke="${TOWN_INK}" stroke-width="3"/>
          <circle cx="0" cy="24" r="16" fill="#F2CC8F" opacity="${nightGlow?.55:.28}"/>
          <path d="M-8 16 L8 16 L10 30 L-10 30 Z" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3.4" stroke-linejoin="round"/>
        </g>
      </g>`;case"kindness_terrarium":return`<g data-town-stop="kindness_terrarium">
        ${glowAura}
        <!-- Warm stone garden base -->
        <path d="M-86 48 C-86 32 86 32 86 48 L78 62 C30 70 -30 70 -78 62 Z"
          fill="#EBD6B7" stroke="${TOWN_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Glass storybook terrarium dome -->
        <path d="M-76 42 C-76 -46 76 -46 76 42 Z"
          fill="#6BA3BE" fill-opacity="${nightGlow?.26:.18}" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <!-- Mini tree & wildflowers inside dome -->
        <path d="M-8 40 L-6 12 L6 12 L8 40 Z" fill="#A8744F" stroke="${TOWN_INK}" stroke-width="3.4"/>
        <path d="M-32 14 C-42 -8 -18 -26 0 -20 C22 -26 42 -6 30 14 Z" fill="url(#${u}_sage)" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <circle cx="-12" cy="-2" r="5.5" fill="#E07A5F"/><circle cx="14" cy="0" r="5.5" fill="#F2CC8F"/>
        <path d="M-48 -2 C-34 -24 -12 -32 12 -30" fill="none" stroke="#FFFDF7" stroke-width="5" stroke-linecap="round" opacity="0.72"/>
        <!-- Spinning pastel pinwheel (r\xFCzg\xE2r g\xFCl\xFC) micro-life -->
        <g transform="translate(86, 44)">
          <path d="M0 16 L0 -26" stroke="${TOWN_INK}" stroke-width="4" stroke-linecap="round"/>
          <g transform="translate(0, -26)" class="${animated?`${u}_spin`:""}">
            <path d="M0 0 C-14 -14 -4 -24 4 -10 Z" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="2.6"/>
            <path d="M0 0 C14 -14 24 -4 10 4 Z" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.6"/>
            <path d="M0 0 C14 14 4 24 -4 10 Z" fill="#6BA3BE" stroke="${TOWN_INK}" stroke-width="2.6"/>
            <path d="M0 0 C-14 14 -24 4 -10 -4 Z" fill="#B8A1D9" stroke="${TOWN_INK}" stroke-width="2.6"/>
            <circle cx="0" cy="0" r="4" fill="#FFFDF7" stroke="${TOWN_INK}" stroke-width="2.4"/>
          </g>
        </g>
      </g>`;case"play_square":return`<g data-town-stop="play_square">
        ${glowAura}
        <!-- Festive poles & waving pastel bunting -->
        <path d="M-76 54 L-76 -40 M76 54 L76 -40" stroke="#A8744F" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M-76 -34 Q0 -4 76 -34" fill="none" stroke="${TOWN_INK}" stroke-width="3.4"/>
        <g class="${animated?`${u}_sway`:""}">
          <path d="M-56 -24 L-40 -20 L-50 -2 Z" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-24 -16 L-6 -14 L-16 4 Z" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M10 -14 L28 -16 L18 4 Z" fill="#81B29A" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M42 -20 L58 -24 L50 -2 Z" fill="#B8A1D9" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
        </g>
        <!-- Friendly curved pastel slide -->
        <path d="M-46 54 L-46 6 L-12 6 L-12 54" fill="none" stroke="${TOWN_INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M-12 10 C12 12 22 44 54 48" fill="none" stroke="#E07A5F" stroke-width="11" stroke-linecap="round"/>
        <path d="M-12 10 C12 12 22 44 54 48" fill="none" stroke="${TOWN_INK}" stroke-width="3.6" stroke-linecap="round"/>
        <!-- Music xylophone bench -->
        <rect x="-32" y="34" width="44" height="14" rx="6" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3.6"/>
      </g>`;case"art_museum":return`<g data-town-stop="art_museum">
        ${glowAura}
        <!-- Storybook domed museum -->
        <path d="M-62 -16 C-56 -64 56 -64 62 -16 Z" fill="url(#${u}_lavender)" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <path d="M-76 52 L-72 -16 L72 -16 L76 52 Z" fill="#FFF8EA" stroke="${TOWN_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Soft classical pillars & frame -->
        <rect x="-56" y="-12" width="14" height="60" rx="5" fill="#F6E2C0" stroke="${TOWN_INK}" stroke-width="3.6"/>
        <rect x="42" y="-12" width="14" height="60" rx="5" fill="#F6E2C0" stroke="${TOWN_INK}" stroke-width="3.6"/>
        <rect x="-24" y="-4" width="48" height="34" rx="8" fill="${winFill}" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <circle cx="-4" cy="12" r="8" fill="#F2CC8F"/>
        <path d="M-20 26 Q0 14 20 26" fill="#81B29A"/>
        <!-- Sparkling star finial -->
        <g transform="translate(0, -64)" class="${animated?`${u}_twinkle`:""}">
          <path d="M0 -14 L4 -4 L14 -3 L6 4 L8 14 L0 8 L-8 14 L-6 4 L-14 -3 L-4 -4 Z"
            fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
        </g>
      </g>`;default:return`<g data-town-stop="magic_garage">
        ${glowAura}
        <!-- Chimney puffing pastel paint-smoke clouds (micro-life!) -->
        <rect x="34" y="-56" width="18" height="34" rx="5" fill="#C98A54" stroke="${TOWN_INK}" stroke-width="4"/>
        <g class="${animated?`${u}_puff`:""}">
          <circle cx="44" cy="-68" r="10" fill="#FFFDF7" stroke="${TOWN_INK}" stroke-width="3" opacity="0.92"/>
          <circle cx="56" cy="-84" r="13" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3" opacity="0.82"/>
          <circle cx="44" cy="-102" r="9" fill="#B8A1D9" stroke="${TOWN_INK}" stroke-width="2.6" opacity="0.72"/>
        </g>
        <!-- Rounded vintage Magic Garage -->
        <path d="M-76 54 L-74 -14 C-72 -44 72 -44 74 -14 L76 54 Z"
          fill="#FFF8EA" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <path d="M-84 -10 C-72 -50 72 -50 84 -10 Z"
          fill="url(#${u}_roof_sky)" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <!-- Wide arched garage bay with peeking friendly car bumper -->
        <path d="M-46 54 L-46 8 C-46 -12 46 -12 46 8 L46 54 Z"
          fill="#5E5048" stroke="${TOWN_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M-34 52 C-32 24 32 24 34 52 Z" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="3.6"/>
        <circle cx="-16" cy="40" r="6" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.6"/>
        <circle cx="16" cy="40" r="6" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.6"/>
        <path d="M-6 43 Q0 48 6 43" fill="none" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linecap="round"/>
      </g>`}}function renderStandaloneStopSvg(stopId,{nightGlow=!1,animated=!0,uid="stop02"}={}){const stop=TOWN_STOPS_6.find(s=>s.id===stopId)||TOWN_STOPS_6[0],u=`${uid}_${stop.id}`,css=animated?`<style>
        .${u}_sway{transform-origin:center bottom;animation:${u}_ks 4.6s ease-in-out infinite}
        .${u}_lantern{transform-origin:0 0;animation:${u}_kl 3.8s ease-in-out infinite}
        .${u}_spin{animation:${u}_ksp 7s linear infinite}
        .${u}_twinkle{animation:${u}_kt 3.4s ease-in-out infinite}
        .${u}_puff{animation:${u}_kp 4.4s ease-in-out infinite}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
        @keyframes ${u}_kl{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
        @keyframes ${u}_ksp{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes ${u}_kt{0%,100%{opacity:.55}50%{opacity:1}}
        @keyframes ${u}_kp{0%,100%{transform:translateY(0) scale(1);opacity:.9}50%{transform:translateY(-10px) scale(1.06);opacity:.65}}
        @media(prefers-reduced-motion:reduce){.${u}_sway,.${u}_lantern,.${u}_spin,.${u}_twinkle,.${u}_puff{animation:none!important}}
      </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-130 -140 260 240" data-town-stop-card="${stop.id}" role="img" aria-label="${stop.trName}">
    <defs>
      <linearGradient id="${u}_coral" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#EB8E74"/><stop offset="100%" stop-color="#D4694D"/></linearGradient>
      <linearGradient id="${u}_sage" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#96C5AE"/><stop offset="100%" stop-color="#6F9F87"/></linearGradient>
      <linearGradient id="${u}_roof_sky" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#89BCD4"/><stop offset="100%" stop-color="#5B92AD"/></linearGradient>
      <linearGradient id="${u}_lavender" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#CBB8E8"/><stop offset="100%" stop-color="#A68DC9"/></linearGradient>
      <filter id="${u}_paper" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <ellipse cx="0" cy="64" rx="92" ry="18" fill="#81B29A" opacity="0.28"/>
      ${renderStopArtwork(stop.id,{u,nightGlow,animated})}
    </g>
  </svg>`}const TOWN_VIEWBOX=Object.freeze({width:1600,height:720}),TOWN_ATMOSPHERES_4=Object.freeze({morning:{id:"morning",assetSlot:"town.map.morning",labelTr:"Sabah \u2014 Polen ve Taze G\xFCne\u015F",labelEn:"Morning \u2014 Soft Pollen & Sunrise",skyTop:"#A8D5E8",skyMid:"#E6F4F5",skyLow:"#FFF4DA",hillFar:"#A3CCB3",hillMid:"#8BBF9F",hillNear:"#79B190",pathFill:"#FBF0DA",celestialX:240,celestialY:126,nightGlow:!1,particleKind:"pollen",boboPose:"idle_wave"},day:{id:"day",assetSlot:"town.map.day",labelTr:"\xD6\u011Fle \u2014 S\xFCz\xFClen Bulutlar ve Oyun",labelEn:"Daytime \u2014 Drifting Clouds & Play",skyTop:"#6BA3BE",skyMid:"#B9DFEE",skyLow:"#FFFDF7",hillFar:"#9BC7AB",hillMid:"#81B29A",hillNear:"#6EA389",pathFill:"#F9EBD0",celestialX:790,celestialY:102,nightGlow:!1,particleKind:"clouds_birds",boboPose:"happy_jump"},sunset:{id:"sunset",assetSlot:"town.map.sunset",labelTr:"G\xFCn Bat\u0131m\u0131 \u2014 Fenerler Yan\u0131yor (sure.js: set)",labelEn:"Sunset \u2014 Warm Lanterns Glow",skyTop:"#B8A1D9",skyMid:"#E8B7A6",skyLow:"#F5D69E",hillFar:"#8EA89A",hillMid:"#769888",hillNear:"#628676",pathFill:"#F1DEC0",celestialX:1320,celestialY:174,nightGlow:!0,particleKind:"lantern_glow",boboPose:"sleepy_yawn"},night:{id:"night",assetSlot:"town.map.night",labelTr:"Gece \u2014 Ate\u015Fb\xF6cekleri ve Uyku (sure.js: done)",labelEn:"Night \u2014 Gentle Fireflies & Sleep",skyTop:"#6B608C",skyMid:"#8A7CB3",skyLow:"#557E99",hillFar:"#5D7E79",hillMid:"#4E706A",hillNear:"#42625B",pathFill:"#CFC6BA",celestialX:1260,celestialY:118,nightGlow:!0,particleKind:"fireflies",boboPose:"sleeping_blanket"}});function resolveTownAtmosphere({timePart="day",sunPhase="high"}={}){return sunPhase==="done"||timePart==="night"?TOWN_ATMOSPHERES_4.night:sunPhase==="set"||timePart==="evening"?TOWN_ATMOSPHERES_4.sunset:timePart==="morning"?TOWN_ATMOSPHERES_4.morning:TOWN_ATMOSPHERES_4.day}function buildAtmosphereParticles(atm,u,animated){const clsDrift=animated?`class="${u}_drift"`:"",clsTwinkle=animated?`class="${u}_twinkle"`:"",clsFloat=animated?`class="${u}_float"`:"";if(atm.particleKind==="pollen")return`<g data-atmosphere-particles="pollen" ${clsFloat}>
      ${[[180,220],[390,170],[610,240],[860,180],[1080,220],[1310,190],[1460,260]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${4+i%3*1.5}" fill="#FFFDF7" opacity="0.82"/>
        <circle cx="${x+28}" cy="${y+24}" r="3" fill="#F2CC8F" opacity="0.78"/>`).join("")}
    </g>`;if(atm.particleKind==="clouds_birds")return`<g data-atmosphere-particles="clouds_birds" ${clsDrift}>
      <path d="M510 144 Q520 134 530 144 Q540 134 550 144" fill="none" stroke="${TOWN_INK}" stroke-width="3" stroke-linecap="round" opacity="0.55"/>
      <path d="M560 122 Q568 114 576 122 Q584 114 592 122" fill="none" stroke="${TOWN_INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.45"/>
      <path d="M1110 148 Q1119 140 1128 148 Q1137 140 1146 148" fill="none" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linecap="round" opacity="0.5"/>
    </g>`;if(atm.particleKind==="lantern_glow")return`<g data-atmosphere-particles="lantern_glow" ${clsTwinkle}>
      ${[[220,420],[540,390],[880,410],[1210,430],[1440,390]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="22" fill="#F2CC8F" opacity="0.32"/>
        <circle cx="${x}" cy="${y}" r="6" fill="#FFFDF7" opacity="0.88"/>`).join("")}
    </g>`;const stars=[[140,86],[320,122],[520,76],[740,118],[960,82],[1120,136],[1450,92]],bugs=[[260,520],[580,550],[820,490],[1090,560],[1350,510],[1490,460]];return`<g data-atmosphere-particles="fireflies">
    <g ${clsTwinkle}>
      ${stars.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${3+i%2*1.5}" fill="#FFFDF7" opacity="0.85"/>`).join("")}
    </g>
    <g ${clsFloat}>
      ${bugs.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="14" fill="#F2CC8F" opacity="0.28"/>
        <circle cx="${x}" cy="${y}" r="4.5" fill="#FFF6C9"/>`).join("")}
    </g>
  </g>`}function renderLivingTownMapSvg(atmosphereId="day",{animated=!0,uid="town02"}={}){const atm=TOWN_ATMOSPHERES_4[atmosphereId]||TOWN_ATMOSPHERES_4.day,u=`${uid}_${atm.id}`,celestial=atm.id==="night"?`<g transform="translate(${atm.celestialX}, ${atm.celestialY})">
        <circle cx="0" cy="0" r="68" fill="#F2CC8F" opacity="0.18"/>
        <path d="M12 -36 C-24 -36 -42 -4 -30 24 C-18 50 22 52 40 30 C16 36 -4 18 -2 -6 C0 -20 5 -30 12 -36 Z"
          fill="#F9DFAA" stroke="${TOWN_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M-12 6 Q-6 12 0 6" fill="none" stroke="${TOWN_INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>`:`<g transform="translate(${atm.celestialX}, ${atm.celestialY})">
        <circle cx="0" cy="0" r="78" fill="url(#${u}_sun_glow)"/>
        <circle cx="0" cy="0" r="40" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3.2" stroke-opacity="0.45"/>
      </g>`,css=animated?`<style>
        .${u}_drift{animation:${u}_kd 14s ease-in-out infinite}
        .${u}_float{animation:${u}_kf 4.2s ease-in-out infinite}
        .${u}_twinkle{animation:${u}_kt 3.4s ease-in-out infinite}
        .${u}_sway{transform-origin:center bottom;animation:${u}_ks 4.6s ease-in-out infinite}
        .${u}_lantern{transform-origin:0 0;animation:${u}_kl 3.8s ease-in-out infinite}
        .${u}_spin{animation:${u}_ksp 7s linear infinite}
        .${u}_puff{animation:${u}_kp 4.4s ease-in-out infinite}
        @keyframes ${u}_kd{0%,100%{transform:translateX(0)}50%{transform:translateX(26px)}}
        @keyframes ${u}_kf{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes ${u}_kt{0%,100%{opacity:.55}50%{opacity:1}}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
        @keyframes ${u}_kl{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
        @keyframes ${u}_ksp{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes ${u}_kp{0%,100%{transform:translateY(0) scale(1);opacity:.9}50%{transform:translateY(-10px) scale(1.06);opacity:.65}}
        @media(prefers-reduced-motion:reduce){.${u}_drift,.${u}_float,.${u}_twinkle,.${u}_sway,.${u}_lantern,.${u}_spin,.${u}_puff{animation:none!important}}
      </style>`:"",stopsSvg=TOWN_STOPS_6.map(stop=>{const x=Math.round(stop.xPercent/100*1600),y=Math.round(stop.yPercent/100*720);return`<g transform="translate(${x}, ${y})">${renderStopArtwork(stop.id,{u,nightGlow:atm.nightGlow,animated})}</g>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 720" data-town-atmosphere="${atm.id}" role="img" aria-label="Umi Ya\u015Fayan Kasabas\u0131 \u2014 ${atm.labelTr}">
    <defs>
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${atm.skyTop}"/>
        <stop offset="56%" stop-color="${atm.skyMid}"/>
        <stop offset="100%" stop-color="${atm.skyLow}"/>
      </linearGradient>
      <radialGradient id="${u}_sun_glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF5C4" stop-opacity="0.9"/>
        <stop offset="60%" stop-color="#F2CC8F" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${u}_coral" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#EB8E74"/><stop offset="100%" stop-color="#D4694D"/></linearGradient>
      <linearGradient id="${u}_sage" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#96C5AE"/><stop offset="100%" stop-color="#6F9F87"/></linearGradient>
      <linearGradient id="${u}_roof_sky" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#89BCD4"/><stop offset="100%" stop-color="#5B92AD"/></linearGradient>
      <linearGradient id="${u}_lavender" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#CBB8E8"/><stop offset="100%" stop-color="#A68DC9"/></linearGradient>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <!-- Sky backdrop -->
      <rect width="1600" height="720" fill="url(#${u}_sky)"/>
      ${celestial}

      <!-- Fluffy storybook clouds -->
      <g class="${animated?`${u}_drift`:""}" opacity="${atm.id==="night"?.36:.9}">
        <path d="M168 158 C154 158 148 144 158 136 C166 118 194 114 212 126 C228 110 264 116 272 136 C288 138 292 158 276 158 Z" fill="#FFFDF7"/>
        <path d="M848 154 C832 154 826 138 838 128 C848 106 882 102 904 116 C924 98 966 106 976 128 C996 130 1000 154 980 154 Z" fill="#FFFDF7" data-secret-id="secret_cloud_rainbow"/>
        <path d="M1370 144 C1358 144 1352 132 1360 124 C1368 110 1392 108 1408 118 C1422 106 1450 112 1456 126 C1468 128 1470 144 1456 144 Z" fill="#FFFDF7"/>
      </g>

      <!-- Far rolling hills -->
      <path d="M-20 390 C220 278 440 318 680 356 C940 398 1180 284 1620 352 L1620 740 L-20 740 Z" fill="${atm.hillFar}"/>
      <!-- Mid hills -->
      <path d="M-20 448 C280 374 520 434 820 398 C1120 362 1360 412 1620 382 L1620 740 L-20 740 Z" fill="${atm.hillMid}"/>
      <!-- Near meadow -->
      <path d="M-20 526 C310 478 620 536 960 494 C1240 462 1440 508 1620 486 L1620 740 L-20 740 Z" fill="${atm.hillNear}"/>

      <!-- Winding warm cream town road linking all 6 stops -->
      <path d="M80 620 C240 568 380 510 540 548 C720 590 920 520 1120 554 C1290 582 1420 548 1560 566"
        fill="none" stroke="${atm.pathFill}" stroke-width="52" stroke-linecap="round"/>
      <path d="M80 620 C240 568 380 510 540 548 C720 590 920 520 1120 554 C1290 582 1420 548 1560 566"
        fill="none" stroke="${TOWN_INK}" stroke-width="3" stroke-dasharray="10 14" stroke-linecap="round" opacity="0.28"/>

      <!-- Quiet lily-pad pond for secret_pond_frog -->
      <g transform="translate(690, 560)" data-secret-id="secret_pond_frog">
        <path d="M-86 8 C-88 -18 -24 -30 34 -24 C86 -18 98 10 66 28 C28 46 -64 42 -86 8 Z"
          fill="#6BA3BE" opacity="${atm.id==="night"?.65:.85}" stroke="${TOWN_INK}" stroke-width="3.6"/>
        <ellipse cx="-24" cy="4" rx="20" ry="9" fill="#81B29A" stroke="${TOWN_INK}" stroke-width="2.6"/>
        <ellipse cx="28" cy="12" rx="16" ry="7" fill="#81B29A" stroke="${TOWN_INK}" stroke-width="2.6"/>
      </g>

      <!-- All 6 Storybook Stops -->
      ${stopsSvg}

      <!-- Additional sir.js Secret Spots -->
      <g transform="translate(416, 432)" data-secret-id="secret_hollow_bunny">
        <ellipse cx="0" cy="8" rx="18" ry="11" fill="#5E4534" stroke="${TOWN_INK}" stroke-width="3"/>
        <path d="M-7 4 C-9 -12 -2 -14 0 2 M3 4 C5 -12 12 -10 8 4" fill="#FFFDF7" stroke="${TOWN_INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <g transform="translate(1152, 547)" data-secret-id="secret_garden_firefly">
        <circle cx="-12" cy="8" r="7" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="2.4"/>
        <circle cx="8" cy="10" r="6" fill="#B8A1D9" stroke="${TOWN_INK}" stroke-width="2.4"/>
        <circle cx="0" cy="-6" r="12" fill="#F2CC8F" opacity="0.4"/>
        <circle cx="0" cy="-6" r="4.5" fill="#FFFDF7" stroke="${TOWN_INK}" stroke-width="2"/>
      </g>
      <g transform="translate(1472, 490)" data-secret-id="secret_garage_horn">
        <circle cx="-10" cy="0" r="9" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="2.8"/>
        <path d="M-2 -3 L14 -9 L14 9 L-2 3 Z" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
      </g>

      <!-- Atmosphere Living Particles -->
      ${buildAtmosphereParticles(atm,u,animated)}
    </g>
  </svg>`}typeof window<"u"&&(window.BDS_TOWN_PACK02={TOWN_VIEWBOX,TOWN_ATMOSPHERES_4,TOWN_STOPS_6,TOWN_SECRETS_5,resolveTownAtmosphere,renderLivingTownMapSvg,renderStandaloneStopSvg})})(),(function(){"use strict";const SEASON_INK="#3D322C",SEASON_VIEWBOX=Object.freeze({width:1600,height:720}),SEASONS_5=Object.freeze([{id:"spring_blossoms",assetSlot:"town.season.spring_blossoms",fileName:"svg/season-spring_blossoms.svg",trName:"Bahar \xC7i\xE7ek Ya\u011Fmuru",enName:"Spring Blossom Drift",months:[3,4,5],hotspot:{id:"season_spring_daisy",xPercent:34,yPercent:78,wordEn:"spring daisy",wordTr:"bahar papatyas\u0131",reactionTr:"Pembe bahar yapraklar\u0131 r\xFCzg\xE2rda dans etti!"}},{id:"summer_festival",assetSlot:"town.season.summer_festival",fileName:"svg/season-summer_festival.svg",trName:"Yaz \u015Eenli\u011Fi & K\xF6p\xFCkler",enName:"Summer Festival & Bubbles",months:[6,7,8],hotspot:{id:"season_summer_bubble",xPercent:58,yPercent:30,wordEn:"soap bubble",wordTr:"yaz k\xF6p\xFC\u011F\xFC",reactionTr:"P\u0131t! Parlak yaz k\xF6p\xFC\u011F\xFC g\xF6ky\xFCz\xFCnde g\xF6kku\u015Fa\u011F\u0131 a\xE7t\u0131!"}},{id:"autumn_leaves",assetSlot:"town.season.autumn_leaves",fileName:"svg/season-autumn_leaves.svg",trName:"Sonbahar Yaprak Dans\u0131",enName:"Autumn Leaf Dance",months:[9,10,11],hotspot:{id:"season_autumn_pumpkin",xPercent:74,yPercent:80,wordEn:"little pumpkin",wordTr:"minik balkaba\u011F\u0131",reactionTr:"Turuncu sonbahar yapraklar\u0131 h\u0131\u015F\u0131rdayarak u\xE7u\u015Ftu!"}},{id:"winter_lanterns",assetSlot:"town.season.winter_lanterns",fileName:"svg/season-winter_lanterns.svg",trName:"K\u0131\u015F Kar Taneleri & Fenerler",enName:"Winter Snow & Warm Lanterns",months:[12,1,2],hotspot:{id:"season_winter_snowman",xPercent:22,yPercent:78,wordEn:"friendly snowman",wordTr:"g\xFClery\xFCzl\xFC kardan adam",reactionTr:"Atk\u0131l\u0131 kardan adam s\u0131cak fenerle sana el sallad\u0131!"}},{id:"celebration_23_nisan",assetSlot:"town.season.celebration_23_nisan",fileName:"svg/season-celebration_23_nisan.svg",trName:"\xC7ocuk \u015Eenli\u011Fi & Y\u0131ld\u0131z Balonlar\u0131",enName:"Children Festival & Balloons",months:[4],hotspot:{id:"season_festival_balloon",xPercent:50,yPercent:24,wordEn:"festival balloon",wordTr:"\u015Fenlik balonu",reactionTr:"Ya\u015Fas\u0131n! Pastel balonlar ve y\u0131ld\u0131z konfetileri y\xFCkseldi!"}}]);function resolveSeasonByDate(date=new Date){const m=date.getMonth()+1,d=date.getDate();return m===4&&d>=20&&d<=25?SEASONS_5[4]:m>=3&&m<=5?SEASONS_5[0]:m>=6&&m<=8?SEASONS_5[1]:m>=9&&m<=11?SEASONS_5[2]:SEASONS_5[3]}function renderSeasonBody(seasonId,u,animated){const fall=animated?`class="${u}_fall"`:"",floatCls=animated?`class="${u}_float"`:"",sway=animated?`class="${u}_sway"`:"";switch(seasonId){case"spring_blossoms":return`
        <g data-season-particles="petals" ${fall}>
          ${[[160,140],[340,210],[540,120],[780,190],[1020,130],[1260,220],[1460,150],[440,340],[920,310],[1340,360]].map(([x,y],i)=>`<path d="M${x} ${y} C${x-10} ${y-12} ${x+12} ${y-14} ${x+14} ${y} C${x+10} ${y+10} ${x-6} ${y+10} ${x} ${y} Z"
              fill="${i%2===0?"#F2B8C6":"#FFFDF7"}" stroke="${SEASON_INK}" stroke-width="2" opacity="0.9"/>`).join("")}
        </g>
        <!-- Spring Daisy Cluster Hotspot -->
        <g transform="translate(544, 562)" data-season-hotspot="season_spring_daisy" ${sway}>
          <circle cx="-22" cy="10" r="12" fill="#FFFDF7" stroke="${SEASON_INK}" stroke-width="2.6"/>
          <circle cx="-22" cy="10" r="5" fill="#F2CC8F"/>
          <circle cx="8" cy="0" r="15" fill="#FFFDF7" stroke="${SEASON_INK}" stroke-width="2.8"/>
          <circle cx="8" cy="0" r="6" fill="#F2CC8F"/>
          <circle cx="34" cy="14" r="11" fill="#F2B8C6" stroke="${SEASON_INK}" stroke-width="2.4"/>
          <circle cx="34" cy="14" r="4.5" fill="#FFFDF7"/>
        </g>
      `;case"summer_festival":{const bubbles=[[260,240,18],[480,180,22],[740,220,16],[928,216,28],[1180,170,20],[1410,250,18]];return`
        <!-- Festive Overhead Bunting -->
        <g ${sway}>
          <path d="M-10 42 Q400 132 800 58 Q1200 132 1610 42" fill="none" stroke="${SEASON_INK}" stroke-width="3.6"/>
          ${[160,320,480,640,960,1120,1280,1440].map((x,i)=>{const colors=["#E07A5F","#F2CC8F","#81B29A","#6BA3BE","#B8A1D9"];return`<path d="M${x-18} ${84+i%2*8} L${x+18} ${84+i%2*8} L${x} ${124+i%2*8} Z"
              fill="${colors[i%colors.length]}" stroke="${SEASON_INK}" stroke-width="2.8" stroke-linejoin="round"/>`}).join("")}
        </g>
        <g data-season-particles="bubbles" ${floatCls}>
          ${bubbles.map(([x,y,r],i)=>`<g ${i===3?'data-season-hotspot="season_summer_bubble"':""}>
              <circle cx="${x}" cy="${y}" r="${r}" fill="#E6F6FA" fill-opacity="0.55" stroke="#6BA3BE" stroke-width="2.8"/>
              <circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.25}" fill="#FFFDF7"/>
            </g>`).join("")}
        </g>
      `}case"autumn_leaves":{const leaves=[[150,150],[380,220],[620,140],[860,210],[1090,150],[1320,230],[1490,140],[510,360],[1010,340]],cols=["#E07A5F","#F2CC8F","#C98A54"];return`
        <g data-season-particles="autumn_leaves" ${fall}>
          ${leaves.map(([x,y],i)=>`<g transform="translate(${x}, ${y}) rotate(${i*35%90-45})">
              <path d="M0 -16 C12 -8 14 8 0 16 C-14 8 -12 -8 0 -16 Z" fill="${cols[i%cols.length]}" stroke="${SEASON_INK}" stroke-width="2.4"/>
              <path d="M0 -10 L0 18" stroke="${SEASON_INK}" stroke-width="2" stroke-linecap="round"/>
            </g>`).join("")}
        </g>
        <!-- Little Storybook Pumpkin Hotspot -->
        <g transform="translate(1184, 576)" data-season-hotspot="season_autumn_pumpkin">
          <ellipse cx="-16" cy="8" rx="18" ry="22" fill="#E07A5F" stroke="${SEASON_INK}" stroke-width="3.4"/>
          <ellipse cx="16" cy="8" rx="18" ry="22" fill="#E07A5F" stroke="${SEASON_INK}" stroke-width="3.4"/>
          <ellipse cx="0" cy="8" rx="18" ry="24" fill="#EB8E74" stroke="${SEASON_INK}" stroke-width="3.4"/>
          <path d="M0 -16 C2 -26 10 -28 14 -24" fill="none" stroke="#81B29A" stroke-width="5" stroke-linecap="round"/>
        </g>
      `}case"winter_lanterns":return`
        <!-- Soft Snowfall & Cozy Warm Lantern Garlands -->
        <g data-season-particles="snowflakes" ${fall}>
          ${[[120,110],[290,190],[470,120],[660,210],[850,100],[1040,180],[1240,120],[1430,200],[380,330],[760,310],[1160,340],[1500,320]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${5+i%3*2}" fill="#FFFDF7" stroke="#6BA3BE" stroke-width="1.4" opacity="0.9"/>`).join("")}
        </g>
        <!-- Friendly Scarf Snowman Hotspot -->
        <g transform="translate(352, 562)" data-season-hotspot="season_winter_snowman">
          <circle cx="0" cy="24" r="30" fill="#FFFDF7" stroke="${SEASON_INK}" stroke-width="3.8"/>
          <circle cx="0" cy="-16" r="21" fill="#FFFDF7" stroke="${SEASON_INK}" stroke-width="3.8"/>
          <path d="M-18 -2 Q0 8 18 -2" fill="none" stroke="#E07A5F" stroke-width="8" stroke-linecap="round"/>
          <path d="M12 0 L18 22" stroke="#E07A5F" stroke-width="7" stroke-linecap="round"/>
          <circle cx="-7" cy="-20" r="3" fill="${SEASON_INK}"/><circle cx="7" cy="-20" r="3" fill="${SEASON_INK}"/>
          <path d="M0 -16 L12 -13 L0 -10 Z" fill="#F2CC8F" stroke="${SEASON_INK}" stroke-width="2"/>
        </g>
        <!-- Warm Winter Glow Lanterns -->
        <g ${floatCls}>
          ${[[560,110],[1040,118],[1410,124]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="28" fill="#F2CC8F" opacity="0.34"/>
             <rect x="${x-10}" y="${y-12}" width="20" height="24" rx="6" fill="#F2CC8F" stroke="${SEASON_INK}" stroke-width="3"/>`).join("")}
        </g>
      `;default:return`
        <g data-season-particles="balloons" ${floatCls}>
          ${[[220,190,"#E07A5F"],[440,140,"#F2CC8F"],[800,172,"#B8A1D9"],[1180,148,"#81B29A"],[1390,188,"#6BA3BE"]].map(([x,y,col],i)=>`<g transform="translate(${x}, ${y})" ${i===2?'data-season-hotspot="season_festival_balloon"':""}>
              <path d="M0 32 C-8 56 8 74 0 96" fill="none" stroke="${SEASON_INK}" stroke-width="2.6" stroke-linecap="round"/>
              <ellipse cx="0" cy="0" rx="26" ry="32" fill="${col}" stroke="${SEASON_INK}" stroke-width="3.6"/>
              <ellipse cx="-8" cy="-10" rx="6" ry="10" fill="#FFFDF7" opacity="0.45"/>
            </g>`).join("")}
        </g>
        <g ${sway}>
          ${[[310,100],[640,92],[980,96],[1280,104]].map(([x,y])=>`<path d="M${x} ${y-12} L${x+4} ${y-4} L${x+12} ${y-3} L${x+6} ${y+3} L${x+8} ${y+12} L${x} ${y+7} L${x-8} ${y+12} L${x-6} ${y+3} L${x-12} ${y-3} L${x-4} ${y-4} Z"
              fill="#F2CC8F" stroke="${SEASON_INK}" stroke-width="2.2" stroke-linejoin="round"/>`).join("")}
        </g>
      `}}function renderSeasonalOverlaySvg(seasonId="spring_blossoms",{animated=!0,uid="sn07"}={}){const s=SEASONS_5.find(x=>x.id===seasonId)||SEASONS_5[0],u=`${uid}_${s.id}`,css=animated?`<style>
        .${u}_fall{animation:${u}_kf 5.4s ease-in-out infinite}
        .${u}_float{animation:${u}_kfl 4.6s ease-in-out infinite}
        .${u}_sway{transform-origin:center top;animation:${u}_ks 4.2s ease-in-out infinite}
        @keyframes ${u}_kf{0%,100%{transform:translateY(0) translateX(0)}50%{transform:translateY(16px) translateX(10px)}}
        @keyframes ${u}_kfl{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
        @media(prefers-reduced-motion:reduce){.${u}_fall,.${u}_float,.${u}_sway{animation:none!important}}
      </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 720" data-season-overlay="${s.id}" role="img" aria-label="${s.trName}">
    <defs>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      ${renderSeasonBody(s.id,u,animated)}
    </g>
  </svg>`}typeof window<"u"&&(window.BDS_SEASONS_PACK07={SEASON_VIEWBOX,SEASONS_5,resolveSeasonByDate,renderSeasonalOverlaySvg})})(),(function(){"use strict";const FRIEND_INK="#3D322C",FRIEND_ANCHORS=Object.freeze({head:{x:200,y:126},neck:{x:200,y:218},outfit:{x:200,y:260},hand:{x:138,y:252}}),FRIENDS_3=Object.freeze([{id:"pip_hedgehog",trName:"Merakl\u0131 Kirpi Pipo",enName:"Curious Hedgehog Pip",homeStop:"story_treehouse",roleTr:"Masal ve Ke\u015Fif Dostu",accent:"#E07A5F"},{id:"lulu_owl",trName:"Ressam Bayku\u015F Lulu",enName:"Painter Owl Lulu",homeStop:"paint_studio",roleTr:"Boya At\xF6lyesi & M\xFCze Dostu",accent:"#B8A1D9"},{id:"toto_turtle",trName:"Ne\u015Feli Kaplumba\u011Fa Toto",enName:"Cheerful Turtle Toto",homeStop:"kindness_terrarium",roleTr:"\u0130yilik Bah\xE7esi & Garaj Dostu",accent:"#81B29A"}]),FRIEND_POSES_3=Object.freeze([{id:"idle",trName:"S\u0131cak Kar\u015F\u0131lama",enName:"Warm Greeting"},{id:"happy",trName:"Ne\u015Feli Kutlama",enName:"Happy Celebration"},{id:"sleepy",trName:"Uykulu \u0130yi Geceler",enName:"Sleepy Goodnight"}]);function renderEyesAndMouth(cxL,cxR,cy,poseId){if(poseId==="sleepy")return`
      <path d="M${cxL-10} ${cy} Q${cxL} ${cy+9} ${cxL+10} ${cy}" fill="none" stroke="${FRIEND_INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M${cxR-10} ${cy} Q${cxR} ${cy+9} ${cxR+10} ${cy}" fill="none" stroke="${FRIEND_INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M192 ${cy+26} Q200 ${cy+32} 208 ${cy+26}" fill="none" stroke="${FRIEND_INK}" stroke-width="3.6" stroke-linecap="round"/>
    `;const mouth=poseId==="happy"?`<path d="M186 ${cy+22} Q200 ${cy+40} 214 ${cy+22} Z" fill="#E07A5F" stroke="${FRIEND_INK}" stroke-width="3.4" stroke-linejoin="round"/>`:`<path d="M188 ${cy+24} Q200 ${cy+34} 212 ${cy+24}" fill="none" stroke="${FRIEND_INK}" stroke-width="3.8" stroke-linecap="round"/>`;return`
    <g>
      <circle cx="${cxL}" cy="${cy}" r="11" fill="#4A3528"/>
      <circle cx="${cxL-3.5}" cy="${cy-3.5}" r="3.8" fill="#FFFDF7"/>
      <circle cx="${cxL+3.5}" cy="${cy+3}" r="1.8" fill="#FFFDF7"/>
      <circle cx="${cxR}" cy="${cy}" r="11" fill="#4A3528"/>
      <circle cx="${cxR-3.5}" cy="${cy-3.5}" r="3.8" fill="#FFFDF7"/>
      <circle cx="${cxR+3.5}" cy="${cy+3}" r="1.8" fill="#FFFDF7"/>
    </g>
    ${mouth}
  `}function renderFriendArtwork(friendId,poseId,u){const jumpShift=poseId==="happy"?"translate(0, -14)":"",armWave=poseId==="happy"?"rotate(-26 146 246)":"";switch(friendId){case"pip_hedgehog":return`<g transform="${jumpShift}">
        <!-- Soft rounded gouache quill crown (cozy, never spiky) -->
        <path d="M98 258 C78 214 96 156 134 126 C158 92 242 92 266 126 C304 156 322 214 302 258 C288 308 112 308 98 258 Z"
          fill="url(#${u}_quill)" stroke="${FRIEND_INK}" stroke-width="5" stroke-linejoin="round"/>
        <!-- Soft cream hedgehog face & round belly -->
        <path d="M126 254 C122 182 154 146 200 146 C246 146 278 182 274 254 C272 316 244 338 200 338 C156 338 128 316 126 254 Z"
          fill="#FFF4E0" stroke="${FRIEND_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <!-- Round ears -->
        <circle cx="140" cy="154" r="16" fill="#E6B88A" stroke="${FRIEND_INK}" stroke-width="4"/>
        <circle cx="260" cy="154" r="16" fill="#E6B88A" stroke="${FRIEND_INK}" stroke-width="4"/>
        <!-- Cheeks & little dark button nose -->
        <ellipse cx="152" cy="212" rx="14" ry="8" fill="#EE9A82" opacity="0.45"/>
        <ellipse cx="248" cy="212" rx="14" ry="8" fill="#EE9A82" opacity="0.45"/>
        ${renderEyesAndMouth(172,228,196,poseId)}
        <circle cx="200" cy="210" r="7" fill="${FRIEND_INK}"/>
        <!-- Cozy sage explorer neckerchief -->
        <path d="M150 250 Q200 272 250 250 L236 276 Q200 288 164 276 Z" fill="#81B29A" stroke="${FRIEND_INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <!-- Paws -->
        <ellipse cx="148" cy="264" rx="18" ry="12" transform="${armWave}" fill="#E6B88A" stroke="${FRIEND_INK}" stroke-width="3.8"/>
        <ellipse cx="252" cy="264" rx="18" ry="12" fill="#E6B88A" stroke="${FRIEND_INK}" stroke-width="3.8"/>
        <ellipse cx="168" cy="342" rx="22" ry="12" fill="#C98A54" stroke="${FRIEND_INK}" stroke-width="4"/>
        <ellipse cx="232" cy="342" rx="22" ry="12" fill="#C98A54" stroke="${FRIEND_INK}" stroke-width="4"/>
      </g>`;case"lulu_owl":return`<g transform="${jumpShift}">
        <!-- Pastel lavender-sage storybook owl body -->
        <path d="M118 242 C116 144 152 106 200 106 C248 106 284 144 282 242 C280 310 246 338 200 338 C154 338 120 310 118 242 Z"
          fill="url(#${u}_owl)" stroke="${FRIEND_INK}" stroke-width="5" stroke-linejoin="round"/>
        <!-- Little feathery ear tufts -->
        <path d="M142 126 L128 94 L166 112 M258 126 L272 94 L234 112" fill="#B8A1D9" stroke="${FRIEND_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <!-- Cream belly feathers -->
        <ellipse cx="200" cy="266" rx="58" ry="56" fill="#FFF4E0" stroke="${FRIEND_INK}" stroke-width="3.6"/>
        <path d="M174 252 Q184 260 194 252 M206 252 Q216 260 226 252 M186 278 Q200 288 214 278"
          fill="none" stroke="#B8A1D9" stroke-width="3.4" stroke-linecap="round"/>
        <!-- Soft wings -->
        <path d="M122 204 C90 226 88 276 118 292 C132 272 132 232 122 204 Z" fill="#9E86C4" stroke="${FRIEND_INK}" stroke-width="4.4" transform="${armWave}"/>
        <path d="M278 204 C310 226 312 276 282 292 C268 272 268 232 278 204 Z" fill="#9E86C4" stroke="${FRIEND_INK}" stroke-width="4.4"/>
        <!-- Friendly owl eye discs -->
        <circle cx="170" cy="182" r="26" fill="#FFFDF7" stroke="${FRIEND_INK}" stroke-width="3.6"/>
        <circle cx="230" cy="182" r="26" fill="#FFFDF7" stroke="${FRIEND_INK}" stroke-width="3.6"/>
        ${renderEyesAndMouth(170,230,182,poseId)}
        <!-- Warm honey beak -->
        <path d="M190 194 L210 194 L200 212 Z" fill="#F2CC8F" stroke="${FRIEND_INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Little feet -->
        <ellipse cx="174" cy="342" rx="18" ry="10" fill="#F2CC8F" stroke="${FRIEND_INK}" stroke-width="3.8"/>
        <ellipse cx="226" cy="342" rx="18" ry="10" fill="#F2CC8F" stroke="${FRIEND_INK}" stroke-width="3.8"/>
      </g>`;default:return`<g transform="${jumpShift}">
        <!-- Cozy storybook patterned shell behind body -->
        <path d="M110 264 C104 166 296 166 290 264 C284 316 116 316 110 264 Z"
          fill="url(#${u}_shell)" stroke="${FRIEND_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M150 228 Q200 202 250 228 M136 270 Q200 250 264 270" fill="none" stroke="#F2CC8F" stroke-width="6" stroke-linecap="round" opacity="0.8"/>
        <!-- Friendly round sage head & warm cream tummy -->
        <ellipse cx="200" cy="274" rx="64" ry="52" fill="#FFF4E0" stroke="${FRIEND_INK}" stroke-width="4.2"/>
        <circle cx="200" cy="168" r="54" fill="#96C5AE" stroke="${FRIEND_INK}" stroke-width="4.8"/>
        <ellipse cx="164" cy="182" rx="12" ry="7" fill="#EE9A82" opacity="0.45"/>
        <ellipse cx="236" cy="182" rx="12" ry="7" fill="#EE9A82" opacity="0.45"/>
        ${renderEyesAndMouth(178,222,166,poseId)}
        <!-- Arms & Sturdy Feet -->
        <ellipse cx="136" cy="264" rx="22" ry="14" transform="${armWave}" fill="#96C5AE" stroke="${FRIEND_INK}" stroke-width="4"/>
        <ellipse cx="264" cy="264" rx="22" ry="14" fill="#96C5AE" stroke="${FRIEND_INK}" stroke-width="4"/>
        <ellipse cx="166" cy="340" rx="24" ry="13" fill="#81B29A" stroke="${FRIEND_INK}" stroke-width="4"/>
        <ellipse cx="234" cy="340" rx="24" ry="13" fill="#81B29A" stroke="${FRIEND_INK}" stroke-width="4"/>
      </g>`}}function renderFriendPose(friendId="pip_hedgehog",poseId="idle",{animated=!0,nightMode=!1,uid="fr08"}={}){const friend=FRIENDS_3.find(f=>f.id===friendId)||FRIENDS_3[0],u=`${uid}_${friend.id}_${poseId}`,css=animated?`<style>
        .${u}_breath{transform-origin:200px 344px;animation:${u}_kb 4.4s ease-in-out infinite}
        @keyframes ${u}_kb{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.022)}}
        @media(prefers-reduced-motion:reduce){.${u}_breath{animation:none!important}}
      </style>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" data-friend-id="${friend.id}" data-friend-pose="${poseId}" role="img" aria-label="${friend.trName} \u2014 ${poseId}">
    <defs>
      <linearGradient id="${u}_quill" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#C98A54"/><stop offset="100%" stop-color="#9A623C"/></linearGradient>
      <linearGradient id="${u}_owl" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#C8B6E6"/><stop offset="100%" stop-color="#9E86C4"/></linearGradient>
      <linearGradient id="${u}_shell" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#81B29A"/><stop offset="100%" stop-color="#5E8E78"/></linearGradient>
      <filter id="${u}_paper" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <ellipse cx="200" cy="352" rx="92" ry="16" fill="${nightMode?"#9C87C2":"#3D322C"}" opacity="0.14"/>
      <g class="${animated?`${u}_breath`:""}">
        ${renderFriendArtwork(friend.id,poseId,u)}
        <!-- Compatible Anchor Slots for Paket 01/04 Accessories -->
        <g data-slot="outfit" data-anchor="200,260"/>
        <g data-slot="neck" data-anchor="200,218"/>
        <g data-slot="head" data-anchor="200,126"/>
        <g data-slot="hand" data-anchor="138,252"/>
      </g>
    </g>
  </svg>`}typeof window<"u"&&(window.BDS_FRIENDS_PACK08={FRIEND_ANCHORS,FRIENDS_3,FRIEND_POSES_3,renderFriendPose})})());
