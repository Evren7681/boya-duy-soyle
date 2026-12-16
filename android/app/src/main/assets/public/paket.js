(function(){"use strict";const STORYBOOK_PALETTE=Object.freeze({cream:"#FFF9EE",creamDeep:"#F6EBD6",paperBorder:"#E8DAC2",ink:"#24305E",inkSoft:"#495682",coral:"#F07468",coralDeep:"#D9574B",sage:"#7FB685",sageDeep:"#589361",sky:"#68B5E8",skyDeep:"#3F92CC",honey:"#F8C957",honeyDeep:"#E2A32D",lavender:"#A68CE0",peach:"#F7B385",berry:"#E77AA4",cocoa:"#8C5E3C"}),CHILD_COLOR_SWATCHES=Object.freeze([{id:"coral",hex:"#F07468",tr:"mercan k\u0131rm\u0131z\u0131s\u0131",en:"red"},{id:"peach",hex:"#F59B56",tr:"turuncu",en:"orange"},{id:"honey",hex:"#F8C957",tr:"bal sar\u0131s\u0131",en:"yellow"},{id:"sage",hex:"#7FB685",tr:"ada\xE7ay\u0131 ye\u015Fili",en:"green"},{id:"sky",hex:"#68B5E8",tr:"g\xF6k mavisi",en:"blue"},{id:"lavender",hex:"#A68CE0",tr:"lavanta moru",en:"purple"},{id:"berry",hex:"#E77AA4",tr:"pembe",en:"pink"},{id:"cocoa",hex:"#A8744F",tr:"kahverengi",en:"brown"}]),ATMOSPHERES=Object.freeze({morning:{id:"morning",labelTr:"Sabah",labelEn:"Morning",zamanParts:["morning"],surePhases:["high"],skyTop:"#BDE4FF",skyMid:"#E6F5FF",skyBottom:"#FFF6DC",sunColor:"#FFE066",sunGlow:"#FFF4B8",sunPos:{cx:230,cy:118,opacity:1},moonOpacity:0,starsOpacity:0,firefliesOpacity:0,lanternGlowOpacity:.15,hillFar:"#B8D9B5",hillMid:"#98C794",hillNear:"#7FB685",ambientTint:"rgba(255, 245, 205, 0.12)",motionScale:1,boboPose:"idle_wave",greetingTr:"G\xFCnayd\u0131n! Kasaba uyand\u0131, ku\u015Flar \u015Fark\u0131 s\xF6yl\xFCyor.",greetingEn:"Good morning! The village is awake!"},day:{id:"day",labelTr:"\xD6\u011Fle",labelEn:"Midday",zamanParts:["day"],surePhases:["high","low"],skyTop:"#7CC4F2",skyMid:"#C7E9FB",skyBottom:"#F5FBE8",sunColor:"#FFD84D",sunGlow:"#FFF2A6",sunPos:{cx:810,cy:88,opacity:1},moonOpacity:0,starsOpacity:0,firefliesOpacity:0,lanternGlowOpacity:.08,hillFar:"#A3CE9F",hillMid:"#88BE84",hillNear:"#71AC76",ambientTint:"rgba(255, 255, 255, 0)",motionScale:1,boboPose:"happy_jump",greetingTr:"Merhaba arkada\u015F\u0131m! Bug\xFCn hangi eve gidelim?",greetingEn:"Hello, my friend! Where shall we play today?"},sunset:{id:"sunset",labelTr:"G\xFCn Bat\u0131m\u0131 \xB7 Oyun G\xFCne\u015Fi Azal\u0131yor",labelEn:"Sunset \xB7 Play Sun Lowering",zamanParts:["evening"],surePhases:["set"],skyTop:"#6A67A8",skyMid:"#E89B82",skyBottom:"#FAD49B",sunColor:"#F58A51",sunGlow:"#FFD099",sunPos:{cx:1365,cy:205,opacity:.95},moonOpacity:.35,starsOpacity:.35,firefliesOpacity:.45,lanternGlowOpacity:.78,hillFar:"#8D84A8",hillMid:"#8C9B7C",hillNear:"#6F8B6D",ambientTint:"rgba(244, 152, 92, 0.18)",motionScale:.75,boboPose:"sleepy_yawn",greetingTr:"Oyun g\xFCne\u015Fi al\xE7al\u0131yor\u2026 Sakin bir masal se\xE7elim mi?",greetingEn:"The play sun is setting\u2026 Shall we pick a calm story?"},night:{id:"night",labelTr:"Gece \xB7 Uyku Vakti",labelEn:"Night \xB7 Bedtime",zamanParts:["evening"],surePhases:["done"],skyTop:"#1F2857",skyMid:"#313E7A",skyBottom:"#515A94",sunColor:"#F58A51",sunGlow:"#F58A51",sunPos:{cx:1460,cy:360,opacity:0},moonOpacity:1,starsOpacity:.95,firefliesOpacity:1,lanternGlowOpacity:1,hillFar:"#39467A",hillMid:"#3B5669",hillNear:"#355A5C",ambientTint:"rgba(26, 35, 78, 0.32)",motionScale:.45,boboPose:"sleeping_blanket",greetingTr:"Ate\u015F b\xF6cekleri \xE7\u0131kt\u0131\u2026 \u0130yi geceler, yar\u0131n g\xF6r\xFC\u015F\xFCr\xFCz!",greetingEn:"Fireflies are glowing\u2026 Good night, see you tomorrow!"}});function resolveAtmosphere({timePart="day",sunPhase="high"}={}){return sunPhase==="done"?ATMOSPHERES.night:sunPhase==="set"||timePart==="evening"?ATMOSPHERES.sunset:timePart==="morning"?ATMOSPHERES.morning:ATMOSPHERES.day}function applyAtmosphereVars(el,atmosphereId){const atm=ATMOSPHERES[atmosphereId]||ATMOSPHERES.day;return!el||!el.style||(el.style.setProperty("--bds-sky-top",atm.skyTop),el.style.setProperty("--bds-sky-mid",atm.skyMid),el.style.setProperty("--bds-sky-bottom",atm.skyBottom),el.style.setProperty("--bds-hill-far",atm.hillFar),el.style.setProperty("--bds-hill-mid",atm.hillMid),el.style.setProperty("--bds-hill-near",atm.hillNear),el.style.setProperty("--bds-ambient-tint",atm.ambientTint),el.style.setProperty("--bds-motion-scale",String(atm.motionScale))),atm}const BRUSH_PATTERNS=Object.freeze([{id:"crayon",trName:"Pastel Boya",enName:"Wax Crayon",description:"K\xE2\u011F\u0131t p\xFCt\xFCrl\xFC, s\u0131cak el \xE7izimi mum pastel dokusu.",minAge:3},{id:"watercolor",trName:"Suluboya",enName:"Watercolor Wash",description:"Yumu\u015Fak \u015Feffaf katmanl\u0131, \u0131\u015F\u0131k ge\xE7iren suluboya y\u0131kamas\u0131.",minAge:3},{id:"glitter",trName:"Par\u0131lt\u0131 / Sim",enName:"Sparkle Glitter",description:"Alt\u0131n y\u0131ld\u0131zlar ve minik \u0131\u015F\u0131k benekleri serpen sihirli boya.",minAge:3},{id:"polka",trName:"Puantiye Rulo",enName:"Polka Roller",description:"Ne\u015Feli krem ve a\xE7\u0131k ton benekli resimli kitap deseni.",minAge:4},{id:"rainbow",trName:"G\xF6kku\u015Fa\u011F\u0131 Rulosu",enName:"Rainbow Roller",description:"Pastel mercan, bal sar\u0131s\u0131, ada\xE7ay\u0131, g\xF6k mavisi ve lavanta ge\xE7i\u015Fi.",minAge:4}]);function buildBrushDefsMarkup(colorHex="#F07468",prefix="bds_brush"){const safeHex=/^#[0-9a-fA-F]{3,8}$/.test(colorHex)?colorHex:"#F07468";return`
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
  `}const PAINTED_CREATION_SCHEMA=Object.freeze({version:1,storageKey:"bds_paintedCreations_v1",requiredFields:["id","wordEn","wordTr","dominantColors","svgDataUrl","createdAt"],example:{id:"pc_elephant_1765800000000",wordEn:"elephant",wordTr:"fil",dominantColors:["purple","pink"],svgDataUrl:"data:image/svg+xml;charset=utf-8,...",createdAt:17658e8,motion:"hop"}});function createPaintedCreation({id,wordEn,wordTr,dominantColors=[],svgDataUrl,createdAt=Date.now(),motion="hop"}){return{id:id||`pc_${String(wordEn||"art").toLowerCase().replace(/[^a-z0-9]+/g,"_")}_${createdAt}`,wordEn:String(wordEn||"").trim(),wordTr:String(wordTr||"").trim(),dominantColors:Array.isArray(dominantColors)?dominantColors.slice(0,3):[],svgDataUrl:String(svgDataUrl||""),createdAt:Number(createdAt)||Date.now(),motion}}function validatePaintedCreation(item){return!item||typeof item!="object"?!1:typeof item.id=="string"&&item.id.length>0&&typeof item.wordEn=="string"&&typeof item.wordTr=="string"&&Array.isArray(item.dominantColors)&&typeof item.svgDataUrl=="string"&&typeof item.createdAt=="number"}typeof window<"u"&&(window.BDS_THEME_TOKENS={STORYBOOK_PALETTE,CHILD_COLOR_SWATCHES,ATMOSPHERES,BRUSH_PATTERNS,PAINTED_CREATION_SCHEMA,resolveAtmosphere,applyAtmosphereVars,buildBrushDefsMarkup,createPaintedCreation,validatePaintedCreation})})(),(function(){"use strict";const INK="#24305E",BOBO_POSES=Object.freeze([{id:"idle_wave",labelTr:"El Sall\u0131yor",labelEn:"Waving Hello",hook:"zaman.js \xB7 Ana kar\u015F\u0131lama ve g\xFCnl\xFCk selam",sampleTr:"Merhaba arkada\u015F\u0131m! Bug\xFCn hangi rengi ke\u015Ffedelim?",sampleEn:"Hello, my friend! Let us explore colors today!"},{id:"happy_jump",labelTr:"Ne\u015Feyle Z\u0131pl\u0131yor",labelEn:"Happy Jump",hook:"canlan.js \xB7 Do\u011Fru cevap ve yeni ke\u015Fif sevinci",sampleTr:"Ya\u015Fas\u0131n! Harika bir se\xE7im yapt\u0131n!",sampleEn:"Hooray! You jumped right into it!"},{id:"curious_peek",labelTr:"Merakla Bak\u0131yor",labelEn:"Curious Peek",hook:"sir.js \xB7 Gizli s\xFCrpriz arama ve yeni sahne a\xE7\u0131l\u0131\u015F\u0131",sampleTr:"Hmm\u2026 \u015Eu \xE7al\u0131n\u0131n arkas\u0131nda ne saklan\u0131yor dersin?",sampleEn:"Hmm\u2026 What is hiding over there?"},{id:"proud_clap",labelTr:"Gururla Alk\u0131\u015Fl\u0131yor",labelEn:"Proud Clap",hook:"bobo-bak.js \xB7 Boyama veya \xE7izim tamamlan\u0131nca",sampleTr:"Aferin sana! Harika renkler se\xE7mi\u015Fsin!",sampleEn:"Bravo! I am so proud of your painting!"},{id:"thinking",labelTr:"D\xFC\u015F\xFCn\xFCyor",labelEn:"Thinking",hook:"Oyun sorusu ve masal se\xE7im ekran\u0131",sampleTr:"Acaba hangisini se\xE7sek? D\xFC\u015F\xFCnelim bakal\u0131m\u2026",sampleEn:"Let me think\u2026 Which one shall we choose?"},{id:"surprised",labelTr:"\u015Ea\u015Fk\u0131nl\u0131k",labelEn:"Surprised",hook:"Renk kar\u0131\u015Ft\u0131rma mucizesi ve gizli s\xFCrpriz \xE7\u0131k\u0131\u015F\u0131",sampleTr:"Vay can\u0131na! \u0130ki renk birle\u015Fip yepyeni bir renk oldu!",sampleEn:"Whoa! Look at that colorful surprise!"},{id:"gentle_help",labelTr:"Nazik \u0130pucu",labelEn:"Gentle Help",hook:"nazik.js \xB7 2 yanl\u0131\u015F deneme sonras\u0131 \u015Fefkatli y\xF6nlendirme",sampleTr:"Hi\xE7 sorun de\u011Fil, \u015Fu parlayan yere birlikte bakal\u0131m m\u0131?",sampleEn:"No worries! Let us look right here together."},{id:"celebrate_dance",labelTr:"Kutlama Dans\u0131",labelEn:"Celebrate Dance",hook:"agac.js & gorev.js \xB7 \u0130yilik \xE7i\xE7e\u011Fi ve g\xF6rev tamamlan\u0131nca",sampleTr:"Tebrikler! \u0130yilik a\u011Fac\u0131m\u0131z \xE7i\xE7ek a\xE7t\u0131, dans vakti!",sampleEn:"Yay! Let us do a happy little dance!"},{id:"sleepy_yawn",labelTr:"Uykulu Esneme",labelEn:"Sleepy Yawn",hook:"sure.js \xB7 Oyun g\xFCne\u015Fi batarken (phase: set)",sampleTr:"Haaah\u2026 G\xFCne\u015F al\xE7ald\u0131, yava\u015Flama vakti geldi.",sampleEn:"Yawn\u2026 The sun is getting low, time to wind down."},{id:"sleeping_blanket",labelTr:"Battaniyede Uyuyor",labelEn:"Sleeping Under Blanket",hook:"sure.js \xB7 Ekran kapan\u0131\u015F\u0131 (phase: done) & Uyku Masallar\u0131",sampleTr:"\u0130yi geceler arkada\u015F\u0131m\u2026 Yar\u0131n yine oynayaca\u011F\u0131z.",sampleEn:"Good night, friend\u2026 Sweet dreams!"}]),BOBO_ACCESSORIES=Object.freeze([{id:"none",labelTr:"Aksesuar Yok",labelEn:"None",slot:"head",unlockHintTr:"Sade Bobo g\xF6r\xFCn\xFCm\xFC"},{id:"artist_beret",labelTr:"Ressam Beresi",labelEn:"Artist Beret",slot:"head",unlockHintTr:"\u0130lk 3 boyama tamamlan\u0131nca a\xE7\u0131l\u0131r"},{id:"astronaut_helmet",labelTr:"Astronot Kask\u0131",labelEn:"Astronaut Helmet",slot:"head",unlockHintTr:"Uzay / g\xF6ky\xFCz\xFC kategorisinde 3 resim boyay\u0131nca"},{id:"sunglasses",labelTr:"G\xFCne\u015F G\xF6zl\xFC\u011F\xFC",labelEn:"Sunglasses",slot:"eyes",unlockHintTr:"Oyun Meydan\u0131nda 5 kelime oyunu kazan\u0131nca"},{id:"yellow_scarf",labelTr:"Sar\u0131 Fular",labelEn:"Yellow Scarf",slot:"neck",unlockHintTr:"Ba\u015Flang\u0131\xE7 hediyesi"},{id:"flower_crown",labelTr:"\xC7i\xE7ekli Ta\xE7",labelEn:"Flower Crown",slot:"head",unlockHintTr:"\u0130yilik A\u011Fac\u0131nda 3 \xE7i\xE7ek a\xE7\u0131nca"},{id:"wizard_hat",labelTr:"Sihirbaz \u015Eapkas\u0131",labelEn:"Wizard Hat",slot:"head",unlockHintTr:"Renk Kar\u0131\u015Ft\u0131r at\xF6lyesinde 5 yeni renk ke\u015Ffedince"},{id:"hero_cape",labelTr:"Kahraman Pelerini",labelEn:"Hero Cape",slot:"back",unlockHintTr:"Evde 3 iyilik g\xF6revi (gorev.js) tamamlay\u0131nca"},{id:"sleep_cap",labelTr:"Uyku Ba\u015Fl\u0131\u011F\u0131",labelEn:"Sleep Cap",slot:"head",unlockHintTr:"\u0130lk Uyku Masal\u0131 dinlendi\u011Finde a\xE7\u0131l\u0131r"}]);function buildBoboDefs(uid){return`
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
  `,neckAccessory=!isSleeping&&(accessory==="yellow_scarf"||accessory==="hero_cape")?`<g id="bobo-neck-accessory-slot">${renderAccessoryFront(accessory,uid)}</g>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" class="${className}" role="img" aria-label="Bobo">${buildBoboDefs(uid)}
    <ellipse cx="160" cy="284" rx="${pose==="happy_jump"?54:74}" ry="14" fill="url(#${uid}_shadow)"/>
    <g transform="${bodyLift}">
      ${isSleeping?blanketMarkup.split("<!-- Y\u0131ld\u0131zl\u0131 Yorgan -->")[0]:""}
      ${bodyMarkup}
      ${headMarkup}
      ${neckAccessory}
      ${isSleeping?"<!-- Y\u0131ld\u0131zl\u0131 Yorgan -->"+blanketMarkup.split("<!-- Y\u0131ld\u0131zl\u0131 Yorgan -->")[1]:""}
      ${renderPoseExtras(pose,uid)}
    </g>
  </svg>`}typeof window<"u"&&(window.BDS_BOBO_CHARACTER={BOBO_POSES,BOBO_ACCESSORIES,renderBoboSvg})})(),(function(){"use strict";const TOWN_MAP_VIEWBOX=Object.freeze({width:1600,height:720,recommendedMinScrollWidthPx:1120}),TOWN_LANDMARKS=Object.freeze([{id:"atelier",svgId:"landmark-atelier",trName:"Boya At\xF6lyesi",enName:"Paint Atelier",targetScreen:"atelier",linkedModules:["color","draw","photo","mix","lines","boya-arac.js"],x:205,y:425,xPct:12.8,yPct:59,boboPose:"proud_clap",boboLineTr:"F\u0131r\xE7alar haz\u0131r! Bug\xFCn hangi rengi boyayal\u0131m?",boboLineEn:"Brushes ready! What shall we paint today?",minAge:3},{id:"treehouse",svgId:"landmark-treehouse",trName:"Masal A\u011Fa\xE7 Evi",enName:"Storybook Treehouse",targetScreen:"tales",linkedModules:["tales","tale","mystory","dstory"],x:520,y:300,xPct:32.5,yPct:41.7,boboPose:"curious_peek",boboLineTr:"Fenerler yand\u0131! Yeni bir masal dinleyelim mi?",boboLineEn:"Lanterns are glowing! Let us open a story!",minAge:3},{id:"garden",svgId:"landmark-garden",trName:"\u0130yilik Bah\xE7esi",enName:"Kindness Garden",targetScreen:"values",linkedModules:["values","feel","calm","agac.js","canlan.js"],x:855,y:410,xPct:53.4,yPct:56.9,boboPose:"celebrate_dance",boboLineTr:"\u0130yilik a\u011Fac\u0131m\u0131z ve boyad\u0131\u011F\u0131n dostlar seni bekliyor!",boboLineEn:"Our Kindness Tree and painted friends are waiting!",minAge:3},{id:"playground",svgId:"landmark-playground",trName:"Oyun Meydan\u0131",enName:"Sunny Playground",targetScreen:"games",linkedModules:["games","listen","move","path","hunt"],x:1185,y:390,xPct:74.1,yPct:54.2,boboPose:"happy_jump",boboLineTr:"Z\u0131pla ve oyna! \u0130ngilizce kelime oyunlar\u0131 burada!",boboLineEn:"Jump and play! English word games are here!",minAge:3},{id:"museum",svgId:"landmark-museum",trName:"Sanat M\xFCzesi",enName:"Art Museum",targetScreen:"album",linkedModules:["album","voice","ozet.js"],x:1444,y:445,xPct:90.2,yPct:61.8,boboPose:"proud_clap",boboLineTr:"Kendi \xE7izdi\u011Fin harika resimler duvarlarda as\u0131l\u0131!",boboLineEn:"Your wonderful artworks are hanging on the wall!",minAge:3}]),TOWN_SECRET_SPOTS=Object.freeze([{id:"secret-cloud",svgId:"secret-cloud",trPlace:"Pofuduk Bulut",enPlace:"Fluffy Cloud",x:830,y:126,xPct:51.9,yPct:17.5,surpriseId:"rain_rainbow",trReveal:"Bulut g\u0131d\u0131kland\u0131! Minik ya\u011Fmur damlalar\u0131 ya\u011Fd\u0131!",enReveal:"Tickly cloud! Little raindrops are falling!",sirPool:["butterfly","bird","rainbow"]},{id:"secret-mailbox",svgId:"secret-mailbox",trPlace:"Mercan Posta Kutusu",enPlace:"Coral Mailbox",x:346,y:472,xPct:21.6,yPct:65.6,surpriseId:"letter_word",trReveal:"T\u0131k t\u0131k! Posta kutusundan g\xFCn\xFCn gizli \u0130ngilizce kelimesi \xE7\u0131kt\u0131!",enReveal:"Knock, knock! A secret English word letter arrived!",sirPool:["letter","star","heart"]},{id:"secret-hollow",svgId:"secret-hollow",trPlace:"A\u011Fa\xE7 Kovu\u011Fu",enPlace:"Tree Hollow",x:520,y:348,xPct:32.5,yPct:48.3,surpriseId:"sleepy_owl",trReveal:"Hu-huu! Minik bayku\u015F kovuktan g\xF6z k\u0131rpt\u0131!",enReveal:"Hoo-hoo! Little owl says hello!",sirPool:["owl","squirrel"]},{id:"secret-bush",svgId:"secret-bush",trPlace:"\xC7i\xE7ekli \xC7al\u0131",enPlace:"Flowery Bush",x:720,y:506,xPct:45,yPct:70.3,surpriseId:"ladybug",trReveal:"P\u0131r! Benekli u\u011Fur b\xF6ce\u011Fi \xE7al\u0131dan \xE7\u0131kt\u0131!",enReveal:"Look! A little red ladybug!",sirPool:["ladybug","snail","hedgehog"]},{id:"secret-bridge",svgId:"secret-bridge",trPlace:"G\xF6let K\xF6pr\xFCs\xFC Alt\u0131",enPlace:"Under the Bridge",x:908,y:536,xPct:56.8,yPct:74.4,surpriseId:"pond_frog",trReveal:"Vrak vrak! K\xF6pr\xFCn\xFCn alt\u0131ndan ye\u015Fil kurba\u011Fa z\u0131plad\u0131!",enReveal:"Ribbit! A happy green frog jumped out!",sirPool:["frog","duck","fish"]},{id:"secret-easel",svgId:"secret-easel",trPlace:"M\xFCze \u015E\xF6valesi",enPlace:"Museum Easel",x:1344,y:510,xPct:84,yPct:70.8,surpriseId:"magic_sparkle",trReveal:"Sihirli f\u0131r\xE7a dokundu! Tuvalde yeni y\u0131ld\u0131zlar parlad\u0131!",enReveal:"Magic brush! Sparkling stars on the canvas!",sirPool:["star","sparkle","flower"]}]),GARDEN_CREATURE_SLOTS=Object.freeze([{id:"slot_meadow_1",x:705,y:590,scale:.72,zone:"meadow",allowedMotions:["hop","drive","grow"]},{id:"slot_meadow_2",x:1005,y:525,scale:.68,zone:"meadow",allowedMotions:["hop","drive","grow"]},{id:"slot_meadow_3",x:605,y:575,scale:.7,zone:"meadow",allowedMotions:["hop","grow"]},{id:"slot_pond_1",x:825,y:552,scale:.62,zone:"pond",allowedMotions:["swim","sail"]},{id:"slot_pond_2",x:902,y:576,scale:.58,zone:"pond",allowedMotions:["swim","sail"]},{id:"slot_sky_1",x:765,y:245,scale:.64,zone:"sky",allowedMotions:["fly","shine"]},{id:"slot_sky_2",x:965,y:255,scale:.6,zone:"sky",allowedMotions:["fly","shine"]},{id:"slot_sky_3",x:645,y:218,scale:.58,zone:"sky",allowedMotions:["fly","shine"]}]),TOWN_AGE_RULES=Object.freeze({mini:{ages:[3,4],showTextLabels:!1,autoSpeakOnTap:!0,minHitAreaPx:64,initialScrollLandmarkId:"atelier"},big:{ages:[5,6,7],showTextLabels:!0,showEnglishSubtitle:!0,autoSpeakOnTap:!0,minHitAreaPx:56,initialScrollLandmarkId:"garden"}});function assignCreaturesToSlots(paintedCreations=[]){const used=new Set,placed=[];for(const creation of paintedCreations){const motion=creation.motion||"hop",match=GARDEN_CREATURE_SLOTS.find(s=>!used.has(s.id)&&s.allowedMotions.includes(motion))||GARDEN_CREATURE_SLOTS.find(s=>!used.has(s.id));if(!match)break;used.add(match.id),placed.push({creation,slot:match})}return placed}typeof window<"u"&&(window.BDS_TOWN_MAP_CONFIG={TOWN_MAP_VIEWBOX,TOWN_LANDMARKS,TOWN_SECRET_SPOTS,GARDEN_CREATURE_SLOTS,TOWN_AGE_RULES,assignCreaturesToSlots})})(),(function(){"use strict";const STORYBOOK_OUTLINE="#3D322C",BRUSH_TEXTURES=Object.freeze([{id:"crayon",trName:"Pastel Boya",enName:"Wax Crayon",shortDescTr:"Ka\u011F\u0131t p\xFCt\xFCrl\xFC mum pastel dokusu",minAge:3,kind:"pattern",filterIdSuffix:"crayon_grain"},{id:"watercolor",trName:"Suluboya",enName:"Watercolor",shortDescTr:"Yumu\u015Fak ge\xE7i\u015Fli yar\u0131 saydam suluboya",minAge:3,kind:"pattern",filterIdSuffix:"watercolor_soft"},{id:"sparkle",trName:"Par\u0131lt\u0131 / Sim",enName:"Magic Sparkle",shortDescTr:"Alt\u0131n ve g\xFCm\xFC\u015F y\u0131ld\u0131z par\u0131lt\u0131l\u0131 sihirli boya",minAge:3,kind:"pattern",filterIdSuffix:null},{id:"polka",trName:"Puantiye Rulo",enName:"Polka Roller",shortDescTr:"Sevimli krem noktal\u0131 desen rulosu",minAge:4,kind:"pattern",filterIdSuffix:null},{id:"rainbow",trName:"G\xF6kku\u015Fa\u011F\u0131 Rulosu",enName:"Rainbow Roller",shortDescTr:"Mercan, bal sar\u0131s\u0131, ada\xE7ay\u0131 ve g\xF6k mavisi ge\xE7i\u015Fi",minAge:4,kind:"gradient",filterIdSuffix:null}]),RAINBOW_STOPS=Object.freeze([{offset:"0%",color:"#F07468"},{offset:"25%",color:"#F8C957"},{offset:"52%",color:"#7FB685"},{offset:"77%",color:"#68B5E8"},{offset:"100%",color:"#A68CE0"}]);function sanitizeHex(hex){return/^#[0-9a-fA-F]{3,8}$/.test(String(hex||""))?hex:"#F07468"}function brushFillId(brushId,colorHex,prefix="bds_tex"){const safeColor=sanitizeHex(colorHex).replace("#","").toLowerCase();return`${prefix}_${brushId}_${safeColor}`}function buildBrushDefsSvg(colorHex="#F07468",prefix="bds_tex"){const hex=sanitizeHex(colorHex),cKey=hex.replace("#","").toLowerCase();return`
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
`);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${tpl.viewBox}" data-template-id="${tpl.id}" data-anim-type="${tpl.animType}" role="img" aria-label="${tpl.wordTr}">${defsMarkup}${regionsMarkup}<g pointer-events="none">${tpl.detailsSvg}</g></svg>`}typeof window<"u"&&(window.BDS_COLORING_TEMPLATES={TEMPLATE_STROKE,TEMPLATE_CATEGORIES,COLORING_TEMPLATES,getTemplateById,renderTemplateSvg})})(),(function(){"use strict";const PAINTED_CREATIONS_KEY_PREFIX="bds_paintedCreations_v1_",BOBO_COLOR_TABLE=Object.freeze([{en:"red",tr:"k\u0131rm\u0131z\u0131",rgb:[240,116,104]},{en:"orange",tr:"turuncu",rgb:[245,155,86]},{en:"yellow",tr:"sar\u0131",rgb:[248,201,87]},{en:"green",tr:"ye\u015Fil",rgb:[127,182,133]},{en:"blue",tr:"mavi",rgb:[104,181,232]},{en:"purple",tr:"mor",rgb:[166,140,224]},{en:"pink",tr:"pembe",rgb:[231,122,164]},{en:"brown",tr:"kahverengi",rgb:[168,116,79]},{en:"black",tr:"siyah",rgb:[61,50,44]}]);function hexToRgb(hex){const clean=String(hex||"").replace("#",""),full=clean.length===3?clean.split("").map(c=>c+c).join(""):clean;if(full.length!==6)return null;const n=parseInt(full,16);return Number.isNaN(n)?null:[n>>16&255,n>>8&255,n&255]}function nearestColorName(hex){const rgb=hexToRgb(hex);if(!rgb)return{en:"colorful",tr:"renkli"};let best=BOBO_COLOR_TABLE[0],bestDist=1/0;for(const c of BOBO_COLOR_TABLE){const d=(c.rgb[0]-rgb[0])**2+(c.rgb[1]-rgb[1])**2+(c.rgb[2]-rgb[2])**2;d<bestDist&&(bestDist=d,best=c)}return{en:best.en,tr:best.tr}}function extractDominantColors(fills={}){const entries=Object.values(fills||{}).filter(Boolean);if(entries.length===0)return{dominantColors:[],dominantColorsTr:[],usedRainbow:!1,usedSparkle:!1};const usedRainbow=entries.some(e=>e.brush==="rainbow"),usedSparkle=entries.some(e=>e.brush==="sparkle"),counts=new Map;for(const item of entries){if(item.brush==="rainbow"){counts.set("rainbow",(counts.get("rainbow")||0)+1.5);continue}const named=nearestColorName(item.hex);counts.set(named.en,(counts.get(named.en)||0)+1)}const sortedEn=[...counts.entries()].sort((a,b)=>b[1]-a[1]).slice(0,2).map(([k])=>k),trMap={rainbow:"g\xF6kku\u015Fa\u011F\u0131"};return BOBO_COLOR_TABLE.forEach(c=>{trMap[c.en]=c.tr}),{dominantColors:sortedEn,dominantColorsTr:sortedEn.map(en=>trMap[en]||"renkli"),usedRainbow,usedSparkle}}function generateNaturalPraise({wordEn="friend",wordTr="dost",dominantColors=[],dominantColorsTr=[],usedSparkle=!1,age=5}={}){const cleanEn=String(wordEn).trim(),cleanTr=String(wordTr).trim(),colorsEn=dominantColors.filter(Boolean).slice(0,2),trLookup={red:"k\u0131rm\u0131z\u0131",orange:"turuncu",yellow:"sar\u0131",green:"ye\u015Fil",blue:"mavi",purple:"mor",pink:"pembe",brown:"kahverengi",black:"siyah",rainbow:"g\xF6kku\u015Fa\u011F\u0131"},colorsTr=dominantColorsTr.length>0?dominantColorsTr.slice(0,2):colorsEn.map(c=>trLookup[c]||"renkli");if(colorsEn.length===0)return{en:`Let us paint the ${cleanEn} together!`,tr:`Hadi ${cleanTr} resmini birlikte boyayal\u0131m!`,shortEn:cleanEn};const adjEn=colorsEn.length===2?`${colorsEn[0]} and ${colorsEn[1]}`:colorsEn[0],adjTr=colorsTr.length===2?`${colorsTr[0]} ve ${colorsTr[1]}`:colorsTr[0],capTr=adjTr[0].toLocaleUpperCase("tr")+adjTr.slice(1),article=/^[aeiou]/i.test(adjEn)?"An":"A";if(age<=4)return{en:`${article} ${adjEn} ${cleanEn}! Yay!`,tr:`${capTr} bir ${cleanTr}! Ya\u015Fas\u0131n!`,shortEn:`${adjEn} ${cleanEn}`};const tailEn=usedSparkle?`Look how your ${cleanEn} sparkles!`:`What a happy ${cleanEn}!`,tailTr=usedSparkle?`Bak, ${cleanTr} \u0131\u015F\u0131l \u0131\u015F\u0131l parl\u0131yor!`:`Ne ne\u015Feli bir ${cleanTr}!`;return{en:`${article} ${adjEn} ${cleanEn}! ${tailEn}`,tr:`${capTr} bir ${cleanTr}! ${tailTr}`,shortEn:`${adjEn} ${cleanEn}`}}function serializeSvgToDataUrl(svgMarkup){const clean=String(svgMarkup||"").trim();return clean?`data:image/svg+xml;charset=utf-8,${encodeURIComponent(clean)}`:""}function buildPaintedCreationRecord({template,fills,svgMarkup,age=5,createdAt=Date.now()}){const{dominantColors,dominantColorsTr,usedSparkle}=extractDominantColors(fills),praise=generateNaturalPraise({wordEn:template.wordEn,wordTr:template.wordTr,dominantColors,dominantColorsTr,usedSparkle,age});return{id:`pc_${template.id}_${createdAt}`,templateId:template.id,wordEn:template.wordEn,wordTr:template.wordTr,dominantColors,svgDataUrl:serializeSvgToDataUrl(svgMarkup),createdAt,animType:template.animType||"hop",pivotX:template.pivotX??200,pivotY:template.pivotY??220,storyRole:template.storyRole||"companion",praiseEn:praise.en,praiseTr:praise.tr}}function loadPaintedCreations(profileId="default",storage=typeof localStorage<"u"?localStorage:null){if(!storage)return[];try{const raw=storage.getItem(PAINTED_CREATIONS_KEY_PREFIX+profileId),parsed=raw?JSON.parse(raw):[];return Array.isArray(parsed)?parsed:[]}catch{return[]}}function savePaintedCreation(profileId="default",record,{maxItems=18,storage=typeof localStorage<"u"?localStorage:null}={}){const list=loadPaintedCreations(profileId,storage),next=[record,...list.filter(item=>item.id!==record.id)].slice(0,maxItems);if(storage)try{storage.setItem(PAINTED_CREATIONS_KEY_PREFIX+profileId,JSON.stringify(next))}catch{try{storage.setItem(PAINTED_CREATIONS_KEY_PREFIX+profileId,JSON.stringify(next.slice(0,8)))}catch{}}return next}function pickStoryCreation(creations=[],{wordEn,storyRole}={}){if(!Array.isArray(creations)||creations.length===0)return null;if(wordEn){const exact=creations.find(c=>String(c.wordEn).toLowerCase()===String(wordEn).toLowerCase());if(exact)return exact}if(storyRole){const byRole=creations.find(c=>c.storyRole===storyRole);if(byRole)return byRole}return creations[0]}function injectCreationIntoStorySvg(storySvgEl,creation,{slotSelector="[data-story-hero-slot]",size=136}={}){if(!storySvgEl||!creation||!creation.svgDataUrl)return null;const slot=storySvgEl.querySelector(slotSelector);if(!slot)return null;const NS="http://www.w3.org/2000/svg";for(;slot.firstChild;)slot.removeChild(slot.firstChild);const img=document.createElementNS(NS,"image");img.setAttribute("href",creation.svgDataUrl),img.setAttribute("width",String(size)),img.setAttribute("height",String(size)),img.setAttribute("x",String(-size/2)),img.setAttribute("y",String(-size/2)),img.setAttribute("data-creation-id",creation.id),slot.appendChild(img);const mainColor=creation.dominantColors?.[0]||"colorful";return{injectedId:creation.id,enLine:`Look! Your ${mainColor} ${creation.wordEn} came to help!`,trLine:`Bak! Senin boyad\u0131\u011F\u0131n ${creation.wordTr} masala yard\u0131ma geldi!`}}typeof window<"u"&&(window.BDS_MAGIC_LOOP={PAINTED_CREATIONS_KEY_PREFIX,BOBO_COLOR_TABLE,nearestColorName,extractDominantColors,generateNaturalPraise,serializeSvgToDataUrl,buildPaintedCreationRecord,loadPaintedCreations,savePaintedCreation,pickStoryCreation,injectCreationIntoStorySvg})})(),(function(){"use strict";const TERRARIUM_VIEWBOX=Object.freeze({width:800,height:500}),TERRARIUM_ZONES=Object.freeze({sky:{id:"sky",trName:"G\xF6ky\xFCz\xFC",enName:"Sunny Sky",allowedAnimTypes:["fly","float"],slots:[{id:"sky_1",x:175,y:112,scale:.28},{id:"sky_2",x:380,y:92,scale:.3},{id:"sky_3",x:565,y:122,scale:.27},{id:"sky_4",x:690,y:158,scale:.25}]},meadow:{id:"meadow",trName:"\xC7ay\u0131r ve Patika",enName:"Meadow & Path",allowedAnimTypes:["hop","sway"],slots:[{id:"meadow_1",x:155,y:318,scale:.3},{id:"meadow_2",x:312,y:334,scale:.31},{id:"meadow_3",x:472,y:294,scale:.28},{id:"meadow_4",x:642,y:312,scale:.29},{id:"meadow_5",x:232,y:405,scale:.29}]},pond:{id:"pond",trName:"Sihirli G\xF6let",enName:"Magic Pond",allowedAnimTypes:["swim"],slots:[{id:"pond_1",x:486,y:416,scale:.27},{id:"pond_2",x:610,y:428,scale:.28},{id:"pond_3",x:548,y:382,scale:.24}]}}),TERRARIUM_CARE_ITEMS=Object.freeze([{id:"watering_can",svgId:"care-watering-can",trName:"Sihirli Sulama Kab\u0131",enName:"Magic Watering Can",x:92,y:412,xPct:11.5,yPct:82.4,reactionType:"water_bloom",targetZones:["meadow"],trMessage:"\u015E\u0131r\u0131l \u015F\u0131r\u0131l! \xC7i\xE7ekler ve bitkiler ne\u015Feyle b\xFCy\xFCd\xFC!",enMessage:"Splash, splash! The plants are growing!",soundCue:"water_sparkle"},{id:"fruit_basket",svgId:"care-fruit-basket",trName:"Meyve Sepeti",enName:"Fruit Basket",x:344,y:432,xPct:43,yPct:86.4,reactionType:"feed_bounce",targetZones:["meadow","pond","sky"],trMessage:"K\u0131t\u0131r k\u0131t\u0131r! Boyad\u0131\u011F\u0131n dostlar meyveleri \xE7ok sevdi, z\u0131pl\u0131yorlar!",enMessage:"Yummy apples! Your painted friends are jumping for joy!",soundCue:"happy_munch"},{id:"wind_chime",svgId:"care-wind-chime",trName:"R\xFCzgar \xC7an\u0131",enName:"Wind Chime",x:696,y:122,xPct:87,yPct:24.4,reactionType:"chime_dance",targetZones:["sky","meadow","pond"],trMessage:"\xC7\u0131n \xE7\u0131n! R\xFCzgar \xE7an\u0131 \xE7ald\u0131, bah\xE7edeki herkes dans ediyor!",enMessage:"Ding-a-ling! Everyone in your world is dancing!",soundCue:"chime_melody"}]);function placeCreationsInTerrarium(paintedCreations=[]){const usedSlots=new Set,placed=[],allZones=[TERRARIUM_ZONES.sky,TERRARIUM_ZONES.meadow,TERRARIUM_ZONES.pond];for(const creation of paintedCreations){const anim=creation.animType||creation.motion||"hop",preferredZone=allZones.find(z=>z.allowedAnimTypes.includes(anim))||TERRARIUM_ZONES.meadow;let slot=preferredZone.slots.find(s=>!usedSlots.has(s.id)),assignedZone=preferredZone.id;if(!slot)for(const fallbackZone of allZones){const candidate=fallbackZone.slots.find(s=>!usedSlots.has(s.id));if(candidate){slot=candidate,assignedZone=fallbackZone.id;break}}if(!slot)break;usedSlots.add(slot.id),placed.push({creation,zone:assignedZone,slot})}return placed}typeof window<"u"&&(window.BDS_TERRARIUM_CONFIG={TERRARIUM_VIEWBOX,TERRARIUM_ZONES,TERRARIUM_CARE_ITEMS,placeCreationsInTerrarium})})(),(function(){"use strict";const TALE_CATEGORIES=Object.freeze([{id:"friendship",trName:"Payla\u015Fma & Dostluk",enName:"Sharing & Friendship",count:5},{id:"courage",trName:"Cesaret, Sab\u0131r & Ke\u015Fif",enName:"Courage, Patience & Discovery",count:5},{id:"nature",trName:"Do\u011Fa, Sorumluluk & Nezaket",enName:"Nature, Care & Kindness",count:5},{id:"bedtime",trName:"Sakin Uyku Masallar\u0131",enName:"Calm Bedtime Tales",count:5}]),PLAYABLE_TALES_20=Object.freeze([{id:"bobo_shares_apples",category:"friendship",isBedtime:!1,titleTr:"Bobo\u2019nun K\u0131rm\u0131z\u0131 Elmas\u0131",titleEn:"Bobo Shares His Red Apple",valueId:"paylasma",valueTr:"Payla\u015Fma",valueEn:"Sharing",leafColor:"#F07468",sceneId:"sunny_meadow",storyRole:"companion",preferredWordEn:"cat",heroIntroTr:"Bak! Senin boyad\u0131\u011F\u0131n dostun da elma pikni\u011Fine geldi!",heroIntroEn:"Look! Your painted friend came to the apple picnic!",audioPrefix:"tale_01_apples",voiceDirection:"s\u0131cak, merakl\u0131, ne\u015Feli masal tonu",pages:[{boboPose:"curious_peek",age34Tr:"Bobo a\u011Fa\xE7ta parlak bir elma g\xF6rd\xFC. K\u0131rm\u0131z\u0131 elma!",age34En:"Bobo sees a red apple! Yum!",age57Tr:"G\xFCne\u015Fli \xE7ay\u0131rda Bobo dalda k\u0131pk\u0131rm\u0131z\u0131 bir elma buldu, tam \u0131s\u0131racakt\u0131 ki dostu geldi.",age57En:"In the sunny meadow, Bobo finds a bright red apple just as his friend arrives."},{boboPose:"thinking",age34Tr:"\u0130ki arkada\u015F, bir elma! Ne yapal\u0131m?",age34En:"Two friends, one apple! What can we do?",age57Tr:"Sepette yaln\u0131zca bir elma vard\u0131. Bobo g\xFCl\xFCmseyerek d\xFC\u015F\xFCnd\xFC: Elmay\u0131 payla\u015Fsak m\u0131?",age57En:"There is only one apple in the basket. Bobo wonders: shall we share it together?"},{boboPose:"proud_clap",age34Tr:"Elmay\u0131 payla\u015Ft\u0131lar! \u0130kisi de \xE7ok mutlu!",age34En:"They share the apple! Both are happy!",age57Tr:"Elmay\u0131 ortadan b\xF6l\xFCp payla\u015Ft\u0131lar; payla\u015F\u0131lan elma d\xFCnyadaki en tatl\u0131 elmaym\u0131\u015F!",age57En:"They split the apple in two \u2014 a shared apple tastes twice as sweet!"}],hotspots:[{id:"apple_tree",xPct:14,yPct:38,trLabel:"Elma A\u011Fac\u0131",enChunk:"Red apple on the tree!",reactionTr:"K\u0131t\u0131r k\u0131t\u0131r parlak bir elma salland\u0131!",boboPose:"surprised"},{id:"picnic_mat",xPct:45,yPct:84,trLabel:"Piknik \xD6rt\xFCs\xFC",enChunk:"Let us sit together!",reactionTr:"Piknik \xF6rt\xFCs\xFC a\xE7\u0131ld\u0131, herkese yer var!",boboPose:"idle_wave"},{id:"meadow_sun",xPct:84,yPct:20,trLabel:"G\xFCne\u015F",enChunk:"Hello, warm sun!",reactionTr:"G\xFCne\u015F s\u0131cac\u0131k g\xFCl\xFCmsedi!",boboPose:"happy_jump"}],choices:[{id:"split",labelTr:"Elmay\u0131 ikiye b\xF6l\xFCp payla\u015Fal\u0131m",labelEn:"Share the apple together",replyTr:"Harika fikir! Payla\u015F\u0131nca ne\u015Fe ikiye katlan\u0131r!",replyEn:"Let us share! Sharing doubles our joy!",boboPose:"celebrate_dance"},{id:"pick_more",labelTr:"A\u011Fa\xE7tan bir elma daha toplayal\u0131m",labelEn:"Pick one more apple",replyTr:"Birlikte uzand\u0131k ve taptaze bir elma daha toplad\u0131k!",replyEn:"We reached together and picked another red apple!",boboPose:"happy_jump"}]},{id:"lion_and_tiny_mouse",category:"friendship",isBedtime:!1,titleTr:"Aslan ile Minik Fare",titleEn:"The Lion and the Tiny Mouse",valueId:"yardimseverlik",valueTr:"Yard\u0131mseverlik",valueEn:"Helping Others",leafColor:"#F8C957",sceneId:"whispering_forest",storyRole:"hero",preferredWordEn:"elephant",heroIntroTr:"Senin boyad\u0131\u011F\u0131n kahraman da ormana yard\u0131ma ko\u015Ftu!",heroIntroEn:"Your painted hero ran into the forest to help!",audioPrefix:"tale_02_lion_mouse",voiceDirection:"yumu\u015Fak, g\xFCven verici, sevgi dolu",pages:[{boboPose:"curious_peek",age34Tr:"Ormanda minik bir fare uyuyan aslan\u0131 g\xF6rd\xFC.",age34En:"A tiny mouse sees a big sleepy lion.",age57Tr:"F\u0131s\u0131ldayan ormanda minik fare yanl\u0131\u015Fl\u0131kla koca aslan\u0131n patisine bast\u0131 ama aslan ona nazik davrand\u0131.",age57En:"In the whispering forest, a tiny mouse wakes a big lion, and the lion is gentle and kind."},{boboPose:"gentle_help",age34Tr:"Aslan dallara tak\u0131ld\u0131! Minik fare yard\u0131ma geldi.",age34En:"Oh no, twigs! The tiny mouse comes to help!",age57Tr:"Ertesi g\xFCn aslan\u0131n patisi sarma\u015F\u0131\u011Fa doland\u0131. Minik fare hi\xE7 korkmadan hemen yard\u0131ma ko\u015Ftu!",age57En:"The next day, vines tangle around the lion. The tiny mouse rushes right over to help!"},{boboPose:"celebrate_dance",age34Tr:"Minik dostlar b\xFCy\xFCk i\u015Fler ba\u015Far\u0131r! Te\u015Fekk\xFCrler!",age34En:"Little friends can be big helpers! Thank you!",age57Tr:"Aslan kurtuldu ve minik fareye kocaman sar\u0131ld\u0131: K\xFC\xE7\xFCc\xFCk bir dost bile kocaman bir kalp ta\u015F\u0131r.",age57En:"The lion is free and hugs the mouse: even the smallest friend has the biggest heart."}],hotspots:[{id:"oak_hollow",xPct:12,yPct:52,trLabel:"A\u011Fa\xE7 Kovu\u011Fu",enChunk:"Peek-a-boo, little mouse!",reactionTr:"A\u011Fa\xE7 kovu\u011Fundan minik b\u0131y\u0131klar g\xF6r\xFCnd\xFC!",boboPose:"curious_peek"},{id:"forest_lantern",xPct:22,yPct:48,trLabel:"Orman Feneri",enChunk:"Warm golden light!",reactionTr:"Fener parlad\u0131, orman patikas\u0131 ayd\u0131nland\u0131!",boboPose:"surprised"},{id:"mushroom_home",xPct:86,yPct:60,trLabel:"Mantar Ev",enChunk:"A cozy mushroom house!",reactionTr:"Mantar evin kap\u0131s\u0131ndan ne\u015Feli bir selam geldi!",boboPose:"idle_wave"}],choices:[{id:"untangle",labelTr:"Sarma\u015F\u0131\u011F\u0131 nazik\xE7e \xE7\xF6zelim",labelEn:"Untangle the vines gently",replyTr:"Yava\u015F\xE7a ve sevgiyle \xE7\xF6zd\xFCk! Harika yard\u0131mc\u0131s\u0131n!",replyEn:"We untangled it gently! You are a great helper!",boboPose:"proud_clap"},{id:"call_friend",labelTr:"Boyad\u0131\u011F\u0131m\u0131z dostu da \xE7a\u011F\u0131ral\u0131m",labelEn:"Call our painted friend too",replyTr:"Birlikte \xE7ekince sarma\u015F\u0131k hemen a\xE7\u0131ld\u0131!",replyEn:"Together we are even stronger!",boboPose:"celebrate_dance"}]},{id:"lost_blue_scarf",category:"friendship",isBedtime:!1,titleTr:"Kay\u0131p Mavi Atk\u0131",titleEn:"The Lost Blue Scarf",valueId:"empati",valueTr:"Empati",valueEn:"Empathy",leafColor:"#68B5E8",sceneId:"rainbow_village",storyRole:"companion",preferredWordEn:"fox",heroIntroTr:"Boyad\u0131\u011F\u0131n arkada\u015F\u0131n atk\u0131y\u0131 aramaya e\u015Flik ediyor!",heroIntroEn:"Your painted friend is helping search for the scarf!",audioPrefix:"tale_03_scarf",voiceDirection:"\u015Fefkatli, dinleyen, sakin",pages:[{boboPose:"thinking",age34Tr:"K\xFC\xE7\xFCk kirpi \xFCzg\xFCn. Mavi atk\u0131s\u0131 kaybolmu\u015F!",age34En:"Little hedgehog is sad. Where is the blue scarf?",age57Tr:"Kasaba meydan\u0131nda r\xFCzg\xE2r esince k\xFC\xE7\xFCk kirpinin en sevdi\u011Fi mavi atk\u0131s\u0131 u\xE7up gitmi\u015F.",age57En:"A playful breeze carried away little hedgehog\u2019s favorite blue scarf in the village square."},{boboPose:"gentle_help",age34Tr:"Bobo kirpiye sar\u0131ld\u0131: Birlikte bulaca\u011F\u0131z!",age34En:"Bobo hugs him: We will find it together!",age57Tr:"Bobo \xF6nce kirpinin \xFCz\xFCnt\xFCs\xFCn\xFC dinledi, sonra elinden tuttu: \xDCz\xFClme, her yere birlikte bakal\u0131m.",age57En:"Bobo listens with care and holds his paw: Do not worry, we will search together."},{boboPose:"happy_jump",age34Tr:"\u0130\u015Fte mavi atk\u0131! Kirpi yeniden g\xFCl\xFCmsedi!",age34En:"Here is the blue scarf! Hedgehog smiles again!",age57Tr:"Mavi atk\u0131y\u0131 bayrak ipinde sallan\u0131rken buldular! Kirpi s\u0131cac\u0131k g\xFCl\xFCmsedi.",age57En:"They spot the blue scarf dancing on the bunting! Hedgehog smiles a warm smile."}],hotspots:[{id:"flags",xPct:48,yPct:54,trLabel:"Renkli Bayraklar",enChunk:"Blue scarf in the wind!",reactionTr:"Bayraklar\u0131n aras\u0131nda yumu\u015Fac\u0131k mavi atk\u0131 sallan\u0131yor!",boboPose:"surprised"},{id:"cottage",xPct:16,yPct:58,trLabel:"At\xF6lye Evi",enChunk:"Knock knock on the door!",reactionTr:"Pencereden s\u0131cak bir g\xFCl\xFCmseme uzand\u0131!",boboPose:"idle_wave"},{id:"rainbow_arc",xPct:50,yPct:24,trLabel:"G\xF6kku\u015Fa\u011F\u0131",enChunk:"Look at the bright rainbow!",reactionTr:"G\xF6kku\u015Fa\u011F\u0131 renkleriyle meydan\u0131 \u0131s\u0131tt\u0131!",boboPose:"happy_jump"}],choices:[{id:"hug_first",labelTr:"\xD6nce kirpiye s\u0131cac\u0131k sar\u0131lal\u0131m",labelEn:"Give a warm hug first",replyTr:"Sar\u0131lmak \xFCz\xFCnt\xFCy\xFC hemen k\xFC\xE7\xFCltt\xFC!",replyEn:"A warm hug makes sad feelings smaller!",boboPose:"gentle_help"},{id:"lend_scarf",labelTr:"Bulana kadar sar\u0131 fular\u0131m\u0131z\u0131 \xF6d\xFCn\xE7 verelim",labelEn:"Lend our warm scarf",replyTr:"Ne d\xFC\u015F\xFCnceli bir kalp! Kirpi hemen \u0131s\u0131nd\u0131!",replyEn:"How thoughtful! Hedgehog feels warm now!",boboPose:"proud_clap"}]},{id:"two_little_bridges",category:"friendship",isBedtime:!1,titleTr:"\u0130ki K\xFC\xE7\xFCk K\xF6pr\xFC",titleEn:"Two Little Bridges",valueId:"is_birligi",valueTr:"\u0130\u015F Birli\u011Fi",valueEn:"Teamwork",leafColor:"#7FB685",sceneId:"ocean_cove",storyRole:"vehicle",preferredWordEn:"boat",heroIntroTr:"Senin boyad\u0131\u011F\u0131n ara\xE7 da koyda yard\u0131ma haz\u0131r!",heroIntroEn:"Your painted vehicle is ready to help in the cove!",audioPrefix:"tale_04_bridges",voiceDirection:"ritmik, enerjik, i\u015F birli\u011Fi co\u015Fkulu",pages:[{boboPose:"curious_peek",age34Tr:"Koyun kar\u015F\u0131 k\u0131y\u0131s\u0131nda minik fener bekliyor.",age34En:"The little lighthouse waits across the cove.",age57Tr:"Bobo ve dostlar\u0131 kar\u015F\u0131 adadaki deniz fenerine boya kalemleri g\xF6t\xFCrmek istedi ama dalgalar y\xFCksekti.",age57En:"Bobo and friends want to bring crayons to the lighthouse island, but the waves are splashing."},{boboPose:"thinking",age34Tr:"Tek ba\u015F\u0131m\u0131za zor, ama birlikte kolay!",age34En:"Hard alone, easy together!",age57Tr:"Biri yelkeni tuttu, biri haritaya bakt\u0131, biri de k\xFCrekleri ritimle \xE7ekti: Bir, iki, \xFC\xE7!",age57En:"One holds the sail, one reads the map, one rows in rhythm: One, two, three!"},{boboPose:"celebrate_dance",age34Tr:"Ba\u015Fard\u0131k! Deniz feneri \u0131\u015F\u0131l \u0131\u015F\u0131l yand\u0131!",age34En:"We did it! The lighthouse shines bright!",age57Tr:"El ele \xE7al\u0131\u015F\u0131nca adaya g\xFCvenle ula\u015Ft\u0131lar ve deniz feneri g\xF6ky\xFCz\xFCne alt\u0131n \u0131\u015F\u0131k sa\xE7t\u0131!",age57En:"Working as a team, they reach the island safely and the lighthouse glows gold!"}],hotspots:[{id:"lighthouse",xPct:87,yPct:38,trLabel:"Deniz Feneri",enChunk:"Shine, little lighthouse!",reactionTr:"Deniz feneri sar\u0131 \u0131\u015F\u0131\u011F\u0131yla g\xF6z k\u0131rpt\u0131!",boboPose:"surprised"},{id:"sea_star",xPct:16,yPct:90,trLabel:"Deniz Y\u0131ld\u0131z\u0131",enChunk:"Hello, orange starfish!",reactionTr:"Kumdaki deniz y\u0131ld\u0131z\u0131 ne\u015Feyle selam verdi!",boboPose:"idle_wave"},{id:"waves",xPct:48,yPct:72,trLabel:"Mavi Dalgalar",enChunk:"Splash, splash, blue water!",reactionTr:"Mavi dalgalar \u015Fark\u0131 gibi \u015F\u0131r\u0131ldad\u0131!",boboPose:"happy_jump"}],choices:[{id:"sail_team",labelTr:"Yelkeni birlikte a\xE7al\u0131m",labelEn:"Open the sail together",replyTr:"R\xFCzg\xE2r yelkenimizi doldurdu, u\xE7uyoruz!",replyEn:"The breeze fills our sail! Teamwork rocks!",boboPose:"celebrate_dance"},{id:"row_song",labelTr:"\u015Eark\u0131 s\xF6yleyerek k\xFCrek \xE7ekelim",labelEn:"Sing a rowing song",replyTr:"Bir, iki, \xE7ek! \u015Eark\u0131yla yol hemencecik bitti!",replyEn:"Row, row, row together! That was fun!",boboPose:"happy_jump"}]},{id:"picnic_for_everyone",category:"friendship",isBedtime:!1,titleTr:"Herkese Yeten Piknik",titleEn:"A Picnic for Everyone",valueId:"comertlik",valueTr:"C\xF6mertlik",valueEn:"Generosity",leafColor:"#F59B56",sceneId:"sunny_meadow",storyRole:"hero",preferredWordEn:"cat",heroIntroTr:"Senin boyad\u0131\u011F\u0131n dost da piknik sepetini getirdi!",heroIntroEn:"Your painted friend brought a picnic basket too!",audioPrefix:"tale_05_picnic",voiceDirection:"ne\u015Feli, davetk\xE2r, s\u0131cak",pages:[{boboPose:"idle_wave",age34Tr:"Bobo \xE7ay\u0131ra b\xFCy\xFCk bir piknik \xF6rt\xFCs\xFC serdi.",age34En:"Bobo spreads a big picnic blanket.",age57Tr:"Bobo reng\xE2renk piknik \xF6rt\xFCs\xFCn\xFC serdi; sepetinde \xE7\u0131t\u0131r havu\xE7lar, elmalar ve limonata vard\u0131.",age57En:"Bobo lays out a colorful blanket with crunchy carrots, sweet apples, and cool lemonade."},{boboPose:"happy_jump",age34Tr:"Ku\u015Flar, tav\u015Fan ve arkada\u015Flar\u0131m\u0131z geldi! Ho\u015F geldiniz!",age34En:"Birds and friends arrive! Welcome!",age57Tr:"Her gelen arkada\u015F kendi k\xFC\xE7\xFCk hediyesini ortaya koyunca sofra kocaman bir \u015F\xF6lene d\xF6n\xFC\u015Ft\xFC.",age57En:"Every friend places a small treat in the middle until the blanket becomes a grand feast."},{boboPose:"proud_clap",age34Tr:"Herkes doydu, herkes g\xFCld\xFC! Ne g\xFCzel bir g\xFCn!",age34En:"Everyone is happy! What a lovely day!",age57Tr:"G\xF6n\xFClden payla\u015F\u0131nca k\xFC\xE7\xFCk bir sepet bile b\xFCt\xFCn kasabaya yetermi\u015F!",age57En:"When we give from the heart, even one small basket is enough for everyone!"}],hotspots:[{id:"flowers",xPct:84,yPct:86,trLabel:"\xC7ay\u0131r \xC7i\xE7ekleri",enChunk:"Pretty meadow flowers!",reactionTr:"Papatyalar ve gelincikler mis gibi koktu!",boboPose:"curious_peek"},{id:"blanket",xPct:46,yPct:86,trLabel:"Piknik Sofras\u0131",enChunk:"Come and join us!",reactionTr:"\xD6rt\xFCde herkes i\xE7in yumu\u015Fak bir yer a\xE7\u0131ld\u0131!",boboPose:"idle_wave"},{id:"clouds",xPct:18,yPct:18,trLabel:"Pamuk Bulut",enChunk:"Fluffy white cloud!",reactionTr:"Pamuk bulut g\xF6ky\xFCz\xFCnde tav\u015Fana benzedi!",boboPose:"surprised"}],choices:[{id:"bird_crumbs",labelTr:"Ku\u015Flar i\xE7in de k\xFC\xE7\xFCk meyve ay\u0131ral\u0131m",labelEn:"Save fruit for the birds",replyTr:"Cik cik! Ku\u015Flar sevin\xE7le \u015Fark\u0131 s\xF6yledi!",replyEn:"Tweet tweet! The birds sing thank you!",boboPose:"proud_clap"},{id:"thank_song",labelTr:"Birlikte te\u015Fekk\xFCr alk\u0131\u015F\u0131 yapal\u0131m",labelEn:"Clap a thank-you rhythm",replyTr:"\u015Eak \u015Fak \u015Fak! Herkes birbirine te\u015Fekk\xFCr etti!",replyEn:"Clap, clap! Thank you, friends!",boboPose:"celebrate_dance"}]},{id:"rainbow_wall_studio",category:"courage",isBedtime:!1,titleTr:"G\xF6kku\u015Fa\u011F\u0131 Duvar\u0131",titleEn:"The Rainbow Wall",valueId:"azim",valueTr:"Sab\u0131r ve Azim",valueEn:"Perseverance",leafColor:"#A68CE0",sceneId:"rainbow_village",storyRole:"hero",preferredWordEn:"butterfly",heroIntroTr:"Senin boyad\u0131\u011F\u0131n eser duvar resmine ilham oldu!",heroIntroEn:"Your painted art inspires the rainbow wall!",audioPrefix:"tale_06_rainbow_wall",voiceDirection:"cesaretlendirici, s\u0131cak, gururlu",pages:[{boboPose:"curious_peek",age34Tr:"Bobo b\xFCy\xFCk duvara g\xF6kku\u015Fa\u011F\u0131 \xE7izmek istedi.",age34En:"Bobo wants to paint a big rainbow.",age57Tr:"Bobo kasaba duvar\u0131na kocaman bir g\xF6kku\u015Fa\u011F\u0131 boyamak istedi ama ilk \xE7izgisi biraz yamuk oldu.",age57En:"Bobo wants to paint a giant rainbow on the village wall, but his first line turns wiggly."},{boboPose:"gentle_help",age34Tr:"Olsun! Denemek \xE7ok g\xFCzel! Bir daha \xE7izelim!",age34En:"That is okay! Let us try again!",age57Tr:"Bobo derin bir nefes ald\u0131: Hata yap\u0131nca vazge\xE7mem, yamuk \xE7izgiyi de kelebek yoluna \xE7eviririm!",age57En:"Bobo takes a calm breath: Mistakes help us learn \u2014 I can turn a wiggly line into a butterfly path!"},{boboPose:"celebrate_dance",age34Tr:"Ya\u015Fas\u0131n! Harika bir g\xF6kku\u015Fa\u011F\u0131 oldu!",age34En:"Hooray! What a wonderful rainbow!",age57Tr:"Sab\u0131rla boyamaya devam edince b\xFCt\xFCn kasaban\u0131n hayran kald\u0131\u011F\u0131 bir g\xF6kku\u015Fa\u011F\u0131 ortaya \xE7\u0131kt\u0131!",age57En:"By keeping at it with patience, Bobo creates a rainbow the whole village cheers for!"}],hotspots:[{id:"wall_canvas",xPct:84,yPct:60,trLabel:"Resim Duvar\u0131",enChunk:"Paint a bright stripe!",reactionTr:"Duvara s\u0131cac\u0131k sar\u0131 ve mercan rengi eklendi!",boboPose:"happy_jump"},{id:"rainbow_sky",xPct:50,yPct:26,trLabel:"B\xFCy\xFCk G\xF6kku\u015Fa\u011F\u0131",enChunk:"Red, yellow, green, blue!",reactionTr:"T\xFCm renkler s\u0131rayla par\u0131ldad\u0131!",boboPose:"proud_clap"},{id:"studio_roof",xPct:16,yPct:48,trLabel:"At\xF6lye \xC7at\u0131s\u0131",enChunk:"Paint brushes are ready!",reactionTr:"F\u0131r\xE7alar ne\u015Feyle dans etmeye ba\u015Flad\u0131!",boboPose:"celebrate_dance"}],choices:[{id:"keep_trying",labelTr:"G\xFCl\xFCmseyip tekrar deneyelim",labelEn:"Smile and try again",replyTr:"Her denemede f\u0131r\xE7am\u0131z daha da ustala\u015F\u0131yor!",replyEn:"Every try makes us stronger artists!",boboPose:"proud_clap"},{id:"add_sparkles",labelTr:"\xDCst\xFCne alt\u0131n y\u0131ld\u0131zlar ekleyelim",labelEn:"Add golden sparkles",replyTr:"I\u015F\u0131l \u0131\u015F\u0131l y\u0131ld\u0131zlar resmi sihirli yapt\u0131!",replyEn:"Golden stars make the painting magical!",boboPose:"celebrate_dance"}]},{id:"tiny_seed_waits",category:"courage",isBedtime:!1,titleTr:"Bekleyen Minik Tohum",titleEn:"The Patient Little Seed",valueId:"sabir",valueTr:"Sab\u0131r",valueEn:"Patience",leafColor:"#7FB685",sceneId:"sunny_meadow",storyRole:"companion",preferredWordEn:"sunflower",heroIntroTr:"Boyad\u0131\u011F\u0131n do\u011Fa dostu bah\xE7eyi izliyor!",heroIntroEn:"Your painted nature friend watches the garden!",audioPrefix:"tale_07_seed",voiceDirection:"sakin, merhametli, do\u011Fa ritminde",pages:[{boboPose:"curious_peek",age34Tr:"Bobo topra\u011Fa minik bir tohum ekti. Su verdi.",age34En:"Bobo plants a tiny seed. Splash, splash!",age57Tr:"Bobo topra\u011Fa k\xFC\xE7\xFCc\xFCk bir ay\xE7i\xE7e\u011Fi tohumu ekti ve her sabah hemen a\xE7mas\u0131n\u0131 bekledi.",age57En:"Bobo plants a tiny sunflower seed and checks every morning hoping it will bloom right away."},{boboPose:"thinking",age34Tr:"Hen\xFCz \xE7\u0131kmad\u0131\u2026 Biraz daha sab\u0131r, minik tohum!",age34En:"Not yet\u2026 Wait with patience, little seed!",age57Tr:"Topra\u011F\u0131n alt\u0131nda tohum k\xF6klerini uzat\u0131yordu. Bobo ona her g\xFCn su ve tatl\u0131 s\xF6zler verdi.",age57En:"Under the soil, the seed was busy growing roots. Bobo gave it water and kind words each day."},{boboPose:"happy_jump",age34Tr:"Bak! Kocaman sar\u0131 bir \xE7i\xE7ek a\xE7t\u0131!",age34En:"Look! A big yellow flower bloomed!",age57Tr:"Bir sabah g\xFCne\u015Fle birlikte upuzun, sapsar\u0131 bir ay\xE7i\xE7e\u011Fi a\xE7t\u0131: Sab\u0131rla b\xFCy\xFCyen her \u015Fey \xE7ok g\xFCzeldir!",age57En:"One sunny morning, a tall golden sunflower blooms: good things grow with patience!"}],hotspots:[{id:"sun_rays",xPct:84,yPct:19,trLabel:"G\xFCne\u015F I\u015F\u0131\u011F\u0131",enChunk:"Warm sunshine helps it grow!",reactionTr:"S\u0131cac\u0131k g\xFCne\u015F \u0131\u015F\u0131nlar\u0131 topra\u011F\u0131 ok\u015Fad\u0131!",boboPose:"happy_jump"},{id:"garden_soil",xPct:48,yPct:82,trLabel:"Bah\xE7e Topra\u011F\u0131",enChunk:"Grow, little seed, grow!",reactionTr:"Topraktan minicik ye\u015Fil bir filiz ba\u015F\u0131n\u0131 uzatt\u0131!",boboPose:"surprised"},{id:"tree_shade",xPct:14,yPct:44,trLabel:"Ye\u015Fil Yapraklar",enChunk:"Green leaves rustle softly!",reactionTr:"Yapraklar r\xFCzg\xE2rda alk\u0131\u015F tutar gibi h\u0131\u015F\u0131rdad\u0131!",boboPose:"proud_clap"}],choices:[{id:"water_gently",labelTr:"Yava\u015F\xE7a su verip bekleyelim",labelEn:"Water gently and wait",replyTr:"\u015E\u0131r\u0131l \u015F\u0131r\u0131l! Minik tohum \xE7ok mutlu oldu!",replyEn:"Splash, splash! The little seed loves water!",boboPose:"gentle_help"},{id:"sing_grow",labelTr:"Tohuma b\xFCy\xFCme \u015Fark\u0131s\u0131 s\xF6yleyelim",labelEn:"Sing a growing song",replyTr:"Tatl\u0131 sesini duyan filiz g\xFCne\u015Fle birlikte uzad\u0131!",replyEn:"The little sprout stretches toward the sun!",boboPose:"celebrate_dance"}]},{id:"brave_little_boat",category:"courage",isBedtime:!1,titleTr:"Cesur K\xFC\xE7\xFCk Yelkenli",titleEn:"The Brave Little Sailboat",valueId:"cesaret",valueTr:"Cesaret",valueEn:"Courage",leafColor:"#68B5E8",sceneId:"ocean_cove",storyRole:"vehicle",preferredWordEn:"boat",heroIntroTr:"Senin boyad\u0131\u011F\u0131n tekne deniz maceras\u0131na kat\u0131l\u0131yor!",heroIntroEn:"Your painted boat joins the ocean adventure!",audioPrefix:"tale_08_boat",voiceDirection:"cesur, ne\u015Feli, g\xFCven dolu",pages:[{boboPose:"curious_peek",age34Tr:"K\xFC\xE7\xFCk yelkenli ilk kez mavi denize a\xE7\u0131l\u0131yor!",age34En:"The little boat sails on the blue sea!",age57Tr:"K\xFC\xE7\xFCk yelkenli k\u0131y\u0131dan ilk kez ayr\u0131laca\u011F\u0131 i\xE7in biraz heyecanl\u0131yd\u0131; dalgalar g\xF6z\xFCne b\xFCy\xFCk g\xF6r\xFCnd\xFC.",age57En:"The little sailboat feels butterflies before its first voyage; the waves look big at first."},{boboPose:"gentle_help",age34Tr:"Derin nefes al! Yapabilirsin k\xFC\xE7\xFCk yelkenli!",age34En:"Take a deep breath! You can do it!",age57Tr:"Bobo fener \u0131\u015F\u0131\u011F\u0131n\u0131 g\xF6sterdi: Korkmak \xE7ok normal, ad\u0131m ad\u0131m ilerleyince deniz dostumuz olur!",age57En:"Bobo points to the lighthouse: Feeling shy is okay \u2014 one gentle wave at a time!"},{boboPose:"proud_clap",age34Tr:"Yelkenli s\xFCz\xFCld\xFC! \xC7ok cesursun!",age34En:"The boat glides smoothly! So brave!",age57Tr:"K\xFC\xE7\xFCk yelkenli r\xFCzg\xE2rla dans ederek koyu dola\u015Ft\u0131 ve gururla k\u0131y\u0131ya selam verdi!",age57En:"The little sailboat dances with the breeze across the cove and waves proudly!"}],hotspots:[{id:"cove_sun",xPct:19,yPct:21,trLabel:"Parlak G\xFCne\u015F",enChunk:"Bright sun over the sea!",reactionTr:"Denizin \xFCst\xFCnde alt\u0131n p\u0131r\u0131lt\u0131lar dans etti!",boboPose:"happy_jump"},{id:"lighthouse_beam",xPct:87,yPct:30,trLabel:"Fener I\u015F\u0131\u011F\u0131",enChunk:"Follow the gentle light!",reactionTr:"Fener \u0131\u015F\u0131\u011F\u0131 g\xFCvenli yolu g\xF6sterdi!",boboPose:"proud_clap"},{id:"sea_breeze",xPct:52,yPct:68,trLabel:"Deniz Meltemi",enChunk:"Whoosh goes the wind!",reactionTr:"Yumu\u015Fac\u0131k meltem yelkeni \u015Fi\u015Firdi!",boboPose:"celebrate_dance"}],choices:[{id:"deep_breath",labelTr:"\xD6nce birlikte derin bir nefes alal\u0131m",labelEn:"Take a brave breath together",replyTr:"Huuuh\u2026 Kalbimiz sakinle\u015Fti, art\u0131k haz\u0131r\u0131z!",replyEn:"Breathe in, breathe out\u2026 Now we feel brave!",boboPose:"gentle_help"},{id:"wave_fish",labelTr:"Denizdeki bal\u0131klara merhaba diyelim",labelEn:"Wave hello to the fish",replyTr:"K\xFC\xE7\xFCk bal\u0131klar teknemizin yan\u0131nda ne\u015Feyle y\xFCzd\xFC!",replyEn:"Little fish swim right beside our boat!",boboPose:"happy_jump"}]},{id:"honest_acorn",category:"courage",isBedtime:!1,titleTr:"D\xFCr\xFCst Palamut",titleEn:"The Honest Acorn",valueId:"durustluk",valueTr:"D\xFCr\xFCstl\xFCk",valueEn:"Honesty",leafColor:"#A8744F",sceneId:"whispering_forest",storyRole:"companion",preferredWordEn:"fox",heroIntroTr:"Senin boyad\u0131\u011F\u0131n orman dostun da ger\xE7e\u011Fi alk\u0131\u015Fl\u0131yor!",heroIntroEn:"Your painted forest friend cheers for honesty!",audioPrefix:"tale_09_acorn",voiceDirection:"i\xE7ten, s\u0131cak, g\xFCven veren",pages:[{boboPose:"surprised",age34Tr:"Eyvah! Sincab\u0131n palamut sepeti devrildi!",age34En:"Oops! The acorn basket tipped over!",age57Tr:"Ormanda top oynarken Bobo\u2019nun topu yanl\u0131\u015Fl\u0131kla sincab\u0131n \xF6zenle toplad\u0131\u011F\u0131 palamut sepetini devirdi.",age57En:"While playing ball in the forest, Bobo accidentally tips over the squirrel\u2019s acorn basket."},{boboPose:"thinking",age34Tr:"Do\u011Fruyu s\xF6yleyelim ve birlikte toplayal\u0131m!",age34En:"Let us tell the truth and pick them up!",age57Tr:"Bobo saklanmak yerine sincab\u0131n yan\u0131na gitti: \xD6z\xFCr dilerim, topum \xE7arpt\u0131. Hepsini birlikte toplayal\u0131m!",age57En:"Instead of hiding, Bobo tells the truth: I am sorry, my ball bumped it. Let me help!"},{boboPose:"proud_clap",age34Tr:"Do\u011Fruyu s\xF6ylemek \xE7ok cesurca! Te\u015Fekk\xFCrler!",age34En:"Telling the truth is so brave! Thank you!",age57Tr:"Sincap g\xFCl\xFCmseyip Bobo\u2019ya sar\u0131ld\u0131: Do\u011Fruyu s\xF6yledi\u011Fin i\xE7in sana daha da \xE7ok g\xFCveniyorum!",age57En:"Squirrel smiles and hugs Bobo: Telling the truth makes our friendship even stronger!"}],hotspots:[{id:"acorn_trail",xPct:48,yPct:84,trLabel:"Palamut Patikas\u0131",enChunk:"One, two, three acorns!",reactionTr:"Yuvarlanan palamutlar sepete ne\u015Feyle z\u0131plad\u0131!",boboPose:"happy_jump"},{id:"big_oak",xPct:12,yPct:36,trLabel:"Me\u015Fe A\u011Fac\u0131",enChunk:"Tall oak tree!",reactionTr:"Me\u015Fe a\u011Fac\u0131 yapraklar\u0131n\u0131 gururla sallad\u0131!",boboPose:"proud_clap"},{id:"mushroom_door",xPct:86,yPct:68,trLabel:"Sincab\u0131n Kap\u0131s\u0131",enChunk:"I am sorry, my friend!",reactionTr:"Sincap g\xFCl\xFCmseyerek kap\u0131y\u0131 a\xE7t\u0131!",boboPose:"gentle_help"}],choices:[{id:"say_sorry",labelTr:"Do\u011Fruyu s\xF6yleyip hemen yard\u0131m edelim",labelEn:"Tell the truth and help",replyTr:"D\xFCr\xFCst olmak en b\xFCy\xFCk cesarettir! Harikas\u0131n!",replyEn:"Being honest is the bravest choice!",boboPose:"proud_clap"},{id:"collect_fast",labelTr:"En parlak palamutlar\u0131 birlikte bulal\u0131m",labelEn:"Find the shiny acorns together",replyTr:"Sepet eskisinden bile dolu oldu!",replyEn:"The basket is even fuller than before!",boboPose:"celebrate_dance"}]},{id:"rocket_to_kindness_star",category:"courage",isBedtime:!1,titleTr:"\u0130yilik Y\u0131ld\u0131z\u0131na Yolculuk",titleEn:"Rocket to the Kindness Star",valueId:"merak",valueTr:"Merak ve Ke\u015Fif",valueEn:"Curiosity",leafColor:"#F8C957",sceneId:"cloud_observatory",storyRole:"vehicle",preferredWordEn:"rocket",heroIntroTr:"Senin boyad\u0131\u011F\u0131n roket bulutlar\u0131n \xFCst\xFCne u\xE7maya haz\u0131r!",heroIntroEn:"Your painted rocket is ready to fly above the clouds!",audioPrefix:"tale_10_rocket",voiceDirection:"heyecanl\u0131, hayal g\xFCc\xFC y\xFCksek, ne\u015Feli",pages:[{boboPose:"curious_peek",age34Tr:"Bobo teleskoptan parlak bir y\u0131ld\u0131z g\xF6rd\xFC!",age34En:"Bobo sees a shiny star through the telescope!",age57Tr:"Bulut g\xF6zlemevinde Bobo g\xF6ky\xFCz\xFCnde alt\u0131n gibi parlayan \u0130yilik Y\u0131ld\u0131z\u0131n\u0131 ke\u015Ffetti.",age57En:"At the cloud observatory, Bobo spots the glowing Kindness Star twinkling in the sky."},{boboPose:"happy_jump",age34Tr:"\xDC\xE7, iki, bir\u2026 Havalan\u0131yoruz! Vuuu!",age34En:"Three, two, one\u2026 Blast off! Zoom!",age57Tr:"Bobo ve senin boyad\u0131\u011F\u0131n uzay dostu bulutlar\u0131n aras\u0131ndan s\xFCz\xFClerek y\u0131ld\u0131zlara merhaba dedi!",age57En:"Bobo and your painted space friend zoom softly through the clouds to wave at the stars!"},{boboPose:"celebrate_dance",age34Tr:"Y\u0131ld\u0131z parlad\u0131! Merak etmek \xE7ok e\u011Flenceli!",age34En:"The star shines! Exploring is so much fun!",age57Tr:"\u0130yilik Y\u0131ld\u0131z\u0131 onlara bir s\u0131r f\u0131s\u0131ldad\u0131: Ne zaman yeni bir \u015Fey merak etsen g\xF6ky\xFCz\xFCnde yeni bir \u0131\u015F\u0131k yanar!",age57En:"The Kindness Star whispers: Every curious question lights up a brand-new star!"}],hotspots:[{id:"telescope",xPct:19,yPct:70,trLabel:"Sar\u0131 Teleskop",enChunk:"Look through the telescope!",reactionTr:"Teleskopta k\u0131p\u0131r k\u0131p\u0131r y\u0131ld\u0131zlar parlad\u0131!",boboPose:"curious_peek"},{id:"crescent",xPct:72,yPct:26,trLabel:"Hilal Ay",enChunk:"Hello, smiling moon!",reactionTr:"Hilal ay yumu\u015Fac\u0131k g\xF6z k\u0131rpt\u0131!",boboPose:"idle_wave"},{id:"fluffy_cloud",xPct:50,yPct:78,trLabel:"Yumu\u015Fak Bulut",enChunk:"Soft fluffy clouds!",reactionTr:"Bulutlar pamuk yast\u0131k gibi kabard\u0131!",boboPose:"happy_jump"}],choices:[{id:"count_stars",labelTr:"Y\u0131ld\u0131zlar\u0131 \u0130ngilizce sayal\u0131m (1-2-3!)",labelEn:"Count the stars together",replyTr:"One, two, three, four, five! Par\u0131l par\u0131l y\u0131ld\u0131zlar!",replyEn:"One, two, three, four, five shining stars!",boboPose:"proud_clap"},{id:"send_wave",labelTr:"D\xFCnyaya yukar\u0131dan el sallayal\u0131m",labelEn:"Wave hello to Earth",replyTr:"Merhaba g\xFCzel d\xFCnyam\u0131z! Evimiz \xE7ok g\xFCzel g\xF6r\xFCn\xFCyor!",replyEn:"Hello, beautiful Earth down below!",boboPose:"idle_wave"}]},{id:"thank_you_garden",category:"nature",isBedtime:!1,titleTr:"Te\u015Fekk\xFCr Bah\xE7esi",titleEn:"The Thank-You Garden",valueId:"nezaket",valueTr:"Nezaket ve \u015E\xFCkran",valueEn:"Gratitude",leafColor:"#E77AA4",sceneId:"sunny_meadow",storyRole:"companion",preferredWordEn:"bird",heroIntroTr:"Boyad\u0131\u011F\u0131n arkada\u015F\u0131n da te\u015Fekk\xFCr s\xF6zleriyle \xE7i\xE7ek a\xE7t\u0131r\u0131yor!",heroIntroEn:"Your painted friend blooms flowers with kind words!",audioPrefix:"tale_11_thankyou",voiceDirection:"nazik, yumu\u015Fak, g\xFCl\xFCmseyen",pages:[{boboPose:"idle_wave",age34Tr:"Bobo \xE7i\xE7e\u011Fe dedi ki: Te\u015Fekk\xFCr ederim!",age34En:"Bobo says: Thank you, little flower!",age57Tr:"Bu sihirli bah\xE7ede ne zaman \u201CL\xFCtfen\u201D ya da \u201CTe\u015Fekk\xFCr ederim\u201D desen yeni bir \xE7i\xE7ek a\xE7arm\u0131\u015F.",age57En:"In this magic garden, whenever someone says \u201CPlease\u201D or \u201CThank you\u201D, a brand-new flower blooms."},{boboPose:"happy_jump",age34Tr:"L\xFCtfen g\xFCne\u015F, \u0131s\u0131t bizi! Te\u015Fekk\xFCrler!",age34En:"Please shine, sun! Thank you!",age57Tr:"Bobo g\xFCne\u015Fe, ya\u011Fmura, ku\u015Flara ve arkada\u015Flar\u0131na tek tek te\u015Fekk\xFCr edince bah\xE7e renk c\xFCmb\xFC\u015F\xFCne d\xF6nd\xFC!",age57En:"Bobo thanks the sun, the rain, the birds, and his friends \u2014 and the whole meadow bursts with color!"},{boboPose:"proud_clap",age34Tr:"G\xFCzel s\xF6zler kalpleri \xE7i\xE7ek gibi a\xE7ar!",age34En:"Kind words bloom like flowers!",age57Tr:"Nazik s\xF6zler hem s\xF6yleyenin hem duyan\u0131n kalbini s\u0131cac\u0131k yapar!",age57En:"Polite and kind words make every heart feel warm and sunny!"}],hotspots:[{id:"pink_flower",xPct:22,yPct:88,trLabel:"Pembe \xC7i\xE7ek",enChunk:"Thank you so much!",reactionTr:"Pembe \xE7i\xE7ek yapraklar\u0131n\u0131 ne\u015Feyle a\xE7t\u0131!",boboPose:"happy_jump"},{id:"apple_bough",xPct:14,yPct:38,trLabel:"Elma Dal\u0131",enChunk:"Please share an apple!",reactionTr:"A\u011Fa\xE7 nazik\xE7e bir elma uzatt\u0131!",boboPose:"gentle_help"},{id:"warm_sun",xPct:84,yPct:20,trLabel:"G\xFCne\u015F",enChunk:"Thank you, sunny sky!",reactionTr:"G\xFCne\u015F s\u0131cac\u0131k \u0131\u015F\u0131nlar\u0131yla g\xFCl\xFCmsedi!",boboPose:"proud_clap"}],choices:[{id:"say_thanks",labelTr:"Bah\xE7eye y\xFCksek sesle \u201CThank you!\u201D diyelim",labelEn:"Say Thank you to the garden",replyTr:"Thank you! Bak, \xFC\xE7 yeni \xE7i\xE7ek birden a\xE7t\u0131!",replyEn:"Thank you! Look, three new flowers bloomed!",boboPose:"celebrate_dance"},{id:"give_flower",labelTr:"Bir \xE7i\xE7e\u011Fi sevdi\u011Fimiz birine hediye edelim",labelEn:"Gift a flower to a friend",replyTr:"Ne nazik bir hediye! Herkesin y\xFCz\xFC g\xFCld\xFC!",replyEn:"What a kind gift! Everyone is smiling!",boboPose:"idle_wave"}]},{id:"tidy_treehouse",category:"nature",isBedtime:!1,titleTr:"D\xFCzenli A\u011Fa\xE7 Ev",titleEn:"The Tidy Treehouse",valueId:"sorumluluk",valueTr:"Sorumluluk",valueEn:"Responsibility",leafColor:"#F59B56",sceneId:"rainbow_village",storyRole:"companion",preferredWordEn:"train",heroIntroTr:"Boyad\u0131\u011F\u0131n oyuncak dostun da yerini bulmaya haz\u0131r!",heroIntroEn:"Your painted toy friend is ready to hop back to its shelf!",audioPrefix:"tale_12_tidy",voiceDirection:"ritmik, oyunla\u015Ft\u0131r\u0131c\u0131, destekleyici",pages:[{boboPose:"surprised",age34Tr:"Oyun bitti, boyalar ve bloklar her yerde!",age34En:"Playtime is done! Toys are everywhere!",age57Tr:"Bobo harika oyunlar oynad\u0131 ama yerde boya kalemleri, kitaplar ve bloklar kar\u0131\u015F\u0131k duruyordu.",age57En:"Bobo had a blast playing, and now crayons, books, and blocks are scattered across the floor."},{boboPose:"happy_jump",age34Tr:"Toplama oyunu! Renkleri kutusuna koyal\u0131m!",age34En:"Clean-up game! Put toys in the box!",age57Tr:"Bobo toplamay\u0131 e\u011Flenceli bir oyuna \xE7evirdi: \xD6nce k\u0131rm\u0131z\u0131lar sepete, sonra kitaplar rafa!",age57En:"Bobo turns tidying into a game: red crayons in the cup, picture books back on the shelf!"},{boboPose:"proud_clap",age34Tr:"Tertemiz oldu! Yar\u0131n hemen bulabiliriz!",age34En:"All tidy! Ready for tomorrow!",age57Tr:"Oda p\u0131r\u0131l p\u0131r\u0131l olunca Bobo kendini \xE7ok b\xFCy\xFCm\xFC\u015F ve gururlu hissetti!",age57En:"With everything in its cozy spot, Bobo feels proud and ready for tomorrow\u2019s play!"}],hotspots:[{id:"art_house",xPct:16,yPct:58,trLabel:"Boya Evi",enChunk:"Crayons go in the cup!",reactionTr:"T\xFCm pastel kalemler d\xFCzenli s\u0131raya girdi!",boboPose:"proud_clap"},{id:"book_window",xPct:84,yPct:58,trLabel:"Kitap Raf\u0131",enChunk:"Books go on the shelf!",reactionTr:"Masal kitaplar\u0131 rafa yerle\u015Fti!",boboPose:"happy_jump"},{id:"square_floor",xPct:50,yPct:86,trLabel:"Oyun Meydan\u0131",enChunk:"Nice and clean!",reactionTr:"Zemin tertemiz parlad\u0131!",boboPose:"celebrate_dance"}],choices:[{id:"color_sort",labelTr:"Renklerine g\xF6re toplayal\u0131m",labelEn:"Sort by color",replyTr:"Maviler maviye, sar\u0131lar sar\u0131ya! S\xFCper h\u0131zl\u0131 bitti!",replyEn:"Blue with blue, yellow with yellow! So fast!",boboPose:"happy_jump"},{id:"tidy_dance",labelTr:"Dans ederek toplayal\u0131m",labelEn:"Do a tidy-up dance",replyTr:"Bir sa\u011Fa, bir sola, oyuncaklar kutuya!",replyEn:"Step left, step right, toys tucked in tight!",boboPose:"celebrate_dance"}]},{id:"water_drop_journey",category:"nature",isBedtime:!1,titleTr:"Minik Su Damlas\u0131n\u0131n Yolculu\u011Fu",titleEn:"The Little Water Drop",valueId:"doga_sevgisi",valueTr:"Do\u011Fa Sevgisi",valueEn:"Loving Nature",leafColor:"#68B5E8",sceneId:"ocean_cove",storyRole:"companion",preferredWordEn:"turtle",heroIntroTr:"Boyad\u0131\u011F\u0131n su dostun da damlayla y\xFCz\xFCyor!",heroIntroEn:"Your painted water friend swims with the drop!",audioPrefix:"tale_13_water",voiceDirection:"ak\u0131c\u0131, merakl\u0131, serin ve ferah",pages:[{boboPose:"curious_peek",age34Tr:"P\u0131t p\u0131t! Minik su damlas\u0131 buluttan d\xFC\u015Ft\xFC!",age34En:"Drip, drop! A little water drop falls!",age57Tr:"Minik mavi bir su damlas\u0131 pamuk buluttan z\u0131play\u0131p \xE7i\xE7eklere su verdi, sonra dereyle denize akt\u0131.",age57En:"A tiny blue water drop leaps from a fluffy cloud to water the flowers and dance to the sea."},{boboPose:"gentle_help",age34Tr:"Su \xE7ok de\u011Ferli! Muslu\u011Fu kapatal\u0131m!",age34En:"Water is precious! Save every drop!",age57Tr:"Bobo su damlas\u0131na s\xF6z verdi: Ellerimizi y\u0131karken muslu\u011Fu bo\u015Fa ak\u0131tmayaca\u011F\u0131z, do\u011Fay\u0131 koruyaca\u011F\u0131z!",age57En:"Bobo makes a promise: We will turn off the tap and protect every precious drop of water!"},{boboPose:"happy_jump",age34Tr:"Su damlas\u0131 g\xFCne\u015Fte parlad\u0131! Te\u015Fekk\xFCrler!",age34En:"The water drop sparkles! Thank you!",age57Tr:"Denizdeki t\xFCm canl\u0131lar ve k\u0131y\u0131daki \xE7i\xE7ekler Bobo\u2019ya sevgiyle el sallad\u0131!",age57En:"All the sea creatures and flowers along the shore wave warmly to Bobo!"}],hotspots:[{id:"blue_sea",xPct:48,yPct:72,trLabel:"Mavi Deniz",enChunk:"Clean blue ocean!",reactionTr:"Tertemiz deniz \u0131\u015F\u0131l \u0131\u015F\u0131l dalgaland\u0131!",boboPose:"happy_jump"},{id:"starfish",xPct:16,yPct:88,trLabel:"K\u0131y\u0131daki Y\u0131ld\u0131z",enChunk:"Happy sea friend!",reactionTr:"Deniz y\u0131ld\u0131z\u0131 sevin\xE7le z\u0131plad\u0131!",boboPose:"proud_clap"},{id:"warm_sky",xPct:19,yPct:21,trLabel:"G\xFCne\u015F",enChunk:"Up to the clouds again!",reactionTr:"Minik damla buhar olup bulutlara g\xFCl\xFCmsedi!",boboPose:"surprised"}],choices:[{id:"save_water",labelTr:"Su koruyucusu rozeti takal\u0131m",labelEn:"Become a water protector",replyTr:"Harika! Sen art\u0131k do\u011Fan\u0131n su koruyucususun!",replyEn:"Hooray! You are a nature water protector!",boboPose:"proud_clap"},{id:"water_flower",labelTr:"K\u0131y\u0131daki \xE7i\xE7e\u011Fe su damlas\u0131 g\xF6t\xFCrelim",labelEn:"Bring a drop to a flower",replyTr:"\xC7i\xE7ek hemen canland\u0131 ve mis gibi koktu!",replyEn:"The flower perks right up!",boboPose:"gentle_help"}]},{id:"butterfly_colors",category:"nature",isBedtime:!1,titleTr:"Kelebe\u011Fin Yeni Renkleri",titleEn:"The Butterfly\u2019s Own Colors",valueId:"saygi",valueTr:"Farkl\u0131l\u0131klara Sayg\u0131",valueEn:"Respecting Differences",leafColor:"#E77AA4",sceneId:"whispering_forest",storyRole:"hero",preferredWordEn:"butterfly",heroIntroTr:"Senin boyad\u0131\u011F\u0131n kelebek kendi e\u015Fsiz renkleriyle s\xFCz\xFCl\xFCyor!",heroIntroEn:"Your painted butterfly flutters with its own unique colors!",audioPrefix:"tale_14_butterfly",voiceDirection:"hayran, kapsay\u0131c\u0131, renkli",pages:[{boboPose:"curious_peek",age34Tr:"Ormanda her kelebe\u011Fin rengi farkl\u0131! Ne g\xFCzel!",age34En:"Every butterfly has different colors! So pretty!",age57Tr:"Minik kelebek kendi kanatlar\u0131n\u0131n di\u011Ferlerinden farkl\u0131 desenli oldu\u011Funu g\xF6r\xFCnce biraz \xE7ekindi.",age57En:"A little butterfly feels shy because her wings have different patterns from the others."},{boboPose:"gentle_help",age34Tr:"Senin renklerin \xE7ok \xF6zel! Hepimiz e\u015Fsiziz!",age34En:"Your colors are special! We are all unique!",age57Tr:"Bobo hayranl\u0131kla bakt\u0131: B\xFCt\xFCn \xE7i\xE7ekler ayn\u0131 renk olsayd\u0131 bah\xE7e bu kadar g\xFCzel olur muydu?",age57En:"Bobo smiles warmly: Would a garden be as lovely if every flower were the exact same color?"},{boboPose:"celebrate_dance",age34Tr:"Farkl\u0131 renkler bir arada dans ediyor!",age34En:"Different colors dance together!",age57Tr:"Minik kelebek kanatlar\u0131n\u0131 gururla a\xE7t\u0131 ve t\xFCm arkada\u015Flar\u0131yla g\xF6ky\xFCz\xFCnde renkli bir dans yapt\u0131!",age57En:"The butterfly opens her wings proudly and dances in the sky with all her friends!"}],hotspots:[{id:"lantern_glow",xPct:22,yPct:48,trLabel:"Sihirli Fener",enChunk:"Shine in your own way!",reactionTr:"Fener g\xF6kku\u015Fa\u011F\u0131 \u0131\u015F\u0131lt\u0131lar\u0131 sa\xE7t\u0131!",boboPose:"surprised"},{id:"forest_mushrooms",xPct:86,yPct:58,trLabel:"Benekli Mantar",enChunk:"Dots and stripes are fun!",reactionTr:"Benekli mantar ne\u015Feyle salland\u0131!",boboPose:"happy_jump"},{id:"clearing_path",xPct:50,yPct:82,trLabel:"Orman Patikas\u0131",enChunk:"Dance together!",reactionTr:"Renkli yapraklar havada s\xFCz\xFCld\xFC!",boboPose:"celebrate_dance"}],choices:[{id:"compliment",labelTr:"Kelebe\u011Fe \u201CKanatlar\u0131n harika!\u201D diyelim",labelEn:"Say Your wings are wonderful",replyTr:"Kelebek mutlulukla s\xFCz\xFCld\xFC: Te\u015Fekk\xFCr ederim!",replyEn:"The butterfly flutters happily: Thank you!",boboPose:"proud_clap"},{id:"wing_dance",labelTr:"Kollar\u0131m\u0131z\u0131 kanat yap\u0131p u\xE7al\u0131m",labelEn:"Flap our wings and dance",replyTr:"P\u0131r p\u0131r p\u0131r! B\xFCt\xFCn orman birlikte u\xE7uyor!",replyEn:"Flutter, flutter! Everyone dances together!",boboPose:"celebrate_dance"}]},{id:"gentle_fox_melody",category:"nature",isBedtime:!1,titleTr:"Nazik Tilkinin Melodisi",titleEn:"Gentle Fox\u2019s Melody",valueId:"sevgi",valueTr:"Sevgi ve \u015Eefkat",valueEn:"Kindness & Warmth",leafColor:"#F07468",sceneId:"whispering_forest",storyRole:"companion",preferredWordEn:"fox",heroIntroTr:"Boyad\u0131\u011F\u0131n arkada\u015F\u0131n da orman konserine kat\u0131ld\u0131!",heroIntroEn:"Your painted friend joins the forest concert!",audioPrefix:"tale_15_fox_melody",voiceDirection:"melodik, ne\u015Feli, \u015Fefkatli",pages:[{boboPose:"curious_peek",age34Tr:"Dinle! Ormandan tatl\u0131 bir m\xFCzik geliyor!",age34En:"Listen! Sweet music in the forest!",age57Tr:"Nazik tilki yapraklardan k\xFC\xE7\xFCk bir fl\xFCt yapt\u0131 ama tek ba\u015F\u0131na \xE7alarken sesi biraz c\u0131l\u0131z kald\u0131.",age57En:"Gentle Fox crafts a leaf flute, but playing all alone sounds a little quiet."},{boboPose:"happy_jump",age34Tr:"Bobo alk\u0131\u015F tuttu, ku\u015Flar \u015Fark\u0131 s\xF6yledi!",age34En:"Bobo claps and birds sing along!",age57Tr:"Bobo ritim tuttu, r\xFCzg\xE2r yapraklar\u0131 h\u0131\u015F\u0131rdatt\u0131 ve orman dostlar\u0131 melodiyi birlikte tamamlad\u0131!",age57En:"Bobo claps a gentle beat, the wind sways the leaves, and friends join the melody!"},{boboPose:"celebrate_dance",age34Tr:"La la la! Birlikte m\xFCzik yapmak harika!",age34En:"La la la! Making music together is fun!",age57Tr:"Sevgiyle \xE7al\u0131nan melodi b\xFCt\xFCn ormanda ne\u015Fe ve huzur dalgas\u0131 yayd\u0131!",age57En:"Music played with love fills the whole forest with warmth and joy!"}],hotspots:[{id:"oak_canopy",xPct:16,yPct:28,trLabel:"\u015Eark\u0131 S\xF6yleyen Dallar",enChunk:"Swish, swish, gentle rhythm!",reactionTr:"Dallar tatl\u0131 bir ritimle salland\u0131!",boboPose:"happy_jump"},{id:"lantern_bell",xPct:22,yPct:49,trLabel:"I\u015F\u0131kl\u0131 Fener",enChunk:"Ding, ding, music light!",reactionTr:"Fener m\xFCzikle birlikte \u0131\u015F\u0131lt\u0131 sa\xE7t\u0131!",boboPose:"surprised"},{id:"little_shroom",xPct:76,yPct:86,trLabel:"Mantar Davul",enChunk:"Tap, tap, soft drum!",reactionTr:"T\u0131p t\u0131p t\u0131p! Minik mantar yumu\u015Fak bir davul oldu!",boboPose:"celebrate_dance"}],choices:[{id:"clap_beat",labelTr:"Yava\u015F ve mutlu alk\u0131\u015F tutal\u0131m",labelEn:"Clap a happy beat",replyTr:"\u015Eak \u015Fak, t\u0131p t\u0131p! Harika bir orkestra olduk!",replyEn:"Clap, clap! What a wonderful forest band!",boboPose:"proud_clap"},{id:"hum_tune",labelTr:"Yumu\u015Fac\u0131k m\u0131r\u0131ldanal\u0131m (La la la)",labelEn:"Hum a gentle tune",replyTr:"Mmm la la la\u2026 B\xFCt\xFCn orman g\xFCl\xFCmsedi!",replyEn:"La la la\u2026 The whole forest is smiling!",boboPose:"gentle_help"}]},{id:"goodnight_moon_blanket",category:"bedtime",isBedtime:!0,titleTr:"\u0130yi Geceler Ay ve Y\u0131ld\u0131zlar",titleEn:"Good Night, Moon and Stars",valueId:"huzur",valueTr:"Huzur",valueEn:"Peacefulness",leafColor:"#A68CE0",sceneId:"starlight_bedroom",storyRole:"companion",preferredWordEn:"cat",heroIntroTr:"Senin boyad\u0131\u011F\u0131n dostun da yan\u0131nda m\u0131\u015F\u0131l m\u0131\u015F\u0131l esniyor\u2026",heroIntroEn:"Your painted friend yawns softly right beside you\u2026",audioPrefix:"tale_16_goodnight_moon",voiceDirection:"f\u0131s\u0131lt\u0131l\u0131, \xE7ok yava\u015F, sakin ninni tonu",pages:[{boboPose:"sleepy_yawn",age34Tr:"Oyun g\xFCne\u015Fi uyudu. G\xF6kte ay dede \xE7\u0131kt\u0131\u2026",age34En:"The sun went to sleep. Hello, quiet moon\u2026",age57Tr:"G\xFCn\xFCn b\xFCt\xFCn renkleri dinlenmeye \xE7ekildi. Pencereden g\xFCm\xFC\u015F ay \u0131\u015F\u0131\u011F\u0131 odaya yumu\u015Fac\u0131k doldu.",age57En:"All the colors of the day are resting now. Soft silver moonlight fills the quiet room."},{boboPose:"sleepy_yawn",age34Tr:"\u0130yi geceler oyuncaklar\u2026 \u0130yi geceler y\u0131ld\u0131zlar\u2026",age34En:"Good night, toys\u2026 Good night, stars\u2026",age57Tr:"Bobo yumu\u015Fac\u0131k yorgan\u0131n\u0131 \xF6rtt\xFC, derin ve sakin bir nefes ald\u0131. Her \u015Fey g\xFCvende ve huzurlu.",age57En:"Bobo pulls up his cozy blanket and takes a slow, calm breath. Everything is safe and peaceful."},{boboPose:"sleeping_blanket",age34Tr:"\u0130yi geceler Bobo\u2026 Tatl\u0131 r\xFCyalar\u2026",age34En:"Good night, Bobo\u2026 Sweet dreams\u2026",age57Tr:"Y\u0131ld\u0131zlar ninni s\xF6ylerken Bobo g\xF6zlerini kapatt\u0131. Yar\u0131n yeni renklerle uyanaca\u011F\u0131z\u2026",age57En:"While the stars hum a lullaby, Bobo closes his eyes. See you tomorrow with fresh colors\u2026"}],hotspots:[{id:"moon_win",xPct:50,yPct:32,trLabel:"Ay Dede",enChunk:"Good night, gentle moon\u2026",reactionTr:"Ay dede yumu\u015Fac\u0131k g\xF6z k\u0131rpt\u0131\u2026",boboPose:"sleepy_yawn"},{id:"warm_lamp",xPct:17,yPct:56,trLabel:"Gece Lambas\u0131",enChunk:"Soft warm light\u2026",reactionTr:"Gece lambas\u0131 usulca k\u0131s\u0131ld\u0131\u2026",boboPose:"sleepy_yawn"},{id:"star_rug",xPct:52,yPct:88,trLabel:"Y\u0131ld\u0131zl\u0131 Hal\u0131",enChunk:"Cozy and quiet\u2026",reactionTr:"Oda s\u0131cac\u0131k ve \xE7ok sakin\u2026",boboPose:"sleeping_blanket"}],choices:[{id:"tuck_bobo",labelTr:"Bobo\u2019nun yorgan\u0131n\u0131 \xF6rtelim",labelEn:"Tuck Bobo under the blanket",replyTr:"Mmm s\u0131cac\u0131k oldu\u2026 \u0130yi geceler arkada\u015F\u0131m\u2026",replyEn:"So warm and cozy\u2026 Good night, friend\u2026",boboPose:"sleeping_blanket"},{id:"whisper_stars",labelTr:"Y\u0131ld\u0131zlara f\u0131s\u0131lt\u0131yla iyi geceler diyelim",labelEn:"Whisper good night to stars",replyTr:"\u0130yi geceler y\u0131ld\u0131zlar\u2026 Tatl\u0131 r\xFCyalar\u2026",replyEn:"Good night, little stars\u2026 Sweet dreams\u2026",boboPose:"sleepy_yawn"}]},{id:"sleepy_cloud_train",category:"bedtime",isBedtime:!0,titleTr:"Uykulu Bulut Treni",titleEn:"The Sleepy Cloud Train",valueId:"guven",valueTr:"G\xFCven",valueEn:"Feeling Safe",leafColor:"#68B5E8",sceneId:"cloud_observatory",storyRole:"vehicle",preferredWordEn:"train",heroIntroTr:"Senin boyad\u0131\u011F\u0131n tren pamuk bulutlarda sessizce s\xFCz\xFCl\xFCyor\u2026",heroIntroEn:"Your painted train glides softly on fluffy clouds\u2026",audioPrefix:"tale_17_cloud_train",voiceDirection:"yava\u015F, ritmik, f\u0131s\u0131lt\u0131l\u0131 \xE7uf-\xE7uf",pages:[{boboPose:"sleepy_yawn",age34Tr:"\u015E\u015F\u015F\u2026 Pamuk bulut treni yava\u015F\xE7a geliyor\u2026",age34En:"Shhh\u2026 The sleepy cloud train is coming\u2026",age57Tr:"Ak\u015Fam olunca yumu\u015Fac\u0131k bulut treni g\xF6ky\xFCz\xFCnden s\xFCz\xFCl\xFCr, yorulan b\xFCt\xFCn oyuncaklar\u0131 r\xFCya diyar\u0131na ta\u015F\u0131r.",age57En:"At bedtime, the fluffy cloud train glides quietly across the sky to carry sleepy friends to dreamland."},{boboPose:"sleepy_yawn",age34Tr:"\xC7uf\u2026 \xE7uf\u2026 \xC7ok yava\u015F, \xE7ok sakin\u2026",age34En:"Choo\u2026 choo\u2026 Slow and calm\u2026",age57Tr:"Bobo yumu\u015Fak koltu\u011Funa yerle\u015Fti, pencereden parlayan y\u0131ld\u0131zlar\u0131 izleyerek yava\u015F\xE7a esnedi.",age57En:"Bobo curls up in a soft seat and yawns slowly while watching the quiet stars drift by."},{boboPose:"sleeping_blanket",age34Tr:"R\xFCya istasyonuna geldik\u2026 \u0130yi uykular\u2026",age34En:"Dream station is here\u2026 Sleep tight\u2026",age57Tr:"Bulut treni yumu\u015Fac\u0131k durdu. Herkes s\u0131cac\u0131k yata\u011F\u0131nda g\xFCvenle uykuya dald\u0131\u2026",age57En:"The cloud train comes to a soft stop. Everyone drifts safely into sweet dreams\u2026"}],hotspots:[{id:"sleepy_moon",xPct:72,yPct:26,trLabel:"Uyuyan Ay",enChunk:"Sleepy moon smiles softly\u2026",reactionTr:"Ay \u0131\u015F\u0131\u011F\u0131 bulutlara ninni f\u0131s\u0131ldad\u0131\u2026",boboPose:"sleepy_yawn"},{id:"pillow_cloud",xPct:48,yPct:78,trLabel:"Yast\u0131k Bulut",enChunk:"Soft like a pillow\u2026",reactionTr:"Bulut yast\u0131k gibi yumu\u015Fac\u0131k kabard\u0131\u2026",boboPose:"sleeping_blanket"},{id:"star_scope",xPct:19,yPct:70,trLabel:"Gece Teleskobu",enChunk:"One quiet star\u2026",reactionTr:"Bir y\u0131ld\u0131z daha usulca parlad\u0131\u2026",boboPose:"sleepy_yawn"}],choices:[{id:"slow_breath",labelTr:"Tren gibi yava\u015F\xE7a nefes verelim",labelEn:"Breathe out softly like the train",replyTr:"\u015E\u015F\u015F\u015F\u2026 \xC7ok sakin ve huzurlu\u2026",replyEn:"Shhhh\u2026 So calm and sleepy\u2026",boboPose:"sleeping_blanket"},{id:"wave_clouds",labelTr:"Bulutlara iyi geceler diyelim",labelEn:"Say good night to the clouds",replyTr:"\u0130yi geceler pamuk bulutlar\u2026",replyEn:"Good night, fluffy clouds\u2026",boboPose:"sleepy_yawn"}]},{id:"whispering_owl_lullaby",category:"bedtime",isBedtime:!0,titleTr:"F\u0131s\u0131ldayan Bayku\u015Fun Ninnisi",titleEn:"Whispering Owl\u2019s Lullaby",valueId:"sukunet",valueTr:"S\xFCk\xFBnet",valueEn:"Calmness",leafColor:"#A68CE0",sceneId:"starlight_bedroom",storyRole:"companion",preferredWordEn:"bird",heroIntroTr:"Senin boyad\u0131\u011F\u0131n ku\u015F dostun da pencereden ninni dinliyor\u2026",heroIntroEn:"Your painted bird friend listens to the lullaby\u2026",audioPrefix:"tale_18_owl_lullaby",voiceDirection:"yumu\u015Fak, f\u0131s\u0131lt\u0131, \xE7ok sakin",pages:[{boboPose:"sleepy_yawn",age34Tr:"Huuu\u2026 Pencerenin d\u0131\u015F\u0131nda nazik bir bayku\u015F var.",age34En:"Hooo\u2026 A gentle owl sits outside the window.",age57Tr:"Gece olunca pencerenin \xF6n\xFCndeki dala t\xFCneyen k\xFC\xE7\xFCk bayku\u015F en yumu\u015Fak ninnisini m\u0131r\u0131ldan\u0131r.",age57En:"When night falls, a gentle little owl perches outside the window and hums the softest lullaby."},{boboPose:"sleepy_yawn",age34Tr:"G\xF6z kapaklar\u0131 a\u011F\u0131rla\u015F\u0131yor\u2026 \xC7ok sakin\u2026",age34En:"Eyes getting sleepy\u2026 So calm\u2026",age57Tr:"Bobo bayku\u015Fun sakin sesini dinledik\xE7e omuzlar\u0131 gev\u015Fedi, kalbi ninni ritminde yava\u015Flad\u0131.",age57En:"As Bobo listens to the calm voice, his shoulders relax and his breath grows slow and gentle."},{boboPose:"sleeping_blanket",age34Tr:"Te\u015Fekk\xFCrler k\xFC\xE7\xFCk bayku\u015F\u2026 \u0130yi geceler\u2026",age34En:"Thank you, little owl\u2026 Good night\u2026",age57Tr:"Bayku\u015F kanatlar\u0131n\u0131 indirip g\xFCl\xFCmsedi: \u0130yi uykular minik k\xE2\u015Fif, r\xFCyalar\u0131n y\u0131ld\u0131zlarla dolsun\u2026",age57En:"The owl folds her wings and smiles: Sleep well, little explorer, may your dreams be starry\u2026"}],hotspots:[{id:"window_stars",xPct:48,yPct:34,trLabel:"Pencere Y\u0131ld\u0131zlar\u0131",enChunk:"Twinkle, twinkle, softly\u2026",reactionTr:"Y\u0131ld\u0131zlar usulca p\u0131r\u0131ldad\u0131\u2026",boboPose:"sleepy_yawn"},{id:"night_lamp",xPct:17,yPct:58,trLabel:"Uyku Lambas\u0131",enChunk:"Dim the warm lamp\u2026",reactionTr:"Lamba s\u0131cac\u0131k bir uyku \u0131\u015F\u0131\u011F\u0131na d\xF6nd\xFC\u2026",boboPose:"sleeping_blanket"},{id:"floating_star",xPct:80,yPct:28,trLabel:"Ninni Y\u0131ld\u0131z\u0131",enChunk:"Hush, little friend\u2026",reactionTr:"Yumu\u015Fac\u0131k bir ninni melodisi yay\u0131ld\u0131\u2026",boboPose:"sleeping_blanket"}],choices:[{id:"hum_lullaby",labelTr:"Bayku\u015Fla f\u0131s\u0131lt\u0131 ninnisi m\u0131r\u0131ldanal\u0131m",labelEn:"Hum the soft lullaby",replyTr:"Huuu\u2026 mmm\u2026 G\xF6zlerimiz yava\u015F\xE7a kapan\u0131yor\u2026",replyEn:"Hooo\u2026 mmm\u2026 Time for cozy sleep\u2026",boboPose:"sleeping_blanket"},{id:"thank_day",labelTr:"G\xFCzel g\xFCn i\xE7in te\u015Fekk\xFCr edelim",labelEn:"Thank today for happy play",replyTr:"Bug\xFCn \xE7ok g\xFCzel oynad\u0131k\u2026 \u015Eimdi uyku vakti\u2026",replyEn:"Thank you for a happy day\u2026 Now time to rest\u2026",boboPose:"sleepy_yawn"}]},{id:"little_star_finds_bed",category:"bedtime",isBedtime:!0,titleTr:"Yata\u011F\u0131n\u0131 Bulan Minik Y\u0131ld\u0131z",titleEn:"The Little Star Finds Its Bed",valueId:"sefkat",valueTr:"\u015Eefkat",valueEn:"Tenderness",leafColor:"#F8C957",sceneId:"cloud_observatory",storyRole:"hero",preferredWordEn:"hot_air_balloon",heroIntroTr:"Boyad\u0131\u011F\u0131n g\xF6ky\xFCz\xFC dostu minik y\u0131ld\u0131za e\u015Flik ediyor\u2026",heroIntroEn:"Your painted sky friend walks the little star home\u2026",audioPrefix:"tale_19_little_star",voiceDirection:"\u015Fefkatli, yava\u015F, yat\u0131\u015Ft\u0131r\u0131c\u0131",pages:[{boboPose:"sleepy_yawn",age34Tr:"Minik y\u0131ld\u0131z esnedi. Bulut yata\u011F\u0131n\u0131 ar\u0131yor\u2026",age34En:"Little star yawns. Time for its cloud bed\u2026",age57Tr:"B\xFCt\xFCn ak\u015Fam g\xF6ky\xFCz\xFCnde \u0131\u015F\u0131ldayan minik y\u0131ld\u0131z \xE7ok yorulmu\u015F, yumu\u015Fak bulut yata\u011F\u0131n\u0131 ar\u0131yormu\u015F.",age57En:"After twinkling all evening, a tiny star feels sleepy and looks for its soft cloud bed."},{boboPose:"gentle_help",age34Tr:"Bobo ona en yumu\u015Fak bulutu g\xF6sterdi.",age34En:"Bobo shows the softest cloud.",age57Tr:"Bobo elinden tutup onu en pofuduk bulutun \xFCst\xFCne yat\u0131rd\u0131 ve \xFCst\xFCn\xFC y\u0131ld\u0131z \u0131\u015F\u0131\u011F\u0131yla \xF6rtt\xFC.",age57En:"Bobo gently guides it to the fluffiest cloud and tucks it in with a blanket of starlight."},{boboPose:"sleeping_blanket",age34Tr:"Minik y\u0131ld\u0131z uyudu. \u015Eimdi bizim uyku vaktimiz\u2026",age34En:"Little star is asleep. Good night\u2026",age57Tr:"Minik y\u0131ld\u0131z huzurla uyuyunca b\xFCt\xFCn g\xF6ky\xFCz\xFC tatl\u0131 bir sessizli\u011Fe b\xFCr\xFCnd\xFC\u2026",age57En:"As the little star drifts off peacefully, the whole night sky grows calm and still\u2026"}],hotspots:[{id:"moon_friend",xPct:72,yPct:26,trLabel:"Ay I\u015F\u0131\u011F\u0131",enChunk:"Soft moonlight blanket\u2026",reactionTr:"Ay \u0131\u015F\u0131\u011F\u0131 yumu\u015Fak bir \xF6rt\xFC oldu\u2026",boboPose:"sleepy_yawn"},{id:"cloud_bed",xPct:52,yPct:80,trLabel:"Pofuduk Bulut",enChunk:"Warm cloud bed\u2026",reactionTr:"Bulut yata\u011F\u0131 pofuduk pofuduk kabard\u0131\u2026",boboPose:"sleeping_blanket"},{id:"sky_stars",xPct:45,yPct:18,trLabel:"Y\u0131ld\u0131z Ailesi",enChunk:"Sleep tight, little star\u2026",reactionTr:"Y\u0131ld\u0131zlar sevgiyle g\xF6z k\u0131rpt\u0131\u2026",boboPose:"sleepy_yawn"}],choices:[{id:"soft_blanket",labelTr:"Minik y\u0131ld\u0131za bulut yorgan\u0131 \xF6rtelim",labelEn:"Cover with a cloud blanket",replyTr:"Yumu\u015Fac\u0131k\u2026 Minik y\u0131ld\u0131z hemen uyudu\u2026",replyEn:"So soft\u2026 The little star is fast asleep\u2026",boboPose:"sleeping_blanket"},{id:"calm_wish",labelTr:"Tatl\u0131 r\xFCyalar dileyelim",labelEn:"Wish sweet dreams",replyTr:"Tatl\u0131 r\xFCyalar minik y\u0131ld\u0131z, tatl\u0131 r\xFCyalar sana\u2026",replyEn:"Sweet dreams, little star, sweet dreams to you\u2026",boboPose:"sleeping_blanket"}]},{id:"dream_lantern_pond",category:"bedtime",isBedtime:!0,titleTr:"R\xFCya Feneri G\xF6leti",titleEn:"The Dream Lantern Pond",valueId:"dinginlik",valueTr:"Dinginlik",valueEn:"Serenity",leafColor:"#7FB685",sceneId:"starlight_bedroom",storyRole:"vehicle",preferredWordEn:"boat",heroIntroTr:"Senin boyad\u0131\u011F\u0131n k\xFC\xE7\xFCk tekne r\xFCya \u0131\u015F\u0131\u011F\u0131yla s\xFCz\xFCl\xFCyor\u2026",heroIntroEn:"Your painted little boat floats gently with dreamlight\u2026",audioPrefix:"tale_20_dream_pond",voiceDirection:"dingin, su gibi ak\u0131c\u0131, f\u0131s\u0131lt\u0131l\u0131",pages:[{boboPose:"sleepy_yawn",age34Tr:"Sakin g\xF6lette minik sar\u0131 fenerler y\xFCz\xFCyor\u2026",age34En:"Tiny warm lanterns float on the calm water\u2026",age57Tr:"Gece masal\u0131nda her g\xFCzel an\u0131 k\xFC\xE7\xFCk bir k\xE2\u011F\u0131t fenere d\xF6n\xFC\u015F\xFCr ve durgun g\xF6lette yava\u015F\xE7a s\xFCz\xFCl\xFCr.",age57En:"In the bedtime tale, every happy memory turns into a tiny paper lantern drifting on still water."},{boboPose:"sleepy_yawn",age34Tr:"Bir fener senin boyad\u0131\u011F\u0131n resim i\xE7in parl\u0131yor\u2026",age34En:"One warm lantern shines for your painting\u2026",age57Tr:"Bobo bug\xFCn boyad\u0131\u011F\u0131n renkleri fenerin i\xE7ine koydu; yumu\u015Fak alt\u0131n \u0131\u015F\u0131k yava\u015F\xE7a sal\u0131nd\u0131.",age57En:"Bobo places the colors you painted today inside a lantern, glowing soft and gold."},{boboPose:"sleeping_blanket",age34Tr:"G\xF6let \xE7ok sakin\u2026 \u0130yi geceler, tatl\u0131 uykular\u2026",age34En:"All is still\u2026 Good night, sweet dreams\u2026",age57Tr:"Alt\u0131n \u0131\u015F\u0131klar yava\u015F\xE7a s\xFCz\xFCl\xFCrken Bobo derin bir uykuya dald\u0131. Yar\u0131n yeniden oynayaca\u011F\u0131z\u2026",age57En:"As the golden lights drift gently away, Bobo falls fast asleep. See you tomorrow\u2026"}],hotspots:[{id:"lantern_glow",xPct:17,yPct:56,trLabel:"R\xFCya Feneri",enChunk:"Soft golden dreamlight\u2026",reactionTr:"Alt\u0131n fener huzurla sal\u0131nd\u0131\u2026",boboPose:"sleepy_yawn"},{id:"moon_beam",xPct:50,yPct:32,trLabel:"G\xFCm\xFC\u015F Ay",enChunk:"Quiet silver moon\u2026",reactionTr:"Ay \u0131\u015F\u0131\u011F\u0131 oday\u0131 ninni gibi sard\u0131\u2026",boboPose:"sleeping_blanket"},{id:"star_spark",xPct:80,yPct:26,trLabel:"Gece Y\u0131ld\u0131z\u0131",enChunk:"Sweet dreams tonight\u2026",reactionTr:"Y\u0131ld\u0131z tatl\u0131 r\xFCyalar f\u0131s\u0131ldad\u0131\u2026",boboPose:"sleeping_blanket"}],choices:[{id:"float_lantern",labelTr:"Bug\xFCn\xFCn g\xFCzel an\u0131s\u0131n\u0131 fenere koyal\u0131m",labelEn:"Place today\u2019s joy in the lantern",replyTr:"Fener s\u0131cac\u0131k parlad\u0131 ve huzurla s\xFCz\xFCld\xFC\u2026",replyEn:"The lantern glows warm and floats gently\u2026",boboPose:"sleeping_blanket"},{id:"close_eyes",labelTr:"Bobo ile g\xF6zlerimizi dinlendirelim",labelEn:"Rest our eyes with Bobo",replyTr:"\u0130yi geceler can\u0131m arkada\u015F\u0131m\u2026 M\u0131\u015F\u0131l m\u0131\u015F\u0131l uyu\u2026",replyEn:"Good night, dear friend\u2026 Sleep peacefully\u2026",boboPose:"sleeping_blanket"}]}]),DROP_TALES=[],REQ=["id","titleTr","titleEn","valueId","valueTr","valueEn","sceneId","pages"];function validateTale(t){const err=[];return!t||typeof t!="object"?["masal nesnesi de\u011Fil"]:(REQ.forEach(k=>{(t[k]==null||t[k]==="")&&err.push(`eksik alan: ${k}`)}),t.id&&!/^[a-z0-9_]+$/.test(t.id)&&err.push("id yaln\u0131z k\xFC\xE7\xFCk harf, rakam ve _"),Array.isArray(t.pages)?((t.pages.length<3||t.pages.length>6)&&err.push("3\u20136 sayfa olmal\u0131"),t.pages.forEach((pg,i)=>["age34Tr","age34En","age57Tr","age57En"].forEach(k=>{(!pg||!pg[k])&&err.push(`sayfa ${i+1}: ${k} eksik`)}))):t.pages!=null&&err.push("pages dizi olmal\u0131"),(t.hotspots||[]).forEach((h,i)=>{(!h.id||!(h.xPct>=0&&h.xPct<=100)||!(h.yPct>=0&&h.yPct<=100)||!h.enChunk)&&err.push(`s\u0131cak nokta ${i+1} eksik/yanl\u0131\u015F`)}),(t.choices||[]).length&&(t.choices.length!==2||t.choices.some(c=>!c.id||!c.labelTr||!c.replyEn))&&err.push("2 tam se\xE7enek olmal\u0131"),err)}function registerTales(list){const added=[];return(list||[]).forEach(t=>{validateTale(t).length||PLAYABLE_TALES_20.some(x=>x.id===t.id)||DROP_TALES.some(x=>x.id===t.id)||(DROP_TALES.push(Object.freeze({category:"courage",isBedtime:!1,storyRole:"hero",hotspots:[],choices:[],...t})),added.push(t.id))}),added}function allTales(){return[...PLAYABLE_TALES_20,...DROP_TALES]}function getTaleById(id){return PLAYABLE_TALES_20.find(t=>t.id===id)||DROP_TALES.find(t=>t.id===id)||PLAYABLE_TALES_20[0]}typeof window<"u"&&(window.BDS_PLAYABLE_TALES={TALE_CATEGORIES,PLAYABLE_TALES_20,DROP_TALES,getTaleById,registerTales,validateTale,allTales})})(),(function(){"use strict";const STORY_SCENE_VIEWBOX=Object.freeze({width:800,height:450}),STORY_SCENES=Object.freeze({sunny_meadow:{id:"sunny_meadow",trName:"G\xFCne\u015Fli \xC7ay\u0131r ve Piknik Tepesi",enName:"Sunny Meadow & Picnic Hill",isBedtime:!1,heroSlot:{x:545,y:278,size:150},boboSlot:{x:252,y:292,size:146},buildInnerSvg:uid=>`
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#9BD4F7"/>
          <stop offset="55%" stop-color="#DDF2FF"/>
          <stop offset="100%" stop-color="#FFF7DC"/>
        </linearGradient>
        <radialGradient id="${uid}_sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFF6B8"/>
          <stop offset="65%" stop-color="#F8C957"/>
          <stop offset="100%" stop-color="#F8C957" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${uid}_hill1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#A6CFA2"/>
          <stop offset="100%" stop-color="#7FB685"/>
        </linearGradient>
        <linearGradient id="${uid}_hill2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#8EC48B"/>
          <stop offset="100%" stop-color="#619B6A"/>
        </linearGradient>
        <linearGradient id="${uid}_path" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FBE9C6"/>
          <stop offset="100%" stop-color="#EBD1A3"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <!-- Sun -->
      <circle cx="678" cy="86" r="66" fill="url(#${uid}_sun)"/>
      <circle cx="678" cy="86" r="34" fill="#FFE066" stroke="#3D322C" stroke-width="2.5" stroke-opacity="0.35"/>
      <!-- Soft storybook clouds -->
      <path d="M92 98 C82 98 76 86 84 78 C88 64 108 58 122 68 C134 54 160 58 166 76 C180 78 184 96 170 98 Z" fill="#FFFDF8" opacity="0.92"/>
      <path d="M402 74 C394 74 390 64 396 58 C402 46 420 44 430 52 C442 44 462 50 464 64 C474 66 476 74 466 74 Z" fill="#FFFDF8" opacity="0.86"/>
      <!-- Far rolling hills -->
      <path d="M-10 302 C140 226 300 240 460 284 C590 318 700 246 810 278 L810 460 L-10 460 Z" fill="url(#${uid}_hill1)"/>
      <!-- Near meadow -->
      <path d="M-10 326 C180 286 350 322 520 306 C650 294 740 314 810 300 L810 460 L-10 460 Z" fill="url(#${uid}_hill2)"/>
      <!-- Winding cream picnic path -->
      <path d="M352 456 C378 394 426 364 476 346 C512 332 544 316 558 300 C510 308 456 322 406 344 C344 370 292 408 266 456 Z" fill="url(#${uid}_path)" opacity="0.92"/>
      <!-- Apple tree on left -->
      <path d="M98 338 C102 284 102 246 94 206 L124 206 C118 248 120 292 128 338 Z" fill="#A8744F" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M112 104 C68 104 38 134 46 170 C28 190 42 228 78 230 C96 244 134 244 152 228 C186 226 196 186 174 166 C182 132 152 104 112 104 Z" fill="#7FB685" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="82" cy="166" r="10" fill="#F07468" stroke="#3D322C" stroke-width="2.4"/>
      <circle cx="136" cy="154" r="10" fill="#F07468" stroke="#3D322C" stroke-width="2.4"/>
      <circle cx="114" cy="198" r="10" fill="#F07468" stroke="#3D322C" stroke-width="2.4"/>
      <!-- Picnic blanket -->
      <path d="M294 368 C338 354 416 356 458 370 L432 414 C382 422 326 420 278 408 Z" fill="#FFF9EE" stroke="#3D322C" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M322 362 L308 412 M368 360 L362 417 M414 364 L412 416 M288 386 L446 388" stroke="#F07468" stroke-width="3" stroke-opacity="0.45"/>
      <!-- Wildflowers -->
      <g>
        <circle cx="158" cy="392" r="7" fill="#F8C957" stroke="#3D322C" stroke-width="2"/>
        <circle cx="188" cy="408" r="6" fill="#E77AA4" stroke="#3D322C" stroke-width="2"/>
        <circle cx="654" cy="384" r="7" fill="#FFF9EE" stroke="#3D322C" stroke-width="2"/>
        <circle cx="654" cy="384" r="3" fill="#F8C957"/>
        <circle cx="696" cy="402" r="6.5" fill="#F07468" stroke="#3D322C" stroke-width="2"/>
      </g>
    `},whispering_forest:{id:"whispering_forest",trName:"F\u0131s\u0131ldayan Orman ve Mantar Patikas\u0131",enName:"Whispering Forest & Mushroom Trail",isBedtime:!1,heroSlot:{x:540,y:278,size:148},boboSlot:{x:256,y:294,size:146},buildInnerSvg:uid=>`
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#BBE3CF"/>
          <stop offset="55%" stop-color="#E7F6E5"/>
          <stop offset="100%" stop-color="#FFF7DE"/>
        </linearGradient>
        <linearGradient id="${uid}_floor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#87BA88"/>
          <stop offset="100%" stop-color="#5B8F63"/>
        </linearGradient>
        <radialGradient id="${uid}_glow" cx="50%" cy="38%" r="50%">
          <stop offset="0%" stop-color="#FFF6C4" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#FFF6C4" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <circle cx="400" cy="180" r="220" fill="url(#${uid}_glow)"/>
      <!-- Distant forest silhouettes -->
      <path d="M-10 310 C60 220 130 220 190 296 C250 206 340 212 396 292 C464 202 554 204 614 294 C676 218 746 220 810 302 L810 455 L-10 455 Z" fill="#9BC49C"/>
      <!-- Warm forest clearing -->
      <path d="M-10 318 C170 282 340 314 504 298 C640 284 736 304 810 294 L810 455 L-10 455 Z" fill="url(#${uid}_floor)"/>
      <!-- Curved mossy trail -->
      <path d="M180 454 C244 396 332 362 426 352 C516 342 608 358 670 454 Z" fill="#F2E1BE" opacity="0.86"/>
      <!-- Left storybook oak -->
      <path d="M62 348 C70 264 68 188 54 92 L114 92 C102 186 106 268 118 348 Z" fill="#9A6B47" stroke="#3D322C" stroke-width="3.2"/>
      <ellipse cx="88" cy="236" rx="15" ry="20" fill="#5A3D29" stroke="#3D322C" stroke-width="2.6"/>
      <path d="M-10 116 C38 72 138 66 196 112 C210 154 166 184 114 176 C64 190 4 172 -10 116 Z" fill="#6AA573" stroke="#3D322C" stroke-width="3"/>
      <!-- Right cosy mushroom house -->
      <path d="M652 332 C648 286 658 262 694 262 C730 262 740 286 736 332 Z" fill="#FFF7E5" stroke="#3D322C" stroke-width="3"/>
      <path d="M618 268 C626 212 664 194 694 194 C724 194 762 212 770 268 C734 278 654 278 618 268 Z" fill="#F07468" stroke="#3D322C" stroke-width="3"/>
      <circle cx="662" cy="234" r="10" fill="#FFF9EE"/><circle cx="718" cy="228" r="12" fill="#FFF9EE"/><circle cx="696" cy="252" r="7" fill="#FFF9EE"/>
      <path d="M680 332 L680 296 C680 284 708 284 708 296 L708 332 Z" fill="#B57B4C" stroke="#3D322C" stroke-width="2.6"/>
      <!-- Hanging forest lantern -->
      <path d="M174 162 L174 202" stroke="#3D322C" stroke-width="2.6"/>
      <rect x="162" y="202" width="24" height="30" rx="9" fill="#FFE066" stroke="#3D322C" stroke-width="2.6"/>
      <!-- Little mushrooms -->
      <path d="M148 398 L148 378 M136 380 C138 366 158 366 160 380 Z" fill="#F07468" stroke="#3D322C" stroke-width="2.4"/>
      <path d="M612 406 L612 388 M602 390 C604 378 620 378 622 390 Z" fill="#F59B56" stroke="#3D322C" stroke-width="2.4"/>
    `},starlight_bedroom:{id:"starlight_bedroom",trName:"Y\u0131ld\u0131zl\u0131 Uyku Odas\u0131 ve Ay Penceresi",enName:"Starlight Bedroom & Moon Window",isBedtime:!0,heroSlot:{x:552,y:274,size:146},boboSlot:{x:266,y:292,size:146},buildInnerSvg:uid=>`
      <defs>
        <linearGradient id="${uid}_wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#222C5A"/>
          <stop offset="65%" stop-color="#33407A"/>
          <stop offset="100%" stop-color="#48528C"/>
        </linearGradient>
        <linearGradient id="${uid}_win" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#171E45"/>
          <stop offset="100%" stop-color="#3C4A88"/>
        </linearGradient>
        <radialGradient id="${uid}_lamp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFE699" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#FFE699" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_wall)"/>
      <!-- Wooden floor -->
      <rect x="0" y="348" width="800" height="102" fill="#5A456B"/>
      <line x1="0" y1="348" x2="800" y2="348" stroke="#2D2340" stroke-width="3"/>
      <!-- Arched moon window -->
      <path d="M312 246 L312 114 C312 58 488 58 488 114 L488 246 Z" fill="url(#${uid}_win)" stroke="#F6EBD6" stroke-width="6" stroke-linejoin="round"/>
      <!-- Crescent moon inside window -->
      <path d="M418 100 C392 106 382 134 396 156 C408 176 436 180 452 164 C432 168 414 156 410 138 C406 122 410 110 418 100 Z" fill="#FFF2B2"/>
      <!-- Twinkling stars -->
      <circle cx="348" cy="116" r="3.5" fill="#FFF6C4"/><circle cx="372" cy="182" r="2.6" fill="#FFF6C4"/>
      <circle cx="456" cy="118" r="3" fill="#FFF6C4"/><circle cx="446" cy="204" r="2.5" fill="#FFF6C4"/>
      <line x1="400" y1="70" x2="400" y2="246" stroke="#F6EBD6" stroke-width="4" opacity="0.65"/>
      <line x1="312" y1="168" x2="488" y2="168" stroke="#F6EBD6" stroke-width="4" opacity="0.65"/>
      <!-- Cozy glowing bedside lamp -->
      <circle cx="136" cy="242" r="88" fill="url(#${uid}_lamp)"/>
      <rect x="92" y="294" width="88" height="66" rx="12" fill="#8C5E3C" stroke="#261C33" stroke-width="3"/>
      <path d="M114 260 L158 260 L148 220 L124 220 Z" fill="#F8C957" stroke="#261C33" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M136 260 L136 294" stroke="#261C33" stroke-width="4"/>
      <!-- Soft starry rug -->
      <ellipse cx="412" cy="398" rx="236" ry="34" fill="#6F74B3" stroke="#261C33" stroke-width="2.8"/>
      <ellipse cx="412" cy="398" rx="196" ry="22" fill="#8D8CC4" opacity="0.55"/>
      <!-- Floating lullaby stars -->
      <path d="M642 104 L646 116 L658 120 L646 124 L642 136 L638 124 L626 120 L638 116 Z" fill="#FFE699"/>
      <path d="M196 108 L199 116 L207 119 L199 122 L196 130 L193 122 L185 119 L193 116 Z" fill="#FFE699" opacity="0.85"/>
    `},rainbow_village:{id:"rainbow_village",trName:"G\xF6kku\u015Fa\u011F\u0131 Kasaba Meydan\u0131",enName:"Rainbow Village Square",isBedtime:!1,heroSlot:{x:548,y:280,size:148},boboSlot:{x:256,y:294,size:146},buildInnerSvg:uid=>`
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#A6DAF8"/>
          <stop offset="65%" stop-color="#E7F6FF"/>
          <stop offset="100%" stop-color="#FFF6E2"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <!-- Soft Storybook Rainbow Arc -->
      <path d="M120 306 A280 230 0 0 1 680 306" fill="none" stroke="#F07468" stroke-width="18" stroke-linecap="round" opacity="0.72"/>
      <path d="M138 306 A262 212 0 0 1 662 306" fill="none" stroke="#F8C957" stroke-width="18" stroke-linecap="round" opacity="0.76"/>
      <path d="M156 306 A244 194 0 0 1 644 306" fill="none" stroke="#7FB685" stroke-width="18" stroke-linecap="round" opacity="0.76"/>
      <path d="M174 306 A226 176 0 0 1 626 306" fill="none" stroke="#68B5E8" stroke-width="18" stroke-linecap="round" opacity="0.76"/>
      <!-- Village hill -->
      <path d="M-10 318 C200 280 580 280 810 318 L810 456 L-10 456 Z" fill="#8CC18A"/>
      <!-- Cobblestone square -->
      <ellipse cx="400" cy="390" rx="285" ry="52" fill="#F7E7C8" stroke="#3D322C" stroke-width="2.6" stroke-opacity="0.35"/>
      <!-- Left Art Cottage -->
      <rect x="64" y="218" width="124" height="104" rx="14" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <path d="M48 228 L126 164 L204 228 Z" fill="#F07468" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>
      <rect x="108" y="266" width="36" height="56" rx="16" fill="#A8744F" stroke="#3D322C" stroke-width="2.6"/>
      <circle cx="126" cy="206" r="12" fill="#F8C957" stroke="#3D322C" stroke-width="2.4"/>
      <!-- Right Paint Wall / Story Arch -->
      <rect x="614" y="224" width="124" height="98" rx="14" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <path d="M600 232 L676 172 L752 232 Z" fill="#68B5E8" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>
      <rect x="646" y="254" width="60" height="44" rx="8" fill="#FFF2B2" stroke="#3D322C" stroke-width="2.4"/>
      <!-- Festive bunting flags -->
      <path d="M188 220 Q400 258 614 224" fill="none" stroke="#3D322C" stroke-width="2.2"/>
      <path d="M250 232 L266 254 L280 235 Z" fill="#F07468"/><path d="M340 241 L354 264 L370 242 Z" fill="#F8C957"/>
      <path d="M434 242 L448 264 L464 241 Z" fill="#7FB685"/><path d="M524 235 L538 256 L554 232 Z" fill="#A68CE0"/>
    `},ocean_cove:{id:"ocean_cove",trName:"Sakin Deniz Koyu ve Deniz Feneri",enName:"Calm Ocean Cove & Lighthouse",isBedtime:!1,heroSlot:{x:540,y:288,size:148},boboSlot:{x:244,y:298,size:144},buildInnerSvg:uid=>`
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#8BCBF0"/>
          <stop offset="65%" stop-color="#D7F1FF"/>
          <stop offset="100%" stop-color="#FFF5D8"/>
        </linearGradient>
        <linearGradient id="${uid}_sea" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#68B5E8"/>
          <stop offset="100%" stop-color="#3F8CC4"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <!-- Warm sun -->
      <circle cx="152" cy="94" r="36" fill="#FFE066"/>
      <!-- Ocean horizon -->
      <rect x="0" y="256" width="800" height="194" fill="url(#${uid}_sea)"/>
      <!-- Soft sea ripples -->
      <path d="M60 296 Q110 284 160 296 T260 296 M430 318 Q480 306 530 318 T630 318 M280 364 Q330 352 380 364 T480 364" fill="none" stroke="#FFF9EE" stroke-width="3.5" stroke-linecap="round" opacity="0.55"/>
      <!-- Sandy shore on left -->
      <path d="M-10 342 C110 316 244 334 344 398 C380 422 396 440 412 456 L-10 456 Z" fill="#F6DCAA" stroke="#3D322C" stroke-width="2.6" stroke-opacity="0.35"/>
      <!-- Rocky island & striped lighthouse on right -->
      <path d="M618 282 C644 252 736 250 778 282 Z" fill="#90B78C" stroke="#3D322C" stroke-width="2.8"/>
      <path d="M674 262 L684 134 L716 134 L726 262 Z" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <path d="M681 174 L719 174 L721 200 L679 200 Z" fill="#F07468"/>
      <path d="M676 226 L724 226 L726 250 L674 250 Z" fill="#F07468"/>
      <rect x="682" y="106" width="36" height="28" rx="6" fill="#FFE066" stroke="#3D322C" stroke-width="2.8"/>
      <path d="M676 108 L700 84 L724 108 Z" fill="#F07468" stroke="#3D322C" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Little sea star on sand -->
      <path d="M126 392 L132 404 L146 406 L136 414 L138 426 L126 420 L114 426 L116 414 L106 406 L120 404 Z" fill="#F59B56" stroke="#3D322C" stroke-width="2.2" stroke-linejoin="round"/>
    `},cloud_observatory:{id:"cloud_observatory",trName:"Bulutlar\u0131n \xDCst\xFCndeki G\xF6zlemevi",enName:"Cloudtop Star Observatory",isBedtime:!0,heroSlot:{x:542,y:244,size:150},boboSlot:{x:256,y:266,size:146},buildInnerSvg:uid=>`
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#28356E"/>
          <stop offset="58%" stop-color="#5A63A6"/>
          <stop offset="100%" stop-color="#E7A895"/>
        </linearGradient>
        <linearGradient id="${uid}_cloud" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFDF8"/>
          <stop offset="100%" stop-color="#EADFF5"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <!-- Twinkling stars & constellations -->
      <circle cx="110" cy="78" r="3.4" fill="#FFF6C4"/><circle cx="220" cy="54" r="2.8" fill="#FFF6C4"/>
      <circle cx="364" cy="84" r="3.6" fill="#FFF6C4"/><circle cx="496" cy="58" r="2.6" fill="#FFF6C4"/>
      <circle cx="662" cy="86" r="3.8" fill="#FFF6C4"/><circle cx="728" cy="136" r="2.8" fill="#FFF6C4"/>
      <path d="M582 78 C554 86 544 114 558 136 C570 156 598 160 614 144 C594 148 576 136 572 118 C568 102 572 90 582 78 Z" fill="#FFE89E"/>
      <!-- Soft pastel cloud floor -->
      <path d="M-20 356 C18 302 98 294 152 328 C196 276 292 276 340 322 C396 272 500 274 554 324 C612 284 708 286 764 334 C792 328 812 342 820 364 L820 460 L-20 460 Z" fill="url(#${uid}_cloud)" stroke="#3D322C" stroke-width="2.6" stroke-opacity="0.22"/>
      <!-- Small brass telescope on left cloud -->
      <path d="M126 364 L144 318 L162 364" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M116 306 L176 282 L184 300 L124 322 Z" fill="#F8C957" stroke="#3D322C" stroke-width="2.8" stroke-linejoin="round"/>
    `}});function getStoryScene(sceneId){return STORY_SCENES[sceneId]||STORY_SCENES.sunny_meadow}function renderStorySceneSvg(sceneId,{uid="scene",creation=null,boboSvgDataUrl=null}={}){const scene=getStoryScene(sceneId),{x:hx,y:hy,size:hs}=scene.heroSlot,{x:bx,y:by,size:bs}=scene.boboSlot,heroInner=creation&&creation.svgDataUrl?`<image href="${creation.svgDataUrl}" x="${-hs/2}" y="${-hs/2}" width="${hs}" height="${hs}" data-creation-id="${creation.id||""}"/>`:"",boboInner=boboSvgDataUrl?`<image href="${boboSvgDataUrl}" x="${-bs/2}" y="${-bs/2}" width="${bs}" height="${bs}"/>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" data-story-scene="${scene.id}" role="img" aria-label="${scene.trName}">
    ${scene.buildInnerSvg(uid)}
    <g data-story-bobo-slot transform="translate(${bx}, ${by})">${boboInner}</g>
    <g data-story-hero-slot transform="translate(${hx}, ${hy})">${heroInner}</g>
  </svg>`}typeof window<"u"&&(window.BDS_STORY_SCENES={STORY_SCENE_VIEWBOX,STORY_SCENES,getStoryScene,renderStorySceneSvg})})(),(function(){"use strict";const{allTales,getTaleById}=window.BDS_PLAYABLE_TALES,{pickStoryCreation}=window.BDS_MAGIC_LOOP;function getRecommendedTales({sunPhase="high",timePart="day",bedtimeOnly=!1}={}){if(bedtimeOnly)return allTales().filter(t=>t.isBedtime);const preferBedtime=sunPhase==="set"||sunPhase==="done"||timePart==="evening",ALL=allTales();if(!preferBedtime)return[...ALL];const bedtime=ALL.filter(t=>t.isBedtime),daytime=ALL.filter(t=>!t.isBedtime);return[...bedtime,...daytime]}function getAgeText(page,age=5){if(!page)return{tr:"",en:"",boboPose:"idle_wave"};const isMini=age<=4;return{tr:isMini?page.age34Tr:page.age57Tr,en:isMini?page.age34En:page.age57En,boboPose:page.boboPose||"idle_wave"}}function getAgeHotspots(tale,age=5){const list=tale?.hotspots||[];return age<=4?list.slice(0,2):list}function resolveStoryHero(tale,paintedCreations=[]){const creation=pickStoryCreation(paintedCreations,{wordEn:tale?.preferredWordEn,storyRole:tale?.storyRole});if(!creation)return{creation:null,introTr:null,introEn:null};const mainColorEn=creation.dominantColors?.[0]||"colorful";return{creation,introTr:`Bak! Senin boyad\u0131\u011F\u0131n ${creation.wordTr} bu masala geldi!`,introEn:`Look! Your ${mainColorEn} ${creation.wordEn} joined the story!`}}function createStorySession(taleId,{age=5,paintedCreations=[]}={}){const tale=getTaleById(taleId),hero=resolveStoryHero(tale,paintedCreations),page=tale.pages[0],text=getAgeText(page,age);return{taleId:tale.id,tale,age,pageIndex:0,totalPages:tale.pages.length,heroCreation:hero.creation,heroIntroTr:hero.introTr,heroIntroEn:hero.introEn,boboPose:text.boboPose,discoveredHotspots:[],selectedChoiceId:null,reactionTr:hero.introTr,reactionEn:hero.introEn,completed:!1,kindnessLeaf:null}}function tapHotspot(session,hotspotId){const hs=(session.tale.hotspots||[]).find(h=>h.id===hotspotId);if(!hs)return session;const discovered=session.discoveredHotspots.includes(hotspotId)?session.discoveredHotspots:[...session.discoveredHotspots,hotspotId];return{...session,discoveredHotspots:discovered,boboPose:hs.boboPose||session.boboPose,reactionTr:hs.reactionTr,reactionEn:hs.enChunk}}function chooseBranch(session,choiceId){const ch=(session.tale.choices||[]).find(c=>c.id===choiceId);return ch?{...session,selectedChoiceId:ch.id,boboPose:ch.boboPose||"proud_clap",reactionTr:ch.replyTr,reactionEn:ch.replyEn}:session}function advancePage(session){const nextIndex=session.pageIndex+1;if(nextIndex<session.totalPages){const page=session.tale.pages[nextIndex],text=getAgeText(page,session.age);return{...session,pageIndex:nextIndex,boboPose:text.boboPose,reactionTr:null,reactionEn:null}}return{...session,completed:!0,boboPose:session.tale.isBedtime?"sleeping_blanket":"celebrate_dance",kindnessLeaf:{taleId:session.tale.id,valueId:session.tale.valueId,valueTr:session.tale.valueTr,valueEn:session.tale.valueEn,leafColor:session.tale.leafColor,earnedAt:Date.now(),messageTr:`\u0130yilik A\u011Fac\u0131nda yeni bir "${session.tale.valueTr}" yapra\u011F\u0131 a\xE7t\u0131!`,messageEn:`A new ${session.tale.valueEn} leaf bloomed on your Kindness Tree!`}}}typeof window<"u"&&(window.BDS_STORY_ENGINE={getRecommendedTales,getAgeText,getAgeHotspots,resolveStoryHero,createStorySession,tapHotspot,chooseBranch,advancePage})})(),(function(){"use strict";const EMOTION_COMPASS=Object.freeze([{id:"mutlu",trName:"Mutlu",enName:"Happy",colorHex:"#F8C957",boboPose:"happy_jump",toolId:"celebrate",boboTr:"Ne harika! Mutlulu\u011Funu resme ya da dansa d\xF6kebilirsin!",boboEn:"I am happy! Let us paint or dance!"},{id:"uzgun",trName:"\xDCzg\xFCn",enName:"Sad",colorHex:"#68B5E8",boboPose:"gentle_help",toolId:"breath_balloon",boboTr:"\xDCzg\xFCn hissetmek \xE7ok normal. Birlikte sakin bir nefes balonu \u015Fi\u015Firelim mi?",boboEn:"It is okay to feel sad. Let us breathe together."},{id:"kizgin",trName:"K\u0131zg\u0131n",enName:"Angry",colorHex:"#F07468",boboPose:"gentle_help",toolId:"scribble_rainbow",boboTr:"\u0130\xE7inde bir f\u0131rt\u0131na var gibi! \xD6nce ka\u011F\u0131d\u0131 \xF6zg\xFCrce karala, sonra g\xF6kku\u015Fa\u011F\u0131na \xE7evirelim!",boboEn:"Let the storm out, then sweep it into a rainbow!"},{id:"korkmus",trName:"Korkmu\u015F",enName:"Scared",colorHex:"#A68CE0",boboPose:"gentle_help",toolId:"breath_balloon",boboTr:"Ben yan\u0131nday\u0131m ve g\xFCvendesin. Yava\u015F\xE7a nefes alal\u0131m, kalbimiz sakinle\u015Fsin.",boboEn:"You are safe with me. Breathe in slowly\u2026"},{id:"heyecanli",trName:"\xC7ok Heyecanl\u0131",enName:"Excited",colorHex:"#F59B56",boboPose:"surprised",toolId:"breath_balloon",boboTr:"Kalbimiz p\u0131r p\u0131r ediyor! \xDC\xE7 yumu\u015Fak nefesle enerjimizi dengeleyelim.",boboEn:"So much energy! Let us take slow balloon breaths."}]),BREATH_BALLOON_CONFIG=Object.freeze({inhaleSeconds:4,exhaleSeconds:4,cyclesByAge:{mini:2,big:3},triggers:["uzgun","korkmus","heyecanli"],cues:{idleTr:"Balona bas\u0131l\u0131 tut ve yava\u015F\xE7a nefes al\u2026",idleEn:"Hold the balloon and breathe in slowly\u2026",inhaleTr:"Derin nefes al\u2026 Balon kocaman \u015Fi\u015Fiyor\u2026",inhaleEn:"Breathe in slowly\u2026 1, 2, 3, 4\u2026",exhaleTr:"\u015Eimdi yava\u015F\xE7a b\u0131rak\u2026 Balon g\xF6ky\xFCz\xFCne s\xFCz\xFCl\xFCyor\u2026",exhaleEn:"Breathe out gently\u2026 Let it float\u2026",doneTr:"Harika! Kalbin yumu\u015Fac\u0131k sakinle\u015Fti. Bobo sana kocaman sar\u0131l\u0131yor!",doneEn:"Wonderful! I feel calm now! Big bear hug!"}}),SCRIBBLE_RAINBOW_CONFIG=Object.freeze({triggers:["kizgin"],stormColors:["#F07468","#D9574B","#F59B56","#3D322C"],rainbowColors:["#F07468","#F59B56","#F8C957","#7FB685","#68B5E8","#A68CE0"],promptTr:"\xD6fkeni k\xE2\u011F\u0131da \xF6zg\xFCrce karala; haz\u0131r olunca Sihirli S\xFCp\xFCrgeye dokun!",promptEn:"Scribble freely, then tap the magic broom!",broomActionTr:"Sihirli S\xFCp\xFCrge (G\xF6kku\u015Fa\u011F\u0131na \xC7evir)",broomActionEn:"Turn scribbles into a rainbow!",afterSweepTr:"F\u0131rt\u0131na ge\xE7ti, g\xF6kku\u015Fa\u011F\u0131 a\xE7t\u0131! Kalbin art\u0131k daha hafif.",afterSweepEn:"The storm has passed \u2014 look, a calm rainbow!"});function createBreathSession(age=5){const totalCycles=age<=4?BREATH_BALLOON_CONFIG.cyclesByAge.mini:BREATH_BALLOON_CONFIG.cyclesByAge.big;return{age,completedCycles:0,totalCycles,isDone:!1,boboPose:"gentle_help"}}function advanceBreathCycle(session){const next=Math.min(session.totalCycles,session.completedCycles+1),isDone=next>=session.totalCycles;return{...session,completedCycles:next,isDone,boboPose:isDone?"proud_clap":"gentle_help"}}function renderBreathBalloonSvg({scale=.72,holding=!1,uid="balloon"}={}){const clamped=Math.max(.55,Math.min(1.22,scale)),label=holding?"Nefes Al\u2026":"Yava\u015F\xE7a B\u0131rak";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 280" role="img" aria-label="Bobo Nefes Balonu">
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
  </svg>`}function sweepCanvasToRainbow(canvasEl){if(!canvasEl)return!1;const ctx=canvasEl.getContext("2d");if(!ctx)return!1;const w=canvasEl.width,h=canvasEl.height;ctx.clearRect(0,0,w,h),ctx.fillStyle="#FFF9EE",ctx.fillRect(0,0,w,h);const baseRadius=Math.min(w*.42,h*.82);SCRIBBLE_RAINBOW_CONFIG.rainbowColors.forEach((col,i)=>{ctx.beginPath(),ctx.strokeStyle=col,ctx.lineWidth=Math.max(12,Math.round(h*.068)),ctx.lineCap="round",ctx.arc(w/2,h+16,Math.max(24,baseRadius-i*(h*.072)),Math.PI*1.08,Math.PI*1.92),ctx.stroke()});const drawCloud=(cx,cy)=>{ctx.fillStyle="#FFFFFF",ctx.strokeStyle="#3D322C",ctx.lineWidth=2.5,ctx.beginPath(),ctx.arc(cx-22,cy,18,0,Math.PI*2),ctx.arc(cx,cy-10,22,0,Math.PI*2),ctx.arc(cx+22,cy,18,0,Math.PI*2),ctx.fill()};return drawCloud(w*.2,h-18),drawCloud(w*.8,h-18),!0}typeof window<"u"&&(window.BDS_EMOTION_REGULATION={EMOTION_COMPASS,BREATH_BALLOON_CONFIG,SCRIBBLE_RAINBOW_CONFIG,createBreathSession,advanceBreathCycle,renderBreathBalloonSvg,sweepCanvasToRainbow})})(),(function(){"use strict";const BEDTIME_RITUAL_STEPS=Object.freeze([{id:"pajamas",stepNo:1,actionTr:"Y\u0131ld\u0131zl\u0131 pijamas\u0131n\u0131 ve uyku \u015Fapkas\u0131n\u0131 giydir",actionEn:"Put on starry pajamas",boboSaysTr:"Mmm, y\u0131ld\u0131zl\u0131 pijamam ve \u015Fapkam \xE7ok yumu\u015Fac\u0131k\u2026",boboSaysEn:"My starry pajamas are so soft\u2026",svgTargetId:"ritual-pajama-layer"},{id:"blanket",stepNo:2,actionTr:"Y\u0131ld\u0131zl\u0131 yorgan\u0131n\u0131 \xFCst\xFCne \xF6rt",actionEn:"Tuck in the starry blanket",boboSaysTr:"S\u0131cac\u0131k oldu\u2026 Te\u015Fekk\xFCr ederim can\u0131m arkada\u015F\u0131m\u2026",boboSaysEn:"So warm and cozy\u2026 Thank you, friend\u2026",svgTargetId:"ritual-blanket-layer"},{id:"dim_lamp",stepNo:3,actionTr:"Gece lambas\u0131n\u0131 k\u0131s ve iyi geceler de",actionEn:"Dim the lamp and say good night",boboSaysTr:"\u0130yi geceler\u2026 Yar\u0131n yeni renklerle g\xF6r\xFC\u015F\xFCr\xFCz\u2026",boboSaysEn:"Good night! See you tomorrow!",svgTargetId:"ritual-lamp-glow"}]),BEDTIME_CLOSING_COPY=Object.freeze({introTr:"Oyun g\xFCne\u015Fi uyudu! \u015Eimdi 3 ad\u0131mda Bobo\u2019yu m\u0131\u015F\u0131l m\u0131\u015F\u0131l uyutal\u0131m.",introEn:"The play sun is sleeping! Let us tuck Bobo into bed.",doneTr:"Bobo m\u0131\u015F\u0131l m\u0131\u015F\u0131l uyudu! Harika oynad\u0131n, yar\u0131n yeni renklerle g\xF6r\xFC\u015F\xFCr\xFCz.",doneEn:"Bobo is fast asleep! Good night, see you tomorrow!"});function createBedtimeRitualSession(){return{completedStepIds:[],isAllAsleep:!1,lastMessageTr:BEDTIME_CLOSING_COPY.introTr,lastMessageEn:BEDTIME_CLOSING_COPY.introEn}}function completeRitualStep(session,stepId){const step=BEDTIME_RITUAL_STEPS.find(s=>s.id===stepId);if(!step)return session;const nextIds=session.completedStepIds.includes(stepId)?session.completedStepIds:[...session.completedStepIds,stepId],isAllAsleep=nextIds.length>=BEDTIME_RITUAL_STEPS.length;return{completedStepIds:nextIds,isAllAsleep,lastMessageTr:isAllAsleep?BEDTIME_CLOSING_COPY.doneTr:step.boboSaysTr,lastMessageEn:isAllAsleep?BEDTIME_CLOSING_COPY.doneEn:step.boboSaysEn}}function applyRitualToSvg(svgRoot,session){if(!svgRoot)return;const has=id=>session.completedStepIds.includes(id),setOp=(id,val)=>{const el=svgRoot.querySelector(`#${id}`);el&&el.setAttribute("opacity",String(val))};setOp("ritual-pajama-layer",has("pajamas")?1:0),setOp("ritual-blanket-layer",has("blanket")?1:.22),setOp("ritual-lamp-glow",has("dim_lamp")?.24:1),setOp("ritual-stars-layer",has("dim_lamp")?1:.55),setOp("ritual-night-veil",has("dim_lamp")?.28:0),setOp("ritual-eyes-awake",session.isAllAsleep?0:1),setOp("ritual-eyes-asleep",session.isAllAsleep?1:0),setOp("ritual-zzz-layer",session.isAllAsleep?1:0)}typeof window<"u"&&(window.BDS_BEDTIME_RITUAL={BEDTIME_RITUAL_STEPS,BEDTIME_CLOSING_COPY,createBedtimeRitualSession,completeRitualStep,applyRitualToSvg})})(),(function(){"use strict";const DINNER_CARDS_30=Object.freeze([{day:1,valueId:"paylasma",valueTr:"Payla\u015Fma",valueEn:"Sharing",wordEn:"apple",wordTr:"elma",tableQuestionTr:"Bug\xFCn sevdi\u011Fin bir \u015Feyi biriyle payla\u015Fsan ne se\xE7erdin?",oneMinGameTr:'Masadaki meyveyi "Let us share!" diyerek b\xF6l\xFC\u015F\xFCn.',chunkEn:"Let us share!",parentTipTr:"Payla\u015Fman\u0131n zorunlu de\u011Fil keyifli bir se\xE7im oldu\u011Funu hissettirin."},{day:2,valueId:"yardimseverlik",valueTr:"Yard\u0131mseverlik",valueEn:"Helping",wordEn:"help",wordTr:"yard\u0131m",tableQuestionTr:"Bug\xFCn kime k\xFC\xE7\xFCk bir yard\u0131m eli uzatt\u0131n ya da uzatmak isterdin?",oneMinGameTr:'Masadan bir ka\u015F\u0131\u011F\u0131 uzat\u0131rken "I can help!" deyin.',chunkEn:"I can help!",parentTipTr:"\xC7ocu\u011Fun k\xFC\xE7\xFCk katk\u0131lar\u0131n\u0131 fark edip somut\xE7a \xF6v\xFCn."},{day:3,valueId:"nezaket",valueTr:"Nezaket",valueEn:"Kindness",wordEn:"please",wordTr:"l\xFCtfen",tableQuestionTr:"Sence \u201CL\xFCtfen\u201D ve \u201CTe\u015Fekk\xFCr ederim\u201D deyince insanlar\u0131n kalbi nas\u0131l hisseder?",oneMinGameTr:'Su isterken g\xFCl\xFCmseyerek "Water, please!" deneyin.',chunkEn:"Please and thank you!",parentTipTr:"G\xFCn i\xE7inde \xE7ocu\u011Fa s\u0131k s\u0131k te\u015Fekk\xFCr ederek model olun."},{day:4,valueId:"empati",valueTr:"Empati",valueEn:"Empathy",wordEn:"hug",wordTr:"sar\u0131lma",tableQuestionTr:"Bir arkada\u015F\u0131n oyunca\u011F\u0131n\u0131 kaybetse onu rahatlatmak i\xE7in ne yapard\u0131n?",oneMinGameTr:"10 saniyelik kocaman bir aile ay\u0131 sar\u0131lmas\u0131 yap\u0131n.",chunkEn:"Are you okay?",parentTipTr:"\xD6nce duyguyu adland\u0131rmak empati kas\u0131n\u0131 g\xFC\xE7lendirir."},{day:5,valueId:"sabir",valueTr:"Sab\u0131r",valueEn:"Patience",wordEn:"seed",wordTr:"tohum",tableQuestionTr:"Beklemek zorunda kald\u0131\u011F\u0131nda vaktin daha keyifli ge\xE7mesi i\xE7in ne d\xFC\u015F\xFCn\xFCrs\xFCn?",oneMinGameTr:"Birlikte 5\u2019e kadar yava\u015F\xE7a say\u0131p derin nefes al\u0131n.",chunkEn:"Wait and grow!",parentTipTr:"Bekleme anlar\u0131n\u0131 k\xFC\xE7\xFCk hayal oyunlar\u0131na \xE7evirin."},{day:6,valueId:"cesaret",valueTr:"Cesaret",valueEn:"Courage",wordEn:"brave",wordTr:"cesur",tableQuestionTr:"\u0130lk kez denedi\u011Finde biraz heyecanland\u0131\u011F\u0131n ama ba\u015Fard\u0131\u011F\u0131n ne var?",oneMinGameTr:'S\xFCper kahraman duru\u015Fu yap\u0131p "I am brave!" deyin.',chunkEn:"I can try!",parentTipTr:"Korkusuzlu\u011Fu de\u011Fil, korkuya ra\u011Fmen denemeyi \xF6v\xFCn."},{day:7,valueId:"durustluk",valueTr:"D\xFCr\xFCstl\xFCk",valueEn:"Honesty",wordEn:"truth",wordTr:"do\u011Fru",tableQuestionTr:"Yanl\u0131\u015Fl\u0131kla bir \u015Fey d\xF6k\xFCld\xFC\u011F\xFCnde do\u011Fruyu s\xF6ylemek neden g\xFCzeldir?",oneMinGameTr:"\u201CHata yapt\u0131m ama d\xFCzeltebilirim\u201D c\xFCmlesini g\xFCl\xFCmseyerek tekrarlay\u0131n.",chunkEn:"I tell the truth!",parentTipTr:"Do\u011Fruyu s\xF6yledi\u011Finde k\u0131zmak yerine d\xFCr\xFCstl\xFC\u011F\xFCn\xFC takdir edin."},{day:8,valueId:"sorumluluk",valueTr:"Sorumluluk",valueEn:"Responsibility",wordEn:"tidy",wordTr:"d\xFCzenli",tableQuestionTr:"Evde yaln\u0131zca senin s\xFCper g\xFCc\xFCn olan k\xFC\xE7\xFCk g\xF6rev hangisi olsun?",oneMinGameTr:'Yemek sonras\u0131 2 taba\u011F\u0131 mutfa\u011Fa "Time to tidy!" diyerek ta\u015F\u0131y\u0131n.',chunkEn:"Time to tidy up!",parentTipTr:"Ya\u015F\u0131na uygun tek bir net g\xF6rev \xF6zg\xFCven kazand\u0131r\u0131r."},{day:9,valueId:"doga_sevgisi",valueTr:"Do\u011Fa Sevgisi",valueEn:"Nature",wordEn:"tree",wordTr:"a\u011Fa\xE7",tableQuestionTr:"Bir a\u011Fa\xE7 ya da \xE7i\xE7ek konu\u015Fabilse bug\xFCn bize ne s\xF6ylerdi?",oneMinGameTr:"Pencereden d\u0131\u015Far\u0131 bak\u0131p 3 do\u011Fal \u015Fey say\u0131n (tree, cloud, bird).",chunkEn:"Love our trees!",parentTipTr:"Evdeki bir bitkiyi sulama sorumlulu\u011Funu birlikte payla\u015F\u0131n."},{day:10,valueId:"saygi",valueTr:"Farkl\u0131l\u0131klara Sayg\u0131",valueEn:"Respect",wordEn:"rainbow",wordTr:"g\xF6kku\u015Fa\u011F\u0131",tableQuestionTr:"Herkesin en sevdi\u011Fi renk farkl\u0131! Masam\u0131zda hangi renkler var?",oneMinGameTr:'Herkes en sevdi\u011Fi rengi \u0130ngilizce s\xF6ylesin ("I like green!").',chunkEn:"We are all special!",parentTipTr:"Farkl\u0131 tercihleri zenginlik olarak kutlay\u0131n."},{day:11,valueId:"is_birligi",valueTr:"\u0130\u015F Birli\u011Fi",valueEn:"Teamwork",wordEn:"team",wordTr:"tak\u0131m",tableQuestionTr:"Tek ba\u015F\u0131na zor olan ama birlikte yap\u0131nca kolayla\u015Fan ne var?",oneMinGameTr:"\u0130ki ki\u015Fi el ele tutu\u015Fup pe\xE7eteleri birlikte masaya dizin.",chunkEn:"We are a great team!",parentTipTr:"\u201CSen yapt\u0131n\u201D kadar \u201CBirlikte ba\u015Fard\u0131k\u201D dilini kullan\u0131n."},{day:12,valueId:"sukran",valueTr:"\u015E\xFCkran",valueEn:"Gratitude",wordEn:"thank you",wordTr:"te\u015Fekk\xFCr",tableQuestionTr:"Bug\xFCn seni en \xE7ok g\xFCl\xFCmseten k\xFC\xE7\xFCk an hangisiydi?",oneMinGameTr:'S\u0131rayla bug\xFCnden 1 g\xFCzel \u015Fey s\xF6yleyip "Thank you, today!" deyin.',chunkEn:"Thank you for today!",parentTipTr:"Ak\u015Fam \u015F\xFCkran rutini uykuya ge\xE7i\u015Fi belirgin bi\xE7imde yumu\u015Fat\u0131r."},{day:13,valueId:"sevgi",valueTr:"Sevgi",valueEn:"Love",wordEn:"heart",wordTr:"kalp",tableQuestionTr:"Sevgini s\xF6zs\xFCz olarak nas\u0131l g\xF6sterebilirsin?",oneMinGameTr:"Parmaklarla havada kalp \xE7izip birbirinize g\xF6nderin.",chunkEn:"I love you!",parentTipTr:"Ko\u015Fulsuz sevgiyi oyun ve temasla s\u0131k s\u0131k hat\u0131rlat\u0131n."},{day:14,valueId:"merak",valueTr:"Merak ve Ke\u015Fif",valueEn:"Curiosity",wordEn:"star",wordTr:"y\u0131ld\u0131z",tableQuestionTr:"Bug\xFCn akl\u0131na gelen en ilgin\xE7 \u201CNeden?\u201D sorusu neydi?",oneMinGameTr:"Masadaki bir nesneye b\xFCy\xFCte\xE7 gibi bak\u0131p 3 \xF6zelli\u011Fini bulun.",chunkEn:"Look and wonder!",parentTipTr:"Cevab\u0131 bilmedi\u011Finizde \u201CBirlikte ara\u015Ft\u0131ral\u0131m\u201D demek merak\u0131 besler."},{day:15,valueId:"azim",valueTr:"Azim",valueEn:"Perseverance",wordEn:"try",wordTr:"denemek",tableQuestionTr:"Bir kule y\u0131k\u0131ld\u0131\u011F\u0131nda tekrar yapmak i\xE7in Bobo sana ne f\u0131s\u0131ldard\u0131?",oneMinGameTr:'3 barda\u011F\u0131 \xFCst \xFCste koyup "Try again!" diyerek g\xFCl\xFCn.',chunkEn:"Try, try again!",parentTipTr:"Sonu\xE7tan \xE7ok g\xF6sterilen \xE7abay\u0131 g\xF6r\xFCn\xFCr k\u0131l\u0131n."},{day:16,valueId:"hayvan_sevgisi",valueTr:"Hayvan Sevgisi",valueEn:"Animal Care",wordEn:"cat",wordTr:"kedi",tableQuestionTr:"Bug\xFCn boyad\u0131\u011F\u0131n bir hayvan ger\xE7ek olsa ona nas\u0131l bakard\u0131n?",oneMinGameTr:"En sevdi\u011Finiz hayvan\u0131n sesini ve \u0130ngilizcesini tahmin edin.",chunkEn:"Be gentle with animals!",parentTipTr:"Canl\u0131lara kar\u015F\u0131 \u015Fefkat g\xFCnl\xFCk empatiyi do\u011Frudan art\u0131r\u0131r."},{day:17,valueId:"comertlik",valueTr:"C\xF6mertlik",valueEn:"Generosity",wordEn:"gift",wordTr:"hediye",tableQuestionTr:"Para harcamadan birine verebilece\u011Fin en g\xFCzel hediye nedir? (Resim, \u015Fark\u0131, sar\u0131lma\u2026)",oneMinGameTr:"Birbirinize hayali bir hediye paketi uzat\u0131p i\xE7inde ne oldu\u011Funu tahmin edin.",chunkEn:"A gift from my heart!",parentTipTr:"\xC7izilen bir resmin hediye edilmesi c\xF6mertli\u011Fi somutla\u015Ft\u0131r\u0131r."},{day:18,valueId:"oz_denetim",valueTr:"Sakinle\u015Fme",valueEn:"Self-Calm",wordEn:"breathe",wordTr:"nefes",tableQuestionTr:"\u0130\xE7in k\u0131zg\u0131n ya da \xE7ok h\u0131zl\u0131 hissetti\u011Finde nefes balonu nas\u0131l yard\u0131mc\u0131 olur?",oneMinGameTr:'\xC7orba so\u011Futur gibi 3 kez yava\u015F\xE7a \xFCfleyin ("Breathe out\u2026").',chunkEn:"I feel calm now!",parentTipTr:"Sakinle\u015Fme tekni\u011Fini kriz an\u0131nda de\u011Fil sakin anlarda prova edin."},{day:19,valueId:"adalet",valueTr:"Adalet",valueEn:"Fairness",wordEn:"turn",wordTr:"s\u0131ra",tableQuestionTr:"Bir oyunda herkesin mutlu olmas\u0131 i\xE7in s\u0131rayla oynamak neden \xF6nemlidir?",oneMinGameTr:"\u201CYour turn / My turn\u201D diyerek 4 tur el \xE7\u0131rpma ritmi yap\u0131n.",chunkEn:"Your turn, my turn!",parentTipTr:"S\u0131ra beklerken k\xFC\xE7\xFCk bir zamanlay\u0131c\u0131 veya \u015Fark\u0131 kullan\u0131n."},{day:20,valueId:"temizlik",valueTr:"Sa\u011Fl\u0131k ve Temizlik",valueEn:"Clean Hands",wordEn:"water",wordTr:"su",tableQuestionTr:"Ellerimizi y\u0131karken k\xF6p\xFCklerin \u015Fark\u0131s\u0131 nas\u0131l olurdu?",oneMinGameTr:"Muslu\u011Fu bo\u015Fa ak\u0131tmadan 20 saniyelik mini el y\u0131kama \u015Fark\u0131s\u0131 uydurun.",chunkEn:"Wash, wash, clean hands!",parentTipTr:"\xD6z bak\u0131m rutinlerini oyunla\u015Ft\u0131rmak direnci azalt\u0131r."},{day:21,valueId:"dostluk",valueTr:"Dostluk",valueEn:"Friendship",wordEn:"friend",wordTr:"arkada\u015F",tableQuestionTr:"\u0130yi bir arkada\u015F nas\u0131l davran\u0131r, sence en \xF6nemli \xF6zelli\u011Fi nedir?",oneMinGameTr:"\u201CHello, my friend!\u201D diyerek komik bir selamla\u015Fma icat edin.",chunkEn:"Hello, my friend!",parentTipTr:"Arkada\u015Fl\u0131k \xE7at\u0131\u015Fmalar\u0131nda \xE7\xF6z\xFCm se\xE7eneklerini birlikte canland\u0131r\u0131n."},{day:22,valueId:"aile_bagi",valueTr:"Aile Ba\u011F\u0131",valueEn:"Family",wordEn:"family",wordTr:"aile",tableQuestionTr:"Ailemizle birlikte yapmay\u0131 en \xE7ok sevdi\u011Fin aktivite hangisi?",oneMinGameTr:"Masadaki herkes bir ki\u015Finin sevdi\u011Fi bir \xF6zelli\u011Fini s\xF6ylesin.",chunkEn:"I love my family!",parentTipTr:"G\xFCnde 15 dakikal\u0131k telefonsuz oyun ba\u011Flanmay\u0131 derinle\u015Ftirir."},{day:23,valueId:"tasarruf",valueTr:"Su ve Kaynak Koruma",valueEn:"Saving Nature",wordEn:"drop",wordTr:"damla",tableQuestionTr:"Evde \u0131\u015F\u0131klar\u0131 ve suyu korumak i\xE7in hangi gizli g\xF6revi \xFCstlenebiliriz?",oneMinGameTr:'Odadan \xE7\u0131karken \u0131\u015F\u0131\u011F\u0131 kapatan ki\u015Fiye "Nature hero!" alk\u0131\u015F\u0131 yap\u0131n.',chunkEn:"Save every drop!",parentTipTr:"\xC7ocuklar \u201Cdo\u011Fa koruyucusu\u201D rol\xFCn\xFC b\xFCy\xFCk bir gururla sahiplenir."},{day:24,valueId:"dinleme",valueTr:"\u0130yi Dinleme",valueEn:"Listening",wordEn:"listen",wordTr:"dinle",tableQuestionTr:"\u015Eu an g\xF6zlerimizi kapatsak odada hangi 3 sesi duyar\u0131z?",oneMinGameTr:"15 saniye sessiz kal\u0131p duydu\u011Funuz t\xFCm sesleri say\u0131n.",chunkEn:"Listen closely!",parentTipTr:"Aktif dinleme oyunu dikkat s\xFCresini do\u011Fal bi\xE7imde uzat\u0131r."},{day:25,valueId:"hayal_gucu",valueTr:"Hayal G\xFCc\xFC",valueEn:"Imagination",wordEn:"rocket",wordTr:"roket",tableQuestionTr:"Yar\u0131n bir roketle istedi\u011Fin renkli bir gezegene u\xE7san orada neler olurdu?",oneMinGameTr:"3 c\xFCmlelik ortak bir aile masal\u0131 uydurun (herkes 1 c\xFCmle ekler).",chunkEn:"Let us imagine!",parentTipTr:"A\xE7\u0131k u\xE7lu sorular yarat\u0131c\u0131 dil geli\u015Fimini h\u0131zland\u0131r\u0131r."},{day:26,valueId:"neseli_olma",valueTr:"Ne\u015Fe ve Mizah",valueEn:"Joy",wordEn:"smile",wordTr:"g\xFCl\xFCmseme",tableQuestionTr:"Bug\xFCn seni en \xE7ok g\xFCld\xFCren komik \u015Fey neydi?",oneMinGameTr:"En komik \u015Fa\u015Fk\u0131n y\xFCz\xFC yap\u0131p birbirinizi g\xFCld\xFCrmeye \xE7al\u0131\u015F\u0131n.",chunkEn:"Big happy smile!",parentTipTr:"Birlikte g\xFClmek g\xFCn\xFCn stresini an\u0131nda da\u011F\u0131t\u0131r."},{day:27,valueId:"guven",valueTr:"G\xFCven",valueEn:"Trust",wordEn:"safe",wordTr:"g\xFCvende",tableQuestionTr:"Kendini en huzurlu ve g\xFCvende hissetti\u011Fin yer neresi?",oneMinGameTr:"Ellerinizi kalbinizin \xFCst\xFCne koyup 3 kez sakin nefes al\u0131n.",chunkEn:"I feel safe and loved!",parentTipTr:"Tutarl\u0131 ak\u015Fam rutinleri \xE7ocu\u011Fa derin bir g\xFCven hissi verir."},{day:28,valueId:"oz_saygi",valueTr:"Kendini Sevme",valueEn:"Self-Love",wordEn:"proud",wordTr:"gururlu",tableQuestionTr:"Bu hafta kendi ba\u015F\u0131na yapt\u0131\u011F\u0131n ve gurur duydu\u011Fun bir \u015Fey s\xF6yle!",oneMinGameTr:'Kendi omuzlar\u0131n\u0131za hafif\xE7e dokunup "I am proud of me!" deyin.',chunkEn:"I am proud of me!",parentTipTr:"\xC7ocu\u011Fun kendi eme\u011Fini takdir etmesine f\u0131rsat tan\u0131y\u0131n."},{day:29,valueId:"misafirperverlik",valueTr:"Ho\u015F Geldin Demek",valueEn:"Welcoming",wordEn:"welcome",wordTr:"ho\u015F geldin",tableQuestionTr:"Oyununa yeni bir arkada\u015F kat\u0131lmak istese onu nas\u0131l davet edersin?",oneMinGameTr:'G\xFCl\xFCmseyerek "Come and play with me!" provas\u0131 yap\u0131n.',chunkEn:"Come and play!",parentTipTr:"Sosyal c\xFCmleleri evde oyunla prova etmek parkta i\u015Fi kolayla\u015Ft\u0131r\u0131r."},{day:30,valueId:"huzur",valueTr:"Huzur ve Uyku",valueEn:"Peace",wordEn:"moon",wordTr:"ay",tableQuestionTr:"Bu gece r\xFCyanda Bobo ve boyad\u0131\u011F\u0131n dostlar\u0131nla nereye gitmek istersin?",oneMinGameTr:'Pencereden g\xF6ky\xFCz\xFCne bak\u0131p "Good night, moon!" diye f\u0131s\u0131lday\u0131n.',chunkEn:"Good night, sweet dreams!",parentTipTr:'Uyku \xF6ncesi ekran\u0131 "Bobo\u2019yu Uyut" rit\xFCeliyle kapat\u0131n.'}]);function getTodayDinnerCard(date=new Date){const idx=(date.getDate()-1)%DINNER_CARDS_30.length;return DINNER_CARDS_30[idx]}function filterDinnerCards(query=""){const q=String(query||"").trim().toLocaleLowerCase("tr");return q?DINNER_CARDS_30.filter(c=>c.valueTr.toLocaleLowerCase("tr").includes(q)||c.valueEn.toLowerCase().includes(q)||c.wordEn.toLowerCase().includes(q)||c.wordTr.toLocaleLowerCase("tr").includes(q)||c.tableQuestionTr.toLocaleLowerCase("tr").includes(q)):[...DINNER_CARDS_30]}typeof window<"u"&&(window.BDS_DINNER_CARDS={DINNER_CARDS_30,getTodayDinnerCard,filterDinnerCards})})(),(function(){"use strict";const COPLAY_GAMES=Object.freeze([{id:"color_detective",titleTr:"Evde Renk Dedektifi",titleEn:"Home Color Detective",duration:"5 dk",ageRange:"3\u20137 ya\u015F",howToPlayTr:["Ebeveyn bir \u0130ngilizce renk ve k\xFC\xE7\xFCk ipucu s\xF6yler (\u201CFind something blue!\u201D).","\xC7ocuk odada o renkte g\xFCvenli bir e\u015Fya bulup dokunur ve \u0130ngilizcesini tekrar eder.","Son turda roller de\u011Fi\u015Fir: \xC7ocuk dedektif \u015Fefi olur, ebeveyn arar!"],samplePrompts:[{en:"Find something yellow!",tr:"Sar\u0131 bir \u015Fey bul!"},{en:"Touch something soft and blue!",tr:"Yumu\u015Fak ve mavi bir \u015Feye dokun!"},{en:"Bring something round and green!",tr:"Yuvarlak ve ye\u015Fil bir \u015Fey g\xF6ster!"}]},{id:"story_bag",titleTr:"Bobo\u2019nun Canl\u0131 Hik\xE2ye \xC7antas\u0131",titleEn:"Bobo\u2019s Living Story Bag",duration:"6 dk",ageRange:"4\u20137 ya\u015F",howToPlayTr:["\xC7ocu\u011Fun Paket 2\u2019de boyad\u0131\u011F\u0131 2 eseri se\xE7in (\xF6rne\u011Fin mor fil ve sar\u0131 denizalt\u0131).","Ebeveyn ilk c\xFCmleyi kurar (\u201CBir g\xFCn mor fil g\xF6lete gitti\u2026\u201D), \xE7ocuk devam\u0131n\u0131 getirir.","Her turda bir \u0130ngilizce kelime veya kal\u0131p (\u201CLet us share!\u201D, \u201CSplash!\u201D) masala eklenir."],samplePrompts:[{en:"A purple elephant meets a yellow boat!",tr:"Mor fil sar\u0131 tekneyle tan\u0131\u015F\u0131r!"},{en:"What happens next?",tr:"Sence sonra ne oldu?"},{en:"Let us help our friend!",tr:"Arkada\u015F\u0131m\u0131za yard\u0131m edelim!"}]},{id:"emotion_mirror",titleTr:"Ayna Duygu Oyunu",titleEn:"Emotion Mirror Game",duration:"4 dk",ageRange:"3\u20136 ya\u015F",howToPlayTr:["Kar\u015F\u0131l\u0131kl\u0131 oturun. Ebeveyn bir duyguyu y\xFCz ifadesiyle canland\u0131r\u0131r (mutlu, \u015Fa\u015Fk\u0131n, uykulu, cesur).","\xC7ocuk aynadaki gibi taklit eder ve duygunun ad\u0131n\u0131 hem T\xFCrk\xE7e hem \u0130ngilizce s\xF6yler.","Biti\u015Fte \u201CBobo ile 3 Nefes Balonu\u201D yaparak oyunu sakinle\u015Ftirerek kapat\u0131n."],samplePrompts:[{en:"I feel happy!",tr:"Mutlu hissediyorum!"},{en:"I am surprised!",tr:"\xC7ok \u015Fa\u015F\u0131rd\u0131m!"},{en:"I feel calm now!",tr:"\u015Eimdi sakinim!"}]}]);function loadImageSafe(src){return new Promise(resolve=>{if(!src||typeof Image>"u"){resolve(null);return}const img=new Image;img.onload=()=>resolve(img),img.onerror=()=>resolve(null),img.src=src})}function drawRoundedRect(ctx,x,y,w,h,r){ctx.beginPath(),ctx.moveTo(x+r,y),ctx.lineTo(x+w-r,y),ctx.quadraticCurveTo(x+w,y,x+w,y+r),ctx.lineTo(x+w,y+h-r),ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h),ctx.lineTo(x+r,y+h),ctx.quadraticCurveTo(x,y+h,x,y+h-r),ctx.lineTo(x,y+r),ctx.quadraticCurveTo(x,y,x+r,y),ctx.closePath()}async function renderWeeklyKeepsakeCanvas({childName="Minik Sanat\xE7\u0131",creations=[],dinnerCard={valueTr:"Payla\u015Fma",tableQuestionTr:"Bug\xFCn sevdi\u011Fin bir \u015Feyi biriyle payla\u015Fsan ne se\xE7erdin?",chunkEn:"Let us share!"},completedTalesCount=3,leavesCount=5}={}){if(typeof document>"u")return null;const cv=document.createElement("canvas");cv.width=1080,cv.height=720;const ctx=cv.getContext("2d");if(!ctx)return null;ctx.fillStyle="#FFF9EE",ctx.fillRect(0,0,1080,720),ctx.strokeStyle="#3D322C",ctx.lineWidth=6,drawRoundedRect(ctx,26,26,1028,668,28),ctx.stroke(),ctx.strokeStyle="#E8DAC2",ctx.lineWidth=2,drawRoundedRect(ctx,40,40,1e3,640,22),ctx.stroke(),ctx.fillStyle="#24305E",ctx.font="700 36px Outfit, sans-serif",ctx.fillText("Boya Duy S\xF6yle \xB7 Haftal\u0131k Hat\u0131ra Kart\u0131",70,104),ctx.fillStyle="#6B5B53",ctx.font='500 20px "Plus Jakarta Sans", sans-serif',ctx.fillText(`${childName} \xB7 ${completedTalesCount} etkile\u015Fimli masal \xB7 ${leavesCount} \u0130yilik A\u011Fac\u0131 yapra\u011F\u0131`,70,138);const showcase=creations.slice(0,3),loadedImgs=await Promise.all(showcase.map(c=>loadImageSafe(c.svgDataUrl)));for(let i=0;i<3;i++){const bx=70+i*320,by=170;ctx.fillStyle="#FFFFFF",drawRoundedRect(ctx,bx,by,296,236,20),ctx.fill(),ctx.strokeStyle="#E8DAC2",ctx.lineWidth=3,ctx.stroke();const item=showcase[i],img=loadedImgs[i];if(item&&img){ctx.drawImage(img,bx+58,by+14,180,180),ctx.fillStyle="#24305E",ctx.font='600 18px "Plus Jakarta Sans", sans-serif';const label=`${item.wordTr} \xB7 ${item.wordEn}`;ctx.textAlign="center",ctx.fillText(label,bx+148,by+216),ctx.textAlign="left"}else ctx.fillStyle="#94A3B8",ctx.font='500 16px "Plus Jakarta Sans", sans-serif',ctx.textAlign="center",ctx.fillText("Yeni boyama eseri burada",bx+148,by+124),ctx.textAlign="left"}ctx.fillStyle="#FEF3C7",drawRoundedRect(ctx,70,430,940,96,18),ctx.fill(),ctx.fillStyle="#24305E",ctx.font='700 20px "Plus Jakarta Sans", sans-serif',ctx.fillText("Bu Haftan\u0131n \u0130ngilizce Kal\u0131plar\u0131",96,466);const chunks=[dinnerCard.chunkEn,"I feel calm now!","Good night, Bobo!",...showcase.map(c=>`${c.dominantColors?.[0]||"colorful"} ${c.wordEn}`)].filter(Boolean).slice(0,6).join("   \xB7   ");return ctx.fillStyle="#57463E",ctx.font='500 19px "Plus Jakarta Sans", sans-serif',ctx.fillText(chunks,96,502),ctx.fillStyle="#ECFDF5",drawRoundedRect(ctx,70,544,940,96,18),ctx.fill(),ctx.fillStyle="#065F46",ctx.font='700 20px "Plus Jakarta Sans", sans-serif',ctx.fillText(`Ak\u015Fam Sofras\u0131 Sohbeti \xB7 De\u011Fer: ${dinnerCard.valueTr}`,96,580),ctx.fillStyle="#1E293B",ctx.font='500 18px "Plus Jakarta Sans", sans-serif',ctx.fillText(`\u201C${dinnerCard.tableQuestionTr}\u201D`,96,614),ctx.fillStyle="#64748B",ctx.font='500 14px "Plus Jakarta Sans", sans-serif',ctx.fillText("Reklams\u0131z \xB7 %100 cihazda g\xFCvenle \xFCretildi \xB7 Boya Duy S\xF6yle",70,668),cv.toDataURL("image/png")}typeof window<"u"&&(window.BDS_COPLAY_KEEPSAKE={COPLAY_GAMES,renderWeeklyKeepsakeCanvas})})(),window.BDS_SCENES={town:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 720" width="1600" height="720" role="img" aria-label="Bobo'nun Ya\u015Fayan Kasabas\u0131 Haritas\u0131">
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
</svg>`,terrarium:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500" role="img" aria-label="Benim Canl\u0131 Teraryumum Sahnesi">
  <defs>
    <linearGradient id="terSky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color: var(--bds-sky-top, #C2E6FF)"/>
      <stop offset="60%" style="stop-color: var(--bds-sky-mid, #EAF7FF)"/>
      <stop offset="100%" style="stop-color: var(--bds-sky-bottom, #FFF9EE)"/>
    </linearGradient>
    <radialGradient id="terSun" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF7C2"/>
      <stop offset="55%" stop-color="#F8C957" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#F8C957" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="terHillFar" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color: var(--bds-hill-far, #B8D9B5)"/>
      <stop offset="100%" stop-color="#8AB98D"/>
    </linearGradient>
    <linearGradient id="terHillNear" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color: var(--bds-hill-near, #88C08E)"/>
      <stop offset="100%" stop-color="#5E9967"/>
    </linearGradient>
    <linearGradient id="terPond" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#A4DCF9"/>
      <stop offset="55%" stop-color="#68B5E8"/>
      <stop offset="100%" stop-color="#4893C8"/>
    </linearGradient>
    <linearGradient id="terPath" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F7E8CC"/>
      <stop offset="50%" stop-color="#FFF7E5"/>
      <stop offset="100%" stop-color="#F0DBB6"/>
    </linearGradient>
    <linearGradient id="terCoral" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F79386"/>
      <stop offset="100%" stop-color="#DF5F53"/>
    </linearGradient>
    <linearGradient id="terWood" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#DFAA74"/>
      <stop offset="100%" stop-color="#A8713E"/>
    </linearGradient>
  </defs>

  <!-- 1. G\xD6KY\xDCZ\xDC B\xD6LGES\u0130 (Sky Zone) -->
  <rect width="800" height="500" fill="url(#terSky)"/>
  <circle cx="116" cy="84" r="68" fill="url(#terSun)"/>
  <circle cx="116" cy="84" r="28" fill="#F8C957" stroke="#3D322C" stroke-width="2.6"/>

  <!-- Yumu\u015Fak bulutlar -->
  <path d="M224 88 C224 72 244 64 258 72 C268 56 298 56 308 72 C324 68 340 78 338 92 C336 104 324 108 310 108 L244 108 C230 108 224 100 224 88 Z"
        fill="#FFFDF7" stroke="#3D322C" stroke-width="2" stroke-opacity="0.24"/>
  <path d="M482 76 C482 62 498 54 512 62 C522 48 548 48 558 62 C572 58 584 68 582 80 C580 90 568 94 556 94 L498 94 C488 94 482 86 482 76 Z"
        fill="#FFFDF7" stroke="#3D322C" stroke-width="2" stroke-opacity="0.24"/>

  <!-- Sa\u011F \xFCstten sarkan a\u011Fa\xE7 dal\u0131 (R\xFCzgar \xC7an\u0131 tutucusu) -->
  <path d="M800 38 C744 48 706 64 654 74 C644 76 646 88 660 88 C706 86 752 74 800 66 Z"
        fill="url(#terWood)" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>
  <path d="M724 58 C714 34 744 24 756 44 C762 54 744 64 724 58 Z" fill="#7FB685" stroke="#3D322C" stroke-width="2.4"/>
  <path d="M674 68 C662 48 688 38 700 54 C706 64 690 72 674 68 Z" fill="#9CD197" stroke="#3D322C" stroke-width="2.4"/>

  <!-- 2. \xC7AYIR & PAT\u0130KA B\xD6LGES\u0130 (Meadow & Path Zone) -->
  <path d="M0 248 C156 196 310 218 462 238 C608 258 706 206 800 224 L800 500 L0 500 Z"
        fill="url(#terHillFar)"/>
  <path d="M0 296 C180 264 352 292 522 276 C654 264 736 278 800 270 L800 500 L0 500 Z"
        fill="url(#terHillNear)"/>

  <!-- K\u0131vr\u0131ml\u0131 bah\xE7e patikas\u0131 -->
  <path d="M62 390 C166 362 244 374 328 346 C408 320 472 308 552 320"
        fill="none" stroke="url(#terPath)" stroke-width="34" stroke-linecap="round"/>
  <g fill="#E6D2B2" opacity="0.85">
    <ellipse cx="144" cy="374" rx="9" ry="5"/>
    <ellipse cx="222" cy="368" rx="10" ry="5"/>
    <ellipse cx="308" cy="350" rx="9" ry="5"/>
    <ellipse cx="426" cy="322" rx="10" ry="5"/>
  </g>

  <!-- 3. S\u0130H\u0130RL\u0130 G\xD6LET B\xD6LGES\u0130 (Magic Pond Zone) -->
  <path d="M402 418 C402 368 492 350 584 362 C674 374 714 422 666 458 C616 492 468 486 422 454 C408 444 402 432 402 418 Z"
        fill="url(#terPond)" stroke="#3D322C" stroke-width="3.2"/>
  <path d="M456 410 Q482 402 508 410 M576 446 Q604 438 632 446" fill="none" stroke="#FFF9EE" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
  <!-- Nil\xFCfer yapraklar\u0131 -->
  <ellipse cx="458" cy="442" rx="22" ry="11" fill="#7FB685" stroke="#3D322C" stroke-width="2.4"/>
  <ellipse cx="642" cy="396" rx="18" ry="9" fill="#7FB685" stroke="#3D322C" stroke-width="2.4"/>

  <!-- Sihirli Sulama Kab\u0131 ile a\xE7acak \xE7i\xE7ekler (#terrarium-bloom-layer) -->
  <g id="terrarium-bloom-layer">
    <g transform="translate(152 444)">
      <path d="M0 16 L0 0" stroke="#589361" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="-6" cy="-2" r="5" fill="#F07468"/><circle cx="6" cy="-2" r="5" fill="#F07468"/>
      <circle cx="0" cy="-8" r="5" fill="#F07468"/><circle cx="0" cy="4" r="5" fill="#F07468"/>
      <circle cx="0" cy="-2" r="4" fill="#F8C957"/>
    </g>
    <g transform="translate(264 452)">
      <path d="M0 16 L0 0" stroke="#589361" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="-6" cy="-2" r="5" fill="#FFF9EE"/><circle cx="6" cy="-2" r="5" fill="#FFF9EE"/>
      <circle cx="0" cy="-8" r="5" fill="#FFF9EE"/><circle cx="0" cy="4" r="5" fill="#FFF9EE"/>
      <circle cx="0" cy="-2" r="4" fill="#F8C957"/>
    </g>
    <g transform="translate(724 446)">
      <path d="M0 16 L0 0" stroke="#589361" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="-6" cy="-2" r="5" fill="#A68CE0"/><circle cx="6" cy="-2" r="5" fill="#A68CE0"/>
      <circle cx="0" cy="-8" r="5" fill="#A68CE0"/><circle cx="0" cy="4" r="5" fill="#A68CE0"/>
      <circle cx="0" cy="-2" r="4" fill="#F8C957"/>
    </g>
  </g>

  <!-- 4. BOYALI ESERLER\u0130N YA\u015EADI\u011EI KATMAN -->
  <g id="terrarium-creatures-layer" data-magic-loop="paintedCreations"></g>

  <!-- ========================================================= -->
  <!-- BAKIM \xD6\u011EES\u0130 1: S\u0130H\u0130RL\u0130 SULAMA KABI (#care-watering-can)   -->
  <!-- ========================================================= -->
  <g id="care-watering-can" data-care-item="watering_can" cursor="pointer" transform="translate(46 376)">
    <ellipse cx="44" cy="64" rx="34" ry="8" fill="#3D322C" opacity="0.16"/>
    <!-- Kulp -->
    <path d="M18 24 C-4 24 -2 54 20 52" fill="none" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round"/>
    <!-- G\xF6vde -->
    <path d="M18 20 L66 20 L62 60 C50 64 34 64 22 60 Z" fill="#68B5E8" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
    <!-- A\u011F\u0131zl\u0131k -->
    <path d="M64 46 L94 22 L98 28 L66 54 Z" fill="#68B5E8" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="98" cy="24" rx="7" ry="10" transform="rotate(-32 98 24)" fill="#F8C957" stroke="#3D322C" stroke-width="2.6"/>
    <!-- Y\u0131ld\u0131z detay\u0131 -->
    <path d="M42 32 L44 38 L50 39 L45 43 L46 49 L42 45 L38 49 L39 43 L34 39 L40 38 Z" fill="#FFF7C2"/>
  </g>

  <!-- ========================================================= -->
  <!-- BAKIM \xD6\u011EES\u0130 2: MEYVE SEPET\u0130 (#care-fruit-basket)          -->
  <!-- ========================================================= -->
  <g id="care-fruit-basket" data-care-item="fruit_basket" cursor="pointer" transform="translate(298 392)">
    <ellipse cx="46" cy="62" rx="40" ry="9" fill="#3D322C" opacity="0.16"/>
    <!-- Sepet sap\u0131 -->
    <path d="M18 32 C22 2 70 2 74 32" fill="none" stroke="#8C5E3C" stroke-width="5" stroke-linecap="round"/>
    <!-- Meyveler -->
    <circle cx="32" cy="28" r="12" fill="url(#terCoral)" stroke="#3D322C" stroke-width="2.6"/>
    <circle cx="52" cy="24" r="12" fill="#F8C957" stroke="#3D322C" stroke-width="2.6"/>
    <circle cx="64" cy="30" r="10" fill="#7FB685" stroke="#3D322C" stroke-width="2.6"/>
    <!-- \xD6rg\xFC sepet -->
    <path d="M12 32 L80 32 L72 60 C56 64 36 64 20 60 Z" fill="url(#terWood)" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M16 44 L76 44 M20 54 L72 54" stroke="#3D322C" stroke-width="2.2" opacity="0.45"/>
  </g>

  <!-- ========================================================= -->
  <!-- BAKIM \xD6\u011EES\u0130 3: R\xDCZGAR \xC7ANI (#care-wind-chime)             -->
  <!-- ========================================================= -->
  <g id="care-wind-chime" data-care-item="wind_chime" cursor="pointer" transform="translate(662 72)">
    <!-- Asma ipi ve ah\u015Fap ba\u015Fl\u0131k -->
    <path d="M34 0 L34 18" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
    <path d="M8 22 C24 12 44 12 60 22 C44 28 24 28 8 22 Z" fill="url(#terWood)" stroke="#3D322C" stroke-width="2.8"/>
    <!-- Renkli \xE7an borular\u0131 -->
    <rect x="14" y="28" width="8" height="36" rx="4" fill="#F07468" stroke="#3D322C" stroke-width="2.2"/>
    <rect x="26" y="28" width="8" height="46" rx="4" fill="#F8C957" stroke="#3D322C" stroke-width="2.2"/>
    <rect x="38" y="28" width="8" height="42" rx="4" fill="#68B5E8" stroke="#3D322C" stroke-width="2.2"/>
    <rect x="50" y="28" width="8" height="34" rx="4" fill="#A68CE0" stroke="#3D322C" stroke-width="2.2"/>
    <!-- Alt y\u0131ld\u0131z sarka\xE7 -->
    <path d="M34 74 L34 86" stroke="#3D322C" stroke-width="2.2"/>
    <path d="M34 84 L36.5 91 L44 92 L38 96.5 L39.5 104 L34 99.5 L28.5 104 L30 96.5 L24 92 L31.5 91 Z"
          fill="#FFE066" stroke="#3D322C" stroke-width="2.2"/>
  </g>
</svg>`,bedtime:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" role="img" aria-label="Bobo'yu Uyut \u2014 A\u011Flatmayan Ekran Kapan\u0131\u015F\u0131 Sahnesi">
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

  <!-- Bobo sitting/resting in bed -->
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

  <!-- Starry Quilt Blanket (Step 2 pulls blanket smoothly up over Bobo) -->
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
</svg>`};
