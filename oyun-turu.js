// oyun-turu.js · Sprint 32: oyun turundaki 13 yeni oyunun gövdesi app.js'ten taşındı (davranış aynı): bpopGame, feedGame, paintGame, countGame, oddGame, bubbleGame, whereGame, gpickGame, moreGame, addGame, patternGame, feelGame, habitatGame
// ve yalnız onların kullandığı yardımcılar. index.html'de ebeveyn-panel.js'ten hemen sonra yüklenir; app.js'in adlarını (GAMES, praise, win, nextRound …) doğrudan kullanır.
// app.js bu oyunları yalnız GAMES tablosundaki sarmalayıcılardan, oyun açılınca çağırır (bekçi: tests/atolye32.cjs). Oyun motoru ve ortak yardımcılar app.js'te kalır.
'use strict';
const tgt=pool=>{const w=run&&run.tw&&byId(run.tw);return w&&pool.includes(w)?w:shuf(pool)[0]};
const PRAISE=['Harika!','Süper!','Aferin!','Bravo!','Muhteşem!'];
const gPool=()=>{const ps=run&&run.pool?run.pool.map(gameP).filter(Boolean):[];return ps.length>=3?ps:agePics().filter(p=>p.th!=='numbers'&&p.th!=='shapes')};
const pickN=(pool,n,ex)=>shuf(pool.filter(p=>p!==ex&&(!ex||p.en!==ex.en))).slice(0,n);
function bpopGame(){const lv=glv('bpop'),pool=gPool(),k=ez(adK([2,3,4][lv-1])),need=[3,4,4][lv-1],words=lv>=3&&age()>=6;
  const t=shuf(pool)[0],set=[t,...pickN(pool,k-1,t)];let n=0,wrong=false;
  setQ('Kelime balonları',words?`Pop the word: ${t.en}!`:`Pop the ${t.en}!`,words?`"${t.en}" yazan balonları patlat!`:`${cap(t.tr)} balonlarını patlat!`);
  mover(-1,force=>{const p=force||Math.random()<.45?t:set[1+Math.floor(Math.random()*(set.length-1))],c=shuf(PAL.slice(0,7))[0].c;
    return{html:`<div class="pball">${balloonSvg(c)}${words?`<b>${p.en}</b>`:`<span>${svgOf(p)}</span>`}</div>`,label:p.en,p,after:el=>{if(!words)paintC(el.querySelector('span'),p);if(p===t)hintMark(el,t)}}},(it,items)=>{
    if(n>=need)return;
    if(it.o.p===t){zap(it,items);SFX.pop();n++;$('sc').textContent=`${n} / ${need}`;sayWord(t);if(n>=need){wordHit(t.id,wrong);setTimeout(win,900)}}
    else{if(!wrong){wrong=true;missed(t.id)}nope(it.el);SFX.no();sayWord(it.o.p);gHint(t,()=>[...$('arena').querySelectorAll('.fly.is-t:not(.pop)')],{bobo:false})}});
  $('arena').classList.add('big-fly','skyb');$('arena').insertAdjacentHTML('afterbegin',SKY_BG);$('sc').textContent=`0 / ${need}`}
