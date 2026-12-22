(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},C={ink:"#3D322C",cream:"#FAF7F2",paper:"#FFFDF8",sand:"#EFE7DB",red:"#E07A5F",yellow:"#F2CC6B",blue:"#73AECF",green:"#81B29A",orange:"#EC9A5B",purple:"#9F86C0",pink:"#E5989B",wood:"#B07D56",woodLight:"#D8B38E"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const PLAYGROUND_SCENES_2=[{id:"scene_playground_counting_meadow",title:"G\xFCne\u015Fli \u015Eekil & Say\u0131 Park\u0131",subtitle:"Dokunarak \u015Fekilleri tan\u0131 ve noktalar\u0131 say"},{id:"scene_color_mixing_atelier",title:"Sihirli Renk Kar\u0131\u015F\u0131m Masas\u0131",subtitle:"\u0130ki ana rengi kar\u0131\u015Ft\u0131r, yeni rengi ke\u015Ffet"}],SHAPE_FRIENDS_4=[{id:"friend_circle_sun",shapeKey:"circle",tr:"Daire",en:"Circle",count:1,countTr:"Bir G\xFCne\u015F Noktas\u0131",bg:"#FFF6E0",fill:"#F2CC6B",accent:"#E07A5F",noteFreq:523.25},{id:"friend_triangle_tent",shapeKey:"triangle",tr:"\xDC\xE7gen",en:"Triangle",count:3,countTr:"\xDC\xE7 K\xF6\u015Fe \xB7 \xDC\xE7 Nokta",bg:"#EDF6F0",fill:"#81B29A",accent:"#5D8F69",noteFreq:587.33},{id:"friend_square_gift",shapeKey:"square",tr:"Kare",en:"Square",count:4,countTr:"D\xF6rt E\u015Fit Kenar",bg:"#EEF5FA",fill:"#73AECF",accent:"#4C89AD",noteFreq:659.25},{id:"friend_star_kite",shapeKey:"star",tr:"Y\u0131ld\u0131z",en:"Star",count:5,countTr:"Be\u015F Parlak U\xE7",bg:"#F8EFF6",fill:"#E5989B",accent:"#C86D4A",noteFreq:783.99}],COLOR_JARS_4=[{id:"jar_red_berry",colorKey:"red",tr:"K\u0131rm\u0131z\u0131",en:"Red",hex:"#E07A5F",bg:"#FCEEE9",noteFreq:523.25},{id:"jar_yellow_sun",colorKey:"yellow",tr:"Sar\u0131",en:"Yellow",hex:"#F2CC6B",bg:"#FDF7E3",noteFreq:587.33},{id:"jar_blue_sky",colorKey:"blue",tr:"Mavi",en:"Blue",hex:"#73AECF",bg:"#EAF4FA",noteFreq:659.25},{id:"jar_rainbow_mix",colorKey:"mix",tr:"Kar\u0131\u015F\u0131m K\xE2sesi",en:"Magic Bowl",hex:"#81B29A",bg:"#EEF7F0",noteFreq:783.99}],COLOR_MIX_RECIPES={"red+yellow":{tr:"Turuncu",en:"Orange",hex:"#EC9A5B",hintTr:"K\u0131rm\u0131z\u0131 ile Sar\u0131 bulu\u015Ftu, s\u0131cac\u0131k Turuncu oldu!"},"yellow+red":{tr:"Turuncu",en:"Orange",hex:"#EC9A5B",hintTr:"Sar\u0131 ile K\u0131rm\u0131z\u0131 bulu\u015Ftu, s\u0131cac\u0131k Turuncu oldu!"},"blue+yellow":{tr:"Ye\u015Fil",en:"Green",hex:"#81B29A",hintTr:"Mavi ile Sar\u0131 bulu\u015Ftu, taze yaprak Ye\u015Fili oldu!"},"yellow+blue":{tr:"Ye\u015Fil",en:"Green",hex:"#81B29A",hintTr:"Sar\u0131 ile Mavi bulu\u015Ftu, taze yaprak Ye\u015Fili oldu!"},"red+blue":{tr:"Mor",en:"Purple",hex:"#9F86C0",hintTr:"K\u0131rm\u0131z\u0131 ile Mavi bulu\u015Ftu, lavanta Moru oldu!"},"blue+red":{tr:"Mor",en:"Purple",hex:"#9F86C0",hintTr:"Mavi ile K\u0131rm\u0131z\u0131 bulu\u015Ftu, lavanta Moru oldu!"},"red+red":{tr:"Parlak K\u0131rm\u0131z\u0131",en:"Bright Red",hex:"#D8634B",hintTr:"\xC7ilek gibi capcanl\u0131 K\u0131rm\u0131z\u0131!"},"yellow+yellow":{tr:"G\xFCne\u015F Sar\u0131s\u0131",en:"Sunny Yellow",hex:"#F5C443",hintTr:"P\u0131r\u0131l p\u0131r\u0131l G\xFCne\u015F Sar\u0131s\u0131!"},"blue+blue":{tr:"Deniz Mavisi",en:"Ocean Blue",hex:"#5A9EC2",hintTr:"Sakin bir Deniz Mavisi!"}};function resolveColorMix(a,b){return COLOR_MIX_RECIPES[`${a}+${b}`]||{tr:"Ye\u015Fil",en:"Green",hex:"#81B29A",hintTr:"\u0130ki renk harika bir uyumla kar\u0131\u015Ft\u0131!"}}function renderPlaygroundSceneSvg(sceneId,uid="p58"){const f=paperFilter(`${uid}_${sceneId}`);return sceneId==="scene_color_mixing_atelier"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Sihirli Renk Kar\u0131\u015F\u0131m Masas\u0131">
  <defs>
    ${f}
    <linearGradient id="${uid}_wall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFF7EA"/>
      <stop offset="100%" stop-color="#F2E4CE"/>
    </linearGradient>
    <linearGradient id="${uid}_desk" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E2BF96"/>
      <stop offset="100%" stop-color="#C89B6E"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_wall)"/>
    <!-- Arched Atelier Window -->
    <path d="M440 430 L440 160 A200 130 0 0 1 840 160 L840 430 Z" fill="#DDF0F9" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="740" cy="180" r="46" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
    <path d="M490 250 Q550 215 610 245 Q660 220 715 255" fill="none" stroke="#FFFDF8" stroke-width="18" stroke-linecap="round"/>
    <line x1="640" y1="30" x2="640" y2="430" stroke="${C.ink}" stroke-width="5"/>
    <line x1="440" y1="260" x2="840" y2="260" stroke="${C.ink}" stroke-width="5"/>
    <!-- Pastel Bunting Pennants -->
    <path d="M70 85 Q640 165 1210 85" fill="none" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="160,96 205,152 240,104" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="295,112 340,168 378,120" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="905,120 945,168 990,112" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="1038,104 1075,152 1120,96" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>
    <!-- Wooden Paint Shelf Left & Right -->
    <rect x="90" y="290" width="230" height="22" rx="10" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="5"/>
    <rect x="122" y="220" width="46" height="70" rx="12" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="184" y="210" width="46" height="80" rx="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="246" y="225" width="46" height="65" rx="12" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="960" y="290" width="230" height="22" rx="10" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="1025" cy="252" r="36" fill="${C.purple}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="1115" cy="252" r="36" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Large Wooden Craft Table -->
    <path d="M0 445 L1280 445 L1280 720 L0 720 Z" fill="url(#${uid}_desk)" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="640" cy="565" rx="220" ry="62" fill="#FFFDF8" opacity="0.55" stroke="${C.ink}" stroke-width="4" stroke-dasharray="10 8"/>
    <!-- Soft Splashes on Table -->
    <circle cx="240" cy="555" r="22" fill="${C.red}" opacity="0.45"/>
    <circle cx="285" cy="590" r="14" fill="${C.yellow}" opacity="0.6"/>
    <circle cx="1020" cy="560" r="24" fill="${C.blue}" opacity="0.45"/>
    <circle cx="980" cy="595" r="15" fill="${C.green}" opacity="0.55"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="G\xFCne\u015Fli \u015Eekil ve Say\u0131 Park\u0131">
  <defs>
    ${f}
    <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D7EEFA"/>
      <stop offset="65%" stop-color="#FAF4E6"/>
      <stop offset="100%" stop-color="#F7EBD5"/>
    </linearGradient>
    <linearGradient id="${uid}_hill" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#A8D0A9"/>
      <stop offset="100%" stop-color="#7EA985"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_sky)"/>
    <!-- Warm Smiling Sun -->
    <circle cx="1080" cy="135" r="68" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="1062" cy="128" r="5" fill="${C.ink}"/>
    <circle cx="1098" cy="128" r="5" fill="${C.ink}"/>
    <path d="M1066 148 Q1080 162 1094 148" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Fluffy Storybook Clouds -->
    <path d="M135 165 Q160 120 210 132 Q245 102 292 132 Q335 130 342 168 Q342 195 300 195 L155 195 Q122 195 135 165 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <path d="M590 125 Q615 90 658 100 Q690 78 730 105 Q765 105 768 135 Q768 156 730 156 L610 156 Q580 156 590 125 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <!-- Soft Rainbow Arch -->
    <path d="M220 430 A420 260 0 0 1 1060 430" fill="none" stroke="${C.red}" stroke-width="22" opacity="0.55"/>
    <path d="M242 430 A398 242 0 0 1 1038 430" fill="none" stroke="${C.yellow}" stroke-width="22" opacity="0.65"/>
    <path d="M264 430 A376 224 0 0 1 1016 430" fill="none" stroke="${C.blue}" stroke-width="22" opacity="0.55"/>
    <!-- Rolling Meadow Hills -->
    <path d="M0 445 Q310 355 640 430 Q970 505 1280 395 L1280 720 L0 720 Z" fill="#C7DEC0" stroke="${C.ink}" stroke-width="5"/>
    <path d="M0 500 Q410 435 820 515 Q1060 555 1280 480 L1280 720 L0 720 Z" fill="url(#${uid}_hill)" stroke="${C.ink}" stroke-width="6"/>
    <!-- Wooden Number Stepping Stones -->
    <ellipse cx="260" cy="610" rx="76" ry="34" fill="#F6E8D0" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="510" cy="590" rx="76" ry="34" fill="#F6E8D0" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="770" cy="605" rx="76" ry="34" fill="#F6E8D0" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="1020" cy="585" rx="76" ry="34" fill="#F6E8D0" stroke="${C.ink}" stroke-width="5"/>
    <!-- Playground Treehouse Left -->
    <rect x="82" y="340" width="46" height="165" rx="14" fill="${C.wood}" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="105" cy="300" r="78" fill="#81B29A" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="165" cy="322" r="54" fill="#95C2A9" stroke="${C.ink}" stroke-width="5"/>
  </g>
</svg>`}function renderShapeFriendSvg(shapeId,uid="p58s"){const item=SHAPE_FRIENDS_4.find(s=>s.id===shapeId)||SHAPE_FRIENDS_4[0],f=paperFilter(`${uid}_${item.id}`);let bodyMarkup="";item.shapeKey==="circle"?bodyMarkup=`<circle cx="160" cy="148" r="82" fill="${item.fill}" stroke="${C.ink}" stroke-width="7"/>
      <circle cx="160" cy="148" r="64" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-dasharray="10 8" opacity="0.7"/>`:item.shapeKey==="triangle"?bodyMarkup=`<polygon points="160,54 252,226 68,226" fill="${item.fill}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>
      <polygon points="160,84 224,208 96,208" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-dasharray="9 8" opacity="0.65"/>`:item.shapeKey==="square"?bodyMarkup=`<rect x="78" y="68" width="164" height="164" rx="22" fill="${item.fill}" stroke="${C.ink}" stroke-width="7"/>
      <rect x="96" y="86" width="128" height="128" rx="14" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-dasharray="9 8" opacity="0.65"/>`:bodyMarkup=`<polygon points="160,48 188,112 256,118 204,164 220,232 160,196 100,232 116,164 64,118 132,112" fill="${item.fill}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>`;const faceY=item.shapeKey==="triangle"?166:150,dots=Array.from({length:item.count},(_,idx)=>`<circle cx="${160-(item.count-1)*28/2+idx*28}" cy="272" r="10" fill="${item.accent}" stroke="${C.ink}" stroke-width="4"/>`).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${bodyMarkup}
    <!-- Smiling Storybook Face -->
    <circle cx="136" cy="${faceY-8}" r="7.5" fill="${C.ink}"/>
    <circle cx="133" cy="${faceY-11}" r="2.5" fill="#FFFDF8"/>
    <circle cx="184" cy="${faceY-8}" r="7.5" fill="${C.ink}"/>
    <circle cx="181" cy="${faceY-11}" r="2.5" fill="#FFFDF8"/>
    <ellipse cx="118" cy="${faceY+6}" rx="11" ry="6.5" fill="#F29F95" opacity="0.72"/>
    <ellipse cx="202" cy="${faceY+6}" rx="11" ry="6.5" fill="#F29F95" opacity="0.72"/>
    <path d="M144 ${faceY+12} Q160 ${faceY+28} 176 ${faceY+12}" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
    <!-- Countable Tactile Dots -->
    ${dots}
  </g>
</svg>`}function renderColorJarSvg(jarId,customHex=null,uid="p58j"){const jar=COLOR_JARS_4.find(j=>j.id===jarId)||COLOR_JARS_4[0],fillHex=customHex||jar.hex,f=paperFilter(`${uid}_${jar.id}`);return jar.colorKey==="mix"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${jar.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${jar.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${jar.bg}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Wooden Stirring Spoon -->
    <path d="M214 68 L236 82 L176 172 L156 160 Z" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Mixing Bowl with Live Mixed Liquid -->
    <path d="M62 152 L258 152 C254 228 212 262 160 262 C108 262 66 228 62 152 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="7"/>
    <ellipse cx="160" cy="152" rx="98" ry="28" fill="${fillHex}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M110 148 Q140 138 175 150" fill="none" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
    <!-- Smiling Bowl Face -->
    <circle cx="136" cy="204" r="6.5" fill="${C.ink}"/>
    <circle cx="184" cy="204" r="6.5" fill="${C.ink}"/>
    <path d="M146 220 Q160 233 174 220" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <!-- Floating Sparkle Drops -->
    <circle cx="96" cy="104" r="10" fill="${fillHex}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="142" cy="84" r="7" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${jar.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${jar.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${jar.bg}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Jar Cork Lid -->
    <rect x="108" y="54" width="104" height="36" rx="12" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Glass Paint Jar Body -->
    <rect x="78" y="90" width="164" height="172" rx="34" fill="#FFFDF8" stroke="${C.ink}" stroke-width="7"/>
    <!-- Liquid Paint Fill -->
    <path d="M88 144 Q124 132 160 144 Q196 156 232 144 L232 228 A26 26 0 0 1 206 254 L114 254 A26 26 0 0 1 88 228 Z" fill="${fillHex}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Cute Smiling Paint Face -->
    <circle cx="138" cy="192" r="6.5" fill="${C.ink}"/>
    <circle cx="182" cy="192" r="6.5" fill="${C.ink}"/>
    <path d="M148 208 Q160 220 172 208" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <!-- Glass Highlight -->
    <path d="M106 112 L106 218" fill="none" stroke="#FFFDF8" stroke-width="8" stroke-linecap="round" opacity="0.65"/>
  </g>
</svg>`}function playPlaygroundMarimbaCue(freq=523.25){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine",osc.frequency.setValueAtTime(freq,ctx.currentTime),osc.frequency.exponentialRampToValueAtTime(freq*1.25,ctx.currentTime+.14),gain.gain.setValueAtTime(.001,ctx.currentTime),gain.gain.linearRampToValueAtTime(.16,ctx.currentTime+.02),gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.34),osc.connect(gain),gain.connect(ctx.destination),osc.start(),osc.stop(ctx.currentTime+.36)}catch{}}const PACK58_PLAYGROUND={id:"58-sekil-sayi-ve-renk-oyun-parki-v2",title:"\u015Eekil, Say\u0131 & Renk Kar\u0131\u015F\u0131m Oyun Park\u0131 UI Seti v2",scenes:PLAYGROUND_SCENES_2,shapes:SHAPE_FRIENDS_4,jars:COLOR_JARS_4};typeof window<"u"&&(window.BDS_PACK58={PLAYGROUND_SCENES_2,SHAPE_FRIENDS_4,COLOR_JARS_4,COLOR_MIX_RECIPES,resolveColorMix,renderPlaygroundSceneSvg,renderShapeFriendSvg,renderColorJarSvg,playPlaygroundMarimbaCue,PACK58_PLAYGROUND})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},C={ink:"#3D322C",cream:"#FAF7F2",paper:"#FFFDF8",sun:"#F2CC6B",coral:"#E07A5F",sage:"#81B29A",sky:"#73AECF",lavender:"#9F86C0",wood:"#C59A6F"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.042" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.12" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const ROUTINE_SCENES_2=[{id:"scene_morning_routine_board",title:"G\xFCne\u015Fli Sabah & G\xFCn \u0130\xE7i Rutin Panosu",subtitle:"Her k\xFC\xE7\xFCk al\u0131\u015Fkanl\u0131kta bir y\u0131ld\u0131z parlar"},{id:"scene_star_reward_celebration",title:"G\xFCn\xFCn Y\u0131ld\u0131z\u0131 Kutlama Sahnesi",subtitle:"T\xFCm rutinler tamamland\u0131\u011F\u0131nda Umi alk\u0131\u015Flar"}],DAILY_ROUTINES_6=[{id:"routine_brush_teeth",tr:"Di\u015F F\u0131r\xE7ala",en:"Brush Teeth",cheerTr:"P\u0131r\u0131l p\u0131r\u0131l g\xFCl\xFC\u015Fler! Di\u015Fler tertemiz oldu!",bg:"#EAF5FA",accent:"#73AECF",noteFreq:523.25},{id:"routine_wash_hands",tr:"Ellerini Y\u0131ka",en:"Wash Hands",cheerTr:"K\xF6p\xFCk k\xF6p\xFCk tertemiz eller, harikas\u0131n!",bg:"#EEF7F0",accent:"#81B29A",noteFreq:587.33},{id:"routine_tidy_toys",tr:"Oyuncaklar\u0131 Topla",en:"Tidy Toys",cheerTr:"Oyuncaklar sepetine girdi, oda mis gibi oldu!",bg:"#FDF4EA",accent:"#E07A5F",noteFreq:659.25},{id:"routine_drink_water",tr:"Su \u0130\xE7",en:"Drink Water",cheerTr:"Taze suyla enerji dolduk, afiyet olsun!",bg:"#ECF6FA",accent:"#5B98AD",noteFreq:698.46},{id:"routine_read_book",tr:"Masal Dinle",en:"Read a Story",cheerTr:"Bir masal sayfas\u0131 daha kalbimizi \u0131s\u0131tt\u0131!",bg:"#F8EFF6",accent:"#9F86C0",noteFreq:783.99},{id:"routine_say_thanks",tr:"Te\u015Fekk\xFCr Et",en:"Say Thank You",cheerTr:"Nazik s\xF6zler herkesi g\xFCl\xFCmsetir!",bg:"#FDF7E3",accent:"#C86D4A",noteFreq:880}],ROUTINE_BADGES_2=[{id:"badge_daily_star_crown",title:"G\xFCn\xFCn Y\u0131ld\u0131z Tac\u0131",bg:"#FDF7E3",accent:"#F2CC6B"},{id:"badge_habit_helper_ribbon",title:"Umi\u2019nin Minik Yard\u0131mc\u0131s\u0131",bg:"#EEF7F0",accent:"#81B29A"}];function renderRoutineSceneSvg(sceneId,uid="p59"){const f=paperFilter(`${uid}_${sceneId}`);return sceneId==="scene_star_reward_celebration"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="G\xFCn\xFCn Y\u0131ld\u0131z\u0131 Kutlama Sahnesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_cel" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFF4D4"/>
      <stop offset="100%" stop-color="#F7DEC1"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_cel)"/>
    <!-- Golden Celebration Rays -->
    <circle cx="640" cy="340" r="245" fill="#FFFDF8" opacity="0.65"/>
    <circle cx="640" cy="340" r="185" fill="${C.sun}" opacity="0.32"/>
    <!-- Big Storybook Star -->
    <polygon points="640,120 698,255 842,268 732,364 766,506 640,432 514,506 548,364 438,268 582,255" fill="${C.sun}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>
    <circle cx="606" cy="322" r="9" fill="${C.ink}"/>
    <circle cx="674" cy="322" r="9" fill="${C.ink}"/>
    <path d="M616 356 Q640 378 664 356" fill="none" stroke="${C.ink}" stroke-width="6.5" stroke-linecap="round"/>
    <!-- Floating Confetti Stars & Hearts -->
    <circle cx="240" cy="195" r="20" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="1040" cy="185" r="22" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="285" cy="485" r="18" fill="${C.sage}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="995" cy="475" r="20" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M120 610 Q640 530 1160 610 L1280 720 L0 720 Z" fill="#A5CBA8" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="G\xFCne\u015Fli Sabah Rutin Panosu">
  <defs>
    ${f}
    <linearGradient id="${uid}_bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FDF4E3"/>
      <stop offset="100%" stop-color="#EFE2CB"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_bg)"/>
    <!-- Wooden Storybook Bulletin Frame -->
    <rect x="70" y="64" width="1140" height="592" rx="46" fill="#D5AE82" stroke="${C.ink}" stroke-width="8"/>
    <rect x="104" y="98" width="1072" height="524" rx="34" fill="#FAF6EE" stroke="${C.ink}" stroke-width="5"/>
    <!-- Morning Sun & Evening Moon Header Medallions -->
    <circle cx="220" cy="210" r="54" fill="${C.sun}" stroke="${C.ink}" stroke-width="5.5"/>
    <path d="M1070 165 A48 48 0 1 0 1070 255 A36 36 0 1 1 1070 165 Z" fill="#E8D8A0" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Ribbon Path connecting 6 Routine Spots -->
    <path d="M220 390 Q430 300 640 390 Q850 480 1060 390" fill="none" stroke="${C.sage}" stroke-width="14" stroke-linecap="round" stroke-dasharray="22 18" opacity="0.65"/>
    <circle cx="260" cy="390" r="24" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="450" cy="348" r="24" fill="${C.sage}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="640" cy="390" r="24" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="830" cy="432" r="24" fill="${C.sun}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="1020" cy="390" r="24" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4.5"/>
  </g>
</svg>`}function renderRoutineStepSvg(routineId,uid="p59r"){const item=DAILY_ROUTINES_6.find(r=>r.id===routineId)||DAILY_ROUTINES_6[0],f=paperFilter(`${uid}_${item.id}`);let icon="";return item.id==="routine_brush_teeth"?icon=`<rect x="74" y="162" width="176" height="32" rx="16" fill="${C.sky}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="196" y="122" width="52" height="42" rx="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <line x1="212" y1="124" x2="212" y2="160" stroke="${C.ink}" stroke-width="4"/>
      <line x1="230" y1="124" x2="230" y2="160" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="106" cy="112" r="16" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="142" cy="96" r="11" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>`:item.id==="routine_wash_hands"?icon=`<ellipse cx="160" cy="186" rx="76" ry="52" fill="#F6C8B8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="122" cy="126" r="24" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="168" cy="108" r="30" fill="#E3F4FB" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="212" cy="134" r="20" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="144" cy="186" r="5" fill="${C.ink}"/>
      <circle cx="176" cy="186" r="5" fill="${C.ink}"/>
      <path d="M150 202 Q160 212 170 202" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`:item.id==="routine_tidy_toys"?icon=`<path d="M84 156 L236 156 L218 242 L102 242 Z" fill="${C.wood}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="104" y="106" width="52" height="50" rx="10" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5"/>
      <polygon points="188,92 222,156 154,156" fill="${C.sun}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>`:item.id==="routine_drink_water"?icon=`<path d="M104 92 L216 92 L200 248 L120 248 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M112 146 Q160 134 208 146 L198 242 L122 242 Z" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="144" cy="194" r="5.5" fill="${C.ink}"/>
      <circle cx="176" cy="194" r="5.5" fill="${C.ink}"/>
      <path d="M150 208 Q160 218 170 208" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`:item.id==="routine_read_book"?icon=`<path d="M72 108 Q116 92 160 112 L160 232 Q116 214 72 228 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M248 108 Q204 92 160 112 L160 232 Q204 214 248 228 Z" fill="#FFF7E6" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <polygon points="204,132 212,152 232,154 216,168 222,188 204,176 186,188 192,168 176,154 196,152" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/>`:icon=`<path d="M160 242 C102 204 74 166 74 128 C74 96 98 76 126 76 C144 76 154 88 160 100 C166 88 176 76 194 76 C222 76 246 96 246 128 C246 166 218 204 160 242 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <circle cx="140" cy="144" r="6" fill="${C.ink}"/>
      <circle cx="180" cy="144" r="6" fill="${C.ink}"/>
      <path d="M148 164 Q160 176 172 164" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${icon}
  </g>
