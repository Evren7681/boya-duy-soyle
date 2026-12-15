// Defterim sözlük bağı: çocuğun resmine yazdığı Türkçe adı (ör. "kedim", "elmalar", "Güneş") kelime havuzundaki resimle eşleştirir.
// Saf modül (DOM yok): büyük/küçük harf, Türkçe karakter, çoğul / iyelik / küçültme ekleri ve tek harflik yazım hatası tolere edilir.
// İngilizce yazılan ad da tanınır. Eşleşme yoksa null döner; uygulama o zaman çocuğun verdiği adı yalnız Türkçe saklar.
(function(){
  const lowTr=s=>String(s||'').replace(/I/g,'ı').replace(/İ/g,'i').toLowerCase();
  const fold=s=>lowTr(s).replace(/[çğıöşüâîû]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u',â:'a',î:'i',û:'u'}[c]));
  const norm=s=>fold(s).replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
  // eşanlamlı / çocuk dili (anahtar: katlanmış yazım)
  const ALIAS={pisi:'cat',pisicik:'cat',kucukucu:'dog',kucu:'dog',cuce:'bird',civciv:'bird',bebek:'doll',oto:'car',otomobil:'car',
    kek:'cake',dede:'grandpa',nine:'grandma',babaanne:'grandma',anneanne:'grandma',
    ucak:'plane',tayyare:'plane',gemi:'ship',vapur:'ship',bisiklet:'bike'};
  // sondan atılabilecek ekler (uzundan kısaya); kök en az 2 harf kalmalı
  const SUF=['ciklar','cikler','larim','lerim','lari','leri','cigim','cagim','cik','cuk','lar','ler','im','um','in','un','m','i','u','y'];
  function stems(w){const out=new Set([w]);let lvl=[w];
    for(let k=0;k<3;k++){const nx=[];lvl.forEach(cur=>SUF.forEach(x=>{if(cur.length-x.length>=2&&cur.endsWith(x)){const r=cur.slice(0,-x.length);
      // yumuşama: kitab→kitap, kopeg→kopek, kanad→kanat
      [r,/b$/.test(r)&&r.slice(0,-1)+'p',/g$/.test(r)&&r.slice(0,-1)+'k',/d$/.test(r)&&r.slice(0,-1)+'t'].forEach(v=>{if(v&&!out.has(v)){out.add(v);nx.push(v)}})}}));lvl=nx}
    return [...out]}
  function lev1(a,b){if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;
      if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return e+(a.length-i)+(b.length-j)<=1}
  function index(pics){const L=[];(pics||[]).forEach(p=>{if(!p||p.th==='numbers')return;L.push({k:norm(p.tr),p});if(p.en)L.push({k:norm(p.en),p,en:1})});return L}
  // en iyi eşleşme: {id, how:'tam'|'ek'|'yakın'|'eş', word} ya da null
  function match(text,pics){const t=norm(text);if(!t)return null;const L=index(pics),byEn=en=>(pics||[]).find(p=>p.en===en);
    const exact=L.find(x=>x.k===t);if(exact)return{id:exact.p.id,how:'tam',word:t};
    const words=t.split(' ').filter(w=>w.length>=2).reverse();// Türkçede asıl ad sondadır: "kırmızı elma"
    for(const w of words){const al=ALIAS[w.replace(/ /g,'')];if(al&&byEn(al))return{id:byEn(al).id,how:'eş',word:w}
      for(const s of stems(w)){const h=L.find(x=>x.k===s);if(h)return{id:h.p.id,how:s===w?'tam':'ek',word:w};const a=ALIAS[s];if(a&&byEn(a))return{id:byEn(a).id,how:'eş',word:w}}}
    for(const w of words)if(w.length>=4){const h=L.find(x=>x.k.length>=4&&!x.k.includes(' ')&&lev1(x.k,w));if(h)return{id:h.p.id,how:'yakın',word:w}}
    return null}
  window.Sozluk={norm,fold,stems,match,lev1};
})();
