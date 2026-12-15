// renk-kopru.js: Sayıyla Boya ve Piksel Boya için renk köprüsü. Rakam bilmeyen 3–4 yaş renge göre,
// 5–7 yaş hem renge hem rakama göre oynar. Saf yardımcılar; DOM'a dokunmaz.
(function(){
  const hx=h=>{h=String(h||'#ffffff').replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return [(n>>16)&255,(n>>8)&255,n&255]};
  const toHex=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
  // beyaza doğru açık ton (k: rengin payı)
  const tint=(h,k=.32)=>toHex(hx(h).map(v=>255-(255-v)*k));
  // renk üstündeki rakamın okunur rengi
  const lum=h=>{const [r,g,b]=hx(h).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
  const ink=h=>lum(h)>.45?'#1d2a6b':'#ffffff';
  const young=age=>age<=4;
  // palet düğmesi: beyaz zeminde büyük renk noktası; 5–7 yaşta rakam noktanın içinde
  function palBtn(n,col,o={}){const y=young(o.age),cls=[o.sel?'sel':'',o.done?'done':''].filter(Boolean).join(' ');
    return `<button data-n="${n}"${cls?` class="${cls}"`:''} aria-label="${o.name?o.name+(y?'':' '+n):'renk '+n}"><i class="cb-dot" style="background:${col};color:${ink(col)}">${y?'':n}</i></button>`}
  // Sayıyla Boya bölge etiketi: rengin küçük dairesi (+ rakam); 3–4 yaşta rakamsız, daha büyük nokta
  function label(bb,n,col,age){const y=young(age),m=Math.min(bb.width,bb.height),r=Math.max(y?9:8,Math.min(y?20:16,m*(y?.26:.22)));
    return {cx:bb.x+bb.width/2,cy:bb.y+bb.height/2,r,fill:col,text:y?'':String(n),fs:Math.round(r*1.15),ink:ink(col)}}
  // Piksel Boya karesi: hedef rengin açık tonu; seçili numarada biraz daha koyu; 5–7 yaşta rakam da görünür
  function cell(col,sel,age){return {bg:tint(col,sel?.5:.3),num:!young(age),fg:sel?'#1d2a6b':'#5a63a0'}}
  window.Kopru={tint,ink,lum,young,palBtn,label,cell,hx,toHex};
})();
