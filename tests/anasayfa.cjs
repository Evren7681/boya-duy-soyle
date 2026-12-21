// Uygulama .72'den beri "Canlı Masal Ana Ekranı" (#hub) ile, önceden "Yolculuk" (harita) ekranıyla açılıyordu. Eski testler için:
// Boya sekmesindeki öğeye bakmadan önce harita ya da ana ekran açıksa Boya sekmesine; haritadaki öğeye bakmadan önce ana ekran açıksa
// haritaya geç (çocuğun "Kasaba" portalına dokunması gibi).
const HOME=/^#(toSet|toParent|kidSw|hwCard|boboNew|pathCard|toGames|buddy|starN|forYou|quest|toTalk|toVoice|toHunt|toDuel|picQ|groups|grid|tabs|meAv|meName|ageBar|ageWorld|ageShelf)\b/;
const MAP=/^#(jr[A-Z]\w*|wMap|journey)\b/;
// .77: ebeveyn ayarları katlanır; testin dokunduğu öğe kapalı bir bölümdeyse önce o bölümün başlığına dokunulur (ebeveynin yapacağı gibi)
const SGOPEN=s=>{try{const e=document.querySelector(s),b=e&&e.closest('.sg-body.kapali');if(b&&b.previousElementSibling)b.previousElementSibling.click()}catch(x){}};
module.exports=p=>{const go=async s=>{if(typeof s!=='string')return;await p.evaluate(SGOPEN,s).catch(()=>{});
    if(HOME.test(s))await p.evaluate(()=>{if(document.querySelector('#journey.on,#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});
    else if(MAP.test(s))await p.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))})};
  for(const m of ['click','isVisible','textContent','getAttribute','$','$eval','waitForSelector']){const f=p[m].bind(p);p[m]=async(s,...a)=>{await go(s);return f(s,...a)}}
  return p};
