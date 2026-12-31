'use strict';
const $=selector=>document.querySelector(selector);
const canvas=$('canvas'), dialog=$('dialog'), article=$('article');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const n=films.length, names=['crown','helm','capsule'];
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const safe=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const url=s=>/^https:\/\//.test(s);
const chapter=i=>i===n?'#about':'#film-'+(i+1);
const number=i=>String(i+1).padStart(2,'0');
const sections=[], timeline=$('.timeline');
let current=-1,kind=-1,expanded=false,dirty=true,renderer,audio,soundtrack;
let split=0,turn=0,pitch=0,speed=0,drag=null;
let goalX=0,goalY=0,x=0,y=0,previous=0,position=0,previousPosition=-1;
const locations=[];
function measure(){
 sections.forEach((s,i)=>locations[i]=s.offsetTop);
 dirty=true;
}

for(const [name,href] of Object.entries(socials)){
 if(!url(href))continue;
 const a=document.createElement('a');
 a.textContent=name+' ↗';a.href=href;$('#links').append(a);
}
for(let i=0;i<=n;i++){
 const section=document.createElement('section');
 section.id=chapter(i).slice(1);
 section.setAttribute('aria-label',films[i]?.title||'About Mothu.');
 $('main').append(section);sections.push(section);
 if(i<n){
  const link=document.createElement('a');
  link.href=chapter(i);link.textContent=number(i);
  link.setAttribute('aria-label',films[i].title);
  timeline.append(link);
 }
}
timeline.classList.toggle('long',n>3);
measure();
addEventListener('resize',measure);
addEventListener('pageshow',measure);
const resize=new ResizeObserver(measure);resize.observe($('main'));

