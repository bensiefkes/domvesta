(() => {
'use strict';
const q = (selector, root = document) => root.querySelector(selector);
const body = document.body, bar = q('.topbar'), burger = q('.burger');
const chart = q('.market-chart');
if (chart) {
  const switches = chart.querySelectorAll('[data-market]');
  for (const button of switches) button.addEventListener('click', () => {
    const mode = button.dataset.market;
    if (chart.dataset.mode === mode) return;
    chart.dataset.mode = mode;
    switches.forEach(btn => btn.setAttribute('aria-pressed',String(btn === button)));
    document.querySelectorAll('[data-copy]').forEach(block => block.hidden = block.dataset.copy !== mode);
    q('.lock span',chart).textContent = mode === 'spot' ? 'Zielpreis erreicht' : 'Preis gesichert';
    q('.plot',chart).setAttribute('aria-label', mode === 'spot'
      ? 'Der Energiepreis folgt zunächst dem fallenden Marktpreis. Sobald Sie ein passendes Festpreisangebot annehmen, bleibt er für die vereinbarte Laufzeit stabil.'
      : 'Der Marktpreis steigt. Mit dem Festpreis bleibt der vereinbarte Energiepreis während der gesamten Laufzeit gleich.');
  });
}

// Miniature of the pearl and the two particle streams from the Domvesta reel.
const guide=q('.guide'), launcher=q('.guide-toggle'), box=q('#quick-contact');
const canvas=q('.mascot'), pen=canvas.getContext('2d'), tau=2*Math.PI;
const clamp=(x,low=0,high=1)=>Math.max(low,Math.min(x,high));
function layer(w,h,paint){
  const el=document.createElement('canvas');
  el.width=w;el.height=h;
  paint(el.getContext('2d'));
  return el;
}
function dot(c,x,y,rx,ry,col,angle=0){
  c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);c.fill();
}
function wash(c,x,y,r,stops){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  for(const [p,color] of stops)g.addColorStop(p,color);
  dot(c,x,y,r,r,g);
}
// Bake the pearl's studio light, reflected sky and rim once, in canvas pixels.
const pearl=layer(156,156,c=>{
  const img=c.createImageData(156,156),pixels=img.data;
  const bell=(a,b)=>Math.exp(-a*a-b*b);
  for(let i=0;i<156*156;i++){
    const u=(i%156-77.5)/74,v=(Math.floor(i/156)-77.5)/74;
    const r=Math.hypot(u,v);
    if(r>1.01)continue;
    const z=Math.sqrt(Math.max(0,1-r*r));
    const core=bell(u/.66,(v+.04)/.5);
    const sky=bell((u+.07)/.92,(v+1)/.4);
    const side=bell((u+.68)/.25,(v-.18)/.47);
    const lamp=bell((u+.69)/.13,(v+.33)/.31)+bell((u-.64)/.16,(v+.31)/.36);
    const bounce=bell((u-.19)/.67,(v-.74)/.2);
    const rim=bell((r-.947)/.038,0);
    const light=50*z+29*core-73*sky+55*lamp+39*rim+26*bounce;
    const k=4*i;
    pixels[k]=181+light-39*side;
    pixels[k+1]=156+light-23*side+5*bounce;
    pixels[k+2]=148+light-10*core+18*sky+16*bounce+12*lamp;
    pixels[k+3]=255*clamp((1-r)*74+.5)*(.85+.13*core+.12*rim);
  }
  c.putImageData(img,0,0);
  c.translate(78,78);c.lineCap='round';
  for(const [r,a,b,w,col] of [
    [73,0,tau,1.35,'#fff5efaa'],[71,3.55,4.35,1.4,'#fffefaac'],
    [68,5.48,6.1,2.4,'#fffdf98c'],[68,.72,2.19,1.9,'#fffae9a1'],
    [62,1.44,2.72,1.1,'#ffc68996'],[58,1.74,2.5,1.2,'#fffaee6e']
  ]){
    c.beginPath();c.arc(0,0,r,a,b);c.lineWidth=w;c.strokeStyle=col;c.stroke();
  }
  dot(c,-55,-33,4.7,13,'#ecf8ffc2',.51);
  dot(c,55,-32,3.2,9,'#fffcf6b3',-.55);
  dot(c,-44,-46,2.3,2.8,'#ffffffaa',.5);
  wash(c,-42,15,19,[[0,'#ffac8376'],[1,'#ff9b6b00']]);
  wash(c,42,15,19,[[0,'#ffac8376'],[1,'#ff9b6b00']]);
});
const eye=layer(32,32,c=>{
  c.translate(16,16);
  dot(c,0,0,10.6,11.8,'#ecdec8');
  dot(c,0,.4,9.7,11.3,'#1c1a28');
  dot(c,-.6,2.6,8.5,8.8,'#2d4d74');
  dot(c,-.4,.7,7.8,8.9,'#141422');
  dot(c,3.2,-4.2,2.4,2.6,'#fffef9');
  dot(c,-4.1,4.9,1.2,1.2,'#a1beec');
});
function face(c,t,tilt,looking){
  c.drawImage(pearl,-78,-78);
  const blink=clamp(Math.abs((t+1.02)%4.27-2.7)*7.8,.075,1);
  c.save();
  c.translate(looking?-5:Math.sin(t*1.6)*2.1,tilt*5+(looking?-5:0));
  for(let d=-1;d<=1;d+=2){
    c.save();c.scale(d,1);
    c.translate(29,-3);
    c.save();c.scale(1,blink);
    c.drawImage(eye,-16,-16);
    c.restore();
    c.fillStyle='#24202b';
    const lift=(looking?4:0)+Math.sin(2*t+d)*.9;
    c.translate(0,-lift);
    c.beginPath();c.moveTo(-11,-28);
    c.bezierCurveTo(-10,-35,7,-34,14,-22);
    c.bezierCurveTo(3,-30,-7,-27,-9,-27);c.fill();
    c.restore();
  }
  c.fillStyle='#271f2b';
  c.beginPath();c.moveTo(-20,19);
  c.bezierCurveTo(-8,24,8,24,20,14);
  c.bezierCurveTo(13,31,-7,34,-20,19);c.fill();
  c.fillStyle='#fff9ea';
  c.beginPath();c.moveTo(-11,23.5);
  c.quadraticCurveTo(3,27,15,20);
  c.quadraticCurveTo(3,31,-11,23.5);c.fill();
  dot(c,20,15,3.6,1.5,'#342532',.53);
  c.restore();
}
// Soft, narrow paths under the individual sparks. Cache the glows instead
// of using a blur or shadow filter on every particle on mobile.
const rx=140,ry=62;
const streams=[
  ['#15294b','#244d83','#4885ce','#abd9ff','#438bf9'],
  ['#f35c0e','#ff882a','#ffad45','#fff0b0','#ff7811']
].map((p,j)=>{
  const trail=layer(310,90,c=>{
    c.translate(155,15);
    c.beginPath();c.ellipse(0,0,rx,ry,0,0,Math.PI);
    for(const [width,col] of [
      [19,p[4]+'12'],[13,p[4]+'20'],[8,p[0]+'48'],[4,p[0]+'94'],
      [2.4,p[1]+'ca'],[1.1,p[3]+'c4']
    ]){c.lineWidth=width;c.strokeStyle=col;c.stroke()}
  });
  const flash=layer(36,36,c=>{
    wash(c,18,18,18,[[0,'#fff'],[.11,p[3]],[.32,p[4]+'9e'],[1,p[4]+'00']]);
    dot(c,18,18,2,2,'#fff');
  });
  // Repeatable scatter keeps the particles coherent between frames.
  const dust=Array.from({length:180},(_,i)=>{
    const spread=i%6===0?13:i%3===0?7:3.3;
    return {
      phase:i*2.399963+j, speed:.81+.39*Math.sin(i*12.1+j),
      drift:spread*Math.sin(i*31.7), radius:i%11===0?1.95:i%4===0?1.45:.9,
      color:p[(i*7+Math.floor(i/9))%4]
    };
  });
  return {trail,flash,dust,direction:1-2*j,p};
});
function stream(c,t,j,front){
  const {direction:d,trail,flash,dust,p}=streams[j];
  c.save();c.rotate(d*(.654+.04*Math.sin(t*.73+j)));
  c.save();
  if(!front){c.scale(1,-1);c.globalAlpha=.78}
  c.drawImage(trail,-155,-15);
  c.restore();
  for(const grain of dust){
    const a=grain.phase+d*t*grain.speed,z=Math.sin(a);
    if((z>=0)!==front)continue;
    const offset=grain.drift+1.5*Math.sin(t*1.73+grain.phase);
    const x=Math.cos(a)*(rx+offset),y=z*(ry+offset);
    const r=grain.radius*(1+.19*z);
    dot(c,x,y,r,r,grain.color);
  }
  // The head and tail of each travelling glint share the same trajectory.
  for(let i=0;i<3;i++){
    const a=t*d*1.22+i*tau/3+j+.32,z=Math.sin(a);
    if((z>=0)!==front)continue;
    const x=rx*Math.cos(a),y=ry*z;
    c.strokeStyle=p[3];c.lineWidth=1.5;c.lineCap='round';
    c.beginPath();c.ellipse(0,0,rx,ry,0,a-d*.21,a,d<0);c.stroke();
    c.drawImage(flash,x-18,y-18);
  }
  c.restore();
}
function draw(t,tilt,looking){
  const c=pen;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);
  c.translate(135,119);c.rotate(tilt*.075);
  stream(c,t,0,false);stream(c,t,1,false);
  face(c,t,tilt,looking);
  stream(c,t,0,true);stream(c,t,1,true);
}


