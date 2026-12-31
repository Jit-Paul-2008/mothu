const $=s=>document.querySelector(s), dialog=$('dialog'), article=$('article');
const number=n=>String(n).padStart(2,'0');
const url=s=>/^https:\/\//.test(s);
for(const [name,href] of Object.entries(socials)) if(url(href)){
 const a=document.createElement('a');a.href=href;a.textContent=name+' ↗';$('#links').append(a);
}
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let active=-1, audio,soundtrack,px=0,py=0;
const chapters=films.map((f,i)=>{
 const section=document.createElement('section');
 section.id='film-'+(i+1);section.setAttribute('aria-label',f.title);
 $('main').append(section);
 $('.rail').insertAdjacentHTML('beforeend',`<a href="#${section.id}" aria-label="${safe(f.title)}">${number(i+1)}</a>`);
 return section;
});
$('#explore').onclick=()=>{
 const f=films[active];
 article.innerHTML=`<img class="poster" alt="" src="${safe(f.image)}"><div class="notes"><small>${safe(f.status)}</small><h2>${safe(f.title)}</h2><p>${safe(f.story)}</p>${url(f.video)?'<a href="'+safe(f.video)+'">Watch film ↗</a>':''}</div>`;
 dialog.showModal();
};
$('#archive').onclick=()=>{
 article.innerHTML='<div class="notes"><small>Film index</small>'+films.map((f,i)=>`<a class="row" href="#film-${i+1}"><img alt="" src="${safe(f.image)}">${safe(f.title)} <span>↘</span></a>`).join('')+'</div>';
 dialog.showModal();
};
dialog.onclick=e=>{if(e.target.closest('a,button')||e.target===dialog)dialog.close()};
addEventListener('pointermove',e=>{
 if(e.pointerType==='mouse'){px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5}
});
addEventListener('keydown',e=>{
 if(dialog.open||e.metaKey||e.ctrlKey||e.altKey)return;
 const step={ArrowLeft:-1,ArrowRight:1}[e.key];
 if(step)location.hash='film-'+((active+step+films.length)%films.length+1);
});
function ambience(){
 const bus=audio.createGain();bus.gain.value=.23;bus.connect(audio.destination);
 const buffer=audio.createBuffer(1,audio.sampleRate*8,audio.sampleRate);
 const data=buffer.getChannelData(0);
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 const tracks={};
 for(const [name,hz,rate] of [['crown',290,.12],['helm',950,.085],['capsule',460,.28]]){
  const out=tracks[name]=audio.createGain();out.gain.value=0;out.connect(bus);
  const src=audio.createBufferSource(),filter=audio.createBiquadFilter();
  filter.frequency.value=hz;src.buffer=buffer;src.loop=true;
  src.connect(filter).connect(out);src.start();
  const lfo=audio.createOscillator(),depth=audio.createGain();
  lfo.frequency.value=rate;depth.gain.value=hz*.65;lfo.connect(depth).connect(filter.frequency);lfo.start();
  if(name==='capsule'){
   const hum=audio.createOscillator(),amp=audio.createGain();hum.frequency.value=60;amp.gain.value=.09;
   hum.connect(amp).connect(out);hum.start();
  }
  if(name==='crown'){
   const tick=audio.createBufferSource(),pulse=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);
   const samples=pulse.getChannelData(0);
   for(let i=0;i<2500;i++)samples[i]=data[i]*Math.exp(-i/220)*.32;
   tick.buffer=pulse;tick.loop=true;tick.connect(out);tick.start();
  }
 }
 let last;
 return name=>{
  if(last===name)return;last=name;
  for(const [key,node] of Object.entries(tracks))node.gain.setTargetAtTime(key===name?1:0,audio.currentTime,.35);
 };
}
$('#audio').onclick=async function(){
 if(!audio){audio=new AudioContext();soundtrack=ambience();soundtrack(films[active].model||'helm');await audio.resume()}
 else if(audio.state==='running')await audio.suspend();else await audio.resume();
 const on=audio.state==='running';this.setAttribute('aria-pressed',on);
 this.innerHTML='<i>▏▎▏</i> Sound '+(on?'on':'off');
};
const clamp=v=>Math.min(1,Math.max(0,v));
const canvas=$('canvas'),world=$('.world'),hud=$('.hud'),valley=$('.valley');
let render,previous=-1,about=false;
try{render=window.createGallery(canvas)}catch(error){console.warn('Using film stills',error)}
function fallback(){
 render=null;document.body.classList.remove('live');
}
canvas.addEventListener('webglcontextlost',fallback);
function select(i){
 active=i;
 const f=films[i],n=films.length;
 $('#still').src=f.image;
 $('.caption small').textContent=f.place+'   /   '+f.year;
 $('#explore strong').textContent=f.title;
 $('#prev').href='#film-'+(i||n);
 $('#next').href='#film-'+((i+1)%n+1);
 $('.scroll').href=i===n-1?'#about':'#film-'+(i+2);
 [...$('.rail').children].forEach((a,j)=>a.setAttribute('aria-current',String(i===j)));
 document.body.dataset.kind=f.model||'still';
}
function frame(t){
 const pos=scrollY/chapters[0].offsetHeight;
 const i=Math.max(0,Math.min(films.length-1,Math.round(pos)));
 if(i!==active)select(i);
 const end=clamp(pos-films.length+1);
 const travel=Math.max(-.5,Math.min(.5,pos-i));
 const f=films[i],live=Boolean(render&&['helm','capsule','crown'].includes(f.model));
 if(previous!==pos||about!==(end>.5)){
  about=end>.5;hud.inert=about;
  const fade=reduce.matches?1:1-clamp((Math.abs(travel)-.27)*5);
  $('.caption').style.opacity=fade;
  world.style.opacity=1-end;
  hud.style.opacity=1-end;
  valley.style.transform='scale('+(reduce.matches?1:1+.32*travel*travel)+')';
  previous=pos;
 }
 soundtrack?.(about?'quiet':f.model||'helm');
 document.body.classList.toggle('live',live);
 if(live&&!dialog.open&&end<1){
  try{render(f.model,travel,t,reduce.matches?0:px,reduce.matches?0:py,reduce.matches)}
  catch(error){console.warn(error);fallback()}
 }
 requestAnimationFrame(frame);
}
frame(0);
