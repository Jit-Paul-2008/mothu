import {state,batches,annotations} from './world.js';

function compile(gl,code){
 const p=gl.createProgram();
 code.forEach((text,i)=>{
  const shader=gl.createShader(i?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER);
  gl.shaderSource(shader,text);gl.compileShader(shader);gl.attachShader(p,shader);gl.deleteShader(shader);
 });
 gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS)){
  const reason=gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join(' ');
  throw new Error(reason+gl.getProgramInfoLog(p));
 }
 return {p,uniforms:['screen','stage','pose','move'].map(k=>[k,gl.getUniformLocation(p,k)])};
}

window.createGallery=canvas=>{
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,depth:true,powerPreference:'high-performance'});
 if(!gl)return null;
 const programs=new Map(),draws=new Map(),scenes=new Map();
 function prepare(batch){
  if(draws.has(batch.id))return draws.get(batch.id);
  if(!programs.has(batch.code))programs.set(batch.code,compile(gl,batch.code));
  const {p,uniforms}=programs.get(batch.code);
  const vao=gl.createVertexArray();
  gl.bindVertexArray(vao);
  let count=batch.count;
  if(batch.data){
   const vertices=batch.data(),stride=batch.layout.reduce((a,b)=>a+b);
   count=vertices.length/stride;
   gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
   gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
   let offset=0;
   batch.layout.forEach((size,i)=>{
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i,size,gl.FLOAT,false,4*stride,offset);
    offset+=size*4;
   });
  }
  const draw=values=>{
   if(batch.blend&&values.stage[2]<.38)return;
   gl.useProgram(p);gl.bindVertexArray(vao);
   if(batch.data)gl.enable(gl.DEPTH_TEST);else gl.disable(gl.DEPTH_TEST);
   if(batch.points||batch.blend){
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,batch.points?gl.ONE:gl.ONE_MINUS_SRC_ALPHA);
   }else gl.disable(gl.BLEND);
   for(const [name,loc] of uniforms)if(loc!==null)gl.uniform4fv(loc,values[name]);
   gl.drawArrays(batch.points?gl.POINTS:gl.TRIANGLES,0,count);
  };
  draws.set(batch.id,draw);
  return draw;
 }
 // Limit fill cost on phones and reduce resolution if the GPU falls behind.
 let ratio=1,slow=0,lastTime=0;
 function frame(kind,t,...params){
  const dt=t-lastTime;lastTime=t;
  if(dt>0&&dt<.55){
   slow=Math.max(0,slow+(dt>.043?1:-1));
   if(slow>14&&ratio>.55){ratio*=.82;slow=0}
  }
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  const dpr=Math.min(devicePixelRatio,1.6,Math.sqrt(2100000/(w*h)))*ratio;
  const width=Math.round(w*dpr),height=Math.round(h*dpr);
  if(canvas.width!==width||canvas.height!==height){
   canvas.width=width;canvas.height=height;gl.viewport(0,0,width,height);
  }
  if(!scenes.has(kind))scenes.set(kind,batches(kind).map(prepare));
  const uniforms=state(width,height,kind,t,...params);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  for(const draw of scenes.get(kind))draw(uniforms);
  if(kind<3&&uniforms.stage[3]>.6)return annotations(uniforms);
 }
 return frame;
};
