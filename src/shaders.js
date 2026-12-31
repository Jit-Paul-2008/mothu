const base=`#version 300 es
precision highp float;
uniform vec4 screen,stage,pose,move;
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
  col=(ocean?vec3(.022,.056,.087):vec3(.075,.052,.053))*(1.+mist);
  float light=.12+.38*cloud+.6*mist;
  col+=hue*light*(.04+1.42*falloff)*(.41+.95*rays);
  col+=vec3(1.,.91,.76)*falloff*falloff*.44;
  col+=hue*(.39+mist)*exp(-abs(uv.y-h)*10.)*exp(-abs(q.x)*2.);
  float disc=length(q-vec2(0.,.017))-(ocean?.22:.249)*pose.w;
  col+=hue*(.38+.34*cloud)*exp(-abs(disc)*14.);
  col+=vec3(1.,.93,.77)*(.14+cloud*.31)*(1.-smoothstep(-.004,.002,disc));
  col+=hue*(.63+cloud)*exp(-abs(disc)*520.);
  if(uv.y<h){
   float d=h-uv.y;
   vec2 w=vec2(q.x,1.)/(d+.035);
   float wave=fbm(w*vec2(2.4,.8)+vec2(.032,-.25)*time);
   float ripple=noise(w*vec2(5.,4.)+.34*time+wave*6.);
   float sparkle=pow(sat(1.-abs(q.x+(wave-.5)*.52)*2.9),3.);
   col=mix(vec3(.024,.028,.037),hue*(.15+.43*wave),exp(-d*10.-abs(q.x)*2.8));
   col+=hue*(.038+.28*sparkle)*wave*(1.-smoothstep(.04,.45,d));
   col+=hue*(.05+sparkle*1.8)*pow(sat(ripple*.89+wave*.44),6.)*exp(-d*5.);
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
 color=vec4(mix(rock,fog,haze)+grain(),1.);
}`];
export const object=[base+`
layout(location=0)in vec3 point;
layout(location=1)in vec3 normal;
layout(location=2)in vec4 paint;
layout(location=3)in vec3 section;
flat out vec4 dye;
out vec3 N,P,Q;
vec3 turn(vec3 v){
 v.xz=rot(pose.y)*v.xz; v.yz=rot(pose.x)*v.yz;v.xy=rot(pose.z)*v.xy;return v;
}
void main(){
 dye=paint;Q=point;
 float f=hash(floor(section.xz*32.)+section.y);
 vec3 pos=point+section*split*(ocean?.39:.465);
 pos+=vec3(section.x+.5-f,section.y+f-.42,section.z)*dive*dive*3.8;
 P=turn(pos);N=turn(normal);
 float z=max(.1,6.6-4.85*dive-P.z);
 vec2 xy=P.xy*1.58*pose.w/vec2(aspect,1.)+vec2(move.z*dive*dive*2.8,0.);
 gl_Position=vec4((2.*center-1.)*z+xy*2.,z-.26,z);
}`,base+`
flat in vec4 dye;
in vec3 N,P,Q;
out vec4 color;
void main(){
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
  env*=.76+.23*mottled;
  col=dye.rgb*mix(dye.rgb,vec3(1.),.24)*env*shadow;
  col+=dye.rgb*(soft*.85+1.8*rim+4.*glint);
  col+=vec3(1.,.97,.85)*(glint*.8+strip*.16);
 }else if(dye.w==3.){
  col=dye.rgb*(.26+1.4*abs(r.y)+.8*fill)+.43*strip+soft;
 }else if(dye.w==4.)col=dye.rgb*1.38;
 else if(dye.w==2.)col+=.23*soft+.58*glint+.38*rim;
 else col*=.54+.6*mottled;
 col+=tint*fres*(.32+.5*fill+.35*key);
 col+=hue*pow(sat(dot(n,normalize(vec3(0.,.93,-.38)))),6.)*.41;
 col+=hue*.03*max(.0,-P.y);
 col=col/(.99+.45*col); col=pow(max(col,vec3(0.)),vec3(1.07));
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
 glow=vec4(hue+.31,intensity);
 gl_PointSize=(.75+pow(k,8.)*3.+pow(k,22.)*4.)*(res.y/930.)*(1.+2.*dive);
 gl_Position=vec4((center+p/vec2(aspect,1.))*2.-1.,0.,1.);
}`,base+`
in vec4 glow;out vec4 color;
void main(){
 vec2 p=gl_PointCoord-.5;if(ocean)p.x*=5.;
 float d=length(p);
 color=vec4(glow.rgb,glow.a*(exp(-d*6.)+.51*exp(-d*d*80.)));
}`];
// A cloud of particles describes the studio monogram in the closing scene.
export const signature=[base+`
out float energy;
void main(){
 float i=float(gl_VertexID);
 float a=hash(vec2(i,5.)),b=hash(vec2(i,8.)),s=hash(vec2(i,18.));
 float dir=i<6000.?1.:-1.;
 float u=b-.5;
 vec3 p=vec3(dir*(a>.6?.838:.838*a/.6),a>.6?(a-.8)*4.:a*1.33-.05,0.);
 p.x+=dir*.083*u;
 float thickness=.1+pow(s,8.)*.77;
 float r=6.283*b+time*.31+a*5.;
 p+=vec3(cos(r),sin(r),cos(r*2.31))*thickness;
 p.z+=u*.5;p.xz=rot(.4*move.x+.13*sin(time*.3))*p.xz;
 p.yz=rot(-.2+move.y*.25)*p.yz;
 p.xy*=pose.w*.262;
 p.xy+=.01*sin(time+a*18.);
 vec2 gap=p.xy-(vec2(move.x*aspect,move.y)+vec2(.5-center.x,.5-center.y)*vec2(aspect,1.));
 p.xy+=gap*exp(-dot(gap,gap)*62.)*1.8;
 gl_Position=vec4((center+p.xy/vec2(aspect,1.))*2.-1.,0.,1.);
 gl_PointSize=max(1.,res.y*.004*(.65+.31*cos(time+23.*b)+.74*s));
 energy=(.25+.55*hash(vec2(4.,i)))*(.87+.13*sin(time*1.6+30.*a));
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
 color=vec4(shade+grain(),smoothstep(.38,.95,dive));
}`];