const SKY_BG='<svg class="arena-bg" viewBox="0 0 400 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="340" cy="60" r="34" fill="#ffe082"/><circle cx="340" cy="60" r="52" fill="#ffe082" opacity=".3"/><g fill="#fff" opacity=".9"><ellipse cx="80" cy="80" rx="40" ry="16"/><ellipse cx="104" cy="68" rx="24" ry="18"/><ellipse cx="220" cy="150" rx="34" ry="13"/><ellipse cx="240" cy="140" rx="20" ry="14"/><ellipse cx="60" cy="250" rx="30" ry="11"/></g><path d="M0 370Q100 330 200 360T400 350V420H0Z" fill="#a5d6a7"/><path d="M0 395Q120 370 240 392T400 388V420H0Z" fill="#81c784"/></svg>';
const MONSTER=()=>{const r=ROY(),A=AVATARS.find(x=>x.id===r.id),y=r.id==='prince'?178:182;
  const body=A.svg.replace(/<circle cx="125" cy="\d+" r="10"[\s\S]*?stroke-linecap="round"\/>/,'');
  return `<svg viewBox="0 0 300 300" class="mon roy"><g class="mon-b">${body}<circle cx="125" cy="${y}" r="10" fill="#1d2a6b" class="mon-p"/><circle cx="175" cy="${y}" r="10" fill="#1d2a6b" class="mon-p"/><circle cx="128" cy="${y-3}" r="3" fill="#fff"/><circle cx="178" cy="${y-3}" r="3" fill="#fff"/></g><g class="mon-m" style="transform-origin:150px ${y+28}px"><path d="M124 ${y+24}Q150 ${y+62} 176 ${y+24}Z" fill="#c62828" stroke="#1d2a6b" stroke-width="6" stroke-linejoin="round"/><path d="M134 ${y+26}h32v6h-32z" fill="#fff"/></g></svg>`};
function feedGame(){const lv=glv('feed'),o=ez([2,3,4][lv-1]),reqN=[1,2,3][lv-1];
  const foods=agePics().filter(p=>{const g=grpOf(p);return g&&g.id==='g_food'}),up=gPool().filter(p=>foods.includes(p)),F=up.length>=o?up:foods;
  const A=arena('plain feed');const col=shuf(['#7cb342','#ab47bc','#29b6f6','#ff7043'])[0];let r=0,cur=null,wrong=false;
  A.innerHTML=`<div class="mon-w">${MONSTER()}<div class="mon-say" id="monSay"></div></div><div class="foods" id="foods"></div><div class="score" id="sc"></div>`;
  const ask=()=>{if(scr!=='fun')return;HT.reset();const opts=shuf(F).slice(0,o);cur=opts[0];wrong=false;
    $('foods').innerHTML=shuf(opts).map(p=>`<button class="cd up food" data-id="${p.id}" aria-label="${p.en}">${svgOf(p)}</button>`).join('');$('foods').querySelectorAll('.food').forEach(b=>paintC(b,byId(b.dataset.id)));
    $('monSay').textContent=`I want ${art(cur.en)} ${cur.en}!`;$('sc').textContent=`${r} / ${reqN}`;
    setQ(ROY().tr+' acıktı',`I want ${art(cur.en)} ${cur.en}!`,`${ROY().tr} ${cur.tr} istiyor!`)};
  A.onclick=e=>{const b=e.target.closest('.food');if(!b||!cur||b.classList.contains('eaten'))return;const p=byId(b.dataset.id),m=A.querySelector('.mon');
    if(p===cur){cur=null;b.classList.add('eaten');SFX.ok();m.classList.add('chomp');[.3,.48,.66].forEach(t=>tone(170,t,.1,'triangle',.12,80));wordHit(p.id,wrong);
      setTimeout(()=>{if(!m.isConnected)return;m.classList.remove('chomp');r++;$('sc').textContent=`${r} / ${reqN}`;
        if(r>=reqN){m.classList.add('happy');tone(120,0,.55,'triangle',.08,70);say('Yum yum! Thank you!');$('monSay').textContent='Yum yum! Thank you!';setTimeout(win,1800)}
        else{say(`Yum! ${cap(p.en)}!`);setTimeout(ask,1500)}},950)}
    else{if(!wrong){wrong=true;missed(cur.id)}nope(b);SFX.no();m.classList.remove('nope');void m.offsetWidth;m.classList.add('nope');say(`That is ${art(p.en)} ${p.en}.`);gHint(cur,`.food[data-id="${cur.id}"]`)}};
  ask()}
