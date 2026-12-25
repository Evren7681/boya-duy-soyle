window.__EK_acilis_ek_js||(window.__EK_acilis_ek_js=1,(function(){"use strict";const STORYBOOK_PALETTE=Object.freeze({cream:"#FFF9EE",creamDeep:"#F6EBD6",paperBorder:"#E8DAC2",ink:"#24305E",inkSoft:"#495682",coral:"#F07468",coralDeep:"#D9574B",sage:"#7FB685",sageDeep:"#589361",sky:"#68B5E8",skyDeep:"#3F92CC",honey:"#F8C957",honeyDeep:"#E2A32D",lavender:"#A68CE0",peach:"#F7B385",berry:"#E77AA4",cocoa:"#8C5E3C"}),CHILD_COLOR_SWATCHES=Object.freeze([{id:"coral",hex:"#F07468",tr:"mercan k\u0131rm\u0131z\u0131s\u0131",en:"red"},{id:"peach",hex:"#F59B56",tr:"turuncu",en:"orange"},{id:"honey",hex:"#F8C957",tr:"bal sar\u0131s\u0131",en:"yellow"},{id:"sage",hex:"#7FB685",tr:"ada\xE7ay\u0131 ye\u015Fili",en:"green"},{id:"sky",hex:"#68B5E8",tr:"g\xF6k mavisi",en:"blue"},{id:"lavender",hex:"#A68CE0",tr:"lavanta moru",en:"purple"},{id:"berry",hex:"#E77AA4",tr:"pembe",en:"pink"},{id:"cocoa",hex:"#A8744F",tr:"kahverengi",en:"brown"}]),ATMOSPHERES=Object.freeze({morning:{id:"morning",labelTr:"Sabah",labelEn:"Morning",zamanParts:["morning"],surePhases:["high"],skyTop:"#BDE4FF",skyMid:"#E6F5FF",skyBottom:"#FFF6DC",sunColor:"#FFE066",sunGlow:"#FFF4B8",sunPos:{cx:230,cy:118,opacity:1},moonOpacity:0,starsOpacity:0,firefliesOpacity:0,lanternGlowOpacity:.15,hillFar:"#B8D9B5",hillMid:"#98C794",hillNear:"#7FB685",ambientTint:"rgba(255, 245, 205, 0.12)",motionScale:1,boboPose:"idle_wave",greetingTr:"G\xFCnayd\u0131n! Kasaba uyand\u0131, ku\u015Flar \u015Fark\u0131 s\xF6yl\xFCyor.",greetingEn:"Good morning! The village is awake!"},day:{id:"day",labelTr:"\xD6\u011Fle",labelEn:"Midday",zamanParts:["day"],surePhases:["high","low"],skyTop:"#7CC4F2",skyMid:"#C7E9FB",skyBottom:"#F5FBE8",sunColor:"#FFD84D",sunGlow:"#FFF2A6",sunPos:{cx:810,cy:88,opacity:1},moonOpacity:0,starsOpacity:0,firefliesOpacity:0,lanternGlowOpacity:.08,hillFar:"#A3CE9F",hillMid:"#88BE84",hillNear:"#71AC76",ambientTint:"rgba(255, 255, 255, 0)",motionScale:1,boboPose:"happy_jump",greetingTr:"Merhaba arkada\u015F\u0131m! Bug\xFCn hangi eve gidelim?",greetingEn:"Hello, my friend! Where shall we play today?"},sunset:{id:"sunset",labelTr:"G\xFCn Bat\u0131m\u0131 \xB7 Oyun G\xFCne\u015Fi Azal\u0131yor",labelEn:"Sunset \xB7 Play Sun Lowering",zamanParts:["evening"],surePhases:["set"],skyTop:"#6A67A8",skyMid:"#E89B82",skyBottom:"#FAD49B",sunColor:"#F58A51",sunGlow:"#FFD099",sunPos:{cx:1365,cy:205,opacity:.95},moonOpacity:.35,starsOpacity:.35,firefliesOpacity:.45,lanternGlowOpacity:.78,hillFar:"#8D84A8",hillMid:"#8C9B7C",hillNear:"#6F8B6D",ambientTint:"rgba(244, 152, 92, 0.18)",motionScale:.75,boboPose:"sleepy_yawn",greetingTr:"Oyun g\xFCne\u015Fi al\xE7al\u0131yor\u2026 Sakin bir masal se\xE7elim mi?",greetingEn:"The play sun is setting\u2026 Shall we pick a calm story?"},night:{id:"night",labelTr:"Gece \xB7 Uyku Vakti",labelEn:"Night \xB7 Bedtime",zamanParts:["evening"],surePhases:["done"],skyTop:"#1F2857",skyMid:"#313E7A",skyBottom:"#515A94",sunColor:"#F58A51",sunGlow:"#F58A51",sunPos:{cx:1460,cy:360,opacity:0},moonOpacity:1,starsOpacity:.95,firefliesOpacity:1,lanternGlowOpacity:1,hillFar:"#39467A",hillMid:"#3B5669",hillNear:"#355A5C",ambientTint:"rgba(26, 35, 78, 0.32)",motionScale:.45,boboPose:"sleeping_blanket",greetingTr:"Ate\u015F b\xF6cekleri \xE7\u0131kt\u0131\u2026 \u0130yi geceler, yar\u0131n g\xF6r\xFC\u015F\xFCr\xFCz!",greetingEn:"Fireflies are glowing\u2026 Good night, see you tomorrow!"}});function resolveAtmosphere({timePart="day",sunPhase="high"}={}){return sunPhase==="done"?ATMOSPHERES.night:sunPhase==="set"||timePart==="evening"?ATMOSPHERES.sunset:timePart==="morning"?ATMOSPHERES.morning:ATMOSPHERES.day}function applyAtmosphereVars(el,atmosphereId){const atm=ATMOSPHERES[atmosphereId]||ATMOSPHERES.day;return!el||!el.style||(el.style.setProperty("--bds-sky-top",atm.skyTop),el.style.setProperty("--bds-sky-mid",atm.skyMid),el.style.setProperty("--bds-sky-bottom",atm.skyBottom),el.style.setProperty("--bds-hill-far",atm.hillFar),el.style.setProperty("--bds-hill-mid",atm.hillMid),el.style.setProperty("--bds-hill-near",atm.hillNear),el.style.setProperty("--bds-ambient-tint",atm.ambientTint),el.style.setProperty("--bds-motion-scale",String(atm.motionScale))),atm}const BRUSH_PATTERNS=Object.freeze([{id:"crayon",trName:"Pastel Boya",enName:"Wax Crayon",description:"K\xE2\u011F\u0131t p\xFCt\xFCrl\xFC, s\u0131cak el \xE7izimi mum pastel dokusu.",minAge:3},{id:"watercolor",trName:"Suluboya",enName:"Watercolor Wash",description:"Yumu\u015Fak \u015Feffaf katmanl\u0131, \u0131\u015F\u0131k ge\xE7iren suluboya y\u0131kamas\u0131.",minAge:3},{id:"glitter",trName:"Par\u0131lt\u0131 / Sim",enName:"Sparkle Glitter",description:"Alt\u0131n y\u0131ld\u0131zlar ve minik \u0131\u015F\u0131k benekleri serpen sihirli boya.",minAge:3},{id:"polka",trName:"Puantiye Rulo",enName:"Polka Roller",description:"Ne\u015Feli krem ve a\xE7\u0131k ton benekli resimli kitap deseni.",minAge:4},{id:"rainbow",trName:"G\xF6kku\u015Fa\u011F\u0131 Rulosu",enName:"Rainbow Roller",description:"Pastel mercan, bal sar\u0131s\u0131, ada\xE7ay\u0131, g\xF6k mavisi ve lavanta ge\xE7i\u015Fi.",minAge:4}]);function buildBrushDefsMarkup(colorHex="#F07468",prefix="bds_brush"){const safeHex=/^#[0-9a-fA-F]{3,8}$/.test(colorHex)?colorHex:"#F07468";return`
    <pattern id="${prefix}_crayon" width="16" height="16" patternUnits="userSpaceOnUse">
      <rect width="16" height="16" fill="${safeHex}" fill-opacity="0.93"/>
      <path d="M0 4 Q4 2 8 4 T16 4" stroke="#FFF9EE" stroke-width="1.3" stroke-opacity="0.22" fill="none"/>
      <path d="M0 11 Q5 13 10 11 T16 11" stroke="#24305E" stroke-width="1" stroke-opacity="0.10" fill="none"/>
      <circle cx="3" cy="3" r="1.1" fill="#FFF9EE" fill-opacity="0.34"/>
      <circle cx="11" cy="7" r="1.4" fill="#FFF9EE" fill-opacity="0.25"/>
      <circle cx="6" cy="13" r="1.2" fill="#24305E" fill-opacity="0.11"/>
      <circle cx="14" cy="14" r="0.9" fill="#FFF9EE" fill-opacity="0.30"/>
    </pattern>
    <pattern id="${prefix}_watercolor" width="56" height="56" patternUnits="userSpaceOnUse">
      <rect width="56" height="56" fill="${safeHex}" fill-opacity="0.56"/>
      <circle cx="16" cy="18" r="22" fill="${safeHex}" fill-opacity="0.24"/>
      <circle cx="44" cy="38" r="20" fill="${safeHex}" fill-opacity="0.20"/>
      <ellipse cx="34" cy="14" rx="18" ry="12" fill="#FFF9EE" fill-opacity="0.24"/>
      <ellipse cx="12" cy="46" rx="16" ry="11" fill="#FFF9EE" fill-opacity="0.18"/>
    </pattern>
    <pattern id="${prefix}_glitter" width="28" height="28" patternUnits="userSpaceOnUse">
      <rect width="28" height="28" fill="${safeHex}"/>
      <path d="M7 2 C7.4 5.2 8.8 6.6 12 7 C8.8 7.4 7.4 8.8 7 12 C6.6 8.8 5.2 7.4 2 7 C5.2 6.6 6.6 5.2 7 2 Z" fill="#FFF7C2" fill-opacity="0.95"/>
      <path d="M21 15 C21.3 17.2 22.3 18.2 24.5 18.5 C22.3 18.8 21.3 19.8 21 22 C20.7 19.8 19.7 18.8 17.5 18.5 C19.7 18.2 20.7 17.2 21 15 Z" fill="#FFFFFF" fill-opacity="0.90"/>
      <circle cx="21" cy="6" r="1.6" fill="#FDE68A" fill-opacity="0.88"/>
      <circle cx="9" cy="22" r="1.4" fill="#FFFFFF" fill-opacity="0.78"/>
    </pattern>
    <pattern id="${prefix}_polka" width="22" height="22" patternUnits="userSpaceOnUse">
      <rect width="22" height="22" fill="${safeHex}"/>
      <circle cx="6" cy="6" r="3.2" fill="#FFF9EE" fill-opacity="0.46"/>
      <circle cx="17" cy="17" r="3.2" fill="#FFF9EE" fill-opacity="0.46"/>
      <circle cx="17" cy="6" r="1.4" fill="#FFF9EE" fill-opacity="0.28"/>
      <circle cx="6" cy="17" r="1.4" fill="#FFF9EE" fill-opacity="0.28"/>
    </pattern>
    <linearGradient id="${prefix}_rainbow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F07468"/>
      <stop offset="25%" stop-color="#F8C957"/>
      <stop offset="52%" stop-color="#7FB685"/>
      <stop offset="76%" stop-color="#68B5E8"/>
      <stop offset="100%" stop-color="#A68CE0"/>
    </linearGradient>
  `}const PAINTED_CREATION_SCHEMA=Object.freeze({version:1,storageKey:"bds_paintedCreations_v1",requiredFields:["id","wordEn","wordTr","dominantColors","svgDataUrl","createdAt"],example:{id:"pc_elephant_1765800000000",wordEn:"elephant",wordTr:"fil",dominantColors:["purple","pink"],svgDataUrl:"data:image/svg+xml;charset=utf-8,...",createdAt:17658e8,motion:"hop"}});function createPaintedCreation({id,wordEn,wordTr,dominantColors=[],svgDataUrl,createdAt=Date.now(),motion="hop"}){return{id:id||`pc_${String(wordEn||"art").toLowerCase().replace(/[^a-z0-9]+/g,"_")}_${createdAt}`,wordEn:String(wordEn||"").trim(),wordTr:String(wordTr||"").trim(),dominantColors:Array.isArray(dominantColors)?dominantColors.slice(0,3):[],svgDataUrl:String(svgDataUrl||""),createdAt:Number(createdAt)||Date.now(),motion}}function validatePaintedCreation(item){return!item||typeof item!="object"?!1:typeof item.id=="string"&&item.id.length>0&&typeof item.wordEn=="string"&&typeof item.wordTr=="string"&&Array.isArray(item.dominantColors)&&typeof item.svgDataUrl=="string"&&typeof item.createdAt=="number"}typeof window<"u"&&(window.BDS_THEME_TOKENS={STORYBOOK_PALETTE,CHILD_COLOR_SWATCHES,ATMOSPHERES,BRUSH_PATTERNS,PAINTED_CREATION_SCHEMA,resolveAtmosphere,applyAtmosphereVars,buildBrushDefsMarkup,createPaintedCreation,validatePaintedCreation})})(),(function(){"use strict";const INK="#24305E",BOBO_POSES=Object.freeze([{id:"idle_wave",labelTr:"El Sall\u0131yor",labelEn:"Waving Hello",hook:"zaman.js \xB7 Ana kar\u015F\u0131lama ve g\xFCnl\xFCk selam",sampleTr:"Merhaba arkada\u015F\u0131m! Bug\xFCn hangi rengi ke\u015Ffedelim?",sampleEn:"Hello, my friend! Let us explore colors today!"},{id:"happy_jump",labelTr:"Ne\u015Feyle Z\u0131pl\u0131yor",labelEn:"Happy Jump",hook:"canlan.js \xB7 Do\u011Fru cevap ve yeni ke\u015Fif sevinci",sampleTr:"Ya\u015Fas\u0131n! Harika bir se\xE7im yapt\u0131n!",sampleEn:"Hooray! You jumped right into it!"},{id:"curious_peek",labelTr:"Merakla Bak\u0131yor",labelEn:"Curious Peek",hook:"sir.js \xB7 Gizli s\xFCrpriz arama ve yeni sahne a\xE7\u0131l\u0131\u015F\u0131",sampleTr:"Hmm\u2026 \u015Eu \xE7al\u0131n\u0131n arkas\u0131nda ne saklan\u0131yor dersin?",sampleEn:"Hmm\u2026 What is hiding over there?"},{id:"proud_clap",labelTr:"Gururla Alk\u0131\u015Fl\u0131yor",labelEn:"Proud Clap",hook:"bobo-bak.js \xB7 Boyama veya \xE7izim tamamlan\u0131nca",sampleTr:"Aferin sana! Harika renkler se\xE7mi\u015Fsin!",sampleEn:"Bravo! I am so proud of your painting!"},{id:"thinking",labelTr:"D\xFC\u015F\xFCn\xFCyor",labelEn:"Thinking",hook:"Oyun sorusu ve masal se\xE7im ekran\u0131",sampleTr:"Acaba hangisini se\xE7sek? D\xFC\u015F\xFCnelim bakal\u0131m\u2026",sampleEn:"Let me think\u2026 Which one shall we choose?"},{id:"surprised",labelTr:"\u015Ea\u015Fk\u0131nl\u0131k",labelEn:"Surprised",hook:"Renk kar\u0131\u015Ft\u0131rma mucizesi ve gizli s\xFCrpriz \xE7\u0131k\u0131\u015F\u0131",sampleTr:"Vay can\u0131na! \u0130ki renk birle\u015Fip yepyeni bir renk oldu!",sampleEn:"Whoa! Look at that colorful surprise!"},{id:"gentle_help",labelTr:"Nazik \u0130pucu",labelEn:"Gentle Help",hook:"nazik.js \xB7 2 yanl\u0131\u015F deneme sonras\u0131 \u015Fefkatli y\xF6nlendirme",sampleTr:"Hi\xE7 sorun de\u011Fil, \u015Fu parlayan yere birlikte bakal\u0131m m\u0131?",sampleEn:"No worries! Let us look right here together."},{id:"celebrate_dance",labelTr:"Kutlama Dans\u0131",labelEn:"Celebrate Dance",hook:"agac.js & gorev.js \xB7 \u0130yilik \xE7i\xE7e\u011Fi ve g\xF6rev tamamlan\u0131nca",sampleTr:"Tebrikler! \u0130yilik a\u011Fac\u0131m\u0131z \xE7i\xE7ek a\xE7t\u0131, dans vakti!",sampleEn:"Yay! Let us do a happy little dance!"},{id:"sleepy_yawn",labelTr:"Uykulu Esneme",labelEn:"Sleepy Yawn",hook:"sure.js \xB7 Oyun g\xFCne\u015Fi batarken (phase: set)",sampleTr:"Haaah\u2026 G\xFCne\u015F al\xE7ald\u0131, yava\u015Flama vakti geldi.",sampleEn:"Yawn\u2026 The sun is getting low, time to wind down."},{id:"sleeping_blanket",labelTr:"Battaniyede Uyuyor",labelEn:"Sleeping Under Blanket",hook:"sure.js \xB7 Ekran kapan\u0131\u015F\u0131 (phase: done) & Uyku Masallar\u0131",sampleTr:"\u0130yi geceler arkada\u015F\u0131m\u2026 Yar\u0131n yine oynayaca\u011F\u0131z.",sampleEn:"Good night, friend\u2026 Sweet dreams!"}]),BOBO_ACCESSORIES=Object.freeze([{id:"none",labelTr:"Aksesuar Yok",labelEn:"None",slot:"head",unlockHintTr:"Sade Umi g\xF6r\xFCn\xFCm\xFC"},{id:"artist_beret",labelTr:"Ressam Beresi",labelEn:"Artist Beret",slot:"head",unlockHintTr:"\u0130lk 3 boyama tamamlan\u0131nca a\xE7\u0131l\u0131r"},{id:"astronaut_helmet",labelTr:"Astronot Kask\u0131",labelEn:"Astronaut Helmet",slot:"head",unlockHintTr:"Uzay / g\xF6ky\xFCz\xFC kategorisinde 3 resim boyay\u0131nca"},{id:"sunglasses",labelTr:"G\xFCne\u015F G\xF6zl\xFC\u011F\xFC",labelEn:"Sunglasses",slot:"eyes",unlockHintTr:"Oyun Meydan\u0131nda 5 kelime oyunu kazan\u0131nca"},{id:"yellow_scarf",labelTr:"Sar\u0131 Fular",labelEn:"Yellow Scarf",slot:"neck",unlockHintTr:"Ba\u015Flang\u0131\xE7 hediyesi"},{id:"flower_crown",labelTr:"\xC7i\xE7ekli Ta\xE7",labelEn:"Flower Crown",slot:"head",unlockHintTr:"\u0130yilik A\u011Fac\u0131nda 3 \xE7i\xE7ek a\xE7\u0131nca"},{id:"wizard_hat",labelTr:"Sihirbaz \u015Eapkas\u0131",labelEn:"Wizard Hat",slot:"head",unlockHintTr:"Renk Kar\u0131\u015Ft\u0131r at\xF6lyesinde 5 yeni renk ke\u015Ffedince"},{id:"hero_cape",labelTr:"Kahraman Pelerini",labelEn:"Hero Cape",slot:"back",unlockHintTr:"Evde 3 iyilik g\xF6revi (gorev.js) tamamlay\u0131nca"},{id:"sleep_cap",labelTr:"Uyku Ba\u015Fl\u0131\u011F\u0131",labelEn:"Sleep Cap",slot:"head",unlockHintTr:"\u0130lk Uyku Masal\u0131 dinlendi\u011Finde a\xE7\u0131l\u0131r"}]);function buildBoboDefs(uid){return`
    <defs>
      <radialGradient id="${uid}_fur" cx="42%" cy="34%" r="68%">
        <stop offset="0%" stop-color="#F2BE7E"/>
        <stop offset="56%" stop-color="#DC964F"/>
        <stop offset="100%" stop-color="#B97334"/>
      </radialGradient>
      <radialGradient id="${uid}_furDark" cx="45%" cy="40%" r="65%">
        <stop offset="0%" stop-color="#D78E48"/>
        <stop offset="100%" stop-color="#A8642B"/>
      </radialGradient>
      <radialGradient id="${uid}_cream" cx="50%" cy="38%" r="64%">
        <stop offset="0%" stop-color="#FFFBF2"/>
        <stop offset="72%" stop-color="#F8E7C8"/>
        <stop offset="100%" stop-color="#EAD0A8"/>
      </radialGradient>
      <radialGradient id="${uid}_earIn" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="#F6B9A6"/>
        <stop offset="100%" stop-color="#DF937E"/>
      </radialGradient>
      <radialGradient id="${uid}_cheek" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F27E72" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#F27E72" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${uid}_coral" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F78F82"/>
        <stop offset="100%" stop-color="#D9574B"/>
      </linearGradient>
      <linearGradient id="${uid}_honey" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFE07D"/>
        <stop offset="100%" stop-color="#E5A229"/>
      </linearGradient>
      <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#90CEF7"/>
        <stop offset="100%" stop-color="#4A9BD4"/>
      </linearGradient>
      <linearGradient id="${uid}_sage" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#A3D4A8"/>
        <stop offset="100%" stop-color="#5F9968"/>
      </linearGradient>
      <linearGradient id="${uid}_wizard" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#6B5BB5"/>
        <stop offset="100%" stop-color="#362D6E"/>
      </linearGradient>
      <linearGradient id="${uid}_quilt" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#68B5E8"/>
        <stop offset="50%" stop-color="#7D73BA"/>
        <stop offset="100%" stop-color="#43508A"/>
      </linearGradient>
      <radialGradient id="${uid}_glass" cx="35%" cy="28%" r="70%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.52"/>
        <stop offset="60%" stop-color="#B9E3FC" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#68B5E8" stop-opacity="0.34"/>
      </radialGradient>
      <radialGradient id="${uid}_shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#24305E" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#24305E" stop-opacity="0"/>
      </radialGradient>
    </defs>
  `}function renderEyesAndBrows(pose){if(pose==="sleeping_blanket"||pose==="sleepy_yawn"){const y=pose==="sleeping_blanket"?128:124;return`
      <path d="M126 ${y} C131 ${y+8} 141 ${y+8} 146 ${y}" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M174 ${y} C179 ${y+8} 189 ${y+8} 194 ${y}" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M124 ${y-14} Q136 ${y-19} 147 ${y-13}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>
      <path d="M173 ${y-13} Q184 ${y-19} 196 ${y-14}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>
    `}if(pose==="happy_jump"||pose==="proud_clap"||pose==="celebrate_dance")return`
      <path d="M125 126 C130 116 142 116 147 126" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M173 126 C178 116 190 116 195 126" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M124 108 Q136 102 147 108" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>
      <path d="M173 108 Q184 102 196 108" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>
    `;const pupilDx=pose==="thinking"?2.5:pose==="curious_peek"?2:pose==="gentle_help"?2.5:0,pupilDy=pose==="thinking"?-2.5:0,rY=pose==="surprised"?11.2:9.4,rX=pose==="surprised"?9.4:8.2,browLeft=pose==="thinking"?"M124 109 Q136 102 148 106":pose==="surprised"?"M124 103 Q136 95 148 103":pose==="gentle_help"?"M124 107 Q136 103 148 109":"M125 108 Q136 103 147 108",browRight=pose==="thinking"?"M172 103 Q184 97 196 105":pose==="surprised"?"M172 103 Q184 95 196 103":pose==="gentle_help"?"M172 109 Q184 103 196 107":"M173 108 Q184 103 195 108";return`
    <ellipse cx="136" cy="124" rx="${rX}" ry="${rY}" fill="${INK}"/>
    <ellipse cx="184" cy="124" rx="${rX}" ry="${rY}" fill="${INK}"/>
    <circle cx="${139+pupilDx}" cy="${120+pupilDy}" r="3.4" fill="#FFFFFF"/>
    <circle cx="${187+pupilDx}" cy="${120+pupilDy}" r="3.4" fill="#FFFFFF"/>
    <circle cx="${133+pupilDx}" cy="${128+pupilDy}" r="1.6" fill="#FFFFFF" opacity="0.85"/>
    <circle cx="${181+pupilDx}" cy="${128+pupilDy}" r="1.6" fill="#FFFFFF" opacity="0.85"/>
    <path d="${browLeft}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" opacity="0.82"/>
    <path d="${browRight}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" opacity="0.82"/>
  `}function renderMouth(pose){return pose==="sleepy_yawn"?`
      <ellipse cx="160" cy="153" rx="10" ry="12" fill="#8C383B" stroke="${INK}" stroke-width="3"/>
      <path d="M153 159 Q160 155 167 159 Q160 165 153 159 Z" fill="#F28A8A"/>
    `:pose==="surprised"?`<ellipse cx="160" cy="152" rx="7.5" ry="9" fill="#8C383B" stroke="${INK}" stroke-width="3"/>`:pose==="thinking"?`<path d="M152 151 Q161 148 169 152" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`:pose==="curious_peek"?`<path d="M151 149 Q160 155 168 148" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`:pose==="sleeping_blanket"?`<path d="M152 151 Q160 156 168 151" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`:pose==="happy_jump"||pose==="celebrate_dance"?`
      <path d="M146 146 Q160 164 174 146 Z" fill="#8C383B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M152 154 Q160 150 168 154 Q160 161 152 154 Z" fill="#F28A8A"/>
    `:`
    <path d="M160 142 L160 149" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M147 148 C152 156 168 156 173 148" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
  `}function renderAccessoryBack(accessory,uid){return accessory!=="hero_cape"?"":`
    <g id="bobo-back-accessory-slot">
      <path d="M126 176 C92 188 76 238 82 274 C118 264 146 270 160 272 C174 270 202 264 238 274 C244 238 228 188 194 176 Z"
            fill="url(#${uid}_coral)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M132 184 C112 204 102 238 104 260" fill="none" stroke="#FFF9EE" stroke-width="2.4" stroke-linecap="round" opacity="0.45"/>
    </g>
  `}function renderAccessoryFront(accessory,uid){switch(accessory){case"artist_beret":return`
        <path d="M108 82 C102 52 138 38 176 44 C208 49 224 68 212 86 C188 76 134 74 108 82 Z"
              fill="url(#${uid}_coral)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M166 44 C170 33 179 31 183 36" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M114 82 C142 75 182 76 207 85" fill="none" stroke="#9F352C" stroke-width="4" stroke-linecap="round"/>
      `;case"astronaut_helmet":return`
        <circle cx="160" cy="126" r="76" fill="url(#${uid}_glass)" stroke="${INK}" stroke-width="3.8"/>
        <path d="M102 102 C112 76 138 64 162 66" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.72"/>
        <path d="M98 172 C122 188 198 188 222 172 C226 182 216 192 160 192 C104 192 94 182 98 172 Z"
              fill="#FFF9EE" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="122" cy="182" r="3.5" fill="#F07468"/>
        <circle cx="198" cy="182" r="3.5" fill="#68B5E8"/>
      `;case"sunglasses":return`
        <rect x="115" y="112" width="38" height="24" rx="11" fill="#24305E" stroke="#F8C957" stroke-width="3.8"/>
        <rect x="167" y="112" width="38" height="24" rx="11" fill="#24305E" stroke="#F8C957" stroke-width="3.8"/>
        <path d="M153 122 Q160 117 167 122" fill="none" stroke="#F8C957" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M123 118 L131 128 M175 118 L183 128" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>
      `;case"yellow_scarf":return`
        <path d="M116 172 C138 186 182 186 204 172 C208 183 196 196 160 196 C124 196 112 183 116 172 Z"
              fill="url(#${uid}_honey)" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M156 193 L143 216 L158 212 L166 218 L171 193 Z"
              fill="url(#${uid}_honey)" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="160" cy="191" r="6.5" fill="#FFE07D" stroke="${INK}" stroke-width="3"/>
      `;case"flower_crown":return`
        <path d="M110 80 C134 68 186 68 210 80" fill="none" stroke="#5F9968" stroke-width="5.5" stroke-linecap="round"/>
        <g transform="translate(126 73)">
          <circle cx="0" cy="-6" r="5" fill="#F07468" stroke="${INK}" stroke-width="2"/>
          <circle cx="6" cy="0" r="5" fill="#F07468" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="6" r="5" fill="#F07468" stroke="${INK}" stroke-width="2"/>
          <circle cx="-6" cy="0" r="5" fill="#F07468" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="0" r="4" fill="#F8C957"/>
        </g>
        <g transform="translate(160 66)">
          <circle cx="0" cy="-7" r="5.6" fill="#FFF9EE" stroke="${INK}" stroke-width="2"/>
          <circle cx="7" cy="0" r="5.6" fill="#FFF9EE" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="7" r="5.6" fill="#FFF9EE" stroke="${INK}" stroke-width="2"/>
          <circle cx="-7" cy="0" r="5.6" fill="#FFF9EE" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="0" r="4.6" fill="#F8C957"/>
        </g>
        <g transform="translate(194 73)">
          <circle cx="0" cy="-6" r="5" fill="#68B5E8" stroke="${INK}" stroke-width="2"/>
          <circle cx="6" cy="0" r="5" fill="#68B5E8" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="6" r="5" fill="#68B5E8" stroke="${INK}" stroke-width="2"/>
          <circle cx="-6" cy="0" r="5" fill="#68B5E8" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="0" r="4" fill="#F8C957"/>
        </g>
      `;case"wizard_hat":return`
        <path d="M98 84 C132 70 188 70 222 84 C196 92 124 92 98 84 Z"
              fill="url(#${uid}_wizard)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M122 80 C132 42 152 14 176 16 C168 38 184 54 198 80 Z"
              fill="url(#${uid}_wizard)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M154 44 L157 52 L165 53 L159 58 L160 66 L154 62 L148 66 L149 58 L143 53 L151 52 Z"
              fill="#FFE07D"/>
        <circle cx="174" cy="40" r="3" fill="#FFF9EE"/>
      `;case"hero_cape":return`
        <path d="M122 174 C142 184 178 184 198 174" fill="none" stroke="#F8C957" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="160" cy="183" r="7.5" fill="#F8C957" stroke="${INK}" stroke-width="3"/>
      `;case"sleep_cap":return`
        <path d="M108 84 C116 42 176 32 214 58 C226 66 230 82 224 94 C214 82 198 74 176 74 C146 74 124 78 108 84 Z"
              fill="url(#${uid}_sky)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M106 84 C138 74 186 74 214 84 C214 93 106 93 106 84 Z"
              fill="#FFF9EE" stroke="${INK}" stroke-width="3.2"/>
        <circle cx="228" cy="96" r="10" fill="#FFF9EE" stroke="${INK}" stroke-width="3.2"/>
        <path d="M150 56 L152 61 L157 62 L153 65 L154 70 L150 67 L146 70 L147 65 L143 62 L148 61 Z" fill="#FFE07D"/>
      `;default:return""}}function renderPoseExtras(pose,uid){switch(pose){case"happy_jump":return`
        <path d="M78 96 L82 104 L90 106 L83 111 L85 119 L78 114 L71 119 L73 111 L66 106 L74 104 Z" fill="#F8C957" stroke="${INK}" stroke-width="2.2"/>
        <path d="M242 86 L245 93 L252 94 L247 98 L248 105 L242 101 L236 105 L237 98 L232 94 L239 93 Z" fill="#F07468" stroke="${INK}" stroke-width="2"/>
      `;case"proud_clap":return`
        <path d="M150 202 L142 192 M160 198 L160 186 M170 202 L178 192" stroke="#F8C957" stroke-width="3.5" stroke-linecap="round"/>
      `;case"thinking":return`
        <circle cx="236" cy="96" r="6" fill="#FFF9EE" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="250" cy="78" r="9.5" fill="#FFF9EE" stroke="${INK}" stroke-width="2.8"/>
        <path d="M254 44 C264 36 284 38 288 52 C298 56 296 74 282 76 C272 82 254 80 250 70 C240 64 244 48 254 44 Z"
              fill="#FFF9EE" stroke="${INK}" stroke-width="2.8"/>
        <text x="268" y="65" font-family="Outfit, sans-serif" font-size="20" font-weight="700" fill="#24305E">?</text>
      `;case"surprised":return`
        <path d="M76 92 L92 102 M72 114 L90 116 M244 92 L228 102 M248 114 L230 116"
              stroke="#F07468" stroke-width="3.6" stroke-linecap="round"/>
      `;case"gentle_help":return`
        <circle cx="254" cy="186" r="18" fill="#FFF4B8" opacity="0.85"/>
        <path d="M254 174 L257 183 L266 186 L257 189 L254 198 L251 189 L242 186 L251 183 Z"
              fill="#F8C957" stroke="${INK}" stroke-width="2.2"/>
      `;case"celebrate_dance":return`
        <path d="M68 116 C68 102 82 102 82 110 C82 116 74 118 72 114" fill="none" stroke="#68B5E8" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M244 94 L244 74 L258 70 L258 88" fill="none" stroke="#F07468" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="241" cy="95" r="4.5" fill="#F07468"/>
        <circle cx="255" cy="90" r="4.5" fill="#F07468"/>
        <circle cx="88" cy="82" r="5" fill="#7FB685"/>
        <circle cx="232" cy="128" r="4.5" fill="#F8C957"/>
      `;case"sleepy_yawn":case"sleeping_blanket":return`
        <text x="224" y="88" font-family="Outfit, sans-serif" font-size="18" font-weight="700" fill="${INK}" opacity="0.65">z</text>
        <text x="242" y="70" font-family="Outfit, sans-serif" font-size="24" font-weight="700" fill="${INK}" opacity="0.52">Z</text>
        <path d="M72 70 C80 62 80 86 72 78 C64 84 62 66 72 70 Z" fill="url(#${uid}_honey)" opacity="0.85"/>
      `;default:return""}}function renderArms(pose,uid){const fur=`url(#${uid}_furDark)`;switch(pose){case"idle_wave":return`
        <path d="M110 184 C88 198 84 228 98 238 C108 244 120 232 122 214" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M206 184 C232 174 252 146 244 128 C236 116 218 122 214 138 C210 152 204 164 196 172" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="232" cy="136" r="6" fill="#F8E7C8"/>
      `;case"happy_jump":return`
        <path d="M112 182 C84 166 68 140 78 124 C86 112 104 120 110 140" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M208 182 C236 166 252 140 242 124 C234 112 216 120 210 140" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
      `;case"curious_peek":return`
        <path d="M110 186 C96 202 98 228 114 232 C126 234 132 220 128 206" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M208 186 C222 202 220 228 204 232 C192 234 186 220 190 206" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;case"proud_clap":return`
        <path d="M112 186 C106 206 126 222 146 214 C154 210 154 198 144 194" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M208 186 C214 206 194 222 174 214 C166 210 166 198 176 194" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;case"thinking":return`
        <path d="M112 186 C94 204 94 230 108 238 C118 242 128 228 126 212" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M206 186 C222 174 216 154 196 156 C182 158 178 168 188 176" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;case"surprised":return`
        <path d="M112 184 C90 172 90 148 106 144 C118 142 124 156 118 168" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M208 184 C230 172 230 148 214 144 C202 142 196 156 202 168" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;case"gentle_help":return`
        <path d="M112 186 C96 204 98 228 112 234 C122 236 128 224 126 210" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M206 186 C226 190 242 188 244 176 C246 164 230 164 212 172" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;case"celebrate_dance":return`
        <path d="M110 184 C80 182 64 164 74 148 C82 138 100 146 110 162" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M208 184 C234 164 248 136 238 122 C228 112 214 124 208 144" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;case"sleepy_yawn":return`
        <path d="M112 186 C94 204 96 228 110 234 C120 238 128 224 124 210" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M204 186 C214 166 196 146 178 150 C168 152 166 164 178 170" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;default:return""}}function renderBoboSvg({pose="idle_wave",accessory="yellow_scarf",uid=`bobo_${Math.random().toString(36).slice(2,8)}`,className=""}={}){const isSleeping=pose==="sleeping_blanket",bodyLift=pose==="happy_jump"?"translate(0 -14)":pose==="celebrate_dance"?"rotate(-3 160 190)":"",headTilt=pose==="curious_peek"?"rotate(7 160 128)":pose==="thinking"?"rotate(-5 160 128)":pose==="gentle_help"?"rotate(4 160 128)":"",legsMarkup=isSleeping?"":pose==="celebrate_dance"?`
        <ellipse cx="130" cy="264" rx="22" ry="18" transform="rotate(-14 130 264)" fill="url(#${uid}_furDark)" stroke="${INK}" stroke-width="3.8"/>
        <ellipse cx="196" cy="256" rx="22" ry="18" transform="rotate(18 196 256)" fill="url(#${uid}_furDark)" stroke="${INK}" stroke-width="3.8"/>
        <ellipse cx="130" cy="265" rx="11" ry="8" transform="rotate(-14 130 265)" fill="url(#${uid}_cream)"/>
        <ellipse cx="196" cy="257" rx="11" ry="8" transform="rotate(18 196 257)" fill="url(#${uid}_cream)"/>
      `:`
        <ellipse cx="132" cy="264" rx="23" ry="17" fill="url(#${uid}_furDark)" stroke="${INK}" stroke-width="3.8"/>
        <ellipse cx="188" cy="264" rx="23" ry="17" fill="url(#${uid}_furDark)" stroke="${INK}" stroke-width="3.8"/>
        <ellipse cx="132" cy="265" rx="11" ry="8" fill="url(#${uid}_cream)"/>
        <ellipse cx="188" cy="265" rx="11" ry="8" fill="url(#${uid}_cream)"/>
      `,blanketMarkup=isSleeping?`
      <!-- Yast\u0131k -->
      <rect x="64" y="102" width="192" height="82" rx="30" fill="#FFF9EE" stroke="${INK}" stroke-width="3.6"/>
      <path d="M84 118 Q160 110 236 118" fill="none" stroke="#E8DAC2" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Y\u0131ld\u0131zl\u0131 Yorgan -->
      <path d="M56 196 C106 174 214 174 264 196 C272 228 268 262 254 276 L66 276 C52 262 48 228 56 196 Z"
            fill="url(#${uid}_quilt)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M62 204 C112 184 208 184 258 204" fill="none" stroke="#FFF9EE" stroke-width="9" stroke-linecap="round" opacity="0.88"/>
      <path d="M112 226 L114 232 L120 233 L115 237 L117 243 L112 239 L107 243 L109 237 L104 233 L110 232 Z" fill="#FFE07D"/>
      <path d="M162 242 L164 248 L170 249 L165 253 L167 259 L162 255 L157 259 L159 253 L154 249 L160 248 Z" fill="#FFE07D"/>
      <path d="M212 224 L214 230 L220 231 L215 235 L217 241 L212 237 L207 241 L209 235 L204 231 L210 230 Z" fill="#FFE07D"/>
      <!-- Yorgan\u0131n \xFCst\xFCnde uyuyan pati -->
      <ellipse cx="122" cy="196" rx="18" ry="13" transform="rotate(-12 122 196)" fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="198" cy="196" rx="18" ry="13" transform="rotate(12 198 196)" fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.4"/>
    `:"",bodyMarkup=isSleeping?"":`
      ${renderAccessoryBack(accessory,uid)}
      ${legsMarkup}
      <!-- Organik yumu\u015Fak g\xF6vde -->
      <path d="M114 176 C96 202 98 258 160 260 C222 258 224 202 206 176 C192 164 128 164 114 176 Z"
            fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <!-- Krem kar\u0131n lekesi -->
      <path d="M128 198 C122 228 134 248 160 248 C186 248 198 228 192 198 C184 186 136 186 128 198 Z"
            fill="url(#${uid}_cream)"/>
      ${renderArms(pose,uid)}
    `,headMarkup=`
    <g transform="${headTilt}">
      <!-- Kulaklar -->
      <circle cx="106" cy="84" r="24" fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="106" cy="84" r="13" fill="url(#${uid}_earIn)"/>
      <circle cx="214" cy="84" r="24" fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="214" cy="84" r="13" fill="url(#${uid}_earIn)"/>

      <!-- Organik yuvarlak ba\u015F -->
      <path d="M160 66 C114 66 90 96 92 132 C94 166 120 184 160 184 C200 184 226 166 228 132 C230 96 206 66 160 66 Z"
            fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <!-- Ba\u015F \xFCst\xFC yumu\u015Fak t\xFCy detay\u0131 -->
      <path d="M154 67 C157 59 164 59 166 67" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>

      <!-- Krem burun b\xF6lgesi -->
      <ellipse cx="160" cy="146" rx="28" ry="22" fill="url(#${uid}_cream)"/>

      <!-- S\u0131cak pembe yanaklar -->
      <circle cx="114" cy="142" r="14" fill="url(#${uid}_cheek)"/>
      <circle cx="206" cy="142" r="14" fill="url(#${uid}_cheek)"/>

      <!-- \u0130fadeli g\xF6zler -->
      ${renderEyesAndBrows(pose)}

      <!-- Yumu\u015Fak yuvarlak burun -->
      <path d="M151 135 C151 129 169 129 169 135 C169 141 163 144 160 144 C157 144 151 141 151 135 Z"
            fill="${INK}"/>
      <ellipse cx="157" cy="134" rx="3" ry="1.6" fill="#FFFFFF" opacity="0.55"/>

      <!-- A\u011F\u0131z ifadesi -->
      ${renderMouth(pose)}

      <!-- Giydirilebilir Aksesuar Yuvas\u0131 (ba\u015F/g\xF6z/boyun) -->
      <g id="bobo-accessory-slot">
        ${accessory!=="yellow_scarf"&&accessory!=="hero_cape"?renderAccessoryFront(accessory,uid):""}
      </g>
    </g>
  `,neckAccessory=!isSleeping&&(accessory==="yellow_scarf"||accessory==="hero_cape")?`<g id="bobo-neck-accessory-slot">${renderAccessoryFront(accessory,uid)}</g>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" class="${className}" role="img" aria-label="Umi">${buildBoboDefs(uid)}
    <ellipse cx="160" cy="284" rx="${pose==="happy_jump"?54:74}" ry="14" fill="url(#${uid}_shadow)"/>
    <g transform="${bodyLift}">
      ${isSleeping?blanketMarkup.split("<!-- Y\u0131ld\u0131zl\u0131 Yorgan -->")[0]:""}
      ${bodyMarkup}
      ${headMarkup}
      ${neckAccessory}
      ${isSleeping?"<!-- Y\u0131ld\u0131zl\u0131 Yorgan -->"+blanketMarkup.split("<!-- Y\u0131ld\u0131zl\u0131 Yorgan -->")[1]:""}
      ${renderPoseExtras(pose,uid)}
    </g>
  </svg>`}typeof window<"u"&&(window.BDS_BOBO_CHARACTER={BOBO_POSES,BOBO_ACCESSORIES,renderBoboSvg})})(),(function(){"use strict";const TOWN_MAP_VIEWBOX=Object.freeze({width:1600,height:720,recommendedMinScrollWidthPx:1120}),TOWN_LANDMARKS=Object.freeze([{id:"atelier",svgId:"landmark-atelier",trName:"Boya At\xF6lyesi",enName:"Paint Atelier",targetScreen:"atelier",linkedModules:["color","draw","photo","mix","lines","boya-arac.js"],x:205,y:425,xPct:12.8,yPct:59,boboPose:"proud_clap",boboLineTr:"F\u0131r\xE7alar haz\u0131r! Bug\xFCn hangi rengi boyayal\u0131m?",boboLineEn:"Brushes ready! What shall we paint today?",minAge:3},{id:"treehouse",svgId:"landmark-treehouse",trName:"Masal A\u011Fa\xE7 Evi",enName:"Storybook Treehouse",targetScreen:"tales",linkedModules:["tales","tale","mystory","dstory"],x:520,y:300,xPct:32.5,yPct:41.7,boboPose:"curious_peek",boboLineTr:"Fenerler yand\u0131! Yeni bir masal dinleyelim mi?",boboLineEn:"Lanterns are glowing! Let us open a story!",minAge:3},{id:"garden",svgId:"landmark-garden",trName:"\u0130yilik Bah\xE7esi",enName:"Kindness Garden",targetScreen:"values",linkedModules:["values","feel","calm","agac.js","canlan.js"],x:855,y:410,xPct:53.4,yPct:56.9,boboPose:"celebrate_dance",boboLineTr:"\u0130yilik a\u011Fac\u0131m\u0131z ve boyad\u0131\u011F\u0131n dostlar seni bekliyor!",boboLineEn:"Our Kindness Tree and painted friends are waiting!",minAge:3},{id:"playground",svgId:"landmark-playground",trName:"Oyun Meydan\u0131",enName:"Sunny Playground",targetScreen:"games",linkedModules:["games","listen","move","path","hunt"],x:1185,y:390,xPct:74.1,yPct:54.2,boboPose:"happy_jump",boboLineTr:"Z\u0131pla ve oyna! \u0130ngilizce kelime oyunlar\u0131 burada!",boboLineEn:"Jump and play! English word games are here!",minAge:3},{id:"museum",svgId:"landmark-museum",trName:"Sanat M\xFCzesi",enName:"Art Museum",targetScreen:"album",linkedModules:["album","voice","ozet.js"],x:1444,y:445,xPct:90.2,yPct:61.8,boboPose:"proud_clap",boboLineTr:"Kendi \xE7izdi\u011Fin harika resimler duvarlarda as\u0131l\u0131!",boboLineEn:"Your wonderful artworks are hanging on the wall!",minAge:3}]),TOWN_SECRET_SPOTS=Object.freeze([{id:"secret-cloud",svgId:"secret-cloud",trPlace:"Pofuduk Bulut",enPlace:"Fluffy Cloud",x:830,y:126,xPct:51.9,yPct:17.5,surpriseId:"rain_rainbow",trReveal:"Bulut g\u0131d\u0131kland\u0131! Minik ya\u011Fmur damlalar\u0131 ya\u011Fd\u0131!",enReveal:"Tickly cloud! Little raindrops are falling!",sirPool:["butterfly","bird","rainbow"]},{id:"secret-mailbox",svgId:"secret-mailbox",trPlace:"Mercan Posta Kutusu",enPlace:"Coral Mailbox",x:346,y:472,xPct:21.6,yPct:65.6,surpriseId:"letter_word",trReveal:"T\u0131k t\u0131k! Posta kutusundan g\xFCn\xFCn gizli \u0130ngilizce kelimesi \xE7\u0131kt\u0131!",enReveal:"Knock, knock! A secret English word letter arrived!",sirPool:["letter","star","heart"]},{id:"secret-hollow",svgId:"secret-hollow",trPlace:"A\u011Fa\xE7 Kovu\u011Fu",enPlace:"Tree Hollow",x:520,y:348,xPct:32.5,yPct:48.3,surpriseId:"sleepy_owl",trReveal:"Hu-huu! Minik bayku\u015F kovuktan g\xF6z k\u0131rpt\u0131!",enReveal:"Hoo-hoo! Little owl says hello!",sirPool:["owl","squirrel"]},{id:"secret-bush",svgId:"secret-bush",trPlace:"\xC7i\xE7ekli \xC7al\u0131",enPlace:"Flowery Bush",x:720,y:506,xPct:45,yPct:70.3,surpriseId:"ladybug",trReveal:"P\u0131r! Benekli u\u011Fur b\xF6ce\u011Fi \xE7al\u0131dan \xE7\u0131kt\u0131!",enReveal:"Look! A little red ladybug!",sirPool:["ladybug","snail","hedgehog"]},{id:"secret-bridge",svgId:"secret-bridge",trPlace:"G\xF6let K\xF6pr\xFCs\xFC Alt\u0131",enPlace:"Under the Bridge",x:908,y:536,xPct:56.8,yPct:74.4,surpriseId:"pond_frog",trReveal:"Vrak vrak! K\xF6pr\xFCn\xFCn alt\u0131ndan ye\u015Fil kurba\u011Fa z\u0131plad\u0131!",enReveal:"Ribbit! A happy green frog jumped out!",sirPool:["frog","duck","fish"]},{id:"secret-easel",svgId:"secret-easel",trPlace:"M\xFCze \u015E\xF6valesi",enPlace:"Museum Easel",x:1344,y:510,xPct:84,yPct:70.8,surpriseId:"magic_sparkle",trReveal:"Sihirli f\u0131r\xE7a dokundu! Tuvalde yeni y\u0131ld\u0131zlar parlad\u0131!",enReveal:"Magic brush! Sparkling stars on the canvas!",sirPool:["star","sparkle","flower"]}]),GARDEN_CREATURE_SLOTS=Object.freeze([{id:"slot_meadow_1",x:705,y:590,scale:.72,zone:"meadow",allowedMotions:["hop","drive","grow"]},{id:"slot_meadow_2",x:1005,y:525,scale:.68,zone:"meadow",allowedMotions:["hop","drive","grow"]},{id:"slot_meadow_3",x:605,y:575,scale:.7,zone:"meadow",allowedMotions:["hop","grow"]},{id:"slot_pond_1",x:825,y:552,scale:.62,zone:"pond",allowedMotions:["swim","sail"]},{id:"slot_pond_2",x:902,y:576,scale:.58,zone:"pond",allowedMotions:["swim","sail"]},{id:"slot_sky_1",x:765,y:245,scale:.64,zone:"sky",allowedMotions:["fly","shine"]},{id:"slot_sky_2",x:965,y:255,scale:.6,zone:"sky",allowedMotions:["fly","shine"]},{id:"slot_sky_3",x:645,y:218,scale:.58,zone:"sky",allowedMotions:["fly","shine"]}]),TOWN_AGE_RULES=Object.freeze({mini:{ages:[3,4],showTextLabels:!1,autoSpeakOnTap:!0,minHitAreaPx:64,initialScrollLandmarkId:"atelier"},big:{ages:[5,6,7],showTextLabels:!0,showEnglishSubtitle:!0,autoSpeakOnTap:!0,minHitAreaPx:56,initialScrollLandmarkId:"garden"}});function assignCreaturesToSlots(paintedCreations=[]){const used=new Set,placed=[];for(const creation of paintedCreations){const motion=creation.motion||"hop",match=GARDEN_CREATURE_SLOTS.find(s=>!used.has(s.id)&&s.allowedMotions.includes(motion))||GARDEN_CREATURE_SLOTS.find(s=>!used.has(s.id));if(!match)break;used.add(match.id),placed.push({creation,slot:match})}return placed}typeof window<"u"&&(window.BDS_TOWN_MAP_CONFIG={TOWN_MAP_VIEWBOX,TOWN_LANDMARKS,TOWN_SECRET_SPOTS,GARDEN_CREATURE_SLOTS,TOWN_AGE_RULES,assignCreaturesToSlots})})(),(function(){"use strict";const TERRARIUM_VIEWBOX=Object.freeze({width:800,height:500}),TERRARIUM_ZONES=Object.freeze({sky:{id:"sky",trName:"G\xF6ky\xFCz\xFC",enName:"Sunny Sky",allowedAnimTypes:["fly","float"],slots:[{id:"sky_1",x:175,y:112,scale:.28},{id:"sky_2",x:380,y:92,scale:.3},{id:"sky_3",x:565,y:122,scale:.27},{id:"sky_4",x:690,y:158,scale:.25}]},meadow:{id:"meadow",trName:"\xC7ay\u0131r ve Patika",enName:"Meadow & Path",allowedAnimTypes:["hop","sway"],slots:[{id:"meadow_1",x:155,y:318,scale:.3},{id:"meadow_2",x:312,y:334,scale:.31},{id:"meadow_3",x:472,y:294,scale:.28},{id:"meadow_4",x:642,y:312,scale:.29},{id:"meadow_5",x:232,y:405,scale:.29}]},pond:{id:"pond",trName:"Sihirli G\xF6let",enName:"Magic Pond",allowedAnimTypes:["swim"],slots:[{id:"pond_1",x:486,y:416,scale:.27},{id:"pond_2",x:610,y:428,scale:.28},{id:"pond_3",x:548,y:382,scale:.24}]}}),TERRARIUM_CARE_ITEMS=Object.freeze([{id:"watering_can",svgId:"care-watering-can",trName:"Sihirli Sulama Kab\u0131",enName:"Magic Watering Can",x:92,y:412,xPct:11.5,yPct:82.4,reactionType:"water_bloom",targetZones:["meadow"],trMessage:"\u015E\u0131r\u0131l \u015F\u0131r\u0131l! \xC7i\xE7ekler ve bitkiler ne\u015Feyle b\xFCy\xFCd\xFC!",enMessage:"Splash, splash! The plants are growing!",soundCue:"water_sparkle"},{id:"fruit_basket",svgId:"care-fruit-basket",trName:"Meyve Sepeti",enName:"Fruit Basket",x:344,y:432,xPct:43,yPct:86.4,reactionType:"feed_bounce",targetZones:["meadow","pond","sky"],trMessage:"K\u0131t\u0131r k\u0131t\u0131r! Boyad\u0131\u011F\u0131n dostlar meyveleri \xE7ok sevdi, z\u0131pl\u0131yorlar!",enMessage:"Yummy apples! Your painted friends are jumping for joy!",soundCue:"happy_munch"},{id:"wind_chime",svgId:"care-wind-chime",trName:"R\xFCzgar \xC7an\u0131",enName:"Wind Chime",x:696,y:122,xPct:87,yPct:24.4,reactionType:"chime_dance",targetZones:["sky","meadow","pond"],trMessage:"\xC7\u0131n \xE7\u0131n! R\xFCzgar \xE7an\u0131 \xE7ald\u0131, bah\xE7edeki herkes dans ediyor!",enMessage:"Ding-a-ling! Everyone in your world is dancing!",soundCue:"chime_melody"}]);function placeCreationsInTerrarium(paintedCreations=[]){const usedSlots=new Set,placed=[],allZones=[TERRARIUM_ZONES.sky,TERRARIUM_ZONES.meadow,TERRARIUM_ZONES.pond];for(const creation of paintedCreations){const anim=creation.animType||creation.motion||"hop",preferredZone=allZones.find(z=>z.allowedAnimTypes.includes(anim))||TERRARIUM_ZONES.meadow;let slot=preferredZone.slots.find(s=>!usedSlots.has(s.id)),assignedZone=preferredZone.id;if(!slot)for(const fallbackZone of allZones){const candidate=fallbackZone.slots.find(s=>!usedSlots.has(s.id));if(candidate){slot=candidate,assignedZone=fallbackZone.id;break}}if(!slot)break;usedSlots.add(slot.id),placed.push({creation,zone:assignedZone,slot})}return placed}typeof window<"u"&&(window.BDS_TERRARIUM_CONFIG={TERRARIUM_VIEWBOX,TERRARIUM_ZONES,TERRARIUM_CARE_ITEMS,placeCreationsInTerrarium})})(),(function(){"use strict";const EMOTION_COMPASS=Object.freeze([{id:"mutlu",trName:"Mutlu",enName:"Happy",colorHex:"#F8C957",boboPose:"happy_jump",toolId:"celebrate",boboTr:"Ne harika! Mutlulu\u011Funu resme ya da dansa d\xF6kebilirsin!",boboEn:"I am happy! Let us paint or dance!"},{id:"uzgun",trName:"\xDCzg\xFCn",enName:"Sad",colorHex:"#68B5E8",boboPose:"gentle_help",toolId:"breath_balloon",boboTr:"\xDCzg\xFCn hissetmek \xE7ok normal. Birlikte sakin bir nefes balonu \u015Fi\u015Firelim mi?",boboEn:"It is okay to feel sad. Let us breathe together."},{id:"kizgin",trName:"K\u0131zg\u0131n",enName:"Angry",colorHex:"#F07468",boboPose:"gentle_help",toolId:"scribble_rainbow",boboTr:"\u0130\xE7inde bir f\u0131rt\u0131na var gibi! \xD6nce ka\u011F\u0131d\u0131 \xF6zg\xFCrce karala, sonra g\xF6kku\u015Fa\u011F\u0131na \xE7evirelim!",boboEn:"Let the storm out, then sweep it into a rainbow!"},{id:"korkmus",trName:"Korkmu\u015F",enName:"Scared",colorHex:"#A68CE0",boboPose:"gentle_help",toolId:"breath_balloon",boboTr:"Ben yan\u0131nday\u0131m ve g\xFCvendesin. Yava\u015F\xE7a nefes alal\u0131m, kalbimiz sakinle\u015Fsin.",boboEn:"You are safe with me. Breathe in slowly\u2026"},{id:"heyecanli",trName:"\xC7ok Heyecanl\u0131",enName:"Excited",colorHex:"#F59B56",boboPose:"surprised",toolId:"breath_balloon",boboTr:"Kalbimiz p\u0131r p\u0131r ediyor! \xDC\xE7 yumu\u015Fak nefesle enerjimizi dengeleyelim.",boboEn:"So much energy! Let us take slow balloon breaths."}]),BREATH_BALLOON_CONFIG=Object.freeze({inhaleSeconds:4,exhaleSeconds:4,cyclesByAge:{mini:2,big:3},triggers:["uzgun","korkmus","heyecanli"],cues:{idleTr:"Balona bas\u0131l\u0131 tut ve yava\u015F\xE7a nefes al\u2026",idleEn:"Hold the balloon and breathe in slowly\u2026",inhaleTr:"Derin nefes al\u2026 Balon kocaman \u015Fi\u015Fiyor\u2026",inhaleEn:"Breathe in slowly\u2026 1, 2, 3, 4\u2026",exhaleTr:"\u015Eimdi yava\u015F\xE7a b\u0131rak\u2026 Balon g\xF6ky\xFCz\xFCne s\xFCz\xFCl\xFCyor\u2026",exhaleEn:"Breathe out gently\u2026 Let it float\u2026",doneTr:"Harika! Kalbin yumu\u015Fac\u0131k sakinle\u015Fti. Umi sana kocaman sar\u0131l\u0131yor!",doneEn:"Wonderful! I feel calm now! Big bear hug!"}}),SCRIBBLE_RAINBOW_CONFIG=Object.freeze({triggers:["kizgin"],stormColors:["#F07468","#D9574B","#F59B56","#3D322C"],rainbowColors:["#F07468","#F59B56","#F8C957","#7FB685","#68B5E8","#A68CE0"],promptTr:"\xD6fkeni k\xE2\u011F\u0131da \xF6zg\xFCrce karala; haz\u0131r olunca Sihirli S\xFCp\xFCrgeye dokun!",promptEn:"Scribble freely, then tap the magic broom!",broomActionTr:"Sihirli S\xFCp\xFCrge (G\xF6kku\u015Fa\u011F\u0131na \xC7evir)",broomActionEn:"Turn scribbles into a rainbow!",afterSweepTr:"F\u0131rt\u0131na ge\xE7ti, g\xF6kku\u015Fa\u011F\u0131 a\xE7t\u0131! Kalbin art\u0131k daha hafif.",afterSweepEn:"The storm has passed \u2014 look, a calm rainbow!"});function createBreathSession(age=5){const totalCycles=age<=4?BREATH_BALLOON_CONFIG.cyclesByAge.mini:BREATH_BALLOON_CONFIG.cyclesByAge.big;return{age,completedCycles:0,totalCycles,isDone:!1,boboPose:"gentle_help"}}function advanceBreathCycle(session){const next=Math.min(session.totalCycles,session.completedCycles+1),isDone=next>=session.totalCycles;return{...session,completedCycles:next,isDone,boboPose:isDone?"proud_clap":"gentle_help"}}function renderBreathBalloonSvg({scale=.72,holding=!1,uid="balloon"}={}){const clamped=Math.max(.55,Math.min(1.22,scale)),label=holding?"Nefes Al\u2026":"Yava\u015F\xE7a B\u0131rak";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 280" role="img" aria-label="Umi Nefes Balonu">
    <defs>
      <radialGradient id="${uid}_bg" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stop-color="#A8DCFA"/>
        <stop offset="55%" stop-color="#68B5E8"/>
        <stop offset="100%" stop-color="#4A86C8"/>
      </radialGradient>
      <radialGradient id="${uid}_halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF4B8" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#FFF4B8" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="130" cy="118" r="108" fill="url(#${uid}_halo)"/>
    <g transform="translate(130, 126) scale(${clamped.toFixed(3)}) translate(-130, -126)">
      <!-- Balloon string -->
      <path d="M130 202 C122 224 140 242 128 266" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Knot -->
      <path d="M122 198 L138 198 L133 207 L127 207 Z" fill="#4A86C8" stroke="#3D322C" stroke-width="2.6" stroke-linejoin="round"/>
      <!-- Organic storybook balloon body -->
      <path d="M130 34 C82 34 52 72 56 120 C60 162 94 192 130 198 C166 192 200 162 204 120 C208 72 178 34 130 34 Z" fill="url(#${uid}_bg)" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <!-- Watercolor highlight -->
      <path d="M96 66 C82 78 76 96 78 114" fill="none" stroke="#FFF9EE" stroke-width="7" stroke-linecap="round" opacity="0.65"/>
      <circle cx="84" cy="128" r="4.5" fill="#FFF9EE" opacity="0.65"/>
      <!-- Gentle smiling face on balloon -->
      <circle cx="112" cy="114" r="4.5" fill="#3D322C"/>
      <circle cx="148" cy="114" r="4.5" fill="#3D322C"/>
      <path d="M120 128 Q130 138 140 128" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>
      <ellipse cx="98" cy="126" rx="7" ry="4.5" fill="#F07468" opacity="0.38"/>
      <ellipse cx="162" cy="126" rx="7" ry="4.5" fill="#F07468" opacity="0.38"/>
      <text x="130" y="164" text-anchor="middle" font-family="Outfit, sans-serif" font-size="14" font-weight="700" fill="#FFF9EE">${label}</text>
    </g>
  </svg>`}function sweepCanvasToRainbow(canvasEl){if(!canvasEl)return!1;const ctx=canvasEl.getContext("2d");if(!ctx)return!1;const w=canvasEl.width,h=canvasEl.height;ctx.clearRect(0,0,w,h),ctx.fillStyle="#FFF9EE",ctx.fillRect(0,0,w,h);const baseRadius=Math.min(w*.42,h*.82);SCRIBBLE_RAINBOW_CONFIG.rainbowColors.forEach((col,i)=>{ctx.beginPath(),ctx.strokeStyle=col,ctx.lineWidth=Math.max(12,Math.round(h*.068)),ctx.lineCap="round",ctx.arc(w/2,h+16,Math.max(24,baseRadius-i*(h*.072)),Math.PI*1.08,Math.PI*1.92),ctx.stroke()});const drawCloud=(cx,cy)=>{ctx.fillStyle="#FFFFFF",ctx.strokeStyle="#3D322C",ctx.lineWidth=2.5,ctx.beginPath(),ctx.arc(cx-22,cy,18,0,Math.PI*2),ctx.arc(cx,cy-10,22,0,Math.PI*2),ctx.arc(cx+22,cy,18,0,Math.PI*2),ctx.fill()};return drawCloud(w*.2,h-18),drawCloud(w*.8,h-18),!0}typeof window<"u"&&(window.BDS_EMOTION_REGULATION={EMOTION_COMPASS,BREATH_BALLOON_CONFIG,SCRIBBLE_RAINBOW_CONFIG,createBreathSession,advanceBreathCycle,renderBreathBalloonSvg,sweepCanvasToRainbow})})());
