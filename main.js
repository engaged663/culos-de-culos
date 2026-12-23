var Hd=0,Nu=1,Gd=2;var Ls=1,Vd=2,Vr=3,rs=0,dn=1,Ei=2,Hi=0,Wr=1,Ai=2,Uu=3,Fu=4,Wd=5;var Ds=100,Xd=101,qd=102,Yd=103,$d=104,Zd=200,Jd=201,Kd=202,jd=203,zu=204,Ou=205,Qd=206,tp=207,ep=208,np=209,ip=210,sp=211,rp=212,ap=213,op=214,Fl=0,zl=1,Ol=2,_r=3,Bl=4,kl=5,Hl=6,Gl=7,Bu=0,lp=1,cp=2,Ri=0,ho=1,uo=2,fo=3,po=4,mo=5,go=6,Ns=7;var ku=300,Gi=301,as=302,xo=303,yo=304,Vl=1e3,Mi=1001,Wl=1002,Ye=1003,xc=1004;var Hu=1005;var Cn=1006,hp=1007;var Us=1008;var Fn=1009,Gu=1010,Vu=1011,Xr=1012,yc=1013,Xn=1014,Pn=1015,an=1016,vc=1017,_c=1018,Fs=1020,Wu=35902,Xu=35899,qu=1021,Yu=1022,di=1023,bi=1026,Ci=1027,Mc=1028,bc=1029,os=1030,Sc=1031;var wc=1033,vo=33776,_o=33777,Mo=33778,bo=33779,Tc=35840,Ec=35841,Ac=35842,Rc=35843,Cc=36196,Ic=37492,Pc=37496,Lc=37488,Dc=37489,So=37490,Nc=37491,Uc=37808,Fc=37809,zc=37810,Oc=37811,Bc=37812,kc=37813,Hc=37814,Gc=37815,Vc=37816,Wc=37817,Xc=37818,qc=37819,Yc=37820,$c=37821,Zc=36492,Jc=36494,Kc=36495,jc=36283,Qc=36284,wo=36285,th=36286;var Ia=2300,Xl=2301,Nl=2302,bu=2303,Su=2400,wu=2401,Tu=2402;var up=3200;var eh=0,fp=1,Vi="",Rn="srgb",Pa="srgb-linear",La="linear",_e="srgb";var Ul=7680;var dp=519,pp=512,mp=513,gp=514,$u=515,xp=516,yp=517,Zu=518,Ju=519,Ku=35044;var ju="300 es",Jn=2e3,Mr=2001;function o0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var l0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(l0.Float16Array=Float16Array);function c0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vp(){let i=Da("canvas");return i.style.display="block",i}var nd={},br=null;function Na(...i){let t="THREE."+i.shift();br?br("log",t,...i):console.log(t,...i)}function _p(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=_p(i);let t="THREE."+i.shift();if(br)br("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=_p(i);let t="THREE."+i.shift();if(br)br("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Kn(...i){let t=i.join(" ");t in nd||(nd[t]=!0,Vt(...i))}function Mp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bp={[Fl]:Fl,[Ol]:Hl,[Bl]:Bl,[_r]:kl,[zl]:zl,[Hl]:Ol,[Gl]:Gl,[kl]:_r},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $h=Math.PI/180,ql=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function h0(i,t){return(i%t+t)%t}function Zh(i,t,e){return(1-e)*i+e*t}function nh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ih(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(id.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(id.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jh.copy(this).projectOnVector(t),this.sub(Jh)}reflect(t){return this.sub(Jh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jh=new L,id=new jn,$t=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],M=s[4],_=s[7],E=s[2],w=s[5],y=s[8];return r[0]=a*x+o*v+l*E,r[3]=a*m+o*M+l*w,r[6]=a*g+o*_+l*y,r[1]=c*x+h*v+u*E,r[4]=c*m+h*M+u*w,r[7]=c*g+h*_+u*y,r[2]=f*x+d*v+p*E,r[5]=f*m+d*M+p*w,r[8]=f*g+d*_+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kh=new $t,sd=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u0(){let i={enabled:!0,workingColorSpace:Pa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pa]:{primaries:t,whitePoint:n,transfer:La,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}var le=u0();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var er,Yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{er===void 0&&(er=Da("canvas")),er.width=t.width,er.height=t.height;let s=er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=er}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Da("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},f0=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jh(s[a].image)):r.push(jh(s[a]))}else r=jh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var d0=0,Qh=new L,In=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=Cn,a=Us,o=di,l=Fn,c=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=ls(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vl:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vl:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=ku;In.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(d+1)/2,E=(g+1)/2,w=(h+f)/4,y=(u+x)/4,S=(p+m)/4;return M>_&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=y/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=y/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends $l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ua=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ce=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),a=1/nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(p0,t,m0)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Ji.crossVectors(n,Bn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Ji.crossVectors(n,Bn)),Ji.normalize(),el.crossVectors(Bn,Ji),s[0]=Ji.x,s[4]=el.x,s[8]=Bn.x,s[1]=Ji.y,s[5]=el.y,s[9]=Bn.y,s[2]=Ji.z,s[6]=el.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],_=n[11],E=n[15],w=s[0],y=s[4],S=s[8],D=s[12],R=s[1],U=s[5],C=s[9],I=s[13],O=s[2],z=s[6],W=s[10],B=s[14],$=s[3],k=s[7],K=s[11],it=s[15];return r[0]=a*w+o*R+l*O+c*$,r[4]=a*y+o*U+l*z+c*k,r[8]=a*S+o*C+l*W+c*K,r[12]=a*D+o*I+l*B+c*it,r[1]=h*w+u*R+f*O+d*$,r[5]=h*y+u*U+f*z+d*k,r[9]=h*S+u*C+f*W+d*K,r[13]=h*D+u*I+f*B+d*it,r[2]=p*w+x*R+m*O+g*$,r[6]=p*y+x*U+m*z+g*k,r[10]=p*S+x*C+m*W+g*K,r[14]=p*D+x*I+m*B+g*it,r[3]=v*w+M*R+_*O+E*$,r[7]=v*y+M*U+_*z+E*k,r[11]=v*S+M*C+_*W+E*K,r[15]=v*D+M*I+_*B+E*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*d-c*f,M=o*d-c*u,_=o*f-l*u,E=a*d-c*h,w=a*f-l*h,y=a*u-o*h;return e*(x*v-m*M+g*_)-n*(p*v-m*E+g*w)+s*(p*M-x*E+g*y)-r*(p*_-x*w+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,M=e*l-s*a,_=e*c-r*a,E=n*l-s*o,w=n*c-r*o,y=s*c-r*l,S=h*x-u*p,D=h*m-f*p,R=h*g-d*p,U=u*m-f*x,C=u*g-d*x,I=f*g-d*m,O=v*I-M*C+_*U+E*R-w*D+y*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return t[0]=(o*I-l*C+c*U)*z,t[1]=(s*C-n*I-r*U)*z,t[2]=(x*y-m*w+g*E)*z,t[3]=(f*w-u*y-d*E)*z,t[4]=(l*R-a*I-c*D)*z,t[5]=(e*I-s*R+r*D)*z,t[6]=(m*_-p*y-g*M)*z,t[7]=(h*y-f*_+d*M)*z,t[8]=(a*C-o*R+c*S)*z,t[9]=(n*R-e*C-r*S)*z,t[10]=(p*w-x*_+g*v)*z,t[11]=(u*_-h*w-d*v)*z,t[12]=(o*D-a*U-l*S)*z,t[13]=(e*U-n*D+s*S)*z,t[14]=(x*M-p*E-m*v)*z,t[15]=(h*E-u*M+f*v)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,v=l*c,M=l*h,_=l*u,E=n.x,w=n.y,y=n.z;return s[0]=(1-(x+g))*E,s[1]=(d+_)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+g))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+M)*y,s[9]=(m-v)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),l=nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let c=1/a,h=1/o,u=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Jn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Mr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Jn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Mr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},nr=new L,ai=new ce,p0=new L(0,0,0),m0=new L(1,1,1),Ji=new L,el=new L,Bn=new L,ad=new ce,od=new jn,Hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ad,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return od.setFromEuler(this),this.setFromQuaternion(od,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},g0=0,ld=new L,ir=new jn,Di=new ce,nl=new L,ya=new L,x0=new L,y0=new jn,cd=new L(1,0,0),hd=new L(0,1,0),ud=new L(0,0,1),fd={type:"added"},v0={type:"removed"},sr={type:"childadded",child:null},tu={type:"childremoved",child:null},eu=!0,nu=!0,nn=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Hn,n=new jn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new $t}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=eu,this.matrixWorldAutoUpdate=nu,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(cd,t)}rotateY(t){return this.rotateOnAxis(hd,t)}rotateZ(t){return this.rotateOnAxis(ud,t)}translateOnAxis(t,e){return ld.copy(t).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cd,t)}translateY(t){return this.translateOnAxis(hd,t)}translateZ(t){return this.translateOnAxis(ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nl.copy(t):nl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(ya,nl,this.up):Di.lookAt(nl,ya,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Di),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fd),sr.child=t,this.dispatchEvent(sr),sr.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(v0),tu.child=t,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fd),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,t,x0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nu=t}};nn.DEFAULT_UP=new L(0,1,0);var ke=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_0={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function iu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=h0(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=iu(a,r,t+1/3),this.g=iu(a,r,t),this.b=iu(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Rn){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let n=Tp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return le.workingToColorSpace(Mn.copy(this),t),Math.round(se(Mn.r*255,0,255))*65536+Math.round(se(Mn.g*255,0,255))*256+Math.round(se(Mn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=Rn){le.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Ss),oi.s===0&&(oi.h=Ss.h),Ss.s===0&&(Ss.h=oi.h);let n=Zh(oi.h,Ss.h,e),s=Zh(oi.s,Ss.s,e),r=Zh(oi.l,Ss.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Pt;Pt.NAMES=Tp;var za=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Tr=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new L,Ni=new L,su=new L,Ui=new L,rr=new L,ar=new L,dd=new L,ru=new L,au=new L,ou=new L,lu=new Pe,cu=new Pe,hu=new Pe,Er=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Ni.subVectors(n,e),su.subVectors(t,e);let a=li.dot(li),o=li.dot(Ni),l=li.dot(su),c=Ni.dot(Ni),h=Ni.dot(su),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return lu.setScalar(0),cu.setScalar(0),hu.setScalar(0),lu.fromBufferAttribute(t,e),cu.fromBufferAttribute(t,n),hu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(lu,r.x),a.addScaledVector(cu,r.y),a.addScaledVector(hu,r.z),a}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Ni.subVectors(t,e),li.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),li.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;rr.subVectors(s,n),ar.subVectors(r,n),ru.subVectors(t,n);let l=rr.dot(ru),c=ar.dot(ru);if(l<=0&&c<=0)return e.copy(n);au.subVectors(t,s);let h=rr.dot(au),u=ar.dot(au);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(rr,a);ou.subVectors(t,r);let d=rr.dot(ou),p=ar.dot(ou);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(ar,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return dd.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(dd,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(rr,a).addScaledVector(ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),il.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox)),il.applyMatrix4(t.matrixWorld),this.union(il)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(va),sl.subVectors(this.max,va),or.subVectors(t.a,va),lr.subVectors(t.b,va),cr.subVectors(t.c,va),!uu(M0,or,lr,cr,sl)))return!1;Ki.subVectors(lr,or),ji.subVectors(cr,lr),ws.subVectors(or,cr);let e=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-ws.z,ws.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,ws.z,0,-ws.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-ws.y,ws.x,0];return uu(e,or,lr,cr,sl)?(rl.crossVectors(Ki,ji),e=[rl.x,rl.y,rl.z],uu(e,or,lr,cr,sl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new L,new L,new L,new L,new L,new L,new L,new L],ci=new L,il=new wi,or=new L,lr=new L,cr=new L,Ki=new L,ji=new L,ws=new L,va=new L,sl=new L,rl=new L,Ts=new L,M0=[1,0,0,0,1,0,0,0,1];function uu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ts.fromArray(i,r);let o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var en=new L,al=new nt,b0=0,Ne=class extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?ih(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)al.fromBufferAttribute(this,e),al.applyMatrix3(t),this.setXY(e,al.x,al.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wp(t,this.array)}};var Ar=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rr=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},S0=new wi,_a=new L,fu=new L,Bi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):S0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);let e=_a.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_a,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(fu)),this.expandByPoint(_a.copy(t.center).sub(fu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},w0=0,Zn=new ce,du=new nn,hr=new L,kn=new wi,Ma=new wi,vi=new L,ol=new L,ll=new L,Ae=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(o0(t)?Rr:Ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return du.lookAt(t),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(ol.addVectors(this.boundingBox.min,kn.min),ll.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(ol),this.boundingBox.expandByPoint(ll)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ma.setFromBufferAttribute(o),this.morphTargetsRelative?(ol.addVectors(kn.min,Ma.min),ll.addVectors(kn.max,Ma.max),kn.expandByPoint(ol),kn.expandByPoint(ll)):(kn.expandByPoint(Ma.min),kn.expandByPoint(Ma.max))}kn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vi.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(t,c),vi.add(hr)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new L,l[D]=new L;let h=new L,u=new L,f=new L,d=new nt,p=new nt,x=new nt,m=new L,g=new L;function v(D,R,U){c[D]=c[R]=c[U]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,U),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,U),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(C),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(C),o[D].add(m),o[R].add(m),o[U].add(m),l[D].add(g),l[R].add(g),l[U].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,R=M.length;D<R;++D){let U=M[D],C=U.start,I=U.count;for(let O=C,z=Math.min(t.count,C+I);O<z;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new L,E=new L,w=new L,y=new L;function S(D){w.fromBufferAttribute(s,D),y.copy(w);let R=o[D];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),E.crossVectors(y,R);let C=E.dot(l[D])<0?-1:1;a.setXYZW(D,_.x,_.y,_.z,C)}for(let D=0,R=n.count;D<R;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Ne(f,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ls()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var An=new L,Cr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ih(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wp(t,this.data.array)}},pu=new L,T0=new L,E0=new $t,hi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pu.subVectors(n,e).cross(T0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(pu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||E0.getNormalMatrix(t),s=this.coplanarPoint(pu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},A0=0,Ti=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Wr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zu,this.blendDst=Ou,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ul,this.stencilZFail=Ul,this.stencilZPass=Ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ir=class extends Ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ur,ba=new L,fr=new L,dr=new L,pr=new nt,Sa=new nt,Ep=new ce,cl=new L,wa=new L,hl=new L,md=new nt,mu=new nt,gd=new nt,Ba=class extends nn{constructor(t=new Ir){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oa(e,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new Cr(n,3,0,!1)),ur.setAttribute("uv",new Cr(n,2,3,!1))}this.geometry=ur,this.material=t,this.center=new nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),Ep.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-dr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ul(cl.set(-.5,-.5,0),dr,a,fr,s,r),ul(wa.set(.5,-.5,0),dr,a,fr,s,r),ul(hl.set(.5,.5,0),dr,a,fr,s,r),md.set(0,0),mu.set(1,0),gd.set(1,1);let o=t.ray.intersectTriangle(cl,wa,hl,!1,ba);if(o===null&&(ul(wa.set(-.5,.5,0),dr,a,fr,s,r),mu.set(0,1),o=t.ray.intersectTriangle(cl,hl,wa,!1,ba),o===null))return;let l=t.ray.origin.distanceTo(ba);l<t.near||l>t.far||e.push({distance:l,point:ba.clone(),uv:Er.getInterpolation(ba,cl,wa,hl,md,mu,gd,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ul(i,t,e,n,s,r){pr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sa.x=r*pr.x-s*pr.y,Sa.y=s*pr.x+r*pr.y):Sa.copy(pr),i.copy(t),i.x+=Sa.x,i.y+=Sa.y,i.applyMatrix4(Ep)}var zi=new L,gu=new L,fl=new L,dl=new L,ka=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gu.copy(t).add(e).multiplyScalar(.5),fl.copy(e).sub(t).normalize(),dl.copy(this.origin).sub(gu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fl),o=dl.dot(this.direction),l=-dl.dot(fl),c=dl.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gu).addScaledVector(fl,f),d}intersectSphere(t,e){if(t.radius<0)return null;zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,_=Math.abs(l),E=Math.abs(c),w=Math.abs(h),y,S,D,R,U,C,I,O,z,W,B,$;if(_>=E&&_>=w?(D=l,C=u,z=p,$=g,l>=0?(y=c,S=h,R=f,U=d,I=x,O=m,W=v,B=M):(y=h,S=c,R=d,U=f,I=m,O=x,W=M,B=v)):E>=w?(D=c,C=f,z=x,$=v,c>=0?(y=h,S=l,R=d,U=u,I=m,O=p,W=M,B=g):(y=l,S=h,R=u,U=d,I=p,O=m,W=g,B=M)):(D=h,C=d,z=m,$=M,h>=0?(y=l,S=c,R=u,U=f,I=p,O=x,W=g,B=v):(y=c,S=l,R=f,U=u,I=x,O=p,W=v,B=g)),D===0)return null;let k=y/D,K=S/D,it=1/D,ot=R-k*C,Ut=U-K*C,Z=I-k*z,lt=O-K*z,St=W-k*$,Dt=B-K*$,mt=St*lt-Dt*Z,Ot=ot*Dt-Ut*St,ze=Z*Ut-lt*ot;if(s){if(mt<0||Ot<0||ze<0)return null}else if((mt<0||Ot<0||ze<0)&&(mt>0||Ot>0||ze>0))return null;let Bt=mt+Ot+ze;if(Bt===0)return null;let ie=it*(mt*C+Ot*z+ze*$);return(Bt>0?ie<0:ie>0)?null:this.at(ie/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xd=new ce,Es=new ka,pl=new Bi,yd=new L,ml=new L,gl=new L,xl=new L,vd=new L,_d=new L,Md=new L,yl=new nt,vl=new nt,_l=new nt,xu=new Pe,Ml=new Pe,bd=new L,bl=new L,we=class extends nn{constructor(t=new Ae,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ml.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(xu.fromBufferAttribute(a[c],e),o?Ml.addScaledVector(xu,u):Ml.addScaledVector(xu.sub(n),u))}n.add(Ml)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(pl.containsPoint(Es.origin)===!1&&(Es.intersectSphere(pl,yd)===null||Es.origin.distanceToSquared(yd)>(t.far-t.near)**2))&&(xd.copy(r).invert(),Es.copy(t.ray).applyMatrix4(xd),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,E=M;_<E;_+=3){let w=o.getX(_),y=o.getX(_+1),S=o.getX(_+2);s=Sl(this,g,t,n,c,h,u,w,y,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=Sl(this,a,t,n,c,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,E=M;_<E;_+=3){let w=_,y=_+1,S=_+2;s=Sl(this,g,t,n,c,h,u,w,y,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,_=m+2;s=Sl(this,a,t,n,c,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function R0(i,t,e,n,s,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===rs,o),l===null)return null;bl.copy(o),bl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(bl);return c<e.near||c>e.far?null:{distance:c,point:bl.clone(),object:i}}function Sl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ml),i.getVertexAttribute("position",l,gl),i.getVertexAttribute("position",c,xl);let h=R0(i,t,e,n,ml,gl,xl,bd);if(h){let u=new L;Er.getBarycoord(bd,ml,gl,xl,u),s&&(i.getVertexAttribute("uv",o,yl),i.getVertexAttribute("uv",l,vl),i.getVertexAttribute("uv",c,_l),h.uv=new nt().addScaledVector(yl,u.x).addScaledVector(vl,u.y).addScaledVector(_l,u.z)),r&&(i.getVertexAttribute("uv1",o,yl),i.getVertexAttribute("uv1",l,vl),i.getVertexAttribute("uv1",c,_l),h.uv1=new nt().addScaledVector(yl,u.x).addScaledVector(vl,u.y).addScaledVector(_l,u.z)),a&&(i.getVertexAttribute("normal",o,vd),i.getVertexAttribute("normal",l,_d),i.getVertexAttribute("normal",c,Md),h.normal=new L().addScaledVector(vd,u.x).addScaledVector(_d,u.y).addScaledVector(Md,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};Er.getNormal(ml,gl,xl,f.normal),h.face=f,h.barycoord=u}return h}var Ha=class extends In{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ye,h=Ye,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pr=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mr=new ce,Sd=new ce,wl=[],wd=new wi,C0=new ce,Ta=new we,Ea=new Bi,ts=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,C0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),wd.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),Ea.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(Ea)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(n),t.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),Sd.multiplyMatrices(n,mr),Ta.matrixWorld=Sd,Ta.raycast(t,wl);for(let a=0,o=wl.length;a<o;a++){let l=wl[a];l.instanceId=r,l.object=this,e.push(l)}wl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(s*this.count),s,this.count,Mc,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new Bi,I0=new nt(.5,.5),Tl=new L,es=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-p,E-v).normalize(),s[1].setComponents(c+a,d+h,g+p,E+v).normalize(),s[2].setComponents(c+o,d+u,g+x,E+M).normalize(),s[3].setComponents(c-o,d-u,g-x,E-M).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,d-f,g-m,E-_).normalize();else if(s[4].setComponents(c-l,d-f,g-m,E-_).normalize(),e===Jn)s[5].setComponents(c+l,d+f,g+m,E+_).normalize();else if(e===Mr)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=I0.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Tl.x=s.normal.x>0?t.max.x:t.min.x,Tl.y=s.normal.y>0?t.max.y:t.min.y,Tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new ce,Jl=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Kl=class extends Ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ed=new ce,Eu=new ka,El=new Bi,Al=new L,Ga=class extends nn{constructor(t=new Ae,e=new Kl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(s),El.radius+=r,t.ray.intersectsSphere(El)===!1)return;Ed.copy(s).invert(),Eu.copy(t.ray).applyMatrix4(Ed);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);Al.fromBufferAttribute(u,m),Ad(Al,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)Al.fromBufferAttribute(u,p),Ad(Al,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ad(i,t,e,n,s,r,a){let o=Eu.distanceSqToPoint(i);if(o<e){let l=new L;Eu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Va=class extends In{constructor(t=[],e=Gi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Lr=class extends In{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends In{constructor(t,e,n=Xn,s,r,a,o=Ye,l=Ye,c,h=bi,u=1){if(h!==bi&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Wa=class extends ui{constructor(t,e=Xn,n=Gi,s,r,a=Ye,o=Ye,l,c=bi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xa=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Dn=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function p(x,m,g,v,M,_,E,w,y,S,D){let R=_/y,U=E/S,C=_/2,I=E/2,O=w/2,z=y+1,W=S+1,B=0,$=0,k=new L;for(let K=0;K<W;K++){let it=K*U-I;for(let ot=0;ot<z;ot++){let Ut=ot*R-C;k[x]=Ut*v,k[m]=it*M,k[g]=O,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[g]=w>0?1:-1,h.push(k.x,k.y,k.z),u.push(ot/y),u.push(1-K/S),B+=1}}for(let K=0;K<S;K++)for(let it=0;it<y;it++){let ot=f+it+z*K,Ut=f+it+z*(K+1),Z=f+(it+1)+z*(K+1),lt=f+(it+1)+z*K;l.push(ot,Ut,lt),l.push(Ut,Z,lt),$+=6}o.addGroup(d,$,D),d+=$,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Dr=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Nn=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function v(){let _=new L,E=new L,w=0,y=(e-t)/n;for(let S=0;S<=r;S++){let D=[],R=S/r,U=R*(e-t)+t;for(let C=0;C<=s;C++){let I=C/s,O=I*l+o,z=Math.sin(O),W=Math.cos(O);E.x=U*z,E.y=-R*n+m,E.z=U*W,u.push(E.x,E.y,E.z),_.set(z,y,W).normalize(),f.push(_.x,_.y,_.z),d.push(I,1-R),D.push(p++)}x.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let R=x[D][S],U=x[D+1][S],C=x[D+1][S+1],I=x[D][S+1];(t>0||D!==0)&&(h.push(R,U,I),w+=3),(e>0||D!==r-1)&&(h.push(U,C,I),w+=3)}c.addGroup(g,w,0),g+=w}function M(_){let E=p,w=new nt,y=new L,S=0,D=_===!0?t:e,R=_===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let U=p;for(let C=0;C<=s;C++){let O=C/s*l+o,z=Math.cos(O),W=Math.sin(O);y.x=D*W,y.y=m*R,y.z=D*z,u.push(y.x,y.y,y.z),f.push(0,R,0),w.x=z*.5+.5,w.y=W*.5*R+.5,d.push(w.x,w.y),p++}for(let C=0;C<s;C++){let I=E+C,O=U+C;_===!0?h.push(O,O+1,I):h.push(O+1,O,I),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Un=class i extends Nn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jl=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new L,_=new L,E=new L;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],_),d(e[w+2],E),l(M,_,E,v)}function l(v,M,_,E){let w=E+1,y=[];for(let S=0;S<=w;S++){y[S]=[];let D=v.clone().lerp(_,S/w),R=M.clone().lerp(_,S/w),U=w-S;for(let C=0;C<=U;C++)C===0&&S===w?y[S][C]=D:y[S][C]=D.clone().lerp(R,C/U)}for(let S=0;S<w;S++)for(let D=0;D<2*(w-S)-1;D++){let R=Math.floor(D/2);D%2===0?(f(y[S][R+1]),f(y[S+1][R]),f(y[S][R])):(f(y[S][R+1]),f(y[S+1][R+1]),f(y[S+1][R]))}}function c(v){let M=new L;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let v=new L;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(_,1-E)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],_=a[v+2],E=a[v+4],w=Math.max(M,_,E),y=Math.min(M,_,E);w>.9&&y<.1&&(M<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let v=new L,M=new L,_=new L,E=new L,w=new nt,y=new nt,S=new nt;for(let D=0,R=0;D<r.length;D+=9,R+=6){v.set(r[D+0],r[D+1],r[D+2]),M.set(r[D+3],r[D+4],r[D+5]),_.set(r[D+6],r[D+7],r[D+8]),w.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),E.copy(v).add(M).add(_).divideScalar(3);let U=m(E);x(w,R+0,v,U),x(y,R+2,M,U),x(S,R+4,_,U)}}function x(v,M,_,E){E<0&&v.x===1&&(a[M]=v.x-1),_.x===0&&_.z===0&&(a[M]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new nt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new ce;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Nr=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ql=class extends Nr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Rd=new L,Cd=new L,yu=new Qu,vu=new Qu,_u=new Qu,Ur=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Cd.subVectors(s[0],s[1]).add(s[0]),c=Cd);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Rd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),yu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),vu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),_u.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(yu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),vu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),_u.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(yu.calc(l),vu.calc(l),_u.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Id(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function P0(i,t){let e=1-i;return e*e*t}function L0(i,t){return 2*(1-i)*i*t}function D0(i,t){return i*i*t}function Ra(i,t,e,n){return P0(i,t)+L0(i,e)+D0(i,n)}function N0(i,t){let e=1-i;return e*e*e*t}function U0(i,t){let e=1-i;return 3*e*e*i*t}function F0(i,t){return 3*(1-i)*i*i*t}function z0(i,t){return i*i*i*t}function Ca(i,t,e,n,s){return N0(i,t)+U0(i,e)+F0(i,n)+z0(i,s)}var qa=class extends Gn{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ca(t,s.x,r.x,a.x,o.x),Ca(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tc=class extends Gn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ca(t,s.x,r.x,a.x,o.x),Ca(t,s.y,r.y,a.y,o.y),Ca(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends Gn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ec=class extends Gn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends Gn{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ra(t,s.x,r.x,a.x),Ra(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Gn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ra(t,s.x,r.x,a.x),Ra(t,s.y,r.y,a.y),Ra(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Id(o,l.x,c.x,h.x,u.x),Id(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},nc=Object.freeze({__proto__:null,ArcCurve:Ql,CatmullRomCurve3:Ur,CubicBezierCurve:qa,CubicBezierCurve3:tc,EllipseCurve:Nr,LineCurve:Ya,LineCurve3:ec,QuadraticBezierCurve:$a,QuadraticBezierCurve3:Za,SplineCurve:Ja}),ic=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new nc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ka=class extends ic{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ya(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new $a(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new qa(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ja(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Nr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fr=class extends Ka{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ka().fromJSON(s))}return this}};function O0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ap(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=V0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ja(r,a,e,o,l,c,0),a}function Ap(i,t,e,n,s){let r;if(s===tg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Pd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Pd(a/n|0,i[a],i[a+1],r);return r&&zr(r,r.next)&&(to(r),r=r.next),r}function Cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zr(e,e.next)||qe(e.prev,e,e.next)===0)){if(to(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ja(i,t,e,n,s,r,a){if(!i)return;!a&&r&&$0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?k0(i,n,s,r):B0(i)){t.push(l.i,i.i,c.i),to(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=H0(Cs(i),t),ja(i,t,e,n,s,r,2)):a===2&&G0(i,t,e,n,s,r):ja(Cs(i),t,e,n,s,r,1);break}}}function B0(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Aa(s,o,r,l,a,c,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function k0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),g=Au(d,p,t,e,n),v=Au(x,m,t,e,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=g&&_&&_.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Aa(o,h,l,u,c,f,M.x,M.y)&&qe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Aa(o,h,l,u,c,f,_.x,_.y)&&qe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Aa(o,h,l,u,c,f,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Aa(o,h,l,u,c,f,_.x,_.y)&&qe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function H0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!zr(n,s)&&Cp(n,e,e.next,s)&&Qa(n,s)&&Qa(s,n)&&(t.push(n.i,e.i,s.i),to(e),to(e.next),e=i=s),e=e.next}while(e!==i);return Cs(e)}function G0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&K0(a,o)){let l=Ip(a,o);a=Cs(a,a.next),l=Cs(l,l.next),ja(a,t,e,n,s,r,0),ja(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function V0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ap(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(J0(c))}s.sort(W0);for(let r=0;r<s.length;r++)e=X0(s[r],e);return e}function W0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function X0(i,t){let e=q0(i,t);if(!e)return t;let n=Ip(e,i);return Cs(n,n.next),Cs(e,e.next)}function q0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(zr(i,e))return e;do{if(zr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Rp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Qa(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Y0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Y0(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function $0(i,t,e,n){let s=i;do s.z===0&&(s.z=Au(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Z0(s)}function Z0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Au(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function J0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Aa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Rp(i,t,e,n,s,r,a,o)}function K0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!j0(i,t)&&(Qa(i,t)&&Qa(t,i)&&Q0(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||zr(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zr(i,t){return i.x===t.x&&i.y===t.y}function Cp(i,t,e,n){let s=Cl(qe(i,t,e)),r=Cl(qe(i,t,n)),a=Cl(qe(e,n,i)),o=Cl(qe(e,n,t));return!!(s!==r&&a!==o||s===0&&Rl(i,e,t)||r===0&&Rl(i,n,t)||a===0&&Rl(e,i,n)||o===0&&Rl(e,t,n))}function Rl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Cl(i){return i>0?1:i<0?-1:0}function j0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qa(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function Q0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ip(i,t){let e=Ru(i.i,i.x,i.y),n=Ru(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pd(i,t,e,n){let s=Ru(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ru(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cu=class{static triangulate(t,e,n=2){return O0(t,e,n)}},Rs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ld(t),Dd(n,t);let a=t.length;e.forEach(Ld);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Dd(n,e[l]);let o=Cu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ld(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Dd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var eo=class i extends Ae{constructor(t=new Fr([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:eg,M,_=!1,E,w,y,S;if(g){M=g.getSpacedPoints(h),_=!0,f=!1;let et=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,et),w=new L,y=new L,S=new L}f||(m=0,d=0,p=0,x=0);let D=o.extractPoints(c),R=D.shape,U=D.holes;!Rs.isClockWise(R)&&(R=R.reverse());for(let et=0,dt=U.length;et<dt;et++){let ht=U[et];Rs.isClockWise(ht)&&(U[et]=ht.reverse())}function I(et){let ht=10000000000000001e-36,At=et[0];for(let vt=1;vt<=et.length;vt++){let Kt=vt%et.length,Ft=et[Kt],re=Ft.x-At.x,fe=Ft.y-At.y,ve=re*re+fe*fe,F=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(At.x),Math.abs(At.y)),Qe=ht*F*F;if(ve<=Qe){et.splice(Kt,1),vt--;continue}At=Ft}}I(R),U.forEach(I);let O=U.length,z=R;for(let et=0;et<O;et++){let dt=U[et];R=R.concat(dt)}function W(et,dt,ht){return dt||Ht("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(dt,ht)}let B=R.length;function $(et,dt,ht){let At,vt,Kt,Ft=et.x-dt.x,re=et.y-dt.y,fe=ht.x-et.x,ve=ht.y-et.y,F=Ft*Ft+re*re,Qe=Ft*ve-re*fe;if(Math.abs(Qe)>Number.EPSILON){let ae=Math.sqrt(F),Ce=Math.sqrt(fe*fe+ve*ve),ut=dt.x-re/ae,Ze=dt.y+Ft/ae,kt=ht.x-ve/Ce,Xt=ht.y+fe/Ce,A=((kt-ut)*ve-(Xt-Ze)*fe)/(Ft*ve-re*fe);At=ut+Ft*A-et.x,vt=Ze+re*A-et.y;let b=At*At+vt*vt;if(b<=2)return new nt(At,vt);Kt=Math.sqrt(b/2)}else{let ae=!1;Ft>Number.EPSILON?fe>Number.EPSILON&&(ae=!0):Ft<-Number.EPSILON?fe<-Number.EPSILON&&(ae=!0):Math.sign(re)===Math.sign(ve)&&(ae=!0),ae?(At=-re,vt=Ft,Kt=Math.sqrt(F)):(At=Ft,vt=re,Kt=Math.sqrt(F/2))}return new nt(At/Kt,vt/Kt)}let k=[];for(let et=0,dt=z.length,ht=dt-1,At=et+1;et<dt;et++,ht++,At++)ht===dt&&(ht=0),At===dt&&(At=0),k[et]=$(z[et],z[ht],z[At]);let K=[],it,ot=k.concat();for(let et=0,dt=O;et<dt;et++){let ht=U[et];it=[];for(let At=0,vt=ht.length,Kt=vt-1,Ft=At+1;At<vt;At++,Kt++,Ft++)Kt===vt&&(Kt=0),Ft===vt&&(Ft=0),it[At]=$(ht[At],ht[Kt],ht[Ft]);K.push(it),ot=ot.concat(it)}let Ut;if(m===0)Ut=Rs.triangulateShape(z,U);else{let et=[],dt=[];for(let ht=0;ht<m;ht++){let At=ht/m,vt=d*Math.cos(At*Math.PI/2),Kt=p*Math.sin(At*Math.PI/2)+x;for(let Ft=0,re=z.length;Ft<re;Ft++){let fe=W(z[Ft],k[Ft],Kt);Ot(fe.x,fe.y,-vt),At===0&&et.push(fe)}for(let Ft=0,re=O;Ft<re;Ft++){let fe=U[Ft];it=K[Ft];let ve=[];for(let F=0,Qe=fe.length;F<Qe;F++){let ae=W(fe[F],it[F],Kt);Ot(ae.x,ae.y,-vt),At===0&&ve.push(ae)}At===0&&dt.push(ve)}}Ut=Rs.triangulateShape(et,dt)}let Z=Ut.length,lt=p+x;for(let et=0;et<B;et++){let dt=f?W(R[et],ot[et],lt):R[et];_?(y.copy(E.normals[0]).multiplyScalar(dt.x),w.copy(E.binormals[0]).multiplyScalar(dt.y),S.copy(M[0]).add(y).add(w),Ot(S.x,S.y,S.z)):Ot(dt.x,dt.y,0)}for(let et=1;et<=h;et++)for(let dt=0;dt<B;dt++){let ht=f?W(R[dt],ot[dt],lt):R[dt];_?(y.copy(E.normals[et]).multiplyScalar(ht.x),w.copy(E.binormals[et]).multiplyScalar(ht.y),S.copy(M[et]).add(y).add(w),Ot(S.x,S.y,S.z)):Ot(ht.x,ht.y,u/h*et)}for(let et=m-1;et>=0;et--){let dt=et/m,ht=d*Math.cos(dt*Math.PI/2),At=p*Math.sin(dt*Math.PI/2)+x;for(let vt=0,Kt=z.length;vt<Kt;vt++){let Ft=W(z[vt],k[vt],At);Ot(Ft.x,Ft.y,u+ht)}for(let vt=0,Kt=U.length;vt<Kt;vt++){let Ft=U[vt];it=K[vt];for(let re=0,fe=Ft.length;re<fe;re++){let ve=W(Ft[re],it[re],At);_?Ot(ve.x,ve.y+M[h-1].y,M[h-1].x+ht):Ot(ve.x,ve.y,u+ht)}}}St(),Dt();function St(){let et=s.length/3;if(f){let dt=0,ht=B*dt;for(let At=0;At<Z;At++){let vt=Ut[At];ze(vt[2]+ht,vt[1]+ht,vt[0]+ht)}dt=h+m*2,ht=B*dt;for(let At=0;At<Z;At++){let vt=Ut[At];ze(vt[0]+ht,vt[1]+ht,vt[2]+ht)}}else{for(let dt=0;dt<Z;dt++){let ht=Ut[dt];ze(ht[2],ht[1],ht[0])}for(let dt=0;dt<Z;dt++){let ht=Ut[dt];ze(ht[0]+B*h,ht[1]+B*h,ht[2]+B*h)}}n.addGroup(et,s.length/3-et,0)}function Dt(){let et=s.length/3,dt=0;mt(z,dt),dt+=z.length;for(let ht=0,At=U.length;ht<At;ht++){let vt=U[ht];mt(vt,dt),dt+=vt.length}n.addGroup(et,s.length/3-et,1)}function mt(et,dt){let ht=et.length;for(;--ht>=0;){let At=ht,vt=ht-1;vt<0&&(vt=et.length-1);for(let Kt=0,Ft=h+m*2;Kt<Ft;Kt++){let re=B*Kt,fe=B*(Kt+1),ve=dt+At+re,F=dt+vt+re,Qe=dt+vt+fe,ae=dt+At+fe;Bt(ve,F,Qe,ae)}}}function Ot(et,dt,ht){l.push(et),l.push(dt),l.push(ht)}function ze(et,dt,ht){ie(et),ie(dt),ie(ht);let At=s.length/3,vt=v.generateTopUV(n,s,At-3,At-2,At-1);ge(vt[0]),ge(vt[1]),ge(vt[2])}function Bt(et,dt,ht,At){ie(et),ie(dt),ie(At),ie(dt),ie(ht),ie(At);let vt=s.length/3,Kt=v.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);ge(Kt[0]),ge(Kt[1]),ge(Kt[3]),ge(Kt[1]),ge(Kt[2]),ge(Kt[3])}function ie(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function ge(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ng(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nc[s.type]().fromJSON(s)),new i(n,t.options)}},eg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,a),new nt(o,l),new nt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-u),new nt(f,1-p),new nt(x,1-g)]:[new nt(o,1-l),new nt(h,1-u),new nt(d,1-p),new nt(m,1-g)]}};function ng(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Or=class i extends jl{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fi=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-a;for(let M=0;M<c;M++){let _=M*u-r;p.push(_,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,_=v+c*(g+1),E=v+1+c*(g+1),w=v+1+c*g;d.push(M,_,w),d.push(_,E,w)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Br=class i extends Ae{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new L,p=new nt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,M=v,_=v+n+1,E=v+n+2,w=v+1;o.push(M,_,w),o.push(_,E,w)}}this.setIndex(o),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ki=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,f=new L,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,_=a+M*o,E=t*Math.cos(_),w=Math.sqrt(t*t-E*E),y=0;g===0&&a===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let D=S/e,R=s+D*r;u.x=-w*Math.cos(R),u.y=E,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(D+y,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],_=h[g][v],E=h[g+1][v],w=h[g+1][v+1];(g!==0||a>0)&&d.push(M,_,w),(g!==n-1||l<Math.PI)&&d.push(_,E,w)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ti=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new L,d=new L,p=new L;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,_=(s+1)*x+m;l.push(g,v,_),l.push(v,M,_)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var no=class i extends Ae{constructor(t=new Za(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new nt,h=new L,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),v(),g()}function m(M){h=t.getPointAt(M/e,h);let _=a.normals[M],E=a.binormals[M];for(let w=0;w<=s;w++){let y=w/s*Math.PI*2,S=Math.sin(y),D=-Math.cos(y);l.x=D*_.x+S*E.x,l.y=D*_.y+S*E.y,l.z=D*_.z+S*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){let E=(s+1)*(M-1)+(_-1),w=(s+1)*M+(_-1),y=(s+1)*M+_,S=(s+1)*(M-1)+_;p.push(E,w,S),p.push(w,y,S)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)c.x=M/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new nc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nd(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=zs(i[e]);for(let s in n)t[s]=n[s]}return t}function Nd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ig(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Wi={clone:zs,merge:Sn},sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sg,this.fragmentShader=rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=ig(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},kr=class extends Ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vn=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Is=class extends Vn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var sc=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rc=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Il(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ac=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wu:r=t,o=2*e-n;break;case Tu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wu:a=t,l=2*n-e;break;case Tu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+M*a[l+E]+_*a[u+E];return r}},oc=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},lc=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cc=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*f+p*2,v=u[g],M=u[g+1],_=t*f+p*2,E=h[_],w=h[_+1],y=og(n,e,v,E,s);r[p]=Pp(y,x,M,w,m)}return r}};function Pp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ag(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function og(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Pp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ag(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Il(t.settings)&&(n.settings={inTangents:gr(t.settings.inTangents,Array),outTangents:gr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ia:e=this.InterpolantFactoryMethodDiscrete;break;case Xl:e=this.InterpolantFactoryMethodLinear;break;case Nl:e=this.InterpolantFactoryMethodSmooth;break;case bu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return Xl;case this.InterpolantFactoryMethodSmooth:return Nl;case this.InterpolantFactoryMethodBezier:return bu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Il(this.settings)&&(Ud(this.settings.inTangents,t),Ud(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Il(this.settings)&&(Fd(this.settings.inTangents,t),Fd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&c0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Il(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ud(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Xl;var is=class extends Wn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ia;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};hc.prototype.ValueTypeName="color";var uc=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};uc.prototype.ValueTypeName="number";var fc=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},io=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Wn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Ia;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};dc.prototype.ValueTypeName="vector";var pc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lp=new pc,mc=class{constructor(t){this.manager=t!==void 0?t:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},so=class extends Hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mu=new ce,zd=new L,Od=new L,ro=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(zd),Od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Od),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Mu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Mr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pl=new L,Ll=new jn,_i=new L,ao=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pl,Ll,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,_i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Pl,Ll,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,_i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qi=new L,Bd=new nt,kd=new nt,bn=class extends ao{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ql*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($h*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ql*2*Math.atan(Math.tan($h*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Bd,kd),e.subVectors(kd,Bd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($h*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Iu=class extends ro{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},oo=class extends Hr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ps=class extends ao{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pu=class extends ro{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Pu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xr=-90,yr=1,Gr=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(xr,yr,t,e);s.layers=this.layers,this.add(s);let r=new bn(xr,yr,t,e);r.layers=this.layers,this.add(r);let a=new bn(xr,yr,t,e);a.layers=this.layers,this.add(a);let o=new bn(xr,yr,t,e);o.layers=this.layers,this.add(o);let l=new bn(xr,yr,t,e);l.layers=this.layers,this.add(l);let c=new bn(xr,yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gc=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},co=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=lg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function lg(){this._document.hidden===!1&&this.reset()}var ef="\\[\\]\\.:\\/",cg=new RegExp("["+ef+"]","g"),nf="[^"+ef+"]",hg="[^"+ef.replace("\\.","")+"]",ug=/((?:WC+[\/:])*)/.source.replace("WC",nf),fg=/(WCOD+)?/.source.replace("WCOD",hg),dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),mg=new RegExp("^"+ug+fg+dg+pg+"$"),gg=["material","materials","bones","map"],Dl=["__proto__","constructor","prototype"],Lu=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cg,"")}static parseTrackName(t){let e=mg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dl.includes(n)||Dl.includes(e.objectIndex)||Dl.includes(s)||Dl.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Lu;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K1=new Float32Array(1);var Du=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function sf(i,t,e,n){let s=xg(n);switch(e){case qu:return i*t;case Mc:return i*t/s.components*s.byteLength;case bc:return i*t/s.components*s.byteLength;case os:return i*t*2/s.components*s.byteLength;case Sc:return i*t*2/s.components*s.byteLength;case Yu:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case wc:return i*t*4/s.components*s.byteLength;case vo:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:case Rc:return Math.max(i,16)*Math.max(t,8)/4;case Tc:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case Cc:case Ic:case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pc:case So:case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zc:case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wo:case th:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xg(i){switch(i){case Fn:case Gu:return{byteLength:1,components:1};case Xr:case Vu:case an:return{byteLength:2,components:1};case vc:case _c:return{byteLength:2,components:4};case Xn:case yc:case Pn:return{byteLength:4,components:1};case Wu:case Xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sg(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tg=`#ifdef USE_ALPHAHASH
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
#endif`,Eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ig=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lg=`#ifdef USE_BATCHING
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
#endif`,Dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Og=`#ifdef USE_BUMPMAP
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yg=`#define PI 3.141592653589793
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
} // validated`,$g=`vec3 transformedNormal = objectNormal;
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
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ex=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,px=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,mx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_x=`PhysicalMaterial material;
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
#endif`,Mx=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,bx=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dx=`#if defined( USE_POINTS_UV )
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
#endif`,Nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`#ifdef USE_MORPHTARGETS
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
#endif`,kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qx=`#ifdef USE_NORMALMAP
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
#endif`,Yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ty=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ey=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ly=`float getShadowMask() {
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
}`,cy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hy=`#ifdef USE_SKINNING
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
#endif`,uy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,py=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,my=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,yy=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wy=`uniform sampler2D t2D;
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ey=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`#include <common>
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
}`,Iy=`#if DEPTH_PACKING == 3200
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
}`,Py=`#define DISTANCE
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
}`,Ly=`#define DISTANCE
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ny=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uy=`uniform float scale;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,zy=`#include <common>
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
}`,Oy=`uniform vec3 diffuse;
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
}`,By=`#define LAMBERT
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
}`,ky=`#define LAMBERT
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
}`,Hy=`#define MATCAP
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
}`,Gy=`#define MATCAP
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
}`,Vy=`#define NORMAL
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
}`,Wy=`#define NORMAL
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
}`,Xy=`#define PHONG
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
}`,qy=`#define PHONG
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
}`,Yy=`#define STANDARD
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
}`,$y=`#define STANDARD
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
}`,Zy=`#define TOON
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
}`,Jy=`#define TOON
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
}`,Ky=`uniform float size;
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
}`,jy=`uniform vec3 diffuse;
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
}`,Qy=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,ev=`uniform float rotation;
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
}`,nv=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:wg,alphahash_pars_fragment:Tg,alphamap_fragment:Eg,alphamap_pars_fragment:Ag,alphatest_fragment:Rg,alphatest_pars_fragment:Cg,aomap_fragment:Ig,aomap_pars_fragment:Pg,batching_pars_vertex:Lg,batching_vertex:Dg,begin_vertex:Ng,beginnormal_vertex:Ug,bsdfs:Fg,iridescence_fragment:zg,bumpmap_pars_fragment:Og,clipping_planes_fragment:Bg,clipping_planes_pars_fragment:kg,clipping_planes_pars_vertex:Hg,clipping_planes_vertex:Gg,color_fragment:Vg,color_pars_fragment:Wg,color_pars_vertex:Xg,color_vertex:qg,common:Yg,defaultnormal_vertex:$g,displacementmap_pars_vertex:Zg,displacementmap_vertex:Jg,emissivemap_fragment:Kg,emissivemap_pars_fragment:jg,colorspace_fragment:Qg,colorspace_pars_fragment:tx,envmap_fragment:ex,envmap_common_pars_fragment:nx,envmap_pars_fragment:ix,envmap_pars_vertex:sx,envmap_physical_pars_fragment:mx,envmap_vertex:rx,fog_vertex:ax,fog_pars_vertex:ox,fog_fragment:lx,fog_pars_fragment:cx,gradientmap_pars_fragment:hx,lightmap_pars_fragment:ux,lights_lambert_fragment:fx,lights_lambert_pars_fragment:dx,lights_pars_begin:px,lights_toon_fragment:gx,lights_toon_pars_fragment:xx,lights_phong_fragment:yx,lights_phong_pars_fragment:vx,lights_physical_fragment:_x,lights_physical_pars_fragment:Mx,lights_fragment_begin:bx,lights_fragment_maps:Sx,lights_fragment_end:wx,lightprobes_pars_fragment:Tx,logdepthbuf_fragment:Ex,logdepthbuf_pars_fragment:Ax,logdepthbuf_pars_vertex:Rx,logdepthbuf_vertex:Cx,map_fragment:Ix,map_pars_fragment:Px,map_particle_fragment:Lx,map_particle_pars_fragment:Dx,metalnessmap_fragment:Nx,metalnessmap_pars_fragment:Ux,morphinstance_vertex:Fx,morphcolor_vertex:zx,morphnormal_vertex:Ox,morphtarget_pars_vertex:Bx,morphtarget_vertex:kx,normal_fragment_begin:Hx,normal_fragment_maps:Gx,normal_pars_fragment:Vx,normal_pars_vertex:Wx,normal_vertex:Xx,normalmap_pars_fragment:qx,clearcoat_normal_fragment_begin:Yx,clearcoat_normal_fragment_maps:$x,clearcoat_pars_fragment:Zx,iridescence_pars_fragment:Jx,opaque_fragment:Kx,packing:jx,premultiplied_alpha_fragment:Qx,project_vertex:ty,dithering_fragment:ey,dithering_pars_fragment:ny,roughnessmap_fragment:iy,roughnessmap_pars_fragment:sy,shadowmap_pars_fragment:ry,shadowmap_pars_vertex:ay,shadowmap_vertex:oy,shadowmask_pars_fragment:ly,skinbase_vertex:cy,skinning_pars_vertex:hy,skinning_vertex:uy,skinnormal_vertex:fy,specularmap_fragment:dy,specularmap_pars_fragment:py,tonemapping_fragment:my,tonemapping_pars_fragment:gy,transmission_fragment:xy,transmission_pars_fragment:yy,uv_pars_fragment:vy,uv_pars_vertex:_y,uv_vertex:My,worldpos_vertex:by,background_vert:Sy,background_frag:wy,backgroundCube_vert:Ty,backgroundCube_frag:Ey,cube_vert:Ay,cube_frag:Ry,depth_vert:Cy,depth_frag:Iy,distance_vert:Py,distance_frag:Ly,equirect_vert:Dy,equirect_frag:Ny,linedashed_vert:Uy,linedashed_frag:Fy,meshbasic_vert:zy,meshbasic_frag:Oy,meshlambert_vert:By,meshlambert_frag:ky,meshmatcap_vert:Hy,meshmatcap_frag:Gy,meshnormal_vert:Vy,meshnormal_frag:Wy,meshphong_vert:Xy,meshphong_frag:qy,meshphysical_vert:Yy,meshphysical_frag:$y,meshtoon_vert:Zy,meshtoon_frag:Jy,points_vert:Ky,points_frag:jy,shadow_vert:Qy,shadow_frag:tv,sprite_vert:ev,sprite_frag:nv},Ao=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Va(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Dn(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Hi});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===Us&&(e.minFilter=Cn),new Gr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ah=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Gr(1,10,null),this._boxMesh=new we(new Dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Gi||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=Np(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Np(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oh(i,t,e){return new Ao(i,{minFilter:Us,generateMipmaps:t,type:an,colorSpace:Pa,depthBuffer:e})}function $r(i,t,e){return new Ge({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:dn,blending:Hi,depthTest:!1,depthWrite:!1})}function Dp(i){return $r(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Np(i){return $r(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var iv=256,Up=256,sv=512,of=class{constructor(t){this._cubeMapGenerator=new ah(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nh(6/r),16),iv),o=Math.min(2*a,Up),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=oh(a,!1,!1),n.texture.minFilter=Cn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=rv());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gi||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(nh(s),Up),sv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function rv(){return $r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var wt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Pi={basic:{uniforms:Sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Sn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Sn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Sn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Sn([wt.points,wt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Sn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Sn([wt.common,wt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Sn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Sn([wt.sprite,wt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Sn([wt.common,wt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Sn([wt.lights,wt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Pi.physical={uniforms:Sn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var sh={r:0,b:0,g:0},av=new ce,em=new $t;em.set(-1,0,0,0,1,0,0,0,1);function ov(i,t,e,n,s,r){let a=new Pt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function x(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let y=w.mapping;(y===Gi||y===as||y===xo||y===yo)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(E):w=t.get(w)}return w}function m(E){let w=E.background,y=d.get(E);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(E,y));let S=E.backgroundBlurriness;if(y.texture!==w||y.version!==w.pmremVersion||y.blurriness!==S){let D=w.image;if(!(D&&(w.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new of(i)),y.renderTarget=p.fromTexture(w,S,y.renderTarget),y.texture!==w&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),w.addEventListener("dispose",y.onTextureDispose),y.texture=w),y.version=w.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function g(E){let w=!1,y=x(E);y===null?M(a,o):y&&y.isColor&&(M(y,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,w){let y=x(w);y&&y.isCubeTexture?(c===void 0&&(c=new we(new Dn(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:zs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(av.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(em),c.material.toneMapped=le.getTransfer(y.colorSpace)!==_e,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new we(new fi(2,2),new Ge({name:"BackgroundMaterial",uniforms:zs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=le.getTransfer(y.colorSpace)!==_e,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function M(E,w){E.getRGB(sh,tf(i)),e.buffers.color.setClear(sh.r,sh.g,sh.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,M(a,o)},render:g,addToRenderList:v,dispose:_}}function lv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(U,C,I,O,z){let W=!1,B=u(U,O,I,C);r!==B&&(r=B,c(r.object)),W=d(U,O,I,z),W&&p(U,O,I,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(U,C,I,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,C,I,O){let z=O.wireframe===!0,W=n[C.id];W===void 0&&(W={},n[C.id]=W);let B=U.isInstancedMesh===!0?U.id:0,$=W[B];$===void 0&&($={},W[B]=$);let k=$[I.id];k===void 0&&(k={},$[I.id]=k);let K=k[z];return K===void 0&&(K=f(l()),k[z]=K),K}function f(U){let C=[],I=[],O=[];for(let z=0;z<e;z++)C[z]=0,I[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:O,object:U,attributes:{},index:null}}function d(U,C,I,O){let z=r.attributes,W=C.attributes,B=0,$=I.getAttributes();for(let k in $)if($[k].location>=0){let it=z[k],ot=W[k];if(ot===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor)),it===void 0||it.attribute!==ot||ot&&it.data!==ot.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function p(U,C,I,O){let z={},W=C.attributes,B=0,$=I.getAttributes();for(let k in $)if($[k].location>=0){let it=W[k];it===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(it=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(it=U.instanceColor));let ot={};ot.attribute=it,it&&it.data&&(ot.data=it.data),z[k]=ot,B++}r.attributes=z,r.attributesNum=B,r.index=O}function x(){let U=r.newAttributes;for(let C=0,I=U.length;C<I;C++)U[C]=0}function m(U){g(U,0)}function g(U,C){let I=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;I[U]=1,O[U]===0&&(i.enableVertexAttribArray(U),O[U]=1),z[U]!==C&&(i.vertexAttribDivisor(U,C),z[U]=C)}function v(){let U=r.newAttributes,C=r.enabledAttributes;for(let I=0,O=C.length;I<O;I++)C[I]!==U[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function M(U,C,I,O,z,W,B){B===!0?i.vertexAttribIPointer(U,C,I,z,W):i.vertexAttribPointer(U,C,I,O,z,W)}function _(U,C,I,O){x();let z=O.attributes,W=I.getAttributes(),B=C.defaultAttributeValues;for(let $ in W){let k=W[$];if(k.location>=0){let K=z[$];if(K===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),K!==void 0){let it=K.normalized,ot=K.itemSize,Ut=t.get(K);if(Ut===void 0)continue;let Z=Ut.buffer,lt=Ut.type,St=Ut.bytesPerElement,Dt=lt===i.INT||lt===i.UNSIGNED_INT||K.gpuType===yc;if(K.isInterleavedBufferAttribute){let mt=K.data,Ot=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ze=K.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Bt=0;Bt<k.locationSize;Bt++)g(k.location+Bt,mt.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Bt=0;Bt<k.locationSize;Bt++)m(k.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Bt=0;Bt<k.locationSize;Bt++)M(k.location+Bt,ot/k.locationSize,lt,it,Ot*St,(ze+ot/k.locationSize*Bt)*St,Dt)}else{if(K.isInstancedBufferAttribute){for(let mt=0;mt<k.locationSize;mt++)g(k.location+mt,K.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let mt=0;mt<k.locationSize;mt++)m(k.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let mt=0;mt<k.locationSize;mt++)M(k.location+mt,ot/k.locationSize,lt,it,ot*St,ot/k.locationSize*mt*St,Dt)}}else if(B!==void 0){let it=B[$];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(k.location,it);break;case 3:i.vertexAttrib3fv(k.location,it);break;case 4:i.vertexAttrib4fv(k.location,it);break;default:i.vertexAttrib1fv(k.location,it)}}}}v()}function E(){D();for(let U in n){let C=n[U];for(let I in C){let O=C[I];for(let z in O){let W=O[z];for(let B in W)h(W[B].object),delete W[B];delete O[z]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let C=n[U.id];for(let I in C){let O=C[I];for(let z in O){let W=O[z];for(let B in W)h(W[B].object),delete W[B];delete O[z]}}delete n[U.id]}function y(U){for(let C in n){let I=n[C];for(let O in I){let z=I[O];if(z[U.id]===void 0)continue;let W=z[U.id];for(let B in W)h(W[B].object),delete W[B];delete z[U.id]}}}function S(U){for(let C in n){let I=n[C],O=U.isInstancedMesh===!0?U.id:0,z=I[O];if(z!==void 0){for(let W in z){let B=z[W];for(let $ in B)h(B[$].object),delete B[$];delete z[W]}delete I[O],Object.keys(I).length===0&&delete n[C]}}}function D(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function cv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==di&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===an&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Fn&&y!==Pn&&!S&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:w}}function uv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new hi,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,_=g.clippingState||null;l.value=_,_=h(p,f,M,d);for(let E=0;E!==M;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=d;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Fp=256,fv=3,dv=20,nm=256,im=16,pv=3,mv=new L,gv=new Pt,Yr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ah(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=mv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(gv));let m=new Gr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fp,nh(t))}_fromTexture(t,e){t.mapping===Gi||t.mapping===as?this._setSize(t.image.length===0?Fp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=oh(t,!1,!1),n=Math.log2(t)-fv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xv(),this._integrationMaterial=yv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/im);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-pv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(nm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function xv(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yv(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:im}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vv(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function _v(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===xo||d===yo)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Ao(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===xo||d===yo,x=d===Gi||d===as;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Yr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Yr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===xo?f.mapping=Gi:d===yo&&(f.mapping=as),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Mv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function bv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,M=m.count>=65535?Rr:Ar,_=new M(Math.ceil(v/3)*6,1),E=_.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,D=0;S<v;S+=3){let R=y[S+0],U=y[S+1],C=y[S+2];E[D++]=R,E[D++]=U,E[D++]=U,E[D++]=C,E[D++]=C,E[D++]=R}}else{g=m.version;for(let y=0,S=0;y<v;y+=3){let D=y+0,R=y+1,U=y+2;E[S++]=D,E[S++]=R,E[S++]=R,E[S++]=U,E[S++]=U,E[S++]=D}}_.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,_)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Sv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Tv(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let D=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*E*4*u),y=new Ua(w,_,E,u);y.type=Pn,y.needsUpdate=!0;let S=M*4;for(let R=0;R<u;R++){let U=m[R],C=g[R],I=v[R],O=_*E*4*R;for(let z=0;z<U.count;z++){let W=z*S;d===!0&&(s.fromBufferAttribute(U,z),w[O+W+0]=s.x,w[O+W+1]=s.y,w[O+W+2]=s.z,w[O+W+3]=0),p===!0&&(s.fromBufferAttribute(C,z),w[O+W+4]=s.x,w[O+W+5]=s.y,w[O+W+6]=s.z,w[O+W+7]=0),x===!0&&(s.fromBufferAttribute(I,z),w[O+W+8]=s.x,w[O+W+9]=s.y,w[O+W+10]=s.z,w[O+W+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new nt(_,E)},n.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ev(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Av={[ho]:"LINEAR_TONE_MAPPING",[uo]:"REINHARD_TONE_MAPPING",[fo]:"CINEON_TONE_MAPPING",[po]:"ACES_FILMIC_TONE_MAPPING",[go]:"AGX_TONE_MAPPING",[Ns]:"NEUTRAL_TONE_MAPPING",[mo]:"CUSTOM_TONE_MAPPING"};function Rv(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ae;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let u=new kr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new we(h,u),d=new Ps(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],_=!1,E=performance.now();this.setSize=function(w,y){a.setSize(w,y),o!==null&&o.setSize(w,y),l!==null&&l.setSize(w,y);for(let S=0;S<M.length;S++){let D=M[S];D.setSize&&D.setSize(w,y)}},this.setEffects=function(w){M=w,_=M.length>0&&M[0].isRenderPass===!0;let y=a.width,S=a.height;M.length>0&&o===null&&(o=new Ke(y,S,{type:an,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(y,S,{type:an,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&M.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new ui(y,S),r===!0&&(c.format=Ci,c.type=Fs)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<M.length;R++){let U=M[R];U.setSize&&U.setSize(y,S),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(w,y){if(m||w.toneMapping===Ri&&M.length===0)return!1;if(v=y,y!==null){let S=y.width,D=y.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return _===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Ri,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=g,m=!0;let y=performance.now(),S=(y-E)/1e3;E=y;let D=a,R=o;for(let U=0;U<M.length;U++){let C=M[U];C.enabled!==!1&&(C.render(w,R,D,S),C.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},le.getTransfer(p)===_e&&(u.defines.SRGB_TRANSFER="");let U=Av[x];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,w.setRenderTarget(v),w.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var sm=new In,rm=new ui(1,1),am=new Wa(1),om=new Ua,lm=new Zl,cm=new Va,zp=[],Op=[],Bp=new Float32Array(16),kp=new Float32Array(9),Hp=new Float32Array(4);function Zr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zp[s];if(r===void 0&&(r=new Float32Array(s),zp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ch(i,t){let e=Op[t];e===void 0&&(e=new Int32Array(t),Op[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function Dv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Hp.set(n),i.uniformMatrix2fv(this.addr,!1,Hp),ln(e,n)}}function Nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;kp.set(n),i.uniformMatrix3fv(this.addr,!1,kp),ln(e,n)}}function Uv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Bp.set(n),i.uniformMatrix4fv(this.addr,!1,Bp),ln(e,n)}}function Fv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function kv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function hh(i){return i.version===0&&(i.compareFunction=Ju,i.needsUpdate=!0),i}function Wv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hh(rm):r=sm,e.setTexture2D(t||r,s)}function Xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lm,s)}function qv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hh(am):r=cm,e.setTextureCube(t||r,s)}function Yv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||om,s)}function $v(i){switch(i){case 5126:return Cv;case 35664:return Iv;case 35665:return Pv;case 35666:return Lv;case 35674:return Dv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return zv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return Hv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}function Zv(i,t){i.uniform1fv(this.addr,t)}function Jv(i,t){let e=Zr(t,this.size,2);i.uniform2fv(this.addr,e)}function Kv(i,t){let e=Zr(t,this.size,3);i.uniform3fv(this.addr,e)}function jv(i,t){let e=Zr(t,this.size,4);i.uniform4fv(this.addr,e)}function Qv(i,t){let e=Zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function t_(i,t){let e=Zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function e_(i,t){let e=Zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function n_(i,t){i.uniform1iv(this.addr,t)}function i_(i,t){i.uniform2iv(this.addr,t)}function s_(i,t){i.uniform3iv(this.addr,t)}function r_(i,t){i.uniform4iv(this.addr,t)}function a_(i,t){i.uniform1uiv(this.addr,t)}function o_(i,t){i.uniform2uiv(this.addr,t)}function l_(i,t){i.uniform3uiv(this.addr,t)}function c_(i,t){i.uniform4uiv(this.addr,t)}function h_(i,t,e){let n=this.cache,s=t.length,r=ch(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=hh(rm):a=sm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function u_(i,t,e){let n=this.cache,s=t.length,r=ch(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lm,r[a])}function f_(i,t,e){let n=this.cache,s=t.length,r=ch(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=hh(am):a=cm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function d_(i,t,e){let n=this.cache,s=t.length,r=ch(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||om,r[a])}function p_(i){switch(i){case 5126:return Zv;case 35664:return Jv;case 35665:return Kv;case 35666:return jv;case 35674:return Qv;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return a_;case 36294:return o_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}var lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$v(e.type)}},cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p_(e.type)}},hf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},rf=/(\w+)(\])?(\[|\.)?/g;function Gp(i,t){i.seq.push(t),i.map[t.id]=t}function m_(i,t,e){let n=i.name,s=n.length;for(rf.lastIndex=0;;){let r=rf.exec(n),a=rf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gp(e,c===void 0?new lf(o,i,t):new cf(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new hf(o),Gp(e,u)),e=u}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);m_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Vp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var g_=37297,x_=0;function y_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Wp=new $t;function v_(i){le._getMatrix(Wp,le.workingColorSpace,i);let t=`mat3( ${Wp.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case La:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+y_(i.getShaderSource(t),o)}else return r}function __(i,t){let e=v_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M_={[ho]:"Linear",[uo]:"Reinhard",[fo]:"Cineon",[po]:"ACESFilmic",[go]:"AgX",[Ns]:"Neutral",[mo]:"Custom"};function b_(i,t){let e=M_[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rh=new L;function S_(){le.getLuminanceCoefficients(rh);let i=rh.x.toFixed(4),t=rh.y.toFixed(4),e=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function T_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Eo(i){return i!==""}function qp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(i){return i.replace(A_,R_)}function R_(i,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uf(e)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $p(i){return i.replace(C_,I_)}function I_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var P_={[Ls]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function L_(i){return P_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D_={[as]:"ENVMAP_MODE_REFRACTION"};function N_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":D_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U_={[Bu]:"ENVMAP_BLENDING_MULTIPLY",[lp]:"ENVMAP_BLENDING_MIX",[cp]:"ENVMAP_BLENDING_ADD"};function F_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U_[i.combine]||"ENVMAP_BLENDING_NONE"}function z_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=L_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=N_(e),u=F_(e),f=w_(e),d=T_(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Eo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Eo).join(`
`),m.length>0&&(m+=`
`)):(x=[Zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),m=[Zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?ee.tonemapping_pars_fragment:"",e.toneMapping!==Ri?b_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,__("linearToOutputTexel",e.outputColorSpace),S_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Eo).join(`
`)),a=uf(a),a=qp(a,e),a=Yp(a,e),o=uf(o),o=qp(o,e),o=Yp(o,e),a=$p(a),o=$p(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,_=Vp(s,s.VERTEX_SHADER,v),E=Vp(s,s.FRAGMENT_SHADER,M);s.attachShader(p,_),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(E)||"",O=U.trim(),z=C.trim(),W=I.trim(),B=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,E);else{let k=Xp(s,_,"vertex"),K=Xp(s,E,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+k+`
`+K)}else O!==""?Vt("WebGLProgram: Program Info Log:",O):(z===""||W==="")&&($=!1);$&&(R.diagnostics={runnable:B,programLog:O,vertexShader:{log:z,prefix:x},fragmentShader:{log:W,prefix:m}})}s.deleteShader(_),s.deleteShader(E),y=new qr(s,p),S=E_(s,p)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,g_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var O_=0,ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new df(t),e.set(t,n)),n}},df=class{constructor(t){this.id=O_++,this.code=t,this.usedTimes=0}};function B_(i){return i===os||i===So||i===wo}function k_(i,t,e,n,s,r){let a=new Fa,o=new ff,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,D,R,U,C){let I=R.fog,O=U.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=t.get(y.envMap||z,W),$=f[y.type],k=n.precision;y.precision!==null&&(k=n.getMaxPrecision(y.precision),k!==y.precision&&Vt("WebGLProgram.getParameters:",y.precision,"not supported, using",k,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,it=K!==void 0?K.length:0,ot=0;O.morphAttributes.position!==void 0&&(ot=1),O.morphAttributes.normal!==void 0&&(ot=2),O.morphAttributes.color!==void 0&&(ot=3);let Ut,Z,lt,St;if($){let bt=Pi[$];Ut=bt.vertexShader,Z=bt.fragmentShader}else{Ut=y.vertexShader,Z=y.fragmentShader;let bt=o.getVertexShaderStage(y),te=o.getFragmentShaderStage(y);o.update(y,bt,te),lt=bt.id,St=te.id}let Dt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ot=U.isInstancedMesh===!0,ze=U.isBatchedMesh===!0,Bt=!!y.map,ie=!!y.matcap,ge=!!B,et=ge&&B.isPMREMTexture===!0,dt=!!y.aoMap,ht=!!y.lightMap,At=!!y.bumpMap&&y.wireframe===!1,vt=!!y.normalMap,Kt=!!y.displacementMap,Ft=!!y.emissiveMap,re=!!y.metalnessMap,fe=!!y.roughnessMap,ve=y.anisotropy>0,F=y.clearcoat>0,Qe=y.diffuseRoughness>0,ae=y.dispersion>0,Ce=y.retroreflectivity>0,ut=y.iridescence>0,Ze=y.sheen>0,kt=y.transmission>0,Xt=ve&&!!y.anisotropyMap,A=F&&!!y.clearcoatMap,b=F&&!!y.clearcoatNormalMap,H=F&&!!y.clearcoatRoughnessMap,st=Qe&&!!y.diffuseRoughnessMap,tt=ut&&!!y.iridescenceMap,ft=ut&&!!y.iridescenceThicknessMap,gt=Ze&&!!y.sheenColorMap,j=Ze&&!!y.sheenRoughnessMap,Q=!!y.specularMap,pt=!!y.specularColorMap,Rt=!!y.specularIntensityMap,P=kt&&!!y.transmissionMap,J=kt&&!!y.thicknessMap,rt=!!y.gradientMap,ct=!!y.alphaMap,_t=y.alphaTest>0,Mt=!!y.alphaHash,Gt=!!y.extensions,at=Ri;y.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(at=i.toneMapping);let Qt=et?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Nt={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:Ut,fragmentShader:Z,defines:y.defines,customVertexShaderID:lt,customFragmentShaderID:St,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:k,batching:ze,batchingColor:ze&&U._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&U.instanceColor!==null,instancingMorph:Ot&&U.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Bt,matcap:ie,envMap:ge,envMapMode:ge&&B.mapping,envMapPMREM:et,envMapMaxLod:et?Qt.length-1:null,envMapSize:et?Qt[0].width:null,aoMap:dt,lightMap:ht,bumpMap:At,normalMap:vt,displacementMap:Kt,emissiveMap:Ft,normalMapObjectSpace:vt&&y.normalMapType===fp,normalMapTangentSpace:vt&&y.normalMapType===eh,packedNormalMap:vt&&y.normalMapType===eh&&B_(y.normalMap.format),metalnessMap:re,roughnessMap:fe,anisotropy:ve,anisotropyMap:Xt,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:Qe,diffuseRoughnessMap:st,dispersion:ae,retroreflection:Ce,iridescence:ut,iridescenceMap:tt,iridescenceThicknessMap:ft,sheen:Ze,sheenColorMap:gt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:pt,specularIntensityMap:Rt,transmission:kt,transmissionMap:P,thicknessMap:J,gradientMap:rt,opaque:y.transparent===!1&&y.blending===Wr&&y.alphaToCoverage===!1,alphaMap:ct,alphaTest:_t,alphaHash:Mt,combine:y.combine,mapUv:Bt&&d(y.map.channel),aoMapUv:dt&&d(y.aoMap.channel),lightMapUv:ht&&d(y.lightMap.channel),bumpMapUv:At&&d(y.bumpMap.channel),normalMapUv:vt&&d(y.normalMap.channel),displacementMapUv:Kt&&d(y.displacementMap.channel),emissiveMapUv:Ft&&d(y.emissiveMap.channel),metalnessMapUv:re&&d(y.metalnessMap.channel),roughnessMapUv:fe&&d(y.roughnessMap.channel),anisotropyMapUv:Xt&&d(y.anisotropyMap.channel),clearcoatMapUv:A&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(y.sheenRoughnessMap.channel),specularMapUv:Q&&d(y.specularMap.channel),specularColorMapUv:pt&&d(y.specularColorMap.channel),specularIntensityMapUv:Rt&&d(y.specularIntensityMap.channel),transmissionMapUv:P&&d(y.transmissionMap.channel),thicknessMapUv:J&&d(y.thicknessMap.channel),alphaMapUv:ct&&d(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(vt||ve),vertexNormals:!!O.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Bt||ct),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||O.attributes.normal===void 0&&vt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ot,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Bt&&y.map.isVideoTexture===!0&&le.getTransfer(y.map.colorSpace)===_e,decodeVideoTextureEmissive:Ft&&y.emissiveMap.isVideoTexture===!0&&le.getTransfer(y.emissiveMap.colorSpace)===_e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ei,flipSided:y.side===dn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Gt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&y.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)S.push(D),S.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let S=f[y.type],D;if(S){let R=Pi[S];D=Wi.clone(R.uniforms)}else D=y.uniforms;return D}function M(y,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new z_(i,S,y,s),c.push(D),h.set(S,D)),D}function _(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:w}}function H_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function G_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function l(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(f,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(f,d,p,x,m,g){let v=o(f,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||G_),n.length>1&&n.sort(d||Jp),s.length>1&&s.sort(d||Jp)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function V_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Kp,i.set(n,[a])):s>=r.length?(a=new Kp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function W_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Pt};break;case"SpotLight":e={position:new L,direction:new L,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function X_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var q_=0;function Y_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $_(i){let t=new W_,e=X_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ce,a=new ce;function o(c){let h=0,u=0,f=0,d=0,p=0,x=0,m=0,g=0,v=0,M=0,_=0,E=0,w=0,y=0,S=0,D=0;c.sort(Y_);for(let U=0,C=c.length;U<C;U++){let I=c[U],O=I.color,z=I.intensity,W=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===os?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*z,u+=O.g*z,f+=O.b*z;else if(I.isSunLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let k=I.shadow,K=e.get(I);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=B;let it=k.getViewportCount();for(let ot=0;ot<it;ot++)n.sunShadowMatrix[x+ot]=k.getMatrix(ot),n.sunShadowCascade[x+ot]=k._cascadeData[ot];x+=it,p++}n.sun[d]=$,d++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let k=I.shadow,K=e.get(I);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=$,m++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(O).multiplyScalar(z),$.distance=W,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[v]=$;let k=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,k.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[v]=k.matrix,I.castShadow){let K=e.get(I);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=B,y++}v++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(O).multiplyScalar(z),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=$,M++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let k=I.shadow,K=e.get(I);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,K.shadowCameraNear=k.camera.near,K.shadowCameraFar=k.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=$,g++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(z),$.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[_]=$,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==M||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==y||R.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=M,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=y,R.numSpotMaps=S,n.version=q_++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let _=c[v];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(_.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function jp(i){let t=new $_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Z_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new jp(i),t.set(s,[o])):r>=a.length?(o=new jp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,j_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Q_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Qp=new ce,To=new L,af=new L;function t1(i,t,e){let n=new es,s=new nt,r=new nt,a=new Pe,o=new sc,l=new rc,c={},h=e.maxTextureSize,u={[rs]:dn,[dn]:rs,[Ei]:Ei},f=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:J_,fragmentShader:K_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ae;p.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new we(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ls;let g=this.type;this.render=function(w,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Vd&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ls);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Hi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=g!==this.type;I&&y.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=w.length;O<z;O++){let W=w[O],B=W.shadow;if(B===void 0){Vt("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let $=B.getFrameExtents();s.multiply($),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,B.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Vr){if(W.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ke(s.x,s.y,{format:os,type:an,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new ui(s.x,s.y,Pn),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=bi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ye,B.map.depthTexture.magFilter=Ye}else W.isPointLight?(B.map=new Ao(s.x),B.map.depthTexture=new Wa(s.x,Xn)):(B.map=new Ke(s.x,s.y),B.map.depthTexture=new ui(s.x,s.y,Xn)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=bi,this.type===Ls?(B.map.depthTexture.compareFunction=k?Zu:$u,B.map.depthTexture.minFilter=Cn,B.map.depthTexture.magFilter=Cn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ye,B.map.depthTexture.magFilter=Ye);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,S);let it=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let ot=0;ot<K;ot++){let Ut=B.getCamera(ot);if(W.isPointLight){let Z=B.camera,lt=B.matrix,St=W.distance||Z.far;St!==Z.far&&(Z.far=St,Z.updateProjectionMatrix()),To.setFromMatrixPosition(W.matrixWorld),Z.position.copy(To),af.copy(Z.position),af.add(j_[ot]),Z.up.copy(Q_[ot]),Z.lookAt(af),Z.updateMatrixWorld(),lt.makeTranslation(-To.x,-To.y,-To.z),Qp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Qp,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(ot);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),C.viewport(a)}n=B.getFrustum(ot),_(y,S,Ut,W,it,this.type)}B.isPointLightShadow!==!0&&this.type===Vr&&v(B,S),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(D,R,U)};function v(w,y){let S=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ke(s.x,s.y,{format:os,type:an}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(y,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(y,null,S,d,x,null)}function M(w,y,S,D){let R=null,U=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)R=U;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=R.uuid,I=y.uuid,O=c[C];O===void 0&&(O={},c[C]=O);let z=O[I];z===void 0&&(z=R.clone(),O[I]=z,y.addEventListener("dispose",E)),R=z}if(R.visible=y.visible,R.wireframe=y.wireframe,D===Vr?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:u[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let C=i.properties.get(R);C.light=S}return R}function _(w,y,S,D,R,U){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===Vr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let O=t.update(w),z=w.material;if(Array.isArray(z)){let W=O.groups;for(let B=0,$=W.length;B<$;B++){let k=W[B],K=z[k.materialIndex];if(K&&K.visible){let it=M(w,K,D,U);w.onBeforeShadow(i,w,y,S,O,it,k),i.renderBufferDirect(S,null,O,it,w,k),w.onAfterShadow(i,w,y,S,O,it,k)}}}else if(z.visible){let W=M(w,z,D,U);w.onBeforeShadow(i,w,y,S,O,W,null),i.renderBufferDirect(S,null,O,W,w,null),w.onAfterShadow(i,w,y,S,O,W,null)}}let I=w.children;for(let O=0,z=I.length;O<z;O++)_(I[O],y,S,D,R,U)}function E(w){w.target.removeEventListener("dispose",E);for(let S in c){let D=c[S],R=w.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function e1(i,t){function e(){let P=!1,J=new Pe,rt=null,ct=new Pe(0,0,0,0);return{setMask:function(_t){rt!==_t&&!P&&(i.colorMask(_t,_t,_t,_t),rt=_t)},setLocked:function(_t){P=_t},setClear:function(_t,Mt,Gt,at,Qt){Qt===!0&&(_t*=at,Mt*=at,Gt*=at),J.set(_t,Mt,Gt,at),ct.equals(J)===!1&&(i.clearColor(_t,Mt,Gt,at),ct.copy(J))},reset:function(){P=!1,rt=null,ct.set(-1,0,0,0)}}}function n(){let P=!1,J=!1,rt=null,ct=null,_t=null;return{setReversed:function(Mt){if(J!==Mt){let Gt=t.get("EXT_clip_control");Mt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),J=Mt;let at=_t;_t=null,this.setClear(at)}},getReversed:function(){return J},setTest:function(Mt){Mt?mt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(Mt){rt!==Mt&&!P&&(i.depthMask(Mt),rt=Mt)},setFunc:function(Mt){if(J&&(Mt=bp[Mt]),ct!==Mt){switch(Mt){case Fl:i.depthFunc(i.NEVER);break;case zl:i.depthFunc(i.ALWAYS);break;case Ol:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Bl:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case Hl:i.depthFunc(i.GREATER);break;case Gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Mt}},setLocked:function(Mt){P=Mt},setClear:function(Mt){_t!==Mt&&(_t=Mt,J&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){P=!1,rt=null,ct=null,_t=null,J=!1}}}function s(){let P=!1,J=null,rt=null,ct=null,_t=null,Mt=null,Gt=null,at=null,Qt=null;return{setTest:function(Nt){P||(Nt?mt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Nt){J!==Nt&&!P&&(i.stencilMask(Nt),J=Nt)},setFunc:function(Nt,bt,te){(rt!==Nt||ct!==bt||_t!==te)&&(i.stencilFunc(Nt,bt,te),rt=Nt,ct=bt,_t=te)},setOp:function(Nt,bt,te){(Mt!==Nt||Gt!==bt||at!==te)&&(i.stencilOp(Nt,bt,te),Mt=Nt,Gt=bt,at=te)},setLocked:function(Nt){P=Nt},setClear:function(Nt){Qt!==Nt&&(i.clearStencil(Nt),Qt=Nt)},reset:function(){P=!1,J=null,rt=null,ct=null,_t=null,Mt=null,Gt=null,at=null,Qt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,E=null,w=null,y=null,S=new Pt(0,0,0),D=0,R=!1,U=null,C=null,I=null,O=null,z=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=$>=2);let K=null,it={},ot=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Z=new Pe().fromArray(ot),lt=new Pe().fromArray(Ut);function St(P,J,rt,ct){let _t=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(P,Mt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<rt;Gt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(J+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return Mt}let Dt={};Dt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(_r),vt(!1),Kt(Nu),mt(i.CULL_FACE),ht(Hi);function mt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ot(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function ze(P,J){return P===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===J&&f[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),f[i.DRAW_FRAMEBUFFER]=J,f[i.READ_FRAMEBUFFER]=J,!0):f[P]===J?!1:(i.bindFramebuffer(P,J),f[P]=J,!0)}function Bt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),f[P]||null}function ie(P,J){let rt=p,ct=!1;if(P){rt=d.get(J),rt===void 0&&(rt=[],d.set(J,rt));let _t=P.textures;if(rt.length!==_t.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Gt=_t.length;Mt<Gt;Mt++)rt[Mt]=i.COLOR_ATTACHMENT0+Mt;rt.length=_t.length,ct=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ct=!0);ct&&i.drawBuffers(rt)}function ge(P){return x!==P?(i.useProgram(P),x=P,!0):!1}let et={[Ds]:i.FUNC_ADD,[Xd]:i.FUNC_SUBTRACT,[qd]:i.FUNC_REVERSE_SUBTRACT};et[Yd]=i.MIN,et[$d]=i.MAX;let dt={[Zd]:i.ZERO,[Jd]:i.ONE,[Kd]:i.SRC_COLOR,[zu]:i.SRC_ALPHA,[ip]:i.SRC_ALPHA_SATURATE,[ep]:i.DST_COLOR,[Qd]:i.DST_ALPHA,[jd]:i.ONE_MINUS_SRC_COLOR,[Ou]:i.ONE_MINUS_SRC_ALPHA,[np]:i.ONE_MINUS_DST_COLOR,[tp]:i.ONE_MINUS_DST_ALPHA,[sp]:i.CONSTANT_COLOR,[rp]:i.ONE_MINUS_CONSTANT_COLOR,[ap]:i.CONSTANT_ALPHA,[op]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(P,J,rt,ct,_t,Mt,Gt,at,Qt,Nt){if(P===Hi){m===!0&&(Ot(i.BLEND),m=!1);return}if(m===!1&&(mt(i.BLEND),m=!0),P!==Wd){if(P!==g||Nt!==R){if((v!==Ds||E!==Ds)&&(i.blendEquation(i.FUNC_ADD),v=Ds,E=Ds),Nt)switch(P){case Wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ai:i.blendFunc(i.ONE,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",P);break}else switch(P){case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uu:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",P);break}M=null,_=null,w=null,y=null,S.set(0,0,0),D=0,g=P,R=Nt}return}_t=_t||J,Mt=Mt||rt,Gt=Gt||ct,(J!==v||_t!==E)&&(i.blendEquationSeparate(et[J],et[_t]),v=J,E=_t),(rt!==M||ct!==_||Mt!==w||Gt!==y)&&(i.blendFuncSeparate(dt[rt],dt[ct],dt[Mt],dt[Gt]),M=rt,_=ct,w=Mt,y=Gt),(at.equals(S)===!1||Qt!==D)&&(i.blendColor(at.r,at.g,at.b,Qt),S.copy(at),D=Qt),g=P,R=!1}function At(P,J){P.side===Ei?Ot(i.CULL_FACE):mt(i.CULL_FACE);let rt=P.side===dn;J&&(rt=!rt),vt(rt),P.blending===Wr&&P.transparent===!1?ht(Hi):ht(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ct=P.stencilWrite;o.setTest(ct),ct&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),re(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function Kt(P){P!==Hd?(mt(i.CULL_FACE),P!==C&&(P===Nu?i.cullFace(i.BACK):P===Gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),C=P}function Ft(P){P!==I&&(B&&i.lineWidth(P),I=P)}function re(P,J,rt){P?(mt(i.POLYGON_OFFSET_FILL),(O!==J||z!==rt)&&(O=J,z=rt,a.getReversed()&&(J=-J,rt=-rt),i.polygonOffset(J,rt))):Ot(i.POLYGON_OFFSET_FILL)}function fe(P){P?mt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function ve(P){P===void 0&&(P=i.TEXTURE0+W-1),K!==P&&(i.activeTexture(P),K=P)}function F(P,J,rt){rt===void 0&&(K===null?rt=i.TEXTURE0+W-1:rt=K);let ct=it[rt];ct===void 0&&(ct={type:void 0,texture:void 0},it[rt]=ct),(ct.type!==P||ct.texture!==J)&&(K!==rt&&(i.activeTexture(rt),K=rt),i.bindTexture(P,J||Dt[P]),ct.type=P,ct.texture=J)}function Qe(){let P=it[K];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function ut(){try{i.texSubImage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function Ze(){try{i.texSubImage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function A(){try{i.texStorage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function b(){try{i.texStorage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function H(){try{i.texImage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function st(){try{i.texImage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function tt(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function ft(P,J){u[P]!==J&&(i.pixelStorei(P,J),u[P]=J)}function gt(P){Z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function j(P){lt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),lt.copy(P))}function Q(P,J){let rt=c.get(J);rt===void 0&&(rt=new WeakMap,c.set(J,rt));let ct=rt.get(P);ct===void 0&&(ct=i.getUniformBlockIndex(J,P.name),i.uniformBlockBinding(J,ct,ct),rt.set(P,ct))}function pt(P,J,rt){let _t=c.get(J).get(P);l[_t]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,rt),l[_t]=rt)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,it={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,E=null,w=null,y=null,S=new Pt(0,0,0),D=0,R=!1,U=null,C=null,I=null,O=null,z=null,Z.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ot,bindFramebuffer:ze,getBoundFramebuffer:Bt,drawBuffers:ie,useProgram:ge,setBlending:ht,setMaterial:At,setFlipSided:vt,setCullFace:Kt,setLineWidth:Ft,setPolygonOffset:re,setScissorTest:fe,activeTexture:ve,bindTexture:F,unbindTexture:Qe,compressedTexImage2D:ae,compressedTexImage3D:Ce,texImage2D:H,texImage3D:st,pixelStorei:ft,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:pt,texStorage2D:A,texStorage3D:b,texSubImage2D:ut,texSubImage3D:Ze,compressedTexSubImage2D:kt,compressedTexSubImage3D:Xt,scissor:gt,viewport:j,reset:Rt}}function n1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return m?new OffscreenCanvas(A,b):Da("canvas")}function v(A,b,H){let st=1,tt=Xt(A);if((tt.width>H||tt.height>H)&&(st=H/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ft=Math.floor(st*tt.width),gt=Math.floor(st*tt.height);f===void 0&&(f=g(ft,gt));let j=b?g(ft,gt):f;return j.width=ft,j.height=gt,j.getContext("2d").drawImage(A,0,0,ft,gt),Vt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ft+"x"+gt+")."),j}else return"data"in A&&Vt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function M(A){return A.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function _(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,b,H,st,tt,ft=!1){if(A!==null){if(i[A]!==void 0)return i[A];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let gt;st&&(gt=t.get("EXT_texture_norm16"),gt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8),H===i.UNSIGNED_SHORT&&gt&&(j=gt.R16_EXT),H===i.SHORT&&gt&&(j=gt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),b===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8),H===i.UNSIGNED_SHORT&&gt&&(j=gt.RG16_EXT),H===i.SHORT&&gt&&(j=gt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_SHORT&&gt&&(j=gt.RGB16_EXT),H===i.SHORT&&gt&&(j=gt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let Q=ft?La:le.getTransfer(tt);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=Q===_e?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&gt&&(j=gt.RGBA16_EXT),H===i.SHORT&&gt&&(j=gt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(A,b){let H;return A?b===null||b===Xn||b===Fs?H=i.DEPTH24_STENCIL8:b===Pn?H=i.DEPTH32F_STENCIL8:b===Xr&&(H=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xn||b===Fs?H=i.DEPTH_COMPONENT24:b===Pn?H=i.DEPTH_COMPONENT32F:b===Xr&&(H=i.DEPTH_COMPONENT16),H}function S(A,b){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ye&&A.minFilter!==Cn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function D(A){let b=new WeakRef(A);n.get(A).__ref=b,p.add(b),x.register(A,b,b)}function R(A){let b=n.get(A).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function U(A){I(A.target)}function C(A){O(A.target)}function I(A){A.removeEventListener("dispose",U),R(A),W(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function O(A){A.removeEventListener("dispose",C),R(A),$(A)}function z(){for(let A of p){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):I(b))}p.clear(),u.clear()}function W(A){let b=n.get(A);if(b.__webglInit===void 0)return;let H=A.source,st=d.get(H);if(st){let tt=st[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&B(A),Object.keys(st).length===0&&d.delete(H)}n.remove(A)}function B(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let H=A.source,st=d.get(H);delete st[b.__cacheKey],a.memory.textures--}function $(A){let b=n.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&I(H),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let ft=0;ft<b.__webglFramebuffer[tt].length;ft++)i.deleteFramebuffer(b.__webglFramebuffer[tt][ft]);else i.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[tt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let st=A.textures;for(let tt=0,ft=st.length;tt<ft;tt++){let gt=n.get(st[tt]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(st[tt])}n.remove(A)}let k=0;function K(){k=0}function it(){return k}function ot(A){k=A}function Ut(){let A=k;return A>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,A}function Z(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function lt(A,b){let H=n.get(A);if(A.isVideoTexture&&Ze(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let st=A.image;if(st===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(H,A,b);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function St(A,b){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ht(H,A,b);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function Dt(A,b){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ht(H,A,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function mt(A,b){let H=n.get(A);if(A.version>0&&H.__version!==A.version){At(H,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let Ot={[Vl]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Wl]:i.MIRRORED_REPEAT},ze={[Ye]:i.NEAREST,[xc]:i.NEAREST_MIPMAP_NEAREST,[Hu]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[hp]:i.LINEAR_MIPMAP_NEAREST,[Us]:i.LINEAR_MIPMAP_LINEAR},Bt={[pp]:i.NEVER,[Ju]:i.ALWAYS,[mp]:i.LESS,[$u]:i.LEQUAL,[gp]:i.EQUAL,[Zu]:i.GEQUAL,[xp]:i.GREATER,[yp]:i.NOTEQUAL};function ie(A,b){let H=b.magFilter,st=b.minFilter;if(b.type===Pn&&b.format!==bi&&b.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((H!==Ye||st!==Ye&&st!==xc)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ye,st=st!==Ye&&st!==Cn&&b.mipmaps.length>0?xc:Ye),i.texParameteri(A,i.TEXTURE_WRAP_S,Ot[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ot[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ot[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ze[H]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ze[st]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Bt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ye||b.minFilter!==Hu&&b.minFilter!==Us||b.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ge(A,b){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",U),D(b));let st=b.source,tt=d.get(st);tt===void 0&&(tt={},d.set(st,tt));let ft=Z(b);if(ft!==A.__cacheKey){tt[ft]===void 0&&(tt[ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[ft].usedTimes++;let gt=tt[A.__cacheKey];gt!==void 0&&(tt[A.__cacheKey].usedTimes--,gt.usedTimes===0&&B(b)),A.__cacheKey=ft,A.__webglTexture=tt[ft].texture}return H}function et(A,b,H){return Math.floor(Math.floor(A/H)/b)}function dt(A,b,H,st){let ft=A.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,st,b.data);else{ft.sort((Rt,P)=>Rt.start-P.start);let gt=0;for(let Rt=1;Rt<ft.length;Rt++){let P=ft[gt],J=ft[Rt],rt=P.start+P.count,ct=et(J.start,b.width,4),_t=et(P.start,b.width,4);J.start<=rt+1&&ct===_t&&et(J.start+J.count-1,b.width,4)===ct?P.count=Math.max(P.count,J.start+J.count-P.start):(++gt,ft[gt]=J)}ft.length=gt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Rt=0,P=ft.length;Rt<P;Rt++){let J=ft[Rt],rt=Math.floor(J.start/4),ct=Math.ceil(J.count/4),_t=rt%b.width,Mt=Math.floor(rt/b.width),Gt=ct,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Mt,Gt,at,H,st,b.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function ht(A,b,H){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);let tt=ge(A,b),ft=b.source;e.bindTexture(st,A.__webglTexture,i.TEXTURE0+H);let gt=n.get(ft);if(ft.version!==gt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let at=le.getPrimaries(le.workingColorSpace),Qt=b.colorSpace===Vi?null:le.getPrimaries(b.colorSpace),Nt=b.colorSpace===Vi||at===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=v(b.image,!1,s.maxTextureSize);Q=kt(b,Q);let pt=r.convert(b.format,b.colorSpace),Rt=r.convert(b.type),P=w(b.internalFormat,pt,Rt,b.normalized,b.colorSpace,b.isVideoTexture);ie(st,b);let J,rt=b.mipmaps,ct=b.isVideoTexture!==!0,_t=gt.__version===void 0||tt===!0,Mt=ft.dataReady,Gt=S(b,Q);if(b.isDepthTexture)P=y(b.format===Ci,b.type),_t&&(ct?e.texStorage2D(i.TEXTURE_2D,1,P,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,P,Q.width,Q.height,0,pt,Rt,null));else if(b.isDataTexture)if(rt.length>0){ct&&_t&&e.texStorage2D(i.TEXTURE_2D,Gt,P,rt[0].width,rt[0].height);for(let at=0,Qt=rt.length;at<Qt;at++)J=rt[at],ct?Mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,J.width,J.height,pt,Rt,J.data):e.texImage2D(i.TEXTURE_2D,at,P,J.width,J.height,0,pt,Rt,J.data);b.generateMipmaps=!1}else ct?(_t&&e.texStorage2D(i.TEXTURE_2D,Gt,P,Q.width,Q.height),Mt&&dt(b,Q,pt,Rt)):e.texImage2D(i.TEXTURE_2D,0,P,Q.width,Q.height,0,pt,Rt,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ct&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,P,rt[0].width,rt[0].height,Q.depth);for(let at=0,Qt=rt.length;at<Qt;at++)if(J=rt[at],b.format!==di)if(pt!==null)if(ct){if(Mt)if(b.layerUpdates.size>0){let Nt=sf(J.width,J.height,b.format,b.type);for(let bt of b.layerUpdates){let te=J.data.subarray(bt*Nt/J.data.BYTES_PER_ELEMENT,(bt+1)*Nt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,bt,J.width,J.height,1,pt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,Q.depth,pt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,P,J.width,J.height,Q.depth,0,J.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,Q.depth,pt,Rt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,P,J.width,J.height,Q.depth,0,pt,Rt,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ct&&_t&&e.texStorage2D(i.TEXTURE_2D,Gt,P,rt[0].width,rt[0].height);for(let at=0,Qt=rt.length;at<Qt;at++)J=rt[at],b.format!==di?pt!==null?ct?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,J.width,J.height,pt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,at,P,J.width,J.height,0,J.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,J.width,J.height,pt,Rt,J.data):e.texImage2D(i.TEXTURE_2D,at,P,J.width,J.height,0,pt,Rt,J.data)}else if(b.isDataArrayTexture)if(ct){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,P,Q.width,Q.height,Q.depth),Mt)if(b.layerUpdates.size>0){let at=sf(Q.width,Q.height,b.format,b.type);for(let Qt of b.layerUpdates){let Nt=Q.data.subarray(Qt*at/Q.data.BYTES_PER_ELEMENT,(Qt+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,Q.width,Q.height,1,pt,Rt,Nt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,Rt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,Q.width,Q.height,Q.depth,0,pt,Rt,Q.data);else if(b.isData3DTexture)ct?(_t&&e.texStorage3D(i.TEXTURE_3D,Gt,P,Q.width,Q.height,Q.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,Rt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,P,Q.width,Q.height,Q.depth,0,pt,Rt,Q.data);else if(b.isFramebufferTexture){if(_t)if(ct)e.texStorage2D(i.TEXTURE_2D,Gt,P,Q.width,Q.height);else{let at=Q.width,Qt=Q.height;for(let Nt=0;Nt<Gt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,P,at,Qt,0,pt,Rt,null),at>>=1,Qt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==at){at.appendChild(Q),u.add(b),at.onpaint=te=>{let tn=te.changedElements;for(let si of u)tn.includes(si.image)&&(si.needsUpdate=!0)},at.requestPaint();return}let Qt;try{Qt=at.getElementImageDefaultSize(Q)}catch(te){if(te.name!=="InvalidStateError")throw te;at.requestPaint();return}let Nt=Math.ceil(Qt.width),bt=Math.ceil(Qt.height);if(Nt===0||bt===0)return;(_t||A.__width!==Nt||A.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Nt,A.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Nt,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ct&&_t){let at=Xt(rt[0]);e.texStorage2D(i.TEXTURE_2D,Gt,P,at.width,at.height)}for(let at=0,Qt=rt.length;at<Qt;at++)J=rt[at],ct?Mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,pt,Rt,J):e.texImage2D(i.TEXTURE_2D,at,P,pt,Rt,J);b.generateMipmaps=!1}else if(ct){if(_t){let at=Xt(Q);e.texStorage2D(i.TEXTURE_2D,Gt,P,at.width,at.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Rt,Q)}else e.texImage2D(i.TEXTURE_2D,0,P,pt,Rt,Q);M(b)&&b.mipmapsAutoUpdate===!0&&_(st),gt.__version=ft.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function At(A,b,H){if(b.image.length!==6)return;let st=ge(A,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let ft=n.get(tt);if(tt.version!==ft.__version||st===!0){e.activeTexture(i.TEXTURE0+H);let gt=le.getPrimaries(le.workingColorSpace),j=b.colorSpace===Vi?null:le.getPrimaries(b.colorSpace),Q=b.colorSpace===Vi||gt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pt=b.isCompressedTexture||b.image[0].isCompressedTexture,Rt=b.image[0]&&b.image[0].isDataTexture,P=[];for(let bt=0;bt<6;bt++)!pt&&!Rt?P[bt]=v(b.image[bt],!0,s.maxCubemapSize):P[bt]=Rt?b.image[bt].image:b.image[bt],P[bt]=kt(b,P[bt]);let J=P[0],rt=r.convert(b.format,b.colorSpace),ct=r.convert(b.type),_t=w(b.internalFormat,rt,ct,b.normalized,b.colorSpace),Mt=b.isVideoTexture!==!0,Gt=ft.__version===void 0||st===!0,at=tt.dataReady,Qt=S(b,J);ie(i.TEXTURE_CUBE_MAP,b);let Nt;if(b.isDepthTexture){if(_t=y(b.format===Ci,b.type),Gt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,J.width,J.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,J.width,J.height,0,rt,ct,null)}else if(pt){Mt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,_t,J.width,J.height);for(let bt=0;bt<6;bt++){Nt=P[bt].mipmaps;for(let te=0;te<Nt.length;te++){let tn=Nt[te];b.format!==di?rt!==null?Mt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,0,0,tn.width,tn.height,rt,tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,_t,tn.width,tn.height,0,tn.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,0,0,tn.width,tn.height,rt,ct,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,_t,tn.width,tn.height,0,rt,ct,tn.data)}}}else{if(Nt=b.mipmaps,Mt&&Gt){Nt.length>0&&Qt++;let bt=Xt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,_t,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Rt){Mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,P[bt].width,P[bt].height,rt,ct,P[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,P[bt].width,P[bt].height,0,rt,ct,P[bt].data);for(let te=0;te<Nt.length;te++){let si=Nt[te].image[bt].image;Mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,0,0,si.width,si.height,rt,ct,si.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,_t,si.width,si.height,0,rt,ct,si.data)}}else{Mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,rt,ct,P[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,rt,ct,P[bt]);for(let te=0;te<Nt.length;te++){let tn=Nt[te];Mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,0,0,rt,ct,tn.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,_t,rt,ct,tn.image[bt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ft.__version=tt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function vt(A,b,H,st,tt,ft){let gt=r.convert(H.format,H.colorSpace),j=r.convert(H.type),Q=w(H.internalFormat,gt,j,H.normalized,H.colorSpace),pt=n.get(b),Rt=n.get(H);if(Rt.__renderTarget=b,!pt.__hasExternalTextures){let P=Math.max(1,b.width>>ft),J=Math.max(1,b.height>>ft);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ft,Q,P,J,b.depth,0,gt,j,null):e.texImage2D(tt,ft,Q,P,J,0,gt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ut(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,tt,Rt.__webglTexture,0,Ce(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,tt,Rt.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(A,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let st=b.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ft=y(b.stencilBuffer,tt),gt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(b),ft,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(b),ft,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ft,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,A)}else{let st=b.textures;for(let tt=0;tt<st.length;tt++){let ft=st[tt],gt=r.convert(ft.format,ft.colorSpace),j=r.convert(ft.type),Q=w(ft.internalFormat,gt,j,ft.normalized,ft.colorSpace);ut(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(b),Q,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(A,b,H){let st=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(b.depthTexture);tt.__renderTarget=b;let ft=st?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||ft.width!==b.width||ft.height!==b.height)&&(ft.width=b.width,ft.height=b.height,b.depthTexture.needsUpdate=!0),st?mt(b.depthTexture,0):lt(b.depthTexture,0);let gt=tt.__webglTexture,j=Ce(b),Q=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,pt=b.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===bi)ut(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,Q,gt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pt,Q,gt,0);else if(b.depthTexture.format===Ci)ut(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,Q,gt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pt,Q,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(A){let b=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let st=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=st}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let st=0;st<6;st++)Ft(b.__webglFramebuffer[st],A,st);else A.texture.mipmaps.length>0?Ft(b.__webglFramebuffer[0],A,0):Ft(b.__webglFramebuffer,A,0);else if(H){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=i.createRenderbuffer(),Kt(b.__webglDepthbuffer[st],A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ft)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Kt(b.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(A,b,H){let st=n.get(A);b!==void 0&&vt(st.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&re(A)}function ve(A){let b=A.texture,H=n.get(A),st=n.get(b);A.addEventListener("dispose",C),D(A);let tt=A.textures,ft=A.isWebGLCubeRenderTarget===!0,gt=tt.length>1;if(gt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,a.memory.textures++),ft){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)H.__webglFramebuffer[j][Q]=i.createFramebuffer()}else H.__webglFramebuffer[j]=i.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)H.__webglFramebuffer[j]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(gt)for(let j=0,Q=tt.length;j<Q;j++){let pt=n.get(tt[j]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ut(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let Q=tt[j];H.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let pt=r.convert(Q.format,Q.colorSpace),Rt=r.convert(Q.type),P=w(Q.internalFormat,pt,Rt,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),J=Ce(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,P,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,H.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),ie(i.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)vt(H.__webglFramebuffer[j][Q],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else vt(H.__webglFramebuffer[j],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(b)?_(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let j=0,Q=tt.length;j<Q;j++){let pt=tt[j],Rt=n.get(pt),P=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Rt.__webglTexture),ie(P,pt),vt(H.__webglFramebuffer,A,pt,i.COLOR_ATTACHMENT0+j,P,0),M(pt)&&_(P)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,st.__webglTexture),ie(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)vt(H.__webglFramebuffer[Q],A,b,i.COLOR_ATTACHMENT0,j,Q);else vt(H.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,j,0);M(b)?_(j):b.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&re(A)}function F(A){let b=A.textures;for(let H=0,st=b.length;H<st;H++){let tt=b[H];if(M(tt)&&tt.mipmapsAutoUpdate===!0){let ft=E(A),gt=n.get(tt).__webglTexture;e.bindTexture(ft,gt),_(ft),e.unbindTexture()}}}let Qe=[];function ae(A){if(A.samples>0){if(ut(A)===!1){let b=A.textures,H=A.width,st=A.height,tt=i.COLOR_BUFFER_BIT,ft=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(A),j=b.length>1;if(j)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Rt=n.get(b[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,H,st,0,0,H,st,tt,i.NEAREST),l===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+pt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Qe.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Rt=n.get(b[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ce(A){return Math.min(s.maxSamples,A.samples)}function ut(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ze(A){let b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function kt(A,b){let H=A.colorSpace,st=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Pa&&H!==Vi&&(le.getTransfer(H)===_e?(st!==di||tt!==Fn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",H)),b}function Xt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=K,this.getTextureUnits=it,this.setTextureUnits=ot,this.setTexture2D=lt,this.setTexture2DArray=St,this.setTexture3D=Dt,this.setTextureCube=mt,this.rebindTextures=fe,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ut,this.dispose=z}function i1(i,t){function e(n,s=Vi){let r,a=le.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gu)return i.BYTE;if(n===Vu)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===yc)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===qu)return i.ALPHA;if(n===Yu)return i.RGB;if(n===di)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===Mc)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===os)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===vo||n===_o||n===Mo||n===bo)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===Ec||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===So||n===Nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Ic)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lc)return r.COMPRESSED_R11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===So)return r.COMPRESSED_RG11_EAC;if(n===Nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uc||n===Fc||n===zc||n===Oc||n===Bc||n===kc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===$c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zc||n===Jc||n===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zc)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Qc||n===wo||n===th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var s1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ge({vertexShader:s1,fragmentShader:r1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mf=class extends Si{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new pf,g={},v=e.getContextAttributes(),M=null,_=null,E=[],w=[],y=new nt,S=null,D=null,R=new bn;R.viewport=new Pe;let U=new bn;U.viewport=new Pe;let C=[R,U],I=new gc,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let lt=E[Z];return lt===void 0&&(lt=new wr,E[Z]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Z){let lt=E[Z];return lt===void 0&&(lt=new wr,E[Z]=lt),lt.getGripSpace()},this.getHand=function(Z){let lt=E[Z];return lt===void 0&&(lt=new wr,E[Z]=lt),lt.getHandSpace()};function W(Z){let lt=w.indexOf(Z.inputSource);if(lt===-1)return;let St=E[lt];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||a),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<E.length;Z++){let lt=w[Z];lt!==null&&(w[Z]=null,E[Z].disconnect(lt))}O=null,z=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,_=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Dt=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?Ci:bi,Dt=v.stencil?Fs:Xn);let Ot={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ke(f.textureWidth,f.textureHeight,{format:di,type:Fn,depthTexture:new ui(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ke(d.framebufferWidth,d.framebufferHeight,{format:di,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(Z){for(let lt=0;lt<Z.removed.length;lt++){let St=Z.removed[lt],Dt=w.indexOf(St);Dt>=0&&(w[Dt]=null,E[Dt].disconnect(St))}for(let lt=0;lt<Z.added.length;lt++){let St=Z.added[lt],Dt=w.indexOf(St);if(Dt===-1){for(let Ot=0;Ot<E.length;Ot++)if(Ot>=w.length){w.push(St),Dt=Ot;break}else if(w[Ot]===null){w[Ot]=St,Dt=Ot;break}if(Dt===-1)break}let mt=E[Dt];mt&&mt.connect(St)}}function k(Z,lt){lt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(lt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let lt=Z.near,St=Z.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),I.near=U.near=R.near=lt,I.far=U.far=R.far=St,(O!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,z=I.far),I.layers.mask=Z.layers.mask|6,R.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;let Dt=Z.parent,mt=I.cameras;k(I,Dt);for(let Ot=0;Ot<mt.length;Ot++)k(mt[Ot],Dt);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,I,Dt)};function K(Z,lt,St){St===null?Z.matrix.copy(lt.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(lt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ql*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Z){return g[Z]};let it=null;function ot(Z,lt){if(h=lt.getViewerPose(c||a),p=lt,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Dt=!1;St.length!==I.cameras.length&&(I.cameras.length=0,Dt=!0);for(let Bt=0;Bt<St.length;Bt++){let ie=St[Bt],ge=null;if(d!==null)ge=d.getViewport(ie);else{let dt=u.getViewSubImage(f,ie);ge=dt.viewport,Bt===0&&(t.setRenderTargetTextures(_,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(_))}let et=C[Bt];et===void 0&&(et=new bn,et.layers.enable(Bt),et.viewport=new Pe,C[Bt]=et),et.matrix.fromArray(ie.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ie.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(ge.x,ge.y,ge.width,ge.height),Bt===0&&(I.matrix.copy(et.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Dt===!0&&I.cameras.push(et)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Bt=u.getDepthInformation(St[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Bt=0;Bt<St.length;Bt++){let ie=St[Bt].camera;if(ie){let ge=g[ie];ge||(ge=new Xa,g[ie]=ge);let et=u.getCameraImage(ie);ge.sourceTexture=et}}}}for(let St=0;St<E.length;St++){let Dt=w[St],mt=E[St];Dt!==null&&mt!==void 0&&mt.update(Dt,lt,c||a)}it&&it(Z,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let Ut=new tm;Ut.setAnimationLoop(ot),this.setAnimationLoop=function(Z){it=Z},this.dispose=function(){}}},a1=new ce,hm=new $t;hm.set(-1,0,0,0,1,0,0,0,1);function o1(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,tf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l1(i,t,e,n){let s={},r={};function a(v,M){let _=M.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,M){let _=s[v.id];_===void 0&&(p(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(v,E);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let M=i.createBuffer(),_=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],_=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,y=_.length;w<y;w++){let S=_[w];if(Array.isArray(S))for(let D=0,R=S.length;D<R;D++)h(S[D],w,D,E);else h(S,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,_,E){if(f(v,M,_,E)===!0){let w=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let D=0;D<y.length;D++){let R=y[D],U=x(R,!0);u(R,v.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function f(v,M,_,E){let w=v.value,y=M+"_"+_;if(Array.isArray(w)){E[y]===void 0&&(E[y]=[]);let S=E[y],D=!1;for(let R=0;R<w.length;R++)d(w[R],S,R)===!0&&(D=!0);return D}return d(w,E,y)}function d(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let E=M[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let M=v.uniforms,_=0,E=16;for(let y=0,S=M.length;y<S;y++){let D=Array.isArray(M[y])?M[y]:[M[y]];for(let R=0,U=D.length;R<U;R++){let C=D[R],I=Array.isArray(C.value)?C.value:[C.value],O=Array.isArray(M[y])||Array.isArray(C.value),z=_;for(let B=0,$=I.length;B<$;B++){let k=I[B],K=x(k,O),it=_%E,ot=it%K.boundary,Ut=it+ot;_+=ot,Ut!==0&&E-Ut<K.storage&&(_+=E-Ut),B===0&&(z=_),_+=K.storage}let W=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new W((_-z)/Float32Array.BYTES_PER_ELEMENT),C.__offset=z}}let w=_%E;return w>0&&(_+=E-w),v.__size=_,v.__cache={},this}function x(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var c1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function h1(){return Ii===null&&(Ii=new Ha(c1,16,16,os,an),Ii.name="DFG_LUT",Ii.minFilter=Cn,Ii.magFilter=Cn,Ii.wrapS=Mi,Ii.wrapT=Mi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var lh=class{constructor(t={}){let{canvas:e=vp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Fn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([wc,Sc,bc]),g=new Set([Fn,Xn,Xr,Fs,vc,_c]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,y=[],S=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,C=null,I=null,O=null,z=null;this._outputColorSpace=Rn;let W=0,B=0,$=null,k=-1,K=null,it=new Pe,ot=new Pe,Ut=null,Z=new Pt(0),lt=0,St=e.width,Dt=e.height,mt=1,Ot=null,ze=null,Bt=new Pe(0,0,St,Dt),ie=new Pe(0,0,St,Dt),ge=!1,et=new es,dt=new Jl,ht=!1,At=!1,vt=new ce,Kt=new L,Ft=new Pe,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function ve(){return $===null?mt:1}let F=n;function Qe(T,N){return e.getContext(T,N)}let ae,Ce,ut,Ze,kt,Xt,A,b,H,st,tt,ft,gt,j,Q,pt,Rt,P,J,rt,ct,_t,Mt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),F===null){let N="webgl2";if(F=Qe(N,T),F===null)throw Qe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(T){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Ht("WebGLRenderer: "+T.message),T}function Gt(){ae=new Mv(F),ae.init(),ct=new i1(F,ae),Ce=new hv(F,ae,t,ct),ut=new e1(F,ae),Ce.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),I=F.createFramebuffer(),O=F.createFramebuffer(),z=F.createFramebuffer(),Ze=new wv(F),kt=new H_,Xt=new n1(F,ae,ut,kt,Ce,ct,Ze),A=new _v(R),b=new Sg(F),_t=new lv(F,b),H=new bv(F,b,Ze,_t),st=new Ev(F,H,b,_t,Ze),P=new Tv(F,Ce,Xt),Q=new uv(kt),tt=new k_(R,A,ae,Ce,_t,Q),ft=new o1(R,kt),gt=new V_,j=new Z_(ae),Rt=new ov(R,A,ut,st,p,l),pt=new t1(R,st,Ce),Mt=new l1(F,Ze,Ce,ut),J=new cv(F,ae,Ze),rt=new Sv(F,ae,Ze),Ze.programs=tt.programs,R.capabilities=Ce,R.extensions=ae,R.properties=kt,R.renderLists=gt,R.shadowMap=pt,R.state=ut,R.info=Ze}x!==Fn&&(D=new Rv(x,e.width,e.height,o,s,r));let at=new mf(R,F);this.xr=at,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=ae.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ae.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(T){T===void 0||T===mt||(mt=T,this.setSize(St,Dt,!1))},this.getSize=function(T){return T.set(St,Dt)},this.setSize=function(T,N,q=!0){if(at.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=T,Dt=N,e.width=Math.floor(T*mt),e.height=Math.floor(N*mt),q===!0&&(e.style.width=T+"px",e.style.height=N+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(St*mt,Dt*mt).floor()},this.setDrawingBufferSize=function(T,N,q){St=T,Dt=N,mt=q,e.width=Math.floor(T*q),e.height=Math.floor(N*q),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(x===Fn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(it)},this.getViewport=function(T){return T.copy(Bt)},this.setViewport=function(T,N,q,G){T.isVector4?Bt.set(T.x,T.y,T.z,T.w):Bt.set(T,N,q,G),ut.viewport(it.copy(Bt).multiplyScalar(ve()).round())},this.getScissor=function(T){return T.copy(ie)},this.setScissor=function(T,N,q,G){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,N,q,G),ut.scissor(ot.copy(ie).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(T){ut.setScissorTest(ge=T)},this.setOpaqueSort=function(T){Ot=T},this.setTransparentSort=function(T){ze=T},this.getClearColor=function(T){return T.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,q=!0){let G=0;if(T){let X=!1;if($!==null){let xt=$.texture.format;X=m.has(xt)}if(X){let xt=$.texture.type,Ct=g.has(xt),yt=Rt.getClearColor(),Tt=Rt.getClearAlpha(),zt=yt.r,Wt=yt.g,de=yt.b;Ct?(v[0]=zt,v[1]=Wt,v[2]=de,v[3]=Tt,F.clearBufferuiv(F.COLOR,0,v)):(M[0]=zt,M[1]=Wt,M[2]=de,M[3]=Tt,F.clearBufferiv(F.COLOR,0,M))}else G|=F.COLOR_BUFFER_BIT}N&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),D!==null&&D.dispose(),Rt.dispose(),gt.dispose(),j.dispose(),Xt.dispose(),kt.dispose(),A.dispose(),st.dispose(),H.dispose(),_t.dispose(),Mt.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",qf),at.removeEventListener("sessionend",Yf),_s.stop()};function Qt(T){T.preventDefault(),Na("WebGLRenderer: Context Lost."),U=!0}function Nt(){Na("WebGLRenderer: Context Restored."),U=!1;let T=Ze.autoReset,N=pt.enabled,q=pt.autoUpdate,G=pt.needsUpdate,X=pt.type;Gt(),Ze.autoReset=T,pt.enabled=N,pt.autoUpdate=q,pt.needsUpdate=G,pt.type=X}function bt(T){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function te(T){let N=T.target;N.removeEventListener("dispose",te),tn(N)}function tn(T){si(T),kt.remove(T)}function si(T){let N=kt.get(T).programs;N!==void 0&&(N.forEach(function(q){tt.releaseProgram(q)}),(T.isShaderMaterial||T.isNodeMaterial)&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,q,G,X,xt){N===null&&(N=re);let Ct=X.isMesh&&X.matrixWorld.determinantAffine()<0,yt=s0(T,N,q,G,X);ut.setMaterial(G,Ct);let Tt=q.index,zt=1;if(G.wireframe===!0){if(Tt=H.getWireframeAttribute(q),Tt===void 0)return;zt=2}let Wt=q.drawRange,de=q.attributes.position,Lt=Wt.start*zt,oe=(Wt.start+Wt.count)*zt;xt!==null&&(Lt=Math.max(Lt,xt.start*zt),oe=Math.min(oe,(xt.start+xt.count)*zt)),Tt!==null?(Lt=Math.max(Lt,0),oe=Math.min(oe,Tt.count)):de!=null&&(Lt=Math.max(Lt,0),oe=Math.min(oe,de.count));let Je=oe-Lt;if(Je<0||Je===1/0)return;_t.setup(X,G,yt,q,Tt);let De,Ie=J;if(Tt!==null&&(De=b.get(Tt),Ie=rt,Ie.setIndex(De)),X.isMesh)G.wireframe===!0?(ut.setLineWidth(G.wireframeLinewidth*ve()),Ie.setMode(F.LINES)):Ie.setMode(F.TRIANGLES);else if(X.isLine){let yn=G.linewidth;yn===void 0&&(yn=1),ut.setLineWidth(yn*ve()),X.isLineSegments?Ie.setMode(F.LINES):X.isLineLoop?Ie.setMode(F.LINE_LOOP):Ie.setMode(F.LINE_STRIP)}else X.isPoints?Ie.setMode(F.POINTS):X.isSprite&&Ie.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Ie.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let yn=X._multiDrawStarts,It=X._multiDrawCounts,En=X._multiDrawCount,be=Tt?b.get(Tt).bytesPerElement:1,Ms=kt.get(G).currentProgram.getUniforms();for(let vn=0;vn<En;vn++)Ms.setValue(F,"_gl_DrawID",vn),Ie.render(yn[vn]/be,It[vn])}else if(X.isInstancedMesh)Ie.renderInstances(Lt,Je,X.count);else if(q.isInstancedBufferGeometry){let yn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,It=Math.min(q.instanceCount,yn);Ie.renderInstances(Lt,Je,It)}else Ie.render(Lt,Je)};function Xf(T,N,q,G){C!==null&&T.isNodeMaterial&&C.setObject(G,T),ht===!0&&Q.setState(T,q,!1),T.transparent===!0&&T.side===Ei&&T.forceSinglePass===!1?(T.side=dn,T.needsUpdate=!0,xa(T,N,G),T.side=rs,T.needsUpdate=!0,xa(T,N,G),T.side=Ei):xa(T,N,G)}this.compile=function(T,N,q=null){q===null&&(q=T),C!==null&&C.renderStart(T,N,q),w=j.get(q),w.init(N),S.push(w),q.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),T!==q&&T.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),At=this.localClippingEnabled,ht=Q.init(this.clippingPlanes,At),ht===!0&&Q.setGlobalState(this.clippingPlanes,N),C!==null&&pt.render(w.state.shadowsArray,q,N);let G=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let Ct=0;Ct<xt.length;Ct++){let yt=xt[Ct];Xf(yt,q,N,X),G.add(yt)}else Xf(xt,q,N,X),G.add(xt)}),w=S.pop(),C!==null&&C.renderEnd(),G},this.compileAsync=function(T,N,q=null){let G=this.compile(T,N,q);return new Promise(X=>{function xt(){if(G.forEach(function(Ct){let Tt=kt.get(Ct).currentProgram;(Tt===void 0||Tt.isReady())&&G.delete(Ct)}),G.size===0){X(T);return}setTimeout(xt,10)}ae.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let qh=null;function n0(T){qh&&qh(T)}function qf(){_s.stop()}function Yf(){_s.start()}let _s=new tm;_s.setAnimationLoop(n0),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(T){qh=T,at.setAnimationLoop(T),T===null?_s.stop():_s.start()},at.addEventListener("sessionstart",qf),at.addEventListener("sessionend",Yf),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;C!==null&&C.renderStart(T,N);let q=at.enabled===!0&&at.isPresenting===!0,G=D!==null&&($===null||q)&&D.begin(R,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,N,$),w=j.get(T,S.length),w.init(N),w.state.textureUnits=Xt.getTextureUnits(),S.push(w),vt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?dt.setFromArrayCamera(N):et.setFromProjectionMatrix(vt,Jn,N.reversedDepth),At=this.localClippingEnabled,ht=Q.init(this.clippingPlanes,At),E=gt.get(T,y.length),E.init(),y.push(E),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&Yh(Ct,N,-1/0,R.sortObjects)}Yh(T,N,0,R.sortObjects),E.finish(),C!==null&&C.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Ot,ze),fe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,fe&&Rt.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ht===!0&&Q.beginShadows();let X=w.state.shadowsArray;if(pt.render(X,T,N),ht===!0&&Q.endShadows(),(G&&D.hasRenderPass())===!1){let Ct=E.opaque,yt=E.transmissive;if(w.setupLights(),N.isArrayCamera){let Tt=N.cameras;if(yt.length>0)for(let zt=0,Wt=Tt.length;zt<Wt;zt++){let de=Tt[zt];Zf(Ct,yt,T,de)}fe&&Rt.render(T);for(let zt=0,Wt=Tt.length;zt<Wt;zt++){let de=Tt[zt];$f(E,T,de,de.viewport)}}else yt.length>0&&Zf(Ct,yt,T,N),fe&&Rt.render(T),$f(E,T,N)}$!==null&&B===0&&(Xt.updateMultisampleRenderTarget($),Xt.updateRenderTargetMipmap($)),G&&D.end(R),T.isScene===!0&&T.onAfterRender(R,T,N),_t.resetDefaultState(),k=-1,K=null,S.pop(),S.length>0?(w=S[S.length-1],Xt.setTextureUnits(w.state.textureUnits),ht===!0&&Q.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,C!==null&&C.renderEnd()};function Yh(T,N,q,G){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ct=N.isArrayCamera?dt:et;if(!T.frustumCulled||T.intersectsFrustum(Ct)){G&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(vt);let yt=st.update(T),Tt=T.material;Tt.visible&&E.push(T,yt,Tt,q,Ft.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Ct=N.isArrayCamera?dt:et;if(!T.frustumCulled||T.intersectsFrustum(Ct)){let yt=st.update(T),Tt=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ft.copy(yt.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(vt)),Array.isArray(Tt)){let zt=yt.groups;for(let Wt=0,de=zt.length;Wt<de;Wt++){let Lt=zt[Wt],oe=Tt[Lt.materialIndex];oe&&oe.visible&&E.push(T,yt,oe,q,Ft.z,Lt,N)}}else Tt.visible&&E.push(T,yt,Tt,q,Ft.z,null,N)}}}let xt=T.children;for(let Ct=0,yt=xt.length;Ct<yt;Ct++)Yh(xt[Ct],N,q,G)}function $f(T,N,q,G){let{opaque:X,transmissive:xt,transparent:Ct}=T;w.setupLightsView(q),ht===!0&&Q.setGlobalState(R.clippingPlanes,q),G&&ut.viewport(it.copy(G)),X.length>0&&Qo(X,N,q),xt.length>0&&Qo(xt,N,q),Ct.length>0&&Qo(Ct,N,q),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Zf(T,N,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let Lt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Ke(1,1,{generateMipmaps:!0,type:Lt?an:Fn,minFilter:Us,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let xt=w.state.transmissionRenderTarget[G.id],Ct=G.viewport||it;xt.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(Z),lt=R.getClearAlpha(),lt<1&&R.setClearColor(16777215,.5),R.clear(),fe&&Rt.render(q);let Wt=R.toneMapping;R.toneMapping=Ri;let de=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),ht===!0&&Q.setGlobalState(R.clippingPlanes,G),Qo(T,q,G),Xt.updateMultisampleRenderTarget(xt),Xt.updateRenderTargetMipmap(xt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let oe=0,Je=N.length;oe<Je;oe++){let De=N[oe],{object:Ie,geometry:yn,material:It,group:En}=De;if(It.side===Ei&&Ie.layers.test(G.layers)){let be=It.side;It.side=dn,It.needsUpdate=!0,Jf(Ie,q,G,yn,It,En),It.side=be,It.needsUpdate=!0,Lt=!0}}Lt===!0&&(Xt.updateMultisampleRenderTarget(xt),Xt.updateRenderTargetMipmap(xt))}R.setRenderTarget(yt,Tt,zt),R.setClearColor(Z,lt),de!==void 0&&(G.viewport=de),R.toneMapping=Wt}function Qo(T,N,q){let G=N.isScene===!0?N.overrideMaterial:null;for(let X=0,xt=T.length;X<xt;X++){let Ct=T[X],{object:yt,geometry:Tt,group:zt}=Ct,Wt=Ct.material;Wt.allowOverride===!0&&G!==null&&(Wt=G),yt.layers.test(q.layers)&&Jf(yt,N,q,Tt,Wt,zt)}}function Jf(T,N,q,G,X,xt){C!==null&&X.isNodeMaterial&&C.setObject(T,X),T.onBeforeRender(R,N,q,G,X,xt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(R,N,q,G,T,xt),X.transparent===!0&&X.side===Ei&&X.forceSinglePass===!1?(X.side=dn,X.needsUpdate=!0,R.renderBufferDirect(q,N,G,X,T,xt),X.side=rs,X.needsUpdate=!0,R.renderBufferDirect(q,N,G,X,T,xt),X.side=Ei):R.renderBufferDirect(q,N,G,X,T,xt),T.onAfterRender(R,N,q,G,X,xt)}function Kf(T){let N=0;for(let q of T)q.texture!==null&&N++;return N}function xa(T,N,q){N.isScene!==!0&&(N=re);let G=kt.get(T),X=w.state.lights,xt=w.state.shadowsArray,Ct=X.state.version,yt=tt.getParameters(T,X.state,xt,N,q,w.state.lightProbeGridArray),Tt=tt.getProgramCacheKey(yt),zt=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Wt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=A.get(T.envMap||G.environment,Wt),G.envMapRotation=G.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",te),zt=new Map,G.programs=zt,G.programVariants=new Map);let de=zt.get(Tt);if(de!==void 0){if(G.currentProgram===de&&G.lightsStateVersion===Ct)return Qf(T,yt),de}else yt.uniforms=tt.getUniforms(T),C!==null&&T.isNodeMaterial&&C.build(T,q,yt),T.onBeforeCompile(yt,R),de=tt.acquireProgram(yt,Tt),zt.set(Tt,de),G.uniforms=yt.uniforms;let Lt=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=Q.uniform),Qf(T,yt),G.needsLights=a0(T),G.lightsStateVersion=Ct,G.needsLights&&(Lt.ambientLightColor.value=X.state.ambient,Lt.sunLights.value=X.state.sun,Lt.sunLightShadows.value=X.state.sunShadow,Lt.directionalLights.value=X.state.directional,Lt.directionalLightShadows.value=X.state.directionalShadow,Lt.spotLights.value=X.state.spot,Lt.spotLightShadows.value=X.state.spotShadow,Lt.rectAreaLights.value=X.state.rectArea,Lt.ltc_1.value=X.state.rectAreaLTC1,Lt.ltc_2.value=X.state.rectAreaLTC2,Lt.pointLights.value=X.state.point,Lt.pointLightShadows.value=X.state.pointShadow,Lt.hemisphereLights.value=X.state.hemi,Lt.sunShadowMatrix.value=X.state.sunShadowMatrix,Lt.sunShadowCascade.value=X.state.sunShadowCascade,Lt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Lt.spotLightMatrix.value=X.state.spotLightMatrix,Lt.spotLightMap.value=X.state.spotLightMap,Lt.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=Kf(w.state.lightProbeGridArray),G.currentProgram=de,G.uniformsList=null,de}function i0(T,N,q,G,X){let xt=kt.get(T),Ct=xt.currentProgram.id+","+G+","+X,yt=xt.programVariants.get(Ct);return yt===void 0?(yt=xa(T,N,q),xt.programVariants.set(Ct,yt)):(xt.currentProgram=yt,xt.uniformsList=null,xt.outputColorSpace=G,xt.toneMapping=X),yt}function jf(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=qr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Qf(T,N){let q=kt.get(T);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function s0(T,N,q,G,X){N.isScene!==!0&&(N=re),Xt.resetTextureUnits();let xt=N.fog,Ct=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,yt=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:le.workingColorSpace,Tt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,zt=A.get(G.envMap||Ct,Tt),Wt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,de=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Lt=!!q.morphAttributes.position,oe=!!q.morphAttributes.normal,Je=!!q.morphAttributes.color,De=Ri;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(De=R.toneMapping);let Ie=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yn=Ie!==void 0?Ie.length:0,It=kt.get(G),En=w.state.lights;if(ht===!0&&(At===!0||T!==K)){let Oe=T===K&&G.id===k;Q.setState(G,T,Oe)}let be=!1,Ms=!1;G.version===It.__version?It.needsLights&&It.lightsStateVersion!==En.state.version||X.isBatchedMesh&&It.batching===!1||!X.isBatchedMesh&&It.batching===!0||X.isBatchedMesh&&It.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&It.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&It.instancing===!1||!X.isInstancedMesh&&It.instancing===!0||X.isSkinnedMesh&&It.skinning===!1||!X.isSkinnedMesh&&It.skinning===!0||X.isInstancedMesh&&It.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&It.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&It.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&It.instancingMorph===!1&&X.morphTexture!==null||It.envMap!==zt||G.fog===!0&&It.fog!==xt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==Q.numPlanes||It.numIntersection!==Q.numIntersection)||It.vertexAlphas!==Wt||It.vertexTangents!==de||It.morphTargets!==Lt||It.morphNormals!==oe||It.morphColors!==Je||It.morphTargetsCount!==yn||It.numLightProbeGrids!==Kf(w.state.lightProbeGridArray)?be=!0:(It.outputColorSpace!==yt||It.toneMapping!==De)&&(Ms=!0):(be=!0,It.__version=G.version);let vn=It.currentProgram;(be===!0||Ms===!0)&&(vn=Ms===!0?i0(G,N,X,yt,De):xa(G,N,X),C&&G.isNodeMaterial&&C.onUpdateProgram(G,vn,It));let tl=!1,Zi=!1,bs=!1,ye=vn.getUniforms(),hn=It.uniforms;if(ut.useProgram(vn.program)&&(tl=!0,Zi=!0,bs=!0),G.id!==k&&(k=G.id,Zi=!0),tl||K!==T){ut.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ye.setValue(F,"projectionMatrix",T.projectionMatrix),ye.setValue(F,"viewMatrix",T.matrixWorldInverse);let rn=ye.map.cameraPosition;rn!==void 0&&rn.setValue(F,Kt.setFromMatrixPosition(T.matrixWorld)),Ce.logarithmicDepthBuffer&&ye.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ye.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,Zi=!0,bs=!0)}if(It.needsLights&&(En.state.sunShadowMap.length>0&&ye.setValue(F,"sunShadowMap",En.state.sunShadowMap,Xt),En.state.directionalShadowMap.length>0&&ye.setValue(F,"directionalShadowMap",En.state.directionalShadowMap,Xt),En.state.spotShadowMap.length>0&&ye.setValue(F,"spotShadowMap",En.state.spotShadowMap,Xt),En.state.pointShadowMap.length>0&&ye.setValue(F,"pointShadowMap",En.state.pointShadowMap,Xt)),X.isSkinnedMesh){ye.setOptional(F,X,"bindMatrix"),ye.setOptional(F,X,"bindMatrixInverse");let Oe=X.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ye.setValue(F,"boneTexture",Oe.boneTexture,Xt))}X.isBatchedMesh&&(ye.setOptional(F,X,"batchingTexture"),ye.setValue(F,"batchingTexture",X._matricesTexture,Xt),ye.setOptional(F,X,"batchingIdTexture"),ye.setValue(F,"batchingIdTexture",X._indirectTexture,Xt),ye.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&ye.setValue(F,"batchingColorTexture",X._colorsTexture,Xt));let ri=q.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&P.update(X,q,vn),(Zi||It.receiveShadow!==X.receiveShadow)&&(It.receiveShadow=X.receiveShadow,ye.setValue(F,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(hn.envMapIntensity.value=N.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=h1()),Zi){if(ye.setValue(F,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&r0(hn,bs),xt&&G.fog===!0&&ft.refreshFogUniforms(hn,xt),ft.refreshMaterialUniforms(hn,G,mt,Dt,w.state.transmissionRenderTarget[T.id]),It.needsLights&&It.numLightProbeGrids>0){let Oe=_,rn=0;for(let yi of w.state.lightProbeGridArray)yi.texture!==null&&(Oe.textures[rn]=yi.texture,Oe.min[rn]=yi.boundingBox.min,Oe.max[rn]=yi.boundingBox.max,Oe.resolution[rn]=yi.resolution,Oe.intensity[rn]=yi.intensity,rn++);for(let yi in Oe)Oe[yi].length=rn;hn.probesSH.value=Oe.textures,hn.probesMin.value=Oe.min,hn.probesMax.value=Oe.max,hn.probesResolution.value=Oe.resolution,hn.probesIntensity.value=Oe.intensity}qr.upload(F,jf(It),hn,Xt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(qr.upload(F,jf(It),hn,Xt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ye.setValue(F,"center",X.center),ye.setValue(F,"modelViewMatrix",X.modelViewMatrix),ye.setValue(F,"normalMatrix",X.normalMatrix),ye.setValue(F,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let Oe=G.uniformsGroups;for(let rn=0,yi=Oe.length;rn<yi;rn++){let ed=Oe[rn];Mt.update(ed,vn),Mt.bind(ed,vn)}}return vn}function r0(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function a0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,N,q){let G=kt.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),kt.get(T.texture).__webglTexture=N,kt.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let q=kt.get(T);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,q=0){$=T,W=N,B=q;let G=null,X=!1,xt=!1;if(T){let yt=kt.get(T);if(yt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(F.FRAMEBUFFER,yt.__webglFramebuffer),it.copy(T.viewport),ot.copy(T.scissor),Ut=T.scissorTest,ut.viewport(it),ut.scissor(ot),ut.setScissorTest(Ut),k=-1;return}else if(yt.__webglFramebuffer===void 0)Xt.setupRenderTarget(T);else if(yt.__hasExternalTextures)Xt.rebindTextures(T,kt.get(T.texture).__webglTexture,kt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Wt=T.depthTexture;if(yt.__boundDepthTexture!==Wt){if(Wt!==null&&kt.has(Wt)&&(T.width!==Wt.image.width||T.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(T)}}let Tt=T.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(xt=!0);let zt=kt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[N])?G=zt[N][q]:G=zt[N],X=!0):T.samples>0&&Xt.useMultisampledRTT(T)===!1?G=kt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?G=zt[q]:G=zt,it.copy(T.viewport),ot.copy(T.scissor),Ut=T.scissorTest}else it.copy(Bt).multiplyScalar(mt).round(),ot.copy(ie).multiplyScalar(mt).round(),Ut=ge;if(q!==0&&(G=I),ut.bindFramebuffer(F.FRAMEBUFFER,G)&&ut.drawBuffers(T,G),ut.viewport(it),ut.scissor(ot),ut.setScissorTest(Ut),X){let yt=kt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,yt.__webglTexture,q)}else if(xt){let yt=N;for(let Tt=0;Tt<T.textures.length;Tt++){let zt=kt.get(T.textures[Tt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Tt,zt.__webglTexture,q,yt)}}else if(T!==null&&q!==0){let yt=kt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,yt.__webglTexture,q)}k=-1};function td(T){let N=kt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=Ce.textureFormatReadable(T.format),N.__typeReadable=Ce.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,q,G,X,xt,Ct,yt=0){if(!(T&&T.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let zt=ut.getBoundFramebuffer(F.READ_FRAMEBUFFER);ut.bindFramebuffer(F.READ_FRAMEBUFFER,Tt);try{let Wt=T.textures[yt],de=Wt.format,Lt=Wt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+yt);let oe=td(Wt);if(oe.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-G&&q>=0&&q<=T.height-X&&F.readPixels(N,q,G,X,ct.convert(de),ct.convert(Lt),xt)}finally{ut.bindFramebuffer(F.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,N,q,G,X,xt,Ct,yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(N>=0&&N<=T.width-G&&q>=0&&q<=T.height-X){let zt=ut.getBoundFramebuffer(F.READ_FRAMEBUFFER);ut.bindFramebuffer(F.READ_FRAMEBUFFER,Tt);let Wt=T.textures[yt],de=Wt.format,Lt=Wt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+yt);let oe=td(Wt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.bufferData(F.PIXEL_PACK_BUFFER,xt.byteLength,F.STREAM_READ),F.readPixels(N,q,G,X,ct.convert(de),ct.convert(Lt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(F.READ_FRAMEBUFFER,zt);let De=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Mp(F,De,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Je),F.deleteSync(De),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,q=0){let G=Math.pow(2,-q),X=Math.floor(T.image.width*G),xt=Math.floor(T.image.height*G),Ct=N!==null?N.x:0,yt=N!==null?N.y:0;Xt.setTexture2D(T,0),ut.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Ct,yt,X,xt),ut.unbindTexture()},this.copyTextureToTexture=function(T,N,q=null,G=null,X=0,xt=0){let Ct,yt,Tt,zt,Wt,de,Lt,oe,Je,De=T.isCompressedTexture?T.mipmaps[xt]:T.image;if(q!==null)Ct=q.max.x-q.min.x,yt=q.max.y-q.min.y,Tt=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,Wt=q.min.y,de=q.isBox3?q.min.z:0;else{let ye=Math.pow(2,-X);Ct=Math.floor(T.width*ye),yt=Math.floor(T.height*ye),T.isDataArrayTexture?Tt=De.depth:T.isData3DTexture?Tt=Math.floor(De.depth*ye):Tt=1,zt=0,Wt=0,de=0}G!==null?(Lt=G.x,oe=G.y,Je=G.z):(Lt=0,oe=0,Je=0);let Ie=ct.convert(N.format),yn=ct.convert(N.type),It;N.isData3DTexture?(Xt.setTexture3D(N,0),It=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Xt.setTexture2DArray(N,0),It=F.TEXTURE_2D_ARRAY):(Xt.setTexture2D(N,0),It=F.TEXTURE_2D),ut.activeTexture(F.TEXTURE0),ut.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ut.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ut.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let En=ut.getParameter(F.UNPACK_ROW_LENGTH),be=ut.getParameter(F.UNPACK_IMAGE_HEIGHT),Ms=ut.getParameter(F.UNPACK_SKIP_PIXELS),vn=ut.getParameter(F.UNPACK_SKIP_ROWS),tl=ut.getParameter(F.UNPACK_SKIP_IMAGES);ut.pixelStorei(F.UNPACK_ROW_LENGTH,De.width),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,De.height),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,zt),ut.pixelStorei(F.UNPACK_SKIP_ROWS,Wt),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,de);let Zi=T.isDataArrayTexture||T.isData3DTexture,bs=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let ye=kt.get(T),hn=kt.get(N),ri=kt.get(ye.__renderTarget),Oe=kt.get(hn.__renderTarget);ut.bindFramebuffer(F.READ_FRAMEBUFFER,ri.__webglFramebuffer),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let rn=0;rn<Tt;rn++)Zi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(T).__webglTexture,X,de+rn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(N).__webglTexture,xt,Je+rn)),F.blitFramebuffer(zt,Wt,zt+Ct,Wt+yt,Lt,oe,Lt+Ct,oe+yt,F.DEPTH_BUFFER_BIT,F.NEAREST);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||kt.has(T)){let ye=kt.get(T),hn=kt.get(N);ut.bindFramebuffer(F.READ_FRAMEBUFFER,O),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let ri=0;ri<Tt;ri++)Zi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.__webglTexture,X,de+ri):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ye.__webglTexture,X),bs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,hn.__webglTexture,xt,Je+ri):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,hn.__webglTexture,xt),X!==0?F.blitFramebuffer(zt,Wt,zt+Ct,Wt+yt,Lt,oe,Lt+Ct,oe+yt,F.COLOR_BUFFER_BIT,F.NEAREST):bs?F.copyTexSubImage3D(It,xt,Lt,oe,Je+ri,zt,Wt,Ct,yt):F.copyTexSubImage2D(It,xt,Lt,oe,zt,Wt,Ct,yt);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else bs?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(It,xt,Lt,oe,Je,Ct,yt,Tt,Ie,yn,De.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(It,xt,Lt,oe,Je,De.width,De.height,Tt,Ie,De.data):F.texSubImage3D(It,xt,Lt,oe,Je,Ct,yt,Tt,Ie,yn,De):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,xt,Lt,oe,Ct,yt,Ie,yn,De.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,xt,Lt,oe,De.width,De.height,Ie,De.data):F.texSubImage2D(F.TEXTURE_2D,xt,Lt,oe,Ct,yt,Ie,yn,De);ut.pixelStorei(F.UNPACK_ROW_LENGTH,En),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,Ms),ut.pixelStorei(F.UNPACK_SKIP_ROWS,vn),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,tl),xt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(It),ut.unbindTexture()},this.initRenderTarget=function(T){kt.get(T).__webglFramebuffer===void 0&&Xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xt.setTextureCube(T,0):T.isData3DTexture?Xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xt.setTexture2DArray(T,0):Xt.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){W=0,B=0,$=null,ut.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Jr=.016666666666666666,u1=30,f1={pig:{h:.95,r:.42,speed:7,jump:10.5,djump:9.5},lion:{h:1.25,r:.5,speed:7.8,jump:12,djump:0}},d1=15,gf=7,xf=4,Os=1e-4,Ve=(i,t,e)=>i<t?t:i>e?e:i,un=(i,t,e)=>i+(t-i)*e,cs=i=>(i=Ve(i,0,1),i*i*(3-2*i));function Ln(i,t=0,e=0){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),n=Math.imul(n^n>>>16,2246822519),((n^n>>>15)>>>0)/4294967296}function Bs(i){let t=0;return()=>Ln(i,++t,77)}function um(i){return{role:i,...f1[i],x:0,y:0,z:0,vx:0,vy:0,vz:0,pvx:0,pvz:0,yaw:0,px:0,py:0,pz:0,grounded:!1,ground:null,air:0,jumps:0,jbuf:0,cut:!1,slam:0,slamHover:0,dashT:0,dashCd:0,airDash:!1,a1Cd:0,a2Cd:0,eCd:0,stun:0,inv:0,thrown:!1,dead:!1,deadT:0,deadKind:"",falls:0,cp:0,local:!0,anim:"",animT:0,sq:0,dx:0,dz:1}}var Co=class{constructor(t,e={}){Object.assign(this,t),this.level=t,this.hs=e.speed??1,this.T=0,this.ht=0,this.st=new Map,this.sig={},this.fx=[],this.out=[],this.solo=!!e.solo,this.players={pig:um("pig"),lion:um("lion")},this.pl=[this.players.pig,this.players.lion],this.won=!1,this.wind={x:0,z:0};for(let n of this.solids)n.id=this.solids.indexOf(n),n.k=0,n.on=!0,n.ox=n.oy=n.oz=0,n.dx=n.dy=n.dz=0,n.x=n.bx,n.y=n.by,n.z=n.bz,n.px=n.x,n.py=n.y,n.pz=n.z;this.updateSolids(0);for(let n of this.solids)n.dx=n.dy=n.dz=0,n.px=n.x,n.py=n.y,n.pz=n.z;for(let n of this.pl)this.respawn(n,!0)}has(t){return this.st.has(t)}age(t){let e=this.st.get(t);return e===void 0?1e9:this.T-e}set(t,e){return this.st.has(t)&&!e?!1:(this.st.set(t,this.T),this.out.push({t:"k",k:t,v:this.T}),this.onSet(t),!0)}merge(t,e){let n=this.st.get(t);(n===void 0||e>n+1e-6)&&(this.st.set(t,e),(n===void 0||e-n>.5)&&this.onSet(t))}onSet(t){this.fx.push({t:"set",k:t}),t==="win"&&(this.won=!0)}count(t,e){let n=0;for(;n<e&&this.st.has(t+n);)n++;return n}other(t){return t.role==="pig"?this.players.lion:this.players.pig}emit(t,e,n){this.fx.push({t,p:e,x:e.x,y:e.y,z:e.z,...n}),e.local&&this.out.push({t:"fx",f:t,r:e.role,x:+e.x.toFixed(2),y:+e.y.toFixed(2),z:+e.z.toFixed(2)})}step(t){let e=Jr;if(this.T+=e,this.ht=this.T*this.hs,this.updateSignals(),this.updateSolids(e),this.updateEnemies(),this.mods.wind){let n=Math.max(0,Math.sin(this.ht*.7))**2*this.mods.wind,s=Math.sin(this.ht*.35)>0?1:-1;this.wind.x=n*s,this.wind.z=0}this.boss&&this.updateBoss();for(let n of this.pl)n.px=n.x,n.py=n.y,n.pz=n.z,n.local&&this.stepPlayer(n,t[n.role]||p1,e),n.animT+=e;this.triggers()}updateSignals(){let t=this.sig;for(let e in t)t[e]=!1;for(let e of this.buttons){let n=e.on_?this.solids[e.on_]:null,s=n?n.y+n.hy:e.y,r=n?n.x:e.x,a=n?n.z:e.z;e.cx=r,e.cy=s,e.cz=a;let o=!1;if(e.mode==="slam")o=this.has(e.key);else for(let l of this.pl)!l.dead&&l.grounded&&(!e.by||e.by===l.role)&&Math.abs(l.y-s)<.35&&Math.hypot(l.x-r,l.z-a)<e.r+.35&&(o=!0);o&&!e.down&&this.fx.push({t:"btn",x:r,y:s,z:a}),e.down=o,o&&(t[e.key]=!0)}for(let e of this.latches)!this.has(e.key)&&e.test(this)&&this.set(e.key)}updateSolids(t){for(let e of this.solids){if(!e.fn)continue;e.px=e.x,e.py=e.y,e.pz=e.z,e.ox=e.oy=e.oz=0;let n=e.on;e.fn(this,e,t);let[s,r]=e.rotv(e.ox,e.oz);e.x=e.bx+s,e.y=e.by+e.oy,e.z=e.bz+r,e.on&&!n&&(e.px=e.x,e.py=e.y,e.pz=e.z),e.dx=e.x-e.px,e.dy=e.y-e.py,e.dz=e.z-e.pz,Math.abs(e.dx)+Math.abs(e.dz)+Math.abs(e.dy)>1.5&&(e.dx=e.dy=e.dz=0,e.px=e.x,e.py=e.y,e.pz=e.z)}}updateEnemies(){for(let t of this.enemies){let e=c=>{let h=Math.sin(c*t.w+t.ph);return[t.bx+t.ax*h,t.bz+t.az*h]},[n,s]=e(this.ht),r=this.age(t.key+"c"),a=this.age(t.key+"s"),o=Math.min(r-gf,a-xf),l=r-gf<a-xf?t.key+"c":t.key+"s";if(t.charm=r<gf,t.stunned=!t.charm&&a<xf,o<.8){let[c,h]=e(this.st.get(l)*this.hs),u=cs(o/.8);n=un(c,n,u),s=un(h,s,u)}t.x=n,t.z=s}}overlaps(t,e){return!e.on||e.only&&e.only!==t.role?!1:t.x+t.r>e.x-e.hx+Os&&t.x-t.r<e.x+e.hx-Os&&t.z+t.r>e.z-e.hz+Os&&t.z-t.r<e.z+e.hz-Os&&t.y+t.h>e.y-e.hy+Os&&t.y<e.y+e.hy-Os}free(t){for(let e of this.solids)if(this.overlaps(t,e))return!1;return!0}stepPlayer(t,e,n){if(t.dead){t.deadT-=n,t.deadT<=0&&this.respawn(t);return}let s=this.mods,r=s.ice&&t.grounded?1:0;t.a1Cd-=n,t.a2Cd-=n,t.eCd-=n,t.dashCd-=n,t.inv-=n,t.stun-=n,t.sq*=.86;let a=t.ground;t.grounded&&a&&(a.on?(t.x+=a.dx,t.y+=a.dy,t.z+=a.dz,a.conv&&(t.x+=a.conv[0]*n,t.z+=a.conv[1]*n),t.pvx=a.dx/n+(a.conv?a.conv[0]:0),t.pvz=a.dz/n+(a.conv?a.conv[1]:0)):t.grounded=!1);for(let g of this.solids)if(g.fn&&this.overlaps(t,g)){let v=g.x+g.hx+t.r-t.x,M=t.x-(g.x-g.hx-t.r),_=g.z+g.hz+t.r-t.z,E=t.z-(g.z-g.hz-t.r),w=g.y+g.hy-t.y,y=Math.min(v,M,_,E,w);if(y>1.2)continue;y===w?t.y+=w:y===v?t.x+=v:y===M?t.x-=M:y===_?t.z+=_:t.z-=E}let o=e.mx||0,l=e.mz||0,c=Math.hypot(o,l);c>1&&(o/=c,l/=c),(t.stun>0||t.slam)&&(o=l=0),c>.1&&t.stun<=0&&!t.slam&&(t.yaw=Math.atan2(o,l)),t.dx=Math.sin(t.yaw),t.dz=Math.cos(t.yaw);let h=t.grounded?r?3:14:t.thrown||t.stun>0?c>.1?2.6:0:7,u=1-Math.exp(-h*n),f=t.thrown?Math.max(t.speed,Math.min(14,Math.hypot(t.vx,t.vz))):t.speed;t.vx+=(o*f-t.vx)*u,t.vz+=(l*f-t.vz)*u,e.jump?t.jbuf=.13:t.jbuf-=n,t.grounded?(t.air=0,t.jumps=0,t.airDash=!1,t.thrown=!1):t.air+=n,t.jbuf>0&&t.stun<=0&&!t.slam&&(t.air<.11&&t.jumps===0?(t.vy=t.jump,t.jumps=1,t.air=1,t.grounded=!1,t.jbuf=0,t.cut=!0,t.sq=.25,this.emit("jump",t)):t.djump&&t.jumps<2&&(t.vy=t.djump,t.jumps=2,t.jbuf=0,t.cut=!1,t.sq=.3,this.emit("djump",t))),t.cut&&!e.jumpHeld&&t.vy>4&&(t.vy*=.55,t.cut=!1),t.vy<=0&&(t.cut=!1),e.a1&&t.a1Cd<=0&&t.stun<=0&&(t.role==="pig"?this.slamStart(t):this.roar(t)),e.a2&&t.stun<=0&&(t.role==="pig"?t.a2Cd<=0&&this.uwu(t):t.dashCd<=0&&!(t.airDash&&!t.grounded)&&(t.dashT=.2,t.dashCd=.65,t.airDash=!0,t.thrown=!1,c<.1&&(o=t.dx,l=t.dz),this.emit("dash",t))),e.act&&t.eCd<=0&&t.stun<=0&&this.toss(t);let d=u1*(s.lowg?.55:1);t.slamHover>0?(t.slamHover-=n,t.vy=0,t.vx=t.vz=0,t.slamHover<=0&&(t.vy=-27)):t.dashT>0?(t.dashT-=n,t.vx=t.dx*20,t.vz=t.dz*20,t.vy=0,t.dashT<=0&&(t.vx=t.dx*t.speed,t.vz=t.dz*t.speed)):(t.vy-=d*n,t.vy<-30&&(t.vy=-30));for(let g of this.fans)if((!g.sig||g.sig(this))&&Math.abs(t.x-g.x)<g.hx+.2&&Math.abs(t.z-g.z)<g.hz+.2&&t.y>g.y-.3&&t.y<g.y+g.h){let v=Ve((g.y+g.h-t.y)*3+3.3,0,11);t.vy+=(v-t.vy)*(1-Math.exp(-9*n)),t.slam=0,t.thrown=!1,t.jumps=Math.min(t.jumps,1),t.grounded=!1}let p=this.wind.x*(t.grounded?.35:1),x=this.wind.z*(t.grounded?.35:1),m=t.grounded?0:1;this.moveH(t,"x",(t.vx+t.pvx*m+p)*n),this.moveH(t,"z",(t.vz+t.pvz*m+x)*n),this.moveV(t,t.vy*n),this.partnerBounce(t),this.enemyContact(t),t.dead||this.hazardCheck(t),t.y<this.killY(t)&&this.kill(t,"fall")}killY(t){let e=this.cps[t.cp],n=this.cps[Math.min(t.cp+1,this.cps.length-1)];return Math.min(e.y,n.y)-11}moveH(t,e,n){if(!n)return;t[e]+=n;let s=e==="x"?"hx":"hz";for(let r of this.solids)if(this.overlaps(t,r)){if(r.crate&&t.dashT>0){this.set(r.key),r.on=!1;continue}let a=r.y+r.hy;if(a-t.y<=.42&&t.vy<=.5){let o=t.y;if(t.y=a+Os,this.free(t))continue;t.y=o}t[e]=n>0?r[e]-r[s]-t.r:r[e]+r[s]+t.r,t.dashT>0&&(t.dashT=0),t["v"+e]=0,e==="x"?t.pvx=0:t.pvz=0}}moveV(t,e){let n=t.vy;t.y+=e;let s=t.grounded;t.grounded=!1;let r=null;for(let a of this.solids)this.overlaps(t,a)&&(e<=0?(t.y=a.y+a.hy,r=!r||a.y+a.hy>r.y+r.hy||a.y+a.hy===r.y+r.hy&&Math.hypot(a.x-t.x,a.z-t.z)<Math.hypot(r.x-t.x,r.z-t.z)?a:r):(t.y=a.y-a.hy-t.h,t.vy=0));r&&(t.y=r.y+r.hy,this.land(t,r,n,s))}land(t,e,n,s){let r=t.slam;t.ground=e,t.grounded=!0,t.vy=-.5,t.pvx=t.pvz=0,!s&&n<-6&&(t.sq=-Ve(-n/45,.12,.5),this.emit("land",t,{v:n})),e.onStep&&e.onStep(this,e,t),r&&(t.slam=0,t.a1Cd=.25,this.emit("slam",t),this.slamHit(t,e)),e.bounce?(t.vy=e.bounce*(r?1.32:1)*(this.mods.lowg?.75:1),t.grounded=!1,t.jumps=1,t.air=1,t.airDash=!1,t.cut=!1,t.sq=.4,this.emit("boing",t),e.wob=1):r&&(t.vy=5,t.grounded=!1,t.jumps=1,t.air=1)}slamStart(t){t.slam||(t.grounded?(t.vy=8.5,t.grounded=!1,t.jumps=1,t.air=1,t.slam=2,t.slamHover=0,t.y+=.02):(t.slam=1,t.slamHover=.14),this.emit("slamup",t),t.thrown=!1)}slamHit(t,e){e.crack&&this.set(e.key);for(let n of this.buttons)n.mode==="slam"&&Math.abs(t.y-n.cy)<.6&&Math.hypot(t.x-n.cx,t.z-n.cz)<n.r+.9&&this.set(n.key);for(let n of this.enemies)Math.abs(t.y-n.y)<1.5&&Math.hypot(t.x-n.x,t.z-n.z)<2.6&&this.set(n.key+"s",!0);this.boss&&e.boss&&this.bossSlam(t)}roar(t){t.a1Cd=.7,t.anim="roar",t.animT=0,this.emit("roar",t);let e=null,n=1e9;for(let s of this.nodes)if(s.kind==="rune"||s.kind==="torch"){let r=s.x-t.x,a=s.z-t.z,o=Math.hypot(r,a);if(o>s.range||Math.abs(s.y-t.y)>6||o>2.5&&(r*t.dx+a*t.dz)/o<.25)continue;s.kind==="torch"?this.set(s.key,!0):!(this.age(s.key)<(s.dur||1e8)-2.5)&&o<n&&(n=o,e=s)}e&&this.set(e.key,!0);for(let s of this.enemies)Math.abs(t.y-s.y)<4&&Math.hypot(t.x-s.x,t.z-s.z)<7&&this.set(s.key+"s",!0);this.boss&&this.bossRoar(t)}uwu(t){t.a2Cd=.7,t.anim="uwu",t.animT=0,this.emit("uwu",t);for(let e of this.nodes)e.kind==="crystal"&&Math.hypot(e.x-t.x,e.z-t.z)<e.range&&Math.abs(e.y-t.y)<6&&this.set(e.key,!0);for(let e of this.enemies)Math.abs(t.y-e.y)<4&&Math.hypot(t.x-e.x,t.z-e.z)<6.5&&this.set(e.key+"c",!0)}toss(t){let e=this.other(t);if(t.eCd=.5,e.dead||Math.hypot(e.x-t.x,e.z-t.z)>2.6||Math.abs(e.y-t.y)>1.8){this.emit("miss",t);return}let n=t.role==="lion"?14:9,s=t.role==="lion"?12.5:11;this.emit("toss",t),t.anim="toss",t.animT=0;let r={vx:t.dx*n,vy:s*(this.mods.lowg?.8:1),vz:t.dz*n,x:t.x,y:t.y+.6,z:t.z};e.local?this.launch(e,r):this.out.push({t:"toss",...r})}launch(t,e){t.dead||(t.vx=e.vx,t.vy=e.vy,t.vz=e.vz,t.yaw=Math.atan2(e.vx,e.vz),t.y+=.05,t.grounded=!1,t.thrown=!0,t.jumps=1,t.air=1,t.airDash=!1,t.slam=0,t.slamHover=0,t.dashT=0,t.pvx=t.pvz=0,t.cut=!1,this.emit("thrown",t))}partnerBounce(t){let e=this.other(t);if(e.dead||t.vy>-1.5||t.grounded||!e.grounded)return;let n=e.y+e.h;t.y>n+.15||t.y<n-.75||Math.hypot(t.x-e.x,t.z-e.z)>.95||(t.vy=d1*(t.slam?1.2:1)*(this.mods.lowg?.75:1),t.slam=0,t.jumps=1,t.air=1,t.airDash=!1,t.cut=!1,t.sq=.4,t.y=n,e.sq=-.4,this.emit("boing",t,{partner:1}))}enemyContact(t){for(let e of this.enemies)Math.hypot(t.x-e.x,t.z-e.z)>1.15||t.y>e.y+1.35||t.y+t.h<e.y||(e.charm?t.vy<-1&&t.y>e.y+.4&&(t.vy=17*(this.mods.lowg?.75:1),t.y=e.y+1.3,t.slam=0,t.grounded=!1,t.jumps=1,t.air=1,t.airDash=!1,t.cut=!1,t.sq=.4,e.wob=1,this.emit("boing",t)):e.stunned||(t.slam?(this.set(e.key+"s",!0),t.vy=9,t.slam=0):this.knock(t,t.x-e.x,t.z-e.z,9)))}knock(t,e,n,s=10,r=7){if(t.inv>0)return;let a=Math.hypot(e,n)||1;t.vx=e/a*s,t.vz=n/a*s,t.vy=r,t.grounded=!1,t.stun=.35,t.inv=.9,t.slam=0,t.dashT=0,t.jumps=1,t.air=1,this.emit("hit",t)}kill(t,e){t.dead||t.inv>.9&&e!=="fall"||(t.dead=!0,t.deadT=1.15,t.deadKind=e,t.falls++,t.slam=0,t.grounded=!1,this.emit("die",t,{kind:e}))}respawn(t,e){let n=0;for(let r=0;r<this.cps.length;r++)this.cpActive(r)&&(n=r);let s=this.cps[n];Object.assign(t,{x:s.x+(t.role==="pig"?-1.2:1.2)*s.sx,y:s.y+(e?0:2),z:s.z+(t.role==="pig"?-1.2:1.2)*s.sz,vx:0,vy:0,vz:0,pvx:0,pvz:0,dead:!1,grounded:!!e,ground:null,slam:0,slamHover:0,dashT:0,stun:0,inv:2.2,jumps:0,thrown:!1,yaw:s.yaw,cp:n,sq:.3}),t.px=t.x,t.py=t.y,t.pz=t.z,e||this.emit("spawn",t)}cpActive(t){return t===0||this.has("skip"+t)||this.has(`cp${t}pig`)&&this.has(`cp${t}lion`)}skip(){let t=0;for(let e=0;e<this.cps.length;e++)this.cpActive(e)&&(t=e);return t+1<this.cps.length?(this.set("skip"+(t+1)),this.set("skipped"),!0):!1}hazardCheck(t){for(let e of this.hazards){let n=e.hit(this,t);if(n){if(n==="kill"){this.kill(t,e.kind);return}this.knock(t,n[0],n[1],n[2],n[3])}}this.boss&&this.bossHazard(t)}triggers(){for(let t of this.pl)if(!(!t.local||t.dead)){for(let e of this.hearts)e.got||(this.has(e.key)?e.got=!0:Math.abs(e.x-t.x)<1.1&&Math.abs(e.z-t.z)<1.1&&Math.abs(e.y-t.y-.5)<1.3&&(this.set(e.key),e.got=!0));for(let e=1;e<this.cps.length;e++){let n=this.cps[e];if(t.grounded&&Math.abs(t.x-n.x)<3.4&&Math.abs(t.z-n.z)<3.4&&Math.abs(t.y-n.y)<.8&&(this.set(`cp${e}${t.role}`),e>t.cp&&(t.cp=e),this.solo&&!this.has(`cp${e}${this.other(t).role}`))){let s=this.other(t);this.set(`cp${e}${s.role}`),this.respawn(s)}}}for(let t of this.pl)if(!t.dead&&t.local&&this.mods.skipped!==1){for(let e=this.cps.length-1;e>t.cp;e--)if(this.has("skip"+e)){this.respawn(t),t.cp=e;break}}if(!this.won&&!this.boss){let t=this.cps[this.cps.length-1];this.pl.every(e=>!e.dead&&Math.hypot(e.x-t.x,e.z-t.z)<3.8&&Math.abs(e.y-t.y)<3)&&this.set("win")}}updateBoss(){let t=this.boss;if(t.phase=this.count("bh",t.hp),t.state="idle",!this.has("bs")){this.pl.some(v=>v.local&&!v.dead&&Math.hypot(v.x-t.cx,v.z-t.cz)<t.R+.5)&&this.set("bs"),this.bossMove(t,t.cx,0,t.cz);return}if(t.phase>=t.hp){t.state="dead",this.age("bh"+(t.hp-1))>2.5&&this.set("win"),this.bossMove(t,t.lx??t.cx,0,t.lz??t.cz);return}let e=this.st.get("bs");t.phase&&(e=this.st.get("bh"+(t.phase-1))+1);let n=this.st.get("br"+t.phase),s=10;if(n!==void 0&&(this.T-n<s?(t.state="stun",t.stunT=this.T-n):e=Math.max(e,n+s)),t.state==="stun"){this.bossMove(t,t.lx??t.cx,0,t.lz??t.cz),t.atk=[];return}let r=this.T-e-2.2,a=15,o=a+9;if(t.atk=[],r<0){t.state="taunt",this.bossMove(t,t.lx??t.cx,0,t.lz??t.cz);return}let l=Math.floor(r/o),c=r%o,h=t.seed+t.phase*31+l*7;t.v=c,t.sd=h;let u=v=>{if(v<0)return[0,0];let M=Ln(h,v,1)*6.283,_=2+Ln(h,v,2)*(t.R-5.5);return[Math.cos(M)*_,Math.sin(M)*_]},f=0,d=0,p=0,x=0;t.rings.length=0;let m=t.moves,g=v=>{let M=[m[(t.phase+v+l)%m.length]];if(t.phase>=2||t.hard){let _=m[(t.phase+v+l+1)%m.length];_!==M[0]&&M.push(_)}return M};for(let v=0;v<3;v++){let M=g(v),_=v*5,E=c-_;if(M.includes("hop"))for(let w=0;w<2;w++){let y=E-w*2.4;if(y<0)break;let[S,D]=u(x),R=Ve((y-.7)/.9,0,1);if(f=un(f,S,cs(R)),d=un(d,D,cs(R)),p=Math.sin(R*Math.PI)*6,t.crouch=y<.7?y/.7:0,x++,y>1.6){let U=(y-1.6)*8.5;U<t.R*2&&t.rings.push({x:t.cx+S,z:t.cz+D,r:U}),t.lastLand!==h*100+v*10+w&&(t.lastLand=h*100+v*10+w,y<1.75&&this.fx.push({t:"bossland",x:t.cx+S,y:t.y,z:t.cz+D}))}}if(E>=0&&E<5)for(let w of M)t.atk.push({a:w,w:E,i:v})}this.bossMove(t,t.cx+f,p,t.cz+d),t.lx=t.cx+f,t.lz=t.cz+d,this.wind.x=this.wind.z=0;for(let v of t.atk)if(v.a==="wind"){let M=Ln(h,v.i,9)*6.283,_=Math.sin(Ve(v.w/5,0,1)*Math.PI)*5.5;this.wind.x=Math.cos(M)*_,this.wind.z=Math.sin(M)*_}c>=a&&(t.state="tired",t.tired=c-a),t.met.length=0,t.strips.length=0;for(let v of t.atk){if(v.a==="meteor"){let M=4+t.phase;for(let _=0;_<4;_++){let E=v.w-_*1.05;if(!(E<0||E>1.75))for(let w=0;w<M;w++){let y=Ln(h,v.i*10+_,w)*6.283,S=Math.sqrt(Ln(h,v.i*10+_,w+50))*(t.R-1);t.met.push({x:t.cx+Math.cos(y)*S,z:t.cz+Math.sin(y)*S,k:Ve(E/1.35,0,1),hit:E>1.35&&E<1.65,id:v.i*1e3+_*100+w})}}}if(v.a==="strip")for(let M=0;M<2;M++){let _=v.w-M*2.4;if(_<0||_>2)continue;let E=Ln(h,v.i,M)>.5,w=Ln(h,v.i,M+5)>.5?1:0,y=t.R*2/6;for(let S=0;S<6;S++)S%2===w&&t.strips.push({ax:E,c:-t.R+y*(S+.5),w:y,k:Ve(_/1.4,0,1),hit:_>1.4&&_<1.8,id:M})}}t.sweep=t.atk.find(v=>v.a==="sweep"),t.sweep&&(t.sweep.ang=Ln(h,t.sweep.i,3)*6.283+Math.max(0,t.sweep.w-1)*(1.3+t.phase*.12)*this.hs,t.sweep.live=t.sweep.w>1&&t.sweep.w<4.8)}bossMove(t,e,n,s){let r=this.solids[t.solid];r.px=r.x,r.py=r.y,r.pz=r.z,r.x=e,r.z=s,r.y=t.y+n+r.hy,t.x=e,t.h=n,t.z=s,r.dx=r.dy=r.dz=0,t.state}bossRoar(t){let e=this.boss;e.state==="tired"&&Math.hypot(t.x-e.x,t.z-e.z)<8&&(this.set("br"+e.phase,!0),this.fx.push({t:"bossstun",x:e.x,y:e.y+4,z:e.z}))}bossSlam(t){let e=this.boss;e.state==="stun"?(this.set("bh"+e.phase),this.fx.push({t:"bosshit",x:e.x,y:e.y+4,z:e.z}),t.vy=13,this.knockOff=1):this.fx.push({t:"bossno",x:e.x,y:e.y+4,z:e.z})}bossHazard(t){let e=this.boss;if(!e.state||e.state==="dead"||e.state==="idle"||e.state==="stun")return;let n=t.y-e.y;if(e.h>.3&&e.h<3&&Math.hypot(t.x-e.x,t.z-e.z)<2.6&&n<e.h+1){this.kill(t,"squash");return}for(let s of e.rings)if(n<.75&&n>-.5&&s.r>1.5&&Math.abs(Math.hypot(t.x-s.x,t.z-s.z)-s.r)<.45){this.knock(t,t.x-s.x,t.z-s.z,13,8);return}if(e.state!=="tired"){for(let s of e.met)if(s.hit&&n<2&&Math.hypot(t.x-s.x,t.z-s.z)<1.7){this.kill(t,"burn");return}for(let s of e.strips)if(s.hit&&n<3&&Math.abs((s.ax?t.x-e.cx:t.z-e.cz)-s.c)<s.w/2-.1){this.kill(t,"burn");return}if(e.sweep?.live&&n<.95){let s=t.x-e.x,r=t.z-e.z,a=Math.hypot(s,r);for(let o=0;o<2;o++){let l=e.sweep.ang+o*Math.PI,c=s*Math.cos(l)+r*Math.sin(l),h=-s*Math.sin(l)+r*Math.cos(l);if(c>1&&Math.abs(h)<.55&&a<e.R+3){this.knock(t,-Math.sin(l),Math.cos(l),13,8);return}}}}}},p1={mx:0,mz:0};var Io=(i,t=0)=>i-Math.floor(i)+0*t,_f=class{constructor(t){Object.assign(this,{solids:[],buttons:[],hazards:[],fans:[],enemies:[],hearts:[],cps:[],nodes:[],latches:[],segs:[],decor:[]}),this.rnd=Bs(t),this.seed=t,this.O=[0,0,0],this.R=0,this.mi=0}rv(t,e,n=this.R){return n===0?[t,e]:n===1?[e,-t]:n===2?[-t,-e]:[-e,t]}w(t,e){let[n,s]=this.rv(t,e);return[n+this.O[0],s+this.O[2]]}Y(t){return t+this.O[1]}key(t){return`m${this.mi}.${t}`}box(t,e,n,s,r={}){let a=r.h??1,o=r.y??0,[l,c]=this.w(t,e),h=this.R%2,u=this.R,f={...r,bx:l,by:this.Y(o)-a/2,bz:c,hx:(h?s:n)/2,hy:a/2,hz:(h?n:s)/2,mat:r.mat||"floor",seg:this.mi,rotv:(d,p)=>this.rv(d,p,u),lx:t,lz:e,ly:o};return r.conv&&(f.conv=this.rv(r.conv[0],r.conv[1])),f.key===void 0&&delete f.key,this.solids.push(f),f}idx(t){return this.solids.indexOf(t)}btn(t,e,n){let[s,r]=this.w(t,e),a={r:.9,mode:"hold",...n,x:s,y:this.Y(n.y??0),z:r,seg:this.mi,lx:t,lz:e};return n.on&&(a.on_=this.idx(n.on)),this.buttons.push(a),a}node(t,e,n,s){let[r,a]=this.w(e,n),o={range:9,...s,kind:t,x:r,y:this.Y(s.y??0),z:a,seg:this.mi};return this.nodes.push(o),o}heart(t,e,n=0){let[s,r]=this.w(t,e);this.hearts.push({x:s,y:this.Y(n)+.9,z:r,key:"h"+this.hearts.length,seg:this.mi})}fan(t,e,n,s,r,a={}){let[o,l]=this.w(t,e),c=this.R%2,h={...a,x:o,z:l,y:this.Y(a.y??0),hx:(c?s:n)/2,hz:(c?n:s)/2,h:r,seg:this.mi};return this.fans.push(h),h}enemy(t,e,n,s,r=1,a=0){let[o,l]=this.w(t,e),[c,h]=this.rv(n,s),u={bx:o,bz:l,y:this.Y(a),ax:c,az:h,w:r,ph:this.rnd()*6,key:`e${this.enemies.length}`,seg:this.mi,x:o,z:l};return this.enemies.push(u),u}latch(t,e){this.latches.push({key:t,test:e})}hz(t,e,n){let s={kind:t,...e,hit:n,seg:this.mi};return this.hazards.push(s),s}gate(t,e,n={}){let r=n.w??12;for(let a of[-1,1])this.box(a*(2+(r/2+5-2)/2),t,r/2+3,.8,{y:7.5,h:7.5+1,mat:"wall"});return this.box(0,t,4,.7,{y:7.5-.4,h:7.5,mat:"gate",fn:(a,o,l)=>{o.k+=((e(a)?1:0)-o.k)*(1-Math.exp(-5*l)),o.oy=-o.k*(7.5+.6)}})}riser(t,e,n,s,r,a){let o=r.depth??7;return this.box(t,e,n,s,{...r,fn:(l,c,h)=>{c.k+=((a(l)?1:0)-c.k)*(1-Math.exp(-6*h)),c.k>.995&&(c.k=1),c.oy=-(1-c.k)*o,c.on=c.k>.35}})}phase(t,e,n,s,r,a){return this.box(t,e,n,s,{...r,fn:(o,l)=>{let c=a(o);l.on=c>0,l.vis=c}})}},Le=(i,t,e=0)=>["j",i,t,e],Y=(i,t)=>["g",i,t],Te=i=>["w",i],Kr=i=>["js",i],Re=i=>["t",i],ks=i=>["say",i],jr=i=>Te(t=>t.tags?.has(i)),m1={saltos(i,{n:t=4,gap:e=3,s:n=3,dy:s=0,mv:r=0,crumble:a=0,zig:o=1.5,sp:l=1}){let c=0,h=0,u=[],f=i.rnd()>.5?1:-1;for(let p=0;p<t;p++){c+=e,h+=s;let x=r&&p%2===(t>2?1:0)||r&&t<3,m=p*1.7,g=x?0:(p%2?f:-f)*o*.8,v=i.key("c"+p);u.push(i.box(g,c+n/2,n,n,{y:h,h:1.2,mat:a?"crumble":x?"plat":"floor",...x?{fn:(M,_)=>{_.ox=Math.sin(M.ht*l+m)*r}}:a?{key:v,onStep:M=>{M.age(v)>3.4&&M.set(v,!0)},fn:(M,_)=>{let E=M.age(v);_.on=!(E>.75&&E<3.2),_.vis=_.on?1:0,_.shake=E<.75?1:0}}:{}})),(p%2===0||a)&&i.heart(g,c+n/2,h),c+=n}c+=e;let d=[...u.map(Kr),Le(0,c+2.5,h)];return{len:c,dy:h,hint:r?"Plataformas con ritmo propio. Salta cuando se acerquen.":a?"Este suelo no aguanta tanto culo: \xA1no te quedes quieto!":"Salta de plataforma en plataforma. El Cerdito tiene doble salto y el Le\xF3n, zarpazo.",pig:d,lion:[Re(1.3),...d]}},gemelos(i,{d:t=1}){let e=i.key("g"),n=11;i.box(0,n/2,12,n);let s=-4.4,r=4.4,a=0,o=0;t>1&&(a=1.6,i.box(-4.4,5.5,2.6,2.6,{y:1.6,h:1.6,mat:"plat"}),i.box(4.4,5.5,2.6,2.6,{y:1.6,h:1.6,mat:"plat"}),o=1.6),i.btn(s,5.5,{key:e+"a",by:"pig",y:a}),i.btn(r,5.5,{key:e+"b",by:"lion",y:o}),t>2&&i.enemy(0,3.4,4.5,0,1.3),i.latch(e,c=>c.sig[e+"a"]&&c.sig[e+"b"]),i.gate(n-1,c=>c.has(e)),i.heart(0,2.5),i.heart(-4.4,5.5,a+.4),i.heart(4.4,5.5,o+.4);let l=(c,h)=>[...t>1?[Y(c,1.5),Le(c,5.5,h)]:[Y(c,5.5)],Te(u=>u.has(e)),Re(.8),Y(c*.6,7.6),Y(0,8),Y(0,n+2)];return{len:n,dy:0,hint:"Cada uno a su bot\xF3n: rosa para el Cerdito, dorado para el Le\xF3n. \xA1A la vez!",pig:l(s,a),lion:l(r,o)}},relevo(i,{n:t=1,d:e=1}){let n=0,s=[],r=[];for(let a=0;a<t;a++){let o=i.key("a"+a),l=i.key("c"+a),c=12.5,h=n;i.box(0,n+3,9,6),i.btn(-3,n+3,{key:o}),i.heart(3,n+3);let u=n+6+c/2,f=M=>M.sig[o]||M.sig[l];i.box(0,u,e>1?1.8:3,c,{h:.5,mat:"cloud",fn:(M,_,E)=>{_.k+=((f(M)?1:0)-_.k)*(1-Math.exp(-9*E)),_.on=_.k>.25,_.vis=_.k}}),i.heart(0,u),e>2&&i.hz("ball",{...yf(i,0,u,1.1,3.2,1.7)},vf),n+=6+c,i.box(0,n+3,9,6),i.btn(3,n+3,{key:l}),i.heart(-3,n+3);let d=n,p=a%2?s:r,x=a%2?r:s,m=`rl${i.mi}.${a}`,g=e>2?[Te(M=>y1(M,i.hazards,v))]:[],v=i.mi;p.push(Y(-3,h+3),jr(m),Te(f),Y(-1.5,h+3),Y(0,h+5),...g,Y(0,d+1),ks(m+"x")),x.push(Y(0,h+3),Te(M=>M.sig[o]),Re(.5),Y(0,h+5),...g,Y(0,d+1),Y(3,d+3),ks(m),jr(m+"x")),n+=6}return s.push(Y(0,n+2)),r.push(Y(0,n+2)),{len:n,dy:0,hint:"Uno pisa la placa y mantiene el puente. El que cruza, que devuelva el favor.",pig:s,lion:r}},lanzamiento(i,{d:t=1}){let e=12.5+Math.min(t,3)*.5,n=i.key("b");i.box(0,3,9,6),i.box(0,6+e+4,8,8),i.heart(0,6+e/2,3),i.heart(-3,6+e+2),i.heart(3,6+e+2),i.btn(0,6+e+5,{key:n,mode:"slam",r:1.2}),t>1&&i.enemy(0,6+e+2.2,3,0,1.1),i.riser(0,6+e/2,3,e,{h:.8,mat:"plat"},r=>r.has(n));let s="lz"+i.mi;return{len:14+e,dy:0,hint:"Le\xF3n: ac\xE9rcate al Cerdito, apunta y \xA1l\xE1nzalo! Cerdito: doble salto en el aire y culazo al bot\xF3n.",pig:[Y(0,5.2),ks(s),["fly",0,6+e+5],Y(0,6+e+5),["a1"],Te(r=>r.has(n)),Y(0,16+e)],lion:[Y(0,3.4),jr(s),Y(0,3.9),["face",0,30],["e",r=>r.players.pig.z!==void 0&&r.has(n)],Te(r=>r.has(n)),Re(1.2),Y(0,16+e)]}},muralla(i,{h:t=4.4,d:e=1}){let n=i.key("b");i.box(0,4.5,10,9),i.box(0,12,10,6,{y:t,h:t+1,mat:"wall2"}),i.btn(0,12.4,{key:n,mode:"slam",y:t,r:1.2}),e>1&&i.enemy(0,4,3.5,0,1.2);for(let a=1;a<=3;a++)i.riser(3.4,9-(4-a)*2+1-.01,2.6,2,{y:t*a/4,h:1,mat:"plat",depth:5},o=>o.has(n));i.heart(-3,3),i.heart(3,12,t),i.heart(-3,12,t),i.heart(-1,7.5,3.6);let s="mu"+i.mi,r=[Y(3.4,1.5),Le(3.4,4,t/4),Le(3.4,6,t/2),Le(3.4,8,t*.75),Le(3.4,11,t),Y(0,13),Y(0,17)];return{len:15,dy:t,hint:"Muy alto... Cerdito: salta sobre el lomo del Le\xF3n para rebotar y usa el doble salto. Arriba, \xA1culazo!",pig:[Y(-1.5,3.5),jr(s),Re(.3),["on",-1.5,11.5,t],Y(0,12.4),["a1"],Te(a=>a.has(n)),Re(.6),Y(0,13),Y(0,17)],lion:[Y(-1.5,7),ks(s),Te(a=>a.has(n)),Re(1.4),...r]}},grietas(i,{d:t=1}){let e=i.key("f"),n=i.key("cr"),s=18,r=-4.5;i.box(0,1.5,9,3),i.box(-3,5,3,4),i.box(3,5,3,4),i.box(0,5,3,4,{mat:"crack",h:.7,key:e,crack:1,fn:(o,l)=>{l.on=!o.has(e),l.vis=l.on?1:0}}),i.box(0,9.25,9,4.5,{mat:"floor"}),i.gate(8,()=>!1,{w:9}),i.box(0,9,9,18,{y:r,h:1,mat:"floor"});for(let o of[-1,1])i.box(o*5,9,1,18,{y:0,h:5.5,mat:"wall"});for(let o of[-3,0,3])i.box(o,9,3,2,{y:r+3.5,h:3.5,mat:"crate",crate:1,key:n+(o+3),fn:(l,c)=>{c.on=!l.has(n+(o+3)),c.vis=c.on?1:0}});i.box(0,13.2,9,1.6,{y:r+1.5,h:1.5,mat:"plat"}),i.box(0,14.8,9,1.6,{y:r+3,h:3,mat:"plat"}),i.box(0,16.8,9,2.4,{y:0,h:4.5,mat:"floor"}),i.heart(-3,5,r),i.heart(3,5,r),i.heart(0,11.2,r),t>1&&i.enemy(0,4.5,3,0,1.1,r);let a=[Y(0,11.5),Le(0,13.2,r+1.5),Le(0,14.8,r+3),Le(0,16.6,0),Y(0,s+2)];return{len:s,dy:0,low:r,hint:"Suelo agrietado: \xA1culazo del Cerdito! Abajo, el Le\xF3n rompe las cajas con su zarpazo.",pig:[Y(0,5),["a1"],Te(o=>o.has(e)),Re(1),Y(3,5),Te(o=>o.has(n+3)),Re(.5),Y(0,6),...a],lion:[Y(-3,5),Te(o=>o.has(e)),Re(.6),Y(0,5),Re(1),Y(0,6),["face",0,30],["a2"],Re(.4),Te(o=>o.has(n+3)),...a]}},rugido(i,{n:t=3,dur:e=0}){let n=[],s=[];i.box(0,2.5,8,5);let r=5,a=[];for(let o=0;o<t;o++){r+=2.4;let l=i.key("r"+o),c=o%2?1:-1;a.push(l);let h=p=>p.age(l)<(e||1e8),u=i.riser(c,r+1.6,3.2,3.2,{h:1.6,mat:"rune",key:l,dur:e},h);u.key=l,i.node("rune",c,r+1.6,{key:l,range:8.5,dur:e,y:0}),i.heart(c,r+1.6);let f=o?o%2?-1:1:0,d=o?r-4:4;n.push(["face",c,r+1.6],["rr",l],Te((p=>x=>p.k>.98)(u)),["js",u]),s.push(Te((p=>x=>p.k>.98)(u)),Re(.4),["js",u]),r+=3.2}return r+=2.4,n.unshift(Y(0,4)),s.unshift(Y(-2,3)),n.push(Le(0,r+2.5)),s.push(Le(0,r+2.5)),{len:r,dy:0,hint:e?"Los pilares se cansan pronto: ruge y \xA1corred juntos!":"Le\xF3n: ruge hacia las runas doradas para levantar pilares.",pig:s,lion:n}},cristales(i,{n:t=4,dur:e=9,s:n=2.8}){i.box(0,2.5,8,5);let s=5,r=i.key("x"),a=[];i.node("crystal",-2.6,3,{key:r,range:6});let o=c=>{let h=c.age(r);return h<e?h>e-2?.35+.65*Math.abs(Math.sin(h*9)):1:0};for(let c=0;c<t;c++){s+=2.8;let h=(c%2?1:-1)*1.2;a.push(i.phase(h,s+n/2,n,n,{h:.6,mat:"rainbow",y:0},o)),c%2&&i.heart(h,s+n/2),c===t>>1&&t>3&&i.node("crystal",h,s+n/2,{key:r,range:6,y:3.2}),s+=n}s+=2.8;let l=[Te(c=>c.age(r)<.6),...a.map(Kr),Le(0,s+2.5)];return{len:s,dy:0,hint:"Cerdito: haz \xABuwu\xBB junto al cristal y aparecer\xE1 un camino arco\xEDris. \xA1Dura poco!",pig:[Y(-.5,2.6),Re(1),["a2"],...l.slice(1)],lion:[Y(1.5,2.6),...l]}},molinos(i,{d:t=1,n:e=1}){let n=0,s=[];for(let r=0;r<e;r++){i.box(0,n+6.5,13,13),i.box(0,n+6.5,1.6,1.6,{y:1.6,h:1.6,mat:"plat"});let a=r%2?-1:1;fm(i,0,n+6.5,6,.45,(1+t*.16)*a,t>3?3:2),t>2&&fm(i,0,n+6.5,6,2,-.9*a,1);for(let[o,l]of[[-4,3],[4,3],[-4,10],[4,10]])i.heart(o,n+l);s.push(Y(3.5,n+2),Y(4.2,n+6.5),Y(3,n+11),Y(0,n+13.5)),n+=14.5,r<e-1&&s.push(Le(0,n+1))}return n-=1.5,{len:n,dy:0,hint:"Aspas giratorias: salta en el momento justo o saldr\xE1s volando.",pig:[["dodge"],...s,Y(0,n+2)],lion:[["dodge"],Re(1),...s,Y(0,n+2)]}},nalgadas(i,{n:t=4,per:e=3}){let n=t*4+2,s=[];i.box(0,n/2,6,n);for(let r=0;r<t;r++){let a=3+r*4,o=r*.37%1;x1(i,0,a,6,2.6,e,o),r<t-1&&i.heart(r%2?1.8:-1.8,a+2),s.push(Y(0,a-1.95),Te(c=>{let h=Io(c.ht/e+o);return h>.36&&h<.45}),Y(0,a+1.95))}return{len:n,dy:0,hint:"\xA1Lluvia de culos! Pasa justo cuando se levanten.",pig:[...s,Y(0,n+2)],lion:[Re(.5),...s,Y(0,n+2)]}},enemigos(i,{n:t=2,h:e=4.2}){i.box(0,7,12,14);let n=[];for(let a=0;a<t;a++)n.push(i.enemy(0,10.5-(t-1-a)*4,3.6,0,.9+a*.25));i.box(0,17,12,6,{y:e,h:e+1,mat:"wall2"}),i.heart(-4,2),i.heart(4,7),i.heart(-3,17,e),i.heart(3,17,e);let s=n[t-1],r=[Y(5,1.5),Y(5,9),["on",s,16.5,e],Y(0,17),Y(0,22)];return{len:20,dy:e,hint:"Los Gritones empujan. Con un \xABuwu\xBB se ablandan: \xA1rebota en ellos para subir!",pig:[Y(5,1.5),Y(5,8.8),["charm",s],["on",s,16.5,e],Y(0,17),ks("en"+i.mi),Te(a=>a.players.lion.y>s.y+e-1),Y(0,22)].map(a=>a),lion:[Y(-5,1.5),Y(-5,8.8),["waitcharm",s],["on",s,16.5,e],Y(0,17),Y(0,22)]}},colores(i,{n:t=5,gap:e=2.7,mv:n=0}){let s=0,r=[],a=[Re(.2)];for(let o=0;o<t;o++){s+=e;let l=o%4<2?-1:1,c=2.7,h=o%2?.5:0,u=n?{fn:(p,x)=>{x.oy=Math.sin(p.ht*1.4+o)*n}}:{},f=i.box(l*2,s+c/2,c,c,{only:"pig",mat:"pig",h:.8,y:h,...u}),d=i.box(-l*2,s+c/2,c,c,{only:"lion",mat:"lion",h:.8,y:h,...u});r.push(Kr(f)),a.push(Kr(d)),o%2&&(i.heart(-2,s+1.3,h),i.heart(2,s+1.3,h)),s+=c}return s+=e,r.push(Le(0,s+2.5)),a.push(Le(0,s+2.5)),{len:s,dy:0,hint:"El rosa solo sostiene al Cerdito y el dorado solo al Le\xF3n. \xA1Los caminos se cruzan!",pig:r,lion:a}},fantasma(i,{rows:t=5}){let e=0,n=[],s=[];i.box(0,2,13,4),e=4;for(let[r,a,o]of[["pig",-3.6,n],["lion",3.6,s]]){let l=1;for(let c=0;c<t;c++){let h=e+1.6+c*4+1.2;l=Ve(l+(i.rnd()<.5?-1:1),0,2),c===0&&(l=i.rnd()<.5?0:2);for(let u=0;u<3;u++){let f=i.key(`${r}${c}${u}`),d=u===l,p=i.box(a+(u-1)*2.45,h,2.2,2.4,{mat:"glass",h:.5,safe:d,sees:r==="pig"?"lion":"pig",key:f,...d?{}:{onStep:x=>{x.age(f)>2.4&&x.set(f,!0)},fn:(x,m)=>{let g=x.age(f);m.on=!(g>.12&&g<2.4),m.vis=m.on?1:0}}});d&&(o.push(Kr(p)),c%2&&i.heart(a+(u-1)*2.45,h))}}}return e+=1.6+t*4,i.box(0,e+2,13,4),n.unshift(Y(-3.6,3)),s.unshift(Y(3.6,3)),n.push(Le(-3.6,e+1.5),Y(0,e+5)),s.push(Le(3.6,e+1.5),Y(0,e+5)),{len:e+4,dy:0,hint:"Cristales falsos: solo T\xDA ves con un coraz\xF3n el camino seguro de tu compi. \xA1Gu\xEDale!",pig:n,lion:s}},balanza(i,{h:t=5}){let e=i.key("b");i.box(0,3,10,6);let n=(o,l,c)=>i.box(o,7.8,3.2,3.2,{mat:"lift",h:.6,y:0,fn:(h,u,f)=>{let d=h.has(e),p=d?cs(Math.sin(h.ht*.9+(o>0?0:3.14))*.9+.5):uh(h,u.mate)&&!uh(h,u)?1e-4:uh(h,u.mate)?1:0;u.k+=(p-u.k)*(1-Math.exp(-(d?3:1.6)*f)),u.oy=u.k*t}}),s=n(-2.6),r=n(2.6);s.mate=i.idx(r),r.mate=i.idx(s),s.heavy=1,s.fn=(o,l,c)=>{let h=o.has(e),u=h?cs(Math.sin(o.ht*.9)*.9+.5):0;l.k+=(u-l.k)*(1-Math.exp(-3*c)),l.oy=l.k*t},r.fn=(o,l,c)=>{let h=o.has(e),u=h?cs(Math.sin(o.ht*.9+3.14)*.9+.5):uh(o,s)?1:0;l.k+=(u-l.k)*(1-Math.exp(-(h?3:1.8)*c)),l.oy=l.k*t},i.box(0,13,10,6.8,{y:t,h:t+1,mat:"wall2"}),i.btn(-3,14,{key:e+"p",y:t}),i.latch(e,o=>o.sig[e+"p"]),i.heart(2.6,7.8,t),i.heart(3,14,t),i.heart(-3,2);let a=[Y(0,12.5),Y(0,18)];return{len:16.4,dy:t,hint:"Una balanza: si uno se sienta en la izquierda, la derecha sube. Arriba hay una placa para ayudar al otro.",pig:[Y(2.6,4),Le(2.6,7.8),Te(o=>r.k>.94),Le(2,11.5,t),Y(-3,14),Te(o=>o.has(e)),Y(0,14),Y(0,18)],lion:[Y(-2.6,4),Le(-2.6,7.8),Te(o=>o.has(e)),Te(o=>s.k>.93),Le(-1.5,11.5,t),...a]}},ventiladores(i,{h:t=6}){let e=i.key("a"),n=i.key("c");i.box(0,5,10,10),i.btn(-3.4,3,{key:e}),i.fan(2.6,7.6,3,3,t+1.6,{sig:a=>a.sig[e]||a.sig[n]}),i.box(0,13,10,6,{y:t,h:t+1,mat:"wall2"}),i.btn(-3,13,{key:n,y:t}),i.heart(2.6,7.6,3),i.heart(2.6,7.6,5.5),i.heart(3.4,2),i.heart(3,13.5,t);let s=i.Y(t),r=a=>[Y(2.6,4),Y(2.6,7.6),["up",t+.6],["fly",2.2,12.5]];return{len:16,dy:t,hint:"Una placa enciende el g\xE9iser. Uno flota arriba, pisa la otra placa y sube al compi.",pig:[Y(2.6,3),Te(a=>a.sig[e]),Re(.4),...r(),Y(-3,13),Te(a=>a.players.lion.y>s-.5&&a.players.lion.grounded),Y(0,14),Y(0,18)],lion:[Y(-3.4,3),Te(a=>a.sig[n]),Re(.4),...r(),Re(.5),Y(0,14),Y(0,18)]}},laseres(i,{n:t=4,d:e=1}){let n=t*4+2,s=[];i.box(0,n/2,6,n);for(let r=0;r<t;r++){let a=3+r*4,o=2.8-e*.12,l=r*.41;if(r%2&&e>1)dm(i,a,.45,()=>!0),s.push(Y(0,a-1.5),["j",0,a+1.7,0,1]);else{let c=h=>Io(h.ht/o+l)<.5;for(let h of[.4,1.3,2.2,3.1,4])dm(i,a,h,c);s.push(Y(0,a-1.6),Te(h=>{let u=Io(h.ht/o+l);return u>.52&&u<.62}),Y(0,a+1.7))}r<t-1&&i.heart(r%2?2:-2,a+2)}return{len:n,dy:0,hint:"Rayos: espera a que se apaguen. Los bajos se saltan.",pig:[...s,Y(0,n+2)],lion:[Re(.4),...s,Y(0,n+2)]}},pendulos(i,{n:t=3,w:e=2.6,sp:n=1.8}){let s=t*4.4+2,r=[],a=i.mi;i.box(0,s/2,e,s,{mat:"plat"});let o=[];for(let l=0;l<t;l++){let c=3.2+l*4.4;o.push(i.hz("ball",yf(i,0,c,1.05,4.4,n+l%2*.25,l*1.1),vf)),l<t-1&&i.heart(0,c+2.2),r.push(Y(0,c-2),Te(h=>mm(h,o[l])),Y(0,c+2))}return{len:s,dy:0,hint:"Bolas de demolici\xF3n. Calcula el vaiv\xE9n y cruza.",pig:[...r,Y(0,s+2)],lion:[Re(.8),...r,Y(0,s+2)]}},baile(i,{k:t=5,per:e=4.5}){let n=i.key("d"),s=3,r=[],a=14;i.box(0,1,12,2),i.box(0,13,12,2);for(let u=0;u<9;u++)r.push(i.box((u%3-1)*s,3.5+Math.floor(u/3)*s,s,s,{mat:"dance",h:1,di:u}));i.box(-5.25,6.5,1.5,9),i.box(5.25,6.5,1.5,9);let o=u=>{let f=Math.floor(u.ht/e),d=Math.floor(Ln(i.seed,f,5)*9),p=(d+1+Math.floor(Ln(i.seed,f,6)*8))%9;return[d,p,f]},l={key:n,k:t,pair:o,cells:r,z:0};for(let u of r)u.dance=l;let c=u=>u.count(n,t);i.latches.push({key:"__"+n,test:u=>{let f=c(u);if(f>=t)return!1;let[d,p,x]=o(u);if(f&&Math.floor(u.st.get(n+(f-1))*u.hs/e)===x)return!1;let m=M=>u.pl.map(_=>!_.dead&&_.grounded&&_.ground===r[M]),g=m(d),v=m(p);return(g[0]&&v[1]||g[1]&&v[0])&&u.set(n+f),!1}}),i.gate(a-1,u=>u.has(n+(t-1))),i.heart(-5,6.5),i.heart(5,6.5),i.heart(0,6.5);let h=u=>[Y(u?1:-1,1),["dance",l,u],Y(u?5:-5,10),Y(u?4:-4,12.3),Y(0,12.3),Y(0,a+2)];return{len:a,dy:0,hint:`\xA1Pista de baile! Se iluminan dos baldosas: ocupadlas a la vez. ${t} aciertos abren la puerta.`,pig:h(0),lion:h(1)}},persecucion(i,{L:t=46,v:e=5.3}){let n=i.key("ch"),s=Math.floor((t-8)/6),r=[],a=0;i.box(0,4,8,8),a=8;let o=i.mi;r.push(Y(0,4));for(let p=0;p<s;p++){let x=Math.floor(i.rnd()*3);if(x===0)i.box(0,a+1.5+2.25,8,4.5),r.push(Le(0,a+2.6),Y(0,a+5.6)),i.heart(p%2?2:-2,a+3.6);else if(x===1)i.box(0,a+3,8,6),i.box(0,a+3,8,.8,{y:1.1,h:1.1,mat:"plat"}),r.push(Y(0,a+1.2),["j",0,a+4.6,0,1],Y(0,a+5.5)),i.heart(p%2?2:-2,a+3,1.6);else{i.box(0,a+3,8,6);let m=p%2?1:-1;i.box(m*1.6,a+3,4.8,1,{y:5,h:5,mat:"wall2"}),r.push(Y(-m*2.5,a+1.5),Y(-m*2.5,a+5)),i.heart(-m*2.5,a+3)}a+=6}let l=a,c=i.O.slice(),h=i.R,u=p=>{let x=p.x-c[0],m=p.z-c[2];return h===0?m:h===1?x:h===2?-m:-x},f=p=>{let x=p.age(n);return x*e*p.hs<l+6?x*e*p.hs-6:null};i.hz("chase",{key:n,front:f,loc:u,len:l,O:c,R:h,w:9},(p,x)=>{let m=u(x),g=f(p);if(!((h%2?Math.abs(x.z-c[2]):Math.abs(x.x-c[0]))>9||Math.abs(x.y-c[1])>12)){if(g===null){m>1.5&&m<5&&p.set(n,!0);return}if(m>1.5&&m<5&&g>7&&!p.pl.some(M=>!M.dead&&u(M)>g&&u(M)<l+7)){p.set(n,!0);return}if(m>.5&&m<l&&m<g&&m>g-9)return"kill"}});let d="pc"+o;return{len:l,dy:0,hint:"\xA1El Gran Grito os persigue! Corred y no mir\xE9is atr\xE1s.",pig:[Y(-1.5,0),ks(d),jr(d+"l"),...r,Y(0,l+2)],lion:[Y(1.5,0),ks(d+"l"),jr(d),Re(.35),...r,Y(0,l+2)]}},antorchas(i,{dur:t=9}){let e=i.key("t"),n=15;i.box(0,n/2,15,n);let s=[["torch",5.5,3],["crystal",-5.5,3],["torch",-5.5,11],["crystal",5.5,11]].map(([r,a,o],l)=>(i.box(a,o,1.2,1.2,{y:1.4,h:1.4,mat:"plat"}),i.node(r,a,o,{key:e+l,range:3.6,y:0,dur:t,lit:1})));return i.latch(e,r=>s.every(a=>r.age(a.key)<t)),i.gate(n-1,r=>r.has(e),{w:15}),i.enemy(0,7.2,4.5,0,1.2),i.heart(0,4),i.heart(-5.5,7),i.heart(5.5,7),{len:n,dy:0,hint:"Antorchas para el rugido, cristales para el \xABuwu\xBB. Encended los cuatro antes de que se apague el primero.",pig:[["loop",r=>r.has(e),[Y(-5,1),["a2"],Y(-2,1.2),Y(6.6,1.2),Y(7,9),["a2"],Re(1.5)]],Y(3,12.3),Y(0,12.3),Y(0,n+2)],lion:[["loop",r=>r.has(e),[Y(5,1),["face",5.5,3],["a1"],Y(2,1),Y(-3.5,1),Y(-7,1.5),Y(-7,9),["face",-5.5,11],["a1"],Re(1.5)]],Y(-3,12.3),Y(0,12.3),Y(0,n+2)]}},cinta(i,{n:t=3,v:e=3}){let n=0,s=[];for(let r=0;r<t;r++){let o=r%2?1:-1;i.box(0,n+8/2,6,8,{mat:"conv",conv:r%3===2?[0,-e]:[o*e,0]}),i.box(-o*1.4,n+3,3.2,.8,{y:2.6,h:2.6,mat:"plat"}),i.box(o*1.4,n+6.2,3.2,.8,{y:2.6,h:2.6,mat:"plat"}),pm(i,3.35,n+8/2,.7,8),pm(i,-3.35,n+8/2,.7,8),i.heart(o*1.6,n+3),i.heart(-o*1.6,n+6.2),s.push(Y(o*1.5,n+1.2),Y(o*1.5,n+4.5),Y(-o*1.5,n+4.6),Y(-o*1.5,n+7.7)),n+=8}return{len:n,dy:0,hint:"Cintas transportadoras: te arrastran hacia los pinchos. \xA1Corre a contramano!",pig:[...s,Y(0,n+2)],lion:[Re(1.2),...s,Y(0,n+2)]}},escalada(i,{n:t=8,crumble:e=0}){let n=[],r=0;i.box(0,3,10,6),i.box(0,9.5,3,3,{y:t*1.35-.5,h:t*1.35+6,mat:"wall"});let a=[[-3.6,7],[-3.6,11],[0,13.2],[3.6,11],[3.6,7],[0,5.8]];for(let h=0;h<t;h++){r+=1.35;let[u,f]=a[h%6],d=i.key("c"+h),p=e&&h%2;n.push(i.box(u,f,2.7,2.7,{y:r,h:.7,mat:p?"crumble":"plat",...p?{key:d,onStep:x=>{x.age(d)>3.4&&x.set(d,!0)},fn:(x,m)=>{let g=x.age(d);m.on=!(g>.9&&g<3),m.vis=m.on?1:0,m.shake=g<.9?1:0}}:{}})),h%2===0&&i.heart(u,f,r)}let[o,l]=a[(t-1)%6];i.box(0,17.5,10,5,{y:r,h:1});let c=[...n.map(Kr),Le(Ve(o,-3,3),16.5,r),Y(0,18),Y(0,22)];return{len:20,dy:r,hint:"Torre arriba. Si uno se queda corto, que use al otro de trampol\xEDn.",pig:[Y(-3,4),...c],lion:[Y(3,2),Re(2),Y(-3,4),...c]}},trampolines(i,{n:t=3,h:e=3.6}){i.box(0,2.5,8,5);let n=5,s=[Y(0,4)];for(let r=0;r<t;r++){n+=3.4;let a=(r%2?1:-1)*1.2;i.box(a,n+1.4,2.8,2.8,{mat:"bounce",bounce:16,h:1.2,y:0}),i.heart(a,n+1.4,3),s.push(["b",a,n+1.4]),n+=2.8}return n+=2.8,i.box(0,n+3,8,6,{y:e,h:1.4}),i.heart(-2,n+3,e),i.heart(2,n+3,e),s.push(["fly",0,n+2.5],Y(0,n+4),Y(0,n+8)),{len:n+6,dy:e,hint:"Duraznos el\xE1sticos: rebota de culo en culo sin parar. \xA1Boing!",pig:s,lion:[Re(2.2),...s]}},unicornio(i,{L:t=44,v:e=5,d:n=1}){let s=i.key("u"),r=i.O.slice(),a=i.R;i.box(0,2,8,4);let o=(u,f)=>u.pl.every(d=>!d.dead&&d.grounded&&d.ground===f),l=i.box(0,7,4,5,{mat:"unicorn",h:.8,fn:(u,f)=>{let d=u.age(s)*e*u.hs,p=t-9.2,x;if(d<p)x=d;else if(d<p+5*e)x=p;else{let m=d-p-5*e;x=Math.max(0,p-m*2.2),x<=0&&(x=0,f.ready=1,o(u,f)&&u.set(s,!0))}x>0&&(f.ready=0),f.oz=x,f.u=x,f.oy=Math.sin(u.T*2)*.12}}),c=Math.floor((t-16)/5.5);for(let u=0;u<c;u++){let f=14+u*5.5,d=u%3;d===1&&n>1?i.hz("ball",yf(i,0,f,1,3.6,1.9,u),vf):gm(i,0,f,3.4,.55,0),i.heart(u%2?1.2:-1.2,f,.8)}i.box(0,t+2,8,4);let h=[Te(()=>l.u>=t-9.3)];return{len:t+4,dy:0,hint:"\xA1El Expreso Unicornio! Arranca cuando sub\xEDs los dos. Salta las barras.",pig:[Y(-1.2,3),Te(()=>l.u===0),Le(-1.1,6.5),["ride",l,-1.1,t-9.3],Le(0,t+2),Y(0,t+6)],lion:[Y(1.2,2.5),Te(()=>l.u===0),Le(1.1,7.8),["ride",l,1.1,t-9.3],Le(0,t+2.5),Y(0,t+6)]}}};function uh(i,t){return typeof t=="number"&&(t=i.solids[t]),i.pl.some(e=>!e.dead&&e.grounded&&Math.abs(e.x-t.x)<t.hx+.2&&Math.abs(e.z-t.z)<t.hz+.2&&Math.abs(e.y-t.y-t.hy)<.4)}function fm(i,t,e,n,s,r,a){let[o,l]=i.w(t,e),c=i.Y(s);return i.hz("rotor",{x:o,y:c,z:l,len:n,sp:r,arms:a},function(h,u){if(u.y>c+.3||u.y+u.h<c-.3)return;let f=u.x-o,d=u.z-l;for(let p=0;p<a;p++){let x=h.ht*r+p*6.2832/a,m=f*Math.cos(x)+d*Math.sin(x),g=-f*Math.sin(x)+d*Math.cos(x);if(m>.6&&m<n+.2&&Math.abs(g)<u.r+.18){let v=Math.sign(r);return[-Math.sin(x)*v+f*.04,Math.cos(x)*v+d*.04,11,8]}}})}function g1(i){return i<.12?5*(1-(i/.12)**2):i<.3?0:i<.62?5*cs((i-.3)/.32):i>.9?5+Math.sin((i-.9)*90)*.12:5}function x1(i,t,e,n,s,r,a){let[o,l]=i.w(t,e),c=i.Y(0),h=i.R%2,u=(h?s:n)/2,f=(h?n:s)/2;return i.hz("squash",{x:o,y:c,z:l,hx:u,hz:f,per:r,ph:a,hAt:d=>g1(Io(d.ht/r+a))},function(d,p){let x=Io(d.ht/r+a);if(!(x>.31&&x<.99)&&Math.abs(p.x-o)<u&&Math.abs(p.z-l)<f+p.r*.4&&p.y+p.h>c+this.hAt(d)&&p.y<c+this.hAt(d)+2)return"kill"})}function yf(i,t,e,n,s,r,a=0){let[o,l]=i.w(t,e),[c,h]=i.rv(1,0);return{x:o,y:i.Y(1.05),z:l,r:n,amp:s,sp:r,ph:a,ax:c,az:h,len:9,at(u){let f=Math.sin(u.ht*r+a)*s;return[o+c*f,this.y+f*f/(2*this.len),l+h*f,f]}}}function vf(i,t){let[e,n,s]=this.at(i),r=t.y+t.h/2-n;if(Math.hypot(t.x-e,t.z-s)<this.r+t.r*.8&&Math.abs(r)<this.r+t.h*.35){let o=Math.cos(i.ht*this.sp+this.ph);return[this.ax*o+(t.x-e)*.3,this.az*o+(t.z-s)*.3,12,7]}}function mm(i,t){let e=t.at(i)[3],n=Math.cos(i.ht*t.sp+t.ph);return Math.abs(e)>t.amp*.45&&Math.abs(e)<t.amp*.8&&e*n>0}function y1(i,t,e){let n=t.find(s=>s.kind==="ball"&&s.seg===e);return!n||mm(i,n)}function dm(i,t,e,n){return gm(i,0,t,3.1,e,0,n)}function gm(i,t,e,n,s,r,a=()=>!0){let[o,l]=i.w(t,e),c=i.R%2,h=i.Y(s);return i.hz("laser",{x:o,y:h,z:l,half:n,odd:c,on:a},function(u,f){if(!a(u))return;let d=c?f.z-l:f.x-o,p=c?f.x-o:f.z-l;if(Math.abs(d)<n+f.r&&Math.abs(p)<f.r*.7&&f.y<h+.08&&f.y+f.h>h-.08)return"kill"})}function pm(i,t,e,n,s){let[r,a]=i.w(t,e),o=i.R%2,l=(o?s:n)/2,c=(o?n:s)/2,h=i.Y(0);return i.hz("spikes",{x:r,y:h,z:a,hx:l,hz:c},(u,f)=>Math.abs(f.x-r)<l+f.r*.3&&Math.abs(f.z-a)<c&&f.y<h+.6&&f.y>h-1.5?"kill":null)}function xm(i){let t=new _f(i.seed||1),e=0,n=1,s=[],r=c=>{t.mi=t.segs.length;let h=t.box(0,3.5,7,7,{mat:c?"goal":"pad",h:1.4}),[u,f]=t.w(0,3.5),[d,p]=t.rv(1,0),[x,m]=t.rv(0,1);return t.cps.push({x:u,y:t.O[1],z:f,sx:d,sz:p,yaw:Math.atan2(x,m),goal:c,seg:t.mi}),t.segs.push({x:u,y:t.O[1],z:f,pad:1}),[u,f]},[a,o]=r(!1);i.mods.forEach(([c,h={}],u)=>{let f=0;u>0&&(u%2===1||i.twisty)&&(e=n>0?1:0,n=-n,f=9.5),t.R=e;{let v=t.cps[t.cps.length-1],[M,_]=t.rv(0,1),[E,w]=t.rv(1,0);Object.assign(v,{yaw:Math.atan2(M,_),sx:E,sz:w})}if(f){let[v,M]=t.rv(0,3.5);t.O=[a+v,t.O[1],o+M],t.box(0,f/2,5,f,{mat:"floor",h:1,path:1})}let[d,p]=t.rv(0,3.5+f);t.O=[a+d,t.O[1],o+p],t.mi=t.segs.length,t.segs.push({x:t.O[0],y:t.O[1],z:t.O[2]});let x=m1[c](t,h);s.push({name:c,seg:t.mi,O:t.O.slice(),R:e,...x});let[m,g]=t.rv(0,x.len);t.O=[t.O[0]+m,t.O[1]+x.dy,t.O[2]+g],[a,o]=r(u===i.mods.length-1&&!i.boss)});let l={...i,builder:t,mlist:s,mods:i.mod||{}};for(let c of["solids","buttons","hazards","fans","enemies","hearts","cps","nodes","latches","segs"])l[c]=t[c];if(i.boss){t.R=e;let[c,h]=t.rv(0,3.5),u=12.5;t.O=[a+c,t.O[1],o+h],t.mi=t.segs.length,t.segs.push({x:t.O[0],y:t.O[1],z:t.O[2]}),t.box(0,u,u*2,u*2,{mat:"arena",h:2});let[f,d]=t.w(0,u),p=t.box(0,u,3.6,3.6,{y:4,h:4,mat:"boss",boss:1});p.hidden=1;let x=t.cps[t.cps.length-1],[m,g]=t.w(0,2.2);t.cps.push({x:m,y:t.O[1],z:g,sx:x.sx,sz:x.sz,yaw:x.yaw,seg:t.mi,arena:1}),l.boss={kind:i.boss,name:i.bossName,cx:f,cz:d,y:t.O[1],R:u,solid:t.idx(p),hp:i.hp||3,moves:i.moves,seed:i.seed,hard:i.hard,rings:[],met:[],strips:[],atk:[],phase:0,state:"idle",x:f,z:d,h:0},s.push({name:"jefe",seg:t.mi,O:t.O.slice(),R:e,len:25,dy:0,hint:"Esquiva hasta que el jefe se canse. El Le\xF3n ruge para marearlo; el Cerdito rebota en el Le\xF3n y le da un culazo en la cabeza."})}return l}var Ys=[{id:"arcoiris",name:"Pradera Arco\xEDris",desc:"Donde el Conejo Chill\xF3n cabalga su unicornio"},{id:"gala",name:"Gran Gala",desc:"M\xE1rmol, focos y Don Esmoquin"},{id:"cadenas",name:"Ciudad Cadena",desc:"Ne\xF3n, p\xFAas y la Reina Cadena"},{id:"bosque",name:"Bosque del Lobo",desc:"Tormenta, hielo y aullidos"},{id:"sabana",name:"Sabana del Durazno",desc:"El le\xF3n sali\xF3 a cazar\u2026 duraznos"}],ne=(i,t,e={})=>({name:i,mods:t,...e}),qn=i=>["saltos",i],Hs=i=>["gemelos",{d:i}],hs=(i,t)=>["relevo",{n:i,d:t}],us=i=>["lanzamiento",{d:i}],Qr=i=>["muralla",{d:i}],Po=i=>["grietas",{d:i}],Gs=(i,t)=>["rugido",{n:i,dur:t}],Mf=(i,t)=>["cristales",{n:i,dur:t}],Vs=(i,t)=>["molinos",{d:i,n:t}],ta=(i,t)=>["nalgadas",{n:i,per:t}],Lo=i=>["enemigos",{n:i}],ea=(i,t)=>["colores",{n:i,mv:t}],Do=i=>["fantasma",{rows:i}],na=()=>["balanza",{}],ia=()=>["ventiladores",{}],sa=(i,t)=>["laseres",{n:i,d:t}],Ws=(i,t)=>["pendulos",{n:i,sp:t}],Xs=(i,t)=>["baile",{k:i,per:t}],ra=(i,t)=>["persecucion",{L:i,v:t}],fh=i=>["antorchas",{dur:i}],dh=(i,t)=>["cinta",{n:i,v:t}],aa=(i,t)=>["escalada",{n:i,crumble:t}],qs=i=>["trampolines",{n:i}],ph=(i,t,e)=>["unicornio",{L:i,d:t,v:e}],oa=[ne("Primeros pasitos uwu",[qn({n:3,gap:2.2,s:3.6}),Qr(1),Hs(1)]),ne("L\xE1nzame, Melenas",[us(1),qn({n:4,gap:2.8}),hs(1,1)]),ne("Culos el\xE1sticos",[qs(3),Po(1),Lo(1)]),ne("Rugido y suspiro",[Gs(3),Mf(4,10),Hs(2)]),ne("Lluvia de culos",[ta(4,3.2),na(),qn({n:4,gap:2.6,mv:2})]),ne("Molinos de caramelo",[Vs(1,1),ea(5),us(1),Lo(2)]),ne("Expreso Unicornio",[ph(44,1,4.6),qs(4),ra(38,4.8)]),ne("Jefe: Conejo Chill\xF3n",[qn({n:3,gap:2.6})],{boss:"conejo",bossName:"Conejo Chill\xF3n",moves:["hop","meteor"],hp:3}),ne("Etiqueta rigurosa",[Xs(4,5),hs(1,1),qn({n:5,gap:3})]),ne("Alfombra traicionera",[qn({n:5,gap:2.6,crumble:1}),ia(),Hs(2)]),ne("Focos indiscretos",[sa(4,1),Qr(1),Mf(5,10)]),ne("El vals de los botones",[Xs(5,4.5),na(),Gs(4),ta(4,3)]),ne("Copas de cristal",[Do(4),us(2),qn({n:4,gap:3,mv:2.2})]),ne("Ascensor social",[aa(8),ia(),Po(2)]),ne("Huida del banquete",[ra(44,5),hs(2,1),sa(5,2),qs(3)]),ne("Jefe: Don Esmoquin",[Xs(3,5)],{boss:"esmoquin",bossName:"Don Esmoquin",moves:["strip","hop"],hp:3}),ne("Bolas de demolici\xF3n",[Ws(3,1.7),Qr(2),ea(6)]),ne("F\xE1brica de p\xFAas",[dh(3,2.6),Hs(3),ta(5,2.8)]),ne("Fuego y suspiros",[fh(10),Gs(4,7),Ws(4,1.8)]),ne("Cortocircuito",[sa(5,2),hs(2,2),Vs(2,1)]),ne("Subterr\xE1neo",[Po(2),dh(4,2.8),us(2),Lo(2)]),ne("Rascacielos",[aa(10,1),ia(),Ws(4,2)]),ne("Concierto salvaje",[Xs(6,3.8),ra(50,5.2),sa(6,3),na()]),ne("Jefe: Reina Cadena",[Ws(3,1.9)],{boss:"reina",bossName:"Reina Cadena",moves:["sweep","meteor","hop"],hp:4}),ne("Primera helada",[qn({n:5,gap:2.6,s:3.4}),Hs(2),Vs(1,1)],{mod:{ice:1}}),ne("Ojos en la niebla",[Do(5),Gs(4,7),Qr(2)],{mod:{dark:1}}),ne("Ventisca",[ea(6),qn({n:4,gap:2.6,s:3.6}),ia()],{mod:{wind:3}}),ne("Aullido lejano",[fh(9),qs(4),hs(2,3)],{mod:{dark:1}}),ne("Lago congelado",[Vs(2,2),["cristales",{n:4,dur:12,s:3.4}],hs(2,1)],{mod:{ice:1}}),ne("La cacer\xEDa",[ra(56,5.3),us(3),Lo(2),aa(8)],{mod:{dark:1}}),ne("Ojo de la tormenta",[qn({n:5,gap:2.8,mv:1.6}),na(),Ws(4,1.9),ea(7,.4)],{mod:{wind:2.5}}),ne("Jefe: Lobo Lunar",[Gs(3,7)],{boss:"lobo",bossName:"Lobo Lunar",moves:["wind","strip","hop"],hp:4,mod:{storm:1}}),ne("El le\xF3n sali\xF3 a cazar",[ra(56,5.4),us(3),Vs(3,1),Hs(3)]),ne("Gravedad opcional",[qn({n:5,gap:5,mv:2}),aa(8),qs(4)],{mod:{lowg:1}}),ne("Expreso nocturno",[ph(66,2,5),Do(6),sa(6,3)],{mod:{dark:1}}),ne("Todos a bailar",[Xs(8,3.6),dh(4,3),fh(8.5),ta(6,2.6)]),ne("Confianza ciega",[hs(3,2),Do(6),ea(8,.4),Po(2)]),ne("Torre Durazno",[aa(12,1),ia(),qs(5),na(),Qr(2)]),ne("El gran popurr\xED",[ph(50,2,5.2),Xs(6,3.6),Gs(5,6.5),Vs(4,1),Ws(5,2),us(3)]),ne("Jefe final: El Gran Durazno",[ta(4,2.7)],{boss:"durazno",bossName:"El Gran Durazno",moves:["hop","sweep","strip","meteor"],hp:5,hard:1})].map((i,t)=>({...i,id:t,world:Math.floor(t/8),seed:101+t*13}));function ym(i,t=1){let e=Bs(i*97+t*1013),n=Math.min(1,t/10),s=c=>c[Math.floor(e()*c.length)],r=[()=>qn({n:4+(e()*3|0),gap:2.4+n,mv:e()<.5?1.5+n*.6:0}),()=>qn({n:5,gap:2.6,crumble:1}),()=>Hs(1+(e()*3|0)),()=>hs(1+(e()*2|0),1+(e()*3|0)),()=>us(1+(e()*3|0)),()=>Qr(1+(e()*2|0)),()=>Po(1+(e()*2|0)),()=>Gs(3+(e()*2|0),e()<n?7:0),()=>Mf(4,10-n),()=>Vs(1+(n*3|0),1),()=>ta(4+(e()*3|0),3.2-n*.6),()=>Lo(1+(e()*2|0)),()=>ea(5+(e()*3|0)),()=>Do(4+(e()*3|0)),na,ia,()=>sa(4+(e()*3|0),1+(n*2|0)),()=>Ws(3+(e()*2|0),1.7+n*.3),()=>Xs(4+(n*3|0),5-n*1.2),()=>ra(38+(n*18|0),4.8+n*.5),()=>fh(10-n),()=>dh(3,2.6+n*.4),()=>aa(8,e()<n?1:0),()=>qs(3+(e()*2|0)),()=>ph(44,1+(n|0),4.8)],a=[],o=new Set,l=Math.min(5,3+(t/4|0));for(;a.length<l;){let c=e()*r.length|0;o.has(c)||(o.add(c),a.push(r[c]()))}return{name:`Reto infinito \xB7 etapa ${t}`,mods:a,seed:i+t*17,id:1e3+t,world:e()*5|0,endless:i,stage:t,mod:t>3?s([{},{},{dark:1},{wind:2}]):{}}}var bf=(i,t)=>xm(i>=1e3?ym(t,i-1e3):oa[i]),vm=(i,t)=>i>=1e3?ym(t,i-1e3):oa[i];var la={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Yn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},v1=new Ps(-1,1,1,-1,0,1),Sf=class extends Ae{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},_1=new Sf,fs=class{constructor(t){this._mesh=new we(_1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,v1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var $s=class extends Yn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ge?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Wi.clone(t.uniforms),this.material=new Ge({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new fs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var No=class extends Yn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},mh=class extends Yn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var gh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new nt);this._width=n.width,this._height=n.height,e=new Ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $s(la),this.copyPass.material.blending=Hi,this.timer=new co}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}No!==void 0&&(a instanceof No?n=!0:a instanceof mh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var xh=class extends Yn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Pt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var _m={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ca=class i extends Yn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new Pt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ke(r,a,{type:an,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ke(r,a,{type:an,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ke(r,a,{type:an,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=_m;this.highPassUniforms=Wi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ge({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new nt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wi.clone(la.uniforms),this.blendMaterial=new Ge({uniforms:this.copyUniforms,vertexShader:la.vertexShader,fragmentShader:la.fragmentShader,premultipliedAlpha:!0,blending:Ai,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pt,this._oldClearAlpha=1,this._basic=new Qn,this._fsQuad=new fs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ge({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ge({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ca.BlurDirectionX=new nt(1,0);ca.BlurDirectionY=new nt(0,1);var Uo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var yh=class extends Yn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Wi.clone(Uo.uniforms),this.material=new kr({name:Uo.name,uniforms:this.uniforms,vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader}),this._fsQuad=new fs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ho?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===po?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===go?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ns?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===mo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var wf=class extends $s{constructor(t){super({uniforms:{tDiffuse:{value:null},tD:{value:null},pi:{value:new ce},pj:{value:new ce},px:{value:new nt}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse,tD;uniform mat4 pi,pj;uniform vec2 px;
vec3 P(vec2 u){vec4 q=pi*vec4(vec3(u,texture2D(tD,u).r)*2.-1.,1.);return q.xyz/q.w;}
void main(){vec4 c=texture2D(tDiffuse,v);float d=texture2D(tD,v).r;if(d>.9999){gl_FragColor=c;return;}vec3 p=P(v);vec3 a=P(v+vec2(px.x,0.))-p,a2=p-P(v-vec2(px.x,0.)),b=P(v+vec2(0.,px.y))-p,b2=p-P(v-vec2(0.,px.y));if(abs(a2.z)<abs(a.z))a=a2;if(abs(b2.z)<abs(b.z))b=b2;vec3 n=normalize(cross(a,b));
float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;float r=.65*pj[1][1]*.5/-p.z;float o=0.;for(int i=0;i<14;i++){float f=(float(i)+.5)/14.;float t=g+float(i)*2.39996;vec2 u=v+vec2(cos(t)*px.x/px.y,sin(t))*r*sqrt(f);vec3 w=P(u)-p;float l=length(w);o+=max(0.,dot(n,w/(l+1e-4))-.12)*smoothstep(1.3,.2,l);}
float k=1.-clamp(o/14.*2.1,0.,.75)*smoothstep(70.,30.,-p.z);gl_FragColor=vec4(c.rgb*mix(vec3(.32,.16,.36),vec3(1.),k),c.a);}`}),this.camera=t}render(t,e,n){let s=this.uniforms;s.tD.value=n.depthTexture,s.pi.value.copy(this.camera.projectionMatrixInverse),s.pj.value.copy(this.camera.projectionMatrix),s.px.value.set(1/n.width,1/n.height),super.render(t,e,n)}},Fo={bajo:{scale:.75,shadows:0,bloom:0,ao:0,msaa:0,grass:0,particles:200,decor:.35,env:0},medio:{scale:1,shadows:1024,bloom:1,ao:0,msaa:0,grass:2500,particles:500,decor:.7,env:1},alto:{scale:1,shadows:2048,bloom:1,ao:0,msaa:4,grass:7e3,particles:900,decor:1,env:1},ultra:{scale:1,shadows:4096,bloom:1,ao:1,msaa:4,grass:16e3,particles:1600,decor:1.5,env:1}},vh=class{constructor(t){let e=this.r=new lh({canvas:t,antialias:!0,powerPreference:"high-performance"});e.toneMapping=Ns,e.toneMappingExposure=.92,e.shadowMap.type=Ls,e.info.autoReset=!1,this.dyn=1,this.ft=16,this.ftN=0,this.comp=null,this.s={},this.key="";let n=e.getContext().getExtension("WEBGL_debug_renderer_info");this.gpu=n?e.getContext().getParameter(n.UNMASKED_RENDERER_WEBGL):""}guess(){let t=this.gpu.toLowerCase(),e=matchMedia("(pointer:coarse)").matches;return/swiftshader|llvmpipe|basic render/.test(t)?"bajo":e||/intel.*(hd|uhd)|mali|adreno|vega (3|6|8)/.test(t)?"medio":"alto"}apply(t){this.s=t,this.r.shadowMap.enabled=t.shadows>0,this.dyn=1,this.resize()}resize(){let t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio||1,2)*this.s.scale*this.dyn;this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.comp&&(this.comp.setPixelRatio(n),this.comp.setSize(t,e))}tick(t){if(!this.s.dynres||document.hidden||(this.ft+=(Math.min(t,.1)*1e3-this.ft)*.05,++this.ftN<90))return;let e=this.s.fps?1e3/this.s.fps:16.7;this.ft>e*1.3&&this.dyn>.55?(this.dyn=Math.max(.55,this.dyn-.1),this.resize(),this.ftN=0):this.ft<e*1.07&&this.dyn<1?(this.dyn=Math.min(1,this.dyn+.05),this.resize(),this.ftN=-120):this.ftN=60}build(t,e){this.comp?.dispose();for(let o of this.passes||[])o.dispose?.();let n=new Ke(4,4,{type:an,samples:this.s.msaa,depthTexture:this.s.ao?new ui(4,4,Xn):null}),s=this.comp=new gh(this.r,n);this.rp=new xh(t,e),s.addPass(this.rp),this.passes=[this.rp],this.s.ao?(this.ao=new wf(e),s.addPass(this.ao),this.passes.push(this.ao)):this.ao=null,this.bloom=new ca(new nt(innerWidth/2,innerHeight/2),.3,.5,1.05),s.addPass(this.bloom);let r=new yh;s.addPass(r);let a=new $s({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tDiffuse;varying vec2 v;void main(){vec3 c=texture2D(tDiffuse,v).rgb;float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.12);vec2 q=v-.5;c*=1.-dot(q,q)*.42;c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c,1.);}"});s.addPass(a),this.passes.push(this.bloom,r,a),this.resize()}render(t,e){let n=this.r;n.info.reset();let s=this.s.bloom||this.s.ao;if(e.length===1&&s){let l=t.uuid+this.s.ao+this.s.msaa;(l!==this.key||!this.comp)&&(this.build(t,e[0]),this.key=l),this.rp.camera=e[0],this.rp.scene=t,this.ao&&(this.ao.camera=e[0]),this.comp.render();return}n.setRenderTarget(null);let r=innerWidth,a=innerHeight;if(e.length===1){n.setScissorTest(!1),n.setViewport(0,0,r,a),n.render(t,e[0]);return}n.setScissorTest(!0);let o=r>a;e.forEach((l,c)=>{let h=o?c*r/2:0,u=o?0:(1-c)*a/2,f=o?r/2:r,d=o?a:a/2;n.setViewport(h,u,f,d),n.setScissor(h,u,f,d),n.shadowMap.autoUpdate=c===0,n.render(t,l)}),n.shadowMap.autoUpdate=!0,n.setScissorTest(!1)}},Xi={uT:{value:0},uP0:{value:new L},uP1:{value:new L}},Mh=`float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return vn(p)*.55+vn(p*2.1)*.28+vn(p*4.3)*.17;}`,M1={earth:`float n=fbm(p*1.3);float ed=.2+.16*vn(p*vec3(3.,0.,3.));vec3 g=mix(cTop,cTop*1.22+.02,smoothstep(.35,.7,n));g*=.9+.2*vn(p*9.);
    if(top)col=g;else{float st=vn(vec3(p.x*.6,h*2.6+n*1.4,p.z*.6));vec3 e=mix(cSide*.72,cSide*1.12,st);float s=smoothstep(.72,.78,vn(p*2.7));e=mix(e,e*1.35+.05,s);e*=1.-.45*clamp(h/6.,0.,1.);col=mix(g*.92,e,smoothstep(ed-.03,ed+.03,h));}rough=.92;`,snow:"float n=fbm(p*1.1);float ed=.22+.3*pow(vn(p*vec3(2.4,0.,2.4)),2.);vec3 g=mix(cTop,vec3(.78,.86,1.),smoothstep(.45,.75,n)*.55);if(top){col=g;rough=mix(.75,.18,uIce);float sp=step(.985,h31(floor(p*26.)));emi+=vec3(.5,.6,.8)*sp*.5;if(uIce>.5){float cr=smoothstep(.03,.0,abs(vn(p*.9+4.)-.5));col=mix(vec3(.58,.8,.95),vec3(.85,.96,1.),n);col=mix(col,vec3(1.),cr*.6);}}else{float st=vn(vec3(p.x*.9,p.y*2.4,p.z*.9));vec3 e=mix(cSide*.6,cSide*1.25,st);e*=1.-.4*clamp(h/6.,0.,1.);col=mix(g,e,smoothstep(ed-.02,ed+.03,h));rough=.88;}",marble:"float e=min(S.x-abs(L.x),S.z-abs(L.z));if(top){vec2 q=floor(p.xz/1.5+.01);float ck=mod(q.x+q.y,2.);float v=smoothstep(.09,.0,abs(fbm(p*1.1+ck*7.)-.5));col=mix(cTop,cAcc,ck);col=mix(col,mix(vec3(.62),vec3(.42,.36,.5),ck),v*.45);vec2 gr=abs(fract(p.xz/1.5+.01)-.5);float gl=smoothstep(.485,.495,max(gr.x,gr.y));col=mix(col,vec3(.55,.42,.2),gl*.8);rough=.16;if(e<.24&&e>.13){col=vec3(.95,.66,.24);metal=.9;rough=.25;}}else{col=mix(cSide,cSide*.55,clamp(h/5.,0.,1.));float fl=abs(fract((abs(N.x)>.5?p.z:p.x)*1.4)-.5);col*=.75+.5*fl;rough=.45;if(h<.3&&h>.12){col=vec3(.95,.66,.24);metal=.9;rough=.25;}}",metal:"float e=min(S.x-abs(L.x),S.z-abs(L.z));vec2 q=top?p.xz:vec2(abs(N.x)>.5?p.z:p.x,p.y);vec2 f=fract(q/1.6);float ln=step(.975,max(f.x,f.y));vec2 rv=abs(f-.5);float r=smoothstep(.05,.035,length(rv-.41));float n=fbm(p*2.);col=mix(top?cTop:cSide,(top?cTop:cSide)*1.35,n);col*=1.-.55*ln;col+=r*.12;metal=.55;rough=.38+.25*n;if(top&&e<.32&&e>.0){float d=step(.5,fract((p.x+p.z)*1.1));col=mix(vec3(.07,.06,.1),cAcc*.8,d);metal=.1;rough=.6;}if(!top&&h>.2&&h<.3){emi+=cAcc*1.7;}",candy:"float e=min(S.x-abs(L.x),S.z-abs(L.z));float n=vn(p*2.);col=(top?cTop:cSide)*(.93+.12*n);if(top&&e<.3&&e>.16)col=cAcc;if(!top){float d=step(.5,fract((L.x+L.y+L.z)*.55));col=mix(cSide,cAcc,d*.8*step(.12,h)*step(h,1.4));col*=1.-.3*clamp(h/5.,0.,1.);}rough=.42;",wood:"vec3 a=abs(N);vec2 q=a.y>.5?L.xz:a.x>.5?L.zy:L.xy;vec2 s=a.y>.5?S.xz:a.x>.5?S.zy:S.xy;float g=vn(vec3(q.x*1.2,q.y*14.,3.));col=mix(vec3(.62,.36,.17),vec3(.85,.56,.28),g);vec2 b=s-abs(q);float fr=min(b.x,b.y);float dg=abs(q.x/s.x-q.y/s.y)*.7;if(fr<.22||dg<.13)col=mix(vec3(.44,.24,.12),vec3(.6,.35,.18),g);col*=.55+.45*smoothstep(.0,.05,abs(fr-.22));rough=.8;",rune:"float n=fbm(p*1.6);col=mix(vec3(.34,.31,.42),vec3(.5,.46,.58),n);float r=length(L.xz);float rg=smoothstep(.07,.02,abs(r-min(S.x,S.z)*.68))+smoothstep(.06,.02,abs(r-min(S.x,S.z)*.42));float an=atan(L.z,L.x);float gl=step(.55,fract(an*2.55))*smoothstep(.11,.05,abs(r-min(S.x,S.z)*.55));if(top)emi+=vec3(1.,.62,.15)*(rg+gl)*(1.+.4*sin(uT*3.));else{float e=smoothstep(.1,.03,abs(h-.45));emi+=vec3(1.,.55,.12)*e;}rough=.75;",crack:"float n=fbm(p*1.3);col=mix(cTop,cSide,.45)*(.7+.4*n);vec2 q=L.xz*1.7;vec2 i=floor(q),f=fract(q);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=vec2(h31(vec3(i+g,1.)),h31(vec3(i+g,2.)));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}float c=smoothstep(.12,.02,b-a);col*=1.-.7*c;emi+=vec3(1.,.25,.5)*c*(.55+.35*sin(uT*4.));rough=.9;",rainbow:"float k=fract(L.z/(S.z*2.)+.5+uT*.12);vec3 r=.55+.45*cos(6.2832*(k+vec3(0.,.33,.67)));col=mix(r,vec3(1.),.25);emi+=r*.45;rough=.25;",conv:"vec2 dir=uDir;float a=dot(p.xz,dir),b=dot(p.xz,vec2(-dir.y,dir.x));float e=min(S.x-abs(L.x),S.z-abs(L.z));if(top){float c=step(.5,fract(a*.6-uT*length(uDir2)*.6+abs(fract(b*.5)-.5)*1.));col=mix(vec3(.13,.12,.17),vec3(.98,.72,.15),c*.75);if(e<.25)col=vec3(.3,.28,.36);rough=.6;}else{col=vec3(.22,.2,.28);rough=.5;metal=.4;}",glass:"float e=min(S.x-abs(L.x),S.z-abs(L.z));col=vec3(.75,.92,1.);emi+=vec3(.35,.6,.8)*smoothstep(.14,.05,e)*.8;rough=.06;",dance:"float e=min(S.x-abs(L.x),S.z-abs(L.z));float w=smoothstep(.1,.3,e);col=top?mix(vec3(.08),uGlow*.35+.05,w):vec3(.1,.09,.14);if(top)emi+=uGlow*w*uGl*(.75+.25*sin(length(L.xz)*7.-uT*7.));rough=.2;",cloud:"float n=fbm(p*1.4+vec3(uT*.1,0.,0.));col=mix(cTop,cAcc,n*.6);emi+=col*.22;rough=1.;",team:"float e=min(S.x-abs(L.x),S.z-abs(L.z));float r=length(L.xz);col=mix(cSide,cTop,step(.0,.5));float s=step(.5,fract((L.x+L.z)*.9));col=mix(cTop,cTop*.86,s);if(top&&e<.24)col=vec3(1.);emi+=cTop*.18;rough=.4;"},Mm=new Map;function bm(i,t={}){let e=i+JSON.stringify(t),n=!t.own&&Mm.get(e);if(n)return n;let s=(l,c)=>({value:new Pt(l||c)}),r=new Vn({roughness:.8,transparent:!!t.opacity,opacity:t.opacity||1});t.opacity&&(r.depthWrite=t.opacity>.6);let a=t.dir||[1,0],o=Math.hypot(...a)||1;return r.u={cTop:s(t.top,"#fff"),cSide:s(t.side,"#999"),cAcc:s(t.acc,"#f8c"),uIce:{value:t.ice?1:0},uDir:{value:new nt(a[0]/o,a[1]/o)},uDir2:{value:new nt(...a)},uGlow:{value:new Pt("#446")},uGl:{value:.3},uSh:{value:0}},r.onBeforeCompile=l=>{Object.assign(l.uniforms,r.u,Xi),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aL,aS,aW;varying vec3 vL,vS,vW,vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=aL;vS=aS;vW=aW;vO=normal;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL,vS,vW,vO;uniform vec3 cTop,cSide,cAcc,uGlow;uniform float uT,uIce,uGl;uniform vec2 uDir,uDir2;${Mh}`).replace("#include <color_fragment>",`vec3 L=vL,S=vS,p=vW,N=vO,col=vec3(1.),emi=vec3(0.);float rough=.8,metal=0.,h=S.y-L.y;bool top=N.y>.6;{${M1[i]}}diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rough;").replace("#include <metalnessmap_fragment>","float metalnessFactor=metal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=emi;")},r.customProgramCacheKey=()=>"surf-"+i,t.own||(Mm.set(e,r),r.userData.keep=!0),r}var _h=class{constructor(t){this.n=t,this.i=0;let e=this.g=new Ae;this.p=new Float32Array(t*3),this.c=new Float32Array(t*3),this.d=new Float32Array(t*4),this.v=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t).fill(1),this.s=new Float32Array(t),this.gr=new Float32Array(t),e.setAttribute("position",new Ne(this.p,3).setUsage(35048)),e.setAttribute("color",new Ne(this.c,3).setUsage(35048)),e.setAttribute("d",new Ne(this.d,4).setUsage(35048)),this.m=new Ge({transparent:!0,depthWrite:!1,vertexColors:!0,uniforms:{px:{value:innerHeight}},vertexShader:"attribute vec4 d;varying vec4 D;varying vec3 C;uniform float px;void main(){D=d;C=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=d.x>0.?min(160.,d.x*px/-m.z):0.;}",fragmentShader:`varying vec4 D;varying vec3 C;void main(){vec2 q=gl_PointCoord*2.-1.;q.y=-q.y;float s=sin(D.w),c=cos(D.w);q=mat2(c,-s,s,c)*q;float a;if(D.z<.5)a=smoothstep(1.,.2,length(q));else if(D.z<1.5){q*=1.25;q.y+=.15;float k=q.x*q.x+q.y*q.y-.7;a=smoothstep(.06,-.03,k*k*k-q.x*q.x*q.y*q.y*q.y);}else if(D.z<2.5){float an=atan(q.x,q.y);a=smoothstep(.05,-.02,length(q)-.45-.4*pow(.5+.5*cos(an*5.),2.));}else a=step(abs(q.x),.8)*step(abs(q.y),.45);if(a*D.y<.01)discard;gl_FragColor=vec4(C*1.15,a*D.y);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.o=new Ga(e,this.m),this.o.frustumCulled=!1,this.col=new Pt}add(t,e,n,s,r,a,o,l,c,h=0,u=0){let f=this.i=(this.i+1)%this.n,d=f*3;this.p[d]=t,this.p[d+1]=e,this.p[d+2]=n,this.v[d]=s,this.v[d+1]=r,this.v[d+2]=a,this.col.set(o),this.c[d]=this.col.r,this.c[d+1]=this.col.g,this.c[d+2]=this.col.b,this.s[f]=l,this.life[f]=this.max[f]=c,this.d[f*4+2]=h,this.d[f*4+3]=h===3?Math.random()*6:0,this.gr[f]=u}burst(t,e,n,s,r={}){let{sp:a=4,up:o=3,c:l=["#fff"],s:c=.25,life:h=.7,type:u=0,gr:f=8,flat:d=0}=r;s=Math.ceil(s*Math.min(1,this.n/700));for(let p=0;p<s;p++){let x=Math.random()*6.283,m=(.4+Math.random()*.6)*a;this.add(t,e,n,Math.cos(x)*m,d?Math.random()*.8:o*(.3+Math.random()),Math.sin(x)*m,l[Math.random()*l.length|0],c*(.6+Math.random()*.8),h*(.6+Math.random()*.7),u,f)}}update(t){for(let n=0;n<this.n;n++){if(this.life[n]<=0){this.d[n*4]=0;continue}this.life[n]-=t;let s=n*3,r=Math.max(0,this.life[n]/this.max[n]),a=Math.exp(-1.6*t);this.v[s]*=a,this.v[s+2]*=a,this.v[s+1]-=this.gr[n]*t,this.p[s]+=this.v[s]*t,this.p[s+1]+=this.v[s+1]*t,this.p[s+2]+=this.v[s+2]*t,this.d[n*4]=this.s[n]*(.5+.5*r),this.d[n*4+1]=Math.min(1,r*2),this.d[n*4+2]===3&&(this.d[n*4+3]+=t*6)}let e=this.g.attributes;e.position.needsUpdate=e.color.needsUpdate=e.d.needsUpdate=!0,this.m.uniforms.px.value=innerHeight*.95}};function zn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ae;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Sm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let p=Sm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Sm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Pn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ne(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var b1=new Float64Array(1),Fw=new Int32Array(b1.buffer);var zo=new L;function ei(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;zo.copy(t),zo[n]=0,zo.normalize();let c=.5*a/(a+o),h=1-zo.angleTo(i)/l;return Math.sign(zo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var bh=class i extends Dn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new L,m=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[v+0]=ei(x,c,"z","y",r,n),d[v+1]=1-ei(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[v+0]=1-ei(x,c,"z","y",r,n),d[v+1]=1-ei(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[v+0]=1-ei(x,c,"x","z",r,t),d[v+1]=ei(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-ei(x,c,"x","z",r,t),d[v+1]=1-ei(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-ei(x,c,"x","y",r,t),d[v+1]=1-ei(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[v+0]=ei(x,c,"x","y",r,t),d[v+1]=1-ei(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var S1=i=>new Pt(i);function $e(i,{cell:t=.05,k:e=.08,noise:n=null,kc:s=.05}={}){let r=i.map(C=>{let I={...C,c:S1(C.c||"#fff"),k:C.k??e};if(C.t==="c")I.ab=[C.b[0]-C.a[0],C.b[1]-C.a[1],C.b[2]-C.a[2]],I.l2=I.ab[0]**2+I.ab[1]**2+I.ab[2]**2||1e-6,I.r2=C.r2??C.r;else if(typeof C.r=="number"&&(I.r=[C.r,C.r,C.r]),C.rot){let O=new ce().makeRotationFromEuler(new Hn(...C.rot)).invert().elements;I.m=O}return I}),a=[1e9,1e9,1e9],o=[-1e9,-1e9,-1e9];for(let C of r)if(!C.sub)for(let I=0;I<3;I++){let O,z;if(C.t==="c"){let W=Math.max(C.r,C.r2);O=Math.min(C.a[I],C.b[I])-W,z=Math.max(C.a[I],C.b[I])+W}else{let W=C.m?Math.max(...C.r):C.r[I];O=C.p[I]-W,z=C.p[I]+W}a[I]=Math.min(a[I],O),o[I]=Math.max(o[I],z)}for(let C=0;C<3;C++)a[C]-=t*2.5,o[C]+=t*2.5;let l=(C,I,O,z)=>{if(C.t==="c"){let ot=I-C.a[0],Ut=O-C.a[1],Z=z-C.a[2],lt=(ot*C.ab[0]+Ut*C.ab[1]+Z*C.ab[2])/C.l2;return lt=lt<0?0:lt>1?1:lt,Math.hypot(ot-C.ab[0]*lt,Ut-C.ab[1]*lt,Z-C.ab[2]*lt)-(C.r+(C.r2-C.r)*lt)}let W=I-C.p[0],B=O-C.p[1],$=z-C.p[2];if(C.m){let ot=C.m,Ut=ot[0]*W+ot[4]*B+ot[8]*$,Z=ot[1]*W+ot[5]*B+ot[9]*$;$=ot[2]*W+ot[6]*B+ot[10]*$,W=Ut,B=Z}let k=C.r,K=Math.hypot(W/k[0],B/k[1],$/k[2]),it=Math.hypot(W/(k[0]*k[0]),B/(k[1]*k[1]),$/(k[2]*k[2]));return it<1e-6?-Math.min(...k):K*(K-1)/it},c=(C,I,O)=>{let z=1e9;for(let W of r){let B=l(W,C,I,O),$=W.k;if(W.sub){let k=Math.max($-Math.abs(-B-z),0)/$;z=Math.max(z,-B)+k*k*$*.25}else{let k=Math.max($-Math.abs(z-B),0)/$;z=Math.min(z,B)-k*k*$*.25}}return n?z+n(C,I,O):z},h=[0,1,2].map(C=>Math.ceil((o[C]-a[C])/t)+1),[u,f,d]=h,p=new Float32Array(u*f*d);for(let C=0,I=0;C<d;C++)for(let O=0;O<f;O++)for(let z=0;z<u;z++,I++)p[I]=c(a[0]+z*t,a[1]+O*t,a[2]+C*t);let x=new Int32Array(u*f*d).fill(-1),m=[],g=[],v=1,M=u,_=u*f,E=[0,v,M,v+M,_,v+_,M+_,v+M+_],w=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let C=0;C<d-1;C++)for(let I=0;I<f-1;I++)for(let O=0;O<u-1;O++){let z=O+I*M+C*_,W=0;for(let it=0;it<8;it++)p[z+E[it]]<0&&(W|=1<<it);if(W===0||W===255)continue;let B=0,$=0,k=0,K=0;for(let[it,ot]of w){if((W>>it&1)===(W>>ot&1))continue;let Ut=p[z+E[it]],Z=p[z+E[ot]],lt=Ut/(Ut-Z);B+=(it&1)+((ot&1)-(it&1))*lt,$+=(it>>1&1)+((ot>>1&1)-(it>>1&1))*lt,k+=(it>>2)+((ot>>2)-(it>>2))*lt,K++}x[z]=m.length/3,m.push(a[0]+(O+B/K)*t,a[1]+(I+$/K)*t,a[2]+(C+k/K)*t)}for(let C=1;C<d-1;C++)for(let I=1;I<f-1;I++)for(let O=1;O<u-1;O++){let z=O+I*M+C*_,W=p[z]<0,B=($,k,K,it,ot)=>{$<0||k<0||K<0||it<0||(ot?g.push($,k,K,$,K,it):g.push($,K,k,$,it,K))};W!==p[z+v]<0&&B(x[z],x[z-M],x[z-M-_],x[z-_],!W),W!==p[z+M]<0&&B(x[z],x[z-_],x[z-_-v],x[z-v],!W),W!==p[z+_]<0&&B(x[z],x[z-v],x[z-v-M],x[z-M],!W)}let y=m.length/3,S=new Float32Array(y*3),D=new Float32Array(y*3),R=t*.5;for(let C=0;C<y;C++){let I=m[C*3],O=m[C*3+1],z=m[C*3+2],W=c(I+R,O,z)-c(I-R,O,z),B=c(I,O+R,z)-c(I,O-R,z),$=c(I,O,z+R)-c(I,O,z-R),k=Math.hypot(W,B,$)||1;S[C*3]=W/k,S[C*3+1]=B/k,S[C*3+2]=$/k;let K=0,it=0,ot=0,Ut=0,Z=1e9,lt=r.map(St=>{let Dt=St.sub?Math.abs(l(St,I,O,z))*(St.paint?.4:4)+(St.paint?0:1):l(St,I,O,z);return Dt<Z&&(Z=Dt),Dt});r.forEach((St,Dt)=>{let mt=Math.exp(-(lt[Dt]-Z)/s*3);K+=St.c.r*mt,it+=St.c.g*mt,ot+=St.c.b*mt,Ut+=mt}),D[C*3]=K/Ut,D[C*3+1]=it/Ut,D[C*3+2]=ot/Ut}let U=new Ae;return U.setAttribute("position",new Jt(m,3)),U.setAttribute("normal",new Ne(S,3)),U.setAttribute("color",new Ne(D,3)),U.setIndex(g),U.computeBoundingSphere(),U}var Tf=new Map,Ue=(i,t)=>{if(!Tf.has(i)){let e=t();e.userData.keep=!0,Tf.set(i,e)}return Tf.get(i)},Ef={uRim:{value:new Pt("#ffd9f0")},uRimK:{value:.34}};function Zs(i={}){let t=new Vn({vertexColors:!0,roughness:.62,...i});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Ef),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim;uniform float uRimK;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float rimF=pow(1.0-saturate(dot(normalize(vViewPosition),normal)),2.6);totalEmissiveRadiance+=(uRim*0.55+diffuseColor.rgb*0.6)*rimF*uRimK;totalEmissiveRadiance+=diffuseColor.rgb*0.06;`)},t.customProgramCacheKey=()=>"soft",t}var Sh={},Bo=(i,t)=>(Sh[i]||(Sh[i]=t(),Sh[i].userData.keep=!0),Sh[i]),cn=()=>Bo("soft",()=>Zs()),he=(i,t=.5,e={})=>Bo("p"+i+t+(e.metalness||"")+(e.emissive||""),()=>new Vn({color:i,roughness:t,...e})),wm=()=>Bo("eye",()=>new Is({color:"#160b14",roughness:.08,clearcoat:1})),w1=()=>Bo("wh",()=>new Qn({color:"#fff"})),We=()=>Ue("sph",()=>new ki(1,20,14));function Et(i,t,e,n=0,s=0,r=0,a=1){let o=new we(t,e);return o.position.set(n,s,r),Array.isArray(a)?o.scale.set(...a):o.scale.setScalar(a),o.castShadow=!0,i.add(o),o}var fn=(i,t,e,n)=>{let s=new ke;return s.position.set(t,e,n),i.add(s),s},ha=(i,t,e=20,n=6)=>new no(new Ur(i.map(s=>new L(...s))),e,t,n);function qi(i,t,e,n,s,r,a="#3a1420"){let o=fn(i,t,e,n);o.rotation.y=r;let l=new ke;o.add(l);let c=Et(l,We(),wm(),0,0,0,[s,s*1.15,s*.6]);c.castShadow=!1;for(let[u,f,d]of[[-.3,.42,.33],[.32,-.35,.17]]){let p=Et(l,We(),w1(),s*u,s*f,s*.5,s*d);p.castShadow=!1}let h=Et(o,Ue("arc"+s.toFixed(3),()=>{let u=[];for(let f=0;f<=10;f++){let d=Math.PI*(1+f/10);u.push([Math.cos(d)*s*1.05,Math.sin(d)*s*.85+s*.3,s*.35])}return ha(u,s*.2,14,6)}),he(a,.6));return h.visible=!1,h.castShadow=!1,{g:o,open:l,cl:h}}var Oo=(i,t,e,n,s,r="#8a3049")=>{let a=[];for(let l=0;l<=16;l++){let c=l/16*2;a.push([(c-1)*1,-Math.abs(Math.sin(c*Math.PI))*.62,0])}let o=Et(i,Ue("wm",()=>ha(a,.13,24,6)),he(r,.6),t,e,n,s);return o.castShadow=!1,o};function Tm(){let i=new ke,t=fn(i,0,0,0),e=fn(t,0,.46,0),n="#ffa9bb",s="#ffc6d0",r="#f58aa3";Et(e,Ue("pigb",()=>$e([{t:"e",p:[0,.02,.05],r:[.34,.33,.44],c:n},{t:"e",p:[0,-.08,.08],r:[.28,.27,.36],c:s},{t:"e",p:[-.165,.03,-.33],r:[.225,.25,.23],c:n,k:.035},{t:"e",p:[.165,.03,-.33],r:[.225,.25,.23],c:n,k:.035},{t:"e",p:[.2,.2,.08],r:[.12,.1,.13],c:r,k:.06}],{cell:.036,k:.1,kc:.09})),cn());let a=fn(e,0,.17,-.5);Et(a,Ue("pigt",()=>{let x=[];for(let m=0;m<=26;m++){let g=m/26*11;x.push([Math.sin(g)*.065,Math.cos(g)*.065,-m*.0085])}return ha(x,.026,60,7)}),he("#f58aa3",.6));let o=fn(e,0,.2,.42);Et(o,Ue("pigh",()=>$e([{t:"e",p:[0,.06,.05],r:[.31,.285,.28],c:n},{t:"e",p:[-.17,-.06,.15],r:.13,c:"#ff9ab0"},{t:"e",p:[.17,-.06,.15],r:.13,c:"#ff9ab0"},{t:"c",a:[0,-.03,.22],b:[0,-.03,.36],r:.125,c:"#ff8fa8",k:.05},{t:"e",p:[-.05,-.02,.485],r:[.026,.042,.05],c:"#a83f5c",sub:1,paint:1,k:.02},{t:"e",p:[.05,-.02,.485],r:[.026,.042,.05],c:"#a83f5c",sub:1,paint:1,k:.02}],{cell:.03,k:.09,kc:.05})),cn());let l=Ue("pige",()=>$e([{t:"e",p:[0,.1,0],r:[.11,.17,.045],c:n},{t:"e",p:[0,.09,.035],r:[.07,.12,.03],c:"#ff7f9d"}],{cell:.025,k:.03,kc:.03})),c=[-1,1].map(x=>{let m=Et(o,l,cn(),x*.19,.25,.02);return m.rotation.set(.45,x*-.25,x*-.45),m}),h=[qi(o,-.155,.1,.285,.062,-.4),qi(o,.155,.1,.285,.062,.4)],u=Oo(o,0,-.165,.335,.055);for(let x of[-1,1]){let m=Et(o,We(),Bo("blush",()=>new Qn({color:"#ff5f86",transparent:!0,opacity:.45,depthWrite:!1})),x*.245,-.02,.245,[.055,.035,.02]);m.rotation.y=x*.8,m.castShadow=!1}let f=Ue("pigl",()=>$e([{t:"c",a:[0,.02,0],b:[0,-.2,0],r:.1,r2:.082,c:n},{t:"c",a:[0,-.225,.01],b:[0,-.24,.01],r:.088,c:"#b8536e",k:.02}],{cell:.03,k:.04,kc:.02})),d=[[-.17,.26],[.17,.26],[-.18,-.24],[.18,-.24]].map(([x,m])=>{let g=fn(e,x,-.14,m);return Et(g,f,cn()),g}),p=fn(o,0,.32,.02);return{root:i,tilt:t,body:e,head:o,tail:a,ears:c,eyes:h,mouth:u,legs:d,hat:p,by:.46,role:"pig",scale:1}}var wh=(i,t)=>(e,n,s)=>i*(Math.sin(e*t+n*t*.6)*Math.sin(n*t*1.1-s*t*.5)*Math.sin(s*t+e*t*.4));function Em(){let i=new ke,t=fn(i,0,0,0),e=fn(t,0,.68,0),n="#e8a54b",s="#ffdca0",r="#a8521f",a="#7a3514";Et(e,Ue("lib",()=>$e([{t:"e",p:[0,0,.1],r:[.33,.34,.5],c:n},{t:"e",p:[0,-.12,.12],r:[.26,.25,.42],c:s},{t:"e",p:[-.15,.02,-.38],r:[.22,.27,.25],c:n,k:.04},{t:"e",p:[.15,.02,-.38],r:[.22,.27,.25],c:n,k:.04}],{cell:.042,k:.12,kc:.09})),cn());let o=fn(e,0,.14,-.58);Et(o,Ue("lit",()=>ha([[0,0,0],[0,.02,-.2],[0,.18,-.38],[0,.42,-.42]],.035,20,7)),he(n,.7)),Et(o,Ue("lit2",()=>$e([{t:"e",p:[0,.5,-.41],r:[.1,.16,.1],c:r}],{cell:.035,noise:wh(.02,40)})),cn());let l=fn(e,0,.26,.55),c=Et(l,Ue("lim",()=>{let v=[{t:"e",p:[0,0,-.14],r:[.5,.52,.3],c:r}];for(let M=0;M<13;M++){let _=M/13*6.283;v.push({t:"e",p:[Math.cos(_)*.4,Math.sin(_)*.42-.02,-.05+M%2*.05],r:[.17,.17,.16],c:M%2?r:a,k:.05})}for(let M=0;M<9;M++){let _=M/9*6.283+.3;v.push({t:"e",p:[Math.cos(_)*.33,Math.sin(_)*.35-.05,-.3],r:.18,c:M%2?a:r,k:.05})}return v.push({t:"e",p:[0,.44,.1],r:[.14,.13,.14],c:"#c56a2a",k:.05}),$e(v,{cell:.045,k:.1,kc:.06,noise:wh(.022,26)})}),cn());Et(l,Ue("lih",()=>$e([{t:"e",p:[0,.02,.1],r:[.3,.29,.27],c:n},{t:"e",p:[-.075,-.09,.33],r:[.105,.085,.09],c:"#fff1d6",k:.03},{t:"e",p:[.075,-.09,.33],r:[.105,.085,.09],c:"#fff1d6",k:.03},{t:"c",a:[0,.08,.3],b:[0,0,.38],r:.07,c:n,k:.06},{t:"e",p:[0,0,.43],r:[.06,.04,.035],c:"#6b2a2a",k:.02},{t:"e",p:[0,-.2,.26],r:[.1,.07,.09],c:"#fff1d6",k:.05}],{cell:.033,k:.08,kc:.035})),cn());let h=Ue("lie",()=>$e([{t:"e",p:[0,.04,0],r:[.1,.1,.05],c:n},{t:"e",p:[0,.04,.035],r:[.06,.06,.03],c:"#ffc9a0"}],{cell:.03,k:.03,kc:.03})),u=[-1,1].map(v=>{let M=Et(l,h,cn(),v*.27,.27,.13);return M.rotation.z=v*-.5,M}),f=[qi(l,-.125,.075,.345,.052,-.3),qi(l,.125,.075,.345,.052,.3)],d=Oo(l,0,-.125,.425,.05,"#6b2a2a"),p=Et(l,We(),he("#7a1f33",.7),0,-.19,.36,[.09,.1,.05]);p.visible=!1;let x=Ue("lil",()=>$e([{t:"c",a:[0,.05,0],b:[0,-.36,0],r:.125,r2:.09,c:n},{t:"e",p:[0,-.41,.045],r:[.115,.08,.14],c:s,k:.05}],{cell:.037,k:.05,kc:.05})),m=[[-.18,.33],[.18,.33],[-.18,-.34],[.18,-.34]].map(([v,M])=>{let _=fn(e,v,-.19,M);return Et(_,x,cn()),_}),g=fn(l,0,.42,.06);return{root:i,tilt:t,body:e,head:l,tail:o,ears:u,eyes:f,mouth:d,roarM:p,legs:m,hat:g,mane:c,by:.68,role:"lion",scale:1}}function Am(i,t,e,n,s=0){let r=Math.hypot(t.vx,t.vz),a=Ve(r/7,0,1);i.ph=(i.ph||0)+n*(4+r*2.1);let o=t.yaw-(i.yaw??t.yaw);o=Math.atan2(Math.sin(o),Math.cos(o)),i.yaw=(i.yaw??t.yaw)+o*(1-Math.exp(-14*n)),i.root.rotation.y=i.yaw;let l=!t.grounded,c=i.legs,h=Math.sin(i.ph),u=.95*a,f=l?[.9,.9,-.9,-.9]:[h*u,-h*u,-h*u,h*u];if(a>.85&&!l){let S=Math.sin(i.ph*1.15);f[0]=S,f[1]=S*.8+.2,f[2]=-S,f[3]=-S*.8-.2}let d=1-Math.exp(-18*n);c.forEach((S,D)=>{S.rotation.x=un(S.rotation.x,f[D],d)}),i.idle=r<.3&&!l&&!t.slam?(i.idle||0)+n:0;let p=i.idle>5||s?1:0;i.sit=un(i.sit||0,p,1-Math.exp(-6*n));let x=l?Ve(-t.vy*.03,-.5,.5):-Math.sin(i.ph*1.15)*.07*a,m=0;t.slam?(x=-1.45,i.spin=(i.spin||0)+n*22):i.spin=0,t.dashT>0&&(x=.18),i.tilt.rotation.x=un(i.tilt.rotation.x,x-i.sit*.55,1-Math.exp(-16*n)),i.tilt.rotation.y=t.slam===1&&t.slamHover>0?i.spin:un(i.tilt.rotation.y%6.283,0,.4),i.body.position.y=i.by+Math.abs(h)*.05*a+Math.sin(e*2.4)*.008-i.sit*.1*i.by*2+(t.slam?.15:0),i.sit>.02&&(c[2].rotation.x-=i.sit*1*d*3,c[3].rotation.x-=i.sit*1*d*3,c[0].rotation.x+=i.sit*.55*d*2,c[1].rotation.x+=i.sit*.55*d*2),i.sqv=(i.sqv||0)+((t.sq||0)*1.6-(i.sqs||0))*260*n,i.sqv*=Math.exp(-11*n),i.sqs=Ve((i.sqs||0)+i.sqv*n,-.45,.5);let g=i.sqs,v=i.scale*(i.pop??1);i.tilt.scale.set((1-g*.45)*v,(1+g*.8)*v,(1-g*.45+(t.dashT>0?.3:0))*v),t.dead&&(t.deadKind==="squash"?i.tilt.scale.set(1.6*v,.12*v,1.6*v):i.tilt.scale.multiplyScalar(Ve((t.deadT-.75)*3,.001,1)));let M=t.anim&&t.animT<(t.anim==="roar"?.6:1.4)?t.anim:"",_=Math.sin(e*1.3)*.04+i.sit*.45,E=0;M==="roar"&&(_=-.45+Math.sin(t.animT*60)*.05),M==="uwu"&&(E=Math.sin(t.animT*9)*.28,_=-.1),t.anim==="baile"&&t.animT<3&&(E=Math.sin(e*9)*.35,i.root.rotation.y=i.yaw+e*7,i.body.position.y+=Math.abs(Math.sin(e*9))*.16),t.anim==="culo"&&t.animT<2?(i.root.rotation.y=i.yaw+Math.PI,i.tilt.rotation.z=Math.sin(e*16)*.3):i.tilt.rotation.z=un(i.tilt.rotation.z,0,.3),t.anim==="hola"&&t.animT<1.6&&(c[0].rotation.x=-1.9+Math.sin(e*15)*.4,_=-.15),i.head.rotation.x=un(i.head.rotation.x,_-i.tilt.rotation.x*.55,d),i.head.rotation.z=un(i.head.rotation.z,E,d);let w=(e*.31+(i.role==="pig"?0:.4))%1<.035,y=M==="uwu"||i.sit>.6||t.slam||["uwu","baile","hola"].includes(t.anim)&&t.animT<2||w||t.stun>0;for(let S of i.eyes)S.open.visible=!y,S.cl.visible=!!y;i.ears.forEach((S,D)=>{S.rotation.x=(i.role==="pig"?.45:0)+Ve(t.vy*.05,-.5,.5)*(l?1:0)+Math.sin(i.ph*2)*.12*a}),i.tail.rotation.z=Math.sin(e*(i.idle?4:10))*.35,i.roarM&&(i.roarM.visible=M==="roar",i.mouth.visible=M!=="roar",i.mane.scale.setScalar(M==="roar"?1.14:1))}var Af=["nada","santa","corona","cuerno","chistera","lazo","gafas","durazno","halo"],Js=[0,0,6,12,20,30,45,60,90];function ko(i,t){i.hat.clear();let e=i.hat,n=i.role==="pig"?1:1.25;e.scale.setScalar(n);let s=he("#ffc933",.25,{metalness:.8});if(t==="santa"){Et(e,Ue("sa",()=>ha([[0,0,0],[0,.14,-.01],[.05,.25,-.05],[.16,.24,-.1]],.1,16,12)),he("#e02b3f",.8)).scale.set(1.25,1,1.25);let a=Et(e,new ti(.15,.045,10,20),he("#fff",.95),0,-.01,0);a.rotation.x=Math.PI/2,Et(e,We(),he("#fff",.95),.2,.22,-.12,.07)}if(t==="corona"){let r=Et(e,new Nn(.16,.14,.09,20,1,!0),s,0,.02,0);r.material.side=2;for(let a=0;a<6;a++){let o=a/6*6.283;Et(e,new Un(.045,.12,6),s,Math.cos(o)*.15,.11,Math.sin(o)*.15),Et(e,We(),he("#ff5c93",.2),Math.cos(o)*.155,.18,Math.sin(o)*.155,.02)}}if(t==="cuerno"){let r=Et(e,new Un(.06,.36,12),s,0,.12,.12);r.rotation.x=.45,["#ff7ab8","#ffd45c","#6fd6ff","#b08cff"].forEach((a,o)=>Et(e,We(),he(a,.7),o%2?.05:-.05,.02-o*.03,-.05-o*.07,.075))}if(t==="chistera"&&(Et(e,new Nn(.22,.22,.025,24),he("#17141c",.4),0,0,0),Et(e,new Nn(.145,.13,.24,24),he("#17141c",.4),0,.12,0),Et(e,new Nn(.137,.137,.045,24),he("#e02b3f",.5),0,.045,0),e.children.forEach(r=>r.rotation.z=0)),t==="lazo"){for(let r of[-1,1]){let a=Et(e,We(),he("#ff4f8b",.5),r*.11,.03,.03,[.11,.08,.05]);a.rotation.z=r*.35}Et(e,We(),he("#d92f6c",.5),0,.03,.05,.045)}if(t==="gafas"){let r=i.role==="pig"?-.215:-.27,a=i.role==="pig"?.32:.29;for(let o of[-1,1]){let l=Et(e,new Nn(.075,.07,.03,20),he("#15121c",.1),o*.12,r,a);l.rotation.x=Math.PI/2,l.rotation.z=o*-.25}Et(e,new Dn(.12,.02,.02),s,0,r+.02,a+.03)}if(t==="durazno"&&Et(e,ds(),cn(),0,.07,0,.15),t==="halo"){let r=Et(e,new ti(.17,.022,10,32),new Qn({color:"#fff2a8"}),0,.17,0);r.rotation.x=Math.PI/2,r.castShadow=!1}}var ds=()=>Ue("peach",()=>$e([{t:"e",p:[-.36,0,0],r:[.68,.8,.78],c:"#ff9d6b",k:.03},{t:"e",p:[.36,0,0],r:[.68,.8,.78],c:"#ff7f86",k:.03},{t:"e",p:[-.35,-.2,-.3],r:[.55,.55,.5],c:"#ff6f86",k:.05},{t:"c",a:[0,.6,0],b:[.05,.92,0],r:.06,c:"#7a4a2a",k:.03},{t:"e",p:[.3,.88,0],r:[.28,.06,.14],rot:[0,0,.35],c:"#6fc36a",k:.02}],{cell:.075,k:.05,kc:.12}));function Ho(i){let t=new ke,e=fn(t,0,0,0),n={g:t,b:e,kind:i,eyes:[]},s=(r,a=0)=>n.head=fn(e,0,r,a);if(i==="conejo"||i==="unicornio"){{let a=fn(e,0,0,0);Et(a,Ue("uni",()=>$e([{t:"e",p:[0,1.3,0],r:[.95,.85,1.5],c:"#ffffff"},{t:"e",p:[-.42,1.35,-1.15],r:[.6,.68,.6],c:"#fff4fb",k:.08},{t:"e",p:[.42,1.35,-1.15],r:[.6,.68,.6],c:"#fff4fb",k:.08},{t:"c",a:[0,1.6,1.1],b:[0,2.6,1.8],r:.5,r2:.38,c:"#fff"},{t:"c",a:[0,2.7,1.8],b:[0,2.35,2.45],r:.42,r2:.28,c:"#fff"},{t:"e",p:[0,2.3,2.6],r:[.28,.24,.2],c:"#ffc2dc"},...[[-.5,.9],[.5,.9],[-.5,-.9],[.5,-.9]].flatMap(([l,c])=>[{t:"c",a:[l,1,c],b:[l,.25,c],r:.3,r2:.22,c:"#fff"},{t:"c",a:[l,.2,c],b:[l,.12,c],r:.25,c:"#ffca4a",k:.05}])],{cell:.14,k:.3,kc:.1})),cn());let o=Et(a,new Un(.13,.9,10),he("#ffc933",.25,{metalness:.7}),0,3.4,2.05);o.rotation.x=.35,["#ff5c93","#ff9d4a","#ffe14a","#5fd68a","#5cc4ff","#a98bff"].forEach((l,c)=>{Et(a,We(),he(l,.7),c%2?.12:-.12,3.05-c*.24,1.55-c*.16,[.3,.34,.34]),Et(a,We(),he(l,.7),0,1.9-c*.22,-1.7-Math.sin(c*.6)*.35,.3)});for(let l of[-1,1])Et(a,We(),wm(),l*.33,2.75,2.1,[.08,.13,.12]);n.mount=a}if(i==="unicornio")return n;let r=s(1.9,-.25);Et(r,Ue("con",()=>$e([{t:"e",p:[0,.8,0],r:[1.15,1.05,.95],c:"#fdf6f4"},{t:"e",p:[0,1.75,.05],r:[.78,.95,.72],c:"#fffaf8"},{t:"e",p:[-.28,2.62,0],r:[.16,.3,.12],c:"#ffe3e6",k:.1},{t:"e",p:[.28,2.62,0],r:[.16,.3,.12],c:"#ffe3e6",k:.1},{t:"c",a:[-.95,.9,.3],b:[-.7,.45,.95],r:.2,c:"#fff"},{t:"c",a:[.95,.9,.3],b:[.7,.45,.95],r:.2,c:"#fff"}],{cell:.12,k:.3,kc:.1})),cn()),n.mouthO=Et(r,We(),he("#241016",.8),0,1.45,.62,[.42,.46,.18]),Et(r,We(),he("#ff7d96",.6),0,1.2,.74,[.26,.17,.1]);for(let a of[-1,1])Et(r,new Dn(.17,.26,.07),he("#fff",.4),a*.09,1.76,.78);Et(r,We(),he("#ff9db0",.5),0,2.02,.76,[.1,.07,.07]),n.eyes=[-1,1].map(a=>qi(r,a*.32,2.12,.62,.14,a*.35))}if(i==="esmoquin"||i==="reina"){let r=i==="reina",a=r?"#1b1722":"#15151c",o=r?"#c9bccb":"#e0a883",l=[{t:"e",p:[-.72,.75,-.35],r:[.95,.8,.95],c:a,k:.1},{t:"e",p:[.72,.75,-.35],r:[.95,.8,.95],c:a,k:.1},{t:"e",p:[0,2.1,0],r:[r?.95:1.2,1.5,.75],c:a},{t:"c",a:[-.6,.55,.3],b:[-.95,.45,1.7],r:.5,r2:.4,c:a},{t:"c",a:[.6,.55,.3],b:[.95,.45,1.7],r:.5,r2:.4,c:a},{t:"c",a:[-1.15,2.9,0],b:[-1.35,1.75,.5],r:.4,r2:.32,c:a},{t:"c",a:[1.15,2.9,0],b:[1.35,1.75,.5],r:.4,r2:.32,c:a},{t:"c",a:[-1.35,1.75,.5],b:[-.3,1.75,1.15],r:.3,r2:.22,c:a},{t:"c",a:[1.35,1.75,.5],b:[.3,1.75,1.15],r:.3,r2:.22,c:a},{t:"e",p:[-.14,1.78,1.25],r:[.24,.26,.22],c:o,k:.05},{t:"e",p:[.14,1.72,1.28],r:[.24,.26,.22],c:o,k:.05},{t:"c",a:[0,3.2,0],b:[0,3.8,.05],r:.36,c:o,k:.1}];r||l.push({t:"e",p:[0,2.75,.55],r:[.42,.85,.28],c:"#ffffff",k:.05});for(let h of[-1,1])l.push({t:"e",p:[h*.95,.42,2.15],r:[.34,.3,.45],c:r?"#3a3344":"#0b0b10",k:.05});Et(e,Ue(i,()=>$e(l,{cell:.13,k:.25,kc:.05})),cn());let c=s(4.05,.05);if(Et(c,Ue(i+"h",()=>$e(r?[{t:"e",p:[0,.45,0],r:[.72,.9,.74],c:o},{t:"e",p:[0,-.08,.22],r:[.42,.36,.4],c:o},{t:"e",p:[0,.2,.74],r:[.13,.22,.16],c:o,k:.08},{t:"e",p:[0,.95,-.12],r:[.66,.52,.66],c:"#a79aac",k:.05},{t:"e",p:[-.73,.25,0],r:[.1,.2,.14],c:o,k:.05},{t:"e",p:[.73,.25,0],r:[.1,.2,.14],c:o,k:.05}]:[{t:"e",p:[0,.4,0],r:[.7,.85,.7],c:o},{t:"e",p:[0,-.06,.18],r:[.5,.42,.48],c:"#5b4034",k:.12},{t:"e",p:[0,.14,.62],r:[.3,.16,.14],c:o,k:.06},{t:"e",p:[0,.32,.74],r:[.12,.17,.14],c:o,k:.06},{t:"e",p:[0,.98,-.1],r:[.68,.42,.7],c:"#2c1d18",k:.05},{t:"e",p:[-.7,.3,0],r:[.1,.17,.14],c:o,k:.05},{t:"e",p:[.7,.3,0],r:[.1,.17,.14],c:o,k:.05}],{cell:.085,k:.16,kc:.045})),cn()),n.eyes=[-1,1].map(h=>qi(c,h*.27,.46,.64,.1,h*.3)),r){let h=he("#dfe3ee",.2,{metalness:.95});for(let f of[-1,1]){let d=Et(c,Ue("wing"+f,()=>ha([[f*.12,.42,.75],[f*.35,.6,.68],[f*.62,.86,.42]],.07,12,8)),he("#17121c",.4));d.scale.z=1.02;let p=Et(c,new ti(.16,.03,8,24),h,f*.78,0,.02);p.rotation.y=1.2}Et(c,new ti(.075,.018,8,18),h,0,.06,.88);let u=[];for(let f=0;f<=14;f++){let d=f/14;u.push([un(.04,.78,d),un(.02,-.1,d)-Math.sin(d*Math.PI)*.35,un(.92,.08,d)+Math.sin(d*Math.PI)*.2])}u.forEach((f,d)=>{Et(c,Ue("link",()=>new ti(.045,.014,6,12)),h,...f).rotation.set(d%2?1.5:0,.6,.6)}),Et(c,We(),he("#1c0f18",.25),0,-.13,.62,[.2,.06,.06]);for(let f of[-1,1])for(let d=0;d<4;d++){let p=Et(e,new Un(.1,.36,8),h,f*(.7+d*.22),3.3-d*.08,0);p.rotation.z=-f*(.15+d*.15)}for(let f=0;f<5;f++)Et(e,We(),h,-.4+f*.2,3.2-Math.abs(f-2)*-.03,.55,.06)}else{Oo(c,0,.02,.69,.13,"#8a4a44");for(let u of[-1,1]){let f=Et(e,new Un(.22,.42,4),he("#0c0c12",.3),u*.22,3.4,.62);f.rotation.z=u*Math.PI/2;let d=Et(c,We(),he("#2c1d18",.8),u*.27,.66,.62,[.17,.04,.06]);d.rotation.z=u*-.12}Et(e,We(),he("#0c0c12",.3),0,3.4,.68,.09);let h=Et(e,new Un(.16,.3,4),he("#fff",.8),.72,2.75,.62);h.rotation.y=.8,Et(e,We(),he("#ffc933",.2,{metalness:.8}),0,3.1,.85,.07)}}if(i==="lobo"){let r="#e9edf6",a="#b9c2d6";Et(e,Ue("lobo",()=>$e([{t:"e",p:[-.65,.8,-.4],r:[.85,.85,1],c:r,k:.1},{t:"e",p:[.65,.8,-.4],r:[.85,.85,1],c:r,k:.1},{t:"e",p:[0,2.1,0],r:[1.05,1.5,.85],c:r},{t:"e",p:[0,2.7,.35],r:[.85,.95,.65],c:"#ffffff"},{t:"c",a:[-.8,.8,.2],b:[-1,1.5,1.1],r:.42,r2:.34,c:r},{t:"c",a:[-1,1.5,1.1],b:[-1,.3,1.4],r:.3,r2:.22,c:a},{t:"c",a:[.8,.8,.2],b:[1,1.5,1.1],r:.42,r2:.34,c:r},{t:"c",a:[1,1.5,1.1],b:[1,.3,1.4],r:.3,r2:.22,c:a},{t:"e",p:[-1,.2,1.75],r:[.28,.2,.45],c:r},{t:"e",p:[1,.2,1.75],r:[.28,.2,.45],c:r},{t:"c",a:[-1,2.9,.1],b:[-1.15,1.8,.9],r:.34,r2:.24,c:r},{t:"c",a:[1,2.9,.1],b:[1.15,1.8,.9],r:.34,r2:.24,c:r},{t:"c",a:[-1.15,1.8,.9],b:[-.35,1.55,1.35],r:.24,c:a},{t:"c",a:[1.15,1.8,.9],b:[.35,1.6,1.4],r:.24,c:a},{t:"c",a:[0,.7,-1.2],b:[1.3,.5,-1.9],r:.45,r2:.3,c:a}],{cell:.13,k:.3,kc:.1,noise:wh(.05,9)})),cn());let o=s(3.7,.25);Et(o,Ue("loboh",()=>$e([{t:"e",p:[0,.3,0],r:[.72,.66,.66],c:r},{t:"e",p:[-.55,0,-.05],r:[.35,.45,.35],c:"#fff"},{t:"e",p:[.55,0,-.05],r:[.35,.45,.35],c:"#fff"},{t:"c",a:[0,.12,.5],b:[0,.02,1.15],r:.32,r2:.2,c:"#fff"},{t:"e",p:[0,.13,1.33],r:[.13,.1,.1],c:"#1a1a22",k:.03},{t:"c",a:[-.42,.7,-.05],b:[-.55,1.3,-.1],r:.24,r2:.05,c:a,k:.1},{t:"c",a:[.42,.7,-.05],b:[.55,1.3,-.1],r:.24,r2:.05,c:a,k:.1}],{cell:.08,k:.18,kc:.05,noise:wh(.025,16)})),cn()),n.eyes=[-1,1].map(l=>qi(o,l*.29,.4,.57,.1,l*.35)),Oo(o,0,-.1,1.28,.1,"#444b5c")}if(i==="durazno"){let r=Et(e,ds(),cn(),0,2,0,2.45);r.rotation.y=0;let a=s(2,0);n.eyes=[-1,1].map(h=>qi(a,h*.95,.45,1.75,.26,h*.45)),Oo(a,0,-.25,1.72,.26,"#8a2f3c");for(let h of[-1,1]){let u=Et(a,We(),he("#8a3a34",.8),h*.95,.95,1.72,[.36,.08,.1]);u.rotation.z=h*.4,Et(e,We(),he("#ff8a84",.6),h*.75,.2,.9,[.45,.28,.65])}let o=fn(e,0,3.85,0),l=he("#ffc933",.2,{metalness:.85}),c=Et(o,new Nn(1,.9,.4,28,1,!0),l);c.material.side=2;for(let h=0;h<8;h++){let u=h/8*6.283;Et(o,new Un(.2,.65,8),l,Math.cos(u)*.96,.45,Math.sin(u)*.96),Et(o,We(),he(["#ff4f8b","#5cc4ff","#8bea8b"][h%3],.1),Math.cos(u)*1,.8,Math.sin(u)*1,.09)}}return n}function Rf(){let i=new ke,t=fn(i,0,0,0);Et(t,Ue("mini",()=>$e([{t:"e",p:[0,.45,0],r:[.6,.5,.52],c:"#f7eef6"},{t:"e",p:[0,.95,.02],r:[.42,.5,.4],c:"#fff"},{t:"e",p:[-.17,1.42,0],r:[.09,.19,.07],c:"#ffc6d2",k:.05},{t:"e",p:[.17,1.42,0],r:[.09,.19,.07],c:"#ffc6d2",k:.05}],{cell:.075,k:.15})),cn());let e=Et(t,We(),he("#241016",.8),0,.76,.37,[.2,.22,.09]);Et(t,new Dn(.15,.12,.04),he("#fff",.4),0,.93,.45);let n=[-1,1].map(s=>qi(t,s*.17,1.12,.34,.075,s*.3));return{g:i,b:t,mo:e,eyes:n}}var Ks=L,pi=i=>new Pt(i),T1={arcoiris:{sky:["#2c86f5","#9fd4ff","#ffd9ec"],sun:"#fff1d0",dir:[.5,.85,-.35],amb:["#cfe8ff","#ffc9dd"],sunI:2.3,ambI:.95,fog:"#c9dcfb",fogD:.0065,sea:["#ffffff","#f7b4d8"],floor:["earth",{top:"#6fcb4a",side:"#b87a50"}],wall:["candy",{top:"#fff3f9",side:"#ffb7d6",acc:"#ff86ba"}],plat:["candy",{top:"#fff6fa",side:"#ffd0e4",acc:"#ff6fae"}],grass:["#5cc23c","#9be35c"],fl:["#ff7ab8","#fff","#ffd45c","#b08cff"],rim:"#ffd9f0",stars:0,clouds:1},gala:{sky:["#120a26","#51306e","#e09a6a"],sun:"#ffe2b8",dir:[-.4,.8,-.45],amb:["#b9a6ff","#ffb98a"],sunI:2.3,ambI:1.15,fog:"#4d2f66",fogD:.009,sea:["#3a2456","#8d5a86"],floor:["marble",{top:"#f3eee6",side:"#352a48",acc:"#231c2e"}],wall:["marble",{top:"#f3eee6",side:"#5a2140",acc:"#231c2e"}],plat:["marble",{top:"#f7d9e2",side:"#7a2f4f",acc:"#a33b63"}],rim:"#ffd59a",stars:1,clouds:.3},cadenas:{sky:["#070512","#33155c","#b0418f"],sun:"#bfc6ff",dir:[.35,.8,.4],amb:["#a79dff","#a05fc0"],sunI:2.3,ambI:1.3,fog:"#371a5a",fogD:.011,sea:["#1a0f38","#6a2f82"],floor:["metal",{top:"#4a4562",side:"#332e48",acc:"#ff2f98"}],wall:["metal",{top:"#4a4562",side:"#2c2842",acc:"#22e0ff"}],plat:["metal",{top:"#5f5a7c",side:"#3f3a58",acc:"#22e0ff"}],rim:"#ff7ac8",stars:.6,clouds:.5},bosque:{sky:["#0b1430","#33507f","#a7c4e6"],sun:"#cfe0ff",dir:[-.5,.75,.3],amb:["#9fc0ff","#5a6a8c"],sunI:1.9,ambI:1.1,fog:"#5f7ba6",fogD:.0125,sea:["#5f7aa3","#c3d7f2"],floor:["snow",{top:"#f2f7ff",side:"#56617a"}],wall:["snow",{top:"#f2f7ff",side:"#48536b"}],plat:["snow",{top:"#dfeaff",side:"#6f6a86"}],rim:"#cfe4ff",stars:.8,clouds:.8,snow:1},sabana:{sky:["#ff7a3c","#ffc169","#fff0b8"],sun:"#fff0c4",dir:[.65,.55,-.4],amb:["#ffe0b0","#d88a5a"],sunI:2.5,ambI:.9,fog:"#ffb877",fogD:.0085,sea:["#ffd89a","#ff9d6b"],floor:["earth",{top:"#dba63a",side:"#b1562c"}],wall:["earth",{top:"#dba63a",side:"#c2683a"}],plat:["candy",{top:"#ffe2c2",side:"#ffb38a",acc:"#ff7a6b"}],grass:["#d49a2a","#f3cf62"],fl:["#ff7a5c","#fff3c8"],rim:"#ffe6b0",stars:0,clouds:.7}},Rm={crack:i=>["crack",{top:i.floor[1].top,side:i.floor[1].side}],crate:()=>["wood",{}],rune:()=>["rune",{}],cloud:()=>["cloud",{top:"#ffffff",acc:"#ffc9e6"}],unicorn:()=>["cloud",{top:"#ffffff",acc:"#d9c4ff"}],pig:()=>["team",{top:"#ff9fc4",side:"#ff6fa4"}],lion:()=>["team",{top:"#ffc94a",side:"#e59a1f"}],glass:()=>["glass",{opacity:.5}],lift:()=>["candy",{top:"#d9f5ff",side:"#7fc8ea",acc:"#3a9fd6"}],bounce:()=>["candy",{top:"#ff9f86",side:"#ff7f86",acc:"#fff"}],rainbow:()=>["rainbow",{opacity:.92}],dance:()=>["dance",{own:1}],gate:()=>["candy",{top:"#ffd45c",side:"#ffcf5a",acc:"#ff7ab8"}],crumble:i=>["crack",{top:i.plat[1].top,side:i.plat[1].side}]},Cm={pad:"floor",goal:"floor",arena:"floor",wall2:"wall"};function Im(i,t,e,n,s,r,a){let o=Math.min(.14,t*.3,i*.3,e*.3),l=new bh(i,t,e,2,o);l.deleteAttribute("uv"),l.clearGroups();let c=l.attributes.position.count,h=l.attributes.position.array,u=new Float32Array(h),f=new Float32Array(c*3),d=new Float32Array(c*3);for(let p=0;p<c;p++){let x=p*3;f[x]=i/2,f[x+1]=t/2,f[x+2]=e/2,d[x]=h[x]+n,d[x+1]=h[x+1]+s,d[x+2]=h[x+2]+r}return a&&l.translate(n,s,r),l.setAttribute("aL",new Ne(u,3)),l.setAttribute("aS",new Ne(f,3)),l.setAttribute("aW",new Ne(d,3)),l}var me=(i,t,e)=>{i=i.index?i.toNonIndexed():i,i.deleteAttribute("uv");let n=i.attributes.position.count,s=new Float32Array(n*3),r=pi(t);for(let a=0;a<n;a++){let o=.92+.16*Ln(a/3|0,3);s[a*3]=r.r*o,s[a*3+1]=r.g*o,s[a*3+2]=r.b*o}return i.setAttribute("color",new Ne(s,3)),e&&i.applyMatrix4(e),i},pe=(i=0,t=0,e=0,n=0,s=0,r=0,a=1,o=a,l=a)=>new ce().compose(new Ks(i,t,e),new jn().setFromEuler(new Hn(n,s,r)),new Ks(a,o,l)),Fe=(i,t,e,n=10)=>new Nn(i,t,e,n),pn=(i,t=14,e=10)=>new ki(i,t,e),ua=(i,t,e=8)=>new Un(i,t,e),Go=(i,t,e)=>new Dn(i,t,e),ms=(i,t,e=6.2832,n=8,s=28)=>new ti(i,t,n,s,e),Cf=(i,t)=>(e,n,s)=>i*Math.sin(e*t+1.3)*Math.sin(n*t*1.2+.4)*Math.sin(s*t+2.1),Pm={isle:i=>$e([{t:"e",p:[0,-.25,0],r:[1,.3,1],c:i.floor[1].top},{t:"c",a:[0,-.4,0],b:[.1,-1.25,.05],r:.72,r2:.15,c:i.floor[1].side,k:.12}],{cell:.11,k:.2,kc:.05,noise:Cf(.07,7)}),arcoiris:()=>[zn([me(Fe(.12,.2,1.5),"#a86f4c",pe(0,.7)),me(pn(.8),"#ff9ccb",pe(0,1.9)),me(pn(.6),"#ffb8da",pe(.55,1.6,.2)),me(pn(.55),"#ff86ba",pe(-.5,1.55,-.2)),me(pn(.45),"#ffd0e6",pe(.1,2.5))]),zn([me(Fe(.06,.06,2),"#fff",pe(0,1)),...["#ff5c93","#fff","#ff9d4a","#fff","#5cc4ff"].map((i,t)=>me(ms(.75-t*.15,.09),i,pe(0,2.3))),me(pn(.12),"#ff5c93",pe(0,2.3))]),zn([me(Fe(.18,.26,.9),"#fff4e4",pe(0,.45)),me(new ki(.7,16,8,0,6.283,0,1.6),"#ff6f7f",pe(0,.8,0,0,0,0,1,.8,1)),...[0,1,2,3,4].map(i=>me(pn(.12,8,6),"#fff",pe(Math.cos(i*1.26)*.45,1.2,Math.sin(i*1.26)*.45)))])],gala:()=>[zn([me(Fe(.32,.36,3.6,16),"#efe7dc",pe(0,1.9)),me(Go(1,.22,1),"#f7c65a",pe(0,.1)),me(Go(1,.22,1),"#f7c65a",pe(0,3.75)),me(pn(.42),"#fff",pe(0,4.25))]),zn([me(Fe(.95,.95,.1,24),"#17131f",pe(0,.05)),me(Fe(.68,.6,1.2,24),"#17131f",pe(0,.65)),me(Fe(.63,.62,.22,24),"#e02b5c",pe(0,.25))]),zn([0,1,2,3,4].flatMap(i=>{let t=Math.cos(i*1.26)*.45,e=Math.sin(i*1.26)*.45,n=2.2+i%3*.45;return[me(pn(.36),["#f7c65a","#17131f","#fff","#e02b5c","#f7c65a"][i],pe(t,n,e,0,0,0,1,1.2,1)),me(Fe(.012,.012,n,4),"#fff",pe(t*.5,n/2,e*.5))]}))],cadenas:()=>[zn([me(Go(1.3,1.5,.9),"#221d33",pe(0,.75)),me(Go(1.3,1.5,.9),"#2b2540",pe(0,2.3)),...[.75,2.3].flatMap(i=>[me(ms(.42,.06),"#ff2f98",pe(0,i,.46)),me(pn(.3),"#0d0a16",pe(0,i,.4))])]),zn([0,1,2,3,4,5].map(i=>me(ms(.42,.12),i%2?"#cfd3e6":"#9aa0bd",pe(0,.5+i*.6,0,0,i%2?1.57:0,0,.8,1.1,1)))),zn([0,1,2,3,4].map(i=>me(ua(.32,1.8+i%3*.6,6),["#6a5fa0","#4d4480","#ff2f98","#4d4480","#22e0ff"][i],pe(Math.cos(i*1.3)*.5,.9,Math.sin(i*1.3)*.5,Math.sin(i)*.3,0,Math.cos(i)*.3))))],bosque:()=>[zn([me(Fe(.12,.18,.8),"#4b3a38",pe(0,.4)),...[0,1,2,3].flatMap(i=>[me(ua(1-i*.2,1.1,10),"#2d4d50",pe(0,1+i*.6)),me(ua(.8-i*.18,.72,10),"#eaf2ff",pe(0,1.24+i*.6))])]),$e([{t:"e",p:[0,.3,0],r:[.8,.55,.6],c:"#5a657d"},{t:"e",p:[.5,.2,.2],r:[.4,.35,.4],c:"#4a5468"},{t:"e",p:[0,.75,0],r:[.6,.15,.42],c:"#f0f6ff",k:.05}],{cell:.1,k:.12,kc:.05,noise:Cf(.05,8)}),zn([me(Fe(.07,.2,2.4,7),"#3b3340",pe(0,1.2)),...[0,1,2,3].map(i=>me(Fe(.02,.07,1.2,5),"#3b3340",pe(Math.cos(i*1.7)*.4,1.4+i*.3,Math.sin(i*1.7)*.4,Math.sin(i*1.7)*.9,0,-Math.cos(i*1.7)*.9)))])],sabana:()=>[zn([me(Fe(.1,.17,1.9),"#7a4a2e",pe(0,.9,0,0,0,.12)),me(Fe(.06,.09,1),"#7a4a2e",pe(.25,1.8,0,0,0,-.7)),me(pn(1.25),"#7f9a3a",pe(-.2,2.25,0,0,0,0,1,.26,.9)),me(pn(.8),"#96b048",pe(.7,2.45,.15,0,0,0,1,.26,.9))]),ds().clone().applyMatrix4(pe(0,.6,0,0,.5,0,.75)),$e([{t:"e",p:[0,.4,0],r:[.75,.6,.6],c:"#c2683a"},{t:"e",p:[.35,.95,0],r:[.4,.5,.4],c:"#d98247"}],{cell:.1,k:.1,noise:Cf(.06,6)})]},Vo=new Map;function E1(i,t){let e=i+t;if(Vo.has(e))return Vo.get(e);let n=document.createElement("canvas");n.width=512,n.height=160;let s=n.getContext("2d");s.font='92px "Lilita One",sans-serif',s.textAlign="center",s.textBaseline="middle",s.lineWidth=22,s.lineJoin="round",s.strokeStyle="#3a1030",s.strokeText(i,256,84),s.fillStyle=t,s.fillText(i,256,84);let r=new Lr(n);return r.colorSpace=Rn,Vo.set(e,r),r}var wn=(i,t={})=>new Qn({color:i,...t}),ps=(i,t=1.6)=>{let e=wn(i);return e.color.multiplyScalar(t),e},$n=(i,t=.5,e={})=>new Vn({color:i,roughness:t,...e}),fa=class i{constructor(t,e,n={}){this.softM=Zs({roughness:.5});let s=["arcoiris","gala","cadenas","bosque","sabana"][t.level.world],r=this.t=T1[s];this.tid=s,this.w=t,this.gfx=e,this.q=e.s;let a=this.s=new Tr;this.dyn=[],this.upd=[],this.fxs=[],this.time=0,this.shake=0;let o=t.mods;Ef.uRim.value.set(r.rim);let l=o.dark?1:0;this.dark=l;let c=pi(r.fog).multiplyScalar(l?.16:1);a.fog=new za(c,l?.04:r.fogD),a.background=c;let h=this.sun=new lo(r.sun,r.sunI*(l?.16:1));if(this.sd=new Ks(...r.dir).normalize(),this.q.shadows){h.castShadow=!0,h.shadow.mapSize.setScalar(this.q.shadows);let u=h.shadow.camera;u.left=u.bottom=-26,u.right=u.top=26,u.near=1,u.far=110,h.shadow.bias=-4e-4,h.shadow.normalBias=.035,h.shadow.radius=2.5}a.add(h,h.target),a.add(new so(...r.amb,r.ambI*(l?.3:1))),this.sky(r,l),this.solids(t,r),this.props(t,r),this.decor(t,r),r.grass&&this.q.grass&&this.grass(t,r),this.pt=new _h(this.q.particles),a.add(this.pt.o),this.chars={pig:Tm(),lion:Em()};for(let u of["pig","lion"]){let f=this.chars[u];if(a.add(f.root),ko(f,n[u]),f.root.traverse(d=>{d.isMesh&&!this.q.shadows&&(d.castShadow=!1)}),l){let d=f.lamp=new oo(u==="pig"?"#ffb0d0":"#ffd48a",11,17,1.3);a.add(d)}}if(this.blobs=["pig","lion"].map(()=>{let u=new we(new Dr(.5,20).rotateX(-Math.PI/2),wn("#1a0a1e",{transparent:!0,opacity:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return a.add(u),u}),t.boss&&this.bossInit(t.boss),this.q.env){let u=new Yr(e.r),f=new Tr;f.add(this.skyM.clone()),this.envT=u.fromScene(f,.03,.1,900),a.environment=this.envT.texture,a.environmentIntensity=l?.12:.32,u.dispose()}}sky(t,e){let n=new Ge({side:dn,depthWrite:!1,fog:!1,uniforms:{...Xi,a:{value:pi(t.sky[0])},b:{value:pi(t.sky[1])},c:{value:pi(t.sky[2])},s:{value:this.sd},sc:{value:pi(t.sun)},st:{value:t.stars},cl:{value:t.clouds},dk:{value:e?.18:1},mn:{value:this.tid==="bosque"?1:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform vec3 a,b,c,s,sc;uniform float uT,st,cl,dk,mn;${Mh}void main(){vec3 n=normalize(d);float h=n.y;vec3 k=mix(c,b,smoothstep(-.08,.16,h));k=mix(k,a,smoothstep(.1,.75,h));float m=max(dot(n,s),0.);k+=sc*(pow(m,900.)*3.+pow(m,60.)*.35+pow(m,8.)*.16);if(mn>.5){vec3 mp=normalize(vec3(-.35,.36,-1.));float q=dot(n,mp);float ds=smoothstep(.9885,.9892,q);k=mix(k,vec3(1.1,1.12,1.2)*(.82+.25*fbm(n*22.)),ds);k+=vec3(.4,.5,.7)*pow(max(q,0.),40.)*.5;}if(h>0.){vec3 g=n*140.;float r=h31(floor(g));k+=st*step(.9965,r)*smoothstep(.5,.1,length(fract(g)-.5))*(.6+.4*sin(uT*2.+r*900.))*smoothstep(0.,.35,h);vec2 q=n.xz/(h+.16);float f=fbm(vec3(q*1.25+uT*.012,uT*.01));f=smoothstep(.5,.82,f)*smoothstep(.02,.25,h)*cl;k=mix(k,mix(b,vec3(1.),.72)*mix(.55,1.05,step(.5,1.-st)),f*.75);}gl_FragColor=vec4(k*dk,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.skyM=new we(new ki(400,32,20),n),this.skyM.frustumCulled=!1,this.skyM.renderOrder=-10,this.s.add(this.skyM);let s=1e9;for(let a of this.w.cps)s=Math.min(s,a.y);this.seaY=s-17;let r=new Ge({transparent:!0,depthWrite:!1,uniforms:{...Xi,a:{value:pi(t.sea[0])},b:{value:pi(t.sea[1])},f:{value:pi(t.fog)},dk:{value:e?.16:1}},vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;uniform vec3 a,b,f;uniform float uT,dk;${Mh}void main(){vec3 p=vec3(w.xz*.045,uT*.05);float n=fbm(p+vec3(uT*.02,0.,0.)),m=fbm(p*2.3-vec3(0.,uT*.03,0.));float k=smoothstep(.3,.75,n*.7+m*.35);vec3 c=mix(b,a,k);float d=length(w.xz-cameraPosition.xz);c=mix(c,f,smoothstep(50.,190.,d));gl_FragColor=vec4(c*dk,smoothstep(230.,150.,d)*(.55+.45*k));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.sea=new we(new fi(480,480).rotateX(-Math.PI/2),r),this.sea.position.y=this.seaY,this.sea.renderOrder=-5,this.s.add(this.sea)}mat(t,e={}){let n=this.t,s=Cm[t]||t,r=Rm[s]?Rm[s](n):n[s]||n.floor;return bm(r[0],{...r[1],...this.w.mods.ice&&r[0]==="snow"?{ice:1}:{},...e})}solids(t,e){let n=new Map,s=this.q.shadows>0;for(let r of t.solids){if(r.hidden)continue;let a=r.hx*2,o=r.hy*2,l=r.hz*2,c=["floor","pad","goal","arena"].includes(r.mat);if(!r.fn&&!r.only&&!["glass","crate","conv","dance","bounce"].includes(r.mat)){let u=r.seg+"|"+(Cm[r.mat]||r.mat),f=c&&o<=2?Math.max(0,1.2+Ln(r.id,4)*1.8):0;if(n.has(u)||n.set(u,[]),n.get(u).push(Im(a,o+f,l,r.bx,r.by-f/2,r.bz,!0)),r.only)continue}else{let u=Im(a,o,l,r.mat==="conv"?r.bx:0,0,r.mat==="conv"?r.bz:0,!1),f=r.mat==="conv"?{dir:r.conv}:r.mat==="glass"&&!this.q.env?{opacity:.6}:{},d=new we(u,this.mat(r.mat,f));if(d.position.set(r.x,r.y,r.z),d.castShadow=s&&!["glass","rainbow"].includes(r.mat),d.receiveShadow=s,this.s.add(d),r.me=d,(r.fn||r.bounce)&&this.dyn.push(r),r.only){d.layers.set(r.only==="pig"?1:2);let p=new we(u,this.mat(r.only,{opacity:.28}));p.layers.set(r.only==="pig"?2:1),d.add(p),r.gh=p;let x=this.icon(r.only,.62);x.position.y=r.hy+.02,x.layers.enableAll(),d.add(x)}if(r.mat==="glass"&&r.safe){let p=new we(this.heartGeo(),ps("#ff5c9a",1.5));p.position.y=.75,p.scale.setScalar(.55),p.layers.set(r.sees==="pig"?1:2),d.add(p),this.upd.push(m=>{p.rotation.y=m*2});let x=new we(new fi(a*.8,l*.8).rotateX(-Math.PI/2),wn("#ff7ab8",{transparent:!0,opacity:.55,depthWrite:!1}));x.position.y=r.hy+.02,x.layers.set(r.sees==="pig"?1:2),d.add(x)}if(r.bounce){d.visible=!1;let p=new we(ds(),this.softM||=Zs({roughness:.5}));p.scale.set(1.5,.78,1.5),p.castShadow=s,p.receiveShadow=s,p.rotation.y=.4,this.s.add(p),r.pk=p}if(r.mat==="unicorn"){let p=Ho("unicornio").g;p.scale.setScalar(.8);let[x,m]=r.rotv(0,1);p.position.set(x*4.6,-1.5,m*4.6),p.rotation.y=Math.atan2(x,m),d.add(p),this.upd.push(g=>{if(p.position.y=-1.5+Math.sin(g*6)*.14,p.rotation.x=Math.sin(g*6)*.05,r.u>.1&&r.u<1e3&&Math.random()<.7){let v=["#ff5c93","#ff9d4a","#ffe14a","#5fd68a","#5cc4ff","#a98bff"];this.pt.add(r.x-x*3+(Math.random()-.5)*3,r.y+Math.random(),r.z-m*3+(Math.random()-.5)*3,-x*2,.5,-m*2,v[Math.random()*6|0],.45,.9,Math.random()<.3?2:0)}})}}}for(let[r,a]of n){let o=new we(zn(a),this.mat(r.split("|")[1]));a.forEach(l=>l.dispose()),o.castShadow=o.receiveShadow=s,o.matrixAutoUpdate=!1,this.s.add(o)}}heartGeo(){return i.hg||=(()=>{let t=new Fr;t.moveTo(0,-.42),t.bezierCurveTo(-.75,.05,-.45,.62,0,.27),t.bezierCurveTo(.45,.62,.75,.05,0,-.42);let e=new eo(t,{depth:.14,bevelEnabled:!0,bevelSize:.07,bevelThickness:.07,bevelSegments:3,curveSegments:10});return e.center(),e.userData.keep=!0,e})()}icon(t,e){let n=document.createElement("canvas"),s="ic"+t,r=Vo.get(s);if(!r){n.width=n.height=128;let o=n.getContext("2d");if(o.fillStyle="#fff",t==="pig")o.beginPath(),o.ellipse(64,64,46,36,0,0,7),o.fill(),o.globalCompositeOperation="destination-out",o.beginPath(),o.ellipse(48,64,8,14,0,0,7),o.ellipse(80,64,8,14,0,0,7),o.fill();else{o.beginPath(),o.ellipse(64,80,28,24,0,0,7),o.fill();for(let[l,c]of[[24,54],[48,32],[80,32],[104,54]])o.beginPath(),o.ellipse(l,c,12,16,0,0,7),o.fill()}r=new Lr(n),Vo.set(s,r)}let a=new we(new fi(e*2,e*2).rotateX(-Math.PI/2),wn("#fff",{map:r,transparent:!0,depthWrite:!1,opacity:.9}));return a.renderOrder=2,a}add(t,e,n,s,r,a=this.s,o=!0){let l=new we(t,e);return l.position.set(n,s,r),l.castShadow=o&&this.q.shadows>0,l.receiveShadow=this.q.shadows>0,a.add(l),l}props(t,e){let n=t.hearts.length;if(n){let s=this.hearts=new ts(this.heartGeo(),$n("#ff4f8b",.25,{emissive:"#ff2f70",emissiveIntensity:.55}),n);s.castShadow=this.q.shadows>0,s.frustumCulled=!1,this.s.add(s)}for(let s of t.buttons){let r=s.mode==="slam"?"#ff7a6b":s.by==="pig"?"#ff7ab8":s.by==="lion"?"#ffc233":"#5cc4ff",a=new ke;a.position.set(s.x,s.y,s.z),this.s.add(a),this.add(Fe(s.r+.18,s.r+.3,.1,28),$n("#4a3550",.5),0,.05,0,a);let o=this.add(Fe(s.r,s.r+.04,.2,28),$n(r,.35,{emissive:r,emissiveIntensity:.35}),0,.16,0,a);if(s.by){let c=this.icon(s.by,.55);c.position.y=.11,o.add(c)}if(s.mode==="slam")for(let[c,h]of[[.9,"#fff"],[.6,"#ff5c72"],[.3,"#fff"]]){let u=this.add(Fe(c*s.r,c*s.r,.02,24),wn(h),0,.11+(1-c)*.03,0,o,!1)}let l=this.add(Fe(s.r*.92,s.r*.92,2.4,24,1),wn(r,{transparent:!0,opacity:.13,depthWrite:!1,blending:Ai,side:2}),0,1.3,0,a,!1);this.upd.push(c=>{o.position.y+=((s.down?.07:.16)-o.position.y)*.3,o.material.emissiveIntensity=s.down?1.3:.3+.2*Math.sin(c*4),l.visible=!s.down,s.on_&&a.position.set(s.cx,s.cy,s.cz)})}for(let s of t.nodes){if(s.kind==="torch"){let r=new ke,a=s.y+1.4;r.position.set(s.x,a,s.z),this.s.add(r),this.add(Fe(.5,.25,.5,12),$n("#b8862f",.3,{metalness:.7}),0,.25,0,r),this.upd.push(()=>{let o=t.age(s.key);o<(s.dur||1e8)&&Math.random()<.8&&this.pt.add(s.x+(Math.random()-.5)*.5,a+.5,s.z+(Math.random()-.5)*.5,0,2+Math.random()*1.5,0,["#ffd45c","#ff9d4a","#ff5c3a"][Math.random()*3|0],.6*(1-.6*o/(s.dur||1e8)),.6)})}if(s.kind==="crystal"){let r=s.y+(s.lit?2.3:1.2),a=this.add(new Or(.5),new Is({color:"#ff9fd0",roughness:.1,emissive:"#ff5cae",emissiveIntensity:.5,clearcoat:1}),s.x,r,s.z);a.scale.y=1.5,this.upd.push(o=>{let l=t.age(s.key)<(s.dur||9);a.rotation.y=o*(l?5:1.2),a.position.y=r+Math.sin(o*2)*.12,a.material.emissiveIntensity=l?1.8:.45,Math.random()<(l?.3:.05)&&this.pt.add(s.x+(Math.random()-.5),r,s.z+(Math.random()-.5),0,.8,0,"#ff9fd0",.28,1,1)}),!s.lit&&s.y-t.cps[0].y<1&&this.add(Fe(.45,.6,.4,8),$n("#7a5a86",.7),s.x,s.y+.2,s.z)}if(s.kind==="rune"){let r=s.y+1.6,a=this.add(ms(.7,.07),ps("#ffb03a",1.5),s.x,r,s.z,this.s,!1);this.upd.push(o=>{let l=t.age(s.key),c=l<(s.dur||1e8);a.visible=!c||s.dur&&l>s.dur-2.5,a.rotation.y=o*2,a.position.y=r+Math.sin(o*3)*.15})}}t.cps.forEach((s,r)=>{if(s.arena)return;let a=new ke;a.position.set(s.x,s.y,s.z),a.rotation.y=s.yaw,this.s.add(a);let o={};for(let[l,c,h]of[["pig",3,"#ff7ab8"],["lion",-3,"#ffc233"]])this.add(Fe(.1,.14,2.3,10),$n(e.wall[1].side,.5),c,1.15,2.9,a),o[l]=this.add(pn(.3,18,12),$n(h,.3,{emissive:h,emissiveIntensity:.1}),c,2.5,2.9,a);if(s.goal){let l=this.add(ds(),this.softM||=Zs({roughness:.5}),0,2.7,0,a);l.scale.setScalar(.7);let c=this.add(ms(2.1,.13,6.283,10,48),ps("#ffb3d4",1.3),0,2.4,0,a,!1);this.upd.push(h=>{l.rotation.y=h,l.position.y=2.7+Math.sin(h*2)*.2,c.rotation.z=h*.5,Math.random()<.25&&this.pt.add(s.x+(Math.random()-.5)*5,s.y+.2,s.z+(Math.random()-.5)*5,0,1.6,0,["#ff9fc4","#ffd45c","#fff"][Math.random()*3|0],.26,1.4,1)})}this.upd.push(l=>{for(let c of["pig","lion"]){let h=r===0||t.has("skip"+r)||t.has(`cp${r}${c}`);o[c].material.emissiveIntensity=h?1.7:.08}})});for(let s of t.fans){let r=new Ge({transparent:!0,depthWrite:!1,side:2,blending:Ai,uniforms:{...Xi,k:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float uT,k;void main(){float a=sin(v.x*40.+v.y*6.)*.5+.5;a*=smoothstep(.3,1.,fract(v.y*3.-uT*1.6+sin(v.x*25.)*.15));gl_FragColor=vec4(vec3(.7,.9,1.)*(a*.5+.12)*(1.-v.y)*k,1.);}"}),a=this.add(new Nn(s.hx,s.hx*.85,s.h,28,1,!0),r,s.x,s.y+s.h/2,s.z,this.s,!1);this.add(ms(s.hx*.85,.12),$n("#5cc4ff",.3,{emissive:"#2a9fe0",emissiveIntensity:.6}),s.x,s.y+.08,s.z).rotation.x=Math.PI/2,this.upd.push(()=>{let o=!s.sig||s.sig(t);r.uniforms.k.value+=((o?1:.08)-r.uniforms.k.value)*.1,o&&Math.random()<.4&&this.pt.add(s.x+(Math.random()-.5)*s.hx*1.6,s.y,s.z+(Math.random()-.5)*s.hz*1.6,0,7,0,"#d9f2ff",.25,.9)})}t.enemies.forEach(s=>{let r=Rf();this.s.add(r.g),s.wob=0;let a=this.add(this.heartGeo(),ps("#ff7ab8",1.3),0,2,0,r.g,!1);a.scale.setScalar(.5);let o=s.x,l=s.z;this.upd.push((c,h)=>{let u=s.charm;r.g.position.set(s.x,s.y+(u||s.stunned?0:Math.abs(Math.sin(c*7+s.ph))*.22),s.z);let f=s.x-o,d=s.z-l;Math.hypot(f,d)>.002&&(r.g.rotation.y=Math.atan2(f,d)),o=s.x,l=s.z,s.wob*=.92;let p=s.wob*Math.sin(c*30)*.3;r.b.scale.set(1+p*.6+(u?.08:0),1-p-(u?.1:0)-(s.stunned?.35:0),1+p*.6+(u?.08:0)),a.visible=u,a.rotation.y=c*3,r.mo.visible=!u,r.mo.scale.set(.2,.22+Math.sin(c*20)*.03,.09);for(let x of r.eyes)x.open.visible=!u&&!s.stunned,x.cl.visible=u||s.stunned})}),this.hazards(t,e)}hazards(t,e){let n=$n("#c9cede",.25,{metalness:.9}),s=$n("#3a3348",.4,{metalness:.5}),r=$n("#ff4f6d",.35,{emissive:"#ff2040",emissiveIntensity:.25}),a=$n("#fff",.4),o=[],l=null,c=[];for(let h of t.hazards){if(h.kind==="rotor"){let u=new ke;u.position.set(h.x,h.y,h.z),this.s.add(u);for(let f=0;f<h.arms;f++){let d=new ke;d.rotation.y=-f*6.2832/h.arms,u.add(d);let p=7;for(let x=0;x<p;x++){let m=h.len/p,g=this.add(Fe(.2,.2,m,12),x%2?a:r,m*(x+.5),0,0,d);g.rotation.z=Math.PI/2}this.add(pn(.34),r,h.len,0,0,d)}this.add(pn(.45),n,0,0,0,u),this.upd.push(()=>{u.rotation.y=-t.rht*h.sp})}if(h.kind==="squash"){let u=this.add(ds(),this.softM||=Zs({roughness:.5}),h.x,0,h.z);u.scale.set(h.hx*.86,1.5,h.hz*1.15);let f=this.add(Fe(.22,.22,9,10),n,h.x,0,h.z),d=this.add(new fi(h.hx*2,h.hz*2).rotateX(-Math.PI/2),wn("#ff2050",{transparent:!0,opacity:.2,depthWrite:!1}),h.x,h.y+.03,h.z,this.s,!1),p=5;this.upd.push(()=>{let x=h.hAt({ht:t.rht});u.position.y=h.y+x+1.12,f.position.y=h.y+x+6.6;let m=x<.05?.82:1;u.scale.y+=(1.5*m-u.scale.y)*.3,d.material.opacity=.1+.28*(1-x/5),p>.3&&x<.1&&(this.fxs.push({n:"crush",x:h.x,y:h.y,z:h.z}),this.pt.burst(h.x,h.y+.2,h.z,10,{sp:6,flat:1,c:["#fff","#ffd9d0"],s:.5,life:.5,gr:0})),p=x})}if(h.kind==="ball"){let u=this.add(pn(h.r*.86,20,14),s,0,0,0),f=h.y+h.len;for(let x=0;x<14;x++){let m=1-x/13*2,g=Math.sqrt(1-m*m),v=x*2.4;this.add(ua(.16,.42,7),n,Math.cos(v)*g*h.r*.95,m*h.r*.95,Math.sin(v)*g*h.r*.95,u).quaternion.setFromUnitVectors(new Ks(0,1,0),new Ks(Math.cos(v)*g,m,Math.sin(v)*g))}let d=this.add(Fe(.06,.06,1,6),n,0,0,0),p=this.add(pn(.3),n,h.x,f,h.z);this.upd.push(()=>{let[x,m,g]=h.at({ht:t.rht});u.position.set(x,m,g),u.rotation.x=g,u.rotation.z=-x*.5;let v=new Ks(h.x-x,f-m,h.z-g),M=v.length();d.position.set((x+h.x)/2,(m+f)/2,(g+h.z)/2),d.scale.y=M,d.quaternion.setFromUnitVectors(new Ks(0,1,0),v.normalize())})}if(h.kind==="laser"){let u=this.add(Fe(.055,.055,h.half*2,8),ps("#ff2f6a",2.4),h.x,h.y,h.z,this.s,!1),f=this.add(Fe(.18,.18,h.half*2,10),wn("#ff2f6a",{transparent:!0,opacity:.25,depthWrite:!1,blending:Ai}),h.x,h.y,h.z,this.s,!1);for(let d of[u,f])h.odd?d.rotation.x=Math.PI/2:d.rotation.z=Math.PI/2;for(let d of[-1,1])this.add(pn(.2,12,8),s,h.x+(h.odd?0:d*h.half),h.y,h.z+(h.odd?d*h.half:0));this.upd.push(d=>{let p=h.on(t);u.visible=f.visible=p,f.material.opacity=.2+.08*Math.sin(d*40)})}if(h.kind==="spikes"){let u=Math.max(1,Math.round(h.hx*2/.6)),f=Math.max(1,Math.round(h.hz*2/.6));for(let d=0;d<u;d++)for(let p=0;p<f;p++)c.push([h.x-h.hx+(d+.5)*h.hx*2/u,h.y-.2,h.z-h.hz+(p+.5)*h.hz*2/f])}if(h.kind==="chase"){let u=new ke;this.s.add(u),u.rotation.y=h.R===1?Math.PI/2:0;let f=[-6,0,6].map((p,x)=>{let m=Rf();return m.g.scale.setScalar(x===1?5.4:4),m.g.position.set(p,-1.2,x===1?-1:-3),u.add(m.g),m}),d=this.add(new fi(34,18),wn("#5a0f3a",{transparent:!0,opacity:.55,side:2,depthWrite:!1}),0,5,-5,u,!1);this.upd.push(p=>{let x=h.front(t);if(u.visible=x!==null,x===null)return;let m=h.R===1?x:0,g=h.R===1?0:x;u.position.set(h.O[0]+m,h.O[1],h.O[2]+g),f.forEach((v,M)=>{v.b.position.y=Math.abs(Math.sin(p*9+M))*.25,v.mo.scale.set(.24,.27+Math.sin(p*25+M)*.05,.1)}),this.shake=Math.max(this.shake,.12),Math.random()<.8&&this.pt.add(u.position.x+(Math.random()-.5)*9,h.O[1]+Math.random()*5,u.position.z+(Math.random()-.5)*9,0,2,0,["#ff5c93","#8a1f6b","#fff"][Math.random()*3|0],.7,.8)})}}if(c.length){let h=new ts(ua(.24,.9,7),n,c.length),u=new ce;c.forEach((f,d)=>h.setMatrixAt(d,u.makeTranslation(f[0],f[1]+.3,f[2]))),h.castShadow=this.q.shadows>0,h.frustumCulled=!1,this.s.add(h)}for(let h of t.solids)h.dance&&this.upd.push(u=>{let f=h.dance,[d,p,x]=f.pair(t),m=t.count(f.key,f.k),g=m>=f.k,v=m&&Math.floor(t.st.get(f.key+(m-1))*t.hs/1)&&!1,M=h.di===d||h.di===p,_=h.me.material.u;if(g)_.uGlow.value.setHSL((h.di/9+u*.3)%1,.8,.6),_.uGl.value=.9;else{_.uGlow.value.set(M?h.di===d?"#ff5cae":"#ffd23a":"#5a4a8c");let E=t.pl.some(w=>w.ground===h&&w.grounded);_.uGl.value=M?E?2:1.2:.12}})}decor(t,e){let n=Bs(t.level.seed+7),s=Pm[this.tid](),r=this.softM||=Zs({roughness:.5}),a=new Vn({vertexColors:!0,roughness:.75}),o=Math.round(46*this.q.decor*Math.max(1,t.segs.length/7)),l=[],c=s.map(()=>[]),h=0;for(;l.length<o&&h++<o*12;){let f=t.segs[n()*t.segs.length|0],d=n()*6.283,p=13+n()*42,x=f.x+Math.cos(d)*p,m=f.z+Math.sin(d)*p,g=1.6+n()*4.2,v=f.y-9+n()*11-(p<20?5:0),M=!0;for(let E of t.solids)if(Math.abs(x-E.bx)<E.hx+g+4.5&&Math.abs(m-E.bz)<E.hz+g+4.5){M=!1;break}if(!M||l.some(E=>Math.hypot(E[0]-x,E[2]-m)<E[3]+g+1))continue;l.push([x,v,m,g,n()*6.28]);let _=1+(n()*3|0);for(let E=0;E<_;E++){let w=n()*6.28,y=n()*g*.55;c[n()*s.length|0].push([x+Math.cos(w)*y,v-.05,m+Math.sin(w)*y,.75+n()*.9+g*.12,n()*6.28])}}let u=(f,d,p,x)=>{if(!p.length)return;let m=new ts(f,d,p.length),g=new nn;p.forEach((v,M)=>{g.position.set(v[0],v[1],v[2]),g.rotation.y=v[4],x(g,v[3]),g.updateMatrix(),m.setMatrixAt(M,g.matrix)}),m.castShadow=!1,m.receiveShadow=!1,m.computeBoundingSphere(),this.s.add(m)};if(u(Pm.isle(e),a,l,(f,d)=>f.scale.set(d,d*1.15,d)),s.forEach((f,d)=>u(f,a,c[d],(p,x)=>p.scale.setScalar(x))),this.tid==="arcoiris")for(let f=0;f<3;f++){let d=new ke,p=t.segs[Math.min(t.segs.length-1,f*2+1)];["#ff5c72","#ff9d4a","#ffe14a","#5fd68a","#5cc4ff","#a98bff"].forEach((x,m)=>d.add(new we(ms(34-m*1.5,.76,Math.PI,8,60),wn(x,{transparent:!0,opacity:.42,fog:!1,depthWrite:!1})))),d.scale.setScalar(2),d.position.set(p.x+45*(f%2?1:-1),this.seaY-8,p.z+105),d.rotation.y=n()*1.2-.6,this.s.add(d)}if(this.tid==="gala"||this.tid==="cadenas"){let f=this.tid==="gala"?["#ffe2a8","#ffb0d0"]:["#ff2f98","#22e0ff","#a45cff"];for(let d=0;d<9*this.q.decor;d++){let p=t.segs[n()*t.segs.length|0],x=this.add(new Un(4.5,60,20,1,!0).translate(0,-30,0),wn(f[d%f.length],{transparent:!0,opacity:.045,depthWrite:!1,side:2,blending:Ai,fog:!1}),p.x+(n()<.5?-1:1)*(26+n()*40),this.seaY,p.z+(n()<.5?-1:1)*(26+n()*40),this.s,!1);x.rotation.x=Math.PI;let m=n()*6;this.upd.push(g=>{x.rotation.z=Math.sin(g*.5+m)*.45,x.rotation.x=Math.PI+Math.cos(g*.4+m)*.35})}}}grass(t,e){let n=Bs(5),s=t.solids.filter(x=>!x.fn&&["floor","pad","goal","arena"].includes(x.mat)),r=s.reduce((x,m)=>x+m.hx*m.hz*4,0),a=Math.min(this.q.grass,Math.round(r*14)),o=[],l=[];for(let x=0;x<4;x++){let m=x*1.7,g=Math.cos(m)*.09,v=Math.sin(m)*.09,M=.032,_=.2+x*.035,E=Math.cos(m+1)*M,w=Math.sin(m+1)*M,y=Math.cos(m)*.06,S=Math.sin(m)*.06;o.push(g-E,0,v-w,g+E,0,v+w,g+y,_,v+S),l.push(0,0,1)}let c=new Ae;c.setAttribute("position",new Jt(o,3)),c.setAttribute("k",new Jt(l,1)),c.setAttribute("normal",new Jt(o.map((x,m)=>m%3===1?1:0),3));let h=new Vn({side:2,roughness:.9});h.onBeforeCompile=x=>{Object.assign(x.uniforms,Xi,{gA:{value:pi(e.grass[0])},gB:{value:pi(e.grass[1])}}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute float k;varying float vK;uniform float uT;uniform vec3 uP0,uP1;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=k;vec3 ip=instanceMatrix[3].xyz;float wn=sin(uT*1.8+ip.x*.6+ip.z*.45)*.07;transformed.x+=wn*k;transformed.z+=wn*.6*k;for(int i=0;i<2;i++){vec3 q=ip-(i==0?uP0:uP1);float d=length(q);float f=smoothstep(.95,.15,d)*k;transformed.xz+=normalize(q.xz+.001)*f*.22;transformed.y-=f*.16;}`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying float vK;uniform vec3 gA,gB;`).replace("#include <color_fragment>",`diffuseColor.rgb=mix(gA*.62,gB,vK)*1.02;
#include <color_fragment>`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);`)};let u=new ts(c,h,a),f=new nn,d=new Pt;u.receiveShadow=this.q.shadows>0;let p=0;for(let x of s){let m=Math.round(a*x.hx*x.hz*4/r);for(let g=0;g<m&&p<a;g++){let v=n()*2-1,M=n()*2-1;n()<.55&&(n()<.5?v=Math.sign(v)*(1-n()**2*.35):M=Math.sign(M)*(1-n()**2*.35)),f.position.set(x.bx+v*(x.hx-.14),x.by+x.hy,x.bz+M*(x.hz-.14)),f.rotation.y=n()*6.28,f.scale.setScalar(.75+n()*.75),f.updateMatrix(),u.setMatrixAt(p,f.matrix);let _=n()<.05;d.set(_?e.fl[n()*e.fl.length|0]:"#fff"),_?d.multiplyScalar(1.6):d.multiplyScalar(.85+n()*.3),u.setColorAt(p,d),p++}}u.count=p,u.frustumCulled=!1,this.s.add(u)}bossInit(t){let e=this.boss=Ho(t.kind);this.s.add(e.g),e.g.traverse(s=>{s.isMesh&&(s.castShadow=this.q.shadows>0)}),this.rings=Array.from({length:8},()=>{let s=this.add(new ti(1,.05,8,64).rotateX(Math.PI/2),ps("#ffd45c",1.5),0,0,0,this.s,!1);return s.visible=!1,s});let n=()=>wn("#ff2050",{transparent:!0,opacity:.4,depthWrite:!1});this.mets=Array.from({length:34},()=>{let s=new ke,r=this.add(new Dr(1.7,28).rotateX(-Math.PI/2),n(),0,.04,0,s,!1),a=this.add(new Br(1.6,1.75,32).rotateX(-Math.PI/2),wn("#ff2050"),0,.05,0,s,!1),o=this.add(ds(),this.softM,0,0,0,s);return o.scale.setScalar(.8),this.s.add(s),s.visible=!1,{g:s,d:r,p:o}}),this.strs=Array.from({length:6},()=>{let s=this.add(Go(1,1,1),wn("#ff2050",{transparent:!0,opacity:.3,depthWrite:!1}),0,0,0,this.s,!1);return s.visible=!1,s}),this.sw=new ke,this.s.add(this.sw);for(let s=0;s<2;s++)for(let r=0;r<14;r++){let a=this.add(ms(.42,.13),$n(r%2?"#dfe3ee":"#ff4f8b",.25,{metalness:.7}),(s?-1:1)*(1.6+r*.85),.5,0,this.sw);a.rotation.x=r%2?1.57:0}this.tgt=new ke,this.s.add(this.tgt);for(let[s,r,a]of[[1.6,"#fff",0],[1.15,"#ff4f6d",.02],[.7,"#fff",.04],[.3,"#ff4f6d",.06]])this.add(Fe(s,s,.06,32),wn(r),0,a,0,this.tgt,!1);this.arw=this.add(ua(.6,1.1,4).rotateX(Math.PI),ps("#ffe14a",1.4),0,2.5,0,this.tgt,!1),this.stars=Array.from({length:5},()=>this.add(new Or(.25),ps("#ffe14a",1.4),0,0,0,this.s,!1)),this.crown=t.kind==="durazno"?e.b.children[e.b.children.length-1]:null}bossUpdate(t,e,n){let s=this.boss,r=this.w;s.g.position.set(t.x,t.y+t.h,t.z);let a=null,o=1e9;for(let p of r.pl){let x=Math.hypot(p.x-t.x,p.z-t.z);x<o&&(o=x,a=p)}let l=Math.atan2(a.x-t.x,a.z-t.z);t.state==="dead"&&(l=e*3);let c=l-s.g.rotation.y;c=Math.atan2(Math.sin(c),Math.cos(c)),t.state!=="stun"&&(s.g.rotation.y+=c*(1-Math.exp(-3*n)));let h=1+Math.sin(e*3)*.02,u=1;t.state==="tired"&&(h=.88+Math.sin(e*9)*.04),t.state==="stun"&&(h=.72,u=1.12),t.state!=="tired"&&t.state!=="stun"&&t.crouch&&(h=1-t.crouch*.25),t.h>.3&&(h=1.12),t.state==="dead"&&(h=.85+Math.abs(Math.sin(e*8))*.25),s.b.scale.y+=(h-s.b.scale.y)*.18,s.b.scale.x=s.b.scale.z=un(s.b.scale.x,u,.18),s.head&&(s.head.rotation.x=un(s.head.rotation.x,t.state==="tired"?.35:t.state==="taunt"?-.3:0,.1),s.head.rotation.z=t.state==="stun"?Math.sin(e*6)*.15:Math.sin(e*1.5)*.05),s.mouthO&&(s.mouthO.scale.y=t.state==="taunt"?.55+Math.sin(e*30)*.05:t.state==="dead"?.12:.42);let f=t.state==="stun"||t.state==="tired"||t.state==="dead";for(let p of s.eyes)p.open.visible=!f,p.cl.visible=f;this.crown&&(this.crown.visible=t.state!=="stun"),this.rings.forEach((p,x)=>{let m=t.state==="stun"?null:t.rings[x];p.visible=!!m,m&&(p.position.set(m.x,t.y+.35,m.z),p.scale.set(m.r,7,m.r))});let d=t.state!=="stun"&&t.state!=="tired"&&t.state!=="dead";if(this.mets.forEach((p,x)=>{let m=d?t.met[x]:null;p.g.visible=!!m,m&&(p.g.position.set(m.x,t.y,m.z),p.d.scale.setScalar(Math.max(.05,m.k)),p.p.position.y=m.k>=1?.6:.6+(1-m.k)*16,m.hit&&this.lm!==m.id&&(this.lm=m.id,this.fxs.push({n:"crush",x:m.x,y:t.y,z:m.z}),this.pt.burst(m.x,t.y+.4,m.z,9,{c:["#ff9d6b","#ffd45c","#fff"],s:.5})))}),this.strs.forEach((p,x)=>{let m=d?t.strips[x]:null;if(p.visible=!!m,m){let g=m.hit?9:.06;p.scale.set(m.ax?m.w-.15:t.R*2,g,m.ax?t.R*2:m.w-.15),p.position.set(t.cx+(m.ax?m.c:0),t.y+g/2,t.cz+(m.ax?0:m.c)),p.material.color.set(m.hit?t.kind==="lobo"?"#bfe0ff":"#ffe2a8":"#ff2050"),p.material.opacity=m.hit?.75:.12+.35*m.k*(.7+.3*Math.sin(e*20)),m.hit&&this.ls!==t.sd+""+m.id&&(this.ls=t.sd+""+m.id,this.fxs.push({n:t.kind==="lobo"?"thunder":"crush",x:t.x,y:t.y,z:t.z}),this.shake=.5)}}),this.sw.visible=d&&!!t.sweep&&t.sweep.w>.2,this.sw.visible){this.sw.position.set(t.x,t.y,t.z),this.sw.rotation.y=-t.sweep.ang;let p=Ve(t.sweep.w,0,1);this.sw.scale.set(p,1,1)}this.tgt.visible=t.state==="stun",this.tgt.position.set(t.x,t.y+4.05,t.z),this.arw.position.y=2.6+Math.sin(e*6)*.35,this.stars.forEach((p,x)=>{p.visible=t.state==="stun"||t.state==="tired";let m=e*3+x*1.257;p.position.set(t.x+Math.cos(m)*2,t.y+(t.state==="tired"?5.6:4.6),t.z+Math.sin(m)*2),p.rotation.y=e*4}),t.state==="dead"&&Math.random()<.6&&this.pt.burst(t.x,t.y+4,t.z,3,{sp:6,up:7,type:Math.random()<.5?1:3,c:["#ff7ab8","#ffd45c","#5cc4ff","#fff"],s:.5,life:1.6})}word(t,e,n,s,r,a=1){let o=new Ba(new Ir({map:E1(t,e),transparent:!0,depthWrite:!1,depthTest:!1}));o.position.set(n,s,r),o.renderOrder=20,this.s.add(o);let l=0,c=(h,u)=>{l+=u,o.position.y+=u*1.1;let f=Math.min(1,l*7)*(1+.25*Math.max(0,.2-l)*5);if(o.scale.set(2.6*f*a,.81*f*a,1),o.material.opacity=Ve((1.1-l)*3,0,1),l>1.1)return this.s.remove(o),o.material.dispose(),!0};this.upd.push(c)}wave(t,e,n,s,r,a=.45){let o=new we(i.wg||=new Br(.82,1,48).rotateX(-Math.PI/2),wn(s,{transparent:!0,depthWrite:!1,side:2}));o.position.set(t,e,n),this.s.add(o);let l=0;this.upd.push((c,h)=>{if(l+=h/a,o.scale.setScalar(.3+r*(1-(1-l)**2)),o.material.opacity=Math.max(0,.8*(1-l)),l>=1)return this.s.remove(o),o.material.dispose(),!0})}onFx(t){let e=this.pt,{x:n,y:s,z:r}=t,a=Math.random;switch(t.t){case"jump":e.burst(n,s+.1,r,6,{sp:2,flat:1,c:["#fff"],s:.35,life:.4,gr:0});break;case"djump":e.burst(n,s+.2,r,9,{sp:2.5,up:.5,c:["#ffb3d4","#fff"],s:.3,life:.5,gr:2,type:2});break;case"land":e.burst(n,s+.1,r,7,{sp:3,flat:1,c:["#fff","#eadfd0"],s:.35,life:.4,gr:0});break;case"slam":this.wave(n,s+.08,r,"#ff9fc4",3),e.burst(n,s+.2,r,22,{sp:7,up:4,c:["#ff9fc4","#fff","#ffd45c"],s:.4}),this.shake=.35,a()<.4&&this.word("\xA1CULAZO!","#ff9fc4",n,s+1.4,r);break;case"boing":e.burst(n,s,r,14,{sp:4,up:3,c:["#ffe14a","#ff9fc4","#fff"],type:2,s:.4}),this.word("\xA1BOING!","#ffe14a",n,s+.8,r,.9);break;case"roar":{this.wave(n,s+.7,r,"#ffc233",7,.55),this.wave(n,s+.5,r,"#fff2c0",5,.4),this.word("\xA1GRRROAR!","#ffc233",n,s+1.9,r),this.shake=.25;break}case"uwu":this.wave(n,s+.3,r,"#ff7ab8",6.5,.7),e.burst(n,s+.9,r,20,{sp:5,up:3,c:["#ff5c93","#ff9fc4","#fff"],type:1,s:.45,life:1.1,gr:1}),this.word("uwu","#ffb3d4",n,s+1.5,r,1.1);break;case"dash":e.burst(n,s+.5,r,14,{sp:2,up:1,c:["#ffd45c","#fff"],s:.4,life:.4,gr:0});break;case"toss":this.word("\xA1A VOLAR!","#5cc4ff",n,s+1.7,r),this.wave(n,s+.2,r,"#5cc4ff",3);break;case"hit":e.burst(n,s+.6,r,12,{sp:5,c:["#fff","#ff5c72"],type:2,s:.4}),this.word("\xA1PAF!","#ff5c72",n,s+1.3,r,.8),this.shake=.3;break;case"die":e.burst(n,Math.max(s,this.seaY+1)+.5,r,24,{sp:4,up:5,c:["#fff","#ffb3d4"],s:.6,life:.9,gr:3});break;case"spawn":e.burst(n,s+.5,r,18,{sp:3,up:3,c:["#ffd45c","#fff","#ff9fc4"],type:2,s:.35});break;case"bossland":this.shake=.8,e.burst(n,s+.3,r,34,{sp:10,up:3,c:["#fff","#ffe0c0"],s:.9,life:.7,gr:3});break;case"bossstun":this.word("\xA1MAREADO!","#ffe14a",n,s+2,r,2);break;case"bosshit":this.word("\xA1CULAZO CR\xCDTICO!","#ff5c93",n,s+1.6,r,2.4),this.shake=1,e.burst(n,s,r,60,{sp:10,up:9,type:2,c:["#ffe14a","#ff5c93","#fff"],s:.7,life:1.2});break;case"bossno":this.word("\xA1Falta el rugido!","#fff",n,s+1.4,r,1.6);break;case"win":for(let o of this.w.pl)e.burst(o.x,o.y+2,o.z,60,{sp:7,up:9,type:3,c:["#ff5c93","#ffd45c","#5cc4ff","#5fd68a","#fff"],s:.4,life:2.2,gr:7});break;case"set":{let o=this.w.hearts.find(l=>l.key===t.k);o&&e.burst(o.x,o.y,o.z,12,{sp:3,up:3,type:1,c:["#ff5c93","#ffb3d4"],s:.35});break}}}update(t,e){let n=this.w,s=this.time+=t;Xi.uT.value=s,n.rht=n.ht-(1-e)*n.hs/60;let r=(a,o)=>a+(o-a)*e;for(let a of n.pl)a.rx=r(a.px,a.x),a.ry=r(a.py,a.y),a.rz=r(a.pz,a.z),Math.abs(a.px-a.x)+Math.abs(a.pz-a.z)+Math.abs(a.py-a.y)>3&&(a.rx=a.x,a.ry=a.y,a.rz=a.z);for(let a of this.dyn){let o=a.me;if(a.pk){a.wob=(a.wob||0)*.93;let l=Math.sin(s*26)*a.wob*.25;a.pk.position.set(a.x,a.y+a.hy-.55+l*.4,a.z),a.pk.scale.set(1.55-l,.8+l*1.2,1.55-l);continue}if(o.position.set(r(a.px,a.x)+(a.shake?(Math.random()-.5)*.08:0),r(a.py,a.y),r(a.pz,a.z)),a.vis!==void 0){if(a.vis<=0&&o.visible&&(a.mat==="crack"||a.mat==="crate"||a.mat==="crumble"||a.mat==="glass")&&this.pt.burst(a.x,a.y+a.hy,a.z,16,{sp:4,up:3,c:a.mat==="crate"?["#d99a5a","#8a5a30"]:["#fff","#cbb"],s:.45}),o.visible=a.vis>.02,a.mat==="cloud"||a.mat==="rainbow"){let l=Math.max(.02,a.vis);o.scale.set(a.mat==="cloud"?a.hx<a.hz?l:1:l,1,a.mat==="cloud"&&a.hx<a.hz?1:l)}}else o.visible=a.on}if(this.hearts){let a=this.ob||=new nn;n.hearts.forEach((o,l)=>{let c=o.got||n.has(o.key);a.position.set(o.x,o.y+Math.sin(s*2.5+l)*.12,o.z),a.rotation.y=s*2+l,a.scale.setScalar(c?1e-4:.62),a.updateMatrix(),this.hearts.setMatrixAt(l,a.matrix)}),this.hearts.instanceMatrix.needsUpdate=!0}this.upd=this.upd.filter(a=>!a(s,t)),n.boss&&this.bossUpdate(n.boss,s,t),n.pl.forEach((a,o)=>{let l=this.chars[a.role];l.root.position.set(a.rx,a.ry,a.rz),l.root.visible=!(a.inv>0&&a.inv<2&&Math.sin(s*40)>.4&&!a.dead)&&!a.offline,Am(l,a,s,t),l.lamp&&l.lamp.position.set(a.rx,a.ry+2.2,a.rz),(o?Xi.uP1:Xi.uP0).value.set(a.rx,a.ry,a.rz);let c=this.blobs[o],h=-1e9;for(let f of n.solids)if(f.on&&!f.hidden&&(!f.only||f.only===a.role)&&Math.abs(a.x-f.x)<f.hx+.1&&Math.abs(a.z-f.z)<f.hz+.1){let d=f.y+f.hy;d<=a.y+.3&&d>h&&(h=d)}c.visible=h>-1e8&&!a.dead,c.position.set(a.rx,h+.03,a.rz);let u=a.y-h;c.scale.setScalar((a.role==="lion"?1.35:1.05)*Ve(1.05-u*.05,.5,1)),c.material.opacity=a.grounded?.22:.5,a.grounded&&Math.hypot(a.vx,a.vz)>5&&Math.random()<.18&&this.pt.add(a.rx,a.ry+.08,a.rz,0,.6,0,"#fff",.28,.4),a.dashT>0&&this.pt.add(a.rx,a.ry+.6,a.rz,0,0,0,"#ffd45c",.8,.3)}),this.weather(n,t),this.pt.update(t),this.shake*=Math.exp(-6*t)}weather(t,e){let n=this.focus;if(!n)return;let s=this.t.snow?.9:this.tid==="sabana"?.12:this.tid==="arcoiris"?.1:.06;for(let r=0;r<(this.t.snow?3:1);r++)Math.random()<s*(this.q.particles/900)&&this.pt.add(n.x+(Math.random()-.5)*30,n.y+(this.t.snow?10:Math.random()*8),n.z+(Math.random()-.5)*30,t.wind.x*2+(Math.random()-.5),this.t.snow?-3:.2,t.wind.z*2+(Math.random()-.5),this.t.snow?"#fff":this.t.rim,this.t.snow?.16:.12,this.t.snow?3:4);Math.abs(t.wind.x)+Math.abs(t.wind.z)>1.2&&Math.random()<.7&&this.pt.add(n.x-t.wind.x*3+(Math.random()-.5)*16,n.y+Math.random()*5,n.z-t.wind.z*3+(Math.random()-.5)*16,t.wind.x*6,0,t.wind.z*6,"#fff",.2,1),(t.mods.storm||t.mods.wind)&&Math.random()<e*.09&&(this.flash=1,this.fxs.push({n:"thunder",far:1})),this.flash&&(this.flash*=Math.exp(-7*e),this.sun.intensity=this.t.sunI*(1+this.flash*3),this.flash<.01&&(this.flash=0,this.sun.intensity=this.t.sunI))}aim(t,e,n,s){this.focus={x:t,y:e,z:n};let r=this.sun;if(this.q.shadows){let a=52/this.q.shadows*4;t=Math.round(t/a)*a,n=Math.round(n/a)*a,e=Math.round(e/a)*a}r.target.position.set(t,e,n),r.position.set(t,e,n).addScaledVector(this.sd,55),this.skyM.position.copy(s.position),this.sea.position.x=s.position.x,this.sea.position.z=s.position.z}dispose(){this.s.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.geometry&&!t.geometry.userData.keep&&t.geometry!==i.wg&&!t.isSprite&&t.geometry.dispose(),t.material&&!t.material.userData.keep&&t.material.dispose()}),this.envT?.dispose(),this.sun.dispose?.(),this.sun.shadow?.map?.dispose(),this.s.clear()}};var He=null,Th,Xo,Yi,If,Ah={sfx:.8,mus:.45},Rh=null,Lm=0,Eh=0,Wo=0;function Ih(){if(He){He.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;He=new i,Th=He.createDynamicsCompressor(),Th.connect(He.destination),Xo=He.createGain(),Yi=He.createGain(),Xo.connect(Th),Yi.connect(Th);let t=He.sampleRate;If=He.createBuffer(1,t,t);let e=If.getChannelData(0);for(let n=0;n<t;n++)e[n]=Math.random()*2-1;qo(Ah.sfx,Ah.mus),Rh&&Ph(Rh,!0)}function qo(i,t){Ah.sfx=i,Ah.mus=t,He&&(Xo.gain.value=i,Yi.gain.value=t*.5)}function xe(i,t,e,n="sine",s=.3,r=0,a=Xo){let o=He.currentTime+r,l=He.createOscillator(),c=He.createGain();l.type=n,l.frequency.setValueAtTime(i,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(s,o+.012),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c).connect(a),l.start(o),l.stop(o+e+.02)}function ni(i,t,e,n=.3,s=0,r=1,a="bandpass",o=Xo){let l=He.currentTime+s,c=He.createBufferSource(),h=He.createBiquadFilter(),u=He.createGain();c.buffer=If,c.loop=!0,h.type=a,h.Q.value=r,h.frequency.setValueAtTime(t,l),h.frequency.exponentialRampToValueAtTime(e,l+i),u.gain.setValueAtTime(n,l),u.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h).connect(u).connect(o),c.start(l,Math.random()),c.stop(l+i+.02)}var Ch={jump:()=>xe(280,560,.16,"triangle",.22),djump:()=>{xe(420,840,.16,"triangle",.22),ni(.12,2e3,4e3,.06)},land:()=>ni(.1,300,120,.22),slamup:()=>xe(300,900,.14,"square",.07),slam:()=>{xe(160,38,.32,"sine",.7),ni(.22,700,90,.5)},boing:()=>{xe(170,620,.12,"sine",.4),xe(620,260,.22,"sine",.25,.11)},roar:()=>{for(let i=0;i<3;i++)xe(150+i*37,62+i*9,.6,"sawtooth",.13);ni(.6,900,240,.35,0,.7)},uwu:()=>{xe(620,480,.13,"sine",.22),xe(480,760,.12,"sine",.2,.14),xe(760,560,.22,"sine",.22,.26)},dash:()=>ni(.22,600,3200,.3,0,1.5),toss:()=>{xe(200,900,.3,"triangle",.25),ni(.25,500,2500,.2)},miss:()=>xe(200,150,.1,"square",.05),hit:()=>{xe(340,110,.2,"square",.14),ni(.1,1500,500,.25)},die:()=>{xe(620,90,.5,"triangle",.3)},spawn:()=>{[523,659,784].forEach((i,t)=>xe(i,i,.12,"triangle",.15,t*.06))},heart:()=>{xe(988,988,.08,"sine",.2),xe(1319,1319,.16,"sine",.2,.07)},btn:()=>{xe(300,220,.07,"square",.1)},latch:()=>{[392,523,659,784].forEach((i,t)=>xe(i,i,.18,"triangle",.18,t*.07))},cp:()=>{[523,784,1047].forEach((i,t)=>xe(i,i,.25,"triangle",.2,t*.09))},half:()=>xe(523,659,.18,"triangle",.2),win:()=>{[523,659,784,1047,784,1047,1319].forEach((i,t)=>{xe(i,i,.26,"triangle",.24,t*.12),xe(i/2,i/2,.26,"square",.05,t*.12)})},bossland:()=>{xe(110,26,.6,"sine",.9),ni(.5,400,60,.7)},bosshit:()=>{Ch.slam(),Ch.boing(),xe(900,200,.4,"square",.12,.1)},bossstun:()=>{xe(900,500,.5,"sine",.2),xe(700,1100,.5,"sine",.15,.2)},bossno:()=>xe(180,140,.2,"square",.12),ui:()=>xe(660,880,.07,"sine",.13),crush:()=>{xe(95,35,.25,"sine",.5),ni(.15,300,80,.4)},thunder:()=>ni(1.6,260,50,.6,0,.5,"lowpass"),thrown:()=>{}};function mi(i,t=1){if(!(!He||He.state!=="running"||!Ch[i]||t<.05))try{Ch[i]()}catch{}}var da=i=>440*2**((i-69)/12),A1={menu:{bpm:96,ch:[[60,64,67,71],[57,60,64,67],[65,69,72,76],[55,59,62,65]],w:"triangle",dr:.6},arcoiris:{bpm:122,ch:[[60,64,67],[67,71,74],[69,72,76],[65,69,72]],w:"triangle",dr:1},gala:{bpm:112,ch:[[57,60,64,67],[62,65,69,72],[55,59,62,65],[60,64,67,71]],w:"sine",dr:.8,swing:1},cadenas:{bpm:132,ch:[[52,55,59],[48,52,55],[50,54,57],[47,50,54]],w:"sawtooth",dr:1.3},bosque:{bpm:88,ch:[[57,60,64],[53,57,60],[55,58,62],[52,56,59]],w:"sine",dr:.5},sabana:{bpm:118,ch:[[62,66,69],[59,62,66],[67,71,74],[57,61,64]],w:"triangle",dr:1.2},jefe:{bpm:146,ch:[[52,55,59],[53,57,60],[50,53,57],[47,51,54]],w:"square",dr:1.4}};function Ph(i,t){if(Rh===i&&!t||(Rh=i,!He))return;clearInterval(Lm),Eh=0,Wo=He.currentTime+.1;let e=A1[i];if(!e)return;let n=2;Lm=setInterval(()=>{if(He.state!=="running"||document.hidden){Wo=He.currentTime+.1;return}for(;Wo<He.currentTime+.25;){let s=Wo-He.currentTime,r=Eh%16,a=Math.floor(Eh/16)%4,o=e.ch[a],l=60/e.bpm/4;if(r===0&&o.forEach(c=>xe(da(c),da(c),l*15,"sine",.05,s,Yi)),(r%8===0||r===6)&&xe(da(o[0]-24),da(o[0]-24),l*3,"triangle",.26,s,Yi),r%2===0&&Math.random()<.72){n=Math.max(0,Math.min(7,n+Math.floor(Math.random()*3)-1));let c=o[n%o.length]+12*(1+Math.floor(n/o.length));xe(da(c),da(c),l*2.2,e.w,e.w==="sawtooth"||e.w==="square"?.035:.085,s+(e.swing&&r%4===2?l*.5:0),Yi)}r%8===0&&xe(130,42,.13,"sine",.35*e.dr,s,Yi),r%8===4&&ni(.1,1800,900,.13*e.dr,s,.8,"bandpass",Yi),r%2===0&&ni(.03,8e3,7e3,.045*e.dr,s,1,"highpass",Yi),Wo+=l,Eh++}},80)}var Dm=[["up","Avanzar"],["down","Retroceder"],["left","Izquierda"],["right","Derecha"],["jump","Saltar"],["a1","Culazo / Rugido"],["a2","Uwu / Zarpazo"],["act","Lanzar al compi"],["camL","C\xE1mara izquierda"],["camR","C\xE1mara derecha"],["camU","C\xE1mara arriba"],["camD","C\xE1mara abajo"],["swap","Cambiar personaje (solo)"],["hint","Ver la pista"]],Dh={up:"KeyW",down:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",a1:"KeyJ",a2:"KeyK",act:"KeyE",camL:"ArrowLeft",camR:"ArrowRight",camU:"ArrowUp",camD:"ArrowDown",swap:"Tab",hint:"KeyH"},Nh={up:"KeyW",down:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",a1:"KeyF",a2:"KeyG",act:"KeyE"},Pf={up:"ArrowUp",down:"ArrowDown",left:"ArrowLeft",right:"ArrowRight",jump:"Enter",a1:"Comma",a2:"Period",act:"Slash"},R1={Space:"Espacio",Tab:"Tab",Enter:"Intro",Comma:",",Period:".",Slash:"- o /",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"May\xFAs",ShiftRight:"May\xFAs der.",ControlLeft:"Ctrl",ControlRight:"Ctrl der.",AltLeft:"Alt",Semicolon:"\xD1"},gs=i=>R1[i]||(i||"").replace(/^Key|^Digit/,"").replace("Numpad","Num "),Lh=class{constructor(t,e,n){this.keys=new Set,this.edge=new Set,this.cv=t,this.get=e,this.cb=n,this.yaw=0,this.pitch=.42,this.dist=8.5,this.mouse=0,this.m1=this.m2=!1,this.active=!1,this.tpHits=0,this.lastLook=-9,this.initTouch(),addEventListener("keydown",a=>{if(this.active&&!this.capture&&!a.target.matches?.("input,select")&&this.setTouch(!1),this.capture){a.preventDefault();let o=this.capture;this.capture=null,o(a.code);return}a.target.matches?.("input,select")||this.active&&(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Slash","Enter","Comma","Period"].includes(a.code)&&a.preventDefault(),!(a.ctrlKey||a.metaKey)&&(a.repeat||(this.edge.add(a.code),this.cb.key?.(a.code)),this.keys.add(a.code)))}),addEventListener("keyup",a=>this.keys.delete(a.code)),addEventListener("blur",()=>this.keys.clear()),addEventListener("contextmenu",a=>{a.target===t&&(a.preventDefault(),this.active&&this.mode==="touchpad"&&(this.m2=!0))});let s=0,r=0;t.addEventListener("pointerdown",a=>{if(a.pointerType!=="touch"&&(this.setTouch(!1),!!this.active)){if(s=performance.now(),r=0,this.mode==="touchpad"){a.button===0&&(this.drag=!0);return}if(document.pointerLockElement!==t&&!this.cb.split?.()){try{t.requestPointerLock()?.catch?.(()=>{})}catch{}if(this.locked0)return;this.locked0=!0}a.button===0&&(this.m1=!0),a.button===2&&(this.m2=!0)}}),addEventListener("pointerup",a=>{a.pointerType!=="touch"&&(this.mode==="touchpad"&&this.drag&&a.button===0&&this.active&&performance.now()-s<260&&r<10&&(this.m1=!0),this.drag=!1)}),document.addEventListener("pointerlockchange",()=>{let a=document.pointerLockElement===t;!a&&this.wasL&&this.active&&this.cb.unlock?.(),this.wasL=a}),addEventListener("pointermove",a=>{a.pointerType!=="touch"&&(r+=Math.abs(a.movementX)+Math.abs(a.movementY),this.active&&(document.pointerLockElement===t||this.drag)&&this.look(a.movementX*.0026,a.movementY*.0026))}),addEventListener("wheel",a=>{if(!this.active)return;a.preventDefault(),a.deltaMode===0&&(a.deltaX!==0||Math.abs(a.deltaY)<40||!Number.isInteger(a.deltaY))&&!a.shiftKey&&this.get().pointer==="auto"&&++this.tpHits===6&&this.cb.touchpad?.(),this.mode==="touchpad"&&!a.ctrlKey?this.look(a.deltaX*.0042,a.deltaY*.003):this.dist=Math.min(15,Math.max(4.5,this.dist+a.deltaY*(a.ctrlKey?.04:.008)))},{passive:!1})}get mode(){let t=this.get().pointer;return t==="auto"||t==="tactil"?this.tpHits>=6?"touchpad":"raton":t}get touch(){return this.t||this.get().pointer==="tactil"}setTouch(t){if(this.t===t)return;let e=this.touch;this.t=t,this.touch!==e&&this.cb.touch?.()}initTouch(){this.t=matchMedia("(pointer:coarse)").matches,this.fingers=new Map,this.stick=null,this.sx=this.sy=0,this.tHeld=new Set,this.tEdge=new Set;let t=()=>this.active&&this.cb.free();addEventListener("pointerdown",s=>{if(s.pointerType!=="touch"||(this.setTouch(!0),!t()))return;let r=s.target.closest?.("[data-tb]");if(!r&&s.target!==this.cv)return;try{this.cv.setPointerCapture(s.pointerId)}catch{}let a={x:s.clientX,y:s.clientY,k:"look"};if(this.fingers.set(s.pointerId,a),r){let o=r.dataset.tb;a.k="btn",a.a=o,a.b=r,r.classList.add("on"),r.dataset.up||(this.tHeld.add(o),this.tEdge.add(o))}else s.clientX<innerWidth*.45&&!this.stick&&(a.k="stick",this.stick={x:s.clientX,y:s.clientY},this.moveStick(s.clientX,s.clientY))},{capture:!0}),addEventListener("pointermove",s=>{let r=this.fingers.get(s.pointerId);r&&(r.k==="stick"?this.moveStick(s.clientX,s.clientY):r.b?.dataset.up||this.look((s.clientX-r.x)*.0058,(s.clientY-r.y)*.0046),r.x=s.clientX,r.y=s.clientY)});let e=s=>{let r=this.fingers.get(s.pointerId);r&&(this.fingers.delete(s.pointerId),r.k==="stick"&&(this.stick=null,this.sx=this.sy=0),r.b&&(r.b.classList.remove("on"),this.tHeld.delete(r.a),r.b.dataset.up&&s.type==="pointerup"&&t()&&this.cb.tap?.(r.a)))};addEventListener("pointerup",e),addEventListener("pointercancel",e);let n=s=>{s.cancelable&&this.active&&(s.target===this.cv||s.target.closest?.("[data-tb]"))&&s.preventDefault()};for(let s of["touchstart","touchmove","touchend"])document.addEventListener(s,n,{passive:!1});addEventListener("touchend",s=>{s.touches.length||setTimeout(()=>{this.fingers.size&&!this.lastTouches&&this.release()},60),this.lastTouches=s.touches.length}),addEventListener("touchstart",s=>{this.lastTouches=s.touches.length},{passive:!0,capture:!0}),document.addEventListener("gesturestart",s=>{this.active&&s.preventDefault()}),addEventListener("blur",()=>this.release()),document.addEventListener("visibilitychange",()=>this.release())}moveStick(t,e){let n=this.stick,s=52*(this.get().tsize||1),r=t-n.x,a=e-n.y,o=Math.hypot(r,a);o>s&&(n.x+=r*(1-s/o),n.y+=a*(1-s/o),r*=s/o,a*=s/o);let l=Math.min(1,o/s),c=l<.14?0:Math.min(1,(l-.14)/.66)/(o||1)*(o>s?o/s:1);n.dx=r,n.dy=a,this.sx=r*c,this.sy=a*c}release(){for(let t of this.fingers.values())t.b?.classList.remove("on");this.fingers.clear(),this.stick=null,this.sx=this.sy=0,this.tHeld.clear(),this.tEdge.clear()}look(t,e){let n=this.get();this.lastLook=performance.now()/1e3,this.yaw-=t*n.sens*(n.invX?-1:1),this.pitch=Math.min(1.3,Math.max(-.25,this.pitch+e*n.sens*(n.invY?-1:1)))}read(t,e,n){let s=this.keys,r=this.edge,a=d=>s.has(t[d])||d==="act"&&t.act==="Slash"&&(s.has("Minus")||s.has("NumpadDivide")),o=d=>r.has(t[d])||d==="act"&&t.act==="Slash"&&r.has("Minus"),l=(a("up")?1:0)-(a("down")?1:0)-(n?this.sy:0),c=(a("right")?1:0)-(a("left")?1:0)+(n?this.sx:0),h=Math.sin(e),u=Math.cos(e),f={mx:h*l-u*c,mz:u*l+h*c,jump:o("jump"),jumpHeld:a("jump"),a1:o("a1"),a2:o("a2")||n&&r.has("ShiftLeft"),act:o("act")};if(n){f.a1||=this.m1,f.a2||=this.m2;let d=this.tEdge;f.jump||=d.has("jump"),f.jumpHeld||=this.tHeld.has("jump"),f.a1||=d.has("a1"),f.a2||=d.has("a2"),f.act||=d.has("act")}return f}clear(){this.edge.clear(),this.tEdge.clear(),this.m1=this.m2=!1}};var C1=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],js=new TextEncoder,I1=new TextDecoder,Uh=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),i=>i.toString(16).padStart(2,"0")).join(""),Nm=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),i=>"ABCDEFGHJKMNPQRSTUVWXYZ23456789"[i%31]).join(""),Lf=class{constructor(t,e,n,s){Object.assign(this,{url:t,topic:e,onMsg:n,onState:s,ok:!1,dead:!1}),this.open()}open(){if(this.dead)return;let t;try{t=this.ws=new WebSocket(this.url,"mqtt")}catch{return}t.binaryType="arraybuffer";let e=setTimeout(()=>{this.ok||t.close()},9e3),n=new Uint8Array(0);t.onopen=()=>{let s=js.encode("c"+Uh());t.send(this.pk(16,[0,4,77,81,84,84,4,2,0,40,0,s.length,...s]))},t.onmessage=s=>{this.rx=performance.now();let r=new Uint8Array(s.data),a=new Uint8Array(n.length+r.length);for(a.set(n),a.set(r,n.length),n=a;;){if(n.length<2)return;let o=0,l=1,c=1,h;do{if(c>=n.length)return;h=n[c++],o+=(h&127)*l,l*=128}while(h&128);if(n.length<c+o)return;let u=n[0]>>4,f=n.slice(c,c+o);if(n=n.slice(c+o),u===2){let d=js.encode(this.topic);t.send(this.pk(130,[0,1,0,d.length,...d,0]))}else if(u===9)this.ok=!0,this.onState();else if(u===3){let d=f[0]<<8|f[1];this.onMsg(f.slice(2+d))}}},t.onclose=()=>{clearTimeout(e),this.ok=!1,clearInterval(this.pi),this.onState(),this.dead||setTimeout(()=>this.open(),2500+Math.random()*2e3)},t.onerror=()=>{},clearInterval(this.pi),this.pi=setInterval(()=>{t.readyState===1&&t.send(new Uint8Array([192,0]))},2e4)}pk(t,e){let n=[],s=e.length;do{let a=s%128;s=s/128|0,s&&(a|=128),n.push(a)}while(s);let r=new Uint8Array(1+n.length+e.length);return r[0]=t,r.set(n,1),r.set(e,1+n.length),r}pub(t,e){if(!this.ok||this.ws.readyState!==1||this.ws.bufferedAmount>6e4)return!1;let n=js.encode(t),s=new Uint8Array(2+n.length+e.length);return s[1]=n.length,s.set(n,2),s.set(e,2+n.length),this.ws.send(this.pk(48,s)),!0}wake(){let t=this.ws,e=performance.now();if(t?.readyState===1){try{t.send(new Uint8Array([192,0]))}catch{}setTimeout(()=>{if(t===this.ws&&!(this.rx>e)&&!this.dead){t.onclose?.(),t.onclose=null;try{t.close()}catch{}}},2500)}}close(){this.dead=!0,clearInterval(this.pi);try{this.ws.close()}catch{}}},Fh=class{constructor(t,e,n){Object.assign(this,{code:t,isHost:e,cb:n,peer:null,last:0,rtt:.08,up:!1,rtc:!1,seq:0,seen:new Set,closed:!1,boot:Uh(),pb:null,old:new Set,gen:"",iq:[]});let s="cdc-id-"+t+(e?"h":"g");this.id=sessionStorage.getItem(s)||Uh(),sessionStorage.setItem(s,this.id),this.init()}async init(){let t=await crypto.subtle.importKey("raw",js.encode("culos-de-culos:"+this.code),"PBKDF2",!1,["deriveBits","deriveKey"]),e=js.encode("uwu-v1");this.key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:e,iterations:6e4,hash:"SHA-256"},t,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"]);let n=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:js.encode("tema"),iterations:6e4,hash:"SHA-256"},t,96)),s="cdc/"+Array.from(n,r=>r.toString(16).padStart(2,"0")).join("");this.closed||(this.mine=s+(this.isHost?"/h":"/g"),this.their=s+(this.isHost?"/g":"/h"),this.br=C1.map(r=>new Lf(r,this.mine,a=>this.recvRelay(a),()=>this.cb.status?.())),this.timer=setInterval(()=>this.tick(),1e3),setTimeout(()=>this.tick(),600),setTimeout(()=>this.tick(),1500))}wake(){this.br?.forEach(t=>t.wake())}get relay(){return!!this.br?.some(t=>t.ok)}tick(){this.up?(this.send({t:"ping",c:performance.now()},!1),!this.rtc&&this.isHost&&performance.now()-(this.rtcAt||0)>Math.min(2e4,3e3+3500*(this.tries||0))&&this.startRtc()):this.relaySend({t:"hi",id:this.id}),this.up&&performance.now()-this.last>6e3&&(this.up=!1,this.rtc=!1,this.cb.down?.(),this.cb.status?.())}relaySend(t){return this.tx=(this.tx||Promise.resolve()).then(()=>this.relayNow(t)).catch(()=>{})}recvRelay(t){this.rx=(this.rx||Promise.resolve()).then(()=>this.recvNow(t)).catch(e=>console.error(e))}async relayNow(t){if(!this.key)return;let e=crypto.getRandomValues(new Uint8Array(12)),n=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:e},this.key,js.encode(JSON.stringify({...t,_:this.id,b:this.boot,n:++this.seq})))),s=new Uint8Array(12+n.length);s.set(e),s.set(n,12);for(let r of this.br)r.pub(this.their,s)}async recvNow(t){let e;try{e=JSON.parse(I1.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(0,12)},this.key,t.slice(12))))}catch{return}let n=e._+e.n;this.seen.has(n)||(this.seen.add(n),this.seen.size>900&&(this.seen=new Set([...this.seen].slice(-300))),this.recv(e))}recv(t){if(t._&&t._!==this.peer)if(!this.peer||!this.up)this.peer!==t._&&(this.peer=t._,this.dropRtc());else{t.t==="hi"&&this.isHost&&this.relaySend({t:"full",to:t._});return}if(t.t==="full"){t.to===this.id&&this.cb.full?.();return}if(!(t.to&&t.to!==this.id)){if(t.b&&t.b!==this.pb){if(this.old.has(t.b))return;this.pb&&(this.old.add(this.pb),this.dropRtc(),this.rtcAt=-1e9,this.tries=0),this.pb=t.b}switch(this.last=performance.now(),this.up?t.t==="hi"&&(this.relaySend({t:"hey"}),this.isHost&&!this.rtc&&performance.now()-(this.rtcAt||0)>5e3&&this.startRtc(),this.cb.again?.()):(this.up=!0,this.relaySend({t:"hi",id:this.id}),this.isHost&&this.startRtc(),this.cb.up?.(),this.cb.status?.()),t.t){case"hi":case"hey":return;case"ping":this.send({t:"pong",c:t.c},!1);return;case"pong":this.rtt+=(P1((performance.now()-t.c)/1e3)-this.rtt)*.3,this.cb.status?.();return;case"sdp":this.onSdp(t.s,t.g);return;case"ice":this.iq.push(t)>60&&this.iq.shift(),this.flushIce();return;case"bye":this.up=!1,this.dropRtc(),this.cb.down?.(),this.cb.status?.();return}this.cb.msg(t)}}send(t,e=!0){if(!this.up)return;let n=e?this.ch:this.cu;if(this.rtc&&n?.readyState==="open"){if(!e&&n.bufferedAmount>2e4)return;n.send(JSON.stringify(t))}else this.relaySend(t)}dropRtc(){this.rtc=!1;let t=this.pc;this.pc=this.ch=this.cu=null;try{t?.close()}catch{}}flushIce(){let t=this.pc;t?.remoteDescription&&(this.iq=this.iq.filter(e=>e.g!==this.gen?!0:(t.addIceCandidate(e.c).catch(()=>{}),!1)))}mkPc(t){if(this.dropRtc(),this.gen=t,!window.RTCPeerConnection)return null;let e=this.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]});return e.onicecandidate=n=>n.candidate&&this.relaySend({t:"ice",g:t,c:n.candidate.toJSON()}),e.onconnectionstatechange=()=>{e===this.pc&&["failed","closed","disconnected"].includes(e.connectionState)&&(this.rtc=!1,this.cb.status?.())},e.ondatachannel=n=>this.bind(n.channel),e}bind(t){t.label==="r"?this.ch=t:this.cu=t,t.onopen=()=>{this.ch?.readyState==="open"&&this.cu?.readyState==="open"&&(this.rtc=!0,this.tries=0,this.cb.status?.())},t.onclose=()=>{(t===this.ch||t===this.cu)&&(this.rtc=!1,this.cb.status?.())},t.onmessage=e=>{try{this.recv(JSON.parse(e.data))}catch(n){console.error(n)}}}async startRtc(){this.rtcAt=performance.now(),this.tries=(this.tries||0)+1;let t=Uh(),e=this.mkPc(t);e&&(this.bind(e.createDataChannel("r")),this.bind(e.createDataChannel("u",{ordered:!1,maxRetransmits:0})),await e.setLocalDescription(await e.createOffer()),this.relaySend({t:"sdp",g:t,s:e.localDescription.toJSON()}))}async onSdp(t,e){try{if(t.type==="offer"){let n=this.mkPc(e);if(!n)return;await n.setRemoteDescription(t),this.flushIce(),await n.setLocalDescription(await n.createAnswer()),this.relaySend({t:"sdp",g:e,s:n.localDescription.toJSON()})}else e===this.gen&&(await this.pc?.setRemoteDescription(t),this.flushIce())}catch(n){console.warn("rtc",n)}}close(){this.closed=!0,this.up&&this.relaySend({t:"bye"}),clearInterval(this.timer),setTimeout(()=>{this.br?.forEach(t=>t.close())},300),this.dropRtc(),this.up=!1}},P1=i=>Math.min(1.5,Math.max(0,i)),zh=class{constructor(t){this.p=t,this.b=[],t.local=!1}push(t){let e=this.b[this.b.length-1];e&&t.T<=e.T||(this.b.push(t),this.b.length>40&&this.b.shift())}pos(t,e){let n=e.g>=0?t.solids[e.g]:null;return n?[n.x+e.p[0],n.y+e.p[1],n.z+e.p[2]]:e.p}apply(t,e){let n=this.b,s=this.p;if(!n.length)return;let r=t.T-e;for(;n.length>2&&n[1].T<=r;)n.shift();let a=n[0],o=n[1],l,c,h,u=a,f=a.y,d=this.pos(t,a);if(o&&r>=a.T){let x=Math.min(1,(r-a.T)/(o.T-a.T||1)),m=this.pos(t,o),v=Math.hypot(m[0]-d[0],m[1]-d[1],m[2]-d[2])>5?1:x;l=d[0]+(m[0]-d[0])*v,c=d[1]+(m[1]-d[1])*v,h=d[2]+(m[2]-d[2])*v,x>.5&&(u=o);let M=o.y-a.y;M=Math.atan2(Math.sin(M),Math.cos(M)),f=a.y+M*x}else{let x=Math.max(0,Math.min(.25,r-a.T));[l,c,h]=d,a.f&2||(l+=a.v[0]*x,h+=a.v[2]*x,a.f&1||(c+=a.v[1]*x))}s.x=l,s.y=c,s.z=h,s.vx=u.v[0],s.vy=u.v[1],s.vz=u.v[2],s.yaw=f,s.dx=Math.sin(f),s.dz=Math.cos(f),s.grounded=!!(u.f&1);let p=s.dead;s.dead=!!(u.f&2),s.dead&&!p&&(s.deadT=1.15),s.dead&&(s.deadT=Math.max(0,s.deadT-1/60)),s.slam=u.f&4?1:0,s.dashT=u.f&8?.1:0,s.inv=u.f&16?1:0,s.stun=u.f&32?.1:0,s.deadKind=u.k||"",s.sq*=.86,s.ground=u.gi>=0?t.solids[u.gi]:null,s.falls=u.c||0}},gi=i=>Math.round(i*100)/100;function Um(i,t){let e=t.grounded?t.ground:null,n=e?.fn;return{t:"s",T:gi(i.T*10)/10,p:n?[gi(t.x-e.x),gi(t.y-e.y),gi(t.z-e.z)]:[gi(t.x),gi(t.y),gi(t.z)],v:[gi(t.vx),gi(t.vy),gi(t.vz)],y:gi(t.yaw),f:(t.grounded?1:0)|(t.dead?2:0)|(t.slam?4:0)|(t.dashT>0?8:0)|(t.inv>0?16:0)|(t.stun>0?32:0),g:n?e.id:-1,gi:e?e.id:-1,k:t.dead?t.deadKind:void 0,c:t.falls}}var Me=(i,t=document)=>t.querySelector(i),Li=i=>String(i).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),sn=Me("#ui"),tr=Me("#hud"),pa=Me("#bub"),kf=Me("#c"),Uf='<svg viewBox="0 0 64 64"><ellipse cx="22" cy="39" rx="19" ry="21" fill="#ff9d6b"/><ellipse cx="42" cy="39" rx="19" ry="21" fill="#ff7f86"/><path d="M32 20v36" stroke="#d9535f" stroke-width="3" stroke-linecap="round"/><ellipse cx="43" cy="11" rx="13" ry="6" fill="#5fb85a" transform="rotate(-20 43 11)"/></svg>',L1='<svg viewBox="0 0 24 24"><path fill="#ff5c93" d="M12 21C3 14 1 10 3 6c2-4 7-4 9 0 2-4 7-4 9 0 2 4 0 8-9 15z"/></svg>',ma={pig:"Cerdito Uwu",lion:"Don Melena"},mn=i=>i==="pig"?"lion":"pig",Gm={nada:"Nada",santa:"Navidad",corona:"Corona",cuerno:"Unicornio",chistera:"Chistera",lazo:"Lazo",gafas:"Gafas",durazno:"Durazno",halo:"Halo"},Vm="culos-de-culos-v1",ue={p:{},best:{},endless:0,name:"",hat:{pig:"nada",lion:"nada"},all:!1,set:{}};try{ue={...ue,...JSON.parse(localStorage.getItem(Vm)||"{}")}}catch{}var ga=()=>{try{localStorage.setItem(Vm,JSON.stringify(ue))}catch{}},Tn=new vh(kf),Ff={preset:Tn.guess(),dynres:!0,fps:0,fov:62,showFps:!1,shake:1,sens:1,invX:!1,invY:!1,pointer:"auto",tsize:1,autoCam:!0,sfx:.8,mus:.45,hints:!0,diff:1,keys:{...Dh}},qt={...Ff,...Fo[ue.set.preset||Ff.preset],...ue.set,keys:{...Dh,...ue.set.keys||{}}},Oh=()=>{ue.set={...qt},ga()},$o=()=>Object.values(ue.p).reduce((i,t)=>i+(t&1)+(t>>1&1)+(t>>2&1),0),zf=()=>{let i=0;for(let t of oa)ue.p[t.id]!==void 0&&(i=Math.max(i,t.id+1));return Math.max(i,gn?.max||0)},Fm,On=(i,t=2600)=>{let e=Me("#toast");e.textContent=i,e.classList.add("on"),clearTimeout(Fm),Fm=setTimeout(()=>e.classList.remove("on"),t)},Ee="menu",V=null,Yt=null,gn=null,Zt="pig",je="";var ii=[0,1].map(()=>new bn(qt.fov,1,.1,900)),jt=new Lh(kf,()=>qt,{split:()=>Ee==="split",touchpad:()=>On("Touchpad detectado: desliza con dos dedos para girar la c\xE1mara"),unlock:()=>{V&&!je&&Ee!=="split"&&jo()},key:Of,free:()=>!je&&!!V,tap:D1,touch:()=>Hf()}),kh=()=>{try{sessionStorage.setItem("cdc-room",JSON.stringify({code:Yt.code,host:Yt.isHost,role:Zt}))}catch{}};function Hf(){document.body.classList.toggle("touch",jt.touch),document.body.style.setProperty("--ts",qt.tsize),V?(Vf(),V.seg=-1):je==="menu"&&setTimeout(()=>{je==="menu"&&$i()},500)}function D1(i){i==="pause"?jo():i==="hint"?Wf(V.w.mlist[V.seg]?.hint,9):i==="swap"?Of(qt.keys.swap):i==="emo"?Me("#emo")?.classList.toggle("open"):/^e\d$/.test(i)&&(Of("Digit"+i[1]),Me("#emo")?.classList.remove("open"))}var xn=()=>Ee==="online",Yo=()=>!!Yt?.isHost;Tn.apply(qt);addEventListener("resize",()=>Tn.resize());addEventListener("pointerdown",()=>{Ih(),qo(qt.sfx,qt.mus)},{capture:!0});addEventListener("keydown",()=>Ih(),{once:!0});for(let i of["touchend","click"])addEventListener(i,()=>{Ih(),qo(qt.sfx,qt.mus)},{capture:!0,passive:!0});document.addEventListener("click",i=>{i.target.closest("button")&&mi("ui")});var Wm=!1,zm=0;function Zo(i){Wm=!0;let t=vm(i.id,i.seed);Me("#load i").textContent=t.boss?"El jefe se est\xE1 sentando\u2026":["Puliendo duraznos\u2026","Peinando al le\xF3n\u2026","Ensayando el uwu\u2026","Inflando culos\u2026"][Math.random()*4|0],Me("#load").classList.remove("off"),$1(),tr.innerHTML=pa.innerHTML="",pa._v="",V?.v.dispose(),V=null,requestAnimationFrame(()=>setTimeout(()=>{try{let e=new Co(bf(i.id,i.seed),{speed:i.diff||1,solo:Ee==="solo"});i.T&&(e.T=i.T,e.ht=i.T*e.hs);for(let[r,a]of i.st||[])e.st.set(r,a);let n=Ee==="online"?{[Zt]:ue.hat[Zt],[mn(Zt)]:gn?.hat||"nada"}:ue.hat,s=new fa(e,Tn,n);if(V={w:e,v:s,d:i,acc:0,run:i.run,time:0,seg:-1,done:!1,cy:[],hintT:0,netT:0,mapT:0,control:Ee==="solo"?"pig":Zt,bubs:[],ready:performance.now()},i.T)for(let r of e.pl)r.cp=0,e.respawn(r);xn()&&(V.remote=new zh(e.players[mn(Zt)]),e.players[mn(Zt)].offline=!Yt.up);for(let r of e.pl)V.cy.push({x:r.x,y:r.y+1,z:r.z});jt.yaw=e.players[V.control].yaw,jt.pitch=.42,V.yaws=[e.cps[0].yaw,e.cps[0].yaw],jt.active=!0,jt.keys.clear(),jt.clear(),Ph(t.boss?"jefe":Ys[t.world].id),Vf(),Tn.r.compile(s.s,ii[0]),jt.touch&&innerHeight>innerWidth&&!Zo.v&&(Zo.v=1,On("Gira el m\xF3vil: en horizontal se ve mucho mejor",4e3)),Zm(t.name,t.id>=1e3?"":t.boss?Ys[t.world].name:`${Ys[t.world].name} \xB7 ${t.id%8+1} de 8`)}catch(e){console.error(e),On("No se pudo cargar el nivel: "+e.message,6e3),$i()}requestAnimationFrame(()=>Me("#load").classList.add("off"))},30))}var ys=(i,t)=>{let e={id:i,seed:t,run:Math.random()*1e9|0,diff:qt.diff};if(xn()){if(!Yt.up)return On("Tu compi no est\xE1 conectado");if(!Yo()){Yt.send({t:"req",id:i,seed:t}),On("Avisando a tu compi\u2026");return}Yt.send({t:"start",role:Zt,...e})}Zo(e)},Gh=()=>{V?.v.dispose(),V=null,tr.innerHTML=pa.innerHTML="",jt.active=!1,document.exitPointerLock?.()};function Xm(){xn()?(Yt.up&&Yt.send({t:"lobby"}),Gh(),Ko(),xi()):(Gh(),Ko(),Wh())}function N1(){let i={};if(je)return i;let t=V.w;return Ee==="split"?(i[Zt]=jt.read(Nh,V.yaws[0],!0),i[mn(Zt)]=jt.read(Pf,V.yaws[1],!1)):i[V.control]=jt.read(qt.keys,jt.yaw,!0),i}function qm(i,t){let e=V.w;if(!xn()&&je&&je!=="result")return;V.acc=Math.min(V.acc+i*(V.rate||1),t?1.2:.2);let n=t?{}:N1(),s=0;for(;V.acc>=Jr;){if(e.step(n),V.remote&&V.remote.apply(e,Yt.rtc?.09:.24),V.acc-=Jr,s++===0){for(let r in n)n[r]={...n[r],jump:!1,a1:!1,a2:!1,act:!1};jt.clear()}e.won||(V.time+=Jr)}for(let r of e.fx)$m(r);e.fx.length=0,xn()&&U1(i),e.out.length=0,e.won&&!V.done&&(V.done=!0,Y1())}var Ym=(i,t,e)=>{let n=V.cy[Ee==="split"?0:V.w.pl.findIndex(s=>s.role===V.control)];return Math.hypot(i-n.x,e-n.z)<26};function $m(i){if(V.v.onFx(i),i.t==="set"){let t=i.k;if(/^h\d/.test(t))mi("heart");else if(/^cp/.test(t)){let e=+t.match(/\d+/)[0];V.w.cpActive(e)?(mi("cp"),e<V.w.cps.length-1&&On("\xA1Punto de control!",1200)):mi("half")}else/\.(g|b|d\d|t)$/.test(t)||/\.f$/.test(t)?mi("latch"):t==="win"&&mi("win");return}i.t==="land"&&i.v>-12||(Ym(i.x,i.y,i.z)&&mi(i.t),i.t==="spawn"&&i.p?.local&&Ee!=="split"&&i.p.role===V.control&&(jt.yaw=i.p.yaw),i.t==="die"&&i.p?.role===V.control&&(V.v.shake=.5))}function U1(i){let t=V.w;if(Yt.up){if(t.out.length&&Yt.send({t:"b",run:V.run,m:t.out.splice(0)}),V.netT+=i,V.netT>(Yt.rtc?.033:.09)){V.netT=0;let e=Um(t,t.players[Zt]);e.run=V.run;let n=t.players[Zt];Yt.send(e,!1)}V.mapT+=i,V.mapT>1.5&&(V.mapT=0,Yt.send({t:"m",run:V.run,e:[...t.st]}))}}function F1(i){switch(i.t){case"hello":gn={name:i.name,hat:i.hat,max:i.max},Yo()||(Zt=mn(i.role),kh()),V&&!i.ig&&Yt.send({t:"start",role:Zt,...V.d,T:V.w.T,st:[...V.w.st]}),je==="lobby"&&xi(),On(`${gn.name||"Tu compi"} est\xE1 aqu\xED`);break;case"role":Zt=mn(i.role),kh(),je==="lobby"&&xi();break;case"hat":gn&&(gn.hat=i.hat),V&&ko(V.v.chars[mn(Zt)],i.hat),je==="lobby"&&xi();break;case"req":Yo()&&ys(i.id,i.seed);break;case"start":{if(V&&V.run===i.run)break;let{t,role:e,...n}=i;e&&(Zt=mn(e),kh()),Zo(n);break}case"lobby":V&&(Gh(),Ko(),On("Tu compi volvi\xF3 a la sala"),xi());break;case"emote":V&&Jm(mn(Zt),i.e);break;case"s":if(!V&&!Wm&&performance.now()-zm>2500&&(zm=performance.now(),Vh()),!V||i.run!==V.run){if(V&&Yo()){let t=performance.now();t-(V.fixT||0)>4e3&&t-V.ready>5e3&&(V.fixT=t,Yt.send({t:"start",role:Zt,...V.d,T:V.w.T,st:[...V.w.st]}))}break}if(V.remote.push(i),!Yo()){let t=i.T+Yt.rtt/2-V.w.T;Math.abs(t)>.4?(V.w.T+=t,V.w.ht=V.w.T*V.w.hs,V.rate=1):V.rate=1+Ve(t*.6,-.04,.04)}break;case"b":if(!V||i.run!==V.run)break;for(let t of i.m)if(t.t==="k")V.w.merge(t.k,t.v);else if(t.t==="toss")V.w.launch(V.w.players[Zt],t);else if(t.t==="fx"){let e=V.w.players[t.r];if(["roar","uwu","toss"].includes(t.f)&&(e.anim=t.f,e.animT=0),(t.f==="jump"||t.f==="boing")&&(e.sq=.3),t.f==="land"&&(e.sq=-.3),t.f==="boing"){let n=V.w.players[Zt];Math.hypot(n.x-e.x,n.z-e.z)<1.3&&(n.sq=-.4)}$m({t:t.f,p:e,x:t.x,y:t.y,z:t.z,v:-20})}break;case"m":if(V&&i.run===V.run)for(let[t,e]of i.e)V.w.merge(t,e);break}}var Vh=()=>Yt.send({t:"hello",name:ue.name,role:Zt,hat:ue.hat[Zt],max:ue.all?40:z1(),ig:!!V}),z1=()=>{let i=gn;gn=null;let t=zf();return gn=i,t};function Gf(i,t){Yt?.close(),gn=null,Ee="online",Yt=new Fh(i,t,{msg:F1,up:()=>{Vh(),V&&(V.w.players[mn(Zt)].offline=!1,On("\xA1Reconectados!"))},again:Vh,down:()=>{if(V){let e=V.w.players[mn(Zt)];e.offline=!0,e.dead=!0,On("Tu compi se desconect\xF3. Esperando a que vuelva\u2026",5e3)}je==="lobby"&&xi()},status:()=>{je==="lobby"&&t0()},full:()=>{Yt.close(),Yt=null,On("Esa sala ya est\xE1 llena",5e3),$i()}});try{sessionStorage.setItem("cdc-room",JSON.stringify({code:i,host:t,role:Zt}))}catch{}history.replaceState(null,"","?sala="+i),xi()}function O1(){Yt?.close(),Yt=null,gn=null,sessionStorage.removeItem("cdc-room"),history.replaceState(null,"",location.pathname)}function Vf(){let i=V.w,t=Ee==="split",e=jt.touch&&!t,n=t?Nh:qt.keys,s=(r,a,o,l)=>{if(e)return k1(r);let c=gs,h=r==="pig";return`<div class="abs ${o} ${r}" data-r="${r}">${[["jump",h?"Doble salto":"Salto",c(a.jump)],["a1",h?"Culazo":"Rugido",l?"Clic":c(a.a1)],["a2",h?"Uwu":"Zarpazo",l?"Clic der.":c(a.a2)],["act","Lanzar",c(a.act)]].map(([u,f,d])=>`<div class="ab" data-a="${u}"><kbd>${d}</kbd>${f}<i></i></div>`).join("")}</div>`};tr.className=(t?"split":"")+(i.boss?" boss":""),tr.innerHTML=`<div class="top"><div class="tl"><div class="chip">${L1}<span class="d" id="hh"></span></div><div class="chip"><span class="d" id="ht"></span></div></div><div class="tl"><div class="chip" id="hn"></div>${e?H1():""}</div></div>${e?'<div id="js"><i></i></div>':""}${i.boss?`<div class="bossb"><div class="d">${i.boss.name}</div><div class="hp">${"<b></b>".repeat(i.boss.hp)}</div></div>`:""}<div class="hint" id="hi"></div><div id="ar"></div>${t?s(Zt,Nh,"l",!1)+s(mn(Zt),Pf,"r",!1):'<div id="abw"></div>'}`,t||(V.abF=()=>{Me("#abw").innerHTML=s(V.control,n,"",!0)},V.abF())}var B1={jump:'<path d="M12 20V5m-7 7 7-7 7 7"/>',a1pig:'<path d="M12 3v11m-5-5 5 5 5-5M4 20h16"/>',a1lion:'<path d="M4 9v6h4l5 4V5L8 9zm13 0c1.5 2 1.5 4 0 6m3-9c3 4 3 8 0 12"/>',a2pig:'<path d="M12 20C4 14 2 11 4 7c2-3 6-3 8 1 2-4 6-4 8-1 2 4 0 7-8 13z"/>',a2lion:'<path d="M7 3 5 20M13 3l-2 17M19 3l-2 17"/>',act:'<path d="M4 19C6 9 12 6 20 7m-5-4 5 4-4 5"/>'},k1=i=>{let t=i==="pig",e=(n,s,r)=>`<button class="tb ab" data-a="${n}" data-tb="${n}" aria-label="${s}"><svg viewBox="0 0 24 24">${B1[r||n]}</svg><span>${s}</span><i></i></button>`;return`<div class="abs pad ${i}" data-r="${i}">${e("jump",t?"Doble salto":"Saltar")+e("a1",t?"Culazo":"Rugido","a1"+i)+e("a2",t?"Uwu":"Zarpazo","a2"+i)+e("act","Lanzar")}</div>`},H1=()=>{let i=(t,e,n)=>`<button class="tt" data-tb="${t}" data-up="1" aria-label="${e}">${n}</button>`;return(Ee==="solo"?i("swap","Cambiar de personaje","Cambiar"):"")+i("hint","Ver la pista","?")+i("emo","Gestos","&#9829;&#65038;")+i("pause","Pausa","II")+`<div id="emo">${["uwu","Hola","Baile","Culito"].map((t,e)=>i("e"+(e+1),t,t)).join("")}</div>`},Hh=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,Df=(i,t)=>{i&&i._v!==t&&(i._v=t,i.innerHTML=t)};function Zm(i,t){let e=document.createElement("div");e.className="big",e.innerHTML=Li(i)+(t?`<small>${Li(t)}</small>`:""),tr.append(e),setTimeout(()=>e.remove(),2600)}var G1=i=>{let t=0,e=V.w;for(let n=0;n<e.cps.length;n++)e.cpActive(n)&&(t=n);return Math.min(Math.max(t,i.cp),e.mlist.length-1)};function V1(i){let t=Me("#js");if(t){let c=jt.stick;t.classList.toggle("on",!!c),t.style.transform=c?`translate(${c.x}px,${c.y}px)`:"",t.firstChild.style.transform=c?`translate(${c.dx}px,${c.dy}px)`:""}let e=V.w,n=e.players[V.control];Df(Me("#hh"),`${e.hearts.filter(c=>e.has(c.key)).length}/${e.hearts.length}`),Df(Me("#ht"),Hh(V.time));let s=0;for(let c=0;c<e.cps.length;c++)e.cpActive(c)&&(s=c);let r=`Reto ${Math.min(s+1,e.mlist.length)}/${e.mlist.length}`;Df(Me("#hn"),xn()?`<i class="dot ${Yt.up?Yt.rtc?"ok":"md":""}"></i>${Li(gn?.name||"Compi")} ${Yt.up?Math.round(Yt.rtt*1e3)+" ms":"desconectado"} \xB7 ${r}`:r);let a=G1(n);a!==V.seg&&(V.seg=a,qt.hints&&Wf(e.mlist[a]?.hint,9)),V.hintT-=i,Me("#hi")?.classList.toggle("on",V.hintT>0&&!je&&!Me("#emo.open"));for(let c of tr.querySelectorAll(".abs")){let h=e.players[c.dataset.r];for(let u of c.children){let f=u.dataset.a,d=f==="a1"?h.a1Cd/.7:f==="a2"?h.role==="pig"?h.a2Cd/.7:h.dashCd/.65:f==="act"?h.eCd/.5:0;if(u.lastChild.style.transform=`scaleX(${1-Ve(d,0,1)})`,f==="act"){let p=e.other(h);u.classList.toggle("hot",!p.dead&&Math.hypot(p.x-h.x,p.z-h.z)<2.6&&Math.abs(p.y-h.y)<1.8)}}}if(e.boss&&tr.querySelectorAll(".hp b").forEach((c,h)=>c.classList.toggle("x",h>=e.boss.hp-e.boss.phase)),Ee!=="split"){let c=e.other(n),h=new L(c.rx??c.x,(c.ry??c.y)+c.h+.55,c.rz??c.z),u=innerWidth,f=innerHeight,d=h.clone().applyMatrix4(ii[0].matrixWorldInverse),p=d.z>0;h.project(ii[0]);let x=(h.x+1)/2*u,m=(1-h.y)/2*f,g=p||x<20||x>u-20||m<20||m>f-20,v="";if(g&&!c.offline){let M=Math.atan2(d.x,d.y*.5-1e-4-0);p&&(M=Math.atan2(d.x,-Math.abs(d.z)*.4));let _=u/2+Math.sin(M)*(u/2-60),E=Math.min(f/2-Math.cos(M)*(f/2-110),jt.touch?f*.42:f);v=`<div class="arrow ${c.role}" style="left:${_}px;top:${E}px;--a:${M}rad">${Math.round(Math.hypot(c.x-n.x,c.z-n.z))}</div>`}else!c.offline&&!c.dead&&(v=`<div class="tag" style="left:${x}px;top:${m}px">${Li(xn()?gn?.name||ma[c.role]:Ee==="solo"&&!jt.touch?gs(qt.keys.swap)+": cambiar":ma[c.role])}</div>`);Me("#ar").innerHTML=v}let o="",l=performance.now();V.bubs=V.bubs.filter(c=>c.t>l);for(let c of V.bubs){let h=e.players[c.r],u=Ee==="split"?c.r===Zt?0:1:0,f=new L(h.rx,h.ry+h.h+1,h.rz).project(ii[u]);f.z<1&&(o+=`<div class="bubble" style="left:${Ee==="split"?((f.x+1)/4+u*.5)*innerWidth:(f.x+1)/2*innerWidth}px;top:${(1-f.y)/2*innerHeight}px">${c.s}</div>`)}pa._v!==o&&(pa._v=o,pa.innerHTML=o)}var Wf=(i,t)=>{!i||!V||(Me("#hi").textContent=i,V.hintT=t)},Om={1:["uwu","uwu"],2:["hola","\xA1Holi!"],3:["baile","\u266A \u266B \u266A"],4:["culo","\xA1Culito!"]};function Jm(i,t){let e=V.w.players[i];e.anim=Om[t][0],e.animT=0,V.bubs=V.bubs.filter(n=>n.r!==i),V.bubs.push({r:i,s:Om[t][1],t:performance.now()+2200}),t===1&&mi("uwu")}function Of(i){if(!(!V||je)){if(/^Digit[1-4]$/.test(i)){let t=+i[5];Jm(V.control,t),xn()&&Yt.send({t:"emote",e:t})}i===qt.keys.hint&&Wf(V.w.mlist[V.seg]?.hint,9),Ee==="solo"&&i===qt.keys.swap&&V.abF&&(V.control=mn(V.control),V.abF(),mi("ui"),V.seg=-1)}}addEventListener("keydown",i=>{i.code!=="Escape"||!V||jt.capture||(je?je==="pause"&&Xh():jo())});var W1=new L;function Bm(i,t,e,n){let s=ii[i],r=V.cy[i],a=V.w,o=1-Math.exp(-14*e),l=1-Math.exp(-(t.grounded?9:5)*e),c=t.rx,h=t.ry+t.h*.75,u=t.rz;Math.hypot(c-r.x,u-r.z)>14&&(r.x=c,r.y=h,r.z=u),r.x+=(c-r.x)*o,r.y+=(h-r.y)*l,r.z+=(u-r.z)*o;let f=Math.cos(jt.pitch),d=-Math.sin(n)*f,p=Math.sin(jt.pitch),x=-Math.cos(n)*f,m=jt.dist*(a.boss&&t.z!==void 0&&Math.hypot(t.x-a.boss.cx,t.z-a.boss.cz)<a.boss.R+3?1.45:1),g=m;for(let E of a.solids){if(!E.on||E.hidden||E.boss||E.hy<.9&&E.y<r.y||E.mat==="glass")continue;let w=0,y=m;for(let[S,D,R,U]of[[r.x,d,E.x,E.hx],[r.y,p,E.y,E.hy],[r.z,x,E.z,E.hz]]){if(Math.abs(D)<1e-5){if(Math.abs(S-R)>U+.25){y=-1;break}continue}let C=(R-U-.25-S)/D,I=(R+U+.25-S)/D;C>I&&([C,I]=[I,C]),w=Math.max(w,C),y=Math.min(y,I)}w<y&&w>.6&&w<g&&(g=w)}r.d=r.d===void 0||g<r.d?g:r.d+(g-r.d)*(1-Math.exp(-4*e)),m=Math.max(1.6,r.d),s.position.set(r.x+d*m,r.y+p*m+.35,r.z+x*m);let v=V.v.shake*qt.shake*.35;v>.005&&s.position.add(W1.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(v)),s.lookAt(r.x,r.y+.55,r.z);let M=Ee==="split"&&innerWidth>innerHeight?innerWidth/2/innerHeight:Ee==="split"?innerWidth/(innerHeight/2):innerWidth/innerHeight,_=Math.min(92,Math.max(qt.fov,2*Math.atan(Math.tan(.44)/M)*57.296));(s.aspect!==M||s.fov!==_)&&(s.aspect=M,s.fov=_,s.updateProjectionMatrix()),s.layers.set(0),s.layers.enable(t.role==="pig"?1:2),s.updateMatrixWorld()}function km(i,t,e,n){let s=Math.hypot(i.vx,i.vz);if(i.dead||s<1.5||!n&&(!qt.autoCam||document.pointerLockElement===kf||performance.now()/1e3-jt.lastLook<1.6))return t;let r=Math.atan2(i.vx,i.vz)-t;return r=Math.atan2(Math.sin(r),Math.cos(r)),Math.abs(r)>2.5?t:t+r*(1-Math.exp(-1.7*e*Math.min(1,s/6)))}var Jo=performance.now();var Nf=0,Bh=0,Hm=0,Xe=null;function Km(i){requestAnimationFrame(Km);let t=(i-Jo)/1e3;if(!(qt.fps&&t<1/qt.fps-.0015)){if(Jo=i,t=Math.min(t,.25),Nf++,Bh+=t,Bh>.5&&(Hm=Math.round(Nf/Bh),Nf=Bh=0,Me("#fps").textContent=qt.showFps?`${Hm} FPS \xB7 ${Tn.r.info.render.calls} dibujos
${Tn.r.info.render.triangles/1e3|0}k tri\xE1ngulos \xB7 escala ${Math.round(Tn.dyn*100)} %`:""),Tn.tick(t),V){if(!je){let n=qt.keys,s=a=>jt.keys.has(a),r=t*2.4;if(Ee!=="split"){let a=(s(n.camL)?1:0)-(s(n.camR)?1:0),o=(s(n.camU)?1:0)-(s(n.camD)?1:0);(a||o)&&(jt.yaw+=a*r,jt.pitch=Ve(jt.pitch-o*r*.6,-.25,1.3),jt.lastLook=i/1e3)}}if(qm(t),!V)return;let e=V.w;if(V.v.update(t,V.acc/Jr),Ee==="split"){[Zt,mn(Zt)].forEach((s,r)=>{V.yaws[r]=km(e.players[s],V.yaws[r],t,!0),Bm(r,e.players[s],t,V.yaws[r])});let n=e.players[Zt];V.v.aim((e.pl[0].rx+e.pl[1].rx)/2,n.ry,(e.pl[0].rz+e.pl[1].rz)/2,ii[0]),Tn.render(V.v.s,ii)}else{let n=e.players[V.control];jt.yaw=km(n,jt.yaw,t),Bm(0,n,t,jt.yaw),V.v.aim(n.rx,n.ry,n.rz,ii[0]),Tn.render(V.v.s,[ii[0]])}for(let n of V.v.fxs)(n.far||Ym(n.x,n.y,n.z))&&mi(n.n);V.v.fxs.length=0,V1(t)}else if(Xe){let e=Xe.t+=t;Xe.w.T+=t,Xe.w.ht=Xe.w.T,Xe.w.updateSolids(t),Xe.w.pl.forEach((o,l)=>{o.animT+=t,Math.random()<t*.12&&(o.anim=["uwu","baile","hola"][Math.random()*3|0],o.animT=0)}),Xe.v.update(t,1),Xe.bs.forEach((o,l)=>{o.b.scale.y=1+Math.sin(e*2.4+l)*.025,o.head&&(o.head.rotation.z=Math.sin(e*1.3+l*2)*.06)});let n=ii[0],s=Math.sin(e*.12)*.1,r=innerWidth>innerHeight*1.15;n.fov=r?48:62,n.aspect=innerWidth/innerHeight,n.layers.set(0);let a=Xe.o;n.position.set(a.x+Math.sin(s)*9.5+0,a.y+2.6,a.z+Math.cos(s)*9.5),n.lookAt(a.x,a.y+1.9,a.z),r?n.setViewOffset(innerWidth,innerHeight,-innerWidth*.17,0,innerWidth,innerHeight):n.clearViewOffset(),n.updateProjectionMatrix(),Xe.v.aim(a.x,a.y,a.z,n),Tn.render(Xe.v.s,[n]),Xe.v.fxs.length=0}}}setInterval(()=>{if(document.hidden&&V&&xn()){let i=performance.now(),t=Math.min(1.2,(i-Jo)/1e3);Jo=i,qm(t,!0)}},100);function Ko(){if(Xe)return;let i=new Co(X1()),t=new fa(i,Tn,ue.hat),e=i.cps[0];i.pl.forEach((a,o)=>{a.x=a.px=e.x+(o?1:-.75),a.y=a.py=e.y,a.z=a.pz=e.z+1.6,a.yaw=o?.25:-.1,a.inv=0,a.vx=a.vz=0});let n=[["conejo",-4.4,-3.6,.5],["esmoquin",-1.4,-5,.1],["reina",2,-5,-.15],["lobo",5,-3.6,-.5]],s=[],r=()=>{let a=n[s.length];if(!a||Xe?.v!==t)return;let[o,l,c,h]=a,u=Ho(o);u.g.position.set(e.x+l,e.y,e.z+c),u.g.rotation.y=h,u.g.scale.setScalar(o==="conejo"?.68:.72),t.s.add(u.g),s.push(u),setTimeout(r,60)};setTimeout(r,250),Xe={w:i,v:t,bs:s,t:0,o:{x:e.x,y:e.y,z:e.z}},ii[0].clearViewOffset(),Ph("menu")}var X1=()=>({...bf(0),solids:[{bx:0,by:-1,bz:1,hx:8.5,hy:1,hz:7,mat:"floor",seg:0,rotv:(t,e)=>[t,e]}],hearts:[],nodes:[],buttons:[],hazards:[],enemies:[],fans:[],latches:[],cps:[{x:0,y:0,z:0,sx:1,sz:0,yaw:0,arena:1}],segs:[{x:0,y:0,z:0}],mods:{}}),q1=i=>(i.boss?150:0)+i.mlist.reduce((t,e)=>t+(e.name==="jefe"?0:14+e.len*1.05),10);function Y1(){let i=V.w,t=i.level,e=i.hearts.filter(u=>i.has(u.key)).length,n=Math.round(q1(t)/5)*5,s=i.has("skipped"),r=[!s,!s&&e===i.hearts.length,!s&&V.time<=n],a=r.reduce((u,f,d)=>u|(f?1<<d:0),0),o=t.id;for(let u of i.pl)u.anim="baile",u.animT=0;V.v.onFx({t:"win"}),Zm(t.boss?"\xA1Jefe culeado!":"\xA1Nivel superado!");let l=$o();o<1e3?(ue.p[o]=(ue.p[o]||0)|a,s||(ue.best[o]=Math.min(ue.best[o]||1e9,V.time))):ue.endless=Math.max(ue.endless,t.stage),ga();let c=Af.filter((u,f)=>Js[f]>l&&Js[f]<=$o()),h=V.run;setTimeout(()=>{if(!V||V.run!==h)return;document.exitPointerLock?.();let u=o===oa.length-1,f=o>=1e3?o+1:u?null:o+1;vs("result",`<div class="panel sm"><div class="head"><h2>${u?"\xA1El uwu vuelve al mundo!":Li(t.name)}</h2></div>${u?"<p>El Gran Durazno ha devuelto todos los uwus. Gracias por jugar en pareja: ahora a por los 120 duraznos.</p>":""}<div class="res">${[["Llegar juntos",s?"saltaste un reto":Hh(V.time)],["Todos los corazones",`${e}/${i.hearts.length}`],["Contrarreloj",`${Hh(V.time)} de ${Hh(n)}`]].map(([d,p],x)=>`<div class="${r[x]?"":"no"}">${Uf}${d}<span>${p}</span></div>`).join("")}</div><p class="note">Ca\xEDdas: ${ma.pig} ${i.players.pig.falls}, ${ma.lion} ${i.players.lion.falls}.${c.length?` <b>Sombrero nuevo: ${c.map(d=>Gm[d]).join(", ")}.</b>`:""}</p><div class="row">${f!==null?'<button class="btn p" id="nx">Siguiente</button>':""}<button class="btn" id="rp">Repetir</button><button class="btn" id="mp">${xn()?"Sala":"Mapa"}</button></div></div>`,!0),Se("#nx",()=>ys(f,t.endless)),Se("#rp",()=>ys(o,t.endless)),Se("#mp",Xm)},2600)}var Se=(i,t,e="click")=>{let n=Me(i,sn);n&&n.addEventListener(e,t)};function vs(i,t,e){je=i,sn.innerHTML=(e?'<div class="dim"></div>':"")+t,jt.keys.clear(),jt.release()}function $1(){je="",sn.innerHTML="",Xe&&(Xe.v.dispose(),Xe=null,ii[0].clearViewOffset())}function $i(){Gh(),Ee="menu",vs("menu",`<div class="menu"><h1 class="logo">Culos <br>de <span>Culos</span></h1><p class="sub">La odisea uwu de un cerdito y su le\xF3n</p><button class="btn p" id="h">Crear sala online<small>Te doy un enlace para tu compi</small></button><button class="btn g" id="j">Unirme con c\xF3digo</button>${jt.touch?"":'<button class="btn" id="s">Dos en este PC<small>Pantalla dividida, un teclado</small></button>'}<button class="btn" id="o">Practicar solo<small>Controlas a los dos por turnos</small></button><div class="row"><button class="btn s" id="hw">C\xF3mo se juega</button><button class="btn s" id="st">Ajustes</button></div></div>`),setTimeout(()=>{V||Ko()},0),Se("#h",()=>Gf(Nm(),!0)),Se("#j",Z1),Se("#s",()=>{Ee="split",Wh()}),Se("#o",()=>{Ee="solo",Zt="pig",Wh()}),Se("#hw",e0),Se("#st",()=>Qs($i))}function Z1(){vs("join",`<div class="panel sm"><div class="head"><h2>Unirme a una sala</h2><button class="btn s" id="b">Volver</button></div><label class="f"><span>Tu nombre</span><input type="text" id="n" maxlength="14" value="${Li(ue.name)}"></label><label class="f"><span>C\xF3digo de sala</span><input type="text" id="c" maxlength="6" autocomplete="off" style="text-transform:uppercase;letter-spacing:.2em"></label><p></p><button class="btn p" id="g" style="width:100%">Entrar</button></div>`,!0),Se("#b",$i);let i=()=>{let t=Me("#c",sn).value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(ue.name=Me("#n",sn).value.trim(),ga(),t.length!==6)return On("El c\xF3digo tiene 6 letras o n\xFAmeros");Gf(t,!1)};Se("#g",i),Me("#c",sn).addEventListener("keydown",t=>t.key==="Enter"&&i()),Me("#c",sn).focus()}var jm=i=>`<div class="hats">${Af.map((t,e)=>`<button data-h="${t}" data-r="${i}" class="${ue.hat[i]===t?"on":""}" ${$o()<Js[e]?`disabled title="${Js[e]} duraznos"`:""}>${Gm[t]}${$o()<Js[e]?` (${Js[e]})`:""}</button>`).join("")}</div>`,Qm=i=>sn.querySelectorAll("[data-h]").forEach(t=>t.addEventListener("click",()=>{ue.hat[t.dataset.r]=t.dataset.h,ga(),Xe&&ko(Xe.v.chars[t.dataset.r],t.dataset.h),xn()&&Yt.up&&Yt.send({t:"hat",hat:ue.hat[Zt]}),i()}));function xi(){Ee="online";let i=location.origin+location.pathname+"?sala="+Yt.code;vs("lobby",`<div class="panel"><div class="head"><h2>Sala</h2><button class="btn s" id="st">Ajustes</button><button class="btn s" id="b">Salir</button></div><div class="row"><div class="code">${Yt.code}</div><button class="btn g" id="cp" style="flex:0 1 auto">Copiar enlace</button><div style="flex:1;min-width:180px"><label class="note" for="n">Tu nombre</label><input type="text" id="n" maxlength="14" placeholder="Escribe tu nombre" value="${Li(ue.name)}"></div></div><p class="note" id="ls"></p><div class="who">${["pig","lion"].map(t=>{let e=t===Zt;return`<div class="slot ${t} ${!e&&!gn?"off":""}"><div class="d">${ma[t]}</div><div>${e?`<b>${Li(ue.name||"T\xFA")}</b> (t\xFA)`:gn?`<b>${Li(gn.name||"Tu compi")}</b>`:"Esperando a tu compi\u2026"}</div><div class="note">${t==="pig"?"Doble salto, culazo y uwu":"Rugido, zarpazo y superlanzamiento"}</div>${e?jm(t):""}</div>`}).join('<button class="btn s" id="sw" style="align-self:center">Cambiar</button>')}</div><button class="btn p" id="g" style="width:100%" ${Yt.up?"":"disabled"}>Elegir nivel</button></div>`,!0),Se("#b",()=>{O1(),Zt="pig",$i()}),Se("#st",()=>Qs(xi)),Se("#cp",async()=>{try{await navigator.clipboard.writeText(i),On("Enlace copiado. \xA1P\xE1saselo a tu compi!")}catch{prompt("Copia este enlace:",i)}}),Se("#sw",()=>{Zt=mn(Zt),kh(),Yt.up&&Yt.send({t:"role",role:Zt}),xi()}),Se("#g",Wh),Se("#n",t=>{ue.name=t.target.value.trim(),ga(),Yt.up&&Vh()},"change"),Qm(xi),t0()}function t0(){let i=Me("#ls",sn);if(!i||!Yt)return;i.innerHTML=Yt.up?`<i class="dot ${Yt.rtc?"ok":"md"}" style="display:inline-block"></i> Conectados ${Yt.rtc?"directamente":"por servidor puente"} \xB7 ${Math.round(Yt.rtt*1e3)} ms`:Yt.relay?"P\xE1sale el enlace o el c\xF3digo a tu compi. Esta p\xE1gina lo detecta sola.":"Conectando con el servidor de salas\u2026";let t=Me("#g",sn);t&&(t.disabled=!Yt.up)}var xs=0;function Wh(i){if(typeof i=="number")xs=i;else{let e=Math.min(39,zf());xs=Math.floor(e/8)}t();function t(){let e=ue.all?99:zf();vs("levels",`<div class="panel"><div class="head"><h2>${Ys[xs].name}</h2><span class="chip">${Uf}<span class="d">${$o()}/120</span></span><button class="btn s" id="b">Volver</button></div><div class="tabs">${Ys.map((n,s)=>`<button data-w="${s}" class="${s===xs?"on":""}">${s+1}. ${n.name}</button>`).join("")}</div><p class="note">${Ys[xs].desc}.</p><div class="lv">${oa.slice(xs*8,xs*8+8).map(n=>{let s=ue.p[n.id]||0;return`<button data-l="${n.id}" class="${n.boss?"boss":""}" ${n.id>e?"disabled":""}><span class="n">${n.id+1}</span><span class="t">${Li(n.name)}</span><span class="pe">${[1,2,4].map(r=>Uf.replace("<svg",`<svg class="${s&r?"":"off"}"`)).join("")}</span></button>`}).join("")}</div><p></p><div class="row"><button class="btn g" id="en">Reto infinito<small>Retos al azar cada vez m\xE1s duros${ue.endless?` \xB7 r\xE9cord: etapa ${ue.endless}`:""}</small></button><button class="btn" id="dy">Reto del d\xEDa<small>El mismo para todo el mundo</small></button></div>${xn()?"":`<div class="who">${["pig","lion"].map((n,s)=>`<div class="slot ${n}"><div class="d">${ma[n]}</div><div class="note">${Ee==="split"?n===Zt?"WASD, Espacio, F, G, E":"Flechas, Intro, coma, punto, guion":jt.touch?"Cambia con el bot\xF3n de arriba":"Cambia con "+gs(qt.keys.swap)}</div>${jm(n)}</div>`).join(Ee==="split"?'<button class="btn s" id="sw" style="align-self:center">Cambiar teclas</button>':"<span></span>")}</div>`}</div>`,!0),sn.querySelectorAll("[data-w]").forEach(n=>n.addEventListener("click",()=>{xs=+n.dataset.w,t()})),sn.querySelectorAll("[data-l]").forEach(n=>n.addEventListener("click",()=>ys(+n.dataset.l))),Se("#b",()=>xn()?xi():$i()),Se("#en",()=>ys(1001,Math.random()*1e6|0)),Se("#dy",()=>{let n=new Date;ys(1004,n.getFullYear()*372+n.getMonth()*31+n.getDate())}),Se("#sw",()=>{Zt=mn(Zt),t()}),Qm(t)}}function e0(){let i=jt.touch,t=(e,n="")=>i?"":` (${gs(qt.keys[e])}${n})`;vs("how",`<div class="panel"><div class="head"><h2>C\xF3mo se juega</h2><button class="btn s" id="b">Volver</button></div><p>Llegad <b>los dos</b> a la meta. Los puntos de control solo se activan cuando los pis\xE1is ambos. Si uno cae, vuelve al \xFAltimo.</p><div class="how"><div class="pig"><h3>Cerdito Uwu</h3><p><b>Culazo</b>${t("a1"," o clic")}: en el aire, cae de culo. Rompe grietas y aprieta dianas.</p><p><b>Uwu</b>${t("a2",", May\xFAs o clic derecho")}: enciende cristales y ablanda Gritones para rebotar en ellos.</p><p><b>Doble salto</b>: ${i?"toca Saltar":gs(qt.keys.jump)} dos veces.</p></div><div class="lion"><h3>Don Melena</h3><p><b>Rugido</b>${t("a1"," o clic")}: levanta runas, enciende antorchas y marea jefes.</p><p><b>Zarpazo</b>${t("a2",", May\xFAs o clic derecho")}: impulso que rompe cajas y cruza huecos.</p><p><b>Superlanzamiento</b>${i?" (Lanzar)":t("act")}: manda al Cerdito lej\xEDsimos.</p></div><div><h3>Juntos</h3><p>Salta sobre tu compi para <b>rebotar</b> el doble de alto.</p><p>${i?"<b>Lanzar</b>":gs(qt.keys.act)} lanza al otro hacia donde miras.</p><p>${i?"Gestos: bot\xF3n \u2665 de arriba.":"Gestos: 1 uwu, 2 saludo, 3 baile, 4 culito."}</p></div><div>${i?"<h3>Pantalla t\xE1ctil</h3><p><b>Moverte</b>: arrastra el pulgar izquierdo.</p><p><b>C\xE1mara</b>: arrastra por la mitad derecha, o deja que siga sola.</p><p>Se juega mejor con el m\xF3vil en horizontal.</p></div>":"<h3>C\xE1mara</h3><p><b>Rat\xF3n</b>: haz clic y mu\xE9velo; rueda para acercar.</p><p><b>Touchpad</b>: dos dedos para girar, toque para atacar, toque con dos dedos para la segunda habilidad.</p><p><b>Teclado</b>: flechas, o deja que siga sola.</p></div>"}</div></div>`,!0),Se("#b",V?jo:$i)}function jo(){!V||je==="result"||(document.exitPointerLock?.(),vs("pause",`<div class="panel sm"><div class="head"><h2>${xn()?"Men\xFA":"Pausa"}</h2></div>${xn()?'<p class="note">En online la partida no se detiene.</p>':""}<div class="opts"><button class="btn p" id="r">Seguir jugando</button><button class="btn" id="sk">Saltar este reto<small>El nivel no dar\xE1 duraznos, pero desbloquea el siguiente</small></button><button class="btn" id="re">Reiniciar nivel</button><button class="btn" id="st">Ajustes</button><button class="btn" id="hw">C\xF3mo se juega</button><button class="btn" id="q">Salir del nivel</button></div></div>`,!0),Se("#r",Xh),Se("#sk",()=>{V.w.skip()||On("Aqu\xED ya no se puede saltar"),Xh()}),Se("#re",()=>ys(V.d.id,V.d.seed)),Se("#st",()=>Qs(jo)),Se("#hw",e0),Se("#q",Xm))}function Xh(){je="",sn.innerHTML="",jt.keys.clear(),jt.clear()}function Qs(i,t="g"){let e=(l,c,h,u,f,d=x=>x,p="")=>`<label class="f"><span>${c}${p?`<small>${p}</small>`:""}</span><span style="display:flex;gap:10px;align-items:center"><input type="range" data-k="${l}" min="${h}" max="${u}" step="${f}" value="${qt[l]}"><b style="min-width:54px;text-align:right">${d(qt[l])}</b></span></label>`,n=(l,c,h="")=>`<label class="f"><span>${c}${h?`<small>${h}</small>`:""}</span><input type="checkbox" data-k="${l}" ${qt[l]?"checked":""}></label>`,s=(l,c,h,u="")=>`<label class="f"><span>${c}${u?`<small>${u}</small>`:""}</span><select data-k="${l}">${h.map(([f,d])=>`<option value="${f}" ${String(qt[l])===String(f)?"selected":""}>${d}</option>`).join("")}</select></label>`,r=l=>Math.round(l*100)+" %",a={g:s("preset","Calidad general",[["bajo","Bajo"],["medio","Medio"],["alto","Alto"],["ultra","Ultra"],["custom","Personalizada"]],"Recomendada para tu equipo: "+Ff.preset)+e("scale","Escala de resoluci\xF3n",.4,1.5,.05,r)+n("dynres","Resoluci\xF3n din\xE1mica","Baja la escala sola si faltan FPS")+s("fps","L\xEDmite de FPS",[[0,"Sin l\xEDmite"],[30,"30"],[60,"60"],[120,"120"],[144,"144"]])+s("shadows","Sombras",[[0,"No"],[1024,"Medias"],[2048,"Altas"],[4096,"Ultra"]])+s("msaa","Antialias",[[0,"No"],[2,"x2"],[4,"x4"],[8,"x8"]])+s("bloom","Resplandor",[[0,"No"],[1,"S\xED"]])+s("ao","Oclusi\xF3n ambiental",[[0,"No"],[1,"S\xED"]])+s("env","Reflejos del cielo",[[0,"No"],[1,"S\xED"]])+e("grass","Hierba",0,2e4,500)+e("particles","Part\xEDculas",100,2e3,100)+e("decor","Decorado",0,2,.1,r)+e("fov","Campo de visi\xF3n",45,95,1,l=>l+"\xB0")+n("showFps","Mostrar FPS"),c:s("pointer","Dispositivo",[["auto","Detectar solo"],["raton","Rat\xF3n"],["touchpad","Touchpad"],["tactil","Pantalla t\xE1ctil"]],"La pantalla t\xE1ctil siempre funciona al tocarla")+(jt.touch?e("tsize","Tama\xF1o de los botones t\xE1ctiles",.7,1.4,.05,r):"")+e("sens","Sensibilidad de c\xE1mara",.2,3,.1,l=>(+l).toFixed(1))+n("autoCam","C\xE1mara que sigue sola","Cuando no la mueves t\xFA")+n("invX","Invertir horizontal")+n("invY","Invertir vertical")+(jt.touch?"":`<h3 style="margin:18px 0 6px">Teclas</h3>${Dm.map(([l,c])=>`<label class="f"><span>${c}</span><button class="btn s" data-key="${l}">${gs(qt.keys[l])}</button></label>`).join("")}<p></p><button class="btn s" id="dk">Restablecer teclas</button>`),s:e("sfx","Efectos",0,1,.05,r)+e("mus","M\xFAsica",0,1,.05,r),j:s("diff","Dificultad",[[.75,"Uwu (obst\xE1culos lentos)"],[1,"Normal"],[1.2,"Culazo (obst\xE1culos r\xE1pidos)"]],xn()?"Manda la del anfitri\xF3n; cambia en el pr\xF3ximo nivel":"Cambia en el pr\xF3ximo nivel")+n("hints","Mostrar pistas")+e("shake","Temblor de c\xE1mara",0,1.5,.1,r)+`<label class="f"><span>Desbloquear todos los niveles</span><input type="checkbox" id="all" ${ue.all?"checked":""}></label>`};vs("settings",`<div class="panel" style="width:min(680px,calc(100vw - 24px))"><div class="head"><h2>Ajustes</h2><button class="btn p s" id="b">Listo</button></div><div class="tabs">${[["g","Gr\xE1ficos"],["c","Controles"],["s","Sonido"],["j","Juego"]].map(([l,c])=>`<button data-t="${l}" class="${l===t?"on":""}">${c}</button>`).join("")}</div>${a[t]}</div>`,!0);let o=Me(".panel",sn);sn.querySelectorAll("[data-t]").forEach(l=>l.addEventListener("click",()=>Qs(i,l.dataset.t))),Se("#b",()=>{Oh(),J1(),i()}),Se("#all",l=>{ue.all=l.target.checked,ga()},"change"),Se("#dk",()=>{qt.keys={...Dh},Oh(),Qs(i,t)}),sn.querySelectorAll("[data-k]").forEach(l=>l.addEventListener(l.type==="range"?"input":"change",()=>{let c=l.dataset.k,h=l.type==="checkbox"?l.checked:l.value;if((l.type==="range"||!isNaN(+h)&&c!=="preset"&&l.type!=="checkbox")&&(h=+h),qt[c]=h,c==="preset"?h!=="custom"&&Object.assign(qt,Fo[h]):c in Fo.alto&&(qt.preset="custom"),l.type==="range"){let u={scale:r,tsize:r,decor:r,sfx:r,mus:r,shake:r,fov:d=>d+"\xB0",sens:d=>d.toFixed(1)}[c];l.nextElementSibling.textContent=u?u(h):h;let f=Me("[data-k=preset]",sn);f&&(f.value=qt.preset)}if((c==="pointer"||c==="tsize")&&Hf(),qo(qt.sfx,qt.mus),(c in Fo.alto||["dynres","fps"].includes(c))&&(Bf=!0,Tn.apply(qt)),Oh(),c==="preset"||c==="pointer"){let u=o.scrollTop;Qs(i,t),Me(".panel",sn).scrollTop=u}})),sn.querySelectorAll("[data-key]").forEach(l=>l.addEventListener("click",c=>{c.preventDefault(),l.textContent="Pulsa\u2026",l.blur(),jt.capture=h=>{if(h!=="Escape"){for(let f in qt.keys)qt.keys[f]===h&&(qt.keys[f]=qt.keys[l.dataset.key]);qt.keys[l.dataset.key]=h,Oh()}let u=o.scrollTop;Qs(i,t),Me(".panel",sn).scrollTop=u}}))}var Bf=!1;function J1(){if(Bf)if(Bf=!1,V){let i=xn()?{[Zt]:ue.hat[Zt],[mn(Zt)]:gn?.hat}:ue.hat;V.v.dispose();for(let t of V.w.solids)t.me=t.pk=null;V.v=new fa(V.w,Tn,i),Vf()}else Xe&&(Xe.v.dispose(),Xe=null,Ko())}window.__cdc={get G(){return V},get net(){return Yt},S:qt,inp:jt,gfx:Tn,go:ys,startSolo:(i,t)=>{Ee="solo",Zo({id:i,seed:t,run:1,diff:1})},mode:i=>{Ee=i},resume:Xh};Hf();document.addEventListener("visibilitychange",()=>{document.hidden||Yt?.wake()});"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{});document.fonts.load('40px "Lilita One"').finally(()=>{let i=(new URLSearchParams(location.search).get("sala")||"").toUpperCase().replace(/[^A-Z0-9]/g,""),t=null;try{t=JSON.parse(sessionStorage.getItem("cdc-room"))}catch{}$i(),i.length===6&&(t?.code===i&&t.role&&(Zt=t.role),Ee="online",Gf(i,t?.code===i&&t.host)),requestAnimationFrame(e=>{Jo=e,Km(e),Me("#load").classList.add("off")})});