function paintGame(){const lv=glv('paint'),k=ez([2,3,5][lv-1]);const pool=gPool().filter(p=>keysOf(p).length);const p=tgt(pool);
  const cols=shuf(PAL.slice(0,8)).slice(0,k),c=cols[0];
  setQ('Boya bakalım',`Make the ${p.en} ${c.en}!`,`${cap(p.tr)} ${c.tr} olsun!`);
  const A=arena('plain');A.innerHTML=`<div class="hero pg-hero">${svgOf(p)}</div><div class="swatches">${shuf(cols).map(x=>`<button class="sw" data-c="${x.en}" style="--sw:${x.c}" aria-label="${x.en}">${lv===1?`<small>${x.en}</small>`:''}</button>`).join('')}</div>`;
  const H=A.querySelector('.pg-hero');paintWith(H,{});let ok=false,wrong=false;
  const fill=col=>{const f={};keysOf(p).forEach(q=>f[q]=col);paintWith(H,f)};
  A.onclick=e=>{const b=e.target.closest('.sw');if(!b||ok)return;const x=PAL.find(q=>q.en===b.dataset.c);
    if(x===c){ok=true;fill(c.c);H.classList.add('celebrate');SFX.paint(c.c);SFX.ok();wordHit(p.id,wrong);say(`Yes! ${cap(art(c.en))} ${c.en} ${p.en}!`);setTimeout(win,1800)}
    else{if(!wrong){wrong=true;missed(p.id)}fill(x.c);nope(b);SFX.no();say(`This is ${x.en}.`);gHint(p,`.sw[data-c="${c.en}"]`);setTimeout(()=>{if(!ok)paintWith(H,{})},1000)}}}
function countGame(){const lv=glv('count'),mx=Math.min([3,5,10][lv-1],cfg().cnt||10),o=ez(lv===1?2:3);const p=shuf(gPool())[0],n=1+Math.floor(Math.random()*mx);
  const nums=[n,...shuf([...Array(Math.max(mx,o))].map((_,i)=>i+1).filter(x=>x!==n)).slice(0,o-1)].sort((a,b)=>a-b);
  setQ('Kaç tane?',`How many ${plur(p.en)}?`,`Kaç tane ${p.tr} var? Dokunarak say!`);
  const A=arena('plain');A.innerHTML=`<div class="cnt-f n${n>6?'l':n>3?'m':'s'}">${[...Array(n)].map((_,i)=>`<button class="ci" aria-label="${p.en}">${svgOf(p)}<em></em></button>`).join('')}</div><div class="tiles">${nums.map(x=>`<button class="tile num" data-n="${x}">${x}</button>`).join('')}</div>`;
  A.querySelectorAll('.ci').forEach(b=>paintC(b,p));let c=0,ok=false,wrong=false;
  A.onclick=e=>{const ci=e.target.closest('.ci');if(ci){if(!ci.classList.contains('cnt')&&!ok){ci.classList.add('cnt');c++;ci.querySelector('em').textContent=c;sayNum(c);SFX.tap()}return}
    const b=e.target.closest('.num');if(!b||ok)return;const x=+b.dataset.n;
    if(x===n){ok=true;b.classList.add('ok');SFX.ok();wordHit(p.id,wrong);say(`Yes! ${cap(NUM[n-1])} ${n===1?p.en:plur(p.en)}!`);setTimeout(win,1900)}
    else{if(!wrong){wrong=true;missed(p.id)}nope(b);SFX.no();say('Count again!');gHint(p,`.num[data-n="${n}"]`)}}}
function oddGame(){const lv=glv('odd'),o=ez(lv===1?3:4,3),AP2=agePics().filter(p=>p.th!=='numbers'&&p.th!=='shapes');
  const subs=[...new Set(AP2.map(p=>p.th))].filter(s=>AP2.filter(p=>p.th===s).length>=o-1);const s=shuf(subs)[0],G=GROUPS.find(g=>g.subs.some(x=>x.id===s));
  const same=shuf(AP2.filter(p=>p.th===s)).slice(0,o-1);let cand=AP2.filter(p=>p.th!==s&&(lv>=3?grpOf(p)===G:grpOf(p)!==G));if(!cand.length)cand=AP2.filter(p=>p.th!==s);
  const odd=shuf(cand)[0];
  setQ('Hangisi farklı?','Which one is different?','Hangisi diğerlerinden farklı?');
  picks(shuf([odd,...same]),odd,()=>say(`Yes! The ${odd.en} is different!`),o===4?2:3)}
