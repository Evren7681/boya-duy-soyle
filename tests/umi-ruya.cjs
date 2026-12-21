// Sprint 9 · Umi'nin Rüyası: dün akşam "Umi'yi Uyut" yapıldıysa sabah ana ekranda rehber dünkü kelimelerden bir rüya anlatır; günde bir kez; ritüel yoksa çıkmaz.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs'),{said,clr}=open;
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  const WED=new Date(2026,11,23,9,10);
  const seed=(p,rit)=>P(p,rit=>{const d=new Date();d.setDate(d.getDate()-1);const k=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();__t.P.days[k]={sec:300,col:2,words:['cat','sun'],pics:['dog']};if(rit)__t.P.ritD=k;__t.save()},rit);
  const hub=async p=>{await P(p,()=>__t.show('home'));await P(p,()=>__t.show('hub'));await W(p,1400)};
  let p=await open({b,U,errs,age:5,noHide:true,time:WED,tag:'ritüel'});await seed(p,true);await clr(p);await hub(p);
  if(!(await p.isVisible('#ruya.on')))fail('rüya çıkmadı');else{
    const n=await p.locator('#ruya [data-mkw]').count();if(n<2||n>3)fail('rüyada kelime sayısı: '+n);
    await W(p,5600);const s=await said(p);if(!/I dreamed about you last night!/.test(s))fail('rüya sesli anlatılmadı: '+s);if(!/\b(cat|sun|dog)\b/.test(s))fail('rüya kelimeleri söylenmedi');
    const ok=await P(p,()=>{const r=document.getElementById('ryOk').getBoundingClientRect();return Math.min(r.width,r.height)});if(ok<64)fail('Günaydın düğmesi küçük: '+ok);
    await p.click('#ryOk');await W(p,200);if(await p.isVisible('#ruya.on'))fail('rüya kapanmadı')}
  await hub(p);if(await p.isVisible('#ruya.on'))fail('aynı gün ikinci rüya');
  await p.close();
  p=await open({b,U,errs,age:5,noHide:true,time:WED,tag:'ritüelsiz'});await seed(p,false);await hub(p);
  if(await p.isVisible('#ruya.on'))fail('ritüel yokken rüya çıktı');
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('umi-ruya: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('umi-ruya: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
