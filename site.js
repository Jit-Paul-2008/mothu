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

const arrow='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14"/></svg>';
const icons={
 YouTube:'<rect x="1.5" y="5" width="21" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
 Instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.4"/><circle cx="17.4" cy="6.8" r=".6" fill="currentColor"/>',
 LinkedIn:'<rect x="3" y="3" width="18" height="18" rx="2"/><path stroke-width="2.2" d="M7.5 10v7m4-7v7m0-3.7c0-4.1 5.1-4.2 5.1-.4V17"/><circle cx="7.5" cy="7" r=".65" fill="currentColor"/>',
 WhatsApp:'<path d="M7.9 20.3 2.8 22l1.5-5.2A9.3 9.3 0 1 1 7.9 20.3Z"/><path d="M8 7q.6-.5 1 .3l1.3 2.4-1 1.3q1 2.5 3.9 3.7l1.3-1.1 2.7 1.4c.3 1.4-1 2.7-2.2 2.7-3.7 0-8.4-4.9-8.4-8.2A3 3 0 0 1 8 7Z"/>'
};
let emblem=0,sourceMark=0,targetMark=0,phase=1;
let lamp=0,hover=false,cameraZoom=0,scene=0,lastStep=0;
const linkHint=(name,href)=>{
 if(name==='LinkedIn')return 'Jit Paul';
 if(name==='WhatsApp')return 'Business inquiries';
 const id=href.split(/[?#]/)[0].split('/').filter(Boolean).at(-1);
 return '@'+id.replace(/^@/,'');
};
function mark(id){emblem=id;dirty=true}
for(const [name,href] of Object.entries(socials)){
 if(!url(href))continue;
 const a=document.createElement('a');
 const id=Object.keys(icons).indexOf(name)+1;
 const icon='<svg aria-hidden="true" viewBox="0 0 24 24">'+(icons[name]||'')+'</svg>';
 a.innerHTML=icon+'<strong>'+safe(name)+'</strong><span>'+safe(linkHint(name,href))+'</span>'+arrow;
 a.href=href;a.target='_blank';a.rel='noopener noreferrer';
 a.onpointerenter=a.onfocus=()=>mark(id);
 a.onpointerleave=()=>{if(document.activeElement!==a)mark(0)};
 a.onblur=()=>mark(0);
 $('#links').append(a);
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
const external=href=>'href="'+safe(href)+'" target="_blank" rel="noopener noreferrer"';
function storyPage(index){
 const f=films[current],beats=f.scenes||[];
 scene=clamp(index,0,beats.length);
 const [title,caption,body]=scene===0?[f.title,f.status+'  /  '+f.year,f.story]:beats[scene-1];
 $('#story-copy').innerHTML='<div class="eyebrow">'+safe(caption)+'</div><h2 id="dialog-title">'+safe(title)+'</h2><p>'+safe(body)+'</p>';
 $('#story-copy').animate?.([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:motion.matches?0:430,easing:'ease-out'});
 $('#story-poster').style.opacity=scene?0:1;
 $('#story-progress').textContent=number(scene)+' / '+number(beats.length);
 $('#story-meter').style.transform='scaleX('+((scene+1)/(beats.length+1))+')';
 $('#story-prev').disabled=scene===0;
 $('#story-next').textContent=scene===beats.length?'Back to films':'Continue';
 dialog.scrollTop=0;dirty=true;
}
function stepStory(by){
 const last=films[current].scenes?.length||0;
 if(scene+by>last){dialog.close();return}
 if(scene+by>=0)storyPage(scene+by);
}
$('#explore').onclick=()=>{
 const f=films[current];if(!f)return;
 if(expanded)explode(false);
 turn=speed=pitch=0;
 const watch=url(f.video)?'<a '+external(f.video)+'>Watch film '+arrow+'</a>':
  url(socials.YouTube)?'<a '+external(socials.YouTube)+'>Mothu. on YouTube '+arrow+'</a>':'';
 showModal('detail',`<img id="story-poster" alt="" src="${safe(f.image)}">
 <div class="story-layout">
  <div class="story-top"><span>${safe(f.title)}</span> ${watch}</div>
  <div id="story-copy" aria-live="polite" aria-atomic="true"><h2 id="dialog-title">${safe(f.title)}</h2></div>
  <div class="story-controls">
   <span id="story-progress"></span><div class="meter"><div id="story-meter"></div></div>
   <button id="story-prev" aria-label="Previous scene">←</button>
   <button id="story-next" class="cta">Continue</button>
  </div>
 </div>`);
 storyPage(0);
 $('#story-next').onclick=()=>stepStory(1);
 $('#story-prev').onclick=()=>stepStory(-1);
 lastStep=performance.now();
};
$('#archive').onclick=()=>{
 const rows=films.map((f,i)=>`<a class="row" href="${chapter(i)}">
 <img alt="" src="${safe(f.image)}"><span>${safe(f.title)}</span><time>${safe(f.year)}</time></a>`).join('');
 showModal('index','<div class="notes"><h2 id="dialog-title">Film index</h2>'+rows+'</div>');
};
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{
 if(e.target===dialog||e.target.closest('a.row'))dialog.close();
};
dialog.onclose=()=>{scene=0;dirty=true};
const reading=()=>dialog.open&&dialog.className==='detail';
dialog.onwheel=e=>{
 if(!reading()||dialog.scrollHeight>dialog.clientHeight+1||e.ctrlKey)return;
 e.preventDefault();
 if(Math.abs(e.deltaY)<4||performance.now()-lastStep<680)return;
 lastStep=performance.now();
 storyPage(scene+Math.sign(e.deltaY));
};
let touch;
dialog.ontouchstart=e=>{touch=e.touches[0]};
dialog.ontouchend=e=>{
 if(!reading()||!touch)return;
 const end=e.changedTouches[0],dx=end.clientX-touch.clientX,dy=end.clientY-touch.clientY;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)storyPage(scene-Math.sign(dx));
 touch=null;
};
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
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(dialog.open){
  if(reading()&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
   e.preventDefault();storyPage(scene+(e.key==='ArrowRight'?1:-1));
  }
  return;
 }
 if(e.key==='Escape'){explode(false);return}
 const step={ArrowLeft:-1,ArrowRight:1}[e.key];
 if(step){e.preventDefault();location.hash=chapter((current+step+n+1)%(n+1))}
});
addEventListener('pointermove',e=>{
 if(e.pointerType==='mouse'){
  hover=true;goalX=e.clientX/innerWidth-.5;goalY=.5-e.clientY/innerHeight;
 }
});
addEventListener('pointerout',e=>{if(!e.relatedTarget){hover=false;goalX=goalY=0}});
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
 emblem=sourceMark=targetMark=0;phase=1;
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
 if((dialog.open&&!reading())||document.hidden)return;
 const still=motion.matches,dt=Math.min(.064,(t-previous)/1000);previous=t;
 const target=reading()?current:scrollPosition();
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
  const beat=reading()?Math.min(2,scene):0;
  cameraZoom+=(beat-cameraZoom)*ease;
  lamp+=((hover&&!still&&!reading()?1:0)-lamp)*ease;
  if(emblem!==targetMark&&(phase>.51||still)){
   sourceMark=targetMark;targetMark=emblem;phase=0;
  }
  phase=still?1:clamp(phase+dt*1.76);
  const intro=still||drag||expanded||position>0||reading()?0:.77*clamp(1-(t-started)/1620)**2;
  if(!drag&&!still){turn+=speed*dt*60;speed*=Math.exp(-dt*7)}
  try{
   const points=renderer(kind,still?0:t*.001,travel,split,x,y,turn-intro*.95,pitch,
      sourceMark,targetMark,phase*phase*(3-2*phase),cameraZoom,lamp,intro);
   placeLabels(Math.abs(travel)<.04?points:null);
   document.body.classList.add('live');
  }catch(error){fallback(error)}
 }else{placeLabels(null);document.body.classList.remove('live')}
 dirty=false;
}
motion.onchange=()=>{dirty=true};
const started=performance.now();
position=scrollPosition();select(Math.round(position));setup();frame(started);