function bubbleGame(){const lv=glv('bubble'),need=[3,4,4][lv-1],pics=lv>=3;const pool=agePics().filter(p=>/^[a-z]/.test(p.en)&&p.th!=='numbers'&&p.th!=='shapes');
  const tp=tgt(pool),L=first(tp),others=shuf([...new Set(pool.map(first))].filter(x=>x!==L)).slice(0,lv===1?1:2);let n=0,wrong=false;
  setQ('Harf baloncukları',pics?`Pop the pictures that start with ${L}!`:`Pop the letter ${L}! ${L} is for ${tp.en}.`,pics?`${L} harfiyle başlayan resimleri patlat!`:`${L} harfli baloncukları patlat!`);
  mover(-1,force=>{const good=force||Math.random()<.45;let html,ok,p;
    if(pics){p=good?shuf(pool.filter(x=>first(x)===L))[0]:(shuf(pool.filter(x=>others.includes(first(x))))[0]||shuf(pool.filter(x=>first(x)!==L))[0]);ok=first(p)===L;html=`<div class="bub"><span>${svgOf(p)}</span></div>`}
    else{const l=good?L:shuf(others)[0];ok=l===L;p={l};html=`<div class="bub"><b>${l}</b></div>`}
    return{html,label:'bubble',ok,p,after:el=>{if(pics)paintC(el.querySelector('span'),p);if(ok)hintMark(el,tp)}}},(it,items)=>{
    if(n>=need)return;
    if(it.o.ok){zap(it,items);SFX.pop();n++;$('sc').textContent=`${n} / ${need}`;if(pics)sayWord(it.o.p);else sayLetter(L);if(n>=need){wordHit(tp.id,wrong);setTimeout(win,900)}}
    else{if(!wrong){wrong=true;missed(tp.id)}nope(it.el);SFX.no();if(pics)sayWord(it.o.p);else sayLetter(it.o.p.l);gHint(tp,()=>[...$('arena').querySelectorAll('.fly.is-t:not(.pop)')],{bobo:false})}});
  const A=$('arena');A.classList.add('sea','big-fly');$('sc').textContent=`0 / ${need}`;
  if(!pics){A.insertAdjacentHTML('beforeend',`<div class="bhint">${svgOf(tp)}<b>${L} is for ${tp.en}</b></div>`);paintC(A.querySelector('.bhint'),tp)}}
const WHERE={on:['on','üstünde'],under:['under','altında'],next:['next to','yanında'],in:['in','içinde']};
function whereScene(p,pos){const obj=(x,y,w)=>svgOf(p).replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${w}" `);
  const table=`<g stroke="#1d2a6b" stroke-width="5" stroke-linejoin="round"><rect x="60" y="128" width="180" height="18" rx="4" fill="#a1887f"/><path d="M80 146V266M220 146V266" stroke="#8d6e63" stroke-width="12" stroke-linecap="round"/></g>`;
  const boxB=`<path d="M74 170H226L210 192H90Z" fill="#e69a3c" stroke="#1d2a6b" stroke-width="5" stroke-linejoin="round"/>`,boxF=`<path d="M90 192H210V268H90Z" fill="#ffb74d" stroke="#1d2a6b" stroke-width="5" stroke-linejoin="round"/>`;
  const s=pos==='on'?table+obj(85,-4,132):pos==='under'?table+obj(100,154,104):pos==='next'?table+obj(204,150,104):boxB+obj(96,96,108)+boxF;
  return `<svg viewBox="0 0 300 290" class="where"><rect x="0" y="266" width="300" height="24" fill="#c5e1a5"/>${s}</svg>`}
