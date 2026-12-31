const $=s=>document.querySelector(s), dialog=$('dialog'), article=$('article');
const number=n=>String(n).padStart(2,'0');
const url=s=>/^https:\/\//.test(s);
for(const [name,href] of Object.entries(socials)) if(url(href)){
 const a=document.createElement('a');a.href=href;a.textContent=name+' ↗';$('#links').append(a);
}
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
films.forEach((f,i)=>{
 const title=safe(f.title).replace('Mary, Queen of Scots','Mary,<br><em>Queen of Scots</em>');
 $('main').insertAdjacentHTML('beforeend',`<section id="film-${i+1}"><div class="stage">
 <img class="scene" alt="" src="${safe(f.image)}"><div class="shade"></div><canvas></canvas>
 <div class="copy"><small>${safe(f.place)} &nbsp; / &nbsp; ${safe(f.year)}</small>
 <h1>${title}</h1><button class="action">Explore film <b>↗</b></button></div>
 <div class="bottom"><div><span>${number(i+1)}</span> / ${number(films.length)}</div>
 <a class="scroll" href="#${i+1===films.length?'about':'film-'+(i+2)}">↓ Scroll to explore</a>
 <div class="controls"><a aria-label="Previous film" href="#film-${i||films.length}">←</a>
 <a aria-label="Next film" href="#film-${(i+1)%films.length+1}">→</a></div></div></div></section>`);
 $('#film-'+(i+1)+' button').onclick=()=>{
 article.innerHTML=`<small>${safe(f.status)}</small><h2>${safe(f.title)}</h2><p>${safe(f.story)}</p>${url(f.video)?'<a class="action" href="'+safe(f.video)+'">Watch film ↗</a>':''}`;
 dialog.showModal();
 };
});
$('#archive').onclick=()=>{
 article.innerHTML='<small>Film index</small>'+films.map((f,i)=>`<a class="row" href="#film-${i+1}">${safe(f.title)} <span>↘</span></a>`).join('');
 dialog.showModal();
};
dialog.onclick=e=>{if(e.target.closest('a,button')||e.target===dialog)dialog.close()};
const scenes=[...document.querySelectorAll('section')].map(el=>({el,img:el.querySelector('img'),ctx:el.querySelector('canvas').getContext('2d')}));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let audio,filter,gain,active=0;
$('#audio').onclick=async function(){
 if(!audio){
 audio=new AudioContext();filter=audio.createBiquadFilter();gain=audio.createGain();
 const buffer=audio.createBuffer(1,audio.sampleRate*6,audio.sampleRate);
 const data=buffer.getChannelData(0);
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 const noise=audio.createBufferSource();noise.buffer=buffer;noise.loop=true;
 noise.connect(filter).connect(gain).connect(audio.destination);gain.gain.value=.09;noise.start();
 const swell=audio.createOscillator(),depth=audio.createGain();swell.frequency.value=.16;depth.gain.value=.05;swell.connect(depth).connect(gain.gain);swell.start();
 }else if(audio.state==='running')await audio.suspend();else await audio.resume();
 const on=audio.state==='running';this.setAttribute('aria-pressed',on);this.innerHTML='<i>▏▎▏</i> Sound '+(on?'on':'off');
};
function draw(t){
 scenes.forEach(({el,img,ctx},i)=>{
 const {top,bottom,height}=el.getBoundingClientRect();
 if(bottom<0||top>innerHeight)return;
 if(top<innerHeight/2&&bottom>innerHeight/2)active=i;
 if(reduce.matches){img.style.transform='';return}
 const p=Math.max(0,Math.min(1,-top/Math.max(1,height-innerHeight)));
 img.style.transform='scale('+(1+.15*p)+')';
 const c=ctx.canvas,w=c.clientWidth,h=c.clientHeight;
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 ctx.clearRect(0,0,w,h);
 for(let j=1;j<=80;j++){
 ctx.fillStyle='rgba(255,219,163,'+(.24+.21*Math.sin(j+t/1200))+')';
 ctx.beginPath();ctx.arc((j*537.1+12*Math.sin(t/3000+j))%w,h-((j*89+t*(j%5+1)/520+p*145)%h),.4+j%4*.32,0,7);ctx.fill();
 }
 });
 if(filter)filter.frequency.setTargetAtTime([350,750,180][active]||300,audio.currentTime,.3);
 if(!reduce.matches)requestAnimationFrame(draw);
}
draw(0);reduce.onchange=()=>draw(0);
