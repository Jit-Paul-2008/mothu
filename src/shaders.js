const base=`#version 300 es
precision highp float;
uniform vec4 screen,stage,pose,move,cue;
#define dissolve max(stage.z,cue.w)
#define cursor vec2((.5+move.x)*aspect,.5+move.y)
#define res screen.xy
#define time screen.z
#define kind screen.w
#define center stage.xy
#define dive stage.z
#define split stage.w
#define aspect (res.x/res.y)
#define ocean (kind==1.)
#define orbit (kind==2.)
#define anchor vec2(center.x*aspect,center.y)
#define hue (ocean?vec3(.45,.82,1.):orbit?vec3(1.,.38,.14):vec3(1.,.686,.35))
mat2 rot(float t){float s=sin(t),c=cos(t);return mat2(c,s,-s,c);}
float sat(float a){return clamp(a,0.,1.);}
float hash(vec2 p){
 vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 p){
 float v=0.,s=.5;
 for(int i=0;i<5;i++){v+=s*noise(p);p=mat2(1.68,1.2,-1.2,1.68)*p+14.;s*=.51;}return v;
}
vec3 turn(vec3 v){
 v.xz=rot(pose.y)*v.xz;v.yz=rot(pose.x)*v.yz;v.xy=rot(pose.z)*v.xy;return v;
}
float front(vec3 p){
 return smoothstep(.02,.83,dissolve)*2.0-.46+.29*p.y+.16*sin(p.x*5.+p.z*3.);
}
vec2 view(vec2 p){return (p-anchor)/(1.+.68*dive);}
float horizon(){return center.y-(ocean?.117:.204)*pose.w-.02*dive;}
#define grain() ((hash(gl_FragCoord.xy)-.5)*.034)
`;
const full=base+`
void main(){
 gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0.,1.);
}`;
export const sky=[full,base+`
out vec4 color;
void main(){
 vec2 uv=gl_FragCoord.xy/res,p=gl_FragCoord.xy/res.y;
 vec2 q=view(p)+move.xy*.025;
 float h=horizon();
 float r=length(q/vec2(1.24,1.));
 float mist=fbm(q*vec2(3.4,5.6)+vec2(time*.015,21.));
 float cloud=fbm(q*vec2(4.,10.)-mist*1.82-vec2(time*.008,0.));
 vec3 col;
 if(kind==3.){col=vec3(.024,.021,.026)+hue*mist*exp(-r*4.)*.37;}else if(orbit){
  vec2 arc=(q-vec2(.51,1.44));
  float edge=length(arc)-1.29;
  float star=hash(floor(p*830.));
  col=vec3(.018,.026,.047)+vec3(.07,.10,.14)*mist*mist;
  col+=step(.9986,star)*pow(star,800.)*(.6+.32*sin(time+star*17000.));
  float fire=exp(-length((q-vec2(.16,.19))*vec2(1.,1.5))*5.);
  col+=hue*(.08+fire*2.)*exp(-max(edge,0.)*10.);
  if(edge<0.){
   float terrain=fbm(arc*vec2(14.,32.)+6.*mist);
   col=vec3(.018,.021,.037)+(.14*terrain+.06*cloud)*vec3(.44,.62,1.);
   col+=hue*(.07+fire)*pow(terrain+.28,4.);
  }
  col+=vec3(1.,.64,.32)*(.18+3.*fire)*exp(-abs(edge)*112.);
  col+=hue*(.35+4.*fire)*exp(-abs(edge)*530.);
  col+=vec3(.26,.08,.02)*exp(-r*5.);
 }else{
  float falloff=exp(-r*3.55);
  float rays=fbm(vec2(atan(q.x,q.y)*7.,time*.024));
  float shafts=pow(sat(cloud*1.31),3.);
  float flash=pow(sat(sin(time*.67-1.9)),92.)*(.43+.25*cos(time*24.));

  col=(ocean?vec3(.022,.056,.087):vec3(.075,.052,.053))*(1.+mist);
  float light=.075+.49*shafts+.7*mist;
  col+=hue*light*(.04+1.42*falloff)*(.41+.95*rays);
  col+=vec3(1.,.91,.76)*falloff*falloff*.44;
  col+=hue*(.39+mist)*exp(-abs(uv.y-h)*10.)*exp(-abs(q.x)*2.);
  vec2 sunOffset=ocean?vec2(-.21,.188):vec2(.0,.024);
  float disc=length(q-sunOffset*pose.w)-(ocean?.059:.258)*pose.w;
  if(ocean){
   col*=.6+.3*cloud;
   col+=vec3(.53,.72,1.)*shafts*(.26+2.*flash)*exp(-abs(q.y-.21)*5.);
   col+=vec3(.63,.84,1.)*(.4+.42*mist)*(1.-smoothstep(-.004,.002,disc));
   col+=vec3(.54,.82,.99)*.27*exp(-abs(disc)*17.);
  }
  col+=hue*(.38+.34*cloud)*exp(-abs(disc)*14.);
  col+=vec3(1.,.93,.77)*(.14+cloud*.31)*(1.-smoothstep(-.004,.002,disc));
  col+=hue*(.63+cloud)*exp(-abs(disc)*520.);
  col*=vec3(.72,.68,.69)+.36*smoothstep(.1,.7,mist);
  if(!ocean){
   col+=vec3(.45,.135,.039)*pow(sat(1.-abs(q.y-.01)*1.68-abs(q.x)*.62),4.);
   col+=vec3(.15,.065,.012)*shafts;
  }
  if(uv.y<h){
   float d=h-uv.y;
   vec2 w=vec2(q.x,1.)/(d+.035);
   float wave=fbm(w*vec2(2.4,.8)+vec2(.032,-.25)*time);
   if(ocean)wave+=.11*sin(w.y*5.6+wave*9.-time*2.6+q.x*7.);
   float ripple=noise(w*vec2(5.,4.)+.34*time+wave*6.);
   float sparkle=pow(sat(1.-abs(q.x-sunOffset.x*pose.w+(wave-.5)*.52)*2.9),3.);
   col=mix(vec3(.024,.028,.037),hue*(.15+.43*wave),exp(-d*10.-abs(q.x)*2.8));
   col+=hue*(.038+.28*sparkle)*wave*(1.-smoothstep(.04,.45,d));
   col+=hue*(.05+sparkle*1.8)*pow(sat(ripple*.89+wave*.44),6.)*exp(-d*5.);
   if(ocean)col+=vec3(.69,.86,1.)*(.67+flash)*smoothstep(.78,.98,.58*wave+.52*ripple)*exp(-d*2.);
   float shadow=exp(-abs(q.x)*4.2-d*10.);
   col*=1.-shadow*.79;
  }
 }
 col*=1.-.42*smoothstep(.15,.78,r);
 color=vec4(col+grain(),1.);
}`];
// Three-dimensional ridgelines. Distant peaks move less than rock at the waterline.
export const land=[base+`
layout(location=0)in vec3 point;
layout(location=1)in vec3 normal;
out vec3 pos,n;
void main(){
 pos=point;n=normal;
 float z=point.z+5.-dive*1.5;
 vec2 offset=(point.xy+move.xy*.36)/z;
 vec2 xy=vec2(center.x+offset.x/aspect,horizon()+offset.y);
 gl_Position=vec4((xy*2.-1.)*z,z-.1,z);
}`,base+`
in vec3 pos,n;
out vec4 color;
void main(){
 vec2 uv=gl_FragCoord.xy/res;
 float y=uv.y-horizon();if(y<0.)discard;
 float d=abs(uv.x-center.x)*aspect;
 float haze=exp(-y*9.)*.36+.62*smoothstep(2.,23.,pos.z);
 float shine=pow(sat(dot(normalize(n),normalize(vec3(-sign(pos.x),.35,.48)))),3.);
 float rough=fbm(pos.xy*12.+pos.z);
 vec3 rock=vec3(.023,.022,.031)+hue*(.025+.8*shine)*(.18+rough*rough)*exp(-d*1.4);
 vec3 fog=hue*exp(-d*1.78)*(.87+.45*rough);
 vec3 mountain=mix(rock,fog,haze);
 float fogBank=fbm(uv*vec2(13.,48.)+time*.03);
 mountain=mix(mountain,fog,.57*fogBank*exp(-y*13.));
 if(ocean){
  vec2 cell=vec2(uv.x*aspect,y)*vec2(390.,260.);
  float bulb=hash(floor(cell));
  float intensity=smoothstep(.92,.98,bulb)*exp(-length(fract(cell)-.5)*5.);
  mountain+=vec3(1.,.68,.34)*intensity*2.8*exp(-24.*y);
 }
 color=vec4(mountain+grain(),1.);
}`];
export const object=[base+`
layout(location=0)in vec3 point;
layout(location=1)in vec3 normal;
layout(location=2)in vec4 paint;
layout(location=3)in vec3 section;
flat out vec4 dye;
out vec3 N,P,Q;
out float occlusion;
void main(){
 dye=paint;Q=point;
 float f=hash(floor(section.xz*32.)+section.y);
 vec3 pos=point+section*split*(ocean?.39:.465);
 pos+=vec3(section.x+.5-f,section.y+f-.42,section.z)*dive*dive*.74;
 P=turn(pos);N=turn(normalize(normal));occlusion=length(normal);
 float z=max(.1,6.6-2.6*dive-P.z);
 vec2 xy=P.xy*1.58*pose.w/vec2(aspect,1.);
 gl_Position=vec4((2.*center-1.)*z+xy*2.,z-.26,z);
}`,base+`
flat in vec4 dye;
in vec3 N,P,Q;
in float occlusion;
out vec4 color;
void main(){
 float cut=front(Q)-.28*noise(Q.xy*8.+Q.z*5.);
 if(dissolve>.035&&cut>0.)discard;
 vec3 eye=normalize(vec3(0.,0.,6.6)-P);
 vec3 n=normalize(N);
 float mottled=noise(Q.xy*165.+Q.z*66.);
 n=normalize(n+.026*(mottled-.5));
 vec3 r=reflect(-eye,n);
 float fres=pow(1.-sat(dot(n,eye)),3.);
 vec3 l=normalize(vec3(.66,1.,.35));
 float key=sat(dot(n,l));
 float fill=sat(dot(n,normalize(vec3(-1.,.44,-.24))));
 float shadow=.72+.28*smoothstep(-.65,.6,P.y);
 float ao=mix(smoothstep(.025,1.,occlusion),1.,split*.58);
 float pointer=move.w*exp(-length(gl_FragCoord.xy/res.y-cursor)*9.);
 float soft=pow(sat(dot(r,l)),10.);
 float glint=pow(sat(dot(r,l)),110.);
 float rim=pow(sat(dot(r,normalize(vec3(-.45,.57,-.45)))),12.);
 float strip=smoothstep(.77,.81,abs(r.x))*(1.-smoothstep(.23,.65,abs(r.y)));
 vec3 tint=hue*.75+.25;
 vec3 col=dye.rgb*(.14+.84*key+.45*fill)*shadow;
 if(dye.w==1.){
  float env=.088+.52*max(r.y,0.)+.2*fill+.48*key;
  env+=.7*smoothstep(.44,.51,r.y)+1.6*strip;
  env+=2.2*pow(max(0.,1.-abs(r.y+.24)),35.);
  env+=.52*pow(max(0.,1.-abs(r.x-.4)),19.);
  float patina=noise(46.*Q.xz+Q.y*86.);
  env*=.68+.24*mottled+.16*patina;
  env+=1.67*pow(sat(-r.z),18.);
  env+=1.4*pow(sat(dot(r,normalize(vec3(-.38,.17,.77)))),48.);
  col=dye.rgb*mix(dye.rgb,vec3(1.),.24)*env*shadow;
  col+=dye.rgb*(soft*.85+1.8*rim+4.*glint);
  col+=vec3(1.,.97,.85)*(glint*.8+strip*.16);
 }else if(dye.w==3.){
  float facet=hash(floor(n.xy*12.+Q.z*2.));
  float fire=pow(sat(.6*r.x+.46*r.y+.41+.2*facet),5.);
  col=dye.rgb*(.13+.86*abs(r.y)+.6*fill+fire*1.64)*(.76+.42*facet);
  col+=.77*strip+soft+.68*rim+glint*3.+dye.rgb*pow(sat(r.z),20.)*.39;
 }else if(dye.w==4.)col=dye.rgb*1.38;
 else if(dye.w==2.){
  if(kind==0.)col=dye.rgb*(.46+.54*key+.19*fill)+vec3(.14,.11,.09)*sat(-n.y);
  col+=.23*soft+.58*glint+.38*rim;
 }else{
  float fold=.72+.22*noise(Q.xz*21.+Q.y*2.);
  col*=fold*(.77+.37*mottled);
  col+=dye.rgb*(.17+.72*fres)*(.6+.6*mottled);
 }
 col+=tint*fres*(.32+.5*fill+.35*key);
 col+=hue*pow(sat(dot(n,normalize(vec3(0.,.93,-.38)))),6.)*.41;
 col+=hue*.03*max(.0,-P.y);
 col*=dye.w==4.?1.:.42+.58*ao;
 col+=pointer*(.62*col+.24*tint+.7*soft);
 if(ocean){
  // Light leaking from the rows of cabin windows onto the surrounding rails.
  vec2 cabin=vec2(Q.x,Q.y);
  float row=floor(cabin.y/.069+.43);
  float start=-1.556+row*.052;
  float colNo=floor((cabin.x-start)/.077);
  vec2 lamp=vec2(start+.037+colNo*.077,.005+row*.069);
  float lit=step(.02,cos((lamp.x-.037)*45.+row*331.));
  float ledge=exp(-38.*length((cabin-lamp)*vec2(.77,1.2)));
  float band=smoothstep(-.095,.014,Q.y)*(1.-smoothstep(.49,.568,Q.y));
  float cabinSide=smoothstep(.17,.24,abs(Q.z))*step(start,cabin.x)*step(cabin.x,1.23-.033*row);
  col+=vec3(1.,.49,.135)*band*cabinSide*lit*ledge*.77;
  if(dye.w!=4.)col*=vec3(.72,.835,.96);
 }
 col+=hue*(.12+1.33*smoothstep(-.063,0.,cut))*smoothstep(.055,.32,dissolve);
 col=col/(.96+.44*col); col=pow(max(col,vec3(0.)),vec3(1.05));
 color=vec4(col+grain()*.67,1.);
}`];
export const particles=[base+`
out vec4 glow;
void main(){
 float i=float(gl_VertexID);
 float seed=hash(vec2(i,3.));
 float z=fract(hash(vec2(i,13.))+.88*dive);
 float a=hash(vec2(i,9.))*6.283+time*.028+move.z*dive*1.4;
 vec2 p=vec2(cos(a),sin(a))*(.17+seed*seed*2.)*(1.44-z);
 p+=.018*vec2(sin(time*.6+seed*300.),cos(time*.51+i));
 p+=move.xy*(.04+.14*z);
 float intensity=(.4+.32*sin(time+seed*346.))*(.12+.88*z)*(1.-smoothstep(.89,.99,z));
 if(ocean)p.y=fract(p.y-time*(.13+.15*z))-.5;
 float k=hash(vec2(i,111.));
 vec2 delta=p+anchor-cursor;
 p+=delta*exp(-dot(delta,delta)*75.)*move.w*1.1;
 glow=vec4(hue+.31,intensity);
 gl_PointSize=(.75+pow(k,8.)*3.+pow(k,22.)*4.)*(res.y/930.)*(1.+2.*dive);
 gl_Position=vec4((center+p/vec2(aspect,1.))*2.-1.,0.,1.);
}`,base+`
in vec4 glow;out vec4 color;
void main(){
 vec2 p=gl_PointCoord-.5;if(ocean){p=rot(.31)*p;p.x*=6.;}
 float d=length(p);
 color=vec4(glow.rgb,glow.a*(exp(-d*6.)+.51*exp(-d*d*80.)));
}`];
// One ordered cloud traces the studio initial and each social mark. Interpolate
// the points in 3D and add a short outward curl while the silhouette changes.
export const signature=[base+`
out float energy;
const float tau=6.283185307;
vec2 circle(float t){return vec2(cos(t*tau),sin(t*tau));}
vec2 square(float t,vec2 size,float r){
 vec2 d=circle(t),v=d/max(abs(d.x),abs(d.y))*size;
 vec2 c=clamp(v,-size+r,size-r);
 return c+normalize(v-c)*r;
}
vec2 line(vec2 a,vec2 b,float t){return mix(a,b,sat(t));}
vec2 symbol(float id,float a,float b){
 float dir=b>.5?1.:-1.;
 if(id<.5){
  if(a<.52)return line(vec2(0.,-.15),vec2(.79*dir,.71),a/.52);
  return line(vec2(.79*dir,.71),vec2(.79*dir,-.75),(a-.52)/.48);
 }
 if(id<1.5){
  if(a<.7)return square(a/.7,vec2(1.07,.71),.25);
  float t=(a-.7)*10.;
  vec2 p=vec2(-.19,.36),q=vec2(.41,0.),r=vec2(-.19,-.36);
  return t<1.?line(p,q,t):t<2.?line(q,r,t-1.):line(r,p,t-2.);
 }
 if(id<2.5){
  if(a<.58)return square(a/.58,vec2(.81),.436);
  if(a<.94)return circle((a-.58)/.36)*.396;
  return vec2(.451)+circle(b)*.055;
 }
 if(id<3.5){
  if(a<.45)return square(a/.45,vec2(.89),.178);
  if(a<.596)return vec2(-.471,-.176+(a-.523)*5.17);
  if(a<.65)return vec2(-.471,.43)+circle(b)*.043;
  if(a<.773)return vec2(-.127,-.158+(a-.7115)*6.38);
  if(a<.9)return vec2(.187,-.053)+circle((.9-a)/.254)*vec2(.307,.29);
  return vec2(.495,-.05-5.*(a-.9));
 }
 vec2 start=circle(.691)*.819,end=circle(.558)*.819,tail=vec2(-.84,-.81);
 if(a<.571)return circle(.691+.867*a/.571)*.819;
 if(a<.629)return line(end,tail,(a-.571)/.058);
 if(a<.687)return line(tail,start,(a-.629)/.058);
 if(a<.89)return vec2(.319)+circle(.48+.29*(a-.687)/.203)*.691;
 return a<.945?line(vec2(-.352,.396),vec2(-.216,.134),(a-.89)/.055):
  line(vec2(.134,-.216),vec2(.396,-.352),(a-.945)/.055);
}
void main(){
 float i=float(gl_VertexID);
 float a=hash(vec2(i,5.)),b=hash(vec2(i,8.)),s=hash(vec2(i,18.));
 float k=cue.z;
 float wave=sin(k*3.14159);
 vec3 p=vec3(mix(symbol(cue.x,a,b),symbol(cue.y,a,b),k),0.);
 float r=6.283*hash(vec2(i,41.))+time*.46+a*11.;
 float thickness=(.057+pow(s,11.)*.71)*(.93+.14*sin(14.*a-time));
 p+=vec3(cos(r),sin(r),cos(r*1.86))*(thickness+wave*(.11+b*.42)+dive*(.52+b*1.7));
 p.z+=.24*(b-.5);
 p.xz=rot(.4*move.x+.165*sin(time*.3)+wave*.33)*p.xz;
 p.yz=rot(-.115+move.y*.25)*p.yz;
 p.xy*=pose.w*.265*(1.+p.z*.18);
 p.xy+=.009*sin(time+a*18.);
 vec2 gap=p.xy+anchor-cursor;
 p.xy+=gap*exp(-dot(gap,gap)*66.)*1.72*move.w;
 gl_Position=vec4((center+p.xy/vec2(aspect,1.))*2.-1.,0.,1.);
 gl_PointSize=max(1.,res.y*.004*(.65+.31*cos(time+23.*b)+.74*s));
 energy=(.34+.56*hash(vec2(4.,i)))*(.79+.21*sin(time*1.6+30.*a));
}`,base+`
in float energy;
out vec4 color;
void main(){float d=length(gl_PointCoord-.5);color=vec4(1.,.72,.38,energy*exp(-d*4.));}
`];
export const shutter=[full,base+`
out vec4 color;
void main(){
 vec2 q=(gl_FragCoord.xy/res-.5)*vec2(aspect,1.);
 float r=length(q);
 float a=atan(q.y,q.x);
 float trail=pow(noise(vec2(a*260.,r*3.-time*2.)),9.);
 vec3 shade=vec3(.023,.019,.022)+.6*trail*vec3(.93,.61,.34)*smoothstep(.03,.6,r);
 color=vec4(shade+grain(),smoothstep(.33,.93,dive));
}`];
// A sweep of light lifts particles from the actual triangle surfaces.
export const embers=[base+`
layout(location=0)in vec3 point;
out vec4 glow;
void main(){
 float i=float(gl_VertexID);
 float a=hash(vec2(i,1.)),b=hash(vec2(i,2.)),c=hash(vec2(i,3.));
 float release=smoothstep(-.25,1.32,front(point)-.29*a);
 vec3 p=turn(point);
 vec2 uv=anchor+1.58*p.xy*pose.w/max(.45,6.6-p.z-2.6*dive);
 float light=move.w*(1.-smoothstep(.0,.138,length(uv-cursor)))*smoothstep(.05,.64,p.z);
 float energy=sin(3.14159*release)*1.15+.44*light*(1.-dissolve)*(1.-split);
 float direction=move.z==0.?-1.:move.z;
 vec2 scatter=vec2(a-.5,b-.5);
 uv+=release*(vec2(-direction*(.6+.77*b),.36*sin(a*5.+release*4.))+(1.+c)*scatter);
 uv+=light*.014*vec2(sin(1.8*time+a*15.),cos(2.*time+b*16.));
 uv+=release*.18*vec2(sin(time*.66+b*17.),cos(time*.73+c*15.));
 glow=vec4(mix(hue,vec3(1.),a*.7),energy*(.57+.82*b));
 gl_PointSize=clamp((.96+pow(c,7.)*4.)*res.y/900.,1.,8.);
 gl_Position=vec4(uv/vec2(aspect,1.)*2.-1.,0.,1.);
}`,base+`
in vec4 glow;out vec4 color;
void main(){
 vec2 p=gl_PointCoord-.5;
 color=vec4(glow.rgb,glow.a*exp(-dot(p,p)*19.));
}`];