function whereGame(){const lv=glv('where'),ks0=[['on','under'],['on','under','next'],['in','on','under','next']][lv-1],ks=ks0.slice(0,ez(ks0.length));
  const okIds=['cat','dog','ball','mouse','rabbit','bear','duck','frog','bird','apple','teddy','fish'];const pool=agePics().filter(p=>okIds.includes(p.id));const p=shuf(pool.length?pool:agePics())[0],pos=shuf(ks)[0];
  const w=WHERE[pos],obj=pos==='in'?'box':'table',objTr=pos==='in'?'kutunun':'masanın';
  setQ('Nerede?',`The ${p.en} is ${w[0]} the ${obj}.`,`${cap(p.tr)} ${objTr} ${w[1]}.`);
  const A=arena('cards',ks.length===4?2:ks.length);A.innerHTML=shuf(ks).map(k=>`<button class="cd up wh" data-k="${k}" aria-label="${WHERE[k][0]}">${whereScene(p,k)}</button>`).join('');A.querySelectorAll('.wh').forEach(b=>paintC(b,p));
  let ok=false,wrong=false;A.onclick=e=>{const b=e.target.closest('.wh');if(!b||ok)return;
    if(b.dataset.k===pos){ok=true;b.classList.add('got');SFX.ok();wordHit(p.id,wrong);say(`Yes! ${cap(w[0])} the ${obj}!`);setTimeout(win,1700)}
    else{if(!wrong){wrong=true;missed(p.id)}nope(b);SFX.no();const k=b.dataset.k;say(`This is ${WHERE[k][0]} the ${k==='in'?'box':'table'}.`);gHint(p,`.wh[data-k="${pos}"]`)}}}
function gpickGame(){const pool=gPool(),o=ez(Math.min(4,cfg().o)),t=pic&&pool.includes(pic)?pic:tgt(pool);const opts=shuf([t,...pickN(pool,o-1,t)]);
  setQ('Bul bakalım!',`Which one is the ${t.en}?`,`Hangisi ${t.tr}?`);picks(opts,t,()=>say(`Yes! The ${t.en}!`),o===4?2:o)}
const CNT_TH=['fruits','veg','pets','farm','toys','sweets','birds','sea','bugs','wild','sports'];
const cntPics=()=>{const ok=p=>CNT_TH.includes(p.th);const L=gPool().filter(ok);return L.length>=3?L:agePics().filter(ok)};
const grpHtml=(p,n,cls='')=>`<span class="cg ${cls} n${n>6?'l':n>3?'m':'s'}">${[...Array(n)].map(()=>`<i>${svgOf(p)}</i>`).join('')}</span>`;
function moreGame(){const lv=glv('more'),mx=[4,6,10][lv-1],p=shuf(cntPics())[0];let x=1+Math.floor(Math.random()*mx),y;do{y=1+Math.floor(Math.random()*mx)}while(y===x||(lv===1&&Math.abs(x-y)<2));
  const few=lv===3&&Math.random()<.5,ans=few?(x<y?0:1):(x>y?0:1),pl=plur(p.en);
  setQ('Hangisi çok?',few?`Which has fewer ${pl}?`:`Which has more ${pl}?`,few?`Hangisinde daha az ${p.tr} var?`:`Hangisinde daha çok ${p.tr} var?`);
  const A=arena('plain cmp');A.innerHTML=`<div class="cmp2">${[x,y].map((n,i)=>`<button class="cmpb" data-i="${i}" aria-label="${n}">${grpHtml(p,n)}</button>`).join('')}</div>`;
  A.querySelectorAll('.cg i').forEach(s=>paintC(s,p));let ok=false,wrong=false;
  A.onclick=e=>{const b=e.target.closest('.cmpb');if(!b||ok)return;
    if(+b.dataset.i===ans){ok=true;b.classList.add('ok');SFX.ok();wordHit(p.id,wrong);const n=[x,y][ans];say(`Yes! ${cap(NUM[n-1])} ${n===1?p.en:pl}. ${few?'Fewer':'More'}!`);setTimeout(win,2000)}
    else{if(!wrong){wrong=true;missed(p.id)}nope(b);SFX.no();say(few?'Look again. Fewer means less.':'Look again. More means a lot!');gHint(p,`.cmpb[data-i="${ans}"]`)}}}
