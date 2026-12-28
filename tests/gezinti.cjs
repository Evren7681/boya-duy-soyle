// Sprint 1 · Otomatik gezinti testi: tüm ana ekranları ve her bölümden en az bir etkinliği 4 görünümde (telefon 390, dar telefon 360,
// tablet dikey, tablet yatay), 4 ve 6 yaş profilleriyle açar. Arar: kırpılan ya da harf harf bölünen yazı, konsol hata/uyarısı,
// kırık görsel, 500 ms'den uzun boş ekran. Her ekranın görüntüsünü .test-cikti/gezinti/ altına kaydeder, bulguları gezinti.json'a yazar.
// GEZINTI_RAPOR=1 ile bulgu olsa da çıkış kodu 0 (yalnız rapor). Ekran seçimi: GEZINTI_EKRAN=color,games
// Sprint 35: test süresi için iki parçaya bölünür (denetim aynı). TEST_PARCA="k/n" yalnız k. parçayı tarar; liste içinde bu dosya 1/2'yi,
// eşi <ad>-2.cjs 2/2'yi çalıştırır. Tek başına bütün tarama: TEST_PARCA=hepsi node tests/<ad>.cjs
const PARCA=(()=>{const v=process.env.TEST_PARCA||'1/2';if(v==='hepsi')return null;const m=/^(\d+)\/(\d+)$/.exec(v);return m?[+m[1],+m[2]]:null})();
const benim=i=>!PARCA||i%PARCA[1]===PARCA[0]-1;const PAD=PARCA?` (parça ${PARCA[0]}/${PARCA[1]})`:'';
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
const OUT=path.join(__dirname,'..','.test-cikti','gezinti');fs.mkdirSync(OUT,{recursive:true});
const VPS=[['tel',390,844],['dar',360,740],['tabd',820,1180],['taby',1180,820],['taby2',1366,1024]];const AGES=[4,6];
// [ad, açan kod (sayfada çalışır), beklenen ekran]; ekranı açan uygulama işlevleri (show/open*) kullanılır
const EKRAN=[['hub',"show('hub')",'hub'],['home',"show('home')",'home'],['color',"openPic('grasshopper')",'color'],['atelier',"show('atelier')",'atelier'],
  ['draw',"openDraw()",'draw'],['mix',"show('mix')",'mix'],['lines',"openLines()",'lines'],['album',"show('gallery')",'album'],['listen',"show('listen')",'listen'],
  ['path',"show('path')",'path'],['unit',"openUnit((prof().age<5?PRE_UNITS:UNITS)[0])",'unit'],['games',"show('games')",'games'],['fun',"startRun('count')",'fun'],
  ['tales',"show('tales')",'tales'],['kesif',"show('kesif')",'kesif'],['kukla',"show('kukla')",'kukla'],['at7',"show('at7')",'at7'],['at8',"show('at7');BDS_AT7.open('geri')",'at7'],['tale',"openTale(TALES[0].id)",'tale'],['ptale',"openPtale(BDS_PLAYABLE_TALES.allTales()[0].id)",'ptale'],
  ['terra',"show('terra')",'terra'],['values',"show('values')",'values'],['value',"openValue(VALUES[0].id)",'value'],['feel',"show('feel')",'feel'],
  ['mtrace',"openMtrace(STEP_PICS[0])",'mtrace'],['dstory',"openDstory('river')",'dstory'],['tailor',"openTailor()",'tailor'],['world',"openWorld('farm')",'world'],
  ['jobs',"openJobs()",'jobs'],['garage',"openGarage()",'garage'],['tell',"openTell()",'tell'],['guess',"openGuess()",'guess'],['mystory',"openMyStory()",'mystory'],
  ['move',"openMove()",'move'],['calm',"show('calm')",'calm'],['song',"openSong(SONGS[0].id)",'song'],['story',"openStory(STORIES[0].id)",'story'],
  ['hunt',"openHunt()",'hunt'],['duel',"openDuel()",'duel'],['num',"openNum()",'num'],['pix',"openPix()",'pix'],['dots',"openDots()",'dots'],
  ['talk',"show('talk')",'talk'],['voice',"show('voice')",'voice'],['who',"show('who')",'who'],['parent',"show('parent')",'parent'],['settings',"show('settings')",'settings'],
  ['oda',"show('games');setTimeout(()=>{const g=document.getElementById('k3OdaGo');if(g)g.click();setTimeout(()=>{const k=document.querySelector('#k3Oda [data-k3grup]');if(k)k.click();setTimeout(()=>{const r=document.querySelector('#k3Oda [data-k3oda]');if(r)r.click()},60)},60)},400)",'#k3Oda']];
