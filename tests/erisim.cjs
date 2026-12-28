// Sprint 12 · erişilebilirlik taraması (axe-core, yerel dosya; ağ yok). Bütün çocuk ekranları + atölye odaları + Keşif sekmeleri + Kukla sahnesi,
// açık ve koyu temada, 6 ve 3 yaşta. Kurallar: renk kontrastı, düğme/bağlantı adı, resim metni, form etiketi → ihlal 0.
// 3 yaşta ayrıca: her çocuk ekranında görünür 🏠 Ana ekran düğmesi (kaybolma yok); yeni ekranlarda (atölyeler, Keşif, Kukla) içerik düğmeleri ≥ 96 px,
// görünür yazısı olan düğme simge de taşır. ERISIM_LISTE=1 bütün ihlalleri yazar.
// Sprint 35: test süresi için iki parçaya bölünür (denetim aynı). TEST_PARCA="k/n" yalnız k. parçayı tarar; liste içinde bu dosya 1/2'yi,
// eşi <ad>-2.cjs 2/2'yi çalıştırır. Tek başına bütün tarama: TEST_PARCA=hepsi node tests/<ad>.cjs
const PARCA=(()=>{const v=process.env.TEST_PARCA||'1/2';if(v==='hepsi')return null;const m=/^(\d+)\/(\d+)$/.exec(v);return m?[+m[1],+m[2]]:null})();
const benim=i=>!PARCA||i%PARCA[1]===PARCA[0]-1;const PAD=PARCA?` (parça ${PARCA[0]}/${PARCA[1]})`:'';
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');const fs=require('fs'),path=require('path');
const AXE=fs.readFileSync(path.join(__dirname,'..','node_modules','axe-core','axe.min.js'),'utf8');
const SKIP=/^(welcome|register|login|pwreset|setup|wiz|gate|parent|settings|who|hub)$/;   // ebeveyn/kurulum ekranları ayrı; ana ekranın kendisi gezinmedir
const NEW=/^(at7|kesif|kukla|kraf)$/;
const NOHOME=/^(journey|stop|night)$/;
// 3 yaşta dokunarak ulaşılan ekranlar (Sprint 13 gezinti taraması): yazısız gezinme kuralı bunlarda da geçerli
const YOUNG=/^(album|home|tales|atelier|listen|calm|kahraman|tema|feel|mtrace|draw|color|tale|fun|path|games|values|ptale|jobs|dstory|mystory|world|terra|tailor|garage|unit|mix|move|song|story|value)$/;   // harita kendisi ana gezinme; akşam kapanışı (dur, gece) bilerek dönüşsüz: ebeveyn açar
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();let nScan=0;
  for(const [age,dark] of [[6,false],[6,true],[3,false],[3,true]].filter((_,i)=>benim(i))){const tag=`${age} yaş ${dark?'koyu':'açık'}`;
    const p=await open({b,U,errs,age,noHide:true});
    await p.evaluate(async d=>{await BDS_GEC.ready;document.documentElement.dataset.theme=d?'dark':'light'},dark);await p.addScriptTag({content:AXE});
    const scan=async(nm)=>{nScan++;const r=await p.evaluate(async()=>{const s=document.querySelector('.scr.on');if(!s)return [];const x=await axe.run(s,{runOnly:['color-contrast','button-name','image-alt','label','link-name','aria-valid-attr','aria-allowed-attr']});
        return x.violations.flatMap(v=>v.nodes.map(n=>v.id+' '+n.target.join(' ')+' '+((n.any[0]||{}).message||'').replace(/^Element has /,'').slice(0,120)))});
      r.forEach(m=>fail(`${tag} ${nm}: ${m}`))};
    const kid=async(nm,isNew,noHome,young)=>{if(age!==3)return;const r=await p.evaluate(([isNew,noHome,young])=>{const R=document.querySelector('.scr.on');const out=[];if(!R)return out;
        const home=[...document.querySelectorAll('.scr.on [data-go="home0"],.scr.on [data-go="home"],.scr.on .mapb,#tabbar [data-go="home0"]')].some(e=>e.getBoundingClientRect().width>0);if(!home&&!noHome)out.push('🏠 Ana ekran düğmesi yok');
        R.querySelectorAll('button,[role=button]').forEach(e=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1||e.closest('svg')||e.closest('.hdr'))return;const nm=(e.id||e.dataset.a7||e.className||'').toString().slice(0,30);
          const vis=!!(e.innerText||'').replace(/[\s\d/]+/g,'').trim(),ic=!!e.querySelector('svg,img,canvas,.qic,.blob,i[style*="background"],span[style*="background"]')||/[\p{Extended_Pictographic}\p{So}\u25C0-\u25C3\u25B6-\u25B9+]/u.test(e.innerText||'');
          if((isNew||young)&&vis&&!ic)out.push(`${nm}: yalnız yazı ("${(e.innerText||'').trim().slice(0,20)}")`);
          if(isNew&&!e.classList.contains('mapb')&&!e.matches('[role=tab],.ks-tab')&&Math.min(r.width,r.height)<95.5)out.push(`${nm} ${Math.round(r.width)}×${Math.round(r.height)} < 96px`)});return out},[isNew,!!noHome,!!young]);
      r.forEach(m=>fail(`${tag} ${nm}: ${m}`))};
    const ids=await p.evaluate(()=>[...document.querySelectorAll('.scr[id]')].map(s=>s.id));
    for(const id of ids.filter(i=>!SKIP.test(i))){await p.evaluate(i=>{try{__t.show(i)}catch(e){}},id);await p.waitForTimeout(id==='at7'?900:350);
      if(await p.evaluate(i=>!document.querySelector('#'+i+'.on'),id))continue;await scan(id);await kid(id,NEW.test(id),NOHOME.test(id),YOUNG.test(id))}
    // atölye odaları (iki raf)
    await p.evaluate(()=>__t.show('at7'));await p.waitForTimeout(900);
    for(const k of await p.evaluate(()=>[...document.querySelectorAll('#at7 .a7-room[data-a7]')].map(e=>e.dataset.a7))){
      await p.evaluate(k=>BDS_AT7.open(k),k);await p.waitForTimeout(700);await scan('atölye '+k);await kid('atölye '+k,true)}
    // Keşif sekmeleri
    await p.evaluate(()=>__t.show('kesif'));await p.waitForTimeout(600);await scan('keşif kapıları');
    /* Sprint 39 · K1: 3–4 yaşta eski odalar "Bütün odalar" arkasında; açıp hepsini tara */if(await p.$('#ksHepsi')){await p.click('#ksHepsi');await p.waitForTimeout(300);await scan('keşif bütün odalar')}
    for(const c of await p.evaluate(()=>[...document.querySelectorAll('#kesif [data-kscat]')].map(e=>e.dataset.kscat))){if(await p.isVisible('#ksDoors'))await p.click('#ksDoors');await p.click(`#kesif [data-kscat="${c}"]`);await p.waitForTimeout(250);await scan('keşif '+c)}
    // Kukla sahnesi
    await p.evaluate(()=>__t.show('kukla'));await p.waitForTimeout(600);
    if(await p.$('#kukla .kk-opt')){await p.click('#kukla .kk-opt');await p.click('#kkGoStage');await p.waitForTimeout(600);await scan('kukla sahne');await kid('kukla sahne',true)}
    await p.context().close()}
  await b.close();srv.stop();
  if(errs.length){console.log(`HATA erisim (${errs.length} ihlal, ${nScan} tarama):\n - `+(process.env.ERISIM_LISTE?errs:errs.slice(0,40)).join('\n - '));process.exit(1)}
  console.log(`erisim: tamam${PAD} (${nScan} ekran taraması: açık/koyu × 6/3 yaş; kontrast, düğme adı, resim metni, etiket 0 ihlal; 3 yaşta 🏠 ve 96 px)`)})().catch(e=>{console.error(e);process.exit(1)});