function showModal(type,html){
 dialog.className=type;article.innerHTML=html;
 dialog.showModal();dialog.scrollTop=0;
}
$('#explore').onclick=()=>{
 const f=films[current];if(!f)return;
 const watch=url(f.video)?'<a class="cta" href="'+safe(f.video)+'">Watch film ↗</a>':'';
 showModal('detail',`<img class="poster" alt="" src="${safe(f.image)}"><div class="notes">
  <div class="eyebrow">${safe(f.status)} &nbsp; / &nbsp; ${safe(f.year)}</div>
  <h2 id="dialog-title">${safe(f.title)}</h2><p>${safe(f.story)}</p>${watch}</div>`);
};
$('#archive').onclick=()=>{
 const rows=films.map((f,i)=>`<a class="row" href="${chapter(i)}">
 <img alt="" src="${safe(f.image)}">${safe(f.title)}<time>${safe(f.year)}</time></a>`).join('');
 showModal('index','<div class="notes"><h2 id="dialog-title">Film index</h2>'+rows+'</div>');
};
dialog.onclick=e=>{if(e.target===dialog||e.target.closest('a,button'))dialog.close()};
dialog.onclose=()=>{dirty=true};
function displayStill(){
 const suffix=expanded?'-parts':'';
 const file=w=>kind<0?films[current].image:'stills/'+kind+suffix+'-'+w+'.webp';
 $('source').srcset=file(780);
 $('#still').src=file(1680);
}
function explode(on){
 if(on!==expanded&&audio?.state==='running')soundtrack.click(on);
 expanded=on;dirty=true;
 if(!renderer||kind<0)displayStill();
 $('#parts').setAttribute('aria-pressed',String(on));
 const label=on?'Reassemble':'Disassemble';
 $('#parts em').textContent=label;
 $('#parts').setAttribute('aria-label',label+' model');
}
$('#parts').onclick=()=>explode(!expanded);
addEventListener('keydown',e=>{
 if(dialog.open||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='Escape'){explode(false);return}
 const step={ArrowLeft:-1,ArrowRight:1}[e.key];
 if(step){e.preventDefault();location.hash=chapter((current+step+n+1)%(n+1))}
});
addEventListener('pointermove',e=>{
 if(e.pointerType==='mouse'){
  goalX=e.clientX/innerWidth-.5;goalY=.5-e.clientY/innerHeight;
 }
});
canvas.onpointerdown=e=>{
 if(!e.isPrimary||current===n||e.button!==0)return;
 drag={x:e.clientX,y:e.clientY,id:e.pointerId};
 canvas.setPointerCapture(e.pointerId);
 speed=0;
};
canvas.onlostpointercapture=()=>{drag=null};
canvas.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 turn-=dx*.009;pitch=clamp(pitch+dy*.005,-.86,.86);
 speed=clamp(-dx*.009,-.08,.08);
 drag.x=e.clientX;drag.y=e.clientY;dirty=true;
};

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
 const setTrack=name=>{
  if(last===name)return;last=name;
  for(const [key,node] of Object.entries(tracks))node.gain.setTargetAtTime(key===name?1:0,audio.currentTime,.35);
 };
 // A short mechanical latch, made from the same noise as the ambience.
 setTrack.click=open=>{
  const src=audio.createBufferSource(),eq=audio.createBiquadFilter(),amp=audio.createGain();
  const now=audio.currentTime;
  eq.type='bandpass';eq.frequency.setValueAtTime(open?310:1240,now);
  eq.frequency.exponentialRampToValueAtTime(open?1240:310,now+.16);
  amp.gain.setValueAtTime(.53,now);amp.gain.exponentialRampToValueAtTime(.001,now+.22);
  src.buffer=buffer;src.connect(eq).connect(amp).connect(bus);src.start(now);src.stop(now+.24);
 };
 return setTrack;
}
$('#audio').onclick=async function(){
 if(!audio){audio=new AudioContext();soundtrack=ambience();soundtrack(films[current]?.model||'quiet');await audio.resume()}
 else if(audio.state==='running')await audio.suspend();else await audio.resume();
 const on=audio.state==='running';this.setAttribute('aria-pressed',on);
 this.lastElementChild.textContent='Sound '+(on?'on':'off');
};
function select(i){
 current=i;
 const f=films[i],end=i===n;
 kind=end?3:names.indexOf(f.model);
 split=turn=pitch=speed=0;drag=null;explode(false);
 document.body.dataset.kind=kind;
 document.body.dataset.chapter=i;
 document.body.classList.toggle('ending',end);
 $('.copy').hidden=end;$('#bio').hidden=!end;
 if(f){
  $('#year').textContent=f.year;$('#place').textContent=f.place;
  const title=$('h1');
  title.textContent=f.lines?.[0]||f.title;
  title.classList.toggle('pair',!!f.lines);
  if(f.lines?.[1]){
   const italic=document.createElement('i');
   italic.textContent=f.lines[1];title.append(' ',italic);
  }
 }
 document.body.classList.toggle('has-model',kind>=0&&kind<3);
 $('#prev').href=chapter((i+n)%(n+1));
 $('#next').href=$('#scroll').href=chapter((i+1)%(n+1));
 $('#scroll span').textContent=end?'Back to start':'Scroll to explore';
 $('#scroll').setAttribute('aria-label',$('#scroll span').textContent);
 [...timeline.children].forEach((a,j)=>a.setAttribute('aria-current',String(i===j)));
 if(n>3&&!end)timeline.scrollLeft=timeline.children[i].offsetLeft-timeline.offsetLeft-timeline.clientWidth/2+20;
 soundtrack?.(end?'quiet':f.model||'helm');
}
const labels=$('#labels');
labels.innerHTML='<svg><path/><circle r="3"/><path/><circle r="3"/><path/><circle r="3"/></svg><span></span><span></span><span></span>';
function placeLabels(points){
 const visible=Boolean(points&&expanded&&innerWidth/innerHeight>=1.04&&innerHeight>560);
 labels.classList.toggle('show',visible);
 if(!visible)return;
 const width=labels.clientWidth,height=labels.clientHeight;
 points.forEach(([title,x,y],i)=>{
  const label=labels.children[i+1],svg=labels.children[0];
  const endX=width*.955,endY=height*(.235+i*.207);
  const dot=svg.children[2*i+1];
  dot.setAttribute('cx',x*width);dot.setAttribute('cy',y*height);
  svg.children[2*i].setAttribute('d','M'+x*width+' '+y*height+' L'+(endX-154)+' '+endY+' H'+endX);
  label.style.top=endY+'px';if(label.textContent!==title)label.textContent=title;
 });
}
function fallback(error){
 placeLabels(null);
 renderer=null;document.body.classList.remove('live');displayStill();
 if(error)console.warn('Using rendered artwork',error);
}
function setup(){
 try{renderer=window.createGallery?.(canvas);dirty=true}
 catch(error){fallback(error)}
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
canvas.addEventListener('webglcontextrestored',setup);
function scrollPosition(){
 const top=scrollY;
 const i=clamp(Math.floor(top/locations[1]),0,n-1);
 return clamp(i+(top-locations[i])/(locations[i+1]-locations[i]),0,n);
}
function frame(t){
 requestAnimationFrame(frame);
 if(dialog.open||document.hidden)return;
 const still=motion.matches,dt=Math.min(.064,(t-previous)/1000);previous=t;
 const target=scrollPosition();
 if(Math.abs(target-position)>.001||target!==previousPosition){
  position=still||Math.abs(target-position)<.001?target:position+(target-position)*(1-Math.exp(-dt*15));
  dirty=true;
 }
 if(!dirty&&(still||!renderer||kind<0))return;
 const i=Math.round(position),travel=still?0:position-i;
 if(i!==current)select(i);
 if(previousPosition!==position||dirty){
  const a=clamp((Math.abs(travel)-.09)*4.4);
  $('#overlay').style.opacity=1-a;
  $('#overlay').style.transform='translateY('+(-travel*9)+'vh)';
  if(!renderer||kind<0)$('#still').style.opacity=1-a;
  const pulse=clamp((Math.abs(travel)-.36)*9);
  $('.date').style.opacity=pulse;
  if(pulse>0){
   const first=Math.floor(position),f=films[first],g=films[first+1];
   $('.date').textContent=g&&Number(f.year)&&Number(g.year)?Math.round(+f.year+(g.year-f.year)*(position-first)):'Mothu.';
  }
  previousPosition=position;
 }
 if(renderer&&kind>=0){
  const ease=still?1:1-Math.exp(-dt*6);
  x+=((still?0:goalX)-x)*ease;y+=((still?0:goalY)-y)*ease;
  split+=((expanded?1:0)-split)*ease;
  const intro=still||drag||expanded||position>0?0:clamp(1-(t-started)/1700)**3;
  if(!drag&&!still){turn+=speed*dt*60;speed*=Math.exp(-dt*7)}
  try{
   const points=renderer(kind,still?0:t*.001,travel,split+intro*.86,x,y,turn-intro*.85,pitch);
   placeLabels(Math.abs(travel)<.04?points:null);
   document.body.classList.add('live');
  }catch(error){fallback(error)}
 }else{placeLabels(null);document.body.classList.remove('live')}
 dirty=false;
}
motion.onchange=()=>{dirty=true};
const started=performance.now();
position=scrollPosition();select(Math.round(position));setup();frame(started);
