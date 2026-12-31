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
let renderer;
window.inspectObject=(canvas,kind)=>{
 if(!kind)return;
 try{renderer??=new T.WebGLRenderer({alpha:true,antialias:true})}catch{return}
 canvas.replaceWith(renderer.domElement);canvas=renderer.domElement;
 canvas.className='model';canvas.setAttribute('aria-label','Drag to rotate the 3D model');
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.1,50);
 camera.position.z=5.1;
 const obj=artifact(kind);scene.add(obj,new T.HemisphereLight(0xffedce,0x61516d,1.45));
 for(const [x,y,z,c] of [[4,5,2,0xffe1b6],[-3,1,2,0xb2daff],[0,4,-4,0xff983e]]){
  const light=new T.DirectionalLight(c,3);light.position.set(x,y,z);scene.add(light)
 }
 let drag=false,id,last=performance.now();
 obj.rotation.x=.26;
 canvas.onpointerdown=e=>{drag=true;canvas.setPointerCapture(e.pointerId)};
 canvas.onlostpointercapture=()=>drag=false;
 canvas.onpointermove=e=>{if(drag){obj.rotation.y+=e.movementX*.014;obj.rotation.x=T.MathUtils.clamp(obj.rotation.x+e.movementY*.012,-1.4,1.4)}};
 function draw(t){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(w&&h){
   renderer.setSize(w*1.5,h*1.5,false);camera.aspect=w/h;camera.position.z=5.25/Math.min(1,camera.aspect);camera.updateProjectionMatrix();
   if(!drag&&!matchMedia('(prefers-reduced-motion: reduce)').matches)obj.rotation.y+=(t-last)*.00023;
   renderer.render(scene,camera);
  }
  last=t;id=requestAnimationFrame(draw);
 }
 draw(last);
 document.querySelector('dialog').addEventListener('close',()=>{
  cancelAnimationFrame(id);obj.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});
  canvas.onpointerdown=canvas.onpointermove=canvas.onlostpointercapture=null;
 },{once:true});
};
