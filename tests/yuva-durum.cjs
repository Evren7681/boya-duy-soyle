// Görsel yuva kaydı (tools/studio-durum.mjs): bilinen her yuva tek listede; durum studio / bekliyor / yedek.
// Bobo'nun 10 pozu ve 6 masal sahnesi listede olmalı; bağlı görsel "studio", drop.json'da bekleyen "bekliyor" görünmeli.
const path=require('path');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  const {durum}=await import(path.join(__dirname,'../tools/studio-durum.mjs'));const {satir,ozet}=await durum();
  const by=Object.fromEntries(satir.map(s=>[s.yuva,s]));
  const bobo=satir.filter(s=>s.yuva.startsWith('bobo/')).length,scene=satir.filter(s=>s.yuva.startsWith('scene/')&&s.kaynak.includes('masal sahnesi')).length;
  if(bobo<10)fail('Bobo pozları eksik: '+bobo);if(scene<6)fail('masal sahneleri eksik: '+scene);
  if(!by['garage/firetruck_hero_svg']||by['garage/firetruck_hero_svg'].durum!=='studio')fail('bağlı garaj görseli "studio" değil');
  if(!by['bobo/idle_wave']||by['bobo/idle_wave'].durum!=='bekliyor')fail('drop-02 pozu "bekliyor" değil');
  if(!satir.some(s=>s.durum==='yedek'))fail('yedek çizimle çalışan yuva görünmüyor (terzi aksesuarları)');
  if(ozet.toplam!==ozet.studio+ozet.bekliyor+ozet.yedek)fail('özet tutmuyor');
  for(const s of satir)if(!/^[a-z]+\/[a-z0-9_]+$/.test(s.yuva))fail('geçersiz yuva adı: '+s.yuva);
  if(errs.length){console.error('YUVA DURUMU:\n- '+errs.join('\n- '));process.exit(1)}
  console.log(`yuva-durum: tamam (${ozet.toplam} yuva: ${ozet.studio} stüdyo, ${ozet.bekliyor} bekliyor, ${ozet.yedek} yedek)`)})().catch(e=>{console.error(e);process.exit(1)});