</svg>`}function renderRoutineBadgeSvg(badgeId,uid="p59b"){const item=ROUTINE_BADGES_2.find(b=>b.id===badgeId)||ROUTINE_BADGES_2[0],f=paperFilter(`${uid}_${item.id}`);return item.id==="badge_habit_helper_ribbon"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.title}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    <polygon points="116,184 96,268 142,244 156,274 160,188" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <polygon points="204,184 224,268 178,244 164,274 160,188" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <circle cx="160" cy="138" r="74" fill="${C.sage}" stroke="${C.ink}" stroke-width="7"/>
    <circle cx="160" cy="138" r="54" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M132 138 L152 158 L192 118" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.title}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Royal Storybook Star Crown -->
    <polygon points="68,224 88,108 134,158 160,84 186,158 232,108 252,224" fill="${C.sun}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>
    <rect x="68" y="218" width="184" height="28" rx="12" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="88" cy="100" r="12" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="160" cy="76" r="14" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="232" cy="100" r="12" fill="${C.sage}" stroke="${C.ink}" stroke-width="4.5"/>
  </g>
</svg>`}function playRoutineStarCue(freq=659.25){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx;[freq,freq*1.25].forEach((fVal,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain(),start=ctx.currentTime+i*.09;osc.type="triangle",osc.frequency.setValueAtTime(fVal,start),gain.gain.setValueAtTime(.001,start),gain.gain.linearRampToValueAtTime(.14,start+.02),gain.gain.exponentialRampToValueAtTime(.001,start+.3),osc.connect(gain),gain.connect(ctx.destination),osc.start(start),osc.stop(start+.32)})}catch{}}const PACK59_DAILY_ROUTINES={id:"59-gunluk-rutin-ve-gorev-panosu-v2",title:"Umi\u2019nin Sabah\u2013Ak\u015Fam Rutin Panosu & Y\u0131ld\u0131z \xD6d\xFClleri UI Seti v2",scenes:ROUTINE_SCENES_2,routines:DAILY_ROUTINES_6,badges:ROUTINE_BADGES_2};typeof window<"u"&&(window.BDS_PACK59={ROUTINE_SCENES_2,DAILY_ROUTINES_6,ROUTINE_BADGES_2,renderRoutineSceneSvg,renderRoutineStepSvg,renderRoutineBadgeSvg,playRoutineStarCue,PACK59_DAILY_ROUTINES})})(),(function(){"use strict";const C={ink:"#3D322C",paper:"#FFFDF8",sun:"#F2CC6B",coral:"#E07A5F",sage:"#81B29A",sky:"#73AECF",lavender:"#9F86C0",night:"#2C3052",wood:"#B48256"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.042" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.12" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const LIBRARY_SCENES_2=[{id:"scene_cozy_library_bookshelf",title:"A\u011Fa\xE7 Ev Masal Raf\u0131",subtitle:"4 etkile\u015Fimli \xE7ift dilli resimli kitap"},{id:"scene_explorer_passport_desk",title:"Umi\u2019nin K\xE2\u015Fif Pasaportu Masas\u0131",subtitle:"Ke\u015Ffetti\u011Fin her d\xFCnya i\xE7in yeni bir pasaport pulu"}],STORYBOOKS_4=[{id:"cover_rainbow_bridge",titleTr:"G\xF6kku\u015Fa\u011F\u0131 K\xF6pr\xFCs\xFC",titleEn:"The Rainbow Bridge",moodTr:"Macera & Payla\u015Fma",bg:"#EDF6FA",accent:"#73AECF",nightDefault:!1,pages:[{page:1,chapterTr:"B\xF6l\xFCm 1 \xB7 Sabah \xC7ay\u0131r\u0131",chapterEn:"Chapter 1 \xB7 Morning Meadow",text34Tr:"Umi sabah g\xFCne\u015Fini g\xF6r\xFCnce z\u0131plad\u0131! \xC7ay\u0131rda reng\xE2renk bir k\xF6pr\xFC parl\u0131yordu.",text57Tr:"Umi sabah g\xFCne\u015Fini selamlad\u0131 ve \xE7ay\u0131r\u0131n \xFCst\xFCnde yedi renkli g\xF6kku\u015Fa\u011F\u0131 k\xF6pr\xFCs\xFCn\xFC fark etti.",textEn:"Umi greeted the morning sun and spotted a glowing seven-color rainbow bridge over the meadow.",highlightWordTr:"G\xF6kku\u015Fa\u011F\u0131",highlightWordEn:"Rainbow"},{page:2,chapterTr:"B\xF6l\xFCm 2 \xB7 Kirpi Pipo ile Kar\u015F\u0131la\u015Fma",chapterEn:"Chapter 2 \xB7 Meeting Pipo",text34Tr:"K\xF6pr\xFCde Kirpi Pipo bekliyordu. Umi ona k\u0131rm\u0131z\u0131 bir \xE7ilek uzatt\u0131!",text57Tr:"K\xF6pr\xFCn\xFCn ortas\u0131nda merakl\u0131 Kirpi Pipo el sall\u0131yordu. Umi sepetinden en tatl\u0131 \xE7ile\u011Fi payla\u015Ft\u0131.",textEn:"Curious Pipo the hedgehog waved from the bridge, and Umi shared his sweetest berry.",highlightWordTr:"Arkada\u015F",highlightWordEn:"Friend"},{page:3,chapterTr:"B\xF6l\xFCm 3 \xB7 Mutlu Son",chapterEn:"Chapter 3 \xB7 Happy Ending",text34Tr:"Birlikte g\xFCld\xFCler, g\xF6ky\xFCz\xFCne y\u0131ld\u0131z \xE7izdiler ve kasabaya d\xF6nd\xFCler!",text57Tr:"\u0130ki dost el ele verince k\xF6pr\xFC m\xFCzik gibi \xE7\u0131nlad\u0131; payla\u015Fman\u0131n sevinci t\xFCm kasabay\u0131 sard\u0131.",textEn:"Hand in hand, the two friends made the bridge chime softly, filling the whole town with joy.",highlightWordTr:"Payla\u015Fmak",highlightWordEn:"Sharing"}]},{id:"cover_sparkle_firetruck",titleTr:"K\xF6p\xFCkl\xFC \u0130tfaiye",titleEn:"The Sparkle Firetruck",moodTr:"Yard\u0131m & Ne\u015Fe",bg:"#FCEEE9",accent:"#E07A5F",nightDefault:!1,pages:[{page:1,chapterTr:"B\xF6l\xFCm 1 \xB7 \xC7amurlu Tekerlekler",chapterEn:"Chapter 1 \xB7 Muddy Wheels",text34Tr:"K\u0131rm\u0131z\u0131 itfaiye bah\xE7eden geldi! \xDCst\xFCnde komik \xE7amur benekleri vard\u0131.",text57Tr:"K\u0131rm\u0131z\u0131 itfaiye ya\u011Fmur sonras\u0131 parktan d\xF6nd\xFC; kap\u0131s\u0131nda minik \xE7amur benekleri g\xFCl\xFCms\xFCyordu.",textEn:"The bright red firetruck rolled back from the rainy park covered in funny mud spots.",highlightWordTr:"\u0130tfaiye",highlightWordEn:"Firetruck"},{page:2,chapterTr:"B\xF6l\xFCm 2 \xB7 G\xF6kku\u015Fa\u011F\u0131 K\xF6p\xFCkleri",chapterEn:"Chapter 2 \xB7 Rainbow Bubbles",text34Tr:"F\u0131\u015F\u015F\u015F! Umi s\xFCngerle k\xF6p\xFCk yapt\u0131, her yer sabun balonlar\u0131yla doldu.",text57Tr:"Umi yumu\u015Fac\u0131k s\xFCngeri ve g\xF6kku\u015Fa\u011F\u0131 hortumuyla k\xF6p\xFCkler \xE7\u0131kard\u0131; araba ayna gibi parlad\u0131.",textEn:"Umi squeezed the soapy sponge and sprayed a rainbow hose until the truck shone like a mirror.",highlightWordTr:"K\xF6p\xFCk",highlightWordEn:"Bubble"},{page:3,chapterTr:"B\xF6l\xFCm 3 \xB7 \xC7i\xE7ek Sulama G\xF6revi",chapterEn:"Chapter 3 \xB7 Flower Watering",text34Tr:"Temiz itfaiye papatyalar\u0131 sulad\u0131! Her \xE7i\xE7ek ne\u015Feyle salland\u0131.",text57Tr:"P\u0131r\u0131l p\u0131r\u0131l itfaiye bu kez \xE7ay\u0131r\u0131n susayan papatyalar\u0131na serin su ta\u015F\u0131d\u0131; t\xFCm kasaba alk\u0131\u015Flad\u0131.",textEn:"The sparkling firetruck gently watered the thirsty daisies, and the whole town cheered.",highlightWordTr:"\xC7i\xE7ek",highlightWordEn:"Flower"}]},{id:"cover_star_train",titleTr:"Y\u0131ld\u0131z Treni",titleEn:"The Star Train",moodTr:"Merak & Ke\u015Fif",bg:"#EEF7F0",accent:"#81B29A",nightDefault:!1,pages:[{page:1,chapterTr:"B\xF6l\xFCm 1 \xB7 \xC7uf \xC7uf \u0130stasyon",chapterEn:"Chapter 1 \xB7 Choo-Choo Station",text34Tr:"\xC7uf \xE7uf! Renkli masal treni istasyonda haz\u0131r. Biletler elde!",text57Tr:"\xC7uf \xE7uf! Umi ile Kaplumba\u011Fa Toto, alt\u0131n d\xFCd\xFCkl\xFC masal treninin ilk vagonuna yerle\u015Fti.",textEn:"Choo-choo! Umi and Toto the turtle hopped aboard the colorful storybook train.",highlightWordTr:"Tren",highlightWordEn:"Train"},{page:2,chapterTr:"B\xF6l\xFCm 2 \xB7 Bulutlar\u0131n \xDCst\xFCnde",chapterEn:"Chapter 2 \xB7 Above the Clouds",text34Tr:"Tren yumu\u015Fak bulutlar\u0131n aras\u0131ndan ge\xE7ti. Y\u0131ld\u0131zlar g\xF6z k\u0131rpt\u0131!",text57Tr:"Raylar pamuk gibi bulutlara k\u0131vr\u0131ld\u0131; Bayku\u015F Lulu pencereden parlayan y\u0131ld\u0131zlar\u0131 sayd\u0131.",textEn:"The tracks curved through cotton clouds as Lulu the owl counted twinkling stars from the window.",highlightWordTr:"Bulut",highlightWordEn:"Cloud"},{page:3,chapterTr:"B\xF6l\xFCm 3 \xB7 K\xE2\u015Fif Damgas\u0131",chapterEn:"Chapter 3 \xB7 Explorer Stamp",text34Tr:"Yolculuk bitti! Herkesin pasaportuna alt\u0131n y\u0131ld\u0131z damgas\u0131 bas\u0131ld\u0131.",text57Tr:"Tren ne\u015Feyle kasabaya d\xF6nd\xFC ve t\xFCm k\xE2\u015Fifler pasaportlar\u0131na yeni bir y\u0131ld\u0131z pulu kazand\u0131.",textEn:"The train glided safely back to town, earning every explorer a bright golden star stamp.",highlightWordTr:"Y\u0131ld\u0131z",highlightWordEn:"Star"}]},{id:"cover_sleepy_moon",titleTr:"Uykulu Ay Dede",titleEn:"Sleepy Grandpa Moon",moodTr:"Ak\u015Fam & Sakinlik",bg:"#2A2F4F",accent:"#F2CC6B",nightDefault:!0,pages:[{page:1,chapterTr:"B\xF6l\xFCm 1 \xB7 Fenerler Yan\u0131yor",chapterEn:"Chapter 1 \xB7 Lanterns Glow",text34Tr:"Ak\u015Fam oldu. Kasabada sar\u0131 fenerler yumu\u015Fac\u0131k parlad\u0131.",text57Tr:"G\xF6ky\xFCz\xFC kadife laciverde d\xF6nd\xFC; Ay Dede bulut yast\u0131\u011F\u0131n\u0131 kabart\u0131p kasabaya g\xFCl\xFCmsedi.",textEn:"The sky turned velvet indigo as Grandpa Moon fluffed his cloud pillow and smiled down.",highlightWordTr:"Ay",highlightWordEn:"Moon"},{page:2,chapterTr:"B\xF6l\xFCm 2 \xB7 Derin Nefes",chapterEn:"Chapter 2 \xB7 Deep Breath",text34Tr:"Umi derin bir nefes ald\u0131, yava\u015F\xE7a verdi. Pijamas\u0131 s\u0131cac\u0131kt\u0131.",text57Tr:"Ate\u015Fb\xF6cekleri pencerenin \xF6n\xFCnde usulca dans ederken Umi \xFC\xE7 kez derin ve sakin nefes ald\u0131.",textEn:"As fireflies danced outside the window, Umi took three slow, peaceful breaths.",highlightWordTr:"Sakin",highlightWordEn:"Calm"},{page:3,chapterTr:"B\xF6l\xFCm 3 \xB7 Tatl\u0131 R\xFCyalar",chapterEn:"Chapter 3 \xB7 Sweet Dreams",text34Tr:"\u0130yi geceler y\u0131ld\u0131zlar, iyi geceler Umi. Tatl\u0131 r\xFCyalar!",text57Tr:"Ninni melodisi yava\u015F\xE7a f\u0131s\u0131ldad\u0131; yar\u0131n yeni renklerle uyanmak \xFCzere herkes huzurla uyudu.",textEn:"A gentle lullaby whispered goodnight as everyone drifted into cozy, colorful dreams.",highlightWordTr:"R\xFCya",highlightWordEn:"Dream"}]}],PASSPORT_STAMPS_4=[{id:"stamp_artist_palette",title:"Minik Ressam",requirementTr:"Boyama veya Teraryum",bg:"#FCEEE9",accent:"#E07A5F"},{id:"stamp_word_explorer",title:"Kelime K\xE2\u015Fifi",requirementTr:"2+ TR/EN Kelime Dinle",bg:"#EAF4FA",accent:"#73AECF"},{id:"stamp_habit_hero",title:"Rutin Kahraman\u0131",requirementTr:"2+ G\xFCnl\xFCk Rutin",bg:"#EEF7F0",accent:"#81B29A"},{id:"stamp_color_scientist",title:"Renk Bilgini",requirementTr:"Oyun Park\u0131nda Renk Kar\u0131\u015Ft\u0131r",bg:"#FDF7E3",accent:"#C86D4A"}];function renderLibrarySceneSvg(sceneId,uid="p60"){const f=paperFilter(`${uid}_${sceneId}`);return sceneId==="scene_explorer_passport_desk"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Umi K\xE2\u015Fif Pasaportu Masas\u0131">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="#F5EBDC"/>
    <!-- Open Storybook Passport Book -->
    <rect x="190" y="110" width="900" height="500" rx="34" fill="${C.wood}" stroke="${C.ink}" stroke-width="8"/>
    <rect x="218" y="136" width="414" height="448" rx="18" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <rect x="648" y="136" width="414" height="448" rx="18" fill="#FFF9EE" stroke="${C.ink}" stroke-width="5"/>
    <line x1="640" y1="132" x2="640" y2="588" stroke="${C.ink}" stroke-width="6"/>
    <!-- Left Page Compass Rose -->
    <circle cx="425" cy="340" r="105" fill="#EDF5FA" stroke="${C.ink}" stroke-width="5" stroke-dasharray="10 8"/>
    <polygon points="425,250 448,325 515,340 448,355 425,430 402,355 335,340 402,325" fill="${C.sun}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Right Page 4 Stamp Slots -->
    <circle cx="760" cy="260" r="56" fill="none" stroke="${C.coral}" stroke-width="4" stroke-dasharray="8 8"/>
    <circle cx="945" cy="260" r="56" fill="none" stroke="${C.sky}" stroke-width="4" stroke-dasharray="8 8"/>
    <circle cx="760" cy="445" r="56" fill="none" stroke="${C.sage}" stroke-width="4" stroke-dasharray="8 8"/>
    <circle cx="945" cy="445" r="56" fill="none" stroke="${C.lavender}" stroke-width="4" stroke-dasharray="8 8"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="A\u011Fa\xE7 Ev Masal Raf\u0131">
  <defs>
    ${f}
    <linearGradient id="${uid}_lib" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FAF2E4"/>
      <stop offset="100%" stop-color="#EBDCC6"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_lib)"/>
    <!-- Round Treehouse Window -->
    <circle cx="640" cy="190" r="115" fill="#D9EEF9" stroke="${C.ink}" stroke-width="7"/>
    <circle cx="686" cy="154" r="28" fill="${C.sun}" stroke="${C.ink}" stroke-width="4.5"/>
    <line x1="640" y1="75" x2="640" y2="305" stroke="${C.ink}" stroke-width="5"/>
    <line x1="525" y1="190" x2="755" y2="190" stroke="${C.ink}" stroke-width="5"/>
    <!-- Warm Wooden Bookshelves -->
    <rect x="90" y="340" width="1100" height="28" rx="12" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="90" y="575" width="1100" height="32" rx="12" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Decorative Books & Lantern -->
    <rect x="135" y="218" width="44" height="122" rx="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="186" y="236" width="40" height="104" rx="8" fill="${C.sage}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="234" y="210" width="46" height="130" rx="8" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="1030" y="228" width="66" height="112" rx="18" fill="${C.sun}" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="1063" cy="284" r="22" fill="#FFFDF8" opacity="0.85"/>
  </g>
</svg>`}function renderStorybookCoverSvg(bookId,uid="p60c"){const book=STORYBOOKS_4.find(b=>b.id===bookId)||STORYBOOKS_4[0],f=paperFilter(`${uid}_${book.id}`),isDark=book.nightDefault;let art="";return book.id==="cover_rainbow_bridge"?art=`<path d="M58 250 A102 95 0 0 1 262 250" fill="none" stroke="${C.coral}" stroke-width="18"/>
      <path d="M74 250 A86 80 0 0 1 246 250" fill="none" stroke="${C.sun}" stroke-width="18"/>
      <path d="M90 250 A70 65 0 0 1 230 250" fill="none" stroke="${C.sage}" stroke-width="18"/>
      <circle cx="96" cy="252" r="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="224" cy="252" r="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>`:book.id==="cover_sparkle_firetruck"?art=`<rect x="64" y="168" width="192" height="86" rx="22" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="176" y="182" width="56" height="38" rx="10" fill="#DDF0F9" stroke="${C.ink}" stroke-width="5"/>
      <rect x="86" y="144" width="110" height="24" rx="10" fill="${C.sun}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="108" cy="258" r="24" fill="${C.ink}" stroke="#FFFDF8" stroke-width="5"/>
      <circle cx="212" cy="258" r="24" fill="${C.ink}" stroke="#FFFDF8" stroke-width="5"/>
      <circle cx="242" cy="118" r="16" fill="#E1F4FC" stroke="${C.ink}" stroke-width="4"/>`:book.id==="cover_star_train"?art=`<rect x="66" y="164" width="186" height="88" rx="20" fill="${C.sage}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="84" y="114" width="52" height="52" rx="12" fill="${C.sun}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="178" y="132" width="54" height="34" rx="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="110" cy="256" r="22" fill="${C.ink}" stroke="${C.sun}" stroke-width="5"/>
      <circle cx="206" cy="256" r="22" fill="${C.ink}" stroke="${C.sun}" stroke-width="5"/>
      <circle cx="204" cy="96" r="18" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>`:art=`<path d="M188 106 A74 74 0 1 0 188 250 A56 56 0 1 1 188 106 Z" fill="${C.sun}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="222" cy="126" r="10" fill="#FFF7D6"/>
      <circle cx="242" cy="176" r="7" fill="#FFF7D6"/>
      <path d="M62 284 Q112 246 164 268 Q216 248 258 284 Z" fill="#4C5280" stroke="${C.ink}" stroke-width="5"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 400" role="img" aria-label="${book.titleTr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${book.id}_paper)">
    <!-- Hardcover Book Spine & Board -->
    <rect x="18" y="16" width="284" height="368" rx="34" fill="${book.bg}" stroke="${C.ink}" stroke-width="7"/>
    <rect x="18" y="16" width="32" height="368" rx="14" fill="${book.accent}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Illustrated Medallion Frame -->
    <rect x="64" y="48" width="214" height="270" rx="26" fill="${isDark?"#383E66":"#FFFDF8"}" stroke="${C.ink}" stroke-width="5"/>
    ${art}
    <!-- Gold Ribbon Bookmark -->
    <polygon points="228,16 258,16 258,64 243,52 228,64" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/>
  </g>
</svg>`}function renderPassportStampSvg(stampId,uid="p60s"){const item=PASSPORT_STAMPS_4.find(s=>s.id===stampId)||PASSPORT_STAMPS_4[0],f=paperFilter(`${uid}_${item.id}`);let emblem="";return item.id==="stamp_artist_palette"?emblem=`<ellipse cx="160" cy="164" rx="74" ry="56" fill="#EED0A8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="128" cy="144" r="12" fill="${C.coral}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="164" cy="134" r="12" fill="${C.sun}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="198" cy="150" r="12" fill="${C.sky}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="186" cy="186" r="13" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>`:item.id==="stamp_word_explorer"?emblem=`<circle cx="160" cy="160" r="64" fill="${C.sky}" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="160" cy="160" rx="30" ry="64" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <line x1="96" y1="160" x2="224" y2="160" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="212" cy="108" r="14" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/>`:item.id==="stamp_habit_hero"?emblem=`<polygon points="160,88 182,138 236,144 196,180 208,234 160,206 112,234 124,180 84,144 138,138" fill="${C.sun}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M138 164 L154 180 L186 146" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`:emblem=`<path d="M136 92 L184 92 L184 138 L226 218 A20 20 0 0 1 208 244 L112 244 A20 20 0 0 1 94 218 L136 138 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M116 186 L204 186 L220 218 A14 14 0 0 1 206 236 L114 236 A14 14 0 0 1 100 218 Z" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="152" cy="152" r="10" fill="${C.sun}" stroke="${C.ink}" stroke-width="3.5"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.title}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <circle cx="160" cy="160" r="140" fill="${item.bg}" stroke="${C.ink}" stroke-width="7"/>
    <circle cx="160" cy="160" r="120" fill="none" stroke="${item.accent}" stroke-width="5" stroke-dasharray="12 8"/>
    ${emblem}
  </g>
</svg>`}const PACK60_LIBRARY_PASSPORT={id:"60-masal-kutuphanesi-genis-raf-v2",title:"Geni\u015F Masal Raf\u0131: 4 Etkile\u015Fimli Kitap & K\xE2\u015Fif Pasaportu UI Seti v2",scenes:LIBRARY_SCENES_2,books:STORYBOOKS_4,stamps:PASSPORT_STAMPS_4};typeof window<"u"&&(window.BDS_PACK60={LIBRARY_SCENES_2,STORYBOOKS_4,PASSPORT_STAMPS_4,renderLibrarySceneSvg,renderStorybookCoverSvg,renderPassportStampSvg,PACK60_LIBRARY_PASSPORT})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},C={ink:"#3D322C",cream:"#FAF7F2",paper:"#FFFDF8",sand:"#EFE7DB",red:"#D96B52",yellow:"#F2CC6B",blue:"#73AECF",teal:"#56A3A6",green:"#81B29A",orange:"#EC9A5B",purple:"#8D7BB6",pink:"#E5989B",wood:"#B07D56",woodLight:"#D8B38E",navy:"#27304F",navyDeep:"#1C223B"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const EXPLORER_SCENES_3=[{id:"scene_sunny_farm_barn",worldKey:"farm",title:"G\xFCne\u015Fli \xC7iftlik Bah\xE7esi",subtitle:"Ah\u0131r, saman balyalar\u0131 ve ne\u015Feli \xE7iftlik dostlar\u0131",accent:"#C86D4A"},{id:"scene_coral_ocean_reef",worldKey:"ocean",title:"Mercan Okyanusu Koyu",subtitle:"Berrak sular, renkli mercanlar ve deniz dostlar\u0131",accent:"#4C89AD"},{id:"scene_twilight_space_sky",worldKey:"space",title:"Y\u0131ld\u0131zl\u0131 Uzay Yolculu\u011Fu",subtitle:"Kadife g\xF6ky\xFCz\xFC, parlayan gezegenler ve roket maceras\u0131",accent:"#7D68A8"}],EXPLORER_CARDS_6=[{id:"card_farm_cow",worldKey:"farm",tr:"\u0130nek",en:"Cow",soundTr:"M\xF6\xF6\xF6! \xC7iftlikte taze \xE7imenleri \xE7ok severim.",factTr:"S\u0131cac\u0131k s\xFCt verir, \xE7ay\u0131rda a\u011F\u0131r a\u011F\u0131r gezer.",bg:"#FDF5E6",accent:"#C86D4A",noteFreq:392},{id:"card_farm_tractor",worldKey:"farm",tr:"Trakt\xF6r",en:"Tractor",soundTr:"P\u0131t p\u0131t p\u0131t! Alt\u0131n saman balyalar\u0131n\u0131 ta\u015F\u0131yorum.",factTr:"B\xFCy\xFCk arka tekerlekleriyle tarlada kolayca ilerler.",bg:"#FCEEE9",accent:"#D96B52",noteFreq:440},{id:"card_ocean_dolphin",worldKey:"ocean",tr:"Yunus",en:"Dolphin",soundTr:"\u015E\u0131p \u015F\u0131p! Mavi dalgalar\u0131n \xFCst\xFCnde ne\u015Feyle z\u0131pl\u0131yorum.",factTr:"Arkada\u015Flar\u0131yla \u0131sl\u0131k \xE7alarak haberle\u015Fen \xE7ok ak\u0131ll\u0131 bir dosttur.",bg:"#EAF4FA",accent:"#4C89AD",noteFreq:587.33},{id:"card_ocean_turtle",worldKey:"ocean",tr:"Deniz Kaplumba\u011Fas\u0131",en:"Sea Turtle",soundTr:"F\u0131\u015F\u015F\u015F! Renkli mercanlar\u0131n aras\u0131nda sakin sakin y\xFCz\xFCyorum.",factTr:"Desenli kabu\u011Fu evi gibidir, \xE7ok uzun yolculuklar yapar.",bg:"#EBF6F1",accent:"#56A3A6",noteFreq:523.25},{id:"card_space_rocket",worldKey:"space",tr:"Roket",en:"Rocket",soundTr:"\xDC\xE7, iki, bir... Y\u0131ld\u0131zlara do\u011Fru s\xFCz\xFCl\xFCyorum!",factTr:"Astronotlar\u0131 ay ve gezegen ke\u015Ffine ta\u015F\u0131yan uzay arac\u0131d\u0131r.",bg:"#F3EFFA",accent:"#8D7BB6",noteFreq:659.25},{id:"card_space_saturn",worldKey:"space",tr:"Sat\xFCrn",en:"Saturn",soundTr:"V\u0131nnn! Parlak halkalar\u0131mla uzayda dans ediyorum.",factTr:"Buz ve par\u0131lt\u0131l\u0131 ta\u015Flardan olu\u015Fan kocaman halkalar\u0131 vard\u0131r.",bg:"#FBF3E4",accent:"#D99B4E",noteFreq:783.99}],EXPLORER_BADGES_1=[{id:"badge_world_compass",title:"\xDC\xE7 D\xFCnya K\xE2\u015Fifi Pusulas\u0131",subtitle:"\xC7iftlik, Okyanus ve Uzay dostlar\u0131n\u0131 ke\u015Ffettin!"}];function renderExplorerSceneSvg(sceneId,uid="p61"){const f=paperFilter(`${uid}_${sceneId}`);return sceneId==="scene_coral_ocean_reef"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Mercan Okyanusu Koyu">
  <defs>
    ${f}
    <linearGradient id="${uid}_water" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#BCE5F2"/>
      <stop offset="55%" stop-color="#7CC2D8"/>
      <stop offset="100%" stop-color="#4A95B0"/>
    </linearGradient>
    <linearGradient id="${uid}_seabed" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F2D7A8"/>
      <stop offset="100%" stop-color="#DEB980"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_water)"/>
    <!-- Soft Sunbeams Underwater -->
    <polygon points="220,0 380,0 510,560 280,560" fill="#FFFDF8" opacity="0.16"/>
    <polygon points="620,0 790,0 890,560 660,560" fill="#FFFDF8" opacity="0.14"/>
    <polygon points="940,0 1070,0 1160,560 980,560" fill="#FFFDF8" opacity="0.12"/>
    <!-- Surface Ripple Wave -->
    <path d="M0 78 Q160 44 320 78 T640 78 T960 78 T1280 78" fill="none" stroke="#FFFDF8" stroke-width="10" opacity="0.65"/>
    <!-- Swaying Kelp Silhouettes -->
    <path d="M110 610 Q85 500 125 410 Q155 340 120 270" fill="none" stroke="#538D74" stroke-width="26" stroke-linecap="round"/>
    <path d="M110 610 Q85 500 125 410 Q155 340 120 270" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <path d="M1160 620 Q1190 510 1145 420 Q1115 350 1155 280" fill="none" stroke="#538D74" stroke-width="26" stroke-linecap="round"/>
    <path d="M1160 620 Q1190 510 1145 420 Q1115 350 1155 280" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <!-- Rolling Sandy Seabed -->
    <path d="M0 535 Q320 475 640 535 T1280 515 L1280 720 L0 720 Z" fill="url(#${uid}_seabed)" stroke="${C.ink}" stroke-width="6"/>
    <!-- Pastel Coral Reef Left & Right -->
    <path d="M195 560 C175 495 140 485 150 445 C160 412 195 432 205 468 C212 415 250 400 264 436 C276 468 248 492 246 558 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M975 555 C960 495 925 480 940 440 C955 405 992 430 1002 465 C1018 410 1060 408 1068 446 C1074 475 1044 500 1042 555 Z" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Pearly Starfish & Shell -->
    <polygon points="560,595 574,625 606,628 582,648 588,678 560,662 532,678 538,648 514,628 546,625" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M740 652 C740 612 800 612 800 652 Z" fill="#FBE7EB" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Gentle Rising Bubbles -->
    <circle cx="330" cy="310" r="18" fill="#FFFDF8" opacity="0.55" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="362" cy="255" r="11" fill="#FFFDF8" opacity="0.6" stroke="${C.ink}" stroke-width="3"/>
    <circle cx="910" cy="260" r="20" fill="#FFFDF8" opacity="0.55" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="878" cy="204" r="12" fill="#FFFDF8" opacity="0.6" stroke="${C.ink}" stroke-width="3"/>
    <!-- Little Background Fish School -->
    <ellipse cx="485" cy="220" rx="26" ry="15" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="458,220 440,206 440,234" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="497" cy="217" r="3.5" fill="${C.ink}"/>
    <ellipse cx="785" cy="330" rx="22" ry="13" fill="${C.pink}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="808,330 824,318 824,342" fill="${C.pink}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="775" cy="328" r="3.2" fill="${C.ink}"/>
  </g>
</svg>`:sceneId==="scene_twilight_space_sky"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Y\u0131ld\u0131zl\u0131 Uzay Yolculu\u011Fu">
  <defs>
    ${f}
    <linearGradient id="${uid}_cosmos" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1E2542"/>
      <stop offset="55%" stop-color="#2D3760"/>
      <stop offset="100%" stop-color="#434778"/>
    </linearGradient>
    <radialGradient id="${uid}_nebula" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#9F86C0" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#9F86C0" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_cosmos)"/>
    <ellipse cx="420" cy="310" rx="340" ry="210" fill="url(#${uid}_nebula)"/>
    <ellipse cx="920" cy="430" rx="320" ry="180" fill="url(#${uid}_nebula)"/>
    <!-- Warm Smiling Crescent Moon -->
    <path d="M200 110 A95 95 0 1 0 305 245 A76 76 0 1 1 200 110 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="170" cy="186" r="5" fill="${C.ink}"/>
    <path d="M168 206 Q184 218 196 206" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Pastel Ringed Distant Planet -->
    <circle cx="1030" cy="190" r="64" fill="#E5989B" stroke="${C.ink}" stroke-width="5.5"/>
    <ellipse cx="1030" cy="196" rx="112" ry="24" fill="none" stroke="${C.yellow}" stroke-width="11" transform="rotate(-14 1030 196)"/>
    <ellipse cx="1030" cy="196" rx="112" ry="24" fill="none" stroke="${C.ink}" stroke-width="3.5" transform="rotate(-14 1030 196)"/>
    <!-- Gentle Twinkling Stars -->
    <polygon points="480,100 490,124 516,126 496,142 502,168 480,154 458,168 464,142 444,126 470,124" fill="#FFF4C2" stroke="${C.ink}" stroke-width="3.5"/>
    <polygon points="740,140 747,158 766,160 752,172 756,190 740,180 724,190 728,172 714,160 733,158" fill="#FFF4C2" stroke="${C.ink}" stroke-width="3"/>
    <circle cx="340" cy="270" r="6" fill="#FFFDF8"/>
    <circle cx="620" cy="260" r="7" fill="#FFF4C2"/>
    <circle cx="860" cy="110" r="5.5" fill="#FFFDF8"/>
    <circle cx="1170" cy="340" r="6.5" fill="#FFF4C2"/>
    <circle cx="150" cy="385" r="5.5" fill="#FFFDF8"/>
    <!-- Moon Crater Horizon -->
    <path d="M0 570 Q320 500 640 555 T1280 540 L1280 720 L0 720 Z" fill="#D5D2E3" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="260" cy="635" rx="68" ry="22" fill="#B8B3CC" stroke="${C.ink}" stroke-width="4"/>
    <ellipse cx="890" cy="642" rx="84" ry="26" fill="#B8B3CC" stroke="${C.ink}" stroke-width="4"/>
    <ellipse cx="585" cy="665" rx="46" ry="15" fill="#B8B3CC" stroke="${C.ink}" stroke-width="4"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="G\xFCne\u015Fli \xC7iftlik Bah\xE7esi">
  <defs>
    ${f}
    <linearGradient id="${uid}_farmsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D5EEFA"/>
      <stop offset="68%" stop-color="#FBF3E2"/>
      <stop offset="100%" stop-color="#F6E5C5"/>
    </linearGradient>
    <linearGradient id="${uid}_meadow" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#A8CE9A"/>
      <stop offset="100%" stop-color="#7CA67B"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_farmsky)"/>
    <!-- Warm Farm Sun -->
    <circle cx="1075" cy="135" r="66" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="1058" cy="128" r="5" fill="${C.ink}"/>
    <circle cx="1092" cy="128" r="5" fill="${C.ink}"/>
    <path d="M1062 148 Q1075 162 1088 148" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Soft Clouds -->
    <path d="M140 150 Q168 106 218 118 Q254 88 302 120 Q346 118 352 154 Q352 182 308 182 L162 182 Q128 182 140 150 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <path d="M620 124 Q648 92 688 102 Q720 80 756 108 Q790 108 794 138 Q794 158 756 158 L640 158 Q610 158 620 124 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <!-- Rolling Farm Hills -->
    <path d="M0 440 Q320 355 660 425 Q980 495 1280 390 L1280 720 L0 720 Z" fill="#CBE0B8" stroke="${C.ink}" stroke-width="5"/>
    <path d="M0 505 Q390 445 780 515 Q1060 555 1280 485 L1280 720 L0 720 Z" fill="url(#${uid}_meadow)" stroke="${C.ink}" stroke-width="6"/>
    <!-- Classic Storybook Red Barn -->
    <polygon points="150,315 295,215 440,315 440,485 150,485" fill="${C.red}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M136 322 L295 206 L454 322" fill="none" stroke="#FFFDF8" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M136 322 L295 206 L454 322" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Barn X-Door & Loft Window -->
    <rect x="235" y="365" width="120" height="120" rx="8" fill="#B5523D" stroke="#FFFDF8" stroke-width="7"/>
    <line x1="235" y1="365" x2="355" y2="485" stroke="#FFFDF8" stroke-width="6"/>
    <line x1="355" y1="365" x2="235" y2="485" stroke="#FFFDF8" stroke-width="6"/>
    <rect x="235" y="365" width="120" height="120" rx="8" fill="none" stroke="${C.ink}" stroke-width="5"/>
    <rect x="268" y="275" width="54" height="54" rx="10" fill="#FFF4D6" stroke="${C.ink}" stroke-width="5"/>
    <!-- Wooden Pasture Fence -->
    <rect x="490" y="455" width="660" height="16" rx="6" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="490" y="492" width="660" height="16" rx="6" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="520" y="435" width="22" height="92" rx="6" fill="${C.wood}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="690" y="435" width="22" height="92" rx="6" fill="${C.wood}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="860" y="435" width="22" height="92" rx="6" fill="${C.wood}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="1030" y="435" width="22" height="92" rx="6" fill="${C.wood}" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Golden Haystack -->
    <ellipse cx="965" cy="595" rx="76" ry="52" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
    <path d="M920 582 Q965 568 1010 582 M912 606 Q965 592 1018 606" fill="none" stroke="${C.wood}" stroke-width="4" stroke-linecap="round"/>
    <!-- Meadow Daisies -->
    <circle cx="240" cy="605" r="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="240" cy="605" r="4.5" fill="${C.yellow}"/>
    <circle cx="620" cy="625" r="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="620" cy="625" r="4.5" fill="${C.yellow}"/>
  </g>
</svg>`}function renderExplorerCardSvg(cardId,uid="p61c"){const card=EXPLORER_CARDS_6.find(c=>c.id===cardId)||EXPLORER_CARDS_6[0],f=paperFilter(`${uid}_${card.id}`);let illustration="";return card.id==="card_farm_cow"?illustration=`
      <!-- Cute Cream & Spot Storybook Cow -->
      <ellipse cx="160" cy="186" rx="78" ry="62" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="122" cy="176" rx="22" ry="16" fill="#6F574A"/>
      <ellipse cx="200" cy="202" rx="18" ry="14" fill="#6F574A"/>
      <!-- Ears & Horns -->
      <ellipse cx="94" cy="108" rx="24" ry="13" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5" transform="rotate(-22 94 108)"/>
      <ellipse cx="226" cy="108" rx="24" ry="13" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5" transform="rotate(22 226 108)"/>
      <path d="M124 88 Q116 62 134 66" fill="none" stroke="${C.yellow}" stroke-width="11" stroke-linecap="round"/>
      <path d="M196 88 Q204 62 186 66" fill="none" stroke="${C.yellow}" stroke-width="11" stroke-linecap="round"/>
      <!-- Cow Head & Warm Pink Snout -->
      <circle cx="160" cy="128" r="54" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="160" cy="152" rx="44" ry="28" fill="#F7C7C0" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="140" cy="116" r="6.5" fill="${C.ink}"/>
      <circle cx="180" cy="116" r="6.5" fill="${C.ink}"/>
      <circle cx="146" cy="148" r="4.5" fill="${C.ink}"/>
      <circle cx="174" cy="148" r="4.5" fill="${C.ink}"/>
      <path d="M148 164 Q160 174 172 164" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Bell -->
      <circle cx="160" cy="196" r="13" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>`:card.id==="card_farm_tractor"?illustration=`
      <!-- Friendly Red Storybook Tractor -->
      <rect x="148" y="88" width="90" height="72" rx="16" fill="#DCEFF8" stroke="${C.ink}" stroke-width="6"/>
      <rect x="136" y="76" width="112" height="18" rx="9" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="74" y="138" width="166" height="68" rx="20" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <!-- Chimney & Puff -->
      <rect x="96" y="96" width="18" height="44" rx="7" fill="#6F655E" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="102" cy="74" r="14" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="122" cy="58" r="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>
      <!-- Smiling Headlight Face -->
      <circle cx="94" cy="166" r="11" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="122" cy="166" r="5" fill="${C.ink}"/>
      <!-- Big Back Wheel & Small Front Wheel -->
      <circle cx="204" cy="216" r="44" fill="#4E4641" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="204" cy="216" r="20" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="104" cy="226" r="30" fill="#4E4641" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="104" cy="226" r="13" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>`:card.id==="card_ocean_dolphin"?illustration=`
      <!-- Joyful Leaping Dolphin -->
      <path d="M62 204 Q88 106 178 108 C222 108 250 138 258 164 C236 168 220 176 204 186 C182 168 142 174 114 214 L84 236 L92 202 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M138 112 Q150 74 176 106" fill="${C.blue}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M126 174 Q166 150 212 164" fill="none" stroke="#EAF6FC" stroke-width="11" stroke-linecap="round"/>
      <circle cx="206" cy="136" r="6" fill="${C.ink}"/>
      <path d="M214 152 Q228 158 238 150" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Water Splash Arc -->
      <path d="M66 248 Q112 228 160 248 Q208 268 254 248" fill="none" stroke="#56A3A6" stroke-width="8" stroke-linecap="round"/>
      <circle cx="96" cy="112" r="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="242" cy="102" r="8" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>`:card.id==="card_ocean_turtle"?illustration=`
      <!-- Gentle Sea Turtle -->
      <ellipse cx="106" cy="126" rx="28" ry="15" fill="#9BC9A9" stroke="${C.ink}" stroke-width="5.5" transform="rotate(-30 106 126)"/>
      <ellipse cx="214" cy="126" rx="28" ry="15" fill="#9BC9A9" stroke="${C.ink}" stroke-width="5.5" transform="rotate(30 214 126)"/>
      <ellipse cx="114" cy="222" rx="22" ry="12" fill="#9BC9A9" stroke="${C.ink}" stroke-width="5.5" transform="rotate(25 114 222)"/>
      <ellipse cx="206" cy="222" rx="22" ry="12" fill="#9BC9A9" stroke="${C.ink}" stroke-width="5.5" transform="rotate(-25 206 222)"/>
      <circle cx="160" cy="86" r="28" fill="#9BC9A9" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="150" cy="80" r="5" fill="${C.ink}"/>
      <circle cx="170" cy="80" r="5" fill="${C.ink}"/>
      <path d="M150 95 Q160 104 170 95" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <!-- Patterned Shell -->
      <ellipse cx="160" cy="176" rx="64" ry="70" fill="#5A9A7F" stroke="${C.ink}" stroke-width="6.5"/>
      <polygon points="160,132 192,154 192,198 160,220 128,198 128,154" fill="${C.yellow}" opacity="0.72" stroke="${C.ink}" stroke-width="4.5"/>`:card.id==="card_space_rocket"?illustration=`
      <!-- Storybook Space Rocket -->
      <path d="M116 218 L76 238 L104 174 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M204 218 L244 238 L216 174 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <!-- Warm Rocket Flame -->
      <path d="M138 226 Q160 278 182 226 Z" fill="${C.orange}" stroke="${C.ink}" stroke-width="5"/>
      <path d="M148 226 Q160 256 172 226 Z" fill="${C.yellow}"/>
      <!-- Rocket Fuselage -->
      <path d="M160 54 C202 88 214 152 204 224 L116 224 C106 152 118 88 160 54 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M160 54 C180 72 192 92 198 112 L122 112 C128 92 140 72 160 54 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <!-- Round Porthole Window -->
      <circle cx="160" cy="156" r="28" fill="#A9DCF0" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="151" cy="152" r="4.5" fill="${C.ink}"/>
      <circle cx="169" cy="152" r="4.5" fill="${C.ink}"/>
      <path d="M152 166 Q160 174 168 166" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="78" cy="94" r="7" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="244" cy="108" r="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>`:illustration=`
      <!-- Smiling Ringed Saturn -->
      <ellipse cx="160" cy="166" rx="116" ry="30" fill="none" stroke="${C.orange}" stroke-width="18" transform="rotate(-18 160 166)"/>
      <circle cx="160" cy="160" r="66" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M100 144 Q160 128 220 144" fill="none" stroke="#E8B454" stroke-width="12" stroke-linecap="round"/>
      <path d="M106 184 Q160 198 214 184" fill="none" stroke="#E8B454" stroke-width="10" stroke-linecap="round"/>
      <!-- Front Ring Arc -->
      <path d="M52 198 C96 226 226 186 268 134" fill="none" stroke="${C.orange}" stroke-width="14" stroke-linecap="round"/>
      <path d="M52 198 C96 226 226 186 268 134" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Cute Planet Face -->
      <circle cx="140" cy="148" r="6" fill="${C.ink}"/>
      <circle cx="180" cy="148" r="6" fill="${C.ink}"/>
      <path d="M148 164 Q160 175 172 164" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="80" cy="86" r="7" fill="${C.purple}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="242" cy="236" r="6" fill="${C.blue}" stroke="${C.ink}" stroke-width="3"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${card.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${card.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${card.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${illustration}
  </g>
</svg>`}function renderExplorerBadgeSvg(uid="p61b"){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="\xDC\xE7 D\xFCnya K\xE2\u015Fifi Pusulas\u0131">
  <defs>${paperFilter(`${uid}_badge_world_compass`)}</defs>
  <g filter="url(#${uid}_badge_world_compass_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="#FFF7E6" stroke="${C.ink}" stroke-width="6"/>
    <!-- Ribbon Tails -->
    <polygon points="104,224 84,284 128,266 146,284 148,226" fill="${C.red}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="216,224 236,284 192,266 174,284 172,226" fill="${C.blue}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Golden Compass Ring -->
    <circle cx="160" cy="148" r="88" fill="${C.yellow}" stroke="${C.ink}" stroke-width="7"/>
    <circle cx="160" cy="148" r="68" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Compass Star Needle -->
    <polygon points="160,92 176,148 160,162 144,148" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="160,204 176,148 160,134 144,148" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="160" cy="148" r="11" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Top Loop -->
    <circle cx="160" cy="48" r="14" fill="none" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`}function playExplorerCue(worldKey="farm"){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;(worldKey==="ocean"?[440,554.37,659.25]:worldKey==="space"?[523.25,659.25,987.77]:[392,493.88,587.33]).forEach((freq,idx)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=worldKey==="space"?"triangle":"sine",osc.frequency.setValueAtTime(freq,now+idx*.08),gain.gain.setValueAtTime(.001,now+idx*.08),gain.gain.linearRampToValueAtTime(.12,now+idx*.08+.02),gain.gain.exponentialRampToValueAtTime(.001,now+idx*.08+.28),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+idx*.08),osc.stop(now+idx*.08+.3)})}catch{}}const PACK61_EXPLORER_WORLDS={id:"61-kesif-dunyalari-ciftlik-okyanus-uzay-v2",title:"Ke\u015Fif D\xFCnyalar\u0131: \xC7iftlik, Okyanus & Uzay UI Seti v2",scenes:EXPLORER_SCENES_3,cards:EXPLORER_CARDS_6,badges:EXPLORER_BADGES_1};typeof window<"u"&&(window.BDS_PACK61={EXPLORER_SCENES_3,EXPLORER_CARDS_6,EXPLORER_BADGES_1,renderExplorerSceneSvg,renderExplorerCardSvg,renderExplorerBadgeSvg,playExplorerCue,PACK61_EXPLORER_WORLDS})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},C={ink:"#3D322C",cream:"#FAF7F2",paper:"#FFFDF8",sand:"#EFE7DB",red:"#C86D4A",crimson:"#B85443",yellow:"#F2CC6B",blue:"#73AECF",green:"#81B29A",orange:"#EC9A5B",purple:"#9F86C0",pink:"#E5989B",wood:"#A97852",woodLight:"#D8B38E",bobo:"#C68B59",pipo:"#F4EAE0",lulu:"#D9824C"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const THEATER_PARTY_SCENES_2=[{id:"scene_velvet_puppet_stage",title:"Kadife Kukla Tiyatrosu Sahnesi",subtitle:"\u0130ki meslek kuklas\u0131 se\xE7, perdeleri a\xE7 ve kendi masal\u0131n\u0131 dinle!"},{id:"scene_birthday_garden_party",title:"Bah\xE7e Do\u011Fum G\xFCn\xFC \u015Eenli\u011Fi",subtitle:"\xDC\xE7 mumu dokunarak yak, dilek tut ve \xFCfleyerek kutla!"}],PUPPET_ACTORS_4=[{id:"actor_astronaut_bobo",nameTr:"Astronot Umi",roleTr:"Uzay K\xE2\u015Fifi",en:"Astronaut Umi",bg:"#EEF3FA",accent:"#73AECF",lineTr:"Merhaba! Kask\u0131m\u0131 takt\u0131m, bug\xFCn y\u0131ld\u0131zlardan par\u0131lt\u0131l\u0131 ta\u015Flar toplad\u0131m.",replyTr:"Harika fikir! Birlikte uzay gemisine atlay\u0131p yeni gezegenler g\xF6relim."},{id:"actor_chef_bobo",nameTr:"\u015Eef Umi",roleTr:"Pastac\u0131 \u015Eef",en:"Chef Umi",bg:"#FDF5E6",accent:"#EC9A5B",lineTr:"F\u0131r\u0131ndan mis gibi \xE7ilekli kurabiye kokusu geliyor, tatmak ister misin?",replyTr:"Ya\u015Fas\u0131n! Ben de \xFCzerine renkli \u015Fekerlemeler serpmeye yard\u0131m edeyim."},{id:"actor_vet_pipo",nameTr:"Veteriner Pipo",roleTr:"Hayvan Dostu",en:"Vet Pipo",bg:"#EDF6F0",accent:"#81B29A",lineTr:"Dinle bak, minik ku\u015Fun kalbi t\u0131k t\u0131k ne kadar sa\u011Fl\u0131kl\u0131 at\u0131yor!",replyTr:"Ne kadar naziksin! \u015Eefkatli bak\u0131m\u0131nla b\xFCt\xFCn hayvan dostlar\u0131m\u0131z iyile\u015Fiyor."},{id:"actor_captain_lulu",nameTr:"Kaptan Lulu",roleTr:"Deniz Kaptan\u0131",en:"Captain Lulu",bg:"#FCEEE9",accent:"#C86D4A",lineTr:"D\xFCrb\xFCn\xFCmle bakt\u0131m, ileride g\xF6kku\u015Fa\u011F\u0131 adas\u0131 g\xF6r\xFCn\xFCyor! Yelkenler fora!",replyTr:"Hemen geliyorum Kaptan! Pusulam\u0131z haz\u0131r, ne\u015Feli bir yolculuk ba\u015Flas\u0131n!"}],PARTY_STAGE_ITEMS_4=[{id:"item_birthday_cake_candles",tr:"Do\u011Fum G\xFCn\xFC Pastas\u0131",en:"Birthday Cake",bg:"#FDF3EC"},{id:"item_party_balloon_bunch",tr:"\u015Eenlik Balonlar\u0131",en:"Party Balloons",bg:"#EEF5FA"},{id:"item_story_wheel_spinner",tr:"Masal \xC7ark\u0131",en:"Story Wheel",bg:"#F8EFF6"},{id:"item_celebration_confetti",tr:"Kutlama Konfetisi",en:"Celebration Confetti",bg:"#FFF7E4"}],STORY_WHEEL_PROMPTS_6=["Kay\u0131p y\u0131ld\u0131z haritas\u0131n\u0131 g\xFCne\u015Fli bah\xE7ede buldular!","F\u0131r\u0131nda pi\u015Fen dev \xE7ilekli pastay\u0131 t\xFCm kasabayla payla\u015Ft\u0131lar!","Yavru kirpinin aya\u011F\u0131na sevgiyle yumu\u015Fac\u0131k bir yara band\u0131 takt\u0131lar!","Renkli yelkenliyle g\xF6kku\u015Fa\u011F\u0131n\u0131n alt\u0131ndan \u015Fark\u0131 s\xF6yleyerek ge\xE7tiler!","Ya\u011Fmur sonras\u0131 \xE7\u0131kan su birikintisinde k\xE2\u011F\u0131t gemiler y\xFCzd\xFCrd\xFCler!","Do\u011Fum g\xFCn\xFC \u015Fenli\u011Finde \xFC\xE7 dilek tutup ne\u015Feyle dans ettiler!"];function renderTheaterPartySceneSvg(sceneId,uid="p62"){const f=paperFilter(`${uid}_${sceneId}`);return sceneId==="scene_birthday_garden_party"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Bah\xE7e Do\u011Fum G\xFCn\xFC \u015Eenli\u011Fi">
  <defs>
    ${f}
    <linearGradient id="${uid}_gardensky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D9EEF8"/>
      <stop offset="68%" stop-color="#FFF7E8"/>
      <stop offset="100%" stop-color="#F8EBD4"/>
    </linearGradient>
    <linearGradient id="${uid}_lawn" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#A8CFA1"/>
      <stop offset="100%" stop-color="#7EA97E"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_gardensky)"/>
    <!-- Garden Bunting Garlands -->
    <path d="M40 86 Q340 170 640 94 Q940 170 1240 86" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
    <polygon points="150,108 190,164 226,118" fill="${C.pink}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="285,124 325,180 362,128" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="430,126 468,180 508,118" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="772,118 812,180 850,126" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="918,128 955,180 995,124" fill="${C.orange}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="1054,118 1090,164 1130,108" fill="${C.purple}" stroke="${C.ink}" stroke-width="4"/>
    <!-- Floating Pastel Balloons -->
    <line x1="155" y1="305" x2="170" y2="480" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="155" cy="250" rx="46" ry="56" fill="${C.pink}" stroke="${C.ink}" stroke-width="5"/>
    <line x1="1125" y1="305" x2="1110" y2="480" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="1125" cy="250" rx="46" ry="56" fill="${C.blue}" stroke="${C.ink}" stroke-width="5"/>
    <line x1="1045" y1="265" x2="1068" y2="480" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="1045" cy="215" rx="38" ry="48" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Garden Meadow -->
    <path d="M0 440 Q320 385 640 435 T1280 420 L1280 720 L0 720 Z" fill="url(#${uid}_lawn)" stroke="${C.ink}" stroke-width="6"/>
    <!-- Warm Festive Picnic Table -->
    <rect x="260" y="510" width="760" height="210" rx="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
    <path d="M260 555 Q315 588 370 555 T480 555 T590 555 T700 555 T810 555 T920 555 T1020 555 L1020 510 L260 510 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Soft Confetti Dots -->
    <circle cx="470" cy="260" r="9" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2.5"/>
    <circle cx="790" cy="245" r="8" fill="${C.red}" stroke="${C.ink}" stroke-width="2.5"/>
    <circle cx="640" cy="215" r="10" fill="${C.green}" stroke="${C.ink}" stroke-width="2.5"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Kadife Kukla Tiyatrosu Sahnesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_stagebg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#2A3356"/>
      <stop offset="100%" stop-color="#484C7A"/>
    </linearGradient>
    <linearGradient id="${uid}_woodstage" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D9B186"/>
      <stop offset="100%" stop-color="#B07D56"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <!-- Starry Night Backdrop inside Theater -->
    <rect width="1280" height="720" fill="url(#${uid}_stagebg)"/>
    <circle cx="640" cy="250" r="180" fill="${C.yellow}" opacity="0.14"/>
    <polygon points="460,180 468,198 488,200 473,212 478,230 460,220 442,230 447,212 432,200 452,198" fill="#FFF4C2" stroke="${C.ink}" stroke-width="3"/>
    <polygon points="820,170 828,188 848,190 833,202 838,220 820,210 802,220 807,202 792,190 812,188" fill="#FFF4C2" stroke="${C.ink}" stroke-width="3"/>
    <circle cx="640" cy="150" r="7" fill="#FFFDF8"/>
    <!-- Warm Wooden Puppet Stage Floor -->
    <rect x="0" y="515" width="1280" height="205" fill="url(#${uid}_woodstage)" stroke="${C.ink}" stroke-width="6"/>
    <line x1="0" y1="560" x2="1280" y2="560" stroke="${C.ink}" stroke-width="4" opacity="0.35"/>
    <!-- Left & Right Velvet Terracotta Curtains -->
    <path d="M0 0 L285 0 C255 180 215 360 155 520 L0 520 Z" fill="${C.crimson}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M1280 0 L995 0 C1025 180 1065 360 1125 520 L1280 520 Z" fill="${C.crimson}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Golden Curtain Ties -->
    <path d="M105 335 Q185 360 220 320" fill="none" stroke="${C.yellow}" stroke-width="14" stroke-linecap="round"/>
    <path d="M1175 335 Q1095 360 1060 320" fill="none" stroke="${C.yellow}" stroke-width="14" stroke-linecap="round"/>
    <!-- Top Scalloped Velvet Valance -->
    <path d="M0 0 L1280 0 L1280 95 Q1170 150 1060 95 Q950 150 840 95 Q740 150 640 95 Q540 150 440 95 Q330 150 220 95 Q110 150 0 95 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Golden Stage Arch Rim -->
    <circle cx="640" cy="82" r="22" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
  </g>
</svg>`}function renderPuppetActorSvg(actorId,uid="p62a"){const actor=PUPPET_ACTORS_4.find(a=>a.id===actorId)||PUPPET_ACTORS_4[0],f=paperFilter(`${uid}_${actor.id}`);let body="";return actor.id==="actor_astronaut_bobo"?body=`
      <!-- Wooden Puppet Stick -->
      <rect x="152" y="246" width="16" height="54" rx="7" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Space Suit Body -->
      <rect x="106" y="182" width="108" height="72" rx="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <rect x="136" y="202" width="48" height="28" rx="8" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="152" cy="216" r="5" fill="${C.yellow}"/>
      <circle cx="168" cy="216" r="5" fill="${C.red}"/>
      <!-- Bear Ears & Glass Space Helmet -->
      <circle cx="110" cy="88" r="20" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="210" cy="88" r="20" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="128" r="66" fill="#DCEFF9" opacity="0.65" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="130" r="46" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="160" cy="144" rx="20" ry="15" fill="#F2D7B6"/>
      <circle cx="144" cy="122" r="5.5" fill="${C.ink}"/>
      <circle cx="176" cy="122" r="5.5" fill="${C.ink}"/>
      <ellipse cx="160" cy="138" rx="6" ry="4.5" fill="${C.ink}"/>
      <path d="M150 150 Q160 158 170 150" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 96 Q130 78 156 76" fill="none" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>`:actor.id==="actor_chef_bobo"?body=`
      <rect x="152" y="246" width="16" height="54" rx="7" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Chef Apron & Scarf -->
      <rect x="108" y="184" width="104" height="70" rx="26" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <path d="M126 186 L160 206 L194 186" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Wooden Spoon -->
      <line x1="226" y1="150" x2="210" y2="226" stroke="${C.wood}" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="228" cy="144" rx="14" ry="19" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Umi Head -->
      <circle cx="114" cy="110" r="19" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="206" cy="110" r="19" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="138" r="48" fill="${C.bobo}" stroke="${C.ink}" stroke-width="6"/>
      <!-- Puffy Chef Hat -->
      <path d="M118 96 Q104 62 134 62 Q146 42 174 56 Q204 52 204 82 Q212 96 198 104 L122 104 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <ellipse cx="160" cy="152" rx="20" ry="14" fill="#F2D7B6"/>
      <circle cx="144" cy="132" r="5.5" fill="${C.ink}"/>
      <circle cx="176" cy="132" r="5.5" fill="${C.ink}"/>
      <ellipse cx="160" cy="146" rx="6" ry="4.5" fill="${C.ink}"/>
      <path d="M150 158 Q160 166 170 158" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`:actor.id==="actor_vet_pipo"?body=`
      <rect x="152" y="246" width="16" height="54" rx="7" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Vet Mint Coat & Stethoscope -->
      <rect x="108" y="186" width="104" height="68" rx="26" fill="#E3F4EA" stroke="${C.ink}" stroke-width="6"/>
      <path d="M134 188 C134 224 186 224 186 188" fill="none" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="160" cy="226" r="11" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Tall Bunny Ears -->
      <ellipse cx="134" cy="76" rx="16" ry="38" fill="${C.pipo}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="134" cy="78" rx="8" ry="24" fill="${C.pink}"/>
      <ellipse cx="186" cy="76" rx="16" ry="38" fill="${C.pipo}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="186" cy="78" rx="8" ry="24" fill="${C.pink}"/>
      <!-- Pipo Head -->
      <circle cx="160" cy="140" r="48" fill="${C.pipo}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="143" cy="132" r="5.5" fill="${C.ink}"/>
      <circle cx="177" cy="132" r="5.5" fill="${C.ink}"/>
      <polygon points="154,144 166,144 160,152" fill="${C.pink}" stroke="${C.ink}" stroke-width="3.5"/>
      <path d="M148 160 Q160 169 172 160" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`:body=`
      <rect x="152" y="246" width="16" height="54" rx="7" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Striped Sailor Coat -->
      <rect x="108" y="186" width="104" height="68" rx="26" fill="${C.blue}" stroke="${C.ink}" stroke-width="6"/>
      <line x1="112" y1="212" x2="208" y2="212" stroke="#FFFDF8" stroke-width="8"/>
      <line x1="112" y1="232" x2="208" y2="232" stroke="#FFFDF8" stroke-width="8"/>
      <!-- Fox Ears & Captain Cap -->
      <polygon points="108,118 118,68 148,104" fill="${C.lulu}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="212,118 202,68 172,104" fill="${C.lulu}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <circle cx="160" cy="142" r="48" fill="${C.lulu}" stroke="${C.ink}" stroke-width="6"/>
      <path d="M124 148 Q160 182 196 148 L190 176 Q160 192 130 176 Z" fill="#FFFDF8"/>
      <!-- Captain Cap -->
      <path d="M120 100 Q160 72 200 100 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="122" y="96" width="76" height="14" rx="6" fill="#2A395D" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="160" cy="88" r="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="143" cy="136" r="5.5" fill="${C.ink}"/>
      <circle cx="177" cy="136" r="5.5" fill="${C.ink}"/>
      <circle cx="160" cy="149" r="5.5" fill="${C.ink}"/>
      <path d="M148 160 Q160 169 172 160" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${actor.nameTr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${actor.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${actor.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${body}
  </g>
</svg>`}function renderPartyStageItemSvg(itemId,litCandles=3,uid="p62i"){const item=PARTY_STAGE_ITEMS_4.find(i=>i.id===itemId)||PARTY_STAGE_ITEMS_4[0],f=paperFilter(`${uid}_${item.id}`);let art="";return item.id==="item_birthday_cake_candles"?art=`
      ${[118,160,202].map((cx,i)=>`${i<litCandles?`<path d="M${cx} 60 C${cx+12} 76 ${cx+10} 92 ${cx} 96 C${cx-10} 92 ${cx-12} 76 ${cx} 60 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
             <circle cx="${cx}" cy="84" r="4.5" fill="${C.orange}"/>`:`<path d="M${cx} 84 Q${cx+6} 72 ${cx-4} 62" fill="none" stroke="#9B928A" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`}
          <rect x="${cx-9}" y="98" width="18" height="44" rx="6" fill="${i===1?C.blue:i===0?C.pink:C.green}" stroke="${C.ink}" stroke-width="4.5"/>`).join("")}
      <!-- Cake Base & Creamy Frosting -->
      <rect x="74" y="142" width="172" height="98" rx="22" fill="#F8D8B0" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M74 162 Q102 186 130 162 Q160 188 190 162 Q218 186 246 162 L246 146 A16 16 0 0 0 230 138 L90 138 A16 16 0 0 0 74 146 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="118" cy="204" r="7" fill="${C.pink}"/>
      <circle cx="160" cy="212" r="7" fill="${C.yellow}"/>
      <circle cx="202" cy="204" r="7" fill="${C.blue}"/>
      <!-- Cake Plate -->
      <ellipse cx="160" cy="248" rx="108" ry="20" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`:item.id==="item_party_balloon_bunch"?art=`
      <path d="M112 186 Q130 232 160 264" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 174 L160 266" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M208 186 Q190 232 160 264" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <ellipse cx="112" cy="138" rx="38" ry="48" fill="${C.pink}" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="208" cy="138" rx="38" ry="48" fill="${C.blue}" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="160" cy="116" rx="44" ry="54" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
      <path d="M144 90 Q154 78 168 82" fill="none" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>`:item.id==="item_story_wheel_spinner"?art=`
      <circle cx="160" cy="164" r="92" fill="#FFFDF8" stroke="${C.ink}" stroke-width="7"/>
      <path d="M160 164 L160 72 A92 92 0 0 1 252 164 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 164 L252 164 A92 92 0 0 1 160 256 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 164 L160 256 A92 92 0 0 1 68 164 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 164 L68 164 A92 92 0 0 1 160 72 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="160" cy="164" r="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
      <polygon points="160,52 174,80 146,80" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>`:art=`
      <!-- Celebration Confetti Burst -->
      <polygon points="104,232 160,132 216,232" fill="${C.red}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <line x1="126" y1="194" x2="194" y2="194" stroke="${C.yellow}" stroke-width="10"/>
      <polygon points="160,64 170,86 194,88 176,104 180,126 160,114 140,126 144,104 126,88 150,86" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="94" cy="108" r="14" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="228" cy="112" r="13" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
      <rect x="86" y="152" width="22" height="12" rx="5" fill="${C.pink}" stroke="${C.ink}" stroke-width="4" transform="rotate(-24 97 158)"/>
      <rect x="216" y="154" width="22" height="12" rx="5" fill="${C.purple}" stroke="${C.ink}" stroke-width="4" transform="rotate(24 227 160)"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function playStagePartyCue(type="curtain"){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;(type==="celebrate"?[523.25,659.25,783.99,1046.5]:type==="candle"?[659.25,587.33]:type==="wheel"?[440,523.25,587.33,659.25]:[392,523.25,659.25]).forEach((freq,idx)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=type==="celebrate"?"triangle":"sine",osc.frequency.setValueAtTime(freq,now+idx*.09),gain.gain.setValueAtTime(.001,now+idx*.09),gain.gain.linearRampToValueAtTime(.14,now+idx*.09+.02),gain.gain.exponentialRampToValueAtTime(.001,now+idx*.09+.3),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+idx*.09),osc.stop(now+idx*.09+.32)})}catch{}}const PACK62_THEATER_PARTY={id:"62-kukla-tiyatrosu-meslek-ve-dogum-gunu-v2",title:"Kukla Tiyatrosu, Meslekler & Do\u011Fum G\xFCn\xFC \u015Eenli\u011Fi UI Seti v2",scenes:THEATER_PARTY_SCENES_2,actors:PUPPET_ACTORS_4,items:PARTY_STAGE_ITEMS_4,storyPrompts:STORY_WHEEL_PROMPTS_6};typeof window<"u"&&(window.BDS_PACK62={THEATER_PARTY_SCENES_2,PUPPET_ACTORS_4,PARTY_STAGE_ITEMS_4,STORY_WHEEL_PROMPTS_6,renderTheaterPartySceneSvg,renderPuppetActorSvg,renderPartyStageItemSvg,playStagePartyCue,PACK62_THEATER_PARTY})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},C={ink:"#3D322C",cream:"#FAF7F2",paper:"#FFFDF8",sand:"#EFE7DB",red:"#C86D4A",yellow:"#F2CC6B",blue:"#73AECF",green:"#81B29A",orange:"#EC9A5B",purple:"#9F86C0",pink:"#E5989B",wood:"#B07D56",woodLight:"#D8B38E"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const FREEDRAW_PROFILE_SCENES_2=[{id:"scene_freedraw_wooden_desk",title:"Serbest \xC7izim Ah\u015Fap Masas\u0131",subtitle:"Parmakla veya fareyle \xE7iz, damga bas ve Sergi Duvar\u0131na as!"},{id:"scene_sibling_profiles_board",title:"Karde\u015F Profilleri & Geli\u015Fim Panosu",subtitle:"Her \xE7ocu\u011Fun kendi masal defteri, \xE7izimleri ve geli\u015Fim y\u0131ld\u0131zlar\u0131"}],FREEDRAW_TOOLS_4=[{id:"stamp_star_magic",stampKey:"star",tr:"Y\u0131ld\u0131z Damgas\u0131",en:"Star Stamp",color:"#F2CC6B",bg:"#FFF8E5"},{id:"stamp_warm_heart",stampKey:"heart",tr:"Kalp Damgas\u0131",en:"Heart Stamp",color:"#E5989B",bg:"#FDEFF0"},{id:"stamp_daisy_flower",stampKey:"flower",tr:"Papatya Damgas\u0131",en:"Daisy Stamp",color:"#81B29A",bg:"#EDF6F0"},{id:"tool_rainbow_pencil",stampKey:"brush",tr:"G\xF6kku\u015Fa\u011F\u0131 F\u0131r\xE7as\u0131",en:"Soft Brush",color:"#73AECF",bg:"#EEF5FA"}],GROWTH_MEDALS_4=[{id:"medal_sibling_stars",domainKey:"family",tr:"Karde\u015F Y\u0131ld\u0131zlar\u0131",en:"Sibling Profiles",bg:"#FFF6E4",accent:"#F2CC6B"},{id:"medal_weekly_chart",domainKey:"explorer",tr:"Ke\u015Fif & Mant\u0131k",en:"Explorer & Logic",bg:"#EEF5FA",accent:"#73AECF"},{id:"medal_story_voice",domainKey:"language",tr:"Dil & Masal Sesi",en:"Story & Voice",bg:"#F4EFFA",accent:"#9F86C0"},{id:"medal_art_gallery",domainKey:"creativity",tr:"Sanat & Yarat\u0131c\u0131l\u0131k",en:"Art & Creativity",bg:"#FCEEE9",accent:"#C86D4A"}];function renderFreedrawProfileSceneSvg(sceneId,uid="p63"){const f=paperFilter(`${uid}_${sceneId}`);return sceneId==="scene_sibling_profiles_board"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Karde\u015F Profilleri ve Geli\u015Fim Panosu">
  <defs>
    ${f}
    <linearGradient id="${uid}_cork" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F7ECDC"/>
      <stop offset="100%" stop-color="#EAD8BE"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="#FAF7F2"/>
    <!-- Wooden Framed Family Board -->
    <rect x="82" y="62" width="1116" height="596" rx="40" fill="${C.wood}" stroke="${C.ink}" stroke-width="7"/>
    <rect x="114" y="94" width="1052" height="532" rx="28" fill="url(#${uid}_cork)" stroke="${C.ink}" stroke-width="5"/>
    <!-- Three Hanging Sibling Portrait Frames -->
    <rect x="195" y="170" width="230" height="270" rx="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="310" cy="170" r="14" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="310" cy="276" r="56" fill="#FCEEE9" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="525" y="156" width="230" height="270" rx="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="640" cy="156" r="14" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="640" cy="262" r="56" fill="#EDF6F0" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="855" y="170" width="230" height="270" rx="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="970" cy="170" r="14" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="970" cy="276" r="56" fill="#EEF5FA" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Growth Ribbon & Stars -->
    <rect x="250" y="505" width="780" height="58" rx="29" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <rect x="272" y="521" width="520" height="26" rx="13" fill="${C.green}" stroke="${C.ink}" stroke-width="3.5"/>
    <polygon points="860,514 868,530 886,532 872,544 876,560 860,552 844,560 848,544 834,532 852,530" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
    <polygon points="930,514 938,530 956,532 942,544 946,560 930,552 914,560 918,544 904,532 922,530" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Serbest \xC7izim Ah\u015Fap Masas\u0131">
  <defs>
    ${f}
    <linearGradient id="${uid}_oak" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E8CAA6"/>
      <stop offset="100%" stop-color="#CFA57A"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_oak)"/>
    <!-- Soft Wood Grain Lines -->
    <path d="M0 140 Q420 118 860 148 T1280 132" fill="none" stroke="${C.wood}" stroke-width="4" opacity="0.28"/>
    <path d="M0 595 Q460 572 910 605 T1280 588" fill="none" stroke="${C.wood}" stroke-width="4" opacity="0.28"/>
    <!-- Pinned Watercolor Paper Sheet -->
    <rect x="240" y="88" width="800" height="544" rx="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
    <!-- Corner Washi Tape Strips -->
    <rect x="212" y="96" width="96" height="28" rx="6" fill="${C.yellow}" opacity="0.85" stroke="${C.ink}" stroke-width="3.5" transform="rotate(-24 260 110)"/>
    <rect x="972" y="96" width="96" height="28" rx="6" fill="${C.green}" opacity="0.85" stroke="${C.ink}" stroke-width="3.5" transform="rotate(24 1020 110)"/>
    <!-- Pastel Pencils Cup Left -->
    <rect x="64" y="340" width="112" height="145" rx="24" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <rect x="84" y="248" width="18" height="94" rx="6" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
    <rect x="110" y="232" width="18" height="110" rx="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
    <rect x="136" y="252" width="18" height="90" rx="6" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <!-- Stamp Palette Right -->
    <circle cx="1160" cy="400" r="64" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="1142" cy="378" r="14" fill="${C.pink}" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="1182" cy="382" r="14" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="1158" cy="422" r="14" fill="${C.green}" stroke="${C.ink}" stroke-width="3.5"/>
  </g>
</svg>`}function renderFreedrawToolSvg(toolId,uid="p63t"){const tool=FREEDRAW_TOOLS_4.find(t=>t.id===toolId)||FREEDRAW_TOOLS_4[0],f=paperFilter(`${uid}_${tool.id}`);let art="";return tool.id==="stamp_star_magic"?art=`
      <polygon points="160,58 190,122 260,130 208,178 222,248 160,214 98,248 112,178 60,130 130,122" fill="${C.yellow}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>
      <circle cx="142" cy="150" r="6" fill="${C.ink}"/>
      <circle cx="178" cy="150" r="6" fill="${C.ink}"/>
      <path d="M148 168 Q160 180 172 168" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`:tool.id==="stamp_warm_heart"?art=`
      <path d="M160 248 C96 202 64 156 64 118 C64 84 92 62 122 62 C142 62 154 74 160 88 C166 74 178 62 198 62 C228 62 256 84 256 118 C256 156 224 202 160 248 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>
      <circle cx="136" cy="132" r="6" fill="${C.ink}"/>
      <circle cx="184" cy="132" r="6" fill="${C.ink}"/>
      <path d="M146 150 Q160 162 174 150" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`:tool.id==="stamp_daisy_flower"?art=`
      <circle cx="160" cy="88" r="34" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="232" r="34" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="88" cy="160" r="34" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="232" cy="160" r="34" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="110" cy="110" r="30" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="210" cy="110" r="30" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="110" cy="210" r="30" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="210" cy="210" r="30" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="160" r="44" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="146" cy="154" r="5.5" fill="${C.ink}"/>
      <circle cx="174" cy="154" r="5.5" fill="${C.ink}"/>
      <path d="M148 170 Q160 180 172 170" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`:art=`
      <!-- Soft Storybook Paintbrush -->
      <path d="M84 236 C74 206 96 184 126 190 L138 202 C142 230 112 248 84 236 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="122" y="168" width="28" height="34" rx="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5" transform="rotate(-45 136 185)"/>
      <path d="M144 156 L222 78 C232 68 248 84 238 94 L160 172 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="96" cy="116" r="14" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="222" cy="212" r="16" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${tool.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${tool.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${tool.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function renderGrowthMedalSvg(medalId,uid="p63m"){const medal=GROWTH_MEDALS_4.find(m=>m.id===medalId)||GROWTH_MEDALS_4[0],f=paperFilter(`${uid}_${medal.id}`);let icon="";return medal.id==="medal_sibling_stars"?icon=`
      <circle cx="116" cy="156" r="44" fill="${C.pink}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="204" cy="156" r="44" fill="${C.blue}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="134" r="50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="144" cy="128" r="5.5" fill="${C.ink}"/>
      <circle cx="176" cy="128" r="5.5" fill="${C.ink}"/>
      <path d="M148 146 Q160 156 172 146" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`:medal.id==="medal_weekly_chart"?icon=`
      <rect x="78" y="182" width="38" height="68" rx="12" fill="${C.green}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="141" y="138" width="38" height="112" rx="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="204" y="96" width="38" height="154" rx="12" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5"/>
      <line x1="62" y1="252" x2="258" y2="252" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`:medal.id==="medal_story_voice"?icon=`
      <path d="M72 108 C108 94 140 100 160 116 C180 100 212 94 248 108 L248 228 C212 214 180 220 160 236 C140 220 108 214 72 228 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="160" y1="116" x2="160" y2="236" stroke="${C.ink}" stroke-width="5"/>
      <path d="M138 78 Q160 56 182 78" fill="none" stroke="${C.purple}" stroke-width="7" stroke-linecap="round"/>
      <path d="M122 60 Q160 32 198 60" fill="none" stroke="${C.purple}" stroke-width="6" stroke-linecap="round"/>`:icon=`
      <rect x="74" y="84" width="172" height="152" rx="24" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="122" cy="134" r="22" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M88 216 L142 156 L186 200 L212 174 L236 216 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${medal.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${medal.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${medal.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${icon}
  </g>
</svg>`}function playStampPopCue(kind="star"){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,osc=ctx.createOscillator(),gain=ctx.createGain(),base=kind==="heart"?587.33:kind==="flower"?523.25:659.25;osc.type="sine",osc.frequency.setValueAtTime(base,ctx.currentTime),osc.frequency.exponentialRampToValueAtTime(base*1.35,ctx.currentTime+.12),gain.gain.setValueAtTime(.001,ctx.currentTime),gain.gain.linearRampToValueAtTime(.14,ctx.currentTime+.015),gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.22),osc.connect(gain),gain.connect(ctx.destination),osc.start(),osc.stop(ctx.currentTime+.24)}catch{}}const PACK63_FREEDRAW_MULTIPROFILE={id:"63-serbest-cizim-coklu-profil-rapor-v2",title:"Serbest \xC7izim, \xC7oklu \xC7ocuk Profili & Geli\u015Fim Raporu UI Seti v2",scenes:FREEDRAW_PROFILE_SCENES_2,tools:FREEDRAW_TOOLS_4,medals:GROWTH_MEDALS_4};typeof window<"u"&&(window.BDS_PACK63={FREEDRAW_PROFILE_SCENES_2,FREEDRAW_TOOLS_4,GROWTH_MEDALS_4,renderFreedrawProfileSceneSvg,renderFreedrawToolSvg,renderGrowthMedalSvg,playStampPopCue,PACK63_FREEDRAW_MULTIPROFILE})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},C={ink:"#3D322C",cream:"#FAF7F2",paper:"#FFFDF8",sand:"#E8D5B7",sandDark:"#D2B48C",green:"#81B29A",greenDark:"#5D8F69",teal:"#56A3A6",yellow:"#F2CC6B",orange:"#EC9A5B",red:"#D96B52",purple:"#9F86C0",pink:"#E5989B",wood:"#B07D56"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const DINO_SCENES_2=[{id:"scene_sunny_dino_valley",title:"G\xFCne\u015Fli Dost Dinozorlar Vadisi",subtitle:"Palmiyeler, s\u0131cak dere ve yaprak seven sevimli dinozor dostlar\u0131"},{id:"scene_fossil_dig_pit",title:"Alt\u0131n Kum Fosil Kaz\u0131 Alan\u0131",subtitle:"Kum tepelerine dokunarak f\u0131r\xE7ala, gizli fosilleri ortaya \xE7\u0131kar!"}],DINO_FRIENDS_3=[{id:"dino_bronti_leaf",tr:"Bronti",en:"Brontosaurus",traitTr:"Uzun boynuyla en y\xFCksek a\u011Fa\xE7taki taze yapraklara ula\u015F\u0131r!",soundTr:"Huuuum! \xC7\u0131t\u0131r \xE7\u0131t\u0131r ye\u015Fil yapraklar \xE7ok lezzetli!",bg:"#EDF6F0",fill:"#81B29A",accent:"#F2CC6B"},{id:"dino_triki_horn",tr:"Triki",en:"Triceratops",traitTr:"\xDC\xE7 minik boynuzu ve kocaman ne\u015Feli g\xFCl\xFCmsemesiyle oyun sever.",soundTr:"T\u0131p t\u0131p! \xC7ay\u0131rda dostlar\u0131mla ko\u015Fturmay\u0131 \xE7ok seviyorum!",bg:"#FDF5E6",fill:"#EC9A5B",accent:"#F2CC6B"},{id:"dino_stego_plates",tr:"Stego",en:"Stegosaurus",traitTr:"S\u0131rt\u0131ndaki g\xFCne\u015F renkli yaprak plakalarla kendini \u0131s\u0131t\u0131r.",soundTr:"Mmmm! G\xFCne\u015Fli vadide \xE7ilek yemek harika!",bg:"#F3EFFA",fill:"#9F86C0",accent:"#E5989B"}],FOSSIL_TILES_3=[{id:"fossil_ammonite_spiral",tr:"Ammonit Kabu\u011Fu",en:"Ammonite Shell",factTr:"Milyonlarca y\u0131l \xF6nce eski denizlerde ya\u015Fam\u0131\u015F spiral bir kabuk fosili!",bg:"#FAF0E0"},{id:"fossil_dino_footprint",tr:"Dinozor Ayak \u0130zi",en:"Dino Footprint",factTr:"\xDC\xE7 parmakl\u0131 kocaman ama dost canl\u0131s\u0131 bir dinozor buradan ge\xE7mi\u015F!",bg:"#F8ECE1"},{id:"fossil_fern_leaf",tr:"Eski E\u011Frelti Yapra\u011F\u0131",en:"Ancient Fern",factTr:"Dinozor \xE7a\u011F\u0131ndaki dev ormanlardan ta\u015F \xFCzerine \xE7\u0131km\u0131\u015F yaprak izi!",bg:"#EFF5EC"}],DINO_ITEMS_2=[{id:"item_hatching_dino_egg",tr:"S\xFCrpriz Dinozor Yumurtas\u0131",en:"Hatching Dino Egg",bg:"#FFF7E8"},{id:"item_dino_berry_leaf",tr:"Yaprak & \xC7ilek \u0130kram\u0131",en:"Leaf & Berry Treat",bg:"#EDF7EE"}];function renderDinoSceneSvg(sceneId,uid="p64"){const f=paperFilter(`${uid}_${sceneId}`);return sceneId==="scene_fossil_dig_pit"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Alt\u0131n Kum Fosil Kaz\u0131 Alan\u0131">
  <defs>
    ${f}
    <linearGradient id="${uid}_digsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#DDF0F9"/>
      <stop offset="100%" stop-color="#FAF1DE"/>
    </linearGradient>
    <linearGradient id="${uid}_sandpit" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F2DEC0"/>
      <stop offset="100%" stop-color="#DCBC90"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_digsky)"/>
    <!-- Gentle Terracotta Mesas in Background -->
    <path d="M0 370 L180 230 L390 230 L510 370 Z" fill="#E3B391" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M760 375 L920 215 L1120 215 L1280 375 Z" fill="#D9A482" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Expedition Tent Canopy Top Left -->
    <polygon points="72,380 225,248 378,380" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="150,380 225,248 300,380" fill="${C.red}" opacity="0.75" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Wooden Framed Golden Sand Dig Pit -->
    <rect x="0" y="370" width="1280" height="350" fill="url(#${uid}_sandpit)" stroke="${C.ink}" stroke-width="6"/>
    <rect x="95" y="425" width="1090" height="245" rx="34" fill="#F6E6CB" stroke="${C.wood}" stroke-width="14"/>
    <rect x="95" y="425" width="1090" height="245" rx="34" fill="none" stroke="${C.ink}" stroke-width="5"/>
    <!-- Subtle Excavation Grid Rope -->
    <line x1="460" y1="432" x2="460" y2="664" stroke="${C.ink}" stroke-width="3.5" stroke-dasharray="10 10" opacity="0.4"/>
    <line x1="820" y1="432" x2="820" y2="664" stroke="${C.ink}" stroke-width="3.5" stroke-dasharray="10 10" opacity="0.4"/>
    <!-- Explorer Brush & Magnifying Glass Rest -->
    <circle cx="1115" cy="330" r="36" fill="#DCEFF9" stroke="${C.ink}" stroke-width="5.5"/>
    <line x1="1142" y1="358" x2="1186" y2="402" stroke="${C.wood}" stroke-width="12" stroke-linecap="round"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="G\xFCne\u015Fli Dost Dinozorlar Vadisi">
  <defs>
    ${f}
    <linearGradient id="${uid}_valsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D7EEFA"/>
      <stop offset="70%" stop-color="#FBF3E2"/>
      <stop offset="100%" stop-color="#F5E5C6"/>
    </linearGradient>
    <linearGradient id="${uid}_valhill" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#A6CE9C"/>
      <stop offset="100%" stop-color="#76A47B"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_valsky)"/>
    <!-- Warm Smiling Sun -->
    <circle cx="1065" cy="135" r="64" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="1048" cy="128" r="5" fill="${C.ink}"/>
    <circle cx="1082" cy="128" r="5" fill="${C.ink}"/>
    <path d="M1052 148 Q1065 162 1078 148" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Gentle Storybook Volcano (Puffing Heart Cloud!) -->
    <polygon points="730,450 855,210 925,210 1050,450" fill="#B89B86" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="888" cy="158" r="30" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="928" cy="126" r="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
    <!-- Rolling Prehistoric Meadow -->
    <path d="M0 435 Q330 365 650 430 Q970 495 1280 410 L1280 720 L0 720 Z" fill="#C5DFB8" stroke="${C.ink}" stroke-width="5"/>
    <path d="M0 510 Q380 455 770 520 Q1050 560 1280 490 L1280 720 L0 720 Z" fill="url(#${uid}_valhill)" stroke="${C.ink}" stroke-width="6"/>
    <!-- Winding Lagoon Stream -->
    <path d="M470 720 Q560 615 655 585 Q755 555 830 505" fill="none" stroke="#9BD3E6" stroke-width="58" stroke-linecap="round"/>
    <path d="M470 720 Q560 615 655 585 Q755 555 830 505" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round" opacity="0.4"/>
    <!-- Palm Trees Left -->
    <path d="M150 545 Q132 420 165 300" fill="none" stroke="${C.wood}" stroke-width="28" stroke-linecap="round"/>
    <path d="M150 545 Q132 420 165 300" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <path d="M165 300 Q80 250 55 315 Q115 322 165 300 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M165 300 Q245 245 280 305 Q220 322 165 300 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M165 300 Q145 215 205 225 Q205 268 165 300 Z" fill="#9AC7A9" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
  </g>
</svg>`}function renderDinoFriendSvg(dinoId,uid="p64d"){const dino=DINO_FRIENDS_3.find(d=>d.id===dinoId)||DINO_FRIENDS_3[0],f=paperFilter(`${uid}_${dino.id}`);let body="";return dino.id==="dino_bronti_leaf"?body=`
      <!-- Long-neck Bronti -->
      <path d="M88 228 Q56 232 54 208 Q74 202 104 198" fill="${dino.fill}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="148" cy="196" rx="64" ry="44" fill="${dino.fill}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="106" y="218" width="24" height="44" rx="10" fill="${dino.fill}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="168" y="218" width="24" height="44" rx="10" fill="${dino.fill}" stroke="${C.ink}" stroke-width="5.5"/>
      <!-- Graceful Curved Neck & Head -->
      <path d="M188 186 Q210 132 198 86" fill="none" stroke="${dino.fill}" stroke-width="34" stroke-linecap="round"/>
      <path d="M188 186 Q210 132 198 86" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="212" cy="84" rx="38" ry="28" fill="${dino.fill}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="222" cy="78" r="5.5" fill="${C.ink}"/>
      <path d="M214 94 Q228 102 238 92" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Yellow Spots -->
      <circle cx="132" cy="184" r="11" fill="${dino.accent}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="162" cy="176" r="8" fill="${dino.accent}" stroke="${C.ink}" stroke-width="3.5"/>`:dino.id==="dino_triki_horn"?body=`
      <!-- Friendly Triceratops -->
      <ellipse cx="144" cy="192" rx="66" ry="48" fill="${dino.fill}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="102" y="220" width="24" height="42" rx="10" fill="${dino.fill}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="166" y="220" width="24" height="42" rx="10" fill="${dino.fill}" stroke="${C.ink}" stroke-width="5.5"/>
      <!-- Scalloped Frill -->
      <circle cx="196" cy="136" r="46" fill="${dino.accent}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="206" cy="150" r="38" fill="${dino.fill}" stroke="${C.ink}" stroke-width="6"/>
      <!-- Two Cute Horns -->
      <path d="M212 118 L236 92 L226 128 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M238 148 L260 138 L242 162 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="216" cy="144" r="5.5" fill="${C.ink}"/>
      <path d="M212 164 Q226 172 236 162" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`:body=`
      <!-- Back Plates -->
      <polygon points="104,132 122,94 140,132" fill="${dino.accent}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="140,126 162,82 184,126" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="182,136 202,98 220,136" fill="${dino.accent}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Stego Body & Head -->
      <ellipse cx="162" cy="184" rx="72" ry="48" fill="${dino.fill}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="236" cy="176" r="28" fill="${dino.fill}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="116" y="216" width="24" height="44" rx="10" fill="${dino.fill}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="178" y="216" width="24" height="44" rx="10" fill="${dino.fill}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="244" cy="170" r="5" fill="${C.ink}"/>
      <path d="M236 186 Q248 194 256 186" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${dino.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${dino.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${dino.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${body}
  </g>
</svg>`}function renderFossilTileSvg(fossilId,digLevel=2,uid="p64f"){const item=FOSSIL_TILES_3.find(t=>t.id===fossilId)||FOSSIL_TILES_3[0],f=paperFilter(`${uid}_${item.id}`);let fossilArt="";item.id==="fossil_ammonite_spiral"?fossilArt=`
      <circle cx="160" cy="160" r="78" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M160 160 m-6 0 a6 6 0 1 0 12 0 a16 16 0 1 0 -32 0 a28 28 0 1 0 56 0 a42 42 0 1 0 -84 0 a56 56 0 1 0 112 0" fill="none" stroke="${C.ink}" stroke-width="6.5" stroke-linecap="round"/>`:item.id==="fossil_dino_footprint"?fossilArt=`
      <ellipse cx="160" cy="196" rx="46" ry="38" fill="#E6D2B5" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="106" cy="126" rx="20" ry="36" fill="#E6D2B5" stroke="${C.ink}" stroke-width="6" transform="rotate(-18 106 126)"/>
      <ellipse cx="160" cy="108" rx="22" ry="40" fill="#E6D2B5" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="214" cy="126" rx="20" ry="36" fill="#E6D2B5" stroke="${C.ink}" stroke-width="6" transform="rotate(18 214 126)"/>`:fossilArt=`
      <line x1="160" y1="252" x2="160" y2="78" stroke="${C.greenDark}" stroke-width="8" stroke-linecap="round"/>
      <path d="M160 220 Q114 210 92 186 M160 220 Q206 210 228 186 M160 182 Q112 170 96 146 M160 182 Q208 170 224 146 M160 144 Q122 132 110 110 M160 144 Q198 132 210 110 M160 108 Q138 98 132 82 M160 108 Q182 98 188 82" fill="none" stroke="${C.ink}" stroke-width="6.5" stroke-linecap="round"/>`;const sandOverlay=digLevel===0?`<path d="M36 226 Q98 112 162 128 Q232 104 284 226 L284 276 A26 26 0 0 1 258 296 L62 296 A26 26 0 0 1 36 276 Z" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="5.5"/>
         <circle cx="118" cy="214" r="7" fill="${C.wood}" opacity="0.6"/><circle cx="198" cy="236" r="8" fill="${C.wood}" opacity="0.6"/>`:digLevel===1?`<path d="M46 254 Q112 182 178 216 Q234 196 276 254 L276 286 L46 286 Z" fill="${C.sandDark}" opacity="0.88" stroke="${C.ink}" stroke-width="4.5"/>`:`<polygon points="246,72 254,88 272,90 258,102 262,118 246,110 230,118 234,102 220,90 238,88" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>`;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${fossilArt}
    ${sandOverlay}
  </g>
</svg>`}function renderDinoItemSvg(itemId,hatched=!1,uid="p64i"){const item=DINO_ITEMS_2.find(i=>i.id===itemId)||DINO_ITEMS_2[0],f=paperFilter(`${uid}_${item.id}`);let art="";return item.id==="item_hatching_dino_egg"?art=hatched?`<!-- Cute Baby Dino Peeking Out -->
         <circle cx="160" cy="124" r="46" fill="${C.green}" stroke="${C.ink}" stroke-width="6"/>
         <circle cx="144" cy="118" r="6" fill="${C.ink}"/>
         <circle cx="176" cy="118" r="6" fill="${C.ink}"/>
         <path d="M148 136 Q160 146 172 136" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
         <!-- Cracked Bottom Eggshell -->
         <path d="M88 176 L114 152 L138 178 L160 150 L184 178 L208 152 L232 176 C232 238 202 266 160 266 C118 266 88 238 88 176 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
         <circle cx="132" cy="224" r="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
         <circle cx="192" cy="212" r="10" fill="${C.pink}" stroke="${C.ink}" stroke-width="3.5"/>`:`<!-- Whole Spotted Dino Egg -->
         <path d="M160 58 C212 58 242 134 242 188 C242 242 208 268 160 268 C112 268 78 242 78 188 C78 134 108 58 160 58 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="7"/>
         <circle cx="132" cy="146" r="16" fill="${C.green}" opacity="0.7" stroke="${C.ink}" stroke-width="4"/>
         <circle cx="194" cy="192" r="18" fill="${C.yellow}" opacity="0.85" stroke="${C.ink}" stroke-width="4"/>
         <circle cx="130" cy="218" r="12" fill="${C.pink}" opacity="0.75" stroke="${C.ink}" stroke-width="4"/>
         <path d="M114 170 L142 184 L166 166 L194 182" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`:art=`
      <!-- Fresh Leaf & Strawberry Snack -->
      <path d="M84 224 C74 146 132 76 234 78 C236 176 172 242 84 224 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M86 224 Q152 156 224 88" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="126" cy="212" r="28" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="118" cy="206" r="3" fill="${C.yellow}"/>
      <circle cx="134" cy="214" r="3" fill="${C.yellow}"/>
      <circle cx="124" cy="222" r="3" fill="${C.yellow}"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function playDinoCue(kind="dig"){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;(kind==="hatch"?[523.25,659.25,783.99,1046.5]:kind==="feed"?[392,523.25,659.25]:[329.63,440]).forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=kind==="dig"?"triangle":"sine",osc.frequency.setValueAtTime(freq,now+i*.08),gain.gain.setValueAtTime(.001,now+i*.08),gain.gain.linearRampToValueAtTime(.14,now+i*.08+.02),gain.gain.exponentialRampToValueAtTime(.001,now+i*.08+.25),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+i*.08),osc.stop(now+i*.08+.28)})}catch{}}const PACK64_DINO_VALLEY={id:"64-dost-dinozorlar-ve-fosil-kazi-v2",title:"Dost Dinozorlar Vadisi & Fosil Kaz\u0131 Odas\u0131 UI Seti v2",scenes:DINO_SCENES_2,dinos:DINO_FRIENDS_3,fossils:FOSSIL_TILES_3,items:DINO_ITEMS_2};typeof window<"u"&&(window.BDS_PACK64={DINO_SCENES_2,DINO_FRIENDS_3,FOSSIL_TILES_3,DINO_ITEMS_2,renderDinoSceneSvg,renderDinoFriendSvg,renderFossilTileSvg,renderDinoItemSvg,playDinoCue,PACK64_DINO_VALLEY})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},C={ink:"#3D322C",cream:"#FAF7F2",paper:"#FFFDF8",red:"#D96B52",yellow:"#F2CC6B",blue:"#73AECF",green:"#81B29A",greenDark:"#4D7D5B",orange:"#EC9A5B",purple:"#9F86C0",pink:"#E5989B",wood:"#A97852",woodLight:"#D8B38E"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const TRAIN_CAMP_SCENES_2=[{id:"scene_meadow_railway_bridge",title:"G\xFCne\u015Fli \xC7ay\u0131r Demiryolu",subtitle:"4 renkli vagonu birle\u015Ftir, d\xFCd\xFC\u011F\xFC \xE7al ve masal yolculu\u011Funa \xE7\u0131k!"},{id:"scene_starry_pine_camp",title:"Y\u0131ld\u0131zl\u0131 \xC7aml\u0131k Do\u011Fa Kamp\u0131",subtitle:"S\u0131cac\u0131k kamp \xE7ad\u0131r\u0131n\u0131n \xE7evresindeki 4 gizli orman hazinesini bul!"}],TRAIN_WAGONS_4=[{id:"wagon_red_locomotive",tr:"K\u0131rm\u0131z\u0131 Lokomotif",en:"Locomotive",soundTr:"\xC7uf \xE7uf \xE7uuuf! Masal treni istasyondan kalkmaya haz\u0131r!",bg:"#FCEEE9",accent:"#D96B52"},{id:"wagon_sun_music",tr:"M\xFCzik Vagonu",en:"Music Wagon",soundTr:"Ting tong! Vagonumuzdan ne\u015Feli ksilofon melodileri y\xFCkseliyor!",bg:"#FFF8E3",accent:"#F2CC6B"},{id:"wagon_book_library",tr:"Masal Vagonu",en:"Story Wagon",soundTr:"Sayfa sayfa yeni hik\xE2yeler trenle her kasabaya ula\u015F\u0131yor!",bg:"#EEF5FA",accent:"#73AECF"},{id:"wagon_flower_garden",tr:"\xC7i\xE7ek Vagonu",en:"Garden Wagon",soundTr:"Papatyalar ve reng\xE2renk \xE7i\xE7ekler r\xFCzg\xE2rla dans ediyor!",bg:"#EDF6F0",accent:"#81B29A"}],CAMP_TREASURES_4=[{id:"camp_golden_pinecone",tr:"Alt\u0131n Kozalak",en:"Pinecone",factTr:"\xC7am a\u011Fa\xE7lar\u0131n\u0131n mis kokulu tohum yuvas\u0131d\u0131r, sincaplar \xE7ok sever.",bg:"#FAF1E4"},{id:"camp_firefly_jar",tr:"Ate\u015Fb\xF6ce\u011Fi Feneri",en:"Firefly Lantern",factTr:"Ak\u015Fam karanl\u0131\u011F\u0131nda minik ye\u015Fil \u0131\u015F\u0131klarla orman\u0131 ayd\u0131nlat\u0131r.",bg:"#EFF2FA"},{id:"camp_explorer_compass",tr:"Orman Pusulas\u0131",en:"Forest Compass",factTr:"K\xE2\u015Fiflere her zaman kuzeyi ve g\xFCvenli patikay\u0131 g\xF6sterir.",bg:"#FFF7E5"},{id:"camp_spotted_mushroom",tr:"Benekli Mantar",en:"Spotted Mushroom",factTr:"Ya\u011Fmur sonras\u0131 nemli yosunlar\u0131n alt\u0131nda \u015Femsiye gibi a\xE7ar.",bg:"#FCEEEB"}];function renderTrainCampSceneSvg(sceneId,nightCamp=!0,uid="p65"){const f=paperFilter(`${uid}_${sceneId}`);return sceneId==="scene_starry_pine_camp"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Y\u0131ld\u0131zl\u0131 \xC7aml\u0131k Do\u011Fa Kamp\u0131">
  <defs>
    ${f}
    <linearGradient id="${uid}_campsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${nightCamp?"#1F2644":"#CDE9F7"}"/>
      <stop offset="100%" stop-color="${nightCamp?"#38416E":"#FAF3E0"}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_campsky)"/>
    ${nightCamp?`<path d="M180 96 A74 74 0 1 0 264 202 A58 58 0 1 1 180 96 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
           <circle cx="480" cy="110" r="6" fill="#FFF4C2"/><circle cx="710" cy="86" r="5" fill="#FFFDF8"/><circle cx="960" cy="134" r="6.5" fill="#FFF4C2"/>`:`<circle cx="1050" cy="130" r="62" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`}
    <!-- Layered Pine Trees -->
    <polygon points="110,490 190,260 270,490" fill="${C.greenDark}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <polygon points="990,490 1075,245 1160,490" fill="${C.greenDark}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <polygon points="880,505 950,310 1020,505" fill="${C.green}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Forest Clearing Ground -->
    <path d="M0 485 Q340 435 640 480 T1280 465 L1280 720 L0 720 Z" fill="${nightCamp?"#466B57":"#8EB98B"}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Cozy Striped Camping Tent -->
    <polygon points="270,550 450,320 630,550" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
    <polygon points="392,550 450,412 508,550" fill="#2A2F4A" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Warm Campfire Glow -->
    <circle cx="775" cy="536" r="85" fill="${C.yellow}" opacity="0.22"/>
    <rect x="724" y="556" width="102" height="18" rx="8" fill="${C.wood}" stroke="${C.ink}" stroke-width="4.5" transform="rotate(-12 775 565)"/>
    <rect x="724" y="556" width="102" height="18" rx="8" fill="${C.wood}" stroke="${C.ink}" stroke-width="4.5" transform="rotate(12 775 565)"/>
    <path d="M775 462 C812 504 806 552 775 556 C744 552 738 504 775 462 Z" fill="${C.orange}" stroke="${C.ink}" stroke-width="5"/>
    <path d="M775 496 C792 520 790 546 775 550 C760 546 758 520 775 496 Z" fill="${C.yellow}"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="G\xFCne\u015Fli \xC7ay\u0131r Demiryolu">
  <defs>
    ${f}
    <linearGradient id="${uid}_rails" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D5EEFA"/>
      <stop offset="70%" stop-color="#FCF4E4"/>
      <stop offset="100%" stop-color="#F7E9CE"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_rails)"/>
    <circle cx="1070" cy="128" r="62" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Clouds -->
    <path d="M160 154 Q188 110 236 122 Q270 92 316 122 Q358 122 362 158 Q362 184 322 184 L182 184 Q148 184 160 154 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
    <!-- Rolling Hills -->
    <path d="M0 430 Q320 345 640 420 Q960 495 1280 390 L1280 720 L0 720 Z" fill="#C6DEB8" stroke="${C.ink}" stroke-width="5"/>
    <path d="M0 515 Q420 465 840 520 T1280 495 L1280 720 L0 720 Z" fill="#92BE8E" stroke="${C.ink}" stroke-width="6"/>
    <!-- Wooden Railway Track -->
    <rect x="0" y="555" width="1280" height="16" fill="#B8B0A6" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="0" y="592" width="1280" height="16" fill="#B8B0A6" stroke="${C.ink}" stroke-width="4.5"/>
    <g fill="${C.wood}" stroke="${C.ink}" stroke-width="4">
      <rect x="70" y="546" width="24" height="72" rx="6"/>
      <rect x="210" y="546" width="24" height="72" rx="6"/>
      <rect x="350" y="546" width="24" height="72" rx="6"/>
      <rect x="490" y="546" width="24" height="72" rx="6"/>
      <rect x="630" y="546" width="24" height="72" rx="6"/>
      <rect x="770" y="546" width="24" height="72" rx="6"/>
      <rect x="910" y="546" width="24" height="72" rx="6"/>
      <rect x="1050" y="546" width="24" height="72" rx="6"/>
      <rect x="1190" y="546" width="24" height="72" rx="6"/>
    </g>
    <!-- Little Station Signpost -->
    <rect x="118" y="370" width="16" height="150" rx="6" fill="${C.wood}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="64" y="348" width="126" height="44" rx="12" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
  </g>
</svg>`}function renderTrainWagonSvg(wagonId,uid="p65w"){const w=TRAIN_WAGONS_4.find(x=>x.id===wagonId)||TRAIN_WAGONS_4[0],f=paperFilter(`${uid}_${w.id}`);let art="";return w.id==="wagon_red_locomotive"?art=`
      <!-- Puffing Steam Clouds -->
      <circle cx="96" cy="78" r="18" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="122" cy="60" r="13" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>
      <!-- Chimney & Boiler -->
      <rect x="82" y="106" width="28" height="48" rx="8" fill="#4E4641" stroke="${C.ink}" stroke-width="5"/>
      <rect x="64" y="148" width="126" height="74" rx="18" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <!-- Cabin -->
      <rect x="168" y="96" width="84" height="126" rx="16" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="184" y="114" width="52" height="44" rx="10" fill="#DCEFF9" stroke="${C.ink}" stroke-width="5"/>
      <!-- Yellow Bumper & Wheels -->
      <circle cx="102" cy="232" r="26" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="102" cy="232" r="10" fill="${C.yellow}"/>
      <circle cx="206" cy="228" r="32" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="206" cy="228" r="13" fill="${C.yellow}"/>`:w.id==="wagon_sun_music"?art=`
      <rect x="62" y="128" width="196" height="96" rx="22" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="88" y="152" width="144" height="42" rx="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Colorful Xylophone Bars -->
      <rect x="100" y="160" width="20" height="26" rx="5" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/>
      <rect x="130" y="160" width="20" height="26" rx="5" fill="${C.green}" stroke="${C.ink}" stroke-width="3"/>
      <rect x="160" y="160" width="20" height="26" rx="5" fill="${C.blue}" stroke="${C.ink}" stroke-width="3"/>
      <rect x="190" y="160" width="20" height="26" rx="5" fill="${C.purple}" stroke="${C.ink}" stroke-width="3"/>
      <!-- Floating Music Note -->
      <circle cx="152" cy="96" r="12" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
      <path d="M164 96 L164 62 L188 56" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="106" cy="236" r="24" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="214" cy="236" r="24" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>`:w.id==="wagon_book_library"?art=`
      <rect x="62" y="114" width="196" height="110" rx="22" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5"/>
      <!-- Open Storybook Roof Emblem -->
      <path d="M108 114 Q134 86 160 104 Q186 86 212 114 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <rect x="92" y="142" width="58" height="48" rx="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
      <rect x="170" y="142" width="58" height="48" rx="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="106" cy="236" r="24" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="214" cy="236" r="24" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>`:art=`
      <!-- Blooming Flowers Above Garden Car -->
      <circle cx="116" cy="110" r="24" fill="${C.pink}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="116" cy="110" r="9" fill="${C.yellow}"/>
      <circle cx="164" cy="96" r="26" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="164" cy="96" r="10" fill="${C.orange}"/>
      <circle cx="210" cy="112" r="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="210" cy="112" r="8" fill="${C.yellow}"/>
      <rect x="62" y="136" width="196" height="88" rx="22" fill="${C.green}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="106" cy="236" r="24" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="214" cy="236" r="24" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${w.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${w.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${w.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function renderCampTreasureSvg(treasureId,uid="p65c"){const item=CAMP_TREASURES_4.find(t=>t.id===treasureId)||CAMP_TREASURES_4[0],f=paperFilter(`${uid}_${item.id}`);let art="";return item.id==="camp_golden_pinecone"?art=`
      <ellipse cx="160" cy="170" rx="64" ry="82" fill="${C.wood}" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M108 140 Q160 164 212 140 M100 176 Q160 202 220 176 M114 212 Q160 234 206 212" fill="none" stroke="${C.ink}" stroke-width="5"/>
      <path d="M160 88 L160 66" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>`:item.id==="camp_firefly_jar"?art=`
      <rect x="116" y="64" width="88" height="28" rx="10" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="88" y="92" width="144" height="162" rx="34" fill="#2A3458" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="144" cy="162" r="22" fill="${C.yellow}" opacity="0.35"/>
      <circle cx="144" cy="162" r="10" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="186" cy="200" r="18" fill="${C.yellow}" opacity="0.35"/>
      <circle cx="186" cy="200" r="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>`:item.id==="camp_explorer_compass"?art=`
      <circle cx="160" cy="164" r="84" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="160" cy="164" r="64" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5"/>
      <polygon points="160,112 174,164 160,176 146,164" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
      <polygon points="160,216 174,164 160,152 146,164" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="160" cy="164" r="10" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>`:art=`
      <rect x="132" y="164" width="56" height="86" rx="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M68 176 C68 92 252 92 252 176 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <circle cx="122" cy="136" r="14" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="188" cy="126" r="16" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="162" cy="158" r="10" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3.5"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function playTrainCampCue(kind="couple"){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;(kind==="whistle"?[587.33,440,587.33,783.99]:kind==="camp"?[523.25,659.25,783.99]:[440,554.37]).forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=kind==="whistle"?"triangle":"sine",osc.frequency.setValueAtTime(freq,now+i*.11),gain.gain.setValueAtTime(.001,now+i*.11),gain.gain.linearRampToValueAtTime(.14,now+i*.11+.02),gain.gain.exponentialRampToValueAtTime(.001,now+i*.11+.28),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+i*.11),osc.stop(now+i*.11+.3)})}catch{}}const PACK65_TRAIN_CAMP={id:"65-masal-treni-ve-doga-kampi-v2",title:"Renkli Masal Treni & Y\u0131ld\u0131zl\u0131 Do\u011Fa Kamp\u0131 UI Seti v2",scenes:TRAIN_CAMP_SCENES_2,wagons:TRAIN_WAGONS_4,treasures:CAMP_TREASURES_4};typeof window<"u"&&(window.BDS_PACK65={TRAIN_CAMP_SCENES_2,TRAIN_WAGONS_4,CAMP_TREASURES_4,renderTrainCampSceneSvg,renderTrainWagonSvg,renderCampTreasureSvg,playTrainCampCue,PACK65_TRAIN_CAMP})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},C={ink:"#3D322C",cream:"#FAF7F2",paper:"#FFFDF8",red:"#D96B52",yellow:"#F2CC6B",blue:"#73AECF",green:"#81B29A",greenDark:"#558761",orange:"#EC9A5B",purple:"#9F86C0",pink:"#E5989B",wood:"#B07D56",pot:"#C86D4A"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const SCIENCE_WEATHER_SCENES_2=[{id:"scene_sunlit_greenhouse_pot",title:"G\xFCne\u015Fli Cam Sera & Bilim Bah\xE7esi",subtitle:"Topra\u011Fa tohum ek, su ve g\xFCne\u015F ver, \xE7i\xE7e\u011Fin b\xFCy\xFCmesini izle!"},{id:"scene_rainbow_weather_hill",title:"G\xF6kku\u015Fa\u011F\u0131 Hava Durumu Tepesi",subtitle:"G\xFCne\u015F ile Ya\u011Fmur dostunu bulu\u015Ftur, g\xF6ky\xFCz\xFCnde g\xF6kku\u015Fa\u011F\u0131 kur!"}],PLANT_STAGES_4=[{id:"stage_0_seed",stageIndex:0,tr:"Minik Tohum",en:"Tiny Seed",actionLabel:"Topra\u011Fa Tohum Ek",factTr:"Her kocaman ay\xE7i\xE7e\u011Fi topra\u011F\u0131n alt\u0131nda uyuyan minik bir tohumla ba\u015Flar.",bg:"#FAF2E6"},{id:"stage_1_sprout",stageIndex:1,tr:"Ye\u015Fil Filiz",en:"Green Sprout",actionLabel:"Su Ver & Filizlendir",factTr:"Su i\xE7en tohum uyan\u0131r ve ilk iki taze ye\u015Fil yapra\u011F\u0131n\u0131 g\xFCne\u015Fe uzat\u0131r!",bg:"#EFF7F0"},{id:"stage_2_bud",stageIndex:2,tr:"B\xFCy\xFCyen Tomurcuk",en:"Growing Bud",actionLabel:"G\xFCne\u015F I\u015F\u0131\u011F\u0131 Ver",factTr:"G\xFCne\u015F \u0131\u015F\u0131\u011F\u0131yla g\xFC\xE7lenen g\xF6vde uzar ve tepesinde alt\u0131n bir tomurcuk belirir.",bg:"#EEF7E9"},{id:"stage_3_sunflower",stageIndex:3,tr:"G\xFCne\u015F \xC7i\xE7e\u011Fi",en:"Sunflower",actionLabel:"\xC7i\xE7ek A\xE7t\u0131! \u2605",factTr:"Tebrikler! Ay\xE7i\xE7e\u011Fi g\xFCne\u015Fe bakarak kocaman a\xE7t\u0131 ve ar\u0131lara merhaba dedi!",bg:"#FFF8E3"}],WEATHER_FRIENDS_4=[{id:"weather_smiling_sun",weatherKey:"sun",tr:"G\xFCne\u015F",en:"Sun",cheerTr:"S\u0131cac\u0131k \u0131\u015F\u0131nlar\u0131mla \xE7i\xE7ekleri ve g\xF6ky\xFCz\xFCn\xFC \u0131s\u0131t\u0131yorum!",bg:"#FFF8E3"},{id:"weather_fluffy_cloud",weatherKey:"cloud",tr:"Bulut",en:"Cloud",cheerTr:"Pamuk gibi s\xFCz\xFCl\xFCp g\xF6ky\xFCz\xFCnde serin g\xF6lgeler yap\u0131yorum!",bg:"#EFF5FA"},{id:"weather_gentle_rain",weatherKey:"rain",tr:"Ya\u011Fmur",en:"Rain",cheerTr:"\u015E\u0131p \u015F\u0131p \u015F\u0131p! Topra\u011Fa ve tohumlara taze su ta\u015F\u0131yorum!",bg:"#E8F3FA"},{id:"weather_breezy_wind",weatherKey:"wind",tr:"R\xFCzg\xE2r",en:"Wind",cheerTr:"Vuuu! U\xE7urtmalar\u0131 u\xE7urup yapraklarla f\u0131s\u0131lda\u015F\u0131yorum!",bg:"#EEF7F2"}];function renderScienceWeatherSceneSvg(sceneId,rainbowActive=!0,uid="p66"){const f=paperFilter(`${uid}_${sceneId}`);if(sceneId==="scene_rainbow_weather_hill"){const rainbowMarkup=rainbowActive?`<!-- Live 5-Band Pastel Rainbow -->
         <path d="M180 490 A460 320 0 0 1 1100 490" fill="none" stroke="${C.red}" stroke-width="24" opacity="0.72"/>
         <path d="M204 490 A436 298 0 0 1 1076 490" fill="none" stroke="${C.orange}" stroke-width="24" opacity="0.72"/>
         <path d="M228 490 A412 276 0 0 1 1052 490" fill="none" stroke="${C.yellow}" stroke-width="24" opacity="0.78"/>
         <path d="M252 490 A388 254 0 0 1 1028 490" fill="none" stroke="${C.green}" stroke-width="24" opacity="0.72"/>
         <path d="M276 490 A364 232 0 0 1 1004 490" fill="none" stroke="${C.blue}" stroke-width="24" opacity="0.72"/>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="G\xF6kku\u015Fa\u011F\u0131 Hava Durumu Tepesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_wsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#CBE7F7"/>
      <stop offset="100%" stop-color="#FAF3E4"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_wsky)"/>
    ${rainbowMarkup}
    <!-- Fluffy Left & Right Clouds -->
    <path d="M110 215 Q140 165 196 178 Q232 145 282 178 Q326 178 332 218 Q332 248 288 248 L134 248 Q98 248 110 215 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <path d="M940 205 Q968 162 1018 174 Q1052 145 1098 176 Q1138 176 1142 212 Q1142 238 1102 238 L964 238 Q928 238 940 205 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Rolling Weather Hill -->
    <path d="M0 490 Q340 415 640 485 T1280 465 L1280 720 L0 720 Z" fill="#9BC996" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`}return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="G\xFCne\u015Fli Cam Sera ve Bilim Bah\xE7esi">
  <defs>
    ${f}
    <linearGradient id="${uid}_ghwall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E4F4FA"/>
      <stop offset="100%" stop-color="#FBF5E8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_ghwall)"/>
    <!-- Arched Glass Greenhouse Frame -->
    <path d="M120 490 L120 220 A520 190 0 0 1 1160 220 L1160 490 Z" fill="#FFFDF8" opacity="0.55" stroke="${C.ink}" stroke-width="6"/>
    <line x1="420" y1="74" x2="420" y2="490" stroke="${C.ink}" stroke-width="4.5" opacity="0.45"/>
    <line x1="860" y1="74" x2="860" y2="490" stroke="${C.ink}" stroke-width="4.5" opacity="0.45"/>
    <circle cx="990" cy="175" r="54" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Wooden Planting Bench -->
    <rect x="0" y="485" width="1280" height="235" fill="#DFBC93" stroke="${C.ink}" stroke-width="6"/>
    <!-- Side Watering Can & Magnifier -->
    <rect x="145" y="405" width="96" height="82" rx="18" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5"/>
    <path d="M241 446 L296 410" stroke="${C.blue}" stroke-width="16" stroke-linecap="round"/>
    <path d="M241 446 L296 410" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="1055" cy="462" rx="58" ry="26" fill="${C.pot}" stroke="${C.ink}" stroke-width="5"/>
  </g>
</svg>`}function renderPlantStageSvg(stageId,uid="p66p"){const st=PLANT_STAGES_4.find(p=>p.id===stageId)||PLANT_STAGES_4[0],f=paperFilter(`${uid}_${st.id}`),potMarkup=`
    <polygon points="104,202 216,202 200,272 120,272" fill="${C.pot}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <rect x="94" y="184" width="132" height="24" rx="9" fill="#D97E5B" stroke="${C.ink}" stroke-width="5.5"/>
    <ellipse cx="160" cy="184" rx="58" ry="12" fill="#6E5242" stroke="${C.ink}" stroke-width="4"/>`;let growth="";return st.stageIndex===0?growth=`<ellipse cx="160" cy="178" rx="18" ry="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>`:st.stageIndex===1?growth=`
      <line x1="160" y1="184" x2="160" y2="128" stroke="${C.greenDark}" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="136" cy="132" rx="26" ry="14" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(-24 136 132)"/>
      <ellipse cx="184" cy="132" rx="26" ry="14" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(24 184 132)"/>`:st.stageIndex===2?growth=`
      <line x1="160" y1="184" x2="160" y2="96" stroke="${C.greenDark}" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="130" cy="142" rx="28" ry="15" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(-22 130 142)"/>
      <ellipse cx="190" cy="142" rx="28" ry="15" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(22 190 142)"/>
      <circle cx="160" cy="88" r="24" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
      <path d="M138 98 Q160 72 182 98" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>`:growth=`
      <line x1="160" y1="184" x2="160" y2="102" stroke="${C.greenDark}" stroke-width="11" stroke-linecap="round"/>
      <ellipse cx="128" cy="148" rx="28" ry="15" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(-24 128 148)"/>
      <ellipse cx="192" cy="148" rx="28" ry="15" fill="${C.green}" stroke="${C.ink}" stroke-width="5" transform="rotate(24 192 148)"/>
      <!-- Blooming Sunflower Petals -->
      <circle cx="160" cy="56" r="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="160" cy="128" r="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="124" cy="92" r="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="196" cy="92" r="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="134" cy="66" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="186" cy="66" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="134" cy="118" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="186" cy="118" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="160" cy="92" r="28" fill="#8C5E3C" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="151" cy="88" r="4" fill="#FFFDF8"/>
      <circle cx="169" cy="88" r="4" fill="#FFFDF8"/>
      <path d="M151 99 Q160 107 169 99" fill="none" stroke="#FFFDF8" stroke-width="3.5" stroke-linecap="round"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${st.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${st.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${st.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${growth}
    ${potMarkup}
  </g>
</svg>`}function renderWeatherFriendSvg(weatherId,uid="p66w"){const wf=WEATHER_FRIENDS_4.find(w=>w.id===weatherId)||WEATHER_FRIENDS_4[0],f=paperFilter(`${uid}_${wf.id}`);let art="";return wf.weatherKey==="sun"?art=`
      <circle cx="160" cy="160" r="68" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <g stroke="${C.orange}" stroke-width="10" stroke-linecap="round">
        <line x1="160" y1="54" x2="160" y2="74"/><line x1="160" y1="246" x2="160" y2="266"/>
        <line x1="54" y1="160" x2="74" y2="160"/><line x1="246" y1="160" x2="266" y2="160"/>
        <line x1="86" y1="86" x2="100" y2="100"/><line x1="220" y1="220" x2="234" y2="234"/>
        <line x1="234" y1="86" x2="220" y2="100"/><line x1="100" y1="220" x2="86" y2="234"/>
      </g>
      <circle cx="140" cy="152" r="6" fill="${C.ink}"/>
      <circle cx="180" cy="152" r="6" fill="${C.ink}"/>
      <path d="M146 172 Q160 184 174 172" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`:wf.weatherKey==="cloud"?art=`
      <path d="M76 196 Q68 150 112 146 Q128 102 174 114 Q212 104 226 144 Q258 148 254 188 Q252 214 218 214 L102 214 Q74 214 76 196 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="140" cy="166" r="6" fill="${C.ink}"/>
      <circle cx="184" cy="166" r="6" fill="${C.ink}"/>
      <path d="M150 184 Q162 194 174 184" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`:wf.weatherKey==="rain"?art=`
      <path d="M78 164 Q72 122 114 118 Q130 78 174 90 Q210 82 222 118 Q252 122 248 158 Q246 180 214 180 L104 180 Q78 180 78 164 Z" fill="#DCEFF9" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="142" cy="138" r="5.5" fill="${C.ink}"/>
      <circle cx="182" cy="138" r="5.5" fill="${C.ink}"/>
      <path d="M152 154 Q162 162 172 154" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <!-- Smiling Water Drops -->
      <path d="M116 204 C126 222 124 242 116 244 C108 242 106 222 116 204 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
      <path d="M160 212 C170 230 168 250 160 252 C152 250 150 230 160 212 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
      <path d="M204 204 C214 222 212 242 204 244 C196 242 194 222 204 204 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>`:art=`
      <path d="M72 136 Q152 136 182 114 Q212 92 192 74 Q172 60 158 82" fill="none" stroke="${C.blue}" stroke-width="14" stroke-linecap="round"/>
      <path d="M68 176 L216 176 Q250 176 244 148 Q238 124 214 136" fill="none" stroke="${C.green}" stroke-width="14" stroke-linecap="round"/>
      <path d="M96 218 L196 218 Q224 218 220 242 Q216 258 196 250" fill="none" stroke="${C.blue}" stroke-width="12" stroke-linecap="round"/>
      <circle cx="112" cy="108" r="10" fill="${C.green}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="236" cy="212" r="9" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${wf.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${wf.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${wf.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function buildAchievementCertificateSvg({childName="Defne",ageBand="3\u20134",artworksCount=1,storiesCount=1,fossilsCount=0,wagonsCount=0,plantStage=0,rainbowsCount=0,routinesCount=1}={}){const safeName=String(childName).replace(/[<>&"]/g,"");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" role="img" aria-label="Boya Duy S\xF6yle Ba\u015Far\u0131 Sertifikas\u0131">
  <defs>${paperFilter("cert66")}</defs>
  <g filter="url(#cert66_paper)">
    <rect width="1200" height="850" fill="#FAF7F2"/>
    <rect x="34" y="34" width="1132" height="782" rx="36" fill="#FFFDF8" stroke="${C.ink}" stroke-width="8"/>
    <rect x="56" y="56" width="1088" height="738" rx="26" fill="none" stroke="#E2C89D" stroke-width="4" stroke-dasharray="14 10"/>
    <!-- Decorative Rainbow Arc Top -->
    <path d="M430 165 A170 95 0 0 1 770 165" fill="none" stroke="${C.red}" stroke-width="10" opacity="0.75"/>
    <path d="M446 165 A154 84 0 0 1 754 165" fill="none" stroke="${C.yellow}" stroke-width="10" opacity="0.85"/>
    <path d="M462 165 A138 73 0 0 1 738 165" fill="none" stroke="${C.green}" stroke-width="10" opacity="0.75"/>
    <path d="M478 165 A122 62 0 0 1 722 165" fill="none" stroke="${C.blue}" stroke-width="10" opacity="0.75"/>
    <text x="600" y="218" text-anchor="middle" font-family="Georgia, serif" font-size="24" font-weight="700" fill="#8B6A4F">BOYA \xB7 DUY \xB7 S\xD6YLE \xB7 MASAL KASABASI</text>
    <text x="600" y="286" text-anchor="middle" font-family="Georgia, serif" font-size="54" font-weight="700" fill="${C.ink}">Minik K\xE2\u015Fif Ba\u015Far\u0131 Sertifikas\u0131</text>
    <text x="600" y="348" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" fill="#6B5B51">Bu sertifika yarat\u0131c\u0131l\u0131\u011F\u0131, merak\u0131 ve ne\u015Feli ke\u015Fifleri i\xE7in sevgiyle sunulmu\u015Ftur:</text>
    <text x="600" y="438" text-anchor="middle" font-family="Georgia, serif" font-size="68" font-weight="700" fill="${C.pot}">${safeName}</text>
    <line x1="340" y1="464" x2="860" y2="464" stroke="${C.ink}" stroke-width="3" opacity="0.35"/>
    <text x="600" y="508" text-anchor="middle" font-family="system-ui, sans-serif" font-size="20" font-weight="600" fill="#6B5B51">${ageBand} Ya\u015F D\xFCnyas\u0131 \xB7 Sanat \xB7 Bilim \xB7 Do\u011Fa \xB7 Masal</text>
    <!-- Live Milestone Summary Boxes -->
    <rect x="115" y="555" width="220" height="106" rx="20" fill="#FDF4EE" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="225" y="602" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" font-weight="700" fill="${C.pot}">${artworksCount} Eser</text>
    <text x="225" y="636" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#6B5B51">${storiesCount} Masal Okundu</text>

    <rect x="365" y="555" width="220" height="106" rx="20" fill="#EEF7F0" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="475" y="602" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" font-weight="700" fill="${C.greenDark}">${fossilsCount}/3 Fosil</text>
    <text x="475" y="636" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#6B5B51">${wagonsCount}/4 Masal Vagonu</text>

    <rect x="615" y="555" width="220" height="106" rx="20" fill="#EEF5FA" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="725" y="602" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" font-weight="700" fill="#4C89AD">Evre ${plantStage+1}/4</text>
    <text x="725" y="636" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#6B5B51">${rainbowsCount} G\xF6kku\u015Fa\u011F\u0131 Kuruldu</text>

    <rect x="865" y="555" width="220" height="106" rx="20" fill="#FFF7E4" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="975" y="602" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" font-weight="700" fill="#B57B24">${routinesCount}/6 Rutin</text>
    <text x="975" y="636" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#6B5B51">G\xFCn\xFCn Y\u0131ld\u0131z K\xE2\u015Fifi</text>

    <!-- Golden Ribbon Seal -->
    <polygon points="568,722 552,786 588,768 600,786 612,768 648,786 632,722" fill="${C.red}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="600" cy="720" r="44" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
    <polygon points="600,694 608,712 628,714 613,726 617,744 600,734 583,744 587,726 572,714 592,712" fill="#FFFDF8" stroke="${C.ink}" stroke-width="3"/>
  </g>
</svg>`}function playScienceWeatherCue(kind="grow"){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;(kind==="rainbow"?[523.25,587.33,659.25,783.99,880]:kind==="certificate"?[523.25,659.25,783.99,1046.5]:[440,523.25,659.25]).forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine",osc.frequency.setValueAtTime(freq,now+i*.08),gain.gain.setValueAtTime(.001,now+i*.08),gain.gain.linearRampToValueAtTime(.13,now+i*.08+.02),gain.gain.exponentialRampToValueAtTime(.001,now+i*.08+.28),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+i*.08),osc.stop(now+i*.08+.3)})}catch{}}const PACK66_SCIENCE_WEATHER_CERT={id:"66-bilim-bahcesi-hava-ve-sertifika-v2",title:"K\xFC\xE7\xFCk Bilim Bah\xE7esi, G\xF6kku\u015Fa\u011F\u0131 Hava At\xF6lyesi & Ba\u015Far\u0131 Sertifikas\u0131 UI Seti v2",scenes:SCIENCE_WEATHER_SCENES_2,plantStages:PLANT_STAGES_4,weatherFriends:WEATHER_FRIENDS_4};typeof window<"u"&&(window.BDS_PACK66={SCIENCE_WEATHER_SCENES_2,PLANT_STAGES_4,WEATHER_FRIENDS_4,renderScienceWeatherSceneSvg,renderPlantStageSvg,renderWeatherFriendSvg,buildAchievementCertificateSvg,playScienceWeatherCue,PACK66_SCIENCE_WEATHER_CERT})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},C={ink:"#3D322C",cream:"#FAF7F2",paper:"#FFFDF8",ice:"#DFF0FA",iceDeep:"#73AECF",pine:"#4D7D5B",pineLight:"#81B29A",red:"#D96B52",yellow:"#F2CC6B",orange:"#EC9A5B",cocoa:"#8C5E3C",wood:"#B07D56",aurora1:"#7ED7B4",aurora2:"#9F86C0"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const WINTER_SCENES_2=[{id:"scene_aurora_ice_rink",title:"Kuzey I\u015F\u0131klar\u0131 & Karl\u0131 Buz Pisti",subtitle:"4 aksesuar\u0131 tak\u0131p kardan adam\u0131n\u0131 giydir, kar taneleriyle dans et!"},{id:"scene_cozy_winter_cabin",title:"S\u0131cac\u0131k K\u0131\u015F Kul\xFCbesi & \u015E\xF6mine K\xF6\u015Fesi",subtitle:"S\u0131cak kakao ve zencefilli kurabiyeleri dostlar\u0131nla payla\u015F!"}],SNOWMAN_ACCESSORIES_4=[{id:"acc_red_beanie",tr:"K\u0131rm\u0131z\u0131 Ponponlu Bere",en:"Red Beanie",cheerTr:"Yumu\u015Fac\u0131k k\u0131rm\u0131z\u0131 bere kardan adam\u0131n ba\u015F\u0131n\u0131 s\u0131cac\u0131k tuttu!",bg:"#FCEEE9"},{id:"acc_striped_scarf",tr:"\xC7izgili K\u0131\u015F Atk\u0131s\u0131",en:"Striped Scarf",cheerTr:"Renkli \xE7izgili atk\u0131 r\xFCzg\xE2rda ne\u015Feyle dalgalan\u0131yor!",bg:"#EEF7F1"},{id:"acc_carrot_nose",tr:"Turuncu Havu\xE7 Burun",en:"Carrot Nose",cheerTr:"K\u0131t\u0131r turuncu havu\xE7 burunla kardan adam kocaman g\xFCl\xFCmsedi!",bg:"#FFF6E6"},{id:"acc_twig_buttons",tr:"D\xFC\u011Fme & Dal Kollar",en:"Buttons & Twig Arms",cheerTr:"\u0130ki dal kol ve renkli d\xFC\u011Fmelerle el sallamaya haz\u0131r!",bg:"#EEF5FA"}],WINTER_TREATS_4=[{id:"treat_hot_cocoa",tr:"S\u0131cak Kakao Fincan\u0131",en:"Hot Cocoa",factTr:"Mar\u015Fmelovlu \u0131l\u0131k kakao so\u011Fuk k\u0131\u015F g\xFCnlerinde i\xE7imizi \u0131s\u0131t\u0131r!",bg:"#FAF0E6"},{id:"treat_gingerbread_cookie",tr:"Zencefilli Kurabiye",en:"Gingerbread Cookie",factTr:"Tar\xE7\u0131n ve zencefil kokulu g\xFCl\xFCmseyen kurabiyeler f\u0131r\u0131ndan \xE7\u0131kt\u0131!",bg:"#FDF4E3"},{id:"treat_snow_globe",tr:"Sihirli Kar K\xFCresi",en:"Snow Globe",factTr:"Sallad\u0131k\xE7a i\xE7inde bembeyaz kar taneleri usulca s\xFCz\xFCl\xFCr!",bg:"#EDF5FA"},{id:"treat_ice_skates",tr:"Mavi Buz Pateni",en:"Ice Skates",factTr:"Buz pistinde ku\u011Fular gibi kaymak i\xE7in reng\xE2renk ba\u011Fc\u0131kl\u0131 patenler!",bg:"#F2EFFA"}];function renderWinterSceneSvg(sceneId,auroraNight=!0,uid="p67"){const f=paperFilter(`${uid}_${sceneId}`);return sceneId==="scene_cozy_winter_cabin"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="S\u0131cac\u0131k K\u0131\u015F Kul\xFCbesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_cabwall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F6E6CF"/>
      <stop offset="100%" stop-color="#E5C8A2"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_cabwall)"/>
    <!-- Snowy Pine Window Left -->
    <rect x="96" y="102" width="330" height="250" rx="28" fill="#CBE7F7" stroke="${C.ink}" stroke-width="7"/>
    <polygon points="155,352 215,215 275,352" fill="${C.pine}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="170" cy="158" r="7" fill="#FFFDF8"/><circle cx="320" cy="186" r="6" fill="#FFFDF8"/>
    <line x1="261" y1="102" x2="261" y2="352" stroke="${C.wood}" stroke-width="12"/>
    <line x1="96" y1="227" x2="426" y2="227" stroke="${C.wood}" stroke-width="12"/>
    <!-- Warm Stone Fireplace Right -->
    <rect x="820" y="130" width="350" height="390" rx="28" fill="#D9C5B2" stroke="${C.ink}" stroke-width="6.5"/>
    <path d="M895 520 L895 320 A100 95 0 0 1 1095 320 L1095 520 Z" fill="#3A2F2A" stroke="${C.ink}" stroke-width="6"/>
    <path d="M995 365 C1038 415 1030 478 995 485 C960 478 952 415 995 365 Z" fill="${C.orange}" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M995 408 C1016 436 1012 472 995 478 C978 472 974 436 995 408 Z" fill="${C.yellow}"/>
    <!-- Cozy Wooden Table Floor -->
    <rect x="0" y="510" width="1280" height="210" fill="#C9986E" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="590" cy="618" rx="240" ry="58" fill="${C.red}" opacity="0.22" stroke="${C.ink}" stroke-width="4" stroke-dasharray="12 10"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Kuzey I\u015F\u0131klar\u0131 ve Karl\u0131 Buz Pisti">
  <defs>
    ${f}
    <linearGradient id="${uid}_wsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${auroraNight?"#1E2A4A":"#CFEAF8"}"/>
      <stop offset="100%" stop-color="${auroraNight?"#364974":"#F4FAFD"}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_wsky)"/>
    ${auroraNight?`<!-- Soft Pastel Aurora Ribbons -->
           <path d="M-20 205 Q280 95 620 175 T1300 130" fill="none" stroke="${C.aurora1}" stroke-width="58" opacity="0.32" stroke-linecap="round"/>
           <path d="M40 260 Q410 155 760 225 T1290 190" fill="none" stroke="${C.aurora2}" stroke-width="42" opacity="0.28" stroke-linecap="round"/>
           <circle cx="190" cy="108" r="5" fill="#FFFDF8"/><circle cx="980" cy="96" r="6" fill="#FFF4C2"/>`:`<circle cx="1070" cy="126" r="58" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`}
    <!-- Snowy Pine Trees -->
    <polygon points="88,480 172,240 256,480" fill="${C.pine}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="136,342 172,240 208,342" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="1010,485 1105,230 1200,485" fill="${C.pine}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="1066,338 1105,230 1144,338" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
    <!-- Rolling Snow Hills & Frozen Pond Rink -->
    <path d="M0 465 Q340 400 640 455 T1280 445 L1280 720 L0 720 Z" fill="#F2F8FC" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="640" cy="600" rx="420" ry="86" fill="${C.ice}" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Gentle Snowflakes -->
    <circle cx="340" cy="210" r="8" fill="#FFFDF8" opacity="0.85"/>
    <circle cx="520" cy="145" r="7" fill="#FFFDF8" opacity="0.85"/>
    <circle cx="835" cy="188" r="9" fill="#FFFDF8" opacity="0.85"/>
    <circle cx="940" cy="285" r="7" fill="#FFFDF8" opacity="0.85"/>
  </g>
</svg>`}function renderDressableSnowmanSvg(activeIds=[],uid="sm67"){const f=paperFilter(`${uid}_snowman`),hasBeanie=activeIds.includes("acc_red_beanie"),hasScarf=activeIds.includes("acc_striped_scarf"),hasCarrot=activeIds.includes("acc_carrot_nose"),hasTwig=activeIds.includes("acc_twig_buttons");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="Giydirilebilir Kardan Adam">
  <defs>${f}</defs>
  <g filter="url(#${uid}_snowman_paper)">
    <!-- Soft Ground Shadow -->
    <ellipse cx="160" cy="286" rx="76" ry="16" fill="#B8D4E6" opacity="0.65"/>
    <!-- Twig Arms (behind body edge) -->
    ${hasTwig?`<path d="M102 182 L44 148 M68 162 L56 132 M218 182 L276 148 M252 162 L264 132" fill="none" stroke="${C.cocoa}" stroke-width="9" stroke-linecap="round"/>`:""}
    <!-- Snowman 3-Tier Cozy Body -->
    <circle cx="160" cy="230" r="60" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
    <circle cx="160" cy="166" r="46" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
    <circle cx="160" cy="108" r="36" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6.5"/>
    <!-- Friendly Eyes & Smile -->
    <circle cx="146" cy="100" r="5" fill="${C.ink}"/>
    <circle cx="174" cy="100" r="5" fill="${C.ink}"/>
    <path d="M146 119 Q160 130 174 119" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Buttons -->
    ${hasTwig?`<circle cx="160" cy="164" r="7" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/>
           <circle cx="160" cy="192" r="7" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="3"/>
           <circle cx="160" cy="224" r="7" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>`:""}
    <!-- Carrot Nose -->
    ${hasCarrot?`<polygon points="158,106 198,113 158,119" fill="${C.orange}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`:""}
    <!-- Striped Winter Scarf -->
    ${hasScarf?`<rect x="122" y="133" width="76" height="20" rx="10" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="5"/>
           <path d="M174 148 L194 196 L172 200 L158 150 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
           <line x1="142" y1="134" x2="142" y2="152" stroke="${C.yellow}" stroke-width="6"/>
           <line x1="164" y1="134" x2="164" y2="152" stroke="${C.yellow}" stroke-width="6"/>`:""}
    <!-- Red Pom-Pom Beanie -->
    ${hasBeanie?`<path d="M124 90 C124 50 196 50 196 90 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
           <rect x="120" y="82" width="80" height="16" rx="8" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
           <circle cx="160" cy="48" r="13" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>`:""}
  </g>
</svg>`}function renderSnowmanAccessorySvg(accId,uid="p67a"){const item=SNOWMAN_ACCESSORIES_4.find(a=>a.id===accId)||SNOWMAN_ACCESSORIES_4[0],f=paperFilter(`${uid}_${item.id}`);let art="";return item.id==="acc_red_beanie"?art=`
      <path d="M84 206 C84 108 236 108 236 206 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="7"/>
      <rect x="74" y="190" width="172" height="34" rx="14" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="96" r="26" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`:item.id==="acc_striped_scarf"?art=`
      <rect x="64" y="106" width="192" height="48" rx="20" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="110" y="108" width="22" height="44" fill="${C.yellow}"/>
      <rect x="166" y="108" width="22" height="44" fill="${C.red}"/>
      <path d="M180 150 L216 244 L170 250 L144 152 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>`:item.id==="acc_carrot_nose"?art=`
      <polygon points="80,126 250,162 80,198" fill="${C.orange}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M80 150 Q56 124 64 106 M80 162 Q48 162 52 146 M80 176 Q54 198 66 212" fill="none" stroke="${C.pine}" stroke-width="7" stroke-linecap="round"/>`:art=`
      <path d="M72 226 L142 130 M114 166 L82 132 M248 226 L178 130 M206 166 L238 132" fill="none" stroke="${C.cocoa}" stroke-width="12" stroke-linecap="round"/>
      <circle cx="160" cy="112" r="22" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="172" r="22" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="232" r="22" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function renderWinterTreatSvg(treatId,uid="p67t"){const item=WINTER_TREATS_4.find(t=>t.id===treatId)||WINTER_TREATS_4[0],f=paperFilter(`${uid}_${item.id}`);let art="";return item.id==="treat_hot_cocoa"?art=`
      <path d="M126 96 Q116 74 130 58 M168 92 Q158 70 172 54" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" opacity="0.5"/>
      <path d="M216 142 C258 142 258 214 216 214" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
      <rect x="84" y="120" width="136" height="128" rx="28" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="152" cy="126" rx="58" ry="16" fill="${C.cocoa}" stroke="${C.ink}" stroke-width="5"/>
      <rect x="118" y="108" width="24" height="18" rx="6" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>
      <rect x="154" y="112" width="24" height="18" rx="6" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4"/>`:item.id==="treat_gingerbread_cookie"?art=`
      <circle cx="160" cy="108" r="38" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
      <path d="M90 162 L230 162 M160 146 L160 220 M160 212 L116 262 M160 212 L204 262" fill="none" stroke="${C.wood}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="160" cy="108" r="38" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="148" cy="102" r="5" fill="#FFFDF8"/><circle cx="172" cy="102" r="5" fill="#FFFDF8"/>
      <path d="M148 118 Q160 128 172 118" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-linecap="round"/>
      <circle cx="160" cy="176" r="8" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="160" cy="204" r="8" fill="${C.pineLight}" stroke="${C.ink}" stroke-width="3"/>`:item.id==="treat_snow_globe"?art=`
      <circle cx="160" cy="146" r="82" fill="#DCEFF9" stroke="${C.ink}" stroke-width="6.5"/>
      <polygon points="124,200 160,118 196,200" fill="${C.pine}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="122" cy="120" r="6" fill="#FFFDF8"/><circle cx="196" cy="112" r="7" fill="#FFFDF8"/><circle cx="190" cy="160" r="5" fill="#FFFDF8"/>
      <rect x="92" y="216" width="136" height="42" rx="14" fill="${C.red}" stroke="${C.ink}" stroke-width="6"/>`:art=`
      <path d="M104 82 L164 82 L164 166 L228 182 C244 188 244 220 220 220 L104 220 Z" fill="${C.iceDeep}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="88" y1="246" x2="246" y2="246" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
      <line x1="126" y1="220" x2="126" y2="246" stroke="${C.ink}" stroke-width="7"/>
      <line x1="208" y1="220" x2="208" y2="246" stroke="${C.ink}" stroke-width="7"/>
      <circle cx="134" cy="126" r="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function playWinterCue(kind="dress"){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;(kind==="bell"?[783.99,987.77,1174.66,1567.98]:kind==="cocoa"?[523.25,659.25,783.99]:[659.25,880]).forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine",osc.frequency.setValueAtTime(freq,now+i*.08),gain.gain.setValueAtTime(.001,now+i*.08),gain.gain.linearRampToValueAtTime(.13,now+i*.08+.02),gain.gain.exponentialRampToValueAtTime(.001,now+i*.08+.3),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+i*.08),osc.stop(now+i*.08+.32)})}catch{}}const PACK67_WINTER_SNOWMAN={id:"67-kis-harikalar-diyari-ve-kardan-adam-v2",title:"K\u0131\u015F Harikalar Diyar\u0131 & Kardan Adam Giydirme At\xF6lyesi UI Seti v2",scenes:WINTER_SCENES_2,accessories:SNOWMAN_ACCESSORIES_4,treats:WINTER_TREATS_4};typeof window<"u"&&(window.BDS_PACK67={WINTER_SCENES_2,SNOWMAN_ACCESSORIES_4,WINTER_TREATS_4,renderWinterSceneSvg,renderDressableSnowmanSvg,renderSnowmanAccessorySvg,renderWinterTreatSvg,playWinterCue,PACK67_WINTER_SNOWMAN})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},C={ink:"#3D322C",cream:"#FAF7F2",paper:"#FFFDF8",sand:"#F0D3A0",sandDark:"#DFB676",sea:"#73B8D4",seaDeep:"#4C89AD",red:"#D96B52",orange:"#EC9A5B",yellow:"#F2CC6B",pink:"#E5989B",green:"#81B29A"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const BEACH_SCENES_2=[{id:"scene_sunny_sand_cove",title:"G\xFCne\u015Fli Alt\u0131n Kum Koyu",subtitle:"4 ad\u0131mda kendi kumdan kaleni in\u015Fa et, bayra\u011F\u0131n\u0131 dik!"},{id:"scene_sunset_lighthouse_beach",title:"G\xFCn Bat\u0131m\u0131 Fener Plaj\u0131",subtitle:"K\u0131y\u0131daki g\xFCl\xFCmseyen plaj dostlar\u0131n\u0131 ve deniz kabuklar\u0131n\u0131 topla!"}],SANDCASTLE_STAGES_4=[{id:"castle_0_bucket_base",stageIndex:0,tr:"Kum Kovas\u0131 Temeli",en:"Sand Bucket Base",actionLabel:"Kovayla Temel Kur",factTr:"Islak kum kovaya doldurulur ve ters \xE7evrilerek sa\u011Flam kale temeli kurulur!",bg:"#FBF3E2"},{id:"castle_1_twin_towers",stageIndex:1,tr:"\u0130kiz Kum Kuleleri",en:"Twin Sand Towers",actionLabel:"\u0130kiz Kuleleri Ekle",factTr:"Sa\u011Fa ve sola iki uzun kule ekleyince kalemiz ufuktan g\xF6r\xFCnmeye ba\u015Flad\u0131!",bg:"#FDF5E6"},{id:"castle_2_arch_bridge",stageIndex:2,tr:"Kemerli Kap\u0131 & K\xF6pr\xFC",en:"Arch Gate & Bridge",actionLabel:"Kap\u0131 & K\xF6pr\xFC Yap",factTr:"Minik deniz kabuklar\u0131yla s\xFCslenmi\u015F kemerli kap\u0131dan yenge\xE7ler bile ge\xE7ebilir!",bg:"#FAF0DC"},{id:"castle_3_grand_flagged",stageIndex:3,tr:"Bayrakl\u0131 B\xFCy\xFCk Kale",en:"Grand Flagged Castle",actionLabel:"K\u0131rm\u0131z\u0131 Bayrak Dik! \u2605",factTr:"Tebrikler! Tepesinde r\xFCzg\xE2rda dalgalanan bayra\u011F\u0131yla muhte\u015Fem kumdan kale haz\u0131r!",bg:"#FFF8E3"}],BEACH_FRIENDS_4=[{id:"beach_smiling_crab",tr:"G\xFCl\xFCmseyen Yenge\xE7",en:"Friendly Crab",factTr:"Kumsalda yan yan y\xFCr\xFCr ve ne\u015Feli k\u0131ska\xE7lar\u0131yla sana el sallar!",bg:"#FCEEE9"},{id:"beach_orange_starfish",tr:"Turuncu Denizy\u0131ld\u0131z\u0131",en:"Orange Starfish",factTr:"Be\u015F sevimli koluyla deniz dibindeki y\u0131ld\u0131zlar gibi parlar!",bg:"#FFF6E5"},{id:"beach_pearl_shell",tr:"Sedef Deniz Kabu\u011Fu",en:"Sea Shell",factTr:"Kula\u011F\u0131na yakla\u015Ft\u0131r\u0131rsan serin deniz dalgalar\u0131n\u0131n f\u0131s\u0131lt\u0131s\u0131n\u0131 duyars\u0131n!",bg:"#F7EEF5"},{id:"beach_striped_umbrella",tr:"Renkli Plaj \u015Eemsiyesi",en:"Beach Umbrella",factTr:"S\u0131cak g\xFCne\u015Fin alt\u0131nda serin ve g\xFCvenli bir oyun g\xF6lgesi olu\u015Fturur!",bg:"#EEF6FA"}];function renderBeachSceneSvg(sceneId,uid="p68"){const f=paperFilter(`${uid}_${sceneId}`);return sceneId==="scene_sunset_lighthouse_beach"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="G\xFCn Bat\u0131m\u0131 Fener Plaj\u0131">
  <defs>
    ${f}
    <linearGradient id="${uid}_sunsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F6C29F"/>
      <stop offset="55%" stop-color="#FCE3B9"/>
      <stop offset="100%" stop-color="#FAF2DC"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_sunsky)"/>
    <circle cx="640" cy="340" r="88" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Calm Sea Horizon -->
    <rect x="0" y="360" width="1280" height="145" fill="${C.sea}" stroke="${C.ink}" stroke-width="5.5"/>
    <path d="M120 420 Q175 402 230 420 M560 440 Q625 422 690 440 M940 415 Q1000 398 1060 415" fill="none" stroke="#FFFDF8" stroke-width="5.5" stroke-linecap="round"/>
    <!-- Striped Lighthouse Left -->
    <polygon points="150,485 182,210 242,210 274,485" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
    <polygon points="166,350 258,350 264,408 160,408" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5"/>
    <polygon points="175,260 249,260 253,308 171,308" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="174" y="168" width="76" height="44" rx="10" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
    <polygon points="166,170 212,126 258,170" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Golden Sand Beach -->
    <path d="M0 485 Q380 450 760 492 T1280 475 L1280 720 L0 720 Z" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="G\xFCne\u015Fli Alt\u0131n Kum Koyu">
  <defs>
    ${f}
    <linearGradient id="${uid}_bsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#CBE9F9"/>
      <stop offset="100%" stop-color="#FBF6E8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_bsky)"/>
    <circle cx="1075" cy="128" r="62" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Sailboat on Gentle Sea -->
    <rect x="0" y="340" width="1280" height="145" fill="${C.sea}" stroke="${C.ink}" stroke-width="5.5"/>
    <polygon points="240,340 240,215 322,315" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M202 340 L328 340 L306 376 L224 376 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Warm Sandy Shore -->
    <path d="M0 470 Q340 428 660 475 T1280 455 L1280 720 L0 720 Z" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M0 475 Q340 438 660 485 T1280 465" fill="none" stroke="#FFFDF8" stroke-width="10" stroke-linecap="round" opacity="0.78"/>
  </g>
</svg>`}function renderSandcastleStageSvg(stageId,uid="p68c"){const st=SANDCASTLE_STAGES_4.find(s=>s.id===stageId)||SANDCASTLE_STAGES_4[0],f=paperFilter(`${uid}_${st.id}`);let art="";return st.stageIndex===0?art=`
      <ellipse cx="160" cy="256" rx="92" ry="18" fill="${C.sandDark}" opacity="0.6"/>
      <polygon points="96,252 114,174 206,174 224,252" fill="${C.sand}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <rect x="114" y="156" width="22" height="22" rx="4" fill="${C.sand}" stroke="${C.ink}" stroke-width="5"/>
      <rect x="149" y="156" width="22" height="22" rx="4" fill="${C.sand}" stroke="${C.ink}" stroke-width="5"/>
      <rect x="184" y="156" width="22" height="22" rx="4" fill="${C.sand}" stroke="${C.ink}" stroke-width="5"/>`:st.stageIndex===1?art=`
      <ellipse cx="160" cy="258" rx="108" ry="18" fill="${C.sandDark}" opacity="0.6"/>
      <rect x="104" y="176" width="112" height="78" rx="8" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="64" y="118" width="52" height="136" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="204" y="118" width="52" height="136" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <polygon points="58,122 90,78 122,122" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="198,122 230,78 262,122" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>`:st.stageIndex===2?art=`
      <ellipse cx="160" cy="258" rx="112" ry="18" fill="${C.sandDark}" opacity="0.6"/>
      <rect x="104" y="152" width="112" height="102" rx="8" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="64" y="116" width="52" height="138" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="204" y="116" width="52" height="138" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <polygon points="58,120 90,76 122,120" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="198,120 230,76 262,120" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <!-- Arched Castle Gate & Shell Accent -->
      <path d="M132 254 L132 206 A28 28 0 0 1 188 206 L188 254 Z" fill="#8C5E3C" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="172" r="11" fill="${C.pink}" stroke="${C.ink}" stroke-width="3.5"/>`:art=`
      <ellipse cx="160" cy="260" rx="116" ry="18" fill="${C.sandDark}" opacity="0.6"/>
      <!-- Tall Central Spire -->
      <rect x="132" y="96" width="56" height="84" rx="8" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
      <line x1="160" y1="96" x2="160" y2="44" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
      <polygon points="160,46 206,60 160,74" fill="${C.red}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="104" y="152" width="112" height="104" rx="8" fill="${C.sand}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="62" y="118" width="52" height="138" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="206" y="118" width="52" height="138" rx="10" fill="${C.sandDark}" stroke="${C.ink}" stroke-width="6"/>
      <polygon points="56,122 88,78 120,122" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="200,122 232,78 264,122" fill="${C.orange}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M132 256 L132 208 A28 28 0 0 1 188 208 L188 256 Z" fill="#8C5E3C" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="172" r="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${st.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${st.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${st.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function renderBeachFriendSvg(friendId,uid="p68f"){const item=BEACH_FRIENDS_4.find(b=>b.id===friendId)||BEACH_FRIENDS_4[0],f=paperFilter(`${uid}_${item.id}`);let art="";return item.id==="beach_smiling_crab"?art=`
      <path d="M98 158 Q74 114 96 92 M222 158 Q246 114 224 92" fill="none" stroke="${C.red}" stroke-width="14" stroke-linecap="round"/>
      <circle cx="96" cy="92" r="22" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="224" cy="92" r="22" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="160" cy="184" rx="74" ry="52" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="136" cy="172" r="7" fill="${C.ink}"/>
      <circle cx="184" cy="172" r="7" fill="${C.ink}"/>
      <path d="M142 198 Q160 212 178 198" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`:item.id==="beach_orange_starfish"?art=`
      <polygon points="160,62 188,128 258,136 204,182 220,252 160,214 100,252 116,182 62,136 132,128" fill="${C.orange}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <circle cx="144" cy="154" r="6" fill="${C.ink}"/>
      <circle cx="176" cy="154" r="6" fill="${C.ink}"/>
      <path d="M146 174 Q160 186 174 174" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`:item.id==="beach_pearl_shell"?art=`
      <path d="M74 204 C68 118 112 78 160 78 C208 78 252 118 246 204 L204 236 L116 236 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="160" y1="84" x2="160" y2="232" stroke="${C.ink}" stroke-width="4.5" opacity="0.6"/>
      <line x1="120" y1="96" x2="142" y2="232" stroke="${C.ink}" stroke-width="4.5" opacity="0.6"/>
      <line x1="200" y1="96" x2="178" y2="232" stroke="${C.ink}" stroke-width="4.5" opacity="0.6"/>
      <circle cx="160" cy="194" r="18" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>`:art=`
      <line x1="160" y1="124" x2="160" y2="256" stroke="#B07D56" stroke-width="11" stroke-linecap="round"/>
      <path d="M62 164 C62 84 258 84 258 164 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="M116 164 C118 96 140 86 160 86 C180 86 202 96 204 164 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function playBeachCastleCue(kind="build"){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;(kind==="wave"?[392,493.88,587.33,783.99]:kind==="shell"?[587.33,783.99,987.77]:[440,523.25,659.25]).forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="triangle",osc.frequency.setValueAtTime(freq,now+i*.085),gain.gain.setValueAtTime(.001,now+i*.085),gain.gain.linearRampToValueAtTime(.14,now+i*.085+.02),gain.gain.exponentialRampToValueAtTime(.001,now+i*.085+.28),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+i*.085),osc.stop(now+i*.085+.3)})}catch{}}const PACK68_BEACH_CASTLE={id:"68-gunesli-plaj-ve-kumdan-kale-v2",title:"G\xFCne\u015Fli Plaj & Kumdan Kale At\xF6lyesi UI Seti v2",scenes:BEACH_SCENES_2,castleStages:SANDCASTLE_STAGES_4,beachFriends:BEACH_FRIENDS_4};typeof window<"u"&&(window.BDS_PACK68={BEACH_SCENES_2,SANDCASTLE_STAGES_4,BEACH_FRIENDS_4,renderBeachSceneSvg,renderSandcastleStageSvg,renderBeachFriendSvg,playBeachCastleCue,PACK68_BEACH_CASTLE})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},C={ink:"#3D322C",cream:"#FAF7F2",paper:"#FFFDF8",red:"#D96B52",yellow:"#F2CC6B",blue:"#73AECF",green:"#81B29A",pink:"#E5989B",purple:"#9F86C0",orange:"#EC9A5B"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const CARNIVAL_WORLD_SCENES_2=[{id:"scene_pastel_ferris_carnival",title:"Pastel Lunapark & D\xF6nme Dolap",subtitle:"D\xF6nme dolab\u0131 \xE7evir, k\xF6p\xFCk balonlar\u0131 yakala ve ne\u015Feli melodiyi \xE7al!"},{id:"scene_world_friendship_square",title:"D\xFCnya Dostluk Meydan\u0131",subtitle:"D\xFCnyan\u0131n d\xF6rt bir yan\u0131ndan dostlar\u0131n selamlar\u0131n\u0131 kendi dillerinde dinle!"}],CARNIVAL_GAMES_4=[{id:"carnival_ferris_wheel",tr:"D\xF6nme Dolap",en:"Ferris Wheel",cheerTr:"Yava\u015F\xE7a g\xF6ky\xFCz\xFCne \xE7\u0131k\u0131yoruz, b\xFCt\xFCn kasaba reng\xE2renk g\xF6r\xFCn\xFCyor!",bg:"#FCEFF1"},{id:"carnival_bubble_pop",tr:"K\xF6p\xFCk Balonlar",en:"Soap Bubbles",cheerTr:"P\u0131t p\u0131t p\u0131t! G\xF6kku\u015Fa\u011F\u0131 renkli k\xF6p\xFCk balonlar havada s\xFCz\xFCl\xFCyor!",bg:"#EEF6FA"},{id:"carnival_carousel_pony",tr:"Atl\u0131kar\u0131nca",en:"Carousel",cheerTr:"T\u0131n t\u0131n t\u0131n! Ne\u015Feli atl\u0131kar\u0131nca m\xFCzi\u011Fiyle birlikte d\xF6n\xFCyoruz!",bg:"#FFF8E5"},{id:"carnival_flying_balloons",tr:"U\xE7an Balonlar",en:"Party Balloons",cheerTr:"\xDC\xE7 renkli balon bulutlara do\u011Fru dostluk dileklerimizi ta\u015F\u0131yor!",bg:"#F3EFFA"}],WORLD_GREETINGS_4=[{id:"world_tr_merhaba",countryTr:"T\xFCrkiye",greeting:"Merhaba!",langTag:"tr-TR",phonetic:"Mer-ha-ba",meaningTr:'S\u0131cak \xE7ay ve dostlukla "Merhaba!" diyoruz.',bg:"#FCEEE9",accent:"#D96B52"},{id:"world_en_hello",countryTr:"\u0130ngiltere",greeting:"Hello!",langTag:"en-US",phonetic:"He-lo",meaningTr:'\u0130ngilizce g\xFCl\xFCmseyerek "Hello!" yani Merhaba diyoruz.',bg:"#EEF5FA",accent:"#4C89AD"},{id:"world_es_hola",countryTr:"\u0130spanya",greeting:"\xA1Hola!",langTag:"es-ES",phonetic:"O-la",meaningTr:'G\xFCne\u015Fli \u0130spanya\u2019dan ne\u015Feyle "Hola!" yani Merhaba diyoruz.',bg:"#FFF7E4",accent:"#D98A4E"},{id:"world_jp_konnichiwa",countryTr:"Japonya",greeting:"Konnichiwa!",langTag:"ja-JP",phonetic:"Kon-ni-\xE7i-va",meaningTr:'Kiraz \xE7i\xE7eklerinin \xFClkesinden sayg\u0131yla "Konnichiwa!" diyoruz.',bg:"#FCEFF4",accent:"#9F86C0"}];function renderCarnivalWorldSceneSvg(sceneId,wheelAngle=0,uid="p69"){const f=paperFilter(`${uid}_${sceneId}`);return sceneId==="scene_world_friendship_square"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="D\xFCnya Dostluk Meydan\u0131">
  <defs>
    ${f}
    <linearGradient id="${uid}_fsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D7EEFA"/>
      <stop offset="100%" stop-color="#FCF3E4"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_fsky)"/>
    <!-- Festive Pennant Garland Across Sky -->
    <path d="M0 108 Q640 210 1280 108" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
    <polygon points="180,140 218,196 248,148" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="390,164 426,220 460,168" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="605,174 640,232 675,174" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="820,168 854,220 890,164" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="1032,148 1062,196 1100,140" fill="${C.purple}" stroke="${C.ink}" stroke-width="4"/>
    <!-- Friendly Smiling Earth Globe Center -->
    <circle cx="640" cy="405" r="148" fill="${C.blue}" stroke="${C.ink}" stroke-width="7"/>
    <path d="M542 355 Q585 320 622 365 Q610 420 562 430 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M676 335 Q730 340 742 395 Q700 445 668 410 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="614" cy="400" r="6" fill="${C.ink}"/>
    <circle cx="666" cy="400" r="6" fill="${C.ink}"/>
    <path d="M622 424 Q640 440 658 424" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <!-- Cobblestone Friendship Plaza -->
    <path d="M0 535 Q640 475 1280 535 L1280 720 L0 720 Z" fill="#F2DEC2" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Pastel Lunapark ve D\xF6nme Dolap">
  <defs>
    ${f}
    <linearGradient id="${uid}_csky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#DDF0FA"/>
      <stop offset="65%" stop-color="#FCEFE6"/>
      <stop offset="100%" stop-color="#FBE3D3"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_csky)"/>
    <!-- Circus Tent Left -->
    <polygon points="88,525 224,296 360,525" fill="${C.pink}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="160,525 224,296 288,525" fill="#FFFDF8" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Rotating Pastel Ferris Wheel Right-Center -->
    <line x1="780" y1="310" x2="660" y2="545" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
    <line x1="780" y1="310" x2="900" y2="545" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
    <g transform="rotate(${wheelAngle} 780 310)">
      <circle cx="780" cy="310" r="185" fill="none" stroke="${C.ink}" stroke-width="7"/>
      <line x1="595" y1="310" x2="965" y2="310" stroke="${C.ink}" stroke-width="4.5"/>
      <line x1="780" y1="125" x2="780" y2="495" stroke="${C.ink}" stroke-width="4.5"/>
      <line x1="650" y1="180" x2="910" y2="440" stroke="${C.ink}" stroke-width="4.5"/>
      <line x1="910" y1="180" x2="650" y2="440" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="780" cy="125" r="24" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="965" cy="310" r="24" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="780" cy="495" r="24" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="595" cy="310" r="24" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="910" cy="180" r="22" fill="${C.purple}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="650" cy="440" r="22" fill="${C.orange}" stroke="${C.ink}" stroke-width="4.5"/>
    </g>
    <circle cx="780" cy="310" r="26" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Meadow Festival Ground -->
    <path d="M0 515 Q420 475 840 520 T1280 495 L1280 720 L0 720 Z" fill="#A6CE9C" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`}function renderCarnivalGameSvg(gameId,uid="p69g"){const item=CARNIVAL_GAMES_4.find(g=>g.id===gameId)||CARNIVAL_GAMES_4[0],f=paperFilter(`${uid}_${item.id}`);let art="";return item.id==="carnival_ferris_wheel"?art=`
      <line x1="160" y1="152" x2="108" y2="256" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <line x1="160" y1="152" x2="212" y2="256" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="160" cy="152" r="76" fill="none" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="76" r="16" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="236" cy="152" r="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="160" cy="228" r="16" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="84" cy="152" r="16" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="160" cy="152" r="14" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>`:item.id==="carnival_bubble_pop"?art=`
      <circle cx="128" cy="140" r="46" fill="#DCEFF9" opacity="0.85" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="112" cy="124" r="10" fill="#FFFDF8"/>
      <circle cx="206" cy="120" r="30" fill="#FCE6EC" opacity="0.85" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="192" cy="206" r="38" fill="#E9F7EE" opacity="0.85" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="180" cy="192" r="8" fill="#FFFDF8"/>`:item.id==="carnival_carousel_pony"?art=`
      <polygon points="74,116 160,64 246,116" fill="${C.pink}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <line x1="160" y1="116" x2="160" y2="236" stroke="${C.yellow}" stroke-width="9"/>
      <ellipse cx="160" cy="176" rx="52" ry="26" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="206" cy="154" r="20" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="82" y="226" width="156" height="26" rx="12" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5"/>`:art=`
      <path d="M116 184 Q124 226 156 260 M160 174 Q160 220 160 260 M204 184 Q196 226 164 260" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="116" cy="136" rx="34" ry="44" fill="${C.red}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="204" cy="136" rx="34" ry="44" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="160" cy="116" rx="38" ry="48" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function renderWorldGreetingSvg(worldId,uid="p69w"){const item=WORLD_GREETINGS_4.find(w=>w.id===worldId)||WORLD_GREETINGS_4[0],f=paperFilter(`${uid}_${item.id}`);let emblem="";return item.id==="world_tr_merhaba"?emblem=`
      <!-- Tulip & Warm Tea Glass Motif -->
      <path d="M160 226 L160 158" stroke="${C.green}" stroke-width="9" stroke-linecap="round"/>
      <path d="M116 124 C116 176 204 176 204 124 L182 142 L160 98 L138 142 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <ellipse cx="134" cy="200" rx="22" ry="11" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5" transform="rotate(-24 134 200)"/>
      <ellipse cx="186" cy="200" rx="22" ry="11" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5" transform="rotate(24 186 200)"/>`:item.id==="world_en_hello"?emblem=`
      <!-- Friendly Red Double-Decker Bus -->
      <rect x="74" y="106" width="172" height="108" rx="20" fill="${C.red}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="92" y="122" width="44" height="32" rx="6" fill="#DCEFF9" stroke="${C.ink}" stroke-width="4"/>
      <rect x="148" y="122" width="44" height="32" rx="6" fill="#DCEFF9" stroke="${C.ink}" stroke-width="4"/>
      <rect x="92" y="168" width="98" height="28" rx="6" fill="#DCEFF9" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="114" cy="222" r="22" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="206" cy="222" r="22" fill="#4E4641" stroke="${C.ink}" stroke-width="5.5"/>`:item.id==="world_es_hola"?emblem=`
      <!-- Smiling Sun & Spanish Acoustic Guitar -->
      <circle cx="160" cy="156" r="66" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="140" cy="148" r="6" fill="${C.ink}"/>
      <circle cx="180" cy="148" r="6" fill="${C.ink}"/>
      <path d="M144 170 Q160 184 176 170" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
      <path d="M160 66 L160 82 M160 230 L160 246 M70 156 L86 156 M234 156 L250 156" stroke="${C.orange}" stroke-width="9" stroke-linecap="round"/>`:emblem=`
      <!-- Cherry Blossom (Sakura) Flower -->
      <circle cx="160" cy="108" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="208" cy="144" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="190" cy="202" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="130" cy="202" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="112" cy="144" r="32" fill="${C.pink}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="160" r="24" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.countryTr} ${item.greeting}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${emblem}
  </g>
