// Browser-independent checks for input, navigation, model buffers and fallbacks.
// Actual browser and shader checks are separate.
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
process.chdir(path.resolve(__dirname,'..'));
const read=file=>fs.readFileSync(file,'utf8');
const markup=read('index.html');
for(const [,file] of markup.matchAll(/(?:src|href)="([^"?#]+)/g))assert(fs.existsSync(file),file);
for(const [,file] of read('style.css').matchAll(/url\(([^)]+)/g))assert(fs.existsSync(file),file);

// Chromium rejects crossorigin font preloads when the document is opened from disk.
const preloads=markup.match(/<script>([\s\S]*?)<\/script>/)[1];
assert(!/<link\b[^>]*as="font"/i.test(markup));
for(const protocol of ['file:','http:','https:']){
 const links=[];
 const document={createElement:tag=>({tag}),head:{append:link=>links.push(link)}};
 vm.runInNewContext(preloads,{location:{protocol},document});
 assert.equal(links.length,protocol==='file:'?0:2);
 for(const [i,link] of links.entries()){
  const file='fonts/dm-serif-display-latin-400-'+['normal','italic'][i]+'.woff2';
  assert.equal(link.href,file);
  assert.equal(link.crossOrigin,'anonymous');
  assert.equal(link.as,'font');
  assert.equal(link.rel,'preload');
  assert(read('style.css').includes('url('+file+')'));
  assert.equal(fs.readFileSync(file).toString('ascii',0,4),'wOF2');
 }
}
console.log('Local and hosted font loading rules passed');

function test(webgl,reduced=!webgl){
 const nodes={},events={},calls=[],uniforms={};
 const gl=new Proxy({
  getShaderParameter:()=>true,getProgramParameter:()=>true,getUniformLocation:(p,k)=>k,
  uniform4fv:(k,v)=>{assert(v.every(Number.isFinite),k);uniforms[k]=v},
  bufferData:(_,v)=>assert(v.length&&v.every(Number.isFinite)),
  drawArrays:(type,i,n)=>{assert(Number.isInteger(n)&&n>0);calls.push(n)}
 },{get:(obj,k)=>obj[k]||(()=>({}))});
 class Element {
  constructor(){
   this.children=[];this.style={};this.dataset={};this.clientWidth=1300;this.clientHeight=800;
   const s=this.classes=new Set();
   this.classList={toggle:(v,on)=>on?s.add(v):s.delete(v),add:v=>s.add(v),remove:v=>s.delete(v)};
  }
  setAttribute(key,value){this[key]=value}
  append(...items){for(const e of items){if(typeof e==='object')e.offsetTop=800*this.children.length;this.children.push(e)}}
  showModal(){this.open=true}
  close(){this.open=false;this.onclose?.()}
  getContext(){return webgl?gl:null}
  addEventListener(k,f){events[k]=f}
 }
 const q=s=>nodes[s]??=new Element();
 const body=new Element();
 q("#labels").children=Array.from({length:4},()=>new Element());
 q("#labels").children[0].children=Array.from({length:6},()=>new Element());
 let next,time=0;
 const sb={window:{},console,document:{body,querySelector:q,createElement:()=>new Element()},
  requestAnimationFrame:f=>{next=f},performance:{now:()=>time},location:{},matchMedia:()=>({matches:reduced}),
  scrollY:0,innerWidth:1300,innerHeight:800,devicePixelRatio:1,addEventListener:(k,f)=>events[k]=f,ResizeObserver:class {observe(){}}
 };
 vm.createContext(sb);
 for(const file of ['content.js','objects.js','site.js'])vm.runInContext(read(file),sb,{filename:file});
 const films=vm.runInContext('films',sb);
 const socials=vm.runInContext('socials',sb);
 const links=q('#links').children;
 const publicLinks=Object.entries(socials).filter(([,href])=>href);
 assert.equal(links.length,publicLinks.length);
 for(const [i,[name,href]] of publicLinks.entries()){
  const link=links[i],destination=new URL(href);
  assert.equal(destination.protocol,'https:');
  assert.equal(link.href,href);
  assert.equal(link.rel,'noopener noreferrer');
  assert(link.innerHTML.includes(name));
  if(name==='WhatsApp'){
   assert.equal(destination.hostname,'wa.me');
   assert(/^\/(?:[1-9]\d{7,14}|message\/[a-zA-Z0-9_-]+)\/?$/.test(destination.pathname));
   assert(!link.innerHTML.includes(destination.pathname.slice(1)));
  }
 }
 assert(films.length>0);
 const advance=()=>{for(let i=0;i<60;i++)next(time+=24)};
 for(let i=0;i<films.length;i++){
  const f=films[i];
  if(!/^https:/.test(f.image))assert(fs.existsSync(f.image));
  sb.scrollY=i*800;advance();
  assert.equal(body.dataset.chapter,i);
  assert.equal(q('.timeline').children[i]['aria-current'],'true');
  const hasModel=['crown','helm','capsule'].includes(f.model);
  assert.equal(body.classes.has('live'),webgl&&hasModel);
  if(hasModel){
   q('#parts').onclick();advance();
   assert.equal(q('#parts')['aria-pressed'],'true');
   if(webgl)assert(q("#labels").classes.has("show"));
   if(!webgl)assert(q('#still').src.includes('-parts-'));
   events.keydown({key:'Escape'});assert.equal(q('#parts')['aria-pressed'],'false');
  }
  if(!webgl)for(const src of [q('#still').src,q('source').srcset])if(!src.startsWith('https:'))assert(fs.existsSync(src));
  q('#explore').onclick();assert(q('dialog').open);
  assert(q('article').innerHTML.includes('dialog-title'));
  assert(q('#story-copy').innerHTML.includes(f.title));
  if(f.video||socials.YouTube)assert(q('article').innerHTML.includes(f.video||socials.YouTube));
  if(f.scenes?.length){
   const key=key=>events.keydown({key,preventDefault(){}});
   key('ArrowRight');advance();
   assert(q('#story-copy').innerHTML.includes(f.scenes[0][0]));
   key('ArrowLeft');advance();
   assert(q('#story-prev').disabled);
   for(const [title] of f.scenes){
    q('#story-next').onclick();advance();
    assert(q('#story-copy').innerHTML.includes(title));
    assert(q('dialog').open);
   }
  }
  q('#story-next').onclick();advance();
  assert(!q('dialog').open);
 }
 events.keydown({key:'ArrowRight',preventDefault(){}});assert.equal(sb.location.hash,'#about');
 sb.scrollY=800*films.length;advance();
 assert.equal(q('#bio').hidden,false);
 for(const [i,link] of links.entries()){
  const platform=publicLinks[i][0];
  const glyph=['YouTube','Instagram','LinkedIn','WhatsApp'].indexOf(platform)+1;
  for(const [event,expected] of [['onpointerenter',glyph],['onpointerleave',0],['onfocus',glyph],['onblur',0]]){
   link[event]();advance();
   if(webgl){assert.equal(uniforms.cue[1],expected);assert.equal(uniforms.cue[2],1)}
  }
 }
 if(webgl){
  assert(calls.length>0);events.webglcontextlost({preventDefault(){}});
  assert(!body.classes.has('live'));assert(fs.existsSync(q('#still').src));
 }
 q('#archive').onclick();
 assert.equal(q('article').innerHTML.match(/class="row"/g).length,films.length);
 console.log('Scenes, stories and contact links passed', {webgl,reduced});
}
test(true);test(true,true);test(false);test(false,false);
