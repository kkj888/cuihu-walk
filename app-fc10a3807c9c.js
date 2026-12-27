(()=>{var He=class{constructor(){this.reset()}reset(){this.scale=1,this.slow=0,this.fast=0}push(t){return t>0&&t<=250?(this.slow=t>45?this.slow+1:Math.max(0,this.slow-2),this.fast=t<28?this.fast+1:Math.max(0,this.fast-4),(this.slow>=30||this.fast>=120)&&(this.scale=this.slow>=30?Math.max(.65,this.scale-.12):Math.min(1,this.scale+.12),this.fast=this.slow=0),this.scale):this.scale}};var qs={map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zm6-2v16m6-14v16"/>',film:'<rect x="2.5" y="4.5" height="15" width="19" rx="3"/><path d="m10 8.8 5.2 3.2-5.2 3.2z" fill="currentColor" stroke-width="1.1"/>',sun:'<circle cx="12" cy="12" r="4.25"/><path d="M12 1.5V4m0 16v2.5M1.5 12H4m16 0h2.5M4.6 4.6l1.7 1.7m11.4 11.4 1.7 1.7m0-14.8-1.7 1.7M6.3 17.7l-1.7 1.7"/>',dusk:'<path d="M4 20h16M2 17h20M7 17a5 5 0 0 1 10 0M12 9V3m-2 2 2 2 2-2M4 9l2 2m14-2-2 2M2 14h1m18 0h1"/>',moon:'<path d="M9 3a9.5 9.5 0 1 0 12 12A9.5 9.5 0 0 1 9 3ZM17 2v6m-3-3h6m1 3v3m-1.5-1.5h3"/>',help:'<circle cx="12" cy="12" r="9.2"/><path d="M9.3 9.3a2.7 2.7 0 0 1 5.4.1c0 2-2.7 2.25-2.7 4.4m0 3v.2"/>',full:'<path d="M8 3H3v5m13-5h5v5m-5 13h5v-5M8 21H3v-5"/>',exit:'<path d="M3 8h5V3m8 0v5h5m-5 13v-5h5M3 16h5v5"/>',walk:'<circle cx="13.2" cy="3.7" r="1.65" fill="currentColor"/><path d="m5.5 12.8 1.3-4 4.25-2.1 2.63 1.2 1.92 3.15 3.5 1M11.43 7.3 10 13l4.5 3 1.4 5.7M10.6 13l-2.2 5.7-3.6 2.6"/>',aerial:'<path d="m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',pin:'<path d="M19.5 10c0 5.6-7.5 11.5-7.5 11.5S4.5 15.6 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.7"/>',expandMap:'<path d="M9 5H5v4m10-4h4v4m-4 10h4v-4M9 19H5v-4"/>',search:'<circle cx="10" cy="10" r="6.9"/><path d="m15.3 15.3 5.6 5.6"/>',x:'<path d="M5.5 5.5 18.5 18.5M18.5 5.5 5.5 18.5"/>',download:'<path d="M4 16v4h16v-4M12 3v12m-4.5-4 4.5 4.5 4.5-4.5"/>',look:'<path d="M1.8 12c5-10 15.4-10 20.4 0-5 10-15.4 10-20.4 0Z"/><circle cx="12" cy="12" r="3"/>',play:'<path d="M7 4v16l13-8z" fill="currentColor"/>',keys:'<rect x="1" y="5" width="22" height="14" rx="2"/><path d="M5 9h1m3 0h1m3 0h1m3 0h1M5 12h1m3 0h1m3 0h1m3 0h1M8 15h8"/>'};function Bt(a){return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linejoin="round" stroke-linecap="round">'+(qs[a]||"")+"</svg>"}var Ys=[[0,72,144,216,288].map(a=>'<path transform="rotate('+a+' 18 18)" d="M18 19C12 16 9 7 15 2L18 5 21 2C27 7 24 16 18 19Z" fill="#ffabb8" stroke="#d6717c" stroke-width=".65"/>').join("")+'<circle cx="18" cy="18" r="4" fill="#fff0ad"/><circle cx="18" cy="18" r="1.55" fill="#d98d42"/>','<path d="M9 28C2 20 7 7 30 4c1 16-3 28-21 24" fill="#93d096"/><path d="M8 29C14 21 20 15 30 4C32 18 23 33 8 29Z" fill="#5aab85"/><path d="m4 33 21-23m-8 9 6-1m-9 4 1-7m5 1 1-6" fill="none" stroke="#397d5f" stroke-width="1.66" stroke-linecap="round"/>','<path d="m17 29-1-5-10 2 1.7-4L1 14l6 1 1-4 5 6-2-11 4 2L18 1l3 7 4-2-2 11 5-6 1 4 6-1-6.5 8 1.5 4-10-2-1.5 5Z" fill="#ee9557"/><path d="m18 24-9 1 2-3-5-5 9 5L15 13l3 8 4-8-2 10 9-6-5 6 3 2Z" fill="#d56738"/><path stroke="#b55d35" stroke-linecap="round" stroke-width="1.5" d="M18 34V9m0 16-7-5m7 5 7-5"/>',[0,60,120,180,240,300].map(a=>'<path transform="rotate('+a+' 18 18)" d="M18 18V2m-5 4 5 5 5-5" fill="none" stroke="#99d4fc" stroke-width="2.16" stroke-linecap="round" stroke-linejoin="round"/>').join("")+'<circle cx="18" cy="18" r="3.4" fill="#ddf4ff"/>'];function Fi(){document.querySelectorAll("i[data-i]").forEach(a=>a.innerHTML=Bt(a.dataset.i)),document.querySelectorAll("#seasons i").forEach((a,t)=>a.innerHTML='<svg viewBox="0 0 36 36" aria-hidden="true">'+Ys[t]+"</svg>")}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ni=0,ii=1,si=2,ri=3,ai=4,oi=5,li=6,ci=7;var Ki=300;var Nn=1e3,be=1001,Fn=1002;var ji=1006;var Qi=1008;var ts=1009;var es=1023;var je=2300,On=2301,En=2302,Oi=2400,Bi=2401,zi=2402;var hi="",ot="srgb",Bn="srgb-linear",zn="linear",Ke="srgb";var Ht=2e3,kn=2001;var Ee=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},W=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zl=Math.PI/180,Zs=180/Math.PI;function ui(){let a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(W[a&255]+W[a>>8&255]+W[a>>16&255]+W[a>>24&255]+"-"+W[t&255]+W[t>>8&255]+"-"+W[t>>16&15|64]+W[t>>24&255]+"-"+W[e&63|128]+W[e>>8&255]+"-"+W[e>>16&255]+W[e>>24&255]+W[n&255]+W[n>>8&255]+W[n>>16&255]+W[n>>24&255]).toLowerCase()}function U(a,t,e){return Math.max(t,Math.min(e,a))}function Js(a,t){return(a%t+t)%t}function wn(a,t,e){return(1-e)*a+e*t}var lt=class a{constructor(t=0,e=0){a.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=U(this.x,t.x,e.x),this.y=U(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=U(this.x,t,e),this.y=U(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(U(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[r+0],d=s[r+1],p=s[r+2],m=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(u!==m||l!==f||c!==d||h!==p){let g=1-o,v=l*f+c*d+h*p+u*m,b=v>=0?1:-1,y=1-v*v;if(y>Number.EPSILON){let x=Math.sqrt(y),_=Math.atan2(x,v*b);g=Math.sin(g*_)/x,o=Math.sin(o*_)/x}let M=o*b;if(l=l*g+f*M,c=c*g+d*M,h=h*g+p*M,u=u*g+m*M,g===1-o){let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r],f=s[r+1],d=s[r+2],p=s[r+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),f=l(n/2),d=l(i/2),p=l(s/2);switch(r){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(r-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(r-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(U(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-s*l,this._y=i*h+r*l+s*o-n*c,this._z=s*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class a{constructor(t=0,e=0,n=0){a.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ki.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ki.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-s*i),u=2*(s*n-r*e);return this.x=e+l*c+r*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=U(this.x,t.x,e.x),this.y=U(this.y,t.y,e.y),this.z=U(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=U(this.x,t,e),this.y=U(this.y,t,e),this.z=U(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tn.copy(this).projectOnVector(t),this.sub(Tn)}reflect(t){return this.sub(Tn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(U(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tn=new w,ki=new Ut,A=class a{constructor(t,e,n,i,s,r,o,l,c){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c)}set(t,e,n,i,s,r,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],m=i[0],g=i[3],v=i[6],b=i[1],y=i[4],M=i[7],x=i[2],_=i[5],E=i[8];return s[0]=r*m+o*b+l*x,s[3]=r*g+o*y+l*_,s[6]=r*v+o*M+l*E,s[1]=c*m+h*b+u*x,s[4]=c*g+h*y+u*_,s[7]=c*v+h*M+u*E,s[2]=f*m+d*b+p*x,s[5]=f*g+d*y+p*_,s[8]=f*v+d*M+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*s*h+n*o*l+i*s*c-i*r*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,f=o*l-h*s,d=c*s-r*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(i*c-h*n)*m,t[2]=(o*n-i*r)*m,t[3]=f*m,t[4]=(h*e-i*l)*m,t[5]=(i*s-o*e)*m,t[6]=d*m,t[7]=(n*l-c*e)*m,t[8]=(r*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(An.makeScale(t,e)),this}rotate(t){return this.premultiply(An.makeRotation(-t)),this}translate(t,e){return this.premultiply(An.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},An=new A;function Vn(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}var Vi={};function Hn(a){a in Vi||(Vi[a]=!0,console.warn(a))}var Hi=new A().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gi=new A().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $s(){let a={enabled:!0,workingColorSpace:Bn,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ke&&(i.r=wt(i.r),i.g=wt(i.g),i.b=wt(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ke&&(i.r=re(i.r),i.g=re(i.g),i.b=re(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?zn:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Hn("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Hn("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[Bn]:{primaries:t,whitePoint:n,transfer:zn,toXYZ:Hi,fromXYZ:Gi,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ot},outputColorSpaceConfig:{drawingBufferColorSpace:ot}},[ot]:{primaries:t,whitePoint:n,transfer:Ke,toXYZ:Hi,fromXYZ:Gi,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ot}}}),a}var at=$s();function wt(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function re(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var jt,Gn=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{jt===void 0&&(jt=Vn("canvas")),jt.width=t.width,jt.height=t.height;let i=jt.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=jt}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vn("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=wt(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wt(e[n]/255)*255):e[n]=wt(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ks=0,Wn=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ks++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Rn(i[r].image)):s.push(Rn(i[r]))}else s=Rn(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Rn(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Gn.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var js=0,Cn=new w,ae=class a extends Ee{constructor(t=a.DEFAULT_IMAGE,e=a.DEFAULT_MAPPING,n=be,i=be,s=ji,r=Qi,o=es,l=ts,c=a.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:js++}),this.uuid=ui(),this.name="",this.source=new Wn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new A,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cn).x}get height(){return this.source.getSize(Cn).y}get depth(){return this.source.getSize(Cn).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ki)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nn:t.x=t.x-Math.floor(t.x);break;case be:t.x=t.x<0?0:1;break;case Fn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nn:t.y=t.y-Math.floor(t.y);break;case be:t.y=t.y<0?0:1;break;case Fn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ae.DEFAULT_IMAGE=null;ae.DEFAULT_MAPPING=Ki;ae.DEFAULT_ANISOTROPY=1;var Qe=class{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ft.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ft.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ft.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ft):ft.fromBufferAttribute(s,r),ft.applyMatrix4(t.matrixWorld),this.expandByPoint(ft);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ge.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ge.copy(n.boundingBox)),Ge.applyMatrix4(t.matrixWorld),this.union(Ge)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ft),ft.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ye),We.subVectors(this.max,ye),Qt.subVectors(t.a,ye),te.subVectors(t.b,ye),ee.subVectors(t.c,ye),It.subVectors(te,Qt),Pt.subVectors(ee,te),zt.subVectors(Qt,ee);let e=[0,-It.z,It.y,0,-Pt.z,Pt.y,0,-zt.z,zt.y,It.z,0,-It.x,Pt.z,0,-Pt.x,zt.z,0,-zt.x,-It.y,It.x,0,-Pt.y,Pt.x,0,-zt.y,zt.x,0];return!In(e,Qt,te,ee,We)||(e=[1,0,0,0,1,0,0,0,1],!In(e,Qt,te,ee,We))?!1:(Xe.crossVectors(It,Pt),e=[Xe.x,Xe.y,Xe.z],In(e,Qt,te,ee,We))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ft).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ft).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(St[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),St[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),St[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),St[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),St[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),St[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),St[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),St[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(St),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},St=[new w,new w,new w,new w,new w,new w,new w,new w],ft=new w,Ge=new Qe,Qt=new w,te=new w,ee=new w,It=new w,Pt=new w,zt=new w,ye=new w,We=new w,Xe=new w,kt=new w;function In(a,t,e,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){kt.fromArray(a,s);let o=i.x*Math.abs(kt.x)+i.y*Math.abs(kt.y)+i.z*Math.abs(kt.z),l=t.dot(kt),c=e.dot(kt),h=n.dot(kt);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qs=new Qe,Me=new w,Pn=new w,Xn=class{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qs.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Me.subVectors(t,this.center);let e=Me.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Me,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pn.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Me.copy(t.center).add(Pn)),this.expandByPoint(Me.copy(t.center).sub(Pn))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}};var K=class a{constructor(t,e,n,i,s,r,o,l,c,h,u,f,d,p,m,g){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c,h,u,f,d,p,m,g)}set(t,e,n,i,s,r,o,l,c,h,u,f,d,p,m,g){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=i,v[1]=s,v[5]=r,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=f,v[3]=d,v[7]=p,v[11]=m,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ne.setFromMatrixColumn(t,0).length(),s=1/ne.setFromMatrixColumn(t,1).length(),r=1/ne.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=r*h,d=r*u,p=o*h,m=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-m*c,e[9]=-o*l,e[2]=m-f*c,e[6]=p+d*c,e[10]=r*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,m=c*u;e[0]=f+m*o,e[4]=p*o-d,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-p,e[6]=m+f*o,e[10]=r*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,m=c*u;e[0]=f-m*o,e[4]=-r*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*h,e[9]=m-f*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){let f=r*h,d=r*u,p=o*h,m=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+m,e[1]=l*u,e[5]=m*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){let f=r*l,d=r*c,p=o*l,m=o*c;e[0]=l*h,e[4]=m-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-m*u}else if(t.order==="XZY"){let f=r*l,d=r*c,p=o*l,m=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+m,e[5]=r*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tr,t,er)}lookAt(t,e,n){let i=this.elements;return et.subVectors(t,e),et.lengthSq()===0&&(et.z=1),et.normalize(),Lt.crossVectors(n,et),Lt.lengthSq()===0&&(Math.abs(n.z)===1?et.x+=1e-4:et.z+=1e-4,et.normalize(),Lt.crossVectors(n,et)),Lt.normalize(),qe.crossVectors(et,Lt),i[0]=Lt.x,i[4]=qe.x,i[8]=et.x,i[1]=Lt.y,i[5]=qe.y,i[9]=et.y,i[2]=Lt.z,i[6]=qe.z,i[10]=et.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],m=n[6],g=n[10],v=n[14],b=n[3],y=n[7],M=n[11],x=n[15],_=i[0],E=i[4],I=i[8],R=i[12],q=i[1],O=i[5],z=i[9],vt=i[13],st=i[2],rt=i[6],J=i[10],Q=i[14],tt=i[3],G=i[7],$=i[11],_t=i[15];return s[0]=r*_+o*q+l*st+c*tt,s[4]=r*E+o*O+l*rt+c*G,s[8]=r*I+o*z+l*J+c*$,s[12]=r*R+o*vt+l*Q+c*_t,s[1]=h*_+u*q+f*st+d*tt,s[5]=h*E+u*O+f*rt+d*G,s[9]=h*I+u*z+f*J+d*$,s[13]=h*R+u*vt+f*Q+d*_t,s[2]=p*_+m*q+g*st+v*tt,s[6]=p*E+m*O+g*rt+v*G,s[10]=p*I+m*z+g*J+v*$,s[14]=p*R+m*vt+g*Q+v*_t,s[3]=b*_+y*q+M*st+x*tt,s[7]=b*E+y*O+M*rt+x*G,s[11]=b*I+y*z+M*J+x*$,s[15]=b*R+y*vt+M*Q+x*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],m=t[7],g=t[11],v=t[15];return p*(+s*l*u-i*c*u-s*o*f+n*c*f+i*o*d-n*l*d)+m*(+e*l*d-e*c*f+s*r*f-i*r*d+i*c*h-s*l*h)+g*(+e*c*u-e*o*d-s*r*u+n*r*d+s*o*h-n*c*h)+v*(-i*o*h-e*l*u+e*o*f+i*r*u-n*r*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],m=t[13],g=t[14],v=t[15],b=u*g*c-m*f*c+m*l*d-o*g*d-u*l*v+o*f*v,y=p*f*c-h*g*c-p*l*d+r*g*d+h*l*v-r*f*v,M=h*m*c-p*u*c+p*o*d-r*m*d-h*o*v+r*u*v,x=p*u*l-h*m*l-p*o*f+r*m*f+h*o*g-r*u*g,_=e*b+n*y+i*M+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/_;return t[0]=b*E,t[1]=(m*f*s-u*g*s-m*i*d+n*g*d+u*i*v-n*f*v)*E,t[2]=(o*g*s-m*l*s+m*i*c-n*g*c-o*i*v+n*l*v)*E,t[3]=(u*l*s-o*f*s-u*i*c+n*f*c+o*i*d-n*l*d)*E,t[4]=y*E,t[5]=(h*g*s-p*f*s+p*i*d-e*g*d-h*i*v+e*f*v)*E,t[6]=(p*l*s-r*g*s-p*i*c+e*g*c+r*i*v-e*l*v)*E,t[7]=(r*f*s-h*l*s+h*i*c-e*f*c-r*i*d+e*l*d)*E,t[8]=M*E,t[9]=(p*u*s-h*m*s-p*n*d+e*m*d+h*n*v-e*u*v)*E,t[10]=(r*m*s-p*o*s+p*n*c-e*m*c-r*n*v+e*o*v)*E,t[11]=(h*o*s-r*u*s-h*n*c+e*u*c+r*n*d-e*o*d)*E,t[12]=x*E,t[13]=(h*m*i-p*u*i+p*n*f-e*m*f-h*n*g+e*u*g)*E,t[14]=(p*o*i-r*m*i-p*n*l+e*m*l+r*n*g-e*o*g)*E,t[15]=(r*u*i-h*o*i+h*n*l-e*u*l-r*n*f+e*o*f)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,h=r+r,u=o+o,f=s*c,d=s*h,p=s*u,m=r*h,g=r*u,v=o*u,b=l*c,y=l*h,M=l*u,x=n.x,_=n.y,E=n.z;return i[0]=(1-(m+v))*x,i[1]=(d+M)*x,i[2]=(p-y)*x,i[3]=0,i[4]=(d-M)*_,i[5]=(1-(f+v))*_,i[6]=(g+b)*_,i[7]=0,i[8]=(p+y)*E,i[9]=(g-b)*E,i[10]=(1-(f+m))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=ne.set(i[0],i[1],i[2]).length(),r=ne.set(i[4],i[5],i[6]).length(),o=ne.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],dt.copy(this);let c=1/s,h=1/r,u=1/o;return dt.elements[0]*=c,dt.elements[1]*=c,dt.elements[2]*=c,dt.elements[4]*=h,dt.elements[5]*=h,dt.elements[6]*=h,dt.elements[8]*=u,dt.elements[9]*=u,dt.elements[10]*=u,e.setFromRotationMatrix(dt),n.x=s,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,r,o=Ht,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,m;if(l)p=s/(r-s),m=r*s/(r-s);else if(o===Ht)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===kn)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=Ht,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,m;if(l)p=1/(r-s),m=r/(r-s);else if(o===Ht)p=-2/(r-s),m=-(r+s)/(r-s);else if(o===kn)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ne=new w,dt=new K,tr=new w(0,0,0),er=new w(1,1,1),Lt=new w,qe=new w,et=new w,Wi=new K,Xi=new Ut,we=class a{constructor(t=0,e=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-U(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(U(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(U(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-U(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wi.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wi,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xi.setFromEuler(this),this.setFromQuaternion(Xi,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};we.DEFAULT_ORDER="XYZ";var tn=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nr=0,qi=new w,ie=new Ut,bt=new K,Ye=new w,Se=new w,ir=new w,sr=new Ut,Yi=new w(1,0,0),Zi=new w(0,1,0),Ji=new w(0,0,1),$i={type:"added"},rr={type:"removed"},se={type:"childadded",child:null},Ln={type:"childremoved",child:null},Te=class a extends Ee{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let t=new w,e=new we,n=new Ut,i=new w(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new K},normalMatrix:{value:new A}}),this.matrix=new K,this.matrixWorld=new K,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ie.setFromAxisAngle(t,e),this.quaternion.multiply(ie),this}rotateOnWorldAxis(t,e){return ie.setFromAxisAngle(t,e),this.quaternion.premultiply(ie),this}rotateX(t){return this.rotateOnAxis(Yi,t)}rotateY(t){return this.rotateOnAxis(Zi,t)}rotateZ(t){return this.rotateOnAxis(Ji,t)}translateOnAxis(t,e){return qi.copy(t).applyQuaternion(this.quaternion),this.position.add(qi.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yi,t)}translateY(t){return this.translateOnAxis(Zi,t)}translateZ(t){return this.translateOnAxis(Ji,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ye.copy(t):Ye.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Se.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bt.lookAt(Se,Ye,this.up):bt.lookAt(Ye,Se,this.up),this.quaternion.setFromRotationMatrix(bt),i&&(bt.extractRotation(i.matrixWorld),ie.setFromRotationMatrix(bt),this.quaternion.premultiply(ie.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($i),se.child=t,this.dispatchEvent(se),se.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rr),Ln.child=t,this.dispatchEvent(Ln),Ln.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bt.multiply(t.parent.matrixWorld)),t.applyMatrix4(bt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($i),se.child=t,this.dispatchEvent(se),se.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Se,t,ir),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Se,sr,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Te.DEFAULT_UP=new w(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ns={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dt={h:0,s:0,l:0},Ze={h:0,s:0,l:0};function Dn(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}var k=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ot){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,at.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=at.workingColorSpace){return this.r=t,this.g=e,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=at.workingColorSpace){if(t=Js(t,1),e=U(e,0,1),n=U(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Dn(r,s,t+1/3),this.g=Dn(r,s,t),this.b=Dn(r,s,t-1/3)}return at.colorSpaceToWorking(this,i),this}setStyle(t,e=ot){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ot){let n=ns[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wt(t.r),this.g=wt(t.g),this.b=wt(t.b),this}copyLinearToSRGB(t){return this.r=re(t.r),this.g=re(t.g),this.b=re(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ot){return at.workingToColorSpace(X.copy(this),t),Math.round(U(X.r*255,0,255))*65536+Math.round(U(X.g*255,0,255))*256+Math.round(U(X.b*255,0,255))}getHexString(t=ot){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=at.workingColorSpace){at.workingToColorSpace(X.copy(this),e);let n=X.r,i=X.g,s=X.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=at.workingColorSpace){return at.workingToColorSpace(X.copy(this),e),t.r=X.r,t.g=X.g,t.b=X.b,t}getStyle(t=ot){at.workingToColorSpace(X.copy(this),t);let e=X.r,n=X.g,i=X.b;return t!==ot?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Dt),this.setHSL(Dt.h+t,Dt.s+e,Dt.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dt),t.getHSL(Ze);let n=wn(Dt.h,Ze.h,e),i=wn(Dt.s,Ze.s,e),s=wn(Dt.l,Ze.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},X=new k;k.NAMES=ns;function is(a){let t={};for(let e in a){t[e]={};for(let n in a[e]){let i=a[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Y(a){let t={};for(let e=0;e<a.length;e++){let n=is(a[e]);for(let i in n)t[i]=n[i]}return t}var Un=new w,ar=new w,or=new A,Et=class{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Un.subVectors(n,e).cross(ar.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Un),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||or.getNormalMatrix(t),i=this.coplanarPoint(Un).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vt=new Xn,lr=new lt(.5,.5),Je=new w,Ae=class{constructor(t=new Et,e=new Et,n=new Et,i=new Et,s=new Et,r=new Et){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ht,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],m=s[9],g=s[10],v=s[11],b=s[12],y=s[13],M=s[14],x=s[15];if(i[0].setComponents(c-r,d-h,v-p,x-b).normalize(),i[1].setComponents(c+r,d+h,v+p,x+b).normalize(),i[2].setComponents(c+o,d+u,v+m,x+y).normalize(),i[3].setComponents(c-o,d-u,v-m,x-y).normalize(),n)i[4].setComponents(l,f,g,M).normalize(),i[5].setComponents(c-l,d-f,v-g,x-M).normalize();else if(i[4].setComponents(c-l,d-f,v-g,x-M).normalize(),e===Ht)i[5].setComponents(c+l,d+f,v+g,x+M).normalize();else if(e===kn)i[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vt.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vt.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vt)}intersectsSprite(t){Vt.center.set(0,0,0);let e=lr.distanceTo(t.center);return Vt.radius=.7071067811865476+e,Vt.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vt)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Je.x=i.normal.x>0?t.max.x:t.min.x,Je.y=i.normal.y>0?t.max.y:t.min.y,Je.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Je)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $e(a,t){return!a||a.constructor===t?a:typeof t.BYTES_PER_ELEMENT=="number"?new t(a):Array.prototype.slice.call(a)}function cr(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}var oe=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let o=n+r>>>1;t<e[o]?r=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qn=class extends oe{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oi,endingEnd:Oi}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Bi:s=t,o=2*e-n;break;case zi:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bi:r=t,l=2*n-e;break;case zi:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,v=-f*g+2*f*m-f*p,b=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,y=(-1-d)*g+(1.5+d)*m+.5*p,M=d*g-d*m;for(let x=0;x!==o;++x)s[x]=v*r[h+x]+b*r[c+x]+y*r[l+x]+M*r[u+x];return s}},Yn=class extends oe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)s[f]=r[c+f]*u+r[l+f]*h;return s}},Zn=class extends oe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ct=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$e(e,this.TimeBufferType),this.values=$e(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$e(t.times,Array),values:$e(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zn(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yn(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qn(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case je:e=this.InterpolantFactoryMethodDiscrete;break;case On:e=this.InterpolantFactoryMethodLinear;break;case En:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return je;case this.InterpolantFactoryMethodLinear:return On;case this.InterpolantFactoryMethodSmooth:return En}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(i!==void 0&&cr(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===En,s=t.length-1,r=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[f+p]||m!==e[d+p]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let u=o*n,f=r*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};ct.prototype.ValueTypeName="";ct.prototype.TimeBufferType=Float32Array;ct.prototype.ValueBufferType=Float32Array;ct.prototype.DefaultInterpolation=On;var Gt=class extends ct{constructor(t,e,n){super(t,e,n)}};Gt.prototype.ValueTypeName="bool";Gt.prototype.ValueBufferType=Array;Gt.prototype.DefaultInterpolation=je;Gt.prototype.InterpolantFactoryMethodLinear=void 0;Gt.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends ct{constructor(t,e,n,i){super(t,e,n,i)}};Jn.prototype.ValueTypeName="color";var $n=class extends ct{constructor(t,e,n,i){super(t,e,n,i)}};$n.prototype.ValueTypeName="number";var Kn=class extends oe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ut.slerpFlat(s,0,r,c-o,r,c,l);return s}},en=class extends ct{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Kn(this.times,this.values,this.getValueSize(),t)}};en.prototype.ValueTypeName="quaternion";en.prototype.InterpolantFactoryMethodSmooth=void 0;var Wt=class extends ct{constructor(t,e,n){super(t,e,n)}};Wt.prototype.ValueTypeName="string";Wt.prototype.ValueBufferType=Array;Wt.prototype.DefaultInterpolation=je;Wt.prototype.InterpolantFactoryMethodLinear=void 0;Wt.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends ct{constructor(t,e,n,i){super(t,e,n,i)}};jn.prototype.ValueTypeName="vector";var Qn=class{constructor(t,e,n){let i=this,s=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hr=new Qn,ti=class{constructor(t){this.manager=t!==void 0?t:hr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ti.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi="\\[\\]\\.:\\/",ur=new RegExp("["+fi+"]","g"),di="[^"+fi+"]",fr="[^"+fi.replace("\\.","")+"]",dr=/((?:WC+[\/:])*)/.source.replace("WC",di),pr=/(WCOD+)?/.source.replace("WCOD",fr),mr=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",di),gr=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",di),vr=new RegExp("^"+dr+pr+mr+gr+"$"),_r=["material","materials","bones","map"],ei=class{constructor(t,e,n){let i=n||N.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},N=class a{constructor(t,e,n){this.path=e,this.parsedPath=n||a.parseTrackName(e),this.node=a.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new a.Composite(t,e,n):new a(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ur,"")}static parseTrackName(t){let e=vr.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);_r.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=a.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};N.Composite=ei;N.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};N.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};N.prototype.GetterByBindingType=[N.prototype._getValue_direct,N.prototype._getValue_array,N.prototype._getValue_arrayElement,N.prototype._getValue_toArray];N.prototype.SetterByBindingTypeAndVersioning=[[N.prototype._setValue_direct,N.prototype._setValue_direct_setNeedsUpdate,N.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[N.prototype._setValue_array,N.prototype._setValue_array_setNeedsUpdate,N.prototype._setValue_array_setMatrixWorldNeedsUpdate],[N.prototype._setValue_arrayElement,N.prototype._setValue_arrayElement_setNeedsUpdate,N.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[N.prototype._setValue_fromArray,N.prototype._setValue_fromArray_setNeedsUpdate,N.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jl=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var xr=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yr=`#ifdef USE_ALPHAHASH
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
#endif`,Mr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sr=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,br=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Er=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wr=`#ifdef USE_AOMAP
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
#endif`,Tr=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ar=`#ifdef USE_BATCHING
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
#endif`,Rr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ir=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pr=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lr=`#ifdef USE_IRIDESCENCE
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
#endif`,Dr=`#ifdef USE_BUMPMAP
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
#endif`,Ur=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Or=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Br=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vr=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hr=`#define PI 3.141592653589793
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
} // validated`,Gr=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wr=`vec3 transformedNormal = objectNormal;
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
#endif`,Xr=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qr=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jr="gl_FragColor = linearToOutputTexel( gl_FragColor );",$r=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kr=`#ifdef USE_ENVMAP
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
#endif`,jr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qr=`#ifdef USE_ENVMAP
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
#endif`,ta=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ea=`#ifdef USE_ENVMAP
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
#endif`,na=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ia=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sa=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ra=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,aa=`#ifdef USE_GRADIENTMAP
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
}`,oa=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,la=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ca=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ha=`uniform bool receiveShadow;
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
#endif`,ua=`#ifdef USE_ENVMAP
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
#endif`,fa=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,da=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pa=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ma=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ga=`PhysicalMaterial material;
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
#endif`,va=`struct PhysicalMaterial {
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
}`,_a=`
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
#endif`,xa=`#if defined( RE_IndirectDiffuse )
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
#endif`,ya=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ma=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sa=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ba=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ea=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wa=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ta=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Aa=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ra=`#if defined( USE_POINTS_UV )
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
#endif`,Ca=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ia=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pa=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,La=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Da=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ua=`#ifdef USE_MORPHTARGETS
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
#endif`,Na=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fa=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Oa=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ba=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,za=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ka=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Va=`#ifdef USE_NORMALMAP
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
#endif`,Ha=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ga=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wa=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xa=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qa=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ya=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Za=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ja=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$a=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ka=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ja=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qa=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,to=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eo=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,no=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,io=`float getShadowMask() {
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
}`,so=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ro=`#ifdef USE_SKINNING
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
#endif`,ao=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oo=`#ifdef USE_SKINNING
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
#endif`,lo=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,co=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ho=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uo=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fo=`#ifdef USE_TRANSMISSION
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
#endif`,po=`#ifdef USE_TRANSMISSION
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
#endif`,mo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,go=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_o=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xo=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yo=`uniform sampler2D t2D;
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
}`,Mo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,So=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eo=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wo=`#include <common>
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
}`,To=`#if DEPTH_PACKING == 3200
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
}`,Ao=`#define DISTANCE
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
}`,Ro=`#define DISTANCE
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
}`,Co=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Io=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Po=`uniform float scale;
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
}`,Lo=`uniform vec3 diffuse;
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
}`,Do=`#include <common>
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
}`,Uo=`uniform vec3 diffuse;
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
}`,No=`#define LAMBERT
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
}`,Fo=`#define LAMBERT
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
}`,Oo=`#define MATCAP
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
}`,Bo=`#define MATCAP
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
}`,zo=`#define NORMAL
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
}`,ko=`#define NORMAL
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
}`,Vo=`#define PHONG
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
}`,Ho=`#define PHONG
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
}`,Go=`#define STANDARD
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
}`,Wo=`#define STANDARD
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
}`,Xo=`#define TOON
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
}`,qo=`#define TOON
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
}`,Yo=`uniform float size;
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
}`,Zo=`uniform vec3 diffuse;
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
}`,Jo=`#include <common>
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
}`,$o=`uniform vec3 color;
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
}`,Ko=`uniform float rotation;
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
}`,jo=`uniform vec3 diffuse;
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
}`,C={alphahash_fragment:xr,alphahash_pars_fragment:yr,alphamap_fragment:Mr,alphamap_pars_fragment:Sr,alphatest_fragment:br,alphatest_pars_fragment:Er,aomap_fragment:wr,aomap_pars_fragment:Tr,batching_pars_vertex:Ar,batching_vertex:Rr,begin_vertex:Cr,beginnormal_vertex:Ir,bsdfs:Pr,iridescence_fragment:Lr,bumpmap_pars_fragment:Dr,clipping_planes_fragment:Ur,clipping_planes_pars_fragment:Nr,clipping_planes_pars_vertex:Fr,clipping_planes_vertex:Or,color_fragment:Br,color_pars_fragment:zr,color_pars_vertex:kr,color_vertex:Vr,common:Hr,cube_uv_reflection_fragment:Gr,defaultnormal_vertex:Wr,displacementmap_pars_vertex:Xr,displacementmap_vertex:qr,emissivemap_fragment:Yr,emissivemap_pars_fragment:Zr,colorspace_fragment:Jr,colorspace_pars_fragment:$r,envmap_fragment:Kr,envmap_common_pars_fragment:jr,envmap_pars_fragment:Qr,envmap_pars_vertex:ta,envmap_physical_pars_fragment:ua,envmap_vertex:ea,fog_vertex:na,fog_pars_vertex:ia,fog_fragment:sa,fog_pars_fragment:ra,gradientmap_pars_fragment:aa,lightmap_pars_fragment:oa,lights_lambert_fragment:la,lights_lambert_pars_fragment:ca,lights_pars_begin:ha,lights_toon_fragment:fa,lights_toon_pars_fragment:da,lights_phong_fragment:pa,lights_phong_pars_fragment:ma,lights_physical_fragment:ga,lights_physical_pars_fragment:va,lights_fragment_begin:_a,lights_fragment_maps:xa,lights_fragment_end:ya,logdepthbuf_fragment:Ma,logdepthbuf_pars_fragment:Sa,logdepthbuf_pars_vertex:ba,logdepthbuf_vertex:Ea,map_fragment:wa,map_pars_fragment:Ta,map_particle_fragment:Aa,map_particle_pars_fragment:Ra,metalnessmap_fragment:Ca,metalnessmap_pars_fragment:Ia,morphinstance_vertex:Pa,morphcolor_vertex:La,morphnormal_vertex:Da,morphtarget_pars_vertex:Ua,morphtarget_vertex:Na,normal_fragment_begin:Fa,normal_fragment_maps:Oa,normal_pars_fragment:Ba,normal_pars_vertex:za,normal_vertex:ka,normalmap_pars_fragment:Va,clearcoat_normal_fragment_begin:Ha,clearcoat_normal_fragment_maps:Ga,clearcoat_pars_fragment:Wa,iridescence_pars_fragment:Xa,opaque_fragment:qa,packing:Ya,premultiplied_alpha_fragment:Za,project_vertex:Ja,dithering_fragment:$a,dithering_pars_fragment:Ka,roughnessmap_fragment:ja,roughnessmap_pars_fragment:Qa,shadowmap_pars_fragment:to,shadowmap_pars_vertex:eo,shadowmap_vertex:no,shadowmask_pars_fragment:io,skinbase_vertex:so,skinning_pars_vertex:ro,skinning_vertex:ao,skinnormal_vertex:oo,specularmap_fragment:lo,specularmap_pars_fragment:co,tonemapping_fragment:ho,tonemapping_pars_fragment:uo,transmission_fragment:fo,transmission_pars_fragment:po,uv_pars_fragment:mo,uv_pars_vertex:go,uv_vertex:vo,worldpos_vertex:_o,background_vert:xo,background_frag:yo,backgroundCube_vert:Mo,backgroundCube_frag:So,cube_vert:bo,cube_frag:Eo,depth_vert:wo,depth_frag:To,distanceRGBA_vert:Ao,distanceRGBA_frag:Ro,equirect_vert:Co,equirect_frag:Io,linedashed_vert:Po,linedashed_frag:Lo,meshbasic_vert:Do,meshbasic_frag:Uo,meshlambert_vert:No,meshlambert_frag:Fo,meshmatcap_vert:Oo,meshmatcap_frag:Bo,meshnormal_vert:zo,meshnormal_frag:ko,meshphong_vert:Vo,meshphong_frag:Ho,meshphysical_vert:Go,meshphysical_frag:Wo,meshtoon_vert:Xo,meshtoon_frag:qo,points_vert:Yo,points_frag:Zo,shadow_vert:Jo,shadow_frag:$o,sprite_vert:Ko,sprite_frag:jo},S={common:{diffuse:{value:new k(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new A},alphaMap:{value:null},alphaMapTransform:{value:new A},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new A}},envmap:{envMap:{value:null},envMapRotation:{value:new A},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new A}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new A}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new A},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new A},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new A},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new A}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new A}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new A}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new k(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new k(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new A},alphaTest:{value:0},uvTransform:{value:new A}},sprite:{diffuse:{value:new k(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new A},alphaMap:{value:null},alphaMapTransform:{value:new A},alphaTest:{value:0}}},ss={basic:{uniforms:Y([S.common,S.specularmap,S.envmap,S.aomap,S.lightmap,S.fog]),vertexShader:C.meshbasic_vert,fragmentShader:C.meshbasic_frag},lambert:{uniforms:Y([S.common,S.specularmap,S.envmap,S.aomap,S.lightmap,S.emissivemap,S.bumpmap,S.normalmap,S.displacementmap,S.fog,S.lights,{emissive:{value:new k(0)}}]),vertexShader:C.meshlambert_vert,fragmentShader:C.meshlambert_frag},phong:{uniforms:Y([S.common,S.specularmap,S.envmap,S.aomap,S.lightmap,S.emissivemap,S.bumpmap,S.normalmap,S.displacementmap,S.fog,S.lights,{emissive:{value:new k(0)},specular:{value:new k(1118481)},shininess:{value:30}}]),vertexShader:C.meshphong_vert,fragmentShader:C.meshphong_frag},standard:{uniforms:Y([S.common,S.envmap,S.aomap,S.lightmap,S.emissivemap,S.bumpmap,S.normalmap,S.displacementmap,S.roughnessmap,S.metalnessmap,S.fog,S.lights,{emissive:{value:new k(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:C.meshphysical_vert,fragmentShader:C.meshphysical_frag},toon:{uniforms:Y([S.common,S.aomap,S.lightmap,S.emissivemap,S.bumpmap,S.normalmap,S.displacementmap,S.gradientmap,S.fog,S.lights,{emissive:{value:new k(0)}}]),vertexShader:C.meshtoon_vert,fragmentShader:C.meshtoon_frag},matcap:{uniforms:Y([S.common,S.bumpmap,S.normalmap,S.displacementmap,S.fog,{matcap:{value:null}}]),vertexShader:C.meshmatcap_vert,fragmentShader:C.meshmatcap_frag},points:{uniforms:Y([S.points,S.fog]),vertexShader:C.points_vert,fragmentShader:C.points_frag},dashed:{uniforms:Y([S.common,S.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:C.linedashed_vert,fragmentShader:C.linedashed_frag},depth:{uniforms:Y([S.common,S.displacementmap]),vertexShader:C.depth_vert,fragmentShader:C.depth_frag},normal:{uniforms:Y([S.common,S.bumpmap,S.normalmap,S.displacementmap,{opacity:{value:1}}]),vertexShader:C.meshnormal_vert,fragmentShader:C.meshnormal_frag},sprite:{uniforms:Y([S.sprite,S.fog]),vertexShader:C.sprite_vert,fragmentShader:C.sprite_frag},background:{uniforms:{uvTransform:{value:new A},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:C.background_vert,fragmentShader:C.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new A}},vertexShader:C.backgroundCube_vert,fragmentShader:C.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:C.cube_vert,fragmentShader:C.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:C.equirect_vert,fragmentShader:C.equirect_frag},distanceRGBA:{uniforms:Y([S.common,S.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:C.distanceRGBA_vert,fragmentShader:C.distanceRGBA_frag},shadow:{uniforms:Y([S.lights,S.fog,{color:{value:new k(0)},opacity:{value:1}}]),vertexShader:C.shadow_vert,fragmentShader:C.shadow_frag}};ss.physical={uniforms:Y([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new A},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new A},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new A},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new A},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new A},sheen:{value:0},sheenColor:{value:new k(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new A},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new A},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new A},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new A},attenuationDistance:{value:0},attenuationColor:{value:new k(0)},specularColor:{value:new k(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new A},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new A},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new A}}]),vertexShader:C.meshphysical_vert,fragmentShader:C.meshphysical_frag};var Xt=(1+Math.sqrt(5))/2,le=1/Xt,ku=[new w(-Xt,le,0),new w(Xt,le,0),new w(-le,0,Xt),new w(le,0,Xt),new w(0,Xt,-le),new w(0,Xt,le),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];var Vu=new Float32Array(16),Hu=new Float32Array(9),Gu=new Float32Array(4);var Wu={[ni]:ii,[si]:li,[ai]:ci,[ri]:oi,[ii]:ni,[li]:si,[ci]:ai,[oi]:ri};var pi=`uniform vec3 uEye;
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

