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

function test(webgl){
 const nodes={},events={},calls=[];
 const gl=new Proxy({
  getShaderParameter:()=>true,getProgramParameter:()=>true,getUniformLocation:(p,k)=>k,
  uniform4fv:(k,v)=>assert(v.every(Number.isFinite),k),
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
  requestAnimationFrame:f=>{next=f},performance:{now:()=>0},location:{},matchMedia:()=>({matches:!webgl}),
  scrollY:0,innerWidth:1300,innerHeight:800,devicePixelRatio:1,addEventListener:(k,f)=>events[k]=f,ResizeObserver:class {observe(){}}
 };
 vm.createContext(sb);
 for(const file of ['content.js','objects.js','site.js'])vm.runInContext(read(file),sb,{filename:file});
 const films=vm.runInContext('films',sb);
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
  q('dialog').close();
 }
 events.keydown({key:'ArrowRight',preventDefault(){}});assert.equal(sb.location.hash,'#about');
 sb.scrollY=800*films.length;advance();
 assert.equal(q('#bio').hidden,false);
 if(webgl){
  assert(calls.length>0);events.webglcontextlost({preventDefault(){}});
  assert(!body.classes.has('live'));assert(fs.existsSync(q('#still').src));
 }
 q('#archive').onclick();
 assert.equal(q('article').innerHTML.match(/class="row"/g).length,films.length);
 console.log(webgl?'Scene and buffer checks passed':'Still and reduced-motion checks passed');
}
test(true);test(false);