function addGame(){const lv=glv('add'),mx=[3,5,10][lv-1],p=shuf(cntPics())[0];const s=2+Math.floor(Math.random()*(mx-1)),x=1+Math.floor(Math.random()*(s-1)),y=s-x;
  const nums=[s,...shuf([...Array(mx+1)].map((_,i)=>i+1).filter(v=>v!==s&&v<=mx+1)).slice(0,2)].sort((u,v)=>u-v),pl=plur(p.en);
  setQ('Topla bakalım',`${cap(NUM[x-1])} plus ${NUM[y-1]} is…?`,`${x} ${p.tr} ve ${y} ${p.tr} daha. Hepsi kaç tane?`);
  const A=arena('plain add');A.innerHTML=`<div class="addq">${grpHtml(p,x,'a')}<b>+</b>${grpHtml(p,y,'b')}<b>=</b><b class="aq">?</b></div><div class="tiles">${nums.map(v=>`<button class="tile num" data-n="${v}">${v}</button>`).join('')}</div>`;
  A.querySelectorAll('.cg i').forEach(t=>paintC(t,p));let ok=false,wrong=false;
  A.onclick=e=>{const b=e.target.closest('.num');if(!b||ok)return;
    if(+b.dataset.n===s){ok=true;b.classList.add('ok');A.querySelector(".aq").textContent=s;SFX.ok();wordHit(p.id,wrong);say(`Yes! ${cap(NUM[x-1])} plus ${NUM[y-1]} is ${NUM[s-1]}!`);setTimeout(win,2200)}
    else{if(!wrong){wrong=true;missed(p.id)}nope(b);SFX.no();say('Count them all together!');gHint(p,`.num[data-n="${s}"]`)}}}
function patternGame(){const lv=glv('pattern'),src=agePics().filter(p=>p.th==='shapes'||p.th==='fruits'||p.th==='pets');const P3=shuf(src.length>=4?src:cntPics()).slice(0,4);
  const pat=[[0,1],[0,1,2],[0,0,1]][lv-1],len=lv===1?5:lv===2?5:5,seq=[...Array(len+1)].map((_,i)=>P3[pat[i%pat.length]]),ans=seq[len];
  const opts=shuf([ans,...shuf(P3.filter(p=>p!==ans)).slice(0,2)]);
  setQ('Sıradaki ne?','What comes next?','Sırayı takip et. Sonra hangisi gelir?');
  const A=arena('plain pat');A.innerHTML=`<div class="patq">${seq.slice(0,len).map(p=>`<i>${svgOf(p)}</i>`).join('')}<i class="q">?</i></div><div class="tiles pato">${opts.map(p=>`<button class="cd up" data-id="${p.id}" aria-label="${p.en}">${svgOf(p)}</button>`).join('')}</div>`;
  A.querySelectorAll('.patq i:not(.q)').forEach((s,i)=>paintC(s,seq[i]));A.querySelectorAll('.pato .cd').forEach(b=>paintC(b,byId(b.dataset.id)));let ok=false,wrong=false;
  A.onclick=e=>{const b=e.target.closest('.cd');if(!b||ok)return;
    if(b.dataset.id===ans.id){ok=true;b.classList.add('got');const q=A.querySelector('.patq .q');q.classList.remove('q');q.innerHTML=svgOf(ans);paintC(q,ans);SFX.ok();wordHit(ans.id,wrong);say(`Yes! ${seq.map(p=>p.en).join(', ')}!`);setTimeout(win,2600)}
    else{if(!wrong){wrong=true;missed(ans.id)}nope(b);SFX.no();say('Look at the pattern again.');gHint(ans,`.pato .cd[data-id="${ans.id}"]`)}}}