`;var rs=`// Surface palette shared by all camera modes. Parameters depend on species, not global filters.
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

`;var mi=`uniform mat4 uVP;
uniform mat4 uShadowVP;
uniform float uTime;
in vec3 pos;
in vec3 norm;
in vec2 tex;
in vec3 albedo;
in float kind;
in vec4 pose;
in vec3 shape;
out vec2 uv0;
out vec3 W;
out vec3 N;
out vec3 C;
out float treeSeed;
flat out int M;
void main(){
    mat2 r=mat2(cos(pose.w),sin(pose.w),-sin(pose.w),cos(pose.w));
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
    N=vec3(r*norm.xy,norm.z);
    C=albedo*shape.z;
    uv0=tex;
    gl_Position=uVP*vec4(W,1.);
}

`;var as=`in vec2 uv0;
in vec3 W;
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
    frag=vec4(max(col,vec3(0.)),1.);
}

`;var os=`uniform sampler2DArray uMat;
in vec2 uv0;
flat in int M;
uniform int uSeason;
void main(){
    if(M==6 || M==10 || M==14)discard;
    if(uSeason==3 && (M==7 || M==18 || M==20 || M==22 || M==33 || M==28 || M==23 || M==26 || M==27 || M==34))discard;
    if((M==7||M==18||M==22||M==24||M==30)&&texture(uMat,vec3(uv0,M==18?18.:7.)).a<.43)discard;
}

