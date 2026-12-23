// gec.js — Sprint 10: açılışı hafifletir. İlk ekranın çizilmesi için gerekmeyen ekran modülleri (Keşif, Kukla, Atölyeler, Kahramanım, Tema,
// Verilerim, ebeveyn araçları, Studio kit bağlantıları, Sprint 12 oyunları) ilk ekran görününce, sırası korunarak arka planda yüklenir.
// Modüller yüklenince yalnız onların ekledikleri gösterim kancaları o anki ekran için bir kez çalıştırılır (ana ekran kartları belirir).
// Çevrimdışı önbellekte (sw.js) hepsi duruyor; ağ olmasa da yüklenir. Kullanım: BDS_GEC.ready.then(...) (ör. sokak tabelası ekran açmadan önce bekler).
(function(){
  const L=['temalar.js','tema.js','tanima.js','kahraman.js','kesif.js','kesif-ekran.js','kukla.js','atolye7.js','atolye8.js','verilerim.js','kayit.js','kitler.js','meydan.js'];
  let ok,ready=new Promise(r=>ok=r),started=false;
  function load(){if(started)return ready;started=true;const n0=typeof SHOW_HOOKS!=='undefined'?SHOW_HOOKS.length:0;let left=L.length;
    const fin=()=>{if(--left)return;try{const cur=typeof scr!=='undefined'?scr:null;if(cur&&typeof SHOW_HOOKS!=='undefined')SHOW_HOOKS.slice(n0).forEach(h=>{try{h(cur)}catch(e){}});
        if(window.BDS_RAF)BDS_RAF.arrange()}catch(e){}ok()};
    for(const f of L){const s=document.createElement('script');s.src=f;s.async=false;s.onload=fin;s.onerror=fin;document.head.appendChild(s)}return ready}
  // ilk ekran (giriş ya da çocuk ekranı) çizildikten sonra başla
  (function wait(){const on=document.querySelector('.scr.on');if(on&&on.getBoundingClientRect().height>100){requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(load,30)));return}
    if(document.readyState==='complete'&&performance.now()>8000)return load();requestAnimationFrame(wait)})();
  // Sprint 10 · öneri B: Hafif mod (ebeveyn ayarı; süs animasyonları, geçişler ve gölgeler kapanır, oyunlar aynen kalır). Açılışta hemen uygulanır.
  const hf=()=>{try{return localStorage.getItem('bds_hafif')==='1'}catch(e){return false}};document.documentElement.classList.toggle('hafif',hf());
  // telefon yavaş mı? ilk ekrandan sonra 1 saniye kare süresi ölçülür; ortanca kare 50 ms'yi aşarsa ebeveyne Hafif mod önerilir (kendiliğinden açılmaz)
  ready.then(()=>setTimeout(()=>{if(hf())return;const T=[];let last=performance.now(),n=0;const f=t=>{T.push(t-last);last=t;if(++n<40)requestAnimationFrame(f);else{T.sort((a,b)=>a-b);const med=T[T.length>>1];
    try{localStorage.setItem('bds_yavas',med>50?'1':'0')}catch(e){}}};requestAnimationFrame(f)},1500));
  window.BDS_GEC={L,load,ready,hafif:on=>{try{localStorage.setItem('bds_hafif',on?'1':'0')}catch(e){}document.documentElement.classList.toggle('hafif',!!on)}};
})();
