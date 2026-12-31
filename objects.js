(()=>{var _i=1;var Si=3;var _n=0,Sn=1,xn=2,Mn=3,vn=4,yn=5,Tn=6,An=7,xi=0,Mi=1,vi=2;var On=1,Gn=2,Hn=3,Vn=4,Wn=5,Zn=6,Xn=7;var Yn=300;var yi=302;var En=1e3,se=1001,Rn=1002;var Ti=1006;var Ai=1008;var Ei=1009;var Ri=1015;var bi=1023;var le=2300,Pe=2301,Re=2302,bn=2303,Cn=2400,Pn=2401,In=2402;var Kn="",ot="srgb",wn="srgb-linear",Ln="linear",be="srgb";var Ci=35044;var re=2e3,Un=2001;function $i(h){for(let t=h.length-1;t>=0;--t)if(h[t]>=65535)return!0;return!1}function ji(h){return ArrayBuffer.isView(h)&&!(h instanceof DataView)}function Nn(h){return document.createElementNS("http://www.w3.org/1999/xhtml",h)}var ti={},Ie=null;function Pi(h){let t=h[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=h[1];e&&e.isStackTrace?h[0]+=" "+e.getLocation():h[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return h}function Z(...h){h=Pi(h);let t="THREE."+h.shift();if(Ie)Ie("warn",t,...h);else{let e=h[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...h)}}function H(...h){h=Pi(h);let t="THREE."+h.shift();if(Ie)Ie("error",t,...h);else{let e=h[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...h)}}function Ce(...h){let t=h.join(" ");t in ti||(ti[t]=!0,Z(...h))}var ts={[_n]:_n,[xn]:Tn,[vn]:vn,[Mn]:yn,[Sn]:Sn,[Tn]:xn,[An]:An,[yn]:Mn},wt=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},z=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yo=Math.PI/180,es=180/Math.PI;function en(){let h=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(z[h&255]+z[h>>8&255]+z[h>>16&255]+z[h>>24&255]+"-"+z[t&255]+z[t>>8&255]+"-"+z[t>>16&15|64]+z[t>>24&255]+"-"+z[e&63|128]+z[e>>8&255]+"-"+z[e>>16&255]+z[e>>24&255]+z[n&255]+z[n>>8&255]+z[n>>16&255]+z[n>>24&255]).toLowerCase()}function F(h,t,e){return Math.max(t,Math.min(e,h))}function ns(h,t){return(h%t+t)%t}function sn(h,t,e){return(1-e)*h+e*t}function zn(h){switch(h.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function is(h,t){if(t.constructor===Float32Array)return h;let e=zn(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(h/e,-1)}function ss(h,t){if(t.constructor===Float32Array)return h;let e=zn(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(h*e)}var D=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=F(this.x,t.x,e.x),this.y=F(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=F(this.x,t,e),this.y=F(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(F(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(F(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let l=n[i+0],o=n[i+1],c=n[i+2],u=n[i+3],d=s[r+0],f=s[r+1],p=s[r+2],_=s[r+3];if(u!==_||l!==d||o!==f||c!==p){let y=l*d+o*f+c*p+u*_;y<0&&(d=-d,f=-f,p=-p,_=-_,y=-y);let M=1-a;if(y<.9995){let v=Math.acos(y),g=Math.sin(v);M=Math.sin(M*v)/g,a=Math.sin(a*v)/g,l=l*M+d*a,o=o*M+f*a,c=c*M+p*a,u=u*M+_*a}else{l=l*M+d*a,o=o*M+f*a,c=c*M+p*a,u=u*M+_*a;let v=1/Math.sqrt(l*l+o*o+c*c+u*u);l*=v,o*=v,c*=v,u*=v}}t[e]=l,t[e+1]=o,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],l=n[i+1],o=n[i+2],c=n[i+3],u=s[r],d=s[r+1],f=s[r+2],p=s[r+3];return t[e]=a*p+c*u+l*f-o*d,t[e+1]=l*p+c*d+o*u-a*f,t[e+2]=o*p+c*f+a*d-l*u,t[e+3]=c*p-a*u-l*d-o*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,o=a(n/2),c=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(r){case"XYZ":this._x=d*c*u+o*f*p,this._y=o*f*u-d*c*p,this._z=o*c*p+d*f*u,this._w=o*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+o*f*p,this._y=o*f*u-d*c*p,this._z=o*c*p-d*f*u,this._w=o*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-o*f*p,this._y=o*f*u+d*c*p,this._z=o*c*p+d*f*u,this._w=o*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-o*f*p,this._y=o*f*u+d*c*p,this._z=o*c*p-d*f*u,this._w=o*c*u+d*f*p;break;case"YZX":this._x=d*c*u+o*f*p,this._y=o*f*u+d*c*p,this._z=o*c*p-d*f*u,this._w=o*c*u-d*f*p;break;case"XZY":this._x=d*c*u-o*f*p,this._y=o*f*u-d*c*p,this._z=o*c*p+d*f*u,this._w=o*c*u+d*f*p;break;default:Z("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(s-o)*f,this._z=(r-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+o)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-o)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+o)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(F(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,l=e._y,o=e._z,c=e._w;return this._x=n*c+r*a+i*o-s*l,this._y=i*c+r*l+s*a-n*o,this._z=s*c+r*o+n*l-i*a,this._w=r*c-n*a-i*l-s*o,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,r=-r,a=-a);let l=1-e;if(a<.9995){let o=Math.acos(a),c=Math.sin(o);l=Math.sin(l*o)/c,e=Math.sin(e*o)/c,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ei.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ei.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,l=t.w,o=2*(r*i-a*n),c=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+l*o+r*u-a*c,this.y=n+l*c+a*o-s*u,this.z=i+l*u+s*c-r*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=F(this.x,t.x,e.x),this.y=F(this.y,t.y,e.y),this.z=F(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=F(this.x,t,e),this.y=F(this.y,t,e),this.z=F(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(F(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rn.copy(this).projectOnVector(t),this.sub(rn)}reflect(t){return this.sub(rn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(F(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rn=new A,ei=new dt,U=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,l,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,o)}set(t,e,n,i,s,r,a,l,o){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=s,c[5]=l,c[6]=n,c[7]=r,c[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],o=n[1],c=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=i[0],y=i[3],M=i[6],v=i[1],g=i[4],m=i[7],S=i[2],x=i[5],T=i[8];return s[0]=r*_+a*v+l*S,s[3]=r*y+a*g+l*x,s[6]=r*M+a*m+l*T,s[1]=o*_+c*v+u*S,s[4]=o*y+c*g+u*x,s[7]=o*M+c*m+u*T,s[2]=d*_+f*v+p*S,s[5]=d*y+f*g+p*x,s[8]=d*M+f*m+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],o=t[7],c=t[8];return e*r*c-e*a*o-n*s*c+n*a*l+i*s*o-i*r*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],o=t[7],c=t[8],u=c*r-a*o,d=a*l-c*s,f=o*s-r*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(i*o-c*n)*_,t[2]=(a*n-i*r)*_,t[3]=d*_,t[4]=(c*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*l-o*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let l=Math.cos(s),o=Math.sin(s);return this.set(n*l,n*o,-n*(l*r+o*a)+r+t,-i*o,i*l,-i*(-o*r+l*a)+a+e,0,0,1),this}scale(t,e){return Ce("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(an.makeScale(t,e)),this}rotate(t){return Ce("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(an.makeRotation(-t)),this}translate(t,e){return Ce("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(an.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},an=new U,ni=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ii=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rs(){let h={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===be&&(i.r=_t(i.r),i.g=_t(i.g),i.b=_t(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===be&&(i.r=zt(i.r),i.g=zt(i.g),i.b=zt(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?Ln:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return h.define({[wn]:{primaries:t,whitePoint:n,transfer:Ln,toXYZ:ni,fromXYZ:ii,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ot},outputColorSpaceConfig:{drawingBufferColorSpace:ot}},[ot]:{primaries:t,whitePoint:n,transfer:be,toXYZ:ni,fromXYZ:ii,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ot}}}),h}var at=rs();function _t(h){return h<.04045?h*.0773993808:Math.pow(h*.9478672986+.0521327014,2.4)}function zt(h){return h<.0031308?h*12.92:1.055*Math.pow(h,.41666)-.055}var Ot,we=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ot===void 0&&(Ot=Nn("canvas")),Ot.width=t.width,Ot.height=t.height;let i=Ot.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ot}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nn("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=_t(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_t(e[n]/255)*255):e[n]=_t(e[n]);return{data:e,width:t.width,height:t.height}}else return Z("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},as=0,Le=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:as++}),this.uuid=en(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(on(i[r].image)):s.push(on(i[r]))}else s=on(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function on(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap?we.getDataURL(h):h.data?{data:Array.from(h.data),width:h.width,height:h.height,type:h.data.constructor.name}:(Z("Texture: Unable to serialize Texture."),{})}var os=0,ln=new A,Jt=class h extends wt{constructor(t=h.DEFAULT_IMAGE,e=h.DEFAULT_MAPPING,n=se,i=se,s=Ti,r=Ai,a=bi,l=Ei,o=h.DEFAULT_ANISOTROPY,c=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=en(),this.name="",this.source=new Le(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=o,this.format=a,this.internalFormat=null,this.type=l,this.offset=new D(0,0),this.repeat=new D(1,1),this.center=new D(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ln).x}get height(){return this.source.getSize(ln).y}get depth(){return this.source.getSize(ln).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Z(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Z(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yn)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case En:t.x=t.x-Math.floor(t.x);break;case se:t.x=t.x<0?0:1;break;case Rn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case En:t.y=t.y-Math.floor(t.y);break;case se:t.y=t.y<0?0:1;break;case Rn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Yn;Jt.DEFAULT_ANISOTROPY=1;var Fn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,o=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],y=l[6],M=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-y)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+y)<.1&&Math.abs(o+f+M-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(o+1)/2,m=(f+1)/2,S=(M+1)/2,x=(c+d)/4,T=(u+_)/4,E=(p+y)/4;return g>m&&g>S?g<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(g),i=x/n,s=T/n):m>S?m<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(m),n=x/i,s=E/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=T/s,i=E/s),this.set(n,i,s,e),this}let v=Math.sqrt((y-p)*(y-p)+(u-_)*(u-_)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(y-p)/v,this.y=(u-_)/v,this.z=(d-c)/v,this.w=Math.acos((o+f+M-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=F(this.x,t.x,e.x),this.y=F(this.y,t.y,e.y),this.z=F(this.z,t.z,e.z),this.w=F(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=F(this.x,t,e),this.y=F(this.y,t,e),this.z=F(this.z,t,e),this.w=F(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(F(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var $=class h{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,l,o,c,u,d,f,p,_,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,l,o,c,u,d,f,p,_,y)}set(t,e,n,i,s,r,a,l,o,c,u,d,f,p,_,y){let M=this.elements;return M[0]=t,M[4]=e,M[8]=n,M[12]=i,M[1]=s,M[5]=r,M[9]=a,M[13]=l,M[2]=o,M[6]=c,M[10]=u,M[14]=d,M[3]=f,M[7]=p,M[11]=_,M[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new h().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Gt.setFromMatrixColumn(t,0).length(),s=1/Gt.setFromMatrixColumn(t,1).length(),r=1/Gt.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),o=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=r*c,f=r*u,p=a*c,_=a*u;e[0]=l*c,e[4]=-l*u,e[8]=o,e[1]=f+p*o,e[5]=d-_*o,e[9]=-a*l,e[2]=_-d*o,e[6]=p+f*o,e[10]=r*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,p=o*c,_=o*u;e[0]=d+_*a,e[4]=p*a-f,e[8]=r*o,e[1]=r*u,e[5]=r*c,e[9]=-a,e[2]=f*a-p,e[6]=_+d*a,e[10]=r*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,p=o*c,_=o*u;e[0]=d-_*a,e[4]=-r*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=r*c,e[9]=_-d*a,e[2]=-r*o,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let d=r*c,f=r*u,p=a*c,_=a*u;e[0]=l*c,e[4]=p*o-f,e[8]=d*o+_,e[1]=l*u,e[5]=_*o+d,e[9]=f*o-p,e[2]=-o,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let d=r*l,f=r*o,p=a*l,_=a*o;e[0]=l*c,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=r*c,e[9]=-a*c,e[2]=-o*c,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=r*l,f=r*o,p=a*l,_=a*o;e[0]=l*c,e[4]=-u,e[8]=o*c,e[1]=d*u+_,e[5]=r*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*c,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ls,t,cs)}lookAt(t,e,n){let i=this.elements;return et.subVectors(t,e),et.lengthSq()===0&&(et.z=1),et.normalize(),Mt.crossVectors(n,et),Mt.lengthSq()===0&&(Math.abs(n.z)===1?et.x+=1e-4:et.z+=1e-4,et.normalize(),Mt.crossVectors(n,et)),Mt.normalize(),Se.crossVectors(et,Mt),i[0]=Mt.x,i[4]=Se.x,i[8]=et.x,i[1]=Mt.y,i[5]=Se.y,i[9]=et.y,i[2]=Mt.z,i[6]=Se.z,i[10]=et.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],o=n[12],c=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],y=n[10],M=n[14],v=n[3],g=n[7],m=n[11],S=n[15],x=i[0],T=i[4],E=i[8],R=i[12],b=i[1],I=i[5],P=i[9],w=i[13],N=i[2],L=i[6],q=i[10],pt=i[14],ct=i[3],W=i[7],K=i[11],tt=i[15];return s[0]=r*x+a*b+l*N+o*ct,s[4]=r*T+a*I+l*L+o*W,s[8]=r*E+a*P+l*q+o*K,s[12]=r*R+a*w+l*pt+o*tt,s[1]=c*x+u*b+d*N+f*ct,s[5]=c*T+u*I+d*L+f*W,s[9]=c*E+u*P+d*q+f*K,s[13]=c*R+u*w+d*pt+f*tt,s[2]=p*x+_*b+y*N+M*ct,s[6]=p*T+_*I+y*L+M*W,s[10]=p*E+_*P+y*q+M*K,s[14]=p*R+_*w+y*pt+M*tt,s[3]=v*x+g*b+m*N+S*ct,s[7]=v*T+g*I+m*L+S*W,s[11]=v*E+g*P+m*q+S*K,s[15]=v*R+g*w+m*pt+S*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],l=t[9],o=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],y=t[11],M=t[15],v=l*f-o*d,g=a*f-o*u,m=a*d-l*u,S=r*f-o*c,x=r*d-l*c,T=r*u-a*c;return e*(_*v-y*g+M*m)-n*(p*v-y*S+M*x)+i*(p*g-_*S+M*T)-s*(p*m-_*x+y*T)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],l=t[2],o=t[6],c=t[10];return e*(r*c-a*o)-n*(s*c-a*l)+i*(s*o-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],l=t[6],o=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],y=t[14],M=t[15],v=e*a-n*r,g=e*l-i*r,m=e*o-s*r,S=n*l-i*a,x=n*o-s*a,T=i*o-s*l,E=c*_-u*p,R=c*y-d*p,b=c*M-f*p,I=u*y-d*_,P=u*M-f*_,w=d*M-f*y,N=v*w-g*P+m*I+S*b-x*R+T*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/N;return t[0]=(a*w-l*P+o*I)*L,t[1]=(i*P-n*w-s*I)*L,t[2]=(_*T-y*x+M*S)*L,t[3]=(d*x-u*T-f*S)*L,t[4]=(l*b-r*w-o*R)*L,t[5]=(e*w-i*b+s*R)*L,t[6]=(y*m-p*T-M*g)*L,t[7]=(c*T-d*m+f*g)*L,t[8]=(r*P-a*b+o*E)*L,t[9]=(n*b-e*P-s*E)*L,t[10]=(p*x-_*m+M*v)*L,t[11]=(u*m-c*x-f*v)*L,t[12]=(a*R-r*I-l*E)*L,t[13]=(e*I-n*R+i*E)*L,t[14]=(_*g-p*S-y*v)*L,t[15]=(c*S-u*g+d*v)*L,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,o=s*r,c=s*a;return this.set(o*r+n,o*a-i*l,o*l+i*a,0,o*a+i*l,c*a+n,c*l-i*r,0,o*l-i*a,c*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,o=s+s,c=r+r,u=a+a,d=s*o,f=s*c,p=s*u,_=r*c,y=r*u,M=a*u,v=l*o,g=l*c,m=l*u,S=n.x,x=n.y,T=n.z;return i[0]=(1-(_+M))*S,i[1]=(f+m)*S,i[2]=(p-g)*S,i[3]=0,i[4]=(f-m)*x,i[5]=(1-(d+M))*x,i[6]=(y+v)*x,i[7]=0,i[8]=(p+g)*T,i[9]=(y-v)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Gt.set(i[0],i[1],i[2]).length(),a=Gt.set(i[4],i[5],i[6]).length(),l=Gt.set(i[8],i[9],i[10]).length();s<0&&(r=-r),ht.copy(this);let o=1/r,c=1/a,u=1/l;return ht.elements[0]*=o,ht.elements[1]*=o,ht.elements[2]*=o,ht.elements[4]*=c,ht.elements[5]*=c,ht.elements[6]*=c,ht.elements[8]*=u,ht.elements[9]*=u,ht.elements[10]*=u,e.setFromRotationMatrix(ht),n.x=r,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,r,a=re,l=!1){let o=this.elements,c=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,_;if(l)p=s/(r-s),_=r*s/(r-s);else if(a===re)p=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(a===Un)p=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=c,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=u,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=_,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=re,l=!1){let o=this.elements,c=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,_;if(l)p=1/(r-s),_=r/(r-s);else if(a===re)p=-2/(r-s),_=-(r+s)/(r-s);else if(a===Un)p=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=c,o[4]=0,o[8]=0,o[12]=d,o[1]=0,o[5]=u,o[9]=0,o[13]=f,o[2]=0,o[6]=0,o[10]=p,o[14]=_,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gt=new A,ht=new $,ls=new A(0,0,0),cs=new A(1,1,1),Mt=new A,Se=new A,et=new A,si=new $,ri=new dt,Lt=class h{constructor(t=0,e=0,n=0,i=h.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],l=i[1],o=i[5],c=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(F(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-F(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,o)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(F(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,o)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-F(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,o));break;case"YZX":this._z=Math.asin(F(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,o),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-F(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Z("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return si.makeRotationFromQuaternion(t),this.setFromRotationMatrix(si,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ri.setFromEuler(this),this.setFromQuaternion(ri,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Lt.DEFAULT_ORDER="XYZ";var Ue=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hs=0,ai=new A,Ht=new dt,mt=new $,xe=new A,te=new A,us=new A,ds=new dt,oi=new A(1,0,0),li=new A(0,1,0),ci=new A(0,0,1),hi={type:"added"},fs={type:"removed"},Vt={type:"childadded",child:null},cn={type:"childremoved",child:null},Ut=class h extends wt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hs++}),this.uuid=en(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=h.DEFAULT_UP.clone();let t=new A,e=new Lt,n=new dt,i=new A(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $},normalMatrix:{value:new U}}),this.matrix=new $,this.matrixWorld=new $,this.matrixAutoUpdate=h.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=h.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ue,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ht.setFromAxisAngle(t,e),this.quaternion.multiply(Ht),this}rotateOnWorldAxis(t,e){return Ht.setFromAxisAngle(t,e),this.quaternion.premultiply(Ht),this}rotateX(t){return this.rotateOnAxis(oi,t)}rotateY(t){return this.rotateOnAxis(li,t)}rotateZ(t){return this.rotateOnAxis(ci,t)}translateOnAxis(t,e){return ai.copy(t).applyQuaternion(this.quaternion),this.position.add(ai.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oi,t)}translateY(t){return this.translateOnAxis(li,t)}translateZ(t){return this.translateOnAxis(ci,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xe.copy(t):xe.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),te.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mt.lookAt(te,xe,this.up):mt.lookAt(xe,te,this.up),this.quaternion.setFromRotationMatrix(mt),i&&(mt.extractRotation(i.matrixWorld),Ht.setFromRotationMatrix(mt),this.quaternion.premultiply(Ht.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(H("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hi),Vt.child=t,this.dispatchEvent(Vt),Vt.child=null):H("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fs),cn.child=t,this.dispatchEvent(cn),cn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mt.multiply(t.parent.matrixWorld)),t.applyMatrix4(mt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hi),Vt.child=t,this.dispatchEvent(Vt),Vt.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(te,t,us),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(te,ds,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let o=0,c=l.length;o<c;o++){let u=l[o];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,o=this.material.length;l<o;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),o=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),o.length>0&&(n.textures=o),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){let l=[];for(let o in a){let c=a[o];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ut.DEFAULT_UP=new A(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vt={h:0,s:0,l:0},Me={h:0,s:0,l:0};function hn(h,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?h+(t-h)*6*e:e<1/2?t:e<2/3?h+(t-h)*6*(2/3-e):h}var Y=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ot){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,at.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=at.workingColorSpace){return this.r=t,this.g=e,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=at.workingColorSpace){if(t=ns(t,1),e=F(e,0,1),n=F(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=hn(r,s,t+1/3),this.g=hn(r,s,t),this.b=hn(r,s,t-1/3)}return at.colorSpaceToWorking(this,i),this}setStyle(t,e=ot){function n(s){s!==void 0&&parseFloat(s)<1&&Z("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Z("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);Z("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ot){let n=Ii[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Z("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_t(t.r),this.g=_t(t.g),this.b=_t(t.b),this}copyLinearToSRGB(t){return this.r=zt(t.r),this.g=zt(t.g),this.b=zt(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ot){return at.workingToColorSpace(J.copy(this),t),Math.round(F(J.r*255,0,255))*65536+Math.round(F(J.g*255,0,255))*256+Math.round(F(J.b*255,0,255))}getHexString(t=ot){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=at.workingColorSpace){at.workingToColorSpace(J.copy(this),e);let n=J.r,i=J.g,s=J.b,r=Math.max(n,i,s),a=Math.min(n,i,s),l,o,c=(a+r)/2;if(a===r)l=0,o=0;else{let u=r-a;switch(o=c<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=o,t.l=c,t}getRGB(t,e=at.workingColorSpace){return at.workingToColorSpace(J.copy(this),e),t.r=J.r,t.g=J.g,t.b=J.b,t}getStyle(t=ot){at.workingToColorSpace(J.copy(this),t);let e=J.r,n=J.g,i=J.b;return t!==ot?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(vt),this.setHSL(vt.h+t,vt.s+e,vt.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vt),t.getHSL(Me);let n=sn(vt.h,Me.h,e),i=sn(vt.s,Me.s,e),s=sn(vt.l,Me.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},J=new Y;Y.NAMES=Ii;var At=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ut.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ut.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ut.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ut):ut.fromBufferAttribute(s,r),ut.applyMatrix4(t.matrixWorld),this.expandByPoint(ut);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ve.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ve.copy(n.boundingBox)),ve.applyMatrix4(t.matrixWorld),this.union(ve)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ut),ut.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ee),ye.subVectors(this.max,ee),Wt.subVectors(t.a,ee),Zt.subVectors(t.b,ee),Xt.subVectors(t.c,ee),yt.subVectors(Zt,Wt),Tt.subVectors(Xt,Zt),Pt.subVectors(Wt,Xt);let e=[0,-yt.z,yt.y,0,-Tt.z,Tt.y,0,-Pt.z,Pt.y,yt.z,0,-yt.x,Tt.z,0,-Tt.x,Pt.z,0,-Pt.x,-yt.y,yt.x,0,-Tt.y,Tt.x,0,-Pt.y,Pt.x,0];return!un(e,Wt,Zt,Xt,ye)||(e=[1,0,0,0,1,0,0,0,1],!un(e,Wt,Zt,Xt,ye))?!1:(Te.crossVectors(yt,Tt),e=[Te.x,Te.y,Te.z],un(e,Wt,Zt,Xt,ye))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ut).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ut).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gt),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gt=[new A,new A,new A,new A,new A,new A,new A,new A],ut=new A,ve=new At,Wt=new A,Zt=new A,Xt=new A,yt=new A,Tt=new A,Pt=new A,ee=new A,ye=new A,Te=new A,It=new A;function un(h,t,e,n,i){for(let s=0,r=h.length-3;s<=r;s+=3){It.fromArray(h,s);let a=i.x*Math.abs(It.x)+i.y*Math.abs(It.y)+i.z*Math.abs(It.z),l=t.dot(It),o=e.dot(It),c=n.dot(It);if(Math.max(-Math.max(l,o,c),Math.min(l,o,c))>a)return!1}return!0}var V=new A,Ae=new D,ps=0,St=class extends wt{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ps++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ci,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=t!==void 0?zn(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXY(e,Ae.x,Ae.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)V.fromBufferAttribute(this,e),V.applyMatrix3(t),this.setXYZ(e,V.x,V.y,V.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)V.fromBufferAttribute(this,e),V.applyMatrix4(t),this.setXYZ(e,V.x,V.y,V.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)V.fromBufferAttribute(this,e),V.applyNormalMatrix(t),this.setXYZ(e,V.x,V.y,V.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)V.fromBufferAttribute(this,e),V.transformDirection(t),this.setXYZ(e,V.x,V.y,V.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):is(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ss(t,this.array)}};var Ne=class extends St{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fe=class extends St{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var G=class extends St{constructor(t,e,n){super(new Float32Array(t),e,n)}},ms=new At,ne=new A,dn=new A,De=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ms.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ne.subVectors(t,this.center);let e=ne.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ne,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dn.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ne.copy(t.center).add(dn)),this.expandByPoint(ne.copy(t.center).sub(dn))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gs=0,rt=new $,fn=new Ut,Yt=new A,nt=new At,ie=new At,X=new A,ft=class h extends wt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gs++}),this.uuid=en(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($i(t)?Fe:Ne)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new U().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return rt.makeRotationFromQuaternion(t),this.applyMatrix4(rt),this}rotateX(t){return rt.makeRotationX(t),this.applyMatrix4(rt),this}rotateY(t){return rt.makeRotationY(t),this.applyMatrix4(rt),this}rotateZ(t){return rt.makeRotationZ(t),this.applyMatrix4(rt),this}translate(t,e,n){return rt.makeTranslation(t,e,n),this.applyMatrix4(rt),this}scale(t,e,n){return rt.makeScale(t,e,n),this.applyMatrix4(rt),this}lookAt(t){return fn.lookAt(t),fn.updateMatrix(),this.applyMatrix4(fn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yt).negate(),this.translate(Yt.x,Yt.y,Yt.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new G(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Z("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new At);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){H("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];nt.setFromBufferAttribute(s),this.morphTargetsRelative?(X.addVectors(this.boundingBox.min,nt.min),this.boundingBox.expandByPoint(X),X.addVectors(this.boundingBox.max,nt.max),this.boundingBox.expandByPoint(X)):(this.boundingBox.expandByPoint(nt.min),this.boundingBox.expandByPoint(nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new De);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){H("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(nt.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];ie.setFromBufferAttribute(a),this.morphTargetsRelative?(X.addVectors(nt.min,ie.min),nt.expandByPoint(X),X.addVectors(nt.max,ie.max),nt.expandByPoint(X)):(nt.expandByPoint(ie.min),nt.expandByPoint(ie.max))}nt.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)X.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(X));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],l=this.morphTargetsRelative;for(let o=0,c=a.count;o<c;o++)X.fromBufferAttribute(a,o),l&&(Yt.fromBufferAttribute(t,o),X.add(Yt)),i=Math.max(i,n.distanceToSquared(X))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&H('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){H("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let a=[],l=[],o=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new A,l[R]=new A;let c=new A,u=new A,d=new A,f=new D,p=new D,_=new D,y=new A,M=new A;function v(R,b,I){o[R]=o[b]=o[I]=1,c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,I),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,b),_.fromBufferAttribute(s,I),u.sub(c),d.sub(c),p.sub(f),_.sub(f);let P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(y.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(P),M.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(P),a[R].add(y),a[b].add(y),a[I].add(y),l[R].add(M),l[b].add(M),l[I].add(M))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let R=0,b=g.length;R<b;++R){let I=g[R],P=I.start,w=I.count;for(let N=P,L=P+w;N<L;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let m=new A,S=new A,x=new A,T=new A;function E(R){x.fromBufferAttribute(i,R),T.copy(x);let b=a[R];m.copy(b),m.sub(x.multiplyScalar(x.dot(b))).normalize(),S.crossVectors(T,b);let P=S.dot(l[R])<0?-1:1;r.setXYZW(R,m.x,m.y,m.z,P)}for(let R=0,b=n.count;R<b;++R)o[R]&&E(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new St(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new A,s=new A,r=new A,a=new A,l=new A,o=new A,c=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),y=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),o.fromBufferAttribute(n,y),a.add(c),l.add(c),o.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(y,o.x,o.y,o.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)X.fromBufferAttribute(t,e),X.normalize(),t.setXYZ(e,X.x,X.y,X.z)}toNonIndexed(){function t(a,l){let o=a.array,c=a.itemSize,u=a.normalized,d=new o.constructor(l.length*c),f=0,p=0;for(let _=0,y=l.length;_<y;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*c;for(let M=0;M<c;M++)d[p++]=o[f++]}return new St(d,c,u)}if(this.index===null)return Z("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new h,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],o=t(l,n);e.setAttribute(a,o)}let s=this.morphAttributes;for(let a in s){let l=[],o=s[a];for(let c=0,u=o.length;c<u;c++){let d=o[c],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let o=r[a];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let o in l)l[o]!==void 0&&(t[o]=l[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let o=n[l];t.data.attributes[l]=o.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let o=this.morphAttributes[l],c=[];for(let u=0,d=o.length;u<d;u++){let f=o[u];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let o in i){let c=i[o];this.setAttribute(o,c.clone(e))}let s=t.morphAttributes;for(let o in s){let c=[],u=s[o];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[o]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let o=0,c=r.length;o<c;o++){let u=r[o];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qt=class h extends ft{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],o=[],c=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new G(o,3)),this.setAttribute("normal",new G(c,3)),this.setAttribute("uv",new G(u,2));function p(_,y,M,v,g,m,S,x,T,E,R){let b=m/T,I=S/E,P=m/2,w=S/2,N=x/2,L=T+1,q=E+1,pt=0,ct=0,W=new A;for(let K=0;K<q;K++){let tt=K*I-w;for(let Bt=0;Bt<L;Bt++){let _e=Bt*b-P;W[_]=_e*v,W[y]=tt*g,W[M]=N,o.push(W.x,W.y,W.z),W[_]=0,W[y]=0,W[M]=x>0?1:-1,c.push(W.x,W.y,W.z),u.push(Bt/T),u.push(1-K/E),pt+=1}}for(let K=0;K<E;K++)for(let tt=0;tt<T;tt++){let Bt=d+tt+L*K,_e=d+tt+L*(K+1),qi=d+(tt+1)+L*(K+1),jn=d+(tt+1)+L*K;l.push(Bt,_e,jn),l.push(_e,qi,jn),ct+=6}a.addGroup(f,ct,R),f+=ct,d+=pt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new h(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ce=class h extends ft{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};let o=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],d=[],f=[],p=0,_=[],y=n/2,M=0;v(),r===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(c),this.setAttribute("position",new G(u,3)),this.setAttribute("normal",new G(d,3)),this.setAttribute("uv",new G(f,2));function v(){let m=new A,S=new A,x=0,T=(e-t)/n;for(let E=0;E<=s;E++){let R=[],b=E/s,I=b*(e-t)+t;for(let P=0;P<=i;P++){let w=P/i,N=w*l+a,L=Math.sin(N),q=Math.cos(N);S.x=I*L,S.y=-b*n+y,S.z=I*q,u.push(S.x,S.y,S.z),m.set(L,T,q).normalize(),d.push(m.x,m.y,m.z),f.push(w,1-b),R.push(p++)}_.push(R)}for(let E=0;E<i;E++)for(let R=0;R<s;R++){let b=_[R][E],I=_[R+1][E],P=_[R+1][E+1],w=_[R][E+1];(t>0||R!==0)&&(c.push(b,I,w),x+=3),(e>0||R!==s-1)&&(c.push(I,P,w),x+=3)}o.addGroup(M,x,0),M+=x}function g(m){let S=p,x=new D,T=new A,E=0,R=m===!0?t:e,b=m===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,y*b,0),d.push(0,b,0),f.push(.5,.5),p++;let I=p;for(let P=0;P<=i;P++){let N=P/i*l+a,L=Math.cos(N),q=Math.sin(N);T.x=R*q,T.y=y*b,T.z=R*L,u.push(T.x,T.y,T.z),d.push(0,b,0),x.x=L*.5+.5,x.y=q*.5*b+.5,f.push(x.x,x.y),p++}for(let P=0;P<i;P++){let w=S+P,N=I+P;m===!0?c.push(N,N+1,w):c.push(N+1,N,w),E+=3}o.addGroup(M,E,m===!0?1:2),M+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new h(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Be=class h extends ft{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];a(i),o(n),c(),this.setAttribute("position",new G(s,3)),this.setAttribute("normal",new G(s.slice(),3)),this.setAttribute("uv",new G(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let g=new A,m=new A,S=new A;for(let x=0;x<e.length;x+=3)f(e[x+0],g),f(e[x+1],m),f(e[x+2],S),l(g,m,S,v)}function l(v,g,m,S){let x=S+1,T=[];for(let E=0;E<=x;E++){T[E]=[];let R=v.clone().lerp(m,E/x),b=g.clone().lerp(m,E/x),I=x-E;for(let P=0;P<=I;P++)P===0&&E===x?T[E][P]=R:T[E][P]=R.clone().lerp(b,P/I)}for(let E=0;E<x;E++)for(let R=0;R<2*(x-E)-1;R++){let b=Math.floor(R/2);R%2===0?(d(T[E][b+1]),d(T[E+1][b]),d(T[E][b])):(d(T[E][b+1]),d(T[E+1][b+1]),d(T[E+1][b]))}}function o(v){let g=new A;for(let m=0;m<s.length;m+=3)g.x=s[m+0],g.y=s[m+1],g.z=s[m+2],g.normalize().multiplyScalar(v),s[m+0]=g.x,s[m+1]=g.y,s[m+2]=g.z}function c(){let v=new A;for(let g=0;g<s.length;g+=3){v.x=s[g+0],v.y=s[g+1],v.z=s[g+2];let m=y(v)/2/Math.PI+.5,S=M(v)/Math.PI+.5;r.push(m,1-S)}p(),u()}function u(){for(let v=0;v<r.length;v+=6){let g=r[v+0],m=r[v+2],S=r[v+4],x=Math.max(g,m,S),T=Math.min(g,m,S);x>.9&&T<.1&&(g<.2&&(r[v+0]+=1),m<.2&&(r[v+2]+=1),S<.2&&(r[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,g){let m=v*3;g.x=t[m+0],g.y=t[m+1],g.z=t[m+2]}function p(){let v=new A,g=new A,m=new A,S=new A,x=new D,T=new D,E=new D;for(let R=0,b=0;R<s.length;R+=9,b+=6){v.set(s[R+0],s[R+1],s[R+2]),g.set(s[R+3],s[R+4],s[R+5]),m.set(s[R+6],s[R+7],s[R+8]),x.set(r[b+0],r[b+1]),T.set(r[b+2],r[b+3]),E.set(r[b+4],r[b+5]),S.copy(v).add(g).add(m).divideScalar(3);let I=y(S);_(x,b+0,v,I),_(T,b+2,g,I),_(E,b+4,m,I)}}function _(v,g,m,S){S<0&&v.x===1&&(r[g]=v.x-1),m.x===0&&m.z===0&&(r[g]=S/2/Math.PI+.5)}function y(v){return Math.atan2(v.z,-v.x)}function M(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new h(t.vertices,t.indices,t.radius,t.detail)}};var lt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Z("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let a=0,l=s-1,o;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),o=n[i]-r,o<0)a=i+1;else if(o>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,f=(r-c)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),l=e||(r.isVector2?new D:new A);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new A,i=[],s=[],r=[],a=new A,l=new $;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new A)}s[0]=new A,r[0]=new A;let o=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=o&&(o=c,n.set(1,0,0)),u<=o&&(o=u,n.set(0,1,0)),d<=o&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(F(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(F(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},he=class extends lt{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new D){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),o=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=o-this.aY;l=d*c-f*u+this.aX,o=d*u+f*c+this.aY}return n.set(l,o)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oe=class extends he{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Jn(){let h=0,t=0,e=0,n=0;function i(s,r,a,l){h=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,o){i(r,a,o*(a-s),o*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,o,c,u){let d=(r-s)/o-(a-s)/(o+c)+(a-r)/c,f=(a-r)/c-(l-r)/(c+u)+(l-a)/u;d*=c,f*=c,i(r,a,d,f)},calc:function(s){let r=s*s,a=r*s;return h+t*s+e*r+n*a}}}var ui=new A,di=new A,pn=new Jn,mn=new Jn,gn=new Jn,Nt=class extends lt{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let o,c;this.closed||a>0?o=i[(a-1)%s]:(di.subVectors(i[0],i[1]).add(i[0]),o=di);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?c=i[(a+2)%s]:(ui.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=ui),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(c),f);_<1e-4&&(_=1),p<1e-4&&(p=_),y<1e-4&&(y=_),pn.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,p,_,y),mn.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,p,_,y),gn.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,p,_,y)}else this.curveType==="catmullrom"&&(pn.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),mn.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),gn.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return n.set(pn.calc(l),mn.calc(l),gn.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fi(h,t,e,n,i){let s=(n-t)*.5,r=(i-e)*.5,a=h*h,l=h*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*h+e}function _s(h,t){let e=1-h;return e*e*t}function Ss(h,t){return 2*(1-h)*h*t}function xs(h,t){return h*h*t}function ae(h,t,e,n){return _s(h,t)+Ss(h,e)+xs(h,n)}function Ms(h,t){let e=1-h;return e*e*e*t}function vs(h,t){let e=1-h;return 3*e*e*h*t}function ys(h,t){return 3*(1-h)*h*h*t}function Ts(h,t){return h*h*h*t}function oe(h,t,e,n,i){return Ms(h,t)+vs(h,e)+ys(h,n)+Ts(h,i)}var Ge=class extends lt{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(oe(t,i.x,s.x,r.x,a.x),oe(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},He=class extends lt{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(oe(t,i.x,s.x,r.x,a.x),oe(t,i.y,s.y,r.y,a.y),oe(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ve=class extends lt{constructor(t=new D,e=new D){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},We=class extends lt{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ze=class extends lt{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ae(t,i.x,s.x,r.x),ae(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ue=class extends lt{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ae(t,i.x,s.x,r.x),ae(t,i.y,s.y,r.y),ae(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xe=class extends lt{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new D){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],o=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(fi(a,l.x,o.x,c.x,u.x),fi(a,l.y,o.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this}},As=Object.freeze({__proto__:null,ArcCurve:Oe,CatmullRomCurve3:Nt,CubicBezierCurve:Ge,CubicBezierCurve3:He,EllipseCurve:he,LineCurve:Ve,LineCurve3:We,QuadraticBezierCurve:Ze,QuadraticBezierCurve3:ue,SplineCurve:Xe});var de=class h extends Be{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new h(t.radius,t.detail)}};var fe=class h extends ft{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),o=0,c=[],u=new A,d=new A,f=[],p=[],_=[],y=[];for(let M=0;M<=n;M++){let v=[],g=M/n,m=r+g*a,S=t*Math.cos(m),x=Math.sqrt(t*t-S*S),T=0;M===0&&r===0?T=.5/e:M===n&&l===Math.PI&&(T=-.5/e);for(let E=0;E<=e;E++){let R=E/e,b=i+R*s;u.x=-x*Math.cos(b),u.y=S,u.z=x*Math.sin(b),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),y.push(R+T,1-g),v.push(o++)}c.push(v)}for(let M=0;M<n;M++)for(let v=0;v<e;v++){let g=c[M][v+1],m=c[M][v],S=c[M+1][v],x=c[M+1][v+1];(M!==0||r>0)&&f.push(g,m,x),(M!==n-1||l<Math.PI)&&f.push(m,S,x)}this.setIndex(f),this.setAttribute("position",new G(p,3)),this.setAttribute("normal",new G(_,3)),this.setAttribute("uv",new G(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new h(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kt=class h extends ft{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],o=[],c=[],u=[],d=new A,f=new A,p=new A;for(let _=0;_<=n;_++){let y=r+_/n*a;for(let M=0;M<=i;M++){let v=M/i*s;f.x=(t+e*Math.cos(y))*Math.cos(v),f.y=(t+e*Math.cos(y))*Math.sin(v),f.z=e*Math.sin(y),o.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),c.push(p.x,p.y,p.z),u.push(M/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let y=1;y<=i;y++){let M=(i+1)*_+y-1,v=(i+1)*(_-1)+y-1,g=(i+1)*(_-1)+y,m=(i+1)*_+y;l.push(M,v,m),l.push(v,g,m)}this.setIndex(l),this.setAttribute("position",new G(o,3)),this.setAttribute("normal",new G(c,3)),this.setAttribute("uv",new G(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new h(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var pe=class h extends ft{constructor(t=new ue(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new A,l=new A,o=new D,c=new A,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new G(u,3)),this.setAttribute("normal",new G(d,3)),this.setAttribute("uv",new G(f,2));function _(){for(let g=0;g<e;g++)y(g);y(s===!1?e:0),v(),M()}function y(g){c=t.getPointAt(g/e,c);let m=r.normals[g],S=r.binormals[g];for(let x=0;x<=i;x++){let T=x/i*Math.PI*2,E=Math.sin(T),R=-Math.cos(T);l.x=R*m.x+E*S.x,l.y=R*m.y+E*S.y,l.z=R*m.z+E*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,u.push(a.x,a.y,a.z)}}function M(){for(let g=1;g<=e;g++)for(let m=1;m<=i;m++){let S=(i+1)*(g-1)+(m-1),x=(i+1)*g+(m-1),T=(i+1)*g+m,E=(i+1)*(g-1)+m;p.push(S,x,E),p.push(x,T,E)}}function v(){for(let g=0;g<=e;g++)for(let m=0;m<=i;m++)o.x=g/e,o.y=m/i,f.push(o.x,o.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new h(new As[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function wi(h){let t={};for(let e in h){t[e]={};for(let n in h[e]){let i=h[e][n];if(pi(i))i.isRenderTargetTexture?(Z("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(pi(i[0])){let s=[];for(let r=0,a=i.length;r<a;r++)s[r]=i[r].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Q(h){let t={};for(let e=0;e<h.length;e++){let n=wi(h[e]);for(let i in n)t[i]=n[i]}return t}function pi(h){return h&&(h.isColor||h.isMatrix3||h.isMatrix4||h.isVector2||h.isVector3||h.isVector4||h.isTexture||h.isQuaternion)}function Kt(h,t){return!h||h.constructor===t?h:typeof t.BYTES_PER_ELEMENT=="number"?new t(h):Array.prototype.slice.call(h)}function Ee(h){return h!==void 0&&h.inTangents!==void 0&&h.outTangents!==void 0}var Et=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ye=class extends Et{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cn,endingEnd:Cn}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Pn:s=t,a=2*e-n;break;case In:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pn:r=t,l=2*n-e;break;case In:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}let o=(n-e)*.5,c=this.valueSize;this._weightPrev=o/(e-a),this._weightNext=o/(l-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,o=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),_=p*p,y=_*p,M=-d*y+2*d*_-d*p,v=(1+d)*y+(-1.5-2*d)*_+(-.5+d)*p+1,g=(-1-f)*y+(1.5+f)*_+.5*p,m=f*y-f*_;for(let S=0;S!==a;++S)s[S]=M*r[c+S]+v*r[o+S]+g*r[l+S]+m*r[u+S];return s}},Ke=class extends Et{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,o=l-a,c=(n-e)/(i-e),u=1-c;for(let d=0;d!==a;++d)s[d]=r[o+d]*u+r[l+d]*c;return s}},ze=class extends Et{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Je=class extends Et{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,o=l-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(n-e)/(i-e),_=1-p;for(let y=0;y!==a;++y)s[y]=r[o+y]*_+r[l+y]*p;return s}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let _=r[o+p],y=r[l+p],M=f*d+p*2,v=u[M],g=u[M+1],m=t*d+p*2,S=c[m],x=c[m+1],T=Rs(n,e,v,S,i);s[p]=Li(T,_,g,x,y)}return s}};function Li(h,t,e,n,i){let s=1-h;return s*s*s*t+3*s*s*h*e+3*s*h*h*n+h*h*h*i}function Es(h,t,e,n,i){let s=1-h;return 3*s*s*(e-t)+6*s*h*(n-e)+3*h*h*(i-n)}function Rs(h,t,e,n,i){let s=(h-t)/(i-t);for(let r=0;r<8;r++){let a=Li(s,t,e,n,i)-h;if(Math.abs(a)<1e-10)break;let l=Es(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var it=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kt(e,this.TimeBufferType),this.values=Kt(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kt(t.times,Array),values:Kt(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ee(t.settings)&&(n.settings={inTangents:Kt(t.settings.inTangents,Array),outTangents:Kt(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ze(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ke(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ye(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Je(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case le:e=this.InterpolantFactoryMethodDiscrete;break;case Pe:e=this.InterpolantFactoryMethodLinear;break;case Re:e=this.InterpolantFactoryMethodSmooth;break;case bn:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Z("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return le;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return Re;case this.InterpolantFactoryMethodBezier:return bn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ee(this.settings)&&(mi(this.settings.inTangents,t),mi(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ee(this.settings)&&(gi(this.settings.inTangents,t),gi(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(H("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(H("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){H("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){H("KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(i!==void 0&&ji(i))for(let a=0,l=i.length;a!==l;++a){let o=i[a];if(isNaN(o)){H("KeyframeTrack: Value is not a valid number.",this,a,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Re,s=t.length-1,r=1;for(let a=1;a<s;++a){let l=!1,o=t[a],c=t[a+1];if(o!==c&&(a!==1||o!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let u=a*n,d=r*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,l=r*n,o=0;o!==n;++o)e[l+o]=e[a+o];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ee(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function mi(h,t){for(let e=0,n=h.length;e!==n;e+=2)h[e]+=t}function gi(h,t){for(let e=0,n=h.length;e!==n;e+=2)h[e]*=t}it.prototype.ValueTypeName="";it.prototype.TimeBufferType=Float32Array;it.prototype.ValueBufferType=Float32Array;it.prototype.DefaultInterpolation=Pe;var Rt=class extends it{constructor(t,e,n){super(t,e,n)}};Rt.prototype.ValueTypeName="bool";Rt.prototype.ValueBufferType=Array;Rt.prototype.DefaultInterpolation=le;Rt.prototype.InterpolantFactoryMethodLinear=void 0;Rt.prototype.InterpolantFactoryMethodSmooth=void 0;var Qe=class extends it{constructor(t,e,n,i){super(t,e,n,i)}};Qe.prototype.ValueTypeName="color";var ke=class extends it{constructor(t,e,n,i){super(t,e,n,i)}};ke.prototype.ValueTypeName="number";var qe=class extends Et{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),o=t*a;for(let c=o+a;o!==c;o+=4)dt.slerpFlat(s,0,r,o-a,r,o,l);return s}},me=class extends it{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new qe(this.times,this.values,this.getValueSize(),t)}};me.prototype.ValueTypeName="quaternion";me.prototype.InterpolantFactoryMethodSmooth=void 0;var bt=class extends it{constructor(t,e,n){super(t,e,n)}};bt.prototype.ValueTypeName="string";bt.prototype.ValueBufferType=Array;bt.prototype.DefaultInterpolation=le;bt.prototype.InterpolantFactoryMethodLinear=void 0;bt.prototype.InterpolantFactoryMethodSmooth=void 0;var $e=class extends it{constructor(t,e,n,i){super(t,e,n,i)}};$e.prototype.ValueTypeName="vector";var je=class{constructor(t,e,n){let i=this,s=!1,r=0,a=0,l,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,a),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return o.push(c,u),this},this.removeHandler=function(c){let u=o.indexOf(c);return u!==-1&&o.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=o.length;u<d;u+=2){let f=o[u],p=o[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ui=new je,tn=class{constructor(t){this.manager=t!==void 0?t:Ui,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qn="\\[\\]\\.:\\/",bs=new RegExp("["+Qn+"]","g"),kn="[^"+Qn+"]",Cs="[^"+Qn.replace("\\.","")+"]",Ps=/((?:WC+[\/:])*)/.source.replace("WC",kn),Is=/(WCOD+)?/.source.replace("WCOD",Cs),ws=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kn),Ls=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kn),Us=new RegExp("^"+Ps+Is+ws+Ls+"$"),Ns=["material","materials","bones","map"],Dn=class{constructor(t,e,n){let i=n||O.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},O=class h{constructor(t,e,n){this.path=e,this.parsedPath=n||h.parseTrackName(e),this.node=h.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new h.Composite(t,e,n):new h(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bs,"")}static parseTrackName(t){let e=Us.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Ns.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=h.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Z("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let o=e.objectIndex;switch(n){case"materials":if(!t.material){H("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){H("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){H("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===o){o=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){H("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){H("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){H("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(o!==void 0){if(t[o]===void 0){H("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let r=t[i];if(r===void 0){let o=e.nodeName;H("PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){H("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){H("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};O.Composite=Dn;O.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};O.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};O.prototype.GetterByBindingType=[O.prototype._getValue_direct,O.prototype._getValue_array,O.prototype._getValue_arrayElement,O.prototype._getValue_toArray];O.prototype.SetterByBindingTypeAndVersioning=[[O.prototype._setValue_direct,O.prototype._setValue_direct_setNeedsUpdate,O.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[O.prototype._setValue_array,O.prototype._setValue_array_setNeedsUpdate,O.prototype._setValue_array_setMatrixWorldNeedsUpdate],[O.prototype._setValue_arrayElement,O.prototype._setValue_arrayElement_setNeedsUpdate,O.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[O.prototype._setValue_fromArray,O.prototype._setValue_fromArray_setNeedsUpdate,O.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var To=new Float32Array(1);var Bn=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Z("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Fs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ds=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Bs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Os=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vs=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ws=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zs=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Xs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ys=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ks=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zs=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Js=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Qs=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ks=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$s=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,js=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,er=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ir=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,sr=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rr=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ar=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,or=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hr="gl_FragColor = linearToOutputTexel( gl_FragColor );",ur=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dr=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pr=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,mr=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gr=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_r=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xr=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vr=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ar=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Er=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Rr=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,br=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cr=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ir=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wr=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Lr=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ur=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Nr=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fr=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dr=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Br=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Or=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gr=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hr=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vr=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wr=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zr=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xr=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yr=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kr=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zr=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jr=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qr=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kr=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qr=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$r=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jr=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ta=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ea=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,na=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ia=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sa=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ra=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,aa=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oa=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,la=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ca=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ha=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ua=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,da=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fa=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pa=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ma=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ga=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_a=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Sa=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xa=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ma=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,va=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ya=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ta=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Aa=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ea=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ra=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ba=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ca=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pa=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ia=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wa=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,La=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ua=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Na=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fa=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Da=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ba=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oa=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ga=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ha=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Va=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wa=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Za=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xa=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ya=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ka=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,za=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ja=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Qa=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ka=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qa=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$a=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ja=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,to=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,eo=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,no=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,io=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,so=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ro=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ao=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oo=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lo=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,co=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ho=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uo=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fo=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,po=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,B={alphahash_fragment:Fs,alphahash_pars_fragment:Ds,alphamap_fragment:Bs,alphamap_pars_fragment:Os,alphatest_fragment:Gs,alphatest_pars_fragment:Hs,aomap_fragment:Vs,aomap_pars_fragment:Ws,batching_pars_vertex:Zs,batching_vertex:Xs,begin_vertex:Ys,beginnormal_vertex:Ks,bsdfs:zs,iridescence_fragment:Js,bumpmap_pars_fragment:Qs,clipping_planes_fragment:ks,clipping_planes_pars_fragment:qs,clipping_planes_pars_vertex:$s,clipping_planes_vertex:js,color_fragment:tr,color_pars_fragment:er,color_pars_vertex:nr,color_vertex:ir,common:sr,defaultnormal_vertex:rr,displacementmap_pars_vertex:ar,displacementmap_vertex:or,emissivemap_fragment:lr,emissivemap_pars_fragment:cr,colorspace_fragment:hr,colorspace_pars_fragment:ur,envmap_fragment:dr,envmap_common_pars_fragment:fr,envmap_pars_fragment:pr,envmap_pars_vertex:mr,envmap_physical_pars_fragment:Rr,envmap_vertex:gr,fog_vertex:_r,fog_pars_vertex:Sr,fog_fragment:xr,fog_pars_fragment:Mr,gradientmap_pars_fragment:vr,lightmap_pars_fragment:yr,lights_lambert_fragment:Tr,lights_lambert_pars_fragment:Ar,lights_pars_begin:Er,lights_toon_fragment:br,lights_toon_pars_fragment:Cr,lights_phong_fragment:Pr,lights_phong_pars_fragment:Ir,lights_physical_fragment:wr,lights_physical_pars_fragment:Lr,lights_fragment_begin:Ur,lights_fragment_maps:Nr,lights_fragment_end:Fr,lightprobes_pars_fragment:Dr,logdepthbuf_fragment:Br,logdepthbuf_pars_fragment:Or,logdepthbuf_pars_vertex:Gr,logdepthbuf_vertex:Hr,map_fragment:Vr,map_pars_fragment:Wr,map_particle_fragment:Zr,map_particle_pars_fragment:Xr,metalnessmap_fragment:Yr,metalnessmap_pars_fragment:Kr,morphinstance_vertex:zr,morphcolor_vertex:Jr,morphnormal_vertex:Qr,morphtarget_pars_vertex:kr,morphtarget_vertex:qr,normal_fragment_begin:$r,normal_fragment_maps:jr,normal_pars_fragment:ta,normal_pars_vertex:ea,normal_vertex:na,normalmap_pars_fragment:ia,clearcoat_normal_fragment_begin:sa,clearcoat_normal_fragment_maps:ra,clearcoat_pars_fragment:aa,iridescence_pars_fragment:oa,opaque_fragment:la,packing:ca,premultiplied_alpha_fragment:ha,project_vertex:ua,dithering_fragment:da,dithering_pars_fragment:fa,roughnessmap_fragment:pa,roughnessmap_pars_fragment:ma,shadowmap_pars_fragment:ga,shadowmap_pars_vertex:_a,shadowmap_vertex:Sa,shadowmask_pars_fragment:xa,skinbase_vertex:Ma,skinning_pars_vertex:va,skinning_vertex:ya,skinnormal_vertex:Ta,specularmap_fragment:Aa,specularmap_pars_fragment:Ea,tonemapping_fragment:Ra,tonemapping_pars_fragment:ba,transmission_fragment:Ca,transmission_pars_fragment:Pa,uv_pars_fragment:Ia,uv_pars_vertex:wa,uv_vertex:La,worldpos_vertex:Ua,background_vert:Na,background_frag:Fa,backgroundCube_vert:Da,backgroundCube_frag:Ba,cube_vert:Oa,cube_frag:Ga,depth_vert:Ha,depth_frag:Va,distance_vert:Wa,distance_frag:Za,equirect_vert:Xa,equirect_frag:Ya,linedashed_vert:Ka,linedashed_frag:za,meshbasic_vert:Ja,meshbasic_frag:Qa,meshlambert_vert:ka,meshlambert_frag:qa,meshmatcap_vert:$a,meshmatcap_frag:ja,meshnormal_vert:to,meshnormal_frag:eo,meshphong_vert:no,meshphong_frag:io,meshphysical_vert:so,meshphysical_frag:ro,meshtoon_vert:ao,meshtoon_frag:oo,points_vert:lo,points_frag:co,shadow_vert:ho,shadow_frag:uo,sprite_vert:fo,sprite_frag:po},C={common:{diffuse:{value:new Y(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new D(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Y(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new Y(16777215)},opacity:{value:1},center:{value:new D(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},Ni={basic:{uniforms:Q([C.common,C.specularmap,C.envmap,C.aomap,C.lightmap,C.fog]),vertexShader:B.meshbasic_vert,fragmentShader:B.meshbasic_frag},lambert:{uniforms:Q([C.common,C.specularmap,C.envmap,C.aomap,C.lightmap,C.emissivemap,C.bumpmap,C.normalmap,C.displacementmap,C.fog,C.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:B.meshlambert_vert,fragmentShader:B.meshlambert_frag},phong:{uniforms:Q([C.common,C.specularmap,C.envmap,C.aomap,C.lightmap,C.emissivemap,C.bumpmap,C.normalmap,C.displacementmap,C.fog,C.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:B.meshphong_vert,fragmentShader:B.meshphong_frag},standard:{uniforms:Q([C.common,C.envmap,C.aomap,C.lightmap,C.emissivemap,C.bumpmap,C.normalmap,C.displacementmap,C.roughnessmap,C.metalnessmap,C.fog,C.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:B.meshphysical_vert,fragmentShader:B.meshphysical_frag},toon:{uniforms:Q([C.common,C.aomap,C.lightmap,C.emissivemap,C.bumpmap,C.normalmap,C.displacementmap,C.gradientmap,C.fog,C.lights,{emissive:{value:new Y(0)}}]),vertexShader:B.meshtoon_vert,fragmentShader:B.meshtoon_frag},matcap:{uniforms:Q([C.common,C.bumpmap,C.normalmap,C.displacementmap,C.fog,{matcap:{value:null}}]),vertexShader:B.meshmatcap_vert,fragmentShader:B.meshmatcap_frag},points:{uniforms:Q([C.points,C.fog]),vertexShader:B.points_vert,fragmentShader:B.points_frag},dashed:{uniforms:Q([C.common,C.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:B.linedashed_vert,fragmentShader:B.linedashed_frag},depth:{uniforms:Q([C.common,C.displacementmap]),vertexShader:B.depth_vert,fragmentShader:B.depth_frag},normal:{uniforms:Q([C.common,C.bumpmap,C.normalmap,C.displacementmap,{opacity:{value:1}}]),vertexShader:B.meshnormal_vert,fragmentShader:B.meshnormal_frag},sprite:{uniforms:Q([C.sprite,C.fog]),vertexShader:B.sprite_vert,fragmentShader:B.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:B.background_vert,fragmentShader:B.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:B.backgroundCube_vert,fragmentShader:B.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:B.cube_vert,fragmentShader:B.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:B.equirect_vert,fragmentShader:B.equirect_frag},distance:{uniforms:Q([C.common,C.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:B.distance_vert,fragmentShader:B.distance_frag},shadow:{uniforms:Q([C.lights,C.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:B.shadow_vert,fragmentShader:B.shadow_frag}};Ni.physical={uniforms:Q([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new D(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new D},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new D},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:B.meshphysical_vert,fragmentShader:B.meshphysical_frag};var mo=new U;mo.set(-1,0,0,0,1,0,0,0,1);var Bf={[On]:"LINEAR_TONE_MAPPING",[Gn]:"REINHARD_TONE_MAPPING",[Hn]:"CINEON_TONE_MAPPING",[Vn]:"ACES_FILMIC_TONE_MAPPING",[Zn]:"AGX_TONE_MAPPING",[Xn]:"NEUTRAL_TONE_MAPPING",[Wn]:"CUSTOM_TONE_MAPPING"};var Of=new Float32Array(16),Gf=new Float32Array(9),Hf=new Float32Array(4);var Vf={[On]:"Linear",[Gn]:"Reinhard",[Hn]:"Cineon",[Vn]:"ACESFilmic",[Zn]:"AgX",[Xn]:"Neutral",[Wn]:"Custom"};var Wf={[_i]:"SHADOWMAP_TYPE_PCF",[Si]:"SHADOWMAP_TYPE_VSM"};var Zf={[yi]:"ENVMAP_MODE_REFRACTION"};var Xf={[xi]:"ENVMAP_BLENDING_MULTIPLY",[Mi]:"ENVMAP_BLENDING_MIX",[vi]:"ENVMAP_BLENDING_ADD"};var go=new U;go.set(-1,0,0,0,1,0,0,0,1);var Yf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var ge=Math.PI,_o=2*ge,qt=(...h)=>new A(...h),Ft=[.94,.61,.24,1],j=[1,.79,.45,1],$t=[.97,.88,.74,2],jt=[.49,.26,.09,1],nn=[.77,.016,.051,3],qn=[.42,.018,.047,0],Fi=[.015,.355,.26,3],k=[.77,.8,.82,2],xt=[.65,.69,.72,1],Dt=[.052,.071,.094,2],$n=[1,.79,.46,4],Ct=[.12,.16,.22,1],Di=[.89,.32,.075,2];function Bi(h,t="",e=null){let n=new Float32Array(106496),i=0,s=0,r=new Map;function a(g,m){return r.has(g)||r.set(g,m()),r.get(g)}let l=new $,o=[0,0,0];function c(g,m,S,x=[1,1,1],T=[0,0,0]){let E=new $().compose(qt(...S),new dt().setFromEuler(new Lt(...T)),qt(...x)).premultiply(l),R=E.clone().invert().transpose(),b=g.index?.count||g.attributes.position.count;if(i+b*13>n.length){let w=new Float32Array(Math.max(i+b*13,n.length*2));w.set(n),n=w}let I=qt(),P=qt();for(let w=0;w<b;w++){let N=g.index?g.index.array[w]:w;I.fromBufferAttribute(g.attributes.position,N).applyMatrix4(E).toArray(n,i),e&&e.push(s+N);let L=t?(t.charCodeAt(s+N)-34)/60:1;P.fromBufferAttribute(g.attributes.normal,N).transformDirection(R).multiplyScalar(L).toArray(n,i+3),n.set(m,i+6),n.set(o,i+10),i+=13}s+=g.attributes.position.count}function u(g,m,S,x){c(a("b",()=>new Qt),S,g,m,x)}function d(g,m,S,x=10){c(a("s"+x,()=>new fe(1,x,Math.max(4,x/2))),S,g,m)}function f(g,m,S){c(a("g",()=>new de(1)),S,g,m)}function p(g,m,S,x){let T=a("stone",()=>{let E=[],R=(I,P,w)=>[P*Math.cos(I*ge/5),P*Math.sin(I*ge/5),w];for(let I=0;I<10;I++){let P=R(I,1,0),w=R(I+1,1,0),N=R(I-.5,.64,.77),L=R(I+.5,.64,.77);E.push(...P,...w,...L,...P,...L,...N,...N,...L,0,0,.81,...w,...P,0,0,-.65)}let b=new ft;return b.setAttribute("position",new G(E,3)),b.computeVertexNormals(),b});c(T,x,g,[m,S,m*.48]),c(a("bezel",()=>new kt(1,.105,6,20)),j,g,[m*1.076,S*1.09,m])}function _(g,m,S,x,T,E=64,R=0,b=0){c(a("c"+[m,S,E],()=>new ce(m,S,1,E)),T,[R,g,b],[1,x,1])}function y(g,m,S,x){c(a("r"+[m,S],()=>new kt(m,S,6,80)),x,[0,g,0],[1,1,1],[ge/2,0,0])}function M(g,m,S,x=12){let T=new pe(new Nt(g.map(E=>qt(...E))),x,m,5,!1);c(T,S,[0,0,0])}function v(g,m,S){for(let x=0;x<g;x++){let T=_o*x/g;l.makeRotationY(T),o=[Math.sin(T),m,Math.cos(T)],S(x)}l.identity(),o=[0,0,0]}if(h==="crown"){o=[0,-.66,0],_(-.57,1,.94,.37,jt,80);for(let g of[-.76,-.685,-.47,-.38])y(g,.94+(g+.76)*.16,.028,j);y(-.8,.935,.044,qn),v(72,-.6,()=>{d([0,-.728,.959],[.022,.024,.021],$t,6),d([0,-.424,1],[.021,.02,.024],j,6)}),o=[0,-.29,0],d([0,-.13,0],[.99,.71,.99],qn,40),v(8,.05,()=>{d([0,.007,.554],[.374,.514,.471],qn,16)}),v(16,-.25,g=>{let m=g%2?.08:.114;p([0,-.571,.989],m*.87,.074,g%2?Fi:nn),d([.195,-.57,.975],[.039,.039,.039],$t,10);for(let x of[-1,1])for(let T of[-1,1])M([[0,-.57+T*.092,.99],[x*.075,-.57+T*.072,.993],[x*.13,-.57+T*.028,.987],[x*.155,-.57+T*.074,.978],[x*.124,-.57+T*.064,.985]],.0085,j,10);let S=g%2?.17:.28;f([0,S-.35,1],[.077,S,.039],Ft),p([0,S-.35,1.04],.041,.074,g%2?nn:Fi);for(let x of[-1,1]){let T=(E,R)=>[E*x,R,1-.5*E*E];M([T(.004,-.39),T(.19,-.195),T(.15,-.085),T(.091,-.126),T(.122,-.19)],.017,Ft,18),M([T(.003,-.31),T(.114,-.035),T(.068,S*1.85-.279),T(.023,S*1.96-.301)],.009,j,14),f([x*.12,-.235,1],[.044,.092,.028],j),d([x*.14,-.33,1],[.034,.03,.03],$t,6)}d([0,2*S-.324,1],[.041,.041,.041],$t,8)}),v(8,.5,()=>{let g=[[0,-.24,.99],[0,.29,1.03],[0,.61,.79],[0,.708,.36],[0,.63,0]];M(g,.054,Ft,24);for(let S of[-.057,.057])M(g.map(([,x,T])=>[S,x,T]),.012,j,20);let m=new Nt(g.map(S=>qt(...S)));for(let S=2;S<18;S++){let x=m.getPointAt(S/18),T=m.getTangentAt(S/18);d([0,x.y-.052*T.z,x.z+.052*T.y],[.031,.031,.031],S%4?$t:nn,9)}}),v(8,.05,()=>{let g=(m,S)=>[.383*(.987-.86*S*S)+.924*m,S,.924*(.987-.86*S*S)-.383*m];M([g(0,-.28),g(0,.13),g(0,.32)],.009,Ft,14);for(let m of[-1,1])for(let S=0;S<3;S++){let x=-.195+S*.135;M([g(0,x),g(.072*m,x+.043),g(.102*m,x+.145),g(.042*m,x+.09),g(0,x)],.009,j,14)}d(g(0,.287),[.018,.022,.018],$t,8)}),o=[0,1,0],y(.71,.142,.037,Ft),d([0,.803,0],[.124,.116,.124],Ft,20),y(.811,.123,.012,j);for(let g of[0,1]){u([0,1.028,0],[.055,.282,.051],j),u([0,1.052,0],[.24,.052,.046],j),p([0,1.052,.035],.034,.034,nn);for(let[m,S]of[[0,1.164],[-.124,1.052],[.124,1.052]])f([m,S,0],[.046,.048,.041],Ft);l.makeRotationY(ge)}}else if(h==="helm"){let g=(m,S,x,T,E,R,b,I=.95)=>{let P=new Qt(1,1,1,24,1,2),w=P.attributes.position;for(let N=0;N<w.count;N++){let L=w.getX(N)+.5,q=w.getZ(N),pt=w.getY(N),ct=Math.max(0,(L-.72)/.28),W=1-I*ct**2.6-.14*Math.exp(-L*37);w.setXYZ(N,b+L*(R-b)+S*ct*pt,m+T*pt,x*q*W)}P.computeVertexNormals(),c(P,E,[0,0,0])};o=[0,-.5,0],g(-.335,.07,.625,.105,[.45,.083,.046,2],1.6,-1.64),g(-.23,.08,.66,.113,Ct,1.69,-1.69),g(-.116,.05,.66,.14,k,1.76,-1.7),g(-.063,0,.667,.022,Di,1.78,-1.7);for(let m=0;m<8;m++){let S=.005+m*.069,x=1.27-(m>5?.13:0)-m*.033,T=-1.6+m*.052;o=[0,m*.11-.19,0],g(S,-.036,.526,.065,m===6?Ct:Dt,x,T,.42),g(S+.031,0,.562,.015,k,x,T,.42);for(let E=-3;E<=3;E++)u([x+.001,S,E*.044],[.033,.058,.006],k),(E+m)%3&&u([x+.001,S,E*.044+.02],[.009,.03,.029],$n);for(let E of[-1,1]){o=[E*.15,m*.09,E*.43];let R=b=>.265*E*(1-.42*Math.max(0,((b-T)/(x-T)-.72)/.28)**2.6-.14*Math.exp(-(b-T)/(x-T)*37));for(let b=T+.044;b<x-.095;b+=.077)u([b,S,R(b)],[.011,.062,.012],k),Math.cos(b*45+m*331)>.02&&u([b+.037,S,R(b+.037)],[.053,.031,.006],$n,[0,-Math.atan((R(b+.07)-R(b))/.07),0])}}for(let m of[-1,1]){o=[0,.21,m];for(let x=0;x<9;x++){let T=-1.358+x*.26;d([T,.086,.321*m],[.112,.043,.047],Di,8),u([T,.123,.317*m],[.16,.018,.075],k)}u([.847,.47,.327*m],[.204,.074,.2],k),u([.847,.474,.329*m],[.21,.036,.204],Ct);for(let x=-1.6;x<.92;x+=.082)u([x,-.148,.333*m],[.031,.033,.007],Dt);for(let x=-1.6;x<1.15;x+=.104)u([x,-.011,.324*m],[.007,.067,.008],k);u([-.22,.018,.325*m],[2.74,.008,.008],xt);let S=x=>.335*m*(1-.95*Math.max(0,(x-.806)/.964)**2.6);for(let x=1.08;x<1.76;x+=.044)u([x,-.018,S(x)],[.005,.073,.006],k),x<1.57&&d([x,-.105,S(x)],[.014,.015,.012],Dt,8);for(let x of[-.016,.018])M([1.08,1.23,1.39,1.55,1.672,1.765].map(T=>[T,x,S(T)]),.005,k,14)}o=[-.48,.92,0],_(.64,.118,.14,.245,[1,.63,.07,2],32,-.65),_(.774,.126,.12,.03,Dt,32,-.65);for(let m of[-1,1])for(let S of[-.693,-.607])_(.797,.032,.033,.046,Ct,12,S,.038*m);for(let m of[-1,-.28,.31,.65])_(.583,.021,.036,.109,k,8,m),d([m,.659,0],[.076,.075,.075],k);o=[.64,.92,0],u([.74,.71,0],[.022,.38,.027],k);for(let m of[.705,.81])u([.74,m,0],[.17,.013,.014],k);d([.74,.915,0],[.018,.018,.018],$n);for(let m of[-1,1])M([[.74,.84,0],[.5,.542,.17*m]],.004,k,2)}else{o=[0,.85,0],_(.65,.23,.73,.87,xt,96),_(1.126,.198,.215,.089,Ct),y(1.162,.194,.016,j),_(1.205,.12,.14,.092,xt),y(1.25,.121,.022,xt),y(1.07,.24,.016,jt),y(.213,.73,.024,xt),v(36,.62,g=>{M([[0,.23,.727],[0,1.055,.248]],.0028,Dt,2),g%9===0&&(u([0,.63,.509],[.217,.226,.026],Dt,[-.515,0,0]),u([0,.646,.527],[.159,.168,.023],[.056,.16,.26,1],[-.515,0,0])),d([0,.266,.707],[.011,.011,.011],j,6)}),o=[0,-.13,0],_(-.359,.705,.705,1.076,Ct);for(let g of[.161,.079,-.373,-.782,-.88])y(g,.71,.025,xt);v(24,-.13,g=>{for(let m=0;m<2;m++){u([0,-.14-m*.426,.707],[.179,.386,.022],g%6===2?jt:m?xt:k);for(let S=0;S<6;S++)u([0,.007-m*.426-.051*S,.72],[.162,.006,.006],jt)}if(g%6===0){u([0,-.05,.744],[.23,.165,.106],jt);for(let m of[-.073,.073])for(let S of[-1,1])_(-.05+S*.127,S===1?.048:.023,S===1?.023:.048,.089,Ct,10,m,.772)}if(g%6===3){u([0,-.36,.738],[.09,.979,.036],xt);for(let m of[-.023,.023]){M([[m,.14,.733],[m,.064,.763],[m,-.803,.763],[m,-.878,.72]],.012,j,10);for(let S=0;S<5;S++)u([m,.012-S*.19,.773],[.038,.024,.015],Dt)}}}),o=[0,-1,0],_(-1.114,.193,.39,.4,Ct),y(-1.301,.391,.019,xt);for(let g=0;g<9;g++)y(-.961-g*.04,.226+g*.02,.012,jt)}return n.slice(0,i)}var Oi={crown:"*0000*0000+0000+0000+0000+0000+0000+00/0+0///+0000+0000+0000+0000+0000*0000*0000*,,,,,,,,,,,,,,,,,,,,++,,,,,,,,+,,,--,,,,,,,,,-,,,++,,,,,,,,,,,,,-,,,,,,,,,---,,,,^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^(1222(2221(2221(1221(1222(2222(1232(2221)2221(2222(1222(1221)2221(2221(2322(2222(QQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQ'(((((''''''((''''''''''''''''''''''''''''((((((((''''''''''''''''''''''''''''''']]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]666666777777777777777666666666556666666666666666666666666656666666665555555566666::::::::::::::;;;::;::::::::::9::::::::::::;;;;;;;;;;;;;;;;;;;;;;::::::::::::::::DDDDDDDDDDDDDDDDDDDDCDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDSSSRRQQRQQRRRQQQSRRRRSSRRQRRSRRRRRRQRRRRQQQQSRRRRSSSSSRRRRRQQRRRSSSSRRRRRSSSRSRSS-,)@EFE@,,-,+BDDE@(,-,+AEDDA,,-,+@EED?*,-,,?DDE@*,-,*@BECB+,-,+ACEE@-,-,*AEFDA,,-]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y*)HNNPONI)+)HNOPNMH)*)FMOQPMG)+)INNQONI)+)GNPNONG)+)HMOOQNI)*)HOOOPNI)*)JNPPPNH)*?>>>>>?????>???@@@@?@@@???@@@@??@?@@@????????@@@????>>>???>???@@???@?????????????ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYYXYYYYYYYYYYYYYXYZZYYYZZZYYYYYYYZZZZZYYYYYZZZYZZZZZZZYZZZZZZZYZZZZZZZZYYYY5@IIF8EHIA4?HJE7EHIA7DGJB8BII@4@IIE8FIF?4?IHB5DFI@4?HID7AJFB5AHHD6FGH?3AIIE8BHG?5Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y\\]^]Y^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^CAOP@JBPPBB@PQBIBPO@DCPP@J@PPCC@QPAJ@OPBC?PQ@IBPP@B@PQ@KBQRBC@QQBKCPPCCBOQBKBQQCCOPNOPPPPOOPQOPQQQPQQPQQPQQPPPQQQPPQQPPPPQPQQPPPPOPOPOPPPPPOPPPPPPPPOPQQPPPPPPPOPORSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRSRDCCCDDDCCCCCCDDDDDDCDCCCDDDDCDCDDEEDDDDDDDDDDDDDDCDDDDDEEEDDDDDEEDDDDDDDDDEEEDCCD5:BFHJHGB:7=BGIIIEC96;AHJKJHE<49BFIJIGB87<CHIIIFA:3;CFGIHHC<39AGIHIGC<39CHHHJHC;5^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^JNQTUTTTROLNPTTTTRPNJLQSTTTTPLJNRTVUTSQNKLPRSTTRQNINRTTTSTQOLNPTTUSSRMLOSUUSSSRMJBCDFGFEFECCDEFGGGGGDBCDEEGEEEDBCEGFFFFFECEEEFGFEEDBDEEEFFFFDBBDFGFGFEDCEFFFGGFEDB333333333333333333335333333333333333333333333333333333333333333333333333333333333E;@?;D:@>8E:?><F:@>8E:@A:C;A@9E9?@<F:@@;F:>A9D8>?:D9@@:E8?>;F<@A:E<A?;E;??8B:?@<EZS<:RYQ<9RXQ8;QYS9;UZT:;TXS>:RYS9<RXQ99SYR8:QWS8:SXQ9:TXS<9PYP:;RXT;<SXR<:UXS;9RZ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV***++++++*******+,++***)**,,,++++++++,,,,,,++++++++*****++++,,,,---,,,,,,+*****+*))***********++*****)*************++++*************************+++*****)*******))^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^111111^-MO*./-A\\[@HHA6TU5))6^******,,,,,,^.II,67.?\\[?II?<ST<65<^222222111111^,NQ*-.,@\\[@HH@+TV6))+^******//////^.II-67.?\\[?II?<SU<53<^333333111111^,PQ+..,A\\[@HHA+TV7*)+^******//////^.IJ-66.?\\[?II?<SU=43<^111111000000^+PQ*1-+A\\[@HHA,TV6)),^******//////^-JI/66-?\\[?II?;TU<53;^111111000000^+PO,..+A\\[@HHA2UU6))2^******------^-JJ-66-?\\[?II?>UT<55>^222222000000^+NN,-/+@\\[@HH@6UU5))6^******------^-KK.67-?\\[?II?<UT:44<^333333000000^+OP,/0+@\\[@HH@7VU,)*7^******//////^,KI.66,?\\[?II?<UT:65<^333333000000^+PO+00+@\\[@HH@6VV,)*6^******//////^,JI.66,?\\[?II?<VU945<^333333111111^+PN+/0+A\\[@HHA6VU+(*6^******......^,JI-66,?\\[?II?<UT<55<^333333111111^+MO+0/+A\\[@HHA6WU5))6^******++++++^,IG-66,?\\[?II?<UU<65<^333333000000^+OP*1/+@\\[@HH@+WU4))+^******//////^,HH.66,?\\[?II?<UT<44<^222222000000^+PQ+./+A\\[@HHA,WU4)),^))))))//////^,HJ-66,?\\[?II?<UT=53<^111111000000^+PP+..+A\\[@HHA+WU5))+^******//////^,HJ.66,?\\[?II?<UT;35<^111111000000^+MN+--+A\\[@HHA5WU5))5^))))))......^.IK-66.?\\[?II?<VT<45<^222222000000^+MM+..+@\\[@HH@5WU5))5^))))))......^/IJ.66/?\\[?II?=TS;55=^222222111111^*PP,/0*@\\[@HH@5WT,))5^))))))//////^/HI.66/?\\[?II?<US;55<^444444000000^*PP*20*@\\[@HH@5VT,))5^))))))000000^/II-76/?\\[?II?;US;45;^444444111111^*PN+00*A\\[@HHA4VT+()4^))))))//////^/JG,76/?\\[?II?;UU<24;^555555111111^,ON*00,A\\[BHHA5UU7))5^******++++++^-IH-67-?\\[>II?;TT;54;^333333111111^+NP*/0+@\\[@HH@+UV8*)+^******//////^-HI-67-?\\[?II?;TV>54;^222222000000^+OP+.0+A\\[@HHA+UV6*)+^))))))//////^-GH,67-?\\[?II?;TU;54;^222222000000^+OO*,0+A\\[@HHA+UV7*)+^))))))......^-HH-76-?\\[?II?;TU;44;^333333000000^+OO*.0+A\\[@HHA5UV4))5^))))))------^.HI-76.?\\[?II?=TT<44=^333333000000^+NO*/0+@\\[@HH@5UU5))5^))))))------^.HK,76.?\\[?II?<US<64<^333333000000^,PP*/0,@\\[@HH@5UU*)*5^))))))//////^.JH+76.?\\[?II?<UU;53<^333333111111^,PO*10,@\\[@HH@5UV+)*5^))))))//////^.KH,76.?\\[?II?:UU;53:^333333111111^,QO*10,A\\[@HHA4UV+**4^******//////^-KH-86-?\\[?II?:VT;54:^333333111111^+NL*00+A\\[@HHA4VU7))4^******,,,,,,^-II,76-?\\[?II?;TU<34;^333333111111^+NP,0/+@\\[@HH@,VV5)),^))))))//////^-HI-76-?\\[?II?=TU<35=^555555111111^+PO,0/+A\\[@HHA,VV5)),^******000000^,HI.66,?\\[?II?=TU<35=^222222111111^+PO*0/+A\\[@HHA,VU5)),^))))))//////^,HH,67,?\\[?II?=TT<35=^222222111111^+MM*0/+A\\[@HHA5UU3))5^))))))------^,HI,67,?\\[?II?=TS;44=^222222111111^+MO*0.+@\\[@HH@8UV5))8^))))))------^-IG-67-?\\[?II?<TU;45<^444444111111^+NN+/.+@\\[@HH@9UV+))9^))))))//////^.HF+67.?\\[?II?<VW;54<^555555111111^*QO*//*@\\[@HH@9WV+))9^))))))//////^/IH,67/?\\[?II?<TV<65<^555555111111^*OO*.0*A\\[@HHA8VV+))8^******//////^/HG,67/?\\[?II?<TT<55<^333333222222^*NM*.0*A\\[@HHA8UV7))8^******,,,,,,^/IH-67/?\\[?II?<TT<45<^333333111111^.NO+.0.@\\[@HH@*UV6))*^))))))//////^-FI-67-?\\[?II?=SU;44=^222222111111^,PP+.1,A\\[@HHA+VU5*)+^))))))//////^-HH-77-?\\[?II?<VV<44<^222222111111^,NN+./,A\\[@HHA+WT6**+^))))))//////^-HG,77-?\\[?II?;VT=44;^222222000000^,ML+0/,A\\[@HHA7WT8**7^))))))......^-GH,77-?\\[?II?;VU>44;^222222000000^+MN*10+@\\[@HH@6UU5**6^))))))------^,GH-77,?\\[?II?;US=33;^444444111111^+PO+10+@\\[@HH@6VU+))6^))))))//////^,GI-77,?\\[?II?:UT<33:^444444111111^+OO+1/+@\\[@HH@5UV+))5^******//////^.HH-77.?\\[?II?<TT<54<^555555111111^*OM+1/*A\\[@HHA5UV+))5^******//////^.HH-77.?\\[?II?<UT;43<^333333111111^)MM+1/)A\\[@HHA7TV6)*7^******++++++^-HG.76-?\\[?II?<TS;44<^333333111111^+ON+1-+@\\[@HH@+WU6))+^******//////^,IH.76,?\\[?II?;SU;44;^333333000000^*OQ+1-*A\\[@HHA+VU5))+^******//////^+HH,76+?\\[?II?<VU;44<^111111000000^*NP+0.*A\\[@HHA,TU4)),^******//////^+HH,76+?\\[?II?;UV;44;^222222000000^*NN+0.*A\\[@HHA7UT3))7^******------^.GG-77.?\\[?II?;SU;34;^333333000000^)ON*0.)@\\[@HH@5TU3))5^******------^-HG-77-?\\[?II?<ST;34<^333333000000^+OO*/.+@\\[@HH@7VU+))7^******//////^-GH-77-?\\[?II?;ST:35;^333333000000^+PP*/.+@\\[@HH@4VU,))4^******......^+GI-77+?\\[?II?;TR;45;^333333111111^*PP+./*A\\[@HHA5VT+))5^******......^.IJ.76.?\\[?II?=US;56=^222222000000^,MN+.1,A\\[@HHA8UU4))8^******++++++^.IJ.76.@\\[?II@<TS;65<^333333000000^+OO+.1+@\\[@HH@+UU4))+^******//////^-HJ-76-?\\[?II?<TS<64<^111111000000^+PO+.0+A\\[@HHA,UU4)*,^******//////^,IJ.77,?\\[?II?:TS=56:^111111000000^*PP+.0*A\\[@HHA,UV4)),^******//////^+HJ.77+?\\[?II?;TS<66;^222222000000^+ON+./+A\\[@HHA5UV3))5^))))))......^-HI.77-?\\[?II?;SS;65;^222222000000^*OO+.0*@\\[@HH@3UV2))3^))))))------^-II.77-?\\[?II?;ST;64;^444444111111^+PO*.1+@\\[@HH@5VV+))5^))))))//////^,HI.76,?\\[?II?<TT;53<^444444111111^+QP*//+@\\[@HH@7VV+))7^))))))//////^+HG,76+?\\[?II?<SU;45<^555555111111^*OO*00*A\\[@HHA6TV+))6^))))))//////^.HF,67.?\\[?II?;TU:55;^222222222222^,OL*2.,A\\[@HHA4TU5))4^******++++++^/HG-66/?\\[?II?;ST:65;^222222111111^+OO*10+@\\[@HH@+TU4))+^))))))//////^-IH-66-?\\[?II?<TU;65<^222222111111^+OP*10+A\\[@HHA+TU5))+^))))))000000^-IH+66-?\\[?II?;ST<65;^222222111111^+NO*/-+A\\[@HHA,TU6)),^******//////^-KI,76-?\\[?II?:TT<55:^222222000000^*NL+/-*A\\[@HHA3TU7))3^******......^,II,76,?\\[?II?9TT;549^222222000000^*NN+/0*@\\[@HH@3UU7*)3^******......^+II,76+?\\[?II?:TU;57:^222222000000^*OP*0/*@\\[@HH@6UU+)*6^******//////^,IH-65,?\\[?II?<ST;55<^222222111111^)PP*2.)@\\[@HH@6UU,))6^******//////^/IH-66/?\\[?II?=SU;46=^333333111111^-NO*//-A\\[@HHA6TU+))6^******//////^/HH,66/?\\[?II?<ST:46<^333333<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<^LLMLMLMMMMLLMMMMMMMLLLMMMLMMMMMMMMLLLMMML[\\]][[\\]]\\[\\]]\\[\\]]\\[\\]]\\[\\]]\\[\\]][[\\]]\\[[]^^]\\]^^\\[]^]]Z\\^^][]]^]\\]^^^\\]^^][]^^][JD)*DJD)*DJD)*DJD*+DJD*)DJD*)DJD))DJD)*DJUN56NUN56NUN55NUN55NUN65NUN65NUN65NUN55NUVN)*NVN(*NVN)*NVN))NVN))NVN)(NVN*+NVN)*NVQHYXHQHWXHQHYZHRHXYHQHZXHQHZYHQHZXHQHXXHQE:QO:E:OO:E:RQ:E:PR:E:SP:D;PR:E:SP;E:PR:E8+89+8+78+8+85+8*96+7+76+8+86+7+67+8+77+8(M>=M(M>=M(M>=M(M>=M(M>=M(M>=M)M>=M(M>=M(/,FD+/-FH,/-GG,/-FG,/-EC.-+FE.,.EG+-,DE,/@>>??A>>=@@@==@@@=<?@?=>?@?>?@A?>>??>=??@UUVVVVUUUUUUUVUUUUUUUUVUUUUUUUUUUUUUUUUUU^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[GGGGGGGGGGGHHGGGGGGGGGGGGGGHHHGGGGGGGGGGG]]^^^^^^^^^^^^^]]]]^]]]]]]]]]]]^^^]]]]]]]^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\^^^^[X[^^^Y:CFC:Z^H[^\\L\\^ZIXUQ^RUXH^HY\\(]XH^Z2@]@2Z^^UC^'^CU^L^UZU^L^^JR232RK^Z1@\\A3Y^DAB<8<BADDC8C9CDD^^\\XVX\\^^^^^^^^]^^^^^^^^^^^^^^^^^^\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\^]^^[W[^^^Z:CEC:Z]IZ^\\M\\^ZIXUT^RUXI^HX\\(]YH^Z3@\\@4Y^^UC^'^CU^L^UYU^L^^JR222QK^Z2@]@1Y^CAB<7<BADDC8B;CDC^^[XVX[^^]]^^^^^^^^^^^^^^^^^^^^^^^\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\^^^^[X[^^^Z9CFC:Z^IZ^\\M\\^ZIXTT^QUXI^HY](]XG^Z3@\\@3Y^^UC^'^CU^L^UYU^L^^JR222RJ^Z1?]@2Y^DBB<8<BBDEC9B9CDD^^[XVX\\^^^^^^^^^^^^^^^^^^^^^^^^^^^\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\^^^^[W[^^^Z:CFC;Y^I[^\\M\\^ZIXTS^TUXI^HZ](\\YH^Y1@\\?1Z^^UC^'^CU^L^UYU^L^^JR233RJ^Z4@]@2Z^CBB<8<CACDC9A:CDC^^\\XVX[^^]^^^^^]^^^^^^^^^^^^^^^^^^\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\^]^][X[^^^Y;CFC:Z]IZ^\\M\\^ZIXUS^QUXI^HX])^XH^Y3@\\@0Z^^UC^'^CU^L^UYU^L^^JQ232RK^Z2@]@4Z^CAB<8<BADDC9B8CDC^^\\XVX\\^^^^^^^^^^^^^^^^^^^^^^^^^^^\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\^]^][W[^^]Z;CFC:Y]IZ^\\M\\^ZIXUT^QUXI^HX](]XH^Z2@\\@3Z^^UC^'^CU^L^UYU^L^^KR233RK^Z2@\\@2Z^DAB=7;BACDD8B8CDD^^[XVX\\^^^^^^^^^^^^^^^^^^^^^^^^^^^\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\^^^^[X[^^]Y:CFC:Y^I[^\\M\\^ZIXUQ^QUXI^HX](]YH^Y2@]@1Y^^UC^'^CU^L^UYU^L^^KR332RJ^Z2@]?3Z^DBB<7;BACDC:B7DDD^^[XVX\\^^]^^^^^]^^^^^^^^^^^^^^^^^^\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\^^^^[X[^^]Z:CEC:Z^HZ^\\M\\^ZIYUR^UTXH^HY](]YH^Y1A]@2Z^^UC^'^CU^L^UYU^L^^JR232RJ^Z3@]@1Z^D@B<7<BADDC;C9CDD^^[XVX[^^^^^^^^^^^^^^^^^^^^^^^^^^^)(\\(\\]^^^''\\)'Z(\\\\^^^''\\''Y'ZZ^^^''['(Z'ZZ^^^''[()\\(]\\^^^''\\)(\\(]]^^^''[('\\(]]^^^''[''\\'^]^^^''['(\\'\\]^^^''[()](]]^^^''[J,'''('''*I''''0''''J][VQ'*'PU\\\\[UN'W'NU]]TTPOLHLOQSTRRPLMNNPST607,9+9.7.627/8/917260,+(PMP'),011322331103.*'/0/').35973146843J,'''('''*I''''0''''JAAAAAAAAAA^>NVYUH6LP,>?V]^\\O6Y[T?CU^^\\Q=XZRCGT[\\YOD86=G^PPPPPPPPPP\\U2''\\\\V5''\\\\W8''\\]Y;(']]X<'']]T;+)]^N93E^\\S:3@\\]F44L]^'24O^^K66Q^)')0.)'''1/'''''0'\\'')/\\]''*E]])(/L]\\G2/I\\\\@..M\\\\D))G\\F0''?FY('/JY]''2V]\\''5W\\]''8W]]''<X]]''<W]]),:S]^E28N^\\B38S\\]I55G]^O4'?^^Q66M^)./)')'.0''''/''''^0*''^^G+'(^\\K.()\\\\J/1F\\\\N/.@\\[G+)B[H'+'0HYM1')Y0)W*GT9[+\\'+'\\,\\9+G*V)/T'''''[S''''1''+')''''''0''0'.+'*'''0''*')-*''''0'''''(','''0''['[',U'''1''^']\\V['''1''['^^[]'''1'''''[]''''1''['[''R'''0TQ'09>:1'RTTPL-2/QSTT\\[',232/)Q]]]^]''\\^]\\JD*/110.,('LQUV'''NLJ'+++)-)++*,,,)*,*)''''--.-,---,,,//--..'''5/,/001/+467+/00/,575TQ'09>:1'RTTPL-2/QSTT'('(*''1)'''\\47>R\\\\>=;R\\\\7=8P\\',<3+''P<.3'ZU;*1Z]Q2(B]](''G]]'''I]]*':G]^T-4G^^Y0.G^^K')I^]G'*H]^B'*G^^N,'=^')-'I'^P?<'^\\T<3.\\1E,-/1UK'''UW,((/W'*('='ZO,.>Z[V/4<[[W6<<[[[3C?[Y]<)@YX]B.?XS]G3?SFXN8:F,')..,N\\S])S)*6'+06)(+/'/]U^[ZBBBBBB^R[X'1ARR]]><?R=WT.30=^444444'*('(''''(0'\\R?74\\^R<<?^]P8=7]'*4<,''3-;P'Z0)8VZ]B)3O]]I'')]^I'''^^I:'*^^H3,T^^H/0Y^]I+'K]]I*'I]]G+'D]^?'+N^'G'.*']'<?Q]Z-2=RZ)/-(F)'''0J'Y3'',Y'<'(+'[@.*M[[>41U[[<<7V[Z@C0ZZZ@*<[ZXA/B[XU>4F]UF98NZF,/+'',Z]X^/W/+'*5(-(0,)7)\\T\\ORBBBBBB^'XZR?1'?]^P?<?/RX>12/^444444AAAAAAAA^0:=9FMFK0817178S:8>;A:AJQK>^''''''''''['\\]^^^''\\''Z'[\\^^^''\\''X'ZZ^^^''\\''Y'[Z^^^''[''[']\\^^^''[''\\'\\[^^^''Z''['\\]^^^''Z''\\']]^^^''Z''['\\\\^^^''Z''['\\\\^^^''ZKE:'(('(:EJI=''/''=GK[[YS'*'RX[[[XT'R'SXZ[RRRTTISRQSQQTUSVTTSRR3.31303/3-31353622323/.+('I'(,./124444431/3/*''0''+035562036763KE:'(('(:EJI=''/''=GKAAAAAAAAAA^<MWXTH6LO-<AX]^\\N5Y[UADX^^\\N<WZRDEU[]ZNA96>E^PPPPPPPPPP^U34'^]V6'']]W82D]^X;7K^^W=6L^^R:9L^^N85N^\\P:2@\\]H55J]^'23P^^M75P^)'*0-)'''1.''D''/'\\I**/\\]K.*E]]O1.L]]P4.K]\\@,0M\\\\D)(G\\H0''>HY)'2LY^'42V^^''5V^^E09W^^J6;X^^M7;X^^N68S^^O77P^\\C38R\\]K45I]^O4'A^^P56M^)-0*')'.1''''/''D'^/),I^^F+/L^]L.2M]]K-4R]\\P0.@\\[I+)B[H'+'1HYJ1')Y1.T.EU8'/'/./'-'71E.U.1T''\\']]^^^'';'']'^^^^^'';''^'^^^^^''<''^'^^^^^'';'']'^^^^^'';''\\']]^^^'';'']']]^^^'';''^'^^^^^'';'']'^]^^^'';''\\']]^^^'';TUVWVUWVVUUTUVUTUVVTT]^^^^^^^^^^^]^^^^^^]]QPVWZZZVTQOPSY[]ZWTSQ/--8+>*5--.--7+;*:--/023565554103356764410=>>><;<??>=???><<?@>=TUVWVUWVVUUTUVUTUVVTT')')*''1)'''\\46>P\\\\=<:P\\[8=7O['+<3*''Q</3'ZU9*1Z]Q2)A]]('(H]]'''H]]*'JI]^R,KG^^Y5'F^^N)'I^^S(HI^]G9GH]]M+M?]').(I']K@'']T'>*0TL';,7LJ'6):J''0(:'WH,(5W',('E'')''I'],('L]^S4'M^^Y<2M^^[A.K^^V24L^\\Z('K\\,'(-0,N[P\\)T)+8',65+),/'/^W^[XAAAAAA^Q\\X'2AQR]]><?R=VS040=^555555'*('('''')1'\\Q>74\\]P;=@]\\N7=8\\'+3=-''31<Q'Z1+9UZ]C)2P]]H('(]^J'''^^JI'*^^II-R^^G'4Z^^J')M^]HH'S]]GF8J]]>L*O]'I(-*']''>M]V0)='VM7+9'ML:)5'L':)0''W4)*FW'E'(-''H''('\\M'(,\\^O'4Q^^M2<X^]N.@[]]L53W]\\I-(X\\+0,('+Z^X^/W/.'+6),(5+)9)\\T[NPAAAAAA^'X[R@1'?]^P?<?.TW<23.^555555QQQQQQQQ^P\\^]OD'EPH]^]G1R2HIY[YH')'I^++++++++))\\(\\]^^^''\\('Y(\\]^^^''\\''Y'Z[^^^''\\')Y'ZZ^^^''[()\\(\\\\^^^''[)(\\(]]^^^''[('\\(]]^^^''Z'']']^^^^''Z'(\\']\\^^^''Z()](\\]^^^''\\J*'''('''+I''''.''''J]\\VR'*'QU[\\[TL'W'LT\\]TUROMHMPRSTQQPNMMORRT6/7-8-9+7/6.7.9/917260/+(PJQ)*.013232221103/)'//.'*.35763047:53J*'''('''+I''''.''''JCCCCCCCCCC^<MVXTH7JN-<>U]^\\N8Z[U>CV]^]R;W[QCIS\\\\YOC:8=I^PPPPPPPPPP\\V3''\\\\V6''\\\\W8''\\]W;'']]V='']]S:,)]^O:3C^\\R:2C\\]I45J]^'03O^^L56P^)')/-)'''0.'''''/'\\'')0\\]('*E]])).M]\\D0-L\\\\@-0N\\\\D((I\\H0''>HY*'/MY]''3V]\\''6V\\]''9V]]'';W]]''>W]^(+8T^]F38M]\\A2;S\\]J44H]^P4'>^^O66L^)-/)')'.0''''/''''^0*''^^E)'(^\\L.))\\\\K-3E\\\\N0-B\\[H+)B[F'+'0FYL2')Y0)W*GT8\\,['+'\\,\\8+G*V)/T'''''[S''''0''*')''''''0''/'.+'*'''0'')')-*''''0'''''(','''0''['[',U'''1'']'\\\\V['''1''['^^[]'''1'''''Z]''''1''['[''R'''1TS'0:>91'RTTOK-1/PSUT\\['-232/)O]]]^]''\\^]\\JE*/110.,('LQUW'('MLJ'+++*.)+++,++)*,*)''''-.--,-..,,,/..---'''5/-/000.+366+/0//,685TS'0:>91'RTTOK-1/PSUT'('(+''0)'''\\46>T\\\\@;;Q\\\\8<7O\\'+=3*''Q</3'ZU9*1Z]O3(B]](''I]]'''G]]*'9H]^U,3H^^Y10I^^K'*I^]G'+I]^C',I^^M+'A^')-'I'^P?<'^\\R<4.\\1A,.01UK'''UW,('1W'+('='ZN*0?Z[V/4<[[W6<<[[[4D?[Y];*@YX]?0AXS]H4=SFYN88F,')..,P\\R])U)+7',16++,/'/^W^[XAAAAAA^Q[Y'1>QR]]><?R=WR/4/=^555555'*('('''')0'\\S?74\\^R;;?^]O8=8]'*4<-''3.<O'Z1)9TZ]C(3O]]H''(]^J'''^^J:'*^^H4.S^^H01Y^]H*'L]]I)'H]]I*'E]^>',O^'H'/*']';@O]Z.2;SZ)0-(F)'''/J'Y5'(,Y'='(*'[A/-P[[>4/U[[<<7V[Z?C2ZZZB*<[ZXA.A\\XU>3G]UG;9NZG,/+'',Z]X]/W/+'*4)+'2,)7)\\U\\NR@@@@@@^'[[Q@1'?]^P?<?/TW>22/^444444AAAAAAAA^0:=:ILEJ081717:S:8>;A:BIQK>^''''''''''Z'\\]^^^''[''Y'\\]^^^''\\''X'Z[^^^''\\''Y'ZY^^^''[''['\\[^^^''[''\\'\\[^^^''Z''\\'\\]^^^''Z''[']\\^^^''Z''['\\\\^^^''Z''['[[^^^''[KG:''('':DJG>''-'(@FK[ZXT')'SX[[[XT'Q'SYZ[RQSTTHRRSRQQQTVTTUSRR30302/2.2/33332622313/.+('I'(*//034554320/3/*''0'')/36764236763KG:''('':DJG>''-'(@FKCCCCCCCCCC^=MVXTI6KO/=AW]^\\N3Y[TAEX^^\\N;W[PEHU[\\ZNA;7=H^PPPPPPPPPP^V24'^]V4'']]W91C]^X;7I^^W<7L^^T96P^^O:5O^\\P;2B\\]J44J]^'24O^^L67P^)'*/,)'''0.''B''/'\\I,)/\\]M.+F]]N2.M]]P5.K]\\@.0N\\\\A)(G\\F0''AFY('1LY^'31U^^''6V^^D19W^^J5<X^^M8=W^^O89S^^O59P^\\B3;R\\]J45H]^P3'@^^R76K^).1+')'/1''''0''C'^/)-I^^G).L^]M-2M]]M.6S]\\M/-A\\[G+)D[E','0EYK1'*Y1.U.ET7'1'0-/'-'70E.U.1S''\\']]^^^'';'']'^^^^^''<''^'^^^^^''<''^'^^^^^'';'']'^]^^^'';''\\']]^^^'';'']']]^^^'';''^'^^^^^'';'']'^^^^^'';''\\']]^^^'';TUWVVUVWUUUTUUVUUUUST]^^^^^^^^^^]]^^^^^]]]QPTWY[ZWTQOPSY[Z[WSSQ/--4+9+6--.--8*=+5--/013555553303558676210=>=><<=>??=>??===@?@=TUWVVUVWUUUTUUVUUUUST'('(*''0)'''\\46=P\\\\@;:P\\[6=7O['-<2+''Q<.3'ZU8,1Z]O2+A]]('(H]]'''K]]*'JI]^S,II^^Y4'G^^M,'J^^T'KJ^]H7IH]^L,MA^')0'I']K?'']T'>)0TL':+7LJ'5):J''0':'WH+(5W'-('D'')''I'],)'L]^S4'N^^Y</N^^[A.M^^X35J^\\Y('L\\,'(-0,P\\R])S),9',47,)-/'/^W^[XAAAAAA^RZY'3ARR]]><?R<WS02/<^333333'*)'(''''(1'\\Q>84\\]O:<>]\\N7=6\\'*2<,''3.<R'Z1*9UZ]A)3O]]I('(]^J'''^^KI'*^^II,S^^I'4Z^^I'*M^]GI'U]]FG8H]]AM,O]'G'.*']''>L]V0)>'VM6+:'MK9)5'K'9(0''W5'+FW'D'(-''I'')'\\M'),\\^N'3R^^M1<X^]K-@[]]N40Y]\\K.(Z\\+0-('+Z]W]/W/-')5),'6+)9)]T[PP@@@@@@^'Y[Q?1'?]^P?<?0SW=/30^444444RRRRRRRR^Q\\^]QE'EQH]^]G1R2HHX\\XG')'H^++++++++)(\\(\\]^^^''\\)'Y(\\\\^^^''\\''X'YZ^^^''\\'(Z'[[^^^''\\()[(\\[^^^''[)(](]]^^^''[('](]]^^^''[''\\']]^^^''Z'(]']]^^^''Z()[(]]^^^''[J+'''''''*I''''/''''J]\\UQ'*'PW[\\\\TN'X'NWZ]TTROMHLPRSTSSONMNQQTT617-9,9-71617090907160.*'SLQ'*.002244331003/*'00/').35995138853J+'''''''*I''''/''''JAAAAAAAAAA^=MWXUH8LN.=>V]^]O6Y[T>DW]^]S>W[PDGT[]YND:8>G^PPPPPPPPPP\\U2''\\\\V6''\\\\V8''\\]X:'']]X='']]T9+)]^S63D^\\Q92B\\]G44I]^'/4P^^N56Q^)')/-)'''0.'''''/'\\'')/\\]''*G]])(.L]\\G2-H\\\\@,.N\\\\A))F\\E0''@EY*'/LY]''3V]\\''5V\\]'':W]]'';X]]''<V]^(+;U^]D2:N]\\B4;S\\]K45H]^P4'@^^Q65N^)-0*')'.1''''/''''^0)''^^F,''^\\L.((\\\\J.1G\\\\L--B\\[H))D[F')'0FYM1')Y0)T*GU8Z+\\','],\\7,G*W)/T'''''[S''''0''+')''''''0''/'.+'*'''0''*').*''''0'''''(','''0''['[',U'''1'']'\\\\V['''1''['^][]'''2'''''Z]''''1''['\\''R'''1TP'1:>:0'STTQM.1.RTTT\\['-233/)Q]]]^]''[^]\\JD*/110/,('NQVX'('MLJ'++*)-**++,,+(***(''''-/.-,,-.-,,-.-,--'''5/,/000.*267+/10/-575TP'1:>:0'STTQM.1.RTTT'('(*''0)'''\\47?R\\\\><;S\\\\7=8P\\',;3*''Q:/3'ZU8*1Z]Q2'B]](''H]]'''J]]*'9H]^T-4I^^Y0.H^^I',I^]G'+I]^C'+H^^L,'@^'*.'H'^P?='^\\R<3.\\1C--/1WJ'''WW-('0W'+('>'ZM,/?Z[V/4=[[W6<<[[[4C@[Y\\;*@YX]@.@XS]F3>SFZO98F,')/.,O\\Q])U),6',16*(./'/^W^[XAAAAAA^P[Y'1@PR]]=<?R=VS.20=^444444'*)'('''')0'\\S?74\\^S;=@^]P8=6]'*3=.''3.<P'Z1(8UZ]A'1O]]I''(]^J'''^^K:'*^^I4-U^^H//Y^]I+'J]]I)'H]]H*'E]^>'-L^'H'/*']';@O]Z-2<RZ).-)E)'''/H'X3'',X'='(+'[@/+N[[>40U[[<<7W[Z@C0ZZZB*;]ZXB.A]XU>3H]UG99NYG,/*'',Y]W]/W/-'(5','3+)7)]U\\NRAAAAAA^'WZQ?0'?]^O?<?.SW>/2.^444444AAAAAAAA^/:>:GLEL/817188S:8>;A:BJPI>^''''''''''['\\]^^^''[''Z'[\\^^^''\\''W'ZZ^^^''\\''Y'[Z^^^''\\''['\\[^^^''[''['\\[^^^''Z''[']\\^^^''Z''\\']]^^^''Z''['\\\\^^^''Z''\\'\\]^^^''[KE:''('':DJF>''.''>IK[ZYR')'VYZ[[WT'P'SY[[RRSTTHQSRQQTSUUTUTRSR303022203230322423313/-*('J'(*./134345520/3.)''/''*/36763037763KE:''('':DJF>''.''>IKBBBBBBBBBB^>OWXTG7KP,>@V]^\\M4Y[T@DX]^]N:W[PDHU[]ZNB;6=H^RRRRRRRRRR^V25'^]V6'']]W93E]^X<6J^^W=6K^^T:5M^]R85O]\\R72B\\]J64J]^'14P^^M66Q^)'+0-)'''1.''E''/'\\K,)/\\]N/)F]]O3.K]]Q4.K]\\@,/N\\\\C)+H\\H0''@HY('0NY^'53V^^''5V^^D28V^^I5:W^^L7=X^^O7;S^]O48N]\\B2:R\\]J55I]^O4'?^^Q66L^)-0+')'.0''''/''E'^/)-J^^G)/L^]L,1N]]L-4R]\\N..@\\[F*(B[F')'0FYM.')Y1.U.CT6'/'/,/'-'60E.V.1U'']']]^^^'';''^'^^^^^''<''^'^^^^^''<'']'^^^^^'';'']'^]^^^'';'']']]^^^'';'']']]^^^'';''^'^^^^^'';''^'^^^^^'';''\\']]^^^'';TTVVVUVVUUUTUWUTUWWUT]^^^^^^^^^^]^^^^^^]]]QRUYYZZWTPORVZY[ZWSSQ/.-4*=*8.-.--7+9+6--/013554654302577877110=??==;=>>>=>@@><=?A>=TTVVVUVVUUUTUWUTUWWUT'''(*''1)'''\\48?Q\\\\@<;P\\[8=8M['*<4+''P</3'ZV9+0Z]Q1)B]]('(I]]'''I]]*'IK]^T,IH^^Y2'I^^M*'I^]T)JJ]]I9HI]^N+L?^')0'H']L@'']T'>(0TK':*7KJ'5(9J''1(9'WF,(4W',('D'')''I'],)'L]^R5'M^^X<0M^^[B-L^]V03M]\\Y('M\\,'(,0,M\\Q\\)T)+:',57+(//'/^V]ZYAAAAAA^R[W'3?RR]]><?R>WS031>^444444'*)'('''')1'\\Q>73\\]Q;;?]\\O7=9\\'*3=+''3.<Q'Z1+9UZ]C)2P]]I('(]^K'''^^JI'*^^JJ-T^^J'3X^^I'(M^]II'R]]GG8H]]?M,L]'I'/*']''@M]V0(>'VM6*:'MK9)5'K'9(1''V5'+GV'E''-''H'')'\\L'),\\^M'4R^^N1<Y^]M.@Z]]M31Y]\\K,(Y\\+0,('+[^Z]/X/-'+5','6+)9)]S\\NQBBBBBB^'XZP?1'?]^P?<?/SX>03/^444444QQQQQQQQ^P\\^[OC'CPH]^]G1R2HHY[XH')'H^,,,,,,,,))[(\\]^^^''\\('Z(\\\\^^^''\\''X'ZZ^^^''\\'(Y'YY^^^''\\))[(\\[^^^''[)(](]]^^^''[('\\(]]^^^''[''\\']]^^^''Z'(\\']]^^^''[()](]]^^^''\\J+'''('''*I''''/''''J]\\UP'*'RUZ\\\\WN'X'NU\\]TSQOLGKPPTTSSPMMMNQST616-9+8+7.607/91807060-)'OKR)+.002323421003.)'///').33:84057863J+'''('''*I''''/''''JAAAAAAAAAA^<NVXSH6NP-<>V]^\\O7Y[T>AV^^]S;W[PAGS\\\\YOD;7=G^RRRRRRRRRR\\V3''\\\\W5''\\\\W9''\\]W<'']]W>'']]S;+(]]P82D]\\P;2A\\]K44I]^'24O^^M55P^)'*0-)'''1.'''''/'\\'')0\\]('*F]])).M]\\H2.L\\\\@,0N\\\\D(*F\\F1''>FY('0LY\\''3V\\\\''6W\\]''8X]]'':X]]''>X]])+8S]\\F29P\\\\B29R\\]J44I]^O4'A^^P67L^)-0)')'/0''''0''''^0)''^]F)'']\\J,((\\\\H-0G\\\\N.-C\\[G*(E[E'-'1EYM1'(Y0)W*HX7[+\\','],\\7+G*V)0T'''''[S''''0''+')''''''0''/'/,'*'''0''*'*.*''''0'''''(','''0''['[',U'''1'']'\\\\V['''2''\\'^^[]'''2'''''[]''''2''\\']''S'''1TQ'0:>:0'RTTQL-2/QSTT\\\\'-232.)O]]]]]''[^^\\JE*/121.,)'NTWX'('MLJ'++*).),++,++(*,**''''-//-,--.-,,---,--'''5.,/000.*267+/100-565TQ'0:>:0'RTTQL-2/QSTT'('(*''1('''\\48>R\\\\@<;R\\\\9=8P\\'+=3+''Q<.3'ZV8(1Z\\O2(@\\](''H]]'''J]]*':K]^T-4I^^X0/H^]L'(I]]H'(I]]C'*H]^M-'=^'*/'G'^Q@;'^ZT=4.Z2@..12WJ'''WW,('1W'+('='ZN,/>Z[V04=[[W6<;[[[3C@[Y\\;*AYX]A.@XT]G3=TFYO8:F,')..,N]R])U)+6',26*',/'/^V]ZYBBBBBB^Q[Y'2>QR]]><?R=XT.40=^444444'*('('''')1'\\S>74\\]R;;>]\\P8=7\\'*3>,''3.<P'Z1)9VZ]B(3P]]I'')]^K'''^^K:'*^^J4,S^^I.0X^^I+'J^]J)'H]]F*(E]^A'-N^'I'/)']';@P]Z-2<SZ)/-(G)'''.K'X3''-X'>'(+'[?/,M[[=40V[[<<7W[Z@C0[ZZB*:\\ZXA.A\\XS=3H]SG;8NXG,/+'',Y^X]/X/*'(5','2+)7)]W\\NSAAAAAA^'X[P>1'?]^P?<?/TW=04/^444444AAAAAAAA^/:>:GMFL/817178S:8?;A;AIQI?^''''''''''Z'\\]^^^''\\''X'[\\^^^''\\''X'ZZ^^^''\\''Y'ZZ^^^''\\''['[Z^^^''[''['\\[^^^''[''['[\\^^^''Z''\\'\\\\^^^''Z''\\'\\\\^^^''Z''['\\\\^^^''[KC;''('':EJE>'',''>IK[ZXT')'SYZ[[XT'R'TX[[RSUUSGSTTSQSQTUTUTRRR313/21323/3/3335353/3/-*('H)(,-/124455420/3/)''/''*/36863045753KC;''('':EJE>'',''>IKAAAAAAAAAA^<NVXSG5JP.<BV]^[M4Z[TBEX^^\\N9X[PEEU[]ZQC:7>E^QQQQQQQQQQ^V34'^]V5'']]V92C]^W;6I^^X>6L^^S=5N^]Q95O]\\Q:2A\\]I53K]^'24P^^M76Q^)'+0-)'''1/''D''/'\\I-)0\\]L0)F]]N2.L]]R3.H]\\@,/N\\\\D(*H\\F0''?FZ)'1LZ^'63V^^''6W^^C29W^^J6;Y^^K5=X^^N7:U^]O58O]]A28T]]J43I]^O4'@^^Q64J^)-1+')'.2''''/''C'^/)+L^^D)/L^]L-1N]]I,4Q]\\N/-A\\\\I))C\\H'*'0HYM2')Y1.T.ET7'/'/-/'-'60D.U.1U''\\']]^^^'';'']']]^^^'';'']'^^^^^'';'']'^]^^^'';'']'^]^^^'';'']']]^^^'';'']']]^^^'';''^'^^^^^''<''^'^^^^^'';''\\'^^^^^'';TUUUUUVVVUUUVVUTUWUUT]^^^^^^^^^^]^^^^^^^^]QRTYZ[YWWROOTWZZZWTTQ/-,8*;*7--.--5*=*8-,/013655664202568866110=>>==;=>>>=@@@><??@>=TUUUUUVVVUUUVVUTUWUUT'('(*''0('''[48?P[\\A<;O\\\\6<6N\\'-=2*''P=.3']U<)1]]P2(A]](')I]]'''J]]*'JI]^T,IH^^Y4'G^^N)'J^]R'IJ]]G6IH]^M)L=^'*.'H']M?'']U'?(1UK';*7KI'5(:I''1(9'WG,'4W',('C''(''I'],)'L]^R6'N^^X<0N^^ZA-M^]X02M]\\Z('L\\+'(-0+P\\Q])T)+:',57+',/'/^W]ZY@@@@@@^Q[Y'1@QR]]><?R=WS/30=^444444'*('('''')1'[R>75[]P:;@]]O7=9]'*3=-''3/=Q']1+:U]]A)4P]]J(')]^J'''^^KI'*^^II,S^^H'2Y^^H'*M^^KH'S^^FF8I^]?M,P]'H'/)'\\''@K\\V0(>'VM6*;'MK9*5'K'9(.''V5'+HV'D'',''I'')'\\L')-\\^M'4S^^N1;X^^M.@[^]M41W]]K-(Y]+0-)'+Z^X]/X/+'*5(,'5+)9)\\U\\PQ@@@@@@^'W[Q?2'?]^P?<?/TY=03/^444444QQQQQQQQ^P]^]ND'DPH]^]G1R2HIX[YH')'I^++++++++)(\\(\\]^^^''\\('Y([\\^^^''\\''X'ZZ^^^''\\')Z'ZZ^^^''\\()\\(\\\\^^^''[)(\\(]]^^^''[('](]]^^^''['']'^^^^^''Z'(\\']^^^^''[()](]]^^^''[J*'''(''',I''''.''''J]ZWR'*'NU]\\\\UO'Z'NUZ]TSQOMILPQRTTQPMLLOQTT617.9+8-716/719.9/7160-)(RMN(+.002332332003-)'0/0').34973447:63J*'''(''',I''''.''''JAAAAAAAAAA^<MVWSF8KO-<@T]^\\P8Z[U@AV^^]Q;XZQAGT\\]ZOD97>G^PPPPPPPPPP]V1'']\\V5''\\]W8'']]X;'']]X='']^T:,(^^Q92E^[R83A[]I43I]^'/4P^^L46P^*')0-*'''1.'''''/'\\''*/\\](')F]])),L]]H1.K]\\A,.M\\\\E((G\\E0''@EY''0KY\\''2V\\\\''6W\\\\''9W\\\\''=X\\]''<W]])+:S]]D38O]\\B29R\\]J43I]^P4'?^^Q64L^)-0)')'.1''''/''''[0*''[\\D)'(\\]L-()]]K.1G][L/-B[[F))E[F'('0FYK/'(Y0)W*JW8[+\\',']+\\7+G*T)0V'''''[S''''0''+'*''''''0''0'.+(*'''0''*'+/*''''0''''')','''0''['[',U'''1'']'^\\U\\'''2'']']][['''2'''''[[''''2''\\']''P'''1TP'1:>91'RTTPK,1/QSTT\\\\'.333/)Q]^^^]''[^^\\JE+/120/+('LRUX'('MLJ'*+**.)*++,+,)*+*)''''.//-,-..-,,--.,-.'''5.,//00.*267+.000-565TP'1:>91'RTTPK,1/QSTT'('(*''0(''']48>U]\\=<;R\\]8<7O]'*<3*''P=-3']W:'1]^R3'B^](''H]^'''J^]*':J]^S,4I^^X//G^]K'+H]]H'(J]]D'*H]^M*'=^'*/'I']P?;'][R=2.[/C-,0/VL'''VX,('/X'*('<'\\M,.?\\[V04=[[W6<<[[[3CA[Y\\;*BYX]A.@XT]H3=THZN99H,')..,N[Q\\)U)+6(,06)'*/'/^X]ZZAAAAAA^QZW'2@QR]]><?R<WT.30<^444444'*('('''')0'\\R>74\\[Q;<>[]O8=6]'+4=*''3/<P'[1*:U[^B(3Q^]J''(]]J''']^J:'*^^I3,U^^G./Y^^J*'I^]I('G]^G*'D^^?'+N^'H'.)'^';@P^Y.3=SY*/.)F*'''.I'X2'',X'>'(*'[?/-M[[>40V[[<<7V[ZAC0[ZZB*:\\ZW@.@\\WT>3H]TF:8MZF,/*'',Y]X]/X/*'(5(+'2,)6)\\V\\MS??????^'XZP?2'?]^P?<?0RX<030^444444@@@@@@@@^/:>:ILDK/818178S:8=;A:AJQH=^''''''''''['\\]^^^''\\''X'Z[^^^''\\''W'ZZ^^^'']''X'YY^^^''\\''['[[^^^''[''\\'\\[^^^''[''\\']\\^^^''Z'']']]^^^''Z''Z']]^^^''Z''\\'\\[^^^''[KD8''(''9EJI?''/('?GK[ZYR')'RX\\[[XS'Q'TW[[RRSRRFRTSQQQQRRRSTRRR313130213/33233523323/-*''I'(,-/124544430/3/)''0''*/36763/56863KD8''(''9EJI?''/('?GKBBBBBBBBBB^=MVWTG5LP,=BV]^[N5Z[UBCX^^\\O:XZRCIU\\\\ZOB97>I^OOOOOOOOOO^V24'^^W5''^]W82D]^X;5H^^W>6K^^S:7M^^Q95O^\\Q:4B\\\\J45K\\^'13P^^J66R^)'*0-)'''1.''D''/'\\H+)0\\]M.*G]^O2-M^^Q4-I^\\@,.L\\\\C'(F\\F0''AFY)'1LY^'52W^^''6W^^D29W^^H6=X^^L6<W^^O79T^^N68N^\\B2:Q\\]I43I]^P4'@^^P65L^)-/*')'.0''''/''B'^0)+K^^D*0L^^L.1N^^L.5Q^[L..A[[H))D[F'+'0FXL/'(X1.S.EV7'/'/-/'-'60G.S.1T'']']]^^^'';'']']^^^^'';'']']^^^^'';''^']]^^^'';'']'^^^^^'';''\\']]^^^'';''^'^^^^^'';''^'^^^^^''<''\\']^^^^'';''\\']]^^^'';TUVVUUUWWUUUUVUUVUTUT]^^^^^^^^^^^^^^^^^^^]QRSVZZZWTROPVWYYYVTSQ/--6*:+8-..--7*<+1--/013655754202468766210=>>=<<=>??=?AA>;??@>=TUVVUUUWWUUUUVUUVUTUT'('(*''1)'''\\47>P\\^?;;O^]6<6M]',<2+''P=.3'ZU:*1Z]Q2)B]](')G]]'''I]]*'JL]]T+II]^Y3'H^^L*'I^^T(HI^]H6IH]]M)L>]'*/'I']M@'']T'?(0TL';*7LJ'6):J''2(:'VG-'4V'-''D'')''I'],('L]^S6'L^^Y<0N^^[A-L^^W22K^]X('K]+'(,0+O\\Q\\)T)*:',57+',/'/^W^XZ@@@@@@^Q[X'2?QR]]><?R<WS/30<^444444'*('(''''*1'\\O=74\\]P:<<][M6=8['*3=*''3.=Q'[1,:V[]B*3O]]I('(]^J'''^^JI'*^^IH+S^^F'3X^^I')N^^GJ'R^]GG7H]]<M*N]'F'.)']''@L]U0)>'UN7*<'NL:)4'L':(/''W5',GW'C'(,''H''('\\M'),\\^N'4Q^^N0;X^]M-@Y]]L3/V]\\K,(X\\+1-('+Z^Y]/W/,')6(+(5,):)\\T\\MPAAAAAA^'VZQ@2'?]^P?<?1SX>131^444444PPPPPPPP^N\\]\\PC'BNH]^]G1R2HHZ[XI')'H^++++++++))[(\\]^^^''\\)'Y([[^^^''\\''X'YY^^^''\\'(Z'YZ^^^''\\))[(\\[^^^''\\)(](]]^^^''[('[(]]^^^''Z''[']\\^^^''Z'([']\\^^^''[()\\(]]^^^''[J*'''''''+I''''1''''J]ZTP'*'QV\\\\ZUN'X'NTZ]TSPOKGMOPQTTPPMKMNQST617.9+9,70627/9/817160-*(QJO'+.012233242003-*'/0/'*.35864347853J*'''''''+I''''1''''JAAAAAAAAAA^<NVXTG4LP.<=U]^\\P7Z[V=AU^^\\P<XZRAGSZ\\YNB;7?G^QQQQQQQQQQ]W2'']\\W5''\\\\W8''\\]W;'']]W<'(]^T;,)^]Q93E]]S93A]]H35H]^'24O^^J45O^)')0-)'''1/'''''/'\\'')0\\]('*F]]((.K]^E3-H^]@,/M]\\D'(G\\F0''?FY*'2LY]''2U]\\''6U\\]''9V]]'';W]]''=V]](+:S]^C37R^\\C2:S\\]I43H]^O4'?^^P66L^),/)')'.0''''/''''^0)''^^C+'(^^J-))^^K.1G^[L..A[[I()E[E','0EZK/'(Z0)W*FV8[+\\',']+\\6+G*T)0U'''''[S''''0''+')''''''0''0'/+'*'''0''*'*/*''''0''''')','''0''['[',U'''1'']'\\[U['''2''Z']][]'''2'''''Z]''''2''['Y''R'''1TP'0:>:1'QTURL-2/QSTT\\\\'-333/*N]]^^]''[^]\\JE*/110/+('MRWW'''NKJ'+++*-*-++,++)*+**''''./..,...-,---.--.'''5.,//0/.*167*.//0.575TP'0:>:1'QTURL-2/QSTT')')+''0)'''\\47?S\\]@;;S]]6>7Q]'-<3*''O;-3'ZT9(1Z]P3(@]]('(F]]'''H]]*':I]^S,4H^^X.0F^^J'*I^^G')J^^B()F^^L+'@^')0'I'^QA<'^[R=2.[1D,,01UI'''UW,''/W'*(';'ZO,.>Z[W04=[[X6<<[[[2CA[Y\\<*AYX\\C.@XS]G4<SGXO89G,')..,M\\Q\\)V),7(,16'(*/'/^W]Y[@@@@@@^Q[W'0>QR]]><?R=VS.30=^555555'+('''''')0'\\R>74\\^Q;=?^\\P7=7\\'*4=,''3.=P'[1+9U[]A)2O]]F''(]^K'''^^J9'*^^I3+S^^F/0X^]H+'I]]I*'H]]G*'D]^<',K^'G'/)'^';@P^Z-2>QZ)/-(F)'''.J'W3'',W'>'(+'[@/-N[[>40V[[><7V[ZBC0ZZZA*:\\ZXA.@\\XU?3G]UF;8MYF,/+'',Z^Z]/U/+'(5(+(1,)7)]U\\OUAAAAAA^'W[P>2'?]^P?<?/SV;03/^444444AAAAAAAA^0:>:HMEK0827178S:8>;A:AJPJ>^''''''''''['\\]^^^''\\''Y'Z\\^^^''\\''W'ZZ^^^''\\''X'ZZ^^^''\\''\\'\\[^^^''[''['\\[^^^''[''['\\[^^^''Z''\\'\\]^^^''Y''['\\]^^^''Z''\\'\\\\^^^''[KD:('''':FJH=''.''=GK[ZXS'*'SY\\[[WT'R'TW[[RRQQRITSSRQRRRTTTUSRR313/332.3/31342523313/,*((I')+-/123544430/3/)''0''*/36752246763KD:('''':FJH=''.''=GKAAAAAAAAAA^=MVXTG7LP-=AV^^[N5Z[VADX^^\\M9XZQDGUZ\\YMB:6>G^QQQQQQQQQQ^U34'^^U6''^]V91C]^X;6J^^W<7K^^R97N^^P85O^]S92A]]G35J]^'35N^^L46Q^)'*0-)'''0.''D''/'\\J,)/\\]L.*F]]M0.J]^Q5.J^]@./M]\\D'(G\\F0''@FZ)'0LZ^'42U^^''5U^^B28W^^J6;W^^K7<W^^M6;S^^O58O^\\C2:P\\]I55I]^O4'?^^Q65O^)-/*')'.0''''/''F'^/)+J^^F*/M^^L-3N^]J/4S][M0-A[[E()C[F'*'0F[L1'([1.T.ET6'/'/./'-'60E.T.1S'']']]^^^'';''^']^^^^'';'']'^^^^^'';'']'^^^^^'';'']'^^^^^'';'']']]^^^'';''\\'^^^^^'';'']'^]^^^'';'']']]^^^'';''\\'\\\\^^^'';TUVVUTUVVUUVUVUTTUUUT]^^^^^^^^^^^^^^^^^^^]QRVXZZZYSQORSVZ[[ZTRQ/--8+>+5-..--6+;*9-./023556754202367767510=>?=<<=>>?=?@@=<>??>=TUVVUTUVVUUVUVUTTUUUT''')*''1)'''[37?O[]?<:O]\\8=6N\\'-=2*''O<.3'ZU9+1Z]Q1)A]](')G]]'''I]]*'II]^S,II^^Y3'F^^K)'I^^T(II^]H7IH]]M,J@]'*.'J']MA'']T'>(0TL':*7LI'4):I''/(:'VG,'4V',('C''(''H'],)'K]^S6'L^^X<0M^^ZA-L^]X02L]\\Y('L\\+'(-0+L\\Q])S),:',57+(+/'/^U^ZX@@@@@@^QZW'2@QR]]><?R<WS.32<^444444'*('(''''(0'\\O>74\\^O:<@^\\N6>7\\'*3=,''3/=P'Z1,9TZ]C+1P]]I('(]^I'''^^II'*^^GI+R^^G'3Y^^I'+N^^II'T^]HG;H]]=M*L]'H(/*']''@L]V0)>'VM6*:'MM9(5'M'9(/''W4(-FW'C'',''H'')'\\L'),\\^N'4R^^N0;X^]K.?[]]L50W]\\K-(Y\\+0,('+Z^Y^/U/,')6(,(5+):)\\R\\OQAAAAAA^'XZQ@2'?]^P?<?/RW</4/^333333QQQQQQQQ^Q\\^\\OD'DQH]^]G1R2HGX[YG')'G^++++++++)([(\\]^^^''\\('Y(\\\\^^^''\\''X'ZZ^^^''\\'(Y'ZZ^^^''\\()\\(\\\\^^^''\\)(](]]^^^''[('\\(]\\^^^''Z'']']]^^^''Z'(\\']]^^^''[()\\(]]^^^''[J+'''(''',H''''-''''J]\\UQ'*'TX\\\\\\TL'X'LVZ]TSOPLIMOSSTRPOMMLOQTT617,9+9,70617/9/9/7160,+(TNR'+-012332323003-*'/0/'*.36985348753J+'''(''',H''''-''''JBBBBBBBBBB^<NWXTG7LP-<=T^^\\P6Y[U=AU^^]Q:XZQAFT[\\YNC;7=F^PPPPPPPPPP]T2'']\\V6''\\\\V9''\\]X;'']]W<'']]R:,(]^P83D^\\S:2A\\]G35J]^'05P^^N57Q^)')0-)'''0.'''''/'\\'')/\\]('+G]])(.K]]D1-H]]@-/M]\\A)(H\\F0''<F[('.L[]''2V]\\''7V\\]''9V]]'';X]]''>V]]),;R]^D39O^\\B27R\\]J44I]^O4'@^^O54L^)-0)')'.1''''/''''^0)''^^E*''^]L-()]\\K-0F\\\\M0-A\\[H))C[F'('0FZK/')Z0)W*GV9[,\\'+']+]6+F*T)/T'''''[S''''0''*'*''''''0''.'.+'*'''0''*'*.*''''0'''''(','''0''['[',U'''1'']'^]U['''1'']']][]'''1'''''[]''''2''['\\''R'''1TQ'09>:1'QTTQJ,2/PSTT\\\\'-243/)Q]]^^]''[^]\\JE*/110/,('MPVV'('NNJ'+++).*+,+,++)*,*)''''..---...-,-----..'''5.,.0/0.*168+.0/0-585TQ'09>:1'QTTQJ,2/PSTT''')*''1)'''\\47?S\\]?<;T]\\7=7P\\'+=3*''P>.3'ZV:*1Z]P2(B]]('(H]]'''H]]*':H]^T.4G^^X/.G^^J',G^^F'+I^^C()F^^M-'=^'*/'H'^P@<'^\\Q<2-\\1E-,01UL'''UW,('1W'+('<'ZO-.>Z[U04=[[W6<<[[[2C@[Y\\;*BYX]B.@XS^F4<SGYM89G,')..,M\\R])S),7(,16)(+/'/]W^XZAAAAAA^QZY'1>QO]]><?O<WS031<^444444'*('('''')1'\\S?74\\^T;<A^]O7=7]'+4<+''3/<P'Z1)9TZ]A)2O]]I'')]^I'''^^I8'*^^H3,T^^F/0Y^]H+'K]]H*'F]]H*'C]^?',L^'G'/*']';@P]Z.4=RZ)0-(E)'''/I'Y2''-Y'>'(+'[?.-M[[=40V[[><7V[ZAC0ZZZA*:[ZX@.A\\XU<3G]UF88NXF,/+(',Y^X^/V/+''6(,(2+)8)\\U\\OSAAAAAA^'YZQA2'?]^P?<?/TX<22/^444444AAAAAAAA^/:>:HKEL/717178S:7=;A:AKQJ=^''''''''''['\\]^^^''[''Y'[[^^^''\\''Y'ZZ^^^''\\''Y'[Y^^^''\\''\\'\\[^^^''[''\\'\\[^^^''[''['\\\\^^^''Z''\\'\\\\^^^''Y''\\']]^^^''Z''['\\\\^^^''[KD:''('':EJE>''-''=GK[[YR'*'TW[[ZYS'Q'TX[[RSSSRESSQRQQRTVTVSSRR303020213031322722313/-+*'I')+-/123354330/3.)''0''+.36654245663KD:''('':EJE>''-''=GKCCCCCCCCCC^>NVYTG5LN->BW^^[M5Y[VBEX^^\\N8W[REHU[\\YME88>H^PPPPPPPPPP^V34'^^V5''^]W72D]^X:5H^^W<5K^^T96N^^P74O^\\Q82B\\]H44I]^'24O^^L67O^)'+0.)'''1/''C'(0'\\I,)0\\]K.)H]]M1,L]]R5.K]\\?-0M\\\\C(*I\\F0''=FZ)'0LZ^'43U^^''6U^^D19V^^I5;V^^L7=W^^O6;S^^N49P^\\C29R\\]J44I]^O3'?^^P46K^)-0+')'.1''''/''E'^/)-K^^G*-L^]L-1M]]K-5Q]\\M/-A\\[H))C[F','0FZM2')Z1.T.DU6'0'///'-'71D.S.1S'']']]^^^'';'']'^^^^^'';''^'^^^^^'';''^'^^^^^'';''\\'^^^^^'';''\\']]^^^'';''^'^^^^^'';'']'^^^^^'';''\\'^]^^^'';''\\']\\^^^'';TUVWVUVWVVUUUWUTUVUTT]^^^^^^^^^^^^^^^^^^^]QPTY[ZZWTQORRV[[ZYWRQ/--8+;+5--.--5*>+8--/023548644202356986610=>?>:;<??>=@@@><<>@>=TUVWVUVWVVUUUWUTUVUTT'('(*''0)'''\\36>P\\\\@<:P\\[6=6O['-<3*''Q</3'ZU9+0Z]Q3*B]](')I]]'''I]]*'II]^S,IG^^Y2'H^^M('I^^S)JI^]G8HG]]N-N=]').)G']L?'']T'?(0TL';*7LK'6):K''1(9'VH+'4V',''A'')''H']-('L]^Q5'M^^Y;1M^^[?-K^]X13L]\\W('K\\+'(-0+N[R])T),:(,55*)./'/]X^XZ??????^R[Y'2ARR]]><?R>VR031>^444444'*('('''')1'\\R?84\\]Q:;A]\\N7=8\\'*3=,''3.<P'Z1*9UZ]B)0O]]K(')]^K'''^^II'*^^HK-S^^G'2Z^^H'+M^]II'S]]GG:H]]@M+N]'H(/*']''@K]V0)?'VL7*:'LM:)6'M':)1''W5(-EW'D''-''H'')'\\L'(,\\^M'4R^^N0<Y^]M-@Z]]L42V]\\K-(Y\\+0-('+Y]X^/U/-'*7),(4,)9)\\S\\QQAAAAAA^'W[R?2'?]^P?<?.RW<03.^444444RRRRRRRR^P\\^ZNE'DPH]^]G1R2HGX\\WH'*'G^,,,,,,,,)(\\(\\]^^^''\\)'Z(\\\\^^^''\\''Y'[[^^^''['(Z'ZZ^^^''\\()\\(\\[^^^''\\)(\\(]]^^^''[('](^]^^^''[''\\'\\\\^^^''Z'(]']]^^^''[()\\(]]^^^''[J+'''''''+I''''+''''J][VP'*'OV\\\\[TO'Z'LU[]TTPNMGNMPSTROQMLNOPST607.9+8+71617/9/917260.*)QKP(*.021122323103.*'///').35:63137853J+'''''''+I''''+''''JAAAAAAAAAA^<NWXTH4KP.<=T]^\\O7Y[T=BU^^\\P;W[RBFS[\\ZPB:6=F^OOOOOOOOOO\\V2''\\\\W6''\\\\V:''\\]W<'']]V<'']]Q9,(]^Q92C^\\P92B\\]H44J]^'24N^^M76O^)')0-)'''1.'''''/'\\('(/\\](')E]])),M]\\G2.I\\\\@.1M\\\\E)*H\\F1''@FZ)'1NZ]''1U]\\''4V\\]''7V]]'';W]]''<W]])+9R]^D49N^\\C2:Q\\]J45H]^O4'?^^Q65M^)./)')'/0''''0''''^/)''^^E)'(^]L.))]\\K/2G\\\\M--@\\[H*)C[F')'1FZN0')Z0)W*GT8[+\\'+']+]9+G*V)/T'''''[S''''1''+')''''''0''0'/+'*'''0''*'*.*''''0''''')','''0''['[',U'''1''^'^\\U['''1''\\']][]'''1'''''[]''''1''['[''R'''1TQ'0:>:1'QTTOI-1/QSUT\\\\',232/)R]]]^]''[^]\\JD*/110.,('MPUU'('OMJ'+++)-)+++,+,)***)''''-.--,-..-,---.--.'''5.,.0/0/+368+000/-575TQ'0:>:1'QTTOI-1/QSUT'('(*''1)'''\\57=S\\\\@;;T\\\\8=8Q\\'+<4*''Q;.3'ZU8*0Z]Q4)B]](''I]]'''H]]*':H]^T,4H^^Y/0F^^J'+I^]H'*I]^C'+H^^N.'>^')/'H'^N@<'^\\R<3-\\1B--/1UH'''UW,('/W'+('<'ZO,.?Z[V04=[[W7<<[[Z3C@[Y\\<)AYX\\?.?XS]G5=SGYN9:G,')..,N\\S])S)-5(,14('*/'/]W^YZ@@@@@@^Q[Y'0@QR]]><?R;WT.30;^444444'*('('''')1'\\R@74\\^R;<>^]O8<7]'*3<,''3.<P'Z1*8UZ]B'3P]]I'')]^I'''^^J8'*^^I2-T^^F/1X^]H)'K]]J('G]]G+(D]^?'-M^'G'/*']'<?P]Z/3=RZ)0,(G)'''0H'Y6((,Y';'(+'[?/,L[[?51U[[<<7V[ZAC0ZZZA*;[ZXA/@\\XU>4F\\UF;9NYF,/+'',Y]X^/W/+')5),(1+)7)\\U\\PTAAAAAA^'Y[R?1'?]^P?<?.TW</3.^444444AAAAAAAA^/:>:GKDL/817178S:8>;A:AJQL>^''''''''''\\'\\]^^^''[''Y'Z\\^^^''\\''W'Z[^^^''\\''Z'ZZ^^^''\\''['\\\\^^^''\\''\\'\\[^^^''[''[']]^^^''[''\\']]^^^''[''Z'\\]^^^''[''['\\\\^^^''[KF9''(''9EJH?''/''?HK[[YS'*'RW[[ZYQ'P'SX[[RSRTSLRUQRQQTTTUTTUQR303020303030342534323/,+''J'(+-/123445531/3/*''/''*.37552136653KF9''(''9EJH?''/''?HKBBBBBBBBBB^>MWXTG7KN->BW]^\\M4Y[VBEX^^\\N:X[QEFT[\\YMA:6=F^OOOOOOOOOO^U15'^]U4'']]V81E]^W:5K^^X<7L^^R86N^^P65N^\\R:3A\\]I44J]^'23N^^M76O^)'+0-)'''2.''C''/'\\I,*0\\]I.*F]]L2.K]]R3,L]\\A.0L\\\\B'*H\\F0''@FZ('0JZ^'52U^^''6V^^D38W^^I6<W^^L7<W^^N7:R^^O48N^\\B3:R\\]H43F]^O4'@^^O64N^)-0+')'.0''''/''D'^/*+I^^G)-L^]K-0P]]J.5P]\\M0,@\\[H('D[E'+'0EZM1'(Z1.T.EU7'0'/./','70F.T.1T'']']]^^^'';'']'^^^^^'';''^'^^^^^''<''^'^^^^^'';'']'^^^^^''<''\\']]^^^'';'']']^^^^'';''^'^^^^^'';''\\'^]^^^'';''\\']\\^^^'';TUVWUUVVVUUTVVUUTVUUT]^^^^^^^^^^^]^^^^^^]]QPTYZ\\ZWSQORSWZ[ZWVSQ/.-2+;*5,-.--7+;*7--/024665554101366657520=>==<:=>??=???><=@?>=TUVWUUVVVUUTVVUUTVUUT'''(+''1)'''\\47?R\\\\>;;P\\[7<8O['-=4*''O>/3'ZU7+1Z]N1*B]])'(H]]'''I]]*'JI]^S-JH^^Y2'H^^L)'H^^T(KJ^]F9GH]]M+K?]'),'H']K>'']T'=)0TL'9+7LJ'4*9J''/):'WF+)5W',('C''(''I'],)'M]^R5'M^^Y=1N^^[@/L^]W25K]\\X('J\\,'),0,N[Q])S)-9',65*)+/'/]W^[Z@@@@@@^QZY'2@QR]]><?R<WT/40<^444444'*('(''''(0'\\P?74\\]P:<>]\\O6=7\\'*4;+''3/;O'Z1+:UZ]B+2O]]H(')]^I'''^^JJ'*^^IJ-R^^I'3Y^^I')L^]HH'S]]HG9H]]>M,L]'H'/)']''@K]V0)='VM7+:'MM9*5'M'9).''W4(*EW'C'(,''I'')'\\M')-\\^O'4R^^M1;X^]K.BZ]]L20X]\\L-(W\\+0,('+Y]X^/W/-',6),(5+):)\\T\\PQCCCCCC^'X[Q?1'?]^P?<?.RV=13.^444444QQQQQQQQ^P]^^PE'DPH]^]G1R2HGX[YH')'G^++++++++7^Y7[7(^ZR^((]'P]()H]7Z)),]?>))Q^AL))]^F+))T^L))),^VE))S^XK))^^YO))Q^[S)),^\\V))V^\\X))^^]Y))S^][)),^^\\))K^^]))]^^\\))T^][)),][X))RWVR)(06LH((''0:('''*''+PM4(+'FS('''C[7'''F]C)''F^M2''F^R7''H^Y=''G^[B''H^\\C''H^]D''H^]E''I^^F''I^^G''I^^G''I^^G''I^^G''H^^G''GYYF''1<KB''-7:,'1)'3(19Z20*90[/((0MZ,,'MS[601SY[;:@Y[[::E[][99P]^[9>U^^\\:=W^^\\:=Y^^\\;<[^^\\:>[^^[9=\\^^[:>]^^[;>]^^\\<>]^]\\<>\\]XZ;=ZX7<3:S7<2-+3<1''5+1999999999^NXZYV,*+-NX^^^]L('(XU]^]ZI--'U^PPPPPPPPP=========^NZ[[W0>@:NY^^^]O893YU\\]\\ZL34:U^LLLLLLLLLFFFFFFFFF^S[]\\Y-=@7SY^^^]P<?4YT[\\\\ZK<@5T^IIIIIIIIISSSSSSSSS^Y]]]\\O<@?Y[^^^]R:=3[QZ\\\\W/=@9Q^@@@@@@@@@YYYYYYYYY^[^^^]V8:L[[^^^]R>B5[HVXWS3@A;H^:::::::::[[[[[[[[[^\\^^^^X1>O\\[^]^]R=C4[?QRSM6AB=?^@@@@@@@@@\\\\\\\\\\\\\\\\\\^]^^^^[HFT]Z^]^]S<B2Z7MLH/7AB=7^CCCCCCCCC]]]]]]]]]^^^^^^\\SOW^Y\\\\\\\\U;AAY5ED229@B=5^CCCCCCCCC^^^^^^^^^^^^^^^]XW\\^Z\\YZ\\V8>HZ767859@C=7^DDDDDDDDD^^^^^^^^^^^^]^^]ZY\\^YZTX\\W48NY7:>=78@C=7^CCCCCCCCC^^^^^^^^^^^^]^^][[]^YWRT[X1>QY7;A>78@C=7^BBBBBBBBB^^^^^^^^^^^^]^^][[]^YVLSZY/BQY8=B@88@C<8^BBBBBBBBB^^^^^^^^^^^]\\]^^]]]^YUIOZZIHSY8=C@88?B=8^BBBBBBBBB^^^^^^^^^^^]\\]^^\\]]^XQC.ZYQNVX8=D@87>@;8^BBBBBBBBBZZZZZZZZZ^Y[YZ\\UKHPYKL93P;435K(=C@6,230(^:::::::::NNNNNNNNN^B7;9:HTWOB,(0-.'=D',*296+'')'*^---------7^Y7[7(^ZR]((^'P^()F\\7Z)),]??))Q^BL))]^F.))T^K))),^VE))U^XJ))\\^ZO))Q^[S)),^\\V))V^]X))\\^]Y))S^][)),^^\\))L^^]))\\^^\\))R^][)),][X))QVVR)(06MG((''/8('''*''+PN3'+'FS''''CZ8'''F]D)''F^N2''F^R7''F^Y<''G^[?''G^\\B''G^]C''G^]F''G^^E''H^^G''H^^F''H^^F''H^^F''H^]F''HYYE''1;KB''-8:,'1)'2(19[20*90[/('0MZ++'MS[501SY[;:>Y[[:9D[][99Q]^[:>U^^[;?X^^[;=Z^^\\9>[^^]9=[^^]<=\\^^\\<>\\^^\\<=\\^^\\<=\\^]];>\\]XZ;=YX7;2=Q7<2-+3<1''5+1888888888^MXZZV-*+-MX^^^]L('(XV]^^ZJ--'V^PPPPPPPPP>>>>>>>>>^OY[[W0>A9OY^^^]O893YV\\\\]ZM34;V^MMMMMMMMMEEEEEEEEE^S[]\\Y->A7SY^^^]P<?4YT[\\\\ZL=@5T^LLLLLLLLLQQQQQQQQQ^W]^]]Q;?AW[^^^]R:=3[PZ\\[Y/=@8P^BBBBBBBBBWWWWWWWWW^Z^^^]V7:JZ[^^^]R>B5[JVXXT3?B;J^:::::::::ZZZZZZZZZ^[^^^^Y2>P[[^]^]R=C4[@QSRM6@C=@^?????????\\\\\\\\\\\\\\\\\\^\\^^^^ZGIT\\Z^]^]S<B2Z9KLG.7@B=9^CCCCCCCCC]]]]]]]]]^]^^^^]UNW]Y\\\\\\\\U;AAY6CD127@C=6^CCCCCCCCC]]]]]]]]]^^^^^^]XV[^Z\\YZ\\V8>HZ757957@C=7^DDDDDDDDD^^^^^^^^^^^^^^^^ZX\\^YZTX\\W48NY8:>=67@C=8^CCCCCCCCC^^^^^^^^^^^]]]^^]Z\\^YWRT[X1>QY8<A?77@C=8^BBBBBBBBB^^^^^^^^^^^]]]^^]Z]^YVLSZY/BQY8<A?77@C=8^BBBBBBBBB^^^^^^^^^^^]\\]^^]\\]^YUIOZZIHSY8=C@77@B=8^BBBBBBBBB^^^^^^^^^^^]Z\\^^]\\]^XQC.ZYQNVX7=C@77>@<7^BBBBBBBBBZZZZZZZZZ^Z[XZ]VKHPZKL93P;435K(<C?6,230(^;;;;;;;;;NNNNNNNNN^A::;:ITWOA,(0-.'=D',*285+'')'*^.........6^Y7[6(^ZR^((^'P^()F\\6Z)),]?>))P^BM))]^F.))T^N))),^VF)*S^XJ**]^YO*)Q^[S)),^\\V))S^]X))\\^]Y))S^][)),^^\\))L^^]))[^^\\))S^][)),][X))RVVR)(06NH((''09('''+''*PN3(*'HS''''BZ8'''H]C)''H^N2''F^R8''G^Y>''H^[A''H^\\C''I^]C''H^]E''I^^F''I^^E''I^^E''H^^H''H^^H''I^]E''GYYE''1=K@''-8:,'0)'2(0:\\20):1[.''1NY++'NU[501UZ[:9@Z[[:9C[]\\9:O]^\\;=U^^\\;>W^^\\:>Z^^\\:=[^^\\;>\\^^\\;=]^^\\;=]^^[=<]^^[=<]^][;>\\]XY:=ZX6:2;R6;2-+3;1''5+1:::::::::^NWZZU,*+-NX^^^]L('(XV\\^^ZJ--'V^PPPPPPPPP=========^PXZZV1?@9PY^^^]O893YV\\]\\YL34=V^MMMMMMMMMFFFFFFFFF^R\\\\\\X.=@7RY^^^]P<?4YT[]\\YK<@5T^IIIIIIIIIRRRRRRRRR^X]]^[O<@@X[^^^]R:=3[R[\\\\X/=@9R^AAAAAAAAAWWWWWWWWW^Z]^^]V7<KZ[^^^]R>B5[HVXYT3?B;H^:::::::::ZZZZZZZZZ^[^^^]X2=P[[^]^]R=C4[APSRN6@B=A^@@@@@@@@@[[[[[[[[[^\\^^^][HFU\\Z^]^]S<B2Z8LMG.7@B<8^CCCCCCCCC]]]]]]]]]^]^^^^\\TNX]Y\\\\\\\\U;AAY5ED117@C<5^CCCCCCCCC]]]]]]]]]^^^]^^]XU[^Z\\YZ\\V8>HZ767857@C=7^DDDDDDDDD]]]]]]]]]^^^]]^^ZY\\^YZTX\\W48NY9:>=68@C=9^DDDDDDDDD^^^^^^^^^^^]]]^^\\Z]^YWRT[X1>QY9<@?77@D=9^CCCCCCCCC^^^^^^^^^^^^]\\^^][]^YVLSZY/BQY9<B?77@C=9^BBBBBBBBB^^^^^^^^^^^][\\]^]]]^YUIOZZIHSY8<B?87@C=8^BBBBBBBBB^^^^^^^^^^^\\[\\]]]\\]^XQC.ZYQNVX8=CA87?A;8^CCCCCCCCCYYYYYYYYY^Y\\Y[[TLHPYKL93P;435K(<C@6,230(^;;;;;;;;;NNNNNNNNN^B7;:;JUWOB,(0-.'=D',+275,'')'+^---------7^Y8[7(^ZR^((\\'P^()H\\6[))+]?>))Q^BL))]^F-))U^M))),^VF))T^XJ))\\^YO))Q^[S)),^\\V))V^]X))]^]Y))Q^][)),^^\\))K^^]))\\^^\\))Q^][)),][X))RVWR)(06MH((''09(''')''+RM3(+'FR''''DY9'''F]B)''H^N3''G^R9''H^Y=''I^[A''J^\\B''G^]E''H^]F''H^^F''F^^G''F^^G''G^^I''G^^I''H^^H''GYZD''1;K@''-89,'1)'3(19Z11)90Z.''0MZ++'MS\\500SY\\:9?Y[[:9D[]\\9;O]^];>T^^[:>V^^[;>X^^[;>Y^^\\:>Z^^\\<>[^^\\;>\\^^[;=\\^^[:=\\^][;=\\]XZ:<ZX791;R7<3-+3<1''5+1999999999^MXYYU,*+,MX^^^]L('(XU\\]][J--'U^PPPPPPPPP=========^NXZZW1>A:NY^^^]O893YU\\\\]ZN34;U^KKKKKKKKKFFFFFFFFF^TZ\\[Y.>A6TY^^^]P<?4YT\\\\\\ZK=?5T^JJJJJJJJJRRRRRRRRR^W\\]]\\P=@?W[^^^]R:=3[RZ\\\\Y0>@9R^AAAAAAAAAWWWWWWWWW^Z^]^]U7;JZ[^^^]R>B5[IWXXS3?A;I^999999999[[[[[[[[[^\\^^^^X3<P\\[^]^]R=C4[?QTSN6@B=?^@@@@@@@@@\\\\\\\\\\\\\\\\\\^\\^^^^[FFS\\Z^]^]S<B2Z;JLH.7?B=;^CCCCCCCCC]]]]]]]]]^]^^^^\\UOW]Y\\\\\\\\U;AAY5DD127@B=5^CCCCCCCCC^^^^^^^^^^]^^^^]XW[]Z\\YZ\\V8>HZ767948@C=7^CCCCCCCCC^^^^^^^^^^^^^^^^[X\\^YZTX\\W48NY7:><68@C=7^CCCCCCCCC^^^^^^^^^^^^]^^^\\[]^YWRT[X1>QY8;A>78@C=8^BBBBBBBBB^^^^^^^^^^^^]^^^\\[]^YVLSZY/BQY8<B?78@C=8^CCCCCCCCC^^^^^^^^^^^^\\]^^]]]^YUIOZZIHSY8=C@78@C=8^BBBBBBBBB^^^^^^^^^^^^\\\\^^]]]^XQC.ZYQNVX8=C@87>@<8^CCCCCCCCCZZZZZZZZZ^Z[ZZ[UJFQZKL93P;435K(<CA6,230(^;;;;;;;;;OOOOOOOOO^C7:;:ITWOC,(0-.'=D',*286,'')'*^/////////7^Y8[7(^ZR^((\\'P^()I]6[)),]?>))P^BL))^^F-))T^M)))+^VF))U^WJ))\\^YO))R^[S)),^\\V))T^]X))]^]Y))Q^][)),^^\\))I^^]))\\^^\\))R^][)),]\\X))PVWR)(06MH((''/9('''+''+RM3(+'HR''''CY8'''H]B)''F^N3''I^S9''G^Y>''H^[@''H^\\B''F^]D''H^]E''I^^E''I^^E''H^^F''H^^H''I^^H''I^]G''GZZF''.;KB''-9:-'1)'2(19Y11*90Z.''0MY++'MS[500SY\\99?Y[[:9D[]\\:;P]^\\:=T^^\\;=V^^];=X^^\\<=Z^^\\:?Z^^[:>[^^[:>\\^^[:=\\^^[;=\\^]\\:>[]XZ;=YX792<R7<2-+3<1''6+1888888888^NXZYT,*+-NX^^^]L('(XU\\^]ZJ--'U^QQQQQQQQQ?????????^OX[ZV1>A9OY^^^]O893YT[]\\ZL24;T^NNNNNNNNNEEEEEEEEE^Q[]\\Y.>A8QY^^^]P<?4YT[]\\ZJ<?5T^IIIIIIIIIQQQQQQQQQ^X]^][O<?@X[^^^]R:=3[QZ][X0=?9Q^AAAAAAAAAWWWWWWWWW^[]^]\\T8;J[[^^^]R>B5[JUXXR4?B:J^:::::::::ZZZZZZZZZ^\\^^]]X2;O\\[^]^]R=C4[CQTSM7@B<C^@@@@@@@@@\\\\\\\\\\\\\\\\\\^]^^^^ZGFV]Z^]^]S<B2Z:KMJ/7@B<:^BBBBBBBBB]]]]]]]]]^]^^^^[SOY]Y\\\\\\\\U;AAY5DE228@B<5^CCCCCCCCC]]]]]]]]]^^^^^^]WU[^Z\\YZ\\V8>HZ757958AC<7^CCCCCCCCC^^^^^^^^^^^^^^^]ZY\\^YZTX\\W48NY7:>=78@C<7^BBBBBBBBB^^^^^^^^^^^^]]^][Z]^YWRT[X1>QY7;@?78@C=7^BBBBBBBBB^^^^^^^^^^^]]]^]][]^YVLSZY/BQY7<A@78@C<7^BBBBBBBBB^^^^^^^^^^^]]\\^^]\\^^YUIOZZIHSY8<C@77@C<8^BBBBBBBBB^^^^^^^^^^^][\\^^]\\]^XQC.ZYQNVX8=C@87>A;8^BBBBBBBBBZZZZZZZZZ^Y[Y[[TKHPYKL93P;435K(<C@6,230(^<<<<<<<<<OOOOOOOOO^B9;;;ITWOB,(0-.'=D',)276+'')')^.........7^Y8[7(^[R^((]'P]()E^6[)),^?>))R^AL))^^E-))U^L))),^TF))T^XJ))\\^YO))P^[S)),^\\V))V^[X))]^]Z))S^][)),^^\\))I^^]))[^^\\))R^][)),]\\X))QWVR)(06NH(('(08('''+''+QM2(+'GR''''E[8'''G]C)''G^M3''F^S8''H^X=''I^[?''H^\\C''G^]E''F^]E''H^^F''F^^F''G^^F''G^^H''G^^H''I^]F''GYZD''0:KA''-89,'1)'2(19Y11*90\\/''0M[++'MS\\601SY[:9?Y[[98E[]\\:9O]^[9=T^^];=W^^\\;>Y^^\\;>Z^^\\;?[^^];?\\^^]<=\\^^\\<=\\^^\\<<\\^]\\<=[]XY;=YX7:3;R7<3.+2<1''6*1999999999^MWXYU,*++MX^^^]L('(XV]^^[J.-'V^QQQQQQQQQ=========^NXZZW1>A:NY^^^]O893YU\\\\\\ZM34;U^MMMMMMMMMFFFFFFFFF^RZ\\]Y->A8RY^^^]P<?4YT[\\\\ZJ<?5T^JJJJJJJJJQQQQQQQQQ^Y\\]][P<@@Y[^^^]R:=3[QZ\\ZX0>@9Q^CCCCCCCCCWWWWWWWWW^[]^^\\U8<I[[^^^]R>B5[JWXYS3?A:J^:::::::::ZZZZZZZZZ^\\^^^^X2<O\\[^]^]R=C4[@QQQN7@B=@^@@@@@@@@@[[[[[[[[[^]^^^^YHGS]Z^]^]S<B2Z7LKH/7@B<7^BBBBBBBBB]]]]]]]]]^^^^^^\\RMW^Y\\\\\\\\U;AAY5DE318@B<5^CCCCCCCCC]]]]]]]]]^^^^^^\\XU[^Z\\YZ\\V8>HZ758957@C<7^DDDDDDDDD]]]]]]]]]^^^]]^]ZX\\^YZTX\\W48NY7:?=67@B<7^CCCCCCCCC^^^^^^^^^^^^]]^^[Z]^YWRT[X1>QY7;@?78@C<7^BBBBBBBBB^^^^^^^^^^^]\\]^]\\\\]^YVLSZY/BQY7<B?78@C<7^BBBBBBBBB^^^^^^^^^^^]\\\\^^]\\]^YUIOZZIHSY7<B@77@C=7^BBBBBBBBB^^^^^^^^^^^][\\^]]\\]^XQC.ZYQNVX7=CA87>@;7^BBBBBBBBBYYYYYYYYY^Y\\YZ\\WJHPYKL93P;435K(<C@6,230(^;;;;;;;;;OOOOOOOOO^C7:::IUWOC,(0-.'=D',*275,'')'*^---------7^Y7[7(^ZR^((]'P]()F]7[)),]?>))R^AL))^^F-))T^M)))+^UF))U^WK))\\^XO))P^ZS)),^[V))T^]X))\\^]Y))Q^][)),^^\\))M^^]))]^^\\))T^][)),][X))QVVR)(06MH((''09('''*''+PM2(+'GQ''''C[7'''G]D)''F^L3''F^S7''I^X=''I^[B''F^\\B''I^]D''F^]D''H^^F''G^^F''G^^F''F^^G''F^^H''H^^F''HYYF''0:KC''-8:-'1)'2(19Z20*90\\-''0M[++'MS\\6/1SY[::?Y[[:9E[]\\8;O]^[:=U^^[9>X^^\\:>Y^^\\;>Z^^\\:=[^^\\;>[^^\\;=\\^^\\;=\\^^\\<=\\^]\\:>[]XZ:?ZX7<2=R7<2-+2<1''5+1888888888^MXYYU,*+,MY^^^]L('(YT\\]]ZH--'T^OOOOOOOOO=========^NYZ[W2>A:NY^^^]O893YT\\\\\\YJ34<T^KKKKKKKKKFFFFFFFFF^RZ\\[Y.>A8RZ^^^]P<?4ZS[\\\\YJ=@5S^JJJJJJJJJPPPPPPPPP^X]]][O=@?XZ^^^]R:=3ZOZ[[X0=@8O^AAAAAAAAAWWWWWWWWW^Z^]]]U8;JZZ^^^]R>B5ZJWWXS3?B;J^:::::::::[[[[[[[[[^[^^^]W2=O[Z^]^]R=C4ZAQRRL6@B=A^@@@@@@@@@\\\\\\\\\\\\\\\\\\^]^^^]ZGFT]Z^]^]S<B2Z:JKG.7@B=:^CCCCCCCCC]]]]]]]]]^]^^^^[SMW][\\\\\\\\U;AA[5CD228@B=5^CCCCCCCCC^^^^^^^^^^^^^^^]XT[^[\\YZ\\V8>H[767958@B=7^DDDDDDDDD^^^^^^^^^^^^^^^^YY\\^ZZTX\\W48NZ7:?=78@C=7^CCCCCCCCC^^^^^^^^^^^^]]^^[Z\\^ZWRT[X1>QZ7;A?78@C<7^BBBBBBBBB^^^^^^^^^^^^]]^^[[\\^ZVLSZY/BQZ7<B@88@C<7^BBBBBBBBB^^^^^^^^^^^^\\]^^\\\\]^YUIOZZIHSY7<B@88@B=7^BBBBBBBBB^^^^^^^^^^^^\\\\]]\\\\]^ZQC.ZYQNVZ8=C@97>@;8^CCCCCCCCCZZZZZZZZZ^Y[Z[ZTJFOYLL93P;435L(<DA6,230(^;;;;;;;;;OOOOOOOOO^C7:=:JTWOC-(0-.'=D'-)275+'')')^/////////7^Y8[7(^ZR^((]'Q]()H]8Z)),]?>))R^?L))]^G-))T^M))),^VF))T^XJ))^^YO))Q^[S)),^\\V))V^]X))]^]Y))R^][)),^^\\))L^^]))\\^^\\))T^][)),][X))QVWR)(06MH((''09('''*''+PM2'+'FR''''C[7'''F]B(''F^N3''F^R7''I^Y=''I^[@''I^\\B''I^]D''F^]E''F^^F''I^^H''G^^G''F^^H''F^^H''H]^G''GYZE''1<KC''-89-'1)'2(19Z2/*90[/'(0MZ,+'MS\\7/1SY[;;>Y[[:9F[][::P]^]:>U^^[:=W^^[:>Y^^[:=Z^^\\:=[^^[:<[^^\\:<\\^^\\:<\\^^[;<\\^]\\:=[]X[:=YX791;Q7<2-+2<1''5+1888888888^NXYZV,*+-NX^^^]L('(XU]^][I--'U^PPPPPPPPP<<<<<<<<<^PY[ZX/>A:PY^^^]O893YU[]\\YM44<U^MMMMMMMMMGGGGGGGGG^R[\\\\Y->A7RY^^^]P<?4YT[\\\\YJ=@6T^HHHHHHHHHRRRRRRRRR^X]]]\\P=@?X[^^^]R:=3[QY\\[W/>@9Q^@@@@@@@@@WWWWWWWWW^[^^^\\U8<L[[^^^]R>B5[HVXWS4?A;H^:::::::::ZZZZZZZZZ^\\^^^]W2<O\\[^]^]R=C4[APRSM6@B=A^@@@@@@@@@\\\\\\\\\\\\\\\\\\^]^^^]ZGFU]Z^]^]S<B2Z8KKH.7@B=8^CCCCCCCCC]]]]]]]]]^^^^^^\\RMX^Y\\\\\\\\U;AAY6EE228@C=6^CCCCCCCCC]]]]]]]]]^^^^^^]XU[^Z\\YZ\\V8>HZ867859AC=8^DDDDDDDDD^^^^^^^^^^^^^^^^ZY\\^YZTX\\W48NY8;?<79@C<8^CCCCCCCCC^^^^^^^^^^^^]^^^[Z\\^YWRT[X1>QY8;@?89@C<8^CCCCCCCCC^^^^^^^^^^^]\\]^^[\\]^YVLSZY/BQY8<B@88@C<8^BBBBBBBBB^^^^^^^^^^^]\\]^^]\\]^YUIOZZIHSY8<C@88@C<8^BBBBBBBBB^^^^^^^^^^^][]^^\\\\]^XQC.ZYQNVX8=DA97>@;8^BBBBBBBBBZZZZZZZZZ^Y\\Z[[UJHQYKL93P;435K)<C@6,230)^;;;;;;;;;OOOOOOOOO^B7:;9IUWPB,(0-.'=D',*375,'')'*^---------K9MWWKL<NUVLI1KSTID,FQRDC1DQRC?,BPQ?7*;PO7.7-*..FCB:<F'])?A'O^OEEOX^XJMXZ^[NOZ'''''']]\\TU])H>'')*GSI**+FSN5+)APR8)'<LP5''5IN3''-FN@'B'.''BZKJK7ZXFNO9XF,MP5F'1JQ7''/IR7'+):P,+('?F'(.-A''.T;P'<TZB'.HZ\\F'2K\\V:/5GVTP595T]U;:J]^W@'@^]Q?7F]]N<8E]'F65;'05(4K004'-M00+7'F0,'?I3,U9'''UZB9>TZ\\E;HX\\^N?GW^^TBJX^^UDJW^^TDHS^^TE'G^^ZJ>U^]WJEW]]SHGY]\\GEHX\\[3BEV[['89P[Y''5RY''5H=''2LS='*=RR;*)BPN6)'@OJ1''>NE''I0MA'IX'':'XT)O0UTR;QDSRK@RE;K*CRE***BO@'*(5J:,(0H6''0+';C++S1I'ESY='+OYZA*-OZXB/72XH;4=WH\\?9BZ\\]'=G[]\\5:EW\\X=5BUX(@2=E(+E/,5+*D*+5*D2K'-D-3A''-]'''C]]C?:K]^PC>N^^RCBU^^PFEY^^QGGZ^^JHGY^^'KGY^^AFQ]^^LDPZ^^ODKX^^PEHP^^MACC^]>>'']\\''''\\ZZZZZZZZ^\\^^^^[+,\\X\\^]\\WRRXRWNPVSMMR^FFFFFFFFK9MWWKM<NUVMJ/KSTJD-FRRDD1DQRD@,BPQ@7*;PO7.7-*,.FCB:=F'])?@'Q^NFFQY^XJMY\\^ZNP\\'''''']]\\TU])F?''))GSI+)+FTN4+)APS5)'<LP7''5IN1''.FN@'B'.''BZKJJ6ZWGOL9WG-MN6G'1KQ7''/GR9'+)=P,+)'AF').-@''.S<N';SYC'-HY\\C(2I\\V8/4GVTQ676T]U:;L]^W@'@^]Q?9H]\\N;7G\\'F56<'05(4L004'.N0.*9'F.,'=F4,U;'''UZC9=SZ\\G<FX\\^P?IY^^TBJX^^UCIW^^TDFU^^TE'G^^ZJ>T^]WICX]]THFX]]IEEW]\\6ACU\\[':9P[Y''6RY''9J=''1NS='*>TS;*)AQN6)'@PI1''@NE''I1M@'IW'':'WQ*N4TQR:QDRRJ?RE;J(CSE*(+BOA'+(4I8,(0I4''0+'<C)+R1J'GRX<')OXZA*.NZXC083XG94>VG\\B9CZ\\]'<G[]\\59FW\\X>7@VX(<3;F(+E/-6+*A(+5*E3N'.E-4B''-\\'''D\\]C>:L]^QA>Q^^SDAU^^SFFZ^^QGGY^^KIFY^^'JGY^^ADP[^^MFNZ^^OFKW^^QCHP^^N@CD^]><''][''''[XXXXXXXX^Z^^^^[,+ZX\\^]\\XRRXRVPPWSMLR^DDDDDDDDJ9MWWJK;NUVKH0KSTHE-FRREA1DQQA>,BPQ>6*;PO6.7-,-.GEB:<G'])?A'Q^NFHQY^WJMY[^ZNP['''''']]\\TU])F@''))GSJ+)*FTN4*)@PP6)';LP5''5IP1''.FOB'@'/''@ZKKJ6ZWHNM9WJ-MO4J'2KQ7''/GR7'+)=P,+)'@F').-C''.R<N'=RYB'.IY]B(1I]V7/5IVTP6:4T]T:;K]^W@'?^]O@6I]\\N<6H\\'D85='05(4L004'/M0.*7'C.,'?D2,U8'''UYA9>TY\\F<GW\\^O>H[^^SBJW^^UCHW^^TDFU^^TE'H^^ZJ>S^^XIDV^]THIV]\\IEGV\\\\5BCU\\\\'98Q\\Z''6RZ''4H<''2QS='*=SR;*)@QN7)'@PJ1''?NE''I1M@'IW'':'WS+N3UST9QDQTJ@RF<J(CRD*()AOB')'3K9,'.J5''.+'?D++S1L'FSY@'+NY[A*.O[X?/62XE:4=WE\\?9B[\\]'<G\\]\\7:GV\\X>6AUX(>3;H(+E/-6+*D(+5*C1L'.C-4B''-['''C[]B>8K]^QA=O^^UCAV^^TFGZ^^PGGZ^^JHFZ^^'JHZ^^BEO]^^NCMZ^^ODKW^^QDFN^]MACB]]@=''][''''[ZZZZZZZZ^[^^^^[+,[X\\^]]WRRXSWOSWRMMS^CCCCCCCCK9MWWKL;NUVLH1KSTHD-FRRDC1EQQC?-BQQ?8+;PP8.6-,-.FEB:<F'])?A'R^NGHRX^XLMX[^[OO['''''']\\[TU](G>''()GTK,)+FSP5+)APO6)';LR6''4IP4''-FO@'C'/''CZJIJ5ZYGLM9YH/NP4H'3JQ7''/FR6'+):P-+('AF'(.-B''.U=O';U[C'-I[]C(1I]U8/4HUTR685T]T:;J]^W@'C^^Q?8J^ZN<:IZ'C85='05(3M004'-L0-*8'F-,'@C1,V9'''VZD9;QZ\\F;GU\\^P?HW^^TBIY^^TDIV^^TDFT^^TE'F^^ZJ>S^]XIFV]]THGW]]IEHW]]7BDU]]'9<O]Y'':QY''5I<''3NS='*>RS;*)@QN6)'BPI1''?NE''F0MA'FW'':'WQ)N2UQR;QDRRJ?RF<J(@RD*()?PB')'3I8,'/L5''/+';C++R0J'FRZ=')OZZA+/PZWA/54WE:5>WE[>9CZ[]'<G[]]58DV]Z>6BTZ(=3=C(+F/-5+*A(+5*E3K'-E-2A''-['''A[]B?:J]^QC=P^^TCBV^^TFEY^^QGFZ^^IIFY^^'JGY^^CDP[^^NEMY^^OEKW^^PEFM^]NBCB]]>>'']Z''''ZXXXXXXXX^[^^^^[,+[X\\^^\\WRRXRXPQVSMMR^DDDDDDDDK9MWWKL;NUVLH0KSTHD-ERRDB0EQQB@-BQQ@8(;PP8.7-,..FFB:<F'^)?A'O^NGHOY^XLLY\\^[OO\\'''''']][TU])E='')*FTH+*+FSO5+)APR7)';LR6''5IP3''.FO@'@'.''@[KHJ6[YHOM8YI.MP6I'3LQ9''0GR8'+)9P++('?F'(..@''.S=P':S[B'-E[\\C(1K\\W:/4HWTQ673T]U:;J]^W@'C^]O@7K]\\N=9I\\'D77>'05(2L004'-L0/*8'F/+'AE3+U:'''UYB9=TY\\E;DX\\\\N@IX\\^TBGX^^TDIV^^TDFS^^TE'H^^YJ>R^]VIDU]]QHFW]]JFFX][4BBW[]'9:Q]Y''8RY''5H=''2NT<'*?RS;**AQN7*(@PI1('?OE''H/M@'HV'':'VR)N1SRP:QEQPH@RD9H)CRC()*APA'*'2I=,'0J5''0+';D)+Q0I'GQZ='+NZ[@+.O[VA/63VG95>WG\\=9C[\\]'<G[]\\9:CT\\Z>6ATZ(<3;E(+C/-5++B(+5+F3K'0F-1B''-\\'''E\\]B?9L]]OD<Q]^TCAU^^SFFY^^PGGY^^IIGY^^'JGY^^@EO\\^^LFN[^^OEKX^^PEFO^^LAB@^]>='']\\''''\\XXXXXXXX^Z^^^^[++ZX\\]]\\WRRXSXPNWRMMS^DDDDDDDDK9MWWKL<NUVLH0KSTHD-FRRDB1FRRB@,BQQ@8+:PP8.7-,..FDC:<F'](?A'O^NDGOX^XKLX\\^[NO\\'''''']^\\TU])F>'')*GRK**+FRR5+)APQ7)'<LQ6''5IO2''.FNB'A'.''AYKKJ5YWFON8WH-NP6H'3JQ9''0HR9'+(>P-+)'@F').-B''.R<P'<R[A'-F[[D)1K[T714ITTP676T]U;;K]^V@'A^]M?8H][M=8H[(A75>(04(4M004'/K00+;'D0+'@F5+V9'''V[D8>S[\\G;GY\\^P?IY^^SBIX^^UCIW^^TDGS^^TE'G^]ZJ=S]]VJEU]]SHFX]\\IFGW\\Z5BDUZ['9:Q[\\''5Q\\''5I<''2NU<'*>RQ;*)@QN7)'AQI1''@OF''I.N@'IX'';'XS*N2USQ;QCPQJARG<J(BRD*()APB')'4I:,'0J5''0+'<E*+S1I'ESZ<'+MZYA,/OYW>062WH:5?WH]@9CZ]]'<G[]\\6:EW\\Y>6AVY(<3:F(+C/,6+*@(*5*D5L'+D-3B''-\\'''B\\^C@8K^^RD<O^^VCAU^^SFFY^^RGGY^^JIGY^^'KGY^^@FP\\^^MFN[^^PELX^^PCGN^^M@BB^^?=''^\\''''\\ZZZZZZZZ^[^^^^[+,[X\\^]\\WRRXSWPPVSMMS^CCCCCCCCK9MWWKL<MUVLH1KSTHE,FRREB1FRRB@,CQQ@7*;PO7.7,+..FCC9<F'])@A'O^ODEOY^XKLY[^ZNP['''''']]\\TU])F>'')*HTI+*+FSO4+)APO6)'<LP6''6IO1''-FNA'@',''@YKIJ5YWFLN8WI/MP5I'4MP9''0GQ6'+)<P,+('BF'(.-A''.S<P';S\\A'-H\\[D(1J[U814GUTQ675T]T;;K]^V@'@^]P?:I][N<7E['C75='05(4N004'/L00+:(D0+'AE2+V8'''VZB9=RZ\\E<GV\\^N?JZ^^TBKY^^TCKX^^TDGU^^TE'G^]ZJ>R]]VJFT]]SHGW][IFGY[Z4BEXZ[(9<P[[''8P[''5I=''5NR='*>SS<*)?SN8)'AQI2''>PF''J.N@'JX'':'XQ)N3VQQ:QCRQHARF:H(BRD*()BQA')'6I<,'0J6''0+'=D++S1I'ESZ>')MZZ@*.OZXA064XH=5>WH\\?9BZ\\]'<G[]\\6:CW\\X;7BVX(>3<E(+F.,6+*A(+5*D3L',D-5A''-\\'''D\\^B@9J^^PC=O^^TEBV^^UFFY^^QGFZ^^JJFY^^'JGY^^ACP]^^JDOZ^^PEMW^^QCGN^^L@BB^]A<'']\\''''\\XXXXXXXX^Z^^^^[,+ZW\\^]\\WRRWRWOOYRMMR^DDDDDDDDK9MWWKL<NVVLH0KSTHE,FRSEB1FQRB@,BQQ@7*;PO7.7-...FCB:=F'])BA'O^OEDOX^XJMXZ^ZOPZ'''''']]\\TU])F>'')*HTI+*+FSO4+)BPP5)'<MP7''6IP2''-FN?'A'/''AZIKK6ZWHNM7WI.MO3I'4JQ9''/GR7'+):P-+('@C'(..B''.U;P'9U[B'-F[\\D(1J\\U614GUTQ675T]U<;K]^W@'@^]P>8J][M;6F['D77='05(3J004'.M00+8'E0,'?E2,V9'''VZD9=SZ\\G;HW\\^P>HX^^TBIY^^TCKY^^TDGU^^TE'E^^YK>R^]WJEW]\\QHFY\\[JFFX[[6BCW[Z'9;QZY''8RY''6H=''2LS<'*?RQ:*)AQN6)'CPJ2''?OG''I.NA'IW'':'WQ*N3UQS;RERSH@RF;H)BRC*))BO@')'4L;,'0L4''0+'=C*+S2J'GSZ>'*MZZB,.LZX@053XH85>VH\\>9BZ\\]'=G[]\\7:DV\\Y=7BUY(<4;F(+E.,5+*A(,5*D4L'-D-3B''-]'''A]^B?9L^^OC;P^^QCBV^^RFFZ^^QHGZ^^IJGY^^'JGY^^BFP[^^LFN[^^OELW^^QCFN^^NABC^]A=''][''''[ZZZZZZZZ^[^^^^[+,[X\\^]\\WRRXSUPPXRMMS^DDDDDDDD)'91KOKE6()'91KOKE6()'91KOKE6()'91KOKE6()'91KOKE6()'91KOKE6()'91KOKE6()'91KOKE6()==:5)''49<=<:5(''59<=<:5)''59<=<:5)''5:=>=94)''5:===:5)''5:<=<:4)''49<==;5)''5:<=8752.'-1587752.'-1668752.'.1588751-'-2577641-'-1578752/'-1577851-'-1588752-'-1578-.')+,,)',-.')+,,)',-.')+,,)',-.')+,,)',-.')+,,)',-.')+,,)',-.')+,,)',-.')+,,)',-<<=;;;;;;=<<<====<;<<<=<<<<;;<<<<<<<==<;::::<<<<<===;;;<<<<<<<<<<<;;;:<<<<<<<<==<-+MXZZ[YN+,+NYYZZYO+-+PX[ZZYN+-+MXYYXXP+-+NZZZ[XO+,+NXYZZXP+,+NZYZZWN+-+PX[ZYXO+-)'91KOKE6()'91KOKE6()'91KOKE6()'91KOKE6()'91KOKE6()'91KOKE6()'91KOKE6()'91KOKE6()88888888888888888888^QOQQSTSQRQQRQPTRRSPRQ\\\\]]]]]]]\\\\]\\]^]]]]]\\^^^^^^^^^^^^^^^^^^^^^^^]^^]^^]]]\\]]^^^^^^^'''''''''''''''''''''JJKLKIKIIJJJJJLKLJJJJ-1000/0./0/1102/1100-+(,)*+(,**+(,))+),*)+'''''''''''''''''''''^''''''''''''''''''''[[[\\\\[[[[[[[[\\\\[[[[[[[[\\\\[[[[[[[[\\\\[[[[[[[[\\\\[[[[[[[[\\\\[[[[[[[[\\\\[[[[[[[[\\\\[[[[[[MMLKMMLLKLLLLMNMMLLKJKLLKLLLLLLLLLKLKJKLJKJLLLKKKKKKKLLLLLMLKKLLMLLLLMKLLKKLLKLLMEEEEEEEDEEEEEEEEEEEEEEEEEFEEFEEEEFEEEEEDDDDEEDDDEEDDEEEDDDDDDDDDDDDDEEDEEEEDEEEEEVVVVVVVVVVVVVVWVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVWVVVVVVVVVVVVVVVVVVVVVVVVVVAA@@@@@@@@@@@@@@@@@@@@@@@@@@@AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA@AA@@@A@@@A@@@A[[[\\\\]]]]]]]]]]]]\\\\\\\\\\\\\\[\\\\\\\\\\\\]]]]]]]]]]]\\ZZZZ[[[[[\\]\\ZZZ[[\\]]]\\Z\\[[[\\]]]]][[[[[[[[\\\\[[[[[[[[\\\\[[[[[[[[\\\\[[[[[[[[\\\\[[[[[[[[\\\\[[[[[[[[\\\\[[[[[[[[\\\\[[[[[[[[\\\\[[[[[[[\\?>[\\?>WWYXWWWW]]??\\^>>TTSTTTST[[\\\\ZZ\\[]\\^]]]]]'']'\\]^^^'''''\\'^]^^^''''']']]^^^''''']']]^^^'''''\\']]^^^'''''\\'\\]^^^'''''\\']]^^^'''''['\\\\^^^'''''['\\[^^^'''''\\'\\\\^^^'''KOYVMKNUWPMOXUKIKRVNK]]^^^^^^]]]]^]]\\]]^^]SSQQSSQSQSPPSQQTSSTPS+*+,+,+,+*+++,+.+-+++)(*))'))+)**+()(((**)/3<6...8;310?5,+,6;0/KOYVMKNUWPMOXUKIKRVNK^^^[2Y2[Z^^^^^^[2X2[Y^^^Z[2[Z2Z\\2\\[2^^^^]^^^^^^^^^^^^^^^^^^^Z[2\\Z2Z[2[\\2[\\?>[\\?>XYWWWWWW\\^>>]]??TTSTTTST\\\\[[[\\ZZ]]]]]\\^]'']'\\]^^^'''''\\'\\]^^^'''''\\'\\\\^^^''''']']^^^^'''''\\'^^^^^'''''\\'\\]^^^''''']']^^^^'''''\\'\\]^^^'''''\\'\\\\^^^'''''\\'\\]^^^'''KOVWLKLVXOMPUSKILUWNK]]]^]]^]]^]]^]]]\\]^]]SPSSSTSQSPPSQSQSSQQSS+++-+.+,+++*+,+,+,+*+)*,((()(+**(+**'))*()/1;5.+.4<013;7--.4;2/KOVWLKLVXOMPUSKILUWNK^^^[2X2[Y^^^^^^[2Y2[Z^^^Z[2\\Z2Z[2[\\2^^^^^^^^^^^^^^^^]^^^^^^^Z[2[Z2Z\\2\\[2",helm:"+,*^^^;?;^^^TRRRRRRRRRRRRRRRRRRSTUVURZ]]]]]]]]]]]]]]]]]]]]]]]TSQQQQQQQQQQQQQQQQQQRTTUUR^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^62111111111111111112321/+^^^^^^^^^^^^^^^^^^^^^^^^^,.13210022222221111111126^^^^^^^^^^^^^^^^^^^^^^^^^*+)^^^)-)^^^=@A'9=70></->+*,**BEHKLMHM^^^^^^^^^^^^^^^^^^^^^^^K=??':?<3=>4+?0),-'@DGJLNI]VRQQQQQQQQQQQQQQQSTVWWW[[^^^^^^^^^^^^^^^^^^^^^^[[]VSRRRRRRRRRRRRRRRSUVWXX['Z]Z]^]Z]^Z[^]Z]^[Z''*+*(^^^^^^^^^^^^^^^^^^^^^^^^^(*+*''Z[]]Z]]][]^Z[^]Z]\\'^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\\XZZO[ZX[VZZT[YZ[I\\UAWY]^88888888888888888888]^^]^\\ZZ[PZZX[VZ[R[XZ\\J\\UAVX]SD?'AAAAAA:A81441@EIMPSU[L]]]]]]]]]]]]]]]]]]]]]][[TFB+@@@@@@(@11,1.BEJNQSV[][[[[[[[[[[[[[[[[[[[W'Z^^^\\^^^^^^^^^^^^^^^^^^^^^^^^^['XZ[[]]]]][][[[[[[[[[^^^^^^^^^^]]^^]^^^^^^^^]^^'''^^^^^^^^^SONOPNPOOPNPONPOPPPRK'HA'')))))))))))))))))))))))(VRRQSORSPSPRSQSPRSRTO'FA'NFFEEEEEEEEEEEEEEEGEBCGMU/^^^^^^^^^^^^^^^^^^^^^^]RPHFFFGGGFFGGFFGGFFHGCDGMV^^^^^^^^^^^^^^^^^^^^^'^^'^^^^^^^^^^^^^^^^^^^]^\\]^^'^^']^^^^^^^^^^^^^^^^^^^^^^^\\]^^^^^^^^^^^^^^^^^^^^,,,YWY^^^RRR))((((((((((((((((((((((((''''''''''''''''''''''''))(((((((((((((((((((((((888888888888888888888888888888888888888888888888888888888888888888888888888I+/./././/,/-/././...-.,.R?QJQOOQOQ?QCQOPROR>QPTTU-+.-.-////./,/,/././...+ITSROQ=ROONMPCQ>QNPPORHQ>R]Y]\\)\\^^^]]]]P;L;H=CA?F:J9K8J;HAFOPQZ\\RRRRRRRRRRRRRRRRRRRRRRRT]Q<M:H<DA@G;K:K:L;HAGOQRYPMMMNMMMLLMNLMMLLMNMMKJJN-SSSSSSSSSSSSSSSSSSSSSSS)RMLMMMMMLLLNLMMLLLMLNMKIM^YHYJWLRPOVKYJYHYJWNT]^^^]YPXQXRUTTVRXQXPYPWRW]]]]^^^]SNVKXGYGWKSNRQMVJYJ[]]]]]WTWQYQYQYSVTTUSWQXP[]^^TT/0AA*[*Z'/'/*R<>Y*A5^^TT11CC*Z*Y'/'/*R<>S+><PH''''>B3>4C10/.+-*)''''^^TT11CC*Z*Y'/'/*R<>R+>=PH''''>B3>4C10/.+-*)''''^^TT11CC*Z*Y'/'/*R<>R+>=^^TT11CC*Z*Y'/'/*R<>S+>=PH''''>B3>4C10/.+-*)''''^^TT11CC*Z*Y'/'/*R;>R+>=PH''''=B3>4C10/.+-*)''''^^TT00BA*Z*Z'/'/*Y4AR+>=,/6C*-MF(**'9'::'0)?''RR-80;:,:-4/,)55=<''''TXWX-/6E.*I1++''''::00@@+*QQ,/5E.,H4++''''::00@@**QQ0427/+1+,-')+,8;GGKLPNUR,/5E/,F5++''''::00@@++QQ,/5E/,G5+*''''::00@@++QR1427--0---(),-8:GGKLPPTS,/5F/,F5**''''::00@@++QQ,/5E/,G5**''''::00@@++PQ1427--0-,-(),-8:GGKLQNTR,/5E/,F5**''''::00@@++RQ,/5F/,G5**''''::00@@++RQ,/5E/,G5**''''::00@@++QQ1427--0-,-(),-8:GGKLOMSQ,/5F/,F5**''''::00@@++QQ,/5E/,G5**''''::00@@++RQ1427--0---(),-8:GGKLPOTR,/5F/,F5**''''::00@@++QQ,/5E/,G5**''''::00@@++PQ1427--/-,-(),-8:GGKLPMTQ,/5F/,F5**''''::00@@++RQ,/5E/,G5**''''::00@@++RR1427--0-,-(),-8:GGKLNLUT,/5F/,F5**''''::00@@++QQ,/5E/,G5**''''::00@@++QQ1427--/-,-(),-8:GGKLONWT,/5E/,F5**''''::00@@++RQ1427--0---(),-8:GGKLNMVT,/5E/,F5**''''::00@@++QQ,/5E/,G5**''''::00@@++QQ1427--/-,-(),-8:GGKLPNWT,/5F/,F5**''''::00@@++RP,/5E/,G5**''''::00@@++QQ1427--0-,-(),-8:GGKLNMVT,/5F/,F5**''''::00@@++QQ,/5E/,G5**''''::00@@++QQ1426--/-,-(),-8:GGKLONWT,/5F/,F5**''''::00@@++RQ,/5E/,G5**''''::00@@++QR0427-,0,,-(),,8:GGKLPNTQ,/5F/,F5**''''::00@@++QQ,/4H/,F5**''''::00@@++QQ,/4G/,G6**''''::00@@++QQ0519/+1,,-((,,8:GGKLPNUR+.4H.,E6**''''::00@@*+PQ*.3H.,D7**''''::00@@**QQ06290'1---((,-9:GGKLTPXT*.3I.,B8**''''::00@@*+QR).2I.,B8**''''::00@@(*RR/:3;3*30--(*-/79GGKLURXU,,2J.,?9**'(''::0'@@'*RR-,2I.,=9**')''::0'@@'*RR;D9C6*6213*+/168''KLYVXV.+D6-*EM*'()::7'''RR/'@*8,;/*<+>-)51;<64XSXV''''/,F6+.0J''**::''*+RR00BB/,F5+.4H''**::''*+RR00BB4092+1,2'',,89,.OOUUGFKJ/,G5,/4G''**::''++RQ00BB/,F5,/5F''**::''++SR00BB4082,/-/((,,79-.QQUUGFKJ/,G5,/5E''**::''++RR00BB/,F5,/5F''**::''++RQ00BB4092,/-0((,,89-.OPSUGFKJ/,G5,/5E''**::''++SR00BB/,G5,/5E''**::''++RR00BB/,F5,/5F''**::''++RR00BB4082,/-/((,,89-.POTTGFKJ/,G5,/5E''**::''++RR00BB/,F5,/5F''**::''++SR00BB4082,0-0((,,89-.PQUUGFKJ/,G5,/5E''**::''++QS00BB/,F5,/5F''**::''++RR00BB4082,/-0((,,89-.OPSUGFKJ/,G5,/5E''**::''++RR00BB/,F5,/5F''**::''++RS00BB4082,0-0((,,89-.POTTGELJ/,G5,/5E''**::''++QR00BB/,F5,/5F''**::''++RR00BB4082,/-0((,,89-.PQTUGELJ/,F5,/5E''**::''++RR00BB4082,0-0((,,89-.POTTGELJ/,G5,/5E''**::''++RS00BB/,F5,/5E''**::''++RR00BB4092,/-0((,,89-.OPTUGELJ/,G5,/5E''**::''++QR00BB/,F5,/5F''**::''++RR00BB4082,0-0((,,89-.PNTTGELJ/,G5,/5E''**::''++RR00BB/,F5,/5F''**::''++RR00BB4082,/-0((,,89-.PQTUGELJ/,G5,/5E''**::''++RR00BB/,F5,/5F''**::''++RR00BB4092,/-0'(,,8:-.OOSTGFKJ/,G5,/5E''**::''++SR00BB/,H5,/5F''**::''++RR00BB.,G4,/5E''**::''++RR00BB6/:1+1-1'',-89-.POUUGFKJ.,H4-/6D''**::''++RQ00BB/*H3-/7E''**::''+*RR00BB8/:2(2-5)'-.89-.RRVWGFKJ/)I3-/8C''**::''+*RR00BB.(J2-/8C''**::''*)RR00BB9,;3)4/5**./78.0TTWX''KL-,J2-/:@')*)::''*(SS'0BB,-J2-.:>')*)8:''*'SS'0BBD;C:*435*-055711VYWX''LL,,,(((]]],,,())(((((((((((((((((((((('''''''''''''''''''''''''+)((((((((((((((((((((((('(*+*+*++++++++++++++*+)-''''''''''''''''''''''''+')++++++++++++++,++++*+),I,.,/,/,/+/+/+/,/,/+.,.-.,.-.-............-.----++-,.,.*/,/+/+/+/+/+/,/,/,I+*,,-,..-,-,-.......-...,]Z]Z)\\^]]]\\]]F4M'O'L''''I'N'L')5APOPZ\\QRRRRRRRRRRRRRRRRRRRRRRT]E3L'N'K''''J'M'L'(5BPQQYOI8J*K,J4AC6K+L8M2FBCLLJC-RRRRRRRRRRRRRRRRRRRRRRR)OF9I)K+I4BA5J)K:J2EAELMJM^>-S(Y(T+41,P(Y(U*;29^^^^^E,Q'XJQ*;8+O'YJR)A7:^^^]^^^^92;+U'Y'R*14,S(Y(T,>^^^^^;7A(SJY'N+7<*QJX'Q+F^^^CC/0>>*[*Z''''*Q97Y*:3PH''''=A3>4C0..-+-*)''''^^CC11@@*Z*Y''''*R97R+7:PH''''=A3>4C0..-+-*)''''^^CC11@@*Z*Y''''*R97R+7;^^CC11@@*Z*Y''''*Q97R+8;PH''''=A3>4C0..-+-*)''''^^CC11@@*Z*Y''''*R97R+7;PH''''=A3>4C0..-+-*)''''^^CC11@@*Z*Y''''*R87R+7;^^CC00?>*Z*Z''''*W1:R+8;\\HX''D9@3?MU<?.,^^\\\\'''',/'+*-,*(**')'--'/''''**+3,6;,9,4.,)/055''''KXPV-/',/*,'++''''/.00''+*)),/',.,,'++''''//00''**)(0426)+++),()*+34FGJKB4J>,/',/,,'+*''''//00''++((,/'+/,,'+*''''//00''++((0,20--0-+*()+,23FGJK4ECK,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1426(-+-+-()+,24FGJKN@SF,/'+/,,'**''''//00''++((1-20--/-,+()+,23FGJK<LFP,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1527(-+-),()+,24FGJKG5N@,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1*20--/-+*()+,24FGJK0<>E,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1225)---,-()+,24FGJKMERK,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1.23(-+-)*()+,24FGJK41A=,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1,20)-,-**()+,23FGJK06>B,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1024+---,-()+,24FGJKJJRP,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1125'-+-)+()+,24FGJK9/F<,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1-20--0-,+()+,23FGJK9IEP,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((,/',/,,'**''''//00''++((0/12-+/+,,((*+34FGJKEOLR,/',/,,'**''''//00''++((+.',/,,'**''''//00''*+((/619)+,+*,((+,34FGJKI9NC*.',.,+'+*''''./00''*+()*.',.,+'**''''./00''*+))+:1:1.10--'),-35F'JKVSWT).'+.,+'**''''..00''(*)*,,'+/,*'**'(''..0''''**+/;3:3*4111**-.22''JKXUWT.,'+/,*'**')''-.0''''**+.++'-**,*'().-)'''++/'''2*5,*<*<,)5/34/-XLVP''''/,+'+.'-''**//''*+**00''/,,'+.'-''**//''*+))00''4081+*,.'')+34+-3??JFEJI/,,',/'-''**//''++))00''/,,',/',''**//''++))00'',002,0-0((**34,-F6NBFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''4062,*-,((*,34,-=MFSFEJI/,,',/',''**//''++))00''-012,/-0((+*34,-N=RHFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''4072,)-+((),34,-5HCOFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''+0/2,/-/(()*34,-@1H>FEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''2042,+-,((+,34,-FOLTFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''/032,)-,(()*34,-23>CFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''/,,',/',''**//''++))00'',002,,-.(()*34,-90C>FEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''0032,,-/((++34,-LLQQFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''1042,)-,(()+34,-08=FFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''-002,0-0((+*34,-L;QFFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''/,,',/',''**//''++))00''/032+/,1''++34,-NFRMFEJI.,,',/',''**//''++))00''.,,'-/',''**//''++))00''7/92++,/''*-44,-:GENFEJI/*,'-/',''**//''+**)00''/),'-/'+''**..''+***00''8-92,3.5'*-/23-.UUVW'GJK.(,'-/'+''**..''*)+*00''--,'-/'*')*)..''*(+*'0'':-:3*415**0133-.VXVW''JK,.+'-/')')*)-.''*'+*'0'',,,(((]]],,,())(((((((((((((((((((((('''''''''''''''''''''''''+))(((((((((((((((((((((('()+)+*++++++*+)+)+*+*+*-''''''''''''''''''''''''+'))+*++++++++*+)+*+*+)+),I.././././,/,//././//+...,.-.-.-......-.-.-.----++--.+..//././,/,//./././-I++,,-,.--,-,-.....-.-.-.+]Y]Z)\\^]]]\\]]SPONNNNONMONNNNNONPNOPQZ\\QRRRRRRRRRRRRRRRRRRRRRRT]SPONNNNONOONOONNONOOOQRZODHDDJBKBJCDIALCJBFHFLKIB-RRRRRRRRRRRRRRRRRRRRRRR)ODHEDKCKBJCDHBLCJCFGEMKIM^[]\\\\][][]\\\\][][]\\\\\\[^^^^^X\\YY\\X]X\\YZ[X]X]YZZY^^^]^^^^[\\\\[^[^[]\\[][][]\\\\][^^^^^X[YY\\X]X\\YY\\X]X\\YZ[Y^^^CC/0>?*[*Z''''*R97Y*:3PH''''=A3>4C0..-+-*)''''^^CC11@@*Z*Y''''*R97R+7:^^CC11@@*Z*Y''''*Q97R+8;PH''''=A3>4C0..-+-*)''''^^CC11@@*Z*Y''''*R97R+7;PH''''=A3>4C0..-+-*)''''^^CC11@@*Z*Y''''*R97R+7;^^CC11@@*Z*Y''''*Q87R+8;PH''''=A3>4C0..-+-*)''''^^CC00?>*[*Z''''*W1:R+7;\\HX''D9?3?MU;?.,]^Z\\'''',/'+*.,*(**')'-,'/''''+*,6+4;,9,4/,).-31'E'IOWER-/',.*,'++''''/.00''**)),/',.,,'++''''//00''**)(0527.+++--()++.3FGJKRMT@,/',/,,'+*''''//00''++((,/'+/,,'+*''''//00''++((122/--*---()+,,-FGJKLK=<,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((122/.-*---()+,,-FGJKLL=<,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1425--+---()+,13FGJKROTL,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((132/--*---()+,,-FGJKLK=<,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((122/.-0---()+,2/FGJKNQ@S,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1527--*---()+,,1FGJKOIK:,/'+/,,'**''''//00''++((1321--.---()+,22FGJKOOQR,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((132/--*---()+,,-FGJKLI;:,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((122/.-0---()+,1-FGJKKN<P,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1527--*---()+,,3FGJKPIR:,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((022/--*---()+,,-FGJKLK=<,/'+/,,'**''''//00''++((,/',/,,'**''''//00''++((,/',/,,'**''''//00''++((/403/+1+--((++/.FGJKMN@J+.',/,,'**''''//00''*+((*.',.,+'+*''''./00''*+))*71:/'.---'(+,14FGJKTOWJ*.',.,+'**''''./00''*+))).'+.,+'**''''..00''(*)*/:2:3*40-/(*,.23F'JKWTWT-,'+/,*'**')''..0''''**+.,'+/,*'**')''-.0''''**+;D8A7,6413*+./12''JJYWWW.++'-**,*'().-)'''++/'''7+4,*<*<-)502/.+WPRBF'J'/,+'+.'-''**//''*+**00''/,,'+/'-''**//''*+))00''5071+0,-'',,.3,-NRAUFEJI/,,',/'-''**//''++))00''/,,',/',''**//''++))00''3012,/-*'(,,,-,-LL=>FEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''/,,',/',''**//''++))00''3012,0-,((,,,-,-ML=>FEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''4052,/-+((,,13,-QSOUFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''3012,.-*((,,,-,-LL=>FEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''3012,0-0((,,2.,-RNT?FEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,.-*((,,,1,-LP=LFEKI/,,',/',''**//''++))00''3042,0--((,,22,-RQSQFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''4012,.-*((,,,-,-LM=?FEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''3012,0-0((,,1-,-QMQ>FEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,.-*((,,,3,-LR=SFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''3012,/-*((,,,-,-ML=>FEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''.,,',/',''**//''++))00''5/41+2-1'',./.,,PMJAFEJI.+,'-/',''**//''++))00''/*,'-/',''**//''+**)00''8+92'0,0)(-.14,-PTMWFEJI/),'-/'+''**..''+***00''.(,'-/'+''**..''+)+*00''9-:3)4/5**.133-/UVVW''JK--,'-/'*')*)..''*(+*'0'',.+'-/')'**)-.''*'+*'0''C;?8,647,-252300VYVW''JK,,,(((]]],,,())(((((((((((((((((((((('''''''''''''''''''''''''+))(((((((((((((((((((((('()++++)++++*+*++++)+)+*-''''''''''''''''''''''''+')*++++)++++*+*++++)+)+*,I.././.././+//./-/../+...,.-....-....-.-....,-,-,+...+.../-//./+//././../-I++,+-,..--,-,....-....-.+]Y]\\)\\^]]]\\]]SQNONNONNNMNNNMONONNPPPZ\\QRRRRRRRRRRRRRRRRRRRRRRT]SQNPNNONNNNOONNONONOQQQYOMNOMOMMNNNONOONNONNLLLHN)RRRRRRRRRRRRRRRRRRRRRRR)OMNNMOMNNNMNNNOMMONOMLMIM^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^CC/0>?*[*Z''''*R97Y*:3^^CC11@@*Z*Y''''*Q97R+8:PH''''=A3>4C0..-+-*)''''^^CC11@@*Z*Y''''*R97R+7;PH''''=A3>4C0..-+-*)''''^^CC11@@*Z*Y''''*R97R+7;^^CC11@@*Z*Y''''*Q97R+8;PH''''=A3>4C0..-+-*)''''^^CC11@@*Z*Y''''*R87R+7;PH''''=A3>4C0..-+-*)''''^^CC00?>*Z*Z''''*Y2:R+7;,/'+*.,*(**')'-,'/''''+*-:-:;,9,4/,(//56'E'IVYWW-/',.*,'++''''/.00''**)),/',.,,'++''''//00''+*((0528/+1+--()++35FGJKSRWT,/',/,,'+*''''//00''++((,/'+/,,'+*''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((,/',/,,'**''''//00''++((0518/+1+--((++35FGJKSRWU,/',/,,'**''''//00''++((+.',/,,'**''''//00''*+()06190+1+--'(*,34FGJKURWU+.',.,+'+*''''./00''*+))*.',.,+'**''''./00''*+)).:1:1.10--'),-35F'JKVSWT(.'+/,+'**''''..00''(*)*-,'+/,*'**')''..0''''**+/;396*6111**-/22''JKXWWV.+'+/,*'*)'*''--0''''**+.+*'-)*,*'().,)'''+,/'''9,;.*<*<-(6034/,YVWWF'J'/,+'+/'-''**//''*+**00''/,,'+/'-''**//''++))00''5081+2-2'',,35,-STWXFEJI/,,',/'-''**//''++))00''/,,',/',''**//''++))00''5082,0-0'(,,34,-STWXFEJI/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-0((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-0((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-0((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-0((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''/,,',/',''**//''++))00''5081+2-2'',,34,-STWXFEJI.,,',/',''**//''++))00''.+,'-/',''**//''++))00''8/92*2,4''-.34,-STWWFEJI/*,'-/',''**//''+***00''/),'-/'+''**..''+***00''9-:2,3-5'*-/24-.UUVW'GJK.(,'-/'+''**..''+)+*00'',-,'-/'*')*)..''*(+*'0'':.93+426**0133..VWVW''JK+.+'-/')'**)-.''*'+*'0'',,,(((]]],,,,))((((((((((((((((((((((('''''''''''''''''''''''',))(((((((((((((((((((((('(*++)++)++++*++)++*+)++-''''''''''''''''''''''''+')+,+*++*++++*++)++++(+*,I../../+././/./,./,./,...,....-..-....-..-..--,-,+...,..+//,//.//./,././..I++,+,,..,--,-...-..-....+]Z]Z)\\^]]]\\]]TQNONNONNONNNNNNONOOOQRZ\\QRRRRRRRRRRRRRRRRRRRRRRT]SQNONNONNOOONNONNOOPOQRYOMMONNMNOMNNOONNONNMMMKJB+RRRRRRRRRRRRRRRRRRRRRRR)ONNONOMNOMMMNNMNOMNMNMKJM^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^CC/0>?*[*Z''''*Q97Y*:3PH''''=A3>4C0..-+-*)''''^^CC11@@*Z*Y''''*R97R+7:PH''''=A3>4C0..-+-*)''''^^CC11@@*Z*Y''''*R97R+7;^^CC11@@*Z*Y''''*Q97R+8;PH''''=A3>4C0..-+-*)''''^^CC11@@*Z*Y''''*R97R+7;PH''''=A3>4C0..-+-*)''''^^CC11@@*Z*Y''''*R87R+7;^^CC00?>*Z*Z''''*W2:R+8;\\HX''C9>3?MU;?.,]^Z\\'''',/'+*.,*(**')'-,'/''''+*.:.:;,9,4.,(/.56'E'IVYWW-/',.+,'++''''/.00''**)),/',.,,'++''''//00''+*((0528/,1+--()++35FGJKSRWU,/'+/,,'+*''''//00''++((,/'+/,,'+*''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((,/',/,,'**''''//00''++((,/',/,,'**''''//00''*+((0619/+2+--((++35FGJKSRWU+.',/,,'+*''''//00''*+()+.',.,+'+*''''./00''*+))*91:1,1---'(+,34FGJKURWT*.',.,+'**''''./00'')+))+-'+/,+'**''''..00''(*)*/;2;3*40-0(*,.23''JKWTWT-,'+/,*'**')''..0''''**+.+'+/,)'*)'*'',-0''''**+;D7A7,6416*+./11''JIYXWW.+*'-)*,*'()-,('''+,/''':,;.*<*<-(6134/,YVWWF'J'/,+'+/'-''**//''*+**00''/,,',/'-''**//''++))00''5081+2-2'',,35,-STWXFEJI/,,',/'-''**//''++))00''/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''.,,',/',''**//''++))00''7/91+2,2'',.44,-STWXFEJI.+,'-/',''**//''++))00''/*,'-/',''**//''+***00''8,90(2-5)(-.35,-SUVXFEJI/),'-/'+''**..''+***00''.+,'-/'+''**..''+)+*00'':-:3*4/5**.133-/UVVW''JK,.,'-/')')*)..''*'+*'0''+.+'-/')'**),.''*'+*'0''B9>6,846,-262100VYVW''IK,,,(((]]],,,,)(((((((((((((((())))))))''''''''''''''''''''''))/)(((((((((((((((()))))))'(*)++)++)++)++)++)++)++-''''''''''''''''''''''''+'(+*++)++)++)++*++*++)++,I.-./,./+./,./,./..//....,..-..-..-..-..-..-.-,-,+...-...-//,//+./,./,./-.I++,+,,-.-,,-,..-..-..-..+]Y]Z)\\^]]]\\]]SQONNOMMOMONNNNOOQTUMR^^\\PRRRRRRRRRRRRRRRRRRRRN\\^]SQONNONNONONNONNOQTUMR^^OMNMONMONMONONNONOMOLLLJB*RRRRRRRRRRRRRRRRRRRRRRR)OMNMNNNONNONOMNOMNNOMLMKM^^^^^^^^^^^^^^^^^^^^^[[^^^^^^^^^^^^^^^^^^^^^^^\\]^]^^[[^^^^^^^^^^^^^^^^^^^^^^^]\\^^^^^^^^^^^^^^^^^^^^^^^CC/0>?*]*]''''*R97Y*:4PH''''=A3>4C0..-+-*)''''^^CC11@@*]*]''''*S97S+7:^^CC11@@*]*]''''*R97S,8;PH''''=A3>4C0..-+-*)''''^^CC11@@*]*]''''*R97S,7;PH''''=A3>4C0..-+-*)''''^^CC11@@*]*]''''*S97S,7;^^CC11@@*]*]''''*R87S,8;PH''''=A3>4C0..-+-*)''''^^CC00?>*]*]''''*W2:S,7;\\HX''C9?3?LU:=.,^^Z['''',/'+*.,*(**')'-,'/''''+*.:.;;,9,4.,(./56'E'IVYWV-/',.+,'++''''/.00''**)),/',.,,'++''''//00''+*((0528/,1,--()++35FGJKSRWU,/'+/,,'+*''''//00''++((0528.,0+--()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((,/'+/,,'+*''''//00''++((,/'+/,,'++''''//00''++((0508/,1+--((++35FGJKSRWU,/',/,,'++''''//00''*+((+/',/,,'++''''//00''*+()06190+1+--'(*,44FGJKURXU+/',/,+'++''''./00''*+))*.',/,+'++''''./00'')+))/;1=2.30--'),-34F'JJVSWT+.'+/,+'++''''..00''(*)*.,'+/,*'+*'*''-.0''''**+:B:A6,6212*+-/22''JKXWWW.+*'-)*,*'()-,('''+,/''':,;/*<*<-(6034/,YVWWF'J'/,+'+/'-''**//''*+**00''/,,',/'-''**//''++))00''5081,2-2'',,35,-STWXFEJI/,,',/'-''**//''++))00''5082+0-1'(,,35,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''/,,',/',''**//''++))00''5091+2-2'',,34,-STWXFEJI/,,',/',''**//''++))00''/+,'-/',''**//''++))00''8092*2,4('-.44,-STWXFEJI/+,'-0',''**//'',+**00''/),'-/',''**..''+***00''9-:2,3-5'*-/24-.UVVW'GJK.,,'-/'+''**..''*)+*00'',.,'-/')'**)..''*'+*'0''B:@;,525+,0233.0VXVW''KK,,,***]]],,,,))(((((((((((((((((((((()''''''''''''''''''''''''/))(((((((((((((((((((((('(++**+++)++++)+++*(''''''''''''''''''''''''''''''')++*++++*++++)++++('''''J./,.///..//...//-.../-+.,...-....-....-....-----..+,....,///.-///...//,..I,,+,+,..--,--..-....-...+\\Y\\Z)Z^]]]\\]]TPONONNONONNMOMNOONOO7IY\\ORRRRRRRRRRRRRRRRRRRRRQT]UPPNONNPNONONONNOONPP8JYNMNMNMONNONNOONONONNLK+DI*RRRRRRRRRRRRRRRRRRRRRRR)ONNNNMONNONMNNNOMNNOMK,DH^^^^^^^^^^^^^^^^^^^^^^8BZ^^^^^^^^^^^^^^^^^^^^^]:FZ[C9]^^^^^^^^^^^^^^^^^^^^^ZG:]^^^^^^^^^^^^^^^^^^^^^\\\\BB/0>?*[*Z''''*Q96X*:4\\\\BB11@@*Z*Y''''*Q96R+7:OF''''=A3>4C0..-*,*)''''\\\\BB11@@*Z*Y''''*Q96Q+6;OF''''=A3>4C0..-*,*)''''\\\\BB11@@*Z*Y''''*Q96Q+6;\\\\BB11@@*Z*Y''''*Q96R+7;OF''''=A3>4C0..-*,*)''''\\\\BB11@@*Z*Y''''*Q86Q+6;OF''''=A3>4C0..-*,*)''''\\\\BB00??*Z*Z''''*W29Q+6;-/'+*-,*(**')'-,'/''''+*.;0=<,;,4.,(./56''''UYXW-/',.+,'++''''//00''**)(,/',.,,'++''''//00''++((,/'+/,,'+*''''//00''++((0528.,0,--()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'**''''//00''++((,/'+/,,'**''''//00''++((0528.,0+--()++35FGJKSRWU,/',/,,'**''''//00''++((,/'-/,,'**''''//00''*+))+.'-/,,'+*''''..00''*+***7171+1+--'(+,21FGJJTRUT*.',/,*'+*''''++00''*+,,(.',/,*'+*''''))00'')+,,**274*30-)(',./0''JJ7RMP-+'+),)'((')''))0'''''++.+'+/-('**'*''))0''''*++;C8>2+33-3)+.0--''JJQJNK/++'-)*,*'()-,(''(+,/''':.;1,<,<+)4135/.YVWX''''/,,'+/',''**//''*+))00''/,,',/'-''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,35,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1'(,,35,-STWXFEJI/,,',/',''**//''++))00''.,,',/',''**//''++**00''.+,'-/',''**..''++++00''7,80(2,4)(-.11,-STVUFEJI/*+'-/'+''**++''+*--00''.++'-/')''**)*''+),,00''()63)3/3*(-+..--R8PN''JK+.+'-*')')('))''''++'0'',.+'-/'''**)()''*'+,'0''C<>7+342*,.3--00IQKN''JK,,,(((]]]+,,+))))))))))))))))))))))))'))))')))))))))))))))))))-))))))))))))))))))))))))'(*++*)++++*)+++++)+++*)-''''''''''''''''''''''''+'(*++**,++++*+++++)+++*),L./....///,..///+...///,.,....--....--.....,.--+++.+..../.+.///.,..///-...I+**,-,-.,---,-....--...-+]Z]Z)[^]]]\\]^^^^^^^^^^^^^^^^^^^^^^^^^^^X'^=^^G^Y'^^^^^'Z^]'0^^^^^^^^^^^^^^^^^^^^^^^^^^^NMMNNMOMOMONONONNOOMNLA@A*RRRRRRRRRRRRRRRRRRRRRRR)ONMNNNOMNMNNOMOMNNOMNLA@K^^^^^^^^^^^^^^^^^^^^^^YV\\^^^^^^^^^^^^^^^^^^^^^^TQZ\\VY^^^^^^^^^^^^^^^^^^^^^^[QU^^^^^^^^^^^^^^^^^^^^^^^^CC00>?*]*]''''*R97Y*:4PH''''=A3>4C0..-+-*)''''^^CC11@@*]*]''''*R97S+7:PH''''=A3>4C0..-+-*)''''^^CC11@@*]*]''''*S97S,7;^^CC11@@*]*]''''*R97S,8;PH''''=A3>4C0..-+-*)''''^^CC11@@*]*]''''*R97S,7;PH''''=A3>4C0..-+-*)''''^^CC11@@*]*]''''*S97S,7;^^CC00??*]*]''''*W29S,8;[HW''B:<3?JU8=.-YYSV''''-/'+)-,*(**')',,'/''('++.;0=<+:,4.,(./56''''UXWW-0',.+,'++''''/.00''**))05082'4'--')-+45EGIKSUWW,0',/,,'++''''//00''++((,/'+/,,'++''''//00''++((1528.,0,--()+,35FGJKSRWU,/'+/,,'++''''//00''++((,/'+/,,'++''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'++''''//00''++((,/'+/,,'++''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'++''''//00''++((,/'+/,,'++''''//00''++((1528.-0---()+,35FGJKSRWU,/'+/,,'++''''//00''++((,/'+/,,'++''''//00''++((,/'+/,,'++''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'++''''//00''++((,/'+/,,'++''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'++''''//00''++((,/'+/,,'++''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'++''''//00''++((,/'+/,,'++''''//00''++((1528.-0---()+,35FGJKRPXV,/'+/,,'++''''//00''++((,/'+/,,'++''''//00''++((,/',/,,'++''''//00''*+((/609/+2+--((*+35FGJKSRWU+/',/,,'++''''//00''*+()*.',/,+'++''''./00''*+))-92<2)4---((+-44FEJIUSWT+.'+/,+'++''''./00'')+)*.-')/,*'+*')''--0'''(+)+.:365*/2/2*+-/+-''JKE>=2/+'+/-)'+*'+'',-0('''**+/,*'-)+-*'()-,(''(+,/''':.;1,<,<+)4135/.YVVW''''/,,'+/'-''**//''*+**00''7091(2(5)',,35+-STVXFEJI/,,',/'-''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,35,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEJI/,,',/',''**//''++))00''/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''5082,0-1((,,34,-STWXFEKI/,,',/',''**//''++))00''/,,',/',''**//''++))00''/,,',0',''**//''++))00''8.90+2,5'',.44,-STWXFEJI/+,'-0',''**//''++*)00''/),'-/'+''**/.''+***00''9,:1(3,5))-.32,.UVVWFEJI.+,'-/'+''**..''+)+*00''-.*'-/'*'***.-''+)+*'0''8,53+520),-2,./.=E1;''JK,.+'-/'('+*),.''*'+*(0''''''''''^)1-1(.U.)]D/;W^^^]XMAJY\\^]X^UUUUUUUUK^G\\]X]U^^VLF2NN@2<-^^^^''''''''^)1-1(.U.)W9.9W^^^WXI?IY\\^]X^UUUUUUUUK^B\\]L\\B^^LK''NN43--^^^^''''''''^)1-1(.U.)W9.:W^^^WXJ?IY\\^]X^UUUUUUUUJ^A\\]L\\A^^JJ''NN00++^^^^''''''''^)1-1(.U.)W9'9W^^^WXI>IY\\^]X^UUUUUUUUL^C\\]K\\@^^KK''NN44--^^^^''''''''^)1-1(.U.)W:*;W^^^WWJ?IY\\^]W^UUUUUUUUJ^A\\]K\\@^^JJ''NN00,,^^^^''''''''^)1-1(.U.)W;*:W^^^WXI?IY\\^]X^UUUUUUUUL^B\\]J\\?^^KK''NN12,,^^^^''''''''^)1-1(.U.)W9+;W^^^WWJ>IY\\^]W^UUUUUUUUK^B\\]K\\A^^JJ''NN10,,^^^^''''''''^)1-1(.U.)W9.<W^^^WXI?IY\\^]X^UUUUUUUUK^B\\]L\\A^^KK''NN32-,^^^^''''''''^)1-1(.U.)W;2G]^^^WXLFPZ\\^]X^VVVVVVVVU^T]]M\\I^^MS;INN3?.<^^^^^^]^^=^(^^6^;W^^.]'W]]]^^^^^^?^-VV8T,PUV,]+[^^^^LQMQZXZXWTTPURXU>7?7^^^^GNHNQNRNPOKILJQP-*-*^^^^CLDKMGNFMLFCGENL''''^^^^AKBKJCJBKJA@DCKK''''^^^^=J7JIAI@JI?=B'KJXXLL^^^^=J7JH>I7II==''JJXXLL^^^^>J8JH?I8II==((JJXXLL^^^^>J8JH?I8II==((JJXXLL^^^^>J8JH?I8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^>J8JH?H8II==((JJXXLL^^^^=K7JH?I8II==((JJXXLL^^^^BLBLH?I>JJ?@BBKLXXLL^^^^UURU^^YX^^^^MKRQ\\\\GF^^^^MCDQEPRF\\\\\\[''FFVVA@XX^^H>CLCLLDIHHG''66QO??UV]]NDCJ?IJCOQNO''''PP??WV[[I@CHDMICTSSQ''''OO??WWXXJACH?GICEFDE''''MM??VUWWLCCGBKGCXXWW''''OP??WWWWG>CGCKGCIHHG''''ON??UVWWNDCG>IGCOQMO''''OO??WVWWI@CGDMGCTSSQ''''OO??WWWWJACG?GGCEFDE''''MM??VUWWLCCGAKGCXXWW''''PP??WWWWG>CGCKGCIHHG''''NN??UVWWNDCG>IGCOQNO''''OO??WVWWI@CGDMGCUSSQ''''OO??WWWWJACG?GGCEFDE''''MM??VUWWMCCGAKGCXXWW''''OP??WWWWH>CGCKGCIHHG''''NN??UVWWNDCG>IGCOQNO''''OO??WVWWI@CGDMGCUSSQ''''OO??WWWWJACG?HGCEFDE''''MM??VUWWMCCGBKGCXYWW''''PQ??WWWWH?CGCLGCIHHG''''PP?@UVWWOECI?JICPROQ''''TU@@WVXXPECLEOJC^^]]''*,YYAAXX][PEFSEPPF^^^^''DE\\\\BBXX^^>DNRE'NL^^^^EFMM''EEXX^^TZTZSPJG^^^^RTUV\\C[A^^^^'''N(FJ'''H'))IJ\\'''''^^GGGGGGGG^D+E1JZ\\WDDSV)I\\^[DH0T7N[^ZH^LLLLLLLL(*ER''E''''')?II'''''']]GGGGGGGG^C+E2LY\\VC>SV+J]^X>G1S8N\\^YG^LLLLLLLL(''Q''G'''''))HI'''']'^^FFFFFFFF^B@F1KZ\\UB=TV)J]^Y=E/T8O\\^YE^LLLLLLLL(''S('D(''''))FH''''\\']]FFFFFFFF^AAE4LZ\\TA<UU0O]^W<D.Q;Q\\]XD^MMMMMMMM('HS('G('''')=GI'''']']]GGGGGGGG^@('5N[\\S@;UU2O]^W;E1.<R]^XE^NNNNNNNN(''R('E(''''((GH'''']']]GGGGGGGG^?'E4M[\\S?;UU1P]^W;D0,<R]]XD^NNNNNNNN('(R('>'''''()DF''9''']\\EEEEEEEE^<CE6N[\\R<8UU6S]^V8BO.?S]]VB^NNNNNNNN(''S('?''''')(EH''''[']\\FFFFFFFF^<'':P[\\R<7UU8T]]V7C01AV]]VC^OOOOOOOO(L'T('>'''''((DH''''[']\\EEEEEEEE^;CD8P[\\R;7UT8T]]T7C01AV]]UC^PPPPPPPP(M'Q('44''''0'@E''98]'\\]AAAAAAAA^5DD8Q[ZP54UT;U]]S4@Q.CW]]T@^OOOOOOOO(O'V('14''''/(AG''8'['\\\\DDDDDDDD^4D'<R[ZN42VT>V^\\R2A.3GX]]TA^PPPPPPPP(O'V('35''''/'AH''88Z'\\\\EEEEEEEE^5DB=S[ZN53VT@Y^\\P3B/3HY]]TB^PPPPPPPP(Q+S(''6''''2/'C''98Z'\\'(R*T('57''''20.A''98Z'Z'(T*U('57''''20-D''98X'Y'(T+R('67''''310'''87X'X('\\TAZ'P[UIZPU]UJZUT]WJZTP]VGZP']'AZ'R]WHZRW]XIZWX]WIZXW]WIZWW]VIZWV]VHZVW]VHZWW]UGZW[^THY[^'QL]^^,RS^^^^VT^^^^VT^^^^VQ^^^^'L^^^^WR^^^^YT^^^^XT^^^^WT^^^^VT^^^^WS^^^^XS^^^^XS^^^^ZU]^''''''''^(.U.(1.1(]^^^W:.D]Y]^]XJBNY^SSSSSSSS]K\\FX^V]WM^^LNF/^^]^2A/;''''''''^(.U.(1.1(W^^^W9.:WX]^]WI?JX^TTTTTTTT]L\\AL^C\\LL^^LN''^^]^34..''''''''^(.U.(1.1(W^^^W9.9WX]^]WI?IX^SSSSSSSS]K\\@L^B\\KJ^^LN''^^]^/0,-''''''''^(.U.(1.1(W^^^W9'9WX]^]WI?IX^TTTTTTTT]L\\@J^A\\LL^^LN''^^]^33..''''''''^(.U.(1.1(W^^^W;*;WX]^]WI?IX^SSSSSSSS]K\\?K^B\\JJ^^LN''^^]^00--''''''''^(.U.(1.1(W^^^W9*;WX]^]WJ?IX^TTTTTTTT]L\\AJ^A\\KK^^LN''^^]^20.-''''''''^(.U.(1.1(W^^^W:*:WX]^]WI?IX^SSSSSSSS]K\\AK^B\\JJ^^LN''^^]^11..''''''''^(.U.(1.1(W^^^W;.:WX]^]WI@IX^SSSSSSSS]L\\BL^B\\KK^^LN''^^]^22..''''''''^(.U.(1.1(W^^^]G1;WX]^]YPELX^TTTTTTTT]V]TL^I\\MU^^LN;I^^]^?3=/^^^]>^'^7^^^^^:W]^^^]-W'^^^^?^.^8SWWTV,P^^^^],Z*OLPLXZXZTQWTWUUQ^^^^7?7?LGMGMSMRLJQPQOLI^^^^*-*-JCJBHOHNGDMLMLGD^^^^''''IAIABLCLCBKKKKBA^^^^''''H>I7AKAKA;KJJJ@)^^^^XXLLH>I8=J7J;;JJJJ))^^^^XXLLH?I8>J8J;;JJII))^^^^XXLLH?I8>J8J;;JJII))^^^^XXLLH?I8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?H8>J8J;;JJII))^^^^XXLLH?I8>J8J;;JJII))^^^^XXLLH>I8>J8J;;JJJJ))^^^^XXLLJBKB@JAJAAKKJK@A^^^^XXLLTUUR^^XZ^^^^QPLJ^^^^[\\GHCNQEOEFS\\\\]\\ED''XX^^UVBB?HLDLACMHHHG44''VV[[OOAADNHCI?CJMOOP((''WW[[OOAA@IICMDCHRPTS''''WWWWPPAA@JICG>CHDEHG''''UUWWLLAACMGCKACGWWXY''''XXUUOPAA?HGCKACGGFHG''''VVUUMMAADNGCI?CGMOOP''''WWUUOOAA@IGCMDCGRPTS''''WWUUOOAA@JGCG>CGDEHG''''UUUULLAABMGCKBCGWWXY''''XXUUPOAA?HGCKACGGFHG''''VVUUMMAADNGCI?CGMOOQ''''WWUUNOAA@IGCMDCGRPTS''''WWUUPO@A@JGCG>CGDEHG''''UUUULLAABMGCKBCGWWXY''''XXUUPOAA?HGCKACGGGHG''''VVUUMM@@DNGCI?CGMOOQ''''WWUUOOAA@IGCMDCGRPTS''''WWUUPOAA@JGCG>CGDEHG''''UUUULLA@CMGCKBCGWWXY''''XXUUQQAA?IGCKACGHGHG''''VVUUOOAADPICI?CIOQPR'(''WWWXSTBBEPKDODCJ^^^^))''XX[[XXCCEQSFPEEP^^^^CD''XX^^\\\\DDE?RM'DJP^^^^LLEEXX^^''EFZVZTPSDK^^^^SWSU^^^^B[B[''M'D((LH'''HH((''^^'\\''GGGGGGGG^FX]YJ3E*FF[^\\J)VSFHY][L4U.H^KKKKKKKK*(OE''(G''''HG(?''^^''''GGGGGGGG^DV\\YK3D+DAX^\\K*VSAFX][N6T/F^KKKKKKKK'(P'''(H''''GG('']^^''''FFFFFFFF^BV\\ZL2EAB?X^]LMVS?EX][O7T.E^LLLLLLLL'(Q''((D''''FG))'^^^''''GGGGGGGG^@U\\[N4DB@=X^]N.VT=EW]\\P:S-E^LLLLLLLL'(RH'((E''''GH)?'[^^''''HHHHHHHH^AT\\[O5D)A=X^]N1VT=EV]\\Q<,0E^MMMMMMMM'(R''('C''''GH)('[^^''''FFFFFFFF^@T][O6DB@<V]^O1VT<EU]\\Q<+/E^MMMMMMMM'(R''(1@''''CF()'']]'''9EEEEEEEE^;S\\[O7DB;9U]^R3VU9CU]\\S>ROC^MMMMMMMM'(R''('@''''EG(('[]]''''EEEEEEEE^;R\\[P<CB;9T]^S6VU9BT]]TA.0B^OOOOOOOOK(R''('>''''DG((']]]''''EEEEEEEE^;Q\\\\P<CB;8T]^U6UU8BT]]TB//B^OOOOOOOOM(Q''(45''''@D1'']]]''89BBBBBBBB^7O\\\\R9DC74S]^V7UU4?T]]WCPO?^OOOOOOOON(S''(54''''@D0'']\\]'''9DDDDDDDD^4NZ[S=CD42R]^V;TU2?S]]WE2/?^PPPPPPPPN(S''(53''''AD0''Z[\\''89DDDDDDDD^4NZ[T>CD42Q]^Y?TU2?S]]XG3/?^PPPPPPPPO(R+'(6''''''D30'Y'[''99P(T*'(75''''/C31'Y'Y''99T(T*'(86''''/E31'Y'Y''99T('+'(87''''1'42'Y(X''77'YAQ]'NZHV\\NWZJX^WYYIW^YSYIV^S'ZB'^'TZHV^TVYIW^VWYIU^WWYJU^WVYIU^VVYHU^VUZHT^UXZHU^X\\YHU^\\^]NO'^^^SR+^^^TX]^^^SW^^^^RV^^^^N'^^^^RW^^^^UX^^^^UW^^^^TV^^^^TV^^^^TV^^^^UW^^^^UW^^^\\WZ^^'''''''''''''''''''''''''''''''''11100000///////100/10001111111111================================466554545555556666555666655454554)))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]^^]]]]]^^^^^^^^^^PPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP^]]]]]\\]]]]\\]]]^^]]]\\\\]]^]]]]]]^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^CBCCCDCBDEDDEBDCDECCDCBCBABABEBCCLOPOTWYZZYVQL6<=;==:879<<6^^^^^^^^^^^^^^^^^^^^^^^^^1111111111111111000000011LQWXZZYXSOQOL6;<988:<=;=<6^^^^^^^^^^^^^^^^^^^^^^^^^0000000000000000000000100YWSOQOKPWXZZY:==;=;8<<988:^^^^^^^^^^^^^^^^^^^^^^^^^1111111111111111111100001XZZYVRKOPOTXX:879<;8<=;==:^^^^^^^^^^^^^^^^^^^^^^^^^1111111111110000000111110FFFFFFFFFGGFGIHHGGUUUUUUUUSSSSSSSSS'''''''''''''''''^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^XXYYYXYYXYX^AAAAAAAAAAFFFFFFFFFGGFGIHHGGUUUUUUUUSSSSSSSSS'''''''''''''''''^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^XXYYYXYYXYX^AAAAAAAAAAFFFFFFFFFGGFGIHHGGUUUUUUUUSSSSSSSSS'''''''''''''''''^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^XXYYYXYYXYX^AAAAAAAAAAFFFFFFFFFGFCFIHHGGTTTTTTTTSRSSSSSSS''''''''''''''''']]]]]]]]]]^^^ZX[V[Y[^^^^U^].]^V^^^^]^]0]^\\^^XXYYWQWYXYX^AAAAAAAAAA]^00]^00GJKK----^^00]^//^^^^FFKK4^4^U^U^B^G^^B^F^^^^^^^^^^^^Z^[^]^]^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]^^^(*++*'*+,+(^3333333333'-+/-'JO]^\\JH=M\\ZH,,,*/,^YFT^^WC@R\\W",capsule:"SSSSQPPPQQQQPPPPPPQQSSSSSSSSSSSTSQQPOPPQRQQQSSQTTQQRQRRRTRPQQSSTSSTRRRQQPPPPPPPPPPPQQQQQQQQQRSSSS1111111111111110000000000000000000000000000001101000000000000000111111111110000000000000011111111TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTSSSSTSSSSSSSTSSSSRRSSSSSRRSSRRRSRRSSSSSSSTSSSSSSSSSRSRRRRSSSRRRSSRRRRRRSSSRRRRSSSSSSSSSSSSSSSTBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB3333223333333222222222222222222222222222222233333222222233333332222222222222222222222222222222333(((((((((((((((((((((((((('''((('''((((((((((((((((((((((((((((((,,,,,,,,,,,,,,,,,,,,,,,,,,++++++*,**++++++++++++++++,,,,,,,,,,,,,VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV'''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^TUUSSSQQTSSSSRRRSRRRQQRRSTTTRRQPSSRRRRQQTUSSSRRRTTTTTSRRRSSRRRRST]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]^]]]]]]]]]]]]]]]]]]]]/FHHG/FGEE.FFEF0FEEF.GGGG/GGGG.GHHG/FFFG/GEED0HGFF/HGFF-HGFI.GHFF/IGHG-IHGG.GHFF/NNNNOOOOOOOOOOOOPOPPOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOONNNEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEVVVUUVUUUVUUUUUUVVVVVVVVUUUUUUUTTUTUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUVVUVUUUUUVUUVV^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]^]]]]]]]]]]]]]]]]]]]]00000000000000000000000000000//000//00000000000000000000000000000<<<<<<<<<<<<<<<<<;;;;;;;;;;;;;<;;;;;;<<<<<<<<<<<<<<<<<<<<<<<<<<<<^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^//00000//////////////////000011000//////////0////////0000000/////TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRSSR]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]KKKKKLKKKKJJKKLKKKKKKKKJKKKKLKKKKKKKJJJJJJLKKKJJKJJJLLKKLLLLLKJKLKKKKKKKLKKKJKLKKNMMMMMMMMMMNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNMMNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN@@@@@@@@@@@@@@@@@@@@?@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@]]]]]]]]]]]]]]^^]^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]^^^^^^^^]]]^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]'A=A@AA?A0A1A?A@@B<A'B=B?AA@A0A0B?BA?A=A'@<@?@?@A0B2A?@@AA=C'A<B@AAAC1B1C@ABAA=A'\\\\\\\\\\\\\\\\\\\\\\\\\\\\]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\LLLLLLLLLLLLLLLLLLLLKLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLFFFFHGGGGGGFGHGGFFGHGGGFHHFFFFFFGFFFFEEEGFFFFFFFFFFFFFFFGGGFFFEEEEFFFFFFGGGGGGGGF]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\]]\\\\\\]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^URTWXXXWWVUVVWWWWWURTSUWXXXXVUSUWWWWWXUTVSTVVVVWWVTUWXXXXWTSUSWXWWWXXWUVWXXXXXURU543555555566556555566556444466667776444465666666666666666533445566666667787776665<<<<<<<<<<<<<<<<<<<<:<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<A@?@A@@?>?@??@AAA@@A@A@@AABA@AA@AABBAAABABA@@@?@?A@?@?@@AA@AABBA@AAAABA@A@@@@@@AA^^^^^^^^^^^^^]^^^^^^^^^^^]^]^]^^^^]]]^^^^^^^]^]]]]]]]]]]\\]]]]]]^]^^^]]]]]]]]]]^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^.),+'.37:(]37SKGT7ZRXOTZPYOOXXVVKJ]]]]21.-V-U/-W.W,,WWUV//^^^^6677WWWWWW^T^]T>;TGZYFSSG4CF2KK4^999999.)-+'.5)+(\\57SKHS7WWWWWW^T^]T<=THZZFSSH4DE3KK4^999999.)-*'.E]S.\\E7SJGU7WWWWWW^T^^T<;THZZFSSH3CD3KK3^999999.)-*'.E]V0\\E7TJFR7VVVVVV^T^^S==THZZFSSH4CD3JK4^888888.)-*'.E^V0[E7TJGS7WWWWWW^T]^S<<THZYFSSH3CC4KK3^888888.)-*'.E^W0[E7UJGS7WWWWWW^T]^T<<THZZFSSH3CC3KJ3^888888.)-*'.E^V1\\E7UJFR7WWWWWW^S]^S<=SHZZFSSH3DD5JJ3^999999.).*'.A\\V1\\A7UJFT7VVVVVV^S]^S;=SHZZFSSH3DC4JJ3^888888.).*'.+'5.\\+7TJFU7VVVVVV^S]^S<=SHZYFSSH4DE4KJ4^777777-(.)'-58:'\\5:RJGU:ZSYPTZPYNOXXVVKK]]^^12-.W-V/-W.W,,WVUV..^^^^7677VVVVVV^R]^T:<RGZYFSSG5EE3KJ5^888888.(.)'.5,('\\57SIGU7WWWWWW^R]^T;<RHZZFSSH4DC4KJ4^888888.)-)'.E^R-]E7TIGS7WWWWWW^T]^S;=THZZFSSH4DE4KJ4^777777.)-*'.E^V1]E7VIGS7VVVVVV^T]^S;<THZZFSSH4DF6JJ4^777777.),*'.E^V1]E7SIGS7WWWWWW^T]]T<<THZYFSSH4DD3JJ4^888888.),*'.E^V1]E7TLGS7WWWWWW^T]]S;;THZZFSSH4EE4JK4^999999.),*'.E^V1]E7TLFR7WWWWWW^S^]S<;SHZZFSSH4EE3JK4^999999.(,*'.A\\V1]A7PLGR7VVVVVV^S^^S=;SHZZFSSH4ED5JK4^888888.),*'.+'3.]+7RKIR7UUUUUU^S^^R<:SHZYFSSH5EE4JK5^777777.(-*'.39;']37TKIS7ZRXOTZPYNNXXWVKL]]^]12-.V-U/-W.W--XWWV..^^^^6667WWWWWW^S^]S<;SGZYFSSG5DF3KK5^888888.(-*'.5,+)]57SHHT7WWWWWW^S]]S<<SHZZFSSH6DD3KK6^888888.)-+'.E]R0]E7TIHT7VVVVVV^S]]T<;SHZZFSSH5FC4KJ5^777777.),+'.E]V3\\E7TJIT7VVVVVV^T]]S<:THZZFSSH5EC4KJ5^888888.)-+'.E]U1\\E7RGHT7VVVVVV^R]]S<;RHZYFSSH5EE4KJ5^888888.)-+'.E]U2\\E7RJGS7VVVVVV^S^]S=<SHZZFSSH4DC4KK4^999999.)-*'.E]V0\\E7SIGS7VVVVVV^S^]S=<SHZZFSSH4DD4KJ4^888888.),+'.A[W1\\A7SIHS7VVVVVV^R^]S<<RHZZFSSH5DE4KJ5^888888.),+'.+'40\\+7SJFS7UUUUUU^S^]R<<SHZYFSSH4DE3KJ4^888888.),*'.38:'\\37SJFS7ZRXOSZPYNNWXVVJJ]]^^22.-V-U/-W.W--XXUU//^^^^7677VVVVVV^S^]R=<SGZYFSSG4EE3KJ4^999999.)-)'.5*)'\\57SHGS7WWWWWW^U^]S;<UHZZFSSH4EE3KJ4^999999.)-*'.E]S/\\E7UIGT7VVVVVV^S^^S<<SHZZFSSH4DD3KK4^999999.),+'.E]V0\\E7RJFS7VVVVVV^T^^S=<THZZFSSH4DE3KK4^999999.),*'.E]W0\\E7RJGU7VVVVVV^S^^S=;SHZYFSSH4EE3KK4^999999.),)'.E]W2]E7RJHU7WWWWWW^S^^S>;SHZZFSSH4DE6KK4^888888.),+'.E]W.]E7RKGR7WWWWWW^U^]S;<UHZZFSSH3DD6KK3^888888.),+'.A[W0^A7SKGS7WWWWWW^T^]S;<THZZFSSH4ED5LK4^888888.),+'.+'50]+7SLFU7WWWWWW^S^]S>;SHZYFSSH3EE3KK3^99999900000000000000000000000000000000/0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB'''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''3333333333333333333333333333333333333333333333333333333333333333'''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''[X[^^^^^^^[\\^^^^^^[Y[X[^^^^^^^[\\^^^^^^[Y[X[^^^^^^^[\\^^^^^^[YZX[^^^^^^^[\\^^^^^^[Y[NELRSSSSRJ2KSSSSSRLBMEMRSSSSSI3JRRRRRQKDMAKQRRSSRH1KRSSTTRMDLBNSSSSSSI2KRRRSTSKDNOOOOOOPPQPPPPPPQQQQQQQPPOPQQQQPQPPPQQPOOOQQQQQQQPPPOPPPOOOOPPPQQQQPPQPPPPPPPPPPPOPPPPPPPPPPPPPPPPPPPPOPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP@@@@@@@@@???@@@@@AA@@@@@AAAA????????@@@@@@@@@@@@??@@@@@@@@@@@@@@@@@A@@@@@@@@@@@@@877656666655788889977777788888888866445777788765665588777886557788666677757788998[X[^^^^^^^[\\^^^^^^[Y[X[^^^^^^^[\\^^^^^^[Y[X[^^^^^^^[\\^^^^^^[YZX[^^^^^^^[\\^^^^^^[Y[P3P]^^^^]U2T^^^^^]P3P3P]^^^^]U2T^^^^^]P3P3P]^^^^]U2T^^^^^]P3Q3P]^^^^]U2T^^^^^]P3P;7EPRORSNE<FNRQOQQD8;7CPQOQRNE<EPSRNRQD7;6CPRORRMD<EPSSQQQE7<8DQRQSSNE=EPSSPQQB7;FMPGNRNJPPFPRINRNIRNJMPJPSNKQQGRSJMRNIPMGMQJNQNKPPGPQJNRMIOMGLPLMQMIQPFQSKMSMJPLF^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^MMMMMMMMLLLMMMMMMMMNMLMMMNNMMMMNNMMNNNNNNNNNNNMMMMMMNMMNNNNNNNNNNNNNNNNNOONNMMMMMN;LSSSSSSI2JTTTSSRM;M;LSSSSSSJ2HSTTSSRK;O<LRRRSRRI1ISRRRSRK;O<MSSSSSSH1JSRRSSSK;NP3P]^^^^]U2T^^^^^]P3P3P]^^^^]U2T^^^^^]P3P3P]^^^^]U2T^^^^^]P3Q3P]^^^^]U2T^^^^^]P3P^^^^^^^^]S5Q]^^^^^^^^^^^^^^^]S5Q]^^^^^^^^^^^^^^^]S5Q]^^^^^^^^^^^^^^^]S5Q]^^^^^^^^ROOPPMPQMD<DMQPPORMPQNMOOOOPNC;CNQONOOMPQOLQPNPPLC<DNRPOQQNPRPMRQOPRMC<DMQOMQQMOR)OP))R)*PO)PR)(R)*RQ+PQ((S)*QQ)RS*)R))PP)PR+)Q*+PO)PQ('R')PO*PP+(Q)+QP)PS)(S)+QN)^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^QSROQQPPRQQQROQSRQRQPRRQQRPQSQQQSORTSRSRPRRPRRSRSRRRRQRSPQRSQRSRSTRRSQQRRQQSRQSSQTSRUTTUUTG<HRTSSUUSUVTTUUUUURH=GRTTTVVTTTTSTTSTUQG<GQUUSTTRSUUSTTTUURF<HTUUUUUTRT^^^^^^^^]S5Q]^^^^^^^^^^^^^^^]S5Q]^^^^^^^^^^^^^^^]S5Q]^^^^^^^^^^^^^^^]S5Q]^^^^^^^^^^^^^^^^]T4S^^^^^^^^^^^^^^^^]T4S^^^^^^^^^^^^^^^^]T4S^^^^^^^^^^^^^^^^]T4S^^^^^^^^^VVUUUUUUTL5LVVUUUUUUUUUVVVVVUI6KTUUUTTUUUUVUUUUUTJ6KUUVVVWWUUUVVUVVVUJ6KTUUVVVVVVPPOOOPPPPPPPPPQRQQQQQQQPPPQQQQQQQQQQQQPPPQPQQQQQPPPPPPPPOOPPQQQQQQPPPPPPPPPPPPPPP^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^2QQ4HQI6QO2OP4ISF7PO3PQ4FQH7RO3OR6ITI9RP3PQ7IRH6RP2PQ4FRI6QQ3QR9ISF7RO3OQ6FRH5RQ2SQPTSOTTRE<FOSRNTTQSTSQTTOSTPG=EPSSMSTQRSROSROSSOE<EOTSORSPQTSPRQOSTPD<FQTTPSSRQS^^^^^^^^]T4S^^^^^^^^^^^^^^^^]T4S^^^^^^^^^^^^^^^^]T4S^^^^^^^^^^^^^^^^]T4S^^^^^^^^^^^^^^^^^^][]^^^^^^^^^^^^^^^^^][]^^^^^^^^^^^^^^^^^][]^^^^^^^^^^^^^^^^^][]^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\\\\\\\\\\\\]]]\\\\\\\\\\[[[\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[\\\\]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]]]]]]]]\\\\\\\\\\\\\\\\OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOORQQQRRRRRQPQRRRQRRRRRQQQRSRRRRRSSRRRRRRRSSSSRRRQQQQQQRRRRSSSSRRRRRRSSSRSSSSSRRQRRVVVVVUVVTL6OVVVVUUUUUUUUVWWWVN0LUVVVVUUUUUUUUUUUUL4LUUTUVVVVUUUVUUUUUK2MUUUUUVVVV^^^^^^^^^][]^^^^^^^^^^^^^^^^^][]^^^^^^^^^^^^^^^^^][]^^^^^^^^^^^^^^^^^][]^^^^^^^^^A4H:5A9J++21AB9;CC]^TT\\\\5'6''5'6**11A@./GGHH////7'7''7'7--==>>..MLML0/0/6'5''6'6-.A@55,,JJII///.?'B''@'A'',+<;./==>>....D'C''D'B--<;54./7752//0/I'K''I'J-.<:GG..TUWV0/0/0,B1,/0D++./54''))[[-.JHJ'J''K'J)*CDGG./^^^^////K'K''L'K--HGGG./^^^^0/0/K'K''L'K-.HHGG./^^^^0/0/K'K''L'K-.HHGG./^^^^0/0/K'K''L'K-.HHHG./^^^^0/0/K'K''L'K-.HHGG..^^^^0/0/]-].+]+]''TTST)*^^]^''''',:?;641-('^^YN8*@W^^^JJJJJJJJJJ>DKNMLIGDA>ZZZZZZZZZZ^]\\WMHPY\\]^^]XM;4BW^^^'.;>:540-*'XXXXXXXXXX]]ZSIDMV\\]]KKKKKKKKKK?DKNMKJGEA?')-036;?:,'^^^W?)8NY^^KKKKKKKKKK>AEGJLNNKD>ZZZZZZZZZZ^^]YPGMW\\]^^^^WC4;NY]^'*/034;@:.'XXXXXXXXXX]][VLEISZ]]KKKKKKKKKK?AEGILMNKD?E5H:469J+,28BC;:K]]^WV\\\\K'K''B'B),.E7G*.8^9^0-0-K'K''G'F*.6G5G*.;^;^0-0-K'K''E'C*.8G0G*.:^9^0-0-K'K''8'9(.3GAG-.N^O^0.0.K'K''7'8-.BGAG-.N^O^0/0/L'L''G'E..AGGH-.Y^[^0/0/0,B1,/0D++//44'')*[[--JKJ'J''K'J**DBGG-.^^^^/.//K'K''L'K--GFGG-.^^^^0/0/K'K''L'K..HGGG-.^^^^0/0/K'K''L'K..HGGG-.^^^^0/0/K'K''L'K..HGGG-.^^^^0/0/K'K''L'K..HGGG-.^^^^0/0/A5B:5G9J,,88CA:;]\\]]WW\\\\E'E''L'K,,EEGF.-^]^]0/0/E'E''L'K--GFGF.-^]^]0/0/E'E''L'K.-GFGF.-^]^]0/0/E'E''L'K.-GFGF.-^]^]0/0/E'E''L'K.-GFGF.-^]^]0/0/F'E''L'K.-GFHG.-^]^]0/0//,<1,/0D++//45'')*[[--HLE'E''K'J**BCGF.-^]^]/.//E'E''L'K--FFGF.-^]^]0/0/E'E''L'K.-GFGF.-^]^]0/0/E'E''L'K.-GFGF.-^]^]0/0/E'E''L'K.-GFGF.-^]^]0/0/F'E''L'K.-GFGF.-^]^]0/0/E5H:5G9J,+78@A;:ZZZZWV\\\\K'K''L'K-,CCDD--XYYY////K'K''L'K.-DEDD--YZYY////K'K''L'K.-CEDD--YYYY////K'K''L'K.-CEDC--YYYY////K'K''L'K.-CEDD--YXYX////L'L''L'K.-CEDE--YYYY////0,B1,/0D,+/.46''))XW--HKJ'J''K'J**AADD--YYYY/.//K'K''L'K--CDDD--YYYY////K'K''L'K.-CEDC--YYYY////K'K''L'K.-CEDD--YYYY////K'K''L'K.-CEDD--YYYY////K'K''L'K.-CECD--YYYY////WHXGHWJX::RSWW8:^^^^0000?/7W\\?@>8\\]@E,I^]EA*:^]AG5N^]GA))^]AH6N^]HE1J^]EE.K^]EC<7]^C3)1,'3F5D2Y[Y[IASNQHG>^^^^*6+6?9=7Y[Y[J?NFMDJAYXWU,6,69;;9Y[Y[KBMFNEJBUTUT,6,6:;;7Y[Y[KBNFMDI@UTVT,6,6B6E5X[X[H=PGSMGA^^^^+6*5H11N\\HT8,R^TY06T^YS.0T^S[:<U^[T))T^T[;=T^[Z58T^ZY48U^YV7.V^V4)/-'4[X[X6G3D?JNTHO<J^^^^5*6+[X[X7=9<AIDOCMCKWYVY7-7-[X[X99<9AKDNDMCLPWPW7-7-[X[X9<:;BKENCMBKPWSW7-7-[Y[X3C6G=HHOMS=L^^^^6,6*E5H:5A9D+)88AB:9\\]\\^WV\\\\K'K''F'E,,EEGG..]^]^0/0/K'K''F'F.-GGGG..]^]^0/0/K'K''F'F.-GGGG..]^]^0/0/K'K''F'E.-GGGG..]^]^0/0/K'K''F'E.-GGGG..]^]^0/0/L'L''F'E.-GGHH--]^]^0/0/0,B1,.0?++..64'')*Z[--JKJ'J''E'E**CCGG..]^]^/.//K'K''F'E--FGGG..]^]^0/0/K'K''F'E.-GGGG..]^]^0/0/K'K''F'E.-GGGG..]^]^0/0/K'K''F'E.-GGGG..]^]^0/0/K'K''F'E.-GGGH--]^]^0/0/64H:5G9J)+73BA99]I]^WW\\\\B'C''L'K,)F-G9.*^9^:-/-/G'G''L'K-*H6G7.*^=^=-/-/D'C''L'K-*H8G1.)^;^:-/-/7'8''L'K-)H2GA..^M^O////9'8''L'K--HBGB..^N^N0/0/F'G''L'K--HBHH--^Z^Z0/0/0,B1,/0D++..47'')*[\\--HLJ'J''K'J*)CBGH..^^^^/.//K'K''L'K--HHGH..^^^^0/0/K'K''L'K--HHGH..^^^^0/0/K'K''L'K--HHGH..^^^^0/0/K'K''L'K--HHGH..^^^^0/0/K'K''L'K--HHGH--^^^^0/0/@7G85A9J+,12AC99CC]^VV\\\\5'5''5'6**11AA..GGHH/.//7'7''7'7-.=>?>.-MLML////6'6''6'6..AA65,+JJII/./.?'A''@'A''+*<>..==>>../.F'B''D'B,.:;66..7752////I'H''I'J..;=HH.-TUWV////0-A0,/0D++..76''))[[--HKI'H''K'J)*BCHH..^^^^/.//K'J''L'K-.GGHH..^^^^////K'J''L'K..HHHH..^^^^////K'J''L'K..HHHH..^^^^////K'J''L'K..HHHH..^^^^////K'J''L'K..HHHH.-^^^^////]*^-+]+]''UTTU))^^]^''''',:?:630-)'^]YN8*@W^^^KKKKKKKKKK>CJMMKIGD@>ZZZZZZZZZZ^]\\WNHQY]^^^]YO<5CW^^^'-;@:541.)'XXXXXXXXXX]]ZTHEKV[]]KKKKKKKKKK?CKNMLIGEA?'(-036:?9-'^^^W@)8MZ]^KKKKKKKKKK>ADGILMNKC>ZZZZZZZZZZ^]\\XQGNW\\]^^^]WB4=NY]^').146;A;-'YYYYYYYYYY]][VLEISZ]]KKKKKKKKKK>@DGIKMMJC>E5H:469J,+27CB98K]]^WV\\\\K'K''B'B),.F8H*-8^9^0-0-K'K''G'F*.6G6H*-;^;^0-0-K'K''E'C*.9G1H)-:^9^0-0-K'K''8'9(.1GBH--N^O^0.0.K'K''7'8..?G@H--N^O^0/0/L'L''G'E..AGHH--Y^[^0/0/0,B1,/0D++..54'')*[[--JKJ'J''K'J**CBHH--^^^^/.//K'K''L'K--GFHH--^^^^0/0/K'K''L'K..HGHH--^^^^0/0/K'K''L'K..HGHH--^^^^0/0/K'K''L'K..HGHH--^^^^0/0/K'K''L'K..HGHH--^^^^0/0/A5B:5G9J++79BA89]\\]]WW\\\\E'E''L'K,,EEGG-.^]^]0/0/E'E''L'K--GGGG-.^]^]0/0/E'E''L'K..GGGG-.^]^]0/0/E'E''L'K..GGGG-.^]^]0/0/E'E''L'K..GGGG-.^]^]0/0/F'E''L'K..GGHG--^]^]0/0//,<1,/0D++..46'')*[[--HLE'E''K'J**BBGG-.^]^]/.//E'E''L'K--FGGG-.^]^]0/0/E'E''L'K-.GGGG-.^]^]0/0/E'E''L'K..GGGG-.^]^]0/0/E'E''L'K..GGGG-.^]^]0/0/F'E''L'K..GGGG--^]^]0/0/E5H:5G9J++97@@9:ZZZZWV\\\\K'K''L'K,,CBED-.XYYY////K'K''L'K--DCEC-.YZYY////K'K''L'K--DDEC-.YYYY////K'K''L'K--DDEC-.YYYY////K'K''L'K--DDEC-.YXYX////L'L''L'K--DDEE-.YYYY////0,B1,/0D++..65''))XW--HKJ'J''K'J**?@EC-.YYYY/.//K'K''L'K--DCEC-.YYYY////K'K''L'K--DDEC-.YYYY////K'K''L'K--DDEC-.YYYY////K'K''L'K--DDEC-.YYYY////K'K''L'K--DDEE-.YYYY////WHXGHWJX:;SSWW78^^^^0000?08UZ?@=7\\]@E+I^]EA*:^]AG5N^]GA))^]AH6N^]HE2J^]EE.K^]EC<8^]C3*1,'3F5D2Y[Y[K=TOPHH>^^^^*6+6?9=7Y[Y[JBMDNDIBYXWU,6,69;;9Y[Y[KCNCMFJBUTUT,6,6:;;7Y[Y[KCNCNDIBUTVT,6,6B6E5X[X[J<OGSMH?^^^^+6*5H02M[HT8,R]TY06T^YS-0T^S[9<T^[T))U^T[;=T^[Z58T^ZY38V^YV7-V^V4*/-'4[X[X6G3D@GOTHQ=I^^^^5*6+[X[X7=9<@ICMDNALWYVY7-7-[X[X99<9BKEMDNBKPWPW7-7-[X[X9<:;BKEMDM@KPWSW7-7-[Y[X3C6G>GFPLS?I^^^^6,6*E5H:5A9D+,87AC::\\]\\^WV\\\\K'K''F'E,-DEFG-.]^]^0/0/K'K''F'F-.FGFG-.]^]^0/0/K'K''F'F-.FGFG-.]^]^0/0/K'K''F'E-.FGFG-.]^]^0/0/K'K''F'E-.FGFG-.]^]^0/0/L'L''F'E-.FGGG--]^]^0/0/0,B1,.0?+,./64'')*Z[--JKJ'J''E'E*+AAFG-.]^]^/.//K'K''F'E--EFFG-.]^]^0/0/K'K''F'E-.FGFG-.]^]^0/0/K'K''F'E-.FGFG-.]^]^0/0/K'K''F'E-.FGFG-.]^]^0/0/K'K''F'E-.FGFG--]^]^0/0/64H:5G9J,,71DA::]I]^WW\\\\B'C''L'K,)E-G8.*^9^:-/-/G'G''L'K.*G5G7.*^=^=-/-/D'C''L'K.*G7G1.*^;^:-/-/7'8''L'K.(G3GC..^M^O////9'8''L'K.-GAGB..^N^N0/0/F'G''L'K.-G@HH.-^Z^Z0/0/0,B1,/0D,,//56'')*[\\--HLJ'J''K'J**ABGH..^^^^/.//K'K''L'K.-FFGH..^^^^0/0/K'K''L'K.-GGGH..^^^^0/0/K'K''L'K.-GGGH..^^^^0/0/K'K''L'K.-GGGH..^^^^0/0/K'K''L'K.-GGGH.-^^^^0/0/A4H:5A9J,+02BB:8A?]]VV\\\\5'6''5'6+*01A@..GFHH/.//7'7''7'7..==>>..MMMM////6'5''6'6./@@66++JJII/./.?'B''@'A('*+><..:;<>../.D'C''D'B..::64..5543////I'K''I'J..9:HH..UTVV////0,B1,/0D,+//66''))][--HKJ'J''K'J+*BBHG..]^]^/.//K'K''L'K..FFHG..^^^^////K'K''L'K./GGHG..^^^^////K'K''L'K//GGHG..^^^^////K'K''L'K//GGHG..^^^^////K'K''L'K//GGHH..^^^^////]-].+]+]''TSTT))]^^^'''''-:?:540-)'^^YN8)@W^^^KKKKKKKKKK?DKNNLJGEA?[[[[[[[[[[^^\\WNGQY]^^^]XN;5CW]^^'-<@<641-)'XXXXXXXXXX]]ZTIELV[]]KKKKKKKKKK>DKNNLJGEA>'*.035;@9-'^^^W?*7NY^^KKKKKKKKKK?AEGJKMNKD?ZZZZZZZZZZ^^]YQHOW\\^^^^^WC4<MY]^'*.146<A:-'XXXXXXXXXX]][VKCHTZ]]KKKKKKKKKK>ADGIKMNKD>E5H:469J+,37BC89K]]^WV\\\\K'K''B'B),-E9G+.8^9^0-0-K'K''G'F+.5F7G+.;^;^0-0-K'K''E'C+.8F1G).:^9^0-0-K'K''8'9).1FAG/.N^O^0.0.K'K''7'8..@FBG/.N^O^0/0/L'L''G'E..AFIH.-Y^[^0/0/0,B1,/0D++/.64'')*[[--JKJ'J''K'J**BBHG/.^^^^/.//K'K''L'K.-FFHG/.^^^^0/0/K'K''L'K..GFHG/.^^^^0/0/K'K''L'K..GFHG/.^^^^0/0/K'K''L'K..GFHG/.^^^^0/0/K'K''L'K..GFIH.-^^^^0/0/A5B:5G9J++78CB99]\\]]WW\\\\E'E''L'K,,EDHG..^]^]0/0/E'E''L'K..GFHG..^]^]0/0/E'E''L'K./GEHG..^]^]0/0/E'E''L'K./GEHG..^]^]0/0/E'E''L'K./GEHG..^]^]0/0/F'E''L'K./GEHH..^]^]0/0//,<1,/0D++..46'')*[[--HLE'E''K'J**CAHG..^]^]/.//E'E''L'K.-FEHG..^]^]0/0/E'E''L'K..GEHG..^]^]0/0/E'E''L'K./GEHG..^]^]0/0/E'E''L'K./GEHG..^]^]0/0/F'E''L'K./GEHG..^]^]0/0/E5H:5G9J+,87@A9;ZZZZWV\\\\K'K''L'K,,CBEC/0XYYY////K'K''L'K.-DCEC/0YZYY////K'K''L'K..CCDC/0YYYY////K'K''L'K..CCEC/0YYYY////K'K''L'K..CCEC/0YXYX////L'L''L'K..CCDD//YYYY////0,B1,/0D++..54''))XW--HKJ'J''K'J**@@EC/0YYYY/.//K'K''L'K--CCDC/0YYYY////K'K''L'K..DCEC/0YYYY////K'K''L'K..DCED/0YYYY////K'K''L'K..CCEC/0YYYY////K'K''L'K..CCDD//YYYY////WHXGHWJX:9RRWW88^^^^0000?16T[?@=9]]@E+I^]EA+<^]AG5N^]GA))^]AH6N^]HE2K^]EE.K^]EC<8^^C3(1,'3F5D2Y[Y[I@UOQIH?^^^^*6+6?9=7Y[Y[H>ODMEI@YXWU,6,69;;9Y[Y[I@MELCJBUTUT,6,6:;;7Y[Y[H@LEMFI@UTVT,6,6B6E5X[X[G=PFSMIA^^^^+6*5H21M[HT8,S^TY06T^YS-0S^S[9<T^[T))T^T[;=U^[Z68U^ZY37U^YV7-V^V4)0,'4[X[X6G3D?JOTHP=H^^^^5*6+[X[X7=9<@JELCMAIWYVY7-7-[X[X99<9AKDLDLAJPWPW7-7-[X[X9<:;AJCLCNBIPWSW7-7-[Y[X3C6G=HGNLS@I^^^^6,6*E5H:5A9D,,78CB;9\\]\\^WV\\\\K'K''F'E,-EEGH./]^]^0/0/K'K''F'F..EFGH./]^]^0/0/K'K''F'F//EFFH./]^]^0/0/K'K''F'E//EFGH./]^]^0/0/K'K''F'E//EFGH..]^]^0/0/L'L''F'E//EFGH-.]^]^0/0/0,B1,.0?++./44'')*Z[--JKJ'J''E'E**BBGH./]^]^/.//K'K''F'E-.EFFH./]^]^0/0/K'K''F'E/.EFGH./]^]^0/0/K'K''F'E//EFGH./]^]^0/0/K'K''F'E//EFGH..]^]^0/0/K'K''F'E//EFGH-.]^]^0/0/64H:5G9J,,72BB9:]I]^WW\\\\B'C''L'K,)E.F7-+^9^:-/-/G'G''L'K.*F6F6-*^=^=-/-/D'C''L'K.+F8F0-*^;^:-/-/7'8''L'K.(F0F@-.^M^O////9'8''L'K..F@FA-.^N^N0/0/F'G''L'K..FAGG--^Z^Z0/0/0,B1,/0D++/.45'')*[\\--HLJ'J''K'J**BBFF-.^^^^/.//K'K''L'K--FGFF-.^^^^0/0/K'K''L'K..FGFF-.^^^^0/0/K'K''L'K./FGFF-.^^^^0/0/K'K''L'K./FGFF-.^^^^0/0/K'K''L'K./FGGG--^^^^0/0/A4H:4A8I,+00BA::CC]^VV\\\\5'6''5'6**10@@./GGHH/.//7'7''7'7.-=<>>-.MLML////6'5''7'6/.@@55,,JJII/./.?'B''@'B('**;;./==>>../.D'C''G'C.-;:34./7752////I'K''J'J/.:8GG-.TUWV////0,B1,//B,+..56''))[[--HKJ'J''K'J**CBGG./^^^^/.//K'K''M'L.-FFGG./^^^^////K'K''M'L/.GGGG./^^^^////K'K''M'L/.GGGG./^^^^////K'K''M'L/.GGGG./^^^^////K'K''M'L/.GGGG-.^^^^////]-].+^-^''RSSR*(^^]^''''',:?;530-)'^]XN7(@W^^^KKKKKKKKKK@DKNMKJGDA@ZZZZZZZZZZ^]\\VMGPY\\^^^^XM;5CW^^^'-<A<531/)'WWWWWWWWWW]]ZSHCLV[]]JJJJJJJJJJ?DKMMKIFDA?'(-035;?9,'^^^WA*8NZ^^JJJJJJJJJJ?ADFIKMMKE?ZZZZZZZZZZ^^\\XPGNV\\]^^^^VC4;NZ]^').155;@;,'XXXXXXXXXX]][WKDHRZ]]KKKKKKKKKK@ADGJKMNKD@E5H:469J++37AB:9K]]^WV\\\\K'K''B'B),-E8F+.8^9^0-0-K'K''G'F*-5F7F+.;^;^0-0-K'K''E'C+-7F1F*.:^9^0-0-K'K''8'9(-2FAF/.N^O^0.0.K'K''7'8--@FAF/.N^O^0/0/L'L''G'E.-@FHG.-Y^[^0/0/0,B1,/0D++..64'')*[[--JKJ'J''K'J**BBGF/.^^^^/.//K'K''L'K--FFGF/.^^^^0/0/K'K''L'K.-FFGF/.^^^^0/0/K'K''L'K.-FFGF/.^^^^0/0/K'K''L'K.-FFGF/.^^^^0/0/K'K''L'K.-FFGG.-^^^^0/0/A5B:5G9J+,78B@:9]\\]]WW\\\\E'E''L'K,,EEFE//^]^]0/0/E'E''L'K.-HFFE//^]^]0/0/E'E''L'K/.HFFE//^]^]0/0/E'E''L'K/.HGFE//^]^]0/0/E'E''L'K/.HGFE//^]^]0/0/F'E''L'K/.HFGF..^]^]0/0//,<1,/0D++./45'')*[[--HLE'E''K'J**BAFE//^]^]/.//E'E''L'K.-GFFE//^]^]0/0/E'E''L'K..HGFE//^]^]0/0/E'E''L'K/.HGFE//^]^]0/0/E'E''L'K/.HFFE//^]^]0/0/F'E''L'K/.HGGE..^]^]0/0/E5H:5G9J,+89?@::ZZZZWV\\\\K'K''L'K--CCCC..XYYY////K'K''L'K/.CECC..YZYY////K'K''L'K0/CECC..YYYY////K'K''L'K0/CDCD..YYYY////K'K''L'K0/CDCD..YXYX////L'L''L'K0/CDDD-.YYYY////0,B1,/0D+,//53''))XW--HKJ'J''K'J**@ACD..YYYY/.//K'K''L'K..CDCC..YYYY////K'K''L'K//CECD..YYYY////K'K''L'K0/CDCC..YYYY////K'K''L'K0/CDCC..YYYY////K'K''L'K0/CECC-.YYYY////WHXGHWJX:;RRWW87^^^^0000?.6VZ?@=7\\]@E+H^]EA+;^]AG5N^]GA))^]AH6O^]HE2I^]EE.J^]EC<8]^C3)1-'3F5D2Y[Y[GASNPIH<^^^^*6+6?9=7Y[Y[H@MDLDJ@YXWU,6,69;;9Y[Y[IAMDMEK@UTUT,6,6:;;7Y[Y[IBLELEJ@UTVT,6,6B6E5X[X[G>PFSNI@^^^^+6*5H/0Q[HT8,R^TY06U^YS-/T^S[:<T^[T))T^T[<>T^[Z67T^ZY27U^YV7,W^V4)0-'4[X[X6G3D?JNUIR<G^^^^5*6+[X[X7=9<@IDMDN?HWYVY7-7-[X[X99<9BJDMFNAIPWPW7-7-[X[X9<:;BJCMCM?IPWSW7-7-[Y[X3C6G=HHNMS=H^^^^6,6*E5H:5A9D++98AA::\\]\\^WV\\\\K'K''F'E,,FFFG/.]^]^0/0/K'K''F'F..GGFG/.]^]^0/0/K'K''F'F..GHEG/.]^]^0/0/K'K''F'E..GHEG/.]^]^0/0/K'K''F'E..GHEG/.]^]^0/0/L'L''F'E..GHGG..]^]^0/0/0,B1,.0?,+/.43'')*Z[--JKJ'J''E'E**BCEG/.]^]^/.//K'K''F'E.-GGEG/.]^]^0/0/K'K''F'E..GHEG/.]^]^0/0/K'K''F'E..GHEG/.]^]^0/0/K'K''F'E..GHEG/.]^]^0/0/K'K''F'E..GHFG..]^]^0/0/64H:5G9J++83AB:9]I]^WW\\\\B'C''L'K,)F.F8.+^9^:-/-/G'G''L'K.+G6F6.+^=^=-/-/D'C''L'K.+G9F0.*^;^:-/-/7'8''L'K.)G2F@..^M^O////9'8''L'K./GAFC..^N^N0/0/F'G''L'K./GCHH-.^Z^Z0/0/0,B1,/0D++..36'')*[\\--HLJ'J''K'J**CCFG..^^^^/.//K'K''L'K-.GHFG..^^^^0/0/K'K''L'K./GHFG..^^^^0/0/K'K''L'K./GHFG..^^^^0/0/K'K''L'K./GHFG..^^^^0/0/K'K''L'K./GHGG-.^^^^0/0/DDDDDDDCCCCCCCCCDDDDDCDDDDDDCDDDDDDCCCDDDDDDDDEEEDDDDDDDDDDDDDDDD////////////////////////...../////.///.//////////////////////.../333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^'''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\\\\\\\\\\\\\\]\\\\\\\\\\\\[[[\\\\\\\\[[[[[\\\\\\\\\\\\[[[[[[[[[\\]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]]]]]]\\\\\\\\\\\\\\\\\\LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLL)))))))**)))***)))*******++*)))))))))))))))*******************)))))))))*+*******)ZZZ[[[[[\\]]\\\\\\\\[[[[Z[[[[[[[[[\\\\\\\\\\\\\\\\\\[ZZYYYYZZZ[[[[ZZZZZZZZ[[ZZZZZ[[[[\\[[[ZZZZZZ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ?@AABBBBBBBBCAA@AB@@@@@@AABB@@@AAAABBA?@@@AAA@@AABABBCA@ABAAB@BBAA@ABABBBB@@@@AA?XXXXXYYYYYYXXXXYYZZZZYYYYYZZZZYYYYYYYYYYZZZZYYXXXXXXWWWWWWWXXXYYYYYYYYYYYYYYYXXXXXXXXXXXXXXXXXXXXXXXXWXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX====>===>==<=<====>==>>>==>===<<<=====<<=<==<======<<=<<<==<====<=<<<==<==<<=====NNNNOOOOOOOOOOOOOOOOOOOOOOONNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNOOOONNNNNNNNNNNNNNNNNZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\@@AABBBBBBBBCAA@AB@@@@@@AABB@@@AAAABBA?@@@AA@@@AABABBBA@AB@AB@BBBAAABABBBB@@@@AA@XXXXXYYYYYYXXXXYZZZZZYYYYYZZZZYYYYYYYYYYZZZZZYXXXXXXWWWWWWWXXYYYYYZYYYYYYYYYXXXXX[[[[[[[[[[[[[[[[[[[[Z[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[;:;;===<<;;:;<=<;;<<==:;;==<;:::;<<<<::;<<<<<<<;;;::::;;;<<<<<=<;:9::;;;;;;<<<<<;WWWXXYYYYYXXXXXXXXXXXXXXXXXXXXXXXXWXXWXWWWWWWWWWXXXWWWWWWWWWXXXXWWXXXXXWWWWWWWWWW\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\@@AABBBBBBBBCAA@AB@@@@@@AABB@@@AAAABBA?@@@AA@@@AABABBBA@ABAAB@BBBAAABAABBBA@@@AA@XXXXYYYYYYXXXXXYZZZZZYYYYYZZZZYYYYYYYYYYZZZZZYXXXXXWWWWWWWWWXYYYYZZYYYYYYYXXXXXXX[[[[[[[[[[[[[[[[[[[[Z[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[=<==???>==<<=>?>==>>?><<=??==<<<=>>>><<=>>>>>>==<;;;<<====>>>>>>=<;<<======>>>=?=[[[[[\\\\\\]\\\\\\\\\\[[[[[[[[[[\\\\\\\\\\\\\\\\\\\\[[[Z[[[ZZZZZ[[[\\\\[[ZZZ[[[[[[[ZZ[[[\\\\\\[[ZZ[[[[[[\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\@@AABBBBCBBBCAA@AB@@@@@@AABB@@@AAAABB@?@@@AA@@@AABAABBB@BBAAB@BCBAAABAABBBA@@@AB@XXXXYYYYXXXXWWXYZZZZZYYYYYZZZZYYXXXYYYYYZZZZYYXXXXWWWWWWWWWWWXYYYZZYYYYYXXXXXXXXX[[[[[[[[[[[[[[[[[[[[Z[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[=<==???>==<<=>??==>>>?<<=??>=<<<=>>>><<=>>>>>===<;;;<<<==>?>>>>>=<;<<======>>>=?=[[[[[\\\\\\]\\\\\\\\\\[[[[[[[[[[\\\\\\\\\\\\\\\\\\\\[[[Z[[[ZZZZZ[[[\\\\[[ZZZ[[[[[[[ZZ[[[\\\\\\[[ZZ[[[[[[\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\@ABBBBBBCBBBCAAAAB@@@@@@AABBA@@AAAABB@@AA@AA@AAAABAABBB@BCAAB@BCBAAABBABBBA@@@AB@XXXXYYYYXXXXWWWXZZZZZYYYYYZZZYYYXXXXXYYYZZZZYYXXWWWWWWWWWVWWWXYYYZZYYYYYXXXXXXXXX[[[[[[[[[[[[[[[[[[[[Z[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[====???>==<<=>@?==>>>?<<=??>=<<<=>>>><<=>>>>>>==<;;;<<<===??>>>>=<;<<======>>>=?=[[[[[\\\\\\\\\\\\\\\\\\[[[[[[[[[[\\\\\\\\\\\\\\\\\\\\[[[Z[[[ZZZZZ[[[\\\\[[ZZZ[[[[[[[ZZ[[[\\\\\\[[ZZ[[[[[[\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\@ABBBBCCCBBBCBBAAA@@@@@@AABBAA@AAAABB@@AA@AB@AAAABAACBB@BCABBABCBAAACBABCBAAA@AB@XW''YYY''XXX''WXZ''ZZY''YYY''YYX''XXX''YZZ''YYX''WWW''VVV''WWX''YZY''YYX''XXX''XX[[[[[[[[[[[[[[[[[[[[Z[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[====???>===<=>@?>>?>>?<==??>=<<<=>>>=<<=>>>>>>=<<<<;<<<==>??>>>=><;<=======>>>=?=[[[[[\\\\\\\\\\\\\\\\\\[[[[[[[[[[\\\\\\\\\\\\\\\\\\\\[[[Z[[[ZZZZZ[[[\\\\[[ZZZ[[[[[Z[ZZ[[[\\\\\\[[ZZ[[[[[[\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\@ABBBBCCCBBBCBBAAA@@@@@@BBBCAA@AAABBB@@AAAAB@AAAACBACBBABCABB@BCBAAACBBBCBAAAAAB@U''''W''''V''''U''''W''''V''''W''''V''''W''''V''''T''''T''''T''''W''''V''''V''''UZ[[ZZZ[[ZZZ[[ZZZ[[ZZZ[[ZZZ[[ZZZ[[ZZZ[[ZZZ[[ZZZ[[ZZZ[[ZZZ[[ZZZ[[ZZZ[[ZZZ[[ZZZ[[ZZZ===>???>>>=<>?@?>>?>?><=>??>>=<<<>>>=<<=>>>>>>===<<<<<<==>????>=>=;===>====>>>=?=[[[[[\\\\\\\\\\\\\\\\\\[[[[[[[[[[\\\\\\\\\\\\\\\\\\\\[[[Z[[[ZZZZZ[[[\\\\[[ZZZ[[[[[Z[ZZ[[[\\\\\\[[ZZ[[[[[[\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\@ABBBCCCCCCCCBBAAB@@@@@@BBCCAAAAAABBB@@AAABB@AAABCBBCBBABCABC@BCBAABCBBCCCAAAABB@'''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''YYYYYYYYYYYYYYYYYYYYXYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY==>>???>>>==>?@?>>?>?><=>??>>=<<<?>>=<<>>>>>>>>==<<<=====>????>=>=<===>====>>>=?=[[[[[\\\\\\\\\\\\\\\\\\[[[[[[[[[[\\\\\\\\\\\\\\\\\\\\[[[Z[[[ZZZZZ[[[\\\\[[ZZZ[[[[[Z[ZZ[[[\\\\\\[[ZZ[[[[[[\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[00000011111100000000001000000000000000000000000000/0001100000000000000/0000000000'''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''QQ''QQQ''QQQ''QQQ''QQQ''QQQ''QQQ''QQQ''QQQ''QQQ''QQQ''QQQ''QQQ''QQQ''QQQ''QQQ''QQ==>>???>>>==>?@?>>??>><=>??>>==<=?>?=<=>>>>>>>>==<<<====>>????>=>=<===>>>==>>>=?=[[[[[\\\\\\\\\\\\\\\\\\[[[[[[[[[[\\\\\\\\\\\\\\\\\\\\[[[Z[[[ZZZZZ[[[\\\\[[ZZZ[[[[[Z[ZZ[[[\\\\\\[[ZZ[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[["};var st=`#version 300 es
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
`,Gi=st+`
void main(){
 gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0.,1.);
}`,Hi=[Gi,st+`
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
}`],Vi=[st+`
layout(location=0)in vec3 point;
layout(location=1)in vec3 normal;
out vec3 pos,n;
void main(){
 pos=point;n=normal;
 float z=point.z+5.-dive*1.5;
 vec2 offset=(point.xy+move.xy*.36)/z;
 vec2 xy=vec2(center.x+offset.x/aspect,horizon()+offset.y);
 gl_Position=vec4((xy*2.-1.)*z,z-.1,z);
}`,st+`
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
}`],Wi=[st+`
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
}`,st+`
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
}`],Zi=[st+`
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
}`,st+`
in vec4 glow;out vec4 color;
void main(){
 vec2 p=gl_PointCoord-.5;if(ocean){p=rot(.31)*p;p.x*=6.;}
 float d=length(p);
 color=vec4(glow.rgb,glow.a*(exp(-d*6.)+.51*exp(-d*d*80.)));
}`],Xi=[st+`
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
}`,st+`
in float energy;
out vec4 color;
void main(){float d=length(gl_PointCoord-.5);color=vec4(1.,.72,.38,energy*exp(-d*4.));}
`],Yi=[Gi,st+`
out vec4 color;
void main(){
 vec2 q=(gl_FragCoord.xy/res-.5)*vec2(aspect,1.);
 float r=length(q);
 float a=atan(q.y,q.x);
 float trail=pow(noise(vec2(a*260.,r*3.-time*2.)),9.);
 vec3 shade=vec3(.023,.019,.022)+.6*trail*vec3(.93,.61,.34)*smoothstep(.03,.6,r);
 color=vec4(shade+grain(),smoothstep(.33,.93,dive));
}`],Ki=[st+`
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
}`,st+`
in vec4 glow;out vec4 color;
void main(){
 vec2 p=gl_PointCoord-.5;
 color=vec4(glow.rgb,glow.a*exp(-dot(p,p)*19.));
}`];function So(h){let e=new Float32Array(70500),n=1729,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=new Float32Array(h.length/39),r=0;for(let a=0;a<h.length;a+=39){let l=h[a+13]-h[a],o=h[a+14]-h[a+1],c=h[a+15]-h[a+2],u=h[a+26]-h[a],d=h[a+27]-h[a+1],f=h[a+28]-h[a+2];r+=Math.hypot(o*f-c*d,c*u-l*f,l*d-o*u),s[a/39]=r}for(let a=0,l=0;a<23500;a++){let o=r*(a+i())/23500;for(;l<s.length-1&&s[l]<o;)l++;let c=Math.sqrt(i()),u=i();for(let d=0;d<3;d++){let f=l*39+d;e[3*a+d]=(1-c)*h[f]+c*(1-u)*h[f+13]+c*u*h[f+26]}}return e}function xo(){let e=new Float32Array(486576),n=0,i=(c,u)=>{let d=Math.sin(47*c+u*167.14)*14323.991;return d-Math.floor(d)},s=(c,u,d)=>c+(u-c)*d;function r(c,u){let d=Math.floor(c),f=Math.floor(u);return s(s(i(d,f),i(d+1,f),c-d),s(i(d,f+1),i(d+1,f+1),c-d),u-f)}function a(c,u){let d=1+22*(u/62)**1.5,f=(c/218-.5)*3.4,p=0;for(let M=1;M<62;M*=2.16)p+=Math.abs(r(3.48*f*M,d*.24*M)-.48)/M**.65;let y=(.09+Math.max(0,Math.abs(f)-.23)*.79)*(p+.18)*(.5+.54*u/62)-.115+d*.0034;return[f*(5+d),u===0?-.15:y*(5+d),d]}function l(c,u,d){let[f,p,_]=u.map((m,S)=>m-c[S]),[y,M,v]=d.map((m,S)=>m-c[S]),g=[p*v-_*M,_*y-f*v,f*M-p*y];for(let m of[c,u,d])e.set(m,n),e.set(g,n+3),n+=6}let o=Array.from({length:63},(c,u)=>Array.from({length:219},(d,f)=>a(f,u)));for(let c=0;c<62;c++)for(let u=0;u<218;u++){let d=o[c],f=o[c+1];l(d[u],f[u],d[u+1]),l(d[u+1],f[u],f[u+1])}return e}var zi=["crown","helm","capsule"];function Ji(h){let t,e=()=>t??=Bi(zi[h],Oi[zi[h]]);return[{id:"sky",code:Hi,count:3},...h>=2?[]:[{id:"land",code:Vi,data:xo,layout:[3,3]}],h===3?{id:"monogram",code:Xi,count:15e3,points:!0}:{id:"exhibit"+h,code:Wi,data:e,layout:[3,3,4,3]},{id:"dust",code:Zi,count:2650,points:!0},{id:"shutter",code:Yi,count:3,blend:!0},...h===3?[]:[{id:"embers"+h,code:Ki,points:!0,data:()=>So(e()),layout:[3]}]]}function Qi(h,t,e,n,i=0,s=0,r=0,a=0,l=0,o=0,c=0,u=0,d=1,f=0,p=0,_=0){let y=h/t,M=y<1.04,v=M?Math.min(.716,y*1.29):Math.min(1.071,y*.652),g=Math.sign(i),m=Math.min(1,Math.abs(i)*2),S=m*m*(3-2*m),x=Math.sin(n*.67)*.032,T=M?.5:.696,E=M?e===3?.744:.64:.524,R=Math.sin(n*.82)*.009,b=[[.195+x,.16+Math.sin(n*.29)*.19,.105+x],[.23+x,.79+Math.sin(n*.27)*.13,-.217+x],[.32+x,-.34+.4*Math.sin(n*.35),.466+x],[0,0,0]][e],I=Math.min(1,f),P=Math.max(0,f-1),w=e===1?1.14:e===2?.87:.82;return{screen:[h,t,n,e],stage:[T+r*.02+(M?0:.072*I),E+a*.014+R+I*(M?.045:.018),S,s],pose:[b[0]+o+a*.2+P*.22,b[1]+l+r*.4+i*1.7+I*.6-P*1.13,b[2]-i*.37-P*.19,v*(1-.215*s)*(1+w*I-.4*P)],move:[r,a,g,p],cue:[c,u,d,_]}}var Mo=[[["Orb",[0,.803,0],[0,1,0]],["Velvet cap",[.39,0,.39],[.707,.05,.707]],["Circlet",[.55,-.57,.76],[0,-.66,0]]],[["Funnel",[-.65,.69,0],[-.48,.92,0]],["Lifeboats",[.462,.086,.321],[0,.21,1]],["Hull",[1.24,-.22,.292],[0,-.5,0]]],[["Command module",[.35,.66,.28],[0,.85,0]],["Service module",[.61,-.33,.19],[0,-.13,0]],["Nozzle",[.24,-1.22,0],[0,-1,0]]]];function ki({screen:h,pose:t,stage:e}){let[n,i,,s]=h,[r,a,l,o]=t;function c(u,d,f){return[u*Math.cos(f)-d*Math.sin(f),u*Math.sin(f)+d*Math.cos(f)]}return Mo[s].map(([u,d,f])=>{let[p,_,y]=d.map((v,g)=>v+f[g]*e[3]*(s===1?.39:.465));[p,y]=c(p,y,a),[_,y]=c(_,y,r),[p,_]=c(p,_,l);let M=1.58*o/(6.6-y);return[u,e[0]+p*M*i/n,1-e[1]-_*M]})}function vo(h,t){let e=h.createProgram();if(t.forEach((n,i)=>{let s=h.createShader(i?h.FRAGMENT_SHADER:h.VERTEX_SHADER);h.shaderSource(s,n),h.compileShader(s),h.attachShader(e,s),h.deleteShader(s)}),h.linkProgram(e),!h.getProgramParameter(e,h.LINK_STATUS)){let n=h.getAttachedShaders(e).map(i=>h.getShaderInfoLog(i)).join(" ");throw new Error(n+h.getProgramInfoLog(e))}return{p:e,uniforms:["screen","stage","pose","move","cue"].map(n=>[n,h.getUniformLocation(e,n)])}}window.createGallery=h=>{let t=h.getContext("webgl2",{alpha:!1,antialias:!0,depth:!0,powerPreference:"high-performance"});if(!t)return null;let e=new Map,n=new Map,i=new Map;function s(p){if(n.has(p.id))return n.get(p.id);e.has(p.code)||e.set(p.code,vo(t,p.code));let{p:_,uniforms:y}=e.get(p.code),M=t.createVertexArray();t.bindVertexArray(M);let v=p.count;if(p.data){let E=p.data(),R=p.layout.reduce((I,P)=>I+P);v=E.length/R,t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,E,t.STATIC_DRAW);let b=0;p.layout.forEach((I,P)=>{t.enableVertexAttribArray(P),t.vertexAttribPointer(P,I,t.FLOAT,!1,4*R,b),b+=I*4})}let{blend:g,points:m,id:S}=p,x=!!p.data,T=E=>{if(!(g&&E.stage[2]<.33)&&!(S.startsWith("embers")&&E.stage[2]<.03&&E.cue[3]<.03&&E.move[3]<.01)){t.useProgram(_),t.bindVertexArray(M),x&&!m?t.enable(t.DEPTH_TEST):t.disable(t.DEPTH_TEST),m||g?(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,m?t.ONE:t.ONE_MINUS_SRC_ALPHA)):t.disable(t.BLEND);for(let[R,b]of y)b!==null&&t.uniform4fv(b,E[R]);t.drawArrays(m?t.POINTS:t.TRIANGLES,0,v)}};return n.set(p.id,T),T}function r(p){i.has(p)||i.set(p,Ji(p).map(s))}let a=new Set;function l(p){!window.requestIdleCallback||i.has(p)||a.has(p)||(a.add(p),window.requestIdleCallback(()=>{if(a.delete(p),!(document.hidden||t.isContextLost()))try{r(p)}catch{}}))}let o=1,c=0,u=0,d=-1;function f(p,_,...y){let M=_-u;u=_,M>0&&M<2&&(c=Math.max(0,c+(M>.115?5:M>.043?1:-1)),c>14&&o>.55&&(o=Math.max(.55,o*.8),c=0));let v=h.clientWidth,g=h.clientHeight;if(!v||!g)return;let m=Math.min(devicePixelRatio,1.6,Math.sqrt(21e5/(v*g)))*o,S=Math.round(v*m),x=Math.round(g*m);(h.width!==S||h.height!==x)&&(h.width=S,h.height=x,t.viewport(0,0,S,x)),r(p),d!==p&&(d=p,l((p+1)%4));let T=Qi(S,x,p,_,...y);t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT);for(let E of i.get(p))E(T);if(p<3&&T.stage[3]>.6)return ki(T)}return f};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
