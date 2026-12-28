(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ts=0,Xo=1;var oa=1;var ca=100;var la=204,ha=205;var Aa=0,Ra=1,Ca=2,Ci=3,Ia=4,Pa=5,Da=6,La=7,qo=0;var Ua=300;var ua=1e3,Ti=1001,fa=1002;var Yo=1006;var Zo=1008;var Jo=1009;var $o=1015;var Ko=1023;var Ii=2300,Es=2301,bs=2302,da=2400,pa=2401,ma=2402;var Na="",le="srgb",ga="srgb-linear",xa="linear",ws="srgb";var bn=7680;var va=519;var ya=35044;var wn=2e3,As=2001;var En=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qp=Math.PI/180,Al=180/Math.PI;function ri(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[r&255]+Ot[r>>8&255]+Ot[r>>16&255]+Ot[r>>24&255]+"-"+Ot[t&255]+Ot[t>>8&255]+"-"+Ot[t>>16&15|64]+Ot[t>>24&255]+"-"+Ot[e&63|128]+Ot[e>>8&255]+"-"+Ot[e>>16&255]+Ot[e>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Q(r,t,e){return Math.max(t,Math.min(e,r))}function Rl(r,t){return(r%t+t)%t}function Fr(r,t,e){return(1-e)*r+e*t}function _i(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Xt(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var H=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Q(this.x,t.x,e.x),this.y=Q(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Q(this.x,t,e),this.y=Q(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Q(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[a+0],d=s[a+1],p=s[a+2],m=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(u!==m||l!==f||c!==d||h!==p){let x=1-o,_=l*f+c*d+h*p+u*m,v=_>=0?1:-1,g=1-_*_;if(g>Number.EPSILON){let M=Math.sqrt(g),C=Math.atan2(M,_*v);x=Math.sin(x*C)/M,o=Math.sin(o*C)/M}let y=o*v;if(l=l*x+f*y,c=c*x+d*y,h=h*x+p*y,u=u*x+m*y,x===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),f=l(n/2),d=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Q(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},b=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Q(this.x,t.x,e.x),this.y=Q(this.y,t.y,e.y),this.z=Q(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Q(this.x,t,e),this.y=Q(this.y,t,e),this.z=Q(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Or.copy(this).projectOnVector(t),this.sub(Or)}reflect(t){return this.sub(Or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Q(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Or=new b,Eo=new ve,$=class r{constructor(t,e,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],m=i[0],x=i[3],_=i[6],v=i[1],g=i[4],y=i[7],M=i[2],C=i[5],w=i[8];return s[0]=a*m+o*v+l*M,s[3]=a*x+o*g+l*C,s[6]=a*_+o*y+l*w,s[1]=c*m+h*v+u*M,s[4]=c*x+h*g+u*C,s[7]=c*_+h*y+u*w,s[2]=f*m+d*v+p*M,s[5]=f*x+d*g+p*C,s[8]=f*_+d*y+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(i*c-h*n)*m,t[2]=(o*n-i*a)*m,t[3]=f*m,t[4]=(h*e-i*l)*m,t[5]=(i*s-o*e)*m,t[6]=d*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Br.makeScale(t,e)),this}rotate(t){return this.premultiply(Br.makeRotation(-t)),this}translate(t,e){return this.premultiply(Br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Br=new $;function jo(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function _a(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var Ao={};function Ma(r){r in Ao||(Ao[r]=!0,console.warn(r))}var Ro=new $().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Co=new $().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cl(){let r={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ws&&(i.r=Ge(i.r),i.g=Ge(i.g),i.b=Ge(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ws&&(i.r=Kn(i.r),i.g=Kn(i.g),i.b=Kn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Na?xa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ma("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ma("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ga]:{primaries:t,whitePoint:n,transfer:xa,toXYZ:Ro,fromXYZ:Co,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:le},outputColorSpaceConfig:{drawingBufferColorSpace:le}},[le]:{primaries:t,whitePoint:n,transfer:ws,toXYZ:Ro,fromXYZ:Co,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:le}}}),r}var ce=Cl();function Ge(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Kn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Vn,Rs=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vn===void 0&&(Vn=_a("canvas")),Vn.width=t.width,Vn.height=t.height;let i=Vn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Vn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_a("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Ge(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ge(e[n]/255)*255):e[n]=Ge(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Il=0,Cs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Il++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(zr(i[a].image)):s.push(zr(i[a]))}else s=zr(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function zr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Rs.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pl=0,kr=new b,jn=class r extends En{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Ti,i=Ti,s=Yo,a=Zo,o=Ko,l=Jo,c=r.DEFAULT_ANISOTROPY,h=Na){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pl++}),this.uuid=ri(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kr).x}get height(){return this.source.getSize(kr).y}get depth(){return this.source.getSize(kr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ua)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ua:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ua:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Ua;jn.DEFAULT_ANISOTROPY=1;var Qn=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],m=l[2],x=l[6],_=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+x)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(c+1)/2,y=(d+1)/2,M=(_+1)/2,C=(h+f)/4,w=(u+m)/4,T=(p+x)/4;return g>y&&g>M?g<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(g),i=C/n,s=w/n):y>M?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=C/i,s=T/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=w/s,i=T/s),this.set(n,i,s,e),this}let v=Math.sqrt((x-p)*(x-p)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(u-m)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Q(this.x,t.x,e.x),this.y=Q(this.y,t.y,e.y),this.z=Q(this.z,t.z,e.z),this.w=Q(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Q(this.x,t,e),this.y=Q(this.y,t,e),this.z=Q(this.z,t,e),this.w=Q(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var on=class{constructor(t=new b(1/0,1/0,1/0),e=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(me.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(me.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=me.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,me):me.fromBufferAttribute(s,a),me.applyMatrix4(t.matrixWorld),this.expandByPoint(me);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ns.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ns.copy(n.boundingBox)),ns.applyMatrix4(t.matrixWorld),this.union(ns)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,me),me.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mi),is.subVectors(this.max,Mi),Gn.subVectors(t.a,Mi),Hn.subVectors(t.b,Mi),Wn.subVectors(t.c,Mi),tn.subVectors(Hn,Gn),en.subVectors(Wn,Hn),yn.subVectors(Gn,Wn);let e=[0,-tn.z,tn.y,0,-en.z,en.y,0,-yn.z,yn.y,tn.z,0,-tn.x,en.z,0,-en.x,yn.z,0,-yn.x,-tn.y,tn.x,0,-en.y,en.x,0,-yn.y,yn.x,0];return!Vr(e,Gn,Hn,Wn,is)||(e=[1,0,0,0,1,0,0,0,1],!Vr(e,Gn,Hn,Wn,is))?!1:(ss.crossVectors(tn,en),e=[ss.x,ss.y,ss.z],Vr(e,Gn,Hn,Wn,is))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,me).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(me).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fe=[new b,new b,new b,new b,new b,new b,new b,new b],me=new b,ns=new on,Gn=new b,Hn=new b,Wn=new b,tn=new b,en=new b,yn=new b,Mi=new b,is=new b,ss=new b,_n=new b;function Vr(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){_n.fromArray(r,s);let o=i.x*Math.abs(_n.x)+i.y*Math.abs(_n.y)+i.z*Math.abs(_n.z),l=t.dot(_n),c=e.dot(_n),h=n.dot(_n);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dl=new on,Si=new b,Gr=new b,ti=class{constructor(t=new b,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dl.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Si.subVectors(t,this.center);let e=Si.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Si,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Si.copy(t.center).add(Gr)),this.expandByPoint(Si.copy(t.center).sub(Gr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Oe=new b,Hr=new b,rs=new b,nn=new b,Wr=new b,as=new b,Xr=new b,Is=class{constructor(t=new b,e=new b(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oe)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oe.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oe.copy(this.origin).addScaledVector(this.direction,e),Oe.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Hr.copy(t).add(e).multiplyScalar(.5),rs.copy(e).sub(t).normalize(),nn.copy(this.origin).sub(Hr);let s=t.distanceTo(e)*.5,a=-this.direction.dot(rs),o=nn.dot(this.direction),l=-nn.dot(rs),c=nn.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=s*h,u>=0)if(f>=-p)if(f<=p){let m=1/h;u*=m,f*=m,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Hr).addScaledVector(rs,f),d}intersectSphere(t,e){Oe.subVectors(t.center,this.origin);let n=Oe.dot(this.direction),i=Oe.dot(Oe)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Oe)!==null}intersectTriangle(t,e,n,i,s){Wr.subVectors(e,t),as.subVectors(n,t),Xr.crossVectors(Wr,as);let a=this.direction.dot(Xr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;nn.subVectors(this.origin,t);let l=o*this.direction.dot(as.crossVectors(nn,as));if(l<0)return null;let c=o*this.direction.dot(Wr.cross(nn));if(c<0||l+c>a)return null;let h=-o*nn.dot(Xr);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class r{constructor(t,e,n,i,s,a,o,l,c,h,u,f,d,p,m,x){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,f,d,p,m,x)}set(t,e,n,i,s,a,o,l,c,h,u,f,d,p,m,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=f,_[3]=d,_[7]=p,_[11]=m,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Xn.setFromMatrixColumn(t,0).length(),s=1/Xn.setFromMatrixColumn(t,1).length(),a=1/Xn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,m=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-m*c,e[9]=-o*l,e[2]=m-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,m=c*u;e[0]=f+m*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=m+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,m=c*u;e[0]=f-m*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=m-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,m=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+m,e[1]=l*u,e[5]=m*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,m=o*c;e[0]=l*h,e[4]=m-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-m*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,m=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+m,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ll,t,Ul)}lookAt(t,e,n){let i=this.elements;return Qt.subVectors(t,e),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),sn.crossVectors(n,Qt),sn.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),sn.crossVectors(n,Qt)),sn.normalize(),os.crossVectors(Qt,sn),i[0]=sn.x,i[4]=os.x,i[8]=Qt.x,i[1]=sn.y,i[5]=os.y,i[9]=Qt.y,i[2]=sn.z,i[6]=os.z,i[10]=Qt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],m=n[6],x=n[10],_=n[14],v=n[3],g=n[7],y=n[11],M=n[15],C=i[0],w=i[4],T=i[8],P=i[12],E=i[1],A=i[5],L=i[9],N=i[13],S=i[2],R=i[6],I=i[10],U=i[14],V=i[3],G=i[7],Z=i[11],J=i[15];return s[0]=a*C+o*E+l*S+c*V,s[4]=a*w+o*A+l*R+c*G,s[8]=a*T+o*L+l*I+c*Z,s[12]=a*P+o*N+l*U+c*J,s[1]=h*C+u*E+f*S+d*V,s[5]=h*w+u*A+f*R+d*G,s[9]=h*T+u*L+f*I+d*Z,s[13]=h*P+u*N+f*U+d*J,s[2]=p*C+m*E+x*S+_*V,s[6]=p*w+m*A+x*R+_*G,s[10]=p*T+m*L+x*I+_*Z,s[14]=p*P+m*N+x*U+_*J,s[3]=v*C+g*E+y*S+M*V,s[7]=v*w+g*A+y*R+M*G,s[11]=v*T+g*L+y*I+M*Z,s[15]=v*P+g*N+y*U+M*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],m=t[7],x=t[11],_=t[15];return p*(+s*l*u-i*c*u-s*o*f+n*c*f+i*o*d-n*l*d)+m*(+e*l*d-e*c*f+s*a*f-i*a*d+i*c*h-s*l*h)+x*(+e*c*u-e*o*d-s*a*u+n*a*d+s*o*h-n*c*h)+_*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],m=t[13],x=t[14],_=t[15],v=u*x*c-m*f*c+m*l*d-o*x*d-u*l*_+o*f*_,g=p*f*c-h*x*c-p*l*d+a*x*d+h*l*_-a*f*_,y=h*m*c-p*u*c+p*o*d-a*m*d-h*o*_+a*u*_,M=p*u*l-h*m*l-p*o*f+a*m*f+h*o*x-a*u*x,C=e*v+n*g+i*y+s*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/C;return t[0]=v*w,t[1]=(m*f*s-u*x*s-m*i*d+n*x*d+u*i*_-n*f*_)*w,t[2]=(o*x*s-m*l*s+m*i*c-n*x*c-o*i*_+n*l*_)*w,t[3]=(u*l*s-o*f*s-u*i*c+n*f*c+o*i*d-n*l*d)*w,t[4]=g*w,t[5]=(h*x*s-p*f*s+p*i*d-e*x*d-h*i*_+e*f*_)*w,t[6]=(p*l*s-a*x*s-p*i*c+e*x*c+a*i*_-e*l*_)*w,t[7]=(a*f*s-h*l*s+h*i*c-e*f*c-a*i*d+e*l*d)*w,t[8]=y*w,t[9]=(p*u*s-h*m*s-p*n*d+e*m*d+h*n*_-e*u*_)*w,t[10]=(a*m*s-p*o*s+p*n*c-e*m*c-a*n*_+e*o*_)*w,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*d-e*o*d)*w,t[12]=M*w,t[13]=(h*m*i-p*u*i+p*n*f-e*m*f-h*n*x+e*u*x)*w,t[14]=(p*o*i-a*m*i-p*n*l+e*m*l+a*n*x-e*o*x)*w,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,p=s*u,m=a*h,x=a*u,_=o*u,v=l*c,g=l*h,y=l*u,M=n.x,C=n.y,w=n.z;return i[0]=(1-(m+_))*M,i[1]=(d+y)*M,i[2]=(p-g)*M,i[3]=0,i[4]=(d-y)*C,i[5]=(1-(f+_))*C,i[6]=(x+v)*C,i[7]=0,i[8]=(p+g)*w,i[9]=(x-v)*w,i[10]=(1-(f+m))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Xn.set(i[0],i[1],i[2]).length(),a=Xn.set(i[4],i[5],i[6]).length(),o=Xn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],ge.copy(this);let c=1/s,h=1/a,u=1/o;return ge.elements[0]*=c,ge.elements[1]*=c,ge.elements[2]*=c,ge.elements[4]*=h,ge.elements[5]*=h,ge.elements[6]*=h,ge.elements[8]*=u,ge.elements[9]*=u,ge.elements[10]*=u,e.setFromRotationMatrix(ge),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=wn,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,m;if(l)p=s/(a-s),m=a*s/(a-s);else if(o===wn)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===As)p=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=wn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,m;if(l)p=1/(a-s),m=a/(a-s);else if(o===wn)p=-2/(a-s),m=-(a+s)/(a-s);else if(o===As)p=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xn=new b,ge=new wt,Ll=new b(0,0,0),Ul=new b(1,1,1),sn=new b,os=new b,Qt=new b,Io=new wt,Po=new ve,ei=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Q(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Q(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Q(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Q(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Q(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Q(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Io.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Io,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Po.setFromEuler(this),this.setFromQuaternion(Po,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nl=0,Do=new b,qn=new ve,Be=new wt,cs=new b,bi=new b,Fl=new b,Ol=new ve,Lo=new b(1,0,0),Uo=new b(0,1,0),No=new b(0,0,1),Fo={type:"added"},Bl={type:"removed"},Yn={type:"childadded",child:null},qr={type:"childremoved",child:null},We=class r extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nl++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new b,e=new ei,n=new ve,i=new b(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wt},normalMatrix:{value:new $}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qn.setFromAxisAngle(t,e),this.quaternion.multiply(qn),this}rotateOnWorldAxis(t,e){return qn.setFromAxisAngle(t,e),this.quaternion.premultiply(qn),this}rotateX(t){return this.rotateOnAxis(Lo,t)}rotateY(t){return this.rotateOnAxis(Uo,t)}rotateZ(t){return this.rotateOnAxis(No,t)}translateOnAxis(t,e){return Do.copy(t).applyQuaternion(this.quaternion),this.position.add(Do.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lo,t)}translateY(t){return this.translateOnAxis(Uo,t)}translateZ(t){return this.translateOnAxis(No,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Be.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cs.copy(t):cs.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),bi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Be.lookAt(bi,cs,this.up):Be.lookAt(cs,bi,this.up),this.quaternion.setFromRotationMatrix(Be),i&&(Be.extractRotation(i.matrixWorld),qn.setFromRotationMatrix(Be),this.quaternion.premultiply(qn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fo),Yn.child=t,this.dispatchEvent(Yn),Yn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bl),qr.child=t,this.dispatchEvent(qr),qr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Be.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Be.multiply(t.parent.matrixWorld)),t.applyMatrix4(Be),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fo),Yn.child=t,this.dispatchEvent(Yn),Yn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bi,t,Fl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bi,Ol,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};We.DEFAULT_UP=new b(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xe=new b,ze=new b,Yr=new b,ke=new b,Zn=new b,Jn=new b,Oo=new b,Zr=new b,Jr=new b,$r=new b,Kr=new Qn,jr=new Qn,Qr=new Qn,an=class r{constructor(t=new b,e=new b,n=new b){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),xe.subVectors(t,e),i.cross(xe);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){xe.subVectors(i,e),ze.subVectors(n,e),Yr.subVectors(t,e);let a=xe.dot(xe),o=xe.dot(ze),l=xe.dot(Yr),c=ze.dot(ze),h=ze.dot(Yr),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ke)===null?!1:ke.x>=0&&ke.y>=0&&ke.x+ke.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,ke)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ke.x),l.addScaledVector(a,ke.y),l.addScaledVector(o,ke.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Kr.setScalar(0),jr.setScalar(0),Qr.setScalar(0),Kr.fromBufferAttribute(t,e),jr.fromBufferAttribute(t,n),Qr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Kr,s.x),a.addScaledVector(jr,s.y),a.addScaledVector(Qr,s.z),a}static isFrontFacing(t,e,n,i){return xe.subVectors(n,e),ze.subVectors(t,e),xe.cross(ze).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xe.subVectors(this.c,this.b),ze.subVectors(this.a,this.b),xe.cross(ze).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;Zn.subVectors(i,n),Jn.subVectors(s,n),Zr.subVectors(t,n);let l=Zn.dot(Zr),c=Jn.dot(Zr);if(l<=0&&c<=0)return e.copy(n);Jr.subVectors(t,i);let h=Zn.dot(Jr),u=Jn.dot(Jr);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Zn,a);$r.subVectors(t,s);let d=Zn.dot($r),p=Jn.dot($r);if(p>=0&&d<=p)return e.copy(s);let m=d*c-l*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Jn,o);let x=h*p-d*u;if(x<=0&&u-h>=0&&d-p>=0)return Oo.subVectors(s,i),o=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Oo,o);let _=1/(x+m+f);return a=m*_,o=f*_,e.copy(n).addScaledVector(Zn,a).addScaledVector(Jn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rn={h:0,s:0,l:0},ls={h:0,s:0,l:0};function ta(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=Rl(t,1),e=Q(e,0,1),n=Q(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=ta(a,s,t+1/3),this.g=ta(a,s,t),this.b=ta(a,s,t-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e=le){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=le){let n=Qo[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ge(t.r),this.g=Ge(t.g),this.b=Ge(t.b),this}copyLinearToSRGB(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=le){return ce.workingToColorSpace(Bt.copy(this),t),Math.round(Q(Bt.r*255,0,255))*65536+Math.round(Q(Bt.g*255,0,255))*256+Math.round(Q(Bt.b*255,0,255))}getHexString(t=le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Bt.copy(this),e);let n=Bt.r,i=Bt.g,s=Bt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Bt.copy(this),e),t.r=Bt.r,t.g=Bt.g,t.b=Bt.b,t}getStyle(t=le){ce.workingToColorSpace(Bt.copy(this),t);let e=Bt.r,n=Bt.g,i=Bt.b;return t!==le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(rn),this.setHSL(rn.h+t,rn.s+e,rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rn),t.getHSL(ls);let n=Fr(rn.h,ls.h,e),i=Fr(rn.s,ls.s,e),s=Fr(rn.l,ls.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new yt;yt.NAMES=Qo;var zl=0,Ds=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zl++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=oa,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ha,this.blendEquation=ca,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=va,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bn,this.stencilZFail=bn,this.stencilZPass=bn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==oa&&(n.blending=this.blending),this.side!==Ts&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==la&&(n.blendSrc=this.blendSrc),this.blendDst!==ha&&(n.blendDst=this.blendDst),this.blendEquation!==ca&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==va&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qt=class extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var vt=new b,hs=new H,kl=0,He=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kl++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ya,this.updateRanges=[],this.gpuType=$o,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hs.fromBufferAttribute(this,e),hs.applyMatrix3(t),this.setXY(e,hs.x,hs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vt.fromBufferAttribute(this,e),vt.applyMatrix3(t),this.setXYZ(e,vt.x,vt.y,vt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vt.fromBufferAttribute(this,e),vt.applyMatrix4(t),this.setXYZ(e,vt.x,vt.y,vt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vt.fromBufferAttribute(this,e),vt.applyNormalMatrix(t),this.setXYZ(e,vt.x,vt.y,vt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vt.fromBufferAttribute(this,e),vt.transformDirection(t),this.setXYZ(e,vt.x,vt.y,vt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_i(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_i(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_i(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xt(e,this.array),n=Xt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Xt(e,this.array),n=Xt(n,this.array),i=Xt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Xt(e,this.array),n=Xt(n,this.array),i=Xt(i,this.array),s=Xt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ya&&(t.usage=this.usage),t}};var Ls=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Us=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pt=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vl=0,oe=new wt,ea=new We,$n=new b,te=new on,wi=new on,Tt=new b,he=class r extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vl++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jo(t)?Us:Ls)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oe.makeRotationFromQuaternion(t),this.applyMatrix4(oe),this}rotateX(t){return oe.makeRotationX(t),this.applyMatrix4(oe),this}rotateY(t){return oe.makeRotationY(t),this.applyMatrix4(oe),this}rotateZ(t){return oe.makeRotationZ(t),this.applyMatrix4(oe),this}translate(t,e,n){return oe.makeTranslation(t,e,n),this.applyMatrix4(oe),this}scale(t,e,n){return oe.makeScale(t,e,n),this.applyMatrix4(oe),this}lookAt(t){return ea.lookAt(t),ea.updateMatrix(),this.applyMatrix4(ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($n).negate(),this.translate($n.x,$n.y,$n.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];te.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,te.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,te.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(te.min),this.boundingBox.expandByPoint(te.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(t){let n=this.boundingSphere.center;if(te.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];wi.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(te.min,wi.min),te.expandByPoint(Tt),Tt.addVectors(te.max,wi.max),te.expandByPoint(Tt)):(te.expandByPoint(wi.min),te.expandByPoint(wi.max))}te.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Tt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Tt));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tt.fromBufferAttribute(o,c),l&&($n.fromBufferAttribute(t,c),Tt.add($n)),i=Math.max(i,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new b,l[T]=new b;let c=new b,h=new b,u=new b,f=new H,d=new H,p=new H,m=new b,x=new b;function _(T,P,E){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,E),f.fromBufferAttribute(s,T),d.fromBufferAttribute(s,P),p.fromBufferAttribute(s,E),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(A),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(A),o[T].add(m),o[P].add(m),o[E].add(m),l[T].add(x),l[P].add(x),l[E].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let T=0,P=v.length;T<P;++T){let E=v[T],A=E.start,L=E.count;for(let N=A,S=A+L;N<S;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let g=new b,y=new b,M=new b,C=new b;function w(T){M.fromBufferAttribute(i,T),C.copy(M);let P=o[T];g.copy(P),g.sub(M.multiplyScalar(M.dot(P))).normalize(),y.crossVectors(C,P);let A=y.dot(l[T])<0?-1:1;a.setXYZW(T,g.x,g.y,g.z,A)}for(let T=0,P=v.length;T<P;++T){let E=v[T],A=E.start,L=E.count;for(let N=A,S=A+L;N<S;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new b,s=new b,a=new b,o=new b,l=new b,c=new b,h=new b,u=new b;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),x=t.getX(f+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,x),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tt.fromBufferAttribute(t,e),Tt.normalize(),t.setXYZ(e,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let m=0,x=l.length;m<x;m++){o.isInterleavedBufferAttribute?d=l[m]*o.data.stride+o.offset:d=l[m]*h;for(let _=0;_<h;_++)f[p++]=c[d++]}return new He(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bo=new wt,Mn=new Is,us=new ti,zo=new b,fs=new b,ds=new b,ps=new b,na=new b,ms=new b,ko=new b,gs=new b,Yt=class extends We{constructor(t=new he,e=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){ms.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(na.fromBufferAttribute(u,t),a?ms.addScaledVector(na,h):ms.addScaledVector(na.sub(e),h))}e.add(ms)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),us.copy(n.boundingSphere),us.applyMatrix4(s),Mn.copy(t.ray).recast(t.near),!(us.containsPoint(Mn.origin)===!1&&(Mn.intersectSphere(us,zo)===null||Mn.origin.distanceToSquared(zo)>(t.far-t.near)**2))&&(Bo.copy(s).invert(),Mn.copy(t.ray).applyMatrix4(Bo),!(n.boundingBox!==null&&Mn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mn)))}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,m=f.length;p<m;p++){let x=f[p],_=a[x.materialIndex],v=Math.max(x.start,d.start),g=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let y=v,M=g;y<M;y+=3){let C=o.getX(y),w=o.getX(y+1),T=o.getX(y+2);i=xs(this,_,t,n,c,h,u,C,w,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let x=p,_=m;x<_;x+=3){let v=o.getX(x),g=o.getX(x+1),y=o.getX(x+2);i=xs(this,a,t,n,c,h,u,v,g,y),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,m=f.length;p<m;p++){let x=f[p],_=a[x.materialIndex],v=Math.max(x.start,d.start),g=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let y=v,M=g;y<M;y+=3){let C=y,w=y+1,T=y+2;i=xs(this,_,t,n,c,h,u,C,w,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let x=p,_=m;x<_;x+=3){let v=x,g=x+1,y=x+2;i=xs(this,a,t,n,c,h,u,v,g,y),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}};function Gl(r,t,e,n,i,s,a,o){let l;if(t.side===Xo?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Ts,o),l===null)return null;gs.copy(o),gs.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(gs);return c<e.near||c>e.far?null:{distance:c,point:gs.clone(),object:r}}function xs(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,fs),r.getVertexPosition(l,ds),r.getVertexPosition(c,ps);let h=Gl(r,t,e,n,fs,ds,ps,ko);if(h){let u=new b;an.getBarycoord(ko,fs,ds,ps,u),i&&(h.uv=an.getInterpolatedAttribute(i,o,l,c,u,new H)),s&&(h.uv1=an.getInterpolatedAttribute(s,o,l,c,u,new H)),a&&(h.normal=an.getInterpolatedAttribute(a,o,l,c,u,new b),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new b,materialIndex:0};an.getNormal(fs,ds,ps,f.normal),h.face=f,h.barycoord=u}return h}var _t=class r extends he{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function p(m,x,_,v,g,y,M,C,w,T,P){let E=y/w,A=M/T,L=y/2,N=M/2,S=C/2,R=w+1,I=T+1,U=0,V=0,G=new b;for(let Z=0;Z<I;Z++){let J=Z*A-N;for(let ct=0;ct<R;ct++){let it=ct*E-L;G[m]=it*v,G[x]=J*g,G[_]=S,c.push(G.x,G.y,G.z),G[m]=0,G[x]=0,G[_]=C>0?1:-1,h.push(G.x,G.y,G.z),u.push(ct/w),u.push(1-Z/T),U+=1}}for(let Z=0;Z<T;Z++)for(let J=0;J<w;J++){let ct=f+J+R*Z,it=f+J+R*(Z+1),Ft=f+(J+1)+R*(Z+1),Ht=f+(J+1)+R*Z;l.push(ct,it,Ht),l.push(it,Ft,Ht),V+=6}o.addGroup(d,V,P),d+=V,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function tc(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function zt(r){let t={};for(let e=0;e<r.length;e++){let n=tc(r[e]);for(let i in n)t[i]=n[i]}return t}var Mt=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ia=new b,Hl=new b,Wl=new $,Ve=class{constructor(t=new b(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ia.subVectors(n,e).cross(Hl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ia),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wl.getNormalMatrix(t),i=this.coplanarPoint(ia).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Sn=new ti,Xl=new H(.5,.5),vs=new b,Pi=class{constructor(t=new Ve,e=new Ve,n=new Ve,i=new Ve,s=new Ve,a=new Ve){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],m=s[9],x=s[10],_=s[11],v=s[12],g=s[13],y=s[14],M=s[15];if(i[0].setComponents(c-a,d-h,_-p,M-v).normalize(),i[1].setComponents(c+a,d+h,_+p,M+v).normalize(),i[2].setComponents(c+o,d+u,_+m,M+g).normalize(),i[3].setComponents(c-o,d-u,_-m,M-g).normalize(),n)i[4].setComponents(l,f,x,y).normalize(),i[5].setComponents(c-l,d-f,_-x,M-y).normalize();else if(i[4].setComponents(c-l,d-f,_-x,M-y).normalize(),e===wn)i[5].setComponents(c+l,d+f,_+x,M+y).normalize();else if(e===As)i[5].setComponents(l,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Sn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sn)}intersectsSprite(t){Sn.center.set(0,0,0);let e=Xl.distanceTo(t.center);return Sn.radius=.7071067811865476+e,Sn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sn)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(vs.x=i.normal.x>0?t.max.x:t.min.x,vs.y=i.normal.y>0?t.max.y:t.min.y,vs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(vs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Dt=class r extends he{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],p=0,m=[],x=n/2,_=0;v(),a===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(d,2));function v(){let y=new b,M=new b,C=0,w=(e-t)/n;for(let T=0;T<=s;T++){let P=[],E=T/s,A=E*(e-t)+t;for(let L=0;L<=i;L++){let N=L/i,S=N*l+o,R=Math.sin(S),I=Math.cos(S);M.x=A*R,M.y=-E*n+x,M.z=A*I,u.push(M.x,M.y,M.z),y.set(R,w,I).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-E),P.push(p++)}m.push(P)}for(let T=0;T<i;T++)for(let P=0;P<s;P++){let E=m[P][T],A=m[P+1][T],L=m[P+1][T+1],N=m[P][T+1];(t>0||P!==0)&&(h.push(E,A,N),C+=3),(e>0||P!==s-1)&&(h.push(A,L,N),C+=3)}c.addGroup(_,C,0),_+=C}function g(y){let M=p,C=new H,w=new b,T=0,P=y===!0?t:e,E=y===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,x*E,0),f.push(0,E,0),d.push(.5,.5),p++;let A=p;for(let L=0;L<=i;L++){let S=L/i*l+o,R=Math.cos(S),I=Math.sin(S);w.x=P*I,w.y=x*E,w.z=P*R,u.push(w.x,w.y,w.z),f.push(0,E,0),C.x=R*.5+.5,C.y=I*.5*E+.5,d.push(C.x,C.y),p++}for(let L=0;L<i;L++){let N=M+L,S=A+L;y===!0?h.push(S,S+1,N):h.push(S+1,S,N),T+=3}c.addGroup(_,T,y===!0?1:2),_+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},An=class r extends Dt{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ns=class r extends he{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(s.slice(),3)),this.setAttribute("uv",new pt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let g=new b,y=new b,M=new b;for(let C=0;C<e.length;C+=3)d(e[C+0],g),d(e[C+1],y),d(e[C+2],M),l(g,y,M,v)}function l(v,g,y,M){let C=M+1,w=[];for(let T=0;T<=C;T++){w[T]=[];let P=v.clone().lerp(y,T/C),E=g.clone().lerp(y,T/C),A=C-T;for(let L=0;L<=A;L++)L===0&&T===C?w[T][L]=P:w[T][L]=P.clone().lerp(E,L/A)}for(let T=0;T<C;T++)for(let P=0;P<2*(C-T)-1;P++){let E=Math.floor(P/2);P%2===0?(f(w[T][E+1]),f(w[T+1][E]),f(w[T][E])):(f(w[T][E+1]),f(w[T+1][E+1]),f(w[T+1][E]))}}function c(v){let g=new b;for(let y=0;y<s.length;y+=3)g.x=s[y+0],g.y=s[y+1],g.z=s[y+2],g.normalize().multiplyScalar(v),s[y+0]=g.x,s[y+1]=g.y,s[y+2]=g.z}function h(){let v=new b;for(let g=0;g<s.length;g+=3){v.x=s[g+0],v.y=s[g+1],v.z=s[g+2];let y=x(v)/2/Math.PI+.5,M=_(v)/Math.PI+.5;a.push(y,1-M)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let g=a[v+0],y=a[v+2],M=a[v+4],C=Math.max(g,y,M),w=Math.min(g,y,M);C>.9&&w<.1&&(g<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function d(v,g){let y=v*3;g.x=t[y+0],g.y=t[y+1],g.z=t[y+2]}function p(){let v=new b,g=new b,y=new b,M=new b,C=new H,w=new H,T=new H;for(let P=0,E=0;P<s.length;P+=9,E+=6){v.set(s[P+0],s[P+1],s[P+2]),g.set(s[P+3],s[P+4],s[P+5]),y.set(s[P+6],s[P+7],s[P+8]),C.set(a[E+0],a[E+1]),w.set(a[E+2],a[E+3]),T.set(a[E+4],a[E+5]),M.copy(v).add(g).add(y).divideScalar(3);let A=x(M);m(C,E+0,v,A),m(w,E+2,g,A),m(T,E+4,y,A)}}function m(v,g,y,M){M<0&&v.x===1&&(a[g]=v.x-1),y.x===0&&y.z===0&&(a[g]=M/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function _(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var ee=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new H:new b);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new b,i=[],s=[],a=[],o=new b,l=new wt;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new b)}s[0]=new b,a[0]=new b;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Q(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Q(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ni=class extends ee{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new H){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fs=class extends ni{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fa(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return r+t*s+e*a+n*o}}}var ys=new b,sa=new Fa,ra=new Fa,aa=new Fa,Os=class extends ee{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new b){let n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(ys.subVectors(i[0],i[1]).add(i[0]),c=ys);let u=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(ys.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ys),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),sa.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,m,x),ra.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,m,x),aa.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,m,x)}else this.curveType==="catmullrom"&&(sa.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ra.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),aa.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(sa.calc(l),ra.calc(l),aa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new b().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vo(r,t,e,n,i){let s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function ql(r,t){let e=1-r;return e*e*t}function Yl(r,t){return 2*(1-r)*r*t}function Zl(r,t){return r*r*t}function Ai(r,t,e,n){return ql(r,t)+Yl(r,e)+Zl(r,n)}function Jl(r,t){let e=1-r;return e*e*e*t}function $l(r,t){let e=1-r;return 3*e*e*r*t}function Kl(r,t){return 3*(1-r)*r*r*t}function jl(r,t){return r*r*r*t}function Ri(r,t,e,n,i){return Jl(r,t)+$l(r,e)+Kl(r,n)+jl(r,i)}var Di=class extends ee{constructor(t=new H,e=new H,n=new H,i=new H){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new H){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ri(t,i.x,s.x,a.x,o.x),Ri(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bs=class extends ee{constructor(t=new b,e=new b,n=new b,i=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new b){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ri(t,i.x,s.x,a.x,o.x),Ri(t,i.y,s.y,a.y,o.y),Ri(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Li=class extends ee{constructor(t=new H,e=new H){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zs=class extends ee{constructor(t=new b,e=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new b){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new b){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ui=class extends ee{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Ai(t,i.x,s.x,a.x),Ai(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ks=class extends ee{constructor(t=new b,e=new b,n=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new b){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Ai(t,i.x,s.x,a.x),Ai(t,i.y,s.y,a.y),Ai(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ni=class extends ee{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new H){let n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Vo(o,l.x,c.x,h.x,u.x),Vo(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new H().fromArray(i))}return this}},Sa=Object.freeze({__proto__:null,ArcCurve:Fs,CatmullRomCurve3:Os,CubicBezierCurve:Di,CubicBezierCurve3:Bs,EllipseCurve:ni,LineCurve:Li,LineCurve3:zs,QuadraticBezierCurve:Ui,QuadraticBezierCurve3:ks,SplineCurve:Ni}),Vs=class extends ee{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Sa[i.type]().fromJSON(i))}return this}},Fi=class extends Vs{constructor(t){super(),this.type="Path",this.currentPoint=new H,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Li(this.currentPoint.clone(),new H(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Ui(this.currentPoint.clone(),new H(t,e),new H(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){let o=new Di(this.currentPoint.clone(),new H(t,e),new H(n,i),new H(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ni(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){let c=new ni(t,e,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ii=class extends Fi{constructor(t){super(t),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Fi().fromJSON(i))}return this}};function Ql(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=ec(r,0,i,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=sh(r,t,s,e)),r.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){let d=r[f],p=r[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Oi(s,a,e,o,l,c,0),a}function ec(r,t,e,n,i){let s;if(i===mh(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=Go(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Go(a/n|0,r[a],r[a+1],s);return s&&si(s,s.next)&&(zi(s),s=s.next),s}function Rn(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(si(e,e.next)||dt(e.prev,e,e.next)===0)){if(zi(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Oi(r,t,e,n,i,s,a){if(!r)return;!a&&s&&lh(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?eh(r,n,i,s):th(r)){t.push(l.i,r.i,c.i),zi(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=nh(Rn(r),t),Oi(r,t,e,n,i,s,2)):a===2&&ih(r,t,e,n,i,s):Oi(Rn(r),t,e,n,i,s,1);break}}}function th(r){let t=r.prev,e=r,n=r.next;if(dt(t,e,n)>=0)return!1;let i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),f=Math.max(i,s,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ei(i,o,s,l,a,c,p.x,p.y)&&dt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function eh(r,t,e,n){let i=r.prev,s=r,a=r.next;if(dt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),m=Math.max(o,l,c),x=Math.max(h,u,f),_=ba(d,p,t,e,n),v=ba(m,x,t,e,n),g=r.prevZ,y=r.nextZ;for(;g&&g.z>=_&&y&&y.z<=v;){if(g.x>=d&&g.x<=m&&g.y>=p&&g.y<=x&&g!==i&&g!==a&&Ei(o,h,l,u,c,f,g.x,g.y)&&dt(g.prev,g,g.next)>=0||(g=g.prevZ,y.x>=d&&y.x<=m&&y.y>=p&&y.y<=x&&y!==i&&y!==a&&Ei(o,h,l,u,c,f,y.x,y.y)&&dt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;g&&g.z>=_;){if(g.x>=d&&g.x<=m&&g.y>=p&&g.y<=x&&g!==i&&g!==a&&Ei(o,h,l,u,c,f,g.x,g.y)&&dt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=x&&y!==i&&y!==a&&Ei(o,h,l,u,c,f,y.x,y.y)&&dt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function nh(r,t){let e=r;do{let n=e.prev,i=e.next.next;!si(n,i)&&ic(n,e,e.next,i)&&Bi(n,i)&&Bi(i,n)&&(t.push(n.i,e.i,i.i),zi(e),zi(e.next),e=r=i),e=e.next}while(e!==r);return Rn(e)}function ih(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fh(a,o)){let l=sc(a,o);a=Rn(a,a.next),l=Rn(l,l.next),Oi(a,t,e,n,i,s,0),Oi(l,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function sh(r,t,e,n){let i=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:r.length,c=ec(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(uh(c))}i.sort(rh);for(let s=0;s<i.length;s++)e=ah(i[s],e);return e}function rh(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function ah(r,t){let e=oh(r,t);if(!e)return t;let n=sc(e,r);return Rn(n,n.next),Rn(e,e.next)}function oh(r,t){let e=t,n=r.x,i=r.y,s=-1/0,a;if(si(r,e))return e;do{if(si(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&nc(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Bi(e,r)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&ch(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function ch(r,t){return dt(r.prev,r,t.prev)<0&&dt(t.next,r,r.next)<0}function lh(r,t,e,n){let i=r;do i.z===0&&(i.z=ba(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,hh(i)}function hh(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,e*=2}while(t>1);return r}function ba(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function uh(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function nc(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function Ei(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&nc(r,t,e,n,i,s,a,o)}function fh(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!dh(r,t)&&(Bi(r,t)&&Bi(t,r)&&ph(r,t)&&(dt(r.prev,r,t.prev)||dt(r,t.prev,t))||si(r,t)&&dt(r.prev,r,r.next)>0&&dt(t.prev,t,t.next)>0)}function dt(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function si(r,t){return r.x===t.x&&r.y===t.y}function ic(r,t,e,n){let i=Ms(dt(r,t,e)),s=Ms(dt(r,t,n)),a=Ms(dt(e,n,r)),o=Ms(dt(e,n,t));return!!(i!==s&&a!==o||i===0&&_s(r,e,t)||s===0&&_s(r,n,t)||a===0&&_s(e,r,n)||o===0&&_s(e,t,n))}function _s(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Ms(r){return r>0?1:r<0?-1:0}function dh(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&ic(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Bi(r,t){return dt(r.prev,r,r.next)<0?dt(r,t,r.next)>=0&&dt(r,r.prev,t)>=0:dt(r,t,r.prev)<0||dt(r,r.next,t)<0}function ph(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function sc(r,t){let e=wa(r.i,r.x,r.y),n=wa(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Go(r,t,e,n){let i=wa(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function zi(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function wa(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mh(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var Ta=class{static triangulate(t,e,n=2){return Ql(t,e,n)}},Tn=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Ho(t),Wo(n,t);let a=t.length;e.forEach(Ho);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Wo(n,e[l]);let o=Ta.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Ho(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Wo(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var ki=class r extends he{constructor(t=new ii([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new pt(i,3)),this.setAttribute("uv",new pt(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:gh,g,y=!1,M,C,w,T;_&&(g=_.getSpacedPoints(h),y=!0,f=!1,M=_.computeFrenetFrames(h,!1),C=new b,w=new b,T=new b),f||(x=0,d=0,p=0,m=0);let P=o.extractPoints(c),E=P.shape,A=P.holes;if(!Tn.isClockWise(E)){E=E.reverse();for(let F=0,B=A.length;F<B;F++){let k=A[F];Tn.isClockWise(k)&&(A[F]=k.reverse())}}function N(F){let k=10000000000000001e-36,W=F[0];for(let q=1;q<=F.length;q++){let nt=q%F.length,K=F[nt],ut=K.x-W.x,ft=K.y-W.y,bt=ut*ut+ft*ft,Kt=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(W.x),Math.abs(W.y)),vn=k*Kt*Kt;if(bt<=vn){F.splice(nt,1),q--;continue}W=K}}N(E),A.forEach(N);let S=A.length,R=E;for(let F=0;F<S;F++){let B=A[F];E=E.concat(B)}function I(F,B,k){return B||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(B,k)}let U=E.length;function V(F,B,k){let W,q,nt,K=F.x-B.x,ut=F.y-B.y,ft=k.x-F.x,bt=k.y-F.y,Kt=K*K+ut*ut,vn=K*bt-ut*ft;if(Math.abs(vn)>Number.EPSILON){let jt=Math.sqrt(Kt),Mo=Math.sqrt(ft*ft+bt*bt),So=B.x-ut/jt,bo=B.y+K/jt,Tl=k.x-bt/Mo,El=k.y+ft/Mo,wo=((Tl-So)*bt-(El-bo)*ft)/(K*bt-ut*ft);W=So+K*wo-F.x,q=bo+ut*wo-F.y;let To=W*W+q*q;if(To<=2)return new H(W,q);nt=Math.sqrt(To/2)}else{let jt=!1;K>Number.EPSILON?ft>Number.EPSILON&&(jt=!0):K<-Number.EPSILON?ft<-Number.EPSILON&&(jt=!0):Math.sign(ut)===Math.sign(bt)&&(jt=!0),jt?(W=-ut,q=K,nt=Math.sqrt(Kt)):(W=K,q=ut,nt=Math.sqrt(Kt/2))}return new H(W/nt,q/nt)}let G=[];for(let F=0,B=R.length,k=B-1,W=F+1;F<B;F++,k++,W++)k===B&&(k=0),W===B&&(W=0),G[F]=V(R[F],R[k],R[W]);let Z=[],J,ct=G.concat();for(let F=0,B=S;F<B;F++){let k=A[F];J=[];for(let W=0,q=k.length,nt=q-1,K=W+1;W<q;W++,nt++,K++)nt===q&&(nt=0),K===q&&(K=0),J[W]=V(k[W],k[nt],k[K]);Z.push(J),ct=ct.concat(J)}let it;if(x===0)it=Tn.triangulateShape(R,A);else{let F=[],B=[];for(let k=0;k<x;k++){let W=k/x,q=d*Math.cos(W*Math.PI/2),nt=p*Math.sin(W*Math.PI/2)+m;for(let K=0,ut=R.length;K<ut;K++){let ft=I(R[K],G[K],nt);Pt(ft.x,ft.y,-q),W===0&&F.push(ft)}for(let K=0,ut=S;K<ut;K++){let ft=A[K];J=Z[K];let bt=[];for(let Kt=0,vn=ft.length;Kt<vn;Kt++){let jt=I(ft[Kt],J[Kt],nt);Pt(jt.x,jt.y,-q),W===0&&bt.push(jt)}W===0&&B.push(bt)}}it=Tn.triangulateShape(F,B)}let Ft=it.length,Ht=p+m;for(let F=0;F<U;F++){let B=f?I(E[F],ct[F],Ht):E[F];y?(w.copy(M.normals[0]).multiplyScalar(B.x),C.copy(M.binormals[0]).multiplyScalar(B.y),T.copy(g[0]).add(w).add(C),Pt(T.x,T.y,T.z)):Pt(B.x,B.y,0)}for(let F=1;F<=h;F++)for(let B=0;B<U;B++){let k=f?I(E[B],ct[B],Ht):E[B];y?(w.copy(M.normals[F]).multiplyScalar(k.x),C.copy(M.binormals[F]).multiplyScalar(k.y),T.copy(g[F]).add(w).add(C),Pt(T.x,T.y,T.z)):Pt(k.x,k.y,u/h*F)}for(let F=x-1;F>=0;F--){let B=F/x,k=d*Math.cos(B*Math.PI/2),W=p*Math.sin(B*Math.PI/2)+m;for(let q=0,nt=R.length;q<nt;q++){let K=I(R[q],G[q],W);Pt(K.x,K.y,u+k)}for(let q=0,nt=A.length;q<nt;q++){let K=A[q];J=Z[q];for(let ut=0,ft=K.length;ut<ft;ut++){let bt=I(K[ut],J[ut],W);y?Pt(bt.x,bt.y+g[h-1].y,g[h-1].x+k):Pt(bt.x,bt.y,u+k)}}}Pe(),Ue();function Pe(){let F=i.length/3;if(f){let B=0,k=U*B;for(let W=0;W<Ft;W++){let q=it[W];Wt(q[2]+k,q[1]+k,q[0]+k)}B=h+x*2,k=U*B;for(let W=0;W<Ft;W++){let q=it[W];Wt(q[0]+k,q[1]+k,q[2]+k)}}else{for(let B=0;B<Ft;B++){let k=it[B];Wt(k[2],k[1],k[0])}for(let B=0;B<Ft;B++){let k=it[B];Wt(k[0]+U*h,k[1]+U*h,k[2]+U*h)}}n.addGroup(F,i.length/3-F,0)}function Ue(){let F=i.length/3,B=0;Ne(R,B),B+=R.length;for(let k=0,W=A.length;k<W;k++){let q=A[k];Ne(q,B),B+=q.length}n.addGroup(F,i.length/3-F,1)}function Ne(F,B){let k=F.length;for(;--k>=0;){let W=k,q=k-1;q<0&&(q=F.length-1);for(let nt=0,K=h+x*2;nt<K;nt++){let ut=U*nt,ft=U*(nt+1),bt=B+W+ut,Kt=B+q+ut,vn=B+q+ft,jt=B+W+ft;pe(bt,Kt,vn,jt)}}}function Pt(F,B,k){l.push(F),l.push(B),l.push(k)}function Wt(F,B,k){gt(F),gt(B),gt(k);let W=i.length/3,q=v.generateTopUV(n,i,W-3,W-2,W-1);rt(q[0]),rt(q[1]),rt(q[2])}function pe(F,B,k,W){gt(F),gt(B),gt(W),gt(B),gt(k),gt(W);let q=i.length/3,nt=v.generateSideWallUV(n,i,q-6,q-3,q-2,q-1);rt(nt[0]),rt(nt[1]),rt(nt[3]),rt(nt[1]),rt(nt[2]),rt(nt[3])}function gt(F){i.push(l[F*3+0]),i.push(l[F*3+1]),i.push(l[F*3+2])}function rt(F){s.push(F.x),s.push(F.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xh(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Sa[i.type]().fromJSON(i)),new r(n,t.options)}},gh={generateTopUV:function(r,t,e,n,i){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new H(s,a),new H(o,l),new H(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],m=t[s*3],x=t[s*3+1],_=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new H(a,1-l),new H(c,1-u),new H(f,1-p),new H(m,1-_)]:[new H(o,1-l),new H(h,1-u),new H(d,1-p),new H(x,1-_)]}};function xh(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cn=class r extends Ns{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var In=class r extends he{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new b,f=new b,d=[],p=[],m=[],x=[];for(let _=0;_<=n;_++){let v=[],g=_/n,y=0;_===0&&a===0?y=.5/e:_===n&&l===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let C=M/e;u.x=-t*Math.cos(i+C*s)*Math.sin(a+g*o),u.y=t*Math.cos(a+g*o),u.z=t*Math.sin(i+C*s)*Math.sin(a+g*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),x.push(C+y,1-g),v.push(c++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<e;v++){let g=h[_][v+1],y=h[_][v],M=h[_+1][v],C=h[_+1][v+1];(_!==0||a>0)&&d.push(g,y,C),(_!==n-1||l<Math.PI)&&d.push(y,M,C)}this.setIndex(d),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(m,3)),this.setAttribute("uv",new pt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ue=class r extends he{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new b,u=new b,f=new b;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){let m=p/i*s,x=d/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(m),u.y=(t+e*Math.cos(x))*Math.sin(m),u.z=e*Math.sin(x),o.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){let m=(i+1)*d+p-1,x=(i+1)*(d-1)+p-1,_=(i+1)*(d-1)+p,v=(i+1)*d+p;a.push(m,x,v),a.push(x,_,v)}this.setIndex(a),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function Ss(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function vh(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Pn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gs=class extends Pn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:da,endingEnd:da}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case pa:s=t,o=2*e-n;break;case ma:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pa:a=t,l=2*n-e;break;case ma:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,x=m*p,_=-f*x+2*f*m-f*p,v=(1+f)*x+(-1.5-2*f)*m+(-.5+f)*p+1,g=(-1-d)*x+(1.5+d)*m+.5*p,y=d*x-d*m;for(let M=0;M!==o;++M)s[M]=_*a[h+M]+v*a[c+M]+g*a[l+M]+y*a[u+M];return s}},Hs=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},Ws=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ne=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ws(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gs(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ii:e=this.InterpolantFactoryMethodDiscrete;break;case Es:e=this.InterpolantFactoryMethodLinear;break;case bs:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ii;case this.InterpolantFactoryMethodLinear:return Es;case this.InterpolantFactoryMethodSmooth:return bs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&vh(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===bs,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[f+p]||m!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};ne.prototype.ValueTypeName="";ne.prototype.TimeBufferType=Float32Array;ne.prototype.ValueBufferType=Float32Array;ne.prototype.DefaultInterpolation=Es;var cn=class extends ne{constructor(t,e,n){super(t,e,n)}};cn.prototype.ValueTypeName="bool";cn.prototype.ValueBufferType=Array;cn.prototype.DefaultInterpolation=Ii;cn.prototype.InterpolantFactoryMethodLinear=void 0;cn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends ne{constructor(t,e,n,i){super(t,e,n,i)}};Xs.prototype.ValueTypeName="color";var qs=class extends ne{constructor(t,e,n,i){super(t,e,n,i)}};qs.prototype.ValueTypeName="number";var Ys=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)ve.slerpFlat(s,0,a,c-o,a,c,l);return s}},Vi=class extends ne{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ys(this.times,this.values,this.getValueSize(),t)}};Vi.prototype.ValueTypeName="quaternion";Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ln=class extends ne{constructor(t,e,n){super(t,e,n)}};ln.prototype.ValueTypeName="string";ln.prototype.ValueBufferType=Array;ln.prototype.DefaultInterpolation=Ii;ln.prototype.InterpolantFactoryMethodLinear=void 0;ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends ne{constructor(t,e,n,i){super(t,e,n,i)}};Zs.prototype.ValueTypeName="vector";var Js=class{constructor(t,e,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rc=new Js,$s=class{constructor(t){this.manager=t!==void 0?t:rc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};$s.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oa="\\[\\]\\.:\\/",yh=new RegExp("["+Oa+"]","g"),Ba="[^"+Oa+"]",_h="[^"+Oa.replace("\\.","")+"]",Mh=/((?:WC+[\/:])*)/.source.replace("WC",Ba),Sh=/(WCOD+)?/.source.replace("WCOD",_h),bh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ba),wh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ba),Th=new RegExp("^"+Mh+Sh+bh+wh+"$"),Eh=["material","materials","bones","map"],Ea=class{constructor(t,e,n){let i=n||lt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},lt=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yh,"")}static parseTrackName(t){let e=Th.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Eh.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=Ea;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ah=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rh=`#ifdef USE_ALPHAHASH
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
#endif`,Ch=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ih=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ph=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lh=`#ifdef USE_AOMAP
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
#endif`,Uh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nh=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Oh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kh=`#ifdef USE_IRIDESCENCE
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
#endif`,Vh=`#ifdef USE_BUMPMAP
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
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$h=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Kh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jh=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iu="gl_FragColor = linearToOutputTexel( gl_FragColor );",su=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ru=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,au=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ou=`#ifdef USE_ENVMAP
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
#endif`,cu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,du=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pu=`#ifdef USE_GRADIENTMAP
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
}`,mu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vu=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,yu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_u=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Su=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Tu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Eu=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Au=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ru=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Du=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fu=`#if defined( USE_POINTS_UV )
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
#endif`,Ou=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ku=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gu=`#ifdef USE_MORPHTARGETS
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
#endif`,Hu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ju=`#ifdef USE_NORMALMAP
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
#endif`,$u=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ku=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ju=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ef=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,nf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,af=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,uf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,ff=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,df=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pf=`#ifdef USE_SKINNING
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
#endif`,mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,xf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_f=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sf=`#ifdef USE_TRANSMISSION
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Af=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rf=`uniform sampler2D t2D;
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
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,If=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Df=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lf=`#include <common>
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
}`,Uf=`#if DEPTH_PACKING == 3200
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
}`,Nf=`#define DISTANCE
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
}`,Ff=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zf=`uniform float scale;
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
}`,kf=`uniform vec3 diffuse;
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
}`,Vf=`#include <common>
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Hf=`#define LAMBERT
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
}`,Wf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xf=`#define MATCAP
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
}`,qf=`#define MATCAP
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
}`,Yf=`#define NORMAL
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
}`,Zf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jf=`#define PHONG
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
}`,$f=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Kf=`#define STANDARD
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
}`,jf=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Qf=`#define TOON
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
}`,td=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ed=`uniform float size;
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
}`,nd=`uniform vec3 diffuse;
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
}`,id=`#include <common>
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
}`,sd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,rd=`uniform float rotation;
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
}`,ad=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Ah,alphahash_pars_fragment:Rh,alphamap_fragment:Ch,alphamap_pars_fragment:Ih,alphatest_fragment:Ph,alphatest_pars_fragment:Dh,aomap_fragment:Lh,aomap_pars_fragment:Uh,batching_pars_vertex:Nh,batching_vertex:Fh,begin_vertex:Oh,beginnormal_vertex:Bh,bsdfs:zh,iridescence_fragment:kh,bumpmap_pars_fragment:Vh,clipping_planes_fragment:Gh,clipping_planes_pars_fragment:Hh,clipping_planes_pars_vertex:Wh,clipping_planes_vertex:Xh,color_fragment:qh,color_pars_fragment:Yh,color_pars_vertex:Zh,color_vertex:Jh,common:$h,cube_uv_reflection_fragment:Kh,defaultnormal_vertex:jh,displacementmap_pars_vertex:Qh,displacementmap_vertex:tu,emissivemap_fragment:eu,emissivemap_pars_fragment:nu,colorspace_fragment:iu,colorspace_pars_fragment:su,envmap_fragment:ru,envmap_common_pars_fragment:au,envmap_pars_fragment:ou,envmap_pars_vertex:cu,envmap_physical_pars_fragment:yu,envmap_vertex:lu,fog_vertex:hu,fog_pars_vertex:uu,fog_fragment:fu,fog_pars_fragment:du,gradientmap_pars_fragment:pu,lightmap_pars_fragment:mu,lights_lambert_fragment:gu,lights_lambert_pars_fragment:xu,lights_pars_begin:vu,lights_toon_fragment:_u,lights_toon_pars_fragment:Mu,lights_phong_fragment:Su,lights_phong_pars_fragment:bu,lights_physical_fragment:wu,lights_physical_pars_fragment:Tu,lights_fragment_begin:Eu,lights_fragment_maps:Au,lights_fragment_end:Ru,logdepthbuf_fragment:Cu,logdepthbuf_pars_fragment:Iu,logdepthbuf_pars_vertex:Pu,logdepthbuf_vertex:Du,map_fragment:Lu,map_pars_fragment:Uu,map_particle_fragment:Nu,map_particle_pars_fragment:Fu,metalnessmap_fragment:Ou,metalnessmap_pars_fragment:Bu,morphinstance_vertex:zu,morphcolor_vertex:ku,morphnormal_vertex:Vu,morphtarget_pars_vertex:Gu,morphtarget_vertex:Hu,normal_fragment_begin:Wu,normal_fragment_maps:Xu,normal_pars_fragment:qu,normal_pars_vertex:Yu,normal_vertex:Zu,normalmap_pars_fragment:Ju,clearcoat_normal_fragment_begin:$u,clearcoat_normal_fragment_maps:Ku,clearcoat_pars_fragment:ju,iridescence_pars_fragment:Qu,opaque_fragment:tf,packing:ef,premultiplied_alpha_fragment:nf,project_vertex:sf,dithering_fragment:rf,dithering_pars_fragment:af,roughnessmap_fragment:of,roughnessmap_pars_fragment:cf,shadowmap_pars_fragment:lf,shadowmap_pars_vertex:hf,shadowmap_vertex:uf,shadowmask_pars_fragment:ff,skinbase_vertex:df,skinning_pars_vertex:pf,skinning_vertex:mf,skinnormal_vertex:gf,specularmap_fragment:xf,specularmap_pars_fragment:vf,tonemapping_fragment:yf,tonemapping_pars_fragment:_f,transmission_fragment:Mf,transmission_pars_fragment:Sf,uv_pars_fragment:bf,uv_pars_vertex:wf,uv_vertex:Tf,worldpos_vertex:Ef,background_vert:Af,background_frag:Rf,backgroundCube_vert:Cf,backgroundCube_frag:If,cube_vert:Pf,cube_frag:Df,depth_vert:Lf,depth_frag:Uf,distanceRGBA_vert:Nf,distanceRGBA_frag:Ff,equirect_vert:Of,equirect_frag:Bf,linedashed_vert:zf,linedashed_frag:kf,meshbasic_vert:Vf,meshbasic_frag:Gf,meshlambert_vert:Hf,meshlambert_frag:Wf,meshmatcap_vert:Xf,meshmatcap_frag:qf,meshnormal_vert:Yf,meshnormal_frag:Zf,meshphong_vert:Jf,meshphong_frag:$f,meshphysical_vert:Kf,meshphysical_frag:jf,meshtoon_vert:Qf,meshtoon_frag:td,points_vert:ed,points_frag:nd,shadow_vert:id,shadow_frag:sd,sprite_vert:rd,sprite_frag:ad},z={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $}},envmap:{envMap:{value:null},envMapRotation:{value:new $},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0},uvTransform:{value:new $}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0}}},ac={basic:{uniforms:zt([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:zt([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new yt(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:zt([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:zt([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:zt([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new yt(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:zt([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:zt([z.points,z.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:zt([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:zt([z.common,z.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:zt([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:zt([z.sprite,z.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new $},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:zt([z.common,z.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:zt([z.lights,z.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ac.physical={uniforms:zt([ac.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Dn=(1+Math.sqrt(5))/2,ai=1/Dn,Fv=[new b(-Dn,ai,0),new b(Dn,ai,0),new b(-ai,0,Dn),new b(ai,0,Dn),new b(0,Dn,-ai),new b(0,Dn,ai),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)];var Ov=new Float32Array(16),Bv=new Float32Array(9),zv=new Float32Array(4);var kv={[Aa]:Ra,[Ca]:Da,[Ia]:La,[Ci]:Pa,[Ra]:Aa,[Da]:Ca,[La]:Ia,[Pa]:Ci};var za=`uniform vec3 uEye;
uniform vec3 uSun;
uniform vec3 uHaze;
uniform vec3 uSunColor;
uniform vec3 uAmbient;
uniform float uSkyShift;
uniform float uNight;
uniform float uReal;
uniform float uTime;
uniform sampler2D uSky;
uniform sampler2D uPaint;
uniform int uSeason;
uniform int uLight;
uniform sampler2DArray uMat;
uniform sampler2D uLabels;
uniform sampler2D uContact;
uniform sampler2DShadow uDepth;
uniform sampler2D uMirror;
uniform mat4 uMirrorVP;
uniform mat4 uShadowVP;
uniform float uShadowPixel;
uniform int uPass;
uniform bool uReflections;
uniform float uFar;
const float PI=3.14159265;
float noise12(vec2 p){
    vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    v+=dot(v,v.yzx+33.33);
    return fract((v.x+v.y)*v.z);
}
float smoothnoise(vec2 p){
    vec2 f=fract(p),i=floor(p);
    f=f*f*(3.-2.*f);
    return mix(mix(noise12(i),noise12(i+vec2(1,0)),f.x),mix(noise12(i+vec2(0,1)),noise12(i+vec2(1)),f.x),f.y);
}
vec3 sky(vec3 d){
    float u=atan(d.y,d.x)*(.5/PI)+uSkyShift;
    float v=asin(clamp(d.z,-.9999,.9999))/PI+.5;
    vec3 realSky=textureLod(uSky,vec2(u,max(v,.505)),0.).rgb;
    float h=asin(clamp(d.z,-.999,.999))/1.570796;
    float az=atan(d.y,d.x)/PI+.157+uTime*.00027;
    float cy=clamp(.066+h*1.27,.013,.987);
    // Cross the equirectangular seam through a cloud bank with overlapping longitudes.
    float cx=fract((az-.004)*.5+.151)*.828;
    vec3 art=textureLod(uPaint,vec2(cx,cy),0.).rgb;
    if(cx<.17)art=mix(textureLod(uPaint,vec2(.828+cx,cy),0.).rgb,art,smoothstep(.002,.165,cx));
    vec3 s=mix(art,realSky,.116);
    s=mix(s,vec3(.18,.495,.874),smoothstep(.64,.98,h)*.71);
    float cloud=smoothstep(.29,.95,art.r);
    if(uSeason==0)s=mix(s,vec3(.95,.80,.81),.105+.065*cloud);
    if(uSeason==2)s=mix(s,vec3(.985,.715,.423),.11+.15*cloud);
    if(uSeason==3)s=mix(s,vec3(.795,.866,.954),.48);
    if(uLight==1){
        vec3 back=mix(vec3(1.,.737,.48),vec3(.313,.478,.755),smoothstep(.0,.65,h));
        vec3 sunlit=mix(vec3(1.0,.795,.575),vec3(.985,.673,.622),smoothstep(.14,.55,h));
        s=mix(mix(back,sunlit,cloud),realSky,.17);
        s+=.052*cloud;
    }else if(uLight==2){
        vec3 back=mix(vec3(1.,.628,.505),vec3(.164,.243,.525),smoothstep(.02,.55,h));
        vec3 dusk=mix(vec3(1.,.760,.712),vec3(.438,.396,.635),smoothstep(.13,.43,h));
        s=mix(mix(back,dusk,cloud),realSky,.18);
    }
    s=mix(s,uHaze,.59*exp(-10.*max(0.,d.z)));
    float dotS=max(0.,dot(uSun,d));
    s+=vec3(1.,.72,.36)*(.266*pow(dotS,14.)+.52*pow(dotS,320.)+.76*smoothstep(.99949,.99969,dotS))*(1.-uNight*.70);
    vec3 photo=realSky;
    if(uSeason==3)photo=mix(photo,vec3(.765,.831,.885),.26);
    photo=mix(photo,uHaze,.47*exp(-10.*max(0.,d.z)));
    return mix(mix(s,photo,uReal),uHaze,smoothstep(.04,.18,-d.z));
}

`;var oc=`// Surface palette shared by all camera modes. Parameters depend on species, not global filters.
vec3 trees(float seed, vec3 original, int material, float lightness, vec3 p, vec3 norm){
    bool rose=material==22||material==33;
    bool evergreen=material==30;
    float greenLum=dot(original,vec3(.32,.55,.13));
    float y=clamp(greenLum*1.97,.38,1.55);
    float tonal=.80+.24*smoothstep(.42,1.14,y)+.05*seed;
    float k=smoothstep(.04,.92,seed);
    vec3 low=vec3(.087,.248,.167);
    vec3 high=vec3(.574,.774,.274);
    float a=smoothstep(.033,.88,norm.z);
    float dotLeaf=.65*lightness+.22*a+.10*seed;
    float shade=smoothstep(.31,1.30,dotLeaf);
    if(uSeason==0){
        if(rose){
            low=mix(vec3(.69,.314,.381),vec3(.818,.390,.492),k);
            high=mix(vec3(1.18,.84,.85),vec3(1.15,1.,.893),k);
            shade=.21+.79*shade;
            tonal=1.;
        }else{
            high=mix(vec3(.486,.829,.256),vec3(.807,.867,.394),k);
            low=mix(vec3(.094,.35,.216),vec3(.183,.428,.196),k);
        }
    }else if(uSeason==1){
        high=mix(vec3(.31,.724,.312),vec3(.70,.824,.276),k);
        low=mix(vec3(.052,.201,.164),vec3(.155,.293,.136),k);
        if(material==18)high=vec3(.524,.806,.295);
    }else if(uSeason==2){
        if(evergreen){
            high=vec3(.607,.715,.185);low=vec3(.156,.293,.162);
        }else if(rose||k<.36){
            high=mix(vec3(1.133,.405,.123),vec3(1.13,.60,.087),k);
            low=mix(vec3(.522,.127,.079),vec3(.624,.149,.099),k);
        }else{
            high=mix(vec3(1.185,.669,.065),vec3(1.193,.965,.237),k);
            low=mix(vec3(.617,.216,.083),vec3(.694,.342,.062),k);
        }
    }else{
        low=vec3(.131,.279,.283);high=vec3(.555,.691,.585);
    }
    vec3 c=mix(low,high,shade)*tonal*(.77+.25*lightness);
    if(uSeason==3){
        float snow=smoothstep(.28,.99,norm.z+.31*(lightness-.93)+.42*(smoothnoise(p.xy*2.)-.56));
        c=mix(c,vec3(.85,.911,.985)*(.886+.097*lightness),snow*.89);
    }
    return c;
}
vec3 seasonPaint(vec3 c,int m,vec3 p, vec3 n,float seed,float lum){
    if(m==1){
        if(uSeason==0)c=mix(c,vec3(.622,.784,.296),.46);
        if(uSeason==1)c=mix(c,vec3(.404,.680,.238),.55);
        if(uSeason==2)c=mix(c,vec3(.852,.645,.287),.70);
        if(uSeason==3)c=vec3(.88,.944,.983)*(.949+.073*smoothnoise(p.xy*.4));
    }else if(m==7||m==18||m==20||m==22||m==30||m==33){
        c=trees(seed,c,m,lum,p,n);
    }else if(m==8||m==24||m==25||m==35||m==23){
        bool red=c.r>c.g*1.06;
        float variation=.93+.18*seed;
        if(uSeason==0)c=red?vec3(.710,.327,.298):mix(vec3(.326,.632,.192),vec3(.768,.784,.222),clamp(c.r*1.37-.23,0.,1.));
        if(uSeason==1)c=red?vec3(.601,.231,.164):mix(vec3(.168,.451,.123),vec3(.657,.786,.189),clamp(c.r*1.78-.37,0.,1.));
        if(uSeason==2)c=red?vec3(.806,.242,.113):mix(vec3(.485,.471,.114),vec3(.97,.658,.181),clamp(c.r*1.8-.37,0.,1.));
        if(uSeason==3)c=mix(vec3(.163,.306,.225),vec3(.98,.975,1.0),smoothstep(.14,.57,n.z+.38*lum-.23));
        c*=variation*mix(.65,1.18,smoothstep(.41,1.31,lum));
    }else if(m==26){
        c=vec3(.272,.644,.201)*(.85+.42*c.g);
        if(uSeason==0)c=vec3(.512,.717,.197);
        if(uSeason==2)c=vec3(.72,.586,.14);
    }else if(m==29){
        if(uSeason==0)c=mix(vec3(1.,.599,.689),vec3(1.,.91,.901),seed);
        if(uSeason==3)c=vec3(.99);
    }else if(m==28){
        if(uSeason==0)c=mix(c,vec3(.988,.46,.669),.52);
        if(uSeason==2)c=mix(c,vec3(1.,.601,.029),.59);
    }else if(m==9||m==21){
        c=c*vec3(1.044,1.02,.966)+vec3(.027,.028,.019);
    }else if(m==6){
        if(uSeason==0)c=vec3(.148,.564,.57);
        if(uSeason==1)c=vec3(.112,.457,.441);
        if(uSeason==2)c=vec3(.226,.465,.45);
        if(uSeason==3)c=vec3(.443,.646,.748);
    }
    if(uSeason==3 && n.z>.51){
        if(m==11 || m==0||m==4||m==17){
            float flakes=.72+.25*smoothnoise(p.xy*.7);
            c=mix(c,vec3(.963,.956,.986),flakes);
        }else if(m==2||m==3||m==12||m==15||m==19){
            float patches=smoothstep(.345,.817,smoothnoise(p.xy*.115)+.17*smoothnoise(p.xy*.75));
            float k=m==2?.34:(m==15||m==19)?.47:.57;
            c=mix(c,vec3(.869,.925,.99),k*patches+.095);
        }
    }
    return c;
}

`;var ka=`uniform mat4 uVP;
uniform mat4 uShadowVP;
uniform float uTime;
uniform vec3 uWell;
uniform float uPull;
in vec3 pos;
in vec3 norm;
in vec2 tex;
in vec3 albedo;
in float kind;
in vec4 pose;
in vec3 shape;
out vec2 uv0;
out vec3 W;
flat out vec2 origin;
out vec3 N;
out vec3 C;
out float treeSeed;
flat out int M;
void main(){
    mat2 r=mat2(cos(pose.w),sin(pose.w),-sin(pose.w),cos(pose.w));
    origin=pose.xy;
    M=int(kind+.5);
    W=vec3(r*pos.xy*shape.x,pos.z*shape.y)+pose.xyz;
    treeSeed=fract(sin(dot(pose.xy,vec2(28.27,52.15)))*1452.1234);
    if(tex.x < -999.) {
        vec3 p=pos;
        float phase=6.2831853*treeSeed;
        if(tex.x > -1001.5) {
            float q=.262*uTime+phase;
            float advance=4.86*sin(q);
            float yaw=3.14159*smoothstep(-.20,.20,-cos(q));
            float gait=sin(advance*5.08)*smoothstep(.075,.40,abs(cos(q)));
            float side=sign(tex.y);
            if(abs(tex.y)==1.) {
                p.y+=side*gait*.326*clamp((.93-p.z)/.84,0.,1.);
                p.z+=.081*max(0.,-side*cos(advance*5.08))*smoothstep(.0,.66,abs(cos(q)))*max(0.,1.-p.z/.56);
            }
            if(abs(tex.y)==2.)p.y-=side*gait*.42*max(0.,1.32-p.z);
            p.z+=.035*(1.-gait*gait)*smoothstep(.2,.99,p.z);
            float c=cos(yaw),s=sin(yaw);
            r=r*mat2(c,s,-s,c);
            W=vec3(r*p.xy*shape.x,p.z*shape.y)+pose.xyz+vec3(-sin(pose.w),cos(pose.w),0.)*advance;
        } else {
            float pulse=.5+.5*sin(uTime*5.3+phase);
            if(tex.y==3.)p.z-=1.10*(1.-pulse*pulse);
            if(tex.x > -1002.5&&abs(tex.y)==2.)p.z-=.166*(1.-pulse);
            p.x+=.016*sin(uTime*1.87+phase)*smoothstep(.25,1.58,p.z);
            W=vec3(r*p.xy*shape.x,p.z*shape.y)+pose.xyz;
        }
    }
    if(M==18 || M==7 || M==22 || M==24 || M==30 || M==23 || M==35){
        float f=sin(uTime*1.53+W.x*.82+W.y*.44+W.z*.55)+sin(uTime*2.71+W.z*1.4+W.y*1.75)*.44;
        W.xy+=vec2(.056,.032)*f*(M==18?(1.-tex.y)*2.:(M==23||M==24||M==35)?.23:.74);
    }
    if(uPull>0. && dot(origin,origin)>.001 && distance(origin,uWell.xy)<17.){
        float a=clamp(uPull*(1.5-distance(origin,uWell.xy)*.029),0.,1.);
        W=mix(W,uWell+vec3(0.,0.,sin(a*3.14159)*3.),a);
    }
    N=vec3(r*norm.xy,norm.z);
    C=albedo*shape.z;
    uv0=tex;
    gl_Position=uVP*vec4(W,1.);
}

`;var cc=`in vec2 uv0;
in vec3 W;
flat in vec2 origin;
uniform sampler2D uDamage;
float ruin(vec2 p){return texture(uDamage,(p+vec2(16.,224.))/vec2(704.,640.)).r;}
in vec3 N;
in vec3 C;
in float treeSeed;
flat in int M;
out vec4 frag;
float shadow(vec3 P,vec3 n){
    vec3 v=(uShadowVP*vec4(P+n*(.08+uShadowPixel*1130.),1.)).xyz*.5+.5;
    if(any(greaterThan(abs(v.xy-.5),vec2(.499))))return 1.;
    float bias=.000104+.000126*(1.-abs(dot(n,uSun)));
    v.z-=bias;
    vec2 d=vec2(.52,-.38)*uShadowPixel;
#ifdef FILM
    float a=0.;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)a+=texture(uDepth,vec3(v.xy+vec2(float(i),float(j))*.79*uShadowPixel,v.z));
    return a/9.;
#else
    return .5*(texture(uDepth,vec3(v.xy+d,v.z))+texture(uDepth,vec3(v.xy-d,v.z)));
#endif
}
vec3 reflectSky(vec3 ray){
    vec3 r=ray;r.z=max(0.,r.z)*.56+.06;
    vec3 q=sky(normalize(r));
    float fence=.055+.051*sin(dot(W.xy,vec2(.064)))+.024*sin(W.x+W.y*.32);
    q=mix(vec3(.15,.239,.20),q,smoothstep(-.10,fence,ray.z+.063));
    return q;
}
void main(){
    if(uPass==1 && (M==6 || W.z<-.31))discard;
    float damaged=ruin(W.xy);
    if(dot(origin,origin)>.001 && ruin(origin)>.1)discard;
    if(damaged>.1 && W.z>.19)discard;
    vec3 view=W-uEye;
    float dist=length(view);
    vec3 ray=view/max(dist,.0001);
    vec3 n=normalize(N);
    if(uSeason==3 && (M==7 || M==18 || M==20 || M==22 || M==33 || M==28 || M==23 || M==26 || M==27 || M==34))discard;
    if(M==29 && (uSeason==1 || uSeason==3))discard;
    if((M==26||M==27) && ((uSeason==0 && treeSeed>.22)||(uSeason==2 && treeSeed>.36)))discard;
    if(M==34 && uSeason!=1)discard;
    bool leaf=(M==7 || M==18 || M==22 || M==24 || M==30);
    bool foliage=leaf || M==20 || M==33 || M==8 || M==23 || M==25 || M==35;
    vec3 paint=C;
    float relief=1.;
    float lum=.93;
    if(M==10){
        vec4 t=texture(uLabels,uv0);
        if(t.a<.38)discard;
    }else if(leaf){
        vec4 t=texture(uMat,vec3(uv0,M==18?18.:7.));
        if(t.a<.37)discard;
        lum=M==18?t.r*1.26:dot(t.rgb,vec3(.22,.69,.09))*1.77;
        lum+=.065*(smoothnoise(W.xy*2.+W.z*.61)-.5);
    }else if(foliage){
        lum=texture(uMat,vec3(uv0,8.)).r*1.24;
        if(M==20 || M==33)lum=lum*.62+.38*smoothnoise(W.xy*1.7+W.z);
    }else if(M==1 || M==2 || M==3 || M==4 || M==9 || M==11 || M==12 || M==15 || M==19){
        vec4 t=texture(uMat,vec3(uv0,float(M)));
        relief=mix(1.,t.r*1.255,mix(M==4?.56:.80,1.13,uReal));
    }
    paint=seasonPaint(C,M,W,n,treeSeed,lum)*relief;
    if(uReal>.001){
        vec3 natural=paint;
        if(foliage){
            natural=mix(vec3(dot(paint,vec3(.31,.59,.1))),paint,.72)*vec3(.83,.84,.77);
            if(uSeason<2 && M!=22 && M!=33 && M!=24 && M!=25)natural=mix(natural,C*lum,.41);
        }else if(uSeason!=3 && M==1)natural=mix(C*relief,paint,.35);
        else if(M==6)natural=mix(paint,C,.72);
        else if(M==26)natural*=vec3(.87,.87,.84);
        paint=mix(paint,natural,uReal);
    }
    if(M==26){
        float r=length(uv0);
        float venation=pow(.5+.5*cos(atan(uv0.x,uv0.y)*19.+r*r*1.75),23.)*smoothstep(.03,.31,r);
        paint=mix(paint,vec3(.11,.36,.234),uSeason==1?.4:.18);
        paint*=.76+.24*r+.06*smoothnoise(W.xy*6.);
        paint+=vec3(.193,.181,.067)*venation*(1.-smoothstep(4.,20.,dist));
        paint+=vec3(.11,.11,.032)*(smoothstep(.885,.995,r)+1.-smoothstep(.0,.18,r));
    }
    if(M==1){
        float longTone=.87+.21*smoothnoise(W.xy*.08)+.08*smoothnoise(W.xy*.39);
        paint*=longTone;
        paint.r+=.038*(.63-smoothnoise(W.xy*.051));
    }
    float s=shadow(W,n);
    float nl=max(dot(n,uSun),0.);
    if(foliage){
        float orient=dot(n,uSun)*.5+.5;
        nl=.27+.56*orient+.19*(lum-.8);
        if(leaf)s=mix(s,1.,.165);
    }
    float ao=1.;
    if(W.z<6.){
        vec2 ac=(W.xy+vec2(108,300))/vec2(864,768);
        if(all(greaterThanEqual(ac,vec2(0)))&&all(lessThanEqual(ac,vec2(1)))){
            ao=mix(.47+.53*texture(uContact,ac).r,1.,smoothstep(.04,5.65,W.z));
        }
    }
    if(abs(n.z)<.4)ao*=.78+.22*smoothstep(.01,3.2,W.z);
    float skyLight=.803+.197*n.z;
    // Two broad planes of warm direct light separated by cool bounced light.
    float key=nl*s;
    float toon=.41*smoothstep(.095,.218,key)+.38*smoothstep(.456,.648,key)+.21*key;
    float band=mix(key,toon,(foliage?.76:.58)*(1.-uReal));
    vec3 fill=uAmbient*mix(vec3(1.01,.958,1.095),vec3(.91,.991,1.116),float(uSeason==3));
    vec3 irradiance=(fill*skyLight+uSunColor*band*vec3(1.098,1.01,.93))*ao;
    irradiance=mix(irradiance,(uAmbient*skyLight*.96+uSunColor*key)*ao,uReal);
    vec3 col=paint*sqrt(max(irradiance,vec3(.001)));
    float backlit=pow(max(0.,dot(ray,uSun)),4.);
    vec3 rim=vec3(1.,.756,.448)*(.52+.48*backlit)*(1.-.87*uReal);
    vec3 shadowHue=vec3(.047,.042,.093)*(1.-.91*uReal);
    col+=shadowHue*(1.-smoothstep(.025,.53,key))*(.46+.52*skyLight);
    if(foliage){
        float lightEdge=pow(max(.0,1.-abs(dot(n,ray))),2.1);
        col+=rim*(.12*lightEdge+.22*backlit)*(.27+.72*s)*smoothstep(.58,1.25,lum);
        col+=vec3(.082,.081,.022)*smoothstep(1.09,1.42,lum)*s;
    }
    if(M==5||M==16){
        vec3 reflected=reflectSky(reflect(ray,n));
        float fr=.38+.34*pow(1.-abs(dot(ray,n)),3.);
        float stripe=fract((W.x+W.y)*.041+W.z*.092);
        float sheen=.095*(smoothstep(.45,.46,stripe)-smoothstep(.60,.61,stripe))+.05*(smoothstep(.632,.641,stripe)-smoothstep(.681,.69,stripe));
        col=mix(col,reflected*vec3(.72,.885,1.0),fr);
        col+=sheen*vec3(.62,.94,1.)*(.44+.56*s)*(1.-uReal);
        col+=uSunColor*pow(max(dot(reflect(ray,n),uSun),0.),99.)*.71;
        if(M==16)col=mix(col,vec3(1.13,.82,.46),uNight*.91);
    }else if(M==6){
        vec2 p=W.xy;
        float c=uTime*.57;
        float w1=sin(p.y*8.1+p.x*2.1-c*2.6+.74*sin(p.x*.76+c));
        float w2=sin(p.x*4.8-p.y*.62+c*1.33+sin(p.y*1.8-c));
        float w3=sin(p.x*15.3+p.y*7.4-c*4.1+2.*sin(p.y*1.4));
        vec2 o=vec2(w1,w2)*.0035+vec2(w3,w1)*.0018;
        o+=.005*vec2(smoothnoise(p*1.5-c),smoothnoise(p*.87+c))-.0025;
        float fresnel=.25+.56*pow(1.-abs(ray.z),3.);
        vec3 R=sky(reflect(ray,vec3(0,0,1)));
        if(uReflections){
            vec4 a=uMirrorVP*vec4(W,1.);
            vec2 q=a.xy/max(.0001,a.w)*.5+.5+o*vec2(.63,1.21);
            R=texture(uMirror,clamp(q,.002,.998)).rgb;
        }
        vec3 lake=paint*sqrt(uAmbient+uSunColor*.33*s);
        col=mix(lake,R*vec3(.89,.97,.95),fresnel);
        vec3 wn=normalize(vec3(o*18.,1.));
        float sunGlint=max(dot(reflect(ray,wn),uSun),0.);
        float sparkle=smoothstep(1.44,1.96,w1+w2)*smoothstep(.47,.95,w3)*smoothstep(.42,.76,smoothnoise(p.xy*1.012+c*.167));
        col+=uSunColor*s*(pow(sunGlint,300.)*.84+sparkle*.69*(1.-smoothstep(43.,103.,dist)))+vec3(.012*w1+.013*w2);
        col+=vec3(.028,.073,.081)*(.38+.62*s)*(1.-uReal);
    }else if(M==34){
        col=mix(col,paint*vec3(1.,.98,1.01),.63)+vec3(.032,.018,.018);
    }else if(M==13){
        col=mix(col,vec3(1.18,.90,.53),uNight);
    }else if(M==17){
        col+=.15*pow(max(.0,dot(normalize(uSun-ray),n)),17.)*s;
    }else if(M==10){
        col=mix(col,paint,.36);
    }
    if(M==4)col*=.96+.055*smoothnoise(W.xy*.2+W.zz*.03);
    float fog=1.-exp(-.00049*dist*(.88+.39*uNight+.48*float(uSeason==3))-pow(dist/uFar,2.7)*1.24);
    vec3 haze=uHaze+.1*pow(max(dot(ray,uSun),0.),5.)*vec3(1.,.79,.55);
    col=mix(col,haze,clamp(fog,0.,1.));
    if(dist>1270.)col=mix(col,sky(ray),smoothstep(1270.,1950.,dist));
    if(damaged>.1 && M!=6){
        vec2 p=W.xy;
        float soot=smoothnoise(p*1.26)*.58+.42*noise12(floor(p*20.));
        vec2 grid=fract(p*.42+smoothnoise(p*.53)*.32);
        float crack=1.-smoothstep(.008,.031,min(abs(grid.x-.5),abs(grid.y-.5)));
        vec3 slag=mix(vec3(.078,.064,.094),vec3(.32,.284,.28),soot)*(.7+.3*s);
        vec3 edge=damaged>.8?vec3(1.,.19,.024):vec3(.45,.28,.62);
        col=mix(col,slag+edge*crack*smoothstep(.28,.78,soot),.9);
    }
    frag=vec4(max(col,vec3(0.)),1.);
}

`;var lc=`uniform sampler2DArray uMat;
in vec2 uv0;
in vec3 W;
flat in vec2 origin;
uniform sampler2D uDamage;
bool erased(vec2 p){return texture(uDamage,(p+vec2(16.,224.))/vec2(704.,640.)).r>.1;}
flat in int M;
uniform int uSeason;
void main(){
    if(M==6 || M==10 || M==14)discard;
    if((W.z>.19 && erased(W.xy)) || (dot(origin,origin)>.001 && erased(origin))) discard;
    if(uSeason==3 && (M==7 || M==18 || M==20 || M==22 || M==33 || M==28 || M==23 || M==26 || M==27 || M==34))discard;
    if((M==7||M==18||M==22||M==24||M==30)&&texture(uMat,vec3(uv0,M==18?18.:7.)).a<.43)discard;
}

`;var hc=`in vec2 pos;
uniform mat4 uInvVP;
uniform vec3 uEye;
out vec3 ray;
void main(){
    vec4 a=uInvVP*vec4(pos,1.,1.);
    ray=(a.xyz-uEye*a.w);
    gl_Position=vec4(pos,1.,1.);
}

`;var uc=`in vec3 ray;
out vec4 frag;
void main(){frag=vec4(sky(normalize(ray)),1.);}

`;var Va=`in vec2 pos;
out vec2 uv;
void main(){uv=pos*.5+.5;gl_Position=vec4(pos,0.,1.);}

`;var fc=`uniform sampler2D uColor;
uniform sampler2D uZ;
uniform vec2 uPix;
uniform float uNear;
uniform float uTone;
uniform float uTanFov;
uniform float uNight;
uniform float uReal;
uniform vec3 uLens;
uniform vec3 uAccent;
uniform float uFrame;
in vec2 uv;
out vec4 frag;
float depthAt(vec2 p){
    float v=textureLod(uZ,p,0.).r;
    return uNear/(1.-v*(1.-uNear/2300.));
}
float noise21(vec2 p){
    return fract(52.982*fract(dot(p,vec2(.06711,.005837))));
}
float ambientVisibility(vec2 p,float z){
    if(z>335.)return 1.;
    float clipRadius=clamp(.012*z+.78,.85,3.15);
    float pixelMetres=uPix.y*2.*uTanFov*z;
    float radius=min(clipRadius/max(.0001,pixelMetres),69.);
    float dx=depthAt(p+vec2(uPix.x,0.))-z;
    float dx2=z-depthAt(p-vec2(uPix.x,0.));
    float dy=depthAt(p+vec2(0.,uPix.y))-z;
    float dy2=z-depthAt(p-vec2(0.,uPix.y));
    vec2 slope=vec2(abs(dx)<abs(dx2)?dx:dx2,abs(dy)<abs(dy2)?dy:dy2)/pixelMetres;
    vec3 n=normalize(vec3(slope,1.));
    float occlusion=0.;
    float a=noise21(gl_FragCoord.xy)*6.283;
    vec2 dir=vec2(cos(a),sin(a));
    const mat2 turn=mat2(-.73737,.67549,-.67549,-.73737);
#ifdef FILM
    const int SAMPLES=16;
#else
    const int SAMPLES=6;
#endif
    for(int i=0;i<SAMPLES;i++){
        dir=turn*dir;
        float r=(float(i)+.7)/float(SAMPLES);
        vec2 offset=round(dir*(1.+r*r*radius));
        float dd=z-depthAt(p+offset*uPix);
        vec3 delta=vec3(offset*pixelMetres,dd);
        float len=length(delta);
        float q=max(0.,dot(delta,n)/max(.00001,len)-.108);
        occlusion+=q*(1.-smoothstep(clipRadius*.15,clipRadius,len));
    }
    return max(.49,1.-occlusion*(1.552/float(SAMPLES))*(1.-smoothstep(95.,335.,z)));
}
vec3 screen(vec2 p){return textureLod(uColor,p,0.).rgb;}
void main(){
    float z=depthAt(uv);
    vec3 c=screen(uv);
    float ao=ambientVisibility(uv,z);
    vec3 natural=c*mix(.14,1.,ao);
    vec3 p3=textureLod(uColor,uv,3.).rgb;
    vec3 p5=textureLod(uColor,uv,5.).rgb;
    vec3 p7=textureLod(uColor,uv,7.).rgb;
    // Diffusion concentrated on highlights from the sky, glazing and active luminaires.
    vec3 glow=max(p3-.72,0.)*.12+max(p5-.72,0.)*.095+max(p7-.64,0.)*.092;
    vec2 xy=uv-.5;xy.x*=uPix.y/uPix.x;
    float beam=0.;
    if(uLens.z>.1&&uLens.x>-.22&&uLens.x<1.22&&uLens.y>-.25&&uLens.y<1.25){
        vec2 ray=(uLens.xy-uv);
        float aspect=uPix.y/uPix.x;
        float radius=length(ray*vec2(aspect,1.));
        if(radius<1.1){
            float t=0.;
            for(int i=0;i<9;i++){
                vec2 samplePos=uv+ray*(.105*float(i)+.025);
                float k=textureLod(uZ,samplePos,0.).r;
                t+=smoothstep(.9988,1.,k);
            }
            beam=(t/9.)*(.23*exp(-radius*5.)+.025*exp(-radius*1.9));
        }
    }
    c*=mix(.12,1.,ao);
    vec2 k=uPix*min(1.32,.9+.00025/uPix.y);
    float line=max(max(depthAt(uv+vec2(k.x,0.)),depthAt(uv-vec2(k.x,0.))),max(depthAt(uv+vec2(0.,k.y)),depthAt(uv-vec2(0.,k.y))));
    float edge=smoothstep(.052,.23,(line-z)/max(z,1.))*(1.-smoothstep(82.,210.,z));
    c=mix(c,vec3(.137,.089,.196),edge*.103);
    c+=glow+vec3(1.,.72,.47)*beam;
    c=mix(c,p3,.027+.068*smoothstep(280.,900.,z));
    float l=dot(c,vec3(.235,.66,.105));
    vec3 shadow=vec3(.014,.008,.031)*(1.-smoothstep(.18,.72,l));
    vec3 light=uAccent*smoothstep(.35,.98,l);
    c+=shadow+light;
    c=mix(vec3(l),c,1.141-.092*uNight);
    c=(c-.47)*(1.072+.021*uTone)+.465;
    c=max(c,vec3(.0));
    c=mix(c,vec3(.012,.019,.028),.05);
    c*=1.-.122*smoothstep(.22,1.2,dot(xy,xy));
    c+=.0068*(noise21(gl_FragCoord.xy+uFrame*.047)-.5);
    float neutral=dot(natural,vec3(.238,.657,.105));
    natural=mix(vec3(neutral),natural,.941)*vec3(1.006,1.,.985);
    frag=vec4(mix(c,(natural-.48)*1.072+.48+.3*glow,uReal),1.);
}

`;var dc=`uniform sampler2D uBefore;
uniform sampler2D uAfter;
uniform float uProgress;
uniform float uAspect;
uniform vec3 uEdgeTint;
in vec2 uv;
out vec4 frag;
void main(){
    // Screen-space circular distance in physical pixels, normalized by the half-diagonal.
    // Both end points have complete coverage, including all four corners on wide screens.
    vec2 metric=vec2(uAspect,1.);
    float d=length((uv-.5)*metric)*2./length(metric);
    float t=clamp(uProgress,0.,1.);
    float ease=mix(t,t*t*(3.-2.*t),.39);
    float width=.106;
    float radius=mix(-width*1.25,1.+width*1.25,ease);
    float f=1.-smoothstep(radius-width,radius+width,d);
    vec3 a=texture(uBefore,uv).rgb;
    vec3 b=texture(uAfter,uv).rgb;
    float ridge=(1.-smoothstep(.0,.067,abs(radius-d)))*.071;
    float ring=(1.-smoothstep(.0,.011,abs(radius-d-.005)))*.033;
    vec3 c=mix(a,b,f);
    c+=uEdgeTint*(ridge+ring)*(.99-.52*c);
    frag=vec4(c,1.);
}
`;var pc=`uniform mat4 uVP;
uniform vec3 uEye;
uniform int uSeason;
uniform float uTime;
uniform float uScreenScale;
out vec2 local;
out vec4 shade;
flat out int family;
float hash11(float n){
    vec3 q=fract(n*vec3(.1031,.1034,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
}
void main(){
    float k=float(gl_InstanceID)+17.;
    float r=hash11(k+.3),s=hash11(k+.42),t=hash11(k+.65),a=hash11(k+.81);
    vec2 corner=vec2((gl_VertexID==0||gl_VertexID==2)?-1.:1.,gl_VertexID<2?-1.:1.);
    float angle=6.28319*a + (.7+1.12*r)*uTime;
    float speed=(uSeason==0?.66:(uSeason==1?-.135:(uSeason==2?.91:1.03)))*(.8+.67*t);
    float side=(uSeason==3?.28:.84);
    vec3 world=vec3(r*48.+side*uTime+.47*cos(angle*.73),s*48.-.43*side*uTime+.66*sin(angle*.74),t*29.-speed*uTime+.23*cos(angle*.83));
    vec3 span=vec3(48.,48.,29.);
    vec3 offset=mod(world-uEye+.5*span,span)-.5*span;
    vec3 P=uEye+offset;
    float d=length(offset);
    float fade=(1.-smoothstep(15.,23.,d))*(1.-smoothstep(10.,14.,abs(offset.z)))*smoothstep(.4,2.,d)*smoothstep(.06,.48,P.z);
    if(uSeason!=3)fade*=1.-smoothstep(8.,23.,P.z);
    if(uSeason==0)shade=vec4(mix(vec3(1.,.55,.68),vec3(1.,.916,.897),s),fade*.94);
    if(uSeason==1)shade=vec4(vec3(1.,.924,.544),fade*(.29+.24*sin(angle)));
    if(uSeason==2)shade=vec4(mix(vec3(.97,.324,.114),vec3(1.,.815,.287),r),fade*.94);
    if(uSeason==3)shade=vec4(vec3(.98,.99,1.),fade*(.64+.33*s));
    float size=(uSeason==0?.045:uSeason==1?.029:uSeason==2?.088:.023)*(.62+.76*a);
    vec2 q=corner;
    if(uSeason==0||uSeason==2)q.x*=.3+.39*abs(sin(angle*1.6));
    q=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*q;
    vec4 pos=uVP*vec4(P,1.);
    vec2 proj=vec2(length(vec3(uVP[0][0],uVP[1][0],uVP[2][0])),length(vec3(uVP[0][1],uVP[1][1],uVP[2][1])));
    pos.xy+=q*max(size,.0021*d*uScreenScale)*proj;
    gl_Position=pos;
    local=corner;family=uSeason;
}
`;var mc=`in vec2 local;
in vec4 shade;
flat in int family;
out vec4 frag;
void main(){
    vec2 p=local;
    vec4 c=shade;
    float d=dot(p,p);
    if(family==0){
        float notch=.25*max(0.,1.-3.*abs(p.x))*smoothstep(.4,.84,p.y);
        d=length(vec2(p.x*(1.-.25*p.y),p.y+notch))+.04;
        c.rgb+=.063*p.y;
    }else if(family==2){
        d=abs(p.x)*.87+abs(p.y)*.884+.058*sin(p.y*19.);
        if(abs(p.x)<.04)c.rgb*=.87;
    }else if(family==1)c.a*=exp(-d*3.3);
    c.a*=1.-smoothstep(.72,1.,d);
    if(c.a<.013)discard;
    frag=c;
}
`;var yd=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DArray;
precision highp sampler2DShadow;
`,_d=Math.PI,js=_d/180,Md=new b(0,0,1),tr=r=>new b(...r);function gc(r,t){let e=tr(r);return new wt().lookAt(e,tr(t),Md).setPosition(e).invert()}function oi(r,t,e,n){let i=r.createProgram();for(let[a,o]of[[r.VERTEX_SHADER,t],[r.FRAGMENT_SHADER,e]]){let l=r.createShader(a);if(r.shaderSource(l,yd+o),r.compileShader(l),!r.getShaderParameter(l,r.COMPILE_STATUS))throw Error(n+" · "+r.getShaderInfoLog(l));r.attachShader(i,l),r.deleteShader(l)}if(["pos","norm","tex","albedo","kind","pose","shape"].forEach((a,o)=>r.bindAttribLocation(i,o,a)),r.linkProgram(i),!r.getProgramParameter(i,r.LINK_STATUS))throw Error(n+" · "+r.getProgramInfoLog(i));let s=[];for(let a=0;a<r.getProgramParameter(i,r.ACTIVE_UNIFORMS);a++){let{name:o,type:l}=r.getActiveUniform(i,a),c=r.getUniformLocation(i,o),h=l===r.FLOAT_MAT4?u=>r.uniformMatrix4fv(c,!1,u.elements):l===r.FLOAT_VEC3?u=>r.uniform3fv(c,u):l===r.FLOAT_VEC2?u=>r.uniform2fv(c,u):l===r.FLOAT?u=>r.uniform1f(c,u):u=>r.uniform1i(c,u);s.push([o,h])}return a=>{r.useProgram(i);for(let[o,l]of s)a[o]!==void 0&&l(a[o])}}function Gi(r,t,e,n,i,s=!1,a=!1){let o=r.createFramebuffer(),l=[];r.bindFramebuffer(r.FRAMEBUFFER,o);function c(f){let d=r.createTexture();l.push(d),r.bindTexture(r.TEXTURE_2D,d);let p=f&&!a?r.NEAREST:r.LINEAR;r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,s&&!f?r.LINEAR_MIPMAP_LINEAR:p),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,p),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),a&&(r.texParameteri(r.TEXTURE_2D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_COMPARE_FUNC,r.LEQUAL));let m=s&&!f?Math.min(8,Math.floor(Math.log2(Math.max(t,e)))+1):1;return r.texStorage2D(r.TEXTURE_2D,m,f?r.DEPTH_COMPONENT24:r.RGBA8,t,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAX_LEVEL,m-1),r.framebufferTexture2D(r.FRAMEBUFFER,f?r.DEPTH_ATTACHMENT:r.COLOR_ATTACHMENT0,r.TEXTURE_2D,d,0),d}let h=n?c(!1):null,u=i?c(!0):null;if(n||(r.drawBuffers([r.NONE]),r.readBuffer(r.NONE)),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw Error("当前设备无法分配渲染缓冲");return r.bindTexture(r.TEXTURE_2D,null),{rgb:h,depth:u,w:t,h:e,id:o,use(){r.bindFramebuffer(r.FRAMEBUFFER,o),r.viewport(0,0,t,e)},dispose(){r.deleteFramebuffer(o);for(let f of l)r.deleteTexture(f)}}}function Sd(r,t,e=!0,n=!1){let i=r.createTexture();r.bindTexture(r.TEXTURE_2D,i),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR);for(let s of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,s,e?r.CLAMP_TO_EDGE:r.REPEAT);return r.texImage2D(r.TEXTURE_2D,0,n?r.R8:r.RGBA8,n?r.RED:r.RGBA,r.UNSIGNED_BYTE,t),r.generateMipmap(r.TEXTURE_2D),i}function Qs(r,t,e=r.ARRAY_BUFFER,n=!1){let i=r.createBuffer();return r.bindBuffer(e,i),r.bufferData(e,t,n?r.DYNAMIC_DRAW:r.STATIC_DRAW),i}function ci(r,t,e,n,i,s=0){r.enableVertexAttribArray(t),r.vertexAttribPointer(t,e,r.FLOAT,!1,n,i),r.vertexAttribDivisor(t,s)}function li(r,t,e,n,i){for(let s=0;s<6;s++){let a=r[s],o=a.normal;if(o.x*t+o.y*e+o.z*n+a.constant<-i)return!1}return!0}var Ga=class{constructor(t,e,n,i){this.gl=t,this.name=e.name,this.kind=e.type,this.max=e.maxdist;let s=(u,f)=>n.subarray(u,u+f);this.vao=t.createVertexArray(),t.bindVertexArray(this.vao);let a=i?28:48;this.indexType=i?t.UNSIGNED_SHORT:t.UNSIGNED_INT,this.vbo=Qs(t,s(e.offset,e.verts*a));let o=[[e.offset+e.verts*a,e.tris*3],...e.lod||[]];if(this.levels=o.map(([u,f])=>[Qs(t,s(u,f*(i?2:4)),t.ELEMENT_ARRAY_BUFFER),f]),i){ci(t,0,3,28,0),ci(t,2,2,28,12);for(let[u,f,d,p,m]of[[1,3,t.BYTE,!0,20],[3,3,t.UNSIGNED_BYTE,!0,23],[4,1,t.UNSIGNED_BYTE,!1,26]])t.enableVertexAttribArray(u),t.vertexAttribPointer(u,f,d,p,28,m)}else for(let[u,f,d]of[[0,3,0],[1,3,12],[2,2,24],[3,3,32],[4,1,44]])ci(t,u,f,48,d);let l=new Float32Array(7*e.poses.length);this.count=e.poses.length,this.master=l;for(let u=0;u<this.count;u++){let f=e.poses[u];l.set(f,u*7),l[7*u+3]=f[3]*js}this.pose=Qs(t,l,t.ARRAY_BUFFER,this.count>1),ci(t,5,4,28,0,1),ci(t,6,3,28,16,1);let c=tr(e.bounds[0]),h=tr(e.bounds[1]);this.center=c.clone().lerp(h,.5),this.radius=h.distanceTo(c)*.5+.18,this.outer=this.center.length()+this.radius+(e.type==="people"?5.2:0),this.groups=o.map(()=>new Float32Array(l.length)),this.written=new Uint32Array(o.length),t.bindVertexArray(null)}draw(t,e,n,i,s){let a=this.gl,o=this.kind,l=i===0,c=s===2,h=s===1;if(c&&["skyline","paint","water","ground","filler","grass","litter","distant"].includes(o)||h&&["paint","grass","water","litter"].includes(o)||n&&["plants","litter"].includes(o)||l&&["filler","litter","grass"].includes(o))return;let u=this.master;if(this.count===1){let m=this.center,x=m.x+u[0],_=m.y+u[1],v=m.z+u[2];if(!li(t,x,_,v,this.radius)||l&&o==="skyline"&&this.name.startsWith("孝感")&&(x-e[0])**2+(_-e[1])**2>1050**2)return;a.bindVertexArray(this.vao),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,this.levels[0][0]),a.drawElements(a.TRIANGLES,this.levels[0][1],this.indexType,0);return}let f=this.written;f.fill(0);let d=l?.31:i===2?1.4:.89,p=h?.52*d:d;for(let m=0;m<u.length;m+=7){let x=u[m],_=u[m+1],v=u[m+2],g=this.outer*Math.max(u[m+4],u[m+5]);if(!li(t,x,_,v,g))continue;let y=c?0:Math.sqrt((x-e[0])**2+(_-e[1])**2+(v-e[2])**2);if(o!=="tree"&&!c&&this.max&&y>(this.max+g)*Math.min(1.2,p)||!c&&o==="prop"&&y>485*p+g)continue;let M=0;if(o==="tree"){if(M=n?c?5:y<64*p?4:y<161*p?5:6:c?2:y<65*p?1:y<158*p?2:3,h&&y>Math.max(365,640*p)+g)continue}else if(o==="hedge"){if(M=c?3:y<26*p?0:y<69*p?1:y<134*p?2:3,!c&&y>Math.max(152,288*p))continue}else if(o==="plants"){if(y>Math.max(110,175*p))continue;M=c||y>32*p?1:0}let C=this.groups[M],w=f[M]++*7;for(let T=0;T<7;T++)C[w+T]=u[m+T]}a.bindVertexArray(this.vao),a.bindBuffer(a.ARRAY_BUFFER,this.pose);for(let m=0;m<f.length;m++)f[m]&&(a.bufferSubData(a.ARRAY_BUFFER,0,this.groups[m],0,f[m]*7),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,this.levels[m][0]),a.drawElementsInstanced(a.TRIANGLES,this.levels[m][1],this.indexType,0,f[m]))}};function bd(r){return li(r,34,55,0,49)||li(r,349,26,0,67)||li(r,355,-46,0,80)||li(r,358,-112,0,96)}var wd=[[.006,.02,.025],[.056,.022,-.034],[.035,-.007,.015],[.033,.021,.008]],Td=[[1,.701,.845],[.72,1,.72],[1,.72,.24],[.8,.93,1]],er=class{constructor(t,{meta:e,payload:n,images:i},s="auto"){let a=t.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1,depth:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!a)throw Error("当前浏览器未启用 WebGL 2，请启用硬件加速或使用新版 Edge、Chrome。");this.gl=a,this.canvas=t;let o=a.getExtension("WEBGL_debug_renderer_info");this.card=o?a.getParameter(o.UNMASKED_RENDERER_WEBGL):"",this.cpu=/software|swiftshader|llvmpipe|WARP|Basic Render/i.test(this.card),this.mobile=matchMedia("(pointer: coarse)").matches||navigator.hardwareConcurrency<=4,this.lights=e.lights,this.skies=e.skies,this.main=oi(a,ka,[za,oc,cc].join(`
`),"校园"),this.sky=oi(a,hc,za+`
`+uc,"天空"),this.depth=oi(a,ka,lc,"日影"),this.air=oi(a,pc,mc,"花叶"),this.post=oi(a,Va,fc,"光晕"),this.wipe=oi(a,Va,dc,"四季"),this.triangle=a.createVertexArray(),a.bindVertexArray(this.triangle),this.screen=Qs(a,new Float32Array([-1,-1,3,-1,-1,3])),ci(a,0,2,8,0),a.bindVertexArray(null),this.list=e.meshes.filter(h=>h.type!=="people").map(h=>new Ga(a,h,n,e.compact===3)),this.damageTexture=a.createTexture(),a.bindTexture(a.TEXTURE_2D,this.damageTexture),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texImage2D(a.TEXTURE_2D,0,a.R8,704,640,0,a.RED,a.UNSIGNED_BYTE,null);let l=a.TEXTURE_2D_ARRAY;this.atlas=a.createTexture(),a.bindTexture(l,this.atlas),a.texStorage3D(l,10,a.RGBA8,512,512,20),a.texParameteri(l,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(l,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!0),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.NONE),this.images={};for(let[h,u]of Object.entries(i))isNaN(+h)?this.images[h]=Sd(a,u,!h.startsWith("sky"),h==="ao"):a.texSubImage3D(l,0,0,0,+h,512,512,1,a.RGBA,a.UNSIGNED_BYTE,u);a.generateMipmap(l);let c=a.getExtension("EXT_texture_filter_anisotropic");c&&!this.cpu&&a.texParameterf(l,c.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,a.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),this.options={uMat:0,uLabels:1,uContact:2,uDepth:3,uSky:4,uMirror:5,uColor:6,uZ:7,uPaint:8,uBefore:9,uAfter:10},this.options.uReal=0,this.options.uDamage=11,this.options.uPull=0,this.options.uWell=[0,0,0],this.frustum=new Pi,this.targets=[],this.light=-1,this.shadows=new Map,this.quality(s),a.enable(a.DEPTH_TEST),a.depthFunc(a.LEQUAL),a.blendFunc(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA),this.style(0),this.resize()}quality(t){this.mode=t,this.detail=t==="fine"?2:this.cpu||t==="fast"?0:this.mobile||/Intel.*(?:HD|UHD)/i.test(this.card)?1:2,this.dynamicScale=1;let e=this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE);this.shadowSize=Math.min(e,this.mobile?[1024,1792,3072][this.detail]:[1536,2560,4096][this.detail]),this.options.uShadowPixel=1/this.shadowSize,this.resetShadows(),this.invalidate()}invalidate(){this.state=["",""]}resetShadows(){for(let t of this.shadows.values())t.dispose();this.shadows.clear()}resize(){let t=this.gl,e=this.canvas,n=Math.max(3,e.clientWidth),i=Math.max(3,e.clientHeight),s=this.cpu&&this.mode!=="fine"?418e3:[69e4,124e4,238e4][this.detail],a=Math.min(this.detail===2?2:1.5,devicePixelRatio,Math.sqrt(s/(n*i)))*this.dynamicScale,o=Math.max(2,Math.round(n*a)),l=Math.max(2,Math.round(i*a));if(!(this.targets.length&&o===e.width&&l===e.height)){e.width=o,e.height=l,this.aspect=n/i;for(let c of this.targets)c.dispose();this.color=Gi(t,o,l,!0,!0,!0),this.mirror=Gi(t,Math.max(1,Math.floor(o*.49)),Math.max(1,Math.floor(l*.49)),!0,!0),this.scenes=[Gi(t,o,l,!0,!1),Gi(t,o,l,!0,!1)],this.targets=[this.color,this.mirror,...this.scenes],this.invalidate()}}bind(t,e){let n=this.gl;n.activeTexture(n.TEXTURE0+t),n.bindTexture(n.TEXTURE_2D,e)}style(t){if(this.light===t)return;this.light=t;let[e,n,i,s,a,o,l]=this.lights[t],c=e*js,h=n*js,u=t===3?0:t,f=[Math.cos(c)*Math.cos(h),Math.sin(c)*Math.cos(h),Math.sin(h)],d=[297,75,8],p=f.map((x,_)=>x*900+d[_]),m=new wt().makeOrthographic(-480,480,480,-480,0,1800).multiply(gc(p,d));this.skyID="sky"+u,Object.assign(this.options,{uSun:f,uLight:t,uSkyShift:this.skies[u][1]-e/360,uHaze:i,uSunColor:s,uAmbient:a,uNight:o,uFar:l,uShadowVP:m,uAccent:wd[t]}),this.resetShadows(),this.invalidate()}shadow(t){let e=this.gl;if(!this.shadows.has(t)){let n=Gi(e,this.shadowSize,this.shadowSize,!1,!0,!1,!0),i=this.options;n.use(),e.clear(e.DEPTH_BUFFER_BIT),e.colorMask(!1,!1,!1,!1);let s=this.frustum.setFromProjectionMatrix(i.uShadowVP).planes;this.depth({...i,uVP:i.uShadowVP,uSeason:t?3:0,uTime:0});for(let a of this.list)a.draw(s,[297,75,8],t,this.detail,2);e.colorMask(!0,!0,!0,!0),this.shadows.set(t,n)}return this.shadows.get(t).depth}fullscreen(){let t=this.gl;t.bindVertexArray(this.triangle),t.drawArrays(t.TRIANGLES,0,3)}sceneCamera(t,e,n,i,s,a,o){let l=this.gl,c=o===1,h={...this.options,uPass:o,uSeason:i,uTime:s,uEye:t,uVP:e,uInvVP:e.clone().invert(),uMirrorVP:n,uReflections:a},u=this.frustum.setFromProjectionMatrix(e).planes;(c?this.mirror:this.color).use(),l.clear(l.COLOR_BUFFER_BIT|l.DEPTH_BUFFER_BIT),this.sky(h),this.fullscreen(),this.bind(5,c?this.images.sky0:this.mirror.rgb),this.main(h);for(let f of this.list)f.kind==="litter"&&i===1||f.draw(u,t,i===3,this.detail,o);!c&&t[2]<(i===3?75:24)&&(l.bindVertexArray(null),l.depthMask(!1),l.enable(l.BLEND),this.air({...h,uScreenScale:720/this.color.h}),l.drawArraysInstanced(l.TRIANGLE_STRIP,0,4,Math.round([4700,1700,1850,14500][i]*(this.detail===0?.53:1))),l.disable(l.BLEND),l.depthMask(!0))}layer(t,e,n,i){let s=this.gl,a=this.options,o=t.eye,l=Math.max(.105,Math.min(10,(o[2]-11)*.085));this.bind(11,this.damageTexture),this.damage&&this.damage.version!==this.stamp&&(this.stamp=this.damage.version,this.shadowDirty=!0,s.texSubImage2D(s.TEXTURE_2D,0,0,0,704,640,s.RED,s.UNSIGNED_BYTE,this.damage.cells)),this.shadowDirty&&(!this.nextShadow||n>=this.nextShadow||this.nextShadow>n+1)&&(this.shadowDirty=!1,this.nextShadow=n+.65,this.resetShadows());let c=Math.tan(js*t.fov*.5),h=l*c,u=h*this.aspect,f=new wt().makePerspective(-u,u,h,-h,l,2300).multiply(gc(o,t.at)),d=f.clone().multiply(new wt().set(1,0,0,0,0,1,0,0,0,0,-1,-.56,0,0,0,1));s.enable(s.DEPTH_TEST),s.depthMask(!0),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D_ARRAY,this.atlas),this.bind(3,this.shadow(e===3)),this.bind(1,this.images.labels),this.bind(2,this.images.ao),this.bind(4,this.images[this.skyID]),this.bind(8,this.images.paint);let p=this.detail!==0&&bd(this.frustum.setFromProjectionMatrix(f).planes);p&&this.sceneCamera([o[0],o[1],-o[2]-.56],d,d,e,n,!0,1),this.sceneCamera(o,f,d,e,n,p,0),this.vp=f,this.drawActors?.(f,o,a),s.disable(s.DEPTH_TEST),this.scenes[i].use(),this.bind(6,this.color.rgb),s.generateMipmap(s.TEXTURE_2D),this.bind(7,this.color.depth);let m=f.elements,[x,_,v]=a.uSun,g=m[3]*x+m[7]*_+m[11]*v,y=[(m[0]*x+m[4]*_+m[8]*v)*.5/Math.max(g,1e-4)+.5,(m[1]*x+m[5]*_+m[9]*v)*.5/Math.max(g,1e-4)+.5,g];this.post({...a,uNear:l,uPix:[1/this.canvas.width,1/this.canvas.height],uLens:y,uTanFov:c,uTone:1,uFrame:n*24}),this.fullscreen()}render(t,e,n,i,s,a=!1){let o=this.gl,l=e!==n,c=[...t.eye,...t.at,t.fov,this.light,this.options.uReal].join(","),h=(u,f)=>{let d=c+"_"+u;(!a||this.state[f]!==d)&&(this.layer(t,u,s,f),this.state[f]=d)};h(e,0),l&&h(n,1),o.disable(o.DEPTH_TEST),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,this.canvas.width,this.canvas.height),this.bind(9,this.scenes[0].rgb),this.bind(10,this.scenes[l?1:0].rgb),this.wipe({...this.options,uProgress:l?i:0,uAspect:this.aspect,uEdgeTint:Td[n]}),this.fullscreen()}};function xc(r,t){let e=new Uint8Array;function n(i,s,a){let o=s*a;e.length<o&&(e=new Uint8Array(o));let l=t.subarray(i,i+o);if(l.length!==o)throw Error("场景数据不完整");for(let h=0;h<a;h++)for(let u=0,f=h;u<s;u++,f+=a)e[f]=l[s*h+u];let c=new DataView(e.buffer);if(a===28)for(let h=0;h<o;h+=28)for(let u=0;u<20;u+=4)c.setFloat32(h+u,c.getInt32(h+u,!0)/(u<12?4096:65536),!0);else{let h=0;for(let u=0;u<o;u+=2)h=h+c.getUint16(u,!0)&65535,c.setUint16(u,h,!0)}l.set(e.subarray(0,o))}for(let i of r.meshes){n(i.offset,i.verts,28),n(i.offset+i.verts*28,i.tris*3,2);for(let[s,a]of i.lod)n(s,a,2)}}var ie=Uint8Array,hi=Uint16Array,Ed=Int32Array,vc=new ie([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),yc=new ie([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ad=new ie([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_c=function(r,t){for(var e=new hi(31),n=0;n<31;++n)e[n]=t+=1<<r[n-1];for(var i=new Ed(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)i[s]=s-e[n]<<5|n;return{b:e,r:i}},Mc=_c(vc,2),Sc=Mc.b,Rd=Mc.r;Sc[28]=258,Rd[258]=28;var bc=_c(yc,0),Cd=bc.b,my=bc.r,Xa=new hi(32768);for(st=0;st<32768;++st)Xe=(st&43690)>>1|(st&21845)<<1,Xe=(Xe&52428)>>2|(Xe&13107)<<2,Xe=(Xe&61680)>>4|(Xe&3855)<<4,Xa[st]=((Xe&65280)>>8|(Xe&255)<<8)>>1;var Xe,st,Hi=(function(r,t,e){for(var n=r.length,i=0,s=new hi(t);i<n;++i)r[i]&&++s[r[i]-1];var a=new hi(t);for(i=1;i<t;++i)a[i]=a[i-1]+s[i-1]<<1;var o;if(e){o=new hi(1<<t);var l=15-t;for(i=0;i<n;++i)if(r[i])for(var c=i<<4|r[i],h=t-r[i],u=a[r[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Xa[u]>>l]=c}else for(o=new hi(n),i=0;i<n;++i)r[i]&&(o[i]=Xa[a[r[i]-1]++]>>15-r[i]);return o}),Wi=new ie(288);for(st=0;st<144;++st)Wi[st]=8;var st;for(st=144;st<256;++st)Wi[st]=9;var st;for(st=256;st<280;++st)Wi[st]=7;var st;for(st=280;st<288;++st)Wi[st]=8;var st,wc=new ie(32);for(st=0;st<32;++st)wc[st]=5;var st;var Id=Hi(Wi,9,1);var Pd=Hi(wc,5,1),Ha=function(r){for(var t=r[0],e=1;e<r.length;++e)r[e]>t&&(t=r[e]);return t},ye=function(r,t,e){var n=t/8|0;return(r[n]|r[n+1]<<8)>>(t&7)&e},Wa=function(r,t){var e=t/8|0;return(r[e]|r[e+1]<<8|r[e+2]<<16)>>(t&7)},Dd=function(r){return(r+7)/8|0},Ld=function(r,t,e){return(t==null||t<0)&&(t=0),(e==null||e>r.length)&&(e=r.length),new ie(r.subarray(t,e))};var Ud=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],_e=function(r,t,e){var n=new Error(t||Ud[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,_e),!e)throw n;return n},Nd=function(r,t,e,n){var i=r.length,s=n?n.length:0;if(!i||t.f&&!t.l)return e||new ie(0);var a=!e,o=a||t.i!=2,l=t.i;a&&(e=new ie(i*3));var c=function(pe){var gt=e.length;if(pe>gt){var rt=new ie(Math.max(gt*2,pe));rt.set(e),e=rt}},h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,p=t.d,m=t.m,x=t.n,_=i*8;do{if(!d){h=ye(r,u,1);var v=ye(r,u+1,3);if(u+=3,v)if(v==1)d=Id,p=Pd,m=9,x=5;else if(v==2){var C=ye(r,u,31)+257,w=ye(r,u+10,15)+4,T=C+ye(r,u+5,31)+1;u+=14;for(var P=new ie(T),E=new ie(19),A=0;A<w;++A)E[Ad[A]]=ye(r,u+A*3,7);u+=w*3;for(var L=Ha(E),N=(1<<L)-1,S=Hi(E,L,1),A=0;A<T;){var R=S[ye(r,u,N)];u+=R&15;var g=R>>4;if(g<16)P[A++]=g;else{var I=0,U=0;for(g==16?(U=3+ye(r,u,3),u+=2,I=P[A-1]):g==17?(U=3+ye(r,u,7),u+=3):g==18&&(U=11+ye(r,u,127),u+=7);U--;)P[A++]=I}}var V=P.subarray(0,C),G=P.subarray(C);m=Ha(V),x=Ha(G),d=Hi(V,m,1),p=Hi(G,x,1)}else _e(1);else{var g=Dd(u)+4,y=r[g-4]|r[g-3]<<8,M=g+y;if(M>i){l&&_e(0);break}o&&c(f+y),e.set(r.subarray(g,M),f),t.b=f+=y,t.p=u=M*8,t.f=h;continue}if(u>_){l&&_e(0);break}}o&&c(f+131072);for(var Z=(1<<m)-1,J=(1<<x)-1,ct=u;;ct=u){var I=d[Wa(r,u)&Z],it=I>>4;if(u+=I&15,u>_){l&&_e(0);break}if(I||_e(2),it<256)e[f++]=it;else if(it==256){ct=u,d=null;break}else{var Ft=it-254;if(it>264){var A=it-257,Ht=vc[A];Ft=ye(r,u,(1<<Ht)-1)+Sc[A],u+=Ht}var Pe=p[Wa(r,u)&J],Ue=Pe>>4;Pe||_e(3),u+=Pe&15;var G=Cd[Ue];if(Ue>3){var Ht=yc[Ue];G+=Wa(r,u)&(1<<Ht)-1,u+=Ht}if(u>_){l&&_e(0);break}o&&c(f+131072);var Ne=f+Ft;if(f<G){var Pt=s-G,Wt=Math.min(G,Ne);for(Pt+f<0&&_e(3);f<Wt;++f)e[f]=n[Pt+f]}for(;f<Ne;++f)e[f]=e[f-G]}}t.l=d,t.p=ct,t.b=f,t.f=h,d&&(h=1,t.m=m,t.d=p,t.n=x)}while(!h);return f!=e.length&&a?Ld(e,0,f):e.subarray(0,f)};var Fd=new ie(0);var Od=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&_e(6,"invalid gzip data");var t=r[3],e=10;t&4&&(e+=(r[10]|r[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!r[e++]);return e+(t&2)},Bd=function(r){var t=r.length;return(r[t-4]|r[t-3]<<8|r[t-2]<<16|r[t-1]<<24)>>>0};function Tc(r,t){var e=Od(r);return e+8>r.length&&_e(6,"invalid gzip data"),Nd(r.subarray(e,-8),{i:2},t&&t.out||new ie(Bd(r)),t&&t.dictionary)}var zd=typeof TextDecoder<"u"&&new TextDecoder,kd=0;try{zd.decode(Fd,{stream:!0}),kd=1}catch{}function Ec(r){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(r);let t=atob(r),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}async function Ac(r){if(typeof DecompressionStream<"u"){let t=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(t).arrayBuffer())}return Tc(r)}function Vd(r){return new Promise((t,e)=>{let n=document.createElement("script");n.src=r,n.onload=t,n.onerror=()=>e(Error("未找到东校区地图数据")),document.head.appendChild(n)})}async function Gd(r,t){let e=[],n=0,i=0,s=0,a=!1;for(;;)try{let o={};n&&!a&&(o.Range="bytes="+n+"-");let l=await fetch(r,{headers:o,cache:"force-cache"});if(a=!!l.headers.get("content-encoding"),l.status===206){let u=/\/(\d+)\s*$/.exec(l.headers.get("content-range")||"");u&&(i=+u[1])}else if(l.ok)n&&(e=[],n=0),i=+l.headers.get("content-length")||0;else throw Error("HTTP "+l.status);if(l.body){let u=l.body.getReader();for(;;){let f,d=new Promise((x,_)=>{f=setTimeout(()=>{try{u.cancel()}catch{}_(Error("下载停滞"))},2e4)}),p;try{p=await Promise.race([u.read(),d])}finally{clearTimeout(f)}if(p.done)break;e.push(p.value),n+=p.value.length;let m=i?Math.min(.999,n/i):0;t(m*.5,"正在下载校园数据　"+(i?Math.floor(Math.min(.99,n/i)*100)+"% · ":"")+(n/1048576).toFixed(1)+(i?" / "+(i/1048576).toFixed(1)+" MB":" MB"))}}else{let u=new Uint8Array(await l.arrayBuffer());e=[u],n=u.length}let c=new Uint8Array(n),h=0;for(let u of e)c.set(u,h),h+=u.length;return c}catch(o){if(s++,a&&(e=[],n=0),s>=4)throw Error("校园数据下载失败："+(o&&o.message||o)+"，请检查网络后刷新重试");await new Promise(l=>setTimeout(l,600*s))}}async function Hd(r){if(window.CAMPUS_BYTES){let t=window.CAMPUS_BYTES;return delete window.CAMPUS_BYTES,{bytes:Ec(t),layers:1}}if(location.protocol==="file:"){if(await Vd("assets/east.js"),!window.CAMPUS_BYTES)throw Error("未找到东校区地图数据");let t=window.CAMPUS_BYTES;return delete window.CAMPUS_BYTES,{bytes:Ec(t),layers:1}}return{bytes:await Gd("assets/east.bin",r),layers:2}}async function Rc(r=()=>{}){let t=await Hd(r);r(.5,"正在解压校园数据");let e=await Ac(t.bytes);t.layers===2&&(e=await Ac(e)),r(.62,"正在展开三维场景");let n=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),i=4+n,s=JSON.parse(new TextDecoder().decode(e.subarray(4,i))),a=e.subarray(i);s.compact===3&&xc(s,a),r(.68,"正在载入校园贴图");let o={},l=0,c=Object.entries(s.files);return await Promise.all(c.map(async([h,[u,f,d]])=>{let p=URL.createObjectURL(new Blob([a.subarray(u,u+f)],{type:d})),m=new Image;try{m.src=p,await m.decode(),o[h]=m,l++,r(.68+.32*l/c.length,"正在载入校园贴图　"+l+" / "+c.length)}finally{URL.revokeObjectURL(p)}})),r(1,"正在进入校园"),{meta:s,payload:a,images:o}}function Cc(r,t){if(r>550&&t<-52){let o=6.67*Math.PI/180,l=Math.cos(o),c=Math.sin(o),h=(r-514.5)*l+(t+108.7)*c,u=-(r-514.5)*c+(t+108.7)*l;if(h>47.26&&h<=61.64&&u>=-8&&u<=40)return Math.min(7.64,(h-47.26)*.42/.68)}if(r>=285.4&&r<=292.6&&t>=154.45&&t<157.72)return Math.min(.47,(157.72-t)*.39);let e=Math.hypot(r-198.85,t);if(r<198.85&&r>187.2&&e<11.45)return .12+Math.min(1.5,Math.max(0,(11.45-e)*.32));if(r>183.3&&r<194.8){if(t>34.9&&t<41.99)return Math.min(1.16,(t-34.9)*.3);if(t<-36.1&&t>-41.99)return Math.min(.99,(-t-36.1)*.26)}let n=r-476.8,i=t-115.85,s=n*.99912286-i*.04187565,a=i*.99912286+n*.04187565;return Math.abs(s-8)<5.19&&a>=-30.88&&a<=-25.02?Math.min(2.1,(a+30.88)*.367):r>307.1&&r<322&&Math.abs(t+8.15)<8.6?.148:0}var kt=(r,t,e)=>Math.min(e,Math.max(t,r));var qa=[{name:"玉泉路出",points:[[12,-1.82],[44.06,-1.82],[48.48,-1.54],[51.19,-.19],[52.75,1.83],[54.17,4.67],[59.7,19.36],[76.23,63.65],[79.4,68.23],[83.07,71.9],[92.38,76.46],[98.96,76.18],[391.97,76.18],[474.95,73.88]],width:1.3,loop:!1},{name:"玉泉路回",points:[[475.05,77.52],[392.03,79.82],[99.04,79.82],[91.62,80.14],[80.93,74.9],[76.6,70.57],[72.97,65.35],[56.3,20.64],[50.83,6.13],[49.65,3.77],[48.81,2.69],[47.52,2.04],[43.94,1.82],[12,1.82]],width:1.3,loop:!1},{name:"东苑环线出",points:[[352.12,76.39],[357.2,77.18],[361.23,80.6],[362.61,85.79],[362.61,158.05],[362.17,164.73],[359.3,168.16],[353.07,168.61],[258.88,169.61],[253.3,168.68],[250.27,164.65],[249.39,159.13],[249.39,85.79],[250.78,80.59],[254.39,77.58],[257.72,76.39]],width:1.3,loop:!0},{name:"东苑环线回",points:[[258.28,79.61],[256.01,80.42],[253.62,82.41],[252.61,86.21],[252.61,158.87],[253.33,163.35],[255.1,165.72],[259.12,166.39],[352.93,165.39],[357.7,165.04],[359.03,163.47],[359.39,157.95],[359.39,86.21],[358.37,82.4],[355.8,80.22],[351.88,79.61]],width:1.3,loop:!0},{name:"立德楼后街出",points:[[227.5,71.99],[228.5,-68.01]],width:1.3,loop:!1},{name:"立德楼后街回",points:[[231.5,-67.99],[230.5,72.01]],width:1.3,loop:!1},{name:"乐学园出",points:[[153.62,84],[153.62,168.94],[156.62,212.89]],width:1.3,loop:!1},{name:"乐学园回",points:[[153.38,213.11],[150.38,169.06],[150.38,84]],width:1.3,loop:!1},{name:"环湖西路出",points:[[247.84,-166.18],[253.57,-113.94],[246.65,-76.85],[246.65,54.8],[250.6,70.6]],width:1.3,loop:!1},{name:"环湖西路回",points:[[247.4,71.4],[243.35,55.2],[243.35,-77.15],[250.23,-114.06],[244.56,-165.82]],width:1.3,loop:!1},{name:"东苑餐厅出",points:[[96,168.4],[173.98,168.4],[245.96,166.5]],width:1.3,loop:!1},{name:"东苑餐厅回",points:[[246.04,169.7],[174.02,171.6],[96,171.6]],width:1.3,loop:!1},{name:"东苑北街出",points:[[368.97,165.15],[453.94,163.4],[502.7,160.71],[506.09,159.61],[507.81,157.66],[512.4,145.7],[512.4,96]],width:1.3,loop:!1},{name:"东苑北街回",points:[[515.6,96],[515.6,146.3],[510.59,159.34],[507.91,162.39],[503.3,163.89],[454.06,166.6],[369.03,168.35]],width:1.3,loop:!1},{name:"立新楼出",points:[[88.77,-74.93],[105.88,-77.55],[219,-77.55]],width:1.3,loop:!1},{name:"立新楼回",points:[[219,-74.45],[106.12,-74.45],[89.23,-71.87]],width:1.3,loop:!1},{name:"运动场出",points:[[401.57,51.77],[407.57,13.73],[420.6,-45.36],[426.62,-65.46],[429.54,-73.52],[432.7,-81.41],[433.83,-87.3],[437.57,-103.27],[444.57,-151.26],[452.58,-187.31]],width:1.3,loop:!1},{name:"运动场回",points:[[455.42,-186.69],[447.43,-150.74],[440.43,-102.73],[436.67,-86.7],[435.5,-80.59],[432.26,-72.48],[429.38,-64.54],[423.4,-44.64],[410.43,14.27],[404.43,52.23]],width:1.3,loop:!1},{name:"操场东路",points:[[554.6,65],[562,17],[562,-49],[556,-56.7]],width:1.55,loop:!1},{name:"宿舍内环",points:[[175,205],[181,205.5],[211,214.8],[238,225.8],[241,228.5],[241.4,232],[239,253],[238,256],[235,256.5],[209,247],[174,231],[160,226.8],[157.6,225],[157.1,222],[155.1,210],[155.5,207],[159,205]],width:1.3,loop:!0},{name:"美食街",points:[[250,-177.6],[298,-164],[349,-156],[365,-152.3],[382,-146],[438,-116]],width:1.3,loop:!1}];var ir={flux:[25,30,65],ember:[20,50,0]},Xd=(r,t)=>r.energy>=ir[r.type][t],qe=Math.random,nr=Math.PI,Xi=(r,t,e)=>Math.hypot(e.x-r,e.y-t);function Pc(r,t,e,n,i){let s=n-t,a=i-e,o=Math.min(1,Math.max(0,((r.x-t)*s+(r.y-e)*a)/(s*s+a*a||1)));return Xi(t+o*s,e+o*a,r)}function Et(r,t,e,n,i,s=0){let a={kind:t,x:e.x,y:e.y,z:e.z??.14,yaw:s,radius:n,life:i,age:0,seed:Math.floor(qe()*99999)};return r.fx.push(a),a}function Ya(r,t,e,n,i,s=1,a=null){for(let o=0;o<i;o++){let l=qe()*nr*2,c=(qe()*8+2)*s,h=qe()*s*3;r.debris.push({x:t+h*Math.cos(l),y:e+h*Math.sin(l),z:n+qe()*s*3,vx:Math.cos(l)*c,vy:Math.sin(l)*c,vz:qe()*10+2,magnet:a,size:(.105+qe()*.39)*s,life:1.5+qe()*1.7,rot:qe()*nr,color:[4535093,9142401,14008743,10056291,3356226][o%5]})}r.debris.length>440&&r.debris.splice(0,r.debris.length-440)}function hn(r,t,e,n,i,s=e,a=n){let o=r.damage.strike(e,n,i,s,a,t===r.player,t.type==="ember"?2:1);if(r.traffic?.damage(t,h=>Pc(h,e,n,s,a)<=i+(h.kind==="car"?1:.35)),!o)return;t===r.player&&r.crime();let l=Math.max(1,Math.min(3,i*.32)),c=Math.min(12,1+Math.floor(Math.hypot(e-s,n-a)/8));for(let h=1;h<=c;h++){let u=h/c;Ya(r,e+u*(s-e),n+u*(a-n),.25,Math.min(32,Math.ceil(Math.sqrt(o)/c)+3),l)}i>4&&(r.shake=Math.max(r.shake,Math.min(.44,.05+i*.013)))}function Za(r,t,e){let n=e.master||e;return!(t===n||t.master===n||t===e||t.hp<=0||(e.type==="guard"||e.type==="npc")&&t!==r.player)}function qd(r,t){t.awake=!0,Et(r,"lava",t,50,2.6,t.yaw),hn(r,t,t.x,t.y,50);let e=r.beastFor(t);e.life=18,e.master=t,e.yaw=t.yaw+Math.PI;for(let n=0;n<18;n++){let i=n*2*nr/18;Ya(r,t.x+25*Math.cos(i),t.y+25*Math.sin(i),.2,8,2)}r.flash=.34,r.notify((t===r.player?"":"强敌  /  ")+"灶开  //  巨像降临"),ui(r,t,t.x,t.y,50,310)}function Ye(r,t,e,n){if(!Za(r,t,n)||t.inv>0)return;let i=r.player;if((n.master||n)===i&&r.crime(),t===i&&(t.inv=.4,r.red=.36,r.shake=Math.max(.15,r.shake)),t.hp=Math.max(0,t.hp-e),t.hit=1,Et(r,"hit",{x:t.x,y:t.y,z:t.z+1.24},1.15,.28),t.hp<=0){t===i?(i.hp=i.max,i.revived=i.type==="flux",i.inv=3,i.awake=!1,i.energy=100,i.streak=i.chainTime=0,r.revivals++,r.notify(i.revived?r.playerName+"  //  断层重生":"原地复活  //  无敌 3 秒"),Et(r,"burst",i,6,.86)):t===r.rival?(r.rival=null,r.won=!0,r.notify("决战胜利  //  强敌已击败","won"),Et(r,"burst",t,12,1.1)):t.type==="guard"&&r.kills++;return}t.type==="ember"&&t.hp<t.max*.4&&!t.awake&&qd(r,t)}function ui(r,t,e,n,i,s,a=e,o=n,l=null){for(let c of r.entities)!Za(r,c,t)||l?.has(c)||Pc(c,e,n,a,o)>i||(l?.add(c),Ye(r,c,t.boss&&c===r.player?Math.round(s*.32):s,t))}function Ic(r,t,e,n,i,s,a){let o=Et(r,e,{x:t.x+Math.cos(a)*1.3,y:t.y+Math.sin(a)*1.3,z:t.z+1.42},s,n/i,a);return o.src=t,o.speed=i,o.seen=new Set,o}function fi(r,t,e=r.player){let n=e===r.player,i=e.type==="flux";if(!(i||e.type==="ember")||e.hp<=0||!Number.isInteger(t)||t<0||t>2)return!1;if(t===2&&(!i||e.hp>=e.max*.5))return n&&r.notify(i?"生命低于 50% 后可释放":"生命低于 40% 时自动觉醒"),!1;if(!Xd(e,t))return n&&r.notify("能量不足　·　体术命中恢复 15%"),!1;e.energy-=ir[e.type][t],e.regenDelay=1.1;let s=n?r.yaw:e.yaw,a=Math.cos(s),o=Math.sin(s);if(e.cast=1,e.yaw=s,n&&(r.shake=.1),i&&t===0){let l=e.boss?Math.min(35,Xi(e.x,e.y,r.player)):Math.max(6,Math.min(44,2.05/Math.tan(Math.max(.04,-r.pitch))+1));for(let f=1;f<l;f+=.6)if(!r.nav.canStand([e.x+f*a,e.y+f*o])){l=f;break}let c=e.x+a*l,h=e.y+o*l,u=Et(r,"blue",{x:c,y:h,z:e.z+2.6},17,1.85,s);u.src=e,u.from=e.type;for(let f=0;f<20;f++){let d=f*nr/10;Ya(r,c+Math.cos(d)*14,h+Math.sin(d)*14,1,3,.9,u)}n&&r.crime()}else if(i&&t===1)Ic(r,e,"red",160,65,2,s);else if(i)Ic(r,e,"purple",220,76,7,s),r.flash=.26,r.shake=.42,n&&r.notify("茈  //  贯穿");else if(t===0){let l=e.x+a*120,c=e.y+o*120;Et(r,"cut",{x:e.x,y:e.y,z:e.z+1.2},120,.68,s),hn(r,e,e.x,e.y,3,l,c),ui(r,e,e.x,e.y,3,72,l,c)}else Et(r,"domain",e,40,2.1,s),hn(r,e,e.x,e.y,40),ui(r,e,e.x,e.y,40,135),r.flash=.16,n&&r.notify("伏魔御厨子  //  半径 40 m");return!0}function Dc(r,t){for(let e of[...r.fx]){let n=Math.min(e.life-e.age,t);if(e.age+=t,e.speed){let i=e.x,s=e.y,a=e.kind==="purple",o=a?15:5.8;e.x+=Math.cos(e.yaw)*e.speed*n,e.y+=Math.sin(e.yaw)*e.speed*n,hn(r,e.src,i,s,o,e.x,e.y),ui(r,e.src,i,s,o,a?180:85,e.x,e.y,e.seen),a&&e.age>=e.life&&(Et(r,"burst",e,45,1.45),hn(r,e.src,e.x,e.y,45),ui(r,e.src,e.x,e.y,45,160,e.x,e.y,e.seen))}else if(e.kind==="blue"){for(let i of r.entities){if(!Za(r,i,e.src)||Xi(e.x,e.y,i)>e.radius)continue;let s=1-Math.exp(-2.8*t);r.move(i,(e.x-i.x)*s,(e.y-i.y)*s)}if(r.traffic)for(let i of r.traffic.cars)i===r.traffic.ride||Xi(e.x,e.y,i)>e.radius||(i.driver=!1,i.speed=0,i.life=2,i.lane=null,i.x+=(e.x-i.x)*Math.min(1,t*2.2),i.y+=(e.y-i.y)*Math.min(1,t*2.2),i.fly=Math.min(2,(i.fly||0)+t*2.6));e.age>=e.life&&(hn(r,e.src,e.x,e.y,e.radius),ui(r,e.src,e.x,e.y,e.radius,98),Et(r,"burst",e,14,.6))}}r.fx=r.fx.filter(e=>e.age<e.life);for(let e of r.debris)if(e.life-=t,e.rot+=t*4,e.magnet){let n=e.magnet,i=1-Math.exp(-2.7*t);e.x+=(n.x-e.x)*i,e.y+=(n.y-e.y)*i,e.z+=(n.z-e.z)*i,Xi(n.x,n.y,e)<.48&&(e.life=0)}else e.x+=t*e.vx,e.y+=t*e.vy,e.vz-=26*t,e.z+=t*e.vz,e.z<e.size*.3&&(e.z=e.size*.3,e.vz=Math.abs(e.vz)*.32,e.vx*=.65,e.vy*=.65,e.rot-=t*4);r.debris=r.debris.filter(e=>e.life>0)}var rr=Math.PI,sr=Math.random,Me=(r,t)=>Math.hypot(r.x-t.x,r.y-t.y),Ja=(r,t,e)=>r+kt(t-r,-e,e),$a=qa.map((r,t)=>{let e=0,n=r.loop?[...r.points,r.points[0]]:[...r.points],i=!r.loop&&t<18?t^1:null,s=0;if(i!==null){let[o,l]=n.at(-1),[c,h]=qa[i].points[0],u=(o-c)/2,f=(l-h)/2,d=o-u,p=l-f;for(let m=1;m<=14;m++){let x=m*rr/14,_=Math.cos(x),v=Math.sin(x);n.push([d+u*_-f*v,p+u*v+f*_])}s=rr*Math.hypot(u,f)}let a=n.slice(1).map(([o,l],c)=>{let[h,u]=n[c],f=Math.hypot(o-h,l-u),d=Math.atan2(l-u,o-h);return e+=f,{x:h,y:u,start:e-f,end:e,yaw:d}});return{id:t,length:e,legs:a,loop:r.loop,next:i,turn:s}});function Lc(r,t){let e=r.legs.find(i=>i.end>=t)||r.legs.at(-1),n=t-e.start;return{x:e.x+Math.cos(e.yaw)*n,y:e.y+Math.sin(e.yaw)*n,yaw:e.yaw}}function Uc(r,t,e,n,i){return{kind:r,x:t,y:e,yaw:n,variant:i,speed:0,steer:0,spin:0,braking:!1,driver:!1,dead:!1,stuck:0,life:55,wait:0}}var ar=class{constructor(t){this.g=t,this.cars=[],this.ride=null,this.serial=0,this.timer=0,this.personal=Uc("bike",12.45,-4.76,0,0),this.personal.own=!0,this.cars.push(this.personal);for(let e of $a){let n=Math.ceil(e.length/54);for(let i=0;i<n;i++){let s=e.id===0?12+i*52:e.id===1?e.length-23-i*54:(i+.36+sr()*.32)*e.length/n;s<0||s>e.length-4||this.add(e,s,e.id===19||i%2===e.id%2?"bike":"car")}}}add(t,e,n){let i=Lc(t,e);if(Me(this.g.player,i)<8||this.cars.some(a=>Me(a,i)<6))return!1;let s=Uc(n,i.x,i.y,i.yaw,1+this.serial++%6);return Object.assign(s,{lane:t,s:e,driver:!0,cruise:n==="bike"?5+sr()*2.1:8+sr()*3,speed:4.8}),this.cars.push(s),!0}closest(){if(this.ride)return this.ride;let t=this.g,e=t.player,n=null,i=1/0;for(let s of this.cars){if(s.dead||s.fly)continue;let a=Me(s,e);a<i&&a<(s.kind==="car"?3.85:2.85)&&t.route.clear(e.x,e.y,s.x,s.y)&&(n=s,i=a)}return n}side(t){for(let e of[1.62,2.35,3.25,4])for(let n of[1,-1,1.6,-1.6,0,2]){let i=t.x+e*Math.cos(t.yaw+n*rr/2),s=t.y+e*Math.sin(t.yaw+n*rr/2);if(this.g.nav.canStand([i,s])&&this.g.route.clear(t.x,t.y,i,s))return[i,s]}return[t.x,t.y]}summon(){let t=this.personal,e=this.g,n=e.player;if(this.ride)return;let i,s;for(let a=0;a<18&&([i,s]=e.nearby(n,1.9,2.38,e.yaw-.64+a*.76),!(e.route.clear(n.x,n.y,i,s)&&!this.cars.some(o=>o!==t&&!o.dead&&Me(o,{x:i,y:s})<(o.kind==="car"?2.65:1.25))));a++);Object.assign(t,{x:i,y:s,yaw:e.yaw,fly:0,dead:!1,speed:0,steer:0,braking:!1}),this.cars.includes(t)||this.cars.push(t),e.notify("电瓶车已送达　·　G 骑行")}exit(t=!1){let e=this.ride;if(!e)return;let n=this.g,i=n.player;this.ride=null,e.speed=0,e.steer=0,e.life=65,[i.x,i.y]=this.side(e),i.base=i.z=n.damage.floor(i.x,i.y),i.yaw=n.yaw,t||n.notify("已下车")}use(){if(this.ride)return this.exit(),!0;let t=this.closest(),e=this.g,n=e.player;if(!t)return e.notify("靠近车辆按 G　·　B 召回电瓶车"),!1;if(t.driver){let i=e.addBystander(...this.side(t),t.variant+3);i.anger=t.kind==="car"?11:7,i.activity="fight",t.driver=!1,e.crime(),e.alert(t,13),e.notify("抢车引起警觉　·　车主正在追赶")}return this.ride=t,t.lane=null,t.speed=0,t.braking=!1,n.x=t.x,n.y=t.y,n.yaw=e.yaw=t.yaw,e.pitch=-.17,n.vz=n.lift=0,n.punch=0,n.guard=!1,n.streak=0,n.base=n.z=e.damage.floor(n.x,n.y),!0}damage(t,e){for(let n of this.cars)n.dead||n===this.ride&&t===this.g.player||!e(n)||(n===this.ride&&this.exit(!0),n.dead=!0,t===this.g.player&&this.g.crime(),Et(this.g,"hit",{x:n.x,y:n.y,z:.8},2.2,.42))}blocked(t,e,n){if(this.ride&&t===this.g.player||t.lift>.86)return!1;for(let i of this.cars){if(i.dead||i.fly||Math.abs(i.x-e)>2.65||Math.abs(i.y-n)>2.65)continue;let s=i.kind==="car",a=s?2.33:1.02,o=s?1.08:.44,l=Math.cos(i.yaw),c=Math.sin(i.yaw),h=(f,d)=>Math.max(Math.abs((f-i.x)*l+(d-i.y)*c)/a,Math.abs((f-i.x)*c-(d-i.y)*l)/o),u=h(e,n);if(u<1&&u<h(t.x,t.y))return!0}return!1}fits(t,e,n,i){let s=t.kind==="car",a=s?1.68:.55,o=s?.56:0,l=Math.cos(i),c=Math.sin(i);for(let h of[-a,0,a])for(let u of s?[-o,0,o]:[0])if(!this.g.nav.canStand([e+l*h-c*u,n+c*h+l*u]))return!1;return!0}drive(t,e){let n=this.g,i=n.player,s=this.ride,a=s.kind==="car",o=e.forward||0,l=e.left||0;s.braking=!!e.brake||o*s.speed<0;let c=a?e.run?29:20:e.run?15:10.8;s.speed=Ja(s.speed,e.brake?0:o<0?-6:o*c,t*(s.braking?24:o?a?11:8:4.3)),s.steer=Ja(s.steer,.51*l,t*3.8);let h=s.yaw+t*s.steer*kt(s.speed/(a?2.52:1.31),-3.5,3.5)/(1+Math.abs(s.speed)*.025),u=s.x+Math.cos(h)*s.speed*t,f=s.y+Math.sin(h)*s.speed*t,d=this.cars.find(p=>p!==s&&!p.dead&&Me(p,{x:u,y:f})<(a?1.57:.54)+(p.kind==="car"?1.57:.54)&&Me(p,{x:u,y:f})<Me(p,s));if(this.fits(s,u,f,h)&&!d?(s.yaw=h,s.x=u,s.y=f):(Math.abs(s.speed)>4&&(n.shake=.21,n.impact?.(1),d&&n.crime()),s.speed*=-.18),e.look||(n.yaw+=Math.atan2(Math.sin(s.yaw-n.yaw),Math.cos(s.yaw-n.yaw))*(1-Math.exp(-6*t))),i.x=s.x,i.y=s.y,i.yaw=s.yaw,Math.abs(s.speed)>3)for(let p of n.entities){if(p===i||p.hp<=0||p.inv>0||p.master===i||Me(s,p)>(a?1.85:.98))continue;Ye(n,p,Math.round(Math.abs(s.speed)*(a?3:1.8)),i),p.inv=.86;let m=Math.atan2(p.y-s.y,p.x-s.x);n.move(p,Math.cos(m)*1.4,Math.sin(m)*1.4),n.alert(p,14),s.speed*=.77,n.shake=.14}}update(t,e){let n=this.g,i=n.player;this.ride&&this.drive(t,e);for(let s of this.cars){if(s.dead)continue;if(s.spin+=s.speed*t/(s.kind==="car"?.33:.285),!s.driver){!s.own&&s!==this.ride&&(s.life-=t)<0&&Me(i,s)>46&&(s.dead=!0);continue}let a=Me(s,i)<64,o=Math.cos(s.yaw),l=Math.sin(s.yaw),c=s.cruise;if(s.lane.turn&&(c=Math.min(c,2.55+Math.max(0,s.lane.length-s.lane.turn-s.s)*1.4)),a){let f=(d,p)=>{let m=d.x-s.x,x=d.y-s.y,_=m*o+x*l;_>0&&_<14&&Math.abs(m*l-x*o)<(s.kind==="car"?1.32:.83)&&(c=Math.min(c,Math.max(0,(_-p)*1.5)))};this.ride||f(i,s.kind==="car"?3.1:1.85);for(let d of this.cars)d!==s&&!d.dead&&f(d,(s.kind==="car"?2.2:1.23)+(d.kind==="car"?2.3:1.2));for(let d of n.entities)d!==i&&d.hp>0&&f(d,s.kind==="car"?2.65:1.35)}if(s.braking=c<s.speed-.2,s.speed=Ja(s.speed,c,t*(s.braking?14:4)),s.stuck=s.speed<.25?s.stuck+t:0,s.stuck>14&&Me(s,i)>25){s.dead=!0;continue}if(s.s+=t*s.speed,s.s>=s.lane.length)if(s.lane.loop)s.s%=s.lane.length;else if(s.lane.next!==null)s.s-=s.lane.length,s.lane=$a[s.lane.next];else{a?(s.driver=!1,s.lane=null,s.speed=0,s.life=15,n.addBystander(...this.side(s),s.variant)):s.dead=!0;continue}let h=Lc(s.lane,s.s);s.x=h.x,s.y=h.y;let u=Math.atan2(Math.sin(h.yaw-s.yaw),Math.cos(h.yaw-s.yaw));s.steer=kt(u,-.45,.45),s.yaw+=kt(u,-4*t,4*t)}if(this.cars=this.cars.filter(s=>!s.dead),!((this.timer-=t)>0)){this.timer=1.8;for(let s of $a){if(this.cars.filter(l=>l.lane===s).length>=Math.ceil(s.length/52))continue;let o=s.id===19||sr()<.52?"bike":"car";if(!this.add(s,0,o)){for(let l of[19,38,74,122])if(l<s.length-8&&this.add(s,l,o))break}}}}};var Nc=Math.PI*2,or=(r,t,e)=>r<t?t:r>e?e:r,Fc=r=>Math.atan2(Math.sin(r),Math.cos(r));function Yd(r,t,e,n){if(!r.nav.canStand([e,n]))return!1;for(let i=1;i<=3;i++){let s=i/4;if(!r.nav.canStand([t.x+(e-t.x)*s,t.y+(n-t.y)*s]))return!1}return!0}function qi(r,t,e,n,i){for(let s=0;s<12;s++){let a;n!==void 0?a=Math.atan2(t.y-i,t.x-n)+(Math.random()-.5)*1.5:Math.hypot(t.x-t.home[0],t.y-t.home[1])>30||Math.random()<.45?a=Math.atan2(t.home[1]-t.y,t.home[0]-t.x)+(Math.random()-.5)*1.6:a=Math.random()*Nc;let o=6+Math.random()*16,l=t.x+Math.cos(a)*o,c=t.y+Math.sin(a)*o;if(Yd(r,t,l,c))return e.tx=l,e.ty=c,!0}if(n!==void 0){let s=Math.atan2(t.y-i,t.x-n);e.tx=t.x+6*Math.cos(s),e.ty=t.y+6*Math.sin(s)}return!1}function Zd(r,t,e){let n=0,i=0,s=!1,a=r.traffic&&r.traffic.cars;if(!a)return{ax:n,ay:i,stop:s};for(let o of a){if(o.dead||!o.speed||Math.abs(o.x-t.x)>18||Math.abs(o.y-t.y)>18)continue;let l=Math.cos(o.yaw),c=Math.sin(o.yaw),h=-c,u=l,f=t.x-o.x,d=t.y-o.y,p=f*l+d*c,m=o.kind==="bike",x=m?.7:1.3;if(p<-2||p>(m?9:15))continue;let _=f*h+d*u;if(Math.abs(_)>x+2.6)continue;let v=p/Math.max(o.speed,.6);if(v>2.4)continue;let g=1-v/2.4,y=_>=0?1:-1;Math.abs(_)<.12&&(y=e.cside||(e.cside=Math.random()<.5?1:-1)),n+=h*y*g*3,i+=u*y*g*3,v<.55&&Math.abs(_)<x+.35&&(s=!0)}return{ax:n,ay:i,stop:s}}function Ka(r,t,e,n,i,s,a){let o=Math.hypot(n,i);if(o<1e-4)return 0;n/=o,i/=o;let l=Zd(r,t,e),c,h;l.stop?(c=l.ax,h=l.ay):(c=n+l.ax,h=i+l.ay);for(let x of r.entities){if(x===t||x.hp<=0||Math.abs(x.x-t.x)>1.1||Math.abs(x.y-t.y)>1.1)continue;let _=x.x-t.x,v=x.y-t.y,g=Math.hypot(_,v);if(g<.02||g>1.1)continue;let y=(1.1-g)*1.45/g,M=(n*v-i*_>0?1:-1)*.48;c+=(-_+M*v)*y,h+=(-v-M*_)*y}let u=Math.hypot(c,h);if(u<.05)return 0;c/=u,h/=u;let f=null;for(let x of[0,.65,-.65,1.25,-1.25]){let _=Math.cos(x),v=Math.sin(x),g=c*_-h*v,y=c*v+h*_;if(r.nav.canStand([t.x+g*s*a,t.y+y*s*a])){f=[g,y];break}}if(!f)return e.stuck=(e.stuck||0)+a,e.stuck>.4&&(e.stuck=0,e.tx=null),0;let d=f[0],p=f[1];t.yaw+=or(Fc(Math.atan2(p,d)-t.yaw),-9*a,9*a);let m=r.move(t,d*s*a,p*s*a);return m<s*a*.4?(e.stuck=(e.stuck||0)+a,e.stuck>.5&&(e.stuck=0,e.tx=null)):e.stuck=0,m}function Jd(r,t,e){let n=t.variant%6,i=or(.14+(n===2||n===0?.14:n===5?-.08:0),.05,.34),s=Math.random();s<.5&&qi(r,t,e)?(e.act="walk",e.timer=4+Math.random()*8):s<.5+i?(e.act="phone",e.timer=3+Math.random()*5):s<.63+i?(e.act="look",e.timer=2+Math.random()*3,e.lookBase=t.yaw,e.lookPhase=Math.random()*Nc):(e.act="idle",e.timer=1+Math.random()*2.5),t.activity=e.act}function Oc(r,t,e){e=or(e>0?e:.016,.001,.1);let n=t.brain||(t.brain={timer:0,act:"idle",stuck:0}),i=r.player,s=i.x-t.x,a=i.y-t.y,o=Math.hypot(s,a);if(t.anger>0){if(t.hp>0&&o<65){t.activity="fight",t.yaw+=or(Fc(Math.atan2(a,s)-t.yaw),-6*e,6*e),r.meleeEnemy(t,e),t.anger=Math.max(0,t.anger-e),t.anger<=0&&(t.panic=Math.max(t.panic,4),n.fttl=0,n.timer=0);return}t.anger=Math.max(0,t.anger-e)}if(o>65){t.panic>0&&(t.panic=Math.max(0,t.panic-e)),n.timer=0;return}let l=.95+.15*(t.variant%6);if(t.panic>0){t.panic=Math.max(0,t.panic-e),t.activity="run",n.fttl=(n.fttl||0)-e,(n.fttl<=0||n.tx==null||Math.hypot(n.tx-t.x,n.ty-t.y)<1.2)&&(qi(r,t,n,i.x,i.y),n.fttl=2+Math.random()*2),Ka(r,t,n,n.tx-t.x,n.ty-t.y,2.5+.12*(t.variant%5),e);return}if(r.wanted>=3&&o<10+(r.wanted-3)*4){let h=r.wanted>=4&&o<14;t.activity=h?"run":"walk",n.fttl=(n.fttl||0)-e,(n.fttl<=0||n.tx==null||Math.hypot(n.tx-t.x,n.ty-t.y)<1.2)&&(qi(r,t,n,i.x,i.y),n.fttl=2+Math.random()*2),Ka(r,t,n,n.tx-t.x,n.ty-t.y,h?2.1:1.35,e),n.timer=0;return}let c=n.act==="walk"&&(n.tx==null||Math.hypot(n.tx-t.x,n.ty-t.y)<.9);if(n.timer-=e,(n.timer<=0||c)&&(c&&n.timer>0&&n.tx!=null?qi(r,t,n)||(n.act="idle",n.timer=1+Math.random()*2,t.activity="idle"):Jd(r,t,n)),n.act==="walk"){if(t.activity="walk",n.tx==null&&!qi(r,t,n)){n.timer=0;return}Ka(r,t,n,n.tx-t.x,n.ty-t.y,l,e)}else n.act==="phone"?(t.activity="phone",t.yaw+=Math.sin((r.time||0)*.8+(n.lookPhase||0))*.2*e):n.act==="look"?(t.activity="look",t.yaw=n.lookBase+Math.sin((r.time||0)*1.2+(n.lookPhase||0))*1.1):t.activity="idle"}var cr=(r,t)=>Math.hypot(r.x-t.x,r.y-t.y),$d=["刺拳","直拳","摆拳","上勾拳"];function Bc(r,t){let e=r.player;t&&!e.guard&&(e.parry=.24,e.punch=0),e.guard=t}function zc(r,t,e,n,i){let s=r.player;if(t.hp<=0||t.inv>0)return;let a=Math.atan2(t.y-s.y,t.x-s.x);s.yaw=a,Ye(r,t,e,s),s.refund=Math.min(15,100-Math.floor(s.energy)),s.energy=Math.min(100,s.energy+15),s.streak=s.chainTime>0?s.streak+1:1,s.chainTime=1.26,s.lastMove=n,r.shake=i>1?.24:.113,r.impact?.(i>1?1.5:.72),r.alert(t,12),t.windup=0,t.type==="npc"&&r.mode===1&&t.hp>0&&(t.variant%3||t.anger>0?t.anger=8:t.panic=6),i>=1&&(t.stun=.62,t.punch=0,Et(r,"hit",{x:t.x,y:t.y,z:t.z+1.12},1.75,.3)),t.vx=Math.cos(a)*i*7,t.vy=Math.sin(a)*i*7,t.hp<=0&&(t.fall=.82,r.fallen.push(t))}function kc(r,t=!1){let e=r.player;if(r.traffic?.ride||e.wait>0||e.guard)return;e.parry=0;let n=e.chainTime>0?e.streak%4:0,i=t||n===3;e.wait=t?.53:i?.444:.252,e.punch=1,e.yaw=r.yaw,e.swing=t?4:n;let s=null,a=t?2.99:2.77;for(let o of r.entities){if(o===e||o.master===e||o.hp<=0||cr(o,e)>=a||Math.abs(e.z-o.z)>2.25)continue;((o.x-e.x)*Math.cos(r.yaw)+(o.y-e.y)*Math.sin(r.yaw)>-.1||cr(o,e)<1.45)&&r.route.clear(e.x,e.y,o.x,o.y)&&(s=o,a=cr(o,e))}if(s){if(a>1.42){let l=Math.min(.51,a-1.42)/a;r.move(e,(s.x-e.x)*l,(s.y-e.y)*l)}let o=t?31+n*7:[13,15,18,31][n];zc(r,s,Math.round(o*(r.powered?1.16:1)),t?n?"终结重拳":"蓄力重拳":$d[n],i?2.45:.19);return}for(let o=.48;o<2.4;o+=.24){let l=e.x+o*Math.cos(r.yaw),c=e.y+o*Math.sin(r.yaw);if(!r.nav.canStand([l,c])&&r.nav._near(l,c).some(h=>!r.nav.permanent.has(h)&&r.nav._closest(l,c,r.nav.polys[h]).d<.44)){hn(r,e,l,c,t?2.5:1.65),Et(r,"hit",{x:l,y:c,z:e.z+1},1,.35);break}}}function Vc(r,t,e){let n=r.player,i=cr(t,n),s=t.type==="beast"?2.3:r.traffic?.ride?.kind==="car"?2.5:1.58;if(!(i>80)){if(t.windup>0){if(t.windup-=e,t.windup>0||(t.punch=1,t.wait=1.08+Math.random()*.6,i>s+.47||n.inv>0||!r.route.clear(t.x,t.y,n.x,n.y)))return;let a=t.type==="beast"?34:t.type==="npc"?6:8;n.parry>0&&!r.traffic?.ride?(n.swing=5,n.punch=1,n.inv=.45,n.parry=0,n.wait=.23,zc(r,t,44,"精准防反",2.75),r.flash=.14,Et(r,"burst",{x:n.x,y:n.y,z:n.z+1},2.4,.32)):n.guard?(Ye(r,n,Math.ceil(a*.18),t),r.red=.06,n.hit=.16,r.blockTime=.58,r.impact?.(.52)):(Ye(r,n,a,t),n.chainTime=0,n.streak=0,r.impact?.(.84));return}if(i>s){r.pursue(t,n,t.type==="guard"?4.6+r.wanted*.28:t.type==="beast"?9:4.4,e);return}t.wait<=0&&r.route.clear(t.x,t.y,n.x,n.y)&&(t.windup=t.type==="beast"?.6:.41,t.yaw=Math.atan2(n.y-t.y,n.x-t.x))}}var Kd=Date.UTC(2025,8,1),jd=["周日","周一","周二","周三","周四","周五","周六"],Qd=[{start:480,end:570},{start:600,end:690},{start:840,end:930},{start:960,end:1050},{start:1140,end:1230},{start:1260,end:1350}],tp={lide:"A",lixin:"B",lexue:"C",deyi:"D",renhe:"E",court:"G",track:"T",hall:"H"},ep={lide:["高等数学","线性代数","概率论与数理统计","大学物理","大学化学","数学分析","运筹学","统计学"],lixin:["程序设计基础","数据结构","算法设计与分析","计算机组成原理","操作系统","计算机网络","数据库系统","软件工程","人工智能导论","数字逻辑","编译原理","信号与系统","自动控制原理","工程制图","电路原理","材料科学基础","流体力学"],lexue:["大学英语","英语视听说","翻译实践","学术写作","经济学原理","管理学","会计学基础","金融学导论","新闻传播学","中国近现代史纲要","思想道德与法治","法学导论","社会学概论","哲学导论","逻辑学","创新创业基础","职业生涯规划","交际礼仪"],deyi:["音乐鉴赏","美术鉴赏","设计思维","艺术概论","戏剧鉴赏","舞蹈鉴赏"],renhe:["心理学导论","医学导论","生物化学","环境科学导论","营养学基础","公共卫生导论","人体解剖生理学"]},np={court:["篮球","排球","网球","羽毛球","乒乓球"],track:["田径","足球","体能训练","定向越野","飞盘"],hall:["健美操","瑜伽","武术","体育舞蹈","跆拳道","击剑","形体训练"]},Xc=[];for(let[r,t]of Object.entries(ep))for(let e of t)Xc.push({title:e,place:r});var qc=[];for(let[r,t]of Object.entries(np))for(let e of t)qc.push({title:e,place:r});function ip(r,t){let e=r>>>0^2654435769;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^t>>>0,3266489909),e^=e>>>16,e>>>0}function sp(r){return function(){r|=0,r=r+1831565813|0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Yi(r,t){let e=r.slice();for(let n=e.length-1;n>0;n--){let i=Math.floor(t()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return e}function rp(r){let t=(Math.floor(r)%1440+1440)%1440;return t<360?"深夜":t<480?"清晨":t<720?"上午":t<840?"中午":t<1080?"下午":t<1200?"傍晚":"晚上"}function Gc(r,t){let e=sp(ip(r,t)),n=2+Math.floor(e()*4),i=e()<.5,s;i?s=[0,...Yi([1,2,3,4,5],e).slice(0,n-1)]:s=Yi([1,2,3,4,5],e).slice(0,n),s.sort((h,u)=>h-u);let a=0;e()<.6&&(a=1,n>=4&&e()<.18&&(a=2));let o=Yi(qc,e).slice(0,a),l=Yi(Xc,e).slice(0,n-a),c=Yi([...o,...l],e);return s.map((h,u)=>{let f=c[u],d=Qd[h],p=tp[f.place],m=1+Math.floor(e()*5),x=1+Math.floor(e()*30);return{start:d.start,end:d.end,title:f.title,place:f.place,room:`${p} ${m}${String(x).padStart(2,"0")}`,done:!1}})}var lr=class{constructor(t=Math.floor(Math.random()*2147483647)+1){let e=Number(t);this.seed=Number.isFinite(e)?Math.abs(Math.floor(e))>>>0||1:Math.floor(Math.random()*2147483647)+1>>>0,this.day=0,this.minute=430,this.lessons=Gc(this.seed,0)}advance(t){let e=Number(t);if(!Number.isFinite(e)||e<0)throw new RangeError("advance(minutes) requires a non-negative finite number");let n=this.minute+e,i=Math.floor(n/1440);return this.minute=n-i*1440,this.minute>=1440?(this.minute-=1440,this.day+=i+1):this.day+=i,i>0&&(this.lessons=Gc(this.seed,this.day)),i}date(){let t=new Date(Kd+this.day*864e5),e=Math.floor(this.minute);return{year:"20XX",month:t.getUTCMonth()+1,day:t.getUTCDate(),weekday:jd[t.getUTCDay()],time:Ze(e),period:rp(e)}}};function Ze(r){let t=Math.floor(Number(r));Number.isFinite(t)||(t=0),t=(t%1440+1440)%1440;let e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}var Hc={清晨:"清晨好，",上午:"上午好，",中午:"中午好，",下午:"下午好，",傍晚:"傍晚好，",晚上:"晚上好，",深夜:"夜深了，"},Wc={lide:["立德楼的电梯在上课前最爱装忙，楼梯间反而一路绿灯。","找立德楼别数门，数那排赶课的人流，准到。","立德楼的教室门牌偶尔玩捉迷藏，抬头看楼层牌比低头刷手机快。"],lixin:["立新楼的实验室灯一亮，走廊里就飘着一股“代码要跑通了”的味道。","立新楼拐角多，迷路时跟着抱电脑的人走，八成能到机房。","立新楼的插座比座位抢手，想续命得先下手为强。"],lexue:["乐学楼的靠窗座最抢手，想安静自习得比闹钟早起一步。","乐学楼里翻书声一密，连走廊都自动调成静音模式。","在乐学楼找空教室，别只看门，门缝里没光的那间多半没人。"],deyi:["德艺楼的琴声和颜料味轮流值班，路过记得把脚步放轻。","德艺楼的排练室常有人对着镜子较劲，别慌，那是在抠动作。","德艺楼的作品墙隔周就换新，想找灵感先来转一圈。"],renhe:["仁和楼的走廊最懂人情世故，拐个弯就能撞见小组讨论。","仁和楼的沙发看着软，坐下之前先想好还赶不赶下一节课。","仁和楼的告示栏比朋友圈更新还勤，路过扫一眼不亏。"],court:["球场的网子不认人，球技不够就先用喊声把气势拉满。","球场边总有人假装系鞋带，其实是在等下一局上场。","球场风大，发球前先把刘海和发型一起稳住。"],track:["田径场的跑道最诚实，跑两圈就让你知道昨晚熬夜的代价。","田径场傍晚最热闹，慢跑的人能把一天的烦恼甩在身后。","田径场别逆行，否则你会成为别人眼里的移动障碍物。"],hall:["礼堂的大灯一开，台下再困的人也得把腰板挺直。","礼堂的座位越靠后越像VIP，可惜离舞台的精彩也最远。","礼堂有活动时，后排先满，想看清台就得早点去占座。"],gate:["校门的闸机只认卡不认脸，忘带卡时只能跟保安大叔卖个笑。","校门口的外卖架是大型认领现场，下手慢了就只能闻味儿。","校门晚上查得勤，晚归记得把校园卡放在顺手的地方。"],dining:["食堂的窗口全凭眼力，哪队排得长不一定最好吃，但一定最热闹。","食堂阿姨的手偶尔抖一抖，多喊一声“谢谢”有时候能补回来。","食堂饭点像打仗，错峰吃饭的人才是隐藏高手。"],shops:["商店的冰柜最懂夏天，也最懂月底钱包的沉默。","商店里泡面和文具挨着放，赶作业的人看了会心一笑。","商店的关东煮一开锅，整条走廊都闻得到香味。"],clinic:["校医院的门进去前先深呼吸，其实医生比你想的温柔。","校医院的队不长，但别等烧糊涂了才想起来量体温。","校医院只治小毛病，真不舒服别硬扛，早点来排队。"],dorm:["宿舍的门一关是江湖，一开是食堂，钥匙和卡都别落屋里。","宿舍楼下的快递堆成小山，取件前先默念取件码三遍。","宿舍熄灯后最热闹，聊天声能穿过整条走廊。"],pavilion:["亭子是校园里的“暂停键”，坐一会儿，风会替你翻两页书。","亭子见证过太多晨读和夜聊，位置不抢，故事管够。","亭子里躲雨最划算，就是容易和陌生人一起沉默到雨停。"],station:["驿站到了。取件码还在吗？我把我的抄在了快递盒上。","纸箱留给美术社吧，他们这周要搭一个会动的城堡。","刚下课的队伍已经排到门外了，先去食堂吃一口吧。"],pond:["池塘的鸭子比学生悠闲，路过时别拿面包乱投喂。","池塘边风一吹，背书声都自带混响。","池塘的锦鲤被喂得太精，没点真零食它们根本不带理的。"]},ap=["这地方我还没踩过点，跟着人流走准能摸到门。","线索暂时欠费，先抬头看看路牌，比原地转圈强。"];function Yc(r,t=0,e){let n=Object.prototype.hasOwnProperty.call(Wc,r)?Wc[r]:ap,i=Number(t),s=Number.isFinite(i)?Math.trunc(i):0,a=n[(s%n.length+n.length)%n.length];return(typeof e=="string"&&Hc[e]?Hc[e]:"")+a}var hr=class{constructor({boundary:t,obstacles:e=[]},n=.36){this.r=n,this.polys=[t,...e],this.solid=[!1,...e.map(()=>!0)];let i=1/0,s=1/0,a=-1/0,o=-1/0;for(let c of this.polys)for(let[h,u]of c)h<i&&(i=h),h>a&&(a=h),u<s&&(s=u),u>o&&(o=u);let l=n*2;this.minX=i-l,this.minY=s-l,this.cell=4,(a-i)*(o-s)>1e7&&(this.cell=Math.max(4,Math.sqrt((a-i)*(o-s)/4e3))),this.gw=Math.ceil((a+l-this.minX)/this.cell),this.gh=Math.ceil((o+l-this.minY)/this.cell),this.grid=new Array(this.gw*this.gh).fill(null);for(let c=0;c<this.polys.length;c++){let h=this.polys[c],u=1/0,f=1/0,d=-1/0,p=-1/0;for(let[g,y]of h)g<u&&(u=g),g>d&&(d=g),y<f&&(f=y),y>p&&(p=y);let m=Math.max(0,Math.floor((u-l-this.minX)/this.cell)),x=Math.max(0,Math.floor((f-l-this.minY)/this.cell)),_=Math.min(this.gw-1,Math.floor((d+l-this.minX)/this.cell)),v=Math.min(this.gh-1,Math.floor((p+l-this.minY)/this.cell));for(let g=x;g<=v;g++)for(let y=m;y<=_;y++){let M=g*this.gw+y;(this.grid[M]||(this.grid[M]=[])).push(c)}}}_near(t,e){let n=Math.floor((t-this.minX)/this.cell),i=Math.floor((e-this.minY)/this.cell),s=[0],a=new Set([0]),o=this.hole?.(t,e);for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let h=n+c,u=i+l;if(h<0||u<0||h>=this.gw||u>=this.gh)continue;let f=this.grid[u*this.gw+h];if(f)for(let d of f)!a.has(d)&&(!o||this.permanent.has(d))&&(a.add(d),s.push(d))}return s}_pointInPoly(t,e,n){let i=!1;for(let s=0,a=n.length-1;s<n.length;a=s++){let o=n[s][1],l=n[a][1];o>e!=l>e&&t<(n[a][0]-n[s][0])*(e-o)/(l-o)+n[s][0]&&(i=!i)}return i}_closest(t,e,n){let i=1/0,s=0,a=0;for(let o=0,l=n.length-1;o<n.length;l=o++){let c=n[l][0],h=n[l][1],u=n[o][0],f=n[o][1],d=u-c,p=f-h,m=d*d+p*p,x=m?((t-c)*d+(e-h)*p)/m:0;x=x<0?0:x>1?1:x;let _=c+x*d,v=h+x*p,g=Math.hypot(t-_,e-v);g<i&&(i=g,s=_,a=v)}return{d:i,qx:s,qy:a}}canStand([t,e]){if(!Number.isFinite(t)||!Number.isFinite(e))return!1;for(let n of this._near(t,e)){let i=this.polys[n],s=this._pointInPoly(t,e,i);if(this.solid[n]){if(s)return!1}else if(!s)return!1;if(this._closest(t,e,i).d<this.r)return!1}return!0}_contact(t,e){let n=null,i=0;for(let s of this._near(t,e)){let a=this.polys[s],o=this.solid[s],l=this._pointInPoly(t,e,a),{d:c,qx:h,qy:u}=this._closest(t,e,a),f=-1,d,p;o?l?(f=1/0,d=(h-t)/(c||1e-9),p=(u-e)/(c||1e-9)):c<this.r&&(f=this.r-c,d=(t-h)/(c||1e-9),p=(e-u)/(c||1e-9)):l?c<this.r&&(f=this.r-c,d=(t-h)/(c||1e-9),p=(e-u)/(c||1e-9)):(f=1/0,d=(h-t)/(c||1e-9),p=(u-e)/(c||1e-9)),f>i&&(i=f,n={qx:h,qy:u,nx:d,ny:p})}return n}move([t,e],[n,i]){if(!this.canStand([t,e]))return[t,e];let s=Math.hypot(n,i);if(!s||!Number.isFinite(s))return[t,e];let a=Math.max(1,Math.ceil(s/(this.r*.5))),o=n/a,l=i/a,c=t,h=e;for(let u=0;u<a;u++){let f=c+o,d=h+l,p=!1;for(let m=0;m<8;m++){let x=this._contact(f,d);if(!x){p=!0;break}f=x.qx+x.nx*(this.r+1e-7),d=x.qy+x.ny*(this.r+1e-7)}if(!p)break;c=f,h=d}return[c,h]}};var Zt=704,se=640,Se=16,be=224,ur=(r,t)=>(t+be)*Zt+r+Se;function ja(r,t,e){for(let n=-be;n<se-be;n++){let i=[];for(let s=0,a=t.length-1;s<t.length;a=s++){let[o,l]=t[a],[c,h]=t[s];l>n+.5!=h>n+.5&&i.push(o+(n+.5-l)*(c-o)/(h-l))}i.sort((s,a)=>s-a);for(let s=1;s<i.length;s+=2)r.fill(e,ur(Math.max(-Se,Math.ceil(i[s-1]-.5)),n),ur(Math.min(Zt-Se,Math.ceil(i[s]-.5)),n))}}var fr=class{constructor(t){this.nav=new hr(t,.34);let e=t.plan.filter(([i])=>i==="lake"||i==="pond").map(([,i])=>JSON.stringify(i));this.nav.permanent=new Set([0]),t.obstacles.forEach((i,s)=>{e.includes(JSON.stringify(i))&&this.nav.permanent.add(s+1)}),this.nav.hole=(i,s)=>this.has(i,s),this.weights=new Uint8Array(Zt*se),this.cells=new Uint8Array(Zt*se),ja(this.weights,t.boundary,1);let n=new Uint8Array(Zt*se);for(let[i,s]of t.plan)["building","dorm","residence","feature"].includes(i)&&ja(n,s,1),(i==="lake"||i==="pond")&&ja(this.weights,s,0);this.total=0;for(let i=0;i<this.weights.length;i++)this.weights[i]&&n[i]&&(this.weights[i]=4),this.total+=this.weights[i];this.reset()}reset(){this.cells.fill(0),this.score=this.playerScore=0,this.version=(this.version||0)+1}has(t,e){return t>=-Se&&t<Zt-Se&&e>=-be&&e<se-be&&!!this.cells[ur(Math.floor(t),Math.floor(e))]}get percent(){return this.score*100/this.total}get personal(){return this.playerScore*100/this.total}floor(t,e){return this.has(t,e)?0:Cc(t,e)}strike(t,e,n,i=t,s=e,a=!0,o=1){let l=0,c=i-t,h=s-e,u=c*c+h*h||1,f=Math.max(-Se,Math.floor(Math.min(t,i)-n)),d=Math.min(Zt-Se,Math.ceil(Math.max(t,i)+n)),p=Math.max(-be,Math.floor(Math.min(e,s)-n)),m=Math.min(se-be,Math.ceil(Math.max(e,s)+n));for(let x=p;x<m;x++)for(let _=f;_<d;_++){let v=ur(_,x);if(this.cells[v]||!this.weights[v])continue;let g=_+.5-t,y=x+.5-e,M=Math.min(1,Math.max(0,(g*c+y*h)/u));(g-M*c)**2+(y-M*h)**2>n*n||(this.cells[v]=o===2?255:128,l+=this.weights[v])}return l&&(this.version++,this.score+=l,a&&(this.playerScore+=l)),l}};var op=1.5*Math.SQRT2,cp=.45;function Zc(r,t,e,n){let i=Math.abs(e-r),s=Math.abs(n-t);return Math.max(i,s)+(Math.SQRT2-1)*Math.min(i,s)}var Qa=class{constructor(){this.a=[]}get size(){return this.a.length}push(t){let e=this.a,n=e.length;for(e.push(t);n>0;){let i=n-1>>1;if(this._less(e[i],e[n]))break;let s=e[i];e[i]=e[n],e[n]=s,n=i}}pop(){let t=this.a;if(t.length===0)return null;let e=t[0],n=t.pop();if(t.length>0){t[0]=n;let i=t.length,s=0;for(;;){let a=2*s+1,o=a+1,l=s;if(a<i&&this._less(t[a],t[l])&&(l=a),o<i&&this._less(t[o],t[l])&&(l=o),l===s)break;let c=t[s];t[s]=t[l],t[l]=c,s=l}}return e}_less(t,e){return t.f!==e.f?t.f<e.f:t.h<e.h}},dr=class{constructor(t){this.canStand=t}clear(t,e,n,i){let s=this.canStand,a=n-t,o=i-e,l=Math.hypot(a,o);if(l===0)return!!s(t,e);if(!s(t,e))return!1;let c=Math.max(1,Math.ceil(l/cp));for(let h=1;h<=c;h++){let u=h/c;if(!s(t+a*u,e+o*u))return!1}return!0}find(t,e,n,i,s=1400){if(t===n&&e===i)return[];if(this.clear(t,e,n,i))return[[n,i]];let a=Number.isFinite(s)?Math.floor(s):1400;if(a<=0)return[];let o=this.canStand;if(!o(t,e)||!o(n,i))return[];let l={i:0,j:0,x:t,y:e,g:0,h:Zc(t,e,n,i),f:0,parent:null,key:"0,0"};l.f=l.h;let c=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],h=new Qa,u=new Map,f=new Set;h.push(l),u.set(l.key,l);let d=l,p=Math.hypot(n-t,i-e),m=0;for(;h.size>0&&m<a;){let _=h.pop();if(!_)break;let v=_.key;if(!f.has(v)&&u.get(v)===_){if(f.add(v),m++,this.clear(_.x,_.y,n,i)){let g=this._reconstruct(_);return g.push([n,i]),g=this._smooth(g),g.slice(1)}for(let g=0;g<8;g++){let y=c[g][0],M=c[g][1],C=_.i+y,w=_.j+M,T=C+","+w;if(f.has(T))continue;let P=t+C*1.5,E=e+w*1.5;if(!o(P,E))continue;let A=y!==0&&M!==0;if(A&&(!o(t+C*1.5,e+_.j*1.5)||!o(t+_.i*1.5,e+w*1.5))||!this.clear(_.x,_.y,P,E))continue;let L=_.g+(A?op:1.5),N=u.get(T);if(N&&L>=N.g)continue;let S=Zc(P,E,n,i),R={i:C,j:w,x:P,y:E,g:L,h:S,f:L+S,parent:_,key:T};u.set(T,R),h.push(R);let I=Math.hypot(n-P,i-E);I<p&&(p=I,d=R)}}}let x=this._reconstruct(d);return x=this._smooth(x),x.slice(1)}_reconstruct(t){let e=[],n=t;for(;n;)e.push([n.x,n.y]),n=n.parent;return e.reverse(),e}_smooth(t){if(t.length<=2)return t;let e=[t[0]],n=0;for(;n<t.length-1;){let i=t.length-1;for(;i>n+1&&!this.clear(t[n][0],t[n][1],t[i][0],t[i][1]);)i--;e.push(t[i]),n=i}return e}};var Te={student:"新生",flux:"5t5",ember:"宿摊",guard:"校卫",beast:"熔岩巨像",npc:"同学"},to={flux:["苍","赫","茈"],ember:["解","伏魔御厨子","灶开"]},Jc=["夏青","周棠","阿澈","林禾","叶晓","方圆","小鹿","小满","肖乐","陈安","许星","秋白"],we=Math.random,pr=Math.PI,ot=(r,t)=>Math.hypot(r.x-t.x,r.y-t.y);function Ln(r,t,e,n=0){let i=r==="guard"?76:r==="npc"?68:r==="beast"?280:100;return{type:r,x:t,y:e,z:0,base:0,vz:0,lift:0,variant:n,hp:i,max:i,yaw:0,phase:0,speed:0,hit:0,cast:0,punch:0,air:!1,wait:0,inv:0,revived:!1,path:[],search:0,energy:100,regenDelay:0,streak:0,chainTime:0,swing:0,guard:!1,parry:0,windup:0,stun:0,panic:0,anger:0,home:[t,e],roam:we()*4}}var mr=class{constructor(t,e=()=>{}){this.world=t.world,this.damage=new fr(this.world),this.nav=this.damage.nav,this.route=new dr((n,i)=>this.nav.canStand([n,i])),this.notify=e,this.places=this.world.places.map(n=>({...n,x:n.eye[0],y:n.eye[1]})),this.place=Object.fromEntries(this.places.map(n=>[n.id,n])),this.starts=t.meshes.filter(n=>n.type==="people").flatMap(n=>n.poses).filter(n=>n[2]<1.5&&this.nav.canStand(n))}start(t){this.damage.reset(),this.mode=t,this.clock=new lr,this.story=t!==1,this.combat=!1,this.time=0,this.wanted=0,this.wave=0,this.spawn=0,this.kills=0,this.revivals=0,this.dayStart(),this.rival=null,this.won=!1,this.fx=[],this.debris=[],this.shake=0,this.flash=0,this.red=0,this.pitch=-.12,this.yaw=0,this.traffic=null,this.fallen=[],this.blockTime=0,this.player=Ln(["","student","student","flux","ember"][t],11.4,-2.73),this.entities=[this.player];for(let[n,[i,s]]of[[14,t===1?-5.75:-4.5],[14,4.5]].entries()){let a=Ln("guard",i,s,n);a.yaw=pr,this.entities.push(a)}let e=[[17,-2],[19,2.9],[28,-4],[25,5],[36,-2],...this.starts,...this.places.slice(1).map(n=>[n.x+2,n.y+.65])];for(let[n,[i,s]]of e.entries()){if(!this.nav.canStand([i,s]))continue;let a=Ln("npc",i,s,n);a.yaw=we()*6.28,this.entities.push(a)}this.teleport("gate",!0),t===1&&(this.traffic=new ar(this))}addBystander(t,e,n){let i=Ln("npc",t,e,n);return i.visitor=!0,this.entities.push(i),i}alert(t,e){for(let n of this.entities)n!==t&&n.type==="npc"&&n.hp>0&&ot(n,t)<e&&(n.panic=Math.max(n.panic,2.6+we()*4))}meleeEnemy(t,e){Vc(this,t,e)}get playerName(){return Te[this.player.type]+(this.player.revived?" 2.5":"")}get powered(){return!!to[this.player.type]}dayStart(){this.registered=this.ate=this.finished=!1,this.pin=null}shift(t){this.story&&this.clock.advance(t)&&(this.dayStart(),this.notify("新的一天  /  课表已更新"))}nearest(t=this.player){return this.places.reduce((e,n)=>ot(t,n)<ot(t,e)?n:e)}teleport(t,e=!1){let n=this.place[t],i=this.player;n&&(this.traffic?.exit(!0),i.x=n.x,i.y=n.y,i.z=i.base=this.damage.floor(i.x,i.y),i.lift=i.vz=0,this.yaw=i.yaw=Math.atan2(n.target[1]-n.y,n.target[0]-n.x),this.pitch=-.12,this.pin=null,e||this.notify("抵达  /  "+n.short))}transform(t){let e=this.player;this.mode!==1||this.rival||t===e.type||(e.type=t,e.revived=!1,e.awake=!1,Et(this,"burst",e,3,.55),this.notify("切换形态  /  "+Te[t]),this.checkRival())}crime(){this.wanted||(this.wanted=1,this.spawn=1,this.mode===3||this.mode===4?(this.story=!1,this.combat=!0,this.pin=null,this.finished=!1,this.notify("主线中断  //  进入自由战斗")):this.notify("已被通缉  /  校卫正在赶来"))}nearby(t,e,n,i=we()*2*pr){for(let s=0;s<48;s++){let a=i+(s?we()*2*pr:0),o=e+we()*(n-e),l=t.x+Math.cos(a)*o,c=t.y+Math.sin(a)*o;if(this.nav.canStand([l,c]))return[l,c]}return[t.x,t.y]}beastFor(t){let e=this.entities.find(i=>i.master===t&&i.hp>0);if(e)return e;let n=Ln("beast",...this.nearby(t,4.6,6.6,t.yaw+.46));return this.entities.push(n),n}checkRival(){if(this.damage.personal<30||this.rival||this.won||!this.powered)return;let t=this.player,e=this.rival=Ln(t.type==="flux"?"ember":"flux",...this.nearby(t,13,19,this.yaw));e.max=e.hp=520,e.boss=!0,e.wait=1.8,e.yaw=this.yaw+pr,e.step=0,this.entities.push(e),this.shake=.45,this.notify("强敌入场  //  "+Te[e.type],"boss")}get guards(){return this.entities.filter(t=>t.type==="guard"&&t.hp>0)}deploy(t){if(!this.wanted||(this.wanted=Math.min(5,1+Math.floor(this.damage.percent/8+this.kills/7)),(this.spawn-=t)>0))return;this.spawn=3.5-this.wanted*.33;let e=this.guards,n=this.player;if(e.filter(i=>ot(i,n)<80).length<3+this.wanted){let i=Ln("guard",...this.nearby(n,12,22),++this.wave);if(this.entities.push(i),e.length>=10){let s=e.sort((a,o)=>ot(o,n)-ot(a,n))[0];s.hp=0}}}target(){if(!this.story||this.finished)return null;if(!this.registered)return{id:"gate",label:"在校门登记领卡"};if(this.pin&&!this.pin.done)return{id:this.pin.place,label:Ze(this.pin.start)+"  "+this.pin.title,lesson:this.pin};let t=this.clock.lessons.find(e=>!e.done);return!this.ate&&(!t||t.start>=720||this.clock.minute>=690)?{id:"dining",label:"在东苑餐厅吃饭"}:t?{id:t.place,label:(this.clock.minute>=t.end?"补课  ":Ze(t.start)+"  ")+t.title,lesson:t}:{id:"dorm",label:"返回乐学园休息"}}nextDay(){this.shift(1440-this.clock.minute+430),this.player.hp=this.player.max}action(){let t=this.player,e=this.target(),n=this.nearest(),i=ot(t,n),s=this.traffic?.closest();if(s)return{ride:!0,label:s===this.traffic.ride?"下车":s.driver?"抢夺"+(s.kind==="car"?"汽车":"电瓶车"):s.kind==="car"?"驾驶汽车":"骑电瓶车"};if(e&&ot(t,this.place[e.id])<=6){let o=e.label,l=e.lesson;return l?{label:"进入课堂",who:l.title,body:this.place[l.place].short+" · "+l.room+"　"+Ze(l.start)+" — "+Ze(l.end)+(this.clock.minute>=l.end?`
错过点名了。留下来补完今天的练习吧。`:this.clock.minute<l.start?`
还没到上课时间，在教室预习到开课吧。`:`
刚好赶上，后排还留了个位置。`),go:()=>{l.done=!0,this.shift(this.clock.minute>=l.end?10:l.end-this.clock.minute),this.notify("已修完  /  "+l.title)}}:e.id==="gate"?{label:"新生登记",who:"门岗 · 吴师傅",body:"新生吧？你的校园卡。按 T 看今天的课表，M 打开地图。跑错楼也别急，地图上能直接传送。",go:()=>{this.registered=!0,this.notify("获得校园卡  /  今日行程已更新")}}:e.id==="dining"?{label:"吃一份热干面",who:"东苑餐厅",body:`“芝麻酱要多些吗？”
端着一碗热干面，窗边刚好有个空位。用餐会经过 25 分钟并恢复生命。`,go:()=>{this.ate=!0,t.hp=t.max,this.shift(25)}}:{label:"结束今天的行程",who:"乐学园 · 晚安",body:"课本收好，闹钟定好。今天完成了 "+this.clock.lessons.length+" 门课，还认识了这座校园。明天见！",go:()=>{this.finished=!0,this.notify("主线完成  //  大学生的一天")}}}let a=this.entities.find(o=>o!==t&&o.hp>0&&(o.type==="npc"||o.type==="guard"&&!this.wanted)&&ot(o,t)<3.5);return a?{label:"交谈",who:a.type==="guard"?"门岗 · 吴师傅":Jc[a.variant%Jc.length],body:a.type==="guard"?"慢点儿，路上还有同学。打架和破坏公物都会被追捕。":Yc(n.id,a.variant,this.clock.date().period)}:i<5?n.id==="dorm"&&this.story?{label:"睡到明早",who:"乐学园",body:"休息到明天 07:10，今天尚未完成的课程会重置。",go:()=>this.nextDay()}:["dining","food","clinic","shops"].includes(n.id)?{label:"补给",who:n.short,body:"稍作休息，恢复全部生命。",go:()=>{t.hp=t.max,this.shift(15)}}:{label:"查看地点",who:n.short,body:n.body}:null}move(t,e,n){let[i,s]=this.nav.move([t.x,t.y],[e,n]);if(this.traffic?.blocked(t,i,s))if(!this.traffic.blocked(t,i,t.y)&&this.nav.canStand([i,t.y]))s=t.y;else if(!this.traffic.blocked(t,t.x,s)&&this.nav.canStand([t.x,s]))i=t.x;else return 0;let a=Math.hypot(i-t.x,s-t.y);return t.x=i,t.y=s,t.phase+=a*2.9,a>.002&&(t.speed=1),a}pursue(t,e,n,i){let s=e.x,a=e.y;t.path.length&&([s,a]=t.path[0],Math.hypot(s-t.x,a-t.y)<.55&&t.path.shift());let o=Math.atan2(a-t.y,s-t.x),l=i*n;t.yaw=o,this.move(t,Math.cos(o)*l,Math.sin(o)*l)<l*.45&&t.search<=0&&this.pathBudget&&ot(t,e)<60&&(this.pathBudget=!1,t.search=1.3+we(),t.path=this.route.find(t.x,t.y,e.x,e.y,50))}think(t,e){let n=this.player,i=ot(t,n);if(t.type==="npc"){if(this.traffic){Oc(this,t,e);return}if(i>56)return;this.wanted&&i<6&&(t.panic=3),t.panic>0?(t.panic-=e,t.yaw=Math.atan2(t.y-n.y,t.x-n.x)):(t.roam-=e)<0&&(t.roam=3+we()*5,t.yaw=Math.hypot(t.home[0]-t.x,t.home[1]-t.y)>5?Math.atan2(t.home[1]-t.y,t.home[0]-t.x):we()*6.28),(t.panic>0||t.roam>3)&&this.move(t,Math.cos(t.yaw)*e*(t.panic>0?4:1),Math.sin(t.yaw)*e*(t.panic>0?4:1));return}if(t.type==="guard"){this.wanted&&this.meleeEnemy(t,e);return}let s=n;if(t.type==="beast"){if((t.life-=e)<=0){t.hp=0;return}if(t.life>16.6)return;t.master===n&&(s=this.rival||this.guards.sort((o,l)=>ot(t,o)-ot(t,l))[0]||n)}if(t.type==="beast"&&t.master!==n){this.meleeEnemy(t,e);return}let a=ot(t,s);if((t.boss||t.type==="beast")&&a>62){[t.x,t.y]=this.nearby(s,14,21),t.path=[];return}if(!(a>85)){if(t.boss&&t.wait<=0&&a<43){t.yaw=Math.atan2(n.y-t.y,n.x-t.x);let o=t.type==="flux"&&t.hp<t.max*.5&&t.energy>=65?2:t.step++%3===2?1:0;fi(this,o,t)||fi(this,0,t),t.wait=2.7+we();return}a>(t.boss?9:t.type==="beast"?2.25:1.55)?this.pursue(t,s,t.boss?7:t.type==="beast"?9:4.6+this.wanted*.28,e):!t.boss&&t.wait<=0&&!(t.type==="beast"&&t.master===s)&&this.route.clear(t.x,t.y,s.x,s.y)&&(t.punch=1,t.wait=1.18+we()*.5,t.yaw=Math.atan2(s.y-t.y,s.x-t.x),Ye(this,s,t.type==="beast"?34:8,t))}}punch(t=!1){kc(this,t)}defend(t){Bc(this,t&&!this.traffic?.ride)}tick(t,e={}){this.time+=t,this.shift(t*1.5),this.pathBudget=!0,this.shake=Math.max(0,this.shake-t),this.red=Math.max(0,this.red-t),this.flash=Math.max(0,this.flash-t),this.deploy(t),this.traffic?.update(t,e),this.fallen=this.fallen.filter(i=>(i.fall-=t)>0),this.blockTime-=t,this.defend(!!e.guard);let n=this.player;for(let i of this.entities)if(!(i.hp<=0)){if(i.hit=Math.max(0,i.hit-t*3.8),i.punch=Math.max(0,i.punch-t*2.9),i.cast=Math.max(0,i.cast-t*1.58),i.inv-=t,i.wait-=t,i.search-=t,i.speed=Math.max(0,i.speed-t*7),(i===n||i.boss)&&(i.regenDelay-=t,i.regenDelay<0&&(i.energy=Math.min(100,i.energy+Math.min(t,-i.regenDelay)*9))),(i.vx||i.vy)&&(this.move(i,i.vx*t,i.vy*t),i.vx*=Math.exp(-7*t),i.vy*=Math.exp(-7*t),Math.abs(i.vx)+Math.abs(i.vy)<.05&&(i.vx=i.vy=0)),i.stun=Math.max(0,i.stun-t),i===n){if(n.parry=Math.max(0,n.parry-t),n.chainTime-=t,n.chainTime<=0&&(n.streak=0),this.traffic?.ride){n.base=n.z=this.damage.floor(n.x,n.y),n.air=!1;continue}let s=e.forward||0,a=e.left||0,o=Math.cos(this.yaw),l=Math.sin(this.yaw);if(n.running=!!e.run,s||a){let c=(n.guard?2.5:e.run?10:5.15)*t/Math.hypot(s,a);this.move(n,(s*o-a*l)*c,(s*l+a*o)*c)}n.punch<=0&&(s||a||n.guard||e.aim)&&(n.yaw=this.yaw),(e.attack||e.heavy)&&this.punch(e.heavy),e.jump&&n.lift<=0&&(n.vz=6.8),n.vz-=18*t,n.lift=Math.max(0,n.lift+t*n.vz),n.lift||(n.vz=0)}else i.stun<=0&&i.hit<.58&&this.think(i,t);i.base=this.damage.floor(i.x,i.y),i.z=i.base+i.lift,i.air=i.lift>.01}if(this.wanted){let i=this.guards;for(let s=0;s<i.length;s++)for(let a=0;a<s;a++){let o=i[s],l=i[a],c=ot(o,l);if(c>=.92)continue;let h=Math.min((.92-c)*.5,t*2),u=c>.001?Math.atan2(o.y-l.y,o.x-l.x):s*2.399,f=Math.cos(u)*h,d=Math.sin(u)*h;this.move(o,f,d),this.move(l,-f,-d)}}Dc(this,t),this.entities=this.entities.filter(i=>i.hp>0&&(!i.visitor||ot(i,n)<80)),this.checkRival()}};var Zi=new b;function fe(r,t,e,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Zi.copy(t),Zi[n]=0,Zi.normalize();let c=.5*a/(a+o),h=1-Zi.angleTo(r)/l;return Math.sign(Zi[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Lt=class r extends _t{constructor(t=1,e=1,n=1,i=2,s=.1){let a=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new b,c=new b,h=new b(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,m=new b,x=.5/a;for(let _=0,v=0;_<u.length;_+=3,v+=2)switch(l.fromArray(u,_),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[_+0]=h.x*Math.sign(l.x)+c.x*s,u[_+1]=h.y*Math.sign(l.y)+c.y*s,u[_+2]=h.z*Math.sign(l.z)+c.z*s,f[_+0]=c.x,f[_+1]=c.y,f[_+2]=c.z,Math.floor(_/p)){case 0:m.set(1,0,0),d[v+0]=fe(m,c,"z","y",s,n),d[v+1]=1-fe(m,c,"y","z",s,e);break;case 1:m.set(-1,0,0),d[v+0]=1-fe(m,c,"z","y",s,n),d[v+1]=1-fe(m,c,"y","z",s,e);break;case 2:m.set(0,1,0),d[v+0]=1-fe(m,c,"x","z",s,t),d[v+1]=fe(m,c,"z","x",s,n);break;case 3:m.set(0,-1,0),d[v+0]=1-fe(m,c,"x","z",s,t),d[v+1]=1-fe(m,c,"z","x",s,n);break;case 4:m.set(0,0,1),d[v+0]=1-fe(m,c,"x","y",s,t),d[v+1]=1-fe(m,c,"y","x",s,e);break;case 5:m.set(0,0,-1),d[v+0]=fe(m,c,"x","y",s,t),d[v+1]=1-fe(m,c,"y","x",s,e);break}}static fromJSON(t){return new r(t.width,t.height,t.depth,t.segments,t.radius)}};var Vt=Math.PI,Rt=Math.sin,Un=Math.cos,eo=new Map,no=new Map,lp=new In(1,12,9),hp=new Lt(1,1,1,1,.17),$c=new Dt(.5,.5,1,18).rotateX(Vt/2),io=new ue(1,.034,5,36),up=new ue(1,.062,5,26,Vt*1.42),gr=new An(1,1,7).rotateX(-Vt/2);function fp(r,t){let e=r+(t?16777216:0);if(!no.has(e)){let n=new qt({color:r});n.userData.glow=!!t,no.set(e,n)}return no.get(e)}function Ut(r,t,e,n){let i=new Mt;return r.add(i),i.position.set(t,e,n),i}function re(r,t,e,n,i,s,a=1,o=1,l=1,c=!1){let h=new Yt(t,fp(e,c));return h.position.set(n,i,s),h.scale.set(a,o,l),r.add(h),h}function At(r,t,e,n,i=14){if(!eo.has(t)){let s=[],a=[];for(let[c,[h,u,f,d=0,p=0]]of n.entries())for(let m=0;m<i;m++){let x=m*2*Vt/i;if(s.push(d+u*Un(x),p+f*Rt(x),h),!c)continue;let _=(c-1)*i+m,v=(c-1)*i+(m+1)%i;a.push(_,v,v+i,_,v+i,_+i)}let o=(n.length-1)*i;for(let c=1;c<i-1;c++)a.push(0,c+1,c,o,o+c,o+c+1);let l=new he;l.setAttribute("position",new pt(s,3)),l.setIndex(a),l.computeVertexNormals(),eo.set(t,l)}return re(r,eo.get(t),e,0,0,0)}var dp=[[2446954,9820627,2437196,1053732],[12408391,16764292,2502985,3941146],[14863784,5268088,3490905,3219220],[5665198,15001593,2434108,4532771],[5389169,12293810,2830917,2235170],[4748630,14667904,2897213,2168864],[15131871,2767459,4280169,5845283],[9257566,16760724,4406356,1644586]];function Kc(r,t=0){let e=r==="student",n=r==="flux",i=r==="ember",s=r==="guard",a=r==="npc",o=n||i,[l,c,h,u]=e?[1450809,13755364,2634823,1121578]:s?[1782347,16765002,1254717,2563354]:n?[14873326,3267047,1515834,2236484]:i?[3283752,16365657,2168873,8861472]:dp[t%8],f=i?15908504:a&&t%3===1?13143401:15250064,d=1120554,p=15710037,m=15788502,x=new Mt,_=Ut(x,0,0,.906),v=Ut(_,0,0,.04),g=(S,R,...I)=>re(S,hp,R,...I),y=(S,R,...I)=>re(S,lp,R,...I),M=Ut(v,.015,0,.586),C=[],w=[];At(_,"pelvis",h,[[-.081,.097,.147],[-.03,.129,.175],[.084,.11,.148]]),At(v,"jacket",l,[[-.017,.117,.173],[.027,.139,.189],[.061,.126,.183],[.102,.134,.192],[.159,.117,.17],[.28,.127,.174],[.397,.146,.204,.008],[.488,.119,.224],[.535,.09,.193],[.564,.076,.101]]),At(v,"neck",f,[[.503,.074,.073],[.615,.066,.067,.014]]),At(v,"collar",i?13119783:l,[[.505,.12,.133],[.557,.108,.129],[.592,.088,.113]]),At(v,"piping",c,[[.568,.106,.127],[.581,.099,.122]]),At(v,"hem",s?d:h,[[.005,.139,.191],[.053,.137,.19]]);for(let[S,R,I,U]of[[.136,.171,.244,-.052],[.146,.34,.126,.214],[.139,.445,.1,-.332]])g(v,c,S,0,R,.014,.012,I).rotation.y=U;if(o){let S=n?1258577:8395811,R=Ut(v,.161,0,.378);if(n){for(let I of[-1,1]){let U=g(v,S,.121,I*.095,.452,.029,.066,.212);U.rotation.x=-I*.975,U.rotation.y=-.26,g(v,1475483,.149,I*.063,.313,.02,.022,.166).rotation.x=I*.79,g(v,S,.086,I*.132,.176,.024,.041,.213).rotation.x=-I*.18,g(v,S,.113,I*.089,.046,.061,.081,.076)}y(R,S,0,0,0,.032,.072,.072),re(R,io,c,.032,0,0,.054,.054,.054,!0).rotation.y=Vt/2,g(R,3791342,.038,0,0,.023,.041,.041,!0).rotation.x=Vt/4,g(v,c,.141,0,.063,.026,.102,.054)}else{for(let I of[-1,1]){let U=g(v,9315367,.024,.188*I,.484,.224,.144,.143);U.rotation.x=-I*.24;for(let V=0;V<3;V++){let G=g(v,5251114,.106,.149*I,.465-V*.046,.074,.117,.053);G.rotation.x=I*.21,g(v,V===0?p:12729636,.144,.15*I,.447-V*.046,.013,.114,.016).rotation.x=I*.21}for(let V=0;V<2;V++){let G=g(v,V===0?12004907:p,.143+V*.009,.061*I,.439-V*.025,.023,V===0?.062:.012,.201);G.rotation.x=-I*.75,G.rotation.y=-.24}for(let V=0;V<3;V++)g(v,p,.134,0,.192+V*.048,.025,.097,.01),y(v,14437158,.145,I*.048,.192+V*.048,.011,.011,.011)}g(R,p,.006,0,-.045,.032,.064,.064).rotation.x=.785,g(R,14362658,.027,0,-.045,.012,.034,.034).rotation.x=.785,g(v,4593188,.155,0,.07,.033,.124,.082),g(v,p,.175,0,.07,.022,.057,.057).rotation.x=Vt/4}}if(s){for(let S of[.34,.37])At(v,"safety"+S,c,[[S,.153,.206],[S+.016,.154,.21]]);g(v,923175,.135,.113,.424,.034,.105,.062),g(v,m,.154,.113,.429,.012,.073,.018),g(v,857897,-.135,0,.449,.043,.245,.075);for(let S of[-1,1])g(v,m,-.16,.056*S,.45,.01,.078,.025);g(v,1778728,0,-.177,.072,.13,.076,.14)}if(e||a&&t%2){let S=e?7357748:d;for(let I of[-1,1])g(v,S,.141*I,-.006,.292,.019,.047,.603).rotation.x=.63;let R=Ut(v,-.182,.103,.088);R.rotation.x=.14,g(R,S,0,0,0,.145,.281,.188),g(R,e?9462344:l,-.069,0,.027,.035,.274,.092),g(R,p,-.092,.004,-.009,.019,.039,.053)}if(e||n){let S=Ut(v,-.149,-.053,.376);S.rotation.y=-Vt/2,re(S,up,c,0,0,0,.078,.078,.07,!0).rotation.z=.2;for(let R of[-1,1])for(let I=0;I<3;I++){let U=g(S,m,.006-I*.009,R*(.04-I*.005),.006,.009,.095-I*.022,.009);U.rotation.z=R*(-.44+I*.12)}}let T=[];if(o){for(let S of[-1,1]){let R=Ut(v,-.062,S*.097,.09);T.push(R);let U=At(R,"flap",n?S===1?1467780:15068903:S===1?9314085:11872292,[[-.54,.028,.144,-.129],[-.46,.039,.147,-.12],[-.22,.072,.115,-.09],[.02,.089,.094,-.014]]);U.scale.z=S<0?1:.78,g(R,c,-.161,0,S<0?-.496:-.389,.011,.251,.012,!0).rotation.y=.12;let V=g(v,n?1139586:7874594,-.121,.14*S,.25,.047,.036,.448);V.rotation.x=S*.21}if(n){let S=Ut(v,-.156,0,.33);for(let R of[.163,.132]){let I=re(S,io,R>.15?1274248:4972532,0,0,0,R,R,R,!0);I.rotation.y=Vt/2}for(let R=0;R<4;R++)g(S,4974335,-.002,.152*Un(R*Vt/2),.152*Rt(R*Vt/2),.022,.032,.032,!0).rotation.x=Vt/4;for(let R of[-1,1])g(v,1257555,-.136,.129*R,.48,.028,.052,.189).rotation.x=.8*R}else{At(v,"sash",12132388,[[.015,.144,.195],[.129,.145,.196]]),At(v,"sashEdge",c,[[.099,.15,.204],[.11,.151,.203]]);for(let S of[-1,1]){let R=Ut(v,-.209,.03*S,.28);R.rotation.x=.71*S,g(R,d,0,0,-.08,.049,.054,.846),g(R,p,0,0,.325,.071,.2,.028),g(R,7872032,0,0,.454,.045,.047,.237);for(let I=0;I<5;I++)g(R,p,0,0,.364+I*.044,.048,.05,.012);g(R,16733989,-.026,.018*S,-.098,.009,.01,.769,!0)}}}At(M,"face",f,[[-.004,.046,.045,.052],[.02,.08,.078,.027],[.081,.102,.104,.01],[.143,.107,.107,.005],[.203,.092,.094,0],[.233,.067,.071,0]]);for(let S of[-1,1]){y(M,f,-.013,S*.107,.101,.025,.018,.038);let R=Ut(M,.104,S*.044,.11);R.rotation.z=S*.34,y(R,m,0,0,0,.006,.027,.01),y(R,n?1212838:3942695,.006,0,0,.005,.01,.011),g(R,u,.004,0,.019,.009,.06,i?.01:.006).rotation.x=(i?.27:.11)*S,o&&(y(R,m,.011,.003,.004,.002,.003,.003),g(R,d,.006,0,.008,.006,.056,.004).rotation.x=(i?.18:.055)*S),o&&y(M,p,-.012,.119*S,.067,.008,.008,.018,!0)}y(M,f,.112,0,.078,.018,.014,.023),y(M,9915196,.106,0,.042,.004,.022,.003),y(M,u,-.024,0,.164,.127,.127,.118),y(M,u,-.075,0,.103,.081,.112,.115);let P=a?12:s?9:26;for(let S=0;S<P;S++){let R=S*2.39996,I=Un(R)<-.1,U=re(M,gr,S%5===0?n?4536454:i?12016694:3027009:u,.108*Un(R)-.019,.114*Rt(R),I?.097:.171,.048,.045,(I?.161:.106)+.041*Rt(S*1.9));U.rotation.y=I?.45:-.26,U.rotation.x=.4*Rt(R)+.25,i&&!I&&(U.position.z+=.041,U.rotation.y=-1.94,U.scale.z*=1.25,U.rotation.x=.19*Rt(R)),n&&!I&&(U.position.z+=.009,U.rotation.x=-.67+.24*Rt(R),U.scale.z*=Rt(R)>.05?1.21:.72)}if(s&&(re(M,$c,l,0,0,.226,.313,.3,.081),g(M,d,.113,0,.201,.172,.237,.021),g(M,p,.153,0,.231,.016,.05,.035)),n)for(let S of[-1,1])y(M,1121845,-.018,S*.126,.104,.065,.034,.069),re(M,io,c,-.016,S*.159,.106,.044,.044,.044,!0).rotation.x=Vt/2;let E=Ut(M,-.126,0,.16);if(i){E.position.set(-.118,0,.235),y(M,7479320,-.099,0,.274,.082,.078,.079),re(M,$c,p,-.103,0,.246,.154,.154,.025);for(let S=0;S<4;S++){let R=re(M,gr,S%2===1?11817002:u,-.142,.025*(S-1.5),.293,.044,.035,.158);R.rotation.y=2.2,R.rotation.x=(S-1.5)*.3}}if(i||a&&t%3===1){for(let S=0;S<8;S++)y(E,S===1&&i?p:u,-.022*S,.028*Rt(S*3.5),-.057*S,.066-S*.004,.069-S*.004,.084-S*.004);re(E,gr,u,-.176,.016,-.46,.068,.08,.184).rotation.y=.55}if(n)for(let S=0;S<4;S++){let R=re(M,gr,2586250,-.136,0,.156,.035,.031,.204);R.rotation.x=-.9+S*.6,R.rotation.y=.48}let A=g(x,1185314,0,0,0,.012,.078,.14);A.visible=!1;for(let S of[-1,1]){let R=Ut(_,0,.092*S,-.016),I=Ut(R,0,0,-.423),U=Ut(I,0,0,-.391);At(R,"thigh",h,[[-.46,.077,.067],[-.359,.083,.075],[-.308,.091,.077],[-.171,.085,.083],[-.081,.108,.09],[.03,.106,.086]],11),At(I,"shin",h,[[-.393,.065,.063],[-.32,.066,.057],[-.275,.061,.06],[-.161,.086,.072,-.008],[-.048,.077,.067],[.023,.074,.066]],11),At(I,"cuff",d,[[-.361,.067,.062],[-.309,.069,.064]]),g(U,s?d:m,.051,0,-.054,.263,.127,.041),y(U,o?h:d,.044,0,-.015,.129,.064,.056),g(U,c,.044,.058*S,-.019,.092,.015,.021).rotation.y=.18,w.push({h:R,kn:I,ft:U,k:S});let V=Ut(v,0,S*.212,.477),G=Ut(V,0,0,-.286);if(At(V,"upper",l,[[-.302,.061,.061],[-.241,.07,.071],[-.088,.089,.079],[.009,.084,.081],[.049,.058,.06],[.061,.025,.022]],12),y(V,i?4725797:l,0,0,-.006,.09,.087,.075),o||s||e)for(let Z of[-.115,-.143])At(V,"stripe"+Z,c,[[Z,.089,.083],[Z+.013,.089,.083]]);if(At(G,"lower",l,[[-.257,.05,.046],[-.2,.055,.05],[-.175,.061,.057],[-.143,.057,.06],[-.031,.07,.068],[.029,.062,.062]],11),At(G,"wrist",o?c:h,[[-.271,.052,.048],[-.229,.055,.052]]),o){g(G,n?1589857:7937313,.018,S*.046,-.14,.106,.051,.18);for(let Z=0;Z<3;Z++)g(G,c,.022,S*.074,-.09-Z*.038,.069,.012,.013).rotation.y=-.27}y(G,o?d:f,.002,0,-.309,.051,.044,.073),y(G,o?d:f,.034,-.031*S,-.29,.026,.023,.042),C.push({sh:V,el:G,k:S})}let L=Ut(v,-.13,0,.02);i&&(g(L,p,-.028,0,0,.034,.076,.076).rotation.x=Vt/4);function N(S){let R=S.time,I=S.ride,U=S.speed||0,V=S.running||S.activity==="run",G=S.phase||0,Z=S.guard||S.activity==="fight",J=S.hit||0,ct=S.punch||0,it=Math.sin(Math.pow(ct,1.52)*Vt),Ft=S.swing||0,Ht=Ft%2?1:-1,Pe=Ft>=3,Ue=Math.min(1,(S.windup||0)*5),Ne=S.cast||0,Pt=S.activity==="phone"&&!J&&!ct;A.visible=Pt,Pt&&(A.position.set(.309,-.161,1.286),A.rotation.y=.35),_.position.z=.906+(I?-.058:S.air?0:U*.026*Math.abs(Un(G))),v.position.z=.04+(S.revived?.315+.032*Rt(R*5):0),v.rotation.y=(I?.16:V?.228*U:.063*U)+(Z?.17:0)-J*.32+it*(Pe?.26:.15)+.013*Rt(R*2),v.rotation.z=it*Ht*(Pe?.89:.53)-Ue*.46+.085*Rt(G)*U,v.rotation.x=.025*U*Rt(G)-J*.1,M.rotation.y=Pt?.37:-v.rotation.y*.63+.023*Rt(R*1.2),M.rotation.z=-v.rotation.z*.53+.048*Un(R*1.4),E.rotation.y=U*.32+.095*Rt(R*3),T.forEach((Wt,pe)=>{Wt.rotation.y=.12+U*(V?.82:.4)+Rt(R*3+pe*2)*.08+(I?.93:0),Wt.rotation.x=(pe?1:-1)*(.09+.13*U)});for(let{h:Wt,kn:pe,ft:gt,k:rt}of w){let F=rt*Rt(G),B=Math.max(0,rt*Un(G)),k=-F*U*(V?.88:.55)-.064,W=.122+B*U*(V?1.18:.63);(Z||Ue||ct)&&(k+=rt*.32-.17,W+=.23),S.air&&(k=rt<0?-.9:-.36,W=1.4),I&&(k=-1.38,W=1.56),Wt.rotation.y=k,Wt.rotation.x=rt*(I?.226:Z?.123:.025),pe.rotation.y=W,gt.rotation.y=I?-.15:-.56*(k+W)}for(let{sh:Wt,el:pe,k:gt}of C){let rt=.46*gt*Rt(G)*U+.035,F=-.194-U*(V?.97:.37),B=.084;(Z||ct)&&(rt=-.52,F=-1.9,B=.14),Pt&&gt<0&&(rt=-.62,F=-1.67,B=.002),Ue&&gt<0&&(rt=.63,F=-1.16,B=.66),it>0&&gt===Ht&&(rt+=(-1.65+(Pe?.3:.01)-rt)*it,F+=(-.04-(Pe?.49:.02)-F)*it,B+=Ft===2?.6*it:.01),Ne>0&&(rt=-1.81*Ne,F=-.17,B=.3*Ne),I&&(rt=-.98,F=-.31,B=.11),Wt.rotation.set(gt*B,rt,gt*(Z?-.28:0),"XYZ"),pe.rotation.y=F}}return{root:x,animate:N}}var jc=[16053746,1454174,10555935,12172737,4935509,940604],Y={},fn={body:{},tail:{}},so,un,tl,di,el,pi,Ji,nl;function De(r,t){let e=new qt({color:r});return t&&(e.userData.glow=!0),e}function ro(){so||(so=De(2307395),un=De(1579549),tl=De(1315860),di=De(9409689),el=De(5527644),pi=De(14674687,!0),Ji=De(15263976),nl=De(3159098),fn.head=pi,fn.plate=Ji)}function pp(r){return ro(),fn.body[r]||(fn.body[r]=De(jc[r%jc.length])),fn.body[r]}function mp(r){return ro(),fn.tail[r]||(fn.tail[r]=De(8000016,!0)),fn.tail[r]}function Qc(r,t,e,n){let i=new ii;i.moveTo(r[0][0],r[0][1]);for(let a=1;a<r.length;a++)t[a]?i.quadraticCurveTo(t[a][0],t[a][1],r[a][0],r[a][1]):i.lineTo(r[a][0],r[a][1]);i.closePath();let s=new ki(i,{depth:e,bevelEnabled:!0,bevelThickness:n,bevelSize:n*.8,bevelSegments:2,steps:1});return s.translate(0,0,-e/2),s.rotateX(Math.PI/2),s.computeVertexNormals(),s}function gp(){Y.body||(Y.body=Qc([[2.03,.35],[2.06,.62],[1.62,.86],[.62,.95],[-1.38,.99],[-1.95,.96],[-2.05,.78],[-2.06,.42],[-1.9,.3],[1.9,.3]],[null,[2.04,.78],[1.98,.92],null,null,[-1.8,1],null,null,null,null],1.6,.06),Y.cabin=Qc([[.62,.94],[.12,1.4],[-.62,1.43],[-1.32,.97]],[null,[.28,1.28],null,[-.9,1.16]],1.44,.04),Y.roof=new Lt(.85,1.48,.06,2,.03),Y.under=new Lt(3.5,1.5,.14,1,.04),Y.bump=new Lt(.24,1.72,.3,2,.06),Y.seam=new _t(.02,.02,.55),Y.handle=new Lt(.17,.05,.04,1,.015),Y.mirror=new Lt(.1,.16,.07,1,.02),Y.stalk=new _t(.05,.1,.03),Y.tire=new Dt(.33,.33,.22,16),Y.rim=new Dt(.2,.2,.225,12),Y.hub=new Dt(.07,.07,.24,8),Y.head=new Lt(.06,.5,.12,1,.02),Y.tail=new Lt(.06,.44,.14,1,.02),Y.plate=new _t(.02,.44,.13),Y.divider=new _t(.068,.033,.422),Y.trim=new _t(1.87,.037,.035),Y.lightBar=new _t(.04,1.22,.027),Y.lamp=new _t(.02,.295,.032),Y.dash=new _t(.025,.062,.028),Y.crown=new _t(.047,.114,.068),Y.spoke=new _t(.34,.256,.03),Y.sill=new Lt(2.9,1.56,.1,1,.03))}function at(r,t,e,n,i){let s=new Yt(r,t);return s.position.set(e,n,i),s}function il(r=0){gp(),ro();let t=pp(r),e=mp(r).clone(),n=new Mt,i=new Mt;n.add(i),i.add(at(Y.body,t,0,0,0)),i.add(at(Y.cabin,so,.06,0,.02)),i.add(at(Y.roof,t,-.28,0,1.42)),i.add(at(Y.under,un,-.1,0,.26)),i.add(at(Y.sill,un,-.05,0,.24)),i.add(at(Y.bump,un,2.02,0,.42)),i.add(at(Y.bump,un,-2.02,0,.42));for(let c of[1,-1]){for(let h of[.62,-.92])i.add(at(Y.seam,un,h,c*.875,.64));i.add(at(Y.handle,di,-.15,c*.865,.82)),i.add(at(Y.handle,di,-.82,c*.865,.82)),i.add(at(Y.divider,un,-.18,c*.77,1.215)),i.add(at(Y.trim,di,-.285,c*.786,1.018)),i.add(at(Y.lamp,pi,-2.107,c*.595,.839)),i.add(at(Y.dash,e,-2.15,c*.671,.447)),i.add(at(Y.dash,pi,2.152,c*.677,.435)),i.add(at(Y.stalk,nl,.72,c*.9,1)),i.add(at(Y.mirror,t,.78,c*.97,1.02))}i.add(at(Y.lightBar,e,-2.099,0,.793)),i.add(at(Y.crown,di,-2.113,0,.726));for(let c of[.605,.651,.697])i.add(at(Y.lightBar,un,2.094,0,c));i.add(at(Y.head,pi,2.05,.58,.72)),i.add(at(Y.head,pi,2.05,-.58,.72)),i.add(at(Y.tail,e,-2.07,.56,.82)),i.add(at(Y.tail,e,-2.07,-.56,.82)),i.add(at(Y.plate,Ji,2.15,0,.38)),i.add(at(Y.plate,Ji,-2.15,0,.46));let s=[],a=[];for(let c of[1,-1])for(let h of[1,-1]){let u=new Mt;u.position.set(c*1.31,h*.74,.33);let f=new Yt(Y.tire,tl),d=new Yt(Y.rim,di),p=new Yt(Y.hub,el);for(let x of[f,d,p])x.rotation.x=0,u.add(x);let m=new Mt;for(let x=0;x<3;x++){let _=at(Y.spoke,Ji,0,0,0);_.rotation.y=x*Math.PI/3,m.add(_)}u.add(m),n.add(u),s.push([f,d,p,m]),c>0&&a.push(u)}let o=!1;function l({spin:c=0,steer:h=0,braking:u=!1}={}){for(let f of s)for(let d of f)d.rotation.y=c;for(let f of a)f.rotation.z=h;u!==o&&(o=u,e.color.setHex(o?16722456:8000016))}return{root:n,animate:l}}var $i=new Map,sl={},ao=new Map;var Je=r=>($i.has(r)||$i.set(r,new qt({color:r})),$i.get(r)),mn=(r,t)=>sl[r]??(sl[r]=t()),dn=(r,t,e,n)=>mn(`r${r},${t},${e},${n}`,()=>new Lt(r,t,e,2,n)),Nn=(r,t,e)=>mn(`b${r},${t},${e}`,()=>new _t(r,t,e)),pn=(r,t,e=10)=>mn(`c${r},${t},${e}`,()=>{let n=new Dt(r,r,t,e);return n.rotateX(Math.PI/2),n}),oo=(r,t,e,n=10)=>mn(`y${r},${t},${e},${n}`,()=>{let i=new Dt(r,t,e,n);return i.rotateX(Math.PI/2),i}),co=(r,t,e=12)=>mn(`q${r},${t},${e}`,()=>new Dt(r,r,t,e)),xp=r=>mn(`s${r}`,()=>new In(r,12,10)),lo=(r,t,e)=>mn(`t${r},${t},${e}`,()=>{let n=new ue(r,t,8,18,e);return n.rotateX(Math.PI/2),n}),et=(r,t,e=0,n=0,i=0,s=0,a=0,o=0)=>{let l=new Yt(r,t);return l.position.set(e,n,i),l.rotation.set(s,a,o),l},vp=[["#6fd0b8","#f2ead8"],["#f0c53d","#26282d"],["#f0a0b8","#f5f1e8"],["#c9ccd2","#2a2d33"],["#d8402f","#efe8da"],["#3a6fd0","#e8e2d4"],["#26282d","#c9ccd2"]],yp="#232529",_p="#151517",al="#b8bdc6";if(!$i.has("glow")){let r=new qt({color:"#fff3cf"});r.userData.glow=!0,$i.set("glow",r)}function rl(r){let t=new Mt,e=Je(_p),n=Je(al),i=Je("#2b2e33");t.add(et(lo(.21,.075,Math.PI*2),e)),t.add(et(co(.135,.06),n)),t.add(et(co(.045,.09),i));for(let s=0;s<3;s++)t.add(et(Nn(.24,.03,.03),n,0,0,0,0,s*Math.PI/3));return t.add(et(co(.02,.17),n)),r.push(t),t}function ol(r=0){let t=r%7,[e,n]=vp[t],i=Je(e),s=Je(n),a=Je(yp),o=Je(al);ao.has(t)||ao.set(t,new qt({color:"#8a1712"}));let l=ao.get(t).clone();l.color.set("#8a1712"),l.userData.glow=!1;let c=new Mt,h=[],u=rl(h);u.position.set(-.62,0,.285),c.add(u);let f=new Mt;f.position.set(.45,0,0),c.add(f);let d=rl(h);d.position.set(.15,0,.285),f.add(d),f.add(et(oo(.024,.028,.85),o,.065,.12,.715,0,-.201)),f.add(et(oo(.024,.028,.85),o,.065,-.12,.715,0,-.201)),f.add(et(pn(.022,.66,8),o,-.02,0,1.13,Math.PI/2)),f.add(et(pn(.032,.14,8),a,-.02,.26,1.13,Math.PI/2)),f.add(et(pn(.032,.14,8),a,-.02,-.26,1.13,Math.PI/2)),f.add(et(pn(.012,.22,6),o,-.02,.33,1.26)),f.add(et(pn(.012,.22,6),o,-.02,-.33,1.26)),f.add(et(pn(.05,.02,10),a,-.03,.36,1.38,.35)),f.add(et(pn(.05,.02,10),a,-.03,-.36,1.38,-.35)),f.add(et(oo(.088,.078,.1),s,.13,0,.98,0,-.2)),f.add(et(xp(.075),Je("glow"),.17,0,.97));let p=mn("ls",()=>{let x=new Dt(.34,.34,.62,16,1,!0,Math.PI/2-1.15,2.3);return x.rotateX(Math.PI/2),x});f.add(et(p,i,-.15,0,.62)),f.add(et(dn(.3,.1,.42,.04),s,-.15,0,.94)),f.add(et(lo(.3,.05,Math.PI*.75),s,.15,0,.32,0,-.39)),c.add(et(dn(.65,.37,.09,.03),a,.02,0,.235)),c.add(et(Nn(.44,.3,.02),s,.02,0,.285)),c.add(et(dn(.85,.36,.42,.1),i,-.35,0,.5)),c.add(et(dn(.7,.18,.36,.06),s,-.32,0,.335)),c.add(et(dn(.21,.31,.36,.09),i,.34,0,.68)),c.add(et(dn(.64,.36,.12,.05),a,-.18,0,.72)),c.add(et(dn(.3,.08,.26,.03),a,-.4,0,.655)),c.add(et(Nn(.18,.26,.02),o,-.82,0,.72)),c.add(et(Nn(.05,.23,.08),l,-.84,0,.6,0,0,0)),c.add(et(Nn(.02,.2,.11),Je("#e8e6df"),-.79,0,.46)),c.add(et(lo(.3,.055,Math.PI),s,-.62,0,.3)),c.add(et(dn(.16,.2,.34,.05),i,-.74,0,.6)),c.add(et(Nn(.77,.025,.03),o,-.35,.215,.5)),c.add(et(Nn(.77,.025,.03),o,-.35,-.215,.5)),c.add(et(pn(.012,.3,6),a,.02,.17,.16,.55));function m(x){let _=x.spin||0,v=x.steer||0;for(let y of h)y.rotation.y=_;f.rotation.z=v;let g=!!x.braking;l.color.set(g?"#ff3524":"#8a1712"),l.userData.glow=g}return{root:c,animate:m}}var cl={},Mp=new Lt(1,1,1,1,.14),ho=new ue(1,.074,6,36),uo=new An(.68,1.45,6).rotateX(-Math.PI/2),ll=new Cn(1,1),Sp=(r,t)=>{let e=r+"|"+(t?1:0),n=cl[e];return n||(n=new qt({color:r}),t&&(n.userData.glow=!0),cl[e]=n),n};function D(r,t,e,n,i,s,a,o,l,c=Mp){let h=new Yt(c,Sp(o,l));return h.scale.set(t,e,n),h.position.set(i,s,a),r.add(h),h}function Jt(r,t,e,n){let i=new Mt;return i.position.set(t,e,n),r.add(i),i}var $e=(r,t,e)=>r+(t-r)*e,bp=[{hair:3810328,top:12606064,acc:15261128,pants:9080728,pants2:8159888,shoe:3355450,st:0},{hair:1314830,top:14209732,acc:11027508,pants:2894900,pants2:2500142,shoe:3812386,st:1},{hair:6965800,top:4881080,acc:3038354,pants:4210762,pants2:3684415,shoe:14211288,st:2},{hair:8141350,top:3824200,acc:2237998,pants:6969920,pants2:6049336,shoe:2763310,st:3}];function hl(r,t=0){let e=r==="beast",n=e?1.62:1,i=e?1.9:1,s;if(r==="student")s={skin:15118983,hair:1905688,pants:3890063,pants2:3363198,shoe:2500140,top:3116928,panA:14272672,panB:2785395,sleeve:14272672,cuff:2785395,pack:11678768,pack2:9184288,strap:7216152};else if(r==="npc"){let p=bp[t%4];s={skin:14725264,hair:p.hair,pants:p.pants,pants2:p.pants2,shoe:p.shoe,top:p.top,acc:p.acc,st:p.st}}else r==="guard"?s={skin:14198912,hair:2365970,pants:1845832,pants2:1582145,shoe:1315866,uni:1977422,uni2:1516350,cap:1713989,badge:14201402,belt:1381659,buckle:13159634,strip:15912762}:r==="flux"?s={skin:15258310,hair:2366003,hp:10119904,teal:3530968,coatW:15659766,coatB:3829720,pants:2237998,pants2:1843240,shoe:2830656,dark:1055266,dev:10481898}:r==="ember"?s={skin:14198904,hair:10119716,armor:2170150,armor2:2893619,gold:13148224,cape:9314078,lava:16738854,blade:2829107,edge:16756816,pants:2170150,pants2:1709854,shoe:1710111}:s={skin:7038041,stone:7038041,stone2:5656649,horn:3814702,lava:16734750,pants:5656649,pants2:4867391,shoe:3814702,fist:5656649,eye:16765514};s.top??=s.uni||s.coatW||s.armor||s.stone;let a={gap:null,dev:null,rb:null,cape:null},o=new Mt;for(let p of[1,-1]){let m=Jt(o,0,.13*i*p,.98*n);a["h"+p]=m,D(m,.17*i,.19*i,.46*n,0,0,-.23*n,s.pants),r==="ember"&&D(m,.03,.13*i,.2*n,.1,0,-.22*n,s.lava,1);let x=Jt(m,0,0,-.46*n);a["k"+p]=x,D(x,.14*i,.16*i,.42*n,0,0,-.21*n,s.pants2||s.pants),r==="ember"&&D(x,.04,.16*i,.36*n,.09,0,-.19*n,s.armor),D(x,.24*n,.13*i,.11*n,.05*n,0,-.47*n,s.shoe),D(x,.1*n,.13*i,.03,.16*n,0,-.47*n,e?s.stone2:14211288)}let l=new Mt;l.position.z=1.02*n,o.add(l),a.up=l;let c=new Mt;l.add(c),a.sp=c;let h=e?s.stone:s.uni||s.top||s.armor;if(D(c,.24*i,.4*i,.55*n,0,0,.3*n,h),r==="student"&&(D(c,.03,.4*i,.52*n,.13,0,.3*n,s.panA),D(c,.03,.4*i,.52*n,-.13,0,.3*n,s.panA),D(c,.1,.3*i,.06,.1,0,.565*n,s.panB),D(c,.22,.06,.05,0,0,.055*n,s.panB)),r==="guard"&&(D(c,.02,.34*i,.06,.13,0,.42*n,s.strip,1),D(c,.02,.34*i,.06,-.13,0,.42*n,s.strip,1),D(c,.04,.1,.05,.13,.13,.53*n,s.badge),D(c,.06,.36*i,.1,0,0,.02*n,s.belt),D(c,.03,.06,.07,.13,0,.02*n,s.buckle)),r==="flux"){D(c,.05,.42*i,.3*n,.1,-.12*i,.22*n,s.coatB),D(c,.05,.44*i,.3*n,-.16,0,.02*n,s.coatW),D(c,.05,.2*i,.26*n,-.16,-.13*i,.01*n,s.coatB),D(c,.02,.4*i,.4*n,-.24*i,0,.32*n,s.teal,1),D(c,.02,.26*i,.26*n,-.26*i,0,.32*n,s.dark),D(c,.02,.13*i,.13*n,-.28*i,0,.32*n,s.teal,1);let p=Jt(c,-.3*i,0,.62*n);a.dev=p;let m=D(p,.02,.34*i,.06,0,0,0,s.dev,1);m.rotation.x=.8;let x=D(p,.02,.34*i,.06,0,0,0,s.dev,1);x.rotation.x=-.8,a.rb=[];for(let _ of[1,-1]){let v=Jt(c,-.18*i,.1*i*_,.42*n);D(v,.02,.06,.36*n,-.1,.06*_,-.1,s.coatB).rotation.y=_*.5,D(v,.02,.05,.2*n,-.2,.1*_,-.26,s.teal,1).rotation.y=_*.8,a.rb.push(v)}}if(r==="ember"){D(c,.06,.36*i,.34*n,.11,0,.38*n,s.armor),D(c,.06,.36*i,.3*n,-.12,0,.36*n,s.armor2),D(c,.02,.26*i,.04,.145,0,.3*n,s.lava,1),D(c,.03,.44*i,.62*n,-.16*i,0,.24*n,s.cape);let p=Jt(c,-.19*i,0,.5*n);a.cape=p,p.rotation.x=0;let m=Jt(c,-.2*i,0,.4*n);for(let x of[1,-1]){let _=Jt(m,0,.11*i*x,.06);_.rotation.x=.65*x,D(_,.03,.06,.72*n,0,0,0,s.blade),D(_,.034,.016,.72*n,0,.032*x,0,s.edge,1),D(_,.05,.16,.06,0,0,-.3*n,s.gold)}}let u=Jt(c,0,0,.62*n);if(a.hd=u,e){D(u,.34*i,.42*i,.36*n,.02,0,.2*n,s.stone),D(u,.24*i,.28*i,.26*n,.22*i,0,.12*n,s.stone2),D(u,.18*i,.32*i,.1*n,.16*i,0,-.02*n,s.stone2);for(let p of[1,-1]){D(u,.03,.09*i,.06,.2*i,.12*i*p,.22*n,s.lava,1);let m=Jt(u,-.04,.19*i*p,.34*n);m.rotation.z=p*.35,D(m,.09,.1,.24*n,0,0,.06*n,s.horn);let x=D(m,.07,.08,.22*n,-.05,0,.24*n,s.horn);x.rotation.y=.6;let _=D(m,.05,.06,.16*n,-.1,0,.4*n,s.horn);_.rotation.y=1.2,D(u,.05,.13*i,.14*n,-.06,.25*i*p,.24*n,s.stone2),D(u,.02,.05,.03,.28*i,.07*i*p,.02*n,15261904)}D(u,.03,.05,.03,.28*i,0,.02*n,15261904)}else{if(D(u,.19,.23,.24,0,0,.12*n,s.skin),D(u,.02,.045,.05,.105,.055,.135*n,2106412),D(u,.02,.045,.05,.105,-.055,.135*n,2106412),D(u,.02,.06,.02,.108,.055,.175*n,s.hair),D(u,.02,.06,.02,.108,-.055,.175*n,s.hair),D(u,.03,.03,.035,.115,0,.1*n,s.skin),D(u,.04,.03,.07,-.01,.125,.1*n,s.skin),D(u,.04,.03,.07,-.01,-.125,.1*n,s.skin),D(u,.22,.25,.07,.005,0,.215*n,s.hair),D(u,.05,.21,.05,.095,0,.195*n,s.hair),D(u,.1,.25,.2,-.1,0,.1*n,s.hair),r==="student"&&(D(u,.06,.08,.06,-.02,.1,.24*n,s.hair),D(u,.06,.08,.07,-.03,-.09,.235*n,s.hair)),r==="npc"&&s.st===1&&D(u,.08,.26,.5,-.11,0,-.06,s.hair),r==="npc"&&s.st===2){let p=Jt(u,-.1,0,.2);D(p,.07,.08,.26,-.08,0,-.1,s.hair).rotation.y=.9,D(p,.05,.06,.14,-.16,0,-.24,s.hair).rotation.y=1.2}if(r==="npc"&&s.st===3&&D(u,.1,.12,.1,-.06,0,.27,s.hair),r==="npc"&&s.st===0&&D(u,.18,.04,.16,.02,.13,.14,s.hair),r==="npc"&&s.acc&&s.st!==3&&D(c,.09,.22,.08,.1,0,.545*n,s.acc),r==="guard"&&(D(u,.1,.2,.03,.13,0,.235*n,s.cap),D(u,.16,.24,.09,-.01,0,.275*n,s.cap),D(u,.02,.05,.05,.07,0,.275*n,s.badge,1)),r==="flux"){for(let p of[1,-1])D(u,.06,.05,.1,-.01,.145*p,.115*n,s.teal,1);D(u,.11,.3,.035,.01,0,.235*n,s.teal,1),D(u,.04,.08,.05,.06,.1,.2*n,s.hp),D(u,.04,.06,.05,.05,-.09,.185*n,s.hp)}if(r==="ember"){let p=Jt(u,-.08,0,.2);D(p,.09,.1,.24,-.08,0,-.08,s.hair).rotation.y=.7,D(p,.07,.08,.26,-.17,0,-.24,s.hair).rotation.y=1,D(p,.05,.06,.18,-.26,0,-.42,s.hair).rotation.y=1.15,D(p,.06,.11,.04,-.03,0,.02,s.gold)}}for(let p of[1,-1]){let m=Jt(c,0,.3*i*p,.5*n);a["s"+p]=m,(r==="ember"||r==="guard"||e)&&D(m,.2*i,.16*i,.14*n,0,.02*p,.01*n,r==="guard"?s.uni2:e?s.stone2:s.armor),D(m,.15,.16,.3*n,0,0,-.15*n,e?s.stone:s.sleeve||s.top);let x=Jt(m,0,0,-.3*n);a["e"+p]=x,D(x,.13,.14,.28*n,0,0,-.14*n,e?s.stone2:s.cuff||s.sleeve||s.top),D(x,.145,.155,.05,0,0,-.265*n,r==="student"?s.cuff:r==="flux"?s.coatB:s.top||s.armor);let _=e?.3*i:.12;D(x,_,_,.12*n,0,0,-(.28*n+.06*n),e?s.fist:s.skin),r==="ember"&&D(x,.02,.1,.16*n,.08,0,-.12*n,s.lava,1)}if(r==="flux"){a.gap=[];for(let p=0;p<3;p++){let m=D(o,.08,.14,.22,0,(p-1)*.09,1.06*n,s.teal,1);m.visible=!1,a.gap.push(m)}}if(!e){if(D(u,.163,.152,.127,-.026,0,.195,s.hair,0,ll),r!=="guard")for(let p=0;p<12;p++){let m=p*2.399,x=Math.cos(m)<0,_=D(u,.075,.069,x?.174:.099,.127*Math.cos(m)-.022,.119*Math.sin(m),x?.14:.194,s.hair,0,uo);_.rotation.x=.33*Math.sin(m),_.rotation.y=.25+.24*Math.sin(p+3)}D(c,.26,.46,.135,0,0,.502,s.top),D(c,.26,.33,.18,0,0,.015,s.pants),D(c,.155,.17,.125,0,0,.59,s.skin),r==="guard"&&(D(u,.224,.268,.096,-.012,0,.291,s.cap),D(u,.106,.23,.022,.125,0,.239,s.cap),D(u,.016,.055,.048,.101,0,.287,s.badge,1))}if(r==="student"&&(D(c,.04,.065,.71,-.168,0,.32,4597558).rotation.x=-.63,D(c,.152,.374,.283,-.207,-.032,.182,s.pack).rotation.x=.09,D(c,.05,.37,.122,-.278,-.027,.24,16471353).rotation.x=.09,D(c,.032,.073,.092,-.312,-.041,.189,15850154),D(c,.29,.446,.095,-.035,0,.532,s.top)),r==="flux"){for(let p of a.dev.children)p.visible=!1;a.dev.position.set(-.31,0,.33),D(a.dev,.26,.26,.26,0,0,0,3665407,1,ho).rotation.y=Math.PI/2,D(a.dev,.194,.194,.194,0,0,0,16777215,1,ho).rotation.y=Math.PI/2;for(let p of[-1,1])D(c,.11,.242,.55,-.163,.115*p,-.085,p===1?s.coatW:s.coatB).rotation.y=.19,D(u,.098,.038,.098,-.016,.151*p,.135,s.dark,0,ll),D(u,.062,.062,.062,-.01,.184*p,.135,s.teal,1,ho).rotation.x=Math.PI/2;D(c,.29,.47,.158,-.031,0,.555,s.coatB)}if(r==="ember")for(let p of[-1,1]){D(a.cape,.066,.28,.76,-.066,.15*p,-.36,11475233).rotation.y=.24;let m=Jt(c,-.358,.025*p,.332);m.rotation.x=.73*p,D(m,.047,.067,1.06,0,0,0,s.blade),D(m,.053,.018,.945,0,.031*p,-.055,s.edge,1),D(m,.06,.208,.047,0,0,.32,s.gold,1),D(u,.061,.053,.27,-.18,.042*p,-.084,12616501,0,uo).rotation.y=.55}if(e)for(let p=-2;p<=2;p++)D(c,.34,.12,.85,-.25,.155*p,.68,s.lava,1,uo).rotation.y=2.54;let f=1.02*n;function d(p){let m=p.time||0,x=Math.min(1,Math.max(0,p.speed||0)),_=p.phase||0,v=p.punch||0,g=p.cast||0,y=p.hit||0,M=!!p.air,C=!!p.revived,w=Math.sin(_),T=Math.cos(_),P=-w*(e?.55:.78)*x,E=w*(e?.55:.78)*x,A=Math.max(0,w)*.95*x+.08,L=Math.max(0,-w)*.95*x+.08,N=w*.55*x,S=-w*.55*x,R=.21+.64*x,I=R,U=.06+Math.sin(m*1.6)*.03*(1-x),V=.12*x+y*.45-v*.22+g*.06;if(M&&(P=-.75,E=-.3,A=1.35,L=1.05,N=S=0,U=.55,V=.18),v>0&&(S=$e(S,-1.55,v),I=$e(I,.12,v),N=$e(N,.55,v),R=$e(R,.95,v)),g>0&&(N=$e(N,-2.1,g),S=$e(S,-2.1,g),R=$e(R,.45,g),I=$e(I,.45,g),U=$e(U,.38,g)),y>0&&(N+=y*.55,S-=y*.55,A+=y*.4,L+=y*.4),a.h1.rotation.y=P,a["h-1"].rotation.y=E,a.k1.rotation.y=A,a["k-1"].rotation.y=L,a.s1.rotation.y=N,a.s1.rotation.x=U,a["s-1"].rotation.y=S,a["s-1"].rotation.x=-U,a.e1.rotation.y=-R,a["e-1"].rotation.y=-I,a.sp.rotation.y=V,a.sp.rotation.z=v*-.3+g*.1,a.sp.rotation.x=Math.sin(m*1.4)*.02*(1-x)+y*-.08,a.hd.rotation.y=-y*.3+Math.sin(m*.9)*.05*(1-x)+Math.sin(m*.6)*.03,a.up.position.z=f+Math.abs(T)*.05*n*x+Math.sin(m*2)*.008,r==="flux"){let G=C?.52+Math.sin(m*4)*.045:0;if(a.up.position.z+=G,a.gap)for(let[Z,J]of a.gap.entries())J.visible=C,J.position.x=.09*Math.cos(m*4+Z*2.094),J.position.y=.09*Math.sin(m*4+Z*2.094),J.position.z=1.03+G*.33,J.scale.set(.025,.025,G*.79);a.dev&&(a.dev.rotation.x=m*2.2),a.rb&&a.rb.forEach((Z,J)=>{Z.rotation.y=(J?1:-1)*(.5+Math.sin(m*2+J*2)*.25),Z.rotation.x=Math.sin(m*1.7+J)*.15})}a.cape&&(a.cape.rotation.y=Math.sin(m*2.1)*.1+x*Math.sin(_)*.08,a.cape.rotation.x=Math.sin(m*1.3)*.05)}return{root:o,animate:d}}var wp=`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in mat4 model;
layout(location=6) in vec4 tint;
layout(location=7) in float lit;
uniform mat4 vp;
uniform vec3 eye;
uniform vec3 sun;
uniform float night;
out vec4 pixel;
void main(){
 vec4 world=model*vec4(position,1.);
 vec3 c=tint.rgb;
 if(lit>.5){
   mat3 m=mat3(model);
   vec3 n=normalize(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
   float f=dot(n,sun);
   float light=.70+.12*n.z+.20*step(.0,f)+.13*step(.64,f);
   float rim=pow(1.-abs(dot(n,normalize(eye-world.xyz))),4.);
   c=c*light*mix(vec3(1.),vec3(.74,.81,1.),night)+rim*vec3(.095,.12,.17);
   if(lit>1.5)c=mix(c,vec3(.98,.16,.08),.72);
 }
 pixel=vec4(c,tint.a);
 gl_Position=vp*world;
}`,Tp=`#version 300 es
precision highp float;
in vec4 pixel;
out vec4 frag;
uniform float soft;
void main(){
  float fade=mix(1.,.67*smoothstep(1.5,6.2,1./gl_FragCoord.w),soft);
  frag=vec4(pixel.rgb,pixel.a*fade);
}`,Ep=new b(0,0,1),Ap=new b(0,1,0),Ke=new wt,gn=new b,xr=new b,mi=new ve,gi=new b,Rp=new _t,fo=new Cn(1,1),Cp=new Dt(.5,.5,1,5,1,!0),Ip=new ue(1,.013,4,64),vr=21,po=class{constructor(t,e){this.n=0,this.data=new Float32Array(32*vr),this.vao=t.createVertexArray(),t.bindVertexArray(this.vao);for(let[n,i]of["position","normal"].entries())t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,e.attributes[i].array,t.STATIC_DRAW),t.vertexAttribPointer(n,3,t.FLOAT,!1,0,0),t.enableVertexAttribArray(n);this.index=!!e.index,this.index&&(t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint16Array(e.index.array),t.STATIC_DRAW)),this.count=this.index?e.index.count:e.attributes.position.count,this.stream=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,this.stream);for(let n=0;n<6;n++)t.vertexAttribPointer(n+2,n===5?1:4,t.FLOAT,!1,4*vr,n*16),t.enableVertexAttribArray(n+2),t.vertexAttribDivisor(n+2,1);t.bindVertexArray(null)}add(t,e,n,i){let s=this.n++*vr;if(s>=this.data.length){let o=new Float32Array(this.data.length*2);o.set(this.data),this.data=o}let a=this.data;a.set(t.elements,s),s+=16,a[s++]=(e>>16&255)/255,a[s++]=(e>>8&255)/255,a[s++]=(e&255)/255,a[s++]=n,a[s]=i}draw(t){this.n&&(t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.stream),t.bufferData(t.ARRAY_BUFFER,this.data,t.STREAM_DRAW,0,this.n*vr),this.index?t.drawElementsInstanced(t.TRIANGLES,this.count,t.UNSIGNED_SHORT,0,this.n):t.drawArraysInstanced(t.TRIANGLES,0,this.count,this.n),this.n=0)}},yr=class{constructor(t){this.gl=t,this.groups=[new Map,new Map,new Map];let e=this.program=t.createProgram();for(let[n,i]of[[t.VERTEX_SHADER,wp],[t.FRAGMENT_SHADER,Tp]]){let s=t.createShader(n);if(t.shaderSource(s,i),t.compileShader(s),!t.getShaderParameter(s,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(s));t.attachShader(e,s),t.deleteShader(s)}if(t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))throw Error(t.getProgramInfoLog(e));for(let n of["vp","eye","sun","night","soft"])this[n]=t.getUniformLocation(e,n)}add(t,e,n,i=1,s=!1,a=0){if(!(i>.003))return;let o=this.groups[s?2:i<1?1:0],l=o.get(t);l||o.set(t,l=new po(this.gl,t)),l.add(e,n,i,a)}actor(t,e){if(t.root.updateMatrixWorld(),t.root.traverseVisible(i=>{if(!i.isMesh)return;let s=i.material;this.add(i.geometry,i.matrixWorld,s.color.getHex(),s.opacity,!1,e.hit>.6?2:s.userData.glow?0:1)}),e.vehicle){let i=e.kind==="car";Ke.makeRotationZ(e.yaw).scale(gi.set(i?2.23:.95,i?.93:.34,.032)).setPosition(e.x,e.y,e.base+.125),this.add(fo,Ke,527643,.45);return}if(e.seat)return;let n=e.type==="beast"?.9:.44;Ke.makeScale(n,n*.81,.022).setPosition(e.x,e.y,e.base+.13),this.add(fo,Ke,1250854,.44)}ball(t,e,n,i,s,a,o=!0){Ke.makeScale(i,i,i).setPosition(t,e,n),this.add(fo,Ke,s,a,o)}line(t,e,n,i,s,a,o,l,c,h=!0){gn.set(i-t,s-e,a-n);let u=gn.length();u<1e-6||(xr.set(t+gn.x/2,e+gn.y/2,n+gn.z/2),gi.set(o,u,o),mi.setFromUnitVectors(Ap,gn.normalize()),this.add(Cp,Ke.compose(xr,mi,gi),l,c,h))}ring(t,e,n,i,s,a,o,l=0,c=0,h=1){i>.001&&(mi.setFromUnitVectors(Ep,gn.set(l,c,h).normalize()),gi.set(i,i,Math.max(i,s*36)),this.add(Ip,Ke.compose(xr.set(t,e,n),mi,gi),a,o,!0))}rubble(t){let e=t.size*Math.min(1,t.life*2);mi.setFromAxisAngle(gn.set(.39,.72,.53).normalize(),t.rot),this.add(Rp,Ke.compose(xr.set(t.x,t.y,t.z),mi,gi.set(e,e*.67,e*.52)),t.color,1,!1,1)}flush(t,e,n){let i=this.gl;i.useProgram(this.program),i.uniformMatrix4fv(this.vp,!1,t.elements),i.uniform3fv(this.eye,e),i.uniform3fv(this.sun,n.uSun),i.uniform1f(this.night,n.uNight);for(let s=0;s<3;s++){i.uniform1f(this.soft,s===2?1:0),s===1&&(i.depthMask(!1),i.enable(i.BLEND)),s===2&&i.blendFunc(i.SRC_ALPHA,i.ONE);for(let a of this.groups[s].values())a.draw(i)}i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.disable(i.BLEND),i.depthMask(!0),i.bindVertexArray(null)}};var Ae=Math,Pp=2*Ae.PI,xt=Ae.sin,de=Ae.cos,_r=Ae.hypot,mo=Ae.pow,Ee=Ae.min,Le=Ae.max,Dp=Ae.abs,Lp=Ae.sqrt;function Ct(r){return r|=0,r=Ae.imul(r^r>>>16,73244475),r=Ae.imul(r^r>>>16,73244475),r^=r>>>16,(r>>>0)/4294967296}function Fn(r){let t=Ct(r)*Pp,e=Ct(r+101)*2-1,n=Lp(Le(0,1-e*e));return[de(t)*n,xt(t)*n,e]}function Up(r,t){let e=t.x,n=t.y,i=t.z,s=t.age,a=t.life,o=(t.seed|0)^461845907,l=Le(4,t.radius||17),c=Ee(1,s*5)*Ee(1,(a-s)*3);if(c<=0)return;let h=[-.371,.928,0,-.896,-.358,.258],u=[.196,-.981,0,.277,.055,-.922],f=s*1.6,d=Le(1.1,l*.19)*Ee(1,s*4);r.ball(e,n,i,d*1.9,1326335,.28*c),r.ball(e,n,i,d,132108,.94*c,!1),r.ring(e,n,i,d,d*.1,10478847,.92*c,.2,.15,.97),r.ring(e,n,i,d*.97,d*.07,4029951,.75*c,.95,-.2,.2);for(let x=0;x<4;x++){let _=f*(.5+x*.17)+x*1.4,v=xt(_)*.5,g=de(_*.8+x)*.5,y=_r(v,g,1),M=d*(1.55+x*.5);r.ring(e,n,i,M,Le(.1,M*.055),x&1?7329535:2252031,(.5-x*.07)*c,v/y,g/y,1/y)}r.ring(e,n,i,l*.98,.07,3107839,.16*c,.1,.15,1);for(let x=0;x<6;x++){let _=x&1?h:u,v=f*(2.1+x%3*.5)+x*1.1,g=d*(2.2+x%3*.6)+xt(s*3+x)*.2,y=d*(.14+x%3*.04);for(let M=0;M<2;M++){let C=v-M*.24,w=de(C),T=xt(C);r.ball(e+g*(w*_[0]+T*_[3]),n+g*(w*_[1]+T*_[4]),i+g*(w*_[2]+T*_[5]),M?y*.55:y,M?3108351:x&1?13169407:5215999,(M?.45:.8)*c)}}let p=d*1.25,m=l*.98-p;for(let x=0;x<26;x++){let _=o+x*271,v=Fn(_+7),g=(s*(.45+.55*Ct(_+3))+Ct(_+5))%1,y=p+m*mo(1-g,1.25),M=y+m*.14*(.5+Ct(_+9))*(.35+.65*g),C=c*(.14+.86*g*g)*Ee(1,(1-g)*8+.15),w=x%3;r.line(e+v[0]*M,n+v[1]*M,i+v[2]*M,e+v[0]*y,n+v[1]*y,i+v[2]*y,.07+Ct(_+13)*.06,w==0?16777215:w==1?8380671:4029951,C)}}function Np(r,t){let e=t.x,n=t.y,i=t.z,s=t.age,a=t.life,o=t.yaw||0,l=(t.seed|0)^1759714724,c=Le(.6,t.radius||2),h=Ee(1,s*9)*Ee(1,(a-s)*5);if(h<=0)return;let u=de(o),f=xt(o);for(let d=7;d>=0;d--){let p=d/7,m=c*(.8+d*1.1),x=xt(s*10+d*.9+l)*c*.2*p;r.ball(e-u*m-f*x,n-f*m+u*x,i+de(s*8+d*1.1)*c*.18*p,c*(.16+.74*(1-p)*(1-p)),d&1?16738842:16719667,(.4*(1-p)*(1-p)+.04)*h)}r.ball(e,n,i,c*1.45,16722474,.35*h),r.ball(e,n,i,c*.84,2359304,.88*h,!1),r.ring(e,n,i,c*.98,c*.16,16751194,.9*h,u,f,.1),r.ring(e,n,i,c*.93,c*.1,16725576,.75*h,-f,u,.25);for(let d=0;d<7;d++){let p=l+d*313,m=Fn(p),x=c*(1.5+.9*Ct(p+3)+.25*xt(s*11+d)),_=.55+.45*xt(s*18+d*2.2);r.line(e+m[0]*c*.95,n+m[1]*c*.95,i+m[2]*c*.95,e+m[0]*x,n+m[1]*x,i+m[2]*x,.07,d%3?16742970:16765088,.55*_*h)}for(let d=0;d<5;d++){let p=l+d*173+5,m=Fn(p),x=e-u*(c+.4),_=n-f*(c+.4),v=i,g=c*(1.8+1.6*Ct(p+2)),y=x-u*g*.5+m[0]*c*.35,M=_-f*g*.5+m[1]*c*.35,C=v+m[2]*c*.35,w=x-u*g+m[0]*c*.15,T=_-f*g+m[1]*c*.15,P=v+m[2]*c*.15,E=Dp(.35+.35*xt(s*24+d*1.9))*h;r.line(x,_,v,y,M,C,.06,16730682,E),r.line(y,M,C,w,T,P,.05,16751194,E*.8)}}function Fp(r,t){let e=t.x,n=t.y,i=t.z,s=t.age,a=t.life,o=(t.seed|0)^1013904242,l=Le(2,t.radius||7),c=Ee(1,s*6)*Ee(1,(a-s)*3.5);if(c<=0)return;let h=l*.62*Ee(1,.35+s*3);r.ball(e,n,i,h*1.45,5907199,.26*c),r.ball(e,n,i,h,459544,.95*c,!1),r.ring(e,n,i,h,h*.075,13214975,.9*c,.1,.15,1),r.ring(e,n,i,h*.97,h*.055,9063935,.75*c,1,.2,.15);for(let d=0;d<18;d++){let p=o+d*137+9,m=Fn(p),x=Fn(p+31),_=m[0]*x[0]+m[1]*x[1]+m[2]*x[2],v=m[0],g=m[1],y=m[2],M=x[0]-v*_,C=x[1]-g*_,w=x[2]-y*_,T=_r(M,C,w)||1;M/=T,C/=T,w/=T;let P=-1.2-Ct(p+3)*.5,E=1.2+Ct(p+5)*.5,A=d&1?4761343:16727381,L=.07+.09*Ct(p+7),N=0,S=0,R=0;for(let I=0;I<=4;I++){let U=P+(E-P)*I/4,V=h*(1.08+(I&&I<4?.1*xt(s*9+d*1.7+I*2.3):0)),G=de(U),Z=xt(U),J=e+V*(G*v+Z*M),ct=n+V*(G*g+Z*C),it=i+V*(G*y+Z*w);I&&r.line(N,S,R,J,ct,it,L,A,.78*c),N=J,S=ct,R=it}}for(let d=0;d<6;d++){let p=s*(.35+d*.08)+d*1.1,m=xt(p)*.8,x=de(p*1.25+d)*.8,_=de(p*.7+d*.5)*.65,v=_r(m,x,_)||1;r.ring(e,n,i,h*(1.14+.07*(d%3)),.13,d<3?3114751:16725328,.62*c,m/v,x/v,_/v)}let u=de(s*3.3)*h*.4*xt(s*5.2),f=xt(s*3.3)*h*.4*xt(s*5.2);r.ball(e+u,n+f,i+h*.08,h*.3,3112447,.82*c),r.ball(e-u,n-f,i-h*.08,h*.3,16723789,.82*c),r.ball(e,n,i,h*.13,16777215,.85*c);for(let d=0;d<6;d++){let p=s*(2.1+d*.13)+d*.8,m=h*(1.22+.07*(d%2));r.ball(e+m*de(p),n+m*xt(p),i+m*.55*xt(p*1.3+d),.16+.07*(d%2),d&1?6994175:16734830,.8*c)}}function Op(r,t){let e=t.x,n=t.y,i=t.z,s=t.age,a=t.life,o=(t.seed|0)^1540483477,l=Le(2,t.radius||6),c=Ee(1,Le(0,s/a)),h=1-mo(1-c,2.4),u=l*(.1+.9*h),f=Ee(1,s*14)*mo(1-c,1.6);if(f<=0)return;let d=Le(0,1-c*3);d>0&&(r.ball(e,n,i,l*.2*d,14862591,.75*d),r.ball(e,n,i,l*.4*d,8006911,.32*d));for(let x=0;x<8;x++){let _=x*1.5708+.35+(x>3?.65:0),v=xt(_)*.9,g=de(_)*.9,y=.4+.45*xt(x*2.1+.5),M=_r(v,g,y)||1,C=u*(x>3?.58+.06*(x-4):1);r.ring(e,n,i,C,Le(.05,C*.035),x>3?x&1?14264063:10112511:x&1?11889663:7286015,(x>3?.26:.52)*f,v/M,g/M,y/M)}let p=[15785471,11691775,8006911],m=[15917311,11889663,8006911];for(let x=0;x<18;x++){let _=o+x*211+7,v=Fn(_),g=u*(.72+.5*Ct(_+3)),y=u*.22,M=.07+.06*Ct(_+4),C=p[x%3],w=e+v[0]*y,T=n+v[1]*y,P=i+v[2]*y;for(let E=1;E<=3;E++){let A=y+(g-y)*E/3,L=u*.13*(1-.45*E/3)*E/3,N=e+v[0]*A+L*(xt(s*23+x*1.7+E*2.1)+Ct(_+E*53)-.5),S=n+v[1]*A+L*(de(s*19+x*1.3+E*1.7)+Ct(_+E*71)-.5),R=i+v[2]*A+L*(xt(s*21+x*2.3+E*1.3)+Ct(_+E*97)-.5);r.line(w,T,P,N,S,R,M,C,.85*f),w=N,T=S,P=R}}for(let x=0;x<18;x++){let _=o+x*167+17,v=Fn(_),g=u*(.4+.85*Ct(_+3));r.ball(e+v[0]*g,n+v[1]*g,i+v[2]*g,l*(.025+.03*Ct(_+5)),m[x%3],.8*f)}}function ul(r,t){if(!r||!t)return;let e=t.kind;e=="blue"?Up(r,t):e=="red"?Np(r,t):e=="purple"?Fp(r,t):e=="burst"&&Op(r,t)}var xn=Math,fl=xn.imul,j=xn.sin,mt=xn.cos,Re=2*xn.PI,xi=r=>r<0?0:r>1?1:r,St=(r,t)=>r>t?r:t,ht=(r,t)=>r<t?r:t,Bp=(r,t)=>{let e=fl(r^t,73244475);return e=fl(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967296};function dl(r,t){let{kind:e,x:n,y:i,z:s}=t,a=t.yaw||0,o=t.radius||1,l=t.age||0,c=t.life||1,h=t.seed|0,u=xi(l/c),f=mt(a),d=j(a),p=r.ball.bind(r),m=r.line.bind(r),x=r.ring.bind(r),_=(g,y,M)=>[n+g*f-y*d,i+g*d+y*f,s+M],v=(g,y)=>Bp(g,h+y);if(e==="cut"){let g=St(1,o),y=xi(ht(u*10,(1-u)*3.2)),M=St(.1,ht(.33,g*.009)),C=(E,A,L)=>_(g*E,g*(.07*E+.012*j(Re*E))+A,g*(.2*E*E+.03*j(xn.PI*E))+L),w=[3.2,1.15,.8],T=[16521281,16757610,16777215],P=[.17,.78,.92];for(let E=0;E<3;E++){let A=(E-1)*g*.018,L=C(0,A,A*.7);for(let N=1;N<=12;N++){let S=N/12,R=C(S,A,A*.7);m(...L,...R,M*w[E],T[E],y*P[E]*(.7+.3*j(l*30+S*9+E)**2)),L=R}}for(let E=0;E<3;E++){let A=C(0,(E-1)*g*.022,(E-1)*g*.01);for(let L=1;L<=9;L++){let N=L/9,S=C(N,g*.035*(v(E*31+L,11)-.5)+(E-1)*g*.022,g*.04*(v(E*37+L,23)-.5)+(E-1)*g*.01);m(...A,...S,M*(.25+.55*v(E*43+L,41)),L%3?16737590:16777215,y*(.3+.4*v(E*41+L,37))),A=S}}for(let E=0;E<24;E++){let A=xi((u-v(E,202)*.35)*1.9),L=C(v(E,101),g*(v(E,31)-.5)*.12+(v(E,41)-.5)*g*.2*A,g*(v(E,51)-.5)*.1+g*.12*A*(v(E,61)-.2));p(...L,St(.05,ht(.45,g*.018*(.4+.8*v(E,7)))),E%4?16742433:16777215,y*(1-A*.75)*(.5+.5*v(E,71)))}p(...C(0,0,0),St(.16,ht(.26,g*.011)),16737088,y*.36)}else if(e==="domain"){let g=St(1,o),y=g*.72,M=xi(ht(u*6,(1-u)*3)),C=M*(.65+.35*j(l*4.2)**2),w=a+l*.18,T=St(.045,ht(.25,g*.0055)),P=[.17,.44,.73,.98],E=[.28,.62,.98,1.3];for(let A=0;A<4;A++)x(n,i,s+.04,g*P[A],T,A&1?5758207:11101695,M*(.55+.25*j(l*3+A)**2),0,0,1);for(let A=0;A<4;A++)x(n,i,s+y*j(E[A]),g*mt(E[A]),T*.8,A&1?7989503:6126847,M*.42*C,0,0,1);for(let A=0;A<14;A++){let L=w+A*Re/14,N=[n+g*mt(L),i+g*j(L),s];for(let S=1;S<=6;S++){let R=S/6*xn.PI/2,I=g*mt(R),U=[n+I*mt(L),i+I*j(L),s+y*j(R)];m(...N,...U,T,A&1?6284799:7829503,M*(.26+.22*j(l*4.7+S*.85+A*.7)**2)),N=U}}for(let A=0;A<40;A++){let L=.18+v(A,21)*1.28,N=w*(A&1?1:-1)+v(A,22)*Re+l*.14*(A&1?1:-1),S=ht(1.52,L+.07+v(A,23)*.03),R=(v(A,24)-.5)*.14,I=g*mt(L),U=g*mt(S);m(n+I*mt(N),i+I*j(N),s+y*j(L),n+U*mt(N+R),i+U*j(N+R),s+y*j(S),T,A%4?8051199:16777215,M*(.28+.4*j(l*9+A*1.7)**2))}for(let A=0;A<16;A++){let L=a+l*.5+A*Re/16,N=mt(L),S=j(L);m(n+N*g*.19,i+S*g*.19,s+.05,n+N*g*.94,i+S*g*.94,s+.05,T*.8,A&1?6284799:12613887,M*(.36+.18*j(l*5+A)**2))}for(let A=0;A<28;A++){let L=a+l*.85*(A&1?1:-1)+v(A,51)*Re,N=g*(.29+.63*v(A,52)),S=g*(.035+.05*v(A,53)),R=mt(L),I=j(L),U=n+R*N,V=i+I*N;m(U+I*S,V-R*S,s+.07,U-I*S,V+R*S,s+.07,T*.85,A%3?6809343:A&1?11692031:16777215,M*(.36+.44*j(l*8+A*2.1)**2))}for(let A=0;A<32;A++){let L=.22+v(A,61)*1.25,N=a+l*.12+v(A,62)*Re,S=g*mt(L);p(n+S*mt(N),i+S*j(N),s+y*j(L),St(.06,ht(.36,g*.007)),A%3?8841983:16777215,M*(.34+.36*j(l*6+A*2.3)**2))}}else if(e==="lava"){let g=St(1,o),y=xi(ht(u*5,(1-u)*3)),M=St(.07,ht(.3,g*.006)),C=[.16,.36,.6,.84,.99];for(let w=0;w<5;w++)x(n,i,s+.04,g*C[w],M,w&1?16742936:16758062,y*(.5+.22*j(l*3+w)**2),0,0,1);for(let w=0;w<12;w++){let T=a+w*Re/12+v(w,7)*.3;m(n+mt(T)*g*.16,i+j(T)*g*.16,s+.04,n+mt(T)*g*.9,i+j(T)*g*.9,s+.04,M*.8,w&1?16730898:16752672,y*.4*(.7+.3*j(l*5+w)**2))}p(n,i,s+.04+g*.035,St(.35,ht(.73,g*.019)),16732430,y*.36*(.75+.25*j(l*13)**2)),p(n,i,s+.04+g*.04,St(.2,ht(.36,g*.018)),16770183,y*.52);for(let w=0;w<32;w++){let T=(l*(.55+.5*v(w,12))+v(w,13))%1,P=T/.86;if(P>1)continue;let E=a+v(w,14)*Re,A=v(w,15),L=g*(.02+(.1+.26*A)*P),N=g*(.035+1.82*P-1.86*P*P),S=St(0,P-.09),R=g*(.02+(.1+.26*A)*S),I=g*(.035+1.82*S-1.86*S*S),U=y*(.55+.35*j(l*18+w*1.9)**2)*(1-P*.35),V=w%3?w%3===1?16756778:16734738:16773792;m(n+mt(E)*R,i+j(E)*R,s+I,n+mt(E)*L,i+j(E)*L,s+N,M*(.8+.6*v(w,16)),V,U),p(n+mt(E)*L,i+j(E)*L,s+N,St(.09,ht(.7,g*.011*(.6+.7*v(w,17)))),V,ht(1,U*1.2))}for(let w=0;w<36;w++){let T=(l*(.42+.38*v(w,31))+v(w,32))%1,P=a+v(w,33)*Re,E=g*(.12+.84*xn.sqrt(v(w,34))),A=g*(.58+.36*v(w,35)),L=St(0,T-.075),N=y*(.5+.4*j(l*16+w*2.3)**2),S=mt(P),R=j(P),I=E-g*.12*(1-T),U=E-g*.12*(1-L),V=s+A*(1-T)**1.65,G=s+A*(1-L)**1.65,Z=n+S*I,J=i+R*I;m(n+S*U,i+R*U,G,Z,J,V,M*(.7+.5*v(w,36)),16764726,N*.9),p(Z,J,V,St(.07,ht(.5,g*.008*(.6+.7*v(w,37)))),w%3?16766551:16777215,ht(1,N*1.25))}}else if(e==="hit"){let g=ht(8,St(.25,o)),y=xi(ht(u*24,(1-u)*2.4)),M=1-(1-u)**2,C=1-u,w=St(.025,ht(.2,g*.035));p(n,i,s,St(.14,ht(1.1,g*.22))*(1-u*.45),16777215,ht(1,y*1.1)),p(n,i,s,St(.24,ht(1.8,g*.42))*(1-u*.55),16766042,ht(1,y*.55)),x(n,i,s+g*.05,g*(.15+1.5*M),w*.7,16758062,y*.6*(1-u*.5),f,d,0);for(let T=0;T<10;T++){let P=a+T*Re/10+.18+l*2,E=g*(1.55+.9*v(T,30))*M,A=j(P*2)*E*.12,L=_(mt(P)*E*.22,j(P)*E*.22,A*.3),N=_(mt(P)*E,j(P)*E,A);m(...L,...N,w*(.8+.6*v(T,32)),T%3?16761914:16774856,y*(.4+.3*v(T,31))*(1-M*.35))}for(let T=0;T<28;T++){let P=v(T,41)*Re,E=2*v(T,42)-1,A=xn.sqrt(1-E*E),L=A*mt(P),N=A*j(P),S=E,R=g*(1.2+1.9*v(T,43))*M,I=-g*(.5+.7*v(T,44))*u*u,U=n+L*R,V=i+N*R,G=s+S*R+I,Z=g*(.22+.5*v(T,45))*C,J=U-L*Z,ct=V-N*Z,it=G-S*Z,Ft=y*(.65+.35*v(T,46));m(J,ct,it,U,V,G,w*(.65+.4*v(T,47)),T%4?16758819:16774064,Ft*.85),p(U,V,G,St(.025,ht(.22,g*.036*(.5+.7*v(T,48)))),T%5?16767315:16777215,ht(1,Ft*1.15))}}}var Mr=class{constructor(){this.reset()}reset(){this.scale=1,this.slow=0,this.fast=0}push(t){return t>0&&t<=250?(this.slow=t>45?this.slow+1:Math.max(0,this.slow-2),this.fast=t<28?this.fast+1:Math.max(0,this.fast-4),(this.slow>=30||this.fast>=120)&&(this.scale=this.slow>=30?Math.max(.65,this.scale-.12):Math.min(1,this.scale+.12),this.fast=this.slow=0),this.scale):this.scale}};var pl=Math.PI,Sr=class{constructor(t,e){this.g=e,this.engine=t,this.pace=new Mr,this.draw=new yr(t.gl),this.rigs=new Map,this.distance=3.55,this.high=100,t.damage=e.damage,t.drawActors=(...n)=>this.scene(...n)}scene(t,e,n){let i=this.g,s=this.draw,a={},o=i.traffic,l=o?.ride,c=i.entities.concat(i.fallen);if(o)for(let h of o.cars){if(ot(i.player,h)>(this.drone?135:82)||h.dead)continue;let f=new b(h.x,h.y,1).applyMatrix4(t);if(h!==l&&(f.z>1||f.z<-1||Math.abs(f.x)>1.55||Math.abs(f.y)>1.65))continue;let d=h.kind+h.variant,p=a[d]||0;a[d]=p+1;let m=d+":"+p;this.rigs.has(m)||this.rigs.set(m,(h.kind==="car"?il:ol)(h.variant));let x=this.rigs.get(m),_=i.damage.floor(h.x,h.y);x.root.position.set(h.x,h.y,_+.08+(h.fly||0)),x.root.rotation.set(h.kind==="bike"?-h.steer*.18:0,h.fly||0,h.yaw,"ZXY"),x.animate(h),s.actor(x,{...h,base:_,vehicle:!0}),h.kind==="bike"&&h.driver&&c.push({type:"npc",x:h.x,y:h.y,z:_,base:_,yaw:h.yaw,variant:h.variant,seat:h,phase:0,speed:0})}for(let h of c){let u=h===i.player?l:h.seat;if(u?.kind==="car"||this.fadePlayer&&h===i.player&&!this.drone)continue;let f=ot(i.player,h);if(f>(this.drone?155:85)&&!h.boss)continue;if(h!==i.player){let g=new b(h.x,h.y,h.z+1).applyMatrix4(t);if(g.z>1||g.z<-1||Math.abs(g.x)>1.18||Math.abs(g.y)>1.5)continue}if(this.drone&&h.type==="npc"&&f>60)continue;let d=h.type+(h.type==="npc"?h.variant%8:""),p=a[d]||0;a[d]=p+1;let m=d+":"+p;this.rigs.has(m)||this.rigs.set(m,(h.type==="beast"?hl:Kc)(h.type,h.variant));let x=this.rigs.get(m),_=h.hp<=0?Math.min(1,(.82-h.fall)*3.1):0,v=u?-.18:0;if(x.root.position.set(h.x+v*Math.cos(h.yaw),h.y+v*Math.sin(h.yaw),h.z+.082+_*.12),x.root.rotation.set(u?-.18*u.steer:0,_*-1.53,h.yaw,"ZXY"),x.root.scale.setScalar(h.boss?1.25:1),x.animate({...h,time:i.time+h.variant,ride:!!u}),s.actor(x,h),h.windup>0){let g=.16+.04*Math.sin(i.time*23);s.line(h.x,h.y,h.z+2.25,h.x,h.y,h.z+2.25+g,.085,16723992,1,!1),s.ball(h.x,h.y,h.z+2.16,.051,16726305,1,!1)}if(h.guard&&s.ring(h.x,h.y,h.z+.19,.75,.04,6216703,.95),h.revived)for(let g=0;g<2;g++){let y=i.time*3+pl*g,M=h.z+1.18+g*.068;s.ring(h.x,h.y,M,.37,.024,3730175,.88,Math.sin(y)*.19,Math.cos(y)*.19,1),s.ball(h.x+.37*Math.cos(y),h.y+.37*Math.sin(y),M,.041,10219519,.9)}if(h===i.player&&this.drone||h.boss||h.type==="guard"&&i.wanted){let g=h===i.player?3342335:h.boss?15546367:16725035;s.ring(h.x,h.y,h.z+.24,this.drone?2.5:h.boss?1.22:.64,.03,g,.86),this.drone&&s.line(h.x,h.y,h.z,h.x,h.y,h.z+6,1.15,g,.9)}}for(let h of i.debris)s.rubble(h);for(let h of i.fx){if(["blue","purple","red","burst"].includes(h.kind)?ul(s,h):dl(s,h),h.kind==="lava"){let u=Math.min(1,h.age*4,(h.life-h.age)*2);for(let f=0;f<42;f++){let d=f*2.399,p=h.age*2+d,m=7+f*13%41,x=h.x+m*Math.cos(d),_=h.y+m*Math.sin(d),v=2+13*(.5+.5*Math.sin(p*2.4))**2;s.ball(x,_,.45,1.35,16595715,.7*u,!0),s.line(x,_,.05,x+Math.cos(d)*1.6,_+Math.sin(d)*1.6,v,1.26,16724232,.78*u),s.line(x,_,.04,x+Math.cos(d)*1.4,_+Math.sin(d)*1.4,v*.79,.54,16759846,.91*u),s.ball(x,_,v+Math.cos(p)*2,.49,16738579,.85*u)}}if(h.kind==="blue"||h.kind==="purple"||h.kind==="red"){let u=h.kind==="blue"?4.5:h.kind==="purple"?6.5:2.7,f=h.kind==="blue"?2534143:h.kind==="purple"?11225343:16722211,d=Math.min(1,h.age*6,(h.life-h.age)*6);for(let p=0;p<8;p++){let m=p*.785+Math.floor(h.age*9)*.65,x=[h.x,h.y,h.z];for(let _=1;_<9;_++){let v=u*(.55+_*.21),g=m+Math.sin(p*78.2+_*5.2+h.age*11)*.17,y=[h.x+Math.sin(g*1.78)*v*.55,h.y+Math.cos(g)*v,h.z+Math.sin(g)*v];s.line(...x,...y,.14,f,d*.56),s.line(...x,...y,.045,16184319,d*.7),x=y}}}if(h.kind==="domain"){let u=Math.sin(pl*h.age/h.life);for(let f=0;f<44;f++){let d=f%2?1:-1,p=f*.975+i.time*.45,m=h.radius,x=(h.age*10+f*7)%28;s.line(h.x+m*Math.cos(p),h.y+m*Math.sin(p),x,h.x-m*Math.cos(p),h.y-m*Math.sin(p),x+8*d,.125,16726064,u*.69)}}}s.flush(t,e,n)}camera(){let t=this.g,e=t.player,n=Math.cos(t.yaw),i=Math.sin(t.yaw);if(this.drone)return{eye:[e.x-n*this.high*.49,e.y-i*this.high*.49,this.high+5],at:[e.x,e.y,1],fov:58};let s=t.shake*t.shake*.43,a=()=>s*(Math.random()-.5),o=t.fx.find(y=>["lava","domain"].includes(y.kind)&&Math.hypot(y.x-e.x,y.y-e.y)<15),l=o?Math.min(1,o.age*4,(o.life-o.age)*1.45):0,c=Math.max(-.95,t.pitch-.19*l),h=[n*Math.cos(c),i*Math.cos(c),Math.sin(c)],u=t.traffic?.ride,f=(u?this.distance+(u.kind==="car"?4.2:1.8):this.distance)+l*4.2,d=f,p=u?0:.8,m=p*i,x=-p*n,_=e.z+(u?2.13:1.58);for(let y=.28;!u&&y<d;y+=.18){let M=e.x+y*(m/f-h[0]),C=e.y+y*(x/f-h[1]);if(!t.nav.canStand([M,C])){d=Math.max(.42,y-.14);break}}this.fadePlayer=d<1.25;let v=[e.x+m*d/f-h[0]*d+a(),e.y+x*d/f-h[1]*d+a(),Math.max(e.base+.44,_-h[2]*d+a())],g=[e.x+h[0]*17,e.y+h[1]*17,_+h[2]*17];return{eye:v,at:g,fov:59+t.shake*9+(u?Math.abs(u.speed)*.38:0)}}render(t){let e=this.g,n=this.engine,i=e.clock.minute,s=i<350||i>=1140?2:i<470?3:i>1010?1:0;e.story&&n.style(s);let a=e.fx.find(l=>l.kind==="blue");n.options.uPull=a?Math.min(1,a.age/a.life):0,a&&(n.options.uWell=[a.x,a.y,a.z]);let o=this.pace.push(t);o!==n.dynamicScale&&(n.dynamicScale=o,n.resize()),n.render(this.camera(),2,2,0,e.time)}project(t){let e=new b(t.x,t.y,this.g.damage.floor(t.x,t.y)+2.6).applyMatrix4(this.engine.vp);return e.z>1&&(e.x=e.x<0?1:-1,e.y=0),[kt(50+e.x*50,8,92),kt(50-e.y*50,27,80)]}};var ml=r=>({waterfront:1,lake:2,pond:2,pier:3,building:4,dorm:4,residence:4})[r]||0,zp={road:"#82818c",path:"#525261",bed:"#465e57",building:"#ebe5d8",feature:"#ffc34a",dorm:"#bdb5bb",residence:"#978e9a",plaza:"#716b76",track:"#b25044",pitch:"#55856f",lake:"#2c90ad",pond:"#2c90ad",court:"#547c69",pier:"#ae9763"};function go(r,t,e){r.beginPath(),t.forEach(([n,i],s)=>s?r.lineTo(n,i):r.moveTo(n,i)),r.closePath(),r.fillStyle=e,r.fill()}function gl(r,t,e,n,i,s="#141420",a=1.6){r.beginPath(),r.arc(t,e,n,0,2*Math.PI),r.fillStyle=i,r.fill(),r.strokeStyle=s,r.lineWidth=a,r.stroke()}function xl(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}var br=class{constructor(t){this.g=t,this.base=xl(Zt*3,se*3),this.heat=xl(Zt,se);let e=this.base.getContext("2d");e.scale(3,3),e.translate(Se,be),go(e,t.world.boundary,"#393846");for(let[n,i]of[...t.world.plan].sort(([s],[a])=>ml(s)-ml(a)))go(e,i,zp[n]||"#656072")}paint(t,e=!1,n=null){let i=t.getContext("2d"),s=this.g,a=s.player,o=s.damage,l=e?Math.min(devicePixelRatio,2):1;e&&(t.width=Math.round(t.clientWidth*l),t.height=Math.round(t.clientHeight*l));let c=t.width,h=t.height;if(c<=0||h<=0)return;if(o.version!==this.v){let g=this.heat.getContext("2d"),y=g.createImageData(Zt,se);for(let M=0;M<o.cells.length;M++)if(o.cells[M]){let C=M*4;y.data[C]=255,y.data[C+1]=40,y.data[C+2]=44,y.data[C+3]=198}g.putImageData(y,0,0),this.v=o.version}i.fillStyle="#1c1b28",i.fillRect(0,0,c,h);let u=e?Math.min(c/(Zt-4),h/(se+5)):3.3,f=e?323:a.x,d=e?90:a.y,p=({x:g,y})=>[c*.5+(g-f)*u,h*.5-(y-d)*u];i.save(),i.translate(c*.5,h*.5),i.scale(u,-u),i.translate(-f,-d),i.drawImage(this.base,-Se,-be,Zt,se),i.drawImage(this.heat,-Se,-be,Zt,se),i.restore(),i.strokeStyle="#dddde010",i.lineWidth=1;for(let g=0;g<c;g+=30*u)i.beginPath(),i.moveTo(g,0),i.lineTo(g,h),i.stroke();for(let g=0;g<h;g+=30*u)i.beginPath(),i.moveTo(0,g),i.lineTo(c,g),i.stroke();let m=s.place[s.target()?.id],x=s.place[n]||m,[_,v]=p(a);if(x&&(i.strokeStyle="#ffdb4c",i.lineWidth=e?2*l:4,i.setLineDash([8,6]),i.beginPath(),i.moveTo(_,v),i.lineTo(...p(x)),i.stroke(),i.setLineDash([])),s.traffic)for(let g of s.traffic.cars){if(g.dead||s.traffic.ride===g||e&&!g.own)continue;let[y,M]=p(g);if(y<0||y>c||M<0||M>h)continue;i.save(),i.translate(y,M),i.rotate(-g.yaw),i.lineWidth=2,i.strokeStyle="#080d16",i.fillStyle=g.own?"#85ff95":g.kind==="car"?"#6ec5ff":"#ffac75";let C=g.kind==="car"?16:g.own?13:10,w=g.kind==="car"?8:6;i.fillRect(-C/2,-w/2,C,w),i.strokeRect(-C/2,-w/2,C,w),g.own&&(i.strokeStyle="#c7ffbf",i.beginPath(),i.arc(0,0,11,0,2*Math.PI),i.stroke()),i.restore()}for(let g of s.entities){if(g===a||g.type==="npc"&&e||g.hp<=0)continue;let[y,M]=p(g);if(y<0||y>c||M<0||M>h)continue;let C=g.boss?"#ff4dcf":g.type==="npc"?"#d6d6ed":g.master===a?"#75ffd7":g.type==="guard"&&!s.wanted?"#ffbe32":"#ff333d";gl(i,y,M,g.boss?9*l:e?3*l:g.type==="npc"?3.4:6,C)}this.targets=[];for(let g=0;g<s.places.length;g++){let y=s.places[g],[M,C]=p(y);if(y===x||e){let w=y===x;e&&this.targets.push([y.id,M/l,C/l]),gl(i,M,C,(w?9:5)*l,y===m?"#ffda23":w?"#fe2d32":"#fff3db",w?"white":"#0e0e18",2*l),e&&(w||["dorm","deyi","track","lexue","food","gate","pavilion","court","renhe","plaza"].includes(y.id))&&(i.font="bold "+12*l+"px Microsoft YaHei",i.lineWidth=3*l,i.strokeStyle="#11111b",i.fillStyle=w?"#ffde33":"white",i.textAlign=M>c*.86?"right":M<c*.14?"left":"center",i.strokeText(y.short,M,C-12*l),i.fillText(y.short,M,C-12*l))}}i.save(),i.translate(_,v),i.rotate(-s.yaw),i.scale(e?l*.85:1.2,e?l*.85:1.2),go(i,[[15,0],[-10,-9],[-5,0],[-10,9]],"#49feff"),i.lineWidth=2,i.strokeStyle="#10101a",i.stroke(),i.restore(),e&&(i.fillStyle="#faf5e1",i.textAlign="left",i.font="bold "+13*l+"px Microsoft YaHei",i.fillStyle="#47f6fa",i.fillText("▶  你的位置",12*l,21*l),i.fillStyle="#ff434a",i.fillText("■ 受损区域",12*l,43*l),i.fillStyle="#ffdb4a",i.fillText("● 任务地点",12*l,65*l))}pick(t,e){return this.targets.slice().sort((i,s)=>Math.hypot(i[1]-t,i[2]-e)-Math.hypot(s[1]-t,s[2]-e))[0]?.[0]}};var X=r=>document.getElementById(r),Qe=X("world"),vi=X("paper"),ae=(r,t)=>{let e=X(r);e.dataset.html!==t&&(e.innerHTML=t,e.dataset.html=t)},je=r=>"<kbd>"+r+"</kbd>",Er=r=>String(r).padStart(2,"0"),O,$t,Nt,Ar,vo=!1,Ie=!1,It="",Pr=null,ts=null,Dr=new Set,Ki=0,Rr=-1,xo=0,Lr=!1,ji=!1,Gt,On="",Ce=new Audio;Ce.loop=!0;Ce.volume=.57;var yl={fast:"流畅",auto:"均衡",fine:"精细"},Bn="auto";function kp(){$t&&(Bn={fast:"auto",auto:"fine",fine:"fast"}[Bn],$t.quality(Bn),$t.resize(),Nt.pace.reset(),X("quality").textContent="画质 · "+yl[Bn])}function es(){if(!Ie||!O.rival||ji||It){Ce.pause();return}if(!Ce.src){if(!On&&location.protocol!=="file:")return;Ce.src=On||"雨爱dj.mp3"}Ce.play().catch(()=>{})}X("track").onchange=()=>{let r=X("track").files[0];r&&(On&&URL.revokeObjectURL(On),On=URL.createObjectURL(r),Ce.src=On,es(),yi())};function Ur(r=1){if(ji||!Gt||Gt.state!=="running")return;let t=.09+r*.2,e=Gt.createBuffer(1,Math.floor(Gt.sampleRate*t),Gt.sampleRate),n=e.getChannelData(0);for(let o=0;o<n.length;o++)n[o]=(Math.random()*2-1)*(1-o/n.length)**2;let i=Gt.createBufferSource(),s=Gt.createBiquadFilter(),a=Gt.createGain();i.buffer=e,s.type="lowpass",s.frequency.setValueAtTime(2300,Gt.currentTime),s.frequency.exponentialRampToValueAtTime(110,Gt.currentTime+t*.5),a.gain.value=.22*r,i.connect(s).connect(a).connect(Gt.destination),i.start()}function Vp(){ji=!ji,es(),It==="help"&&yi()}function _l(){!Gt&&window.AudioContext&&(Gt=new AudioContext),Gt?.state==="suspended"&&Gt.resume().catch(()=>{})}addEventListener("keydown",_l,{once:!0});addEventListener("pointerdown",_l,{once:!0});function zn(r,t){X("notice").textContent=r,X("notice").classList.add("on"),clearTimeout(xo),xo=setTimeout(()=>X("notice").classList.remove("on"),t?3900:2300),t&&(es(),Ur(2.5))}function Ml(){document.pointerLockElement===Qe&&document.exitPointerLock()}function yo(){Dr.clear(),Lr=!1,ts=null}function Cr(r){vo&&(Ce.pause(),Ce.readyState&&(Ce.currentTime=0),Ur(.8),Ie=!0,O.start(r),$t.style(0),$t.resetShadows(),Nt.drone=!1,X("hud").hidden=!1,Rr=-1,kn(),Qe.focus(),Ki=performance.now(),clearTimeout(xo),X("notice").classList.remove("on"),r!==1&&zn("按 F 登记领卡  ·  T 查看今天的课表"))}function kn(){It="",vi.innerHTML="",X("veil").hidden=!0,Pr=null,yo(),es(),Ki=performance.now(),Ie&&Qe.focus()}function Qi(r,t,e,n,i=null){Ml(),yo(),It=r,Pr=i,es(),X("veil").hidden=!1,X("veil").className=r,vi.className=r,vi.innerHTML='<button id="close">ESC　×</button><h2>'+t+"<i>"+e+"</i></h2>"+n,X("close").onclick=kn}function yi(){let r=[["W A S D","移动"],["Shift / 空格","疾跑 / 跳跃"],["右键拖动","环视角色 · 滚轮缩放"],["左键 / J","连续出拳"],["I","重拳 / 连击终结"],["K","格挡 / 精准防反"],["G / B","上下车 / 召回电瓶车"],["空格 / Shift","刹车 / 加速"],["L","锁定或释放鼠标"],["F","互动 / 确认"],["T / M","课表 / 传送地图"],["V","越肩与俯视切换"],["Q / E","技能一 / 技能二"],["R","低生命终结技"],["Z X C","探索模式切换形态"],["H / Esc","暂停与操作指南"]],t=["自由探索","大学生的一天",Te.flux,Te.ember].map((e,n)=>'<button data-mode="'+(n+1)+'" class="'+(n+1===O.mode?"active":"")+'">'+je(n+1)+e+"</button>").join("");Qi("help","暂停","PAUSE",'<div class="rows"><span class="sub">选择模式将重新开局，重置本局进度和地图</span><div class="modeLinks">'+t+'</div><div class="controls">'+r.map(([e,n])=>"<span>"+je(e)+n+"</span>").join("")+"</div><p>主线从校门开始。前往任务地点按 F，可以等到上课或补课。自由探索时按 Z 变回新生、X 切换 "+Te.flux+"、C 切换"+Te.ember+"。</p><p>"+Te.flux+"　Q 苍 · E 赫 · R 茈（生命＜50%）。"+Te.ember+'　Q 解 · E 伏魔御厨子（40 米）。生命＜40% 时自动召唤巨像并释放灶开（50 米）。</p><p>主动技能无冷却。停止施法 1.1 秒后每秒回能 9%，每次体术命中立即回能 15%。按住 J 连击，I 收尾。敌人抬手时按 K 可防反，持续按住可减伤。</p><p>自由探索时靠近车辆按 G，抢车会被通缉。W 加速，S 减速或倒车，A / D 转向，空格刹车。绿圈标记自己的车。即使在车上也能施放技能。</p><p>打人或破坏会招来校卫。两种能力剧情一旦违法，时间与主线即结束。破坏率达到 30% 时强敌降临。你可无限复活，强敌只会出现一次。</p></div><div class="actions"><button id="volume">'+(ji?"开启声音":"关闭声音")+'</button><button id="import">'+(On?"更换决战音乐":"载入决战 MP3")+'</button><button id="full">切换全屏</button><button class="primary" id="resume">继续游戏</button></div>'),vi.querySelectorAll("[data-mode]").forEach(e=>e.onclick=()=>Cr(+e.dataset.mode)),X("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}),X("resume").onclick=kn,X("volume").onclick=Vp,X("import").onclick=()=>X("track").click(),$t&&(X("volume").insertAdjacentHTML("beforebegin",'<button id="quality">画质 · '+yl[Bn]+"</button>"),X("quality").onclick=kp)}function Gp(){let r=O.action();if(r?.ride){O.traffic.use();return}if(!r){zn("靠近同学或地点后按 F 互动");return}let t=()=>{kn(),r.go?.()};Qi("talk",r.who,"","<p>"+r.body+'</p><div class="actions"><button class="primary" id="ok">'+(r.go?"确认":"继续")+"　F ▶</button></div>",t),X("ok").onclick=t}function wr(){if(!O.story)return;let r=O.clock.date(),t=O.clock.lessons;Qi("course","今日课表",r.year+" / "+Er(r.month)+" / "+Er(r.day)+"　"+r.weekday,"<p>"+r.time+"　"+(t[0].start===480?"今天有早八":"今天没有早八")+"　 · 　已修 "+t.filter(e=>e.done).length+" / "+t.length+'</p><div class="rows">'+t.map((e,n)=>'<button class="row" data-lesson="'+n+'"><b>'+Ze(e.start)+" – "+Ze(e.end)+"</b><strong>"+e.title+"</strong><small>"+O.place[e.place].short+"　"+e.room+"</small><i>"+(e.done?"已完成":O.clock.minute>=e.end?"待补课":O.clock.minute>=e.start?"上课中":"未开始")+" ↗</i></button>").join("")+'</div><div class="actions"><span class="sub">点击课程传送至上课地点</span><button id="wait">等待 1 小时</button><button id="tomorrow">下一天</button></div>'),vi.querySelectorAll("[data-lesson]").forEach(e=>e.onclick=()=>{if(!O.registered){Ir("gate"),zn("先按 F 登记领卡，再选择课程");return}let n=t[Number(e.dataset.lesson)];Ir(n.place),O.pin=n}),X("wait").onclick=()=>{O.shift(60),wr()},X("tomorrow").onclick=()=>{let e=()=>{O.nextDay(),wr()};Qi("next","明天见？","NEXT DAY",'<p>结束今天的行程，休息至次日 07:10。课表与主线任务将刷新。</p><div class="actions"><button id="no">取消</button><button id="yes" class="primary">睡到明天</button></div>',e),X("yes").onclick=e,X("no").onclick=wr}}function Ir(r){O.teleport(r),kn(),Rr=-1}function Nr(r=O.target()?.id||O.nearest().id){Qi("atlas","东校区","CAMPUS MAP",'<div class="cartography"><canvas id="map"></canvas><div class="places">'+O.places.map(n=>'<button data-place="'+n.id+'"><b>'+n.short+"</b><small>"+Math.round(ot(O.player,n))+" m</small></button>").join("")+'</div></div><div class="actions"><span class="sub">地图破坏率　'+O.damage.percent.toFixed(2)+"%　 /　"+(O.won?"决战胜利":O.rival?"决战中":"强敌阈值 30%")+'</span><button id="air">切换俯视</button><button id="travel" class="primary"></button></div>');let t=[...vi.querySelectorAll("[data-place]")];function e(n){r=n,t.forEach(i=>{i.classList.toggle("active",i.dataset.place===r),i.dataset.place===r&&i.scrollIntoView({block:"nearest"})}),X("travel").textContent="传送至 "+O.place[n].short+" ↗",Ar.paint(X("map"),!0,n)}t.forEach(n=>{n.onclick=()=>e(n.dataset.place),n.ondblclick=()=>Ir(n.dataset.place)}),X("map").onclick=n=>e(Ar.pick(n.offsetX,n.offsetY)),X("travel").onclick=()=>Ir(r),Pr=X("travel").onclick,X("air").onclick=()=>{kn(),Sl()},e(r)}function Sl(){Nt.drone=!Nt.drone,zn(Nt.drone?"俯视  /  滚轮缩放 · V 返回":"回到越肩视角")}X("quest").onclick=()=>Nr();X("radar").onclick=()=>Nr();function vl(r){return'<span class="meter"><i style="width:'+kt(r*100,0,100)+'%"></i></span>'}function bl(){let r=O.player,t=O.target(),e=O.place[t?.id],n=O.clock.date(),i=O.damage.percent,s=O.nearest(),a=O.rival;ae("date",O.story?'<div class="cal"><i>20XX</i><b>'+Er(n.month)+"/"+Er(n.day)+"</b><em>"+n.weekday+'</em></div><div class="clock">'+n.period+"　<b>"+n.time+"</b></div>":'<div class="cal"><em>✦</em>'+(O.combat?"自由战斗":O.mode===1?"自由探索":"战斗中")+"</div>"),ae("stars",O.wanted?"通缉　<b>"+"★".repeat(O.wanted)+"☆".repeat(5-O.wanted)+"</b>":""),ae("quest",t?"<small>主线　/　"+O.place[t.id].short+"　"+Math.round(ot(r,e))+" m</small>"+t.label:O.finished?"✦　今日行程已完成":O.powered&&!a&&!O.won?"破坏达到 30% 召来强敌":O.won?"决战胜利":""),X("quest").hidden=!X("quest").textContent,ae("local",s.short+"<em>破坏 "+(i&&i<.1?"<0.1":i.toFixed(1))+"%</em>"),Ar.paint(X("mini")),X("boss").hidden=!a,a&&ae("boss",Te[a.type]+"　/　"+Math.ceil(a.hp)+" HP　·　"+Math.round(ot(r,a))+" m"+vl(a.hp/a.max));let o=O.action(),l=O.traffic?.ride;X("prompt").hidden=!!l||!o||!!O.wanted&&o.label==="查看地点",o&&ae("prompt",je(o.ride?"G":"F")+"　"+o.label);let c=Math.floor(r.energy+1e-6);ae("health","<div><strong>"+O.playerName+"</strong><small>HP　<b>"+Math.ceil(r.hp)+"</b> / "+r.max+"</small></div>"+vl(r.hp/r.max)+'<div class="energy"><span>能量</span><i><u style="width:'+c+'%"></u></i><span>'+c+"%</span></div>");let h=to[r.type];ae("skills",h?h.map((p,m)=>{let x=m===2&&r.type==="ember",_=m===2&&!x&&r.hp>=r.max*.5,v=ir[r.type][m],g=x||_||r.energy<v,y=x?r.awake?"已觉醒":"＜40% 自动":_?"＜50% · "+v:"消耗 "+v;return'<button data-spell="'+m+'" class="skill '+(g?"off":"ready")+'"><em>'+y+"</em>"+je(x?"◆":"QER"[m])+p+"</button>"}).join(""):l?"":'<button data-hand="J" class="skill">'+je("J")+' 连击</button><button data-hand="I" class="skill">'+je("I")+' 重拳</button><button data-hand="K" class="skill">'+je("K")+" 防反</button>");let u=O.entities.some(p=>p.windup>0&&p.windup<=.24&&ot(p,r)<2.8);ae("danger",u&&!l?je("K")+"　防反":r.guard?O.blockTime>0?"格挡成功":"防御中":""),ae("chain",r.streak?"<strong>"+r.streak+"</strong> 连击　"+r.lastMove+(r.refund?" <i>+"+r.refund+"%</i>":""):""),ae("speedo",l?"<strong>"+Math.round(Math.abs(l.speed)*3.6)+"</strong> km/h　"+(l.kind==="car"?"汽车":"电瓶车"):"");let f=[...O.story?[["T","课表"]]:[],["M","地图"],["V",Nt.drone?"越肩":"俯视"],...O.mode===1?[["Z X C","形态"],["G",l?"下车":"上车"],l?["Space","刹车"]:["B","召车"]]:[],["L","锁鼠"],["H","切换模式"]];ae("shortcuts",f.map(([p,m])=>'<button data-key="'+p+'">'+je(p)+" "+m+"</button>").join("")),X("cross").hidden=Nt.drone||!!l&&!O.powered;let d=a||e;if(X("marker").hidden=!d||ot(r,d)<(a?3:6),!X("marker").hidden){let[p,m]=Nt.project(d);X("marker").style.left=p+"%",X("marker").style.top=m+"%",ae("marker","<span>"+(a?"强敌":d.short)+"　"+Math.round(ot(r,d))+" m</span>")}}function Tr(r){fi(O,r)&&Ur(r===2?2.8:1.6)}X("skills").onclick=r=>{let t=r.target.closest("button");t&&(t.dataset.hand?_o("Key"+t.dataset.hand):Tr(+t.dataset.spell))};X("shortcuts").onclick=r=>{let t=r.target.closest("button")?.dataset.key;t&&(t==="Space"&&O.traffic?.ride?O.traffic.ride.speed=0:t.length>1?yi():_o("Key"+t))};function Hp(){if(document.pointerLockElement){Ml();return}try{Qe.requestPointerLock()?.catch(()=>zn("可按住右键拖动环视"))}catch{zn("可按住右键拖动环视")}}function _o(r){if(Ie){if((!It||It==="help")&&/^Digit[1-4]$/.test(r)){let t=+r.slice(-1);(It||t!==O.mode)&&Cr(t);return}if(It){r==="Escape"||r==="KeyH"||r==="KeyT"&&It==="course"||r==="KeyM"&&It==="atlas"?kn():(r==="Enter"||r==="KeyF")&&Pr?.();return}if(r==="KeyH"){yi();return}switch(r){case"Escape":yi();break;case"KeyF":Gp();break;case"KeyT":wr();break;case"KeyM":Nr();break;case"KeyL":Hp();break;case"KeyV":Sl();break;case"KeyZ":O.transform("student");break;case"KeyX":O.transform("flux");break;case"KeyC":O.transform("ember");break;case"KeyQ":Tr(0);break;case"KeyE":Tr(1);break;case"KeyR":Tr(2);break;case"KeyG":O.traffic?.use();break;case"KeyB":O.traffic?.summon();break;case"KeyJ":O.punch();break;case"KeyI":O.punch(!0);break;case"KeyK":O.defend(!0);break;case"Space":!O.traffic?.ride&&!O.player.lift&&(O.player.vz=6.8);break}}}addEventListener("keydown",r=>{r.ctrlKey||r.metaKey||r.altKey||r.target===X("track")||(["Space","Enter","ArrowDown","ArrowUp","ArrowLeft","ArrowRight"].includes(r.code)&&r.preventDefault(),r.repeat||(_o(r.code),!It&&Ie&&Dr.add(r.code)))});addEventListener("keyup",r=>{Dr.delete(r.code),Ie&&r.code==="KeyK"&&O.defend(!1)});Qe.oncontextmenu=r=>r.preventDefault();Qe.onpointerdown=r=>{!Ie||It||(r.button===0?(Lr=!0,O.punch()):r.button===2&&(ts=!0,Qe.setPointerCapture(r.pointerId)))};addEventListener("pointerup",r=>{r.button===0&&(Lr=!1),r.button===2&&(ts=!1)});addEventListener("mousemove",r=>{!Ie||It||!ts&&!document.pointerLockElement||(O.yaw-=r.movementX*.0036,O.pitch=kt(O.pitch-r.movementY*.003,-.89,.38))});Qe.onwheel=r=>{!Ie||It||(Nt.drone?Nt.high=kt(Nt.high+r.deltaY*.18,28,450):Nt.distance=kt(Nt.distance+r.deltaY*.003,2.2,6.5))};addEventListener("resize",()=>{$t?.resize(),It==="atlas"&&Nr(),Ki=performance.now()});addEventListener("blur",()=>{yo(),Ie&&!It&&yi()});function wl(r){if(requestAnimationFrame(wl),!Ie||It||!vo)return;let t=r-Ki;Ki=r;let e=s=>Number(Dr.has(s)),n=kt(t/1e3,0,.13);O.yaw+=n*2.15*(e("ArrowLeft")-e("ArrowRight")),O.pitch=kt(O.pitch+n*(e("ArrowUp")-e("ArrowDown")),-.89,.38);let i={forward:e("KeyW")-e("KeyS"),left:e("KeyA")-e("KeyD"),run:e("ShiftLeft")||e("ShiftRight"),attack:Lr||e("KeyJ"),heavy:e("KeyI"),guard:e("KeyK"),brake:e("Space"),aim:!!document.pointerLockElement,look:ts||!!document.pointerLockElement};for(;n>0;){let s=Math.min(.023809523809523808,n);O.tick(s,i),n-=s}Nt.render(t),O.time-Rr>.075&&(bl(),Rr=O.time),X("shade").style.boxShadow=O.red?"inset 0 0 10vw rgba(255,16,27,"+O.red*2+")":"none",X("shade").style.background="rgba(215,206,255,"+O.flash*.76+")"}function Wp(r){X("fail").hidden=!1,X("fail").textContent="游戏加载异常　"+(r?.message||r),console.error(r)}async function Xp(){let r=await Rc((e,n)=>{X("load").style.transform="scaleX("+e+")";let i=X("load-text");i&&n&&(i.textContent=n)});O=new mr(r.meta,zn),O.impact=Ur,$t=new er(Qe,r,"auto"),Nt=new Sr($t,O),Ar=new br(O),($t.cpu||/Intel.*HD Graphics [456]/i.test($t.card))&&(Bn="fast",$t.quality(Bn),$t.resize()),location.hash==="#qa"&&(window.qa={g:O,engine:$t,view:Nt,song:Ce,cast:e=>fi(O,e),start:Cr,render:()=>{Nt.render(16),bl()},panel:()=>It}),vo=!0,Cr(1);let t=X("load-text");t&&(t.textContent="正在进入校园"),requestAnimationFrame(e=>{wl(e),X("loading").hidden=!0})}Xp().catch(Wp);})();
