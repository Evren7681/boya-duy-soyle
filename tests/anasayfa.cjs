// Uygulama artık "Yolculuk" ekranıyla açılıyor. Ana sayfadaki (Boya sekmesi) öğelere dokunan
// eski testler için: o öğeye bakmadan önce Yolculuk açıksa Boya sekmesine geç.
const HOME=/^#(toSet|toParent|kidSw|hwCard|boboNew|pathCard|toGames|buddy|starN|forYou|quest|toTalk|toVoice|toHunt|toDuel|picQ|groups|grid|tabs|meAv|meName|ageBar|ageWorld)\b/;
module.exports=p=>{const go=async s=>{if(typeof s==='string'&&HOME.test(s))await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))})};
  for(const m of ['click','isVisible','textContent','getAttribute']){const f=p[m].bind(p);p[m]=async(s,...a)=>{await go(s);return f(s,...a)}}
  return p};
