// Sprint 5: cihazda çizim tanıma (tanima.js) — tarayıcısız birim testi.
// Her örnek şekil; kaydırılmış, büyütülmüş/küçültülmüş, titrek (± jitter), çizgi sırası ve yönü karışık çizildiğinde
// en iyi aday olarak (%90+) ve ilk 3 aday içinde (%100) bulunmalı; boş / tek nokta çizim sessizce boş döner; ağ kullanılmaz.
const fs=require('fs'),path=require('path'),vm=require('vm');
const ctx={window:{},Math,console};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'..','tanima.js'),'utf8'),ctx);
const T=ctx.window.Tanima;const errs=[];if(!T){console.error('Tanima yok');process.exit(1)}
const src=fs.readFileSync(path.join(__dirname,'..','tanima.js'),'utf8');if(/fetch\(|XMLHttpRequest|WebSocket|sendBeacon/.test(src))errs.push('tanima.js ağ kullanıyor');
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const jit=(s,j,sc,dx,dy)=>s.map(p=>[p[0]*sc+dx+(rnd()-.5)*2*j,p[1]*sc+dy+(rnd()-.5)*2*j]);
let top1=0,top3=0,n=0;const miss=[];
for(const w of T.words){for(let k=0;k<6;k++){const sc=.6+rnd()*1.6,dx=rnd()*300,dy=rnd()*300,j=2.5*sc;
  let S=T.templates[w].map(s=>jit(s,j,sc,dx,dy));if(k%2)S=S.map(s=>s.slice().reverse());if(k%3===2)S=S.slice().reverse();
  const L=T.recognize(S);n++;if(L[0]&&L[0].word===w)top1++;else miss.push(w+'→'+(L[0]&&L[0].word));if(L.slice(0,3).some(x=>x.word===w))top3++}}
if(top1/n<0.9)errs.push(`en iyi aday oranı ${(100*top1/n).toFixed(0)}% < 90% (${miss.slice(0,8).join(', ')})`);
if(top3!==n)errs.push(`ilk 3 aday oranı ${(100*top3/n).toFixed(0)}% < 100%`);
if(T.recognize([]).length||T.recognize([[[1,1]]]).length)errs.push('boş çizim aday döndürdü');
{const b=T.best(T.templates.sun);if(!b||b.word!=='sun'||!b.sure)errs.push('kusursuz güneş "emin" tanınmadı: '+JSON.stringify(b))}
{const L=T.recognize(T.templates.fish,{words:['ball','fish','car']});if(L.length!==3||L[0].word!=='fish')errs.push('kelime süzgeci çalışmıyor')}
if(T.words.length!==20)errs.push('şekil sayısı '+T.words.length);
if(errs.length){console.error('tanima: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}
console.log(`tanima: tamam (${T.words.length} şekil, ${n} çizim, en iyi ${(100*top1/n).toFixed(0)}%, ilk 3 ${(100*top3/n).toFixed(0)}%)`);