const FEELQ=[['happy','mutlu','Doğum günün kutlanıyor ve en sevdiğin pasta geldi.'],['sad','üzgün','Balonun uçup gitti ve geri gelmedi.'],['angry','kızgın','Biri kulene çarpıp yıktı ve özür dilemedi.'],['scared','korkmuş','Gece birden gök gürledi: güm!'],['surprised','şaşkın','Kutuyu açtın, içinden zıplayan bir oyuncak çıktı!'],['sleepy','uykulu','Bütün gün parkta oynadın, akşam oldu.']];
const faceSvg=id=>faceSVG(FEELS.find(f=>f.id===id));
function feelGame(){const lv=glv('feel'),o=ez([2,3,4][lv-1]),F=shuf(FEELQ).slice(0,o),t=F[0];
  if(lv===3)setQ('Duygular','How do you feel?',t[2]+' Nasıl hissedersin?',t[2]+' Nasıl hissedersin?');
  else setQ('Duygular',`Show me ${t[0]}!`,`Hangisi ${t[1]}? (${t[0]})`);
  const A=arena('cards',o===4?2:o);A.innerHTML=shuf(F).map(f=>`<button class="cd up fc" data-f="${f[0]}" aria-label="${f[0]}">${faceSvg(f[0])}<span class="fc-w" lang="en">${lv===1?f[0]:''}</span></button>`).join('');let ok=false,wrong=false;
  A.onclick=e=>{const b=e.target.closest('.fc');if(!b||ok)return;
    if(b.dataset.f===t[0]){ok=true;b.classList.add('got');b.querySelector('.fc-w').textContent=t[0];SFX.ok();say(`Yes! ${cap(t[0])}! I feel ${t[0]}.`);setTimeout(win,2000)}
    else{wrong=true;nope(b);SFX.no();say(`That is ${b.dataset.f}. Find ${t[0]}.`);gHint(t,`.fc[data-f="${t[0]}"]`)}}}
const HAB={sea:['fish','whale','dolphin','octopus','crab','starfish','jellyfish','seahorse'],land:['cat','dog','cow','horse','lion','elephant','giraffe','monkey','zebra','sheep','pig','fox','bear','hare','goat'],sky:['bird','owl','parrot','eagle','butterfly','bee','dragonfly']};
const HABT={sea:['sea','denizde'],land:['land','karada'],sky:['sky','gökyüzünde']};
function habitatGame(){const lv=glv('habitat'),Z=lv===1?['land','sea']:['land','sea','sky'];const z=shuf(Z)[0],p=byId(shuf(HAB[z].filter(byId))[0]);
  setQ('Nerede yaşar?',`Where does the ${p.en} live?`,`${cap(p.tr)} nerede yaşar?`);
  const A=arena('plain hab');A.innerHTML=`<div class="hab-a"><span class="hab-p">${svgOf(p)}</span></div><div class="hab-z">${Z.map(k=>`<button class="hz hz-${k}" data-z="${k}"><b lang="en">${HABT[k][0]}</b><small>${HABT[k][1]}</small></button>`).join('')}</div>`;
  paintC(A.querySelector('.hab-p'),p);let ok=false,wrong=false;
  A.onclick=e=>{const b=e.target.closest('.hz');if(!b||ok)return;
    if(b.dataset.z===z){ok=true;b.classList.add('ok');const s=A.querySelector('.hab-p');b.appendChild(s);s.classList.add('in');SFX.ok();wordHit(p.id,wrong);say(`Yes! The ${p.en} lives ${z==='sky'?'in the sky':z==='sea'?'in the sea':'on land'}!`);setTimeout(win,2000)}
    else{if(!wrong){wrong=true;missed(p.id)}nope(b);SFX.no();say(`Hmm. Can the ${p.en} live there?`);gHint(p,`.hz[data-z="${z}"]`)}}}
