import {model} from './models.js';
import visibility from './light.js';
import {sky,land,object,particles,signature,shutter,embers} from './shaders.js';

// Area-weighted samples keep the silhouette legible as the solid dissolves.
// Sample once per exhibit. Scrubbing backwards reuses exactly the same points.
function surface(mesh){
 const total=23500;
 const xyz=new Float32Array(total*3);
 let seed=1729;
 const rand=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
 const areas=new Float32Array(mesh.length/39);
 let area=0;
 for(let i=0;i<mesh.length;i+=39){
  const x=mesh[i+13]-mesh[i],y=mesh[i+14]-mesh[i+1],z=mesh[i+15]-mesh[i+2];
  const a=mesh[i+26]-mesh[i],b=mesh[i+27]-mesh[i+1],c=mesh[i+28]-mesh[i+2];
  area+=Math.hypot(y*c-z*b,z*a-x*c,x*b-y*a);
  areas[i/39]=area;
 }
 for(let i=0,f=0;i<total;i++){
  const target=area*(i+rand())/total;
  while(f<areas.length-1&&areas[f]<target)f++;
  const s=Math.sqrt(rand()),t=rand();
  for(let j=0;j<3;j++){
   const k=f*39+j;
   xyz[3*i+j]=(1-s)*mesh[k]+s*(1-t)*mesh[k+13]+s*t*mesh[k+26];
  }
 }
 return xyz;
}

function landscape(){
 const res=218,depth=62;
 const data=new Float32Array(res*depth*6*6);
 let i=0;
 const hash=(x,y)=>{const r=Math.sin(47*x+y*167.14)*14323.991;return r-Math.floor(r)};
 const lerp=(a,b,f)=>a+(b-a)*f;
 function noise(x,y){
  const a=Math.floor(x),b=Math.floor(y);
  return lerp(lerp(hash(a,b),hash(a+1,b),x-a),lerp(hash(a,b+1),hash(a+1,b+1),x-a),y-b);
 }
 function vertex(a,b){
  const z=1+22*(b/depth)**1.5;
  const x=(a/res-.5)*3.4;
  let h=0;
  for(let k=1;k<62;k*=2.16)h+=Math.abs(noise(3.48*x*k,z*.24*k)-.48)/k**.65;
  const cut=Math.max(0,Math.abs(x)-.23);
  const y=(.09+cut*.79)*(h+.18)*(.5+.54*b/depth)-.115+z*.0034;
  return [x*(5+z),b===0?-.15:y*(5+z),z];
 }
 function triangle(p,q,r){
  const [a,b,c]=q.map((n,j)=>n-p[j]),[d,e,f]=r.map((n,j)=>n-p[j]);
  const normal=[b*f-c*e,c*d-a*f,a*e-b*d];
  for(const pt of [p,q,r]){data.set(pt,i);data.set(normal,i+3);i+=6}
 }
 const rows=Array.from({length:depth+1},(_,b)=>Array.from({length:res+1},(_,a)=>vertex(a,b)));
 for(let b=0;b<depth;b++)for(let a=0;a<res;a++){
  const p=rows[b],q=rows[b+1];
  triangle(p[a],q[a],p[a+1]);triangle(p[a+1],q[a],q[a+1]);
 }
 return data;
}
export const kinds=['crown','helm','capsule'];
export function batches(kind){
 let mesh;
 const solid=()=>mesh??=model(kinds[kind],visibility[kinds[kind]]);
 return [
  {id:'sky',code:sky,count:3},
  ...(kind>=2?[]:[{id:'land',code:land,data:landscape,layout:[3,3]}]),
  kind===3?{id:'monogram',code:signature,count:15000,points:true}:{id:'exhibit'+kind,code:object,data:solid,layout:[3,3,4,3]},
  {id:'dust',code:particles,count:2650,points:true},
  {id:'shutter',code:shutter,count:3,blend:true},
  ...(kind===3?[]:[{id:'embers'+kind,code:embers,points:true,data:()=>surface(solid()),layout:[3]}])
 ];
}
export function state(width,height,kind,t,travel=0,split=0,x=0,y=0,turn=0,pitch=0,from=0,to=0,morph=1,focus=0,lamp=0,entry=0){
 const aspect=width/height,portrait=aspect<1.04;
 const scale=portrait?Math.min(.716,aspect*1.29):Math.min(1.071,aspect*.652);
 const sign=Math.sign(travel),k=Math.min(1,Math.abs(travel)*2),dive=k*k*(3-2*k);
 const nod=Math.sin(t*.67)*.032;
 const centerX=portrait?.5:.696,centerY=portrait?(kind===3?.744:.64):.524;
 const bob=Math.sin(t*.82)*.009;
 const angles=[
  [.195+nod,.16+Math.sin(t*.29)*.19,.105+nod],
  [.23+nod,.79+Math.sin(t*.27)*.13,-.217+nod],
  [.32+nod,-.34+.4*Math.sin(t*.35),.466+nod],
  [0,0,0]
 ][kind];
 const close=Math.min(1,focus),arc=Math.max(0,focus-1);
 const push=kind===1?1.14:kind===2?.87:.82;
 return {
  screen:[width,height,t,kind],
  stage:[centerX+x*.02+(portrait?0:.072*close),centerY+y*.014+bob+close*(portrait?.045:.018),dive,split],
  pose:[angles[0]+pitch+y*.2+arc*.22,angles[1]+turn+x*.4+travel*1.7+close*.6-arc*1.13,angles[2]-travel*.37-arc*.19,scale*(1-.215*split)*(1+push*close-.4*arc)],
  move:[x,y,sign,lamp],
  cue:[from,to,morph,entry]
 };
}
// A point and its assembly vector in model space. Project them using the
// same rotations as the vertex shader so lines track the part while dragging.
const anchors=[
 [['Orb',[0,.803,0],[0,1,0]],['Velvet cap',[.39,0,.39],[.707,.05,.707]],['Circlet',[.55,-.57,.76],[0,-.66,0]]],
 [['Funnel',[-.65,.69,0],[-.48,.92,0]],['Lifeboats',[.462,.086,.321],[0,.21,1]],['Hull',[1.24,-.22,.292],[0,-.5,0]]],
 [['Command module',[.35,.66,.28],[0,.85,0]],['Service module',[.61,-.33,.19],[0,-.13,0]],['Nozzle',[.24,-1.22,0],[0,-1,0]]]
];
export function annotations({screen,pose,stage}){
 const [width,height,,kind]=screen;
 const [pitch,turn,roll,scale]=pose;
 function rotate(x,y,t){return [x*Math.cos(t)-y*Math.sin(t),x*Math.sin(t)+y*Math.cos(t)]}
 return anchors[kind].map(([name,p,d])=>{
  let [x,y,z]=p.map((v,i)=>v+d[i]*stage[3]*(kind===1?.39:.465));
  [x,z]=rotate(x,z,turn);[y,z]=rotate(y,z,pitch);[x,y]=rotate(x,y,roll);
  const mag=1.58*scale/(6.6-z);
  return [name,stage[0]+x*mag*height/width,1-stage[1]-y*mag];
 });
}
