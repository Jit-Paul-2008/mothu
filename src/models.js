// In local coordinates +Y is up, +Z faces the visitor. Each draw has
// position, normal, base colour and a surface ID, plus an assembly pivot.
import {BoxGeometry,CylinderGeometry,SphereGeometry,TorusGeometry,BufferGeometry,Float32BufferAttribute,
 OctahedronGeometry,TubeGeometry,CatmullRomCurve3,Vector3,Matrix4,Quaternion,Euler} from 'three';
const PI=Math.PI,T=2*PI;
const v=(...a)=>new Vector3(...a);
const metal=[.94,.61,.24,1], gold=[1,.79,.45,1], pearl=[.97,.88,.74,2], brass=[.49,.26,.09,1],
 red=[.77,.016,.051,3], velvet=[.42,.018,.047,0], emerald=[.015,.355,.26,3],
 white=[.77,.8,.82,2], steel=[.65,.69,.72,1], dark=[.052,.071,.094,2], lit=[1,.79,.46,4],
 hull=[.12,.16,.22,1], orange=[.89,.32,.075,2];

// A bake records one visibility value per local vertex, before expanding indices.
// Carry it in the length of the normal, then restore unit normals in the shader.
export function model(kind,bake='',indices=null){
 let data=new Float32Array(13*8192),used=0;
 let offset=0;
 const cache=new Map();
 function geo(key,fn){
  if(!cache.has(key))cache.set(key,fn());
  return cache.get(key);
 }
 let basis=new Matrix4(), split=[0,0,0];
 function put(g,c,at,scale=[1,1,1],rot=[0,0,0]){
  const transform=new Matrix4().compose(v(...at),new Quaternion().setFromEuler(new Euler(...rot)),v(...scale)).premultiply(basis);
  const normal=transform.clone().invert().transpose();
  const count=g.index?.count||g.attributes.position.count;
  if(used+count*13>data.length){
   const next=new Float32Array(Math.max(used+count*13,data.length*2));next.set(data);data=next;
  }
  const p=v(),n=v();
  for(let i=0;i<count;i++){
   const j=g.index?g.index.array[i]:i;
   p.fromBufferAttribute(g.attributes.position,j).applyMatrix4(transform).toArray(data,used);
   if(indices)indices.push(offset+j);
   const light=bake?(bake.charCodeAt(offset+j)-34)/60:1;
   n.fromBufferAttribute(g.attributes.normal,j).transformDirection(normal).multiplyScalar(light).toArray(data,used+3);
   data.set(c,used+6);data.set(split,used+10);used+=13;
  }
  offset+=g.attributes.position.count;
 }
 function box(at,size,c,rot){put(geo('b',()=>new BoxGeometry()),c,at,size,rot)}
 function ball(at,size,c,detail=10){put(geo('s'+detail,()=>new SphereGeometry(1,detail,Math.max(4,detail/2))),c,at,size)}
 function gem(at,size,c){put(geo('g',()=>new OctahedronGeometry(1)),c,at,size)}
 function jewel(at,rx,ry,c){
  const stone=geo('stone',()=>{
   const coords=[];
   const pt=(i,r,h)=>[r*Math.cos(i*PI/5),r*Math.sin(i*PI/5),h];
   for(let i=0;i<10;i++){
    const a=pt(i,1,0),b=pt(i+1,1,0),p=pt(i-.5,.64,.77),q=pt(i+.5,.64,.77);
    coords.push(...a,...b,...q,...a,...q,...p,...p,...q,0,0,.81,...b,...a,0,0,-.65);
   }
   const g=new BufferGeometry();
   g.setAttribute('position',new Float32BufferAttribute(coords,3));g.computeVertexNormals();return g;
  });
  put(stone,c,at,[rx,ry,rx*.48]);
  put(geo('bezel',()=>new TorusGeometry(1,.105,6,20)),gold,at,[rx*1.076,ry*1.09,rx]);
 }
 function cyl(y,top,bot,h,c,n=64,x=0,z=0){
  put(geo('c'+[top,bot,n],()=>new CylinderGeometry(top,bot,1,n)),c,[x,y,z],[1,h,1]);
 }
 function hoop(y,r,t,c){put(geo('r'+[r,t],()=>new TorusGeometry(r,t,6,80)),c,[0,y,0],[1,1,1],[PI/2,0,0])}
 function line(points,t,c,steps=12){
  const g=new TubeGeometry(new CatmullRomCurve3(points.map(p=>v(...p))),steps,t,5,false);
  put(g,c,[0,0,0]);
 }
 function around(n,y,fn){
  for(let i=0;i<n;i++){
   const a=T*i/n;
   basis.makeRotationY(a);
   split=[Math.sin(a),y,Math.cos(a)];fn(i);
  }
  basis.identity();split=[0,0,0];
 }
 if(kind==='crown'){
  split=[0,-.66,0];
  cyl(-.57,1,.94,.37,brass,80);
  for(const y of [-.76,-.685,-.47,-.38])hoop(y,.94+(y+.76)*.16,.028,gold);
  hoop(-.8,.935,.044,velvet);
  around(72,-.6,()=>{ball([0,-.728,.959],[.022,.024,.021],pearl,6);ball([0,-.424,1],[.021,.02,.024],gold,6)});
  split=[0,-.29,0];
  ball([0,-.13,0],[.99,.71,.99],velvet,40);
  around(8,.05,()=>{
   ball([0,.007,.554],[.374,.514,.471],velvet,16);
  });
  around(16,-.25,i=>{
   const r=i%2?.08:.114;
   jewel([0,-.571,.989],r*.87,.074,i%2?emerald:red);
   ball([.195,-.57,.975],[.039,.039,.039],pearl,10);
   for(const d of [-1,1])for(const s of [-1,1]){
    line([[0,-.57+s*.092,.99],[d*.075,-.57+s*.072,.993],[d*.13,-.57+s*.028,.987],[d*.155,-.57+s*.074,.978],[d*.124,-.57+s*.064,.985]],.0085,gold,10);
   }
   const ht=i%2?.17:.28;
   gem([0,ht-.35,1],[.077,ht,.039],metal);
   jewel([0,ht-.35,1.04],.041,.074,i%2?red:emerald);
   for(const d of [-1,1]){
    const a=(x,y)=>[x*d,y,1-.5*x*x];
    line([a(.004,-.39),a(.19,-.195),a(.15,-.085),a(.091,-.126),a(.122,-.19)],.017,metal,18);
    line([a(.003,-.31),a(.114,-.035),a(.068,ht*1.85-.279),a(.023,ht*1.96-.301)],.009,gold,14);
    gem([d*.12,-.235,1],[.044,.092,.028],gold);
    ball([d*.14,-.33,1],[.034,.03,.03],pearl,6);
   }
   ball([0,2*ht-.324,1],[.041,.041,.041],pearl,8);
  });
  around(8,.5,()=>{
   const path=[[0,-.24,.99],[0,.29,1.03],[0,.61,.79],[0,.708,.36],[0,.63,0]];
   line(path,.054,metal,24);
   for(const dx of [-.057,.057])line(path.map(([,y,z])=>[dx,y,z]),.012,gold,20);
   const curve=new CatmullRomCurve3(path.map(p=>v(...p)));
   for(let j=2;j<18;j++){
    const p=curve.getPointAt(j/18),n=curve.getTangentAt(j/18);
    ball([0,p.y-.052*n.z,p.z+.052*n.y],[.031,.031,.031],j%4?pearl:red,9);
   }
  });
  // Embroidered leaves between the arches of the velvet cap.
  around(8,.05,()=>{
   const face=(x,y)=>[.383*(.987-.86*y*y)+.924*x,y,.924*(.987-.86*y*y)-.383*x];
   line([face(0,-.28),face(0,.13),face(0,.32)],.009,metal,14);
   for(const d of [-1,1])for(let j=0;j<3;j++){
    const y=-.195+j*.135;
    line([face(0,y),face(.072*d,y+.043),face(.102*d,y+.145),face(.042*d,y+.09),face(0,y)],.009,gold,14);
   }
   ball(face(0,.287),[.018,.022,.018],pearl,8);
  });
  split=[0,1,0];
  hoop(.71,.142,.037,metal);ball([0,.803,0],[.124,.116,.124],metal,20);hoop(.811,.123,.012,gold);
  for(const d of [0,1]){
   box([0,1.028,0],[.055,.282,.051],gold);box([0,1.052,0],[.24,.052,.046],gold);
   jewel([0,1.052,.035],.034,.034,red);
   for(const [x,y] of [[0,1.164],[-.124,1.052],[.124,1.052]])gem([x,y,0],[.046,.048,.041],metal);
   basis.makeRotationY(PI);
  }
 }else if(kind==='helm'){
  // Rounded stern, tapered bow, stepped upper decks, lifeboats and radar masts.
  const deck=(y,r,w,h,c,front,back,round=.95)=>{
   const g=new BoxGeometry(1,1,1,24,1,2),p=g.attributes.position;
   for(let i=0;i<p.count;i++){
    const x=p.getX(i)+.5,z=p.getZ(i),level=p.getY(i);
    const bow=Math.max(0,(x-.72)/.28);
    const taper=1-round*bow**2.6-.14*Math.exp(-x*37);
    p.setXYZ(i,back+x*(front-back)+r*bow*level,y+h*level,w*z*taper);
   }
   g.computeVertexNormals();put(g,c,[0,0,0]);
  };
  split=[0,-.5,0];
  deck(-.335,.07,.625,.105,[.45,.083,.046,2],1.6,-1.64);
  deck(-.23,.08,.66,.113,hull,1.69,-1.69);
  deck(-.116,.05,.66,.14,white,1.76,-1.7);
  deck(-.063,0,.667,.022,orange,1.78,-1.7);
  for(let j=0;j<8;j++){
   const y=.005+j*.069,front=1.27-(j>5?.13:0)-j*.033,back=-1.6+j*.052;
   split=[0,j*.11-.19,0];
   deck(y,-.036,.526,.065,j===6?hull:dark,front,back,.42);
   deck(y+.031,0,.562,.015,white,front,back,.42);
   for(let k=-3;k<=3;k++){
    box([front+.001,y,k*.044],[.033,.058,.006],white);
    if((k+j)%3)box([front+.001,y,k*.044+.02],[.009,.03,.029],lit);
   }
   for(const d of [-1,1]){
    split=[d*.15,j*.09,d*.43];
    const taper=x=>.265*d*(1-.42*Math.max(0,((x-back)/(front-back)-.72)/.28)**2.6-.14*Math.exp(-(x-back)/(front-back)*37));
    for(let x=back+.044;x<front-.095;x+=.077){
     box([x,y,taper(x)],[.011,.062,.012],white);
     if(Math.cos(x*45+j*331)>.02)box([x+.037,y,taper(x+.037)],[.053,.031,.006],lit,[0,-Math.atan((taper(x+.07)-taper(x))/.07),0]);
    }
   }
  }
  for(const d of [-1,1]){
   split=[0,.21,d];
   for(let i=0;i<9;i++){
    const x=-1.358+i*.26;
    ball([x,.086,.321*d],[.112,.043,.047],orange,8);
    box([x,.123,.317*d],[.16,.018,.075],white);
   }
   box([.847,.47,.327*d],[.204,.074,.2],white);
   box([.847,.474,.329*d],[.21,.036,.204],hull);
   for(let x=-1.6;x<.92;x+=.082)box([x,-.148,.333*d],[.031,.033,.007],dark);
   for(let x=-1.6;x<1.15;x+=.104)box([x,-.011,.324*d],[.007,.067,.008],white);
   box([-.22,.018,.325*d],[2.74,.008,.008],steel);
   const bow=x=>.335*d*(1-.95*Math.max(0,(x-.806)/.964)**2.6);
   for(let x=1.08;x<1.76;x+=.044){
    box([x,-.018,bow(x)],[.005,.073,.006],white);
    if(x<1.57)ball([x,-.105,bow(x)],[.014,.015,.012],dark,8);
   }
   for(const y of [-.016,.018])line([1.08,1.23,1.39,1.55,1.672,1.765].map(x=>[x,y,bow(x)]),.005,white,14);
  }
  split=[-.48,.92,0];
  cyl(.64,.118,.14,.245,[1,.63,.07,2],32,-.65);cyl(.774,.126,.12,.03,dark,32,-.65);
  for(const d of [-1,1])for(const x of [-.693,-.607])cyl(.797,.032,.033,.046,hull,12,x,.038*d);
  for(const x of [-1,-.28,.31,.65]){
   cyl(.583,.021,.036,.109,white,8,x);ball([x,.659,0],[.076,.075,.075],white);
  }
  split=[.64,.92,0];box([.74,.71,0],[.022,.38,.027],white);
  for(const y of [.705,.81])box([.74,y,0],[.17,.013,.014],white);
  ball([.74,.915,0],[.018,.018,.018],lit);
  for(const d of [-1,1])line([[.74,.84,0],[.5,.542,.17*d]],.004,white,2);
 }else{
  // Command and service modules, docking collar, hatch and nozzle.
  split=[0,.85,0];
  cyl(.65,.23,.73,.87,steel,96);
  cyl(1.126,.198,.215,.089,hull);hoop(1.162,.194,.016,gold);
  cyl(1.205,.12,.14,.092,steel);hoop(1.25,.121,.022,steel);
  hoop(1.07,.24,.016,brass);hoop(.213,.73,.024,steel);
  around(36,.62,i=>{
   line([[0,.23,.727],[0,1.055,.248]],.0028,dark,2);
   if(i%9===0){
    box([0,.63,.509],[.217,.226,.026],dark,[-.515,0,0]);
    box([0,.646,.527],[.159,.168,.023],[.056,.16,.26,1],[-.515,0,0]);
   }
   ball([0,.266,.707],[.011,.011,.011],gold,6);
  });
  split=[0,-.13,0];cyl(-.359,.705,.705,1.076,hull);
  for(const y of [.161,.079,-.373,-.782,-.88])hoop(y,.71,.025,steel);
  around(24,-.13,i=>{
   for(let j=0;j<2;j++){
    box([0,-.14-j*.426,.707],[.179,.386,.022],i%6===2?brass:j?steel:white);
    for(let n=0;n<6;n++)box([0,.007-j*.426-.051*n,.72],[.162,.006,.006],brass);
   }
   if(i%6===0){
    box([0,-.05,.744],[.23,.165,.106],brass);
    for(const dx of [-.073,.073])for(const d of [-1,1])
     cyl(-.05+d*.127,d===1?.048:.023,d===1?.023:.048,.089,hull,10,dx,.772);
   }
   if(i%6===3){
    box([0,-.36,.738],[.09,.979,.036],steel);
    for(const x of [-.023,.023]){
     line([[x,.14,.733],[x,.064,.763],[x,-.803,.763],[x,-.878,.72]],.012,gold,10);
     for(let j=0;j<5;j++)box([x,.012-j*.19,.773],[.038,.024,.015],dark);
    }
   }
  });
  split=[0,-1,0];
  cyl(-1.114,.193,.39,.4,hull);hoop(-1.301,.391,.019,steel);
  for(let i=0;i<9;i++)hoop(-.961-i*.04,.226+i*.02,.012,brass);
 }
 return data.slice(0,used);
}