</svg>`}function playCarnivalWorldCue(kind="carousel"){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;(kind==="pop"?[587.33,880]:kind==="hello"?[523.25,659.25,783.99,1046.5]:[523.25,659.25,783.99,659.25,880]).forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=kind==="pop"?"sine":"triangle",osc.frequency.setValueAtTime(freq,now+i*.085),gain.gain.setValueAtTime(.001,now+i*.085),gain.gain.linearRampToValueAtTime(.13,now+i*.085+.02),gain.gain.exponentialRampToValueAtTime(.001,now+i*.085+.28),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+i*.085),osc.stop(now+i*.085+.3)})}catch{}}const PACK69_CARNIVAL_WORLD={id:"69-pastel-lunapark-ve-dunya-dostlugu-v2",title:"Pastel Lunapark & \xC7ok Dilli D\xFCnya Dostluk Meydan\u0131 UI Seti v2",scenes:CARNIVAL_WORLD_SCENES_2,games:CARNIVAL_GAMES_4,greetings:WORLD_GREETINGS_4};typeof window<"u"&&(window.BDS_PACK69={CARNIVAL_WORLD_SCENES_2,CARNIVAL_GAMES_4,WORLD_GREETINGS_4,renderCarnivalWorldSceneSvg,renderCarnivalGameSvg,renderWorldGreetingSvg,playCarnivalWorldCue,PACK69_CARNIVAL_WORLD})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},C={ink:"#3D322C",paper:"#FFFDF8",meadowLight:"#D9EED4",meadow:"#81B87A",meadowDeep:"#4F8B5C",skyDayTop:"#C9E9F8",skyDayBot:"#F6FBF4",skyDuskTop:"#243054",skyDuskBot:"#465884",red:"#D96B52",blue:"#6BAAD8",blueDeep:"#4784B5",yellow:"#F2CC6B",amber:"#E8A849",lavender:"#A996D1",wood:"#B4825A",cream:"#FAF5EB"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const MEADOW_SCENES_2=[{id:"scene_sunny_meadow_garden",title:"G\xFCne\u015Fli \xC7ay\u0131r & Kelebek Bah\xE7esi",subtitle:"B\xFCy\xFCte\xE7le minik \xE7ay\u0131r dostlar\u0131n\u0131 yak\u0131ndan incele, sonra sevgiyle do\u011Faya b\u0131rak!"},{id:"scene_twilight_firefly_garden",title:"Alacakaranl\u0131k Ate\u015Fb\xF6ce\u011Fi Bah\xE7esi",subtitle:"Ak\u015Fam serinli\u011Finde ate\u015Fb\xF6ceklerinin yumu\u015Fak \u0131\u015F\u0131klar\u0131n\u0131 izle!"}],MEADOW_BUGS_4=[{id:"bug_ladybug",tr:"U\u011Fur B\xF6ce\u011Fi",en:"Ladybug",factTr:"K\u0131rm\u0131z\u0131 kanatlar\u0131nda minik benekleri vard\u0131r ve bah\xE7edeki yapraklar\u0131 korur!",releaseTr:"U\u011Fur b\xF6ce\u011Fi kanatlar\u0131n\u0131 a\xE7\u0131p papatyalar\u0131n \xFCst\xFCne kondu!",bg:"#FCEEE9",accent:"#D96B52"},{id:"bug_blue_butterfly",tr:"Mavi Kelebek",en:"Blue Butterfly",factTr:"\u0130ki mavi kanad\u0131yla \xE7i\xE7ekten \xE7i\xE7e\u011Fe dans ederek polen ta\u015F\u0131r!",releaseTr:"Mavi kelebek g\xF6ky\xFCz\xFCne do\u011Fru s\xFCz\xFClerek \xE7i\xE7eklere selam verdi!",bg:"#EAF4FB",accent:"#5C98C8"},{id:"bug_honeybee",tr:"Bal Ar\u0131s\u0131",en:"Honeybee",factTr:"V\u0131z v\u0131z u\xE7arak \xE7i\xE7eklerden nektar toplar ve alt\u0131n rengi bal yapar!",releaseTr:"\xC7al\u0131\u015Fkan bal ar\u0131s\u0131 v\u0131z\u0131ldayarak kovan\u0131na ve yoncalara u\xE7tu!",bg:"#FDF6E2",accent:"#D99B38"},{id:"bug_firefly",tr:"Ate\u015Fb\xF6ce\u011Fi",en:"Firefly",factTr:"Ak\u015Fam olunca minik fener gibi parlay\u0131p arkada\u015Flar\u0131na yol g\xF6sterir!",releaseTr:"Ate\u015Fb\xF6ce\u011Fi y\u0131ld\u0131z gibi parlayarak alacakaranl\u0131k \xE7ay\u0131ra kar\u0131\u015Ft\u0131!",bg:"#EFEBF8",accent:"#7D6AA8"}],MEADOW_TOOLS_4=[{id:"tool_magnifying_glass",tr:"Ah\u015Fap B\xFCy\xFCte\xE7",en:"Magnifying Glass",factTr:"Canl\u0131lara dokunmadan yak\u0131ndan bakmam\u0131z\u0131 sa\u011Flayan en nazik k\xE2\u015Fif arac\u0131!",bg:"#FAF2E6"},{id:"tool_daisy_flower",tr:"Beyaz Papatya",en:"Daisy Flower",factTr:"Kelebekler ve u\u011Fur b\xF6cekleri papatyalar\u0131n sar\u0131 kalbinde dinlenmeyi sever!",bg:"#F2F9F1"},{id:"tool_clover_leaf",tr:"D\xF6rt Yaprakl\u0131 Yonca",en:"Four-Leaf Clover",factTr:"Yemye\u015Fil \xE7ay\u0131r\u0131n alt\u0131nda minik b\xF6ceklere serin g\xF6lge sunar!",bg:"#E9F5EB"},{id:"tool_meadow_jar",tr:"A\xE7\u0131k G\xF6zlem Feneri",en:"Open Meadow Lantern",factTr:"Kapa\u011F\u0131 hep a\xE7\u0131kt\u0131r; b\xF6cekler isterse i\xE7eri bakar, isterse \xF6zg\xFCrce u\xE7ar!",bg:"#F4F1FA"}];function renderMeadowSceneSvg(sceneId,uid="p70"){const f=paperFilter(`${uid}_${sceneId}`);return sceneId==="scene_twilight_firefly_garden"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Alacakaranl\u0131k Ate\u015Fb\xF6ce\u011Fi Bah\xE7esi">
  <defs>
    ${f}
    <linearGradient id="${uid}_dusksky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${C.skyDuskTop}"/>
      <stop offset="100%" stop-color="${C.skyDuskBot}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_dusksky)"/>
    <!-- Crescent Moon & Soft Stars -->
    <path d="M1045 86 A56 56 0 1 0 1110 165 A44 44 0 1 1 1045 86 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="220" cy="112" r="5" fill="#FFF8D6"/>
    <circle cx="430" cy="86" r="6" fill="#FFF8D6"/>
    <circle cx="780" cy="120" r="5" fill="#FFF8D6"/>
    <!-- Rolling Twilight Hills -->
    <path d="M0 435 Q330 355 660 430 T1280 410 L1280 720 L0 720 Z" fill="#3B6352" stroke="${C.ink}" stroke-width="6"/>
    <path d="M0 520 Q420 450 860 520 T1280 500 L1280 720 L0 720 Z" fill="#2E5142" stroke="${C.ink}" stroke-width="6"/>
    <!-- Warm Glowing Fireflies -->
    <g opacity="0.92">
      <circle cx="270" cy="340" r="22" fill="${C.yellow}" opacity="0.28"/>
      <circle cx="270" cy="340" r="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="540" cy="275" r="26" fill="${C.yellow}" opacity="0.28"/>
      <circle cx="540" cy="275" r="9" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="890" cy="315" r="24" fill="${C.yellow}" opacity="0.28"/>
      <circle cx="890" cy="315" r="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="1055" cy="405" r="20" fill="${C.yellow}" opacity="0.28"/>
      <circle cx="1055" cy="405" r="7" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
    </g>
    <!-- Night Daisies & Grass Blades -->
    <path d="M160 660 Q175 560 155 510 M195 665 Q215 575 225 535 M1080 665 Q1065 565 1090 520" fill="none" stroke="${C.meadow}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="155" cy="505" r="20" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="155" cy="505" r="8" fill="${C.yellow}"/>
    <circle cx="1090" cy="515" r="20" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="1090" cy="515" r="8" fill="${C.yellow}"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="G\xFCne\u015Fli \xC7ay\u0131r ve Kelebek Bah\xE7esi">
  <defs>
    ${f}
    <linearGradient id="${uid}_daysky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${C.skyDayTop}"/>
      <stop offset="100%" stop-color="${C.skyDayBot}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_daysky)"/>
    <!-- Gentle Sun & Fluffy Clouds -->
    <circle cx="1090" cy="118" r="56" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M170 150 Q190 105 245 112 Q278 82 325 112 Q368 112 372 150 Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M740 132 Q760 95 808 102 Q836 78 876 102 Q910 104 912 132 Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Rolling Meadow Hills -->
    <path d="M0 430 Q310 340 650 420 T1280 395 L1280 720 L0 720 Z" fill="${C.meadowLight}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M0 515 Q420 445 860 515 T1280 495 L1280 720 L0 720 Z" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Wooden Garden Fence Left -->
    <g stroke="${C.ink}" stroke-width="5" fill="#D5B28C">
      <rect x="74" y="395" width="24" height="115" rx="8"/>
      <rect x="136" y="390" width="24" height="120" rx="8"/>
      <rect x="198" y="398" width="24" height="112" rx="8"/>
      <rect x="62" y="432" width="174" height="16" rx="6"/>
    </g>
    <!-- Meadow Daisies & Butterflies -->
    <g stroke="${C.ink}" stroke-width="4.5">
      <line x1="210" y1="670" x2="210" y2="560" stroke="${C.meadowDeep}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="210" cy="548" r="24" fill="${C.paper}"/>
      <circle cx="210" cy="548" r="10" fill="${C.yellow}"/>
      <line x1="1045" y1="675" x2="1045" y2="555" stroke="${C.meadowDeep}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="1045" cy="544" r="26" fill="#FCE4EC"/>
      <circle cx="1045" cy="544" r="11" fill="${C.yellow}"/>
      <line x1="965" y1="680" x2="965" y2="590" stroke="${C.meadowDeep}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="965" cy="580" r="19" fill="${C.paper}"/>
      <circle cx="965" cy="580" r="8" fill="${C.amber}"/>
    </g>
  </g>
</svg>`}function drawBugArtwork(bugId){return bugId==="bug_ladybug"?`
      <!-- Cute Ladybug -->
      <path d="M134 106 Q118 76 100 84 M186 106 Q202 76 220 84" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="160" cy="118" r="32" fill="${C.ink}"/>
      <circle cx="149" cy="112" r="5" fill="${C.paper}"/>
      <circle cx="171" cy="112" r="5" fill="${C.paper}"/>
      <ellipse cx="160" cy="186" rx="66" ry="62" fill="${C.red}" stroke="${C.ink}" stroke-width="7"/>
      <line x1="160" y1="126" x2="160" y2="246" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="128" cy="166" r="11" fill="${C.ink}"/>
      <circle cx="192" cy="166" r="11" fill="${C.ink}"/>
      <circle cx="132" cy="208" r="10" fill="${C.ink}"/>
      <circle cx="188" cy="208" r="10" fill="${C.ink}"/>
      <circle cx="160" cy="150" r="6" fill="${C.ink}"/>`:bugId==="bug_blue_butterfly"?`
      <!-- Blue Butterfly -->
      <path d="M150 110 Q132 76 116 84 M170 110 Q188 76 204 84" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
      <ellipse cx="106" cy="144" rx="54" ry="44" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="214" cy="144" rx="54" ry="44" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="118" cy="206" rx="40" ry="34" fill="#9BC8E8" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="202" cy="206" rx="40" ry="34" fill="#9BC8E8" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="96" cy="140" r="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="224" cy="140" r="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
      <rect x="148" y="106" width="24" height="122" rx="12" fill="${C.ink}"/>
      <circle cx="155" cy="122" r="3.5" fill="${C.paper}"/>
      <circle cx="165" cy="122" r="3.5" fill="${C.paper}"/>`:bugId==="bug_honeybee"?`
      <!-- Friendly Honeybee -->
      <ellipse cx="136" cy="112" rx="34" ry="26" fill="#E6F4FC" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="184" cy="112" rx="34" ry="26" fill="#E6F4FC" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="162" cy="176" rx="70" ry="50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="7"/>
      <path d="M136 128 L136 224 M168 126 L168 226 M198 134 L198 218" stroke="${C.ink}" stroke-width="13"/>
      <circle cx="108" cy="166" r="5.5" fill="${C.ink}"/>
      <path d="M98 184 Q112 195 124 184" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M104 134 Q90 108 78 114" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>`:`
    <!-- Glowing Firefly -->
    <circle cx="198" cy="196" r="46" fill="${C.yellow}" opacity="0.34"/>
    <ellipse cx="144" cy="116" rx="34" ry="22" fill="#E6ECF8" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="182" cy="116" rx="34" ry="22" fill="#E6ECF8" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="156" cy="176" rx="56" ry="38" fill="#5F5A82" stroke="${C.ink}" stroke-width="6.5"/>
    <ellipse cx="196" cy="190" rx="28" ry="24" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5.5"/>
    <circle cx="110" cy="160" r="24" fill="#464166" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="103" cy="155" r="4.5" fill="${C.paper}"/>
    <path d="M100 168 Q110 176 120 168" fill="none" stroke="${C.paper}" stroke-width="3.5" stroke-linecap="round"/>`}function renderMeadowBugSvg(bugId,uid="p70b"){const item=MEADOW_BUGS_4.find(b=>b.id===bugId)||MEADOW_BUGS_4[0],f=paperFilter(`${uid}_${item.id}`);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${drawBugArtwork(item.id)}
  </g>
</svg>`}function renderMeadowToolSvg(toolId,uid="p70t"){const item=MEADOW_TOOLS_4.find(t=>t.id===toolId)||MEADOW_TOOLS_4[0],f=paperFilter(`${uid}_${item.id}`);let art="";return item.id==="tool_magnifying_glass"?art=`
      <line x1="196" y1="196" x2="254" y2="254" stroke="${C.wood}" stroke-width="26" stroke-linecap="round"/>
      <line x1="196" y1="196" x2="254" y2="254" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="142" cy="142" r="74" fill="#E3F4FA" stroke="${C.wood}" stroke-width="18"/>
      <circle cx="142" cy="142" r="82" fill="none" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="142" cy="142" r="64" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M106 116 Q120 96 146 96" fill="none" stroke="${C.paper}" stroke-width="9" stroke-linecap="round"/>`:item.id==="tool_daisy_flower"?art=`
      <line x1="160" y1="184" x2="160" y2="268" stroke="${C.meadowDeep}" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="160" cy="96" rx="22" ry="38" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="160" cy="204" rx="22" ry="38" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="106" cy="150" rx="38" ry="22" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="214" cy="150" rx="38" ry="22" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="150" r="32" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`:item.id==="tool_clover_leaf"?art=`
      <path d="M160 176 Q160 236 138 268" fill="none" stroke="${C.meadowDeep}" stroke-width="11" stroke-linecap="round"/>
      <circle cx="132" cy="124" r="34" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="188" cy="124" r="34" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="132" cy="176" r="34" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="188" cy="176" r="34" fill="${C.meadow}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="150" r="14" fill="${C.meadowDeep}"/>`:art=`
      <path d="M116 96 Q160 56 204 96" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <rect x="96" y="102" width="128" height="156" rx="30" fill="#E8F4FA" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="108" y="88" width="104" height="22" rx="10" fill="${C.wood}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="145" cy="172" r="18" fill="${C.yellow}" opacity="0.5"/>
      <circle cx="145" cy="172" r="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
      <circle cx="182" cy="144" r="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function renderMagnifierObservationSvg(bugId,isReleased=!1,uid="obs70"){const f=paperFilter(`${uid}_obs`),bugTransform=isReleased?"translate(54, -46) scale(0.62)":"translate(34, 30) scale(0.72)";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="B\xFCy\xFCte\xE7le Do\u011Fa G\xF6zlemi">
  <defs>${f}</defs>
  <g filter="url(#${uid}_obs_paper)">
    <!-- Handle -->
    <line x1="212" y1="212" x2="282" y2="282" stroke="${C.wood}" stroke-width="28" stroke-linecap="round"/>
    <line x1="212" y1="212" x2="282" y2="282" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
    <!-- Lens Backdrop -->
    <circle cx="146" cy="146" r="106" fill="${isReleased?"#EEF8EC":"#FFFDF8"}" stroke="${C.wood}" stroke-width="18"/>
    <circle cx="146" cy="146" r="115" fill="none" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="146" cy="146" r="97" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Bug inside lens or fluttering free -->
    <g transform="${bugTransform}">
      ${drawBugArtwork(bugId)}
    </g>
    ${isReleased?`<path d="M88 186 Q130 144 184 116" fill="none" stroke="${C.meadowDeep}" stroke-width="5" stroke-dasharray="8 8" stroke-linecap="round"/>`:'<path d="M84 102 Q104 78 134 74" fill="none" stroke="#CFE9F8" stroke-width="9" stroke-linecap="round"/>'}
  </g>
</svg>`}function playMeadowCue(kind="observe"){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;(kind==="release"?[523.25,659.25,783.99,1046.5]:kind==="twilight"?[440,554.37,659.25]:[587.33,739.99,880]).forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="triangle",osc.frequency.setValueAtTime(freq,now+i*.085),gain.gain.setValueAtTime(.001,now+i*.085),gain.gain.linearRampToValueAtTime(.11,now+i*.085+.02),gain.gain.exponentialRampToValueAtTime(.001,now+i*.085+.32),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+i*.085),osc.stop(now+i*.085+.34)})}catch{}}const PACK70_MEADOW_BUTTERFLY={id:"70-cayir-bocekleri-ve-kelebek-bahcesi-v2",title:"\xC7ay\u0131r B\xF6cekleri & Kelebek G\xF6zlem Bah\xE7esi UI Seti v2",scenes:MEADOW_SCENES_2,bugs:MEADOW_BUGS_4,tools:MEADOW_TOOLS_4};typeof window<"u"&&(window.BDS_PACK70={MEADOW_SCENES_2,MEADOW_BUGS_4,MEADOW_TOOLS_4,renderMeadowSceneSvg,renderMeadowBugSvg,renderMeadowToolSvg,renderMagnifierObservationSvg,playMeadowCue,PACK70_MEADOW_BUTTERFLY})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},C={ink:"#3D322C",paper:"#FFFDF8",skyTop:"#CBE8F8",skyBot:"#FFF8EB",grass:"#88BC7D",grassDeep:"#568E5B",track:"#E5A37B",gold:"#F2C95D",amber:"#E59A3B",coral:"#D96B52",blue:"#5B98C8",lavender:"#9B86C4"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const SPORTS_SCENES_2=[{id:"scene_sunny_sports_field",title:"G\xFCne\u015Fli \xC7imen Spor Alan\u0131",subtitle:"Bir hareket se\xE7, 10 saniyelik sakin sayac\u0131 ba\u015Flat ve bedeninle oyna!"},{id:"scene_friendship_podium",title:"Dostluk K\xFCrs\xFCs\xFC & Madalya \u015Eenli\u011Fi",subtitle:"Hareket eden herkes kazan\u0131r! Dostluk Kupas\u0131 ve G\xF6kku\u015Fa\u011F\u0131 Madalyas\u0131 senin!"}],SPORTS_MOVES_4=[{id:"move_frog_jump",tr:"Kurba\u011Fa Z\u0131play\u0131\u015F\u0131",en:"Frog Jump",promptTr:"Dizlerini b\xFCk, ellerini yere yakla\u015Ft\u0131r ve ne\u015Feli bir kurba\u011Fa gibi z\u0131pla!",cheerTr:"Harika z\u0131plad\u0131n! Bacaklar\u0131n t\u0131pk\u0131 g\xF6l kenar\u0131ndaki kurba\u011Fa gibi g\xFC\xE7l\xFC!",bg:"#EDF7EC",accent:"#4F8F5B"},{id:"move_tree_balance",tr:"A\u011Fa\xE7 Duru\u015Fu Dengesi",en:"Tree Balance",promptTr:"Tek aya\u011F\u0131n\u0131n \xFCst\xFCnde dur, kollar\u0131n\u0131 g\xF6ky\xFCz\xFCne a\xE7 ve sakin bir a\u011Fa\xE7 ol!",cheerTr:"M\xFCthi\u015F denge! Dallar\u0131 r\xFCzg\xE2rda g\xFCl\xFCmseyen bir a\u011Fa\xE7 gibi durdun!",bg:"#EEF5FB",accent:"#4E89B8"},{id:"move_rainbow_stretch",tr:"G\xF6kku\u015Fa\u011F\u0131 Esnemesi",en:"Rainbow Stretch",promptTr:"Kollar\u0131n\u0131 ba\u015F\u0131n\u0131n \xFCst\xFCnden sa\u011Fa ve sola g\xF6kku\u015Fa\u011F\u0131 gibi uzat\u0131p esne!",cheerTr:"\xC7ok g\xFCzel esnedin! Omuzlar\u0131n ve s\u0131rt\u0131n g\xF6kku\u015Fa\u011F\u0131 gibi ferahlad\u0131!",bg:"#FDF4E6",accent:"#D98A3C"},{id:"move_circle_jog",tr:"\xC7ember Ko\u015Fusu",en:"Circle Jog",promptTr:"Oldu\u011Fun yerde minik ad\u0131mlarla ne\u015Feli bir daire \xE7izerek ko\u015F!",cheerTr:"S\xFCper tempo! Kalbin sevin\xE7le att\u0131 ve harika \u0131s\u0131nd\u0131n!",bg:"#FCEEEB",accent:"#CF6852"}],SPORTS_REWARDS_4=[{id:"reward_friendship_cup",tr:"Dostluk Kupas\u0131",en:"Friendship Cup",factTr:"Birlikte g\xFCl\xFCmseyerek hareket eden t\xFCm minik sporcular\u0131n ortak kupas\u0131!",bg:"#FDF6E2"},{id:"reward_rainbow_medal",tr:"G\xF6kku\u015Fa\u011F\u0131 Madalyas\u0131",en:"Rainbow Medal",factTr:"Her 10 saniyelik hareketi tamamlad\u0131\u011F\u0131nda parlayan reng\xE2renk madalya!",bg:"#F4EFFA"},{id:"equip_pastel_hoop",tr:"Pastel Oyun \xC7emberi",en:"Play Hoop",factTr:"\u0130\xE7ine z\u0131play\u0131p \xE7evresinde d\xF6nebilece\u011Fin ne\u015Feli oyun \xE7emberi!",bg:"#FCEEEB"},{id:"equip_water_bottle",tr:"Su Mataras\u0131",en:"Water Bottle",factTr:"Hareketten sonra birka\xE7 yudum temiz su i\xE7mek bedenimizi tazeler!",bg:"#EAF5FA"}];function renderSportsSceneSvg(sceneId,uid="p71"){const f=paperFilter(`${uid}_${sceneId}`);return sceneId==="scene_friendship_podium"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Dostluk K\xFCrs\xFCs\xFC ve Madalya \u015Eenli\u011Fi">
  <defs>
    ${f}
    <linearGradient id="${uid}_podsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D3ECF9"/>
      <stop offset="100%" stop-color="#FFF7E8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_podsky)"/>
    <!-- Pastel Rainbow Arch -->
    <path d="M210 470 A430 340 0 0 1 1070 470" fill="none" stroke="${C.coral}" stroke-width="26" opacity="0.72"/>
    <path d="M240 470 A400 310 0 0 1 1040 470" fill="none" stroke="${C.gold}" stroke-width="26" opacity="0.78"/>
    <path d="M270 470 A370 280 0 0 1 1010 470" fill="none" stroke="${C.grass}" stroke-width="26" opacity="0.75"/>
    <path d="M300 470 A340 250 0 0 1 980 470" fill="none" stroke="${C.blue}" stroke-width="26" opacity="0.72"/>
    <!-- Lawn -->
    <rect x="0" y="470" width="1280" height="250" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Equal Height Warm Friendship Podium -->
    <rect x="360" y="455" width="180" height="175" rx="18" fill="#F8E7C8" stroke="${C.ink}" stroke-width="6"/>
    <rect x="550" y="425" width="180" height="205" rx="18" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="740" y="455" width="180" height="175" rx="18" fill="#DDEFF8" stroke="${C.ink}" stroke-width="6"/>
    <!-- Stars on Podium -->
    <circle cx="450" cy="535" r="24" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="640" cy="515" r="28" fill="${C.paper}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="830" cy="535" r="24" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Pennant Garland -->
    <path d="M60 95 Q640 185 1220 95" fill="none" stroke="${C.ink}" stroke-width="5"/>
    <polygon points="220,122 252,182 284,132" fill="${C.coral}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="480,150 512,210 544,154" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="736,154 768,210 800,150" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="996,132 1028,182 1060,122" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="G\xFCne\u015Fli \xC7imen Spor Alan\u0131">
  <defs>
    ${f}
    <linearGradient id="${uid}_spsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${C.skyTop}"/>
      <stop offset="100%" stop-color="${C.skyBot}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_spsky)"/>
    <!-- Cheerful Sun -->
    <circle cx="1090" cy="116" r="56" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Festival Bunting -->
    <path d="M40 120 Q420 205 840 115" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
    <polygon points="150,148 182,202 214,160" fill="${C.coral}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="340,174 372,228 404,178" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="540,164 572,218 604,156" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <!-- Green Meadow & Running Track -->
    <path d="M0 420 Q360 365 720 415 T1280 400 L1280 720 L0 720 Z" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="640" cy="595" rx="520" ry="96" fill="${C.track}" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="640" cy="595" rx="400" ry="56" fill="${C.grass}" stroke="${C.paper}" stroke-width="5" stroke-dasharray="18 14"/>
    <!-- Soft Cones -->
    <polygon points="165,570 192,510 219,570" fill="${C.amber}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="1060,570 1087,510 1114,570" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
  </g>
</svg>`}function renderSportsMoveSvg(moveId,uid="p71m"){const item=SPORTS_MOVES_4.find(m=>m.id===moveId)||SPORTS_MOVES_4[0],f=paperFilter(`${uid}_${item.id}`);let art="";return item.id==="move_frog_jump"?art=`
      <!-- Joyful Jumping Frog -->
      <path d="M74 246 Q160 220 246 246" fill="none" stroke="${C.grassDeep}" stroke-width="6" stroke-dasharray="8 8" stroke-linecap="round"/>
      <ellipse cx="160" cy="176" rx="64" ry="48" fill="${C.grass}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="132" cy="124" r="22" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="188" cy="124" r="22" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="132" cy="122" r="8" fill="${C.ink}"/><circle cx="188" cy="122" r="8" fill="${C.ink}"/>
      <path d="M134 166 Q160 184 186 166" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M102 192 Q76 220 96 238 M218 192 Q244 220 224 238" fill="none" stroke="${C.grassDeep}" stroke-width="14" stroke-linecap="round"/>`:item.id==="move_tree_balance"?art=`
      <!-- Calm Tree Pose Silhouette & Canopy -->
      <circle cx="160" cy="98" r="46" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="122" cy="118" r="30" fill="#9ECA92" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="198" cy="118" r="30" fill="#9ECA92" stroke="${C.ink}" stroke-width="5.5"/>
      <line x1="160" y1="142" x2="160" y2="256" stroke="#9F6F49" stroke-width="18" stroke-linecap="round"/>
      <path d="M160 176 L116 142 M160 176 L204 142" stroke="#9F6F49" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="160" cy="260" rx="54" ry="12" fill="${C.grassDeep}" opacity="0.35"/>`:item.id==="move_rainbow_stretch"?art=`
      <!-- Rainbow Stretch Arc -->
      <path d="M74 224 A86 86 0 0 1 246 224" fill="none" stroke="${C.coral}" stroke-width="20" stroke-linecap="round"/>
      <path d="M96 224 A64 64 0 0 1 224 224" fill="none" stroke="${C.gold}" stroke-width="20" stroke-linecap="round"/>
      <path d="M118 224 A42 42 0 0 1 202 224" fill="none" stroke="${C.blue}" stroke-width="20" stroke-linecap="round"/>
      <circle cx="80" cy="230" r="24" fill="${C.paper}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="240" cy="230" r="24" fill="${C.paper}" stroke="${C.ink}" stroke-width="5"/>`:art=`
      <!-- Circle Jogging Shoes & Dotted Loop -->
      <ellipse cx="160" cy="164" rx="84" ry="62" fill="none" stroke="${C.coral}" stroke-width="8" stroke-dasharray="14 12"/>
      <path d="M110 156 L154 156 L166 178 C172 188 164 198 150 198 L104 198 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M174 120 L218 120 L230 142 C236 152 228 162 214 162 L168 162 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="122" cy="176" r="6" fill="${C.paper}"/><circle cx="186" cy="140" r="6" fill="${C.paper}"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function renderSportsRewardSvg(rewardId,uid="p71r"){const item=SPORTS_REWARDS_4.find(r=>r.id===rewardId)||SPORTS_REWARDS_4[0],f=paperFilter(`${uid}_${item.id}`);let art="";return item.id==="reward_friendship_cup"?art=`
      <path d="M98 106 C64 106 64 166 106 168 M222 106 C256 106 256 166 214 168" fill="none" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
      <path d="M102 88 L218 88 L204 182 C198 206 122 206 116 182 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <rect x="146" y="198" width="28" height="36" fill="${C.amber}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="108" y="232" width="104" height="28" rx="10" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
      <polygon points="160,114 168,132 188,134 173,147 177,166 160,156 143,166 147,147 132,134 152,132" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>`:item.id==="reward_rainbow_medal"?art=`
      <polygon points="116,66 160,156 132,162 88,72" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="204,66 160,156 188,162 232,72" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <circle cx="160" cy="196" r="56" fill="${C.gold}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="160" cy="196" r="38" fill="${C.paper}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M138 204 A22 22 0 0 1 182 204" fill="none" stroke="${C.coral}" stroke-width="8" stroke-linecap="round"/>
      <path d="M146 204 A14 14 0 0 1 174 204" fill="none" stroke="${C.blue}" stroke-width="7" stroke-linecap="round"/>`:item.id==="equip_pastel_hoop"?art=`
      <circle cx="160" cy="160" r="82" fill="none" stroke="${C.coral}" stroke-width="26"/>
      <circle cx="160" cy="160" r="95" fill="none" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="160" r="69" fill="none" stroke="${C.ink}" stroke-width="6"/>
      <path d="M110 92 L126 108 M210 92 L194 108 M110 228 L126 212 M210 228 L194 212" stroke="${C.gold}" stroke-width="10" stroke-linecap="round"/>`:art=`
      <rect x="134" y="64" width="52" height="28" rx="10" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="108" y="94" width="104" height="162" rx="30" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="116" y="138" width="88" height="44" rx="12" fill="${C.paper}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 148 C170 162 170 172 160 174 C150 172 150 162 160 148 Z" fill="${C.blue}"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function playSportsCue(kind="start"){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;(kind==="celebrate"?[523.25,659.25,783.99,1046.5,1318.5]:kind==="tick"?[660]:[440,587.33]).forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine",osc.frequency.setValueAtTime(freq,now+i*.08),gain.gain.setValueAtTime(.001,now+i*.08),gain.gain.linearRampToValueAtTime(kind==="tick"?.07:.13,now+i*.08+.015),gain.gain.exponentialRampToValueAtTime(.001,now+i*.08+(kind==="tick"?.12:.28)),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+i*.08),osc.stop(now+i*.08+.3)})}catch{}}const PACK71_SUNNY_SPORTS={id:"71-gunesli-spor-ve-hareket-olimpiyatlari-v2",title:"G\xFCne\u015Fli Spor & Hareket Olimpiyatlar\u0131 UI Seti v2",scenes:SPORTS_SCENES_2,moves:SPORTS_MOVES_4,rewards:SPORTS_REWARDS_4};typeof window<"u"&&(window.BDS_PACK71={SPORTS_SCENES_2,SPORTS_MOVES_4,SPORTS_REWARDS_4,renderSportsSceneSvg,renderSportsMoveSvg,renderSportsRewardSvg,playSportsCue,PACK71_SUNNY_SPORTS})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},C={ink:"#3D322C",paper:"#FFFDF8",wood:"#C7966B",woodDeep:"#9E6E46",cream:"#FAF4E8",coral:"#D96B52",gold:"#F2CC6B",sage:"#7FB288",sky:"#7AB0D8",lavender:"#A08BC7",cloud:"#FFFDF8"};function paperFilter(id){return`<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`}const TOYCASTLE_SCENES_2=[{id:"scene_wooden_toyshop",title:"S\u0131cak Ah\u015Fap Oyuncak\xE7\u0131 D\xFCkk\xE2n\u0131",subtitle:"4 ah\u015Fap blo\u011Fu \xFCst \xFCste diz, uykulu oyuncaklar\u0131 d\xFCzenli rafa yerle\u015Ftir!"},{id:"scene_cloud_fairy_castle",title:"Bulutlu Masal \u015Eatosu & Dost Ejderha",subtitle:"K\xF6p\xFCk \xFCfleyen dost ejderhaya dokun ve bulutlar\u0131n \xFCst\xFCnde \u015Fatonu y\xFCkselt!"}],CASTLE_BLOCKS_4=[{id:"castle_block_arch",step:1,tr:"1. Temel Kemer Blo\u011Fu",en:"Castle Arch Block",cheerTr:"Sa\u011Flam ah\u015Fap kemer \u015Fatonun kap\u0131s\u0131n\u0131 olu\u015Fturdu!",bg:"#FAF2E6",color:"#D9A77A"},{id:"castle_block_tower",step:2,tr:"2. Orta Kule Blo\u011Fu",en:"Middle Tower Block",cheerTr:"Pastel mavi kule blo\u011Fu tam ortaya dengeli yerle\u015Fti!",bg:"#ECF5FB",color:"#88B9DC"},{id:"castle_block_starwall",step:3,tr:"3. Y\u0131ld\u0131zl\u0131 Duvar Blo\u011Fu",en:"Star Wall Block",cheerTr:"Alt\u0131n y\u0131ld\u0131zl\u0131 duvar \u015Fatoyu iyice y\xFCkseltti!",bg:"#F4EFFA",color:"#B5A1D6"},{id:"castle_block_roof",step:4,tr:"4. \u015Eato \xC7at\u0131s\u0131 & Bayrak",en:"Castle Roof & Flag",cheerTr:"K\u0131rm\u0131z\u0131 \xE7at\u0131 ve masal bayra\u011F\u0131yla ah\u015Fap \u015Fato tamamland\u0131!",bg:"#FCEEE9",color:"#D96B52"}],SHOP_TOYS_4=[{id:"toy_bubble_dragon",tr:"K\xF6p\xFCk \xDCfleyen Ejderha",en:"Bubble Dragon",factTr:"Ate\u015F yerine reng\xE2renk sabun baloncuklar\u0131 \xFCfleyen en yumu\u015Fak dost ejderha!",bg:"#EDF7EE"},{id:"toy_wooden_train",tr:"Tahta Lokomotif",en:"Wooden Train",factTr:"\xC7uf \xE7uf diye masada dola\u015F\u0131p oyun bitince raf\u0131na park eden tahta tren!",bg:"#FCEEE9"},{id:"toy_plush_bear",tr:"Uykulu Pelu\u015F Ay\u0131",en:"Sleepy Teddy",factTr:"Yumu\u015Fac\u0131k kulaklar\u0131yla uyku raf\u0131nda arkada\u015Flar\u0131n\u0131 bekleyen pelu\u015F ay\u0131!",bg:"#FAF2E6"},{id:"toy_spinning_top",tr:"Renkli Topa\xE7",en:"Spinning Top",factTr:"D\xF6nd\xFCk\xE7e g\xF6kku\u015Fa\u011F\u0131 \xE7izgileri \xE7\u0131karan ne\u015Feli ah\u015Fap topa\xE7!",bg:"#EEF5FB"}];function renderToyCastleSceneSvg(sceneId,uid="p72"){const f=paperFilter(`${uid}_${sceneId}`);return sceneId==="scene_cloud_fairy_castle"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Bulutlu Masal \u015Eatosu">
  <defs>
    ${f}
    <linearGradient id="${uid}_csky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#C8DCF5"/>
      <stop offset="55%" stop-color="#E6E1F6"/>
      <stop offset="100%" stop-color="#FDF4E8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_csky)"/>
    <!-- Pastel Sky Rainbow & Stars -->
    <path d="M180 430 A460 320 0 0 1 1100 430" fill="none" stroke="${C.gold}" stroke-width="22" opacity="0.5"/>
    <path d="M210 430 A430 295 0 0 1 1070 430" fill="none" stroke="${C.sky}" stroke-width="22" opacity="0.45"/>
    <circle cx="240" cy="128" r="7" fill="${C.gold}" stroke="${C.ink}" stroke-width="2.5"/>
    <circle cx="1040" cy="112" r="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="2.5"/>
    <!-- Fluffy Cloud Kingdom Base -->
    <path d="M-20 560 Q110 465 245 520 Q365 440 520 505 Q645 450 785 510 Q940 440 1075 515 Q1200 470 1300 545 L1300 720 L-20 720 Z" fill="${C.cloud}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Distant Pastel Spires Left & Right -->
    <rect x="135" y="340" width="76" height="175" rx="12" fill="#E8E1F4" stroke="${C.ink}" stroke-width="5"/>
    <polygon points="124,340 173,262 222,340" fill="${C.lavender}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="1065" y="348" width="76" height="168" rx="12" fill="#E2F0FA" stroke="${C.ink}" stroke-width="5"/>
    <polygon points="1054,348 1103,270 1152,348" fill="${C.sky}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="S\u0131cak Ah\u015Fap Oyuncak\xE7\u0131 D\xFCkk\xE2n\u0131">
  <defs>
    ${f}
    <linearGradient id="${uid}_shopwall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FAF0DC"/>
      <stop offset="100%" stop-color="#EFD9B8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_shopwall)"/>
    <!-- Striped Awning Top -->
    <path d="M0 0 L1280 0 L1280 76 Q1200 104 1120 76 Q1040 104 960 76 Q880 104 800 76 Q720 104 640 76 Q560 104 480 76 Q400 104 320 76 Q240 104 160 76 Q80 104 0 76 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5"/>
    <!-- Left Wooden Toy Shelves -->
    <rect x="78" y="168" width="290" height="22" rx="8" fill="${C.wood}" stroke="${C.ink}" stroke-width="5"/>
    <rect x="78" y="302" width="290" height="22" rx="8" fill="${C.wood}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Right Sunny Shop Window -->
    <rect x="910" y="148" width="292" height="230" rx="26" fill="#D5EDF8" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="1120" cy="204" r="32" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>
    <line x1="1056" y1="148" x2="1056" y2="378" stroke="${C.woodDeep}" stroke-width="10"/>
    <line x1="910" y1="263" x2="1202" y2="263" stroke="${C.woodDeep}" stroke-width="10"/>
    <!-- Play Table Surface -->
    <rect x="0" y="495" width="1280" height="225" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="190" y="535" width="900" height="145" rx="28" fill="#F8EBD6" stroke="${C.ink}" stroke-width="5" stroke-dasharray="14 10"/>
  </g>
</svg>`}function renderCastleBlockSvg(blockId,uid="p72b"){const item=CASTLE_BLOCKS_4.find(b=>b.id===blockId)||CASTLE_BLOCKS_4[0],f=paperFilter(`${uid}_${item.id}`);let art="";return item.id==="castle_block_arch"?art=`
      <rect x="64" y="114" width="192" height="132" rx="18" fill="${item.color}" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M120 246 L120 176 A40 40 0 0 1 200 176 L200 246 Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="6"/>`:item.id==="castle_block_tower"?art=`
      <rect x="86" y="96" width="148" height="150" rx="18" fill="${item.color}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="136" y="138" width="48" height="62" rx="24" fill="${C.gold}" stroke="${C.ink}" stroke-width="5.5"/>`:item.id==="castle_block_starwall"?art=`
      <rect x="74" y="112" width="172" height="126" rx="18" fill="${item.color}" stroke="${C.ink}" stroke-width="6.5"/>
      <polygon points="160,136 170,158 194,160 176,176 181,200 160,188 139,200 144,176 126,160 150,158" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>`:art=`
      <line x1="160" y1="62" x2="160" y2="122" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <polygon points="160,66 218,84 160,102" fill="${C.gold}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="74,234 160,110 246,234" fill="${item.color}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function renderShopToySvg(toyId,uid="p72t"){const item=SHOP_TOYS_4.find(t=>t.id===toyId)||SHOP_TOYS_4[0],f=paperFilter(`${uid}_${item.id}`);let art="";return item.id==="toy_bubble_dragon"?art=`
      <!-- Cute Friendly Green Bubble Dragon -->
      <ellipse cx="144" cy="196" rx="56" ry="44" fill="${C.sage}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="148" cy="204" rx="32" ry="26" fill="${C.gold}"/>
      <circle cx="132" cy="134" r="38" fill="${C.sage}" stroke="${C.ink}" stroke-width="6.5"/>
      <polygon points="108,100 120,76 134,98" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="144" cy="126" r="5.5" fill="${C.ink}"/>
      <path d="M132 146 Q146 156 160 146" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Pastel Soap Bubbles -->
      <circle cx="204" cy="136" r="15" fill="#DFF2FC" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="236" cy="104" r="22" fill="#F6E6F9" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="230" cy="96" r="5" fill="${C.paper}"/>`:item.id==="toy_wooden_train"?art=`
      <rect x="78" y="130" width="164" height="78" rx="18" fill="${C.coral}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="164" y="88" width="70" height="54" rx="12" fill="${C.sky}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="96" y="96" width="28" height="38" rx="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="114" cy="218" r="24" fill="${C.woodDeep}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="204" cy="218" r="24" fill="${C.woodDeep}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="114" cy="218" r="8" fill="${C.gold}"/><circle cx="204" cy="218" r="8" fill="${C.gold}"/>`:item.id==="toy_plush_bear"?art=`
      <circle cx="114" cy="96" r="24" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="206" cy="96" r="24" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="132" r="50" fill="${C.wood}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="160" cy="214" rx="54" ry="44" fill="${C.wood}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="160" cy="144" rx="22" ry="16" fill="#F6E5CE"/>
      <circle cx="144" cy="124" r="5" fill="${C.ink}"/><circle cx="176" cy="124" r="5" fill="${C.ink}"/>
      <circle cx="160" cy="138" r="6" fill="${C.ink}"/>`:art=`
      <rect x="150" y="68" width="20" height="44" rx="8" fill="${C.wood}" stroke="${C.ink}" stroke-width="5.5"/>
      <polygon points="82,148 238,148 160,256" fill="${C.sky}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <ellipse cx="160" cy="148" rx="78" ry="26" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/>
      <line x1="112" y1="188" x2="208" y2="188" stroke="${C.coral}" stroke-width="12" stroke-linecap="round"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`}function renderCastleBlockTowerSvg(stackedCount=0,bubbleCount=0,uid="tw72"){const f=paperFilter(`${uid}_tower`),clamped=Math.max(0,Math.min(4,stackedCount)),bubbles=Math.min(5,bubbleCount);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 320" role="img" aria-label="Ah\u015Fap Blok \u015Eato Kulesi">
  <defs>${f}</defs>
  <g filter="url(#${uid}_tower_paper)">
    <!-- Soft Play Mat Base -->
    <ellipse cx="180" cy="292" rx="132" ry="18" fill="#E6D2B5" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Block 1: Arch Base -->
    ${clamped>=1?`<rect x="92" y="218" width="176" height="72" rx="14" fill="#D9A77A" stroke="${C.ink}" stroke-width="6"/>
           <path d="M148 290 L148 250 A32 32 0 0 1 212 250 L212 290 Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="5"/>`:`<rect x="92" y="218" width="176" height="72" rx="14" fill="none" stroke="${C.ink}" stroke-width="4" stroke-dasharray="10 8" opacity="0.35"/>`}
    <!-- Block 2: Middle Tower -->
    ${clamped>=2?`<rect x="114" y="156" width="132" height="62" rx="12" fill="#88B9DC" stroke="${C.ink}" stroke-width="6"/>
           <rect x="164" y="172" width="32" height="32" rx="16" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>`:""}
    <!-- Block 3: Star Wall -->
    ${clamped>=3?`<rect x="128" y="102" width="104" height="54" rx="12" fill="#B5A1D6" stroke="${C.ink}" stroke-width="6"/>
           <polygon points="180,112 186,125 200,126 189,135 192,148 180,141 168,148 171,135 160,126 174,125" fill="${C.gold}" stroke="${C.ink}" stroke-width="3.5"/>`:""}
    <!-- Block 4: Castle Roof & Waving Flag -->
    ${clamped>=4?`<line x1="180" y1="22" x2="180" y2="58" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
           <polygon points="180,24 226,38 180,52" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
           <polygon points="116,102 180,44 244,102" fill="${C.coral}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>`:""}
    <!-- Floating Dragon Bubbles -->
    ${bubbles>=1?`<circle cx="62" cy="176" r="14" fill="#DFF2FC" stroke="${C.ink}" stroke-width="3.5" opacity="0.9"/>`:""}
    ${bubbles>=2?`<circle cx="304" cy="144" r="18" fill="#F6E6F9" stroke="${C.ink}" stroke-width="3.5" opacity="0.9"/>`:""}
    ${bubbles>=3?`<circle cx="76" cy="96" r="16" fill="#FEF5D6" stroke="${C.ink}" stroke-width="3.5" opacity="0.9"/>`:""}
    ${bubbles>=4?`<circle cx="292" cy="76" r="14" fill="#E3F7EC" stroke="${C.ink}" stroke-width="3.5" opacity="0.9"/>`:""}
    ${bubbles>=5?`<circle cx="118" cy="54" r="12" fill="#DFF2FC" stroke="${C.ink}" stroke-width="3.5" opacity="0.9"/>`:""}
  </g>
</svg>`}function renderFamilyStarJarSvg(totalStars=0,siblingCount=1,uid="jar72"){const f=paperFilter(`${uid}_jar`),starPositions=[[124,248,"#F2CC6B"],[164,254,"#E89B5B"],[200,244,"#88B9DC"],[142,224,"#D96B52"],[182,222,"#F2CC6B"],[120,202,"#A08BC7"],[160,198,"#81B87A"],[198,196,"#F2CC6B"],[138,174,"#88B9DC"],[178,172,"#E89B5B"],[158,148,"#F2CC6B"],[126,146,"#D96B52"],[192,144,"#A08BC7"],[158,122,"#F2CC6B"]],visibleStars=Math.min(starPositions.length,Math.max(1,Math.ceil(totalStars/2))),starMarkup=starPositions.slice(0,visibleStars).map(([cx,cy,color])=>`<polygon points="${cx},${cy-13} ${cx+4},${cy-4} ${cx+13},${cy-3} ${cx+6},${cy+4} ${cx+8},${cy+13} ${cx},${cy+8} ${cx-8},${cy+13} ${cx-6},${cy+4} ${cx-13},${cy-3} ${cx-4},${cy-4}" fill="${color}" stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round"/>`).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="Aile Ortak Y\u0131ld\u0131z Kavanozu">
  <defs>${f}</defs>
  <g filter="url(#${uid}_jar_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="#FFF9EE" stroke="${C.ink}" stroke-width="6"/>
    <!-- Warm Jar Lid -->
    <rect x="104" y="54" width="112" height="28" rx="10" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="116" y="78" width="88" height="16" rx="6" fill="${C.gold}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Glass Jar Body -->
    <rect x="86" y="92" width="148" height="184" rx="38" fill="#EFF7FB" stroke="${C.ink}" stroke-width="6.5"/>
    <!-- Accumulated Stars -->
    ${starMarkup}
    <!-- Soft Glass Shine -->
    <path d="M106 124 L106 236" stroke="${C.paper}" stroke-width="8" stroke-linecap="round" opacity="0.75"/>
    <!-- Sibling Heart Tag -->
    <rect x="218" y="218" width="66" height="44" rx="14" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <text x="251" y="246" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="${C.paper}">${siblingCount}\u2665</text>
  </g>
</svg>`}function playToyCastleCue(kind="stack"){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;(kind==="fanfare"?[523.25,659.25,783.99,1046.5]:kind==="bubble"?[740,987.77,1174.66]:kind==="tidy"?[440,554.37,659.25]:[392,523.25]).forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=kind==="bubble"?"sine":"triangle",osc.frequency.setValueAtTime(freq,now+i*.08),gain.gain.setValueAtTime(.001,now+i*.08),gain.gain.linearRampToValueAtTime(.12,now+i*.08+.02),gain.gain.exponentialRampToValueAtTime(.001,now+i*.08+.28),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+i*.08),osc.stop(now+i*.08+.3)})}catch{}}const PACK72_TOYSHOP_CASTLE_STARJAR={id:"72-oyuncakci-sato-ve-aile-kavanozu-v2",title:"Oyuncak\xE7\u0131 D\xFCkk\xE2n\u0131, Bulutlu Masal \u015Eatosu & Aile Ortak Y\u0131ld\u0131z Kavanozu UI Seti v2",scenes:TOYCASTLE_SCENES_2,blocks:CASTLE_BLOCKS_4,toys:SHOP_TOYS_4};typeof window<"u"&&(window.BDS_PACK72={TOYCASTLE_SCENES_2,CASTLE_BLOCKS_4,SHOP_TOYS_4,renderToyCastleSceneSvg,renderCastleBlockSvg,renderShopToySvg,renderCastleBlockTowerSvg,renderFamilyStarJarSvg,playToyCastleCue,PACK72_TOYSHOP_CASTLE_STARJAR})})();
