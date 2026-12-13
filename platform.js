// Çalışma ortamı: tarayıcı/PWA mı, mağaza uygulaması (Capacitor/WebView) mı?
// Native pakette config.js'e window.BDS_NATIVE = true yazılabilir; Capacitor varsa kendiliğinden anlaşılır.
// Native ortamda PWA'ya özel parçalar (telefona yükle bandı, "Ana Ekrana Ekle" talimatı, service worker güncellemesi) gizlenir:
// kurulum ve güncellemeyi mağaza yönetir.
(function(){
  'use strict';
  function isNativeApp(){
    try{
      if(window.BDS_NATIVE===true)return true;
      const C=window.Capacitor;
      if(C&&(typeof C.isNativePlatform==='function'?C.isNativePlatform():(C.getPlatform&&C.getPlatform()!=='web')))return true;
    }catch(e){}
    return false}
  window.isNativeApp=isNativeApp;
  const mark=()=>document.documentElement.classList.toggle('native',isNativeApp());
  mark();document.addEventListener('DOMContentLoaded',mark);
})();
