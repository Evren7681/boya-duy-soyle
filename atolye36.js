// atolye36.js · Sprint 36: ebeveyn tarafı. Çocuk tarafı (cevap ver, sessiz selam) atolye35.js'te.
//  · 2  Ebeveyn "Kardeş selamları" (#pSelam): bekleyen selamlar (kimden → kime, ses / resim, dinlendi mi), Dinle / Sil, "Selamlar: Açık / Kapalı"
//       (localStorage bds_selamoff, cihaz geneli). Kapalıyken çocuk ekranlarında selam kutuları ve ana ekran selam kartı çıkmaz.
//  · B  "Aile haftamız" (#pAileHafta): iki kahraman, haftanın aile masalı, birlikte okuma ve selam sayısı, masalın kelimeleri; Yazdır / Resim olarak kaydet.
// Yalnız iki ya da daha çok profil varken görünür. app.js adlarını doğrudan kullanır (profiles, pid, DB, playBlob, segHtml, svgPng, esc, byId).
(function(){'use strict';
  if(typeof P==='undefined'||!window.BDS_KH)return;
  const $a=id=>document.getElementById(id);const {svgRenkli,hafta,tcap}=window.BDS_KH;
  const LS=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return {}}};
  const LA=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v:[]}catch(e){return []}};
  const adOf=id=>{try{const p=(profiles||[]).find(x=>x.id===id);return p&&p.name||'Kardeş'}catch(e){return 'Kardeş'}};
  const kardesVar=()=>{try{return (profiles||[]).length>1}catch(e){return false}};
  const saat=t=>{const d=new Date(t),g=Math.floor((Date.now()-t)/864e5);return (g<=0?'bugün':g===1?'dün':g+' gün önce')+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
  const TIP={heart:'kalp',star:'yıldız',flower:'çiçek'};
  // ---------- 2 Kardeş selamları ----------
  function pSelam(){const at=$a('pBuHafta');let c=$a('pSelam');if(!at||!kardesVar()){if(c)c.remove();return}
    if(!c){at.insertAdjacentHTML('afterend','<div class="card psel" id="pSelam" data-pt="ozet"></div>');c=$a('pSelam')}
    const L=LS('bds_alselam'),off=localStorage.getItem('bds_selamoff')==='1';
    const sat=Object.keys(L).filter(k=>L[k]).sort((a,b)=>L[b].t-L[a].t).map(k=>{const x=L[k];const tur=x.tip?`resimli selam (${TIP[x.tip]||x.tip})`:x.cevap?'sesli cevap':'sesli selam';
      return `<li><span><b>${esc(x.nm||adOf(x.from))} → ${esc(adOf(k))}</b> · ${tur}${x.cevap&&x.tip?' · cevap':''} · ${saat(x.t)}${x.dn?' · görüldü':''}</span><span class="psel-b">${x.tip?'':`<button class="btn sm ghost" data-pseldin="${esc(k)}">▶ Dinle</button>`}<button class="btn sm ghost" data-pseldel="${esc(k)}">Sil</button></span></li>`}).join('');
    c.innerHTML=`<h3>Kardeş selamları</h3><p class="small">Kardeşler masal sonunda birbirine sesli ya da resimli kısa bir selam bırakabilir. Sesler yalnız bu cihazda durur, hiçbir yere gönderilmez ve 3 günde kendiliğinden silinir.</p>
      <div class="seg" id="pSelSeg"></div>${off?'<p class="small">Selamlar kapalı: çocuk ekranlarında selam kutusu çıkmaz.</p>':''}
      ${sat?`<ul class="psel-l">${sat}</ul>`:'<p class="small">Şu an bekleyen selam yok.</p>'}`;
    segHtml('pSelSeg',[['on','Selamlar açık'],['off','Kapalı']],off?'off':'on','psel')}
  document.addEventListener('click',async e=>{const t=e.target;if(!t.closest)return;
    const sg=t.closest('[data-psel]');if(sg){try{if(sg.dataset.psel==='off')localStorage.setItem('bds_selamoff','1');else localStorage.removeItem('bds_selamoff')}catch(q){}pSelam();try{toast(sg.dataset.psel==='off'?'Kardeş selamları kapatıldı':'Kardeş selamları açıldı')}catch(q){}return}
    const dn=t.closest('[data-pseldin]');if(dn){let bl=null;try{bl=await DB.get('alsel|'+dn.dataset.pseldin)}catch(q){}if(!bl){try{toast('Ses bulunamadı')}catch(q){}return}try{await playBlob(bl)}catch(q){}return}
    const dl=t.closest('[data-pseldel]');if(dl){const k=dl.dataset.pseldel;const L=LS('bds_alselam');delete L[k];try{localStorage.setItem('bds_alselam',JSON.stringify(L))}catch(q){}try{await DB.del('alsel|'+k)}catch(q){}pSelam();try{toast('Selam silindi')}catch(q){}}});
  // ---------- B Aile haftamız ----------
  function veri(){const A=window.BDS_AT34;let C=null;try{C=A&&A.ikili()&&A.hazirla()}catch(e){}if(!C)return null;const H=hafta(),ben=pid,sid=C.I.sid,yedi=Date.now()-7*864e5;
    const bir=(LS('bds_birlikte')[ben]||[]).filter(x=>H.has(x.d)).length;
    const sel=LA('bds_selamlog').filter(x=>x.t>=yedi&&((x.from===ben&&x.to===sid)||(x.from===sid&&x.to===ben))).length;
    const kel=(C.t.kel||[]).map(byId).filter(Boolean);return {C,bir,sel,kel}}
  function svgHafta(V){const C=V.C,yer=(p,x)=>svgRenkli(p).replace('<svg',`<svg x="${x}" y="150"`).replace(/width="300"/,'width="300"');
    const sat=(y,s,b,r)=>`<text x="600" y="${y}" text-anchor="middle" font-family="sans-serif" font-size="${b}" fill="${r||'#1d2a6b'}">${s}</text>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900"><rect x="10" y="10" width="1180" height="880" rx="40" fill="#fffaf0" stroke="#c9b8f0" stroke-width="8"/>`
      +sat(95,'Aile haftamız · Our family week',52)+yer(C.I.a,170)+yer(C.I.b,730)+sat(500,`${esc(C.I.nm)}  ♥  ${esc(C.I.snm)}`,46)
      +sat(580,esc(C.t.title),38,'#5b3fb3')+sat(630,esc(C.t.en),30,'#5b3fb3')
      +sat(710,`Birlikte okudunuz: ${V.bir} kez · Selamlaştınız: ${V.sel} kez`,32)
      +(V.kel.length?sat(780,'Bu haftanın kelimeleri: '+V.kel.map(p=>`${esc(p.en)} = ${esc(p.tr)}`).join(' · '),30):'')
      +sat(850,'Boya · Duy · Söyle',22,'#8a86a8')+`</svg>`}
  function pAileHafta(){const at=$a('pSelam')||$a('pBuHafta');let c=$a('pAileHafta');const V=kardesVar()&&veri();if(!at||!V){if(c)c.remove();return}
    if(!c){at.insertAdjacentHTML('afterend','<div class="card pahk" id="pAileHafta" data-pt="ozet"></div>');c=$a('pAileHafta')}
    c.innerHTML=`<h3>Aile haftamız</h3><p class="small">${esc(V.C.I.nm)} ve ${esc(V.C.I.snm)} için bu haftanın özeti: birlikte okudukları aile masalı, selamlaşmaları ve masalın kelimeleri. Yazdırıp buzdolabına asabilirsiniz.</p>
      <div class="pah-on">${svgHafta(V)}</div><div class="tools" style="justify-content:flex-start"><button class="btn sm" id="pahPrint">🖨️ Yazdır</button><button class="btn sm ghost" id="pahPng">🖼️ Resim olarak kaydet</button></div>`}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
    if(t.closest('#pahPrint')){const V=veri();if(!V)return;const w=window.open('','_blank');if(!w){try{toast('Yazdırma penceresi açılamadı')}catch(q){}return}
      w.document.write(`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Aile haftamız</title><style>body{margin:16px}svg{width:100%;height:auto}</style></head><body>${svgHafta(V)}</body></html>`);w.document.close();setTimeout(()=>{try{w.print()}catch(q){}},300);return}
    if(t.closest('#pahPng')){const V=veri();if(!V)return;svgPng(svgHafta(V),1200,900).then(blob=>{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='aile-haftamiz.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);try{toast('Kart resim olarak kaydedildi')}catch(q){}}).catch(()=>{try{toast('Kaydedilemedi')}catch(q){}})}});
  SHOW_HOOKS.push(id=>{if(id==='parent'){setTimeout(()=>{pSelam();pAileHafta()},600);setTimeout(()=>{pSelam();pAileHafta()},1400)}});
  window.BDS_AT36={pSelam,pAileHafta,svgHafta,veri};
})();
