// ozet.js: ebeveyn paneli "3 saniyede özet" (saf hesap, DOM'a dokunmaz)
// - highlights: haftanın en sevilen etkinliği, yeni kelimeler, tek cümle, 2 dakikalık kısayol önerisi
// - guessPool: Çiz, Tahmin Et önce bu hafta öğrenilen çizilebilir kelimeleri sorar
// - Birlikte anlar: seri değil; kaçırılan gün için uyarı yok, hafta başında sessizce sıfırlanır
(function(){
  const TOG_MS=120000;
  const n0=v=>Math.max(0,v|0);
  function activities(days,gdef){const sum=f=>days.reduce((s,d)=>s+n0(d&&d[f]),0);
    const gw={};days.forEach(d=>Object.entries((d&&d.gw)||{}).forEach(([k,v])=>{gw[k]=(gw[k]||0)+n0(v)}));
    const tl=sum('tl'),songs=Math.max(0,sum('lis')-tl);
    const out=[{k:'col',ic:'🎨',n:sum('col'),t:n=>`En çok boyadı: ${n} resim`},
      {k:'drw',ic:'✏️',n:sum('drw'),t:n=>`En çok çizdi: ${n} çizim`},
      {k:'tl',ic:'📖',n:tl,t:n=>`En çok masal dinledi: ${n} masal`},
      {k:'song',ic:'🎵',n:songs,t:n=>`En çok şarkı söyledi: ${n} şarkı`}];
    const g=Object.entries(gw).filter(([k])=>gdef&&gdef[k]).sort((a,b)=>b[1]-a[1])[0];
    if(g)out.push({k:'game',id:g[0],ic:'🎮',n:g[1],t:n=>`En sevdiği oyun: ${gdef[g[0]].tr} (${n} kez)`});
    else{const w=sum('wins');out.push({k:'game',ic:'🎮',n:w,t:n=>`En çok oyun oynadı: ${n} oyun`})}
    return out}
  function played(d){return !!d&&((d.sec||0)>=60||n0(d.col)+n0(d.drw)+n0(d.wins)+n0(d.lis)+n0(d.tl)>0)}
  function highlights(o){const days=o.days||[],name=o.name||'Çocuğunuz',words=(o.words||[]).slice(0,5);
    const acts=activities(days,o.gdef||{});const top=acts.reduce((a,b)=>b.n>a.n?b:a,{n:0});
    const dp=days.filter(played).length,nw=(o.words||[]).length;
    const quiet=!dp;
    const line=quiet?'Bu hafta sakin geçti. 2 dakikalık bir oyunla başlayabilirsiniz.'
      :`${name} bu hafta ${dp} gün oynadı${nw?` ve ${nw} yeni kelimeyle tanıştı`:''}.`;
    const tg=o.together?`Bu hafta ${o.together} kez birlikte oynadınız.`:'';
    return {top:top.n?{k:top.k,id:top.id,ic:top.ic,n:top.n,t:top.t(top.n)}:null,words,line,quiet,tg,suggest:words.length?'talk':'guess'}}
  function guessPool(all,week,shuf){const s=shuf||(a=>a.slice());const W=new Set(week||[]);
    return [...s(all.filter(id=>W.has(id))),...s(all.filter(id=>!W.has(id)))]}
  // hafta anahtarıyla birlikte an sayacı
  function together(st,wk){return st&&st.w===wk?n0(st.n):0}
  function addTogether(st,wk){return st&&st.w===wk?{w:wk,n:n0(st.n)+1}:{w:wk,n:1}}
  window.Ozet={TOG_MS,activities,highlights,guessPool,together,addTogether,played};
})();
