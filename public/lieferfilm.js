(()=>{
'use strict';
const player=document.querySelector('.portal-film');
if(!player||!('IntersectionObserver' in window))return;
const video=player.querySelector('video');
const controls=player.querySelector('.portal-controls');
const toggle=controls.querySelector('.portal-toggle');
const slider=controls.querySelector('input');
const time=controls.querySelector('.portal-time');
const fallback=player.querySelector('.portal-alt');
let visible=false,manualPause=false,requested=false,failed=false,frame=0;
let globalPause=document.body.classList.contains('paused');

function progress(){
 const duration=video.duration;
 if(!Number.isFinite(duration)||duration<=0)return;
 const at=video.currentTime;
 slider.disabled=false;
 slider.max=duration;
 slider.value=at;
 slider.style.setProperty('--played',(at/duration*100)+'%');
 const label=Math.floor(at/60)+':'+String(Math.floor(at%60)).padStart(2,'0');
 if(time.textContent!==label||!slider.hasAttribute('aria-valuetext')){
  time.textContent=label;
  slider.setAttribute('aria-valuetext',Math.floor(at)+' von '+Math.round(duration)+' Sekunden');
 }
}
function track(){
 progress();
 if(!video.paused&&!failed)frame=requestAnimationFrame(track);
}
function state(){
 cancelAnimationFrame(frame);
 const running=!video.paused;
 player.classList.toggle('playing',running);
 toggle.title=running?'Video pausieren':'Video abspielen';
 toggle.setAttribute('aria-label',toggle.title);
 track();
}
function sync(){
 if(failed)return;
 if(document.hidden||manualPause||(!requested&&(globalPause||!visible))){
  video.pause();
 }else if(video.paused){
  video.play().catch(state); // Some browsers require a tap even for muted playback.
 }
}
function play(){
 requested=true;
 manualPause=false;
 sync();
}
function error(){
 failed=true;
 cancelAnimationFrame(frame);
 controls.hidden=true;
 fallback.hidden=false;
 video.controls=true;
}
if(video.error){error();return}
video.addEventListener('error',error);
video.addEventListener('loadedmetadata',progress);
video.addEventListener('seeked',progress);
video.addEventListener('play',state);
video.addEventListener('pause',state);
toggle.addEventListener('click',()=>{
 if(video.paused){play();return}
 requested=false;
 manualPause=true;
 video.pause();
});
controls.querySelector('.portal-replay').addEventListener('click',()=>{
 video.currentTime=0;
 play();
});
slider.addEventListener('input',()=>{
 video.currentTime=Number(slider.value);
 progress();
});
video.muted=true;
video.controls=false;
controls.hidden=false;
state();

// Load the clip only as it enters view. A deliberate play is allowed even with reduced motion.
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting&&entry.intersectionRatio>=.38;
 if(!entry.isIntersecting)requested=false;
 sync();
},{threshold:[0,.38]}).observe(video);
new MutationObserver(()=>{
 const paused=document.body.classList.contains('paused');
 if(paused===globalPause)return;
 globalPause=paused;
 requested=false;
 sync();
}).observe(document.body,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',sync);
})();
