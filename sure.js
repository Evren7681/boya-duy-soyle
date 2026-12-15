// sure.js: Oyun Güneşi. Çocuk ekranında rakam yok; oynanan süre ilerledikçe güneş (akşam/sakin modda ay) yavaşça alçalır.
// Son iki dakikada ufka değer ve gökyüzü gün batımına döner. Net dakika yalnızca ebeveyn panelinde gösterilir.
(function(){
  const WARN_S=120;
  const frac=(used,limitS)=>limitS>0?Math.max(0,Math.min(1,used/limitS)):0;
  // high: güneş yüksekte · low: alçalıyor · set: batıyor (son 2 dk) · done: battı
  function phase(used,limitS){const left=limitS-used;if(left<=0)return 'done';if(left<=WARN_S)return 'set';return frac(used,limitS)>=.5?'low':'high'}
  const LABEL={high:'Oyun güneşi yüksekte',low:'Oyun güneşi alçalıyor',set:'Oyun güneşi batıyor',done:'Oyun güneşi battı'};
  const SKY={high:['#bfe6ff','#e8f6ff'],low:['#ffe2b0','#fff3dc'],set:['#ff9e7a','#ffd59e'],done:['#5d5aa6','#8f7cc2']};
  const NSKY={high:['#3b4a8c','#6a6fb5'],low:['#33407a','#5d5aa6'],set:['#2b3266','#4f4a8f'],done:['#1f2550','#34306a']};
  // güneşin yeri: soldan yukarıdan sağa, ufka doğru; f=1'de yarısı ufkun altında
  function pos(f){return {x:36+128*f,y:14+38*Math.sin(f*Math.PI/2)}}
  function svg(used,limitS,o={}){const f=frac(used,limitS),ph=phase(used,limitS),p=pos(f),moon=!!o.moon,S=(moon?NSKY:SKY)[ph],id='ps'+(o.id||'');
    const body=moon
      ?`<g class="ps-body"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="10" fill="#fff6c7" stroke="#1d2a6b" stroke-width="2"/><circle cx="${(p.x+5).toFixed(1)}" cy="${(p.y-3).toFixed(1)}" r="8.5" fill="${S[0]}"/></g>`
      :`<g class="ps-body"><g class="ps-rays" stroke="#ffb300" stroke-width="2.6" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<path d="M${(p.x+15*Math.cos(r)).toFixed(1)} ${(p.y+15*Math.sin(r)).toFixed(1)}l${(4*Math.cos(r)).toFixed(1)} ${(4*Math.sin(r)).toFixed(1)}"/>`}).join('')}</g><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="11" fill="${ph==='set'||ph==='done'?'#ff7043':'#ffca28'}" stroke="#1d2a6b" stroke-width="2"/></g>`;
    const stars=moon||ph==='done'?[[24,14],[70,9],[118,18],[176,11],[150,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join(''):'';
    return `<svg class="ps-svg ps-${ph}" viewBox="0 0 200 64" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${S[0]}"/><stop offset="1" stop-color="${S[1]}"/></linearGradient><clipPath id="${id}c"><rect width="200" height="52"/></clipPath></defs>`+
      `<rect width="200" height="64" fill="url(#${id})"/>${stars}<g clip-path="url(#${id}c)">${body}</g>`+
      `<path d="M0 52q30-8 60-2t70 0 70-4v18H0z" fill="#8bc34a" stroke="#1d2a6b" stroke-width="2"/></svg>`}
  const label=(used,limitS)=>LABEL[phase(used,limitS)];
  // yalnızca ebeveyn için
  function minutes(used,limitS){const u=Math.round(used/60),l=Math.max(0,Math.ceil((limitS-used)/60));return {used:u,left:l,limit:Math.round(limitS/60)}}
  window.PlaySun={WARN_S,frac,phase,pos,svg,label,minutes,LABEL};
})();
