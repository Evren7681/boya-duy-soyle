// ===== Ücretlendirme kancası (şimdilik KAPALI) =====
// Her içerik veri yapısında tier:'free'|'premium' alanı taşır. Şu an hiçbir şey kilitlenmez ve ödeme ekranı yoktur:
// TIER_ON=false iken isLocked() her zaman false döner. Abonelik eklendiğinde yalnızca bu dosya değişir.
// Kural: her listenin başındaki içerikler (ilk günlerin yolu) her zaman ücretsiz kalır; ayrıca tek tek tier yazılan öğe kurala üstün gelir.
const TIER_ON=false;
const TIER_RULES={
  PICS:{perGroup:'th',free:4},      // her konunun ilk 4 resmi
  TALES:{free:8},BOBO:{free:7},UNITS:{free:3},PRE_UNITS:{free:2},
  SONGS:{free:4},ACT_SONGS:{free:3},STORIES:{free:4},STEP_PICS:{free:6},TPICS:{free:Infinity},GIFTS:{free:Infinity}
};
(function(){const L={PICS,TALES,BOBO,UNITS,PRE_UNITS,SONGS,ACT_SONGS,STORIES,STEP_PICS,TPICS,GIFTS};
  for(const [k,r] of Object.entries(TIER_RULES)){const A=L[k];if(!Array.isArray(A))continue;const n={};
    A.forEach((x,i)=>{if(!x||typeof x!=='object'||x.tier)return;const g=r.perGroup?x[r.perGroup]:'_';n[g]=(n[g]||0)+1;x.tier=n[g]<=r.free?'free':'premium'})}})();
const tierOf=x=>(x&&x.tier)||'free';
const isLocked=x=>TIER_ON&&tierOf(x)==='premium'&&!(window.BDS_PREMIUM);
