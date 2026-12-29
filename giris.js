// giris.js — Sprint 6: giriş sihirbazına rehber balonu (Umi / Babi yönlendirir). Görsel S1 rehber pozu (studio-kasaba.js); DOM'u yalnız süsler, akışa dokunmaz.
(function(){const A=window.BDS_APP;if(!A||!A.hooks||!A.hooks.wz)return;
  function masc(){const b=document.querySelector('#wzBody .wz-hi');if(!b||b.querySelector('.wz-masc'))return;const K=window.BDS_KASABA,s=K&&K.guide&&(K.guide.umi_wave||K.guide.babi_wave);
    /* Flow 3D: resim yüklenmezse çizim kalır (.f3k, kabuk.js) */const im='<img class="f3k" src="src/assets-pack/flow-3d-v1/karakterler/umi.webp" alt="" decoding="async">';
    if(s)b.insertAdjacentHTML('afterbegin',`<span class="wz-masc" aria-hidden="true">${String(s).replace(/^<svg /,'<svg aria-hidden="true" ')}${im}</span>`)}
  A.hooks.wz.push(masc);try{masc()}catch(e){}})();