const SEC=(process.env.GEZINTI_EKRAN||'').split(',').filter(Boolean);
// Sayfada çalışan ölçüm: görünür yaprak yazılar; kesen kutu (overflow gizli ata ya da ekran dışı), kelime içinden kırılma
function olc(hedef){const root=hedef.startsWith('#')?document.querySelector(hedef):document.getElementById(hedef);if(!root)return {yok:1};
  const W=innerWidth,out=[];const kaydir=n=>{const s=getComputedStyle(n);return /(auto|scroll)/.test(s.overflowX)||/(auto|scroll)/.test(s.overflowY)};
  const vis=e=>{const s=getComputedStyle(e);return e.getClientRects().length&&s.visibility!=='hidden'&&s.opacity!=='0'};
  const yap=[...root.querySelectorAll('*')].filter(e=>{if(['SCRIPT','STYLE','SVG','svg','text','tspan','title','desc'].includes(e.tagName)||e.closest('svg'))return false;
    const t=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();return t.length>1&&vis(e)});
  for(const e of yap){const r=e.getBoundingClientRect();if(r.width<2||r.height<2)continue;const t=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim().replace(/\s+/g,' ');
    // ekrana sabitlenmiş öğeyi (Bitti gibi) üstündeki kutular kesmez
    let kes=null;const sabit=x=>{for(let n=x;n&&n!==document.body;n=n.parentElement)if(getComputedStyle(n).position==='fixed')return true;return false};
    if(!sabit(e))for(let n=e.parentElement;n&&n!==document.body;n=n.parentElement){if(kaydir(n))break;const s=getComputedStyle(n);
      if(s.overflow!=='visible'||s.overflowX!=='visible'){const q=n.getBoundingClientRect();if(r.right>q.right+2||r.left<q.left-2){kes='kutu';break}}}
    const s=getComputedStyle(e);if(!kes&&s.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+1)kes='üç nokta';
    if(!kes&&(s.overflow!=='visible')&&e.scrollWidth>e.clientWidth+2)kes='taşma';
    if(!kes&&(r.right>W+2||r.left<-2)){let sc=false;for(let n=e.parentElement;n;n=n.parentElement)if(kaydir(n)){sc=true;break}if(!sc)kes='ekran dışı'}
    if(!kes){// kelime içinden kırılma: bir kelimenin harfleri farklı satırlara düşüyor mu
      for(const tn of [...e.childNodes].filter(n=>n.nodeType===3)){const txt=tn.textContent;const re=/[^\s\-‐–]+/g;let m;while((m=re.exec(txt))){if(m[0].length<3)continue;const rg=document.createRange();rg.setStart(tn,m.index);rg.setEnd(tn,m.index+m[0].length);
        const ys=new Set([...rg.getClientRects()].filter(x=>x.width>0).map(x=>Math.round(x.top)));if(ys.size>1){kes='kelime bölündü: '+m[0];break}}if(kes)break}}
    if(kes)out.push({t:t.slice(0,40),neden:kes,sinif:(e.className&&e.className.baseVal===undefined?e.className:'')||e.tagName})}
  // Bitti düğmesi (ekrana sabit .fin) başka bir dokunma hedefinin ya da paletin üstüne biniyor mu?
  const fin=[...document.querySelectorAll('.scr.on .fin')].find(f=>f.offsetWidth&&!f.hidden&&getComputedStyle(f).display!=='none');
  if(fin){const a=fin.getBoundingClientRect();const ust=(x)=>{const q=x.getBoundingClientRect();return q.width>4&&q.height>4&&!(q.right<=a.left+1||q.left>=a.right-1||q.bottom<=a.top+1||q.top>=a.bottom-1)};
    for(const x of root.querySelectorAll('button,[role=button],.pal>*,.npal>*,input'))if(x!==fin&&!fin.contains(x)&&!x.contains(fin)&&vis(x)&&ust(x)&&(()=>{// örtüşen bölgede Bitti'nin hemen altında gerçekten bu öğe mi görünüyor?
        const q=x.getBoundingClientRect();const L=Math.max(a.left,q.left),R=Math.min(a.right,q.right),T=Math.max(a.top,q.top),B=Math.min(a.bottom,q.bottom);
        for(const [px,py] of [[(L+R)/2,(T+B)/2],[L+2,T+2],[R-2,B-2]]){const st=document.elementsFromPoint(px,py).filter(el=>el!==fin&&!fin.contains(el));if(st[0]&&(st[0]===x||x.contains(st[0])))return true}return false})()){out.push({t:(x.getAttribute('aria-label')||x.textContent||'').trim().slice(0,30),neden:'Bitti üstüne biniyor',sinif:x.className||x.tagName});break}}
  const img=[...root.querySelectorAll('img')].filter(i=>i.complete&&i.naturalWidth===0&&vis(i)).map(i=>i.getAttribute('src'));
  return {kirp:out,img}}
