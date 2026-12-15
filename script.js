const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const root=document.documentElement;
let displayed;
for(const scope of $$('.build,.publication,.resume-group,.ai-development,.end')){
  const rule=document.createElement('canvas');
  rule.dataset.tone='small';
  rule.setAttribute('aria-hidden','true');rule.className='trim';scope.prepend(rule);
}
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const wish=$('#wish'),art=$('#object'),party=$('#celebration');
let floating=0;
function finishBurst(){
  cancelAnimationFrame(floating);
  party.classList.remove('playing');
}
function burst(big){
  finishBurst();
  if(calm.matches||document.hidden||!$('#main .hero').getClientRects().length)return;
  const area=$('.hero').getBoundingClientRect(),box=art.getBoundingClientRect();
  if(area.bottom<64||area.top>innerHeight)return;
  const w=area.width,h=area.height,r=Math.min(devicePixelRatio||1,2);
  const center=box.left-area.left+box.width/2, floor=box.top-area.top+box.height*.83;
  party.width=Math.ceil(w*r);party.height=Math.ceil(h*r);party.classList.add('playing');
  const ctx=party.getContext('2d');ctx.scale(r,r);
  const mobile=w<600, colors=['#d33724','#f4714a','#e6a23c','#195d49','#4b9373'];
  const qty=(mobile?48:95)*(big?1.26:.78);
  const parts=Array.from({length:qty},(_,i)=>{
    const side=i%2?-1:1;
    return {x:center+box.width*(Math.random()-.5)*.58, v:side*(.09+Math.random()*.74)*box.width,
      up:box.height*(.32+.85*Math.random()),r:Math.random()*8,
      delay:Math.random()*.3,life:.84+.42*Math.random(),size:(mobile?2.4:3.9)*(.72+Math.random()),s:colors[i%colors.length],dot:i%7===0};
  });
  const duration=big?2150:1800,begin=performance.now();
  function paint(now){
    ctx.clearRect(0,0,w,h);const u=(now-begin)/duration;
    if(u>1.6||calm.matches||document.hidden)return finishBurst();
    for(let p of parts){
      const t=(u-p.delay)/p.life;if(t<0||t>1)continue;
      const x=p.x+p.v*(1-(1-t)**2)+sinWave(t,p.r)*16;
      const y=floor-p.up*3.76*t*(1-t)+t*t*box.height*.34;
      ctx.save();ctx.translate(x,y);ctx.rotate(p.r+t*7);
      const overText=x<box.left-area.left+12;
      ctx.globalAlpha=Math.min(1,(1-t)*5,t*13)*(overText?.19:.98);
      ctx.fillStyle=p.s;
      if(p.dot){ctx.beginPath();ctx.arc(0,0,p.size*.72,0,Math.PI*2);ctx.fill()}
      else{ctx.scale(.24+.76*Math.abs(Math.cos(t*12+p.r)),1);ctx.fillRect(-p.size*.6,-p.size,p.size*1.2,2*p.size)}
      ctx.restore()
    }
    floating=requestAnimationFrame(paint)
  }
  function sinWave(t,a){return Math.sin(t*10+a)*t}
  floating=requestAnimationFrame(paint)
}
function lightCandles(lit){
  art.dataset.out=lit?'no':'yes';
  wish.textContent=lit?'Blow out candles':'Relight candles';
}
wish.onclick=()=>{
  const wasLit=art.dataset.out!=='yes';
  lightCandles(!wasLit);Seasons.draw(art,'birthday','hero');
  if(wasLit)burst(true);else finishBurst();
  $('#announce').textContent=wasLit?'Candles out. Happy birthday, Andi!':'Candles relit.';
};
calm.addEventListener?.('change',finishBurst);
document.addEventListener('visibilitychange',()=>{if(document.hidden)finishBurst()});

function refresh(){
  const d=Calendar.today();
  if(d===displayed)return;
  const {id,year}=Calendar.edition(d);
  finishBurst();
  root.dataset.edition=id;
  wish.hidden=id!=='birthday';
  lightCandles(true);
  $('#endnote').textContent='Andi Yang · '+year;
  $$('.note').forEach(s=>s.innerHTML=Seasons.symbol(id));
  Seasons.refresh();
  if(id==='birthday')burst(false);
  if(displayed&&!calm.matches){
    for(const part of $$('#object, .rule canvas, .fabric'))part.animate([{opacity:0,translate:'0 6px'}, {opacity:1,translate:'0 0'}],{duration:550,easing:'ease-out'});
  }
  const css=getComputedStyle(root);
  $('meta[name=theme-color]').content=css.getPropertyValue('--bg').trim();
  $('link[rel=icon]').href='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="'+css.getPropertyValue('--ink')+'" rx="10"/><path fill="none" stroke="'+css.getPropertyValue('--bg')+'" stroke-width="4" d="M6 36L15 11L24 36M9 28H21M23 12L32 25L41 12M32 25V36"/></svg>');
  displayed=d;
}
refresh();
function minute(){refresh();setTimeout(minute,60010-Date.now()%60000)}
setTimeout(minute,60010-Date.now()%60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
window.addEventListener('pageshow',refresh);
const links=$$('#nav a');
function spy(){
  const edge=$('header').offsetHeight+65;
  let current=links.filter(a=>$(a.hash).getBoundingClientRect().top<=edge).pop();
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-4){
    const personal=$('#outside');
    const showingPersonal=location.hash==='#outside' && personal.getBoundingClientRect().top>=$('header').offsetHeight-1;
    current=showingPersonal ? links.find(a=>a.hash==='#outside') : links.at(-1);
  }
  for(const a of links){if(a===current){if(!a.hasAttribute('aria-current'))a.setAttribute('aria-current','location')}else a.removeAttribute('aria-current')}
}
let frame;
window.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(()=>{spy();frame=0})},{passive:true});
window.addEventListener('resize',spy);
window.addEventListener('hashchange',spy);
spy();
const copy=$('#copy');
copy.hidden=!navigator.clipboard?.writeText;
copy.onclick=async()=>{
  try{await navigator.clipboard.writeText($('.address a').textContent);copy.textContent='Copied';$('#announce').textContent='Email address copied'}
  catch{const range=new Range();range.selectNodeContents($('.address a'));getSelection().removeAllRanges();getSelection().addRange(range);copy.textContent='Email selected';$('#announce').textContent='Email selected. Use your device’s copy command.'}
  setTimeout(()=>copy.textContent='Copy email',2200)
};
