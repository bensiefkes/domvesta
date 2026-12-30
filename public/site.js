(()=>{
'use strict';
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>Array.from(el.querySelectorAll(s));
const body=document.body,bar=$('.topbar'),menu=$('.burger'),film=$('.film'),hero=$('.hero'),net=$('.net');
const portrait=matchMedia('(max-width:760px) and (orientation:portrait)'),narrow=matchMedia('(max-width:760px)'),desktop=matchMedia('(min-width:1060px)'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduce.matches||Boolean(navigator.connection?.saveData);
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));

function closeMenu(){bar.classList.remove('opened');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Menü öffnen')}
menu.onclick=()=>{
 if(bar.classList.contains('opened'))return closeMenu();
 bar.classList.add('opened');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Menü schließen')
};
$('nav').onclick=closeMenu;
document.addEventListener('click',e=>{if(!bar.contains(e.target))closeMenu()});
document.addEventListener('focusin',e=>{if(!bar.contains(e.target))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('opened')){closeMenu();menu.focus()}});
desktop.addEventListener('change',closeMenu);
const reveals=new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{rootMargin:'0px 0px -3% 0px'});
$$('.reveal').forEach(el=>reveals.observe(el));body.classList.add('js');
const spy=new IntersectionObserver(es=>es.forEach(e=>{$('nav a[href="#'+e.target.id+'"]')?.classList.toggle('active',e.isIntersecting)}),{rootMargin:'-23% 0px -50% 0px'});
$$('nav a[href^="#"]').forEach(a=>spy.observe($(a.hash)));
const steps=$$('.stages button');let phase=0,displayPhase=0;
function selectPhase(i){
 phase=i;net.dataset.phase=i;
 steps.forEach((b,k)=>{b.setAttribute('aria-expanded',String(i===k));b.parentElement.nextElementSibling.hidden=k!==i});
 if(paused)displayPhase=phase;
 request();
}
steps.forEach((b,i)=>b.onclick=()=>{if(b.getAttribute('aria-expanded')==='true'){b.setAttribute('aria-expanded','false');b.parentElement.nextElementSibling.hidden=true}else selectPhase(i)});
const cards=$$('.voice');let quote=0;
$$('.pager button').forEach((b,i)=>b.onclick=()=>{
 quote=(quote+(i?1:-1)+cards.length)%cards.length;cards.forEach((card,j)=>card.hidden=j!==quote)
});
const playBtn=$('.motion'),sky=$('.energy'),map=$('.net canvas');
let skyVisible=true,mapVisible=false,raf=0,prev=0,elapsed=0,dirty=true,scrollDirty=true;
const tau=Math.PI*2;
const dim=new Map();
const pixelRatio=width=>Math.min(devicePixelRatio||1,width>780?1.55:2);
function resizeCanvas(c){
 const w=c.clientWidth,h=c.clientHeight,D=pixelRatio(w);
 c.width=Math.floor(w*D);c.height=Math.floor(h*D);
 const ctx=c.getContext('2d');ctx.setTransform(D,0,0,D,0,0);
 const box={ctx,w,h,D};dim.set(c,box);return box
}
function colorDot(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
function gradient(c,x,y,r,stops){
 const g=c.createRadialGradient(x,y,0,x,y,r);stops.forEach(([o,col])=>g.addColorStop(o,col));c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
const sprites={};
function light(c,x,y,r,opacity=1){
 if(!sprites.amber){
  let a=document.createElement('canvas');a.width=a.height=144;
  gradient(a.getContext('2d'),72,72,72,[[0,'#fffae8'],[.052,'#ffd392'],[.12,'#ff9137cc'],[.3,'#ff671479'],[.58,'#ff621222'],[1,'#ff631300']]);sprites.amber=a
 }
 c.globalAlpha=clamp(opacity);c.drawImage(sprites.amber,x-r,y-r,r*2,r*2);c.globalAlpha=1
}
function bez(p,t){
 const a=1-t;return [a*a*a*p[0]+3*a*a*t*p[2]+3*a*t*t*p[4]+t*t*t*p[6],a*a*a*p[1]+3*a*a*t*p[3]+3*a*t*t*p[5]+t*t*t*p[7]]
}
function line(c,p,color,lw){c.lineWidth=lw;c.strokeStyle=color;c.beginPath();c.moveTo(...p.slice(0,2));c.bezierCurveTo(...p.slice(2));c.stroke()}
let arcs=[],anchors=[];
// Keep the building's light trails on a persistent layer behind the moving sparks.
// The home film retains its single, scroll-linked canvas.
const still=document.createElement('canvas');
if(!film){
 still.className='energy';
 still.setAttribute('aria-hidden','true');
 sky.before(still);
}
function compose(){
 const {w,h,D}=resizeCanvas(sky);
 still.width=sky.width;still.height=sky.height;
 const g=still.getContext('2d');g.scale(D,D);g.lineCap='round';
 const isHome=body.classList.contains('home'),small=narrow.matches;
 let routes;
 if(small){
  routes=[[[-.14,.904,.07,.87,.19,.658,.432,.75],[.432,.75,.66,.835,.68,.728,.812,.702],[.812,.702,1.02,.656,1.07,.865,1.21,.838]],[[.11,1.06,.22,.85,.39,.782,.57,.813],[.57,.813,.78,.85,.85,.769,1.08,.72]],[[.432,.75,.59,.63,.694,.651,.812,.702]]];
 }else if(isHome){
  const k=Math.max(w/1000,h/562.5),qx=(w-1000*k)*.64,qy=(h-562.5*k)*.52;
  const trans=p=>p.map((a,i)=>i%2?(a*k+qy)/h:(a*k+qx)/w);
  routes=[[[416,320,480,328,508,214,540,196],[540,196,633,256,719,402,857,327],[857,327,938,286,994,201,1104,266]],[[338,643,518,447,647,419,725,401],[725,401,846,373,910,351,1015,442]],[[540,196,673,39,808,135,857,327]],[[725,401,791,408,853,371,857,327]],[[626,319,637,278,673,201,752,213],[752,213,862,232,910,324,1030,286]]].map(r=>r.map(trans));
 }else{
  routes=[[[.42,.875,.653,.573,.693,.913,.82,.643],[.82,.643,.881,.497,.947,.508,1.09,.425]],[[.56,.81,.76,.899,.835,.707,.932,.764],[.932,.764,.987,.797,1.048,.718,1.1,.625]],[[.82,.643,.81,.475,.712,.343,.656,.528]]]
 }
 anchors=[];arcs=[];
 const scale=Math.max(.72,Math.min(w/1040,1.45));
 routes.forEach((group,j)=>group.forEach((pts,k)=>{
  const p=pts.map((v,i)=>v*(i%2?h:w));if(k>0)anchors.push(p.slice(0,2));
  if(!small&&isHome&&j===0&&k===1)anchors.push(p.slice(0,2));
  const strength=j===0?1:j===1?.83:.55;arcs.push({p,j,k,strength});
  g.globalAlpha=strength;
  for(let n=0;n<3;n++)line(g,p,['#fc430419','#ff600e4f','#ff8939c9'][n],[15,6.1,2.4][n]*scale);
  line(g,p,'#ffecc5',scale*1.1);
  for(let s=1;s<5;s++){
   const shift=s%2===0?-s:s;
   const curve=p.map((v,l)=>l>=2&&l<=5?v+scale*shift*([0,0,-1,3,1,-1.45][l]):v);
   line(g,curve,'#ff94499e',scale*.58)
  }
  for(let d=0;d<53;d++){
   const t=(Math.sin(d*1.36+j)*.5+.5),[px,py]=bez(p,t);
   colorDot(g,px+Math.sin(d*138)*7,py+Math.cos(d*15.51)*Math.sin(t*3.14)*14,scale*(.44+.5*Math.abs(Math.sin(d))),'#ffa75a98')
  }
 }));
 g.globalAlpha=1;
 if(isHome&&!small)anchors.push(bez(arcs[arcs.length-1].p,0));
 if(!isHome&&!small)anchors.push(bez(arcs[arcs.length-1].p,1),bez(arcs[2].p,0));
 anchors.forEach(([x,y])=>{light(g,x,y,45*scale,.85);colorDot(g,x,y,4.4*scale,'#ffcc7c');colorDot(g,x,y,2.7*scale,'white')})
}
function drawSky(t){
 const {ctx:c,w,h}=dim.get(sky);c.clearRect(0,0,w,h);
 if(film)c.drawImage(still,0,0,w,h);
 c.globalCompositeOperation='lighter';
 arcs.forEach(({p,j,strength},i)=>{
  let f=(t*(.108+.028*(j%3))+i*.376)%1;
  for(let m=1;m<=2;m++){
   let u=(f+(m-1)*.52)%1;
   const [x,y]=bez(p,u),opacity=Math.sin(Math.PI*u)*strength;
   light(c,x,y,(m===1?24:12),opacity);
   for(let v=1;v<=8;v++){
    const [a,b]=bez(p,Math.max(0,u-v*.009));c.globalAlpha=opacity*(1-v*.1);colorDot(c,a,b,1.6-.13*v,'#ffb554')
   }
   c.globalAlpha=1;
  }
 });
 anchors.forEach(([x,y],j)=>{
  const r=(t*.43+j*.34)%1;light(c,x,y,23+7*Math.cos(j+t*2),.78);
  c.beginPath();c.arc(x,y,5+r*19,0,tau);c.strokeStyle='rgba(255,154,68,'+(.78*(1-r)**2)+')';c.lineWidth=1.1;c.stroke()
 });c.globalCompositeOperation='source-over'
}
const networkNodes=[[-.78,-.31,1,1],[-.35,-.73,0,0],[.26,-.77,1,0],[.81,-.38,0,1],[.78,.41,1,0],[.32,.76,0,1],[-.31,.8,1,1],[-.76,.42,0,0]];
function drawNode(c,x,y,r,own,warehouse){
 c.save();c.translate(x,y);c.scale(r/25,r/25);
 colorDot(c,0,1,24.5,'#fffcf6');c.lineJoin='round';c.lineCap='round';
 c.strokeStyle=own?'#e6540e':'#26233d';c.lineWidth=1.7;
 c.beginPath();c.moveTo(-13,10);c.lineTo(13,10);
 if(warehouse){c.moveTo(-11,10);c.lineTo(-11,-4);c.lineTo(0,-11);c.lineTo(11,-4);c.lineTo(11,10);c.moveTo(-6,10);c.lineTo(-6,0);c.lineTo(6,0);c.lineTo(6,10);c.moveTo(-6,4);c.lineTo(6,4)}
 else {c.rect(-9,-12,12,22);c.rect(3,-5,7,15);for(let i=-7;i<8;i+=5){c.moveTo(-5,i);c.lineTo(-1,i)}}
 c.stroke();c.restore()
}
let mouseX=0,mouseY=0,moveX=0,moveY=0;
net.addEventListener('pointermove',ev=>{if(ev.pointerType!=='mouse'||paused)return;const b=net.getBoundingClientRect();mouseX=ev.clientX-b.left-b.width/2;mouseY=ev.clientY-b.top-b.height/2});
net.addEventListener('pointerleave',()=>{mouseX=mouseY=0});
function drawNet(t){
 const {ctx:c,w,h}=dim.get(map),r=Math.min(w,h)*.5;
 c.clearRect(0,0,w,h);c.save();c.translate(w/2,h/2);
 moveX+=(mouseX-moveX)*.065;moveY+=(mouseY-moveY)*.065;
 let v=displayPhase;
 const sc=paused?1:smooth((innerHeight-net.getBoundingClientRect().top)/Math.min(innerHeight*.68,h+180));
 const pull=.25*(1-sc)+.03*Math.cos(v*3);
 gem.style.transform='translate(-50%, -50%) scale('+(.75+sc*.25)+') rotate('+(-22*(1-sc)+4*Math.sin(v*2))+'deg)';
 const r0=r*(.25+.031*Math.sin(t*.9)+.016*v);
 gradient(c,0,0,r*.91,[[0,'#f9894155'],[.4,'#ffae633a'],[1,'#fa641b00']]);
 for(let j=0;j<=4;j++){c.beginPath();c.arc(0,0,r*(.28+.154*j),0,tau);c.strokeStyle='#b873421e';c.lineWidth=1;c.stroke()}
 const size=Math.max(16,Math.min(33,r*.167));
 for(const [j,[nx,ny,own,wh]] of networkNodes.entries()){
  const a=nx*(w*.5-size*.46)*(1+pull),b=ny*(r-size*.35)*(1+pull);
  const x=a+Math.sin(t*.7+j*4)*4+moveX*.038,y=b+Math.sin(t*.65+j*7.7)*5+moveY*.038;
  const p=[x,y,x*.6-y*.22,y*.63+x*.18,x*.235+y*.16,y*.34-x*.13,0,0];
  const base=own?'#fa641b':'#26233b';
  if(sc>.03){
   const reveal=smooth(1.7*sc-j*.08),length=Math.hypot(x,y)*1.13;
   c.globalAlpha=smooth(2.2*sc-j*.12);
   c.setLineDash([length*reveal,length+2]);line(c,p,base+'86',1.5);c.setLineDash([]);
   if(reveal<1){const [lx,ly]=bez(p,reveal);colorDot(c,lx,ly,3.8,base)}

   for(let k=0;k<2;k++){
    let u=(t*.165+.277*j+k*.5+v*.45)%1;
    if(u>reveal)continue;
    const [px,py]=bez(p,u);colorDot(c,px,py,2.55,base);
    if(own)light(c,px,py,12,.53*sc)
   }
  }
  c.globalAlpha=1;drawNode(c,x,y,size,own,wh)
 }
 colorDot(c,0,0,r0*.89,'#fff9ee');
 for(let k=0;k<2;k++){
  const color=k?'#ec6620':'#191625';
  c.beginPath();c.ellipse(0,0,r0*1.41,r0*.96,k?-.7:.91,0,tau);c.strokeStyle=color+'51';c.lineWidth=1;c.stroke();
  for(let j=0;j<90;j++){
   const angle=(k?1:-1)*t*.51+j*2.319+v*.85, tilt=k?-.7:.91, a=Math.cos(angle)*r0*1.41,b=Math.sin(angle)*r0*.96;
   const x=a*Math.cos(tilt)-b*Math.sin(tilt)+3*Math.cos(t+j*8),y=a*Math.sin(tilt)+b*Math.cos(tilt)+3*Math.sin(j+t);
   c.globalAlpha=.52+.35*Math.cos(t*.8+j);colorDot(c,x,y,.65+(j%8===1?1.85:.7)*(.6+.4*Math.sin(angle)),color)
  }c.globalAlpha=1
 }
 c.restore()
}
function controlVideo(){
 if(!film)return;
 const src=portrait.matches?'/media/abend.mp4':'/media/stadt.mp4';
 if(film.getAttribute('src')!==src)film.classList.remove('active');
 if(paused||!skyVisible||document.hidden){film.autoplay=false;film.pause();return}
 film.defaultMuted=film.muted=film.playsInline=true;
 film.autoplay=true;
 if(film.getAttribute('src')!==src)film.src=src;
 if(film.paused)film.play().catch(()=>{}); // Keep the animated poster if playback is unavailable.
}
if(film){
 film.addEventListener('playing',()=>{
  if(paused||!skyVisible||document.hidden){film.pause();return}
  film.classList.add('active');
 });
 film.addEventListener('error',()=>film.classList.remove('active'));
 // Some embedded browsers require a real gesture, even for a muted inline video.
 const resumeInline=e=>{
  if(!e.isTrusted||!film.paused||paused||!skyVisible||document.hidden||playBtn.contains(e.target))return;
  controlVideo();
 };
 for(const name of ['pointerup','touchend','keydown','click']){
  document.addEventListener(name,resumeInline,{passive:true,capture:true});
 }
}
function mode(){
 scrollDirty=true;
 body.classList.toggle('paused',paused);
 playBtn.title=paused?'Animationen abspielen':'Animationen pausieren';playBtn.setAttribute('aria-label',playBtn.title);
 if(paused){displayPhase=phase;moveX=moveY=0}
 controlVideo();request();
}
playBtn.onclick=()=>{paused=!paused;mode()};
reduce.addEventListener('change',e=>{paused=e.matches;mode()});
const progressEl=$('.pageprogress'),scene=$('.scenery'),gem=$('.ringlogo'),tiles=$$('.panel'),photoLayers=tiles.map(t=>$('img',t));
const team=$('.teamimg'),teamPhoto=$('img',team);
function handleScroll(){
 const y=Math.max(0,scrollY),step=clamp(y/Math.max(1,document.documentElement.scrollHeight-innerHeight));
 const shift=film&&!paused?Math.min(y,hero.offsetHeight)*.15:0;
 const shifts=tiles.map(panel=>{
   const rect=panel.getBoundingClientRect();
   return paused?0:clamp((innerHeight-rect.top)/(innerHeight+rect.height))-.5
 });
 const box=team.getBoundingClientRect();
 const progress=paused?1:clamp((innerHeight-box.top)/(Math.min(box.height,innerHeight*.72)+80));
 if(box.top<innerHeight&&box.bottom>0||paused){
  teamPhoto.style.transform='scale('+(1+.14*(1-smooth(progress)))+')';
  team.style.clipPath='inset(0 '+(18*(1-smooth(progress)))+'% 0 0 round 1.4rem)';
 }
 bar.classList.toggle('scrolled',y>35);
 progressEl.style.transform='scaleX('+step+')';
 if(film&&skyVisible){scene.style.transform=sky.style.transform='translate3d(0,'+shift+'px,0) scale('+(1+shift*.00055)+')'}
 photoLayers.forEach((img,i)=>{img.style.setProperty('--shift',(shifts[i]*10)+'%');img.style.setProperty('--enlarge',paused?'1':'1.115')});
}
function request(){if(!raf&&!document.hidden)raf=requestAnimationFrame(tick)}
function tick(time){
 raf=0;
 if(scrollDirty){scrollDirty=false;handleScroll()}
 if(dirty){
  // An accordion or a resized network graphic must not reset the hero canvases.
  const size=dim.get(sky);
  if(!size||size.w!==sky.clientWidth||size.h!==sky.clientHeight||size.D!==pixelRatio(size.w))compose();
  resizeCanvas(map);dirty=false
 }
 if(!paused){
  if(prev)elapsed+=Math.min(.055,(time-prev)/1000);
  displayPhase+=(phase-displayPhase)*.07;
 }
 prev=time;
 if(skyVisible)drawSky(elapsed);
 if(mapVisible)drawNet(elapsed);
 if(!paused&&(mapVisible||skyVisible))request()
}
const observe=new IntersectionObserver(entries=>{
 entries.forEach(e=>{if(e.target===hero){skyVisible=e.isIntersecting;scrollDirty=true;controlVideo()}else mapVisible=e.isIntersecting});request()
});
observe.observe(hero);observe.observe(net);
addEventListener('scroll',()=>{scrollDirty=true;request()},{passive:true});

const sizeCheck=new ResizeObserver(()=>{dirty=scrollDirty=true;request()});sizeCheck.observe(sky);sizeCheck.observe(map);
portrait.addEventListener('change',()=>{dirty=true;controlVideo();request()});
document.addEventListener('visibilitychange',()=>{controlVideo();prev=0;request()});
addEventListener('pageshow',()=>{scrollDirty=true;dirty=true;controlVideo();request()});
selectPhase(0);mode()
})();