// Locate the last, rendered line of each heading, including after font reflow.
const compact=matchMedia('(max-width:1059px)');
const footer=q('footer'),hero=q('.hero'),book=q('.book'),price=q('.price');
const stops=Array.from(document.querySelectorAll('.bundle h2 em,.splithead h2 em,.portalarea h2 em,#fragen h2 em'));
const faces=q('.voices'),team=q('#team'),contact=q('#kontakt');
book.setAttribute('aria-label','Termin buchen');
let lastY=scrollY,lastTime=0,t=0,lastPaint=-100,v=0;
let paused=body.classList.contains('paused'),open=false,dirty=true,raf=0,hidden=false;
let destX=0,destY=0,destScale=1,x,y,scale,hover=false;
let parked=false,byTitle=false,followUntil=0;
let station=null,flight=null;
function moveMobile(dt){
 if(flight){
   // Track a moving destination, but only inherit its full motion on landing.
   flight.elapsed+=dt;
   const p=clamp(flight.elapsed/flight.duration);
   const k=p*p*(3-2*p);
   x=flight.x+(destX-flight.x)*k;
   y=flight.y+(destY-flight.y)*k;
   scale=flight.scale+(destScale-flight.scale)*k;
   if(p===1)flight=null;
 }else if(byTitle){
   // Stay exactly beside the text, including during its reveal animation.
   x=destX;y=destY;scale=destScale;
 }else{
   // Ease viewport changes such as the mobile browser toolbar sliding away.
   const k=1-Math.exp(-dt*13);
   x+=k*(destX-x);
   y+=k*(destY-y);
   scale=Math.abs(destScale-scale)<.001?destScale:scale+k*(destScale-scale);
 }
}
function locate(){
 const w=document.documentElement.clientWidth,h=innerHeight;
 const delta=scrollY-lastY,previousY=destY;
 lastY=scrollY;
 const small=compact.matches;
 if(small)v=0;
 else if(!paused&&Math.abs(delta)>0)v=clamp(v+delta*.011,-1,1);
 // Require a little more room to enter a stop than to stay there.
 const inset=el=>small&&station!==el?14:0;
 const r=hero.getBoundingClientRect();
 const top=bar.getBoundingClientRect().bottom;
 const foot=footer.getBoundingClientRect();
 const end=foot.bottom<=h+54-inset(footer)||contact.getBoundingClientRect().top<h*.46-inset(footer);
 const pricing=price?.getBoundingClientRect();
 const buying=pricing&&pricing.top<h*.75-inset(price)&&pricing.bottom>h*.25+inset(price);
 const reviews=faces?.getBoundingClientRect();
 const edge=(w-Math.min(.873*w,1320))/2;
 const titleScale=clamp(w/1330,.74,1);
 let spot=null;
 for(const el of stops){
   const lines=el.getClientRects(),line=lines[lines.length-1];
   if(!line||line.top<top+6+inset(el)||line.top>h-77-inset(el))continue;
   const size=Math.min(titleScale,(w-line.right-16)/102);
   if(size<.6)continue;
   const cx=line.right+size*52+clamp(w*.01,7,17);
   const cy=line.top+Math.max(line.height*.5+7*size,51*size);
   if(cy>h-58*size-inset(el)||cx+49*size>w-3)continue;
   spot={el,cx,cy,size};
   break;
 }
 if(price&&w<900&&buying){
   const title=q('.price-explainer').getBoundingClientRect();
   if(title.top>=top-24+inset(price)&&title.top<=h-38-inset(price)){
     spot={el:price,cx:title.left+35,cy:clamp(title.top+42,top+42,h-44),size:.74};
   }
 }
 byTitle=!!spot&&!end;
 parked=false;
 if(byTitle){
   // Once landed, keep the same relative position as the line moves.
   if(!small&&station===spot.el&&!paused&&Math.abs(delta)<h*.35)y+=spot.cy-destY;
   destScale=spot.size;
   destX=spot.cx;
   destY=spot.cy;
 }else if(r.bottom>h*.46+inset(hero)){
   // Lift off from the bottom right and rise along the outside of the intro.
   const flying=clamp((h*.94-r.bottom)/(h*.46));
   destScale=small?(w<380||h<650?.78:.89):1.08;
   destX=w-(small?(w<380?45:55):Math.max(79,edge*.74));
   destY=Math.max(top+58,Math.min(h-(small?69:113),r.bottom-(small?64:99))-flying*18);
 }else if(end){
   destScale=small?.78:clamp((edge-10)/95,.68,1);
   destX=w-(small?50:Math.min(96,edge*.5));
   destY=h-(small?60:96);
 }else if(small){
   // A narrow viewport without room by the text has a clear spot in the bar.
   // Keep the entire video, the chart controls and the FAQs unobstructed.
   parked=true;
   const b=burger.getBoundingClientRect();
   destScale=.62;
   destX=b.left-(w<355?34:39);
   destY=top*.5;
 }else{
   const left=buying||(reviews&&reviews.top<h*.48&&reviews.bottom>h*.33);
   destScale=clamp((edge-9)/96,.61,1);
   destX=left?Math.min(edge*.50,95):w-Math.min(edge*.50,95);
   destY=buying?h-99:team.getBoundingClientRect().top<h*.55?h*.73:h*.62;
 }
 const next=byTitle?spot.el:parked?bar:end?footer:hero;
 if(paused||x===undefined){
   x=destX;y=destY;scale=destScale;flight=null;
 }else if(!small){
   flight=null;
 }else if(next!==station||Math.abs(destY-previousY)>h*.35){
   const distance=Math.hypot(destX-x,destY-y);
   flight={x,y,scale,elapsed:0,duration:clamp(.22+distance*.00032,.24,.46)};
 }
 station=next;
 body.classList.toggle('guide-docked',parked);
 hidden=bar.classList.contains('opened') || !!document.activeElement?.matches('input,textarea,[contenteditable=true]');
 guide.hidden=hidden;
 if(hidden&&open)setContact(false);
}

