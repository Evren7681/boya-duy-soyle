// Hızlı birim testleri (tarayıcısız, ~1 sn): saf modüller — terzi-kuafor, sihirli-garaj, varlik, tahmin, yol, masal doğrulama, studio-tara.
// Her modül DOM'a dokunmadığı için node vm içinde boş bir window ile yüklenir.
const vm=require('vm'),fs=require('fs'),path=require('path'),os=require('os');const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
(async()=>{const errs=[];const ok=(c,m)=>{if(!c)errs.push(m)};const t0=Date.now();
  const W={console,Math,Date,JSON,setTimeout,clearTimeout};W.window=W;W.self=W;vm.createContext(W);
  for(const f of ['paket.js','terzi-kuafor.js','sihirli-garaj.js','tahmin.js','yol.js','bakim.js','teraryum.js'])vm.runInContext(R(f),W,{filename:f});
  const noNaN=(s,m)=>ok(typeof s==='string'&&s.length>50&&!/NaN|undefined/.test(s),m+': SVG bozuk');
  // ---- Terzi ----
  {const T=W.Terzi,ids=T.PARTS.crown.items.map(x=>x.id);
    for(const k of ['none','crown','tiara','wreath','beret','helmet','sleepcap'])ok(ids.includes(k),'terzi: başlık yok '+k);
    const y=T.itemsFor('crown',true).map(x=>x.id);ok(y.includes('beret')&&!y.includes('helmet'),'terzi: 3–4 yaş başlık süzgeci: '+y);
    ok(T.phrase('crown','beret',{en:'yellow',tr:'sarı'},'flat').en==='Golden artist beret!','terzi: altın bere cümlesi');
    ok(T.phrase('crown','helmet',{en:'blue',tr:'mavi'},'flat').en==='A blue space helmet!','terzi: kask cümlesi');
    ok(T.phrase('crown','none').tr==='Başlık yok, tamam!','terzi: "yok" cümlesi: '+T.phrase('crown','none').tr);
    for(const k of ids){const L=T.newLook('bobo');L.out.crown={id:k,c:'#e53935',t:'flat'};const s=T.svg(L,{uid:'u'+k});noNaN(s,'terzi '+k);if(k!=='none')ok(/tk-crown/.test(s),'terzi: '+k+' çizilmedi')}
    ok(T.shade('#808080',0.5)==='#c0c0c0'&&T.shade('#808080',-0.5)==='#404040','terzi: shade')}
  // ---- Uyarlanır zorluk (bakim.js, Sprint 6) ----
  {const B=W.Bakim;let r=null;for(let i=0;i<4;i++)r=B.zorluk(r,false);ok(r.lv===-1,'zorluk: 4 yanlışta kolaylaşmadı '+r.lv);
    let q=null;for(let i=0;i<6;i++)q=B.zorluk(q,true);ok(q.lv===1,'zorluk: 6 doğruda zorlaşmadı '+q.lv);
    ok(B.secenek(true,0)===2&&B.secenek(true,1)===3&&B.secenek(true,-1)===2,'zorluk: 3–4 yaş seçenek 2–3');ok(B.secenek(false,-1)===3&&B.secenek(false,1,4)===4,'zorluk: büyük seçenek');
    ok(B.ipucu(-1)===1&&B.ipucu(0)===2&&B.ipucu(1)===3,'zorluk: ipucu eşiği');ok(B.choices(B.HAIR,'comb',{n:3,seed:4}).length===3&&B.choices(B.HAIR,'comb',{n:3,seed:4}).some(c=>c.id==='comb'),'zorluk: n seçenek / doğru alet yok')}
  // ---- Teraryum saf modülü ----
  {const T=W.Teraryum;ok(T&&T.DEC.length>=5&&T.DEC.every(d=>d.id&&d.en&&d.tr&&d.b.length===4),'teraryum: süs verisi');
    const sc={terrarium:'<svg viewBox="0 0 800 500" role="img"><g id="terrarium-creatures-layer"></g></svg>'};ok(/ter-svg/.test(T.sahne({scenes:sc})),'teraryum: eski sahne')}
  // ---- Garaj ----
  {const G=W.Garaj,a=G.newCar('firetruck',{seed:7}),b=G.newCar('firetruck',{seed:7});
    ok(JSON.stringify(a)===JSON.stringify(b),'garaj: aynı tohum aynı araç değil');ok(G.dirty(a)===5&&G.newCar('digger',{seed:2,young:1}).mud.length===3,'garaj: çamur sayısı');
    const m=a.mud[0];ok(G.rub(a,'sponge',m.x,m.y)&&m.s==='foam','garaj: sünger köpürtmedi');G.rub(a,'water',m.x,m.y);ok(m.s==='clean','garaj: su durulamadı');
    ok(G.rub(a,'sponge',-500,-500)===null,'garaj: uzak dokunuş leke temizledi');
    let n=0;while(G.turn(a)&&n<10)n++;ok(G.fixed(a)&&n===a.need,'garaj: anahtar turu '+n);
    for(const v of G.VEH){const c=G.newCar(v.id,{seed:1});noNaN(G.svg(c,{uid:'g'+v.id}),'garaj '+v.id);ok(/^[A-Z]/.test(G.colorPhrase(c,{en:'red',tr:'kırmızı'}).en),'garaj: cümle '+v.id)}
    ok(G.track(2).stops.length===2&&G.track(9).stops.length===3,'garaj: pist durakları')}
  // ---- Tahmin ----
  {const H=W.Tahmin,circ=[...Array(40)].map((_,i)=>[100+60*Math.cos(i/39*2*Math.PI),100+60*Math.sin(i/39*2*Math.PI)]);
    ok(H.guess([])===null,'tahmin: boş çizim');const g=H.guess([circ]);ok(g&&typeof g==='object','tahmin: daire tahmini yok');
    const s=H.shape(circ);ok(s&&s.diag>100,'tahmin: şekil ölçüsü');ok(H.rdp(circ,4).length<circ.length,'tahmin: rdp sadeleştirmedi')}
  // ---- Yol ----
  {const Y=W.Yol,N=Y.next('free');ok(N&&N.again&&N.idea,'yol: Bitti kartları');ok(Y.next('yok')===null,'yol: bilinmeyen tür');
    ok(Y.idleTarget({screen:'draw',ink:true})==='#dwDone'&&Y.idleTarget({screen:'zzz'})===null,'yol: işaret parmağı hedefi');
    ok(Y.idleTarget({screen:'kesif'})==='.ks-item:not(.on)'&&Y.idleTarget({screen:'kukla',kkSel:true})==='#kkGoStage'&&Y.idleTarget({screen:'kukla',kkStage:true})==='.kk-p'&&/a7-room/.test(Y.idleTarget({screen:'at7'})),'yol: yeni ekranlarda işaret parmağı');
    const pool=[...Array(12)].map((_,i)=>({id:'p'+i,en:'cat'+i,tr:'kedi'+i,th:'animals'}));const S=Y.suggest('zzzz',pool,{seed:'a'});ok(Array.isArray(S)&&S.length===3,'yol: 3 öneri');
    ok(JSON.stringify(Y.suggest('zzzz',pool,{seed:'a'}))===JSON.stringify(S),'yol: öneri kararlı değil')}
  // ---- Masal doğrulama (drop masalı) ----
  {const PT=W.BDS_PLAYABLE_TALES,tale=JSON.parse(R('src/assets-pack/studio-drops/drop-01-bobo-hepsi/bobo-kayip-gokkusagi-masali.json'));
    const v=PT.validateTale(tale);ok(v===true||(v&&v.ok)||(Array.isArray(v)&&!v.length),'masal: drop masalı geçersiz: '+JSON.stringify(v));
    const bad=JSON.parse(JSON.stringify(tale));bad.pages=bad.pages.slice(0,2);bad.choices=[bad.choices[0]];const vb=PT.validateTale(bad);ok(!(vb===true||(vb&&vb.ok)||(Array.isArray(vb)&&!vb.length)),'masal: bozuk masal geçti');
    PT.registerTales([tale]);ok(PT.getTaleById('bobo_lost_rainbow')&&PT.allTales().length>=21,'masal: kayıt');PT.registerTales([tale]);ok(PT.allTales().filter(t=>t.id==='bobo_lost_rainbow').length===1,'masal: iki kez kaydedildi')}
  // ---- Varlık çözücü ----
  {const V={console};V.window=V;V.self=V;V.BDS_STUDIO={v:1,items:{'bobo/idle_wave':{u:'studio/bobo/idle_wave.12345678.webp',w:640,h:640,t:'webp',pre:1},'garage/firetruck_hero_svg':{u:'studio/garage/x.svg',w:400,h:400,t:'svg',hs:[{id:'a',x:5,y:6,en:'wheel',tr:'tekerlek'}]}},
      slots:{'bobo/painter_wave':{hs:[{id:'beret',x:45,y:24,en:'beret',tr:'bere'}]}}};vm.createContext(V);vm.runInContext(R('varlik.js'),V);const K=V.Varlik;
    ok(K.has('bobo/idle_wave')&&!K.has('bobo/thinking'),'varlık: has');ok(K.url('bobo/idle_wave')==='studio/bobo/idle_wave.12345678.webp','varlık: url');
    ok(K.img('bobo/thinking',{yedek:()=>'<b>kod</b>'})==='<b>kod</b>','varlık: yedek dönmedi');ok(/data-vk="bobo\/idle_wave"/.test(K.img('bobo/idle_wave')),'varlık: img');
    ok(/viewBox="0 0 320 320"/.test(K.svgWrap('bobo/idle_wave',{vb:'0 0 320 320'})),'varlık: svgWrap');ok(K.svgImage('yok/yok')==='','varlık: olmayan svgImage');
    ok(K.spots('bobo/painter_wave').length===1&&K.spots('garage/firetruck_hero_svg').length===1&&K.spots('yok/yok').length===0,'varlık: dokunma noktaları');
    let heard=null;K.onBroken(k=>heard=k);K.broken('bobo/idle_wave');ok(heard==='bobo/idle_wave','varlık: bozuk bildirimi')}
  // ---- studio-tara: yalnız masal JSON'lu drop, eksik görseller beklemede ----
  {const T=fs.mkdtempSync(path.join(os.tmpdir(),'birim-')),D=path.join(T,'src','drop-02-deneme');fs.mkdirSync(D,{recursive:true});fs.mkdirSync(path.join(T,'out'));
    fs.copyFileSync(path.join(__dirname,'../src/assets-pack/studio-drops/drop-01-bobo-hepsi/bobo-kayip-gokkusagi-masali.json'),path.join(D,'masal.json'));
    fs.writeFileSync(path.join(D,'drop.json'),JSON.stringify({files:[{fileName:'masal.json',assetSlot:'story.tale_x'},{fileName:'yok.jpg',assetSlot:'scene.rainbow_meadow',hotspots:[{id:'cloud',xPercent:10,yPercent:20,wordEn:'cloud',wordTr:'bulut'}]},{fileName:'a.png',assetSlot:'Kötü yuva'}]}));
    const {scan}=await import(path.join(__dirname,'../tools/studio-tara.mjs'));const S=await scan({src:path.join(T,'src'),dst:path.join(T,'out'),log:()=>{}});
    ok(S.tales.length===1,'tara: masal alınmadı');ok(S.pend.some(x=>/yok\.jpg/.test(x)),'tara: eksik görsel beklemede değil');ok(S.slots['scene/rainbow_meadow']&&S.slots['scene/rainbow_meadow'].hs.length===1,'tara: yuva noktası');
    ok(S.errs.some(e=>/geçersiz yuva/.test(e)),'tara: geçersiz yuva yakalanmadı');ok(!Object.keys(S.items).length,'tara: görsel yokken öğe çıktı');fs.rmSync(T,{recursive:true,force:true})}
  // ---- drop-02 şartnamesi + önizleme aracı: gerçek klasör, geçici çıktı ----
  {const T=fs.mkdtempSync(path.join(os.tmpdir(),'birim-on-')),out=path.join(T,'on.html');
    const {preview}=await import(path.join(__dirname,'../tools/studio-onizle.mjs'));const P=await preview({out,quiet:true});const H=fs.readFileSync(out,'utf8');
    ok(P.hatali===0,'önizleme: depodaki drop klasörlerinde hata var');ok(P.bekleyen>=15,'önizleme: drop-02 yuvaları bekleyen görünmedi ('+P.bekleyen+')');
    ['bobo/idle_wave','bobo/sleeping_blanket','scene/ocean_cove','scene/cloud_observatory'].forEach(k=>ok(H.includes('<code>'+k+'</code>'),'önizleme: '+k+' yok'));
    ok(/Masal sahnesi · 4 masal: [^<]*Kırmızı Elması/.test(H),'önizleme: sahnenin masalları yazmıyor');ok((H.match(/class="wh"/g)||[]).length>=P.bekleyen,'önizleme: "nerede" bilgisi eksik');
    const J=JSON.parse(fs.readFileSync(path.join(__dirname,'../src/assets-pack/studio-drops/drop-02-bobo-sahneler/drop.json'),'utf8'));
    for(const F of J.files.filter(f=>/^scene\./.test(f.assetSlot)))for(const h of F.hotspots){const inHero=h.yPercent>50&&h.xPercent>18&&h.xPercent<82;ok(!inHero,`drop-02: ${F.assetSlot}/${h.id} Umi/kahraman alanında`)}
    fs.rmSync(T,{recursive:true,force:true})}
  const ms=Date.now()-t0;ok(ms<15000,'birim testleri yavaş: '+ms+'ms');
  if(errs.length){console.error('BİRİM HATALARI:\n- '+errs.join('\n- '));process.exit(1)}console.log(`birim: tamam (${ms} ms)`)})().catch(e=>{console.error(e);process.exit(1)});
