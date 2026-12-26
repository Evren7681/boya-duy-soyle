// kelime-rafi.js — Sprint 13 A2 + B2 (kullanıcının seçtiği tasarımlar, 2026-12-24).
// A2 · Kelime Rafım (ekran #kraf): çocuğun bütün kelimeleri bir bakışta; her kartta çocuğun boyadığı hâliyle resim, İngilizce + Türkçe,
// kaç farklı yerde karşılaştığı kadar yıldız. Üstte "nerede duydum?" süzgeci: Hepsi / Boyadı / Oyunda / Masalda / Atölyede. Karta dokununca Umi söyler.
// B2 · "Bu ay neler değişti?" (ebeveyn paneli, Özet): üç kart (Kelimeler, Atölyeler, Öneri), Yazdır ve Resim olarak kaydet.
// Veri yalnız bu cihazda: P.wctx (app.js wctx), P.learned, P.done, P.at7. Hiçbir yere gönderilmez. app.js adlarını doğrudan kullanır.
(function(){
  if(typeof P==='undefined'||typeof byId!=='function')return;
  const $r=id=>document.getElementById(id);
  const CTX=[['boya','Boyadı','🖍️'],['oyun','Oyunda','🎮'],['masal','Masalda','📖'],['atolye','Atölyede','🏘️']];
  if(typeof KIDS!=='undefined'&&!KIDS.includes('kraf'))KIDS.push('kraf');
  // ---------- veri ----------
  // her kelime: {p, ctx:{boya:t,...}, first, last}
  function words(){const W=P.wctx||{},M=new Map();const add=(id,c,t)=>{const p=byId(id);if(!p||p.studio||!p.en)return;const o=M.get(p.id)||{p,ctx:{},first:Infinity,last:0};if(c&&!o.ctx[c])o.ctx[c]=t||1;const tt=t||0;if(tt){o.first=Math.min(o.first,tt);o.last=Math.max(o.last,tt)}M.set(p.id,o)};
    Object.keys(W).forEach(id=>{const o=W[id];CTX.forEach(([c])=>{if(o[c])add(id,c,o[c])});if(o.t){const m=M.get(id);if(m)m.last=Math.max(m.last,o.t)}});
    // önceki sürümlerden kalanlar: boyanan resimler ve oyunlarda öğrenilen kelimeler
    (P.done||[]).forEach(id=>{const p=byId(id),g=p&&p.studio?gameP(id):p;if(g)add(g.id,'boya',(P.paintT||{})[id]||0)});
    (P.learned||[]).forEach(id=>add(id,'oyun',0));
    return [...M.values()].map(o=>(o.first===Infinity&&(o.first=0),o)).sort((a,b)=>b.last-a.last||a.p.en.localeCompare(b.p.en))}
  // ---------- A2: ekran ----------
  let cur='all';
  (document.querySelector('.app')||document.body).insertAdjacentHTML('beforeend',`<section class="scr" id="kraf"><div class="hdr">${typeof MAPB!=='undefined'?MAPB:''}<h2>Kelime Rafım <small lang="en">My word shelf</small></h2></div>
    <div class="kr-f" id="krF" role="group" aria-label="Nerede duydum?"></div><div class="kr-g" id="krG"></div></section>`);
  const card=o=>{const n=Object.keys(o.ctx).length,y=young();
    // Sprint 22 (A, Ç1): kelime avında bulunan kelimenin köşesinde büyüteç
    let fav=false;try{const q=window.BDS_AT27&&BDS_AT27.sevilen&&BDS_AT27.sevilen();fav=!!q&&q.id===o.p.id}catch(e){}/* Sprint 29: sevilen kahramanın kartında kalp */
    let hunted=false;try{const F=window.BDS_AT21&&BDS_AT21.found?BDS_AT21.found():[];hunted=F.includes(String(o.p.en).toLowerCase().split(' ').pop())}catch(e){}
    return `<button class="kr-c${hunted?' hunted':''}${fav?' fav':''}" data-kr="${o.p.id}" aria-label="${esc(o.p.tr)}: ${esc(o.p.en)}${hunted?' (kelime avında buldun)':''}${fav?' (en sevdiğin)':''}">${hunted?'<i class="kr-hunt" aria-hidden="true">🔍</i>':''}${fav?'<i class="kr-fav" aria-hidden="true">❤️</i>':''}<span class="kr-pic">${svgOf(o.p)}</span><b lang="en">${esc(o.p.en)}</b><small>${esc(o.p.tr)}</small>
      <span class="kr-st" aria-hidden="true">${y?'⭐'.repeat(Math.max(1,n)):'⭐ '+n}</span></button>`};
  function render(){const L=words(),y=young();
    $r('krF').innerHTML=[['all','Hepsi','⭐']].concat(CTX).map(([k,t,ic])=>`<button class="kr-fb${cur===k?' on':''}" data-krf="${k}" aria-pressed="${cur===k}" aria-label="${t}">${qBtn(ic,t)}</button>`).join('');
    const S=L.filter(o=>cur==='all'||o.ctx[cur]).slice(0,120);
    $r('krG').innerHTML=S.length?S.map(card).join(''):`<p class="kr-empty"><span aria-hidden="true">🖍️ 🎮 📖</span>${y?'':'<br>Boya, oyna, masal dinle: kelimeler buraya gelir.'}</p>`;
    $r('krG').querySelectorAll('.kr-c').forEach(b=>{const p=byId(b.dataset.kr);if(p)try{paintC(b,p)}catch(e){}})}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
    const f=t.closest('#krF [data-krf]');if(f){SFX.tap();cur=f.dataset.krf;render();return}
    const c=t.closest('#krG [data-kr]');if(c){const p=byId(c.dataset.kr);if(!p)return;SFX.pop();c.classList.remove('kr-pop');void c.offsetWidth;c.classList.add('kr-pop');guide(cap(p.en)+'!',cap(p.tr)+'!');return}
    if(t.closest('#hzRaf')){SFX.tap();show('kraf')}});
  SHOW_HOOKS.push(id=>{if(id==='kraf')render();if(id==='album')setTimeout(entry,40);if(id==='parent')setTimeout(letterCard,60)});
  // Hazinem'de giriş kartı
  function entry(){const h=$r('hazine');if(!h||$r('hzRaf'))return;const n=words().length;
    h.insertAdjacentHTML('afterbegin',`<button class="kr-entry" id="hzRaf" aria-label="Kelime Rafım"><span class="kr-ei" aria-hidden="true">📚</span><span class="kr-et"><b>Kelime Rafım</b><small lang="en">My word shelf</small></span>${young()?'':`<i>${n}</i>`}</button>`)}
  // ---------- B2: aylık mektup ----------
  const MON=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  const ROOM_TR={firin:'Fırın',vet:'Veteriner',mevsim:'Mevsimler',yarisma:'Bilgi Yarışması',geri:'Geri Dönüşüm',trafik:'Trafik',muhendis:'Minik Mühendis',doktor:'Minik Doktor',saglik:'Sağlıklı Gün',muze:'Müze Atölyesi',posta:'Gökkuşağı Postanesi',kitap:'Kütüphane Köşesi',foto:'Doğa Fotoğrafçısı',mektup:'Mektup Yaz',senlik:'Şenlik Meydanı',tamir:'Oyuncak Tamiri'};
  function month(){const now=new Date(),a=new Date(now.getFullYear(),now.getMonth(),1).getTime(),pa=new Date(now.getFullYear(),now.getMonth()-1,1).getTime();
    const L=words(),neu=L.filter(o=>o.first>=a),prev=L.filter(o=>o.first>=pa&&o.first<a).length;
    const s=P.at7||{},vc=s.vc||{},fav=Object.keys(vc).sort((x,y)=>vc[y]-vc[x])[0];
    const mk=new Date(a),pas=Object.entries(s.pas||{}).filter(([,d])=>{const q=new Date(String(d).length===10?d+'T12:00':d);return q>=mk}).map(([k])=>k);
    const KS={};(typeof KESIF!=='undefined'?KESIF:[]).forEach(c=>KS['ks:'+c.id]=c.ad);
    const art=(()=>{try{return gnL().filter(e=>e.t>=a).length}catch(e){return 0}})();
    const said=Object.entries(P.saidT||{}).filter(([,o])=>o.t>=a).map(([id])=>byId(id)).filter(Boolean).map(p=>p.en).slice(0,6);
    let tip=null;try{tip=window.BDS_AT7&&BDS_AT7.weekTry()}catch(e){}
    // Sprint 16: Sprint 14–15–16 atölyelerinden bu ayın işleri (yalnız bu cihazdaki kayıtlar)
    const ex=[];try{const inM=d=>{if(!d)return false;const q=typeof d==='number'?new Date(d):new Date(String(d).split('-').map((x,i)=>i?String(x).padStart(2,'0'):x).join('-')+'T12:00');return q>=mk};
      const a14=s.at14||{},a15=P.at15||{},a16=P.at16||{};
      const rd=Object.entries(a14.rd||{}).filter(([,d])=>inM(d)).map(([id])=>{const b=(typeof STORIES!=='undefined'?STORIES:[]).find(x=>x.id===id);return b?b.tr:id});
      if(rd.length)ex.push(`Okunan kitaplar: ${rd.join(', ')}`);if((a14.mz||[]).length)ex.push(`Müzem rafında ${a14.mz.length} buluntu`);
      if((a15.al||[]).length)ex.push(`Doğa Albümü'nde ${a15.al.length} fotoğraf`);const ml=(a15.mail||[]).filter(m=>inM(m.id));if(ml.length)ex.push(`Bu ay ${ml.length} mektup gönderdi`);
      const ro=Object.values(a15.ro||{}).reduce((n,x)=>n+x.length,0);if(ro)ex.push(`Ailenin sesiyle kaydedilmiş ${ro} kitap sayfası`);
      const fx=(a16.fx||[]).filter(x=>inM(x.t));if(fx.length)ex.push(`Tamir ettiği oyuncaklar: ${[...new Set(fx.map(x=>x.tr))].join(', ')}`);
      if(a16.sn)ex.push(`Şenlik Meydanı'nda ${a16.sn} şenlik kurdu`)}catch(e){}
    return {name:MON[new Date().getMonth()],neu,prev,fav:fav?(ROOM_TR[fav]||fav):null,favN:fav?vc[fav]:0,pas:pas.map(k=>ROOM_TR[k]||KS['ks:'+k.replace(/^ks:/,'')]||KS[k]||k),art,said,tip,ex}}
  let tab=0;
  function letterCard(){const wk=$r('pWk');if(!wk||!P)return;let c=$r('pAy');if(!c){wk.insertAdjacentHTML('afterend','<div class="card" id="pAy" data-pt="ozet"></div>');c=$r('pAy')}
    const m=month();const T=['Kelimeler','Atölyeler','Öneri'];
    const body=tab===0?(m.neu.length?`<div class="ay-w">${m.neu.slice(0,12).map(o=>`<span class="ay-c"><span class="ay-p">${svgOf(o.p)}</span><b lang="en">${esc(o.p.en)}</b><small>${esc(o.p.tr)}</small></span>`).join('')}</div>
        <p class="small" style="margin:6px 0 0">Bu ay ${m.neu.length} yeni kelime${m.prev?` (geçen ay ${m.prev})`:''}.</p>`:'<p class="small" style="margin:0">Bu ay henüz yeni kelime yok; boyadıkça, oynadıkça ve masal dinledikçe burada görünür.</p>')
      :tab===1?`<p style="margin:0 0 6px">En sevdiği atölye: <b>${m.fav?esc(m.fav)+` (${m.favN} kez)`:'henüz yok'}</b></p><p style="margin:0 0 6px">Bu ay pasaporta eklenen damgalar: <b>${m.pas.length?m.pas.map(esc).join(', '):'yok'}</b></p>
        <p style="margin:0 0 6px">Sanat Duvarı: bu ay <b>${m.art}</b> resim</p>${m.said.length?`<p style="margin:0">Kendi sesiyle söyledi: <b lang="en">${m.said.map(esc).join(', ')}</b></p>`:''}${m.ex.map(x=>`<p style="margin:6px 0 0">${esc(x)}</p>`).join('')}`
      :(m.tip?`<p style="margin:0 0 6px">🏠 ${esc(m.tip.tip)}</p><p class="small" style="margin:0">Kelimeler: <b lang="en">${esc(m.tip.words)}</b></p>`:'<p class="small" style="margin:0">Öneri için önce birkaç atölyeye girmesi yeterli.</p>');
    c.innerHTML=`<h3>Bu ay neler değişti? <small style="font-weight:500">${m.name}</small></h3>
      <div class="ay-tabs" role="group" aria-label="Mektup kartları">${T.map((t,i)=>`<button class="btn sm${i===tab?' on':''}" data-ayt="${i}" aria-pressed="${i===tab}">${t}</button>`).join('')}</div>
      <div class="ay-b">${body}</div><p class="small" style="margin:8px 0 0">Bu mektup yalnız bu telefonda hazırlandı, hiçbir yere gönderilmedi.</p>
      <div class="tools" style="justify-content:flex-start"><button class="btn sm" id="ayPrint">Yazdır</button><button class="btn sm" id="ayPng">Resim olarak kaydet</button></div>`}
  const E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function letterSvg(m){const nm=(P&&P.name)||'',W=m.neu.slice(0,12);let y=0;const rows=[];
    W.forEach((o,i)=>{const x=40+(i%6)*170,yy=200+Math.floor(i/6)*190;rows.push(`<g transform="translate(${x},${yy})"><rect width="150" height="170" rx="18" fill="#fff" stroke="#1d2a6b" stroke-width="3"/><svg x="25" y="10" width="100" height="100" viewBox="0 0 300 300">${(svgOf(o.p).match(/<svg[^>]*>([\s\S]*)<\/svg>/)||[])[1]||''}</svg><text x="75" y="135" text-anchor="middle" font-size="22" font-weight="700" fill="#1d2a6b">${E(o.p.en)}</text><text x="75" y="158" text-anchor="middle" font-size="17" fill="#3a3f63">${E(o.p.tr)}</text></g>`)});
    y=200+Math.ceil(Math.max(1,W.length)/6)*190+20;
    const lines=[`En sevdiği atölye: ${m.fav?m.fav+' ('+m.favN+' kez)':'henüz yok'}`,`Pasaporta eklenen damgalar: ${m.pas.length?m.pas.join(', '):'yok'}`,`Sanat Duvarı: bu ay ${m.art} resim`].concat(m.said.length?[`Kendi sesiyle söyledi: ${m.said.join(', ')}`]:[]).concat(m.ex||[]).concat(m.tip?[`Gelecek ay için: ${m.tip.tip}`]:[]);
    const H=y+lines.length*38+80;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="${H}" viewBox="0 0 1100 ${H}" font-family="Fredoka, Trebuchet MS, sans-serif"><rect width="1100" height="${H}" fill="#fffdf7"/>
      <text x="40" y="70" font-size="40" font-weight="700" fill="#1d2a6b">Bu ay neler değişti?</text><text x="40" y="110" font-size="22" fill="#3a3f63">${E(m.name)}${nm?' · '+E(nm):''} · Bu ay ${m.neu.length} yeni kelime</text>
      <text x="40" y="170" font-size="26" font-weight="700" fill="#1d2a6b">Yeni kelimeler</text>${rows.join('')}
      ${lines.map((l,i)=>`<text x="40" y="${y+30+i*38}" font-size="22" fill="#1d2a6b">${E(l)}</text>`).join('')}
      <text x="40" y="${H-30}" font-size="16" fill="#3a3f63">Yalnız bu telefonda hazırlandı, hiçbir yere gönderilmedi. · Boya Duy Söyle</text></svg>`}
  document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const b=t.closest('#pAy [data-ayt]');if(b){tab=+b.dataset.ayt;letterCard();return}
    if(t.closest('#ayPrint')){const m=month(),w=window.open('','_blank');if(!w){toast('Yazdırma penceresi açılamadı');return}w.document.write(`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Bu ay neler değişti?</title><style>body{margin:16px}svg{width:100%;height:auto}</style></head><body>${letterSvg(m)}</body></html>`);w.document.close();setTimeout(()=>{try{w.print()}catch(x){}},300);return}
    if(t.closest('#ayPng')){const m=month(),sv=letterSvg(m),H=+(sv.match(/height="(\d+)"/)||[0,900])[1];
      svgPng(sv,1100,H).then(blob=>{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='aylik-mektup-'+(new Date().getMonth()+1)+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);toast('Mektup resim olarak kaydedildi')}).catch(()=>toast('Kaydedilemedi'))}});
  window.BDS_KRAF={words,month,render,letterSvg};
})();
