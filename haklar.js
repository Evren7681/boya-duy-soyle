// Haklar ve özellik bayrakları (Haklar): ücretlendirme ve deneysel özellikler için tek kapı. Şimdilik her şey KAPALI.
// Kurallar (CLAUDE.md "Ürün yönü"):
//  - Çocuk ekranında fiyat, satın alma düğmesi, kilit simgesi ya da "premium" sözü hiçbir zaman yer almaz.
//  - Kilitli içerik çocuğa "kilitli" diye gösterilmez; listelerden sessizce çıkar (gorur()). Oyunun ortasında ödeme duvarı yok.
//  - Satın alma ve abonelik yalnız ebeveyn kapısı arkasında, mağaza üzerinden; burası yalnız sonucu (hakkı) bilir.
// Bayraklar koddaki varsayılandan gelir; test ya da geliştirme için sayfa yüklenmeden önce window.BDS_FLAGS={ad:true} yazılabilir.
(function(){
  'use strict';
  const G=typeof window!=='undefined'?window:self;
  const VARSAYILAN={ucret:false};            // ucret: premium içerik ayrımı açık mı (mağaza sürümü hazır olunca)
  const PAKETLER={aile:{id:'aile',ad:'Aile paketi',kapsar:['premium']}};
  const KEY='bds_haklar';
  const bayraklar=Object.assign({},VARSAYILAN,(G.BDS_FLAGS&&typeof G.BDS_FLAGS==='object')?G.BDS_FLAGS:{});
  const oku=()=>{try{const a=JSON.parse(G.localStorage&&G.localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a.filter(x=>PAKETLER[x]):[]}catch(e){return []}};
  let sahip=new Set(oku());
  if(G.BDS_PREMIUM===true)sahip.add('aile');  // eski kanca: tiers.js'teki window.BDS_PREMIUM
  const yaz=()=>{try{G.localStorage&&G.localStorage.setItem(KEY,JSON.stringify([...sahip]))}catch(e){}};
  const acik=ad=>bayraklar[ad]===true;
  const var_=hak=>sahip.has(hak);
  // içerik katmanı (tiers.js tier alanı) bir sahip olunan paketçe kapsanıyor mu?
  const kapsar=katman=>katman==='free'||[...sahip].some(p=>PAKETLER[p].kapsar.includes(katman));
  const kilitli=x=>acik('ucret')&&!kapsar((x&&x.tier)||'free');
  const gorur=x=>!kilitli(x);
  G.Haklar={acik,var:var_,kilitli,gorur,filtre:a=>(a||[]).filter(gorur),
    // yalnız mağaza doğrulamasından (ebeveyn tarafı) çağrılır
    ver(hak){if(!PAKETLER[hak])return false;sahip.add(hak);yaz();return true},
    al(hak){sahip.delete(hak);yaz()},
    paketler:()=>Object.values(PAKETLER).map(p=>Object.assign({},p,{sahip:sahip.has(p.id)})),
    bayraklar:()=>Object.assign({},bayraklar)};
})();
