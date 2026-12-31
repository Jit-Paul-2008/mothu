const $=s=>document.querySelector(s), dialog=$('dialog'), article=$('article');
const number=n=>String(n).padStart(2,'0');
const url=s=>/^https:\/\//.test(s);
for(const [name,href] of Object.entries(socials)) if(url(href)){
 const a=document.createElement('a');a.href=href;a.textContent=name+' ↗';$('#links').append(a);
}
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
films.forEach((f,i)=>{
 const title=safe(f.title).replace('Costa Concordia','Costa<br><em>Concordia</em>').replace('Apollo 1','Apollo <em>1</em>').replace('Mary, Queen of Scots','Mary,<br><em>Queen of Scots</em>');
 $('main').insertAdjacentHTML('beforeend',`<section data-kind="${f.model||''}" id="film-${i+1}"><div class="stage">
 <img class="scene" alt="" src="${safe(f.image)}"><div class="shade"></div><canvas></canvas>
 <div class="copy"><small>${safe(f.place)} &nbsp; / &nbsp; ${safe(f.year)}</small>
 <h1>${title}</h1><button class="action">Explore film <b>↗</b></button></div>
 <div class="bottom"><div class="counter"><span>${number(i+1)}</span><div class="track"><div style="width:${(i+1)/films.length*100}%"></div></div>${number(films.length)}</div>
 <a class="scroll" href="#${i+1===films.length?'about':'film-'+(i+2)}">↓ Scroll to explore</a>
 <div class="controls"><a aria-label="Previous film" href="#film-${i||films.length}">←</a>
 <a aria-label="Next film" href="#film-${(i+1)%films.length+1}">→</a></div></div></div></section>`);
 $('#film-'+(i+1)+' button').onclick=()=>{
 dialog.className='detail';
 const name={crown:'Royal crown',helm:"Ship’s wheel",capsule:'Command module'}[f.model];
 article.innerHTML=`<div class="exhibit"><img alt="" src="${safe(f.image)}"><div class="placeholder"></div><label>${name||''} · Drag to rotate</label></div><div class="notes"><small>${safe(f.status)}</small><h2>${safe(f.title)}</h2><p>${safe(f.story)}</p>${url(f.video)?'<a class="action" href="'+safe(f.video)+'">Watch film ↗</a>':''}</div>`;
 dialog.showModal();
 if(name)window.inspectObject?.($('.placeholder'),f.model);
 };
});
$('#archive').onclick=()=>{
 dialog.className='';
 article.innerHTML='<small>Film index</small>'+films.map((f,i)=>`<a class="row" href="#film-${i+1}"><img alt="" src="${safe(f.image)}">${safe(f.title)} <span>↘</span></a>`).join('');
 dialog.showModal();
};
dialog.onclick=e=>{if(e.target.closest('a,button')||e.target===dialog)dialog.close()};
const scenes=[...document.querySelectorAll('section')].map(el=>({el,img:el.querySelector('img'),ctx:el.querySelector('canvas').getContext('2d')}));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let active=0,px=0,py=0,ax=0,ay=0;
addEventListener('pointermove',e=>{
 if(e.pointerType==='mouse'){px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5}
});
addEventListener('keydown',e=>{
 if(dialog.open||e.metaKey||e.ctrlKey||e.altKey)return;
 const step={ArrowLeft:-1,ArrowRight:1}[e.key];
 if(step)location.hash='film-'+((active+step+films.length)%films.length+1);
});
let audio,soundtrack;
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
function draw(t){
 ax+=(px-ax)*.045;ay+=(py-ay)*.045;
 scenes.forEach(({el,img,ctx},i)=>{
  const {top,bottom,height}=el.getBoundingClientRect();
  if(bottom<=0||top>innerHeight)return;
  if(top<innerHeight*.5&&bottom>innerHeight*.5)active=i;
  if(reduce.matches){img.style.transform='';el.style.removeProperty('--fade');return}
  const p=clamp(-top/Math.max(1,height-innerHeight));
  const kind=el.dataset.kind;
  const tilt=kind==='helm'?Math.sin(t/3200)*.55:0;
  img.style.transform='translate('+(-ax*3)+'%,'+(-ay*3)+'%) scale('+(1.045+.135*p)+') rotate('+tilt+'deg)';
  el.style.setProperty('--fade',clamp((bottom/innerHeight-.15)*1.35));
  if(!ctx)return;
  const c=ctx.canvas,w=c.clientWidth,h=c.clientHeight;
  if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  ctx.clearRect(0,0,w,h);
  const rain=kind==='helm',space=kind==='capsule';
  for(let j=1;j<=105;j++){
   const depth=(j%7+1)/8;
   const x=(j*537.1+12*Math.sin(t/3000+j))%w-ax*48*depth;
   const y=(j*89+t*depth*(rain?.55:space?.003:.017)+p*145)%h;
   ctx.fillStyle='rgba('+(rain?'168,211,236':space?'255,255,255':'255,207,135')+','+(.24+.19*Math.sin(j+t/1200))+')';
   if(rain){ctx.fillRect(x,y,.8,depth*17);continue}
   ctx.beginPath();ctx.arc(x,h-y-ay*38*depth,.3+depth*1.25,0,7);ctx.fill();
  }
 });
 soundtrack?.($('#about').getBoundingClientRect().top<innerHeight*.5?'quiet':films[active].model||'helm');
 if(!reduce.matches)requestAnimationFrame(draw);
}
draw(0);reduce.onchange=()=>draw(0);
addEventListener('scroll',()=>{if(reduce.matches)draw(0)},{passive:true});