(async()=>{const U=await srv.start();const b=await chromium.launch();const bul=[];const sure=[];let n=0;
  for(const [age,[vn,w,h]] of AGES.flatMap(a=>VPS.map(v=>[a,v])).filter((_,i)=>benim(i))){const errs=[];const p=await open({b,U,errs,age,noHide:true,vp:{width:w,height:h}});
    const kon=[];p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')kon.push(m.type()+': '+m.text().slice(0,160))});
    await p.evaluate(()=>{window.BDS_APP.pk2&&window.BDS_APP.pk2();window.BDS_APP.pk4&&window.BDS_APP.pk4()});await p.waitForTimeout(1500);
    for(const [ad,kod,hedef] of EKRAN){if(SEC.length&&!SEC.includes(ad))continue;const k0=kon.length,e0=errs.length;
      // geçiş: açıcıyı çalıştır, hedef görünür ve içerikli olana kadar geçen süre (kare kare)
      const ms=await p.evaluate(async([kod,hedef])=>{const t0=performance.now();try{(0,eval)(kod)}catch(e){return -1}
        const dolu=()=>{const el=hedef.startsWith('#')?document.querySelector(hedef+'.on'):document.querySelector('#'+hedef+'.on');if(!el)return false;const r=el.getBoundingClientRect();
          return r.height>40&&[...el.querySelectorAll('button,svg,canvas,img,h1,h2,h3,p')].some(x=>{const q=x.getBoundingClientRect();return q.width>8&&q.height>8&&q.top<innerHeight})};
        while(performance.now()-t0<4000){await new Promise(r=>requestAnimationFrame(()=>r()));if(dolu())return Math.round(performance.now()-t0)}return 9999},[kod,hedef]);
      await p.waitForTimeout(hedef==='#k3Oda'?900:450);
      const r=await p.evaluate(olc,hedef);const tag=`${age}y/${vn}/${ad}`;n++;sure.push([tag,ms]);
      if(ms<0)bul.push({tag,tur:'açılamadı'});else if(ms>500)bul.push({tag,tur:'boş ekran',ms});
      if(r.yok)bul.push({tag,tur:'ekran yok'});else{for(const k of r.kirp)bul.push({tag,tur:'kırpılan yazı',...k});for(const i of r.img)bul.push({tag,tur:'kırık görsel',src:i})}
      for(const c of kon.slice(k0))bul.push({tag,tur:'konsol',m:c});for(const e of errs.slice(e0))bul.push({tag,tur:'sayfa hatası',m:String(e).slice(0,160)});
      await p.screenshot({path:path.join(OUT,`${age}y-${vn}-${ad}.png`)}).catch(()=>{});
      await p.evaluate(()=>{const o=document.getElementById('k3Oda');if(o){o.classList.remove('on');o.innerHTML=''}try{stopGame()}catch(e){}});}
    await p.close()}
  await b.close();srv.stop();
  const ozet={ekran:n,bulgu:bul.length,tur:bul.reduce((a,x)=>(a[x.tur]=(a[x.tur]||0)+1,a),{}),enYavas:sure.slice().sort((a,b)=>b[1]-a[1]).slice(0,10)};
  fs.writeFileSync(path.join(OUT,'..',PARCA?`gezinti-${PARCA[0]}.json`:'gezinti.json'),JSON.stringify({ozet,bul,sure},null,1));
  if(bul.length){console.error(`gezinti: ${n} ekran, ${bul.length} bulgu ${JSON.stringify(ozet.tur)}\n - `+bul.slice(0,40).map(x=>x.tag+' · '+x.tur+' · '+(x.t||x.m||x.src||x.ms||'')+(x.neden?' ('+x.neden+')':'')).join('\n - '));
    process.exit(process.env.GEZINTI_RAPOR?0:1)}
  console.log(`gezinti: tamam${PAD} (${n} ekran, en yavaş ${ozet.enYavas[0]&&ozet.enYavas[0].join(' ')} ms)`);process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
