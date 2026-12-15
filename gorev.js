// Ekran dışı görev havuzu: çocuğun o gün boyadığı/gördüğü kelimelerden ve renklerden beslenir.
// 3-4 yaş: tek adımlı, resimli kısa görev. 5-7 yaş: sayma ya da İngilizce söyleme eklenir.
// Saf modül: app.js bugünün kelimelerini ({id,en,tr,th,pl}) ve renklerini ({en,tr,c}) verir.
(function(){
  const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
  const NUM=['zero','one','two','three','four','five'];
  const art=p=>p.pl?'':(/^[aeiou]/i.test(p.en)?'an ':'a ');
  // kelimenin grubu: evde bulunabilir mi, taklit mi, gösterilir mi
  const G={
    food:['fruits','veg','breakfast','meals','sweets','drinks'],
    animal:['pets','birds','farm','sea','bugs','wild','dino'],
    home:['kitchen','bath','rooms','clothes','toys','school','music'],
    body:['body'],family:['family'],shape:['shapes'],num:['numbers'],
    outside:['weather','sky','land','plants','water','beach','air']};
  const grp=p=>{for(const k in G)if(G[k].includes(p.th))return k;return 'word'};
  // Ev Avı için "bulunacak şey": evde gerçekten bulunabilecek bir karşılık
  function thing(p){const g=grp(p);
    if(g==='home')return {en:art(p)+p.en,tr:p.tr,p:p.id,target:p.en};
    if(p.th==='fruits')return {en:'a fruit',tr:'bir meyve',p:p.id,target:'fruit'};
    if(p.th==='veg')return {en:'a vegetable',tr:'bir sebze',p:p.id,target:'vegetable'};
    if(g==='food')return {en:'something to eat',tr:'yiyecek bir şey',p:p.id,target:'food'};
    if(g==='animal')return {en:'a toy animal',tr:'oyuncak bir hayvan',p:p.id,target:p.en};
    if(p.th==='plants')return {en:'a plant',tr:'bir bitki',p:p.id,target:'plant'};
    return null}
  // kapanış görevleri: her biri {k,t,en,ic,key}
  function pool({words=[],colors=[],age=5}={}){const out=[],young=age<=4,seen=new Set();
    const put=o=>{if(!seen.has(o.key)){seen.add(o.key);out.push(o)}};
    colors.forEach(c=>{const n=young?1:2+(hash(c.en)%2);
      put(young?{k:'color',key:'c:'+c.en,ic:{c:c.c},t:`Evde ${c.tr} (${c.en}) bir şey bul!`,en:`Find something ${c.en}!`}
               :{k:'color',key:'c:'+c.en,ic:{c:c.c},t:`Evde ${c.tr} (${c.en}) ${n} eşya bul ve say: ${NUM.slice(1,n+1).join(', ')}!`,en:`Find ${NUM[n]} ${c.en} things!`})});
    words.forEach(p=>{const g=grp(p),A=art(p);let o=null;
      if(g==='home')o=young?{t:`Evde bir ${p.tr} bul! (${p.en})`,en:`Find ${A}${p.en}!`}:{t:`Evde bir ${p.tr} bul ve İngilizce adını söyle: "${p.en}"!`,en:`Find ${A}${p.en} and say it!`};
      else if(p.th==='fruits')o=young?{t:`Mutfakta bir meyve bul! (${p.en})`,en:'Find a fruit!'}:{t:`Mutfakta bir meyve bul, İngilizcesini söyle! Bugün "${p.en}" öğrendin.`,en:'Find a fruit and say its name!'};
      else if(g==='food')o=young?{t:`Mutfakta yiyecek bir şey göster! (${p.en})`,en:'Show me some food!'}:{t:`Akşam yemeğinde bir yiyeceğin İngilizcesini söyle! Bugün "${p.en}" vardı.`,en:'Name a food at dinner!'};
      else if(g==='animal')o=young?{t:`Bir ${p.tr} gibi hareket et! (${p.en})`,en:`Move like ${A}${p.en}!`}:{t:`Bir ${p.tr} taklidi yap, ailen bilsin: "${p.en}"!`,en:`Be ${A}${p.en}! Can they guess?`};
      else if(g==='body')o={t:`${p.tr} nerede? Göster ve "${p.en}" de!`,en:`Show your ${p.en}!`};
      else if(g==='family')o={t:`${p.tr} kim? Ona sarıl ve "${p.en}" de!`,en:`Hug and say ${p.en}!`};
      else if(g==='shape')o=young?{t:`Evde ${p.tr} şeklinde bir şey bul! (${p.en})`,en:`Find something like a ${p.en}!`}:{t:`Evde ${p.tr} şeklinde 2 şey bul: "${p.en}"!`,en:`Find two ${p.en} shapes!`};
      else if(g==='num'){const n=Math.max(1,Math.min(young?3:10,+String(p.id).replace(/\D/g,'')||3));o={t:`${n} kere zıpla, İngilizce say!`,en:`Jump ${n} times and count!`}}
      else if(g==='outside')o={t:`Pencereden bak: ${p.tr} görebiliyor musun? "${p.en}"!`,en:`Look outside: can you see ${A}${p.en}?`};
      else o=young?{t:`"${p.en}" de ve zıpla! (${p.tr})`,en:`Say ${p.en} and jump!`}:{t:`"${p.en}" kelimesini 3 kez zıplayarak söyle! (${p.tr})`,en:`Jump and say ${p.en} three times!`};
      put(Object.assign({k:g,key:'w:'+p.id,ic:{p:p.id}},o))});
    return out}
  // günün görevi: aynı gün aynı çocuk için sabit (tohumla), renk ve kelime dönüşümlü
  function pick(L,seed){if(!L.length)return null;return L[hash(seed)%L.length]}
  window.Gorev={pool,pick,thing,grp,hash};
})();
