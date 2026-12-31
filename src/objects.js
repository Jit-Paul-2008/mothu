import * as T from 'three';
const tau=2*Math.PI;
function artifact(kind){
 const group=new T.Group();
 const bronze=0xd99950,gold=0xffd991,black=0x222327,steel=0x99abba;
 function mesh(geo,color,x=0,y=0,z=0,parent=group){
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,metalness:.53,roughness:.32}));
  m.position.set(x,y,z);parent.add(m);return m;
 }
 function ring(r,y,t=.035,color=gold){
  const m=mesh(new T.TorusGeometry(r,t,12,96),color,0,y);m.rotation.x=Math.PI/2;return m;
 }
 function around(count,fn){
  for(let i=0;i<count;i++){
   const g=new T.Group();g.rotation.y=i*tau/count;group.add(g);fn(g,i);
  }
 }
 if(kind==='crown'){
  mesh(new T.CylinderGeometry(1.08,1,.42,80),bronze,0,-.49);
  for(const y of [-.7,-.61,-.36,-.28])ring(1+(y+.7)*.21,y);
  mesh(new T.SphereGeometry(1.05,48,32),0x740f1b,0,-.12).scale.y=.72;
  around(16,(g,i)=>{
   mesh(new T.OctahedronGeometry(.125),i%2?0x005759:0xb50423,0,-.49,1.055,g);
   const petal=mesh(new T.OctahedronGeometry(.2),gold,0,-.11,1.02,g);petal.scale.set(.7,i%2?1:1.6,.38);
   mesh(new T.SphereGeometry(.052),0xffedcf,0,i%2?.11:.22,1.02,g);
  });
  around(8,g=>{
   const curve=new T.CubicBezierCurve3(new T.Vector3(0,-.2,1),new T.Vector3(0,.73,1.32),new T.Vector3(0,.75,.48),new T.Vector3(0,.65,0));
   mesh(new T.TubeGeometry(curve,36,.046,10),bronze,0,0,0,g);
   for(let j=1;j<15;j++){const p=curve.getPoint(j/15);mesh(new T.SphereGeometry(.035,8,6),gold,0,p.y+.04,p.z+.025,g)}
  });
  mesh(new T.SphereGeometry(.135),gold,0,.78);
  mesh(new T.BoxGeometry(.065,.34,.065),gold,0,1);
  mesh(new T.BoxGeometry(.26,.065,.065),gold,0,1.04);
 }else if(kind==='helm'){
  ring(.96,0,.105,bronze);ring(.95,.092,.018);ring(.95,-.092,.018);
  mesh(new T.CylinderGeometry(.28,.28,.32,40),bronze);ring(.235,.16);
  mesh(new T.CylinderGeometry(.145,.145,.37,32,6),gold);
  around(8,g=>{
   const spoke=mesh(new T.CylinderGeometry(.055,.095,1.1,16),0xa54b21,0,0,.72,g);spoke.rotation.x=Math.PI/2;
   const knob=mesh(new T.SphereGeometry(.09),bronze,0,0,1.21,g);knob.scale.z=1.85;
   mesh(new T.SphereGeometry(.05),gold,0,.1,.95,g);
  });group.rotation.x=1.34;
 }else{
  mesh(new T.CylinderGeometry(.33,1.1,1.35,64),steel,0,.16);
  mesh(new T.CylinderGeometry(1.1,1.1,.23,64),black,0,-.63);
  ring(1.1,-.53,.025);ring(1.1,-.74,.025,steel);
  ring(.34,.83,.04,steel);mesh(new T.CylinderGeometry(.27,.3,.13,32),black,0,.89);
  around(36,g=>{
   const line=mesh(new T.BoxGeometry(.011,1.55,.015),black,0,.16,.716,g);line.rotation.x=-.518;
   mesh(new T.SphereGeometry(.019,8,6),gold,0,-.64,1.1,g);
  });
  around(3,g=>{
   const port=mesh(new T.BoxGeometry(.37,.36,.065),black,0,.26,.675,g);port.rotation.x=-.518;
   const pane=mesh(new T.BoxGeometry(.29,.28,.07),0x35669a,0,.27,.69,g);pane.rotation.x=-.518;
  });
 }
 const pivot=new T.Group();pivot.add(group);return pivot;
}
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Static parts share a material and draw call. The complete exhibit rotates as one.
function assemble(kind){
 const source=artifact(kind),batches=new Map(),result=new T.Group();
 source.updateMatrixWorld();
 source.traverse(m=>{
  if(!m.isMesh)return;
  const id=m.material.color.getHex();
  if(!batches.has(id))batches.set(id,[]);
  const geometry=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();
  batches.get(id).push(geometry.applyMatrix4(m.matrixWorld));
  m.geometry.dispose();m.material.dispose();
 });
 for(const [color,parts] of batches){
  const geo=mergeGeometries(parts);
  const velvet=color===0x740f1b;
  const material=new T.MeshStandardMaterial({color,roughness:velvet?.88:.26,metalness:velvet?.04:.78,envMapIntensity:1.45});
  result.add(new T.Mesh(geo,material));
  parts.forEach(p=>p.dispose());
 }
 return result;
}
function gallery(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.08,38);
 const env=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer);
 scene.environment=pm.fromScene(env,.035).texture;pm.dispose();env.dispose();
 const key=new T.DirectionalLight(0xffe1b9,3.6),rim=new T.DirectionalLight(0xffb961,5);
 key.position.set(-4,6,4);rim.position.set(3,2,-3);
 scene.add(key,rim,new T.HemisphereLight(0xfff6df,0x5f5360,1.1));
 const models=new Map(),clock=new T.Group();scene.add(clock);
 const ink=new T.LineBasicMaterial({color:0xffe0ae,transparent:true,opacity:.68});
 const ticks=[];
 for(let i=0;i<180;i++){
  const a=tau*i/180;
  for(const r of [1.82,i%15===0?1.99:i%5===0?1.91:1.855])ticks.push(new T.Vector3(Math.cos(a)*r,Math.sin(a)*r,0));
 }
 clock.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(ticks),ink));
 for(const r of [1.76,2.05]){
  const points=new T.EllipseCurve(0,0,r,r).getPoints(240);
  clock.add(new T.LineLoop(new T.BufferGeometry().setFromPoints(points),ink));
 }
 // Seed each particle once so scrolling back retraces the same path.
 let seed=831;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 const count=innerWidth<740?1700:4300;
 const stars=new T.BufferGeometry(),arr=new Float32Array(count*3);
 for(let i=0;i<arr.length;i+=3){
  const a=random()*tau,r=1.45+random()**2*6;
  arr.set([r*Math.cos(a),r*Math.sin(a),random()*16-8],i);
 }
 stars.setAttribute('position',new T.BufferAttribute(arr,3));
 const dust=new T.Points(stars,new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{phase:{value:0},time:{value:0},tint:{value:new T.Color()}},
  vertexShader:`uniform float time,phase; varying float light;
  void main(){
    vec3 p=position; p.z=mod(p.z+phase*16.+8.,16.)-8.;
    float a=.06*time+.11*p.z+phase*2.6;
    p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
    p.xy+=.075*sin(p.yx*4.+time);
    vec4 v=modelViewMatrix*vec4(p,1.);
    light=(.6+.4*sin(time+position.z*15.))*smoothstep(-8.,-4.,p.z)*(1.-smoothstep(6.,8.,p.z));
    gl_PointSize=clamp(13./max(.5,-v.z),1.,9.);
    gl_Position=projectionMatrix*v;
  }`,
  fragmentShader:`uniform vec3 tint; varying float light;
  void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(tint,light*(1.-smoothstep(.05,.5,d)));}`
 }));dust.frustumCulled=false;scene.add(dust);
 let w=0,h=0,rx=0,ry=0,turn=0,tilt=0,drag=null,kind='',obj;
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
 canvas.onlostpointercapture=()=>drag=null;
 canvas.onpointermove=e=>{
  if(!drag)return;
  turn+=(e.clientX-drag[0])*.011;tilt=T.MathUtils.clamp(tilt+(e.clientY-drag[1])*.008,-.8,.8);
  drag=[e.clientX,e.clientY];
 };
 return (name,travel,time,x,y,still)=>{
  if(canvas.clientWidth!==w||canvas.clientHeight!==h){
   w=canvas.clientWidth;h=canvas.clientHeight;
   renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(2600000/(w*h))));
   renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  }
  if(name!==kind){
   if(obj)scene.remove(obj);
   kind=name;turn=tilt=0;
   if(!models.has(name))models.set(name,assemble(name));
   obj=models.get(name);scene.add(obj);
   const c=name==='helm'?0x93dfff:name==='capsule'?0xff794c:0xffce83;
   rim.color.setHex(c);dust.material.uniforms.tint.value.setHex(c);ink.color.setHex(c);
  }
  const p=still?0:travel,k=Math.abs(p)*2,t=still?0:time*.001;
  rx+=(x-rx)*.055;ry+=(y-ry)*.055;
  camera.position.set(rx*.85,ry*.45,7.65/Math.min(1,camera.aspect*1.55)-k*k*3.6);
  camera.lookAt(0,.05,0);
  const dive=k*k;
  obj.position.set(-Math.sign(p)*dive*4.4,.085*Math.sin(t*1.05)-.12,dive*2);
  obj.rotation.set(.18+tilt+ry*.28,turn+rx*.58+.32*Math.sin(t*.45)+p*3,.055*Math.sin(t*.52)+p*.7);
  clock.position.z=-1.25+dive*4;
  clock.rotation.set(.15+ry*.25,rx*.32+p*2,.035*t+p*2);
  ink.opacity=.62*(1-k);
  dust.material.uniforms.phase.value=p;dust.material.uniforms.time.value=t;
  renderer.render(scene,camera);
 };
}
window.createGallery=gallery;
