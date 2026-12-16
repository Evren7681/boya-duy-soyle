// Akıllı Kelime Döngüsü: her kelime üç basamaktan geçer.
//   👀 Gördü  : boyamada, masalda ya da derste karşılaştı (b=0)
//   👂 Tanıdı : bir oyunda ilk denemede buldu (b=1)
//   ⭐ Öğrendi: başka bir günde yine tanıdı (b>=2)
// Aynı gün içindeki tekrarlar basamak atlatmaz; yanlış cevap yalnızca bir basamak geri indirir.
// Kayıt biçimi app.js'teki P.srs ile aynı: {id:{b, d:sonraki gün no, t:son ilerleme günü}}.
(function(){
  'use strict';
  const GAP=[1,2,4,7,14,30];
  const STAGES=[{k:'seen',ic:'👀',tr:'Gördü'},{k:'know',ic:'👂',tr:'Tanıdı'},{k:'learned',ic:'⭐',tr:'Öğrendi'}];
  const stage=r=>!r?-1:(r.b||0)>=2?2:(r.b||0)===1?1:0;
  const seen=(r,today)=>r||{b:0,d:today+1};
  // doğru (ilk denemede): günde en fazla bir basamak
  function ok(r,today){
    const x=Object.assign({b:0},r||{});
    if(x.t===today&&(x.b||0)>0)return x;
    x.b=Math.min(5,(x.b||0)+1);x.d=today+GAP[x.b];x.t=today;return x}
  // yanlış: bir basamak geri, yarın yeniden
  function miss(r,today){if(!r)return r;return Object.assign({},r,{b:Math.max(0,(r.b||0)-1),d:today+1})}
  // zamanı gelenler: önce en zayıf basamak, sonra en eski
  function due(map,today,valid){
    return Object.keys(map||{}).filter(id=>map[id]&&map[id].d<=today&&(!valid||valid(id)))
      .sort((a,b)=>(map[a].b||0)-(map[b].b||0)||map[a].d-map[b].d)}
  // bir oyun turunda tekrar kelimesi: turda en fazla max tane, yarı olasılıkla
  function pickRound(dueIds,used,max,rnd){
    rnd=rnd||Math.random;if(used.length>=max)return null;
    const c=dueIds.filter(id=>!used.includes(id));if(!c.length||rnd()>=.5)return null;return c[0]}
  // konuşma kartı: önce zamanı gelenler (en çok 2), sonra diğerleri
  function talkWords(dueIds,rest,n){const out=[];
    for(const id of dueIds.slice(0,2))if(!out.includes(id))out.push(id);
    for(const id of rest){if(out.length>=n)break;if(!out.includes(id))out.push(id)}
    return out.slice(0,n)}
  // ebeveyn özeti
  function summary(map,today,valid){const s={seen:[],know:[],learned:[],week:[]};
    for(const id of Object.keys(map||{})){if(valid&&!valid(id))continue;const r=map[id],g=stage(r);
      s[['seen','know','learned'][g]].push(id);if(g===2&&r.t!=null&&today-r.t<7)s.week.push(id)}
    return s}
  // görünmez tekrar: son 48 saatte boyanan ya da ilk denemede kaçırılan kelimeler (önce kaçırılanlar, en yeni önce, en çok 3)
  function priority(o){o=o||{};const now=o.now||Date.now(),win=o.win||48*3600e3,max=o.max==null?3:o.max,ok=o.valid||(()=>true),out=[];
    const fresh=t=>typeof t==='number'&&now-t>=0&&now-t<=win;
    const ms=Object.entries(o.missed||{}).filter(([id,t])=>fresh(t)).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
    const pn=(o.painted||[]).filter(x=>x&&fresh(x.t)).sort((a,b)=>b.t-a.t).map(x=>x.id);
    for(const id of ms.concat(pn)){if(out.length>=max)break;if(id&&!out.includes(id)&&ok(id))out.push(id)}
    return out}
  window.WordLoop={GAP,STAGES,stage,seen,ok,miss,due,pickRound,talkWords,summary,priority};
})();
