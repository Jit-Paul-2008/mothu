import {model} from './models.js';
import {sky,land,object,particles,signature,shutter} from './shaders.js';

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
 return [
  {id:'sky',code:sky,count:3},
  ...(kind>=2?[]:[{id:'land',code:land,data:landscape,layout:[3,3]}]),
  kind===3?{id:'monogram',code:signature,count:12000,points:true}:{id:'exhibit'+kind,code:object,data:()=>model(kinds[kind]),layout:[3,3,4,3]},
  {id:'dust',code:particles,count:2650,points:true},
  {id:'shutter',code:shutter,count:3,blend:true}
 ];
}
export function state(width,height,kind,t,travel=0,split=0,x=0,y=0,turn=0,pitch=0){
 const aspect=width/height,portrait=aspect<1.04;
 const scale=portrait?Math.min(.716,aspect*1.29):Math.min(1.071,aspect*.652);
 const sign=Math.sign(travel),k=Math.min(1,Math.abs(travel)*2),dive=k*k*(3-2*k);
 const nod=Math.sin(t*.67)*.032;
 const centerX=portrait?.5:.691,centerY=portrait?.64:.506;
 const bob=Math.sin(t*.82)*.009;
 const angles=[
  [.195+nod,.16+Math.sin(t*.29)*.19,.105+nod],
  [.23+nod,.79+Math.sin(t*.27)*.13,-.217+nod],
  [.32+nod,-.34+.4*Math.sin(t*.35),.466+nod],
  [0,0,0]
 ][kind];
 return {
  screen:[width,height,t,kind],
  stage:[centerX+x*.026,centerY+y*.018+bob,dive,split],
  pose:[angles[0]+pitch+y*.24,angles[1]+turn+x*.42+travel*1.85,angles[2]-travel*.47,scale*(1-.215*split)],
  move:[x,y,sign,0]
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
