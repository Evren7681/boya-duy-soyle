// Çocuk dostu dokunma: kaydırıp yenileme/yakınlaştırma/seçme koruması ve tüm çocuk ekranlarında ≥48×48 dokunma alanı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);
  const start=async(AGE,vp)=>{const ctx=await b.newContext({viewport:vp,hasTouch:true});const p=await ctx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,openDraw,openPic,openMtrace,openDstory,KIDS,DRAW_SCR}}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${AGE}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${AGE}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');return p};
  const open=(p,id)=>p.evaluate(i=>{if(i==='draw')__t.openDraw('free');else if(i==='color')__t.openPic('cat');else if(i==='mtrace')__t.openMtrace('cat');else if(i==='dstory')__t.openDstory('river');else __t.show(i,{tab:1})},id);
  // 1) koruma
  {const p=await start('5',{width:390,height:844});
    const ob=await p.evaluate(()=>[getComputedStyle(document.documentElement).overscrollBehaviorY,getComputedStyle(document.body).overscrollBehaviorY]);if(ob.some(x=>x!=='none'))fail('kaydırıp yenileme koruması yok: '+ob);
    for(const [id,cv] of [['draw','#dwC'],['color','#page'],['mtrace','#mzC'],['dstory','#dsC']]){
      await open(p,id);await p.waitForTimeout(300);
      const r=await p.evaluate(sel=>{const h=document.documentElement,c=document.querySelector(sel),bs=getComputedStyle(document.body);
        const ev=(t,o)=>{const e=new Event(t,Object.assign({cancelable:true,bubbles:true},o));c.dispatchEvent(e);return e.defaultPrevented};
        let pinch=false;try{const T=(id,x)=>new Touch({identifier:id,target:c,clientX:x,clientY:100});const e=new TouchEvent('touchmove',{cancelable:true,bubbles:true,touches:[T(1,50),T(2,150)]});c.dispatchEvent(e);pinch=e.defaultPrevented}catch(x){pinch='yok:'+x.message}
        return {drawing:h.classList.contains('drawing'),body:bs.touchAction,canvas:c&&getComputedStyle(c).touchAction,sel:bs.userSelect||bs.webkitUserSelect,gesture:ev('gesturestart'),menu:ev('contextmenu'),pinch}},cv);
      if(!r.drawing)fail(id+': çizim koruması açılmadı');if(!/pan-x pan-y/.test(r.body))fail(id+': sayfada yakınlaştırma kapalı değil: '+r.body);
      if(r.canvas!=='none')fail(id+': çizim alanı kaydırmaya açık: '+r.canvas);if(r.sel!=='none')fail(id+': uzun basınca seçme açık');
      if(!r.gesture)fail(id+': iOS yakınlaştırma hareketi engellenmedi');if(!r.menu)fail(id+': uzun basma menüsü engellenmedi');if(r.pinch!==true)fail(id+': iki parmak hareketi engellenmedi: '+r.pinch)}
    // ebeveyn alanında metin seçilebilir ve yakınlaştırılabilir
    await p.evaluate(()=>__t.show('settings'));await p.waitForTimeout(200);
    const par=await p.evaluate(()=>{const t=document.querySelector('#settings.on p');return [document.documentElement.classList.contains('kid'),getComputedStyle(document.body).touchAction,t?getComputedStyle(t).userSelect:'p yok']});
    if(par[0]||par[1]!=='auto'||par[2]==='none')fail('ebeveyn ekranında koruma kalmış: '+par);
    await p.close()}
  // 2) ≥48×48 dokunma alanı, üst üste binme yok
  for(const [AGE,vp] of [['3',{width:360,height:740}],['6',{width:390,height:844}],['5',{width:1180,height:820}]]){
    const p=await start(AGE,vp);const ids=await p.evaluate(()=>__t.KIDS);
    for(const id of ids){await open(p,id).catch(()=>{});await p.waitForTimeout(220);
      const bad=await p.evaluate(i=>{const s=document.querySelector('.scr.on');if(!s||s.id!==i)return [];const out=[];
        s.querySelectorAll('button,a[href],[role=button],input:not([type=hidden]),select').forEach(e=>{if(!e.offsetParent||e.closest('.jr-crit'))return;const q=e.getBoundingClientRect();if(!q.width||!q.height||q.bottom<0||q.top>innerHeight*3)return;
          const d=(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/)[0]:'')+(Object.keys(e.dataset)[0]?`[data-${Object.keys(e.dataset)[0]}]`:'');
          if(q.width<47.5||q.height<47.5)out.push(`${d} ${Math.round(q.width)}x${Math.round(q.height)}`);
          else if(q.top>=0&&q.bottom<=innerHeight&&q.left>=0&&q.right<=innerWidth){const x=q.left+q.width/2,y=q.top+q.height/2,h=document.elementFromPoint(x,y);if(h&&!e.contains(h)&&!h.contains(e)&&h.closest('.scr')===s&&(h.matches('button,a,[role=button],input')||h.closest('button')))out.push(`${d} başka düğmenin altında`)}});
        return out},id);
      if(bad.length)fail(`${AGE} yaş ${vp.width}px ${id}: `+[...new Set(bad)].slice(0,4).join(' | '))}
    await p.close()}
  await b.close();await srv.stop();
  if(errs.length){console.error('HATA:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: çizim ekranlarında kaydırma/yakınlaştırma/seçme/uzun basma engelli, ebeveyn alanı serbest; 3 boyutta tüm çocuk ekranlarında düğmeler ≥48px ve üst üste binmiyor.')})();
