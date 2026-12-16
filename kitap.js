'use strict';
// kitap.js: Paket 2'nin 15 resimli kitap şablonunu (coloring-templates.js) mevcut boyama kataloğuna bağlayan ince köprü.
// Şablonlar PICS'e "pk_<id>" kimliğiyle eklenir (eski resimlerle çakışmaz), "Resimli Kitap" grubunda 3 alt başlıkta durur.
// Bölgeler renderTemplateSvg ile üretilir; 3–4 yaşta (Kitap.young) "detail" bölgeler mergeInto zincirinin sonundaki
// "basic" bölgenin anahtarını taşır: tek dokunuş ikisini birden boyar, bölge sayısı küçülür.
(function(){
  const T=window.BDS_COLORING_TEMPLATES;if(!T||typeof PICS==='undefined')return;
  const SUB={friends:'pk_friends',vehicles:'pk_vehicles',nature:'pk_nature'};
  // yaş: uygulama html[data-age] yazar (applyAgeLook); 3–4 yaş sade bölge
  const K={young:()=>{const a=+document.documentElement.dataset.age;return a>0&&a<=4},SUB,byPic:{},tplOf:id=>K.byPic[id]||null};
  // detail → ... → basic zincirinin kökü
  function root(tpl,id){const R={};tpl.regions.forEach(r=>R[r.id]=r);let r=R[id],n=0;while(r&&r.complexity==='detail'&&r.mergeInto&&R[r.mergeInto]&&n++<8)r=R[r.mergeInto];return r?r.id:id}
  function svgFor(tpl,young){
    const s=T.renderTemplateSvg(tpl,{fills:{},age:young?3:6,includeDefs:false});
    const inner=s.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')
      .replace(/<path([^>]*?)data-region-id="(\w+)"/g,(m,a,id)=>`<path class="r" data-k="${young?root(tpl,id):id}"${a}data-region-id="${id}"`);
    // bölge yolları doğrudan 300'lük ölçeğe çevrilir (parmakla boya Path2D'si üst transform'u görmez); süsler g içinde ölçeklenir
    const sc=d=>d.replace(/-?\d*\.?\d+/g,n=>String(+(n*.75).toFixed(2)));const regs=[];
    const rest=inner.replace(/<path class="r"[^>]*?\/>/g,m=>{regs.push(m.replace(/ d="([^"]*)"/,(x,d)=>` d="${sc(d)}"`).replace(/stroke-width="([\d.]+)"/,(x,w)=>`stroke-width="${+(w*.75).toFixed(2)}"`));return ''});
    return regs.join('')+`<g transform="scale(.75)">${rest}</g>`}
  const cache={};
  K.svgFor=(tpl,young)=>{const k=tpl.id+'|'+(young?1:0);return cache[k]||(cache[k]=svgFor(tpl,young))};
  K.root=root;
  T.COLORING_TEMPLATES.forEach(tpl=>{
    const basic=tpl.regions.filter(r=>r.complexity==='basic'),main=(basic.find(r=>/body|head|hull|canopy|cap|petals/.test(r.id))||basic[0]||tpl.regions[0]).id;
    const p={id:'pk_'+tpl.id,th:SUB[tpl.category],en:tpl.wordEn,tr:tpl.wordTr,main,kit:tpl.id,tier:'free'};
    Object.defineProperty(p,'svg',{enumerable:true,get(){return K.svgFor(tpl,K.young())}});
    K.byPic[p.id]=tpl;PICS.push(p)});
  if(typeof GROUPS!=='undefined'){
    const subs=T.TEMPLATE_CATEGORIES.map(c=>({id:SUB[c.id],tr:c.trName,en:c.enName}));
    GROUPS.push({id:'g_book',tr:'Resimli Kitap',en:'Storybook',icon:'pk_elephant',subs});
    if(typeof THEMES!=='undefined')subs.forEach(s=>THEMES.push(Object.assign({g:'g_book'},s)))}
  if(typeof AGEP!=='undefined')Object.values(AGEP).forEach(a=>{if(Array.isArray(a.subs))Object.values(SUB).forEach(s=>{if(!a.subs.includes(s))a.subs.push(s)})});
  window.Kitap=K;
})();