`;var ls=`in vec2 pos;
uniform mat4 uInvVP;
uniform vec3 uEye;
out vec3 ray;
void main(){
    vec4 a=uInvVP*vec4(pos,1.,1.);
    ray=(a.xyz-uEye*a.w);
    gl_Position=vec4(pos,1.,1.);
}

`;var cs=`in vec3 ray;
out vec4 frag;
void main(){frag=vec4(sky(normalize(ray)),1.);}

`;var gi=`in vec2 pos;
out vec2 uv;
void main(){uv=pos*.5+.5;gl_Position=vec4(pos,0.,1.);}

`;var hs=`uniform sampler2D uColor;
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

`;var us=`uniform sampler2D uBefore;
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
`;var fs=`uniform mat4 uVP;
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
`;var ds=`in vec2 local;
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
`;var ul=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DArray;
precision highp sampler2DShadow;
`,fl=Math.PI,nn=fl/180,dl=new w(0,0,1),rn=a=>new w(...a);function ps(a,t){let e=rn(a);return new K().lookAt(e,rn(t),dl).setPosition(e).invert()}function ce(a,t,e,n){let i=a.createProgram();for(let[r,o]of[[a.VERTEX_SHADER,t],[a.FRAGMENT_SHADER,e]]){let l=a.createShader(r);if(a.shaderSource(l,ul+o),a.compileShader(l),!a.getShaderParameter(l,a.COMPILE_STATUS))throw Error(n+" · "+a.getShaderInfoLog(l));a.attachShader(i,l),a.deleteShader(l)}if(["pos","norm","tex","albedo","kind","pose","shape"].forEach((r,o)=>a.bindAttribLocation(i,o,r)),a.linkProgram(i),!a.getProgramParameter(i,a.LINK_STATUS))throw Error(n+" · "+a.getProgramInfoLog(i));let s=[];for(let r=0;r<a.getProgramParameter(i,a.ACTIVE_UNIFORMS);r++){let{name:o,type:l}=a.getActiveUniform(i,r),c=a.getUniformLocation(i,o),h=l===a.FLOAT_MAT4?u=>a.uniformMatrix4fv(c,!1,u.elements):l===a.FLOAT_VEC3?u=>a.uniform3fv(c,u):l===a.FLOAT_VEC2?u=>a.uniform2fv(c,u):l===a.FLOAT?u=>a.uniform1f(c,u):u=>a.uniform1i(c,u);s.push([o,h])}return r=>{a.useProgram(i);for(let[o,l]of s)r[o]!==void 0&&l(r[o])}}function Re(a,t,e,n,i,s=!1,r=!1){let o=a.createFramebuffer(),l=[];a.bindFramebuffer(a.FRAMEBUFFER,o);function c(f){let d=a.createTexture();l.push(d),a.bindTexture(a.TEXTURE_2D,d);let p=f&&!r?a.NEAREST:a.LINEAR;a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,s&&!f?a.LINEAR_MIPMAP_LINEAR:p),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,p),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),r&&(a.texParameteri(a.TEXTURE_2D,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_COMPARE_FUNC,a.LEQUAL));let m=s&&!f?Math.min(8,Math.floor(Math.log2(Math.max(t,e)))+1):1;return a.texStorage2D(a.TEXTURE_2D,m,f?a.DEPTH_COMPONENT24:a.RGBA8,t,e),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAX_LEVEL,m-1),a.framebufferTexture2D(a.FRAMEBUFFER,f?a.DEPTH_ATTACHMENT:a.COLOR_ATTACHMENT0,a.TEXTURE_2D,d,0),d}let h=n?c(!1):null,u=i?c(!0):null;if(n||(a.drawBuffers([a.NONE]),a.readBuffer(a.NONE)),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw Error("当前设备无法分配渲染缓冲");return a.bindTexture(a.TEXTURE_2D,null),{rgb:h,depth:u,w:t,h:e,id:o,use(){a.bindFramebuffer(a.FRAMEBUFFER,o),a.viewport(0,0,t,e)},dispose(){a.deleteFramebuffer(o);for(let f of l)a.deleteTexture(f)}}}function pl(a,t,e=!0,n=!1){let i=a.createTexture();a.bindTexture(a.TEXTURE_2D,i),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR);for(let s of[a.TEXTURE_WRAP_S,a.TEXTURE_WRAP_T])a.texParameteri(a.TEXTURE_2D,s,e?a.CLAMP_TO_EDGE:a.REPEAT);return a.texImage2D(a.TEXTURE_2D,0,n?a.R8:a.RGBA8,n?a.RED:a.RGBA,a.UNSIGNED_BYTE,t),a.generateMipmap(a.TEXTURE_2D),i}function sn(a,t,e=a.ARRAY_BUFFER,n=!1){let i=a.createBuffer();return a.bindBuffer(e,i),a.bufferData(e,t,n?a.DYNAMIC_DRAW:a.STATIC_DRAW),i}function he(a,t,e,n,i,s=0){a.enableVertexAttribArray(t),a.vertexAttribPointer(t,e,a.FLOAT,!1,n,i),a.vertexAttribDivisor(t,s)}function ue(a,t,e,n,i){for(let s=0;s<6;s++){let r=a[s],o=r.normal;if(o.x*t+o.y*e+o.z*n+r.constant<-i)return!1}return!0}var vi=class{constructor(t,e,n,i){this.gl=t,this.name=e.name,this.kind=e.type,this.max=e.maxdist;let s=(u,f)=>n.subarray(u,u+f);this.vao=t.createVertexArray(),t.bindVertexArray(this.vao);let r=i?28:48;this.indexType=i?t.UNSIGNED_SHORT:t.UNSIGNED_INT,this.vbo=sn(t,s(e.offset,e.verts*r));let o=[[e.offset+e.verts*r,e.tris*3],...e.lod||[]];if(this.levels=o.map(([u,f])=>[sn(t,s(u,f*(i?2:4)),t.ELEMENT_ARRAY_BUFFER),f]),i){he(t,0,3,28,0),he(t,2,2,28,12);for(let[u,f,d,p,m]of[[1,3,t.BYTE,!0,20],[3,3,t.UNSIGNED_BYTE,!0,23],[4,1,t.UNSIGNED_BYTE,!1,26]])t.enableVertexAttribArray(u),t.vertexAttribPointer(u,f,d,p,28,m)}else for(let[u,f,d]of[[0,3,0],[1,3,12],[2,2,24],[3,3,32],[4,1,44]])he(t,u,f,48,d);let l=new Float32Array(7*e.poses.length);this.count=e.poses.length,this.master=l;for(let u=0;u<this.count;u++){let f=e.poses[u];l.set(f,u*7),l[7*u+3]=f[3]*nn}this.pose=sn(t,l,t.ARRAY_BUFFER,this.count>1),he(t,5,4,28,0,1),he(t,6,3,28,16,1);let c=rn(e.bounds[0]),h=rn(e.bounds[1]);this.center=c.clone().lerp(h,.5),this.radius=h.distanceTo(c)*.5+.18,this.outer=this.center.length()+this.radius+(e.type==="people"?5.2:0),this.groups=o.map(()=>new Float32Array(l.length)),this.written=new Uint32Array(o.length),t.bindVertexArray(null)}draw(t,e,n,i,s){let r=this.gl,o=this.kind,l=i===0,c=s===2,h=s===1;if(c&&["skyline","paint","water","ground","filler","grass","litter","distant"].includes(o)||h&&["paint","grass","water","litter"].includes(o)||n&&["plants","litter"].includes(o)||l&&["filler","litter","grass"].includes(o))return;let u=this.master;if(this.count===1){let m=this.center,g=m.x+u[0],v=m.y+u[1],b=m.z+u[2];if(!ue(t,g,v,b,this.radius)||l&&o==="skyline"&&this.name.startsWith("孝感")&&(g-e[0])**2+(v-e[1])**2>1050**2)return;r.bindVertexArray(this.vao),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,this.levels[0][0]),r.drawElements(r.TRIANGLES,this.levels[0][1],this.indexType,0);return}let f=this.written;f.fill(0);let d=l?.31:i===2?1.4:.89,p=h?.52*d:d;for(let m=0;m<u.length;m+=7){let g=u[m],v=u[m+1],b=u[m+2],y=this.outer*Math.max(u[m+4],u[m+5]);if(!ue(t,g,v,b,y))continue;let M=c?0:Math.sqrt((g-e[0])**2+(v-e[1])**2+(b-e[2])**2);if(o!=="tree"&&!c&&this.max&&M>(this.max+y)*Math.min(1.2,p)||!c&&o==="prop"&&M>485*p+y)continue;let x=0;if(o==="tree"){if(x=n?c?5:M<64*p?4:M<161*p?5:6:c?2:M<65*p?1:M<158*p?2:3,h&&M>Math.max(365,640*p)+y)continue}else if(o==="hedge"){if(x=c?3:M<26*p?0:M<69*p?1:M<134*p?2:3,!c&&M>Math.max(152,288*p))continue}else if(o==="plants"){if(M>Math.max(110,175*p))continue;x=c||M>32*p?1:0}let _=this.groups[x],E=f[x]++*7;for(let I=0;I<7;I++)_[E+I]=u[m+I]}r.bindVertexArray(this.vao),r.bindBuffer(r.ARRAY_BUFFER,this.pose);for(let m=0;m<f.length;m++)f[m]&&(r.bufferSubData(r.ARRAY_BUFFER,0,this.groups[m],0,f[m]*7),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,this.levels[m][0]),r.drawElementsInstanced(r.TRIANGLES,this.levels[m][1],this.indexType,0,f[m]))}};function ml(a){return ue(a,34,55,0,49)||ue(a,349,26,0,67)||ue(a,355,-46,0,80)||ue(a,358,-112,0,96)}var gl=[[.006,.02,.025],[.056,.022,-.034],[.035,-.007,.015],[.033,.021,.008]],vl=[[1,.701,.845],[.72,1,.72],[1,.72,.24],[.8,.93,1]],an=class{constructor(t,{meta:e,payload:n,images:i},s="auto"){let r=t.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1,depth:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!r)throw Error("当前浏览器未启用 WebGL 2，请启用硬件加速或使用新版 Edge、Chrome。");this.gl=r,this.canvas=t;let o=r.getExtension("WEBGL_debug_renderer_info");this.card=o?r.getParameter(o.UNMASKED_RENDERER_WEBGL):"",this.cpu=/software|swiftshader|llvmpipe|WARP|Basic Render/i.test(this.card),this.mobile=matchMedia("(pointer: coarse)").matches||navigator.hardwareConcurrency<=4,this.lights=e.lights,this.skies=e.skies,this.main=ce(r,mi,[pi,rs,as].join(`
`),"校园"),this.sky=ce(r,ls,pi+`
`+cs,"天空"),this.depth=ce(r,mi,os,"日影"),this.air=ce(r,fs,ds,"花叶"),this.post=ce(r,gi,hs,"光晕"),this.wipe=ce(r,gi,us,"四季"),this.triangle=r.createVertexArray(),r.bindVertexArray(this.triangle),this.screen=sn(r,new Float32Array([-1,-1,3,-1,-1,3])),he(r,0,2,8,0),r.bindVertexArray(null),this.list=e.meshes.map(h=>new vi(r,h,n,e.compact===3));let l=r.TEXTURE_2D_ARRAY;this.atlas=r.createTexture(),r.bindTexture(l,this.atlas),r.texStorage3D(l,10,r.RGBA8,512,512,20),r.texParameteri(l,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(l,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE),this.images={};for(let[h,u]of Object.entries(i))isNaN(+h)?this.images[h]=pl(r,u,!h.startsWith("sky"),h==="ao"):r.texSubImage3D(l,0,0,0,+h,512,512,1,r.RGBA,r.UNSIGNED_BYTE,u);r.generateMipmap(l);let c=r.getExtension("EXT_texture_filter_anisotropic");c&&!this.cpu&&r.texParameterf(l,c.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,r.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),this.options={uMat:0,uLabels:1,uContact:2,uDepth:3,uSky:4,uMirror:5,uColor:6,uZ:7,uPaint:8,uBefore:9,uAfter:10},this.options.uReal=0,this.frustum=new Ae,this.targets=[],this.light=-1,this.shadows=new Map,this.quality(s),r.enable(r.DEPTH_TEST),r.depthFunc(r.LEQUAL),r.blendFunc(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA),this.style(0),this.resize()}quality(t){this.mode=t,this.detail=t==="fine"?2:this.cpu||t==="fast"?0:this.mobile||/Intel.*(?:HD|UHD)/i.test(this.card)?1:2,this.dynamicScale=1;let e=this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE);this.shadowSize=Math.min(e,this.mobile?[1024,1792,3072][this.detail]:[1536,2560,4096][this.detail]),this.options.uShadowPixel=1/this.shadowSize,this.resetShadows(),this.invalidate()}invalidate(){this.state=["",""]}resetShadows(){for(let t of this.shadows.values())t.dispose();this.shadows.clear()}resize(){let t=this.gl,e=this.canvas,n=Math.max(3,e.clientWidth),i=Math.max(3,e.clientHeight),s=this.cpu&&this.mode!=="fine"?418e3:[69e4,124e4,238e4][this.detail],r=Math.min(this.detail===2?2:1.5,devicePixelRatio,Math.sqrt(s/(n*i)))*this.dynamicScale,o=Math.max(2,Math.round(n*r)),l=Math.max(2,Math.round(i*r));if(!(this.targets.length&&o===e.width&&l===e.height)){e.width=o,e.height=l,this.aspect=n/i;for(let c of this.targets)c.dispose();this.color=Re(t,o,l,!0,!0,!0),this.mirror=Re(t,Math.max(1,Math.floor(o*.49)),Math.max(1,Math.floor(l*.49)),!0,!0),this.scenes=[Re(t,o,l,!0,!1),Re(t,o,l,!0,!1)],this.targets=[this.color,this.mirror,...this.scenes],this.invalidate()}}bind(t,e){let n=this.gl;n.activeTexture(n.TEXTURE0+t),n.bindTexture(n.TEXTURE_2D,e)}style(t){if(this.light===t)return;this.light=t;let[e,n,i,s,r,o,l]=this.lights[t],c=e*nn,h=n*nn,u=t===3?0:t,f=[Math.cos(c)*Math.cos(h),Math.sin(c)*Math.cos(h),Math.sin(h)],d=[297,75,8],p=f.map((g,v)=>g*900+d[v]),m=new K().makeOrthographic(-480,480,480,-480,0,1800).multiply(ps(p,d));this.skyID="sky"+u,Object.assign(this.options,{uSun:f,uLight:t,uSkyShift:this.skies[u][1]-e/360,uHaze:i,uSunColor:s,uAmbient:r,uNight:o,uFar:l,uShadowVP:m,uAccent:gl[t]}),this.resetShadows(),this.invalidate()}shadow(t){let e=this.gl;if(!this.shadows.has(t)){let n=Re(e,this.shadowSize,this.shadowSize,!1,!0,!1,!0),i=this.options;n.use(),e.clear(e.DEPTH_BUFFER_BIT),e.colorMask(!1,!1,!1,!1);let s=this.frustum.setFromProjectionMatrix(i.uShadowVP).planes;this.depth({...i,uVP:i.uShadowVP,uSeason:t?3:0,uTime:0});for(let r of this.list)r.draw(s,[297,75,8],t,this.detail,2);e.colorMask(!0,!0,!0,!0),this.shadows.set(t,n)}return this.shadows.get(t).depth}fullscreen(){let t=this.gl;t.bindVertexArray(this.triangle),t.drawArrays(t.TRIANGLES,0,3)}sceneCamera(t,e,n,i,s,r,o){let l=this.gl,c=o===1,h={...this.options,uPass:o,uSeason:i,uTime:s,uEye:t,uVP:e,uInvVP:e.clone().invert(),uMirrorVP:n,uReflections:r},u=this.frustum.setFromProjectionMatrix(e).planes;(c?this.mirror:this.color).use(),l.clear(l.COLOR_BUFFER_BIT|l.DEPTH_BUFFER_BIT),this.sky(h),this.fullscreen(),this.bind(5,c?this.images.sky0:this.mirror.rgb),this.main(h);for(let f of this.list)f.kind==="litter"&&i===1||f.draw(u,t,i===3,this.detail,o);!c&&t[2]<(i===3?75:24)&&(l.bindVertexArray(null),l.depthMask(!1),l.enable(l.BLEND),this.air({...h,uScreenScale:720/this.color.h}),l.drawArraysInstanced(l.TRIANGLE_STRIP,0,4,Math.round([4700,1700,1850,14500][i]*(this.detail===0?.53:1))),l.disable(l.BLEND),l.depthMask(!0))}layer(t,e,n,i){let s=this.gl,r=this.options,o=t.eye,l=Math.max(.33,Math.min(23,(o[2]-6)*.145)),c=Math.tan(nn*t.fov*.5),h=l*c,u=h*this.aspect,f=new K().makePerspective(-u,u,h,-h,l,2300).multiply(ps(o,t.at)),d=f.clone().multiply(new K().set(1,0,0,0,0,1,0,0,0,0,-1,-.56,0,0,0,1));s.enable(s.DEPTH_TEST),s.depthMask(!0),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D_ARRAY,this.atlas),this.bind(3,this.shadow(e===3)),this.bind(1,this.images.labels),this.bind(2,this.images.ao),this.bind(4,this.images[this.skyID]),this.bind(8,this.images.paint);let p=this.detail!==0&&ml(this.frustum.setFromProjectionMatrix(f).planes);p&&this.sceneCamera([o[0],o[1],-o[2]-.56],d,d,e,n,!0,1),this.sceneCamera(o,f,d,e,n,p,0),s.disable(s.DEPTH_TEST),this.scenes[i].use(),this.bind(6,this.color.rgb),s.generateMipmap(s.TEXTURE_2D),this.bind(7,this.color.depth);let m=f.elements,[g,v,b]=r.uSun,y=m[3]*g+m[7]*v+m[11]*b,M=[(m[0]*g+m[4]*v+m[8]*b)*.5/Math.max(y,1e-4)+.5,(m[1]*g+m[5]*v+m[9]*b)*.5/Math.max(y,1e-4)+.5,y];this.post({...r,uNear:l,uPix:[1/this.canvas.width,1/this.canvas.height],uLens:M,uTanFov:c,uTone:1,uFrame:n*24}),this.fullscreen()}render(t,e,n,i,s,r=!1){let o=this.gl,l=e!==n,c=[...t.eye,...t.at,t.fov,this.light,this.options.uReal].join(","),h=(u,f)=>{let d=c+"_"+u;(!r||this.state[f]!==d)&&(this.layer(t,u,s,f),this.state[f]=d)};h(e,0),l&&h(n,1),o.disable(o.DEPTH_TEST),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,this.canvas.width,this.canvas.height),this.bind(9,this.scenes[0].rgb),this.bind(10,this.scenes[l?1:0].rgb),this.wipe({...this.options,uProgress:l?i:0,uAspect:this.aspect,uEdgeTint:vl[n]}),this.fullscreen()}};var on=class{constructor({boundary:t,obstacles:e=[]},n=.36){this.r=n,this.polys=[t,...e],this.solid=[!1,...e.map(()=>!0)];let i=1/0,s=1/0,r=-1/0,o=-1/0;for(let c of this.polys)for(let[h,u]of c)h<i&&(i=h),h>r&&(r=h),u<s&&(s=u),u>o&&(o=u);let l=n*2;this.minX=i-l,this.minY=s-l,this.cell=4,(r-i)*(o-s)>1e7&&(this.cell=Math.max(4,Math.sqrt((r-i)*(o-s)/4e3))),this.gw=Math.ceil((r+l-this.minX)/this.cell),this.gh=Math.ceil((o+l-this.minY)/this.cell),this.grid=new Array(this.gw*this.gh).fill(null);for(let c=0;c<this.polys.length;c++){let h=this.polys[c],u=1/0,f=1/0,d=-1/0,p=-1/0;for(let[y,M]of h)y<u&&(u=y),y>d&&(d=y),M<f&&(f=M),M>p&&(p=M);let m=Math.max(0,Math.floor((u-l-this.minX)/this.cell)),g=Math.max(0,Math.floor((f-l-this.minY)/this.cell)),v=Math.min(this.gw-1,Math.floor((d+l-this.minX)/this.cell)),b=Math.min(this.gh-1,Math.floor((p+l-this.minY)/this.cell));for(let y=g;y<=b;y++)for(let M=m;M<=v;M++){let x=y*this.gw+M;(this.grid[x]||(this.grid[x]=[])).push(c)}}}_near(t,e){let n=Math.floor((t-this.minX)/this.cell),i=Math.floor((e-this.minY)/this.cell),s=[0],r=new Set([0]);for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){let c=n+l,h=i+o;if(c<0||h<0||c>=this.gw||h>=this.gh)continue;let u=this.grid[h*this.gw+c];if(u)for(let f of u)r.has(f)||(r.add(f),s.push(f))}return s}_pointInPoly(t,e,n){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let o=n[s][1],l=n[r][1];o>e!=l>e&&t<(n[r][0]-n[s][0])*(e-o)/(l-o)+n[s][0]&&(i=!i)}return i}_closest(t,e,n){let i=1/0,s=0,r=0;for(let o=0,l=n.length-1;o<n.length;l=o++){let c=n[l][0],h=n[l][1],u=n[o][0],f=n[o][1],d=u-c,p=f-h,m=d*d+p*p,g=m?((t-c)*d+(e-h)*p)/m:0;g=g<0?0:g>1?1:g;let v=c+g*d,b=h+g*p,y=Math.hypot(t-v,e-b);y<i&&(i=y,s=v,r=b)}return{d:i,qx:s,qy:r}}canStand([t,e]){if(!Number.isFinite(t)||!Number.isFinite(e))return!1;for(let n of this._near(t,e)){let i=this.polys[n],s=this._pointInPoly(t,e,i);if(this.solid[n]){if(s)return!1}else if(!s)return!1;if(this._closest(t,e,i).d<this.r)return!1}return!0}_contact(t,e){let n=null,i=0;for(let s of this._near(t,e)){let r=this.polys[s],o=this.solid[s],l=this._pointInPoly(t,e,r),{d:c,qx:h,qy:u}=this._closest(t,e,r),f=-1,d,p;o?l?(f=1/0,d=(h-t)/(c||1e-9),p=(u-e)/(c||1e-9)):c<this.r&&(f=this.r-c,d=(t-h)/(c||1e-9),p=(e-u)/(c||1e-9)):l?c<this.r&&(f=this.r-c,d=(t-h)/(c||1e-9),p=(e-u)/(c||1e-9)):(f=1/0,d=(h-t)/(c||1e-9),p=(u-e)/(c||1e-9)),f>i&&(i=f,n={qx:h,qy:u,nx:d,ny:p})}return n}move([t,e],[n,i]){if(!this.canStand([t,e]))return[t,e];let s=Math.hypot(n,i);if(!s||!Number.isFinite(s))return[t,e];let r=Math.max(1,Math.ceil(s/(this.r*.5))),o=n/r,l=i/r,c=t,h=e;for(let u=0;u<r;u++){let f=c+o,d=h+l,p=!1;for(let m=0;m<8;m++){let g=this._contact(f,d);if(!g){p=!0;break}f=g.qx+g.nx*(this.r+1e-7),d=g.qy+g.ny*(this.r+1e-7)}if(!p)break;c=f,h=d}return[c,h]}};function ms(a,t){let e=new Uint8Array;function n(i,s,r){let o=s*r;e.length<o&&(e=new Uint8Array(o));let l=t.subarray(i,i+o);if(l.length!==o)throw Error("场景数据不完整");for(let h=0;h<r;h++)for(let u=0,f=h;u<s;u++,f+=r)e[f]=l[s*h+u];let c=new DataView(e.buffer);if(r===28)for(let h=0;h<o;h+=28)for(let u=0;u<20;u+=4)c.setFloat32(h+u,c.getInt32(h+u,!0)/(u<12?4096:65536),!0);else{let h=0;for(let u=0;u<o;u+=2)h=h+c.getUint16(u,!0)&65535,c.setUint16(u,h,!0)}l.set(e.subarray(0,o))}for(let i of a.meshes){n(i.offset,i.verts,28),n(i.offset+i.verts*28,i.tris*3,2);for(let[s,r]of i.lod)n(s,r,2)}}async function gs(a,t){let e;try{e=await caches.open("cuihu-v3-"+a.base.split("/")[0])}catch{}let{base:n,size:i,chunk:s,hashes:r}=a,o=new Uint8Array(i),l=!!crypto.subtle&&location.hostname==="kkj888.github.io",c="https://cdn.jsdelivr.net/gh/kkj888/cuihu-walk@7b01121/",u=l?["","https://raw.githubusercontent.com/kkj888/cuihu-walk/7b01121c5d4b7ad5d352400f14bc10f14b98588e/",c,c.replace("cdn.","fastly."),c.replace("cdn.","gcore.")]:[""],f=0,d=!1,p=!1,m=new Uint32Array(r.length),g=new Set;function v(x,_){m[x]>=_||(m[x]=_,t(.07+.46*m.reduce((E,I)=>E+I,0)/i))}async function b(x,_,E){if(x.byteLength!==E)throw Error("length");if(crypto.subtle){let I=new Uint8Array(await crypto.subtle.digest("SHA-256",x));if(Array.from(I,R=>R.toString(16).padStart(2,"0")).join("")!==r[_])throw Error("hash")}return x}async function y(x){let _=n+x+".bin",E=Math.min(s,i-x*s);if(e)try{let z=await e.match(_);if(z)return await b(new Uint8Array(await z.arrayBuffer()),x,E)}catch{}let I=new Uint8Array(E),R=0,q=p?x%u.length:0,O=l?u.length+2:3;for(let z=0;z<O&&!d;z++){let vt=z===O-1?"":u[(q+z)%u.length],st=new AbortController;g.add(st);let rt,J=Q=>{clearTimeout(rt),rt=setTimeout(()=>st.abort(),Q)};try{J(z===O-1?55e3:16e3);let Q=performance.now(),tt=await fetch(vt+_,{signal:st.signal,cache:z?"reload":"default",credentials:"omit",headers:R?{Range:"bytes="+R+"-"}:{},referrerPolicy:"no-referrer"});if(!tt.ok)throw Error("HTTP");if(tt.status===206){let $=tt.headers.get("content-range");if($&&!$.startsWith("bytes "+R+"-"))throw R=0,Error("range")}else R=0;let G=tt.body?.getReader();if(G)for(;;){J(z===O-1?6e4:21500);let{done:$,value:_t}=await G.read();if($)break;if(R+_t.length>E)throw R=0,Error("size");I.set(_t,R),R+=_t.length,v(x,R)}else{let $=new Uint8Array(await tt.arrayBuffer());I.set($,R),R+=$.length}if(R!==E)throw Error("incomplete");if(clearTimeout(rt),await b(I,x,E),!vt&&performance.now()-Q>4200&&(p=!0),e)try{await e.put(_,new Response(I))}catch{}return I}catch{R>=E&&(R=0),vt||(p=!0)}finally{clearTimeout(rt),st.abort(),g.delete(st)}}throw Error("部分校园资源未能载入。请检查网络后重试，已下载的部分会保留。")}async function M(){for(;f<r.length&&!d;){let x=f++,_=await y(x);o.set(_,x*s),v(x,_.length)}}try{return await Promise.all(Array.from({length:navigator.connection?.saveData?2:4},M)),o}finally{d=!0;for(let x of g)x.abort()}}var nt=Uint8Array,fe=Uint16Array,_l=Int32Array,vs=new nt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),_s=new nt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),xl=new nt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),xs=function(a,t){for(var e=new fe(31),n=0;n<31;++n)e[n]=t+=1<<a[n-1];for(var i=new _l(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)i[s]=s-e[n]<<5|n;return{b:e,r:i}},ys=xs(vs,2),Ms=ys.b,yl=ys.r;Ms[28]=258,yl[258]=28;var Ss=xs(_s,0),Ml=Ss.b,Mf=Ss.r,yi=new fe(32768);for(P=0;P<32768;++P)Tt=(P&43690)>>1|(P&21845)<<1,Tt=(Tt&52428)>>2|(Tt&13107)<<2,Tt=(Tt&61680)>>4|(Tt&3855)<<4,yi[P]=((Tt&65280)>>8|(Tt&255)<<8)>>1;var Tt,P,Ce=(function(a,t,e){for(var n=a.length,i=0,s=new fe(t);i<n;++i)a[i]&&++s[a[i]-1];var r=new fe(t);for(i=1;i<t;++i)r[i]=r[i-1]+s[i-1]<<1;var o;if(e){o=new fe(1<<t);var l=15-t;for(i=0;i<n;++i)if(a[i])for(var c=i<<4|a[i],h=t-a[i],u=r[a[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[yi[u]>>l]=c}else for(o=new fe(n),i=0;i<n;++i)a[i]&&(o[i]=yi[r[a[i]-1]++]>>15-a[i]);return o}),Ie=new nt(288);for(P=0;P<144;++P)Ie[P]=8;var P;for(P=144;P<256;++P)Ie[P]=9;var P;for(P=256;P<280;++P)Ie[P]=7;var P;for(P=280;P<288;++P)Ie[P]=8;var P,bs=new nt(32);for(P=0;P<32;++P)bs[P]=5;var P;var Sl=Ce(Ie,9,1);var bl=Ce(bs,5,1),_i=function(a){for(var t=a[0],e=1;e<a.length;++e)a[e]>t&&(t=a[e]);return t},pt=function(a,t,e){var n=t/8|0;return(a[n]|a[n+1]<<8)>>(t&7)&e},xi=function(a,t){var e=t/8|0;return(a[e]|a[e+1]<<8|a[e+2]<<16)>>(t&7)},El=function(a){return(a+7)/8|0},wl=function(a,t,e){return(t==null||t<0)&&(t=0),(e==null||e>a.length)&&(e=a.length),new nt(a.subarray(t,e))};var Tl=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],mt=function(a,t,e){var n=new Error(t||Tl[a]);if(n.code=a,Error.captureStackTrace&&Error.captureStackTrace(n,mt),!e)throw n;return n},Al=function(a,t,e,n){var i=a.length,s=n?n.length:0;if(!i||t.f&&!t.l)return e||new nt(0);var r=!e,o=r||t.i!=2,l=t.i;r&&(e=new nt(i*3));var c=function(Di){var Ui=e.length;if(Di>Ui){var Ni=new nt(Math.max(Ui*2,Di));Ni.set(e),e=Ni}},h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,p=t.d,m=t.m,g=t.n,v=i*8;do{if(!d){h=pt(a,u,1);var b=pt(a,u+1,3);if(u+=3,b)if(b==1)d=Sl,p=bl,m=9,g=5;else if(b==2){var _=pt(a,u,31)+257,E=pt(a,u+10,15)+4,I=_+pt(a,u+5,31)+1;u+=14;for(var R=new nt(I),q=new nt(19),O=0;O<E;++O)q[xl[O]]=pt(a,u+O*3,7);u+=E*3;for(var z=_i(q),vt=(1<<z)-1,st=Ce(q,z,1),O=0;O<I;){var rt=st[pt(a,u,vt)];u+=rt&15;var y=rt>>4;if(y<16)R[O++]=y;else{var J=0,Q=0;for(y==16?(Q=3+pt(a,u,3),u+=2,J=R[O-1]):y==17?(Q=3+pt(a,u,7),u+=3):y==18&&(Q=11+pt(a,u,127),u+=7);Q--;)R[O++]=J}}var tt=R.subarray(0,_),G=R.subarray(_);m=_i(tt),g=_i(G),d=Ce(tt,m,1),p=Ce(G,g,1)}else mt(1);else{var y=El(u)+4,M=a[y-4]|a[y-3]<<8,x=y+M;if(x>i){l&&mt(0);break}o&&c(f+M),e.set(a.subarray(y,x),f),t.b=f+=M,t.p=u=x*8,t.f=h;continue}if(u>v){l&&mt(0);break}}o&&c(f+131072);for(var $=(1<<m)-1,_t=(1<<g)-1,Mn=u;;Mn=u){var J=d[xi(a,u)&$],Kt=J>>4;if(u+=J&15,u>v){l&&mt(0);break}if(J||mt(2),Kt<256)e[f++]=Kt;else if(Kt==256){Mn=u,d=null;break}else{var Ii=Kt-254;if(Kt>264){var O=Kt-257,xe=vs[O];Ii=pt(a,u,(1<<xe)-1)+Ms[O],u+=xe}var Sn=p[xi(a,u)&_t],bn=Sn>>4;Sn||mt(3),u+=Sn&15;var G=Ml[bn];if(bn>3){var xe=_s[bn];G+=xi(a,u)&(1<<xe)-1,u+=xe}if(u>v){l&&mt(0);break}o&&c(f+131072);var Pi=f+Ii;if(f<G){var Li=s-G,Xs=Math.min(G,Pi);for(Li+f<0&&mt(3);f<Xs;++f)e[f]=n[Li+f]}for(;f<Pi;++f)e[f]=e[f-G]}}t.l=d,t.p=Mn,t.b=f,t.f=h,d&&(h=1,t.m=m,t.d=p,t.n=g)}while(!h);return f!=e.length&&r?wl(e,0,f):e.subarray(0,f)};var Rl=new nt(0);var Cl=function(a){(a[0]!=31||a[1]!=139||a[2]!=8)&&mt(6,"invalid gzip data");var t=a[3],e=10;t&4&&(e+=(a[10]|a[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!a[e++]);return e+(t&2)},Il=function(a){var t=a.length;return(a[t-4]|a[t-3]<<8|a[t-2]<<16|a[t-1]<<24)>>>0};function Es(a,t){var e=Cl(a);return e+8>a.length&&mt(6,"invalid gzip data"),Al(a.subarray(e,-8),{i:2},t&&t.out||new nt(Il(a)),t&&t.dictionary)}var Pl=typeof TextDecoder<"u"&&new TextDecoder,Ll=0;try{Pl.decode(Rl,{stream:!0}),Ll=1}catch{}var de=document.body.dataset.pack==="local";function Dl(a){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(a);let t=atob(a),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}async function ws(a){let t;if(de){if(!window.CAMPUS_BYTES)throw Error("未找到漫游资源文件夹。请保持文件夹与网页相邻。");t=Dl(window.CAMPUS_BYTES),delete window.CAMPUS_BYTES}else if(document.getElementById("chunks"))t=await gs(JSON.parse(document.getElementById("chunks").textContent),a);else{let h=await fetch(new URL(document.body.dataset.pack,document.baseURI));if(!h.ok)throw Error("校园数据下载失败，HTTP "+h.status);let u=h.body?.getReader();if(u){let f=0,d=[],p=Number(h.headers.get("content-length"))||98e5;for(;;){let{done:g,value:v}=await u.read();if(g)break;d.push(v),f+=v.length,a(.07+.46*Math.min(f/p,1))}t=new Uint8Array(f);let m=0;for(let g of d)t.set(g,m),m+=g.length}else t=new Uint8Array(await h.arrayBuffer())}a(.54);let e;if(typeof DecompressionStream<"u"){let h=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));e=new Uint8Array(await new Response(h).arrayBuffer())}else e=Es(t);t=null,a(.66);let n=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),i=4+n,s=JSON.parse(new TextDecoder().decode(e.subarray(4,i))),r=e.subarray(i);s.compact===3&&ms(s,r);let o={},l=0,c=Object.entries(s.files);return await Promise.all(c.map(async([h,[u,f,d]])=>{let p=URL.createObjectURL(new Blob([r.subarray(u,u+f)],{type:d})),m=new Image;try{m.src=p,await m.decode(),o[h]=m,a(.67+.15*++l/c.length)}finally{URL.revokeObjectURL(p)}})),{meta:s,payload:r,images:o}}var pe=a=>document.getElementById(a),Mi=Math.PI*2,Ts=-27.3*Math.PI/180,qt=-110,Yt=493,me=868,Nt=810,cn=(a,t,e)=>Math.max(t,Math.min(e,a)),Ul={deck:"顶楼 观景 看台顶层 体育场",shops:"药房 药店 东苑超市 营业厅 便利店 自助银行 乐学园三栋",snacks:"小吃街 美食 路口 红灯笼",takeout:"外卖柜 快餐 快递柜 立新路 取餐 校门 雨棚",clinic:"校医院 附属惠济医院 医疗 看病 医务室",stands:"阶梯 观众席 看台 楼梯 体育场 体育馆 田径场",station:"东区快递服务中心 快递 取件 寄件 包裹 驿站 立德楼旁 cainiao",food:"餐饮 吃饭 小吃 食堂",charge:"停车场 充电站 电桩 新能源 汽车",gate:"入口 西门 校门 主门 大门 玉泉路",plaza:"旗杆 花坛 广场 中轴",hall:"主楼 中央报告厅 连廊 校名 校徽 三环 门厅",lide:"教学楼 校训",lixin:"教学楼 弧廊",pond:"荷塘 荷花 荷池 池塘",lexue:"教学楼",avenue:"主路 林荫道",deyi:"教学楼",renhe:"实训楼 教学楼",dining:"食堂 餐厅 饭堂 餐饮",dorm:"宿舍 宿舍楼 公寓 生活区",grove:"小径 湖西 林荫道",pavilion:"湖心亭 凉亭 水榭",bank:"湖东 观景 水岸",court:"网球场 篮球 运动场",track:"田径场 跑道 足球场 操场 体育场"},As=a=>a.normalize("NFKC").replace(/\s+/g,"").toLowerCase(),Nl=[["#b7cf8f","#9bbf85","#79ac7b","#70a878","#edacaa","#f3c0b1"],["#a6c780","#89bf74","#7cab65","#6a9a67","#88b876","#68a16c"],["#b9bb72","#be9e5b","#e3ad53","#d47e53","#e79153","#d5935a"],["#a8beae","#a5bbb2","#baccc0","#c8d3d1","#d1e1dc","#b3cac7"]];function ht(a,t){a.beginPath();for(let[e,n]of t)a.lineTo(e,n);a.closePath()}function H(a,t,e,n=1){t&&(a.fillStyle=t,a.fill()),e&&(a.strokeStyle=e,a.lineWidth=n,a.stroke())}function At(a,t,e,n,i,s,r){a.beginPath(),a.arc(t,e,n,0,Mi),H(a,i,s,r)}function ln(a,t,e,n,i,s,r=!0){a.font="600 "+i+'px "Microsoft YaHei","PingFang SC",sans-serif',a.textAlign="center",a.textBaseline="middle",r&&(a.lineWidth=3,a.strokeStyle="#fff9e4ba",a.strokeText(t,e,n)),a.fillStyle=s,a.fillText(t,e,n)}function Fl(a,t,e,n){let i=a.getContext("2d");i.setTransform(a.width/me,0,0,-a.height/Nt,0,0),i.translate(-qt,-Yt),i.clearRect(qt,Yt-Nt,me,Nt),i.lineCap="round",i.lineJoin="round";let s={};for(let[g,v]of t.plan)(s[g]??=[]).push(v);let r=(g,v,b,y)=>{for(let M of s[g]||[])ht(i,M),H(i,v,b,y)},o=["#d7e4b6","#cbdca6","#eaddad","#e4e9df"][n],l=["#86c4c7","#78b9b6","#85b9b5","#a0c8d3"][n],c=["#509ba1","#49918b","#659d9e","#7aa8b5"][n];function h(g,v,b){i.beginPath();for(let[y,M]of g)i.lineTo(y,M);H(i,null,v,b)}h([[-140,-253],[130,-246],[294,-260],[573,-298],[820,-312]],"#bad5cc",89);for(let g of[[[-150,-217],[-10,-193],[147,-206],[311,-211],[569,-244],[840,-286]],[[-14,-400],[-12,0],[-9,500]]])h(g,"#d6d7c4",19),h(g,"#f9f5e5",16),h(g,"#dedbc8",1.25);i.save(),i.translate(1.9,-4),ht(i,t.boundary),H(i,"#9fbc9f"),i.restore(),ht(i,t.boundary),H(i,o,"#fdf8dc",4),ht(i,t.boundary),H(i,null,"#849d76",1.13),i.save(),i.clip();let u=2821,f=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296;for(let g=0;g<774;g++)At(i,f()*655,f()*636-220,f()*23+3,g%3?"#fffdea18":"#839f6012");r("plaza","#f5e8cd","#d2be98",1.2),r("road","#fff7e1","#c2bf9e",1.7),r("road","#fff7e1"),r("waterfront","#faf2d2","#d1cba7",1),r("path","#fff9e7");for(let g of["pond","lake"])for(let v of s[g]||[]){ht(i,v),H(i,l,c,1.5),i.save(),i.clip(),i.lineWidth=5,i.strokeStyle="#51969e44",i.stroke();let[b,y,M,x,_]=g==="pond"?[7,12,54,90,36]:[267,-160,166,230,158];for(let E=0;E<_;E++){let I=b+f()*M,R=y+f()*x;h([[I,R],[I+2+f()*8,R]],f()<.65?"#e6fff68b":"#4b909358",.6+f()*.7)}i.restore()}r("bed","#98b16b","#bb7961",2.35),r("court","#7ca590","#628778",1.1);for(let[g,v]of(s.court||[]).entries()){let[b,y]=v[0],M=Math.atan2(v[1][1]-y,v[1][0]-b);i.save(),i.translate(b,y),i.rotate(M),i.lineWidth=.72,i.strokeStyle="#f2efd6";for(let x=0;x<(g===0?5:2);x++)for(let _=0;_<(g===0?3:2);_++){let E=2.3+x*(g===0?19.4:17.4),I=2.5+_*(g===0?31.6:29.5),R=g===0?16.8:15,q=g===0?28.6:26.6;i.strokeRect(E,I,R,q),h([[E,I+q/2],[E+R,I+q/2]],"#f2efd6",.72),At(i,E+R*.5,I+q*.5,1.89,null,"#f2efd6",.72)}i.restore()}r("track","#cc805c","#b4654b",1.25);let d=s.track?.[0];if(d){ht(i,d),i.save(),i.clip();for(let[g,v]of[[21,"#719878"],[18,"#f9cda7"],[16,"#d78866"],[11,"#f9cda7"],[9,"#d78866"]])i.lineWidth=g,i.strokeStyle=v,i.stroke();i.restore(),i.save(),i.translate(514.5,-108.7),i.rotate(6.67*Math.PI/180),i.beginPath(),i.arc(0,42.12,36.2,0,Math.PI),i.arc(0,-42.12,36.2,Math.PI,Mi),i.closePath(),H(i,"#80a877","#f9cda7",1),i.strokeStyle="#faf6d6",i.lineWidth=1.1,i.strokeRect(-32.75,-52.4,65.5,104.8),h([[-32.75,0],[32.75,0]],"#faf6d6",1.1),At(i,0,0,9.15,null,"#faf6d6",1.1);for(let g of[-1,1])i.strokeRect(-20,52.4*g,40,-16.5*g);i.restore()}let p=Nl[n];for(let g of e)for(let[v,b,,,y]of g.poses){let M=g.name.includes("花")||g.name==="阔叶 02",x=p[(M?4:0)+Math.floor(f()*(M?2:4))],_=(3.04+f()*1.9)*y;At(i,v+1,b-1,_,"#526e474a"),At(i,v,b,_,x,"#557c5b66",.5),At(i,v-_*.19,b+_*.21,_*.63,"#ffffef41")}i.restore();let m=[];for(let[g,v]of t.plan){if(!["building","feature","dorm","residence","pier"].includes(g))continue;let[b,y]=v[0],M=g==="building"&&b>=192&&b<368&&y>=82&&y<174,x=g==="dorm"||g==="residence"||M,_=x?"#955f51":"#ae7f50",E=g==="feature"?"#d1a76e":g==="pier"?"#b97550":x?g==="dorm"?"#d7967d":"#d29b84":"#e8b471";m.push({p:v,ink:_,roof:E})}h([[209,41],[209,-41]],"#9f7955",6),h([[209,41],[209,-41]],"#efc38a",4.4);for(let{p:g,ink:v}of m)i.save(),i.translate(2,-3.52),ht(i,g),H(i,"#677e5c55"),i.translate(-1,1.42),ht(i,g),H(i,v),i.restore();for(let{p:g,ink:v,roof:b}of m){ht(i,g),H(i,b,v,.92),i.save(),i.clip();let[y,M]=g[0],x=g[1][0]-y,_=g[1][1]-M;i.translate(y,M),i.rotate(Math.atan2(_,x)),i.fillStyle=n===3?"#f4fcf9ac":"#fff8d339",i.fillRect(0,0,Math.hypot(x,_),n===3?11:3.3),i.restore()}i.save(),i.globalCompositeOperation="destination-in";for(let g of[[qt,0,qt+me,0],[0,Yt,0,Yt-Nt]]){let v=i.createLinearGradient(...g);v.addColorStop(0,"#0000"),v.addColorStop(.085,"#000"),v.addColorStop(.915,"#000"),v.addColorStop(1,"#0000"),i.fillStyle=v,i.fillRect(qt,Yt-Nt,me,Nt)}i.restore()}function Ol(a,t,e,n){a.save(),a.translate(t,e),a.scale(n,n),a.rotate(Ts),At(a,0,0,15.3,"#fffdf3a6","#5e807063",.9),ht(a,[[0,-14],[5,8],[0,5],[-5,8]]),H(a,"#28554f"),ht(a,[[0,-14],[5,8],[0,5]]),H(a,"#7aa387"),a.translate(0,-24),a.rotate(-Ts),ln(a,"北",0,0,12,"#385a4f"),a.restore()}function Rs(a,t,e,n,i){a.save(),a.translate(t,e),a.scale(i,i),a.rotate(-n);let s=a.createRadialGradient(0,0,3,0,0,32);s.addColorStop(0,"#167568aa"),s.addColorStop(1,"#16756808"),a.beginPath(),a.moveTo(0,0),a.arc(0,0,32,-.59,.59),a.closePath(),H(a,s),a.shadowColor="#263e4196",a.shadowBlur=5,a.shadowOffsetY=1,ht(a,[[12,0],[-8,8],[-4,0],[-8,-8]]),H(a,"#126251","#fff9e8",2.25),a.restore()}function Bl(a,t,e,n,i){let s=[...i,[n[0],n[1],14,14]];for(let r of a){let u=function(f,d,p=0){let m=cn(f,8+o,t-8-o),g=cn(d,7+l,e-7-l),v=(m-r.px)**2+(g-r.py)**2+p;v>=c||s.some(([b,y,M,x])=>Math.abs(m-b)<o+M+4&&Math.abs(g-y)<l+x+4)||(c=v,h=[m,g])},o=r.w*.5,l=r.h*.5,c=1/0,h;if(u(r.px,r.py),!h)for(let f=5;f<=124&&(!h||f*f<c);f+=4)for(let d=0;d<24;d++){let p=d*Mi/24;u(r.px+f*Math.cos(p),r.py+f*Math.sin(p),d%6?36:0)}h&&([r.x,r.y]=h,s.push([r.x,r.y,o,l]))}}var hn=class{constructor(t,e){this.world=t.world,this.trees=(t.meshes||[]).filter(s=>s.type==="tree"),this.places=this.world.places,this.dialog=pe("map-modal"),this.pins=pe("map-pins"),this.map=pe("campus-map"),this.query=pe("query"),this.list=pe("place-list"),this.radar=pe("radar"),this.layers=new Map,this.masks=new WeakMap,this.onPlace=e,this.select=s=>{this.dialog.close(),this.onPlace(s)},this.query.addEventListener("input",()=>this.filter()),this.query.addEventListener("keydown",s=>{s.key==="Enter"&&!s.isComposing&&this.filtered.length&&(s.preventDefault(),this.select(this.filtered[0]))}),this.current=this.places[0];let[n,i]=this.current.eye;this.update({x:n,y:i,yaw:0}),typeof ResizeObserver<"u"&&(this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(this.map.parentElement))}nearest(){return this.current}baseLayer(t){if(!this.layers.has(t)){let e=document.createElement("canvas");e.width=me*2,e.height=Nt*2,Fl(e,this.world,this.trees,t),this.layers.set(t,e)}return this.layers.get(t)}update({x:t,y:e,yaw:n=0},i){if(!Number.isFinite(t)||!Number.isFinite(e))return;let[s=cn(+document.body.dataset.season||0,0,3),r=s,o=0]=i||[];if(t===this.x&&e===this.y&&n===this.yaw&&s===this.season&&r===this.next&&o===this.t)return;if(this.x=t,this.y=e,this.yaw=n,s!==this.season||r!==this.next){this.season=s,this.next=r;for(let h of this.layers.keys())h!==s&&h!==r&&this.layers.delete(h);this.base=this.baseLayer(s),this.after=this.baseLayer(r)}this.t=o;let l=this.current,c=1/0;for(let h of this.places){let u=Math.min(Math.hypot(h.eye[0]-t,h.eye[1]-e),Math.hypot(h.tag[0]-t,h.tag[1]-e)+5);u<c&&(c=u,this.current=h)}this.drawRadar(),this.dialog.open&&(this.current!==l&&this.highlight(),this.layout())}drawPlan(t,e,n,...i){let s=this.t;if(this.base===this.after||s<=0||s>=1){t.drawImage(s>=1?this.after:this.base,...i);return}let r=t.canvas,o=this.masks.get(r);o||(o=document.createElement("canvas"),this.masks.set(r,o)),(o.width!==r.width||o.height!==r.height)&&(o.width=r.width,o.height=r.height);let l=o.getContext("2d");l.setTransform(t.getTransform()),l.clearRect(0,0,e,n),l.drawImage(this.after,...i);let c=(r===this.radar?e:Math.hypot(e,n))/2,h=.106,u=(1+2.5*h)*(.61*s+.39*s*s*(3-2*s))-1.25*h,f=l.createRadialGradient(e/2,n/2,0,e/2,n/2,c);for(let d=0;d<=16;d++){let p=d/16;f.addColorStop(cn(u+h*(2*p-1),0,1),"rgba(0,0,0,"+(1-p*p*(3-2*p))+")")}l.globalCompositeOperation="destination-in",l.fillStyle=f,l.fillRect(0,0,e,n),l.globalCompositeOperation="source-over",t.drawImage(this.base,...i),t.drawImage(o,0,0,e,n)}drawRadar(){let t=this.radar.width,e=this.radar.height,n=this.radar.getContext("2d");n.setTransform(t/144,0,0,e/144,0,0),n.fillStyle="#ebe9d7",n.fillRect(0,0,144,144),n.lineJoin="round";let i=149,s=(this.x-qt-i/2)*2,r=(Yt-this.y-i/2)*2;this.drawPlan(n,144,144,s,r,i*2,i*2,0,0,144,144);let o=n.createRadialGradient(72,72,38,72,72,72);o.addColorStop(0,"#38594700"),o.addColorStop(1,"#3859472c"),n.fillStyle=o,n.fillRect(0,0,144,144),Rs(n,72,72,this.yaw,1.23),ln(n,"北",43,18,13,"#274c44")}open(){this.dialog.open||(this.query.value="",this.dialog.showModal(),this.dialog.querySelector(".close")?.focus({preventScroll:!0}),this.filter())}filter(){let t=As(this.query.value);this.list.scrollTop=0,this.filtered=this.places.filter(n=>As([n.name,n.short,n.zone,Ul[n.id]||"",n.id].join(" ")).includes(t)),this.list.replaceChildren(),this.pins.replaceChildren(),this.rows=[];let e="";for(let n of this.filtered){if(e!==n.zone){e=n.zone;let o=document.createElement("h3");o.textContent=e,this.list.append(o)}let i=document.createElement("button"),s=document.createElement("button");s.className="pin",s.textContent=n.short||n.name,i.innerHTML="<i>"+Bt("pin")+"</i>",i.append(document.createTextNode(n.name));let r=o=>{for(let l of[i,s])l.classList.toggle("hot",o)};for(let o of[i,s])o.type="button",o.dataset.place=n.id,o.title=n.body,o.setAttribute("aria-label",n.name),o.onclick=()=>this.select(n),o.onpointerenter=o.onfocus=()=>r(!0),o.onpointerleave=o.onblur=()=>r(!1);this.list.append(i),this.pins.append(s),this.rows.push({p:n,row:i,pin:s})}if(this.list.scrollTop=0,!this.rows.length){let n=document.createElement("p");n.className="none",n.textContent="没有找到该地点，可以试试“翠湖”或“宿舍”。",this.list.append(n)}this.highlight(),this.layout()}highlight(){for(let{p:t,row:e,pin:n}of this.rows){let i=t===this.current;for(let s of[e,n])s.classList.toggle("active",i),i?s.setAttribute("aria-current","location"):s.removeAttribute("aria-current");if(e.querySelector("small")?.remove(),i){let s=document.createElement("small");s.textContent="附近",e.append(s)}}}resize(){this.dialog.open&&this.rows&&this.layout()}layout(){let t=this.pins.clientWidth,e=this.pins.clientHeight;if(!this.rows||!t||!e)return;let n=t<510||e<425,i=Math.min(2.5,Math.max(1.5,devicePixelRatio));this.map.width=Math.round(t*i),this.map.height=Math.round(e*i);let s=this.map.getContext("2d");s.scale(this.map.width/t,this.map.height/e),s.lineJoin="round",s.lineCap="round";let r=s.createLinearGradient(0,e,t,0);r.addColorStop(0,"#f1ebd8"),r.addColorStop(.48,"#f2f0dd"),r.addColorStop(1,"#e0e9d7"),s.fillStyle=r,s.fillRect(0,0,t,e);let o=n?17:24;for(let _=0;_<t;_+=o)for(let E=0;E<e;E+=o)At(s,_,E,.78,"#51837429");let l=Math.min((t-2*(n?20:36))/649,(e-(n?43:85))/610),c=t/2-321.5*l,h=e/2+91*l+(n?4:12),u=_=>c+_*l,f=_=>h-_*l;this.drawPlan(s,t,e,u(qt),f(Yt),me*l,Nt*l);let d=[u(this.x),f(this.y)],p=[];for(let _ of this.dialog.querySelectorAll(".map-key,.map-note,.close"))_.offsetWidth&&_.offsetParent===this.map.parentElement&&p.push([_.offsetLeft+_.offsetWidth/2,_.offsetTop+_.offsetHeight/2,_.offsetWidth/2,_.offsetHeight/2]);let m=n?.79:1,g=t-(n?32:46),v=n?85:58;if(p.push([g,v,22*m,29*m]),Ol(s,g,v,m),!n){let _=l*100;s.beginPath(),s.moveTo(28,e-23),s.lineTo(28,e-18),s.lineTo(28+_,e-18),s.lineTo(28+_,e-23),H(s,null,"#627b6f",1.5),ln(s,"约 100 米",28+_/2,e-33,12,"#55695e"),ln(s,"翠  湖",u(360),f(-73),14,"#28686c",!1)}let b=t<445||e<360,y={gate:1,plaza:2,hall:3,lexue:4,dorm:5,pavilion:6,track:7,court:8,dining:9,deyi:10,renhe:11,pond:12,lixin:13,lide:14,grove:15,bank:16,avenue:17,food:7.1,charge:12.1,station:5.1,clinic:7.3,takeout:9.5,stands:8.1,deck:13.2,shops:14.5,snacks:15.3},x=this.rows.map(({p:_,pin:E})=>{let I=y[_.id]||99,R=(b&&I>11||n&&I>14)&&this.rows.length>12&&_.id!==this.current.id;return E.hidden=R,{p:_,pin:E,key:I,px:u(_.tag[0]),py:f(_.tag[1])}}).filter(_=>!_.pin.hidden).sort((_,E)=>_.key-E.key);for(let _ of x)_.w=_.pin.offsetWidth,_.h=_.pin.offsetHeight;Bl(x,t,e,d,p);for(let _ of x){if(!Number.isFinite(_.x)){_.pin.hidden=!0;continue}_.pin.style.left=_.x+"px",_.pin.style.top=_.y+"px",(Math.abs(_.x-_.px)>_.w/2+1||Math.abs(_.y-_.py)>_.h/2+1)&&(s.beginPath(),s.moveTo(_.px,_.py),s.lineTo(_.x,_.y),H(s,null,"#42685e9e",1.3),At(s,_.px,_.py,2.9,"#3e6354","#fff8df",1.2))}Rs(s,...d,this.yaw,n?.79:1.05)}};var un=class{constructor(t=0,e=2460){this.from=t,this.to=t,this.wanted=t,this.duration=e,this.elapsed=0,this.last=null,this.justStarted=!1,this.finished=!1}get busy(){return this.to!==this.from}get t(){return Math.min(1,this.elapsed/this.duration)}choose(t){t!==Math.floor(t)||t<0||t>3||(this.wanted=t,!this.busy&&this.from!==t&&this.begin())}begin(){this.to=this.wanted,this.elapsed=0,this.last=null,this.justStarted=!0,this.finished=!1}advance(t){if(this.finished&&(this.from=this.to,this.finished=!1,this.elapsed=0,this.wanted!==this.to&&this.begin()),!!this.busy){if(this.justStarted){this.justStarted=!1,this.last=null;return}this.last!==null&&(this.elapsed+=Math.min(84,Math.max(0,t-this.last))),this.last=t,this.elapsed>=this.duration&&(this.finished=!0)}}values(){return[this.from,this.to,this.t]}};function Si(a,t){if(a>550&&t<-52){let o=6.67*Math.PI/180,l=Math.cos(o),c=Math.sin(o),h=(a-514.5)*l+(t+108.7)*c,u=-(a-514.5)*c+(t+108.7)*l;if(h>47.26&&h<=61.64&&u>=-8&&u<=40)return Math.min(7.64,(h-47.26)*.42/.68)}if(a>=285.4&&a<=292.6&&t>=154.45&&t<157.72)return Math.min(.47,(157.72-t)*.39);let e=Math.hypot(a-198.85,t);if(a<198.85&&a>187.2&&e<11.45)return .12+Math.min(1.5,Math.max(0,(11.45-e)*.32));if(a>183.3&&a<194.8){if(t>34.9&&t<41.99)return Math.min(1.16,(t-34.9)*.3);if(t<-36.1&&t>-41.99)return Math.min(.99,(-t-36.1)*.26)}let n=a-476.8,i=t-115.85,s=n*.99912286-i*.04187565,r=i*.99912286+n*.04187565;return Math.abs(s-8)<5.19&&r>=-30.88&&r<=-25.02?Math.min(2.1,(r+30.88)*.367):a>307.1&&a<322&&Math.abs(t+8.15)<8.6?.148:0}var xt=(a,t,e)=>Math.min(e,Math.max(t,a));function fn(a){let t=a.eye,e=a.target;return{x:t[0],y:t[1],z:t[2],yaw:Math.atan2(e[1]-t[1],e[0]-t[0]),pitch:Math.atan2(e[2]-t[2],Math.hypot(e[1]-t[1],e[0]-t[0]))}}function Cs(a,t,e=0){let n=[a.x,a.y,a.z+e],i=Math.cos(a.pitch);return{eye:n,at:[n[0]+30*Math.cos(a.yaw)*i,n[1]+30*Math.sin(a.yaw)*i,n[2]+30*Math.sin(a.pitch)],fov:t}}function Is(a,t){let e=a.range*Math.cos(a.slope),n=a.range*Math.sin(a.slope);return{eye:[a.x-e*Math.cos(a.angle),a.y-e*Math.sin(a.angle),n+5],at:[a.x,a.y,5],fov:t}}var Ei=new He,Le=0,T=a=>document.getElementById(a),Ct=a=>Array.from(document.querySelectorAll(a)),$t=document.body,D=T("world"),F=new un,zl=["春 · 花信","夏 · 荷风","秋 · 金叶","冬 · 初雪"],Ps={eye:[11.55,-2.65,1.86],at:[148,-.5,7.55],fov:52},ze=new Set,Z=new Map,_n=matchMedia("(pointer:coarse)").matches,V,Ot,Ne,L,ut,B="home",bi=0,Ft=!1;var ke=[0,0],ve=0,Ve=60,Rt=-1,wi=2.1,dn=0,Zt=!1,it={x:279,y:53,range:510,slope:.834,angle:.065},xn=!1,j=!0,mn=0,pn=0,gn=-1,Pe=null,Ls,Ds;var zs=0,yn=0,Ti=[{title:"玉泉路的四季",id:"campus",seconds:144,mood:"湖北职业技术学院 · 东校区"}];var ks=()=>D.focus({preventScroll:!0}),Ai=()=>!!document.querySelector("dialog[open]");function gt(a,t=1900){let e=T("status");clearTimeout(Ds),e.textContent=a,e.classList.add("on"),Ds=setTimeout(()=>e.classList.remove("on"),t)}function Us(a){let t=T("hint");clearTimeout(Ls),t.textContent=a,t.classList.add("on"),Ls=setTimeout(()=>t.classList.remove("on"),4800)}function Fe(){ze.clear(),Z.clear(),ke=[0,0],Rt=-1,yn=0,T("joystick").firstElementChild.style.transform=""}function Vs(){document.pointerLockElement===D&&document.exitPointerLock()}function Jt(a){T("settings").hidden=!a,T("light").setAttribute("aria-expanded",String(a))}function De(a){Vs(),Fe(),Jt(!1),!Ai()&&(a==="map-modal"?(Ot.update(L,F.values()),Ot.open()):T(a).showModal())}function Ri(){let a=D.clientWidth/D.clientHeight;return B==="home"?a<.84?{eye:Ps.eye,at:[150,.7,-2],fov:76}:Ps:B==="drone"?Is(it,a<.84?77:49):Cs(L,Ve+(a<.84?10:0),Math.sin(zs*2.87)*.018*yn)}function yt(a,t=null){Vs(),Fe(),Jt(!1);let e=B;if(B=a,$t.dataset.view=a,!de&&(t?.id||a==="home")){let i=new URL(location.href);i.hash=t?.id||"",i.href!==location.href&&history.replaceState(null,"",i)}if(t){let i=t.id==="food"?{...t,eye:[329.4,173.2,1.73],target:[329.4,155.4,3.55]}:t;L=fn(i),Ve=t.id==="food"?82:60,ve=Si(L.x,L.y),L.z=1.73+ve}a==="home"&&(L=fn(ut.world.places[0]),Ve=60,ve=0),a==="drone"?(it={x:279,y:53,range:510,slope:.834,angle:.065},D.clientWidth<D.clientHeight&&(it.range=632),Us(_n?"滑动环视 · 双指缩放 · 轻点地面步行":"拖动旋转 · 滚轮缩放 · 点击地面步行")):a==="walk"&&(e==="home"||!t)?Us(_n?"左侧摇杆移动 · 右侧滑动环视":"W A S D 移动　·　拖动环视　·　Shift 加速"):T("hint").classList.remove("on");let n=T("swap");n.querySelector("i").innerHTML=Bt(a==="drone"?"walk":"aerial"),n.querySelector("span").textContent=a==="drone"?"返回步行":"俯瞰校园",t&&t.name&&e!=="home"&&gt(t.name),t&&e==="home"&&t.id!=="gate"&&gt(t.name),(e!=="home"||a==="drone"||t?.id!=="gate")&&T("travel").animate([{opacity:.7},{opacity:0}],{duration:490,easing:"ease-out"}),j=!0,gn=-1,ks()}function Ns(){yt(B==="drone"?"walk":"drone")}function kl(a,t){let e=Ri(),n=it.angle,i=it.slope,s=D.clientWidth,r=D.clientHeight,o=Math.tan(e.fov*Math.PI/360),l=(2*a-s)*o/r,c=(r-2*t)*o/r,h=Math.cos(n),u=Math.sin(n),f=Math.cos(i),d=Math.sin(i),p=d-c*f;if(p<=.02){gt("请点选校园内的地面");return}let m=e.eye[2]/p,g=e.eye[0]+m*(h*(f+d*c)+l*u),v=e.eye[1]+m*(u*(f+d*c)-l*h);for(let b=0;b<=19;b+=.75)for(let y=0;y<32;y++){let M=g+b*Math.cos(.19635*y),x=v+b*Math.sin(.19635*y);if(Ne.canStand([M,x])){yt("walk",{eye:[M,x,1.73],target:[M+h*15,x+u*15,2.36]});return}}gt("这里无法落脚，请选择道路或空地")}function Fs(a){F.choose(a),j=!0,F.busy&&gt(zl[a],1450),Hs()}function Hs(){for(let a of Ct("#seasons button")){let t=+a.dataset.season;a.setAttribute("aria-pressed",String(t===F.to)),a.classList.toggle("waiting",t!==F.to&&t===F.wanted)}$t.dataset.season=F.to}function Os(){Ft=!Ft,T("filter").setAttribute("aria-pressed",String(Ft)),T("filter").querySelector("span").textContent=Ft?"动画滤镜":"现实滤镜",T("filter").setAttribute("aria-label",Ft?"切换到动画滤镜":"切换到现实滤镜"),gt(Ft?"已切换至现实滤镜":"已切换至动画滤镜"),j=!0}function Bs(){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>gt("请按 F11 使用浏览器全屏")):gt("此浏览器暂不支持全屏")}function Oe(){V&&(V.resize(),T("res").textContent=D.width+" × "+D.height),Ot?.resize(),j=!0}function Vl(){T("brand").onclick=()=>yt("home"),T("enter").onclick=()=>yt("walk",ut.world.places[0]),T("overview").onclick=T("swap").onclick=Ns,T("open-map").onclick=T("locator").onclick=()=>De("map-modal"),T("help").onclick=()=>De("guide"),T("full").onclick=Bs,document.addEventListener("fullscreenchange",()=>{T("full").querySelector("i").innerHTML=Bt(document.fullscreenElement?"exit":"full"),T("full").title=document.fullscreenElement?"退出全屏":"全屏",Oe()}),T("filter").onclick=Os,T("light").onclick=()=>Jt(T("settings").hidden),document.addEventListener("pointerdown",s=>{s.target.closest("#settings,#light")||Jt(!1)});for(let s of Ct("[data-light]"))s.onclick=()=>{bi=+s.dataset.light,V.style(bi),Ct("[data-light]").forEach(r=>r.setAttribute("aria-pressed",String(r===s))),T("light").querySelector("i").innerHTML=Bt(["sun","dusk","moon"][bi]),j=!0,Jt(!1)};for(let s of Ct("[data-quality]"))s.onclick=()=>{try{localStorage.setItem("cuihu-quality",s.dataset.quality)}catch{}Ei.reset(),Le=0,V.quality(s.dataset.quality),Oe(),Ct("[data-quality]").forEach(r=>r.setAttribute("aria-pressed",String(r===s))),Jt(!1),gt(s.textContent+"画质")};Ct("#seasons button").forEach(s=>s.onclick=()=>Fs(+s.dataset.season)),window.addEventListener("resize",Oe),window.addEventListener("blur",Fe),document.addEventListener("visibilitychange",()=>{Fe(),mn=0,j=!0}),document.addEventListener("pointerlockchange",()=>{Zt=document.pointerLockElement===D,Zt||Fe()}),document.addEventListener("pointerlockerror",()=>gt("可按住鼠标拖动环视")),document.addEventListener("keydown",s=>{if(s.key==="Escape"){Jt(!1);return}if(s.ctrlKey||s.altKey||s.metaKey||Ai()||s.target.tagName==="INPUT")return;let r=s.code;if(/^Digit[1-4]$/.test(r)){s.repeat||Fs(+r.slice(-1)-1);return}let o={KeyB:Ns,KeyR:Os,KeyM:()=>De("map-modal"),KeyV:Ue,KeyF:Bs,KeyH:()=>De("guide"),Home:()=>yt("home")};if(o[r]){s.repeat||o[r](),s.preventDefault();return}/^(Key[WASD]|Arrow(Left|Right|Up|Down)|Shift(Left|Right))$/.test(r)&&(B==="home"&&yt("walk",ut.world.places[0]),s.preventDefault(),ze.add(r))}),document.addEventListener("keyup",s=>ze.delete(s.code)),D.addEventListener("contextmenu",s=>s.preventDefault()),D.addEventListener("dblclick",s=>{if(B==="walk"&&s.pointerType!=="touch"&&!_n&&!Zt&&D.requestPointerLock)try{D.requestPointerLock()?.catch(()=>gt("可按住鼠标拖动环视"))}catch{}});function a(s,r){if(B==="walk"){let o=_n?.005:.0036;L.yaw-=s*o,L.pitch=xt(L.pitch-r*o,-1.36,1.36)}else B==="drone"&&(it.angle-=s*.0058,it.slope=xt(it.slope+r*.005,.22,1.51));j=!0}document.addEventListener("mousemove",s=>{Zt&&a(s.movementX,s.movementY)});let t=()=>{let[s,r]=[...Z.values()];return Math.hypot(s.x-r.x,s.y-r.y)};function e(s){B==="drone"&&(it.range=xt(it.range*s,142,882)),B==="walk"&&(Ve=xt(Ve*s,40,82)),j=!0}D.addEventListener("wheel",s=>{s.preventDefault(),e(Math.exp(xt(s.deltaY,-240,240)*.0011))},{passive:!1}),D.addEventListener("pointerdown",s=>{if(!(Zt||!xn||s.button!==0||Z.size>=2)&&(D.setPointerCapture(s.pointerId),Z.set(s.pointerId,{x:s.clientX,y:s.clientY,d:0}),Z.size===2)){dn=t();for(let r of Z.values())r.d=30}}),D.addEventListener("pointermove",s=>{if(Zt)return;let r=Z.get(s.pointerId);if(!r)return;let o=s.clientX-r.x,l=s.clientY-r.y;if(r.d+=Math.hypot(o,l),r.x=s.clientX,r.y=s.clientY,Z.size===2){if(B==="home"){let h=[...Z];yt("walk",ut.world.places[0]);for(let[u,f]of h)Z.set(u,f)}let c=t();dn>4&&c>4&&e(dn/c),dn=c;return}r.d>6&&B==="home"&&(yt("walk",ut.world.places[0]),Z.set(s.pointerId,r)),r.d>3&&a(o,l)}),D.addEventListener("pointerup",s=>{let r=Z.get(s.pointerId);Z.delete(s.pointerId),B==="drone"&&r&&r.d<6&&kl(s.clientX,s.clientY)});for(let s of["pointercancel","lostpointercapture"])D.addEventListener(s,r=>Z.delete(r.pointerId));let n=T("joystick");function i(s){if(s.pointerId!==Rt)return;let r=n.getBoundingClientRect(),o=r.width*.32,l=s.clientX-r.left-r.width/2,c=s.clientY-r.top-r.height/2,h=Math.max(o,Math.hypot(l,c));l/=h,c/=h,Math.hypot(l,c)<.1&&(l=c=0),ke=[-c,l],n.firstElementChild.style.transform="translate("+l*o+"px,"+c*o+"px)"}n.onpointerdown=s=>{Rt===-1&&(Rt=s.pointerId,n.setPointerCapture(Rt),i(s))},n.onpointermove=i,n.onpointercancel=n.onpointerup=n.onlostpointercapture=s=>{s.pointerId===Rt&&(Rt=-1,ke=[0,0],n.firstElementChild.style.transform="")}}function Hl(a){let t=(...s)=>s.some(r=>ze.has(r))?1:0,e=t("KeyW","ArrowUp")-t("KeyS","ArrowDown")+ke[0],n=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft")+ke[1],i=Math.hypot(e,n);if(B==="drone"&&i&&(it.angle+=a*n*.77,it.range=xt(it.range-a*e*136,142,882),j=!0),B==="walk"){if(i>.04){let s=Math.cos(L.yaw),r=Math.sin(L.yaw),l=(t("ShiftLeft","ShiftRight")?8.3:Rt!==-1?5.8:3.35)*a/Math.max(i,1),[c,h]=Ne.move([L.x,L.y],[(s*e+r*n)*l,(r*e-s*n)*l]);zs+=Math.hypot(c-L.x,h-L.y),L.x=c,L.y=h,j=!0}yn+=(Math.min(1,i)-yn)*(1-Math.exp(-a*11)),ve+=(Si(L.x,L.y)-ve)*(1-Math.exp(-a*15)),L.z=1.73+ve}}function Gs(a){if(!xn)return;requestAnimationFrame(Gs);let t=mn?xt((a-mn)/1e3,0,.09):0;if(mn=a,document.hidden||Ai()){pn=a;return}Hl(t),B!=="home"&&(gn<0||a-gn>85)&&(Ot.update(L,F.values()),T("here").textContent=B==="drone"?"东校区全景":Ot.nearest()?.name||"校园步道",gn=a);let e=V.gl;if(Pe){if(e.clientWaitSync(Pe,0,0)===e.TIMEOUT_EXPIRED)return;e.deleteSync(Pe),Pe=null}if(j&&B!=="home"&&!F.busy&&V.mode==="auto"&&!V.cpu&&(ze.size||Z.size||Rt!==-1||Zt)){let h=Le?Ei.push(a-Le):Ei.scale;Le=a,V.dynamicScale!==h&&(V.dynamicScale=h,Oe())}else Le=0;let n=V.cpu?360:B==="home"?1e3/19:1e3/30;if(!j&&!F.busy&&a-pn<n)return;let i=xt((a-pn)/1e3,0,.16);pn=a;let s=F.to,r=F.busy;F.advance(a),(s!==F.to||r!==F.busy)&&Hs(),F.busy||(wi+=i);let o=V.options.uReal,l=xt(i*1.9,.035,.22);V.options.uReal=Ft?Math.min(1,o+l):Math.max(0,o-l);let c=V.options.uReal!==Number(Ft);V.render(Ri(),...F.values(),wi,F.busy),Pe=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),j=c,D.dataset.season=F.from,D.dataset.progress=F.busy?F.t.toFixed(3):"1",D.dataset.altitude=L.z.toFixed(3),D.dataset.position=[L.x,L.y,L.yaw].map(h=>h.toFixed(3)).join(","),D.dataset.filter=V.options.uReal.toFixed(2)}var Mt=T("player"),vn=[["春 · 花信",0],["夏 · 荷风",37],["秋 · 金叶",76.7],["冬 · 初雪",116.4],["又见春天",135]];function Ci(){let a=Mt.currentTime;Ct("#chapters button").forEach((t,e)=>{a>=vn[e][1]&&(!vn[e+1]||a<vn[e+1][1])?t.setAttribute("aria-current","true"):t.removeAttribute("aria-current")})}Mt.addEventListener("timeupdate",Ci);var Be=null,_e=null,ge=0;function Gl(){++ge,Be?.abort(),Be=null,Mt.pause(),Mt.removeAttribute("src"),Mt.load(),_e&&URL.revokeObjectURL(_e),_e=null}async function Wl(a,t){let e=++ge,n=Mt,i=()=>new Promise(r=>n.addEventListener("loadedmetadata",r,{once:!0}));if(Be?.abort(),n.readyState<1&&await i(),e!==ge)return;let s=n.seekable;if(!de&&!_e&&a>0&&(!s.length||s.end(s.length-1)<a+.05)){Be=new AbortController,T("film-mood").textContent="正在加载影片章节…";try{let r=await fetch(t,{signal:Be.signal});if(!r.ok)throw new Error("media unavailable");let o=await r.blob();if(e!==ge)return;n.pause(),_e=URL.createObjectURL(o),n.src=_e,await i()}catch{if(e!==ge)return;T("film-mood").textContent="暂时无法跳转，请稍后再试";return}}e===ge&&(T("film-mood").textContent=Ti[0].mood+"   /   02:24",n.currentTime=a,Ci(),n.play().catch(()=>{}))}function Ue(){let a=Ti[0],t=de?"./"+a.title+".mp4":$t.dataset.movie||"./films/"+a.id+".mp4";Mt.poster=$t.dataset.cover||(de?"./漫游资源/":"./films/")+a.id+".jpg",Mt.preload="auto",Mt.src=t,T("film-now").textContent=a.title,T("film-mood").textContent=a.mood+"   /   02:24",T("download").href=t,T("download").download=a.title+".mp4";let e=T("chapters");e.replaceChildren();for(let[n,i]of vn){let s=document.createElement("button"),r=new Date(Math.round(i)*1e3).toISOString().slice(14,19);s.innerHTML="<small>"+r+"</small><span>"+n+"</span>",s.setAttribute("aria-label","跳至"+n+" "+r),s.onclick=()=>Wl(i,t),e.appendChild(s)}Ci(),De("film-modal"),Mt.play().catch(()=>{})}function Ws(a){console.error(a),$t.classList.remove("loading"),$t.classList.add("failed"),T("error").hidden=!1,T("error").querySelector("p").textContent=String(a.message||"请尝试更新浏览器。").slice(0,190),T("open-map").hidden=!0,T("filter").hidden=!0,T("retry").onclick=()=>location.reload()}async function Xl(){Fi(),Ct("dialog").forEach(l=>{l.querySelector(".close").onclick=()=>l.close(),l.addEventListener("click",c=>{let h=l.getBoundingClientRect();c.target===l&&(c.clientX<h.left||c.clientX>h.right||c.clientY<h.top||c.clientY>h.bottom)&&l.close()}),l.addEventListener("close",()=>{l===T("film-modal")&&Gl(),j=!0,ks()})}),T("open-films").onclick=T("error-films").onclick=Ue;let a=T("watch-now");a&&(a.onclick=Ue),location.hash==="#film"&&Ue();let t=-1,e=l=>{let c=Math.floor(l*100);c<=t||(t=c,T("meter").style.width=c+"%",T("load-state").textContent=(l<.54?"载入校园":l<.67?"展开三维模型":l<.86?"准备四季材质":"绘制校园")+"　"+c+"%")},n=await ws(e);ut=n.meta,Ti=ut.films,Ne=new on(ut.world);let i=ut.world.places.find(l=>l.id==="pavilion");i&&Ne.canStand([319.85,-6.33])&&(i.eye=[319.85,-6.33,1.878],i.target=[396.2,8.45,3.36]),L=fn(ut.world.places[0]),Ot=new hn(ut,l=>yt("walk",l)),Ot.update(L,F.values()),e(.86),await new Promise(requestAnimationFrame);let s="auto";try{let l=localStorage.getItem("cuihu-quality");["auto","fast","fine"].includes(l)&&(s=l)}catch{}V=new an(D,n,s);for(let l of Ct("[data-quality]"))l.setAttribute("aria-pressed",String(l.dataset.quality===s));n.payload=null,n.images=null,Vl(),Oe(),e(.95);function r(){if(location.hash==="#film"){T("film-modal").open||Ue();return}let l=ut.world.places.find(h=>h.id===location.hash.slice(1));if(!l||!Ne.canStand(l.eye))return;let c=document.querySelector("dialog[open]");c&&c.close(),yt("walk",l),Ot.update(L,F.values())}r(),window.addEventListener("hashchange",r),D.addEventListener("webglcontextlost",l=>{l.preventDefault(),xn=!1,Ws(Error("显卡上下文已断开，请重新载入校园。"))}),V.render(Ri(),0,0,0,wi);let o=V.gl;if(o.getError()!==o.NO_ERROR)throw Error("三维渲染初始化失败，请检查硬件加速。");e(1),xn=!0,$t.classList.remove("loading"),requestAnimationFrame(Gs)}Xl().catch(Ws);})();
