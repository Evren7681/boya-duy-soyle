(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},INK="#3D322C";function paperFilter(id){return`
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed="17" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.17  0 0 0 0.045 0" in="noise" result="grain"/>
      <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
    </filter>`}const PAINT_TOOLS_4=[{id:"tool_wax_crayon",tr:"Mum Boya",en:"Wax Crayon",brushKey:"crayon",accent:"#D97B59",noteFreq:523.25,descTr:"Yumu\u015Fak dokulu klasik pastel mum boya"},{id:"tool_watercolor_brush",tr:"Sulu Boya",en:"Watercolor Brush",brushKey:"watercolor",accent:"#68A6B8",noteFreq:587.33,descTr:"K\xE2\u011F\u0131da yay\u0131lan hafif sulu boya f\u0131r\xE7as\u0131"},{id:"tool_magic_sparkle_wand",tr:"Simli Kalem",en:"Sparkle Pen",brushKey:"sparkle",accent:"#E8B858",noteFreq:659.25,descTr:"Alt\u0131n y\u0131ld\u0131z tozlu ne\u015Feli \u0131\u015F\u0131lt\u0131 kalemi"},{id:"tool_rainbow_stamp",tr:"G\xF6kku\u015Fa\u011F\u0131",en:"Rainbow Stamp",brushKey:"rainbow",accent:"#9A86C8",noteFreq:783.99,descTr:"Tek dokunu\u015Fla pastel g\xF6kku\u015Fa\u011F\u0131 ge\xE7i\u015Fi"}],PAINT_EASELS_2=[{id:"easel_sunny_atelier",tr:"G\xFCne\u015Fli Boyama \u015E\xF6valesi",en:"Sunny Painting Atelier",mode:"day",descTr:"Ah\u015Fap sanat masas\u0131, f\u0131r\xE7a kavanozu ve g\xFCne\u015Fli pencere"},{id:"easel_evening_glow",tr:"Ak\u015Fam Fenerli \xC7izim Masas\u0131",en:"Evening Lantern Drawing Desk",mode:"evening",descTr:"Sakin ak\u015Fam penceresi, s\u0131cak k\xE2\u011F\u0131t fener ve yumu\u015Fak \u0131\u015F\u0131k"}],PAINT_ACTIONS_4=[{id:"action_undo_feather",tr:"Geri Al",en:"Undo Feather",role:"undo",accent:"#6BA3BE"},{id:"action_magic_wand_fill",tr:"S\xFCrpriz Renk",en:"Surprise Color Die",role:"surprise",accent:"#E8B858"},{id:"action_gallery_frame",tr:"Sergiye As",en:"Save to Gallery",role:"save",accent:"#7EA987"},{id:"action_clear_cloud",tr:"Temiz Sayfa",en:"Clear Cloud",role:"clear",accent:"#D98A7A"}],STUDIO_PALETTE_8=[{id:"terracotta",tr:"Kiremit Turuncu",hex:"#E07A5F",note:523.25},{id:"honey",tr:"Bal Sar\u0131s\u0131",hex:"#F2CC6B",note:587.33},{id:"sage",tr:"Ada\xE7ay\u0131 Ye\u015Fili",hex:"#81B29A",note:659.25},{id:"sky",tr:"G\xF6ky\xFCz\xFC Mavisi",hex:"#73AECF",note:698.46},{id:"lavender",tr:"Masal Lavantas\u0131",hex:"#B497D6",note:783.99},{id:"blossom",tr:"\u015Eeftali Pembe",hex:"#EA9AB2",note:880},{id:"cocoa",tr:"F\u0131nd\u0131k Kahve",hex:"#B58463",note:493.88},{id:"cream",tr:"Bulut Kremi",hex:"#FFF6E8",note:440}];function renderPaintToolSvg(toolId,uid="p43"){const fId=`${uid}_${toolId}_paper`,gBg=`${uid}_${toolId}_bg`,gBody=`${uid}_${toolId}_body`;let bodyMarkup="";return toolId==="tool_wax_crayon"?bodyMarkup=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="54%">
          <stop offset="0%" stop-color="#FFF9F0"/>
          <stop offset="100%" stop-color="#F6E5D4"/>
        </radialGradient>
        <linearGradient id="${gBody}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#EB8E6E"/>
          <stop offset="100%" stop-color="#C86346"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})" transform="translate(110 112) rotate(-35)">
        <path d="M-24 -62 L0 -96 L24 -62 Z" fill="#D97254" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <rect x="-26" y="-62" width="52" height="126" rx="10" fill="url(#${gBody})" stroke="${INK}" stroke-width="5"/>
        <rect x="-26" y="-34" width="52" height="72" fill="#FFF7EB" stroke="${INK}" stroke-width="4"/>
        <path d="M-26 -20 Q-13 -27 0 -20 T26 -20" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M-26 24 Q-13 17 0 24 T26 24" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M0 -8 L4 1 L13 2 L6 8 L8 17 L0 12 L-8 17 L-6 8 L-13 2 L-4 1 Z" fill="#F2CC6B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      </g>
      <circle cx="52" cy="164" r="7" fill="#F2CC6B" stroke="${INK}" stroke-width="3"/>
      <circle cx="168" cy="54" r="5" fill="#81B29A" stroke="${INK}" stroke-width="2.5"/>`:toolId==="tool_watercolor_brush"?bodyMarkup=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="54%">
          <stop offset="0%" stop-color="#F6FBFC"/>
          <stop offset="100%" stop-color="#DCECF1"/>
        </radialGradient>
        <linearGradient id="${gBody}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E7C69C"/>
          <stop offset="100%" stop-color="#C3986B"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})" transform="translate(110 112) rotate(-36)">
        <path d="M-18 -46 C-24 -76 -12 -96 0 -102 C16 -88 24 -70 18 -46 Z" fill="#68A6B8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M-5 -84 C0 -76 4 -66 2 -54" fill="none" stroke="#E9F7FA" stroke-width="4" stroke-linecap="round"/>
        <rect x="-18" y="-46" width="36" height="24" rx="5" fill="#E6C36E" stroke="${INK}" stroke-width="4.5"/>
        <line x1="-17" y1="-34" x2="17" y2="-34" stroke="${INK}" stroke-width="3"/>
        <path d="M-15 -22 L15 -22 L11 72 C10 82 -10 82 -11 72 Z" fill="url(#${gBody})" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      </g>
      <path d="M46 154 C46 144 57 136 60 128 C63 136 74 144 74 154 C74 162 68 168 60 168 C52 168 46 162 46 154 Z" fill="#73AECF" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="166" cy="156" r="8" fill="#81B29A" opacity="0.65"/>`:toolId==="tool_magic_sparkle_wand"?bodyMarkup=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="54%">
          <stop offset="0%" stop-color="#FFFDF2"/>
          <stop offset="100%" stop-color="#F7E8BD"/>
        </radialGradient>
        <linearGradient id="${gBody}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FCE08A"/>
          <stop offset="100%" stop-color="#E5AE49"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <path d="M56 166 L124 98" stroke="#C5905B" stroke-width="18" stroke-linecap="round"/>
        <path d="M56 166 L124 98" stroke="${INK}" stroke-width="22" stroke-linecap="round" opacity="0.18"/>
        <path d="M52 162 L120 94" stroke="#E0A970" stroke-width="14" stroke-linecap="round"/>
        <path d="M52 162 L120 94" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M132 42 L143 69 L172 72 L150 91 L156 119 L132 104 L108 119 L114 91 L92 72 L121 69 Z" fill="url(#${gBody})" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="132" cy="82" r="9" fill="#FFF8E2"/>
        <path d="M62 56 L66 66 L76 70 L66 74 L62 84 L58 74 L48 70 L58 66 Z" fill="#F2CC6B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M158 144 L161 151 L168 154 L161 157 L158 164 L155 157 L148 154 L155 151 Z" fill="#EA9AB2" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="88" cy="48" r="5" fill="#73AECF" stroke="${INK}" stroke-width="2.5"/>
      </g>`:bodyMarkup=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="54%">
          <stop offset="0%" stop-color="#FAF7FD"/>
          <stop offset="100%" stop-color="#E7DEF4"/>
        </radialGradient>
        <linearGradient id="${gBody}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#E5BC8B"/>
          <stop offset="100%" stop-color="#C1915E"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <path d="M88 64 C88 46 132 46 132 64 C132 76 122 86 122 100 L98 100 C98 86 88 76 88 64 Z" fill="url(#${gBody})" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <rect x="52" y="98" width="116" height="24" rx="11" fill="#D9A875" stroke="${INK}" stroke-width="5"/>
        <rect x="58" y="122" width="104" height="14" rx="6" fill="#B497D6" stroke="${INK}" stroke-width="4.5"/>
        <path d="M60 174 A50 40 0 0 1 160 174" fill="none" stroke="#E07A5F" stroke-width="9" stroke-linecap="round"/>
        <path d="M71 174 A39 30 0 0 1 149 174" fill="none" stroke="#F2CC6B" stroke-width="9" stroke-linecap="round"/>
        <path d="M82 174 A28 21 0 0 1 138 174" fill="none" stroke="#81B29A" stroke-width="9" stroke-linecap="round"/>
        <path d="M93 174 A17 13 0 0 1 127 174" fill="none" stroke="#73AECF" stroke-width="8" stroke-linecap="round"/>
      </g>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${toolId}">${bodyMarkup}</svg>`}function renderPaintEaselSvg(easelId,uid="p43"){const fId=`${uid}_${easelId}_paper`,gWall=`${uid}_${easelId}_wall`,gDesk=`${uid}_${easelId}_desk`,gWin=`${uid}_${easelId}_win`,isEvening=easelId==="easel_evening_glow",wallStart=isEvening?"#394165":"#FAF3E7",wallEnd=isEvening?"#29304C":"#F1E2CC",deskStart=isEvening?"#8E6B4F":"#DFB98C",deskEnd=isEvening?"#6B4F39":"#C39464",winStart=isEvening?"#202640":"#B9E2F5",winEnd=isEvening?"#4B5580":"#EBF7FD",windowDetails=isEvening?`<circle cx="152" cy="126" r="28" fill="#FBE39E" stroke="${INK}" stroke-width="4"/>
       <circle cx="164" cy="118" r="24" fill="#2A3254"/>
       <circle cx="222" cy="108" r="4" fill="#FFF7D6"/>
       <circle cx="256" cy="144" r="3.5" fill="#FFF7D6"/>
       <circle cx="110" cy="176" r="3" fill="#FFF7D6"/>`:`<circle cx="144" cy="122" r="28" fill="#F6D57A" stroke="${INK}" stroke-width="4"/>
       <path d="M196 154 Q212 136 232 146 Q248 136 262 152 Q272 162 256 168 L194 168 Q184 164 196 154 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="3.5"/>`,lampOrBunting=isEvening?`<line x1="1120" y1="0" x2="1120" y2="118" stroke="${INK}" stroke-width="4"/>
       <ellipse cx="1120" cy="166" rx="46" ry="52" fill="#F8D286" stroke="${INK}" stroke-width="4.5"/>
       <ellipse cx="1120" cy="166" rx="22" ry="48" fill="#FCE5AD" opacity="0.65"/>
       <circle cx="1120" cy="166" r="92" fill="#F8D286" opacity="0.16"/>`:`<path d="M360 32 Q640 88 920 32" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
       <polygon points="430,48 468,54 446,96" fill="#E07A5F" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
       <polygon points="518,62 558,66 536,108" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
       <polygon points="610,68 650,68 630,112" fill="#81B29A" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
       <polygon points="702,65 742,61 724,106" fill="#73AECF" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
       <polygon points="794,54 832,48 816,94" fill="#B497D6" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${easelId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gWall}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${wallStart}"/>
        <stop offset="100%" stop-color="${wallEnd}"/>
      </linearGradient>
      <linearGradient id="${gDesk}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${deskStart}"/>
        <stop offset="100%" stop-color="${deskEnd}"/>
      </linearGradient>
      <linearGradient id="${gWin}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${winStart}"/>
        <stop offset="100%" stop-color="${winEnd}"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#${gWall})"/>
    <g filter="url(#${fId})">
      <!-- Storybook Window -->
      <rect x="74" y="64" width="224" height="210" rx="28" fill="url(#${gWin})" stroke="${INK}" stroke-width="6"/>
      ${windowDetails}
      <line x1="186" y1="64" x2="186" y2="274" stroke="${INK}" stroke-width="5"/>
      <line x1="74" y1="176" x2="298" y2="176" stroke="${INK}" stroke-width="5"/>
      <rect x="62" y="268" width="248" height="22" rx="10" fill="#E8D8C3" stroke="${INK}" stroke-width="5"/>

      ${lampOrBunting}

      <!-- Wooden Art Table -->
      <path d="M0 548 Q640 526 1280 548 L1280 720 L0 720 Z" fill="url(#${gDesk})" stroke="${INK}" stroke-width="6"/>
      <path d="M40 600 Q340 588 640 598 T1240 596" fill="none" stroke="${INK}" stroke-width="3" opacity="0.18"/>

      <!-- Wooden Easel Stand & Main Canvas Slot -->
      <path d="M424 134 L856 134 L886 584 L394 584 Z" fill="#C99663" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="336" y="106" width="608" height="444" rx="28" fill="#FFFDF8" stroke="${INK}" stroke-width="6"/>
      <rect x="356" y="126" width="568" height="404" rx="18" fill="none" stroke="#E8DAC6" stroke-width="3" stroke-dasharray="10 10"/>
      <!-- Wooden clip at top -->
      <rect x="576" y="88" width="128" height="36" rx="12" fill="#E8B858" stroke="${INK}" stroke-width="5"/>
      <circle cx="640" cy="106" r="6" fill="#FFFDF8" stroke="${INK}" stroke-width="3"/>
      <!-- Easel ledge -->
      <rect x="316" y="544" width="648" height="28" rx="12" fill="#B5804D" stroke="${INK}" stroke-width="5.5"/>

      <!-- Mason Jar with Brushes (Left) -->
      <g transform="translate(152 444)">
        <line x1="18" y1="-44" x2="28" y2="34" stroke="#E07A5F" stroke-width="11" stroke-linecap="round"/>
        <line x1="42" y1="-56" x2="40" y2="34" stroke="#73AECF" stroke-width="11" stroke-linecap="round"/>
        <line x1="66" y1="-38" x2="54" y2="34" stroke="#F2CC6B" stroke-width="11" stroke-linecap="round"/>
        <rect x="6" y="24" width="76" height="96" rx="20" fill="#E3F2F7" fill-opacity="0.88" stroke="${INK}" stroke-width="5"/>
        <rect x="14" y="12" width="60" height="16" rx="6" fill="#D9C7B0" stroke="${INK}" stroke-width="4.5"/>
        <path d="M12 72 Q44 64 76 72 L76 106 Q76 116 64 116 L24 116 Q12 116 12 106 Z" fill="#8CC5D9" opacity="0.55"/>
      </g>

      <!-- Potted Plant (Right) -->
      <g transform="translate(1038 438)">
        <path d="M48 48 C18 20 12 -18 36 -26 C54 -32 58 6 54 44" fill="#81B29A" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M56 48 C84 14 96 -14 74 -24 C56 -32 52 8 54 44" fill="#6D9D86" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M52 46 C50 6 48 -36 62 -40 C74 -44 68 8 56 46" fill="#9AC4AE" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M16 46 L90 46 L80 120 Q53 128 26 120 Z" fill="#D98261" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <rect x="10" y="38" width="86" height="18" rx="8" fill="#E69575" stroke="${INK}" stroke-width="5"/>
      </g>
    </g>
  </svg>`}function renderPaintActionSvg(actionId,uid="p43"){const fId=`${uid}_${actionId}_paper`,gBg=`${uid}_${actionId}_bg`;let inner="";return actionId==="action_undo_feather"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F6FBFE"/>
          <stop offset="100%" stop-color="#DAEBF4"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M150 132 C154 88 122 66 76 74" fill="none" stroke="#6BA3BE" stroke-width="14" stroke-linecap="round"/>
        <path d="M150 132 C154 88 122 66 76 74" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M90 52 L64 76 L92 98" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M72 152 C92 126 126 118 152 126 C138 152 108 164 72 152 Z" fill="#A5D2E6" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      </g>`:actionId==="action_magic_wand_fill"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF0"/>
          <stop offset="100%" stop-color="#F7E4B4"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="56" y="56" width="108" height="108" rx="26" fill="#FFF8EA" stroke="${INK}" stroke-width="5.5" transform="rotate(-8 110 110)"/>
        <circle cx="86" cy="88" r="12" fill="#E07A5F" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="134" cy="84" r="12" fill="#81B29A" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="90" cy="134" r="12" fill="#73AECF" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="136" cy="130" r="12" fill="#B497D6" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="111" cy="110" r="9" fill="#F2CC6B" stroke="${INK}" stroke-width="3"/>
      </g>`:actionId==="action_gallery_frame"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F5FBF6"/>
          <stop offset="100%" stop-color="#D7EBDC"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M84 56 L110 38 L136 56" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="110" cy="38" r="6" fill="#E07A5F" stroke="${INK}" stroke-width="3"/>
        <rect x="54" y="56" width="112" height="106" rx="18" fill="#DFB27D" stroke="${INK}" stroke-width="5.5"/>
        <rect x="68" y="70" width="84" height="78" rx="10" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
        <path d="M70 132 Q96 106 116 122 Q134 108 150 132 L150 146 L70 146 Z" fill="#81B29A" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="96" cy="96" r="13" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
      </g>`:inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFF8F5"/>
          <stop offset="100%" stop-color="#F4DFD8"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M54 134 C42 134 38 114 52 106 C50 82 76 70 96 82 C108 64 142 66 150 88 C170 90 176 116 160 132 C154 136 66 136 54 134 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="94" cy="108" r="4" fill="${INK}"/>
        <circle cx="126" cy="108" r="4" fill="${INK}"/>
        <path d="M104 116 Q110 123 116 116" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="84" cy="116" r="5" fill="#EA9AB2" opacity="0.65"/>
        <circle cx="136" cy="116" r="5" fill="#EA9AB2" opacity="0.65"/>
        <path d="M74 156 L146 156" stroke="#E07A5F" stroke-width="6" stroke-linecap="round" stroke-dasharray="12 10"/>
      </g>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${actionId}">${inner}</svg>`}const INTERACTIVE_COLORING_SCENES_3=[{id:"rocket_bobo",tr:"Y\u0131ld\u0131z Roketi",ageBand:"3-4",regions:[{id:"nose",label:"Burun",d:"M180 40 C150 76 136 108 136 132 L224 132 C224 108 210 76 180 40 Z",defaultFill:"#FFF9F0"},{id:"body",label:"G\xF6vde",d:"M136 132 L224 132 L224 246 C224 260 136 260 136 246 Z",defaultFill:"#FFFDF8"},{id:"window",label:"Pencere",d:"M180 158 m-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0",defaultFill:"#EBF6FC"},{id:"fin_l",label:"Sol Kanat",d:"M136 196 C100 208 86 242 96 264 L136 246 Z",defaultFill:"#FFF5EB"},{id:"fin_r",label:"Sa\u011F Kanat",d:"M224 196 C260 208 274 242 264 264 L224 246 Z",defaultFill:"#FFF5EB"},{id:"flame",label:"Y\u0131ld\u0131z Alevi",d:"M152 256 C152 290 170 308 180 318 C190 308 208 290 208 256 Z",defaultFill:"#FFF8E2"}]},{id:"meadow_butterfly",tr:"\xC7ay\u0131r Kelebe\u011Fi",ageBand:"3-4",regions:[{id:"wing_tl",label:"Sol \xDCst Kanat",d:"M172 162 C110 80 42 106 58 170 C70 206 136 198 172 180 Z",defaultFill:"#FFF9F0"},{id:"wing_tr",label:"Sa\u011F \xDCst Kanat",d:"M188 162 C250 80 318 106 302 170 C290 206 224 198 188 180 Z",defaultFill:"#FFF9F0"},{id:"wing_bl",label:"Sol Alt Kanat",d:"M172 184 C118 194 74 236 102 272 C132 302 166 254 174 214 Z",defaultFill:"#FFFDF8"},{id:"wing_br",label:"Sa\u011F Alt Kanat",d:"M188 184 C242 194 286 236 258 272 C228 302 194 254 186 214 Z",defaultFill:"#FFFDF8"},{id:"body",label:"G\xF6vde",d:"M170 120 C170 104 190 104 190 120 L190 246 C190 264 170 264 170 246 Z",defaultFill:"#F7EFE4"}]},{id:"cozy_castle",tr:"Masal \u015Eatosu",ageBand:"5-7",regions:[{id:"tower_l",label:"Sol Kule",d:"M78 148 L138 148 L138 286 L78 286 Z",defaultFill:"#FFFDF8"},{id:"roof_l",label:"Sol \xC7at\u0131",d:"M70 148 L108 82 L146 148 Z",defaultFill:"#FFF5EB"},{id:"tower_r",label:"Sa\u011F Kule",d:"M222 148 L282 148 L282 286 L222 286 Z",defaultFill:"#FFFDF8"},{id:"roof_r",label:"Sa\u011F \xC7at\u0131",d:"M214 148 L252 82 L290 148 Z",defaultFill:"#FFF5EB"},{id:"wall",label:"Orta Duvar",d:"M138 176 L222 176 L222 286 L138 286 Z",defaultFill:"#FFF9F0"},{id:"door",label:"Kemere Kap\u0131",d:"M158 286 L158 232 C158 208 202 208 202 232 L202 286 Z",defaultFill:"#F4E6D5"}]}];function playPaintTapCue(freq=587.33,brushKey="crayon"){if(typeof window>"u")return;const AudioCtx=__bdsSes();if(AudioCtx)try{const ctx=new AudioCtx,now=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=brushKey==="sparkle"?"triangle":brushKey==="watercolor"?"sine":"triangle",osc.frequency.setValueAtTime(freq,now),(brushKey==="rainbow"||brushKey==="sparkle")&&osc.frequency.exponentialRampToValueAtTime(freq*1.25,now+.14),gain.gain.setValueAtTime(.001,now),gain.gain.linearRampToValueAtTime(.11,now+.02),gain.gain.exponentialRampToValueAtTime(8e-4,now+.24),osc.connect(gain),gain.connect(ctx.destination),osc.start(now),osc.stop(now+.26)}catch{}}typeof window<"u"&&(window.BDS_PAINT_STUDIO_PACK43={PAINT_TOOLS_4,PAINT_EASELS_2,PAINT_ACTIONS_4,STUDIO_PALETTE_8,INTERACTIVE_COLORING_SCENES_3,renderPaintToolSvg,renderPaintEaselSvg,renderPaintActionSvg,playPaintTapCue})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},INK="#3D322C";function paperFilter(id){return`
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="29" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.17  0 0 0 0.045 0" in="noise" result="grain"/>
      <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
    </filter>`}const READER_SPREADS_2=[{id:"spread_day_storybook",tr:"G\xFCnd\xFCz A\xE7\u0131k Masal Kitab\u0131",en:"Daytime Open Storybook Spread",mode:"day",descTr:"Keten masa \xFCzerinde bez ciltli, k\u0131rm\u0131z\u0131 ayra\xE7l\u0131 s\u0131cak okuma sahnesi"},{id:"spread_night_lullaby_book",tr:"Ak\u015Fam Fenerli Uyku Kitab\u0131",en:"Evening Lantern Bedtime Book",mode:"night",descTr:"K\u0131s\u0131k amber \u0131\u015F\u0131kl\u0131, y\u0131ld\u0131zl\u0131 ve sakinle\u015Ftirici uyku masal\u0131 sahnesi"}],READER_CONTROLS_6=[{id:"ctrl_audio_play_orb",tr:"Sesli Dinle",en:"Audio Play Orb",accent:"#C86D4A"},{id:"ctrl_narrator_voice_wave",tr:"Masalc\u0131 Dalgas\u0131",en:"Narrator Voice Wave",accent:"#73AECF"},{id:"ctrl_bilingual_globe",tr:"TR / EN Dil K\xFCresi",en:"Bilingual Globe",accent:"#81B29A"},{id:"ctrl_age_font_lens",tr:"3\u20134 / 5\u20137 Yaz\u0131 Boyutu",en:"Age Text Lens",accent:"#E8B858"},{id:"ctrl_bedtime_dimmer_moon",tr:"Uyku I\u015F\u0131k K\u0131s\u0131c\u0131",en:"Bedtime Moon Dimmer",accent:"#9B87C4"},{id:"ctrl_page_curl_arrow",tr:"Sayfa \xC7evir",en:"Page Curl Turn",accent:"#D98A6C"}],READER_BADGES_2=[{id:"badge_chapter_star",tr:"Masal Tamamland\u0131 Y\u0131ld\u0131z\u0131",en:"Story Complete Star Badge"},{id:"badge_goodnight_cloud",tr:"\u0130yi Geceler Uyku Bulutu",en:"Goodnight Lullaby Cloud Badge"}],DEMO_READER_PAGES_4=[{page:1,chapterTr:"B\xF6l\xFCm 1 \xB7 Sabah \xC7ay\u0131r\u0131",chapterEn:"Chapter 1 \xB7 Morning Meadow",text34Tr:"Umi sar\u0131 fenerini ald\u0131. \xC7ay\u0131rda k\xFC\xE7\xFCk bir \u0131\u015F\u0131k parlad\u0131!",text57Tr:"Umi sabah \xE7iyinin \xFCst\xFCnden hoplayarak ge\xE7ti ve sar\u0131 feneriyle gizli bir patika ke\u015Ffetti.",textEn:"Umi picked up his warm lantern and spotted a tiny golden glow across the meadow.",highlightWordTr:"Fener",highlightWordEn:"Lantern",accent:"#E8B858"},{page:2,chapterTr:"B\xF6l\xFCm 2 \xB7 Kirpi Pipo ile Kar\u015F\u0131la\u015Fma",chapterEn:"Chapter 2 \xB7 Meeting Pipo the Hedgehog",text34Tr:"Kirpi Pipo g\xFCl\xFCmsedi. Sepetinde \xFC\xE7 tatl\u0131 b\xF6\u011F\xFCrtlen vard\u0131.",text57Tr:"Me\u015Fe a\u011Fac\u0131n\u0131n alt\u0131nda Kirpi Pipo s\u0131rt \xE7antas\u0131n\u0131 a\xE7t\u0131 ve dostlar\u0131yla payla\u015Fmak i\xE7in b\xF6\u011F\xFCrtlen ikram etti.",textEn:"Under the oak tree, Pipo smiled and shared sweet berries from his woven picnic basket.",highlightWordTr:"Payla\u015Fmak",highlightWordEn:"Sharing",accent:"#81B29A"},{page:3,chapterTr:"B\xF6l\xFCm 3 \xB7 G\xF6kku\u015Fa\u011F\u0131 K\xF6pr\xFCs\xFC",chapterEn:"Chapter 3 \xB7 The Rainbow Bridge",text34Tr:"Ya\u011Fmur dindi. G\xF6ky\xFCz\xFCnde yumu\u015Fak bir g\xF6kku\u015Fa\u011F\u0131 a\xE7t\u0131!",text57Tr:"Dere kenar\u0131ndaki ince ya\u011Fmur dinince, bulutlar\u0131n aras\u0131ndan yedi renkli pastel bir k\xF6pr\xFC uzand\u0131.",textEn:"When the gentle rain stopped, a soft pastel rainbow arched peacefully above the stream.",highlightWordTr:"G\xF6kku\u015Fa\u011F\u0131",highlightWordEn:"Rainbow",accent:"#73AECF"},{page:4,chapterTr:"B\xF6l\xFCm 4 \xB7 Y\u0131ld\u0131zl\u0131 \u0130yi Geceler",chapterEn:"Chapter 4 \xB7 Starry Goodnight",text34Tr:"Ay Dede g\xF6z k\u0131rpt\u0131. Umi yast\u0131\u011F\u0131na sar\u0131l\u0131p derin nefes ald\u0131.",text57Tr:"Ak\u015Fam fenerleri k\u0131s\u0131ld\u0131, ate\u015Fb\xF6cekleri ninni s\xF6yledi ve Umi tatl\u0131 d\xFC\u015Fler g\xF6rmek i\xE7in g\xF6zlerini kapad\u0131.",textEn:"The paper lanterns dimmed softly as Umi took a slow, calm breath and drifted into sweet dreams.",highlightWordTr:"\u0130yi Geceler",highlightWordEn:"Goodnight",accent:"#9B87C4"}];function renderReaderSpreadSvg(spreadId,uid="p44"){const fId=`${uid}_${spreadId}_paper`,gBg=`${uid}_${spreadId}_bg`,gPageL=`${uid}_${spreadId}_pagel`,gPageR=`${uid}_${spreadId}_pager`,isNight=spreadId==="spread_night_lullaby_book",bg1=isNight?"#2B314E":"#F4EBDD",bg2=isNight?"#1D2238":"#E7D8C3",cover=isNight?"#5C4F7B":"#C86D4A",pageL1=isNight?"#F6ECD8":"#FFFDF8",pageL2=isNight?"#EADBBF":"#F6ECE0",pageR1=isNight?"#F3E7CF":"#FFFDF8",pageR2=isNight?"#E7D6B7":"#F3E7D7",ambient=isNight?`<circle cx="640" cy="112" r="220" fill="#F8D286" opacity="0.12"/>
       <circle cx="146" cy="112" r="5" fill="#FCE6A6" opacity="0.85"/>
       <circle cx="1142" cy="138" r="6" fill="#FCE6A6" opacity="0.85"/>
       <circle cx="1064" cy="84" r="3.5" fill="#FCE6A6" opacity="0.7"/>
       <path d="M180 86 A22 22 0 1 0 206 112 A17 17 0 1 1 180 86 Z" fill="#F8D98A" stroke="${INK}" stroke-width="3.5"/>`:`<circle cx="1146" cy="96" r="54" fill="#F5D78E" opacity="0.32"/>
       <path d="M98 118 C120 96 154 96 168 124 C144 134 114 134 98 118 Z" fill="#81B29A" opacity="0.55" stroke="${INK}" stroke-width="3.5"/>
       <path d="M1120 598 C1146 576 1184 580 1196 608 C1168 620 1138 616 1120 598 Z" fill="#81B29A" opacity="0.5" stroke="${INK}" stroke-width="3.5"/>`;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${spreadId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <linearGradient id="${gPageL}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${pageL1}"/>
        <stop offset="100%" stop-color="${pageL2}"/>
      </linearGradient>
      <linearGradient id="${gPageR}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${pageR2}"/>
        <stop offset="100%" stop-color="${pageR1}"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#${gBg})"/>
    <g filter="url(#${fId})">
      ${ambient}
      <!-- Hardcover base -->
      <rect x="116" y="88" width="1048" height="552" rx="34" fill="${cover}" stroke="${INK}" stroke-width="6"/>
      <!-- Page thickness edges -->
      <rect x="136" y="106" width="1008" height="516" rx="22" fill="#E6D5BC" stroke="${INK}" stroke-width="4.5"/>
      <!-- Left Page -->
      <path d="M150 116 Q395 96 640 128 L640 606 Q395 578 150 604 Z" fill="url(#${gPageL})" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Right Page -->
      <path d="M640 128 Q885 96 1130 116 L1130 604 Q885 578 640 606 Z" fill="url(#${gPageR})" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Spine crease -->
      <line x1="640" y1="128" x2="640" y2="606" stroke="${INK}" stroke-width="4" opacity="0.45"/>
      <!-- Bookmark ribbon -->
      <path d="M624 122 L656 122 L656 226 L640 206 L624 226 Z" fill="${isNight?"#F2CC6B":"#D96B52"}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <!-- Subtle illustration frame on Left Page -->
      <rect x="196" y="162" width="400" height="394" rx="22" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="8 8" opacity="0.28"/>
      <!-- Subtle prose guide lines on Right Page -->
      <line x1="704" y1="224" x2="1054" y2="224" stroke="${INK}" stroke-width="3" opacity="0.14" stroke-linecap="round"/>
      <line x1="704" y1="274" x2="1018" y2="274" stroke="${INK}" stroke-width="3" opacity="0.14" stroke-linecap="round"/>
      <line x1="704" y1="324" x2="1044" y2="324" stroke="${INK}" stroke-width="3" opacity="0.14" stroke-linecap="round"/>
      <line x1="704" y1="374" x2="960" y2="374" stroke="${INK}" stroke-width="3" opacity="0.14" stroke-linecap="round"/>
    </g>
  </svg>`}function renderReaderControlSvg(ctrlId,uid="p44"){const fId=`${uid}_${ctrlId}_paper`,gBg=`${uid}_${ctrlId}_bg`;let inner="";return ctrlId==="ctrl_audio_play_orb"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="45%" cy="40%" r="58%">
          <stop offset="0%" stop-color="#F29E7A"/>
          <stop offset="100%" stop-color="#C86D4A"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M88 70 L152 110 L88 150 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
        <path d="M164 84 A36 36 0 0 1 164 136" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round"/>
      </g>`:ctrlId==="ctrl_narrator_voice_wave"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F3FAFD"/>
          <stop offset="100%" stop-color="#D5EAF4"/>
        </radialGradient>
      </defs>
      <rect x="16" y="16" width="188" height="188" rx="46" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <line x1="56" y1="92" x2="56" y2="128" stroke="#73AECF" stroke-width="14" stroke-linecap="round"/>
        <line x1="82" y1="68" x2="82" y2="152" stroke="#E07A5F" stroke-width="14" stroke-linecap="round"/>
        <line x1="110" y1="54" x2="110" y2="166" stroke="#E8B858" stroke-width="14" stroke-linecap="round"/>
        <line x1="138" y1="74" x2="138" y2="146" stroke="#81B29A" stroke-width="14" stroke-linecap="round"/>
        <line x1="164" y1="92" x2="164" y2="128" stroke="#9B87C4" stroke-width="14" stroke-linecap="round"/>
        <line x1="56" y1="92" x2="56" y2="128" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <line x1="82" y1="68" x2="82" y2="152" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <line x1="110" y1="54" x2="110" y2="166" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <line x1="138" y1="74" x2="138" y2="146" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <line x1="164" y1="92" x2="164" y2="128" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      </g>`:ctrlId==="ctrl_bilingual_globe"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F4FBF6"/>
          <stop offset="100%" stop-color="#D7ECE0"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <circle cx="110" cy="110" r="62" fill="#89C2DB" stroke="${INK}" stroke-width="5"/>
        <path d="M68 92 C86 84 98 96 92 114 C86 128 70 132 62 120 Z" fill="#81B29A" stroke="${INK}" stroke-width="4"/>
        <path d="M120 74 C140 72 154 90 148 112 C142 128 124 126 120 108 Z" fill="#81B29A" stroke="${INK}" stroke-width="4"/>
        <ellipse cx="110" cy="110" rx="28" ry="62" fill="none" stroke="${INK}" stroke-width="3.5"/>
        <line x1="48" y1="110" x2="172" y2="110" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="164" cy="58" r="14" fill="#F2CC6B" stroke="${INK}" stroke-width="4"/>
      </g>`:ctrlId==="ctrl_age_font_lens"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF2"/>
          <stop offset="100%" stop-color="#F6E5B8"/>
        </radialGradient>
      </defs>
      <rect x="16" y="16" width="188" height="188" rx="46" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <line x1="138" y1="138" x2="172" y2="172" stroke="#C5905B" stroke-width="18" stroke-linecap="round"/>
        <line x1="138" y1="138" x2="172" y2="172" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="98" cy="98" r="52" fill="#FFFDF8" stroke="${INK}" stroke-width="6"/>
        <path d="M74 114 L92 74 L110 114 M80 102 L104 102" fill="none" stroke="#C86D4A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="122" cy="108" r="7" fill="#81B29A" stroke="${INK}" stroke-width="3"/>
      </g>`:ctrlId==="ctrl_bedtime_dimmer_moon"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#4A456D"/>
          <stop offset="100%" stop-color="#2D2A4A"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M126 52 A48 48 0 1 0 162 134 A36 36 0 1 1 126 52 Z" fill="#F8DC88" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <line x1="146" y1="112" x2="146" y2="154" stroke="#F8DC88" stroke-width="4" stroke-linecap="round"/>
        <circle cx="146" cy="160" r="9" fill="#E07A5F" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="72" cy="68" r="4" fill="#FFF7D6"/>
        <circle cx="152" cy="70" r="5" fill="#FFF7D6"/>
      </g>`:inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF8"/>
          <stop offset="100%" stop-color="#F2E4D2"/>
        </radialGradient>
      </defs>
      <rect x="16" y="16" width="188" height="188" rx="46" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M56 58 L142 58 L166 96 L166 164 L56 164 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M142 58 L142 96 L166 96 Z" fill="#E9D6BE" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M80 116 L134 116 M114 96 L136 116 L114 136" fill="none" stroke="#C86D4A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${ctrlId}">${inner}</svg>`}function renderReaderBadgeSvg(badgeId,uid="p44"){const fId=`${uid}_${badgeId}_paper`,gBg=`${uid}_${badgeId}_bg`;return badgeId==="badge_chapter_star"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" width="400" height="320" role="img" aria-label="${badgeId}">
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF4"/>
          <stop offset="100%" stop-color="#F5E5C4"/>
        </radialGradient>
      </defs>
      <rect x="16" y="16" width="368" height="288" rx="40" fill="url(#${gBg})" stroke="${INK}" stroke-width="6"/>
      <g filter="url(#${fId})">
        <path d="M150 202 L126 276 L166 254 L190 278 L200 212 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M250 202 L274 276 L234 254 L210 278 L200 212 Z" fill="#81B29A" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M200 44 L224 102 L286 108 L238 148 L254 210 L200 176 L146 210 L162 148 L114 108 L176 102 Z" fill="#F4CC6A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <circle cx="182" cy="130" r="5" fill="${INK}"/>
        <circle cx="218" cy="130" r="5" fill="${INK}"/>
        <path d="M190 144 Q200 154 210 144" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="168" cy="140" r="7" fill="#EA9AB2" opacity="0.65"/>
        <circle cx="232" cy="140" r="7" fill="#EA9AB2" opacity="0.65"/>
        <circle cx="96" cy="84" r="7" fill="#73AECF" stroke="${INK}" stroke-width="3"/>
        <circle cx="308" cy="94" r="6" fill="#E07A5F" stroke="${INK}" stroke-width="3"/>
      </g>
    </svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" width="400" height="320" role="img" aria-label="${badgeId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#3C3963"/>
        <stop offset="100%" stop-color="#272545"/>
      </linearGradient>
    </defs>
    <rect x="16" y="16" width="368" height="288" rx="40" fill="url(#${gBg})" stroke="${INK}" stroke-width="6"/>
    <g filter="url(#${fId})">
      <circle cx="96" cy="82" r="4.5" fill="#FFF7D6"/>
      <circle cx="310" cy="74" r="5" fill="#FFF7D6"/>
      <circle cx="284" cy="112" r="3.5" fill="#FFF7D6"/>
      <path d="M222 64 A42 42 0 1 0 258 134 A32 32 0 1 1 222 64 Z" fill="#F8DE8C" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M98 228 C72 228 66 188 94 176 C94 138 142 122 174 142 C196 116 250 122 264 156 C298 160 310 202 284 226 C272 232 120 232 98 228 Z" fill="#EDE6F7" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M162 184 Q172 192 182 184" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M214 184 Q224 192 234 184" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M190 198 Q198 206 206 198" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="152" cy="196" r="7" fill="#EA9AB2" opacity="0.55"/>
      <circle cx="244" cy="196" r="7" fill="#EA9AB2" opacity="0.55"/>
    </g>
  </svg>`}function playPageTurnChime(isNight=!1){if(typeof window>"u")return;const AudioCtx=__bdsSes();if(AudioCtx)try{const ctx=new AudioCtx,now=ctx.currentTime;(isNight?[392,493.88]:[523.25,659.25]).forEach((f,idx)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine",osc.frequency.setValueAtTime(f,now+idx*.08),gain.gain.setValueAtTime(.001,now+idx*.08),gain.gain.linearRampToValueAtTime(.08,now+idx*.08+.02),gain.gain.exponentialRampToValueAtTime(8e-4,now+idx*.08+.3),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+idx*.08),osc.stop(now+idx*.08+.32)})}catch{}}typeof window<"u"&&(window.BDS_STORY_READER_PACK44={READER_SPREADS_2,READER_CONTROLS_6,READER_BADGES_2,DEMO_READER_PAGES_4,renderReaderSpreadSvg,renderReaderControlSvg,renderReaderBadgeSvg,playPageTurnChime})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},INK="#3D322C";function paperFilter(id){return`
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="41" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.17  0 0 0 0.045 0" in="noise" result="grain"/>
      <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
    </filter>`}const PARENT_BANNERS_2=[{id:"banner_weekly_growth_garden",tr:"Haftal\u0131k Geli\u015Fim Bah\xE7esi",en:"Weekly Growth Garden Banner",descTr:"Ebeveyn panosu \xFCst ba\u015Fl\u0131\u011F\u0131: b\xFCy\xFCyen iyilik a\u011Fac\u0131, masal g\xFCnl\xFC\u011F\xFC ve huzurlu \xE7ay fincan\u0131"},{id:"banner_calm_timer_shield",tr:"Sakin Ekran Zamanlay\u0131c\u0131 Kalkan\u0131",en:"Calm Screen Timer Shield Banner",descTr:"G\xFCnl\xFCk s\xFCre s\u0131n\u0131r\u0131, reklams\u0131z g\xFCvenli alan ve ak\u015Fam sakin modu ba\u015Fl\u0131\u011F\u0131"}],SKILL_MEDALLIONS_4=[{id:"skill_language_stories",tr:"Dil & Hik\xE2ye",en:"Language & Stories",progress:86,weeklyMetricTr:"5 masal \xB7 18 yeni kelime",accent:"#73AECF"},{id:"skill_creativity_color",tr:"Yarat\u0131c\u0131l\u0131k & Boyama",en:"Creativity & Painting",progress:92,weeklyMetricTr:"7 eser \xB7 4 f\u0131r\xE7a dokusu",accent:"#E07A5F"},{id:"skill_empathy_feelings",tr:"Duygu & Empati",en:"Empathy & Feelings",progress:78,weeklyMetricTr:"4 nefes molas\u0131 \xB7 6 payla\u015F\u0131m",accent:"#81B29A"},{id:"skill_nature_curiosity",tr:"Do\u011Fa & Merak",en:"Nature & Curiosity",progress:84,weeklyMetricTr:"9 ke\u015Fif dura\u011F\u0131 \xB7 3 mevsim",accent:"#E8B858"}],REWARD_FRAMES_4=[{id:"widget_weekly_star_calendar",tr:"Haftal\u0131k Y\u0131ld\u0131z Takvimi",en:"Weekly Star Calendar Board",role:"calendar"},{id:"widget_sticker_celebration",tr:"Alt\u0131n \xC7\u0131kartma Kurdelesi",en:"Golden Sticker Celebration Rosette",role:"celebration"},{id:"widget_parent_voice_note",tr:"Ebeveyn Sesli Mesaj Kart\u0131",en:"Parent Voice Note Envelope",role:"voice_note"},{id:"widget_screen_time_rest_cloud",tr:"Sakin Mola & Dinlenme Bulutu",en:"Screen Time Gentle Rest Cloud",role:"rest_cloud"}];function renderParentBannerSvg(bannerId,uid="p45"){const fId=`${uid}_${bannerId}_paper`,gBg=`${uid}_${bannerId}_bg`;return bannerId==="banner_weekly_growth_garden"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="${bannerId}">
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FDF8EE"/>
          <stop offset="100%" stop-color="#EFE4D2"/>
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="1184" height="404" rx="36" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <!-- Soft Rolling Hills -->
        <path d="M8 312 Q290 230 610 292 T1192 276 L1192 376 Q1192 412 1156 412 L44 412 Q8 412 8 376 Z" fill="#C9DEC9" stroke="${INK}" stroke-width="4.5"/>
        <path d="M8 348 Q380 302 740 344 T1192 328 L1192 376 Q1192 412 1156 412 L44 412 Q8 412 8 376 Z" fill="#A6C7AA" stroke="${INK}" stroke-width="4"/>
        <!-- Sun -->
        <circle cx="1044" cy="108" r="46" fill="#F5D57C" stroke="${INK}" stroke-width="4.5"/>
        <!-- Kindness Tree (Left) -->
        <path d="M190 326 L190 198" stroke="#A6764E" stroke-width="24" stroke-linecap="round"/>
        <path d="M190 326 L190 198" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="152" cy="176" r="56" fill="#81B29A" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="228" cy="172" r="52" fill="#92BE9F" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="192" cy="126" r="58" fill="#77A78F" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="172" cy="144" r="10" fill="#E07A5F" stroke="${INK}" stroke-width="3"/>
        <circle cx="224" cy="166" r="9" fill="#F2CC6B" stroke="${INK}" stroke-width="3"/>
        <circle cx="144" cy="186" r="9" fill="#EA9AB2" stroke="${INK}" stroke-width="3"/>
        <!-- Open Parent Journal & Warm Teacup (Right) -->
        <g transform="translate(768 186)">
          <rect x="0" y="54" width="212" height="122" rx="18" fill="#C86D4A" stroke="${INK}" stroke-width="4.5"/>
          <path d="M14 64 Q60 54 106 68 L106 164 Q60 152 14 164 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
          <path d="M106 68 Q152 54 198 64 L198 164 Q152 152 106 164 Z" fill="#F8EFE2" stroke="${INK}" stroke-width="4"/>
          <line x1="34" y1="96" x2="88" y2="96" stroke="${INK}" stroke-width="3" opacity="0.35" stroke-linecap="round"/>
          <line x1="34" y1="118" x2="80" y2="118" stroke="${INK}" stroke-width="3" opacity="0.35" stroke-linecap="round"/>
          <circle cx="152" cy="112" r="22" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
          <!-- Teacup -->
          <path d="M236 108 L302 108 L294 156 C292 168 246 168 244 156 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M300 118 C320 118 320 144 297 144" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M256 88 Q262 76 256 64" fill="none" stroke="#C86D4A" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M278 88 Q284 76 278 64" fill="none" stroke="#C86D4A" stroke-width="3.5" stroke-linecap="round"/>
        </g>
        <!-- Fluttering Butterfly -->
        <g transform="translate(520 118)">
          <ellipse cx="-14" cy="-6" rx="16" ry="12" fill="#EA9AB2" stroke="${INK}" stroke-width="3.5"/>
          <ellipse cx="14" cy="-6" rx="16" ry="12" fill="#EA9AB2" stroke="${INK}" stroke-width="3.5"/>
          <line x1="0" y1="-16" x2="0" y2="14" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        </g>
      </g>
    </svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="${bannerId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#EEF5F7"/>
        <stop offset="100%" stop-color="#DCEAEF"/>
      </linearGradient>
    </defs>
    <rect x="8" y="8" width="1184" height="404" rx="36" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
    <g filter="url(#${fId})">
      <!-- Protective Shield (Left) -->
      <path d="M196 86 L296 122 L296 220 C296 286 244 330 196 346 C148 330 96 286 96 220 L96 122 Z" fill="#81B29A" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M196 112 L272 140 L272 216 C272 268 232 304 196 318 C160 304 120 268 120 216 L120 140 Z" fill="#F8F3EA" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M162 214 L188 240 L236 184" fill="none" stroke="#C86D4A" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Wooden Hourglass (Center-Right) -->
      <g transform="translate(888 86)">
        <rect x="0" y="0" width="144" height="22" rx="10" fill="#C99663" stroke="${INK}" stroke-width="4.5"/>
        <rect x="0" y="226" width="144" height="22" rx="10" fill="#C99663" stroke="${INK}" stroke-width="4.5"/>
        <path d="M22 22 L122 22 C122 86 86 114 72 124 C86 134 122 162 122 226 L22 226 C22 162 58 134 72 124 C58 114 22 86 22 22 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M36 52 L108 52 C100 84 82 104 72 112 C62 104 44 84 36 52 Z" fill="#F2CC6B"/>
        <path d="M32 222 C44 190 62 178 72 178 C82 178 100 190 112 222 Z" fill="#E8B858"/>
      </g>
      <!-- Calm Stars & Crescent -->
      <path d="M746 118 A34 34 0 1 0 780 176 A26 26 0 1 1 746 118 Z" fill="#F6D884" stroke="${INK}" stroke-width="4"/>
      <circle cx="468" cy="112" r="7" fill="#F2CC6B" stroke="${INK}" stroke-width="3"/>
      <circle cx="534" cy="296" r="8" fill="#EA9AB2" stroke="${INK}" stroke-width="3"/>
      <path d="M402 212 Q560 176 710 220" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="10 10" opacity="0.28"/>
    </g>
  </svg>`}function renderSkillMedallionSvg(skillId,uid="p45"){const fId=`${uid}_${skillId}_paper`,gBg=`${uid}_${skillId}_bg`;let inner="";return skillId==="skill_language_stories"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F4FAFD"/>
          <stop offset="100%" stop-color="#D4E9F4"/>
        </radialGradient>
      </defs>
      <circle cx="120" cy="120" r="102" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M54 148 Q87 132 120 148 L120 82 Q87 68 54 84 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M120 148 Q153 132 186 148 L186 84 Q153 68 120 82 Z" fill="#F6ECE0" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M120 82 L120 154" stroke="${INK}" stroke-width="4.5"/>
        <path d="M110 54 L120 34 L130 54 L150 62 L130 70 L120 90 L110 70 L90 62 Z" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="64" y="160" width="112" height="14" rx="7" fill="#73AECF" stroke="${INK}" stroke-width="3.5"/>
      </g>`:skillId==="skill_creativity_color"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFF9F5"/>
          <stop offset="100%" stop-color="#F6DFD5"/>
        </radialGradient>
      </defs>
      <circle cx="120" cy="120" r="102" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M122 54 C166 54 190 88 182 126 C176 154 156 144 146 156 C136 168 150 184 122 184 C78 184 54 152 58 112 C62 74 88 54 122 54 Z" fill="#E6C39A" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="94" cy="94" r="13" fill="#E07A5F" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="132" cy="84" r="13" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="158" cy="112" r="13" fill="#81B29A" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="92" cy="134" r="13" fill="#73AECF" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="126" cy="154" r="11" fill="#FFF9F5" stroke="${INK}" stroke-width="4"/>
      </g>`:skillId==="skill_empathy_feelings"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F4FBF6"/>
          <stop offset="100%" stop-color="#D6EBDD"/>
        </radialGradient>
      </defs>
      <circle cx="120" cy="120" r="102" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M62 156 C78 176 112 184 120 184 C128 184 162 176 178 156 C158 152 138 156 120 168 C102 156 82 152 62 156 Z" fill="#81B29A" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M120 156 C86 130 68 106 72 86 C76 66 102 62 120 82 C138 62 164 66 168 86 C172 106 154 130 120 156 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="102" cy="96" r="7" fill="#F8C2B0" opacity="0.7"/>
      </g>`:inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF2"/>
          <stop offset="100%" stop-color="#F6E5BA"/>
        </radialGradient>
      </defs>
      <circle cx="120" cy="120" r="102" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <circle cx="120" cy="120" r="64" fill="#FFFDF8" stroke="${INK}" stroke-width="5.5"/>
        <circle cx="120" cy="120" r="50" fill="none" stroke="#DFC8A6" stroke-width="3" stroke-dasharray="6 6"/>
        <polygon points="120,76 136,120 120,164 104,120" fill="#81B29A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="120,76 136,120 104,120" fill="#E07A5F" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="120" cy="120" r="9" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
      </g>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${skillId}">${inner}</svg>`}function renderRewardFrameSvg(widgetId,uid="p45"){const fId=`${uid}_${widgetId}_paper`,gBg=`${uid}_${widgetId}_bg`;if(widgetId==="widget_weekly_star_calendar"){const stars=[0,1,2,3,4,5,6].map(i=>{const cx=68+i*47,filled=i<5;return`<g transform="translate(${cx} 166)">
          <circle cx="0" cy="0" r="19" fill="${filled?"#F4CC6A":"#EFE7DB"}" stroke="${INK}" stroke-width="3.5"/>
          <path d="M0 -11 L3.5 -3 L12 -2 L5.5 3.5 L7.5 11.5 L0 7 L-7.5 11.5 L-5.5 3.5 L-12 -2 L-3.5 -3 Z" fill="${filled?"#FFFDF8":"#D6C8B6"}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
        </g>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="${widgetId}">
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFDF8"/>
          <stop offset="100%" stop-color="#F5E9D6"/>
        </linearGradient>
      </defs>
      <rect x="14" y="28" width="392" height="256" rx="30" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="14" y="28" width="392" height="62" rx="26" fill="#C86D4A" stroke="${INK}" stroke-width="5.5"/>
        <rect x="92" y="14" width="22" height="36" rx="8" fill="#E8B858" stroke="${INK}" stroke-width="4"/>
        <rect x="306" y="14" width="22" height="36" rx="8" fill="#E8B858" stroke="${INK}" stroke-width="4"/>
        <line x1="56" y1="126" x2="364" y2="126" stroke="${INK}" stroke-width="3" opacity="0.2" stroke-linecap="round"/>
        ${stars}
        <rect x="64" y="224" width="292" height="22" rx="11" fill="#E9DEC9" stroke="${INK}" stroke-width="3.5"/>
        <rect x="64" y="224" width="210" height="22" rx="11" fill="#81B29A" stroke="${INK}" stroke-width="3.5"/>
      </g>
    </svg>`}return widgetId==="widget_sticker_celebration"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="${widgetId}">
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF4"/>
          <stop offset="100%" stop-color="#F7E4BD"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="392" height="272" rx="32" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M168 184 L144 264 L182 242 L204 266 L210 198 Z" fill="#E07A5F" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M252 184 L276 264 L238 242 L216 266 L210 198 Z" fill="#73AECF" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="210" cy="128" r="72" fill="#F2CC6B" stroke="${INK}" stroke-width="5.5"/>
        <circle cx="210" cy="128" r="54" fill="#FFFDF8" stroke="${INK}" stroke-width="4" stroke-dasharray="8 6"/>
        <path d="M210 86 L222 114 L252 116 L229 135 L236 164 L210 148 L184 164 L191 135 L168 116 L198 114 Z" fill="#E07A5F" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="96" cy="88" r="9" fill="#81B29A" stroke="${INK}" stroke-width="3"/>
        <circle cx="326" cy="96" r="8" fill="#EA9AB2" stroke="${INK}" stroke-width="3"/>
      </g>
    </svg>`:widgetId==="widget_parent_voice_note"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="${widgetId}">
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FDF8F4"/>
          <stop offset="100%" stop-color="#F2E2D8"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="392" height="272" rx="32" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="66" y="72" width="288" height="170" rx="22" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
        <path d="M70 84 L210 168 L350 84" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="210" cy="166" r="28" fill="#E07A5F" stroke="${INK}" stroke-width="4.5"/>
        <path d="M210 179 C197 169 193 160 197 154 C201 149 208 152 210 158 C212 152 219 149 223 154 C227 160 223 169 210 179 Z" fill="#FFFDF8"/>
        <path d="M126 52 Q210 26 294 52" fill="none" stroke="#81B29A" stroke-width="5" stroke-linecap="round"/>
        <path d="M156 64 Q210 46 264 64" fill="none" stroke="#73AECF" stroke-width="5" stroke-linecap="round"/>
      </g>
    </svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="${widgetId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#3E3B63"/>
        <stop offset="100%" stop-color="#282646"/>
      </linearGradient>
    </defs>
    <rect x="14" y="14" width="392" height="272" rx="32" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
    <g filter="url(#${fId})">
      <circle cx="90" cy="72" r="4.5" fill="#FFF7D6"/>
      <circle cx="332" cy="82" r="5" fill="#FFF7D6"/>
      <circle cx="294" cy="58" r="3.5" fill="#FFF7D6"/>
      <path d="M106 212 C78 212 72 174 102 162 C102 126 150 110 182 130 C206 104 260 110 274 144 C308 148 320 190 294 210 C282 216 128 216 106 212 Z" fill="#EDE6F7" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M168 170 Q178 178 188 170" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M222 170 Q232 178 242 170" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M196 184 Q205 191 214 184" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M276 86 L284 104 L304 106 L289 118 L293 137 L276 127 L259 137 L263 118 L248 106 L268 104 Z" fill="#F6D884" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    </g>
  </svg>`}function playGentleBellCue(){if(typeof window>"u")return;const AudioCtx=__bdsSes();if(AudioCtx)try{const ctx=new AudioCtx,now=ctx.currentTime;[523.25,659.25,783.99].forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine",osc.frequency.setValueAtTime(freq,now+i*.09),gain.gain.setValueAtTime(.001,now+i*.09),gain.gain.linearRampToValueAtTime(.08,now+i*.09+.02),gain.gain.exponentialRampToValueAtTime(8e-4,now+i*.09+.36),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+i*.09),osc.stop(now+i*.09+.38)})}catch{}}typeof window<"u"&&(window.BDS_PARENT_INSIGHTS_PACK45={PARENT_BANNERS_2,SKILL_MEDALLIONS_4,REWARD_FRAMES_4,renderParentBannerSvg,renderSkillMedallionSvg,renderRewardFrameSvg,playGentleBellCue})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},INK="#3D322C";function paperFilter(id){return`
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed="46" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.17  0 0 0 0.045 0" in="noise" result="grain"/>
      <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
    </filter>`}const MUSIC_STAGES_2=[{id:"stage_sunny_glade_concert",tr:"G\xFCne\u015Fli Orman Konser Sahnesi",en:"Sunny Forest Glade Concert Stage",mode:"day",descTr:"Ah\u015Fap k\xFCt\xFCk sahne, renkli bayraklar ve ku\u015Flar\u0131n e\u015Flik etti\u011Fi g\xFCnd\xFCz m\xFCzik \xE7ay\u0131r\u0131"},{id:"stage_firefly_lullaby_concert",tr:"Ate\u015Fb\xF6cekli Ak\u015Fam Ninni Sahnesi",en:"Firefly Evening Lullaby Stage",mode:"night",descTr:"K\xE2\u011F\u0131t fenerli, y\u0131ld\u0131zl\u0131 ve sakin ak\u015Fam m\xFCzik kutusu sahnesi"}],MUSIC_INSTRUMENTS_6=[{id:"inst_wood_xylophone",tr:"Ah\u015Fap Ksilofon",en:"Wooden Xylophone",noteFreq:523.25,wave:"triangle",accent:"#E07A5F",soundLabel:"T\u0131n-t\u0131n!"},{id:"inst_forest_drum",tr:"Orman Davulu",en:"Forest Drum",noteFreq:196,wave:"sine",accent:"#C99663",soundLabel:"G\xFCm-g\xFCm!"},{id:"inst_leaf_harp",tr:"Yaprak Arp\u0131",en:"Leaf Harp",noteFreq:659.25,wave:"sine",accent:"#81B29A",soundLabel:"Tring!"},{id:"inst_sun_tambourine",tr:"G\xFCne\u015F Tefi",en:"Sun Tambourine",noteFreq:783.99,wave:"triangle",accent:"#F2CC6B",soundLabel:"\u015E\u0131k\u0131r-\u015F\u0131k\u0131r!"},{id:"inst_bird_flute",tr:"Ku\u015F Fl\xFCt\xFC",en:"Bird Flute",noteFreq:880,wave:"sine",accent:"#73AECF",soundLabel:"F\xFC\xFC-f\xFC\xFCt!"},{id:"inst_star_kalimba",tr:"Y\u0131ld\u0131z Kalimba",en:"Star Kalimba",noteFreq:587.33,wave:"triangle",accent:"#B497D6",soundLabel:"Ding-dong!"}],MUSIC_CARDS_2=[{id:"card_happy_rhythm_loop",tr:"Ne\u015Feli Orman Ritmi",en:"Happy Forest Rhythm Card",notes:[523.25,659.25,783.99,659.25,880]},{id:"card_sleepy_lullaby_box",tr:"Y\u0131ld\u0131zl\u0131 Ninni Melodisi",en:"Starry Lullaby Melody Card",notes:[392,493.88,587.33,493.88,392]}];function renderMusicStageSvg(stageId,uid="p46"){const fId=`${uid}_${stageId}_paper`,gSky=`${uid}_${stageId}_sky`,gHill=`${uid}_${stageId}_hill`,isNight=stageId==="stage_firefly_lullaby_concert",sky1=isNight?"#2B3252":"#D9EFF9",sky2=isNight?"#444872":"#FDF4DF",hill1=isNight?"#4A635D":"#9DC7A4",hill2=isNight?"#394D4A":"#81B29A",skyAccent=isNight?`<path d="M1044 92 A46 46 0 1 0 1094 166 A36 36 0 1 1 1044 92 Z" fill="#F8DE8C" stroke="${INK}" stroke-width="4.5"/>
       <circle cx="240" cy="112" r="5" fill="#FFF7D6"/>
       <circle cx="480" cy="84" r="4" fill="#FFF7D6"/>
       <circle cx="820" cy="108" r="5" fill="#FFF7D6"/>
       <circle cx="340" cy="340" r="8" fill="#F8DE8C" opacity="0.65"/>
       <circle cx="940" cy="316" r="7" fill="#F8DE8C" opacity="0.65"/>`:`<circle cx="1056" cy="120" r="52" fill="#F6D57A" stroke="${INK}" stroke-width="4.5"/>
       <path d="M210 144 Q238 112 276 128 Q304 114 328 142 Q342 158 318 166 L204 166 Q188 160 210 144 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${stageId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gSky}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${sky1}"/>
        <stop offset="100%" stop-color="${sky2}"/>
      </linearGradient>
      <linearGradient id="${gHill}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${hill1}"/>
        <stop offset="100%" stop-color="${hill2}"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#${gSky})"/>
    <g filter="url(#${fId})">
      ${skyAccent}
      <!-- Soft Hills -->
      <path d="M0 444 Q320 352 640 426 T1280 402 L1280 720 L0 720 Z" fill="url(#${gHill})" stroke="${INK}" stroke-width="5"/>
      <!-- Wooden Arch & Lantern Bunting -->
      <path d="M180 540 L180 216 Q640 120 1100 216 L1100 540" fill="none" stroke="#B68557" stroke-width="20" stroke-linecap="round"/>
      <path d="M180 540 L180 216 Q640 120 1100 216 L1100 540" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="340" cy="196" r="22" fill="${isNight?"#F8D286":"#E07A5F"}" stroke="${INK}" stroke-width="4"/>
      <circle cx="490" cy="176" r="22" fill="#F2CC6B" stroke="${INK}" stroke-width="4"/>
      <circle cx="640" cy="168" r="24" fill="${isNight?"#FCE4A2":"#81B29A"}" stroke="${INK}" stroke-width="4"/>
      <circle cx="790" cy="176" r="22" fill="#73AECF" stroke="${INK}" stroke-width="4"/>
      <circle cx="940" cy="196" r="22" fill="${isNight?"#F8D286":"#B497D6"}" stroke="${INK}" stroke-width="4"/>
      <!-- Wooden Stage Deck -->
      <ellipse cx="640" cy="548" rx="456" ry="96" fill="#DFB684" stroke="${INK}" stroke-width="6"/>
      <ellipse cx="640" cy="534" rx="420" ry="74" fill="#ECD0A8" stroke="${INK}" stroke-width="4"/>
      <!-- Floating Musical Notes -->
      <g transform="translate(274 282)">
        <circle cx="0" cy="24" r="12" fill="#E07A5F" stroke="${INK}" stroke-width="3.5"/>
        <path d="M10 22 L10 -16 L36 -22 L36 14" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="26" cy="16" r="12" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
      </g>
      <g transform="translate(956 266)">
        <circle cx="0" cy="24" r="12" fill="#73AECF" stroke="${INK}" stroke-width="3.5"/>
        <path d="M10 22 L10 -16 L34 -10" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>
  </svg>`}function renderInstrumentSvg(instId,uid="p46"){const fId=`${uid}_${instId}_paper`,gBg=`${uid}_${instId}_bg`;let inner="";return instId==="inst_wood_xylophone"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFBF4"/>
          <stop offset="100%" stop-color="#F6E5D4"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="44" y="54" width="24" height="114" rx="10" fill="#E07A5F" stroke="${INK}" stroke-width="4.5"/>
        <rect x="74" y="64" width="24" height="94" rx="10" fill="#F2CC6B" stroke="${INK}" stroke-width="4.5"/>
        <rect x="104" y="72" width="24" height="78" rx="10" fill="#81B29A" stroke="${INK}" stroke-width="4.5"/>
        <rect x="134" y="80" width="24" height="62" rx="10" fill="#73AECF" stroke="${INK}" stroke-width="4.5"/>
        <rect x="164" y="88" width="22" height="46" rx="9" fill="#B497D6" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="56" cy="70" r="4" fill="#FFFDF8"/>
        <circle cx="86" cy="78" r="4" fill="#FFFDF8"/>
        <circle cx="116" cy="86" r="4" fill="#FFFDF8"/>
        <circle cx="146" cy="94" r="4" fill="#FFFDF8"/>
      </g>`:instId==="inst_forest_drum"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF5"/>
          <stop offset="100%" stop-color="#EFE0C8"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M54 90 L54 152 C54 172 166 172 166 152 L166 90 Z" fill="#D9825F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M54 114 L82 150 L110 112 L138 150 L166 114" fill="none" stroke="#F6E5C5" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="110" cy="90" rx="56" ry="24" fill="#FFF8EB" stroke="${INK}" stroke-width="5"/>
        <line x1="68" y1="52" x2="104" y2="86" stroke="#C5905B" stroke-width="8" stroke-linecap="round"/>
        <circle cx="64" cy="48" r="9" fill="#E07A5F" stroke="${INK}" stroke-width="3.5"/>
        <line x1="152" y1="52" x2="116" y2="86" stroke="#C5905B" stroke-width="8" stroke-linecap="round"/>
        <circle cx="156" cy="48" r="9" fill="#81B29A" stroke="${INK}" stroke-width="3.5"/>
      </g>`:instId==="inst_leaf_harp"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F5FBF7"/>
          <stop offset="100%" stop-color="#D7EBDD"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M62 164 C52 108 76 54 148 52 C164 52 168 72 156 84 C144 96 144 134 156 164 Z" fill="none" stroke="#C99663" stroke-width="14" stroke-linejoin="round"/>
        <path d="M62 164 C52 108 76 54 148 52 C164 52 168 72 156 84 C144 96 144 134 156 164 Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <line x1="86" y1="78" x2="86" y2="160" stroke="${INK}" stroke-width="3.5"/>
        <line x1="106" y1="64" x2="106" y2="160" stroke="${INK}" stroke-width="3.5"/>
        <line x1="126" y1="60" x2="126" y2="160" stroke="${INK}" stroke-width="3.5"/>
        <rect x="54" y="156" width="112" height="18" rx="9" fill="#81B29A" stroke="${INK}" stroke-width="4.5"/>
      </g>`:instId==="inst_sun_tambourine"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF2"/>
          <stop offset="100%" stop-color="#F8E6BA"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <circle cx="110" cy="110" r="62" fill="#FFFDF8" stroke="#D9A875" stroke-width="18"/>
        <circle cx="110" cy="110" r="71" fill="none" stroke="${INK}" stroke-width="5"/>
        <circle cx="110" cy="110" r="53" fill="none" stroke="${INK}" stroke-width="4"/>
        <circle cx="110" cy="38" r="10" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="174" cy="76" r="10" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="174" cy="144" r="10" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="110" cy="182" r="10" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="46" cy="144" r="10" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="46" cy="76" r="10" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="110" cy="110" r="24" fill="#F6D57A" stroke="${INK}" stroke-width="4"/>
      </g>`:instId==="inst_bird_flute"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F4FAFD"/>
          <stop offset="100%" stop-color="#D5EAF4"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})" transform="translate(110 110) rotate(-32)">
        <rect x="-78" y="-16" width="156" height="32" rx="14" fill="#73AECF" stroke="${INK}" stroke-width="5"/>
        <rect x="-56" y="-16" width="22" height="32" fill="#F2CC6B" stroke="${INK}" stroke-width="4"/>
        <circle cx="-12" cy="0" r="7" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="16" cy="0" r="7" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="44" cy="0" r="7" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
      </g>`:inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FAF7FD"/>
          <stop offset="100%" stop-color="#E6DCF4"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="44" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="54" y="48" width="112" height="128" rx="28" fill="#D5A679" stroke="${INK}" stroke-width="5.5"/>
        <circle cx="110" cy="126" r="24" fill="#6F4F39" stroke="${INK}" stroke-width="4"/>
        <rect x="66" y="64" width="88" height="12" rx="6" fill="#E8B858" stroke="${INK}" stroke-width="3.5"/>
        <line x1="80" y1="68" x2="80" y2="110" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>
        <line x1="95" y1="68" x2="95" y2="122" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>
        <line x1="110" y1="68" x2="110" y2="130" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>
        <line x1="125" y1="68" x2="125" y2="122" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>
        <line x1="140" y1="68" x2="140" y2="110" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>
      </g>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${instId}">${inner}</svg>`}function renderMusicCardSvg(cardId,uid="p46"){const fId=`${uid}_${cardId}_paper`,gBg=`${uid}_${cardId}_bg`,isLullaby=cardId==="card_sleepy_lullaby_box";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" width="420" height="260" role="img" aria-label="${cardId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${isLullaby?"#383861":"#FFFBF0"}"/>
        <stop offset="100%" stop-color="${isLullaby?"#242443":"#F4E4C8"}"/>
      </linearGradient>
    </defs>
    <rect x="12" y="12" width="396" height="236" rx="30" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
    <g filter="url(#${fId})">
      <path d="M56 164 Q130 96 210 144 T364 114" fill="none" stroke="${isLullaby?"#F8DE8C":"#E07A5F"}" stroke-width="7" stroke-linecap="round" stroke-dasharray="12 10"/>
      <circle cx="96" cy="136" r="22" fill="${isLullaby?"#B497D6":"#F2CC6B"}" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="210" cy="144" r="26" fill="${isLullaby?"#F8DE8C":"#81B29A"}" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="324" cy="122" r="22" fill="${isLullaby?"#73AECF":"#E07A5F"}" stroke="${INK}" stroke-width="4.5"/>
      <polygon points="198,130 228,144 198,158" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    </g>
  </svg>`}function playInstrumentNote(freq=523.25,wave="triangle"){if(typeof window>"u")return;const AudioCtx=__bdsSes();if(AudioCtx)try{const ctx=new AudioCtx,now=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=wave==="sine"?"sine":"triangle",osc.frequency.setValueAtTime(freq,now),freq<240&&osc.frequency.exponentialRampToValueAtTime(92,now+.18),gain.gain.setValueAtTime(.001,now),gain.gain.linearRampToValueAtTime(.14,now+.015),gain.gain.exponentialRampToValueAtTime(8e-4,now+.42),osc.connect(gain),gain.connect(ctx.destination),osc.start(now),osc.stop(now+.44)}catch{}}typeof window<"u"&&(window.BDS_MUSIC_STAGE_PACK46={MUSIC_STAGES_2,MUSIC_INSTRUMENTS_6,MUSIC_CARDS_2,renderMusicStageSvg,renderInstrumentSvg,renderMusicCardSvg,playInstrumentNote})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},INK="#3D322C";function paperFilter(id){return`
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" seed="47" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.17  0 0 0 0.045 0" in="noise" result="grain"/>
      <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
    </filter>`}const CALM_BACKDROPS_2=[{id:"calm_starry_bedroom",tr:"Y\u0131ld\u0131zl\u0131 Masal Yatak Odas\u0131",en:"Starry Storybook Bedroom",descTr:"K\u0131s\u0131k amber abajur, pencereden bakan hilal ve s\u0131cac\u0131k yorgan"},{id:"calm_cloud_sanctuary",tr:"Bulutlu Nefes Bah\xE7esi",en:"Cloud Breathing Sanctuary",descTr:"Yumu\u015Fak lavanta bulutlar\u0131 ve a\u011F\u0131r a\u011F\u0131r s\xFCz\xFClen ate\u015Fb\xF6cekleri"}],BEDTIME_STEPS_4=[{id:"step_cozy_pajama",tr:"Pijamalar\u0131 Giy",en:"Cozy Pajamas",cueTr:"Yumu\u015Fac\u0131k y\u0131ld\u0131zl\u0131 pijama haz\u0131r!"},{id:"step_brush_sparkle",tr:"Di\u015Fleri F\u0131r\xE7ala",en:"Brush Teeth",cueTr:"\u0130nci gibi tertemiz g\xFCl\xFCmseme!"},{id:"step_dim_lantern",tr:"I\u015F\u0131\u011F\u0131 K\u0131s",en:"Dim the Lantern",cueTr:"Oda tatl\u0131 bir ak\u015Fam \u0131\u015F\u0131\u011F\u0131na b\xFCr\xFCnd\xFC."},{id:"step_goodnight_hug",tr:"\u0130yi Geceler Sar\u0131lmas\u0131",en:"Goodnight Hug",cueTr:"Tatl\u0131 d\xFC\u015Fler seni bekliyor."}],BREATH_GUIDES_2=[{id:"breath_moon_balloon",tr:"5.2sn Nefes Balonu",en:"5.2s Breathing Moon Balloon"},{id:"breath_warm_lantern",tr:"Sakin Nefes Feneri",en:"Calm Breathing Lantern"}],LULLABY_WIDGETS_2=[{id:"widget_lullaby_music_box",tr:"Ninni M\xFCzik Kutusu",en:"Lullaby Music Box"},{id:"widget_firefly_sleep_jar",tr:"Ate\u015Fb\xF6ce\u011Fi Uyku Kavanozu",en:"Firefly Sleep Jar"}];function renderCalmBackdropSvg(backdropId,uid="p47"){const fId=`${uid}_${backdropId}_paper`,gSky=`${uid}_${backdropId}_sky`;return backdropId==="calm_starry_bedroom"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${backdropId}">
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gSky}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#292B47"/>
          <stop offset="100%" stop-color="#3E3B63"/>
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#${gSky})"/>
      <g filter="url(#${fId})">
        <!-- Arched Night Window -->
        <path d="M128 370 L128 190 A120 120 0 0 1 368 190 L368 370 Z" fill="#1D2038" stroke="${INK}" stroke-width="6"/>
        <path d="M262 128 A42 42 0 1 0 304 196 A32 32 0 1 1 262 128 Z" fill="#F8DE8C" stroke="${INK}" stroke-width="4"/>
        <circle cx="196" cy="170" r="4.5" fill="#FFF7D6"/>
        <circle cx="218" cy="242" r="3.5" fill="#FFF7D6"/>
        <circle cx="316" cy="248" r="4" fill="#FFF7D6"/>
        <line x1="248" y1="74" x2="248" y2="370" stroke="${INK}" stroke-width="5"/>
        <line x1="128" y1="240" x2="368" y2="240" stroke="${INK}" stroke-width="5"/>
        <!-- Warm Nightstand Lamp (Right) -->
        <circle cx="1060" cy="256" r="144" fill="#F8D286" opacity="0.18"/>
        <path d="M1006 278 L1030 202 L1090 202 L1114 278 Z" fill="#F6D587" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <rect x="1048" y="278" width="24" height="104" rx="10" fill="#C99663" stroke="${INK}" stroke-width="4.5"/>
        <rect x="978" y="382" width="164" height="170" rx="20" fill="#9E7354" stroke="${INK}" stroke-width="5.5"/>
        <!-- Cozy Storybook Bed -->
        <rect x="336" y="424" width="596" height="162" rx="34" fill="#B58A63" stroke="${INK}" stroke-width="6"/>
        <rect x="372" y="394" width="156" height="72" rx="28" fill="#FFF7EB" stroke="${INK}" stroke-width="5"/>
        <path d="M472 418 Q686 382 912 424 L912 560 Q686 576 472 560 Z" fill="#8C7EB5" stroke="${INK}" stroke-width="5.5"/>
        <circle cx="576" cy="482" r="10" fill="#F6D884" opacity="0.8"/>
        <circle cx="708" cy="464" r="10" fill="#F6D884" opacity="0.8"/>
        <circle cx="826" cy="496" r="10" fill="#F6D884" opacity="0.8"/>
        <!-- Wooden Floor -->
        <rect x="0" y="576" width="1280" height="144" fill="#634B3D" stroke="${INK}" stroke-width="5"/>
      </g>
    </svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${backdropId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gSky}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#272A48"/>
        <stop offset="100%" stop-color="#4A4573"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#${gSky})"/>
    <g filter="url(#${fId})">
      <circle cx="244" cy="134" r="5" fill="#FFF7D6"/>
      <circle cx="520" cy="96" r="4.5" fill="#FFF7D6"/>
      <circle cx="944" cy="118" r="5.5" fill="#FFF7D6"/>
      <circle cx="1120" cy="212" r="4" fill="#FFF7D6"/>
      <circle cx="640" cy="316" r="184" fill="#F8DE8C" opacity="0.1"/>
      <path d="M120 620 C40 620 26 510 112 486 C126 392 246 356 322 414 C382 346 520 364 556 446 C648 450 676 556 602 616 Z" fill="#6D6699" stroke="${INK}" stroke-width="5"/>
      <path d="M680 636 C610 636 594 532 674 510 C686 418 810 384 888 438 C948 374 1094 388 1134 470 C1222 476 1252 576 1180 634 Z" fill="#8177AB" stroke="${INK}" stroke-width="5"/>
    </g>
  </svg>`}function renderBedtimeStepSvg(stepId,uid="p47"){const fId=`${uid}_${stepId}_paper`,gBg=`${uid}_${stepId}_bg`;let inner="";return stepId==="step_cozy_pajama"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F6F2FC"/>
          <stop offset="100%" stop-color="#DDD4F0"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M72 68 L94 56 L126 56 L148 68 L170 98 L148 112 L140 98 L140 162 L80 162 L80 98 L72 112 L50 98 Z" fill="#9A8AC4" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <line x1="110" y1="68" x2="110" y2="160" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="94" cy="108" r="7" fill="#F8DE8C"/>
        <circle cx="126" cy="132" r="7" fill="#F8DE8C"/>
      </g>`:stepId==="step_brush_sparkle"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F3FAFD"/>
          <stop offset="100%" stop-color="#D4EBF4"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})" transform="translate(110 112) rotate(-28)">
        <rect x="-70" y="-8" width="136" height="18" rx="9" fill="#81B29A" stroke="${INK}" stroke-width="4.5"/>
        <rect x="24" y="-30" width="42" height="22" rx="7" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
        <path d="M22 -30 C30 -44 52 -46 62 -32 Z" fill="#73AECF" stroke="${INK}" stroke-width="3.5"/>
      </g>
      <circle cx="66" cy="70" r="7" fill="#F8DE8C" stroke="${INK}" stroke-width="2.5"/>`:stepId==="step_dim_lantern"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF0"/>
          <stop offset="100%" stop-color="#F5DFAC"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M88 54 Q110 34 132 54" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="74" y="54" width="72" height="14" rx="7" fill="#C99663" stroke="${INK}" stroke-width="4"/>
        <ellipse cx="110" cy="114" rx="44" ry="48" fill="#F6D07C" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="110" cy="114" rx="20" ry="44" fill="#FCE8B2" opacity="0.7"/>
        <rect x="78" y="158" width="64" height="14" rx="7" fill="#C99663" stroke="${INK}" stroke-width="4"/>
      </g>`:inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFF8F5"/>
          <stop offset="100%" stop-color="#F4DFD8"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M110 158 C70 130 52 102 58 80 C64 58 92 56 110 78 C128 56 156 58 162 80 C168 102 150 130 110 158 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M98 92 A18 18 0 1 0 118 118 A13 13 0 1 1 98 92 Z" fill="#F8DE8C" stroke="${INK}" stroke-width="3"/>
      </g>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${stepId}">${inner}</svg>`}function renderBreathGuideSvg(guideId,uid="p47"){const fId=`${uid}_${guideId}_paper`,gOrb=`${uid}_${guideId}_orb`;return guideId==="breath_moon_balloon"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 360" width="320" height="360" role="img" aria-label="${guideId}">
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gOrb}" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stop-color="#FCEBB6"/>
          <stop offset="100%" stop-color="#E7B96E"/>
        </radialGradient>
      </defs>
      <g filter="url(#${fId})">
        <circle cx="160" cy="148" r="118" fill="#F8DE8C" opacity="0.2"/>
        <circle cx="160" cy="148" r="92" fill="url(#${gOrb})" stroke="${INK}" stroke-width="6"/>
        <path d="M130 144 Q142 154 154 144" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M168 144 Q180 154 192 144" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M150 166 Q160 176 170 166" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="122" cy="160" r="8" fill="#EA9AB2" opacity="0.6"/>
        <circle cx="198" cy="160" r="8" fill="#EA9AB2" opacity="0.6"/>
        <path d="M148 240 L172 240 L164 256 L156 256 Z" fill="#C86D4A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M160 256 Q142 296 164 336" fill="none" stroke="#F6E5C5" stroke-width="4.5" stroke-linecap="round"/>
      </g>
    </svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 360" width="320" height="360" role="img" aria-label="${guideId}">
    <defs>
      ${paperFilter(fId)}
      <radialGradient id="${gOrb}" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="#FCE7A9"/>
        <stop offset="100%" stop-color="#E2A463"/>
      </radialGradient>
    </defs>
    <g filter="url(#${fId})">
      <line x1="160" y1="14" x2="160" y2="74" stroke="#F6E5C5" stroke-width="5" stroke-linecap="round"/>
      <rect x="116" y="72" width="88" height="20" rx="10" fill="#B68557" stroke="${INK}" stroke-width="4.5"/>
      <ellipse cx="160" cy="186" rx="88" ry="96" fill="url(#${gOrb})" stroke="${INK}" stroke-width="6"/>
      <ellipse cx="160" cy="186" rx="44" ry="92" fill="none" stroke="${INK}" stroke-width="3.5" opacity="0.35"/>
      <rect x="122" y="278" width="76" height="20" rx="10" fill="#B68557" stroke="${INK}" stroke-width="4.5"/>
      <path d="M160 298 L160 338" stroke="#E07A5F" stroke-width="8" stroke-linecap="round"/>
    </g>
  </svg>`}function renderLullabyWidgetSvg(widgetId,uid="p47"){const fId=`${uid}_${widgetId}_paper`,gBg=`${uid}_${widgetId}_bg`;return widgetId==="widget_lullaby_music_box"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" width="400" height="280" role="img" aria-label="${widgetId}">
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#3E3B63"/>
          <stop offset="100%" stop-color="#282646"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="376" height="256" rx="30" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="96" y="120" width="208" height="106" rx="22" fill="#D5A679" stroke="${INK}" stroke-width="5.5"/>
        <rect x="116" y="138" width="168" height="70" rx="14" fill="#F6E5C5" stroke="${INK}" stroke-width="4"/>
        <circle cx="200" cy="173" r="22" fill="#F2CC6B" stroke="${INK}" stroke-width="4"/>
        <path d="M304 166 L340 166 L340 144" fill="none" stroke="#F2CC6B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="200" cy="76" r="22" fill="#F8DE8C" stroke="${INK}" stroke-width="4"/>
        <circle cx="144" cy="84" r="6" fill="#FFF7D6"/>
        <circle cx="256" cy="80" r="7" fill="#FFF7D6"/>
      </g>
    </svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" width="400" height="280" role="img" aria-label="${widgetId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#303559"/>
        <stop offset="100%" stop-color="#1E223B"/>
      </linearGradient>
    </defs>
    <rect x="12" y="12" width="376" height="256" rx="30" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
    <g filter="url(#${fId})">
      <rect x="150" y="42" width="100" height="24" rx="10" fill="#C99663" stroke="${INK}" stroke-width="4.5"/>
      <rect x="124" y="66" width="152" height="172" rx="38" fill="#89B4CE" fill-opacity="0.28" stroke="#E8F1F7" stroke-width="5"/>
      <circle cx="176" cy="128" r="14" fill="#FCE59B" opacity="0.85"/>
      <circle cx="226" cy="166" r="12" fill="#FCE59B" opacity="0.85"/>
      <circle cx="186" cy="196" r="10" fill="#FCE59B" opacity="0.75"/>
      <circle cx="218" cy="112" r="8" fill="#FCE59B" opacity="0.75"/>
    </g>
  </svg>`}function playLullabyChime(){if(typeof window>"u")return;const AudioCtx=__bdsSes();if(AudioCtx)try{const ctx=new AudioCtx,now=ctx.currentTime;[392,493.88,587.33,493.88].forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine",osc.frequency.setValueAtTime(freq,now+i*.24),gain.gain.setValueAtTime(.001,now+i*.24),gain.gain.linearRampToValueAtTime(.06,now+i*.24+.04),gain.gain.exponentialRampToValueAtTime(8e-4,now+i*.24+.55),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+i*.24),osc.stop(now+i*.24+.58)})}catch{}}typeof window<"u"&&(window.BDS_BEDTIME_SANCTUARY_PACK47={CALM_BACKDROPS_2,BEDTIME_STEPS_4,BREATH_GUIDES_2,LULLABY_WIDGETS_2,renderCalmBackdropSvg,renderBedtimeStepSvg,renderBreathGuideSvg,renderLullabyWidgetSvg,playLullabyChime})})(),(function(){"use strict";const INK="#3D322C";function paperFilter(id){return`
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed="48" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.17  0 0 0 0.045 0" in="noise" result="grain"/>
      <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
    </filter>`}const WORKSHOP_DOORS_4=[{id:"door_tailor_atelier",tr:"Masal Terzisi",en:"Storybook Tailor Workshop",subtitleTr:"\u015Eapka, pelerin ve ne\u015Feli kuma\u015Flar se\xE7",accent:"#B497D6",actionLabel:"Yeni Kombin Dene",resultText:"Umi y\u0131ld\u0131zl\u0131 lavanta pelerinini giydi ve etraf\u0131nda d\xF6nd\xFC!"},{id:"door_magic_garage",tr:"Sihirli Garaj",en:"Magic Car Wash & Garage",subtitleTr:"\xC7amurlu itfaiyeyi k\xF6p\xFCklerle y\u0131ka",accent:"#73AECF",actionLabel:"K\xF6p\xFCkle Y\u0131ka",resultText:"F\u0131\u015F\u015F\u015F! \u0130tfaiye kamyonu p\u0131r\u0131l p\u0131r\u0131l parlad\u0131, kornas\u0131 \xE7ald\u0131!"},{id:"door_warm_bakery",tr:"S\u0131cak F\u0131r\u0131n",en:"Warm Bakery Kitchen",subtitleTr:"Tar\xE7\u0131nl\u0131 y\u0131ld\u0131z kurabiye pi\u015Fir",accent:"#E07A5F",actionLabel:"Kurabiye Pi\u015Fir",resultText:"Ding! Mis gibi vanilyal\u0131 y\u0131ld\u0131z kurabiyeler f\u0131r\u0131ndan \xE7\u0131kt\u0131!"},{id:"door_origami_desk",tr:"Origami Masas\u0131",en:"Paper Origami Table",subtitleTr:"Renkli k\xE2\u011F\u0131ttan tekne ve ku\u015F katla",accent:"#81B29A",actionLabel:"K\xE2\u011F\u0131t Tekne Katla",resultText:"Kat-kat-kat! Mavi k\xE2\u011F\u0131t teknen derede s\xFCz\xFClmeye haz\u0131r!"}],GALLERY_FRAMES_2=[{id:"gallery_wall_banner",tr:"\xC7ocuk Sanat Sergisi Duvar\u0131",en:"Child Art Gallery Wall Banner"},{id:"gallery_wooden_frame",tr:"Ah\u015Fap Sergi \xC7er\xE7evesi",en:"Wooden Keepsake Frame"}],CELEBRATION_BADGES_4=[{id:"celebrate_new_sticker",tr:"Yeni \xC7\u0131kartma Kazand\u0131n",en:"New Sticker Earned"},{id:"celebrate_town_secret",tr:"Kasaba S\xFCrprizi Bulundu",en:"Town Secret Found"},{id:"celebrate_kindness_leaf",tr:"\u0130yilik Yapra\u011F\u0131 A\xE7t\u0131",en:"Kindness Leaf Bloomed"},{id:"celebrate_music_encore",tr:"Orman Alk\u0131\u015F\u0131",en:"Forest Encore"}];function renderWorkshopDoorSvg(doorId,uid="p48"){const fId=`${uid}_${doorId}_paper`,gBg=`${uid}_${doorId}_bg`;let inner="";return doorId==="door_tailor_atelier"?inner=`
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FAF6FD"/>
          <stop offset="100%" stop-color="#E7DDF4"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="396" height="276" rx="34" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M116 264 L116 140 A94 94 0 0 1 304 140 L304 264 Z" fill="#B497D6" stroke="${INK}" stroke-width="5.5"/>
        <path d="M138 264 L138 144 A72 72 0 0 1 282 144 L282 264 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>
        <!-- Tailor Dress & Star Cape -->
        <path d="M188 124 L232 124 L254 226 L166 226 Z" fill="#EA9AB2" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M188 124 C196 106 224 106 232 124" fill="none" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="210" cy="172" r="14" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <!-- Spool & Button -->
        <rect x="64" y="176" width="36" height="44" rx="8" fill="#E07A5F" stroke="${INK}" stroke-width="4"/>
        <circle cx="344" cy="196" r="18" fill="#81B29A" stroke="${INK}" stroke-width="4"/>
      </g>`:doorId==="door_magic_garage"?inner=`
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#F2FAFD"/>
          <stop offset="100%" stop-color="#D4EBF4"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="396" height="276" rx="34" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M84 120 L210 54 L336 120 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
        <rect x="102" y="120" width="216" height="142" rx="14" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
        <!-- Cute Firetruck inside Garage -->
        <rect x="136" y="164" width="144" height="64" rx="16" fill="#E07A5F" stroke="${INK}" stroke-width="4.5"/>
        <rect x="220" y="174" width="44" height="26" rx="8" fill="#C9E9F6" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="168" cy="232" r="18" fill="#52463F" stroke="${INK}" stroke-width="4"/>
        <circle cx="248" cy="232" r="18" fill="#52463F" stroke="${INK}" stroke-width="4"/>
        <!-- Soap Bubbles -->
        <circle cx="144" cy="144" r="14" fill="#FFFFFF" stroke="#73AECF" stroke-width="3.5"/>
        <circle cx="176" cy="136" r="10" fill="#FFFFFF" stroke="#73AECF" stroke-width="3"/>
        <circle cx="282" cy="148" r="13" fill="#FFFFFF" stroke="#73AECF" stroke-width="3.5"/>
      </g>`:doorId==="door_warm_bakery"?inner=`
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFBF2"/>
          <stop offset="100%" stop-color="#F6E3CA"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="396" height="276" rx="34" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <!-- Striped Awning -->
        <path d="M84 114 Q115 138 146 114 Q177 138 208 114 Q239 138 270 114 Q301 138 336 114 L326 68 L94 68 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <rect x="108" y="122" width="204" height="136" rx="18" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
        <!-- Smiling Cupcake / Cookie -->
        <path d="M164 202 L256 202 L244 246 L176 246 Z" fill="#E6B884" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M156 202 C156 164 190 144 210 148 C230 144 264 164 264 202 Z" fill="#EA9AB2" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="210" cy="142" r="12" fill="#E07A5F" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="196" cy="184" r="3.5" fill="${INK}"/>
        <circle cx="224" cy="184" r="3.5" fill="${INK}"/>
        <path d="M204 192 Q210 198 216 192" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      </g>`:inner=`
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#F5FBF6"/>
          <stop offset="100%" stop-color="#D7EBDD"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="396" height="276" rx="34" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M56 226 Q134 202 210 224 T364 218 L364 266 L56 266 Z" fill="#9BD0E6" stroke="${INK}" stroke-width="4.5"/>
        <!-- Origami Paper Boat -->
        <polygon points="122,196 298,196 266,236 154,236" fill="#FFFDF8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <polygon points="210,82 266,196 154,196" fill="#F2CC6B" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <line x1="210" y1="82" x2="210" y2="196" stroke="${INK}" stroke-width="4"/>
        <!-- Origami Paper Bird -->
        <polygon points="94,104 134,88 122,126" fill="#EA9AB2" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
        <polygon points="294,102 336,88 318,128" fill="#81B29A" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      </g>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="${doorId}">${inner}</svg>`}function renderGalleryFrameSvg(frameId,uid="p48"){const fId=`${uid}_${frameId}_paper`,gBg=`${uid}_${frameId}_bg`;return frameId==="gallery_wall_banner"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 320" width="1200" height="320" role="img" aria-label="${frameId}">
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#FDF7EC"/>
          <stop offset="100%" stop-color="#F2E4D0"/>
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="1184" height="304" rx="34" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <path d="M44 74 Q600 132 1156 74" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <rect x="148" y="92" width="136" height="156" rx="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" transform="rotate(-4 216 170)"/>
        <circle cx="216" cy="158" r="30" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
        <rect x="532" y="106" width="136" height="156" rx="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>
        <path d="M562 214 Q600 156 638 214 Z" fill="#81B29A" stroke="${INK}" stroke-width="3.5"/>
        <rect x="916" y="92" width="136" height="156" rx="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" transform="rotate(4 984 170)"/>
        <path d="M956 176 A28 28 0 0 1 1012 176" fill="none" stroke="#E07A5F" stroke-width="9" stroke-linecap="round"/>
      </g>
    </svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" width="360" height="360" role="img" aria-label="${frameId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#E4BA89"/>
        <stop offset="100%" stop-color="#C5935F"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fId})">
      <rect x="18" y="18" width="324" height="324" rx="34" fill="url(#${gBg})" stroke="${INK}" stroke-width="6"/>
      <rect x="46" y="46" width="268" height="268" rx="20" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="180" cy="30" r="7" fill="#F2CC6B" stroke="${INK}" stroke-width="3"/>
    </g>
  </svg>`}function renderCelebrationBadgeSvg(badgeId,uid="p48"){const fId=`${uid}_${badgeId}_paper`,gBg=`${uid}_${badgeId}_bg`,palette=badgeId==="celebrate_new_sticker"?["#FFFDF2","#F7E3B4","#E07A5F"]:badgeId==="celebrate_town_secret"?["#F3FAFD","#D4EBF4","#73AECF"]:badgeId==="celebrate_kindness_leaf"?["#F4FBF6","#D6EBDD","#81B29A"]:["#FAF6FD","#E7DDF4","#B497D6"],icon=badgeId==="celebrate_new_sticker"?`<path d="M110 52 L126 90 L166 94 L135 120 L144 160 L110 139 L76 160 L85 120 L54 94 L94 90 Z" fill="#F2CC6B" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`:badgeId==="celebrate_town_secret"?`<circle cx="110" cy="108" r="46" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/><polygon points="110,72 124,108 110,144 96,108" fill="#E07A5F" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`:badgeId==="celebrate_kindness_leaf"?`<path d="M68 152 C68 92 108 58 158 60 C158 116 124 156 68 152 Z" fill="#81B29A" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M68 152 L134 86" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`:`<circle cx="86" cy="138" r="18" fill="#E07A5F" stroke="${INK}" stroke-width="4.5"/><path d="M102 134 L102 72 L148 62 L148 122" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="132" cy="126" r="18" fill="#F2CC6B" stroke="${INK}" stroke-width="4.5"/>`;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${badgeId}">
    <defs>
      ${paperFilter(fId)}
      <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="${palette[0]}"/>
        <stop offset="100%" stop-color="${palette[1]}"/>
      </radialGradient>
    </defs>
    <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
    <g filter="url(#${fId})">
      ${icon}
      <circle cx="52" cy="64" r="6" fill="${palette[2]}" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="168" cy="156" r="6" fill="#F2CC6B" stroke="${INK}" stroke-width="2.5"/>
    </g>
  </svg>`}typeof window<"u"&&(window.BDS_WORKSHOPS_GALLERY_PACK48={WORKSHOP_DOORS_4,GALLERY_FRAMES_2,CELEBRATION_BADGES_4,renderWorkshopDoorSvg,renderGalleryFrameSvg,renderCelebrationBadgeSvg})})(),(function(){"use strict";const INK="#3D322C";function paperFilter(id){return`
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed="49" result="noise"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.17  0 0 0 0.045 0" in="noise" result="grain"/>
      <feComposite in="grain" in2="SourceGraphic" operator="atop"/>
    </filter>`}const GARAGE_TAILOR_SCENES_2=[{id:"scene_bubble_wash_bay",tr:"K\xF6p\xFCkl\xFC Sihirli Garaj \u0130stasyonu",en:"Bubble Magic Wash Bay",descTr:"G\xF6kku\u015Fa\u011F\u0131 k\xF6p\xFCk kemeri, s\u0131cak su damlalar\u0131 ve parlak y\u0131kama pisti"},{id:"scene_tailor_mirror_stage",tr:"Kadife Masal Terzisi Aynas\u0131",en:"Velvet Storybook Tailor Mirror",descTr:"Y\u0131ld\u0131zl\u0131 ah\u015Fap boy aynas\u0131, pastel kuma\u015F toplar\u0131 ve kurdeleli giyinme k\xF6\u015Fesi"}],GARAGE_TAILOR_TOOLS_4=[{id:"tool_soap_sponge",tr:"K\xF6p\xFCk S\xFCngeri",en:"Sudsy Sponge",accent:"#F2CC6B",noteFreq:523.25},{id:"tool_rainbow_hose",tr:"Ya\u011Fmur Hortumu",en:"Gentle Water Hose",accent:"#73AECF",noteFreq:587.33},{id:"tool_golden_scissors",tr:"Yuvarlak Terzi Makas\u0131",en:"Safe Craft Scissors",accent:"#E07A5F",noteFreq:659.25},{id:"tool_star_ribbon_spool",tr:"Y\u0131ld\u0131zl\u0131 Kurdele",en:"Star Ribbon Spool",accent:"#B497D6",noteFreq:783.99}],GARAGE_TAILOR_ITEMS_4=[{id:"item_rainbow_cape",tr:"G\xF6kku\u015Fa\u011F\u0131 Pelerini",en:"Rainbow Cape",slot:"cape",color:"#E07A5F"},{id:"item_explorer_hat",tr:"K\xE2\u015Fif \u015Eapkas\u0131",en:"Explorer Hat",slot:"hat",color:"#81B29A"},{id:"item_star_crown",tr:"Y\u0131ld\u0131z Tac\u0131",en:"Star Crown",slot:"hat",color:"#F2CC6B"},{id:"item_sparkle_firetruck",tr:"P\u0131r\u0131l \u0130tfaiye",en:"Sparkling Firetruck",slot:"vehicle",color:"#D96B52"}];function renderGarageTailorSceneSvg(sceneId,uid="p49"){const fId=`${uid}_${sceneId}_paper`,gBg=`${uid}_${sceneId}_bg`;return sceneId==="scene_bubble_wash_bay"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
      <defs>
        ${paperFilter(fId)}
        <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#E7F5FB"/>
          <stop offset="100%" stop-color="#FDF7EB"/>
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#${gBg})"/>
      <g filter="url(#${fId})">
        <!-- Wash Bay Rainbow Arch -->
        <path d="M180 540 L180 260 A460 220 0 0 1 1100 260 L1100 540" fill="none" stroke="#E07A5F" stroke-width="26" stroke-linecap="round"/>
        <path d="M210 540 L210 266 A430 194 0 0 1 1070 266 L1070 540" fill="none" stroke="#F2CC6B" stroke-width="22" stroke-linecap="round"/>
        <path d="M238 540 L238 272 A402 168 0 0 1 1042 272 L1042 540" fill="none" stroke="#73AECF" stroke-width="20" stroke-linecap="round"/>
        <path d="M168 540 L168 256 A472 232 0 0 1 1112 256 L1112 540" fill="none" stroke="${INK}" stroke-width="5"/>
        <!-- Wet Clean Floor -->
        <path d="M0 536 L1280 536 L1280 720 L0 720 Z" fill="#D5EAEF" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="640" cy="604" rx="340" ry="44" fill="#B6DCE6" opacity="0.65"/>
        <!-- Floating Soap Bubbles -->
        <circle cx="290" cy="212" r="28" fill="#FFFFFF" fill-opacity="0.72" stroke="#73AECF" stroke-width="4"/>
        <circle cx="980" cy="196" r="34" fill="#FFFFFF" fill-opacity="0.72" stroke="#73AECF" stroke-width="4"/>
        <circle cx="348" cy="316" r="18" fill="#FFFFFF" fill-opacity="0.78" stroke="#73AECF" stroke-width="3.5"/>
        <circle cx="932" cy="304" r="22" fill="#FFFFFF" fill-opacity="0.78" stroke="#73AECF" stroke-width="3.5"/>
        <circle cx="640" cy="140" r="24" fill="#FFFFFF" fill-opacity="0.75" stroke="#73AECF" stroke-width="4"/>
      </g>
    </svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
    <defs>
      ${paperFilter(fId)}
      <linearGradient id="${gBg}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FBF5FD"/>
        <stop offset="100%" stop-color="#EFE4F4"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#${gBg})"/>
    <g filter="url(#${fId})">
      <!-- Wooden Floor -->
      <rect x="0" y="544" width="1280" height="176" fill="#DEC099" stroke="${INK}" stroke-width="5"/>
      <!-- Soft Velvet Curtains -->
      <path d="M0 0 L240 0 Q190 290 120 544 L0 544 Z" fill="#C49ED1" stroke="${INK}" stroke-width="5"/>
      <path d="M1280 0 L1040 0 Q1090 290 1160 544 L1280 544 Z" fill="#C49ED1" stroke="${INK}" stroke-width="5"/>
      <!-- Center Arched Storybook Mirror -->
      <path d="M404 568 L404 256 A236 184 0 0 1 876 256 L876 568 Z" fill="#E3BA82" stroke="${INK}" stroke-width="6"/>
      <path d="M434 552 L434 260 A206 154 0 0 1 846 260 L846 552 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>
      <!-- Mirror Sparkle Diagonal -->
      <path d="M484 224 L560 156 M484 268 L600 164" stroke="#E7DDF4" stroke-width="10" stroke-linecap="round"/>
      <!-- Pastel Fabric Rolls (Left) -->
      <rect x="196" y="420" width="140" height="44" rx="22" fill="#EA9AB2" stroke="${INK}" stroke-width="4.5"/>
      <rect x="212" y="468" width="140" height="44" rx="22" fill="#81B29A" stroke="${INK}" stroke-width="4.5"/>
      <rect x="196" y="516" width="140" height="44" rx="22" fill="#F2CC6B" stroke="${INK}" stroke-width="4.5"/>
      <!-- Round Rug -->
      <ellipse cx="640" cy="618" rx="276" ry="52" fill="#F4DCE4" stroke="${INK}" stroke-width="4.5"/>
    </g>
  </svg>`}function renderGarageTailorToolSvg(toolId,uid="p49"){const fId=`${uid}_${toolId}_paper`,gBg=`${uid}_${toolId}_bg`;let inner="";return toolId==="tool_soap_sponge"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF2"/>
          <stop offset="100%" stop-color="#F7E5B8"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="52" y="72" width="116" height="80" rx="24" fill="#F4CC6A" stroke="${INK}" stroke-width="5"/>
        <circle cx="84" cy="102" r="7" fill="#DDA946"/>
        <circle cx="122" cy="126" r="8" fill="#DDA946"/>
        <circle cx="142" cy="96" r="6" fill="#DDA946"/>
        <circle cx="72" cy="66" r="14" fill="#FFFFFF" stroke="#73AECF" stroke-width="3.5"/>
        <circle cx="96" cy="56" r="10" fill="#FFFFFF" stroke="#73AECF" stroke-width="3.5"/>
        <circle cx="146" cy="64" r="12" fill="#FFFFFF" stroke="#73AECF" stroke-width="3.5"/>
      </g>`:toolId==="tool_rainbow_hose"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F3FAFD"/>
          <stop offset="100%" stop-color="#D4EBF4"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <path d="M56 156 C56 116 96 116 112 94" fill="none" stroke="#81B29A" stroke-width="18" stroke-linecap="round"/>
        <path d="M56 156 C56 116 96 116 112 94" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <rect x="100" y="72" width="38" height="28" rx="10" fill="#E07A5F" stroke="${INK}" stroke-width="4.5" transform="rotate(-35 119 86)"/>
        <path d="M144 68 L168 54 M152 86 L178 82 M146 104 L168 114" stroke="#73AECF" stroke-width="6" stroke-linecap="round"/>
      </g>`:toolId==="tool_golden_scissors"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFF9F5"/>
          <stop offset="100%" stop-color="#F6DFD5"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <line x1="82" y1="126" x2="156" y2="62" stroke="#D9E2E8" stroke-width="14" stroke-linecap="round"/>
        <line x1="82" y1="126" x2="156" y2="62" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="94" y1="138" x2="164" y2="100" stroke="#D9E2E8" stroke-width="14" stroke-linecap="round"/>
        <line x1="94" y1="138" x2="164" y2="100" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="66" cy="134" r="18" fill="none" stroke="#E07A5F" stroke-width="9"/>
        <circle cx="66" cy="134" r="18" fill="none" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="94" cy="160" r="18" fill="none" stroke="#E07A5F" stroke-width="9"/>
        <circle cx="94" cy="160" r="18" fill="none" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="118" cy="104" r="6" fill="#F2CC6B" stroke="${INK}" stroke-width="3"/>
      </g>`:inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FAF6FD"/>
          <stop offset="100%" stop-color="#E7DDF4"/>
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#${gBg})" stroke="${INK}" stroke-width="5.5"/>
      <g filter="url(#${fId})">
        <rect x="66" y="54" width="88" height="18" rx="9" fill="#D5A679" stroke="${INK}" stroke-width="4.5"/>
        <rect x="66" y="148" width="88" height="18" rx="9" fill="#D5A679" stroke="${INK}" stroke-width="4.5"/>
        <rect x="76" y="72" width="68" height="76" rx="10" fill="#B497D6" stroke="${INK}" stroke-width="4.5"/>
        <path d="M110 88 L116 102 L131 104 L120 114 L123 128 L110 121 L97 128 L100 114 L89 104 L104 102 Z" fill="#F2CC6B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      </g>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${toolId}">${inner}</svg>`}function renderGarageTailorItemSvg(itemId,uid="p49"){const fId=`${uid}_${itemId}_paper`,gBg=`${uid}_${itemId}_bg`;let inner="";return itemId==="item_rainbow_cape"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF8"/>
          <stop offset="100%" stop-color="#F6E5D4"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="42" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <path d="M78 62 Q110 78 142 62 L170 166 Q110 184 50 166 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M62 146 Q110 160 158 146" fill="none" stroke="#F2CC6B" stroke-width="9" stroke-linecap="round"/>
        <path d="M66 132 Q110 144 154 132" fill="none" stroke="#81B29A" stroke-width="8" stroke-linecap="round"/>
        <circle cx="110" cy="68" r="10" fill="#F2CC6B" stroke="${INK}" stroke-width="3.5"/>
      </g>`:itemId==="item_explorer_hat"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F5FBF6"/>
          <stop offset="100%" stop-color="#D7EBDD"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="42" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <ellipse cx="110" cy="136" rx="74" ry="22" fill="#81B29A" stroke="${INK}" stroke-width="5"/>
        <path d="M64 132 C64 76 156 76 156 132 Z" fill="#92BE9F" stroke="${INK}" stroke-width="5"/>
        <path d="M64 122 Q110 134 156 122" fill="none" stroke="#F2CC6B" stroke-width="10" stroke-linecap="round"/>
      </g>`:itemId==="item_star_crown"?inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFDF2"/>
          <stop offset="100%" stop-color="#F7E5B8"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="42" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <path d="M46 152 L58 84 L92 116 L110 64 L128 116 L162 84 L174 152 Z" fill="#F4CC6A" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
        <circle cx="110" cy="126" r="10" fill="#E07A5F" stroke="${INK}" stroke-width="3.5"/>
        <circle cx="76" cy="132" r="7" fill="#73AECF" stroke="${INK}" stroke-width="3"/>
        <circle cx="144" cy="132" r="7" fill="#81B29A" stroke="${INK}" stroke-width="3"/>
      </g>`:inner=`
      <defs>
        ${paperFilter(fId)}
        <radialGradient id="${gBg}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#F3FAFD"/>
          <stop offset="100%" stop-color="#D7EBF4"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="192" height="192" rx="42" fill="url(#${gBg})" stroke="${INK}" stroke-width="5"/>
      <g filter="url(#${fId})">
        <rect x="42" y="90" width="136" height="60" rx="18" fill="#E07A5F" stroke="${INK}" stroke-width="5"/>
        <rect x="118" y="100" width="46" height="28" rx="8" fill="#D5EFFA" stroke="${INK}" stroke-width="4"/>
        <rect x="52" y="76" width="84" height="14" rx="7" fill="#F2CC6B" stroke="${INK}" stroke-width="4"/>
        <circle cx="76" cy="154" r="18" fill="#52463F" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="146" cy="154" r="18" fill="#52463F" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="76" cy="154" r="7" fill="#FFFDF8"/>
        <circle cx="146" cy="154" r="7" fill="#FFFDF8"/>
      </g>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${itemId}">${inner}</svg>`}typeof window<"u"&&(window.BDS_GARAGE_TAILOR_PACK49={GARAGE_TAILOR_SCENES_2,GARAGE_TAILOR_TOOLS_4,GARAGE_TAILOR_ITEMS_4,renderGarageTailorSceneSvg,renderGarageTailorToolSvg,renderGarageTailorItemSvg})})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},INK="#3D322C",PAPER="#FAF7F2",BAKERY_SCENES_2=[{id:"scene_warm_stone_oven",title:"S\u0131cak Ta\u015F F\u0131r\u0131n K\xF6\u015Fesi",subtitle:"Tar\xE7\u0131n kokulu ta\u015F f\u0131r\u0131n, tu\u011Fla kemer ve parlayan alt\u0131n \u0131s\u0131",width:1280,height:720,category:"scene"},{id:"scene_cookie_decorating_table",title:"Kurabiye S\xFCsleme Tezg\xE2h\u0131",subtitle:"Ah\u015Fap hamur masas\u0131, krema kaplar\u0131 ve \xE7ilek sepeti",width:1280,height:720,category:"scene"}],BAKERY_TREATS_4=[{id:"treat_star_cookie",title:"Y\u0131ld\u0131z Kurabiye",flavor:"Bal & Tar\xE7\u0131n",icingColor:"#FFF5E1",accentColor:"#E59B65",width:220,height:220,category:"treat"},{id:"treat_heart_bun",title:"Kalp \xC7\xF6rek",flavor:"Vanilya & \xC7ilek",icingColor:"#FAD4D8",accentColor:"#D97B86",width:220,height:220,category:"treat"},{id:"treat_rainbow_cupcake",title:"G\xF6kku\u015Fa\u011F\u0131 Kapkek",flavor:"Limon & Orman Meyvesi",icingColor:"#E7D8F6",accentColor:"#9E85C9",width:220,height:220,category:"treat"},{id:"treat_berry_tart",title:"B\xF6\u011F\xFCrtlenli Tart",flavor:"Taze B\xF6\u011F\xFCrtlen & Krema",icingColor:"#D7ECDC",accentColor:"#76A989",width:220,height:220,category:"treat"}],BAKERY_TOOLS_4=[{id:"btool_strawberry_topping",title:"\xC7ilek Dilimi",actionLabel:"\xC7ilek Ekle",width:220,height:220,category:"tool"},{id:"btool_vanilla_icing",title:"Vanilya Kremas\u0131",actionLabel:"Krema S\u0131k",width:220,height:220,category:"tool"},{id:"btool_wooden_roller",title:"Ah\u015Fap Oklava",actionLabel:"Hamur A\xE7",width:220,height:220,category:"tool"},{id:"btool_oven_mitt",title:"F\u0131r\u0131n Eldiveni",actionLabel:"F\u0131r\u0131na Ver",width:220,height:220,category:"tool"}];function paperFilter(uid){return`
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.038" numOctaves="3" seed="17" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`}function renderBakerySceneSvg(sceneId,uid="p50_sc"){return sceneId==="scene_cookie_decorating_table"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Kurabiye S\xFCsleme Tezg\xE2h\u0131">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDF8EE"/>
      <stop offset="100%" stop-color="#F5E8D3"/>
    </linearGradient>
    <linearGradient id="${uid}_wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E7C6A2"/>
      <stop offset="100%" stop-color="#D2A77C"/>
    </linearGradient>
    <radialGradient id="${uid}_sun" cx="0.5" cy="0.4" r="0.55">
      <stop offset="0%" stop-color="#FFF9E6" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#FFF9E6" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <!-- Warm plaster bakery wall -->
    <rect width="1280" height="720" fill="url(#${uid}_wall)"/>
    <circle cx="640" cy="240" r="360" fill="url(#${uid}_sun)"/>
    <!-- Soft pastel gingham bunting -->
    <path d="M 40 72 Q 360 140 640 82 Q 940 145 1240 68" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M 140 94 L 185 150 L 222 104 Z" fill="#F2B8B5" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 285 112 L 328 168 L 368 114 Z" fill="#F7DC94" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 435 110 L 478 164 L 518 104 Z" fill="#C7DFC9" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 755 102 L 798 160 L 838 109 Z" fill="#F2B8B5" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 905 114 L 948 169 L 988 110 Z" fill="#F7DC94" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 1055 96 L 1098 150 L 1138 88 Z" fill="#D5C8EC" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- Left spice & jar shelf -->
    <rect x="64" y="210" width="270" height="22" rx="10" fill="#CFA47A" stroke="${INK}" stroke-width="4"/>
    <rect x="96" y="138" width="58" height="72" rx="14" fill="#FFFDF8" stroke="${INK}" stroke-width="3.8"/>
    <rect x="102" y="164" width="46" height="40" rx="8" fill="#F6D58E"/>
    <rect x="92" y="128" width="66" height="16" rx="7" fill="#D68663" stroke="${INK}" stroke-width="3.5"/>
    <rect x="176" y="148" width="54" height="62" rx="14" fill="#FFFDF8" stroke="${INK}" stroke-width="3.8"/>
    <rect x="182" y="172" width="42" height="32" rx="7" fill="#F0A8AE"/>
    <rect x="172" y="138" width="62" height="15" rx="7" fill="#92B698" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="282" cy="176" r="32" fill="#E8B98D" stroke="${INK}" stroke-width="3.8"/>
    <path d="M 262 174 Q 282 158 302 174" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <!-- Right sunny cottage window -->
    <rect x="975" y="145" width="230" height="240" rx="28" fill="#DCEFF8" stroke="${INK}" stroke-width="5"/>
    <circle cx="1132" cy="210" r="32" fill="#FCE59C" stroke="${INK}" stroke-width="3.5"/>
    <path d="M 975 265 L 1205 265 M 1090 145 L 1090 385" stroke="${INK}" stroke-width="4.5"/>
    <rect x="958" y="380" width="264" height="22" rx="10" fill="#CFA47A" stroke="${INK}" stroke-width="4"/>
    <!-- Wide wooden decorating counter -->
    <rect x="0" y="472" width="1280" height="248" fill="url(#${uid}_wood)" stroke="${INK}" stroke-width="5"/>
    <line x1="0" y1="504" x2="1280" y2="504" stroke="#B78A5E" stroke-width="4" opacity="0.5"/>
    <!-- Center linen baking mat -->
    <rect x="290" y="514" width="700" height="174" rx="34" fill="#FAF5EB" stroke="${INK}" stroke-width="4.5" stroke-dasharray="14 9"/>
    <!-- Flour dusting & sprinkles accents -->
    <ellipse cx="385" cy="598" rx="48" ry="22" fill="#FFFDF9" opacity="0.8"/>
    <ellipse cx="892" cy="610" rx="42" ry="18" fill="#FFFDF9" opacity="0.8"/>
    <!-- Left bowl of berries -->
    <path d="M 88 560 Q 150 658 212 560 Z" fill="#F2B8B5" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="128" cy="554" r="16" fill="#D96B72" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="156" cy="548" r="17" fill="#E37C82" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="182" cy="556" r="15" fill="#C95F68" stroke="${INK}" stroke-width="3.5"/>
    <!-- Right whisk & honey pot -->
    <ellipse cx="1115" cy="596" rx="52" ry="44" fill="#F5CA79" stroke="${INK}" stroke-width="4.5"/>
    <rect x="1084" y="544" width="62" height="18" rx="8" fill="#FAF5EB" stroke="${INK}" stroke-width="4"/>
    <path d="M 1094 592 Q 1115 612 1136 592" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="S\u0131cak Ta\u015F F\u0131r\u0131n K\xF6\u015Fesi">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FCEFE0"/>
      <stop offset="100%" stop-color="#F2DBC2"/>
    </linearGradient>
    <radialGradient id="${uid}_hearth" cx="0.5" cy="0.65" r="0.55">
      <stop offset="0%" stop-color="#FFE7A6"/>
      <stop offset="55%" stop-color="#F5AD6B"/>
      <stop offset="100%" stop-color="#C86D4A"/>
    </radialGradient>
    <linearGradient id="${uid}_counter" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E5C19B"/>
      <stop offset="100%" stop-color="#CB9E72"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_bg)"/>
    <!-- Cozy chimney & arched stone dome -->
    <rect x="520" y="0" width="240" height="150" fill="#EAD7C3" stroke="${INK}" stroke-width="5"/>
    <path d="M 270 500 Q 270 120 640 120 Q 1010 120 1010 500 Z" fill="#EFE0CE" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Decorative terracotta brick arch -->
    <path d="M 380 500 Q 380 235 640 235 Q 900 235 900 500 Z" fill="#D98A68" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Inner glowing hearth -->
    <path d="M 435 500 Q 435 292 640 292 Q 845 292 845 500 Z" fill="url(#${uid}_hearth)" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <!-- Soft friendly dancing embers -->
    <path d="M 548 486 Q 560 416 588 450 Q 608 386 640 434 Q 674 388 694 448 Q 724 416 734 486 Z" fill="#FFF2B8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <!-- Baking tray inside oven -->
    <rect x="478" y="458" width="324" height="22" rx="11" fill="#8C7B72" stroke="${INK}" stroke-width="4"/>
    <!-- Hanging bakery wooden sign -->
    <rect x="506" y="148" width="268" height="62" rx="20" fill="#FAF5EB" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="534" cy="179" r="10" fill="#F2BE6B" stroke="${INK}" stroke-width="3"/>
    <circle cx="746" cy="179" r="10" fill="#F2BE6B" stroke="${INK}" stroke-width="3"/>
    <path d="M 578 179 Q 640 162 702 179" fill="none" stroke="#C86D4A" stroke-width="5" stroke-linecap="round"/>
    <!-- Left flour sack -->
    <path d="M 74 495 Q 64 385 112 365 L 182 365 Q 232 385 220 495 Z" fill="#FAF4E8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M 106 365 L 188 365" stroke="#C86D4A" stroke-width="7" stroke-linecap="round"/>
    <!-- Right loaf basket -->
    <path d="M 1032 495 Q 1054 410 1138 410 Q 1222 410 1244 495 Z" fill="#E3A566" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <ellipse cx="1105" cy="410" rx="44" ry="26" fill="#E6B274" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="1175" cy="416" rx="42" ry="24" fill="#DBA162" stroke="${INK}" stroke-width="4"/>
    <!-- Countertop -->
    <rect x="0" y="495" width="1280" height="225" fill="url(#${uid}_counter)" stroke="${INK}" stroke-width="5"/>
    <!-- Cooling wire rack on foreground -->
    <rect x="350" y="544" width="580" height="126" rx="26" fill="#FAF6EE" stroke="${INK}" stroke-width="4.5"/>
    <line x1="382" y1="578" x2="898" y2="578" stroke="#C7B6A5" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="382" y1="608" x2="898" y2="608" stroke="#C7B6A5" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="382" y1="638" x2="898" y2="638" stroke="#C7B6A5" stroke-width="3.5" stroke-linecap="round"/>
  </g>
</svg>`}function renderBakeryTreatSvg(treatId,uid="p50_tr"){const baseWrap=(label,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${label}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <ellipse cx="110" cy="186" rx="68" ry="16" fill="#E5D5C0" opacity="0.7"/>
    ${body}
  </g>
</svg>`;return treatId==="treat_heart_bun"?baseWrap("Kalp \xC7\xF6rek",`<path d="M 110 176 C 58 142 36 108 42 74 C 48 44 82 36 110 66 C 138 36 172 44 178 74 C 184 108 162 142 110 176 Z" fill="#E9B882" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
       <path d="M 110 156 C 72 128 56 102 60 80 C 64 60 86 56 110 80 C 134 56 156 60 160 80 C 164 102 148 128 110 156 Z" fill="#FAD4D8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
       <circle cx="94" cy="102" r="5" fill="${INK}"/>
       <circle cx="126" cy="102" r="5" fill="${INK}"/>
       <path d="M 101 116 Q 110 124 119 116" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
       <circle cx="84" cy="112" r="6" fill="#E8939B" opacity="0.65"/>
       <circle cx="136" cy="112" r="6" fill="#E8939B" opacity="0.65"/>`):treatId==="treat_rainbow_cupcake"?baseWrap("G\xF6kku\u015Fa\u011F\u0131 Kapkek",`<path d="M 60 118 L 74 180 Q 110 190 146 180 L 160 118 Z" fill="#F2BE86" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <line x1="88" y1="122" x2="94" y2="181" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
       <line x1="110" y1="122" x2="110" y2="184" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
       <line x1="132" y1="122" x2="126" y2="181" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
       <path d="M 48 116 C 48 84 74 74 90 76 C 90 52 132 48 136 74 C 158 72 174 88 172 116 C 170 132 50 132 48 116 Z" fill="#E7D8F6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <circle cx="110" cy="48" r="14" fill="#D96B72" stroke="${INK}" stroke-width="4"/>
       <circle cx="84" cy="96" r="5" fill="#F2BE6B"/>
       <circle cx="114" cy="88" r="5" fill="#88B994"/>
       <circle cx="140" cy="98" r="5" fill="#E58B94"/>`):treatId==="treat_berry_tart"?baseWrap("B\xF6\u011F\xFCrtlenli Tart",`<path d="M 42 124 Q 44 176 110 176 Q 176 176 178 124 Z" fill="#E4B074" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
       <ellipse cx="110" cy="122" rx="70" ry="26" fill="#FFF7E4" stroke="${INK}" stroke-width="5"/>
       <circle cx="84" cy="112" r="16" fill="#8B72A8" stroke="${INK}" stroke-width="4"/>
       <circle cx="112" cy="102" r="18" fill="#D96B72" stroke="${INK}" stroke-width="4"/>
       <circle cx="138" cy="114" r="15" fill="#7D6499" stroke="${INK}" stroke-width="4"/>
       <path d="M 110 86 Q 124 68 140 76 Q 128 92 110 86 Z" fill="#88B68C" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`):baseWrap("Y\u0131ld\u0131z Kurabiye",`<path d="M 110 34 L 132 82 L 184 88 L 146 124 L 156 176 L 110 150 L 64 176 L 74 124 L 36 88 L 88 82 Z" fill="#E8B87D" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
     <path d="M 110 54 L 125 88 L 162 92 L 135 117 L 142 153 L 110 135 L 78 153 L 85 117 L 58 92 L 95 88 Z" fill="#FFF5E1" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
     <circle cx="98" cy="108" r="4.8" fill="${INK}"/>
     <circle cx="122" cy="108" r="4.8" fill="${INK}"/>
     <path d="M 103 120 Q 110 127 117 120" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`)}function renderBakeryToolSvg(toolId,uid="p50_tl"){const wrap=(label,bg,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${label}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <rect x="18" y="18" width="184" height="184" rx="44" fill="${bg}" stroke="${INK}" stroke-width="5"/>
    ${body}
  </g>
</svg>`;return toolId==="btool_vanilla_icing"?wrap("Vanilya Kremas\u0131","#FDF6EC",`<path d="M 62 158 L 132 62 Q 146 52 158 64 L 164 72 Q 172 86 158 98 L 88 166 Z" fill="#FAF0DE" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <path d="M 52 168 L 76 146 L 84 156 L 62 176 Z" fill="#D2B59B" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
       <path d="M 96 106 Q 118 112 134 94" fill="none" stroke="#E59B65" stroke-width="5" stroke-linecap="round"/>
       <circle cx="52" cy="176" r="8" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>`):toolId==="btool_wooden_roller"?wrap("Ah\u015Fap Oklava","#F8EFE2",`<g transform="rotate(-32 110 110)">
         <rect x="52" y="88" width="116" height="44" rx="16" fill="#DDA976" stroke="${INK}" stroke-width="5"/>
         <rect x="24" y="100" width="28" height="20" rx="9" fill="#C48957" stroke="${INK}" stroke-width="4.5"/>
         <rect x="168" y="100" width="28" height="20" rx="9" fill="#C48957" stroke="${INK}" stroke-width="4.5"/>
         <line x1="72" y1="104" x2="146" y2="104" stroke="#FAF2E4" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
       </g>`):toolId==="btool_oven_mitt"?wrap("F\u0131r\u0131n Eldiveni","#FBEFE8",`<path d="M 74 176 L 74 96 C 74 64 100 50 124 54 C 148 58 158 78 156 106 L 166 102 C 178 98 184 114 174 126 L 152 146 L 150 176 Z" fill="#D98365" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <rect x="68" y="156" width="88" height="22" rx="9" fill="#FAF3E6" stroke="${INK}" stroke-width="4.5"/>
       <circle cx="114" cy="96" r="8" fill="#FCE59C"/>
       <circle cx="102" cy="124" r="6" fill="#FCE59C"/>
       <circle cx="132" cy="122" r="6" fill="#FCE59C"/>`):wrap("\xC7ilek Dilimi","#FDF0F1",`<path d="M 110 174 C 74 152 54 114 62 84 C 70 58 150 58 158 84 C 166 114 146 152 110 174 Z" fill="#DE6D75" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
     <path d="M 78 72 Q 110 92 142 72 Q 124 52 110 62 Q 96 52 78 72 Z" fill="#82B389" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
     <circle cx="92" cy="108" r="4" fill="#FCE59C"/>
     <circle cx="126" cy="108" r="4" fill="#FCE59C"/>
     <circle cx="110" cy="134" r="4" fill="#FCE59C"/>
     <circle cx="96" cy="144" r="3.5" fill="#FCE59C"/>
     <circle cx="124" cy="144" r="3.5" fill="#FCE59C"/>`)}function playOvenDingCue(){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;[880,1318.5].forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine",osc.frequency.setValueAtTime(freq,now+i*.08),gain.gain.setValueAtTime(.001,now+i*.08),gain.gain.exponentialRampToValueAtTime(.14,now+i*.08+.02),gain.gain.exponentialRampToValueAtTime(8e-4,now+i*.08+.72),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+i*.08),osc.stop(now+i*.08+.75)})}catch{}}const PACK50_BAKERY_STUDIO={id:"50-firin-mutfak-ve-pasta-susleme-v2",title:"S\u0131cak F\u0131r\u0131n & Pasta S\xFCsleme At\xF6lyesi UI Kiti v2",count:10,scenes:BAKERY_SCENES_2,treats:BAKERY_TREATS_4,tools:BAKERY_TOOLS_4,renderBakerySceneSvg,renderBakeryTreatSvg,renderBakeryToolSvg,playOvenDingCue,palette:{ink:INK,paper:PAPER}};typeof window<"u"&&(window.BDS_BAKERY_STUDIO_PACK50=PACK50_BAKERY_STUDIO)})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},INK="#3D322C",PAPER="#FAF7F2",ALBUM_SCENES_2=[{id:"scene_velvet_sticker_album",title:"Kadife \xC7\u0131kartma Alb\xFCm\xFC",subtitle:"A\xE7\u0131k hik\xE2ye defteri sayfalar\u0131, keten kurdele ve y\u0131ld\u0131zl\u0131 yer tutucular",width:1280,height:720,category:"scene"},{id:"scene_glowing_treasure_chest",title:"I\u015F\u0131lt\u0131l\u0131 Hazine Sand\u0131\u011F\u0131",subtitle:"Ah\u015Fap masal sand\u0131\u011F\u0131ndan y\xFCkselen \u0131l\u0131k y\u0131ld\u0131z tozu ve kurdeleler",width:1280,height:720,category:"scene"}],MILESTONE_STICKERS_6=[{id:"sticker_golden_brush",title:"Alt\u0131n F\u0131r\xE7a",roomLabel:"Boyama At\xF6lyesi",unlockHint:"Bir resmi boyay\u0131p canland\u0131r!",accent:"#E8A85C",bg:"#FFF4DF",width:220,height:220,category:"sticker"},{id:"sticker_story_star",title:"Masal Y\u0131ld\u0131z\u0131",roomLabel:"Masal Kitapl\u0131\u011F\u0131",unlockHint:"Bir masal\u0131n son sayfas\u0131n\u0131 oku!",accent:"#C86D4A",bg:"#FCEEE6",width:220,height:220,category:"sticker"},{id:"sticker_town_explorer",title:"Kasaba K\xE2\u015Fifi",roomLabel:"Ya\u015Fayan Kasaba",unlockHint:"Kasabada gizli bir s\xFCrpriz bul!",accent:"#7CA686",bg:"#EAF5EC",width:220,height:220,category:"sticker"},{id:"sticker_forest_musician",title:"Orman M\xFCzisyeni",roomLabel:"M\xFCzik & Ritim",unlockHint:"M\xFCzik sahnesinde 3 nota \xE7al!",accent:"#9A84C2",bg:"#F2ECFA",width:220,height:220,category:"sticker"},{id:"sticker_sleepy_cloud",title:"Uykulu Bulut",roomLabel:"Uyku & Sakinlik",unlockHint:"Uyku rit\xFCelinde 1 ad\u0131m tamamla!",accent:"#7A9CB8",bg:"#EAF2F9",width:220,height:220,category:"sticker"},{id:"sticker_master_baker",title:"Usta Zanaatk\xE2r",roomLabel:"At\xF6lyeler",unlockHint:"Garaj, Terzi veya F\u0131r\u0131n etkinli\u011Fini tamamla!",accent:"#D97B86",bg:"#FDEEEF",width:220,height:220,category:"sticker"}],MAGIC_LOOP_FRAMES_2=[{id:"frame_magic_sparkle_portal",title:"Canland\u0131r! I\u015F\u0131lt\u0131 Ge\xE7idi",subtitle:"Boyanan eseri Ya\u015Fayan Kasaba\u2019ya \u0131\u015F\u0131nlayan sihirli \xE7er\xE7eve",width:420,height:300,category:"frame"},{id:"frame_living_meadow_badge",title:"Ya\u015Fayan Kasaba Rozeti",subtitle:"G\xF6ky\xFCz\xFCnde s\xFCz\xFClen \xE7ocuk eseri i\xE7in bulutlu tabela",width:420,height:300,category:"frame"}];function paperFilter(uid){return`
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="29" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`}function renderAlbumSceneSvg(sceneId,uid="p51_sc"){return sceneId==="scene_glowing_treasure_chest"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="I\u015F\u0131lt\u0131l\u0131 Hazine Sand\u0131\u011F\u0131">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDF7EB"/>
      <stop offset="100%" stop-color="#F2E2CC"/>
    </linearGradient>
    <radialGradient id="${uid}_glow" cx="0.5" cy="0.52" r="0.45">
      <stop offset="0%" stop-color="#FFF4B8" stop-opacity="0.95"/>
      <stop offset="55%" stop-color="#F6CE82" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#F6CE82" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_bg)"/>
    <circle cx="640" cy="360" r="340" fill="url(#${uid}_glow)"/>
    <!-- Gentle hill floor -->
    <path d="M 0 540 Q 640 480 1280 540 L 1280 720 L 0 720 Z" fill="#E3CEB4" stroke="${INK}" stroke-width="5"/>
    <!-- Open chest lid -->
    <path d="M 412 315 Q 640 182 868 315 L 850 385 L 430 385 Z" fill="#C88755" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M 455 348 Q 640 245 825 348" fill="none" stroke="#F0C26B" stroke-width="10" stroke-linecap="round"/>
    <!-- Chest base -->
    <rect x="424" y="382" width="432" height="196" rx="24" fill="#B97646" stroke="${INK}" stroke-width="5.5"/>
    <rect x="424" y="420" width="432" height="24" fill="#F0C26B" stroke="${INK}" stroke-width="4"/>
    <!-- Brass lock plate -->
    <rect x="606" y="396" width="68" height="72" rx="16" fill="#F5CF7E" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="640" cy="426" r="10" fill="${INK}"/>
    <path d="M 636 434 L 644 434 L 646 452 L 634 452 Z" fill="${INK}"/>
    <!-- Floating warm stars rising from chest -->
    <path d="M 640 144 L 652 174 L 684 176 L 658 196 L 666 226 L 640 208 L 614 226 L 622 196 L 596 176 L 628 174 Z" fill="#FCE08B" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 516 208 L 524 226 L 544 228 L 528 240 L 533 258 L 516 247 L 499 258 L 504 240 L 488 228 L 508 226 Z" fill="#F2B8B5" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 764 198 L 772 216 L 792 218 L 776 230 L 781 248 L 764 237 L 747 248 L 752 230 L 736 218 L 756 216 Z" fill="#B9DFC4" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="566" cy="296" r="10" fill="#FFF7D4"/>
    <circle cx="716" cy="288" r="12" fill="#FFF7D4"/>
    <circle cx="640" cy="272" r="9" fill="#FFF7D4"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Kadife \xC7\u0131kartma Alb\xFCm\xFC">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_desk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F8F1E4"/>
      <stop offset="100%" stop-color="#EDE0CC"/>
    </linearGradient>
    <linearGradient id="${uid}_cover" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#D68767"/>
      <stop offset="100%" stop-color="#B96545"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_desk)"/>
    <!-- Soft outer book cover -->
    <rect x="92" y="68" width="1096" height="584" rx="40" fill="url(#${uid}_cover)" stroke="${INK}" stroke-width="5.5"/>
    <!-- Left open cream page -->
    <path d="M 124 98 L 628 98 Q 640 98 640 116 L 640 618 Q 640 604 612 604 L 124 604 Z" fill="#FCF9F2" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- Right open cream page -->
    <path d="M 1156 98 L 652 98 Q 640 98 640 116 L 640 618 Q 640 604 668 604 L 1156 604 Z" fill="#FAF6EC" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- Center velvet bookmark ribbon -->
    <path d="M 622 98 L 658 98 L 658 666 L 640 644 L 622 666 Z" fill="#E8B86B" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <!-- Decorative stitch lines on pages -->
    <rect x="160" y="136" width="440" height="432" rx="24" fill="none" stroke="#DCCAB2" stroke-width="3.5" stroke-dasharray="10 10"/>
    <rect x="680" y="136" width="440" height="432" rx="24" fill="none" stroke="#DCCAB2" stroke-width="3.5" stroke-dasharray="10 10"/>
    <!-- Corner sparkle accents -->
    <circle cx="192" cy="168" r="8" fill="#F2BE6B"/>
    <circle cx="1088" cy="168" r="8" fill="#F2BE6B"/>
    <circle cx="192" cy="536" r="8" fill="#B9DFC4"/>
    <circle cx="1088" cy="536" r="8" fill="#E9B2B8"/>
  </g>
</svg>`}function renderMilestoneStickerSvg(stickerId,uid="p51_st"){const item=MILESTONE_STICKERS_6.find(s=>s.id===stickerId)||MILESTONE_STICKERS_6[0];let emblem="";return stickerId==="sticker_story_star"?emblem=`<path d="M 52 138 Q 110 118 168 138 L 160 88 Q 110 74 60 88 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.8" stroke-linejoin="round"/>
      <line x1="110" y1="81" x2="110" y2="128" stroke="${INK}" stroke-width="4"/>
      <path d="M 110 42 L 120 64 L 144 66 L 126 82 L 131 104 L 110 92 L 89 104 L 94 82 L 76 66 L 100 64 Z" fill="#FCE08B" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>`:stickerId==="sticker_town_explorer"?emblem=`<path d="M 52 146 L 52 104 L 110 62 L 168 104 L 168 146 Z" fill="#F7D59C" stroke="${INK}" stroke-width="4.8" stroke-linejoin="round"/>
      <path d="M 42 108 L 110 56 L 178 108" fill="none" stroke="#C86D4A" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="94" y="110" width="32" height="36" rx="14" fill="#8FB597" stroke="${INK}" stroke-width="4.2"/>
      <circle cx="152" cy="64" r="14" fill="#FCE08B" stroke="${INK}" stroke-width="3.8"/>`:stickerId==="sticker_forest_musician"?emblem=`<path d="M 88 148 L 88 70 L 154 56 L 154 134" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 88 86 L 154 72" stroke="#9A84C2" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="74" cy="148" rx="18" ry="13" fill="#B59EDB" stroke="${INK}" stroke-width="4.5"/>
      <ellipse cx="140" cy="134" rx="18" ry="13" fill="#F2B8B5" stroke="${INK}" stroke-width="4.5"/>`:stickerId==="sticker_sleepy_cloud"?emblem=`<path d="M 58 140 C 44 140 38 122 50 112 C 48 92 70 78 90 86 C 102 68 134 70 142 90 C 166 90 176 116 164 134 C 158 142 74 142 58 140 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.8" stroke-linejoin="round"/>
      <path d="M 146 56 A 20 20 0 1 0 170 84 A 15 15 0 1 1 146 56 Z" fill="#FCE08B" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 88 114 Q 95 120 102 114 M 118 114 Q 125 120 132 114" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`:stickerId==="sticker_master_baker"?emblem=`<path d="M 64 106 C 54 84 74 62 94 70 C 104 50 138 54 142 74 C 164 72 174 96 158 112 L 150 144 L 70 144 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.8" stroke-linejoin="round"/>
      <rect x="68" y="132" width="84" height="18" rx="8" fill="#E89A8E" stroke="${INK}" stroke-width="4.2"/>
      <circle cx="110" cy="100" r="10" fill="#FCE08B" stroke="${INK}" stroke-width="3.5"/>`:emblem=`<g transform="rotate(-28 110 110)">
        <rect x="98" y="54" width="24" height="92" rx="12" fill="#E8A85C" stroke="${INK}" stroke-width="4.8"/>
        <rect x="96" y="128" width="28" height="18" rx="6" fill="#D5C8B8" stroke="${INK}" stroke-width="4"/>
        <path d="M 96 146 Q 110 184 124 146 Z" fill="#D96B72" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      </g>
      <circle cx="152" cy="70" r="10" fill="#FCE08B" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="64" cy="148" r="8" fill="#88B68C" stroke="${INK}" stroke-width="3.5"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <!-- White die-cut scalloped sticker backing -->
    <circle cx="110" cy="110" r="96" fill="#FFFFFF" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="110" cy="110" r="84" fill="${item.bg}" stroke="${item.accent}" stroke-width="5" stroke-dasharray="10 7"/>
    ${emblem}
  </g>
</svg>`}function renderMagicLoopFrameSvg(frameId,uid="p51_fr"){return frameId==="frame_living_meadow_badge"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="Ya\u015Fayan Kasaba Rozeti">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <path d="M 56 220 C 26 220 18 184 44 166 C 42 126 84 96 124 110 C 148 64 234 58 268 102 C 318 88 378 122 372 172 C 398 188 386 226 352 226 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M 74 206 L 346 206" stroke="#8FB597" stroke-width="8" stroke-linecap="round"/>
    <circle cx="96" cy="96" r="14" fill="#FCE08B" stroke="${INK}" stroke-width="3.8"/>
    <circle cx="332" cy="86" r="10" fill="#F2B8B5" stroke="${INK}" stroke-width="3.5"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="Canland\u0131r I\u015F\u0131lt\u0131 Ge\xE7idi">
  <defs>
    ${paperFilter(uid)}
    <radialGradient id="${uid}_portal" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#FFF9DF"/>
      <stop offset="70%" stop-color="#FCE8B2" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#F6D59A" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <ellipse cx="210" cy="150" rx="188" ry="126" fill="url(#${uid}_portal)"/>
    <rect x="44" y="34" width="332" height="232" rx="44" fill="none" stroke="${INK}" stroke-width="5.5" stroke-dasharray="16 11"/>
    <rect x="62" y="52" width="296" height="196" rx="34" fill="none" stroke="#E8A85C" stroke-width="4.5"/>
    <!-- 4 corner magic stars -->
    <path d="M 48 48 L 56 64 L 72 68 L 56 74 L 48 90 L 40 74 L 24 68 L 40 64 Z" fill="#FCE08B" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 372 48 L 380 64 L 396 68 L 380 74 L 372 90 L 364 74 L 348 68 L 364 64 Z" fill="#F2B8B5" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 48 214 L 56 230 L 72 234 L 56 240 L 48 256 L 40 240 L 24 234 L 40 230 Z" fill="#B9DFC4" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 372 214 L 380 230 L 396 234 L 380 240 L 372 256 L 364 240 L 348 234 L 364 230 Z" fill="#D5C8EC" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  </g>
</svg>`}function playStickerFanfareCue(){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="triangle",osc.frequency.setValueAtTime(freq,now+i*.09),gain.gain.setValueAtTime(.001,now+i*.09),gain.gain.exponentialRampToValueAtTime(.12,now+i*.09+.025),gain.gain.exponentialRampToValueAtTime(8e-4,now+i*.09+.42),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+i*.09),osc.stop(now+i*.09+.45)})}catch{}}const PACK51_STICKER_MAGIC={id:"51-cikartma-sandigi-ve-magic-loop-v2",title:"\xC7\u0131kartma Sand\u0131\u011F\u0131 & Magic Loop UI Kiti v2",count:10,scenes:ALBUM_SCENES_2,stickers:MILESTONE_STICKERS_6,frames:MAGIC_LOOP_FRAMES_2,renderAlbumSceneSvg,renderMilestoneStickerSvg,renderMagicLoopFrameSvg,playStickerFanfareCue,palette:{ink:INK,paper:PAPER}};typeof window<"u"&&(window.BDS_STICKER_MAGIC_PACK51=PACK51_STICKER_MAGIC)})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},INK="#3D322C",PAPER="#FAF7F2",ORIGAMI_SCENES_2=[{id:"scene_craft_folding_desk",title:"G\xFCne\u015Fli Origami Masas\u0131",subtitle:"Pastel desenli k\xE2\u011F\u0131tlar, ah\u015Fap \xE7al\u0131\u015Fma tablas\u0131 ve y\u0131ld\u0131zl\u0131 bantlar",width:1280,height:720,category:"scene"},{id:"scene_paper_boat_stream",title:"K\xE2\u011F\u0131t Tekne Deresi",subtitle:"Nil\xFCferli berrak dere ve katlanan k\xE2\u011F\u0131t eserlerin y\xFCzd\xFC\u011F\xFC \xE7ay\u0131r",width:1280,height:720,category:"scene"}],ORIGAMI_MODELS_4=[{id:"origami_paper_boat",title:"K\xE2\u011F\u0131t Tekne",cheerTr:"\u015E\u0131p-\u015F\u0131p! K\xE2\u011F\u0131t teknen nil\xFCferli derede s\xFCz\xFClmeye ba\u015Flad\u0131!",defaultFill:"#F4C9A8",accentFill:"#E59A73",width:220,height:220,category:"model"},{id:"origami_flutter_butterfly",title:"K\xE2\u011F\u0131t Kelebek",cheerTr:"P\u0131r-p\u0131r! Desenli k\xE2\u011F\u0131t kelebe\u011Fin g\xFCne\u015F \u0131\u015F\u0131\u011F\u0131nda kanat \xE7\u0131rpt\u0131!",defaultFill:"#E3D5F5",accentFill:"#B69CE0",width:220,height:220,category:"model"},{id:"origami_star_crown",title:"K\xE2\u011F\u0131t Y\u0131ld\u0131z Ta\xE7",cheerTr:"Par\u0131l par\u0131l! Kendi katlad\u0131\u011F\u0131n k\xE2\u011F\u0131t tac\u0131n haz\u0131r!",defaultFill:"#FAE19C",accentFill:"#E5B457",width:220,height:220,category:"model"},{id:"origami_friendly_fox",title:"Sevimli K\xE2\u011F\u0131t Tilki",cheerTr:"Minik k\xE2\u011F\u0131t tilki sivri kulaklar\u0131n\u0131 sallay\u0131p sana g\xFCl\xFCmsedi!",defaultFill:"#F0AE87",accentFill:"#D97B56",width:220,height:220,category:"model"}],ORIGAMI_PAPERS_4=[{id:"paper_peach_polka",title:"\u015Eeftali Puantiye",baseHex:"#F7C9B6",accentHex:"#E07A5F",width:220,height:220,category:"paper"},{id:"paper_mint_leaves",title:"Nane Yaprak",baseHex:"#CDE6D3",accentHex:"#6F9F7D",width:220,height:220,category:"paper"},{id:"paper_sunny_stripes",title:"G\xFCne\u015F \xC7izgili",baseHex:"#FCE6A4",accentHex:"#E3A74B",width:220,height:220,category:"paper"},{id:"paper_lavender_stars",title:"Lavanta Y\u0131ld\u0131z",baseHex:"#DFD4F2",accentHex:"#937CC2",width:220,height:220,category:"paper"}];function paperFilter(uid){return`
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="52" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`}function renderOrigamiSceneSvg(sceneId,uid="p52_sc"){return sceneId==="scene_paper_boat_stream"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="K\xE2\u011F\u0131t Tekne Deresi">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E8F5FA"/>
      <stop offset="100%" stop-color="#FDF7EA"/>
    </linearGradient>
    <linearGradient id="${uid}_water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#B9E1EE"/>
      <stop offset="100%" stop-color="#89C4DA"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_sky)"/>
    <circle cx="1050" cy="126" r="58" fill="#FCE59C" stroke="${INK}" stroke-width="4.5"/>
    <!-- Soft meadow hills -->
    <path d="M 0 360 Q 320 265 650 340 Q 980 260 1280 345 L 1280 720 L 0 720 Z" fill="#C7E2C2" stroke="${INK}" stroke-width="5"/>
    <!-- Winding gentle storybook stream -->
    <path d="M 0 470 Q 340 420 640 472 Q 940 524 1280 462 L 1280 650 Q 920 695 620 645 Q 310 595 0 658 Z" fill="url(#${uid}_water)" stroke="${INK}" stroke-width="5"/>
    <!-- Gentle water ripples -->
    <path d="M 160 545 Q 230 532 300 545" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
    <path d="M 860 568 Q 940 554 1020 568" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
    <path d="M 540 600 Q 620 588 700 600" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
    <!-- Lily pads & blossoms -->
    <ellipse cx="220" cy="596" rx="54" ry="20" fill="#89B98D" stroke="${INK}" stroke-width="4"/>
    <circle cx="226" cy="586" r="14" fill="#F5B8C0" stroke="${INK}" stroke-width="3.5"/>
    <ellipse cx="1040" cy="592" rx="58" ry="22" fill="#89B98D" stroke="${INK}" stroke-width="4"/>
    <circle cx="1032" cy="580" r="14" fill="#FFF2B8" stroke="${INK}" stroke-width="3.5"/>
    <!-- Meadow reeds & flowers -->
    <circle cx="136" cy="398" r="14" fill="#F2B8B5" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="188" cy="414" r="12" fill="#FCE08B" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="1125" cy="396" r="15" fill="#DFD4F2" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="1175" cy="414" r="12" fill="#F2B8B5" stroke="${INK}" stroke-width="3.5"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="G\xFCne\u015Fli Origami Masas\u0131">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDF8EF"/>
      <stop offset="100%" stop-color="#F3E7D4"/>
    </linearGradient>
    <linearGradient id="${uid}_desk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E6C6A2"/>
      <stop offset="100%" stop-color="#CCA075"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_wall)"/>
    <!-- Hanging origami cranes garland -->
    <path d="M 80 86 Q 640 164 1200 84" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <polygon points="240,108 272,146 218,142" fill="#F7C9B6" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="480,126 514,166 458,162" fill="#CDE6D3" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="790,126 824,164 768,160" fill="#FCE6A4" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="1030,106 1062,144 1008,140" fill="#DFD4F2" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- Craft desk surface -->
    <rect x="0" y="290" width="1280" height="430" fill="url(#${uid}_desk)" stroke="${INK}" stroke-width="5"/>
    <!-- Center folding cutting mat -->
    <rect x="260" y="330" width="760" height="340" rx="34" fill="#FAF6EE" stroke="${INK}" stroke-width="4.5"/>
    <rect x="292" y="362" width="696" height="276" rx="22" fill="none" stroke="#D5C6B2" stroke-width="3.5" stroke-dasharray="12 10"/>
    <!-- Left stack of colorful origami squares -->
    <rect x="64" y="420" width="126" height="126" rx="14" fill="#CDE6D3" stroke="${INK}" stroke-width="4.2" transform="rotate(-10 127 483)"/>
    <rect x="78" y="432" width="126" height="126" rx="14" fill="#F7C9B6" stroke="${INK}" stroke-width="4.2" transform="rotate(4 141 495)"/>
    <!-- Right washi tape rolls & star sticker jar -->
    <circle cx="1142" cy="456" r="46" fill="#FCE6A4" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="1142" cy="456" r="20" fill="#E6C6A2" stroke="${INK}" stroke-width="4"/>
    <circle cx="1166" cy="566" r="42" fill="#DFD4F2" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="1166" cy="566" r="18" fill="#E6C6A2" stroke="${INK}" stroke-width="4"/>
  </g>
</svg>`}function renderOrigamiModelSvg(modelId,fillHex,uid="p52_md"){const model=ORIGAMI_MODELS_4.find(m=>m.id===modelId)||ORIGAMI_MODELS_4[0],base=fillHex||model.defaultFill,foldShade="#FFFFFF",wrap=(label,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${label}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <ellipse cx="110" cy="186" rx="68" ry="14" fill="#DFD1BE" opacity="0.7"/>
    ${body}
  </g>
</svg>`;return modelId==="origami_flutter_butterfly"?wrap("K\xE2\u011F\u0131t Kelebek",`<polygon points="110,108 38,54 54,122 110,124" fill="${base}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <polygon points="110,108 182,54 166,122 110,124" fill="${base}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <polygon points="110,124 52,130 74,176 110,148" fill="${base}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <polygon points="110,124 168,130 146,176 110,148" fill="${base}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <polygon points="110,108 182,54 142,102" fill="${foldShade}" opacity="0.32"/>
       <line x1="110" y1="74" x2="110" y2="162" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
       <path d="M 110 74 Q 94 52 84 56 M 110 74 Q 126 52 136 56" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`):modelId==="origami_star_crown"?wrap("K\xE2\u011F\u0131t Y\u0131ld\u0131z Ta\xE7",`<polygon points="36,162 52,74 92,118 110,56 128,118 168,74 184,162" fill="${base}" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
       <polygon points="110,56 128,118 110,162 92,118" fill="${foldShade}" opacity="0.32"/>
       <line x1="36" y1="142" x2="184" y2="142" stroke="${INK}" stroke-width="4.5" stroke-dasharray="8 6"/>
       <circle cx="110" cy="116" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="3.8"/>`):modelId==="origami_friendly_fox"?wrap("Sevimli K\xE2\u011F\u0131t Tilki",`<polygon points="50,52 94,88 56,126" fill="${base}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <polygon points="170,52 126,88 164,126" fill="${base}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
       <polygon points="56,112 110,74 164,112 110,174" fill="${base}" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
       <polygon points="56,112 110,142 110,174" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
       <polygon points="164,112 110,142 110,174" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
       <circle cx="92" cy="118" r="5" fill="${INK}"/>
       <circle cx="128" cy="118" r="5" fill="${INK}"/>
       <circle cx="110" cy="166" r="8" fill="${INK}"/>`):wrap("K\xE2\u011F\u0131t Tekne",`<polygon points="110,44 64,124 156,124" fill="${base}" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>
     <polygon points="110,44 110,124 156,124" fill="${foldShade}" opacity="0.35"/>
     <polygon points="32,122 188,122 160,168 60,168" fill="${base}" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
     <polygon points="32,122 110,168 60,168" fill="${foldShade}" opacity="0.25"/>
     <line x1="110" y1="48" x2="110" y2="168" stroke="${INK}" stroke-width="4" stroke-dasharray="7 7"/>`)}function renderOrigamiPaperSvg(paperId,uid="p52_pp"){const item=ORIGAMI_PAPERS_4.find(p=>p.id===paperId)||ORIGAMI_PAPERS_4[0];let patternMarkup="";return paperId==="paper_mint_leaves"?patternMarkup=`<path d="M 68 88 Q 86 64 102 88 Q 84 102 68 88 Z" fill="${item.accentHex}" opacity="0.7"/>
      <path d="M 118 134 Q 138 112 154 134 Q 136 148 118 134 Z" fill="${item.accentHex}" opacity="0.7"/>
      <path d="M 74 146 Q 92 126 106 146 Q 90 158 74 146 Z" fill="${item.accentHex}" opacity="0.5"/>`:paperId==="paper_sunny_stripes"?patternMarkup=`<line x1="36" y1="74" x2="184" y2="74" stroke="${item.accentHex}" stroke-width="10" opacity="0.55"/>
      <line x1="36" y1="114" x2="184" y2="114" stroke="${item.accentHex}" stroke-width="10" opacity="0.55"/>
      <line x1="36" y1="154" x2="184" y2="154" stroke="${item.accentHex}" stroke-width="10" opacity="0.55"/>`:paperId==="paper_lavender_stars"?patternMarkup=`<path d="M 82 72 L 88 86 L 102 88 L 91 96 L 94 110 L 82 102 L 70 110 L 73 96 L 62 88 L 76 86 Z" fill="#FFFDF8" stroke="${item.accentHex}" stroke-width="3"/>
      <path d="M 140 124 L 146 138 L 160 140 L 149 148 L 152 162 L 140 154 L 128 162 L 131 148 L 120 140 L 134 138 Z" fill="#FFFDF8" stroke="${item.accentHex}" stroke-width="3"/>`:patternMarkup=`<circle cx="72" cy="76" r="10" fill="${item.accentHex}" opacity="0.55"/>
      <circle cx="136" cy="76" r="10" fill="${item.accentHex}" opacity="0.55"/>
      <circle cx="104" cy="114" r="10" fill="${item.accentHex}" opacity="0.55"/>
      <circle cx="72" cy="152" r="10" fill="${item.accentHex}" opacity="0.55"/>
      <circle cx="136" cy="152" r="10" fill="${item.accentHex}" opacity="0.55"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <path d="M 32 32 L 146 32 L 188 74 L 188 188 L 32 188 Z" fill="${item.baseHex}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    ${patternMarkup}
    <!-- Folded paper corner -->
    <polygon points="146,32 146,74 188,74" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
  </g>
</svg>`}function playPaperFoldCue(step=1){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime,freq=440+step*110,osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="triangle",osc.frequency.setValueAtTime(freq,now),osc.frequency.exponentialRampToValueAtTime(freq*1.18,now+.14),gain.gain.setValueAtTime(.001,now),gain.gain.exponentialRampToValueAtTime(.11,now+.02),gain.gain.exponentialRampToValueAtTime(8e-4,now+.22),osc.connect(gain),gain.connect(ctx.destination),osc.start(now),osc.stop(now+.24)}catch{}}const PACK52_ORIGAMI_STUDIO={id:"52-origami-ve-kagit-sanati-v2",title:"Origami & K\xE2\u011F\u0131t Sanat\u0131 At\xF6lyesi UI Kiti v2",count:10,scenes:ORIGAMI_SCENES_2,models:ORIGAMI_MODELS_4,papers:ORIGAMI_PAPERS_4,renderOrigamiSceneSvg,renderOrigamiModelSvg,renderOrigamiPaperSvg,playPaperFoldCue,palette:{ink:INK,paper:PAPER}};typeof window<"u"&&(window.BDS_ORIGAMI_STUDIO_PACK52=PACK52_ORIGAMI_STUDIO)})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},INK="#3D322C",PAPER="#FAF7F2",KINDNESS_SCENES_2=[{id:"scene_growing_kindness_tree",title:"B\xFCy\xFCyen \u0130yilik A\u011Fac\u0131",subtitle:"Her g\xFCzel davran\u0131\u015Fla \xE7i\xE7ekler, yapraklar ve s\u0131cak fenerler a\xE7an masal me\u015Fesi",width:1280,height:720,category:"scene"},{id:"scene_calm_rainbow_bridge",title:"Sakin G\xF6kku\u015Fa\u011F\u0131 K\xF6pr\xFCs\xFC",subtitle:"B\xFCy\xFCk duygular\u0131 yumu\u015Fatan pastel g\xF6kku\u015Fa\u011F\u0131 ve bulut \xE7ay\u0131r\u0131",width:1280,height:720,category:"scene"}],MOOD_MEDALLIONS_4=[{id:"mood_sunny_happy",moodKey:"happy",title:"Ne\u015Feli",replyTr:"Harika! Boyama At\xF6lyesi\u2019nde parlak renkler seni bekliyor.",bg:"#FFF3D1",accent:"#E7A94A",width:220,height:220,category:"mood"},{id:"mood_curious_butterfly",moodKey:"curious",title:"Merakl\u0131",replyTr:"Ya\u015Fayan Kasaba\u2019da gizli s\xFCrprizleri birlikte ke\u015Ffedelim!",bg:"#EAF5EC",accent:"#76A682",width:220,height:220,category:"mood"},{id:"mood_calm_cloud",moodKey:"musical",title:"Ritimli",replyTr:"Orman Konser Sahnesi\u2019nde ksilofon ve davul \xE7alal\u0131m!",bg:"#F2ECFA",accent:"#9A84C2",width:220,height:220,category:"mood"},{id:"mood_shy_raindrop",moodKey:"sleepy",title:"Sakin",replyTr:"Uyku K\xF6\u015Fesi\u2019nde derin nefes al\u0131p bulut gibi hafifleyebiliriz.",bg:"#EAF2F9",accent:"#739DBB",width:220,height:220,category:"mood"}],KINDNESS_BLOOMS_4=[{id:"bloom_sharing_flower",title:"Payla\u015Fma \xC7i\xE7e\u011Fi",deedTr:"Oyunca\u011F\u0131m\u0131 veya boyam\u0131 payla\u015Ft\u0131m",x:"36%",y:"34%",accent:"#E5949C",width:220,height:220,category:"bloom"},{id:"bloom_helping_leaf",title:"Yard\u0131m Yapra\u011F\u0131",deedTr:"Odam\u0131 veya masam\u0131 toplamaya yard\u0131m ettim",x:"62%",y:"30%",accent:"#7EA985",width:220,height:220,category:"bloom"},{id:"bloom_thankyou_apple",title:"Te\u015Fekk\xFCr Elmas\u0131",deedTr:"G\xFCl\xFCmseyerek \u201CTe\u015Fekk\xFCr ederim\u201D dedim",x:"46%",y:"48%",accent:"#D96D59",width:220,height:220,category:"bloom"},{id:"bloom_warm_hug_lantern",title:"Sar\u0131lma Feneri",deedTr:"Sevdiklerime s\u0131ms\u0131cak sar\u0131ld\u0131m",x:"58%",y:"46%",accent:"#E8B356",width:220,height:220,category:"bloom"}];function paperFilter(uid){return`
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="53" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`}function renderKindnessSceneSvg(sceneId,uid="p53_sc"){return sceneId==="scene_calm_rainbow_bridge"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Sakin G\xF6kku\u015Fa\u011F\u0131 K\xF6pr\xFCs\xFC">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E7F2FA"/>
      <stop offset="100%" stop-color="#FDF7EB"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_sky)"/>
    <!-- Pastel Rainbow Arc -->
    <path d="M 160 540 A 480 420 0 0 1 1120 540" fill="none" stroke="#F0A89E" stroke-width="34" stroke-linecap="round"/>
    <path d="M 196 540 A 444 384 0 0 1 1084 540" fill="none" stroke="#F8DC94" stroke-width="34" stroke-linecap="round"/>
    <path d="M 232 540 A 408 348 0 0 1 1048 540" fill="none" stroke="#BFE0C4" stroke-width="34" stroke-linecap="round"/>
    <path d="M 268 540 A 372 312 0 0 1 1012 540" fill="none" stroke="#B7D9EC" stroke-width="34" stroke-linecap="round"/>
    <path d="M 142 540 A 498 438 0 0 1 1138 540" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Left & Right soft clouds -->
    <path d="M 96 558 C 66 558 60 518 88 504 C 90 472 132 454 166 468 C 194 446 250 456 260 492 C 296 496 306 546 276 558 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M 992 558 C 962 558 956 518 984 504 C 986 472 1028 454 1062 468 C 1090 446 1146 456 1156 492 C 1192 496 1202 546 1172 558 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- Rolling meadow floor -->
    <path d="M 0 564 Q 640 508 1280 564 L 1280 720 L 0 720 Z" fill="#C9E1C2" stroke="${INK}" stroke-width="5"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="B\xFCy\xFCyen \u0130yilik A\u011Fac\u0131">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#EDF7F2"/>
      <stop offset="100%" stop-color="#FDF7EA"/>
    </linearGradient>
    <radialGradient id="${uid}_sun" cx="0.82" cy="0.18" r="0.35">
      <stop offset="0%" stop-color="#FFF5C4"/>
      <stop offset="100%" stop-color="#FFF5C4" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_sky)"/>
    <circle cx="1050" cy="130" r="240" fill="url(#${uid}_sun)"/>
    <circle cx="1050" cy="130" r="52" fill="#FCE59C" stroke="${INK}" stroke-width="4.5"/>
    <!-- Gentle clouds -->
    <path d="M 110 174 C 86 174 82 146 106 138 C 110 114 146 104 170 116 C 194 102 232 114 234 140 C 260 144 264 174 238 174 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <!-- Meadow hill -->
    <path d="M 0 560 Q 640 475 1280 560 L 1280 720 L 0 720 Z" fill="#C7E1BE" stroke="${INK}" stroke-width="5"/>
    <!-- Tree trunk & warm roots -->
    <path d="M 556 598 Q 594 500 594 374 L 686 374 Q 686 500 726 598 Q 640 618 556 598 Z" fill="#BC8960" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Cozy heart hollow in trunk -->
    <path d="M 640 508 C 618 492 612 470 624 460 C 632 452 640 462 640 466 C 640 462 648 452 656 460 C 668 470 662 492 640 508 Z" fill="#7D583E" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
    <!-- Lush watercolor tree canopy -->
    <path d="M 416 408 C 334 396 322 280 398 242 C 398 144 510 92 598 134 C 646 74 776 86 806 168 C 896 166 942 260 886 328 C 928 386 856 456 778 432 C 718 458 556 458 498 430 C 466 436 434 426 416 408 Z" fill="#9BC89D" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Soft inner canopy highlight -->
    <ellipse cx="556" cy="240" rx="112" ry="74" fill="#B6DCB4" opacity="0.55"/>
    <ellipse cx="734" cy="264" rx="104" ry="68" fill="#8AB88E" opacity="0.45"/>
    <!-- Little wooden watering can near base -->
    <rect x="852" y="536" width="82" height="62" rx="14" fill="#73AECF" stroke="${INK}" stroke-width="4.2"/>
    <path d="M 852 556 L 814 532" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <path d="M 934 548 C 962 548 962 586 934 586" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
  </g>
</svg>`}function renderMoodMedallionSvg(moodId,uid="p53_md"){const item=MOOD_MEDALLIONS_4.find(m=>m.id===moodId)||MOOD_MEDALLIONS_4[0];let face="";return moodId==="mood_curious_butterfly"?face=`<ellipse cx="82" cy="96" rx="28" ry="22" fill="#B9DFC4" stroke="${INK}" stroke-width="4.5"/>
      <ellipse cx="138" cy="96" rx="28" ry="22" fill="#B9DFC4" stroke="${INK}" stroke-width="4.5"/>
      <ellipse cx="88" cy="130" rx="22" ry="18" fill="#FCE08B" stroke="${INK}" stroke-width="4.5"/>
      <ellipse cx="132" cy="130" rx="22" ry="18" fill="#FCE08B" stroke="${INK}" stroke-width="4.5"/>
      <rect x="103" y="76" width="14" height="72" rx="7" fill="${INK}"/>
      <path d="M 108 76 Q 94 52 84 56 M 112 76 Q 126 52 136 56" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`:moodId==="mood_calm_cloud"?face=`<path d="M 60 144 C 42 144 36 118 54 108 C 56 80 86 68 106 80 C 124 62 160 72 162 100 C 184 104 186 144 158 144 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="94" cy="116" r="4.5" fill="${INK}"/>
      <circle cx="126" cy="116" r="4.5" fill="${INK}"/>
      <path d="M 102 128 Q 110 135 118 128" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      <circle cx="152" cy="68" r="10" fill="#B59EDB" stroke="${INK}" stroke-width="3.5"/>`:moodId==="mood_shy_raindrop"?face=`<path d="M 110 50 C 110 50 156 104 156 134 C 156 160 136 176 110 176 C 84 176 64 160 64 134 C 64 104 110 50 110 50 Z" fill="#B4D6EC" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 90 128 Q 96 134 102 128 M 118 128 Q 124 134 130 128" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M 102 144 Q 110 150 118 144" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`:face=`<circle cx="110" cy="110" r="46" fill="#FCE08B" stroke="${INK}" stroke-width="5"/>
      <line x1="110" y1="42" x2="110" y2="54" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <line x1="110" y1="166" x2="110" y2="178" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <line x1="42" y1="110" x2="54" y2="110" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <line x1="166" y1="110" x2="178" y2="110" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="94" cy="104" r="5" fill="${INK}"/>
      <circle cx="126" cy="104" r="5" fill="${INK}"/>
      <path d="M 96 122 Q 110 134 124 122" fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <circle cx="110" cy="110" r="94" fill="${item.bg}" stroke="${INK}" stroke-width="5"/>
    <circle cx="110" cy="110" r="82" fill="none" stroke="${item.accent}" stroke-width="3.5" stroke-dasharray="8 7"/>
    ${face}
  </g>
</svg>`}function renderKindnessBloomSvg(bloomId,uid="p53_bl"){const item=KINDNESS_BLOOMS_4.find(b=>b.id===bloomId)||KINDNESS_BLOOMS_4[0];let body="";return bloomId==="bloom_helping_leaf"?body=`<path d="M 52 152 C 52 84 114 48 168 58 C 164 118 124 166 52 152 Z" fill="#9BC99F" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M 58 148 Q 112 106 154 70" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M 94 118 L 88 94 M 118 98 L 138 106" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`:bloomId==="bloom_thankyou_apple"?body=`<path d="M 110 74 C 74 62 48 94 56 134 C 64 168 92 178 110 168 C 128 178 156 168 164 134 C 172 94 146 62 110 74 Z" fill="#E07A68" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M 110 74 Q 114 48 126 42" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <path d="M 114 62 Q 138 46 152 60 Q 136 74 114 62 Z" fill="#8AB88E" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="94" cy="116" r="4.5" fill="${INK}"/>
      <circle cx="126" cy="116" r="4.5" fill="${INK}"/>
      <path d="M 101 130 Q 110 138 119 130" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`:bloomId==="bloom_warm_hug_lantern"?body=`<path d="M 88 64 Q 110 38 132 64" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <rect x="68" y="66" width="84" height="96" rx="30" fill="#FCE08B" stroke="${INK}" stroke-width="5.5"/>
      <rect x="82" y="58" width="56" height="16" rx="7" fill="#C86D4A" stroke="${INK}" stroke-width="4"/>
      <rect x="84" y="156" width="52" height="16" rx="7" fill="#C86D4A" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="114" r="20" fill="#FFF8DC"/>`:body=`<circle cx="110" cy="68" r="26" fill="#F4B8BE" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="150" cy="98" r="26" fill="#F4B8BE" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="136" cy="144" r="26" fill="#F4B8BE" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="84" cy="144" r="26" fill="#F4B8BE" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="70" cy="98" r="26" fill="#F4B8BE" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="110" cy="110" r="26" fill="#FCE08B" stroke="${INK}" stroke-width="4.8"/>
      <circle cx="101" cy="107" r="4" fill="${INK}"/>
      <circle cx="119" cy="107" r="4" fill="${INK}"/>
      <path d="M 103 118 Q 110 124 117 118" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    ${body}
  </g>
</svg>`}function playTreeBloomCue(){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;[523.25,659.25,783.99,987.77].forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine",osc.frequency.setValueAtTime(freq,now+i*.075),gain.gain.setValueAtTime(.001,now+i*.075),gain.gain.exponentialRampToValueAtTime(.11,now+i*.075+.02),gain.gain.exponentialRampToValueAtTime(8e-4,now+i*.075+.45),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+i*.075),osc.stop(now+i*.075+.48)})}catch{}}const PACK53_KINDNESS_MOOD={id:"53-duygu-pusulasi-ve-iyilik-agaci-v2",title:"Duygu Pusulas\u0131 & \u0130yilik A\u011Fac\u0131 UI Kiti v2",count:10,scenes:KINDNESS_SCENES_2,moods:MOOD_MEDALLIONS_4,blooms:KINDNESS_BLOOMS_4,renderKindnessSceneSvg,renderMoodMedallionSvg,renderKindnessBloomSvg,playTreeBloomCue,palette:{ink:INK,paper:PAPER}};typeof window<"u"&&(window.BDS_KINDNESS_MOOD_PACK53=PACK53_KINDNESS_MOOD)})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},INK="#3D322C",PAPER="#FAF7F2",FAMILY_SCENES_2=[{id:"scene_evening_dinner_table",title:"S\u0131cak Ak\u015Fam Sofras\u0131",subtitle:"Mum \u0131\u015F\u0131kl\u0131 masa, sohbet kartlar\u0131 ve payla\u015F\u0131m k\xF6\u015Fesi",width:1280,height:720,category:"scene"},{id:"scene_keepsake_postcard_studio",title:"Hat\u0131ra Kartpostal\u0131 St\xFCdyosu",subtitle:"Sulu boya \xE7er\xE7eveli haftal\u0131k \xE7ocuk hat\u0131ra masas\u0131",width:1280,height:720,category:"scene"}],DINNER_CARDS_4=[{id:"card_dinner_gratitude",themeTr:"\u015E\xFCkran & Ne\u015Fe",questionTr:"Bug\xFCn seni en \xE7ok g\xFCl\xFCmseten minik an hangisiydi?",followUpTr:"Ebeveyn \u0130pucu: \xD6nce kendi g\xFCl\xFCmsedi\u011Finiz bir an\u0131 anlatarak ba\u015Flay\u0131n.",bg:"#FFF6E4",accent:"#E29E52",width:360,height:260,category:"card"},{id:"card_dinner_imagination",themeTr:"Hayal G\xFCc\xFC",questionTr:"Bir bulutun \xFCst\xFCnde ya\u015Fasan evini hangi renge boyard\u0131n?",followUpTr:"Ebeveyn \u0130pucu: Evin penceresinden ne g\xF6r\xFCnd\xFC\u011F\xFCn\xFC sorun.",bg:"#EDF5FA",accent:"#6F9FBE",width:360,height:260,category:"card"},{id:"card_dinner_kindness",themeTr:"\u0130yilik & Empati",questionTr:"Bug\xFCn bir arkada\u015F\u0131na veya ailenden birine nas\u0131l yard\u0131m ettin?",followUpTr:"Ebeveyn \u0130pucu: K\xFC\xE7\xFCk bir payla\u015F\u0131m\u0131 birlikte \u0130yilik A\u011Fac\u0131\u2019na ekleyin.",bg:"#EDF6EF",accent:"#76A480",width:360,height:260,category:"card"},{id:"card_dinner_dream",themeTr:"Yar\u0131nki Macera",questionTr:"Yar\u0131n Umi ile Masal Kasabas\u0131\u2019nda en \xE7ok hangi odaya gidelim?",followUpTr:"Ebeveyn \u0130pucu: Yar\u0131nki 15 dakikal\u0131k ekran plan\u0131n\u0131 birlikte se\xE7in.",bg:"#F7EEF9",accent:"#9E82BF",width:360,height:260,category:"card"}],KEEPSAKE_STAMPS_4=[{id:"stamp_golden_artist",title:"Alt\u0131n Ressam",bg:"#FFF4DE",accent:"#E5A254",width:220,height:220,category:"stamp"},{id:"stamp_story_listener",title:"Masal Dostu",bg:"#FCEEE6",accent:"#C86D4A",width:220,height:220,category:"stamp"},{id:"stamp_kind_heart",title:"\u0130yilik Kalbi",bg:"#EAF5EC",accent:"#78A682",width:220,height:220,category:"stamp"},{id:"stamp_weekly_star",title:"Haftan\u0131n Y\u0131ld\u0131z\u0131",bg:"#F2ECFA",accent:"#9780BE",width:220,height:220,category:"stamp"}];function paperFilter(uid){return`
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="54" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`}function renderFamilySceneSvg(sceneId,uid="p54_sc"){return sceneId==="scene_keepsake_postcard_studio"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Hat\u0131ra Kartpostal\u0131 St\xFCdyosu">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FAF3E7"/>
      <stop offset="100%" stop-color="#EFE1CC"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_bg)"/>
    <!-- Framed keepsake postcard base -->
    <rect x="132" y="84" width="1016" height="552" rx="34" fill="#FFFDF8" stroke="${INK}" stroke-width="5.5"/>
    <rect x="166" y="118" width="948" height="484" rx="22" fill="none" stroke="#DCC8AF" stroke-width="4" stroke-dasharray="14 10"/>
    <!-- Postage stamp corner -->
    <rect x="962" y="148" width="116" height="134" rx="14" fill="#FDF1E4" stroke="${INK}" stroke-width="4" stroke-dasharray="6 5"/>
    <circle cx="1020" cy="215" r="32" fill="#FCE08B" stroke="${INK}" stroke-width="3.8"/>
    <!-- Decorative postcard divider & lines -->
    <line x1="650" y1="158" x2="650" y2="562" stroke="#E0D2BF" stroke-width="4" stroke-linecap="round"/>
    <line x1="704" y1="364" x2="1064" y2="364" stroke="#DFD1BE" stroke-width="4" stroke-linecap="round"/>
    <line x1="704" y1="434" x2="1064" y2="434" stroke="#DFD1BE" stroke-width="4" stroke-linecap="round"/>
    <line x1="704" y1="504" x2="980" y2="504" stroke="#DFD1BE" stroke-width="4" stroke-linecap="round"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="S\u0131cak Ak\u015Fam Sofras\u0131">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_room" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FBF2E4"/>
      <stop offset="100%" stop-color="#F0DEC5"/>
    </linearGradient>
    <radialGradient id="${uid}_lamp" cx="0.5" cy="0.22" r="0.52">
      <stop offset="0%" stop-color="#FFF5C8" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#FFF5C8" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_room)"/>
    <circle cx="640" cy="180" r="380" fill="url(#${uid}_lamp)"/>
    <!-- Hanging warm pendant lamp -->
    <line x1="640" y1="0" x2="640" y2="128" stroke="${INK}" stroke-width="5"/>
    <path d="M 552 178 Q 640 98 728 178 Z" fill="#D98A68" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="640" cy="184" r="20" fill="#FFF2B8" stroke="${INK}" stroke-width="3.8"/>
    <!-- Cozy round dining table -->
    <ellipse cx="640" cy="548" rx="520" ry="156" fill="#E3BC93" stroke="${INK}" stroke-width="5.5"/>
    <ellipse cx="640" cy="540" rx="466" ry="126" fill="#FAF4E9" stroke="#D9C6AF" stroke-width="4" stroke-dasharray="14 10"/>
    <!-- Teapot & mugs -->
    <circle cx="310" cy="512" r="46" fill="#9BC2A2" stroke="${INK}" stroke-width="4.5"/>
    <path d="M 264 510 L 236 492" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <rect x="920" y="492" width="54" height="58" rx="14" fill="#F2B8B5" stroke="${INK}" stroke-width="4.2"/>
    <rect x="992" y="510" width="52" height="54" rx="14" fill="#FCE08B" stroke="${INK}" stroke-width="4.2"/>
  </g>
</svg>`}function renderDinnerCardSvg(cardId,uid="p54_cd"){const item=DINNER_CARDS_4.find(c=>c.id===cardId)||DINNER_CARDS_4[0];let icon="";return cardId==="card_dinner_imagination"?icon=`<path d="M 134 156 C 118 156 114 134 128 126 C 130 104 156 94 174 104 C 190 90 222 98 224 122 C 242 126 244 156 222 156 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`:cardId==="card_dinner_kindness"?icon=`<path d="M 180 166 C 142 140 128 114 134 94 C 140 76 164 74 180 94 C 196 74 220 76 226 94 C 232 114 218 140 180 166 Z" fill="#E89A94" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`:cardId==="card_dinner_dream"?icon=`<path d="M 180 78 L 191 108 L 224 110 L 198 130 L 206 162 L 180 144 L 154 162 L 162 130 L 136 110 L 169 108 Z" fill="#FCE08B" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`:icon=`<circle cx="180" cy="122" r="34" fill="#FCE08B" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="168" cy="118" r="4" fill="${INK}"/>
      <circle cx="192" cy="118" r="4" fill="${INK}"/>
      <path d="M 171 130 Q 180 138 189 130" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260" width="360" height="260" role="img" aria-label="${item.themeTr}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <rect x="14" y="14" width="332" height="232" rx="30" fill="${item.bg}" stroke="${INK}" stroke-width="5"/>
    <rect x="30" y="30" width="300" height="200" rx="20" fill="none" stroke="${item.accent}" stroke-width="3.5" stroke-dasharray="10 8"/>
    ${icon}
    <line x1="100" y1="196" x2="260" y2="196" stroke="${item.accent}" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
  </g>
</svg>`}function renderKeepsakeStampSvg(stampId,uid="p54_st"){const item=KEEPSAKE_STAMPS_4.find(s=>s.id===stampId)||KEEPSAKE_STAMPS_4[0];let glyph="";return stampId==="stamp_story_listener"?glyph=`<path d="M 60 134 Q 110 116 160 134 L 154 84 Q 110 72 66 84 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <line x1="110" y1="78" x2="110" y2="124" stroke="${INK}" stroke-width="4"/>`:stampId==="stamp_kind_heart"?glyph=`<path d="M 110 156 C 72 132 58 106 64 86 C 70 68 94 66 110 86 C 126 66 150 68 156 86 C 162 106 148 132 110 156 Z" fill="#9BC99F" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`:stampId==="stamp_weekly_star"?glyph=`<path d="M 110 56 L 124 90 L 160 94 L 132 118 L 140 154 L 110 135 L 80 154 L 88 118 L 60 94 L 96 90 Z" fill="#FCE08B" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`:glyph=`<circle cx="110" cy="110" r="38" fill="#FCE08B" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="94" cy="98" r="7" fill="#DE6D75"/>
      <circle cx="126" cy="98" r="7" fill="#73AECF"/>
      <circle cx="110" cy="126" r="7" fill="#82B389"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <rect x="22" y="22" width="176" height="176" rx="28" fill="#FFFDF8" stroke="${INK}" stroke-width="5" stroke-dasharray="10 7"/>
    <rect x="38" y="38" width="144" height="144" rx="20" fill="${item.bg}" stroke="${item.accent}" stroke-width="4"/>
    ${glyph}
  </g>
</svg>`}function buildKeepsakePostcardSvg({childName="Defne",ageBand="3-4",artworkTitle="Y\u0131ld\u0131z Roketi",stickersCount=0,bloomsCount=0,storiesCount=1}){const safeName=String(childName).replace(/[<>&"]/g,""),safeArt=String(artworkTitle).replace(/[<>&"]/g,"");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 720" width="1080" height="720">
  <rect width="1080" height="720" fill="#FAF3E7"/>
  <rect x="36" y="36" width="1008" height="648" rx="36" fill="#FFFDF8" stroke="${INK}" stroke-width="6"/>
  <rect x="64" y="64" width="952" height="592" rx="24" fill="none" stroke="#DCC8AF" stroke-width="4" stroke-dasharray="14 10"/>
  <text x="104" y="138" font-family="Georgia, serif" font-size="24" fill="#8B6A4F" font-weight="bold">BOYA \xB7 DUY \xB7 S\xD6YLE \xB7 HAFTALIK HATIRA KARTPOSTALI</text>
  <text x="104" y="218" font-family="Georgia, serif" font-size="54" fill="${INK}" font-weight="bold">${safeName}\u2019nin Masal G\xFCn\xFC</text>
  <text x="104" y="270" font-family="system-ui, sans-serif" font-size="24" fill="#6B5B51">${ageBand} Ya\u015F D\xFCnyas\u0131 \xB7 \xD6ne \xC7\u0131kan Eser: ${safeArt}</text>
  <rect x="104" y="324" width="260" height="156" rx="24" fill="#FFF6E4" stroke="${INK}" stroke-width="4"/>
  <text x="234" y="392" text-anchor="middle" font-family="Georgia, serif" font-size="48" fill="#C86D4A" font-weight="bold">${stickersCount}/6</text>
  <text x="234" y="438" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" fill="${INK}" font-weight="bold">\xC7\u0131kartma</text>
  <rect x="410" y="324" width="260" height="156" rx="24" fill="#EDF6EF" stroke="${INK}" stroke-width="4"/>
  <text x="540" y="392" text-anchor="middle" font-family="Georgia, serif" font-size="48" fill="#5D8F69" font-weight="bold">${bloomsCount}/4</text>
  <text x="540" y="438" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" fill="${INK}" font-weight="bold">\u0130yilik \xC7i\xE7e\u011Fi</text>
  <rect x="716" y="324" width="260" height="156" rx="24" fill="#F7EEF9" stroke="${INK}" stroke-width="4"/>
  <text x="846" y="392" text-anchor="middle" font-family="Georgia, serif" font-size="48" fill="#846BB0" font-weight="bold">${storiesCount}</text>
  <text x="846" y="438" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" fill="${INK}" font-weight="bold">Masal Okundu</text>
  <text x="104" y="576" font-family="Georgia, serif" font-size="24" fill="#6B5B51">\u201CHer renk bir hayal, her masal bir g\xFCl\xFCmseme\u2026\u201D</text>
</svg>`}function playCardFlipCue(){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine",osc.frequency.setValueAtTime(587.33,now),osc.frequency.exponentialRampToValueAtTime(783.99,now+.12),gain.gain.setValueAtTime(.001,now),gain.gain.exponentialRampToValueAtTime(.1,now+.02),gain.gain.exponentialRampToValueAtTime(8e-4,now+.2),osc.connect(gain),gain.connect(ctx.destination),osc.start(now),osc.stop(now+.22)}catch{}}const PACK54_FAMILY_KEEPSAKE={id:"54-aile-sofra-kartlari-ve-hatira-karti-v2",title:"Aile Sofra Kartlar\u0131 & Hat\u0131ra Kartpostal\u0131 UI Kiti v2",count:10,scenes:FAMILY_SCENES_2,cards:DINNER_CARDS_4,stamps:KEEPSAKE_STAMPS_4,renderFamilySceneSvg,renderDinnerCardSvg,renderKeepsakeStampSvg,buildKeepsakePostcardSvg,playCardFlipCue,palette:{ink:INK,paper:PAPER}};typeof window<"u"&&(window.BDS_FAMILY_KEEPSAKE_PACK54=PACK54_FAMILY_KEEPSAKE)})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},INK="#3D322C",PAPER="#FAF7F2",TOWN_SEASONS_4=[{id:"season_spring_blossoms",seasonKey:"spring",title:"Bahar",subtitle:"Pembe \xE7i\xE7ek yapraklar\u0131 ve u\xE7u\u015Fan kelebekler",accent:"#DF8A95",bg:"#FCEEF1",width:1280,height:720,category:"season"},{id:"season_summer_sunbeams",seasonKey:"summer",title:"Yaz",subtitle:"Alt\u0131n g\xFCne\u015F \u0131\u015F\u0131nlar\u0131 ve s\xFCz\xFClen k\u0131rlang\u0131\xE7lar",accent:"#E2A343",bg:"#FFF6E0",width:1280,height:720,category:"season"},{id:"season_autumn_leaves",seasonKey:"autumn",title:"Sonbahar",subtitle:"Savrulan kehribar ve tar\xE7\u0131n yapraklar\u0131",accent:"#C86D4A",bg:"#FBEFE6",width:1280,height:720,category:"season"},{id:"season_winter_snowfall",seasonKey:"winter",title:"K\u0131\u015F",subtitle:"Yumu\u015Fak kar taneleri ve s\u0131cak fener \u0131\u015F\u0131lt\u0131s\u0131",accent:"#6F9DBB",bg:"#EDF5FA",width:1280,height:720,category:"season"}],TOWN_FRIENDS_3=[{id:"friend_pipo_hedgehog",name:"Kirpi Pipo",roleTr:"Merakl\u0131 K\xE2\u015Fif",greetingTr:"Merhaba! Ben Kirpi Pipo. Bug\xFCn kasabada f\u0131nd\u0131k ve gizli yaprak izleri ar\u0131yorum!",speechEn:"Hello! I am Pipo the Hedgehog. Let us explore the living town!",x:"24%",y:"68%",accent:"#C86D4A",bg:"#FCEEE6",noteFreq:523.25,width:240,height:240,category:"friend"},{id:"friend_lulu_owl",name:"Bayku\u015F Lulu",roleTr:"Masalc\u0131 Ressam",greetingTr:"Huu-huu! Ben Bayku\u015F Lulu. Yeni kelimeler ve masallar \xF6\u011Frenmek ister misin?",speechEn:"Hoo-hoo! I am Lulu the Owl. Ready for a new story and words?",x:"52%",y:"46%",accent:"#8D77B8",bg:"#F3EEFA",noteFreq:659.25,width:240,height:240,category:"friend"},{id:"friend_toto_turtle",name:"Kaplumba\u011Fa Toto",roleTr:"Sakin Bah\xE7\u0131van",greetingTr:"Yava\u015F yava\u015F ama ne\u015Feyle! Ben Toto. \xC7i\xE7ekleri ve teraryumunu birlikte sulayal\u0131m m\u0131?",speechEn:"Slow and happy! I am Toto the Turtle. Let us water our garden together!",x:"76%",y:"66%",accent:"#6E9F7B",bg:"#EAF5EC",noteFreq:587.33,width:240,height:240,category:"friend"}],TOWN_WEATHER_BADGES_3=[{id:"badge_season_explorer",title:"D\xF6rt Mevsim K\xE2\u015Fifi",bg:"#FFF6E4",accent:"#E29E4D",width:220,height:220,category:"badge"},{id:"badge_town_friendship",title:"Kasaba Dostluk Rozeti",bg:"#FCEEE6",accent:"#C86D4A",width:220,height:220,category:"badge"},{id:"badge_meadow_greeting",title:"\xC7ay\u0131r Selam\u0131 Madalyonu",bg:"#EAF5EC",accent:"#6F9F7D",width:220,height:220,category:"badge"}];function paperFilter(uid){return`
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="55" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`}function renderTownSeasonOverlaySvg(seasonId,uid="p55_se"){return seasonId==="season_summer_sunbeams"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Yaz Mevsimi Katman\u0131">
  <defs>
    ${paperFilter(uid)}
    <radialGradient id="${uid}_sun" cx="15%" cy="15%" r="55%">
      <stop offset="0%" stop-color="#FCE694" stop-opacity="0.58"/>
      <stop offset="60%" stop-color="#FCE694" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#FCE694" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_sun)"/>
    <circle cx="154" cy="112" r="56" fill="#FCE08B" stroke="${INK}" stroke-width="4.5"/>
    <path d="M 154 34 V 16 M 234 112 H 254 M 74 112 H 54 M 212 56 L 228 40 M 96 56 L 80 40 M 212 168 L 228 184" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 410 132 Q 428 112 446 132 Q 464 112 482 132" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M 880 156 Q 896 138 912 156 Q 928 138 944 156" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="340" cy="240" r="8" fill="#FFF7D6" opacity="0.8"/>
    <circle cx="960" cy="260" r="10" fill="#FFF7D6" opacity="0.75"/>
    <circle cx="660" cy="160" r="7" fill="#FFF7D6" opacity="0.8"/>
  </g>
</svg>`:seasonId==="season_autumn_leaves"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Sonbahar Mevsimi Katman\u0131">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="#F2B880" opacity="0.14"/>
    <path d="M 120 176 Q 280 130 430 184" fill="none" stroke="#C86D4A" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="14 12" opacity="0.6"/>
    <path d="M 780 144 Q 960 112 1140 166" fill="none" stroke="#C86D4A" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="14 12" opacity="0.6"/>
    <path d="M 210 140 Q 246 112 252 158 Q 222 178 210 140 Z" fill="#E07A5F" stroke="${INK}" stroke-width="3.8"/>
    <path d="M 480 218 Q 518 196 516 238 Q 486 254 480 218 Z" fill="#E8A955" stroke="${INK}" stroke-width="3.8"/>
    <path d="M 740 124 Q 778 102 782 146 Q 752 162 740 124 Z" fill="#D5734E" stroke="${INK}" stroke-width="3.8"/>
    <path d="M 1030 226 Q 1068 202 1066 248 Q 1034 260 1030 226 Z" fill="#E8A955" stroke="${INK}" stroke-width="3.8"/>
    <path d="M 330 560 Q 368 542 362 582 Q 332 592 330 560 Z" fill="#C86D4A" stroke="${INK}" stroke-width="3.8"/>
    <path d="M 910 580 Q 946 556 948 598 Q 918 612 910 580 Z" fill="#E0944D" stroke="${INK}" stroke-width="3.8"/>
  </g>
</svg>`:seasonId==="season_winter_snowfall"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="K\u0131\u015F Mevsimi Katman\u0131">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="#BBD9EC" opacity="0.22"/>
    <g fill="#FFFDF9" stroke="${INK}" stroke-width="3">
      <circle cx="164" cy="120" r="10"/>
      <circle cx="352" cy="184" r="12"/>
      <circle cx="548" cy="108" r="9"/>
      <circle cx="764" cy="168" r="13"/>
      <circle cx="984" cy="118" r="10"/>
      <circle cx="1136" cy="212" r="11"/>
      <circle cx="248" cy="340" r="9"/>
      <circle cx="640" cy="290" r="11"/>
      <circle cx="888" cy="340" r="9"/>
      <circle cx="1076" cy="420" r="12"/>
    </g>
    <g stroke="#FFFDF9" stroke-width="4" stroke-linecap="round">
      <path d="M 442 132 V 164 M 426 148 H 458 M 431 137 L 453 159 M 453 137 L 431 159"/>
      <path d="M 862 212 V 244 M 846 228 H 878 M 851 217 L 873 239 M 873 217 L 851 239"/>
    </g>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Bahar Mevsimi Katman\u0131">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round">
      <circle cx="212" cy="146" r="14" fill="#F8C6D0"/>
      <circle cx="232" cy="146" r="14" fill="#F8C6D0"/>
      <circle cx="222" cy="130" r="14" fill="#F8C6D0"/>
      <circle cx="222" cy="142" r="7" fill="#FCE08B"/>

      <circle cx="964" cy="154" r="13" fill="#F8C6D0"/>
      <circle cx="982" cy="154" r="13" fill="#F8C6D0"/>
      <circle cx="973" cy="138" r="13" fill="#F8C6D0"/>
      <circle cx="973" cy="150" r="6" fill="#FCE08B"/>
    </g>
    <path d="M 476 196 Q 498 184 502 208 Q 480 218 476 196 Z" fill="#F8C6D0" stroke="${INK}" stroke-width="3"/>
    <path d="M 730 142 Q 752 130 756 154 Q 734 164 730 142 Z" fill="#CDE6D3" stroke="${INK}" stroke-width="3"/>
    <path d="M 1094 274 Q 1116 262 1120 286 Q 1098 296 1094 274 Z" fill="#F8C6D0" stroke="${INK}" stroke-width="3"/>
    <path d="M 326 266 Q 312 246 334 252 Q 356 246 342 266 Q 354 282 334 274 Q 314 282 326 266 Z" fill="#FCE08B" stroke="${INK}" stroke-width="3.5"/>
  </g>
</svg>`}function renderTownFriendSvg(friendId,uid="p55_fr"){const wrap=(label,bg,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${label}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <circle cx="120" cy="120" r="102" fill="${bg}" stroke="${INK}" stroke-width="5.5"/>
    <ellipse cx="120" cy="192" rx="58" ry="12" fill="#DFD1BE" opacity="0.65"/>
    ${body}
  </g>
</svg>`;return friendId==="friend_lulu_owl"?wrap("Bayku\u015F Lulu","#F3EEFA",`<ellipse cx="120" cy="132" rx="54" ry="62" fill="#A68CC8" stroke="${INK}" stroke-width="5"/>
       <path d="M 80 80 L 94 56 L 106 76 M 160 80 L 146 56 L 134 76" fill="#8C71B2" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
       <ellipse cx="120" cy="148" rx="34" ry="38" fill="#FAF2E4" stroke="${INK}" stroke-width="4"/>
       <circle cx="100" cy="108" r="18" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>
       <circle cx="140" cy="108" r="18" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>
       <circle cx="102" cy="108" r="6" fill="${INK}"/>
       <circle cx="138" cy="108" r="6" fill="${INK}"/>
       <polygon points="112,120 128,120 120,134" fill="#F2B857" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
       <path d="M 66 132 Q 52 152 72 162 M 174 132 Q 188 152 168 162" fill="#8C71B2" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`):friendId==="friend_toto_turtle"?wrap("Kaplumba\u011Fa Toto","#EAF5EC",`<path d="M 56 154 Q 112 72 174 154 Z" fill="#77A984" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>
       <path d="M 88 152 Q 114 108 142 152" fill="none" stroke="#537E5F" stroke-width="4.5" stroke-linecap="round"/>
       <circle cx="176" cy="126" r="24" fill="#B7D9A6" stroke="${INK}" stroke-width="4.8"/>
       <circle cx="182" cy="120" r="4.8" fill="${INK}"/>
       <path d="M 172 134 Q 182 142 190 134" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
       <rect x="64" y="152" width="114" height="20" rx="10" fill="#F2CC6B" stroke="${INK}" stroke-width="4.5"/>
       <rect x="76" y="168" width="22" height="18" rx="8" fill="#B7D9A6" stroke="${INK}" stroke-width="4"/>
       <rect x="142" y="168" width="22" height="18" rx="8" fill="#B7D9A6" stroke="${INK}" stroke-width="4"/>`):wrap("Kirpi Pipo","#FCEEE6",`<path d="M 56 152 L 46 122 L 70 108 L 70 80 L 100 84 L 122 64 L 146 84 L 174 82 L 172 110 L 194 128 L 182 156 Z" fill="#9E6A4F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
     <ellipse cx="122" cy="144" rx="52" ry="40" fill="#F4DEC6" stroke="${INK}" stroke-width="5"/>
     <circle cx="104" cy="134" r="5.5" fill="${INK}"/>
     <circle cx="140" cy="134" r="5.5" fill="${INK}"/>
     <circle cx="90" cy="146" r="7" fill="#F0A59B" opacity="0.7"/>
     <circle cx="154" cy="146" r="7" fill="#F0A59B" opacity="0.7"/>
     <circle cx="122" cy="148" r="7" fill="${INK}"/>
     <path d="M 112 160 Q 122 170 132 160" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`)}function renderTownBadgeSvg(badgeId,uid="p55_bd"){const item=TOWN_WEATHER_BADGES_3.find(b=>b.id===badgeId)||TOWN_WEATHER_BADGES_3[0];let glyph="";return badgeId==="badge_town_friendship"?glyph=`<path d="M 110 156 C 68 128 60 88 86 74 C 102 66 110 82 110 88 C 110 82 118 66 134 74 C 160 88 152 128 110 156 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`:badgeId==="badge_meadow_greeting"?glyph=`<path d="M 74 146 Q 110 74 148 146 Q 110 162 74 146 Z" fill="#77A984" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <line x1="110" y1="98" x2="110" y2="164" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`:glyph=`<circle cx="110" cy="110" r="32" fill="#FCE08B" stroke="${INK}" stroke-width="5"/>
      <path d="M 110 58 V 70 M 110 150 V 162 M 58 110 H 70 M 150 110 H 162" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <circle cx="110" cy="110" r="90" fill="#FFFDF8" stroke="${INK}" stroke-width="5.5"/>
    <circle cx="110" cy="110" r="74" fill="${item.bg}" stroke="${item.accent}" stroke-width="4" stroke-dasharray="10 7"/>
    ${glyph}
  </g>
</svg>`}function playFriendHelloCue(freq=587.33){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;[freq,freq*1.25].forEach((f,idx)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine",osc.frequency.setValueAtTime(f,now+idx*.11),gain.gain.setValueAtTime(.001,now+idx*.11),gain.gain.exponentialRampToValueAtTime(.1,now+idx*.11+.02),gain.gain.exponentialRampToValueAtTime(8e-4,now+idx*.11+.24),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+idx*.11),osc.stop(now+idx*.11+.26)})}catch{}}const PACK55_TOWN_FRIENDS_SEASONS={id:"55-kasaba-dostlari-ve-mevsimler-v2",title:"Kasaba Dostlar\u0131 & Mevsimler UI Kiti v2",count:10,seasons:TOWN_SEASONS_4,friends:TOWN_FRIENDS_3,badges:TOWN_WEATHER_BADGES_3,renderTownSeasonOverlaySvg,renderTownFriendSvg,renderTownBadgeSvg,playFriendHelloCue,palette:{ink:INK,paper:PAPER}};typeof window<"u"&&(window.BDS_TOWN_FRIENDS_SEASONS_PACK55=PACK55_TOWN_FRIENDS_SEASONS)})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},INK="#3D322C",PAPER="#FAF7F2",DICTIONARY_SCENES_2=[{id:"scene_dictionary_oak_desk",title:"G\xFCne\u015Fli Kelime Masas\u0131",subtitle:"Ah\u015Fap kitapl\u0131k, s\u0131cak \u0131\u015F\u0131k ve \xE7ift dilli resimli kelime k\xF6\u015Fesi",width:1280,height:720,category:"scene"},{id:"scene_dictionary_star_shelf",title:"Y\u0131ld\u0131zl\u0131 Gece S\xF6zl\xFCk Raf\u0131",subtitle:"Ak\u015Fam sakin modunda fener \u0131\u015F\u0131kl\u0131 masal s\xF6zl\xFC\u011F\xFC",width:1280,height:720,category:"scene"}],BILINGUAL_WORDS_8=[{id:"word_sun",tr:"G\xFCne\u015F",en:"Sun",exampleTr:"G\xFCne\u015F sabahlar\u0131 masal kasabas\u0131n\u0131 \u0131s\u0131t\u0131r.",exampleEn:"The warm sun smiles over our storybook town.",bg:"#FFF4D4",accent:"#E2A343",noteFreq:523.25,width:240,height:240,category:"word"},{id:"word_cloud",tr:"Bulut",en:"Cloud",exampleTr:"Yumu\u015Fac\u0131k beyaz bulut g\xF6ky\xFCz\xFCnde s\xFCz\xFCl\xFCr.",exampleEn:"A fluffy white cloud drifts gently in the sky.",bg:"#EDF5FA",accent:"#6F9DBB",noteFreq:587.33,width:240,height:240,category:"word"},{id:"word_star",tr:"Y\u0131ld\u0131z",en:"Star",exampleTr:"Gece olunca alt\u0131n y\u0131ld\u0131zlar g\xF6z k\u0131rpar.",exampleEn:"Golden stars twinkle softly at bedtime.",bg:"#F4EEFA",accent:"#8E77B8",noteFreq:659.25,width:240,height:240,category:"word"},{id:"word_butterfly",tr:"Kelebek",en:"Butterfly",exampleTr:"Renkli kelebek papatyalar\u0131n \xFCst\xFCnde u\xE7ar.",exampleEn:"A bright butterfly flutters over the daisies.",bg:"#FCEEF1",accent:"#D87D8F",noteFreq:698.46,width:240,height:240,category:"word"},{id:"word_tree",tr:"A\u011Fa\xE7",en:"Tree",exampleTr:"B\xFCy\xFCk me\u015Fe a\u011Fac\u0131 ku\u015Flara yuva olur.",exampleEn:"The friendly oak tree shelters little birds.",bg:"#EAF5EC",accent:"#6F9F7D",noteFreq:783.99,width:240,height:240,category:"word"},{id:"word_boat",tr:"Tekne",en:"Boat",exampleTr:"K\xE2\u011F\u0131t tekne berrak derede yolculuk yapar.",exampleEn:"The paper boat sails along the calm stream.",bg:"#E8F4F7",accent:"#5B98AD",noteFreq:880,width:240,height:240,category:"word"},{id:"word_book",tr:"Kitap",en:"Book",exampleTr:"Her masal kitab\u0131 yeni bir macera a\xE7ar.",exampleEn:"Every storybook opens a brand new adventure.",bg:"#FCEEE6",accent:"#C86D4A",noteFreq:987.77,width:240,height:240,category:"word"},{id:"word_rainbow",tr:"G\xF6kku\u015Fa\u011F\u0131",en:"Rainbow",exampleTr:"Ya\u011Fmurdan sonra yedi renkli g\xF6kku\u015Fa\u011F\u0131 \xE7\u0131kar.",exampleEn:"A seven-color rainbow arches after the rain.",bg:"#FFF6E8",accent:"#E07A5F",noteFreq:1046.5,width:240,height:240,category:"word"}];function paperFilter(uid){return`
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="56" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`}function renderDictionarySceneSvg(sceneId,uid="p56_sc"){return sceneId==="scene_dictionary_star_shelf"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Y\u0131ld\u0131zl\u0131 Gece S\xF6zl\xFCk Raf\u0131">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#222641"/>
      <stop offset="100%" stop-color="#353B5E"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_bg)"/>
    <circle cx="190" cy="134" r="56" fill="#FCE5A2" opacity="0.22"/>
    <circle cx="190" cy="134" r="34" fill="#FCE5A2" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="1060" cy="128" r="10" fill="#FCE5A2"/>
    <circle cx="964" cy="184" r="7" fill="#FCE5A2"/>
    <circle cx="380" cy="112" r="8" fill="#FCE5A2"/>
    <rect x="0" y="510" width="1280" height="210" fill="#6F5647" stroke="${INK}" stroke-width="5"/>
    <rect x="92" y="346" width="84" height="164" rx="14" fill="#C86D4A" stroke="${INK}" stroke-width="4.5"/>
    <rect x="186" y="370" width="76" height="140" rx="14" fill="#81B29A" stroke="${INK}" stroke-width="4.5"/>
    <rect x="1028" y="354" width="86" height="156" rx="14" fill="#9A84C2" stroke="${INK}" stroke-width="4.5"/>
    <rect x="1124" y="378" width="72" height="132" rx="14" fill="#E8B356" stroke="${INK}" stroke-width="4.5"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="G\xFCne\u015Fli Kelime Masas\u0131">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDF8EE"/>
      <stop offset="100%" stop-color="#F2E6D4"/>
    </linearGradient>
    <linearGradient id="${uid}_desk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E7C8A4"/>
      <stop offset="100%" stop-color="#CFA57B"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_wall)"/>
    <rect x="90" y="76" width="230" height="240" rx="28" fill="#E6F4FA" stroke="${INK}" stroke-width="5"/>
    <line x1="205" y1="76" x2="205" y2="316" stroke="${INK}" stroke-width="4.5"/>
    <line x1="90" y1="196" x2="320" y2="196" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="154" cy="134" r="24" fill="#FCE08B" stroke="${INK}" stroke-width="3.8"/>
    <rect x="0" y="486" width="1280" height="234" fill="url(#${uid}_desk)" stroke="${INK}" stroke-width="5"/>
    <rect x="980" y="328" width="74" height="158" rx="14" fill="#C86D4A" stroke="${INK}" stroke-width="4.5"/>
    <rect x="1062" y="346" width="74" height="140" rx="14" fill="#81B29A" stroke="${INK}" stroke-width="4.5"/>
    <rect x="1144" y="366" width="68" height="120" rx="14" fill="#F2CC6B" stroke="${INK}" stroke-width="4.5"/>
  </g>
</svg>`}function renderWordCardSvg(wordId,uid="p56_wd"){const item=BILINGUAL_WORDS_8.find(w=>w.id===wordId)||BILINGUAL_WORDS_8[0];let glyph="";return wordId==="word_cloud"?glyph=`<path d="M 64 150 Q 48 150 48 132 Q 48 114 68 112 Q 76 86 106 86 Q 134 86 144 106 Q 168 106 174 126 Q 186 150 162 150 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <circle cx="102" cy="126" r="4.5" fill="${INK}"/><circle cx="132" cy="126" r="4.5" fill="${INK}"/>
      <path d="M 110 136 Q 117 143 124 136" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`:wordId==="word_star"?glyph=`<path d="M 120 52 L 138 96 L 186 100 L 149 131 L 160 178 L 120 153 L 80 178 L 91 131 L 54 100 L 102 96 Z" fill="#FCE08B" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <circle cx="108" cy="116" r="4.5" fill="${INK}"/><circle cx="132" cy="116" r="4.5" fill="${INK}"/>`:wordId==="word_butterfly"?glyph=`<ellipse cx="86" cy="102" rx="34" ry="26" fill="#F2A4B4" stroke="${INK}" stroke-width="5"/>
      <ellipse cx="154" cy="102" rx="34" ry="26" fill="#F2A4B4" stroke="${INK}" stroke-width="5"/>
      <ellipse cx="94" cy="144" rx="24" ry="20" fill="#FCE08B" stroke="${INK}" stroke-width="5"/>
      <ellipse cx="146" cy="144" rx="24" ry="20" fill="#FCE08B" stroke="${INK}" stroke-width="5"/>
      <rect x="112" y="84" width="16" height="84" rx="8" fill="#6F5647" stroke="${INK}" stroke-width="4.5"/>`:wordId==="word_tree"?glyph=`<rect x="106" y="136" width="28" height="52" rx="10" fill="#9E6A4F" stroke="${INK}" stroke-width="5"/>
      <circle cx="120" cy="96" r="44" fill="#81B29A" stroke="${INK}" stroke-width="5"/>
      <circle cx="88" cy="116" r="28" fill="#97C3A9" stroke="${INK}" stroke-width="5"/>
      <circle cx="152" cy="116" r="28" fill="#97C3A9" stroke="${INK}" stroke-width="5"/>`:wordId==="word_boat"?glyph=`<polygon points="120,58 84,128 156,128" fill="#FFFDF8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="52,132 188,132 164,172 76,172" fill="#E07A5F" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M 48 184 Q 84 174 120 184 Q 156 194 192 184" fill="none" stroke="#6F9DBB" stroke-width="5" stroke-linecap="round"/>`:wordId==="word_book"?glyph=`<path d="M 48 82 Q 86 68 120 88 Q 154 68 192 82 V 168 Q 154 154 120 174 Q 86 154 48 168 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <line x1="120" y1="88" x2="120" y2="174" stroke="${INK}" stroke-width="4.5"/>
      <line x1="66" y1="108" x2="104" y2="108" stroke="#C86D4A" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="136" y1="108" x2="174" y2="108" stroke="#81B29A" stroke-width="4.5" stroke-linecap="round"/>`:wordId==="word_rainbow"?glyph=`<path d="M 52 162 A 68 68 0 0 1 188 162" fill="none" stroke="#E07A5F" stroke-width="14" stroke-linecap="round"/>
      <path d="M 68 162 A 52 52 0 0 1 172 162" fill="none" stroke="#F2CC6B" stroke-width="14" stroke-linecap="round"/>
      <path d="M 84 162 A 36 36 0 0 1 156 162" fill="none" stroke="#81B29A" stroke-width="14" stroke-linecap="round"/>
      <path d="M 100 162 A 20 20 0 0 1 140 162" fill="none" stroke="#73AECF" stroke-width="12" stroke-linecap="round"/>`:glyph=`<circle cx="120" cy="120" r="42" fill="#FCE08B" stroke="${INK}" stroke-width="5.5"/>
      <path d="M 120 56 V 42 M 120 198 V 184 M 56 120 H 42 M 198 120 H 184 M 75 75 L 65 65 M 165 75 L 175 65 M 75 165 L 65 175 M 165 165 L 175 175" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="106" cy="116" r="4.8" fill="${INK}"/><circle cx="134" cy="116" r="4.8" fill="${INK}"/>
      <path d="M 108 132 Q 120 142 132 132" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${item.tr} / ${item.en}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <rect x="18" y="18" width="204" height="204" rx="34" fill="#FFFDF8" stroke="${INK}" stroke-width="5.5"/>
    <rect x="30" y="30" width="180" height="180" rx="24" fill="${item.bg}" stroke="${item.accent}" stroke-width="3.5"/>
    ${glyph}
  </g>
</svg>`}function playWordChimeCue(freq=659.25){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="triangle",osc.frequency.setValueAtTime(freq,now),gain.gain.setValueAtTime(.001,now),gain.gain.exponentialRampToValueAtTime(.1,now+.02),gain.gain.exponentialRampToValueAtTime(8e-4,now+.28),osc.connect(gain),gain.connect(ctx.destination),osc.start(now),osc.stop(now+.3)}catch{}}const PACK56_BILINGUAL_DICTIONARY={id:"56-cift-dilli-sesli-sozluk-v2",title:"\xC7ift Dilli Sesli Resimli S\xF6zl\xFCk UI Kiti v2",count:10,scenes:DICTIONARY_SCENES_2,words:BILINGUAL_WORDS_8,renderDictionarySceneSvg,renderWordCardSvg,playWordChimeCue,palette:{ink:INK,paper:PAPER}};typeof window<"u"&&(window.BDS_BILINGUAL_DICTIONARY_PACK56=PACK56_BILINGUAL_DICTIONARY)})(),(function(){"use strict";const __bdsSes=()=>{const S=typeof window<"u"&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null},INK="#3D322C",PAPER="#FAF7F2",TERRARIUM_SCENES_2=[{id:"scene_terrarium_sunny_dome",title:"G\xFCne\u015Fli \xC7ay\u0131r Teraryumu",subtitle:"Cam fanus, yosun tepeci\u011Fi ve g\xFCne\u015F \u0131\u015F\u0131\u011F\u0131 alan canl\u0131 bah\xE7e",width:1280,height:720,category:"scene"},{id:"scene_terrarium_firefly_dome",title:"Ate\u015Fb\xF6cekli Gece Teraryumu",subtitle:"Y\u0131ld\u0131zl\u0131 ak\u015Fam \u0131\u015F\u0131\u011F\u0131 ve parlayan ate\u015Fb\xF6cekleriyle sakin bah\xE7e",width:1280,height:720,category:"scene"}],TERRARIUM_TOOLS_4=[{id:"care_watering_can",effect:"water",title:"Sulama Kab\u0131",actionLabel:"Sula",cheerTr:"\u015E\u0131r\u0131l \u015F\u0131r\u0131l! Taze su damlalar\u0131yla teraryumun canland\u0131!",bg:"#EAF4FA",accent:"#689EC0",width:220,height:220,category:"tool"},{id:"care_berry_treat",effect:"treat",title:"\xC7ilekli \u0130kram",actionLabel:"Besle",cheerTr:"Nefis! Boyad\u0131\u011F\u0131n kahraman tatl\u0131 \xE7ile\u011Fi \xE7ok sevdi!",bg:"#FCEEF1",accent:"#D97282",width:220,height:220,category:"tool"},{id:"care_gentle_brush",effect:"pet",title:"Sihirli F\u0131r\xE7a",actionLabel:"Ok\u015Fa",cheerTr:"Yumu\u015Fac\u0131k! Kahraman\u0131n g\xFCl\xFCmseyip ne\u015Feyle z\u0131plad\u0131!",bg:"#FFF6E4",accent:"#E2A343",width:220,height:220,category:"tool"},{id:"care_music_bell",effect:"chime",title:"M\xFCzik Zili",actionLabel:"\u015Eark\u0131 \xC7al",cheerTr:"\xC7\u0131n-\xE7\u0131n! Sihirli melodiyle teraryumda dans ba\u015Flad\u0131!",bg:"#F3EEFA",accent:"#8E77B8",width:220,height:220,category:"tool"}],TERRARIUM_DECOR_4=[{id:"decor_sprout_clover",title:"Filiz Yonca",threshold:25,x:"24%",y:"72%",accent:"#6F9F7D",width:220,height:220,category:"decor"},{id:"decor_daisy_cluster",title:"Papatya Demeti",threshold:50,x:"76%",y:"70%",accent:"#E2A343",width:220,height:220,category:"decor"},{id:"decor_glow_mushroom",title:"I\u015F\u0131lt\u0131l\u0131 Mantar",threshold:75,x:"32%",y:"46%",accent:"#C86D4A",width:220,height:220,category:"decor"},{id:"decor_golden_rainbow",title:"Mutluluk G\xF6kku\u015Fa\u011F\u0131",threshold:100,x:"68%",y:"34%",accent:"#8E77B8",width:220,height:220,category:"decor"}];function paperFilter(uid){return`
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="57" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`}function renderTerrariumSceneSvg(sceneId,uid="p57_sc"){return sceneId==="scene_terrarium_firefly_dome"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Ate\u015Fb\xF6cekli Gece Teraryumu">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_night" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1E233E"/>
      <stop offset="100%" stop-color="#31395E"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_night)"/>
    <path d="M 220 620 V 350 A 420 310 0 0 1 1060 350 V 620 Z" fill="#2A3356" stroke="#D8D2EC" stroke-width="6"/>
    <path d="M 220 550 Q 640 460 1060 550 V 620 H 220 Z" fill="#4C7365" stroke="${INK}" stroke-width="5"/>
    <rect x="176" y="616" width="928" height="58" rx="26" fill="#6F5647" stroke="${INK}" stroke-width="5"/>
    <circle cx="380" cy="280" r="10" fill="#FCE5A2"/>
    <circle cx="880" cy="250" r="12" fill="#FCE5A2"/>
    <circle cx="640" cy="180" r="9" fill="#FCE5A2"/>
    <circle cx="940" cy="400" r="8" fill="#FCE5A2"/>
  </g>
</svg>`:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="G\xFCne\u015Fli \xC7ay\u0131r Teraryumu">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_room" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FAF4E8"/>
      <stop offset="100%" stop-color="#EFE3D0"/>
    </linearGradient>
    <linearGradient id="${uid}_glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#EAF7FA"/>
      <stop offset="100%" stop-color="#FAFBF5"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_room)"/>
    <!-- Glass Terrarium Dome -->
    <path d="M 220 620 V 350 A 420 310 0 0 1 1060 350 V 620 Z" fill="url(#${uid}_glass)" stroke="${INK}" stroke-width="6"/>
    <path d="M 278 296 A 360 250 0 0 1 510 120" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" opacity="0.72"/>
    <!-- Soft meadow moss floor inside dome -->
    <path d="M 220 550 Q 640 456 1060 550 V 620 H 220 Z" fill="#9AC59D" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="640" cy="566" rx="190" ry="30" fill="#82B086" opacity="0.55"/>
    <!-- Warm wooden terrarium base -->
    <rect x="176" y="616" width="928" height="58" rx="26" fill="#CFA178" stroke="${INK}" stroke-width="5"/>
  </g>
</svg>`}function renderTerrariumToolSvg(toolId,uid="p57_tl"){const item=TERRARIUM_TOOLS_4.find(t=>t.id===toolId)||TERRARIUM_TOOLS_4[0];let glyph="";return toolId==="care_berry_treat"?glyph=`<path d="M 110 166 C 72 146 66 94 110 86 C 154 94 148 146 110 166 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 92 86 L 110 70 L 128 86 L 110 96 Z" fill="#77A984" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="98" cy="116" r="3.5" fill="#FCE5A2"/><circle cx="122" cy="118" r="3.5" fill="#FCE5A2"/><circle cx="110" cy="138" r="3.5" fill="#FCE5A2"/>`:toolId==="care_gentle_brush"?glyph=`<rect x="64" y="102" width="92" height="28" rx="14" fill="#CFA178" stroke="${INK}" stroke-width="5"/>
      <path d="M 74 130 V 158 M 92 130 V 162 M 110 130 V 164 M 128 130 V 162 M 146 130 V 158" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="146" cy="76" r="10" fill="#FCE08B" stroke="${INK}" stroke-width="3.5"/>`:toolId==="care_music_bell"?glyph=`<path d="M 110 66 C 84 66 74 96 70 136 H 150 C 146 96 136 66 110 66 Z" fill="#FCE08B" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="110" cy="148" r="12" fill="#C86D4A" stroke="${INK}" stroke-width="4.5"/>
      <path d="M 52 94 Q 44 110 52 126 M 168 94 Q 176 110 168 126" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`:glyph=`<rect x="66" y="96" width="76" height="62" rx="16" fill="#73AECF" stroke="${INK}" stroke-width="5"/>
      <path d="M 142 124 L 176 94 L 182 108 L 142 142" fill="#73AECF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 80 96 C 80 68 128 68 128 96" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="182" cy="134" r="6" fill="#B9E1EE" stroke="${INK}" stroke-width="3"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <rect x="20" y="20" width="180" height="180" rx="34" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
    <rect x="32" y="32" width="156" height="156" rx="24" fill="${item.bg}" stroke="${item.accent}" stroke-width="3.5"/>
    ${glyph}
  </g>
</svg>`}function renderTerrariumDecorSvg(decorId,uid="p57_dc"){const item=TERRARIUM_DECOR_4.find(d=>d.id===decorId)||TERRARIUM_DECOR_4[0];let glyph="";return decorId==="decor_daisy_cluster"?glyph=`<circle cx="96" cy="98" r="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
      <circle cx="124" cy="98" r="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="82" r="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="114" r="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="98" r="12" fill="#FCE08B" stroke="${INK}" stroke-width="4"/>
      <line x1="110" y1="130" x2="110" y2="174" stroke="#6F9F7D" stroke-width="6" stroke-linecap="round"/>`:decorId==="decor_glow_mushroom"?glyph=`<rect x="94" y="114" width="32" height="54" rx="14" fill="#FAF2E4" stroke="${INK}" stroke-width="5"/>
      <path d="M 56 120 A 54 48 0 0 1 164 120 Z" fill="#E07A5F" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="92" cy="96" r="8" fill="#FFFDF8"/><circle cx="128" cy="100" r="9" fill="#FFFDF8"/>`:decorId==="decor_golden_rainbow"?glyph=`<path d="M 48 148 A 62 62 0 0 1 172 148" fill="none" stroke="#E07A5F" stroke-width="12" stroke-linecap="round"/>
      <path d="M 64 148 A 46 46 0 0 1 156 148" fill="none" stroke="#FCE08B" stroke-width="12" stroke-linecap="round"/>
      <path d="M 80 148 A 30 30 0 0 1 140 148" fill="none" stroke="#81B29A" stroke-width="12" stroke-linecap="round"/>
      <circle cx="52" cy="154" r="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="168" cy="154" r="16" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/>`:glyph=`<line x1="110" y1="106" x2="110" y2="170" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M 110 124 Q 68 96 64 124 Q 88 144 110 124 Z" fill="#81B29A" stroke="${INK}" stroke-width="4.8"/>
      <path d="M 110 118 Q 152 90 156 118 Q 132 138 110 118 Z" fill="#9AC59D" stroke="${INK}" stroke-width="4.8"/>`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    ${glyph}
  </g>
</svg>`}function playTerrariumCareCue(effect="water"){if(!(typeof window>"u"))try{const AudioCtx=__bdsSes();if(!AudioCtx)return;const ctx=new AudioCtx,now=ctx.currentTime;(effect==="water"?[523.25,659.25,783.99]:effect==="treat"?[587.33,739.99,880]:effect==="pet"?[440,554.37,659.25]:[659.25,783.99,1046.5]).forEach((f,idx)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine",osc.frequency.setValueAtTime(f,now+idx*.08),gain.gain.setValueAtTime(.001,now+idx*.08),gain.gain.exponentialRampToValueAtTime(.09,now+idx*.08+.02),gain.gain.exponentialRampToValueAtTime(8e-4,now+idx*.08+.22),osc.connect(gain),gain.connect(ctx.destination),osc.start(now+idx*.08),osc.stop(now+idx*.08+.24)})}catch{}}const PACK57_LIVING_TERRARIUM={id:"57-canli-teraryum-bakimi-v2",title:"Canl\u0131 Teraryum Bak\u0131m\u0131 (Magic Loop) UI Kiti v2",count:10,scenes:TERRARIUM_SCENES_2,tools:TERRARIUM_TOOLS_4,decors:TERRARIUM_DECOR_4,renderTerrariumSceneSvg,renderTerrariumToolSvg,renderTerrariumDecorSvg,playTerrariumCareCue,palette:{ink:INK,paper:PAPER}};typeof window<"u"&&(window.BDS_LIVING_TERRARIUM_PACK57=PACK57_LIVING_TERRARIUM)})();