function tick(time){
 raf=0;
 const dt=lastTime?Math.min((time-lastTime)/1000,.065):.02;
 lastTime=time;
 if(dirty||time<followUntil){dirty=false;locate()}
 if(hidden||document.hidden)return;
 const small=compact.matches;
 if(!paused)t+=dt*(1+.75*Math.abs(v));
 if(small&&!paused){
  moveMobile(dt);
 }else if(!paused){
  v*=Math.exp(-dt*5.2);
  const ease=1-Math.exp(-dt*(byTitle?11.8:8.6));
  x+=(destX-x)*ease;
  y+=(destY-y)*ease;
  scale+=(destScale-scale)*ease;
 }else v=0;
 let left=x-47,top=y-55;
 if(small){
  // Use one translation on the physical pixel grid, without extra bob or tilt.
  const dpr=window.devicePixelRatio||1;
  left=Math.round(left*dpr)/dpr;
  top=Math.round(top*dpr)/dpr;
 }else if(!open&&!paused){
  const glide=clamp(Math.abs(destX-x)/Math.max(1,innerWidth*.5));
  const arc=Math.min(46,innerHeight*.05)*glide*(1-glide)*4;
  top+=Math.sin(t*2.15)*1.75-v*(byTitle?1.5:9)-Math.min(arc,Math.max(0,y-76));
 }
 guide.style.transform='translate3d('+left.toFixed(2)+'px,'+top.toFixed(2)+'px,0)';
 launcher.style.transform='scale('+scale.toFixed(4)+') scale(var(--compact,1))';
 if(open){
  const low=y<innerHeight*.5;
  const w=document.documentElement.clientWidth;
  const rightMargin=clamp(w-x-47,14,Math.max(14,w-325));
  box.style.right=(x+47-w+rightMargin)+'px';
  box.style.setProperty('--room', Math.max(100,(low?innerHeight-y:y-68)-scale*55-20)+'px');
  box.style.top=low?(55+scale*55+9)+'px':'auto';
  box.style.bottom=low?'auto':(55+scale*55+10)+'px';
 }
 if(time-lastPaint>=32||paused){draw(t,v,open||hover);lastPaint=time}
 if(!paused)request();
}
function request(){if(!raf&&!document.hidden)raf=requestAnimationFrame(tick)}
function update(){dirty=true;request()}
function setContact(value,restore=false){
 open=value;
 box.hidden=!value;
 launcher.setAttribute('aria-expanded',String(value));
 launcher.setAttribute('aria-label',value?'Fragen? Kontakt schließen':'Fragen? Kontakt öffnen');
 if(value){v=0;update()}
 if(restore)launcher.focus({preventScroll:true});
 draw(t,v,open||hover);
}
launcher.addEventListener('click',()=>setContact(!open));
launcher.addEventListener('pointerenter',e=>{hover=e.pointerType==='mouse'});
launcher.addEventListener('pointerleave',()=>{hover=false});
q('.quick-close').addEventListener('click',()=>setContact(false,true));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open)setContact(false,true)});
document.addEventListener('pointerdown',e=>{if(open&&!guide.contains(e.target))setContact(false)});
document.addEventListener('focusin',e=>{if(open&&!guide.contains(e.target))setContact(false);update()});
document.addEventListener('focusout',update);
addEventListener('scroll',()=>{if(open&&Math.abs(scrollY-lastY)>2)setContact(false);update()},{passive:true});
addEventListener('resize',update);
document.addEventListener('visibilitychange',update);
const watch=new ResizeObserver(update);
[hero,bar,q('main'),...stops.map(el=>el.parentElement)].forEach(el=>watch.observe(el));
document.fonts.ready.then(update);
document.addEventListener('transitionrun',e=>{
 if(e.propertyName==='transform'&&e.target.matches('.reveal')){
   followUntil=performance.now()+820;
   update();
 }
});
document.addEventListener('transitionend',e=>{if(e.target.matches('.reveal'))update()});
new MutationObserver(update).observe(bar,{attributes:true,attributeFilter:['class']});
new MutationObserver(()=>{
 const next=body.classList.contains('paused');
 if(paused!==next){paused=next;update()}
}).observe(body,{attributes:true,attributeFilter:['class']});
update();
})();
